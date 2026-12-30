import * as THREE from './vendor/three.module.js';
import {HDRLoader} from './vendor/HDRLoader.js';
import {createAssetLoader} from './asset-loader.js?v=assets-v4312';
import {createEnvironmentMap} from './environment-map.js?v=assets-v4312';

export async function loadDaylight({scene,renderer,sun,ambient,fill,assets}){
  const ownsAssets=!assets;assets??=createAssetLoader({total:2});
  let environmentTarget=null,disposed=false;const result={skyTexture:null,environmentReady:false,rotation:0,dispose(){if(disposed)return;disposed=true;result.skyTexture?.dispose();environmentTarget?.dispose();}};
  const [hdr,sky]=await Promise.allSettled([
    assets.bytes('./assets/daylight/outdoor.hdr').then(data=>{const result=new HDRLoader().parse(data),texture=new THREE.DataTexture(result.data,result.width,result.height,THREE.RGBAFormat,result.type);texture.colorSpace=THREE.LinearSRGBColorSpace;texture.needsUpdate=true;texture.minFilter=THREE.LinearFilter;texture.magFilter=THREE.LinearFilter;texture.generateMipmaps=false;texture.flipY=true;return texture;}),
    assets.texture('./assets/daylight/sky.webp')
  ]);
  if(ownsAssets)assets.release();
  if(assets?.aborted){for(const item of [hdr,sky])if(item.status==='fulfilled')item.value.dispose();return result;}
  if(sky.status==='fulfilled')result.skyTexture=sky.value;
  try{if(hdr.status==='fulfilled'){
    const texture=hdr.value,{data,width,height}=texture.image,stride=data.length/(width*height);
    let maximum=0,bestX=0,bestY=0;
    for(let y=1;y<height*.46;y++)for(let x=0;x<width;x++){
      const k=(y*width+x)*stride,r=THREE.DataUtils.fromHalfFloat(data[k]),g=THREE.DataUtils.fromHalfFloat(data[k+1]),b=THREE.DataUtils.fromHalfFloat(data[k+2]),luminance=r*.2126+g*.7152+b*.0722;
      if(luminance>maximum){maximum=luminance;bestX=x;bestY=y;}
    }
    const theta=((bestX+.5)/width-.5)*Math.PI*2,altitude=(.5-(bestY+.5)/height)*Math.PI;
    const direction=new THREE.Vector3(Math.cos(altitude)*Math.cos(theta),Math.sin(altitude),Math.cos(altitude)*Math.sin(theta));
    result.rotation=theta-Math.atan2(22,-32);direction.applyAxisAngle(new THREE.Vector3(0,1,0),result.rotation);
    sun.position.copy(direction).multiplyScalar(65);sun.color.set(0xf0f5ff);sun.intensity=2.15;ambient.intensity=.65;fill.intensity=.28;
    texture.mapping=THREE.EquirectangularReflectionMapping;
    const target=createEnvironmentMap(renderer,texture);
    environmentTarget=target;scene.environment=target.texture;scene.environmentIntensity=.45;scene.environmentRotation.y=result.rotation;
    result.environmentReady=true;
  }
  if(sky.status==='fulfilled'){
    sky.value.mapping=THREE.EquirectangularReflectionMapping;sky.value.colorSpace=THREE.SRGBColorSpace;
    scene.background=sky.value;scene.backgroundRotation.y=result.rotation;scene.backgroundIntensity=1;
  }
  return result;
  }catch(error){result.dispose();throw error;}
  finally{if(hdr.status==='fulfilled')hdr.value.dispose();}
}
