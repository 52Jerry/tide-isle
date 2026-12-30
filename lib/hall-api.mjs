import {HallError,hallJson,hallRejected,hallBody,hallText,HALL_UUID,HALL_INVITE_TOKEN,hallHash} from './hall-http.mjs';
import {HALL_ACCESS,MEMBER_VALID,HALL_ISLAND_CAPACITY,HALL_PLAYER_ACCESS,ACCEPTED_FRIEND} from './hall-access.mjs';
const validInvite=token=>typeof token==='string'&&HALL_INVITE_TOKEN.test(token);
const ACCESS=HALL_ACCESS;
const ACTIVE_MEMBERS=`(SELECT count(*) FROM hall_members m WHERE m.hall_id=h.id AND m.status='active' AND ${MEMBER_VALID})`;
const ACTIVE_FRIEND_SEAT=`EXISTS (SELECT 1 FROM hall_members m WHERE m.hall_id=h.id AND m.user_id=?
 AND m.status='active' AND m.source='friend' AND ${MEMBER_VALID})`;
const INVITE_ROOM=`(${ACTIVE_MEMBERS}<32 OR ${ACTIVE_FRIEND_SEAT})`;
const ISLAND_COUNT=`(SELECT count(*) FROM hall_presence p WHERE p.hall_id=h.id AND p.expires_at>? AND p.slot IS NOT NULL AND ${HALL_PLAYER_ACCESS}) AS islandCount`;
const first=(db,sql,...args)=>db.prepare(sql).bind(...args).first();
const rows=async(db,sql,...args)=>(await db.prepare(sql).bind(...args).all()).results;
const dayKey=now=>new Date(now+8*3600000).toISOString().slice(0,10);
function profileInsert(db,identity,now){const name=[...(identity.fullName?.trim()||'小岛居民')].slice(0,30).join('');return db.prepare('INSERT INTO account_profiles (user_id,public_id,display_name,created_at) VALUES (?,?,?,?) ON CONFLICT(user_id) DO NOTHING').bind(identity.userId,crypto.randomUUID(),name,now);}
function membership(db,id,user){
 return first(db,`SELECT m.nickname,m.status,m.source,m.joined_at,${MEMBER_VALID} AS allowed FROM hall_members m JOIN halls h ON h.id=m.hall_id WHERE m.hall_id=? AND m.user_id=?`,id,user);
}
async function hallAccess(db,id,user){
 const h=await first(db,'SELECT * FROM halls WHERE id=?',id);if(!h)throw new HallError(404,'not_found','这个大厅暂时无法访问。');
 if(h.owner_id===user)return{hall:h,role:'owner'};
 const member=await membership(db,id,user);
 if(member?.status==='removed')throw new HallError(403,'removed','主人已暂停你的访问，重新允许后可以再来。');
 if(member?.status!=='active'||!member.allowed)throw new HallError(403,'locked','这个大厅仅向已加入的伙伴开放。');
 return{hall:h,role:'member',member};
}
function ownerOnly(access){if(access.role!=='owner')throw new HallError(403,'owner','只有大厅主人可以进行这项操作。');}
function settings(value){const title=hallText(value.title,40),hostName=hallText(value.hostName,20),description=hallText(value.description??'',160,true);if(!['ocean','slate','lavender'].includes(value.theme))throw new HallError(400,'fields','请选择一种冷色主题。');return{title,hostName,description,theme:value.theme};}
async function snapshot(db,id,user,now){
 const {hall:h,role,member}=await hallAccess(db,id,user),day=dayKey(now);
 const members=role==='owner'?await rows(db,`SELECT p.public_id AS id,m.nickname,m.status,m.joined_at AS joinedAt
  FROM hall_members m JOIN account_profiles p ON p.user_id=m.user_id WHERE m.hall_id=? AND m.source<>'left'
  ORDER BY (m.status='active') DESC,m.joined_at DESC LIMIT 100`,id):[];
 const invites=role==='owner'?await rows(db,`SELECT i.token_hash AS id,i.max_uses AS maxUses,i.expires_at AS expiresAt,i.revoked_at AS revokedAt,
  (SELECT count(*) FROM hall_redemptions r WHERE r.invite_hash=i.token_hash) AS uses
  FROM hall_invites i WHERE i.hall_id=?
  ORDER BY (i.revoked_at IS NULL AND i.expires_at>?) DESC,i.created_at DESC,i.token_hash LIMIT 20`,id,now):[];
 const events=await rows(db,`SELECT e.id,e.kind,e.created_at AS createdAt,CASE WHEN e.user_id=h.owner_id THEN h.host_name ELSE m.nickname END AS nickname
  FROM hall_events e JOIN halls h ON h.id=e.hall_id LEFT JOIN hall_members m ON m.hall_id=e.hall_id AND m.user_id=e.user_id
  WHERE e.hall_id=? ORDER BY e.created_at DESC,e.id DESC LIMIT 20`,id);
 // Today's lanterns stay lit after a friendship-only visit and its nickname are removed.
 const lanterns=await rows(db,`SELECT l.slot,CASE WHEN l.user_id=h.owner_id THEN h.host_name ELSE COALESCE(m.nickname,'伙伴') END AS nickname,l.user_id=? AS mine
  FROM hall_lanterns l JOIN halls h ON h.id=l.hall_id LEFT JOIN hall_members m ON m.hall_id=l.hall_id AND m.user_id=l.user_id
  WHERE l.hall_id=? AND l.day=? ORDER BY l.slot`,user,id,day);
 const count=await first(db,`SELECT ${ACTIVE_MEMBERS} AS n FROM halls h WHERE h.id=?`,id);
 // The lobby needs display names, not positions or connection identifiers.
 const online=await rows(db,`SELECT CASE WHEN p.user_id=h.owner_id THEN h.host_name ELSE member.nickname END AS nickname,p.user_id=? AS mine
  FROM hall_presence p JOIN halls h ON h.id=p.hall_id
  LEFT JOIN hall_members member ON member.hall_id=p.hall_id AND member.user_id=p.user_id
  WHERE p.hall_id=? AND p.expires_at>? AND p.slot IS NOT NULL AND ${HALL_PLAYER_ACCESS} AND ${ACCESS}
  ORDER BY p.slot LIMIT ${HALL_ISLAND_CAPACITY}`,user,id,now,user,user);
 const island={capacity:HALL_ISLAND_CAPACITY,players:online.map(p=>({nickname:p.nickname,mine:Boolean(p.mine)}))};
 return{hall:{id:h.id,title:h.title,hostName:h.host_name,description:h.description,theme:h.theme,revision:h.revision},role,
  nickname:role==='owner'?h.host_name:member.nickname,...(member?{joinedAt:member.joined_at,membershipSource:member.source}:{}),memberCount:count.n,island,members,invites,events,lanterns,day};
}
async function inviteStatus(db,id,user,token,now){
 if(!validInvite(token))return{state:'expired'};
 const hash=await hallHash(token);
 const invite=await first(db,`SELECT i.revoked_at,i.expires_at,i.max_uses,
  (SELECT count(*) FROM hall_redemptions r WHERE r.invite_hash=i.token_hash) AS used,
  EXISTS (SELECT 1 FROM hall_redemptions r WHERE r.invite_hash=i.token_hash AND r.user_id=?) AS redeemed,
  ${INVITE_ROOM} AS room
  FROM hall_invites i JOIN halls h ON h.id=i.hall_id WHERE i.token_hash=? AND h.id=?`,user,user,hash,id);
 if(!invite||invite.revoked_at!==null||invite.expires_at<=now)return{state:'expired'};
 if(!invite.room||(!invite.redeemed&&invite.used>=invite.max_uses))return{state:'full'};
 return{state:'ready',hash};
}
async function join(db,id,identity,body,now){
 if(!validInvite(body.token))throw new HallError(403,'invitation','这份邀请不可用，请向主人索取新链接。');
 const user=identity.userId,existing=await membership(db,id,user);
 if(existing?.status==='active'&&existing.source==='invite')return;
 if(existing?.status==='removed')throw new HallError(403,'removed','主人已暂停你的访问，请联系主人重新允许进入。');
 const {state,hash}=await inviteStatus(db,id,user,body.token,now);
 if(state==='expired')throw new HallError(403,'invitation','这份邀请已失效，请向主人索取新链接。');
 if(state==='full')throw new HallError(403,'invitation','邀请名额已用完或大厅已满，请联系主人。');
 const nickname=existing?.status==='active'&&existing.allowed ? existing.nickname : hallText(body.nickname,20);
 await db.batch([
  profileInsert(db,identity,now),
  db.prepare(`INSERT INTO hall_redemptions (invite_hash,user_id,created_at)
   SELECT i.token_hash,?,? FROM hall_invites i JOIN halls h ON h.id=i.hall_id WHERE i.token_hash=? AND i.hall_id=? AND i.revoked_at IS NULL AND i.expires_at>?
   AND (SELECT count(*) FROM hall_redemptions r WHERE r.invite_hash=i.token_hash)<i.max_uses
   AND NOT EXISTS (SELECT 1 FROM hall_members m WHERE m.hall_id=i.hall_id AND m.user_id=?
    AND (m.status='removed' OR (m.status='active' AND m.source='invite')))
   AND ${INVITE_ROOM}
   ON CONFLICT(invite_hash,user_id) DO NOTHING`).bind(user,now,hash,id,now,user,user),
  db.prepare(`INSERT INTO hall_members (hall_id,user_id,nickname,status,joined_at)
   SELECT i.hall_id,?,?,'active',? FROM hall_redemptions r JOIN hall_invites i ON i.token_hash=r.invite_hash JOIN halls h ON h.id=i.hall_id
   WHERE r.invite_hash=? AND r.user_id=? AND i.hall_id=? AND i.revoked_at IS NULL AND i.expires_at>?
   AND ${INVITE_ROOM}
   ON CONFLICT(hall_id,user_id) DO UPDATE SET nickname=excluded.nickname,joined_at=max(hall_members.joined_at+1,excluded.joined_at),source='invite'
   WHERE hall_members.status='active' AND hall_members.source IN ('friend','left')`).bind(user,nickname,now,hash,user,id,now,user),
 ]);
 const result=await membership(db,id,user);
 if(result?.status==='removed')throw new HallError(403,'removed','主人已暂停你的访问，请联系主人重新允许进入。');
 if(result?.status!=='active'||result.source!=='invite')throw new HallError(403,'invitation','邀请名额已用完或大厅已满，请联系主人。');
}
async function leaveHall(db,id,user,joinedAt){
 if(!Number.isSafeInteger(joinedAt)||joinedAt<1)throw new HallError(400,'member_version','请重新打开大厅后再离开。');
 const hall=await first(db,'SELECT owner_id FROM halls WHERE id=?',id);
 if(!hall)throw new HallError(404,'not_found','这个大厅暂时无法访问。');
 if(hall.owner_id===user)throw new HallError(403,'owner','你是这个大厅的主人。');
 // Keep the member row so earlier waves and lanterns still have a display name.
 await db.batch([
  db.prepare(`UPDATE hall_members SET source='left' WHERE hall_id=? AND user_id=? AND status='active'
   AND source IN ('invite','friend') AND joined_at=?`).bind(id,user,joinedAt),
  db.prepare(`UPDATE hall_presence SET slot=NULL,x=0,z=0,heading=0,seat_blend=0,expires_at=0
   WHERE hall_id=? AND user_id=? AND EXISTS (SELECT 1 FROM hall_members m WHERE m.hall_id=hall_presence.hall_id
   AND m.user_id=hall_presence.user_id AND m.status='active' AND m.source='left' AND m.joined_at=?)`).bind(id,user,joinedAt),
 ]);
 const member=await membership(db,id,user);
 if(member?.status==='removed')throw new HallError(403,'removed','主人已暂停你的访问，重新允许后可以再来。');
 if(!member)throw new HallError(403,'locked','这个大厅仅向已加入的伙伴开放。');
 if(member.source!=='left'||member.joined_at!==joinedAt)throw new HallError(409,'member_version','来访状态已经更新，请重新确认。');
 return {left:true};
}
async function action(db,id,identity,body,now){
 const user=identity.userId;
 if(body.action==='join'){
  const owner=await first(db,'SELECT owner_id FROM halls WHERE id=?',id);if(owner?.owner_id===user)return{};
  await join(db,id,identity,body,now);return{};
 }
 const access=await hallAccess(db,id,user);
 if(['invite','revoke','remove_member','restore_member'].includes(body.action))ownerOnly(access);
 if(body.action==='invite'){
  if(!validInvite(body.token)||!HALL_UUID.test(body.operationId??''))throw new HallError(400,'invite','请重新创建邀请。');
  const tokenHash=await hallHash(body.token),prior=await first(db,'SELECT token_hash FROM hall_invites WHERE hall_id=? AND operation_id=?',id,body.operationId);
  if(prior&&prior.token_hash!==tokenHash)throw new HallError(409,'operation','这次邀请的内容发生了变化，请重新创建。');
  if(!prior){
   await db.batch([db.prepare(`INSERT INTO hall_invites (token_hash,hall_id,operation_id,max_uses,expires_at,created_at)
    SELECT ?,?,?,8,?,? WHERE (SELECT count(*) FROM hall_invites WHERE hall_id=? AND revoked_at IS NULL AND expires_at>?)<5
    ON CONFLICT(hall_id,operation_id) DO NOTHING`).bind(tokenHash,id,body.operationId,now+7*86400000,now,id,now)]);
  }
  const saved=await first(db,'SELECT token_hash,revoked_at,expires_at FROM hall_invites WHERE hall_id=? AND operation_id=?',id,body.operationId);
  if(!saved)throw new HallError(409,'invite_limit','已有5份有效邀请，请先撤销不用的链接。');
  if(saved.token_hash!==tokenHash)throw new HallError(409,'operation','邀请内容冲突，请重新创建。');
  if(saved.revoked_at!==null||saved.expires_at<=now)throw new HallError(409,'invitation','这份邀请已失效，请重新创建。');
  return{joinUrl:'/hall/'+id+'?invite='+body.token,inviteId:tokenHash};
 }
 if(body.action==='revoke'){
  if(!/^[a-f0-9]{64}$/.test(body.inviteId??''))throw new HallError(400,'invite','请选择一份邀请。');
  await db.batch([db.prepare('UPDATE hall_invites SET revoked_at=COALESCE(revoked_at,?) WHERE hall_id=? AND token_hash=?').bind(now,id,body.inviteId)]);return{};
 }
 if(body.action==='remove_member'||body.action==='restore_member'){
  if(!HALL_UUID.test(body.memberId??''))throw new HallError(400,'member','请选择一位访客。');
  const status=body.action==='remove_member'?'removed':'active';
  // Lift the pause even after a friendship ends, without allocating a seat or granting invite access.
  const statement=status==='removed'
   ?db.prepare(`UPDATE hall_members SET status='removed' WHERE hall_id=? AND user_id=(SELECT user_id FROM account_profiles WHERE public_id=?) AND source<>'left'`).bind(id,body.memberId)
   :db.prepare(`UPDATE hall_members AS m
    SET status='active',source=CASE WHEN ${MEMBER_VALID} THEN m.source ELSE 'left' END,joined_at=max(m.joined_at+1,?)
    FROM halls h WHERE h.id=m.hall_id AND h.id=? AND m.user_id=(SELECT user_id FROM account_profiles WHERE public_id=?)
    AND m.status='removed' AND (NOT ${MEMBER_VALID} OR ${ACTIVE_MEMBERS}<32)`).bind(now,id,body.memberId);
  const statements=[statement];if(status==='removed')statements.push(db.prepare(`UPDATE hall_presence SET slot=NULL,x=0,z=0,heading=0,seat_blend=0,expires_at=0 WHERE hall_id=? AND user_id=(SELECT user_id FROM account_profiles WHERE public_id=?) AND EXISTS (SELECT 1 FROM hall_members m WHERE m.hall_id=hall_presence.hall_id AND m.user_id=hall_presence.user_id AND m.status='removed')`).bind(id,body.memberId));
  await db.batch(statements);
  if(status==='active'){
   const restored=await first(db,'SELECT m.status,m.source FROM hall_members m JOIN account_profiles p ON p.user_id=m.user_id WHERE m.hall_id=? AND p.public_id=?',id,body.memberId);
   if(!restored)throw new HallError(404,'member','这位访客不在当前大厅中。');
   if(restored.status!=='active')throw new HallError(409,'capacity','大厅已满，请先调整当前访客，再重新允许进入。');
   if(restored.source==='left')return{restoredNeedsInvite:true};
  }
  return{};
 }
 if(body.action==='wave'){
  if(!HALL_UUID.test(body.operationId??''))throw new HallError(400,'operation','请再挥一次手。');
  await db.batch([db.prepare(`INSERT INTO hall_events (id,hall_id,user_id,operation_id,kind,created_at)
   SELECT ?,h.id,?,?,'wave',? FROM halls h WHERE h.id=? AND ${ACCESS}
   AND NOT EXISTS (SELECT 1 FROM hall_events e WHERE e.hall_id=h.id AND e.user_id=? AND e.created_at>?)
   ON CONFLICT(hall_id,user_id,operation_id) DO NOTHING`).bind(crypto.randomUUID(),user,body.operationId,now,id,user,user,user,now-3000)]);
  await hallAccess(db,id,user);
  const saved=await first(db,'SELECT id FROM hall_events WHERE hall_id=? AND user_id=? AND operation_id=?',id,user,body.operationId);
  if(!saved)throw new HallError(429,'cooldown','刚刚已经挥过手啦，稍等一会儿再试。');return{};
 }
 if(body.action==='light'){
  if(!Number.isInteger(body.slot)||body.slot<0||body.slot>2)throw new HallError(400,'slot','请选择一盏海风灯。');
  const day=dayKey(now);
  await db.batch([db.prepare(`INSERT INTO hall_lanterns (hall_id,day,slot,user_id,created_at)
   SELECT h.id,?,?,?,? FROM halls h WHERE h.id=? AND ${ACCESS} ON CONFLICT DO NOTHING`).bind(day,body.slot,user,now,id,user,user)]);
  await hallAccess(db,id,user);
  const saved=await first(db,'SELECT slot FROM hall_lanterns WHERE hall_id=? AND day=? AND user_id=?',id,day,user);
  if(saved?.slot!==body.slot)throw new HallError(409,'lantern',saved?'你今天已经点亮过一盏了，等伙伴一起吧。':'这盏灯刚被伙伴点亮，请选另一盏。');return{};
 }
 throw new HallError(400,'action','这个操作暂不支持。');
}
/** @param {string|null} [id] */
export async function handleHalls(request,{database,identity,signInPath,signOutPath,now:clock=Date.now},id=null){
 const paths={signInPath,signOutPath},method=request.method;let sessionKey;
 try{
  if(!['GET','POST','PUT'].includes(method)||id&&method==='PUT')throw new HallError(405,'method','这个操作暂不支持。');
  if(id&&!HALL_UUID.test(id))throw new HallError(404,'not_found','这个大厅暂时无法访问。');
  if(!identity?.userId||!identity?.email){
   if(method==='GET'&&!id)return hallJson({signedIn:false,hall:null,joined:[],...paths});
   throw new HallError(401,'sign_in','登录后才能进入个人大厅。');
  }
  if(!database)throw new HallError(503,'unavailable','大厅暂时没有准备好，请稍后再来。');
  const user=identity.userId,now=clock();sessionKey=await hallHash('visitor-island-session:'+user);
  const auth={signedIn:true,sessionKey,...paths};
  if(method==='GET'){
   if(id){
    const tokens=new URL(request.url).searchParams.getAll('invite');
    const token=tokens.length===1&&validInvite(tokens[0])?tokens[0]:null;
    try{
     const room=await snapshot(database,id,user,now);
     const invitation=token&&room.membershipSource==='friend'?(await inviteStatus(database,id,user,token,now)).state:undefined;
     return hallJson({...auth,...room,invitation});
    }
    catch(error){
     if(!(error instanceof HallError)||error.code!=='locked')throw error;
     const invitation=token?(await inviteStatus(database,id,user,token,now)).state:undefined;
     const entry=await first(database,`SELECT CASE WHEN m.status='removed' THEN 0
      ELSE ${ACCEPTED_FRIEND('h.owner_id','?')} END AS friendVisitAvailable,
      CASE WHEN m.status='active' AND m.source='left' THEN m.joined_at END AS leftJoinedAt
      FROM halls h LEFT JOIN hall_members m ON m.hall_id=h.id AND m.user_id=? WHERE h.id=?`,user,user,user,id);
     return hallJson({...auth,error:error.code,message:error.message,invitation,
      ...(entry?.friendVisitAvailable?{friendVisitAvailable:true}:{}),
      ...(entry?.leftJoinedAt!=null?{leftJoinedAt:entry.leftJoinedAt}:{})},error.status);
    }
   }
   const own=await first(database,`SELECT h.id,h.title,h.host_name AS hostName,h.theme,${ISLAND_COUNT} FROM halls h WHERE h.owner_id=?`,now,user);
   const joined=await rows(database,`SELECT h.id,h.title,h.host_name AS hostName,h.theme,${ISLAND_COUNT} FROM hall_members m JOIN halls h ON h.id=m.hall_id
    WHERE m.user_id=? AND m.status='active' AND ${MEMBER_VALID} ORDER BY m.joined_at DESC LIMIT 100`,now,user);
   const contexts=new URL(request.url).searchParams.getAll('fromHall');
   const context=contexts.length===1&&HALL_UUID.test(contexts[0])?contexts[0].toLowerCase():null;
   const member=!own&&context&&joined.some(item=>item.id===context)?await membership(database,context,user):null;
   const setupNickname=member?.status==='active'&&member.allowed&&member.source==='invite'
    ?{hallId:context,nickname:member.nickname}:undefined;
   return hallJson({...auth,hall:own,joined,setupNickname});
  }
  const body=await hallBody(request);
  if(body.sessionKey!==sessionKey)throw new HallError(409,'account_changed','登录账号已经改变，请刷新页面后再操作。');
  if(id&&body.action==='leave_hall')return hallJson({...auth,...await leaveHall(database,id,user,body.joinedAt)});
  if(id)return hallJson({...auth,...await action(database,id,identity,body,now),...await snapshot(database,id,user,now)});
  const value=settings(body);
  if(method==='POST'){
   await database.batch([profileInsert(database,identity,now),database.prepare(`INSERT INTO halls (id,owner_id,title,host_name,description,theme,revision,created_at,updated_at)
    SELECT public_id,user_id,?,?,?,?,1,?,? FROM account_profiles WHERE user_id=? ON CONFLICT(owner_id) DO NOTHING`).bind(value.title,value.hostName,value.description,value.theme,now,now,user)]);
   const own=await first(database,'SELECT id FROM halls WHERE owner_id=?',user);return hallJson({...auth,...await snapshot(database,own.id,user,now)},201);
  }
  if(!Number.isSafeInteger(body.revision)||body.revision<1)throw new HallError(400,'revision','请先读取最新的大厅设置。');
  const changed=await first(database,`UPDATE halls SET title=?,host_name=?,description=?,theme=?,revision=revision+1,updated_at=?
   WHERE owner_id=? AND revision=? RETURNING id`,value.title,value.hostName,value.description,value.theme,now,user,body.revision);
  if(!changed)throw new HallError(409,'conflict','另一页面已修改大厅，请先读取最新设置。');
  return hallJson({...auth,...await snapshot(database,changed.id,user,now)});
 }catch(error){
  if(error instanceof HallError)return hallRejected(request,{error:error.code,message:error.message,signedIn:Boolean(identity?.userId&&identity?.email),sessionKey,...paths},error.status);
  console.error('Hall storage operation failed.');return hallRejected(request,{error:'unavailable',message:'大厅暂时无法连接，请稍后重试。',...paths},503);
 }
}
