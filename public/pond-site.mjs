export const GARDEN_POND=Object.freeze({x:7,z:11.57,radiusX:3.55,radiusZ:1.60,waterY:.25});
export const POND_OBSTACLE=Object.freeze({x:7,z:12,w:7.6,d:4.4});

export const POND_TERRAIN_DETAIL=Object.freeze({
 minX:GARDEN_POND.x-GARDEN_POND.radiusX*1.10,
 maxX:GARDEN_POND.x+GARDEN_POND.radiusX*1.10,
 minZ:GARDEN_POND.z-GARDEN_POND.radiusZ*1.10,
 maxZ:GARDEN_POND.z+GARDEN_POND.radiusZ*1.10,
 divisions:5,
});

const shoreRadius=angle=>1+.035*Math.sin(3*angle)+.022*Math.cos(5*angle);

export function pondBankPoint(angle,ratio){
 const {x,z,radiusX,radiusZ}=GARDEN_POND,r=shoreRadius(angle)*ratio;
 return {x:x+Math.cos(angle)*radiusX*r,z:z+Math.sin(angle)*radiusZ*r};
}

export function pondDepthAt(x,z){
 const xRatio=(x-GARDEN_POND.x)/GARDEN_POND.radiusX,zRatio=(z-GARDEN_POND.z)/GARDEN_POND.radiusZ;
 const radius=Math.hypot(xRatio,zRatio);
 if(radius>=1.06)return 0;
 const edge=shoreRadius(Math.atan2(zRatio,xRatio));
 const shore=Math.max(0,Math.min(1,(radius/edge-.62)/.38));
 return .24*(1-shore*shore*(3-2*shore));
}

// Share the silt variation between the submerged bed and its damp margin.
export const POND_SILT_GLSL=/* glsl */`
 float pondSilt(vec2 p){
  float patches=sin(p.x*6.4+1.4*sin(p.y*4.1))*sin(p.y*7.2-p.x*3.8);
  float grains=sin(p.y*29.5-p.x*23.1+2.2*patches)*sin(p.x*31.3+p.y*12.7);
  return .5+.32*patches+.18*grains;
 }
`;
