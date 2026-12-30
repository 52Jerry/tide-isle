var _f=0,jh=1,yf=2;var Qh=1,vf=2,ei=3,mi=0,kt=1,Rt=2,yi=0,or=1,eu=2,tu=3,nu=4,Mf=5,Oi=100,Ef=101,bf=102,Sf=103,wf=104,Tf=200,Af=201,Rf=202,Cf=203,La=204,Da=205,Pf=206,If=207,Lf=208,Df=209,Uf=210,Nf=211,Ff=212,Of=213,Bf=214,hc=0,uc=1,dc=2,ar=3,fc=4,pc=5,mc=6,gc=7,iu=0,zf=1,Hf=2,vi=0,kf=1,Vf=2,Gf=3,Wf=4,Xf=5,Yf=6,qf=7,Ih="attached",Zf="detached",ru=300,_r=301,yr=302,Mi=303,xc=304,Po=306,gi=1e3,$n=1001,Ua=1002,fn=1003,$f=1004;var Io=1005;var Bt=1006,_c=1007;var Ei=1008;var Vn=1009,su=1010,ou=1011,ds=1012,yc=1013,zi=1014,sn=1015,Gn=1016,vc=1017,Mc=1018,fs=1020,au=35902,cu=35899,lu=1021,hu=1022,ln=1023,ts=1026,ps=1027,Ec=1028,bc=1029,uu=1030,Sc=1031;var wc=1033,Lo=33776,Do=33777,Uo=33778,No=33779,Tc=35840,Ac=35841,Rc=35842,Cc=35843,Pc=36196,Ic=37492,Lc=37496,Dc=37808,Uc=37809,Nc=37810,Fc=37811,Oc=37812,Bc=37813,zc=37814,Hc=37815,kc=37816,Vc=37817,Gc=37818,Wc=37819,Xc=37820,Yc=37821,qc=36492,Zc=36494,$c=36495,Jc=36283,Kc=36284,jc=36285,Qc=36286,Jf=2200,Kf=2201,jf=2202,Ks=2300,Na=2301,Ia=2302,rr=2400,sr=2401,js=2402,el=2500,Qf=2501;var ep=3200,tp=3201;var du=0,np=1,bi="",At="srgb",Fn="srgb-linear",Qs="linear",Et="srgb";var ir=7680;var Lh=519,ip=512,rp=513,sp=514,fu=515,op=516,ap=517,cp=518,lp=519,Fa=35044,pu=35048;var mu="300 es",Nn=2e3,eo=2001;var Kn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pd=1234567,qs=Math.PI/180,ns=180/Math.PI;function bn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function lt(i,e,t){return Math.max(e,Math.min(t,i))}function gu(i,e){return(i%e+e)%e}function Q0(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function eg(i,e,t){return i!==e?(t-i)/(e-i):0}function Zs(i,e,t){return(1-t)*i+t*e}function tg(i,e,t,n){return Zs(i,e,1-Math.exp(-t*n))}function ng(i,e=1){return e-Math.abs(gu(i,e*2)-e)}function ig(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function rg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function sg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function og(i,e){return i+Math.random()*(e-i)}function ag(i){return i*(.5-Math.random())}function cg(i){i!==void 0&&(Pd=i);let e=Pd+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lg(i){return i*qs}function hg(i){return i*ns}function ug(i){return(i&i-1)===0&&i!==0}function dg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function fg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function pg(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),m=o((n-e)/2);switch(r){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Un(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Mt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Je={DEG2RAD:qs,RAD2DEG:ns,generateUUID:bn,clamp:lt,euclideanModulo:gu,mapLinear:Q0,inverseLerp:eg,lerp:Zs,damp:tg,pingpong:ng,smoothstep:ig,smootherstep:rg,randInt:sg,randFloat:og,randFloatSpread:ag,seededRandom:cg,degToRad:lg,radToDeg:hg,isPowerOfTwo:ug,ceilPowerOfTwo:dg,floorPowerOfTwo:fg,setQuaternionFromProperEuler:pg,normalize:Mt,denormalize:Un},ue=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},vt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3],f=s[o+0],d=s[o+1],m=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*x,E=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let T=Math.sqrt(_),M=Math.atan2(T,p*E);g=Math.sin(g*M)/T,a=Math.sin(a*M)/T}let v=a*E;if(c=c*g+f*v,l=l*g+d*v,h=h*g+m*v,u=u*g+x*v,g===1-a){let T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),u=a(s/2),f=c(n/2),d=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Id.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Id.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nh.copy(this).projectOnVector(e),this.sub(nh)}reflect(e){return this.sub(nh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nh=new L,Id=new vt,at=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=r[0],g=r[3],p=r[6],E=r[1],_=r[4],v=r[7],T=r[2],M=r[5],w=r[8];return s[0]=o*x+a*E+c*T,s[3]=o*g+a*_+c*M,s[6]=o*p+a*v+c*w,s[1]=l*x+h*E+u*T,s[4]=l*g+h*_+u*M,s[7]=l*p+h*v+u*w,s[2]=f*x+d*E+m*T,s[5]=f*g+d*_+m*M,s[8]=f*p+d*v+m*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,m=t*u+n*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(r*l-h*n)*x,e[2]=(a*n-r*o)*x,e[3]=f*x,e[4]=(h*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ih.makeScale(e,t)),this}rotate(e){return this.premultiply(ih.makeRotation(-e)),this}translate(e,t){return this.premultiply(ih.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ih=new at;function xu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function to(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hp(){let i=to("canvas");return i.style.display="block",i}var Ld={};function is(i){i in Ld||(Ld[i]=!0,console.warn(i))}function up(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Dd=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ud=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function mg(){let i={enabled:!0,workingColorSpace:Fn,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Et&&(r.r=pi(r.r),r.g=pi(r.g),r.b=pi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(r.r=es(r.r),r.g=es(r.g),r.b=es(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===bi?Qs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return is("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return is("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fn]:{primaries:e,whitePoint:n,transfer:Qs,toXYZ:Dd,fromXYZ:Ud,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:At},outputColorSpaceConfig:{drawingBufferColorSpace:At}},[At]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:Dd,fromXYZ:Ud,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:At}}}),i}var mt=mg();function pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Or,Oa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Or===void 0&&(Or=to("canvas")),Or.width=e.width,Or.height=e.height;let r=Or.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Or}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=to("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=pi(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(pi(t[n]/255)*255):t[n]=pi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gg=0,rs=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=bn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(rh(r[o].image)):s.push(rh(r[o]))}else s=rh(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function rh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xg=0,sh=new L,qt=class i extends Kn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=$n,r=$n,s=Bt,o=Ei,a=ln,c=Vn,l=i.DEFAULT_ANISOTROPY,h=bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=bn(),this.name="",this.source=new rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case gi:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case Ua:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case gi:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case Ua:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qt.DEFAULT_IMAGE=null;qt.DEFAULT_MAPPING=ru;qt.DEFAULT_ANISOTROPY=1;var bt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,v=(d+1)/2,T=(p+1)/2,M=(h+f)/4,w=(u+x)/4,S=(m+g)/4;return _>v&&_>T?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=M/n,s=w/n):v>T?v<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),n=M/r,s=S/r):T<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),n=w/s,r=S/s),this.set(n,r,s,t),this}let E=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(u-x)/E,this.z=(f-h)/E,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends Kn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new qt(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Bt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new rs(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends Ba{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},no=class extends qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends qt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zt=class{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(In.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(In.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=In.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,In):In.fromBufferAttribute(s,o),In.applyMatrix4(e.matrixWorld),this.expandByPoint(In);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ia.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(e.matrixWorld),this.union(ia)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,In),In.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Fs),ra.subVectors(this.max,Fs),Br.subVectors(e.a,Fs),zr.subVectors(e.b,Fs),Hr.subVectors(e.c,Fs),Ii.subVectors(zr,Br),Li.subVectors(Hr,zr),Qi.subVectors(Br,Hr);let t=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-Qi.z,Qi.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,Qi.z,0,-Qi.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-Qi.y,Qi.x,0];return!oh(t,Br,zr,Hr,ra)||(t=[1,0,0,0,1,0,0,0,1],!oh(t,Br,zr,Hr,ra))?!1:(sa.crossVectors(Ii,Li),t=[sa.x,sa.y,sa.z],oh(t,Br,zr,Hr,ra))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,In).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(In).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},oi=[new L,new L,new L,new L,new L,new L,new L,new L],In=new L,ia=new Zt,Br=new L,zr=new L,Hr=new L,Ii=new L,Li=new L,Qi=new L,Fs=new L,ra=new L,sa=new L,er=new L;function oh(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){er.fromArray(i,s);let a=r.x*Math.abs(er.x)+r.y*Math.abs(er.y)+r.z*Math.abs(er.z),c=e.dot(er),l=t.dot(er),h=n.dot(er);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var _g=new Zt,Os=new L,ah=new L,On=class{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):_g.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Os.subVectors(e,this.center);let t=Os.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Os,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ah.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Os.copy(e.center).add(ah)),this.expandByPoint(Os.copy(e.center).sub(ah))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ai=new L,ch=new L,oa=new L,Di=new L,lh=new L,aa=new L,hh=new L,cr=class{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ch.copy(e).add(t).multiplyScalar(.5),oa.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(ch);let s=e.distanceTo(t)*.5,o=-this.direction.dot(oa),a=Di.dot(this.direction),c=-Di.dot(oa),l=Di.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=s*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ch).addScaledVector(oa,f),d}intersectSphere(e,t){ai.subVectors(e.center,this.origin);let n=ai.dot(this.direction),r=ai.dot(ai)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,r,s){lh.subVectors(t,e),aa.subVectors(n,e),hh.crossVectors(lh,aa);let o=this.direction.dot(hh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Di.subVectors(this.origin,e);let c=a*this.direction.dot(aa.crossVectors(Di,aa));if(c<0)return null;let l=a*this.direction.dot(lh.cross(Di));if(l<0||c+l>o)return null;let h=-a*Di.dot(hh);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ze=class i{constructor(e,t,n,r,s,o,a,c,l,h,u,f,d,m,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,h,u,f,d,m,x,g)}set(e,t,n,r,s,o,a,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/kr.setFromMatrixColumn(e,0).length(),s=1/kr.setFromMatrixColumn(e,1).length(),o=1/kr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-a*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f+x*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=x+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f-x*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=x-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yg,e,vg)}lookAt(e,t,n){let r=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ui.crossVectors(n,xn),Ui.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ui.crossVectors(n,xn)),Ui.normalize(),ca.crossVectors(xn,Ui),r[0]=Ui.x,r[4]=ca.x,r[8]=xn.x,r[1]=Ui.y,r[5]=ca.y,r[9]=xn.y,r[2]=Ui.z,r[6]=ca.z,r[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],g=n[10],p=n[14],E=n[3],_=n[7],v=n[11],T=n[15],M=r[0],w=r[4],S=r[8],b=r[12],y=r[1],A=r[5],P=r[9],D=r[13],N=r[2],B=r[6],F=r[10],X=r[14],H=r[3],G=r[7],K=r[11],de=r[15];return s[0]=o*M+a*y+c*N+l*H,s[4]=o*w+a*A+c*B+l*G,s[8]=o*S+a*P+c*F+l*K,s[12]=o*b+a*D+c*X+l*de,s[1]=h*M+u*y+f*N+d*H,s[5]=h*w+u*A+f*B+d*G,s[9]=h*S+u*P+f*F+d*K,s[13]=h*b+u*D+f*X+d*de,s[2]=m*M+x*y+g*N+p*H,s[6]=m*w+x*A+g*B+p*G,s[10]=m*S+x*P+g*F+p*K,s[14]=m*b+x*D+g*X+p*de,s[3]=E*M+_*y+v*N+T*H,s[7]=E*w+_*A+v*B+T*G,s[11]=E*S+_*P+v*F+T*K,s[15]=E*b+_*D+v*X+T*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+s*c*u-r*l*u-s*a*f+n*l*f+r*a*d-n*c*d)+x*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*h-s*c*h)+g*(+t*l*u-t*a*d-s*o*u+n*o*d+s*a*h-n*l*h)+p*(-r*a*h-t*c*u+t*a*f+r*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],E=u*g*l-x*f*l+x*c*d-a*g*d-u*c*p+a*f*p,_=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,v=h*x*l-m*u*l+m*a*d-o*x*d-h*a*p+o*u*p,T=m*u*c-h*x*c-m*a*f+o*x*f+h*a*g-o*u*g,M=t*E+n*_+r*v+s*T;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/M;return e[0]=E*w,e[1]=(x*f*s-u*g*s-x*r*d+n*g*d+u*r*p-n*f*p)*w,e[2]=(a*g*s-x*c*s+x*r*l-n*g*l-a*r*p+n*c*p)*w,e[3]=(u*c*s-a*f*s-u*r*l+n*f*l+a*r*d-n*c*d)*w,e[4]=_*w,e[5]=(h*g*s-m*f*s+m*r*d-t*g*d-h*r*p+t*f*p)*w,e[6]=(m*c*s-o*g*s-m*r*l+t*g*l+o*r*p-t*c*p)*w,e[7]=(o*f*s-h*c*s+h*r*l-t*f*l-o*r*d+t*c*d)*w,e[8]=v*w,e[9]=(m*u*s-h*x*s-m*n*d+t*x*d+h*n*p-t*u*p)*w,e[10]=(o*x*s-m*a*s+m*n*l-t*x*l-o*n*p+t*a*p)*w,e[11]=(h*a*s-o*u*s-h*n*l+t*u*l+o*n*d-t*a*d)*w,e[12]=T*w,e[13]=(h*x*r-m*u*r+m*n*f-t*x*f-h*n*g+t*u*g)*w,e[14]=(m*a*r-o*x*r-m*n*c+t*x*c+o*n*g-t*a*g)*w,e[15]=(o*u*r-h*a*r+h*n*c-t*u*c-o*n*f+t*a*f)*w,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,m=s*u,x=o*h,g=o*u,p=a*u,E=c*l,_=c*h,v=c*u,T=n.x,M=n.y,w=n.z;return r[0]=(1-(x+p))*T,r[1]=(d+v)*T,r[2]=(m-_)*T,r[3]=0,r[4]=(d-v)*M,r[5]=(1-(f+p))*M,r[6]=(g+E)*M,r[7]=0,r[8]=(m+_)*w,r[9]=(g-E)*w,r[10]=(1-(f+x))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=kr.set(r[0],r[1],r[2]).length(),o=kr.set(r[4],r[5],r[6]).length(),a=kr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ln.copy(this);let l=1/s,h=1/o,u=1/a;return Ln.elements[0]*=l,Ln.elements[1]*=l,Ln.elements[2]*=l,Ln.elements[4]*=h,Ln.elements[5]*=h,Ln.elements[6]*=h,Ln.elements[8]*=u,Ln.elements[9]*=u,Ln.elements[10]*=u,t.setFromRotationMatrix(Ln),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Nn,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(n-r),f=(t+e)/(t-e),d=(n+r)/(n-r),m,x;if(c)m=s/(o-s),x=o*s/(o-s);else if(a===Nn)m=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===eo)m=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Nn,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-r),f=-(t+e)/(t-e),d=-(n+r)/(n-r),m,x;if(c)m=1/(o-s),x=o/(o-s);else if(a===Nn)m=-2/(o-s),x=-(o+s)/(o-s);else if(a===eo)m=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},kr=new L,Ln=new Ze,yg=new L(0,0,0),vg=new L(1,1,1),Ui=new L,ca=new L,xn=new L,Nd=new Ze,Fd=new vt,$t=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fd.setFromEuler(this),this.setFromQuaternion(Fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$t.DEFAULT_ORDER="XYZ";var ss=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Mg=0,Od=new L,Vr=new vt,ci=new Ze,la=new L,Bs=new L,Eg=new L,bg=new vt,Bd=new L(1,0,0),zd=new L(0,1,0),Hd=new L(0,0,1),kd={type:"added"},Sg={type:"removed"},Gr={type:"childadded",child:null},uh={type:"childremoved",child:null},Ct=class i extends Kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mg++}),this.uuid=bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new L,t=new $t,n=new vt,r=new L(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ze},normalMatrix:{value:new at}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.premultiply(Vr),this}rotateX(e){return this.rotateOnAxis(Bd,e)}rotateY(e){return this.rotateOnAxis(zd,e)}rotateZ(e){return this.rotateOnAxis(Hd,e)}translateOnAxis(e,t){return Od.copy(e).applyQuaternion(this.quaternion),this.position.add(Od.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bd,e)}translateY(e){return this.translateOnAxis(zd,e)}translateZ(e){return this.translateOnAxis(Hd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?la.copy(e):la.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Bs,la,this.up):ci.lookAt(la,Bs,this.up),this.quaternion.setFromRotationMatrix(ci),r&&(ci.extractRotation(r.matrixWorld),Vr.setFromRotationMatrix(ci),this.quaternion.premultiply(Vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kd),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sg),uh.child=e,this.dispatchEvent(uh),uh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kd),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,e,Eg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,bg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Ct.DEFAULT_UP=new L(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Dn=new L,li=new L,dh=new L,hi=new L,Wr=new L,Xr=new L,Vd=new L,fh=new L,ph=new L,mh=new L,gh=new bt,xh=new bt,_h=new bt,di=class i{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Dn.subVectors(e,t),r.cross(Dn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Dn.subVectors(r,t),li.subVectors(n,t),dh.subVectors(e,t);let o=Dn.dot(Dn),a=Dn.dot(li),c=Dn.dot(dh),l=li.dot(li),h=li.dot(dh),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,hi.x),c.addScaledVector(o,hi.y),c.addScaledVector(a,hi.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return gh.setScalar(0),xh.setScalar(0),_h.setScalar(0),gh.fromBufferAttribute(e,t),xh.fromBufferAttribute(e,n),_h.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(gh,s.x),o.addScaledVector(xh,s.y),o.addScaledVector(_h,s.z),o}static isFrontFacing(e,t,n,r){return Dn.subVectors(n,t),li.subVectors(e,t),Dn.cross(li).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Dn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Wr.subVectors(r,n),Xr.subVectors(s,n),fh.subVectors(e,n);let c=Wr.dot(fh),l=Xr.dot(fh);if(c<=0&&l<=0)return t.copy(n);ph.subVectors(e,r);let h=Wr.dot(ph),u=Xr.dot(ph);if(h>=0&&u<=h)return t.copy(r);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Wr,o);mh.subVectors(e,s);let d=Wr.dot(mh),m=Xr.dot(mh);if(m>=0&&d<=m)return t.copy(s);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Xr,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Vd.subVectors(s,r),a=(u-h)/(u-h+(d-m)),t.copy(r).addScaledVector(Vd,a);let p=1/(g+x+f);return o=x*p,a=f*p,t.copy(n).addScaledVector(Wr,o).addScaledVector(Xr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},ha={h:0,s:0,l:0};function yh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=At){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=mt.workingColorSpace){if(e=gu(e,1),t=lt(t,0,1),n=lt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=yh(o,s,e+1/3),this.g=yh(o,s,e),this.b=yh(o,s,e-1/3)}return mt.colorSpaceToWorking(this,r),this}setStyle(e,t=At){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=At){let n=dp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=pi(e.r),this.g=pi(e.g),this.b=pi(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=At){return mt.workingToColorSpace(rn.copy(this),e),Math.round(lt(rn.r*255,0,255))*65536+Math.round(lt(rn.g*255,0,255))*256+Math.round(lt(rn.b*255,0,255))}getHexString(e=At){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(rn.copy(this),t);let n=rn.r,r=rn.g,s=rn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e=At){mt.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,r=rn.b;return e!==At?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(ha);let n=Zs(Ni.h,ha.h,t),r=Zs(Ni.s,ha.s,t),s=Zs(Ni.l,ha.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Ye;Ye.NAMES=dp;var wg=0,Qn=class extends Kn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=bn(),this.name="",this.type="Material",this.blending=or,this.side=mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Da,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ir,this.stencilZFail=ir,this.stencilZPass=ir,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==or&&(n.blending=this.blending),this.side!==mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==La&&(n.blendSrc=this.blendSrc),this.blendDst!==Da&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Lh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ir&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ir&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ir&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pn=class extends Qn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.combine=iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fi=Tg();function Tg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,r[c]=24,r[c|256]=24):(n[c]=31744,n[c|256]=64512,r[c]=13,r[c|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Ag(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=lt(i,-65504,65504),fi.floatView[0]=i;let e=fi.uint32View[0],t=e>>23&511;return fi.baseTable[t]+((e&8388607)>>fi.shiftTable[t])}function Rg(i){let e=i>>10;return fi.uint32View[0]=fi.mantissaTable[fi.offsetTable[e]+(i&1023)]+fi.exponentTable[e],fi.floatView[0]}var Sn=class{static toHalfFloat(e){return Ag(e)}static fromHalfFloat(e){return Rg(e)}},Ot=new L,ua=new ue,Cg=0,pt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Cg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Fa,this.updateRanges=[],this.gpuType=sn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ua.fromBufferAttribute(this,t),ua.applyMatrix3(e),this.setXY(t,ua.x,ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix3(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyMatrix4(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.applyNormalMatrix(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ot.fromBufferAttribute(this,t),Ot.transformDirection(e),this.setXYZ(t,Ot.x,Ot.y,Ot.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Un(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Un(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Un(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Un(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array),s=Mt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Fa&&(e.usage=this.usage),e}};var lr=class extends pt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var io=class extends pt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var me=class extends pt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Pg=0,En=new Ze,vh=new Ct,Yr=new L,_n=new Zt,zs=new Zt,Yt=new L,Ke=class i extends Kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xu(e)?io:lr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new at().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,n){return En.makeTranslation(e,t,n),this.applyMatrix4(En),this}scale(e,t,n){return En.makeScale(e,t,n),this.applyMatrix4(En),this}lookAt(e){return vh.lookAt(e),vh.updateMatrix(),this.applyMatrix4(vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yr).negate(),this.translate(Yr.x,Yr.y,Yr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new me(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];_n.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){let n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(_n.min,zs.min),_n.expandByPoint(Yt),Yt.addVectors(_n.max,zs.max),_n.expandByPoint(Yt)):(_n.expandByPoint(zs.min),_n.expandByPoint(zs.max))}_n.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(Yt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Yt.fromBufferAttribute(a,l),c&&(Yr.fromBufferAttribute(e,l),Yt.add(Yr)),r=Math.max(r,n.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<n.count;S++)a[S]=new L,c[S]=new L;let l=new L,h=new L,u=new L,f=new ue,d=new ue,m=new ue,x=new L,g=new L;function p(S,b,y){l.fromBufferAttribute(n,S),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,y),f.fromBufferAttribute(s,S),d.fromBufferAttribute(s,b),m.fromBufferAttribute(s,y),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let A=1/(d.x*m.y-m.x*d.y);isFinite(A)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(A),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(A),a[S].add(x),a[b].add(x),a[y].add(x),c[S].add(g),c[b].add(g),c[y].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let S=0,b=E.length;S<b;++S){let y=E[S],A=y.start,P=y.count;for(let D=A,N=A+P;D<N;D+=3)p(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let _=new L,v=new L,T=new L,M=new L;function w(S){T.fromBufferAttribute(r,S),M.copy(T);let b=a[S];_.copy(b),_.sub(T.multiplyScalar(T.dot(b))).normalize(),v.crossVectors(M,b);let A=v.dot(c[S])<0?-1:1;o.setXYZW(S,_.x,_.y,_.z,A)}for(let S=0,b=E.length;S<b;++S){let y=E[S],A=y.start,P=y.count;for(let D=A,N=A+P;D<N;D+=3)w(e.getX(D+0)),w(e.getX(D+1)),w(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new L,s=new L,o=new L,a=new L,c=new L,l=new L,h=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new pt(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gd=new Ze,tr=new cr,da=new On,Wd=new L,fa=new L,pa=new L,ma=new L,Mh=new L,ga=new L,Xd=new L,xa=new L,ft=class extends Ct{constructor(e=new Ke,t=new pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){ga.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(Mh.fromBufferAttribute(u,e),o?ga.addScaledVector(Mh,h):ga.addScaledVector(Mh.sub(t),h))}t.add(ga)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),da.copy(n.boundingSphere),da.applyMatrix4(s),tr.copy(e.ray).recast(e.near),!(da.containsPoint(tr.origin)===!1&&(tr.intersectSphere(da,Wd)===null||tr.origin.distanceToSquared(Wd)>(e.far-e.near)**2))&&(Gd.copy(s).invert(),tr.copy(e.ray).applyMatrix4(Gd),!(n.boundingBox!==null&&tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,tr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],E=Math.max(g.start,d.start),_=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let v=E,T=_;v<T;v+=3){let M=a.getX(v),w=a.getX(v+1),S=a.getX(v+2);r=_a(this,p,e,n,l,h,u,M,w,S),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let E=a.getX(g),_=a.getX(g+1),v=a.getX(g+2);r=_a(this,o,e,n,l,h,u,E,_,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=o[g.materialIndex],E=Math.max(g.start,d.start),_=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=E,T=_;v<T;v+=3){let M=v,w=v+1,S=v+2;r=_a(this,p,e,n,l,h,u,M,w,S),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let E=g,_=g+1,v=g+2;r=_a(this,o,e,n,l,h,u,E,_,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Ig(i,e,t,n,r,s,o,a){let c;if(e.side===kt?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===mi,a),c===null)return null;xa.copy(a),xa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(xa);return l<t.near||l>t.far?null:{distance:l,point:xa.clone(),object:i}}function _a(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,fa),i.getVertexPosition(c,pa),i.getVertexPosition(l,ma);let h=Ig(i,e,t,n,fa,pa,ma,Xd);if(h){let u=new L;di.getBarycoord(Xd,fa,pa,ma,u),r&&(h.uv=di.getInterpolatedAttribute(r,a,c,l,u,new ue)),s&&(h.uv1=di.getInterpolatedAttribute(s,a,c,l,u,new ue)),o&&(h.normal=di.getInterpolatedAttribute(o,a,c,l,u,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new L,materialIndex:0};di.getNormal(fa,pa,ma,f.normal),h.face=f,h.barycoord=u}return h}var jt=class i extends Ke{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new me(l,3)),this.setAttribute("normal",new me(h,3)),this.setAttribute("uv",new me(u,2));function m(x,g,p,E,_,v,T,M,w,S,b){let y=v/w,A=T/S,P=v/2,D=T/2,N=M/2,B=w+1,F=S+1,X=0,H=0,G=new L;for(let K=0;K<F;K++){let de=K*A-D;for(let xe=0;xe<B;xe++){let k=xe*y-P;G[x]=k*E,G[g]=de*_,G[p]=N,l.push(G.x,G.y,G.z),G[x]=0,G[g]=0,G[p]=M>0?1:-1,h.push(G.x,G.y,G.z),u.push(xe/w),u.push(1-K/S),X+=1}}for(let K=0;K<S;K++)for(let de=0;de<w;de++){let xe=f+de+B*K,k=f+de+B*(K+1),ke=f+(de+1)+B*(K+1),Ue=f+(de+1)+B*K;c.push(xe,k,Ue),c.push(k,ke,Ue),H+=6}a.addGroup(d,H,b),d+=H,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function on(i){let e={};for(let t=0;t<i.length;t++){let n=vr(i[t]);for(let r in n)e[r]=n[r]}return e}function Lg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _u(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var fp={clone:vr,merge:on},Dg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ug=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Qn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dg,this.fragmentShader=Ug,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vr(e.uniforms),this.uniformsGroups=Lg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ro=class extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fi=new L,Yd=new ue,qd=new ue,dn=class extends ro{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ns*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ns*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z),Fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fi.x,Fi.y).multiplyScalar(-e/Fi.z)}getViewSize(e,t){return this.getViewBounds(e,Yd,qd),t.subVectors(qd,Yd)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(qs*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qr=-90,Zr=1,Ha=class extends Ct{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new dn(qr,Zr,e,t);r.layers=this.layers,this.add(r);let s=new dn(qr,Zr,e,t);s.layers=this.layers,this.add(s);let o=new dn(qr,Zr,e,t);o.layers=this.layers,this.add(o);let a=new dn(qr,Zr,e,t);a.layers=this.layers,this.add(a);let c=new dn(qr,Zr,e,t);c.layers=this.layers,this.add(c);let l=new dn(qr,Zr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===eo)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},so=class extends qt{constructor(e=[],t=_r,n,r,s,o,a,c,l,h){super(e,t,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ka=class extends jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new so(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new jt(5,5,5),s=new cn({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:yi});s.uniforms.tEquirect.value=t;let o=new ft(r,s),a=t.minFilter;return t.minFilter===Ei&&(t.minFilter=Bt),new Ha(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},_t=class extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ng={type:"move"},os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ng)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}};var Dh=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Uh=class extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $t,this.environmentIntensity=1,this.environmentRotation=new $t,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Va=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Fa,this.updateRanges=[],this.version=0,this.uuid=bn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},an=new L,oo=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Un(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Mt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Un(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Un(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Un(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Un(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Mt(t,this.array),n=Mt(n,this.array),r=Mt(r,this.array),s=Mt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new pt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ga=class extends Qn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},$r,Hs=new L,Jr=new L,Kr=new L,jr=new ue,ks=new ue,pp=new Ze,ya=new L,Vs=new L,va=new L,Zd=new ue,Eh=new ue,$d=new ue,Nh=class extends Ct{constructor(e=new Ga){if(super(),this.isSprite=!0,this.type="Sprite",$r===void 0){$r=new Ke;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Va(t,5);$r.setIndex([0,1,2,0,2,3]),$r.setAttribute("position",new oo(n,3,0,!1)),$r.setAttribute("uv",new oo(n,2,3,!1))}this.geometry=$r,this.material=e,this.center=new ue(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Jr.setFromMatrixScale(this.matrixWorld),pp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Kr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Jr.multiplyScalar(-Kr.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Ma(ya.set(-.5,-.5,0),Kr,o,Jr,r,s),Ma(Vs.set(.5,-.5,0),Kr,o,Jr,r,s),Ma(va.set(.5,.5,0),Kr,o,Jr,r,s),Zd.set(0,0),Eh.set(1,0),$d.set(1,1);let a=e.ray.intersectTriangle(ya,Vs,va,!1,Hs);if(a===null&&(Ma(Vs.set(-.5,.5,0),Kr,o,Jr,r,s),Eh.set(0,1),a=e.ray.intersectTriangle(ya,va,Vs,!1,Hs),a===null))return;let c=e.ray.origin.distanceTo(Hs);c<e.near||c>e.far||t.push({distance:c,point:Hs.clone(),uv:di.getInterpolation(Hs,ya,Vs,va,Zd,Eh,$d,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ma(i,e,t,n,r,s){jr.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(ks.x=s*jr.x-r*jr.y,ks.y=r*jr.x+s*jr.y):ks.copy(jr),i.copy(e),i.x+=ks.x,i.y+=ks.y,i.applyMatrix4(pp)}var Jd=new L,Kd=new bt,jd=new bt,Fg=new L,Qd=new Ze,Ea=new L,bh=new On,ef=new Ze,Sh=new cr,ao=class extends ft{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ih,this.bindMatrix=new Ze,this.bindMatrixInverse=new Ze,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Zt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ea),this.boundingBox.expandByPoint(Ea)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new On),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ea),this.boundingSphere.expandByPoint(Ea)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bh.copy(this.boundingSphere),bh.applyMatrix4(r),e.ray.intersectsSphere(bh)!==!1&&(ef.copy(r).invert(),Sh.copy(e.ray).applyMatrix4(ef),!(this.boundingBox!==null&&Sh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Sh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new bt,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ih?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;Kd.fromBufferAttribute(r.attributes.skinIndex,e),jd.fromBufferAttribute(r.attributes.skinWeight,e),Jd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=jd.getComponent(s);if(o!==0){let a=Kd.getComponent(s);Qd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Fg.copy(Jd).applyMatrix4(Qd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},yn=class extends Ct{constructor(){super(),this.isBone=!0,this.type="Bone"}},Bi=class extends qt{constructor(e=null,t=1,n=1,r,s,o,a,c,l=fn,h=fn,u,f){super(null,o,a,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tf=new Ze,Og=new Ze,co=class i{constructor(e=[],t=[]){this.uuid=bn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ze)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ze;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:Og;tf.multiplyMatrices(a,t[s]),tf.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Bi(t,e,e,ln,sn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new yn),this.bones.push(o),this.boneInverses.push(new Ze().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},lo=class extends pt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qr=new Ze,nf=new Ze,ba=[],rf=new Zt,Bg=new Ze,Gs=new ft,Ws=new On,Ft=class extends ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new lo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,Bg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),rf.copy(e.boundingBox).applyMatrix4(Qr),this.boundingBox.union(rf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),Ws.copy(e.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(Ws)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ws.copy(this.boundingSphere),Ws.applyMatrix4(n),e.ray.intersectsSphere(Ws)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Qr),nf.multiplyMatrices(n,Qr),Gs.matrixWorld=nf,Gs.raycast(e,ba);for(let o=0,a=ba.length;o<a;o++){let c=ba[o];c.instanceId=s,c.object=this,t.push(c)}ba.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new lo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bi(new Float32Array(r*this.count),r,this.count,Ec,sn));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},wh=new L,zg=new L,Hg=new at,Zn=class{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wh.subVectors(n,t).cross(zg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(wh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Hg.getNormalMatrix(e),r=this.coplanarPoint(wh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},nr=new On,kg=new ue(.5,.5),Sa=new L,as=class{constructor(e=new Zn,t=new Zn,n=new Zn,r=new Zn,s=new Zn,o=new Zn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],m=s[8],x=s[9],g=s[10],p=s[11],E=s[12],_=s[13],v=s[14],T=s[15];if(r[0].setComponents(l-o,d-h,p-m,T-E).normalize(),r[1].setComponents(l+o,d+h,p+m,T+E).normalize(),r[2].setComponents(l+a,d+u,p+x,T+_).normalize(),r[3].setComponents(l-a,d-u,p-x,T-_).normalize(),n)r[4].setComponents(c,f,g,v).normalize(),r[5].setComponents(l-c,d-f,p-g,T-v).normalize();else if(r[4].setComponents(l-c,d-f,p-g,T-v).normalize(),t===Nn)r[5].setComponents(l+c,d+f,p+g,T+v).normalize();else if(t===eo)r[5].setComponents(c,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){nr.center.set(0,0,0);let t=kg.distanceTo(e.center);return nr.radius=.7071067811865476+t,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Sa.x=r.normal.x>0?e.max.x:e.min.x,Sa.y=r.normal.y>0?e.max.y:e.min.y,Sa.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ho=class extends Qn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Wa=new L,Xa=new L,sf=new Ze,Xs=new cr,wa=new On,Th=new L,of=new L,Ya=class extends Ct{constructor(e=new Ke,t=new ho){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Wa.fromBufferAttribute(t,r-1),Xa.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Wa.distanceTo(Xa);e.setAttribute("lineDistance",new me(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),wa.radius+=s,e.ray.intersectsSphere(wa)===!1)return;sf.copy(r).invert(),Xs.copy(e.ray).applyMatrix4(sf);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),E=h.getX(x+1),_=Ta(this,e,Xs,c,p,E,x);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Ta(this,e,Xs,c,x,g,m-1);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,g=m-1;x<g;x+=l){let p=Ta(this,e,Xs,c,x,x+1,x);p&&t.push(p)}if(this.isLineLoop){let x=Ta(this,e,Xs,c,m-1,d,m-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ta(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(Wa.fromBufferAttribute(a,r),Xa.fromBufferAttribute(a,s),t.distanceSqToSegment(Wa,Xa,Th,of)>n)return;Th.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Th);if(!(l<e.near||l>e.far))return{distance:l,point:of.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var af=new L,cf=new L,qa=class extends Ya{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)af.fromBufferAttribute(t,r),cf.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+af.distanceTo(cf);e.setAttribute("lineDistance",new me(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var mn=class extends qt{constructor(e,t,n,r,s,o,a,c,l){super(e,t,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},uo=class extends qt{constructor(e,t,n=zi,r,s,o,a=fn,c=fn,l,h=ts,u=1){if(h!==ts&&h!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},fo=class extends qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Fh=class i extends Ke{constructor(e=1,t=1,n=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:s},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,m=n*2+s,x=r+1,g=new L,p=new L;for(let E=0;E<=m;E++){let _=0,v=0,T=0,M=0;if(E<=n){let b=E/n,y=b*Math.PI/2;v=-h-e*Math.cos(y),T=e*Math.sin(y),M=-e*Math.cos(y),_=b*u}else if(E<=n+s){let b=(E-n)/s;v=-h+b*t,T=e,M=0,_=u+b*f}else{let b=(E-n-s)/n,y=b*Math.PI/2;v=h+e*Math.sin(y),T=e*Math.cos(y),M=e*Math.sin(y),_=u+f+b*u}let w=Math.max(0,Math.min(1,_/d)),S=0;E===0?S=.5/r:E===m&&(S=-.5/r);for(let b=0;b<=r;b++){let y=b/r,A=y*Math.PI*2,P=Math.sin(A),D=Math.cos(A);p.x=-T*D,p.y=v,p.z=T*P,a.push(p.x,p.y,p.z),g.set(-T*D,M,T*P),g.normalize(),c.push(g.x,g.y,g.z),l.push(y+S,w)}if(E>0){let b=(E-1)*x;for(let y=0;y<r;y++){let A=b+y,P=b+y+1,D=E*x+y,N=E*x+y+1;o.push(A,P,D),o.push(P,N,D)}}}this.setIndex(o),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},po=class i extends Ke{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new L,h=new ue;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new me(o,3)),this.setAttribute("normal",new me(a,3)),this.setAttribute("uv",new me(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},zt=class i extends Ke{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],m=0,x=[],g=n/2,p=0;E(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(d,2));function E(){let v=new L,T=new L,M=0,w=(t-e)/n;for(let S=0;S<=s;S++){let b=[],y=S/s,A=y*(t-e)+e;for(let P=0;P<=r;P++){let D=P/r,N=D*c+a,B=Math.sin(N),F=Math.cos(N);T.x=A*B,T.y=-y*n+g,T.z=A*F,u.push(T.x,T.y,T.z),v.set(B,w,F).normalize(),f.push(v.x,v.y,v.z),d.push(D,1-y),b.push(m++)}x.push(b)}for(let S=0;S<r;S++)for(let b=0;b<s;b++){let y=x[b][S],A=x[b+1][S],P=x[b+1][S+1],D=x[b][S+1];(e>0||b!==0)&&(h.push(y,A,D),M+=3),(t>0||b!==s-1)&&(h.push(A,P,D),M+=3)}l.addGroup(p,M,0),p+=M}function _(v){let T=m,M=new ue,w=new L,S=0,b=v===!0?e:t,y=v===!0?1:-1;for(let P=1;P<=r;P++)u.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),m++;let A=m;for(let P=0;P<=r;P++){let N=P/r*c+a,B=Math.cos(N),F=Math.sin(N);w.x=b*F,w.y=g*y,w.z=b*B,u.push(w.x,w.y,w.z),f.push(0,y,0),M.x=B*.5+.5,M.y=F*.5*y+.5,d.push(M.x,M.y),m++}for(let P=0;P<r;P++){let D=T+P,N=A+P;v===!0?h.push(N,N+1,D):h.push(N+1,N,D),S+=3}l.addGroup(p,S,v===!0?1:2),p+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mo=class i extends zt{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Za=class i extends Ke{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),l(n),h(),this.setAttribute("position",new me(s,3)),this.setAttribute("normal",new me(s.slice(),3)),this.setAttribute("uv",new me(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(E){let _=new L,v=new L,T=new L;for(let M=0;M<t.length;M+=3)d(t[M+0],_),d(t[M+1],v),d(t[M+2],T),c(_,v,T,E)}function c(E,_,v,T){let M=T+1,w=[];for(let S=0;S<=M;S++){w[S]=[];let b=E.clone().lerp(v,S/M),y=_.clone().lerp(v,S/M),A=M-S;for(let P=0;P<=A;P++)P===0&&S===M?w[S][P]=b:w[S][P]=b.clone().lerp(y,P/A)}for(let S=0;S<M;S++)for(let b=0;b<2*(M-S)-1;b++){let y=Math.floor(b/2);b%2===0?(f(w[S][y+1]),f(w[S+1][y]),f(w[S][y])):(f(w[S][y+1]),f(w[S+1][y+1]),f(w[S+1][y]))}}function l(E){let _=new L;for(let v=0;v<s.length;v+=3)_.x=s[v+0],_.y=s[v+1],_.z=s[v+2],_.normalize().multiplyScalar(E),s[v+0]=_.x,s[v+1]=_.y,s[v+2]=_.z}function h(){let E=new L;for(let _=0;_<s.length;_+=3){E.x=s[_+0],E.y=s[_+1],E.z=s[_+2];let v=g(E)/2/Math.PI+.5,T=p(E)/Math.PI+.5;o.push(v,1-T)}m(),u()}function u(){for(let E=0;E<o.length;E+=6){let _=o[E+0],v=o[E+2],T=o[E+4],M=Math.max(_,v,T),w=Math.min(_,v,T);M>.9&&w<.1&&(_<.2&&(o[E+0]+=1),v<.2&&(o[E+2]+=1),T<.2&&(o[E+4]+=1))}}function f(E){s.push(E.x,E.y,E.z)}function d(E,_){let v=E*3;_.x=e[v+0],_.y=e[v+1],_.z=e[v+2]}function m(){let E=new L,_=new L,v=new L,T=new L,M=new ue,w=new ue,S=new ue;for(let b=0,y=0;b<s.length;b+=9,y+=6){E.set(s[b+0],s[b+1],s[b+2]),_.set(s[b+3],s[b+4],s[b+5]),v.set(s[b+6],s[b+7],s[b+8]),M.set(o[y+0],o[y+1]),w.set(o[y+2],o[y+3]),S.set(o[y+4],o[y+5]),T.copy(E).add(_).add(v).divideScalar(3);let A=g(T);x(M,y+0,E,A),x(w,y+2,_,A),x(S,y+4,v,A)}}function x(E,_,v,T){T<0&&E.x===1&&(o[_]=E.x-1),v.x===0&&v.z===0&&(o[_]=T/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function p(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let h=n[r],f=n[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new ue:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new L,r=[],s=[],o=[],a=new L,c=new Ze;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new L)}s[0]=new L,o[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(lt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(lt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},cs=class extends vn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ue){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$a=class extends cs{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yu(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let f=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Aa=new L,Ah=new yu,Rh=new yu,Ch=new yu,Qt=class extends vn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new L){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Aa.subVectors(r[0],r[1]).add(r[0]),l=Aa);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Aa.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Aa),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Ah.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),Rh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),Ch.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Ah.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Rh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ch.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Ah.calc(c),Rh.calc(c),Ch.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new L().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lf(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function Vg(i,e){let t=1-i;return t*t*e}function Gg(i,e){return 2*(1-i)*i*e}function Wg(i,e){return i*i*e}function $s(i,e,t,n){return Vg(i,e)+Gg(i,t)+Wg(i,n)}function Xg(i,e){let t=1-i;return t*t*t*e}function Yg(i,e){let t=1-i;return 3*t*t*i*e}function qg(i,e){return 3*(1-i)*i*i*e}function Zg(i,e){return i*i*i*e}function Js(i,e,t,n,r){return Xg(i,e)+Yg(i,t)+qg(i,n)+Zg(i,r)}var go=class extends vn{constructor(e=new ue,t=new ue,n=new ue,r=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ue){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Js(e,r.x,s.x,o.x,a.x),Js(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ja=class extends vn{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Js(e,r.x,s.x,o.x,a.x),Js(e,r.y,s.y,o.y,a.y),Js(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xo=class extends vn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ka=class extends vn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends vn{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set($s(e,r.x,s.x,o.x),$s(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends vn{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set($s(e,r.x,s.x,o.x),$s(e,r.y,s.y,o.y),$s(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(lf(a,c.x,l.x,h.x,u.x),lf(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ue().fromArray(r))}return this}},ja=Object.freeze({__proto__:null,ArcCurve:$a,CatmullRomCurve3:Qt,CubicBezierCurve:go,CubicBezierCurve3:Ja,EllipseCurve:cs,LineCurve:xo,LineCurve3:Ka,QuadraticBezierCurve:_o,QuadraticBezierCurve3:yo,SplineCurve:vo}),Qa=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ja[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new ja[r.type]().fromJSON(r))}return this}},hr=class extends Qa{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xo(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new _o(this.currentPoint.clone(),new ue(e,t),new ue(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new go(this.currentPoint.clone(),new ue(e,t),new ue(n,r),new ue(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new vo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){let l=new cs(e,t,n,r,s,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Lt=class extends hr{constructor(e){super(e),this.uuid=bn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new hr().fromJSON(r))}return this}};function $g(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=mp(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=ex(i,e,s,t)),i.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=t;f<r;f+=t){let d=i[f],m=i[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Mo(s,o,t,a,c,l,0),o}function mp(i,e,t,n,r){let s;if(r===ux(i,e,t,n)>0)for(let o=e;o<t;o+=n)s=hf(o/n|0,i[o],i[o+1],s);else for(let o=t-n;o>=e;o-=n)s=hf(o/n|0,i[o],i[o+1],s);return s&&ls(s,s.next)&&(bo(s),s=s.next),s}function ur(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ls(t,t.next)||Ut(t.prev,t,t.next)===0)){if(bo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Mo(i,e,t,n,r,s,o){if(!i)return;!o&&s&&sx(i,n,r,s);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?Kg(i,n,r,s):Jg(i)){e.push(c.i,i.i,l.i),bo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=jg(ur(i),e),Mo(i,e,t,n,r,s,2)):o===2&&Qg(i,e,t,n,r,s):Mo(ur(i),e,t,n,r,s,1);break}}}function Jg(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(r,s,o),u=Math.min(a,c,l),f=Math.max(r,s,o),d=Math.max(a,c,l),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Ys(r,a,s,c,o,l,m.x,m.y)&&Ut(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Kg(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Ut(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,h=r.y,u=s.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),x=Math.max(a,c,l),g=Math.max(h,u,f),p=Oh(d,m,e,t,n),E=Oh(x,g,e,t,n),_=i.prevZ,v=i.nextZ;for(;_&&_.z>=p&&v&&v.z<=E;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==r&&_!==o&&Ys(a,h,c,u,l,f,_.x,_.y)&&Ut(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==r&&v!==o&&Ys(a,h,c,u,l,f,v.x,v.y)&&Ut(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=p;){if(_.x>=d&&_.x<=x&&_.y>=m&&_.y<=g&&_!==r&&_!==o&&Ys(a,h,c,u,l,f,_.x,_.y)&&Ut(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=E;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=g&&v!==r&&v!==o&&Ys(a,h,c,u,l,f,v.x,v.y)&&Ut(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function jg(i,e){let t=i;do{let n=t.prev,r=t.next.next;!ls(n,r)&&xp(n,t,t.next,r)&&Eo(n,r)&&Eo(r,n)&&(e.push(n.i,t.i,r.i),bo(t),bo(t.next),t=i=r),t=t.next}while(t!==i);return ur(t)}function Qg(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cx(o,a)){let c=_p(o,a);o=ur(o,o.next),c=ur(c,c.next),Mo(o,e,t,n,r,s,0),Mo(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function ex(i,e,t,n){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=mp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(ax(l))}r.sort(tx);for(let s=0;s<r.length;s++)t=nx(r[s],t);return t}function tx(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=n-r}return t}function nx(i,e){let t=ix(i,e);if(!t)return e;let n=_p(t,i);return ur(n,n.next),ur(t,t.next)}function ix(i,e){let t=e,n=i.x,r=i.y,s=-1/0,o;if(ls(i,t))return t;do{if(ls(i,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&gp(r<l?n:s,r,c,l,r<l?s:n,r,t.x,t.y)){let u=Math.abs(r-t.y)/(n-t.x);Eo(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&rx(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function rx(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function sx(i,e,t,n){let r=i;do r.z===0&&(r.z=Oh(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,ox(r)}function ox(i){let e,t=1;do{let n=i,r;i=null;let s=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,t*=2}while(e>1);return i}function Oh(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ax(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function gp(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Ys(i,e,t,n,r,s,o,a){return!(i===o&&e===a)&&gp(i,e,t,n,r,s,o,a)}function cx(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!lx(i,e)&&(Eo(i,e)&&Eo(e,i)&&hx(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||ls(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ls(i,e){return i.x===e.x&&i.y===e.y}function xp(i,e,t,n){let r=Ca(Ut(i,e,t)),s=Ca(Ut(i,e,n)),o=Ca(Ut(t,n,i)),a=Ca(Ut(t,n,e));return!!(r!==s&&o!==a||r===0&&Ra(i,t,e)||s===0&&Ra(i,n,e)||o===0&&Ra(t,i,n)||a===0&&Ra(t,e,n))}function Ra(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Ca(i){return i>0?1:i<0?-1:0}function lx(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&xp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Eo(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function hx(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function _p(i,e){let t=Bh(i.i,i.x,i.y),n=Bh(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function hf(i,e,t,n){let r=Bh(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function bo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ux(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var zh=class{static triangulate(e,t,n=2){return $g(e,t,n)}},Jn=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];uf(e),df(n,e);let o=e.length;t.forEach(uf);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,df(n,t[c]);let a=zh.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function uf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function df(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Bn=class i extends Ke{constructor(e=new Lt([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new me(r,3)),this.setAttribute("uv",new me(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,E=t.UVGenerator!==void 0?t.UVGenerator:dx,_,v=!1,T,M,w,S;p&&(_=p.getSpacedPoints(h),v=!0,f=!1,T=p.computeFrenetFrames(h,!1),M=new L,w=new L,S=new L),f||(g=0,d=0,m=0,x=0);let b=a.extractPoints(l),y=b.shape,A=b.holes;if(!Jn.isClockWise(y)){y=y.reverse();for(let fe=0,ae=A.length;fe<ae;fe++){let se=A[fe];Jn.isClockWise(se)&&(A[fe]=se.reverse())}}function D(fe){let se=10000000000000001e-36,ce=fe[0];for(let Ce=1;Ce<=fe.length;Ce++){let ve=Ce%fe.length,Ie=fe[ve],rt=Ie.x-ce.x,tt=Ie.y-ce.y,U=rt*rt+tt*tt,R=Math.max(Math.abs(Ie.x),Math.abs(Ie.y),Math.abs(ce.x),Math.abs(ce.y)),Z=se*R*R;if(U<=Z){fe.splice(ve,1),Ce--;continue}ce=Ie}}D(y),A.forEach(D);let N=A.length,B=y;for(let fe=0;fe<N;fe++){let ae=A[fe];y=y.concat(ae)}function F(fe,ae,se){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),fe.clone().addScaledVector(ae,se)}let X=y.length;function H(fe,ae,se){let ce,Ce,ve,Ie=fe.x-ae.x,rt=fe.y-ae.y,tt=se.x-fe.x,U=se.y-fe.y,R=Ie*Ie+rt*rt,Z=Ie*U-rt*tt;if(Math.abs(Z)>Number.EPSILON){let ee=Math.sqrt(R),pe=Math.sqrt(tt*tt+U*U),ne=ae.x-rt/ee,Ve=ae.y+Ie/ee,Ae=se.x-U/pe,qe=se.y+tt/pe,He=((Ae-ne)*U-(qe-Ve)*tt)/(Ie*U-rt*tt);ce=ne+Ie*He-fe.x,Ce=Ve+rt*He-fe.y;let ge=ce*ce+Ce*Ce;if(ge<=2)return new ue(ce,Ce);ve=Math.sqrt(ge/2)}else{let ee=!1;Ie>Number.EPSILON?tt>Number.EPSILON&&(ee=!0):Ie<-Number.EPSILON?tt<-Number.EPSILON&&(ee=!0):Math.sign(rt)===Math.sign(U)&&(ee=!0),ee?(ce=-rt,Ce=Ie,ve=Math.sqrt(R)):(ce=Ie,Ce=rt,ve=Math.sqrt(R/2))}return new ue(ce/ve,Ce/ve)}let G=[];for(let fe=0,ae=B.length,se=ae-1,ce=fe+1;fe<ae;fe++,se++,ce++)se===ae&&(se=0),ce===ae&&(ce=0),G[fe]=H(B[fe],B[se],B[ce]);let K=[],de,xe=G.concat();for(let fe=0,ae=N;fe<ae;fe++){let se=A[fe];de=[];for(let ce=0,Ce=se.length,ve=Ce-1,Ie=ce+1;ce<Ce;ce++,ve++,Ie++)ve===Ce&&(ve=0),Ie===Ce&&(Ie=0),de[ce]=H(se[ce],se[ve],se[Ie]);K.push(de),xe=xe.concat(de)}let k;if(g===0)k=Jn.triangulateShape(B,A);else{let fe=[],ae=[];for(let se=0;se<g;se++){let ce=se/g,Ce=d*Math.cos(ce*Math.PI/2),ve=m*Math.sin(ce*Math.PI/2)+x;for(let Ie=0,rt=B.length;Ie<rt;Ie++){let tt=F(B[Ie],G[Ie],ve);Be(tt.x,tt.y,-Ce),ce===0&&fe.push(tt)}for(let Ie=0,rt=N;Ie<rt;Ie++){let tt=A[Ie];de=K[Ie];let U=[];for(let R=0,Z=tt.length;R<Z;R++){let ee=F(tt[R],de[R],ve);Be(ee.x,ee.y,-Ce),ce===0&&U.push(ee)}ce===0&&ae.push(U)}}k=Jn.triangulateShape(fe,ae)}let ke=k.length,Ue=m+x;for(let fe=0;fe<X;fe++){let ae=f?F(y[fe],xe[fe],Ue):y[fe];v?(w.copy(T.normals[0]).multiplyScalar(ae.x),M.copy(T.binormals[0]).multiplyScalar(ae.y),S.copy(_[0]).add(w).add(M),Be(S.x,S.y,S.z)):Be(ae.x,ae.y,0)}for(let fe=1;fe<=h;fe++)for(let ae=0;ae<X;ae++){let se=f?F(y[ae],xe[ae],Ue):y[ae];v?(w.copy(T.normals[fe]).multiplyScalar(se.x),M.copy(T.binormals[fe]).multiplyScalar(se.y),S.copy(_[fe]).add(w).add(M),Be(S.x,S.y,S.z)):Be(se.x,se.y,u/h*fe)}for(let fe=g-1;fe>=0;fe--){let ae=fe/g,se=d*Math.cos(ae*Math.PI/2),ce=m*Math.sin(ae*Math.PI/2)+x;for(let Ce=0,ve=B.length;Ce<ve;Ce++){let Ie=F(B[Ce],G[Ce],ce);Be(Ie.x,Ie.y,u+se)}for(let Ce=0,ve=A.length;Ce<ve;Ce++){let Ie=A[Ce];de=K[Ce];for(let rt=0,tt=Ie.length;rt<tt;rt++){let U=F(Ie[rt],de[rt],ce);v?Be(U.x,U.y+_[h-1].y,_[h-1].x+se):Be(U.x,U.y,u+se)}}}Q(),te();function Q(){let fe=r.length/3;if(f){let ae=0,se=X*ae;for(let ce=0;ce<ke;ce++){let Ce=k[ce];Me(Ce[2]+se,Ce[1]+se,Ce[0]+se)}ae=h+g*2,se=X*ae;for(let ce=0;ce<ke;ce++){let Ce=k[ce];Me(Ce[0]+se,Ce[1]+se,Ce[2]+se)}}else{for(let ae=0;ae<ke;ae++){let se=k[ae];Me(se[2],se[1],se[0])}for(let ae=0;ae<ke;ae++){let se=k[ae];Me(se[0]+X*h,se[1]+X*h,se[2]+X*h)}}n.addGroup(fe,r.length/3-fe,0)}function te(){let fe=r.length/3,ae=0;Re(B,ae),ae+=B.length;for(let se=0,ce=A.length;se<ce;se++){let Ce=A[se];Re(Ce,ae),ae+=Ce.length}n.addGroup(fe,r.length/3-fe,1)}function Re(fe,ae){let se=fe.length;for(;--se>=0;){let ce=se,Ce=se-1;Ce<0&&(Ce=fe.length-1);for(let ve=0,Ie=h+g*2;ve<Ie;ve++){let rt=X*ve,tt=X*(ve+1),U=ae+ce+rt,R=ae+Ce+rt,Z=ae+Ce+tt,ee=ae+ce+tt;Te(U,R,Z,ee)}}}function Be(fe,ae,se){c.push(fe),c.push(ae),c.push(se)}function Me(fe,ae,se){ht(fe),ht(ae),ht(se);let ce=r.length/3,Ce=E.generateTopUV(n,r,ce-3,ce-2,ce-1);O(Ce[0]),O(Ce[1]),O(Ce[2])}function Te(fe,ae,se,ce){ht(fe),ht(ae),ht(ce),ht(ae),ht(se),ht(ce);let Ce=r.length/3,ve=E.generateSideWallUV(n,r,Ce-6,Ce-3,Ce-2,Ce-1);O(ve[0]),O(ve[1]),O(ve[3]),O(ve[1]),O(ve[2]),O(ve[3])}function ht(fe){r.push(c[fe*3+0]),r.push(c[fe*3+1]),r.push(c[fe*3+2])}function O(fe){s.push(fe.x),s.push(fe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return fx(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new ja[r.type]().fromJSON(r)),new i(n,e.options)}},dx={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],h=e[r*3+1];return[new ue(s,o),new ue(a,c),new ue(l,h)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[r*3],d=e[r*3+1],m=e[r*3+2],x=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ue(o,1-c),new ue(l,1-u),new ue(f,1-m),new ue(x,1-p)]:[new ue(a,1-c),new ue(h,1-u),new ue(d,1-m),new ue(g,1-p)]}};function fx(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var dr=class i extends Ke{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=lt(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/t,u=new L,f=new ue,d=new L,m=new L,x=new L,g=0,p=0;for(let E=0;E<=e.length-1;E++)switch(E){case 0:g=e[E+1].x-e[E].x,p=e[E+1].y-e[E].y,d.x=p*1,d.y=-g,d.z=p*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:g=e[E+1].x-e[E].x,p=e[E+1].y-e[E].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let E=0;E<=t;E++){let _=n+E*h*r,v=Math.sin(_),T=Math.cos(_);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*v,u.y=e[M].y,u.z=e[M].x*T,o.push(u.x,u.y,u.z),f.x=E/t,f.y=M/(e.length-1),a.push(f.x,f.y);let w=c[3*M+0]*v,S=c[3*M+1],b=c[3*M+0]*T;l.push(w,S,b)}}for(let E=0;E<t;E++)for(let _=0;_<e.length-1;_++){let v=_+E*e.length,T=v,M=v+e.length,w=v+e.length+1,S=v+1;s.push(T,M,S),s.push(w,S,M)}this.setIndex(s),this.setAttribute("position",new me(o,3)),this.setAttribute("uv",new me(a,2)),this.setAttribute("normal",new me(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Hh=class i extends Za{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},wn=class i extends Ke{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let E=p*f-o;for(let _=0;_<l;_++){let v=_*u-s;m.push(v,-E,0),x.push(0,0,1),g.push(_/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let E=0;E<a;E++){let _=E+l*p,v=E+l*(p+1),T=E+1+l*(p+1),M=E+1+l*p;d.push(_,v,M),d.push(v,T,M)}this.setIndex(d),this.setAttribute("position",new me(m,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},kh=class i extends Ke{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/r,d=new L,m=new ue;for(let x=0;x<=r;x++){for(let g=0;g<=n;g++){let p=s+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<r;x++){let g=x*(n+1);for(let p=0;p<n;p++){let E=p+g,_=E,v=E+n+1,T=E+n+2,M=E+1;a.push(_,v,M),a.push(v,T,M)}}this.setIndex(a),this.setAttribute("position",new me(c,3)),this.setAttribute("normal",new me(l,3)),this.setAttribute("uv",new me(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},zn=class i extends Ke{constructor(e=new Lt([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new me(r,3)),this.setAttribute("normal",new me(s,3)),this.setAttribute("uv",new me(o,2));function l(h){let u=r.length/3,f=h.extractPoints(t),d=f.shape,m=f.holes;Jn.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=m.length;g<p;g++){let E=m[g];Jn.isClockWise(E)===!0&&(m[g]=E.reverse())}let x=Jn.triangulateShape(d,m);for(let g=0,p=m.length;g<p;g++){let E=m[g];d=d.concat(E)}for(let g=0,p=d.length;g<p;g++){let E=d[g];r.push(E.x,E.y,0),s.push(0,0,1),o.push(E.x,E.y)}for(let g=0,p=x.length;g<p;g++){let E=x[g],_=E[0]+u,v=E[1]+u,T=E[2]+u;n.push(_,v,T),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return px(t,e)}static fromJSON(e,t){let n=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];n.push(o)}return new i(n,e.curveSegments)}};function px(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let r=i[t];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e}var Ht=class i extends Ke{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new L,f=new L,d=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let E=[],_=p/n,v=0;p===0&&o===0?v=.5/t:p===n&&c===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let M=T/t;u.x=-e*Math.cos(r+M*s)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(r+M*s)*Math.sin(o+_*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(M+v,1-_),E.push(l++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<t;E++){let _=h[p][E+1],v=h[p][E],T=h[p+1][E],M=h[p+1][E+1];(p!==0||o>0)&&d.push(_,v,M),(p!==n-1||c<Math.PI)&&d.push(v,T,M)}this.setIndex(d),this.setAttribute("position",new me(m,3)),this.setAttribute("normal",new me(x,3)),this.setAttribute("uv",new me(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hs=class i extends Ke{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new L,u=new L,f=new L;for(let d=0;d<=n;d++)for(let m=0;m<=r;m++){let x=m/r*s,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=r;m++){let x=(r+1)*d+m-1,g=(r+1)*(d-1)+m-1,p=(r+1)*(d-1)+m,E=(r+1)*d+m;o.push(x,g,E),o.push(g,p,E)}this.setIndex(o),this.setAttribute("position",new me(a,3)),this.setAttribute("normal",new me(c,3)),this.setAttribute("uv",new me(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var fr=class i extends Ke{constructor(e=new yo(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new L,c=new L,l=new ue,h=new L,u=[],f=[],d=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new me(u,3)),this.setAttribute("normal",new me(f,3)),this.setAttribute("uv",new me(d,2));function x(){for(let _=0;_<t;_++)g(_);g(s===!1?t:0),E(),p()}function g(_){h=e.getPointAt(_/t,h);let v=o.normals[_],T=o.binormals[_];for(let M=0;M<=r;M++){let w=M/r*Math.PI*2,S=Math.sin(w),b=-Math.cos(w);c.x=b*v.x+S*T.x,c.y=b*v.y+S*T.y,c.z=b*v.z+S*T.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let _=1;_<=t;_++)for(let v=1;v<=r;v++){let T=(r+1)*(_-1)+(v-1),M=(r+1)*_+(v-1),w=(r+1)*_+v,S=(r+1)*(_-1)+v;m.push(T,M,S),m.push(M,w,S)}}function E(){for(let _=0;_<=t;_++)for(let v=0;v<=r;v++)l.x=_/t,l.y=v/r,d.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ja[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var dt=class extends Qn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=du,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $t,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Hn=class extends dt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ye(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ye(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ye(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ec=class extends Qn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tc=class extends Qn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Pa(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function mx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function gx(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function ff(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=i[a+c]}return r}function yp(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push(...o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var pr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nc=class extends pr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rr,endingEnd:rr}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case sr:s=e,a=2*t-n;break;case js:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case sr:o=e,c=2*n-t;break;case js:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(r-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,E=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,_=(-1-d)*g+(1.5+d)*x+.5*m,v=d*g-d*x;for(let T=0;T!==a;++T)s[T]=p*o[h+T]+E*o[l+T]+_*o[c+T]+v*o[u+T];return s}},So=class extends pr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}},ic=class extends pr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},gn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pa(t,this.TimeBufferType),this.values=Pa(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Pa(e.times,Array),values:Pa(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new nc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ks:t=this.InterpolantFactoryMethodDiscrete;break;case Na:t=this.InterpolantFactoryMethodLinear;break;case Ia:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return Na;case this.InterpolantFactoryMethodSmooth:return Ia}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&mx(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ia,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};gn.prototype.ValueTypeName="";gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Na;var xi=class extends gn{constructor(e,t,n){super(e,t,n)}};xi.prototype.ValueTypeName="bool";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=Ks;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var wo=class extends gn{constructor(e,t,n,r){super(e,t,n,r)}};wo.prototype.ValueTypeName="color";var kn=class extends gn{constructor(e,t,n,r){super(e,t,n,r)}};kn.prototype.ValueTypeName="number";var rc=class extends pr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)vt.slerpFlat(s,0,o,l-a,o,l,c);return s}},mr=class extends gn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}};mr.prototype.ValueTypeName="quaternion";mr.prototype.InterpolantFactoryMethodSmooth=void 0;var _i=class extends gn{constructor(e,t,n){super(e,t,n)}};_i.prototype.ValueTypeName="string";_i.prototype.ValueBufferType=Array;_i.prototype.DefaultInterpolation=Ks;_i.prototype.InterpolantFactoryMethodLinear=void 0;_i.prototype.InterpolantFactoryMethodSmooth=void 0;var gr=class extends gn{constructor(e,t,n,r){super(e,t,n,r)}};gr.prototype.ValueTypeName="vector";var xr=class{constructor(e="",t=-1,n=[],r=el){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=bn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(_x(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s.userData=JSON.parse(e.userData||"{}"),s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let s=0,o=n.length;s!==o;++s)t.push(gn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let h=gx(c);c=ff(c,1,h),l=ff(l,1,h),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new kn(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(s);if(h&&h.length>1){let u=h[1],f=r[u];f||(r[u]=f=[]),f.push(l)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];yp(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let E=0;E!==f[m].morphTargets.length;++E){let _=f[m];g.push(_.time),p.push(_.morphTarget===x?1:0)}r.push(new kn(".morphTargetInfluence["+x+"]",g,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(gr,d+".position",f,"pos",r),n(mr,d+".quaternion",f,"rot",r),n(gr,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,c,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function xx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return kn;case"vector":case"vector2":case"vector3":case"vector4":return gr;case"color":return wo;case"quaternion":return mr;case"bool":case"boolean":return xi;case"string":return _i}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function _x(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=xx(i.type);if(i.times===void 0){let t=[],n=[];yp(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Vh={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},sc=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},vp=new sc,us=class{constructor(e){this.manager=e!==void 0?e:vp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};us.DEFAULT_MATERIAL_NAME="__DEFAULT";var ui={},Gh=class extends Error{constructor(e,t){super(e),this.response=t}},oc=class extends us{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Vh.get(`file:${e}`);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(ui[e]!==void 0){ui[e].push({onLoad:t,onProgress:n,onError:r});return}ui[e]=[],ui[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=ui[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){E();function E(){u.read().then(({done:_,value:v})=>{if(_)p.close();else{x+=v.byteLength;let T=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let M=0,w=h.length;M<w;M++){let S=h[M];S.onProgress&&S.onProgress(T)}p.enqueue(v),E()}},_=>{p.error(_)})}}});return new Response(g)}else throw new Gh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Vh.add(`file:${e}`,l);let h=ui[e];delete ui[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=ui[e];if(h===void 0)throw this.manager.itemError(e),l;delete ui[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var To=class extends us{constructor(e){super(e)}load(e,t,n,r){let s=this,o=new Bi,a=new oc(this.manager);return a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(s.withCredentials),a.load(e,function(c){let l;try{l=s.parse(c)}catch(h){if(r!==void 0)r(h);else{console.error(h);return}}l.image!==void 0?o.image=l.image:l.data!==void 0&&(o.image.width=l.width,o.image.height=l.height,o.image.data=l.data),o.wrapS=l.wrapS!==void 0?l.wrapS:$n,o.wrapT=l.wrapT!==void 0?l.wrapT:$n,o.magFilter=l.magFilter!==void 0?l.magFilter:Bt,o.minFilter=l.minFilter!==void 0?l.minFilter:Bt,o.anisotropy=l.anisotropy!==void 0?l.anisotropy:1,l.colorSpace!==void 0&&(o.colorSpace=l.colorSpace),l.flipY!==void 0&&(o.flipY=l.flipY),l.format!==void 0&&(o.format=l.format),l.type!==void 0&&(o.type=l.type),l.mipmaps!==void 0&&(o.mipmaps=l.mipmaps,o.minFilter=Ei),l.mipmapCount===1&&(o.minFilter=Bt),l.generateMipmaps!==void 0&&(o.generateMipmaps=l.generateMipmaps),o.needsUpdate=!0,t&&t(o,l)},n,r),o}};var Ao=class extends Ct{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Wh=class extends Ao{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ph=new Ze,pf=new L,mf=new L,Xh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;pf.setFromMatrixPosition(e.matrixWorld),t.position.copy(pf),mf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(mf),t.updateMatrixWorld(),Ph.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ph,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ro=class extends ro{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yh=class extends Xh{constructor(){super(new Ro(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},qh=class extends Ao{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new Yh}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ac=class extends dn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var cc=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,s,o;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,s=e*r+r,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==r;++a)n[s+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,s,0,a,r)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let c=t*this._origIndex;this._mixBufferRegion(n,r,c,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let s=n,o=r;s!==o;++s)t[s]=t[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,s){if(r>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,r){vt.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,s){let o=this._workIndex*s;vt.multiplyQuaternionsFlat(e,o,e,t,e,n),vt.slerpFlat(e,t,e,t,e,o,r)}_lerp(e,t,n,r,s){let o=1-r;for(let a=0;a!==s;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*r}}_lerpAdditive(e,t,n,r,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[n+o]*r}}},vu="\\[\\]\\.:\\/",yx=new RegExp("["+vu+"]","g"),Mu="[^"+vu+"]",vx="[^"+vu.replace("\\.","")+"]",Mx=/((?:WC+[\/:])*)/.source.replace("WC",Mu),Ex=/(WCOD+)?/.source.replace("WCOD",vx),bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mu),Sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mu),wx=new RegExp("^"+Mx+Ex+bx+Sx+"$"),Tx=["material","materials","bones","map"],Zh=class{constructor(e,t,n){let r=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(yx,"")}static parseTrackName(e){let t=wx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Tx.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Zh;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lc=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let s=t.tracks,o=s.length,a=new Array(o),c={endingStart:rr,endingEnd:rr};for(let l=0;l!==o;++l){let h=s[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Kf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let r=this._clip.duration,s=e._clip.duration,o=s/r,a=r/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,s=r.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=r._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=s,c[1]=s+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let c=(e-s)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Qf:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case el:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(r,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,s=this._loopCount,o=n===jf;if(e===0)return s===-1?r:o&&(s&1)===1?t-r:r;if(n===Jf){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),r>=t||r<0){let a=Math.floor(r/t);r-=t*a,s+=Math.abs(a);let c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=r;if(o&&(s&1)===1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=sr,r.endingEnd=sr):(e?r.endingStart=this.zeroSlopeAtStart?sr:rr:r.endingStart=js,t?r.endingEnd=this.zeroSlopeAtEnd?sr:rr:r.endingEnd=js)}_scheduleFading(e,t,n){let r=this._mixer,s=r.time,o=this._weightInterpolant;o===null&&(o=r._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=s,c[0]=t,a[1]=s+e,c[1]=n,this}},Ax=new Float32Array(1),Co=class extends Kn{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,s=r.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==s;++u){let f=r[u],d=f.name,m=h[d];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;m=new cc(Tt.create(n,d,x),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,d),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,n)}let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=r.length,r.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,s=this._bindings,o=r[t];o===void 0&&(o={},r[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[r],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new So(new Float32Array(2),new Float32Array(2),1,Ax),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let r=t||this._root,s=r.uuid,o=typeof e=="string"?xr.findByName(r,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=el),c!==void 0){let u=c.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new lc(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,s),h}existingAction(e,t){let n=t||this._root,r=n.uuid,s=typeof e=="string"?xr.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(r,e,s,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,s=r[n];if(s!==void 0){let o=s.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let r=this._bindingsByRootAndName,s=r[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};var gf=new Ze,$h=class{constructor(e,t,n=0,r=1/0){this.ray=new cr(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ss,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return gf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gf),this}intersectObject(e,t=!0,n=[]){return Jh(e,this,n,t),n.sort(xf),n}intersectObjects(e,t=!0,n=[]){for(let r=0,s=e.length;r<s;r++)Jh(e[r],this,n,t);return n.sort(xf),n}};function xf(i,e){return i.distance-e.distance}function Jh(i,e,t,n){let r=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(r=!1),r===!0&&n===!0){let s=i.children;for(let o=0,a=s.length;o<a;o++)Jh(s[o],e,t,!0)}}var Kh=class extends qa{constructor(e=10,t=10,n=4473924,r=8947848){n=new Ye(n),r=new Ye(r);let s=t/2,o=e/t,a=e/2,c=[],l=[];for(let f=0,d=0,m=-a;f<=t;f++,m+=o){c.push(-a,0,m,a,0,m),c.push(m,0,-a,m,0,a);let x=f===s?n:r;x.toArray(l,d),d+=3,x.toArray(l,d),d+=3,x.toArray(l,d),d+=3,x.toArray(l,d),d+=3}let h=new Ke;h.setAttribute("position",new me(c,3)),h.setAttribute("color",new me(l,3));let u=new ho({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};function Eu(i,e,t,n){let r=Rx(n);switch(t){case lu:return i*e;case Ec:return i*e/r.components*r.byteLength;case bc:return i*e/r.components*r.byteLength;case uu:return i*e*2/r.components*r.byteLength;case Sc:return i*e*2/r.components*r.byteLength;case hu:return i*e*3/r.components*r.byteLength;case ln:return i*e*4/r.components*r.byteLength;case wc:return i*e*4/r.components*r.byteLength;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Uo:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ac:case Cc:return Math.max(i,16)*Math.max(e,8)/4;case Tc:case Rc:return Math.max(i,8)*Math.max(e,8)/2;case Pc:case Ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Uc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Nc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Fc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case zc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case kc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Yc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qc:case Zc:case $c:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Jc:case Kc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case jc:case Qc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rx(i){switch(i){case Vn:case su:return{byteLength:1,components:1};case ds:case ou:case Gn:return{byteLength:2,components:1};case vc:case Mc:return{byteLength:2,components:4};case zi:case yc:case sn:return{byteLength:4,components:1};case au:case cu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Xp(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Px(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Ix=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lx=`#ifdef USE_ALPHAHASH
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
#endif`,Dx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ox=`#ifdef USE_AOMAP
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
#endif`,Bx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zx=`#ifdef USE_BATCHING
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
#endif`,Hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wx=`#ifdef USE_IRIDESCENCE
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
#endif`,Xx=`#ifdef USE_BUMPMAP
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
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,jx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,e_=`#define PI 3.141592653589793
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
} // validated`,t_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,n_=`vec3 transformedNormal = objectNormal;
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
#endif`,i_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,s_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,o_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,a_="gl_FragColor = linearToOutputTexel( gl_FragColor );",c_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,l_=`#ifdef USE_ENVMAP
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
#endif`,h_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,u_=`#ifdef USE_ENVMAP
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
#endif`,d_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,f_=`#ifdef USE_ENVMAP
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
#endif`,p_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,m_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,g_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,__=`#ifdef USE_GRADIENTMAP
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
}`,y_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,v_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,M_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,E_=`uniform bool receiveShadow;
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
#endif`,b_=`#ifdef USE_ENVMAP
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
#endif`,S_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,w_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,T_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R_=`PhysicalMaterial material;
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
#endif`,C_=`struct PhysicalMaterial {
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
}`,P_=`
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
#endif`,I_=`#if defined( RE_IndirectDiffuse )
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
#endif`,L_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,D_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,U_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,F_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,O_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,B_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,z_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H_=`#if defined( USE_POINTS_UV )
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
#endif`,k_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,V_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,G_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,W_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,X_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Y_=`#ifdef USE_MORPHTARGETS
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
#endif`,q_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,J_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,K_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,j_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Q_=`#ifdef USE_NORMALMAP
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
#endif`,ey=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ty=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ny=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ry=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,oy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ay=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ly=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,uy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,py=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,my=`float getShadowMask() {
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
}`,gy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xy=`#ifdef USE_SKINNING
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
#endif`,_y=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,yy=`#ifdef USE_SKINNING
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
#endif`,vy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,My=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ey=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,by=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sy=`#ifdef USE_TRANSMISSION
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
#endif`,wy=`#ifdef USE_TRANSMISSION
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
#endif`,Ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iy=`uniform sampler2D t2D;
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
}`,Ly=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fy=`#include <common>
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
}`,Oy=`#if DEPTH_PACKING == 3200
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
}`,By=`#define DISTANCE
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
}`,zy=`#define DISTANCE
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
}`,Hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ky=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vy=`uniform float scale;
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
}`,Gy=`uniform vec3 diffuse;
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
}`,Wy=`#include <common>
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
}`,Xy=`uniform vec3 diffuse;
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
}`,Yy=`#define LAMBERT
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
}`,qy=`#define LAMBERT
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
}`,Zy=`#define MATCAP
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
}`,$y=`#define MATCAP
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
}`,Jy=`#define NORMAL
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
}`,Ky=`#define NORMAL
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
}`,jy=`#define PHONG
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
}`,Qy=`#define PHONG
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
}`,ev=`#define STANDARD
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
}`,tv=`#define STANDARD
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
}`,nv=`#define TOON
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
}`,iv=`#define TOON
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
}`,rv=`uniform float size;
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
}`,sv=`uniform vec3 diffuse;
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
}`,ov=`#include <common>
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
}`,av=`uniform vec3 color;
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
}`,cv=`uniform float rotation;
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
}`,lv=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Ix,alphahash_pars_fragment:Lx,alphamap_fragment:Dx,alphamap_pars_fragment:Ux,alphatest_fragment:Nx,alphatest_pars_fragment:Fx,aomap_fragment:Ox,aomap_pars_fragment:Bx,batching_pars_vertex:zx,batching_vertex:Hx,begin_vertex:kx,beginnormal_vertex:Vx,bsdfs:Gx,iridescence_fragment:Wx,bumpmap_pars_fragment:Xx,clipping_planes_fragment:Yx,clipping_planes_pars_fragment:qx,clipping_planes_pars_vertex:Zx,clipping_planes_vertex:$x,color_fragment:Jx,color_pars_fragment:Kx,color_pars_vertex:jx,color_vertex:Qx,common:e_,cube_uv_reflection_fragment:t_,defaultnormal_vertex:n_,displacementmap_pars_vertex:i_,displacementmap_vertex:r_,emissivemap_fragment:s_,emissivemap_pars_fragment:o_,colorspace_fragment:a_,colorspace_pars_fragment:c_,envmap_fragment:l_,envmap_common_pars_fragment:h_,envmap_pars_fragment:u_,envmap_pars_vertex:d_,envmap_physical_pars_fragment:b_,envmap_vertex:f_,fog_vertex:p_,fog_pars_vertex:m_,fog_fragment:g_,fog_pars_fragment:x_,gradientmap_pars_fragment:__,lightmap_pars_fragment:y_,lights_lambert_fragment:v_,lights_lambert_pars_fragment:M_,lights_pars_begin:E_,lights_toon_fragment:S_,lights_toon_pars_fragment:w_,lights_phong_fragment:T_,lights_phong_pars_fragment:A_,lights_physical_fragment:R_,lights_physical_pars_fragment:C_,lights_fragment_begin:P_,lights_fragment_maps:I_,lights_fragment_end:L_,logdepthbuf_fragment:D_,logdepthbuf_pars_fragment:U_,logdepthbuf_pars_vertex:N_,logdepthbuf_vertex:F_,map_fragment:O_,map_pars_fragment:B_,map_particle_fragment:z_,map_particle_pars_fragment:H_,metalnessmap_fragment:k_,metalnessmap_pars_fragment:V_,morphinstance_vertex:G_,morphcolor_vertex:W_,morphnormal_vertex:X_,morphtarget_pars_vertex:Y_,morphtarget_vertex:q_,normal_fragment_begin:Z_,normal_fragment_maps:$_,normal_pars_fragment:J_,normal_pars_vertex:K_,normal_vertex:j_,normalmap_pars_fragment:Q_,clearcoat_normal_fragment_begin:ey,clearcoat_normal_fragment_maps:ty,clearcoat_pars_fragment:ny,iridescence_pars_fragment:iy,opaque_fragment:ry,packing:sy,premultiplied_alpha_fragment:oy,project_vertex:ay,dithering_fragment:cy,dithering_pars_fragment:ly,roughnessmap_fragment:hy,roughnessmap_pars_fragment:uy,shadowmap_pars_fragment:dy,shadowmap_pars_vertex:fy,shadowmap_vertex:py,shadowmask_pars_fragment:my,skinbase_vertex:gy,skinning_pars_vertex:xy,skinning_vertex:_y,skinnormal_vertex:yy,specularmap_fragment:vy,specularmap_pars_fragment:My,tonemapping_fragment:Ey,tonemapping_pars_fragment:by,transmission_fragment:Sy,transmission_pars_fragment:wy,uv_pars_fragment:Ty,uv_pars_vertex:Ay,uv_vertex:Ry,worldpos_vertex:Cy,background_vert:Py,background_frag:Iy,backgroundCube_vert:Ly,backgroundCube_frag:Dy,cube_vert:Uy,cube_frag:Ny,depth_vert:Fy,depth_frag:Oy,distanceRGBA_vert:By,distanceRGBA_frag:zy,equirect_vert:Hy,equirect_frag:ky,linedashed_vert:Vy,linedashed_frag:Gy,meshbasic_vert:Wy,meshbasic_frag:Xy,meshlambert_vert:Yy,meshlambert_frag:qy,meshmatcap_vert:Zy,meshmatcap_frag:$y,meshnormal_vert:Jy,meshnormal_frag:Ky,meshphong_vert:jy,meshphong_frag:Qy,meshphysical_vert:ev,meshphysical_frag:tv,meshtoon_vert:nv,meshtoon_frag:iv,points_vert:rv,points_frag:sv,shadow_vert:ov,shadow_frag:av,sprite_vert:cv,sprite_frag:lv},ze={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},ti={basic:{uniforms:on([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:on([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:on([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:on([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:on([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Ye(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:on([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:on([ze.points,ze.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:on([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:on([ze.common,ze.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:on([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:on([ze.sprite,ze.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:on([ze.common,ze.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:on([ze.lights,ze.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};ti.physical={uniforms:on([ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var tl={r:0,b:0,g:0},Mr=new $t,hv=new Ze;function uv(i,e,t,n,r,s,o){let a=new Ye(0),c=s===!0?0:1,l,h,u=null,f=0,d=null;function m(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1,T=m(_);T===null?p(a,c):T&&T.isColor&&(p(T,1),v=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,v){let T=m(v);T&&(T.isCubeTexture||T.mapping===Po)?(h===void 0&&(h=new ft(new jt(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:vr(ti.backgroundCube.uniforms),vertexShader:ti.backgroundCube.vertexShader,fragmentShader:ti.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,w,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Mr.copy(v.backgroundRotation),Mr.x*=-1,Mr.y*=-1,Mr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Mr.y*=-1,Mr.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(hv.makeRotationFromEuler(Mr)),h.material.toneMapped=mt.getTransfer(T.colorSpace)!==Et,(u!==T||f!==T.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new ft(new wn(2,2),new cn({name:"BackgroundMaterial",uniforms:vr(ti.background.uniforms),vertexShader:ti.background.vertexShader,fragmentShader:ti.background.fragmentShader,side:mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=mt.getTransfer(T.colorSpace)!==Et,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,f=T.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,v){_.getRGB(tl,_u(i)),n.buffers.color.setClear(tl.r,tl.g,tl.b,v,o)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:x,addToRenderList:g,dispose:E}}function dv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(y,A,P,D,N){let B=!1,F=u(D,P,A);s!==F&&(s=F,l(s.object)),B=d(y,D,P,N),B&&m(y,D,P,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,v(y,A,P,D),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,A,P){let D=P.wireframe===!0,N=n[y.id];N===void 0&&(N={},n[y.id]=N);let B=N[A.id];B===void 0&&(B={},N[A.id]=B);let F=B[D];return F===void 0&&(F=f(c()),B[D]=F),F}function f(y){let A=[],P=[],D=[];for(let N=0;N<t;N++)A[N]=0,P[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:P,attributeDivisors:D,object:y,attributes:{},index:null}}function d(y,A,P,D){let N=s.attributes,B=A.attributes,F=0,X=P.getAttributes();for(let H in X)if(X[H].location>=0){let K=N[H],de=B[H];if(de===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(de=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(de=y.instanceColor)),K===void 0||K.attribute!==de||de&&K.data!==de.data)return!0;F++}return s.attributesNum!==F||s.index!==D}function m(y,A,P,D){let N={},B=A.attributes,F=0,X=P.getAttributes();for(let H in X)if(X[H].location>=0){let K=B[H];K===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(K=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(K=y.instanceColor));let de={};de.attribute=K,K&&K.data&&(de.data=K.data),N[H]=de,F++}s.attributes=N,s.attributesNum=F,s.index=D}function x(){let y=s.newAttributes;for(let A=0,P=y.length;A<P;A++)y[A]=0}function g(y){p(y,0)}function p(y,A){let P=s.newAttributes,D=s.enabledAttributes,N=s.attributeDivisors;P[y]=1,D[y]===0&&(i.enableVertexAttribArray(y),D[y]=1),N[y]!==A&&(i.vertexAttribDivisor(y,A),N[y]=A)}function E(){let y=s.newAttributes,A=s.enabledAttributes;for(let P=0,D=A.length;P<D;P++)A[P]!==y[P]&&(i.disableVertexAttribArray(P),A[P]=0)}function _(y,A,P,D,N,B,F){F===!0?i.vertexAttribIPointer(y,A,P,N,B):i.vertexAttribPointer(y,A,P,D,N,B)}function v(y,A,P,D){x();let N=D.attributes,B=P.getAttributes(),F=A.defaultAttributeValues;for(let X in B){let H=B[X];if(H.location>=0){let G=N[X];if(G===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(G=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(G=y.instanceColor)),G!==void 0){let K=G.normalized,de=G.itemSize,xe=e.get(G);if(xe===void 0)continue;let k=xe.buffer,ke=xe.type,Ue=xe.bytesPerElement,Q=ke===i.INT||ke===i.UNSIGNED_INT||G.gpuType===yc;if(G.isInterleavedBufferAttribute){let te=G.data,Re=te.stride,Be=G.offset;if(te.isInstancedInterleavedBuffer){for(let Me=0;Me<H.locationSize;Me++)p(H.location+Me,te.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Me=0;Me<H.locationSize;Me++)g(H.location+Me);i.bindBuffer(i.ARRAY_BUFFER,k);for(let Me=0;Me<H.locationSize;Me++)_(H.location+Me,de/H.locationSize,ke,K,Re*Ue,(Be+de/H.locationSize*Me)*Ue,Q)}else{if(G.isInstancedBufferAttribute){for(let te=0;te<H.locationSize;te++)p(H.location+te,G.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let te=0;te<H.locationSize;te++)g(H.location+te);i.bindBuffer(i.ARRAY_BUFFER,k);for(let te=0;te<H.locationSize;te++)_(H.location+te,de/H.locationSize,ke,K,de*Ue,de/H.locationSize*te*Ue,Q)}}else if(F!==void 0){let K=F[X];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(H.location,K);break;case 3:i.vertexAttrib3fv(H.location,K);break;case 4:i.vertexAttrib4fv(H.location,K);break;default:i.vertexAttrib1fv(H.location,K)}}}}E()}function T(){S();for(let y in n){let A=n[y];for(let P in A){let D=A[P];for(let N in D)h(D[N].object),delete D[N];delete A[P]}delete n[y]}}function M(y){if(n[y.id]===void 0)return;let A=n[y.id];for(let P in A){let D=A[P];for(let N in D)h(D[N].object),delete D[N];delete A[P]}delete n[y.id]}function w(y){for(let A in n){let P=n[A];if(P[y.id]===void 0)continue;let D=P[y.id];for(let N in D)h(D[N].object),delete D[N];delete P[y.id]}}function S(){b(),o=!0,s!==r&&(s=r,l(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:S,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:g,disableUnusedAttributes:E}}function fv(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function pv(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==ln&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let S=w===Gn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Vn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==sn&&!S)}function c(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:E,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:T,maxSamples:M}}function mv(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Zn,a=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!r||m===null||m.length===0||s&&!g)s?h(null):l();else{let E=s?0:n,_=E*4,v=p.clippingState||null;c.value=v,v=h(m,f,_,d);for(let T=0;T!==_;++T)v[T]=t[T];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=E}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,v=d;_!==x;++_,v+=4)o.copy(u[_]).applyMatrix4(E,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function gv(i){let e=new WeakMap;function t(o,a){return a===Mi?o.mapping=_r:a===xc&&(o.mapping=yr),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Mi||a===xc)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ka(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var gs=4,Mp=[.125,.215,.35,.446,.526,.582],Sr=20,bu=new Ro,Ep=new Ye,Su=null,wu=0,Tu=0,Au=!1,br=(1+Math.sqrt(5))/2,ms=1/br,bp=[new L(-br,ms,0),new L(br,ms,0),new L(-ms,0,br),new L(ms,0,br),new L(0,br,-ms),new L(0,br,ms),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],xv=new L,_s=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=xv}=s;Su=this._renderer.getRenderTarget(),wu=this._renderer.getActiveCubeFace(),Tu=this._renderer.getActiveMipmapLevel(),Au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Su,wu,Tu),this._renderer.xr.enabled=Au,e.scissorTest=!1,nl(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_r||e.mapping===yr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Su=this._renderer.getRenderTarget(),wu=this._renderer.getActiveCubeFace(),Tu=this._renderer.getActiveMipmapLevel(),Au=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Bt,minFilter:Bt,generateMipmaps:!1,type:Gn,format:ln,colorSpace:Fn,depthBuffer:!1},r=Sp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Sp(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_v(s)),this._blurMaterial=yv(s,e,t)}return r}_compileMaterial(e){let t=new ft(this._lodPlanes[0],e);this._renderer.compile(t,bu)}_sceneToCubeUV(e,t,n,r,s){let c=new dn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Ep),u.toneMapping=vi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let x=new pn({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),g=new ft(new jt,x),p=!1,E=e.background;E?E.isColor&&(x.color.copy(E),e.background=null,p=!0):(x.color.copy(Ep),p=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[_],s.y,s.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[_],s.z)):(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[_]));let T=this._cubeSize;nl(r,v*T,_>2?T:0,T,T),u.setRenderTarget(r),p&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=E}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===_r||e.mapping===yr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wp());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ft(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;nl(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,bu)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=bp[(r-s-1)%bp.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ft(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*Sr-1),x=s/m,g=isFinite(s)?1+Math.floor(h*x):Sr;g>Sr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Sr}`);let p=[],E=0;for(let w=0;w<Sr;++w){let S=w/x,b=Math.exp(-S*S/2);p.push(b),w===0?E+=b:w<g&&(E+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/E;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:_}=this;f.dTheta.value=m,f.mipInt.value=_-n;let v=this._sizeLods[r],T=3*v*(r>_-gs?r-_+gs:0),M=4*(this._cubeSize-v);nl(t,T,M,3*v,2*v),c.setRenderTarget(t),c.render(u,bu)}};function _v(i){let e=[],t=[],n=[],r=i,s=i-gs+1+Mp.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-gs?c=Mp[o-i+gs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,E=new Float32Array(x*m*d),_=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let M=0;M<d;M++){let w=M%3*2/3-1,S=M>2?0:-1,b=[w,S,0,w+2/3,S,0,w+2/3,S+1,0,w,S,0,w+2/3,S+1,0,w,S+1,0];E.set(b,x*m*M),_.set(f,g*m*M);let y=[M,M,M,M,M,M];v.set(y,p*m*M)}let T=new Ke;T.setAttribute("position",new pt(E,x)),T.setAttribute("uv",new pt(_,g)),T.setAttribute("faceIndex",new pt(v,p)),e.push(T),r>gs&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Sp(i,e,t){let n=new jn(i,e,t);return n.texture.mapping=Po,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function nl(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function yv(i,e,t){let n=new Float32Array(Sr),r=new L(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:Sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ou(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function wp(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ou(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Tp(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ou(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Ou(){return`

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
	`}function vv(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Mi||c===xc,h=c===_r||c===yr;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new _s(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new _s(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Mv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&is("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Ev(i,e,t,n){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let d in f)e.update(f[d],i.ARRAY_BUFFER)}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let E=d.array;x=d.version;for(let _=0,v=E.length;_<v;_+=3){let T=E[_+0],M=E[_+1],w=E[_+2];f.push(T,M,M,w,w,T)}}else if(m!==void 0){let E=m.array;x=m.version;for(let _=0,v=E.length/3-1;_<v;_+=3){let T=_+0,M=_+1,w=_+2;f.push(T,M,M,w,w,T)}}else return;let g=new(xu(f)?io:lr)(f,1);g.version=x;let p=s.get(u);p&&e.remove(p),s.set(u,g)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function bv(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,s,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,x,0,m);let p=0;for(let E=0;E<m;E++)p+=d[E]*x[E];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Sv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function wv(i,e,t){let n=new WeakMap,r=new bt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let b=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],E=a.morphAttributes.color||[],_=0;d===!0&&(_=1),m===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*T*4*u),w=new no(M,v,T,u);w.type=sn,w.needsUpdate=!0;let S=_*4;for(let y=0;y<u;y++){let A=g[y],P=p[y],D=E[y],N=v*T*4*y;for(let B=0;B<A.count;B++){let F=B*S;d===!0&&(r.fromBufferAttribute(A,B),M[N+F+0]=r.x,M[N+F+1]=r.y,M[N+F+2]=r.z,M[N+F+3]=0),m===!0&&(r.fromBufferAttribute(P,B),M[N+F+4]=r.x,M[N+F+5]=r.y,M[N+F+6]=r.z,M[N+F+7]=0),x===!0&&(r.fromBufferAttribute(D,B),M[N+F+8]=r.x,M[N+F+9]=r.y,M[N+F+10]=r.z,M[N+F+11]=D.itemSize===4?r.w:1)}}f={count:u,texture:w,size:new ue(v,T)},n.set(a,f),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function Tv(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var Yp=new qt,Ap=new uo(1,1),qp=new no,Zp=new za,$p=new so,Rp=[],Cp=[],Pp=new Float32Array(16),Ip=new Float32Array(9),Lp=new Float32Array(4);function ys(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Rp[r];if(s===void 0&&(s=new Float32Array(r),Rp[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Gt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function rl(i,e){let t=Cp[e];t===void 0&&(t=new Int32Array(e),Cp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Av(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Gt(t,e)}}function Cv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Gt(t,e)}}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Gt(t,e)}}function Iv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;Lp.set(n),i.uniformMatrix2fv(this.addr,!1,Lp),Gt(t,n)}}function Lv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;Ip.set(n),i.uniformMatrix3fv(this.addr,!1,Ip),Gt(t,n)}}function Dv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Gt(t,e)}else{if(Vt(t,n))return;Pp.set(n),i.uniformMatrix4fv(this.addr,!1,Pp),Gt(t,n)}}function Uv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Gt(t,e)}}function Fv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Gt(t,e)}}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Gt(t,e)}}function Bv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Gt(t,e)}}function Hv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Gt(t,e)}}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Gt(t,e)}}function Vv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Ap.compareFunction=fu,s=Ap):s=Yp,t.setTexture2D(e||s,r)}function Gv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Zp,r)}function Wv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||$p,r)}function Xv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||qp,r)}function Yv(i){switch(i){case 5126:return Av;case 35664:return Rv;case 35665:return Cv;case 35666:return Pv;case 35674:return Iv;case 35675:return Lv;case 35676:return Dv;case 5124:case 35670:return Uv;case 35667:case 35671:return Nv;case 35668:case 35672:return Fv;case 35669:case 35673:return Ov;case 5125:return Bv;case 36294:return zv;case 36295:return Hv;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Wv;case 36289:case 36303:case 36311:case 36292:return Xv}}function qv(i,e){i.uniform1fv(this.addr,e)}function Zv(i,e){let t=ys(e,this.size,2);i.uniform2fv(this.addr,t)}function $v(i,e){let t=ys(e,this.size,3);i.uniform3fv(this.addr,t)}function Jv(i,e){let t=ys(e,this.size,4);i.uniform4fv(this.addr,t)}function Kv(i,e){let t=ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function jv(i,e){let t=ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Qv(i,e){let t=ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function eM(i,e){i.uniform1iv(this.addr,e)}function tM(i,e){i.uniform2iv(this.addr,e)}function nM(i,e){i.uniform3iv(this.addr,e)}function iM(i,e){i.uniform4iv(this.addr,e)}function rM(i,e){i.uniform1uiv(this.addr,e)}function sM(i,e){i.uniform2uiv(this.addr,e)}function oM(i,e){i.uniform3uiv(this.addr,e)}function aM(i,e){i.uniform4uiv(this.addr,e)}function cM(i,e,t){let n=this.cache,r=e.length,s=rl(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Yp,s[o])}function lM(i,e,t){let n=this.cache,r=e.length,s=rl(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Zp,s[o])}function hM(i,e,t){let n=this.cache,r=e.length,s=rl(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||$p,s[o])}function uM(i,e,t){let n=this.cache,r=e.length,s=rl(t,r);Vt(n,s)||(i.uniform1iv(this.addr,s),Gt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||qp,s[o])}function dM(i){switch(i){case 5126:return qv;case 35664:return Zv;case 35665:return $v;case 35666:return Jv;case 35674:return Kv;case 35675:return jv;case 35676:return Qv;case 5124:case 35670:return eM;case 35667:case 35671:return tM;case 35668:case 35672:return nM;case 35669:case 35673:return iM;case 5125:return rM;case 36294:return sM;case 36295:return oM;case 36296:return aM;case 35678:case 36198:case 36298:case 36306:case 35682:return cM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return hM;case 36289:case 36303:case 36311:case 36292:return uM}}var Cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Yv(t.type)}},Pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dM(t.type)}},Iu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Ru=/(\w+)(\])?(\[|\.)?/g;function Dp(i,e){i.seq.push(e),i.map[e.id]=e}function fM(i,e,t){let n=i.name,r=n.length;for(Ru.lastIndex=0;;){let s=Ru.exec(n),o=Ru.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Dp(t,l===void 0?new Cu(a,i,e):new Pu(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Iu(a),Dp(t,u)),t=u}}}var xs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);fM(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Up(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var pM=37297,mM=0;function gM(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Np=new at;function xM(i){mt._getMatrix(Np,mt.workingColorSpace,i);let e=`mat3( ${Np.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case Qs:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+gM(i.getShaderSource(e),a)}else return s}function _M(i,e){let t=xM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function yM(i,e){let t;switch(e){case kf:t="Linear";break;case Vf:t="Reinhard";break;case Gf:t="Cineon";break;case Wf:t="ACESFilmic";break;case Yf:t="AgX";break;case qf:t="Neutral";break;case Xf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var il=new L;function vM(){mt.getLuminanceCoefficients(il);let i=il.x.toFixed(4),e=il.y.toFixed(4),t=il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function MM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Fo).join(`
`)}function EM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function bM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Fo(i){return i!==""}function Op(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Bp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var SM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(i){return i.replace(SM,TM)}var wM=new Map;function TM(i,e){let t=ot[e];if(t===void 0){let n=wM.get(e);if(n!==void 0)t=ot[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Lu(t)}var AM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zp(i){return i.replace(AM,RM)}function RM(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Hp(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function CM(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Qh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===vf?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(e="SHADOWMAP_TYPE_VSM"),e}function PM(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case _r:case yr:e="ENVMAP_TYPE_CUBE";break;case Po:e="ENVMAP_TYPE_CUBE_UV";break}return e}function IM(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===yr&&(e="ENVMAP_MODE_REFRACTION"),e}function LM(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case iu:e="ENVMAP_BLENDING_MULTIPLY";break;case zf:e="ENVMAP_BLENDING_MIX";break;case Hf:e="ENVMAP_BLENDING_ADD";break}return e}function DM(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function UM(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=CM(t),l=PM(t),h=IM(t),u=LM(t),f=DM(t),d=MM(t),m=EM(s),x=r.createProgram(),g,p,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Fo).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Fo).join(`
`),p.length>0&&(p+=`
`)):(g=[Hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fo).join(`
`),p=[Hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?ot.tonemapping_pars_fragment:"",t.toneMapping!==vi?yM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,_M("linearToOutputTexel",t.outputColorSpace),vM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fo).join(`
`)),o=Lu(o),o=Op(o,t),o=Bp(o,t),a=Lu(a),a=Op(a,t),a=Bp(a,t),o=zp(o),a=zp(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=E+g+o,v=E+p+a,T=Up(r,r.VERTEX_SHADER,_),M=Up(r,r.FRAGMENT_SHADER,v);r.attachShader(x,T),r.attachShader(x,M),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function w(A){if(i.debug.checkShaderErrors){let P=r.getProgramInfoLog(x)||"",D=r.getShaderInfoLog(T)||"",N=r.getShaderInfoLog(M)||"",B=P.trim(),F=D.trim(),X=N.trim(),H=!0,G=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,T,M);else{let K=Fp(r,T,"vertex"),de=Fp(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+B+`
`+K+`
`+de)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(F===""||X==="")&&(G=!1);G&&(A.diagnostics={runnable:H,programLog:B,vertexShader:{log:F,prefix:g},fragmentShader:{log:X,prefix:p}})}r.deleteShader(T),r.deleteShader(M),S=new xs(r,x),b=bM(r,x)}let S;this.getUniforms=function(){return S===void 0&&w(this),S};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(x,pM)),y},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=mM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=M,this}var NM=0,Du=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Uu(e),t.set(e,n)),n}},Uu=class{constructor(e){this.id=NM++,this.code=e,this.usedTimes=0}};function FM(i,e,t,n,r,s,o){let a=new ss,c=new Du,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,y,A,P,D){let N=P.fog,B=D.geometry,F=b.isMeshStandardMaterial?P.environment:null,X=(b.isMeshStandardMaterial?t:e).get(b.envMap||F),H=X&&X.mapping===Po?X.image.height:null,G=m[b.type];b.precision!==null&&(d=r.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let K=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,de=K!==void 0?K.length:0,xe=0;B.morphAttributes.position!==void 0&&(xe=1),B.morphAttributes.normal!==void 0&&(xe=2),B.morphAttributes.color!==void 0&&(xe=3);let k,ke,Ue,Q;if(G){let ut=ti[G];k=ut.vertexShader,ke=ut.fragmentShader}else k=b.vertexShader,ke=b.fragmentShader,c.update(b),Ue=c.getVertexShaderID(b),Q=c.getFragmentShaderID(b);let te=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),Be=D.isInstancedMesh===!0,Me=D.isBatchedMesh===!0,Te=!!b.map,ht=!!b.matcap,O=!!X,fe=!!b.aoMap,ae=!!b.lightMap,se=!!b.bumpMap,ce=!!b.normalMap,Ce=!!b.displacementMap,ve=!!b.emissiveMap,Ie=!!b.metalnessMap,rt=!!b.roughnessMap,tt=b.anisotropy>0,U=b.clearcoat>0,R=b.dispersion>0,Z=b.iridescence>0,ee=b.sheen>0,pe=b.transmission>0,ne=tt&&!!b.anisotropyMap,Ve=U&&!!b.clearcoatMap,Ae=U&&!!b.clearcoatNormalMap,qe=U&&!!b.clearcoatRoughnessMap,He=Z&&!!b.iridescenceMap,ge=Z&&!!b.iridescenceThicknessMap,Pe=ee&&!!b.sheenColorMap,Qe=ee&&!!b.sheenRoughnessMap,$e=!!b.specularMap,Ne=!!b.specularColorMap,st=!!b.specularIntensityMap,V=pe&&!!b.transmissionMap,Se=pe&&!!b.thicknessMap,Le=!!b.gradientMap,We=!!b.alphaMap,Ee=b.alphaTest>0,le=!!b.alphaHash,be=!!b.extensions,nt=vi;b.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(nt=i.toneMapping);let yt={shaderID:G,shaderType:b.type,shaderName:b.name,vertexShader:k,fragmentShader:ke,defines:b.defines,customVertexShaderID:Ue,customFragmentShaderID:Q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Me,batchingColor:Me&&D._colorsTexture!==null,instancing:Be,instancingColor:Be&&D.instanceColor!==null,instancingMorph:Be&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Fn,alphaToCoverage:!!b.alphaToCoverage,map:Te,matcap:ht,envMap:O,envMapMode:O&&X.mapping,envMapCubeUVHeight:H,aoMap:fe,lightMap:ae,bumpMap:se,normalMap:ce,displacementMap:f&&Ce,emissiveMap:ve,normalMapObjectSpace:ce&&b.normalMapType===np,normalMapTangentSpace:ce&&b.normalMapType===du,metalnessMap:Ie,roughnessMap:rt,anisotropy:tt,anisotropyMap:ne,clearcoat:U,clearcoatMap:Ve,clearcoatNormalMap:Ae,clearcoatRoughnessMap:qe,dispersion:R,iridescence:Z,iridescenceMap:He,iridescenceThicknessMap:ge,sheen:ee,sheenColorMap:Pe,sheenRoughnessMap:Qe,specularMap:$e,specularColorMap:Ne,specularIntensityMap:st,transmission:pe,transmissionMap:V,thicknessMap:Se,gradientMap:Le,opaque:b.transparent===!1&&b.blending===or&&b.alphaToCoverage===!1,alphaMap:We,alphaTest:Ee,alphaHash:le,combine:b.combine,mapUv:Te&&x(b.map.channel),aoMapUv:fe&&x(b.aoMap.channel),lightMapUv:ae&&x(b.lightMap.channel),bumpMapUv:se&&x(b.bumpMap.channel),normalMapUv:ce&&x(b.normalMap.channel),displacementMapUv:Ce&&x(b.displacementMap.channel),emissiveMapUv:ve&&x(b.emissiveMap.channel),metalnessMapUv:Ie&&x(b.metalnessMap.channel),roughnessMapUv:rt&&x(b.roughnessMap.channel),anisotropyMapUv:ne&&x(b.anisotropyMap.channel),clearcoatMapUv:Ve&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:qe&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:He&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:ge&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&x(b.sheenRoughnessMap.channel),specularMapUv:$e&&x(b.specularMap.channel),specularColorMapUv:Ne&&x(b.specularColorMap.channel),specularIntensityMapUv:st&&x(b.specularIntensityMap.channel),transmissionMapUv:V&&x(b.transmissionMap.channel),thicknessMapUv:Se&&x(b.thicknessMap.channel),alphaMapUv:We&&x(b.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ce||tt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!B.attributes.uv&&(Te||We),fog:!!N,useFog:b.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Re,skinning:D.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:de,morphTextureStride:xe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:Te&&b.map.isVideoTexture===!0&&mt.getTransfer(b.map.colorSpace)===Et,decodeVideoTextureEmissive:ve&&b.emissiveMap.isVideoTexture===!0&&mt.getTransfer(b.emissiveMap.colorSpace)===Et,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Rt,flipSided:b.side===kt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:be&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(be&&b.extensions.multiDraw===!0||Me)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function p(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let A in b.defines)y.push(A),y.push(b.defines[A]);return b.isRawShaderMaterial===!1&&(E(y,b),_(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function E(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function _(b,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),y.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),b.push(a.mask)}function v(b){let y=m[b.type],A;if(y){let P=ti[y];A=fp.clone(P.uniforms)}else A=b.uniforms;return A}function T(b,y){let A;for(let P=0,D=h.length;P<D;P++){let N=h[P];if(N.cacheKey===y){A=N,++A.usedTimes;break}}return A===void 0&&(A=new UM(i,y,b,s),h.push(A)),A}function M(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function w(b){c.remove(b)}function S(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:T,releaseProgram:M,releaseShaderCache:w,programs:h,dispose:S}}function OM(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function BM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function kp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Vp(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,f,d,m,x,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function a(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(u,f,d,m,x,g){let p=o(u,f,d,m,x,g);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||BM),n.length>1&&n.sort(f||kp),r.length>1&&r.sort(f||kp)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function zM(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new Vp,i.set(n,[o])):r>=s.length?(o=new Vp,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function HM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Ye};break;case"SpotLight":t={position:new L,direction:new L,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function kM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var VM=0;function GM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function WM(i){let e=new HM,t=kM(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);let r=new L,s=new Ze,o=new Ze;function a(l){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,E=0,_=0,v=0,T=0,M=0,w=0;l.sort(GM);for(let b=0,y=l.length;b<y;b++){let A=l[b],P=A.color,D=A.intensity,N=A.distance,B=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=P.r*D,u+=P.g*D,f+=P.b*D;else if(A.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(A.sh.coefficients[F],D);w++}else if(A.isDirectionalLight){let F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let X=A.shadow,H=t.get(A);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=A.shadow.matrix,E++}n.directional[d]=F,d++}else if(A.isSpotLight){let F=e.get(A);F.position.setFromMatrixPosition(A.matrixWorld),F.color.copy(P).multiplyScalar(D),F.distance=N,F.coneCos=Math.cos(A.angle),F.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),F.decay=A.decay,n.spot[x]=F;let X=A.shadow;if(A.map&&(n.spotLightMap[T]=A.map,T++,X.updateMatrices(A),A.castShadow&&M++),n.spotLightMatrix[x]=X.matrix,A.castShadow){let H=t.get(A);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=B,v++}x++}else if(A.isRectAreaLight){let F=e.get(A);F.color.copy(P).multiplyScalar(D),F.halfWidth.set(A.width*.5,0,0),F.halfHeight.set(0,A.height*.5,0),n.rectArea[g]=F,g++}else if(A.isPointLight){let F=e.get(A);if(F.color.copy(A.color).multiplyScalar(A.intensity),F.distance=A.distance,F.decay=A.decay,A.castShadow){let X=A.shadow,H=t.get(A);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,H.shadowCameraNear=X.camera.near,H.shadowCameraFar=X.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=A.shadow.matrix,_++}n.point[m]=F,m++}else if(A.isHemisphereLight){let F=e.get(A);F.skyColor.copy(A.color).multiplyScalar(D),F.groundColor.copy(A.groundColor).multiplyScalar(D),n.hemi[p]=F,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let S=n.hash;(S.directionalLength!==d||S.pointLength!==m||S.spotLength!==x||S.rectAreaLength!==g||S.hemiLength!==p||S.numDirectionalShadows!==E||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==T||S.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+T-M,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=w,S.directionalLength=d,S.pointLength=m,S.spotLength=x,S.rectAreaLength=g,S.hemiLength=p,S.numDirectionalShadows=E,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=T,S.numLightProbes=w,n.version=VM++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,E=l.length;p<E;p++){let _=l[p];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),u++}else if(_.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),d++}else if(_.isRectAreaLight){let v=n.rectArea[m];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),o.identity(),s.copy(_.matrixWorld),s.premultiply(g),o.extractRotation(s),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:a,setupView:c,state:n}}function Gp(i){let e=new WM(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function XM(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Gp(i),e.set(r,[a])):s>=o.length?(a=new Gp(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var YM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qM=`uniform sampler2D shadow_pass;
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
}`;function ZM(i,e,t){let n=new as,r=new ue,s=new ue,o=new bt,a=new ec({depthPacking:tp}),c=new tc,l={},h=t.maxTextureSize,u={[mi]:kt,[kt]:mi,[Rt]:Rt},f=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:YM,fragmentShader:qM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ke;m.setAttribute("position",new pt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ft(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qh;let p=this.type;this.render=function(M,w,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;let b=i.getRenderTarget(),y=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),P=i.state;P.setBlending(yi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let D=p!==ei&&this.type===ei,N=p===ei&&this.type!==ei;for(let B=0,F=M.length;B<F;B++){let X=M[B],H=X.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let G=H.getFrameExtents();if(r.multiply(G),s.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/G.x),r.x=s.x*G.x,H.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/G.y),r.y=s.y*G.y,H.mapSize.y=s.y)),H.map===null||D===!0||N===!0){let de=this.type!==ei?{minFilter:fn,magFilter:fn}:{};H.map!==null&&H.map.dispose(),H.map=new jn(r.x,r.y,de),H.map.texture.name=X.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let K=H.getViewportCount();for(let de=0;de<K;de++){let xe=H.getViewport(de);o.set(s.x*xe.x,s.y*xe.y,s.x*xe.z,s.y*xe.w),P.viewport(o),H.updateMatrices(X,de),n=H.getFrustum(),v(w,S,H.camera,X,this.type)}H.isPointLightShadow!==!0&&this.type===ei&&E(H,S),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,y,A)};function E(M,w){let S=e.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,d.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new jn(r.x,r.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(w,null,S,f,x,null),d.uniforms.shadow_pass.value=M.mapPass.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(w,null,S,d,x,null)}function _(M,w,S,b){let y=null,A=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)y=A;else if(y=S.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let P=y.uuid,D=w.uuid,N=l[P];N===void 0&&(N={},l[P]=N);let B=N[D];B===void 0&&(B=y.clone(),N[D]=B,w.addEventListener("dispose",T)),y=B}if(y.visible=w.visible,y.wireframe=w.wireframe,b===ei?y.side=w.shadowSide!==null?w.shadowSide:w.side:y.side=w.shadowSide!==null?w.shadowSide:u[w.side],y.alphaMap=w.alphaMap,y.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,y.map=w.map,y.clipShadows=w.clipShadows,y.clippingPlanes=w.clippingPlanes,y.clipIntersection=w.clipIntersection,y.displacementMap=w.displacementMap,y.displacementScale=w.displacementScale,y.displacementBias=w.displacementBias,y.wireframeLinewidth=w.wireframeLinewidth,y.linewidth=w.linewidth,S.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let P=i.properties.get(y);P.light=S}return y}function v(M,w,S,b,y){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&y===ei)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let D=e.update(M),N=M.material;if(Array.isArray(N)){let B=D.groups;for(let F=0,X=B.length;F<X;F++){let H=B[F],G=N[H.materialIndex];if(G&&G.visible){let K=_(M,G,b,y);M.onBeforeShadow(i,M,w,S,D,K,H),i.renderBufferDirect(S,null,D,K,M,H),M.onAfterShadow(i,M,w,S,D,K,H)}}}else if(N.visible){let B=_(M,N,b,y);M.onBeforeShadow(i,M,w,S,D,B,null),i.renderBufferDirect(S,null,D,B,M,null),M.onAfterShadow(i,M,w,S,D,B,null)}}let P=M.children;for(let D=0,N=P.length;D<N;D++)v(P[D],w,S,b,y)}function T(M){M.target.removeEventListener("dispose",T);for(let S in l){let b=l[S],y=M.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var $M={[hc]:uc,[dc]:mc,[fc]:gc,[ar]:pc,[uc]:hc,[mc]:dc,[gc]:fc,[pc]:ar};function JM(i,e){function t(){let V=!1,Se=new bt,Le=null,We=new bt(0,0,0,0);return{setMask:function(Ee){Le!==Ee&&!V&&(i.colorMask(Ee,Ee,Ee,Ee),Le=Ee)},setLocked:function(Ee){V=Ee},setClear:function(Ee,le,be,nt,yt){yt===!0&&(Ee*=nt,le*=nt,be*=nt),Se.set(Ee,le,be,nt),We.equals(Se)===!1&&(i.clearColor(Ee,le,be,nt),We.copy(Se))},reset:function(){V=!1,Le=null,We.set(-1,0,0,0)}}}function n(){let V=!1,Se=!1,Le=null,We=null,Ee=null;return{setReversed:function(le){if(Se!==le){let be=e.get("EXT_clip_control");le?be.clipControlEXT(be.LOWER_LEFT_EXT,be.ZERO_TO_ONE_EXT):be.clipControlEXT(be.LOWER_LEFT_EXT,be.NEGATIVE_ONE_TO_ONE_EXT),Se=le;let nt=Ee;Ee=null,this.setClear(nt)}},getReversed:function(){return Se},setTest:function(le){le?te(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(le){Le!==le&&!V&&(i.depthMask(le),Le=le)},setFunc:function(le){if(Se&&(le=$M[le]),We!==le){switch(le){case hc:i.depthFunc(i.NEVER);break;case uc:i.depthFunc(i.ALWAYS);break;case dc:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case fc:i.depthFunc(i.EQUAL);break;case pc:i.depthFunc(i.GEQUAL);break;case mc:i.depthFunc(i.GREATER);break;case gc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}We=le}},setLocked:function(le){V=le},setClear:function(le){Ee!==le&&(Se&&(le=1-le),i.clearDepth(le),Ee=le)},reset:function(){V=!1,Le=null,We=null,Ee=null,Se=!1}}}function r(){let V=!1,Se=null,Le=null,We=null,Ee=null,le=null,be=null,nt=null,yt=null;return{setTest:function(ut){V||(ut?te(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(ut){Se!==ut&&!V&&(i.stencilMask(ut),Se=ut)},setFunc:function(ut,Mn,un){(Le!==ut||We!==Mn||Ee!==un)&&(i.stencilFunc(ut,Mn,un),Le=ut,We=Mn,Ee=un)},setOp:function(ut,Mn,un){(le!==ut||be!==Mn||nt!==un)&&(i.stencilOp(ut,Mn,un),le=ut,be=Mn,nt=un)},setLocked:function(ut){V=ut},setClear:function(ut){yt!==ut&&(i.clearStencil(ut),yt=ut)},reset:function(){V=!1,Se=null,Le=null,We=null,Ee=null,le=null,be=null,nt=null,yt=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,E=null,_=null,v=null,T=null,M=null,w=new Ye(0,0,0),S=0,b=!1,y=null,A=null,P=null,D=null,N=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,X=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=X>=1):H.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=X>=2);let G=null,K={},de=i.getParameter(i.SCISSOR_BOX),xe=i.getParameter(i.VIEWPORT),k=new bt().fromArray(de),ke=new bt().fromArray(xe);function Ue(V,Se,Le,We){let Ee=new Uint8Array(4),le=i.createTexture();i.bindTexture(V,le),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let be=0;be<Le;be++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(Se,0,i.RGBA,1,1,We,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(Se+be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return le}let Q={};Q[i.TEXTURE_2D]=Ue(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=Ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=Ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=Ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(i.DEPTH_TEST),o.setFunc(ar),se(!1),ce(jh),te(i.CULL_FACE),fe(yi);function te(V){h[V]!==!0&&(i.enable(V),h[V]=!0)}function Re(V){h[V]!==!1&&(i.disable(V),h[V]=!1)}function Be(V,Se){return u[V]!==Se?(i.bindFramebuffer(V,Se),u[V]=Se,V===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Se),V===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Se),!0):!1}function Me(V,Se){let Le=d,We=!1;if(V){Le=f.get(Se),Le===void 0&&(Le=[],f.set(Se,Le));let Ee=V.textures;if(Le.length!==Ee.length||Le[0]!==i.COLOR_ATTACHMENT0){for(let le=0,be=Ee.length;le<be;le++)Le[le]=i.COLOR_ATTACHMENT0+le;Le.length=Ee.length,We=!0}}else Le[0]!==i.BACK&&(Le[0]=i.BACK,We=!0);We&&i.drawBuffers(Le)}function Te(V){return m!==V?(i.useProgram(V),m=V,!0):!1}let ht={[Oi]:i.FUNC_ADD,[Ef]:i.FUNC_SUBTRACT,[bf]:i.FUNC_REVERSE_SUBTRACT};ht[Sf]=i.MIN,ht[wf]=i.MAX;let O={[Tf]:i.ZERO,[Af]:i.ONE,[Rf]:i.SRC_COLOR,[La]:i.SRC_ALPHA,[Uf]:i.SRC_ALPHA_SATURATE,[Lf]:i.DST_COLOR,[Pf]:i.DST_ALPHA,[Cf]:i.ONE_MINUS_SRC_COLOR,[Da]:i.ONE_MINUS_SRC_ALPHA,[Df]:i.ONE_MINUS_DST_COLOR,[If]:i.ONE_MINUS_DST_ALPHA,[Nf]:i.CONSTANT_COLOR,[Ff]:i.ONE_MINUS_CONSTANT_COLOR,[Of]:i.CONSTANT_ALPHA,[Bf]:i.ONE_MINUS_CONSTANT_ALPHA};function fe(V,Se,Le,We,Ee,le,be,nt,yt,ut){if(V===yi){x===!0&&(Re(i.BLEND),x=!1);return}if(x===!1&&(te(i.BLEND),x=!0),V!==Mf){if(V!==g||ut!==b){if((p!==Oi||v!==Oi)&&(i.blendEquation(i.FUNC_ADD),p=Oi,v=Oi),ut)switch(V){case or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eu:i.blendFunc(i.ONE,i.ONE);break;case tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tu:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nu:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}E=null,_=null,T=null,M=null,w.set(0,0,0),S=0,g=V,b=ut}return}Ee=Ee||Se,le=le||Le,be=be||We,(Se!==p||Ee!==v)&&(i.blendEquationSeparate(ht[Se],ht[Ee]),p=Se,v=Ee),(Le!==E||We!==_||le!==T||be!==M)&&(i.blendFuncSeparate(O[Le],O[We],O[le],O[be]),E=Le,_=We,T=le,M=be),(nt.equals(w)===!1||yt!==S)&&(i.blendColor(nt.r,nt.g,nt.b,yt),w.copy(nt),S=yt),g=V,b=!1}function ae(V,Se){V.side===Rt?Re(i.CULL_FACE):te(i.CULL_FACE);let Le=V.side===kt;Se&&(Le=!Le),se(Le),V.blending===or&&V.transparent===!1?fe(yi):fe(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),o.setFunc(V.depthFunc),o.setTest(V.depthTest),o.setMask(V.depthWrite),s.setMask(V.colorWrite);let We=V.stencilWrite;a.setTest(We),We&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ve(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?te(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(V){y!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),y=V)}function ce(V){V!==_f?(te(i.CULL_FACE),V!==A&&(V===jh?i.cullFace(i.BACK):V===yf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),A=V}function Ce(V){V!==P&&(F&&i.lineWidth(V),P=V)}function ve(V,Se,Le){V?(te(i.POLYGON_OFFSET_FILL),(D!==Se||N!==Le)&&(i.polygonOffset(Se,Le),D=Se,N=Le)):Re(i.POLYGON_OFFSET_FILL)}function Ie(V){V?te(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function rt(V){V===void 0&&(V=i.TEXTURE0+B-1),G!==V&&(i.activeTexture(V),G=V)}function tt(V,Se,Le){Le===void 0&&(G===null?Le=i.TEXTURE0+B-1:Le=G);let We=K[Le];We===void 0&&(We={type:void 0,texture:void 0},K[Le]=We),(We.type!==V||We.texture!==Se)&&(G!==Le&&(i.activeTexture(Le),G=Le),i.bindTexture(V,Se||Q[V]),We.type=V,We.texture=Se)}function U(){let V=K[G];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function R(){try{i.compressedTexImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Z(){try{i.compressedTexImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ee(){try{i.texSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pe(){try{i.texSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ae(){try{i.texStorage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function qe(){try{i.texStorage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function He(){try{i.texImage2D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ge(){try{i.texImage3D(...arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pe(V){k.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),k.copy(V))}function Qe(V){ke.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ke.copy(V))}function $e(V,Se){let Le=l.get(Se);Le===void 0&&(Le=new WeakMap,l.set(Se,Le));let We=Le.get(V);We===void 0&&(We=i.getUniformBlockIndex(Se,V.name),Le.set(V,We))}function Ne(V,Se){let We=l.get(Se).get(V);c.get(Se)!==We&&(i.uniformBlockBinding(Se,We,V.__bindingPointIndex),c.set(Se,We))}function st(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},G=null,K={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,E=null,_=null,v=null,T=null,M=null,w=new Ye(0,0,0),S=0,b=!1,y=null,A=null,P=null,D=null,N=null,k.set(0,0,i.canvas.width,i.canvas.height),ke.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:te,disable:Re,bindFramebuffer:Be,drawBuffers:Me,useProgram:Te,setBlending:fe,setMaterial:ae,setFlipSided:se,setCullFace:ce,setLineWidth:Ce,setPolygonOffset:ve,setScissorTest:Ie,activeTexture:rt,bindTexture:tt,unbindTexture:U,compressedTexImage2D:R,compressedTexImage3D:Z,texImage2D:He,texImage3D:ge,updateUBOMapping:$e,uniformBlockBinding:Ne,texStorage2D:Ae,texStorage3D:qe,texSubImage2D:ee,texSubImage3D:pe,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ve,scissor:Pe,viewport:Qe,reset:st}}function KM(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(U,R){return d?new OffscreenCanvas(U,R):to("canvas")}function x(U,R,Z){let ee=1,pe=tt(U);if((pe.width>Z||pe.height>Z)&&(ee=Z/Math.max(pe.width,pe.height)),ee<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let ne=Math.floor(ee*pe.width),Ve=Math.floor(ee*pe.height);u===void 0&&(u=m(ne,Ve));let Ae=R?m(ne,Ve):u;return Ae.width=ne,Ae.height=Ve,Ae.getContext("2d").drawImage(U,0,0,ne,Ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pe.width+"x"+pe.height+") to ("+ne+"x"+Ve+")."),Ae}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pe.width+"x"+pe.height+")."),U;return U}function g(U){return U.generateMipmaps}function p(U){i.generateMipmap(U)}function E(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(U,R,Z,ee,pe=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ne=R;if(R===i.RED&&(Z===i.FLOAT&&(ne=i.R32F),Z===i.HALF_FLOAT&&(ne=i.R16F),Z===i.UNSIGNED_BYTE&&(ne=i.R8)),R===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ne=i.R8UI),Z===i.UNSIGNED_SHORT&&(ne=i.R16UI),Z===i.UNSIGNED_INT&&(ne=i.R32UI),Z===i.BYTE&&(ne=i.R8I),Z===i.SHORT&&(ne=i.R16I),Z===i.INT&&(ne=i.R32I)),R===i.RG&&(Z===i.FLOAT&&(ne=i.RG32F),Z===i.HALF_FLOAT&&(ne=i.RG16F),Z===i.UNSIGNED_BYTE&&(ne=i.RG8)),R===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ne=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ne=i.RG16UI),Z===i.UNSIGNED_INT&&(ne=i.RG32UI),Z===i.BYTE&&(ne=i.RG8I),Z===i.SHORT&&(ne=i.RG16I),Z===i.INT&&(ne=i.RG32I)),R===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),Z===i.UNSIGNED_INT&&(ne=i.RGB32UI),Z===i.BYTE&&(ne=i.RGB8I),Z===i.SHORT&&(ne=i.RGB16I),Z===i.INT&&(ne=i.RGB32I)),R===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ne=i.RGBA32UI),Z===i.BYTE&&(ne=i.RGBA8I),Z===i.SHORT&&(ne=i.RGBA16I),Z===i.INT&&(ne=i.RGBA32I)),R===i.RGB&&(Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),R===i.RGBA){let Ve=pe?Qs:mt.getTransfer(ee);Z===i.FLOAT&&(ne=i.RGBA32F),Z===i.HALF_FLOAT&&(ne=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ne=Ve===Et?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(U,R){let Z;return U?R===null||R===zi||R===fs?Z=i.DEPTH24_STENCIL8:R===sn?Z=i.DEPTH32F_STENCIL8:R===ds&&(Z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===zi||R===fs?Z=i.DEPTH_COMPONENT24:R===sn?Z=i.DEPTH_COMPONENT32F:R===ds&&(Z=i.DEPTH_COMPONENT16),Z}function T(U,R){return g(U)===!0||U.isFramebufferTexture&&U.minFilter!==fn&&U.minFilter!==Bt?Math.log2(Math.max(R.width,R.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?R.mipmaps.length:1}function M(U){let R=U.target;R.removeEventListener("dispose",M),S(R),R.isVideoTexture&&h.delete(R)}function w(U){let R=U.target;R.removeEventListener("dispose",w),y(R)}function S(U){let R=n.get(U);if(R.__webglInit===void 0)return;let Z=U.source,ee=f.get(Z);if(ee){let pe=ee[R.__cacheKey];pe.usedTimes--,pe.usedTimes===0&&b(U),Object.keys(ee).length===0&&f.delete(Z)}n.remove(U)}function b(U){let R=n.get(U);i.deleteTexture(R.__webglTexture);let Z=U.source,ee=f.get(Z);delete ee[R.__cacheKey],o.memory.textures--}function y(U){let R=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(R.__webglFramebuffer[ee]))for(let pe=0;pe<R.__webglFramebuffer[ee].length;pe++)i.deleteFramebuffer(R.__webglFramebuffer[ee][pe]);else i.deleteFramebuffer(R.__webglFramebuffer[ee]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[ee])}else{if(Array.isArray(R.__webglFramebuffer))for(let ee=0;ee<R.__webglFramebuffer.length;ee++)i.deleteFramebuffer(R.__webglFramebuffer[ee]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let ee=0;ee<R.__webglColorRenderbuffer.length;ee++)R.__webglColorRenderbuffer[ee]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[ee]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Z=U.textures;for(let ee=0,pe=Z.length;ee<pe;ee++){let ne=n.get(Z[ee]);ne.__webglTexture&&(i.deleteTexture(ne.__webglTexture),o.memory.textures--),n.remove(Z[ee])}n.remove(U)}let A=0;function P(){A=0}function D(){let U=A;return U>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),A+=1,U}function N(U){let R=[];return R.push(U.wrapS),R.push(U.wrapT),R.push(U.wrapR||0),R.push(U.magFilter),R.push(U.minFilter),R.push(U.anisotropy),R.push(U.internalFormat),R.push(U.format),R.push(U.type),R.push(U.generateMipmaps),R.push(U.premultiplyAlpha),R.push(U.flipY),R.push(U.unpackAlignment),R.push(U.colorSpace),R.join()}function B(U,R){let Z=n.get(U);if(U.isVideoTexture&&Ie(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Z.__version!==U.version){let ee=U.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Q(Z,U,R);return}}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+R)}function F(U,R){let Z=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){Q(Z,U,R);return}t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+R)}function X(U,R){let Z=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){Q(Z,U,R);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+R)}function H(U,R){let Z=n.get(U);if(U.version>0&&Z.__version!==U.version){te(Z,U,R);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+R)}let G={[gi]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[Ua]:i.MIRRORED_REPEAT},K={[fn]:i.NEAREST,[$f]:i.NEAREST_MIPMAP_NEAREST,[Io]:i.NEAREST_MIPMAP_LINEAR,[Bt]:i.LINEAR,[_c]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},de={[ip]:i.NEVER,[lp]:i.ALWAYS,[rp]:i.LESS,[fu]:i.LEQUAL,[sp]:i.EQUAL,[cp]:i.GEQUAL,[op]:i.GREATER,[ap]:i.NOTEQUAL};function xe(U,R){if(R.type===sn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===Bt||R.magFilter===_c||R.magFilter===Io||R.magFilter===Ei||R.minFilter===Bt||R.minFilter===_c||R.minFilter===Io||R.minFilter===Ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,G[R.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,G[R.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,G[R.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,K[R.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,K[R.minFilter]),R.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,de[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===fn||R.minFilter!==Io&&R.minFilter!==Ei||R.type===sn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function k(U,R){let Z=!1;U.__webglInit===void 0&&(U.__webglInit=!0,R.addEventListener("dispose",M));let ee=R.source,pe=f.get(ee);pe===void 0&&(pe={},f.set(ee,pe));let ne=N(R);if(ne!==U.__cacheKey){pe[ne]===void 0&&(pe[ne]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),pe[ne].usedTimes++;let Ve=pe[U.__cacheKey];Ve!==void 0&&(pe[U.__cacheKey].usedTimes--,Ve.usedTimes===0&&b(R)),U.__cacheKey=ne,U.__webglTexture=pe[ne].texture}return Z}function ke(U,R,Z){return Math.floor(Math.floor(U/Z)/R)}function Ue(U,R,Z,ee){let ne=U.updateRanges;if(ne.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,Z,ee,R.data);else{ne.sort((ge,Pe)=>ge.start-Pe.start);let Ve=0;for(let ge=1;ge<ne.length;ge++){let Pe=ne[Ve],Qe=ne[ge],$e=Pe.start+Pe.count,Ne=ke(Qe.start,R.width,4),st=ke(Pe.start,R.width,4);Qe.start<=$e+1&&Ne===st&&ke(Qe.start+Qe.count-1,R.width,4)===Ne?Pe.count=Math.max(Pe.count,Qe.start+Qe.count-Pe.start):(++Ve,ne[Ve]=Qe)}ne.length=Ve+1;let Ae=i.getParameter(i.UNPACK_ROW_LENGTH),qe=i.getParameter(i.UNPACK_SKIP_PIXELS),He=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let ge=0,Pe=ne.length;ge<Pe;ge++){let Qe=ne[ge],$e=Math.floor(Qe.start/4),Ne=Math.ceil(Qe.count/4),st=$e%R.width,V=Math.floor($e/R.width),Se=Ne,Le=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,st),i.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,st,V,Se,Le,Z,ee,R.data)}U.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Ae),i.pixelStorei(i.UNPACK_SKIP_PIXELS,qe),i.pixelStorei(i.UNPACK_SKIP_ROWS,He)}}function Q(U,R,Z){let ee=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(ee=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(ee=i.TEXTURE_3D);let pe=k(U,R),ne=R.source;t.bindTexture(ee,U.__webglTexture,i.TEXTURE0+Z);let Ve=n.get(ne);if(ne.version!==Ve.__version||pe===!0){t.activeTexture(i.TEXTURE0+Z);let Ae=mt.getPrimaries(mt.workingColorSpace),qe=R.colorSpace===bi?null:mt.getPrimaries(R.colorSpace),He=R.colorSpace===bi||Ae===qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let ge=x(R.image,!1,r.maxTextureSize);ge=rt(R,ge);let Pe=s.convert(R.format,R.colorSpace),Qe=s.convert(R.type),$e=_(R.internalFormat,Pe,Qe,R.colorSpace,R.isVideoTexture);xe(ee,R);let Ne,st=R.mipmaps,V=R.isVideoTexture!==!0,Se=Ve.__version===void 0||pe===!0,Le=ne.dataReady,We=T(R,ge);if(R.isDepthTexture)$e=v(R.format===ps,R.type),Se&&(V?t.texStorage2D(i.TEXTURE_2D,1,$e,ge.width,ge.height):t.texImage2D(i.TEXTURE_2D,0,$e,ge.width,ge.height,0,Pe,Qe,null));else if(R.isDataTexture)if(st.length>0){V&&Se&&t.texStorage2D(i.TEXTURE_2D,We,$e,st[0].width,st[0].height);for(let Ee=0,le=st.length;Ee<le;Ee++)Ne=st[Ee],V?Le&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Ne.width,Ne.height,Pe,Qe,Ne.data):t.texImage2D(i.TEXTURE_2D,Ee,$e,Ne.width,Ne.height,0,Pe,Qe,Ne.data);R.generateMipmaps=!1}else V?(Se&&t.texStorage2D(i.TEXTURE_2D,We,$e,ge.width,ge.height),Le&&Ue(R,ge,Pe,Qe)):t.texImage2D(i.TEXTURE_2D,0,$e,ge.width,ge.height,0,Pe,Qe,ge.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){V&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,$e,st[0].width,st[0].height,ge.depth);for(let Ee=0,le=st.length;Ee<le;Ee++)if(Ne=st[Ee],R.format!==ln)if(Pe!==null)if(V){if(Le)if(R.layerUpdates.size>0){let be=Eu(Ne.width,Ne.height,R.format,R.type);for(let nt of R.layerUpdates){let yt=Ne.data.subarray(nt*be/Ne.data.BYTES_PER_ELEMENT,(nt+1)*be/Ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,nt,Ne.width,Ne.height,1,Pe,yt)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,Ne.width,Ne.height,ge.depth,Pe,Ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,$e,Ne.width,Ne.height,ge.depth,0,Ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else V?Le&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,Ne.width,Ne.height,ge.depth,Pe,Qe,Ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,$e,Ne.width,Ne.height,ge.depth,0,Pe,Qe,Ne.data)}else{V&&Se&&t.texStorage2D(i.TEXTURE_2D,We,$e,st[0].width,st[0].height);for(let Ee=0,le=st.length;Ee<le;Ee++)Ne=st[Ee],R.format!==ln?Pe!==null?V?Le&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,Ne.width,Ne.height,Pe,Ne.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,$e,Ne.width,Ne.height,0,Ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):V?Le&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Ne.width,Ne.height,Pe,Qe,Ne.data):t.texImage2D(i.TEXTURE_2D,Ee,$e,Ne.width,Ne.height,0,Pe,Qe,Ne.data)}else if(R.isDataArrayTexture)if(V){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,We,$e,ge.width,ge.height,ge.depth),Le)if(R.layerUpdates.size>0){let Ee=Eu(ge.width,ge.height,R.format,R.type);for(let le of R.layerUpdates){let be=ge.data.subarray(le*Ee/ge.data.BYTES_PER_ELEMENT,(le+1)*Ee/ge.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,le,ge.width,ge.height,1,Pe,Qe,be)}R.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ge.width,ge.height,ge.depth,Pe,Qe,ge.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,$e,ge.width,ge.height,ge.depth,0,Pe,Qe,ge.data);else if(R.isData3DTexture)V?(Se&&t.texStorage3D(i.TEXTURE_3D,We,$e,ge.width,ge.height,ge.depth),Le&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ge.width,ge.height,ge.depth,Pe,Qe,ge.data)):t.texImage3D(i.TEXTURE_3D,0,$e,ge.width,ge.height,ge.depth,0,Pe,Qe,ge.data);else if(R.isFramebufferTexture){if(Se)if(V)t.texStorage2D(i.TEXTURE_2D,We,$e,ge.width,ge.height);else{let Ee=ge.width,le=ge.height;for(let be=0;be<We;be++)t.texImage2D(i.TEXTURE_2D,be,$e,Ee,le,0,Pe,Qe,null),Ee>>=1,le>>=1}}else if(st.length>0){if(V&&Se){let Ee=tt(st[0]);t.texStorage2D(i.TEXTURE_2D,We,$e,Ee.width,Ee.height)}for(let Ee=0,le=st.length;Ee<le;Ee++)Ne=st[Ee],V?Le&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Pe,Qe,Ne):t.texImage2D(i.TEXTURE_2D,Ee,$e,Pe,Qe,Ne);R.generateMipmaps=!1}else if(V){if(Se){let Ee=tt(ge);t.texStorage2D(i.TEXTURE_2D,We,$e,Ee.width,Ee.height)}Le&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Pe,Qe,ge)}else t.texImage2D(i.TEXTURE_2D,0,$e,Pe,Qe,ge);g(R)&&p(ee),Ve.__version=ne.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function te(U,R,Z){if(R.image.length!==6)return;let ee=k(U,R),pe=R.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Z);let ne=n.get(pe);if(pe.version!==ne.__version||ee===!0){t.activeTexture(i.TEXTURE0+Z);let Ve=mt.getPrimaries(mt.workingColorSpace),Ae=R.colorSpace===bi?null:mt.getPrimaries(R.colorSpace),qe=R.colorSpace===bi||Ve===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let He=R.isCompressedTexture||R.image[0].isCompressedTexture,ge=R.image[0]&&R.image[0].isDataTexture,Pe=[];for(let le=0;le<6;le++)!He&&!ge?Pe[le]=x(R.image[le],!0,r.maxCubemapSize):Pe[le]=ge?R.image[le].image:R.image[le],Pe[le]=rt(R,Pe[le]);let Qe=Pe[0],$e=s.convert(R.format,R.colorSpace),Ne=s.convert(R.type),st=_(R.internalFormat,$e,Ne,R.colorSpace),V=R.isVideoTexture!==!0,Se=ne.__version===void 0||ee===!0,Le=pe.dataReady,We=T(R,Qe);xe(i.TEXTURE_CUBE_MAP,R);let Ee;if(He){V&&Se&&t.texStorage2D(i.TEXTURE_CUBE_MAP,We,st,Qe.width,Qe.height);for(let le=0;le<6;le++){Ee=Pe[le].mipmaps;for(let be=0;be<Ee.length;be++){let nt=Ee[be];R.format!==ln?$e!==null?V?Le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,be,0,0,nt.width,nt.height,$e,nt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,be,st,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):V?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,be,0,0,nt.width,nt.height,$e,Ne,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,be,st,nt.width,nt.height,0,$e,Ne,nt.data)}}}else{if(Ee=R.mipmaps,V&&Se){Ee.length>0&&We++;let le=tt(Pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,We,st,le.width,le.height)}for(let le=0;le<6;le++)if(ge){V?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Pe[le].width,Pe[le].height,$e,Ne,Pe[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,st,Pe[le].width,Pe[le].height,0,$e,Ne,Pe[le].data);for(let be=0;be<Ee.length;be++){let yt=Ee[be].image[le].image;V?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,be+1,0,0,yt.width,yt.height,$e,Ne,yt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,be+1,st,yt.width,yt.height,0,$e,Ne,yt.data)}}else{V?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,$e,Ne,Pe[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,st,$e,Ne,Pe[le]);for(let be=0;be<Ee.length;be++){let nt=Ee[be];V?Le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,be+1,0,0,$e,Ne,nt.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,be+1,st,$e,Ne,nt.image[le])}}}g(R)&&p(i.TEXTURE_CUBE_MAP),ne.__version=pe.version,R.onUpdate&&R.onUpdate(R)}U.__version=R.version}function Re(U,R,Z,ee,pe,ne){let Ve=s.convert(Z.format,Z.colorSpace),Ae=s.convert(Z.type),qe=_(Z.internalFormat,Ve,Ae,Z.colorSpace),He=n.get(R),ge=n.get(Z);if(ge.__renderTarget=R,!He.__hasExternalTextures){let Pe=Math.max(1,R.width>>ne),Qe=Math.max(1,R.height>>ne);pe===i.TEXTURE_3D||pe===i.TEXTURE_2D_ARRAY?t.texImage3D(pe,ne,qe,Pe,Qe,R.depth,0,Ve,Ae,null):t.texImage2D(pe,ne,qe,Pe,Qe,0,Ve,Ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),ve(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,pe,ge.__webglTexture,0,Ce(R)):(pe===i.TEXTURE_2D||pe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ee,pe,ge.__webglTexture,ne),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(U,R,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,U),R.depthBuffer){let ee=R.depthTexture,pe=ee&&ee.isDepthTexture?ee.type:null,ne=v(R.stencilBuffer,pe),Ve=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=Ce(R);ve(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,ne,R.width,R.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,ne,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ne,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ve,i.RENDERBUFFER,U)}else{let ee=R.textures;for(let pe=0;pe<ee.length;pe++){let ne=ee[pe],Ve=s.convert(ne.format,ne.colorSpace),Ae=s.convert(ne.type),qe=_(ne.internalFormat,Ve,Ae,ne.colorSpace),He=Ce(R);Z&&ve(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,He,qe,R.width,R.height):ve(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He,qe,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,qe,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Me(U,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=n.get(R.depthTexture);ee.__renderTarget=R,(!ee.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),B(R.depthTexture,0);let pe=ee.__webglTexture,ne=Ce(R);if(R.depthTexture.format===ts)ve(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,pe,0);else if(R.depthTexture.format===ps)ve(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,pe,0);else throw new Error("Unknown depthTexture format")}function Te(U){let R=n.get(U),Z=U.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==U.depthTexture){let ee=U.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),ee){let pe=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,ee.removeEventListener("dispose",pe)};ee.addEventListener("dispose",pe),R.__depthDisposeCallback=pe}R.__boundDepthTexture=ee}if(U.depthTexture&&!R.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");let ee=U.texture.mipmaps;ee&&ee.length>0?Me(R.__webglFramebuffer[0],U):Me(R.__webglFramebuffer,U)}else if(Z){R.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[ee]),R.__webglDepthbuffer[ee]===void 0)R.__webglDepthbuffer[ee]=i.createRenderbuffer(),Be(R.__webglDepthbuffer[ee],U,!1);else{let pe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=R.__webglDepthbuffer[ee];i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,ne)}}else{let ee=U.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Be(R.__webglDepthbuffer,U,!1);else{let pe=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,pe,i.RENDERBUFFER,ne)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(U,R,Z){let ee=n.get(U);R!==void 0&&Re(ee.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Te(U)}function O(U){let R=U.texture,Z=n.get(U),ee=n.get(R);U.addEventListener("dispose",w);let pe=U.textures,ne=U.isWebGLCubeRenderTarget===!0,Ve=pe.length>1;if(Ve||(ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture()),ee.__version=R.version,o.memory.textures++),ne){Z.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer[Ae]=[];for(let qe=0;qe<R.mipmaps.length;qe++)Z.__webglFramebuffer[Ae][qe]=i.createFramebuffer()}else Z.__webglFramebuffer[Ae]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Ae=0;Ae<R.mipmaps.length;Ae++)Z.__webglFramebuffer[Ae]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ve)for(let Ae=0,qe=pe.length;Ae<qe;Ae++){let He=n.get(pe[Ae]);He.__webglTexture===void 0&&(He.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&ve(U)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Ae=0;Ae<pe.length;Ae++){let qe=pe[Ae];Z.__webglColorRenderbuffer[Ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[Ae]);let He=s.convert(qe.format,qe.colorSpace),ge=s.convert(qe.type),Pe=_(qe.internalFormat,He,ge,qe.colorSpace,U.isXRRenderTarget===!0),Qe=Ce(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Qe,Pe,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Z.__webglColorRenderbuffer[Ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Be(Z.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ne){t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture),xe(i.TEXTURE_CUBE_MAP,R);for(let Ae=0;Ae<6;Ae++)if(R.mipmaps&&R.mipmaps.length>0)for(let qe=0;qe<R.mipmaps.length;qe++)Re(Z.__webglFramebuffer[Ae][qe],U,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,qe);else Re(Z.__webglFramebuffer[Ae],U,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);g(R)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ve){for(let Ae=0,qe=pe.length;Ae<qe;Ae++){let He=pe[Ae],ge=n.get(He),Pe=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Pe=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Pe,ge.__webglTexture),xe(Pe,He),Re(Z.__webglFramebuffer,U,He,i.COLOR_ATTACHMENT0+Ae,Pe,0),g(He)&&p(Pe)}t.unbindTexture()}else{let Ae=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Ae=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,ee.__webglTexture),xe(Ae,R),R.mipmaps&&R.mipmaps.length>0)for(let qe=0;qe<R.mipmaps.length;qe++)Re(Z.__webglFramebuffer[qe],U,R,i.COLOR_ATTACHMENT0,Ae,qe);else Re(Z.__webglFramebuffer,U,R,i.COLOR_ATTACHMENT0,Ae,0);g(R)&&p(Ae),t.unbindTexture()}U.depthBuffer&&Te(U)}function fe(U){let R=U.textures;for(let Z=0,ee=R.length;Z<ee;Z++){let pe=R[Z];if(g(pe)){let ne=E(U),Ve=n.get(pe).__webglTexture;t.bindTexture(ne,Ve),p(ne),t.unbindTexture()}}}let ae=[],se=[];function ce(U){if(U.samples>0){if(ve(U)===!1){let R=U.textures,Z=U.width,ee=U.height,pe=i.COLOR_BUFFER_BIT,ne=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ve=n.get(U),Ae=R.length>1;if(Ae)for(let He=0;He<R.length;He++)t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer);let qe=U.texture.mipmaps;qe&&qe.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglFramebuffer);for(let He=0;He<R.length;He++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(pe|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(pe|=i.STENCIL_BUFFER_BIT)),Ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ve.__webglColorRenderbuffer[He]);let ge=n.get(R[He]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,Z,ee,0,0,Z,ee,pe,i.NEAREST),c===!0&&(ae.length=0,se.length=0,ae.push(i.COLOR_ATTACHMENT0+He),U.depthBuffer&&U.resolveDepthBuffer===!1&&(ae.push(ne),se.push(ne),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,se)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ae)for(let He=0;He<R.length;He++){t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.RENDERBUFFER,Ve.__webglColorRenderbuffer[He]);let ge=n.get(R[He]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ve.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+He,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ve.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let R=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Ce(U){return Math.min(r.maxSamples,U.samples)}function ve(U){let R=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Ie(U){let R=o.render.frame;h.get(U)!==R&&(h.set(U,R),U.update())}function rt(U,R){let Z=U.colorSpace,ee=U.format,pe=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Z!==Fn&&Z!==bi&&(mt.getTransfer(Z)===Et?(ee!==ln||pe!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),R}function tt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=B,this.setTexture2DArray=F,this.setTexture3D=X,this.setTextureCube=H,this.rebindTextures=ht,this.setupRenderTarget=O,this.updateRenderTargetMipmap=fe,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=ve}function jM(i,e){function t(n,r=bi){let s,o=mt.getTransfer(r);if(n===Vn)return i.UNSIGNED_BYTE;if(n===vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Mc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===au)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===su)return i.BYTE;if(n===ou)return i.SHORT;if(n===ds)return i.UNSIGNED_SHORT;if(n===yc)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===sn)return i.FLOAT;if(n===Gn)return i.HALF_FLOAT;if(n===lu)return i.ALPHA;if(n===hu)return i.RGB;if(n===ln)return i.RGBA;if(n===ts)return i.DEPTH_COMPONENT;if(n===ps)return i.DEPTH_STENCIL;if(n===Ec)return i.RED;if(n===bc)return i.RED_INTEGER;if(n===uu)return i.RG;if(n===Sc)return i.RG_INTEGER;if(n===wc)return i.RGBA_INTEGER;if(n===Lo||n===Do||n===Uo||n===No)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Lo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Do)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===No)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Lo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Do)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Uo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===No)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Tc||n===Ac||n===Rc||n===Cc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Tc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ac)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pc||n===Ic||n===Lc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Pc||n===Ic)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Lc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dc||n===Uc||n===Nc||n===Fc||n===Oc||n===Bc||n===zc||n===Hc||n===kc||n===Vc||n===Gc||n===Wc||n===Xc||n===Yc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Dc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Uc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Oc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yc)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qc||n===Zc||n===$c)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===qc)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Zc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$c)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Jc||n===Kc||n===jc||n===Qc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===Jc)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Kc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Qc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var QM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e1=`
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

}`,Nu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new fo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new cn({vertexShader:QM,fragmentShader:e1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ft(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fu=class extends Kn{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",g=new Nu,p={},E=t.getContextAttributes(),_=null,v=null,T=[],M=[],w=new ue,S=null,b=new dn;b.viewport=new bt;let y=new dn;y.viewport=new bt;let A=[b,y],P=new ac,D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let te=T[Q];return te===void 0&&(te=new os,T[Q]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Q){let te=T[Q];return te===void 0&&(te=new os,T[Q]=te),te.getGripSpace()},this.getHand=function(Q){let te=T[Q];return te===void 0&&(te=new os,T[Q]=te),te.getHandSpace()};function B(Q){let te=M.indexOf(Q.inputSource);if(te===-1)return;let Re=T[te];Re!==void 0&&(Re.update(Q.inputSource,Q.frame,l||o),Re.dispatchEvent({type:Q.type,data:Q.inputSource}))}function F(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",X);for(let Q=0;Q<T.length;Q++){let te=M[Q];te!==null&&(M[Q]=null,T[Q].disconnect(te))}D=null,N=null,g.reset();for(let Q in p)delete p[Q];e.setRenderTarget(_),d=null,f=null,u=null,r=null,v=null,Ue.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){s=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Q){l=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Q){if(r=Q,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",F),r.addEventListener("inputsourceschange",X),E.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,Be=null,Me=null;E.depth&&(Me=E.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=E.stencil?ps:ts,Be=E.stencil?fs:zi);let Te={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};u=this.getBinding(),f=u.createProjectionLayer(Te),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new jn(f.textureWidth,f.textureHeight,{format:ln,type:Vn,depthTexture:new uo(f.textureWidth,f.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:E.stencil,colorSpace:e.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let Re={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Re),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new jn(d.framebufferWidth,d.framebufferHeight,{format:ln,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Ue.setContext(r),Ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X(Q){for(let te=0;te<Q.removed.length;te++){let Re=Q.removed[te],Be=M.indexOf(Re);Be>=0&&(M[Be]=null,T[Be].disconnect(Re))}for(let te=0;te<Q.added.length;te++){let Re=Q.added[te],Be=M.indexOf(Re);if(Be===-1){for(let Te=0;Te<T.length;Te++)if(Te>=M.length){M.push(Re),Be=Te;break}else if(M[Te]===null){M[Te]=Re,Be=Te;break}if(Be===-1)break}let Me=T[Be];Me&&Me.connect(Re)}}let H=new L,G=new L;function K(Q,te,Re){H.setFromMatrixPosition(te.matrixWorld),G.setFromMatrixPosition(Re.matrixWorld);let Be=H.distanceTo(G),Me=te.projectionMatrix.elements,Te=Re.projectionMatrix.elements,ht=Me[14]/(Me[10]-1),O=Me[14]/(Me[10]+1),fe=(Me[9]+1)/Me[5],ae=(Me[9]-1)/Me[5],se=(Me[8]-1)/Me[0],ce=(Te[8]+1)/Te[0],Ce=ht*se,ve=ht*ce,Ie=Be/(-se+ce),rt=Ie*-se;if(te.matrixWorld.decompose(Q.position,Q.quaternion,Q.scale),Q.translateX(rt),Q.translateZ(Ie),Q.matrixWorld.compose(Q.position,Q.quaternion,Q.scale),Q.matrixWorldInverse.copy(Q.matrixWorld).invert(),Me[10]===-1)Q.projectionMatrix.copy(te.projectionMatrix),Q.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let tt=ht+Ie,U=O+Ie,R=Ce-rt,Z=ve+(Be-rt),ee=fe*O/U*tt,pe=ae*O/U*tt;Q.projectionMatrix.makePerspective(R,Z,ee,pe,tt,U),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert()}}function de(Q,te){te===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(te.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(r===null)return;let te=Q.near,Re=Q.far;g.texture!==null&&(g.depthNear>0&&(te=g.depthNear),g.depthFar>0&&(Re=g.depthFar)),P.near=y.near=b.near=te,P.far=y.far=b.far=Re,(D!==P.near||N!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),D=P.near,N=P.far),P.layers.mask=Q.layers.mask|6,b.layers.mask=P.layers.mask&3,y.layers.mask=P.layers.mask&5;let Be=Q.parent,Me=P.cameras;de(P,Be);for(let Te=0;Te<Me.length;Te++)de(Me[Te],Be);Me.length===2?K(P,b,y):P.projectionMatrix.copy(b.projectionMatrix),xe(Q,P,Be)};function xe(Q,te,Re){Re===null?Q.matrix.copy(te.matrixWorld):(Q.matrix.copy(Re.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(te.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(te.projectionMatrix),Q.projectionMatrixInverse.copy(te.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ns*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Q){c=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(Q){return p[Q]};let k=null;function ke(Q,te){if(h=te.getViewerPose(l||o),m=te,h!==null){let Re=h.views;d!==null&&(e.setRenderTargetFramebuffer(v,d.framebuffer),e.setRenderTarget(v));let Be=!1;Re.length!==P.cameras.length&&(P.cameras.length=0,Be=!0);for(let O=0;O<Re.length;O++){let fe=Re[O],ae=null;if(d!==null)ae=d.getViewport(fe);else{let ce=u.getViewSubImage(f,fe);ae=ce.viewport,O===0&&(e.setRenderTargetTextures(v,ce.colorTexture,ce.depthStencilTexture),e.setRenderTarget(v))}let se=A[O];se===void 0&&(se=new dn,se.layers.enable(O),se.viewport=new bt,A[O]=se),se.matrix.fromArray(fe.transform.matrix),se.matrix.decompose(se.position,se.quaternion,se.scale),se.projectionMatrix.fromArray(fe.projectionMatrix),se.projectionMatrixInverse.copy(se.projectionMatrix).invert(),se.viewport.set(ae.x,ae.y,ae.width,ae.height),O===0&&(P.matrix.copy(se.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Be===!0&&P.cameras.push(se)}let Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let O=u.getDepthInformation(Re[0]);O&&O.isValid&&O.texture&&g.init(O,r.renderState)}if(Me&&Me.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let O=0;O<Re.length;O++){let fe=Re[O].camera;if(fe){let ae=p[fe];ae||(ae=new fo,p[fe]=ae);let se=u.getCameraImage(fe);ae.sourceTexture=se}}}}for(let Re=0;Re<T.length;Re++){let Be=M[Re],Me=T[Re];Be!==null&&Me!==void 0&&Me.update(Be,te,l||o)}k&&k(Q,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),m=null}let Ue=new Xp;Ue.setAnimationLoop(ke),this.setAnimationLoop=function(Q){k=Q},this.dispose=function(){}}},Er=new $t,t1=new Ze;function n1(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,_u(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,E,_,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),x(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,E,_):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===kt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===kt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let E=e.get(p),_=E.envMap,v=E.envMapRotation;_&&(g.envMap.value=_,Er.copy(v),Er.x*=-1,Er.y*=-1,Er.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),g.envMapRotation.value.setFromMatrix4(t1.makeRotationFromEuler(Er)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,E,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*E,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,E){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===kt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let E=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function i1(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,_){let v=_.program;n.uniformBlockBinding(E,v)}function l(E,_){let v=r[E.id];v===void 0&&(m(E),v=h(E),r[E.id]=v,E.addEventListener("dispose",g));let T=_.program;n.updateUBOMapping(E,T);let M=e.render.frame;s[E.id]!==M&&(f(E),s[E.id]=M)}function h(E){let _=u();E.__bindingPointIndex=_;let v=i.createBuffer(),T=E.__size,M=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,T,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){let _=r[E.id],v=E.uniforms,T=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let M=0,w=v.length;M<w;M++){let S=Array.isArray(v[M])?v[M]:[v[M]];for(let b=0,y=S.length;b<y;b++){let A=S[b];if(d(A,M,b,T)===!0){let P=A.__offset,D=Array.isArray(A.value)?A.value:[A.value],N=0;for(let B=0;B<D.length;B++){let F=D[B],X=x(F);typeof F=="number"||typeof F=="boolean"?(A.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,P+N,A.__data)):F.isMatrix3?(A.__data[0]=F.elements[0],A.__data[1]=F.elements[1],A.__data[2]=F.elements[2],A.__data[3]=0,A.__data[4]=F.elements[3],A.__data[5]=F.elements[4],A.__data[6]=F.elements[5],A.__data[7]=0,A.__data[8]=F.elements[6],A.__data[9]=F.elements[7],A.__data[10]=F.elements[8],A.__data[11]=0):(F.toArray(A.__data,N),N+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,A.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(E,_,v,T){let M=E.value,w=_+"_"+v;if(T[w]===void 0)return typeof M=="number"||typeof M=="boolean"?T[w]=M:T[w]=M.clone(),!0;{let S=T[w];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return T[w]=M,!0}else if(S.equals(M)===!1)return S.copy(M),!0}return!1}function m(E){let _=E.uniforms,v=0,T=16;for(let w=0,S=_.length;w<S;w++){let b=Array.isArray(_[w])?_[w]:[_[w]];for(let y=0,A=b.length;y<A;y++){let P=b[y],D=Array.isArray(P.value)?P.value:[P.value];for(let N=0,B=D.length;N<B;N++){let F=D[N],X=x(F),H=v%T,G=H%X.boundary,K=H+G;v+=G,K!==0&&T-K<X.storage&&(v+=T-K),P.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=X.storage}}}let M=v%T;return M>0&&(v+=T-M),E.__size=v,E.__cache={},this}function x(E){let _={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(_.boundary=4,_.storage=4):E.isVector2?(_.boundary=8,_.storage=8):E.isVector3||E.isColor?(_.boundary=16,_.storage=12):E.isVector4?(_.boundary=16,_.storage=16):E.isMatrix3?(_.boundary=48,_.storage=48):E.isMatrix4?(_.boundary=64,_.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),_}function g(E){let _=E.target;_.removeEventListener("dispose",g);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(let E in r)i.deleteBuffer(r[E]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Wp=class{constructor(e={}){let{canvas:t=hp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,E=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=At;let M=0,w=0,S=null,b=-1,y=null,A=new bt,P=new bt,D=null,N=new Ye(0),B=0,F=t.width,X=t.height,H=1,G=null,K=null,de=new bt(0,0,F,X),xe=new bt(0,0,F,X),k=!1,ke=new as,Ue=!1,Q=!1,te=new Ze,Re=new L,Be=new bt,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function ht(){return S===null?H:1}let O=n;function fe(I,Y){return t.getContext(I,Y)}try{let I={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Le,!1),t.addEventListener("webglcontextrestored",We,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),O===null){let Y="webgl2";if(O=fe(Y,I),O===null)throw fe(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let ae,se,ce,Ce,ve,Ie,rt,tt,U,R,Z,ee,pe,ne,Ve,Ae,qe,He,ge,Pe,Qe,$e,Ne,st;function V(){ae=new Mv(O),ae.init(),$e=new jM(O,ae),se=new pv(O,ae,e,$e),ce=new JM(O,ae),se.reversedDepthBuffer&&f&&ce.buffers.depth.setReversed(!0),Ce=new Sv(O),ve=new OM,Ie=new KM(O,ae,ce,ve,se,$e,Ce),rt=new gv(v),tt=new vv(v),U=new Px(O),Ne=new dv(O,U),R=new Ev(O,U,Ce,Ne),Z=new Tv(O,R,U,Ce),ge=new wv(O,se,Ie),Ae=new mv(ve),ee=new FM(v,rt,tt,ae,se,Ne,Ae),pe=new n1(v,ve),ne=new zM,Ve=new XM(ae),He=new uv(v,rt,tt,ce,Z,d,c),qe=new ZM(v,Z,se),st=new i1(O,Ce,se,ce),Pe=new fv(O,ae,Ce),Qe=new bv(O,ae,Ce),Ce.programs=ee.programs,v.capabilities=se,v.extensions=ae,v.properties=ve,v.renderLists=ne,v.shadowMap=qe,v.state=ce,v.info=Ce}V();let Se=new Fu(v,O);this.xr=Se,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let I=ae.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ae.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(I){I!==void 0&&(H=I,this.setSize(F,X,!1))},this.getSize=function(I){return I.set(F,X)},this.setSize=function(I,Y,J=!0){if(Se.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=I,X=Y,t.width=Math.floor(I*H),t.height=Math.floor(Y*H),J===!0&&(t.style.width=I+"px",t.style.height=Y+"px"),this.setViewport(0,0,I,Y)},this.getDrawingBufferSize=function(I){return I.set(F*H,X*H).floor()},this.setDrawingBufferSize=function(I,Y,J){F=I,X=Y,H=J,t.width=Math.floor(I*J),t.height=Math.floor(Y*J),this.setViewport(0,0,I,Y)},this.getCurrentViewport=function(I){return I.copy(A)},this.getViewport=function(I){return I.copy(de)},this.setViewport=function(I,Y,J,j){I.isVector4?de.set(I.x,I.y,I.z,I.w):de.set(I,Y,J,j),ce.viewport(A.copy(de).multiplyScalar(H).round())},this.getScissor=function(I){return I.copy(xe)},this.setScissor=function(I,Y,J,j){I.isVector4?xe.set(I.x,I.y,I.z,I.w):xe.set(I,Y,J,j),ce.scissor(P.copy(xe).multiplyScalar(H).round())},this.getScissorTest=function(){return k},this.setScissorTest=function(I){ce.setScissorTest(k=I)},this.setOpaqueSort=function(I){G=I},this.setTransparentSort=function(I){K=I},this.getClearColor=function(I){return I.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(I=!0,Y=!0,J=!0){let j=0;if(I){let q=!1;if(S!==null){let we=S.texture.format;q=we===wc||we===Sc||we===bc}if(q){let we=S.texture.type,Oe=we===Vn||we===zi||we===ds||we===fs||we===vc||we===Mc,Xe=He.getClearColor(),Ge=He.getClearAlpha(),et=Xe.r,C=Xe.g,z=Xe.b;Oe?(m[0]=et,m[1]=C,m[2]=z,m[3]=Ge,O.clearBufferuiv(O.COLOR,0,m)):(x[0]=et,x[1]=C,x[2]=z,x[3]=Ge,O.clearBufferiv(O.COLOR,0,x))}else j|=O.COLOR_BUFFER_BIT}Y&&(j|=O.DEPTH_BUFFER_BIT),J&&(j|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Le,!1),t.removeEventListener("webglcontextrestored",We,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),He.dispose(),ne.dispose(),Ve.dispose(),ve.dispose(),rt.dispose(),tt.dispose(),Z.dispose(),Ne.dispose(),st.dispose(),ee.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",un),Se.removeEventListener("sessionend",Lr),si.stop()};function Le(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function We(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let I=Ce.autoReset,Y=qe.enabled,J=qe.autoUpdate,j=qe.needsUpdate,q=qe.type;V(),Ce.autoReset=I,qe.enabled=Y,qe.autoUpdate=J,qe.needsUpdate=j,qe.type=q}function Ee(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function le(I){let Y=I.target;Y.removeEventListener("dispose",le),be(Y)}function be(I){nt(I),ve.remove(I)}function nt(I){let Y=ve.get(I).programs;Y!==void 0&&(Y.forEach(function(J){ee.releaseProgram(J)}),I.isShaderMaterial&&ee.releaseShaderCache(I))}this.renderBufferDirect=function(I,Y,J,j,q,we){Y===null&&(Y=Me);let Oe=q.isMesh&&q.matrixWorld.determinant()<0,Xe=Cn(I,Y,J,j,q);ce.setMaterial(j,Oe);let Ge=J.index,et=1;if(j.wireframe===!0){if(Ge=R.getWireframeAttribute(J),Ge===void 0)return;et=2}let C=J.drawRange,z=J.attributes.position,W=C.start*et,$=(C.start+C.count)*et;we!==null&&(W=Math.max(W,we.start*et),$=Math.min($,(we.start+we.count)*et)),Ge!==null?(W=Math.max(W,0),$=Math.min($,Ge.count)):z!=null&&(W=Math.max(W,0),$=Math.min($,z.count));let ie=$-W;if(ie<0||ie===1/0)return;Ne.setup(q,j,Xe,J,Ge);let re,oe=Pe;if(Ge!==null&&(re=U.get(Ge),oe=Qe,oe.setIndex(re)),q.isMesh)j.wireframe===!0?(ce.setLineWidth(j.wireframeLinewidth*ht()),oe.setMode(O.LINES)):oe.setMode(O.TRIANGLES);else if(q.isLine){let he=j.linewidth;he===void 0&&(he=1),ce.setLineWidth(he*ht()),q.isLineSegments?oe.setMode(O.LINES):q.isLineLoop?oe.setMode(O.LINE_LOOP):oe.setMode(O.LINE_STRIP)}else q.isPoints?oe.setMode(O.POINTS):q.isSprite&&oe.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)is("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),oe.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))oe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let he=q._multiDrawStarts,_e=q._multiDrawCounts,ye=q._multiDrawCount,De=Ge?U.get(Ge).bytesPerElement:1,Fe=ve.get(j).currentProgram.getUniforms();for(let it=0;it<ye;it++)Fe.setValue(O,"_gl_DrawID",it),oe.render(he[it]/De,_e[it])}else if(q.isInstancedMesh)oe.renderInstances(W,ie,q.count);else if(J.isInstancedBufferGeometry){let he=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,_e=Math.min(J.instanceCount,he);oe.renderInstances(W,ie,_e)}else oe.render(W,ie)};function yt(I,Y,J){I.transparent===!0&&I.side===Rt&&I.forceSinglePass===!1?(I.side=kt,I.needsUpdate=!0,Zi(I,Y,J),I.side=mi,I.needsUpdate=!0,Zi(I,Y,J),I.side=Rt):Zi(I,Y,J)}this.compile=function(I,Y,J=null){J===null&&(J=I),p=Ve.get(J),p.init(Y),_.push(p),J.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),I!==J&&I.traverseVisible(function(q){q.isLight&&q.layers.test(Y.layers)&&(p.pushLight(q),q.castShadow&&p.pushShadow(q))}),p.setupLights();let j=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let we=q.material;if(we)if(Array.isArray(we))for(let Oe=0;Oe<we.length;Oe++){let Xe=we[Oe];yt(Xe,J,q),j.add(Xe)}else yt(we,J,q),j.add(we)}),p=_.pop(),j},this.compileAsync=function(I,Y,J=null){let j=this.compile(I,Y,J);return new Promise(q=>{function we(){if(j.forEach(function(Oe){ve.get(Oe).currentProgram.isReady()&&j.delete(Oe)}),j.size===0){q(I);return}setTimeout(we,10)}ae.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let ut=null;function Mn(I){ut&&ut(I)}function un(){si.stop()}function Lr(){si.start()}let si=new Xp;si.setAnimationLoop(Mn),typeof self<"u"&&si.setContext(self),this.setAnimationLoop=function(I){ut=I,Se.setAnimationLoop(I),I===null?si.stop():si.start()},Se.addEventListener("sessionstart",un),Se.addEventListener("sessionend",Lr),this.render=function(I,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(Y),Y=Se.getCamera()),I.isScene===!0&&I.onBeforeRender(v,I,Y,S),p=Ve.get(I,_.length),p.init(Y),_.push(p),te.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),ke.setFromProjectionMatrix(te,Nn,Y.reversedDepth),Q=this.localClippingEnabled,Ue=Ae.init(this.clippingPlanes,Q),g=ne.get(I,E.length),g.init(),E.push(g),Se.enabled===!0&&Se.isPresenting===!0){let we=v.xr.getDepthSensingMesh();we!==null&&Dr(we,Y,-1/0,v.sortObjects)}Dr(I,Y,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(G,K),Te=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,Te&&He.addToRenderList(g,I),this.info.render.frame++,Ue===!0&&Ae.beginShadows();let J=p.state.shadowsArray;qe.render(J,I,Y),Ue===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let j=g.opaque,q=g.transmissive;if(p.setupLights(),Y.isArrayCamera){let we=Y.cameras;if(q.length>0)for(let Oe=0,Xe=we.length;Oe<Xe;Oe++){let Ge=we[Oe];Ur(j,q,I,Ge)}Te&&He.render(I);for(let Oe=0,Xe=we.length;Oe<Xe;Oe++){let Ge=we[Oe];ea(g,I,Ge,Ge.viewport)}}else q.length>0&&Ur(j,q,I,Y),Te&&He.render(I),ea(g,I,Y);S!==null&&w===0&&(Ie.updateMultisampleRenderTarget(S),Ie.updateRenderTargetMipmap(S)),I.isScene===!0&&I.onAfterRender(v,I,Y),Ne.resetDefaultState(),b=-1,y=null,_.pop(),_.length>0?(p=_[_.length-1],Ue===!0&&Ae.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function Dr(I,Y,J,j){if(I.visible===!1)return;if(I.layers.test(Y.layers)){if(I.isGroup)J=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Y);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||ke.intersectsSprite(I)){j&&Be.setFromMatrixPosition(I.matrixWorld).applyMatrix4(te);let Oe=Z.update(I),Xe=I.material;Xe.visible&&g.push(I,Oe,Xe,J,Be.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||ke.intersectsObject(I))){let Oe=Z.update(I),Xe=I.material;if(j&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Be.copy(I.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Be.copy(Oe.boundingSphere.center)),Be.applyMatrix4(I.matrixWorld).applyMatrix4(te)),Array.isArray(Xe)){let Ge=Oe.groups;for(let et=0,C=Ge.length;et<C;et++){let z=Ge[et],W=Xe[z.materialIndex];W&&W.visible&&g.push(I,Oe,W,J,Be.z,z)}}else Xe.visible&&g.push(I,Oe,Xe,J,Be.z,null)}}let we=I.children;for(let Oe=0,Xe=we.length;Oe<Xe;Oe++)Dr(we[Oe],Y,J,j)}function ea(I,Y,J,j){let q=I.opaque,we=I.transmissive,Oe=I.transparent;p.setupLightsView(J),Ue===!0&&Ae.setGlobalState(v.clippingPlanes,J),j&&ce.viewport(A.copy(j)),q.length>0&&Nr(q,Y,J),we.length>0&&Nr(we,Y,J),Oe.length>0&&Nr(Oe,Y,J),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Ur(I,Y,J,j){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new jn(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?Gn:Vn,minFilter:Ei,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:mt.workingColorSpace}));let we=p.state.transmissionRenderTarget[j.id],Oe=j.viewport||A;we.setSize(Oe.z*v.transmissionResolutionScale,Oe.w*v.transmissionResolutionScale);let Xe=v.getRenderTarget(),Ge=v.getActiveCubeFace(),et=v.getActiveMipmapLevel();v.setRenderTarget(we),v.getClearColor(N),B=v.getClearAlpha(),B<1&&v.setClearColor(16777215,.5),v.clear(),Te&&He.render(J);let C=v.toneMapping;v.toneMapping=vi;let z=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),Ue===!0&&Ae.setGlobalState(v.clippingPlanes,j),Nr(I,J,j),Ie.updateMultisampleRenderTarget(we),Ie.updateRenderTargetMipmap(we),ae.has("WEBGL_multisampled_render_to_texture")===!1){let W=!1;for(let $=0,ie=Y.length;$<ie;$++){let re=Y[$],oe=re.object,he=re.geometry,_e=re.material,ye=re.group;if(_e.side===Rt&&oe.layers.test(j.layers)){let De=_e.side;_e.side=kt,_e.needsUpdate=!0,Cs(oe,J,j,he,_e,ye),_e.side=De,_e.needsUpdate=!0,W=!0}}W===!0&&(Ie.updateMultisampleRenderTarget(we),Ie.updateRenderTargetMipmap(we))}v.setRenderTarget(Xe,Ge,et),v.setClearColor(N,B),z!==void 0&&(j.viewport=z),v.toneMapping=C}function Nr(I,Y,J){let j=Y.isScene===!0?Y.overrideMaterial:null;for(let q=0,we=I.length;q<we;q++){let Oe=I[q],Xe=Oe.object,Ge=Oe.geometry,et=Oe.group,C=Oe.material;C.allowOverride===!0&&j!==null&&(C=j),Xe.layers.test(J.layers)&&Cs(Xe,Y,J,Ge,C,et)}}function Cs(I,Y,J,j,q,we){I.onBeforeRender(v,Y,J,j,q,we),I.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(v,Y,J,j,I,we),q.transparent===!0&&q.side===Rt&&q.forceSinglePass===!1?(q.side=kt,q.needsUpdate=!0,v.renderBufferDirect(J,Y,j,q,I,we),q.side=mi,q.needsUpdate=!0,v.renderBufferDirect(J,Y,j,q,I,we),q.side=Rt):v.renderBufferDirect(J,Y,j,q,I,we),I.onAfterRender(v,Y,J,j,q,we)}function Zi(I,Y,J){Y.isScene!==!0&&(Y=Me);let j=ve.get(I),q=p.state.lights,we=p.state.shadowsArray,Oe=q.state.version,Xe=ee.getParameters(I,q.state,we,Y,J),Ge=ee.getProgramCacheKey(Xe),et=j.programs;j.environment=I.isMeshStandardMaterial?Y.environment:null,j.fog=Y.fog,j.envMap=(I.isMeshStandardMaterial?tt:rt).get(I.envMap||j.environment),j.envMapRotation=j.environment!==null&&I.envMap===null?Y.environmentRotation:I.envMapRotation,et===void 0&&(I.addEventListener("dispose",le),et=new Map,j.programs=et);let C=et.get(Ge);if(C!==void 0){if(j.currentProgram===C&&j.lightsStateVersion===Oe)return Is(I,Xe),C}else Xe.uniforms=ee.getUniforms(I),I.onBeforeCompile(Xe,v),C=ee.acquireProgram(Xe,Ge),et.set(Ge,C),j.uniforms=Xe.uniforms;let z=j.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(z.clippingPlanes=Ae.uniform),Is(I,Xe),j.needsLights=Ci(I),j.lightsStateVersion=Oe,j.needsLights&&(z.ambientLightColor.value=q.state.ambient,z.lightProbe.value=q.state.probe,z.directionalLights.value=q.state.directional,z.directionalLightShadows.value=q.state.directionalShadow,z.spotLights.value=q.state.spot,z.spotLightShadows.value=q.state.spotShadow,z.rectAreaLights.value=q.state.rectArea,z.ltc_1.value=q.state.rectAreaLTC1,z.ltc_2.value=q.state.rectAreaLTC2,z.pointLights.value=q.state.point,z.pointLightShadows.value=q.state.pointShadow,z.hemisphereLights.value=q.state.hemi,z.directionalShadowMap.value=q.state.directionalShadowMap,z.directionalShadowMatrix.value=q.state.directionalShadowMatrix,z.spotShadowMap.value=q.state.spotShadowMap,z.spotLightMatrix.value=q.state.spotLightMatrix,z.spotLightMap.value=q.state.spotLightMap,z.pointShadowMap.value=q.state.pointShadowMap,z.pointShadowMatrix.value=q.state.pointShadowMatrix),j.currentProgram=C,j.uniformsList=null,C}function Ps(I){if(I.uniformsList===null){let Y=I.currentProgram.getUniforms();I.uniformsList=xs.seqWithValue(Y.seq,I.uniforms)}return I.uniformsList}function Is(I,Y){let J=ve.get(I);J.outputColorSpace=Y.outputColorSpace,J.batching=Y.batching,J.batchingColor=Y.batchingColor,J.instancing=Y.instancing,J.instancingColor=Y.instancingColor,J.instancingMorph=Y.instancingMorph,J.skinning=Y.skinning,J.morphTargets=Y.morphTargets,J.morphNormals=Y.morphNormals,J.morphColors=Y.morphColors,J.morphTargetsCount=Y.morphTargetsCount,J.numClippingPlanes=Y.numClippingPlanes,J.numIntersection=Y.numClipIntersection,J.vertexAlphas=Y.vertexAlphas,J.vertexTangents=Y.vertexTangents,J.toneMapping=Y.toneMapping}function Cn(I,Y,J,j,q){Y.isScene!==!0&&(Y=Me),Ie.resetTextureUnits();let we=Y.fog,Oe=j.isMeshStandardMaterial?Y.environment:null,Xe=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Fn,Ge=(j.isMeshStandardMaterial?tt:rt).get(j.envMap||Oe),et=j.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,C=!!J.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),z=!!J.morphAttributes.position,W=!!J.morphAttributes.normal,$=!!J.morphAttributes.color,ie=vi;j.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(ie=v.toneMapping);let re=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,oe=re!==void 0?re.length:0,he=ve.get(j),_e=p.state.lights;if(Ue===!0&&(Q===!0||I!==y)){let ct=I===y&&j.id===b;Ae.setState(j,I,ct)}let ye=!1;j.version===he.__version?(he.needsLights&&he.lightsStateVersion!==_e.state.version||he.outputColorSpace!==Xe||q.isBatchedMesh&&he.batching===!1||!q.isBatchedMesh&&he.batching===!0||q.isBatchedMesh&&he.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&he.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&he.instancing===!1||!q.isInstancedMesh&&he.instancing===!0||q.isSkinnedMesh&&he.skinning===!1||!q.isSkinnedMesh&&he.skinning===!0||q.isInstancedMesh&&he.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&he.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&he.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&he.instancingMorph===!1&&q.morphTexture!==null||he.envMap!==Ge||j.fog===!0&&he.fog!==we||he.numClippingPlanes!==void 0&&(he.numClippingPlanes!==Ae.numPlanes||he.numIntersection!==Ae.numIntersection)||he.vertexAlphas!==et||he.vertexTangents!==C||he.morphTargets!==z||he.morphNormals!==W||he.morphColors!==$||he.toneMapping!==ie||he.morphTargetsCount!==oe)&&(ye=!0):(ye=!0,he.__version=j.version);let De=he.currentProgram;ye===!0&&(De=Zi(j,Y,q));let Fe=!1,it=!1,St=!1,je=De.getUniforms(),gt=he.uniforms;if(ce.useProgram(De.program)&&(Fe=!0,it=!0,St=!0),j.id!==b&&(b=j.id,it=!0),Fe||y!==I){ce.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),je.setValue(O,"projectionMatrix",I.projectionMatrix),je.setValue(O,"viewMatrix",I.matrixWorldInverse);let wt=je.map.cameraPosition;wt!==void 0&&wt.setValue(O,Re.setFromMatrixPosition(I.matrixWorld)),se.logarithmicDepthBuffer&&je.setValue(O,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&je.setValue(O,"isOrthographic",I.isOrthographicCamera===!0),y!==I&&(y=I,it=!0,St=!0)}if(q.isSkinnedMesh){je.setOptional(O,q,"bindMatrix"),je.setOptional(O,q,"bindMatrixInverse");let ct=q.skeleton;ct&&(ct.boneTexture===null&&ct.computeBoneTexture(),je.setValue(O,"boneTexture",ct.boneTexture,Ie))}q.isBatchedMesh&&(je.setOptional(O,q,"batchingTexture"),je.setValue(O,"batchingTexture",q._matricesTexture,Ie),je.setOptional(O,q,"batchingIdTexture"),je.setValue(O,"batchingIdTexture",q._indirectTexture,Ie),je.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&je.setValue(O,"batchingColorTexture",q._colorsTexture,Ie));let xt=J.morphAttributes;if((xt.position!==void 0||xt.normal!==void 0||xt.color!==void 0)&&ge.update(q,J,De),(it||he.receiveShadow!==q.receiveShadow)&&(he.receiveShadow=q.receiveShadow,je.setValue(O,"receiveShadow",q.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(gt.envMap.value=Ge,gt.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&Y.environment!==null&&(gt.envMapIntensity.value=Y.environmentIntensity),it&&(je.setValue(O,"toneMappingExposure",v.toneMappingExposure),he.needsLights&&Xt(gt,St),we&&j.fog===!0&&pe.refreshFogUniforms(gt,we),pe.refreshMaterialUniforms(gt,j,H,X,p.state.transmissionRenderTarget[I.id]),xs.upload(O,Ps(he),gt,Ie)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(xs.upload(O,Ps(he),gt,Ie),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&je.setValue(O,"center",q.center),je.setValue(O,"modelViewMatrix",q.modelViewMatrix),je.setValue(O,"normalMatrix",q.normalMatrix),je.setValue(O,"modelMatrix",q.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){let ct=j.uniformsGroups;for(let wt=0,It=ct.length;wt<It;wt++){let Dt=ct[wt];st.update(Dt,De),st.bind(Dt,De)}}return De}function Xt(I,Y){I.ambientLightColor.needsUpdate=Y,I.lightProbe.needsUpdate=Y,I.directionalLights.needsUpdate=Y,I.directionalLightShadows.needsUpdate=Y,I.pointLights.needsUpdate=Y,I.pointLightShadows.needsUpdate=Y,I.spotLights.needsUpdate=Y,I.spotLightShadows.needsUpdate=Y,I.rectAreaLights.needsUpdate=Y,I.hemisphereLights.needsUpdate=Y}function Ci(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(I,Y,J){let j=ve.get(I);j.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),ve.get(I.texture).__webglTexture=Y,ve.get(I.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:J,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Y){let J=ve.get(I);J.__webglFramebuffer=Y,J.__useDefaultFramebuffer=Y===void 0};let $i=O.createFramebuffer();this.setRenderTarget=function(I,Y=0,J=0){S=I,M=Y,w=J;let j=!0,q=null,we=!1,Oe=!1;if(I){let Ge=ve.get(I);if(Ge.__useDefaultFramebuffer!==void 0)ce.bindFramebuffer(O.FRAMEBUFFER,null),j=!1;else if(Ge.__webglFramebuffer===void 0)Ie.setupRenderTarget(I);else if(Ge.__hasExternalTextures)Ie.rebindTextures(I,ve.get(I.texture).__webglTexture,ve.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let z=I.depthTexture;if(Ge.__boundDepthTexture!==z){if(z!==null&&ve.has(z)&&(I.width!==z.image.width||I.height!==z.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(I)}}let et=I.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Oe=!0);let C=ve.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(C[Y])?q=C[Y][J]:q=C[Y],we=!0):I.samples>0&&Ie.useMultisampledRTT(I)===!1?q=ve.get(I).__webglMultisampledFramebuffer:Array.isArray(C)?q=C[J]:q=C,A.copy(I.viewport),P.copy(I.scissor),D=I.scissorTest}else A.copy(de).multiplyScalar(H).floor(),P.copy(xe).multiplyScalar(H).floor(),D=k;if(J!==0&&(q=$i),ce.bindFramebuffer(O.FRAMEBUFFER,q)&&j&&ce.drawBuffers(I,q),ce.viewport(A),ce.scissor(P),ce.setScissorTest(D),we){let Ge=ve.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ge.__webglTexture,J)}else if(Oe){let Ge=Y;for(let et=0;et<I.textures.length;et++){let C=ve.get(I.textures[et]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+et,C.__webglTexture,J,Ge)}}else if(I!==null&&J!==0){let Ge=ve.get(I.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,Ge.__webglTexture,J)}b=-1},this.readRenderTargetPixels=function(I,Y,J,j,q,we,Oe,Xe=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=ve.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ge=Ge[Oe]),Ge){ce.bindFramebuffer(O.FRAMEBUFFER,Ge);try{let et=I.textures[Xe],C=et.format,z=et.type;if(!se.textureFormatReadable(C)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!se.textureTypeReadable(z)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=I.width-j&&J>=0&&J<=I.height-q&&(I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Xe),O.readPixels(Y,J,j,q,$e.convert(C),$e.convert(z),we))}finally{let et=S!==null?ve.get(S).__webglFramebuffer:null;ce.bindFramebuffer(O.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(I,Y,J,j,q,we,Oe,Xe=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=ve.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ge=Ge[Oe]),Ge)if(Y>=0&&Y<=I.width-j&&J>=0&&J<=I.height-q){ce.bindFramebuffer(O.FRAMEBUFFER,Ge);let et=I.textures[Xe],C=et.format,z=et.type;if(!se.textureFormatReadable(C))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!se.textureTypeReadable(z))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let W=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,W),O.bufferData(O.PIXEL_PACK_BUFFER,we.byteLength,O.STREAM_READ),I.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+Xe),O.readPixels(Y,J,j,q,$e.convert(C),$e.convert(z),0);let $=S!==null?ve.get(S).__webglFramebuffer:null;ce.bindFramebuffer(O.FRAMEBUFFER,$);let ie=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await up(O,ie,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,W),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,we),O.deleteBuffer(W),O.deleteSync(ie),we}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Y=null,J=0){let j=Math.pow(2,-J),q=Math.floor(I.image.width*j),we=Math.floor(I.image.height*j),Oe=Y!==null?Y.x:0,Xe=Y!==null?Y.y:0;Ie.setTexture2D(I,0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,Oe,Xe,q,we),ce.unbindTexture()};let Ji=O.createFramebuffer(),Ki=O.createFramebuffer();this.copyTextureToTexture=function(I,Y,J=null,j=null,q=0,we=null){we===null&&(q!==0?(is("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),we=q,q=0):we=0);let Oe,Xe,Ge,et,C,z,W,$,ie,re=I.isCompressedTexture?I.mipmaps[we]:I.image;if(J!==null)Oe=J.max.x-J.min.x,Xe=J.max.y-J.min.y,Ge=J.isBox3?J.max.z-J.min.z:1,et=J.min.x,C=J.min.y,z=J.isBox3?J.min.z:0;else{let xt=Math.pow(2,-q);Oe=Math.floor(re.width*xt),Xe=Math.floor(re.height*xt),I.isDataArrayTexture?Ge=re.depth:I.isData3DTexture?Ge=Math.floor(re.depth*xt):Ge=1,et=0,C=0,z=0}j!==null?(W=j.x,$=j.y,ie=j.z):(W=0,$=0,ie=0);let oe=$e.convert(Y.format),he=$e.convert(Y.type),_e;Y.isData3DTexture?(Ie.setTexture3D(Y,0),_e=O.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(Ie.setTexture2DArray(Y,0),_e=O.TEXTURE_2D_ARRAY):(Ie.setTexture2D(Y,0),_e=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,Y.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,Y.unpackAlignment);let ye=O.getParameter(O.UNPACK_ROW_LENGTH),De=O.getParameter(O.UNPACK_IMAGE_HEIGHT),Fe=O.getParameter(O.UNPACK_SKIP_PIXELS),it=O.getParameter(O.UNPACK_SKIP_ROWS),St=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,re.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,re.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,et),O.pixelStorei(O.UNPACK_SKIP_ROWS,C),O.pixelStorei(O.UNPACK_SKIP_IMAGES,z);let je=I.isDataArrayTexture||I.isData3DTexture,gt=Y.isDataArrayTexture||Y.isData3DTexture;if(I.isDepthTexture){let xt=ve.get(I),ct=ve.get(Y),wt=ve.get(xt.__renderTarget),It=ve.get(ct.__renderTarget);ce.bindFramebuffer(O.READ_FRAMEBUFFER,wt.__webglFramebuffer),ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Dt=0;Dt<Ge;Dt++)je&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ve.get(I).__webglTexture,q,z+Dt),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ve.get(Y).__webglTexture,we,ie+Dt)),O.blitFramebuffer(et,C,Oe,Xe,W,$,Oe,Xe,O.DEPTH_BUFFER_BIT,O.NEAREST);ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||I.isRenderTargetTexture||ve.has(I)){let xt=ve.get(I),ct=ve.get(Y);ce.bindFramebuffer(O.READ_FRAMEBUFFER,Ji),ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ki);for(let wt=0;wt<Ge;wt++)je?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,xt.__webglTexture,q,z+wt):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,xt.__webglTexture,q),gt?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ct.__webglTexture,we,ie+wt):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ct.__webglTexture,we),q!==0?O.blitFramebuffer(et,C,Oe,Xe,W,$,Oe,Xe,O.COLOR_BUFFER_BIT,O.NEAREST):gt?O.copyTexSubImage3D(_e,we,W,$,ie+wt,et,C,Oe,Xe):O.copyTexSubImage2D(_e,we,W,$,et,C,Oe,Xe);ce.bindFramebuffer(O.READ_FRAMEBUFFER,null),ce.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else gt?I.isDataTexture||I.isData3DTexture?O.texSubImage3D(_e,we,W,$,ie,Oe,Xe,Ge,oe,he,re.data):Y.isCompressedArrayTexture?O.compressedTexSubImage3D(_e,we,W,$,ie,Oe,Xe,Ge,oe,re.data):O.texSubImage3D(_e,we,W,$,ie,Oe,Xe,Ge,oe,he,re):I.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,we,W,$,Oe,Xe,oe,he,re.data):I.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,we,W,$,re.width,re.height,oe,re.data):O.texSubImage2D(O.TEXTURE_2D,we,W,$,Oe,Xe,oe,he,re);O.pixelStorei(O.UNPACK_ROW_LENGTH,ye),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,De),O.pixelStorei(O.UNPACK_SKIP_PIXELS,Fe),O.pixelStorei(O.UNPACK_SKIP_ROWS,it),O.pixelStorei(O.UNPACK_SKIP_IMAGES,St),we===0&&Y.generateMipmaps&&O.generateMipmap(_e),ce.unbindTexture()},this.initRenderTarget=function(I){ve.get(I).__webglFramebuffer===void 0&&Ie.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ie.setTextureCube(I,0):I.isData3DTexture?Ie.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ie.setTexture2DArray(I,0):Ie.setTexture2D(I,0),ce.unbindTexture()},this.resetState=function(){M=0,w=0,S=null,ce.reset(),Ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};function QS({signal:i,match:e=n=>globalThis.matchMedia?.(n),onChange:t=()=>{}}={}){let n=null,r=!1,s=0,o=!1,a=!1;function c(){if(o||i?.aborted)return;let h=!!n.matches;h!==r&&(r=h,t(r))}function l(){o||(o=!0,a?n?.removeEventListener?.("change",c):n?.removeListener?.(c),i?.removeEventListener("abort",l))}if(i?.aborted)l();else{try{n=e("(prefers-reduced-motion: reduce)")}catch{}r=!!n?.matches,n?.addEventListener?(a=!0,n.addEventListener("change",c)):n?.addListener?.(c),i?.addEventListener("abort",l,{once:!0})}return{reduced:()=>r,advance(h,u=!1){return!o&&!u&&!r&&Number.isFinite(h)&&h>0&&(s+=h),s},dispose:l}}function tw(i,{signal:e,isCurrent:t=()=>!0}={}){return new Promise((n,r)=>{let s=!1,o=new Array(i.length),a=new Set,c=new WeakSet,l=i.length,h=()=>e?.reason||new DOMException("Resource initialization cancelled","AbortError");function u(g){if(!(!g||c.has(g))){c.add(g);try{g.dispose?.()}catch{}}}function f(g){s||(s=!0,e?.removeEventListener("abort",d),a.forEach(u),a.clear(),r(g))}function d(){f(h())}let m=()=>!e?.aborted&&t();function x(g,p){if(s){u(g);return}if(a.add(g),!m()){f(h());return}o[p]=g,--l===0&&(s=!0,e?.removeEventListener("abort",d),a.clear(),n(o))}if(!m()){f(h());return}if(e?.addEventListener("abort",d,{once:!0}),!l){s=!0,e?.removeEventListener("abort",d),n([]);return}i.forEach((g,p)=>Promise.resolve().then(()=>{if(s||!m())throw h();return g()}).then(E=>x(E,p),f).catch(f))})}var r1="blue-isle-scene-work-v1",Kp=globalThis.crypto?.randomUUID?.()||`${Date.now()}-${Math.random()}`,s1=0,jp=()=>typeof window<"u"&&typeof BroadcastChannel=="function"?new BroadcastChannel(r1):null,Jp=i=>typeof i=="string"&&i.length>0&&i.length<=100;function iw({signal:i,onChange:e=()=>{},createChannel:t=jp,page:n=Kp,now:r=()=>performance.now(),leaseMs:s=3500}={}){let o=null,a=!1,c=!1,l=new Map;try{i?.aborted||(o=t())}catch{}function h(){if(a)return 0;let d=r();for(let[x,g]of l)g<=d&&l.delete(x);let m=l.size>0;return m!==c&&(c=m,e(m)),l.size}function u(d){let m=d.data;if(a||!m||m.v!==1||!Jp(m.page)||!Jp(m.job)||m.page===n||typeof m.active!="boolean")return;h();let x=m.page+"/"+m.job;m.active?(l.has(x)||l.size<16)&&l.set(x,r()+s):l.delete(x),h()}function f(){a||(a=!0,o?.removeEventListener("message",u),o?.close(),l.clear(),i?.removeEventListener("abort",f))}return o?.addEventListener("message",u),i?.addEventListener("abort",f,{once:!0}),i?.aborted&&f(),{pending:h,dispose:f,diagnostics:()=>({supported:!!o,foreignPreparations:h()})}}function Qp({signal:i,createChannel:e=jp,page:t=Kp,visible:n=()=>globalThis.document?.visibilityState!=="hidden",repeat:r=(a,c)=>setInterval(a,c),cancel:s=a=>clearInterval(a),visibilityTarget:o=globalThis.document}={}){let a=null,c=null,l=!1,h=String(++s1);try{i?.aborted||(a=e())}catch{}if(!a)return()=>{};function u(m){if(!l)try{a.postMessage({v:1,page:t,job:h,active:m})}catch{}}let f=()=>u(n());function d(){l||(c!==null&&s(c),u(!1),l=!0,o?.removeEventListener("visibilitychange",f),i?.removeEventListener("abort",d),a.close())}return f(),c=r(f,1e3),o?.addEventListener("visibilitychange",f),i?.addEventListener("abort",d,{once:!0}),i?.aborted&&d(),d}var em="blue-isle-shader-preparation-v1",o1=()=>{try{return typeof window<"u"?globalThis.navigator?.locks:null}catch{return null}},tm=()=>new DOMException("Shader preparation cancelled","AbortError");async function nm(i,{signal:e,isDisposed:t=()=>!1,serialize:n=!0,probeContention:r=!1,locks:s=o1(),now:o=()=>performance.now()}={}){let a=o(),c=!1;function l(){if(e?.aborted)throw e.reason||tm();if(t())throw tm()}async function h(g){return l(),i({mode:g,contended:c,waitMs:Math.max(0,Math.round((o()-a)*10)/10)})}if(l(),!n)return h("parallel");if(typeof s?.request!="function")return h("unavailable");let u=new AbortController,f=!1,d=null;function m(){try{l()}catch(g){u.abort(g)}}let x=()=>{d!==null&&(clearInterval(d),d=null)};e?.addEventListener("abort",m,{once:!0}),m(),u.signal.aborted||(d=setInterval(m,25));try{if(r){let g=!1,p=await s.request(em,{mode:"exclusive",ifAvailable:!0},async E=>{if(E){if(g=!0,f=!0,x(),m(),u.signal.aborted)throw u.signal.reason;return h("exclusive")}});if(g)return p;if(c=!0,m(),u.signal.aborted)throw u.signal.reason}return await s.request(em,{mode:"exclusive",signal:u.signal},async()=>{if(f=!0,x(),m(),u.signal.aborted)throw u.signal.reason;return h("exclusive")})}catch(g){if(!f&&!u.signal.aborted&&["SecurityError","NotSupportedError"].includes(g?.name))return x(),h("denied");throw g}finally{x(),e?.removeEventListener("abort",m)}}function im(i){let e=new Set;i.traverse(t=>{for(let n of Array.isArray(t.material)?t.material:t.material?[t.material]:[])e.has(n)||(e.add(n),n.needsUpdate=!0)})}async function cw(i){let e=performance.now(),{renderer:t,signal:n,isDisposed:r=()=>!1}=i;if(n?.aborted||r())throw n?.reason||new DOMException("Shader preparation cancelled","AbortError");let s=t.getContext();if(s.isContextLost())throw new DOMException("Shader preparation cancelled","AbortError");let o=s.getExtension("KHR_parallel_shader_compile");return nm(async a=>{let c=typeof i.shadowEnabled=="boolean",l;try{i.onPreparing?.(!0,a),l=t.shadowMap.enabled,c&&(t.shadowMap.enabled=i.shadowEnabled);let h=typeof i.includeUnshadowed=="function"?i.includeUnshadowed():i.includeUnshadowed,u=await a1({...i,includeUnshadowed:h});return{...u,workMs:u.durationMs,durationMs:Math.round((performance.now()-e)*10)/10,coordination:a}}finally{try{c&&l!==void 0&&(t.shadowMap.enabled=l,i.shadowEnabled!==l&&im(i.scene))}finally{i.onPreparing?.(!1)}}},{signal:n,isDisposed:r,serialize:!o,probeContention:i.probeContention===!0})}async function a1({renderer:i,scene:e,camera:t,signal:n,isDisposed:r=()=>!1,includeUnshadowed:s=!1}){let o=Qp({signal:n});try{let E=function(y){if(!y.program||m.has(y.program))return;if(h())throw u();let A=performance.now();if(y.getUniforms?.(),h()||(y.getAttributes?.(),h()))throw u();x+=performance.now()-A,m.add(y.program)},a=performance.now(),c=i.getContext(),l=i.shadowMap.enabled,h=()=>n?.aborted||r()||c.isContextLost(),u=()=>n?.reason||new DOMException("Shader preparation cancelled","AbortError");if(h())throw u();let f=c.getExtension("KHR_parallel_shader_compile"),d=new Set,m=new Set,x=0,g=0,p=0;async function _(){for(let y of i.info.programs||[]){let A=y.program;if(!(!A||d.has(A))){if(h())throw u();if(!c.getProgramParameter(A,c.LINK_STATUS))throw new Error("A scene shader could not be linked.");d.add(A),E(y),await new Promise(P=>setTimeout(P,0))}}}let v=[];e.traverse(y=>{(y.isMesh||y.isPoints||y.isLine||y.isSprite)&&v.push(y)});async function T(){let y=performance.now(),A=f?32:1;for(let P=0;P<v.length;P+=A){if(h())throw u();let D=v.slice(P,P+A),N=f?{traverseVisible(){},traverse(B){for(let F of D)if(h()||(B(F),h()))return}}:D[0];if(i.compile(N,t,e),g++,p+=D.length,h()||(f||await _(),h()))throw u();performance.now()-y>=8&&(c.flush(),await new Promise(B=>setTimeout(B,0)),y=performance.now())}}let M=!1;try{if(await T(),s&&l){if(h())throw u();M=!0,i.shadowMap.enabled=!1,await T()}}finally{i.shadowMap.enabled=l,M&&im(e)}if(h())throw u();c.flush();let w=i.info.programs||[],S=[...new Set(w.map(y=>y.program).filter(Boolean))];async function b(){let y=performance.now();for(let A of w){if(h())throw u();E(A),performance.now()-y>=8&&(await new Promise(P=>setTimeout(P,0)),y=performance.now())}}return await new Promise((y,A)=>{let P=null,D=!1;function N(X){D||(D=!0,clearTimeout(P),n?.removeEventListener("abort",B),X?A(X):y({durationMs:Math.round((performance.now()-a)*10)/10,programs:S.length,parallelCompilation:!!f,reflectedPrograms:m.size,reflectionMs:Math.round(x*10)/10,compileBatches:g,preparedObjects:p}))}function B(){N(u())}async function F(){if(!D){if(h()){B();return}try{if(f&&S.some(X=>{if(h())throw u();let H=c.getProgramParameter(X,f.COMPLETION_STATUS_KHR);if(h())throw u();return!H})){P=setTimeout(F,10);return}for(let X of S){if(h())throw u();if(!d.has(X)&&!c.getProgramParameter(X,c.LINK_STATUS))throw new Error("A scene shader could not be linked.");if(h())throw u()}if(await b(),h()){B();return}N()}catch(X){N(X)}}}n?.addEventListener("abort",B,{once:!0}),P=setTimeout(F,0)})}finally{o()}}function hw(i,e=[],t=[]){let n=new Set(t.filter(h=>h?.isBufferGeometry)),r=new Set,s=new Set(e.filter(h=>h?.isTexture)),o=new Set,a=new Set,c=new Set,l=new Set;for(let h of i)h?.traverse(u=>{u.isInstancedMesh&&o.add(u),u.isSkinnedMesh&&u.skeleton&&a.add(u.skeleton),u.isLight&&u.shadow&&l.add(u.shadow),u.geometry&&n.add(u.geometry);for(let f of Array.isArray(u.material)?u.material:u.material?[u.material]:[]){r.add(f);for(let d of Object.values(f))d?.isTexture&&s.add(d)}});return o.forEach(h=>h.dispose()),n.forEach(h=>h.dispose()),a.forEach(h=>{h.boneTexture&&(c.add(h.boneTexture),s.add(h.boneTexture)),h.dispose()}),l.forEach(h=>h.dispose()),s.forEach(h=>{c.has(h)||h.dispose()}),r.forEach(h=>h.dispose()),{instances:o.size,geometries:n.size,textures:s.size,materials:r.size}}var Wt=Object.freeze({x:18.32,z:2.8,heading:Math.PI/2,standingX:18.82,approachX:19.7}),Bu=1.2,c1=3.2,rm=4.8,sl=2.2,ol=(i,e,t)=>Math.max(e,Math.min(t,i)),sm=i=>Math.atan2(Math.sin(i),Math.cos(i)),zu=i=>(i=ol(i,0,1),i*i*(3-2*i));function dw({reducedMotion:i=!1,getReducedMotion:e=()=>i,isSettled:t=()=>!0}={}){let n="idle",r={x:0,z:0,heading:0,speed:0,seatBlend:0,seatFeet:null},s=[],o=0,a=()=>[-.19,.19].map(u=>({x:Wt.standingX,z:Wt.z-u,planted:!0})),c=()=>({...r,seatFeet:r.seatFeet?.map(u=>({...u})),phase:n,seated:n==="seated",busy:n!=="idle"&&n!=="seated"});function l(u){n=u,o=0,r.speed=0}function h(u,f,{back:d=!1,next:m}={}){let x=u.x-r.x,g=u.z-r.z,p=Math.hypot(x,g);if(p<.001)return r.x=u.x,r.z=u.z,!0;let E=Math.atan2(x,g),_=d?Wt.heading:E;if(r.heading+=ol(sm(_-r.heading),-sl*f,sl*f),f===0)return!1;let v=zu((Math.cos(_-r.heading)-.55)/.45),T=m?Math.atan2(m.x-u.x,m.z-u.z):E,M=m?Bu*zu((Math.cos(T-E)-.55)/.45):0,w=Math.sqrt(M**2+2*rm*p),S=Math.min(Bu*v,w),b=Math.abs(r.speed),y=b+ol(S-b,-rm*f,c1*f),A=Math.min(p,Math.min(y,Bu*v)*f);return r.x+=x/p*A,r.z+=g/p*A,r.speed=(d?-1:1)*A/f,A===p}return{start(u,f){return r={...u,speed:0,seatBlend:0,seatFeet:null},s=f.map(d=>({x:d.x,z:d.z})),l("approach"),e()&&(r={...r,x:Wt.x,z:Wt.z,heading:Wt.heading,seatBlend:1,seatFeet:a()},l("seated")),c()},stand(){return n!=="seated"||(l("rise"),e()&&(r={...r,x:Wt.approachX,seatBlend:0,seatFeet:null},l("idle"))),c()},step(u){if(u=Math.max(0,Math.min(.1,u)),o+=u,n==="approach")s.length?h(s[0],u,{next:s[1]})&&s.shift():l("face");else if(n==="face"){let f=sm(Wt.heading-r.heading);r.heading+=ol(f,-sl*u,sl*u),Math.abs(f)<.02&&(r.heading=Wt.heading,l("back"))}else if(n==="back")h({x:Wt.standingX,z:Wt.z},u,{back:!0})&&l("settle");else if(n==="settle")o>=.5&&t()&&(r.seatFeet=a(),l("lower"));else if(n==="lower"||n==="rise"){let f=zu(o/.7);r.seatBlend=n==="lower"?f:1-f,r.x=Wt.standingX-.5*r.seatBlend,r.z=Wt.z,r.heading=Wt.heading,f===1&&(n==="lower"?l("seated"):(r.seatFeet=null,l("exit")))}else n==="exit"&&h({x:Wt.approachX,z:Wt.z},u)&&l("idle");return c()},reset(){l("idle"),r.seatBlend=0,r.seatFeet=null},get:c}}var Jt=Object.freeze({radiusX:27.5,radiusZ:21.4,walkX:25.8,walkZ:19.9}),pw=Object.freeze({lighthouse:{name:"灯塔海岸",number:"04",x:20,z:-2.5,labelY:8.7,entry:{x:20,z:.65},lead:"走到海风吹来的地方。",text:"白色灯塔守着东边的海岸，蓝灰色灯室里有一盏小小的灯。沿着环岛外路走过来，可以看看海，也可以只是停一会儿。"},grove:{name:"风车林地",number:"05",x:-19,z:1.5,labelY:7.5,entry:{x:-18.65,z:4.3},lead:"风经过的时候，树和风车都会知道。",text:"这里是一片安静的树林，有深浅不同的绿，也有开花的树。风车慢慢转动，小路从树影里穿过去。绕过风车，换个角度看看熟悉的小岛。"},observatory:{name:"海风观星台",number:"06",x:0,z:-15,labelY:5.6,entry:{x:0,z:-11.3},lead:"把目光抬高一点，也许就有新的发现。",text:"沿着北边的小路走到尽头，会遇见一座小小的观星台。白天看海和云，夜晚的故事就先留在想象里。试试俯视和自由视角，看一看这个世界的另一面。"}});var ni=.76,wr=Object.freeze({x:-4.2,z:7.05,heading:Math.PI/2,speed:0}),{walkX:Oo,walkZ:Bo}=Jt;function xw(){return{...wr,turnRate:0}}function zo(i,e,t){return(i/Oo)**2+(e/Bo)**2>1?!0:t.some(n=>n.r?Math.hypot(i-n.x,e-n.z)<n.r+ni:Math.abs(i-n.x)<n.w/2+ni&&Math.abs(e-n.z)<n.d/2+ni)}var om=1.72,am=6,Hu=i=>Math.atan2(Math.sin(i),Math.cos(i));function ku(i){let e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)}function _w(i,e,t,n,r){let s=e.x-i.x,o=e.z-i.z,a=Math.hypot(s,o);if(a===0)return r||(i.speed=i.turnRate=0),"arrived";if(t<=0)return"walking";let c=Math.atan2(s,o),l=r?Hu(Math.atan2(r.x-e.x,r.z-e.z)-c):0,h=r?om*(1-ku(Math.abs(l)/.86)):0,u=h>0?l*.5*(1-ku(a/.46)):0,f=Math.max(-2.1*t,Math.min(2.1*t,Hu(c+u-i.heading)));i.heading+=f,i.turnRate=f/t;let d=1-ku((Math.abs(Hu(c-i.heading))-.24)/.36),m=om*d,x=Math.min(m,Math.sqrt(h**2+2*am*a));i.speed+=Math.max(-am*t,Math.min(4.5*t,x-i.speed));let g=Math.min(a,Math.max(0,Math.min(i.speed,m))*t);if(g===0)return"walking";let p=g===a,E=g/a,_=p?e.x:i.x+s*E,v=p?e.z:i.z+o*E;return zo(_,v,n)?(i.speed=i.turnRate=0,"blocked"):(i.x=_,i.z=v,p?(i.speed=Math.min(i.speed,h),h===0&&(i.turnRate=0),"arrived"):"walking")}function l1(i,e,t,n){let r=i.x+e,s=i.z+t;if(Math.hypot(r/Oo,s/Bo)>1){let c=i.x/(Oo*Oo),l=i.z/(Bo*Bo),h=(e*c+t*l)/(c*c+l*l);r-=h*c,s-=h*l;let u=1/Math.max(1,Math.hypot(r/Oo,s/Bo)+1e-10);r*=u,s*=u}else{let c=n.find(d=>d.r&&Math.hypot(r-d.x,s-d.z)<d.r+ni);if(!c)return!1;let l=r-c.x,h=s-c.z,u=Math.hypot(l,h);if(u<1e-8)return!1;let f=c.r+ni+1e-8;r=c.x+l*f/u,s=c.z+h*f/u}let o=r-i.x,a=s-i.z;return o*e+a*t<=1e-12||Math.hypot(o,a)>Math.hypot(e,t)+1e-8||zo(r,s,n)?!1:(i.x=r,i.z=s,!0)}function yw(i,e,t,n=[]){t=Math.max(0,Math.min(.035,t));let r=+!!e.forward-+!!e.back,s=+!!e.left-+!!e.right;e.brake?i.speed*=Math.exp(-13*t):r?i.speed+=r*4.5*t:i.speed*=Math.exp(-9*t),i.speed=Math.max(-1.2,Math.min(1.8,i.speed)),Math.abs(i.speed)<.015&&(i.speed=0);let o=s*2.1,a=i.turnRate??0,c=s?.06:.022,l=(o-a)*-Math.expm1(-t/c);i.heading+=o*t-l*c;let h=a+l;i.turnRate=Math.abs(h)<.001?0:h;let u=Math.sin(i.heading)*i.speed*t,f=Math.cos(i.heading)*i.speed*t,d=i.x+u,m=i.z+f;if(!zo(d,m,n))return i.x=d,i.z=m,i;if(l1(i,u,f,n))return i;let x=Math.abs(u)>1e-8&&!zo(d,i.z,n),g=Math.abs(f)>1e-8&&!zo(i.x,m,n);return x&&(!g||Math.abs(u)>=Math.abs(f))?i.x=d:g?i.z=m:i.speed=0,i}var ii=Object.freeze({about:{name:"关于我住宅",number:"01",x:-7,z:-3.25,width:5.2,depth:4.7,height:6.2,floor:{w:4.8,d:4.4,corner:.32},entry:{x:-6.35,z:-.1},doorWidth:1.65,doorHeight:3.6,labelY:6.8,refs:["04-02","04-03","11-04"],intent:"冷白墙面、蓝灰金属坡屋顶；门窗有凹进，檐口与排水构件可读。"},work:{name:"作品展厅",number:"02",x:5.25,z:-4.05,width:6.8,depth:5.4,height:4.9,floor:{w:6.8,d:5.4,corner:.7},entry:{x:5.25,z:-.45},doorWidth:2.5,doorHeight:3.6,labelY:5.8,refs:["05-01","05-02","11-04"],intent:"轻薄圆角屋檐、通透展窗和真正可走入的中央入口；展墙沿后侧布置。"},garden:{name:"灵感花园",number:"03",x:5.7,z:4.5,width:5.8,depth:4.8,height:5.6,floor:{w:6,d:5.6,corner:1.25},entry:{x:5.7,z:7.4},doorWidth:3.1,doorHeight:3.65,labelY:6.1,refs:["06-03","10-02","13-02"],intent:"白色双拱花架、蓝紫花境；中央留出连续通道，座椅与花箱在两侧。"},lighthouse:{name:"灯塔海岸",number:"04",x:20,z:-2.5,width:6,depth:6,height:9.4,floor:{w:6,d:6,segments:64},entry:{x:20,z:.65},doorWidth:1.65,doorHeight:3.5,labelY:10.1,refs:["07-03","11-04"],intent:"冷白渐收塔身、蓝灰灯室与顶盖；加入细栏杆、门洞和环形檐口。"},grove:{name:"风车林地",number:"05",x:-19,z:1.5,width:5.4,depth:5.4,height:7.5,floor:{w:5.4,d:5.4,segments:48},entry:{x:-18.65,z:4.3},doorWidth:1.6,doorHeight:3.5,labelY:8,refs:["08-02","11-03"],intent:"白色圆筒塔楼、蓝灰锥形屋顶；木帆骨架有连接和稳定转动的中心。"},observatory:{name:"海风观星台",number:"06",x:0,z:-15,width:7.2,depth:6.4,height:6.2,floor:{w:7.2,d:6.4,corner:1.3},entry:{x:0,z:-11.35},doorWidth:1.7,doorHeight:3.5,labelY:6.8,refs:["09-02","09-03","11-04"],intent:"圆润白色底座与蓝灰开缝穹顶；望远镜、接缝与门洞有真实的尺度关系。"}}),cm=Object.freeze([{key:"about",x:-6.35,z:-.2,w:2.5,d:2.6},{key:"work",x:5.25,z:-.65,w:2.5,d:3.1},{key:"garden",x:5.7,z:6.3,w:2.6,d:4.5},{key:"lighthouse",x:20,z:.3,w:2.3,d:2.8},{key:"grove",x:-18.65,z:3.7,w:2.2,d:2.5},{key:"observatory",x:0,z:-11.8,w:2.4,d:3}]);function Mw({x:i,z:e}){return cm.find(t=>Math.abs(i-t.x)<=t.w/2&&Math.abs(e-t.z)<=t.d/2)?.key??null}var Ew=Object.freeze([[12.5,2.65],[17.3,-2.17]].map(Object.freeze)),h1=Object.freeze([-2.45,9.15]),bw=Object.freeze([...[[-11,3],[-8,-7.7],[1,-8.8]].map(Object.freeze),h1]),lm=Object.freeze([{key:"about",points:[[-6.35,-1.2],[-6.35,.4],[-8.4,1],[-10.7,.65]],width:1.9},{key:"work",points:[[5.25,-1.75],[5.25,-.55],[7.5,-.15],[10.8,.4]],width:2},{key:"garden",points:[[5.7,6.8],[5.7,7.5],[4.8,7]],width:2},{key:"lighthouse",points:[[20,-.98],[20,.18],[20.24,1.4],[21.28,2.65]],width:2.1},{key:"grove",points:[[-18.65,2.8],[-18.65,4.5],[-16.8,3.6],[-16,0]],width:1.9}]);function Vu(i,e,t=0){return cm.every(n=>Math.abs(i-n.x)>n.w/2+t||Math.abs(e-n.z)>n.d/2+t)}function Sw(i){let e=ii[i],t=n=>({...n,x:e.x+n.x,z:e.z+n.z});return i==="about"?[{x:e.x,z:e.z,w:4.4,d:3.8}]:i==="work"?[{x:0,z:-2.05,w:6.2,d:.2},{x:-3,z:0,w:.2,d:4.2},{x:3,z:0,w:.2,d:4.2},{x:-2.18,z:2.05,w:1.85,d:.12},{x:2.18,z:2.05,w:1.85,d:.12}].map(t):i==="garden"?[{x:-2.25,z:0,w:.7,d:2.6},{x:2.25,z:0,w:.7,d:2.6},...[-1.65,1.65].flatMap(n=>[-.95,.95].map(r=>({x:n,z:r,r:.1})))].map(t):i==="observatory"?[{x:0,z:-.3,r:2.05},{x:2.9,z:1.05,r:.58}].map(t):[{x:e.x,z:e.z+(i==="observatory"?-.3:0),r:i==="observatory"?2.05:1.42}]}var vs=Object.freeze([{x:-3.8,z:7.2},{x:-7.4,z:6.5},{x:-9.9,z:4.4}].map(Object.freeze)),al=Object.freeze([{x:-8.6,z:10.7},{x:-6.4,z:10.7},{x:-4.2,z:10.7}].map(Object.freeze)),hm=(i,e,t=0)=>((i+6.4)/(4.1+t))**2+((e-10.7)/(1.8+t))**2<=1,cl=(i,e,t)=>Number.isFinite(i?.x)&&Number.isFinite(i?.z)&&Math.hypot(i.x-e.x,i.z-e.z)<t;function Tw(){let i="loading",e=null,t=null,n=!1,r=new Set;function s(d){i=d.status,n=!!d.busy,e=d.data??null,e?.day!==t&&(r.clear(),t=e?.day??null),["ready","offline"].includes(i)||r.clear()}let o=()=>!!e?.lanterns?.some(d=>d.mine);function a(){return i!=="ready"?i:o()?"contributed":e.lanterns.length===3?"complete":r.size<3?"collect":"deliver"}function c(){return a()==="collect"?vs.find((d,m)=>!r.has(m)):a()==="deliver"?al.find((d,m)=>!e.lanterns.some(x=>x.slot===m)):null}function l(d){if(i!=="ready"||n)return null;if(a()==="collect"){let m=vs.findIndex((x,g)=>!r.has(g)&&cl(d,x,1.45));return m<0?null:{id:"hall:scrap:"+m,label:"收起一片海风碎光"}}if(a()==="deliver"){let m=al.findIndex((x,g)=>!e.lanterns.some(p=>p.slot===g)&&cl(d,x,2.05));return m<0?null:{id:"hall:lamp:"+m,label:"把碎光放进海风灯 "+(m+1)}}return null}function h(d,m){return a()!=="collect"||n||!Number.isInteger(d)||!vs[d]||r.has(d)||!cl(m,vs[d],1.45)?!1:(r.add(d),!0)}function u(d,m){return a()==="deliver"&&!n&&Number.isInteger(d)&&!!al[d]&&!e.lanterns.some(x=>x.slot===d)&&cl(m,al[d],2.05)}function f(){return{phase:a(),collected:[...r],count:r.size,day:t,target:c(),busy:n,lanterns:e?.lanterns??[]}}return{sync:s,context:l,collect:h,canLight:u,snapshot:f}}function Ms(i,{include:e=()=>!0}={}){let t=new Map;for(let r of i.children){let s=r.geometry,o=r.material;if(!r.isMesh||r.isInstancedMesh||r.isSkinnedMesh||r.children.length||r.name||!r.visible||!o||Array.isArray(o)||o.transparent||r.customDepthMaterial||r.customDistanceMaterial||!e(r)||Object.keys(r.userData).some(h=>h!=="labelOccluder")||Object.keys(s.morphAttributes).length||s.drawRange.start!==0||s.drawRange.count!==1/0||!r.matrixAutoUpdate||["onBeforeRender","onAfterRender","onBeforeShadow","onAfterShadow"].some(h=>r[h]!==Ct.prototype[h])||r.scale.x<=0||r.scale.x!==r.scale.y||r.scale.x!==r.scale.z)continue;let a=Object.keys(s.attributes).sort();if(!a.includes("position")||a.some(h=>{let u=s.attributes[h];return u.isInterleavedBufferAttribute||!(u.array instanceof Float32Array)||u.count!==s.attributes.position.count}))continue;let c=a.map(h=>{let u=s.attributes[h];return`${h}:${u.itemSize}:${u.normalized}:${u.gpuType}`}).join("|"),l=[o.uuid,r.castShadow,r.receiveShadow,r.layers.mask,r.renderOrder,r.frustumCulled,!!r.userData.labelOccluder,c].join(";");t.has(l)||t.set(l,[]),t.get(l).push(r)}let n=[];for(let r of t.values()){if(r.length<2)continue;let s=new Ke,o=r[0],a=Object.keys(o.geometry.attributes),c=[],l=[],h=[],u=0,f=0;for(let p of r){p.matrixAutoUpdate&&p.updateMatrix();let E=p.geometry;o.userData.labelOccluder&&(E.boundingBox||E.computeBoundingBox(),l.push({box:E.boundingBox.clone(),matrix:p.matrix.clone()}));let _=E.clone().applyMatrix4(p.matrix);c.push(_),u+=_.attributes.position.count,f+=_.index?.count??_.attributes.position.count}for(let p of a){let E=o.geometry.attributes[p],_=new Float32Array(u*E.itemSize),v=0;for(let M of c)_.set(M.attributes[p].array,v),v+=M.attributes[p].array.length;let T=new pt(_,E.itemSize,E.normalized);T.gpuType=E.gpuType,s.setAttribute(p,T)}let d=u>65535?new Uint32Array(f):new Uint16Array(f),m=0,x=0;for(let p of c){let E=p.attributes.position,_=p.index?.count??E.count;i.userData.architecture&&h.push({box:new Zt().setFromBufferAttribute(E),start:m,count:_});for(let v=0;v<_;v++)d[m++]=(p.index?p.index.getX(v):v)+x;x+=E.count,p.dispose()}s.setIndex(new pt(d,1)),s.computeBoundingBox(),s.computeBoundingSphere();let g=new ft(s,o.material);g.name=`${i.name}-static-${n.length}`,g.castShadow=o.castShadow,g.receiveShadow=o.receiveShadow,g.layers.mask=o.layers.mask,g.renderOrder=o.renderOrder,g.frustumCulled=o.frustumCulled,g.userData.labelOccluder=!!o.userData.labelOccluder,l.length&&(g.userData.labelOcclusionParts=l),h.length&&(g.userData.cameraRaycastRanges=h),r.forEach(p=>i.remove(p)),i.add(g),n.push(g)}return n}function u1(i,e,t=.55,n=!1){let r=new Qt(i.map(f=>new L(...f))),s=32,o=14,a=r.computeFrenetFrames(s,!1),c=[],l=[],h=[];for(let f=0;f<=s;f++){let d=f/s,m=r.getPoint(d),x=d*(e.length-1),g=Math.min(e.length-2,Math.floor(x)),p=x-g,E=Je.lerp(e[g],e[g+1],p*p*(3-2*p)),_=r.getTangent(d),v=new L(_.y,-_.x,0).normalize();for(let T=0;T<=o;T++){let M=T/o*Math.PI*2,w=n?m.clone().addScaledVector(v,Math.cos(M)*E).addScaledVector(new L(0,0,-1),Math.sin(M)*E*t):m.clone().addScaledVector(a.normals[f],Math.cos(M)*E).addScaledVector(a.binormals[f],Math.sin(M)*E*t);if(c.push(w.x,w.y,w.z),h.push(T/o,d),f<s&&T<o){let S=f*(o+1)+T;l.push(S,S+1,S+o+1,S+1,S+o+2,S+o+1)}}}let u=new Ke;return u.setAttribute("position",new me(c,3)),u.setAttribute("uv",new me(h,2)),u.setIndex(l),u.computeVertexNormals(),u}function d1(i,e,t,n){for(let r=0;r<e.length;r+=3){let s=e[r],o=e[r+1],a=e[r+2],c=s*3,l=o*3,h=a*3,u=t[Math.floor(s/n)],f=t[Math.floor(o/n)],d=t[Math.floor(a/n)],m=i[l]-i[c],x=i[l+1]-i[c+1],g=i[l+2]-i[c+2],p=i[h]-i[c],E=i[h+1]-i[c+1],_=i[h+2]-i[c+2],v=x*_-g*E,T=g*p-m*_,M=m*E-x*p,w=(i[c]+i[l]+i[h]-u.x-f.x-d.x)/3,S=(i[c+1]+i[l+1]+i[h+1]-u.y-f.y-d.y)/3,b=(i[c+2]+i[l+2]+i[h+2]-u.z-f.z-d.z)/3,y=Math.sqrt((v*v+T*T+M*M)*(w*w+S*S+b*b));if(y>1e-18&&v*w+T*S+M*b<-1e-6*y)return!0}return!1}function um(i,e,t=.55,n=!1){if(!n)return u1(i,e,t,!1);let r=new Qt(i.map(_=>new L(..._))),s=32,o=14,a=[],c=[],l=[],h=[],u=[],f=[],d=[],m=r.computeFrenetFrames(s,!1),x=new L(0,0,-1);function g(_){let v=.001953125,T=r.getPoint(Math.max(0,_-v)),M=r.getPoint(Math.min(1,_+v)),w=r.getTangent(Math.max(0,_-v)),S=r.getTangent(Math.min(1,_+v));if(w.z=S.z=0,w.lengthSq()<1e-12||S.lengthSq()<1e-12)return 1/0;w.normalize(),S.normalize();let b=Math.acos(Je.clamp(w.dot(S),-1,1)),y=Math.hypot(T.x-M.x,T.y-M.y);return b>1e-6?y/(2*Math.sin(b/2)):1/0}for(let _=0;_<=s;_++){let v=_/s,T=r.getPoint(v),M=v*(e.length-1),w=Math.min(e.length-2,Math.floor(M)),S=M-w,b=Je.lerp(e[w],e[w+1],S*S*(3-2*S)),y=r.getTangent(v),A=new L(y.y,-y.x,0),P=x.clone();A.lengthSq()>1e-12?A.normalize():(A.copy(m.normals[_]),P.copy(m.binormals[_])),h.push(T),f.push(A),d.push(P),u.push(b);for(let D=0;D<=o;D++)if(c.push(D/o,v),_<s&&D<o){let N=_*(o+1)+D;l.push(N,N+1,N+o+1,N+1,N+o+2,N+o+1)}}function p(){for(let _=0;_<=s;_++)for(let v=0;v<=o;v++){let T=v/o*Math.PI*2,M=h[_].clone().addScaledVector(f[_],Math.cos(T)*u[_]).addScaledVector(d[_],Math.sin(T)*u[_]*t),w=(_*(o+1)+v)*3;a[w]=M.x,a[w+1]=M.y,a[w+2]=M.z}}if(p(),d1(a,l,h,o+1)){for(let _=0;_<=s;_++){let v=1/0;for(let T of[-.5,0,.5])v=Math.min(v,g(Je.clamp((_+T)/s,0,1)));u[_]=Math.max(5e-4,Math.min(u[_],v*.85))}for(let _=1;_<=s;_++)u[_]=Math.min(u[_],u[_-1]+h[_].distanceTo(h[_-1])*.7);for(let _=s-1;_>=0;_--)u[_]=Math.min(u[_],u[_+1]+h[_].distanceTo(h[_+1])*.7);p()}for(let[_,v]of[[0,!1],[s,!0]]){let T=a.length/3;a.push(...h[_]),c.push(.5,_/s);for(let M=0;M<o;M++){let w=_*(o+1)+M;l.push(T,...v?[w,w+1]:[w+1,w])}}let E=new Ke;return E.setAttribute("position",new me(a,3)),E.setAttribute("uv",new me(c,2)),E.setIndex(l),E.computeVertexNormals(),ll(E),E}function ll(i){let e=i.attributes.position,t=i.attributes.uv,n=i.attributes.normal;if(!e||!t||!n)return i;let r=new Map,s=new L,o=new L;for(let a=0;a<e.count;a++){let c=t.getX(a);if(Math.abs(c)>1e-7&&Math.abs(c-1)>1e-7)continue;let l=[e.getX(a),e.getY(a),e.getZ(a),t.getY(a)].map(u=>Math.round(u*1e6)).join(","),h=r.get(l);h||r.set(l,h={zero:[],one:[]}),h[c<.5?"zero":"one"].push(a)}for(let{zero:a,one:c}of r.values())if(a.length&&c.length){s.set(0,0,0);for(let l of[...a,...c])s.add(o.fromBufferAttribute(n,l));if(s.lengthSq()>1e-12){s.normalize();for(let l of[...a,...c])n.setXYZ(l,s.x,s.y,s.z)}}return n.needsUpdate=!0,i}var Tr=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},hl=.07;function Gu(i,e,t,n,r){let s=1-Tr(.73,1.44,e);return{x:i+n*s,y:e+s*(n*i+r*t)*.24,z:t+r*s}}function dm(i,e,t){let n=1-Tr(.78,1.25,e),r=Tr(-.05,.25,t),s=Tr(.26,.48,t)*(1-Tr(.78,.98,e));return{x:i*(1-.1*n),y:e+.23*n-.064*s,z:t+.2*n*r-t*.55*n*(1-r)-.028*s}}function Wu(i,e,t){let n=Tr(.35,1.05,-e),r=2*Tr(-.18,.18,i)-1;return{x:i+r*.075*n,y:e,z:t+Math.max(0,-.23-t)*n}}function ul(i,e,t,{heightOffset:n=0,normalFix:r,additional:s=[],boundsPadding:o=0}={}){i.updateWorldMatrix(!0,!0);let a=i.matrixWorld.clone().invert(),c=new L,l=[],h=[t,...s];return i.traverse(u=>{if(!u.isMesh||u.isSkinnedMesh||u.isInstancedMesh||!e(u))return;let f=u.geometry,d=f.attributes.position,m=new Ze().multiplyMatrices(a,u.matrixWorld),x=m.clone().invert(),g=f.clone(),p=[],E=[];r?.(f);for(let _ of h){let v=new Float32Array(d.array.length);for(let T=0;T<d.count;T++){c.fromBufferAttribute(d,T).applyMatrix4(m);let M=_(c.x,c.y+n,c.z);c.set(M.x,M.y-n,M.z).applyMatrix4(x),c.toArray(v,T*3)}g.setAttribute("position",new me(v,3)),g.deleteAttribute("normal"),g.computeVertexNormals(),r?.(g,f),p.push(g.attributes.position),E.push(g.attributes.normal)}f.morphAttributes.position=p,f.morphAttributes.normal=E,f.morphTargetsRelative=!1,u.updateMorphTargets(),f.computeBoundingBox(),f.computeBoundingSphere(),f.boundingBox.expandByScalar(o),f.boundingSphere.radius+=o,g.dispose(),l.push(u)}),{set(...u){for(let f of l)for(let d=0;d<h.length;d++)f.morphTargetInfluences[d]=u[d]??0},meshes:l}}var f1=.2,p1=[{pitch:-.116,spread:-.246,elbow:-.467},{pitch:-.295,spread:-.269,elbow:-.219}];function fm(i,e,t,n){let r=i.geometry,s=r.attributes.position,o=[],a=[];for(let l=0;l<s.count;l++){let h=Je.smoothstep(-s.getY(l),.36,.53);o.push(0,1,0,0),a.push(1-h,h,0,0)}r.setAttribute("skinIndex",new lr(o,4)),r.setAttribute("skinWeight",new me(a,4));let c=new ao(r,i.material);return c.name=i.name,c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,i.parent.add(c),i.removeFromParent(),c.bind(new co([e,t,n])),c.normalizeSkinWeights(),c}function pm(i,e,t){let n=new Co(i),r=[0,.25,.5,.75,1];function s(d,m){let x=[];return e.forEach((g,p)=>{let E=p===0?-1:1,_=p1[p],v=p===0?-.04:-.09,T=p===0?-.45:-.53,M=m==="walk"?[0,-.14*E,0,.14*E,0]:m==="turn"?[v,v-.025*E,v,v+.025*E,v]:r.map(()=>m==="sit"?_.pitch:v),w=m==="sit"?_.spread:m==="walk"?.07:p===0?.32:.34,S=m==="walk"?-.55:m==="sit"?_.elbow:T;x.push(new kn(g.uuid+".rotation[x]",r,M)),x.push(new kn(g.uuid+".rotation[z]",r,r.map(()=>E*w))),x.push(new kn(t[p].uuid+".rotation[x]",r,r.map(()=>S)))}),new xr(d,1,x)}let o={idle:s("安静站立","idle"),walk:s("轻步行走","walk"),turn:s("转身过渡","turn"),sit:s("坐下看海","sit")},a={};for(let[d,m]of Object.entries(o))a[d]=n.clipAction(m),a[d].play(),a[d].setEffectiveWeight(d==="idle"?1:0);a.walk.timeScale=0;let c=[...e.flatMap(d=>[["x",d.rotation],["z",d.rotation]]),...t.map(d=>["x",d.rotation])],l=c.map(([d,m])=>m[d]),h=e.map(d=>({pitch:d.rotation.x,correction:0}));function u(d,m,x,g,p,E=!1,_=!1,v=1){c.forEach(([b,y],A)=>{y[b]=l[A]});let T=x*(1-g),M=(E?0:Math.min(.3,Math.abs(p)*.12))*(1-T)*(1-g);a.idle.setEffectiveWeight(Math.max(0,1-T-g-M)),a.walk.setEffectiveWeight(T),a.turn.setEffectiveWeight(M),a.sit.setEffectiveWeight(g);let w=m/(Math.PI*2)+f1+(v<0?.5:0);a.walk.time=w-Math.floor(w),n.update(E?0:d),c.forEach(([b,y],A)=>{l[A]=y[b]});let S=Math.exp(-10*d);e.forEach((b,y)=>{let A=h[y];E?A.correction=0:_?A.correction=A.pitch-b.rotation.x:A.correction*=S,A.pitch=b.rotation.x+A.correction,b.rotation.x=A.pitch})}u(0,0,0,0,0);function f(){h.forEach(d=>{d.correction=0}),u(0,0,0,0,0)}return{clips:Object.values(o),update:u,reset:f}}var Ar=Object.freeze({greeting:3.2,collected:2.2}),Xu=(i,e=0,t=1)=>Math.max(e,Math.min(t,i)),Hi=i=>(i=Xu(i),i*i*(3-2*i)),m1=i=>Number.isFinite(i)?Math.atan2(Math.sin(i),Math.cos(i)):0;function mm(i){let e=i?.pitch;return{yaw:m1(typeof i=="number"?i:i?.yaw),pitch:Number.isFinite(e)?Xu(e,-Math.PI/2,Math.PI/2):0}}function Yu(i,e){return i>=0&&i<e?Hi(i/.24)*Hi((e-i)/.36):0}function gm(i,e){let t=e*Hi((i-.15)/.54)*Hi((Ar.greeting-.08-i)/.78),n=t*Hi((i-.28)/.33)*Hi((2.78-i)/.35),r=i-.68,s=.28*t*Hi(r/.12)*Hi((2.11-i)/.24)*Math.sin(r*Math.PI*2/.62);return{arm:t,fingers:n,wrist:s}}function xm(){let i=null,e=null,t=0,n=0,r=()=>({phase:e?"playing":i?"pending":"idle",kind:e?.kind??i?.kind??null,age:e?.age??0,duration:Ar[e?.kind]??0,amount:n,yaw:e?.yaw??i?.yaw??0,pitch:e?.pitch??i?.pitch??0});function s(){i=e=null,t=n=0}function o(c,l=0){if(!Object.hasOwn(Ar,c))return!1;if(c==="collected"){if(e?.kind==="collected"||i?.kind==="collected")return!1}else if(e||t>0||i)return!1;let h=c==="greeting"&&typeof l=="function"?l:null;return i={kind:c,...mm(l),target:h},!0}function a(c,{moving:l=!1,settled:h=!1,seated:u=0,transitioning:f=!1,paused:d=!1,reduced:m=!1}={}){if(m)return s(),r();if(d)return r();c=Xu(Number.isFinite(c)?c:0,0,.1),t=Math.max(0,t-c);let x=!l&&!f&&(h||u>.98);return!e&&i&&x&&(e={...i,age:0,fade:1},i=null),e?(e.target&&Object.assign(e,mm(e.target())),e.age+=c,e.fade+=(Number(x)-e.fade)*(1-Math.exp(-c*14)),n=Yu(e.age,Ar[e.kind])*e.fade,(e.age>=Ar[e.kind]||!x&&e.fade<.01)&&(e=null,n=0,t=.6)):n=0,r()}return{request:o,step:a,snapshot:r,reset:s}}var qu=i=>Math.max(0,Math.min(1,i)),Es=i=>(i=qu(i),i*i*(3-2*i)),Ho=(i,e,t)=>i+(e-i)*t,dl=(i,e,t)=>{let n=(i-e)/t;return Es(n/.3)*(1-Es((n-.42)/.58))},fl=(i,e,t,n=.16)=>Es((i-e)/n)*Es((t-i)/n),pl=[[0,0,0],[1.64,-.02,-.006],[4.27,.017,.004],[7.38,.004,.018],[9.61,-.015,.006],[11.48,0,0]];function g1(i,e,t){let n=pl.length-1;for(;e<pl[n][0];)n--;let[r,s,o]=pl[n],a=pl[Math.max(0,n-1)],c=Es((e-r)/.14),l=1-t;i.gazeX=Ho(a[1],s,c)*l,i.gazeY=Ho(a[2],o,c)*l+.032*t}function ml(i,e=null,t=!1,{kind:n="greeting",strength:r,moving:s=0}={}){i=Number.isFinite(i)?i:0,s=qu(Number.isFinite(s)?s:0);let o={name:"smile",eyes:[1,1],happy:.16,mouthOpen:.16,mouthWidth:1,brow:.08,blush:.24,gazeX:0,gazeY:0,tilt:0};if(t)return o;let a=(i%12+12)%12,c=fl(a,8,9.3,.35)*(1-s),l=Math.max(dl(a,2.75,.23),dl(a,6.3,.21),dl(a,6.62,.19),dl(a,10.45,.24));g1(o,a,s),o.happy+=c*.18,o.eyes=[1-c*.06,1-c*.06],o.mouthOpen+=Math.sin(i*1.2)*.035*(1-s*.8)+c*.06,o.mouthWidth+=Math.sin(i*.7)*.015,o.brow+=c*.08,o.blush+=c*.025,o.tilt=c*.012;let h=Ar[n],u=Number.isFinite(e)&&e>=0&&h&&e<h,f=u?qu(Number.isFinite(r)?r:Yu(e,h)):0;if(f>0){let d=e,m=n==="greeting"?fl(d,0,.48,.14):0,x=fl(d,.26,n==="greeting"?1.65:1.45,.25),g=n==="greeting"?fl(d,1.65,2.35,.22):0,p={happy:.25+x*.58+g*.12,mouthOpen:.23+x*.4+g*.06-m*.06,mouthWidth:1+x*.06-m*.12,brow:.08+m*.3+x*.12,blush:.24+x*.08+g*.04,gazeX:0,gazeY:0,tilt:n==="greeting"?-.025*g+.015*m:.015*x};for(let E of Object.keys(p))o[E]=Ho(o[E],p[E],f);o.eyes=[Ho(o.eyes[0],1+m*.04-x*.16,f),Ho(o.eyes[1],(1+m*.04-x*.16)*(1-g*.9),f)],l*=1-f*Es(g/.4),f>.25&&(o.name=x>.4?"delighted":g>.4?"wink":m>.2?"curious":"smile")}return o.eyes=o.eyes.map(d=>Math.max(0,Math.min(1.05,d*(1-l)))),l>.7&&(o.name="blink"),o}var x1=[0,-.112],_1=[[-.055,-.112,-.073,-.045,-.073,.035],[-.086,.11,-.098,.2,-.065,.25],[-.03,.285,.055,.279,.079,.235],[.1,.18,.079,.09,.07,.01],[.067,-.07,.05,-.112,0,-.112]];function xl(){let i=new Lt;i.moveTo(...x1);for(let t of _1)i.bezierCurveTo(...t);let e=new Bn(i,{depth:.022,bevelEnabled:!0,bevelSize:.006,bevelThickness:.006,bevelSegments:3,curveSegments:24});return e.translate(0,0,-.011),e.rotateX(Math.PI/2),e}var gl;function _m(){if(gl)return gl;let i=xl(),e=i.attributes.position,t=new Map;for(let n=0;n<e.count;n++){let r=e.getY(n),s=Math.abs(r+.017)<1e-6;if(!s&&Math.abs(r+.011)>1e-6)continue;let o=e.getX(n),a=e.getZ(n);t.set(`${o},${r},${a}`,[o,s?.003:.009,a])}return i.dispose(),gl=[...t.values(),...[-.1,-.06,0,.05,.1,.15,.2,.245,.275].map(n=>[0,.003,n])],gl}function Rr(i,e=40,t=40){let n=new Qt(i.map(l=>new L(l[1],l[0],l[2]))),r=new Qt(i.map(l=>new L(l[3]||0,0,l[4]||0))),s=[],o=[],a=[];for(let l=0;l<=t;l++){let h=l/t,u=n.getPoint(h),f=r.getPoint(h);for(let d=0;d<=e;d++){let m=d/e*Math.PI*2;if(s.push(f.x+Math.sin(m)*Math.max(.001,u.x),u.y,f.z+Math.cos(m)*Math.max(.001,u.z)),o.push(d/e,h),l<t&&d<e){let x=l*(e+1)+d;a.push(x,x+e+1,x+1,x+1,x+e+1,x+e+2)}}}let c=new Ke;return c.setAttribute("position",new me(s,3)),c.setAttribute("uv",new me(o,2)),c.setIndex(a),c.computeVertexNormals(),c}var ym=new Qt([[-.105,.018,.065],[-.075,.052,.115],[0,.067,.145],[.065,.08,.13],[.14,.086,.093],[.225,.071,.064],[.265,.008,.018]].map(i=>new L(...i))),_l=.038,yl=.104,y1=.05,vm=.008,v1=-.105,M1=.265,Mm=.087,E1=.032,b1=_l-yl,S1=_l+yl;function ko(i){let e=0,t=1;for(let a=0;a<22;a++){let c=(e+t)/2;ym.getPoint(c).x<i?e=c:t=c}let n=ym.getPoint((e+t)/2),r=Math.max(.006,n.y),s=(i-_l)/yl,o=Math.abs(s)>=1-1e-8?0:y1*Math.sqrt(1-s*s);return{z:i,width:r,arch:Math.max(.012,n.z),edge:Math.acos(Math.min(.77,o/r))}}function vl({z:i,width:e,arch:t},n,r=0){let s=Math.sin(n);return[Math.cos(n)*e,-.14+s*(s>0?t:.012)+r,i]}function Em(i,e,t){let n=new Ke;return n.setAttribute("position",new me(i,3)),n.setAttribute("uv",new me(e,2)),n.setIndex(t),n.computeVertexNormals(),n}var ki=Array.from({length:31},(i,e)=>ko(_l-yl*Math.cos(e/30*Math.PI))),bm=Array.from({length:11},(i,e)=>ko(Je.lerp(v1,b1,e/11))),w1=Array.from({length:19},(i,e)=>ko(Je.lerp(S1,M1,(e+1)/19))),bs=[...bm,...ki,...w1];function Sm(){let t=[],n=[],r=[];bs.forEach((l,h)=>{let u=Math.PI-l.edge,f=Math.PI+2*l.edge;for(let d=0;d<=40;d++){let m=d/40;if(t.push(...vl(l,u+m*f)),n.push(m,h/(bs.length-1)),h<bs.length-1&&d<40){let x=h*41+d;r.push(x,x+1,x+41,x+1,x+41+1,x+41)}}});for(let[l,h]of[[0,!0],[bs.length-1,!1]]){let u=t.length/3;t.push(0,-.14,bs[l].z),n.push(.5,+!h);for(let f=0;f<40;f++){let d=l*41+f;h?r.push(u,d+1,d):r.push(u,d,d+1)}}for(let l of[0,40]){let h=t.length/3;for(let u=0;u<ki.length;u++){let f=(bm.length+u)*41+l,[d,m,x]=t.slice(f*3,f*3+3);if(t.push(d,m-vm,x),n.push(l/40,u/(ki.length-1)),u===ki.length-1)continue;let g=f+41,p=h+u;l===0?r.push(f,g,p,g,p+1,p):r.push(f,p,g,g,p,p+1)}}let s=Em(t,n,r),o=s.attributes.normal,a=new L,c=new L;for(let[l,{edge:h}]of bs.entries()){if(h!==Math.PI/2)continue;let u=l*41,f=u+40;a.fromBufferAttribute(o,u).add(c.fromBufferAttribute(o,f)).normalize(),o.setXYZ(u,a.x,a.y,a.z),o.setXYZ(f,a.x,a.y,a.z)}return s}function wm(){let t=[],n=[],r=[];return ki.forEach((s,o)=>{for(let a=0;a<=16;a++){let c=a/16,l=s.edge+(Math.PI-2*s.edge)*c;if(t.push(...vl(s,l,-vm)),n.push(c,o/(ki.length-1)),o===ki.length-1||a===16)continue;let h=o*17+a;o>0&&r.push(h,h+1,h+17),o<ki.length-2&&r.push(h+1,h+17+1,h+17)}}),Em(t,n,r)}function Tm(){let i=new jt(1,1,1,24,1,5),e=i.attributes.position,t=Array.from({length:6},(n,r)=>ko(Mm+E1*(r/5-.5)));for(let n=0;n<e.count;n++){let r=e.getX(n)+.5,s=t[Math.round((e.getZ(n)+.5)*5)],o=Math.PI-.4-r*(Math.PI-.8),a=.003+.008*Math.sin(Math.PI*r)+e.getY(n)*.006;e.setXYZ(n,...vl(s,o,a))}return i.computeVertexNormals(),i}function Am(i){let e=i>0?.61:Math.PI-.61,[t,n,r]=vl(ko(Mm),e,.01);return[t+i*.005,n,r]}var Ml=(i,e,t)=>Math.max(e,Math.min(t,i)),T1=(i,e,t,n)=>i+(e-i)*(1-Math.exp(-t*n));function Rm({reducedMotion:i=!1,getReducedMotion:e=()=>i}={}){let t=0,n=0,r=0,s=0;return{reset(){t=n=r=s=0},step(o,a,c={}){let l=e();o=Ml(o,0,.1);let h=a>5e-4,u=o>0?a/o:0,f=c.speed<0?-1:1;s=T1(s,h?Ml(.8+u*.47,.8,1.65):0,10,o),t+=h?Math.min(a*5.75,s*Math.PI*2*o)*f:0;let d=Ml((u-.18)/.6,0,1),m=h?d*d*(3-2*d):0,x=m>n?10:8,g=n-m,p=r+x*g,E=Math.exp(-x*o);return n=m+(g+p*o)*E,r=(r-x*p*o)*E,(n<0||n>1)&&(n=Ml(n,0,1),r=0),{phase:t,blend:n,sway:0,hipYaw:0,hipRoll:0,shoulderYaw:0,shoulderRoll:0,bob:l?0:Math.sin(t*2)*.002*n,bank:0,lean:0}}}}var Zu=Math.tan(Math.PI/6),A1=.055;function El(i,e,t,n,r=0,s){let o=Math.sin(t),a=Math.cos(t),c=(S,b)=>n(i+a*S+o*b,e-o*S+a*b),l=s?s.x*o+s.z*a:(c(0,.24)-c(0,-.09))/.33,h=s?s.x*a-s.z*o:(c(.065,.07)-c(-.065,.07))/.13,u=Math.hypot(l,h);if(u>Zu&&(l*=Zu/u,h*=Zu/u),!s&&r>0){let S=Math.min(1,r/A1),b=1-S*S*(3-2*S);l*=b,h*=b}let f=a*h+o*l,d=-o*h+a*l,m=Math.hypot(f,1,d),x={x:-f/m,y:1/m,z:-d/m},g=Math.hypot(1,l),p={x:o/g,y:l/g,z:a/g},E=x.y*p.z-x.z*p.y,_=x.z*p.x-x.x*p.z,v=x.x*p.y-x.y*p.x,T=Math.hypot(E,_,v),M={x:E/T,y:_/T,z:v/T},w=n(i,e);for(let[S,b,y]of _m()){let A=M.x*S+p.x*y+x.x*b,P=M.z*S+p.z*y+x.z*b,D=M.y*S+p.y*y+x.y*(b-.003);w=Math.max(w,n(i+A,e+P)-D)}return{normal:x,right:M,forward:p,ground:w,x:i+x.x*.18,y:w+x.y*.18,z:e+x.z*.18}}var Ss=.58,Tn=1.05,$u=Tn*Ss/2,R1=.68,C1=.8,P1=.62,I1=.34,Ju=.018,wi=(i,e,t)=>Math.max(e,Math.min(t,i)),bl=i=>(i=wi(i,0,1),i*i*(3-2*i)),Si=(i,e,t)=>i+(e-i)*t,Vo=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ku=(i,e,t)=>i+Vo(e-i)*t,Cm=({normal:i})=>({x:-i.x/i.y,z:-i.z/i.y}),Pm=(i,e,t)=>({x:Si(i.x,e.x,t),z:Si(i.z,e.z,t)});function Im({groundHeight:i=()=>.28}={}){let e=null,t=null,n=null,r=Tn*.29,s=!1,o=null,a=1,c=[{side:-.19},{side:.19}],l=(d,m,x)=>({x:x.x+Math.cos(x.heading)*d+Math.sin(x.heading)*m,z:x.z-Math.sin(x.heading)*d+Math.cos(x.heading)*m}),h=d=>Cm(d.surface??El(d.point.x,d.point.z,d.yaw,i,d.height));function u(d){t=n,n=null,r=Tn*.29,s=!1,o=null,c.forEach(m=>{m.point=m.anchor=l(m.side,0,d),m.height=m.walkStartHeight=0,m.yaw=m.fromYaw=d.heading,m.stance=!0,m.from={...m.point},m.start=0,m.surface=m.goalSurface=null,m.goalTarget=null}),e={...d}}function f(d,m){let x=null,g=0;for(let p of c){let E=l(p.side,0,d),_=Math.hypot(p.point.x-E.x,p.point.z-E.z),v=Math.abs(Vo(d.heading-p.yaw));if(p.stance&&_<.055&&v<=.04)continue;let T=_+.22*v+(p.stance?0:1)+Math.sign(m)*p.side*.01;if(T<=g)continue;g=T;let M=wi(Ju+.07*(_+.22*v),Ju,.04),w=!p.stance&&p.height>=Ju;x={foot:p,from:{...p.point},yaw:p.yaw,lift:p.height,elapsed:0,duration:.22-.065*bl((Math.abs(m)-.35)/1.75),clearance:w?Math.min(M,p.height/Math.PI):M}}return x&&(x.fromGrade=h(x.foot)),x}return{reset({worldHip:d}={}){e=null,n=Number.isFinite(d)?d:null},step(d,m,x={}){let g=Number.isFinite(x.heading)?x.heading:e?.heading||0,p=x.speed<0?-1:1,E={heading:g,x:Number.isFinite(x.x)?x.x:(e?.x||0)+Math.sin(g)*m*p,z:Number.isFinite(x.z)?x.z:(e?.z||0)+Math.cos(g)*m*p};(!e||Math.hypot(E.x-e.x,E.z-e.z)>1.4)&&u(E);let _=d>0?Vo(g-e.heading)/d:0,v=m>35e-5&&d>0,T=d>0?m/d:0,M=E.x-e.x,w=E.z-e.z,S=Math.abs(Math.cos(g)*M-Math.sin(g)*w),b=m>0&&S>m*.45&&T<(s?R1:C1),y=o?.target&&o.duration-o.elapsed<=.05,A=p!==a&&(o?.interruptedStride||y),P=v&&!b&&!A&&T>(s?I1:P1),D=!P&&c.some(k=>Math.abs(Vo(g-k.yaw))>.04),N=P&&(!s||p!==a),B=null;if(P){if(N){let k=c.findIndex(Me=>!Me.stance),ke=Math.sin(g)*p,Ue=Math.cos(g)*p,Q=Me=>(Me.point.x-E.x)*ke+(Me.point.z-E.z)*Ue,te=0;k>=0?te=1-k:Q(c[1])>Q(c[0])&&(te=1);let Re=k<0?0:Math.min(.4,c[k].height*1.8/Tn),Be=wi(($u-Q(c[te]))/Tn,k<0?0:Ss-.5+.001,k<0?Ss-.01:.5-Math.max(.001,Re));k<0&&Be>.4&&Be<.5&&(Be=.5),r=Tn*((Be-te*.5+1)%1),c.forEach((Me,Te)=>{let ht=(r/Tn+Te*.5)%1;Me.walkStartHeight=Me.height,Me.stance=ht<Ss,Me.anchor={...Me.point},Me.from={...Me.point},Me.fromYaw=Me.yaw,Me.start=ht,Me.fromGrade=h(Me),Me.filteredLandingGrade=null})}r+=m,o=null,c.forEach((k,ke)=>{let Ue=(r/Tn+ke*.5)%1,Q=Ue<Ss;if(Q){if(!k.stance){let te=wi(1-Ue*Tn/m,0,1),Re={x:Si(e.x,E.x,te),z:Si(e.z,E.z,te),heading:Ku(e.heading,g,te)};k.anchor=l(k.side,$u*p,Re),k.yaw=Re.heading}k.point={...k.anchor},k.height=0,k.goalTarget=null}else{k.stance&&(k.from={...k.anchor},k.fromYaw=k.yaw,k.start=Ue,k.walkStartHeight=0,k.fromGrade=h(k),k.filteredLandingGrade=null);let te=wi((Ue-k.start)/Math.max(.01,1-k.start),0,1),Re=l(k.side,((1-Ue)*Tn+$u)*p,E),Be=bl(te);k.progress=te,k.goalTarget=Re,k.goalHeading=g,k.remaining=(1-Ue)*Tn*p,k.point={x:Si(k.from.x,Re.x,Be),z:Si(k.from.z,Re.z,Be)},k.height=k.walkStartHeight>0?k.walkStartHeight*(1-Be):Math.sin(te*Math.PI)*.095*Math.min(1,(1-k.start)/(1-Ss)),k.yaw=Ku(k.fromYaw,g,Be)}k.stance=Q})}else if(c.forEach(k=>k.goalTarget=null),(s||!o&&(D||m>0))&&(o=f(E,_),o&&(o.interruptedStride=s&&!o.foot.stance)),o){o.elapsed+=d;let{foot:k,from:ke,yaw:Ue,lift:Q,elapsed:te,duration:Re,clearance:Be}=o,Me=bl(te/Re),Te=o.target??{...l(k.side,0,E),heading:g};Me>=.4&&m>0&&Math.abs(_)<.35&&(o.target=Te),k.goalTarget=Te,k.goalHeading=Te.heading,k.remaining=0,k.point={x:Si(ke.x,Te.x,Me),z:Si(ke.z,Te.z,Me)},k.height=(1-Me)*Q+Math.sin(Me*Math.PI)*Be,k.stance=Me>=1,k.yaw=Ku(Ue,Te.heading,Me),k.stance||(o.progress=Me,B=o),k.stance&&(k.anchor={x:Te.x,z:Te.z},k.height=0,k.yaw=Te.heading,o=f(E,_))}s=P,P&&(a=p),e={...E};let F=i(E.x,E.z),X=c.map(k=>{let ke=B?.foot===k,Ue=null,Q=null;if(!k.stance&&k.goalTarget){let Te=k.goalTarget,ht=k.goalHeading;(!k.goalSurface||Math.abs(Te.x-k.goalX)>1e-6||Math.abs(Te.z-k.goalZ)>1e-6||Math.abs(Vo(ht-k.goalYaw))>1e-6)&&(k.goalSurface=El(Te.x,Te.z,ht,i),k.goalX=Te.x,k.goalZ=Te.z,k.goalYaw=ht),Ue=k.goalSurface;let O=ke?B:k,{fromGrade:fe,progress:ae}=O,se=Cm(Ue),ce=Si(8,30,bl((ae-.72)/.26)),Ce=1-Math.exp(-ce*d);O.filteredLandingGrade=Pm(O.filteredLandingGrade??se,se,Ce),Q=Pm(fe,O.filteredLandingGrade,ae)}(!k.surface||k.surfaceX!==k.point.x||k.surfaceZ!==k.point.z||k.surfaceYaw!==k.yaw||k.surfaceLift!==k.height||k.surfaceGradeX!==Q?.x||k.surfaceGradeZ!==Q?.z)&&(k.surface=El(k.point.x,k.point.z,k.yaw,i,k.height,Q),k.surfaceX=k.point.x,k.surfaceZ=k.point.z,k.surfaceYaw=k.yaw,k.surfaceLift=k.height,k.surfaceGradeX=Q?.x,k.surfaceGradeZ=Q?.z);let te=k.surface,Re=te.x-E.x,Be=te.z-E.z,Me=1/0;if(Ue){let Te=Ue.x-E.x-Math.sin(g)*k.remaining,ht=Ue.z-E.z-Math.cos(g)*k.remaining,O=Math.cos(g)*Te-Math.sin(g)*ht,fe=Math.sin(g)*Te+Math.cos(g)*ht;Me=.06+Math.min(te.y,Ue.y)+Math.sqrt(Math.max(0,.77**2-(O-k.side)**2-fe*fe))}return{x:Math.cos(g)*Re-Math.sin(g)*Be,z:Math.sin(g)*Re+Math.cos(g)*Be,y:.06+te.y-F+k.height,yaw:k.yaw-g,planted:k.stance,lift:k.height,worldX:k.point.x,worldZ:k.point.z,surface:te,landingLimit:Me}}),H=P?.77:.7798,G=X.map((k,ke)=>{let Ue=(k.x-c[ke].side)**2+k.z*k.z;return k.y+Math.sqrt(Math.max(0,H*H-Ue))}),K=X.flatMap((k,ke)=>k.planted?[F+G[ke]]:[]),de=Math.min(F+1.02,...K,...X.map(k=>k.landingLimit)),xe=t===null?de:wi(de,t-d,t+.6*d);return t=Math.min(xe,...K),{feet:X,hipHeight:wi(t-F,.5,1.2),phase:r/Tn*Math.PI*2,direction:a,moving:v,rephased:N,adjusting:!!o}}}}function Lm(i,e,t){let n=i.x-e,r=i.y-t,s=i.z,o=Math.atan2(n,-r),a=-Math.hypot(n,r),c=wi(Math.hypot(a,s),.14,.7799),l=Math.acos(wi((c*c-.45**2-.33**2)/(2*.45*.33),-1,1)),h=Math.atan2(-s,-a)-Math.atan2(.33*Math.sin(l),.45+.33*Math.cos(l));return{roll:o,pitch:h,knee:l}}var en=(i,e,t)=>Math.max(e,Math.min(t,i));function L1(i,e,t,n){let r=i.x-e,s=i.v+t*r,o=Math.exp(-t*n);return i.x=e+(r+s*n)*o,i.v=(i.v-t*s*n)*o,i.x}function Dm(){let i=Object.fromEntries([["headYaw",14],["hairYaw",9],["hairPitch",9],["shoulderYaw",14],["shoulderPitch",14],["shoulderRoll",13],["supportRoll",22],["tailYaw",8],["tailPitch",8],["clothX",12],["clothZ",10]].map(([r,s])=>[r,{x:0,v:0,frequency:s}])),e=null;function t(){e=null;for(let r of Object.values(i))r.x=r.v=0}function n(r,{speed:s=0,turnRate:o=0,phase:a=0,blend:c=0,seated:l=0,supportX:h=0,reduced:u=!1}={}){if(u)return t(),Object.fromEntries(Object.keys(i).map(E=>[E,0]));r=en(Number.isFinite(r)?r:0,0,.1),s=en(Number.isFinite(s)?s:0,-1.2,1.8),o=en(Number.isFinite(o)?o:0,-3,3),e??=s;let f=e+(s-e)*(1-Math.exp(-8*r)),d=r>0?en((f-e)/r,-5,5):0;e=f;let m=1-en(l,0,1),x=Math.sin(a)*en(c,0,1)*m,g={headYaw:en(o*.044,-.1,.1)*m,hairYaw:en(-o*.018,-.046,.046)*m,hairPitch:en(d*.007,-.03,.03)*m,shoulderYaw:en(o*.016,-.04,.04)*m+x*.006,shoulderPitch:en(d*.0015,-.006,.006)*m,shoulderRoll:en(-s*o*.015,-.055,.055)*m,supportRoll:en(-h*.24,-.046,.046)*m,tailYaw:en(-o*.095,-.18,.18)*m,tailPitch:en(d*.013,-.054,.054)*m,clothX:en(x*.038-o*.026,-.06,.06)*m,clothZ:en(-d*.009+Math.cos(a*2)*c*.009,-.045,.045)*m},p={};for(let[E,_]of Object.entries(i))p[E]=L1(_,g[E],_.frequency,r);return p}return{step:n,reset:t}}var Wn=96,Wo=14,Qu=Wo*2*Math.PI/Wn,Cr=1.75,wl=.075,Nm=-.29,Xn=i=>{let e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)},Sl=2*Math.PI;function ju(i){let e=1.26+.55*(1-Math.cos(i))+.1*Math.sin(i)**2,t=Xn((Math.abs(i-Math.PI)-Qu)/.38);return Cr+(e-Cr)*t}function ed(i,e){return 9*(i+.17*Math.sin(2.7*e-.49)+.067*Math.sin(3*i+2.2*e))+.44*Math.sin(5*i-.81+1.25*e)}function ws(i,e){let t=e/ju(i),n=.5-.5*Math.cos(i),r=.5+.5*Math.cos(ed(i,t)),s=.61*r-.39*(1-r)**4,o=1+(.009+.024*n)*Xn((t-.1)/.49)*s;return[Math.sin(i)*Math.sin(e)*.585*o,Math.cos(e)*.585*o,Math.cos(i)*Math.sin(e)*.54*o-.035]}function td(i,e){let t=i*Sl,n=e<0?1-e*.66/Cr:1-e,r=ed(t,n),s=.5+.5*Math.cos(r),o=Math.cos(r*2+.69*Math.sin(t*13+n*2));return 1+(.54-.46*Math.cos(t))*Xn((n-.1)/.44)*(.15*s-.23*(1-s)**3+.022*o)}function nd(i,e,t,n,r){let s=Xn((Nm-e)/.7)*Xn((-t-.24)/.24);return{x:i+n*s,y:e+s*(n*i+r*t)*.22,z:t+r*s}}function Fm(i,e){let{position:t,normal:n}=i.attributes,r=e.attributes.normal;for(let s=0;s<t.count;s++)t.getY(s)>=Nm&&n.setXYZ(s,r.getX(s),r.getY(s),r.getZ(s))}function Go(i,e,t,n){if(n===0){i.setXYZ(e,0,1,0);return}let r=1e-4,[s,o,a]=Um(ws(t-r,n),ws(t+r,n)),[c,l,h]=Um(ws(t,n-r),ws(t,n+r)),u=l*a-h*o,f=h*s-c*a,d=c*o-l*s,m=Math.hypot(u,f,d);i.setXYZ(e,u/m,f/m,d/m)}var Um=(i,e)=>e.map((t,n)=>t-i[n]);function Om(){let e=Wn+1,t=[],n=[],r=[];for(let a=0;a<=32;a++)for(let c=0;c<=Wn;c++){let l=c/Wn,h=a/32,u=l*Sl,f=ju(u)*h;if(t.push(...ws(u,f)),n.push(l,1-h),a===32||c===Wn)continue;let d=a*e+c;r.push(d,d+e,d+1,d+1,d+e,d+e+1)}let s=new Ke;s.setAttribute("position",new me(t,3)),s.setAttribute("uv",new me(n,2)),s.setIndex(r),s.computeVertexNormals();let o=s.attributes.normal;for(let a=0;a<=Wn;a++)Go(o,a,0,0);for(let a=1;a<=32;a++){let c=ju(0)*a/32;Go(o,a*e,0,c),Go(o,a*e+Wn,0,c)}for(let a=Wn/2-Wo;a<=Wn/2+Wo;a++)Go(o,32*e+a,a/Wn*Sl,Cr);return s}var D1=[{depth:.42,widths:[.02,.101,.091,.075,.06,.036,.02,.0015],points:[[.3,.3,.025],[.504,-.21,.055],[.566,-.42,.072],[.527,-.64,.112],[.574,-.83,.168],[.605,-.986,.173],[.66,-1.027,.137],[.713,-.96,.11]]},{depth:.44,widths:[.02,.113,.09,.072,.059,.045,.021,.0015],points:[[.3,.3,-.055],[.533,-.23,-.098],[.61,-.43,-.158],[.56,-.642,-.123],[.612,-.84,-.091],[.65,-1.039,-.053],[.721,-1.1,-.085],[.774,-1.042,-.122]]},{depth:.45,widths:[.02,.111,.095,.078,.065,.044,.021,.0015],points:[[.3,.3,-.135],[.563,-.215,-.25],[.625,-.393,-.284],[.586,-.598,-.308],[.639,-.755,-.292],[.683,-.929,-.249],[.739,-1.003,-.264],[.775,-.959,-.297]]}];function id(i,e){let{depth:t,widths:n,points:r}=D1[e],s=[i*.3,.3,0],o=r.map(([a,c,l],h)=>[i*(a-.3+(h===0?0:.008*Math.sin(h*.7+i))),c-.3+i*.013*Math.max(0,h-3)/4,l]);return{root:s,points:o,widths:n,depth:t}}function Bm(i,e){let t=2*Sl*(i-.21)+.38*Math.sin(e*4.6),n=(.5+.5*Math.cos(t))**4,r=Math.cos(t*3+.27*Math.sin(e*13));return 1+Xn((e-.1)/.34)*(-.045+.19*n+.018*r)}var U1=[{center:-.73,width:.19,shift:.083,phase:.6,depth:.037},{center:-.3,width:.24,shift:.15,phase:1.1,depth:.056},{center:.2,width:.19,shift:.12,phase:2.6,depth:.049},{center:.64,width:.19,shift:.073,phase:2,depth:.04}];function N1(i,e){let t=i*i,n=.45+.1*Math.sin(Math.PI*.82*e),r=.97-.14*t+.091*Math.sin(7*i+.55)+.044*Math.sin(13*i-.8),s=Math.sin(Math.PI*e),o=Math.PI-i*Qu,a=Xn(e/.34),c=ws(o,Cr+.66*e*(1-.72*Xn(e/.32))),l=.014*Math.cos(ed(o,1+e*.66/Cr))*(1-.5*t),h=U1.reduce((f,{center:d,width:m,shift:x,phase:g,depth:p})=>{let E=(i-d-x*Math.sin(e*5+g))/m;return f+p*Math.exp(-(E*E))},0)*Xn(e/.58),u=[i*n+.043*s*Math.sin(4*e+.65*i),-.104-e*r,-.566-.027*s+.147*e*e+.198*t-h-l-.02*Xn((e-.74)/.26)*Math.sin(9*i+.47)];return c.map((f,d)=>f+(u[d]-f)*a)}function zm(){let e=2*Wo,t=e+1,n=31*t,r=[],s=[],o=[];for(let l=0;l<2;l++)for(let h=0;h<=30;h++)for(let u=0;u<=e;u++){let f=u/e,d=h/30,[m,x,g]=N1(f*2-1,d);if(r.push(m,x,g+l*(.006+.03*Xn(d/.15)+.008*Math.sin(Math.PI*d))),s.push(.5-(f*2-1)*Wo/Wn,-d),h===30||u===e)continue;let p=l*n+h*t+u,E=p+1,_=p+t,v=_+1;l===0?o.push(p,E,_,E,v,_):o.push(p,_,E,E,_,v)}let a=[];for(let l=0;l<e;l++)a.push(l);for(let l=0;l<30;l++)a.push(l*t+e);for(let l=e;l>0;l--)a.push(30*t+l);for(let l=30;l>0;l--)a.push(l*t);for(let l=0;l<a.length;l++){let h=a[l],u=a[(l+1)%a.length];o.push(h,h+n,u,u,h+n,u+n)}let c=new Ke;c.setAttribute("position",new me(r,3)),c.setAttribute("uv",new me(s,2)),c.setIndex(o),c.computeVertexNormals();for(let l=0;l<=e;l++){let h=Math.PI-(l/e*2-1)*Qu;Go(c.attributes.normal,l,h,Cr)}return c}var Hm=(i,e=0,t=1)=>Math.max(e,Math.min(t,i));function Ts(i,e){let t=Hm(e),n=.255+.34*t**.88,r=(.004+.02*t)*Math.cos(i*10+.13*Math.sin(t*3))+.005*t*Math.sin(i*17+t*2)+.003*t*t*Math.sin(i*4+t*6);return{x:Math.sin(i)*(n+r),y:1.56-t*(.79-.01*Math.sin(i*5)),z:Math.cos(i)*(n+r)*.84,pleat:r}}function F1(i,e){let t=-Math.PI/2,n=Math.PI/2,r;for(let s=0;s<30;s++){let o=(t+n)/2,a=Hm((1.56-e)/(.79-.01*Math.sin(o*5)));r=Ts(o,a),r.x<i?t=o:n=o}return r.z}function km(i,e){let t=Math.exp(-(((e-1.37)/.11)**2))*.0025*Math.cos(i*46),n=.0015*Math.sin(i*30+(1.4-e)*3);return F1(i,e)+.021+t+n}var Al=Object.freeze({hair:2970234,hairLight:4948382,hairShade:2308956,skin:16312806,dress:2570583,fold:3689832,trim:15725301,accent:4360618,ink:1319737,iris:2792137,white:16775930,metal:12439776,gold:11454171}),Vm=.13,O1=[{pitch:.69,roll:.545},{pitch:.497,roll:-.545}];function rd(i){if(typeof document>"u")return null;let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d");t.fillStyle="#c7c7c7",t.fillRect(0,0,512,512);let n=971,r=()=>(n=Math.imul(n,1664525)+1013904223>>>0,n/4294967296);if(i==="hair")for(let o=0;o<1100;o++){let a=r()*512;t.strokeStyle=`rgba(${r()>.5?"255,255,255":"40,40,40"},${.025+r()*.1})`,t.lineWidth=.3+r()*.7,t.beginPath(),t.moveTo(a,0),t.bezierCurveTo(a+3,160,a-3,350,a,512),t.stroke()}else if(i==="leather")for(let o=0;o<15e3;o++){let a=r()*512,c=r()*512;t.fillStyle=`rgba(${r()>.5?"245,245,245":"60,60,60"},${.02+r()*.1})`,t.beginPath(),t.ellipse(a,c,.4+r()*.8,.3+r()*.6,r()*3,0,Math.PI*2),t.fill()}else{for(let o=0;o<512;o+=2)t.strokeStyle=o%4?"#b9b9b9":"#dedede",t.lineWidth=.65,t.beginPath(),t.moveTo(o,0),t.lineTo(o,512),t.stroke(),t.strokeStyle=o%4?"#d3d3d3":"#ababab",t.beginPath(),t.moveTo(0,o),t.lineTo(512,o),t.stroke();for(let o=0;o<14e3;o++){let a=90+Math.floor(r()*110);t.fillStyle=`rgba(${a},${a},${a},.12)`,t.fillRect(r()*512,r()*512,1,1)}}let s=new mn(e);return s.wrapS=s.wrapT=gi,s.repeat.set(i==="hair"||i==="leather"?2:5,i==="hair"?1:i==="leather"?2:5),s}function B1(){if(typeof document>"u")return null;let i=document.createElement("canvas");i.width=512,i.height=320;let e=i.getContext("2d");e.fillStyle="#f3f6fb",e.fillRect(0,0,512,320);let t=e.createLinearGradient(0,25,0,310);t.addColorStop(0,"#172b48"),t.addColorStop(.35,"#21466d"),t.addColorStop(.67,"#338bb9"),t.addColorStop(1,"#91def2"),e.fillStyle=t,e.beginPath(),e.ellipse(256,170,165,153,0,0,Math.PI*2),e.fill(),e.fillStyle="#13283f",e.beginPath(),e.ellipse(256,135,65,105,0,0,Math.PI*2),e.fill(),e.fillStyle="#afdbe9",e.beginPath(),e.ellipse(256,275,92,22,0,0,Math.PI*2),e.fill(),e.fillStyle="#f6faff",e.beginPath(),e.ellipse(202,81,43,48,-.25,0,Math.PI*2),e.fill(),e.fillStyle="#d6e8f3",e.beginPath(),e.ellipse(313,223,26,29,.3,0,Math.PI*2),e.fill(),e.beginPath(),e.ellipse(184,228,10,12,0,0,Math.PI*2),e.fill();let n=new mn(i);return n.colorSpace=At,n}function sd(i){return .545*(.9+.1*Je.smoothstep(i,-.52,-.02))}function tn(i,e){let t=(e+.025)/.55;return .055+.45*Math.sqrt(Math.max(0,1-(i/sd(e))**2-t**2))+.042*Math.exp(-((i/.055)**2)-((e+.14)/.13)**2)+.01*Math.exp(-(((Math.abs(i)-.27)/.15)**2)-((e+.15)/.13)**2)}function z1(){let i=new Ht(1,64,40),e=i.attributes.position,t=[],n=new Ye(Al.skin),r=new Ye(13152952),s=new Ye(12566730),o=new Ye;for(let a=0;a<e.count;a++){let c=e.getX(a),l=e.getY(a),h=e.getZ(a),u=l*.55-.025,f=c*sd(u),d=h*.45+.055,m=.055+.45*Math.sqrt(Math.max(0,1-(f/sd(u))**2-((u+.025)/.55)**2));e.setXYZ(a,f,u,h>0?d+(tn(f,u)-m)*h:d),o.copy(n);let x=Math.exp(-(((Math.abs(f)-.29)/.12)**2)-((u+.15)/.09)**2)*Math.max(0,h);o.lerp(r,x*.22),o.lerp(s,Math.exp(-(((Math.abs(f)-.21)/.16)**2)-((u+.025)/.08)**2)*Math.max(0,h)*.1),t.push(o.r,o.g,o.b)}return i.setAttribute("color",new me(t,3)),i.computeVertexNormals(),i}function Gm(i){let e=new Lt;return e.moveTo(-.157,-.015),e.bezierCurveTo(-.12,.105,.055,.145,.158,.065),e.bezierCurveTo(.172,-.045,.101,-.118,.012,-.12),e.bezierCurveTo(-.08,-.127,-.145,-.087,-.157,-.015),e.getPoints(32).map(t=>new ue(t.x*i,t.y))}var Wm=.26;function Tl(i,e){return-.054+(.018+.038*e)*Math.max(0,1-(i/.163)**2)}function H1(i,e,t){let n=[],r=[],s=[],a=Gm(t),c=a.length-1;for(let h=0;h<=10;h++)for(let u=0;u<=c;u++){let f=h/10,d=a[u].x*f,m=a[u].y*f;if(n.push(d,m,tn(i+d,e+m)+.009+.004*(1-f*f)),r.push(.5+d/.36,.5+m/Wm),h<10&&u<c){let x=h*(c+1)+u;s.push(x,x+c+1,x+1,x+1,x+c+1,x+c+2)}}let l=new Ke;return l.setAttribute("position",new me(n,3)),l.setAttribute("uv",new me(r,2)),l.setIndex(s),l.computeVertexNormals(),l}function k1(){let t=[],n=[],r=[],s=[];for(let a=0;a<=36;a++){let c=a/36;for(let l=0;l<=128;l++){let h=l/128*Math.PI*2,u=Ts(h,c);t.push(u.x,u.y,u.z),r.push(l/128,c);let f=.94+(.034+.07*c)*Math.tanh(u.pleat*54);if(s.push(f,f,f),a<36&&l<128){let d=a*129+l;n.push(d,d+128+1,d+1,d+1,d+128+1,d+128+2)}}}let o=new Ke;return o.setAttribute("position",new me(t,3)),o.setAttribute("uv",new me(r,2)),o.setAttribute("color",new me(s,3)),o.setIndex(n),o.computeVertexNormals(),o}function sT({reducedMotion:i=!1,getReducedMotion:e=()=>i,groundHeight:t=()=>.28,detail:n="standard"}={}){let r=new _t;r.name="companion-wuxi",r.userData.characterName="雾汐";let s=Object.fromEntries(Object.entries(Al).map(([C,z])=>[C,new Hn({color:z,roughness:["hair","hairLight"].includes(C)?.48:.88})])),o=rd("hair"),a=rd("cloth");for(let C of["hair","hairLight","hairShade"])s[C].bumpMap=o,s[C].bumpScale=.0015,s[C].roughness=.64,s[C].sheen=.28,s[C].envMapIntensity=.3,s[C].sheenColor.set(11652063),s[C].sheenRoughness=.72;for(let C of["dress","fold","trim"])s[C].bumpMap=a,s[C].bumpScale=.0018,s[C].roughness=.96,s[C].envMapIntensity=.72,s[C].sheen=C==="trim"?.19:.29,s[C].sheenColor.set(C==="trim"?13556451:5465214),s[C].sheenRoughness=.9;s.skin.roughness=.89,s.skin.specularIntensity=.36,s.skin.emissive.set(Al.skin),s.skin.emissiveIntensity=.085,s.leather=new Hn({color:2110543,roughness:.63,clearcoat:.055,clearcoatRoughness:.62,bumpMap:rd("leather"),bumpScale:8e-4}),s.sole=new dt({color:2699322,roughness:.95}),s.limb=new Hn({color:15785947,roughness:.8,clearcoat:.035}),s.sock=new Hn({color:15724008,roughness:.98,bumpMap:a,bumpScale:.0012,sheen:.15}),s.face=s.skin.clone(),s.face.color.set(16777215),s.face.vertexColors=!0,s.face.emissiveIntensity=Vm,s.eye=new pn({map:B1(),side:Rt}),s.stitch=new dt({color:11517899,roughness:1}),s.metal.metalness=.65,s.metal.roughness=.35,s.iris.roughness=.3;function c(C,z,W,$=0,ie=0,re=0){let oe=new ft(C,typeof z=="string"?s[z]:z);return oe.position.set($,ie,re),oe.castShadow=oe.receiveShadow=!0,W.add(oe),oe}function l(C,z,W,$,ie,re,oe,he){let _e=c(new Ht(1,28,20),C,z,W,$,ie);return _e.scale.set(re,oe,he),_e}let h=s.hair.clone();h.color.set(16777215),h.vertexColors=!0;let u=h.clone();function f(C,z,W,$=null,ie=h){let re=[],oe=C.attributes.position,he=new Ye(Al[z]),_e=new Ye(6069944),ye=new Ye,De=W.name.startsWith("companion-hair")?W.position.y:0,Fe=C.attributes.uv;for(let it=0;it<oe.count;it++)ye.copy(he).lerp(_e,Je.smoothstep(-oe.getY(it)-De,.32,1.16)),$&&ye.multiplyScalar($(Fe.getX(it),Fe.getY(it))),re.push(ye.r,ye.g,ye.b);return C.setAttribute("color",new me(re,3)),c(C,ie,W)}function d(C,z,W,$,ie=.55,re=null){let oe=["hair","hairShade"].includes(W)&&($.name==="companion-head"||$.name.startsWith("companion-hair")),he=um(C,z,ie,oe||$.name==="apron-whale-emblem");return["hair","hairShade"].includes(W)?f(he,W,$,re):c(he,W,$)}function m(C,z,W,$,ie=20){return c(new fr(new Qt(C.map(re=>new L(...re))),ie,z,8,!1),W,$)}function x(C,z,W){let $=new Ft(new Ht(1,20,12),s.trim,C.length),ie=new Ze,re=new vt;return C.forEach(([oe,he,_e,ye=0],De)=>{re.setFromAxisAngle(new L(0,0,1),ye),ie.compose(new L(oe,he,_e),re,new L(...z)),$.setMatrixAt(De,ie)}),$.castShadow=$.receiveShadow=!0,W.add($),$}function g(C,z,W=28){let $=W*8,ie=6,re=[],oe=[],he=[];for(let De=0;De<=$;De++)for(let Fe=0;Fe<=ie;Fe++)if(re.push(...C(De/$,Fe/ie)),oe.push(De/$,Fe/ie),De<$&&Fe<ie){let it=De*(ie+1)+Fe;he.push(it,it+ie+1,it+1,it+1,it+ie+1,it+ie+2)}let _e=new Ke;_e.setAttribute("position",new me(re,3)),_e.setAttribute("uv",new me(oe,2)),_e.setIndex(he),_e.computeVertexNormals();let ye=s.trim.clone();return ye.side=Rt,c(_e,ye,z)}function p(C,z,W,$,ie,re,oe=.035){let he=new Bn(C,{depth:oe,bevelEnabled:!0,bevelSize:.012,bevelThickness:.01,bevelSegments:3,curveSegments:20});return he.translate(0,0,-oe/2),c(he,z,W,$,ie,re)}function E(C,z,W,$,ie=1){let re=new _t;re.position.set(z,W,$),re.scale.setScalar(ie),C.add(re);for(let oe of[-1,1]){let he=l("accent",re,oe*.07,0,0,.08,.065,.035);he.rotation.z=oe*.3,d([[oe*.025,-.025,0],[oe*.06,-.1,.01],[oe*.08,-.14,.01]],[.023,.03,.002],"accent",re,.25)}return l("hairShade",re,0,0,.025,.035,.042,.025),re}let _=new _t;_.name="companion-body",r.add(_);let v=[];for(let C of[-1,1]){let z=new yn;z.name=`companion-leg-${C}`,z.position.set(C*.19,1.02,0),r.add(z);let W=Rr([[.015,.06,.06],[-.07,.111,.103],[-.23,.102,.092,C*.004,.006],[-.37,.087,.076,0,.018],[-.43,.081,.074,0,.022],[-.48,.08,.073,0,.018],[-.56,.092,.079,0,-.008],[-.66,.073,.064,0,-.01],[-.76,.054,.052],[-.8,.041,.039]],40,72),$=W.attributes.position;for(let De=0;De<$.count;De++){let Fe=1-.44*Je.smoothstep(-$.getY(De),.686,.754);$.setX(De,$.getX(De)*Fe),$.setZ(De,$.getZ(De)*Fe)}W.computeVertexNormals();let ie=c(W,"limb",z);ie.name="anatomical-leg-skin";let re=new yn;re.name="companion-calf",re.position.y=-.45,z.add(re);let oe=new yn;oe.name="companion-ankle",oe.position.y=-.33,re.add(oe),c(Rr([[.133,.077,.069,0,-.007],[.096,.073,.065,0,-.007],[.052,.065,.06,0,-.004],[.012,.054,.053],[-.036,.047,.051],[-.075,.042,.046]]),"sock",oe),g((De,Fe)=>{let it=De*Math.PI*2;return[Math.sin(it)*(.077+.009*Fe),.126-.03*Fe+.004*Math.cos(it*12)*Fe,Math.cos(it)*(.07+.008*Fe)-.007]},oe,12),c(wm(),"sock",oe).name="shoe-sock-inset";let he=c(xl(),"sole",oe,0,-.16,0);he.name="shoe-outsole";let _e=c(Sm(),"leather",oe);_e.name="shoe-leather-upper",c(Tm(),"leather",oe).name="shoe-instep-strap",c(new jt(.012,.017,.024),"metal",oe,...Am(C)).name="shoe-side-buckle";for(let De of[-1,1])m([[De*.055,-.135,-.065],[De*.073,-.126,.065],[De*.079,-.127,.15],[De*.055,-.132,.235]],.0022,"fold",oe);let ye=c(new jt(.092,.027,.073),"sole",oe,0,-.157,-.063);ye.name="shoe-low-heel",v.push({hip:z,shin:re,ankle:oe,skin:ie})}let T=[[1.97,.12,.115],[1.88,.28,.175],[1.77,.31,.217],[1.66,.285,.214],[1.52,.244,.183],[1.44,.277,.208]],M=(C,z)=>{let W=T[0];for(let $=0;$<T.length-1;$++){let ie=T[$],re=T[$+1];if(z<=ie[0]){let oe=Je.clamp((ie[0]-z)/(ie[0]-re[0]),0,1);if(W=[z,Je.lerp(ie[1],re[1],oe),Je.lerp(ie[2],re[2],oe)],z>=re[0])break}}return W[2]*Math.sqrt(Math.max(0,1-(C/W[1])**2))};c(Rr(T,56,48),"dress",_).name="tailored-dress-bodice";let w=s.dress.clone();w.vertexColors=!0,c(k1(),w,_).name="companion-skirt";let S=c(new dr([[.01,.71],[.5,.71],[.56,.74],[.54,.8]].map(C=>new ue(...C)),64),"trim",_);S.scale.z=.84,g((C,z)=>{let W=C*Math.PI*2,$=.56+.065*z+.012*Math.sin(W*32)*z;return[Math.sin(W)*$,.777-.08*z+.016*Math.cos(W*32)*z,Math.cos(W)*$*.84]},_,32);let b=[];for(let C=0;C<=128;C++){let z=C/128*Math.PI*2,W=Ts(z,1);b.push([W.x+Math.sin(z)*.002,W.y+.003,W.z+Math.cos(z)*.002])}m(b,.004,"trim",_,128);for(let C of[-.52,.52,2.6,3.68]){let z=[];for(let W=0;W<=24;W++){let $=Ts(C,W/24);z.push([$.x+Math.sin(C)*.002,$.y,$.z+Math.cos(C)*.002])}m(z,.0025,"fold",_)}l("skin",_,0,2.02,0,.13,.14,.12);for(let C of[-1,1]){let z=new Lt;z.moveTo(C*.015,1.94),z.lineTo(C*.15,1.88),z.quadraticCurveTo(C*.16,1.79,C*.09,1.75),z.lineTo(0,1.83),z.closePath(),p(z,"trim",_,0,0,.205,.008)}let y=new wn(.3,.31,16,20),A=y.attributes.position;for(let C=0;C<A.count;C++){let z=A.getX(C),W=A.getY(C)+1.72;A.setXYZ(C,z,W,M(z,W)+.006)}y.computeVertexNormals(),c(y,"trim",_).name="cotton-bib-panel";for(let C of[-1,1]){g((W,$)=>{let ie=1.9-W*.39,re=C*(.19+.048*$+.008*Math.sin(W*Math.PI));return[re,ie,M(re,ie)+.008+.006*Math.sin(W*Math.PI*14)*$]},_,7);let z=Array.from({length:25},(W,$)=>{let ie=1.88-$/24*.35,re=C*.153;return[re,ie,M(re,ie)+.009]});m(z,.0014,"stitch",_)}for(let C of[1.78,1.69,1.6])l("dress",_,0,C,M(0,C)+.013,.013,.014,.007),m([[-.004,C,M(0,C)+.02],[.004,C,M(0,C)+.02]],.0013,"trim",_);E(_,0,1.78,.34,.85),l("gold",_,0,1.78,.38,.021,.03,.012);let P=new Lt;P.moveTo(-.22,1.46),P.lineTo(.22,1.46),P.bezierCurveTo(.31,1.36,.35,1.11,.3,.98),P.bezierCurveTo(.26,.83,.12,.81,0,.81),P.bezierCurveTo(-.12,.81,-.26,.83,-.3,.98),P.bezierCurveTo(-.35,1.11,-.31,1.36,-.22,1.46);let D=P.getSpacedPoints(160).map(C=>{let z=Je.smoothstep(C.y,1.31,1.46)*.056;return new ue(C.x*1.07,1.13+(C.y-1.13)*.83+z)}),N=[],B=[],F=[],X=[],H=km;for(let C=0;C<=12;C++){let z=C/12,W=Math.exp(-(((z-.92)/.072)**2));for(let $=0;$<D.length;$++){let ie=D[$].x*z,re=1.13+(D[$].y-1.13)*z;N.push(ie,re,H(ie,re)),B.push(ie+.5,re);let oe=Math.exp(-(((re-1.35)/.15)**2))*Math.cos(ie*43+(1.36-re)*4),he=.985-.094*W+.023*oe;if(X.push(he,he,he),C<12&&$<D.length-1){let _e=C*D.length+$;F.push(_e,_e+1,_e+D.length,_e+1,_e+D.length+1,_e+D.length)}}}let G=new Ke;G.setAttribute("position",new me(N,3)),G.setAttribute("uv",new me(B,2)),G.setAttribute("color",new me(X,3)),G.setIndex(F),G.computeVertexNormals();let K=s.trim.clone();K.side=Rt,K.vertexColors=!0,K.roughness=.98,K.sheen=.16,c(G,K,_).name="whale-maid-apron";let de=g((C,z)=>{let W=C*(D.length-1),$=Math.min(D.length-2,Math.floor(W)),ie=D[$].clone().lerp(D[$+1],W-$),re=D[$+1].clone().sub(D[$]).normalize(),oe=new ue(-re.y,re.x);oe.dot(ie.clone().sub(new ue(0,1.13)))<0&&oe.negate();let he=Math.sin(C*Math.PI*40),_e=1-.96*Je.smoothstep(ie.y,1.335,1.44),ye=_e*z*(.048+.006*he),De=ie.x+oe.x*ye,Fe=ie.y+oe.y*ye,it=.006+_e*(.009*z+.016*(.55+.45*he)*Math.sin(z*Math.PI));return[De,Fe,H(De,Fe)+it]},_,20);de.name="apron-ruffle",m(D.map(C=>[C.x*.94,1.13+(C.y-1.13)*.94,H(C.x*.94,1.13+(C.y-1.13)*.94)+.0045]),.0023,"stitch",_,128),g((C,z)=>{let W=C*Math.PI*2,$=1.48+(z-.5)*.045,ie=.255+.34*((1.56-$)/.79)**.88+.014;return[Math.sin(W)*ie,$,Math.cos(W)*ie*.84]},_,28);let xe=new _t;xe.name="apron-whale-emblem",xe.position.set(.09,1.05,H(.09,1.05)+.012),_.add(xe),l("hair",xe,0,0,0,.084,.051,.008),l("trim",xe,-.015,-.023,.006,.058,.023,.004),l("white",xe,-.043,.011,.009,.006,.006,.002);for(let C of[-1,1])d([[.058,0,0],[.09,.025,0],[.11+C*.025,.055,0]],[.012,.018,.002],"hair",xe,.18);xe.updateMatrixWorld(!0);let k=H(.09,1.05),ke=xe.matrixWorld.clone().invert(),Ue=new L;xe.traverse(C=>{if(!C.isMesh)return;let z=new Ze().multiplyMatrices(ke,C.matrixWorld),W=z.clone().invert(),$=C.geometry.attributes.position;for(let ie=0;ie<$.count;ie++)Ue.fromBufferAttribute($,ie).applyMatrix4(z),Ue.z+=H(.09+Ue.x,1.05+Ue.y)-k,Ue.applyMatrix4(W),$.setXYZ(ie,Ue.x,Ue.y,Ue.z);$.needsUpdate=!0,C.geometry.computeVertexNormals(),C.geometry.computeBoundingBox(),C.geometry.computeBoundingSphere()});for(let C of[-1,1]){let z=C*.43,W=.94,$=.35;for(let ie of[-1,1])m([[z,W,$],[z+ie*.062,W+.042,$+.002],[z+ie*.09,W+.025,$],[z+ie*.04,W-.015,$],[z,W,$]],.0045,"gold",_),m([[z,W,$],[z+ie*.025,W-.065,$],[z+ie*.055,W-.09,$]],.004,"gold",_);for(let ie=0;ie<3;ie++){let re=C*(.66+ie*.12),oe=.565;m([[Math.sin(re)*oe,.805,Math.cos(re)*oe*.84+.004],[Math.sin(re)*oe,.838,Math.cos(re)*oe*.84+.004]],.0025,"gold",_)}}for(let C of[-.94,-.3,.3,.94]){let W=Math.sin(C)*.6,$=Math.cos(C)*.6*.84+.003;m([[W-.025,.808,$],[W,.825,$+.003],[W+.025,.808,$]],.0025,"gold",_)}let Q=[],te=[],Re=[],Be=new Ht(1,28,20);for(let C of[-1,1]){let z=new yn;z.name=`companion-arm-${C}`,z.position.set(C*.39,1.84,.015),_.add(z),c(Rr([[.035,.075,.078],[0,.115,.116],[-.08,.125,.12],[-.17,.1,.092],[-.22,.084,.08]]),"dress",z);let W=new yn;W.position.set(C*.035,-.19,.02),W.rotation.x=-2.1,z.add(W),c(Rr([[.025,.084,.08],[-.06,.104,.095,C*.015,0],[-.15,.094,.085,C*.022,0],[-.23,.082,.076,C*.025,0]]),"dress",W),c(Rr([[-.19,.085,.08,C*.025,0],[-.22,.085,.079,C*.025,0],[-.25,.083,.077,C*.025,0]]),"trim",W);let $=new _t;$.name="companion-hand",$.position.set(C*.025,-.295,.015),W.add($);let ie=[[0,0,0,.065,.079,.045,0],...Array.from({length:4},(_e,ye)=>[(ye-1.5)*.028,-.028,.041,.014,.044-Math.abs(ye-1.5)*.006,.023,0]),[-C*.055,.02,.04,.024,.043,.025,-C*.4]],re=new Ft(Be,s.skin,ie.length),oe=new Ct;re.name="companion-hand-shapes",re.castShadow=re.receiveShadow=!0,ie.forEach(([_e,ye,De,Fe,it,St,je],gt)=>{oe.position.set(_e,ye,De),oe.scale.set(Fe,it,St),oe.rotation.set(0,0,je),oe.updateMatrix(),re.setMatrixAt(gt,oe.matrix)}),re.computeBoundingBox(),re.computeBoundingSphere(),$.add(re);let he=ie.map((_e,ye)=>{if(ye===0)return _e;if(ye===5)return[-C*.075,-.015,.018,.02,.048,.02,-C*.65];let De=ye-1;return[(De-1.5)*.034,-.095+Math.abs(De-1.5)*.01,.015,.013,.071-Math.abs(De-1.5)*.008,.018,(De-1.5)*.035]});Re.push({hand:$,shapes:re,part:oe,rest:ie,opened:he,amount:0}),g((_e,ye)=>{let De=_e*Math.PI*2,Fe=.083+.012*ye+.0025*Math.cos(De*12)*ye;return[C*.025+Math.sin(De)*Fe,-.247-.034*ye+.004*Math.cos(De*12)*ye,Math.cos(De)*Fe*.92]},W,12);for(let _e of[-.06,-.1])m([[-.075,_e,.04],[0,_e-.007,.102],[.075,_e,.04]],.002,"fold",W);z.rotation.z=C*.07,Q.push(z),te.push(W)}function Me(C,z=null){Re.forEach((W,$)=>{let{hand:ie,shapes:re,part:oe,rest:he,opened:_e}=W,ye=$===1?z:null,De=C*(1-(ye?.arm??0)),{pitch:Fe,roll:it}=O1[$];ie.rotation.x=Fe*De,ie.rotation.z=it*De+(ye?.wrist??0);let St=Je.lerp(.44*De,1,ye?.fingers??0),je=St>=1e-5?St:0,gt=W.amount;je===gt||je!==0&&Math.abs(je-gt)<1e-5||(W.amount=je,he.forEach((xt,ct)=>{let wt=_e[ct],It=je===0?xt:xt.map((Dt,Pn)=>Je.lerp(Dt,wt[Pn],je));oe.position.set(It[0],It[1],It[2]),oe.scale.set(It[3],It[4],It[5]),oe.rotation.set(0,0,It[6]),oe.updateMatrix(),re.setMatrixAt(ct,oe.matrix)}),re.instanceMatrix.needsUpdate=!0,re.computeBoundingBox(),re.computeBoundingSphere())})}let Te=new _t;Te.name="companion-head",Te.position.set(0,2.31,.015),Te.scale.set(1.09,1.03,1.02),_.add(Te),l("hairShade",Te,0,-.53,-.25,.39,.46,.15);let ht=c(z1(),"face",Te);ht.name="companion-face-surface",ht.receiveShadow=!1;for(let C of[-1,1])l("skin",Te,C*.505,-.12,.03,.062,.1,.045);f(Om(),"hair",Te,td,u),d([[.05,.52,.17],[.1,.34,.48],[.1,.11,.525],[.04,-.045,.53]],[.033,.132,.08,.0015],"hair",Te,.2),d([[-.005,.51,.19],[-.07,.3,.49],[-.06,.08,.535],[-.11,-.07,.52]],[.025,.098,.068,.0015],"hair",Te,.2),d([[-.03,.51,.15],[-.17,.35,.42],[-.23,.1,.49],[-.17,-.035,.51]],[.025,.112,.082,.0015],"hair",Te,.21),d([[.11,.49,.15],[.3,.32,.37],[.34,.06,.4],[.27,-.13,.44]],[.025,.11,.082,.0015],"hair",Te,.22);for(let C of[-1,1])d([[C*.26,.4,.1],[C*.43,.16,.24],[C*.43,-.16,.32],[C*.38,-.27,.4],[C*.49,-.24,.35]],[.025,.13,.11,.042,.002],"hair",Te,.35);let O=[];for(let C of[-1,1]){let z=new _t;z.name=`companion-hair-${C}`,z.position.fromArray(id(C,0).root),Te.add(z);for(let W=0;W<3;W++){let $=id(C,W);d($.points,$.widths,W===2?"hairShade":"hair",z,$.depth,Bm)}O.push(z)}f(zm(),"hair",Te,td),d([[.06,.52,-.05],[.04,.75,-.03],[-.16,.76,0],[-.33,.64,.035]],[.029,.041,.035,.001],"hair",Te,.35);let fe=[];for(let C=0;C<=40;C++){let z=C/40*Math.PI;fe.push([Math.cos(z)*.603,Math.sin(z)*.603,.01])}m(fe,.026,"trim",Te),g((C,z)=>{let W=.04+C*(Math.PI-.08),$=.6+.115*z+.008*Math.cos(C*Math.PI*28)*z;return[Math.cos(W)*$,Math.sin(W)*$,.01+.032*Math.sin(C*Math.PI*28)*z]},Te,14),E(Te,.51,.25,.36,1.05);for(let C of[-1,1]){let z=new Lt;z.moveTo(0,.11),z.bezierCurveTo(C*.06,.07,C*.13,-.06,C*.29,-.12),z.quadraticCurveTo(C*.17,-.2,-C*.015,-.07),z.closePath(),p(z,"hairShade",Te,C*.49,-.035,-.025,.05);let W=[[C*.5,-.12,.01],[C*.59,-.19,.01],[C*.7,-.18,.01],[C*.78,-.15,.01]];m(W,.013,"trim",Te)}let ae=[],se=[];for(let C of[-1,1]){let z=C*.225,W=-.085,$=new _t;$.name="companion-eye",$.position.set(z,W,0),Te.add($);let ie=c(H1(z,W,C),"eye",$),re=Gm(C),oe=re.slice(0,33).map(je=>[je.x,je.y,tn(z+je.x,W+je.y)+.014]);d(oe,[.004,.014,.017,.006],"ink",$,.5),m([[C*.14,.08,tn(z+C*.14,W+.08)+.016],[C*.19,.125,tn(z+C*.19,W+.125)+.016]],.007,"ink",$);let he=$.children.map(je=>{let gt=je.geometry.attributes.position,xt=gt.array.slice(),ct=[];for(let wt=0;wt<gt.count;wt++)ct.push(gt.getZ(wt)-tn(z+gt.getX(wt),W+gt.getY(wt)));return{part:je,base:xt,offset:ct}}),_e=Array.from({length:21},(je,gt)=>{let xt=-.15+gt*.015,ct=Tl(xt,0);return[xt,ct,tn(z+xt,W+ct)+.017]}),ye=m(_e,.008,new pn({color:2110802}),$),De=ye.geometry.attributes.position.array.slice(),Fe=[];for(let je=0;je<De.length;je+=3)Fe.push(De[je+2]-tn(z+De[je],W+De[je+1]));ye.visible=!1,ae.push({group:$,surface:ie,parts:he,cx:z,cy:W,lid:ye,lidBase:De,lidOffset:Fe});let it=[.11,.17,.23,.3,.34].map((je,gt)=>{let xt=.13+Math.sin(gt/4*Math.PI)*.016;return[C*je,xt,tn(C*je,xt)+.009]}),St=m(it,.006,"hairShade",Te);se.push({mesh:St,base:St.geometry.attributes.position.array.slice()})}let ce=new pn({color:12082786}),Ce=new pn({color:15706784});function ve(C,z){let W=[],$=[];for(let _e=0;_e<=6;_e++)for(let ye=0;ye<=40;ye++){let De=ye/40*Math.PI*2;if(W.push(Math.cos(De)*_e/6,Math.sin(De)*_e/6,0),_e<6&&ye<40){let Fe=_e*41+ye;$.push(Fe,Fe+40+1,Fe+1,Fe+1,Fe+40+1,Fe+40+2)}}let oe=new Ke;oe.setAttribute("position",new me(W,3)),oe.setIndex($),oe.computeVertexNormals();let he=c(oe,C,Te);return he.name=z,{mesh:he,base:oe.attributes.position.array.slice()}}let Ie=ve(ce,"companion-smile"),rt=ve(Ce,"companion-tongue"),tt=ve(new pn({color:16775930}),"companion-tooth"),U=new pn({color:15901102,transparent:!0,opacity:.34}),R=[];for(let C of[-1,1]){let z=l(U,Te,C*.33,-.235,tn(C*.33,-.235)+.007,.085,.034,.003);z.rotation.y=C*.48,R.push(z)}let Z=[ce,Ce,tt.mesh.material,U].map(({color:C})=>({color:C,base:C.clone()})),ee;function pe(C,z=0){let W=Number.isFinite(C)?Je.clamp(C,0,1):1,$=Number.isFinite(z)?Je.clamp(z,0,.1):0,ie=ee===void 0?W:Je.damp(ee,W,8,$),re=Math.abs(ie-W)<.001?W:ie;if(re===ee)return re;ee=re;let oe=1-ee;s.face.color.setScalar(1-.24*oe),s.face.emissiveIntensity=Vm-.022*oe,s.eye.color.setScalar(1-.3*oe);for(let{color:he,base:_e}of Z)he.copy(_e).multiplyScalar(1-.22*oe);return re}let ne=new _t;ne.name="companion-whale-tail",ne.position.set(0,.85,-.34),_.add(ne),d([[0,0,0],[.18,-.16,-.28],[.5,-.03,-.57],[.66,.2,-.73],[.69,.44,-.78]],[.11,.15,.14,.1,.065],"hairShade",ne,.85),d([[.01,-.065,-.02],[.18,-.22,-.28],[.5,-.09,-.57],[.66,.14,-.73]],[.038,.065,.055,.001],"hairLight",ne,.5);let Ve=new Lt;Ve.moveTo(0,-.045),Ve.bezierCurveTo(-.09,-.03,-.13,.21,-.07,.34),Ve.bezierCurveTo(.08,.33,.08,.19,.04,.07),Ve.bezierCurveTo(.16,.11,.32,.01,.35,-.1),Ve.bezierCurveTo(.19,-.17,.07,-.12,0,-.045),Ve.closePath(),p(Ve,"hairShade",ne,.69,.44,-.78,.08);let Ae=Ts(Math.PI,.09),qe=E(_,0,Ae.y,Ae.z-.019,1.05);qe.rotation.y=Math.PI;let He=new yn;He.name="companion-upper-body",He.position.y=1.48;let ge=new yn;ge.name="companion-lower-body",ge.position.y=1.02;for(let C of[..._.children]){let W=C===Te||Q.includes(C)||C.name==="tailored-dress-bodice"||new Zt().setFromObject(C).min.y>=1.5?He:ge;C.position.y-=W.position.y,W.add(C)}_.add(ge,He);let Pe=new yn;Pe.name="companion-pelvis",Pe.position.y=1.02;for(let{hip:C}of v)C.position.y-=1.02,Pe.add(C);r.add(Pe);let Qe=new _t;Qe.name="companion-greeting-turn";for(let C of[...r.children])Qe.add(C);r.add(Qe);for(let C of se){C.offset=[];for(let z=0;z<C.base.length;z+=3)C.offset.push(C.base[z+2]-tn(C.base[z],C.base[z+1]))}function $e(C){C.attributes.position.needsUpdate=!0,C.boundingBox=null,C.boundingSphere=null}function Ne(C,z,W,$,ie,re,oe=0){let he=C.mesh.geometry.attributes.position;for(let _e=0;_e<he.count;_e++){let ye=z+C.base[_e*3]*$,De=W+C.base[_e*3+1]*ie+oe*((ye/.1)**2-.35);he.setXYZ(_e,ye,De,tn(ye,De)+re)}$e(C.mesh.geometry)}function st(C){r.userData.expression=C.name,ae.forEach((he,_e)=>{let{surface:ye,parts:De,cx:Fe,cy:it,lid:St,lidBase:je,lidOffset:gt}=he,xt=C.eyes[_e],ct=1-Math.min(1,xt);St.visible=xt<=.105;for(let{part:It}of De)It.visible=!St.visible;let wt=ct>0?C.happy:0;if(!St.visible&&(he.aperture!==xt||he.apertureMood!==wt)){for(let{part:It,base:Dt,offset:Pn}of De){let{position:ji,uv:ta}=It.geometry.attributes;for(let Yn=0;Yn<ji.count;Yn++){let Ls=Dt[Yn*3],Ds=Dt[Yn*3+1]*xt+Tl(Ls,C.happy)*ct;ji.setXYZ(Yn,Ls,Ds,tn(Fe+Ls,it+Ds)+Pn[Yn]),It===ye&&ta.setY(Yn,.5+Ds/Wm)}It===ye&&(ta.needsUpdate=!0),$e(It.geometry)}he.aperture=xt,he.apertureMood=wt}if(St.visible&&he.creaseMood!==C.happy){let It=St.geometry.attributes.position;for(let Dt=0;Dt<It.count;Dt++){let Pn=je[Dt*3],ji=je[Dt*3+1]+Tl(Pn,C.happy)-Tl(Pn,0);It.setXYZ(Dt,Pn,ji,tn(Fe+Pn,it+ji)+gt[Dt])}$e(St.geometry),he.creaseMood=C.happy}}),s.eye.map?.offset.set(C.gazeX,C.gazeY);for(let{mesh:he,base:_e,offset:ye}of se){let De=he.geometry.attributes.position;for(let Fe=0;Fe<De.count;Fe++){let it=_e[Fe*3],St=_e[Fe*3+1]+C.brow*.025+C.happy*.008;De.setXYZ(Fe,it,St,tn(it,St)+ye[Fe])}$e(he.geometry)}let z=-.305,W=.085*C.mouthWidth,$=.006+.048*C.mouthOpen,ie=.01+.015*C.happy,re=Je.smoothstep(C.mouthOpen,.28,.46),oe=Je.smoothstep(C.mouthOpen,.52,.62);Ne(Ie,0,z,W,$,.012,ie),Ne(rt,0,z-.021*C.mouthOpen,.061*C.mouthWidth*re,.024*C.mouthOpen*re,.018,ie),Ne(tt,-.022*C.mouthWidth,z+.035*C.mouthOpen,.026*C.mouthWidth*oe,.007*C.mouthOpen*oe,.021,ie),rt.mesh.visible=re>0,tt.mesh.visible=oe>0,U.opacity=C.blush,R.forEach(he=>{he.position.y=-.235+C.happy*.012,he.position.z=tn(he.position.x,he.position.y)+.007})}for(let C of ae){for(let{part:z}of C.parts)z.geometry.userData.cpuDeformed=!0;C.lid.geometry.userData.cpuDeformed=!0}for(let{mesh:C}of se)C.geometry.userData.cpuDeformed=!0;for(let C of[Ie,rt,tt])C.mesh.geometry.userData.cpuDeformed=!0;for(let C of[ge,He,...te,...v.map(z=>z.ankle)])Ms(C);let[V]=Ms(Te,{include:C=>C.material===h});for(let C of O)Ms(C,{include:z=>z.material===h});r.updateMatrixWorld(!0);for(let C of v)C.skin=fm(C.skin,C.hip,C.shin,C.ankle);let Se=ul(ge,C=>{let z=C;for(;z&&z!==ge;){if(z===ne)return!1;z=z.parent}return!0},dm,{heightOffset:1.02,boundsPadding:.08,additional:[(C,z,W)=>Gu(C,z,W,hl,0),(C,z,W)=>Gu(C,z,W,0,hl)]}),Le=ul(Te,C=>C!==V&&(C.material===h||C.material===s.hairShade),Wu,{normalFix:ll}),We=ul(Te,C=>C===V,Wu,{boundsPadding:.1,normalFix(C,z){ll(C),z&&Fm(C,z)},additional:[(C,z,W)=>nd(C,z,W,wl,0),(C,z,W)=>nd(C,z,W,0,wl)]});function Ee(C,z=0,W=0){let $=(1-C)/wl;Le.set(C),We.set(C,z*$,W*$)}let le=pm(r,Q,te);r.animations=le.clips,r.userData.rig="skeletal-ik";let be=0,nt=null,yt=n==="lite"?1/18:1/30,ut=xm(),Mn=Rm({getReducedMotion:e}),un=Dm(),Lr=Im({groundHeight:t}),si=new L(1,0,0),Dr=new L(0,1,0),ea=new L(0,0,1),Ur=new vt,Nr=new Ze,Cs=new vt,Zi=new L,Ps=new L,Is=new L,Cn=0,Xt=0,Ci=0,$i=0,Ji=0,Ki=0,I=0,Y=0,J=!1,j=null,q=tn(ae[0].cx,ae[0].cy)+.013;function we(C){return Te.localToWorld(C.set(0,ae[0].cy,q))}let Oe=e();st(ml(0,null,Oe));function Xe(C,z=0,W=0){ne.scale.setScalar(1-.14*C),ne.position.set(0,.85-1.02+.22*C,-.34+.08*C),ne.rotation.set(-.15*C+W,-1.15*C+z,.12*C)}function Ge(C,z,W,$=!1,ie={}){let re=e();if(re!==Oe&&(Oe=re,st(ml(W,null,re)),Ci=0,re&&(Me(be),le.update(0,Cn,Xt,be,0,!0,!1,j?.direction),$i=Ji=Ki=I=Y=0,un.reset(),He.rotation.set(0,0,0),Te.rotation.set(0,0,0),Xe(be),Se.set(be),Ee(be),O.forEach(Nt=>Nt.rotation.set(0,0,0)),r.userData.motion=be>.5?"sit":Xt>.12?"stop":"idle")),$){r.userData.reaction=ut.step(0,{paused:!0,reduced:re});return}J&&!ie.seatFeet&&Lr.reset({worldHip:Pe.position.y+t(ie.x,ie.z)}),J=!!ie.seatFeet;let oe=J?0:z,he=Mn.step(C,oe,ie),_e=Lr.step(C,oe,ie);j=_e,Cn=_e?.phase||0,Xt=he.blend;let ye=re?0:1,De=ie.pose==="sit"?1:0;be=Number.isFinite(ie.seatBlend)?ie.seatBlend:re?De:Je.damp(be,De,9,C),Math.abs(be-De)<.001&&(be=De);let Fe=ut.step(C,{moving:oe>5e-4||Math.abs(ie.speed||0)>.06,settled:!!_e&&!J&&!_e.moving&&!_e.adjusting&&_e.feet.every(Nt=>Nt.planted)&&Math.abs(Pe.position.y-(_e?.hipHeight??1.02))<.015,seated:be,transitioning:be>.001&&be<.999||J&&ie.pose!=="sit",reduced:re});r.userData.reaction=Fe;let it=ml(W,Fe.phase==="playing"?Fe.age:null,re,{kind:Fe.kind??"greeting",strength:Fe.amount,moving:Xt}),St=nt===null||!C?0:Math.atan2(Math.sin((ie.heading||0)-nt),Math.cos((ie.heading||0)-nt))/C;nt=ie.heading||0;let[je,gt]=_e.feet,xt=J||je.planted===gt.planted?0:(je.planted?je:gt).x,ct=un.step(C,{speed:ie.speed??0,turnRate:St,phase:Cn,blend:Xt,seated:be,supportX:xt,reduced:re}),wt=Je.clamp(ct.shoulderRoll+ct.supportRoll,-.055,.055);le.update(C,Cn,Xt,be,St,re,_e.rephased,_e.direction),r.userData.motion=be>.5?"sit":Fe.phase==="playing"&&Fe.amount>.02?Fe.kind==="greeting"?"wave":"celebrate":Math.abs(St)>.3&&Xt<.1?"turn":_e.adjusting||Xt>.12?z>3e-4?"walk":"stop":"idle";let It=Fe.kind==="greeting"&&Fe.phase==="playing"?Fe.amount:0,Dt=Math.sin(Fe.yaw)*It,Pn=Je.clamp(Fe.pitch,-.29,.29)*Math.max(0,Math.cos(Fe.yaw))*It,ji=Je.clamp(St*.028,-.056,.056)*(1-be)*(1-Fe.amount)*ye,ta=Je.clamp(Dt*1.55,-1,1)*.064;$i=Je.damp($i,ji+ta,22,C),Ji=Je.damp(Ji,Dt*.55,10,C),Ki=Je.damp(Ki,Dt*.23*(1-be*.55),6,C),I=Je.damp(I,Pn*.2,22,C),Y=Je.damp(Y,Pn*.68,10,C),it.gazeX-=$i,it.gazeY-=I;let Yn=(1-be)/hl;Qe.rotation.y=0,Se.set(be,ct.clothX*Yn,ct.clothZ*Yn),Ee(be,-1.45*ct.hairYaw,-1.65*ct.hairPitch+.008*Math.sin(Cn-.4)*Xt*ye),Pe.position.x=0,Pe.rotation.set(0,0,0),Pe.position.y=Je.lerp(ie.seatFeet?1.02:_e?.hipHeight||1.02,.66,be),v.forEach(({hip:Nt,shin:qn,ankle:na},Kl)=>{if(_e||be>0){let Fr=_e?.feet[Kl]||{x:Kl===0?-.19:.19,y:.24,z:0,yaw:0},Pi=ie.seatFeet?.[Kl],Ns=ie.heading||0,Ad=Pi?Pi.x-ie.x:0,Rd=Pi?Pi.z-ie.z:0,Cd={x:Fr.x,y:Je.lerp(Fr.y,.24,be),z:Je.lerp(Fr.z,.5,be),yaw:Je.lerp(Fr.yaw,0,be)},jl=Lm(Pi?{x:Math.cos(Ns)*Ad-Math.sin(Ns)*Rd,z:Math.sin(Ns)*Ad+Math.cos(Ns)*Rd,y:.24+t(Pi.x,Pi.z)-t(ie.x,ie.z)}:Cd,Nt.position.x,Pe.position.y);if(Nt.quaternion.setFromAxisAngle(ea,jl.roll).multiply(Ur.setFromAxisAngle(si,jl.pitch)),qn.rotation.x=jl.knee,na.quaternion.copy(Nt.quaternion).multiply(qn.quaternion).invert(),Fr.surface&&!Pi&&be===0){let{right:Ql,normal:eh,forward:th}=Fr.surface;Zi.set(Ql.x,Ql.y,Ql.z),Ps.set(eh.x,eh.y,eh.z),Is.set(th.x,th.y,th.z),Cs.setFromRotationMatrix(Nr.makeBasis(Zi,Ps,Is)),na.quaternion.multiply(Ur.setFromAxisAngle(Dr,-Ns).multiply(Cs))}else na.quaternion.multiply(Ur.setFromAxisAngle(Dr,Cd.yaw))}else Nt.rotation.set(0,0,0),qn.rotation.x=0,na.rotation.set(0,0,0)}),ge.position.set(0,Pe.position.y,0),ge.rotation.set(0,0,0),He.position.set(0,1.48+(Pe.position.y-1.02)*(ie.seatFeet?Je.lerp(.4,1,be):1)+he.bob*(1-be),0),He.rotation.set(ct.shoulderPitch,Ki*ye+ct.shoulderYaw,wt),r.userData.footContacts=_e?.feet.map(Nt=>({x:Nt.worldX,z:Nt.worldZ,yaw:(ie.heading||0)+Nt.yaw,surface:Nt.surface,planted:Nt.planted,lift:Nt.lift}))||[],_.position.y=Math.sin(W*1.5)*.006*(1-Xt)*ye,Te.rotation.set((Math.sin(Cn*2)*.003*Xt-Y)*ye,(Math.sin(W*.5)*.025*(1-Xt)+Ji)*ye+ct.headYaw,(Math.sin(W*.75)*.015*(1-Xt)+it.tilt)*ye-wt*.58),O.forEach((Nt,qn)=>{Nt.rotation.x=(Math.sin(W*1.2+qn)*.008+Math.sin(Cn-.35)*.006*Xt)*ye+ct.hairPitch,Nt.rotation.y=ct.hairYaw*(qn===0?.94:1),Nt.rotation.z=0}),qe.rotation.z=Math.sin(W*1.7)*.025*ye;let Ls=ct.tailYaw+(Math.sin(W*1.5)*.025+Math.sin(Cn-.65)*.025*Xt)*ye*(1-be),Ds=ct.tailPitch+Math.sin(W*1.1)*.012*ye;Xe(be,Ls,Ds),Ci+=C,Ci>=yt&&!re&&(st(it),Ci%=yt);let Us=Fe.kind==="greeting"&&Fe.amount>0&&ye?gm(Fe.age,Fe.amount):null;Me(be,Us),Us?(Q[1].rotation.z=Je.lerp(Q[1].rotation.z,1.75,Us.arm),Q[1].rotation.x=Je.lerp(Q[1].rotation.x,-.2,Us.arm),te[1].rotation.x=Je.lerp(te[1].rotation.x,-.8,Us.arm)):Fe.amount>0&&ye&&Q.forEach((Nt,qn)=>{Nt.rotation.z=Je.lerp(Nt.rotation.z,(qn===0?-1:1)*.14,Fe.amount),te[qn].rotation.x=Je.lerp(te[qn].rotation.x,-1.95,Fe.amount)})}function et(){Lr.reset(),Mn.reset(),le.reset(),un.reset(),ut.reset(),Me(0),r.userData.reaction=ut.snapshot(),J=!1,j=null,ee=void 0,Cn=Xt=be=0,Ci=yt,Se.set(0),Ee(0),Qe.rotation.y=0,nt=null,$i=Ji=Ki=I=Y=0}return{group:r,update:Ge,getEyePosition:we,setSunVisibility:pe,isSettled:()=>!!j&&!J&&!j.moving&&!j.adjusting&&j.feet.every(C=>C.planted)&&Math.abs(Pe.position.y-j.hipHeight)<.015,setDetail(C){yt=C==="lite"?1/18:1/30},resetMotion:et,getReaction:ut.snapshot,react(C,z=0){if(e())return!1;let W=ut.request(C,z);return r.userData.reaction=ut.snapshot(),W&&(Ci=1/30),W},pet(C=0){return this.react("greeting",C)}}}var Xm="./assets/scene-pack.bin?v=assets-v4312-rle",Rl=Object.freeze([...["grass","paving","wood","bark","stone","plaster","sand"].flatMap(i=>["diff","nor_gl","rough"].map(e=>`./assets/materials/${i}-${e}.webp`)),"./assets/daylight/outdoor.hdr","./assets/daylight/sky.webp"]),V1="BISLPK01",G1=8*1024*1024,W1=Uint32Array.from({length:256},(i,e)=>{let t=e;for(let n=0;n<8;n++)t=t&1?t>>>1^3988292384:t>>>1;return t>>>0});function X1(i){let e=4294967295;for(let t of i)e=e>>>8^W1[(e^t)&255];return((e^4294967295)>>>0).toString(16).padStart(8,"0")}function Ym(i){if(!(i instanceof ArrayBuffer)||i.byteLength<12||i.byteLength>G1)throw new Error("Invalid scene asset pack size");let e=new Uint8Array(i),t=new TextDecoder("utf-8",{fatal:!0});if(t.decode(e.subarray(0,8))!==V1)throw new Error("Invalid scene asset pack signature");let n=new DataView(i).getUint32(8,!0),r=12+n;if(!n||n>65536||r>e.length)throw new Error("Invalid scene asset pack header");let s=JSON.parse(t.decode(e.subarray(12,r))),o=new Map;if(s.version!==1||!Array.isArray(s.files)||s.files.length!==Rl.length)throw new Error("Unsupported scene asset pack");let a=0;for(let c of s.files){let l=c?.url?.endsWith(".hdr")?"application/octet-stream":"image/webp";if(!Rl.includes(c?.url)||o.has(c.url)||c.mime!==l||!Number.isSafeInteger(c.offset)||c.offset!==a||!Number.isSafeInteger(c.length)||c.length<1||!Number.isSafeInteger(c.offset+c.length)||r+c.offset+c.length>e.length||!/^[a-f0-9]{8}$/.test(c.crc32)||!/^[a-f0-9]{64}$/.test(c.sha256))throw new Error("Invalid scene asset pack member");o.set(c.url,c),a+=c.length}if(r+a!==e.length)throw new Error("Invalid scene asset pack payload");return{read(c){let l=o.get(c);if(!l)throw new Error("Unknown scene asset");let h=e.subarray(r+l.offset,r+l.offset+l.length);if(X1(h)!==l.crc32)throw new Error("Scene asset checksum mismatch");return h.slice().buffer}}}async function qm(i,{signal:e,timeout:t=7e3}={}){if(e?.aborted)throw e.reason||new DOMException("Aborted","AbortError");let n=performance.now(),r=new AbortController,s=()=>r.abort(e?.reason),o=setTimeout(()=>r.abort(new Error("Asset timeout")),t);e?.addEventListener("abort",s,{once:!0}),e?.aborted&&s();try{let a=await fetch(i,{signal:r.signal});if(!a.ok)throw new Error(`Asset HTTP ${a.status}`);let c=await a.arrayBuffer();if(r.signal.aborted)throw r.signal.reason;if(performance.now()-n>=t)throw new Error("Asset timeout");return c}finally{clearTimeout(o),e?.removeEventListener("abort",s)}}function Cl({signal:i,onProgress:e=()=>{},timeout:t=7e3,total:n=23}={}){let r=0,s=0,o=0,a=null,c=null,l=null,h=[],u=new Set,f=0,d=null,m=!1,x=()=>i?.reason||new DOMException("Aborted","AbortError");function g(){i?.removeEventListener("abort",p),m=!1}function p(){clearTimeout(d),d=null,h.splice(0).forEach(y=>y.reject(x())),u.forEach(y=>y.reject(x())),g()}function E(){d===null&&h.length&&(d=setTimeout(_,0))}function _(){if(d=null,i?.aborted){p();return}for(;f<2&&h.length;){let y=h.shift();f++,u.add(y),Promise.resolve().then(()=>{if(i?.aborted)throw x();return y.run()}).then(y.resolve,y.reject).finally(()=>{u.delete(y),f--,!f&&!h.length&&g(),E()})}}function v(y){return i?.aborted?Promise.reject(x()):(m||(i?.addEventListener("abort",p,{once:!0}),m=!0),new Promise((A,P)=>{h.push({run:y,resolve:A,reject:P}),E()}))}let T=()=>{a=null,l=c?.()??l,c=null,i?.removeEventListener("abort",T)},M=y=>qm(y,{signal:i,timeout:t});function w(){if(i?.aborted)return Promise.reject(i.reason||new DOMException("Aborted","AbortError"));if(!a){i?.addEventListener("abort",T,{once:!0}),o++;let y=globalThis.BlueIsleSceneTransfer?.take(i);c=y?.diagnostics??null,a=(y?.promise??M(Xm)).then(Ym)}return a}async function S(y){return Rl.includes(y)?(await w()).read(y):M(y)}async function b(y,A){try{return await A(await S(y))}catch(P){throw s++,P}finally{r++,i?.aborted||e({complete:r,total:n,failed:s})}}return{release:T,diagnostics:()=>({transport:"scene-pack-v1",packRequests:o,complete:r,total:n,failed:s,prefetch:c?.()??l}),get aborted(){return!!i?.aborted},prepare(){return w().then(()=>!0,()=>!1)},texture(y){return b(y,A=>v(async()=>{let P=new Blob([A],{type:String(y).split(/[?#]/)[0].endsWith(".webp")?"image/webp":""}),D,N;if(typeof createImageBitmap=="function")D=await createImageBitmap(P,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),N=new qt(D),N.flipY=!1,N.addEventListener("dispose",()=>D.close());else{let B=URL.createObjectURL(P);try{D=new Image,D.src=B,await D.decode(),N=new qt(D)}finally{URL.revokeObjectURL(B)}}if(i?.aborted)throw N.dispose(),i.reason||new DOMException("Aborted","AbortError");return N.needsUpdate=!0,N}))},bytes(y){return b(y,A=>A)}}}var od=new Map;function Ti(i,e,t,n=Math.min(.36,Math.min(i,e,t)*.32),r=4){let s=`${i}:${e}:${t}:${n}:${r}`;if(od.has(s))return od.get(s);n=Math.max(1e-4,Math.min(n,Math.min(i,e,t)*.49));let o=r*2+1,a=new jt(i,e,t,o,o,o),c=[i,e,t].map(g=>{let p=[];for(let E=0;E<=r;E++)p.push(-g/2+n-n*Math.cos(E/r*Math.PI/2));for(let E=0;E<=r;E++)p.push(g/2-n+n*Math.sin(E/r*Math.PI/2));return p}),l=new L(i/2-n,e/2-n,t/2-n),h=new L,u=new L,f=new L,d=a.attributes.position,m=a.attributes.normal,x=a.attributes.uv;for(let g=0;g<d.count;g++)h.fromBufferAttribute(d,g),h.set(c[0][Math.round((h.x/i+.5)*o)],c[1][Math.round((h.y/e+.5)*o)],c[2][Math.round((h.z/t+.5)*o)]),u.set(Je.clamp(h.x,-l.x,l.x),Je.clamp(h.y,-l.y,l.y),Je.clamp(h.z,-l.z,l.z)),f.subVectors(h,u).normalize(),h.copy(u).addScaledVector(f,n),Math.abs(m.getX(g))>.5?x.setXY(g,h.z/t+.5,h.y/e+.5):Math.abs(m.getY(g))>.5?x.setXY(g,h.x/i+.5,h.z/t+.5):x.setXY(g,h.x/i+.5,h.y/e+.5),d.setXYZ(g,h.x,h.y,h.z),m.setXYZ(g,f.x,f.y,f.z);return a.type="RoundedBoxGeometry",a.computeBoundingBox(),a.computeBoundingSphere(),od.set(s,a),a}function Pl(i,e,t,n=.55){n=Math.min(n,i/2-.001,t/2-.001);let r=-i/2,s=-t/2,o=new Lt;o.moveTo(r+n,s),o.lineTo(r+i-n,s),o.quadraticCurveTo(r+i,s,r+i,s+n),o.lineTo(r+i,s+t-n),o.quadraticCurveTo(r+i,s+t,r+i-n,s+t),o.lineTo(r+n,s+t),o.quadraticCurveTo(r,s+t,r,s+t-n),o.lineTo(r,s+n),o.quadraticCurveTo(r,s,r+n,s),o.closePath();let a=Math.min(e*.16,.035),c=new Bn(o,{depth:e-a*2,bevelEnabled:!0,bevelSize:a,bevelThickness:a,bevelSegments:3,curveSegments:12,steps:1});return c.rotateX(-Math.PI/2),c.translate(0,-e/2+a,0),c}function Zm(i,e){let t=new Ht(i,36,18,0,Math.PI*2,0,Math.PI/2);return t.scale(1,e/i,1),t}var Vi=Object.freeze({x:-12,z:3,rx:13,rz:10}),Y1=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function Il(i,e){return 1-Y1(.78,1,Math.hypot((i-Vi.x)/Vi.rx,(e-Vi.z)/Vi.rz))}function q1(i,e,t,n){let r=Math.hypot(i/t,e/n),s=Math.hypot(i/(t*t),e/(n*n));return s>1e-6?r*(r-1)/s:-Math.min(t,n)}function ad(i,e,t,n,r,s){let o=Math.abs(i-t)-r,a=Math.abs(e-n)-s;return Math.hypot(Math.max(0,o),Math.max(0,a))+Math.min(Math.max(o,a),0)}function cd(i,e){return Math.min(...[[12.4,8.15],[10.05,5.87],[23,16.7],[20.6,14.4]].map(t=>Math.abs(q1(i,e,...t))),Math.abs(ad(i,e,-17,0,5.5,1.2)),Math.abs(ad(i,e,0,-11.5,1.2,4.3)),Math.abs(ad(i,e,0,11.7,1.2,4.3)))}var $m=`
float landscapeHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float landscapeNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(landscapeHash(i),landscapeHash(i+vec2(1.,0.)),f.x),mix(landscapeHash(i+vec2(0.,1.)),landscapeHash(i+vec2(1.,1.)),f.x),f.y);}
float landscapeRegion(vec2 p){return 1.-smoothstep(.78,1.,length((p-vec2(${Vi.x.toFixed(1)},${Vi.z.toFixed(1)}))/vec2(${Vi.rx.toFixed(1)},${Vi.rz.toFixed(1)})));}
`,Jm=`
float polish=landscapeRegion(meadowPosition);
if(polish>.001){
 float variation=landscapeNoise(meadowPosition*.65)*.65+landscapeNoise(meadowPosition*2.8)*.25+landscapeNoise(meadowPosition*7.1)*.10;
 vec3 meadowTint=vec3(.91,1.01,.96)*mix(.92,1.08,variation);
 diffuseColor.rgb*=mix(vec3(1.),meadowTint,polish);
}
`;var Ll=Object.freeze({x:13,z:3,rx:13,rz:9}),mT=Object.freeze({x:18.2,z:2.8,r:1.65}),Z1=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)};function $1(i,e){return 1-Z1(.78,1,Math.hypot((i-Ll.x)/Ll.rx,(e-Ll.z)/Ll.rz))}function gT(i,e){return Math.max(Il(i,e),$1(i,e))}var Km=`
float coastRegion(vec2 p){return 1.-smoothstep(.78,1.,length((p-vec2(13.,3.))/vec2(13.,9.)));}
`,jm=`
float coastPolish=coastRegion(meadowPosition)*(1.-landscapeRegion(meadowPosition));
if(coastPolish>.001){
 float coastVariation=landscapeNoise(meadowPosition*.65)*.65+landscapeNoise(meadowPosition*2.8)*.25+landscapeNoise(meadowPosition*7.1)*.10;
 diffuseColor.rgb*=mix(vec3(1.),vec3(.91,1.01,.96)*mix(.92,1.08,coastVariation),coastPolish);
}
`;var Pr=2,Qm=4,Xo=.34,J1=.006,Dl=Pr+Qm,e0=`
uniform vec4 grassFootprints[${Dl}];
uniform vec4 grassFootBounds;
`,t0=`
// Grass instances are in scene coordinates. The roots stay fixed, and
// only blades overlapping the planted soles are compressed and pushed.
vec2 tuft=instanceMatrix[3].xz;
if(all(greaterThanEqual(tuft,grassFootBounds.xy)) && all(lessThanEqual(tuft,grassFootBounds.zw))){
  float press=0.;
  vec2 push=vec2(0.);
  for(int slot=0;slot<${Dl};slot++){
    vec4 footprint=grassFootprints[slot];
    if(footprint.z<=0.)continue;
    vec2 forward=vec2(sin(footprint.w),cos(footprint.w));
    vec2 side=vec2(forward.y,-forward.x);
    vec2 offset=tuft-footprint.xy;
    vec2 sole=vec2(dot(offset,side)/.22,dot(offset,forward)/${Xo});
    float amount=(1.-smoothstep(.04,1.,length(sole)))*footprint.z;
    vec2 outward=offset+side*.032;
    push+=outward/max(length(outward),.055)*amount;
    press=max(press,amount);
  }
  push/=max(1.,length(push));
  vec2 localPush=vec2(dot(push,normalize(instanceMatrix[0].xz)),dot(push,normalize(instanceMatrix[2].xz)));
  float bladeHeight=max(position.y,0.);
  transformed.xz+=localPush*bladeHeight*.42;
  transformed.y*=1.-.60*press;
}
`;function n0(){let i=Array.from({length:Dl},()=>new bt(0,0,0,0)),e=new bt,t={grassFootprints:{value:i},grassFootBounds:{value:e}},n=Pr;function r(){e.set(1e6,1e6,-1e6,-1e6)}function s(){r();for(let a of i)a.z=0;n=Pr}s();function o(a,c,l=!1,h=!1){if(h){s();return}if(l||!Number.isFinite(a)||a<=0)return;a=Math.min(a,.1);let u=Math.exp(-4.7*a);for(let d=Pr;d<Dl;d++){let m=i[d];m.z*=u,m.z<J1&&(m.z=0)}let f=1-Math.exp(-24*a);for(let d=0;d<Pr;d++){let m=c?.[d],x=i[d],g=m?.planted&&Number.isFinite(m.x)&&Number.isFinite(m.z);x.z>0&&(!g||Math.hypot(m.x-x.x,m.z-x.y)>.032)&&(i[n].copy(x),n=Pr+(n+1-Pr)%Qm,x.z=0),g&&(x.z===0&&x.set(m.x,m.z,0,Number.isFinite(m.yaw)?m.yaw:0),x.z+=(1-x.z)*f)}r();for(let{x:d,y:m,z:x}of i)x!==0&&(e.x=Math.min(e.x,d-Xo),e.y=Math.min(e.y,m-Xo),e.z=Math.max(e.z,d+Xo),e.w=Math.max(e.w,m+Xo))}return{uniforms:t,update:o,reset:s}}var Gi={x:.27,z:.12,rate:.75,amount:.29},Wi={x:.62,z:.29,rate:1.34,amount:.11},Yo=Object.freeze({x:Math.cos(.42),z:Math.sin(.42)});function i0(i,e,t){return .57+Gi.amount*Math.sin(t*Gi.rate-i*Gi.x-e*Gi.z)+Wi.amount*Math.sin(t*Wi.rate-i*Wi.x-e*Wi.z)}var r0=`
float coastalBreeze(vec2 ground, float time){
 return ${.57}+${Gi.amount}*sin(time*${Gi.rate}-ground.x*${Gi.x}-ground.y*${Gi.z})
  +${Wi.amount}*sin(time*${Wi.rate}-ground.x*${Wi.x}-ground.y*${Wi.z});
}
const vec3 coastalBreezeDirection=vec3(${Yo.x},0.,${Yo.z});
`;function An(i=1927){return()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296)}function K1(i){let e=document.createElement("canvas");e.width=e.height=512;let t=e.getContext("2d"),n=An();t.fillStyle=i==="grass"?"#bcc2a8":i==="wood"?"#bba98d":"#d8d3c7",t.fillRect(0,0,512,512);for(let s=0;s<23e3;s++){let o=60+Math.floor(n()*150);t.fillStyle=`rgba(${o},${o},${o},${.04+n()*.14})`;let a=n()*512,c=n()*512;i==="grass"?(t.strokeStyle=t.fillStyle,t.lineWidth=.5+n(),t.beginPath(),t.moveTo(a,c),t.lineTo(a+(n()-.5)*5,c-2-n()*6),t.stroke()):t.fillRect(a,c,n()*3+1,n()*3+1)}if(i==="paving"){t.lineWidth=3,t.strokeStyle="#928d80";for(let s=0;s<512;s+=64){t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke();for(let o=s/64%2*64;o<512;o+=128)t.beginPath(),t.moveTo(o,s),t.lineTo(o,s+64),t.stroke()}t.lineWidth=1,t.strokeStyle="#eee7d9";for(let s=3;s<512;s+=64)t.beginPath(),t.moveTo(0,s),t.lineTo(512,s),t.stroke()}if(i==="wood"||i==="bark"){for(let s=0;s<300;s++){let o=n()*512;t.strokeStyle=`rgba(55,39,18,${n()*.22})`,t.lineWidth=n()*2,t.beginPath(),t.moveTo(o,0);for(let a=0;a<=512;a+=16)t.lineTo(o+Math.sin(a*.024+s)*3,a);t.stroke()}if(i==="wood"){t.strokeStyle="#776b54",t.lineWidth=2;for(let s=0;s<512;s+=128)t.beginPath(),t.moveTo(s,0),t.lineTo(s,512),t.stroke()}}if(i==="roof")for(let s=0;s<512;s+=48)for(let o=-32;o<512;o+=64){let a=o+s/48%2*32;t.fillStyle=`rgba(90,60,40,${.1+n()*.14})`,t.fillRect(a+2,s+3,61,44),t.strokeStyle="#f1d1b1",t.lineWidth=2,t.beginPath(),t.moveTo(a+2,s+45),t.lineTo(a+62,s+45),t.stroke()}let r=new mn(e);return r.wrapS=r.wrapT=gi,r.colorSpace=At,r.anisotropy=4,r}function j1(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d"),t=An(701),n=e.createLinearGradient(0,0,256,0);n.addColorStop(0,"#cbd3c9"),n.addColorStop(.48,"#e3e8df"),n.addColorStop(.57,"#dce4da"),n.addColorStop(1,"#d0d9d0"),e.fillStyle=n,e.fillRect(0,0,256,256);for(let s=0;s<1400;s++){let o=t()*256,a=t()*256,c=Math.floor(163+t()*87);e.fillStyle="rgba("+c+","+(c+3)+","+c+",.23)",e.beginPath(),e.ellipse(o,a,1.5+t()*3,1+t()*1.5,t()*Math.PI,0,Math.PI*2),e.fill()}e.strokeStyle="rgba(241,247,234,.48)",e.lineWidth=2.2,e.beginPath(),e.moveTo(129,251),e.bezierCurveTo(122,170,134,87,128,5),e.stroke(),e.strokeStyle="rgba(237,244,232,.28)",e.lineWidth=1.25;for(let s=0;s<6;s++)for(let o of[-1,1]){let a=216-s*31+(o===1?6:0),c=51+30*Math.sin((s+.8)*Math.PI/7);e.beginPath(),e.moveTo(128,a),e.quadraticCurveTo(128+o*c*.66,a-12,128+o*c,a-35),e.stroke()}let r=new mn(i);return r.colorSpace=At,r}var Q1=ot.lights_fragment_begin.replace(/(getDirectionalLightInfo\( directionalLight, directLight \);[\s\S]*?)(\t\tRE_Direct)/,(i,e,t)=>e+`
    #if UNROLLED_LOOP_INDEX == 0
      float leafBack=max(0.,-dot(geometryNormal,directLight.direction));
      float leafView=max(0.,-dot(geometryViewDir,directLight.direction));
      reflectedLight.directDiffuse+=material.diffuseColor*directLight.color*vec3(.79,1.05,.91)*RECIPROCAL_PI*leafBack*(.12+.28*leafView*leafView);
    #endif
    `+t);async function TT(i,{assets:e}={}){let t=!e;e??=Cl({total:21});let n=!1,r=null,s=null,o=null,a={},c=new Map,l={},h=new Map,u=new Map;function f(){if(n)return;n=!0;for(let p of[...c.values(),...u.values(),...h.values(),s,o])p?.dispose();new Set([...Object.values(a),r,...Object.values(l).flatMap(Object.values)]).forEach(p=>p?.dispose())}let d={value:0},m={value:0},x=n0();try{let g=function(M,w=.82){let S=`${M}:${w}`;if(c.has(S))return c.get(S);let b=M===i.ground?"grass":M===i.road?"paving":M===i.wood?"wood":M===i.coral?"roof":M===i.edge||M===9277572||M===9602676?"stone":M===i.sand?"sand":M===i.white||M===i.peach?"plaster":null,y=new dt({color:M,roughness:w,metalness:0});return b&&(y.map=a[b]||(a[b]=K1(b)),l[b]?.normalMap?(y.normalMap=l[b].normalMap,y.normalScale.setScalar(b==="plaster"?.12:b==="grass"?.22:.32),y.roughnessMap=l[b].roughnessMap):(y.bumpMap=a[b],y.bumpScale=.025),b==="grass"&&(y.color.set(8625796),y.onBeforeCompile=A=>{A.vertexShader=`varying vec2 meadowPosition;
`+A.vertexShader,A.vertexShader=A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
meadowPosition=(modelMatrix*vec4(transformed,1.)).xz;`),A.fragmentShader=`varying vec2 meadowPosition;
`+$m+Km+A.fragmentShader,A.fragmentShader=A.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
float meadow=sin(meadowPosition.x*.19+sin(meadowPosition.y*.31)*.7)*sin(meadowPosition.y*.23-meadowPosition.x*.11);
diffuseColor.rgb*=1.+meadow*.09;
`+Jm+jm)},y.customProgramCacheKey=()=>"coastal-grass-v6-meadow-to-coast"),(b==="paving"||b==="wood"||b==="sand"||b==="stone")&&y.color.set(16777215)),M===i.glass&&(y.roughness=.16,y.metalness=.25,y.envMapIntensity=.8),M===i.steel&&(y.roughness=.43,y.metalness=.5),c.set(S,y),y},_=function(M,w,{translucent:S=!1,crown:b=!1,footContact:y=!1}={}){return M.onBeforeCompile=A=>{A.uniforms.islandWind=d,A.vertexShader=`uniform float islandWind;
`+r0+A.vertexShader,y&&(Object.assign(A.uniforms,x.uniforms),A.vertexShader=e0+A.vertexShader),b&&(A.uniforms.closeCanopy=m,A.vertexShader=`uniform float closeCanopy;
`+A.vertexShader),A.vertexShader=A.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 coastalBend=vec3(0.);
#ifdef USE_INSTANCING
${y?t0:""}
${b?`
// Leave the trunk, shadow, and distant crown intact. The near-plane sweep
// contracts all vertices of a leaf together in the companion cameras.
if(closeCanopy>0.5){
  vec3 leafCenter=(modelViewMatrix*instanceMatrix[3]).xyz;
  transformed*=smoothstep(.42,2.45,length(leafCenter));
}
`:""}
vec2 breezeRoot=(modelMatrix*instanceMatrix[3]).xz;
float breezeScale=length(mat3(modelMatrix)*instanceMatrix[1].xyz);
coastalBend=coastalBreezeDirection*coastalBreeze(breezeRoot,islandWind)
  *${w.toFixed(3)}*max(transformed.y,0.)*breezeScale;
#endif`),A.vertexShader=A.vertexShader.replace("#include <project_vertex>",p).replace("#include <worldpos_vertex>",E),S&&(A.fragmentShader=A.fragmentShader.replace("#include <lights_fragment_begin>",Q1))},M.customProgramCacheKey=()=>"coastal-wind-v2:"+(y?"grass-shoe-contact:":b?"close-canopy:":S?"leaf-sun-v1:":"island-breeze:")+w,M},v=function(M,{crown:w=!1}={}){let S=w?`crown:${M}`:M;if(!h.has(S)){let b=new dt({color:M,map:r,bumpMap:r,bumpScale:.0032,roughness:.92,side:Rt,envMapIntensity:.3,emissive:M,emissiveIntensity:.035});b.color.multiplyScalar(1.04),h.set(S,_(b,.025,{translucent:!0,crown:w}))}return h.get(S)},T=function(M){return u.has(M)||u.set(M,new dt({color:M,roughness:.85})),u.get(M)};await Promise.all(["grass","paving","wood","bark","stone","plaster","sand"].map(async M=>{let w={};await Promise.all([["map","diff"],["normalMap","nor_gl"],["roughnessMap","rough"]].map(async([S,b])=>{try{let y=`./assets/materials/${M}-${b}.webp`,A=await e.texture(y);A.wrapS=A.wrapT=gi,A.anisotropy=4,S==="map"&&(A.colorSpace=At),w[S]=A}catch{}})),l[M]=w,w.map&&(a[M]=w.map)})),r=j1();let p=ot.project_vertex.replace("gl_Position =",`mvPosition.xyz+=(viewMatrix*vec4(coastalBend,0.)).xyz;
gl_Position =`),E=ot.worldpos_vertex.replace("worldPosition = modelMatrix * worldPosition;",`worldPosition = modelMatrix * worldPosition;
worldPosition.xyz+=coastalBend;`);return s=new dt({color:14734013,...l.bark,roughness:.96,normalScale:new ue(.7,.7)}),o=_(new dt({color:7706494,roughness:1,side:Rt}),.18,{footContact:!0}),{material:g,plain:T,maps:a,bark:s,foliage:v,grass:o,grassContacts:x,dispose:f,update(M,w){d.value=w?0:M},setCanopyView(M){m.value=+(M==="third"||M==="portrait"||M==="rest")}}}catch(g){throw f(),g}finally{t&&e.release()}}var hn=Object.freeze({x:7,z:11.57,radiusX:3.55,radiusZ:1.6,waterY:.25}),RT=Object.freeze({x:7,z:12,w:7.6,d:4.4}),s0=Object.freeze({minX:hn.x-hn.radiusX*1.1,maxX:hn.x+hn.radiusX*1.1,minZ:hn.z-hn.radiusZ*1.1,maxZ:hn.z+hn.radiusZ*1.1,divisions:5}),o0=i=>1+.035*Math.sin(3*i)+.022*Math.cos(5*i);function CT(i,e){let{x:t,z:n,radiusX:r,radiusZ:s}=hn,o=o0(i)*e;return{x:t+Math.cos(i)*r*o,z:n+Math.sin(i)*s*o}}function a0(i,e){let t=(i-hn.x)/hn.radiusX,n=(e-hn.z)/hn.radiusZ,r=Math.hypot(t,n);if(r>=1.06)return 0;let s=o0(Math.atan2(n,t)),o=Math.max(0,Math.min(1,(r/s-.62)/.38));return .24*(1-o*o*(3-2*o))}var c0=`
 float pondSilt(vec2 p){
  float patches=sin(p.x*6.4+1.4*sin(p.y*4.1))*sin(p.y*7.2-p.x*3.8);
  float grains=sin(p.y*29.5-p.x*23.1+2.2*patches)*sin(p.x*31.3+p.y*12.7);
  return .5+.32*patches+.18*grains;
 }
`;var Xi=160,Ir=-2.5,Jo=.18,Ul=Object.freeze({x:-.9,z:20.2,width:2.2}),ld=2.5,Ai=[.91,.17,.12,.023],Zo=[.035,.018],l0=.17,ud=1.8,eE=Ai.reduce((i,e)=>i+Math.abs(e),0),tE=1+Zo.reduce((i,e)=>i+Math.abs(e),0),h0=tE*Math.max(ud,1+eE*(Jo+l0))+.005,u0=35,qo=2*Math.PI/Xi,Yi=[[0,.28],[.034,.14],[.069,-.18],[.103,-.72],[.137,-1.38],[.161,-1.97],[Jo,Ir],[.206,-3.35],[.234,-4.2]];function $o(i){return 1+Zo[0]*Math.sin(i*3)+Zo[1]*Math.cos(i*5)}function hd(i){return(Ai[0]+Ai[1]*Math.sin(i*4+.5)+Ai[2]*Math.cos(i*9-.7)+Ai[3]*Math.sin(i*17))*(1-.4*Math.exp(-(1+Math.sin(i))*u0))}function dd(i,e){let t=Math.floor(i/qo)*qo,n=t+qo,r=$o(t)*(1+e*hd(t)),s=$o(n)*(1+e*hd(n)),o=r*s*Math.sin(qo)/(s*Math.sin(n-i)+r*Math.sin(i-t));return{x:Math.cos(i)*Jt.radiusX*o,z:-Math.sin(i)*Jt.radiusZ*o}}function d0(i){for(let e=1;e<Yi.length;e++){let[t,n]=Yi[e];if(i>t)continue;let[r,s]=Yi[e-1];return s+(n-s)*Math.max(0,(i-r)/(t-r))}return Yi.at(-1)[1]}function f0(i){let e=i.attributes.position,t=Xi+1,n=e.count-t,r=[],s=[],o=[];for(let h=0;h<Yi.length;h++){let[u,f]=Yi[h];for(let d=0;d<=Xi;d++){let m=1+u*hd(d/Xi*Math.PI*2),x=e.getX(n+d)*m,g=e.getZ(n+d)*m;if(r.push(x,h===0?e.getY(n+d):f,g),s.push(x/ld,g/ld),h<Yi.length-1&&d<Xi){let p=h*t+d;o.push(p,p+t,p+1,p+1,p+t,p+t+1)}}}let a=new Ke;a.setAttribute("position",new me(r,3)),a.setAttribute("uv",new me(s,2)),a.setIndex(o),a.computeVertexNormals();let c=a.attributes.normal,l=i.attributes.normal;for(let h=0;h<t;h++)c.setXYZ(h,l.getX(n+h),l.getY(n+h),l.getZ(n+h));for(let h=1;h<Yi.length;h++){let u=h*t,f=u+Xi,d=c.getX(u)+c.getX(f),m=c.getY(u)+c.getY(f),x=c.getZ(u)+c.getZ(f),g=Math.hypot(d,m,x);c.setXYZ(u,d/g,m/g,x/g),c.setXYZ(f,d/g,m/g,x/g)}return a}var Nl=`
 const vec2 shoreScale=vec2(${Jt.radiusX},${Jt.radiusZ});
 const float shoreWaterline=${Jo};
 float shoreAngle(vec2 p){return dot(p,p)<.00001?0.:atan(-p.y/shoreScale.y,p.x/shoreScale.x);}
 float shoreRim(float a){return 1.+${Zo[0]}*sin(a*3.)+${Zo[1]}*cos(a*5.);}
 float shoreWidth(float a){
   float profile=${Ai[0]}+${Ai[1]}*sin(a*4.+.5)+${Ai[2]}*cos(a*9.-.7)+${Ai[3]}*sin(a*17.);
   return profile*(1.-.40*exp(-(1.+sin(a))*${u0}.));
 }
 float shoreRatio(vec2 p,float a){return length(p/shoreScale)/shoreRim(a);}
 // Follow the beach mesh's waterline chords. Station sets the shallow-water
 // envelope; signed metres keep the crests equally spaced across the shore.
 vec2 shoreWaterOffset(vec2 p,float a,float r,float width){
   float station=(r-1.)/width-shoreWaterline;
   if(abs(station)>=${l0})return vec2(station,station*20.);
   const float stepAngle=${qo};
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
`,fd=`
 float shoreWaveBend(float a){return .62*sin(a*8.+.62)+.33*sin(a*21.-.4)+.15*sin(a*47.);}
 float shoreWavePhase(float metres,float bend,float time){return 6.*metres+1.82*time+bend;}
 float shoreWaveDetail(float metres){return 1.-smoothstep(.06,.26,fwidth(metres));}
 float shoreWaveFoam(float a,float phase,float bend,float time){
   float crest=smoothstep(.81,.99,sin(phase));
   float patches=smoothstep(-.18,.78,sin(a*28.+bend*3.+phase*.37)+.44*sin(a*89.-.31*time));
   return crest*patches;
 }
`;function pd(i){let e=`varying vec3 shorePosition;
`;i.vertexShader=e+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
  vec4 shoreLocal=vec4(transformed,1.);
  #ifdef USE_INSTANCING
    shoreLocal=instanceMatrix*shoreLocal;
  #endif
  shorePosition=(modelMatrix*shoreLocal).xyz;`),i.fragmentShader=e+i.fragmentShader}var p0="vec3(.91,.96,1.035)",nE=`
 vec3 shoreMappedNormal(vec3 surface,vec3 mapped,vec3 dx,vec3 dy,vec2 du,vec2 dv){
   vec3 acrossX=cross(dy,surface),acrossY=cross(surface,dx);
   vec3 tangent=acrossX*du.x+acrossY*dv.x,bitangent=acrossX*du.y+acrossY*dv.y;
   float scale=inversesqrt(max(max(dot(tangent,tangent),dot(bitangent,bitangent)),1e-12));
   return normalize(surface*mapped.z+(tangent*mapped.x+bitangent*mapped.y)*scale);
 }
`;function m0(i,e){let t=i.onBeforeCompile,n=i.customProgramCacheKey(),r=!!e.normalMap,s=!!e.roughnessMap,{x:o,z:a,radiusX:c,radiusZ:l,waterY:h}=hn;i.onBeforeCompile=function(u,f){t.call(this,u,f),pd(u),u.uniforms.islandSand={value:e.map},u.uniforms.islandSandRoughness={value:e.roughness},r&&(u.uniforms.islandSandNormal={value:e.normalMap},u.uniforms.islandSandNormalScale={value:e.normalScale}),s&&(u.uniforms.islandSandRoughnessMap={value:e.roughnessMap});let d=r?`uniform sampler2D islandSandNormal;
uniform vec2 islandSandNormalScale;
`+nE:"",m=s?`uniform sampler2D islandSandRoughnessMap;
`:"";u.fragmentShader=`uniform sampler2D islandSand;
uniform float islandSandRoughness;
`+d+m+Nl+c0+u.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   vec2 sandUv=shorePosition.xz/${ld};
   vec2 sandDu=dFdx(sandUv),sandDv=dFdy(sandUv);
   float shoreA=shoreAngle(shorePosition.xz);
   float landRadius=shoreRatio(shorePosition.xz,shoreA);
   float sandBlend=0.;
   if(landRadius>.89){
    float grain=sin(shorePosition.x*1.8+sin(shorePosition.z*1.4))*.7
      +sin(shorePosition.z*5.3-shorePosition.x*2.1)*.3;
    float sandStart=1.-(.047+.028*shoreWidth(shoreA))+grain*.016;
    sandBlend=smoothstep(sandStart,.994,landRadius);
    vec3 sandColor=textureGrad(islandSand,sandUv,sandDu,sandDv).rgb*${p0};
    diffuseColor.rgb=mix(diffuseColor.rgb,sandColor,sandBlend);
   }
   float pondDamp=0.;
   float pondLevel=shorePosition.y-${h};
   if(pondLevel<.029){
    vec2 pondLocal=(shorePosition.xz-vec2(${o.toFixed(2)},${a}))/vec2(${c},${l.toFixed(2)});
    if(dot(pondLocal,pondLocal)<1.18){
     float sediment=pondSilt(shorePosition.xz);
     pondDamp=1.-smoothstep(.002,.018+.010*sediment,pondLevel);
     float turfValue=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
     vec3 dampSilt=mix(diffuseColor.rgb,turfValue*vec3(.85,.96,1.03),.60)*mix(.56,.76,sediment);
     diffuseColor.rgb=mix(diffuseColor.rgb,dampSilt,pondDamp*.86);
    }
   }
  `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
   // Keep the turf matte while preserving the variation in its roughness map.
   // At the rim the sand still blends into the exact beach roughness.
   roughnessFactor=mix(.8,1.,roughnessFactor);
   roughnessFactor=mix(roughnessFactor,.64,pondDamp*.36);
   if(sandBlend>0.){
     float sandRoughness=islandSandRoughness${s?"*textureGrad(islandSandRoughnessMap,sandUv,sandDu,sandDv).g":""};
     roughnessFactor=mix(roughnessFactor,sandRoughness,sandBlend);
   }
  `).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
   ${r?"vec3 sandDx=dFdx(-vViewPosition),sandDy=dFdy(-vViewPosition);":""}
   if(sandBlend>0.){
     vec3 sandNormal=nonPerturbedNormal;
     ${r?`vec3 sandTexel=textureGrad(islandSandNormal,sandUv,sandDu,sandDv).xyz*2.-1.;
     sandTexel.xy*=islandSandNormalScale;
     sandNormal=shoreMappedNormal(nonPerturbedNormal,sandTexel,sandDx,sandDy,sandDu,sandDv);`:""}
     normal=normalize(mix(normal,sandNormal,sandBlend));
   }
  `)},i.customProgramCacheKey=()=>`${n}|island-turf-to-sand-v4:${r}:${s}`}function g0(i,e={value:0}){let t=i.clone();return t.onBeforeCompile=n=>{pd(n),n.uniforms.coastalTime=e,n.fragmentShader=`uniform float coastalTime;
`+Nl+fd+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
   diffuseColor.rgb*=${p0};
   float wetGrain=.5+.5*sin(shorePosition.x*2.+shorePosition.z*1.8)*sin(shorePosition.z*1.3-shorePosition.x*3.1);
   float shoreWetness=smoothstep(.28+wetGrain*.32,${-Ir},-shorePosition.y);
   float beachAngle=shoreAngle(shorePosition.xz);
   float metres=shoreWaterOffset(shorePosition.xz,beachAngle,shoreRatio(shorePosition.xz,beachAngle),shoreWidth(beachAngle)).y;
   float wash=(1.-smoothstep(.03,.16,metres))*smoothstep(-.46,-.18,metres)*shoreWaveDetail(metres);
   float bend=shoreWaveBend(beachAngle);
   float phase=shoreWavePhase(metres,bend,coastalTime);
   shoreWetness+=(1.-shoreWetness)*wash*smoothstep(-.18,.82,sin(phase-.42))*.77;
   vec3 darkSand=diffuseColor.rgb*vec3(.42,.52,.55);
   diffuseColor.rgb=mix(diffuseColor.rgb,darkSand,shoreWetness);
   float foam=wash*shoreWaveFoam(beachAngle,phase,bend,coastalTime);
   diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.54,.65,.67),foam*.42);
  `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.64,shoreWetness*.52);`)},t.customProgramCacheKey=()=>"island-wet-shore-v3",t}function x0(i){let e=i.clone();return e.onBeforeCompile=t=>{pd(t),t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
    float stoneLight=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
    vec3 slate=mix(diffuseColor.rgb,stoneLight*vec3(.76,.83,.89),.78);
    float stoneWet=smoothstep(.52,2.32,-shorePosition.y);
    diffuseColor.rgb=slate*mix(vec3(1.),vec3(.59,.69,.76),stoneWet);
  `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.68,stoneWet*.45);`)},e.customProgramCacheKey=()=>"island-shore-slate-v1",e}var ri=Object.freeze([1.6,1,.18,-.5,-1.2,-1.95,-2.77,2.58].map((i,e)=>Object.freeze({x:Math.cos(i)*11.9,z:Math.sin(i)*(e===0?7.5:8.4)}))),iE=1.28;function NT(){let i=!1,e=!1,t=0,n=new Set;function r(){return{running:i,finished:e,seconds:t,count:n.size,total:ri.length,collected:[...n]}}return{isRunning:()=>i,start(){return i=!0,e=!1,t=0,n.clear(),r()},restore(s){let{seconds:o,collected:a}=s??{};if(!Number.isFinite(o)||o<0||!Array.isArray(a)||a.length>ri.length||new Set(a).size!==a.length||a.some(c=>!Number.isInteger(c)||c<0||c>=ri.length))return null;t=o,n.clear();for(let c of a)n.add(c);return e=n.size===ri.length,i=!e,r()},stop(){return i=!1,e=!1,r()},snapshot:r,step(s,o){let a=[];return i?(t+=Math.max(0,Math.min(o,.25)),ri.forEach((c,l)=>{!n.has(l)&&Math.hypot(c.x-s.x,c.z-s.z)<iE&&(n.add(l),a.push(l))}),n.size===ri.length&&(i=!1,e=!0),{state:r(),pickups:a}):{state:r(),pickups:a}}}}function md(i,e,t,n=!1,r=!1){let s=[],o=[],a=[];for(let l=0;l<=i;l++)for(let h=0;h<=e;h++)if(s.push(...t(l/i,h/e)),o.push(h/e,l/i),l<i&&h<e){let u=l*(e+1)+h;n?a.push(u,u+e+1,u+1,u+1,u+e+1,u+e+2):((!r||l>0)&&a.push(u,u+1,u+e+1),(!r||l<i-1)&&a.push(u+1,u+e+2,u+e+1))}let c=new Ke;return c.setAttribute("position",new me(s,3)),c.setAttribute("uv",new me(o,2)),c.setIndex(a),c.computeVertexNormals(),c}var Ol=md(6,2,(i,e)=>{let t=e*2-1,n=i===1?0:Math.sin(i*Math.PI),r=n**.78*(.565-.085*i);return[t*r,i*1.8-.9,.145*(1-t*t)*n+.069*Math.sin(i*Math.PI*1.5)]},!1,!0),_0=md(6,2,(i,e)=>{let t=e*2-1,n=i===1?0:Math.sin(i*Math.PI),r=n**.88*(.55-.16*i),s=n*(.13*(1-t*t)+.044*t*Math.sin(i*Math.PI*2));return[t*r,i*1.86-.93,s-.075*i*i]},!1,!0),Fl=md(5,2,(i,e)=>{let t=e*2-1;return[t*Math.sin(i*Math.PI)**.7*.4,.1*i*i+.045*(1-t*t)*Math.sin(i*Math.PI),i]},!0),Bl=(()=>{let i=[],e=[],t=Fl.attributes.position;for(let r=0;r<5;r++){let s=r/5*Math.PI*2,o=i.length/3;for(let a=0;a<t.count;a++){let c=t.getX(a)*.075,l=t.getZ(a)*.075;i.push(c*Math.cos(s)+l*Math.sin(s),t.getY(a)*.075,c*-Math.sin(s)+l*Math.cos(s))}for(let a of Fl.index.array)e.push(o+a)}let n=new Ke;return n.setAttribute("position",new me(i,3)),n.setIndex(e),n.computeVertexNormals(),n})();var gd=7,xd=.15,rE=[{name:"slab",uvOffset:[.03,.21],planes:[[.22,1,-.12,.61],[.14,-1,.11,.71],[.92,.22,.37,.79],[-.73,.13,-.63,.83]]},{name:"crest",uvOffset:[.41,.04],planes:[[-.48,.81,.29,.74],[.55,.68,-.48,.82],[.84,.3,.15,.77],[-.1,-1,-.13,.8]]},{name:"shoulders",uvOffset:[.66,.45],planes:[[.56,.85,.17,.66],[-.52,.88,.13,.7],[.32,.4,1,.76],[.15,-1,-.22,.76]]}].map(({name:i,uvOffset:e,planes:t})=>({name:i,uvOffset:e,planes:t.map(([n,r,s,o])=>({axis:new L(n,r,s).normalize(),depth:o}))}));function sE(i,e){let t=Math.max(0,xd-Math.abs(i-e))/xd;return Math.min(i,e)-t*t*xd*.25}function oE(i){let{position:e,normal:t}=i.attributes,n=new Map,r=new L;for(let s=0;s<e.count;s++){let o=[e.getX(s),e.getY(s),e.getZ(s)].join(","),a=n.get(o)??{members:[],average:new L};a.members.push(s),a.average.add(r.fromBufferAttribute(t,s)),n.set(o,a)}for(let{members:s,average:o}of n.values())if(!(s.length<2)){o.normalize();for(let a of s)t.setXYZ(a,o.x,o.y,o.z)}}function y0(){return rE.map(({name:i,planes:e,uvOffset:[t,n]},r)=>{let s=new jt(2,2,2,gd,gd,gd),{position:o,normal:a,uv:c}=s.attributes,l=new L,h=new L;for(let u=0;u<o.count;u++){l.fromBufferAttribute(o,u).normalize();let{x:f,y:d,z:m}=l,x=.975+.04*Math.sin(4.1*f+2.6*d+r)*Math.cos(3.4*m-d)+.02*Math.sin(8.2*m+3.1*f-r);for(let{axis:T,depth:M}of e){let w=T.dot(l);w>0&&(x=sE(x,M/w))}h.copy(l).multiplyScalar(x),o.setXYZ(u,h.x,h.y,h.z);let g=a.getX(u),p=a.getY(u),E=a.getZ(u),_=g?-g*h.z:p?h.x:E*h.x,v=p?-p*h.z:h.y;c.setXY(u,t+(_+1)*.5,n+(v+1)*.5)}return s.clearGroups(),s.computeVertexNormals(),oE(s),{name:i,geometry:s}})}function v0({texture:i=null,rotation:e=0}={}){let t=!!i;return new cn({side:kt,depthWrite:!1,uniforms:{skyTime:{value:0},skyMap:{value:i},skyRotation:{value:e}},vertexShader:`varying vec3 vWorld;
      void main(){
        vWorld=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_Position.z=gl_Position.w;
      }`,fragmentShader:`varying vec3 vWorld;uniform float skyTime;
      ${t?"uniform sampler2D skyMap;uniform float skyRotation;":`
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}`}
      void main(){vec3 d=normalize(vWorld-cameraPosition);vec3 col;
      ${t?`
        float angle=-skyRotation;
        vec3 direction=vec3(cos(angle)*d.x+sin(angle)*d.z,d.y,-sin(angle)*d.x+cos(angle)*d.z);
        vec2 uv=vec2(atan(direction.z,direction.x)/6.2831853+.5,asin(clamp(direction.y,-1.,1.))/3.1415927+.5);
        col=texture2D(skyMap,uv).rgb;
      `:`
        float h=max(d.y,0.);col=mix(vec3(.78,.87,.89),vec3(.29,.54,.76),pow(h,.48));
        vec3 sunDir=normalize(vec3(-.58,.72,.4));float sunlight=max(dot(d,sunDir),0.);col+=vec3(1.,.77,.48)*pow(sunlight,180.)*.55;
        vec2 p=d.xz/max(.14,d.y)*2.3+vec2(skyTime*.003,skyTime*.001);
        float n=noise(p)*.57+noise(p*2.04)*.28+noise(p*4.1)*.15;
        float cloud=smoothstep(.53,.73,n)*smoothstep(.03,.22,d.y);col=mix(col,vec3(.96,.96,.92),cloud*.9);
      `}
      float haze=1.-smoothstep(0.,.12,max(d.y,0.));
      col=mix(col,vec3(.72,.83,.85),haze);
      gl_FragColor=vec4(col,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})}var aE=[{center:[-105,-120],size:[36,22],turn:.35,phase:.6,hills:[[-.32,.12,13,.4,.42],[.3,-.14,10,.38,.47],[-.61,-.28,6,.25,.38]]},{center:[115,80],size:[46,31],turn:-.22,phase:2.48,hills:[[-.27,.29,11.6,.37,.34],[.17,-.17,9.7,.33,.34],[.46,-.41,7.1,.3,.3]]},{center:[80,-150],size:[32,23],turn:-.4,phase:4.2,hills:[[-.39,-.24,9,.38,.47],[.18,.14,13,.42,.45],[.57,-.12,5,.25,.31]]}],zl=64,M0=18,Hl=Je.smoothstep;function E0(i,e,t,n,r){let s=0,o=0;for(let[c,l,h,u,f]of r){let d=(i-c)/u,m=(e-l)/f,x=h*Math.exp(-(d*d+m*m));s+=x,o=Math.max(o,x)}let a=.46*Math.sin(i*19+e*8+n)*Math.cos(e*17-i*6)+.2*Math.sin(e*35+i*13);return Ir-.72+.92*(1-Hl(t,.72,1))+(1-Hl(t,.5,1))*(1.45+.86*o+.14*s+a)}function cE({size:[i,e],phase:t,hills:n}){let r=[0,E0(0,0,0,t,n),0],s=[],o=(x,g)=>1+(x-1)*zl+g%zl;for(let x=1;x<=M0;x++){let g=x/M0;for(let p=0;p<zl;p++){let E=p/zl*Math.PI*2,_=1+.15*Math.sin(E*3+t)+.09*Math.cos(E*5-t)+.035*Math.sin(E*9+t),v=Math.cos(E)*g*_,T=Math.sin(E)*g*_;r.push(v*i,E0(v,T,g,t,n),T*e);let M=o(x,p),w=o(x,p+1);if(x===1)s.push(0,w,M);else{let S=o(x-1,p),b=o(x-1,p+1);s.push(S,b,M,b,w,M)}}}let a=new Ke;a.setAttribute("position",new me(r,3)),a.setIndex(s),a.computeVertexNormals();let c=a.getAttribute("normal"),l=new Ye(5465180),h=new Ye(7832699),u=new Ye(8423050),f=new Ye(9344660),d=new Ye,m=[];for(let x=0;x<c.count;x++){let g=r[x*3],p=r[x*3+1]-Ir,E=r[x*3+2],_=.5+.32*Math.sin(g*.42+E*.18+t)+.18*Math.sin(g*.68-E*.59),v=Hl(1-c.getY(x),.1+_*.1,.42),T=1-Hl(p,.2,1.43+_*.66);d.copy(l).lerp(h,.24+_*.52).lerp(u,v*.8).lerp(f,T*.85),m.push(d.r,d.g,d.b)}return a.setAttribute("color",new me(m,3)),a}function b0(i){let e=new dt({vertexColors:!0,roughness:1});for(let t of aE){let n=new ft(cE(t),e);n.name="distant-coastal-island",n.position.set(t.center[0],0,t.center[1]),n.rotation.y=t.turn,i.add(n)}}function kl(i,e,{Generator:t=_s}={}){let n=i.setRenderTarget,r=i.getRenderTarget(),s=i.getActiveCubeFace(),o=i.getActiveMipmapLevel(),a=i.xr.enabled,c=new Set,l=new Map,h,u,f;i.setRenderTarget=function(d,...m){if(d&&d!==r&&!l.has(d)){let x=()=>c.delete(d);l.set(d,x),c.add(d),d.addEventListener("dispose",x)}return n.call(this,d,...m)};try{h=new t(i),u=h.fromEquirectangular(e)}catch(d){f=d}finally{i.setRenderTarget=n;let d=m=>{try{m()}catch(x){f??=x}};if(d(()=>h?.dispose()),f){for(let m of c)d(()=>m.dispose());d(()=>n.call(i,r,s,o)),i.xr.enabled=a}for(let[m,x]of l)m.removeEventListener("dispose",x);c.clear(),l.clear()}if(f)throw f;return u}var S0=([i,e,t])=>[[i,e],[e,t],[t,i]],Ko=(i,e)=>i<e?i+":"+e:e+":"+i;function w0({positions:i,uvs:e,indices:t,rimSize:n,sampleHeight:r,detail:s}){let{minX:o,maxX:a,minZ:c,maxZ:l,divisions:h}=s,u=new Set,f=new Map,d=P=>[t[P],t[P+1],t[P+2]];for(let P=0;P<t.length;P+=3){let D=d(P),N=D.map(F=>i[F*3]),B=D.map(F=>i[F*3+2]);if(!(Math.max(...N)<o||Math.min(...N)>a||Math.max(...B)<c||Math.min(...B)>l)){u.add(P);for(let[F,X]of S0(D)){let H=Ko(F,X),G=f.get(H);G?G.interior=!0:f.set(H,{interior:!1,points:null})}}}if(!u.size)return null;let m=i.length/3,x=[],g=[];function p(P,D,N,B,F,X){let H=1-B-F,G=(k,ke,Ue)=>k[P*ke+Ue]*H+k[D*ke+Ue]*B+k[N*ke+Ue]*F,K=G(i,3,0),de=G(i,3,2),xe=m+x.length/3;return x.push(K,X?r(K,de):G(i,3,1),de),g.push(G(e,2,0),G(e,2,1)),xe}function E(P,D){let N=f.get(Ko(P,D));if(!N)return[P,D];if(!N.points){let B=Math.min(P,D),F=Math.max(P,D),X=[B];for(let H=1;H<h;H++)X.push(p(B,F,B,H/h,0,N.interior));X.push(F),N.points=X}return P<D?N.points:N.points.slice().reverse()}function _([P,D,N]){let B=E(P,D),F=E(P,N),X=E(D,N),H=[],G=[];for(let K=0;K<=h;K++){let de=[];for(let xe=0;xe<=h-K;xe++)K===0?de.push(F[xe]):xe===0?de.push(B[K]):K+xe===h?de.push(X[xe]):de.push(p(P,D,N,K/h,xe/h,!0));H.push(de)}for(let K=0;K<h;K++)for(let de=0;de<h-K;de++){let xe=H[K+1],k=H[K];G.push(k[de],xe[de],k[de+1]),de<h-K-1&&G.push(xe[de],xe[de+1],k[de+1])}return G}function v(P){let[D,N,B]=P;if(!f.has(Ko(D,N))&&!f.has(Ko(N,B))&&!f.has(Ko(B,D)))return null;let F=S0(P).flatMap(([G,K])=>E(G,K).slice(0,-1)),X=p(D,N,B,1/3,1/3,!1),H=[];for(let G=0;G<F.length;G++)H.push(X,F[G],F[(G+1)%F.length]);return H}let T=new Map,M=[];for(let P=0;P<t.length;P+=3){let D=d(P),N=u.has(P)?_(D):v(D);N&&T.set(P,[M.length,M.length+N.length]),M.push(...N||D)}let w=x.length/3,S=m-n;function b(P){return P<S?P:P<m?P+w:P-n}function y(P,D,N){let B=new Float32Array(P.length+D.length),F=S*N;return B.set(P.subarray(0,F)),B.set(D,F),B.set(P.subarray(F),F+D.length),B}let A=m+w>65535?Uint32Array:Uint16Array;return{positions:y(i,x,3),uvs:y(e,g,2),indices:A.from(M,b),ranges:T,remap:b}}function T0({radiusX:i,radiusZ:e,segments:t=160,rings:n=56,coastRadius:r,sampleHeight:s,detail:o}){let a=t+1,c=new Float32Array((n+1)*a*3),l=new Float32Array((n+1)*a*2),h=(n+1)*a>65535?Uint32Array:Uint16Array,u=new h(n*t*6),f=Math.PI*2;for(let M=0;M<=n;M++)for(let w=0;w<=t;w++){let S=w/t*f,b=M/n*r(S),y=Math.cos(S)*i*b,A=-Math.sin(S)*e*b,P=M*a+w;c.set([y,s(y,A),A],P*3),l.set([y/3,A/3],P*2),w<t&&M<n&&u.set([P,P+a,P+1,P+1,P+a,P+a+1],(M*t+w)*6)}let d=o?w0({positions:c,uvs:l,indices:u,rimSize:a,sampleHeight:s,detail:o}):null,m=d?.positions??c,x=d?.uvs??l,g=d?.indices??u,p=d?.remap??(M=>M),E=d?.ranges;function _(M,w,S,b,y){S*=3,b*=3,y*=3;let A=m[S],P=m[S+2],D=m[b],N=m[b+2],B=m[y],F=m[y+2],X=(N-F)*(A-B)+(B-D)*(P-F);if(Math.abs(X)<1e-12)return null;let H=((N-F)*(M-B)+(B-D)*(w-F))/X,G=((F-P)*(M-B)+(A-B)*(w-F))/X,K=1-H-G;return Math.min(H,G,K)>=-1e-7?H*m[S+1]+G*m[b+1]+K*m[y+1]:null}function v(M,w,S){let b=E?.get(S);if(!b)return _(M,w,p(u[S]),p(u[S+1]),p(u[S+2]));for(let y=b[0];y<b[1];y+=3){let A=_(M,w,g[y],g[y+1],g[y+2]);if(A!==null)return A}return null}function T(M,w){let S=(Math.atan2(-w/e,M/i)+f)%f,b=Math.floor(S/f*t),y=Math.min(n-1,Math.floor(Math.hypot(M/i,w/e)/r(S)*n));for(let A of[0,-1,1])for(let P of[0,-1,1]){let D=(b+A+t)%t,N=y+P;if(N<0||N>=n)continue;let B=(N*t+D)*6,F=v(M,w,B);if(F!==null)return F;let X=v(M,w,B+3);if(X!==null)return X}return s(M,w)}return{positions:m,uvs:x,indices:g,height:T}}var jo=.19,lE=[{x:wr.x,z:wr.z,r:ni+.12},...ri.map(i=>({...i,r:.65})),...vs.map(i=>({...i,r:.5}))],A0=(i,e,t)=>!hm(i,e,.15)&&As(i,e,jo)&&Vl(i,e,jo,t)&&Vl(i,e,jo,lE);function hE(){let i=[],e=[],t=[],n=[],r=[];for(let o=0;o<5;o++){let a=o*2.399963,c=Math.cos(a),l=Math.sin(a),h=[.19,.23,.16,.21,.18][o],u=[.035,.045,.06,.04,.055][o],f=.012+o%2*.006,d=i.length/3;for(let m=0;m<=4;m++)for(let x=0;x<2;x++){let g=m/4,p=(.011+o%2*.002)*Math.pow(1-g,.8),E=(x*2-1)*p,_=f+u*g*g;i.push(c*E+l*_,h*g,-l*E+c*_),t.push(x,g);let v=.58+.42*Math.sqrt(g);if(e.push(v*.95,v,v*.97),m||r.push(i.length/3-1),m<4&&!x){let T=d+m*2;n.push(T,T+1,T+2),m<3&&n.push(T+1,T+3,T+2)}}}let s=new Ke;return s.setAttribute("position",new me(i,3)),s.setAttribute("color",new me(e,3)),s.setAttribute("uv",new me(t,2)),s.setIndex(n),s.computeVertexNormals(),s.userData.rootVertices=r,s}function uE({height:i,obstacles:e=[]}={}){let t=An(7349),n=[];for(let r=.7;r<=10;r+=.36)for(let s=-21;s<=-.5;s+=.36){let o=s+(t()-.5)*.25,a=r+(t()-.5)*.25,c=cd(o,a);Il(o,a)<.6||c<.14||c>.75||!A0(o,a,e)||t()>.74||n.push({x:o,z:a,y:i(o,a),angle:t()*Math.PI*2,scale:.38+t()*.3,verge:!0})}return n}function dE({height:i,obstacles:e=[],baseGrass:t=[]}){let n=[];for(let[a,c]of[["work",4337],["garden",6173]]){let l=An(c),h=ii[a].entry,u=[];for(let f=-2.75;f<=2.75;f+=.24)for(let d=-3.65;d<=3.65;d+=.24){let m=h.x+d+(l()-.5)*.16,x=h.z+f+(l()-.5)*.16;if(Math.hypot((m-h.x)/3.65,(x-h.z)/2.75)>1||!A0(m,x,e))continue;let g=i(m,x);g>=.34||!_d(m,x,.8)||t.some(p=>Math.hypot(m-p.x,x-p.z)<.16)||l()>.82||u.push({x:m,z:x,y:g,angle:l()*Math.PI*2,scale:.43+l()*.3,rank:l()})}u.sort((f,d)=>f.rank-d.rank),n.push(...u.slice(0,36).map(({rank:f,...d})=>d))}return n}function R0({scene:i,material:e,height:t,baseGrass:n,obstacles:r=[]}){let s=An(9374),o=uE({height:t,obstacles:r}),a=dE({height:t,obstacles:r,baseGrass:n}),c=[...n,...o,...a];for(let M=c.length-1;M>0;M--){let w=Math.floor(s()*(M+1));[c[M],c[w]]=[c[w],c[M]]}let l=hE();e.vertexColors=!0,e.needsUpdate=!0;let h=new Ft(l,e,c.length),u=new Ze,f=new Ze,d=new L,m=new L,x=new L,g=new L,p=new L,E=new vt,_=new L,v=new Ye,T=l.attributes.position;for(let[M,w]of c.entries()){let S=(t(w.x+.04,w.z)-t(w.x-.04,w.z))/.08,b=(t(w.x,w.z+.04)-t(w.x,w.z-.04))/.08;x.set(-S,1,-b).normalize(),g.set(Math.sin(w.angle),S*Math.sin(w.angle)+b*Math.cos(w.angle),Math.cos(w.angle)).normalize(),p.crossVectors(x,g).normalize(),g.crossVectors(p,x).normalize(),E.setFromRotationMatrix(f.makeBasis(p,x,g)),d.set(w.x,t(w.x,w.z),w.z),m.setScalar(w.scale),u.compose(d,E,m);let y=1/0;for(let P of l.userData.rootVertices)_.fromBufferAttribute(T,P).applyMatrix4(u),y=Math.min(y,t(_.x,_.z)-_.y-.006);d.y+=y,u.setPosition(d),h.setMatrixAt(M,u);let A=.87+s()*.13;v.setRGB(A*.97,A,A*.99),h.setColorAt(M,v)}return h.name="meadow-grass-blades",h.receiveShadow=!0,h.castShadow=!1,h.instanceMatrix.needsUpdate=!0,h.instanceColor.needsUpdate=!0,h.computeBoundingSphere(),h.boundingSphere&&(h.boundingSphere.radius+=.06),h.userData.grass={tuftBlades:5,base:n.length,verge:o.length,entryVerge:a.length,total:c.length,trianglesPerTuft:l.index.count/3},i.add(h),h}var Rn=(i,e,t)=>Je.smoothstep(t,i,e);function C0(i,e){let t=Math.sqrt((i/11.2)**2+(e/7.02)**2),n=Math.sqrt((i/21.8)**2+(e/15.55)**2),r=Rn(.15,.29,Math.abs(t-1))*Rn(.09,.18,Math.abs(n-1));for(let[c,l,h]of[[-7,-3.25,4.6],[5.25,-4.05,4.9],[5.7,4.5,4.3],[-1.7,.8,3.2],[20,-2.5,3.7],[-19,1.5,3.8],[0,-15,4.2],[7,12,4.8],[18.2,2.8,2.3]])r*=Rn(h,h+1.7,Math.hypot(i-c,e-l));let s=Math.sqrt((i/Jt.radiusX)**2+(e/Jt.radiusZ)**2);r*=1-Rn(.83,.93,s);let o=Rn(10.5,11.5,Math.abs(i)),a=Rn(6.5,7.5,Math.abs(e));return r*=1-o*(1-Rn(1.6,2.6,Math.abs(e))),r*=1-a*(1-Rn(1.6,2.6,Math.abs(i))),.28+r*(.18+.26*Math.sin(i*.29+e*.21)**2+.18*Math.cos(e*.48-i*.13)**2)-a0(i,e)}function P0(i,e,t=0){let n=Math.atan2(-e/Jt.radiusZ,i/Jt.radiusX);return Math.hypot(i/Jt.radiusX,e/Jt.radiusZ)+t/Math.min(Jt.radiusX,Jt.radiusZ)<$o(n)*.925}var fE;function I0(){return fE??=T0({radiusX:Jt.radiusX,radiusZ:Jt.radiusZ,segments:Xi,coastRadius:$o,sampleHeight:C0,detail:s0})}function qi(i,e){return I0().height(i,e)}function g2({scene:i,material:e,C:t,coastalTime:n}){let{positions:r,uvs:s,indices:o}=I0(),a=new Ke;a.setAttribute("position",new pt(r,3)),a.setAttribute("uv",new pt(s,2)),a.setIndex(new pt(o,1)),a.computeVertexNormals();let c=new ft(a,e(t.ground));c.name="rolling-grass-terrain",c.receiveShadow=!0,i.add(c);let l=e(t.sand);m0(c.material,l);let h=new ft(f0(a),g0(l,n));return h.name="sloping-coastal-sand",h.receiveShadow=!0,i.add(h),c}var pE=new zt(.12,1,1,8,1),Gl=8,mE=2;function x2({x:i,z:e,scale:t,color:n,bark:r,leafMaterial:s,blossom:o=!1,blossomMaterial:a,polish:c=0,scene:l}){let h=Math.round((i+80)*193+(e+80)*547),u=An(h),f=An(h^1541459225),d=new _t;d.position.set(i,qi(i,e)-.12,e),d.scale.setScalar(t),d.userData.cameraObstacle=!0,d.name="branching-tree",l.add(d),c=Je.clamp(c,0,1),d.userData.landscapePolish=c;let m=new Ze,x=new vt,g=new L(0,1,0),p=new L,E=new L,_=new L,v=new L(0,0,1),T=new vt,M=new vt,w=new Ft(pE,r,1+Gl*(1+mE));w.name="tree-limbs",w.castShadow=w.receiveShadow=!0,w.userData.fullCount=w.count,w.userData.primaryCount=1+Gl,d.add(w);function S(B,F,X,H){p.copy(F).add(X).multiplyScalar(.5);let G=X.clone().sub(F);x.setFromUnitVectors(g,G.clone().normalize()),E.set(H,G.length(),H*.86),m.compose(p,x,E),w.setMatrixAt(B,m)}S(0,new L(0,0,0),new L(.08,2.8,.03),.12);let b=[],y=[];for(let B=0;B<Gl;B++){let F=B*2.399+u()*.4,X=.45+u()*.52,H=1.95+u()*1.1,G=new L(.05,1.2+B*.09,0),K=new L(Math.cos(F)*X,H,Math.sin(F)*X),de=.035+u()*.03;S(B+1,G,K,de),b.push(K);for(let xe of[-1,1]){let k=G.clone().lerp(K,.66+f()*.17),ke=F+xe*(.64+f()*.48),Ue=.22+f()*.24,Q=K.clone().add(new L(Math.cos(ke)*Ue,.1+f()*.29,Math.sin(ke)*Ue));S(1+Gl+y.length,k,Q,de*(.34+f()*.12)),y.push({root:k,tip:Q})}}let A=s||new dt({color:n,roughness:.94}),P=520,D=new Ft(_0,A,P);D.castShadow=D.receiveShadow=!0,D.name="individual-foliage";let N=new Ye;for(let B=0;B<P;B++){let F=y[B%y.length],X=u()*Math.PI*2,H=Math.cbrt(u())*.31,G=u()*2-1,K=Math.sqrt(1-G*G)*H;p.copy(F.root).lerp(F.tip,.4+.6*f()),p.x+=Math.cos(X)*K,p.y+=G*H*.78,p.z+=Math.sin(X)*K;let de=u(),xe=u(),k=u();if(x.setFromEuler(new $t(.7+de*1,xe*6,k*1.5)),c>0){let te=Math.sqrt(1-G*G)*.8;_.set(Math.cos(X)*te,.28+G*.55+de*.12,Math.sin(X)*te).normalize(),T.setFromUnitVectors(v,_).multiply(M.setFromAxisAngle(v,xe*Math.PI*2)),x.slerp(T,c)}let ke=(.115+u()*.05)*(1+.1*c);E.set(ke*1.15,ke*.95,ke*.75),m.compose(p,x,E),D.setMatrixAt(B,m);let Ue=.86+.14*Rn(1.55,3.45,p.y),Q=.87+.13*Rn(0,.31,H);if(N.setRGB(.7+u()*.35,.8+u()*.2,.65+u()*.3).multiplyScalar(Ue*Q),c>0){let te=(.78+.22*Rn(1.6,3.3,p.y))*(.82+.18*Rn(.04,.31,H));N.lerp(new Ye(te*.91,te,te*.96),c)}D.setColorAt(B,N)}if(o){let B=a?a.clone():new dt({color:15265268,roughness:.9});B.side=Rt;let F=new Ft(Bl,B,36);F.name="tree-blossoms",F.userData.fullCount=36;for(let X=0;X<36;X++){let H=b[X%b.length],G=u()*Math.PI*2;p.set(H.x+Math.cos(G)*.36,H.y+.12+u()*.23,H.z+Math.sin(G)*.36),x.setFromEuler(new $t(.3+u()*.6,G,(u()-.5)*.8)),E.setScalar(.8+u()*.35),m.compose(p,x,E),F.setMatrixAt(X,m)}F.instanceMatrix.needsUpdate=!0,F.computeBoundingSphere(),d.add(F)}return w.instanceMatrix.needsUpdate=!0,D.instanceMatrix.needsUpdate=!0,D.instanceColor.needsUpdate=!0,d.add(D),d}function _2({scene:i,renderer:e,daylight:t={}}){let n=v0({texture:t.skyTexture,rotation:t.rotation});t.skyTexture&&i.background===t.skyTexture&&(i.background=null);let r=new ft(new Ht(420,32,18),n);r.name="natural-sky",r.frustumCulled=!1,r.renderOrder=10,i.add(r);let s=document.createElement("canvas");s.width=512,s.height=256;let o=s.getContext("2d"),a=o.createLinearGradient(0,0,0,256);a.addColorStop(0,"#6d9ec2"),a.addColorStop(.48,"#e1e7dd"),a.addColorStop(.53,"#94ab8e"),a.addColorStop(1,"#536b52"),o.fillStyle=a,o.fillRect(0,0,512,256);let c=new mn(s);c.mapping=Mi,c.colorSpace=At;let l=null;try{t.environmentReady||(l=kl(e,c),i.environment=l.texture)}catch(x){throw c.dispose(),x}let h=new cn({uniforms:{time:{value:0},skyMap:{value:t.skyTexture||c},skyRotation:{value:t.rotation||0}},vertexShader:"uniform float time;varying vec3 vWorld;varying vec3 vNormal;void main(){vec3 p=position;float a=p.x*.28+p.y*.19+time*.6,b=p.x*.67-p.y*.41+time*.9;p.z+=sin(a)*.06+sin(b)*.025;vec3 normalLocal=normalize(vec3(-cos(a)*.0168-cos(b)*.01675,-cos(a)*.0114+cos(b)*.01025,1.));vNormal=normalize(mat3(modelMatrix)*normalLocal);vWorld=(modelMatrix*vec4(p,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}",fragmentShader:`
    uniform float time;
    uniform sampler2D skyMap;
    uniform float skyRotation;
    varying vec3 vWorld;
    varying vec3 vNormal;
    ${Nl}
    ${fd}
    void main(){
      vec3 eye=normalize(cameraPosition-vWorld);
      float w1=vWorld.x*.51+vWorld.z*.33+time*.75,w2=vWorld.x*1.15-vWorld.z*.72+time*1.2;
      float w3=vWorld.x*2.37+vWorld.z*1.94-time*1.8,w4=vWorld.x*.22-vWorld.z*.49-time*.4;
      vec3 n=normalize(vNormal+vec3(sin(w1)*.015+sin(w2)*.008+sin(w3)*.004+sin(w4)*.009,0.,cos(w1)*.010-cos(w2)*.005+cos(w3)*.003-cos(w4)*.015));
      float fresnel=pow(1.-max(dot(eye,n),0.),3.);
      vec3 color=vec3(.035,.18,.24);
      float a=0.;
      vec2 shoreOffset=vec2(1.,32.);
      vec2 normalizedWater=vWorld.xz/shoreScale;
      float radiusSquared=dot(normalizedWater,normalizedWater);
      // Keep nearby derivative samples on the full path at the boundary.
      if(radiusSquared<=${h0**2}+fwidth(radiusSquared)){
        a=shoreAngle(vWorld.xz);
        float r=shoreRatio(vWorld.xz,a),width=shoreWidth(a);
        shoreOffset=shoreWaterOffset(vWorld.xz,a,r,width);
        float shoal=smoothstep(-.014,0.,shoreOffset.x)*(1.-smoothstep(.008,.067,shoreOffset.x));
        float deep=smoothstep(1.22,${ud},r);
        color=mix(mix(vec3(.10,.31,.27),vec3(.19,.39,.39),shoal),color,deep);
      }
      vec3 reflection=reflect(-eye,n);
      float angle=-skyRotation;
      reflection=vec3(cos(angle)*reflection.x+sin(angle)*reflection.z,reflection.y,-sin(angle)*reflection.x+cos(angle)*reflection.z);
      vec2 skyUV=vec2(atan(reflection.z,reflection.x)/6.2831853+.5,asin(clamp(reflection.y,-1.,1.))/3.1415927+.5);
      vec3 skyColor=texture2D(skyMap,skyUV,3.).rgb;
      color=mix(color,skyColor,(.08+.82*fresnel));
      vec3 light=normalize(vec3(-.58,.72,.4));
      float sparkle=pow(max(dot(reflect(-light,n),eye),0.),85.);
      color+=vec3(1.,.88,.67)*sparkle*.6;
      // Filter thin foam at a distance. Positive time moves crests toward
      // smaller stations; the cove and headlands break up each wavefront.
      float waveDetail=shoreWaveDetail(shoreOffset.y);
      float shoaling=smoothstep(-.01,.004,shoreOffset.x)*(1.-smoothstep(.071,.153,shoreOffset.x));
      if(shoaling*waveDetail>.001){
        float bend=shoreWaveBend(a);
        float phase=shoreWavePhase(shoreOffset.y,bend,time);
        float swell=sin(phase);
        float breakOnShallows=1.-smoothstep(.021,.082,shoreOffset.x);
        float windVariation=.72+.28*sin(a*13.+shoreOffset.x*19.);
        color+=vec3(.029,.045,.053)*swell*shoaling*waveDetail*windVariation;
        float foam=shoreWaveFoam(a,phase,bend,time)*shoaling*breakOnShallows*waveDetail;
        color=mix(color,vec3(.70,.87,.92),foam*.47);
      }
      float mist=smoothstep(80.,290.,length(vWorld.xz));
      color=mix(color,vec3(.72,.83,.85),mist);
      gl_FragColor=vec4(color,1.);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`}),u=new ft(new wn(800,800,160,160),h);u.name="animated-coastal-water",u.rotation.x=-Math.PI/2,u.position.y=Ir,i.add(u),b0(i);let f=new _t;f.name="distant-gulls",i.add(f);let d=new dt({color:16118244,roughness:.85,side:Rt});for(let x=0;x<5;x++){let g=new _t;for(let p of[-1,1]){let E=new Ke;E.setAttribute("position",new me([0,0,0,p*.75,.18,-.13,p*.15,0,.14],3)),E.computeVertexNormals();let _=new ft(E,d);_.userData.side=p,g.add(_)}f.add(g)}let m=!1;return{coastalTime:h.uniforms.time,waterReflection:{skyMap:h.uniforms.skyMap,skyRotation:h.uniforms.skyRotation},dispose(){m||(m=!0,c.dispose(),l?.dispose())},update(x,g){h.uniforms.time.value=x,n.uniforms.skyTime.value=x,f.children.forEach((p,E)=>{let _=x*.07+E*1.2;p.position.set(Math.cos(_)*(39+E*2),12+Math.sin(_*2+E),Math.sin(_)*(30+E)),p.rotation.y=-_;for(let v of p.children)v.rotation.z=(g?0:Math.sin(x*2.2+E))*.15*v.userData.side})}}}function y2({scene:i,C:e,material:t,box:n,cylinder:r,house:s,gallery:o,garden:a,obstacles:c,grassMaterial:l}){let h=An(8931),u=new Ct,f=100,d=x0(t(9277572)),m=new _t;m.name="coastal-rocks";let x=y0(),g=x.map(({name:_,geometry:v},T)=>{let M=new Ft(v,d,Math.ceil((f-T)/x.length));return M.name="coastal-rock-"+_,M.castShadow=M.receiveShadow=!0,m.add(M),M});for(let _=0;_<f;_++){let v=(_+h()*.8+.43*Math.sin(_*1.4))/f*Math.PI*2,T=.012+h()*(Jo-.018);u.rotation.set(h(),h()*6,h());let M=.25+h()*.6,w=dd(v,T),S=w.x-Ul.x,b=M*1.68;w.z+b>Ul.z-.2&&Math.abs(S)<Ul.width/2+b&&(w=dd(v+(S<0?-.15:.15),T)),u.position.set(w.x,d0(T)-M*.15,w.z),u.scale.set(M*1.6,M*.75,M),u.updateMatrix(),g[_%x.length].setMatrixAt(Math.floor(_/x.length),u.matrix)}i.add(m);let p=[];for(let _=0;_<7600;_++){let v=(h()-.5)*49,T=(h()-.5)*37;C0(v,T)<.34||c.some(w=>w.r?Math.hypot(v-w.x,T-w.z)<w.r+1:Math.abs(v-w.x)<w.w/2+1&&Math.abs(T-w.z)<w.d/2+1)||p.push({x:v,z:T,y:qi(v,T)-.012})}let E=p.map(_=>({..._,angle:h()*Math.PI*2,scale:.28+h()*.45})).filter(_=>As(_.x,_.z,jo));R0({scene:i,material:l||new dt({color:5469769,roughness:1,side:Rt}),height:qi,baseGrass:E,obstacles:c})}function L0({curve:i,width:e,height:t,steps:n=64,lanes:r=6}){let s=r+1,o=new Float32Array((n+1)*s*3),a=new Float32Array((n+1)*s*2),c=new Uint16Array(n*r*6),l=0;function h(u,f,d){let m=o[u*3],x=o[u*3+2],g=o[f*3],p=o[f*3+2],E=o[d*3],_=o[d*3+2];(p-x)*(E-m)-(g-m)*(_-x)<0&&([f,d]=[d,f]),c.set([u,f,d],l),l+=3}for(let u=0;u<=n;u++){let f=i.getPoint(u/n),d=i.getTangent(u/n);for(let m=0;m<=r;m++){let x=(m/r*2-1)*e/2,g=f.x-d.z*x,p=f.z+d.x*x,E=u*s+m;o.set([g,t(g,p),p],E*3),a.set([g/2,p/2],E*2)}}for(let u=0;u<n;u++)for(let f=0;f<r;f++){let d=u*s+f;h(d,d+1,d+s),h(d+1,d+s+1,d+s)}return{positions:o,uvs:a,indices:c,height:Ri({positions:o,indices:c})}}function Ri({positions:i,indices:e}){let t=new Map,n=.5,r=(f,d)=>f+","+d,s=1/0,o=-1/0,a=1/0,c=-1/0;for(let f=0;f<e.length;f+=3){let d=e[f]*3,m=e[f+1]*3,x=e[f+2]*3,g=Math.min(i[d],i[m],i[x]),p=Math.max(i[d],i[m],i[x]),E=Math.min(i[d+2],i[m+2],i[x+2]),_=Math.max(i[d+2],i[m+2],i[x+2]);s=Math.min(s,g),o=Math.max(o,p),a=Math.min(a,E),c=Math.max(c,_);for(let v=Math.floor(g/n);v<=Math.floor(p/n);v++)for(let T=Math.floor(E/n);T<=Math.floor(_/n);T++){let M=r(v,T);t.has(M)||t.set(M,[]),t.get(M).push(f)}}function l(f,d){if(f<s||f>o||d<a||d>c)return null;let m=t.get(r(Math.floor(f/n),Math.floor(d/n)));if(!m)return null;let x=-1/0;for(let g of m){let p=e[g]*3,E=e[g+1]*3,_=e[g+2]*3,v=i[p],T=i[p+2],M=i[E],w=i[E+2],S=i[_],b=i[_+2],y=(w-b)*(v-S)+(S-M)*(T-b);if(Math.abs(y)<1e-12)continue;let A=((w-b)*(f-S)+(S-M)*(d-b))/y,P=((b-T)*(f-S)+(v-S)*(d-b))/y,D=1-A-P;Math.min(A,P,D)>=-1e-7&&(x=Math.max(x,A*i[p+1]+P*i[E+1]+D*i[_+1]))}return x===-1/0?null:x}let h=new Uint32Array(e.length/3),u=0;return l.contains=(f,d,m=0)=>{if(m<=0)return l(f,d)!==null;if(f+m<s||f-m>o||d+m<a||d-m>c)return!1;u=u+1>>>0,u||(h.fill(0),u=1);let x=m*m;for(let g=Math.floor((f-m)/n);g<=Math.floor((f+m)/n);g++)for(let p=Math.floor((d-m)/n);p<=Math.floor((d+m)/n);p++){let E=t.get(r(g,p));if(E)for(let _ of E){let v=_/3;if(h[v]===u)continue;h[v]=u;let T=e[_]*3,M=e[_+1]*3,w=e[_+2]*3,S=i[T],b=i[T+2],y=i[M],A=i[M+2],P=i[w],D=i[w+2],N=(y-S)*(D-b)-(A-b)*(P-S);if(Math.abs(N)>1e-12){let B=((y-f)*(D-d)-(A-d)*(P-f))/N,F=((P-f)*(b-d)-(D-d)*(S-f))/N,X=1-B-F;if(Math.min(B,F,X)>=-1e-7)return!0}for(let B=0;B<3;B++){let F=e[_+B]*3,X=e[_+(B+1)%3]*3,H=i[X]-i[F],G=i[X+2]-i[F+2],K=Math.max(0,Math.min(1,((f-i[F])*H+(d-i[F+2])*G)/(H*H+G*G||1)));if((f-i[F]-H*K)**2+(d-i[F+2]-G*K)**2<=x)return!0}}}return!1},l}var D0=(i,e,t)=>(t[0]-e[0])*(i[2]-e[1])-(t[1]-e[1])*(i[0]-e[0]),U0=i=>Math.abs(i.reduce((e,t,n)=>{let r=i[(n+1)%i.length];return e+t[0]*r[2]-t[2]*r[0]},0));function gE(i,e,t){let n=[],r=[],s=i.at(-1),o=D0(s,e,t);for(let a of i){let c=D0(a,e,t);if(o>=0!=c>=0){let l=o/(o-c),h=l===0?s:l===1?a:s.map((u,f)=>u+(a[f]-u)*l);n.push(h),r.push(h)}(c>=0?n:r).push(a),s=a,o=c}return{kept:n,cut:r}}function Wl(i,e,t){let{position:n,normal:r,uv:s}=i.attributes,o=Array.from(n.array),a=Array.from(r.array),c=Array.from(s.array),l=Array.from({length:n.count},(p,E)=>{let _=[n.getX(E),n.getY(E),n.getZ(E),r.getX(E),r.getY(E),r.getZ(E),s.getX(E),s.getY(E)];return _.index=E,_}),h=Math.min(...e.map(p=>p[0])),u=Math.max(...e.map(p=>p[0])),f=Math.min(...e.map(p=>p[1])),d=Math.max(...e.map(p=>p[1])),m=[],x=new Map;function g(p){if(p.index!==void 0)return p.index;let E=p.slice(0,3).map(v=>Math.round(v*1e6)).join(",");if(x.has(E))return x.get(E);let _=o.length/3;return o.push(...p.slice(0,3)),a.push(...p.slice(3,6)),c.push(...p.slice(6)),x.set(E,_),_}for(let p=0;p<i.index.count;p+=3){let E=[i.index.getX(p),i.index.getX(p+1),i.index.getX(p+2)],_=E.map(T=>l[T]);if(_.some(T=>Math.abs(T[1]-t)>1e-6)||_.every(T=>T[0]<h)||_.every(T=>T[0]>u)||_.every(T=>T[2]<f)||_.every(T=>T[2]>d)){m.push(...E);continue}let v=[];for(let T=0;T<e.length&&_.length>=3;T++){let{kept:M,cut:w}=gE(_,e[T],e[(T+1)%e.length]);w.length>=3&&v.push(w),_=M}if(_.length<3||U0(_)<1e-9){m.push(...E);continue}for(let T of v)for(let M=1;M<T.length-1;M++){let w=[T[0],T[M],T[M+1]];U0(w)>=1e-9&&m.push(...w.map(g))}}i.setAttribute("position",new me(o,3)),i.setAttribute("normal",new me(a,3)),i.setAttribute("uv",new me(c,2)),i.setIndex(m)}var Kt=.34,yd=.035,Xl,Qo;function Yl(){if(Xl)return Xl;let i=[];for(let[e,t,n,r,s,o]of[["inner",12.4,8.15,10.05,5.87,80],["outer",23,16.7,20.6,14.4,96]]){let a=new Lt;a.absellipse(0,0,t,n,0,Math.PI*2,!1,0);let c=new hr;c.absellipse(0,0,r,s,0,Math.PI*2,!0,0),a.holes.push(c),e==="inner"&&(Qo=a.getPoints(o).filter(h=>h.y<0).map(({x:h,y:u})=>[Math.fround(h),Math.fround(-u)]).sort((h,u)=>h[0]-u[0]));let l=new zn(a,o);l.rotateX(-Math.PI/2),l.translate(0,Kt,0),i.push({id:e,g:l,castShadow:!1})}for(let[e,t,n,r,s]of[["east",17,0,11,2.4],["west",-17,0,11,2.4],["north",0,-11.5,2.4,8.6],["south",0,11.7,2.4,8.6]]){let o=new jt(r,yd,s);o.translate(t,Kt-yd/2,n),i.push({id:e,g:o,castShadow:!0,thickness:yd})}return Xl=i.map(({id:e,g:t,castShadow:n,thickness:r=0})=>{let s=t.attributes.position.array,o=t.attributes.normal.array,a=t.index.array,c=new Float32Array(t.attributes.uv.array.length);for(let h=0;h<s.length/3;h++)c.set([s[h*3]/2,s[h*3+2]/2],h*2);let l={id:e,positions:s,normals:o,uvs:c,indices:a,castShadow:n,thickness:r,height:Ri({positions:s,indices:a})};return t.dispose(),l}),Xl}function N0(i,e){Yl();function t(n){let r=Qo.findIndex(l=>l[0]>=n),[s,o]=Qo[r-1],[a,c]=Qo[r];return[n,o+(c-o)*(n-s)/(a-s)]}return[t(i),...Qo.filter(([n])=>n>i&&n<e),t(e)]}function T2(i,e,t={}){return Yl().map(n=>{let r=new Ke;r.setAttribute("position",new pt(n.positions,3)),r.setAttribute("normal",new pt(n.normals,3)),r.setAttribute("uv",new pt(n.uvs,2)),r.setIndex(new pt(n.indices,1));for(let o of t[n.id]??[])Wl(r,o,Kt);let s=new ft(r,e);return s.name="main-paving-"+n.id,s.castShadow=n.castShadow,s.receiveShadow=!0,s.userData.pavingThickness=n.thickness,i.add(s),s})}function F0(i,e){let t=-1/0;for(let n of Yl()){let r=n.height(i,e);r!==null&&(t=Math.max(t,r))}return t===-1/0?null:t}function O0(i,e,t=0){return Yl().some(n=>n.height.contains(i,e,t))}function A2(i,e){let t=new L;i.updateWorldMatrix(!0,!0),i.traverse(n=>{if(!n.isMesh||n.material!==e)return;let r=n.geometry.attributes.position,s=n.geometry.attributes.uv;if(!(!r||!s)){for(let o=0;o<r.count;o++)t.fromBufferAttribute(r,o).applyMatrix4(n.matrixWorld),s.setXY(o,t.x/2,t.z/2);s.needsUpdate=!0}})}var ql=Object.freeze({garden:{name:"garden-side-rest-area",x:2.3,z:4.4,rx:1.2,rz:1.05},coast:{name:"seaside-bench-rest-pad",x:18.2,z:2.8,rx:1.65,rz:1.65}}),xE=[[18.47,1.16],[19.65,1.16],[20.6,2.58],[20.64,3.05],[20.4,3.72],[20.14,3.97],[19.86,4.04],[19.5,4.04],[19.23,3.99],[19.48,2.59],[19.11,1.85],[18.68,1.43]],vd=new Map;function Md(i){if(vd.has(i))return vd.get(i);let e=ql[i],t=new po(1,48);t.rotateX(-Math.PI/2),t.scale(e.rx,1,e.rz),t.translate(e.x,Kt,e.z);let n=t.attributes.position.array,r=t.index.array;if(i==="coast"){let a=new zn(new Lt(xE.map(([d,m])=>new ue(d,-m))));a.rotateX(-Math.PI/2),a.translate(0,Kt,0);let c=a.attributes.position.array,l=a.index.array,h=n.length/3,u=new Float32Array(n.length+c.length),f=new Uint16Array(r.length+l.length);u.set(n),u.set(c,n.length),f.set(r),f.set(l.map(d=>d+h),r.length),n=u,r=f,a.dispose()}let s=new Float32Array(n.length/3*2);for(let a=0;a<n.length/3;a++)s.set([n[a*3]/2,n[a*3+2]/2],a*2);let o={positions:n,indices:r,uvs:s,height:Ri({positions:n,indices:r})};return t.dispose(),vd.set(i,o),o}function B0(i,e){let t=null;for(let n of Object.keys(ql)){let r=Md(n).height(i,e);r!==null&&(t=Math.max(t??-1/0,r))}return t}function z0(i,e,t=0){return Object.keys(ql).some(n=>Md(n).height.contains(i,e,t))}function I2(i,e,t){let n=ql[e],r=i.getObjectByName(n.name);if(r)return r;if(e==="coast"){let c=t;t=c.clone(),t.onBeforeCompile=c.onBeforeCompile,t.customProgramCacheKey=c.customProgramCacheKey,t.polygonOffset=!0,t.polygonOffsetFactor=-1,t.polygonOffsetUnits=-1}let s=Md(e),o=new Ke;o.setAttribute("position",new pt(s.positions,3)),o.setAttribute("uv",new pt(s.uvs,2)),o.setIndex(new pt(s.indices,1)),o.computeVertexNormals();let a=new ft(o,t);return a.name=n.name,a.receiveShadow=!0,i.add(a),a}var Ed=.08;function bd(i){let{w:e,d:t,corner:n,segments:r}=ii[i].floor;return(r?new zt(e/2-.05,e/2,Ed,r):Pl(e,Ed,t,n)).translate(0,Kt-Ed/2,0)}var _E,H0,k0=new Map;function Zl(){return _E??=Object.entries(ii).map(([i,{x:e,z:t}])=>{let n=bd(i).translate(e,0,t),r=n.attributes.position,s=r.array,o=new Map;for(let u=0;u<r.count;u++)if(Math.abs(r.getY(u)-Kt)<1e-7){let f=r.getX(u),d=r.getZ(u);if(f===e&&d===t)continue;let m=[f,d];o.set(m.join(","),m)}let a=u=>Math.atan2(u[1]-t,u[0]-e),c=[...o.values()].sort((u,f)=>a(u)-a(f));k0.set(i,c),i==="garden"&&(H0=Math.max(...c.map(u=>u[1])));let l=n.index?.array??Uint16Array.from({length:s.length/3},(u,f)=>f),h=Ri({positions:s,indices:l});return n.dispose(),h})}function V0(){return Zl(),H0}function Rs(i){return Zl(),k0.get(i)}function B2(){let i=Rs("about"),e=Rs("work"),t=Rs("garden"),n=Rs("lighthouse"),r=Rs("grove"),s=Rs("observatory");return{main:{inner:[e,t,i],outer:[n,r,s],east:[n],west:[r],north:[s]},connectors:{about:i,work:e,grove:r}}}function G0(i,e){let t=-1/0;for(let n of Zl()){let r=n(i,e);r!==null&&(t=Math.max(t,r))}return t===-1/0?null:t}function W0(i,e,t=0){return Zl().some(n=>n.contains(i,e,t))}function yE(i,e,t,n){let r=n[0]-t[0],s=n[1]-t[1],o=Math.max(0,Math.min(1,((i-t[0])*r+(e-t[1])*s)/(r*r+s*s||1)));return Math.hypot(i-t[0]-r*o,e-t[1]-s*o)}var Sd=lm.map(i=>({...i,curve:new Qt(i.points.map(([e,t])=>new L(e,0,t)))})),vE=Sd.map(i=>({...i,points:i.curve.getPoints(48).map(e=>[e.x,e.z])})),ME,EE=[[6.722,6.99],[6.739,7.13],[6.748,7.29],[6.748,7.4],[6.733,7.57],[6.706,7.7],[6.666,7.81],[6.621,7.913],[6.574,8],[6.505,8.1],[6.413,8.2],[6.294,8.3],[6.162,8.376],[6.01,8.45],[5.899,8.48],[5.802,8.501],[5.658,8.509],[5.517,8.499],[5.397,8.477],[5.288,8.45],[5.156,8.4],[5.033,8.343],[4.958,8.3],[4.796,8.2],[4.648,8.1],[4.505,8],[4.43,7.948],[4.37,7.902],[4.342,7.861],[4.336,7.83],[4.352,7.801],[4.4,7.72],[4.433,7.66]];function bE(){let i=[...N0(4.467,6.705),...EE],e=V0(),t=[];for(let c=0;c<i.length;c++){let l=i[c],h=i[(c+i.length-1)%i.length],u=l[1]>=e,f=h[1]>=e;if(u!==f){let d=(e-h[1])/(l[1]-h[1]);t.push([h[0]+d*(l[0]-h[0]),e])}u&&t.push(l)}let n=new Lt(t.map(([c,l])=>new ue(c,-l))),r=new zn(n).rotateX(-Math.PI/2).translate(0,Kt,0),s=r.attributes.position.array,o=r.index.array,a=new Float32Array(s.length/3*2);for(let c=0;c<s.length/3;c++)a.set([s[c*3]/2,s[c*3+2]/2],c*2);return r.dispose(),{positions:s,uvs:a,indices:o,height:Ri({positions:s,indices:o})}}var wd=()=>ME??=Sd.map(i=>i.key==="garden"?bE():L0({curve:i.curve,width:i.width,height:(e,t)=>Math.max(Kt,qi(e,t)+.02)}));function X0(i,e,t=0){return Vu(i,e,t)&&!vE.some(n=>n.points.some((r,s)=>s&&yE(i,e,n.points[s-1],r)<n.width/2+t))}function _d(i,e,t=0){return W0(i,e,t)||O0(i,e,t)||z0(i,e,t)||wd().some(n=>n.height.contains(i,e,t))}function As(i,e,t=0){return P0(i,e,t)&&Vu(i,e,t)&&!_d(i,e,t)}function q2(i,e){let t=qi(i,e),n=F0(i,e),r=G0(i,e),s=-1/0;for(let o of wd()){let a=o.height(i,e);a!==null&&(s=Math.max(s,a))}return Math.max(t,n??-1/0,s,B0(i,e)??-1/0,r??-1/0)}function Z2(i,e,t={}){return wd().map((n,r)=>{let s=new Ke;s.setAttribute("position",new pt(n.positions,3)),s.setAttribute("uv",new pt(n.uvs,2)),s.setIndex(new pt(n.indices,1)),s.computeVertexNormals();let o=Sd[r].key;t[o]&&Wl(s,t[o],Kt);let a=o==="lighthouse",c=a?SE(e):e,l=new ft(s,c);return l.name=a?"lighthouse-entrance-path":"accessible-entrance-path",l.receiveShadow=!0,i.add(l),l})}function SE(i){let e=i.clone();return e.onBeforeCompile=i.onBeforeCompile,e.customProgramCacheKey=i.customProgramCacheKey,e.polygonOffset=!0,e.polygonOffsetFactor=0,e.polygonOffsetUnits=-168,e}var wE=[0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7,8];function Vl(i,e,t,n){return n.every(r=>{if(r.r)return Math.hypot(i-r.x,e-r.z)>=r.r+t;let s=Math.abs(i-r.x)-r.w/2,o=Math.abs(e-r.z)-r.d/2;return Math.hypot(Math.max(0,s),Math.max(0,o))+Math.min(Math.max(s,o),0)>=t})}function $l(i,e,t,{maxDistance:n=1.5,obstacles:r=[],accept:s=()=>!0}={}){let o=(c,l)=>As(c,l,t)&&Vl(c,l,t,r)&&s(c,l);if(o(i,e))return{x:i,z:e};let a=Math.atan2(e,i);for(let c=.25;c<=n+1e-7;c+=.25)for(let l of wE){let h=a+l*Math.PI/8,u=i+Math.cos(h)*c,f=e+Math.sin(h)*c;if(o(u,f))return{x:u,z:f}}return null}function tA(i,e){let t=[...e,{x:wr.x,z:wr.z,r:ni},{x:Wt.approachX,z:Wt.z,r:ni},...ri.map(a=>({x:a.x,z:a.z,r:.6}))],n=[],r=a=>({maxDistance:a.shrub?1.5:3,accept:(c,l)=>a.shrub||Object.values(ii).every(h=>Math.hypot(Math.max(0,Math.abs(c-h.x)-h.width/2),Math.max(0,Math.abs(l-h.z)-h.depth/2))>=a.scale*1.35)}),s=i.map(a=>$l(a.x,a.z,a.scale*(a.shrub?.4:.38),{...r(a),maxDistance:0,obstacles:t})),o=[...t,...i.flatMap((a,c)=>s[c]&&!a.shrub?[{x:a.x,z:a.z,r:.12*a.scale}]:[])];for(let[a,c]of i.entries()){let l=s[a]||$l(c.x,c.z,c.scale*(c.shrub?.4:.38),{...r(c),obstacles:o});l&&(n.push({...c,...l}),!c.shrub&&!s[a]&&o.push({x:l.x,z:l.z,r:.12*c.scale}))}return n}function Y0(i,e){i.updateWorldMatrix(!0,!0);let t=e.matrixWorld.clone().invert(),n=i.matrixWorld.clone().invert().multiply(e.matrixWorld),r=new L,s=new Ze,o=new Ze,a=new Ze,c=0,l=1/0,h=-1/0;return e.traverse(u=>{let f=u.geometry?.attributes.position;if(!f)return;s.multiplyMatrices(t,u.matrixWorld);let d=u.isInstancedMesh?u.count:1;for(let m=0;m<d;m++){u.isInstancedMesh?(u.getMatrixAt(m,a),o.multiplyMatrices(s,a)):o.copy(s);for(let x=0;x<f.count;x++)r.fromBufferAttribute(f,x).applyMatrix4(o),c=Math.max(c,Math.hypot(r.x,r.y)),l=Math.min(l,r.z),h=Math.max(h,r.z)}}),l===1/0?new Zt:new Zt(new L(-c,-c,l),new L(c,c,h)).applyMatrix4(n)}var q0=new L(0,1,0),Td=[10401247,11774163,12768494,14739950],Z0=[6850172,7574153,8100229,5864567];function $0(i){let e=An(4781),t=[],n=[],r=[],s=(d,m,x)=>new L(d,m,x);function o(d,m,x){let g=m.clone().sub(d);t.push({position:d.clone().lerp(m,.5),rotation:new vt().setFromUnitVectors(q0,g.clone().normalize()),scale:s(x,g.length()+.009,x)})}function a(d,m,x,g){let p=s(Math.cos(m),g,Math.sin(m)).normalize(),E=q0.clone().addScaledVector(p,-p.y).normalize(),_=p.clone().cross(E);n.push({position:d.clone().addScaledVector(p,x/2),rotation:new vt().setFromRotationMatrix(new Ze().makeBasis(_,p,E)),scale:s(x*.56,x/1.8,x*.43),color:Z0[Math.floor(e()*Z0.length)]})}for(let d of[-1,1]){for(let x=0;x<8;x++){let g=s(d*(2.24+(e()-.5)*.18),.885,-1.07+x*.3+(e()-.5)*.1),p=g.clone().add(s((e()-.5)*.14,.32+e()*.23,(e()-.5)*.15)),E=g.clone().lerp(p,.58).add(s((e()-.5)*.07,0,0));o(g,E,.011),o(E,p,.008);for(let T=0;T<2;T++){let M=T===0?g.clone().lerp(E,.62):E.clone().lerp(p,.38),w=e()*Math.PI*2;a(M,w,.23+e()*.12,.3+e()*.43),a(M,w+Math.PI,.21+e()*.15,.34+e()*.35)}let _=4+Math.floor(e()*3),v=Td[Math.floor(e()*Td.length)];for(let T=0;T<_;T++){let M=T*2.4+e()*.75,w=T===0?0:.075+e()*.095,S=p.clone().add(s(Math.cos(M)*w,.02+e()*.095,Math.sin(M)*w));o(p,S,.0055);let b=.81+e()*.61;r.push({position:S,rotation:new vt().setFromEuler(new $t((e()-.5)*.74,M,(e()-.5)*.78)),scale:s(b,b,b),color:e()<.17?Td[3]:v})}}let m=s(d*2.18,.885,.94);for(let x=1;x<=24;x++){let g=x/24,p=g*18,E=.36*(1-Je.smoothstep(g,0,.18)),_=s(d*(1.79+Math.cos(p)*.033+E),.885+g*2.67,.95+Math.sin(p)*.105);if(o(m,_,.014-g*.007),x%3!==0){let v=(d>0?0:Math.PI)+(x%2===0?1:-1)*(.64+e()*1.06);a(_,v,.13+e()*.14,.4+e()*.75)}m=_}}let c=new dt({color:4941403,roughness:.92}),l=new dt({roughness:.87,side:Rt}),h=new dt({roughness:.79,side:Rt}),u=new Ze,f=new Ye;for(let[d,m,x,g]of[["garden-plant-stems",new zt(1,1,1,6,1,!0),c,t],["garden-plant-leaves",Ol,l,n],["garden-plant-blossoms",Bl,h,r]]){let p=new Ft(m,x,g.length);p.name=d,p.castShadow=p.receiveShadow=!0,g.forEach((E,_)=>{p.setMatrixAt(_,u.compose(E.position,E.rotation,E.scale)),E.color!==void 0&&p.setColorAt(_,f.setHex(E.color))}),p.computeBoundingBox(),p.computeBoundingSphere(),i.add(p)}}function pA(i,e){let t=i?.material(e.white).clone()||new dt;t.color.set(15331059),t.roughness=.94,t.normalScale?.setScalar(.07);let n=i?.material(e.road).clone()||new dt;n.color.set(14213350),n.roughness=.97,n.normalScale?.setScalar(.14),n.polygonOffset=!0,n.polygonOffsetFactor=0,n.polygonOffsetUnits=-16;let r=i?.material(e.wood).clone()||new dt;return r.color.set(10399417),r.roughness=.88,r.normalScale?.setScalar(.13),t.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.73,.78,.82),.55);`)},t.customProgramCacheKey=()=>"coastal-white-plaster-v1",n.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.48,.53,.58),.30);`)},n.customProgramCacheKey=()=>"coastal-grey-paving-v1",r.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
float timberGrey=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));diffuseColor.rgb=timberGrey*vec3(.79,.91,1.0);`)},r.customProgramCacheKey=()=>"coastal-grey-timber-v1",{wall:t,floor:n,timber:r,roof:new dt({color:5402505,roughness:.72,metalness:.18}),trim:new dt({color:15857402,roughness:.82}),blue:new dt({color:4352913,roughness:.76}),metal:new dt({color:7506846,roughness:.45,metalness:.55}),glass:new Hn({color:10798553,transparent:!0,opacity:.38,roughness:.16,metalness:.06,side:Rt,depthWrite:!1}),shadow:new dt({color:2440272,roughness:.94}),soil:new dt({color:5002839,roughness:1}),lamp:new dt({color:14478068,emissive:12967920,emissiveIntensity:.24,roughness:.4})}}function TE(i){let e=document.createElement("canvas");e.width=544,e.height=400;let t=e.getContext("2d"),n=new mn(e);n.colorSpace=At;function r(s){if(t.fillStyle="#e3eef5",t.fillRect(0,0,544,400),s){let o=Math.min(500/s.naturalWidth,285/s.naturalHeight),a=s.naturalWidth*o,c=s.naturalHeight*o;t.drawImage(s,(544-a)/2,18+(285-c)/2,a,c)}t.fillStyle="#244863",t.font='600 28px "Microsoft YaHei", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(i.title,272,s?350:200,492),n.needsUpdate=!0}if(r(),i.image){let s=new Image;s.crossOrigin="anonymous",s.onload=()=>r(s),n.addEventListener("dispose",()=>{s.onload=null,s.removeAttribute("src")}),s.src=i.image}return n}function J0(i,e,t,n){let r=i.onBeforeCompile,s=i.customProgramCacheKey();return i.onBeforeCompile=(o,a)=>{r.call(i,o,a),o.uniforms.exhibitColumns={value:e},o.uniforms.exhibitOffset={value:new ue(t,n)};let c=`varying vec2 exhibitPoint; varying float exhibitFace;
`;o.vertexShader=`uniform vec2 exhibitOffset;
`+c+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
exhibitPoint=position.xy+exhibitOffset; exhibitFace=normal.z;`),o.fragmentShader=`uniform vec3 exhibitColumns;
`+c+o.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
   vec3 offsetX=(exhibitPoint.x-exhibitColumns)*1.24;
   float offsetY=(exhibitPoint.y-2.64)*.86;
   vec3 pools=exp(-offsetX*offsetX-vec3(offsetY*offsetY));
   float wash=max(pools.x,max(pools.y,pools.z))*smoothstep(.55,.96,exhibitFace);
   totalEmissiveRadiance+=diffuseColor.rgb*vec3(.20,.23,.27)*wash;
  `)},i.customProgramCacheKey=()=>s+"|gallery-track-wash",i}function AE(i){let t=[],n=[],r=[];for(let{x:c,z:l}of i){let h=t.length/3;t.push(c,Kt+.001,l),n.push(1,1,1,.32);for(let u=0;u<16;u++){let f=u*Math.PI*2/16;t.push(c+Math.sin(f)*.14,Kt+.001,l+Math.cos(f)*.14),n.push(1,1,1,0),r.push(h,h+1+u,h+1+(u+1)%16)}}let s=new Ke;s.setAttribute("position",new me(t,3)),s.setAttribute("color",new me(n,4)),s.setIndex(r);let o=new pn({color:2505548,vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:0,polygonOffsetUnits:-20}),a=new ft(s,o);return a.name="telescope-foot-contact",a.raycast=()=>{},a}function mA(i,e,t=[]){let n=ii[i];if(!n)throw new Error("Unknown landmark "+i);if(i==="lighthouse"){let M=e.floor.clone();M.name="lighthouse-foundation-stone",M.onBeforeCompile=e.floor.onBeforeCompile,M.customProgramCacheKey=e.floor.customProgramCacheKey,M.polygonOffsetUnits=-96,e={...e,floor:M}}let r=new _t;r.name="architecture-"+i,r.userData={place:i,cameraObstacle:!0,architecture:!0};let s=null,o=[],a=(M,w,S=r,b=0,y=0,A=0,P="")=>{let D=new ft(M,typeof w=="string"?e[w]:w);return D.position.set(b,y,A),D.castShadow=D.receiveShadow=!0,D.userData.labelOccluder=["wall","roof","blue"].includes(w),P&&(D.name=P),S.add(D),D};function c(M,w,S,b=r,y="",A=[1,1,1]){let P=new Ft(M,e[w],S.length),D=new Ze;return P.name=y,P.castShadow=P.receiveShadow=!0,P.userData.labelOccluder=["wall","roof","blue"].includes(w),S.forEach((N,B)=>{D.makeScale(...A),D.setPosition(...N),P.setMatrixAt(B,D)}),P.instanceMatrix.needsUpdate=!0,P.computeBoundingBox(),P.computeBoundingSphere(),b.add(P),P}let l=(M,w,S,b,y,A,P,D=r,N=Math.min(M,w,S)*.18,B="")=>a(Ti(M,w,S,N,3),b,D,y,A,P,B),h=(M,w,S,b,y,A,P,D=r,N=32)=>a(new zt(M,w,S,N),b,D,y,A,P),u=(M,w,S,b,y,A=r)=>a(new Ht(M,16,12),w,A,S,b,y),f=(M,w,S,b,y,A,P=r,D=Math.PI*2)=>a(new hs(M,w,8,64,D),S,P,b,y,A),d=(M,w,S,b,y,A,P,D=.6)=>a(Pl(M,w,S,D),b,r,y,A,P);function m(M,w,S,b=r){return a(new fr(new Qt(M.map(y=>new L(...y))),32,w,6,!1),S,b)}function x(M,w,S,b,y,A=r,P=43,{background:D="#edf4fa",foreground:N="#315d82",weight:B=500}={}){let F=document.createElement("canvas");F.width=768,F.height=128;let X=F.getContext("2d");X.fillStyle=D,X.fillRect(0,0,F.width,F.height),X.fillStyle=N,X.font=`${B} ${P}px "Microsoft YaHei", sans-serif`,X.textBaseline="middle",X.textAlign="center",X.fillText(M,384,65);let H=new mn(F);H.colorSpace=At;let G=a(new wn(w,w/6),new dt({map:H,roughness:.9}),A,S,b,y);return G.castShadow=!1,G}function g(M,w,S,b,y=r){l(S+.22,b+.12,.16,"trim",M,.34+b/2,w,y,.06,"door-surround"),l(S,b,.1,"blue",M,.34+b/2,w+.085,y,.05,"door-panel"),l(S*.68,b*.37,.025,"glass",M,.34+b*.68,w+.145,y,.015),h(.025,.025,.32,"metal",M+S*.34,.34+b*.45,w+.19,y,10),l(S+.18,.07,.38,"floor",M,.335,w+.08,y,.025)}function p(M,w,S,b,y,A=r){l(b+.17,y+.17,.14,"trim",M,w,S,A,.045),l(b,y,.05,"shadow",M,w,S+.08,A,.03),l(b-.06,y-.06,.018,"glass",M,w,S+.115,A,.02),l(.045,y,.06,"trim",M,w,S+.145,A,.01),l(b,.045,.06,"trim",M,w,S+.15,A,.01),l(b+.22,.09,.28,"trim",M,w-y/2-.09,S+.04,A,.02)}function E(M,w,S=.56,b=r){let y=f(M,.025,"metal",0,w+S,0,b);y.rotation.x=Math.PI/2,c(new zt(.018,.018,S,6),"metal",Array.from({length:24},(A,P)=>{let D=P/24*Math.PI*2;return[Math.cos(D)*M,w+S/2,Math.sin(D)*M]}),b,"rail-posts")}function _(){let M=new _t;M.name="observatory-telescope",M.position.set(2.9,0,1.05),r.add(M);let w=new L(0,1,0),S=new L;function b(G,K,de,xe,k){S.subVectors(K,G);let ke=h(de,xe,S.length(),k,0,0,0,M,10);ke.position.copy(G).lerp(K,.5),ke.quaternion.setFromUnitVectors(w,S.normalize())}let y=[];for(let G=0;G<3;G++){let K=G*Math.PI*2/3,de=Math.sin(K),xe=Math.cos(K),k=new L(de*.52,Kt+.032,xe*.52);y.push(k);let ke=new L(de*.095,1.54,xe*.095),Ue=k.clone().lerp(ke,.47);b(k,Ue,.025,.027,"shadow"),b(Ue,ke,.048,.037,"metal"),b(Ue.clone().lerp(k,.06),Ue.clone().lerp(ke,.08),.047,.046,"roof"),h(.043,.053,.044,"shadow",k.x,Kt+.021,k.z,M,12)}M.add(AE(y)),h(.153,.144,.115,"roof",0,1.545,0,M,20),h(.124,.144,.082,"metal",0,1.63,0,M,20);let A=new _t;A.name="telescope-optics",A.position.y=1.82,A.rotation.set(-.65,0,-.28),M.add(A);let P=w.clone().applyEuler(A.rotation),D=Math.atan2(P.x,P.z);function N(G,K,de){G.position.set(K,de,0).applyAxisAngle(w,D),G.position.y+=A.position.y,G.rotateOnWorldAxis(w,D)}N(a(Ti(.51,.085,.21,.034,2),"roof",M),0,-.147);for(let G of[-1,1]){N(a(Ti(.076,.245,.212,.036,2),"metal",M),G*.23,-.047);let K=h(.072,.072,.048,"shadow",0,0,0,M,16);K.rotation.z=Math.PI/2,N(K,G*.282,0);let de=h(.033,.039,.018,"metal",0,0,0,M,12);de.rotation.z=Math.PI/2,N(de,G*.313,0)}h(.199,.216,1.18,"trim",0,.015,0,A,24),h(.222,.224,.132,"roof",0,.08,0,A,24),h(.211,.215,.08,"metal",0,.525,0,A,24),h(.205,.165,.134,"roof",0,-.634,0,A,20),h(.104,.109,.196,"metal",0,-.788,0,A,16),h(.111,.128,.096,"shadow",0,-.917,0,A,16);for(let G of[-1,1])h(.051,.051,.09,"metal",G*.129,-.8,0,A,12).rotation.z=Math.PI/2,h(.059,.059,.045,"roof",G*.182,-.8,0,A,14).rotation.z=Math.PI/2;let B=[[.182,.58],[.203,.58],[.228,.63],[.23,.875],[.222,.91],[.195,.91],[.185,.88],[.182,.58]].map(([G,K])=>new ue(G,K));a(new dr(B,24),"roof",A),h(.18,.18,.022,"shadow",0,.721,0,A,24);let F=new Ht(.177,24,7,0,Math.PI*2,0,Math.PI/2);F.scale(1,.105,1);let X=new Hn({color:2708846,roughness:.12,metalness:.23,clearcoat:.84,clearcoatRoughness:.1}),H=a(F,X,A,0,.735,0,"telescope-objective");H.castShadow=!1}let v=i==="work"?"gallery-foundation-floor":i==="garden"?"garden-foundation-floor":"";if(a(bd(i),"floor",r,0,0,0,v),i==="about"){l(4.4,4.02,3.8,"wall",0,2.35,0,r,.1),l(4.46,.18,3.86,"floor",0,.43,0,r,.06);let S=2.6,b=1.78,y=5.23,A=.16,P=Math.atan2(b,S),D=Math.hypot(S,b),N=4.4/2,B=3.8+.04,F=y+b/2-A/(2*Math.cos(P))+.018,X=F-N*Math.tan(P),H=new Lt;H.moveTo(-N,4.26),H.lineTo(-N,X),H.lineTo(0,F),H.lineTo(N,X),H.lineTo(N,4.26),H.closePath(),a(new Bn(H,{depth:B,bevelEnabled:!1}),"wall",r,0,0,-B/2);for(let G of[-1,1]){let K=new _t;K.position.set(G*S/2,y,0),K.rotation.z=-G*P,r.add(K),l(D,A,4.7,"roof",0,0,0,K,.055),c(Ti(D,.025,.024,.006,3),"metal",Array.from({length:9},(de,xe)=>[0,.09,-2.18+xe*.54]),K,"roof-seams")}for(let G of[-2.28,2.28])h(.045,.045,4,"metal",G,2.35,1.88),l(.11,.1,4.5,"roof",G,4.29,0,r,.035);g(.65,1.95,1.65,3.6),p(-1.05,2.45,1.95,1.12,1.47),p(0,5.03,1.99,.68,.68),x("01 / ABOUT",1.55,.65,4.11,2.03),l(.48,.9,.55,"wall",-1.5,5.75,-.7,r,.04),l(.6,.09,.66,"roof",-1.5,6.23,-.7,r,.025)}else if(i==="work"){let M=t.map((b,y)=>(y-(t.length-1)/2)*1.72),w=l(6.2,4.02,.2,"wall",0,2.35,-2.05,r,.07),S=new L(M[0]??20,M[1]??20,M[2]??20);if(M.length){let b=e.wall.clone();b.onBeforeCompile=e.wall.onBeforeCompile,b.customProgramCacheKey=e.wall.customProgramCacheKey,w.material=J0(b,S,0,2.35),l(4.95,.055,.08,"metal",0,4.3,-.63);let y=M.map(A=>[A,4.16,-.63]);c(new zt(.073,.095,.24,14).rotateX(.63),"metal",y,r,"gallery-track-heads"),c(new zt(.069,.078,.016,14).translate(0,-.12,0).rotateX(.63),"lamp",y,r,"gallery-track-lenses")}l(.2,4.02,4.2,"wall",-3,2.35,0,r,.06),l(.2,4.02,4.2,"wall",3,2.35,0,r,.06),d(6.8,.2,5.4,"trim",0,4.46,0,1.05),d(6.7,.1,5.3,"roof",0,4.61,0,1.05);for(let b of[-2.17,2.17]){l(1.83,3.95,.045,"glass",b,2.33,2.05,r,.02);for(let y of[-.91,.91])l(.05,3.95,.08,"metal",b+y,2.33,2.08,r,.012);l(1.85,.055,.1,"metal",b,4.29,2.08,r,.015)}for(let b of[-1.25,1.25])l(.075,4,.1,"trim",b,2.34,2.1,r,.02);x("02 / SMALL IDEAS",2.35,0,4.16,2.16),t.forEach((b,y)=>{let A=M[y],P="exhibit:"+y,D=l(1.51,1.14,.095,"metal",A,2.42,-1.9,r,.028),N=new dt({map:TE(b),roughness:.91}),B=a(new wn(1.4,1.03),J0(N,S,A,2.42),r,A,2.42,-1.85);D.userData.interaction=B.userData.interaction=P,o.push(B)});for(let b of[-2.7,2.7]){l(.065,.065,3.45,"metal",b,4.29,0,r,.015);for(let y of[-1.3,0,1.3])h(.08,.08,.09,"lamp",b,4.21,y,r,12)}}else if(i==="garden"){let S=[-.95,.95].flatMap(F=>[-1.65,1.65].map(X=>[X,2.095,F]));c(new zt(.095,.105,3.51,32),"trim",S,r,"garden-columns"),c(new zt(.15,.17,.17,32),"floor",S.map(([F,,X])=>[F,.42,X]),r,"garden-column-feet"),c(new hs(1.65,.095,8,64,Math.PI),"trim",[-.95,.95].map(F=>[0,3.85,F]),r,"garden-arches"),c(Ti(.1,.11,3.86,.025,3),"timber",[-1.45,1.45].map(F=>[F,4.62,0]),r,"garden-long-beams"),c(Ti(3.75,.08,.11,.025,3),"timber",Array.from({length:7},(F,X)=>[0,4.705,-1.8+X*.6]),r,"garden-cross-beams"),c(Ti(.7,.53,2.6,.1,3),"blue",[-2.25,2.25].map(F=>[F,.6,0]),r,"garden-planters"),c(Ti(.58,.02,2.43,.07,3),"soil",[-2.25,2.25].map(F=>[F,.88,0]),r,"garden-soil"),$0(r);let b=4.22,y=1.8+.023,A=.38,P=.075;l(2.16,A,P,"trim",0,b,y,r,.025,"garden-sign-board");let D=4.705-.005,N=b+A/2-.05,B=[-.63,.63].map(F=>[F,(D+N)/2,1.8+.012]);c(new zt(.025,.025,D-N,12),"metal",B,r,"garden-sign-hangers"),x("灵感花园",2.075,0,b,y+P/2+.0025,r,76,{background:"#234a69",foreground:"#f7fbff",weight:700}).name="garden-entrance-sign"}else if(i==="lighthouse"){h(1.07,1.42,6.9,"wall",0,3.79,0,r,48),h(1.49,1.49,.16,"floor",0,.42,0,r,48),h(1.12,1.15,.18,"blue",0,6.65,0,r,48),h(1.6,1.63,.16,"trim",0,7.23,0,r,48),E(1.49,7.31,.59),h(.96,.96,1.2,"glass",0,7.94,0,r,48);for(let M=0;M<8;M++){let w=M/8*Math.PI*2;l(.045,1.25,.045,"metal",Math.cos(w)*.97,7.94,Math.sin(w)*.97,r,.01)}h(1.18,1.18,.1,"roof",0,8.59,0,r,48),a(Zm(1.22,.62),"roof",r,0,8.64,0),h(.035,.055,.17,"metal",0,9.33,0,r,10),h(.2,.22,.35,"lamp",0,7.93,0),l(2,3.75,.4,"wall",0,2.18,1.21,r,.09),g(0,1.44,1.65,3.5),p(0,5.1,1.12,.55,.82),x("灯塔",1.7,0,4.09,1.4,r,78).name="lighthouse-door-sign"}else if(i==="grove"){h(1.1,1.42,4.8,"wall",0,2.74,0,r,48),h(1.47,1.47,.17,"floor",0,.43,0,r,48),a(new mo(1.6,1.5,48),"roof",r,0,5.78,0),h(1.57,1.57,.1,"trim",0,5.04,0,r,48),l(1.92,3.75,.36,"wall",0,2.18,1.16,r,.09),g(0,1.39,1.6,3.5),s=new _t,s.name="windmill-sails",s.position.set(0,4.78,1.42),r.add(s);for(let M=0;M<4;M++){let w=new _t;w.rotation.z=M*Math.PI/2+.35,s.add(w),l(.07,4.65,.1,"timber",0,0,0,w,.018);let S=new Lt;S.moveTo(.06,.85),S.lineTo(.61,1.15),S.lineTo(.61,2.29),S.lineTo(.06,2.29),S.closePath(),a(new zn(S),e.trim,w,0,0,.055);for(let b=0;b<4;b++)l(.58,.025,.035,"timber",.33,1.12+b*.38,.08,w,.007);l(.025,1.25,.035,"timber",.62,1.68,.08,w,.007)}h(.23,.23,.22,"metal",0,4.78,1.5).rotation.x=Math.PI/2,u(.16,"roof",0,4.78,1.66),x("05 / WIND",1.35,0,4.12,1.39)}else if(i==="observatory"){let M=new _t;M.position.z=-.3,r.add(M),h(2.04,2.08,3.65,"wall",0,2.165,0,M,64),h(2.14,2.14,.15,"floor",0,.43,0,M,64),h(2.12,2.12,.12,"trim",0,4.03,0,M,64);let w=new _t;w.position.y=4.08,w.rotation.y=Math.PI/2,M.add(w),a(new Ht(2.1,48,24,.18,Math.PI*2-.36,0,Math.PI/2),"roof",w);let S=e.shadow.clone();S.side=kt,a(new Ht(2.06,48,24,.18,Math.PI*2-.36,0,Math.PI/2),S,w);for(let y=0;y<12;y++){let A=.18+(Math.PI*2-.36)*y/11,P=[];for(let D=0;D<=20;D++){let N=D/20*Math.PI/2;P.push([-Math.cos(A)*Math.sin(N)*2.115,Math.cos(N)*2.115,Math.sin(A)*Math.sin(N)*2.115])}m(P,.013,"metal",w)}let b=f(2.1,.035,"metal",0,0,0,w);b.rotation.x=Math.PI/2,l(2,3.75,.34,"wall",0,2.18,1.9,M,.09),g(0,2.08,1.7,3.5,M),x("06 / OBSERVE",1.55,0,3.96,2.15,M),_()}let T=[];r.traverse(M=>{M.isGroup&&T.push(M)});for(let M of T)Ms(M);return r.userData.referenceNumbers=n.refs,r.userData.doorWidth=n.doorWidth,r.userData.clearHeight=n.doorHeight,s&&(r.userData.cameraSweepBounds=Y0(r,s)),{group:r,spec:n,exhibits:o,update(M,w=!1,S=!1){s&&!w&&!S&&(s.rotation.z-=M*.22)}}}var K0=30,RE=10,CE=6,PE=.08;function j0({flowers:i,stems:e,hearts:t,leaflets:n,petals:r}){let s=i.map((g,p)=>{let E=[[e,p],[t,p],[n,p*2],[n,p*2+1],...Array.from({length:6},(_,v)=>[r[g.color],g.firstPetal+v])].map(([_,v])=>{let T=new Ze;return _.getMatrixAt(v,T),{mesh:_,index:v,rest:T}});return{...g,parts:E,bx:0,bz:0,vx:0,vz:0,breeze:0,appliedX:0,appliedZ:0}}),o=new L,a=new vt,c=new Ze,l=new Ze,h=new Set,u=0,f=0,d=0,m=-1;function x(g,p,E,_,v,T){let M=g[p]-_,w=g[E]+v*M,S=Math.exp(-v*T);g[p]=_+(M+w*T)*S,g[E]=(g[E]-v*w*T)*S}return{update(g,p=[],E=!1,_=!1,v){if(E||!Number.isFinite(g)||g<=0)return u;g=Math.min(g,.1),h.clear(),u=0,d=0;let T=p[0],M=!_&&Number.isFinite(v)?Math.floor(v*K0):-1,w=M>=0&&M!==m;m=M;for(let S of s){let b=0,y=0,A=.85;for(let G of p){if(!Number.isFinite(G?.x)||!Number.isFinite(G?.z))continue;let K=S.x-G.x,de=S.z-G.z,xe=Math.hypot(K,de);if(xe>=A)continue;A=xe;let k=Math.hypot(S.bx,S.bz),ke=xe<.55&&k>.1,Ue=xe>.04&&!ke,Q=Ue?K/xe:k>1e-5?S.bx/k:1,te=Ue?de/xe:k>1e-5?S.bz/k:0,Re=Math.max(0,Math.min(1,(.85-xe)/.5)),Be=.85*Re*Re*(3-2*Re);b=Q*Be,y=te*Be}let P=S.bx,D=S.bz;if(_)S.bx=b===0?0:Math.abs(b-P)<1e-12?P:b,S.bz=y===0?0:Math.abs(y-D)<1e-12?D:y,S.vx=S.vz=0;else{let G=A<.85?11:6;x(S,"bx","vx",b,G,g),x(S,"bz","vz",y,G,g)}!b&&!y&&Math.hypot(S.bx,S.bz,S.vx,S.vz)<1e-5&&(S.bx=S.bz=S.vx=S.vz=0);let N=Math.hypot(S.bx,S.bz);if(N>1e-4&&u++,d=Math.max(d,N),w){let G=T?Math.hypot(S.x-T.x,S.z-T.z):1/0,K=Number.isFinite(G)?1-Je.smoothstep(G,CE,RE):0;S.breeze=K?PE*K*i0(S.x,S.z,M/K0):0}let B=S.breeze*(1-Math.min(1,N/.18)),F=S.bx+Yo.x*B,X=S.bz+Yo.z*B;if(F===S.appliedX&&X===S.appliedZ)continue;S.appliedX=F,S.appliedZ=X;let H=Math.hypot(F,X);H?(o.set(X/H,0,-F/H),a.setFromAxisAngle(o,H)):a.identity(),c.makeRotationFromQuaternion(a),o.set(S.x,S.root,S.z),o.applyQuaternion(a),c.setPosition(S.x-o.x,S.root-o.y,S.z-o.z);for(let G of S.parts)l.multiplyMatrices(c,G.rest),G.mesh.setMatrixAt(G.index,l),h.add(G.mesh)}for(let S of h)S.instanceMatrix.needsUpdate=!0,f++;return u},diagnostics:()=>({plants:s.length,active:u,maxBend:d,uploads:f})}}var SA=Object.freeze({white:15397108,cream:16180414,ground:7509075,edge:14071175,sand:15124880,blue:2648768,deep:2906470,light:10210006,leaf:5214044,glass:7977410,road:15196623,dark:3626331,steel:7507082,wood:12359787,coral:13595739,rose:14456239,amber:14659155,teal:4427400,lilac:9599927,peach:15781546});function wA(i,e,t=!1){let n=Math.abs(Math.round(i*13+e*7));return t?[6388584,7901563,5402461][n%3]:[4087378,5599845,7047287,8492937][n%4]}function TA({scene:i,C:e,material:t,flowerMaterial:n=t,leafMaterial:r,obstacles:s=[]}){let o=[[-9.7,-6.6],[-3.8,4.3],[10.8,1.7],[-16,-6],[15,-9],[17,4.5],[1.6,-11],[10.5,15],[-12,12],[12.4,6.5]],a=[];for(let v=0;v<o.length;v++){let[T,M]=o[v];for(let w=0;w<9;w++){let S=w*2.39996,b=Math.sqrt(w/9)*.92;a.push({x:T+Math.cos(S)*b,z:M+Math.sin(S)*b,height:.28+w%3*.08,color:(v+w)%4})}}let c=a.filter(v=>X0(v.x,v.z,.18)).flatMap(v=>{let T=$l(v.x,v.z,.18,{obstacles:s});return T?[{...v,...T}]:[]});a.splice(0,a.length,...c);let l=a.length,h=new Ze,u=new vt,f=new L,d=new L,m=new Ft(new zt(.009,.014,1,5),t(4684873),l);m.name="meadow-stems",m.castShadow=!1;let x=new Ft(new Ht(.035,8,5),t(14145965),l);x.name="meadow-flower-centers";let g=[10401490,12962272,14805487,11184072].map((v,T)=>{let M=new Ft(Fl,n(v),a.filter(w=>w.color===T).length*6);return M.name=`meadow-petals-${T}`,M.castShadow=!1,i.add(M),M}),p=new Ft(Ol,r||t(5864805),l*2);p.name="meadow-flower-leaves",p.castShadow=!1;let E=new L(0,1,0),_=[0,0,0,0];a.forEach((v,T)=>{let M=qi(v.x,v.z)-.006;v.root=M,v.firstPetal=_[v.color],u.identity(),f.set(v.x,M+v.height/2,v.z),d.set(1,v.height,1),h.compose(f,u,d),m.setMatrixAt(T,h),f.set(v.x,M+.02+v.height,v.z),d.set(1,.75,1),h.compose(f,u,d),x.setMatrixAt(T,h);for(let w=0;w<2;w++)u.setFromEuler(new $t(.7,T*2.4+w*Math.PI,.55)),f.set(v.x,M-.03+v.height*(.3+w*.28),v.z),d.set(.07,.085,.07),h.compose(f,u,d),p.setMatrixAt(T*2+w,h);for(let w=0;w<6;w++){let S=w*Math.PI/3;u.setFromAxisAngle(E,S),f.set(v.x,M+.015+v.height,v.z),d.set(.115,.115,.115),h.compose(f,u,d),g[v.color].setMatrixAt(_[v.color]++,h)}}),i.add(m,x,p),[m,x,p,...g].forEach(v=>{v.instanceMatrix.needsUpdate=!0,v.computeBoundingSphere()});for(let v of[m,x,p,...g])v.instanceMatrix.setUsage(pu),v.boundingSphere&&(v.boundingSphere.radius+=.6);return j0({flowers:a,stems:m,hearts:x,leaflets:p,petals:g})}var Jl=class extends To{constructor(e){super(e),this.type=Gn}parse(e){let o=function(S,b){switch(S){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(b||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(b||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(b||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(b||""))}},u=function(S,b,y){b=b||1024;let P=S.pos,D=-1,N=0,B="",F=String.fromCharCode.apply(null,new Uint16Array(S.subarray(P,P+128)));for(;0>(D=F.indexOf(`
`))&&N<b&&P<S.byteLength;)B+=F,N+=F.length,P+=128,F+=String.fromCharCode.apply(null,new Uint16Array(S.subarray(P,P+128)));return-1<D?(y!==!1&&(S.pos+=N+D+1),B+F.slice(0,D)):!1},f=function(S){let b=/^#\?(\S+)/,y=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,A=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,P=/^\s*FORMAT=(\S+)\s*$/,D=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,N={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},B,F;for((S.pos>=S.byteLength||!(B=u(S)))&&o(1,"no header found"),(F=B.match(b))||o(3,"bad initial token"),N.valid|=1,N.programtype=F[1],N.string+=B+`
`;B=u(S),B!==!1;){if(N.string+=B+`
`,B.charAt(0)==="#"){N.comments+=B+`
`;continue}if((F=B.match(y))&&(N.gamma=parseFloat(F[1])),(F=B.match(A))&&(N.exposure=parseFloat(F[1])),(F=B.match(P))&&(N.valid|=2,N.format=F[1]),(F=B.match(D))&&(N.valid|=4,N.height=parseInt(F[1],10),N.width=parseInt(F[2],10)),N.valid&2&&N.valid&4)break}return N.valid&2||o(3,"missing format specifier"),N.valid&4||o(3,"missing image size specifier"),N},d=function(S,b,y){let A=b;if(A<8||A>32767||S[0]!==2||S[1]!==2||S[2]&128)return new Uint8Array(S);A!==(S[2]<<8|S[3])&&o(3,"wrong scanline width");let P=new Uint8Array(4*b*y);P.length||o(4,"unable to allocate buffer space");let D=0,N=0,B=4*A,F=new Uint8Array(4),X=new Uint8Array(B),H=y;for(;H>0&&N<S.byteLength;){N+4>S.byteLength&&o(1),F[0]=S[N++],F[1]=S[N++],F[2]=S[N++],F[3]=S[N++],(F[0]!=2||F[1]!=2||(F[2]<<8|F[3])!=A)&&o(3,"bad rgbe scanline format");let G=0,K;for(;G<B&&N<S.byteLength;){K=S[N++];let xe=K>128;if(xe&&(K-=128),(K===0||G+K>B)&&o(3,"bad scanline data"),xe){let k=S[N++];for(let ke=0;ke<K;ke++)X[G++]=k}else X.set(S.subarray(N,N+K),G),G+=K,N+=K}let de=A;for(let xe=0;xe<de;xe++){let k=0;P[D]=X[xe+k],k+=A,P[D+1]=X[xe+k],k+=A,P[D+2]=X[xe+k],k+=A,P[D+3]=X[xe+k],D+=4}H--}return P},m=function(S,b,y,A){let P=S[b+3],D=Math.pow(2,P-128)/255;y[A+0]=S[b+0]*D,y[A+1]=S[b+1]*D,y[A+2]=S[b+2]*D,y[A+3]=1},x=function(S,b,y,A){let P=S[b+3],D=Math.pow(2,P-128)/255;y[A+0]=Sn.toHalfFloat(Math.min(S[b+0]*D,65504)),y[A+1]=Sn.toHalfFloat(Math.min(S[b+1]*D,65504)),y[A+2]=Sn.toHalfFloat(Math.min(S[b+2]*D,65504)),y[A+3]=Sn.toHalfFloat(1)},g=new Uint8Array(e);g.pos=0;let p=f(g),E=p.width,_=p.height,v=d(g.subarray(g.pos),E,_),T,M,w;switch(this.type){case sn:w=v.length/4;let S=new Float32Array(w*4);for(let y=0;y<w;y++)m(v,y*4,S,y*4);T=S,M=sn;break;case Gn:w=v.length/4;let b=new Uint16Array(w*4);for(let y=0;y<w;y++)x(v,y*4,b,y*4);T=b,M=Gn;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:E,height:_,data:T,header:p.string,gamma:p.gamma,exposure:p.exposure,type:M}}setDataType(e){return this.type=e,this}load(e,t,n,r){function s(o,a){switch(o.type){case sn:case Gn:o.colorSpace=Fn,o.minFilter=Bt,o.magFilter=Bt,o.generateMipmaps=!1,o.flipY=!0;break}t&&t(o,a)}return super.load(e,s,n,r)}};async function DA({scene:i,renderer:e,sun:t,ambient:n,fill:r,assets:s}){let o=!s;s??=Cl({total:2});let a=null,c=!1,l={skyTexture:null,environmentReady:!1,rotation:0,dispose(){c||(c=!0,l.skyTexture?.dispose(),a?.dispose())}},[h,u]=await Promise.allSettled([s.bytes("./assets/daylight/outdoor.hdr").then(f=>{let d=new Jl().parse(f),m=new Bi(d.data,d.width,d.height,ln,d.type);return m.colorSpace=Fn,m.needsUpdate=!0,m.minFilter=Bt,m.magFilter=Bt,m.generateMipmaps=!1,m.flipY=!0,m}),s.texture("./assets/daylight/sky.webp")]);if(o&&s.release(),s?.aborted){for(let f of[h,u])f.status==="fulfilled"&&f.value.dispose();return l}u.status==="fulfilled"&&(l.skyTexture=u.value);try{if(h.status==="fulfilled"){let f=h.value,{data:d,width:m,height:x}=f.image,g=d.length/(m*x),p=0,E=0,_=0;for(let S=1;S<x*.46;S++)for(let b=0;b<m;b++){let y=(S*m+b)*g,A=Sn.fromHalfFloat(d[y]),P=Sn.fromHalfFloat(d[y+1]),D=Sn.fromHalfFloat(d[y+2]),N=A*.2126+P*.7152+D*.0722;N>p&&(p=N,E=b,_=S)}let v=((E+.5)/m-.5)*Math.PI*2,T=(.5-(_+.5)/x)*Math.PI,M=new L(Math.cos(T)*Math.cos(v),Math.sin(T),Math.cos(T)*Math.sin(v));l.rotation=v-Math.atan2(22,-32),M.applyAxisAngle(new L(0,1,0),l.rotation),t.position.copy(M).multiplyScalar(65),t.color.set(15791615),t.intensity=2.15,n.intensity=.65,r.intensity=.28,f.mapping=Mi;let w=kl(e,f);a=w,i.environment=w.texture,i.environmentIntensity=.45,i.environmentRotation.y=l.rotation,l.environmentReady=!0}return u.status==="fulfilled"&&(u.value.mapping=Mi,u.value.colorSpace=At,i.background=u.value,i.backgroundRotation.y=l.rotation,i.backgroundIntensity=1),l}catch(f){throw l.dispose(),f}finally{h.status==="fulfilled"&&h.value.dispose()}}export{vf as a,Rt as b,Wf as c,Bt as d,Ec as e,uu as f,At as g,pu as h,Je as i,ue as j,vt as k,L as l,Zt as m,On as n,cr as o,Ze as p,$t as q,Ct as r,Ye as s,Qn as t,pn as u,pt as v,lr as w,me as x,Ke as y,ft as z,jt as A,cn as B,dn as C,_t as D,Dh as E,Uh as F,Ga as G,Nh as H,ao as I,yn as J,Bi as K,co as L,lo as M,Ft as N,mn as O,Fh as P,po as Q,zt as R,Qt as S,yo as T,Lt as U,Bn as V,dr as W,Hh as X,wn as Y,kh as Z,zn as _,Ht as $,hs as aa,fr as ba,dt as ca,Wh as da,Ro as ea,qh as fa,$h as ga,Kh as ha,Wp as ia,QS as ja,tw as ka,iw as la,cw as ma,hw as na,Wt as oa,dw as pa,Jt as qa,ni as ra,wr as sa,xw as ta,zo as ua,_w as va,yw as wa,ii as xa,Mw as ya,Ew as za,bw as Aa,lm as Ba,Sw as Ca,x1 as Da,_1 as Ea,vs as Fa,al as Ga,hm as Ha,Tw as Ia,Ms as Ja,sT as Ka,Cl as La,Fl as Ma,Ti as Na,Pl as Oa,y0 as Pa,gT as Qa,An as Ra,TT as Sa,hn as Ta,RT as Ua,CT as Va,c0 as Wa,Ir as Xa,Jo as Ya,Ul as Za,dd as _a,ri as $a,iE as ab,NT as bb,$l as cb,tA as db,hE as eb,C0 as fb,qi as gb,g2 as hb,x2 as ib,_2 as jb,y2 as kb,T2 as lb,A2 as mb,I2 as nb,B2 as ob,X0 as pb,q2 as qb,Z2 as rb,pA as sb,mA as tb,SA as ub,wA as vb,TA as wb,DA as xb};
/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
