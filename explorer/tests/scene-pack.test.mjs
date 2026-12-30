import test from 'node:test';import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';import {resolve} from 'node:path';import {createHash} from 'node:crypto';
import {prepareSceneAssets} from '../scripts/scene-assets-build.mjs';
import {SCENE_PACK_URL,SCENE_PACK_FILES,parseScenePack,crc32} from '../dist/scene-pack.mjs';
import {createAssetLoader} from '../dist/asset-loader.js';
import {createScenePreload} from '../dist/scene-transfer.mjs';
const root=resolve(import.meta.dirname,'..');
async function fixture(){const files=await prepareSceneAssets(root),bytes=files.get('assets/scene-pack.bin');return{files,bytes,buffer:()=>bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength)};}
function changeManifest(buffer,change){const bytes=new Uint8Array(buffer),length=new DataView(buffer).getUint32(8,true),manifest=JSON.parse(new TextDecoder().decode(bytes.subarray(12,12+length)));change(manifest);const json=new TextEncoder().encode(JSON.stringify(manifest)),result=new Uint8Array(12+json.length+bytes.length-12-length);result.set(bytes.subarray(0,8));new DataView(result.buffer).setUint32(8,json.length,true);result.set(json,12);result.set(bytes.subarray(12+length),12+json.length);return result.buffer;}

test('asset loader consumes the early pack once and the next scene performs a fresh request',async t=>{
 const f=await fixture(),original={fetch:globalThis.fetch,transfer:globalThis.BlueIsleSceneTransfer};t.after(()=>{globalThis.fetch=original.fetch;if(original.transfer===undefined)delete globalThis.BlueIsleSceneTransfer;else globalThis.BlueIsleSceneTransfer=original.transfer;});let requests=0;globalThis.fetch=async()=>{requests++;return new Response(f.buffer());};const early=createScenePreload(SCENE_PACK_URL);globalThis.BlueIsleSceneTransfer={take:signal=>early.take(signal)};const loader=createAssetLoader();assert.equal(await loader.prepare(),true);assert.equal(loader.diagnostics().complete,0);const values=await Promise.all(SCENE_PACK_FILES.map(url=>loader.bytes(url)));assert.equal(values.length,23);assert.equal(requests,1);assert.equal(loader.diagnostics().prefetch.claimed,true);loader.release();assert.equal(loader.diagnostics().prefetch.phase,'ready');const next=createAssetLoader();await next.bytes(SCENE_PACK_FILES[0]);assert.equal(requests,2);assert.equal(next.diagnostics().prefetch,null);next.release();
});

test('failed early transport reaches all logical tasks without a duplicate fallback download',async t=>{
 const original={fetch:globalThis.fetch,transfer:globalThis.BlueIsleSceneTransfer};t.after(()=>{globalThis.fetch=original.fetch;if(original.transfer===undefined)delete globalThis.BlueIsleSceneTransfer;else globalThis.BlueIsleSceneTransfer=original.transfer;});let requests=0;globalThis.fetch=async()=>{requests++;return new Response('',{status:503});};const early=createScenePreload(SCENE_PACK_URL);globalThis.BlueIsleSceneTransfer={take:signal=>early.take(signal)};const loader=createAssetLoader(),results=await Promise.allSettled(SCENE_PACK_FILES.map(url=>loader.bytes(url)));assert.ok(results.every(r=>r.status==='rejected'));assert.equal(requests,1);assert.equal(loader.diagnostics().complete,23);assert.equal(loader.diagnostics().failed,23);loader.release();
});

test('all 23 packed assets preserve exact source bytes,SHA256 and standard CRC32',async()=>{
 assert.equal(crc32(new TextEncoder().encode('123456789')),'cbf43926');const f=await fixture(),pack=parseScenePack(f.buffer()),manifest=JSON.parse(f.files.get('assets/scene-pack.json'));assert.equal(manifest.files.length,23);
 for(const url of SCENE_PACK_FILES){const source=await readFile(resolve(root,'source-assets/delivery',url.slice('./assets/'.length))),actual=Buffer.from(pack.read(url)),row=manifest.files.find(row=>row.url===url);assert.deepEqual(actual,source);assert.equal(createHash('sha256').update(actual).digest('hex'),row.sha256);assert.equal(actual.subarray(0,4).toString(),url.endsWith('.hdr')?'#?RA':'RIFF');}
 const copy=new Uint8Array(pack.read(SCENE_PACK_FILES[0]));copy[0]^=255;assert.equal(new Uint8Array(pack.read(SCENE_PACK_FILES[0]))[0],82);
});

test('truncated,oversized,duplicate,overlapping,unknown and trailing pack data reject before extraction',async()=>{
 const f=await fixture();for(const mutate of [m=>m.version=2,m=>m.files.pop(),m=>m.files[1].url=m.files[0].url,m=>m.files[0].url='./assets/../private',m=>m.files[0].offset=1,m=>m.files[0].length=Number.MAX_SAFE_INTEGER,m=>m.files[0].mime='text/html',m=>m.files[0].sha256='bad',m=>m.files[0].crc32='bad'])assert.throws(()=>parseScenePack(changeManifest(f.buffer(),mutate)));
 assert.throws(()=>parseScenePack(f.buffer().slice(0,11)));const bad=f.buffer();new DataView(bad).setUint32(8,0xffffffff,true);assert.throws(()=>parseScenePack(bad));const signature=f.buffer();new Uint8Array(signature)[0]=0;assert.throws(()=>parseScenePack(signature));const tail=new Uint8Array(f.bytes.length+1);tail.set(f.bytes);assert.throws(()=>parseScenePack(tail.buffer));assert.throws(()=>parseScenePack(new ArrayBuffer(8*1024*1024+1)));
});

test('a corrupt member fails independently while the other packed bytes remain available',async()=>{
 const f=await fixture(),buffer=f.buffer(),start=12+new DataView(buffer).getUint32(8,true);new Uint8Array(buffer)[start+3]^=1;const pack=parseScenePack(buffer);assert.throws(()=>pack.read(SCENE_PACK_FILES[0]),/checksum/);assert.ok(pack.read(SCENE_PACK_FILES[1]).byteLength>0);assert.throws(()=>pack.read('./unknown'));
});

test('concurrent scene reads share one bounded request and explicit release drops its cache',async t=>{
 const f=await fixture(),original=globalThis.fetch;t.after(()=>globalThis.fetch=original);const urls=[],events=[];globalThis.fetch=async url=>{urls.push(url);return new Response(f.buffer())};const loader=createAssetLoader({onProgress:event=>events.push(event)}),result=await Promise.all(SCENE_PACK_FILES.map(url=>loader.bytes(url)));assert.deepEqual(urls,[SCENE_PACK_URL]);assert.equal(result.length,23);assert.deepEqual(events.at(-1),{complete:23,total:23,failed:0});loader.release();await loader.bytes(SCENE_PACK_FILES[0]);assert.equal(urls.length,2);loader.release();
});

test('failed or cancelled pack loads cannot populate a new scene or publish stale progress',async t=>{
 const f=await fixture(),original=globalThis.fetch;t.after(()=>globalThis.fetch=original);let calls=0;globalThis.fetch=async()=>{calls++;return new Response('missing',{status:503})};const failed=createAssetLoader();const errors=await Promise.allSettled(SCENE_PACK_FILES.map(url=>failed.bytes(url)));assert.ok(errors.every(row=>row.status==='rejected'));assert.equal(calls,1);failed.release();
 const controller=new AbortController(),events=[];let aborts=0;globalThis.fetch=(_,options)=>{calls++;return new Promise((resolve,reject)=>options.signal.addEventListener('abort',()=>{aborts++;reject(options.signal.reason)},{once:true}))};const old=createAssetLoader({signal:controller.signal,onProgress:row=>events.push(row)}),pending=Promise.allSettled(SCENE_PACK_FILES.map(url=>old.bytes(url)));controller.abort();assert.ok((await pending).every(row=>row.status==='rejected'));assert.equal(aborts,1);assert.equal(events.length,0);await assert.rejects(old.bytes(SCENE_PACK_FILES[0]));assert.equal(calls,2);
 globalThis.fetch=async()=>{calls++;return new Response(f.buffer())};const next=createAssetLoader();assert.ok((await next.bytes(SCENE_PACK_FILES[0])).byteLength);assert.equal(calls,3);next.release();
});

test('a stalled shared pack aborts once while every logical asset reports failure',async t=>{
 const original=globalThis.fetch;t.after(()=>globalThis.fetch=original);let requests=0,aborts=0;globalThis.fetch=(_,options)=>{requests++;return new Promise((resolve,reject)=>options.signal.addEventListener('abort',()=>{aborts++;reject(options.signal.reason)},{once:true}))};const events=[],loader=createAssetLoader({timeout:20,onProgress:row=>events.push(row)});const result=await Promise.allSettled(SCENE_PACK_FILES.map(url=>loader.bytes(url)));assert.equal(requests,1);assert.equal(aborts,1);assert.ok(result.every(row=>row.status==='rejected'));assert.deepEqual(events.at(-1),{complete:23,total:23,failed:23});loader.release();
});
