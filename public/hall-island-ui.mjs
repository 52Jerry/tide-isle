import {createHallSession,hallFromSearch} from './hall-session.mjs';
import {createPresenceClient,canReconnectPresence} from './presence-client.mjs';
import {mountCoopRound} from './coop-round-ui.mjs';
import {normalizeHallTheme} from './hall-appearance.mjs';
const hallPath=hallId=>hallId?'/hall/'+hallId:'/hall';
const islandSignInPath=hallId=>'/signin-with-chatgpt?return_to='+encodeURIComponent('/explore.html?hall='+hallId);

export async function prepareHallIsland(){
 const params=new URLSearchParams(location.search);if(!params.has('hall'))return null;
 let hallId,session;
 try{hallId=hallFromSearch(location.search);session=createHallSession({hallId,isVisible:()=>!document.hidden});await session.refresh();if(session.snapshot().status==='ready')return{hallId,session};}catch{}
 const state=session?.snapshot();session?.dispose();const card=document.createElement('main');card.className='shared-island-gate';
 const h=document.createElement('h1'),p=document.createElement('p'),back=document.createElement('a'),retry=document.createElement('button');
 h.textContent=!hallId?'大厅地址不完整。':state?.status==='signed-out'?'登录后进入共享小岛。':state?.status==='locked'?'这个大厅暂时无法进入。':'暂时无法打开共享小岛。';
 p.textContent=state?.message||'请从大厅重新打开共享小岛。';
 back.href=hallPath(hallId);back.textContent='回到大厅 ↗';card.append(h,p,back);
 if(hallId){retry.textContent='重新读取';retry.addEventListener('click',()=>location.reload());card.append(retry);}
 if(state?.status==='signed-out'){const login=document.createElement('a');login.href=islandSignInPath(hallId);login.target='_top';login.textContent='登录并继续 ↗';card.append(login);}
 document.body.replaceChildren(card);return false;
}
export function mountHallIsland(context,{getWorld,toast,showDialog}){
 const {hallId,session}=context;document.body.classList.add('shared-island-mode');
 const panel=document.createElement('section');panel.className='shared-island-panel';panel.setAttribute('aria-label','大厅拾光点灯');
 panel.innerHTML='<div class="shared-island-top"><span>一起留一盏灯</span><a class="shared-island-return">返回大厅 ↗</a></div><h2></h2><p class="shared-island-task" role="status"></p><ol class="shared-island-lamps" aria-label="大厅共享海风灯"></ol><div class="shared-island-actions"><button class="shared-island-guide">沿路去拾光</button><button class="shared-island-refresh">刷新记录</button><button class="shared-island-wave">挥挥手</button></div><p class="shared-island-message" role="status"></p><p class="shared-island-footnote">WASD / 方向键散步，走近后按 E。每人每天一盏，三位伙伴共同点亮。共享记录每 5 秒刷新。</p>';
 document.querySelector('.scene-header').append(panel);panel.querySelector('a').href=hallPath(hallId);
 const accessAction=document.createElement('a');accessAction.className='shared-island-access-action';accessAction.hidden=true;
 panel.querySelector('.shared-island-task').after(accessAction);
 const presenceBox=document.createElement('div');presenceBox.className='shared-island-presence';presenceBox.innerHTML='<p class="presence-title" role="status">正在寻找同岛伙伴</p><p class="presence-names"></p><p class="presence-message" role="status"></p><button class="presence-connect" hidden>重新连接</button>';panel.insertBefore(presenceBox,panel.querySelector('.shared-island-footnote'));
 let game=null,available=false,state=session.snapshot(),lastError='',signature='',coop=null,accessInterrupted=false;
 const presence=createPresenceClient({hallId,sessionKey:state.data.sessionKey,getPoint:()=>available?getWorld()?.getHallPresencePoint():null,onSpawn:point=>getWorld()?.setHallSpawn(point),onAccessInterrupted:checkInterruptedAccess,onChange:value=>{
  getWorld()?.setRemotePlayers(value);presenceBox.dataset.status=value.status;presenceBox.querySelector('.presence-title').textContent=value.status==='connected'?'同岛伙伴 · '+value.players.length+' / 4':'同岛连接 · '+({connecting:'连接中',offline:'暂时中断',paused:'暂时休息',full:'暂时已满',expired:'已休息',superseded:'已切换页面',locked:'访问已结束',account_changed:'账号已改变','signed-out':'请先登录'}[value.status]??'等待连接');
  presenceBox.querySelector('.presence-names').textContent=value.status==='connected'?value.players.map(p=>p.nickname+(p.mine?'（你）':'')).join(' · '):'';presenceBox.querySelector('.presence-message').textContent=value.message;
  const connect=presenceBox.querySelector('.presence-connect');connect.hidden=accessInterrupted||!canReconnectPresence(value.status);connect.disabled=!available||accessInterrupted;coop?.presenceChanged();
 }});
 coop=mountCoopRound({hallId,sessionKey:state.data.sessionKey,getWorld,getPresence:()=>presence.snapshot(),getPickupPresence:presence.pickupPosition,reconnect:()=>presence.connect(),panel,showDialog,onAccessInterrupted:checkInterruptedAccess});
 presenceBox.querySelector('button').addEventListener('click',()=>{void presence.connect();});presence.start();
 panel.querySelector('.shared-island-return').addEventListener('click',event=>{if(event.button!==0||event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;event.preventDefault();const target=event.currentTarget.href;void presence.exit().finally(()=>location.assign(target));});
 const $=selector=>panel.querySelector(selector);
 function draw(){
  const data=accessInterrupted?null:state.data,phase=game?.phase;
  const playable=state.status==='ready'&&!accessInterrupted;
  const accessRestored=state.status==='ready'&&accessInterrupted;
  const signedOut=state.status==='signed-out';
  accessAction.hidden=!accessRestored&&!signedOut;
  presenceBox.querySelector('.presence-message').hidden=!accessAction.hidden;
  if(accessRestored){
   accessAction.href='/explore?hall='+hallId;
   accessAction.removeAttribute('target');
   accessAction.textContent='重新进入共享小岛 ↗';
  }else if(signedOut){
   accessAction.href=islandSignInPath(hallId);
   accessAction.target='_top';
   accessAction.textContent='登录并继续 ↗';
  }
  const theme=normalizeHallTheme(data?.hall?.theme);
  if(panel.dataset.theme!==theme)panel.dataset.theme=theme;
  $('h2').textContent=data?data.hall.title:'海风客厅';
  const shared=data?.lanterns.length??0;
  $('.shared-island-task').textContent=accessRestored?'访问已恢复，重新进入后可以继续和伙伴散步。':!playable?'共享记录暂不可用':shared===3?'三盏都亮了，今天的海风有了回声。':phase==='contributed'?'你已点亮一盏，等伙伴来接上这一点光。':phase==='deliver'?'碎光收齐了，走到灯座，把光留给伙伴。':'收集海风碎光 '+(game?.count??0)+' / 3，再走到灯座。';
  const key=JSON.stringify(data?.lanterns??[]);if(signature!==key){signature=key;$('.shared-island-lamps').replaceChildren(...[0,1,2].map(slot=>{const li=document.createElement('li'),lit=data?.lanterns.find(l=>l.slot===slot);li.classList.toggle('is-lit',Boolean(lit));li.textContent=lit?'灯 '+(slot+1)+' · '+lit.nickname:'灯 '+(slot+1)+' · 等待点亮';return li;}));}
  $('.shared-island-guide').disabled=!available||!playable||state.busy||!['collect','deliver'].includes(phase);
  $('.shared-island-guide').textContent=phase==='deliver'?'沿路去灯座':'沿路去拾光';$('.shared-island-wave').disabled=!playable||state.busy;$('.shared-island-refresh').disabled=state.busy;
  $('.shared-island-message').textContent=state.message||lastError;panel.dataset.connection=accessRestored?'locked':state.status;
 }
 function getWorldState(){return accessInterrupted?{...state,status:'locked',data:null,busy:false}:state;}
 function syncWorld(){getWorld()?.setHallIslandState(getWorldState());}
 function interruptAccess(message){
  if(accessInterrupted)return;
  accessInterrupted=true;
  // A confirmed loss ends the old island and round leases for this page.
  presence.stop(message);
  coop.lock(message);
  coop.unavailable();
 }
 function checkInterruptedAccess(value){
  if(accessInterrupted)return;
  interruptAccess(value.message);
  void session.recheckAccess(value);
 }
 function apply(value){
  state=value;
  if(['locked','account-changed','signed-out'].includes(value.status))interruptAccess(value.message);
  syncWorld();
  draw();
 }
 // Subscribe after the initial access check, without fetching identity a second time.
 session.observe(apply);
 $('.shared-island-guide').addEventListener('click',()=>{getWorld()?.guideHall();document.getElementById('scene').focus({preventScroll:true});});
 $('.shared-island-refresh').addEventListener('click',async()=>{lastError='';await session.refresh();apply(session.snapshot());});
 $('.shared-island-wave').addEventListener('click',async()=>{if(accessInterrupted)return;const pending=session.wave();apply(session.snapshot());if(await pending){getWorld()?.waveSelf();toast('你向大厅里的伙伴挥了挥手。');}apply(session.snapshot());});
 session.start();
 const resumePresence=()=>{if(available&&!accessInterrupted)presence.resume();};
 const visibility=()=>{if(document.hidden){if(!accessInterrupted)presence.pause();}else{resumePresence();void session.refresh().then(()=>apply(session.snapshot()));}};document.addEventListener('visibilitychange',visibility);
 function dispose(){presence.dispose();session.dispose();coop.dispose();document.removeEventListener('visibilitychange',visibility);}
 window.addEventListener('pagehide',event=>{
  if(event.persisted){if(!accessInterrupted)presence.pause();return;}
  dispose();
 });
 window.addEventListener('pageshow',event=>{if(event.persisted&&!document.hidden)resumePresence();});
 draw();
 return{getWorldState,ready(){available=true;syncWorld();getWorld()?.setView('third');if(!accessInterrupted){resumePresence();coop.ready();}draw();},unavailable(){available=false;if(!accessInterrupted)presence.pause();coop.unavailable();draw();},gameChanged(value){game=value;draw();},async action(value){if(accessInterrupted)return;if(value.type==='round-shell'){if(await coop.collect(value.slot))toast('海风贝已收好，伙伴也能看到。');return;}if(value.type==='scrap'){toast('收起一片海风碎光。');return;}if(value.type==='light'){
   const pending=session.light(value.slot);apply(session.snapshot());const success=await pending;apply(session.snapshot());if(success)toast('海风灯亮了，伙伴也能看到这点光。');
  }},dispose};
}
