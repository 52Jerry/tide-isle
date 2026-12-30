import {getStorage,readJourney,saveQuality} from './visitor-data.mjs?v=assets-v4312';
const $=id=>document.getElementById(id);
export function initIslandUI({openDialog,onQuality,toast=()=>{}}){
  const mobile=matchMedia('(max-width:68.75em), (max-width:900px) and (max-height:600px) and (orientation:landscape)'),dialog=$('settings-dialog'),reset=$('reset-button'),desktopReset=document.querySelector('.bottom-right'),context=$('context-action'),main=document.querySelector('main');
  let quality=readJourney(getStorage()).quality,pendingQuality=null;
  $('quality-mode').value=quality;document.body.dataset.quality=quality;
  const header=document.querySelector('.scene-header');let focusFrame=null;
  function revealHeaderFocus(){
    if(focusFrame!==null)cancelAnimationFrame(focusFrame);
    focusFrame=requestAnimationFrame(()=>{
      focusFrame=null;const target=document.activeElement;
      if(!mobile.matches||!header?.contains(target)||!target.getClientRects().length)return;
      const bounds=target.getBoundingClientRect(),port=header.getBoundingClientRect();
      // Firefox can retain a partially scrolled multi-line link on focus.
      // Run after native focus scrolling, and only adjust an obscured target.
      if(bounds.top<port.top+4||bounds.bottom>port.bottom-4||bounds.left<port.left||bounds.right>port.right)
        target.scrollIntoView({block:bounds.height>port.height?'center':'nearest',inline:'nearest'});
    });
  }
  header?.addEventListener('focusin',revealHeaderFocus);window.addEventListener('resize',revealHeaderFocus);
  function layout(){if(mobile.matches)document.querySelector('.discovery').append(reset,context);else{desktopReset.prepend(reset);main.append(context);}revealHeaderFocus();}
  layout();mobile.addEventListener('change',layout);
  $('settings-button').addEventListener('click',()=>openDialog(dialog));
  dialog.querySelectorAll('[data-view]').forEach(button=>button.addEventListener('click',()=>dialog.close()));
  function setQuality(value){quality=['auto','lite','standard'].includes(value)?value:'auto';$('quality-mode').value=quality;document.body.dataset.quality=quality;const request={quality,generation:readJourney(getStorage()).generation};pendingQuality=request;saveQuality(getStorage(),quality).then(()=>{if(pendingQuality===request)pendingQuality=null;}).catch(error=>toast(error.message||'画质已切换，本机偏好暂时未保存。'));onQuality(quality);}
  $('quality-mode').addEventListener('change',()=>setQuality($('quality-mode').value));
  return{getQuality:()=>quality,setQuality,hasUnsaved:()=>!!pendingQuality,syncStorage(){
    const loaded=readJourney(getStorage());if(pendingQuality&&pendingQuality.generation!==loaded.generation)pendingQuality=null;const next=pendingQuality?.quality||loaded.quality;
    if(next===quality)return;quality=next;$('quality-mode').value=quality;document.body.dataset.quality=quality;onQuality(quality);
  }};
}
