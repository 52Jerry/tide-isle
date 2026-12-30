import {getSiteContent,galleryExhibits} from './site-content.js?v=assets-v4312';
import {applyBrand} from './brand-theme.js?v=assets-v4312';
import {ARCHITECTURE} from './architecture-spec.mjs?v=assets-v4312';
import {createSceneSession} from './scene-session.mjs?v=assets-v4312';
import {createRetryableModule} from './retryable-module.mjs?v=assets-v4312';

export function startApp(){
 const loadRendererModule=createRetryableModule(attempt=>import(new URL(`./runtime/architecture-renderer.js?v=assets-v4312&attempt=${attempt}`,location.href).href));
 const $=id=>document.getElementById(id),query=new URLSearchParams(location.search);
 let key=Object.hasOwn(ARCHITECTURE,query.get('building'))?query.get('building'):'about',stage=['plan','sketch','model'].includes(query.get('stage'))?query.get('stage'):'plan';
 const content=getSiteContent();
 applyBrand(content,{pageTitle:'小岛设计台'});
 $('building').replaceChildren(...Object.entries(ARCHITECTURE).map(([id,s])=>{const option=document.createElement('option');option.value=id;option.textContent=s.number+' '+s.name;return option;}));
function info(){const s=ARCHITECTURE[key];$('building-name').textContent=s.name;$('intent').textContent=s.intent;$('references').textContent=s.refs.join(' / ');$('drawing-download').href='./design/'+key+'-sketch.svg';$('dimensions').innerHTML='<dt>建筑总高</dt><dd>'+s.height+' 单位</dd><dt>入口净宽</dt><dd>'+s.doorWidth+' 单位</dd><dt>通过净高</dt><dd>'+s.doorHeight+' 单位</dd><dt>场景位置</dt><dd>'+s.x+' / '+s.z+'</dd>';}
 function modelControls(enabled){document.querySelectorAll('[data-model-view],[data-model-zoom],#model-reset,#show-character').forEach(el=>el.disabled=!enabled);}
 function announce(message){$('studio-announcement').textContent=message;}
 const session=createSceneSession({
  onDiagnostics:state=>window.dispatchEvent(new CustomEvent('blue-isle:startup',{detail:state})),
  onError:error=>console.error('Blue Isle design preview:',error),
  onState:state=>{
   const active=document.activeElement,wasInModel=$('model-panel').contains(active),wasInRecovery=$('model-recovery').contains(active);
   document.body.dataset.studio=state.phase;modelControls(state.phase==='ready');
   $('model-scene').tabIndex=state.phase==='ready'?0:-1;$('model-scene').setAttribute('aria-busy',String(state.phase==='loading'));
   if(state.phase==='loading'){$('model-scene').hidden=false;$('model-status').hidden=false;$('model-status').textContent='正在准备模型…';$('model-recovery').hidden=true;if(wasInRecovery)$('model-status').focus({preventScroll:true});}
   if(state.phase==='ready'){$('model-status').hidden=true;$('model-recovery').hidden=true;state.resource.select(key);state.resource.resize();announce(ARCHITECTURE[key].name+'的模型已准备好。');if(active===$('model-status'))$('model-scene').focus({preventScroll:true});}
   if(state.phase==='unavailable'){$('model-scene').hidden=true;$('model-status').hidden=true;$('model-recovery').hidden=false;$('model-error').textContent=state.reason==='context-lost'?'预览画面暂时中断了。':state.reason==='timeout'?'模型准备得有些久，可以重试或先看图纸。':'模型暂时无法预览，可以重试或先看图纸。';if(stage==='model'&&wasInModel)$('model-retry').focus({preventScroll:true});}
  },
  load:async({signal,isCurrent,fail,mark})=>{
   const old=$('model-scene'),canvas=old.cloneNode(false);canvas.hidden=false;for(const field of Object.keys(canvas.dataset))delete canvas.dataset[field];old.replaceWith(canvas);
   const {createStudio}=await loadRendererModule({signal});if(!isCurrent())return null;
   return createStudio({canvas,gallery:galleryExhibits(content.works),signal,isCurrent,onFailure:fail,initial:key,isActive:()=>stage==='model',onProgress:state=>{if(!isCurrent())return;mark(state.phase||'assets',state);$('model-status').textContent=({transfer:'正在载入建筑风景',context:'正在准备预览画面',shaders:'正在准备建筑光影',building:'正在摆好建筑','first-frame':'正在打开模型'})[state.phase]||`正在准备建筑材质 · ${state.complete} / ${state.total}`;}});
  }
 });
 function show(){
  info();document.querySelectorAll('[data-stage]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.stage===stage)));
  $('drawing-panel').hidden=stage==='model';$('model-panel').hidden=stage!=='model';$('drawing').src=stage==='plan'?'./design/island-plan.svg':'./design/'+key+'-sketch.svg';$('drawing').alt=stage==='plan'?'小岛二维总平面':ARCHITECTURE[key].name+'的正面、侧面与俯视草图';
  $('viewer-title').textContent=stage==='plan'?'二维总平面':stage==='sketch'?ARCHITECTURE[key].name+' · 建筑草图':ARCHITECTURE[key].name+' · 独立三维模型';$('viewer-caption').textContent=stage==='plan'?'先确定地点、路线与入口留空。':stage==='sketch'?'先看正面、侧面与占地，再比较门洞和人物比例。':'拖动或方向键旋转，加减号缩放，Home 复位。';
  if(stage==='model'){if(session.get()){session.get().select(key);session.get().resize();}else session.ensure();}else session.suspend();
 }
 function rememberView(){const url=new URL(location.href);url.search=new URLSearchParams({building:key,stage}).toString();history.replaceState(null,'',url);}
 function changeStage(next){stage=next;rememberView();show();}
 $('building').value=key;$('building').addEventListener('change',()=>{key=$('building').value;rememberView();show();announce($('viewer-title').textContent);});
 document.querySelectorAll('[data-stage]').forEach(button=>button.addEventListener('click',()=>{button.focus({preventScroll:true});changeStage(button.dataset.stage);announce($('viewer-title').textContent);if(innerWidth<=700)$('viewer-title').focus();}));
 $('model-retry').addEventListener('click',()=>{$('model-retry').focus({preventScroll:true});session.retry();});$('model-show-sketch').addEventListener('click',()=>{changeStage('sketch');document.querySelector('[data-stage=sketch]').focus();announce($('viewer-title').textContent);});$('model-reload').addEventListener('click',()=>location.reload());
 window.addEventListener('pagehide',()=>session.suspend());window.addEventListener('pageshow',event=>{if(event.persisted)show();});
 modelControls(false);show();
}
