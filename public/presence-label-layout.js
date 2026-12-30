import * as THREE from './vendor/three.module.js';
const point=new THREE.Vector3(),parentSize=new THREE.Vector3(),defaultSize=Object.freeze({width:176,height:44});
const verticalSlots=[0,-52,-104];
// Constant CSS-pixel sizing keeps the same names readable in overview and close
// views. Texture resolution and the scene render scale stay independent.
export function layoutPresenceLabel(label,camera,width,height,occluders=[],size=defaultSize){
 label.getWorldPosition(point).applyMatrix4(camera.matrixWorldInverse);
 const depth=camera.isPerspectiveCamera?-point.z:1;
 if(depth<=.1||width<=0||height<=0){label.visible=false;return 0;}
 const pixelsPerUnitX=width*.5*Math.abs(camera.projectionMatrix.elements[0])/depth,pixelsPerUnitY=height*.5*Math.abs(camera.projectionMatrix.elements[5])/depth;
 const parentScale=label.parent?.getWorldScale(parentSize)??parentSize.set(1,1,1);
 if(Math.abs(parentScale.x)<1e-8||Math.abs(parentScale.y)<1e-8){label.visible=false;return 0;}
 label.scale.set(size.width/pixelsPerUnitX/Math.abs(parentScale.x),size.height/pixelsPerUnitY/Math.abs(parentScale.y),1);
 label.getWorldPosition(point).project(camera);
 const pixelWidth=size.width,pixelHeight=size.height,x=(point.x*.5+.5)*width,y=(-point.y*.5+.5)*height,left=x-pixelWidth/2,right=x+pixelWidth/2;
 label.visible=false;label.center.set(.5,.5);
 if(point.z< -1||point.z>1)return 0;
 for(const offset of verticalSlots){const top=y+offset-pixelHeight/2,bottom=y+offset+pixelHeight/2;
  if(left<8||right>width-8||top<8||bottom>height-8||occluders.some(b=>left<b.right+5&&right>b.left-5&&top<b.bottom+5&&bottom>b.top-5))continue;
  label.center.y=.5+offset/pixelHeight;label.visible=true;
  const box=label.userData.screenBox??={};Object.assign(box,{left,right,top,bottom});return pixelWidth;
 }
 return 0;
}
