'use client';
import {useCallback,useEffect,useRef,useState} from 'react';
type Person={hallId:string,nickname:string,title:string};
type Relation=Person&{id:string,status:'pending'|'accepted',revision:number,outgoing:number,visitPaused?:0|1};
type Friends={sessionKey?:string,ownHallId?:string|null,relations?:Relation[],peers?:Person[],visitUrl?:string,contextLost?:boolean,error?:string,message?:string};
type FriendSnapshot = Friends & { accessVersion: number };
type FriendCheck = { notice: string; error: string; visitHallId?: string };
type VisitAccess = { signedIn?: boolean; sessionKey?: string; hall?: { id: string }; role?: 'owner' | 'member'; error?: string };
type ConfirmedVisit = { hallId: string; accessVersion: number };
const FRIEND_REQUEST_DEADLINE = 12000;

export default function FriendPanel({hallId,showPeersFirst,onChanged,sessionKey,accessLocked,getAccessVersion}:{
 hallId:string|null,showPeersFirst:boolean,onChanged:(checkAccess?:boolean)=>Promise<void>,sessionKey:string,accessLocked:boolean,getAccessVersion:()=>number|null
}){
 const [data,setData]=useState<FriendSnapshot|null>(null),[error,setError]=useState(''),[notice,setNotice]=useState(''),[busy,setBusy]=useState(false),[confirm,setConfirm]=useState<string|null>(null),[changed,setChanged]=useState(false);
 const [checking, setChecking] = useState(false);
 const [confirmedVisit, setConfirmedVisit] = useState<ConfirmedVisit | null>(null);
 const read = useRef<AbortController | null>(null), write = useRef<AbortController | null>(null);
 const needsCheck = useRef<FriendCheck | null>(null);
 const endpoint='/api/friends'+(hallId?'?hall='+hallId:'');
 const section = useRef<HTMLElement>(null);
 const outgoingTitle = useRef<HTMLHeadingElement>(null);
 const accessVersion = getAccessVersion();
 const snapshotReady = data?.accessVersion === accessVersion;
 useEffect(() => {
  const panel = section.current;
  const focused = document.activeElement;
  if (!hallId || location.hash !== '#hall-friends' || !panel
      || (focused !== document.body && focused !== panel)) return;
  panel.scrollIntoView({ block: 'start' });
  panel.focus({ preventScroll: true });
 }, [hallId]);
 const invalidateIdentity = useCallback(() => {
  setData(null);
  setConfirm(null);
  setNotice('');
  setError('');
  setChanged(true);
  setChecking(false);
  setConfirmedVisit(null);
  needsCheck.current = null;
  void onChanged(true);
 }, [onChanged]);

 const refresh = useCallback(async () => {
  const access = getAccessVersion();
  if (access === null || !navigator.onLine || read.current || write.current) return;
  const request = new AbortController();
  read.current = request;
  const deadline = setTimeout(() => request.abort(), FRIEND_REQUEST_DEADLINE);
  const currentRead = () => read.current === request && navigator.onLine && access === getAccessVersion();
  const reportFailure = (message = '好友列表暂时无法连接，请重试。') => {
   setError(needsCheck.current ? '暂时无法确认操作结果。请重新读取好友列表。' : message);
  };
  try {
   const response = await fetch(endpoint, { cache: 'no-store', credentials: 'same-origin', signal: request.signal });
   const value: Friends | null = response.status === 401 ? null : await response.json();
   if (!currentRead()) return;
   if (response.status === 401 || (value?.sessionKey && value.sessionKey !== sessionKey)) {
    invalidateIdentity();
    return;
   }
   if (!response.ok) {
    if (value?.error === 'context') {
     setData(null);
     setConfirm(null);
     void onChanged(true);
    }
    reportFailure(value?.message);
    return;
   }
   if (value?.sessionKey !== sessionKey || !Array.isArray(value.relations)) throw new Error('暂时无法读取好友列表。');
   const completedCheck = needsCheck.current;
   const destination = completedCheck?.visitHallId
     ? value.relations.find(person => person.hallId === completedCheck.visitHallId && person.status === 'accepted')
     : undefined;
   let confirmed: ConfirmedVisit | null = null;
   let checkNotice = completedCheck?.visitHallId && (!destination || destination.visitPaused)
     ? '好友列表已更新。' : completedCheck?.notice ?? '';
   if (destination && !destination.visitPaused) {
    // Confirm membership in the destination, since the friends list only confirms the relationship.
    const hall = await fetch('/api/halls/' + destination.hallId,
      { cache: 'no-store', credentials: 'same-origin', signal: request.signal });
    const result: VisitAccess | null = hall.status === 401 ? null : await hall.json();
    if (!currentRead()) return;
    if (hall.status === 401 || result?.error === 'account_changed' || (result?.sessionKey && result.sessionKey !== sessionKey)) {
     invalidateIdentity();
     return;
    }
    if (result?.signedIn !== true || result.sessionKey !== sessionKey) throw new Error('暂时无法确认好友大厅。');
    if (hall.ok && result.hall?.id === destination.hallId && result.role === 'member') {
     confirmed = { hallId: destination.hallId, accessVersion: access };
     checkNotice = '已确认可以进入好友大厅。';
    } else if (hall.status === 403 && result.error === 'removed') {
     value.relations = value.relations.map(person => person.hallId === destination.hallId
       ? { ...person, visitPaused: 1 } : person);
     checkNotice = '好友大厅已暂停来访。';
    } else if (hall.status === 404 && result.error === 'not_found') {
     checkNotice = '暂时找不到好友大厅。';
    } else if (hall.status !== 403 || result.error !== 'locked') throw new Error('暂时无法确认好友大厅。');
   }
   setData({ ...value, accessVersion: access });
   setError(completedCheck?.error ?? '');
   if (completedCheck) {
    needsCheck.current = null;
    setChecking(false);
    setConfirm(null);
    setConfirmedVisit(confirmed);
    setNotice(checkNotice);
    void onChanged();
   } else {
    const relations = value.relations;
    setConfirmedVisit(current => current && current.accessVersion === access &&
      relations.some(person => person.hallId === current.hallId && person.status === 'accepted' && !person.visitPaused)
      ? current : null);
    if (!relations.some(person => person.status === 'pending' && person.outgoing)) {
     setNotice(current => current.startsWith('好友申请已发送') ? '' : current);
    }
   }
  } catch {
   if (read.current === request && access === getAccessVersion()) reportFailure();
  } finally {
   clearTimeout(deadline);
   if (read.current === request) read.current = null;
  }
 }, [endpoint, getAccessVersion, invalidateIdentity, onChanged, sessionKey]);

 useEffect(() => {
  if (accessLocked || accessVersion === null || changed) return;
  const initialRead = setTimeout(refresh, 0);
  const timer = setInterval(() => { if (document.visibilityState === 'visible') void refresh(); }, 10000);
  window.addEventListener('online', refresh);
  return () => {
   const pending = read.current;
   read.current = null;
   pending?.abort();
   clearTimeout(initialRead);
   clearInterval(timer);
   window.removeEventListener('online', refresh);
  };
 }, [accessLocked, accessVersion, changed, refresh]);

 useEffect(() => () => {
  const pending = write.current;
  write.current = null;
  pending?.abort();
 }, []);

 async function act(body: Record<string, unknown>, success: string, requestButton?: HTMLButtonElement) {
  const access = getAccessVersion();
  if (access === null || !navigator.onLine || write.current || needsCheck.current || changed ||
      data?.sessionKey !== sessionKey || data.accessVersion !== access) return;
  const request = new AbortController(), staleRead = read.current;
  write.current = request;
  read.current = null;
  staleRead?.abort();
  setBusy(true);
  setError('');
  setNotice('');
  setConfirmedVisit(null);
  let refreshAfterWrite = false;
  const deadline = setTimeout(() => request.abort(), FRIEND_REQUEST_DEADLINE);
  const requireCheck = (message: string, feedback: FriendCheck) => {
   needsCheck.current = feedback;
   setChecking(true);
   setError(message);
  };
  try {
   const response = await fetch(endpoint, {
    method: 'POST', credentials: 'same-origin', signal: request.signal,
    headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ ...body, sessionKey }),
   });
   const value: Friends | null = response.status === 401 ? null : await response.json();
   if (write.current !== request) return;
   // The server may have completed this action before a tab or account change.
   if (!navigator.onLine || access !== getAccessVersion()) throw new Error('大厅访问已重新确认。');
   if (response.status === 401 || value?.error === 'account_changed' || (value?.sessionKey && value.sessionKey !== sessionKey)) {
    invalidateIdentity();
    return;
   }
   if (!value || response.status >= 500) throw new Error('操作结果未确认。');
   if (!response.ok) {
    if (body.action === 'visit' && value.error === 'removed') {
     setData(current => current && {
      ...current,
      relations: current.relations?.map(person => person.hallId === body.hallId
        ? { ...person, visitPaused: 1 } : person),
     });
     refreshAfterWrite = true;
     void onChanged();
     return;
    }
    const message = value.message ?? '这次操作没有完成。';
    if (['conflict', 'incoming', 'context'].includes(value.error ?? '')) requireCheck(message, { notice: '', error: message });
    else setError(message);
    if (value.error === 'context') void onChanged(true);
    return;
   }
   if (value.sessionKey !== sessionKey || !Array.isArray(value.relations)) throw new Error('操作结果未确认。');
   if (body.action === 'visit' && (typeof body.hallId !== 'string' || value.visitUrl !== '/hall/' + body.hallId)) {
    throw new Error('无法确认好友大厅。');
   }
   setData({ ...value, accessVersion: access });
   setNotice(success);
   setConfirm(null);
   if (requestButton === document.activeElement
       && value.relations.some(person => person.hallId === body.hallId && person.status === 'pending' && person.outgoing)) {
    outgoingTitle.current?.focus();
   }
   if (body.action === 'visit' && value.visitUrl) location.assign(value.visitUrl);
   else void onChanged(value.contextLost === true);
  } catch {
   if (write.current === request) {
    const visitHallId = body.action === 'visit' && typeof body.hallId === 'string' ? body.hallId : undefined;
    const notice = visitHallId ? '好友列表已更新。可以再次点击「去串门」。' : '好友列表已更新，请核对操作结果。';
    requireCheck('操作结果还没确认，正在重新读取好友列表。', { notice, error: '', visitHallId });
   }
  } finally {
   clearTimeout(deadline);
   if (write.current === request) {
    write.current = null;
    setBusy(false);
    if (needsCheck.current || refreshAfterWrite) void refresh();
   }
  }
 }
 const relations=data?.relations??[],friends=relations.filter(p=>p.status==='accepted'),incoming=relations.filter(p=>p.status==='pending'&&!p.outgoing),outgoing=relations.filter(p=>p.status==='pending'&&p.outgoing),peers=(data?.peers??[]).filter(p=>!relations.some(r=>r.hallId===p.hallId));
 const actionsDisabled = busy || changed || checking || !snapshotReady;
 const controls=(p:Relation,action:string,message:string,label:string)=><button disabled={actionsDisabled} onClick={()=>{void act({action,id:p.id,revision:p.revision},message);}}>{label}</button>;
 const prioritizePeers = showPeersFirst && peers.length > 0;
 const peerSection = hallId && <div className="hall-peer-section">
  <h3>在这里认识伙伴</h3>
  {peers.length ? <ul className="hall-peer-list">
   {peers.map(p => <li key={p.hallId}>
    <div><b>{p.nickname}</b><small>{p.title}</small></div>
    <button type="button" disabled={!data?.ownHallId} aria-disabled={actionsDisabled || undefined} onClick={event => {
     if (actionsDisabled) return;
     void act({ action:'request', hallId:p.hallId, contextHallId:hallId }, '好友申请已发送，等对方确认。', event.currentTarget);
    }}>申请成为好友</button>
   </li>)}
  </ul> : snapshotReady && <p className="hall-note">
   {outgoing.some(person => person.hallId === hallId)
    ? '已向大厅主人发出好友申请，等待对方确认。'
    : '这里暂时没有可以申请成为好友的伙伴。'}
  </p>}
 </div>;
 return <section id="hall-friends" className="hall-card hall-friends" aria-labelledby="hall-friends-title" ref={section} tabIndex={-1}>
  <div className="hall-section-top"><div><p className="hall-eyebrow">各有小岛，也能常来常往</p><h2 id="hall-friends-title">我的好友 <span className="hall-friend-count">{friends.length} / 32</span></h2></div><button className="hall-quiet" disabled={busy} onClick={()=>{void refresh();}}>{checking?'重新读取好友列表':'刷新好友'}</button></div>
  <p className="hall-muted">在已加入的大厅认识伙伴，双方确认后成为好友。串门会使用你的大厅称呼；主人仍可暂停访客进入。</p>
  {data?.ownHallId === null && <p className="hall-notice">
   想向伙伴发好友申请？先 <a className="hall-button hall-primary" href={hallId ? '/hall?fromHall=' + hallId : '#hall-setup'}>创建自己的大厅和称呼</a>
  </p>}
  {prioritizePeers && peerSection}
  <div className="hall-friend-grid">
   <div>
    <h3>常来常往</h3>
    {friends.length ? <ul className="hall-friend-list">{friends.map(p => <li key={p.id}>
     <div className="hall-friend-person">
      <span className="hall-avatar" aria-hidden="true">{p.nickname.slice(0,1)}</span>
      <span><b>{p.nickname}</b><small>{p.title}</small></span>
     </div>
     <div className="hall-friend-actions">
      {snapshotReady && p.visitPaused ? <span className="hall-visit-paused" role="status">访问已暂停</span>
       : !actionsDisabled && confirmedVisit?.accessVersion === accessVersion && confirmedVisit.hallId === p.hallId
        ? <a className="hall-button hall-primary" href={'/hall/' + p.hallId}>继续去好友大厅</a>
       : <button className="hall-primary" disabled={actionsDisabled}
          onClick={() => { void act({ action:'visit', hallId:p.hallId }, '正在去好友的大厅。'); }}>去串门 ↗</button>}
      {confirm===p.id ? <>
       <span className="hall-note">解除后，凭好友身份获得的访问会结束；单独接受的邀请仍保留。</span>
       {controls(p,'remove','已解除好友关系。','确认解除')}
       <button disabled={actionsDisabled} onClick={() => setConfirm(null)}>保留好友</button>
      </> : <button className="hall-quiet" disabled={actionsDisabled} onClick={() => setConfirm(p.id)}>解除好友</button>}
     </div>
    </li>)}</ul> : <p className="hall-note">还没有好友。从大厅里的伙伴开始认识吧。</p>}
   </div>
   <div><h3>收到的申请 {incoming.length>0&&'· '+incoming.length}</h3>{incoming.length?<ul className="hall-friend-list">{incoming.map(p=><li key={p.id}><div className="hall-friend-person"><span className="hall-avatar" aria-hidden="true">{p.nickname.slice(0,1)}</span><span><b>{p.nickname}</b><small>想和你成为好友 · {p.title}</small></span></div><div className="hall-friend-actions">{controls(p,'accept','已经成为好友，可以去彼此的大厅坐坐。','接受申请')}{controls(p,'decline','已婉拒这份申请。','婉拒')}</div></li>)}</ul>:<p className="hall-note">收到的新申请会在这里等你。</p>}
    <h3 ref={outgoingTitle} tabIndex={-1}>已发送的申请 {outgoing.length>0&&'· '+outgoing.length}</h3>{outgoing.length?<ul className="hall-friend-list">{outgoing.map(p=><li key={p.id}><div><b>{p.nickname}</b><small>等待对方确认</small></div>{controls(p,'cancel','申请已撤回。','撤回申请')}</li>)}</ul>:<p className="hall-note">发送前先打个招呼，给相遇留点时间。</p>}</div>
  </div>
  {!prioritizePeers && peerSection}
  <p className="hall-note">好友最多 32 位，待处理申请最多 20 份。婉拒、撤回或解除后，24 小时内不再重复申请。</p>
  {error&&<p className="hall-error" role="alert">{error}</p>}{notice&&<p className="hall-notice" role="status">{notice}</p>}{changed&&<button onClick={()=>location.reload()}>重新读取登录身份</button>}
 </section>;
}
