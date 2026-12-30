import {createRequire} from 'node:module';
import {dirname,resolve,relative} from 'node:path';
import {readFile} from 'node:fs/promises';

const require=createRequire(import.meta.url);
const engineFiles=['three.core.js','three.module.js'];

async function readEngineSources(root,dist){
 const entries=await Promise.all(engineFiles.map(async name=>{
  const contents=await readFile(resolve(root,'source-assets','vendor',name),'utf8');
  return [resolve(dist,'vendor',name),contents];
 }));
 return new Map(entries);
}

async function prepareBrowserEngine(compiler,dist,sources){
 return Promise.all([...sources].map(async ([path,contents])=>{
  const file=relative(dist,path).replaceAll('\\','/');
  const result=await compiler.transform(contents,{
   sourcefile:file,loader:'js',format:'esm',target:'es2022',minify:true,
   keepNames:true,legalComments:'inline',charset:'utf8'
  });
  return [file,result.code];
 }));
}

export async function prepareRuntime({root,siteData}){
 let compiler;try{compiler=require('esbuild');}catch{throw new Error('运行源码构建前请先执行 npm ci（缺少 esbuild 开发依赖）。');}
 const dist=resolve(root,'dist'),outdir=resolve(dist,'runtime');
 const engineSources=await readEngineSources(root,dist);
 const options={
  absWorkingDir:root,outdir,bundle:true,format:'esm',platform:'browser',target:'es2022',minify:true,charset:'utf8',legalComments:'eof',entryNames:'[name]',chunkNames:'chunk-[hash]',write:false,metafile:true,logLevel:'silent',
  // This retained JS frontend has its own build contract; do not inherit the
  // enclosing Vinext project's TypeScript emission settings.
  tsconfigRaw:{compilerOptions:{alwaysStrict:false}},
  plugins:[
   {name:'approved-site-data',setup(build){build.onLoad({filter:/site-data\.js$/},async args=>resolve(args.path)===resolve(dist,'site-data.js')?{contents:siteData??await readFile(args.path,'utf8'),loader:'js'}:undefined);}},
   {name:'three-engine-source',setup(build){
    // Bundle from the upstream source even after the direct browser modules are minified.
    build.onLoad({filter:/three\.(core|module)\.js$/},args=>{
     const contents=engineSources.get(resolve(args.path));
     if(contents!==undefined)return {contents,loader:'js',resolveDir:dirname(args.path)};
    });
   }}
  ]
 };
 // Each controller starts with one request. Only the two lazy 3D entries share chunks.
 const [results,browserEngine]=await Promise.all([Promise.all([
  compiler.build({...options,splitting:false,entryPoints:{app:'dist/app.js','architecture-studio':'dist/architecture-studio.js'}}),
  compiler.build({...options,splitting:true,entryPoints:{world:'dist/world.js','architecture-renderer':'dist/architecture-renderer.js'}}),
  compiler.build({...options,outdir:dist,format:'iife',splitting:false,entryPoints:{'site-entry':'src/site-entry.js'}}),
  // Keep recovery independent of the browser's failed module graph.
  compiler.build({...options,outdir:dist,splitting:false,entryPoints:{'pet-world-recovery':'dist/pet-world.js'}})
 ]),prepareBrowserEngine(compiler,dist,engineSources)]);
 const files=new Map(results.flatMap(result=>result.outputFiles).map(file=>[relative(dist,file.path).replaceAll('\\','/'),file.text]));
 const entryImports={};for(const result of results)for(const [file,output]of Object.entries(result.metafile.outputs))if(output.entryPoint)entryImports[file.split(/[\\/]/).at(-1)]=output.imports.map(item=>relative(dist,resolve(root,item.path)).replaceAll('\\','/'));
 files.set('runtime/manifest.json',JSON.stringify({schemaVersion:1,compiler:'esbuild@'+compiler.version,entries:['app.js','world.js','architecture-studio.js','architecture-renderer.js','../site-entry.js','../pet-world-recovery.js'],entryImports,files:[...files.keys()].sort()},null,2)+'\n');
 for(const [file,contents]of browserEngine)files.set(file,contents);
 return files;
}
