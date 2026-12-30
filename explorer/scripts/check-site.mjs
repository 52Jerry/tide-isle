import {checkGenerated} from './content-build.mjs';
import {readdir,readFile,stat} from 'node:fs/promises';import {resolve,dirname,relative} from 'node:path';import {spawnSync} from 'node:child_process';
const root=resolve(import.meta.dirname,'..'),dist=resolve(root,'dist');let failures=0;const files=[];
const serverRoutes=new Set(['/hall','/pet-island','/signin-with-chatgpt','/signout-with-chatgpt']); // Worker, hosted assets and Sites gateway routes.
try{await checkGenerated();console.log('Generated content matches source configuration.')}catch(error){console.error(error.message);failures++;}
async function walk(folder){for(const entry of await readdir(folder,{withFileTypes:true})){const path=resolve(folder,entry.name);if(entry.isDirectory())await walk(path);else files.push(path)}}await walk(dist);
for(const file of files){const ext=file.split('.').at(-1);if(!['js','mjs','html','css'].includes(ext))continue;if(['js','mjs'].includes(ext)){const check=spawnSync(process.execPath,['--check',file],{encoding:'utf-8'});if(check.status){console.error(check.stderr);failures++;}}
 const source=await readFile(file,'utf-8'),patterns=ext==='html'?[/\b(?:src|href)=["']([^"']+)["']/g]:['js','mjs'].includes(ext)?[/\bfrom\s+["'](\.[^"']+)["']/g,/\bimport\s+["'](\.[^"']+)["']/g,/\bimport\(["'](\.[^"']+)["']\)/g]:[/url\(["']?(\.[^)'"?]+)["']?\)/g];
 for(const pattern of patterns)for(const match of source.matchAll(pattern)){const link=match[1].split(/[?#]/)[0];if(!link||serverRoutes.has(link)||/^(https?:|data:|mailto:|tel:|\/\/)/.test(link))continue;const path=resolve(dirname(file),link);try{const info=await stat(path);if(!info.isFile()&&!info.isDirectory())throw new Error()}catch{console.error(`Missing local reference: ${relative(dist,file)} -> ${link}`);failures++;}}
}
const assets=files.filter(p=>p===resolve(dist,'assets/scene-pack.bin')||p===resolve(dist,'assets/scene-pack.json')||p.includes(`${resolve(dist,'assets','materials')}`)&&p.endsWith('.webp')||p.endsWith('/outdoor.hdr')||p.endsWith('\\outdoor.hdr')||p.endsWith('/sky.webp')||p.endsWith('\\sky.webp'));
const code=files.filter(p=>/\.(js|mjs|css)$/.test(p)),payload=(await Promise.all([...assets,...code].map(async p=>(await stat(p)).size))).reduce((a,b)=>a+b,0),budget=5*1024*1024;
console.log(`Static files: ${files.length}; conservative scene payload: ${(payload/1048576).toFixed(2)} MiB / 5 MiB budget`);if(payload>budget){console.error('Scene payload exceeds budget');failures++;}if(failures)process.exitCode=1;else console.log('Syntax, local links and delivery budget passed.');
