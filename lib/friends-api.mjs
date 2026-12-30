import {HallError,hallJson,hallRejected,hallBody,HALL_UUID,hallHash} from './hall-http.mjs';
import {HALL_ACCESS,ACCEPTED_FRIEND,MEMBER_VALID} from './hall-access.mjs';
const first=(db,sql,...args)=>db.prepare(sql).bind(...args).first();
const rows=async(db,sql,...args)=>(await db.prepare(sql).bind(...args).all()).results;
const COUNT_FRIENDS="(SELECT count(*) FROM friendships x WHERE x.status='accepted' AND (x.low_id=? OR x.high_id=?))";
const COUNT_PENDING="(SELECT count(*) FROM friendships x WHERE x.status='pending' AND (x.low_id=? OR x.high_id=?))";
const PEER=`(p.id=? OR EXISTS (SELECT 1 FROM hall_members m JOIN halls h ON h.id=m.hall_id WHERE m.hall_id=? AND m.user_id=p.owner_id AND m.status='active' AND ${MEMBER_VALID}))`;
const fail=(status,code,message)=>{throw new HallError(status,code,message)};
async function ownHall(db,user){const hall=await first(db,'SELECT id,host_name,owner_id FROM halls WHERE owner_id=?',user);if(!hall)fail(409,'create_hall','请先创建自己的大厅和称呼，再认识新朋友。');return hall;}
async function contextAccess(db,user,id){
 if(!HALL_UUID.test(id??''))fail(400,'context','请从大厅伙伴列表认识好友。');
 const allowed=await first(db,`SELECT h.id FROM halls h WHERE h.id=? AND ${HALL_ACCESS}`,id,user,user);
 if(!allowed)fail(403,'context','进入大厅后，才能认识这里的伙伴。');
}
async function snapshot(db,user,context,allowLost=false){
 const own=await first(db,'SELECT id FROM halls WHERE owner_id=?',user);
 const relations=await rows(db,`SELECT f.id,f.status,f.revision,(f.sender_id=?) AS outgoing,h.id AS hallId,h.title,h.host_name AS nickname,
  (f.status='accepted' AND EXISTS (SELECT 1 FROM hall_members member
    WHERE member.hall_id=h.id AND member.user_id=? AND member.status='removed')) AS visitPaused
  FROM friendships f JOIN halls h ON h.owner_id=CASE WHEN f.low_id=? THEN f.high_id ELSE f.low_id END
  WHERE (f.low_id=? OR f.high_id=?) AND f.status IN ('pending','accepted') ORDER BY f.updated_at DESC,f.id LIMIT 72`,user,user,user,user,user);
 let peers=[];
 if(context){try{await contextAccess(db,user,context);}catch(error){if(allowLost&&error instanceof HallError&&error.code==='context')return{ownHallId:own?.id??null,relations,peers:[],contextLost:true};throw error;}peers=await rows(db,`SELECT p.id AS hallId,p.host_name AS nickname,p.title FROM halls p WHERE p.owner_id<>? AND ${PEER} ORDER BY p.host_name,p.id LIMIT 33`,user,context,context);}
 return{ownHallId:own?.id??null,relations,peers};
}
async function requestFriend(db,user,body,now){
 await ownHall(db,user);await contextAccess(db,user,body.contextHallId);
 if(!HALL_UUID.test(body.hallId??''))fail(400,'fields','请从大厅伙伴列表选择好友。');
 const target=await first(db,`SELECT p.owner_id FROM halls p WHERE p.id=? AND p.owner_id<>? AND ${PEER}`,body.hallId,user,body.contextHallId,body.contextHallId);
 if(!target)fail(403,'peer','请从当前大厅认识伙伴。');
 const [low,high]=[user,target.owner_id].sort();
 const prior=await first(db,'SELECT * FROM friendships WHERE low_id=? AND high_id=?',low,high);
 if(prior?.status==='accepted'||prior?.status==='pending'&&prior.sender_id===user)return;
 if(prior?.status==='pending')fail(409,'incoming','对方已经向你发来申请，请在收到的申请中接受。');
 if(prior&&now-prior.updated_at<86400000)fail(429,'cooldown','请给彼此一点时间，明天再发送申请。');
 await db.batch([db.prepare(`INSERT INTO friendships (id,low_id,high_id,sender_id,status,revision,updated_at)
  SELECT ?,?,?,?,'pending',1,? WHERE ${COUNT_FRIENDS}<32 AND ${COUNT_FRIENDS}<32 AND ${COUNT_PENDING}<20 AND ${COUNT_PENDING}<20
  ON CONFLICT(low_id,high_id) DO UPDATE SET sender_id=excluded.sender_id,status='pending',revision=friendships.revision+1,updated_at=excluded.updated_at
  WHERE friendships.status IN ('declined','cancelled','removed') AND friendships.updated_at<=?`).bind(crypto.randomUUID(),low,high,user,now,user,user,target.owner_id,target.owner_id,user,user,target.owner_id,target.owner_id,now-86400000)]);
 const result=await first(db,'SELECT status,sender_id FROM friendships WHERE low_id=? AND high_id=?',low,high);
 if(result?.status!=='pending'||result.sender_id!==user)fail(409,'limit','好友或申请名额已满，请先整理现有关系。');
}
async function change(db,user,body,now){
 if(!HALL_UUID.test(body.id??'')||!Number.isSafeInteger(body.revision)||body.revision<1)fail(400,'fields','请刷新好友列表后再操作。');
 const edge=await first(db,'SELECT * FROM friendships WHERE id=? AND (low_id=? OR high_id=?)',body.id,user,user);
 if(!edge)fail(404,'relation','这条好友关系暂时无法访问。');
 const transitions={accept:['pending','accepted',false],decline:['pending','declined',false],cancel:['pending','cancelled',true],remove:['accepted','removed',null]};
 const transition=transitions[body.action];if(!transition)fail(400,'action','这个操作暂不支持。');
 const [from,to,sender]=transition;
 if(sender!==null&&(edge.sender_id===user)!==sender)fail(403,'permission','你不能操作对方的申请。');
 if(edge.revision!==body.revision||edge.status!==from)fail(409,'conflict','好友关系已更新，请查看最新列表。');
 const conditions=to==='accepted'?` AND ${COUNT_FRIENDS}<32 AND ${COUNT_FRIENDS}<32`:'';
 const args=[to,now,edge.id,body.revision,from,...(to==='accepted'?[edge.low_id,edge.low_id,edge.high_id,edge.high_id]:[])];
 const statements=[db.prepare(`UPDATE friendships SET status=?,revision=revision+1,updated_at=? WHERE id=? AND revision=? AND status=?${conditions}`).bind(...args)];
 if(to==='removed'){
  const endedVisit=`m.source='friend' AND m.status='active' AND
   ((m.user_id=? AND m.hall_id=(SELECT id FROM halls WHERE owner_id=?)) OR (m.user_id=? AND m.hall_id=(SELECT id FROM halls WHERE owner_id=?)))
   AND EXISTS (SELECT 1 FROM friendships WHERE id=? AND status='removed' AND revision=?)`;
  const visitArgs=[edge.low_id,edge.high_id,edge.high_id,edge.low_id,edge.id,body.revision+1];
  // Clear presence before removing the matching visits so a later invitation starts a new walk.
  statements.push(
   db.prepare(`UPDATE hall_presence SET slot=NULL,x=0,z=0,heading=0,seat_blend=0,expires_at=0
    WHERE (hall_id,user_id) IN (SELECT m.hall_id,m.user_id FROM hall_members m WHERE ${endedVisit})`).bind(...visitArgs),
   db.prepare(`DELETE FROM hall_members AS m WHERE ${endedVisit}`).bind(...visitArgs),
  );
 }
 await db.batch(statements);
 const saved=await first(db,'SELECT revision,status FROM friendships WHERE id=?',edge.id);
 if(saved.revision!==body.revision+1||saved.status!==to)fail(409,'conflict','好友关系已更新或名额已满，请刷新后重试。');
}
async function visit(db,user,body,now){
 const own=await ownHall(db,user);
 if(!HALL_UUID.test(body.hallId??''))fail(400,'fields','请选择一位好友的大厅。');
 const hall=await first(db,`SELECT h.id,h.owner_id FROM halls h WHERE h.id=? AND ${ACCEPTED_FRIEND('h.owner_id','?')}`,body.hallId,user,user);
 if(!hall)fail(403,'friend','成为好友后才可以通过这里串门。');
 const prior=await first(db,'SELECT status FROM hall_members WHERE hall_id=? AND user_id=?',hall.id,user);
 if(prior?.status==='removed')fail(403,'removed','主人已暂停你的访问，请联系主人重新允许。');
 // A friend already in the hall can refresh their nickname without taking another seat.
 await db.batch([db.prepare(`INSERT INTO hall_members (hall_id,user_id,nickname,status,joined_at,source)
  SELECT h.id,?,?,'active',?,'friend' FROM halls h WHERE h.id=? AND
  ${ACCEPTED_FRIEND('h.owner_id','?')}
  AND ((SELECT count(*) FROM hall_members WHERE hall_id=h.id AND status='active' AND source<>'left')<32
    OR EXISTS (SELECT 1 FROM hall_members seat WHERE seat.hall_id=h.id AND seat.user_id=?
      AND seat.status='active' AND seat.source='friend'))
  ON CONFLICT(hall_id,user_id) DO UPDATE SET nickname=excluded.nickname,source='friend',
    joined_at=CASE WHEN hall_members.source='left' THEN max(hall_members.joined_at+1,excluded.joined_at)
      ELSE hall_members.joined_at END
  WHERE hall_members.status='active' AND hall_members.source IN ('left','friend')`).bind(user,own.host_name,now,hall.id,user,user,user)]);
 const member=await first(db,`SELECT m.status,${MEMBER_VALID} AS allowed FROM hall_members m JOIN halls h ON h.id=m.hall_id
  WHERE m.hall_id=? AND m.user_id=?`,hall.id,user);
 if(member?.status==='removed')fail(403,'removed','主人已暂停你的访问，请联系主人重新允许。');
 if(member?.status!=='active'||!member.allowed)fail(409,'capacity','好友的大厅暂时坐满了，稍后再来吧。');
 return{visitUrl:'/hall/'+hall.id};
}
export async function handleFriends(request,{database,identity,now:clock=Date.now}){
 let sessionKey;
 try{
  if(!['GET','POST'].includes(request.method))fail(405,'method','这个操作暂不支持。');
  if(!identity?.userId||!identity?.email)fail(401,'sign_in','登录后才能查看好友。');
  if(!database)fail(503,'unavailable','好友列表暂时无法连接。');
  const user=identity.userId;sessionKey=await hallHash('visitor-island-session:'+user);
  let extra={};
  if(request.method==='POST'){
   const body=await hallBody(request);if(body.sessionKey!==sessionKey)fail(409,'account_changed','登录账号已经改变，请刷新页面。');
   if(body.action==='request')await requestFriend(database,user,body,clock());
   else if(body.action==='visit')extra=await visit(database,user,body,clock());
   else await change(database,user,body,clock());
  }
  return hallJson({signedIn:true,sessionKey,...await snapshot(database,user,new URL(request.url).searchParams.get('hall'),request.method==='POST'),...extra});
 }catch(error){
  if(error instanceof HallError)return hallRejected(request,{error:error.code,message:error.message,sessionKey},error.status);
  console.error('Friend storage operation failed.');return hallRejected(request,{error:'unavailable',message:'好友列表暂时无法连接，请稍后重试。'},503);
 }
}
