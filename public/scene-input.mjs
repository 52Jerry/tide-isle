const DRIVE_KEYS=new Set(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyW','KeyS','KeyA','KeyD','Space']);
const LOOK={KeyJ:[-32,0],KeyL:[32,0],KeyI:[0,-24],KeyK:[0,24]};

export function preservesGuidedWalk(target){
 return Boolean(target?.closest?.('#help-button,#settings-button,#help-dialog,#settings-dialog'));
}

// Scene shortcuts belong to the scene, never to links, dialogs or editable fields.
export function sceneKeyAction(event,canvas){
 const target=event.target;
 if(event.defaultPrevented||event.isComposing||event.altKey||event.ctrlKey||event.metaKey||!target)return null;
 if(target!==canvas&&target!==canvas.ownerDocument.body&&!target.closest('[data-drive]'))return null;
 if(target.closest('input,textarea,select,[contenteditable]'))return null;
 if(target.closest('button')&&['Space','Enter'].includes(event.code))return null;
 if(DRIVE_KEYS.has(event.code))return{type:'drive',key:event.code};
 if(event.code==='KeyG')return event.repeat?null:{type:'greet'};
 if(event.code==='KeyM')return event.repeat||event.shiftKey?null:{type:'map'};
 if(event.code==='KeyR')return{type:'reset'};
 if(event.code==='KeyE'||event.code==='Enter')return event.repeat?null:{type:'interact'};
 if(LOOK[event.code])return{type:event.shiftKey?'pan':'rotate',delta:LOOK[event.code]};
 if(['Equal','NumpadAdd','Minus','NumpadSubtract'].includes(event.code))return{type:'zoom',amount:['Minus','NumpadSubtract'].includes(event.code)?-.12:.12};
 return null;
}
