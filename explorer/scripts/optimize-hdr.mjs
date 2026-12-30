import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {HDRLoader} from '../dist/vendor/HDRLoader.js';
import {DataUtils} from '../dist/vendor/three.module.js';
const original=new URL('../source-assets/daylight/outdoor.hdr',import.meta.url),target=new URL('../source-assets/delivery/daylight/outdoor.hdr',import.meta.url);
await mkdir(new URL('../source-assets/delivery/daylight/',import.meta.url),{recursive:true});
const bytes=await readFile(original),hdr=new HDRLoader().parse(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.byteLength)),width=Math.min(256,hdr.width),height=Math.round(hdr.height*width/hdr.width),pixels=new Uint8Array(width*height*4);
for(let y=0;y<height;y++)for(let x=0;x<width;x++){
 const rgb=[0,0,0];let count=0;for(let sy=Math.floor(y*hdr.height/height);sy<Math.floor((y+1)*hdr.height/height);sy++)for(let sx=Math.floor(x*hdr.width/width);sx<Math.floor((x+1)*hdr.width/width);sx++){const k=(sy*hdr.width+sx)*4;for(let c=0;c<3;c++)rgb[c]+=DataUtils.fromHalfFloat(hdr.data[k+c]);count++;}
 for(let c=0;c<3;c++)rgb[c]/=count;const peak=Math.max(...rgb),k=(y*width+x)*4;if(peak<1e-32)continue;const exponent=Math.floor(Math.log2(peak))+1,scale=256/2**exponent;for(let c=0;c<3;c++)pixels[k+c]=Math.min(255,Math.floor(rgb[c]*scale));pixels[k+3]=exponent+128;
}
const header=Buffer.from(`#?RADIANCE\n# BLUE ISLE delivery derivative; source credited separately.\nFORMAT=32-bit_rle_rgbe\n\n-Y ${height} +X ${width}\n`);
const flat=Buffer.concat([header,pixels]);
const encoded=width>=8&&width<=0x7fff
 ?Buffer.concat([header,encodeScanlines(pixels,width,height)])
 :flat;
const output=encoded.length<flat.length?encoded:flat;
const decode=buffer=>new HDRLoader().parse(buffer.buffer.slice(buffer.byteOffset,buffer.byteOffset+buffer.byteLength));
const baseline=decode(flat),optimized=decode(output);
if(baseline.width!==optimized.width||baseline.height!==optimized.height||
   !Buffer.from(baseline.data.buffer).equals(Buffer.from(optimized.data.buffer))){
 throw new Error('HDR delivery encoding changed the decoded lighting');
}
await writeFile(target,output);
console.log(`HDR delivery: ${width} x ${height}, ${flat.length} -> ${output.length} bytes, identical decoded lighting`);

function encodeScanlines(pixels,width,height){
 const encoded=[];
 const row=new Uint8Array(width);
 for(let y=0;y<height;y++){
  encoded.push(2,2,width>>8,width&255);
  for(let channel=0;channel<4;channel++){
   for(let x=0;x<width;x++)row[x]=pixels[(y*width+x)*4+channel];
   encodeChannel(encoded,row);
  }
 }
 return Buffer.from(encoded);
}

function encodeChannel(encoded,row){
 const runAt=(start)=>{
  let end=start+1;
  while(end<row.length&&end-start<127&&row[end]===row[start])end++;
  return end-start;
 };
 for(let offset=0;offset<row.length;){
  const count=runAt(offset);
  if(count>=3){
   encoded.push(128+count,row[offset]);
   offset+=count;
   continue;
  }
  const start=offset++;
  while(offset<row.length&&offset-start<128&&runAt(offset)<3)offset++;
  encoded.push(offset-start,...row.subarray(start,offset));
 }
}
