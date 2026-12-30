import test from 'node:test';import assert from 'node:assert/strict';
import * as T from '../dist/vendor/three.module.js';import{prepareSceneShaders}from'../dist/shader-preparation.js';import{releaseSceneResources}from'../dist/scene-resources.js';

function fixture(t){
 const scene=new T.Scene(),light=new T.DirectionalLight(),material=new T.MeshStandardMaterial(),geometry=new T.BoxGeometry();scene.add(light);const objects=[];
 for(let i=0;i<97;i++){const object=i%3===0?new T.Points(geometry,material):i%3===1?new T.Line(geometry,material):new T.Mesh(geometry,material);scene.add(object);objects.push(object);}t.after(()=>releaseSceneResources([scene]));
 let lightScans=0;const seen=[],programs=new Map(),gl={LINK_STATUS:8,isContextLost:()=>false,flush(){},getExtension:()=>({COMPLETION_STATUS_KHR:7}),getProgramParameter:()=>true};
 const renderer={shadowMap:{enabled:true},info:{programs:[]},getContext:()=>gl,compile(root,camera,target){assert.equal(target,scene);lightScans++;target.traverseVisible(()=>{});root.traverse(object=>{if(!object.isMesh&&!object.isLine&&!object.isPoints)return;seen.push([object,this.shadowMap.enabled]);const key=object.type+this.shadowMap.enabled;if(!programs.has(key))programs.set(key,{program:{},getUniforms(){},getAttributes(){}});this.info.programs=[...programs.values()];});}};
 return{scene,objects,seen,renderer,scans:()=>lightScans};
}

test('parallel preparation warms every object and profile while bounding full-scene light scans',async t=>{
 const f=fixture(t),result=await prepareSceneShaders({renderer:f.renderer,scene:f.scene,camera:new T.PerspectiveCamera(),includeUnshadowed:true});
 for(const object of f.objects){assert.equal(object.parent,f.scene);for(const shadow of[true,false])assert.equal(f.seen.filter(([o,s])=>o===object&&s===shadow).length,1);}
 assert.equal(result.programs,6);assert.ok(f.scans()<=8,'97objects in each profile must not trigger194full-scene traversals');assert.equal(f.renderer.shadowMap.enabled,true);
});

test('cancellation during a parallel batch stops later objects before program polling',async t=>{
 const f=fixture(t),controller=new AbortController();let visits=0,reads=0;
 f.renderer.getContext().getProgramParameter=()=>{reads++;return true;};f.renderer.compile=root=>root.traverse(o=>{if(o.isMesh||o.isPoints||o.isLine){visits++;controller.abort();}});
 await assert.rejects(prepareSceneShaders({renderer:f.renderer,scene:f.scene,camera:new T.PerspectiveCamera(),signal:controller.signal}),{name:'AbortError'});assert.equal(visits,1);assert.equal(reads,0);assert.ok(f.objects.every(o=>o.parent===f.scene));
});
