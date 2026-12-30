import {STAMPS} from './adventure-data.mjs?v=assets-v4312';
import {ARCHITECTURE} from './architecture-spec.mjs?v=assets-v4312';

// The design sheet maps world units to pixels at 13 px per unit.
// The dialog displays the 780 × 650 map panel cropped from that sheet.
function setPosition(element,{x,z}){
 element.style.left=(425+13*x-35)/780*100+'%';
 element.style.top=(431+13*z-110)/650*100+'%';
}

export function createIslandMap({getWorld,openDialog,allowed,choose}){
 const dialog=document.getElementById('map-dialog');
 const button=document.getElementById('map-launch');
 const player=document.getElementById('map-player');
 const list=document.getElementById('map-destinations');
 const entries=STAMPS.map(stamp=>{
  function select(){
   if(button.disabled)return;
   dialog.close();
   choose(stamp);
  }
  const option=document.createElement('button'),pin=document.createElement('button');
  option.type=pin.type='button';
  option.textContent=stamp.place;
  option.dataset.number=pin.textContent=String(stamp.number);
  option.setAttribute('aria-label',stamp.place);
  pin.className='map-pin';
  pin.tabIndex=-1;
  pin.setAttribute('aria-label','导航至'+stamp.place);
  setPosition(pin,ARCHITECTURE[stamp.id]);
  option.addEventListener('click',select);
  pin.addEventListener('click',select);
  return {id:stamp.id,option,pin};
 });
 list.replaceChildren(...entries.map(entry=>entry.option));
 document.getElementById('map-pins').replaceChildren(...entries.map(entry=>entry.pin));
 button.hidden=!allowed;
 document.getElementById('map-shortcut').hidden=!allowed;

 function open(){
  if(button.disabled||!allowed)return;
  const pose=getWorld()?.getRoamingPose();
  if(pose)setPosition(player,pose);
  player.hidden=!pose;
  openDialog(dialog);
 }
 button.addEventListener('click',open);
 return {open,update({available,destination}){
  button.disabled=!allowed||!available;
  for(const {id,option,pin} of entries){
   const active=String(id===destination);
   option.setAttribute('aria-pressed',active);
   pin.setAttribute('aria-pressed',active);
  }
 }};
}
