import {DatabaseSync} from 'node:sqlite';import {readFile,readdir} from 'node:fs/promises';
import {handleHallPresence} from '../lib/hall-presence-api.mjs';import {handleHalls} from '../lib/hall-api.mjs';import {handleHallRound} from '../lib/hall-round-api.mjs';import {ROUND_SHELLS} from '../explorer/dist/coop-round-rules.mjs';
const sql=(await Promise.all((await readdir(new URL('../drizzle/',import.meta.url))).filter(n=>n.endsWith('.sql')).sort().map(n=>readFile(new URL('../drizzle/'+n,import.meta.url),'utf8')))).join('\n');
export async function fixture(t){
 const sqlite=new DatabaseSync(':memory:');sqlite.exec('PRAGMA foreign_keys=ON');sqlite.exec(sql);t.after(()=>sqlite.close());
 const database={
  prepare(query){
   return{bind(...args){
    const statement=sqlite.prepare(query);
    const read=()=>({results:statement.all(...args)});
    return{
     async first(){return statement.get(...args)??null;},
     async all(){return read();},
     run(){return /^\s*SELECT\b/i.test(query)?read():statement.run(...args);},
    };
   }};
  },
  async batch(statements){
   sqlite.exec('BEGIN');
   try{const results=statements.map(statement=>statement.run());sqlite.exec('COMMIT');return results;}
   catch(error){sqlite.exec('ROLLBACK');throw error;}
  },
 };
 const actors=Object.fromEntries(['a','b','c','d','e','z'].map(userId=>[userId,{userId,email:userId+'@private.test',fullName:'PRIVATE_REAL_NAME'}])),keys={},clock={now:Date.UTC(2026,10,18,1)};let hall;
 async function rpc(handler,actor,body,id=hall,headers={}){const r=await handler(new Request('https://round.test/api/halls'+(id?'/'+id:''),{method:body?'POST':'GET',headers:{...(body?{Origin:'https://round.test','Content-Type':'application/json'}:{}),...headers},...(body?{body:JSON.stringify({sessionKey:keys[actor],...body})}:{})}),{database,identity:actors[actor],now:()=>clock.now},id);const data=await r.json();if(data.sessionKey)keys[actor]=data.sessionKey;return{status:r.status,data};}
 const halls=(a,b,id)=>rpc(handleHalls,a,b,id),call=(a,b,id,headers)=>rpc(handleHallRound,a,b,id,headers);
 for(const a of Object.keys(actors))await halls(a,null,null);
 hall=(await halls('a',{title:'海风客厅',hostName:'岛主',description:'',theme:'ocean'},null)).data.hall.id;
 const token=Buffer.from(crypto.getRandomValues(new Uint8Array(32))).toString('base64url');await halls('a',{action:'invite',token,operationId:crypto.randomUUID()},hall);for(const a of ['b','c','d','e'])await halls(a,{action:'join',token,nickname:'伙伴'+a},hall);
 async function enter(a){return rpc(handleHallPresence,a,{action:'enter',leaseId:crypto.randomUUID(),generation:(await rpc(handleHallPresence,a)).data.ownLease?.generation??0});}
 function position(a,slot,extra={}){const p=ROUND_SHELLS[slot];sqlite.prepare('UPDATE hall_presence SET x=?,z=?,updated_at=?,expires_at=?,seat_blend=? WHERE hall_id=? AND user_id=?').run(extra.x??p.x,extra.z??p.z,extra.updatedAt??clock.now,clock.now+12000,extra.seatBlend??0,hall,a);}
 async function create(){return call('a',{action:'create',operationId:crypto.randomUUID()});}
 async function ready(a,roundId){return call(a,{action:'ready',roundId,ready:true});}
 async function start(){await enter('a');await enter('b');const r=(await create()).data.round.id;await ready('a',r);await ready('b',r);const result=await call('a',{action:'start',roundId:r});clock.now+=3000;position('a',0);position('b',3);return{r,result};}
 return{sqlite,database,actors,keys,clock,hall,halls,call,enter,position,create,ready,start};
}
