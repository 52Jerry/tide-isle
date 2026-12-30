export const ROUND_SECONDS=90,ROUND_COUNTDOWN=3000,ROUND_GOAL=6,ROUND_PERSON_LIMIT=4;
export const ROUND_PICKUP_RANGE=1.6,ROUND_CONFIRMED_RANGE=2.25,ROUND_POSITION_MAX_AGE=2500;
export const ROUND_SHELLS=Object.freeze([
 {x:-3.8,z:7.2},{x:-7.4,z:6.5},{x:-9.9,z:4.4},
 {x:.8,z:7.5},{x:5.4,z:7.7},{x:9.4,z:4.2},
].map(Object.freeze));
export function roundPhase(round,now){
 if(!round)return'idle';if(round.status!=='active')return round.status;
 return now<round.startsAt?'countdown':now>=round.deadline?'confirming':'playing';
}
export function roundContext(state,player,now){
 const r=state?.round;if(state?.status!=='ready'||state.busy||roundPhase(r,now)!=='playing'||!r.members.some(m=>m.mine&&m.playing&&m.count<ROUND_PERSON_LIMIT))return null;
 const slot=ROUND_SHELLS.findIndex((p,i)=>!r.pickups.some(s=>s.slot===i)&&Math.hypot(player.x-p.x,player.z-p.z)<ROUND_PICKUP_RANGE);
 return slot<0?null:{id:'coop:shell:'+slot,label:'拾起海风贝 '+(slot+1)};
}
export function roundTarget(state,player,now){
 const r=state?.round;if(state?.status!=='ready'||roundPhase(r,now)!=='playing'||!r.members.some(m=>m.mine&&m.playing&&m.count<ROUND_PERSON_LIMIT))return null;
 return ROUND_SHELLS.map((p,slot)=>({...p,slot})).filter(p=>!r.pickups.some(s=>s.slot===p.slot)).sort((a,b)=>Math.hypot(player.x-a.x,player.z-a.z)-Math.hypot(player.x-b.x,player.z-b.z))[0]??null;
}
