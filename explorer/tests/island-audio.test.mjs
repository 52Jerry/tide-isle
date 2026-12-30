import test from 'node:test';
import assert from 'node:assert/strict';
import {createFootfallDetector,createIslandAudio} from '../dist/island-audio.js';
import {createFootsteps} from '../dist/companion-footsteps.js';
import {createVehicle,stepVehicle} from '../dist/vehicle.mjs';

test('a walking foot makes one sound at each landing and never repeats while planted',()=>{
 const footfalls=createFootfallDetector(),played=[];
 const tick=(left,right,speed)=>footfalls.update([{planted:left,id:'left'},{planted:right,id:'right'}],speed,foot=>played.push(foot.id));
 tick(true,true,1);
 tick(false,true,1);
 tick(true,false,1);
 tick(true,false,1);
 tick(true,true,1);
 tick(false,true,0);
 tick(true,true,0);
 footfalls.reset();
 tick(true,true,1);
 assert.deepEqual(played,['left','right']);
});

test('actual planted pivot and stopping steps remain audible at a lower level',()=>{
 for(const hz of [30,60,120]){
  const dt=1/hz;
  const scenarios=[
   {input:t=>({left:t<.78}),steps:6,soft:6},
   {input:t=>({forward:t<1}),steps:5,soft:2},
   {input:()=>({forward:true}),steps:6,soft:0},
   {input:()=>({}),steps:0,soft:0},
  ];
  for(const {input,steps,soft} of scenarios){
   const car=createVehicle(),planner=createFootsteps(),detector=createFootfallDetector(),levels=[];
   for(let frame=0;frame<2*hz;frame++){
    const {x,z}=car;
    stepVehicle(car,input(frame/hz),dt);
    const distance=Math.hypot(car.x-x,car.z-z),speed=Math.sign(car.speed)*distance/dt;
    detector.update(planner.step(dt,distance,car).feet,speed,(foot,level)=>{
     assert.equal(foot.planted,true);
     levels.push(level);
    });
   }
   assert.equal(levels.length,steps);
   assert.equal(levels.filter(level=>level>0&&level<1).length,soft);
  }
 }
});

test('missing contacts and reset forget a partial swing without a delayed landing',()=>{
 const detector=createFootfallDetector(),played=[];
 const read=(foot)=>detector.update([foot],0,foot=>played.push(foot));
 read({planted:false,lift:.057});
 read(undefined);
 read({planted:true,lift:0});
 read({planted:false,lift:.038});
 detector.reset();
 read({planted:true,lift:0});
 read({planted:false,lift:.004});
 read({planted:true,lift:0});
 assert.deepEqual(played,[]);
});

test('audio requires opt-in, quiet mode blocks cues, and stone and grass use separate samples',async()=>{
 const gains=[],sources=[];
 function makeNode(){return {connect(){},disconnect(){}};}
 const context={
  state:'suspended',currentTime:0,sampleRate:8000,destination:{},
  createGain(){const gain={value:0,setTargetAtTime(value){this.value=value;}};gains.push(gain);return {...makeNode(),gain};},
  createBiquadFilter(){return {...makeNode(),frequency:{value:0}};},
  createBuffer(channels,length,sampleRate){const data=new Float32Array(length);return {duration:length/sampleRate,getChannelData:()=>data};},
  createBufferSource(){return {...makeNode(),playbackRate:{},start(){sources.push(this);}};},
  async resume(){this.state='running';},
 };
 let activations=0;
 const audio=createIslandAudio({createContext:()=>{activations++;return context;}});
 audio.setQuiet(false);
 audio.footstep('stone',1);
 assert.equal(activations,0);
 assert.equal(await audio.setEnabled(true),true);
 assert.equal(activations,1);
 assert.equal(sources[0].loop,true);
 audio.setShoreDistance(22);
 const far=gains[1].value;
 audio.setShoreDistance(4);
 assert.ok(gains[1].value>far+.17);
 audio.footstep('stone',1);
 audio.footstep('grass',1);
 assert.ok(sources[1].buffer.duration<sources[2].buffer.duration);
 const regularLevel=gains.at(-1).value;
 audio.footstep('stone',0,.42);
 assert.ok(gains.at(-1).value>0&&gains.at(-1).value<regularLevel*.5);
 audio.setQuiet(true);
 audio.footstep('stone',1);
 assert.equal(sources.length,4);
 assert.equal(gains[0].value,0);
 await audio.setEnabled(false);
 audio.setQuiet(false);
 assert.equal(gains[0].value,0);
 assert.equal(audio.canPlay(),false);
});
