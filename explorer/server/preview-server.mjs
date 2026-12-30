// Loopback acceptance only. Cookie-controlled identities are not authentication.
// This file and every __preview route must stay out of a production Worker.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { handleVisitorAccount } from './visitor-account-api.mjs';
const root=resolve(import.meta.dirname,'..'),dist=resolve(root,'dist'),port=8874,origin=`http://127.0.0.1:${port}`;
const sqlite=new DatabaseSync(':memory:');sqlite.exec('PRAGMA foreign_keys=ON');sqlite.exec(await readFile(resolve(root,'server/schema.sql'),'utf8'));
const database={prepare(sql){return{bind(...args){return{async first(){return sqlite.prepare(sql).get(...args)??null},run(){return sqlite.prepare(sql).run(...args)}}}}},async batch(statements){sqlite.exec('BEGIN');try{const result=statements.map(s=>s.run());sqlite.exec('COMMIT');return result}catch(e){sqlite.exec('ROLLBACK');throw e}}};
const identities=Object.fromEntries(['a','b','c'].map(id=>[id,{userId:`explorer-local-${id}`,email:`${id}@preview.test`,fullName:`本地居民 ${id.toUpperCase()}`} ]));
const context=identity=>({database,identity,signInPath:'/__preview/auth-help',signOutPath:'/__preview/auth-help'});
const complete=JSON.parse(await readFile(resolve(root,'tests/complete-visitor.fixture.json'),'utf8'));
const empty={format:'blue-isle-visitor-save',schemaVersion:1,progress:{done:[],notes:[],active:false},records:{},visited:[],quality:'lite'};
async function api(identity,method='GET',body){return handleVisitorAccount(new Request(origin+'/api/visitor-account',{method,headers:body?{Origin:origin,'Content-Type':'application/json'}:{},...(body?{body:JSON.stringify(body)}:{})}),context(identity));}
for(const id of ['a','b']){const session=await(await api(identities[id])).json();await api(identities[id],'POST',{sessionKey:session.sessionKey,operationId:crypto.randomUUID(),archive:id==='a'?complete:empty});}
const mime={'.html':'text/html; charset=utf-8','.mjs':'text/javascript; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.hdr':'application/octet-stream','.exr':'application/octet-stream'};
const server=createServer(async(req,res)=>{
 try{
  if(req.headers.host!==`127.0.0.1:${port}`){res.writeHead(403);res.end();return;}
  const url=new URL(req.url,origin),headers=new Headers(req.headers);let body;
  if(!['GET','HEAD'].includes(req.method)){const chunks=[];let size=0;for await(const chunk of req){size+=chunk.length;if(size>131072){res.writeHead(413);res.end();return;}chunks.push(chunk);}body=Buffer.concat(chunks);}
  const cookie=req.headers.cookie||'',id=/(?:^|;\s*)visitor_preview_identity=([abc])(?:;|$)/.exec(cookie)?.[1]||'guest';
  const offline=/(?:^|;\s*)visitor_preview_offline=1(?:;|$)/.test(cookie),identity=identities[id]??null;
  let response;
  if(url.pathname==='/api/visitor-account'){
   response=offline?Response.json({error:'unavailable',message:'本地测试：账号服务暂时离线。'},{status:503}):await handleVisitorAccount(new Request(url,{method:req.method,headers,...(body?{body}:{})}),context(identity));
  }else if(url.pathname==='/__preview/tools.mjs'&&req.method==='GET'){
   response=new Response(await readFile(resolve(root,'server/preview-tools.mjs')),{headers:{'Content-Type':mime['.mjs']}});
  }else if(url.pathname.startsWith('/__preview/')){
   if(req.method==='POST'&&(headers.get('Origin')!==origin||headers.get('Content-Type')!=='application/json'))response=Response.json({error:'origin'},{status:403});
   else if(url.pathname==='/__preview/session'&&req.method==='GET')response=Response.json({identity:id,offline});
   else if(url.pathname==='/__preview/session'&&req.method==='POST'){
    const chosen=JSON.parse(body).identity;
    response=['guest','a','b','c'].includes(chosen)?Response.json({identity:chosen},{headers:{'Set-Cookie':`visitor_preview_identity=${chosen}; Path=/; HttpOnly; SameSite=Strict`}}):Response.json({error:'identity'},{status:400});
   }else if(url.pathname==='/__preview/connectivity'&&req.method==='POST'){
    response=Response.json({},{headers:{'Set-Cookie':`visitor_preview_offline=${JSON.parse(body).offline?'1':'0'}; Path=/; HttpOnly; SameSite=Strict`}});
   }else if(url.pathname==='/__preview/remote-change'&&req.method==='POST'&&identity){
    const current=await(await api(identity)).json();
    response=current.archive?await api(identity,'PUT',{sessionKey:current.sessionKey,revision:current.revision,operationId:crypto.randomUUID(),archive:{...current.archive,quality:current.archive.quality==='lite'?'standard':'lite'}}):Response.json({error:'no_archive'},{status:404});
   }else if(url.pathname==='/__preview/auth-help')response=new Response('<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>本地验收身份</title><p>真实登录尚未接入。请返回小岛，在本地验收控制台选择受控身份。</p><a href="/explore.html">返回小岛</a></html>',{headers:{'Content-Type':mime['.html']}});
   else response=new Response('Not found',{status:404});
  }else if(req.method==='GET'){
   const path=resolve(dist,decodeURIComponent(url.pathname==='/'?'/explore.html':url.pathname).slice(1));
   if(!path.startsWith(dist+String.fromCharCode(92))&&!path.startsWith(dist+'/'))response=new Response('Forbidden',{status:403});
   else{try{let data=await readFile(path);if(path===resolve(dist,'explore.html'))data=Buffer.from(data.toString().replace('</body>','<script type="module" src="/__preview/tools.mjs"></script></body>'));response=new Response(data,{headers:{'Content-Type':mime[extname(path)]||'application/octet-stream'}});}catch(e){if(e.code==='ENOENT')response=new Response('Not found',{status:404});else throw e;}}
  }else response=new Response('Not found',{status:404});
  res.writeHead(response.status,{...Object.fromEntries(response.headers),'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(Buffer.from(await response.arrayBuffer()));
 }catch(e){console.error('Local preview request failed:',e.message);res.writeHead(500);res.end('Local preview error');}
});
server.listen(port,'127.0.0.1',()=>process.stdout.write(`Local integrated explorer: ${origin}/explore.html\n`));
function close(){server.close(()=>{sqlite.close();process.exit(0)});server.closeIdleConnections();}process.on('SIGINT',close);process.on('SIGTERM',close);
