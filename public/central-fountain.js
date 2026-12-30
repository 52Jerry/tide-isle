import * as THREE from './vendor/three.module.js';

const WATERLINE=.615,IMPACT_RADIUS=.95,JETS=8,DROPS_PER_JET=6;
const RIPPLE_OFFSET=.381966;

function basinMaterial(impactPoints,waterReflection){
 const hasSky=Boolean(waterReflection?.skyMap?.value);
 const skyUniforms=hasSky?{skyMap:waterReflection.skyMap,skyRotation:waterReflection.skyRotation}:{};
 return new THREE.ShaderMaterial({
  defines:hasSky?{BASIN_SKY_REFLECTION:1}:{},
  uniforms:{...skyUniforms,cycle:{value:0},impactPoints:{value:impactPoints},rippleOffset:{value:RIPPLE_OFFSET}},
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
    uniform float cycle;
    uniform float rippleOffset;
    uniform vec2 impactPoints[${JETS}];
    #ifdef BASIN_SKY_REFLECTION
    uniform sampler2D skyMap;
    uniform float skyRotation;
    #endif
    varying vec2 vBasin;
    varying vec3 vWorld;
    void main(){
      float radius=length(vBasin);
      float rim=smoothstep(1.19,1.56,radius);
      float ripples=0.;
      for(int i=0;i<${JETS};i++){
        float age=fract(cycle+float(i)*rippleOffset);
        vec2 fromImpact=vBasin-impactPoints[i];
        float distanceFromImpact=length(fromImpact);
        vec2 direction=fromImpact/max(distanceFromImpact,.001);
        float irregularity=.008*sin(direction.x*9.+direction.y*7.+age*3.);
        float crest=distanceFromImpact-mix(.025,.48,age)+irregularity;
        float band=max(.004,fwidth(distanceFromImpact)*.85);
        float ring=1.-smoothstep(band,band+.008,abs(crest));
        float inner=1.-smoothstep(band,band+.009,abs(crest+.045));
        float glint=.38+.62*smoothstep(-.65,.7,dot(direction,vec2(-.8,.6)));
        float fade=smoothstep(0.,.13,age)*(1.-smoothstep(.32,1.,age));
        ripples=max(ripples,(ring+inner*.31)*fade*glint);
      }
      vec3 eye=normalize(cameraPosition-vWorld);
      float wave=vBasin.x*8.+vBasin.y*4.+cycle*6.283185;
      float smallWaves=sin(wave)*.012;
      vec3 tint=mix(vec3(.047,.174,.217),vec3(.077,.255,.288),smoothstep(.22,1.07,radius));
      tint=mix(tint,vec3(.027,.089,.108),rim*.71);
      #ifdef BASIN_SKY_REFLECTION
      // The same small wave that colours the surface also tips its normal.
      // Local basin Y points toward negative world Z.
      vec3 normal=normalize(vec3(-.012*cos(wave),1.,.006*cos(wave)));
      vec3 reflected=reflect(-eye,normal);
      float a=-skyRotation;
      reflected.xz=mat2(cos(a),-sin(a),sin(a),cos(a))*reflected.xz;
      vec2 skyUv=vec2(atan(reflected.z,reflected.x)/6.283185+.5,asin(clamp(reflected.y,-1.,1.))/3.141592+.5);
      float fresnel=pow(1.-max(dot(eye,normal),0.),2.);
      float skyWeight=(.10+.37*fresnel)*(1.-rim*.58);
      tint=mix(tint,texture2D(skyMap,skyUv,1.8).rgb,skyWeight);
      #else
      float reflection=.20*pow(1.-clamp(eye.y,0.,1.),2.);
      tint=mix(tint,vec3(.33,.51,.60),reflection);
      #endif
      tint=mix(tint,vec3(.43,.68,.75),ripples*.32*(1.-rim*.75));
      gl_FragColor=vec4(tint+smallWaves,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `,
 });
}

export function createCentralFountain({white,stone,blue,waterReflection}){
 const group=new THREE.Group(),spray=new THREE.Group();
 group.name='central-fountain';
 group.userData.cameraObstacle=true;
 group.userData.cameraCompositionObstacle=true;
 group.position.set(-1.7,0,.8);
 spray.name='fountain-spray';
 // Moving drops should never participate in camera obstruction tests.
 spray.position.copy(group.position);

 function part(geometry,material,y,name){
  const mesh=new THREE.Mesh(geometry,material);
  mesh.name=name;
  mesh.position.y=y;
  mesh.castShadow=mesh.receiveShadow=true;
  group.add(mesh);
  return mesh;
 }

 const stoneProfile=[
  [0,.24],[1.81,.24],[1.86,.253],[1.89,.285],[1.89,.35],[1.86,.40],
  [1.80,.535],[1.82,.565],[1.83,.60],[1.83,.655],[1.81,.695],[1.77,.72],
  [1.64,.72],[1.60,.704],[1.57,.67],[1.555,.625],[1.54,.54],[1.49,.46],[0,.46],
 ];
 part(new THREE.LatheGeometry(stoneProfile.map(([r,y])=>new THREE.Vector2(r,y)),64),white,0,'fountain-stone-basin');
 part(new THREE.CylinderGeometry(.25,.4,.9,18),stone,1.02,'fountain-column');
 const orb=part(new THREE.SphereGeometry(.38,24,16),blue,1.65,'fountain-orb');
 orb.userData.cameraForeground=true;

 const streams=[],impactPoints=[];
 const streamMaterial=new THREE.MeshStandardMaterial({color:0xafd3da,transparent:true,opacity:.48,roughness:.12,metalness:.1,depthWrite:false});
 for(let i=0;i<JETS;i++){
  const angle=i/JETS*Math.PI*2,x=Math.cos(angle),z=Math.sin(angle);
  const start=new THREE.Vector3(x*.18,1.58,z*.18);
  const control=new THREE.Vector3(x*.55,1.76,z*.55);
  const end=new THREE.Vector3(x*IMPACT_RADIUS,WATERLINE,z*IMPACT_RADIUS);
  const path=new THREE.QuadraticBezierCurve3(start,control,end);
  streams.push(path);
  impactPoints.push(new THREE.Vector2(end.x,-end.z));
  spray.add(new THREE.Mesh(new THREE.TubeGeometry(path,16,.008,4,false),streamMaterial));
 }
 // The water extends slightly behind the inner stone wall to close the seam.
 const water=basinMaterial(impactPoints,waterReflection);
 const surface=part(new THREE.CircleGeometry(1.56,64),water,WATERLINE,'fountain-basin-water');
 surface.rotation.x=-Math.PI/2;
 surface.castShadow=surface.receiveShadow=false;

 const dropMaterial=new THREE.MeshStandardMaterial({color:0xd1eaf0,transparent:true,opacity:.68,roughness:.09,metalness:.1,depthWrite:false});
 const drops=new THREE.InstancedMesh(new THREE.SphereGeometry(.025,6,4),dropMaterial,JETS*DROPS_PER_JET);
 drops.name='fountain-water-drops';
 drops.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
 spray.add(drops);
 const dropPose=new THREE.Object3D();
 dropPose.scale.set(.7,1.25,.7);
 let lastTime;
 function update(time){
  if(time===lastTime)return;
  lastTime=time;
  const cycle=water.uniforms.cycle.value=time*.82%1;
  streams.forEach((path,jet)=>{
   for(let drop=0;drop<DROPS_PER_JET;drop++){
    const t=(cycle+jet*RIPPLE_OFFSET+drop/DROPS_PER_JET)%1;
    path.getPoint(t,dropPose.position);
    dropPose.updateMatrix();
    drops.setMatrixAt(jet*DROPS_PER_JET+drop,dropPose.matrix);
   }
  });
  drops.instanceMatrix.needsUpdate=true;
 }
 update(0);
 return {group,orb,spray,update};
}
