import {createStrandGeometry,smoothStrandSeams} from './companion-strand.mjs?v=assets-v4312';
import {bindPoseMorph,drapedGarmentPoint,GARMENT_DRAPE_REACH,seatedGarmentPoint,seatedHairPoint} from './companion-cloth.js?v=assets-v4312';
import * as THREE from './vendor/three.module.js';
import {bindLegSkin,createMotionLayers} from './companion-motion.js?v=assets-v4312';
import {sampleExpression} from './companion-expression.js?v=assets-v4312';
import {profileGeometry,shoeUpperGeometry,shoeSockInsetGeometry,shoeStrapGeometry,shoeBucklePosition,shoeSoleGeometry} from './companion-tailoring.js?v=assets-v4312';
import {createGait} from './companion-gait.js?v=assets-v4312';
import {createFootsteps,solveLeg} from './companion-footsteps.js?v=assets-v4312';
import {batchStaticChildren} from './static-mesh-batch.js?v=assets-v4312';
import {createCompanionReaction,sampleGreetingGesture} from './companion-reaction.mjs';
import {createSecondaryMotion} from './companion-secondary.mjs';
import {sideHairProfile,sideHairTone,createCrownHair,createBackDrape,hairRibbonTone,HAIR_SWAY_REACH,swayHairPoint,keepHairRootNormals} from './companion-hair.mjs';
import {skirtSurfacePoint,apronDepth} from './companion-garment.mjs';

export const COMPANION_PALETTE=Object.freeze({hair:0x2d527a,hairLight:0x4b819e,hairShade:0x233b5c,skin:0xf8e9e6,dress:0x273957,fold:0x384d68,trim:0xeff2f5,accent:0x4289aa,ink:0x142339,iris:0x2a9ac9,white:0xfffafa,metal:0xbdd0e0,gold:0xaec6db});
const FACE_AMBIENT=.13;
const SEATED_WRIST_REST=[{pitch:.69,roll:.545},{pitch:.497,roll:-.545}];

function surfaceTexture(kind){
  if(typeof document==='undefined')return null;
  const canvas=document.createElement('canvas');canvas.width=canvas.height=512;const ctx=canvas.getContext('2d');ctx.fillStyle='#c7c7c7';ctx.fillRect(0,0,512,512);
  let seed=971;const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  if(kind==='hair'){
    for(let i=0;i<1100;i++){const x=random()*512;ctx.strokeStyle=`rgba(${random()>.5?'255,255,255':'40,40,40'},${.025+random()*.10})`;ctx.lineWidth=.3+random()*.7;ctx.beginPath();ctx.moveTo(x,0);ctx.bezierCurveTo(x+3,160,x-3,350,x,512);ctx.stroke();}
  }else if(kind==='leather'){
    for(let i=0;i<15000;i++){const x=random()*512,y=random()*512;ctx.fillStyle=`rgba(${random()>.5?'245,245,245':'60,60,60'},${.02+random()*.10})`;ctx.beginPath();ctx.ellipse(x,y,.4+random()*.8,.3+random()*.6,random()*3,0,Math.PI*2);ctx.fill();}
  }else{
    for(let i=0;i<512;i+=2){ctx.strokeStyle=i%4?'#b9b9b9':'#dedede';ctx.lineWidth=.65;ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,512);ctx.stroke();ctx.strokeStyle=i%4?'#d3d3d3':'#ababab';ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(512,i);ctx.stroke();}
    for(let i=0;i<14000;i++){const value=90+Math.floor(random()*110);ctx.fillStyle=`rgba(${value},${value},${value},.12)`;ctx.fillRect(random()*512,random()*512,1,1);}
  }
  const texture=new THREE.CanvasTexture(canvas);texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.repeat.set(kind==='hair'?2:kind==='leather'?2:5,kind==='hair'?1:kind==='leather'?2:5);return texture;
}

function eyeTexture(){
  if(typeof document==='undefined')return null;
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=320;const ctx=canvas.getContext('2d');
  ctx.fillStyle='#f3f6fb';ctx.fillRect(0,0,512,320);
  const iris=ctx.createLinearGradient(0,25,0,310);iris.addColorStop(0,'#172b48');iris.addColorStop(.35,'#21466d');iris.addColorStop(.67,'#338bb9');iris.addColorStop(1,'#91def2');ctx.fillStyle=iris;ctx.beginPath();ctx.ellipse(256,170,165,153,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#13283f';ctx.beginPath();ctx.ellipse(256,135,65,105,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#afdbe9';ctx.beginPath();ctx.ellipse(256,275,92,22,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#f6faff';ctx.beginPath();ctx.ellipse(202,81,43,48,-.25,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#d6e8f3';ctx.beginPath();ctx.ellipse(313,223,26,29,.3,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.ellipse(184,228,10,12,0,0,Math.PI*2);ctx.fill();
  const texture=new THREE.CanvasTexture(canvas);texture.colorSpace=THREE.SRGBColorSpace;return texture;
}

function faceWidth(y){return .545*(.90+.10*THREE.MathUtils.smoothstep(y,-.52,-.02));}
function faceZ(x,y){
  const ny=(y+.025)/.55,base=.055+.45*Math.sqrt(Math.max(0,1-(x/faceWidth(y))**2-ny**2));
  return base+.042*Math.exp(-((x/.055)**2)-((y+.14)/.13)**2)+.010*Math.exp(-(((Math.abs(x)-.27)/.15)**2)-((y+.15)/.13)**2);
}
function faceGeometry(){
  const g=new THREE.SphereGeometry(1,64,40),p=g.attributes.position,colors=[],base=new THREE.Color(COMPANION_PALETTE.skin),blush=new THREE.Color(0xc8b2b8),shade=new THREE.Color(0xbfc0ca),tint=new THREE.Color();
  for(let i=0;i<p.count;i++){
    const nx=p.getX(i),ny=p.getY(i),nz=p.getZ(i),y=ny*.55-.025,x=nx*faceWidth(y),z=nz*.45+.055;
    const front=.055+.45*Math.sqrt(Math.max(0,1-(x/faceWidth(y))**2-((y+.025)/.55)**2));p.setXYZ(i,x,y,nz>0?z+(faceZ(x,y)-front)*nz:z);
    tint.copy(base);const cheek=Math.exp(-(((Math.abs(x)-.29)/.12)**2)-((y+.15)/.09)**2)*Math.max(0,nz);tint.lerp(blush,cheek*.22);tint.lerp(shade,Math.exp(-(((Math.abs(x)-.21)/.16)**2)-((y+.025)/.08)**2)*Math.max(0,nz)*.10);colors.push(tint.r,tint.g,tint.b);
  }
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));g.computeVertexNormals();return g;
}

function eyeOutline(sign){const shape=new THREE.Shape();shape.moveTo(-.157,-.015);shape.bezierCurveTo(-.12,.105,.055,.145,.158,.065);shape.bezierCurveTo(.172,-.045,.101,-.118,.012,-.120);shape.bezierCurveTo(-.08,-.127,-.145,-.087,-.157,-.015);return shape.getPoints(32).map(p=>new THREE.Vector2(p.x*sign,p.y));}
const EYE_TEXTURE_HEIGHT=.26;
function eyelidCrease(x,happy){return -.054+(.018+.038*happy)*Math.max(0,1-(x/.163)**2);}
function eyePatch(cx,cy,sign){
  const positions=[],uvs=[],indices=[],rings=10,edge=eyeOutline(sign),segments=edge.length-1;
  for(let r=0;r<=rings;r++)for(let i=0;i<=segments;i++){
    const t=r/rings,x=edge[i].x*t,y=edge[i].y*t;
    positions.push(x,y,faceZ(cx+x,cy+y)+.009+.004*(1-t*t));uvs.push(.5+x/.36,.5+y/EYE_TEXTURE_HEIGHT);
    if(r<rings&&i<segments){const n=r*(segments+1)+i;indices.push(n,n+segments+1,n+1,n+1,n+segments+1,n+segments+2);}
  }
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));g.setIndex(indices);g.computeVertexNormals();return g;
}

function skirtGeometry(){
  const rows=36,cols=128,positions=[],indices=[],uvs=[],colors=[];
  for(let i=0;i<=rows;i++){
    const t=i/rows;
    for(let j=0;j<=cols;j++){
      const a=j/cols*Math.PI*2,p=skirtSurfacePoint(a,t);
      positions.push(p.x,p.y,p.z);uvs.push(j/cols,t);
      // Deep pleats catch less diffuse light even in the low-shadow preset.
      const tone=.94+(.034+.07*t)*Math.tanh(p.pleat*54);
      colors.push(tone,tone,tone);
      if(i<rows&&j<cols){const n=i*(cols+1)+j;indices.push(n,n+cols+1,n+1,n+1,n+cols+1,n+cols+2);}
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
  g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
  g.setIndex(indices);g.computeVertexNormals();return g;
}

export function createCompanion({reducedMotion=false,getReducedMotion=()=>reducedMotion,groundHeight=()=>.28,detail='standard'}={}){
  const group=new THREE.Group();group.name='companion-wuxi';group.userData.characterName='雾汐';
  const mats=Object.fromEntries(Object.entries(COMPANION_PALETTE).map(([key,color])=>[key,new THREE.MeshPhysicalMaterial({color,roughness:['hair','hairLight'].includes(key)?.48:.88})]));
  const hairTexture=surfaceTexture('hair'),clothTexture=surfaceTexture('cloth');
  for(const key of['hair','hairLight','hairShade']){mats[key].bumpMap=hairTexture;mats[key].bumpScale=.0015;mats[key].roughness=.64;mats[key].sheen=.28;mats[key].envMapIntensity=.30;mats[key].sheenColor.set(0xb1cbdf);mats[key].sheenRoughness=.72;}
  for(const key of['dress','fold','trim']){mats[key].bumpMap=clothTexture;mats[key].bumpScale=.0018;mats[key].roughness=.96;mats[key].envMapIntensity=.72;mats[key].sheen=key==='trim'?.19:.29;mats[key].sheenColor.set(key==='trim'?0xcedae3:0x53647e);mats[key].sheenRoughness=.9;}
  mats.skin.roughness=.89;mats.skin.specularIntensity=.36;mats.skin.emissive.set(COMPANION_PALETTE.skin);mats.skin.emissiveIntensity=.085;
  mats.leather=new THREE.MeshPhysicalMaterial({color:0x20344f,roughness:.63,clearcoat:.055,clearcoatRoughness:.62,bumpMap:surfaceTexture('leather'),bumpScale:.0008});
  mats.sole=new THREE.MeshStandardMaterial({color:0x29303a,roughness:.95});mats.limb=new THREE.MeshPhysicalMaterial({color:0xf0dfdb,roughness:.8,clearcoat:.035});
  mats.sock=new THREE.MeshPhysicalMaterial({color:0xefede8,roughness:.98,bumpMap:clothTexture,bumpScale:.0012,sheen:.15});
  mats.face=mats.skin.clone();mats.face.color.set(0xffffff);mats.face.vertexColors=true;
  // Keep a small diffuse floor as the face turns away from the fixed daylight.
  mats.face.emissiveIntensity=FACE_AMBIENT;
  // Painted facial features share the scene's exposure and highlight compression.
  mats.eye=new THREE.MeshBasicMaterial({map:eyeTexture(),side:THREE.DoubleSide});
  mats.stitch=new THREE.MeshStandardMaterial({color:0xafbfcb,roughness:1});
  mats.metal.metalness=.65;mats.metal.roughness=.35;mats.iris.roughness=.3;
  function mesh(g,key,parent,x=0,y=0,z=0){const m=new THREE.Mesh(g,typeof key==='string'?mats[key]:key);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m;}
  function oval(key,parent,x,y,z,sx,sy,sz){const m=mesh(new THREE.SphereGeometry(1,28,20),key,parent,x,y,z);m.scale.set(sx,sy,sz);return m;}
  const gradientHair=mats.hair.clone();gradientHair.color.set(0xffffff);gradientHair.vertexColors=true;
  const crownHair=gradientHair.clone();
  function colorHair(geometry,key,parent,tone=null,material=gradientHair){
    const colors=[],p=geometry.attributes.position,top=new THREE.Color(COMPANION_PALETTE[key]),tip=new THREE.Color(0x5c9eb8),c=new THREE.Color(),rootY=parent.name.startsWith('companion-hair')?parent.position.y:0;
    const uv=geometry.attributes.uv;
    for(let i=0;i<p.count;i++){
      c.copy(top).lerp(tip,THREE.MathUtils.smoothstep(-p.getY(i)-rootY,.32,1.16));
      if(tone)c.multiplyScalar(tone(uv.getX(i),uv.getY(i)));
      colors.push(c.r,c.g,c.b);
    }
    geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
    return mesh(geometry,material,parent);
  }
  function strand(points,widths,key,parent,depth=.55,tone=null){
    const isHair=['hair','hairShade'].includes(key)&&(parent.name==='companion-head'||parent.name.startsWith('companion-hair'));
    const geometry=createStrandGeometry(points,widths,depth,isHair||parent.name==='apron-whale-emblem');
    if(['hair','hairShade'].includes(key))return colorHair(geometry,key,parent,tone);
    return mesh(geometry,key,parent);
  }
  function line(points,r,key,parent,segments=20){return mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p))),segments,r,8,false),key,parent);}
  function puffs(entries,scale,parent){
    const m=new THREE.InstancedMesh(new THREE.SphereGeometry(1,20,12),mats.trim,entries.length),matrix=new THREE.Matrix4(),q=new THREE.Quaternion();
    entries.forEach(([x,y,z,a=0],i)=>{q.setFromAxisAngle(new THREE.Vector3(0,0,1),a);matrix.compose(new THREE.Vector3(x,y,z),q,new THREE.Vector3(...scale));m.setMatrixAt(i,matrix);});m.castShadow=m.receiveShadow=true;parent.add(m);return m;
  }
  function clothFrill(sample,parent,folds=28){
    const cols=folds*8,rows=6,positions=[],uvs=[],indices=[];
    for(let i=0;i<=cols;i++)for(let j=0;j<=rows;j++){positions.push(...sample(i/cols,j/rows));uvs.push(i/cols,j/rows);if(i<cols&&j<rows){const n=i*(rows+1)+j;indices.push(n,n+rows+1,n+1,n+1,n+rows+1,n+rows+2);}}
    const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));geo.setIndex(indices);geo.computeVertexNormals();const mat=mats.trim.clone();mat.side=THREE.DoubleSide;return mesh(geo,mat,parent);
  }
  function silhouette(shape,key,parent,x,y,z,depth=.035){const g=new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelSize:.012,bevelThickness:.01,bevelSegments:3,curveSegments:20});g.translate(0,0,-depth/2);return mesh(g,key,parent,x,y,z);}
  function bow(parent,x,y,z,scale=1){const b=new THREE.Group();b.position.set(x,y,z);b.scale.setScalar(scale);parent.add(b);for(const sign of[-1,1]){const wing=oval('accent',b,sign*.07,0,0,.080,.065,.035);wing.rotation.z=sign*.3;strand([[sign*.025,-.025,0],[sign*.06,-.10,.01],[sign*.08,-.14,.01]],[.023,.030,.002],'accent',b,.25);}oval('hairShade',b,0,0,.025,.035,.042,.025);return b;}
  const body=new THREE.Group();body.name='companion-body';group.add(body);
  const legs=[];
  for(const sign of[-1,1]){
    const leg=new THREE.Bone();leg.name=`companion-leg-${sign}`;leg.position.set(sign*.19,1.02,0);group.add(leg);
    const skinGeometry=profileGeometry([[.015,.060,.060],[-.07,.111,.103],[-.23,.102,.092,sign*.004,.006],[-.37,.087,.076,0,.018],[-.43,.081,.074,0,.022],[-.48,.080,.073,0,.018],[-.56,.092,.079,0,-.008],[-.66,.073,.064,0,-.010],[-.76,.054,.052],[-.80,.041,.039]],40,72);
    // Taper only the part of the leg covered by the sock when the ankle bends.
    const skinPositions=skinGeometry.attributes.position;
    for(let i=0;i<skinPositions.count;i++){
      const taper=1-.44*THREE.MathUtils.smoothstep(-skinPositions.getY(i),.686,.754);
      skinPositions.setX(i,skinPositions.getX(i)*taper);skinPositions.setZ(i,skinPositions.getZ(i)*taper);
    }
    skinGeometry.computeVertexNormals();
    const skin=mesh(skinGeometry,'limb',leg);skin.name='anatomical-leg-skin';
    const shin=new THREE.Bone();shin.name='companion-calf';shin.position.y=-.45;leg.add(shin);
    const ankle=new THREE.Bone();ankle.name='companion-ankle';ankle.position.y=-.33;shin.add(ankle);
    mesh(profileGeometry([[.133,.077,.069,0,-.007],[.096,.073,.065,0,-.007],[.052,.065,.060,0,-.004],[.012,.054,.053],[-.036,.047,.051],[-.075,.042,.046]]),'sock',ankle);
    clothFrill((t,v)=>{const a=t*Math.PI*2;return[Math.sin(a)*(.077+.009*v),.126-.030*v+.004*Math.cos(a*12)*v,Math.cos(a)*(.070+.008*v)-.007];},ankle,12);
    mesh(shoeSockInsetGeometry(),'sock',ankle).name='shoe-sock-inset';
    const sole=mesh(shoeSoleGeometry(),'sole',ankle,0,-.16,0);sole.name='shoe-outsole';
    const upper=mesh(shoeUpperGeometry(),'leather',ankle);upper.name='shoe-leather-upper';
    mesh(shoeStrapGeometry(),'leather',ankle).name='shoe-instep-strap';
    mesh(new THREE.BoxGeometry(.012,.017,.024),'metal',ankle,...shoeBucklePosition(sign)).name='shoe-side-buckle';
    for(const s of[-1,1])line([[s*.055,-.135,-.065],[s*.073,-.126,.065],[s*.079,-.127,.15],[s*.055,-.132,.235]],.0022,'fold',ankle);
    const heel=mesh(new THREE.BoxGeometry(.092,.027,.073),'sole',ankle,0,-.157,-.063);heel.name='shoe-low-heel';
    legs.push({hip:leg,shin,ankle,skin});
  }
  const bodiceProfile=[[1.97,.12,.115],[1.88,.28,.175],[1.77,.31,.217],[1.66,.285,.214],[1.52,.244,.183],[1.44,.277,.208]];
  const bodiceZ=(x,y)=>{let p=bodiceProfile[0];for(let i=0;i<bodiceProfile.length-1;i++){const a=bodiceProfile[i],b=bodiceProfile[i+1];if(y<=a[0]){const t=THREE.MathUtils.clamp((a[0]-y)/(a[0]-b[0]),0,1);p=[y,THREE.MathUtils.lerp(a[1],b[1],t),THREE.MathUtils.lerp(a[2],b[2],t)];if(y>=b[0])break;}}return p[2]*Math.sqrt(Math.max(0,1-(x/p[1])**2));};
  mesh(profileGeometry(bodiceProfile,56,48),'dress',body).name='tailored-dress-bodice';
  const skirtMat=mats.dress.clone();skirtMat.vertexColors=true;
  mesh(skirtGeometry(),skirtMat,body).name='companion-skirt';
  const under=mesh(new THREE.LatheGeometry([[.01,.71],[.50,.71],[.56,.74],[.54,.80]].map(p=>new THREE.Vector2(...p)),64),'trim',body);under.scale.z=.84;
  clothFrill((t,v)=>{const a=t*Math.PI*2,r=.56+.065*v+.012*Math.sin(a*32)*v;return[Math.sin(a)*r,.777-.080*v+.016*Math.cos(a*32)*v,Math.cos(a)*r*.84];},body,32);
  const hem=[];for(let i=0;i<=128;i++){const a=i/128*Math.PI*2,p=skirtSurfacePoint(a,1);hem.push([p.x+Math.sin(a)*.002,p.y+.003,p.z+Math.cos(a)*.002]);}line(hem,.004,'trim',body,128);
  for(const a of[-.52,.52,2.6,3.68]){const points=[];for(let i=0;i<=24;i++){const p=skirtSurfacePoint(a,i/24);points.push([p.x+Math.sin(a)*.002,p.y,p.z+Math.cos(a)*.002]);}line(points,.0025,'fold',body);}
  oval('skin',body,0,2.02,0,.13,.14,.12);
  for(const s of[-1,1]){const collar=new THREE.Shape();collar.moveTo(s*.015,1.94);collar.lineTo(s*.15,1.88);collar.quadraticCurveTo(s*.16,1.79,s*.09,1.75);collar.lineTo(0,1.83);collar.closePath();silhouette(collar,'trim',body,0,0,.205,.008);}
  // White bib, ruffled shoulder straps and a navy sailor bow.
  const bibGeometry=new THREE.PlaneGeometry(.30,.31,16,20),bibPositions=bibGeometry.attributes.position;
  for(let i=0;i<bibPositions.count;i++){const x=bibPositions.getX(i),y=bibPositions.getY(i)+1.72;bibPositions.setXYZ(i,x,y,bodiceZ(x,y)+.006);}bibGeometry.computeVertexNormals();mesh(bibGeometry,'trim',body).name='cotton-bib-panel';
  for(const sign of[-1,1]){
    clothFrill((t,v)=>{const y=1.9-t*.39,x=sign*(.19+.048*v+.008*Math.sin(t*Math.PI));return[x,y,bodiceZ(x,y)+.008+.006*Math.sin(t*Math.PI*14)*v];},body,7);
    const seam=Array.from({length:25},(_,i)=>{const y=1.88-i/24*.35,x=sign*.153;return[x,y,bodiceZ(x,y)+.009];});line(seam,.0014,'stitch',body);
  }
  for(const y of[1.78,1.69,1.60]){oval('dress',body,0,y,bodiceZ(0,y)+.013,.013,.014,.007);line([[-.004,y,bodiceZ(0,y)+.020],[.004,y,bodiceZ(0,y)+.020]],.0013,'trim',body);}
  bow(body,0,1.78,.34,.85);oval('gold',body,0,1.78,.38,.021,.030,.012);
  // A shaped apron follows the skirt's surface instead of floating in front of it.
  const apron=new THREE.Shape();apron.moveTo(-.22,1.46);apron.lineTo(.22,1.46);apron.bezierCurveTo(.31,1.36,.35,1.11,.30,.98);apron.bezierCurveTo(.26,.83,.12,.81,0,.81);apron.bezierCurveTo(-.12,.81,-.26,.83,-.30,.98);apron.bezierCurveTo(-.35,1.11,-.31,1.36,-.22,1.46);
  const edge=apron.getSpacedPoints(160).map(p=>{
    const waist=THREE.MathUtils.smoothstep(p.y,1.31,1.46)*.056;
    return new THREE.Vector2(p.x*1.07,1.13+(p.y-1.13)*.83+waist);
  }),apronPositions=[],apronUV=[],apronIndices=[],apronColors=[];
  const apronZ=apronDepth;
  for(let i=0;i<=12;i++){
    const t=i/12,binding=Math.exp(-(((t-.92)/.072)**2));
    for(let j=0;j<edge.length;j++){
      const x=edge[j].x*t,y=1.13+(edge[j].y-1.13)*t;
      apronPositions.push(x,y,apronZ(x,y));apronUV.push(x+.5,y);
      const gather=Math.exp(-(((y-1.35)/.15)**2))*Math.cos(x*43+(1.36-y)*4);
      const tone=.985-.094*binding+.023*gather;
      apronColors.push(tone,tone,tone);
      if(i<12&&j<edge.length-1){const n=i*edge.length+j;apronIndices.push(n,n+1,n+edge.length,n+1,n+edge.length+1,n+edge.length);}
    }
  }
  const apronGeo=new THREE.BufferGeometry();
  apronGeo.setAttribute('position',new THREE.Float32BufferAttribute(apronPositions,3));
  apronGeo.setAttribute('uv',new THREE.Float32BufferAttribute(apronUV,2));
  apronGeo.setAttribute('color',new THREE.Float32BufferAttribute(apronColors,3));
  apronGeo.setIndex(apronIndices);apronGeo.computeVertexNormals();
  const apronMat=mats.trim.clone();apronMat.side=THREE.DoubleSide;apronMat.vertexColors=true;apronMat.roughness=.98;apronMat.sheen=.16;
  mesh(apronGeo,apronMat,body).name='whale-maid-apron';
  const apronFrill=clothFrill((t,v)=>{
    const along=t*(edge.length-1),i=Math.min(edge.length-2,Math.floor(along));
    const p=edge[i].clone().lerp(edge[i+1],along-i),tangent=edge[i+1].clone().sub(edge[i]).normalize();
    const out=new THREE.Vector2(-tangent.y,tangent.x);
    if(out.dot(p.clone().sub(new THREE.Vector2(0,1.13)))<0)out.negate();
    const pleat=Math.sin(t*Math.PI*40),flare=1-.96*THREE.MathUtils.smoothstep(p.y,1.335,1.44);
    const width=flare*v*(.048+.006*pleat);
    const x=p.x+out.x*width,y=p.y+out.y*width;
    const lift=.006+flare*(.009*v+.016*(.55+.45*pleat)*Math.sin(v*Math.PI));
    return[x,y,apronZ(x,y)+lift];
  },body,20);
  apronFrill.name='apron-ruffle';
  line(edge.map(p=>[p.x*.94,1.13+(p.y-1.13)*.94,apronZ(p.x*.94,1.13+(p.y-1.13)*.94)+.0045]),.0023,'stitch',body,128);
  clothFrill((t,v)=>{const a=t*Math.PI*2,y=1.48+(v-.5)*.045,r=.255+.34*((1.56-y)/.79)**.88+.014;return[Math.sin(a)*r,y,Math.cos(a)*r*.84];},body,28);
  const emblem=new THREE.Group();emblem.name='apron-whale-emblem';emblem.position.set(.09,1.05,apronZ(.09,1.05)+.012);body.add(emblem);
  oval('hair',emblem,0,0,0,.084,.051,.008);oval('trim',emblem,-.015,-.023,.006,.058,.023,.004);oval('white',emblem,-.043,.011,.009,.006,.006,.002);
  for(const s of[-1,1])strand([[.058,0,0],[.09,.025,0],[.11+s*.025,.055,0]],[.012,.018,.002],'hair',emblem,.18);
  // Keep each stitch of the small whale over the same cloth surface, including
  // its curved fins. A single flat emblem plane cuts through the deeper folds.
  emblem.updateMatrixWorld(true);const emblemOrigin=apronZ(.09,1.05),emblemInverse=emblem.matrixWorld.clone().invert(),emblemPoint=new THREE.Vector3();emblem.traverse(part=>{if(!part.isMesh)return;const toEmblem=new THREE.Matrix4().multiplyMatrices(emblemInverse,part.matrixWorld),toPart=toEmblem.clone().invert(),positions=part.geometry.attributes.position;for(let i=0;i<positions.count;i++){emblemPoint.fromBufferAttribute(positions,i).applyMatrix4(toEmblem);emblemPoint.z+=apronZ(.09+emblemPoint.x,1.05+emblemPoint.y)-emblemOrigin;emblemPoint.applyMatrix4(toPart);positions.setXYZ(i,emblemPoint.x,emblemPoint.y,emblemPoint.z);}positions.needsUpdate=true;part.geometry.computeVertexNormals();part.geometry.computeBoundingBox();part.geometry.computeBoundingSphere();});
  for(const sign of[-1,1]){
    const x=sign*.43,y=.94,z=.35;
    for(const s of[-1,1]){line([[x,y,z],[x+s*.062,y+.042,z+.002],[x+s*.090,y+.025,z],[x+s*.040,y-.015,z],[x,y,z]],.0045,'gold',body);line([[x,y,z],[x+s*.025,y-.065,z],[x+s*.055,y-.09,z]],.004,'gold',body);}
    for(let i=0;i<3;i++){const a=sign*(.66+i*.12),r=.565;line([[Math.sin(a)*r,.805,Math.cos(a)*r*.84+.004],[Math.sin(a)*r,.838,Math.cos(a)*r*.84+.004]],.0025,'gold',body);}
  }
  for(const a of[-.94,-.3,.3,.94]){const r=.60,x=Math.sin(a)*r,z=Math.cos(a)*r*.84+.003;line([[x-.025,.808,z],[x,.825,z+.003],[x+.025,.808,z]],.0025,'gold',body);}
  const arms=[],forearms=[],handGestures=[],handGeometry=new THREE.SphereGeometry(1,28,20);
  for(const sign of[-1,1]){
    const arm=new THREE.Bone();arm.name=`companion-arm-${sign}`;arm.position.set(sign*.39,1.84,.015);body.add(arm);
    mesh(profileGeometry([[.035,.075,.078],[0,.115,.116],[-.08,.125,.120],[-.17,.10,.092],[-.22,.084,.080]]),'dress',arm);
    const forearm=new THREE.Bone();forearm.position.set(sign*.035,-.19,.02);forearm.rotation.x=-2.1;arm.add(forearm);
    mesh(profileGeometry([[.025,.084,.080],[-.06,.104,.095,sign*.015,0],[-.15,.094,.085,sign*.022,0],[-.23,.082,.076,sign*.025,0]]),'dress',forearm);
    mesh(profileGeometry([[-.19,.085,.080,sign*.025,0],[-.22,.085,.079,sign*.025,0],[-.25,.083,.077,sign*.025,0]]),'trim',forearm);
    const hand=new THREE.Group();hand.name='companion-hand';hand.position.set(sign*.025,-.295,.015);forearm.add(hand);
    const parts=[[0,0,0,.065,.079,.045,0],...Array.from({length:4},(_,finger)=>[(finger-1.5)*.028,-.028,.041,.014,.044-Math.abs(finger-1.5)*.006,.023,0]),[-sign*.055,.020,.040,.024,.043,.025,-sign*.4]],shapes=new THREE.InstancedMesh(handGeometry,mats.skin,parts.length),part=new THREE.Object3D();
    shapes.name='companion-hand-shapes';shapes.castShadow=shapes.receiveShadow=true;
    parts.forEach(([x,y,z,sx,sy,sz,rz],index)=>{part.position.set(x,y,z);part.scale.set(sx,sy,sz);part.rotation.set(0,0,rz);part.updateMatrix();shapes.setMatrixAt(index,part.matrix);});
    shapes.computeBoundingBox();shapes.computeBoundingSphere();hand.add(shapes);
    const opened=parts.map((p,index)=>{if(index===0)return p;if(index===5)return[-sign*.075,-.015,.018,.020,.048,.020,-sign*.65];const f=index-1;return[(f-1.5)*.034,-.095+Math.abs(f-1.5)*.010,.015,.013,.071-Math.abs(f-1.5)*.008,.018,(f-1.5)*.035];});handGestures.push({hand,shapes,part,rest:parts,opened,amount:0});
    clothFrill((t,v)=>{const a=t*Math.PI*2,r=.083+.012*v+.0025*Math.cos(a*12)*v;return[sign*.025+Math.sin(a)*r,-.247-.034*v+.004*Math.cos(a*12)*v,Math.cos(a)*r*.92];},forearm,12);
    for(const y of[-.06,-.10])line([[-.075,y,.04],[0,y-.007,.102],[.075,y,.04]],.002,'fold',forearm);
    arm.rotation.z=sign*.07;arms.push(arm);forearms.push(forearm);
  }
  function poseHands(seat,greeting=null){
    handGestures.forEach((gesture,index)=>{
      const {hand,shapes,part,rest,opened}=gesture,wave=index===1?greeting:null;
      const relaxed=seat*(1-(wave?.arm??0));
      const {pitch,roll}=SEATED_WRIST_REST[index];
      hand.rotation.x=pitch*relaxed;
      hand.rotation.z=roll*relaxed+(wave?.wrist??0);
      const amount=THREE.MathUtils.lerp(.44*relaxed,1,wave?.fingers??0);
      const value=amount>=1e-5?amount:0,previous=gesture.amount;
      if(value===previous||(value!==0&&Math.abs(value-previous)<1e-5))return;
      gesture.amount=value;
      rest.forEach((pose,i)=>{
        const target=opened[i],v=value===0?pose:pose.map((n,k)=>THREE.MathUtils.lerp(n,target[k],value));
        part.position.set(v[0],v[1],v[2]);part.scale.set(v[3],v[4],v[5]);part.rotation.set(0,0,v[6]);
        part.updateMatrix();shapes.setMatrixAt(i,part.matrix);
      });
      shapes.instanceMatrix.needsUpdate=true;shapes.computeBoundingBox();shapes.computeBoundingSphere();
    });
  }
  const head=new THREE.Group();head.name='companion-head';head.position.set(0,2.31,.015);head.scale.set(1.09,1.03,1.02);body.add(head);
  oval('hairShade',head,0,-.53,-.25,.39,.46,.15);
  const face=mesh(faceGeometry(),'face',head);
  face.name='companion-face-surface';
  face.receiveShadow=false;
  for(const sign of[-1,1])oval('skin',head,sign*.505,-.12,.03,.062,.10,.045);
  // Soft crown and individually tapered fringe, leaving both eyes readable.
  colorHair(createCrownHair(),'hair',head,hairRibbonTone,crownHair);
  strand([[.05,.52,.17],[.10,.34,.48],[.10,.11,.525],[.04,-.045,.53]],[.033,.132,.080,.0015],'hair',head,.20);
  strand([[-.005,.51,.19],[-.07,.30,.49],[-.06,.08,.535],[-.11,-.07,.52]],[.025,.098,.068,.0015],'hair',head,.20);
  strand([[-.03,.51,.15],[-.17,.35,.42],[-.23,.10,.49],[-.17,-.035,.51]],[.025,.112,.082,.0015],'hair',head,.21);
  strand([[.11,.49,.15],[.30,.32,.37],[.34,.06,.40],[.27,-.13,.44]],[.025,.110,.082,.0015],'hair',head,.22);
  for(const sign of[-1,1])strand([[sign*.26,.40,.10],[sign*.43,.16,.24],[sign*.43,-.16,.32],[sign*.38,-.27,.40],[sign*.49,-.24,.35]],[.025,.13,.11,.042,.002],'hair',head,.35);
  const locks=[];
  for(const sign of[-1,1]){
    const lock=new THREE.Group();lock.name=`companion-hair-${sign}`;lock.position.fromArray(sideHairProfile(sign,0).root);head.add(lock);
    for(let i=0;i<3;i++){
      const profile=sideHairProfile(sign,i);strand(profile.points,profile.widths,i===2?'hairShade':'hair',lock,profile.depth,sideHairTone);
    }locks.push(lock);
  }
  // Full curls with a deep-blue to sea-blue gradient at the ends.
  colorHair(createBackDrape(),'hair',head,hairRibbonTone);
  strand([[.06,.52,-.05],[.04,.75,-.03],[-.16,.76,0],[-.33,.64,.035]],[.029,.041,.035,.001],'hair',head,.35);
  // A white pleated maid headdress follows the crown rather than floating above it.
  const bonnet=[];for(let i=0;i<=40;i++){const a=i/40*Math.PI;bonnet.push([Math.cos(a)*.603,Math.sin(a)*.603,.01]);}line(bonnet,.026,'trim',head);
  clothFrill((t,v)=>{const a=.04+t*(Math.PI-.08),r=.60+.115*v+.008*Math.cos(t*Math.PI*28)*v;return[Math.cos(a)*r,Math.sin(a)*r,.01+.032*Math.sin(t*Math.PI*28)*v];},head,14);
  bow(head,.51,.25,.36,1.05);
  // Whale fins replace the previous small human ears in the silhouette.
  for(const sign of[-1,1]){
    const finShape=new THREE.Shape();finShape.moveTo(0,.11);finShape.bezierCurveTo(sign*.06,.07,sign*.13,-.06,sign*.29,-.12);finShape.quadraticCurveTo(sign*.17,-.20,-sign*.015,-.07);finShape.closePath();
    silhouette(finShape,'hairShade',head,sign*.49,-.035,-.025,.05);
    const edgePoints=[[sign*.50,-.12,.01],[sign*.59,-.19,.01],[sign*.70,-.18,.01],[sign*.78,-.15,.01]];line(edgePoints,.013,'trim',head);
  }
  const eyes=[],brows=[];
  for(const sign of[-1,1]){
    const cx=sign*.225,cy=-.085,eye=new THREE.Group();eye.name='companion-eye';eye.position.set(cx,cy,0);head.add(eye);const surface=mesh(eyePatch(cx,cy,sign),'eye',eye);
    const contour=eyeOutline(sign),upper=contour.slice(0,33).map(p=>[p.x,p.y,faceZ(cx+p.x,cy+p.y)+.014]);strand(upper,[.004,.014,.017,.006],'ink',eye,.5);
    line([[sign*.14,.08,faceZ(cx+sign*.14,cy+.08)+.016],[sign*.19,.125,faceZ(cx+sign*.19,cy+.125)+.016]],.007,'ink',eye);
    const parts=eye.children.map(part=>{const p=part.geometry.attributes.position,base=p.array.slice(),offset=[];for(let i=0;i<p.count;i++)offset.push(p.getZ(i)-faceZ(cx+p.getX(i),cy+p.getY(i)));return{part,base,offset};});
    const lidPoints=Array.from({length:21},(_,i)=>{const x=-.15+i*.015,y=eyelidCrease(x,0);return[x,y,faceZ(cx+x,cy+y)+.017];});
    const lid=line(lidPoints,.008,new THREE.MeshBasicMaterial({color:0x203552}),eye),lidBase=lid.geometry.attributes.position.array.slice(),lidOffset=[];
    for(let i=0;i<lidBase.length;i+=3)lidOffset.push(lidBase[i+2]-faceZ(cx+lidBase[i],cy+lidBase[i+1]));lid.visible=false;
    eyes.push({group:eye,surface,parts,cx,cy,lid,lidBase,lidOffset});
    const brow=[.11,.17,.23,.30,.34].map((x,i)=>{const y=.13+Math.sin(i/4*Math.PI)*.016;return [sign*x,y,faceZ(sign*x,y)+.009];});const browMesh=line(brow,.006,'hairShade',head);brows.push({mesh:browMesh,base:browMesh.geometry.attributes.position.array.slice()});
  }
  const mouthMat=new THREE.MeshBasicMaterial({color:0xb85e62}),tongueMat=new THREE.MeshBasicMaterial({color:0xefaaa0});
  function mouthPart(material,name){
    const positions=[],indices=[],rings=6,sides=40;
    for(let r=0;r<=rings;r++)for(let j=0;j<=sides;j++){const a=j/sides*Math.PI*2;positions.push(Math.cos(a)*r/rings,Math.sin(a)*r/rings,0);if(r<rings&&j<sides){const n=r*(sides+1)+j;indices.push(n,n+sides+1,n+1,n+1,n+sides+1,n+sides+2);}}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));g.setIndex(indices);g.computeVertexNormals();const m=mesh(g,material,head);m.name=name;return{mesh:m,base:g.attributes.position.array.slice()};
  }
  const mouth=mouthPart(mouthMat,'companion-smile'),tongue=mouthPart(tongueMat,'companion-tongue'),tooth=mouthPart(new THREE.MeshBasicMaterial({color:0xfffafa}),'companion-tooth');
  const cheekMat=new THREE.MeshBasicMaterial({color:0xf2a1ae,transparent:true,opacity:.34});
  const cheeks=[];for(const sign of[-1,1]){const cheek=oval(cheekMat,head,sign*.33,-.235,faceZ(sign*.33,-.235)+.007,.085,.034,.003);cheek.rotation.y=sign*.48;cheeks.push(cheek);}
  const facePaints=[mouthMat,tongueMat,tooth.mesh.material,cheekMat].map(({color})=>({color,base:color.clone()}));
  let sunVisibility;
  function setSunVisibility(value,dt=0){
    const target=Number.isFinite(value)?THREE.MathUtils.clamp(value,0,1):1;
    const seconds=Number.isFinite(dt)?THREE.MathUtils.clamp(dt,0,.1):0;
    const blended=sunVisibility===undefined?target:THREE.MathUtils.damp(sunVisibility,target,8,seconds);
    const next=Math.abs(blended-target)<.001?target:blended;
    if(next===sunVisibility)return next;
    sunVisibility=next;
    const shade=1-sunVisibility;
    // A soft landscape shadow over the face and its painted features avoids
    // applying the island's coarse caster map to individual hair strands.
    mats.face.color.setScalar(1-.24*shade);
    mats.face.emissiveIntensity=FACE_AMBIENT-.022*shade;
    mats.eye.color.setScalar(1-.30*shade);
    for(const {color,base} of facePaints)color.copy(base).multiplyScalar(1-.22*shade);
    return next;
  }
  const tail=new THREE.Group();tail.name='companion-whale-tail';tail.position.set(0,.85,-.34);body.add(tail);
  strand([[0,0,0],[.18,-.16,-.28],[.50,-.03,-.57],[.66,.20,-.73],[.69,.44,-.78]],[.11,.15,.14,.10,.065],'hairShade',tail,.85);
  strand([[.01,-.065,-.02],[.18,-.22,-.28],[.50,-.09,-.57],[.66,.14,-.73]],[.038,.065,.055,.001],'hairLight',tail,.5);
  const fluke=new THREE.Shape();fluke.moveTo(0,-.045);fluke.bezierCurveTo(-.09,-.03,-.13,.21,-.07,.34);fluke.bezierCurveTo(.08,.33,.08,.19,.04,.07);fluke.bezierCurveTo(.16,.11,.32,.01,.35,-.10);fluke.bezierCurveTo(.19,-.17,.07,-.12,0,-.045);fluke.closePath();silhouette(fluke,'hairShade',tail,.69,.44,-.78,.08);
  const waistBack=skirtSurfacePoint(Math.PI,.09);
  const ribbon=bow(body,0,waistBack.y,waistBack.z-.019,1.05);ribbon.rotation.y=Math.PI;
  // Move clothing with the torso and pelvis around their actual joint heights.
  const upperBody=new THREE.Bone();upperBody.name='companion-upper-body';upperBody.position.y=1.48;
  const lowerBody=new THREE.Bone();lowerBody.name='companion-lower-body';lowerBody.position.y=1.02;
  for(const child of [...body.children]){
    const upper=child===head||arms.includes(child)||child.name==='tailored-dress-bodice'||new THREE.Box3().setFromObject(child).min.y>=1.50;
    const parent=upper?upperBody:lowerBody;child.position.y-=parent.position.y;parent.add(child);
  }
  body.add(lowerBody,upperBody);
  const pelvis=new THREE.Bone();pelvis.name='companion-pelvis';pelvis.position.y=1.02;
  for(const {hip}of legs){hip.position.y-=1.02;pelvis.add(hip);}group.add(pelvis);
  const poseRoot=new THREE.Group();poseRoot.name='companion-greeting-turn';for(const child of [...group.children])poseRoot.add(child);group.add(poseRoot);
  for(const brow of brows){brow.offset=[];for(let i=0;i<brow.base.length;i+=3)brow.offset.push(brow.base[i+2]-faceZ(brow.base[i],brow.base[i+1]));}
  function refreshGeometry(geometry){geometry.attributes.position.needsUpdate=true;geometry.boundingBox=null;geometry.boundingSphere=null;}
  function poseMouth(part,cx,cy,rx,ry,lift,smile=0){
    const p=part.mesh.geometry.attributes.position;
    for(let i=0;i<p.count;i++){const x=cx+part.base[i*3]*rx,y=cy+part.base[i*3+1]*ry+smile*((x/.10)**2-.35);p.setXYZ(i,x,y,faceZ(x,y)+lift);}refreshGeometry(part.mesh.geometry);
  }
  function applyFace(e){
    group.userData.expression=e.name;
    eyes.forEach((eye,eyeIndex)=>{
      const {surface,parts,cx,cy,lid,lidBase,lidOffset}=eye;
      const openness=e.eyes[eyeIndex],closure=1-Math.min(1,openness);
      lid.visible=openness<=.105;
      for(const {part}of parts)part.visible=!lid.visible;
      // Gaze moves the iris texture independently of the aperture. Curvature
      // only affects the open geometry while the upper lid is closing.
      const apertureMood=closure>0?e.happy:0;
      if(!lid.visible&&(eye.aperture!==openness||eye.apertureMood!==apertureMood)){
        for(const {part,base,offset}of parts){
          const {position,uv}=part.geometry.attributes;
          for(let i=0;i<position.count;i++){
            const x=base[i*3],nextY=base[i*3+1]*openness+eyelidCrease(x,e.happy)*closure;
            position.setXYZ(i,x,nextY,faceZ(cx+x,cy+nextY)+offset[i]);
            // Keep eye colour fixed to the face as the aperture closes over it.
            if(part===surface)uv.setY(i,.5+nextY/EYE_TEXTURE_HEIGHT);
          }
          if(part===surface)uv.needsUpdate=true;
          refreshGeometry(part.geometry);
        }
        eye.aperture=openness;
        eye.apertureMood=apertureMood;
      }
      if(lid.visible&&eye.creaseMood!==e.happy){const p=lid.geometry.attributes.position;
        for(let i=0;i<p.count;i++){const x=lidBase[i*3],y=lidBase[i*3+1]+eyelidCrease(x,e.happy)-eyelidCrease(x,0);p.setXYZ(i,x,y,faceZ(cx+x,cy+y)+lidOffset[i]);}refreshGeometry(lid.geometry);
        eye.creaseMood=e.happy;
      }
    });
    mats.eye.map?.offset.set(e.gazeX,e.gazeY);
    for(const {mesh,base,offset}of brows){const p=mesh.geometry.attributes.position;
      for(let i=0;i<p.count;i++){const x=base[i*3],y=base[i*3+1]+e.brow*.025+e.happy*.008;p.setXYZ(i,x,y,faceZ(x,y)+offset[i]);}refreshGeometry(mesh.geometry);
    }
    const cy=-.305,rx=.085*e.mouthWidth,ry=.006+.048*e.mouthOpen,smile=.010+.015*e.happy;
    const tongueAmount=THREE.MathUtils.smoothstep(e.mouthOpen,.28,.46),toothAmount=THREE.MathUtils.smoothstep(e.mouthOpen,.52,.62);
    poseMouth(mouth,0,cy,rx,ry,.012,smile);
    poseMouth(tongue,0,cy-.021*e.mouthOpen,.061*e.mouthWidth*tongueAmount,.024*e.mouthOpen*tongueAmount,.018,smile);
    poseMouth(tooth,-.022*e.mouthWidth,cy+.035*e.mouthOpen,.026*e.mouthWidth*toothAmount,.007*e.mouthOpen*toothAmount,.021,smile);
    tongue.mesh.visible=tongueAmount>0;
    tooth.mesh.visible=toothAmount>0;
    cheekMat.opacity=e.blush;
    cheeks.forEach(cheek=>{cheek.position.y=-.235+e.happy*.012;cheek.position.z=faceZ(cheek.position.x,cheek.position.y)+.007;});
  }
  // Expression vertices and visibility are updated independently of the rig.
  for(const eye of eyes){for(const {part}of eye.parts)part.geometry.userData.cpuDeformed=true;eye.lid.geometry.userData.cpuDeformed=true;}
  for(const {mesh}of brows)mesh.geometry.userData.cpuDeformed=true;
  for(const part of [mouth,tongue,tooth])part.mesh.geometry.userData.cpuDeformed=true;
  // Merge fixed detail within its moving parent before creating garment/hair
  // morph targets. Face geometry and every animated group stay independent.
  for(const parent of [lowerBody,upperBody,...forearms,...legs.map(leg=>leg.ankle)])batchStaticChildren(parent);
  const [backHair]=batchStaticChildren(head,{include:part=>part.material===gradientHair});
  for(const lock of locks)batchStaticChildren(lock,{include:part=>part.material===gradientHair});
  group.updateMatrixWorld(true);
  for(const leg of legs)leg.skin=bindLegSkin(leg.skin,leg.hip,leg.shin,leg.ankle);
  const clothMorph=bindPoseMorph(lowerBody,mesh=>{
    let node=mesh;
    while(node&&node!==lowerBody){if(node===tail)return false;node=node.parent;}
    return true;
  },seatedGarmentPoint,{
    heightOffset:1.02,boundsPadding:.08,
    additional:[
      (x,y,z)=>drapedGarmentPoint(x,y,z,GARMENT_DRAPE_REACH,0),
      (x,y,z)=>drapedGarmentPoint(x,y,z,0,GARMENT_DRAPE_REACH),
    ],
  });
  const hairMorph=bindPoseMorph(head,mesh=>mesh!==backHair&&(mesh.material===gradientHair||mesh.material===mats.hairShade),seatedHairPoint,{normalFix:smoothStrandSeams});
  const backMorph=bindPoseMorph(head,mesh=>mesh===backHair,seatedHairPoint,{
    boundsPadding:.10,
    normalFix(geometry,rest){smoothStrandSeams(geometry);if(rest)keepHairRootNormals(geometry,rest);},
    additional:[
      (x,y,z)=>swayHairPoint(x,y,z,HAIR_SWAY_REACH,0),
      (x,y,z)=>swayHairPoint(x,y,z,0,HAIR_SWAY_REACH),
    ],
  });
  function poseHair(seat,side=0,fore=0){
    const free=(1-seat)/HAIR_SWAY_REACH;
    hairMorph.set(seat);
    backMorph.set(seat,side*free,fore*free);
  }
  const layers=createMotionLayers(group,arms,forearms);group.animations=layers.clips;group.userData.rig='skeletal-ik';
  let seated=0,lastHeading=null,faceInterval=detail==='lite'?1/18:1/30;
  const reaction=createCompanionReaction();
  const gait=createGait({getReducedMotion}),secondary=createSecondaryMotion();
  const footsteps=createFootsteps({groundHeight}),axisX=new THREE.Vector3(1,0,0),axisY=new THREE.Vector3(0,1,0),axisZ=new THREE.Vector3(0,0,1),jointQuaternion=new THREE.Quaternion(),footMatrix=new THREE.Matrix4(),footQuaternion=new THREE.Quaternion(),footRight=new THREE.Vector3(),footUp=new THREE.Vector3(),footForward=new THREE.Vector3();
  let phase=0,blend=0,faceElapsed=0,eyeTurn=0,headTurn=0,shoulderTurn=0,eyePitch=0,headPitch=0,hadSeatFeet=false,lastStep=null;
  const eyeCenterZ=faceZ(eyes[0].cx,eyes[0].cy)+.013;
  function getEyePosition(target){return head.localToWorld(target.set(0,eyes[0].cy,eyeCenterZ));}
  let lastReducedMotion=getReducedMotion();applyFace(sampleExpression(0,null,lastReducedMotion));
  function poseTail(seat,yaw=0,pitch=0){
    tail.scale.setScalar(1-.14*seat);
    tail.position.set(0,.85-1.02+.22*seat,-.34+.08*seat);
    tail.rotation.set(-.15*seat+pitch,-1.15*seat+yaw,.12*seat);
  }
  function update(dt,distance,time,paused=false,movement={}){
    const reducedMotion=getReducedMotion();
    if(reducedMotion!==lastReducedMotion){lastReducedMotion=reducedMotion;applyFace(sampleExpression(time,null,reducedMotion));faceElapsed=0;if(reducedMotion){poseHands(seated);layers.update(0,phase,blend,seated,0,true,false,lastStep?.direction);eyeTurn=headTurn=shoulderTurn=eyePitch=headPitch=0;secondary.reset();upperBody.rotation.set(0,0,0);head.rotation.set(0,0,0);poseTail(seated);clothMorph.set(seated);poseHair(seated);locks.forEach(lock=>lock.rotation.set(0,0,0));group.userData.motion=seated>.5?'sit':blend>.12?'stop':'idle';}}
    if(paused){group.userData.reaction=reaction.step(0,{paused:true,reduced:reducedMotion});return;}
    // Sitting owns fixed external contacts. Start the ordinary planner at the
    // final standing position when it takes over, rather than reusing a hidden
    // walking phase that advanced during the sit/rise movement.
    if(hadSeatFeet&&!movement.seatFeet)footsteps.reset({worldHip:pelvis.position.y+groundHeight(movement.x,movement.z)});hadSeatFeet=!!movement.seatFeet;
    const stepDistance=hadSeatFeet?0:distance,walk=gait.step(dt,stepDistance,movement),step=footsteps.step(dt,stepDistance,movement);lastStep=step;phase=step?.phase||0;blend=walk.blend;
    const motion=reducedMotion?0:1;
    const sitTarget=movement.pose==='sit'?1:0;seated=Number.isFinite(movement.seatBlend)?movement.seatBlend:reducedMotion?sitTarget:THREE.MathUtils.damp(seated,sitTarget,9,dt);if(Math.abs(seated-sitTarget)<.001)seated=sitTarget;
    const react=reaction.step(dt,{moving:stepDistance>.0005||Math.abs(movement.speed||0)>.06,settled:!!step&&!hadSeatFeet&&!step.moving&&!step.adjusting&&step.feet.every(f=>f.planted)&&Math.abs(pelvis.position.y-(step?.hipHeight??1.02))<.015,seated,transitioning:(seated>.001&&seated<.999)||(hadSeatFeet&&movement.pose!=='sit'),reduced:reducedMotion});
    group.userData.reaction=react;const expression=sampleExpression(time,react.phase==='playing'?react.age:null,reducedMotion,{kind:react.kind??'greeting',strength:react.amount,moving:blend});
    const turnRate=lastHeading===null||!dt?0:Math.atan2(Math.sin((movement.heading||0)-lastHeading),Math.cos((movement.heading||0)-lastHeading))/dt;lastHeading=movement.heading||0;
    // Rock the torso toward the supporting shoe around the waist seam.
    // The pelvis and the leg solver continue to own the planted contacts.
    const [leftFoot,rightFoot]=step.feet;
    const supportX=hadSeatFeet||leftFoot.planted===rightFoot.planted?0:(leftFoot.planted?leftFoot:rightFoot).x;
    const follow=secondary.step(dt,{speed:movement.speed??0,turnRate,phase,blend,seated,supportX,reduced:reducedMotion});
    const shoulderRoll=THREE.MathUtils.clamp(follow.shoulderRoll+follow.supportRoll,-.055,.055);
    layers.update(dt,phase,blend,seated,turnRate,reducedMotion,step.rephased,step.direction);
    group.userData.motion=seated>.5?'sit':react.phase==='playing'&&react.amount>.02?(react.kind==='greeting'?'wave':'celebrate'):Math.abs(turnRate)>.3&&blend<.1?'turn':step.adjusting||blend>.12?(distance>.0003?'walk':'stop'):'idle';
    // The eyes lead on a pivot as well as a greeting. Let the greeting
    // take over their attention while the feet keep their existing contacts.
    const greetingWeight=react.kind==='greeting'&&react.phase==='playing'?react.amount:0;
    const side=Math.sin(react.yaw)*greetingWeight;
    // Track the lens above or below the eyes. Prevent steep head angles at
    // wide camera views or when the camera is behind the character.
    const pitch=THREE.MathUtils.clamp(react.pitch,-.29,.29)*Math.max(0,Math.cos(react.yaw))*greetingWeight;
    const turnFocus=THREE.MathUtils.clamp(turnRate*.028,-.056,.056)*(1-seated)*(1-react.amount)*motion;
    const greetingFocus=THREE.MathUtils.clamp(side*1.55,-1,1)*.064;
    eyeTurn=THREE.MathUtils.damp(eyeTurn,turnFocus+greetingFocus,22,dt);
    headTurn=THREE.MathUtils.damp(headTurn,side*.55,10,dt);
    shoulderTurn=THREE.MathUtils.damp(shoulderTurn,side*.23*(1-seated*.55),6,dt);
    eyePitch=THREE.MathUtils.damp(eyePitch,pitch*.20,22,dt);
    headPitch=THREE.MathUtils.damp(headPitch,pitch*.68,10,dt);
    expression.gazeX-=eyeTurn;
    expression.gazeY-=eyePitch;
    const freeCloth=(1-seated)/GARMENT_DRAPE_REACH;
    poseRoot.rotation.y=0;
    clothMorph.set(seated,follow.clothX*freeCloth,follow.clothZ*freeCloth);
    poseHair(seated,-1.45*follow.hairYaw,-1.65*follow.hairPitch+.008*Math.sin(phase-.4)*blend*motion);
    pelvis.position.x=0;pelvis.rotation.set(0,0,0);pelvis.position.y=THREE.MathUtils.lerp(movement.seatFeet?1.02:step?.hipHeight||1.02,.66,seated);
    legs.forEach(({hip,shin,ankle},i)=>{
      if(step||seated>0){const base=step?.feet[i]||{x:i===0?-.19:.19,y:.24,z:0,yaw:0},contact=movement.seatFeet?.[i],heading=movement.heading||0,dx=contact?contact.x-movement.x:0,dz=contact?contact.z-movement.z:0,target={x:base.x,y:THREE.MathUtils.lerp(base.y,.24,seated),z:THREE.MathUtils.lerp(base.z,.5,seated),yaw:THREE.MathUtils.lerp(base.yaw,0,seated)},pose=solveLeg(contact?{x:Math.cos(heading)*dx-Math.sin(heading)*dz,z:Math.sin(heading)*dx+Math.cos(heading)*dz,y:.24+groundHeight(contact.x,contact.z)-groundHeight(movement.x,movement.z)}:target,hip.position.x,pelvis.position.y);hip.quaternion.setFromAxisAngle(axisZ,pose.roll).multiply(jointQuaternion.setFromAxisAngle(axisX,pose.pitch));shin.rotation.x=pose.knee;ankle.quaternion.copy(hip.quaternion).multiply(shin.quaternion).invert();
        if(base.surface&&!contact&&seated===0){const {right,normal,forward}=base.surface;footRight.set(right.x,right.y,right.z);footUp.set(normal.x,normal.y,normal.z);footForward.set(forward.x,forward.y,forward.z);footQuaternion.setFromRotationMatrix(footMatrix.makeBasis(footRight,footUp,footForward));ankle.quaternion.multiply(jointQuaternion.setFromAxisAngle(axisY,-heading).multiply(footQuaternion));}
        else ankle.quaternion.multiply(jointQuaternion.setFromAxisAngle(axisY,target.yaw));
      }
      else{hip.rotation.set(0,0,0);shin.rotation.x=0;ankle.rotation.set(0,0,0);}
    });
    lowerBody.position.set(0,pelvis.position.y,0);lowerBody.rotation.set(0,0,0);
    upperBody.position.set(0,1.48+(pelvis.position.y-1.02)*(movement.seatFeet?THREE.MathUtils.lerp(.4,1,seated):1)+walk.bob*(1-seated),0);
    upperBody.rotation.set(follow.shoulderPitch,shoulderTurn*motion+follow.shoulderYaw,shoulderRoll);
    group.userData.footContacts=step?.feet.map(f=>({x:f.worldX,z:f.worldZ,yaw:(movement.heading||0)+f.yaw,surface:f.surface,planted:f.planted,lift:f.lift}))||[];
    body.position.y=Math.sin(time*1.5)*.006*(1-blend)*motion;
    head.rotation.set((Math.sin(phase*2)*.003*blend-headPitch)*motion,(Math.sin(time*.5)*.025*(1-blend)+headTurn)*motion+follow.headYaw,(Math.sin(time*.75)*.015*(1-blend)+expression.tilt)*motion-shoulderRoll*.58);
    locks.forEach((lock,i)=>{lock.rotation.x=(Math.sin(time*1.2+i)*.008+Math.sin(phase-.35)*.006*blend)*motion+follow.hairPitch;lock.rotation.y=follow.hairYaw*(i===0?.94:1);lock.rotation.z=0;});
    ribbon.rotation.z=Math.sin(time*1.7)*.025*motion;
    const tailYaw=follow.tailYaw+(Math.sin(time*1.5)*.025+Math.sin(phase-.65)*.025*blend)*motion*(1-seated);
    const tailPitch=follow.tailPitch+Math.sin(time*1.1)*.012*motion;
    poseTail(seated,tailYaw,tailPitch);
    faceElapsed+=dt;if(faceElapsed>=faceInterval&&!reducedMotion){applyFace(expression);faceElapsed%=faceInterval;}
    const greeting=react.kind==='greeting'&&react.amount>0&&motion?sampleGreetingGesture(react.age,react.amount):null;
    poseHands(seated,greeting);
    if(greeting){
      arms[1].rotation.z=THREE.MathUtils.lerp(arms[1].rotation.z,1.75,greeting.arm);
      arms[1].rotation.x=THREE.MathUtils.lerp(arms[1].rotation.x,-.2,greeting.arm);
      forearms[1].rotation.x=THREE.MathUtils.lerp(forearms[1].rotation.x,-.8,greeting.arm);
    }else if(react.amount>0&&motion){
      arms.forEach((arm,i)=>{
        arm.rotation.z=THREE.MathUtils.lerp(arm.rotation.z,(i===0?-1:1)*.14,react.amount);
        forearms[i].rotation.x=THREE.MathUtils.lerp(forearms[i].rotation.x,-1.95,react.amount);
      });
    }
  }
  function resetMotion(){
    footsteps.reset();
    gait.reset();
    layers.reset();
    secondary.reset();
    reaction.reset();
    poseHands(0);
    group.userData.reaction=reaction.snapshot();
    hadSeatFeet=false;
    lastStep=null;
    sunVisibility=undefined;
    phase=blend=seated=0;
    faceElapsed=faceInterval;
    clothMorph.set(0);
    poseHair(0);
    poseRoot.rotation.y=0;
    lastHeading=null;
    eyeTurn=headTurn=shoulderTurn=eyePitch=headPitch=0;
  }
  return {group,update,getEyePosition,setSunVisibility,isSettled:()=>!!lastStep&&!hadSeatFeet&&!lastStep.moving&&!lastStep.adjusting&&lastStep.feet.every(f=>f.planted)&&Math.abs(pelvis.position.y-lastStep.hipHeight)<.015,setDetail(value){faceInterval=value==='lite'?1/18:1/30;},resetMotion,getReaction:reaction.snapshot,react(kind,aim=0){if(getReducedMotion())return false;const accepted=reaction.request(kind,aim);group.userData.reaction=reaction.snapshot();if(accepted)faceElapsed=1/30;return accepted;},pet(aim=0){return this.react('greeting',aim);}};
}

