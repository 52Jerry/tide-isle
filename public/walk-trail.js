import * as THREE from './vendor/three.module.js';
import {isBlocked,PLAYER_RADIUS} from './vehicle.mjs?v=assets-v4312';
import {entranceAt} from './architecture-spec.mjs?v=assets-v4312';

function clearWalkLine(a,b,obstacles,knownFree=false){
  if(!knownFree&&(isBlocked(a.x,a.z,obstacles)||isBlocked(b.x,b.z,obstacles)))return false;
  const dx=b.x-a.x,dz=b.z-a.z,length2=dx*dx+dz*dz;
  const minX=Math.min(a.x,b.x),maxX=Math.max(a.x,b.x),minZ=Math.min(a.z,b.z),maxZ=Math.max(a.z,b.z);
  for(const o of obstacles){
   const rx=(o.r||o.w/2)+PLAYER_RADIUS,rz=(o.r||o.d/2)+PLAYER_RADIUS;
   if(o.x+rx<minX||o.x-rx>maxX||o.z+rz<minZ||o.z-rz>maxZ)continue;
   if(o.r){const t=length2?Math.max(0,Math.min(1,((o.x-a.x)*dx+(o.z-a.z)*dz)/length2)):0;if(Math.hypot(a.x+t*dx-o.x,a.z+t*dz-o.z)<o.r+PLAYER_RADIUS)return false;}
   else{let low=0,high=1;for(const [p,d,c,r]of [[a.x,dx,o.x,o.w/2+PLAYER_RADIUS],[a.z,dz,o.z,o.d/2+PLAYER_RADIUS]]){if(Math.abs(d)<1e-9){if(Math.abs(p-c)>=r){low=2;break;}}else{const v=(c-r-p)/d,w=(c+r-p)/d;low=Math.max(low,Math.min(v,w));high=Math.min(high,Math.max(v,w));}}if(low<high)return false;}
  }return true;
}

export function findWalkRoute(start,end,obstacles){
 const clearLine=(a,b)=>clearWalkLine(a,b,obstacles);
 if(clearLine(start,end))return[start,end];
 const size=.5,nx=105,nz=81,total=nx*nz,cost=new Float32Array(total).fill(Infinity),parent=new Int32Array(total).fill(-1),closed=new Uint8Array(total),blocked=new Int8Array(total).fill(-1),code=(x,z)=>z*nx+x,point=id=>({x:(id%nx)*size-26,z:Math.floor(id/nx)*size-20});
 function free(id){if(id<0||id>=total)return false;if(blocked[id]<0){const p=point(id);blocked[id]=isBlocked(p.x,p.z,obstacles)?1:0;}return blocked[id]===0;}
 function nearest(p){const x=Math.round((p.x+26)/size),z=Math.round((p.z+20)/size);let best=-1,distance=Infinity;for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++){const xx=x+a,zz=z+b;if(xx<0||xx>=nx||zz<0||zz>=nz)continue;const id=code(xx,zz),q=point(id),d=Math.hypot(p.x-q.x,p.z-q.z);if(d<distance&&free(id)&&clearLine(p,q)){best=id;distance=d;}}return best;}
 const from=nearest(start),to=nearest(end);if(from<0||to<0)return[];const goal=point(to),heuristic=id=>{const p=point(id);return Math.hypot(p.x-goal.x,p.z-goal.z)/size;},open=[{id:from,score:heuristic(from)}];cost[from]=0;
 for(let n=0;open.length&&n<total*2;n++){
  open.sort((a,b)=>b.score-a.score);
  const {id}=open.pop();
  if(closed[id])continue;
  if(id===to){
   const result=[];
   for(let current=id;current>=0;current=parent[current])result.push(point(current));
   result.reverse();result.unshift(start);result.push(end);
   const simplified=[result[0]];
   for(let i=1;i<result.length;){
    let j=result.length-1;
    while(j>i&&!clearLine(simplified.at(-1),result[j]))j--;
    simplified.push(result[j]);i=j+1;
   }
   return simplified;
  }
  closed[id]=1;
  const x=id%nx,z=Math.floor(id/nx),a=point(id);
  for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
   const xx=x+dx,zz=z+dz;
   if(xx<0||xx>=nx||zz<0||zz>=nz)continue;
   const next=code(xx,zz);
   if(closed[next]||!free(next)||dx&&dz&&(!free(code(x+dx,z))||!free(code(x,z+dz))))continue;
   // An edge can graze a circular obstacle while both grid points remain clear.
   if(!clearWalkLine(a,point(next),obstacles,true))continue;
   const value=cost[id]+Math.hypot(dx,dz);
   if(value<cost[next]){
    cost[next]=value;parent[next]=id;open.push({id:next,score:value+heuristic(next)});
   }
  }
 }
 return[];
}

const distanceBetween=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);

export function createWalkTrail(scene,obstacles,height){
 const dots=new THREE.InstancedMesh(new THREE.CircleGeometry(.055,10),new THREE.MeshBasicMaterial({color:0x6c9fcb,transparent:true,opacity:.75,depthWrite:false}),180);
 const ring=new THREE.Mesh(new THREE.RingGeometry(.62,.69,48),new THREE.MeshBasicMaterial({color:0x528cc0,transparent:true,opacity:.85,side:THREE.DoubleSide}));
 const dummy=new THREE.Object3D();
 dots.name='stroll-route-dots';
 dots.count=0;
 ring.rotation.x=-Math.PI/2;
 ring.visible=false;
 scene.add(dots,ring);
 let target=null,anchor=null,path=[],leg=1;

 function rebuild(player){
  anchor={x:player.x,z:player.z};
  path=findWalkRoute(player,target,obstacles);
  leg=1;
  const points=[];
  for(let i=1;i<path.length;i++){
   const a=path[i-1],b=path[i],length=distanceBetween(a,b);
   for(let d=.3;d<length;d+=.65){
    const t=d/length;
    points.push({x:a.x+(b.x-a.x)*t,z:a.z+(b.z-a.z)*t});
   }
  }
  dots.count=Math.min(180,points.length);
  points.slice(0,180).forEach((p,i)=>{
   dummy.position.set(p.x,height(p.x,p.z)+.024,p.z);
   dummy.rotation.set(-Math.PI/2,0,0);
   dummy.scale.setScalar(target.dotScale??1);
   dummy.updateMatrix();
   dots.setMatrixAt(i,dummy.matrix);
  });
  dots.instanceMatrix.needsUpdate=true;
  dots.computeBoundingSphere();
 }

 function arrivedAt(player,id){
  return !!target&&target.id===id&&path.length>0&&distanceBetween(player,target)<1.6&&
   (!target.place||entranceAt(player)===target.place)&&clearWalkLine(player,target,obstacles);
 }

 return{arrivedAt,
  routeFrom(player,id){
   if(!target||!id||target.id!==id)return [];
   return findWalkRoute({x:player.x,z:player.z},{x:target.x,z:target.z},obstacles);
  },
  set(value,player){
   target=value;
   ring.visible=!!value&&value.ring!==false;
   if(value){
    ring.position.set(value.x,height(value.x,value.z)+.026,value.z);
    rebuild(player);
   }else{
    path=[];
    dots.count=0;
    anchor=null;
   }
   return path.length>0;
  },
  update(player,time,heading=player.heading){
   if(!target)return null;
   const next=path[leg];
   if(!anchor||distanceBetween(player,anchor)>2.2||next&&!clearWalkLine(player,next,obstacles))rebuild(player);
   // Point along the marked path. Wait for a clear line around the corner
   // before advancing to the next leg so the compass never cuts a wall.
   while(path[leg+1]&&distanceBetween(player,path[leg])<=.7&&clearWalkLine(player,path[leg+1],obstacles))leg++;
   const towards=path[leg]??target;
   const distance=distanceBetween(player,target);
   let remainingDistance=distanceBetween(player,towards);
   for(let i=leg+1;i<path.length;i++)remainingDistance+=distanceBetween(path[i-1],path[i]);
   const absolute=Math.atan2(towards.x-player.x,towards.z-player.z);
   const bearing=Math.atan2(Math.sin(absolute-heading),Math.cos(absolute-heading));
   const pathAvailable=path.length>0;
   const arrived=arrivedAt(player,target.id);
   ring.material.opacity=.65+Math.sin(time*1.5)*.15;
   return{id:target.id,distance,remainingDistance,bearing,pathAvailable,arrived};
  },
 };
}
