import {shoeContactSamples} from './shoe-outline.mjs?v=assets-v4312';
// The ankle is 0.18 above this plane. Sample the visible sole's outline,
// including its asymmetric heel, rather than an approximate width profile.
const MAX_SLOPE=Math.tan(Math.PI/6);
const LEVEL_SWING_LIFT=.055;

export function sampleFooting(x,z,yaw,height,lift=0,grade){
 const sx=Math.sin(yaw),cz=Math.cos(yaw),at=(r,f)=>height(x+cz*r+sx*f,z-sx*r+cz*f);
 let along=grade?grade.x*sx+grade.z*cz:(at(0,.24)-at(0,-.09))/.33;
 let across=grade?grade.x*cz-grade.z*sx:(at(.065,.07)-at(-.065,.07))/.13;
 const slope=Math.hypot(along,across);if(slope>MAX_SLOPE){along*=MAX_SLOPE/slope;across*=MAX_SLOPE/slope;}
 // A raised shoe levels out in the air and aligns with the ground near
 // contact. Measure clearance for the resulting sole angle below.
 if(!grade&&lift>0){
  const clearance=Math.min(1,lift/LEVEL_SWING_LIFT);
  const weight=1-clearance*clearance*(3-2*clearance);
  along*=weight;
  across*=weight;
 }
 const dx=cz*across+sx*along,dz=-sx*across+cz*along,norm=Math.hypot(dx,1,dz),normal={x:-dx/norm,y:1/norm,z:-dz/norm};
 // Preserve the forward heading in the horizontal projection, with its slope.
 const fl=Math.hypot(1,along),forward={x:sx/fl,y:along/fl,z:cz/fl};
 const rx=normal.y*forward.z-normal.z*forward.y,ry=normal.z*forward.x-normal.x*forward.z,rz=normal.x*forward.y-normal.y*forward.x,rl=Math.hypot(rx,ry,rz),right={x:rx/rl,y:ry/rl,z:rz/rl};
 let ground=height(x,z);
 for(const [r,h,f] of shoeContactSamples()){
  const px=right.x*r+forward.x*f+normal.x*h,pz=right.z*r+forward.z*f+normal.z*h;
  const py=right.y*r+forward.y*f+normal.y*(h-.003);
  ground=Math.max(ground,height(x+px,z+pz)-py);
 }
 return{normal,right,forward,ground,x:x+normal.x*.18,y:ground+normal.y*.18,z:z+normal.z*.18};
}
