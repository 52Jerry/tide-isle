import {createScenePreload} from '../dist/scene-transfer.mjs';
import {SCENE_PACK_URL} from '../dist/scene-pack.mjs';
import {snapshotStartupScene} from './startup-state.mjs';
// Compiled to a small classic entry, independent of the controller/module graph.
(()=>{
 const script=document.currentScript,entry=script?.dataset.entry,studio=entry==='studio';let finished=false;
 const $=id=>document.getElementById(id);
 const began=performance.now();let scene=null,sceneAt=0,preload=null,seenAttempt=0;
 function startPreload(){if(!preload?.available())preload=createScenePreload(SCENE_PACK_URL);}
 Object.defineProperty(window,'BlueIsleSceneTransfer',{value:Object.freeze({take:signal=>preload?.take(signal)??null}),configurable:false});
 window.addEventListener('pagehide',()=>preload?.cancel());
 if(!studio||new URLSearchParams(location.search).get('stage')==='model')startPreload();
 const openingState={phase:'module',reason:null,startedMs:Math.round(began),moduleMs:null,controllerMs:null,elapsedMs:0};
 function snapshot(){const navigation=performance.getEntriesByType('navigation')[0];return{schemaVersion:1,page:studio?'studio':'island',transfer:preload?.diagnostics()??null,entry:{...openingState,elapsedMs:finished?openingState.elapsedMs:Math.round(performance.now()-began)},navigation:navigation?{responseEndMs:Math.round(navigation.responseEnd),domInteractiveMs:Math.round(navigation.domInteractive),domContentLoadedMs:Math.round(navigation.domContentLoadedEventEnd)}:null,scene:snapshotStartupScene(scene,sceneAt,performance.now())};}
 Object.defineProperty(window,'BlueIsleStartup',{value:Object.freeze({snapshot}),configurable:false});
 window.addEventListener('blue-isle:startup',event=>{scene=event.detail;sceneAt=performance.now();if(scene.phase==='loading'&&scene.attempts!==seenAttempt){seenAttempt=scene.attempts;startPreload();}else if(['unavailable','suspended','disposed'].includes(scene.phase))preload?.cancel();});
 document.querySelectorAll('[data-startup-report]').forEach(button=>{button.addEventListener('click',()=>{const blob=new Blob([JSON.stringify({format:'blue-isle-startup-diagnostics',release:script.dataset.release,createdAt:new Date().toISOString(),startup:snapshot()},null,2)],{type:'application/json;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='BLUE-ISLE-启动报告.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500);});button.hidden=false;});
 function fail(reason='entry-timeout'){
  if(finished)return;preload?.cancel();openingState.phase='unavailable';openingState.reason=reason;openingState.elapsedMs=Math.round(performance.now()-began);finished=true;clearTimeout(timer);document.body.dataset.entry='unavailable';
  if(studio){
   $('entry-status').hidden=false;$('drawing-panel').hidden=false;$('model-panel').hidden=true;
   document.querySelector('[data-stage=model]').disabled=true;
   function drawing(stage='plan'){
    const key=$('building').value;$('drawing').src=stage==='plan'?'./design/island-plan.svg':`./design/${key}-sketch.svg`;$('drawing').alt=stage==='plan'?'小岛二维总平面':$('building').selectedOptions[0].textContent+'建筑草图';
    $('viewer-title').textContent=stage==='plan'?'二维总平面':'建筑草图';$('viewer-caption').textContent='可以查看与保存图纸，稍后重新载入设计台。';$('drawing-download').href=`./design/${key}-sketch.svg`;
    document.querySelectorAll('[data-stage]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.stage===stage)));
   }
   document.querySelectorAll('[data-stage]').forEach(b=>b.addEventListener('click',()=>drawing(b.dataset.stage)));$('building').addEventListener('change',()=>drawing('sketch'));drawing();
  }else{
   document.body.dataset.runtime='unavailable';$('loading').hidden=true;$('scene').hidden=true;$('labels').hidden=true;$('camera-toolbar').hidden=true;$('nearby').hidden=true;document.querySelector('.touch-controls').hidden=true;$('fallback').hidden=false;$('fallback-title').textContent='小岛暂时没有准备好';$('fallback-message').textContent='可以重新载入，或先阅读介绍与作品。你的本机进度会保留。';
  }
 }
 $('reload-world-page')?.addEventListener('click',()=>location.reload());
 const retry=$(studio?'entry-reload':'retry-world');retry?.addEventListener('click',event=>{if(document.body.dataset.entry!=='unavailable')return;event.preventDefault();event.stopImmediatePropagation();location.reload();},true);
 const timer=setTimeout(()=>fail(),12000);
 const opening=import(new URL(studio?'./runtime/architecture-studio.js?v=assets-v4312':'./runtime/app.js?v=assets-v4312',location.href).href);
 opening.then(async module=>{if(finished)return;if(performance.now()-began>=12000){fail();return;}openingState.moduleMs=Math.round(performance.now()-began);openingState.phase='controller';const init=performance.now();await module.startApp({isCurrent:()=>!finished&&performance.now()-began<12000});if(finished)return;if(performance.now()-began>=12000){fail();return;}openingState.controllerMs=Math.round(performance.now()-init);openingState.elapsedMs=Math.round(performance.now()-began);openingState.phase='ready';finished=true;clearTimeout(timer);document.body.dataset.entry='ready';}).catch(error=>{console.error('Blue Isle could not open:',error);fail(openingState.phase==='controller'?'controller-failed':'entry-module-failed');});
})();
