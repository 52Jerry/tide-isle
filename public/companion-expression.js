import {REACTION_DURATIONS,reactionEnvelope} from './companion-reaction.mjs';
const clamp=n=>Math.max(0,Math.min(1,n)),ease=n=>{n=clamp(n);return n*n*(3-2*n);},mix=(a,b,w)=>a+(b-a)*w;
// The upper lid closes quickly, rests briefly, and opens more gently.
const blinkPulse=(time,start,length)=>{
 const progress=(time-start)/length;
 return ease(progress/.30)*(1-ease((progress-.42)/.58));
};
const window=(time,start,end,fade=.16)=>ease((time-start)/fade)*ease((end-time)/fade);
// Hold each point briefly, then refocus. The last point returns to center
// so the repeating idle cycle never jumps at its boundary.
const idleFocus=[
 [0,0,0],[1.64,-.020,-.006],[4.27,.017,.004],
 [7.38,.004,.018],[9.61,-.015,.006],[11.48,0,0],
];
function aimEyes(expression,cycle,moving){
 let index=idleFocus.length-1;
 while(cycle<idleFocus[index][0])index--;
 const [start,x,y]=idleFocus[index],previous=idleFocus[Math.max(0,index-1)];
 const change=ease((cycle-start)/.14),still=1-moving;
 expression.gazeX=mix(previous[1],x,change)*still;
 expression.gazeY=mix(previous[2],y,change)*still+.032*moving;
}
// Base blinking keeps its timing. Every reaction channel blends back into the
// current base pose, including its last frame and the movement fade-out.
export function sampleExpression(time,interactionAge=null,reducedMotion=false,{kind='greeting',strength,moving=0}={}){
 time=Number.isFinite(time)?time:0;moving=clamp(Number.isFinite(moving)?moving:0);
 const e={name:'smile',eyes:[1,1],happy:.16,mouthOpen:.16,mouthWidth:1,brow:.08,blush:.24,gazeX:0,gazeY:0,tilt:0};if(reducedMotion)return e;
 const cycle=((time%12)+12)%12,pleased=window(cycle,8.0,9.3,.35)*(1-moving);
 let blink=Math.max(blinkPulse(cycle,2.75,.23),blinkPulse(cycle,6.30,.21),blinkPulse(cycle,6.62,.19),blinkPulse(cycle,10.45,.24));
 aimEyes(e,cycle,moving);e.happy+=pleased*.18;e.eyes=[1-pleased*.06,1-pleased*.06];e.mouthOpen+=Math.sin(time*1.2)*.035*(1-moving*.8)+pleased*.06;e.mouthWidth+=Math.sin(time*.7)*.015;e.brow+=pleased*.08;e.blush+=pleased*.025;e.tilt=pleased*.012;
 const duration=REACTION_DURATIONS[kind],valid=Number.isFinite(interactionAge)&&interactionAge>=0&&duration&&interactionAge<duration,w=valid?clamp(Number.isFinite(strength)?strength:reactionEnvelope(interactionAge,duration)):0;
 if(w>0){
  const age=interactionAge,surprise=kind==='greeting'?window(age,0,.48,.14):0,delight=window(age,.26,kind==='greeting'?1.65:1.45,.25),wink=kind==='greeting'?window(age,1.65,2.35,.22):0;
  const target={happy:.25+delight*.58+wink*.12,mouthOpen:.23+delight*.40+wink*.06-surprise*.06,mouthWidth:1+delight*.06-surprise*.12,brow:.08+surprise*.30+delight*.12,blush:.24+delight*.08+wink*.04,gazeX:0,gazeY:0,tilt:kind==='greeting'?-.025*wink+.015*surprise:.015*delight};
  for(const key of Object.keys(target))e[key]=mix(e[key],target[key],w);
  e.eyes=[mix(e.eyes[0],1+surprise*.04-delight*.16,w),mix(e.eyes[1],(1+surprise*.04-delight*.16)*(1-wink*.90),w)];
  // Fade the spontaneous blink out while the greeting deliberately winks.
  blink*=1-w*ease(wink/.4);
  if(w>.25)e.name=delight>.4?'delighted':wink>.4?'wink':surprise>.2?'curious':'smile';
 }
 e.eyes=e.eyes.map(v=>Math.max(0,Math.min(1.05,v*(1-blink))));if(blink>.7)e.name='blink';return e;
}
