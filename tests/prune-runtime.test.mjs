import test from'node:test';import assert from'node:assert/strict';import{mkdtemp,mkdir,writeFile,readdir,rm}from'node:fs/promises';import{tmpdir}from'node:os';import{resolve,basename,sep}from'node:path';import{pruneRuntimeChunks}from'../scripts/prune-runtime.mjs';
async function fixture(t){const base=resolve(tmpdir()),root=await mkdtemp(resolve(base,'blue-isle-runtime-test-'));t.after(async()=>{assert.ok(root.startsWith(base+sep)&&basename(root).startsWith('blue-isle-runtime-test-'));await rm(root,{recursive:true,force:true});});await mkdir(resolve(root,'runtime'));return root;}
const manifest={schemaVersion:1,compiler:'esbuild@0.28.2',files:['runtime/app.js','runtime/world.js','runtime/chunk-KEEP123.js']};
test('runtime cleanup removes only obsolete generated chunks and preserves current dependencies and authored files',async t=>{
 const root=await fixture(t);for(const name of['app.js','world.js','chunk-KEEP123.js','chunk-OLD123.js','chunk-authored.js','notes.txt'])await writeFile(resolve(root,'runtime',name),'retained test data');await mkdir(resolve(root,'runtime/chunk-DIRECTORY.js'));
 assert.deepEqual(await pruneRuntimeChunks(root,manifest),['chunk-OLD123.js']);assert.deepEqual((await readdir(resolve(root,'runtime'))).sort(),['app.js','chunk-DIRECTORY.js','chunk-KEEP123.js','chunk-authored.js','notes.txt','world.js']);
});
test('invalid or incomplete generation metadata cannot remove any output',async t=>{
 const root=await fixture(t);await writeFile(resolve(root,'runtime/chunk-OLD123.js'),'unchanged');for(const value of[null,{}, {...manifest,files:[]},{...manifest,schemaVersion:2}])await assert.rejects(pruneRuntimeChunks(root,value),/Invalid generated runtime manifest/);assert.deepEqual(await readdir(resolve(root,'runtime')),['chunk-OLD123.js']);
});
