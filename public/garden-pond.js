import * as THREE from './vendor/three.module.js';
import {random} from './natural-materials.js?v=assets-v4312';
import {createGrassTuftGeometry} from './meadow-grass.js';
import {createCoastalRockProfiles} from './coastal-rocks.js';
import {petalGeometry} from './plant-geometry.js?v=assets-v4312';
import {GARDEN_POND,POND_SILT_GLSL,pondBankPoint} from './pond-site.mjs';

const WATER_RADIUS=1.16,DEPTH_SIZE=64,DEPTH_OFFSET=.05,DEPTH_SPAN=.27;

function pondBedDepthTexture(height){
 const {x,z,radiusX,radiusZ,waterY}=GARDEN_POND;
 const pixels=new Uint8Array(DEPTH_SIZE*DEPTH_SIZE);
 const coordinate=i=>((i+.5)/DEPTH_SIZE*2-1)*WATER_RADIUS;
 for(let row=0;row<DEPTH_SIZE;row++)for(let column=0;column<DEPTH_SIZE;column++){
  const ground=height(x+coordinate(column)*radiusX,z+coordinate(row)*radiusZ);
  const encoded=THREE.MathUtils.clamp((waterY-ground+DEPTH_OFFSET)/DEPTH_SPAN,0,1);
  pixels[row*DEPTH_SIZE+column]=Math.round(encoded*255);
 }
 const texture=new THREE.DataTexture(pixels,DEPTH_SIZE,DEPTH_SIZE,THREE.RedFormat);
 texture.name='garden-pond-bed-depth';
 texture.minFilter=texture.magFilter=THREE.LinearFilter;
 texture.needsUpdate=true;
 return texture;
}

function createPondWater(reflection,height){
 const {x,z,radiusX,radiusZ,waterY}=GARDEN_POND;
 const geometry=new THREE.CircleGeometry(WATER_RADIUS,64);
 // The ground mesh still sets the waterline. These samples only shade the
 // material, using the same triangulated height as the bank geometry.
 const bedDepth=pondBedDepthTexture(height);
 const material=new THREE.ShaderMaterial({
  transparent:true,
  uniforms:{...reflection,time:{value:0},bedDepth:{value:bedDepth}},
  vertexShader:/* glsl */`
    varying vec2 vBasin;
    varying vec3 vWorld;
    void main(){
      vBasin=position.xy;
      vec4 world=modelMatrix*vec4(position,1.);
      vWorld=world.xyz;
      gl_Position=projectionMatrix*viewMatrix*world;
    }
  `,
  fragmentShader:/* glsl */`
    uniform float time;
    uniform sampler2D skyMap;
    uniform sampler2D bedDepth;
    uniform float skyRotation;
    varying vec2 vBasin;
    varying vec3 vWorld;
    ${POND_SILT_GLSL}
    void main(){
      vec3 eye=normalize(cameraPosition-vWorld);
      vec2 p=vWorld.xz;
      // Local Y maps to negative world Z when the water disk lies flat.
      vec2 bedUv=vec2(vBasin.x,-vBasin.y)/${2*WATER_RADIUS}+.5;
      float depth=max(0.,texture2D(bedDepth,bedUv).r*${DEPTH_SPAN}-${DEPTH_OFFSET});
      float bed=1.-smoothstep(.018,.123,depth);
      // Bend the travelling ripples through a broad gust and shelter the shallows.
      // Slopes of the same wave phases drive both the reflected sky and the glint.
      vec2 basin=p-vec2(${x.toFixed(2)},${z.toFixed(2)});
      const vec2 gustDirection=vec2(1.23,-1.61);
      const vec2 windDirection=vec2(4.3,5.1);
      const vec2 crossDirection=vec2(9.4,-7.2);
      float gustPhase=dot(basin,gustDirection)+time*.26;
      float gustCurve=sin(gustPhase);
      vec2 bend=cos(gustPhase)*gustDirection;
      float windPhase=dot(basin,windDirection)+1.26*gustCurve-time*1.14;
      float crossPhase=dot(basin,crossDirection)-.84*gustCurve+time*.79;
      float exposure=(1.-bed)*(.77+.23*gustCurve);
      vec2 slope=(windDirection+1.26*bend)*(.0049*cos(windPhase));
      slope+=(crossDirection-.84*bend)*(.0015*cos(crossPhase));
      slope*=exposure;
      vec3 normal=normalize(vec3(-slope.x,1.,-slope.y));
      vec3 silt=mix(vec3(.081,.105,.093),vec3(.139,.162,.141),pondSilt(p));
      vec3 color=mix(vec3(.036,.124,.146),silt,bed);
      vec3 reflected=reflect(-eye,normal);
      float a=-skyRotation;
      reflected.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*reflected.xz;
      vec2 uv=vec2(atan(reflected.z,reflected.x)/6.283185+.5,asin(clamp(reflected.y,-1.,1.))/3.141592+.5);
      float fresnel=pow(1.-max(dot(eye,normal),0.),3.);
      float reflectedSky=.12+.88*smoothstep(.002,.109,depth);
      color=mix(color,texture2D(skyMap,uv,2.5).rgb,(.15+.40*fresnel)*reflectedSky);
      float glint=max(0.,dot(slope,vec2(.60,-.80))-.012)*(.26+.30*fresnel);
      vec3 sheen=vec3(.66,.82,.88)*glint;
      // Let the real damp ground and partly submerged stones show in the
      // first few centimetres. The existing depth buffer still clips dry land.
      float coverage=mix(fresnel*.12,1.,smoothstep(.001,.056,depth));
      gl_FragColor=vec4(color+sheen,coverage);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `,
 });
 material.addEventListener('dispose',()=>bedDepth.dispose());
 const water=new THREE.Mesh(geometry,material);
 water.name='garden-pond-water';
 water.rotation.x=-Math.PI/2;
 water.scale.set(radiusX,radiusZ,1);
 water.position.set(x,waterY,z);
 return water;
}

function createPadGeometry(){
 const positions=[0,.028,0],colors=[.81,.94,.87],indices=[];
 const rings=[.25,.5,.75,1],segments=48,stride=segments+1;
 for(const [row,radius] of rings.entries()){
  for(let i=0;i<=segments;i++){
   const angle=.19+i/segments*(Math.PI*2-.38);
   const rippledEdge=1+.039*Math.sin(angle*6)+.022*Math.cos(angle*9-.7);
   const x=Math.cos(angle)*radius*rippledEdge,z=-Math.sin(angle)*radius*rippledEdge;
   const lip=.048*radius**3*Math.max(0,Math.sin(angle*3+.9));
   positions.push(x,.028*(1-radius)**2+lip,z);
   // Soft radial veins split from the stem, tapering toward the edge.
   const vein=(.5+.5*Math.cos(angle*8+.62*radius**2*Math.sin(angle*3)))**9;
   const contrast=.21*vein*(1-radius*.45);
   const value=.83+.055*Math.sin(angle*3+.6)-.08*radius**3+contrast;
   colors.push(value*.92,value,value*.97);
   if(i===segments)continue;
   const a=1+row*stride+i;
   if(row===0)indices.push(0,a,a+1);
   else indices.push(a-stride,a,a+1,a-stride,a+1,a+1-stride);
  }
 }
 const geometry=new THREE.BufferGeometry();
 geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
 geometry.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
 geometry.setIndex(indices);
 geometry.computeVertexNormals();
 return geometry;
}

function addWaterLilies(group){
 const {x,z,waterY}=GARDEN_POND;
 const blooms=[[-1.30,.50,.171,.35],[.50,-.58,.159,.85]];
 const rings=[{count:8,scale:1,lift:.32},{count:6,scale:.72,lift:.68}];
 const petals=new THREE.InstancedMesh(petalGeometry.clone(),new THREE.MeshStandardMaterial({
  color:0xf4f7ff,roughness:.67,side:THREE.DoubleSide,
 }),blooms.length*rings.reduce((count,ring)=>count+ring.count,0));
 petals.name='garden-pond-lily-petals';
 const centers=new THREE.InstancedMesh(new THREE.CylinderGeometry(.025,.041,.058,12),
  new THREE.MeshStandardMaterial({color:0x9cbcb0,roughness:.84}),blooms.length);
 centers.name='garden-pond-lily-centers';
 const pose=new THREE.Object3D(),up=new THREE.Vector3(0,1,0),across=new THREE.Vector3(1,0,0);
 const tip=new THREE.Quaternion(),tint=new THREE.Color();
 let slot=0;
 for(const [index,[u,v,size,twist]] of blooms.entries()){
  pose.position.set(x+u,waterY+.022,z+v);
  pose.rotation.set(0,0,0);
  pose.scale.setScalar(size/.171);
  pose.updateMatrix();
  centers.setMatrixAt(index,pose.matrix);
  for(const [row,{count,scale,lift}] of rings.entries()){
   for(let petal=0;petal<count;petal++){
    const angle=twist+(petal+row*.5)/count*Math.PI*2;
    pose.position.set(x+u,waterY+.025+row*.013,z+v);
    tip.setFromAxisAngle(across,-lift-.064*Math.sin(angle*3));
    pose.quaternion.setFromAxisAngle(up,angle).multiply(tip);
    pose.scale.setScalar(size*scale*(1+.07*Math.sin(petal*3.7+index)));
    pose.updateMatrix();
    petals.setMatrixAt(slot,pose.matrix);
    petals.setColorAt(slot++,tint.setHex((petal+index)%3===0?0xdcdef1:0xf5faff));
   }
  }
 }
 petals.receiveShadow=centers.receiveShadow=true;
 group.add(petals,centers);
}

export function createGardenPond({height,stone,reflection}){
 const group=new THREE.Group(),water=createPondWater(reflection,height);
 group.name='garden-pond';
 group.add(water);
 const rand=random(5793),pose=new THREE.Object3D(),tint=new THREE.Color();
 const rockCount=20,bank=new THREE.Group(),profiles=createCoastalRockProfiles();
 bank.name='garden-pond-bank-stones';
 const rocks=profiles.map(({name,geometry},i)=>{
  const mesh=new THREE.InstancedMesh(geometry,stone,Math.ceil((rockCount-i)/profiles.length));
  mesh.name='garden-pond-bank-'+name;
  mesh.castShadow=mesh.receiveShadow=true;
  bank.add(mesh);
  return mesh;
 });
 for(let i=0;i<rockCount;i++){
  // Leave openings in the stone edge. Short clusters look more like a bank
  // than an evenly spaced border.
  const a=i/rockCount*Math.PI*2+(rand()-.5)*.27;
  const point=pondBankPoint(a,.94+rand()*.11);
  const size=.12+rand()*.26,vertical=size*(.42+rand()*.25);
  pose.position.set(point.x,height(point.x,point.z)+vertical*.40,point.z);
  pose.rotation.set(0,a+rand(),0);
  pose.scale.set(size,vertical,size*(.72+rand()*.37));
  pose.updateMatrix();
  const mesh=rocks[i%rocks.length],slot=Math.floor(i/rocks.length);
  mesh.setMatrixAt(slot,pose.matrix);
  const shade=.65+rand()*.30;
  mesh.setColorAt(slot,tint.setRGB(shade*.86,shade*.94,shade));
 }
 group.add(bank);

 const clusters=[.22,.80,1.41,2.64,4.0,5.42];
 const reedGeometry=createGrassTuftGeometry();
 const reedMaterial=new THREE.MeshStandardMaterial({color:0x718e76,roughness:.87,side:THREE.DoubleSide,vertexColors:true});
 const tuftsPerCluster=4,reeds=new THREE.InstancedMesh(reedGeometry,reedMaterial,clusters.length*tuftsPerCluster);
 reeds.name='garden-pond-rooted-reeds';
 const root=new THREE.Vector3();
 for(const [index,angle] of clusters.entries())for(let i=0;i<tuftsPerCluster;i++){
  const point=pondBankPoint(angle+(rand()-.5)*.18,.88+rand()*.105),h=2.05+rand()*1.85;
  pose.position.set(point.x,height(point.x,point.z)-.028,point.z);
  pose.rotation.set(0,rand()*Math.PI*2,0);
  pose.scale.set(1.5+rand()*.56,h,1.5+rand()*.56);
  pose.updateMatrix();
  let slopeOffset=0;
  for(const vertex of reedGeometry.userData.rootVertices){
   root.fromBufferAttribute(reedGeometry.attributes.position,vertex).applyMatrix4(pose.matrix);
   slopeOffset=Math.min(slopeOffset,height(root.x,root.z)-root.y-.018);
  }
  pose.position.y+=slopeOffset;
  pose.updateMatrix();
  const slot=index*tuftsPerCluster+i;
  reeds.setMatrixAt(slot,pose.matrix);
  const shade=.64+rand()*.35;
  reeds.setColorAt(slot,tint.setRGB(shade*.96,shade,shade*1.04));
 }
 reeds.castShadow=true;
 group.add(reeds);

 const placements=[
  [-1.92,.49,.22],[-1.52,.76,.17],[-1.39,.27,.22],
  [-.55,-.53,.25],[-.08,-.74,.18],[.31,-.47,.23],
  [1.40,.28,.23],[1.94,.45,.27],[1.74,-.17,.19],
 ];
 const leafMaterial=new THREE.MeshStandardMaterial({color:0x5e866f,roughness:.54,side:THREE.DoubleSide,vertexColors:true});
 const pads=new THREE.InstancedMesh(createPadGeometry(),leafMaterial,placements.length);
 pads.name='garden-pond-floating-leaves';
 for(const [i,[x,z,size]] of placements.entries()){
  pose.position.set(GARDEN_POND.x+x,GARDEN_POND.waterY+.009,GARDEN_POND.z+z);
  pose.rotation.set(0,rand()*Math.PI*2,0);
  pose.scale.set(size*(1+.14*Math.sin(i*2.4)),size,size*(.94+.12*Math.cos(i*2.4)));
  pose.updateMatrix();
  pads.setMatrixAt(i,pose.matrix);
  const shade=.66+rand()*.33;
  pads.setColorAt(i,tint.setRGB(shade*.93,shade,shade*1.06));
 }
 pads.receiveShadow=true;
 group.add(pads);
 addWaterLilies(group);
 return {group,update(time){water.material.uniforms.time.value=time;}};
}
