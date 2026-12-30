import {HallError,hallJson,hallRejected,hallBody,HALL_UUID,hallHash} from './hall-http.mjs';
import {HALL_ACCESS,MEMBER_VALID} from './hall-access.mjs';
import {ROUND_SECONDS,ROUND_COUNTDOWN,ROUND_GOAL,ROUND_PERSON_LIMIT,ROUND_SHELLS,ROUND_CONFIRMED_RANGE,ROUND_POSITION_MAX_AGE} from '../explorer/dist/coop-round-rules.mjs';
const first=(db,sql,...args)=>db.prepare(sql).bind(...args).first();
const fail=(status,code,message)=>{throw new HallError(status,code,message)};
// Correlated with a hall h and participant q. Friend-only membership is rechecked.
const VALID=`(q.user_id=h.owner_id OR EXISTS (SELECT 1 FROM hall_members m WHERE m.hall_id=h.id AND m.user_id=q.user_id AND m.status='active' AND ${MEMBER_VALID}))`;
const ONLINE=`EXISTS (SELECT 1 FROM hall_presence p WHERE p.hall_id=h.id AND p.user_id=q.user_id AND p.slot IS NOT NULL AND p.expires_at>? AND p.updated_at>=?)`;
const ACCESSIBLE_HALL=`WHERE h.id=? AND ${HALL_ACCESS}`;
const LATEST_ROUND='FROM hall_rounds WHERE hall_id=? ORDER BY created_at DESC,rowid DESC LIMIT 1';
const RECENT_RESULTS="FROM hall_rounds r WHERE r.hall_id=? AND r.status IN ('complete','timeout','cancelled') ORDER BY r.created_at DESC,r.rowid DESC LIMIT 5";
function requireHall(hall){if(!hall)fail(403,'locked','大厅访问已经结束，请返回大厅。');return hall;}
async function hallAccess(db,hall,user){return requireHall(await first(db,`SELECT h.* FROM halls h ${ACCESSIBLE_HALL}`,hall,user,user));}
async function expire(db,hall,now){await db.batch([db.prepare("UPDATE hall_rounds SET status=CASE status WHEN 'lobby' THEN 'cancelled' ELSE 'timeout' END,ended_at=deadline,revision=revision+1 WHERE hall_id=? AND status IN ('lobby','active') AND deadline<=?").bind(hall,now)]);}
const latest=(db,hall)=>first(db,`SELECT * ${LATEST_ROUND}`,hall);
async function snapshot(db,hall,user,now){
 // Read the round and all of its scores together, even while a partner picks up the last shell.
 const [current,roster,shells,recent,contributions]=await db.batch([
  db.prepare(`SELECT h.owner_id,r.* FROM halls h LEFT JOIN hall_rounds r ON r.id=(SELECT id ${LATEST_ROUND}) ${ACCESSIBLE_HALL}`).bind(hall,hall,user,user),
  db.prepare(`SELECT a.public_id AS id,q.nickname,q.ready,q.playing,q.user_id=? AS mine,(${VALID} AND ${ONLINE}) AS online,
   (SELECT count(*) FROM hall_round_pickups s WHERE s.round_id=q.round_id AND s.user_id=q.user_id) AS count
   FROM hall_round_members q JOIN account_profiles a ON a.user_id=q.user_id JOIN halls h ON h.id=?
   WHERE q.round_id=(SELECT id ${LATEST_ROUND}) ORDER BY q.rowid`).bind(user,now,now-2500,hall,hall),
  db.prepare(`SELECT s.slot,a.public_id AS id,s.collected_at AS collectedAt FROM hall_round_pickups s JOIN account_profiles a ON a.user_id=s.user_id
   WHERE s.round_id=(SELECT id ${LATEST_ROUND}) ORDER BY s.slot`).bind(hall),
  db.prepare(`SELECT r.id,r.status,r.starts_at AS startsAt,r.ended_at AS endedAt,
   (SELECT count(*) FROM hall_round_pickups s WHERE s.round_id=r.id) AS count ${RECENT_RESULTS}`).bind(hall),
  db.prepare(`SELECT q.round_id AS roundId,q.nickname,q.user_id=? AS mine,
   (SELECT count(*) FROM hall_round_pickups s WHERE s.round_id=q.round_id AND s.user_id=q.user_id) AS count
   FROM hall_round_members q WHERE q.playing=1 AND q.round_id IN (SELECT r.id ${RECENT_RESULTS}) ORDER BY q.rowid`).bind(user,hall),
 ]);
 const row=requireHall(current.results[0]);
 const round=row.id?{
  id:row.id,status:row.status,revision:row.revision,createdAt:row.created_at,startsAt:row.starts_at,deadline:row.deadline,endedAt:row.ended_at,
  members:roster.results.map(m=>({...m,mine:!!m.mine,ready:!!m.ready,playing:!!m.playing,online:!!m.online})),
  pickups:shells.results,
 }:null;
 const history=recent.results.map(result=>({...result,contributors:[]}));
 const byRound=new Map(history.map(result=>[result.id,result]));
 for(const {roundId,nickname,mine,count} of contributions.results)byRound.get(roundId).contributors.push({nickname,mine:!!mine,count});
 return{serverTime:now,owner:row.owner_id===user,round,history};
}
async function mutate(db,hall,user,body,now){
 const h=await hallAccess(db,hall,user),owner=h.owner_id===user;
 if(body.action==='create'){
  if(!owner)fail(403,'owner','请让岛主召集这一轮。');
  if(!HALL_UUID.test(body.operationId??''))fail(400,'operation','请重新发起一轮。');
  const prior=await first(db,'SELECT id FROM hall_rounds WHERE hall_id=? AND operation_id=?',hall,body.operationId);if(prior)return;
  await db.batch([db.prepare("INSERT INTO hall_rounds (id,hall_id,operation_id,status,revision,created_at,deadline) SELECT ?,?,?, 'lobby',1,?,? WHERE NOT EXISTS (SELECT 1 FROM hall_rounds WHERE hall_id=? AND status IN ('lobby','active')) AND EXISTS (SELECT 1 FROM halls h WHERE h.id=? AND h.owner_id=?) ON CONFLICT DO NOTHING").bind(crypto.randomUUID(),hall,body.operationId,now,now+300000,hall,hall,user)]);
  if(!await first(db,'SELECT id FROM hall_rounds WHERE hall_id=? AND operation_id=?',hall,body.operationId))fail(409,'round_exists','已有一轮正在等待或进行，请先查看。');return;
 }
 const r=await latest(db,hall);if(!r||r.id!==body.roundId)fail(409,'round_changed','已经换了一轮，正在读取新记录。');
 if(body.action==='ready'){
  if(typeof body.ready!=='boolean')fail(400,'ready','请重新选择准备状态。');
  const result=await db.batch([
   db.prepare(`INSERT INTO hall_round_members (round_id,user_id,nickname,ready,playing)
    SELECT r.id,?,CASE WHEN h.owner_id=? THEN h.host_name ELSE m.nickname END,?,0 FROM hall_rounds r JOIN halls h ON h.id=r.hall_id
    LEFT JOIN hall_members m ON m.hall_id=h.id AND m.user_id=? JOIN hall_presence p ON p.hall_id=h.id AND p.user_id=?
    WHERE r.id=? AND r.status='lobby' AND r.deadline>? AND ${HALL_ACCESS} AND p.slot IS NOT NULL AND p.expires_at>? AND p.updated_at>=?
    ON CONFLICT(round_id,user_id) DO UPDATE SET ready=excluded.ready,nickname=excluded.nickname`).bind(user,user,Number(body.ready),user,user,r.id,now,user,user,now,now-2500),
   db.prepare("UPDATE hall_rounds SET revision=revision+1 WHERE id=? AND status='lobby'").bind(r.id),
  ]);
  const saved=await first(db,'SELECT ready FROM hall_round_members WHERE round_id=? AND user_id=?',r.id,user);
  if(!saved||!!saved.ready!==body.ready||r.status!=='lobby')fail(409,'not_ready','先保持同岛连接，再准备；已开始的轮次不能加入。');return result;
 }
 if(body.action==='start'){
  if(!owner)fail(403,'owner','由岛主开始这一轮。');if(r.status==='active')return;
  await db.batch([
   db.prepare(`UPDATE hall_rounds SET status='active',starts_at=?,deadline=?,revision=revision+1 WHERE id=? AND status='lobby' AND deadline>?
    AND (SELECT count(*) FROM hall_round_members q JOIN halls h ON h.id=? WHERE q.round_id=? AND q.ready=1 AND ${VALID} AND ${ONLINE}) BETWEEN 2 AND 4
    AND EXISTS (SELECT 1 FROM hall_round_members q JOIN halls h ON h.id=? WHERE q.round_id=? AND q.user_id=? AND q.ready=1 AND ${ONLINE})`).bind(now+ROUND_COUNTDOWN,now+ROUND_COUNTDOWN+ROUND_SECONDS*1000,r.id,now,hall,r.id,now,now-2500,hall,r.id,user,now,now-2500),
   db.prepare(`UPDATE hall_round_members AS q SET playing=1 WHERE round_id=? AND ready=1 AND EXISTS (SELECT 1 FROM hall_rounds r JOIN halls h ON h.id=r.hall_id WHERE r.id=q.round_id AND r.status='active' AND r.starts_at=? AND ${VALID} AND ${ONLINE})`).bind(r.id,now+ROUND_COUNTDOWN,now,now-2500),
  ]);
  if((await first(db,'SELECT status FROM hall_rounds WHERE id=?',r.id)).status!=='active')fail(409,'need_partners','需要岛主和至少一位伙伴保持在线并准备，才能开始。');return;
 }
 if(body.action==='cancel'){
  if(!owner)fail(403,'owner','由岛主收起这一轮。');await db.batch([db.prepare("UPDATE hall_rounds SET status='cancelled',ended_at=?,revision=revision+1 WHERE id=? AND status IN ('lobby','active')").bind(now,r.id)]);return;
 }
 if(body.action==='collect'){
  const p=Number.isInteger(body.slot)&&ROUND_SHELLS[body.slot];if(!p)fail(400,'slot','这枚海风贝不存在。');
  const old=await first(db,'SELECT user_id FROM hall_round_pickups WHERE round_id=? AND slot=?',r.id,body.slot);if(old?.user_id===user)return;
  await db.batch([
   db.prepare(`INSERT INTO hall_round_pickups (round_id,slot,user_id,collected_at) SELECT r.id,?,?,? FROM hall_rounds r JOIN halls h ON h.id=r.hall_id
    JOIN hall_round_members q ON q.round_id=r.id AND q.user_id=? JOIN hall_presence p ON p.hall_id=h.id AND p.user_id=q.user_id
    WHERE r.id=? AND r.status='active' AND r.starts_at<=? AND r.deadline>? AND q.playing=1 AND ${VALID}
    AND p.slot IS NOT NULL AND p.expires_at>? AND p.updated_at>=? AND p.seat_blend<0.1
    AND (p.x-?)*(p.x-?)+(p.z-?)*(p.z-?)<=${ROUND_CONFIRMED_RANGE**2}
    AND (SELECT count(*) FROM hall_round_pickups s WHERE s.round_id=r.id AND s.user_id=q.user_id)<? ON CONFLICT DO NOTHING`).bind(body.slot,user,now,user,r.id,now,now,now,now-ROUND_POSITION_MAX_AGE,p.x,p.x,p.z,p.z,ROUND_PERSON_LIMIT),
   db.prepare(`UPDATE hall_rounds SET status=CASE WHEN (SELECT count(*) FROM hall_round_pickups WHERE round_id=?)=? THEN 'complete' ELSE status END,
    ended_at=CASE WHEN (SELECT count(*) FROM hall_round_pickups WHERE round_id=?)=? THEN ? ELSE ended_at END,revision=revision+1 WHERE id=? AND status='active'`).bind(r.id,ROUND_GOAL,r.id,ROUND_GOAL,now,r.id),
  ]);
  const saved=await first(db,'SELECT user_id FROM hall_round_pickups WHERE round_id=? AND slot=?',r.id,body.slot);
  if(saved?.user_id!==user)fail(409,'not_collected',saved?'伙伴先一步拾起了它。':'还没收取：请确认本轮已开始、你已准备，并走近海风贝。每人最多四枚。');return;
 }
 fail(400,'action','这个操作暂不支持。');
}
export async function handleHallRound(request,{database,identity,now:clock=Date.now},hall){
 let sessionKey;
 try{
  if(!HALL_UUID.test(hall??''))fail(404,'not_found','这个小岛不存在。');
  if(!['GET','POST'].includes(request.method))fail(405,'method','这个操作暂不支持。');
  if(!identity?.userId||!identity.email)fail(401,'sign_in','登录后才能和伙伴接力。');
  if(!database)fail(503,'unavailable','海风接力暂时无法连接。');
  const user=identity.userId,now=clock();sessionKey=await hallHash('visitor-island-session:'+user);await hallAccess(database,hall,user);
  let body;if(request.method==='POST'){body=await hallBody(request);if(body.sessionKey!==sessionKey)fail(409,'account_changed','账号已经改变，请重新打开大厅。');}
  await expire(database,hall,now);if(body)await mutate(database,hall,user,body,now);
  return hallJson({sessionKey,...await snapshot(database,hall,user,now)});
 }catch(error){if(error instanceof HallError)return hallRejected(request,{error:error.code,message:error.message,sessionKey},error.status);console.error('Hall round storage operation failed.');return hallRejected(request,{error:'unavailable',message:'接力记录暂时中断，请刷新确认结果。'},503);}
}
