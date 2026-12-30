import test from 'node:test';
import assert from 'node:assert/strict';
import {createDialogFocus} from '../dist/dialog-focus.js';

// Model the focus gaps between native modal operations without assuming that
// pointer activation focuses its button. Real browser coverage is recorded separately.
function fixture({fallbackTarget=()=>null}={}){
 const dialogs=[],listeners=new Map(),root={};
 function element(parent=null){return{parent,isConnected:true,disabled:false,visible:true,focusCalls:0,
  closest(selector){if(selector==='dialog')return this.parent;if(selector==='dialog:not([open])')return this.parent&&!this.parent.open?this.parent:null;if(selector==='[inert]')return this.inert?this:this.parent?.inert?this.parent:null;return this;},
  getClientRects(){return this.visible?[{}]:[];},focus(){this.focusCalls++;root.activeElement=this;}};}
 root.body=element();root.activeElement=root.body;
 root.addEventListener=(name,handler)=>{if(!listeners.has(name))listeners.set(name,[]);listeners.get(name).push(handler);};
 root.querySelectorAll=()=>dialogs;root.querySelector=()=>dialogs.find(d=>d.open)||null;
 const click=target=>(listeners.get('click')||[]).forEach(handler=>handler({target}));
 function dialog(){const handlers=[],d={open:false,shows:0,addEventListener(name,handler){if(name==='close')handlers.push(handler);},showModal(){this.open=true;this.shows++;root.activeElement=this.control;},contains(target){return target?.parent===this;},closeEvent(){this.open=false;handlers.forEach(handler=>handler());}};d.control=element(d);dialogs.push(d);return d;}
 const hub=dialog(),memory=dialog(),launcher=element(),canvas=element();
 const controller=createDialogFocus({root,fallbackTarget});return{root,hub,memory,launcher,canvas,click,controller};
}

test('pointer opener survives listener microtasks and modal-to-modal focus gaps',async()=>{
 const f=fixture();f.click(f.launcher);await Promise.resolve();f.controller.open(f.hub);
 f.hub.open=false;f.root.activeElement=f.root.body;f.click(f.hub.control);await Promise.resolve();f.controller.open(f.memory);
 f.hub.closeEvent();assert.equal(f.root.activeElement,f.memory.control);
 f.memory.open=false;f.root.activeElement=f.root.body;f.click(f.memory.control);await Promise.resolve();f.controller.open(f.hub);
 f.memory.closeEvent();f.root.activeElement=f.root.body;f.hub.closeEvent();
 assert.equal(f.root.activeElement,f.launcher);
});

test('a late close cannot steal focus from another modal or an intentional scene action',()=>{
 const f=fixture();f.root.activeElement=f.launcher;f.controller.open(f.hub);f.hub.open=false;f.controller.open(f.memory);f.hub.closeEvent();assert.equal(f.root.activeElement,f.memory.control);
 f.memory.open=false;f.root.activeElement=f.canvas;f.memory.closeEvent();assert.equal(f.root.activeElement,f.canvas);
});

test('reopening an active modal preserves its opener; hidden or detached openers are skipped',()=>{
 for(const property of ['visible','isConnected']){
  const f=fixture();f.root.activeElement=f.launcher;f.controller.open(f.hub);f.controller.open(f.hub);assert.equal(f.hub.shows,1);
  f.launcher[property]=false;f.root.activeElement=f.root.body;f.hub.closeEvent();assert.equal(f.launcher.focusCalls,0);
 }
 const f=fixture();f.root.activeElement=f.launcher;f.controller.open(f.hub);f.controller.open(f.hub);f.root.activeElement=f.root.body;f.hub.closeEvent();assert.equal(f.root.activeElement,f.launcher);
});

test('a loading entry that becomes inert or hidden returns to its visible replacement',()=>{
 for(const property of ['inert','visible','isConnected']){
  let f;f=fixture({fallbackTarget:target=>target===f.launcher?f.canvas:null});f.root.activeElement=f.launcher;f.controller.open(f.hub);f.launcher[property]=property==='inert';f.root.activeElement=f.root.body;f.hub.closeEvent();assert.equal(f.root.activeElement,f.canvas);assert.equal(f.launcher.focusCalls,0);
 }
});
test('an unusable replacement is skipped and an intentional focus move is never overridden',()=>{
 let f;f=fixture({fallbackTarget:()=>f.canvas});f.root.activeElement=f.launcher;f.controller.open(f.hub);f.launcher.inert=true;f.canvas.disabled=true;f.root.activeElement=f.root.body;f.hub.closeEvent();assert.equal(f.canvas.focusCalls,0);
 let fallbacks=0;f=fixture({fallbackTarget:()=>{fallbacks++;return f.launcher;}});f.root.activeElement=f.launcher;f.controller.open(f.hub);f.launcher.inert=true;f.root.activeElement=f.canvas;f.hub.closeEvent();assert.equal(fallbacks,0);assert.equal(f.root.activeElement,f.canvas);
});
