import {createGardenPond} from './garden-pond.js';
import {POND_OBSTACLE} from './pond-site.mjs';
import {COAST_ROADSIDE_LAMPS} from './architecture-spec.mjs?v=assets-v4312';
export function addOutskirts({scene,material,C,tree,shrub,lamp,bench,obstacles,height,waterReflection}){
  bench(18.2,2.8,Math.PI/2);tree(22.8,3.9,1.05,C.white);
  for(const [x,z] of COAST_ROADSIDE_LAMPS)lamp(x,z);
  for(const [x,z,s]of[[-22,4.5,1.3],[-23,1,1.1],[-21,-3,1.25],[-16,5.9,1.1],[-18,-4.2,1.0],[-22,7,1.05]])tree(x,z,s,C.light);
  bench(-16.2,.9,1.5);lamp(-15.3,3);bench(-3.9,-13.1,-.4);lamp(3.5,-11.8);
  // Keep the stone texture and give this bank its own cool grey tint.
  const pondStone=material(0x8d9084).clone();
  pondStone.color.setHex(0xa4b3c3);
  const pond=createGardenPond({height,stone:pondStone,reflection:waterReflection});
  scene.add(pond.group);
  obstacles.push(POND_OBSTACLE);
  bench(2.6,13.8,.4);tree(11.8,11.8,1.3,C.white);tree(12.8,9.4,1.15,C.light);
  for(let i=0;i<23;i++){const a=i/23*Math.PI*2,x=Math.cos(a)*24.7,z=Math.sin(a)*18.7;if(Math.abs(x)<4&&z<-15)continue;tree(x,z,.8+(i%4)*.13,i%3===0?C.white:C.light);if(i%2===0)shrub(x*.92,z*.93,.8,C.leaf);}
  for(const [x,z]of[[15,7],[-12,12],[-9,-13],[10,-12]])lamp(x,z);
  return {update:pond.update};
}
