import {WORLD_BOUNDS} from './island-data.mjs?v=assets-v4312';
export const PLAYER_RADIUS=.76;
export const START = Object.freeze({x:-4.2,z:7.05,heading:Math.PI/2,speed:0});
const {walkX,walkZ}=WORLD_BOUNDS;
export function createVehicle(){return {...START,turnRate:0};}
export function isBlocked(x,z,obstacles){if((x/walkX)**2+(z/walkZ)**2>1)return true;return obstacles.some(o=>o.r?Math.hypot(x-o.x,z-o.z)<o.r+PLAYER_RADIUS:Math.abs(x-o.x)<o.w/2+PLAYER_RADIUS&&Math.abs(z-o.z)<o.d/2+PLAYER_RADIUS);}

const WALK_PACE=1.72,WALK_BRAKE=6;
const signedTurn=angle=>Math.atan2(Math.sin(angle),Math.cos(angle));
function easeWalk(progress){
 const t=Math.max(0,Math.min(1,progress));
 return t*t*(3-2*t);
}

export function stepPointWalk(car,target,dt,obstacles,next){
 const dx=target.x-car.x,dz=target.z-car.z,distance=Math.hypot(dx,dz);
 if(distance===0){if(!next)car.speed=car.turnRate=0;return 'arrived';}
 if(dt<=0)return 'walking';
 const bearing=Math.atan2(dx,dz);
 const corner=next?signedTurn(Math.atan2(next.x-target.x,next.z-target.z)-bearing):0;
 const exitPace=next?WALK_PACE*(1-easeWalk(Math.abs(corner)/.86)):0;
 // Begin looking into a gentle turn while still following the cleared segment.
 // Movement reaches the exact waypoint before it uses the next segment.
 const lead=exitPace>0?corner*.5*(1-easeWalk(distance/.46)):0;
 const turn=Math.max(-2.1*dt,Math.min(2.1*dt,signedTurn(bearing+lead-car.heading)));
 car.heading+=turn;
 car.turnRate=turn/dt;
 const alignment=1-easeWalk((Math.abs(signedTurn(bearing-car.heading))-.24)/.36);
 const alignedPace=WALK_PACE*alignment;
 const targetPace=Math.min(alignedPace,Math.sqrt(exitPace**2+2*WALK_BRAKE*distance));
 car.speed+=Math.max(-WALK_BRAKE*dt,Math.min(4.5*dt,targetPace-car.speed));
 const advance=Math.min(distance,Math.max(0,Math.min(car.speed,alignedPace))*dt);
 if(advance===0)return 'walking';
 const arrived=advance===distance,fraction=advance/distance;
 const x=arrived?target.x:car.x+dx*fraction,z=arrived?target.z:car.z+dz*fraction;
 if(isBlocked(x,z,obstacles)){car.speed=car.turnRate=0;return 'blocked';}
 car.x=x;car.z=z;
 if(arrived){
  car.speed=Math.min(car.speed,exitPace);
  if(exitPace===0)car.turnRate=0;
  return 'arrived';
 }
 return 'walking';
}

function slideAlongRoundedBoundary(car,dx,dz,obstacles){
 let x=car.x+dx,z=car.z+dz;
 if(Math.hypot(x/walkX,z/walkZ)>1){
  // The ellipse's gradient gives its local normal. Keep only tangential
  // travel, then correct the tiny overshoot from following a straight chord.
  const nx=car.x/(walkX*walkX),nz=car.z/(walkZ*walkZ);
  const normal=(dx*nx+dz*nz)/(nx*nx+nz*nz);
  x-=normal*nx;
  z-=normal*nz;
  const inside=1/Math.max(1,Math.hypot(x/walkX,z/walkZ)+1e-10);
  x*=inside;
  z*=inside;
 }else{
  const obstacle=obstacles.find(o=>o.r&&Math.hypot(x-o.x,z-o.z)<o.r+PLAYER_RADIUS);
  if(!obstacle)return false;
  const rx=x-obstacle.x,rz=z-obstacle.z,distance=Math.hypot(rx,rz);
  if(distance<1e-8)return false;
  const radius=obstacle.r+PLAYER_RADIUS+1e-8;
  x=obstacle.x+rx*radius/distance;
  z=obstacle.z+rz*radius/distance;
 }
 const movedX=x-car.x,movedZ=z-car.z;
 if(movedX*dx+movedZ*dz<=1e-12||
    Math.hypot(movedX,movedZ)>Math.hypot(dx,dz)+1e-8||
    isBlocked(x,z,obstacles))return false;
 car.x=x;
 car.z=z;
 return true;
}

export function stepVehicle(car,input,dt,obstacles=[]){
 dt=Math.max(0,Math.min(.035,dt));
 const throttle=Number(Boolean(input.forward))-Number(Boolean(input.back));
 const steer=Number(Boolean(input.left))-Number(Boolean(input.right));
 if(input.brake)car.speed*=Math.exp(-13*dt);
 else if(throttle)car.speed+=throttle*4.5*dt;
 else car.speed*=Math.exp(-9*dt);
 car.speed=Math.max(-1.2,Math.min(1.8,car.speed));
 if(Math.abs(car.speed)<.015)car.speed=0;
 // Left and right rotate the character's facing, even while backing up.
 // Integrate the changing turn rate so its easing is independent of frame rate.
 const targetTurnRate=steer*2.1;
 const previousTurnRate=car.turnRate??0;
 const response=steer ? .06 : .022;
 const turnChange=(targetTurnRate-previousTurnRate)*(-Math.expm1(-dt/response));
 car.heading+=targetTurnRate*dt-turnChange*response;
 const turnRate=previousTurnRate+turnChange;
 car.turnRate=Math.abs(turnRate)<.001?0:turnRate;

 const dx=Math.sin(car.heading)*car.speed*dt,dz=Math.cos(car.heading)*car.speed*dt;
 const x=car.x+dx,z=car.z+dz;
 if(!isBlocked(x,z,obstacles)){
  car.x=x;
  car.z=z;
  return car;
 }
 if(slideAlongRoundedBoundary(car,dx,dz,obstacles))return car;
 // Keep the clear component of the step. Repeatedly damping the same
 // motor speed here would make wall contact stickier at higher frame rates.
 const alongX=Math.abs(dx)>1e-8&&!isBlocked(x,car.z,obstacles);
 const alongZ=Math.abs(dz)>1e-8&&!isBlocked(car.x,z,obstacles);
 if(alongX&&(!alongZ||Math.abs(dx)>=Math.abs(dz)))car.x=x;
 else if(alongZ)car.z=z;
 else car.speed=0;
 return car;
}
