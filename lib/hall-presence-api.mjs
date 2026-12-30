import {HallError,hallJson,hallRejected,hallBody,HALL_UUID,hallHash} from './hall-http.mjs';
import {HALL_ACCESS,HALL_ISLAND_CAPACITY,HALL_PLAYER_ACCESS} from './hall-access.mjs';
import {WORLD_BOUNDS} from '../explorer/dist/island-data.mjs';
import {START} from '../explorer/dist/vehicle.mjs';
import {COAST_SEAT} from '../explorer/dist/seat-motion.mjs';
const TTL=12000,RESUME_WINDOW=60000;
const resumable=(row,now)=>Boolean(row?.expires_at>0&&row.expires_at>now-RESUME_WINDOW);
const first=(db,sql,...args)=>db.prepare(sql).bind(...args).first();
const fail=(status,code,message)=>{throw new HallError(status,code,message)};
async function access(db,hall,user){if(!await first(db,`SELECT h.id FROM halls h WHERE h.id=? AND ${HALL_ACCESS}`,hall,user,user))fail(403,'locked','大厅访问已结束，请返回大厅确认访问资格。');}
async function snapshot(db,hall,user,now){
 await access(db,hall,user);
 const mine=await first(db,'SELECT lease_id,generation,sequence,expires_at FROM hall_presence WHERE hall_id=? AND user_id=?',hall,user);
 const players=(await db.prepare(`SELECT a.public_id AS id,CASE WHEN p.user_id=h.owner_id THEN h.host_name ELSE m.nickname END AS nickname,
  p.generation AS instance,p.x,p.z,p.heading,p.seat_blend AS seatBlend,p.updated_at AS updatedAt,p.expires_at AS expiresAt,p.user_id=? AS mine,
  (SELECT max(e.created_at) FROM hall_events e WHERE e.hall_id=p.hall_id AND e.user_id=p.user_id AND e.kind='wave' AND e.created_at>?) AS waveAt
  FROM hall_presence p JOIN halls h ON h.id=p.hall_id JOIN account_profiles a ON a.user_id=p.user_id
  LEFT JOIN hall_members m ON m.hall_id=p.hall_id AND m.user_id=p.user_id
  WHERE p.hall_id=? AND p.expires_at>? AND p.slot IS NOT NULL AND ${HALL_PLAYER_ACCESS} ORDER BY p.slot LIMIT ${HALL_ISLAND_CAPACITY}`).bind(user,now-3200,hall,now).all()).results;
 return{serverTime:now,capacity:HALL_ISLAND_CAPACITY,players,ownLease:mine?{id:mine.lease_id,generation:mine.generation,sequence:mine.sequence,active:mine.expires_at>now,resumeAvailable:resumable(mine,now)}:null};
}
function movement(body){const v={x:body.x,z:body.z,heading:body.heading,seatBlend:body.seatBlend};if(Object.values(v).some(n=>typeof n!=='number'||!Number.isFinite(n))||Math.abs(v.heading)>100000||v.seatBlend<0||v.seatBlend>1||(v.x/WORLD_BOUNDS.walkX)**2+(v.z/WORLD_BOUNDS.walkZ)**2>1)fail(400,'position','这个位置暂时无法同步，请回到起点再试。');if(v.seatBlend>0&&Math.hypot(v.x-COAST_SEAT.x,v.z-COAST_SEAT.z)>1.6)fail(400,'position','请靠近海边长椅再坐下。');v.heading=Math.atan2(Math.sin(v.heading),Math.cos(v.heading));return v;}
async function enter(db,hall,user,body,now){
 if(!Number.isSafeInteger(body.generation)||body.generation<0)fail(400,'generation','请先刷新大厅连接。');
 if(body.resumeLeaseId!==undefined&&(typeof body.resumeLeaseId!=='string'||!HALL_UUID.test(body.resumeLeaseId)||body.resumeLeaseId===body.leaseId))fail(400,'lease','请重新连接小岛。');
 const existing=await first(db,'SELECT * FROM hall_presence WHERE hall_id=? AND user_id=?',hall,user);
 if(existing?.lease_id===body.leaseId){
  if(existing.expires_at<=now)fail(409,'expired','散步连接已过期，请重新连接。');
  return{spawn:{x:existing.x,z:existing.z,heading:existing.heading}};
 }
 if(body.resumeLeaseId!==undefined){
  if(existing?.lease_id!==body.resumeLeaseId||existing.generation!==body.generation)fail(409,'superseded','同岛连接已经切换到另一个页面。');
  if(!resumable(existing,now))fail(409,'expired','上次散步已结束，请重新连接。');
 }
 const cutoff=now-RESUME_WINDOW;
 const recent='hall_presence.lease_id=? AND hall_presence.expires_at>? AND hall_presence.expires_at>0';
 const resume=[body.resumeLeaseId??null,cutoff];
 const keepPose=`hall_presence.expires_at>? OR (${recent})`;
 const pose=[now,...resume];
 await db.batch([
  // Release expired slots without keeping them visible to anyone. Retain only
  // the last confirmed coordinates during the same-page recovery window.
  db.prepare('UPDATE hall_presence SET slot=NULL WHERE hall_id=? AND slot IS NOT NULL AND expires_at<=?').bind(hall,now),
  db.prepare(`UPDATE hall_presence AS p SET slot=NULL,x=0,z=0,heading=0,seat_blend=0,expires_at=0
   WHERE hall_id=? AND expires_at>0 AND
   (expires_at<=? OR NOT EXISTS (SELECT 1 FROM halls h WHERE h.id=p.hall_id AND ${HALL_PLAYER_ACCESS}))`).bind(hall,cutoff),
  db.prepare(`INSERT INTO hall_presence (hall_id,user_id,lease_id,generation,sequence,slot,x,z,heading,seat_blend,updated_at,expires_at)
   SELECT h.id,?,?,1,0,s.n,CASE s.n WHEN 0 THEN -4.2 WHEN 1 THEN -1.8 WHEN 2 THEN -6.4 ELSE -8.6 END,
    CASE s.n WHEN 0 THEN 7.05 WHEN 1 THEN 7.8 WHEN 2 THEN 6.4 ELSE 5.2 END,?,0,?,?
   FROM halls h CROSS JOIN (SELECT 0 n UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3) s
   WHERE h.id=? AND ${HALL_ACCESS} AND s.n NOT IN (SELECT slot FROM hall_presence WHERE hall_id=? AND slot IS NOT NULL AND user_id<>?)
   AND (NOT EXISTS (SELECT 1 FROM hall_presence WHERE hall_id=? AND user_id=?) OR EXISTS (SELECT 1 FROM hall_presence WHERE hall_id=? AND user_id=? AND generation=?))
   ORDER BY s.n LIMIT 1
   ON CONFLICT(hall_id,user_id) DO UPDATE SET lease_id=excluded.lease_id,generation=hall_presence.generation+1,sequence=0,slot=excluded.slot,
    x=CASE WHEN ${keepPose} THEN CASE WHEN hall_presence.seat_blend>0 THEN ${COAST_SEAT.approachX} ELSE hall_presence.x END ELSE excluded.x END,
    z=CASE WHEN ${keepPose} THEN CASE WHEN hall_presence.seat_blend>0 THEN ${COAST_SEAT.z} ELSE hall_presence.z END ELSE excluded.z END,
    heading=CASE WHEN ${keepPose} THEN CASE WHEN hall_presence.seat_blend>0 THEN ${COAST_SEAT.heading} ELSE hall_presence.heading END ELSE excluded.heading END,
    seat_blend=0,updated_at=excluded.updated_at,expires_at=excluded.expires_at
    WHERE hall_presence.generation=? AND (? IS NULL OR (${recent}))`)
    .bind(user,body.leaseId,Math.PI/2,now,now+TTL,hall,user,user,hall,user,hall,user,hall,user,body.generation,...pose,...pose,...pose,body.generation,resume[0],...resume),
 ]);
 const saved=await first(db,'SELECT lease_id,generation,x,z,heading,expires_at FROM hall_presence WHERE hall_id=? AND user_id=?',hall,user);
 if(saved?.lease_id!==body.leaseId){
  if(saved&&saved.generation!==body.generation)fail(409,'superseded','另一个页面已更新连接，请重新打开小岛。');
  if(body.resumeLeaseId!==undefined&&!resumable(saved,now))fail(409,'expired','上次散步已结束，请重新连接。');
  fail(409,'capacity','小岛暂时坐满了，最多4位伙伴同时散步，请稍后再来。');
 }
 return{spawn:{x:saved.x,z:saved.z,heading:saved.heading}};
}
async function update(db,hall,user,body,now){
 const p=movement(body);if(!Number.isSafeInteger(body.sequence)||body.sequence<1||body.sequence>2147483647)fail(400,'sequence','请重新连接小岛。');
 const prior=await first(db,'SELECT * FROM hall_presence WHERE hall_id=? AND user_id=?',hall,user);
 if(!prior||prior.lease_id!==body.leaseId)fail(409,'superseded','此账号的散步已切换到另一个页面。');
 if(prior.expires_at<=now)fail(409,'expired','同岛连接已过期，请重新连接继续散步。');
 if(body.sequence<=prior.sequence)fail(409,'order','位置记录已更新，旧位置不会覆盖新位置。');
 if(now-prior.updated_at<200)fail(429,'pace','更新有些快，请稍等。');
 const reset=Math.hypot(p.x-START.x,p.z-START.z)<.15;
 if(!reset&&Math.hypot(p.x-prior.x,p.z-prior.z)>2+4*(now-prior.updated_at)/1000)fail(400,'position','位置跨度过大，请回到起点再试。');
 const saved=await first(db,`UPDATE hall_presence SET x=?,z=?,heading=?,seat_blend=?,sequence=?,updated_at=?,expires_at=?
  WHERE hall_id=? AND user_id=? AND lease_id=? AND sequence<? AND expires_at>? AND updated_at<=?
  AND EXISTS (SELECT 1 FROM halls h WHERE h.id=hall_presence.hall_id AND ${HALL_ACCESS}) RETURNING lease_id`,p.x,p.z,p.heading,p.seatBlend,body.sequence,now,now+TTL,hall,user,body.leaseId,body.sequence,now,now-200,user,user);
 if(!saved)fail(409,'superseded','连接已经改变，请重新读取小岛。');return{};
}
export async function handleHallPresence(request,{database,identity,now:clock=Date.now},hall){
 let sessionKey;
 try{
  if(!HALL_UUID.test(hall??''))fail(404,'not_found','这个小岛暂时无法进入。');
  if(!['GET','POST'].includes(request.method))fail(405,'method','这个操作暂不支持。');
  if(!identity?.userId||!identity?.email)fail(401,'sign_in','登录后才能和伙伴一起散步。');
  if(!database)fail(503,'unavailable','同岛连接暂时无法使用。');
  const user=identity.userId,now=clock();sessionKey=await hallHash('visitor-island-session:'+user);let extra={};
  if(request.method==='POST'){
   const body=await hallBody(request);if(body.sessionKey!==sessionKey)fail(409,'account_changed','登录账号已改变，请重新打开大厅。');
   if(!HALL_UUID.test(body.leaseId??''))fail(400,'lease','请重新连接小岛。');
   if(body.action==='leave'){
    await database.batch([database.prepare('UPDATE hall_presence SET slot=NULL,x=0,z=0,heading=0,seat_blend=0,expires_at=0 WHERE hall_id=? AND user_id=? AND lease_id=?').bind(hall,user,body.leaseId)]);return hallJson({left:true});
   }
   await access(database,hall,user);
   if(body.action==='enter')extra=await enter(database,hall,user,body,now);
   else if(body.action==='update')extra=await update(database,hall,user,body,now);
   else fail(400,'action','这个操作暂不支持。');
  }
  return hallJson({signedIn:true,sessionKey,...await snapshot(database,hall,user,now),...extra});
 }catch(error){
  if(error instanceof HallError)return hallRejected(request,{error:error.code,message:error.message,sessionKey},error.status);
  console.error('Hall presence storage operation failed.');return hallRejected(request,{error:'unavailable',message:'同岛连接暂时中断，请稍后重试。'},503);
 }
}
