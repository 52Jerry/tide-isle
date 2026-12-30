export const STAR_POSITIONS=Object.freeze([1.6,1.0,.18,-.5,-1.2,-1.95,-2.77,2.58].map((a,i)=>Object.freeze({x:Math.cos(a)*11.9,z:Math.sin(a)*(i===0?7.5:8.4)})));
export const STAR_PICKUP_RADIUS=1.28;
export function createStarHunt(){
  let running=false,finished=false,seconds=0;const collected=new Set();
  function snapshot(){return {running,finished,seconds,count:collected.size,total:STAR_POSITIONS.length,collected:[...collected]};}
  return {
    isRunning:()=>running,
    start(){running=true;finished=false;seconds=0;collected.clear();return snapshot();},
    restore(value){
      const {seconds:time,collected:found}=value??{};
      if(!Number.isFinite(time)||time<0||!Array.isArray(found)||found.length>STAR_POSITIONS.length
        ||new Set(found).size!==found.length||found.some(index=>!Number.isInteger(index)||index<0||index>=STAR_POSITIONS.length))return null;
      seconds=time;collected.clear();for(const index of found)collected.add(index);
      finished=collected.size===STAR_POSITIONS.length;running=!finished;
      return snapshot();
    },
    stop(){running=false;finished=false;return snapshot();},
    snapshot,
    step(position,dt){
      const pickups=[];if(!running)return {state:snapshot(),pickups};
      seconds+=Math.max(0,Math.min(dt,.25));
      STAR_POSITIONS.forEach((p,i)=>{if(!collected.has(i)&&Math.hypot(p.x-position.x,p.z-position.z)<STAR_PICKUP_RADIUS){collected.add(i);pickups.push(i);}});
      if(collected.size===STAR_POSITIONS.length){running=false;finished=true;}
      return {state:snapshot(),pickups};
    }
  };
}
