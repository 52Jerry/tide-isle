import test from 'node:test';import assert from 'node:assert/strict';
import {sceneKeyAction,preservesGuidedWalk} from '../dist/scene-input.mjs';
import {createGait} from '../dist/companion-gait.js';
const target=selectors=>({closest:selector=>selector.split(',').some(s=>selectors.includes(s))?{}:null});
const body=target([]),canvas={...target([]),ownerDocument:{body}};
const key=(code,element=canvas,more={})=>sceneKeyAction({code,target:element,...more},canvas);
test('scene shortcuts cannot reset or interact while focus is on site navigation or forms',()=>{
 for(const element of [target(['button']),target(['a']),target(['input']),target(['select']),target(['[contenteditable]'])])for(const code of ['KeyM','KeyR','KeyE','KeyJ','ArrowUp','Enter'])assert.equal(key(code,element),null);
 assert.deepEqual(key('KeyR'),{type:'reset'});assert.deepEqual(key('KeyE',body),{type:'interact'});
});
test('map opens from the scene without intercepting modified or held keys',()=>{
 assert.deepEqual(key('KeyM'),{type:'map'});
 for(const modifier of ['shiftKey','ctrlKey','altKey','metaKey','repeat'])assert.equal(key('KeyM',canvas,{[modifier]:true}),null);
});
test('only Help and Settings controls keep the current guided walk during a pause',()=>{
 for(const selector of ['#help-button','#settings-button','#help-dialog','#settings-dialog'])assert.equal(preservesGuidedWalk(target([selector])),true);
 for(const selector of ['#map-launch','#map-dialog','#games-dialog','#place-dialog','[data-drive]'])assert.equal(preservesGuidedWalk(target([selector])),false);
 assert.equal(preservesGuidedWalk(null),false);
});
test('browser shortcuts and composition keep their native behavior',()=>{
 for(const modifier of ['altKey','ctrlKey','metaKey','isComposing','defaultPrevented'])assert.equal(key('Equal',canvas,{[modifier]:true}),null);
 assert.equal(key('Tab'),null);assert.deepEqual(key('Minus'),{type:'zoom',amount:-.12});
 assert.deepEqual(key('KeyJ'),{type:'rotate',delta:[-32,0]});assert.deepEqual(key('KeyK',canvas,{shiftKey:true}),{type:'pan',delta:[0,24]});
});
test('direction buttons retain native Enter and Space activation and support arrow movement',()=>{
 const button=target(['button','[data-drive]']);assert.equal(key('Enter',button),null);assert.equal(key('Space',button),null);assert.deepEqual(key('ArrowUp',button),{type:'drive',key:'ArrowUp'});
});
test('scene interaction requires a fresh key press while movement can repeat',()=>{
 for(const code of ['KeyE','Enter']){
  assert.deepEqual(key(code),{type:'interact'});
  assert.equal(key(code,canvas,{repeat:true}),null);
 }
 assert.deepEqual(key('KeyW',canvas,{repeat:true}),{type:'drive',key:'KeyW'});
 assert.equal(key('Enter',target(['button','[data-drive]']),{repeat:true}),null);
});

test('greeting is scene-scoped and a held key cannot restart it repeatedly',()=>{assert.deepEqual(key('KeyG'),{type:'greet'});assert.equal(key('KeyG',canvas,{repeat:true}),null);for(const element of [target(['button']),target(['a']),target(['input'])])assert.equal(key('KeyG',element),null);assert.equal(key('KeyG',canvas,{ctrlKey:true}),null);});
test('reduced motion retains essential locomotion but removes decorative body bounce',()=>{
 const gait=createGait({reducedMotion:true});let state;for(let i=0;i<30;i++)state=gait.step(1/60,.02,{speed:1.2});assert.ok(state.blend>.9);assert.ok(state.phase>0);assert.equal(state.bob,0);assert.equal(state.sway,0);
 for(let i=0;i<60;i++)state=gait.step(1/60,0,{speed:0});assert.ok(state.blend<.01);
});
