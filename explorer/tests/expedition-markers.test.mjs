import test from 'node:test';
import assert from 'node:assert/strict';
import {Scene} from '../dist/vendor/three.module.js';
import {STAMPS} from '../dist/adventure-data.mjs';
import {createExpeditionMarkers} from '../dist/expedition-world.js';
import {releaseSceneResources} from '../dist/scene-resources.js';

function setup(t){
 const scene=new Scene(),pickables=[];
 const previousDocument=globalThis.document,previousPath=globalThis.Path2D;
 const context=new Proxy({}, {get:()=>()=>{}});
 globalThis.document={createElement:()=>({getContext:()=>context})};
 globalThis.Path2D=class {};
 t.after(()=>{
  releaseSceneResources([scene]);
  globalThis.document=previousDocument;
  globalThis.Path2D=previousPath;
 });
 let reduced=false;
 const markers=createExpeditionMarkers({scene,pickables,height:()=>.30,getReducedMotion:()=>reduced});
 markers.setState({stamps:[],repeat:[],guide:true});
 const rim=scene.getObjectByName('wind-stamp-ready-rim');
 const plate=id=>scene.getObjectByName('wind-stamp-'+id);
 return{markers,scene,pickables,rim,plate,reduce(){reduced=true;}};
}
const garden={x:5.7,z:8.25},outside={x:5.7,z:9};

test('the one stamp rim highlights only an available plate at the current entrance',t=>{
 const {markers,scene,pickables,rim,plate}=setup(t);
 assert.equal(scene.children.length,STAMPS.length+1);
 assert.equal(pickables.length,STAMPS.length);
 assert(!pickables.includes(rim));
 assert.equal(rim.visible,false);

 markers.setReadyStamp('garden',outside);
 assert.equal(rim.visible,false);
 assert.equal(plate('garden').material.opacity,.84);

 markers.setReadyStamp('work',garden);
 assert.equal(rim.visible,false);
 markers.setReadyStamp('garden',garden);
 assert.equal(rim.visible,true);
 assert.equal(plate('garden').material.opacity,.98);
 assert.equal(plate('work').material.opacity,.84);
 assert.equal(rim.position.x,plate('garden').position.x);
 assert.equal(rim.position.z,plate('garden').position.z);
 assert(rim.position.y>plate('garden').position.y);

 // Any other contextual action supplies no stamp id.
 markers.setReadyStamp(null,garden);
 assert.equal(rim.visible,false);
 assert.equal(plate('garden').material.opacity,.84);
});

test('gating, claiming or moving away clears a ready stamp and it stays static with reduced motion',t=>{
 const {markers,rim,plate,reduce}=setup(t);
 markers.setReadyStamp('garden',garden);
 markers.update(1,true);
 reduce();
 const position=rim.position.toArray();
 for(const elapsed of [0,1,9]){
  markers.update(elapsed,true);
  assert.equal(rim.visible,true);
  assert.equal(plate('garden').material.opacity,.98);
  assert.equal(plate('work').material.opacity,.84);
  assert.deepEqual(rim.position.toArray(),position);
 }
 markers.setReadyStamp('garden',outside);
 assert.equal(rim.visible,false);
 markers.setReadyStamp('garden',garden);
 markers.update(5,false);
 assert.equal(rim.visible,false);
 assert.equal(plate('garden').visible,false);
 markers.update(6,true);
 assert.equal(rim.visible,false);
 assert.equal(plate('garden').visible,true);

 markers.setReadyStamp('garden',garden);
 markers.collect('garden');
 assert.equal(rim.visible,false);
 assert.equal(plate('garden').visible,false);
 markers.setState({stamps:['garden'],repeat:['garden'],guide:true});
 assert.equal(rim.visible,false);
 markers.setReadyStamp('garden',garden);
 assert.equal(rim.visible,true);
 assert.equal(plate('garden').visible,true);
});
