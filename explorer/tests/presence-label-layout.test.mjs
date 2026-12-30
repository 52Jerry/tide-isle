import test from 'node:test';import assert from 'node:assert/strict';import * as T from '../dist/vendor/three.module.js';
import {layoutPresenceLabel} from '../dist/presence-label-layout.js';
function corners(label,camera,width,height){const center=label.position.clone().applyMatrix4(camera.matrixWorldInverse);return[[-.5,-.5],[.5,.5]].map(([x,y])=>{const p=center.clone().add(new T.Vector3((x-label.center.x+.5)*label.scale.x,(y-label.center.y+.5)*label.scale.y,0)).applyMatrix4(camera.projectionMatrix);return{x:(p.x+1)*width/2,y:(1-p.y)*height/2};});}
test('actual sprite corners retain readable176 by44pixel dimensions across desktop sizes, zooms and distances',()=>{
 for(const[width,height]of[[1024,768],[1366,900],[1840,1000]])for(const fov of[30,42,70])for(const distance of[.2,1,3,12,80]){
  const camera=new T.PerspectiveCamera(fov,width/height,.05,200),label=new T.Sprite();label.position.set(0,0,-distance);camera.updateMatrixWorld();assert.ok(layoutPresenceLabel(label,camera,width,height)>0);
  const[a,b]=corners(label,camera,width,height);assert.ok(Math.abs(Math.abs(b.x-a.x)-176)<1e-7);assert.ok(Math.abs(Math.abs(b.y-a.y)-44)<1e-7);
  camera.setViewOffset(width,height,-140,0,width,height);camera.updateMatrixWorld();layoutPresenceLabel(label,camera,width,height);const[c,d]=corners(label,camera,width,height);assert.ok(Math.abs(Math.abs(d.x-c.x)-176)<1e-7);
 }
});
test('orthographic names respect both screen axes with nonuniform spans and zoom',()=>{
 for(const span of[3,8,20])for(const zoom of[.5,1,3]){const camera=new T.OrthographicCamera(-span,span,2,-2,.05,100);camera.zoom=zoom;camera.updateProjectionMatrix();camera.updateMatrixWorld();const label=new T.Sprite();label.position.set(0,0,-5);assert.ok(layoutPresenceLabel(label,camera,1366,900)>0);const[a,b]=corners(label,camera,1366,900);assert.ok(Math.abs(Math.abs(b.x-a.x)-176)<1e-7);assert.ok(Math.abs(Math.abs(b.y-a.y)-44)<1e-7);}
});
test('names hide behind the camera, viewport edges and actual HUD rectangles, then reappear when clear',()=>{
 const camera=new T.PerspectiveCamera(42,1366/900,.1,100),label=new T.Sprite();camera.updateMatrixWorld();label.position.set(0,0,-4);
 assert.ok(layoutPresenceLabel(label,camera,1366,900)>0);assert.equal(layoutPresenceLabel(label,camera,1366,900,[{left:600,right:766,top:280,bottom:480}]),0);assert.equal(label.visible,false);assert.ok(layoutPresenceLabel(label,camera,1366,900)>0);assert.equal(label.visible,true);
 for(const point of[[0,0,1],[30,0,-4],[0,30,-4],[0,0,-120]]){label.position.set(...point);assert.equal(layoutPresenceLabel(label,camera,1366,900),0);assert.equal(label.visible,false);}
 label.position.set(0,0,-4);assert.ok(layoutPresenceLabel(label,camera,1366,900)>0);
});
test('a name finds an upper gap while projected sprite corners match its actual offset screen bounds',()=>{
 const camera=new T.PerspectiveCamera(42,1366/900,.1,100),label=new T.Sprite();camera.updateMatrixWorld();label.position.set(0,0,-4);const obstacle={left:600,right:766,top:430,bottom:475};assert.equal(layoutPresenceLabel(label,camera,1366,900,[obstacle]),176);assert.ok(label.center.y<.5);const[a,b]=corners(label,camera,1366,900),box=label.userData.screenBox;assert.ok(Math.abs(a.x-box.left)<1e-7);assert.ok(Math.abs(b.x-box.right)<1e-7);assert.ok(Math.abs(a.y-box.bottom)<1e-7);assert.ok(Math.abs(b.y-box.top)<1e-7);assert.ok(box.bottom<obstacle.top-5);layoutPresenceLabel(label,camera,1366,900,[]);assert.equal(label.center.y,.5);
});
