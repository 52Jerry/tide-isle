import {sampleFooting} from './companion-footing.mjs?v=assets-v4312';
const DUTY=.58,CYCLE=1.05,HALF_STANCE=CYCLE*DUTY/2;
const CREEP_START_SPEED=.68,CREEP_END_SPEED=.80;
const STRIDE_START_SPEED=.62,STRIDE_STOP_SPEED=.34;
const MIN_STEP_CLEARANCE=.018;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease=v=>{v=clamp(v,0,1);return v*v*(3-2*v);};
const mix=(a,b,t)=>a+(b-a)*t;
const angle=value=>Math.atan2(Math.sin(value),Math.cos(value));
const turn=(a,b,t)=>a+angle(b-a)*t;
const groundGrade=({normal})=>({x:-normal.x/normal.y,z:-normal.z/normal.y});
const mixGrade=(from,to,t)=>({x:mix(from.x,to.x,t),z:mix(from.z,to.z,t)});

// Contacts live in world coordinates. A planted foot is never advanced with the body.
export function createFootsteps({groundHeight=()=>.28}={}){
  let body=null,worldHip=null,hipSeed=null,travel=CYCLE*.29,walking=false,settling=null,lastDirection=1;
  const feet=[{side:-.19},{side:.19}];
  const toWorld=(x,z,c)=>({x:c.x+Math.cos(c.heading)*x+Math.sin(c.heading)*z,z:c.z-Math.sin(c.heading)*x+Math.cos(c.heading)*z});
  const departureGrade=f=>groundGrade(f.surface??sampleFooting(f.point.x,f.point.z,f.yaw,groundHeight,f.height));
  function reset(c){worldHip=hipSeed;hipSeed=null;travel=CYCLE*.29;walking=false;settling=null;feet.forEach(f=>{f.point=f.anchor=toWorld(f.side,0,c);f.height=f.walkStartHeight=0;f.yaw=f.fromYaw=c.heading;f.stance=true;f.from={...f.point};f.start=0;f.surface=f.goalSurface=null;f.goalTarget=null;});body={...c};}
  function beginAdjustment(c,turnRate){
    let next=null,priority=0;
    for(const foot of feet){
      const target=toWorld(foot.side,0,c);
      const offset=Math.hypot(foot.point.x-target.x,foot.point.z-target.z);
      const yaw=Math.abs(angle(c.heading-foot.yaw));
      if(foot.stance&&offset<.055&&yaw<=.04)continue;
      // Finish any interrupted swing first. During a pivot, prefer the
      // foot furthest from a comfortable stance, with the inside foot first
      // when both feet are equally far from the new heading.
      const score=offset+.22*yaw+(foot.stance?0:1)+Math.sign(turnRate)*foot.side*.01;
      if(score<=priority)continue;
      priority=score;
      const clearance=clamp(MIN_STEP_CLEARANCE+.07*(offset+.22*yaw),MIN_STEP_CLEARANCE,.04);
      // An interrupted swing already clears the ground. Bound its arc so
      // easing into the final footprint cannot lift the shoe a second time.
      const airborne=!foot.stance&&foot.height>=MIN_STEP_CLEARANCE;
      next={foot,from:{...foot.point},yaw:foot.yaw,lift:foot.height,elapsed:0,
        duration:.22-.065*ease((Math.abs(turnRate)-.35)/1.75),
        clearance:airborne?Math.min(clearance,foot.height/Math.PI):clearance};
    }
    if(next)next.fromGrade=departureGrade(next.foot);
    return next;
  }
  return {reset({worldHip:seed}={}){body=null;hipSeed=Number.isFinite(seed)?seed:null;},step(dt,distance,movement={}){
    const heading=Number.isFinite(movement.heading)?movement.heading:body?.heading||0,direction=movement.speed<0?-1:1;
    const c={heading,x:Number.isFinite(movement.x)?movement.x:(body?.x||0)+Math.sin(heading)*distance*direction,z:Number.isFinite(movement.z)?movement.z:(body?.z||0)+Math.cos(heading)*distance*direction};
    if(!body||Math.hypot(c.x-body.x,c.z-body.z)>1.4)reset(c);
    // Compare with the planted foot headings, not the previous frame. Slow
    // rotation must accumulate, while tiny standing jitter should not step.
    const turnRate=dt>0?angle(heading-body.heading)/dt:0;
    const moving=distance>.00035&&dt>0,speed=dt>0?distance/dt:0;
    const dx=c.x-body.x,dz=c.z-body.z;
    const lateralDistance=Math.abs(Math.cos(heading)*dx-Math.sin(heading)*dz);
    // When terrain redirects a slow walk sideways, take short recovery
    // steps. A distance-driven forward stride can keep a shoe suspended
    // for seconds while the body slowly slides along the boundary.
    const creeping=distance>0&&lateralDistance>distance*.45
      &&speed<(walking?CREEP_START_SPEED:CREEP_END_SPEED);
    // A light tap shifts weight before committing to a full stride. On
    // release, start the last short step while the body is still slowing.
    // Let an in-progress recovery reach its footprint before rephasing.
    // The next stride's landing point may be behind the raised shoe during
    // a reversal, even though the recovery is already touching down ahead.
    const landingSoon=settling?.target&&settling.duration-settling.elapsed<=.05;
    const recovering=direction!==lastDirection&&(settling?.interruptedStride||landingSoon);
    const striding=moving&&!creeping&&!recovering&&speed>(walking?STRIDE_STOP_SPEED:STRIDE_START_SPEED);
    const turning=!striding&&feet.some(f=>Math.abs(angle(heading-f.yaw))>.04);
    const rephased=striding&&(!walking||direction!==lastDirection);
    let shortStep=null;
    if(striding){
      if(rephased){
        // Rephase around the foot that is actually supporting the body. Using
        // the left foot unconditionally planted an airborne shoe instantly.
        const airborne=feet.findIndex(f=>!f.stance);
        const forwardX=Math.sin(heading)*direction,forwardZ=Math.cos(heading)*direction;
        const strideOffset=foot=>(foot.point.x-c.x)*forwardX+(foot.point.z-c.z)*forwardZ;
        let support=0;
        if(airborne>=0)support=1-airborne;
        else if(strideOffset(feet[1])>strideOffset(feet[0]))support=1;
        // An interrupted lift needs time to finish descending, even when the
        // new direction would put it near the end of the walking cycle.
        const remaining=airborne<0?0:Math.min(.4,feet[airborne].height*1.8/CYCLE);
        let u=clamp((HALF_STANCE-strideOffset(feet[support]))/CYCLE,airborne<0?0:DUTY-.5+.001,airborne<0?DUTY-.01:.5-Math.max(.001,remaining));
        // If both shoes are already down, keep them there rather than
        // scheduling a nearly finished swing that jumps in the next frame.
        if(airborne<0&&u>.40&&u<.50)u=.50;
        travel=CYCLE*((u-support*.5+1)%1);
        feet.forEach((foot,i)=>{
          const phase=(travel/CYCLE+i*.5)%1;
          foot.walkStartHeight=foot.height;foot.stance=phase<DUTY;foot.anchor={...foot.point};
          foot.from={...foot.point};foot.fromYaw=foot.yaw;foot.start=phase;
          foot.fromGrade=departureGrade(foot);
          foot.filteredLandingGrade=null;
        });
      }
      travel+=distance;settling=null;
      feet.forEach((f,i)=>{
        const u=(travel/CYCLE+i*.5)%1,stance=u<DUTY;
        if(stance){
          if(!f.stance){
            // Land at the swing boundary inside this frame. The preceding
            // sample may still be short of the target at lower frame rates.
            const fraction=clamp(1-u*CYCLE/distance,0,1);
            const landingBody={x:mix(body.x,c.x,fraction),z:mix(body.z,c.z,fraction),heading:turn(body.heading,heading,fraction)};
            f.anchor=toWorld(f.side,HALF_STANCE*direction,landingBody);
            f.yaw=landingBody.heading;
          }
          f.point={...f.anchor};f.height=0;f.goalTarget=null;
        }
        else{
          if(f.stance){
            f.from={...f.anchor};
            f.fromYaw=f.yaw;
            f.start=u;
            f.walkStartHeight=0;
            f.fromGrade=departureGrade(f);
            f.filteredLandingGrade=null;
          }
          const progress=clamp((u-f.start)/Math.max(.01,1-f.start),0,1),target=toWorld(f.side,((1-u)*CYCLE+HALF_STANCE)*direction,c),t=ease(progress);
          f.progress=progress;
          f.goalTarget=target;f.goalHeading=heading;f.remaining=(1-u)*CYCLE*direction;
          f.point={x:mix(f.from.x,target.x,t),z:mix(f.from.z,target.z,t)};
          f.height=f.walkStartHeight>0?f.walkStartHeight*(1-t):Math.sin(progress*Math.PI)*.095*Math.min(1,(1-f.start)/(1-DUTY));
          f.yaw=turn(f.fromYaw,heading,t);
        }
        f.stance=stance;
      });
    }else{
      feet.forEach(f=>f.goalTarget=null);
      if(walking||(!settling&&(turning||distance>0))){
        settling=beginAdjustment(c,turnRate);
        if(settling)settling.interruptedStride=walking&&!settling.foot.stance;
      }
      if(settling){
        settling.elapsed+=dt;
        const {foot:f,from,yaw,lift,elapsed,duration,clearance}=settling;
        const t=ease(elapsed/duration);
        const target=settling.target??{...toWorld(f.side,0,c),heading};
        // Commit to a patch of ground while coasting out of a turn.
        // During a pivot the next footprint still follows the steering.
        if(t>=.40&&distance>0&&Math.abs(turnRate)<.35)settling.target=target;
        f.goalTarget=target;f.goalHeading=target.heading;f.remaining=0;
        f.point={x:mix(from.x,target.x,t),z:mix(from.z,target.z,t)};
        f.height=(1-t)*lift+Math.sin(t*Math.PI)*clearance;
        f.stance=t>=1;
        f.yaw=turn(yaw,target.heading,t);
        if(!f.stance){
          settling.progress=t;
          shortStep=settling;
        }
        if(f.stance){
          f.anchor={x:target.x,z:target.z};f.height=0;f.yaw=target.heading;
          settling=beginAdjustment(c,turnRate);
        }
      }
    }
    walking=striding;if(striding)lastDirection=direction;body={...c};
    const ground=groundHeight(c.x,c.z);
    const result=feet.map(f=>{
      const adjusting=shortStep?.foot===f;
      let landing=null,grade=null;
      if(!f.stance&&f.goalTarget){
        const goal=f.goalTarget,yaw=f.goalHeading;
        // A small change in landing position can put the other half of the
        // sole on the path. Reuse the plane only for the same predicted pose.
        if(!f.goalSurface||Math.abs(goal.x-f.goalX)>1e-6||Math.abs(goal.z-f.goalZ)>1e-6||Math.abs(angle(yaw-f.goalYaw))>1e-6){
          f.goalSurface=sampleFooting(goal.x,goal.z,yaw,groundHeight);f.goalX=goal.x;f.goalZ=goal.z;f.goalYaw=yaw;
        }
        landing=f.goalSurface;
        const swing=adjusting?shortStep:f;
        const {fromGrade,progress}=swing;
        const liveGrade=groundGrade(landing);
        // Ease into a new predicted slope during a turn, then follow it
        // more closely as the shoe approaches the actual landing.
        const rate=mix(8,30,ease((progress-.72)/.26));
        const amount=1-Math.exp(-rate*dt);
        swing.filteredLandingGrade=mixGrade(swing.filteredLandingGrade??liveGrade,liveGrade,amount);
        grade=mixGrade(fromGrade,swing.filteredLandingGrade,progress);
      }
      if(!f.surface||f.surfaceX!==f.point.x||f.surfaceZ!==f.point.z||f.surfaceYaw!==f.yaw||f.surfaceLift!==f.height||f.surfaceGradeX!==grade?.x||f.surfaceGradeZ!==grade?.z){
        f.surface=sampleFooting(f.point.x,f.point.z,f.yaw,groundHeight,f.height,grade);
        f.surfaceX=f.point.x;f.surfaceZ=f.point.z;f.surfaceYaw=f.yaw;f.surfaceLift=f.height;
        f.surfaceGradeX=grade?.x;f.surfaceGradeZ=grade?.z;
      }
      const surface=f.surface,dx=surface.x-c.x,dz=surface.z-c.z;
      let landingLimit=Infinity;
      if(landing){
        const gx=landing.x-c.x-Math.sin(heading)*f.remaining,gz=landing.z-c.z-Math.cos(heading)*f.remaining,lx=Math.cos(heading)*gx-Math.sin(heading)*gz,lz=Math.sin(heading)*gx+Math.cos(heading)*gz;
        landingLimit=.06+Math.min(surface.y,landing.y)+Math.sqrt(Math.max(0,.77**2-(lx-f.side)**2-lz*lz));
      }
      return{x:Math.cos(heading)*dx-Math.sin(heading)*dz,z:Math.sin(heading)*dx+Math.cos(heading)*dz,y:.06+surface.y-ground+f.height,yaw:f.yaw-heading,planted:f.stance,lift:f.height,worldX:f.point.x,worldZ:f.point.z,surface,landingLimit};
    });
    // The real ankle must remain reachable on both sides of a slope. A fixed
    // minimum hip height left the downhill leg too short and pulled its foot
    // away from an otherwise stationary planned contact.
    const reach=striding?.77:.7798;
    const limits=result.map((f,i)=>{
      const horizontal=(f.x-feet[i].side)**2+f.z*f.z;
      return f.y+Math.sqrt(Math.max(0,reach*reach-horizontal));
    });
    const supports=result.flatMap((f,i)=>f.planted?[ground+limits[i]]:[]);
    // Anticipate the ground at the end of a swing, rather than making the body
    // drop when a foot finally reaches a lower pavement edge.
    const target=Math.min(ground+1.02,...supports,...result.map(f=>f.landingLimit));
    // Filter in world height so crossing a curb does not move the whole torso
    // in one frame. Supporting legs still impose a hard reachable ceiling;
    // an airborne leg may bend/shorten its swing while the torso catches up.
    const transition=worldHip===null?target:clamp(target,worldHip-dt,worldHip+.6*dt);
    worldHip=Math.min(transition,...supports);
    return{feet:result,hipHeight:clamp(worldHip-ground,.5,1.2),phase:travel/CYCLE*Math.PI*2,direction:lastDirection,moving,rephased,adjusting:Boolean(settling)};
  }};
}

export function solveLeg(target,side,hipHeight){
  const dx=target.x-side,dy=target.y-hipHeight,dz=target.z,roll=Math.atan2(dx,-dy),vertical=-Math.hypot(dx,dy),distance=clamp(Math.hypot(vertical,dz),.14,.7799);
  const knee=Math.acos(clamp((distance*distance-.45**2-.33**2)/(2*.45*.33),-1,1));
  const pitch=Math.atan2(-dz,-vertical)-Math.atan2(.33*Math.sin(knee),.45+.33*Math.cos(knee));
  return{roll,pitch,knee};
}
