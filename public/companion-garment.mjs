const clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n));

// One standing-frame surface for the skirt, its piping and the apron beneath.
export function skirtSurfacePoint(angle,amount){
 const t=clamp(amount),r=.255+.34*t**.88,pleat=(.004+.020*t)*Math.cos(angle*10+.13*Math.sin(t*3))+.005*t*Math.sin(angle*17+t*2)+.003*t*t*Math.sin(angle*4+t*6);
 return{x:Math.sin(angle)*(r+pleat),y:1.56-t*(.79-.010*Math.sin(angle*5)),z:Math.cos(angle)*(r+pleat)*.84,pleat};
}
export function skirtFrontDepth(x,y){
 let lo=-Math.PI/2,hi=Math.PI/2,point;
 for(let i=0;i<30;i++){const a=(lo+hi)/2,t=clamp((1.56-y)/(.79-.010*Math.sin(a*5)));point=skirtSurfacePoint(a,t);if(point.x<x)lo=a;else hi=a;}
 return point.z;
}
export function apronDepth(x,y){
 const gather=Math.exp(-(((y-1.37)/.11)**2))*.0025*Math.cos(x*46),fall=.0015*Math.sin(x*30+(1.4-y)*3);
 return skirtFrontDepth(x,y)+.021+gather+fall;
}
