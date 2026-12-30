import {BoxGeometry,Vector3} from './vendor/three.module.js';

const SEGMENTS=7;
const WEATHERED_EDGE=.15;
const PROFILES=[
  {name:'slab',uvOffset:[.03,.21],planes:[
    [.22,1,-.12,.61],[.14,-1,.11,.71],[.92,.22,.37,.79],[-.73,.13,-.63,.83],
  ]},
  {name:'crest',uvOffset:[.41,.04],planes:[
    [-.48,.81,.29,.74],[.55,.68,-.48,.82],[.84,.30,.15,.77],[-.1,-1,-.13,.80],
  ]},
  {name:'shoulders',uvOffset:[.66,.45],planes:[
    [.56,.85,.17,.66],[-.52,.88,.13,.70],[.32,.40,1,.76],[.15,-1,-.22,.76],
  ]},
].map(({name,uvOffset,planes})=>({
  name,uvOffset,planes:planes.map(([x,y,z,depth])=>({axis:new Vector3(x,y,z).normalize(),depth})),
}));

function roundBoundary(radius,cut){
  const blend=Math.max(0,WEATHERED_EDGE-Math.abs(radius-cut))/WEATHERED_EDGE;
  return Math.min(radius,cut)-blend*blend*WEATHERED_EDGE*.25;
}

function smoothProjectionEdges(geometry){
  const {position,normal}=geometry.attributes,byPoint=new Map(),sample=new Vector3();
  for(let i=0;i<position.count;i++){
    // Adjacent UV charts have duplicated vertices at identical positions.
    const key=[position.getX(i),position.getY(i),position.getZ(i)].join(',');
    const point=byPoint.get(key)??{members:[],average:new Vector3()};
    point.members.push(i);
    point.average.add(sample.fromBufferAttribute(normal,i));
    byPoint.set(key,point);
  }
  for(const {members,average} of byPoint.values()){
    if(members.length<2)continue;
    average.normalize();
    for(const i of members)normal.setXYZ(i,average.x,average.y,average.z);
  }
}

export function createCoastalRockProfiles(){
  return PROFILES.map(({name,planes,uvOffset:[uOffset,vOffset]},variant)=>{
    // Project each cube face independently so the stone texture has no poles.
    const geometry=new BoxGeometry(2,2,2,SEGMENTS,SEGMENTS,SEGMENTS);
    const {position,normal,uv}=geometry.attributes;
    const direction=new Vector3(),point=new Vector3();
    for(let i=0;i<position.count;i++){
      direction.fromBufferAttribute(position,i).normalize();
      const {x,y,z}=direction;
      let radius=.975+.04*Math.sin(4.1*x+2.6*y+variant)*Math.cos(3.4*z-y)+.02*Math.sin(8.2*z+3.1*x-variant);
      for(const {axis,depth} of planes){
        const facing=axis.dot(direction);
        if(facing>0)radius=roundBoundary(radius,depth/facing);
      }
      point.copy(direction).multiplyScalar(radius);
      position.setXYZ(i,point.x,point.y,point.z);
      const nx=normal.getX(i),ny=normal.getY(i),nz=normal.getZ(i);
      const u=nx?-nx*point.z:ny?point.x:nz*point.x;
      const v=ny?-ny*point.z:point.y;
      uv.setXY(i,uOffset+(u+1)*.5,vOffset+(v+1)*.5);
    }
    geometry.clearGroups();
    geometry.computeVertexNormals();
    smoothProjectionEdges(geometry);
    return {name,geometry};
  });
}
