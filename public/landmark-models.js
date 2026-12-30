import * as THREE from './vendor/three.module.js';
import {batchStaticChildren} from './static-mesh-batch.js?v=assets-v4312';
import {zRotationBounds} from './rotation-bounds.js?v=assets-v4312';
import {roundedBox,roundedSlab,domeCap} from './soft-geometry.js?v=assets-v4312';
import {ARCHITECTURE} from './architecture-spec.mjs?v=assets-v4312';
import {createFoundationGeometry} from './foundation-surfaces.js';
import {addGardenPlanting} from './garden-planting.js';
import {PAVING_TOP} from './paving-network.js?v=assets-v4312';

export function architectureMaterials(natural,C){
 const wall=natural?.material(C.white).clone()||new THREE.MeshStandardMaterial();wall.color.set(0xe9eef3);wall.roughness=.94;wall.normalScale?.setScalar(.07);
 const floor=natural?.material(C.road).clone()||new THREE.MeshStandardMaterial();floor.color.set(0xd8e0e6);floor.roughness=.97;floor.normalScale?.setScalar(.14);
 // Foundations and adjoining paths share their walking height. Resolve their
 // coplanar depth without moving the visible surface away from grounded feet.
 floor.polygonOffset=true;floor.polygonOffsetFactor=0;floor.polygonOffsetUnits=-16;
 const timber=natural?.material(C.wood).clone()||new THREE.MeshStandardMaterial();timber.color.set(0x9eaeb9);timber.roughness=.88;timber.normalScale?.setScalar(.13);
 wall.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(.73,.78,.82),.55);');};wall.customProgramCacheKey=()=> 'coastal-white-plaster-v1';
 floor.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb=mix(diffuseColor.rgb,vec3(.48,.53,.58),.30);');};floor.customProgramCacheKey=()=> 'coastal-grey-paving-v1';
 timber.onBeforeCompile=shader=>{shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nfloat timberGrey=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));diffuseColor.rgb=timberGrey*vec3(.79,.91,1.0);');};timber.customProgramCacheKey=()=> 'coastal-grey-timber-v1';
 return {wall,floor,timber,roof:new THREE.MeshStandardMaterial({color:0x526f89,roughness:.72,metalness:.18}),trim:new THREE.MeshStandardMaterial({color:0xf1f6fa,roughness:.82}),blue:new THREE.MeshStandardMaterial({color:0x426b91,roughness:.76}),metal:new THREE.MeshStandardMaterial({color:0x728b9e,roughness:.45,metalness:.55}),glass:new THREE.MeshPhysicalMaterial({color:0xa4c5d9,transparent:true,opacity:.38,roughness:.16,metalness:.06,side:THREE.DoubleSide,depthWrite:false}),shadow:new THREE.MeshStandardMaterial({color:0x253c50,roughness:.94}),soil:new THREE.MeshStandardMaterial({color:0x4c5657,roughness:1}),lamp:new THREE.MeshStandardMaterial({color:0xdceaf4,emissive:0xc5dff0,emissiveIntensity:.24,roughness:.4})};
}

function exhibitTexture(exhibit){
 const canvas=document.createElement('canvas');
 canvas.width=544;canvas.height=400;
 const ctx=canvas.getContext('2d'),texture=new THREE.CanvasTexture(canvas);
 texture.colorSpace=THREE.SRGBColorSpace;
 function paint(image){
  ctx.fillStyle='#e3eef5';ctx.fillRect(0,0,544,400);
  if(image){
   const scale=Math.min(500/image.naturalWidth,285/image.naturalHeight);
   const w=image.naturalWidth*scale,h=image.naturalHeight*scale;
   ctx.drawImage(image,(544-w)/2,18+(285-h)/2,w,h);
  }
  ctx.fillStyle='#244863';ctx.font='600 28px "Microsoft YaHei", sans-serif';
  ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(exhibit.title,272,image?350:200,492);
  texture.needsUpdate=true;
 }
 paint();
 if(exhibit.image){
  const image=new Image();
  image.crossOrigin='anonymous';
  image.onload=()=>paint(image);
  texture.addEventListener('dispose',()=>{image.onload=null;image.removeAttribute('src');});
  image.src=exhibit.image;
 }
 return texture;
}

function illuminateExhibit(material,columns,x,y){
 const previous=material.onBeforeCompile,cacheKey=material.customProgramCacheKey();
 material.onBeforeCompile=(shader,renderer)=>{
  previous.call(material,shader,renderer);
  shader.uniforms.exhibitColumns={value:columns};
  shader.uniforms.exhibitOffset={value:new THREE.Vector2(x,y)};
  const varyings='varying vec2 exhibitPoint; varying float exhibitFace;\n';
  shader.vertexShader='uniform vec2 exhibitOffset;\n'+varyings+shader.vertexShader.replace('#include <begin_vertex>',
   '#include <begin_vertex>\nexhibitPoint=position.xy+exhibitOffset; exhibitFace=normal.z;');
  // The static track lights illuminate only the inward wall and display cards.
  shader.fragmentShader='uniform vec3 exhibitColumns;\n'+varyings+shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
   vec3 offsetX=(exhibitPoint.x-exhibitColumns)*1.24;
   float offsetY=(exhibitPoint.y-2.64)*.86;
   vec3 pools=exp(-offsetX*offsetX-vec3(offsetY*offsetY));
   float wash=max(pools.x,max(pools.y,pools.z))*smoothstep(.55,.96,exhibitFace);
   totalEmissiveRadiance+=diffuseColor.rgb*vec3(.20,.23,.27)*wash;
  `);
 };
 material.customProgramCacheKey=()=>cacheKey+'|gallery-track-wash';
 return material;
}

function telescopeFootContacts(feet){
 const segments=16,positions=[],colors=[],indices=[];
 for(const {x,z} of feet){
  const center=positions.length/3;
  positions.push(x,PAVING_TOP+.001,z);colors.push(1,1,1,.32);
  for(let i=0;i<segments;i++){
   const angle=i*Math.PI*2/segments;
   positions.push(x+Math.sin(angle)*.14,PAVING_TOP+.001,z+Math.cos(angle)*.14);
   colors.push(1,1,1,0);
   indices.push(center,center+1+i,center+1+(i+1)%segments);
  }
 }
 const geometry=new THREE.BufferGeometry();
 geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
 geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,4));
 geometry.setIndex(indices);
 const material=new THREE.MeshBasicMaterial({
  color:0x263b4c,vertexColors:true,transparent:true,depthWrite:false,
  polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-20,
 });
 const mesh=new THREE.Mesh(geometry,material);
 mesh.name='telescope-foot-contact';
 mesh.raycast=()=>{};
 return mesh;
}

export function createLandmark(key,mats,gallery=[]){
 const spec=ARCHITECTURE[key];if(!spec)throw new Error('Unknown landmark '+key);
 if(key==='lighthouse'){
  // The lighthouse porch shares a plane with the east road. Give its
  // stone surface a fixed depth priority under the entrance connector.
  const floor=mats.floor.clone();
  floor.name='lighthouse-foundation-stone';
  floor.onBeforeCompile=mats.floor.onBeforeCompile;
  floor.customProgramCacheKey=mats.floor.customProgramCacheKey;
  floor.polygonOffsetUnits=-96;
  mats={...mats,floor};
 }
 const group=new THREE.Group();group.name='architecture-'+key;group.userData={place:key,cameraObstacle:true,architecture:true};
 let rotor=null;
 const exhibits=[];
 const add=(geo,material,parent=group,x=0,y=0,z=0,name='')=>{const m=new THREE.Mesh(geo,typeof material==='string'?mats[material]:material);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;m.userData.labelOccluder=['wall','roof','blue'].includes(material);if(name)m.name=name;parent.add(m);return m;};
 function repeated(geometry,material,positions,parent=group,name='',scale=[1,1,1]){
  const mesh=new THREE.InstancedMesh(geometry,mats[material],positions.length),matrix=new THREE.Matrix4();mesh.name=name;mesh.castShadow=mesh.receiveShadow=true;
  mesh.userData.labelOccluder=['wall','roof','blue'].includes(material);
  positions.forEach((p,i)=>{matrix.makeScale(...scale);matrix.setPosition(...p);mesh.setMatrixAt(i,matrix)});mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingBox();mesh.computeBoundingSphere();parent.add(mesh);return mesh;
 }
 const box=(w,h,d,mat,x,y,z,parent=group,r=Math.min(w,h,d)*.18,name='')=>add(roundedBox(w,h,d,r,3),mat,parent,x,y,z,name);
 const cyl=(rt,rb,h,mat,x,y,z,parent=group,n=32)=>add(new THREE.CylinderGeometry(rt,rb,h,n),mat,parent,x,y,z);
 const orb=(r,mat,x,y,z,parent=group)=>add(new THREE.SphereGeometry(r,16,12),mat,parent,x,y,z);
 const torus=(r,t,mat,x,y,z,parent=group,arc=Math.PI*2)=>add(new THREE.TorusGeometry(r,t,8,64,arc),mat,parent,x,y,z);
 const slab=(w,h,d,mat,x,y,z,r=.6)=>add(roundedSlab(w,h,d,r),mat,group,x,y,z);
 function tube(points,r,mat,parent=group){return add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),32,r,6,false),mat,parent);}
 function sign(text,width,x,y,z,parent=group,fontSize=43,{background='#edf4fa',foreground='#315d82',weight=500}={}){
  const canvas=document.createElement('canvas');canvas.width=768;canvas.height=128;
  const ctx=canvas.getContext('2d');
  ctx.fillStyle=background;ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle=foreground;ctx.font=`${weight} ${fontSize}px "Microsoft YaHei", sans-serif`;
  ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillText(text,384,65);
  const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;
  const mesh=add(new THREE.PlaneGeometry(width,width/6),new THREE.MeshStandardMaterial({map,roughness:.9}),parent,x,y,z);
  mesh.castShadow=false;
  return mesh;
 }
 function door(x,z,w,h,parent=group){box(w+.22,h+.12,.16,'trim',x,.34+h/2,z,parent,.06,'door-surround');box(w,h,.10,'blue',x,.34+h/2,z+.085,parent,.05,'door-panel');box(w*.68,h*.37,.025,'glass',x,.34+h*.68,z+.145,parent,.015);cyl(.025,.025,.32,'metal',x+w*.34,.34+h*.45,z+.19,parent,10);box(w+.18,.07,.38,'floor',x,.335,z+.08,parent,.025);}
 function window(x,y,z,w,h,parent=group){box(w+.17,h+.17,.14,'trim',x,y,z,parent,.045);box(w,h,.05,'shadow',x,y,z+.08,parent,.03);box(w-.06,h-.06,.018,'glass',x,y,z+.115,parent,.02);box(.045,h,.06,'trim',x,y,z+.145,parent,.01);box(w,.045,.06,'trim',x,y,z+.15,parent,.01);box(w+.22,.09,.28,'trim',x,y-h/2-.09,z+.04,parent,.02);}
 function ringRail(radius,y,height=.56,parent=group){const rail=torus(radius,.025,'metal',0,y+height,0,parent);rail.rotation.x=Math.PI/2;repeated(new THREE.CylinderGeometry(.018,.018,height,6),'metal',Array.from({length:24},(_,i)=>{const a=i/24*Math.PI*2;return[Math.cos(a)*radius,y+height/2,Math.sin(a)*radius]}),parent,'rail-posts');}
 function telescope(){
  const scope=new THREE.Group();
  scope.name='observatory-telescope';
  scope.position.set(2.90,0,1.05);
  group.add(scope);

  const up=new THREE.Vector3(0,1,0),direction=new THREE.Vector3();
  function strut(from,to,topRadius,bottomRadius,material){
   direction.subVectors(to,from);
   const leg=cyl(topRadius,bottomRadius,direction.length(),material,0,0,0,scope,10);
   leg.position.copy(from).lerp(to,.5);
   leg.quaternion.setFromUnitVectors(up,direction.normalize());
  }
  const feet=[];
  for(let i=0;i<3;i++){
   const angle=i*Math.PI*2/3,x=Math.sin(angle),z=Math.cos(angle);
   const foot=new THREE.Vector3(x*.52,PAVING_TOP+.032,z*.52);
   feet.push(foot);
   const shoulder=new THREE.Vector3(x*.095,1.54,z*.095);
   const joint=foot.clone().lerp(shoulder,.47);
   strut(foot,joint,.025,.027,'shadow');
   strut(joint,shoulder,.048,.037,'metal');
   strut(joint.clone().lerp(foot,.06),joint.clone().lerp(shoulder,.08),.047,.046,'roof');
   cyl(.043,.053,.044,'shadow',foot.x,PAVING_TOP+.021,foot.z,scope,12);
  }
  scope.add(telescopeFootContacts(feet));
  cyl(.153,.144,.115,'roof',0,1.545,0,scope,20);
  cyl(.124,.144,.082,'metal',0,1.63,0,scope,20);

  const optical=new THREE.Group();
  optical.name='telescope-optics';
  optical.position.y=1.82;
  optical.rotation.set(-.65,0,-.28);
  scope.add(optical);
  const barrelDirection=up.clone().applyEuler(optical.rotation);
  const forkYaw=Math.atan2(barrelDirection.x,barrelDirection.z);
  function forkPart(part,lateral,y){
   part.position.set(lateral,y,0).applyAxisAngle(up,forkYaw);
   part.position.y+=optical.position.y;
   part.rotateOnWorldAxis(up,forkYaw);
  }
  forkPart(add(roundedBox(.51,.085,.21,.034,2),'roof',scope),0,-.147);
  for(const side of [-1,1]){
   forkPart(add(roundedBox(.076,.245,.212,.036,2),'metal',scope),side*.23,-.047);
   const knob=cyl(.072,.072,.048,'shadow',0,0,0,scope,16);
   knob.rotation.z=Math.PI/2;
   forkPart(knob,side*.282,0);
   const screw=cyl(.033,.039,.018,'metal',0,0,0,scope,12);
   screw.rotation.z=Math.PI/2;
   forkPart(screw,side*.313,0);
  }

  cyl(.199,.216,1.18,'trim',0,.015,0,optical,24);
  cyl(.222,.224,.132,'roof',0,.08,0,optical,24);
  cyl(.211,.215,.08,'metal',0,.525,0,optical,24);
  cyl(.205,.165,.134,'roof',0,-.634,0,optical,20);
  cyl(.104,.109,.196,'metal',0,-.788,0,optical,16);
  cyl(.111,.128,.096,'shadow',0,-.917,0,optical,16);
  for(const side of [-1,1]){
   cyl(.051,.051,.09,'metal',side*.129,-.80,0,optical,12).rotation.z=Math.PI/2;
   cyl(.059,.059,.045,'roof',side*.182,-.80,0,optical,14).rotation.z=Math.PI/2;
  }

  // Follow the outer shell up and the inner wall down to leave the hood open.
  const lip=[[.182,.58],[.203,.58],[.228,.63],[.23,.875],[.222,.91],
   [.195,.91],[.185,.88],[.182,.58]].map(([radius,height])=>new THREE.Vector2(radius,height));
  add(new THREE.LatheGeometry(lip,24),'roof',optical);
  cyl(.180,.180,.022,'shadow',0,.721,0,optical,24);
  const opticSurface=new THREE.SphereGeometry(.177,24,7,0,Math.PI*2,0,Math.PI/2);
  opticSurface.scale(1,.105,1);
  const coatedGlass=new THREE.MeshPhysicalMaterial({
   color:0x29556e,roughness:.12,metalness:.23,clearcoat:.84,clearcoatRoughness:.10,
  });
  const lens=add(opticSurface,coatedGlass,optical,0,.735,0,'telescope-objective');
  lens.castShadow=false;
 }
 const floorName=key==='work'?'gallery-foundation-floor':key==='garden'?'garden-foundation-floor':'';
 add(createFoundationGeometry(key),'floor',group,0,0,0,floorName);
 if(key==='about'){
  const wallWidth=4.4,wallDepth=3.8;
  box(wallWidth,4.02,wallDepth,'wall',0,2.35,0,group,.10);box(4.46,.18,3.86,'floor',0,.43,0,group,.06);
  const roofRun=2.6,roofRise=1.78,roofPanelY=5.23,roofThickness=.16;
  const slope=Math.atan2(roofRise,roofRun),length=Math.hypot(roofRun,roofRise);
  const halfWall=wallWidth/2,atticDepth=wallDepth+.04;
  // The attic overlaps the rounded wall head and seats inside both sloped roof panels.
  const ridge=roofPanelY+roofRise/2-roofThickness/(2*Math.cos(slope))+.018;
  const eave=ridge-halfWall*Math.tan(slope);
  const attic=new THREE.Shape();
  attic.moveTo(-halfWall,4.26);attic.lineTo(-halfWall,eave);attic.lineTo(0,ridge);
  attic.lineTo(halfWall,eave);attic.lineTo(halfWall,4.26);attic.closePath();
  add(new THREE.ExtrudeGeometry(attic,{depth:atticDepth,bevelEnabled:false}),'wall',group,0,0,-atticDepth/2);
  for(const side of[-1,1]){const panel=new THREE.Group();panel.position.set(side*roofRun/2,roofPanelY,0);panel.rotation.z=-side*slope;group.add(panel);box(length,roofThickness,4.7,'roof',0,0,0,panel,.055);repeated(roundedBox(length,.025,.024,.006,3),'metal',Array.from({length:9},(_,i)=>[0,.09,-2.18+i*.54]),panel,'roof-seams');}
  for(const x of[-2.28,2.28]){cyl(.045,.045,4.0,'metal',x,2.35,1.88);box(.11,.10,4.5,'roof',x,4.29,0,group,.035);}
  door(.65,1.95,1.65,3.6);window(-1.05,2.45,1.95,1.12,1.47);window(.0,5.03,1.99,.68,.68);sign('01 / ABOUT',1.55,.65,4.11,2.03);
  box(.48,.9,.55,'wall',-1.5,5.75,-.7,group,.04);box(.60,.09,.66,'roof',-1.5,6.23,-.7,group,.025);
 }else if(key==='work'){
  const exhibitX=gallery.map((_,i)=>(i-(gallery.length-1)/2)*1.72);
  const backWall=box(6.2,4.02,.2,'wall',0,2.35,-2.05,group,.07);
  const columns=new THREE.Vector3(exhibitX[0]??20,exhibitX[1]??20,exhibitX[2]??20);
  if(exhibitX.length){
   const plaster=mats.wall.clone();
   plaster.onBeforeCompile=mats.wall.onBeforeCompile;
   plaster.customProgramCacheKey=mats.wall.customProgramCacheKey;
   backWall.material=illuminateExhibit(plaster,columns,0,2.35);
   box(4.95,.055,.08,'metal',0,4.30,-.63);
   const fixtures=exhibitX.map(x=>[x,4.16,-.63]);
   repeated(new THREE.CylinderGeometry(.073,.095,.24,14).rotateX(.63),'metal',fixtures,group,'gallery-track-heads');
   repeated(new THREE.CylinderGeometry(.069,.078,.016,14).translate(0,-.12,0).rotateX(.63),'lamp',fixtures,group,'gallery-track-lenses');
  }
  box(.2,4.02,4.2,'wall',-3,2.35,0,group,.06);box(.2,4.02,4.2,'wall',3,2.35,0,group,.06);
  slab(6.8,.20,5.4,'trim',0,4.46,0,1.05);slab(6.7,.10,5.3,'roof',0,4.61,0,1.05);
  for(const x of[-2.17,2.17]){box(1.83,3.95,.045,'glass',x,2.33,2.05,group,.02);for(const dx of[-.91,.91])box(.05,3.95,.08,'metal',x+dx,2.33,2.08,group,.012);box(1.85,.055,.10,'metal',x,4.29,2.08,group,.015);}
  for(const x of[-1.25,1.25])box(.075,4.0,.10,'trim',x,2.34,2.10,group,.02);sign('02 / SMALL IDEAS',2.35,0,4.16,2.16);
  gallery.forEach((exhibit,i)=>{
   const x=exhibitX[i],key='exhibit:'+i;
   const frame=box(1.51,1.14,.095,'metal',x,2.42,-1.90,group,.028);
   const artMaterial=new THREE.MeshStandardMaterial({map:exhibitTexture(exhibit),roughness:.91});
   const art=add(new THREE.PlaneGeometry(1.40,1.03),illuminateExhibit(artMaterial,columns,x,2.42),group,x,2.42,-1.85);
   frame.userData.interaction=art.userData.interaction=key;
   exhibits.push(art);
  });
  for(const x of[-2.7,2.7]){box(.065,.065,3.45,'metal',x,4.29,0,group,.015);for(const z of[-1.3,0,1.3])cyl(.08,.08,.09,'lamp',x,4.21,z,group,12);}
 }else if(key==='garden'){
  const frontSlat=1.8,slatY=4.705;
  const columns=[-.95,.95].flatMap(z=>[-1.65,1.65].map(x=>[x,2.095,z]));
  repeated(new THREE.CylinderGeometry(.095,.105,3.51,32),'trim',columns,group,'garden-columns');
  repeated(new THREE.CylinderGeometry(.15,.17,.17,32),'floor',columns.map(([x,,z])=>[x,.42,z]),group,'garden-column-feet');
  repeated(new THREE.TorusGeometry(1.65,.095,8,64,Math.PI),'trim',[-.95,.95].map(z=>[0,3.85,z]),group,'garden-arches');
  repeated(roundedBox(.10,.11,3.86,.025,3),'timber',[-1.45,1.45].map(x=>[x,4.62,0]),group,'garden-long-beams');
  repeated(roundedBox(3.75,.08,.11,.025,3),'timber',Array.from({length:7},(_,i)=>[0,slatY,-frontSlat+i*.6]),group,'garden-cross-beams');
  repeated(roundedBox(.7,.53,2.6,.10,3),'blue',[-2.25,2.25].map(x=>[x,.60,0]),group,'garden-planters');
  repeated(roundedBox(.58,.02,2.43,.07,3),'soil',[-2.25,2.25].map(x=>[x,.88,0]),group,'garden-soil');
  addGardenPlanting(group);
  const boardY=4.22,boardZ=frontSlat+.023,boardHeight=.38,boardDepth=.075;
  box(2.16,boardHeight,boardDepth,'trim',0,boardY,boardZ,group,.025,'garden-sign-board');
  const hangerTop=slatY-.005,hangerBottom=boardY+boardHeight/2-.05;
  const hangers=[-.63,.63].map(x=>[x,(hangerTop+hangerBottom)/2,frontSlat+.012]);
  repeated(new THREE.CylinderGeometry(.025,.025,hangerTop-hangerBottom,12),'metal',hangers,group,'garden-sign-hangers');
  sign('灵感花园',2.075,0,boardY,boardZ+boardDepth/2+.0025,group,76,{
   background:'#234a69',foreground:'#f7fbff',weight:700
  }).name='garden-entrance-sign';
 }else if(key==='lighthouse'){
  cyl(1.07,1.42,6.9,'wall',0,3.79,0,group,48);cyl(1.49,1.49,.16,'floor',0,.42,0,group,48);cyl(1.12,1.15,.18,'blue',0,6.65,0,group,48);
  cyl(1.6,1.63,.16,'trim',0,7.23,0,group,48);ringRail(1.49,7.31,.59);cyl(.96,.96,1.2,'glass',0,7.94,0,group,48);
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2;box(.045,1.25,.045,'metal',Math.cos(a)*.97,7.94,Math.sin(a)*.97,group,.01);}
  cyl(1.18,1.18,.10,'roof',0,8.59,0,group,48);add(domeCap(1.22,.62),'roof',group,0,8.64,0);cyl(.035,.055,.17,'metal',0,9.33,0,group,10);cyl(.20,.22,.35,'lamp',0,7.93,0);
  box(2.0,3.75,.40,'wall',0,2.18,1.21,group,.09);door(0,1.44,1.65,3.5);window(0,5.1,1.12,.55,.82);
  sign('灯塔',1.70,0,4.09,1.40,group,78).name='lighthouse-door-sign';
 }else if(key==='grove'){
  cyl(1.10,1.42,4.8,'wall',0,2.74,0,group,48);cyl(1.47,1.47,.17,'floor',0,.43,0,group,48);
  add(new THREE.ConeGeometry(1.6,1.5,48),'roof',group,0,5.78,0);cyl(1.57,1.57,.10,'trim',0,5.04,0,group,48);
  box(1.92,3.75,.36,'wall',0,2.18,1.16,group,.09);door(0,1.39,1.6,3.5);
  rotor=new THREE.Group();rotor.name='windmill-sails';rotor.position.set(0,4.78,1.42);group.add(rotor);
  for(let i=0;i<4;i++){const arm=new THREE.Group();arm.rotation.z=i*Math.PI/2+.35;rotor.add(arm);box(.07,4.65,.10,'timber',0,0,0,arm,.018);const cloth=new THREE.Shape();cloth.moveTo(.06,.85);cloth.lineTo(.61,1.15);cloth.lineTo(.61,2.29);cloth.lineTo(.06,2.29);cloth.closePath();add(new THREE.ShapeGeometry(cloth),mats.trim,arm,0,0,.055);for(let j=0;j<4;j++)box(.58,.025,.035,'timber',.33,1.12+j*.38,.08,arm,.007);box(.025,1.25,.035,'timber',.62,1.68,.08,arm,.007);}
  cyl(.23,.23,.22,'metal',0,4.78,1.50).rotation.x=Math.PI/2;orb(.16,'roof',0,4.78,1.66);sign('05 / WIND',1.35,0,4.12,1.39);
 }else if(key==='observatory'){
  const shell=new THREE.Group();shell.position.z=-.3;group.add(shell);cyl(2.04,2.08,3.65,'wall',0,2.165,0,shell,64);cyl(2.14,2.14,.15,'floor',0,.43,0,shell,64);cyl(2.12,2.12,.12,'trim',0,4.03,0,shell,64);
  const dome=new THREE.Group();dome.position.y=4.08;dome.rotation.y=Math.PI/2;shell.add(dome);add(new THREE.SphereGeometry(2.10,48,24,.18,Math.PI*2-.36,0,Math.PI/2),'roof',dome);const lining=mats.shadow.clone();lining.side=THREE.BackSide;add(new THREE.SphereGeometry(2.06,48,24,.18,Math.PI*2-.36,0,Math.PI/2),lining,dome);
  for(let i=0;i<12;i++){const phi=.18+(Math.PI*2-.36)*i/11,points=[];for(let j=0;j<=20;j++){const t=j/20*Math.PI/2;points.push([-Math.cos(phi)*Math.sin(t)*2.115,Math.cos(t)*2.115,Math.sin(phi)*Math.sin(t)*2.115]);}tube(points,.013,'metal',dome);}
  const rim=torus(2.10,.035,'metal',0,0,0,dome);rim.rotation.x=Math.PI/2;box(2.0,3.75,.34,'wall',0,2.18,1.9,shell,.09);door(0,2.08,1.7,3.5,shell);sign('06 / OBSERVE',1.55,0,3.96,2.15,shell);
  telescope();
 }
 // Keep every transform parent, including the moving windmill hub and arms.
 // Only rigid opaque siblings within each parent can share a draw submission.
 const rigidGroups=[];group.traverse(object=>{if(object.isGroup)rigidGroups.push(object);});
 for(const parent of rigidGroups)batchStaticChildren(parent);
 group.userData.referenceNumbers=spec.refs;group.userData.doorWidth=spec.doorWidth;group.userData.clearHeight=spec.doorHeight;
 if(rotor)group.userData.cameraSweepBounds=zRotationBounds(group,rotor);
 return {group,spec,exhibits,update(dt,reduced=false,paused=false){if(rotor&&!reduced&&!paused)rotor.rotation.z-=dt*.22;}};
}
