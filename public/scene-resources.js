// Instanced buffers belong to their mesh; disposing its geometry alone is insufficient.
export function releaseSceneResources(roots,extraTextures=[],extraGeometries=[]){
 const geometries=new Set(extraGeometries.filter(g=>g?.isBufferGeometry)),materials=new Set(),textures=new Set(extraTextures.filter(t=>t?.isTexture)),instances=new Set(),skeletons=new Set(),skeletonTextures=new Set(),shadows=new Set();
 for(const root of roots)root?.traverse(object=>{
  if(object.isInstancedMesh)instances.add(object);
  if(object.isSkinnedMesh&&object.skeleton)skeletons.add(object.skeleton);
  if(object.isLight&&object.shadow)shadows.add(object.shadow);
  if(object.geometry)geometries.add(object.geometry);
  for(const material of Array.isArray(object.material)?object.material:object.material?[object.material]:[]){materials.add(material);for(const value of Object.values(material))if(value?.isTexture)textures.add(value);}
 });
 instances.forEach(mesh=>mesh.dispose());geometries.forEach(geometry=>geometry.dispose());skeletons.forEach(skeleton=>{if(skeleton.boneTexture){skeletonTextures.add(skeleton.boneTexture);textures.add(skeleton.boneTexture);}skeleton.dispose();});shadows.forEach(shadow=>shadow.dispose());textures.forEach(texture=>{if(!skeletonTextures.has(texture))texture.dispose();});materials.forEach(material=>material.dispose());
 return{instances:instances.size,geometries:geometries.size,textures:textures.size,materials:materials.size};
}
