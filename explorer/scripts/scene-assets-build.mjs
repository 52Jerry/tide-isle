import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {SCENE_PACK_FILES,PACK_MAGIC,MAX_PACK_BYTES,crc32} from '../dist/scene-pack.mjs';

export async function prepareSceneAssets(root){
 const chunks=[],files=[];let offset=0;
 for(const url of SCENE_PACK_FILES){
  const bytes=await readFile(resolve(root,'source-assets/delivery',url.slice('./assets/'.length)));
  if(!bytes.length)throw new Error('Empty scene asset source: '+url);
  files.push({url,offset,length:bytes.length,mime:url.endsWith('.hdr')?'application/octet-stream':'image/webp',crc32:crc32(bytes),sha256:createHash('sha256').update(bytes).digest('hex')});chunks.push(bytes);offset+=bytes.length;
 }
 const manifest={version:1,files},json=Buffer.from(JSON.stringify(manifest)),header=Buffer.alloc(12);header.write(PACK_MAGIC,0,'ascii');header.writeUInt32LE(json.length,8);
 const packed=Buffer.concat([header,json,...chunks]);if(packed.length>MAX_PACK_BYTES||json.length>65536)throw new Error('Scene asset pack exceeds format budget');
 return new Map([['assets/scene-pack.bin',packed],['assets/scene-pack.json',JSON.stringify(manifest,null,2)+'\n']]);
}
