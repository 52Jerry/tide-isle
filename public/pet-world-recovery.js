var Su=0,Wl=1,bu=2;var wo=1,Tu=2,Li=3,Wi=0,wn=1,Yn=2,qi=0,As=1,Xl=2,ql=3,Yl=4,wu=5,as=100,Au=101,Ru=102,Cu=103,Pu=104,Iu=200,Du=201,Lu=202,Uu=203,_a=204,ya=205,Fu=206,Nu=207,Bu=208,Ou=209,zu=210,Hu=211,Vu=212,ku=213,Gu=214,Ga=0,Wa=1,Xa=2,Rs=3,qa=4,Ya=5,Za=6,$a=7,Zl=0,Wu=1,Xu=2,Yi=0,qu=1,Yu=2,Zu=3,Ja=4,$u=5,Ju=6,Ku=7;var $l=300,Hs=301,Vs=302,Ka=303,Qa=304,Ao=306,Ci=1e3,os=1001,va=1002,Wn=1003,Qu=1004;var Ro=1005;var mn=1006,ja=1007;var Dn=1008;var vi=1009,Jl=1010,Kl=1011,Ar=1012,tc=1013,ps=1014,Mi=1015,Rr=1016,ec=1017,nc=1018,Cr=1020,Ql=35902,jl=35899,th=1021,eh=1022,ui=1023,xr=1026,Pr=1027,Ir=1028,ic=1029,nh=1030,sc=1031;var rc=1033,Co=33776,Po=33777,Io=33778,Do=33779,oc=35840,ac=35841,cc=35842,lc=35843,hc=36196,uc=37492,dc=37496,fc=37808,pc=37809,mc=37810,gc=37811,xc=37812,_c=37813,yc=37814,vc=37815,Mc=37816,Ec=37817,Sc=37818,bc=37819,Tc=37820,wc=37821,Ac=36492,Rc=36494,Cc=36495,Pc=36283,Ic=36284,Dc=36285,Lc=36286;var Kr=2300,Ma=2301,xa=2302,Dl=2400,Ll=2401,Ul=2402;var ju=3200,td=3201;var ih=0,ed=1,Ei="",en="srgb",Cs="srgb-linear",Qr="linear",Ye="srgb";var ws=7680;var Fl=519,nd=512,id=513,sd=514,sh=515,rd=516,od=517,ad=518,cd=519,Nl=35044,On=35048;var rh="300 es",xi=2e3,jr=2001;var Xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$h=1234567,Yr=Math.PI/180,_r=180/Math.PI;function ks(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function oh(i,t){return(i%t+t)%t}function Zf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function $f(i,t,e){return i!==t?(e-i)/(t-i):0}function Zr(i,t,e){return(1-e)*i+e*t}function Jf(i,t,e,n){return Zr(i,t,1-Math.exp(-e*n))}function Kf(i,t=1){return t-Math.abs(oh(i,t*2)-t)}function Qf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function jf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function tp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ep(i,t){return i+Math.random()*(t-i)}function np(i){return i*(.5-Math.random())}function ip(i){i!==void 0&&($h=i);let t=$h+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sp(i){return i*Yr}function rp(i){return i*_r}function op(i){return(i&i-1)===0&&i!==0}function ap(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function lp(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Fn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var pt={DEG2RAD:Yr,RAD2DEG:_r,generateUUID:ks,clamp:Re,euclideanModulo:oh,mapLinear:Zf,inverseLerp:$f,lerp:Zr,damp:Jf,pingpong:Kf,smoothstep:Qf,smootherstep:jf,randInt:tp,randFloat:ep,randFloatSpread:np,seededRandom:ip,degToRad:sp,radToDeg:rp,isPowerOfTwo:op,ceilPowerOfTwo:ap,floorPowerOfTwo:cp,setQuaternionFromProperEuler:lp,normalize:Fn,denormalize:mr},Ft=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||c!==f||l!==d||h!==g){let m=1-a,p=c*f+l*d+h*g+u*x,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let T=Math.sqrt(y),M=Math.atan2(T,p*S);m=Math.sin(m*M)/T,a=Math.sin(a*M)/T}let _=a*S;if(c=c*m+f*_,l=l*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-a*d,t[e+2]=l*g+h*d+a*f-c*u,t[e+3]=h*g-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return al.copy(this).projectOnVector(t),this.sub(al)}reflect(t){return this.sub(al.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},al=new C,Jh=new Nn,ve=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],S=s[1],y=s[4],_=s[7],T=s[2],M=s[5],w=s[8];return r[0]=o*x+a*S+c*T,r[3]=o*m+a*y+c*M,r[6]=o*p+a*_+c*w,r[1]=l*x+h*S+u*T,r[4]=l*m+h*y+u*M,r[7]=l*p+h*_+u*w,r[2]=f*x+d*S+g*T,r[5]=f*m+d*y+g*M,r[8]=f*p+d*_+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(cl.makeScale(t,e)),this}rotate(t){return this.premultiply(cl.makeRotation(-t)),this}translate(t,e){return this.premultiply(cl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cl=new ve;function ah(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function to(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ld(){let i=to("canvas");return i.style.display="block",i}var Kh={};function yr(i){i in Kh||(Kh[i]=!0,console.warn(i))}function hd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Qh=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hp(){let i={enabled:!0,workingColorSpace:Cs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ye&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ye&&(s.r=gr(s.r),s.g=gr(s.g),s.b=gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return yr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return yr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Cs]:{primaries:t,whitePoint:n,transfer:Qr,toXYZ:Qh,fromXYZ:jh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:t,whitePoint:n,transfer:Ye,toXYZ:Qh,fromXYZ:jh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),i}var Ve=hp();function Gi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var nr,Ea=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{nr===void 0&&(nr=to("canvas")),nr.width=t.width,nr.height=t.height;let s=nr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=nr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=to("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Gi(e[n]/255)*255):e[n]=Gi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},up=0,vr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=ks(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ll(s[o].image)):r.push(ll(s[o]))}else r=ll(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ll(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ea.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var dp=0,hl=new C,Xn=class i extends Xi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=os,s=os,r=mn,o=Dn,a=ui,c=vi,l=i.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dp++}),this.uuid=ks(),this.name="",this.source=new vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(hl).x}get height(){return this.source.getSize(hl).y}get depth(){return this.source.getSize(hl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ci:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case va:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ci:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case va:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=$l;Xn.DEFAULT_ANISOTROPY=1;var rn=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(l+1)/2,_=(d+1)/2,T=(p+1)/2,M=(h+f)/4,w=(u+x)/4,A=(g+m)/4;return y>_&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=w/n):_>T?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=A/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=w/r,s=A/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(f-h)/S,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Re(this.x,t.x,e.x),this.y=Re(this.y,t.y,e.y),this.z=Re(this.z,t.z,e.z),this.w=Re(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Re(this.x,t,e),this.y=Re(this.y,t,e),this.z=Re(this.z,t,e),this.w=Re(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Re(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sa=class extends Xi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new rn(0,0,t,e),this.scissorTest=!1,this.viewport=new rn(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Xn(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new vr(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends Sa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},eo=class extends Xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ba=class extends Xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gn=class{constructor(t=new C(1/0,1/0,1/0),e=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$o.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$o.copy(n.boundingBox)),$o.applyMatrix4(t.matrixWorld),this.union($o)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hr),Jo.subVectors(this.max,Hr),ir.subVectors(t.a,Hr),sr.subVectors(t.b,Hr),rr.subVectors(t.c,Hr),ji.subVectors(sr,ir),ts.subVectors(rr,sr),Es.subVectors(ir,rr);let e=[0,-ji.z,ji.y,0,-ts.z,ts.y,0,-Es.z,Es.y,ji.z,0,-ji.x,ts.z,0,-ts.x,Es.z,0,-Es.x,-ji.y,ji.x,0,-ts.y,ts.x,0,-Es.y,Es.x,0];return!ul(e,ir,sr,rr,Jo)||(e=[1,0,0,0,1,0,0,0,1],!ul(e,ir,sr,rr,Jo))?!1:(Ko.crossVectors(ji,ts),e=[Ko.x,Ko.y,Ko.z],ul(e,ir,sr,rr,Jo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new C,new C,new C,new C,new C,new C,new C,new C],pi=new C,$o=new gn,ir=new C,sr=new C,rr=new C,ji=new C,ts=new C,Es=new C,Hr=new C,Jo=new C,Ko=new C,Ss=new C;function ul(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ss.fromArray(i,r);let a=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),c=t.dot(Ss),l=e.dot(Ss),h=n.dot(Ss);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var fp=new gn,Vr=new C,dl=new C,hi=class{constructor(t=new C,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):fp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vr.subVectors(t,this.center);let e=Vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vr.copy(t.center).add(dl)),this.expandByPoint(Vr.copy(t.center).sub(dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},zi=new C,fl=new C,Qo=new C,es=new C,pl=new C,jo=new C,ml=new C,Ps=class{constructor(t=new C,e=new C(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zi.copy(this.origin).addScaledVector(this.direction,e),zi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fl.copy(t).add(e).multiplyScalar(.5),Qo.copy(e).sub(t).normalize(),es.copy(this.origin).sub(fl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Qo),a=es.dot(this.direction),c=-es.dot(Qo),l=es.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(fl).addScaledVector(Qo,f),d}intersectSphere(t,e){zi.subVectors(t.center,this.origin);let n=zi.dot(this.direction),s=zi.dot(zi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zi)!==null}intersectTriangle(t,e,n,s,r){pl.subVectors(e,t),jo.subVectors(n,t),ml.crossVectors(pl,jo);let o=this.direction.dot(ml),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;es.subVectors(this.origin,t);let c=a*this.direction.dot(jo.crossVectors(es,jo));if(c<0)return null;let l=a*this.direction.dot(pl.cross(es));if(l<0||c+l>o)return null;let h=-a*es.dot(ml);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/or.setFromMatrixColumn(t,0).length(),r=1/or.setFromMatrixColumn(t,1).length(),o=1/or.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=g+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f+x*a,e[4]=g*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,g=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,g=a*h,x=a*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,g=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pp,t,mp)}lookAt(t,e,n){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),ns.crossVectors(n,Jn),ns.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),ns.crossVectors(n,Jn)),ns.normalize(),ta.crossVectors(Jn,ns),s[0]=ns.x,s[4]=ta.x,s[8]=Jn.x,s[1]=ns.y,s[5]=ta.y,s[9]=Jn.y,s[2]=ns.z,s[6]=ta.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],S=n[3],y=n[7],_=n[11],T=n[15],M=s[0],w=s[4],A=s[8],E=s[12],v=s[1],I=s[5],B=s[9],N=s[13],U=s[2],R=s[6],D=s[10],H=s[14],O=s[3],G=s[7],V=s[11],$=s[15];return r[0]=o*M+a*v+c*U+l*O,r[4]=o*w+a*I+c*R+l*G,r[8]=o*A+a*B+c*D+l*V,r[12]=o*E+a*N+c*H+l*$,r[1]=h*M+u*v+f*U+d*O,r[5]=h*w+u*I+f*R+d*G,r[9]=h*A+u*B+f*D+d*V,r[13]=h*E+u*N+f*H+d*$,r[2]=g*M+x*v+m*U+p*O,r[6]=g*w+x*I+m*R+p*G,r[10]=g*A+x*B+m*D+p*V,r[14]=g*E+x*N+m*H+p*$,r[3]=S*M+y*v+_*U+T*O,r[7]=S*w+y*I+_*R+T*G,r[11]=S*A+y*B+_*D+T*V,r[15]=S*E+y*N+_*H+T*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*d-n*c*d)+x*(+e*c*d-e*l*f+r*o*f-s*o*d+s*l*h-r*c*h)+m*(+e*l*u-e*a*d-r*o*u+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],S=u*m*l-x*f*l+x*c*d-a*m*d-u*c*p+a*f*p,y=g*f*l-h*m*l-g*c*d+o*m*d+h*c*p-o*f*p,_=h*x*l-g*u*l+g*a*d-o*x*d-h*a*p+o*u*p,T=g*u*c-h*x*c-g*a*f+o*x*f+h*a*m-o*u*m,M=e*S+n*y+s*_+r*T;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/M;return t[0]=S*w,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*w,t[2]=(a*m*r-x*c*r+x*s*l-n*m*l-a*s*p+n*c*p)*w,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*d-n*c*d)*w,t[4]=y*w,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*w,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*w,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*d+e*c*d)*w,t[8]=_*w,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*w,t[10]=(o*x*r-g*a*r+g*n*l-e*x*l-o*n*p+e*a*p)*w,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*d-e*a*d)*w,t[12]=T*w,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*w,t[14]=(g*a*s-o*x*s-g*n*c+e*x*c+o*n*m-e*a*m)*w,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,x=o*h,m=o*u,p=a*u,S=c*l,y=c*h,_=c*u,T=n.x,M=n.y,w=n.z;return s[0]=(1-(x+p))*T,s[1]=(d+_)*T,s[2]=(g-y)*T,s[3]=0,s[4]=(d-_)*M,s[5]=(1-(f+p))*M,s[6]=(m+S)*M,s[7]=0,s[8]=(g+y)*w,s[9]=(m-S)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=or.set(s[0],s[1],s[2]).length(),o=or.set(s[4],s[5],s[6]).length(),a=or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],mi.copy(this);let l=1/r,h=1/o,u=1/a;return mi.elements[0]*=l,mi.elements[1]*=l,mi.elements[2]*=l,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,e.setFromRotationMatrix(mi),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=xi,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),g,x;if(c)g=r/(o-r),x=o*r/(o-r);else if(a===xi)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===jr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=xi,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),g,x;if(c)g=1/(o-r),x=o/(o-r);else if(a===xi)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===jr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},or=new C,mi=new Ue,pp=new C(0,0,0),mp=new C(1,1,1),ns=new C,ta=new C,Jn=new C,tu=new Ue,eu=new Nn,_i=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return tu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(tu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return eu.setFromEuler(this),this.setFromQuaternion(eu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_i.DEFAULT_ORDER="XYZ";var Mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gp=0,nu=new C,ar=new Nn,Hi=new Ue,ea=new C,kr=new C,xp=new C,_p=new Nn,iu=new C(1,0,0),su=new C(0,1,0),ru=new C(0,0,1),ou={type:"added"},yp={type:"removed"},cr={type:"childadded",child:null},gl={type:"childremoved",child:null},on=class i extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new C,e=new _i,n=new Nn,s=new C(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new ve}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.multiply(ar),this}rotateOnWorldAxis(t,e){return ar.setFromAxisAngle(t,e),this.quaternion.premultiply(ar),this}rotateX(t){return this.rotateOnAxis(iu,t)}rotateY(t){return this.rotateOnAxis(su,t)}rotateZ(t){return this.rotateOnAxis(ru,t)}translateOnAxis(t,e){return nu.copy(t).applyQuaternion(this.quaternion),this.position.add(nu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(iu,t)}translateY(t){return this.translateOnAxis(su,t)}translateZ(t){return this.translateOnAxis(ru,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ea.copy(t):ea.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(kr,ea,this.up):Hi.lookAt(ea,kr,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),ar.setFromRotationMatrix(Hi),this.quaternion.premultiply(ar.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ou),cr.child=t,this.dispatchEvent(cr),cr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yp),gl.child=t,this.dispatchEvent(gl),gl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ou),cr.child=t,this.dispatchEvent(cr),cr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,t,xp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,_p,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};on.DEFAULT_UP=new C(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gi=new C,Vi=new C,xl=new C,ki=new C,lr=new C,hr=new C,au=new C,_l=new C,yl=new C,vl=new C,Ml=new rn,El=new rn,Sl=new rn,rs=class i{constructor(t=new C,e=new C,n=new C){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gi.subVectors(t,e),s.cross(gi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gi.subVectors(s,e),Vi.subVectors(n,e),xl.subVectors(t,e);let o=gi.dot(gi),a=gi.dot(Vi),c=gi.dot(xl),l=Vi.dot(Vi),h=Vi.dot(xl),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ki)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ki.x),c.addScaledVector(o,ki.y),c.addScaledVector(a,ki.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ml.setScalar(0),El.setScalar(0),Sl.setScalar(0),Ml.fromBufferAttribute(t,e),El.fromBufferAttribute(t,n),Sl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ml,r.x),o.addScaledVector(El,r.y),o.addScaledVector(Sl,r.z),o}static isFrontFacing(t,e,n,s){return gi.subVectors(n,e),Vi.subVectors(t,e),gi.cross(Vi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gi.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),gi.cross(Vi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;lr.subVectors(s,n),hr.subVectors(r,n),_l.subVectors(t,n);let c=lr.dot(_l),l=hr.dot(_l);if(c<=0&&l<=0)return e.copy(n);yl.subVectors(t,s);let h=lr.dot(yl),u=hr.dot(yl);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(lr,o);vl.subVectors(t,r);let d=lr.dot(vl),g=hr.dot(vl);if(g>=0&&d<=g)return e.copy(r);let x=d*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(hr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return au.subVectors(r,s),a=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(au,a);let p=1/(m+x+f);return o=x*p,a=f*p,e.copy(n).addScaledVector(lr,o).addScaledVector(hr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ud={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},na={h:0,s:0,l:0};function bl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ve.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ve.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ve.workingColorSpace){if(t=oh(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=bl(o,r,t+1/3),this.g=bl(o,r,t),this.b=bl(o,r,t-1/3)}return Ve.colorSpaceToWorking(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=ud[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gi(t.r),this.g=Gi(t.g),this.b=Gi(t.b),this}copyLinearToSRGB(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return Ve.workingToColorSpace(Pn.copy(this),t),Math.round(Re(Pn.r*255,0,255))*65536+Math.round(Re(Pn.g*255,0,255))*256+Math.round(Re(Pn.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ve.workingColorSpace){Ve.workingToColorSpace(Pn.copy(this),e);let n=Pn.r,s=Pn.g,r=Pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ve.workingColorSpace){return Ve.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=en){Ve.workingToColorSpace(Pn.copy(this),t);let e=Pn.r,n=Pn.g,s=Pn.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(na);let n=Zr(is.h,na.h,e),s=Zr(is.s,na.s,e),r=Zr(is.l,na.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Rt;Rt.NAMES=ud;var vp=0,cs=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=As,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_a,this.blendDst=ya,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ws,this.stencilZFail=ws,this.stencilZPass=ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(n.blending=this.blending),this.side!==Wi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==_a&&(n.blendSrc=this.blendSrc),this.blendDst!==ya&&(n.blendDst=this.blendDst),this.blendEquation!==as&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ws&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ws&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ws&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Qn=class extends cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var pn=new C,ia=new Ft,Mp=0,sn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Nl,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ia.fromBufferAttribute(this,e),ia.applyMatrix3(t),this.setXY(e,ia.x,ia.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=mr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fn(e,this.array),n=Fn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Fn(e,this.array),n=Fn(n,this.array),s=Fn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Fn(e,this.array),n=Fn(n,this.array),s=Fn(s,this.array),r=Fn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Nl&&(t.usage=this.usage),t}};var no=class extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var io=class extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ep=0,li=new Ue,Tl=new on,ur=new C,Kn=new gn,Gr=new gn,bn=new C,Be=class i extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ah(t)?io:no)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ve().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return li.makeRotationFromQuaternion(t),this.applyMatrix4(li),this}rotateX(t){return li.makeRotationX(t),this.applyMatrix4(li),this}rotateY(t){return li.makeRotationY(t),this.applyMatrix4(li),this}rotateZ(t){return li.makeRotationZ(t),this.applyMatrix4(li),this}translate(t,e,n){return li.makeTranslation(t,e,n),this.applyMatrix4(li),this}scale(t,e,n){return li.makeScale(t,e,n),this.applyMatrix4(li),this}lookAt(t){return Tl.lookAt(t),Tl.updateMatrix(),this.applyMatrix4(Tl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ur).negate(),this.translate(ur.x,ur.y,ur.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new te(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(t){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(bn.addVectors(Kn.min,Gr.min),Kn.expandByPoint(bn),bn.addVectors(Kn.max,Gr.max),Kn.expandByPoint(bn)):(Kn.expandByPoint(Gr.min),Kn.expandByPoint(Gr.max))}Kn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)bn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(bn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)bn.fromBufferAttribute(a,l),c&&(ur.fromBufferAttribute(t,l),bn.add(ur)),s=Math.max(s,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new C,c[A]=new C;let l=new C,h=new C,u=new C,f=new Ft,d=new Ft,g=new Ft,x=new C,m=new C;function p(A,E,v){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,v),h.sub(l),u.sub(l),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),a[A].add(x),a[E].add(x),a[v].add(x),c[A].add(m),c[E].add(m),c[v].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let A=0,E=S.length;A<E;++A){let v=S[A],I=v.start,B=v.count;for(let N=I,U=I+B;N<U;N+=3)p(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let y=new C,_=new C,T=new C,M=new C;function w(A){T.fromBufferAttribute(s,A),M.copy(T);let E=a[A];y.copy(E),y.sub(T.multiplyScalar(T.dot(E))).normalize(),_.crossVectors(M,E);let I=_.dot(c[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,I)}for(let A=0,E=S.length;A<E;++A){let v=S[A],I=v.start,B=v.count;for(let N=I,U=I+B;N<U;N+=3)w(t.getX(N+0)),w(t.getX(N+1)),w(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new C,r=new C,o=new C,a=new C,c=new C,l=new C,h=new C,u=new C;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new sn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},cu=new Ue,bs=new Ps,sa=new hi,lu=new C,ra=new C,oa=new C,aa=new C,wl=new C,ca=new C,hu=new C,la=new C,ue=class extends on{constructor(t=new Be,e=new Qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ca.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(wl.fromBufferAttribute(u,t),o?ca.addScaledVector(wl,h):ca.addScaledVector(wl.sub(e),h))}e.add(ca)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(sa.containsPoint(bs.origin)===!1&&(bs.intersectSphere(sa,lu)===null||bs.origin.distanceToSquared(lu)>(t.far-t.near)**2))&&(cu.copy(r).invert(),bs.copy(t.ray).applyMatrix4(cu),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),y=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=S,T=y;_<T;_+=3){let M=a.getX(_),w=a.getX(_+1),A=a.getX(_+2);s=ha(this,p,t,n,l,h,u,M,w,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=a.getX(m),y=a.getX(m+1),_=a.getX(m+2);s=ha(this,o,t,n,l,h,u,S,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=o[m.materialIndex],S=Math.max(m.start,d.start),y=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let _=S,T=y;_<T;_+=3){let M=_,w=_+1,A=_+2;s=ha(this,p,t,n,l,h,u,M,w,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let S=m,y=m+1,_=m+2;s=ha(this,o,t,n,l,h,u,S,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Sp(i,t,e,n,s,r,o,a){let c;if(t.side===wn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Wi,a),c===null)return null;la.copy(a),la.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(la);return l<e.near||l>e.far?null:{distance:l,point:la.clone(),object:i}}function ha(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ra),i.getVertexPosition(c,oa),i.getVertexPosition(l,aa);let h=Sp(i,t,e,n,ra,oa,aa,hu);if(h){let u=new C;rs.getBarycoord(hu,ra,oa,aa,u),s&&(h.uv=rs.getInterpolatedAttribute(s,a,c,l,u,new Ft)),r&&(h.uv1=rs.getInterpolatedAttribute(r,a,c,l,u,new Ft)),o&&(h.normal=rs.getInterpolatedAttribute(o,a,c,l,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new C,materialIndex:0};rs.getNormal(ra,oa,aa,f.normal),h.face=f,h.barycoord=u}return h}var ls=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new te(l,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function g(x,m,p,S,y,_,T,M,w,A,E){let v=_/w,I=T/A,B=_/2,N=T/2,U=M/2,R=w+1,D=A+1,H=0,O=0,G=new C;for(let V=0;V<D;V++){let $=V*I-N;for(let Q=0;Q<R;Q++){let mt=Q*v-B;G[x]=mt*S,G[m]=$*y,G[p]=U,l.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[p]=M>0?1:-1,h.push(G.x,G.y,G.z),u.push(Q/w),u.push(1-V/A),H+=1}}for(let V=0;V<A;V++)for(let $=0;$<w;$++){let Q=f+$+R*V,mt=f+$+R*(V+1),yt=f+($+1)+R*(V+1),rt=f+($+1)+R*V;c.push(Q,mt,rt),c.push(mt,yt,rt),O+=6}a.addGroup(d,O,E),d+=O,f+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Gs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ln(i){let t={};for(let e=0;e<i.length;e++){let n=Gs(i[e]);for(let s in n)t[s]=n[s]}return t}function bp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ch(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ve.workingColorSpace}var Lo={clone:Gs,merge:Ln},Tp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qn=class extends cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tp,this.fragmentShader=wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=bp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},so=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new C,uu=new Ft,du=new Ft,In=class extends so{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(Yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,uu,du),e.subVectors(du,uu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},dr=-90,fr=1,Ta=class extends on{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(dr,fr,t,e);s.layers=this.layers,this.add(s);let r=new In(dr,fr,t,e);r.layers=this.layers,this.add(r);let o=new In(dr,fr,t,e);o.layers=this.layers,this.add(o);let a=new In(dr,fr,t,e);a.layers=this.layers,this.add(a);let c=new In(dr,fr,t,e);c.layers=this.layers,this.add(c);let l=new In(dr,fr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===xi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ro=class extends Xn{constructor(t=[],e=Hs,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},wa=class extends Pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ro(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ls(5,5,5),r=new qn({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:qi});r.uniforms.tEquirect.value=e;let o=new ue(s,r),a=e.minFilter;return e.minFilter===Dn&&(e.minFilter=mn),new Ta(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ln=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ap={type:"move"},Er=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ap)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var oo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ao=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _i,this.environmentIntensity=1,this.environmentRotation=new _i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var jn=class extends Xn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Wn,h=Wn,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Is=class extends sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},pr=new Ue,fu=new Ue,ua=[],pu=new gn,Rp=new Ue,Wr=new ue,Xr=new hi,Ii=class extends ue{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),pu.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(pu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),Xr.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(Xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xr.copy(this.boundingSphere),Xr.applyMatrix4(n),t.ray.intersectsSphere(Xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pr),fu.multiplyMatrices(n,pr),Wr.matrixWorld=fu,Wr.raycast(t,ua);for(let o=0,a=ua.length;o<a;o++){let c=ua[o];c.instanceId=r,c.object=this,e.push(c)}ua.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new jn(new Float32Array(s*this.count),s,this.count,Ir,Mi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Al=new C,Cp=new C,Pp=new ve,Ai=class{constructor(t=new C(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Al.subVectors(n,e).cross(Cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Al),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Pp.getNormalMatrix(t),s=this.coplanarPoint(Al).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ts=new hi,Ip=new Ft(.5,.5),da=new C,Sr=class{constructor(t=new Ai,e=new Ai,n=new Ai,s=new Ai,r=new Ai,o=new Ai){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xi,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],x=r[9],m=r[10],p=r[11],S=r[12],y=r[13],_=r[14],T=r[15];if(s[0].setComponents(l-o,d-h,p-g,T-S).normalize(),s[1].setComponents(l+o,d+h,p+g,T+S).normalize(),s[2].setComponents(l+a,d+u,p+x,T+y).normalize(),s[3].setComponents(l-a,d-u,p-x,T-y).normalize(),n)s[4].setComponents(c,f,m,_).normalize(),s[5].setComponents(l-c,d-f,p-m,T-_).normalize();else if(s[4].setComponents(l-c,d-f,p-m,T-_).normalize(),e===xi)s[5].setComponents(l+c,d+f,p+m,T+_).normalize();else if(e===jr)s[5].setComponents(c,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ts.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ts.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ts)}intersectsSprite(t){Ts.center.set(0,0,0);let e=Ip.distanceTo(t.center);return Ts.radius=.7071067811865476+e,Ts.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ts)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(da.x=s.normal.x>0?t.max.x:t.min.x,da.y=s.normal.y>0?t.max.y:t.min.y,da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var co=class extends Xn{constructor(t,e,n=ps,s,r,o,a=Wn,c=Wn,l,h=xr,u=1){if(h!==xr&&h!==Pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},lo=class extends Xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var ho=class i extends Be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;S(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(d,2));function S(){let _=new C,T=new C,M=0,w=(e-t)/n;for(let A=0;A<=r;A++){let E=[],v=A/r,I=v*(e-t)+t;for(let B=0;B<=s;B++){let N=B/s,U=N*c+a,R=Math.sin(U),D=Math.cos(U);T.x=I*R,T.y=-v*n+m,T.z=I*D,u.push(T.x,T.y,T.z),_.set(R,w,D).normalize(),f.push(_.x,_.y,_.z),d.push(N,1-v),E.push(g++)}x.push(E)}for(let A=0;A<s;A++)for(let E=0;E<r;E++){let v=x[E][A],I=x[E+1][A],B=x[E+1][A+1],N=x[E][A+1];(t>0||E!==0)&&(h.push(v,I,N),M+=3),(e>0||E!==r-1)&&(h.push(I,B,N),M+=3)}l.addGroup(p,M,0),p+=M}function y(_){let T=g,M=new Ft,w=new C,A=0,E=_===!0?t:e,v=_===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*v,0),f.push(0,v,0),d.push(.5,.5),g++;let I=g;for(let B=0;B<=s;B++){let U=B/s*c+a,R=Math.cos(U),D=Math.sin(U);w.x=E*D,w.y=m*v,w.z=E*R,u.push(w.x,w.y,w.z),f.push(0,v,0),M.x=R*.5+.5,M.y=D*.5*v+.5,d.push(M.x,M.y),g++}for(let B=0;B<s;B++){let N=T+B,U=I+B;_===!0?h.push(U,U+1,N):h.push(U+1,U,N),A+=3}l.addGroup(p,A,_===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Ft:new C);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new C,s=[],r=[],o=[],a=new C,c=new Ue;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Re(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Re(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},br=class extends ti{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Aa=class extends br{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function lh(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var fa=new C,Rl=new lh,Cl=new lh,Pl=new lh,Ds=class extends ti{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new C){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(fa.subVectors(s[0],s[1]).add(s[0]),l=fa);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(fa.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=fa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Rl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,x,m),Cl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,x,m),Pl.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Rl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Cl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Pl.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Rl.calc(c),Cl.calc(c),Pl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new C().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Dp(i,t){let e=1-i;return e*e*t}function Lp(i,t){return 2*(1-i)*i*t}function Up(i,t){return i*i*t}function $r(i,t,e,n){return Dp(i,t)+Lp(i,e)+Up(i,n)}function Fp(i,t){let e=1-i;return e*e*e*t}function Np(i,t){let e=1-i;return 3*e*e*i*t}function Bp(i,t){return 3*(1-i)*i*i*t}function Op(i,t){return i*i*i*t}function Jr(i,t,e,n,s){return Fp(i,t)+Np(i,e)+Bp(i,n)+Op(i,s)}var uo=class extends ti{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hs=class extends ti{constructor(t=new C,e=new C,n=new C,s=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Jr(t,s.x,r.x,o.x,a.x),Jr(t,s.y,r.y,o.y,a.y),Jr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fo=class extends ti{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ra=class extends ti{constructor(t=new C,e=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new C){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new C){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},po=class extends ti{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($r(t,s.x,r.x,o.x),$r(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ls=class extends ti{constructor(t=new C,e=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new C){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set($r(t,s.x,r.x,o.x),$r(t,s.y,r.y,o.y),$r(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},mo=class extends ti{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(mu(a,c.x,l.x,h.x,u.x),mu(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}},Ca=Object.freeze({__proto__:null,ArcCurve:Aa,CatmullRomCurve3:Ds,CubicBezierCurve:uo,CubicBezierCurve3:hs,EllipseCurve:br,LineCurve:fo,LineCurve3:Ra,QuadraticBezierCurve:po,QuadraticBezierCurve3:Ls,SplineCurve:mo}),Pa=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ca[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Ca[s.type]().fromJSON(s))}return this}},go=class extends Pa{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fo(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new po(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new uo(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new mo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new br(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Di=class extends go{constructor(t){super(t),this.uuid=ks(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new go().fromJSON(s))}return this}};function zp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=dd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Wp(i,t,r,e)),i.length>80*e){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){let d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return xo(r,o,e,a,c,l,0),o}function dd(i,t,e,n,s){let r;if(s===em(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=gu(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=gu(o/n|0,i[o],i[o+1],r);return r&&Tr(r,r.next)&&(yo(r),r=r.next),r}function Us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Tr(e,e.next)||nn(e.prev,e,e.next)===0)){if(yo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xo(i,t,e,n,s,r,o){if(!i)return;!o&&r&&$p(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Vp(i,n,s,r):Hp(i)){t.push(c.i,i.i,l.i),yo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=kp(Us(i),t),xo(i,t,e,n,s,r,2)):o===2&&Gp(i,t,e,n,s,r):xo(Us(i),t,e,n,s,r,1);break}}}function Hp(i){let t=i.prev,e=i,n=i.next;if(nn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&qr(s,a,r,c,o,l,g.x,g.y)&&nn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vp(i,t,e,n){let s=i.prev,r=i,o=i.next;if(nn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),x=Math.max(a,c,l),m=Math.max(h,u,f),p=Bl(d,g,t,e,n),S=Bl(x,m,t,e,n),y=i.prevZ,_=i.nextZ;for(;y&&y.z>=p&&_&&_.z<=S;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&qr(a,h,c,u,l,f,y.x,y.y)&&nn(y.prev,y,y.next)>=0||(y=y.prevZ,_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&qr(a,h,c,u,l,f,_.x,_.y)&&nn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&qr(a,h,c,u,l,f,y.x,y.y)&&nn(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;_&&_.z<=S;){if(_.x>=d&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==o&&qr(a,h,c,u,l,f,_.x,_.y)&&nn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function kp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Tr(n,s)&&pd(n,e,e.next,s)&&_o(n,s)&&_o(s,n)&&(t.push(n.i,e.i,s.i),yo(e),yo(e.next),e=i=s),e=e.next}while(e!==i);return Us(e)}function Gp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qp(o,a)){let c=md(o,a);o=Us(o,o.next),c=Us(c,c.next),xo(o,t,e,n,s,r,0),xo(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Wp(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=dd(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(Kp(l))}s.sort(Xp);for(let r=0;r<s.length;r++)e=qp(s[r],e);return e}function Xp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function qp(i,t){let e=Yp(i,t);if(!e)return t;let n=md(e,i);return Us(n,n.next),Us(e,e.next)}function Yp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Tr(i,e))return e;do{if(Tr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&fd(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);_o(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Zp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Zp(i,t){return nn(i.prev,i,t.prev)<0&&nn(t.next,i,i.next)<0}function $p(i,t,e,n){let s=i;do s.z===0&&(s.z=Bl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jp(s)}function Jp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Bl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Kp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function fd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function qr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&fd(i,t,e,n,s,r,o,a)}function Qp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!jp(i,t)&&(_o(i,t)&&_o(t,i)&&tm(i,t)&&(nn(i.prev,i,t.prev)||nn(i,t.prev,t))||Tr(i,t)&&nn(i.prev,i,i.next)>0&&nn(t.prev,t,t.next)>0)}function nn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Tr(i,t){return i.x===t.x&&i.y===t.y}function pd(i,t,e,n){let s=ma(nn(i,t,e)),r=ma(nn(i,t,n)),o=ma(nn(e,n,i)),a=ma(nn(e,n,t));return!!(s!==r&&o!==a||s===0&&pa(i,e,t)||r===0&&pa(i,n,t)||o===0&&pa(e,i,n)||a===0&&pa(e,t,n))}function pa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function ma(i){return i>0?1:i<0?-1:0}function jp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&pd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function _o(i,t){return nn(i.prev,i,i.next)<0?nn(i,t,i.next)>=0&&nn(i,i.prev,t)>=0:nn(i,t,i.prev)<0||nn(i,i.next,t)<0}function tm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function md(i,t){let e=Ol(i.i,i.x,i.y),n=Ol(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function gu(i,t,e,n){let s=Ol(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function yo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ol(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function em(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var zl=class{static triangulate(t,e,n=2){return zp(t,e,n)}},Ri=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];xu(t),_u(n,t);let o=t.length;e.forEach(xu);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,_u(n,e[c]);let a=zl.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function xu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _u(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Fs=class i extends Be{constructor(t=new Di([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new te(s,3)),this.setAttribute("uv",new te(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:nm,y,_=!1,T,M,w,A;p&&(y=p.getSpacedPoints(h),_=!0,f=!1,T=p.computeFrenetFrames(h,!1),M=new C,w=new C,A=new C),f||(m=0,d=0,g=0,x=0);let E=a.extractPoints(l),v=E.shape,I=E.holes;if(!Ri.isClockWise(v)){v=v.reverse();for(let lt=0,ct=I.length;lt<ct;lt++){let ht=I[lt];Ri.isClockWise(ht)&&(I[lt]=ht.reverse())}}function N(lt){let ht=10000000000000001e-36,st=lt[0];for(let Ct=1;Ct<=lt.length;Ct++){let xt=Ct%lt.length,wt=lt[xt],Yt=wt.x-st.x,ie=wt.y-st.y,L=Yt*Yt+ie*ie,b=Math.max(Math.abs(wt.x),Math.abs(wt.y),Math.abs(st.x),Math.abs(st.y)),q=ht*b*b;if(L<=q){lt.splice(xt,1),Ct--;continue}st=wt}}N(v),I.forEach(N);let U=I.length,R=v;for(let lt=0;lt<U;lt++){let ct=I[lt];v=v.concat(ct)}function D(lt,ct,ht){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(ct,ht)}let H=v.length;function O(lt,ct,ht){let st,Ct,xt,wt=lt.x-ct.x,Yt=lt.y-ct.y,ie=ht.x-lt.x,L=ht.y-lt.y,b=wt*wt+Yt*Yt,q=wt*L-Yt*ie;if(Math.abs(q)>Number.EPSILON){let et=Math.sqrt(b),ut=Math.sqrt(ie*ie+L*L),nt=ct.x-Yt/et,Wt=ct.y+wt/et,dt=ht.x-L/ut,Lt=ht.y+ie/ut,kt=((dt-nt)*L-(Lt-Wt)*ie)/(wt*L-Yt*ie);st=nt+wt*kt-lt.x,Ct=Wt+Yt*kt-lt.y;let Et=st*st+Ct*Ct;if(Et<=2)return new Ft(st,Ct);xt=Math.sqrt(Et/2)}else{let et=!1;wt>Number.EPSILON?ie>Number.EPSILON&&(et=!0):wt<-Number.EPSILON?ie<-Number.EPSILON&&(et=!0):Math.sign(Yt)===Math.sign(L)&&(et=!0),et?(st=-Yt,Ct=wt,xt=Math.sqrt(b)):(st=wt,Ct=Yt,xt=Math.sqrt(b/2))}return new Ft(st/xt,Ct/xt)}let G=[];for(let lt=0,ct=R.length,ht=ct-1,st=lt+1;lt<ct;lt++,ht++,st++)ht===ct&&(ht=0),st===ct&&(st=0),G[lt]=O(R[lt],R[ht],R[st]);let V=[],$,Q=G.concat();for(let lt=0,ct=U;lt<ct;lt++){let ht=I[lt];$=[];for(let st=0,Ct=ht.length,xt=Ct-1,wt=st+1;st<Ct;st++,xt++,wt++)xt===Ct&&(xt=0),wt===Ct&&(wt=0),$[st]=O(ht[st],ht[xt],ht[wt]);V.push($),Q=Q.concat($)}let mt;if(m===0)mt=Ri.triangulateShape(R,I);else{let lt=[],ct=[];for(let ht=0;ht<m;ht++){let st=ht/m,Ct=d*Math.cos(st*Math.PI/2),xt=g*Math.sin(st*Math.PI/2)+x;for(let wt=0,Yt=R.length;wt<Yt;wt++){let ie=D(R[wt],G[wt],xt);ot(ie.x,ie.y,-Ct),st===0&&lt.push(ie)}for(let wt=0,Yt=U;wt<Yt;wt++){let ie=I[wt];$=V[wt];let L=[];for(let b=0,q=ie.length;b<q;b++){let et=D(ie[b],$[b],xt);ot(et.x,et.y,-Ct),st===0&&L.push(et)}st===0&&ct.push(L)}}mt=Ri.triangulateShape(lt,ct)}let yt=mt.length,rt=g+x;for(let lt=0;lt<H;lt++){let ct=f?D(v[lt],Q[lt],rt):v[lt];_?(w.copy(T.normals[0]).multiplyScalar(ct.x),M.copy(T.binormals[0]).multiplyScalar(ct.y),A.copy(y[0]).add(w).add(M),ot(A.x,A.y,A.z)):ot(ct.x,ct.y,0)}for(let lt=1;lt<=h;lt++)for(let ct=0;ct<H;ct++){let ht=f?D(v[ct],Q[ct],rt):v[ct];_?(w.copy(T.normals[lt]).multiplyScalar(ht.x),M.copy(T.binormals[lt]).multiplyScalar(ht.y),A.copy(y[lt]).add(w).add(M),ot(A.x,A.y,A.z)):ot(ht.x,ht.y,u/h*lt)}for(let lt=m-1;lt>=0;lt--){let ct=lt/m,ht=d*Math.cos(ct*Math.PI/2),st=g*Math.sin(ct*Math.PI/2)+x;for(let Ct=0,xt=R.length;Ct<xt;Ct++){let wt=D(R[Ct],G[Ct],st);ot(wt.x,wt.y,u+ht)}for(let Ct=0,xt=I.length;Ct<xt;Ct++){let wt=I[Ct];$=V[Ct];for(let Yt=0,ie=wt.length;Yt<ie;Yt++){let L=D(wt[Yt],$[Yt],st);_?ot(L.x,L.y+y[h-1].y,y[h-1].x+ht):ot(L.x,L.y,u+ht)}}}Y(),K();function Y(){let lt=s.length/3;if(f){let ct=0,ht=H*ct;for(let st=0;st<yt;st++){let Ct=mt[st];gt(Ct[2]+ht,Ct[1]+ht,Ct[0]+ht)}ct=h+m*2,ht=H*ct;for(let st=0;st<yt;st++){let Ct=mt[st];gt(Ct[0]+ht,Ct[1]+ht,Ct[2]+ht)}}else{for(let ct=0;ct<yt;ct++){let ht=mt[ct];gt(ht[2],ht[1],ht[0])}for(let ct=0;ct<yt;ct++){let ht=mt[ct];gt(ht[0]+H*h,ht[1]+H*h,ht[2]+H*h)}}n.addGroup(lt,s.length/3-lt,0)}function K(){let lt=s.length/3,ct=0;at(R,ct),ct+=R.length;for(let ht=0,st=I.length;ht<st;ht++){let Ct=I[ht];at(Ct,ct),ct+=Ct.length}n.addGroup(lt,s.length/3-lt,1)}function at(lt,ct){let ht=lt.length;for(;--ht>=0;){let st=ht,Ct=ht-1;Ct<0&&(Ct=lt.length-1);for(let xt=0,wt=h+m*2;xt<wt;xt++){let Yt=H*xt,ie=H*(xt+1),L=ct+st+Yt,b=ct+Ct+Yt,q=ct+Ct+ie,et=ct+st+ie;Bt(L,b,q,et)}}}function ot(lt,ct,ht){c.push(lt),c.push(ct),c.push(ht)}function gt(lt,ct,ht){$t(lt),$t(ct),$t(ht);let st=s.length/3,Ct=S.generateTopUV(n,s,st-3,st-2,st-1);F(Ct[0]),F(Ct[1]),F(Ct[2])}function Bt(lt,ct,ht,st){$t(lt),$t(ct),$t(st),$t(ct),$t(ht),$t(st);let Ct=s.length/3,xt=S.generateSideWallUV(n,s,Ct-6,Ct-3,Ct-2,Ct-1);F(xt[0]),F(xt[1]),F(xt[3]),F(xt[1]),F(xt[2]),F(xt[3])}function $t(lt){s.push(c[lt*3+0]),s.push(c[lt*3+1]),s.push(c[lt*3+2])}function F(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return im(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ca[s.type]().fromJSON(s)),new i(n,t.options)}},nm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new Ft(r,o),new Ft(a,c),new Ft(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ft(o,1-c),new Ft(l,1-u),new Ft(f,1-g),new Ft(x,1-p)]:[new Ft(a,1-c),new Ft(h,1-u),new Ft(d,1-g),new Ft(m,1-p)]}};function im(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ns=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let S=p*f-o;for(let y=0;y<l;y++){let _=y*u-r;g.push(_,-S,0),x.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<a;S++){let y=S+l*p,_=S+l*(p+1),T=S+1+l*(p+1),M=S+1+l*p;d.push(y,_,M),d.push(_,T,M)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Bs=class i extends Be{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new C,g=new Ft;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let p=r+m/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let p=0;p<n;p++){let S=p+m,y=S,_=S+n+1,T=S+n+2,M=S+1;a.push(y,_,M),a.push(_,T,M)}}this.setIndex(a),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(l,3)),this.setAttribute("uv",new te(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},vo=class i extends Be{constructor(t=new Di([new Ft(0,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new te(s,3)),this.setAttribute("normal",new te(r,3)),this.setAttribute("uv",new te(o,2));function l(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,g=f.holes;Ri.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let S=g[m];Ri.isClockWise(S)===!0&&(g[m]=S.reverse())}let x=Ri.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let S=g[m];d=d.concat(S)}for(let m=0,p=d.length;m<p;m++){let S=d[m];s.push(S.x,S.y,0),r.push(0,0,1),o.push(S.x,S.y)}for(let m=0,p=x.length;m<p;m++){let S=x[m],y=S[0]+u,_=S[1]+u,T=S[2]+u;n.push(y,_,T),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return sm(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function sm(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Bn=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new C,f=new C,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let S=[],y=p/n,_=0;p===0&&o===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let M=T/e;u.x=-t*Math.cos(s+M*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+M*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(M+_,1-y),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let y=h[p][S+1],_=h[p][S],T=h[p+1][S],M=h[p+1][S+1];(p!==0||o>0)&&d.push(y,_,M),(p!==n-1||c<Math.PI)&&d.push(_,T,M)}this.setIndex(d),this.setAttribute("position",new te(g,3)),this.setAttribute("normal",new te(x,3)),this.setAttribute("uv",new te(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Os=class i extends Be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new C,u=new C,f=new C;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){let x=g/s*r,m=d/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){let x=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,S=(s+1)*d+g;o.push(x,m,S),o.push(m,p,S)}this.setIndex(o),this.setAttribute("position",new te(a,3)),this.setAttribute("normal",new te(c,3)),this.setAttribute("uv",new te(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var wr=class i extends Be{constructor(t=new Ls(new C(-1,-1,0),new C(-1,1,0),new C(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new C,c=new C,l=new Ft,h=new C,u=[],f=[],d=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(d,2));function x(){for(let y=0;y<e;y++)m(y);m(r===!1?e:0),S(),p()}function m(y){h=t.getPointAt(y/e,h);let _=o.normals[y],T=o.binormals[y];for(let M=0;M<=s;M++){let w=M/s*Math.PI*2,A=Math.sin(w),E=-Math.cos(w);c.x=E*_.x+A*T.x,c.y=E*_.y+A*T.y,c.z=E*_.z+A*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let _=1;_<=s;_++){let T=(s+1)*(y-1)+(_-1),M=(s+1)*y+(_-1),w=(s+1)*y+_,A=(s+1)*(y-1)+_;g.push(T,M,A),g.push(M,w,A)}}function S(){for(let y=0;y<=e;y++)for(let _=0;_<=s;_++)l.x=y/e,l.y=_/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Ca[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var hn=class extends cs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ih,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},us=class extends hn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ia=class extends cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Da=class extends cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ga(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function rm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},La=class extends zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dl,endingEnd:Dl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ll:r=t,a=2*e-n;break;case Ul:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ll:o=t,c=2*n-e;break;case Ul:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,S=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+S*o[l+T]+y*o[c+T]+_*o[u+T];return r}},Ua=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Fa=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ei=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ga(e,this.TimeBufferType),this.values=ga(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ga(t.times,Array),values:ga(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new La(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Kr:e=this.InterpolantFactoryMethodDiscrete;break;case Ma:e=this.InterpolantFactoryMethodLinear;break;case xa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kr;case this.InterpolantFactoryMethodLinear:return Ma;case this.InterpolantFactoryMethodSmooth:return xa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&rm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=Ma;var ds=class extends ei{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="bool";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=Kr;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Na=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Na.prototype.ValueTypeName="color";var Ba=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};Ba.prototype.ValueTypeName="number";var Oa=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Nn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Mo=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Oa(this.times,this.values,this.getValueSize(),t)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends ei{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Kr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends ei{constructor(t,e,n,s){super(t,e,n,s)}};za.prototype.ValueTypeName="vector";var Ha=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},gd=new Ha,Va=class{constructor(t){this.manager=t!==void 0?t:gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Va.DEFAULT_MATERIAL_NAME="__DEFAULT";var Eo=class extends on{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},So=class extends Eo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Il=new Ue,yu=new C,vu=new C,Hl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sr,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;yu.setFromMatrixPosition(t.matrixWorld),e.position.copy(yu),vu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vu),e.updateMatrixWorld(),Il.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Il,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Il)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var bo=class extends so{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vl=class extends Hl{constructor(){super(new bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},To=class extends Eo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new Vl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ka=class extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var hh="\\[\\]\\.:\\/",om=new RegExp("["+hh+"]","g"),uh="[^"+hh+"]",am="[^"+hh.replace("\\.","")+"]",cm=/((?:WC+[\/:])*)/.source.replace("WC",uh),lm=/(WCOD+)?/.source.replace("WCOD",am),hm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uh),um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uh),dm=new RegExp("^"+cm+lm+hm+um+"$"),fm=["material","materials","bones","map"],kl=class{constructor(t,e,n){let s=n||Ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ke=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(om,"")}static parseTrackName(t){let e=dm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ke.Composite=kl;Ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ke.prototype.GetterByBindingType=[Ke.prototype._getValue_direct,Ke.prototype._getValue_array,Ke.prototype._getValue_arrayElement,Ke.prototype._getValue_toArray];Ke.prototype.SetterByBindingTypeAndVersioning=[[Ke.prototype._setValue_direct,Ke.prototype._setValue_direct_setNeedsUpdate,Ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_array,Ke.prototype._setValue_array_setNeedsUpdate,Ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_arrayElement,Ke.prototype._setValue_arrayElement_setNeedsUpdate,Ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ke.prototype._setValue_fromArray,Ke.prototype._setValue_fromArray_setNeedsUpdate,Ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tv=new Float32Array(1);var Mu=new Ue,yi=class{constructor(t,e,n=0,s=1/0){this.ray=new Ps(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Mu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Mu),this}intersectObject(t,e=!0,n=[]){return Gl(t,this,n,e),n.sort(Eu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Gl(t[s],this,n,e);return n.sort(Eu),n}};function Eu(i,t){return i.distance-t.distance}function Gl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Gl(r[o],t,e,!0)}}function dh(i,t,e,n){let s=pm(n);switch(e){case th:return i*t;case Ir:return i*t/s.components*s.byteLength;case ic:return i*t/s.components*s.byteLength;case nh:return i*t*2/s.components*s.byteLength;case sc:return i*t*2/s.components*s.byteLength;case eh:return i*t*3/s.components*s.byteLength;case ui:return i*t*4/s.components*s.byteLength;case rc:return i*t*4/s.components*s.byteLength;case Co:case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Io:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ac:case lc:return Math.max(i,16)*Math.max(t,8)/4;case oc:case cc:return Math.max(i,8)*Math.max(t,8)/2;case hc:case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case mc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _c:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Tc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ac:case Rc:case Cc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pc:case Ic:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Dc:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function pm(i){switch(i){case vi:case Jl:return{byteLength:1,components:1};case Ar:case Kl:case Rr:return{byteLength:2,components:1};case ec:case nc:return{byteLength:2,components:4};case ps:case tc:case Mi:return{byteLength:4,components:1};case Ql:case jl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Hd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gm(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var xm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_m=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,ym=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Tm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Am=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Pm=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Im=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zm=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Hm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Vm=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,km=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$m=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Km=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,t0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,r0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,o0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,c0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,l0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,h0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,d0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,m0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,g0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,x0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,y0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,M0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,S0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,T0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,w0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,F0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,G0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,W0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,X0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,K0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,eg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,og=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ag=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,hg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,ug=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,mg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Sg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,bg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Tg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ag=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Pg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ig=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ug=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Fg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ng=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Bg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Og=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Vg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Gg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Xg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Yg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,$g=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xe={alphahash_fragment:xm,alphahash_pars_fragment:_m,alphamap_fragment:ym,alphamap_pars_fragment:vm,alphatest_fragment:Mm,alphatest_pars_fragment:Em,aomap_fragment:Sm,aomap_pars_fragment:bm,batching_pars_vertex:Tm,batching_vertex:wm,begin_vertex:Am,beginnormal_vertex:Rm,bsdfs:Cm,iridescence_fragment:Pm,bumpmap_pars_fragment:Im,clipping_planes_fragment:Dm,clipping_planes_pars_fragment:Lm,clipping_planes_pars_vertex:Um,clipping_planes_vertex:Fm,color_fragment:Nm,color_pars_fragment:Bm,color_pars_vertex:Om,color_vertex:zm,common:Hm,cube_uv_reflection_fragment:Vm,defaultnormal_vertex:km,displacementmap_pars_vertex:Gm,displacementmap_vertex:Wm,emissivemap_fragment:Xm,emissivemap_pars_fragment:qm,colorspace_fragment:Ym,colorspace_pars_fragment:Zm,envmap_fragment:$m,envmap_common_pars_fragment:Jm,envmap_pars_fragment:Km,envmap_pars_vertex:Qm,envmap_physical_pars_fragment:l0,envmap_vertex:jm,fog_vertex:t0,fog_pars_vertex:e0,fog_fragment:n0,fog_pars_fragment:i0,gradientmap_pars_fragment:s0,lightmap_pars_fragment:r0,lights_lambert_fragment:o0,lights_lambert_pars_fragment:a0,lights_pars_begin:c0,lights_toon_fragment:h0,lights_toon_pars_fragment:u0,lights_phong_fragment:d0,lights_phong_pars_fragment:f0,lights_physical_fragment:p0,lights_physical_pars_fragment:m0,lights_fragment_begin:g0,lights_fragment_maps:x0,lights_fragment_end:_0,logdepthbuf_fragment:y0,logdepthbuf_pars_fragment:v0,logdepthbuf_pars_vertex:M0,logdepthbuf_vertex:E0,map_fragment:S0,map_pars_fragment:b0,map_particle_fragment:T0,map_particle_pars_fragment:w0,metalnessmap_fragment:A0,metalnessmap_pars_fragment:R0,morphinstance_vertex:C0,morphcolor_vertex:P0,morphnormal_vertex:I0,morphtarget_pars_vertex:D0,morphtarget_vertex:L0,normal_fragment_begin:U0,normal_fragment_maps:F0,normal_pars_fragment:N0,normal_pars_vertex:B0,normal_vertex:O0,normalmap_pars_fragment:z0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:V0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:G0,opaque_fragment:W0,packing:X0,premultiplied_alpha_fragment:q0,project_vertex:Y0,dithering_fragment:Z0,dithering_pars_fragment:$0,roughnessmap_fragment:J0,roughnessmap_pars_fragment:K0,shadowmap_pars_fragment:Q0,shadowmap_pars_vertex:j0,shadowmap_vertex:tg,shadowmask_pars_fragment:eg,skinbase_vertex:ng,skinning_pars_vertex:ig,skinning_vertex:sg,skinnormal_vertex:rg,specularmap_fragment:og,specularmap_pars_fragment:ag,tonemapping_fragment:cg,tonemapping_pars_fragment:lg,transmission_fragment:hg,transmission_pars_fragment:ug,uv_pars_fragment:dg,uv_pars_vertex:fg,uv_vertex:pg,worldpos_vertex:mg,background_vert:gg,background_frag:xg,backgroundCube_vert:_g,backgroundCube_frag:yg,cube_vert:vg,cube_frag:Mg,depth_vert:Eg,depth_frag:Sg,distanceRGBA_vert:bg,distanceRGBA_frag:Tg,equirect_vert:wg,equirect_frag:Ag,linedashed_vert:Rg,linedashed_frag:Cg,meshbasic_vert:Pg,meshbasic_frag:Ig,meshlambert_vert:Dg,meshlambert_frag:Lg,meshmatcap_vert:Ug,meshmatcap_frag:Fg,meshnormal_vert:Ng,meshnormal_frag:Bg,meshphong_vert:Og,meshphong_frag:zg,meshphysical_vert:Hg,meshphysical_frag:Vg,meshtoon_vert:kg,meshtoon_frag:Gg,points_vert:Wg,points_frag:Xg,shadow_vert:qg,shadow_frag:Yg,sprite_vert:Zg,sprite_frag:$g},Ht={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Ui={basic:{uniforms:Ln([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Ln([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Rt(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Ln([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Ln([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Ln([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Rt(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Ln([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Ln([Ht.points,Ht.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Ln([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Ln([Ht.common,Ht.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Ln([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Ln([Ht.sprite,Ht.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Ln([Ht.common,Ht.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Ln([Ht.lights,Ht.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Ui.physical={uniforms:Ln([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};var Uc={r:0,b:0,g:0},Ws=new _i,Jg=new Ue;function Kg(i,t,e,n,s,r,o){let a=new Rt(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,T=g(y);T===null?p(a,c):T&&T.isColor&&(p(T,1),_=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let T=g(_);T&&(T.isCubeTexture||T.mapping===Ao)?(h===void 0&&(h=new ue(new ls(1,1,1),new qn({name:"BackgroundCubeMaterial",uniforms:Gs(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ws.copy(_.backgroundRotation),Ws.x*=-1,Ws.y*=-1,Ws.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ws.y*=-1,Ws.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(Ws)),h.material.toneMapped=Ve.getTransfer(T.colorSpace)!==Ye,(u!==T||f!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new ue(new Ns(2,2),new qn({name:"BackgroundMaterial",uniforms:Gs(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Ve.getTransfer(T.colorSpace)!==Ye,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,_){y.getRGB(Uc,ch(i)),n.buffers.color.setClear(Uc.r,Uc.g,Uc.b,_,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),c=_,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:m,dispose:S}}function Qg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(v,I,B,N,U){let R=!1,D=u(N,B,I);r!==D&&(r=D,l(r.object)),R=d(v,N,B,U),R&&g(v,N,B,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(R||o)&&(o=!1,_(v,I,B,N),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,I,B){let N=B.wireframe===!0,U=n[v.id];U===void 0&&(U={},n[v.id]=U);let R=U[I.id];R===void 0&&(R={},U[I.id]=R);let D=R[N];return D===void 0&&(D=f(c()),R[N]=D),D}function f(v){let I=[],B=[],N=[];for(let U=0;U<e;U++)I[U]=0,B[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:N,object:v,attributes:{},index:null}}function d(v,I,B,N){let U=r.attributes,R=I.attributes,D=0,H=B.getAttributes();for(let O in H)if(H[O].location>=0){let V=U[O],$=R[O];if($===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&($=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&($=v.instanceColor)),V===void 0||V.attribute!==$||$&&V.data!==$.data)return!0;D++}return r.attributesNum!==D||r.index!==N}function g(v,I,B,N){let U={},R=I.attributes,D=0,H=B.getAttributes();for(let O in H)if(H[O].location>=0){let V=R[O];V===void 0&&(O==="instanceMatrix"&&v.instanceMatrix&&(V=v.instanceMatrix),O==="instanceColor"&&v.instanceColor&&(V=v.instanceColor));let $={};$.attribute=V,V&&V.data&&($.data=V.data),U[O]=$,D++}r.attributes=U,r.attributesNum=D,r.index=N}function x(){let v=r.newAttributes;for(let I=0,B=v.length;I<B;I++)v[I]=0}function m(v){p(v,0)}function p(v,I){let B=r.newAttributes,N=r.enabledAttributes,U=r.attributeDivisors;B[v]=1,N[v]===0&&(i.enableVertexAttribArray(v),N[v]=1),U[v]!==I&&(i.vertexAttribDivisor(v,I),U[v]=I)}function S(){let v=r.newAttributes,I=r.enabledAttributes;for(let B=0,N=I.length;B<N;B++)I[B]!==v[B]&&(i.disableVertexAttribArray(B),I[B]=0)}function y(v,I,B,N,U,R,D){D===!0?i.vertexAttribIPointer(v,I,B,U,R):i.vertexAttribPointer(v,I,B,N,U,R)}function _(v,I,B,N){x();let U=N.attributes,R=B.getAttributes(),D=I.defaultAttributeValues;for(let H in R){let O=R[H];if(O.location>=0){let G=U[H];if(G===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(G=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(G=v.instanceColor)),G!==void 0){let V=G.normalized,$=G.itemSize,Q=t.get(G);if(Q===void 0)continue;let mt=Q.buffer,yt=Q.type,rt=Q.bytesPerElement,Y=yt===i.INT||yt===i.UNSIGNED_INT||G.gpuType===tc;if(G.isInterleavedBufferAttribute){let K=G.data,at=K.stride,ot=G.offset;if(K.isInstancedInterleavedBuffer){for(let gt=0;gt<O.locationSize;gt++)p(O.location+gt,K.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let gt=0;gt<O.locationSize;gt++)m(O.location+gt);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let gt=0;gt<O.locationSize;gt++)y(O.location+gt,$/O.locationSize,yt,V,at*rt,(ot+$/O.locationSize*gt)*rt,Y)}else{if(G.isInstancedBufferAttribute){for(let K=0;K<O.locationSize;K++)p(O.location+K,G.meshPerAttribute);v.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let K=0;K<O.locationSize;K++)m(O.location+K);i.bindBuffer(i.ARRAY_BUFFER,mt);for(let K=0;K<O.locationSize;K++)y(O.location+K,$/O.locationSize,yt,V,$*rt,$/O.locationSize*K*rt,Y)}}else if(D!==void 0){let V=D[H];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(O.location,V);break;case 3:i.vertexAttrib3fv(O.location,V);break;case 4:i.vertexAttrib4fv(O.location,V);break;default:i.vertexAttrib1fv(O.location,V)}}}}S()}function T(){A();for(let v in n){let I=n[v];for(let B in I){let N=I[B];for(let U in N)h(N[U].object),delete N[U];delete I[B]}delete n[v]}}function M(v){if(n[v.id]===void 0)return;let I=n[v.id];for(let B in I){let N=I[B];for(let U in N)h(N[U].object),delete N[U];delete I[B]}delete n[v.id]}function w(v){for(let I in n){let B=n[I];if(B[v.id]===void 0)continue;let N=B[v.id];for(let U in N)h(N[U].object),delete N[U];delete B[v.id]}}function A(){E(),o=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function jg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)o(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function tx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==ui&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let A=w===Rr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==vi&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Mi&&!A)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:T,maxSamples:M}}function ex(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ai,a=new ve,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let S=r?0:n,y=S*4,_=p.clippingState||null;c.value=_,_=h(g,f,y,d);for(let T=0;T!==y;++T)_[T]=e[T];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=d+x*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)o.copy(u[y]).applyMatrix4(S,a),o.normal.toArray(m,_),m[_+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function nx(i){let t=new WeakMap;function e(o,a){return a===Ka?o.mapping=Hs:a===Qa&&(o.mapping=Vs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Ka||a===Qa)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new wa(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Lr=4,xd=[.125,.215,.35,.446,.526,.582],Ys=20,fh=new bo,_d=new Rt,ph=null,mh=0,gh=0,xh=!1,qs=(1+Math.sqrt(5))/2,Dr=1/qs,yd=[new C(-qs,Dr,0),new C(qs,Dr,0),new C(-Dr,0,qs),new C(Dr,0,qs),new C(0,qs,-Dr),new C(0,qs,Dr),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],ix=new C,Bc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=ix}=r;ph=this._renderer.getRenderTarget(),mh=this._renderer.getActiveCubeFace(),gh=this._renderer.getActiveMipmapLevel(),xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,a),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Md(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ph,mh,gh),this._renderer.xr.enabled=xh,t.scissorTest=!1,Fc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hs||t.mapping===Vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ph=this._renderer.getRenderTarget(),mh=this._renderer.getActiveCubeFace(),gh=this._renderer.getActiveMipmapLevel(),xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Rr,format:ui,colorSpace:Cs,depthBuffer:!1},s=vd(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vd(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sx(r)),this._blurMaterial=rx(r,t,e)}return s}_compileMaterial(t){let e=new ue(this._lodPlanes[0],t);this._renderer.compile(e,fh)}_sceneToCubeUV(t,e,n,s,r){let c=new In(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(_d),u.toneMapping=Yi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let x=new Qn({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),m=new ue(new ls,x),p=!1,S=t.background;S?S.isColor&&(x.color.copy(S),t.background=null,p=!0):(x.color.copy(_d),p=!0);for(let y=0;y<6;y++){let _=y%3;_===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):_===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));let T=this._cubeSize;Fc(s,_*T,y>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(m,c),u.render(t,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=S}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Hs||t.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Md());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new ue(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Fc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,fh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yd[(s-r-1)%yd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ue(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ys-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ys;m>Ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ys}`);let p=[],S=0;for(let w=0;w<Ys;++w){let A=w/x,E=Math.exp(-A*A/2);p.push(E),w===0?S+=E:w<m&&(S+=2*E)}for(let w=0;w<p.length;w++)p[w]=p[w]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let _=this._sizeLods[s],T=3*_*(s>y-Lr?s-y+Lr:0),M=4*(this._cubeSize-_);Fc(e,T,M,3*_,2*_),c.setRenderTarget(e),c.render(u,fh)}};function sx(i){let t=[],e=[],n=[],s=i,r=i-Lr+1+xd.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Lr?c=xd[o-i+Lr-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,S=new Float32Array(x*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let M=0;M<d;M++){let w=M%3*2/3-1,A=M>2?0:-1,E=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];S.set(E,x*g*M),y.set(f,m*g*M);let v=[M,M,M,M,M,M];_.set(v,p*g*M)}let T=new Be;T.setAttribute("position",new sn(S,x)),T.setAttribute("uv",new sn(y,m)),T.setAttribute("faceIndex",new sn(_,p)),t.push(T),s>Lr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function vd(i,t,e){let n=new Pi(i,t,e);return n.texture.mapping=Ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function rx(i,t,e){let n=new Float32Array(Ys),s=new C(0,1,0);return new qn({name:"SphericalGaussianBlur",defines:{n:Ys,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Md(){return new qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Ed(){return new qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ah(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qi,depthTest:!1,depthWrite:!1})}function Ah(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ox(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Ka||c===Qa,h=c===Hs||c===Vs;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Bc(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Bc(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function ax(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&yr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cx(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let S=d.array;x=d.version;for(let y=0,_=S.length;y<_;y+=3){let T=S[y+0],M=S[y+1],w=S[y+2];f.push(T,M,M,w,w,T)}}else if(g!==void 0){let S=g.array;x=g.version;for(let y=0,_=S.length/3-1;y<_;y+=3){let T=y+0,M=y+1,w=y+2;f.push(T,M,M,w,w,T)}}else return;let m=new(ah(f)?io:no)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function lx(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*o,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*x[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function hx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ux(i,t,e){let n=new WeakMap,s=new rn;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let E=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=a.attributes.position.count*y,T=1;_>t.maxTextureSize&&(T=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*T*4*u),w=new eo(M,_,T,u);w.type=Mi,w.needsUpdate=!0;let A=y*4;for(let v=0;v<u;v++){let I=m[v],B=p[v],N=S[v],U=_*T*4*v;for(let R=0;R<I.count;R++){let D=R*A;d===!0&&(s.fromBufferAttribute(I,R),M[U+D+0]=s.x,M[U+D+1]=s.y,M[U+D+2]=s.z,M[U+D+3]=0),g===!0&&(s.fromBufferAttribute(B,R),M[U+D+4]=s.x,M[U+D+5]=s.y,M[U+D+6]=s.z,M[U+D+7]=0),x===!0&&(s.fromBufferAttribute(N,R),M[U+D+8]=s.x,M[U+D+9]=s.y,M[U+D+10]=s.z,M[U+D+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:w,size:new Ft(_,T)},n.set(a,f),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function dx(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var Vd=new Xn,Sd=new co(1,1),kd=new eo,Gd=new ba,Wd=new ro,bd=[],Td=[],wd=new Float32Array(16),Ad=new Float32Array(9),Rd=new Float32Array(4);function Fr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=bd[s];if(r===void 0&&(r=new Float32Array(s),bd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function zc(i,t){let e=Td[t];e===void 0&&(e=new Int32Array(t),Td[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2fv(this.addr,t),Mn(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;i.uniform3fv(this.addr,t),Mn(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4fv(this.addr,t),Mn(e,t)}}function xx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,n))return;Rd.set(n),i.uniformMatrix2fv(this.addr,!1,Rd),Mn(e,n)}}function _x(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,n))return;Ad.set(n),i.uniformMatrix3fv(this.addr,!1,Ad),Mn(e,n)}}function yx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,n))return;wd.set(n),i.uniformMatrix4fv(this.addr,!1,wd),Mn(e,n)}}function vx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2iv(this.addr,t),Mn(e,t)}}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3iv(this.addr,t),Mn(e,t)}}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4iv(this.addr,t),Mn(e,t)}}function bx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2uiv(this.addr,t),Mn(e,t)}}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3uiv(this.addr,t),Mn(e,t)}}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4uiv(this.addr,t),Mn(e,t)}}function Rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Sd.compareFunction=sh,r=Sd):r=Vd,e.setTexture2D(t||r,s)}function Cx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gd,s)}function Px(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wd,s)}function Ix(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kd,s)}function Dx(i){switch(i){case 5126:return fx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return _x;case 35676:return yx;case 5124:case 35670:return vx;case 35667:case 35671:return Mx;case 35668:case 35672:return Ex;case 35669:case 35673:return Sx;case 5125:return bx;case 36294:return Tx;case 36295:return wx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Px;case 36289:case 36303:case 36311:case 36292:return Ix}}function Lx(i,t){i.uniform1fv(this.addr,t)}function Ux(i,t){let e=Fr(t,this.size,2);i.uniform2fv(this.addr,e)}function Fx(i,t){let e=Fr(t,this.size,3);i.uniform3fv(this.addr,e)}function Nx(i,t){let e=Fr(t,this.size,4);i.uniform4fv(this.addr,e)}function Bx(i,t){let e=Fr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ox(i,t){let e=Fr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zx(i,t){let e=Fr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hx(i,t){i.uniform1iv(this.addr,t)}function Vx(i,t){i.uniform2iv(this.addr,t)}function kx(i,t){i.uniform3iv(this.addr,t)}function Gx(i,t){i.uniform4iv(this.addr,t)}function Wx(i,t){i.uniform1uiv(this.addr,t)}function Xx(i,t){i.uniform2uiv(this.addr,t)}function qx(i,t){i.uniform3uiv(this.addr,t)}function Yx(i,t){i.uniform4uiv(this.addr,t)}function Zx(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Vd,r[o])}function $x(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Gd,r[o])}function Jx(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Wd,r[o])}function Kx(i,t,e){let n=this.cache,s=t.length,r=zc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||kd,r[o])}function Qx(i){switch(i){case 5126:return Lx;case 35664:return Ux;case 35665:return Fx;case 35666:return Nx;case 35674:return Bx;case 35675:return Ox;case 35676:return zx;case 5124:case 35670:return Hx;case 35667:case 35671:return Vx;case 35668:case 35672:return kx;case 35669:case 35673:return Gx;case 5125:return Wx;case 36294:return Xx;case 36295:return qx;case 36296:return Yx;case 35678:case 36198:case 36298:case 36306:case 35682:return Zx;case 35679:case 36299:case 36307:return $x;case 35680:case 36300:case 36308:case 36293:return Jx;case 36289:case 36303:case 36311:case 36292:return Kx}}var yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dx(e.type)}},vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qx(e.type)}},Mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},_h=/(\w+)(\])?(\[|\.)?/g;function Cd(i,t){i.seq.push(t),i.map[t.id]=t}function jx(i,t,e){let n=i.name,s=n.length;for(_h.lastIndex=0;;){let r=_h.exec(n),o=_h.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Cd(e,l===void 0?new yh(a,i,t):new vh(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Mh(a),Cd(e,u)),e=u}}}var Ur=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);jx(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Pd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var t_=37297,e_=0;function n_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Id=new ve;function i_(i){Ve._getMatrix(Id,Ve.workingColorSpace,i);let t=`mat3( ${Id.elements.map(e=>e.toFixed(4))} )`;switch(Ve.getTransfer(i)){case Qr:return[t,"LinearTransferOETF"];case Ye:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Dd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+n_(i.getShaderSource(t),a)}else return r}function s_(i,t){let e=i_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function r_(i,t){let e;switch(t){case qu:e="Linear";break;case Yu:e="Reinhard";break;case Zu:e="Cineon";break;case Ja:e="ACESFilmic";break;case Ju:e="AgX";break;case Ku:e="Neutral";break;case $u:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nc=new C;function o_(){Ve.getLuminanceCoefficients(Nc);let i=Nc.x.toFixed(4),t=Nc.y.toFixed(4),e=Nc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function c_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function l_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Uo(i){return i!==""}function Ld(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ud(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(i){return i.replace(h_,d_)}var u_=new Map;function d_(i,t){let e=xe[t];if(e===void 0){let n=u_.get(t);if(n!==void 0)e=xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Eh(e)}var f_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fd(i){return i.replace(f_,p_)}function p_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function m_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===wo?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Tu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Li&&(t="SHADOWMAP_TYPE_VSM"),t}function g_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hs:case Vs:t="ENVMAP_TYPE_CUBE";break;case Ao:t="ENVMAP_TYPE_CUBE_UV";break}return t}function x_(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Vs&&(t="ENVMAP_MODE_REFRACTION"),t}function __(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Zl:t="ENVMAP_BLENDING_MULTIPLY";break;case Wu:t="ENVMAP_BLENDING_MIX";break;case Xu:t="ENVMAP_BLENDING_ADD";break}return t}function y_(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function v_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=m_(e),l=g_(e),h=x_(e),u=__(e),f=y_(e),d=a_(e),g=c_(r),x=s.createProgram(),m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Uo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Uo).join(`
`),p.length>0&&(p+=`
`)):(m=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),p=[Nd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?xe.tonemapping_pars_fragment:"",e.toneMapping!==Yi?r_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,s_("linearToOutputTexel",e.outputColorSpace),o_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Uo).join(`
`)),o=Eh(o),o=Ld(o,e),o=Ud(o,e),a=Eh(a),a=Ld(a,e),a=Ud(a,e),o=Fd(o),a=Fd(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=S+m+o,_=S+p+a,T=Pd(s,s.VERTEX_SHADER,y),M=Pd(s,s.FRAGMENT_SHADER,_);s.attachShader(x,T),s.attachShader(x,M),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(I){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(x)||"",N=s.getShaderInfoLog(T)||"",U=s.getShaderInfoLog(M)||"",R=B.trim(),D=N.trim(),H=U.trim(),O=!0,G=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,T,M);else{let V=Dd(s,T,"vertex"),$=Dd(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+R+`
`+V+`
`+$)}else R!==""?console.warn("THREE.WebGLProgram: Program Info Log:",R):(D===""||H==="")&&(G=!1);G&&(I.diagnostics={runnable:O,programLog:R,vertexShader:{log:D,prefix:m},fragmentShader:{log:H,prefix:p}})}s.deleteShader(T),s.deleteShader(M),A=new Ur(s,x),E=l_(s,x)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let E;this.getAttributes=function(){return E===void 0&&w(this),E};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,t_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=M,this}var M_=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bh(t),e.set(t,n)),n}},bh=class{constructor(t){this.id=M_++,this.code=t,this.usedTimes=0}};function E_(i,t,e,n,s,r,o){let a=new Mr,c=new Sh,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,v,I,B,N){let U=B.fog,R=N.geometry,D=E.isMeshStandardMaterial?B.environment:null,H=(E.isMeshStandardMaterial?e:t).get(E.envMap||D),O=H&&H.mapping===Ao?H.image.height:null,G=g[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));let V=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,$=V!==void 0?V.length:0,Q=0;R.morphAttributes.position!==void 0&&(Q=1),R.morphAttributes.normal!==void 0&&(Q=2),R.morphAttributes.color!==void 0&&(Q=3);let mt,yt,rt,Y;if(G){let Pe=Ui[G];mt=Pe.vertexShader,yt=Pe.fragmentShader}else mt=E.vertexShader,yt=E.fragmentShader,c.update(E),rt=c.getVertexShaderID(E),Y=c.getFragmentShaderID(E);let K=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),ot=N.isInstancedMesh===!0,gt=N.isBatchedMesh===!0,Bt=!!E.map,$t=!!E.matcap,F=!!H,lt=!!E.aoMap,ct=!!E.lightMap,ht=!!E.bumpMap,st=!!E.normalMap,Ct=!!E.displacementMap,xt=!!E.emissiveMap,wt=!!E.metalnessMap,Yt=!!E.roughnessMap,ie=E.anisotropy>0,L=E.clearcoat>0,b=E.dispersion>0,q=E.iridescence>0,et=E.sheen>0,ut=E.transmission>0,nt=ie&&!!E.anisotropyMap,Wt=L&&!!E.clearcoatMap,dt=L&&!!E.clearcoatNormalMap,Lt=L&&!!E.clearcoatRoughnessMap,kt=q&&!!E.iridescenceMap,Et=q&&!!E.iridescenceThicknessMap,Tt=et&&!!E.sheenColorMap,oe=et&&!!E.sheenRoughnessMap,Zt=!!E.specularMap,Vt=!!E.specularColorMap,me=!!E.specularIntensityMap,k=ut&&!!E.transmissionMap,Mt=ut&&!!E.thicknessMap,It=!!E.gradientMap,qt=!!E.alphaMap,At=E.alphaTest>0,ft=!!E.alphaHash,Xt=!!E.extensions,re=Yi;E.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(re=i.toneMapping);let Le={shaderID:G,shaderType:E.type,shaderName:E.name,vertexShader:mt,fragmentShader:yt,defines:E.defines,customVertexShaderID:rt,customFragmentShaderID:Y,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:gt,batchingColor:gt&&N._colorsTexture!==null,instancing:ot,instancingColor:ot&&N.instanceColor!==null,instancingMorph:ot&&N.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Cs,alphaToCoverage:!!E.alphaToCoverage,map:Bt,matcap:$t,envMap:F,envMapMode:F&&H.mapping,envMapCubeUVHeight:O,aoMap:lt,lightMap:ct,bumpMap:ht,normalMap:st,displacementMap:f&&Ct,emissiveMap:xt,normalMapObjectSpace:st&&E.normalMapType===ed,normalMapTangentSpace:st&&E.normalMapType===ih,metalnessMap:wt,roughnessMap:Yt,anisotropy:ie,anisotropyMap:nt,clearcoat:L,clearcoatMap:Wt,clearcoatNormalMap:dt,clearcoatRoughnessMap:Lt,dispersion:b,iridescence:q,iridescenceMap:kt,iridescenceThicknessMap:Et,sheen:et,sheenColorMap:Tt,sheenRoughnessMap:oe,specularMap:Zt,specularColorMap:Vt,specularIntensityMap:me,transmission:ut,transmissionMap:k,thicknessMap:Mt,gradientMap:It,opaque:E.transparent===!1&&E.blending===As&&E.alphaToCoverage===!1,alphaMap:qt,alphaTest:At,alphaHash:ft,combine:E.combine,mapUv:Bt&&x(E.map.channel),aoMapUv:lt&&x(E.aoMap.channel),lightMapUv:ct&&x(E.lightMap.channel),bumpMapUv:ht&&x(E.bumpMap.channel),normalMapUv:st&&x(E.normalMap.channel),displacementMapUv:Ct&&x(E.displacementMap.channel),emissiveMapUv:xt&&x(E.emissiveMap.channel),metalnessMapUv:wt&&x(E.metalnessMap.channel),roughnessMapUv:Yt&&x(E.roughnessMap.channel),anisotropyMapUv:nt&&x(E.anisotropyMap.channel),clearcoatMapUv:Wt&&x(E.clearcoatMap.channel),clearcoatNormalMapUv:dt&&x(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Lt&&x(E.clearcoatRoughnessMap.channel),iridescenceMapUv:kt&&x(E.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&x(E.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&x(E.sheenColorMap.channel),sheenRoughnessMapUv:oe&&x(E.sheenRoughnessMap.channel),specularMapUv:Zt&&x(E.specularMap.channel),specularColorMapUv:Vt&&x(E.specularColorMap.channel),specularIntensityMapUv:me&&x(E.specularIntensityMap.channel),transmissionMapUv:k&&x(E.transmissionMap.channel),thicknessMapUv:Mt&&x(E.thicknessMap.channel),alphaMapUv:qt&&x(E.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(st||ie),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!R.attributes.uv&&(Bt||qt),fog:!!U,useFog:E.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:at,skinning:N.isSkinnedMesh===!0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:Q,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Bt&&E.map.isVideoTexture===!0&&Ve.getTransfer(E.map.colorSpace)===Ye,decodeVideoTextureEmissive:xt&&E.emissiveMap.isVideoTexture===!0&&Ve.getTransfer(E.emissiveMap.colorSpace)===Ye,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Yn,flipSided:E.side===wn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Xt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&E.extensions.multiDraw===!0||gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function p(E){let v=[];if(E.shaderID?v.push(E.shaderID):(v.push(E.customVertexShaderID),v.push(E.customFragmentShaderID)),E.defines!==void 0)for(let I in E.defines)v.push(I),v.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(S(v,E),y(v,E),v.push(i.outputColorSpace)),v.push(E.customProgramCacheKey),v.join()}function S(E,v){E.push(v.precision),E.push(v.outputColorSpace),E.push(v.envMapMode),E.push(v.envMapCubeUVHeight),E.push(v.mapUv),E.push(v.alphaMapUv),E.push(v.lightMapUv),E.push(v.aoMapUv),E.push(v.bumpMapUv),E.push(v.normalMapUv),E.push(v.displacementMapUv),E.push(v.emissiveMapUv),E.push(v.metalnessMapUv),E.push(v.roughnessMapUv),E.push(v.anisotropyMapUv),E.push(v.clearcoatMapUv),E.push(v.clearcoatNormalMapUv),E.push(v.clearcoatRoughnessMapUv),E.push(v.iridescenceMapUv),E.push(v.iridescenceThicknessMapUv),E.push(v.sheenColorMapUv),E.push(v.sheenRoughnessMapUv),E.push(v.specularMapUv),E.push(v.specularColorMapUv),E.push(v.specularIntensityMapUv),E.push(v.transmissionMapUv),E.push(v.thicknessMapUv),E.push(v.combine),E.push(v.fogExp2),E.push(v.sizeAttenuation),E.push(v.morphTargetsCount),E.push(v.morphAttributeCount),E.push(v.numDirLights),E.push(v.numPointLights),E.push(v.numSpotLights),E.push(v.numSpotLightMaps),E.push(v.numHemiLights),E.push(v.numRectAreaLights),E.push(v.numDirLightShadows),E.push(v.numPointLightShadows),E.push(v.numSpotLightShadows),E.push(v.numSpotLightShadowsWithMaps),E.push(v.numLightProbes),E.push(v.shadowMapType),E.push(v.toneMapping),E.push(v.numClippingPlanes),E.push(v.numClipIntersection),E.push(v.depthPacking)}function y(E,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),v.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),E.push(a.mask)}function _(E){let v=g[E.type],I;if(v){let B=Ui[v];I=Lo.clone(B.uniforms)}else I=E.uniforms;return I}function T(E,v){let I;for(let B=0,N=h.length;B<N;B++){let U=h[B];if(U.cacheKey===v){I=U,++I.usedTimes;break}}return I===void 0&&(I=new v_(i,v,E,r),h.push(I)),I}function M(E){if(--E.usedTimes===0){let v=h.indexOf(E);h[v]=h[h.length-1],h.pop(),E.destroy()}}function w(E){c.remove(E)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:T,releaseProgram:M,releaseShaderCache:w,programs:h,dispose:A}}function S_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function b_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Bd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Od(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function a(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,x,m){let p=o(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||b_),n.length>1&&n.sort(f||Bd),s.length>1&&s.sort(f||Bd)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function T_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Od,i.set(n,[o])):s>=r.length?(o=new Od,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function w_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new C,color:new Rt};break;case"SpotLight":e={position:new C,direction:new C,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new C,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new C,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new C,halfWidth:new C,halfHeight:new C};break}return i[t.id]=e,e}}}function A_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var R_=0;function C_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function P_(i){let t=new w_,e=A_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new C);let s=new C,r=new Ue,o=new Ue;function a(l){let h=0,u=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,S=0,y=0,_=0,T=0,M=0,w=0;l.sort(C_);for(let E=0,v=l.length;E<v;E++){let I=l[E],B=I.color,N=I.intensity,U=I.distance,R=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=B.r*N,u+=B.g*N,f+=B.b*N;else if(I.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(I.sh.coefficients[D],N);w++}else if(I.isDirectionalLight){let D=t.get(I);if(D.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let H=I.shadow,O=e.get(I);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,n.directionalShadow[d]=O,n.directionalShadowMap[d]=R,n.directionalShadowMatrix[d]=I.shadow.matrix,S++}n.directional[d]=D,d++}else if(I.isSpotLight){let D=t.get(I);D.position.setFromMatrixPosition(I.matrixWorld),D.color.copy(B).multiplyScalar(N),D.distance=U,D.coneCos=Math.cos(I.angle),D.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),D.decay=I.decay,n.spot[x]=D;let H=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,H.updateMatrices(I),I.castShadow&&M++),n.spotLightMatrix[x]=H.matrix,I.castShadow){let O=e.get(I);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,n.spotShadow[x]=O,n.spotShadowMap[x]=R,_++}x++}else if(I.isRectAreaLight){let D=t.get(I);D.color.copy(B).multiplyScalar(N),D.halfWidth.set(I.width*.5,0,0),D.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=D,m++}else if(I.isPointLight){let D=t.get(I);if(D.color.copy(I.color).multiplyScalar(I.intensity),D.distance=I.distance,D.decay=I.decay,I.castShadow){let H=I.shadow,O=e.get(I);O.shadowIntensity=H.intensity,O.shadowBias=H.bias,O.shadowNormalBias=H.normalBias,O.shadowRadius=H.radius,O.shadowMapSize=H.mapSize,O.shadowCameraNear=H.camera.near,O.shadowCameraFar=H.camera.far,n.pointShadow[g]=O,n.pointShadowMap[g]=R,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=D,g++}else if(I.isHemisphereLight){let D=t.get(I);D.skyColor.copy(I.color).multiplyScalar(N),D.groundColor.copy(I.groundColor).multiplyScalar(N),n.hemi[p]=D,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==S||A.numPointShadows!==y||A.numSpotShadows!==_||A.numSpotMaps!==T||A.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+T-M,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=w,A.directionalLength=d,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=S,A.numPointShadows=y,A.numSpotShadows=_,A.numSpotMaps=T,A.numLightProbes=w,n.version=R_++)}function c(l,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){let y=l[p];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:n}}function zd(i){let t=new P_(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function I_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new zd(i),t.set(s,[a])):r>=o.length?(a=new zd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var D_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function U_(i,t,e){let n=new Sr,s=new Ft,r=new Ft,o=new rn,a=new Ia({depthPacking:td}),c=new Da,l={},h=e.maxTextureSize,u={[Wi]:wn,[wn]:Wi,[Yn]:Yn},f=new qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:D_,fragmentShader:L_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Be;g.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ue(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wo;let p=this.type;this.render=function(M,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let E=i.getRenderTarget(),v=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),B=i.state;B.setBlending(qi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let N=p!==Li&&this.type===Li,U=p===Li&&this.type!==Li;for(let R=0,D=M.length;R<D;R++){let H=M[R],O=H.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let G=O.getFrameExtents();if(s.multiply(G),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,O.mapSize.y=r.y)),O.map===null||N===!0||U===!0){let $=this.type!==Li?{minFilter:Wn,magFilter:Wn}:{};O.map!==null&&O.map.dispose(),O.map=new Pi(s.x,s.y,$),O.map.texture.name=H.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let V=O.getViewportCount();for(let $=0;$<V;$++){let Q=O.getViewport($);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),B.viewport(o),O.updateMatrices(H,$),n=O.getFrustum(),_(w,A,O.camera,H,this.type)}O.isPointLightShadow!==!0&&this.type===Li&&S(O,A),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(E,v,I)};function S(M,w){let A=t.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Pi(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(w,null,A,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(w,null,A,d,x,null)}function y(M,w,A,E){let v=null,I=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(I!==void 0)v=I;else if(v=A.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let B=v.uuid,N=w.uuid,U=l[B];U===void 0&&(U={},l[B]=U);let R=U[N];R===void 0&&(R=v.clone(),U[N]=R,w.addEventListener("dispose",T)),v=R}if(v.visible=w.visible,v.wireframe=w.wireframe,E===Li?v.side=w.shadowSide!==null?w.shadowSide:w.side:v.side=w.shadowSide!==null?w.shadowSide:u[w.side],v.alphaMap=w.alphaMap,v.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,v.map=w.map,v.clipShadows=w.clipShadows,v.clippingPlanes=w.clippingPlanes,v.clipIntersection=w.clipIntersection,v.displacementMap=w.displacementMap,v.displacementScale=w.displacementScale,v.displacementBias=w.displacementBias,v.wireframeLinewidth=w.wireframeLinewidth,v.linewidth=w.linewidth,A.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let B=i.properties.get(v);B.light=A}return v}function _(M,w,A,E,v){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&v===Li)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let N=t.update(M),U=M.material;if(Array.isArray(U)){let R=N.groups;for(let D=0,H=R.length;D<H;D++){let O=R[D],G=U[O.materialIndex];if(G&&G.visible){let V=y(M,G,E,v);M.onBeforeShadow(i,M,w,A,N,V,O),i.renderBufferDirect(A,null,N,V,M,O),M.onAfterShadow(i,M,w,A,N,V,O)}}}else if(U.visible){let R=y(M,U,E,v);M.onBeforeShadow(i,M,w,A,N,R,null),i.renderBufferDirect(A,null,N,R,M,null),M.onAfterShadow(i,M,w,A,N,R,null)}}let B=M.children;for(let N=0,U=B.length;N<U;N++)_(B[N],w,A,E,v)}function T(M){M.target.removeEventListener("dispose",T);for(let A in l){let E=l[A],v=M.target.uuid;v in E&&(E[v].dispose(),delete E[v])}}}var F_={[Ga]:Wa,[Xa]:Za,[qa]:$a,[Rs]:Ya,[Wa]:Ga,[Za]:Xa,[$a]:qa,[Ya]:Rs};function N_(i,t){function e(){let k=!1,Mt=new rn,It=null,qt=new rn(0,0,0,0);return{setMask:function(At){It!==At&&!k&&(i.colorMask(At,At,At,At),It=At)},setLocked:function(At){k=At},setClear:function(At,ft,Xt,re,Le){Le===!0&&(At*=re,ft*=re,Xt*=re),Mt.set(At,ft,Xt,re),qt.equals(Mt)===!1&&(i.clearColor(At,ft,Xt,re),qt.copy(Mt))},reset:function(){k=!1,It=null,qt.set(-1,0,0,0)}}}function n(){let k=!1,Mt=!1,It=null,qt=null,At=null;return{setReversed:function(ft){if(Mt!==ft){let Xt=t.get("EXT_clip_control");ft?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT),Mt=ft;let re=At;At=null,this.setClear(re)}},getReversed:function(){return Mt},setTest:function(ft){ft?K(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(ft){It!==ft&&!k&&(i.depthMask(ft),It=ft)},setFunc:function(ft){if(Mt&&(ft=F_[ft]),qt!==ft){switch(ft){case Ga:i.depthFunc(i.NEVER);break;case Wa:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case qa:i.depthFunc(i.EQUAL);break;case Ya:i.depthFunc(i.GEQUAL);break;case Za:i.depthFunc(i.GREATER);break;case $a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}qt=ft}},setLocked:function(ft){k=ft},setClear:function(ft){At!==ft&&(Mt&&(ft=1-ft),i.clearDepth(ft),At=ft)},reset:function(){k=!1,It=null,qt=null,At=null,Mt=!1}}}function s(){let k=!1,Mt=null,It=null,qt=null,At=null,ft=null,Xt=null,re=null,Le=null;return{setTest:function(Pe){k||(Pe?K(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(Pe){Mt!==Pe&&!k&&(i.stencilMask(Pe),Mt=Pe)},setFunc:function(Pe,Vn,xn){(It!==Pe||qt!==Vn||At!==xn)&&(i.stencilFunc(Pe,Vn,xn),It=Pe,qt=Vn,At=xn)},setOp:function(Pe,Vn,xn){(ft!==Pe||Xt!==Vn||re!==xn)&&(i.stencilOp(Pe,Vn,xn),ft=Pe,Xt=Vn,re=xn)},setLocked:function(Pe){k=Pe},setClear:function(Pe){Le!==Pe&&(i.clearStencil(Pe),Le=Pe)},reset:function(){k=!1,Mt=null,It=null,qt=null,At=null,ft=null,Xt=null,re=null,Le=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,y=null,_=null,T=null,M=null,w=new Rt(0,0,0),A=0,E=!1,v=null,I=null,B=null,N=null,U=null,R=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,H=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(O)[1]),D=H>=1):O.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),D=H>=2);let G=null,V={},$=i.getParameter(i.SCISSOR_BOX),Q=i.getParameter(i.VIEWPORT),mt=new rn().fromArray($),yt=new rn().fromArray(Q);function rt(k,Mt,It,qt){let At=new Uint8Array(4),ft=i.createTexture();i.bindTexture(k,ft),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<It;Xt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(Mt,0,i.RGBA,1,1,qt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(Mt+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return ft}let Y={};Y[i.TEXTURE_2D]=rt(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(i.DEPTH_TEST),o.setFunc(Rs),ht(!1),st(Wl),K(i.CULL_FACE),lt(qi);function K(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function at(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function ot(k,Mt){return u[k]!==Mt?(i.bindFramebuffer(k,Mt),u[k]=Mt,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Mt),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Mt),!0):!1}function gt(k,Mt){let It=d,qt=!1;if(k){It=f.get(Mt),It===void 0&&(It=[],f.set(Mt,It));let At=k.textures;if(It.length!==At.length||It[0]!==i.COLOR_ATTACHMENT0){for(let ft=0,Xt=At.length;ft<Xt;ft++)It[ft]=i.COLOR_ATTACHMENT0+ft;It.length=At.length,qt=!0}}else It[0]!==i.BACK&&(It[0]=i.BACK,qt=!0);qt&&i.drawBuffers(It)}function Bt(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let $t={[as]:i.FUNC_ADD,[Au]:i.FUNC_SUBTRACT,[Ru]:i.FUNC_REVERSE_SUBTRACT};$t[Cu]=i.MIN,$t[Pu]=i.MAX;let F={[Iu]:i.ZERO,[Du]:i.ONE,[Lu]:i.SRC_COLOR,[_a]:i.SRC_ALPHA,[zu]:i.SRC_ALPHA_SATURATE,[Bu]:i.DST_COLOR,[Fu]:i.DST_ALPHA,[Uu]:i.ONE_MINUS_SRC_COLOR,[ya]:i.ONE_MINUS_SRC_ALPHA,[Ou]:i.ONE_MINUS_DST_COLOR,[Nu]:i.ONE_MINUS_DST_ALPHA,[Hu]:i.CONSTANT_COLOR,[Vu]:i.ONE_MINUS_CONSTANT_COLOR,[ku]:i.CONSTANT_ALPHA,[Gu]:i.ONE_MINUS_CONSTANT_ALPHA};function lt(k,Mt,It,qt,At,ft,Xt,re,Le,Pe){if(k===qi){x===!0&&(at(i.BLEND),x=!1);return}if(x===!1&&(K(i.BLEND),x=!0),k!==wu){if(k!==m||Pe!==E){if((p!==as||_!==as)&&(i.blendEquation(i.FUNC_ADD),p=as,_=as),Pe)switch(k){case As:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xl:i.blendFunc(i.ONE,i.ONE);break;case ql:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Yl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case As:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ql:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Yl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}S=null,y=null,T=null,M=null,w.set(0,0,0),A=0,m=k,E=Pe}return}At=At||Mt,ft=ft||It,Xt=Xt||qt,(Mt!==p||At!==_)&&(i.blendEquationSeparate($t[Mt],$t[At]),p=Mt,_=At),(It!==S||qt!==y||ft!==T||Xt!==M)&&(i.blendFuncSeparate(F[It],F[qt],F[ft],F[Xt]),S=It,y=qt,T=ft,M=Xt),(re.equals(w)===!1||Le!==A)&&(i.blendColor(re.r,re.g,re.b,Le),w.copy(re),A=Le),m=k,E=!1}function ct(k,Mt){k.side===Yn?at(i.CULL_FACE):K(i.CULL_FACE);let It=k.side===wn;Mt&&(It=!It),ht(It),k.blending===As&&k.transparent===!1?lt(qi):lt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let qt=k.stencilWrite;a.setTest(qt),qt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),xt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(k){v!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),v=k)}function st(k){k!==Su?(K(i.CULL_FACE),k!==I&&(k===Wl?i.cullFace(i.BACK):k===bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),I=k}function Ct(k){k!==B&&(D&&i.lineWidth(k),B=k)}function xt(k,Mt,It){k?(K(i.POLYGON_OFFSET_FILL),(N!==Mt||U!==It)&&(i.polygonOffset(Mt,It),N=Mt,U=It)):at(i.POLYGON_OFFSET_FILL)}function wt(k){k?K(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function Yt(k){k===void 0&&(k=i.TEXTURE0+R-1),G!==k&&(i.activeTexture(k),G=k)}function ie(k,Mt,It){It===void 0&&(G===null?It=i.TEXTURE0+R-1:It=G);let qt=V[It];qt===void 0&&(qt={type:void 0,texture:void 0},V[It]=qt),(qt.type!==k||qt.texture!==Mt)&&(G!==It&&(i.activeTexture(It),G=It),i.bindTexture(k,Mt||Y[k]),qt.type=k,qt.texture=Mt)}function L(){let k=V[G];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function b(){try{i.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{i.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function et(){try{i.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ut(){try{i.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function nt(){try{i.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{i.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Lt(){try{i.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function kt(){try{i.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{i.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Tt(k){mt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),mt.copy(k))}function oe(k){yt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),yt.copy(k))}function Zt(k,Mt){let It=l.get(Mt);It===void 0&&(It=new WeakMap,l.set(Mt,It));let qt=It.get(k);qt===void 0&&(qt=i.getUniformBlockIndex(Mt,k.name),It.set(k,qt))}function Vt(k,Mt){let qt=l.get(Mt).get(k);c.get(Mt)!==qt&&(i.uniformBlockBinding(Mt,qt,k.__bindingPointIndex),c.set(Mt,qt))}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,V={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,S=null,y=null,_=null,T=null,M=null,w=new Rt(0,0,0),A=0,E=!1,v=null,I=null,B=null,N=null,U=null,mt.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:K,disable:at,bindFramebuffer:ot,drawBuffers:gt,useProgram:Bt,setBlending:lt,setMaterial:ct,setFlipSided:ht,setCullFace:st,setLineWidth:Ct,setPolygonOffset:xt,setScissorTest:wt,activeTexture:Yt,bindTexture:ie,unbindTexture:L,compressedTexImage2D:b,compressedTexImage3D:q,texImage2D:kt,texImage3D:Et,updateUBOMapping:Zt,uniformBlockBinding:Vt,texStorage2D:dt,texStorage3D:Lt,texSubImage2D:et,texSubImage3D:ut,compressedTexSubImage2D:nt,compressedTexSubImage3D:Wt,scissor:Tt,viewport:oe,reset:me}}function B_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,b){return d?new OffscreenCanvas(L,b):to("canvas")}function x(L,b,q){let et=1,ut=ie(L);if((ut.width>q||ut.height>q)&&(et=q/Math.max(ut.width,ut.height)),et<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let nt=Math.floor(et*ut.width),Wt=Math.floor(et*ut.height);u===void 0&&(u=g(nt,Wt));let dt=b?g(nt,Wt):u;return dt.width=nt,dt.height=Wt,dt.getContext("2d").drawImage(L,0,0,nt,Wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+nt+"x"+Wt+")."),dt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),L;return L}function m(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(L,b,q,et,ut=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let nt=b;if(b===i.RED&&(q===i.FLOAT&&(nt=i.R32F),q===i.HALF_FLOAT&&(nt=i.R16F),q===i.UNSIGNED_BYTE&&(nt=i.R8)),b===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.R8UI),q===i.UNSIGNED_SHORT&&(nt=i.R16UI),q===i.UNSIGNED_INT&&(nt=i.R32UI),q===i.BYTE&&(nt=i.R8I),q===i.SHORT&&(nt=i.R16I),q===i.INT&&(nt=i.R32I)),b===i.RG&&(q===i.FLOAT&&(nt=i.RG32F),q===i.HALF_FLOAT&&(nt=i.RG16F),q===i.UNSIGNED_BYTE&&(nt=i.RG8)),b===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RG8UI),q===i.UNSIGNED_SHORT&&(nt=i.RG16UI),q===i.UNSIGNED_INT&&(nt=i.RG32UI),q===i.BYTE&&(nt=i.RG8I),q===i.SHORT&&(nt=i.RG16I),q===i.INT&&(nt=i.RG32I)),b===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),q===i.UNSIGNED_INT&&(nt=i.RGB32UI),q===i.BYTE&&(nt=i.RGB8I),q===i.SHORT&&(nt=i.RGB16I),q===i.INT&&(nt=i.RGB32I)),b===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),q===i.UNSIGNED_INT&&(nt=i.RGBA32UI),q===i.BYTE&&(nt=i.RGBA8I),q===i.SHORT&&(nt=i.RGBA16I),q===i.INT&&(nt=i.RGBA32I)),b===i.RGB&&(q===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),b===i.RGBA){let Wt=ut?Qr:Ve.getTransfer(et);q===i.FLOAT&&(nt=i.RGBA32F),q===i.HALF_FLOAT&&(nt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(nt=Wt===Ye?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function _(L,b){let q;return L?b===null||b===ps||b===Cr?q=i.DEPTH24_STENCIL8:b===Mi?q=i.DEPTH32F_STENCIL8:b===Ar&&(q=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ps||b===Cr?q=i.DEPTH_COMPONENT24:b===Mi?q=i.DEPTH_COMPONENT32F:b===Ar&&(q=i.DEPTH_COMPONENT16),q}function T(L,b){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Wn&&L.minFilter!==mn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function M(L){let b=L.target;b.removeEventListener("dispose",M),A(b),b.isVideoTexture&&h.delete(b)}function w(L){let b=L.target;b.removeEventListener("dispose",w),v(b)}function A(L){let b=n.get(L);if(b.__webglInit===void 0)return;let q=L.source,et=f.get(q);if(et){let ut=et[b.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&E(L),Object.keys(et).length===0&&f.delete(q)}n.remove(L)}function E(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let q=L.source,et=f.get(q);delete et[b.__cacheKey],o.memory.textures--}function v(L){let b=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let ut=0;ut<b.__webglFramebuffer[et].length;ut++)i.deleteFramebuffer(b.__webglFramebuffer[et][ut]);else i.deleteFramebuffer(b.__webglFramebuffer[et]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)i.deleteFramebuffer(b.__webglFramebuffer[et]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let et=0;et<b.__webglColorRenderbuffer.length;et++)b.__webglColorRenderbuffer[et]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let q=L.textures;for(let et=0,ut=q.length;et<ut;et++){let nt=n.get(q[et]);nt.__webglTexture&&(i.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(q[et])}n.remove(L)}let I=0;function B(){I=0}function N(){let L=I;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),I+=1,L}function U(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function R(L,b){let q=n.get(L);if(L.isVideoTexture&&wt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let et=L.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(q,L,b);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+b)}function D(L,b){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){Y(q,L,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+b)}function H(L,b){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){Y(q,L,b);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+b)}function O(L,b){let q=n.get(L);if(L.version>0&&q.__version!==L.version){K(q,L,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+b)}let G={[Ci]:i.REPEAT,[os]:i.CLAMP_TO_EDGE,[va]:i.MIRRORED_REPEAT},V={[Wn]:i.NEAREST,[Qu]:i.NEAREST_MIPMAP_NEAREST,[Ro]:i.NEAREST_MIPMAP_LINEAR,[mn]:i.LINEAR,[ja]:i.LINEAR_MIPMAP_NEAREST,[Dn]:i.LINEAR_MIPMAP_LINEAR},$={[nd]:i.NEVER,[cd]:i.ALWAYS,[id]:i.LESS,[sh]:i.LEQUAL,[sd]:i.EQUAL,[ad]:i.GEQUAL,[rd]:i.GREATER,[od]:i.NOTEQUAL};function Q(L,b){if(b.type===Mi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===mn||b.magFilter===ja||b.magFilter===Ro||b.magFilter===Dn||b.minFilter===mn||b.minFilter===ja||b.minFilter===Ro||b.minFilter===Dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,G[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,G[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,G[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,V[b.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,V[b.minFilter]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,$[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Wn||b.minFilter!==Ro&&b.minFilter!==Dn||b.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function mt(L,b){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",M));let et=b.source,ut=f.get(et);ut===void 0&&(ut={},f.set(et,ut));let nt=U(b);if(nt!==L.__cacheKey){ut[nt]===void 0&&(ut[nt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ut[nt].usedTimes++;let Wt=ut[L.__cacheKey];Wt!==void 0&&(ut[L.__cacheKey].usedTimes--,Wt.usedTimes===0&&E(b)),L.__cacheKey=nt,L.__webglTexture=ut[nt].texture}return q}function yt(L,b,q){return Math.floor(Math.floor(L/q)/b)}function rt(L,b,q,et){let nt=L.updateRanges;if(nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,q,et,b.data);else{nt.sort((Et,Tt)=>Et.start-Tt.start);let Wt=0;for(let Et=1;Et<nt.length;Et++){let Tt=nt[Wt],oe=nt[Et],Zt=Tt.start+Tt.count,Vt=yt(oe.start,b.width,4),me=yt(Tt.start,b.width,4);oe.start<=Zt+1&&Vt===me&&yt(oe.start+oe.count-1,b.width,4)===Vt?Tt.count=Math.max(Tt.count,oe.start+oe.count-Tt.start):(++Wt,nt[Wt]=oe)}nt.length=Wt+1;let dt=i.getParameter(i.UNPACK_ROW_LENGTH),Lt=i.getParameter(i.UNPACK_SKIP_PIXELS),kt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let Et=0,Tt=nt.length;Et<Tt;Et++){let oe=nt[Et],Zt=Math.floor(oe.start/4),Vt=Math.ceil(oe.count/4),me=Zt%b.width,k=Math.floor(Zt/b.width),Mt=Vt,It=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,me),i.pixelStorei(i.UNPACK_SKIP_ROWS,k),e.texSubImage2D(i.TEXTURE_2D,0,me,k,Mt,It,q,et,b.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,dt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),i.pixelStorei(i.UNPACK_SKIP_ROWS,kt)}}function Y(L,b,q){let et=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(et=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(et=i.TEXTURE_3D);let ut=mt(L,b),nt=b.source;e.bindTexture(et,L.__webglTexture,i.TEXTURE0+q);let Wt=n.get(nt);if(nt.version!==Wt.__version||ut===!0){e.activeTexture(i.TEXTURE0+q);let dt=Ve.getPrimaries(Ve.workingColorSpace),Lt=b.colorSpace===Ei?null:Ve.getPrimaries(b.colorSpace),kt=b.colorSpace===Ei||dt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,kt);let Et=x(b.image,!1,s.maxTextureSize);Et=Yt(b,Et);let Tt=r.convert(b.format,b.colorSpace),oe=r.convert(b.type),Zt=y(b.internalFormat,Tt,oe,b.colorSpace,b.isVideoTexture);Q(et,b);let Vt,me=b.mipmaps,k=b.isVideoTexture!==!0,Mt=Wt.__version===void 0||ut===!0,It=nt.dataReady,qt=T(b,Et);if(b.isDepthTexture)Zt=_(b.format===Pr,b.type),Mt&&(k?e.texStorage2D(i.TEXTURE_2D,1,Zt,Et.width,Et.height):e.texImage2D(i.TEXTURE_2D,0,Zt,Et.width,Et.height,0,Tt,oe,null));else if(b.isDataTexture)if(me.length>0){k&&Mt&&e.texStorage2D(i.TEXTURE_2D,qt,Zt,me[0].width,me[0].height);for(let At=0,ft=me.length;At<ft;At++)Vt=me[At],k?It&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,Vt.width,Vt.height,Tt,oe,Vt.data):e.texImage2D(i.TEXTURE_2D,At,Zt,Vt.width,Vt.height,0,Tt,oe,Vt.data);b.generateMipmaps=!1}else k?(Mt&&e.texStorage2D(i.TEXTURE_2D,qt,Zt,Et.width,Et.height),It&&rt(b,Et,Tt,oe)):e.texImage2D(i.TEXTURE_2D,0,Zt,Et.width,Et.height,0,Tt,oe,Et.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){k&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,Zt,me[0].width,me[0].height,Et.depth);for(let At=0,ft=me.length;At<ft;At++)if(Vt=me[At],b.format!==ui)if(Tt!==null)if(k){if(It)if(b.layerUpdates.size>0){let Xt=dh(Vt.width,Vt.height,b.format,b.type);for(let re of b.layerUpdates){let Le=Vt.data.subarray(re*Xt/Vt.data.BYTES_PER_ELEMENT,(re+1)*Xt/Vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,re,Vt.width,Vt.height,1,Tt,Le)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,Vt.width,Vt.height,Et.depth,Tt,Vt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,At,Zt,Vt.width,Vt.height,Et.depth,0,Vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?It&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,Vt.width,Vt.height,Et.depth,Tt,oe,Vt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,At,Zt,Vt.width,Vt.height,Et.depth,0,Tt,oe,Vt.data)}else{k&&Mt&&e.texStorage2D(i.TEXTURE_2D,qt,Zt,me[0].width,me[0].height);for(let At=0,ft=me.length;At<ft;At++)Vt=me[At],b.format!==ui?Tt!==null?k?It&&e.compressedTexSubImage2D(i.TEXTURE_2D,At,0,0,Vt.width,Vt.height,Tt,Vt.data):e.compressedTexImage2D(i.TEXTURE_2D,At,Zt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?It&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,Vt.width,Vt.height,Tt,oe,Vt.data):e.texImage2D(i.TEXTURE_2D,At,Zt,Vt.width,Vt.height,0,Tt,oe,Vt.data)}else if(b.isDataArrayTexture)if(k){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,qt,Zt,Et.width,Et.height,Et.depth),It)if(b.layerUpdates.size>0){let At=dh(Et.width,Et.height,b.format,b.type);for(let ft of b.layerUpdates){let Xt=Et.data.subarray(ft*At/Et.data.BYTES_PER_ELEMENT,(ft+1)*At/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ft,Et.width,Et.height,1,Tt,oe,Xt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,Tt,oe,Et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Zt,Et.width,Et.height,Et.depth,0,Tt,oe,Et.data);else if(b.isData3DTexture)k?(Mt&&e.texStorage3D(i.TEXTURE_3D,qt,Zt,Et.width,Et.height,Et.depth),It&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,Tt,oe,Et.data)):e.texImage3D(i.TEXTURE_3D,0,Zt,Et.width,Et.height,Et.depth,0,Tt,oe,Et.data);else if(b.isFramebufferTexture){if(Mt)if(k)e.texStorage2D(i.TEXTURE_2D,qt,Zt,Et.width,Et.height);else{let At=Et.width,ft=Et.height;for(let Xt=0;Xt<qt;Xt++)e.texImage2D(i.TEXTURE_2D,Xt,Zt,At,ft,0,Tt,oe,null),At>>=1,ft>>=1}}else if(me.length>0){if(k&&Mt){let At=ie(me[0]);e.texStorage2D(i.TEXTURE_2D,qt,Zt,At.width,At.height)}for(let At=0,ft=me.length;At<ft;At++)Vt=me[At],k?It&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,Tt,oe,Vt):e.texImage2D(i.TEXTURE_2D,At,Zt,Tt,oe,Vt);b.generateMipmaps=!1}else if(k){if(Mt){let At=ie(Et);e.texStorage2D(i.TEXTURE_2D,qt,Zt,At.width,At.height)}It&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,oe,Et)}else e.texImage2D(i.TEXTURE_2D,0,Zt,Tt,oe,Et);m(b)&&p(et),Wt.__version=nt.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function K(L,b,q){if(b.image.length!==6)return;let et=mt(L,b),ut=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+q);let nt=n.get(ut);if(ut.version!==nt.__version||et===!0){e.activeTexture(i.TEXTURE0+q);let Wt=Ve.getPrimaries(Ve.workingColorSpace),dt=b.colorSpace===Ei?null:Ve.getPrimaries(b.colorSpace),Lt=b.colorSpace===Ei||Wt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Lt);let kt=b.isCompressedTexture||b.image[0].isCompressedTexture,Et=b.image[0]&&b.image[0].isDataTexture,Tt=[];for(let ft=0;ft<6;ft++)!kt&&!Et?Tt[ft]=x(b.image[ft],!0,s.maxCubemapSize):Tt[ft]=Et?b.image[ft].image:b.image[ft],Tt[ft]=Yt(b,Tt[ft]);let oe=Tt[0],Zt=r.convert(b.format,b.colorSpace),Vt=r.convert(b.type),me=y(b.internalFormat,Zt,Vt,b.colorSpace),k=b.isVideoTexture!==!0,Mt=nt.__version===void 0||et===!0,It=ut.dataReady,qt=T(b,oe);Q(i.TEXTURE_CUBE_MAP,b);let At;if(kt){k&&Mt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,me,oe.width,oe.height);for(let ft=0;ft<6;ft++){At=Tt[ft].mipmaps;for(let Xt=0;Xt<At.length;Xt++){let re=At[Xt];b.format!==ui?Zt!==null?k?It&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Xt,0,0,re.width,re.height,Zt,re.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Xt,me,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Xt,0,0,re.width,re.height,Zt,Vt,re.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Xt,me,re.width,re.height,0,Zt,Vt,re.data)}}}else{if(At=b.mipmaps,k&&Mt){At.length>0&&qt++;let ft=ie(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,qt,me,ft.width,ft.height)}for(let ft=0;ft<6;ft++)if(Et){k?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Tt[ft].width,Tt[ft].height,Zt,Vt,Tt[ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,me,Tt[ft].width,Tt[ft].height,0,Zt,Vt,Tt[ft].data);for(let Xt=0;Xt<At.length;Xt++){let Le=At[Xt].image[ft].image;k?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Xt+1,0,0,Le.width,Le.height,Zt,Vt,Le.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Xt+1,me,Le.width,Le.height,0,Zt,Vt,Le.data)}}else{k?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,0,0,Zt,Vt,Tt[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0,me,Zt,Vt,Tt[ft]);for(let Xt=0;Xt<At.length;Xt++){let re=At[Xt];k?It&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Xt+1,0,0,Zt,Vt,re.image[ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,Xt+1,me,Zt,Vt,re.image[ft])}}}m(b)&&p(i.TEXTURE_CUBE_MAP),nt.__version=ut.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function at(L,b,q,et,ut,nt){let Wt=r.convert(q.format,q.colorSpace),dt=r.convert(q.type),Lt=y(q.internalFormat,Wt,dt,q.colorSpace),kt=n.get(b),Et=n.get(q);if(Et.__renderTarget=b,!kt.__hasExternalTextures){let Tt=Math.max(1,b.width>>nt),oe=Math.max(1,b.height>>nt);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,nt,Lt,Tt,oe,b.depth,0,Wt,dt,null):e.texImage2D(ut,nt,Lt,Tt,oe,0,Wt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),xt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,et,ut,Et.__webglTexture,0,Ct(b)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,et,ut,Et.__webglTexture,nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(L,b,q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let et=b.depthTexture,ut=et&&et.isDepthTexture?et.type:null,nt=_(b.stencilBuffer,ut),Wt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=Ct(b);xt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,nt,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,nt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,nt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Wt,i.RENDERBUFFER,L)}else{let et=b.textures;for(let ut=0;ut<et.length;ut++){let nt=et[ut],Wt=r.convert(nt.format,nt.colorSpace),dt=r.convert(nt.type),Lt=y(nt.internalFormat,Wt,dt,nt.colorSpace),kt=Ct(b);q&&xt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Lt,b.width,b.height):xt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,kt,Lt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Lt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let et=n.get(b.depthTexture);et.__renderTarget=b,(!et.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),R(b.depthTexture,0);let ut=et.__webglTexture,nt=Ct(b);if(b.depthTexture.format===xr)xt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(b.depthTexture.format===Pr)xt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function Bt(L){let b=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let et=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),et){let ut=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,et.removeEventListener("dispose",ut)};et.addEventListener("dispose",ut),b.__depthDisposeCallback=ut}b.__boundDepthTexture=et}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let et=L.texture.mipmaps;et&&et.length>0?gt(b.__webglFramebuffer[0],L):gt(b.__webglFramebuffer,L)}else if(q){b.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[et]),b.__webglDepthbuffer[et]===void 0)b.__webglDepthbuffer[et]=i.createRenderbuffer(),ot(b.__webglDepthbuffer[et],L,!1);else{let ut=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=b.__webglDepthbuffer[et];i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,nt)}}else{let et=L.texture.mipmaps;if(et&&et.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ot(b.__webglDepthbuffer,L,!1);else{let ut=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,nt)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(L,b,q){let et=n.get(L);b!==void 0&&at(et.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Bt(L)}function F(L){let b=L.texture,q=n.get(L),et=n.get(b);L.addEventListener("dispose",w);let ut=L.textures,nt=L.isWebGLCubeRenderTarget===!0,Wt=ut.length>1;if(Wt||(et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture()),et.__version=b.version,o.memory.textures++),nt){q.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0){q.__webglFramebuffer[dt]=[];for(let Lt=0;Lt<b.mipmaps.length;Lt++)q.__webglFramebuffer[dt][Lt]=i.createFramebuffer()}else q.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){q.__webglFramebuffer=[];for(let dt=0;dt<b.mipmaps.length;dt++)q.__webglFramebuffer[dt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Wt)for(let dt=0,Lt=ut.length;dt<Lt;dt++){let kt=n.get(ut[dt]);kt.__webglTexture===void 0&&(kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&xt(L)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let dt=0;dt<ut.length;dt++){let Lt=ut[dt];q.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[dt]);let kt=r.convert(Lt.format,Lt.colorSpace),Et=r.convert(Lt.type),Tt=y(Lt.internalFormat,kt,Et,Lt.colorSpace,L.isXRRenderTarget===!0),oe=Ct(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,oe,Tt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,q.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(nt){e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture),Q(i.TEXTURE_CUBE_MAP,b);for(let dt=0;dt<6;dt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Lt=0;Lt<b.mipmaps.length;Lt++)at(q.__webglFramebuffer[dt][Lt],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Lt);else at(q.__webglFramebuffer[dt],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Wt){for(let dt=0,Lt=ut.length;dt<Lt;dt++){let kt=ut[dt],Et=n.get(kt),Tt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Tt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,Et.__webglTexture),Q(Tt,kt),at(q.__webglFramebuffer,L,kt,i.COLOR_ATTACHMENT0+dt,Tt,0),m(kt)&&p(Tt)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(dt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,et.__webglTexture),Q(dt,b),b.mipmaps&&b.mipmaps.length>0)for(let Lt=0;Lt<b.mipmaps.length;Lt++)at(q.__webglFramebuffer[Lt],L,b,i.COLOR_ATTACHMENT0,dt,Lt);else at(q.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,dt,0);m(b)&&p(dt),e.unbindTexture()}L.depthBuffer&&Bt(L)}function lt(L){let b=L.textures;for(let q=0,et=b.length;q<et;q++){let ut=b[q];if(m(ut)){let nt=S(L),Wt=n.get(ut).__webglTexture;e.bindTexture(nt,Wt),p(nt),e.unbindTexture()}}}let ct=[],ht=[];function st(L){if(L.samples>0){if(xt(L)===!1){let b=L.textures,q=L.width,et=L.height,ut=i.COLOR_BUFFER_BIT,nt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Wt=n.get(L),dt=b.length>1;if(dt)for(let kt=0;kt<b.length;kt++)e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer);let Lt=L.texture.mipmaps;Lt&&Lt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let kt=0;kt<b.length;kt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Wt.__webglColorRenderbuffer[kt]);let Et=n.get(b[kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Et,0)}i.blitFramebuffer(0,0,q,et,0,0,q,et,ut,i.NEAREST),c===!0&&(ct.length=0,ht.length=0,ct.push(i.COLOR_ATTACHMENT0+kt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ct.push(nt),ht.push(nt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ht)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ct))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let kt=0;kt<b.length;kt++){e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.RENDERBUFFER,Wt.__webglColorRenderbuffer[kt]);let Et=n.get(b[kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+kt,i.TEXTURE_2D,Et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Wt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ct(L){return Math.min(s.maxSamples,L.samples)}function xt(L){let b=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function wt(L){let b=o.render.frame;h.get(L)!==b&&(h.set(L,b),L.update())}function Yt(L,b){let q=L.colorSpace,et=L.format,ut=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Cs&&q!==Ei&&(Ve.getTransfer(q)===Ye?(et!==ui||ut!==vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),b}function ie(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=B,this.setTexture2D=R,this.setTexture2DArray=D,this.setTexture3D=H,this.setTextureCube=O,this.rebindTextures=$t,this.setupRenderTarget=F,this.updateRenderTargetMipmap=lt,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=xt}function O_(i,t){function e(n,s=Ei){let r,o=Ve.getTransfer(s);if(n===vi)return i.UNSIGNED_BYTE;if(n===ec)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Jl)return i.BYTE;if(n===Kl)return i.SHORT;if(n===Ar)return i.UNSIGNED_SHORT;if(n===tc)return i.INT;if(n===ps)return i.UNSIGNED_INT;if(n===Mi)return i.FLOAT;if(n===Rr)return i.HALF_FLOAT;if(n===th)return i.ALPHA;if(n===eh)return i.RGB;if(n===ui)return i.RGBA;if(n===xr)return i.DEPTH_COMPONENT;if(n===Pr)return i.DEPTH_STENCIL;if(n===Ir)return i.RED;if(n===ic)return i.RED_INTEGER;if(n===nh)return i.RG;if(n===sc)return i.RG_INTEGER;if(n===rc)return i.RGBA_INTEGER;if(n===Co||n===Po||n===Io||n===Do)if(o===Ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oc||n===ac||n===cc||n===lc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===lc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hc||n===uc||n===dc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hc||n===uc)return o===Ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===dc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===fc||n===pc||n===mc||n===gc||n===xc||n===_c||n===yc||n===vc||n===Mc||n===Ec||n===Sc||n===bc||n===Tc||n===wc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===fc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===pc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===mc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===gc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===xc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_c)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===vc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Mc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ec)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Tc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return o===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ac||n===Rc||n===Cc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ac)return o===Ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Cc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pc||n===Ic||n===Dc||n===Lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Th=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new lo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qn({vertexShader:z_,fragmentShader:H_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ue(new Ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends Xi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,x=typeof XRWebGLBinding<"u",m=new Th,p={},S=e.getContextAttributes(),y=null,_=null,T=[],M=[],w=new Ft,A=null,E=new In;E.viewport=new rn;let v=new In;v.viewport=new rn;let I=[E,v],B=new ka,N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=T[Y];return K===void 0&&(K=new Er,T[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=T[Y];return K===void 0&&(K=new Er,T[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=T[Y];return K===void 0&&(K=new Er,T[Y]=K),K.getHandSpace()};function R(Y){let K=M.indexOf(Y.inputSource);if(K===-1)return;let at=T[K];at!==void 0&&(at.update(Y.inputSource,Y.frame,l||o),at.dispatchEvent({type:Y.type,data:Y.inputSource}))}function D(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",H);for(let Y=0;Y<T.length;Y++){let K=M[Y];K!==null&&(M[Y]=null,T[Y].disconnect(K))}N=null,U=null,m.reset();for(let Y in p)delete p[Y];t.setRenderTarget(y),d=null,f=null,u=null,s=null,_=null,rt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",D),s.addEventListener("inputsourceschange",H),S.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let at=null,ot=null,gt=null;S.depth&&(gt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=S.stencil?Pr:xr,ot=S.stencil?Cr:ps);let Bt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Pi(f.textureWidth,f.textureHeight,{format:ui,type:vi,depthTexture:new co(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let at={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Pi(d.framebufferWidth,d.framebufferHeight,{format:ui,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H(Y){for(let K=0;K<Y.removed.length;K++){let at=Y.removed[K],ot=M.indexOf(at);ot>=0&&(M[ot]=null,T[ot].disconnect(at))}for(let K=0;K<Y.added.length;K++){let at=Y.added[K],ot=M.indexOf(at);if(ot===-1){for(let Bt=0;Bt<T.length;Bt++)if(Bt>=M.length){M.push(at),ot=Bt;break}else if(M[Bt]===null){M[Bt]=at,ot=Bt;break}if(ot===-1)break}let gt=T[ot];gt&&gt.connect(at)}}let O=new C,G=new C;function V(Y,K,at){O.setFromMatrixPosition(K.matrixWorld),G.setFromMatrixPosition(at.matrixWorld);let ot=O.distanceTo(G),gt=K.projectionMatrix.elements,Bt=at.projectionMatrix.elements,$t=gt[14]/(gt[10]-1),F=gt[14]/(gt[10]+1),lt=(gt[9]+1)/gt[5],ct=(gt[9]-1)/gt[5],ht=(gt[8]-1)/gt[0],st=(Bt[8]+1)/Bt[0],Ct=$t*ht,xt=$t*st,wt=ot/(-ht+st),Yt=wt*-ht;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Yt),Y.translateZ(wt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),gt[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let ie=$t+wt,L=F+wt,b=Ct-Yt,q=xt+(ot-Yt),et=lt*F/L*ie,ut=ct*F/L*ie;Y.projectionMatrix.makePerspective(b,q,et,ut,ie,L),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function $(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let K=Y.near,at=Y.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(at=m.depthFar)),B.near=v.near=E.near=K,B.far=v.far=E.far=at,(N!==B.near||U!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),N=B.near,U=B.far),B.layers.mask=Y.layers.mask|6,E.layers.mask=B.layers.mask&3,v.layers.mask=B.layers.mask&5;let ot=Y.parent,gt=B.cameras;$(B,ot);for(let Bt=0;Bt<gt.length;Bt++)$(gt[Bt],ot);gt.length===2?V(B,E,v):B.projectionMatrix.copy(E.projectionMatrix),Q(Y,B,ot)};function Q(Y,K,at){at===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(at.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=_r*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(Y){return p[Y]};let mt=null;function yt(Y,K){if(h=K.getViewerPose(l||o),g=K,h!==null){let at=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let ot=!1;at.length!==B.cameras.length&&(B.cameras.length=0,ot=!0);for(let F=0;F<at.length;F++){let lt=at[F],ct=null;if(d!==null)ct=d.getViewport(lt);else{let st=u.getViewSubImage(f,lt);ct=st.viewport,F===0&&(t.setRenderTargetTextures(_,st.colorTexture,st.depthStencilTexture),t.setRenderTarget(_))}let ht=I[F];ht===void 0&&(ht=new In,ht.layers.enable(F),ht.viewport=new rn,I[F]=ht),ht.matrix.fromArray(lt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(lt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(ct.x,ct.y,ct.width,ct.height),F===0&&(B.matrix.copy(ht.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),ot===!0&&B.cameras.push(ht)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let F=u.getDepthInformation(at[0]);F&&F.isValid&&F.texture&&m.init(F,s.renderState)}if(gt&&gt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let F=0;F<at.length;F++){let lt=at[F].camera;if(lt){let ct=p[lt];ct||(ct=new lo,p[lt]=ct);let ht=u.getCameraImage(lt);ct.sourceTexture=ht}}}}for(let at=0;at<T.length;at++){let ot=M[at],gt=T[at];ot!==null&&gt!==void 0&&gt.update(ot,K,l||o)}mt&&mt(Y,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),g=null}let rt=new Hd;rt.setAnimationLoop(yt),this.setAnimationLoop=function(Y){mt=Y},this.dispose=function(){}}},Xs=new _i,V_=new Ue;function k_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,ch(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,S,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===wn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===wn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let S=t.get(p),y=S.envMap,_=S.envMapRotation;y&&(m.envMap.value=y,Xs.copy(_),Xs.x*=-1,Xs.y*=-1,Xs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Xs.y*=-1,Xs.z*=-1),m.envMapRotation.value.setFromMatrix4(V_.makeRotationFromEuler(Xs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,S,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,y){let _=y.program;n.uniformBlockBinding(S,_)}function l(S,y){let _=s[S.id];_===void 0&&(g(S),_=h(S),s[S.id]=_,S.addEventListener("dispose",m));let T=y.program;n.updateUBOMapping(S,T);let M=t.render.frame;r[S.id]!==M&&(f(S),r[S.id]=M)}function h(S){let y=u();S.__bindingPointIndex=y;let _=i.createBuffer(),T=S.__size,M=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,T,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let y=s[S.id],_=S.uniforms,T=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let M=0,w=_.length;M<w;M++){let A=Array.isArray(_[M])?_[M]:[_[M]];for(let E=0,v=A.length;E<v;E++){let I=A[E];if(d(I,M,E,T)===!0){let B=I.__offset,N=Array.isArray(I.value)?I.value:[I.value],U=0;for(let R=0;R<N.length;R++){let D=N[R],H=x(D);typeof D=="number"||typeof D=="boolean"?(I.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,B+U,I.__data)):D.isMatrix3?(I.__data[0]=D.elements[0],I.__data[1]=D.elements[1],I.__data[2]=D.elements[2],I.__data[3]=0,I.__data[4]=D.elements[3],I.__data[5]=D.elements[4],I.__data[6]=D.elements[5],I.__data[7]=0,I.__data[8]=D.elements[6],I.__data[9]=D.elements[7],I.__data[10]=D.elements[8],I.__data[11]=0):(D.toArray(I.__data,U),U+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,y,_,T){let M=S.value,w=y+"_"+_;if(T[w]===void 0)return typeof M=="number"||typeof M=="boolean"?T[w]=M:T[w]=M.clone(),!0;{let A=T[w];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return T[w]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function g(S){let y=S.uniforms,_=0,T=16;for(let w=0,A=y.length;w<A;w++){let E=Array.isArray(y[w])?y[w]:[y[w]];for(let v=0,I=E.length;v<I;v++){let B=E[v],N=Array.isArray(B.value)?B.value:[B.value];for(let U=0,R=N.length;U<R;U++){let D=N[U],H=x(D),O=_%T,G=O%H.boundary,V=O+G;_+=G,V!==0&&T-V<H.storage&&(_+=T-V),B.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=H.storage}}}let M=_%T;return M>0&&(_+=T-M),S.__size=_,S.__cache={},this}function x(S){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function m(S){let y=S.target;y.removeEventListener("dispose",m);let _=o.indexOf(y.__bindingPointIndex);o.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Oc=class{constructor(t={}){let{canvas:e=ld(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let _=this,T=!1;this._outputColorSpace=en;let M=0,w=0,A=null,E=-1,v=null,I=new rn,B=new rn,N=null,U=new Rt(0),R=0,D=e.width,H=e.height,O=1,G=null,V=null,$=new rn(0,0,D,H),Q=new rn(0,0,D,H),mt=!1,yt=new Sr,rt=!1,Y=!1,K=new Ue,at=new C,ot=new rn,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function $t(){return A===null?O:1}let F=n;function lt(P,X){return e.getContext(P,X)}try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",At,!1),F===null){let X="webgl2";if(F=lt(X,P),F===null)throw lt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let ct,ht,st,Ct,xt,wt,Yt,ie,L,b,q,et,ut,nt,Wt,dt,Lt,kt,Et,Tt,oe,Zt,Vt,me;function k(){ct=new ax(F),ct.init(),Zt=new O_(F,ct),ht=new tx(F,ct,t,Zt),st=new N_(F,ct),ht.reversedDepthBuffer&&f&&st.buffers.depth.setReversed(!0),Ct=new hx(F),xt=new S_,wt=new B_(F,ct,st,xt,ht,Zt,Ct),Yt=new nx(_),ie=new ox(_),L=new gm(F),Vt=new Qg(F,L),b=new cx(F,L,Ct,Vt),q=new dx(F,b,L,Ct),Et=new ux(F,ht,wt),dt=new ex(xt),et=new E_(_,Yt,ie,ct,ht,Vt,dt),ut=new k_(_,xt),nt=new T_,Wt=new I_(ct),kt=new Kg(_,Yt,ie,st,q,d,c),Lt=new U_(_,q,ht),me=new G_(F,Ct,ht,st),Tt=new jg(F,ct,Ct),oe=new lx(F,ct,Ct),Ct.programs=et.programs,_.capabilities=ht,_.extensions=ct,_.properties=xt,_.renderLists=nt,_.shadowMap=Lt,_.state=st,_.info=Ct}k();let Mt=new wh(_,F);this.xr=Mt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let P=ct.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ct.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(P){P!==void 0&&(O=P,this.setSize(D,H,!1))},this.getSize=function(P){return P.set(D,H)},this.setSize=function(P,X,j=!0){if(Mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=P,H=X,e.width=Math.floor(P*O),e.height=Math.floor(X*O),j===!0&&(e.style.width=P+"px",e.style.height=X+"px"),this.setViewport(0,0,P,X)},this.getDrawingBufferSize=function(P){return P.set(D*O,H*O).floor()},this.setDrawingBufferSize=function(P,X,j){D=P,H=X,O=j,e.width=Math.floor(P*j),e.height=Math.floor(X*j),this.setViewport(0,0,P,X)},this.getCurrentViewport=function(P){return P.copy(I)},this.getViewport=function(P){return P.copy($)},this.setViewport=function(P,X,j,J){P.isVector4?$.set(P.x,P.y,P.z,P.w):$.set(P,X,j,J),st.viewport(I.copy($).multiplyScalar(O).round())},this.getScissor=function(P){return P.copy(Q)},this.setScissor=function(P,X,j,J){P.isVector4?Q.set(P.x,P.y,P.z,P.w):Q.set(P,X,j,J),st.scissor(B.copy(Q).multiplyScalar(O).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(P){st.setScissorTest(mt=P)},this.setOpaqueSort=function(P){G=P},this.setTransparentSort=function(P){V=P},this.getClearColor=function(P){return P.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(P=!0,X=!0,j=!0){let J=0;if(P){let Z=!1;if(A!==null){let St=A.texture.format;Z=St===rc||St===sc||St===ic}if(Z){let St=A.texture.type,Ut=St===vi||St===ps||St===Ar||St===Cr||St===ec||St===nc,Ot=kt.getClearColor(),Gt=kt.getClearAlpha(),ee=Ot.r,Qt=Ot.g,Nt=Ot.b;Ut?(g[0]=ee,g[1]=Qt,g[2]=Nt,g[3]=Gt,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=ee,x[1]=Qt,x[2]=Nt,x[3]=Gt,F.clearBufferiv(F.COLOR,0,x))}else J|=F.COLOR_BUFFER_BIT}X&&(J|=F.DEPTH_BUFFER_BIT),j&&(J|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",At,!1),kt.dispose(),nt.dispose(),Wt.dispose(),xt.dispose(),Yt.dispose(),ie.dispose(),q.dispose(),Vt.dispose(),me.dispose(),et.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",xn),Mt.removeEventListener("sessionend",gs),Zn.stop()};function It(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function qt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let P=Ct.autoReset,X=Lt.enabled,j=Lt.autoUpdate,J=Lt.needsUpdate,Z=Lt.type;k(),Ct.autoReset=P,Lt.enabled=X,Lt.autoUpdate=j,Lt.needsUpdate=J,Lt.type=Z}function At(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ft(P){let X=P.target;X.removeEventListener("dispose",ft),Xt(X)}function Xt(P){re(P),xt.remove(P)}function re(P){let X=xt.get(P).programs;X!==void 0&&(X.forEach(function(j){et.releaseProgram(j)}),P.isShaderMaterial&&et.releaseShaderCache(P))}this.renderBufferDirect=function(P,X,j,J,Z,St){X===null&&(X=gt);let Ut=Z.isMesh&&Z.matrixWorld.determinant()<0,Ot=xs(P,X,j,J,Z);st.setMaterial(J,Ut);let Gt=j.index,ee=1;if(J.wireframe===!0){if(Gt=b.getWireframeAttribute(j),Gt===void 0)return;ee=2}let Qt=j.drawRange,Nt=j.attributes.position,de=Qt.start*ee,Me=(Qt.start+Qt.count)*ee;St!==null&&(de=Math.max(de,St.start*ee),Me=Math.min(Me,(St.start+St.count)*ee)),Gt!==null?(de=Math.max(de,0),Me=Math.min(Me,Gt.count)):Nt!=null&&(de=Math.max(de,0),Me=Math.min(Me,Nt.count));let Ee=Me-de;if(Ee<0||Ee===1/0)return;Vt.setup(Z,J,Ot,j,Gt);let fe,Ce=Tt;if(Gt!==null&&(fe=L.get(Gt),Ce=oe,Ce.setIndex(fe)),Z.isMesh)J.wireframe===!0?(st.setLineWidth(J.wireframeLinewidth*$t()),Ce.setMode(F.LINES)):Ce.setMode(F.TRIANGLES);else if(Z.isLine){let Jt=J.linewidth;Jt===void 0&&(Jt=1),st.setLineWidth(Jt*$t()),Z.isLineSegments?Ce.setMode(F.LINES):Z.isLineLoop?Ce.setMode(F.LINE_LOOP):Ce.setMode(F.LINE_STRIP)}else Z.isPoints?Ce.setMode(F.POINTS):Z.isSprite&&Ce.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)yr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ce.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(ct.get("WEBGL_multi_draw"))Ce.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let Jt=Z._multiDrawStarts,Te=Z._multiDrawCounts,le=Z._multiDrawCount,Je=Gt?L.get(Gt).bytesPerElement:1,An=xt.get(J).currentProgram.getUniforms();for(let fn=0;fn<le;fn++)An.setValue(F,"_gl_DrawID",fn),Ce.render(Jt[fn]/Je,Te[fn])}else if(Z.isInstancedMesh)Ce.renderInstances(de,Ee,Z.count);else if(j.isInstancedBufferGeometry){let Jt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Te=Math.min(j.instanceCount,Jt);Ce.renderInstances(de,Ee,Te)}else Ce.render(de,Ee)};function Le(P,X,j){P.transparent===!0&&P.side===Yn&&P.forceSinglePass===!1?(P.side=wn,P.needsUpdate=!0,Ti(P,X,j),P.side=Wi,P.needsUpdate=!0,Ti(P,X,j),P.side=Yn):Ti(P,X,j)}this.compile=function(P,X,j=null){j===null&&(j=P),p=Wt.get(j),p.init(X),y.push(p),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(X.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),P!==j&&P.traverseVisible(function(Z){Z.isLight&&Z.layers.test(X.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();let J=new Set;return P.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let St=Z.material;if(St)if(Array.isArray(St))for(let Ut=0;Ut<St.length;Ut++){let Ot=St[Ut];Le(Ot,j,Z),J.add(Ot)}else Le(St,j,Z),J.add(St)}),p=y.pop(),J},this.compileAsync=function(P,X,j=null){let J=this.compile(P,X,j);return new Promise(Z=>{function St(){if(J.forEach(function(Ut){xt.get(Ut).currentProgram.isReady()&&J.delete(Ut)}),J.size===0){Z(P);return}setTimeout(St,10)}ct.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let Pe=null;function Vn(P){Pe&&Pe(P)}function xn(){Zn.stop()}function gs(){Zn.start()}let Zn=new Hd;Zn.setAnimationLoop(Vn),typeof self<"u"&&Zn.setContext(self),this.setAnimationLoop=function(P){Pe=P,Mt.setAnimationLoop(P),P===null?Zn.stop():Zn.start()},Mt.addEventListener("sessionstart",xn),Mt.addEventListener("sessionend",gs),this.render=function(P,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(X),X=Mt.getCamera()),P.isScene===!0&&P.onBeforeRender(_,P,X,A),p=Wt.get(P,y.length),p.init(X),y.push(p),K.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),yt.setFromProjectionMatrix(K,xi,X.reversedDepth),Y=this.localClippingEnabled,rt=dt.init(this.clippingPlanes,Y),m=nt.get(P,S.length),m.init(),S.push(m),Mt.enabled===!0&&Mt.isPresenting===!0){let St=_.xr.getDepthSensingMesh();St!==null&&bi(St,X,-1/0,_.sortObjects)}bi(P,X,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(G,V),Bt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Bt&&kt.addToRenderList(m,P),this.info.render.frame++,rt===!0&&dt.beginShadows();let j=p.state.shadowsArray;Lt.render(j,P,X),rt===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();let J=m.opaque,Z=m.transmissive;if(p.setupLights(),X.isArrayCamera){let St=X.cameras;if(Z.length>0)for(let Ut=0,Ot=St.length;Ut<Ot;Ut++){let Gt=St[Ut];$n(J,Z,P,Gt)}Bt&&kt.render(P);for(let Ut=0,Ot=St.length;Ut<Ot;Ut++){let Gt=St[Ut];ni(m,P,Gt,Gt.viewport)}}else Z.length>0&&$n(J,Z,P,X),Bt&&kt.render(P),ni(m,P,X);A!==null&&w===0&&(wt.updateMultisampleRenderTarget(A),wt.updateRenderTargetMipmap(A)),P.isScene===!0&&P.onAfterRender(_,P,X),Vt.resetDefaultState(),E=-1,v=null,y.pop(),y.length>0?(p=y[y.length-1],rt===!0&&dt.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function bi(P,X,j,J){if(P.visible===!1)return;if(P.layers.test(X.layers)){if(P.isGroup)j=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(X);else if(P.isLight)p.pushLight(P),P.castShadow&&p.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||yt.intersectsSprite(P)){J&&ot.setFromMatrixPosition(P.matrixWorld).applyMatrix4(K);let Ut=q.update(P),Ot=P.material;Ot.visible&&m.push(P,Ut,Ot,j,ot.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||yt.intersectsObject(P))){let Ut=q.update(P),Ot=P.material;if(J&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ot.copy(P.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),ot.copy(Ut.boundingSphere.center)),ot.applyMatrix4(P.matrixWorld).applyMatrix4(K)),Array.isArray(Ot)){let Gt=Ut.groups;for(let ee=0,Qt=Gt.length;ee<Qt;ee++){let Nt=Gt[ee],de=Ot[Nt.materialIndex];de&&de.visible&&m.push(P,Ut,de,j,ot.z,Nt)}}else Ot.visible&&m.push(P,Ut,Ot,j,ot.z,null)}}let St=P.children;for(let Ut=0,Ot=St.length;Ut<Ot;Ut++)bi(St[Ut],X,j,J)}function ni(P,X,j,J){let Z=P.opaque,St=P.transmissive,Ut=P.transparent;p.setupLightsView(j),rt===!0&&dt.setGlobalState(_.clippingPlanes,j),J&&st.viewport(I.copy(J)),Z.length>0&&En(Z,X,j),St.length>0&&En(St,X,j),Ut.length>0&&En(Ut,X,j),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function $n(P,X,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Pi(1,1,{generateMipmaps:!0,type:ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float")?Rr:vi,minFilter:Dn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ve.workingColorSpace}));let St=p.state.transmissionRenderTarget[J.id],Ut=J.viewport||I;St.setSize(Ut.z*_.transmissionResolutionScale,Ut.w*_.transmissionResolutionScale);let Ot=_.getRenderTarget(),Gt=_.getActiveCubeFace(),ee=_.getActiveMipmapLevel();_.setRenderTarget(St),_.getClearColor(U),R=_.getClearAlpha(),R<1&&_.setClearColor(16777215,.5),_.clear(),Bt&&kt.render(j);let Qt=_.toneMapping;_.toneMapping=Yi;let Nt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),rt===!0&&dt.setGlobalState(_.clippingPlanes,J),En(P,j,J),wt.updateMultisampleRenderTarget(St),wt.updateRenderTargetMipmap(St),ct.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let Me=0,Ee=X.length;Me<Ee;Me++){let fe=X[Me],Ce=fe.object,Jt=fe.geometry,Te=fe.material,le=fe.group;if(Te.side===Yn&&Ce.layers.test(J.layers)){let Je=Te.side;Te.side=wn,Te.needsUpdate=!0,js(Ce,j,J,Jt,Te,le),Te.side=Je,Te.needsUpdate=!0,de=!0}}de===!0&&(wt.updateMultisampleRenderTarget(St),wt.updateRenderTargetMipmap(St))}_.setRenderTarget(Ot,Gt,ee),_.setClearColor(U,R),Nt!==void 0&&(J.viewport=Nt),_.toneMapping=Qt}function En(P,X,j){let J=X.isScene===!0?X.overrideMaterial:null;for(let Z=0,St=P.length;Z<St;Z++){let Ut=P[Z],Ot=Ut.object,Gt=Ut.geometry,ee=Ut.group,Qt=Ut.material;Qt.allowOverride===!0&&J!==null&&(Qt=J),Ot.layers.test(j.layers)&&js(Ot,X,j,Gt,Qt,ee)}}function js(P,X,j,J,Z,St){P.onBeforeRender(_,X,j,J,Z,St),P.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Z.onBeforeRender(_,X,j,J,P,St),Z.transparent===!0&&Z.side===Yn&&Z.forceSinglePass===!1?(Z.side=wn,Z.needsUpdate=!0,_.renderBufferDirect(j,X,J,Z,P,St),Z.side=Wi,Z.needsUpdate=!0,_.renderBufferDirect(j,X,J,Z,P,St),Z.side=Yn):_.renderBufferDirect(j,X,J,Z,P,St),P.onAfterRender(_,X,j,J,Z,St)}function Ti(P,X,j){X.isScene!==!0&&(X=gt);let J=xt.get(P),Z=p.state.lights,St=p.state.shadowsArray,Ut=Z.state.version,Ot=et.getParameters(P,Z.state,St,X,j),Gt=et.getProgramCacheKey(Ot),ee=J.programs;J.environment=P.isMeshStandardMaterial?X.environment:null,J.fog=X.fog,J.envMap=(P.isMeshStandardMaterial?ie:Yt).get(P.envMap||J.environment),J.envMapRotation=J.environment!==null&&P.envMap===null?X.environmentRotation:P.envMapRotation,ee===void 0&&(P.addEventListener("dispose",ft),ee=new Map,J.programs=ee);let Qt=ee.get(Gt);if(Qt!==void 0){if(J.currentProgram===Qt&&J.lightsStateVersion===Ut)return Ni(P,Ot),Qt}else Ot.uniforms=et.getUniforms(P),P.onBeforeCompile(Ot,_),Qt=et.acquireProgram(Ot,Gt),ee.set(Gt,Qt),J.uniforms=Ot.uniforms;let Nt=J.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Nt.clippingPlanes=dt.uniform),Ni(P,Ot),J.needsLights=_s(P),J.lightsStateVersion=Ut,J.needsLights&&(Nt.ambientLightColor.value=Z.state.ambient,Nt.lightProbe.value=Z.state.probe,Nt.directionalLights.value=Z.state.directional,Nt.directionalLightShadows.value=Z.state.directionalShadow,Nt.spotLights.value=Z.state.spot,Nt.spotLightShadows.value=Z.state.spotShadow,Nt.rectAreaLights.value=Z.state.rectArea,Nt.ltc_1.value=Z.state.rectAreaLTC1,Nt.ltc_2.value=Z.state.rectAreaLTC2,Nt.pointLights.value=Z.state.point,Nt.pointLightShadows.value=Z.state.pointShadow,Nt.hemisphereLights.value=Z.state.hemi,Nt.directionalShadowMap.value=Z.state.directionalShadowMap,Nt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Nt.spotShadowMap.value=Z.state.spotShadowMap,Nt.spotLightMatrix.value=Z.state.spotLightMatrix,Nt.spotLightMap.value=Z.state.spotLightMap,Nt.pointShadowMap.value=Z.state.pointShadowMap,Nt.pointShadowMatrix.value=Z.state.pointShadowMatrix),J.currentProgram=Qt,J.uniformsList=null,Qt}function fi(P){if(P.uniformsList===null){let X=P.currentProgram.getUniforms();P.uniformsList=Ur.seqWithValue(X.seq,P.uniforms)}return P.uniformsList}function Ni(P,X){let j=xt.get(P);j.outputColorSpace=X.outputColorSpace,j.batching=X.batching,j.batchingColor=X.batchingColor,j.instancing=X.instancing,j.instancingColor=X.instancingColor,j.instancingMorph=X.instancingMorph,j.skinning=X.skinning,j.morphTargets=X.morphTargets,j.morphNormals=X.morphNormals,j.morphColors=X.morphColors,j.morphTargetsCount=X.morphTargetsCount,j.numClippingPlanes=X.numClippingPlanes,j.numIntersection=X.numClipIntersection,j.vertexAlphas=X.vertexAlphas,j.vertexTangents=X.vertexTangents,j.toneMapping=X.toneMapping}function xs(P,X,j,J,Z){X.isScene!==!0&&(X=gt),wt.resetTextureUnits();let St=X.fog,Ut=J.isMeshStandardMaterial?X.environment:null,Ot=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Cs,Gt=(J.isMeshStandardMaterial?ie:Yt).get(J.envMap||Ut),ee=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Qt=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Nt=!!j.morphAttributes.position,de=!!j.morphAttributes.normal,Me=!!j.morphAttributes.color,Ee=Yi;J.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ee=_.toneMapping);let fe=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Ce=fe!==void 0?fe.length:0,Jt=xt.get(J),Te=p.state.lights;if(rt===!0&&(Y===!0||P!==v)){let $e=P===v&&J.id===E;dt.setState(J,P,$e)}let le=!1;J.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==Te.state.version||Jt.outputColorSpace!==Ot||Z.isBatchedMesh&&Jt.batching===!1||!Z.isBatchedMesh&&Jt.batching===!0||Z.isBatchedMesh&&Jt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Jt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Jt.instancing===!1||!Z.isInstancedMesh&&Jt.instancing===!0||Z.isSkinnedMesh&&Jt.skinning===!1||!Z.isSkinnedMesh&&Jt.skinning===!0||Z.isInstancedMesh&&Jt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Jt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Jt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Jt.instancingMorph===!1&&Z.morphTexture!==null||Jt.envMap!==Gt||J.fog===!0&&Jt.fog!==St||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==dt.numPlanes||Jt.numIntersection!==dt.numIntersection)||Jt.vertexAlphas!==ee||Jt.vertexTangents!==Qt||Jt.morphTargets!==Nt||Jt.morphNormals!==de||Jt.morphColors!==Me||Jt.toneMapping!==Ee||Jt.morphTargetsCount!==Ce)&&(le=!0):(le=!0,Jt.__version=J.version);let Je=Jt.currentProgram;le===!0&&(Je=Ti(J,X,Z));let An=!1,fn=!1,kn=!1,Fe=Je.getUniforms(),an=Jt.uniforms;if(st.useProgram(Je.program)&&(An=!0,fn=!0,kn=!0),J.id!==E&&(E=J.id,fn=!0),An||v!==P){st.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Fe.setValue(F,"projectionMatrix",P.projectionMatrix),Fe.setValue(F,"viewMatrix",P.matrixWorldInverse);let Qe=Fe.map.cameraPosition;Qe!==void 0&&Qe.setValue(F,at.setFromMatrixPosition(P.matrixWorld)),ht.logarithmicDepthBuffer&&Fe.setValue(F,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Fe.setValue(F,"isOrthographic",P.isOrthographicCamera===!0),v!==P&&(v=P,fn=!0,kn=!0)}if(Z.isSkinnedMesh){Fe.setOptional(F,Z,"bindMatrix"),Fe.setOptional(F,Z,"bindMatrixInverse");let $e=Z.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Fe.setValue(F,"boneTexture",$e.boneTexture,wt))}Z.isBatchedMesh&&(Fe.setOptional(F,Z,"batchingTexture"),Fe.setValue(F,"batchingTexture",Z._matricesTexture,wt),Fe.setOptional(F,Z,"batchingIdTexture"),Fe.setValue(F,"batchingIdTexture",Z._indirectTexture,wt),Fe.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Fe.setValue(F,"batchingColorTexture",Z._colorsTexture,wt));let tn=j.morphAttributes;if((tn.position!==void 0||tn.normal!==void 0||tn.color!==void 0)&&Et.update(Z,j,Je),(fn||Jt.receiveShadow!==Z.receiveShadow)&&(Jt.receiveShadow=Z.receiveShadow,Fe.setValue(F,"receiveShadow",Z.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(an.envMap.value=Gt,an.flipEnvMap.value=Gt.isCubeTexture&&Gt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&X.environment!==null&&(an.envMapIntensity.value=X.environmentIntensity),fn&&(Fe.setValue(F,"toneMappingExposure",_.toneMappingExposure),Jt.needsLights&&pe(an,kn),St&&J.fog===!0&&ut.refreshFogUniforms(an,St),ut.refreshMaterialUniforms(an,J,O,H,p.state.transmissionRenderTarget[P.id]),Ur.upload(F,fi(Jt),an,wt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ur.upload(F,fi(Jt),an,wt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Fe.setValue(F,"center",Z.center),Fe.setValue(F,"modelViewMatrix",Z.modelViewMatrix),Fe.setValue(F,"normalMatrix",Z.normalMatrix),Fe.setValue(F,"modelMatrix",Z.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let $e=J.uniformsGroups;for(let Qe=0,Gn=$e.length;Qe<Gn;Qe++){let Un=$e[Qe];me.update(Un,Je),me.bind(Un,Je)}}return Je}function pe(P,X){P.ambientLightColor.needsUpdate=X,P.lightProbe.needsUpdate=X,P.directionalLights.needsUpdate=X,P.directionalLightShadows.needsUpdate=X,P.pointLights.needsUpdate=X,P.pointLightShadows.needsUpdate=X,P.spotLights.needsUpdate=X,P.spotLightShadows.needsUpdate=X,P.rectAreaLights.needsUpdate=X,P.hemisphereLights.needsUpdate=X}function _s(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(P,X,j){let J=xt.get(P);J.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),xt.get(P.texture).__webglTexture=X,xt.get(P.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:j,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,X){let j=xt.get(P);j.__webglFramebuffer=X,j.__useDefaultFramebuffer=X===void 0};let tr=F.createFramebuffer();this.setRenderTarget=function(P,X=0,j=0){A=P,M=X,w=j;let J=!0,Z=null,St=!1,Ut=!1;if(P){let Gt=xt.get(P);if(Gt.__useDefaultFramebuffer!==void 0)st.bindFramebuffer(F.FRAMEBUFFER,null),J=!1;else if(Gt.__webglFramebuffer===void 0)wt.setupRenderTarget(P);else if(Gt.__hasExternalTextures)wt.rebindTextures(P,xt.get(P.texture).__webglTexture,xt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Nt=P.depthTexture;if(Gt.__boundDepthTexture!==Nt){if(Nt!==null&&xt.has(Nt)&&(P.width!==Nt.image.width||P.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");wt.setupDepthRenderbuffer(P)}}let ee=P.texture;(ee.isData3DTexture||ee.isDataArrayTexture||ee.isCompressedArrayTexture)&&(Ut=!0);let Qt=xt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Qt[X])?Z=Qt[X][j]:Z=Qt[X],St=!0):P.samples>0&&wt.useMultisampledRTT(P)===!1?Z=xt.get(P).__webglMultisampledFramebuffer:Array.isArray(Qt)?Z=Qt[j]:Z=Qt,I.copy(P.viewport),B.copy(P.scissor),N=P.scissorTest}else I.copy($).multiplyScalar(O).floor(),B.copy(Q).multiplyScalar(O).floor(),N=mt;if(j!==0&&(Z=tr),st.bindFramebuffer(F.FRAMEBUFFER,Z)&&J&&st.drawBuffers(P,Z),st.viewport(I),st.scissor(B),st.setScissorTest(N),St){let Gt=xt.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+X,Gt.__webglTexture,j)}else if(Ut){let Gt=X;for(let ee=0;ee<P.textures.length;ee++){let Qt=xt.get(P.textures[ee]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+ee,Qt.__webglTexture,j,Gt)}}else if(P!==null&&j!==0){let Gt=xt.get(P.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Gt.__webglTexture,j)}E=-1},this.readRenderTargetPixels=function(P,X,j,J,Z,St,Ut,Ot=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Gt=xt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ut!==void 0&&(Gt=Gt[Ut]),Gt){st.bindFramebuffer(F.FRAMEBUFFER,Gt);try{let ee=P.textures[Ot],Qt=ee.format,Nt=ee.type;if(!ht.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=P.width-J&&j>=0&&j<=P.height-Z&&(P.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ot),F.readPixels(X,j,J,Z,Zt.convert(Qt),Zt.convert(Nt),St))}finally{let ee=A!==null?xt.get(A).__webglFramebuffer:null;st.bindFramebuffer(F.FRAMEBUFFER,ee)}}},this.readRenderTargetPixelsAsync=async function(P,X,j,J,Z,St,Ut,Ot=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Gt=xt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ut!==void 0&&(Gt=Gt[Ut]),Gt)if(X>=0&&X<=P.width-J&&j>=0&&j<=P.height-Z){st.bindFramebuffer(F.FRAMEBUFFER,Gt);let ee=P.textures[Ot],Qt=ee.format,Nt=ee.type;if(!ht.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let de=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,de),F.bufferData(F.PIXEL_PACK_BUFFER,St.byteLength,F.STREAM_READ),P.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ot),F.readPixels(X,j,J,Z,Zt.convert(Qt),Zt.convert(Nt),0);let Me=A!==null?xt.get(A).__webglFramebuffer:null;st.bindFramebuffer(F.FRAMEBUFFER,Me);let Ee=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await hd(F,Ee,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,de),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,St),F.deleteBuffer(de),F.deleteSync(Ee),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,X=null,j=0){let J=Math.pow(2,-j),Z=Math.floor(P.image.width*J),St=Math.floor(P.image.height*J),Ut=X!==null?X.x:0,Ot=X!==null?X.y:0;wt.setTexture2D(P,0),F.copyTexSubImage2D(F.TEXTURE_2D,j,0,0,Ut,Ot,Z,St),st.unbindTexture()};let ii=F.createFramebuffer(),si=F.createFramebuffer();this.copyTextureToTexture=function(P,X,j=null,J=null,Z=0,St=null){St===null&&(Z!==0?(yr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),St=Z,Z=0):St=0);let Ut,Ot,Gt,ee,Qt,Nt,de,Me,Ee,fe=P.isCompressedTexture?P.mipmaps[St]:P.image;if(j!==null)Ut=j.max.x-j.min.x,Ot=j.max.y-j.min.y,Gt=j.isBox3?j.max.z-j.min.z:1,ee=j.min.x,Qt=j.min.y,Nt=j.isBox3?j.min.z:0;else{let tn=Math.pow(2,-Z);Ut=Math.floor(fe.width*tn),Ot=Math.floor(fe.height*tn),P.isDataArrayTexture?Gt=fe.depth:P.isData3DTexture?Gt=Math.floor(fe.depth*tn):Gt=1,ee=0,Qt=0,Nt=0}J!==null?(de=J.x,Me=J.y,Ee=J.z):(de=0,Me=0,Ee=0);let Ce=Zt.convert(X.format),Jt=Zt.convert(X.type),Te;X.isData3DTexture?(wt.setTexture3D(X,0),Te=F.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(wt.setTexture2DArray(X,0),Te=F.TEXTURE_2D_ARRAY):(wt.setTexture2D(X,0),Te=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,X.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,X.unpackAlignment);let le=F.getParameter(F.UNPACK_ROW_LENGTH),Je=F.getParameter(F.UNPACK_IMAGE_HEIGHT),An=F.getParameter(F.UNPACK_SKIP_PIXELS),fn=F.getParameter(F.UNPACK_SKIP_ROWS),kn=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,fe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ee),F.pixelStorei(F.UNPACK_SKIP_ROWS,Qt),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Nt);let Fe=P.isDataArrayTexture||P.isData3DTexture,an=X.isDataArrayTexture||X.isData3DTexture;if(P.isDepthTexture){let tn=xt.get(P),$e=xt.get(X),Qe=xt.get(tn.__renderTarget),Gn=xt.get($e.__renderTarget);st.bindFramebuffer(F.READ_FRAMEBUFFER,Qe.__webglFramebuffer),st.bindFramebuffer(F.DRAW_FRAMEBUFFER,Gn.__webglFramebuffer);for(let Un=0;Un<Gt;Un++)Fe&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xt.get(P).__webglTexture,Z,Nt+Un),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,xt.get(X).__webglTexture,St,Ee+Un)),F.blitFramebuffer(ee,Qt,Ut,Ot,de,Me,Ut,Ot,F.DEPTH_BUFFER_BIT,F.NEAREST);st.bindFramebuffer(F.READ_FRAMEBUFFER,null),st.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||P.isRenderTargetTexture||xt.has(P)){let tn=xt.get(P),$e=xt.get(X);st.bindFramebuffer(F.READ_FRAMEBUFFER,ii),st.bindFramebuffer(F.DRAW_FRAMEBUFFER,si);for(let Qe=0;Qe<Gt;Qe++)Fe?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,tn.__webglTexture,Z,Nt+Qe):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,tn.__webglTexture,Z),an?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$e.__webglTexture,St,Ee+Qe):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$e.__webglTexture,St),Z!==0?F.blitFramebuffer(ee,Qt,Ut,Ot,de,Me,Ut,Ot,F.COLOR_BUFFER_BIT,F.NEAREST):an?F.copyTexSubImage3D(Te,St,de,Me,Ee+Qe,ee,Qt,Ut,Ot):F.copyTexSubImage2D(Te,St,de,Me,ee,Qt,Ut,Ot);st.bindFramebuffer(F.READ_FRAMEBUFFER,null),st.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else an?P.isDataTexture||P.isData3DTexture?F.texSubImage3D(Te,St,de,Me,Ee,Ut,Ot,Gt,Ce,Jt,fe.data):X.isCompressedArrayTexture?F.compressedTexSubImage3D(Te,St,de,Me,Ee,Ut,Ot,Gt,Ce,fe.data):F.texSubImage3D(Te,St,de,Me,Ee,Ut,Ot,Gt,Ce,Jt,fe):P.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,St,de,Me,Ut,Ot,Ce,Jt,fe.data):P.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,St,de,Me,fe.width,fe.height,Ce,fe.data):F.texSubImage2D(F.TEXTURE_2D,St,de,Me,Ut,Ot,Ce,Jt,fe);F.pixelStorei(F.UNPACK_ROW_LENGTH,le),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Je),F.pixelStorei(F.UNPACK_SKIP_PIXELS,An),F.pixelStorei(F.UNPACK_SKIP_ROWS,fn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,kn),St===0&&X.generateMipmaps&&F.generateMipmap(Te),st.unbindTexture()},this.initRenderTarget=function(P){xt.get(P).__webglFramebuffer===void 0&&wt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?wt.setTextureCube(P,0):P.isData3DTexture?wt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?wt.setTexture2DArray(P,0):wt.setTexture2D(P,0),st.unbindTexture()},this.resetState=function(){M=0,w=0,A=null,st.reset(),Vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ve._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ve._getUnpackColorSpace()}};var Zi=[{x:-8,z:-1,height:2.18,spread:.99,radius:.12},{x:-8.2,z:2.4,height:1.98,spread:1.04,radius:.125},{x:-6.7,z:4.4,height:2.21,spread:.9,radius:.13},{x:-1.9,z:-6,height:2.37,spread:.88,radius:.12},{x:1.4,z:-6.2,height:2.25,spread:1.03,radius:.125,walkingMargin:.78},{x:4.8,z:-5,height:2.1,spread:1.07,radius:.13},{x:8.3,z:-2.9,height:2.28,spread:.94,radius:.12},{x:8.6,z:1.4,height:2.06,spread:1.05,radius:.125}];var qd={frost:{name:"冷白",body:15067621,markings:8886172,light:16251119},silver:{name:"银灰",body:10332589,markings:5596015,light:14936552},slate:{name:"岩蓝",body:5467008,markings:3425875,light:14147807}};var Zs=[{x:-5.1,z:-4,radius:2.2},...Zi],W_={...Zs[0],radius:Zs[0].radius+.4,detour:.45,samples:24},X_=Zi.map(({x:i,z:t,radius:e,walkingMargin:n=.8})=>({x:i,z:t,radius:e+n,detour:.27,samples:16,noseReach:e+1.25,noseWidth:e+.4})),q_=[W_,...X_],Ch=10.6,Ph=7.2;function Ih(i,t){return(i/Ch)**2+(t/Ph)**2<1&&q_.every(e=>(i-e.x)**2+(t-e.z)**2>=e.radius**2)}var ms=i=>Math.atan2(Math.sin(i),Math.cos(i)),Y_=2.8;var Yd=16;function Z_(i,t){let e=Math.sqrt(t**2+2*Yd*Math.abs(i))-t;return Math.sign(i)*Math.min(Y_,e)}function $_(i,t,e){return i+Math.max(-e,Math.min(e,t-i))}function J_(i,t,e){let n=Math.ceil(e*60),s=e/n,r=Yd*s,o=0;for(let a=0;a<n;a++){let c=ms(i-o);t=$_(t,Z_(c,r),r),o+=t*s}return o}var zn=(i,t)=>.35+.025*Math.sin(i*.45)*Math.cos(t*.4),$s=.071,Hc=[[-.27,.49],[.27,.49],[-.27,-.49],[.27,-.49]];function Rh(i,t,e,[n,s]){let r=Math.sin(e),o=Math.cos(e);return{x:i+o*n+r*s,z:t-r*n+o*s}}function Vc(i,t,e=.92){return Math.hypot(i/Ch,t/Ph)>=e}function Xd(i,t){return t>.26&&Math.hypot(i.x/Ch,i.z/Ph)>=1.015}var Xe=.14,K_=1.35;function Dh(i){let t=[0];for(let e=1;e<i;e++){let n=e*Math.PI/i;t.push(n,-n)}return t.push(Math.PI),t}var s1=Dh(12),r1=Dh(48),Q_={distance:2.35,rise:.65,duration:.53},o1=[{distance:4.4,rise:1.45,duration:.65},{distance:3.2,rise:1.1,duration:.59},Q_,{distance:1.65,rise:.5,duration:.49},{distance:K_,rise:.45,duration:.48,bearings:Dh(24)}];function kc({start:i,end:t,rebound:e,rise:n},s){let r=e?.touchdown??t;return i.y+(r.y-i.y)*s+Math.sin(s*Math.PI)*n}function Zd(i=zn){let t=[0,.5,.75,.25].map(l=>({phase:l,x:0,z:0,y:0,yaw:0,planted:!1,initialized:!1,swing:null,lastCycle:-1})),e=null;function n(l){return l*l*(3-2*l)}function s(l,h,u,f){let d=4*f*(1-f);return l+(h-l)*f+u*d}function r(l,h){for(let f=1;f<=14;f++){let d=f/14,g=h.time+h.duration*d,x=n(d),m=s(h.x,h.to.x,h.arcX,x),p=s(h.z,h.to.z,h.arcZ,x);for(let S of t){if(S===l||!S.initialized)continue;let y=S.x,_=S.z;if(S.swing){let w=S.swing,A=Math.max(0,Math.min(1,(g-w.time)/w.duration)),E=n(A);y=s(w.x,w.to.x,w.arcX,E),_=s(w.z,w.to.z,w.arcZ,E)}let T=m-y,M=p-_;if(T*T+M*M<.22*.22)return!1}}return!0}function o(l,h,u,f,d,g,x,m){let p=Math.cos(u),S=Math.sin(u),y=Math.sign(f),_=Math.abs(ms(u-h.yaw))>.26,T=Math.hypot(h.x-l.x,h.z-l.z),M={x:h.x,z:h.z,yaw:h.yaw,landingYaw:u,time:d,duration:g,height:x?.052:.118},w=(E,v)=>{let I=((E-l.x)*p-(v-l.z)*S)*y;if(Math.abs(f)+I<.13||x&&!_&&Math.hypot(E-l.x,v-l.z)>T-.015)return null;for(let R of t){if(R===h||!R.initialized)continue;let D=R.swing?.to??R;if(Math.hypot(E-D.x,v-D.z)<.25)return null}M.to={x:E,z:v};for(let R of[0,.12,.24])if(M.arcX=p*y*R,M.arcZ=-S*y*R,r(h,M))return M;if(!m)return null;let B=E-h.x,N=v-h.z,U=Math.hypot(B,N);if(U<=.01)return null;for(let R of[.16,-.16,.24,-.24])if(M.arcX=N/U*R,M.arcZ=-B/U*R,r(h,M))return M;return null},A=w(l.x,l.z);if(A)return A;for(let E of[.075,.15,.23])for(let v=0;v<8;v++){let I=v*Math.PI/4,B=l.x+E*Math.cos(I),N=l.z+E*Math.sin(I),U=w(B,N);if(U)return U}return null}function a(l,h,u,f){let{x:d,z:g,yaw:x,time:m,speed:p,distance:S,target:y}=l,_=!y&&(l.manualBrake||p<.085),T=_&&h&&Vc(d,g),M=e?m-e.time:0,w=M>0?ms(x-e.yaw)/M:0,A=_?.145:Math.max(.11,.205-Math.abs(w)*.024-p*.018),E=A+.015,v=y?ms(Math.atan2(y.x-d,y.z-g)-x):0,I=f&&l.mode==="walk"&&p<.12&&Vc(d,g,.985),B=I&&p<.1&&Math.abs(v)>2.45&&w*v<0,N=f&&w*v<0&&!Vc(d,g),U=B||N?J_(v,w,E):Math.sign(v)*Math.min(Math.abs(v),Math.abs(w)*E),R=x+U,D=(x+R)/2,H=y?Math.min(.3,p*E):0,O=y&&Math.abs(w)>1.05,G=u===null?0:ms(u-x),V=x+Math.max(-.4,Math.min(.4,G)),$=_&&Math.abs(G)>.35&&Vc(d,g),Q=y&&l.mode==="walk"&&p>.17&&!O&&Math.abs(v)<.15&&t.slice(2).some(({swing:at})=>at&&m<at.time+at.duration),mt=Math.sin(x),yt=Math.cos(x),rt=0,Y=null,K=-1;for(let at=0;at<t.length;at++){let ot=t[at],gt=Rh(d,g,x,Hc[at]);if(ot.initialized||Object.assign(ot,gt,{yaw:x,y:i(gt.x,gt.z)+$s,initialized:!0,planted:!0}),ot.swing){let Lt=ot.swing,kt=Math.min(1,(m-Lt.time)/Lt.duration),Et=n(kt),Tt=4*kt*(1-kt);if(ot.x=s(Lt.x,Lt.to.x,Lt.arcX,Et),ot.z=s(Lt.z,Lt.to.z,Lt.arcZ,Et),ot.yaw=Lt.yaw+ms(Lt.landingYaw-Lt.yaw)*Et,ot.y=i(ot.x,ot.z)+$s+Tt*Tt*Lt.height,kt<1){rt++;continue}ot.swing=null,ot.planted=!0}if(l.fetchBraced)continue;let Bt=Math.hypot(ot.x-gt.x,ot.z-gt.z),$t=S/.95+ot.phase,F=Math.floor($t),lt=$t-F,ct=Rh(d+Math.sin(D)*H,g+Math.cos(D)*H,R,Hc[at]),ht=Math.hypot(ot.x-ct.x,ot.z-ct.z),st=Math.abs(ms(x-ot.yaw)),Ct=O&&Bt>.085&&ht>.2,xt=(gt.x-ot.x)*mt+(gt.z-ot.z)*yt,wt=Q&&at<2&&xt>.26&&ht>.41,Yt=$&&at<2?Rh(d,g,V,Hc[at]):null,ie=Yt?Math.hypot(ot.x-Yt.x,ot.z-Yt.z):0,L=Yt&&Xd(ot,Math.max(Bt,ie)),b=_?L||Bt>.095||st>.26:Bt>.28||Ct||wt,q=y&&p>.08&&lt>.64&&F!==ot.lastCycle;if(!b&&!q)continue;let et=L?ie:0,ut=Math.max(Bt,et)*.8+Math.min(.55,Math.max(ht,et))*.4+(b?.5:0)+lt*.025;if(ut<=K)continue;let nt=T&&at<2&&Xd(ot,Bt),Wt=Hc[at][0],dt;L&&(dt=o(Yt,ot,V,Wt,m,A,_,!1)),dt??=o(ct,ot,R,Wt,m,A,_,nt),dt&&(Y={paw:ot,swing:dt,cycle:F},K=ut)}if(Y&&rt<(_&&p<.2?1:2)){let{paw:at,swing:ot,cycle:gt}=Y;I&&O&&(ot.height=Math.min(ot.height,.09)),at.swing=ot,at.planted=!1,at.lastCycle=gt}e={x:d,z:g,yaw:x,time:m,speed:p,distance:S}}function c(l,h=!1,u=null,f=!1){let d=e;if(d&&l.time<d.time){for(let g of t)g.initialized=!1,g.lastCycle=-1,g.swing=null;e=d=null}if(d&&l.time===d.time)return t;if(d){let g=l.time-d.time,x=Math.min(60,Math.ceil(g*60-1e-8)),m=ms(l.yaw-d.yaw);for(let p=1;p<x;p++){let S=p/x;a({x:d.x+(l.x-d.x)*S,z:d.z+(l.z-d.z)*S,yaw:d.yaw+m*S,time:d.time+g*S,speed:d.speed+(l.speed-d.speed)*S,distance:d.distance+(l.distance-d.distance)*S,target:l.target,mode:l.mode,manualBrake:l.manualBrake,fetchBraced:l.fetchBraced},h,u,f)}}return a(l,h,u,f),t}return{update:c,paws:t}}var qe=12,j_=Array.from({length:qe+1},(i,t)=>{let e=t*Math.PI*2/qe;return[Math.cos(e),Math.sin(e)]}),Xc=12,jd=[[.088,.074,.081,-.019],[.064,.087,.103,-.009],[.041,.109,.131,.01],[.011,.126,.153,.023],[-.02,.125,.149,.025],[-.046,.1,.126,.021],[-.064,.065,.088,.013],[-.07,0,0,.011]],$d=Xc+jd.length,Js=qe*2,ty=Array.from({length:qe},(i,t)=>{let e=(t+1)%qe;return[[t,e,t+qe],[e,e+qe,t+qe],[t+qe,e+qe,Js]]}).flat(),tf=[[.5,.5,0],[0,.5,.5],[.5,0,.5],[1/3,1/3,1/3]],ey=[...tf,[.25,0,.75],[.75,0,.25],[0,.25,.75],[0,.75,.25]],ny=128,Gc;function Lh(i,t,e){let n=new Float32Array(i*t);for(let s=0;s<n.length;s++)e=Math.imul(e,1664525)+1013904223>>>0,n[s]=e/4294967296;return(s,r)=>{let o=s*i,a=r*t,c=Math.floor(o),l=Math.floor(a),h=(c+1)%i,u=(l+1)%t,f=pt.smoothstep(o-c,0,1),d=pt.smoothstep(a-l,0,1),g=pt.lerp(n[l*i+c],n[l*i+h],f),x=pt.lerp(n[u*i+c],n[u*i+h],f);return pt.lerp(g,x,d)}}function iy(){let i=ny;if(!Gc){let e=Lh(46,23,37),n=Lh(58,34,407),s=Lh(5,6,791);Gc=new Uint8Array(i*i);for(let r=0;r<i;r++)for(let o=0;o<i;o++){let a=o/i,c=r/i,l=a+.04*(s(a,c)-.5),h=e(l-Math.floor(l),c);Gc[r*i+o]=Math.round(128+40*(h-.5)+24*(n(a,c)-.5))}}let t=new jn(Gc,i,i,Ir);return t.colorSpace=Ei,t.wrapS=t.wrapT=Ci,t.repeat.set(2,2),t.minFilter=Dn,t.magFilter=mn,t.generateMipmaps=!0,t.needsUpdate=!0,t}var Uh={cat:[[.718,0,0],[.711,.176,.172],[.709,.326,.3],[.689,.368,.337],[.673,.387,.355],[.667,.35,.334],[.662,.303,.313],[.659,.176,.192],[.659,0,0]],dog:[[.704,0,0],[.714,.182,.18],[.71,.328,.307],[.688,.373,.344],[.673,.388,.356],[.667,.356,.335],[.662,.309,.317],[.659,.182,.195],[.659,0,0]]},Ks=.67,Nr=38,Hn=28;function sy(i,t,e,n){let r=new Uint8Array(65536),{lerp:o,smoothstep:a}=pt,c=n.r/e.r,l=n.g/e.g,h=n.b/e.b;for(let f=0;f<128;f++){let d=2*(f+.5)/128-1,g=a(Math.sqrt(1-d*d),.52,.91),x=(d-.2)/.48,m=(d-.27)/.45,p=-.21-x*(.1-.042*x),S=-.45-m*(.075-.038*m);for(let y=0;y<128;y++){let _=o(i,t,(y+.5)/128),T=Math.hypot((_-p)/.094,x),M=Math.hypot((_-S)/.084,m),w=.9*g*(1-a(Math.min(T,M),.38,1.05)),A=(f*128+y)*4;r[A]=Math.round(255*o(1,c,w)),r[A+1]=Math.round(255*o(1,l,w)),r[A+2]=Math.round(255*o(1,h,w)),r[A+3]=255}}let u=new jn(r,128,128);return u.channel=1,u.magFilter=mn,u.minFilter=Dn,u.generateMipmaps=!0,u.needsUpdate=!0,u}function ry(i,t){let e=i==="cat",n=new Ds(Uh[i].map(M=>new C(...M)),!1,"catmullrom"),s=new Be,r=Nr,o=Hn,a=[],c=[],l=[],h=[],u=e?[]:null,f=e?-.83:-.85,d=.78,g=[],x=new Rt(t.body),m=new Rt(t.light),p=new Rt,S=new C,{smoothstep:y}=pt;function _(M,w,A,E,v){a.push(M,w-Ks,A),h.push(.5+1.28*(w-Ks)+.32*M,.5+.61*A),u?.push((A-f)/(d-f),(v+1)*.5);let I=y(A,.3,.72)*(1-y(w,.77,.96))*(1-.3*y(Math.abs(E),.55,1));p.copy(x).lerp(m,I),l.push(p.r,p.g,p.b)}_(0,Uh[i][0][0],f,0,0);for(let M=1;M<r;M++){let w=M/r,A=f+(d-f)*(1-Math.cos(w*Math.PI))*.5,{x:E,y:v,z:I}=n.getPoint(w,S);g[M]={z:A,height:E,width:v,depth:I};for(let B=0;B<o;B++){let N=B*Math.PI*2/o,U=Math.cos(N),R=Math.sin(N);_(U*v,E+R*I,A,U,R);let D=1+(M-1)*o+B,H=1+(M-1)*o+(B+1)%o;M===1&&c.push(0,H,D),M===r-1?c.push(D,H,1+(r-1)*o):c.push(D,H,D+o,H,H+o,D+o)}}_(0,Uh[i].at(-1)[0],d,0,0),s.setAttribute("position",new te(a,3)),s.setAttribute("color",new te(l,3)),s.setAttribute("uv",new te(h,2)),u&&s.setAttribute("uv1",new te(u,2)),s.setIndex(c),s.computeVertexNormals();let T=e?sy(f,d,x,new Rt(t.markings)):null;return{geometry:s,profile:g,start:f,end:d,markingsMap:T}}function Wc(i,t,e,n,s,r){let o=i/n,a=t/s,c=e/r,l=Math.sqrt(o*o+a*a+c*c);return l?l*(l-1)/Math.hypot(o/n,a/s,c/r):-Math.min(n,s,r)}function Fo(i,t,e){let n=Math.max(0,e-Math.abs(i-t))/e;return Math.min(i,t)-.25*e*n*n}function Jd(i,t,e,n,s,r,o){let a=0,c=.78;for(let l=0;l<16;l++){let h=(a+c)*.5;i(t+s*h,e+r*h,n+o*h)<=0?a=h:c=h}return(a+c)*.5}function Kd(i,t){let{position:e,normal:n}=i.attributes,s=e.array.slice(),r=n.array.slice(),o=s.slice(),a=r.slice(),c=[],l=new C,h=new C,u=new C,f=new C,d=new C,g=new C,x=new C,m=new C(0,1,0),p=new C(1,0,0),S=0;for(let _=0;_<e.count;_++){if(l.fromBufferAttribute(e,_),t(l.x,l.y,l.z,h),h.equals(l))continue;let T=_*3;c.push(T),h.toArray(o,T),S=Math.max(S,h.distanceTo(l)),u.fromBufferAttribute(n,_),f.crossVectors(u,Math.abs(u.y)>.9?p:m).normalize(),d.crossVectors(u,f).normalize(),f.multiplyScalar(.001).add(l),d.multiplyScalar(.001).add(l),t(f.x,f.y,f.z,g).sub(h),t(d.x,d.y,d.z,x).sub(h),g.cross(x).normalize().toArray(a,T)}i.computeBoundingSphere(),i.boundingSphere.radius+=S,e.setUsage(On),n.setUsage(On);function y(_){for(let T of c)for(let M=T;M<T+3;M++)e.array[M]=_?pt.lerp(s[M],o[M],_):s[M],n.array[M]=_?pt.lerp(r[M],a[M],_):r[M];e.needsUpdate=n.needsUpdate=!0}return{apply:y,openPosition:o}}function oy(i,t,e){let n=a=>(e[0]-t[0])*(a[1]-t[1])-(e[1]-t[1])*(a[0]-t[0]),s=[],r=i.at(-1),o=n(r);for(let a of i){let c=n(a);if(c>=0!=o>=0){let l=o/(o-c);s.push(r.map((h,u)=>pt.lerp(h,a[u],l)))}c>=0&&s.push(a),r=a,o=c}return s}function ay(i,t,e,n,s){let r=i.attributes.position.array,o=[],a=[],c=Array.from({length:17},(d,g)=>{let x=g/8-1,m=n(x),p=x*e;return[[p,m],[p,m-.023*Math.pow(1-x*x,.7)]]}),l=i.index.array;for(let d=0;d<l.length;d+=3){let g=[l[d]*3,l[d+1]*3,l[d+2]*3],x=g.map((A,E)=>[r[A],r[A+1],+(E===0),+(E===1),+(E===2)]),[m,p,S]=x;if((p[0]-m[0])*(S[1]-m[1])-(p[1]-m[1])*(S[0]-m[0])<=0||g.every(A=>r[A+2]<s))continue;let _=x.map(A=>A[0]),T=x.map(A=>A[1]),M=Math.min(..._),w=Math.max(..._);if(!(M>e||w<-e||Math.min(...T)>-.177||Math.max(...T)<-.22))for(let A=0;A<c.length-1;A++){let[E,v]=c[A],[I,B]=c[A+1];if(w<=E[0]||M>=I[0])continue;let N=[E,v,B,I],U=x;for(let R=0;R<N.length&&U.length;R++)U=oy(U,N[R],N[(R+1)%N.length]);for(let R=1;R+1<U.length;R++)for(let D of[U[0],U[R],U[R+1]])for(let H=0;H<3;H++){let O=H===2?.0015:0,G=V=>g.reduce(($,Q,mt)=>$+V[Q+H]*D[mt+2],O);o.push(G(r)),a.push(G(t))}}}let h=new Be,u=new te(a,3).setUsage(On);h.setAttribute("position",u),h.computeVertexNormals(),h.computeBoundingSphere(),h.boundingSphere.radius+=.05,u.array.set(o);function f(d){for(let g=0;g<o.length;g++)u.array[g]=pt.lerp(o[g],a[g],d);u.needsUpdate=!0}return{geometry:h,apply:f}}function cy(i,t){let e=i==="cat",{smoothstep:n,lerp:s}=pt;function r(N,U,R,D=!0){let H=R-(e?.29:.38),O=e?.12:.2,G=Wc(N-.105,U+.13,H,.14,.1,O),V=Wc(N+.105,U+.13,H,.14,.1,O);return D?Fo(G,V,s(.075,.038,n(-U,.15,.24))):Math.min(G,V)}function o(N,U,R){let D=Wc(N,U,R,.39,.35,.36),H=Math.abs(N),O=Wc(H-.28,U+.09,R-.1,.15,.18,.21),G=r(N,U,R),V=Fo(Fo(D,O,.09),G,s(.075,.035,n(-U,.15,.24))),$=n(H,.073,.132)*(1-n(H,.283,.358))*n(U,-.104,-.069)*(1-n(U,.111,.172))*n(R,.204,.284);if(!$)return V;let Q=Fo(Fo(D,O,.04),r(N,U,R,!1),.028);return s(V,Q+.008,$)}let a=new Bn(1,44,32),{position:c,normal:l}=a.attributes,h=new Float32Array(c.count*3),u=new Rt(t.body),f=new Rt(t.light),d=new Rt(t.markings),g=new Rt,x=new C,m=.019;for(let N=0;N<c.count;N++){let U=c.getX(N),R=c.getY(N),D=c.getZ(N),H=Jd(o,0,-.03,.045,U,R,D),O=U*H,G=-.03+R*H,V=.045+D*H;c.setXYZ(N,O,G,V),x.set(o(O+m,G,V)-o(O-m,G,V),o(O,G+m,V)-o(O,G-m,V),o(O,G,V+m)-o(O,G,V-m)).normalize(),l.setXYZ(N,x.x,x.y,x.z);let $=(1-n(r(O,G,V),.006,.085))*n(V,.19,e?.3:.37),Q=(O/.136)**2+((V+.033)/.23)**2,mt=n(G,.218,.33)*(1-n(Q,.4,1.12));g.copy(u).lerp(f,$).lerp(d,mt),g.toArray(h,N*3)}a.setAttribute("color",new sn(h,3));let p=e?.096:.112,S=N=>-.196+.019*N*N,y=(N,U)=>Jd(o,N,U,0,0,0,1),_=Array.from({length:11},(N,U)=>{let R=U/5-1,D=R*p,H=S(R);return new C(D,H,y(D,H)+.002)}),T=new wr(new Ds(_),20,.0045,6),M=-.16,w=e?.13:.23;function A(N,U,R,D){let H=n(-U,.157,.258),O=n(R,w,w+.16),G=(e?.17:.155)*H*O*(1-n(Math.abs(N),.13,.28));if(!G)return D.set(N,U,R);let V=U-M,$=R-w,Q=Math.sin(G),mt=Math.cos(G);return D.set(N,M+V*mt-$*Q,w+V*Q+$*mt)}let E=Kd(a,A),v=Kd(T,A),I=ay(a,E.openPosition,p,S,e?.22:.32);function B(N){E.apply(N),v.apply(N),I.apply(N)}return{surface:a,mouth:T,aperture:I.geometry,setJaw:B}}function Qd(i,t,e,n,s){let r=new Be,o=(i+1)*(qe+1),a=new Float32Array(o*3),c=new Float32Array(o*2),l=[],h=new Rt(t),u=new Rt(e),f=new Rt;for(let d=0;d<=i;d++){f.copy(h).lerp(u,pt.smoothstep(d/i,n,s));for(let g=0;g<=qe;g++){let x=d*(qe+1)+g,m=x+qe+1;f.toArray(a,x*3),c[x*2]=g/qe,c[x*2+1]=d/i,d<i&&g<qe&&l.push(x,x+1,m,x+1,m+1,m)}}return r.setAttribute("position",new sn(new Float32Array(o*3),3).setUsage(On)),r.setAttribute("color",new sn(a,3)),r.setAttribute("uv",new sn(c,2)),r.setIndex(l),r}var Fh=new Map;function ly(i){if(!Fh.has(i)){let s=new Uint8Array(131072),r=i==="cat",o=[20,34,43],a=[35,61,71],c=[10,18,24],l=r?[122,175,166]:[116,150,171],{lerp:h,smoothstep:u}=pt;for(let f=0;f<128;f++){let d=Math.PI*(1-(f+.5)/128),g=Math.cos(d),x=Math.sin(d);for(let m=0;m<256;m++){let p=Math.PI*2*(m+.5)/256,S=-Math.cos(p)*x,y=Math.sin(p)*x,_=S/.8,T=(g+.058)/.83,M=Math.hypot(_,T),w=Math.atan2(T,_),A=u(y,.04,.43)*(1-u(M,.91,1.02)),v=(.52+.16*Math.cos(w*27+M*15)+.12*Math.sin(w*49-M*26))*(1-.53*u(M,.76,1)),I=Math.hypot(_/(r?.36:.56),T/(r?.76:.57)),B=A*(1-u(I,.91,1.07)),N=(f*256+m)*4;for(let U=0;U<3;U++){let R=h(a[U],l[U],v);s[N+U]=h(h(o[U],R,A),c[U],B)}s[N+3]=255}}Fh.set(i,s)}let n=new jn(Fh.get(i),256,128);return n.colorSpace=en,n.minFilter=Dn,n.magFilter=mn,n.generateMipmaps=!0,n.needsUpdate=!0,n}function hy(){let i=new Di;i.moveTo(-.14,0),i.quadraticCurveTo(-.17,.1,-.08,.34),i.quadraticCurveTo(-.045,.4,-.01,.34),i.quadraticCurveTo(.16,.16,.14,0);let t=new Fs(i,{depth:.055,bevelEnabled:!0,bevelThickness:.045,bevelSize:.035,bevelSegments:3,steps:1,curveSegments:10}),{position:e,normal:n}=t.attributes;t.computeBoundingBox();let{min:s,max:r}=t.boundingBox,o=new Map,a=[],c=[new C,new C,new C],l=new C,h=new C,u=new C;for(let f=0;f<e.count;f+=3){c.forEach((d,g)=>d.fromBufferAttribute(e,f+g)),l.fromBufferAttribute(n,f);for(let d=0;d<3;d++){let g=c[d],x=`${g.x}/${g.y}/${g.z}`,m=o.get(x);m||(m=new C,o.set(x,m)),h.subVectors(c[(d+1)%3],g),u.subVectors(c[(d+2)%3],g),m.addScaledVector(l,h.angleTo(u)),a.push(m)}}for(let f of o.values())f.normalize();return a.forEach(({x:f,y:d,z:g},x)=>{let m=e.getZ(x);m===s.z||m===r.z?n.setXYZ(x,0,0,m===s.z?-1:1):n.setXYZ(x,f,d,g)}),t}function Nh({species:i="cat",coat:t="frost"}={},e=zn,n=null,s=null,r=e){let o=qd[t],a=new ln;a.name="island-pet";let c=new ln;a.add(c);let l=new Bn(1,20,14),h=z=>new hn({color:z,roughness:.88}),u={roughness:.94,bumpMap:iy(),bumpScale:.4,sheen:.25,sheenColor:new Rt(9150122),sheenRoughness:.9},f=h(o.light),d=new us({...u,color:o.markings}),g=new us({...u,vertexColors:!0}),x=new us({map:ly(i),roughness:.31,clearcoat:.55,clearcoatRoughness:.24}),m=h(2506058),p=h(6847877);function S(z,bt,Dt,vt,Pt,Kt,se,jt){let Se=new ue(l,bt);return Se.position.set(Dt,vt,Pt),Se.scale.set(Kt,se,jt),Se.castShadow=!0,z.add(Se),Se}let y=ry(i,o),_=y.markingsMap?new us({...u,vertexColors:!0,map:y.markingsMap}):g,T=new ue(y.geometry,_);T.name="pet-torso",T.position.y=Ks,T.castShadow=!0,c.add(T);let M=new ln;M.position.set(0,1.08,.65),c.add(M);let w=cy(i,o),A=new ue(w.surface,g);A.name="pet-face",A.castShadow=!0;let E=new ue(w.mouth,h(5467513));E.name="pet-mouth";let v=new hn({color:3229008,roughness:.88,transparent:!0,opacity:0,depthWrite:!1}),I=new ue(w.aperture,v);I.name="pet-lower-jaw",I.visible=!1,I.raycast=()=>{},M.add(A,E,I);let B=0;S(M,p,0,-.1,i==="dog"?.55:.4,.075,.047,.037);let N=new on;N.name="pet-ball-grip";let U=-.22;N.position.set(0,U,i==="dog"?.57:.43),M.add(N);let R=new C,D=new C,H=.86;function O(z,bt){if(bt<=H||!z.fetchBraced)return;let Dt=z.fetchRecovery?.contact??(z.ball?.visible?z.ball:null);if(!Dt)return;let{x:vt,z:Pt}=Dt;N.getWorldPosition(D);let Kt=Math.max(r(vt,Pt)+Xe,D.y-.012);R.set(vt,Kt,Pt),c.worldToLocal(R),c.worldToLocal(D);let se=R.sub(D).clampLength(0,.082);M.position.addScaledVector(se,pt.smoothstep(bt,H,.99))}let G=[],V=new C,$=0,Q=0,mt=new wr(new Ls(new C(-.078,0,.043),new C(0,.038,.071),new C(.078,0,.043)),12,.01,6);for(let z of[-1,1]){let bt=z<0?"left":"right",Dt=new ln;Dt.position.set(z*.2,.028,.283),Dt.rotation.y=z*.3,M.add(Dt);let vt=new ln,Pt=new ue(mt,m);vt.name="pet-eye-"+bt,Pt.name="pet-eyelid-"+bt,Pt.visible=!1,Dt.add(vt,Pt);let Kt=new ln;Kt.scale.set(.089,i==="dog"?.1:.105,.052),vt.add(Kt);let se=S(Kt,x,0,0,0,1,1,1);se.name="pet-cornea-"+bt,se.rotation.y=-z*.2,G.push({eye:vt,lid:Pt,globe:se,side:z})}let yt=[],rt=i==="cat"?hy():null;for(let z of[-1,1]){let bt=new ln;if(bt.name=z<0?"pet-ear-left":"pet-ear-right",bt.position.set(z*.25,i==="cat"?.23:.1,-.02),M.add(bt),i==="cat"){let Dt=new ue(rt,d);Dt.castShadow=!0,bt.add(Dt),S(bt,f,0,.14,.092,.057,.12,.022)}else S(bt,d,z*.14,-.12,0,.14,.3,.17);yt.push(bt)}let Y=new ue(new Os(.265,.029,6,24),h(7907511));Y.position.set(0,.89,.53),Y.rotation.x=Math.PI/2-.3,c.add(Y);let K=[-1,1,-1,1].map((z,bt)=>{let Dt=bt<2,vt=new Rt(o.body).lerp(new Rt(o.light),.76),Pt=new ue(Qd($d,o.body,vt,.57,.91),g);Pt.geometry.attributes.color.setUsage(On),Pt.name=["front-left-leg","front-right-leg","rear-left-leg","rear-right-leg"][bt],Pt.castShadow=!0,Pt.frustumCulled=!1,a.add(Pt);let Kt=new on;Kt.name=["front-left-paw","front-right-paw","rear-left-paw","rear-right-paw"][bt],a.add(Kt);let se=s&&{lift:new Float64Array(Js+1)};return{side:z,front:Dt,skin:Pt,paw:Kt,stoneContact:se}}),at=new ln;at.position.set(0,.76,-.58),c.add(at);let ot=Qd(24,o.body,o.light,.67,.94);ot.attributes.color.setUsage(On);let gt=new ue(ot,g);gt.name="pet-tail",gt.castShadow=!0,gt.frustumCulled=!1,at.add(gt);let Bt=new C,$t=new C,F=new C,lt=new C,ct=new C(1,0,0),ht=new C(0,0,1),st=new Ue,Ct=new C,xt=new C,wt=new C,Yt=new C,ie=new C,L=new C,b=new C,q=new C,et=T.geometry.attributes.normal,ut=T.geometry.attributes.color,nt=new C().fromArray(new Rt(o.body).toArray());function Wt(z,bt,Dt,vt,Pt,Kt,se){let jt=(vt+1)%Hn;return se.fromBufferAttribute(z,bt+vt).lerp(ie.fromBufferAttribute(z,bt+jt),Pt),L.fromBufferAttribute(z,Dt+vt).lerp(ie.fromBufferAttribute(z,Dt+jt),Pt),se.lerp(L,Kt)}function dt(z,bt){let{position:Dt,normal:vt,color:Pt}=z.attributes,{start:Kt,end:se,profile:jt}=y,{smoothstep:Se,lerp:We}=pt,Ie=T.scale.y,Oe=bt?.025:.016,Ne=bt?.115:.066,we=bt?.98:.94;for(let _e=0;_e<8;_e++){let ze=1-Se(_e,5,8),De=_e*(qe+1);b.fromBufferAttribute(Dt,De).add(q.fromBufferAttribute(Dt,De+qe/2)).multiplyScalar(.5);for(let ke=0;ke<=qe;ke++){let He=De+ke;Pt.setXYZ(He,nt.x,nt.y,nt.z),Ct.fromBufferAttribute(Dt,He).applyMatrix4(st);let{x:W,z:tt}=Ct;if(tt<jt[1].z||tt>=jt[Nr-1].z)continue;let _t=Nr*Math.acos(1-2*(tt-Kt)/(se-Kt))/Math.PI,it=pt.clamp(Math.floor(_t),1,Nr-2),zt=jt[it],ne=jt[it+1],ae=(tt-zt.z)/(ne.z-zt.z),he=We(zt.width,ne.width,ae),ye=We(zt.depth,ne.depth,ae),Ze=W/he,Ae=((Ct.y-Ks)/Ie+Ks-We(zt.height,ne.height,ae))/ye,cn=Math.abs((Math.hypot(Ze,Ae)-1)*Math.min(he,ye)),dn=ze*(1-Se(cn,Oe,Ne));if(dn<=0)continue;let _n=Math.atan2(Ae,Ze)*Hn/(Math.PI*2)+Hn,Rn=Math.floor(_n),yn=1+(it-1)*Hn,oi=yn+Hn,wi=bt?ze*(1-Se(cn,.016,.066)):dn;wi>0&&(Wt(ut,yn,oi,Rn%Hn,_n-Rn,ae,Yt),Yt.lerpVectors(nt,Yt,wi),Pt.setXYZ(He,Yt.x,Yt.y,Yt.z)),Wt(et,yn,oi,Rn%Hn,_n-Rn,ae,xt),xt.y/=Ie,xt.transformDirection(c.matrix),wt.fromBufferAttribute(vt,He),q.fromBufferAttribute(Dt,He).sub(b);let ai=wt.dot(q),Bi=xt.dot(q),er=Bi<0?.8*Math.max(0,ai)/(Math.max(0,ai)-Bi):1;wt.lerp(xt,Math.min(we*dn,er)).normalize(),vt.setXYZ(He,wt.x,wt.y,wt.z)}}Pt.needsUpdate=!0}function Lt(){let{position:z,normal:bt,color:Dt}=ot.attributes,{profile:vt,start:Pt,end:Kt}=y,{clamp:se,lerp:jt,smoothstep:Se}=pt,We=T.scale.y;for(let Ie=0;Ie<=8;Ie++){let Oe=Ie*(qe+1),Ne=1-Se(Ie,5,8);b.fromBufferAttribute(z,Oe).add(q.fromBufferAttribute(z,Oe+qe/2)).multiplyScalar(.5);for(let we=0;we<=qe;we++){let _e=Oe+we;Ct.fromBufferAttribute(z,_e).add(at.position);let{x:ze,y:De,z:ke}=Ct,He=Math.max(ke,vt[1].z),W=Nr*Math.acos(1-2*(He-Pt)/(Kt-Pt))/Math.PI,tt=se(Math.floor(W),1,Nr-2),_t=vt[tt],it=vt[tt+1],zt=(He-_t.z)/(it.z-_t.z),ne=jt(_t.width,it.width,zt),ae=jt(_t.depth,it.depth,zt),he=ze/ne,ye=((De-Ks)/We+Ks-jt(_t.height,it.height,zt))/ae,Ze=Math.atan2(ye,he)*Hn/(Math.PI*2)+Hn,Ae=Math.floor(Ze),cn=1+(tt-1)*Hn,dn=cn+Hn;Wt(et,cn,dn,Ae%Hn,Ze-Ae,zt,xt),xt.y/=We,xt.normalize();let Rn=(Math.hypot(he,ye)-1)*Math.min(ne,ae*We)*Math.hypot(xt.x,xt.y)+(ke-He)*xt.z,yn=Ne*(1-Se(Rn,.01,.12));Wt(ut,cn,dn,Ae%Hn,Ze-Ae,zt,Yt),Yt.lerpVectors(nt,Yt,yn),Dt.setXYZ(_e,Yt.x,Yt.y,Yt.z),wt.fromBufferAttribute(bt,_e),q.fromBufferAttribute(z,_e).sub(b).normalize();let oi=Math.max(0,wt.dot(q)),wi=xt.dot(q),ai=wi<0?.9*oi/(oi-wi):1;wt.lerp(xt,Math.min(.97*yn,ai)).normalize(),bt.setXYZ(_e,wt.x,wt.y,wt.z)}}Dt.needsUpdate=!0}function kt(z,bt,Dt,vt){for(let Pt=0;Pt<=qe;Pt++){let[Kt,se]=j_[Pt],jt=Kt*Dt,Se=se*vt;z.setXYZ(bt*(qe+1)+Pt,Bt.x+F.x*jt+lt.x*Se,Bt.y+F.y*jt+lt.y*Se,Bt.z+F.z*jt+lt.z*Se)}}function Et(z,bt){z.attributes.position.needsUpdate=!0,z.computeVertexNormals();let Dt=z.attributes.normal;for(let vt=0;vt<=bt;vt++){let Pt=vt*(qe+1),Kt=Pt+qe;F.fromBufferAttribute(Dt,Pt),lt.fromBufferAttribute(Dt,Kt),F.add(lt).normalize(),Dt.setXYZ(Pt,F.x,F.y,F.z),Dt.setXYZ(Kt,F.x,F.y,F.z)}Dt.needsUpdate=!0,z.computeBoundingSphere()}let Tt=i==="cat",oe=Tt?1.01:.67,Zt=Tt?.75:.98,Vt=Tt?.038:.045,me=Tt?.11:.13,k=new hs(new C,new C(.04,0,Tt?-.33:-.29),new C(Tt?.67:.4,0,Tt?-.55:-.75),new C(Tt?.66:.59,0,Tt?.3:-.7)),Mt=Array.from({length:25},()=>new C),It=Tt?Mt.map(()=>new C):null,qt=Tt?Mt.map(()=>new C):null,At=new Float64Array(Mt.length),ft=new C,Xt=new C,re=new C,Le=new C,Pe=new C,Vn=new Nn,xn=new Nn,gs=0,Zn=0,bi=0,ni=0,$n=0;function En(z){let bt=z*2.05,Dt=Zn-z*1.9,vt=Math.sin(Dt)*bi,Pt=Math.min(1,z/.32),Kt=Tt?.034:.043,se=Kt*(1-Pt*Pt*(3-2*Pt)),jt=Math.max(0,(z-.18)/.82);Bt.set(vt*z*z+$n*jt**3,oe*z*(.12+.88*z)-se,-Zt*Math.sin(bt)),$t.set(2*z*vt-1.9*Math.cos(Dt)*bi*z*z+3*$n*jt**2/.82,oe*(.12+1.76*z)+Kt*6*Pt*(1-Pt)/.32,-2.05*Zt*Math.cos(bt));let Se=1-pt.smoothstep(z,.84,1);return(Tt?.112:.139)*(1-.64*z)*Math.sqrt(Se)}function js(z){Mt[0].copy(It[0]);for(let bt=1;bt<Mt.length;bt++){Le.subVectors(It[bt],It[bt-1]),Pe.subVectors(qt[bt],qt[bt-1]);let Dt=Le.length(),vt=Pe.length();Le.divideScalar(Dt),Pe.divideScalar(vt),Vn.setFromUnitVectors(Le,Pe),xn.identity().slerp(Vn,z);let Pt=pt.lerp(Dt,vt,z);Mt[bt].copy(Mt[bt-1]).addScaledVector(Le.applyQuaternion(xn),Pt)}}function Ti(z){let bt=ot.attributes.position;if(z>0){let Dt=Tt&&z<1;ft.copy(at.position).applyMatrix4(c.matrix);for(let vt=0;vt<=24;vt++){let Pt=vt/24,Kt=En(Pt);k.getPoint(Pt,Xt).add(ft),Xt.x+=bi*.2*Pt*Pt*Math.sin(Zn-Pt),re.copy(Xt).applyQuaternion(a.quaternion).add(a.position);let se=e(re.x,re.z)-a.position.y;Xt.y=pt.lerp(ft.y,se+Kt+.035,pt.smoothstep(Pt,0,.86)),Xt.applyMatrix4(st).sub(at.position);let jt=pt.smoothstep(Pt,0,.24);Dt?(It[vt].copy(Bt),qt[vt].copy(Bt).lerp(Xt,jt)):Mt[vt].copy(Bt).lerp(Xt,z*jt),At[vt]=Kt}Dt&&js(z)}for(let Dt=0;Dt<=24;Dt++){let vt;z>0?(Bt.copy(Mt[Dt]),$t.subVectors(Mt[Math.min(Dt+1,24)],Mt[Math.max(Dt-1,0)]),vt=At[Dt]):vt=En(Dt/24),$t.normalize(),F.crossVectors($t,ct).normalize(),lt.crossVectors($t,F).normalize();let Pt=1-pt.smoothstep(Dt/24,.12,.31);kt(bt,Dt,vt+.011*Pt,vt+.024*Pt)}Et(ot,24),Lt()}let fi=.205,Ni=-.47,xs=Zd(e),pe=new C,_s=new C,tr=[{},{},{},{}],ii=[0,0,0,0],si=new C,P=new C,X=new C,j=new C,J=new C,Z=new C,St=new C,Ut=new C,Ot=new C,Gt=new C,ee=new C,Qt=new C,Nt=new C,de=s&&Array.from({length:Js+1},()=>new C),Me=0,Ee=0,fe=xs.paws,Ce=0,Jt=0,Te=0,le=0,Je=null,An=0,fn=0,kn=0,Fe=null,an=0,tn="",$e=null,Qe=!1,Gn=0,Un=0,ri=0,Tn=new C;function Wo(z){if(!z)return;let{position:bt}=T.geometry.attributes,Dt=1/0;for(let vt=9;vt<=19;vt+=2)for(let Pt of[18,21,24])re.fromBufferAttribute(bt,1+(vt-1)*Hn+Pt),re.y=T.position.y+re.y*T.scale.y,re.applyMatrix4(c.matrix).applyQuaternion(a.quaternion).add(a.position),Dt=Math.min(Dt,re.y-e(re.x,re.z));c.position.y+=z*pt.clamp(.052-Dt,-.085,.18),c.updateMatrix()}function Ki(z,bt,Dt){if(!z.swing)return z.planted?1:Dt;let vt=pt.clamp((bt-z.swing.time)/z.swing.duration,0,1);return 1-(1-Dt)*Math.sin(Math.PI*vt)**2}function Xo(z,bt,Dt,vt){(Dt<0||Fe!==z)&&(Ee=0,Qe=!1,Gn=0);let Pt=Math.max(0,Dt),Kt=Fe===z?z.yaw-an:0,se=Math.atan2(Math.sin(Kt),Math.cos(Kt)),jt=z.mode?.startsWith("fetch"),Se=z.mode==="idle"&&z.manualBrake&&bt.some(_e=>!_e.planted);Qe=z.mode==="sit"&&z.sitting<.075&&(z.manualBrake||bt.some(_e=>!_e.planted))&&(Qe||Pt>0&&Math.abs(se)>.18*Pt);let Ie=z.target||z.speed>.08||Qe;Se?Gn=1:z.mode==="idle"&&!Ie&&!z.calling?(Gn*=Math.exp(-12*Pt),Gn<.002&&(Gn=0)):Gn=0;let Oe=0;if(Ie||Gn){let _e=0,ze=0;bt.forEach((it,zt)=>{let ne=K[zt],ae=ne.side*.27,he=ne.front?.49:-.49,ye=it.x-z.x,Ze=it.z-z.z,Ae=jt?it.planted?1:.35:Ki(it,z.time,.35);_e+=(ye*ae+Ze*he)*Ae,ze+=(ye*he-Ze*ae)*Ae});let De=Math.atan2(ze,_e)-z.yaw,ke=Math.atan2(Math.sin(De),Math.cos(De)),{clamp:He,lerp:W,smoothstep:tt}=pt,_t=.24;if(!vt&&z.mode==="walk"&&z.target&&Pt>0&&Math.abs(ke)>_t){let it=-Math.min(...ii),zt=tt(Math.abs(se)/Pt,1.2,2.8)*(1-tt(z.speed,.015,.05))*tt(it,.02,.055);if(zt>0){let ne=z.yaw+He(ke,-_t,_t),ae=Math.sin(ne),he=Math.cos(ne),ye=0;for(let Ze=2;Ze<K.length;Ze++){let Ae=bt[Ze],cn=Ae.x-z.x,dn=Ae.z-z.z,_n=cn*he-dn*ae-K[Ze].side*fi,Rn=cn*ae+dn*he-Ni;ye=Math.max(ye,Math.hypot(_n,Rn)*Ki(Ae,z.time,.72))}_t=W(_t,.43,zt*tt(ye,.24,.35))}}Oe=He(ke,-_t,_t)*(Ie?1:Gn)}let Ne=(Oe-Ee)*(1-Math.exp(-10*Pt)),we=Math.max(Math.abs(se),3.24*Pt);return Ee+=jt?Ne:pt.clamp(Ne,-we-se,we-se),z.yaw+Ee}function qo(z,bt,Dt,vt){let Pt=Math.max(0,Dt);if(vt||z.mode!=="fetchOut"?$e=null:tn==="fetchThrow"&&($e={startedAt:z.time-Pt,heading:a.rotation.y}),tn=z.mode,!$e)return bt;let Kt=1-pt.smoothstep(z.time-$e.startedAt,.12,.34);if(!Kt)return $e=null,bt;let se=bt-$e.heading,jt=Math.atan2(Math.sin(se),Math.cos(se))*Math.exp(-15*Pt);return $e.heading=bt-jt,bt-jt*Kt}function Yo(z,bt,Dt,vt,Pt){(Fe!==z||vt<0)&&(Un=ri=0,Tn.set(0,0,0),an=z.yaw,Fe=z);let Kt=z.yaw-an;an=z.yaw;let se=Math.abs(Math.atan2(Math.sin(Kt),Math.cos(Kt))),jt=0,Se=0;if(z.mode==="walk"&&z.target&&vt>0&&se>.95*vt){let De=0;for(let He=0;He<K.length;He++){let W=K[He],tt=fe[He],_t=tt.x-z.x,it=tt.z-z.z,zt=(W.front?2:1)*(tt.planted?1:.48);jt+=(Dt*_t-bt*it-W.side*.27)*zt,Se+=(bt*_t+Dt*it-(W.front?.49:-.49))*zt,De+=zt}let ke=Math.max(De,Math.hypot(jt,Se)/.075);jt/=ke,Se/=ke}let We=1-Math.exp(-16*Math.max(0,vt));Un=pt.lerp(Un,jt,We),ri=pt.lerp(ri,Se,We);let{lerp:Ie,smoothstep:Oe}=pt,Ne=0,we=0,_e=0,ze=z.mode==="fetchDeliver"&&!z.fetchBraced&&ii.some(De=>De<-.035);if(!Pt&&ze&&vt>0)we=-.026*(Oe(se/vt,.15,1.65)*(1-Oe(z.speed,.035,.12)));else if(!Pt&&z.calling&&z.mode==="idle"&&vt>0){let ke=(1-.55*Oe(vt,.05,.1))*Oe(se/vt,.18,1.1)*(1-Oe(z.speed,.04,.12));if(ke>0){let He=0,W=0,tt=0,_t=0,it=0;for(let he of fe){let ye=he.x-z.x,Ze=he.z-z.z,Ae=Ki(he,z.time+.026,.08);He+=ye,W+=Ze,tt+=ye*Ae,_t+=Ze*Ae,it+=Ae}let zt=tt/it-He/fe.length,ne=_t/it-W/fe.length,ae=ke*Math.min(.35,.052/Math.max(.052,Math.hypot(zt,ne)));Ne=(Dt*zt-bt*ne)*ae,_e=(bt*zt+Dt*ne)*ae,we=-(Tt?.024:.028)*ke*Math.min(1,fe.length-it)}}else if(!Pt&&vt>0&&(z.mode==="walk"||z.manualBrake)){let De=Oe(se/vt,.18,1.4)*(1-Oe(z.speed,.035,.13));if(De>0){let ke=Math.max(-ii[0]*Ki(fe[0],z.time,.2),-ii[1]*Ki(fe[1],z.time,.2));we=-.032*De*Oe(ke,.022,.084)}}if(Pt)Tn.set(0,0,0);else{let De=1-Math.exp(-22*Math.max(0,vt));Tn.set(Ie(Tn.x,Ne,De),Ie(Tn.y,we,De),Ie(Tn.z,_e,De)),!Ne&&!we&&!_e&&Tn.lengthSq()<1e-10&&Tn.set(0,0,0)}}function Zo(z,bt,Dt,vt){if(vt.fill(0),!s.contains(Dt.x,Dt.z,.2))return;for(let Kt=0;Kt<=Js;Kt++){let se=bt+Kt+Math.floor(Kt/qe),jt=de[Kt].fromBufferAttribute(z,se).applyQuaternion(a.quaternion).add(a.position);vt[Kt]=Math.max(0,(s(jt.x,jt.z)??-1/0)-jt.y)}let Pt=vt[Js]+.0025;for(let[Kt,se,jt]of ty){let Se=de[Kt],We=de[se],Ie=de[jt],Oe=jt===Js,Ne=Oe?ey:tf,we=Oe?.22:1;for(let[_e,ze,De]of Ne){let ke=_e*Se.x+ze*We.x+De*Ie.x,He=_e*Se.z+ze*We.z+De*Ie.z,W=_e*(Se.y+vt[Kt])+ze*(We.y+vt[se])+De*(Ie.y+vt[jt]),tt=(s(ke,He)??-1/0)-W-.0018;if(tt<=0)continue;let _t=De*we,it=_e*_e+ze*ze,zt=tt*_t/(it+De*_t),ne=Oe?Math.min(zt,Pt-vt[jt]):zt,ae=(tt-De*ne)/it;vt[Kt]=Math.min(.05,vt[Kt]+ae*_e),vt[se]=Math.min(.05,vt[se]+ae*ze),vt[jt]=Math.min(.05,vt[jt]+ne)}}}function rl(z,bt,Dt){if(!Dt)return;let vt=qe+1,Pt=z.count-3*vt,{lift:Kt}=Dt;(Dt.x!==bt.x||Dt.y!==bt.y||Dt.z!==bt.z||Dt.yaw!==bt.yaw)&&(Zo(z,Pt,bt,Kt),Object.assign(Dt,{x:bt.x,y:bt.y,z:bt.z,yaw:bt.yaw}));for(let se=Pt;se<z.count;se++){let jt=Math.floor((se-Pt)/vt),Se=(se-Pt)%vt,We=Kt[Math.min(jt*qe+Se%qe,Js)];We>0&&z.setY(se,z.getY(se)+We)}}function zr(z,bt,Dt,vt){let Pt=z.skin.geometry,Kt=Pt.attributes.position,se=Math.sin(bt),jt=Math.cos(bt);Ot.set(se,0,jt),Ot.addScaledVector(Qt,-Ot.dot(Qt)).normalize(),Gt.crossVectors(Qt,Ot).normalize(),Nt.copy(_s).addScaledVector(Qt,$s),Nt.y-=$s,X.copy(Nt).addScaledVector(Ot,-.021).addScaledVector(Qt,.112),si.subVectors(X,pe);let Se=si.length();si.normalize();let We=z.front?1:-1;P.copy(ht).multiplyScalar(We).addScaledVector(si,-We*si.z).normalize(),j.copy(pe).lerp(X,.42).addScaledVector(P,pt.clamp(.25-Se*.17,.09,.16));let Ie=z.front?0:vt;j.z+=.4*Ie,J.copy(X).addScaledVector(Qt,.134),Z.subVectors(j,pe),St.subVectors(J,j),Ut.subVectors(X,J);for(let Oe=0;Oe<=Xc;Oe++){let Ne=Oe/Xc,we=1-Ne;if(Bt.copy(pe).multiplyScalar(we**3).addScaledVector(j,3*Ne*we*we).addScaledVector(J,3*Ne*Ne*we).addScaledVector(X,Ne**3),$t.copy(Z).multiplyScalar(3*we*we).addScaledVector(St,6*we*Ne).addScaledVector(Ut,3*Ne*Ne),Ie>0){let He=Math.PI*Ne,W=Math.sin(He)**2,tt=Math.sin(2*He),_t=(Tt?.086:.103)*z.side,it=.09045,zt=.0369+it*tt,ne=Math.PI*tt;Bt.x+=Ie*W*_t,Bt.z+=Ie*W*zt,$t.x+=Ie*ne*_t,$t.z+=Ie*(ne*zt+W*2*Math.PI*it*Math.cos(2*He))}$t.normalize(),F.crossVectors($t,Gt).normalize(),lt.crossVectors($t,F).normalize();let _e=pt.lerp(.055,z.front?.112:.137,pt.smoothstep(Ne,0,.3)),ze=Ie*(Tt?.03:.039)*pt.smoothstep(Ne,.08,.32)*(1-pt.smoothstep(Ne,.38,.68)),De=pt.lerp(_e,.072,pt.smoothstep(Ne,.28,.94))+ze,ke=.18*Ie*Math.sin(Math.PI*Ne)**.7;kt(Kt,Oe,De*(1-ke),De)}F.copy(Ot),lt.copy(Gt).negate(),jd.forEach(([Oe,Ne,we,_e],ze)=>{Bt.copy(Nt).addScaledVector(Ot,_e).addScaledVector(Qt,Oe),kt(Kt,Xc+1+ze,we,Ne)}),rl(Kt,Dt,z.stoneContact),Et(Pt,$d),dt(Pt,z.front)}function ol(z,bt=!1){let Dt=zn(z.x,z.z),vt=z.time-Me,Pt=Fe!==z||vt<0;Pt&&(Te=le=Jt=0);let Kt=1-Math.exp(-12*Math.max(0,vt));if(Te=pt.lerp(Te,z.affection,Kt),le=pt.lerp(le,z.attention??0,Kt),fe=z.paws??xs.update(z),e!==zn&&(z.paws||n)){for(let ce=0;ce<fe.length;ce++){let ge=fe[ce],be=e(ge.x,ge.z)-zn(ge.x,ge.z);z.paws&&Object.assign(tr[ce],ge,{y:ge.y+be}),n&&(ii[ce]=Math.min(0,be+.008))}z.paws&&(fe=tr)}if(n){let[ce,ge,be,je]=ii,Sn=(ce+ge)/2,ci=(be+je)/2,ys=(ce+be)/2,Ge=(ge+je)/2,Qi=(Sn+ci)/2,vs=Qi<An?22:9,Ms=Je===z&&vt>=0?1-Math.exp(-vs*vt):1;An=pt.lerp(An,Math.max(-.2,Qi),Ms),fn=pt.lerp(fn,pt.clamp(Math.atan2(ci-Sn,.98),-.32,.32),Ms),kn=pt.lerp(kn,pt.clamp(Math.atan2(Ge-ys,.54),-.24,.24),Ms),Je=z}let se=a.rotation.y,jt=qo(z,Xo(z,fe,vt,bt),vt,Pt);(Pt||bt||z.mode?.startsWith("fetch"))&&(Ce=0),Me=z.time;let Se=Math.sin(jt),We=Math.cos(jt);a.position.set(z.x,Dt,z.z),a.rotation.y=jt;let Ie=bt?0:1,Oe=Math.sin(z.time*2.3)*.008*Ie,Ne=Math.min(1,z.speed/1.6),we=z.fetchDip??0,_e=1-we,ze=pt.smoothstep(z.sitting,.005,.995),De=(Tt?.37:.35)*ze;Yo(z,Se,We,vt,bt),c.position.x=Un+Tn.x,c.position.z=ri+Tn.z+(Tt?.224:.216)*ze,c.position.y=Oe*_e-.145*ze-.1*we+Tn.y+.014*Math.cos(z.distance*Math.PI*4/.95)*Ne*Ie+An*_e,c.rotation.x=-De+.026*Ne+.19*we+fn*_e+Tn.z*.65,c.rotation.z=kn*_e-Tn.x*.82,T.scale.y=1+Oe*(.35/.36),c.updateMatrix(),Wo(ze),st.copy(c.matrix).invert();let ke=0,He=0;if(!bt&&z.mode==="walk"&&z.target){let ce=Math.atan2(z.target.x-z.x,z.target.z-z.z),ge=ce-z.yaw,be=ce-jt;ke=pt.clamp(Math.atan2(Math.sin(ge),Math.cos(ge))*.55,-.35,.35),He=le*pt.clamp(Math.atan2(Math.sin(be),Math.cos(be)),-.36,.36)}Ce+=(ke-Ce)*(1-Math.exp(-14*Math.max(0,vt)));let{clamp:W,smoothstep:tt}=pt,_t=z.callGesture,it=0,zt=0,ne=0,ae=0;if(!bt&&_t){let ce=z.time-_t.heardAt,ge=_t.hearingUntil-_t.heardAt,be=Math.max(.1,ge*.62),je=Math.max(.31,ge+.1);it=tt(ce,0,.08)*(1-tt(ce,be,je));let Sn=_t.bearing??(z.target?Math.atan2(z.target.x-z.x,z.target.z-z.z):null);if(Sn!==null){let ys=Sn-jt;zt=Math.atan2(Math.sin(ys),Math.cos(ys)),ne=Math.sin(ys)}let ci=_t.arrivedAt===null?.84:1-tt(z.time-_t.arrivedAt,.44,1.3);!z.target&&_t.bearing!==null&&(ae=W(zt,-.46,.46)*ci),z.target&&(ae=ne*it*.48)}let he=0,ye=0,Ze=0,Ae=0;if(!bt&&Number.isFinite(z.petAt)){let ce=z.time-z.petAt,ge=z.petGesture,be=Number.isFinite(ge?.bearing);if(be){ye=W(Math.sin(ge.bearing-jt),-.92,.92),Ze=tt(ce,.015,.11)*(1-tt(ce,.23,.55));let Sn=tt(ce,.045,.23)*(1-tt(ce,.61,1.18));ae=W(ye*.55,-.39,.39)*Sn,Ae=-.12*ye*Sn}let je=ge?ge.settledAt:z.petAt;if(Number.isFinite(je)){let Sn=z.time-je;he=tt(Sn,be?.14:.045,be?.31:.22)*(1-tt(Sn,.52,.9))}}let cn=0;if(!bt&&z.mode==="idle"&&Number.isFinite(z.deliveryBearing)){let ce=z.time-z.ball.deliveredAt;if(ce<1.1&&z.speed<.08&&fe.every(ge=>ge.planted)){let ge=Math.sin(z.deliveryBearing-jt),be=1-tt(ce,.46,1.1);ae=ge*.43*tt(ce,.09,.32)*be,cn=ge*.15*tt(ce,.02,.16)*be}}Jt=bt?0:pt.lerp(Jt,ae,Kt);let dn=W(Ce*(1-le)+He,-.35,.35),_n=W(dn*(1-it)+Jt,-.48,.48);M.position.set(0,1.08-we*(i==="dog"?.112:.209),.65+we*(i==="dog"?-.023:.077)),M.rotation.y=(_n+Math.sin(z.time*.7)*.07*Ie*(1-Math.min(1,z.speed)))*_e,M.rotation.x=(-Te*.12-le*.17-it*.08+Math.sin(z.time*1.2)*.025*Ie)*_e+.76*we+De*.89-Tn.z*.26,M.rotation.z=(Te*.1+he*.055+Ae)*_e+Tn.x*.32;let Rn=tt(z.ball?.gripBlend??0,.75,1);N.position.y=U-.05*Rn*(1-tt(we,.35,.82)),O(z,we);let yn=z.fetchRecovery&&!bt?B*Math.exp(-16*Math.max(0,vt)):0;if(!bt&&z.ball?.visible&&(z.mode==="fetchPickup"||z.mode==="fetchBack"||z.mode==="fetchDeliver")){let ce=z.ball.gripBlend,ge=.26*tt(ce,.05,.93);if(yn=ge,z.fetchBraced&&z.mode==="fetchPickup"){let be=tt(we,.31,.89)*(1-tt(ce,.06,.88));yn+=(.94-ge)*be}else z.fetchBraced&&z.mode==="fetchDeliver"&&(yn+=(.72-ge)*tt(we,.61,.99))}yn!==B&&(B=yn,w.setJaw(yn),I.visible=yn>.015,v.opacity=yn);let oi=_n*.59,wi=0;cn&&(oi=W(_n*.36+cn,-.23,.23));let ai=z.ball;if(!bt&&ai?.visible&&!ai.carried&&ai.gripBlend<=.45&&z.mode.startsWith("fetch")){let{x:ce,y:ge,z:be}=ai,je=z.mode==="fetchThrow"?ge:r(ce,be)+Xe;M.worldToLocal(V.set(ce,je,be)),V.z>.08&&(oi=pt.clamp(Math.atan2(V.x,V.z)*.55,-.23,.23),wi=pt.clamp(-Math.atan2(V.y,Math.hypot(V.x,V.z))*.52,-.14,.19))}if(Pt||bt)$=Q=0;else{let ce=1-Math.exp(-15*Math.max(0,vt));$=pt.lerp($,oi,ce),Q=pt.lerp(Q,wi,ce)}let Bi=z.time%4.7,er=bt?1:Bi<.16?Math.max(.08,Math.abs(Bi-.08)/.08):1;for(let{eye:ce,lid:ge,globe:be,side:je}of G)ge.visible=he>.91,ce.visible=!ge.visible,ce.scale.y=Math.min(er,1-.91*he),be.rotation.set(Q,$-je*.2,0);if(yt.forEach((ce,ge)=>{let be=ye*(ge?1:-1)>0,je=ye*Ze*(Tt?.32:.21)*(be?1:.42),Sn=ne*(ge?1:-1)>0,ci=ne*it*(Tt?.34:.25)*(Sn?1:.55);ce.rotation.z=(ge?-1:1)*(.1+.025*Math.sin(z.time*1.8+ge)*Ie),ce.rotation.x=Te*.15-le*.23+he*.1-it*(Tt?.18:.13)-Ze*Math.abs(ye)*(be?.1:.032),ce.rotation.y=ci+je}),Zn+=Math.max(0,z.time-gs)*(2.3+Te*5.1),gs=z.time,bi=(.075+Te*.19)*Ie,Pt||bt)$n=0;else if(vt>0){let ce=z.mode==="walk"||z.calling&&z.mode==="idle",ge=jt-se,be=W(Math.atan2(Math.sin(ge),Math.cos(ge))/vt,-3.24,3.24),je=ce?W(be*Vt,-me,me):0;$n=pt.damp($n,je,je?12:16,vt),!je&&Math.abs($n)<1e-4&&($n=0)}if(Pt||bt&&!Tt||ze>=ni)ni=ze;else{let ce=Tt?bt?18:3.9:4.8;ni=pt.damp(ni,ze,ce,Math.max(0,vt)),ni-ze<.001&&(ni=ze)}Ti(ni),K.forEach((ce,ge)=>{let be=fe[ge],je=be.x-z.x,Sn=be.z-z.z;_s.set(We*je-Se*Sn,be.y-Dt,Se*je+We*Sn),n?n(be.x,be.z,ee):ee.set(0,1,0),Qt.set(We*ee.x-Se*ee.z,ee.y,Se*ee.x+We*ee.z),pe.set(ce.side*fi,.69,ce.front?.44:Ni).applyMatrix4(c.matrix);let ci=be.yaw-jt;zr(ce,ci,be,ze),ce.paw.position.copy(_s),ce.paw.rotation.y=ci})}return{group:a,head:M,grip:N,update:ol,get paws(){return fe},get shoreDrop(){return An},unusedGeometries:rt?[rt]:[]}}var Bh=Object.freeze({radiusX:27.5,radiusZ:21.4,walkX:25.8,walkZ:19.9}),h1=Object.freeze({lighthouse:{name:"灯塔海岸",number:"04",x:20,z:-2.5,labelY:8.7,entry:{x:20,z:.65},lead:"走到海风吹来的地方。",text:"白色灯塔守着东边的海岸，蓝灰色灯室里有一盏小小的灯。沿着环岛外路走过来，可以看看海，也可以只是停一会儿。"},grove:{name:"风车林地",number:"05",x:-19,z:1.5,labelY:7.5,entry:{x:-18.65,z:4.3},lead:"风经过的时候，树和风车都会知道。",text:"这里是一片安静的树林，有深浅不同的绿，也有开花的树。风车慢慢转动，小路从树影里穿过去。绕过风车，换个角度看看熟悉的小岛。"},observatory:{name:"海风观星台",number:"06",x:0,z:-15,labelY:5.6,entry:{x:0,z:-11.3},lead:"把目光抬高一点，也许就有新的发现。",text:"沿着北边的小路走到尽头，会遇见一座小小的观星台。白天看海和云，夜晚的故事就先留在想象里。试试俯视和自由视角，看一看这个世界的另一面。"}});var $i=Object.freeze({x:7,z:11.57,radiusX:3.55,radiusZ:1.6,waterY:.25}),d1=Object.freeze({x:7,z:12,w:7.6,d:4.4}),f1=Object.freeze({minX:$i.x-$i.radiusX*1.1,maxX:$i.x+$i.radiusX*1.1,minZ:$i.z-$i.radiusZ*1.1,maxZ:$i.z+$i.radiusZ*1.1,divisions:5});var uy=160,Bo=-2.5,ef=.18,y1=Object.freeze({x:-.9,z:20.2,width:2.2});var No=[.91,.17,.12,.023],Oh=[.035,.018],nf=.17,dy=1.8,fy=No.reduce((i,t)=>i+Math.abs(t),0),py=1+Oh.reduce((i,t)=>i+Math.abs(t),0),v1=py*Math.max(dy,1+fy*(ef+nf))+.005,my=35,gy=2*Math.PI/uy;var M1=`
 const vec2 shoreScale=vec2(${Bh.radiusX},${Bh.radiusZ});
 const float shoreWaterline=${ef};
 float shoreAngle(vec2 p){return dot(p,p)<.00001?0.:atan(-p.y/shoreScale.y,p.x/shoreScale.x);}
 float shoreRim(float a){return 1.+${Oh[0]}*sin(a*3.)+${Oh[1]}*cos(a*5.);}
 float shoreWidth(float a){
   float profile=${No[0]}+${No[1]}*sin(a*4.+.5)+${No[2]}*cos(a*9.-.7)+${No[3]}*sin(a*17.);
   return profile*(1.-.40*exp(-(1.+sin(a))*${my}.));
 }
 float shoreRatio(vec2 p,float a){return length(p/shoreScale)/shoreRim(a);}
 // Follow the beach mesh's waterline chords. Station sets the shallow-water
 // envelope; signed metres keep the crests equally spaced across the shore.
 vec2 shoreWaterOffset(vec2 p,float a,float r,float width){
   float station=(r-1.)/width-shoreWaterline;
   if(abs(station)>=${nf})return vec2(station,station*20.);
   const float stepAngle=${gy};
   float begin=floor(a/stepAngle)*stepAngle,end=begin+stepAngle;
   float r0=shoreRim(begin)*(1.+shoreWaterline*shoreWidth(begin));
   float r1=shoreRim(end)*(1.+shoreWaterline*shoreWidth(end));
   float edgeRadius=r0*r1*sin(stepAngle)/(r1*sin(end-a)+r0*sin(a-begin));
   vec2 start=vec2(cos(begin),-sin(begin))*shoreScale*r0;
   vec2 finish=vec2(cos(end),-sin(end))*shoreScale*r1;
   vec2 edge=finish-start;
   float metres=dot(p-start,normalize(vec2(-edge.y,edge.x)));
   return vec2((length(p/shoreScale)-edgeRadius)/(shoreRim(a)*width),metres);
 }
`;var xy=[{center:[-105,-120],size:[36,22],turn:.35,phase:.6,hills:[[-.32,.12,13,.4,.42],[.3,-.14,10,.38,.47],[-.61,-.28,6,.25,.38]]},{center:[115,80],size:[46,31],turn:-.22,phase:2.48,hills:[[-.27,.29,11.6,.37,.34],[.17,-.17,9.7,.33,.34],[.46,-.41,7.1,.3,.3]]},{center:[80,-150],size:[32,23],turn:-.4,phase:4.2,hills:[[-.39,-.24,9,.38,.47],[.18,.14,13,.42,.45],[.57,-.12,5,.25,.31]]}],qc=64,sf=18,Yc=pt.smoothstep;function rf(i,t,e,n,s){let r=0,o=0;for(let[c,l,h,u,f]of s){let d=(i-c)/u,g=(t-l)/f,x=h*Math.exp(-(d*d+g*g));r+=x,o=Math.max(o,x)}let a=.46*Math.sin(i*19+t*8+n)*Math.cos(t*17-i*6)+.2*Math.sin(t*35+i*13);return Bo-.72+.92*(1-Yc(e,.72,1))+(1-Yc(e,.5,1))*(1.45+.86*o+.14*r+a)}function _y({size:[i,t],phase:e,hills:n}){let s=[0,rf(0,0,0,e,n),0],r=[],o=(x,m)=>1+(x-1)*qc+m%qc;for(let x=1;x<=sf;x++){let m=x/sf;for(let p=0;p<qc;p++){let S=p/qc*Math.PI*2,y=1+.15*Math.sin(S*3+e)+.09*Math.cos(S*5-e)+.035*Math.sin(S*9+e),_=Math.cos(S)*m*y,T=Math.sin(S)*m*y;s.push(_*i,rf(_,T,m,e,n),T*t);let M=o(x,p),w=o(x,p+1);if(x===1)r.push(0,w,M);else{let A=o(x-1,p),E=o(x-1,p+1);r.push(A,E,M,E,w,M)}}}let a=new Be;a.setAttribute("position",new te(s,3)),a.setIndex(r),a.computeVertexNormals();let c=a.getAttribute("normal"),l=new Rt(5465180),h=new Rt(7832699),u=new Rt(8423050),f=new Rt(9344660),d=new Rt,g=[];for(let x=0;x<c.count;x++){let m=s[x*3],p=s[x*3+1]-Bo,S=s[x*3+2],y=.5+.32*Math.sin(m*.42+S*.18+e)+.18*Math.sin(m*.68-S*.59),_=Yc(1-c.getY(x),.1+y*.1,.42),T=1-Yc(p,.2,1.43+y*.66);d.copy(l).lerp(h,.24+y*.52).lerp(u,_*.8).lerp(f,T*.85),g.push(d.r,d.g,d.b)}return a.setAttribute("color",new te(g,3)),a}function of(i){let t=new hn({vertexColors:!0,roughness:1});for(let e of xy){let n=new ue(_y(e),t);n.name="distant-coastal-island",n.position.set(e.center[0],0,e.center[1]),n.rotation.y=e.turn,i.add(n)}}var zo=-.17,Vh=-.35,Br=10.6,Or=7.2,Ji=112,zh=26,Hh=14,yy=8/Hh,{smoothstep:un,lerp:Oo}=pt;function Zc(i){let t=.243+.046*Math.sin(i*3-.8)+.025*Math.cos(i*5+.5)+.013*Math.sin(i*9);return t+.085*(1-un(t,.155,.29))}function $c(i){let t=un(Math.cos(i-.34),.78,1),e=un(Math.cos(i-2.16),.72,1),n=un(Math.cos(i-4.55),.82,1);return .28*t+.29*e+.21*n}function Ho(i,t,e,n){return i+n*t+e*un(n,yy,.82)}function kh(i,t,e,n){let s=un(t,0,1),r=.032*Math.sin(i*6+.6)*Math.sin(t*Math.PI);return Oo(zn(e,n),Vh,s)+r}function Jc(i,t,e=1){let n=Ho(e,Zc(i),$c(i),t),s=Br*Math.cos(i)*n,r=Or*Math.sin(i)*n;return{x:s,y:kh(i,t,s,r),z:r}}function Vo(i,t,e){let n=new Uint8Array(i*i*4);for(let r=0;r<i;r++)for(let o=0;o<i;o++){let a=(r*i+o)*4,c=pt.clamp(t(o/i,r/i),0,255);n[a]=c,n[a+1]=c,n[a+2]=c,n[a+3]=255}let s=new jn(n,i,i);return s.wrapS=s.wrapT=Ci,s.magFilter=mn,s.minFilter=Dn,s.generateMipmaps=!0,s.colorSpace=e,s.needsUpdate=!0,s}function Qs(i,t,e=0,n=0){let s=Math.floor(i),r=Math.floor(t);function o(l,h){e&&(l=pt.euclideanModulo(l,e)),n&&(h=pt.euclideanModulo(h,n));let u=Math.imul(l+1,668265261)^Math.imul(h+1,2246822519);return u=Math.imul(u^u>>>16,2146121005),((u^u>>>15)>>>0)/4294967295}let a=un(i-s,0,1),c=un(t-r,0,1);return Oo(Oo(o(s,r),o(s+1,r),a),Oo(o(s,r+1),o(s+1,r+1),a),c)}function Si(i,t,e,n=e){return Qs(i*e,t*n,e,n)}function af(){let i=new Rt(4945778),t=new Rt(9680550),e=new Rt(11060403),n=new Rt(3497048),s=new Rt(11123651),r=new Rt(12503756),o=new Rt(6258320),a=new Rt(8888231),c=new Rt(6915213),l=new Rt,h=new Rt,u=[],f=[],d=[],g=[],x=Zs[0];function m({x:_,y:T,z:M},w,A,E){let v=Qs(_*.45+1.6,M*.45-2.1),I=Qs(_*1.18-3.45,M*1.18+2.8),B=v*.62+I*.38,N=(I-.5)*.19,U=1-un(((_-1.4)/5.1)**2+((M-1.05)/3.85)**2+N,.12,1.45),R=0;for(let ot of Zi){let gt=((_-ot.x)/(1.15+ot.spread))**2+((M-ot.z)/(.85+ot.spread))**2;R=Math.max(R,1-un(gt+N,.14,1.25))}let D=((_-x.x)/1.48)**2+((M-x.z-x.radius-.36)/1.48)**2,H=1-un(D+N,.15,1.08),O=(Qs(_*.21+8.7,M*.21-3.4)-.5)*.2,G=w+(v-.5)*.083+(I-.5)*.041,V=un(G,.93+O,1.16+O),$=1-un(T+(I-.5)*.055,-.19,.065),Q=Math.max(V,un(A,.25+O,.59+O)),mt=un(Qs(_*.27+7.4,M*.27-5.8),.25,.74),yt=un(E,.04,.24),rt=un(A,.095,.49),Y=rt*Math.max(.22+.71*mt,yt*.9),K=1-un(T,-.151,-.074),at=Math.max(K,Q*(.32+.57*mt));h.copy(r).lerp(a,I*.39).lerp(c,Y).lerp(o,$),l.copy(i).lerp(t,B).lerp(e,U*(.32+.14*v)).lerp(n,R*(.62+.12*I)).lerp(s,H*(.63+.13*I)).lerp(h,Oo(Q,at,rt)),u.push(_,T,M),f.push(l.r,l.g,l.b),d.push(_*.36+v*.13,M*.36+I*.082)}m(Jc(0,0,0),0,0,0);for(let _=1;_<=zh+Hh;_++){let T=Math.min(1,_/zh),M=Math.max(0,(_-zh)/Hh);for(let w=0;w<Ji;w++){let A=w/Ji*Math.PI*2,E=Zc(A),v=$c(A),I=Ho(T,E,v,M),B=Br*Math.cos(A)*I,N=Or*Math.sin(A)*I;m({x:B,y:kh(A,M,B,N),z:N},I,M,v);let U=1+(_-1)*Ji+w,R=1+(_-1)*Ji+(w+1)%Ji;_===1?g.push(0,R,U):g.push(U-Ji,R-Ji,U,R-Ji,R,U)}}let p=new Be;p.setAttribute("position",new te(u,3)),p.setAttribute("color",new te(f,3)),p.setAttribute("uv",new te(d,2)),p.setIndex(g),p.computeVertexNormals();let S=Vo(256,(_,T)=>{let M=_+(Si(_,T,11)-.5)*.032,w=Si(M,T,86,46),A=Si(_,T,109);return 207+20*Si(_,T,27)+16*w+12*A},en),y=new ue(p,new hn({vertexColors:!0,map:S,roughness:.96}));return y.receiveShadow=!0,y}function cf(i){let{geometry:t}=i,e=t.getAttribute("position"),n=t.index.array;t.computeBoundingBox();let{min:s,max:r}=t.boundingBox,o=Math.floor(s.x),a=Math.floor(s.z),c=Math.floor(r.x)-o+1,l=Math.floor(r.z)-a+1,h=Array.from({length:l*c},()=>[]);for(let d=0;d<n.length;d+=3){let g=n[d],x=n[d+1],m=n[d+2],p=e.getX(g),S=e.getY(g),y=e.getZ(g),_=e.getX(x),T=e.getZ(x),M=e.getX(m),w=e.getZ(m),A=_-p,E=T-y,v=M-p,I=w-y,B=1/(A*I-E*v),N={x:p,y:S,z:y,abX:A,abZ:E,acX:v,acZ:I,inverseArea:B,abY:e.getY(x)-S,acY:e.getY(m)-S};for(let U=Math.floor(Math.min(y,T,w))-a;U<=Math.floor(Math.max(y,T,w))-a;U++)for(let R=Math.floor(Math.min(p,_,M))-o;R<=Math.floor(Math.max(p,_,M))-o;R++)h[U*c+R].push(N)}function u(d,g){let x=Math.floor(d)-o,m=Math.floor(g)-a;if(x>=0&&x<c&&m>=0&&m<l)for(let p of h[m*c+x]){let S=d-p.x,y=g-p.z,_=(S*p.acZ-y*p.acX)*p.inverseArea,T=(p.abX*y-p.abZ*S)*p.inverseArea;if(_>=-1e-8&&T>=-1e-8&&_+T<=1+1e-8)return p.y+_*p.abY+T*p.acY}return Vh}function f(d,g,x){if((d/Br)**2+(g/Or)**2<.985**2)return x.set(0,1,0);let m=.065;return x.set(u(d-m,g)-u(d+m,g),2*m,u(d,g-m)-u(d,g+m)).normalize()}return{heightAt:u,upAt:f}}var vy=`
  #include <fog_pars_vertex>
  varying vec3 vWaterPoint;
  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vWaterPoint = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,My=`
  #include <fog_pars_fragment>
  uniform sampler2D uShoreDepth;
  uniform vec2 uShoreHalfSize;
  uniform float uWaterTime;
  uniform vec3 uShallow;
  uniform vec3 uDeep;
  uniform vec3 uBed;
  uniform vec3 uSkyLow;
  uniform vec3 uSkyHigh;
  varying vec3 vWaterPoint;

  float visibleWave(float phase) {
    return 1.0 - smoothstep(0.20, 1.25, fwidth(phase));
  }

  void main() {
    vec2 ground = vWaterPoint.xz;
    vec2 shelfUV = ground / (uShoreHalfSize * 2.0) + vec2(0.5);
    vec3 shelf = texture2D(uShoreDepth, shelfUV).rgb;
    float depth = shelf.r;

    float warp = sin(dot(ground, vec2(0.43, 0.53)) + uWaterTime * 0.21);
    float shear = sin(dot(ground, vec2(-0.56, 0.35)) - uWaterTime * 0.18);
    float swell = dot(ground, vec2(1.71, 2.57)) + 1.94 * warp + 0.72 * shear - uWaterTime * 0.89;
    float crossWave = dot(ground, vec2(-2.24, 3.75)) + 1.46 * shear - 0.91 * warp + uWaterTime * 0.67;
    float ripple = dot(ground, vec2(4.41, -5.37)) + 0.44 * warp - uWaterTime * 1.23;
    // Remove each wave as its own crests converge at the horizon.
    float swellWeight = visibleWave(swell);
    float crossWeight = visibleWave(crossWave);
    float rippleWeight = visibleWave(ripple);
    vec2 tilt = vec2(0.022, 0.029) * swellWeight * cos(swell)
      + vec2(-0.032, 0.032) * crossWeight * cos(crossWave)
      + vec2(0.012, -0.016) * rippleWeight * cos(ripple);
    vec3 normal = normalize(vec3(tilt.x, 1.0, tilt.y));
    vec3 view = normalize(cameraPosition - vWaterPoint);
    vec3 reflected = reflect(-view, normal);
    vec3 refracted = refract(-view, normal, 0.75);
    // At grazing angles many wave slopes contribute to the same reflection footprint.
    float reflectionDetail = mix(0.18, 1.0, smoothstep(0.09, 0.59, view.y));
    float facing = clamp(mix(view.y, dot(normal, view), reflectionDetail), 0.0, 1.0);
    float skyHeight = mix(view.y, reflected.y, reflectionDetail);
    vec3 sky = mix(uSkyLow, uSkyHigh, smoothstep(0.02, 0.78, skyHeight));
    float reflection = 0.028 + 0.60 * pow(1.0 - facing, 4.35);

    // Looking through more water softens gravel and hides it below the shelf.
    float opticalDepth = depth / max(0.64, -refracted.y);
    float throughWater = 0.77 * exp(-6.4 * opticalDepth) * (1.0 - smoothstep(0.19, 0.39, depth));
    float shelfTint = depth * mix(0.87, 1.14, shelf.b);
    vec3 below = mix(uShallow, uDeep, smoothstep(0.075, 0.605, shelfTint));
    float swellLight = sin(swell), crossLight = sin(crossWave);
    float litGrains = smoothstep(0.49, 0.87, (swellLight * 0.5 + 0.5) * (crossLight * 0.5 + 0.5));
    float floorLight = 1.0 + 0.13 * litGrains * swellWeight * crossWeight * smoothstep(0.008, 0.065, depth);
    vec3 bed = uBed * mix(0.83, 1.12, shelf.g) * mix(0.85, 1.08, shelf.b) * floorLight;
    below = mix(below, bed, throughWater);
    vec3 color = mix(below, sky, reflection);
    float waveLight = swellWeight * swellLight * 0.010
      + crossWeight * crossLight * 0.016
      + rippleWeight * sin(ripple) * 0.009;
    float waveVisibility = mix(0.39, 1.0, reflectionDetail) * mix(0.45, 1.0, smoothstep(0.10, 0.68, depth));
    color *= 1.0 + waveLight * waveVisibility;
    vec3 halfLight = normalize(view + vec3(-0.38, 0.81, 0.46));
    float sunFacing = mix(halfLight.y, dot(normal, halfLight), reflectionDetail);
    float sun = pow(max(sunFacing, 0.0), 28.0);
    float glow = sun * 0.071 + sun * sun * sun * 0.042 * crossWeight;
    color = mix(color, uSkyLow, glow);

    gl_FragColor = vec4(color, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;function Ey(i,t){let n=new Uint8Array(65536);for(let r=0;r<128;r++){let o=((r+.5)/128*2-1)*t.y;for(let a=0;a<128;a++){let c=((a+.5)/128*2-1)*t.x,l=Math.atan2(o/Or,c/Br),h=Math.hypot(c/Br,o/Or),u=Zc(l),f=$c(l),d=Ho(1,u,f,1),g=i?i(c,o):Sy(c,o,l,h,u,f,d),x=2.8+1.7*un(f,.02,.26),m=Math.max(0,zo-g)+x*Math.max(0,h-d),p=Qs(c*2.6+4.2,o*2.6-6.4),S=Qs(c*.37-3.5,o*.37+7.1),y=(r*128+a)*4;n[y]=Math.round(Math.min(1,m)*255),n[y+1]=Math.round(p*255),n[y+2]=Math.round(S*255),n[y+3]=255}}let s=new jn(n,128,128);return s.magFilter=s.minFilter=mn,s.needsUpdate=!0,s}function Sy(i,t,e,n,s,r,o){if(n<=1)return zn(i,t);if(n>=o)return Vh;let a=0,c=1;for(let l=0;l<12;l++){let h=(a+c)*.5;Ho(1,s,r,h)<n?a=h:c=h}return kh(e,(a+c)*.5,i,t)}function by(i,t){let e=[],n=[],s=[],r=Ji*2,o=[.008,.034,.063,.107,.169,.202,.252];for(let h=0;h<r;h++){let u=h/r*Math.PI*2,f=Zc(u),d=$c(u),g=.48,x=1;for(let M=0;M<12;M++){let w=(g+x)*.5,A=Jc(u,w);(t?t(A.x,A.z):A.y)>zo?g=w:x=w}let m=un(.62+.26*Math.sin(u*13-1)+.17*Math.cos(u*22),.3,.85),p=un(.48+.33*Math.cos(u*17+.6)+.14*Math.sin(u*29),.27,.85),S=Br*Math.cos(u),y=Or*Math.sin(u),_=Ho(1,f,d,x)+.014/Math.hypot(S,y),T=f*(1+.18*Math.sin(u*11));for(let M of o){let w=_+M*T;e.push(S*w,zo+.004,y*w),n.push(m,p,M)}for(let M=0;M<o.length-1;M++){let w=h*o.length+M,A=(h+1)%r*o.length+M;s.push(w,A,w+1,A,A+1,w+1)}}let a=new Be;a.setAttribute("position",new te(e,3)),a.setAttribute("foamProfile",new te(n,3)),a.setIndex(s);let c=new qn({fog:!0,transparent:!0,depthWrite:!1,uniforms:{...Lo.clone(Ht.fog),uWaterTime:i,uFoamColor:{value:new Rt(14544113)}},vertexShader:`
      #include <fog_pars_vertex>
      attribute vec3 foamProfile;
      varying vec2 vGround;
      varying vec3 vFoam;
      void main() {
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vGround = position.xz;
        vFoam = foamProfile;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }
    `,fragmentShader:`
      #include <fog_pars_fragment>
      uniform float uWaterTime;
      uniform vec3 uFoamColor;
      varying vec2 vGround;
      varying vec3 vFoam;
      void main() {
        float spacing = 0.55 + 0.24 * sin(dot(vGround, vec2(3.28, 2.17)) - uWaterTime * 0.53)
          + 0.17 * cos(dot(vGround, vec2(-7.18, 4.83)) + uWaterTime * 0.29);
        float phase = uWaterTime * 1.23 + dot(vGround, vec2(0.77, 0.52));
        float wash = 0.019 * sin(phase) + 0.006 * sin(phase * 1.7 + dot(vGround, vec2(1.38, -0.49)));
        // Move the crest across the shelf instead of pulsing at a fixed radius.
        float crest = 1.0 - smoothstep(0.006, 0.029, abs(vFoam.z - (0.047 + wash)));
        float trace = 1.0 - smoothstep(0.003, 0.032, abs(vFoam.z - (0.188 + wash * 0.71)));
        float edge = smoothstep(0.008, 0.021, vFoam.z) * (1.0 - smoothstep(0.218, 0.252, vFoam.z));
        float opacity = edge * (0.41 * vFoam.x * crest * smoothstep(0.34, 0.77, spacing)
          + 0.15 * vFoam.y * trace * smoothstep(0.30, 0.85, spacing));
        float resolved = 1.0 - smoothstep(0.025, 0.080, fwidth(vFoam.z));
        gl_FragColor = vec4(uFoamColor, opacity * resolved);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }
    `}),l=new ue(a,c);return l.name="pet-waterline",l}function lf(i){let t=new Ns(180,180,64,64),e=t.attributes.position;for(let c=0;c<e.count;c++){let l=e.getX(c),h=-e.getY(c),u=l*Math.abs(l)/90,f=h*Math.abs(h)/90;e.setXY(c,u,-f)}let n=new Ft(18.8,13.4),s=Ey(i,n),r={value:0},o=new qn({fog:!0,uniforms:{...Lo.clone(Ht.fog),uShoreDepth:{value:s},uShoreHalfSize:{value:n},uWaterTime:r,uShallow:{value:new Rt(7514287)},uDeep:{value:new Rt(3434123)},uBed:{value:new Rt(8756645)},uSkyLow:{value:new Rt(11848667)},uSkyHigh:{value:new Rt(7642305)}},vertexShader:vy,fragmentShader:My}),a=new ue(t,o);return a.name="pet-ocean",a.rotation.x=-Math.PI/2,a.position.y=zo,{mesh:a,waterline:by(r,i),textures:[s],motionTime:r,update(c){r.value+=c}}}function hf(i){let t=new Bn(78,32,24),e=t.attributes.position,n=new Rt(7774149),s=new Rt,r=[];for(let c=0;c<e.count;c++)s.copy(i).lerp(n,un(e.getY(c)/78,.025,.68)),r.push(s.r,s.g,s.b);t.setAttribute("color",new te(r,3));let o=new ue(t,new Qn({side:wn,vertexColors:!0,depthWrite:!1,fog:!1,toneMapped:!1}));o.renderOrder=-1;let a=new ln;return of(a),a.rotation.y=-.37,a.scale.set(.35,.26,.35),a.position.y=zo-Bo*a.scale.y,a.children[0].material.color.set(9679811),{sky:o,distant:a}}var Kc={x:.27,z:.12,rate:.75,amount:.29},Qc={x:.62,z:.29,rate:1.34,amount:.11},uf=Object.freeze({x:Math.cos(.42),z:Math.sin(.42)});var df=`
float coastalBreeze(vec2 ground, float time){
 return ${.57}+${Kc.amount}*sin(time*${Kc.rate}-ground.x*${Kc.x}-ground.y*${Kc.z})
  +${Qc.amount}*sin(time*${Qc.rate}-ground.x*${Qc.x}-ground.y*${Qc.z});
}
const vec3 coastalBreezeDirection=vec3(${uf.x},0.,${uf.z});
`;var Ty=[[-8,1.2,.83,.5,16,.9],[-7.4,3.8,.93,.51,13,.73],[-5.9,4.9,.72,.53,14,.89],[-3,5.1,1.27,.56,16,.79],[-1.9,-4.5,1.26,.61,18,.94],[1.7,5.6,1.01,.47,16,1.02],[4.2,4.7,1.05,.53,12,.76],[6.3,3.8,1.11,.49,16,.82],[8,2.1,.76,.62,16,.87],[8.7,-.6,.89,.78,14,.8],[6.5,-3.8,1.31,.57,16,.86],[1.9,-5.7,1.18,.51,13,.94],[-6.9,-3.4,.65,.5,10,.6],[-2.5,2.65,1.15,.7,13,.43],[1.9,2.78,1.04,.61,12,.42],[2.2,-.28,1.11,.71,12,.4],[4.1,-1.9,1.3,.78,12,.55],[-2.2,-1.1,.88,.61,11,.41]],Gh=[5733229,6918518,7903872,9087373,6326147],ff=.044,wy=xe.project_vertex.replace("gl_Position =",`mvPosition.xyz += (viewMatrix * vec4(meadowBend, 0.)).xyz;
gl_Position =`),Ay=xe.worldpos_vertex.replace("worldPosition = modelMatrix * worldPosition;",`worldPosition = modelMatrix * worldPosition;
worldPosition.xyz += meadowBend;`);function ko(i){let t=Math.imul(i+79,73244475);return t=Math.imul(t^t>>>16,73244475),((t^t>>>16)>>>0)/4294967295}function Ry(i){let t=[],e=[],n=[];function s(a,c,l,h,u,f){t.push(a,c,l),e.push(h,u,f)}function r(a,c,l,h,u,f){let d=t.length/3,g=Math.sin(f),x=Math.cos(f);for(let m of[0,.39,.74]){let p=u*m*m,S=l*(1-m*.91),y=.63+.37*m,_=i?y*.23:y,T=i?y*.4:y,M=i?y*.33:y;s(a+p*g-S*x,m*h,c+p*x+S*g,_,T,M),s(a+p*g+S*x,m*h,c+p*x-S*g,_,T,M)}s(a+u*g,h,c+u*x,i?.23:1,i?.4:1,i?.33:1),n.push(d,d+1,d+2,d+1,d+3,d+2,d+2,d+3,d+4,d+3,d+5,d+4,d+4,d+5,d+6)}if(i){r(0,0,.008,.24,0,0),r(0,0,.008,.24,0,Math.PI*.5);let a=t.length/3;s(0,.239,0,.92,.99,1);for(let c=0;c<5;c++){let l=c*Math.PI*2/5,h=Math.sin(l),u=Math.cos(l),f=t.length/3;s(h*.029-u*.013,.245,u*.029+h*.013,.79,.92,.96),s(h*.046,.254,u*.046,.93,.99,1),s(h*.029+u*.013,.247,u*.029-h*.013,.81,.94,.98),n.push(a,f,f+1,a,f+1,f+2)}}else r(-.037,-.018,.018,.21,.081,-1.1),r(.003,.006,.019,.28,.078,.2),r(.033,.015,.015,.18,.082,1.28),r(-.011,.027,.014,.17,.069,2.65);let o=new Be;return o.setAttribute("position",new te(t,3)),o.setAttribute("color",new te(e,3)),o.setIndex(n),o.computeVertexNormals(),o}function pf(i,t,e={value:0}){let n=[],s=[];Ty.forEach(([l,h,u,f,d,g],x)=>{for(let m=0;m<d;m++){let p=x*32+m,S=m*2.39996+x*.66+(ko(p)-.5)*.61,y=Math.sqrt((m+.25)/d)*(.64+ko(p+611)*.36),_=l+Math.cos(S)*y*u,T=h+Math.sin(S)*y*f;if(!t(_,T))continue;let M=.64+ko(p+239)*.48,w=g*(.62+ko(p+325)*.52);n.push({x:_,z:T,angle:S,width:M,tall:w,hue:ko(p+413)});let A=_+.075,E=T-.035;g>.78&&m%6===x%6&&t(A,E)&&s.push({x:A,z:E,angle:S,width:.72,tall:w*.86,hue:0})}});let r=new ln,o=new on,a=new Rt,c=new hn({vertexColors:!0,side:Yn,roughness:.98});c.onBeforeCompile=l=>{l.uniforms.uMeadowTime=e,l.vertexShader=`uniform float uMeadowTime;
`+df+l.vertexShader,l.vertexShader=l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 meadowBend = vec3(0.);
#ifdef USE_INSTANCING
  vec2 root = (modelMatrix * instanceMatrix[3]).xz;
  float plantScale = length(mat3(modelMatrix) * instanceMatrix[1].xyz);
  // The root stays planted. All petals and the top of the stem travel together.
  float bend = smoothstep(0., 0.238, position.y);
  float travel = ${ff} * mix(0.52, 1., smoothstep(0.28, 1., plantScale));
  meadowBend = coastalBreezeDirection * (travel * bend * coastalBreeze(root, uMeadowTime));
#endif`).replace("#include <project_vertex>",wy).replace("#include <worldpos_vertex>",Ay)},c.customProgramCacheKey=()=>"pet-meadow-breeze";for(let[l,h]of[[n,!1],[s,!0]]){let u=new Ii(Ry(h),c,l.length);u.name=h?"meadow-flowers":"meadow-tufts",u.receiveShadow=!0,l.forEach(({x:f,z:d,angle:g,width:x,tall:m,hue:p},S)=>{o.position.set(f,i(f,d)-.01,d),o.rotation.y=g,o.scale.set(x,m,x),o.updateMatrix(),u.setMatrixAt(S,o.matrix),h||u.setColorAt(S,a.setHex(Gh[Math.floor(p*Gh.length)%Gh.length]))}),u.computeBoundingSphere(),u.boundingSphere.radius+=ff,r.add(u)}return r}function mf(i,t,e){let n=new ln;n.name="island-cabin",n.position.set(i,t,e);let s=(N,U=.88)=>new hn({color:N,roughness:U}),r=s(14214376),o=s(10531258),a=s(4415349),c=s(3560295),l=s(8559526),h=s(2706531),u=s(4221313),f=s(11585998,.33),d=Vo(128,(N,U)=>225+22*Si(N,U,36,7)+8*Si(N,U,83,35),en);r.map=h.map=u.map=d;let g=new ls;function x(N,U,R,D,H,O,G,V,$=!1){let Q=new ue(g,U);return Q.scale.set(O,G,V),Q.position.set(R,D,H),Q.castShadow=$,Q.receiveShadow=!0,N.add(Q),Q}let m=1.03,p=new Di().moveTo(-1.32,0).lineTo(1.32,0).lineTo(1.32,1.86).lineTo(0,2.54).lineTo(-1.32,1.86).closePath(),S=new ue(new Fs(p,{depth:m*2,bevelThickness:.035,bevelSize:.035,bevelSegments:2}),r);S.position.z=-m,S.castShadow=S.receiveShadow=!0,n.add(S),x(n,o,0,.025,0,2.72,.15,2.12,!0);for(let N of[-1,1]){x(n,l,N*1.3,.98,m+.047,.11,1.74,.1);for(let U of[.3,.48,.66,.84,1.54,1.72])x(n,l,N*.9,U,m+.036,.71,.012,.035);x(n,h,N*.91,1.19,m+.057,.57,.53,.07),x(n,f,N*.91,1.19,m+.096,.46,.41,.025),x(n,l,N*.91,1.19,m+.117,.026,.43,.022),x(n,l,N*.91,1.19,m+.117,.46,.023,.022),x(n,o,N*.91,.91,m+.113,.62,.06,.22)}let y=1.53,_=.79,T=1.81,M=Math.atan2(_,y),w=Math.hypot(y,_);for(let N of[-1,1]){let U=x(n,a,N*y/2,T+_/2,0,w,.1,2.52,!0);U.rotation.z=-N*M;for(let R of[-.95,-.47,0,.47,.95]){let D=x(n,c,N*y/2,T+_/2+.059,R,w-.04,.019,.027);D.rotation.z=U.rotation.z}}x(n,c,0,T+_+.044,0,.13,.09,2.54,!0),x(n,o,.76,2.46,-.52,.29,.58,.3,!0),x(n,c,.76,2.77,-.52,.37,.08,.37,!0);let A=new Di().moveTo(-.42,0).lineTo(.42,0).lineTo(.42,1.03).quadraticCurveTo(.42,1.49,0,1.49).quadraticCurveTo(-.42,1.49,-.42,1.03).closePath(),E=new vo(A,12),v=new ue(E,l);v.position.set(0,.118,m+.047),v.scale.set(1.17,1.05,1),n.add(v);let I=new ue(E,h);I.name="cabin-door",I.position.set(0,.129,m+.06),I.receiveShadow=!0,n.add(I);for(let N of[-.21,0,.21])x(I,u,N,.57,.009,.014,1.11,.014);x(I,u,0,.25,.016,.69,.06,.022);let B=new ue(new Bn(.046,14,9),s(13031385,.32));return B.position.set(.25,.72,.045),I.add(B),x(n,o,0,.057,1.37,1.19,.138,.67,!0),x(n,o,0,.03,1.94,1.26,.103,.53),x(n,o,0,.012,2.35,1.32,.061,.32),{house:n,door:I}}function gf({positions:i,indices:t}){let e=new Map,n=.5,s=(f,d)=>f+","+d,r=1/0,o=-1/0,a=1/0,c=-1/0;for(let f=0;f<t.length;f+=3){let d=t[f]*3,g=t[f+1]*3,x=t[f+2]*3,m=Math.min(i[d],i[g],i[x]),p=Math.max(i[d],i[g],i[x]),S=Math.min(i[d+2],i[g+2],i[x+2]),y=Math.max(i[d+2],i[g+2],i[x+2]);r=Math.min(r,m),o=Math.max(o,p),a=Math.min(a,S),c=Math.max(c,y);for(let _=Math.floor(m/n);_<=Math.floor(p/n);_++)for(let T=Math.floor(S/n);T<=Math.floor(y/n);T++){let M=s(_,T);e.has(M)||e.set(M,[]),e.get(M).push(f)}}function l(f,d){if(f<r||f>o||d<a||d>c)return null;let g=e.get(s(Math.floor(f/n),Math.floor(d/n)));if(!g)return null;let x=-1/0;for(let m of g){let p=t[m]*3,S=t[m+1]*3,y=t[m+2]*3,_=i[p],T=i[p+2],M=i[S],w=i[S+2],A=i[y],E=i[y+2],v=(w-E)*(_-A)+(A-M)*(T-E);if(Math.abs(v)<1e-12)continue;let I=((w-E)*(f-A)+(A-M)*(d-E))/v,B=((E-T)*(f-A)+(_-A)*(d-E))/v,N=1-I-B;Math.min(I,B,N)>=-1e-7&&(x=Math.max(x,I*i[p+1]+B*i[S+1]+N*i[y+1]))}return x===-1/0?null:x}let h=new Uint32Array(t.length/3),u=0;return l.contains=(f,d,g=0)=>{if(g<=0)return l(f,d)!==null;if(f+g<r||f-g>o||d+g<a||d-g>c)return!1;u=u+1>>>0,u||(h.fill(0),u=1);let x=g*g;for(let m=Math.floor((f-g)/n);m<=Math.floor((f+g)/n);m++)for(let p=Math.floor((d-g)/n);p<=Math.floor((d+g)/n);p++){let S=e.get(s(m,p));if(S)for(let y of S){let _=y/3;if(h[_]===u)continue;h[_]=u;let T=t[y]*3,M=t[y+1]*3,w=t[y+2]*3,A=i[T],E=i[T+2],v=i[M],I=i[M+2],B=i[w],N=i[w+2],U=(v-A)*(N-E)-(I-E)*(B-A);if(Math.abs(U)>1e-12){let R=((v-f)*(N-d)-(I-d)*(B-f))/U,D=((B-f)*(E-d)-(N-d)*(A-f))/U,H=1-R-D;if(Math.min(R,D,H)>=-1e-7)return!0}for(let R=0;R<3;R++){let D=t[y+R]*3,H=t[y+(R+1)%3]*3,O=i[H]-i[D],G=i[H+2]-i[D+2],V=Math.max(0,Math.min(1,((f-i[D])*O+(d-i[D+2])*G)/(O*O+G*G||1)));if((f-i[D]-O*V)**2+(d-i[D+2]-G*V)**2<=x)return!0}}}return!1},l}var jc=24,xf=[[.42,.04],[.65,.038],[.83,.033],[.93,.023],[.987,.008],[1,-.016]],Wh=[[.72,.28],[.94,.23],[1.02,.14],[1.11,.055],[1.25,0]],_f=[10926787,8953772,10269375,8560042,10598079],{smoothstep:Cy}=pt,yf=20,Py=[.18,.32,.46,.58,.7,.84].flatMap(i=>{let t=Xe*i,e=Math.sqrt(Xe**2-t**2)-Xe;return Array.from({length:yf},(n,s)=>{let r=s*Math.PI*2/yf;return{x:Math.cos(r)*t,z:Math.sin(r)*t,offset:e}})});function vf(i,t,e){for(let n=0;n<jc;n++){let s=(n+1)%jc,r=t+1+n*e,o=t+1+s*e;i.push(t,o,r);for(let a=0;a<e-1;a++){let c=r+a,l=o+a;i.push(c,l,c+1,l,l+1,c+1)}}}function Mf(i,t){let e=i.z+i.radius+.6,n=new hs(new C(i.x,0,e),new C(i.x,0,e+.7),new C(-3.6,0,.28),new C(0,0,0)),s=[],r=[],o=[],a=[],c=[],l=[],h=[],u=[],f=new Rt;for(let A=0;A<12;A++){let Q=function(yt,rt,Y){let K=yt*D*Math.cos(Y),at=yt*H*Math.sin(Y),ot=v+U*K+R*at,gt=I-R*K+U*at,Bt=.0032*yt*Math.sin(Y*2+O);r.push(ot,t(ot,gt)+rt*G+Bt,gt);let F=(1-.22*(1-Cy(rt,-.016,.031)))*(.99+.048*yt*Math.sin(Y*3-O));o.push(f.r*F,f.g*F,f.b*F),a.push(K/D*.61+.39*A,at/H*.73+.57*A)},mt=function(yt,rt,Y){let K=yt*D*Math.cos(Y),at=yt*H*Math.sin(Y),ot=v+U*K+R*at+.012,gt=I-R*K+U*at-.016;l.push(ot,t(ot,gt)+.004,gt),h.push(1,1,1,rt)},E=A/11,{x:v,z:I}=n.getPointAt(E),B=n.getTangentAt(E),N=Math.atan2(B.x,B.z)+Math.sin(A)*.12,U=Math.cos(N),R=Math.sin(N),D=.38+Math.sin(A*2.1)*.031,H=A===0?.32:.228+Math.sin(A*1.1)*.018,O=A*2.13+.4,G=1+.071*Math.sin(O),V=r.length/3,$=l.length/3;f.setHex(_f[A%_f.length]),s.push({x:v,z:I,width:D}),Q(0,.041,0),mt(0,Wh[0][1],0);for(let yt=0;yt<jc;yt++){let rt=yt/jc*Math.PI*2,Y=.982+.038*Math.sin(rt*3+O)+.015*Math.cos(rt*5-O);for(let[K,at]of xf)Q(K*Y,at,rt);for(let[K,at]of Wh)mt(K*Y,at,rt)}vf(c,V,xf.length),vf(u,$,Wh.length)}let d=new Be;d.setAttribute("position",new te(r,3)),d.setAttribute("color",new te(o,3)),d.setAttribute("uv",new te(a,2)),d.setIndex(c),d.computeVertexNormals();let g=Vo(128,(A,E)=>{let v=Si(A,E,9,15),I=Si(A,E,48,55),B=Si(A,E+.12*(v-.5),18,38);return 193+29*v+23*B+13*I},en),x=new ue(d,new hn({vertexColors:!0,map:g,bumpMap:g,bumpScale:.008,roughness:.96}));x.name="pet-path-stones",x.receiveShadow=!0;let m=new Be;m.setAttribute("position",new te(l,3)),m.setAttribute("color",new te(h,4)),m.setIndex(u);let p=new ue(m,new Qn({color:2111032,vertexColors:!0,transparent:!0,depthWrite:!1}));p.name="pet-path-contact";let S=gf({positions:d.attributes.position.array,indices:d.index.array}),y=(A,E)=>Math.max(t(A,E),S(A,E)??-1/0),_,T,M;function w(A,E){if(A===_&&E===T)return M;let v=y(A,E);for(let I of Py)v=Math.max(v,y(A+I.x,E+I.z)+I.offset);return _=A,T=E,M=v,v}return{stones:x,contact:p,placements:s,stoneHeightAt:S,heightAt:y,ballSupportHeightAt:w,keepsGrassClear:(A,E)=>!s.some(v=>Math.hypot(A-v.x,E-v.z)<v.width+.16)}}var Ef=[{width:1,height:.84,depth:.96,leaves:6065281,bark:6848135},{width:.85,height:.98,depth:.87,leaves:5011837,bark:5797250},{width:.93,height:.91,depth:1,leaves:8826273,bark:7834772}],tl=6,Sf=3,{smoothstep:el}=pt;function bf(i,t,e){return .97+.058*Math.sin(i*5.6+t*2.1)*Math.cos(e*6.4-t*1.9)+.032*Math.cos(e*9.4+i*5.1-t*3.2)}function Tf(i,t,e,n=!1){let s=i.getAttribute("normal"),r=new C,o=new C;for(let a=0;a<e;a++){let c=a*(t+1),l=c+t;if(r.fromBufferAttribute(s,c),n&&(a===0||a===e-1)){for(let h=c+1;h<=l;h++)r.add(o.fromBufferAttribute(s,h));r.normalize();for(let h=c;h<=l;h++)s.setXYZ(h,r.x,r.y,r.z)}else r.add(o.fromBufferAttribute(s,l)).normalize(),s.setXYZ(c,r.x,r.y,r.z),s.setXYZ(l,r.x,r.y,r.z)}}function Iy(){let i=new Bn(1,16,9),t=i.getAttribute("position"),e=new gn,n=new C,s=0;for(let f=0;f<t.count;f++)n.fromBufferAttribute(t,f).multiplyScalar(bf(n.x,n.y,n.z)),e.expandByPoint(n),s=Math.max(s,n.length());i.dispose();let r=20,o=11,a=new Bn(1,r,o),c=a.getAttribute("position"),l=[];for(let f=0;f<c.count;f++){let d=c.getX(f),g=c.getY(f),x=c.getZ(f),m=Math.sin(d*7.1+g*2.9+x*2.5)*Math.cos(x*6.9-g*3.5),p=Math.sin(d*13.6-x*6.9)*Math.cos(g*13.2+x*5.8),S=Math.min(bf(d,g,x),.945+.051*m+.02*p);n.set(d,g,x).multiplyScalar(S).clamp(e.min,e.max),c.setXYZ(f,n.x,n.y,n.z);let y=.75+.2*el(g,-.84,.85)+.045*m+.031*p,_=1-el(g,-.55,.54);l.push(y*(.96-.05*_),y,y*(.96+.08*_))}a.computeVertexNormals(),Tf(a,r,o+1,!0);let h=a.getAttribute("normal"),u=new C;for(let f=0;f<h.count;f++)u.fromBufferAttribute(c,f).normalize(),n.fromBufferAttribute(h,f).lerp(u,.5).normalize(),h.setXYZ(f,n.x,n.y,n.z);return a.boundingBox=e,a.setAttribute("color",new te(l,3)),{geometry:a,radius:s}}function Dy(){let t=new Uint8Array(65536);for(let n=0;n<128;n++){let s=n/128;for(let r=0;r<128;r++){let o=r/128*Math.PI*2,a=.54*Math.sin(o*13+1.1*Math.sin(o*3+s*8))+.46*Math.sin(o*23-.74*Math.cos(o*4-s*11)),c=240-39*el(a,.18,.91)+7*Math.cos(o*5+s*5),l=(n*128+r)*4;t.set([c,c,c,255],l)}}let e=new jn(t,128,128);return e.colorSpace=en,e.wrapS=Ci,e.magFilter=mn,e.minFilter=Dn,e.generateMipmaps=!0,e.needsUpdate=!0,e}function Ly(){let e=new ho(.39,1,1,10,5),n=e.getAttribute("position"),s=[];for(let r=0;r<n.count;r++){let o=n.getX(r),a=n.getY(r),c=n.getZ(r),l=a+.5,h=Math.sin(l*Math.PI)*pt.smoothstep(l,.55,.8);n.setXYZ(r,o+h*.55,a,c-h*(.18+.14*l));let u=.8+.15*el(l,.06,.72)+.076*Math.sin(Math.atan2(c,o)*4+l*2.1);s.push(u*.93,u*.99,u)}return e.setAttribute("color",new te(s,3)),e.computeVertexNormals(),Tf(e,10,6),e}function wf(i){let{geometry:t,radius:e}=Iy(),n=Ly(),s=new Ii(t,new hn({vertexColors:!0,roughness:.96,emissive:2575435,emissiveIntensity:.17}),Zi.length*tl),r=new Ii(n,new hn({vertexColors:!0,roughness:.94,map:Dy()}),Zi.length*Sf);s.name="grove-crowns",r.name="grove-wood";let o=[],a=new Ue,c=new Rt,l=new Rt(10271402),h=new C(0,1,0),u=new C,f=new C,d=new C,g=new Nn,x=new Nn;function m(p,S,y,_,T){u.subVectors(y,S),d.set(_,u.length(),_),g.setFromUnitVectors(h,u.normalize()),a.compose(f.copy(S).lerp(y,.5),g,d),r.setMatrixAt(p,a),r.setColorAt(p,c.setHex(T))}Zi.forEach(({x:p,z:S,height:y,spread:_,radius:T},M)=>{let w=Ef[M%Ef.length],A=i(p,S),E=new C(p,A-.025,S),v=M%2?.21:.14,I=new C(p+v,A+y+.08,S+.08*Math.cos(M*1.8)),B=M*Sf,N=new C(p,I.y,S);m(B,E,N,T,w.bark);for(let U=0;U<tl;U++){let R=M*1.67+U*2.39996,D=U===tl-1,H=U===0?0:(D?.24:.48+.11*Math.sin(U*2.2+M))*_,O=U===0?.76:.55+.065*Math.cos(U*1.56+M),G=D?.45:.09*Math.sin(U*1.51+M),V=new C(I.x+Math.cos(R)*H,A+y+G,I.z+Math.sin(R)*H),$=new C(O*_*1.1*w.width,O*(D?1.08:.92)*w.height,O*_*w.depth);a.compose(V,x,$);let Q=M*tl+U;if(s.setMatrixAt(Q,a),s.setColorAt(Q,c.setHex(w.leaves).lerp(l,D?.33:.08+.095*(1+Math.sin(M*1.16+U*2.17)))),o.push({center:V,size:$.multiplyScalar(e)}),U===1||U===3){let mt=U===1,yt=E.clone().lerp(N,mt?.63:.74),rt=V.clone().add(new C(0,-.24,0));m(B+(mt?1:2),yt,rt,mt?.066:.052,6124410)}}});for(let p of[r,s])p.castShadow=!0,p.instanceMatrix.needsUpdate=!0,p.instanceColor.needsUpdate=!0,p.computeBoundingBox(),p.computeBoundingSphere();return{wood:r,foliage:s,volumes:o}}var Uy=Xe+.01;function Af(i,t,e,n){let s=t-i;if(!s)return i>=e&&i<=n?[0,1]:null;let r=(e-i)/s,o=(n-i)/s,a=Math.max(0,Math.min(r,o)),c=Math.min(1,Math.max(r,o));return a<=c?[a,c]:null}function Rf(i,t,e,n){let s=Af(i.x,t.x,e.x,n.x),r=s&&Af(i.z,t.z,e.z,n.z);if(!r)return null;let o=Math.max(s[0],r[0]),a=Math.min(s[1],r[1]);return o<=a?[o,a]:null}function Xh(i,t=[],{driftX:e=0,driftZ:n=0,poseMargin:s=0}={}){let r=[],o=new Ue,a=new Ue;function c(g,x){let m=g.clone().applyMatrix4(x).expandByScalar(Uy+s);m.min.x+=Math.min(0,e),m.max.x+=Math.max(0,e),m.min.z+=Math.min(0,n),m.max.z+=Math.max(0,n),r.push(m)}for(let g of i)g.updateWorldMatrix(!0,!0),g.traverse(x=>{if(!x.isMesh)return;(!x.geometry.boundingBox||x.geometry.attributes.position.usage===On)&&x.geometry.computeBoundingBox();let m=x.geometry.boundingBox;if(x.isInstancedMesh)for(let p=0;p<x.count;p++)x.getMatrixAt(p,o),a.multiplyMatrices(x.matrixWorld,o),c(m,a);else c(m,x.matrixWorld)});let l=zn(0,0)-.025,h=zn(0,0)+.025;for(let g of t){g.updateWorldMatrix(!0,!1),g.geometry.boundingBox||g.geometry.computeBoundingBox();let x=g.geometry.boundingBox.clone().applyMatrix4(g.matrixWorld);l=Math.min(l,x.min.y),h=Math.max(h,x.max.y)}function u(g){let{start:x,end:m,rebound:p,rise:S}=g,y=p?.touchdown??m,_=Math.acos(pt.clamp((x.y-y.y)/(Math.PI*S),-1,1))/Math.PI;return r.every(({min:T,max:M})=>{if(p&&T.y<=h+Xe+p.height&&M.y>=l+Xe&&Rf(y,m,T,M))return!1;let w=Rf(x,y,T,M);if(!w)return!0;let[A,E]=w,v=Math.min(kc(g,A),kc(g,E)),I=kc(g,pt.clamp(_,A,E));return(p?Math.max(I,h+Xe):I)<T.y||v>M.y})}let f=new C;function d({x:g,y:x,z:m}){return f.set(g,x,m),r.every(p=>!p.containsPoint(f))}return{canThrowBall:u,canPlaceBall:d}}var di=30,Fy=110;function Cf(i,t,e,n){let s=e*i-n*t;return s-t>Xe*Math.hypot(e,1+n)||-s-t>Xe*Math.hypot(e,1-n)}function Pf(i,t){let e=t.map(G=>({object:G,box:new gn().setFromObject(G)})),n=i.ownerDocument,s=n?.defaultView,r=n?.querySelectorAll(".island-brand, .island-header nav button, .journey-card, .pet-profile, #fetch-round, #pet-controls-help, .pet-actions, .view-controls, .pet-dpad, #world-feedback"),o=new yi,a=new C,c=new C,l=new C,h=new C,u=new C,f=new C,d=new C,g=new C,x=[],m=0,p=0,S=0,y=0,_=0,T=[],M=null;o.near=.08;function w(G){return x.length=0,o.intersectObject(G,!0,x),x.some(V=>{for(let Q=V.object;Q;Q=Q.parent)if(!Q.visible)return!1;let $=V.object.geometry.getAttribute("canopyCoverage");return!$||V.instanceId===void 0||$.getX(V.instanceId)>=.6})}function A(G,V,$,Q){a.subVectors(V,G).normalize();let mt=h.dot(a),yt=Xe**2-($-mt**2);return yt<=0||(o.far=mt-Math.sqrt(yt)-.002,o.far<=o.near)?!1:(o.set(G,a),e.some(({object:rt,box:Y})=>o.ray.intersectsBox(Y)&&w(rt))||!!(Q&&w(Q)))}function E(G,V,$){let Q=V.position;h.subVectors(G,Q);let mt=h.lengthSq();if(!A(Q,G,mt,$))return!1;u.copy(h).normalize(),f.setFromMatrixColumn(V.matrixWorld,0),f.addScaledVector(u,-f.dot(u)).normalize(),d.crossVectors(f,u);for(let yt of[.45,.92]){let rt=yt*Xe;for(let Y=0;Y<8;Y++){let K=Y*Math.PI/4;if(g.copy(G).addScaledVector(f,rt*Math.cos(K)).addScaledVector(d,rt*Math.sin(K)),!A(Q,g,mt,$))return!1}}return!0}function v(){i.hidden||(i.hidden=!0),i.dataset.mode&&delete i.dataset.mode}function I(){v(),p=m=0,_=0,M=null}function B(G,V,$){i.dataset.mode!==G&&(i.dataset.mode=G),i.hidden&&(i.hidden=!1),i.style.left=`${V}%`,i.style.top=`${$}%`}function N(G,V,$){if(!(G<_&&V===S&&$===y)){_=G+120,S=V,y=$,T=[];for(let Q of r??[]){if(Q.id==="world-feedback"&&!Q.textContent.trim()||Q.checkVisibility?.({opacityProperty:!0,visibilityProperty:!0})===!1)continue;let mt=Q.getBoundingClientRect();mt.width>0&&mt.height>0&&T.push(mt)}}}function U(G,V,$=0){return T.some(Q=>G>Q.left-$&&G<Q.right+$&&V>Q.top-$&&V<Q.bottom+$)}function R(G,V,$,Q,mt,yt,rt){i.style.setProperty("--fetch-marker-angle",`${Math.atan2(yt,-rt)}rad`),B(G,V/Q*100,$/mt*100)}function D(G,V,$){let Q=G.projectionMatrix.elements,mt=Math.max(0,-c.z),yt=(c.x*Q[0]-Q[8]*mt)*V,rt=(Q[9]*mt-c.y*Q[5])*$;Math.hypot(yt,rt)<1e-5&&(rt=1);let Y=V/2,K=$/2,at=Math.max(Math.abs(yt)/Math.max(1,Y-di),Math.abs(rt)/Math.max(1,K-di));for(let ot=0;ot<9;ot++){let gt=(1-ot*.115)/at,Bt=Y+yt*gt,$t=K+rt*gt;if(!U(Bt,$t,di)){R("edge",Bt,$t,V,$,yt,rt);return}}v()}function H(G,V,$,Q){if(!U(G,V))return!1;let mt=0;for(let yt=0;yt<8;yt++){let rt=yt*Math.PI/4;U(G+.72*$*Math.cos(rt),V+.72*Q*Math.sin(rt))&&mt++}return mt>=6}function O(G,V,$,Q){if($<=2*di||Q<=2*di)return!1;let mt=(gt,Bt)=>Math.max(di,Math.min(gt,Bt-di)),yt=[mt(G,$)],rt=[mt(V,Q)];for(let gt of T)yt.push(mt(gt.left-di,$),mt(gt.right+di,$)),rt.push(mt(gt.top-di,Q),mt(gt.bottom+di,Q));let Y,K=1/0;for(let gt of yt)for(let Bt of rt){let $t=(G-gt)**2+(V-Bt)**2;$t>=K||U(gt,Bt,di)||(Y=[gt,Bt],K=$t)}if(!Y)return!1;let[at,ot]=Y;return R("hud",at,ot,$,Q,G-at,V-ot),!0}return{hide:I,update(G,V,$,Q,mt=!1){c.copy(G).applyMatrix4(V.matrixWorldInverse);let{x:yt,y:rt,z:Y}=l.copy(c).applyMatrix4(V.projectionMatrix),K=-c.z,at=s?.innerWidth??600*V.aspect,ot=s?.innerHeight??600;mt&&N($,at,ot);let gt=V.projectionMatrix.elements,Bt=gt[0],$t=gt[5];if(mt&&(K+Xe<V.near||K-Xe>V.far||Cf(c.x,K,Bt,gt[8])||Cf(c.y,K,$t,gt[9]))){p=m=0,M=null,D(V,at,ot);return}if(mt&&K>=V.near&&K<=V.far&&Math.abs(yt)<1&&Math.abs(rt)<1){let F=(1+yt)*at/2,lt=(1-rt)*ot/2,ct=Xe/(2*K);if(H(F,lt,ct*Bt*at,ct*$t*ot)){if(M??=$,$-M>=Fy&&O(F,lt,at,ot))return}else M=null}else M=null;if((i.dataset.mode==="edge"||i.dataset.mode==="hud")&&(v(),p=m=0),Math.abs(yt)>.96||rt<-.94||rt>.88||Y<-1||Y>1){v(),p=m=0;return}$>=m&&(m=$+45,E(G,V,Q)?p=$+95:Q&&(p=0)),$>=p?v():B("occluded",(yt*.5+.5)*100,(.5-rt*.5)*100)}}}var Ny=.16,Df=.999;function If(i){let t=new Is(new Float32Array(i.count).fill(1),1);return t.setUsage(On),i.geometry.setAttribute("canopyCoverage",t),i.material.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float canopyCoverage;
varying float vCanopyCoverage;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCanopyCoverage = canopyCoverage;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying float vCanopyCoverage;`).replace("#include <alphatest_fragment>",`#include <alphatest_fragment>
if (vCanopyCoverage < ${Df}) discard;`)},i.material.customProgramCacheKey=()=>"pet-canopy-coverage-v2",{mesh:i,coverage:t,hold:new Float32Array(i.count),foreground:new Array(i.count)}}var By=()=>{};function Oy(i,t,e){let{mesh:n,foreground:s}=i,r=s[t];if(e>=Df){r&&(r.visible=!1);return}if(!r){let o=n.material.clone();if(o.transparent=!0,o.depthWrite=!1,n.instanceColor){let a=new Rt;n.getColorAt(t,a),o.color.multiply(a)}r=new ue(n.geometry,o),r.matrixAutoUpdate=!1,n.getMatrixAt(t,r.matrix),r.matrixWorldNeedsUpdate=!0,r.receiveShadow=n.receiveShadow,r.raycast=By,n.add(r),s[t]=r}r.material.opacity=e,r.visible=!0}function Lf(i,t){let e=[If(i),If(t)],n=new yi,s=new C,r=new C,o=new C,a=[],c=!1;n.near=.08;function l(h,u){s.subVectors(u,h);let f=s.length();if(!(f<=.16)){n.set(h,s.divideScalar(f)),n.far=f-.05;for(let d of e){a.length=0,n.intersectObject(d.mesh,!1,a);for(let{instanceId:g}of a)d.hold[g]=.12}}}return{update(h,u,f,d,g,x=null){for(let{hold:m}of e)for(let p=0;p<m.length;p++)m[p]=Math.max(0,m[p]-d);if(r.set(h.z-u.z,0,u.x-h.x).normalize(),l(h,u),l(h,o.copy(u).addScaledVector(r,.24)),l(h,o.copy(u).addScaledVector(r,-.24)),l(h,o.set(u.x,u.y+.21,u.z)),l(h,f),x)for(let m of x)l(h,o.set(m.x,m.y,m.z));c=!1;for(let m of e){let{coverage:p,hold:S}=m,y=!1;for(let _=0;_<S.length;_++){let T=p.getX(_),M=S[_]?Ny:1,w=M<T?25:7.5,A=g?M:M+(T-M)*Math.exp(-w*d),E=Math.fround(Math.abs(A-M)<.002?M:A);E!==T&&(p.setX(_,E),Oy(m,_,E),y=!0),c||=E<1||S[_]>0}y&&(p.needsUpdate=!0)}},reset(){if(c){c=!1;for(let{coverage:h,hold:u,foreground:f}of e){h.array.fill(1),u.fill(0);for(let d of f)d&&(d.visible=!1);h.needsUpdate=!0}}}}}var zy=.42,Hy=.15,Uf=.2,nl=.42,Ff=1.55,Vy=[-.1,.1,-.2,.2],ky=[.12,.18,.24],qh=38,Gy=Math.tan(pt.degToRad(qh)/2);function Bf(i){let t=pt.clamp(4.05/i,1,1.25);return pt.radToDeg(2*Math.atan(Gy*t))}function Of(i){let t=new C,e=null,n=0,s=0,r=0,o=0,a=0,c=null;function l(h,u,f){if(!f||c===null)return!1;let d=u-c,g=Math.atan2(Math.sin(d),Math.cos(d));return ky.some(x=>{let m=x/f,p=h.x+(h.x-o)*m,S=h.z+(h.z-a)*m,y=u+g*m,_=Math.sin(y),T=Math.cos(y);return i.some(M=>{let w=M.x-p,A=M.z-S,E=w*_+A*T,v=w*T-A*_;return E>=.2&&E<=Ff&&Math.abs(v)<M.radius+.045})})}return{place(h,u,f,d=null,g=1/0){let x=u.x-h.x,m=u.z-h.z,p=Math.hypot(x,m),S=Math.atan2(x,m);r=Math.max(0,r-f),!e&&!s&&!r&&g>=3.6&&l(h,S,f)&&(!d||d(h,u)>=3.6)&&(r=.42),o=h.x,a=h.z,c=S;let y=0,_=0,T=null,M=1/0,w=0,A=0;for(let U of i){let R=U.x-h.x,D=U.z-h.z,H=Math.hypot(R,D),O=S-Math.atan2(R,D),G=Math.atan2(Math.sin(O),Math.cos(O)),V=H*Math.cos(G);V<.2||V>p-.25||(U===e&&(y=H,_=G),V<=Ff&&V<M&&Math.abs(H*Math.sin(G))<U.radius+Uf&&(T=U,M=V,w=H,A=G))}y||(e=r?T:null,e&&(r=0),y=w,_=A,n=_<0?-1:1);let E=0;if(e){let U=Math.asin(Math.min(.98,(e.radius+Uf)/y)),R=n*_;R>=U||R<=-U-nl?e=null:E=n*Math.min(nl,U-R)}let v=s;s+=pt.clamp(E-s,-f*1.8,f*1.8);function I(U){return t.set(h.x+Math.sin(S+U)*p,u.y,h.z+Math.cos(S+U)*p),d(h,t)}let B;d&&(s||e)&&(B=I(s));let N=Math.min(3.65,u.distanceTo(h)*.75);if(B!==void 0&&B<N){let U=s,R=pt.clamp(f*1.8+.04,.12,.2);for(let D of Vy){let H=pt.clamp(U+D,-nl,nl);if(H===U||Math.abs(H-v)>R)continue;let O=I(H);if(O>B&&(s=H,B=O),B>=N)break}if(B<N&&Math.abs(v)<=R){let D=d(h,u);D>B&&(s=0,B=D)}e&&s!==U&&(n=_+s<0?-1:1)}return s&&(u.x=h.x+Math.sin(S+s)*p,u.z=h.z+Math.cos(S+s)*p),B},reset(){e=null,s=0,r=0,c=null}}}function Nf(i,t){return new C(1/(i.x+t),1/(i.y+t),1/(i.z+t))}function zf(i){let t=i.map(({center:h,size:u})=>({center:h,comfort:Nf(u,zy),lens:Nf(u,Hy)})),e=new C,n=new C,s=new C,r=new C,o=new C,a=1/0;function c(h,u,f){s.copy(e).multiply(h),r.copy(n).multiply(h);let d=s.lengthSq(),g=r.dot(s),x=pt.clamp(-g/d,0,u),m=o.copy(r).addScaledVector(s,x).length();if(x<.2||m>=1||r.lengthSq()<=1)return u;let p=(-g-Math.sqrt(Math.max(0,g*g-d*(r.lengthSq()-1))))/d,S=pt.clamp(p-.08,.1,u);return f?pt.lerp(S,u,pt.smoothstep(m,.78,1)):S}function l(h,u,f,d){e.subVectors(u,h);let g=e.length();if(g<.1)return{requested:g,safe:g,desired:g};e.divideScalar(g);let x=g,m=Math.min(g,f);for(let{center:p,comfort:S,lens:y}of t)n.subVectors(h,p),d&&(x=Math.min(x,c(S,g,!0))),m=Math.min(m,c(y,g,!1));return{requested:g,safe:m,desired:x}}return{get distance(){return a},hardDistance(h,u,f){return l(h,u,f,!1).safe},place(h,u,f,d){let{requested:g,safe:x,desired:m}=l(h,u,f,!0);if(g<.1)return g;let p=Math.min(x,m);return a=Number.isFinite(a)?Math.min(x,a+pt.clamp(p-a,-5*d,3*d)):p,u.copy(h).addScaledVector(e,a),a},reset(){a=1/0}}}var Hf=Math.tan(pt.degToRad(84)/2),Wy=1.4,Xy=3.6;function qy(i,t,e){let n=Math.max(10,Math.min(i,t)*.018),s=[{left:n,right:i-n,top:n,bottom:t-n}];for(let a of e){let c=a.getBoundingClientRect();if(c.width<=0||c.height<=0)continue;let l=c.left-n,h=c.right+n,u=c.top-n,f=c.bottom+n;s=s.flatMap(d=>h<=d.left||l>=d.right||f<=d.top||u>=d.bottom?[d]:[{...d,right:l},{...d,left:h},{...d,bottom:u},{...d,top:f}].filter(g=>g.right-g.left>=36&&g.bottom-g.top>=36)),s=s.filter((d,g)=>!s.some((x,m)=>m!==g&&x.left<=d.left&&x.right>=d.right&&x.top<=d.top&&x.bottom>=d.bottom&&(m<g||x.left<d.left||x.right>d.right||x.top<d.top||x.bottom>d.bottom)))}let r,o=0;for(let a of s){let c=(a.right+a.left)/i-1,l=(a.bottom+a.top)/t-1,u=Math.min((a.right-a.left)/Wy,a.bottom-a.top)/(1+.55*Math.hypot(c,l));u>o&&(r=a,o=u)}return r?{left:2*r.left/i-1,right:2*r.right/i-1,top:1-2*r.top/t,bottom:1-2*r.bottom/t}:{left:-.92,right:.92,bottom:-.92,top:.92}}function Vf(i,t,e){return t>e?(t+e)/2:pt.clamp(i,t,e)}function kf(i,t){let e=[...i.ownerDocument.querySelectorAll(".island-brand, .island-header nav, .journey-card, .pet-profile, .pet-actions, .view-controls, .pet-dpad, #fetch-round, #fetch-aim, #pet-controls-help, .pet-visit-nav, .pet-visit-card")],n=new ResizeObserver(()=>{o=null,t()});for(let m of[i,...e])n.observe(m);let s=new Ue,r=new C,o,a,c,l,h=[],u=0,f=0,d=0;function g(m,p,S){let{object:y}=p;if(!y.visible)return;let{geometry:_}=y,{version:T}=_.getAttribute("position");T!==p.version&&(_.computeBoundingBox(),p.version=T);let{min:M,max:w}=_.boundingBox;s.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);for(let A=0;A<8;A++){r.set(A&1?w.x:M.x,A&2?w.y:M.y,A&4?w.z:M.z).applyMatrix4(s);let E=-r.z;if(E<=S.near)continue;let v=r.x/(E*S.aspect),I=r.y/E;m.left=Math.min(m.left,v),m.right=Math.max(m.right,v),m.bottom=Math.min(m.bottom,I),m.top=Math.max(m.top,I)}}function x(m,p,S){m!==a&&(a=m,h=[],a.traverse(_=>{_.isMesh&&_.geometry.getAttribute("position")&&h.push({object:_,version:-1})})),p.updateMatrixWorld(),a.updateWorldMatrix(!0,!0);let y={left:1/0,right:-1/0,bottom:1/0,top:-1/0};for(let _ of h)g(y,_,p);return S&&(S.updateWorldMatrix(!0,!1),c?.object!==S&&(c={object:S,version:-1}),g(y,c,p)),Number.isFinite(y.left)?y:null}return{update(m,p,S,y,_,T,M,w=null){let A=Math.tan(pt.degToRad(S)/2),E=Number.isFinite(y)&&i.clientWidth>=761&&i.clientHeight<=420,v=E||y<Xy||w&&Number.isFinite(y),I=Math.exp(-5*_),B=Number.isFinite(y)?I:0;if(u=Math.min(u*B,Hf-A),f*=B,d*=B,v){l!==M&&(l=M,o=null),o??=qy(i.clientWidth||1,i.clientHeight||1,e);let H=x(m,p,w??(E?T:null));if(H){let O=(H.right-H.left)/(o.right-o.left),G=(H.top-H.bottom)/(o.top-o.bottom),V=Math.min(Hf,Math.max(O,G));u=Math.max(u,V-A);let $=A+u;f=Vf(f,o.left-H.left/$,o.right-H.right/$),d=Vf(d,o.bottom-H.bottom/$,o.top-H.top/$)}}u<2e-4&&(u=0),Math.abs(f)<2e-4&&(f=0),Math.abs(d)<2e-4&&(d=0);let N=pt.radToDeg(2*Math.atan(A+u)),U=-f*p.aspect/2,R=d/2,D=p.view;f||d?(!D?.enabled||D.fullWidth!==p.aspect||D.offsetX!==U||D.offsetY!==R||Math.abs(p.fov-N)>.02)&&(p.fov=N,p.setViewOffset(p.aspect,1,U,R,p.aspect,1)):(D?.enabled||Math.abs(p.fov-N)>.02)&&(p.fov=N,D?.enabled?p.clearViewOffset():p.updateProjectionMatrix())},dispose(){n.disconnect()}}}function Gf(i,{clear:t=()=>!0}={}){let e=[];for(let u of i){if(u.name!=="branching-tree")continue;u.updateWorldMatrix(!0,!0);let f=u.getObjectByName("individual-foliage");if(!f)continue;let d=new gn().setFromObject(f),g=u.getObjectByName("tree-blossoms");g&&d.union(new gn().setFromObject(g)),d.isEmpty()||e.push(d.expandByScalar(.08))}let n=new Ps,s=new C,r=new C,o=new C,a=new C,c=0,l=!1;function h(u,f){if(e.some(d=>d.distanceToPoint(f)<.65))return!0;for(let d of[-.8,0,1.1]){s.copy(u),s.y+=d,r.subVectors(f,s);let g=r.length();if(!(g<.01)){n.set(s,r.normalize());for(let x of e){if(x.containsPoint(s))continue;let m=n.intersectBox(x,o);if(m&&m.distanceTo(s)<g-.08)return!0}}}return!1}return{adjust(u,f){l=!1;let d=c;if(c=0,!e.length||!h(u,f))return f;let g=f.x-u.x,x=f.z-u.z,m=[...d?[d]:[],...[1,-1,2,-2,3,-3,4,-4,6,-6].map(p=>p*Math.PI/12)];for(let p of m)if(a.set(u.x+g*Math.cos(p)+x*Math.sin(p),f.y,u.z-g*Math.sin(p)+x*Math.cos(p)),!h(u,a)&&t(u,a))return c=p,f.copy(a);return l=!0,f},diagnostics:(u=!0)=>({count:e.length,angle:u?c:0,fallback:u&&l}),clearance:u=>e.length?Math.min(...e.map(f=>f.distanceToPoint(u))):null}}var Yy=.03,il=.28,Zy=[0,15,-15,30,-30,45,-45,60,-60,75,-75,90,-90,105,-105,120,-120,150,-150,180];function Wf(i,t,e,n,s,r,o){let a=t*t-e*e,c=i*t/a/n+s,l=e*Math.sqrt(i*i+a)/a/n;return Math.max(0,Math.min(o,c+l)-Math.max(r,c-l))}function Xf(i){let t=i.map(R=>{let D=new gn().setFromObject(R);return R.userData.cameraSweepBounds&&D.union(R.userData.cameraSweepBounds.clone().applyMatrix4(R.matrixWorld)),{object:R,box:D}}),e=new yi,n=new C,s=new C,r=new C,o=new C,a=new C,c=new C,l=new Set,h=new C,u=t.filter(({object:R})=>R.userData.portraitObstacle),f=t.filter(({object:R})=>!R.userData.portraitObstacle||R.userData.cameraObstacle),d=t.filter(({object:R})=>R.userData.architecture).map(({box:R})=>R),g=t.filter(({object:R})=>R.userData.cameraCompositionObstacle),x=[];for(let{object:R}of g)R.traverse(D=>{!D.isMesh||!D.userData.cameraForeground||(D.geometry.boundingSphere||D.geometry.computeBoundingSphere(),x.push(D.geometry.boundingSphere.clone().applyMatrix4(D.matrixWorld)))});let m=new C,p=new C,S=new C,y=new C,_=new Map,T=[],M=0,w=null;function A(R,D,H){if(!H||!x.length)return!1;c.subVectors(D,R);let O=c.length();c.normalize(),a.set(c.z,0,-c.x).normalize(),m.crossVectors(c,a);let{xMin:G,xMax:V,xOffset:$,tanX:Q,tanY:mt}=H;for(let{center:yt,radius:rt}of x){p.subVectors(yt,D);let Y=-p.dot(c);if(Y+rt<=.1||Y-rt>=O)continue;let K=p.dot(a),at=p.dot(m);if(Y<=rt+.1){let Bt=(G-$)*Q,$t=(V-$)*Q;if(K-Bt*Y<-rt*Math.hypot(1,Bt)||K-$t*Y>rt*Math.hypot(1,$t)||Math.abs(at)-Y*mt>rt*Math.hypot(1,mt))continue;return!0}let ot=Wf(K,Y,rt,Q,$,G,V),gt=Wf(at,Y,rt,mt,0,-1,1);if(ot*gt>Yy*2*(V-G))return!0}return!1}function E(){for(let R of T)R.object.updateWorldMatrix(!0,!1),R.box.setFromObject(R.object)}function v(R){return!R.userData.architecture||R.userData.cameraSweepBounds?[R]:(_.has(R)||_.set(R,R.children.flatMap(D=>{let H=D.userData.cameraRaycastRanges;return H?H.map(({box:O,start:G,count:V})=>{let $=new Be;$.setAttribute("position",D.geometry.attributes.position),$.setIndex(D.geometry.index),$.setDrawRange(G,V),$.boundingBox=O,$.boundingSphere=O.getBoundingSphere(new hi);let Q=new ue($,D.material);return Q.layers.mask=D.layers.mask,Q.matrixWorld.copy(D.matrixWorld),Q}):[D]})),_.get(R))}function I(R,D,H=!1,O=f){n.subVectors(D,R);let G=n.length();n.normalize(),e.set(R,n),e.near=.08,e.far=G;let V=rt=>rt.containsPoint(R)||e.ray.intersectBox(rt,s)&&s.distanceTo(R)<G,$=O.filter(({box:rt})=>V(rt)).map(({object:rt})=>rt);if(H)for(let{object:rt,box:Y}of T)V(Y)&&$.push(rt);if(!$.length)return null;for(let rt of $)rt.userData.cameraSweepBounds&&!l.has(rt)&&(rt.updateWorldMatrix(!0,!0),l.add(rt));let Q=$.flatMap(v),mt=e.intersectObjects(Q,!0)[0];if(mt)return mt;n.negate(),e.set(D,n);let yt=e.intersectObjects(Q,!0)[0];return yt?{...yt,distance:G-yt.distance}:null}function B(R,D,H=!1,O=0,G=0,V=!1){let $=O?t:f,Q=I(R,D,V,$);if(!H&&!O&&!G)return Q;c.subVectors(D,R).normalize(),a.set(c.z,0,-c.x).normalize();for(let mt of H?[-1,1]:[]){o.copy(D).addScaledVector(a,mt*.22);let yt=I(R,o,V,$);if(yt){let rt=s.copy(yt.point).sub(R).dot(c);(!Q||rt<Q.distance)&&(Q={...yt,distance:rt})}}for(let mt of O?[-O,O]:[]){h.copy(R),h.y+=mt;let yt=I(h,D,V,$);if(yt){let rt=s.copy(yt.point).sub(R).dot(c);rt>.08&&(!Q||rt<Q.distance)&&(Q={...yt,distance:rt})}}for(let mt of O&&u.length?[-.23,.23]:[]){h.copy(R).addScaledVector(a,mt),h.y-=1.38;let yt=I(h,D,!1,u);if(yt){let rt=s.copy(yt.point).sub(R).dot(c);rt>.08&&(!Q||rt<Q.distance)&&(Q={...yt,distance:rt})}}for(let mt of G&&g.length?[-1,1]:[])for(let yt of O?[-O,0,O]:[0]){h.copy(R).addScaledVector(a,mt*G),h.y+=yt;let rt=I(h,D,!1,g);if(rt){let Y=s.copy(rt.point).sub(R).dot(c);Y>.08&&(!Q||Y<Q.distance)&&(Q={...rt,distance:Y})}}return Q}function N(R,D,H,O,G){if(!d.some($t=>$t.containsPoint(R))){w=null;return}l.clear();let V=B(R,D);if(!V||V.distance-il>=H+(w===null?0:.5)){w=null;return}let $=D.x-R.x,Q=D.y-R.y,mt=D.z-R.z,yt=Math.hypot($,Q,mt),rt=Math.min(yt,H+.5),Y=rt/yt,K=Math.min(2.65,H),at=Math.atan2($,mt),ot=Math.hypot($,mt)*Y;function gt($t){S.set(R.x+Math.sin($t)*ot,R.y+Q*Y,R.z+Math.cos($t)*ot);let F=B(R,S,!0,.8,0,!0),lt=F?F.distance-il:rt;if(lt<K)return!1;if(G){y.copy(G).add(S).sub(R);let ct=B(G,y);if(ct&&ct.distance-il<K)return!1}return w=$t,D.copy(R).lerp(S,Math.min(lt,rt)/rt),!0}let Bt=w??(O?Math.atan2(O.x-R.x,O.z-R.z):null);if(!(Bt!==null&&gt(Bt))){for(let $t of Zy)if(gt(at+pt.degToRad($t)))return;w=null}}let U=Gf(i,{clear:(R,D)=>!B(R,D,!0,0,0,!0)});return{adjustThirdPerson:N,resetThirdPerson:()=>{w=null},adjustCanopies(R,D){return l.clear(),E(),U.adjust(R,D)},canopyDiagnostics:U.diagnostics,canopyClearance:U.clearance,setActors(R=[]){R.length===T.length&&R.every((D,H)=>T[H].object===D)||(T=R.map(D=>({object:D,box:new gn})),M=0)},actorDiagnostics:(R=!0)=>({count:T.length,angle:R?M:0}),adjustActors(R,D){if(M=0,!T.length||(l.clear(),E(),!I(R,D,!0,[])))return D;let H=D.x-R.x,O=D.z-R.z;for(let G of[1,-1,2,-2,3,-3,4,-4]){let V=G*Math.PI/12;if(r.set(R.x+H*Math.cos(V)+O*Math.sin(V),D.y,R.z-H*Math.sin(V)+O*Math.cos(V)),!B(R,r,!0,0,0,!0))return M=V,D.copy(r)}return D},adjust(R,D,H=!1,O=0,G=0,V){l.clear(),H&&(M=0,E());let $=B(R,D,H,O,G,H);if(!$&&!A(R,D,V))return D;if(H){let Q=D.x-R.x,mt=D.z-R.z,yt=!!I(R,D,!0,[]);for(let rt of yt?[1,-1,2,-2,3,-3,4,-4]:[1,-1,2,-2,3,-3,4,-4,6,-6,8,-8,12]){let Y=rt*Math.PI/12;if(r.set(R.x+Q*Math.cos(Y)+mt*Math.sin(Y),D.y,R.z-Q*Math.sin(Y)+mt*Math.cos(Y)),!A(R,r,V)&&!B(R,r,!0,O,G,!0))return M=yt?Y:0,D.copy(r)}if(T.length&&($=B(R,D,H,O,G,!1),!$))return D}return G&&($=B(R,D,H,O)),$?(n.subVectors(D,R).normalize(),D.copy(R).addScaledVector(n,Math.max(.1,$.distance-il))):D}}}function Go(i,t=[],e=[]){let n=new Set(e.filter(h=>h?.isBufferGeometry)),s=new Set,r=new Set(t.filter(h=>h?.isTexture)),o=new Set,a=new Set,c=new Set,l=new Set;for(let h of i)h?.traverse(u=>{u.isInstancedMesh&&o.add(u),u.isSkinnedMesh&&u.skeleton&&a.add(u.skeleton),u.isLight&&u.shadow&&l.add(u.shadow),u.geometry&&n.add(u.geometry);for(let f of Array.isArray(u.material)?u.material:u.material?[u.material]:[]){s.add(f);for(let d of Object.values(f))d?.isTexture&&r.add(d)}});return o.forEach(h=>h.dispose()),n.forEach(h=>h.dispose()),a.forEach(h=>{h.boneTexture&&(c.add(h.boneTexture),r.add(h.boneTexture)),h.dispose()}),l.forEach(h=>h.dispose()),r.forEach(h=>{c.has(h)||h.dispose()}),s.forEach(h=>h.dispose()),{instances:o.size,geometries:n.size,textures:r.size,materials:s.size}}var Yh=.55,sl=8,$y=1.5;function Jy(){try{if(localStorage.getItem("blue-isle-pet-display-quality")==="smooth")return"smooth"}catch{}return"auto"}function Ky(i,t,e,n){let{position:s,color:r}=i.geometry.attributes,o,a;return c=>{if(!o){o=r.array.slice(),a=o.slice();let l=-n.position.x/n.position.y,h=-n.position.z/n.position.y,u=[...e,{center:t.position.clone().add(new C(0,1.1,0)),size:new C(1.63,.9,1.22)}];for(let f=0;f<s.count;f++){let d=s.getX(f),g=s.getY(f),x=s.getZ(f);if(g<=-.1)continue;let m=0;for(let{center:S,size:y}of u){let _=Math.max(0,S.y-g),T=(d-S.x-l*_)/(y.x+Math.abs(l)*y.y),M=(x-S.z-h*_)/(y.z+Math.abs(h)*y.y);m=Math.max(m,1-pt.smoothstep(T*T+M*M,.3,1.35))}let p=1-m*.27*pt.smoothstep(g,-.1,.2);for(let S=f*3;S<f*3+3;S++)a[S]*=p}}r.array.set(c?a:o),r.needsUpdate=!0}}function Qy(i,t){let e=new Bs(0,1,24,3),n=e.attributes.position,s=1+t,r=s+1,o=e.index.count,a=n.count*r,c=new sn(new Float32Array(a*3),3).setUsage(On),l=new sn(new Float32Array(a*4).fill(1),4).setUsage(On),h=new Uint16Array(o*r),u=Float32Array.from({length:n.count},(_,T)=>Math.max(0,1-Math.hypot(n.getX(T),n.getY(T))));for(let _=0;_<r;_++){for(let T=0;T<n.count;T++)l.setW(_*n.count+T,0);for(let T=0;T<o;T++)h[_*o+T]=_*n.count+e.index.getX(T)}e.dispose();let f=new Be;f.setAttribute("position",c),f.setAttribute("color",l),f.setIndex(new sn(h,1)),f.setDrawRange(0,o*s),f.boundingSphere=new hi(new C,2);let d=new ue(f,new Qn({color:2506052,vertexColors:!0,transparent:!0,depthWrite:!1}));d.name="pet-contact-shadow";let g=Array.from({length:r},()=>({opacity:0})),x=!1,m=!1,p=!1;function S(_,T,M,w,A,E,v,I){let B=g[_],N=_*n.count;if(v>0&&(T!==B.x||M!==B.z||w!==B.yaw||A!==B.width||E!==B.depth)){let U=Math.sin(w),R=Math.cos(w);for(let D=0;D<n.count;D++){let H=n.getX(D)*A,O=n.getY(D)*E,G=T+H*R-O*U,V=M-H*U-O*R;c.setXYZ(N+D,G,i(G,V)+I,V)}Object.assign(B,{x:T,z:M,yaw:w,width:A,depth:E}),x=!0}if(v!==B.opacity){for(let U=0;U<n.count;U++)l.setW(N+U,u[U]*v);B.opacity=v,m=!0}}function y({x:_,z:T,yaw:M},w,A){x=m=!1,S(0,_,T,M,.55,.78,.25,.008);for(let U=0;U<w.length;U++){let R=w[U],D=Math.max(0,R.y-$s-i(R.x,R.z)),H=.37*(1-pt.smoothstep(D,.008,.095)),O=1+D*2;S(U+1,R.x+Math.sin(R.yaw)*.012,R.z+Math.cos(R.yaw)*.012,R.yaw,.155*O,.185*O,H,.006)}let E=A?A.y-Xe-i(A.x,A.z):1,v=pt.smoothstep(E,.02,.68),I=Xe*(1.45+v*.8),B=.32*(1-v);S(s,A?.x,A?.z,0,I,I,B,.007),B>0!==p&&(p=B>0,f.setDrawRange(0,o*(p?r:s)));let N=f.boundingSphere;N.radius=p?Math.max(2,Math.hypot(A.x-_,A.z-T)+I+.4):2,x&&(c.needsUpdate=!0,N.center.set(_,i(_,T),T)),m&&(l.needsUpdate=!0)}return{mesh:d,update:y}}function qf(i,t,e,n){let s=i.geometry,r=s.attributes.position;return({x:o,z:a},c=e(o,a))=>{i.position.set(o,c+n,a);for(let l=0;l<r.count;l++){let h=t.getX(l),u=t.getZ(l);r.setXYZ(l,h,e(o+h,a+u)-c,u)}r.needsUpdate=!0,s.computeBoundingSphere()}}function jy(i){let t=new Rt(1522759),e=new Rt(12253158),n=[[.265,t,0],[.285,t,.88],[.315,t,.94],[.338,e,.96],[.439,e,.96],[.462,t,.94],[.501,t,.88],[.522,t,0]],s=new Bs(1,2,48,n.length-1),r=s.attributes.position,o=new te(r.array.slice(),3),a=new te(new Float32Array(r.count*4),4);for(let u=0;u<r.count;u++){let f=r.getX(u),d=r.getY(u),g=Math.hypot(f,d),[x,m,p]=n[Math.round((g-1)*(n.length-1))];o.setXYZ(u,f*x/g,0,-d*x/g),a.setXYZW(u,m.r,m.g,m.b,p)}s.setAttribute("color",a);let c=new ue(s,new Qn({vertexColors:!0,transparent:!0,depthWrite:!1,toneMapped:!1}));c.name="selected-ball-landing",c.visible=!1;let l=qf(c,o,i,.035);return{mesh:c,markAt:u=>l(u,u.y-Xe)}}function _S(i,{pet:t,simulation:e,onGround:n,onPet:s,onCabin:r,onAimLanding:o,onReplayBall:a,onFrame:c,onReady:l=()=>{},onUnavailable:h,reaction:u,ballMarker:f,initialRenderScale:d=1,displayQuality:g=Jy(),viewState:x=null}){let m=new Oc({canvas:i,antialias:!0,powerPreference:"high-performance"}),p=m.getContext(),S=p.getExtension("KHR_parallel_shader_compile"),y=!!S,_=!1,T=1/0,M=Math.min(devicePixelRatio,1.5);m.shadowMap.enabled=!0,m.shadowMap.type=wo,m.toneMapping=Ja,m.toneMappingExposure=1;let w=new ao;w.background=new Rt(12901607),w.fog=new oo(12901607,28,74);let{sky:A,distant:E}=hf(w.fog.color);w.add(A,E);let v=new In(qh,1,.1,130),I=new C(0,.5,0),B=x!==null,N="follow",U=x?.orbit??.35,R=!1,D=x?.closeOrbit??.18,H=x?.closeElevation??0,O=U,G=12,V=7.5,$=e().state.ball,Q=x?.flight===$&&$.visible?$:null,mt=x?.manualOrbit?Q:null,yt=x?.manualElevation?Q:null,rt="",Y=0,K=0,at=0,ot=0,gt=null,Bt=0,$t=new C,F=new C,lt=new C,ct=new C,ht=new So(15070463,7901065,1.78);w.add(ht);let st=new To(15398143,1.88);st.position.set(-8,17,10),st.castShadow=!0,st.shadow.mapSize.set(1024,1024),Object.assign(st.shadow.camera,{left:-14,right:14,top:11,bottom:-11,far:50}),st.shadow.radius=2.25,st.shadow.intensity=.78,st.shadow.normalBias=.025,st.shadow.bias=-15e-5,w.add(st);let Ct=W=>new hn({color:W,roughness:.92}),xt=new Bn(1,18,12);function wt(W,tt,_t,it,zt,ne,ae,he){let ye=new ue(xt,tt);return ye.position.set(_t,it,zt),ye.scale.set(ne,ae,he),ye.castShadow=!0,ye.receiveShadow=!0,W.add(ye),ye}let Yt=af(),ie=cf(Yt),L=lf(ie.heightAt);w.add(L.mesh,L.waterline,Yt);let b=Zs[0],{house:q,door:et}=mf(b.x,zn(b.x,b.z),b.z);w.add(q);let ut=Mf(b,ie.heightAt);w.add(ut.stones,ut.contact);let nt=ut.heightAt,Wt=ut.ballSupportHeightAt,dt=Nh(t,nt,ie.upAt,ut.stoneHeightAt,Wt);w.add(dt.group);let Lt=null,{wood:kt,foliage:Et,volumes:Tt}=wf(ie.heightAt);w.add(kt,Et);let oe=Ky(Yt,q,Tt,st),Zt=f&&Pf(f,[q,kt,Et]),Vt;function me(){return Vt??=Xh([q,kt,Et],[Yt,ut.stones])}function k(){let W=e().state;dt.update(W,Ut.matches);let tt=W.speed/8,{canThrowBall:_t}=Xh([dt.group],[],{driftX:Math.sin(W.yaw)*tt,driftZ:Math.cos(W.yaw)*tt,poseMargin:.07+Math.max(W.sitting,W.fetchDip)*.2}),{canThrowBall:it}=me();return zt=>_t(zt)&&it(zt)}let Mt=Xf([q,Et,kt]),It=zf(Tt),qt=Of(Zs.slice(1)),At=Lf(kt,Et),ft=new C,Xt=new C,re=pf(ie.heightAt,(W,tt)=>Ih(W,tt)&&ut.keepsGrassClear(W,tt),L.motionTime);w.add(re);let Le=[7176840,8556435,10266531].map(W=>new Rt(W)),Pe=Ct(16777215),Vn=[.19,.71,1.1,1.68,2.67,3.18,3.97,4.7,5.46],xn=new on,gs=Vn.map((W,tt)=>{let _t=new Ii(xt,Pe,3);_t.castShadow=_t.receiveShadow=!0;for(let it=0;it<3;it++){let zt=W+(it-1)*.039,{x:ne,z:ae}=Jc(zt,.36+it%2*.12+tt%3*.055),he=(it===1?1:.58)*(.78+tt%4*.13);xn.position.set(ne,ie.heightAt(ne,ae)+.02,ae),xn.scale.set(.44*he,.25*he,.35*he),xn.rotation.set(.09*Math.sin(W),zt+1.1,.14*Math.cos(W)),xn.updateMatrix(),_t.setMatrixAt(it,xn.matrix),_t.setColorAt(it,Le[(tt+it)%Le.length])}return w.add(_t),_t}),Zn=[kt,Et],bi=[Yt,ut.stones],ni=[ut.stones,...gs],$n=new Bs(.22,.255,48,2).rotateX(-Math.PI/2),En=new ue($n,new Qn({color:15661814,transparent:!0,opacity:.85,side:Yn}));En.name="pet-walk-target",En.visible=!1;let js=qf(En,$n.attributes.position.clone(),nt,.014),Ti=null;w.add(En);let fi=jy(nt),Ni=null;w.add(fi.mesh);let xs=Qy(nt,dt.paws.length);w.add(xs.mesh);let pe=wt(w,Ct(3767206),4.5,.5,2,Xe,Xe,Xe);pe.name="pet-fetch-ball";let _s=new C,tr=new C(0,1,0),ii=new C,si=null,P=null,X=0,j=new ue(new Os(.983,.035,8,24),Ct(14873850));pe.add(j),pe.visible=!1;let J=new yi,Z=new Ft,St=new AbortController,Ut=matchMedia("(prefers-reduced-motion: reduce)"),Ot=new C,Gt=new C,ee=new Ft,Qt=null,Nt=null,de=0,Me=0,Ee=!1,fe=!1,Ce=g==="smooth",Jt=!1,Te=0,le=Ce?Yh:d,Je=0,An=0,fn=-1/0,kn=0,Fe=!0;function an(W){W!==Jt&&(Jt=W,st.castShadow=!W,oe(W))}Ce&&an(!0);function tn(){kn=2}let $e=kf(i,tn);function Qe(){Fe=!0,tn()}function Gn(){let W=i.clientWidth,tt=i.clientHeight;if(!W||!tt)return!1;Fe=!1;let _t=Math.min(M,Math.max(M*le,320/Math.min(W,tt)));return m.getSize(ee),W===ee.x&&tt===ee.y&&_t===m.getPixelRatio()&&v.aspect===W/tt||(m.setDrawingBufferSize(W,tt,_t),v.aspect=W/tt,v.updateProjectionMatrix()),!0}let Un=new ResizeObserver(Qe);Un.observe(i),Ut.addEventListener("change",tn,{signal:St.signal});function ri(){let W=Nt;Nt=null,W&&i.hasPointerCapture(W.id)&&i.releasePointerCapture(W.id)}function Tn(W){W!==fe&&(fe=W,ri(),i.style.cursor=fe?"crosshair":"",fe&&(En.visible=!1))}function Wo(W){if(!Me)return!1;let tt=i.getBoundingClientRect();return!tt.width||!tt.height||(Z.set((W.clientX-tt.left)/tt.width*2-1,-(W.clientY-tt.top)/tt.height*2+1),Math.abs(Z.x)>1||Math.abs(Z.y)>1)?!1:(J.setFromCamera(Z,v),!0)}function Ki(){let W=J.intersectObjects(bi,!1)[0],tt=J.intersectObject(dt.group,!0)[0],_t=J.intersectObject(q,!0)[0],it=Yo()?J.intersectObject(pe)[0]:null,zt=Math.min(W?.distance??1/0,tt?.distance??1/0,_t?.distance??1/0);if(!it&&!Number.isFinite(zt))return null;let ne=Xo(Zn);return it&&it.distance<zt&&it.distance<=ne&&it.distance<=Xo(ni)?{kind:"ball",returned:si}:ne<zt?null:_t&&_t.distance<Math.min(W?.distance??1/0,tt?.distance??1/0)?{kind:_t.object===et||_t.object.parent===et?"door":"cabin"}:tt&&(!W||tt.distance<W.distance)?{kind:"pet"}:W&&Ih(W.point.x,W.point.z)?{kind:"ground",point:W.point}:null}function Xo(W){return J.intersectObjects(W,!1).find(_t=>{let it=_t.object.geometry.getAttribute("canopyCoverage");return!it||it.getX(_t.instanceId)>=.6})?.distance??1/0}function qo(){return!!r&&!Ee&&!e().state.mode.startsWith("fetch")}function Yo(){if(!a||Ee||fe||!pe.visible)return!1;let W=e().state.ball;return W===si&&W.deliveredAt!==void 0}i.addEventListener("pointerdown",W=>{W.button!==0||Nt||Ee||(Nt={id:W.pointerId,x:W.clientX,y:W.clientY,orbit:O,elevation:H,dragged:!1,horizontalDrag:!1,verticalDrag:!1},i.focus({preventScroll:!0}),i.setPointerCapture(W.pointerId))},{signal:St.signal}),i.addEventListener("pointermove",W=>{if(!Nt&&W.pointerType==="mouse"){if(fe){i.style.cursor="crosshair";return}let ne=qo(),ae=Yo(),ye=(ne||ae)&&Wo(W)&&(ne&&J.intersectObject(et,!0).length||ae&&J.intersectObject(pe).length)?Ki()?.kind:null;i.style.cursor=ye==="door"||ye==="ball"?"pointer":"";return}if(W.pointerId!==Nt?.id)return;let tt=W.clientX-Nt.x,_t=W.clientY-Nt.y,it=!Nt.dragged;if(it){if(Math.hypot(tt,_t)<=sl)return;Nt.dragged=!0,N!=="close"&&(Nt.orbit=O)}i.style.cursor="";let zt=Nt.orbit-tt*.005;if(N==="close"){let ne=Math.abs(tt),ae=Math.abs(_t);Nt.horizontalDrag||=ne>sl||it&&ne>=ae/2,Nt.verticalDrag||=ae>sl||it&&ae>=ne/2;let he=e().state.ball;Nt.horizontalDrag&&(he.visible&&(mt=he),D=zt),Nt.verticalDrag&&(he.visible&&(yt=he),H=pt.clamp(Nt.elevation+_t*.012,-.8,1.4))}else U=zt},{signal:St.signal}),i.addEventListener("pointerleave",()=>{i.style.cursor=""},{signal:St.signal});function Zo(W){W.pointerId===Nt?.id&&ri()}i.addEventListener("pointercancel",Zo,{signal:St.signal}),i.addEventListener("lostpointercapture",Zo,{signal:St.signal}),window.addEventListener("blur",ri,{signal:St.signal}),i.addEventListener("pointerup",W=>{if(W.pointerId!==Nt?.id)return;let{x:tt,y:_t,dragged:it}=Nt;if(ri(),it||Math.hypot(W.clientX-tt,W.clientY-_t)>sl||Ee||!Wo(W))return;let zt=Ki();if(fe)o?.(zt?.kind==="ground"?zt.point:null);else if(zt?.kind==="ball")i.style.cursor="",a(zt.returned);else if(zt?.kind==="door"&&qo())r();else if(zt?.kind==="pet")s();else if(zt?.kind==="ground"){let ne=zt.point;if(n(ne.x,ne.z)===!1)return;Ti=e().state.walkDestination,js(ne),En.visible=!0}},{signal:St.signal}),i.addEventListener("webglcontextlost",W=>{W.preventDefault(),ke()},{signal:St.signal});function rl(W){let tt=Nh(W,nt,ie.upAt,ut.stoneHeightAt,Wt);w.remove(dt.group),dt!==Lt&&Go([dt.group],[],dt.unusedGeometries),dt=tt,w.add(dt.group),_=!1,tn()}function zr(W){if(u)if(W){let tt=e().state;u.dataset.reaction=W,Qt={state:tt,until:tt.time+1.45}}else Qt=null,u.hidden=!0,delete u.dataset.reaction}function ol(W){if(!Qt)return;if(Qt.state!==W||W.time>=Qt.until){zr(null);return}Gt.setFromMatrixPosition(dt.head.matrixWorld),Gt.y+=.55,Gt.project(v);let{x:tt,y:_t,z:it}=Gt;u.hidden=Ee||Math.abs(tt)>.94||Math.abs(_t)>.85||it<-1||it>1,!u.hidden&&(u.style.left=`${(tt*.5+.5)*100}%`,u.style.top=`${(.5-_t*.5)*100}%`)}function z(W){if(N!==W){if(ri(),N==="close"||W==="close"){let tt=(W==="close"?D:U)-O,_t=O+Math.atan2(Math.sin(tt),Math.cos(tt));W==="close"?D=_t:U=_t}N=W,tn()}}function bt(){let W=e().state.ball,tt=W.visible&&mt===W,_t=W.visible&&yt===W;return{orbit:U,closeOrbit:D,closeElevation:H,manualOrbit:tt,manualElevation:_t,flight:tt||_t?W:null}}function Dt(W,tt){let _t=N==="close"&&Me?Math.atan2(v.position.x-I.x,v.position.z-I.z):O,it=Math.sin(_t),zt=Math.cos(_t);return{x:W*zt+tt*it,z:tt*zt-W*it}}function vt(){return Me?Math.atan2(v.position.x-I.x,v.position.z-I.z):O}function Pt(){let{x:W,z:tt}=e().state;return Me?Math.atan2(v.position.x-W,v.position.z-tt):O}function Kt(W,tt){let _t="",it=0;if(W.ball.visible||(mt=yt=null),N==="close"&&pe.visible&&!Ut.matches){let{mode:zt}=W;if(zt==="fetchOut"||zt==="fetchPickup"){let ne=Math.hypot(pe.position.x-W.x,pe.position.z-W.z);it=zt==="fetchPickup"?1:1-pt.smoothstep(ne,1.12,2.2),_t=it?"pickup":""}else if(zt==="fetchBack"||tt){let ne=W.ball.origin,ae=ne?Math.hypot(ne.x-W.x,ne.z-W.z):0;it=zt==="fetchBack"?1-pt.smoothstep(ae,.25,1.35):1,_t=it?"delivery":""}}return rt!==_t&&(rt=_t,Y=0,K=at=ot=0),it}function se(W,tt,_t,it){return W.set(I.x+Math.sin(tt)*_t,it,I.z+Math.cos(tt)*_t)}function jt(W,tt){return Mt.adjust(W,$t.copy(tt)).distanceTo(W)}function Se(W,tt){return It.hardDistance(W,tt,jt(W,tt))}function We(W,tt,_t){return se(F,W,tt,_t),Mt.adjust(I,F),F.distanceTo(I)>=2.75&&Mt.adjust(ft,lt.copy(F)).equals(F)&&Mt.adjust(pe.position,lt.copy(F)).equals(F)}function Ie(W,tt){if(N!=="close"||!Ut.matches&&mt!==W.ball)return!0;let{x:_t,z:it}=v.position,zt=Math.atan2(_t-W.x,it-W.z);return Math.cos(tt.yaw-zt)<-.25?!1:(ct.set(tt.x,tt.y,tt.z),Mt.adjust(ct,lt.copy(v.position)).equals(v.position))}function Oe(W,tt){if(W.mode!=="fetchBack"||!W.ball.carried)return gt=null,0;let _t=N==="close"&&!Ut.matches&&mt!==W.ball&&yt!==W.ball;if(gt===null){gt=W.time;let ae=D-Math.atan2(pe.position.x-W.x,pe.position.z-W.z),he=Math.atan2(Math.sin(ae),Math.cos(ae));Bt=_t&&Math.abs(he)>.85?-Math.sign(he):0}if(!_t||!Bt)return 0;let it=W.time-gt,zt=pt.smoothstep(it,0,.23),ne=1-pt.smoothstep(it,.42,1);return Bt*.66*zt*ne*(1-tt)}function Ne(W,tt,_t,it,zt,ne){if(!tt||mt===W.ball||Nt?.horizontalDrag)return D;let ae=Math.atan2(pe.position.x-W.x,pe.position.z-W.z),he=D-ae,ye=Math.atan2(Math.sin(he),Math.cos(he)),Ze=2.04,Ae=D;if(Math.abs(ye)>Ze){(!Y||Math.abs(ye)<Math.PI-.24)&&(Y=Math.sign(ye));let cn=Y*Ze-ye;Ae+=Math.atan2(Math.sin(cn),Math.cos(cn))*tt}if(rt!=="delivery")return Ae;if(tt>=.35&&zt>=K){K=zt+90,dt.head.getWorldPosition(ft);let cn=Ae-ae,dn=Math.atan2(Math.sin(cn),Math.cos(cn)),_n=(dn>0?-1:1)*.42,Rn=-Math.sign(dn)*pt.clamp(Math.abs(dn)-1.34,0,.68);We(Ae+Rn*tt,_t,it)?at=Rn:(!at||!We(Ae+at*tt,_t,it))&&(at=[0,_n,-_n].find(yn=>We(Ae+yn*tt,_t,it))??0)}return ot+=pt.clamp(at*tt-ot,-ne*1.1,ne*1.1),Ae+ot}function we(W){let tt=W==="smooth";tt!==Ce&&(Ce=tt,_=!1,Te=Je=0,An=performance.now()+8e3,tt?(le=Yh,an(!0),Qe()):tn())}function _e(W,tt){if(!(Ce||Ee||tt<=0)){if(tt>.08){if(Je=0,Jt||(Te+=1,Te<6))return;le<=.6?(le=Yh,an(!0)):le=le===1?.8:.6,Qe(),Te=0,An=W+(W-fn<3e3?24e3:8e3);return}if(Te=0,!Jt&&le===1||W<An||tt>.036){Je=0;return}Je+=tt,!(Je<1.5)&&(Jt?(le=.6,an(!1)):le=le===.6?.8:1,Qe(),Je=0,fn=W)}}function ze(W){if(!y)return!1;if(p.isContextLost())return ke(),!0;try{if(W<T){if(!_)return m.compile(w,v),p.flush(),_=!0,T=Math.min(T,W+1500),!0;if(m.info.programs.some(({program:tt})=>tt&&!p.getProgramParameter(tt,S.COMPLETION_STATUS_KHR)))return!0}}catch{}return y=!1,!1}function De(W){if(R)return;if(document.hidden||i.hidden){de=0,Te=0,Je=0;return}if(Ee&&Me&&kn<=0&&!Fe){de=0;return}let tt=de?(W-de)/1e3:0,_t=Math.min(tt,.1);try{if(_e(W,tt),Fe&&!Gn()||ze(W)){de=0;return}}catch(Ge){ke(Ge);return}de=W,Ee||c(_t),!Ee&&!Ut.matches&&L.update(_t);let it=e().state;dt.update(it,Ut.matches);let zt=zn(it.x,it.z);En.visible&&(it.walkDestination!==Ti||Math.hypot(it.x-En.position.x,it.z-En.position.z)<.3)&&(En.visible=!1,Ti=null);let ne=it.mode==="fetchThrow"||it.mode==="fetchOut"||it.mode==="fetchPickup",ae=ne&&it.ball.selectedLanding&&!it.ball.carried?it.ball:null;if(ae!==Ni&&(Ni=ae,fi.mesh.visible=!!ae,ae&&fi.markAt(ae.end)),pe.visible=it.ball.visible,pe.visible){let Ge=it.ball;si!==Ge&&(si=Ge,P=null,X=0,pe.rotation.set(0,0,0));let Qi=it.mode==="fetchThrow",vs=Wt(Ge.x,Ge.z)+Xe;if(pe.position.set(Ge.x,Qi?Math.max(Ge.y,vs):vs,Ge.z),Ge.gripBlend>0&&(pe.position.lerp(dt.grip.getWorldPosition(_s),Ge.gripBlend),pe.position.y=Math.max(pe.position.y,Wt(pe.position.x,pe.position.z)+Xe)),Ge.reboundProgress>X){let Zh=Ge.rebound.touchdown;ii.set(Ge.end.z-Zh.z,0,Zh.x-Ge.end.x);let Yf=ii.length()*(Ge.reboundProgress-X);pe.rotateOnWorldAxis(ii.normalize(),Yf/Xe),X=Ge.reboundProgress}else!Ee&&Qi&&Ge.reboundProgress===void 0&&pe.rotateX(_t*7);let Ms=Ge.gripBlend===1?dt.group.rotation.y:null;P!==null&&Ms!==null&&pe.rotateOnWorldAxis(tr,Ms-P),P=Ms}let he=N==="close",ye=N==="follow";Ot.set(he||ye?it.x:-.3,he?1.1+dt.shoreDrop:.45,he||ye?it.z:-.25);let Ze=it.mode==="fetchDeliver"||it.mode==="idle"&&it.time-(it.ball.deliveredAt??-1/0)<=$y,Ae=Kt(it,Ze),cn=he&&ne&&pe.visible&&!Ut.matches&&mt!==it.ball&&yt!==it.ball&&!Nt?.dragged,dn=0;if(cn){let Ge=it.mode==="fetchThrow"?.45:0,Qi=pt.lerp(pe.position.x,it.ball.end.x,Ge)-it.x,vs=pt.lerp(pe.position.z,it.ball.end.z,Ge)-it.z;dn=pt.smoothstep(Math.hypot(Qi,vs),1.2,4.6)*(1-Ae),Ot.x+=Qi*.43*dn,Ot.z+=vs*.43*dn}Ae&&(Ot.x+=(pe.position.x-it.x)*Ae*.24,Ot.z+=(pe.position.z-it.z)*Ae*.24,Ot.y=pt.lerp(Ot.y,zt+.66,Ae)),B&&!Me?I.copy(Ot):I.lerp(Ot,1-Math.exp(-4*Math.max(_t,.001)));let _n=v.aspect<.8,Rn=he?(_n?6.5:4.8)+2.8*dn:ye?_n?14:12:_n?34:24.5,yn=he?(_n?3:2.6)+.7*dn:ye?7.5:_n?28:19,oi=pt.lerp(yn,zt+1.25,Ae),wi=yt===it.ball?1:1-Ae,ai=he?Math.max(zt+.75,oi+H*wi):oi,Bi=Me?1-Math.exp(-5*_t):1,er=Oe(it,Ae),ce=he?Ne(it,Ae,Rn,ai,W,_t)+er:U,ge=er?1-Math.exp(-8*_t):Bi;O=pt.lerp(O,ce,ge),G=pt.lerp(G,Rn,Bi),V=pt.lerp(V,ai,Bi),se(v.position,O,G,V);let be=1/0;if(he){let Ge=qt.place(I,v.position,_t,Se,It.distance)??jt(I,v.position);be=It.place(I,v.position,Ge,_t)}else qt.reset(),It.reset();v.lookAt(I);let je=it.mode.startsWith("fetch"),Sn=he&&pe.visible&&it.ball.deliveredAt!==void 0&&Math.hypot(pe.position.x-it.x,pe.position.z-it.z)<1.65?pe:null;if($e.update(dt.group,v,Bf(be),be,_t,Sn,je,cn?pe:null),Ni){let Ge=v.position.distanceTo(fi.mesh.position);fi.mesh.material.opacity=pt.lerp(.6,1,pt.smoothstep(Ge,7,17))}dt.head.getWorldPosition(ft),Xt.set(it.x,zt+.65,it.z),At.update(v.position,ft,Xt,_t,Ut.matches,he?dt.paws:null),A.position.copy(v.position);try{xs.update(it,dt.paws,Jt&&pe.visible?pe.position:null),m.render(w,v)}catch(Ge){ke(Ge);return}if(m.getContext().isContextLost()){ke();return}Lt!==dt&&(Lt&&Go([Lt.group],[],Lt.unusedGeometries),Lt=dt),ol(it);let ci=!it.ball.carried&&Ze;if(!Ee&&pe.visible&&(ci||je)){let Ge=ci||it.ball.carried||it.ball.gripBlend>0;Zt?.update(pe.position,v,W,Ge?dt.group:null,je)}else Zt?.hide();kn=Math.max(0,kn-_t);let ys=!Me;Me=W,ys&&l()}function ke(W){R||(He(),h(W))}function He(){R||(R=!0,zr(null),Zt?.hide(),ri(),St.abort(),Un.disconnect(),$e.dispose(),m.setAnimationLoop(null),Lt&&Lt!==dt&&Go([Lt.group],[],Lt.unusedGeometries),Go([w],L.textures,dt.unusedGeometries),m.dispose(),m.forceContextLoss(),w.clear())}return m.setAnimationLoop(De),{replacePet:rl,dispose:He,cuePet:zr,setView:z,captureView:bt,setDisplayQuality:we,setAiming:Tn,screenMovement:Dt,callBearing:vt,petBearing:Pt,canSeeDrop:Ie,invalidate:tn,prepareThrow:k,canPlaceBall:W=>me().canPlaceBall(W),ballSupportHeight:Wt,setPaused(W){Ee=W,de=0,Te=0,Je=0,Ee&&(ri(),u&&(u.hidden=!0),Zt?.hide(),i.style.cursor="")},snapshot(){return{calls:m.info.render.calls,triangles:m.info.render.triangles,geometries:m.info.memory.geometries,textures:m.info.memory.textures,view:N}}}}export{_S as createPetWorld};
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
