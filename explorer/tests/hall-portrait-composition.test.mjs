import test from'node:test';import assert from'node:assert/strict';import * as T from'../dist/vendor/three.module.js';import{createCameraRig}from'../dist/camera-rig.js';import{createCentralFountain}from'../dist/central-fountain.js';import{walkSurfaceHeight}from'../dist/island-circulation.js';import{releaseSceneResources}from'../dist/scene-resources.js';
test('portrait composition clears the foreground orb inside the panel-free viewport while keeping the subject centered',t=>{
 const material=new T.MeshStandardMaterial(),fountain=createCentralFountain({white:material,stone:material,blue:material,water:material});fountain.group.updateMatrixWorld(true);t.after(()=>releaseSceneResources([fountain.group]));const player={x:-3.28,z:4.898,heading:2.7376,y:walkSurfaceHeight(-3.28,4.898)-.28};
 for(const width of[1024,1366,1840]){
  const right=360,rig=createCameraRig({camera:new T.OrthographicCamera(),initial:player,cameraBlockers:[fountain.group],getViewportInsets:()=>({right})});rig.resize(width,900);rig.setMode('portrait');const camera=rig.getCamera(),target=new T.Vector3(player.x,1.65+player.y,player.z).project(camera);
  assert.ok(Math.abs((target.x+1)*width/2-(width-right)/2)<1e-7,'subject stays beside the panel at '+width);
  const bounds=new T.Box2(),p=new T.Vector3(),positions=fountain.orb.geometry.attributes.position;for(let i=0;i<positions.count;i++){p.fromBufferAttribute(positions,i).applyMatrix4(fountain.orb.matrixWorld).project(camera);bounds.expandByPoint(new T.Vector2(p.x,p.y));}
  const freeRight=2*(width-right)/width-1,area=Math.max(0,Math.min(freeRight,bounds.max.x)-Math.max(-1,bounds.min.x))*Math.max(0,Math.min(1,bounds.max.y)-Math.max(-1,bounds.min.y))/(4*(width-right)/width);
  assert.ok(area<.03,'orb must not dominate the visible area at '+width+': '+area);
 }
});
