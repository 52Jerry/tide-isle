import{readdir,unlink}from'node:fs/promises';import{resolve}from'node:path';
// This directory is compiler output. Only obsolete hash-named JS chunks are
// removed; entry files, authored notes, directories and links are retained.
export async function pruneRuntimeChunks(publicDirectory,manifest){
 if(manifest?.schemaVersion!==1||!String(manifest.compiler).startsWith('esbuild@')||!Array.isArray(manifest.files)||!manifest.files.includes('runtime/app.js')||!manifest.files.includes('runtime/world.js'))throw Error('Invalid generated runtime manifest');
 const runtime=resolve(publicDirectory,'runtime'),retained=new Set(manifest.files),removed=[];
 for(const entry of await readdir(runtime,{withFileTypes:true}))if(entry.isFile()&&/^chunk-[A-Z0-9]+\.js$/.test(entry.name)&&!retained.has('runtime/'+entry.name)){
  await unlink(resolve(runtime,entry.name));removed.push(entry.name);
 }
 return removed.sort();
}
