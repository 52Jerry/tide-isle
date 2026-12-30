const angle=(a,b,t)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*t;
export function createRemotePresence({delay=600,staleAfter=2500}={}){
 const tracks=new Map();let lastReceive=-Infinity,lastServerTime=-Infinity;
 function receive(value,now){
  if(value.serverTime<=lastServerTime)return;lastServerTime=value.serverTime;lastReceive=now;const visible=new Set();
  for(const player of value.players){if(player.mine)continue;visible.add(player.id);let track=tracks.get(player.id);if(!track){track={samples:[],latest:null,expires:now};tracks.set(player.id,track);}
   track.expires=now+Math.max(0,player.expiresAt-value.serverTime);if(track.latest&&track.latest.instance!==player.instance)track.samples=[];const latest=track.samples.at(-1);
   if(!latest||player.updatedAt>latest.updatedAt){const sample={...player,time:now+player.updatedAt-value.serverTime};if(latest&&Math.hypot(sample.x-latest.x,sample.z-latest.z)>5)track.samples=[];track.samples.push(sample);track.samples=track.samples.slice(-8);}
   if(player.waveAt&&player.waveAt!==track.latest?.waveAt)track.waveLocal=now-(value.serverTime-player.waveAt);
   track.latest=player;
  }
  for(const id of tracks.keys())if(!visible.has(id))tracks.delete(id);
 }
 function sample(now){
  if(now-lastReceive>staleAfter)return[];const result=[];
  for(const [id,track]of tracks){if(track.expires<=now)continue;const samples=track.samples,t=now-delay;let a=samples[0],b=a;for(const point of samples){if(point.time<=t)a=point;if(point.time>=t){b=point;break;}b=point;}
   const f=a===b?1:Math.max(0,Math.min(1,(t-a.time)/(b.time-a.time))),mix=k=>a[k]+(b[k]-a[k])*f;
   result.push({id,nickname:track.latest.nickname,x:mix('x'),z:mix('z'),heading:angle(a.heading,b.heading,f),seatBlend:mix('seatBlend'),waveAt:track.waveLocal!==undefined&&now-track.waveLocal<3200?track.latest.waveAt:null});
  }return result;
 }
 return{receive,sample,clear(){tracks.clear();lastReceive=-Infinity;lastServerTime=-Infinity;}};
}
