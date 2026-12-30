import test from'node:test';import assert from'node:assert/strict';import * as T from'../dist/vendor/three.module.js';import{createRemotePlayers}from'../dist/remote-players.js';import{releaseSceneResources}from'../dist/scene-resources.js';
function fixture(t){
 const previous=globalThis.document,draws=[];globalThis.document={createElement:()=>{const canvas={width:0,height:0},ctx=new Proxy({measureText:text=>({width:[...text].length*46}),createLinearGradient:()=>({addColorStop(){}}),createRadialGradient:()=>({addColorStop(){}}),fillText(...args){if(canvas.height===128)draws.push({font:ctx.font,args});}},{get:(o,k)=>k in o?o[k]:(()=>{})});canvas.getContext=()=>ctx;return canvas;}};
 const scene=new T.Scene(),remote=createRemotePlayers({scene,height:()=>0,getReducedMotion:()=>false,now:()=>1000}),camera=new T.PerspectiveCamera(42,1366/900,.1,100);camera.position.set(0,3.45,5);camera.lookAt(0,3.45,-5);camera.updateMatrixWorld();
 t.after(()=>{remote.dispose();releaseSceneResources([scene]);globalThis.document=previous;});return{scene,remote,camera,draws};
}
const player=(id,z,nickname=id)=>({id,nickname,x:0,z,heading:0,seatBlend:0,instance:1,updatedAt:1000,expiresAt:20000,waveAt:null});
test('actual remote sprites prefer the nearer name and avoid both landmark buttons and other names',t=>{
 const f=fixture(t);f.remote.sync({status:'connected',serverTime:1000,players:[player('far',-8),player('near',-5)]});f.remote.update(1/60,0,false);f.remote.frameLabels(f.camera,1366,900,[]);let names=f.remote.diagnostics();assert.ok(names.every(p=>p.labelWidth===176));const near=f.scene.getObjectByName('remote-player-near').children.find(o=>o.isSprite),far=f.scene.getObjectByName('remote-player-far').children.find(o=>o.isSprite);assert.equal(near.center.y,.5);assert.ok(far.userData.screenBox.bottom<near.userData.screenBox.top-5);
 f.remote.frameLabels(f.camera,1366,900,[],[{left:600,right:766,top:280,bottom:480}]);assert.ok(f.remote.diagnostics().every(p=>p.labelWidth===0));f.remote.frameLabels(f.camera,1366,900,[]);assert.equal(f.remote.diagnostics().find(p=>p.id==='near').labelWidth,176);
 f.remote.sync({status:'connected',serverTime:1001,players:[]});f.remote.update(1/60,0,false);assert.deepEqual(f.remote.diagnostics(),[]);
});
test('actual nickname textures keep a46px font and draw ellipsis without Canvas text squeezing',t=>{
 const f=fixture(t),full='海风与星光中的一位漫游小岛伙伴';f.remote.sync({status:'connected',serverTime:1000,players:[player('long',-5,full)]});f.remote.update(1/60,0,false);const draw=f.draws.at(-1);assert.match(draw.font,/46px/);assert.equal(draw.args.length,3);assert.ok(draw.args[0].endsWith('…'));assert.ok([...draw.args[0]].length*46<=432);assert.equal(f.remote.diagnostics()[0].nickname,full);const label=f.scene.getObjectByName('remote-player-long').children.find(o=>o.isSprite);assert.equal(label.material.fog,false);assert.equal(label.material.toneMapped,false);assert.equal(label.material.depthTest,true);
});
