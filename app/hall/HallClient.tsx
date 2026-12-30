'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
import FriendPanel from './FriendPanel';
import HallPet from './HallPet';
import {emptyHallInvites,hallInviteKey,prepareHallInvite,readHallInvites,reconcileHallInvites,writeHallInvites} from '../../lib/hall-invite-memory.mjs';
import './hall.css';
type Hall={id:string,title:string,hostName:string,theme:string,description?:string,revision?:number,islandCount?:number};
type IslandPresence={capacity:number,players:{nickname:string,mine:boolean}[]};
type Member={id:string,nickname:string,status:string,joinedAt:number};
type Invite={id:string,maxUses:number,uses:number,expiresAt:number,revokedAt:number|null};
type Event={id:string,nickname:string,kind:string,createdAt:number};
type Lamp={slot:number,nickname:string,mine:number|boolean};
type Data={signedIn?:boolean,sessionKey?:string,hall?:Hall|null,joined?:Hall[],setupNickname?:{hallId:string,nickname:string},role?:'owner'|'member',membershipSource?:'friend'|'invite',nickname?:string,joinedAt?:number,left?:boolean,leftJoinedAt?:number,memberCount?:number,island?:IslandPresence,invitation?:'ready'|'expired'|'full',friendVisitAvailable?:boolean,visitUrl?:string,members?:Member[],invites?:Invite[],events?:Event[],lanterns?:Lamp[],day?:string,joinUrl?:string,inviteId?:string,restoredNeedsInvite?:boolean,error?:string,message?:string};
type Draft={title:string,hostName:string,description:string,theme:string};
const initial:Draft={title:'我的海风客厅',hostName:'岛主',description:'给朋友留个可以慢慢坐一会儿的地方。',theme:'ocean'};
const HALL_REQUEST_DEADLINE=12000;
const offlineHallMessage='网络已断开，联网后会重新确认大厅访问。';
const inviteAcceptedNotice='已接受这份大厅邀请。';
type InviteMemory=ReturnType<typeof emptyHallInvites>;
type JoinAttempt={sessionKey:string,rejected:boolean,alreadyVisiting?:boolean};
type CreateAttempt=JoinAttempt&{checking:boolean;returnHallId?:string};
type LeaveAttempt={sessionKey:string;joinedAt:number};
type OwnerScope={sessionKey:string;hallId:string};
type FriendEntry={sessionKey:string;hallId:string;checking:boolean;rejection:string};
type OwnerTarget={kind:'member'|'invite';id:string};
type OwnerChange=OwnerScope&{target:OwnerTarget;checking:boolean};
type Feedback={message:string;waiting:boolean};
type SettingsSave=OwnerScope&{kind:'save';edited:number;revision:number;draft:Draft;checking:boolean};
type SettingsAttempt=SettingsSave|OwnerScope&{kind:'read';edited:number};
async function readHallResponse(response:Response):Promise<Data>{
 if(response.status===401)return{signedIn:false,error:'sign_in',message:'登录后才能进入个人大厅。'};
 return response.json();
}
function ownerSnapshot(value:Data,scope:OwnerScope):value is Data&{hall:Hall}{
 return value.signedIn===true&&value.sessionKey===scope.sessionKey&&value.role==='owner'&&value.hall?.id===scope.hallId;
}
function hallDraft(value:{title:string;hostName:string;description?:string;theme:string}):Draft{
 return {title:value.title.trim(),hostName:value.hostName.trim(),description:(value.description??'').trim(),theme:value.theme};
}
function ownerChangeMessage(value:Data,target:OwnerTarget){
 if(target.kind==='invite'){
  const invite=value.invites?.find(item=>item.id===target.id);
  if(!invite)return '最新名单未显示这份邀请，暂时无法确认撤销结果。';
  if(invite.revokedAt!==null)return '邀请链接已撤销。';
  return '名单显示这份邀请尚未撤销。';
 }
 if(value.restoredNeedsInvite)return '已解除来访暂停。可以发一份新邀请给这位伙伴。';
 if(value.members?.some(person=>person.id===target.id))return '来访状态已核对，请查看名单。';
 return '已读取最新名单。这位伙伴暂未显示，无法确认本次操作结果。';
}
export default function HallClient({hallId,inviteToken,signInPath,signOutPath,hallSignInPath=signInPath,fromHall}:{hallId:string|null,inviteToken:string,signInPath:string,signOutPath:string,hallSignInPath?:string,fromHall?:string}){
 const [data,setData]=useState<Data|null>(null),[error,setError]=useState(''),[connectionError,setConnectionError]=useState(''),[notice,setNotice]=useState(''),[busy,setBusy]=useState(false),[loading,setLoading]=useState(true);
 const [draft,setDraft]=useState<Draft>(initial),[editRevision,setEditRevision]=useState(1),[nickname,setNickname]=useState('新朋友'),[waving,setWaving]=useState(false),[accountChanged,setAccountChanged]=useState(false);
 const [checkingAccess,setCheckingAccess]=useState(false);
 const [invites,setInvites]=useState<InviteMemory>(emptyHallInvites);
 const [checkingInvite,setCheckingInvite]=useState(false),[inviteFeedback,setInviteFeedback]=useState('');
 const [leaving,setLeaving]=useState<number|null>(null);
 const [leaveStatus,setLeaveStatus]=useState<'idle'|'leaving'|'checking'|'retry'>('idle');
 const [usedInvite,setUsedInvite]=useState('');
 const [focusHallTitle,setFocusHallTitle]=useState(false);
 const [petShortcut,setPetShortcut]=useState<HTMLDivElement|null>(null);
 const [checkingCreation,setCheckingCreation]=useState(false);
 const [ownerFeedback,setOwnerFeedback]=useState<(Feedback&OwnerTarget)|null>(null);
 const [settingsFeedback,setSettingsFeedback]=useState<Feedback|null>(null);
 const [friendEntryFeedback,setFriendEntryFeedback]=useState<Feedback|null>(null);
 const dirty=useRef(false),busyRef=useRef(false),sequence=useRef(0),pendingWave=useRef<string|null>(null),waveTimer=useRef<ReturnType<typeof setTimeout>|null>(null);
 const setupNameEdited=useRef(false);
 const preparingInvite=useRef<object|null>(null),pendingInviteCheck=useRef<{key:string,id:string}|null>(null);
 const inviteMemory=useRef<{key:string,value:InviteMemory}|null>(null);
 const hallRead=useRef<AbortController|null>(null),timedMutation=useRef<AbortController|null>(null),joinAttempt=useRef<JoinAttempt|null>(null);
 const pendingCreation=useRef<CreateAttempt|null>(null);
 const pendingLeave=useRef<LeaveAttempt|null>(null);
 const pendingOwnerChange=useRef<OwnerChange|null>(null);
 const pendingSettings=useRef<SettingsAttempt|null>(null),settingsEdits=useRef(0);
 const pendingFriendEntry=useRef<FriendEntry|null>(null);
 const acceptedSession=useRef<string|null|undefined>(undefined);
 const acceptedRole=useRef<Data['role']>(undefined),accessVersion=useRef(0);
 const requiresAccessCheck=useRef(false),suspended=useRef(false);
 const hallTitle=useRef<HTMLHeadingElement|null>(null);
 const inviteConfirmation=useRef<HTMLParagraphElement|null>(null);
 const invitationSection=useRef<HTMLElement|null>(null);
 const endpoint=hallId?'/api/halls/'+hallId:'/api/halls';
 const accessLocked=checkingAccess||accountChanged;
 const getAccessVersion=useCallback(()=>requiresAccessCheck.current||!acceptedSession.current?null:accessVersion.current,[]);
 const returnHall = fromHall && data?.signedIn && !accessLocked && !connectionError
  ? data.joined?.find(item => item.id === fromHall) : undefined;
 const suggestedNickname = returnHall && data?.setupNickname?.hallId === returnHall.id
  ? data.setupNickname.nickname : undefined;
 const setupHostName = !setupNameEdited.current && suggestedNickname ? suggestedNickname : draft.hostName;
 const friendSectionUrl = returnHall ? '/hall/' + returnHall.id + '#hall-friends' : null;
 const availableInvite=usedInvite===inviteToken?'':inviteToken;
 const readEndpoint=hallId&&availableInvite?endpoint+'?invite='+encodeURIComponent(availableInvite)
  : !hallId&&fromHall?endpoint+'?fromHall='+encodeURIComponent(fromHall):endpoint;
 const rememberInvites=useCallback((key:string,value:InviteMemory)=>{
  if(inviteMemory.current?.key===key&&inviteMemory.current.value===value)return;
  inviteMemory.current={key,value};
  writeHallInvites(key,value);
  setInvites(value);
 },[]);
 const settleSettingsSave=useCallback((attempt:SettingsSave,hall:Hall)=>{
  if(pendingSettings.current!==attempt)return;
  pendingSettings.current=null;
  const current=hallDraft(hall),revision=hall.revision??1;
  if(revision>attempt.revision&&JSON.stringify(current)===JSON.stringify(attempt.draft)){
   setEditRevision(revision);
   const keptEdits=settingsEdits.current!==attempt.edited;
   dirty.current=keptEdits;
   if(!keptEdits)setDraft(current);
   setSettingsFeedback({message:keptEdits?'大厅设置已保存，后来输入的内容仍待保存。':'大厅设置已保存。',waiting:false});
  }else{
   setSettingsFeedback({message:revision!==attempt.revision
    ?'云端设置已有更新。当前编辑已保留，读取最新设置前可以先复制要保留的内容。'
    :'尚未查到这次保存。当前编辑已保留，可以再次保存。',waiting:false});
  }
 },[]);
 const accept=useCallback((value:Data,recovery?:CreateAttempt)=>{
  const session=value.signedIn?value.sessionKey??null:null;
  if(acceptedSession.current!==session||acceptedRole.current!==value.role)accessVersion.current++;
  acceptedRole.current=value.role;
  if(acceptedSession.current!==undefined&&acceptedSession.current!==session){
   // Keep in-progress local actions and drafts with the account that started them.
   dirty.current=false;
   setupNameEdited.current=false;
   pendingCreation.current=null;
   joinAttempt.current=null;
   preparingInvite.current=null;
   pendingInviteCheck.current=null;
   pendingWave.current=null;
   if(waveTimer.current)clearTimeout(waveTimer.current);
   waveTimer.current=null;
   setDraft(initial);
   setEditRevision(1);
   setNickname('新朋友');
   setLeaving(null);
   setCheckingCreation(false);
   setCheckingInvite(false);
   setInviteFeedback('');
   setOwnerFeedback(null);
   setSettingsFeedback(null);
   setFriendEntryFeedback(null);
   setFocusHallTitle(false);
   setWaving(false);
   setNotice('');
   setError('');
   setAccountChanged(false);
  }
  acceptedSession.current=session;
  const departure=pendingLeave.current;
  if(departure){
   if(session===departure.sessionKey&&(value.left===true||value.leftJoinedAt===departure.joinedAt)){
    pendingLeave.current=null;
    location.assign('/hall');
    return;
   }
   if(session!==departure.sessionKey||value.role!=='member'||value.joinedAt!==departure.joinedAt){
    pendingLeave.current=null;
    setLeaveStatus('idle');
   }else setLeaveStatus('retry');
  }
  setLeaving(previous=>value.role==='member'&&value.joinedAt===previous?previous:null);
  setData(value);
  const friendEntry=pendingFriendEntry.current;
  let confirmedFriendEntry=false;
  if(friendEntry){
   if(session!==friendEntry.sessionKey||hallId!==friendEntry.hallId){
    pendingFriendEntry.current=null;
    setFriendEntryFeedback(null);
   }else if(friendEntry.checking){
    pendingFriendEntry.current=null;
    if(value.role==='member'&&value.hall?.id===friendEntry.hallId){
     confirmedFriendEntry=true;
     setFriendEntryFeedback(null);
     setNotice('欢迎来到好友大厅。');
     setFocusHallTitle(true);
    }else if(value.error==='locked'&&value.friendVisitAvailable&&value.invitation!=='ready'){
     setFriendEntryFeedback({message:friendEntry.rejection||'尚未确认来访。可以再次尝试。',waiting:false});
    }else setFriendEntryFeedback(null);
   }
  }
  const ownerChange=pendingOwnerChange.current;
  if(ownerChange){
   if(!ownerSnapshot(value,ownerChange)){
    pendingOwnerChange.current=null;
    setOwnerFeedback(null);
   }else if(ownerChange.checking){
    pendingOwnerChange.current=null;
    setOwnerFeedback({...ownerChange.target,message:ownerChangeMessage(value,ownerChange.target),waiting:false});
   }
  }
  const creation=pendingCreation.current;
  if(creation?.checking){
   if(!value.signedIn||value.sessionKey!==creation.sessionKey){
    pendingCreation.current=null;
    setError('');
   }else if(value.hall){
    pendingCreation.current=null;
    setError('');
    if(creation===recovery&&!document.hidden&&creation.returnHallId&&value.joined?.some(item=>item.id===creation.returnHallId)){
     location.assign('/hall/'+creation.returnHallId+'#hall-friends');
     return;
    }
    setNotice(value.joined?.some(item => item.id === fromHall)
     ? '大厅已创建，可以继续刚才的拜访。' : '大厅已创建，可以进入你的大厅了。');
   }else{
    setError('暂未查到已创建的大厅。可以重新读取或再次提交。');
   }
  }
  const attempt=joinAttempt.current;
  const acceptedInvite=hallId&&value.signedIn===true&&value.hall?.id===hallId&&value.role==='member'
   &&value.membershipSource==='invite'&&!!value.sessionKey;
  if(attempt&&(!value.signedIn||value.sessionKey!==attempt.sessionKey||value.error==='removed'))joinAttempt.current=null;
  if(acceptedInvite){
   if(attempt&&joinAttempt.current===attempt&&!attempt.rejected){
    joinAttempt.current=null;
    setError('');
    setNotice(attempt.alreadyVisiting?inviteAcceptedNotice:'欢迎来到这座海风客厅。');
    if(!attempt.alreadyVisiting)setFocusHallTitle(true);
   }
  }
  if(acceptedInvite||confirmedFriendEntry){
   const currentUrl=new URL(location.href);
   if(inviteToken&&currentUrl.pathname==='/hall/'+hallId&&currentUrl.searchParams.get('invite')===inviteToken){
    currentUrl.searchParams.delete('invite');
    history.replaceState(history.state,'',currentUrl.pathname+currentUrl.search+currentUrl.hash);
    setUsedInvite(inviteToken);
   }
  }
  const key=value.signedIn&&value.role==='owner'&&value.hall?.id===hallId?hallInviteKey(hallId,value.sessionKey):null;
  const inviteCheck=pendingInviteCheck.current;
  if(key){
   const saved=inviteMemory.current?.key===key?inviteMemory.current.value:readHallInvites(key);
   const reconciled=reconcileHallInvites(saved,value.invites??[]);
   rememberInvites(key,reconciled);
   if(inviteCheck?.key===key&&reconciled.recent?.id===inviteCheck.id){
    pendingInviteCheck.current=null;
    setInviteFeedback('邀请已准备好，复制链接发给伙伴吧。');
   }else if(inviteCheck?.key===key&&!reconciled.pending){
    pendingInviteCheck.current=null;
    setInviteFeedback('这份邀请当前没有可复制的链接。');
   }
  }else if(inviteMemory.current){
   inviteMemory.current=null;
   setInvites(emptyHallInvites());
   setInviteFeedback('');
  }
  if(inviteCheck&&inviteCheck.key!==key){
   pendingInviteCheck.current=null;
   setInviteFeedback('');
  }
  const settings=pendingSettings.current;
  if(settings){
   if(!ownerSnapshot(value,settings)){
    pendingSettings.current=null;
    setSettingsFeedback(null);
   }else if(settings.kind==='read'){
    pendingSettings.current=null;
    const keptEdits=settingsEdits.current!==settings.edited;
    if(!keptEdits){
     dirty.current=false;
     setDraft(hallDraft(value.hall));
     setEditRevision(value.hall.revision??1);
    }
    setSettingsFeedback({message:keptEdits?'读取期间的新编辑已保留。':'已读取最新设置。',waiting:false});
   }else if(settings.checking)settleSettingsSave(settings,value.hall);
  }else if(value.role==='owner'&&value.hall&&!dirty.current){
   setDraft(hallDraft(value.hall));
   setEditRevision(value.hall.revision??1);
  }
 },[hallId,inviteToken,rememberInvites,fromHall,settleSettingsSave]);
 useEffect(()=>{
  if(!focusHallTitle)return;
  if(document.activeElement===document.body)hallTitle.current?.focus();
  setFocusHallTitle(false);
 },[focusHallTitle]);
 useEffect(()=>{
  if(notice===inviteAcceptedNotice&&document.activeElement===document.body){
   inviteConfirmation.current?.focus({preventScroll:true});
  }
 },[notice]);
 const cancelHallRead=useCallback(()=>{
  const pending=hallRead.current;
  hallRead.current=null;
  pending?.abort();
 },[]);
 const lockAccess=useCallback(()=>{
  accessVersion.current++;
  requiresAccessCheck.current=true;
  setCheckingAccess(true);
 },[]);
 const requireFreshAccess=useCallback(()=>{
  lockAccess();
  sequence.current++;
  cancelHallRead();
 },[lockAccess,cancelHallRead]);
 const refresh=useCallback(async(recovery?:CreateAttempt)=>{
  if(suspended.current||!navigator.onLine||busyRef.current||hallRead.current)return;
  const ticket=++sequence.current,controller=new AbortController();
  hallRead.current=controller;
  const deadline=setTimeout(()=>controller.abort(),HALL_REQUEST_DEADLINE);
  const unavailable=(message:string)=>{
   if(acceptedSession.current)lockAccess();
   if(pendingCreation.current?.checking){
    setError('');
    setConnectionError('暂时无法确认大厅是否已创建。');
   }else setConnectionError(message);
  };
  try{const response=await fetch(readEndpoint,{credentials:'same-origin',cache:'no-store',signal:controller.signal}),value=await readHallResponse(response);if(ticket!==sequence.current||!navigator.onLine)return;
   const accessState=response.status===401||response.status===403&&['locked','removed'].includes(value.error??'');
   if(!response.ok&&!accessState){unavailable(value.message??'大厅暂时无法连接。');return;}
   if(typeof value.signedIn!=='boolean'||value.signedIn&&!value.sessionKey)throw new Error('大厅状态暂时无法读取。');
   accept(value,recovery);
   if(accessState)setNotice('');
   setConnectionError('');
   requiresAccessCheck.current=false;
   setCheckingAccess(false);
  }catch{if(ticket===sequence.current&&navigator.onLine)unavailable('大厅暂时无法连接，请稍后重试。');}
  finally{
   clearTimeout(deadline);
   if(hallRead.current===controller)hallRead.current=null;
   if(ticket===sequence.current)setLoading(false);
  }
 },[readEndpoint,accept,lockAccess]);
 const refreshAfterFriendChange=useCallback((checkAccess=false)=>{
  if(checkAccess)requireFreshAccess();
  return refresh();
 },[requireFreshAccess,refresh]);
 useEffect(()=>{
  const resume=()=>{if(document.visibilityState==='visible')void refresh();};
  const reportOffline=()=>{
   if(pendingCreation.current)pendingCreation.current.returnHallId=undefined;
   requireFreshAccess();
   setConnectionError(offlineHallMessage);
   setLoading(false);
  };
  const reconnect=()=>{
   if(suspended.current||document.visibilityState!=='visible')return;
   setConnectionError('');
   void refresh();
  };
  const suspend=()=>{
   suspended.current=true;
   if(pendingCreation.current)pendingCreation.current.returnHallId=undefined;
   requireFreshAccess();
  };
  const resumeAfterActivityChange=()=>{
   if(document.visibilityState!=='visible'){suspend();return;}
   suspended.current=false;
   if(pendingCreation.current)pendingCreation.current.returnHallId=undefined;
   if(!navigator.onLine){reportOffline();return;}
   if(!requiresAccessCheck.current)requireFreshAccess();
   resume();
  };
  const restorePage=(event:PageTransitionEvent)=>{if(event.persisted)resumeAfterActivityChange();};
  if(navigator.onLine)void refresh();
  else reportOffline();
  const timer=setInterval(resume,10000);
  window.addEventListener('focus',resumeAfterActivityChange);
  window.addEventListener('blur',suspend);
  window.addEventListener('pagehide',suspend);
  window.addEventListener('pageshow',restorePage);
  window.addEventListener('offline',reportOffline);
  window.addEventListener('online',reconnect);
  document.addEventListener('visibilitychange',resumeAfterActivityChange);
  return()=>{
   sequence.current++;
   cancelHallRead();
   clearInterval(timer);
   window.removeEventListener('focus',resumeAfterActivityChange);
   window.removeEventListener('blur',suspend);
   window.removeEventListener('pagehide',suspend);
   window.removeEventListener('pageshow',restorePage);
   window.removeEventListener('offline',reportOffline);
   window.removeEventListener('online',reconnect);
   document.removeEventListener('visibilitychange',resumeAfterActivityChange);
  };
 },[refresh,cancelHallRead,requireFreshAccess]);
 useEffect(()=>()=>{if(waveTimer.current)clearTimeout(waveTimer.current);},[]);
 useEffect(()=>{
  if(!busyRef.current)setBusy(false);
  setCheckingCreation(false);
  setCheckingInvite(false);
  setInviteFeedback('');
  setOwnerFeedback(null);
  setSettingsFeedback(null);
  setFriendEntryFeedback(null);
  setLeaving(null);
  setLeaveStatus('idle');
  return()=>{
   const pending=timedMutation.current;
   timedMutation.current=null;
   joinAttempt.current=null;
   pendingCreation.current=null;
   pendingLeave.current=null;
   preparingInvite.current=null;
   pendingInviteCheck.current=null;
   pendingOwnerChange.current=null;
   pendingSettings.current=null;
   pendingFriendEntry.current=null;
   if(pending){busyRef.current=false;pending.abort();}
  };
 },[hallId,inviteToken,fromHall]);
 async function mutate(body:Record<string,unknown>,method='POST',url=endpoint,onRejected?:(value:Data,response:Response)=>void){
  if(busyRef.current||!navigator.onLine||requiresAccessCheck.current||accountChanged||!data?.sessionKey||data.sessionKey!==acceptedSession.current)return null;
  busyRef.current=true;setBusy(true);setError('');setNotice('');
  const ticket=++sequence.current;
  cancelHallRead();
  const hallResponse=url!=='/api/friends';
  const leavingHall=body.action==='leave_hall';
  const enteringFriendHall=!hallResponse&&body.action==='visit';
  const changingAccess=body.action==='remove_member'||body.action==='restore_member'||body.action==='revoke';
  const changingSettings=method==='PUT'&&url==='/api/halls';
  const ownerWrite=changingAccess||changingSettings;
  const bounded=!hallResponse||body.action==='join'||body.action==='invite'||leavingHall||ownerWrite||(!hallId&&method==='POST');
  const controller=bounded?new AbortController():null;
  const deadline=controller?setTimeout(()=>controller.abort(),HALL_REQUEST_DEADLINE):null;
  if(controller)timedMutation.current=controller;
  const current=()=>!controller||timedMutation.current===controller;
  try{const response=await fetch(url,{method,credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,sessionKey:data.sessionKey}),signal:controller?.signal}),value=await readHallResponse(response);
   // A write may have committed before the account changed. Recheck the hall before using its result.
   if(!current()||ticket!==sequence.current||!navigator.onLine)return null;
   if(!response.ok){if(value.error==='account_changed'){lockAccess();setAccountChanged(true);}if(value.error==='sign_in'||hallResponse&&['locked','removed'].includes(value.error??''))accept(value);onRejected?.(value,response);throw new Error(value.message??'这次操作没有完成。');}
   if(ownerWrite&&(!hallId||!ownerSnapshot(value,{sessionKey:data.sessionKey,hallId})||
     (changingSettings?!Number.isSafeInteger(value.hall.revision):!Array.isArray(value.members)||!Array.isArray(value.invites))))return null;
   if(hallResponse)accept(value);
   setConnectionError('');return value;
  }catch(cause){if(!leavingHall&&!ownerWrite&&!enteringFriendHall&&current()&&ticket===sequence.current)setError(cause instanceof Error?cause.message:'这次操作没有完成，请重试。');return null;}
  finally{
   if(deadline!==null)clearTimeout(deadline);
   if(current()){
    if(controller)timedMutation.current=null;
    busyRef.current=false;
    setBusy(false);
    if(requiresAccessCheck.current)void refresh();
   }
  }
 }
 function currentOwner():OwnerScope|null{
  const sessionKey=data?.sessionKey;
  if(busyRef.current||!navigator.onLine||requiresAccessCheck.current||
    accountChanged||data?.role!=='owner'||!hallId||data.hall?.id!==hallId||!sessionKey||sessionKey!==acceptedSession.current)return null;
  return {hallId,sessionKey};
 }
 async function changeAccess(target:OwnerTarget,body:Record<string,unknown>){
  const scope=currentOwner();
  if(!scope||pendingOwnerChange.current)return;
  const attempt={...scope,target,checking:false};
  pendingOwnerChange.current=attempt;
  if(target.kind==='invite'&&target.id===inviteMemory.current?.value.recent?.id)setInviteFeedback('');
  setOwnerFeedback({...target,message:target.kind==='invite'?'正在撤销邀请链接…':'正在更新来访权限…',waiting:true});
  let rejection='';
  const result=await mutate(body,'POST',endpoint,(value,response)=>{
   if(response.status>=400&&response.status<500&&response.status!==408){
    rejection=value.message??'这次操作没有完成。';
   }
  });
  if(pendingOwnerChange.current!==attempt)return;
  if(result||rejection){
   pendingOwnerChange.current=null;
   setOwnerFeedback({...target,message:result?ownerChangeMessage(result,target):rejection,waiting:false});
  }else{
   // The write may have committed. Refresh the current roster before allowing another change.
   attempt.checking=true;
   setOwnerFeedback({...target,message:target.kind==='invite'?'撤销结果尚未确认，正在重新读取邀请列表。':'操作结果尚未确认，正在重新读取来访名单。',waiting:true});
   void refresh();
  }
 }
 function edit(key:keyof Draft,value:string){
  dirty.current=true;
  if(key==='hostName')setupNameEdited.current=true;
  settingsEdits.current++;
  if(pendingCreation.current)pendingCreation.current.returnHallId=undefined;
  setDraft(current=>({...current,[key]:value}));
 }
 async function create(){
  if(busyRef.current||checkingCreation||accountChanged||!data?.sessionKey)return;
  // The creation response only includes the new hall, so keep the verified return destination.
  const destination = friendSectionUrl;
  const attempt:CreateAttempt={sessionKey:data.sessionKey,rejected:false,checking:false,returnHallId:returnHall?.id};
  pendingCreation.current=attempt;
  const value=await mutate({...draft,hostName:setupHostName},'POST',endpoint,(_,response)=>{attempt.rejected=response.status<500;});
  if(pendingCreation.current!==attempt)return;
  if(value?.hall){
   pendingCreation.current=null;
   location.assign(destination ?? '/hall/' + value.hall.id);
  }else if(attempt.rejected){
   pendingCreation.current=null;
  }else{
   attempt.checking=true;
   setCheckingCreation(true);
   setError('暂时无法确认大厅是否已创建。正在重新读取大厅状态。');
   await refresh(attempt);
   // A later background read can offer the return link without moving the player.
   attempt.returnHallId=undefined;
   if(!pendingCreation.current||pendingCreation.current===attempt)setCheckingCreation(false);
  }
 }
 async function save(){
  const scope=currentOwner();
  if(!scope||pendingSettings.current)return;
  const attempt:SettingsSave={...scope,kind:'save',edited:settingsEdits.current,revision:editRevision,draft:hallDraft(draft),checking:false};
  pendingSettings.current=attempt;
  setSettingsFeedback({message:'正在保存大厅设置…',waiting:true});
  let rejection='';
  const result=await mutate({...attempt.draft,revision:attempt.revision},'PUT','/api/halls',(value,response)=>{
   if(response.status>=400&&response.status<500&&response.status!==408&&value.error!=='conflict'){
    rejection=value.message??'暂时无法保存设置。';
   }
  });
  if(pendingSettings.current!==attempt)return;
  if(result?.hall)settleSettingsSave(attempt,result.hall);
  else if(rejection){
   pendingSettings.current=null;
   setSettingsFeedback({message:rejection,waiting:false});
  }else{
   attempt.checking=true;
   setSettingsFeedback({message:'保存结果尚未确认，正在重新读取大厅设置。',waiting:true});
   void refresh();
  }
 }
 function readSettings(){
  const scope=currentOwner();
  if(!scope||pendingSettings.current)return;
  pendingSettings.current={...scope,kind:'read',edited:settingsEdits.current};
  setSettingsFeedback({message:'正在读取最新设置…',waiting:true});
  void refresh();
 }
 async function invite(){
  const saved=inviteMemory.current;
  if(!saved||busyRef.current||preparingInvite.current||requiresAccessCheck.current||accountChanged)return;
  const request={};
  preparingInvite.current=request;
  setInviteFeedback('');
  try{
   const pending=saved.value.pending??await prepareHallInvite();
   const current=inviteMemory.current;
   if(preparingInvite.current!==request||current?.key!==saved.key||busyRef.current||requiresAccessCheck.current)return;
   rememberInvites(current.key,{...current.value,pending});
   pendingInviteCheck.current=null;
   let rejected=false;
   const value=await mutate({action:'invite',token:pending.token,operationId:pending.operationId},'POST',endpoint,(result,response)=>{
    rejected=response.status<500;
    const draft=inviteMemory.current;
    if(draft?.key===saved.key&&draft.value.pending?.id===pending.id&&['invite','operation','invitation'].includes(result.error??'')){
     rememberInvites(draft.key,{...draft.value,pending:null});
    }
   });
   if(preparingInvite.current!==request||inviteMemory.current?.key!==saved.key)return;
   if(inviteMemory.current.value.recent?.id===pending.id){
    setInviteFeedback('邀请已准备好，复制链接发给伙伴吧。');
   }else if(value){
    setInviteFeedback('这份邀请当前没有可复制的链接。');
   }else if(!rejected){
    const check={key:saved.key,id:pending.id};
    pendingInviteCheck.current=check;
    setCheckingInvite(true);
    setError('');
    setInviteFeedback('暂时无法确认邀请链接是否已创建，正在读取大厅状态。');
    await refresh();
    if(pendingInviteCheck.current===check)setInviteFeedback('暂时无法确认这份邀请，可以继续创建。');
   }
  }catch{
   if(preparingInvite.current===request)setError('暂时无法创建邀请，请重试。');
  }finally{
   if(preparingInvite.current===request){
    preparingInvite.current=null;
    setCheckingInvite(false);
   }
  }
 }
 const hidesCurrentInvite=ownerFeedback?.kind==='invite'&&ownerFeedback.waiting&&ownerFeedback.id===invites.recent?.id;
 const link=hallId&&data?.role==='owner'&&!accessLocked&&!hidesCurrentInvite&&invites.recent
  ?location.origin+'/hall/'+hallId+'?invite='+invites.recent.token:'';
 async function join(){
  if(busyRef.current||accountChanged||!availableInvite||!data?.sessionKey||data.invitation!=='ready')return;
  const attempt={sessionKey:data.sessionKey,rejected:false,alreadyVisiting:data.membershipSource==='friend'};
  joinAttempt.current=attempt;
  const value=await mutate({action:'join',token:availableInvite,nickname:attempt.alreadyVisiting?data.nickname:nickname},'POST',endpoint,(_,response)=>{
   if(response.status<500)attempt.rejected=true;
  });
  if(value||joinAttempt.current!==attempt)return;
  if(attempt.rejected)joinAttempt.current=null;
  else setError('暂时无法确认是否已加入。可以重新连接后查看。');
  void refresh();
 }
 async function visitFriend(){
  const sessionKey=data?.sessionKey;
  if(pendingFriendEntry.current||busyRef.current||!navigator.onLine||requiresAccessCheck.current||
    accountChanged||connectionError||!hallId||!sessionKey||sessionKey!==acceptedSession.current||
    data?.error!=='locked'||!data.friendVisitAvailable||data.invitation==='ready')return;
  const entry:FriendEntry={sessionKey,hallId,checking:false,rejection:''};
  pendingFriendEntry.current=entry;
  setFriendEntryFeedback({message:'正在进入好友大厅…',waiting:true});
  await mutate({action:'visit',hallId},'POST','/api/friends',(value,response)=>{
   if(response.status>=400&&response.status<500&&response.status!==408)entry.rejection=value.message??'暂时无法来访。';
  });
  if(pendingFriendEntry.current!==entry)return;
  entry.checking=true;
  setFriendEntryFeedback({message:'正在核对来访状态…',waiting:true});
  void refresh();
 }
 async function leave(){
  const sessionKey=data?.sessionKey;
  if(leaving===null||data?.joinedAt!==leaving||!sessionKey||sessionKey!==acceptedSession.current||
    busyRef.current||leaveStatus==='checking'||requiresAccessCheck.current||accountChanged||!navigator.onLine)return;
  const attempt={sessionKey,joinedAt:leaving};
  pendingLeave.current=attempt;
  setLeaveStatus('leaving');
  await mutate({action:'leave_hall',joinedAt:attempt.joinedAt});
  if(pendingLeave.current!==attempt)return;
  setLeaveStatus('checking');
  void refresh();
 }
 async function wave(){pendingWave.current??=crypto.randomUUID();const value=await mutate({action:'wave',operationId:pendingWave.current});if(value){pendingWave.current=null;setWaving(true);waveTimer.current=setTimeout(()=>setWaving(false),3000);setNotice('你向大厅里的伙伴挥了挥手。');}}
 async function copy(){
  const access=getAccessVersion();
  const pendingTarget=pendingOwnerChange.current?.target;
  if(!link||access===null||pendingTarget?.kind==='invite'&&pendingTarget.id===invites.recent?.id)return;
  try{
   await navigator.clipboard.writeText(link);
   if(access===getAccessVersion())setInviteFeedback('邀请链接已复制。');
  }catch{
   if(access!==getAccessVersion())return;
   const input=invitationSection.current?.querySelector<HTMLInputElement>('#hall-invite-link');
   input?.focus({preventScroll:true});
   input?.select();
   setInviteFeedback('链接已选中，请使用复制快捷键。');
  }
 }
 const hall=data?.hall,owner=data?.role==='owner',inside=Boolean(hallId&&hall&&data?.role),lamps=data?.lanterns??[],mine=lamps.some(l=>Boolean(l.mine));
 const invitedMember = inside && data?.role === 'member' && data.membershipSource === 'invite';
 const hasLiveStatus=!connectionError&&!accountChanged;
 const island=hasLiveStatus?data?.island:undefined,players=island?.players??[];
 const full=Boolean(island&&players.length>=island.capacity);
 const joinLabel=full&&!players.some(player=>player.mine)?'查看共享岛 ↗':players.length?'加入同岛 ↗':'一起上岛拾光 ↗';
 const inviteStatus=data?.invitation;
 const inviteAccepted=notice===inviteAcceptedNotice;
 const atHallEntrance=Boolean(!loading&&data?.signedIn&&hallId&&!inside);
 const friendEntrance=data?.error==='locked'&&data.friendVisitAvailable===true&&inviteStatus!=='ready';
 useEffect(()=>{
  const section=invitationSection.current;
  const focused=document.activeElement;
  if(!inside||!owner||getAccessVersion()===null||!section||location.hash!=='#hall-invitation'||
   (focused!==document.body&&focused!==section))return;
  section.scrollIntoView({block:'start'});
  section.focus({preventScroll:true});
 },[inside,owner,getAccessVersion]);
 const settingsWaiting=busy||Boolean(settingsFeedback?.waiting)||accountChanged;
 const revokeFeedback=ownerFeedback?.kind==='invite'?ownerFeedback.message:'';
 const memberFeedback=ownerFeedback?.kind==='member'?ownerFeedback.message:'';
 const fields=(editing:boolean)=><div className="hall-form-grid">
  <label>大厅名称<input value={draft.title} maxLength={40} onChange={e=>edit('title',e.target.value)} required/></label>
  <label>你在大厅中的称呼<input
   value={editing?draft.hostName:setupHostName}
   aria-describedby={!editing&&suggestedNickname?'hall-setup-nickname-hint':undefined}
   maxLength={20} onChange={e=>edit('hostName',e.target.value)} required
  /></label>
  <label className="hall-wide">给伙伴的一句话<textarea value={draft.description} maxLength={160} rows={2} onChange={e=>edit('description',e.target.value)}/></label>
  <label>大厅配色<select value={draft.theme} onChange={e=>edit('theme',e.target.value)}>
   <option value="ocean">海雾蓝</option><option value="slate">雾岩灰</option><option value="lavender">月光紫</option>
  </select></label>
  <div className="hall-form-submit">
   <button className="hall-primary" disabled={!editing&&(busy||accountChanged||checkingCreation)}
    aria-disabled={editing?settingsWaiting:undefined} aria-describedby={editing?'hall-settings-status':undefined} type="submit">
    {editing?'保存大厅设置':friendSectionUrl?'创建并返回好友区':'创建我的大厅'}
   </button>
  </div>
 </div>;
 return <div className={'hall-app hall-theme-'+(!accessLocked&&hall?.theme||'ocean')}><main className="hall-page">
  <header className="hall-nav"><a className="hall-brand" href="/hall">潮汐岛<span>留一点空间，和朋友相遇。</span></a><nav aria-label="大厅导航"><a href="/pet-island">宠物小岛</a><a href="/explore?from=hall">回小岛继续散步 ↗</a>{hallId&&<a href="/hall">我的大厅</a>}{!accessLocked&&data?.signedIn&&<a href="#hall-friends">好友</a>}{!accessLocked&&data?.signedIn&&<a href={signOutPath} target="_top">退出账号</a>}</nav></header>
  {accessLocked&&<section className="hall-card hall-empty" aria-labelledby="hall-access-title">
   <h1 id="hall-access-title">{accountChanged?'登录账号已改变':connectionError?'暂时无法确认大厅访问权限':'正在确认大厅访问权限'}</h1>
   {accountChanged?<button className="hall-primary" onClick={()=>location.reload()}>重新读取登录身份</button>
    :connectionError?<><p role="alert">{connectionError}</p><button className="hall-primary" onClick={()=>{if(!navigator.onLine)return;setConnectionError('');void refresh();}}>重新连接</button></>
    :<p role="status">确认后即可继续。</p>}
  </section>}
  <div hidden={accessLocked} inert={accessLocked}>
  {loading&&<section className="hall-card hall-empty" role="status"><span className="hall-orbit" aria-hidden="true">◌</span><h1>正在打开海风客厅</h1><p>稍等一会儿，给这段相遇留个位置。</p></section>}
  {!loading&&data?.signedIn===false&&<section className="hall-card hall-empty"><span className="hall-orbit" aria-hidden="true">⌁</span><p className="hall-eyebrow">一个属于你的相遇空间</p><h1>{availableInvite?'朋友的邀请，在这里等你。':hallId?'登录后，回到这座大厅。':'给朋友留个坐一会儿的地方。'}</h1><p>登录后，可以创建自己的大厅，或进入伙伴发来的邀请。</p><a className="hall-button hall-primary" href={availableInvite?signInPath:hallSignInPath} target="_top">登录并继续</a></section>}
  {!loading&&!data&&<section className="hall-card hall-empty" aria-labelledby="hall-connection-title"><h1 id="hall-connection-title">暂时无法打开大厅</h1><p role="alert">{connectionError||'请稍后重新连接。'}</p><button className="hall-primary" onClick={()=>{setLoading(true);void refresh();}}>重新连接</button></section>}
  {!loading&&data?.signedIn&&!hallId&&<>
   <section className="hall-intro"><p className="hall-eyebrow">我的海风客厅</p><h1>朋友来了，<br/>就多坐一会儿。</h1><p>每个账号都有自己的大厅入口。用邀请迎接伙伴，挥挥手，一起点亮海风灯。</p></section>
   {hall?<section className="hall-card hall-own"><div><span className="hall-eyebrow">我的大厅</span><h2>{hall.title}</h2><p>{hall.hostName}的海风客厅 · 好友与受邀伙伴可进入</p>{hasLiveStatus&&(hall.islandCount??0)>0&&<p className="hall-live-summary">岛上 {hall.islandCount} 位</p>}</div>
    <div className="hall-action-row">
     <a className="hall-button hall-primary" href={'/hall/'+hall.id}>进入我的大厅 ↗</a>
     <a className="hall-button" href={'/hall/'+hall.id+'#hall-invitation'}>邀请伙伴</a>
    </div>
   </section>:
    <section id="hall-setup" className="hall-card">
     <h2>先把客厅布置好</h2>
     <p className="hall-muted">{returnHall
      ? '创建后会回到「'+returnHall.title+'」的好友区，可以继续申请好友。'
      : '这里的称呼只用于大厅展示，探索存档会继续单独保留。'}</p>
     {suggestedNickname&&<p id="hall-setup-nickname-hint">默认沿用来访时的称呼，可修改。好友和受邀访客会看到你在这里填写的称呼。</p>}
     <form onSubmit={e=>{e.preventDefault();void create();}}>{fields(false)}</form>
    </section>}
   {returnHall && friendSectionUrl && <p className="hall-notice">
    <a className="hall-button" href={friendSectionUrl}>返回「{returnHall.title}」的好友区</a>
   </p>}
   <section className="hall-card"><h2>常来坐坐的地方</h2>{data.joined?.length?<div className="hall-joined">{data.joined.map(item=><a href={'/hall/'+item.id} key={item.id}><span className="hall-avatar">{item.hostName.slice(0,1)}</span><span><b>{item.title}</b><small>{item.hostName}的大厅</small>{hasLiveStatus&&(item.islandCount??0)>0&&<small className="hall-live-summary">岛上 {item.islandCount} 位</small>}</span><span aria-hidden="true">↗</span></a>)}</div>:<p className="hall-muted">还没有加入其他大厅。收到邀请链接后，就可以来这里继续拜访。</p>}</section>
  </>}
  {atHallEntrance&&<section className="hall-card hall-empty" aria-labelledby="hall-entry-title">
   <h1 id="hall-entry-title">{data?.error==='removed'?'主人暂时暂停了你的访问。':friendEntrance?'去好友大厅坐坐。':inviteStatus==='expired'?'这份邀请已失效。':inviteStatus==='full'?'暂时没有邀请名额。':inviteStatus==='ready'?'收到一份大厅邀请。':'先敲敲门，再一起坐坐。'}</h1>
   {data?.error==='removed'?<p>主人重新允许后，就可以回来继续坐坐。</p>
    :friendEntrance?<p>你们已经是好友。进入后，主人会看到你的大厅称呼。</p>
    :inviteStatus==='expired'?<p>请向大厅主人索取新的邀请链接。</p>
    :inviteStatus==='full'?<p>邀请名额已用完或大厅已满。请联系大厅主人。</p>
    :inviteStatus==='ready'?<>
     <p>用你喜欢的称呼接受邀请。加入后，主人和其他伙伴会看到这个称呼。</p>
     <form className="hall-join-form" onSubmit={e=>{e.preventDefault();void join();}}>
      <label>你在这里的称呼<input value={nickname} maxLength={20} required onChange={e=>setNickname(e.target.value)}/></label>
      <button className="hall-primary" disabled={busy||accountChanged}>接受邀请，进入大厅</button>
     </form>
    </>:<p>请向主人索取邀请链接。</p>}
   <div className="hall-entry-actions">
    {friendEntrance&&<button type="button" className="hall-primary"
     aria-disabled={busy||Boolean(friendEntryFeedback?.waiting)||accountChanged||Boolean(connectionError)}
     aria-describedby="hall-friend-entry-status" onClick={()=>{void visitFriend();}}>去好友大厅</button>}
    <a className="hall-text-link" href="/hall">回到我的大厅</a>
   </div>
   {friendEntrance&&<div id="hall-friend-entry-status" className={friendEntryFeedback?.message?'hall-note':undefined} role="status">{friendEntryFeedback?.message}</div>}
   {error&&<p className="hall-error" role="alert">{error}</p>}
  </section>}
  {inside&&hall&&<>
   <section className="hall-heading">
    <div><p className="hall-eyebrow">{owner?'欢迎回到自己的大厅':'一次不赶时间的拜访'}</p><h1 ref={hallTitle} tabIndex={-1}>{hall.title}</h1><p>{hall.description||'风吹过来的时候，朋友也刚好到了。'}</p></div>
    <div className="hall-heading-actions">
     <div className="hall-action-row">
      {owner&&<a className="hall-button hall-primary" href="#hall-invitation">邀请伙伴</a>}
      {!owner&&<div className="hall-pet-shortcut" ref={setPetShortcut}/>}
      <a className={owner?'hall-button':'hall-button hall-primary hall-shared-island'} href={'/explore?hall='+hall.id}>{joinLabel}</a>
      {invitedMember&&<a className="hall-button" href="#hall-friends">认识这里的伙伴</a>}
     </div>
     <span className="hall-access-badge">好友与受邀伙伴 · 已加入 {data?.memberCount??0} 位</span>
     <div className="hall-island-now" role="status" aria-atomic="true">
      <strong>{island?(players.length?'岛上 '+players.length+' / '+island.capacity+' 位':'还没有人在共享岛'):'暂时无法确认谁在岛上'}</strong>
      {players.length>0&&<ul aria-label="正在同岛的伙伴">{players.map((player,index)=><li key={index}>{player.nickname}{player.mine?'（你）':''}</li>)}</ul>}
      {full&&!players.some(player=>player.mine)&&<span>当前名额已满</span>}
     </div>
     {data?.role==='member'&&data.joinedAt!==undefined&&(
      leaving===null
       ? <button type="button" className="hall-quiet" disabled={busy||accountChanged} onClick={()=>setLeaving(data.joinedAt??null)}>离开此大厅</button>
       : <div className="hall-leave" role="group" aria-label="确认离开大厅">
        <p id="hall-leave-status" role="status">
         {leaveStatus==='leaving'?'正在离开大厅…':leaveStatus==='checking'?'正在核对离开结果…'
          :leaveStatus==='retry'?'尚未确认离开，可以重试。':'离开后，这里会从常来列表移除。'}
        </p>
        <div>
         <button type="button" className="hall-quiet" disabled={busy||leaveStatus==='checking'} onClick={()=>{
          pendingLeave.current=null;
          setLeaving(null);
          setLeaveStatus('idle');
         }}>取消</button>
         <button type="button" className="hall-quiet" aria-describedby="hall-leave-status"
          disabled={busy||accountChanged||leaveStatus==='checking'} onClick={()=>{void leave();}}>确认离开</button>
        </div>
       </div>
     )}
    </div>
   </section>
   {(inviteAccepted||(data?.membershipSource==='friend'&&availableInvite&&inviteStatus))&&<section className="hall-card" aria-labelledby="hall-existing-invite-title">
    <h2 id="hall-existing-invite-title">大厅邀请</h2>
    {inviteAccepted?<p ref={inviteConfirmation} tabIndex={-1} role="status" className="hall-notice">{inviteAcceptedNotice}</p>:inviteStatus==='ready'?<>
     <p className="hall-muted">接受后会保留目前的称呼。即使以后解除好友，仍可凭这次邀请来访。主人可以暂停访问。</p>
     <button type="button" className="hall-primary" disabled={busy||accountChanged||Boolean(connectionError)} onClick={()=>{void join();}}>接受这份邀请</button>
    </>:<p className="hall-muted">{inviteStatus==='expired'?'这份邀请已失效。':'这份邀请的名额已用完。'}你仍可通过好友身份来访。</p>}
   </section>}
   {data?.sessionKey&&!accountChanged&&<HallPet key={hall.id+':'+data.sessionKey} hallId={hall.id} owner={owner} getAccessVersion={getAccessVersion} petShortcut={petShortcut}/>}
   <div className="hall-room-layout"><section className="hall-card hall-room" aria-labelledby="hall-room-title"><div className="hall-section-top"><div><p className="hall-eyebrow">一起做一件小事</p><h2 id="hall-room-title">点亮今天的海风灯</h2></div><b className="hall-lamp-count">{lamps.length} / 3</b></div><p className="hall-muted">每人每天点亮一盏，邀伙伴一起点亮三盏。每天北京时间 0 点重新开始。</p>
    <div className={'hall-lantern-scene'+(waving?' is-waving':'')}><span className="hall-scene-cloud" aria-hidden="true"/><div className="hall-lanterns">{[0,1,2].map(slot=>{const lit=lamps.find(l=>l.slot===slot);return <button key={slot} className={'hall-lantern'+(lit?' is-lit':'')} disabled={busy||mine||Boolean(lit)||accountChanged} aria-label={'海风灯 '+(slot+1)+(lit?'，'+lit.nickname+'已点亮':'，点击点亮')} onClick={()=>{void mutate({action:'light',slot});}}><svg viewBox="0 0 100 150" aria-hidden="true"><path d="M50 10v22M30 32h40l-5 15H35z"/><rect x="25" y="47" width="50" height="67" rx="22"/><path d="M35 115h30l7 15H28z"/><path className="hall-light" d="m50 63 4 14 14 4-14 4-4 15-4-15-14-4 14-4z"/></svg><strong>{lit?'已点亮':'点亮一盏'}</strong><span>{lit?lit.nickname:'海风灯 '+(slot+1)}</span></button>;})}</div><div className="hall-scene-shore" aria-hidden="true"/></div>
    <p className="hall-lamp-message" role="status">{lamps.length===3?'三盏都亮了，今天的海风也有了回声。':mine?'你已点亮一盏，等伙伴来接上这一点光。':'选一盏喜欢的，给今天留一点光。'}</p>
    <div className="hall-room-footer"><span className="hall-person"><span className="hall-avatar">{(data?.nickname??'我').slice(0,1)}</span><span>你以 <b>{data?.nickname}</b> 在这里</span></span><button onClick={()=>{void wave();}} disabled={busy||waving||accountChanged}>{waving?'已经挥过手啦':'向伙伴挥挥手 ⌁'}</button></div>
   </section>
   <aside className="hall-card hall-activity"><div className="hall-section-top"><h2>最近的招呼</h2><button className="hall-quiet" disabled={busy} onClick={()=>{void refresh();}}>刷新</button></div>{data?.events?.length?<ol>{data.events.map(event=><li key={event.id}><span className="hall-avatar">{event.nickname?.slice(0,1)??'友'}</span><span><b>{event.nickname||'伙伴'}</b><span>挥了挥手</span></span><time>{new Date(event.createdAt).toLocaleTimeString('zh-CN',{hour:'2-digit',minute:'2-digit'})}</time></li>)}</ol>:<div className="hall-activity-empty"><span aria-hidden="true">⌁</span><p>还没有新的招呼。<br/>先挥挥手，留一个小小的回声。</p></div>}<p className="hall-note">岛上的海风灯与大厅同步。拾光进度只保留在本次散步，个人探索存档各自独立。</p></aside></div>
   {owner&&<section id="hall-invitation" className="hall-card hall-invitation" aria-labelledby="hall-invitation-title" tabIndex={-1} ref={invitationSection}>
    <div className="hall-section-top">
     <h2 id="hall-invitation-title">邀请伙伴来坐坐</h2>
     <button className="hall-primary" disabled={busy||checkingInvite||accountChanged} onClick={()=>{void invite();}}>
      {checkingInvite?'正在核对邀请链接':invites.pending&&!busy?'继续创建邀请链接':'创建邀请链接'}
     </button>
    </div>
    <p className="hall-muted">每份邀请 7 天内可用，最多接纳 8 位伙伴。大厅最多同时允许 32 位已加入伙伴。</p>
    {inviteFeedback&&<p className="hall-note" role="status">{inviteFeedback}</p>}
    {link&&<div className="hall-copy-row"><label htmlFor="hall-invite-link">邀请链接</label><input id="hall-invite-link" value={link} readOnly aria-describedby="hall-invite-access" onFocus={e=>e.target.select()}/><button onClick={()=>{void copy();}}>复制链接</button><p className="hall-note hall-invite-access" id="hall-invite-access">刷新此页后仍可复制。伙伴需先能访问这个站点。</p></div>}
    <details>
     <summary>管理邀请与访客</summary>
     <p className="hall-note">撤销链接会阻止新访客加入，已经加入的伙伴仍可访问。移出访客后，对方暂时无法再次加入；你可以重新允许。</p>
     <div className="hall-admin-grid">
      <div>
       <h3>邀请链接</h3>
       <div id="hall-revoke-status" className={revokeFeedback?'hall-note':undefined} role="status">{revokeFeedback}</div>
       {data?.invites?.length?<ul className="hall-manage-list">{data.invites.map((item,index)=><li key={item.id}>
        <span>邀请 {index+1}<small>{item.revokedAt?'已撤销':item.expiresAt<=Date.now()?'已过期':item.uses+' / '+item.maxUses+' 位已接受'}</small></span>
        <button type="button" disabled={Boolean(item.revokedAt)||item.expiresAt<=Date.now()}
         aria-disabled={busy||Boolean(ownerFeedback?.waiting)||accountChanged} aria-describedby="hall-revoke-status"
         onClick={()=>{void changeAccess({kind:'invite',id:item.id},{action:'revoke',inviteId:item.id});}}>撤销链接</button>
       </li>)}</ul>:<p className="hall-muted">还没有创建邀请。</p>}
      </div>
      <div>
       <h3>来访伙伴</h3>
       <div id="hall-member-change-status" className={memberFeedback?'hall-note':undefined} role="status">{memberFeedback}</div>
       {data?.members?.length?<ul className="hall-manage-list">{data.members.map(person=><li key={person.id}>
        <span>{person.nickname}<small>{person.status==='active'?'允许进入':'已移出'}</small></span>
        <button type="button" aria-disabled={busy||Boolean(ownerFeedback?.waiting)||accountChanged}
         aria-describedby="hall-member-change-status" onClick={()=>{void changeAccess({kind:'member',id:person.id},
          {action:person.status==='active'?'remove_member':'restore_member',memberId:person.id});}}>
         {person.status==='active'?'移出大厅':'重新允许'}
        </button>
       </li>)}</ul>:<p className="hall-muted">邀请第一位伙伴来坐坐吧。</p>}
      </div>
     </div>
    </details>
   </section>}
   {owner&&<section className="hall-card hall-settings"><details>
    <summary>布置我的大厅</summary>
    <form onSubmit={e=>{e.preventDefault();void save();}}>{fields(true)}</form>
    <div id="hall-settings-status" className={settingsFeedback?.message?'hall-note':undefined} role="status">{settingsFeedback?.message}</div>
    <button type="button" className="hall-quiet" aria-disabled={settingsWaiting}
     aria-describedby="hall-settings-status" onClick={readSettings}>读取最新设置</button>
   </details></section>}
  </>}
  {!loading&&data?.signedIn&&data.sessionKey&&<FriendPanel key={data.sessionKey+':'+(inside?hallId:'')} sessionKey={data.sessionKey} hallId={inside?hallId:null} showPeersFirst={invitedMember} onChanged={refreshAfterFriendChange} accessLocked={accessLocked} getAccessVersion={getAccessVersion}/>}
  {error&&!atHallEntrance&&<p className="hall-error" role="alert">{error}</p>}{connectionError&&data&&<p className="hall-error" role="alert">{connectionError} <button className="hall-quiet" onClick={()=>{void refresh();}}>重新连接</button></p>}{notice&&!inviteAccepted&&<p className="hall-notice" role="status">{notice}</p>}
  </div>
  <footer className="hall-footer">潮汐岛 · 各自有小岛，也能一起留一盏灯。<a href="/privacy.html">存档与数据说明</a></footer>
 </main></div>;
}
