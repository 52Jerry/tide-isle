export const HALL_SCRAPS=Object.freeze([{x:-3.8,z:7.2},{x:-7.4,z:6.5},{x:-9.9,z:4.4}].map(Object.freeze));
export const HALL_LAMPS=Object.freeze([{x:-8.6,z:10.7},{x:-6.4,z:10.7},{x:-4.2,z:10.7}].map(Object.freeze));
export const hallPlazaContains=(x,z,padding=0)=>((x+6.4)/(4.1+padding))**2+((z-10.7)/(1.8+padding))**2<=1;
const near=(player,target,radius)=>Number.isFinite(player?.x)&&Number.isFinite(player?.z)&&Math.hypot(player.x-target.x,player.z-target.z)<radius;
export function createHallStroll(){
 let status='loading',data=null,day=null,busy=false,collected=new Set();
 function sync(value){status=value.status;busy=Boolean(value.busy);data=value.data??null;if(data?.day!==day){collected.clear();day=data?.day??null;}if(!['ready','offline'].includes(status))collected.clear();}
 const mine=()=>Boolean(data?.lanterns?.some(l=>l.mine));
 function phase(){return status!=='ready'?status:mine()?'contributed':data.lanterns.length===3?'complete':collected.size<3?'collect':'deliver';}
 function next(){if(phase()==='collect')return HALL_SCRAPS.find((_,i)=>!collected.has(i));if(phase()==='deliver')return HALL_LAMPS.find((_,i)=>!data.lanterns.some(l=>l.slot===i));return null;}
 function context(player){if(status!=='ready'||busy)return null;if(phase()==='collect'){const index=HALL_SCRAPS.findIndex((p,i)=>!collected.has(i)&&near(player,p,1.45));return index<0?null:{id:'hall:scrap:'+index,label:'收起一片海风碎光'};}if(phase()==='deliver'){const index=HALL_LAMPS.findIndex((p,i)=>!data.lanterns.some(l=>l.slot===i)&&near(player,p,2.05));return index<0?null:{id:'hall:lamp:'+index,label:'把碎光放进海风灯 '+(index+1)};}return null;}
 function collect(index,player){if(phase()!=='collect'||busy||!Number.isInteger(index)||!HALL_SCRAPS[index]||collected.has(index)||!near(player,HALL_SCRAPS[index],1.45))return false;collected.add(index);return true;}
 function canLight(index,player){return phase()==='deliver'&&!busy&&Number.isInteger(index)&&Boolean(HALL_LAMPS[index])&&!data.lanterns.some(l=>l.slot===index)&&near(player,HALL_LAMPS[index],2.05);}
 function snapshot(){return{phase:phase(),collected:[...collected],count:collected.size,day,target:next(),busy,lanterns:data?.lanterns??[]};}
 return{sync,context,collect,canLight,snapshot};
}
