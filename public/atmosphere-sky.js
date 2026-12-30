import * as THREE from './vendor/three.module.js';

// The visible sky and water reflection share a panorama and its lighting rotation.
// The same linear haze colour meets the water shader at the horizon.
export function createSkyMaterial({texture=null,rotation=0}={}){
  const photographic=Boolean(texture);
  return new THREE.ShaderMaterial({
    side:THREE.BackSide,depthWrite:false,
    uniforms:{skyTime:{value:0},skyMap:{value:texture},skyRotation:{value:rotation}},
    vertexShader:`varying vec3 vWorld;
      void main(){
        vWorld=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_Position.z=gl_Position.w;
      }`,
    fragmentShader:`varying vec3 vWorld;uniform float skyTime;
      ${photographic?`uniform sampler2D skyMap;uniform float skyRotation;`:`
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}`}
      void main(){vec3 d=normalize(vWorld-cameraPosition);vec3 col;
      ${photographic?`
        float angle=-skyRotation;
        vec3 direction=vec3(cos(angle)*d.x+sin(angle)*d.z,d.y,-sin(angle)*d.x+cos(angle)*d.z);
        vec2 uv=vec2(atan(direction.z,direction.x)/6.2831853+.5,asin(clamp(direction.y,-1.,1.))/3.1415927+.5);
        col=texture2D(skyMap,uv).rgb;
      `:`
        float h=max(d.y,0.);col=mix(vec3(.78,.87,.89),vec3(.29,.54,.76),pow(h,.48));
        vec3 sunDir=normalize(vec3(-.58,.72,.4));float sunlight=max(dot(d,sunDir),0.);col+=vec3(1.,.77,.48)*pow(sunlight,180.)*.55;
        vec2 p=d.xz/max(.14,d.y)*2.3+vec2(skyTime*.003,skyTime*.001);
        float n=noise(p)*.57+noise(p*2.04)*.28+noise(p*4.1)*.15;
        float cloud=smoothstep(.53,.73,n)*smoothstep(.03,.22,d.y);col=mix(col,vec3(.96,.96,.92),cloud*.9);
      `}
      float haze=1.-smoothstep(0.,.12,max(d.y,0.));
      col=mix(col,vec3(.72,.83,.85),haze);
      gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`
  });
}
