import test from 'node:test';import assert from 'node:assert/strict';
import * as THREE from '../dist/vendor/three.module.js';
import {createEnvironmentMap} from '../dist/environment-map.js';
function fixture({failureAt=null,cleanupFailure=false}={}){
 const old=new THREE.WebGLRenderTarget(4,4),output=new THREE.WebGLRenderTarget(8,8),ping=new THREE.WebGLRenderTarget(8,8),counts={output:0,ping:0,generator:0,old:0};for(const [key,value]of Object.entries({output,ping,old}))value.addEventListener('dispose',()=>counts[key]++);
 let active=old,face=2,level=1;const error=new Error('generation failed'),renderer={xr:{enabled:true},getRenderTarget:()=>active,getActiveCubeFace:()=>face,getActiveMipmapLevel:()=>level,setRenderTarget(value,f=0,l=0){active=value;face=f;level=l;if(value===output&&failureAt==='attach')throw error;}};
 class Generator{constructor(r){this.renderer=r;}fromEquirectangular(){renderer.xr.enabled=false;renderer.setRenderTarget(output);renderer.setRenderTarget(ping);if(failureAt==='blur')throw error;renderer.setRenderTarget(old,2,1);renderer.xr.enabled=true;return output;}dispose(){counts.generator++;ping.dispose();if(cleanupFailure)throw new Error('generator cleanup failed');}}
 return{renderer,Generator,output,ping,old,counts,error,get active(){return active},get face(){return face},get level(){return level}};
}
test('successful environment generation keeps only the returned target alive',()=>{
 const f=fixture(),original=f.renderer.setRenderTarget;assert.equal(createEnvironmentMap(f.renderer,{},f),f.output);assert.equal(f.renderer.setRenderTarget,original);assert.deepEqual(f.counts,{output:0,ping:1,generator:1,old:0});f.output.dispose();assert.equal(f.counts.output,1);
});
test('a failure after output allocation releases it and internal targets, restoring renderer state',()=>{
 const f=fixture({failureAt:'blur'}),original=f.renderer.setRenderTarget;assert.throws(()=>createEnvironmentMap(f.renderer,{},f),e=>e===f.error);assert.deepEqual(f.counts,{output:1,ping:1,generator:1,old:0});assert.equal(f.renderer.setRenderTarget,original);assert.equal(f.active,f.old);assert.equal(f.face,2);assert.equal(f.level,1);assert.equal(f.renderer.xr.enabled,true);
});
test('generator cleanup failure releases the output rather than transferring a partial result',()=>{
 const f=fixture({cleanupFailure:true});assert.throws(()=>createEnvironmentMap(f.renderer,{},f),/generator cleanup/);assert.deepEqual(f.counts,{output:1,ping:1,generator:1,old:0});assert.equal(f.active,f.old);
});
test('constructor failure still restores the renderer method and preserves the original target',()=>{
 const f=fixture(),original=f.renderer.setRenderTarget,error=new Error('constructor');class Generator{constructor(){throw error;}}
 assert.throws(()=>createEnvironmentMap(f.renderer,{},{Generator}),e=>e===error);assert.equal(f.renderer.setRenderTarget,original);assert.equal(f.active,f.old);assert.equal(f.counts.old,0);
});
test('an attachment exception before target return still releases the observed output',()=>{
 const f=fixture({failureAt:'attach'});assert.throws(()=>createEnvironmentMap(f.renderer,{},f),e=>e===f.error);assert.deepEqual(f.counts,{output:1,ping:1,generator:1,old:0});assert.equal(f.active,f.old);
});
