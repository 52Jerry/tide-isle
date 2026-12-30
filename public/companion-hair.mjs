import {BufferGeometry, Float32BufferAttribute} from './vendor/three.module.js';

const CROWN_COLUMNS=96,REAR_COLUMNS=14,REAR_ARC=REAR_COLUMNS*2*Math.PI/CROWN_COLUMNS;
const JOIN_THETA=1.75;
export const HAIR_SWAY_REACH=.075;
const HAIR_ANCHOR=-.29;
const smooth=t=>{const a=Math.max(0,Math.min(1,t));return a*a*(3-2*a);};
const FULL_TURN=2*Math.PI;

function crownEdge(phi){
 const front=1.26+.55*(1-Math.cos(phi))+.10*Math.sin(phi)**2;
 const rear=smooth((Math.abs(phi-Math.PI)-REAR_ARC)/.38);
 return JOIN_THETA+(front-JOIN_THETA)*rear;
}

// Broad locks sweep around the crown and continue through the crown-to-drape seam.
function ribbonPhase(phi,progress){
 return 9*(phi+.17*Math.sin(2.7*progress-.49)+.067*Math.sin(3*phi+2.2*progress))
  +.44*Math.sin(5*phi-.81+1.25*progress);
}

function crownPoint(phi,theta){
 const progress=theta/crownEdge(phi);
 const rear=.5-.5*Math.cos(phi);
 const ribbon=.5+.5*Math.cos(ribbonPhase(phi,progress));
 const profile=.61*ribbon-.39*(1-ribbon)**4;
 const scale=1+(.009+.024*rear)*smooth((progress-.10)/.49)*profile;
 return [Math.sin(phi)*Math.sin(theta)*.585*scale,Math.cos(theta)*.585*scale,Math.cos(phi)*Math.sin(theta)*.54*scale-.035];
}

export function hairRibbonTone(u,v){
 const phi=u*FULL_TURN;
 const progress=v<0?1-v*.66/JOIN_THETA:1-v;
 const wave=ribbonPhase(phi,progress),ribbon=.5+.5*Math.cos(wave);
 const fine=Math.cos(wave*2+.69*Math.sin(phi*13+progress*2));
 const depth=(.54-.46*Math.cos(phi))*smooth((progress-.10)/.44);
 return 1+depth*(.15*ribbon-.23*(1-ribbon)**3+.022*fine);
}

export function swayHairPoint(x,y,z,side,fore){
 const free=smooth((HAIR_ANCHOR-y)/.70)*smooth((-z-.24)/.24);
 return {x:x+side*free,y:y+free*(side*x+fore*z)*.22,z:z+fore*free};
}

export function keepHairRootNormals(geometry,rest){
 const {position,normal}=geometry.attributes,source=rest.attributes.normal;
 for(let i=0;i<position.count;i++){
  if(position.getY(i)>=HAIR_ANCHOR)normal.setXYZ(i,source.getX(i),source.getY(i),source.getZ(i));
 }
}

function setCrownNormal(normals,index,phi,theta){
 if(theta===0){normals.setXYZ(index,0,1,0);return;}
 const step=.0001;
 const [a,b,c]=delta(crownPoint(phi-step,theta),crownPoint(phi+step,theta));
 const [d,e,f]=delta(crownPoint(phi,theta-step),crownPoint(phi,theta+step));
 const x=e*c-f*b,y=f*a-d*c,z=d*b-e*a;
 const length=Math.hypot(x,y,z);
 normals.setXYZ(index,x/length,y/length,z/length);
}
const delta=(a,b)=>b.map((value,i)=>value-a[i]);

export function createCrownHair(){
 const rows=32,stride=CROWN_COLUMNS+1,positions=[],uvs=[],indices=[];
 for(let i=0;i<=rows;i++)for(let j=0;j<=CROWN_COLUMNS;j++){
  const u=j/CROWN_COLUMNS,v=i/rows,phi=u*FULL_TURN;
  const theta=crownEdge(phi)*v;
  positions.push(...crownPoint(phi,theta));uvs.push(u,1-v);
  if(i===rows||j===CROWN_COLUMNS)continue;
  const n=i*stride+j;indices.push(n,n+stride,n+1,n+1,n+stride,n+stride+1);
 }
 const geometry=new BufferGeometry();
 geometry.setAttribute('position',new Float32BufferAttribute(positions,3));
 geometry.setAttribute('uv',new Float32BufferAttribute(uvs,2));
 geometry.setIndex(indices);geometry.computeVertexNormals();
 const normals=geometry.attributes.normal;
 for(let j=0;j<=CROWN_COLUMNS;j++)setCrownNormal(normals,j,0,0);
 for(let i=1;i<=rows;i++){
  const theta=crownEdge(0)*i/rows;
  setCrownNormal(normals,i*stride,0,theta);
  setCrownNormal(normals,i*stride+CROWN_COLUMNS,0,theta);
 }
 for(let j=CROWN_COLUMNS/2-REAR_COLUMNS;j<=CROWN_COLUMNS/2+REAR_COLUMNS;j++){
  setCrownNormal(normals,rows*stride+j,j/CROWN_COLUMNS*FULL_TURN,JOIN_THETA);
 }
 return geometry;
}
// The foreground curl tips out in front of the shoulder; the middle curl
// falls farther, and the rear one turns back toward the drape.
const TEMPLE_LOCKS=[
 {depth:.42,widths:[.020,.101,.091,.075,.060,.036,.020,.0015],points:[
  [.30,.30,.025],[.504,-.21,.055],[.566,-.42,.072],[.527,-.64,.112],
  [.574,-.83,.168],[.605,-.986,.173],[.660,-1.027,.137],[.713,-.96,.110],
 ]},
 {depth:.44,widths:[.020,.113,.090,.072,.059,.045,.021,.0015],points:[
  [.30,.30,-.055],[.533,-.23,-.098],[.610,-.43,-.158],[.560,-.642,-.123],
  [.612,-.84,-.091],[.650,-1.039,-.053],[.721,-1.10,-.085],[.774,-1.042,-.122],
 ]},
 {depth:.45,widths:[.020,.111,.095,.078,.065,.044,.021,.0015],points:[
  [.30,.30,-.135],[.563,-.215,-.250],[.625,-.393,-.284],[.586,-.598,-.308],
  [.639,-.755,-.292],[.683,-.929,-.249],[.739,-1.003,-.264],[.775,-.959,-.297],
 ]},
];

export function sideHairProfile(sign,index){
 const {depth,widths,points}=TEMPLE_LOCKS[index],root=[sign*.30,.30,0];
 const relative=points.map(([x,y,z],i)=>[
  sign*(x-.30+(i===0?0:.008*Math.sin(i*.7+sign))),
  y-.30+sign*.013*Math.max(0,i-3)/4,
  z,
 ]);
 return{root,points:relative,widths,depth};
}

export function sideHairTone(u,v){
 const phase=2*FULL_TURN*(u-.21)+.38*Math.sin(v*4.6);
 const ridge=(.5+.5*Math.cos(phase))**4;
 const fibers=Math.cos(phase*3+.27*Math.sin(v*13));
 return 1+smooth((v-.10)/.34)*(-.045+.19*ridge+.018*fibers);
}
const REAR_WAVES=[
 {center:-.73,width:.19,shift:.083,phase:.6,depth:.037},
 {center:-.30,width:.24,shift:.15,phase:1.1,depth:.056},
 {center:.20,width:.19,shift:.12,phase:2.6,depth:.049},
 {center:.64,width:.19,shift:.073,phase:2,depth:.040}
];

// Sculpt the waves into the connected back surface so they still flow together
// when the hair rests across the shoulders in the seated pose.
function backDrapePoint(u,t){
 const side=u*u;
 const width=.45+.10*Math.sin(Math.PI*.82*t);
 const hem=.97-.14*side+.091*Math.sin(7*u+.55)+.044*Math.sin(13*u-.8);
 const swell=Math.sin(Math.PI*t);
 const phi=Math.PI-u*REAR_ARC;
 const blend=smooth(t/.34);
 // Ease out of the scalp's curvature before the locks reach the shoulders.
 const root=crownPoint(phi,JOIN_THETA+.66*t*(1-.72*smooth(t/.32)));
 const ribbon=.014*Math.cos(ribbonPhase(phi,1+t*.66/JOIN_THETA))*(1-.5*side);
 const waves=REAR_WAVES.reduce((height,{center,width,shift,phase,depth})=>{
  const delta=(u-center-shift*Math.sin(t*5+phase))/width;
  return height+depth*Math.exp(-(delta*delta));
 },0)*smooth(t/.58);
 const fall=[u*width+.043*swell*Math.sin(4*t+.65*u),-.104-t*hem,
  -.566-.027*swell+.147*t*t+.198*side-waves-ribbon-.020*smooth((t-.74)/.26)*Math.sin(9*u+.47)];
 // Extend the same crown edge into the back hair without intersecting surfaces.
 return root.map((value,i)=>value+(fall[i]-value)*blend);
}

export function createBackDrape(){
 const rows=30,columns=2*REAR_COLUMNS,stride=columns+1,layer=(rows+1)*stride;
 const vertices=[],uvs=[],indices=[];
 for(let face=0;face<2;face++){
  for(let row=0;row<=rows;row++)for(let column=0;column<=columns;column++){
   const u=column/columns,v=row/rows,[x,y,z]=backDrapePoint(u*2-1,v);
   vertices.push(x,y,z+face*(.006+.030*smooth(v/.15)+.008*Math.sin(Math.PI*v)));
   uvs.push(.5-(u*2-1)*REAR_COLUMNS/CROWN_COLUMNS,-v);
   if(row===rows||column===columns)continue;
   const a=face*layer+row*stride+column,b=a+1,c=a+stride,d=c+1;
   if(face===0)indices.push(a,b,c,b,d,c);
   else indices.push(a,c,b,b,c,d);
  }
 }
 const edge=[];
 for(let j=0;j<columns;j++)edge.push(j);
 for(let i=0;i<rows;i++)edge.push(i*stride+columns);
 for(let j=columns;j>0;j--)edge.push(rows*stride+j);
 for(let i=rows;i>0;i--)edge.push(i*stride);
 for(let i=0;i<edge.length;i++){
  const a=edge[i],b=edge[(i+1)%edge.length];
  indices.push(a,a+layer,b,b,a+layer,b+layer);
 }
 const geometry=new BufferGeometry();
 geometry.setAttribute('position',new Float32BufferAttribute(vertices,3));
 geometry.setAttribute('uv',new Float32BufferAttribute(uvs,2));
 geometry.setIndex(indices);
 geometry.computeVertexNormals();
 for(let j=0;j<=columns;j++){
  const phi=Math.PI-(j/columns*2-1)*REAR_ARC;
  setCrownNormal(geometry.attributes.normal,j,phi,JOIN_THETA);
 }
 return geometry;
}
