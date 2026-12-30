export const SCENE_PACK_URL='./assets/scene-pack.bin?v=assets-v4312-rle';
export const SCENE_PACK_FILES=Object.freeze([
 ...['grass','paving','wood','bark','stone','plaster','sand'].flatMap(kind=>['diff','nor_gl','rough'].map(channel=>`./assets/materials/${kind}-${channel}.webp`)),
 './assets/daylight/outdoor.hdr','./assets/daylight/sky.webp'
]);
export const PACK_MAGIC='BISLPK01',MAX_PACK_BYTES=8*1024*1024;
const crcTable=Uint32Array.from({length:256},(_,i)=>{let value=i;for(let bit=0;bit<8;bit++)value=value&1?(value>>>1)^0xedb88320:value>>>1;return value>>>0;});
export function crc32(bytes){let value=0xffffffff;for(const byte of bytes)value=(value>>>8)^crcTable[(value^byte)&255];return((value^0xffffffff)>>>0).toString(16).padStart(8,'0');}

export function parseScenePack(buffer){
 if(!(buffer instanceof ArrayBuffer)||buffer.byteLength<12||buffer.byteLength>MAX_PACK_BYTES)throw new Error('Invalid scene asset pack size');
 const bytes=new Uint8Array(buffer),decoder=new TextDecoder('utf-8',{fatal:true});
 if(decoder.decode(bytes.subarray(0,8))!==PACK_MAGIC)throw new Error('Invalid scene asset pack signature');
 const length=new DataView(buffer).getUint32(8,true),start=12+length;
 if(!length||length>65536||start>bytes.length)throw new Error('Invalid scene asset pack header');
 const manifest=JSON.parse(decoder.decode(bytes.subarray(12,start))),entries=new Map();
 if(manifest.version!==1||!Array.isArray(manifest.files)||manifest.files.length!==SCENE_PACK_FILES.length)throw new Error('Unsupported scene asset pack');
 let offset=0;
 for(const row of manifest.files){
  const mime=row?.url?.endsWith('.hdr')?'application/octet-stream':'image/webp';
  if(!SCENE_PACK_FILES.includes(row?.url)||entries.has(row.url)||row.mime!==mime||!Number.isSafeInteger(row.offset)||row.offset!==offset||!Number.isSafeInteger(row.length)||row.length<1||!Number.isSafeInteger(row.offset+row.length)||start+row.offset+row.length>bytes.length||!(/^[a-f0-9]{8}$/).test(row.crc32)||!(/^[a-f0-9]{64}$/).test(row.sha256))throw new Error('Invalid scene asset pack member');
  entries.set(row.url,row);offset+=row.length;
 }
 if(start+offset!==bytes.length)throw new Error('Invalid scene asset pack payload');
 return{read(url){const row=entries.get(url);if(!row)throw new Error('Unknown scene asset');const data=bytes.subarray(start+row.offset,start+row.offset+row.length);if(crc32(data)!==row.crc32)throw new Error('Scene asset checksum mismatch');return data.slice().buffer;}};
}
