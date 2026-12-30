import test from'node:test';import assert from'node:assert/strict';import * as T from'../dist/vendor/three.module.js';import{createHallIslandWorld}from'../dist/hall-island-world.js';import{HALL_LAMPS}from'../dist/hall-stroll.mjs';import{releaseSceneResources}from'../dist/scene-resources.js';import{layoutPresenceLabel}from'../dist/presence-label-layout.js';
function fixture(t){const previous=globalThis.document,draws=[];globalThis.document={createElement:()=>{const canvas={},ctx=new Proxy({fillText(...args){draws.push({font:ctx.font,args});}},{get:(o,k)=>k in o?o[k]:(()=>{})});canvas.getContext=()=>ctx;return canvas;}};const scene=new T.Scene(),paving=new T.MeshBasicMaterial(),world=createHallIslandWorld({scene,pickables:[],obstacles:[],height:()=>.34,paving,getReducedMotion:()=>true,onChange:()=>{}});t.after(()=>{releaseSceneResources([scene]);globalThis.document=previous;});world.sync({status:'ready',data:{day:'2026-11-18',lanterns:[]}});return{scene,world,draws,paving};}
function box(label,camera,width,height){const center=label.getWorldPosition(new T.Vector3()).applyMatrix4(camera.matrixWorldInverse),scale=label.getWorldScale(new T.Vector3());return[[-.5,-.5],[.5,.5]].map(([x,y])=>{const p=center.clone().add(new T.Vector3((x-label.center.x+.5)*scale.x,(y-label.center.y+.5)*scale.y,0)).applyMatrix4(camera.projectionMatrix);return{x:(p.x+1)*width/2,y:(1-p.y)*height/2};});}
test('actual lamp labels use their parented world anchors and readable dimensions in perspective and overview',t=>{
 const f=fixture(t),label=f.scene.getObjectByName('hall-lamp-label-1'),target=new T.Vector3(HALL_LAMPS[0].x,2.39,HALL_LAMPS[0].z),cameras=[new T.PerspectiveCamera(42,1366/900,.1,200),new T.OrthographicCamera(-28,28,18,-18,.1,200)];
 for(const c of cameras){c.position.copy(target).add(new T.Vector3(0,0,12));c.lookAt(target);c.updateMatrixWorld();f.world.frameLabels(c,1366,900,[]);assert.equal(label.visible,true);const[a,b]=box(label,c,1366,900);assert.ok(Math.abs(Math.abs(b.x-a.x)-168)<1e-6);assert.ok(Math.abs(Math.abs(b.y-a.y)-42)<1e-6);assert.ok(label.getWorldPosition(new T.Vector3()).distanceTo(target)<1e-6);}
 assert.equal(label.material.fog,false);assert.equal(label.material.toneMapped,false);assert.equal(label.material.depthTest,true);assert.ok(f.draws.every(d=>d.args.length===3&&/54px/.test(d.font)));
});
test('lamp names reserve nonoverlapping space and hide when the hall loses access',t=>{
 const f=fixture(t),c=new T.PerspectiveCamera(42,1366/900,.1,200);c.position.set(-6.4,5,18);c.lookAt(-6.4,1,10.7);c.updateMatrixWorld();const reserved=f.world.frameLabels(c,1366,900,[]);assert.ok(reserved.length>0);for(let i=0;i<reserved.length;i++)for(let j=i+1;j<reserved.length;j++){const a=reserved[i],b=reserved[j];assert.ok(a.right<=b.left||a.left>=b.right||a.bottom<=b.top||a.top>=b.bottom);}
 f.world.sync({status:'locked',data:null});assert.deepEqual(f.world.frameLabels(c,1366,900,[]),[]);assert.ok(f.world.labelDiagnostics().every(d=>!d.visible));
});
test('parent rotation and nonuniform scale do not resize or misplace a readable world tag',()=>{
 const parent=new T.Group(),label=new T.Sprite(),c=new T.PerspectiveCamera(42,1366/900,.1,200);parent.position.set(4,1,-3);parent.rotation.y=.7;parent.scale.set(2,.5,1.2);parent.add(label);label.position.set(0,2,0);const target=label.getWorldPosition(new T.Vector3());c.position.copy(target).add(new T.Vector3(0,0,10));c.lookAt(target);c.updateMatrixWorld();assert.equal(layoutPresenceLabel(label,c,1366,900,[],{width:168,height:42}),168);const[a,b]=box(label,c,1366,900);assert.ok(Math.abs(Math.abs(b.x-a.x)-168)<1e-6);assert.ok(Math.abs(Math.abs(b.y-a.y)-42)<1e-6);label.material.dispose();
});
test('a server lighting update redraws the actual lamp text once and retains its readable font',t=>{
 const f=fixture(t),label=f.scene.getObjectByName('hall-lamp-label-2'),texture=label.material.map,before=texture.version,initialDraws=f.draws.length,state={status:'ready',data:{day:'2026-11-18',lanterns:[{slot:1,nickname:'林间伙伴',mine:false}]}};f.world.sync(state);assert.ok(texture.version>before);assert.equal(f.draws.length,initialDraws+1);const draw=f.draws.at(-1);assert.equal(draw.args[0],'海风灯 2 · 已亮');assert.equal(draw.args.length,3);assert.match(draw.font,/54px/);const after=texture.version;f.world.sync(state);assert.equal(texture.version,after);assert.equal(f.draws.length,initialDraws+1);
});
test('the hall recolors existing materials and readable labels without resetting an active task or recoloring other paving',t=>{
 const f=fixture(t),plaza=f.scene.getObjectByName('hall-plaza-paving');
 const group=f.scene.getObjectByName('shared-hall-lantern-plaza');
 const lamp=group.children.find(child=>child.userData.interaction==='hall:lamp:0');
 const glass=lamp.children.find(child=>child.geometry?.type==='CapsuleGeometry').material;
 const label=f.scene.getObjectByName('hall-lamp-label-1'),version=label.material.map.version;
 const before=plaza.material.color.getHex();
 assert.equal(f.world.collect(0,{x:-3.8,z:7.2}),true);
 assert.equal(glass.color.getHex(),0xc2d9e9);
 const violet={status:'ready',data:{day:'2026-11-18',hall:{theme:'lavender'},lanterns:[]}};
 f.world.sync(violet);
 assert.equal(glass.color.getHex(),0xc9b4f0);
 assert.notEqual(plaza.material.color.getHex(),before);
 assert.equal(f.paving.color.getHex(),before);
 assert.deepEqual(f.world.snapshot().collected,[0]);
 assert.equal(label.material.map.version,version+1);
 f.world.sync(violet);
 assert.equal(label.material.map.version,version+1);
 f.world.sync({...violet,data:{...violet.data,hall:{theme:'ocean'}}});
 assert.equal(plaza.material.color.getHex(),before);
 assert.deepEqual(f.world.snapshot().collected,[0]);
});
test('only server-confirmed lanterns cast ground light, with the active hall hue',t=>{
 const f=fixture(t),plaza=f.scene.getObjectByName('hall-plaza-paving');
 const shader={uniforms:{},vertexShader:T.ShaderLib.standard.vertexShader,fragmentShader:T.ShaderLib.standard.fragmentShader};
 const roadShader={...shader,uniforms:{}};
 plaza.material.onBeforeCompile(shader);
 f.paving.onBeforeCompile(roadShader);
 const {hallLampActive,hallLampColor,hallLampCenters}=shader.uniforms;
 assert.equal(hallLampActive.value,roadShader.uniforms.hallLampActive.value);
 assert.match(shader.fragmentShader,/totalEmissiveRadiance\+=diffuseColor\.rgb\*hallLampColor/);
 for(let i=0;i<HALL_LAMPS.length;i++){
  const {x,z}=HALL_LAMPS[i],center=hallLampCenters.value[i];
  assert.ok(center.distanceTo(new T.Vector3(x,1.4,z))<1e-6);
 }
 assert.deepEqual(hallLampActive.value.toArray(),[0,0,0]);
 const active={status:'ready',data:{day:'2026-11-18',hall:{theme:'lavender'},lanterns:[{slot:1,nickname:'岛主',mine:false}]}};
 f.world.sync(active);
 assert.deepEqual(hallLampActive.value.toArray(),[0,1,0]);
 assert.equal(hallLampColor.value.getHex(),0xb794ee);
 f.world.sync({status:'offline',data:active.data});
 assert.deepEqual(hallLampActive.value.toArray(),[0,1,0]);
 f.world.sync({status:'locked',data:null});
 assert.deepEqual(hallLampActive.value.toArray(),[0,0,0]);
});
