import * as THREE from './vendor/three.module.js';
import {batchStaticChildren} from './static-mesh-batch.js';
import {shorePoint,SEA_LEVEL,WATERLINE_STATION} from './shore-profile.mjs';

// Longitudinal stations: x, half-beam, sheer at the gunwale, and keel.
const HULL_SECTIONS=[
  [-1.25,.235,.25,-.14],[-1.14,.31,.243,-.24],[-.92,.38,.234,-.34],
  [-.59,.43,.226,-.40],[-.22,.44,.23,-.427],[.18,.413,.242,-.397],
  [.55,.35,.264,-.31],[.85,.26,.29,-.20],[1.08,.159,.326,-.086],
  [1.24,.069,.366,.065],[1.32,.016,.402,.167],
];
const HULL_ARC=[-1,-.965,-.942,-.80,-.60,-.40,-.20,0,.20,.40,.60,.80,.942,.965,1];
const MAST_X=.19;
const SAIL_FOOT=.49;
const SAIL_HEAD=2.38;

function surface(positions,indices,{colors,uvs}={}){
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  if(colors)geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  if(uvs)geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function hullGeometry(){
  const positions=[],colors=[],indices=[];
  const keelColor=new THREE.Color(0x23384e),hullColor=new THREE.Color(0x42698b),stripeColor=new THREE.Color(0xc4d9e5);
  const stride=HULL_ARC.length;
  for(const [x,beam,sheer,keel] of HULL_SECTIONS){
    for(const cross of HULL_ARC){
      const theta=cross*Math.PI/2;
      positions.push(x,sheer-(sheer-keel)*Math.cos(theta),beam*Math.sin(theta));
      const tint=Math.abs(cross)>=.965?stripeColor:keelColor.clone().lerp(hullColor,Math.min(1,Math.abs(cross)*2.6));
      colors.push(tint.r,tint.g,tint.b);
    }
  }
  for(let station=0;station<HULL_SECTIONS.length-1;station++){
    for(let side=0;side<stride-1;side++){
      const here=station*stride+side,next=here+stride;
      indices.push(here,next,here+1,here+1,next,next+1);
    }
  }
  for(const station of [0,HULL_SECTIONS.length-1]){
    const start=positions.length/3,offset=station*stride*3;
    positions.push(...positions.slice(offset,offset+stride*3));
    colors.push(...colors.slice(offset,offset+stride*3));
    const [x,,sheer,keel]=HULL_SECTIONS[station],center=start+stride;
    positions.push(x,(sheer+keel)/2,0);
    colors.push(hullColor.r,hullColor.g,hullColor.b);
    for(let side=0;side<stride;side++){
      const a=start+side,b=start+(side+1)%stride;
      indices.push(center,...(station===0?[a,b]:[b,a]));
    }
  }
  return surface(positions,indices,{colors});
}

function deckGeometry(){
  const positions=[],uvs=[],indices=[];
  for(const [x,beam,sheer] of HULL_SECTIONS){
    for(const side of [-1,1]){
      const z=beam*side;
      positions.push(x,sheer,z);
      uvs.push(x*.82,z*.9);
    }
  }
  for(let station=0;station<HULL_SECTIONS.length-1;station++){
    const here=station*2;
    indices.push(here,here+1,here+2,here+1,here+3,here+2);
  }
  return surface(positions,indices,{uvs});
}

function sailPoint(height,across){
  const chord=1.19*Math.pow(1-height,.92)+.072*Math.sin(Math.PI*height);
  const belly=.156*Math.sin(Math.PI*across)*Math.pow(1-height,.72);
  return new THREE.Vector3(
    MAST_X-.02-across*chord,
    THREE.MathUtils.lerp(SAIL_FOOT,SAIL_HEAD,height)-across*.062*(1-height),
    .012*(1-across)+belly
  );
}

function sailGeometry(){
  // Nearby rows pick out two narrow stitched panels in the cloth itself.
  const rows=[0,.12,.23,.345,.356,.367,.51,.661,.672,.683,.82,.92,.976];
  const columns=[0,.025,.125,.25,.375,.5,.625,.75,.875,.975,1];
  const positions=[],colors=[],indices=[];
  const cloth=new THREE.Color(0xdce8ef),seamColor=new THREE.Color(0x9cb6c8);
  for(const height of rows){
    for(const across of columns){
      positions.push(...sailPoint(height,across).toArray());
      const seam=height===.356||height===.672||across===0||across===1;
      const tint=cloth.clone().lerp(seamColor,seam?.42:.05*across);
      colors.push(tint.r,tint.g,tint.b);
    }
  }
  const stride=columns.length;
  for(let row=0;row<rows.length-1;row++){
    for(let column=0;column<stride-1;column++){
      const here=row*stride+column,next=here+stride;
      indices.push(here,next,here+1,here+1,next,next+1);
    }
  }
  const head=positions.length/3;
  positions.push(...sailPoint(1,0).toArray());
  colors.push(cloth.r,cloth.g,cloth.b);
  for(let column=0;column<stride-1;column++){
    const here=head-stride+column;
    indices.push(here,head,here+1);
  }
  return surface(positions,indices,{colors});
}

const UP=new THREE.Vector3(0,1,0);
const ROPE_AXIS=new THREE.Vector3(0,0,1);

function rod(material,start,end,radius){
  const direction=new THREE.Vector3().subVectors(end,start);
  const mesh=new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,direction.length(),8),material);
  mesh.quaternion.setFromUnitVectors(UP,direction.normalize());
  mesh.position.copy(start).lerp(end,.5);
  return mesh;
}

export function createCoastalSailboat({dock,deckMaterial,metalMaterial}){
  const group=new THREE.Group();
  group.name='moored-coastal-sailboat';
  const boat=new THREE.Group();
  boat.name='floating-sailboat';
  const berth=shorePoint(-1.496,WATERLINE_STATION+.07);
  boat.position.set(berth.x,SEA_LEVEL,berth.z);
  boat.rotation.y=.3;
  group.add(boat);

  const hull=new THREE.Mesh(hullGeometry(),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.68,metalness:.06}));
  hull.name='sailboat-hull';
  hull.castShadow=hull.receiveShadow=true;
  const deck=new THREE.Mesh(deckGeometry(),deckMaterial);
  deck.name='sailboat-timber-deck';
  deck.receiveShadow=true;
  const sail=new THREE.Mesh(sailGeometry(),new THREE.MeshStandardMaterial({vertexColors:true,roughness:.93,side:THREE.DoubleSide}));
  sail.name='sailboat-curved-sail';
  sail.castShadow=sail.receiveShadow=true;
  boat.add(hull,deck,sail);

  const attachment=new THREE.Vector3(-1.12,.32,-.14);
  const rig=new THREE.Group();
  rig.name='sailboat-spars';
  const boomEnd=sailPoint(0,1);
  const spars=[
    rod(metalMaterial,new THREE.Vector3(MAST_X,.23,0),new THREE.Vector3(MAST_X,2.47,0),.027),
    rod(metalMaterial,new THREE.Vector3(MAST_X,SAIL_FOOT,0),boomEnd,.019),
    rod(metalMaterial,new THREE.Vector3(attachment.x,.241,attachment.z),attachment,.036),
  ];
  rig.add(...spars);
  boat.add(rig);
  batchStaticChildren(rig);
  for(const spar of spars)if(!spar.parent)spar.geometry.dispose();

  const bollard=new THREE.Mesh(new THREE.CylinderGeometry(.055,.073,.17,10),metalMaterial);
  bollard.name='pier-mooring-bollard';
  bollard.position.set(dock.x,dock.y+.083,dock.z);
  bollard.castShadow=bollard.receiveShadow=true;
  const anchor=new THREE.Vector3(dock.x,dock.y+.129,dock.z);
  const ropeShape=new THREE.QuadraticBezierCurve3(new THREE.Vector3(),new THREE.Vector3(0,-.16,.47),ROPE_AXIS);
  const rope=new THREE.Mesh(new THREE.TubeGeometry(ropeShape,16,.016,6,false),
    new THREE.MeshStandardMaterial({color:0x9daab3,roughness:.98}));
  rope.name='sailboat-mooring-line';
  rope.position.copy(anchor);
  group.add(bollard,rope);

  const end=new THREE.Vector3(),ropeDirection=new THREE.Vector3();
  function update(time){
    boat.position.y=SEA_LEVEL+.029*Math.sin(time*1.08)+.015*Math.sin(time*.63);
    boat.rotation.x=.016*Math.sin(time*.78);
    boat.rotation.z=.018*Math.sin(time*.91);
    boat.updateMatrix();
    end.copy(attachment).applyMatrix4(boat.matrix);
    ropeDirection.subVectors(end,anchor);
    rope.scale.z=ropeDirection.length();
    rope.quaternion.setFromUnitVectors(ROPE_AXIS,ropeDirection.normalize());
  }
  update(0);
  return {group,update};
}

