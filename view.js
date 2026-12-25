(()=>{var _d=0,Eh=1,yd=2;var Fa=1,bl=2,vr=3,os=0,Rn=1,Bn=2,Ms=0,Mr=1,Th=2,wh=3,Ah=4,vd=5;var Ss=100,Md=101,Sd=102,bd=103,Ed=104,Td=200,wd=201,Ad=202,Rd=203,Rh=204,Ch=205,Cd=206,Pd=207,Id=208,Ld=209,Dd=210,Nd=211,Ud=212,Fd=213,Od=214,ko=0,Go=1,Vo=2,er=3,Wo=4,Xo=5,qo=6,Yo=7,El=0,Bd=1,zd=2,wi=0,Ph=1,Ih=2,Lh=3,Oa=4,Dh=5,Nh=6,Uh=7,dh="attached",Hd="detached",Fh=300,bs=301,Sr=302,Tl=303,wl=304,bi=1e3,Mi=1001,Zo=1002,En=1003,kd=1004;var Ba=1005;var Fn=1006,Al=1007;var Wi=1008;var Gn=1009,Oh=1010,Bh=1011,br=1012,Rl=1013,gi=1014,Kn=1015,xi=1016,Cl=1017,Pl=1018,Es=1020,zh=35902,Hh=35899,kh=1021,Gh=1022,si=1023,ki=1026,Xi=1027,Il=1028,Ll=1029,ls=1030,Dl=1031;var Nl=1033,za=33776,Ha=33777,ka=33778,Ga=33779,Ul=35840,Fl=35841,Ol=35842,Bl=35843,zl=36196,Hl=37492,kl=37496,Gl=37488,Vl=37489,Va=37490,Wl=37491,Xl=37808,ql=37809,Yl=37810,Zl=37811,Jl=37812,$l=37813,Kl=37814,Ql=37815,jl=37816,tc=37817,ec=37818,nc=37819,ic=37820,sc=37821,rc=36492,ac=36494,oc=36495,lc=36283,cc=36284,Wa=36285,hc=36286;var Jr=2300,Jo=2301,zo=2302,fh=2303,ph=2400,mh=2401,gh=2402;var Gd=3200;var Xa=0,Vd=1,qi="",In="srgb",$r="srgb-linear",Kr="linear",Ye="srgb";var Ho=7680;var Wd=519,Xd=512,qd=513,Yd=514,Vh=515,Zd=516,Jd=517,Wh=518,Xh=519,qh=35044;var Yh="300 es",ei=2e3,nr=2001;function ap(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function op(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function $d(){let i=Qr("canvas");return i.style.display="block",i}var Pu={},ir=null;function jr(...i){let t="THREE."+i.shift();ir?ir("log",t,...i):console.log(t,...i)}function Kd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function fe(...i){i=Kd(i);let t="THREE."+i.shift();if(ir)ir("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function xe(...i){i=Kd(i);let t="THREE."+i.shift();if(ir)ir("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Wr(...i){let t=i.join(" ");t in Pu||(Pu[t]=!0,fe(...i))}function Qd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var jd={[ko]:ko,[Vo]:qo,[Wo]:Wo,[er]:Xo,[Go]:Go,[qo]:Vo,[Yo]:Yo,[Xo]:er},Ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Iu=1234567,Xr=Math.PI/180,sr=180/Math.PI;function Ai(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Cn[i&255]+Cn[i>>8&255]+Cn[i>>16&255]+Cn[i>>24&255]+"-"+Cn[t&255]+Cn[t>>8&255]+"-"+Cn[t>>16&15|64]+Cn[t>>24&255]+"-"+Cn[e&63|128]+Cn[e>>8&255]+"-"+Cn[e>>16&255]+Cn[e>>24&255]+Cn[n&255]+Cn[n>>8&255]+Cn[n>>16&255]+Cn[n>>24&255]).toLowerCase()}function Ue(i,t,e){return Math.max(t,Math.min(e,i))}function Zh(i,t){return(i%t+t)%t}function lp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function cp(i,t,e){return i!==t?(e-i)/(t-i):0}function qr(i,t,e){return(1-e)*i+e*t}function hp(i,t,e,n){return qr(i,t,1-Math.exp(-e*n))}function up(i,t=1){return t-Math.abs(Zh(i,t*2)-t)}function dp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function fp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function pp(i,t){return i+Math.floor(Math.random()*(t-i+1))}function mp(i,t){return i+Math.random()*(t-i)}function gp(i){return i*(.5-Math.random())}function xp(i){i!==void 0&&(Iu=i);let t=Iu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _p(i){return i*Xr}function yp(i){return i*sr}function vp(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Mp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Jh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Sp(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),p=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),x=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*p,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*p,o*c);break;case"ZXZ":i.set(l*p,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*x,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*x,o*c);break;case"ZYZ":i.set(l*x,l*d,o*h,o*c);break;default:fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $h(i,t){if(t.constructor===Float32Array)return i;let e=uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Kh(i,t){if(t.constructor===Float32Array)return i;let e=uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var dc={DEG2RAD:Xr,RAD2DEG:sr,generateUUID:Ai,clamp:Ue,euclideanModulo:Zh,mapLinear:lp,inverseLerp:cp,lerp:qr,damp:hp,pingpong:up,smoothstep:dp,smootherstep:fp,randInt:pp,randFloat:mp,randFloatSpread:gp,seededRandom:xp,degToRad:_p,radToDeg:yp,isPowerOfTwo:vp,ceilPowerOfTwo:Mp,floorPowerOfTwo:Jh,setQuaternionFromProperEuler:Sp,normalize:Kh,denormalize:$h},iu=class iu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};iu.prototype.isVector2=!0;var Tt=iu,Tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],p=n[s+3],f=r[a+0],d=r[a+1],x=r[a+2],w=r[a+3];if(p!==w||l!==f||c!==d||h!==x){let m=l*f+c*d+h*x+p*w;m<0&&(f=-f,d=-d,x=-x,w=-w,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),P=Math.sin(_);g=Math.sin(g*_)/P,o=Math.sin(o*_)/P,l=l*g+f*o,c=c*g+d*o,h=h*g+x*o,p=p*g+w*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+x*o,p=p*g+w*o;let _=1/Math.sqrt(l*l+c*c+h*h+p*p);l*=_,c*=_,h*=_,p*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],p=r[a],f=r[a+1],d=r[a+2],x=r[a+3];return t[e]=o*x+h*p+l*d-c*f,t[e+1]=l*x+h*f+c*p-o*d,t[e+2]=c*x+h*d+o*f-l*p,t[e+3]=h*x-o*p-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),p=o(r/2),f=l(n/2),d=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=f*h*p+c*d*x,this._y=c*d*p-f*h*x,this._z=c*h*x+f*d*p,this._w=c*h*p-f*d*x;break;case"YXZ":this._x=f*h*p+c*d*x,this._y=c*d*p-f*h*x,this._z=c*h*x-f*d*p,this._w=c*h*p+f*d*x;break;case"ZXY":this._x=f*h*p-c*d*x,this._y=c*d*p+f*h*x,this._z=c*h*x+f*d*p,this._w=c*h*p-f*d*x;break;case"ZYX":this._x=f*h*p-c*d*x,this._y=c*d*p+f*h*x,this._z=c*h*x-f*d*p,this._w=c*h*p+f*d*x;break;case"YZX":this._x=f*h*p+c*d*x,this._y=c*d*p+f*h*x,this._z=c*h*x-f*d*p,this._w=c*h*p-f*d*x;break;case"XZY":this._x=f*h*p-c*d*x,this._y=c*d*p-f*h*x,this._z=c*h*x+f*d*p,this._w=c*h*p+f*d*x;break;default:fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],p=e[10],f=n+o+p;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>p){let d=2*Math.sqrt(1+n-o-p);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>p){let d=2*Math.sqrt(1+o-n-p);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+p-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},su=class su{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*h,this.y=n+l*h+o*c-r*p,this.z=s+l*p+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zc.copy(this).projectOnVector(t),this.sub(zc)}reflect(t){return this.sub(zc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};su.prototype.isVector3=!0;var Z=su,zc=new Z,Lu=new Tn,ru=class ru{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],p=n[7],f=n[2],d=n[5],x=n[8],w=s[0],m=s[3],g=s[6],_=s[1],P=s[4],M=s[7],I=s[2],D=s[5],y=s[8];return r[0]=a*w+o*_+l*I,r[3]=a*m+o*P+l*D,r[6]=a*g+o*M+l*y,r[1]=c*w+h*_+p*I,r[4]=c*m+h*P+p*D,r[7]=c*g+h*M+p*y,r[2]=f*w+d*_+x*I,r[5]=f*m+d*P+x*D,r[8]=f*g+d*M+x*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=h*a-o*c,f=o*l-h*r,d=c*r-a*l,x=e*p+n*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/x;return t[0]=p*w,t[1]=(s*c-h*n)*w,t[2]=(o*n-s*a)*w,t[3]=f*w,t[4]=(h*e-s*l)*w,t[5]=(s*r-o*e)*w,t[6]=d*w,t[7]=(n*l-c*e)*w,t[8]=(a*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Wr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hc.makeScale(t,e)),this}rotate(t){return Wr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hc.makeRotation(-t)),this}translate(t,e){return Wr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ru.prototype.isMatrix3=!0;var Se=ru,Hc=new Se,Du=new Se().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nu=new Se().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bp(){let i={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ye&&(s.r=Hi(s.r),s.g=Hi(s.g),s.b=Hi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ye&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qi?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$r]:{primaries:t,whitePoint:n,transfer:Kr,toXYZ:Du,fromXYZ:Nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:t,whitePoint:n,transfer:Ye,toXYZ:Du,fromXYZ:Nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:In}}}),i}var Be=bp();function Hi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function tr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fs,$o=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Fs===void 0&&(Fs=Qr("canvas")),Fs.width=t.width,Fs.height=t.height;let s=Fs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Fs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Hi(e[n]/255)*255):e[n]=Hi(e[n]);return{data:e,width:t.width,height:t.height}}else return fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ep=0,rr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Ai(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(kc(s[a].image)):r.push(kc(s[a]))}else r=kc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function kc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$o.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(fe("Texture: Unable to serialize Texture."),{})}var Tp=0,Gc=new Z,On=class i extends Ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=Fn,a=Wi,o=si,l=Gn,c=i.DEFAULT_ANISOTROPY,h=qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=Ai(),this.name="",this.source=new rr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Se,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){fe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){fe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bi:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case Zo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bi:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case Zo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Fh;On.DEFAULT_ANISOTROPY=1;var au=class au{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],p=l[8],f=l[1],d=l[5],x=l[9],w=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-w)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+w)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(c+1)/2,M=(d+1)/2,I=(g+1)/2,D=(h+f)/4,y=(p+w)/4,C=(x+m)/4;return P>M&&P>I?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=D/n,r=y/n):M>I?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=D/s,r=C/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=y/r,s=C/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-x)*(m-x)+(p-w)*(p-w)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-x)/_,this.y=(p-w)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ue(this.x,t.x,e.x),this.y=Ue(this.y,t.y,e.y),this.z=Ue(this.z,t.z,e.z),this.w=Ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ue(this.x,t,e),this.y=Ue(this.y,t,e),this.z=Ue(this.z,t,e),this.w=Ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};au.prototype.isVector4=!0;var Je=au,Ko=class extends Ei{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Je(0,0,t,e),this.scissorTest=!1,this.viewport=new Je(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new On({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new rr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends Ko{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ta=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Sl=class Sl{constructor(t,e,n,s,r,a,o,l,c,h,p,f,d,x,w,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,p,f,d,x,w,m)}set(t,e,n,s,r,a,o,l,c,h,p,f,d,x,w,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=p,g[14]=f,g[3]=d,g[7]=x,g[11]=w,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*p,x=o*h,w=o*p;e[0]=l*h,e[4]=-l*p,e[8]=c,e[1]=d+x*c,e[5]=f-w*c,e[9]=-o*l,e[2]=w-f*c,e[6]=x+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*p,x=c*h,w=c*p;e[0]=f+w*o,e[4]=x*o-d,e[8]=a*c,e[1]=a*p,e[5]=a*h,e[9]=-o,e[2]=d*o-x,e[6]=w+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*p,x=c*h,w=c*p;e[0]=f-w*o,e[4]=-a*p,e[8]=x+d*o,e[1]=d+x*o,e[5]=a*h,e[9]=w-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*p,x=o*h,w=o*p;e[0]=l*h,e[4]=x*c-d,e[8]=f*c+w,e[1]=l*p,e[5]=w*c+f,e[9]=d*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,x=o*l,w=o*c;e[0]=l*h,e[4]=w-f*p,e[8]=x*p+d,e[1]=p,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*p+x,e[10]=f-w*p}else if(t.order==="XZY"){let f=a*l,d=a*c,x=o*l,w=o*c;e[0]=l*h,e[4]=-p,e[8]=c*h,e[1]=f*p+w,e[5]=a*h,e[9]=d*p-x,e[2]=x*p-d,e[6]=o*h,e[10]=w*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wp,t,Ap)}lookAt(t,e,n){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),Ki.crossVectors(n,qn),Ki.lengthSq()===0&&(Math.abs(n.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),Ki.crossVectors(n,qn)),Ki.normalize(),co.crossVectors(qn,Ki),s[0]=Ki.x,s[4]=co.x,s[8]=qn.x,s[1]=Ki.y,s[5]=co.y,s[9]=qn.y,s[2]=Ki.z,s[6]=co.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],p=n[5],f=n[9],d=n[13],x=n[2],w=n[6],m=n[10],g=n[14],_=n[3],P=n[7],M=n[11],I=n[15],D=s[0],y=s[4],C=s[8],Y=s[12],z=s[1],H=s[5],O=s[9],it=s[13],W=s[2],st=s[6],rt=s[10],$=s[14],pt=s[3],ot=s[7],St=s[11],Mt=s[15];return r[0]=a*D+o*z+l*W+c*pt,r[4]=a*y+o*H+l*st+c*ot,r[8]=a*C+o*O+l*rt+c*St,r[12]=a*Y+o*it+l*$+c*Mt,r[1]=h*D+p*z+f*W+d*pt,r[5]=h*y+p*H+f*st+d*ot,r[9]=h*C+p*O+f*rt+d*St,r[13]=h*Y+p*it+f*$+d*Mt,r[2]=x*D+w*z+m*W+g*pt,r[6]=x*y+w*H+m*st+g*ot,r[10]=x*C+w*O+m*rt+g*St,r[14]=x*Y+w*it+m*$+g*Mt,r[3]=_*D+P*z+M*W+I*pt,r[7]=_*y+P*H+M*st+I*ot,r[11]=_*C+P*O+M*rt+I*St,r[15]=_*Y+P*it+M*$+I*Mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],p=t[6],f=t[10],d=t[14],x=t[3],w=t[7],m=t[11],g=t[15],_=l*d-c*f,P=o*d-c*p,M=o*f-l*p,I=a*d-c*h,D=a*f-l*h,y=a*p-o*h;return e*(w*_-m*P+g*M)-n*(x*_-m*I+g*D)+s*(x*P-w*I+g*y)-r*(x*M-w*D+m*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],p=t[9],f=t[10],d=t[11],x=t[12],w=t[13],m=t[14],g=t[15],_=e*o-n*a,P=e*l-s*a,M=e*c-r*a,I=n*l-s*o,D=n*c-r*o,y=s*c-r*l,C=h*w-p*x,Y=h*m-f*x,z=h*g-d*x,H=p*m-f*w,O=p*g-d*w,it=f*g-d*m,W=_*it-P*O+M*H+I*z-D*Y+y*C;if(W===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let st=1/W;return t[0]=(o*it-l*O+c*H)*st,t[1]=(s*O-n*it-r*H)*st,t[2]=(w*y-m*D+g*I)*st,t[3]=(f*D-p*y-d*I)*st,t[4]=(l*z-a*it-c*Y)*st,t[5]=(e*it-s*z+r*Y)*st,t[6]=(m*M-x*y-g*P)*st,t[7]=(h*y-f*M+d*P)*st,t[8]=(a*O-o*z+c*C)*st,t[9]=(n*z-e*O-r*C)*st,t[10]=(x*D-w*M+g*_)*st,t[11]=(p*M-h*D-d*_)*st,t[12]=(o*Y-a*H-l*C)*st,t[13]=(e*H-n*Y+s*C)*st,t[14]=(w*P-x*I-m*_)*st,t[15]=(h*I-p*P+f*_)*st,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,p=o+o,f=r*c,d=r*h,x=r*p,w=a*h,m=a*p,g=o*p,_=l*c,P=l*h,M=l*p,I=n.x,D=n.y,y=n.z;return s[0]=(1-(w+g))*I,s[1]=(d+M)*I,s[2]=(x-P)*I,s[3]=0,s[4]=(d-M)*D,s[5]=(1-(f+g))*D,s[6]=(m+_)*D,s[7]=0,s[8]=(x+P)*y,s[9]=(m-_)*y,s[10]=(1-(f+w))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),oi.copy(this);let c=1/a,h=1/o,p=1/l;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=p,oi.elements[9]*=p,oi.elements[10]*=p,e.setFromRotationMatrix(oi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ei,l=!1){let c=this.elements,h=2*r/(e-t),p=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),x,w;if(l)x=r/(a-r),w=a*r/(a-r);else if(o===ei)x=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(o===nr)x=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=p,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ei,l=!1){let c=this.elements,h=2/(e-t),p=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),x,w;if(l)x=1/(a-r),w=a/(a-r);else if(o===ei)x=-2/(a-r),w=-(a+r)/(a-r);else if(o===nr)x=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=p,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Sl.prototype.isMatrix4=!0;var ye=Sl,Os=new Z,oi=new ye,wp=new Z(0,0,0),Ap=new Z(1,1,1),Ki=new Z,co=new Z,qn=new Z,Uu=new ye,Fu=new Tn,wn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],p=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ue(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var ea=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rp=0,Ou=new Z,Bs=new Tn,Ni=new ye,ho=new Z,Lr=new Z,Cp=new Z,Pp=new Tn,Bu=new Z(1,0,0),zu=new Z(0,1,0),Hu=new Z(0,0,1),ku={type:"added"},Ip={type:"removed"},zs={type:"childadded",child:null},Vc={type:"childremoved",child:null},yn=class i extends Ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=Ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Z,e=new wn,n=new Tn,s=new Z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Se}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ea,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(Bu,t)}rotateY(t){return this.rotateOnAxis(zu,t)}rotateZ(t){return this.rotateOnAxis(Hu,t)}translateOnAxis(t,e){return Ou.copy(t).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bu,t)}translateY(t){return this.translateOnAxis(zu,t)}translateZ(t){return this.translateOnAxis(Hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ho.copy(t):ho.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ni.lookAt(Lr,ho,this.up):Ni.lookAt(ho,Lr,this.up),this.quaternion.setFromRotationMatrix(Ni),s&&(Ni.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(Ni),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(xe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ku),zs.child=t,this.dispatchEvent(zs),zs.child=null):xe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ip),Vc.child=t,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ku),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,t,Cp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,Pp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),p=a(t.shapes),f=a(t.skeletons),d=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};yn.DEFAULT_UP=new Z(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var tn=class extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lp={type:"move"},ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let w of t.hand.values()){let m=e.getJointPose(w,n),g=this._getHandJoint(c,w);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],f=h.position.distanceTo(p.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new tn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},uo={h:0,s:0,l:0};function Wc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=In){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Be.workingColorSpace){return this.r=t,this.g=e,this.b=n,Be.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Be.workingColorSpace){if(t=Zh(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Wc(a,r,t+1/3),this.g=Wc(a,r,t),this.b=Wc(a,r,t-1/3)}return Be.colorSpaceToWorking(this,s),this}setStyle(t,e=In){function n(r){r!==void 0&&parseFloat(r)<1&&fe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:fe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);fe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=In){let n=tf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):fe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hi(t.r),this.g=Hi(t.g),this.b=Hi(t.b),this}copyLinearToSRGB(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=In){return Be.workingToColorSpace(Pn.copy(this),t),Math.round(Ue(Pn.r*255,0,255))*65536+Math.round(Ue(Pn.g*255,0,255))*256+Math.round(Ue(Pn.b*255,0,255))}getHexString(t=In){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Be.workingColorSpace){Be.workingToColorSpace(Pn.copy(this),e);let n=Pn.r,s=Pn.g,r=Pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Be.workingColorSpace){return Be.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=In){Be.workingToColorSpace(Pn.copy(this),t);let e=Pn.r,n=Pn.g,s=Pn.b;return t!==In?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(uo);let n=qr(Qi.h,uo.h,e),s=qr(Qi.s,uo.s,e),r=qr(Qi.l,uo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new gt;gt.NAMES=tf;var na=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new gt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ia=class extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new Z,Ui=new Z,Xc=new Z,Fi=new Z,Hs=new Z,ks=new Z,Gu=new Z,qc=new Z,Yc=new Z,Zc=new Z,Jc=new Je,$c=new Je,Kc=new Je,zi=class i{constructor(t=new Z,e=new Z,n=new Z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),Ui.subVectors(n,e),Xc.subVectors(t,e);let a=li.dot(li),o=li.dot(Ui),l=li.dot(Xc),c=Ui.dot(Ui),h=Ui.dot(Xc),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,d=(c*l-o*h)*f,x=(a*h-o*l)*f;return r.set(1-d-x,x,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fi.x),l.addScaledVector(a,Fi.y),l.addScaledVector(o,Fi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Jc.setScalar(0),$c.setScalar(0),Kc.setScalar(0),Jc.fromBufferAttribute(t,e),$c.fromBufferAttribute(t,n),Kc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Jc,r.x),a.addScaledVector($c,r.y),a.addScaledVector(Kc,r.z),a}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),Ui.subVectors(t,e),li.cross(Ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),li.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,n),ks.subVectors(r,n),qc.subVectors(t,n);let l=Hs.dot(qc),c=ks.dot(qc);if(l<=0&&c<=0)return e.copy(n);Yc.subVectors(t,s);let h=Hs.dot(Yc),p=ks.dot(Yc);if(h>=0&&p<=h)return e.copy(s);let f=l*p-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Hs,a);Zc.subVectors(t,r);let d=Hs.dot(Zc),x=ks.dot(Zc);if(x>=0&&d<=x)return e.copy(r);let w=d*c-l*x;if(w<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(ks,o);let m=h*x-d*p;if(m<=0&&p-h>=0&&d-x>=0)return Gu.subVectors(r,s),o=(p-h)/(p-h+(d-x)),e.copy(s).addScaledVector(Gu,o);let g=1/(m+w+f);return a=w*g,o=f*g,e.copy(n).addScaledVector(Hs,a).addScaledVector(ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ui=class{constructor(t=new Z(1/0,1/0,1/0),e=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fo.copy(n.boundingBox)),fo.applyMatrix4(t.matrixWorld),this.union(fo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Dr),po.subVectors(this.max,Dr),Gs.subVectors(t.a,Dr),Vs.subVectors(t.b,Dr),Ws.subVectors(t.c,Dr),ji.subVectors(Vs,Gs),ts.subVectors(Ws,Vs),fs.subVectors(Gs,Ws);let e=[0,-ji.z,ji.y,0,-ts.z,ts.y,0,-fs.z,fs.y,ji.z,0,-ji.x,ts.z,0,-ts.x,fs.z,0,-fs.x,-ji.y,ji.x,0,-ts.y,ts.x,0,-fs.y,fs.x,0];return!Qc(e,Gs,Vs,Ws,po)||(e=[1,0,0,0,1,0,0,0,1],!Qc(e,Gs,Vs,Ws,po))?!1:(mo.crossVectors(ji,ts),e=[mo.x,mo.y,mo.z],Qc(e,Gs,Vs,Ws,po))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Oi=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],ci=new Z,fo=new ui,Gs=new Z,Vs=new Z,Ws=new Z,ji=new Z,ts=new Z,fs=new Z,Dr=new Z,po=new Z,mo=new Z,ps=new Z;function Qc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ps.fromArray(i,r);let o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var mn=new Z,go=new Tt,Dp=0,kn=class extends Ei{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qh,this.updateRanges=[],this.gpuType=Kn,this.version=0,this._normalizationScale=t!==void 0?uc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)go.fromBufferAttribute(this,e),go.applyMatrix3(t),this.setXY(e,go.x,go.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix3(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyMatrix4(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.applyNormalMatrix(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)mn.fromBufferAttribute(this,e),mn.transformDirection(t),this.setXYZ(e,mn.x,mn.y,mn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$h(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kh(t,this.array)}};var xs=class extends kn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var sa=class extends kn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends kn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Np=new ui,Nr=new Z,jc=new Z,di=class{constructor(t=new Z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Np.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nr.subVectors(t,this.center);let e=Nr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Nr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nr.copy(t.center).add(jc)),this.expandByPoint(Nr.copy(t.center).sub(jc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Up=0,ti=new ye,th=new yn,Xs=new Z,Yn=new ui,Ur=new ui,bn=new Z,Xe=class i extends Ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ap(t)?sa:xs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Se().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ti.makeRotationFromQuaternion(t),this.applyMatrix4(ti),this}rotateX(t){return ti.makeRotationX(t),this.applyMatrix4(ti),this}rotateY(t){return ti.makeRotationY(t),this.applyMatrix4(ti),this}rotateZ(t){return ti.makeRotationZ(t),this.applyMatrix4(ti),this}translate(t,e,n){return ti.makeTranslation(t,e,n),this.applyMatrix4(ti),this}scale(t,e,n){return ti.makeScale(t,e,n),this.applyMatrix4(ti),this}lookAt(t){return th.lookAt(t),th.updateMatrix(),this.applyMatrix4(th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,Yn.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Z,1/0);return}if(t){let n=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ur.setFromBufferAttribute(o),this.morphTargetsRelative?(bn.addVectors(Yn.min,Ur.min),Yn.expandByPoint(bn),bn.addVectors(Yn.max,Ur.max),Yn.expandByPoint(bn)):(Yn.expandByPoint(Ur.min),Yn.expandByPoint(Ur.max))}Yn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)bn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(bn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)bn.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(t,c),bn.add(Xs)),s=Math.max(s,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new kn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let Y=0;Y<n.count;Y++)o[Y]=new Z,l[Y]=new Z;let h=new Z,p=new Z,f=new Z,d=new Tt,x=new Tt,w=new Tt,m=new Z,g=new Z;function _(Y,z,H){c[Y]=c[z]=c[H]=1,h.fromBufferAttribute(n,Y),p.fromBufferAttribute(n,z),f.fromBufferAttribute(n,H),d.fromBufferAttribute(r,Y),x.fromBufferAttribute(r,z),w.fromBufferAttribute(r,H),p.sub(h),f.sub(h),x.sub(d),w.sub(d);let O=1/(x.x*w.y-w.x*x.y);isFinite(O)&&(m.copy(p).multiplyScalar(w.y).addScaledVector(f,-x.y).multiplyScalar(O),g.copy(f).multiplyScalar(x.x).addScaledVector(p,-w.x).multiplyScalar(O),o[Y].add(m),o[z].add(m),o[H].add(m),l[Y].add(g),l[z].add(g),l[H].add(g))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let Y=0,z=P.length;Y<z;++Y){let H=P[Y],O=H.start,it=H.count;for(let W=O,st=O+it;W<st;W+=3)_(t.getX(W+0),t.getX(W+1),t.getX(W+2))}let M=new Z,I=new Z,D=new Z,y=new Z;function C(Y){D.fromBufferAttribute(s,Y),y.copy(D);let z=o[Y];M.copy(z),M.sub(D.multiplyScalar(D.dot(z))).normalize(),I.crossVectors(y,z);let O=I.dot(l[Y])<0?-1:1;a.setXYZW(Y,M.x,M.y,M.z,O)}for(let Y=0,z=n.count;Y<z;++Y)c[Y]&&C(Y);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new kn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new Z,r=new Z,a=new Z,o=new Z,l=new Z,c=new Z,h=new Z,p=new Z;if(t)for(let f=0,d=t.count;f<d;f+=3){let x=t.getX(f+0),w=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,w),a.fromBufferAttribute(e,m),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,p=o.normalized,f=new c.constructor(l.length*h),d=0,x=0;for(let w=0,m=l.length;w<m;w++){o.isInterleavedBufferAttribute?d=l[w]*o.data.stride+o.offset:d=l[w]*h;for(let g=0;g<h;g++)f[x++]=c[d++]}return new kn(f,h,p)}if(this.index===null)return fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,p=c.length;h<p;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let p=0,f=c.length;p<f;p++){let d=c[p];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],p=r[c];for(let f=0,d=p.length;f<d;f++)h.push(p[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},jo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qh,this.updateRanges=[],this.version=0,this.uuid=Ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Vu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Vu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Vu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ai()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Un=new Z,ra=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?uc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix4(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyNormalMatrix(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.transformDirection(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){jr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new kn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){jr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$h(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Kh(t,this.data.array)}},eh=new Z,Fp=new Z,Op=new Se,hi=class{constructor(t=new Z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=eh.subVectors(n,e).cross(Fp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(eh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Op.getNormalMatrix(t),s=this.coplanarPoint(eh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Bp=0,fi=class extends Ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Ai(),this.name="",this.type="Material",this.blending=Mr,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rh,this.blendDst=Ch,this.blendEquation=Ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gt(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ho,this.stencilZFail=Ho,this.stencilZPass=Ho,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){fe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){fe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new gt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},or=class extends fi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qs,Fr=new Z,Ys=new Z,Zs=new Z,Js=new Tt,Or=new Tt,ef=new ye,xo=new Z,Br=new Z,_o=new Z,Wu=new Tt,nh=new Tt,Xu=new Tt,aa=class extends yn{constructor(t=new or){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new Xe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jo(e,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new ra(n,3,0,!1)),qs.setAttribute("uv",new ra(n,2,3,!1))}this.geometry=qs,this.material=t,this.center=new Tt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&xe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ys.setFromMatrixScale(this.matrixWorld),ef.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ys.multiplyScalar(-Zs.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;yo(xo.set(-.5,-.5,0),Zs,a,Ys,s,r),yo(Br.set(.5,-.5,0),Zs,a,Ys,s,r),yo(_o.set(.5,.5,0),Zs,a,Ys,s,r),Wu.set(0,0),nh.set(1,0),Xu.set(1,1);let o=t.ray.intersectTriangle(xo,Br,_o,!1,Fr);if(o===null&&(yo(Br.set(-.5,.5,0),Zs,a,Ys,s,r),nh.set(0,1),o=t.ray.intersectTriangle(xo,_o,Br,!1,Fr),o===null))return;let l=t.ray.origin.distanceTo(Fr);l<t.near||l>t.far||e.push({distance:l,point:Fr.clone(),uv:zi.getInterpolation(Fr,xo,Br,_o,Wu,nh,Xu,new Tt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function yo(i,t,e,n,s,r){Js.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Or.x=r*Js.x-s*Js.y,Or.y=s*Js.x+r*Js.y):Or.copy(Js),i.copy(t),i.x+=Or.x,i.y+=Or.y,i.applyMatrix4(ef)}var Bi=new Z,ih=new Z,vo=new Z,Mo=new Z,lr=class{constructor(t=new Z,e=new Z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ih.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),Mo.copy(this.origin).sub(ih);let r=t.distanceTo(e)*.5,a=-this.direction.dot(vo),o=Mo.dot(this.direction),l=-Mo.dot(vo),c=Mo.lengthSq(),h=Math.abs(1-a*a),p,f,d,x;if(h>0)if(p=a*l-o,f=a*o-l,x=r*h,p>=0)if(f>=-x)if(f<=x){let w=1/h;p*=w,f*=w,d=p*(p+a*f+2*o)+f*(a*p+f+2*l)+c}else f=r,p=Math.max(0,-(a*f+o)),d=-p*p+f*(f+2*l)+c;else f=-r,p=Math.max(0,-(a*f+o)),d=-p*p+f*(f+2*l)+c;else f<=-x?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-l),r),d=-p*p+f*(f+2*l)+c):f<=x?(p=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-l),r),d=-p*p+f*(f+2*l)+c);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),d=-p*p+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(ih).addScaledVector(vo,f),d}intersectSphere(t,e){if(t.radius<0)return null;Bi.subVectors(t.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(o=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,p=t.x-a.x,f=t.y-a.y,d=t.z-a.z,x=e.x-a.x,w=e.y-a.y,m=e.z-a.z,g=n.x-a.x,_=n.y-a.y,P=n.z-a.z,M=Math.abs(l),I=Math.abs(c),D=Math.abs(h),y,C,Y,z,H,O,it,W,st,rt,$,pt;if(M>=I&&M>=D?(Y=l,O=p,st=x,pt=g,l>=0?(y=c,C=h,z=f,H=d,it=w,W=m,rt=_,$=P):(y=h,C=c,z=d,H=f,it=m,W=w,rt=P,$=_)):I>=D?(Y=c,O=f,st=w,pt=_,c>=0?(y=h,C=l,z=d,H=p,it=m,W=x,rt=P,$=g):(y=l,C=h,z=p,H=d,it=x,W=m,rt=g,$=P)):(Y=h,O=d,st=m,pt=P,h>=0?(y=l,C=c,z=p,H=f,it=x,W=w,rt=g,$=_):(y=c,C=l,z=f,H=p,it=w,W=x,rt=_,$=g)),Y===0)return null;let ot=y/Y,St=C/Y,Mt=1/Y,Qt=z-ot*O,le=H-St*O,ft=it-ot*st,Gt=W-St*st,ne=rt-ot*pt,ue=$-St*pt,Xt=ne*Gt-ue*ft,ce=Qt*ue-le*ne,$e=ft*le-Gt*Qt;if(s){if(Xt<0||ce<0||$e<0)return null}else if((Xt<0||ce<0||$e<0)&&(Xt>0||ce>0||$e>0))return null;let me=Xt+ce+$e;if(me===0)return null;let Ce=Mt*(Xt*O+ce*st+$e*pt);return(me>0?Ce<0:Ce>0)?null:this.at(Ce/me,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dn=class extends fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=El,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},qu=new ye,ms=new lr,So=new di,Yu=new Z,bo=new Z,Eo=new Z,To=new Z,sh=new Z,wo=new Z,Zu=new Z,Ao=new Z,sn=class extends yn{constructor(t=new Xe,e=new Dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){wo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],p=r[l];h!==0&&(sh.fromBufferAttribute(p,t),a?wo.addScaledVector(sh,h):wo.addScaledVector(sh.sub(e),h))}e.add(wo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(So.containsPoint(ms.origin)===!1&&(ms.intersectSphere(So,Yu)===null||ms.origin.distanceToSquared(Yu)>(t.far-t.near)**2))&&(qu.copy(r).invert(),ms.copy(t.ray).applyMatrix4(qu),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,w=f.length;x<w;x++){let m=f[x],g=a[m.materialIndex],_=Math.max(m.start,d.start),P=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,I=P;M<I;M+=3){let D=o.getX(M),y=o.getX(M+1),C=o.getX(M+2);s=Ro(this,g,t,n,c,h,p,D,y,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),w=Math.min(o.count,d.start+d.count);for(let m=x,g=w;m<g;m+=3){let _=o.getX(m),P=o.getX(m+1),M=o.getX(m+2);s=Ro(this,a,t,n,c,h,p,_,P,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,w=f.length;x<w;x++){let m=f[x],g=a[m.materialIndex],_=Math.max(m.start,d.start),P=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=_,I=P;M<I;M+=3){let D=M,y=M+1,C=M+2;s=Ro(this,g,t,n,c,h,p,D,y,C),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),w=Math.min(l.count,d.start+d.count);for(let m=x,g=w;m<g;m+=3){let _=m,P=m+1,M=m+2;s=Ro(this,a,t,n,c,h,p,_,P,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function zp(i,t,e,n,s,r,a,o){let l;if(t.side===Rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===os,o),l===null)return null;Ao.copy(o),Ao.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ao);return c<e.near||c>e.far?null:{distance:c,point:Ao.clone(),object:i}}function Ro(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,bo),i.getVertexPosition(l,Eo),i.getVertexPosition(c,To);let h=zp(i,t,e,n,bo,Eo,To,Zu);if(h){let p=new Z;zi.getBarycoord(Zu,bo,Eo,To,p),s&&(h.uv=zi.getInterpolatedAttribute(s,o,l,c,p,new Tt)),r&&(h.uv1=zi.getInterpolatedAttribute(r,o,l,c,p,new Tt)),a&&(h.normal=zi.getInterpolatedAttribute(a,o,l,c,p,new Z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new Z,materialIndex:0};zi.getNormal(bo,Eo,To,f.normal),h.face=f,h.barycoord=p}return h}var zr=new Je,Ju=new Je,$u=new Je,Hp=new Je,Ku=new ye,Co=new Z,rh=new di,Qu=new ye,ah=new lr,cr=class extends sn{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=dh,this.bindMatrix=new ye,this.bindMatrixInverse=new ye,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ui),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Co),this.boundingBox.expandByPoint(Co)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new di),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Co),this.boundingSphere.expandByPoint(Co)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rh.copy(this.boundingSphere),rh.applyMatrix4(s),t.ray.intersectsSphere(rh)!==!1&&(Qu.copy(s).invert(),ah.copy(t.ray).applyMatrix4(Qu),!(this.boundingBox!==null&&ah.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,ah)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Je,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===dh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Hd?this.bindMatrixInverse.copy(this.bindMatrix).invert():fe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Ju.fromBufferAttribute(s.attributes.skinIndex,t),$u.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(zr.copy(e),e.set(0,0,0,0)):(zr.set(e.x,e.y,e.z,1),e.set(0,0,0)),zr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=$u.getComponent(r);if(a!==0){let o=Ju.getComponent(r);Ku.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Hp.copy(zr).applyMatrix4(Ku),a)}}return e.isVector4&&(e.w=zr.w),e.applyMatrix4(this.bindMatrixInverse)}},hr=class extends yn{constructor(){super(),this.isBone=!0,this.type="Bone"}},ur=class extends On{constructor(t=null,e=1,n=1,s,r,a,o,l,c=En,h=En,p,f){super(null,a,o,l,c,h,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ju=new ye,kp=new ye,oa=class i{constructor(t=[],e=[]){this.uuid=Ai(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){fe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ye)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ye;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:kp;ju.multiplyMatrices(o,e[r]),ju.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new ur(e,t,t,si,Kn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(fe("Skeleton: No bone found with UUID:",r),a=new hr),this.bones.push(a),this.boneInverses.push(new ye().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},la=class extends kn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$s=new ye,td=new ye,Po=[],ed=new ui,Gp=new ye,Hr=new sn,kr=new di,pi=class extends sn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new la(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),ed.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(ed)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new di),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),kr.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(kr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),kr.copy(this.boundingSphere),kr.applyMatrix4(n),t.ray.intersectsSphere(kr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$s),td.multiplyMatrices(n,$s),Hr.matrixWorld=td,Hr.raycast(t,Po);for(let a=0,o=Po.length;a<o;a++){let l=Po[a];l.instanceId=r,l.object=this,e.push(l)}Po.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new la(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ur(new Float32Array(s*this.count),s,this.count,Il,Kn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gs=new di,Vp=new Tt(.5,.5),Io=new Z,ns=class{constructor(t=new hi,e=new hi,n=new hi,s=new hi,r=new hi,a=new hi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],p=r[5],f=r[6],d=r[7],x=r[8],w=r[9],m=r[10],g=r[11],_=r[12],P=r[13],M=r[14],I=r[15];if(s[0].setComponents(c-a,d-h,g-x,I-_).normalize(),s[1].setComponents(c+a,d+h,g+x,I+_).normalize(),s[2].setComponents(c+o,d+p,g+w,I+P).normalize(),s[3].setComponents(c-o,d-p,g-w,I-P).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,g-m,I-M).normalize();else if(s[4].setComponents(c-l,d-f,g-m,I-M).normalize(),e===ei)s[5].setComponents(c+l,d+f,g+m,I+M).normalize();else if(e===nr)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=Vp.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Io.x=s.normal.x>0?t.max.x:t.min.x,Io.y=s.normal.y>0?t.max.y:t.min.y,Io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nd=new ye,tl=class i{constructor(){this.coordinateSystem=ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ns),n[s].setFromProjectionMatrix(nd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ns),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var dr=class extends fi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new gt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},el=new Z,nl=new Z,id=new ye,Gr=new lr,Lo=new di,oh=new Z,sd=new Z,ca=class extends yn{constructor(t=new Xe,e=new dr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)el.fromBufferAttribute(e,s-1),nl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=el.distanceTo(nl);t.setAttribute("lineDistance",new ee(n,1))}else fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Lo.copy(n.boundingSphere),Lo.applyMatrix4(s),Lo.radius+=r,t.ray.intersectsSphere(Lo)===!1)return;id.copy(s).invert(),Gr.copy(t.ray).applyMatrix4(id);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),x=Math.min(h.count,a.start+a.count);for(let w=d,m=x-1;w<m;w+=c){let g=h.getX(w),_=h.getX(w+1),P=Do(this,t,Gr,l,g,_,w);P&&e.push(P)}if(this.isLineLoop){let w=h.getX(x-1),m=h.getX(d),g=Do(this,t,Gr,l,w,m,x-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),x=Math.min(f.count,a.start+a.count);for(let w=d,m=x-1;w<m;w+=c){let g=Do(this,t,Gr,l,w,w+1,w);g&&e.push(g)}if(this.isLineLoop){let w=Do(this,t,Gr,l,x-1,d,x-1);w&&e.push(w)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Do(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(el.fromBufferAttribute(o,s),nl.fromBufferAttribute(o,r),e.distanceSqToSegment(el,nl,oh,sd)>n)return;oh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(oh);if(!(c<t.near||c>t.far))return{distance:c,point:sd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var ha=class extends On{constructor(t=[],e=bs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fr=class extends On{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gi=class extends On{constructor(t,e,n=gi,s,r,a,o=En,l=En,c,h=ki,p=1){if(h!==ki&&h!==Xi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:p};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new rr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ua=class extends Gi{constructor(t,e=gi,n=bs,s,r,a=En,o=En,l,c=ki){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},da=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Te=class i extends Xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],p=[],f=0,d=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(p,2));function x(w,m,g,_,P,M,I,D,y,C,Y){let z=M/y,H=I/C,O=M/2,it=I/2,W=D/2,st=y+1,rt=C+1,$=0,pt=0,ot=new Z;for(let St=0;St<rt;St++){let Mt=St*H-it;for(let Qt=0;Qt<st;Qt++){let le=Qt*z-O;ot[w]=le*_,ot[m]=Mt*P,ot[g]=W,c.push(ot.x,ot.y,ot.z),ot[w]=0,ot[m]=0,ot[g]=D>0?1:-1,h.push(ot.x,ot.y,ot.z),p.push(Qt/y),p.push(1-St/C),$+=1}}for(let St=0;St<C;St++)for(let Mt=0;Mt<y;Mt++){let Qt=f+Mt+st*St,le=f+Mt+st*(St+1),ft=f+(Mt+1)+st*(St+1),Gt=f+(Mt+1)+st*St;l.push(Qt,le,Gt),l.push(le,ft,Gt),pt+=6}o.addGroup(d,pt,Y),d+=pt,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pr=class i extends Xe{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,p=Math.PI/2*t,f=e,d=2*p+f,x=n*2+r,w=s+1,m=new Z,g=new Z;for(let _=0;_<=x;_++){let P=0,M=0,I=0,D=0;if(_<=n){let Y=_/n,z=Y*Math.PI/2;M=-h-t*Math.cos(z),I=t*Math.sin(z),D=-t*Math.cos(z),P=Y*p}else if(_<=n+r){let Y=(_-n)/r;M=-h+Y*e,I=t,D=0,P=p+Y*f}else{let Y=(_-n-r)/n,z=Y*Math.PI/2;M=h+t*Math.sin(z),I=t*Math.cos(z),D=t*Math.sin(z),P=p+f+Y*p}let y=Math.max(0,Math.min(1,P/d)),C=0;_===0?C=.5/s:_===x&&(C=-.5/s);for(let Y=0;Y<=s;Y++){let z=Y/s,H=z*Math.PI*2,O=Math.sin(H),it=Math.cos(H);g.x=-I*it,g.y=M,g.z=I*O,o.push(g.x,g.y,g.z),m.set(-I*it,D,I*O),m.normalize(),l.push(m.x,m.y,m.z),c.push(z+C,y)}if(_>0){let Y=(_-1)*w;for(let z=0;z<s;z++){let H=Y+z,O=Y+z+1,it=_*w+z,W=_*w+z+1;a.push(H,O,it),a.push(O,W,it)}}}this.setIndex(a),this.setAttribute("position",new ee(o,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},fa=class i extends Xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new Z,h=new Tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,f=3;p<=e;p++,f+=3){let d=n+p/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("normal",new ee(o,3)),this.setAttribute("uv",new ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ve=class i extends Xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],f=[],d=[],x=0,w=[],m=n/2,g=0;_(),a===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(h),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(d,2));function _(){let M=new Z,I=new Z,D=0,y=(e-t)/n;for(let C=0;C<=r;C++){let Y=[],z=C/r,H=z*(e-t)+t;for(let O=0;O<=s;O++){let it=O/s,W=it*l+o,st=Math.sin(W),rt=Math.cos(W);I.x=H*st,I.y=-z*n+m,I.z=H*rt,p.push(I.x,I.y,I.z),M.set(st,y,rt).normalize(),f.push(M.x,M.y,M.z),d.push(it,1-z),Y.push(x++)}w.push(Y)}for(let C=0;C<s;C++)for(let Y=0;Y<r;Y++){let z=w[Y][C],H=w[Y+1][C],O=w[Y+1][C+1],it=w[Y][C+1];(t>0||Y!==0)&&(h.push(z,H,it),D+=3),(e>0||Y!==r-1)&&(h.push(H,O,it),D+=3)}c.addGroup(g,D,0),g+=D}function P(M){let I=x,D=new Tt,y=new Z,C=0,Y=M===!0?t:e,z=M===!0?1:-1;for(let O=1;O<=s;O++)p.push(0,m*z,0),f.push(0,z,0),d.push(.5,.5),x++;let H=x;for(let O=0;O<=s;O++){let W=O/s*l+o,st=Math.cos(W),rt=Math.sin(W);y.x=Y*rt,y.y=m*z,y.z=Y*st,p.push(y.x,y.y,y.z),f.push(0,z,0),D.x=st*.5+.5,D.y=rt*.5*z+.5,d.push(D.x,D.y),x++}for(let O=0;O<s;O++){let it=I+O,W=H+O;M===!0?h.push(W,W+1,it):h.push(W+1,W,it),C+=3}c.addGroup(g,C,M===!0?1:2),g+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mi=class i extends ve{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mr=class i extends Xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let P=new Z,M=new Z,I=new Z;for(let D=0;D<e.length;D+=3)d(e[D+0],P),d(e[D+1],M),d(e[D+2],I),l(P,M,I,_)}function l(_,P,M,I){let D=I+1,y=[];for(let C=0;C<=D;C++){y[C]=[];let Y=_.clone().lerp(M,C/D),z=P.clone().lerp(M,C/D),H=D-C;for(let O=0;O<=H;O++)O===0&&C===D?y[C][O]=Y:y[C][O]=Y.clone().lerp(z,O/H)}for(let C=0;C<D;C++)for(let Y=0;Y<2*(D-C)-1;Y++){let z=Math.floor(Y/2);Y%2===0?(f(y[C][z+1]),f(y[C+1][z]),f(y[C][z])):(f(y[C][z+1]),f(y[C+1][z+1]),f(y[C+1][z]))}}function c(_){let P=new Z;for(let M=0;M<r.length;M+=3)P.x=r[M+0],P.y=r[M+1],P.z=r[M+2],P.normalize().multiplyScalar(_),r[M+0]=P.x,r[M+1]=P.y,r[M+2]=P.z}function h(){let _=new Z;for(let P=0;P<r.length;P+=3){_.x=r[P+0],_.y=r[P+1],_.z=r[P+2];let M=m(_)/2/Math.PI+.5,I=g(_)/Math.PI+.5;a.push(M,1-I)}x(),p()}function p(){for(let _=0;_<a.length;_+=6){let P=a[_+0],M=a[_+2],I=a[_+4],D=Math.max(P,M,I),y=Math.min(P,M,I);D>.9&&y<.1&&(P<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),I<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,P){let M=_*3;P.x=t[M+0],P.y=t[M+1],P.z=t[M+2]}function x(){let _=new Z,P=new Z,M=new Z,I=new Z,D=new Tt,y=new Tt,C=new Tt;for(let Y=0,z=0;Y<r.length;Y+=9,z+=6){_.set(r[Y+0],r[Y+1],r[Y+2]),P.set(r[Y+3],r[Y+4],r[Y+5]),M.set(r[Y+6],r[Y+7],r[Y+8]),D.set(a[z+0],a[z+1]),y.set(a[z+2],a[z+3]),C.set(a[z+4],a[z+5]),I.copy(_).add(P).add(M).divideScalar(3);let H=m(I);w(D,z+0,_,H),w(y,z+2,P,H),w(C,z+4,M,H)}}function w(_,P,M,I){I<0&&_.x===1&&(a[P]=_.x-1),M.x===0&&M.z===0&&(a[P]=I/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},pa=class i extends mr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){fe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Tt:new Z);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Z,s=[],r=[],a=[],o=new Z,l=new ye;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new Z)}r[0]=new Z,a[0]=new Z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Ue(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,x))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Ue(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},gr=class extends Jn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),p=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*p+this.aX,c=f*p+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},il=class extends gr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Qh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,p){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+p)+(l-o)/p;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var rd=new Z,ad=new Z,lh=new Qh,ch=new Qh,hh=new Qh,is=class extends Jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Z){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ad.subVectors(s[0],s[1]).add(s[0]),c=ad);let p=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(rd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=rd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(p),d),w=Math.pow(p.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);w<1e-4&&(w=1),x<1e-4&&(x=w),m<1e-4&&(m=w),lh.initNonuniformCatmullRom(c.x,p.x,f.x,h.x,x,w,m),ch.initNonuniformCatmullRom(c.y,p.y,f.y,h.y,x,w,m),hh.initNonuniformCatmullRom(c.z,p.z,f.z,h.z,x,w,m)}else this.curveType==="catmullrom"&&(lh.initCatmullRom(c.x,p.x,f.x,h.x,this.tension),ch.initCatmullRom(c.y,p.y,f.y,h.y,this.tension),hh.initCatmullRom(c.z,p.z,f.z,h.z,this.tension));return n.set(lh.calc(l),ch.calc(l),hh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function od(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Wp(i,t){let e=1-i;return e*e*t}function Xp(i,t){return 2*(1-i)*i*t}function qp(i,t){return i*i*t}function Yr(i,t,e,n){return Wp(i,t)+Xp(i,e)+qp(i,n)}function Yp(i,t){let e=1-i;return e*e*e*t}function Zp(i,t){let e=1-i;return 3*e*e*i*t}function Jp(i,t){return 3*(1-i)*i*i*t}function $p(i,t){return i*i*i*t}function Zr(i,t,e,n,s){return Yp(i,t)+Zp(i,e)+Jp(i,n)+$p(i,s)}var ma=class extends Jn{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(t,s.x,r.x,a.x,o.x),Zr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sl=class extends Jn{constructor(t=new Z,e=new Z,n=new Z,s=new Z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(t,s.x,r.x,a.x,o.x),Zr(t,s.y,r.y,a.y,o.y),Zr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ga=class extends Jn{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends Jn{constructor(t=new Z,e=new Z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Z){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xa=class extends Jn{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Yr(t,s.x,r.x,a.x),Yr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Jn{constructor(t=new Z,e=new Z,n=new Z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Z){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Yr(t,s.x,r.x,a.x),Yr(t,s.y,r.y,a.y),Yr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(od(o,l.x,c.x,h.x,p.x),od(o,l.y,c.y,h.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},al=Object.freeze({__proto__:null,ArcCurve:il,CatmullRomCurve3:is,CubicBezierCurve:ma,CubicBezierCurve3:sl,EllipseCurve:gr,LineCurve:ga,LineCurve3:rl,QuadraticBezierCurve:xa,QuadraticBezierCurve3:_a,SplineCurve:ya}),ol=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new al[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new al[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},va=class extends ol{constructor(t){super(),this.type="Path",this.currentPoint=new Tt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ga(this.currentPoint.clone(),new Tt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new xa(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ma(this.currentPoint.clone(),new Tt(t,e),new Tt(n,s),new Tt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ya(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new gr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ni=class extends va{constructor(t){super(t),this.uuid=Ai(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new va().fromJSON(s))}return this}};function Kp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=nf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=n0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,p=l;for(let f=e;f<s;f+=e){let d=i[f],x=i[f+1];d<o&&(o=d),x<l&&(l=x),d>h&&(h=d),x>p&&(p=x)}c=Math.max(h-o,p-l),c=c!==0?32767/c:0}return Ma(r,a,e,o,l,c,0),a}function nf(i,t,e,n,s){let r;if(s===f0(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=ld(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=ld(a/n|0,i[a],i[a+1],r);return r&&xr(r,r.next)&&(ba(r),r=r.next),r}function _s(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(xr(e,e.next)||ln(e.prev,e,e.next)===0)){if(ba(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ma(i,t,e,n,s,r,a){if(!i)return;!a&&r&&o0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?jp(i,n,s,r):Qp(i)){t.push(l.i,i.i,c.i),ba(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=t0(_s(i),t),Ma(i,t,e,n,s,r,2)):a===2&&e0(i,t,e,n,s,r):Ma(_s(i),t,e,n,s,r,1);break}}}function Qp(i){let t=i.prev,e=i,n=i.next;if(ln(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),p=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=f&&x.y>=p&&x.y<=d&&Vr(s,o,r,l,a,c,x.x,x.y)&&ln(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function jp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ln(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,p=r.y,f=a.y,d=Math.min(o,l,c),x=Math.min(h,p,f),w=Math.max(o,l,c),m=Math.max(h,p,f),g=xh(d,x,t,e,n),_=xh(w,m,t,e,n),P=i.prevZ,M=i.nextZ;for(;P&&P.z>=g&&M&&M.z<=_;){if(P.x>=d&&P.x<=w&&P.y>=x&&P.y<=m&&P!==s&&P!==a&&Vr(o,h,l,p,c,f,P.x,P.y)&&ln(P.prev,P,P.next)>=0||(P=P.prevZ,M.x>=d&&M.x<=w&&M.y>=x&&M.y<=m&&M!==s&&M!==a&&Vr(o,h,l,p,c,f,M.x,M.y)&&ln(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;P&&P.z>=g;){if(P.x>=d&&P.x<=w&&P.y>=x&&P.y<=m&&P!==s&&P!==a&&Vr(o,h,l,p,c,f,P.x,P.y)&&ln(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=w&&M.y>=x&&M.y<=m&&M!==s&&M!==a&&Vr(o,h,l,p,c,f,M.x,M.y)&&ln(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function t0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!xr(n,s)&&rf(n,e,e.next,s)&&Sa(n,s)&&Sa(s,n)&&(t.push(n.i,e.i,s.i),ba(e),ba(e.next),e=i=s),e=e.next}while(e!==i);return _s(e)}function e0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&h0(a,o)){let l=af(a,o);a=_s(a,a.next),l=_s(l,l.next),Ma(a,t,e,n,s,r,0),Ma(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function n0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=nf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(c0(c))}s.sort(i0);for(let r=0;r<s.length;r++)e=s0(s[r],e);return e}function i0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function s0(i,t){let e=r0(i,t);if(!e)return t;let n=af(e,i);return _s(n,n.next),_s(e,e.next)}function r0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(xr(i,e))return e;do{if(xr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&sf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);Sa(e,i)&&(p<h||p===h&&(e.x>a.x||e.x===a.x&&a0(a,e)))&&(a=e,h=p)}e=e.next}while(e!==o);return a}function a0(i,t){return ln(i.prev,i,t.prev)<0&&ln(t.next,i,i.next)<0}function o0(i,t,e,n){let s=i;do s.z===0&&(s.z=xh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,l0(s)}function l0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function xh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function c0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function sf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Vr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&sf(i,t,e,n,s,r,a,o)}function h0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!u0(i,t)&&(Sa(i,t)&&Sa(t,i)&&d0(i,t)&&(ln(i.prev,i,t.prev)||ln(i,t.prev,t))||xr(i,t)&&ln(i.prev,i,i.next)>0&&ln(t.prev,t,t.next)>0)}function ln(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function xr(i,t){return i.x===t.x&&i.y===t.y}function rf(i,t,e,n){let s=Uo(ln(i,t,e)),r=Uo(ln(i,t,n)),a=Uo(ln(e,n,i)),o=Uo(ln(e,n,t));return!!(s!==r&&a!==o||s===0&&No(i,e,t)||r===0&&No(i,n,t)||a===0&&No(e,i,n)||o===0&&No(e,t,n))}function No(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Uo(i){return i>0?1:i<0?-1:0}function u0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&rf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Sa(i,t){return ln(i.prev,i,i.next)<0?ln(i,t,i.next)>=0&&ln(i,i.prev,t)>=0:ln(i,t,i.prev)<0||ln(i,i.next,t)<0}function d0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function af(i,t){let e=_h(i.i,i.x,i.y),n=_h(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ld(i,t,e,n){let s=_h(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ba(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _h(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function f0(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var yh=class{static triangulate(t,e,n=2){return Kp(t,e,n)}},Si=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];cd(t),hd(n,t);let a=t.length;e.forEach(cd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,hd(n,e[l]);let o=yh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function cd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function hd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Vi=class i extends Xe{constructor(t=new ni([new Tt(.5,.5),new Tt(-.5,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ee(s,3)),this.setAttribute("uv",new ee(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,w=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:p0,P,M=!1,I,D,y,C;if(g){P=g.getSpacedPoints(h),M=!0,f=!1;let bt=g.isCatmullRomCurve3?g.closed:!1;I=g.computeFrenetFrames(h,bt),D=new Z,y=new Z,C=new Z}f||(m=0,d=0,x=0,w=0);let Y=o.extractPoints(c),z=Y.shape,H=Y.holes;if(!Si.isClockWise(z)){z=z.reverse();for(let bt=0,Bt=H.length;bt<Bt;bt++){let Ut=H[bt];Si.isClockWise(Ut)&&(H[bt]=Ut.reverse())}}function it(bt){let Ut=10000000000000001e-36,Yt=bt[0];for(let zt=1;zt<=bt.length;zt++){let be=zt%bt.length,oe=bt[be],Ie=oe.x-Yt.x,Fe=oe.y-Yt.y,ke=Ie*Ie+Fe*Fe,V=Math.max(Math.abs(oe.x),Math.abs(oe.y),Math.abs(Yt.x),Math.abs(Yt.y)),cn=Ut*V*V;if(ke<=cn){bt.splice(be,1),zt--;continue}Yt=oe}}it(z),H.forEach(it);let W=H.length,st=z;for(let bt=0;bt<W;bt++){let Bt=H[bt];z=z.concat(Bt)}function rt(bt,Bt,Ut){return Bt||xe("ExtrudeGeometry: vec does not exist"),bt.clone().addScaledVector(Bt,Ut)}let $=z.length;function pt(bt,Bt,Ut){let Yt,zt,be,oe=bt.x-Bt.x,Ie=bt.y-Bt.y,Fe=Ut.x-bt.x,ke=Ut.y-bt.y,V=oe*oe+Ie*Ie,cn=oe*ke-Ie*Fe;if(Math.abs(cn)>Number.EPSILON){let Le=Math.sqrt(V),Ge=Math.sqrt(Fe*Fe+ke*ke),Ft=Bt.x-Ie/Le,an=Bt.y+oe/Le,he=Ut.x-ke/Ge,se=Ut.y+Fe/Ge,F=((he-Ft)*ke-(se-an)*Fe)/(oe*ke-Ie*Fe);Yt=Ft+oe*F-bt.x,zt=an+Ie*F-bt.y;let S=Yt*Yt+zt*zt;if(S<=2)return new Tt(Yt,zt);be=Math.sqrt(S/2)}else{let Le=!1;oe>Number.EPSILON?Fe>Number.EPSILON&&(Le=!0):oe<-Number.EPSILON?Fe<-Number.EPSILON&&(Le=!0):Math.sign(Ie)===Math.sign(ke)&&(Le=!0),Le?(Yt=-Ie,zt=oe,be=Math.sqrt(V)):(Yt=oe,zt=Ie,be=Math.sqrt(V/2))}return new Tt(Yt/be,zt/be)}let ot=[];for(let bt=0,Bt=st.length,Ut=Bt-1,Yt=bt+1;bt<Bt;bt++,Ut++,Yt++)Ut===Bt&&(Ut=0),Yt===Bt&&(Yt=0),ot[bt]=pt(st[bt],st[Ut],st[Yt]);let St=[],Mt,Qt=ot.concat();for(let bt=0,Bt=W;bt<Bt;bt++){let Ut=H[bt];Mt=[];for(let Yt=0,zt=Ut.length,be=zt-1,oe=Yt+1;Yt<zt;Yt++,be++,oe++)be===zt&&(be=0),oe===zt&&(oe=0),Mt[Yt]=pt(Ut[Yt],Ut[be],Ut[oe]);St.push(Mt),Qt=Qt.concat(Mt)}let le;if(m===0)le=Si.triangulateShape(st,H);else{let bt=[],Bt=[];for(let Ut=0;Ut<m;Ut++){let Yt=Ut/m,zt=d*Math.cos(Yt*Math.PI/2),be=x*Math.sin(Yt*Math.PI/2)+w;for(let oe=0,Ie=st.length;oe<Ie;oe++){let Fe=rt(st[oe],ot[oe],be);ce(Fe.x,Fe.y,-zt),Yt===0&&bt.push(Fe)}for(let oe=0,Ie=W;oe<Ie;oe++){let Fe=H[oe];Mt=St[oe];let ke=[];for(let V=0,cn=Fe.length;V<cn;V++){let Le=rt(Fe[V],Mt[V],be);ce(Le.x,Le.y,-zt),Yt===0&&ke.push(Le)}Yt===0&&Bt.push(ke)}}le=Si.triangulateShape(bt,Bt)}let ft=le.length,Gt=x+w;for(let bt=0;bt<$;bt++){let Bt=f?rt(z[bt],Qt[bt],Gt):z[bt];M?(y.copy(I.normals[0]).multiplyScalar(Bt.x),D.copy(I.binormals[0]).multiplyScalar(Bt.y),C.copy(P[0]).add(y).add(D),ce(C.x,C.y,C.z)):ce(Bt.x,Bt.y,0)}for(let bt=1;bt<=h;bt++)for(let Bt=0;Bt<$;Bt++){let Ut=f?rt(z[Bt],Qt[Bt],Gt):z[Bt];M?(y.copy(I.normals[bt]).multiplyScalar(Ut.x),D.copy(I.binormals[bt]).multiplyScalar(Ut.y),C.copy(P[bt]).add(y).add(D),ce(C.x,C.y,C.z)):ce(Ut.x,Ut.y,p/h*bt)}for(let bt=m-1;bt>=0;bt--){let Bt=bt/m,Ut=d*Math.cos(Bt*Math.PI/2),Yt=x*Math.sin(Bt*Math.PI/2)+w;for(let zt=0,be=st.length;zt<be;zt++){let oe=rt(st[zt],ot[zt],Yt);ce(oe.x,oe.y,p+Ut)}for(let zt=0,be=H.length;zt<be;zt++){let oe=H[zt];Mt=St[zt];for(let Ie=0,Fe=oe.length;Ie<Fe;Ie++){let ke=rt(oe[Ie],Mt[Ie],Yt);M?ce(ke.x,ke.y+P[h-1].y,P[h-1].x+Ut):ce(ke.x,ke.y,p+Ut)}}}ne(),ue();function ne(){let bt=s.length/3;if(f){let Bt=0,Ut=$*Bt;for(let Yt=0;Yt<ft;Yt++){let zt=le[Yt];$e(zt[2]+Ut,zt[1]+Ut,zt[0]+Ut)}Bt=h+m*2,Ut=$*Bt;for(let Yt=0;Yt<ft;Yt++){let zt=le[Yt];$e(zt[0]+Ut,zt[1]+Ut,zt[2]+Ut)}}else{for(let Bt=0;Bt<ft;Bt++){let Ut=le[Bt];$e(Ut[2],Ut[1],Ut[0])}for(let Bt=0;Bt<ft;Bt++){let Ut=le[Bt];$e(Ut[0]+$*h,Ut[1]+$*h,Ut[2]+$*h)}}n.addGroup(bt,s.length/3-bt,0)}function ue(){let bt=s.length/3,Bt=0;Xt(st,Bt),Bt+=st.length;for(let Ut=0,Yt=H.length;Ut<Yt;Ut++){let zt=H[Ut];Xt(zt,Bt),Bt+=zt.length}n.addGroup(bt,s.length/3-bt,1)}function Xt(bt,Bt){let Ut=bt.length;for(;--Ut>=0;){let Yt=Ut,zt=Ut-1;zt<0&&(zt=bt.length-1);for(let be=0,oe=h+m*2;be<oe;be++){let Ie=$*be,Fe=$*(be+1),ke=Bt+Yt+Ie,V=Bt+zt+Ie,cn=Bt+zt+Fe,Le=Bt+Yt+Fe;me(ke,V,cn,Le)}}}function ce(bt,Bt,Ut){l.push(bt),l.push(Bt),l.push(Ut)}function $e(bt,Bt,Ut){Ce(bt),Ce(Bt),Ce(Ut);let Yt=s.length/3,zt=_.generateTopUV(n,s,Yt-3,Yt-2,Yt-1);we(zt[0]),we(zt[1]),we(zt[2])}function me(bt,Bt,Ut,Yt){Ce(bt),Ce(Bt),Ce(Yt),Ce(Bt),Ce(Ut),Ce(Yt);let zt=s.length/3,be=_.generateSideWallUV(n,s,zt-6,zt-3,zt-2,zt-1);we(be[0]),we(be[1]),we(be[3]),we(be[1]),we(be[2]),we(be[3])}function Ce(bt){s.push(l[bt*3+0]),s.push(l[bt*3+1]),s.push(l[bt*3+2])}function we(bt){r.push(bt.x),r.push(bt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return m0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new al[s.type]().fromJSON(s)),new i(n,t.options)}},p0={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Tt(r,a),new Tt(o,l),new Tt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],p=t[n*3+2],f=t[s*3],d=t[s*3+1],x=t[s*3+2],w=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Tt(a,1-l),new Tt(c,1-p),new Tt(f,1-x),new Tt(w,1-g)]:[new Tt(o,1-l),new Tt(h,1-p),new Tt(d,1-x),new Tt(m,1-g)]}};function m0(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ys=class i extends mr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ea=class i extends Xe{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ue(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,p=new Z,f=new Tt,d=new Z,x=new Z,w=new Z,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-m,d.z=g*0,w.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:w.normalize(),l.push(w.x,w.y,w.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.x+=w.x,d.y+=w.y,d.z+=w.z,d.normalize(),l.push(d.x,d.y,d.z),w.copy(x)}for(let _=0;_<=e;_++){let P=n+_*h*s,M=Math.sin(P),I=Math.cos(P);for(let D=0;D<=t.length-1;D++){p.x=t[D].x*M,p.y=t[D].y,p.z=t[D].x*I,a.push(p.x,p.y,p.z),f.x=_/e,f.y=D/(t.length-1),o.push(f.x,f.y);let y=l[3*D+0]*M,C=l[3*D+1],Y=l[3*D+0]*I;c.push(y,C,Y)}}for(let _=0;_<e;_++)for(let P=0;P<t.length-1;P++){let M=P+_*t.length,I=M,D=M+t.length,y=M+t.length+1,C=M+1;r.push(I,D,C),r.push(y,C,D)}this.setIndex(r),this.setAttribute("position",new ee(a,3)),this.setAttribute("uv",new ee(o,2)),this.setAttribute("normal",new ee(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Ta=class i extends mr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},gn=class i extends Xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,p=t/o,f=e/l,d=[],x=[],w=[],m=[];for(let g=0;g<h;g++){let _=g*f-a;for(let P=0;P<c;P++){let M=P*p-r;x.push(M,-_,0),w.push(0,0,1),m.push(P/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let P=_+c*g,M=_+c*(g+1),I=_+1+c*(g+1),D=_+1+c*g;d.push(P,M,D),d.push(M,I,D)}this.setIndex(d),this.setAttribute("position",new ee(x,3)),this.setAttribute("normal",new ee(w,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},wa=class i extends Xe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],p=t,f=(e-t)/s,d=new Z,x=new Tt;for(let w=0;w<=s;w++){for(let m=0;m<=n;m++){let g=r+m/n*a;d.x=p*Math.cos(g),d.y=p*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/e+1)/2,x.y=(d.y/e+1)/2,h.push(x.x,x.y)}p+=f}for(let w=0;w<s;w++){let m=w*(n+1);for(let g=0;g<n;g++){let _=g+m,P=_,M=_+n+1,I=_+n+2,D=_+1;o.push(P,M,D),o.push(M,I,D)}}this.setIndex(o),this.setAttribute("position",new ee(l,3)),this.setAttribute("normal",new ee(c,3)),this.setAttribute("uv",new ee(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Aa=class i extends Xe{constructor(t=new ni([new Tt(0,.5),new Tt(-.5,-.5),new Tt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ee(s,3)),this.setAttribute("normal",new ee(r,3)),this.setAttribute("uv",new ee(a,2));function c(h){let p=s.length/3,f=h.extractPoints(e),d=f.shape,x=f.holes;Si.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=x.length;m<g;m++){let _=x[m];Si.isClockWise(_)===!0&&(x[m]=_.reverse())}let w=Si.triangulateShape(d,x);for(let m=0,g=x.length;m<g;m++){let _=x[m];d=d.concat(_)}for(let m=0,g=d.length;m<g;m++){let _=d[m];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=w.length;m<g;m++){let _=w[m],P=_[0]+p,M=_[1]+p,I=_[2]+p;n.push(P,M,I),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return g0(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function g0(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ti=class i extends Xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],p=new Z,f=new Z,d=[],x=[],w=[],m=[];for(let g=0;g<=n;g++){let _=[],P=g/n,M=a+P*o,I=t*Math.cos(M),D=Math.sqrt(t*t-I*I),y=0;g===0&&a===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let C=0;C<=e;C++){let Y=C/e,z=s+Y*r;p.x=-D*Math.cos(z),p.y=I,p.z=D*Math.sin(z),x.push(p.x,p.y,p.z),f.copy(p).normalize(),w.push(f.x,f.y,f.z),m.push(Y+y,1-P),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let P=h[g][_+1],M=h[g][_],I=h[g+1][_],D=h[g+1][_+1];(g!==0||a>0)&&d.push(P,M,D),(g!==n-1||l<Math.PI)&&d.push(M,I,D)}this.setIndex(d),this.setAttribute("position",new ee(x,3)),this.setAttribute("normal",new ee(w,3)),this.setAttribute("uv",new ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var rn=class i extends Xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],p=[],f=new Z,d=new Z,x=new Z;for(let w=0;w<=n;w++){let m=a+w/n*o;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),x.subVectors(d,f).normalize(),h.push(x.x,x.y,x.z),p.push(g/s),p.push(w/n)}}for(let w=1;w<=n;w++)for(let m=1;m<=s;m++){let g=(s+1)*w+m-1,_=(s+1)*(w-1)+m-1,P=(s+1)*(w-1)+m,M=(s+1)*w+m;l.push(g,_,M),l.push(_,P,M)}this.setIndex(l),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(h,3)),this.setAttribute("uv",new ee(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var vs=class i extends Xe{constructor(t=new _a(new Z(-1,-1,0),new Z(-1,1,0),new Z(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new Z,l=new Z,c=new Tt,h=new Z,p=[],f=[],d=[],x=[];w(),this.setIndex(x),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(d,2));function w(){for(let P=0;P<e;P++)m(P);m(r===!1?e:0),_(),g()}function m(P){h=t.getPointAt(P/e,h);let M=a.normals[P],I=a.binormals[P];for(let D=0;D<=s;D++){let y=D/s*Math.PI*2,C=Math.sin(y),Y=-Math.cos(y);l.x=Y*M.x+C*I.x,l.y=Y*M.y+C*I.y,l.z=Y*M.z+C*I.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,p.push(o.x,o.y,o.z)}}function g(){for(let P=1;P<=e;P++)for(let M=1;M<=s;M++){let I=(s+1)*(P-1)+(M-1),D=(s+1)*P+(M-1),y=(s+1)*P+M,C=(s+1)*(P-1)+M;x.push(I,D,C),x.push(D,y,C)}}function _(){for(let P=0;P<=e;P++)for(let M=0;M<=s;M++)c.x=P/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new al[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ts(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ud(s))s.isRenderTargetTexture?(fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ud(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Nn(i){let t={};for(let e=0;e<i.length;e++){let n=Ts(i[e]);for(let s in n)t[s]=n[s]}return t}function ud(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function x0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Be.workingColorSpace}var of={clone:Ts,merge:Nn},_0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_0,this.fragmentShader=y0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=x0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new gt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Se().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ye().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ll=class extends ii{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ze=class extends fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ra=class extends fi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xa,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=El,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},cl=class extends fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hl=class extends fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ks(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ul=class extends ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mh:r=t,o=2*e-n;break;case gh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mh:a=t,l=2*n-e;break;case gh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(n-e)/(s-e),w=x*x,m=w*x,g=-f*m+2*f*w-f*x,_=(1+f)*m+(-1.5-2*f)*w+(-.5+f)*x+1,P=(-1-d)*m+(1.5+d)*w+.5*x,M=d*m-d*w;for(let I=0;I!==o;++I)r[I]=g*a[h+I]+_*a[c+I]+P*a[l+I]+M*a[p+I];return r}},dl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),p=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*p+a[l+f]*h;return r}},fl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pl=class extends ss{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let x=(n-e)/(s-e),w=1-x;for(let m=0;m!==o;++m)r[m]=a[c+m]*w+a[l+m]*x;return r}let f=o*2,d=t-1;for(let x=0;x!==o;++x){let w=a[c+x],m=a[l+x],g=d*f+x*2,_=p[g],P=p[g+1],M=t*f+x*2,I=h[M],D=h[M+1],y=M0(n,e,_,I,s);r[x]=lf(y,w,P,D,m)}return r}};function lf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function v0(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function M0(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=lf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=v0(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var $n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ks(e,this.TimeBufferType),this.values=Ks(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ks(t.times,Array),values:Ks(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Fo(t.settings)&&(n.settings={inTangents:Ks(t.settings.inTangents,Array),outTangents:Ks(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case Jo:e=this.InterpolantFactoryMethodLinear;break;case zo:e=this.InterpolantFactoryMethodSmooth;break;case fh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return fe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return zo;case this.InterpolantFactoryMethodBezier:return fh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Fo(this.settings)&&(dd(this.settings.inTangents,t),dd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Fo(this.settings)&&(fd(this.settings.inTangents,t),fd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(xe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(xe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){xe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){xe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&op(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){xe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,f=p-n,d=p+n;for(let x=0;x!==n;++x){let w=e[p+x];if(w!==e[f+x]||w!==e[d+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[p+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function dd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function fd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Jo;var rs=class extends $n{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Jr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}};ml.prototype.ValueTypeName="color";var gl=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}};gl.prototype.ValueTypeName="number";var xl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ca=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}};Ca.prototype.ValueTypeName="quaternion";Ca.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends $n{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Jr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}};_l.prototype.ValueTypeName="vector";var yl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return c.push(h,p),this},this.removeHandler=function(h){let p=c.indexOf(h);return p!==-1&&c.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=c.length;p<f;p+=2){let d=c[p],x=c[p+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cf=new yl,vl=class{constructor(t){this.manager=t!==void 0?t:cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=class extends yn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new gt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Pa=class extends _r{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},uh=new ye,pd=new Z,md=new Z,Ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new Je(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;pd.setFromMatrixPosition(t.matrixWorld),e.position.copy(pd),md.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(md),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){uh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(uh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===nr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(uh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oo=new Z,Bo=new Tn,vi=new Z,La=class extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oo,Bo,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Bo,vi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Oo,Bo,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oo,Bo,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},es=new Z,gd=new Tt,xd=new Tt,Ln=class extends La{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return sr*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(es.x,es.y).multiplyScalar(-t/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-t/es.z)}getViewSize(t,e){return this.getViewBounds(t,gd,xd),e.subVectors(xd,gd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var vh=class extends Ia{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0}},Da=class extends _r{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Na=class extends La{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mh=class extends Ia{constructor(){super(new Na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ua=class extends _r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new Mh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Qs=-90,js=1,yr=class extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(Qs,js,t,e);s.layers=this.layers,this.add(s);let r=new Ln(Qs,js,t,e);r.layers=this.layers,this.add(r);let a=new Ln(Qs,js,t,e);a.layers=this.layers,this.add(a);let o=new Ln(Qs,js,t,e);o.layers=this.layers,this.add(o);let l=new Ln(Qs,js,t,e);l.layers=this.layers,this.add(l);let c=new Ln(Qs,js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=w,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,f,d),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Ml=class extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var tu="\\[\\]\\.:\\/",S0=new RegExp("["+tu+"]","g"),eu="[^"+tu+"]",b0="[^"+tu.replace("\\.","")+"]",E0=/((?:WC+[\/:])*)/.source.replace("WC",eu),T0=/(WCOD+)?/.source.replace("WCOD",b0),w0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",eu),A0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",eu),R0=new RegExp("^"+E0+T0+w0+A0+"$"),C0=["material","materials","bones","map"],Sh=class{constructor(t,e,n){let s=n||on.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},on=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(S0,"")}static parseTrackName(t){let e=R0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);C0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};on.Composite=Sh;on.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};on.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};on.prototype.GetterByBindingType=[on.prototype._getValue_direct,on.prototype._getValue_array,on.prototype._getValue_arrayElement,on.prototype._getValue_toArray];on.prototype.SetterByBindingTypeAndVersioning=[[on.prototype._setValue_direct,on.prototype._setValue_direct_setNeedsUpdate,on.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[on.prototype._setValue_array,on.prototype._setValue_array_setNeedsUpdate,on.prototype._setValue_array_setMatrixWorldNeedsUpdate],[on.prototype._setValue_arrayElement,on.prototype._setValue_arrayElement_setNeedsUpdate,on.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[on.prototype._setValue_fromArray,on.prototype._setValue_fromArray_setNeedsUpdate,on.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yy=new Float32Array(1);var ou=class ou{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};ou.prototype.isMatrix2=!0;var bh=ou;function nu(i,t,e,n){let s=P0(n);switch(e){case kh:return i*t;case Il:return i*t/s.components*s.byteLength;case Ll:return i*t/s.components*s.byteLength;case ls:return i*t*2/s.components*s.byteLength;case Dl:return i*t*2/s.components*s.byteLength;case Gh:return i*t*3/s.components*s.byteLength;case si:return i*t*4/s.components*s.byteLength;case Nl:return i*t*4/s.components*s.byteLength;case za:case Ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ka:case Ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fl:case Bl:return Math.max(i,16)*Math.max(t,8)/4;case Ul:case Ol:return Math.max(i,8)*Math.max(t,8)/2;case zl:case Hl:case Gl:case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kl:case Va:case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ql:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Yl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Jl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case $l:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ic:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case sc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case rc:case ac:case oc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case lc:case cc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wa:case hc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function P0(i){switch(i){case Gn:case Oh:return{byteLength:1,components:1};case br:case Bh:case xi:return{byteLength:2,components:1};case Cl:case Pl:return{byteLength:2,components:4};case gi:case Rl:case Kn:return{byteLength:4,components:1};case zh:case Hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function If(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function L0(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,p=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let h=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,h);else{p.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<p.length;d++){let x=p[f],w=p[d];w.start<=x.start+x.count+1?x.count=Math.max(x.count,w.start+w.count-x.start):(++f,p[f]=w)}p.length=f+1;for(let d=0,x=p.length;d<x;d++){let w=p[d];i.bufferSubData(c,w.start*h.BYTES_PER_ELEMENT,h,w.start,w.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var D0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N0=`#ifdef USE_ALPHAHASH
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
#endif`,U0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,z0=`#ifdef USE_AOMAP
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
#endif`,H0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,k0=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,G0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q0=`#ifdef USE_IRIDESCENCE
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
#endif`,Y0=`#ifdef USE_BUMPMAP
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
#endif`,Z0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,j0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,nm=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,im=`vec3 transformedNormal = objectNormal;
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
#endif`,sm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,om=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",cm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,um=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_m=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ym=`#ifdef USE_GRADIENTMAP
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
}`,vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bm=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,Em=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,Pm=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Im=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Um=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Hm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gm=`#if defined( USE_POINTS_UV )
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
#endif`,Vm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ym=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zm=`#ifdef USE_MORPHTARGETS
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
#endif`,Jm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$m=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eg=`#ifdef USE_NORMALMAP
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
#endif`,ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,og=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,xg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,_g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,Sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wg=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dg=`uniform sampler2D t2D;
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`#include <common>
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
}`,zg=`#if DEPTH_PACKING == 3200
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
}`,Hg=`#define DISTANCE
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
}`,kg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`uniform float scale;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#define LAMBERT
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
}`,Jg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,$g=`#define MATCAP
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
}`,Kg=`#define MATCAP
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
}`,Qg=`#define NORMAL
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
}`,jg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,tx=`#define PHONG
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
}`,ex=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,nx=`#define STANDARD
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
}`,ix=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,sx=`#define TOON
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
}`,rx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,ax=`uniform float size;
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
}`,ox=`uniform vec3 diffuse;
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
}`,lx=`#include <common>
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
}`,cx=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,hx=`uniform float rotation;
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
}`,ux=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:D0,alphahash_pars_fragment:N0,alphamap_fragment:U0,alphamap_pars_fragment:F0,alphatest_fragment:O0,alphatest_pars_fragment:B0,aomap_fragment:z0,aomap_pars_fragment:H0,batching_pars_vertex:k0,batching_vertex:G0,begin_vertex:V0,beginnormal_vertex:W0,bsdfs:X0,iridescence_fragment:q0,bumpmap_pars_fragment:Y0,clipping_planes_fragment:Z0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:$0,clipping_planes_vertex:K0,color_fragment:Q0,color_pars_fragment:j0,color_pars_vertex:tm,color_vertex:em,common:nm,defaultnormal_vertex:im,displacementmap_pars_vertex:sm,displacementmap_vertex:rm,emissivemap_fragment:am,emissivemap_pars_fragment:om,colorspace_fragment:lm,colorspace_pars_fragment:cm,envmap_fragment:hm,envmap_common_pars_fragment:um,envmap_pars_fragment:dm,envmap_pars_vertex:fm,envmap_physical_pars_fragment:Em,envmap_vertex:pm,fog_vertex:mm,fog_pars_vertex:gm,fog_fragment:xm,fog_pars_fragment:_m,gradientmap_pars_fragment:ym,lightmap_pars_fragment:vm,lights_lambert_fragment:Mm,lights_lambert_pars_fragment:Sm,lights_pars_begin:bm,lights_toon_fragment:Tm,lights_toon_pars_fragment:wm,lights_phong_fragment:Am,lights_phong_pars_fragment:Rm,lights_physical_fragment:Cm,lights_physical_pars_fragment:Pm,lights_fragment_begin:Im,lights_fragment_maps:Lm,lights_fragment_end:Dm,lightprobes_pars_fragment:Nm,logdepthbuf_fragment:Um,logdepthbuf_pars_fragment:Fm,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:Bm,map_fragment:zm,map_pars_fragment:Hm,map_particle_fragment:km,map_particle_pars_fragment:Gm,metalnessmap_fragment:Vm,metalnessmap_pars_fragment:Wm,morphinstance_vertex:Xm,morphcolor_vertex:qm,morphnormal_vertex:Ym,morphtarget_pars_vertex:Zm,morphtarget_vertex:Jm,normal_fragment_begin:$m,normal_fragment_maps:Km,normal_pars_fragment:Qm,normal_pars_vertex:jm,normal_vertex:tg,normalmap_pars_fragment:eg,clearcoat_normal_fragment_begin:ng,clearcoat_normal_fragment_maps:ig,clearcoat_pars_fragment:sg,iridescence_pars_fragment:rg,opaque_fragment:ag,packing:og,premultiplied_alpha_fragment:lg,project_vertex:cg,dithering_fragment:hg,dithering_pars_fragment:ug,roughnessmap_fragment:dg,roughnessmap_pars_fragment:fg,shadowmap_pars_fragment:pg,shadowmap_pars_vertex:mg,shadowmap_vertex:gg,shadowmask_pars_fragment:xg,skinbase_vertex:_g,skinning_pars_vertex:yg,skinning_vertex:vg,skinnormal_vertex:Mg,specularmap_fragment:Sg,specularmap_pars_fragment:bg,tonemapping_fragment:Eg,tonemapping_pars_fragment:Tg,transmission_fragment:wg,transmission_pars_fragment:Ag,uv_pars_fragment:Rg,uv_pars_vertex:Cg,uv_vertex:Pg,worldpos_vertex:Ig,background_vert:Lg,background_frag:Dg,backgroundCube_vert:Ng,backgroundCube_frag:Ug,cube_vert:Fg,cube_frag:Og,depth_vert:Bg,depth_frag:zg,distance_vert:Hg,distance_frag:kg,equirect_vert:Gg,equirect_frag:Vg,linedashed_vert:Wg,linedashed_frag:Xg,meshbasic_vert:qg,meshbasic_frag:Yg,meshlambert_vert:Zg,meshlambert_frag:Jg,meshmatcap_vert:$g,meshmatcap_frag:Kg,meshnormal_vert:Qg,meshnormal_frag:jg,meshphong_vert:tx,meshphong_frag:ex,meshphysical_vert:nx,meshphysical_frag:ix,meshtoon_vert:sx,meshtoon_frag:rx,points_vert:ax,points_frag:ox,shadow_vert:lx,shadow_frag:cx,sprite_vert:hx,sprite_frag:ux},Jt={common:{diffuse:{value:new gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Se}},envmap:{envMap:{value:null},envMapRotation:{value:new Se},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Se},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0},uvTransform:{value:new Se}},sprite:{diffuse:{value:new gt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Se},alphaMap:{value:null},alphaMapTransform:{value:new Se},alphaTest:{value:0}}},Ci={basic:{uniforms:Nn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:Nn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new gt(0)},envMapIntensity:{value:1}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:Nn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new gt(0)},specular:{value:new gt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:Nn([Jt.common,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.roughnessmap,Jt.metalnessmap,Jt.fog,Jt.lights,{emissive:{value:new gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:Nn([Jt.common,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.gradientmap,Jt.fog,Jt.lights,{emissive:{value:new gt(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:Nn([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:Nn([Jt.points,Jt.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:Nn([Jt.common,Jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:Nn([Jt.common,Jt.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:Nn([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:Nn([Jt.sprite,Jt.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Se}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distance:{uniforms:Nn([Jt.common,Jt.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distance_vert,fragmentShader:De.distance_frag},shadow:{uniforms:Nn([Jt.lights,Jt.fog,{color:{value:new gt(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};Ci.physical={uniforms:Nn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Se},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Se},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Se},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Se},sheen:{value:0},sheenColor:{value:new gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Se},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Se},attenuationDistance:{value:0},attenuationColor:{value:new gt(0)},specularColor:{value:new gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Se},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Se}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var fc={r:0,b:0,g:0},dx=new ye,Lf=new Se;Lf.set(-1,0,0,0,1,0,0,0,1);function fx(i,t,e,n,s,r){let a=new gt(0),o=s===!0?0:1,l,c,h=null,p=0,f=null;function d(_){let P=_.isScene===!0?_.background:null;if(P&&P.isTexture){let M=_.backgroundBlurriness>0;P=t.get(P,M)}return P}function x(_){let P=!1,M=d(_);M===null?m(a,o):M&&M.isColor&&(m(M,1),P=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?e.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(_,P){let M=d(P);M&&M.isCubeTexture?(c===void 0&&(c=new sn(new Te(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:Ts(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,D,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(dx.makeRotationFromEuler(P.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lf),c.material.toneMapped=Be.getTransfer(M.colorSpace)!==Ye,(h!==M||p!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,p=M.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new sn(new gn(2,2),new ii({name:"BackgroundMaterial",uniforms:Ts(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=Be.getTransfer(M.colorSpace)!==Ye,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||p!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,p=M.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function m(_,P){_.getRGB(fc,jh(i)),e.buffers.color.setClear(fc.r,fc.g,fc.b,P,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,P=1){a.set(_),o=P,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:x,addToRenderList:w,dispose:g}}function px(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(H,O,it,W,st){let rt=!1,$=p(H,W,it,O);r!==$&&(r=$,c(r.object)),rt=d(H,W,it,st),rt&&x(H,W,it,st),st!==null&&t.update(st,i.ELEMENT_ARRAY_BUFFER),(rt||a)&&(a=!1,M(H,O,it,W),st!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(st).buffer))}function l(){return i.createVertexArray()}function c(H){return i.bindVertexArray(H)}function h(H){return i.deleteVertexArray(H)}function p(H,O,it,W){let st=W.wireframe===!0,rt=n[O.id];rt===void 0&&(rt={},n[O.id]=rt);let $=H.isInstancedMesh===!0?H.id:0,pt=rt[$];pt===void 0&&(pt={},rt[$]=pt);let ot=pt[it.id];ot===void 0&&(ot={},pt[it.id]=ot);let St=ot[st];return St===void 0&&(St=f(l()),ot[st]=St),St}function f(H){let O=[],it=[],W=[];for(let st=0;st<e;st++)O[st]=0,it[st]=0,W[st]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:it,attributeDivisors:W,object:H,attributes:{},index:null}}function d(H,O,it,W){let st=r.attributes,rt=O.attributes,$=0,pt=it.getAttributes();for(let ot in pt)if(pt[ot].location>=0){let Mt=st[ot],Qt=rt[ot];if(Qt===void 0&&(ot==="instanceMatrix"&&H.instanceMatrix&&(Qt=H.instanceMatrix),ot==="instanceColor"&&H.instanceColor&&(Qt=H.instanceColor)),Mt===void 0||Mt.attribute!==Qt||Qt&&Mt.data!==Qt.data)return!0;$++}return r.attributesNum!==$||r.index!==W}function x(H,O,it,W){let st={},rt=O.attributes,$=0,pt=it.getAttributes();for(let ot in pt)if(pt[ot].location>=0){let Mt=rt[ot];Mt===void 0&&(ot==="instanceMatrix"&&H.instanceMatrix&&(Mt=H.instanceMatrix),ot==="instanceColor"&&H.instanceColor&&(Mt=H.instanceColor));let Qt={};Qt.attribute=Mt,Mt&&Mt.data&&(Qt.data=Mt.data),st[ot]=Qt,$++}r.attributes=st,r.attributesNum=$,r.index=W}function w(){let H=r.newAttributes;for(let O=0,it=H.length;O<it;O++)H[O]=0}function m(H){g(H,0)}function g(H,O){let it=r.newAttributes,W=r.enabledAttributes,st=r.attributeDivisors;it[H]=1,W[H]===0&&(i.enableVertexAttribArray(H),W[H]=1),st[H]!==O&&(i.vertexAttribDivisor(H,O),st[H]=O)}function _(){let H=r.newAttributes,O=r.enabledAttributes;for(let it=0,W=O.length;it<W;it++)O[it]!==H[it]&&(i.disableVertexAttribArray(it),O[it]=0)}function P(H,O,it,W,st,rt,$){$===!0?i.vertexAttribIPointer(H,O,it,st,rt):i.vertexAttribPointer(H,O,it,W,st,rt)}function M(H,O,it,W){w();let st=W.attributes,rt=it.getAttributes(),$=O.defaultAttributeValues;for(let pt in rt){let ot=rt[pt];if(ot.location>=0){let St=st[pt];if(St===void 0&&(pt==="instanceMatrix"&&H.instanceMatrix&&(St=H.instanceMatrix),pt==="instanceColor"&&H.instanceColor&&(St=H.instanceColor)),St!==void 0){let Mt=St.normalized,Qt=St.itemSize,le=t.get(St);if(le===void 0)continue;let ft=le.buffer,Gt=le.type,ne=le.bytesPerElement,ue=Gt===i.INT||Gt===i.UNSIGNED_INT||St.gpuType===Rl;if(St.isInterleavedBufferAttribute){let Xt=St.data,ce=Xt.isInterleavedBuffer===!0?Xt.stride:Xt.itemSize,$e=St.offset;if(Xt.isInstancedInterleavedBuffer||Xt.isInstancedBufferAttribute){for(let me=0;me<ot.locationSize;me++)g(ot.location+me,Xt.meshPerAttribute);H.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=Xt.meshPerAttribute*Xt.count)}else for(let me=0;me<ot.locationSize;me++)m(ot.location+me);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let me=0;me<ot.locationSize;me++)P(ot.location+me,Qt/ot.locationSize,Gt,Mt,ce*ne,($e+Qt/ot.locationSize*me)*ne,ue)}else{if(St.isInstancedBufferAttribute){for(let Xt=0;Xt<ot.locationSize;Xt++)g(ot.location+Xt,St.meshPerAttribute);H.isInstancedMesh!==!0&&W._maxInstanceCount===void 0&&(W._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Xt=0;Xt<ot.locationSize;Xt++)m(ot.location+Xt);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let Xt=0;Xt<ot.locationSize;Xt++)P(ot.location+Xt,Qt/ot.locationSize,Gt,Mt,Qt*ne,Qt/ot.locationSize*Xt*ne,ue)}}else if($!==void 0){let Mt=$[pt];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv(ot.location,Mt);break;case 3:i.vertexAttrib3fv(ot.location,Mt);break;case 4:i.vertexAttrib4fv(ot.location,Mt);break;default:i.vertexAttrib1fv(ot.location,Mt)}}}}_()}function I(){Y();for(let H in n){let O=n[H];for(let it in O){let W=O[it];for(let st in W){let rt=W[st];for(let $ in rt)h(rt[$].object),delete rt[$];delete W[st]}}delete n[H]}}function D(H){if(n[H.id]===void 0)return;let O=n[H.id];for(let it in O){let W=O[it];for(let st in W){let rt=W[st];for(let $ in rt)h(rt[$].object),delete rt[$];delete W[st]}}delete n[H.id]}function y(H){for(let O in n){let it=n[O];for(let W in it){let st=it[W];if(st[H.id]===void 0)continue;let rt=st[H.id];for(let $ in rt)h(rt[$].object),delete rt[$];delete st[H.id]}}}function C(H){for(let O in n){let it=n[O],W=H.isInstancedMesh===!0?H.id:0,st=it[W];if(st!==void 0){for(let rt in st){let $=st[rt];for(let pt in $)h($[pt].object),delete $[pt];delete st[rt]}delete it[W],Object.keys(it).length===0&&delete n[O]}}}function Y(){z(),a=!0,r!==s&&(r=s,c(r.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:Y,resetDefaultState:z,dispose:I,releaseStatesOfGeometry:D,releaseStatesOfObject:C,releaseStatesOfProgram:y,initAttributes:w,enableAttribute:m,disableUnusedAttributes:_}}function mx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function gx(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==si&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let C=y===xi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Gn&&y!==Kn&&!C&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(fe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:x,maxTextureSize:w,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:P,maxFragmentUniforms:M,maxSamples:I,samples:D}}function xx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new hi,o=new Se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let d=p.length!==0||f||n!==0||s;return s=f,n=p.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=h(p,f,0)},this.setState=function(p,f,d){let x=p.clippingPlanes,w=p.clipIntersection,m=p.clipShadows,g=i.get(p);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,P=_*4,M=g.clippingState||null;l.value=M,M=h(x,f,P,d);for(let I=0;I!==P;++I)M[I]=e[I];g.clippingState=M,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,f,d,x){let w=p!==null?p.length:0,m=null;if(w!==0){if(m=l.value,x!==!0||m===null){let g=d+w*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let P=0,M=d;P!==w;++P,M+=4)a.copy(p[P]).applyMatrix4(_,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,m}}var Za=class extends Zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ha(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Te(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Rn,blending:Ms});r.uniforms.tEquirect.value=e;let a=new sn(s,r),o=e.minFilter;return e.minFilter===Wi&&(e.minFilter=Fn),new yr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},hf=256,_x=3,yx=20,Df=256,Nf=16,vx=3,Mx=new Z,Sx=new gt,mc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new yr(1,10,null),this._boxMesh=new sn(new Te(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Mx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,x=l.autoClearStencil,w=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(t.background=l.getClearColor(Sx));let m=new yr(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=x,t.background=w,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ff(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hf,Jh(t))}_fromTexture(t,e){t.mapping===bs||t.mapping===Sr?this._setSize(t.image.length===0?hf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=uf(t,!1,!1),n=Math.log2(t)-_x;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=uf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===bs||t.mapping===Sr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ff()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=df()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bx(),this._integrationMaterial=Ex());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Nf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-vx)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Df*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Tx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function uf(i,t,e){return new Za(i,{minFilter:Wi,generateMipmaps:t,type:xi,colorSpace:$r,depthBuffer:e})}function Ja(i,t,e){return new ii({name:i,uniforms:t,vertexShader:De.cube_vert,fragmentShader:e,side:Rn,blending:Ms,depthTest:!1,depthWrite:!1})}function bx(){return Ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Df}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ex(){return Ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Tx(){return Ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${yx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function df(){return Ja("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function ff(){return Ja("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Tl||d===wl)if(t.has(f)){let x=t.get(f).texture;return o(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let w=new Za(x.height);return w.fromEquirectangularTexture(i,f),t.set(f,w),f.addEventListener("dispose",c),o(w.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,x=d===Tl||d===wl,w=d===bs||d===Sr;if(x||w){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new mc(i)),m=x?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return x&&_&&_.height>0||w&&_&&l(_)?(n===null&&(n=new mc(i)),m=x?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Tl?f.mapping=bs:d===wl&&(f.mapping=Sr),f}function l(f){let d=0,x=6;for(let w=0;w<x;w++)f[w]!==void 0&&d++;return d===x}function c(f){let d=f.target;d.removeEventListener("dispose",c);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Ax(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wr("WebGLRenderer: "+n+" extension not supported."),s}}}function Rx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let m in x.attributes)t.remove(x.attributes[m]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let w=r.get(x);w&&(t.remove(w),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,w){return s[w.id]!==void 0||(w.addEventListener("dispose",o),s[w.id]=new WeakRef(w),a.register(w,w.id,w),e.memory.geometries++),w}function h(x){let w=x.attributes;for(let m in w)t.update(w[m],i.ARRAY_BUFFER)}function p(x){let w=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let _=w!==null?w.array.length:m.array.length/3-1,P=m.count>=65535?sa:xs,M=new P(Math.ceil(_/3)*6,1),I=M.array;if(w!==null){let y=w.array;g=w.version;for(let C=0,Y=0;C<_;C+=3){let z=y[C+0],H=y[C+1],O=y[C+2];I[Y++]=z,I[Y++]=H,I[Y++]=H,I[Y++]=O,I[Y++]=O,I[Y++]=z}}else{g=m.version;for(let y=0,C=0;y<_;y+=3){let Y=y+0,z=y+1,H=y+2;I[C++]=Y,I[C++]=z,I[C++]=z,I[C++]=H,I[C++]=H,I[C++]=Y}}M.version=g;let D=r.get(x);D&&t.remove(D),r.set(x,M)}function f(x){let w=r.get(x);if(w){let m=x.index;m!==null&&w.version<m.version&&p(x)}else p(x);return r.get(x)}function d(){for(let x in s){let w=s[x].deref();w!==void 0&&l(w)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Cx(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*a),e.update(f,n,1)}function c(p,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,p*a,d),e.update(f,n,d))}function h(p,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,d);let w=0;for(let m=0;m<d;m++)w+=f[m];e.update(w,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Px(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ix(i,t,e){let n=new WeakMap,s=new Je;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==p){let Y=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",Y)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],P=0;d===!0&&(P=1),x===!0&&(P=2),w===!0&&(P=3);let M=o.attributes.position.count*P,I=1;M>t.maxTextureSize&&(I=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let D=new Float32Array(M*I*4*p),y=new ta(D,M,I,p);y.type=Kn,y.needsUpdate=!0;let C=P*4;for(let z=0;z<p;z++){let H=m[z],O=g[z],it=_[z],W=M*I*4*z;for(let st=0;st<H.count;st++){let rt=st*C;d===!0&&(s.fromBufferAttribute(H,st),D[W+rt+0]=s.x,D[W+rt+1]=s.y,D[W+rt+2]=s.z,D[W+rt+3]=0),x===!0&&(s.fromBufferAttribute(O,st),D[W+rt+4]=s.x,D[W+rt+5]=s.y,D[W+rt+6]=s.z,D[W+rt+7]=0),w===!0&&(s.fromBufferAttribute(it,st),D[W+rt+8]=s.x,D[W+rt+9]=s.y,D[W+rt+10]=s.z,D[W+rt+11]=it.itemSize===4?s.w:1)}}f={count:p,texture:y,size:new Tt(M,I)},n.set(o,f),o.addEventListener("dispose",Y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let w=0;w<c.length;w++)d+=c[w];let x=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Lx(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,p=c.geometry,f=t.get(c,p);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Dx={[Ph]:"LINEAR_TONE_MAPPING",[Ih]:"REINHARD_TONE_MAPPING",[Lh]:"CINEON_TONE_MAPPING",[Oa]:"ACES_FILMIC_TONE_MAPPING",[Nh]:"AGX_TONE_MAPPING",[Uh]:"NEUTRAL_TONE_MAPPING",[Dh]:"CUSTOM_TONE_MAPPING"};function Nx(i,t,e,n,s,r){let a=new Zn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Xe;h.setAttribute("position",new ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ee([0,2,0,0,2,0],2));let p=new ll({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new sn(h,p),d=new Na(-1,1,1,-1,0,1),x=null,w=null,m=!1,g,_=null,P=[],M=!1;this.setSize=function(I,D){a.setSize(I,D),o!==null&&o.setSize(I,D),l!==null&&l.setSize(I,D);for(let y=0;y<P.length;y++){let C=P[y];C.setSize&&C.setSize(I,D)}},this.setEffects=function(I){P=I,M=P.length>0&&P[0].isRenderPass===!0;let D=a.width,y=a.height;P.length>0&&o===null&&(o=new Zn(D,y,{type:xi,depthBuffer:!1,stencilBuffer:!1}),l=new Zn(D,y,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&P.some(Y=>Y.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Gi(D,y),r===!0&&(c.format=Xi,c.type=Es)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let Y=0;Y<P.length;Y++){let z=P[Y];z.setSize&&z.setSize(D,y),C&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(I,D){if(m||I.toneMapping===wi&&P.length===0)return!1;if(_=D,D!==null){let y=D.width,C=D.height;(a.width!==y||a.height!==C)&&this.setSize(y,C)}return M===!1&&I.setRenderTarget(a),g=I.toneMapping,I.toneMapping=wi,!0},this.hasRenderPass=function(){return M},this.end=function(I,D){I.toneMapping=g,m=!0;let y=a,C=o;for(let Y=0;Y<P.length;Y++){let z=P[Y];z.enabled!==!1&&(z.render(I,C,y,D),z.needsSwap!==!1&&(y=C,C=C===o?l:o))}if(x!==I.outputColorSpace||w!==I.toneMapping){x=I.outputColorSpace,w=I.toneMapping,p.defines={},Be.getTransfer(x)===Ye&&(p.defines.SRGB_TRANSFER="");let Y=Dx[w];Y&&(p.defines[Y]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,I.setRenderTarget(_),I.render(f,d),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var Uf=new On,Ff=new Gi(1,1),Of=new ua(1),Bf=new ta,zf=new Qo,Hf=new ha,pf=[],mf=[],gf=new Float32Array(16),xf=new Float32Array(9),_f=new Float32Array(4);function Tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=pf[s];if(r===void 0&&(r=new Float32Array(s),pf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function vn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xc(i,t){let e=mf[t];e===void 0&&(e=new Int32Array(t),mf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ux(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2fv(this.addr,t),Mn(e,t)}}function Ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;i.uniform3fv(this.addr,t),Mn(e,t)}}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4fv(this.addr,t),Mn(e,t)}}function zx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,n))return;_f.set(n),i.uniformMatrix2fv(this.addr,!1,_f),Mn(e,n)}}function Hx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,n))return;xf.set(n),i.uniformMatrix3fv(this.addr,!1,xf),Mn(e,n)}}function kx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(vn(e,n))return;gf.set(n),i.uniformMatrix4fv(this.addr,!1,gf),Mn(e,n)}}function Gx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2iv(this.addr,t),Mn(e,t)}}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3iv(this.addr,t),Mn(e,t)}}function Xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4iv(this.addr,t),Mn(e,t)}}function qx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;i.uniform2uiv(this.addr,t),Mn(e,t)}}function Zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;i.uniform3uiv(this.addr,t),Mn(e,t)}}function Jx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;i.uniform4uiv(this.addr,t),Mn(e,t)}}function _c(i){return i.version===0&&(i.compareFunction=Xh,i.needsUpdate=!0),i}function $x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_c(Ff):r=Uf,e.setTexture2D(t||r,s)}function Kx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zf,s)}function Qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_c(Of):r=Hf,e.setTextureCube(t||r,s)}function jx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Bf,s)}function t_(i){switch(i){case 5126:return Ux;case 35664:return Fx;case 35665:return Ox;case 35666:return Bx;case 35674:return zx;case 35675:return Hx;case 35676:return kx;case 5124:case 35670:return Gx;case 35667:case 35671:return Vx;case 35668:case 35672:return Wx;case 35669:case 35673:return Xx;case 5125:return qx;case 36294:return Yx;case 36295:return Zx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return $x;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return jx}}function e_(i,t){i.uniform1fv(this.addr,t)}function n_(i,t){let e=Tr(t,this.size,2);i.uniform2fv(this.addr,e)}function i_(i,t){let e=Tr(t,this.size,3);i.uniform3fv(this.addr,e)}function s_(i,t){let e=Tr(t,this.size,4);i.uniform4fv(this.addr,e)}function r_(i,t){let e=Tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function a_(i,t){let e=Tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function o_(i,t){let e=Tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function l_(i,t){i.uniform1iv(this.addr,t)}function c_(i,t){i.uniform2iv(this.addr,t)}function h_(i,t){i.uniform3iv(this.addr,t)}function u_(i,t){i.uniform4iv(this.addr,t)}function d_(i,t){i.uniform1uiv(this.addr,t)}function f_(i,t){i.uniform2uiv(this.addr,t)}function p_(i,t){i.uniform3uiv(this.addr,t)}function m_(i,t){i.uniform4uiv(this.addr,t)}function g_(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=_c(Ff):a=Uf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function x_(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||zf,r[a])}function __(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=_c(Of):a=Hf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function y_(i,t,e){let n=this.cache,s=t.length,r=xc(e,s);vn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Bf,r[a])}function v_(i){switch(i){case 5126:return e_;case 35664:return n_;case 35665:return i_;case 35666:return s_;case 35674:return r_;case 35675:return a_;case 35676:return o_;case 5124:case 35670:return l_;case 35667:case 35671:return c_;case 35668:case 35672:return h_;case 35669:case 35673:return u_;case 5125:return d_;case 36294:return f_;case 36295:return p_;case 36296:return m_;case 35678:case 36198:case 36298:case 36306:case 35682:return g_;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return y_}}var hu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=t_(e.type)}},uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=v_(e.type)}},du=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},lu=/(\w+)(\])?(\[|\.)?/g;function yf(i,t){i.seq.push(t),i.map[t.id]=t}function M_(i,t,e){let n=i.name,s=n.length;for(lu.lastIndex=0;;){let r=lu.exec(n),a=lu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){yf(e,c===void 0?new hu(o,i,t):new uu(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new du(o),yf(e,p)),e=p}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);M_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function vf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var S_=37297,b_=0;function E_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Mf=new Se;function T_(i){Be._getMatrix(Mf,Be.workingColorSpace,i);let t=`mat3( ${Mf.elements.map(e=>e.toFixed(4))} )`;switch(Be.getTransfer(i)){case Kr:return[t,"LinearTransferOETF"];case Ye:return[t,"sRGBTransferOETF"];default:return fe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+E_(i.getShaderSource(t),o)}else return r}function w_(i,t){let e=T_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var A_={[Ph]:"Linear",[Ih]:"Reinhard",[Lh]:"Cineon",[Oa]:"ACESFilmic",[Nh]:"AgX",[Uh]:"Neutral",[Dh]:"Custom"};function R_(i,t){let e=A_[t];return e===void 0?(fe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var pc=new Z;function C_(){Be.getLuminanceCoefficients(pc);let i=pc.x.toFixed(4),t=pc.y.toFixed(4),e=pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function P_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ya).join(`
`)}function I_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function L_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ya(i){return i!==""}function bf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ef(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var D_=/^[ \t]*#include +<([\w\d./]+)>/gm;function fu(i){return i.replace(D_,N_)}function N_(i,t){let e=De[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return fu(e)}var U_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tf(i){return i.replace(U_,F_)}function F_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var O_={[Fa]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function B_(i){return O_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var z_={[Sr]:"ENVMAP_MODE_REFRACTION"};function H_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":z_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var k_={[El]:"ENVMAP_BLENDING_MULTIPLY",[Bd]:"ENVMAP_BLENDING_MIX",[zd]:"ENVMAP_BLENDING_ADD"};function G_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":k_[i.combine]||"ENVMAP_BLENDING_NONE"}function V_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=B_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=H_(e),p=G_(e),f=P_(e),d=I_(r),x=s.createProgram(),w,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ya).join(`
`),w.length>0&&(w+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ya).join(`
`),m.length>0&&(m+=`
`)):(w=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ya).join(`
`),m=[wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?De.tonemapping_pars_fragment:"",e.toneMapping!==wi?R_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,w_("linearToOutputTexel",e.outputColorSpace),C_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ya).join(`
`)),a=fu(a),a=bf(a,e),a=Ef(a,e),o=fu(o),o=bf(o,e),o=Ef(o,e),a=Tf(a),o=Tf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,w=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,m=["#define varying in",e.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+w+a,P=g+m+o,M=vf(s,s.VERTEX_SHADER,_),I=vf(s,s.FRAGMENT_SHADER,P);s.attachShader(x,M),s.attachShader(x,I),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function D(z){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(x)||"",O=s.getShaderInfoLog(M)||"",it=s.getShaderInfoLog(I)||"",W=H.trim(),st=O.trim(),rt=it.trim(),$=!0,pt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,I);else{let ot=Sf(s,M,"vertex"),St=Sf(s,I,"fragment");xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+W+`
`+ot+`
`+St)}else W!==""?fe("WebGLProgram: Program Info Log:",W):(st===""||rt==="")&&(pt=!1);pt&&(z.diagnostics={runnable:$,programLog:W,vertexShader:{log:st,prefix:w},fragmentShader:{log:rt,prefix:m}})}s.deleteShader(M),s.deleteShader(I),y=new Er(s,x),C=L_(s,x)}let y;this.getUniforms=function(){return y===void 0&&D(this),y};let C;this.getAttributes=function(){return C===void 0&&D(this),C};let Y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Y===!1&&(Y=s.getProgramParameter(x,S_)),Y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=b_++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=I,this}var W_=0,pu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new mu(t),e.set(t,n)),n}},mu=class{constructor(t){this.id=W_++,this.code=t,this.usedTimes=0}};function X_(i){return i===ls||i===Va||i===Wa}function q_(i,t,e,n,s,r){let a=new ea,o=new pu,l=new Set,c=[],h=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,C,Y,z,H,O){let it=z.fog,W=H.geometry,st=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?z.environment:null,rt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,$=t.get(y.envMap||st,rt),pt=f[y.type],ot=n.precision;y.precision!==null&&(ot=n.getMaxPrecision(y.precision),ot!==y.precision&&fe("WebGLProgram.getParameters:",y.precision,"not supported, using",ot,"instead."));let St=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Mt=St!==void 0?St.length:0,Qt=0;W.morphAttributes.position!==void 0&&(Qt=1),W.morphAttributes.normal!==void 0&&(Qt=2),W.morphAttributes.color!==void 0&&(Qt=3);let le,ft,Gt,ne;if(pt){let Zt=Ci[pt];le=Zt.vertexShader,ft=Zt.fragmentShader}else{le=y.vertexShader,ft=y.fragmentShader;let Zt=o.getVertexShaderStage(y),qe=o.getFragmentShaderStage(y);o.update(y,Zt,qe),Gt=Zt.id,ne=qe.id}let ue=i.getRenderTarget(),Xt=i.state.buffers.depth.getReversed(),ce=H.isInstancedMesh===!0,$e=H.isBatchedMesh===!0,me=!!y.map,Ce=!!y.matcap,we=!!$,bt=we&&$.isPMREMTexture===!0,Bt=!!y.aoMap,Ut=!!y.lightMap,Yt=!!y.bumpMap&&y.wireframe===!1,zt=!!y.normalMap,be=!!y.displacementMap,oe=!!y.emissiveMap,Ie=!!y.metalnessMap,Fe=!!y.roughnessMap,ke=y.anisotropy>0,V=y.clearcoat>0,cn=y.diffuseRoughness>0,Le=y.dispersion>0,Ge=y.retroreflectivity>0,Ft=y.iridescence>0,an=y.sheen>0,he=y.transmission>0,se=ke&&!!y.anisotropyMap,F=V&&!!y.clearcoatMap,S=V&&!!y.clearcoatNormalMap,K=V&&!!y.clearcoatRoughnessMap,wt=cn&&!!y.diffuseRoughnessMap,yt=Ft&&!!y.iridescenceMap,Ct=Ft&&!!y.iridescenceThicknessMap,It=an&&!!y.sheenColorMap,dt=an&&!!y.sheenRoughnessMap,mt=!!y.specularMap,Ot=!!y.specularColorMap,G=!!y.specularIntensityMap,xt=he&&!!y.transmissionMap,ht=he&&!!y.thicknessMap,Lt=!!y.gradientMap,Rt=!!y.alphaMap,Dt=y.alphaTest>0,ae=!!y.alphaHash,Ee=!!y.extensions,At=wi;y.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(At=i.toneMapping);let de=bt?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Ae={shaderID:pt,shaderType:y.type,shaderName:y.name,vertexShader:le,fragmentShader:ft,defines:y.defines,customVertexShaderID:Gt,customFragmentShaderID:ne,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:ot,batching:$e,batchingColor:$e&&H._colorsTexture!==null,instancing:ce,instancingColor:ce&&H.instanceColor!==null,instancingMorph:ce&&H.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Be.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:me,matcap:Ce,envMap:we,envMapMode:we&&$.mapping,envMapPMREM:bt,envMapMaxLod:bt?de.length-1:null,envMapSize:bt?de[0].width:null,aoMap:Bt,lightMap:Ut,bumpMap:Yt,normalMap:zt,displacementMap:be,emissiveMap:oe,normalMapObjectSpace:zt&&y.normalMapType===Vd,normalMapTangentSpace:zt&&y.normalMapType===Xa,packedNormalMap:zt&&y.normalMapType===Xa&&X_(y.normalMap.format),metalnessMap:Ie,roughnessMap:Fe,anisotropy:ke,anisotropyMap:se,clearcoat:V,clearcoatMap:F,clearcoatNormalMap:S,clearcoatRoughnessMap:K,diffuseRoughness:cn,diffuseRoughnessMap:wt,dispersion:Le,retroreflection:Ge,iridescence:Ft,iridescenceMap:yt,iridescenceThicknessMap:Ct,sheen:an,sheenColorMap:It,sheenRoughnessMap:dt,specularMap:mt,specularColorMap:Ot,specularIntensityMap:G,transmission:he,transmissionMap:xt,thicknessMap:ht,gradientMap:Lt,opaque:y.transparent===!1&&y.blending===Mr&&y.alphaToCoverage===!1,alphaMap:Rt,alphaTest:Dt,alphaHash:ae,combine:y.combine,mapUv:me&&d(y.map.channel),aoMapUv:Bt&&d(y.aoMap.channel),lightMapUv:Ut&&d(y.lightMap.channel),bumpMapUv:Yt&&d(y.bumpMap.channel),normalMapUv:zt&&d(y.normalMap.channel),displacementMapUv:be&&d(y.displacementMap.channel),emissiveMapUv:oe&&d(y.emissiveMap.channel),metalnessMapUv:Ie&&d(y.metalnessMap.channel),roughnessMapUv:Fe&&d(y.roughnessMap.channel),anisotropyMapUv:se&&d(y.anisotropyMap.channel),clearcoatMapUv:F&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:yt&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:It&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:dt&&d(y.sheenRoughnessMap.channel),specularMapUv:mt&&d(y.specularMap.channel),specularColorMapUv:Ot&&d(y.specularColorMap.channel),specularIntensityMapUv:G&&d(y.specularIntensityMap.channel),transmissionMapUv:xt&&d(y.transmissionMap.channel),thicknessMapUv:ht&&d(y.thicknessMap.channel),alphaMapUv:Rt&&d(y.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(zt||ke),vertexNormals:!!W.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!W.attributes.uv&&(me||Rt),fog:!!it,useFog:y.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||W.attributes.normal===void 0&&zt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Xt,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:W.attributes.position!==void 0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Qt,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:O.filter(Zt=>Zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&Y.length>0,shadowMapType:i.shadowMap.type,toneMapping:At,decodeVideoTexture:me&&y.map.isVideoTexture===!0&&Be.getTransfer(y.map.colorSpace)===Ye,decodeVideoTextureEmissive:oe&&y.emissiveMap.isVideoTexture===!0&&Be.getTransfer(y.emissiveMap.colorSpace)===Ye,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Bn,flipSided:y.side===Rn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ee&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&y.extensions.multiDraw===!0||$e)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Ae.vertexUv1s=l.has(1),Ae.vertexUv2s=l.has(2),Ae.vertexUv3s=l.has(3),l.clear(),Ae}function w(y){let C=[];if(y.shaderID?C.push(y.shaderID):(C.push(y.customVertexShaderID),C.push(y.customFragmentShaderID)),y.defines!==void 0)for(let Y in y.defines)C.push(Y),C.push(y.defines[Y]);return y.isRawShaderMaterial===!1&&(m(C,y),g(C,y),C.push(i.outputColorSpace)),C.push(y.customProgramCacheKey),C.join()}function m(y,C){y.push(C.precision),y.push(C.outputColorSpace),y.push(C.envMapMode),y.push(C.envMapPMREM),y.push(C.envMapMaxLod),y.push(C.envMapSize),y.push(C.mapUv),y.push(C.alphaMapUv),y.push(C.lightMapUv),y.push(C.aoMapUv),y.push(C.bumpMapUv),y.push(C.normalMapUv),y.push(C.displacementMapUv),y.push(C.emissiveMapUv),y.push(C.metalnessMapUv),y.push(C.roughnessMapUv),y.push(C.anisotropyMapUv),y.push(C.clearcoatMapUv),y.push(C.clearcoatNormalMapUv),y.push(C.clearcoatRoughnessMapUv),y.push(C.diffuseRoughnessMapUv),y.push(C.iridescenceMapUv),y.push(C.iridescenceThicknessMapUv),y.push(C.sheenColorMapUv),y.push(C.sheenRoughnessMapUv),y.push(C.specularMapUv),y.push(C.specularColorMapUv),y.push(C.specularIntensityMapUv),y.push(C.transmissionMapUv),y.push(C.thicknessMapUv),y.push(C.combine),y.push(C.fogExp2),y.push(C.sizeAttenuation),y.push(C.morphTargetsCount),y.push(C.numSunLights),y.push(C.numDirLights),y.push(C.numPointLights),y.push(C.numSpotLights),y.push(C.numSpotLightMaps),y.push(C.numHemiLights),y.push(C.numRectAreaLights),y.push(C.numSunLightShadows),y.push(C.numDirLightShadows),y.push(C.numPointLightShadows),y.push(C.numSpotLightShadows),y.push(C.numSpotLightShadowsWithMaps),y.push(C.numLightProbes),y.push(C.numLightProbeGrids),y.push(C.shadowMapType),y.push(C.toneMapping),y.push(C.numClippingPlanes),y.push(C.numClipIntersection),y.push(C.depthPacking)}function g(y,C){a.disableAll(),C.instancing&&a.enable(0),C.instancingColor&&a.enable(1),C.instancingMorph&&a.enable(2),C.matcap&&a.enable(3),C.envMap&&a.enable(4),C.normalMapObjectSpace&&a.enable(5),C.normalMapTangentSpace&&a.enable(6),C.clearcoat&&a.enable(7),C.iridescence&&a.enable(8),C.alphaTest&&a.enable(9),C.vertexColors&&a.enable(10),C.vertexAlphas&&a.enable(11),C.vertexUv1s&&a.enable(12),C.vertexUv2s&&a.enable(13),C.vertexUv3s&&a.enable(14),C.vertexTangents&&a.enable(15),C.anisotropy&&a.enable(16),C.alphaHash&&a.enable(17),C.batching&&a.enable(18),C.dispersion&&a.enable(19),C.retroreflection&&a.enable(24),C.diffuseRoughness&&a.enable(25),C.batchingColor&&a.enable(20),C.gradientMap&&a.enable(21),C.packedNormalMap&&a.enable(22),C.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reversedDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),C.numLightProbeGrids>0&&a.enable(22),C.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function _(y){let C=f[y.type],Y;if(C){let z=Ci[C];Y=of.clone(z.uniforms)}else Y=y.uniforms;return Y}function P(y,C){let Y=h.get(C);return Y!==void 0?++Y.usedTimes:(Y=new V_(i,C,y,s),c.push(Y),h.set(C,Y)),Y}function M(y){if(--y.usedTimes===0){let C=c.indexOf(y);c[C]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function I(y){o.remove(y)}function D(){o.dispose()}return{getParameters:x,getProgramCacheKey:w,getUniforms:_,acquireProgram:P,releaseProgram:M,releaseShaderCache:I,programs:c,dispose:D}}function Y_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Z_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Af(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Rf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,x,w,m,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:x,materialVariant:a(f),groupOrder:w,renderOrder:f.renderOrder,z:m,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=x,_.materialVariant=a(f),_.groupOrder=w,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function l(f,d,x,w,m,g,_){_.reversedDepth===!0&&(m=-m);let P=o(f,d,x,w,m,g);x.transmission>0?n.push(P):x.transparent===!0?s.push(P):e.push(P)}function c(f,d,x,w,m,g){let _=o(f,d,x,w,m,g);x.transmission>0?n.unshift(_):x.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||Z_),n.length>1&&n.sort(d||Af),s.length>1&&s.sort(d||Af)}function p(){for(let f=t,d=i.length;f<d;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:h}}function J_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Rf,i.set(n,[a])):s>=r.length?(a=new Rf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function $_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Z,color:new gt};break;case"SpotLight":e={position:new Z,direction:new Z,color:new gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Z,color:new gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Z,skyColor:new gt,groundColor:new gt};break;case"RectAreaLight":e={color:new gt,position:new Z,halfWidth:new Z,halfHeight:new Z};break}return i[t.id]=e,e}}}function K_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Q_=0;function j_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ty(i){let t=new $_,e=K_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Z);let s=new Z,r=new ye,a=new ye;function o(c){let h=0,p=0,f=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let d=0,x=0,w=0,m=0,g=0,_=0,P=0,M=0,I=0,D=0,y=0,C=0,Y=0,z=0;c.sort(j_);for(let O=0,it=c.length;O<it;O++){let W=c[O],st=W.color,rt=W.intensity,$=W.distance,pt=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===ls?pt=W.shadow.map.texture:pt=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)h+=st.r*rt,p+=st.g*rt,f+=st.b*rt;else if(W.isLightProbe){for(let ot=0;ot<9;ot++)n.probe[ot].addScaledVector(W.sh.coefficients[ot],rt);z++}else if(W.isSunLight){let ot=t.get(W);if(ot.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let St=W.shadow,Mt=e.get(W);Mt.shadowIntensity=St.intensity,Mt.shadowBias=St.bias,Mt.shadowNormalBias=St.normalBias,Mt.shadowRadius=St.radius,Mt.shadowMapSize.copy(St.mapSize).multiply(St.getFrameExtents()),n.sunShadow[x]=Mt,n.sunShadowMap[x]=pt;let Qt=St.getViewportCount();for(let le=0;le<Qt;le++)n.sunShadowMatrix[w+le]=St.getMatrix(le),n.sunShadowCascade[w+le]=St._cascadeData[le];w+=Qt,x++}n.sun[d]=ot,d++}else if(W.isDirectionalLight){let ot=t.get(W);if(ot.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let St=W.shadow,Mt=e.get(W);Mt.shadowIntensity=St.intensity,Mt.shadowBias=St.bias,Mt.shadowNormalBias=St.normalBias,Mt.shadowRadius=St.radius,Mt.shadowMapSize=St.mapSize,n.directionalShadow[m]=Mt,n.directionalShadowMap[m]=pt,n.directionalShadowMatrix[m]=W.shadow.matrix,I++}n.directional[m]=ot,m++}else if(W.isSpotLight){let ot=t.get(W);ot.position.setFromMatrixPosition(W.matrixWorld),ot.color.copy(st).multiplyScalar(rt),ot.distance=$,ot.coneCos=Math.cos(W.angle),ot.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),ot.decay=W.decay,n.spot[_]=ot;let St=W.shadow;if(W.map&&(n.spotLightMap[C]=W.map,C++,St.updateMatrices(W),W.castShadow&&Y++),n.spotLightMatrix[_]=St.matrix,W.castShadow){let Mt=e.get(W);Mt.shadowIntensity=St.intensity,Mt.shadowBias=St.bias,Mt.shadowNormalBias=St.normalBias,Mt.shadowRadius=St.radius,Mt.shadowMapSize=St.mapSize,n.spotShadow[_]=Mt,n.spotShadowMap[_]=pt,y++}_++}else if(W.isRectAreaLight){let ot=t.get(W);ot.color.copy(st).multiplyScalar(rt),ot.halfWidth.set(W.width*.5,0,0),ot.halfHeight.set(0,W.height*.5,0),n.rectArea[P]=ot,P++}else if(W.isPointLight){let ot=t.get(W);if(ot.color.copy(W.color).multiplyScalar(W.intensity),ot.distance=W.distance,ot.decay=W.decay,W.castShadow){let St=W.shadow,Mt=e.get(W);Mt.shadowIntensity=St.intensity,Mt.shadowBias=St.bias,Mt.shadowNormalBias=St.normalBias,Mt.shadowRadius=St.radius,Mt.shadowMapSize=St.mapSize,Mt.shadowCameraNear=St.camera.near,Mt.shadowCameraFar=St.camera.far,n.pointShadow[g]=Mt,n.pointShadowMap[g]=pt,n.pointShadowMatrix[g]=W.shadow.matrix,D++}n.point[g]=ot,g++}else if(W.isHemisphereLight){let ot=t.get(W);ot.skyColor.copy(W.color).multiplyScalar(rt),ot.groundColor.copy(W.groundColor).multiplyScalar(rt),n.hemi[M]=ot,M++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Jt.LTC_FLOAT_1,n.rectAreaLTC2=Jt.LTC_FLOAT_2):(n.rectAreaLTC1=Jt.LTC_HALF_1,n.rectAreaLTC2=Jt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=f;let H=n.hash;(H.sunLength!==d||H.directionalLength!==m||H.pointLength!==g||H.spotLength!==_||H.rectAreaLength!==P||H.hemiLength!==M||H.numSunShadows!==x||H.numDirectionalShadows!==I||H.numPointShadows!==D||H.numSpotShadows!==y||H.numSpotMaps!==C||H.numLightProbes!==z)&&(n.sun.length=d,n.directional.length=m,n.spot.length=_,n.rectArea.length=P,n.point.length=g,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+C-Y,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=Y,n.numLightProbes=z,H.sunLength=d,H.directionalLength=m,H.pointLength=g,H.spotLength=_,H.rectAreaLength=P,H.hemiLength=M,H.numSunShadows=x,H.numDirectionalShadows=I,H.numPointShadows=D,H.numSpotShadows=y,H.numSpotMaps=C,H.numLightProbes=z,n.version=Q_++)}function l(c,h){let p=0,f=0,d=0,x=0,w=0,m=0,g=h.matrixWorldInverse;for(let _=0,P=c.length;_<P;_++){let M=c[_];if(M.isSunLight){let I=n.sun[p];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(g),p++}else if(M.isDirectionalLight){let I=n.directional[f];I.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),f++}else if(M.isSpotLight){let I=n.spot[x];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(g),I.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(g),x++}else if(M.isRectAreaLight){let I=n.rectArea[w];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),I.halfWidth.set(M.width*.5,0,0),I.halfHeight.set(0,M.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),w++}else if(M.isPointLight){let I=n.point[d];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let I=n.hemi[m];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Cf(i){let t=new ty(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function c(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function ey(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Cf(i),t.set(s,[o])):r>=a.length?(o=new Cf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ny=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,iy=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,sy=[new Z(1,0,0),new Z(-1,0,0),new Z(0,1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1)],ry=[new Z(0,-1,0),new Z(0,-1,0),new Z(0,0,1),new Z(0,0,-1),new Z(0,-1,0),new Z(0,-1,0)],Pf=new ye,qa=new Z,cu=new Z;function ay(i,t,e){let n=new ns,s=new Tt,r=new Tt,a=new Je,o=new cl,l=new hl,c={},h=e.maxTextureSize,p={[os]:Rn,[Rn]:os,[Bn]:Bn},f=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:ny,fragmentShader:iy}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new Xe;x.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new sn(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fa;let g=this.type;this.render=function(D,y,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||D.length===0)return;this.type===bl&&(fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fa);let Y=i.getRenderTarget(),z=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ms),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let it=g!==this.type;it&&y.traverse(function(W){W.material&&(Array.isArray(W.material)?W.material.forEach(st=>st.needsUpdate=!0):W.material.needsUpdate=!0)});for(let W=0,st=D.length;W<st;W++){let rt=D[W],$=rt.shadow;if($===void 0){fe("WebGLShadowMap:",rt,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let pt=$.getFrameExtents();s.multiply(pt),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/pt.x),s.x=r.x*pt.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/pt.y),s.y=r.y*pt.y,$.mapSize.y=r.y));let ot=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=ot,$.map===null||it===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===vr){if(rt.isPointLight){fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Zn(s.x,s.y,{format:ls,type:xi,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),$.map.texture.name=rt.name+".shadowMap",$.map.depthTexture=new Gi(s.x,s.y,Kn),$.map.depthTexture.name=rt.name+".shadowMapDepth",$.map.depthTexture.format=ki,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=En,$.map.depthTexture.magFilter=En}else rt.isPointLight?($.map=new Za(s.x),$.map.depthTexture=new ua(s.x,gi)):($.map=new Zn(s.x,s.y),$.map.depthTexture=new Gi(s.x,s.y,gi)),$.map.depthTexture.name=rt.name+".shadowMap",$.map.depthTexture.format=ki,this.type===Fa?($.map.depthTexture.compareFunction=ot?Wh:Vh,$.map.depthTexture.minFilter=Fn,$.map.depthTexture.magFilter=Fn):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=En,$.map.depthTexture.magFilter=En);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let St=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();rt.isPointLight!==!0&&$.updateMatrices(rt,C);let Mt=($.camera.layers.mask&4294967294)!==0?$.camera.layers:C.layers;for(let Qt=0;Qt<St;Qt++){let le=$.getCamera(Qt);if(rt.isPointLight){let ft=$.camera,Gt=$.matrix,ne=rt.distance||ft.far;ne!==ft.far&&(ft.far=ne,ft.updateProjectionMatrix()),qa.setFromMatrixPosition(rt.matrixWorld),ft.position.copy(qa),cu.copy(ft.position),cu.add(sy[Qt]),ft.up.copy(ry[Qt]),ft.lookAt(cu),ft.updateMatrixWorld(),Gt.makeTranslation(-qa.x,-qa.y,-qa.z),Pf.multiplyMatrices(ft.projectionMatrix,ft.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Pf,ft.coordinateSystem,ft.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,Qt),i.clear();else{Qt===0&&(i.setRenderTarget($.map),i.clear());let ft=$.getViewport(Qt);a.set(r.x*ft.x,r.y*ft.y,r.x*ft.z,r.y*ft.w),O.viewport(a)}n=$.getFrustum(Qt),M(y,C,le,rt,Mt,this.type)}$.isPointLightShadow!==!0&&this.type===vr&&_($,C),$.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(Y,z,H)};function _(D,y){let C=t.update(w);f.defines.VSM_SAMPLES!==D.blurSamples&&(f.defines.VSM_SAMPLES=D.blurSamples,d.defines.VSM_SAMPLES=D.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),D.mapPass===null?D.mapPass=new Zn(s.x,s.y,{format:ls,type:xi}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),f.uniforms.shadow_pass.value=D.map.depthTexture,f.uniforms.resolution.value.set(D.map.width,D.map.height),f.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(y,null,C,f,w,null),d.uniforms.shadow_pass.value=D.mapPass.texture,d.uniforms.resolution.value.set(D.map.width,D.map.height),d.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(y,null,C,d,w,null)}function P(D,y,C,Y){let z=null,H=C.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(H!==void 0)z=H;else if(z=C.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let O=z.uuid,it=y.uuid,W=c[O];W===void 0&&(W={},c[O]=W);let st=W[it];st===void 0&&(st=z.clone(),W[it]=st,y.addEventListener("dispose",I)),z=st}if(z.visible=y.visible,z.wireframe=y.wireframe,Y===vr?z.side=y.shadowSide!==null?y.shadowSide:y.side:z.side=y.shadowSide!==null?y.shadowSide:p[y.side],z.alphaMap=y.alphaMap,z.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,z.map=y.map,z.clipShadows=y.clipShadows,z.clippingPlanes=y.clippingPlanes,z.clipIntersection=y.clipIntersection,z.displacementMap=y.displacementMap,z.displacementScale=y.displacementScale,z.displacementBias=y.displacementBias,z.wireframeLinewidth=y.wireframeLinewidth,z.linewidth=y.linewidth,C.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let O=i.properties.get(z);O.light=C}return z}function M(D,y,C,Y,z,H){if(D.visible===!1)return;if(D.layers.test(z)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&H===vr)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,D.matrixWorld);let W=t.update(D),st=D.material;if(Array.isArray(st)){let rt=W.groups;for(let $=0,pt=rt.length;$<pt;$++){let ot=rt[$],St=st[ot.materialIndex];if(St&&St.visible){let Mt=P(D,St,Y,H);D.onBeforeShadow(i,D,y,C,W,Mt,ot),i.renderBufferDirect(C,null,W,Mt,D,ot),D.onAfterShadow(i,D,y,C,W,Mt,ot)}}}else if(st.visible){let rt=P(D,st,Y,H);D.onBeforeShadow(i,D,y,C,W,rt,null),i.renderBufferDirect(C,null,W,rt,D,null),D.onAfterShadow(i,D,y,C,W,rt,null)}}let it=D.children;for(let W=0,st=it.length;W<st;W++)M(it[W],y,C,Y,z,H)}function I(D){D.target.removeEventListener("dispose",I);for(let C in c){let Y=c[C],z=D.target.uuid;z in Y&&(Y[z].dispose(),delete Y[z])}}}function oy(i,t){function e(){let G=!1,xt=new Je,ht=null,Lt=new Je(0,0,0,0);return{setMask:function(Rt){ht!==Rt&&!G&&(i.colorMask(Rt,Rt,Rt,Rt),ht=Rt)},setLocked:function(Rt){G=Rt},setClear:function(Rt,Dt,ae,Ee,At){At===!0&&(Rt*=Ee,Dt*=Ee,ae*=Ee),xt.set(Rt,Dt,ae,Ee),Lt.equals(xt)===!1&&(i.clearColor(Rt,Dt,ae,Ee),Lt.copy(xt))},reset:function(){G=!1,ht=null,Lt.set(-1,0,0,0)}}}function n(){let G=!1,xt=!1,ht=null,Lt=null,Rt=null;return{setReversed:function(Dt){if(xt!==Dt){let ae=t.get("EXT_clip_control");Dt?ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.ZERO_TO_ONE_EXT):ae.clipControlEXT(ae.LOWER_LEFT_EXT,ae.NEGATIVE_ONE_TO_ONE_EXT),xt=Dt;let Ee=Rt;Rt=null,this.setClear(Ee)}},getReversed:function(){return xt},setTest:function(Dt){Dt?Xt(i.DEPTH_TEST):ce(i.DEPTH_TEST)},setMask:function(Dt){ht!==Dt&&!G&&(i.depthMask(Dt),ht=Dt)},setFunc:function(Dt){if(xt&&(Dt=jd[Dt]),Lt!==Dt){switch(Dt){case ko:i.depthFunc(i.NEVER);break;case Go:i.depthFunc(i.ALWAYS);break;case Vo:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case Wo:i.depthFunc(i.EQUAL);break;case Xo:i.depthFunc(i.GEQUAL);break;case qo:i.depthFunc(i.GREATER);break;case Yo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Lt=Dt}},setLocked:function(Dt){G=Dt},setClear:function(Dt){Rt!==Dt&&(Rt=Dt,xt&&(Dt=1-Dt),i.clearDepth(Dt))},reset:function(){G=!1,ht=null,Lt=null,Rt=null,xt=!1}}}function s(){let G=!1,xt=null,ht=null,Lt=null,Rt=null,Dt=null,ae=null,Ee=null,At=null;return{setTest:function(de){G||(de?Xt(i.STENCIL_TEST):ce(i.STENCIL_TEST))},setMask:function(de){xt!==de&&!G&&(i.stencilMask(de),xt=de)},setFunc:function(de,Ae,Zt){(ht!==de||Lt!==Ae||Rt!==Zt)&&(i.stencilFunc(de,Ae,Zt),ht=de,Lt=Ae,Rt=Zt)},setOp:function(de,Ae,Zt){(Dt!==de||ae!==Ae||Ee!==Zt)&&(i.stencilOp(de,Ae,Zt),Dt=de,ae=Ae,Ee=Zt)},setLocked:function(de){G=de},setClear:function(de){At!==de&&(i.clearStencil(de),At=de)},reset:function(){G=!1,xt=null,ht=null,Lt=null,Rt=null,Dt=null,ae=null,Ee=null,At=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},p={},f={},d=new WeakMap,x=[],w=null,m=!1,g=null,_=null,P=null,M=null,I=null,D=null,y=null,C=new gt(0,0,0),Y=0,z=!1,H=null,O=null,it=null,W=null,st=null,rt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,pt=0,ot=i.getParameter(i.VERSION);ot.indexOf("WebGL")!==-1?(pt=parseFloat(/^WebGL (\d)/.exec(ot)[1]),$=pt>=1):ot.indexOf("OpenGL ES")!==-1&&(pt=parseFloat(/^OpenGL ES (\d)/.exec(ot)[1]),$=pt>=2);let St=null,Mt={},Qt=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),ft=new Je().fromArray(Qt),Gt=new Je().fromArray(le);function ne(G,xt,ht,Lt){let Rt=new Uint8Array(4),Dt=i.createTexture();i.bindTexture(G,Dt),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ae=0;ae<ht;ae++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(xt,0,i.RGBA,1,1,Lt,0,i.RGBA,i.UNSIGNED_BYTE,Rt):i.texImage2D(xt+ae,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Rt);return Dt}let ue={};ue[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Xt(i.DEPTH_TEST),a.setFunc(er),Yt(!1),zt(Eh),Xt(i.CULL_FACE),Bt(Ms);function Xt(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function ce(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function $e(G,xt){return f[G]!==xt?(i.bindFramebuffer(G,xt),f[G]=xt,G===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=xt),G===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=xt),!0):!1}function me(G,xt){let ht=x,Lt=!1;if(G){ht=d.get(xt),ht===void 0&&(ht=[],d.set(xt,ht));let Rt=G.textures;if(ht.length!==Rt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let Dt=0,ae=Rt.length;Dt<ae;Dt++)ht[Dt]=i.COLOR_ATTACHMENT0+Dt;ht.length=Rt.length,Lt=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,Lt=!0);Lt&&i.drawBuffers(ht)}function Ce(G){return w!==G?(i.useProgram(G),w=G,!0):!1}let we={[Ss]:i.FUNC_ADD,[Md]:i.FUNC_SUBTRACT,[Sd]:i.FUNC_REVERSE_SUBTRACT};we[bd]=i.MIN,we[Ed]=i.MAX;let bt={[Td]:i.ZERO,[wd]:i.ONE,[Ad]:i.SRC_COLOR,[Rh]:i.SRC_ALPHA,[Dd]:i.SRC_ALPHA_SATURATE,[Id]:i.DST_COLOR,[Cd]:i.DST_ALPHA,[Rd]:i.ONE_MINUS_SRC_COLOR,[Ch]:i.ONE_MINUS_SRC_ALPHA,[Ld]:i.ONE_MINUS_DST_COLOR,[Pd]:i.ONE_MINUS_DST_ALPHA,[Nd]:i.CONSTANT_COLOR,[Ud]:i.ONE_MINUS_CONSTANT_COLOR,[Fd]:i.CONSTANT_ALPHA,[Od]:i.ONE_MINUS_CONSTANT_ALPHA};function Bt(G,xt,ht,Lt,Rt,Dt,ae,Ee,At,de){if(G===Ms){m===!0&&(ce(i.BLEND),m=!1);return}if(m===!1&&(Xt(i.BLEND),m=!0),G!==vd){if(G!==g||de!==z){if((_!==Ss||I!==Ss)&&(i.blendEquation(i.FUNC_ADD),_=Ss,I=Ss),de)switch(G){case Mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Th:i.blendFunc(i.ONE,i.ONE);break;case wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:xe("WebGLState: Invalid blending: ",G);break}else switch(G){case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Th:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wh:xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xe("WebGLState: Invalid blending: ",G);break}P=null,M=null,D=null,y=null,C.set(0,0,0),Y=0,g=G,z=de}return}Rt=Rt||xt,Dt=Dt||ht,ae=ae||Lt,(xt!==_||Rt!==I)&&(i.blendEquationSeparate(we[xt],we[Rt]),_=xt,I=Rt),(ht!==P||Lt!==M||Dt!==D||ae!==y)&&(i.blendFuncSeparate(bt[ht],bt[Lt],bt[Dt],bt[ae]),P=ht,M=Lt,D=Dt,y=ae),(Ee.equals(C)===!1||At!==Y)&&(i.blendColor(Ee.r,Ee.g,Ee.b,At),C.copy(Ee),Y=At),g=G,z=!1}function Ut(G,xt){G.side===Bn?ce(i.CULL_FACE):Xt(i.CULL_FACE);let ht=G.side===Rn;xt&&(ht=!ht),Yt(ht),G.blending===Mr&&G.transparent===!1?Bt(Ms):Bt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let Lt=G.stencilWrite;o.setTest(Lt),Lt&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),oe(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Xt(i.SAMPLE_ALPHA_TO_COVERAGE):ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(G){H!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),H=G)}function zt(G){G!==_d?(Xt(i.CULL_FACE),G!==O&&(G===Eh?i.cullFace(i.BACK):G===yd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ce(i.CULL_FACE),O=G}function be(G){G!==it&&($&&i.lineWidth(G),it=G)}function oe(G,xt,ht){G?(Xt(i.POLYGON_OFFSET_FILL),(W!==xt||st!==ht)&&(W=xt,st=ht,a.getReversed()&&(xt=-xt,ht=-ht),i.polygonOffset(xt,ht))):ce(i.POLYGON_OFFSET_FILL)}function Ie(G){G?Xt(i.SCISSOR_TEST):ce(i.SCISSOR_TEST)}function Fe(G){G===void 0&&(G=i.TEXTURE0+rt-1),St!==G&&(i.activeTexture(G),St=G)}function ke(G,xt,ht){ht===void 0&&(St===null?ht=i.TEXTURE0+rt-1:ht=St);let Lt=Mt[ht];Lt===void 0&&(Lt={type:void 0,texture:void 0},Mt[ht]=Lt),(Lt.type!==G||Lt.texture!==xt)&&(St!==ht&&(i.activeTexture(ht),St=ht),i.bindTexture(G,xt||ue[G]),Lt.type=G,Lt.texture=xt)}function V(){let G=Mt[St];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function cn(){try{i.compressedTexImage2D(...arguments)}catch(G){xe("WebGLState:",G)}}function Le(){try{i.compressedTexImage3D(...arguments)}catch(G){xe("WebGLState:",G)}}function Ge(){try{i.texSubImage2D(...arguments)}catch(G){xe("WebGLState:",G)}}function Ft(){try{i.texSubImage3D(...arguments)}catch(G){xe("WebGLState:",G)}}function an(){try{i.compressedTexSubImage2D(...arguments)}catch(G){xe("WebGLState:",G)}}function he(){try{i.compressedTexSubImage3D(...arguments)}catch(G){xe("WebGLState:",G)}}function se(){try{i.texStorage2D(...arguments)}catch(G){xe("WebGLState:",G)}}function F(){try{i.texStorage3D(...arguments)}catch(G){xe("WebGLState:",G)}}function S(){try{i.texImage2D(...arguments)}catch(G){xe("WebGLState:",G)}}function K(){try{i.texImage3D(...arguments)}catch(G){xe("WebGLState:",G)}}function wt(G){return p[G]!==void 0?p[G]:i.getParameter(G)}function yt(G,xt){p[G]!==xt&&(i.pixelStorei(G,xt),p[G]=xt)}function Ct(G){ft.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),ft.copy(G))}function It(G){Gt.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Gt.copy(G))}function dt(G,xt){let ht=c.get(xt);ht===void 0&&(ht=new WeakMap,c.set(xt,ht));let Lt=ht.get(G);Lt===void 0&&(Lt=i.getUniformBlockIndex(xt,G.name),i.uniformBlockBinding(xt,Lt,Lt),ht.set(G,Lt))}function mt(G,xt,ht){let Rt=c.get(xt).get(G);l[Rt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,Rt,ht),l[Rt]=ht)}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},St=null,Mt={},f={},l={},d=new WeakMap,x=[],w=null,m=!1,g=null,_=null,P=null,M=null,I=null,D=null,y=null,C=new gt(0,0,0),Y=0,z=!1,H=null,O=null,it=null,W=null,st=null,ft.set(0,0,i.canvas.width,i.canvas.height),Gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Xt,disable:ce,bindFramebuffer:$e,drawBuffers:me,useProgram:Ce,setBlending:Bt,setMaterial:Ut,setFlipSided:Yt,setCullFace:zt,setLineWidth:be,setPolygonOffset:oe,setScissorTest:Ie,activeTexture:Fe,bindTexture:ke,unbindTexture:V,compressedTexImage2D:cn,compressedTexImage3D:Le,texImage2D:S,texImage3D:K,pixelStorei:yt,getParameter:wt,updateUBOMapping:dt,uniformBlockBinding:mt,texStorage2D:se,texStorage3D:F,texSubImage2D:Ge,texSubImage3D:Ft,compressedTexSubImage2D:an,compressedTexSubImage3D:he,scissor:Ct,viewport:It,reset:Ot}}function ly(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Tt,h=new WeakMap,p=new Set,f,d=new WeakMap,x=new Set,w=new FinalizationRegistry(F=>x.delete(F)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,S){return m?new OffscreenCanvas(F,S):Qr("canvas")}function _(F,S,K){let wt=1,yt=se(F);if((yt.width>K||yt.height>K)&&(wt=K/Math.max(yt.width,yt.height)),wt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Ct=Math.floor(wt*yt.width),It=Math.floor(wt*yt.height);f===void 0&&(f=g(Ct,It));let dt=S?g(Ct,It):f;return dt.width=Ct,dt.height=It,dt.getContext("2d").drawImage(F,0,0,Ct,It),fe("WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+Ct+"x"+It+")."),dt}else return"data"in F&&fe("WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),F;return F}function P(F){return F.generateMipmaps}function M(F){i.generateMipmap(F)}function I(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(F,S,K,wt,yt,Ct=!1){if(F!==null){if(i[F]!==void 0)return i[F];fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let It;wt&&(It=t.get("EXT_texture_norm16"),It||fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=S;if(S===i.RED&&(K===i.FLOAT&&(dt=i.R32F),K===i.HALF_FLOAT&&(dt=i.R16F),K===i.UNSIGNED_BYTE&&(dt=i.R8),K===i.UNSIGNED_SHORT&&It&&(dt=It.R16_EXT),K===i.SHORT&&It&&(dt=It.R16_SNORM_EXT)),S===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(dt=i.R8UI),K===i.UNSIGNED_SHORT&&(dt=i.R16UI),K===i.UNSIGNED_INT&&(dt=i.R32UI),K===i.BYTE&&(dt=i.R8I),K===i.SHORT&&(dt=i.R16I),K===i.INT&&(dt=i.R32I)),S===i.RG&&(K===i.FLOAT&&(dt=i.RG32F),K===i.HALF_FLOAT&&(dt=i.RG16F),K===i.UNSIGNED_BYTE&&(dt=i.RG8),K===i.UNSIGNED_SHORT&&It&&(dt=It.RG16_EXT),K===i.SHORT&&It&&(dt=It.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(dt=i.RG8UI),K===i.UNSIGNED_SHORT&&(dt=i.RG16UI),K===i.UNSIGNED_INT&&(dt=i.RG32UI),K===i.BYTE&&(dt=i.RG8I),K===i.SHORT&&(dt=i.RG16I),K===i.INT&&(dt=i.RG32I)),S===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),K===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),K===i.UNSIGNED_INT&&(dt=i.RGB32UI),K===i.BYTE&&(dt=i.RGB8I),K===i.SHORT&&(dt=i.RGB16I),K===i.INT&&(dt=i.RGB32I)),S===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),K===i.UNSIGNED_INT&&(dt=i.RGBA32UI),K===i.BYTE&&(dt=i.RGBA8I),K===i.SHORT&&(dt=i.RGBA16I),K===i.INT&&(dt=i.RGBA32I)),S===i.RGB&&(K===i.UNSIGNED_SHORT&&It&&(dt=It.RGB16_EXT),K===i.SHORT&&It&&(dt=It.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(dt=i.R11F_G11F_B10F)),S===i.RGBA){let mt=Ct?Kr:Be.getTransfer(yt);K===i.FLOAT&&(dt=i.RGBA32F),K===i.HALF_FLOAT&&(dt=i.RGBA16F),K===i.UNSIGNED_BYTE&&(dt=mt===Ye?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&It&&(dt=It.RGBA16_EXT),K===i.SHORT&&It&&(dt=It.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function y(F,S){let K;return F?S===null||S===gi||S===Es?K=i.DEPTH24_STENCIL8:S===Kn?K=i.DEPTH32F_STENCIL8:S===br&&(K=i.DEPTH24_STENCIL8,fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===gi||S===Es?K=i.DEPTH_COMPONENT24:S===Kn?K=i.DEPTH_COMPONENT32F:S===br&&(K=i.DEPTH_COMPONENT16),K}function C(F,S){return P(F)===!0||F.isFramebufferTexture&&F.minFilter!==En&&F.minFilter!==Fn?Math.log2(Math.max(S.width,S.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?S.mipmaps.length:1}function Y(F){let S=new WeakRef(F);n.get(F).__ref=S,x.add(S),w.register(F,S,S)}function z(F){let S=n.get(F).__ref;S!==void 0&&(x.delete(S),w.unregister(S))}function H(F){it(F.target)}function O(F){W(F.target)}function it(F){F.removeEventListener("dispose",H),z(F),rt(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&p.delete(F)}function W(F){F.removeEventListener("dispose",O),z(F),pt(F)}function st(){for(let F of x){let S=F.deref();S!==void 0&&(S.isRenderTarget===!0?W(S):it(S))}x.clear(),p.clear()}function rt(F){let S=n.get(F);if(S.__webglInit===void 0)return;let K=F.source,wt=d.get(K);if(wt){let yt=wt[S.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&$(F),Object.keys(wt).length===0&&d.delete(K)}n.remove(F)}function $(F){let S=n.get(F);i.deleteTexture(S.__webglTexture);let K=F.source,wt=d.get(K);delete wt[S.__cacheKey],a.memory.textures--}function pt(F){let S=n.get(F);S.__depthDisposeCallback&&S.__depthDisposeCallback();let K=F.depthTexture;if(K&&K.renderTarget===F&&it(K),F.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(S.__webglFramebuffer[yt]))for(let Ct=0;Ct<S.__webglFramebuffer[yt].length;Ct++)i.deleteFramebuffer(S.__webglFramebuffer[yt][Ct]);else i.deleteFramebuffer(S.__webglFramebuffer[yt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[yt])}else{if(Array.isArray(S.__webglFramebuffer))for(let yt=0;yt<S.__webglFramebuffer.length;yt++)i.deleteFramebuffer(S.__webglFramebuffer[yt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let yt=0;yt<S.__webglColorRenderbuffer.length;yt++)S.__webglColorRenderbuffer[yt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[yt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let wt=F.textures;for(let yt=0,Ct=wt.length;yt<Ct;yt++){let It=n.get(wt[yt]);It.__webglTexture&&(i.deleteTexture(It.__webglTexture),a.memory.textures--),n.remove(wt[yt])}n.remove(F)}let ot=0;function St(){ot=0}function Mt(){return ot}function Qt(F){ot=F}function le(){let F=ot;return F>=s.maxTextures&&fe("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),ot+=1,F}function ft(F){let S=[];return S.push(F.wrapS),S.push(F.wrapT),S.push(F.wrapR||0),S.push(F.magFilter),S.push(F.minFilter),S.push(F.anisotropy),S.push(F.internalFormat),S.push(F.format),S.push(F.type),S.push(F.generateMipmaps),S.push(F.mipmapsAutoUpdate),S.push(F.premultiplyAlpha),S.push(F.flipY),S.push(F.unpackAlignment),S.push(F.colorSpace),S.join()}function Gt(F,S){let K=n.get(F);if(F.isVideoTexture&&an(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&K.__version!==F.version){let wt=F.image;if(wt===null)fe("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)fe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(K,F,S);return}}else F.isExternalTexture&&(K.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+S)}function ne(F,S){let K=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){Ut(K,F,S);return}else F.isExternalTexture&&(K.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+S)}function ue(F,S){let K=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&K.__version!==F.version){Ut(K,F,S);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+S)}function Xt(F,S){let K=n.get(F);if(F.version>0&&K.__version!==F.version){Yt(K,F,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+S)}let ce={[bi]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[Zo]:i.MIRRORED_REPEAT},$e={[En]:i.NEAREST,[kd]:i.NEAREST_MIPMAP_NEAREST,[Ba]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[Al]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},me={[Xd]:i.NEVER,[Xh]:i.ALWAYS,[qd]:i.LESS,[Vh]:i.LEQUAL,[Yd]:i.EQUAL,[Wh]:i.GEQUAL,[Zd]:i.GREATER,[Jd]:i.NOTEQUAL};function Ce(F,S){if(S.type===Kn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Fn||S.magFilter===Al||S.magFilter===Ba||S.magFilter===Wi||S.minFilter===Fn||S.minFilter===Al||S.minFilter===Ba||S.minFilter===Wi)&&fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,ce[S.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,ce[S.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,ce[S.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,$e[S.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,$e[S.minFilter]),S.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,me[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===En||S.minFilter!==Ba&&S.minFilter!==Wi||S.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function we(F,S){let K=!1;F.__webglInit===void 0&&(F.__webglInit=!0,S.addEventListener("dispose",H),Y(S));let wt=S.source,yt=d.get(wt);yt===void 0&&(yt={},d.set(wt,yt));let Ct=ft(S);if(Ct!==F.__cacheKey){yt[Ct]===void 0&&(yt[Ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),yt[Ct].usedTimes++;let It=yt[F.__cacheKey];It!==void 0&&(yt[F.__cacheKey].usedTimes--,It.usedTimes===0&&$(S)),F.__cacheKey=Ct,F.__webglTexture=yt[Ct].texture}return K}function bt(F,S,K){return Math.floor(Math.floor(F/K)/S)}function Bt(F,S,K,wt){let Ct=F.updateRanges;if(Ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,K,wt,S.data);else{Ct.sort((G,xt)=>G.start-xt.start);let It=0;for(let G=1;G<Ct.length;G++){let xt=Ct[It],ht=Ct[G],Lt=xt.start+xt.count,Rt=bt(ht.start,S.width,4),Dt=bt(xt.start,S.width,4);ht.start<=Lt+1&&Rt===Dt&&bt(ht.start+ht.count-1,S.width,4)===Rt?xt.count=Math.max(xt.count,ht.start+ht.count-xt.start):(++It,Ct[It]=ht)}Ct.length=It+1;let dt=e.getParameter(i.UNPACK_ROW_LENGTH),mt=e.getParameter(i.UNPACK_SKIP_PIXELS),Ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let G=0,xt=Ct.length;G<xt;G++){let ht=Ct[G],Lt=Math.floor(ht.start/4),Rt=Math.ceil(ht.count/4),Dt=Lt%S.width,ae=Math.floor(Lt/S.width),Ee=Rt,At=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ae),e.texSubImage2D(i.TEXTURE_2D,0,Dt,ae,Ee,At,K,wt,S.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,dt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ot)}}function Ut(F,S,K){let wt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(wt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(wt=i.TEXTURE_3D);let yt=we(F,S),Ct=S.source;e.bindTexture(wt,F.__webglTexture,i.TEXTURE0+K);let It=n.get(Ct);if(Ct.version!==It.__version||yt===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let At=Be.getPrimaries(Be.workingColorSpace),de=S.colorSpace===qi?null:Be.getPrimaries(S.colorSpace),Ae=S.colorSpace===qi||At===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let mt=_(S.image,!1,s.maxTextureSize);mt=he(S,mt);let Ot=r.convert(S.format,S.colorSpace),G=r.convert(S.type),xt=D(S.internalFormat,Ot,G,S.normalized,S.colorSpace,S.isVideoTexture);Ce(wt,S);let ht,Lt=S.mipmaps,Rt=S.isVideoTexture!==!0,Dt=It.__version===void 0||yt===!0,ae=Ct.dataReady,Ee=C(S,mt);if(S.isDepthTexture)xt=y(S.format===Xi,S.type),Dt&&(Rt?e.texStorage2D(i.TEXTURE_2D,1,xt,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,xt,mt.width,mt.height,0,Ot,G,null));else if(S.isDataTexture)if(Lt.length>0){Rt&&Dt&&e.texStorage2D(i.TEXTURE_2D,Ee,xt,Lt[0].width,Lt[0].height);for(let At=0,de=Lt.length;At<de;At++)ht=Lt[At],Rt?ae&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,ht.width,ht.height,Ot,G,ht.data):e.texImage2D(i.TEXTURE_2D,At,xt,ht.width,ht.height,0,Ot,G,ht.data);S.generateMipmaps=!1}else Rt?(Dt&&e.texStorage2D(i.TEXTURE_2D,Ee,xt,mt.width,mt.height),ae&&Bt(S,mt,Ot,G)):e.texImage2D(i.TEXTURE_2D,0,xt,mt.width,mt.height,0,Ot,G,mt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Rt&&Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,xt,Lt[0].width,Lt[0].height,mt.depth);for(let At=0,de=Lt.length;At<de;At++)if(ht=Lt[At],S.format!==si)if(Ot!==null)if(Rt){if(ae)if(S.layerUpdates.size>0){let Ae=nu(ht.width,ht.height,S.format,S.type);for(let Zt of S.layerUpdates){let qe=ht.data.subarray(Zt*Ae/ht.data.BYTES_PER_ELEMENT,(Zt+1)*Ae/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,Zt,ht.width,ht.height,1,Ot,qe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,ht.width,ht.height,mt.depth,Ot,ht.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,At,xt,ht.width,ht.height,mt.depth,0,ht.data,0,0);else fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?ae&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,At,0,0,0,ht.width,ht.height,mt.depth,Ot,G,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,At,xt,ht.width,ht.height,mt.depth,0,Ot,G,ht.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Rt&&Dt&&e.texStorage2D(i.TEXTURE_2D,Ee,xt,Lt[0].width,Lt[0].height);for(let At=0,de=Lt.length;At<de;At++)ht=Lt[At],S.format!==si?Ot!==null?Rt?ae&&e.compressedTexSubImage2D(i.TEXTURE_2D,At,0,0,ht.width,ht.height,Ot,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,At,xt,ht.width,ht.height,0,ht.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?ae&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,ht.width,ht.height,Ot,G,ht.data):e.texImage2D(i.TEXTURE_2D,At,xt,ht.width,ht.height,0,Ot,G,ht.data)}else if(S.isDataArrayTexture)if(Rt){if(Dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,xt,mt.width,mt.height,mt.depth),ae)if(S.layerUpdates.size>0){let At=nu(mt.width,mt.height,S.format,S.type);for(let de of S.layerUpdates){let Ae=mt.data.subarray(de*At/mt.data.BYTES_PER_ELEMENT,(de+1)*At/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,mt.width,mt.height,1,Ot,G,Ae)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Ot,G,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xt,mt.width,mt.height,mt.depth,0,Ot,G,mt.data);else if(S.isData3DTexture)Rt?(Dt&&e.texStorage3D(i.TEXTURE_3D,Ee,xt,mt.width,mt.height,mt.depth),ae&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Ot,G,mt.data)):e.texImage3D(i.TEXTURE_3D,0,xt,mt.width,mt.height,mt.depth,0,Ot,G,mt.data);else if(S.isFramebufferTexture){if(Dt)if(Rt)e.texStorage2D(i.TEXTURE_2D,Ee,xt,mt.width,mt.height);else{let At=mt.width,de=mt.height;for(let Ae=0;Ae<Ee;Ae++)e.texImage2D(i.TEXTURE_2D,Ae,xt,At,de,0,Ot,G,null),At>>=1,de>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let At=i.canvas;if(At.hasAttribute("layoutsubtree")||At.setAttribute("layoutsubtree","true"),mt.parentNode!==At){At.appendChild(mt),p.add(S),At.onpaint=de=>{let Ae=de.changedElements;for(let Zt of p)Ae.includes(Zt.image)&&(Zt.needsUpdate=!0)},At.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,mt);else{let Ae=i.RGBA,Zt=i.RGBA,qe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ae,Zt,qe,mt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Lt.length>0){if(Rt&&Dt){let At=se(Lt[0]);e.texStorage2D(i.TEXTURE_2D,Ee,xt,At.width,At.height)}for(let At=0,de=Lt.length;At<de;At++)ht=Lt[At],Rt?ae&&e.texSubImage2D(i.TEXTURE_2D,At,0,0,Ot,G,ht):e.texImage2D(i.TEXTURE_2D,At,xt,Ot,G,ht);S.generateMipmaps=!1}else if(Rt){if(Dt){let At=se(mt);e.texStorage2D(i.TEXTURE_2D,Ee,xt,At.width,At.height)}ae&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ot,G,mt)}else e.texImage2D(i.TEXTURE_2D,0,xt,Ot,G,mt);P(S)&&S.mipmapsAutoUpdate===!0&&M(wt),It.__version=Ct.version,S.onUpdate&&S.onUpdate(S)}F.__version=S.version}function Yt(F,S,K){if(S.image.length!==6)return;let wt=we(F,S),yt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+K);let Ct=n.get(yt);if(yt.version!==Ct.__version||wt===!0){e.activeTexture(i.TEXTURE0+K);let It=Be.getPrimaries(Be.workingColorSpace),dt=S.colorSpace===qi?null:Be.getPrimaries(S.colorSpace),mt=S.colorSpace===qi||It===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Ot=S.isCompressedTexture||S.image[0].isCompressedTexture,G=S.image[0]&&S.image[0].isDataTexture,xt=[];for(let Zt=0;Zt<6;Zt++)!Ot&&!G?xt[Zt]=_(S.image[Zt],!0,s.maxCubemapSize):xt[Zt]=G?S.image[Zt].image:S.image[Zt],xt[Zt]=he(S,xt[Zt]);let ht=xt[0],Lt=r.convert(S.format,S.colorSpace),Rt=r.convert(S.type),Dt=D(S.internalFormat,Lt,Rt,S.normalized,S.colorSpace),ae=S.isVideoTexture!==!0,Ee=Ct.__version===void 0||wt===!0,At=yt.dataReady,de=C(S,ht);Ce(i.TEXTURE_CUBE_MAP,S);let Ae;if(S.isDepthTexture){if(Dt=y(S.format===Xi,S.type),Ee)if(ae)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Dt,ht.width,ht.height);else for(let Zt=0;Zt<6;Zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,Dt,ht.width,ht.height,0,Lt,Rt,null)}else if(Ot){ae&&Ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,de,Dt,ht.width,ht.height);for(let Zt=0;Zt<6;Zt++){Ae=xt[Zt].mipmaps;for(let qe=0;qe<Ae.length;qe++){let un=Ae[qe];S.format!==si?Lt!==null?ae?At&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,qe,0,0,un.width,un.height,Lt,un.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,qe,Dt,un.width,un.height,0,un.data):fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ae?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,qe,0,0,un.width,un.height,Lt,Rt,un.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,qe,Dt,un.width,un.height,0,Lt,Rt,un.data)}}}else{if(Ae=S.mipmaps,ae&&Ee){Ae.length>0&&de++;let Zt=se(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,de,Dt,Zt.width,Zt.height)}for(let Zt=0;Zt<6;Zt++)if(G){ae?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,xt[Zt].width,xt[Zt].height,Lt,Rt,xt[Zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,Dt,xt[Zt].width,xt[Zt].height,0,Lt,Rt,xt[Zt].data);for(let qe=0;qe<Ae.length;qe++){let Vn=Ae[qe].image[Zt].image;ae?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,qe+1,0,0,Vn.width,Vn.height,Lt,Rt,Vn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,qe+1,Dt,Vn.width,Vn.height,0,Lt,Rt,Vn.data)}}else{ae?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,Lt,Rt,xt[Zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,Dt,Lt,Rt,xt[Zt]);for(let qe=0;qe<Ae.length;qe++){let un=Ae[qe];ae?At&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,qe+1,0,0,Lt,Rt,un.image[Zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,qe+1,Dt,Lt,Rt,un.image[Zt])}}}P(S)&&S.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Ct.__version=yt.version,S.onUpdate&&S.onUpdate(S)}F.__version=S.version}function zt(F,S,K,wt,yt,Ct){let It=r.convert(K.format,K.colorSpace),dt=r.convert(K.type),mt=D(K.internalFormat,It,dt,K.normalized,K.colorSpace),Ot=n.get(S),G=n.get(K);if(G.__renderTarget=S,!Ot.__hasExternalTextures){let xt=Math.max(1,S.width>>Ct),ht=Math.max(1,S.height>>Ct);yt===i.TEXTURE_3D||yt===i.TEXTURE_2D_ARRAY?e.texImage3D(yt,Ct,mt,xt,ht,S.depth,0,It,dt,null):e.texImage2D(yt,Ct,mt,xt,ht,0,It,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),Ft(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,yt,G.__webglTexture,0,Ge(S)):(yt===i.TEXTURE_2D||yt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,wt,yt,G.__webglTexture,Ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function be(F,S,K){if(i.bindRenderbuffer(i.RENDERBUFFER,F),S.depthBuffer){let wt=S.depthTexture,yt=wt&&wt.isDepthTexture?wt.type:null,Ct=y(S.stencilBuffer,yt),It=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ft(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge(S),Ct,S.width,S.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge(S),Ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,F)}else{let wt=S.textures;for(let yt=0;yt<wt.length;yt++){let Ct=wt[yt],It=r.convert(Ct.format,Ct.colorSpace),dt=r.convert(Ct.type),mt=D(Ct.internalFormat,It,dt,Ct.normalized,Ct.colorSpace);Ft(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ge(S),mt,S.width,S.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge(S),mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,mt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(F,S,K){let wt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let yt=n.get(S.depthTexture);yt.__renderTarget=S;let Ct=wt?S.depthTexture.image[0]:S.depthTexture.image;(!yt.__webglTexture||Ct.width!==S.width||Ct.height!==S.height)&&(Ct.width=S.width,Ct.height=S.height,S.depthTexture.needsUpdate=!0),wt?Xt(S.depthTexture,0):Gt(S.depthTexture,0);let It=yt.__webglTexture,dt=Ge(S),mt=wt?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Ot=S.depthTexture.format===Xi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ki)Ft(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ot,mt,It,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,Ot,mt,It,0);else if(S.depthTexture.format===Xi)Ft(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ot,mt,It,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,Ot,mt,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ie(F){let S=n.get(F),K=F.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==F.depthTexture){let wt=F.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),wt){let yt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,wt.removeEventListener("dispose",yt)};wt.addEventListener("dispose",yt),S.__depthDisposeCallback=yt}S.__boundDepthTexture=wt}if(F.depthTexture&&!S.__autoAllocateDepthBuffer)if(K)for(let wt=0;wt<6;wt++)oe(S.__webglFramebuffer[wt],F,wt);else F.texture.mipmaps.length>0?oe(S.__webglFramebuffer[0],F,0):oe(S.__webglFramebuffer,F,0);else if(K){S.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[wt]),S.__webglDepthbuffer[wt]===void 0)S.__webglDepthbuffer[wt]=i.createRenderbuffer(),be(S.__webglDepthbuffer[wt],F,!1);else{let yt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=S.__webglDepthbuffer[wt];i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,Ct)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),be(S.__webglDepthbuffer,F,!1);else{let yt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,Ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(F,S,K){let wt=n.get(F);S!==void 0&&zt(wt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Ie(F)}function ke(F){let S=F.texture,K=n.get(F),wt=n.get(S);F.addEventListener("dispose",O),Y(F);let yt=F.textures,Ct=F.isWebGLCubeRenderTarget===!0,It=yt.length>1;if(It||(wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture()),wt.__version=S.version,a.memory.textures++),Ct){K.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(S.mipmaps.length>0){K.__webglFramebuffer[dt]=[];for(let mt=0;mt<S.mipmaps.length;mt++)K.__webglFramebuffer[dt][mt]=i.createFramebuffer()}else K.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){K.__webglFramebuffer=[];for(let dt=0;dt<S.mipmaps.length;dt++)K.__webglFramebuffer[dt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(It)for(let dt=0,mt=yt.length;dt<mt;dt++){let Ot=n.get(yt[dt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&Ft(F)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let dt=0;dt<yt.length;dt++){let mt=yt[dt];K.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[dt]);let Ot=r.convert(mt.format,mt.colorSpace),G=r.convert(mt.type),xt=D(mt.internalFormat,Ot,G,mt.normalized,mt.colorSpace,F.isXRRenderTarget===!0),ht=Ge(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,xt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,K.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),be(K.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(i.TEXTURE_CUBE_MAP,wt.__webglTexture),Ce(i.TEXTURE_CUBE_MAP,S);for(let dt=0;dt<6;dt++)if(S.mipmaps.length>0)for(let mt=0;mt<S.mipmaps.length;mt++)zt(K.__webglFramebuffer[dt][mt],F,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,mt);else zt(K.__webglFramebuffer[dt],F,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);P(S)?M(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(It){for(let dt=0,mt=yt.length;dt<mt;dt++){let Ot=yt[dt],G=n.get(Ot),xt=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(xt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,G.__webglTexture),Ce(xt,Ot),zt(K.__webglFramebuffer,F,Ot,i.COLOR_ATTACHMENT0+dt,xt,0),P(Ot)&&M(xt)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(dt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,wt.__webglTexture),Ce(dt,S),S.mipmaps.length>0)for(let mt=0;mt<S.mipmaps.length;mt++)zt(K.__webglFramebuffer[mt],F,S,i.COLOR_ATTACHMENT0,dt,mt);else zt(K.__webglFramebuffer,F,S,i.COLOR_ATTACHMENT0,dt,0);P(S)?M(dt):S.mipmaps.length>0&&i.texParameteri(dt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&Ie(F)}function V(F){let S=F.textures;for(let K=0,wt=S.length;K<wt;K++){let yt=S[K];if(P(yt)&&yt.mipmapsAutoUpdate===!0){let Ct=I(F),It=n.get(yt).__webglTexture;e.bindTexture(Ct,It),M(Ct),e.unbindTexture()}}}let cn=[];function Le(F){if(F.samples>0){if(Ft(F)===!1){let S=F.textures,K=F.width,wt=F.height,yt=i.COLOR_BUFFER_BIT,Ct=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(F),dt=S.length>1;if(dt)for(let Ot=0;Ot<S.length;Ot++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Ot=0;Ot<S.length;Ot++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(yt|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(yt|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Ot]);let G=n.get(S[Ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,K,wt,0,0,K,wt,yt,i.NEAREST),l===!0&&(cn.length=0,cn.push(i.COLOR_ATTACHMENT0+Ot),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&cn.push(Ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,cn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let Ot=0;Ot<S.length;Ot++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.RENDERBUFFER,It.__webglColorRenderbuffer[Ot]);let G=n.get(S[Ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ot,i.TEXTURE_2D,G,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let S=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ge(F){return Math.min(s.maxSamples,F.samples)}function Ft(F){let S=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function an(F){let S=a.render.frame;h.get(F)!==S&&(h.set(F,S),F.update())}function he(F,S){let K=F.colorSpace,wt=F.format,yt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||K!==$r&&K!==qi&&(Be.getTransfer(K)===Ye?(wt!==si||yt!==Gn)&&fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xe("WebGLTextures: Unsupported texture color space:",K)),S}function se(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=le,this.resetTextureUnits=St,this.getTextureUnits=Mt,this.setTextureUnits=Qt,this.setTexture2D=Gt,this.setTexture2DArray=ne,this.setTexture3D=ue,this.setTextureCube=Xt,this.rebindTextures=Fe,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=Ft,this.dispose=st}function cy(i,t){function e(n,s=qi){let r,a=Be.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Cl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oh)return i.BYTE;if(n===Bh)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===Rl)return i.INT;if(n===gi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===xi)return i.HALF_FLOAT;if(n===kh)return i.ALPHA;if(n===Gh)return i.RGB;if(n===si)return i.RGBA;if(n===ki)return i.DEPTH_COMPONENT;if(n===Xi)return i.DEPTH_STENCIL;if(n===Il)return i.RED;if(n===Ll)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===Dl)return i.RG_INTEGER;if(n===Nl)return i.RGBA_INTEGER;if(n===za||n===Ha||n===ka||n===Ga)if(a===Ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===za)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===za)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ul||n===Fl||n===Ol||n===Bl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===zl||n===Hl||n===kl||n===Gl||n===Vl||n===Va||n===Wl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===zl||n===Hl)return a===Ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===kl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Gl)return r.COMPRESSED_R11_EAC;if(n===Vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Va)return r.COMPRESSED_RG11_EAC;if(n===Wl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===Ql||n===jl||n===tc||n===ec||n===nc||n===ic||n===sc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Xl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ql)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Yl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Zl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$l)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Kl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ql)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tc)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ec)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nc)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ic)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===sc)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===rc||n===ac||n===oc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===rc)return a===Ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ac)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===lc||n===cc||n===Wa||n===hc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===lc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var hy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uy=`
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

}`,gu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new da(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ii({vertexShader:hy,fragmentShader:uy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new sn(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends Ei{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,p=null,f=null,d=null,x=null,w=typeof XRWebGLBinding<"u",m=new gu,g={},_=e.getContextAttributes(),P=null,M=null,I=[],D=[],y=new Tt,C=null,Y=null,z=new Ln;z.viewport=new Je;let H=new Ln;H.viewport=new Je;let O=[z,H],it=new Ml,W=null,st=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ft){let Gt=I[ft];return Gt===void 0&&(Gt=new ar,I[ft]=Gt),Gt.getTargetRaySpace()},this.getControllerGrip=function(ft){let Gt=I[ft];return Gt===void 0&&(Gt=new ar,I[ft]=Gt),Gt.getGripSpace()},this.getHand=function(ft){let Gt=I[ft];return Gt===void 0&&(Gt=new ar,I[ft]=Gt),Gt.getHandSpace()};function rt(ft){let Gt=D.indexOf(ft.inputSource);if(Gt===-1)return;let ne=I[Gt];ne!==void 0&&(ne.update(ft.inputSource,ft.frame,c||a),ne.dispatchEvent({type:ft.type,data:ft.inputSource}))}function $(){s.removeEventListener("select",rt),s.removeEventListener("selectstart",rt),s.removeEventListener("selectend",rt),s.removeEventListener("squeeze",rt),s.removeEventListener("squeezestart",rt),s.removeEventListener("squeezeend",rt),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",pt);for(let ft=0;ft<I.length;ft++){let Gt=D[ft];Gt!==null&&(D[ft]=null,I[ft].disconnect(Gt))}W=null,st=null,m.reset();for(let ft in g)delete g[ft];if(t.setRenderTarget(P),d=null,f=null,p=null,s=null,M=null,le.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(y.width,y.height,!1),Y!==null){let ft=Y.camera;ft.fov=Y.fov,ft.zoom=Y.zoom,ft.updateProjectionMatrix(),Y=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ft){r=ft,n.isPresenting===!0&&fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ft){o=ft,n.isPresenting===!0&&fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ft){c=ft},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return p===null&&w&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(ft){if(s=ft,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",rt),s.addEventListener("selectstart",rt),s.addEventListener("selectend",rt),s.addEventListener("squeeze",rt),s.addEventListener("squeezestart",rt),s.addEventListener("squeezeend",rt),s.addEventListener("end",$),s.addEventListener("inputsourceschange",pt),_.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(y),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,ue=null,Xt=null;_.depth&&(Xt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ne=_.stencil?Xi:ki,ue=_.stencil?Es:gi);let ce={colorFormat:e.RGBA8,depthFormat:Xt,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(ce),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Zn(f.textureWidth,f.textureHeight,{format:si,type:Gn,depthTexture:new Gi(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ne={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ne),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Zn(d.framebufferWidth,d.framebufferHeight,{format:si,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),le.setContext(s),le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function pt(ft){for(let Gt=0;Gt<ft.removed.length;Gt++){let ne=ft.removed[Gt],ue=D.indexOf(ne);ue>=0&&(D[ue]=null,I[ue].disconnect(ne))}for(let Gt=0;Gt<ft.added.length;Gt++){let ne=ft.added[Gt],ue=D.indexOf(ne);if(ue===-1){for(let ce=0;ce<I.length;ce++)if(ce>=D.length){D.push(ne),ue=ce;break}else if(D[ce]===null){D[ce]=ne,ue=ce;break}if(ue===-1)break}let Xt=I[ue];Xt&&Xt.connect(ne)}}function ot(ft,Gt){Gt===null?ft.matrixWorld.copy(ft.matrix):ft.matrixWorld.multiplyMatrices(Gt.matrixWorld,ft.matrix),ft.matrixWorldInverse.copy(ft.matrixWorld).invert()}this.updateCamera=function(ft){if(s===null)return;let Gt=ft.near,ne=ft.far;m.texture!==null&&(m.depthNear>0&&(Gt=m.depthNear),m.depthFar>0&&(ne=m.depthFar)),it.near=H.near=z.near=Gt,it.far=H.far=z.far=ne,(W!==it.near||st!==it.far)&&(s.updateRenderState({depthNear:it.near,depthFar:it.far}),W=it.near,st=it.far),it.layers.mask=ft.layers.mask|6,z.layers.mask=it.layers.mask&-5,H.layers.mask=it.layers.mask&-3;let ue=ft.parent,Xt=it.cameras;ot(it,ue);for(let ce=0;ce<Xt.length;ce++)ot(Xt[ce],ue);it.projectionMatrix.copy(z.projectionMatrix),it.projectionMatrixInverse.copy(z.projectionMatrixInverse),Y===null&&ft.isPerspectiveCamera&&(Y={camera:ft,fov:ft.fov,zoom:ft.zoom}),St(ft,it,ue)};function St(ft,Gt,ne){ne===null?ft.matrix.copy(Gt.matrixWorld):(ft.matrix.copy(ne.matrixWorld),ft.matrix.invert(),ft.matrix.multiply(Gt.matrixWorld)),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.updateMatrixWorld(!0),ft.projectionMatrix.copy(Gt.projectionMatrix),ft.projectionMatrixInverse.copy(Gt.projectionMatrixInverse),ft.isPerspectiveCamera&&(ft.fov=sr*2*Math.atan(1/ft.projectionMatrix.elements[5]),ft.zoom=1)}this.getCamera=function(){return it},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(ft){l=ft,f!==null&&(f.fixedFoveation=ft),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=ft)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(it)},this.getCameraTexture=function(ft){return g[ft]};let Mt=null;function Qt(ft,Gt){if(h=Gt.getViewerPose(c||a),x=Gt,h!==null){let ne=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let ue=!1;ne.length!==it.cameras.length&&(it.cameras.length=0,ue=!0);for(let me=0;me<ne.length;me++){let Ce=ne[me],we=null;if(d!==null)we=d.getViewport(Ce);else{let Bt=p.getViewSubImage(f,Ce);we=Bt.viewport,me===0&&(t.setRenderTargetTextures(M,Bt.colorTexture,Bt.depthStencilTexture),t.setRenderTarget(M))}let bt=O[me];bt===void 0&&(bt=new Ln,bt.layers.enable(me),bt.viewport=new Je,O[me]=bt),bt.matrix.fromArray(Ce.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(Ce.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(we.x,we.y,we.width,we.height),me===0&&(it.matrix.copy(bt.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale)),ue===!0&&it.cameras.push(bt)}let Xt=s.enabledFeatures;if(Xt&&Xt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){p=n.getBinding();let me=p.getDepthInformation(ne[0]);me&&me.isValid&&me.texture&&m.init(me,s.renderState)}if(Xt&&Xt.includes("camera-access")&&w){t.state.unbindTexture(),p=n.getBinding();for(let me=0;me<ne.length;me++){let Ce=ne[me].camera;if(Ce){let we=g[Ce];we||(we=new da,g[Ce]=we);let bt=p.getCameraImage(Ce);we.sourceTexture=bt}}}}for(let ne=0;ne<I.length;ne++){let ue=D[ne],Xt=I[ne];ue!==null&&Xt!==void 0&&Xt.update(ue,Gt,c||a)}Mt&&Mt(ft,Gt),Gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Gt}),x=null}let le=new If;le.setAnimationLoop(Qt),this.setAnimationLoop=function(ft){Mt=ft},this.dispose=function(){}}},dy=new ye,kf=new Se;kf.set(-1,0,0,0,1,0,0,0,1);function fy(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,jh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,P,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),p(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),w(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,P):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Rn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Rn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),P=_.envMap,M=_.envMapRotation;P&&(m.envMap.value=P,m.envMapRotation.value.setFromMatrix4(dy.makeRotationFromEuler(M)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(kf),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,P){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=P*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function p(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Rn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function w(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function py(i,t,e,n){let s={},r={};function a(_,P){let M=P.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,P){let M=s[_.id];M===void 0&&(x(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",m));let I=P.program;n.updateUBOMapping(_,I);let D=t.render.frame;r[_.id]!==D&&(c(_),r[_.id]=D)}function l(_){let P=i.createBuffer(),M=_.__size,I=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,M,I),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function c(_){let P=s[_.id],M=_.uniforms,I=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let D=0,y=M.length;D<y;D++){let C=M[D];if(Array.isArray(C))for(let Y=0,z=C.length;Y<z;Y++)h(C[Y],D,Y,I);else h(C,D,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,P,M,I){if(f(_,P,M,I)===!0){let D=_.__offset,y=_.value;if(Array.isArray(y)){let C=0;for(let Y=0;Y<y.length;Y++){let z=y[Y],H=w(z,!0);p(z,_.__data,C),C+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,_.__data)}}function p(_,P,M){typeof _=="number"||typeof _=="boolean"?P[M]=_:_.isMatrix3?(P[M]=_.elements[0],P[M+1]=_.elements[1],P[M+2]=_.elements[2],P[M+3]=0,P[M+4]=_.elements[3],P[M+5]=_.elements[4],P[M+6]=_.elements[5],P[M+7]=0,P[M+8]=_.elements[6],P[M+9]=_.elements[7],P[M+10]=_.elements[8],P[M+11]=0):ArrayBuffer.isView(_)?P.set(_.subarray(0,P.length-M),M):_.toArray(P,M)}function f(_,P,M,I){let D=_.value,y=P+"_"+M;if(Array.isArray(D)){I[y]===void 0&&(I[y]=[]);let C=I[y],Y=!1;for(let z=0;z<D.length;z++)d(D[z],C,z)===!0&&(Y=!0);return Y}return d(D,I,y)}function d(_,P,M){if(P[M]===void 0)return typeof _=="number"||typeof _=="boolean"?P[M]=_:ArrayBuffer.isView(_)?P[M]=_.slice():P[M]=_.clone(),!0;{let I=P[M];if(typeof _=="number"||typeof _=="boolean"){if(I!==_)return P[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(I.equals(_)===!1)return I.copy(_),!0}}return!1}function x(_){let P=_.uniforms,M=0,I=16;for(let y=0,C=P.length;y<C;y++){let Y=Array.isArray(P[y])?P[y]:[P[y]];for(let z=0,H=Y.length;z<H;z++){let O=Y[z],it=Array.isArray(O.value)?O.value:[O.value],W=Array.isArray(P[y])||Array.isArray(O.value),st=M;for(let $=0,pt=it.length;$<pt;$++){let ot=it[$],St=w(ot,W),Mt=M%I,Qt=Mt%St.boundary,le=Mt+Qt;M+=Qt,le!==0&&I-le<St.storage&&(M+=I-le),$===0&&(st=M),M+=St.storage}let rt=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new rt((M-st)/Float32Array.BYTES_PER_ELEMENT),O.__offset=st}}let D=M%I;return D>0&&(M+=I-D),_.__size=M,_.__cache={},this}function w(_,P){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):fe("WebGLRenderer: Unsupported uniform value type.",_),P===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(_){let P=_.target;P.removeEventListener("dispose",m),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var my=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function gy(){return Ri===null&&(Ri=new ur(my,16,16,ls,xi),Ri.name="DFG_LUT",Ri.minFilter=Fn,Ri.magFilter=Fn,Ri.wrapS=Mi,Ri.wrapT=Mi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var gc=class{constructor(t={}){let{canvas:e=$d(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Gn}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let w=d,m=new Set([Nl,Dl,Ll]),g=new Set([Gn,gi,br,Es,Cl,Pl]),_=new Uint32Array(4),P=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},I=null,D=null,y=[],C=[],Y=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,H=!1,O=null,it=null,W=null,st=null;this._outputColorSpace=In;let rt=0,$=0,pt=null,ot=-1,St=null,Mt=new Je,Qt=new Je,le=null,ft=new gt(0),Gt=0,ne=e.width,ue=e.height,Xt=1,ce=null,$e=null,me=new Je(0,0,ne,ue),Ce=new Je(0,0,ne,ue),we=!1,bt=new ns,Bt=new tl,Ut=!1,Yt=!1,zt=new ye,be=new Z,oe=new Je,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function ke(){return pt===null?Xt:1}let V=n;function cn(A,q){return e.getContext(A,q)}let Le,Ge,Ft,an,he,se,F,S,K,wt,yt,Ct,It,dt,mt,Ot,G,xt,ht,Lt,Rt,Dt,ae;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",de,!1),e.addEventListener("webglcontextrestored",Ae,!1),e.addEventListener("webglcontextcreationerror",Zt,!1),V===null){let q="webgl2";if(V=cn(q,A),V===null)throw cn(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ee()}catch(A){throw e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Ae,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),xe("WebGLRenderer: "+A.message),A}function Ee(){Le=new Ax(V),Le.init(),Rt=new cy(V,Le),Ge=new gx(V,Le,t,Rt),Ft=new oy(V,Le),Ge.reversedDepthBuffer&&f&&Ft.buffers.depth.setReversed(!0),it=V.createFramebuffer(),W=V.createFramebuffer(),st=V.createFramebuffer(),an=new Px(V),he=new Y_,se=new ly(V,Le,Ft,he,Ge,Rt,an),F=new wx(z),S=new L0(V),Dt=new px(V,S),K=new Rx(V,S,an,Dt),wt=new Lx(V,K,S,Dt,an),xt=new Ix(V,Ge,se),mt=new xx(he),yt=new q_(z,F,Le,Ge,Dt,mt),Ct=new fy(z,he),It=new J_,dt=new ey(Le),G=new fx(z,F,Ft,wt,x,l),Ot=new ay(z,wt,Ge),ae=new py(V,an,Ge,Ft),ht=new mx(V,Le,an),Lt=new Cx(V,Le,an),an.programs=yt.programs,z.capabilities=Ge,z.extensions=Le,z.properties=he,z.renderLists=It,z.shadowMap=Ot,z.state=Ft,z.info=an}w!==Gn&&(Y=new Nx(w,e.width,e.height,o,s,r));let At=new xu(z,V);this.xr=At,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=Le.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Le.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Xt},this.setPixelRatio=function(A){A!==void 0&&(Xt=A,this.setSize(ne,ue,!1))},this.getSize=function(A){return A.set(ne,ue)},this.setSize=function(A,q,at=!0){if(At.isPresenting){fe("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=A,ue=q,e.width=Math.floor(A*Xt),e.height=Math.floor(q*Xt),at===!0&&(e.style.width=A+"px",e.style.height=q+"px"),Y!==null&&Y.setSize(e.width,e.height),this.setViewport(0,0,A,q)},this.getDrawingBufferSize=function(A){return A.set(ne*Xt,ue*Xt).floor()},this.setDrawingBufferSize=function(A,q,at){ne=A,ue=q,Xt=at,e.width=Math.floor(A*at),e.height=Math.floor(q*at),this.setViewport(0,0,A,q)},this.setEffects=function(A){if(w===Gn){xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let q=0;q<A.length;q++)if(A[q].isOutputPass===!0){fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Y.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Mt)},this.getViewport=function(A){return A.copy(me)},this.setViewport=function(A,q,at,j){A.isVector4?me.set(A.x,A.y,A.z,A.w):me.set(A,q,at,j),Ft.viewport(Mt.copy(me).multiplyScalar(ke()).round())},this.getScissor=function(A){return A.copy(Ce)},this.setScissor=function(A,q,at,j){A.isVector4?Ce.set(A.x,A.y,A.z,A.w):Ce.set(A,q,at,j),Ft.scissor(Qt.copy(Ce).multiplyScalar(ke()).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(A){Ft.setScissorTest(we=A)},this.setOpaqueSort=function(A){ce=A},this.setTransparentSort=function(A){$e=A},this.getClearColor=function(A){return A.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(A=!0,q=!0,at=!0){let j=0;if(A){let nt=!1;if(pt!==null){let Ht=pt.texture.format;nt=m.has(Ht)}if(nt){let Ht=pt.texture.type,ie=g.has(Ht),Nt=G.getClearColor(),qt=G.getClearAlpha(),re=Nt.r,Me=Nt.g,Oe=Nt.b;ie?(_[0]=re,_[1]=Me,_[2]=Oe,_[3]=qt,V.clearBufferuiv(V.COLOR,0,_)):(P[0]=re,P[1]=Me,P[2]=Oe,P[3]=qt,V.clearBufferiv(V.COLOR,0,P))}else j|=V.COLOR_BUFFER_BIT}q&&(j|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(j|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&V.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),O=A},this.dispose=function(){e.removeEventListener("webglcontextlost",de,!1),e.removeEventListener("webglcontextrestored",Ae,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),G.dispose(),It.dispose(),dt.dispose(),se.dispose(),he.dispose(),F.dispose(),wt.dispose(),K.dispose(),Dt.dispose(),ae.dispose(),yt.dispose(),At.dispose(),At.removeEventListener("sessionstart",wr),At.removeEventListener("sessionend",ws),Pi.stop()};function de(A){A.preventDefault(),jr("WebGLRenderer: Context Lost."),H=!0}function Ae(){jr("WebGLRenderer: Context Restored."),H=!1;let A=an.autoReset,q=Ot.enabled,at=Ot.autoUpdate,j=Ot.needsUpdate,nt=Ot.type;Ee(),an.autoReset=A,Ot.enabled=q,Ot.autoUpdate=at,Ot.needsUpdate=j,Ot.type=nt}function Zt(A){xe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function qe(A){let q=A.target;q.removeEventListener("dispose",qe),un(q)}function un(A){Vn(A),he.remove(A)}function Vn(A){let q=he.get(A).programs;q!==void 0&&(q.forEach(function(at){yt.releaseProgram(at)}),A.isShaderMaterial&&yt.releaseShaderCache(A))}this.renderBufferDirect=function(A,q,at,j,nt,Ht){q===null&&(q=Ie);let ie=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Nt=vc(A,q,at,j,nt);Ft.setMaterial(j,ie);let qt=at.index,re=1;if(j.wireframe===!0){if(qt=K.getWireframeAttribute(at),qt===void 0)return;re=2}let Me=at.drawRange,Oe=at.attributes.position,jt=Me.start*re,Ne=(Me.start+Me.count)*re;Ht!==null&&(jt=Math.max(jt,Ht.start*re),Ne=Math.min(Ne,(Ht.start+Ht.count)*re)),qt!==null?(jt=Math.max(jt,0),Ne=Math.min(Ne,qt.count)):Oe!=null&&(jt=Math.max(jt,0),Ne=Math.min(Ne,Oe.count));let en=Ne-jt;if(en<0||en===1/0)return;Dt.setup(nt,j,Nt,at,qt);let Ke,Qe=ht;if(qt!==null&&(Ke=S.get(qt),Qe=Lt,Qe.setIndex(Ke)),nt.isMesh)j.wireframe===!0?(Ft.setLineWidth(j.wireframeLinewidth*ke()),Qe.setMode(V.LINES)):Qe.setMode(V.TRIANGLES);else if(nt.isLine){let ze=j.linewidth;ze===void 0&&(ze=1),Ft.setLineWidth(ze*ke()),nt.isLineSegments?Qe.setMode(V.LINES):nt.isLineLoop?Qe.setMode(V.LINE_LOOP):Qe.setMode(V.LINE_STRIP)}else nt.isPoints?Qe.setMode(V.POINTS):nt.isSprite&&Qe.setMode(V.TRIANGLES);if(nt.isBatchedMesh)if(Le.get("WEBGL_multi_draw"))Qe.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let ze=nt._multiDrawStarts,te=nt._multiDrawCounts,An=nt._multiDrawCount,We=qt?S.get(qt).bytesPerElement:1,_i=he.get(j).currentProgram.getUniforms();for(let xn=0;xn<An;xn++)_i.setValue(V,"_gl_DrawID",xn),Qe.render(ze[xn]/We,te[xn])}else if(nt.isInstancedMesh)Qe.renderInstances(jt,en,nt.count);else if(at.isInstancedBufferGeometry){let ze=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,te=Math.min(at.instanceCount,ze);Qe.renderInstances(jt,en,te)}else Qe.render(jt,en)};function $a(A,q,at,j){O!==null&&A.isNodeMaterial&&O.setObject(j,A),Ut===!0&&mt.setState(A,at,!1),A.transparent===!0&&A.side===Bn&&A.forceSinglePass===!1?(A.side=Rn,A.needsUpdate=!0,Yi(A,q,j),A.side=os,A.needsUpdate=!0,Yi(A,q,j),A.side=Bn):Yi(A,q,j)}this.compile=function(A,q,at=null){at===null&&(at=A),O!==null&&O.renderStart(A,q,at),D=dt.get(at),D.init(q),C.push(D),at.traverseVisible(function(nt){nt.isLight&&nt.layers.test(q.layers)&&(D.pushLight(nt),nt.castShadow&&D.pushShadow(nt))}),A!==at&&A.traverseVisible(function(nt){nt.isLight&&nt.layers.test(q.layers)&&(D.pushLight(nt),nt.castShadow&&D.pushShadow(nt))}),D.setupLights(),O!==null&&O.updateLights(D.state.lightsArray),Yt=this.localClippingEnabled,Ut=mt.init(this.clippingPlanes,Yt),Ut===!0&&mt.setGlobalState(this.clippingPlanes,q),O!==null&&Ot.render(D.state.shadowsArray,at,q);let j=new Set;return A.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Ht=nt.material;if(Ht)if(Array.isArray(Ht))for(let ie=0;ie<Ht.length;ie++){let Nt=Ht[ie];$a(Nt,at,q,nt),j.add(Nt)}else $a(Ht,at,q,nt),j.add(Ht)}),D=C.pop(),O!==null&&O.renderEnd(),j},this.compileAsync=function(A,q,at=null){let j=this.compile(A,q,at);return new Promise(nt=>{function Ht(){if(j.forEach(function(ie){let qt=he.get(ie).currentProgram;(qt===void 0||qt.isReady())&&j.delete(ie)}),j.size===0){nt(A);return}setTimeout(Ht,10)}Le.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let cs=null;function yc(A){cs&&cs(A)}function wr(){Pi.stop()}function ws(){Pi.start()}let Pi=new If;Pi.setAnimationLoop(yc),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(A){cs=A,At.setAnimationLoop(A),A===null?Pi.stop():Pi.start()},At.addEventListener("sessionstart",wr),At.addEventListener("sessionend",ws),this.render=function(A,q){if(q!==void 0&&q.isCamera!==!0){xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;O!==null&&O.renderStart(A,q);let at=At.enabled===!0&&At.isPresenting===!0,j=Y!==null&&(pt===null||at)&&Y.begin(z,pt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),At.enabled===!0&&At.isPresenting===!0&&(Y===null||Y.isCompositing()===!1)&&(At.cameraAutoUpdate===!0&&At.updateCamera(q),q=At.getCamera()),A.isScene===!0&&A.onBeforeRender(z,A,q,pt),D=dt.get(A,C.length),D.init(q),D.state.textureUnits=se.getTextureUnits(),C.push(D),zt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Bt.setFromArrayCamera(q):bt.setFromProjectionMatrix(zt,ei,q.reversedDepth),Yt=this.localClippingEnabled,Ut=mt.init(this.clippingPlanes,Yt),I=It.get(A,y.length),I.init(),y.push(I),this.info.render.frame++,At.enabled===!0&&At.isPresenting===!0){let ie=z.xr.getDepthSensingMesh();ie!==null&&Ar(ie,q,-1/0,z.sortObjects)}Ar(A,q,0,z.sortObjects),I.finish(),O!==null&&O.updateLights(D.state.lightsArray),z.sortObjects===!0&&I.sort(ce,$e),Fe=At.enabled===!1||At.isPresenting===!1||At.hasDepthSensing()===!1,Fe&&G.addToRenderList(I,A),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&mt.beginShadows();let nt=D.state.shadowsArray;if(Ot.render(nt,A,q),Ut===!0&&mt.endShadows(),(j&&Y.hasRenderPass())===!1){let ie=I.opaque,Nt=I.transmissive;if(D.setupLights(),q.isArrayCamera){let qt=q.cameras;if(Nt.length>0)for(let re=0,Me=qt.length;re<Me;re++){let Oe=qt[re];hs(ie,Nt,A,Oe)}Fe&&G.render(A);for(let re=0,Me=qt.length;re<Me;re++){let Oe=qt[re];ri(I,A,Oe,Oe.viewport)}}else Nt.length>0&&hs(ie,Nt,A,q),Fe&&G.render(A),ri(I,A,q)}pt!==null&&$===0&&(se.updateMultisampleRenderTarget(pt),se.updateRenderTargetMipmap(pt)),j&&Y.end(z),A.isScene===!0&&A.onAfterRender(z,A,q),Dt.resetDefaultState(),ot=-1,St=null,C.pop(),C.length>0?(D=C[C.length-1],se.setTextureUnits(D.state.textureUnits),Ut===!0&&mt.setGlobalState(z.clippingPlanes,D.state.camera)):D=null,y.pop(),y.length>0?I=y[y.length-1]:I=null,O!==null&&O.renderEnd()};function Ar(A,q,at,j){if(A.visible===!1)return;if(A.layers.test(q.layers)){if(A.isGroup)at=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(q);else if(A.isLight)D.pushLight(A),A.castShadow&&D.pushShadow(A);else if(A.isSprite){let ie=q.isArrayCamera?Bt:bt;if(!A.frustumCulled||A.intersectsFrustum(ie)){j&&oe.setFromMatrixPosition(A.matrixWorld).applyMatrix4(zt);let Nt=wt.update(A),qt=A.material;qt.visible&&I.push(A,Nt,qt,at,oe.z,null,q)}}else if(A.isMesh||A.isLine||A.isPoints){let ie=q.isArrayCamera?Bt:bt;if(!A.frustumCulled||A.intersectsFrustum(ie)){let Nt=wt.update(A),qt=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),oe.copy(A.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),oe.copy(Nt.boundingSphere.center)),oe.applyMatrix4(A.matrixWorld).applyMatrix4(zt)),Array.isArray(qt)){let re=Nt.groups;for(let Me=0,Oe=re.length;Me<Oe;Me++){let jt=re[Me],Ne=qt[jt.materialIndex];Ne&&Ne.visible&&I.push(A,Nt,Ne,at,oe.z,jt,q)}}else qt.visible&&I.push(A,Nt,qt,at,oe.z,null,q)}}}let Ht=A.children;for(let ie=0,Nt=Ht.length;ie<Nt;ie++)Ar(Ht[ie],q,at,j)}function ri(A,q,at,j){let{opaque:nt,transmissive:Ht,transparent:ie}=A;D.setupLightsView(at),Ut===!0&&mt.setGlobalState(z.clippingPlanes,at),j&&Ft.viewport(Mt.copy(j)),nt.length>0&&Qn(nt,q,at),Ht.length>0&&Qn(Ht,q,at),ie.length>0&&Qn(ie,q,at),Ft.buffers.depth.setTest(!0),Ft.buffers.depth.setMask(!0),Ft.buffers.color.setMask(!0),Ft.setPolygonOffset(!1)}function hs(A,q,at,j){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[j.id]===void 0){let jt=Le.has("EXT_color_buffer_half_float")||Le.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[j.id]=new Zn(1,1,{generateMipmaps:!0,type:jt?xi:Gn,minFilter:Wi,samples:Math.max(4,Ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Be.workingColorSpace})}let Ht=D.state.transmissionRenderTarget[j.id],ie=j.viewport||Mt;Ht.setSize(ie.z*z.transmissionResolutionScale,ie.w*z.transmissionResolutionScale);let Nt=z.getRenderTarget(),qt=z.getActiveCubeFace(),re=z.getActiveMipmapLevel();z.setRenderTarget(Ht),z.getClearColor(ft),Gt=z.getClearAlpha(),Gt<1&&z.setClearColor(16777215,.5),z.clear(),Fe&&G.render(at);let Me=z.toneMapping;z.toneMapping=wi;let Oe=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),D.setupLightsView(j),Ut===!0&&mt.setGlobalState(z.clippingPlanes,j),Qn(A,at,j),se.updateMultisampleRenderTarget(Ht),se.updateRenderTargetMipmap(Ht),Le.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let Ne=0,en=q.length;Ne<en;Ne++){let Ke=q[Ne],{object:Qe,geometry:ze,material:te,group:An}=Ke;if(te.side===Bn&&Qe.layers.test(j.layers)){let We=te.side;te.side=Rn,te.needsUpdate=!0,Ka(Qe,at,j,ze,te,An),te.side=We,te.needsUpdate=!0,jt=!0}}jt===!0&&(se.updateMultisampleRenderTarget(Ht),se.updateRenderTargetMipmap(Ht))}z.setRenderTarget(Nt,qt,re),z.setClearColor(ft,Gt),Oe!==void 0&&(j.viewport=Oe),z.toneMapping=Me}function Qn(A,q,at){let j=q.isScene===!0?q.overrideMaterial:null;for(let nt=0,Ht=A.length;nt<Ht;nt++){let ie=A[nt],{object:Nt,geometry:qt,group:re}=ie,Me=ie.material;Me.allowOverride===!0&&j!==null&&(Me=j),Nt.layers.test(at.layers)&&Ka(Nt,q,at,qt,Me,re)}}function Ka(A,q,at,j,nt,Ht){O!==null&&nt.isNodeMaterial&&O.setObject(A,nt),A.onBeforeRender(z,q,at,j,nt,Ht),A.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),nt.onBeforeRender(z,q,at,j,A,Ht),nt.transparent===!0&&nt.side===Bn&&nt.forceSinglePass===!1?(nt.side=Rn,nt.needsUpdate=!0,z.renderBufferDirect(at,q,j,nt,A,Ht),nt.side=os,nt.needsUpdate=!0,z.renderBufferDirect(at,q,j,nt,A,Ht),nt.side=Bn):z.renderBufferDirect(at,q,j,nt,A,Ht),A.onAfterRender(z,q,at,j,nt,Ht)}function us(A){let q=0;for(let at of A)at.texture!==null&&q++;return q}function Yi(A,q,at){q.isScene!==!0&&(q=Ie);let j=he.get(A),nt=D.state.lights,Ht=D.state.shadowsArray,ie=nt.state.version,Nt=yt.getParameters(A,nt.state,Ht,q,at,D.state.lightProbeGridArray),qt=yt.getProgramCacheKey(Nt),re=j.programs;j.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?q.environment:null,j.fog=q.fog;let Me=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;j.envMap=F.get(A.envMap||j.environment,Me),j.envMapRotation=j.environment!==null&&A.envMap===null?q.environmentRotation:A.envMapRotation,re===void 0&&(A.addEventListener("dispose",qe),re=new Map,j.programs=re,j.programVariants=new Map);let Oe=re.get(qt);if(Oe!==void 0){if(j.currentProgram===Oe&&j.lightsStateVersion===ie)return Rr(A,Nt),Oe}else Nt.uniforms=yt.getUniforms(A),O!==null&&A.isNodeMaterial&&O.build(A,at,Nt),A.onBeforeCompile(Nt,z),Oe=yt.acquireProgram(Nt,qt),re.set(qt,Oe),j.uniforms=Nt.uniforms;let jt=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(jt.clippingPlanes=mt.uniform),Rr(A,Nt),j.needsLights=to(A),j.lightsStateVersion=ie,j.needsLights&&(jt.ambientLightColor.value=nt.state.ambient,jt.lightProbe.value=nt.state.probe,jt.sunLights.value=nt.state.sun,jt.sunLightShadows.value=nt.state.sunShadow,jt.directionalLights.value=nt.state.directional,jt.directionalLightShadows.value=nt.state.directionalShadow,jt.spotLights.value=nt.state.spot,jt.spotLightShadows.value=nt.state.spotShadow,jt.rectAreaLights.value=nt.state.rectArea,jt.ltc_1.value=nt.state.rectAreaLTC1,jt.ltc_2.value=nt.state.rectAreaLTC2,jt.pointLights.value=nt.state.point,jt.pointLightShadows.value=nt.state.pointShadow,jt.hemisphereLights.value=nt.state.hemi,jt.sunShadowMatrix.value=nt.state.sunShadowMatrix,jt.sunShadowCascade.value=nt.state.sunShadowCascade,jt.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,jt.spotLightMatrix.value=nt.state.spotLightMatrix,jt.spotLightMap.value=nt.state.spotLightMap,jt.pointShadowMatrix.value=nt.state.pointShadowMatrix),j.numLightProbeGrids=us(D.state.lightProbeGridArray),j.currentProgram=Oe,j.uniformsList=null,Oe}function Qa(A,q,at,j,nt){let Ht=he.get(A),ie=Ht.currentProgram.id+","+j+","+nt,Nt=Ht.programVariants.get(ie);return Nt===void 0?(Nt=Yi(A,q,at),Ht.programVariants.set(ie,Nt)):(Ht.currentProgram=Nt,Ht.uniformsList=null,Ht.outputColorSpace=j,Ht.toneMapping=nt),Nt}function ja(A){if(A.uniformsList===null){let q=A.currentProgram.getUniforms();A.uniformsList=Er.seqWithValue(q.seq,A.uniforms)}return A.uniformsList}function Rr(A,q){let at=he.get(A);at.outputColorSpace=q.outputColorSpace,at.batching=q.batching,at.batchingColor=q.batchingColor,at.instancing=q.instancing,at.instancingColor=q.instancingColor,at.instancingMorph=q.instancingMorph,at.skinning=q.skinning,at.morphTargets=q.morphTargets,at.morphNormals=q.morphNormals,at.morphColors=q.morphColors,at.morphTargetsCount=q.morphTargetsCount,at.numClippingPlanes=q.numClippingPlanes,at.numIntersection=q.numClipIntersection,at.vertexAlphas=q.vertexAlphas,at.vertexTangents=q.vertexTangents,at.toneMapping=q.toneMapping}function vc(A,q,at,j,nt){q.isScene!==!0&&(q=Ie),se.resetTextureUnits();let Ht=q.fog,ie=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?q.environment:null,Nt=pt===null?z.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:Be.workingColorSpace,qt=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,re=F.get(j.envMap||ie,qt),Me=j.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Oe=!!at.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),jt=!!at.morphAttributes.position,Ne=!!at.morphAttributes.normal,en=!!at.morphAttributes.color,Ke=wi;j.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(Ke=z.toneMapping);let Qe=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,ze=Qe!==void 0?Qe.length:0,te=he.get(j),An=D.state.lights;if(Ut===!0&&(Yt===!0||A!==St)){let je=A===St&&j.id===ot;mt.setState(j,A,je)}let We=!1,_i=!1;j.version===te.__version?te.needsLights&&te.lightsStateVersion!==An.state.version||nt.isBatchedMesh&&te.batching===!1||!nt.isBatchedMesh&&te.batching===!0||nt.isBatchedMesh&&te.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&te.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&te.instancing===!1||!nt.isInstancedMesh&&te.instancing===!0||nt.isSkinnedMesh&&te.skinning===!1||!nt.isSkinnedMesh&&te.skinning===!0||nt.isInstancedMesh&&te.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&te.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&te.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&te.instancingMorph===!1&&nt.morphTexture!==null||te.envMap!==re||j.fog===!0&&te.fog!==Ht||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==mt.numPlanes||te.numIntersection!==mt.numIntersection)||te.vertexAlphas!==Me||te.vertexTangents!==Oe||te.morphTargets!==jt||te.morphNormals!==Ne||te.morphColors!==en||te.morphTargetsCount!==ze||te.numLightProbeGrids!==us(D.state.lightProbeGridArray)?We=!0:(te.outputColorSpace!==Nt||te.toneMapping!==Ke)&&(_i=!0):(We=!0,te.__version=j.version);let xn=te.currentProgram;(We===!0||_i===!0)&&(xn=_i===!0?Qa(j,q,nt,Nt,Ke):Yi(j,q,nt),O&&j.isNodeMaterial&&O.onUpdateProgram(j,xn,te));let As=!1,zn=!1,Li=!1,He=xn.getUniforms(),hn=te.uniforms;if(Ft.useProgram(xn.program)&&(As=!0,zn=!0,Li=!0),j.id!==ot&&(ot=j.id,zn=!0),As||St!==A){Ft.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),He.setValue(V,"projectionMatrix",A.projectionMatrix),He.setValue(V,"viewMatrix",A.matrixWorldInverse);let dn=He.map.cameraPosition;dn!==void 0&&dn.setValue(V,be.setFromMatrixPosition(A.matrixWorld)),Ge.logarithmicDepthBuffer&&He.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&He.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),St!==A&&(St=A,zn=!0,Li=!0)}if(te.needsLights&&(An.state.sunShadowMap.length>0&&He.setValue(V,"sunShadowMap",An.state.sunShadowMap,se),An.state.directionalShadowMap.length>0&&He.setValue(V,"directionalShadowMap",An.state.directionalShadowMap,se),An.state.spotShadowMap.length>0&&He.setValue(V,"spotShadowMap",An.state.spotShadowMap,se),An.state.pointShadowMap.length>0&&He.setValue(V,"pointShadowMap",An.state.pointShadowMap,se)),nt.isSkinnedMesh){He.setOptional(V,nt,"bindMatrix"),He.setOptional(V,nt,"bindMatrixInverse");let je=nt.skeleton;je&&(je.boneTexture===null&&je.computeBoneTexture(),He.setValue(V,"boneTexture",je.boneTexture,se))}nt.isBatchedMesh&&(He.setOptional(V,nt,"batchingTexture"),He.setValue(V,"batchingTexture",nt._matricesTexture,se),He.setOptional(V,nt,"batchingIdTexture"),He.setValue(V,"batchingIdTexture",nt._indirectTexture,se),He.setOptional(V,nt,"batchingColorTexture"),nt._colorsTexture!==null&&He.setValue(V,"batchingColorTexture",nt._colorsTexture,se));let Wn=at.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&xt.update(nt,at,xn),(zn||te.receiveShadow!==nt.receiveShadow)&&(te.receiveShadow=nt.receiveShadow,He.setValue(V,"receiveShadow",nt.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&q.environment!==null&&(hn.envMapIntensity.value=q.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=gy()),zn){if(He.setValue(V,"toneMappingExposure",z.toneMappingExposure),te.needsLights&&Ii(hn,Li),Ht&&j.fog===!0&&Ct.refreshFogUniforms(hn,Ht),Ct.refreshMaterialUniforms(hn,j,Xt,ue,D.state.transmissionRenderTarget[A.id]),te.needsLights&&te.numLightProbeGrids>0){let je=M,dn=0;for(let ai of D.state.lightProbeGridArray)ai.texture!==null&&(je.textures[dn]=ai.texture,je.min[dn]=ai.boundingBox.min,je.max[dn]=ai.boundingBox.max,je.resolution[dn]=ai.resolution,dn++);for(let ai in je)je[ai].length=dn;hn.probesSH.value=je.textures,hn.probesMin.value=je.min,hn.probesMax.value=je.max,hn.probesResolution.value=je.resolution}Er.upload(V,ja(te),hn,se)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Er.upload(V,ja(te),hn,se),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&He.setValue(V,"center",nt.center),He.setValue(V,"modelViewMatrix",nt.modelViewMatrix),He.setValue(V,"normalMatrix",nt.normalMatrix),He.setValue(V,"modelMatrix",nt.matrixWorld),j.uniformsGroups!==void 0){let je=j.uniformsGroups;for(let dn=0,ai=je.length;dn<ai;dn++){let Rs=je[dn];ae.update(Rs,xn),ae.bind(Rs,xn)}}return xn}function Ii(A,q){A.ambientLightColor.needsUpdate=q,A.lightProbe.needsUpdate=q,A.sunLights.needsUpdate=q,A.sunLightShadows.needsUpdate=q,A.directionalLights.needsUpdate=q,A.directionalLightShadows.needsUpdate=q,A.pointLights.needsUpdate=q,A.pointLightShadows.needsUpdate=q,A.spotLights.needsUpdate=q,A.spotLightShadows.needsUpdate=q,A.rectAreaLights.needsUpdate=q,A.hemisphereLights.needsUpdate=q}function to(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return rt},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return pt},this.setRenderTargetTextures=function(A,q,at){let j=he.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),he.get(A.texture).__webglTexture=q,he.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:at,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,q){let at=he.get(A);at.__webglFramebuffer=q,at.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(A,q=0,at=0){pt=A,rt=q,$=at;let j=null,nt=!1,Ht=!1;if(A){let Nt=he.get(A);if(Nt.__useDefaultFramebuffer!==void 0){Ft.bindFramebuffer(V.FRAMEBUFFER,Nt.__webglFramebuffer),Mt.copy(A.viewport),Qt.copy(A.scissor),le=A.scissorTest,Ft.viewport(Mt),Ft.scissor(Qt),Ft.setScissorTest(le),ot=-1;return}else if(Nt.__webglFramebuffer===void 0)se.setupRenderTarget(A);else if(Nt.__hasExternalTextures)se.rebindTextures(A,he.get(A.texture).__webglTexture,he.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Me=A.depthTexture;if(Nt.__boundDepthTexture!==Me){if(Me!==null&&he.has(Me)&&(A.width!==Me.image.width||A.height!==Me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(A)}}let qt=A.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Ht=!0);let re=he.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(re[q])?j=re[q][at]:j=re[q],nt=!0):A.samples>0&&se.useMultisampledRTT(A)===!1?j=he.get(A).__webglMultisampledFramebuffer:Array.isArray(re)?j=re[at]:j=re,Mt.copy(A.viewport),Qt.copy(A.scissor),le=A.scissorTest}else Mt.copy(me).multiplyScalar(Xt).floor(),Qt.copy(Ce).multiplyScalar(Xt).floor(),le=we;if(at!==0&&(j=it),Ft.bindFramebuffer(V.FRAMEBUFFER,j)&&Ft.drawBuffers(A,j),Ft.viewport(Mt),Ft.scissor(Qt),Ft.setScissorTest(le),nt){let Nt=he.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+q,Nt.__webglTexture,at)}else if(Ht){let Nt=q;for(let qt=0;qt<A.textures.length;qt++){let re=he.get(A.textures[qt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+qt,re.__webglTexture,at,Nt)}}else if(A!==null&&at!==0){let Nt=he.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Nt.__webglTexture,at)}ot=-1};function eo(A){let q=he.get(A);return(q.__readFormat!==A.format||q.__readType!==A.type)&&(q.__readFormat=A.format,q.__readType=A.type,q.__formatReadable=Ge.textureFormatReadable(A.format),q.__typeReadable=Ge.textureTypeReadable(A.type)),q}this.readRenderTargetPixels=function(A,q,at,j,nt,Ht,ie,Nt=0){if(!(A&&A.isWebGLRenderTarget)){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=he.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ie!==void 0&&(qt=qt[ie],Array.isArray(qt)&&(qt=qt[0])),qt){Ft.bindFramebuffer(V.FRAMEBUFFER,qt);try{let re=A.textures[Nt],Me=re.format,Oe=re.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Nt);let jt=eo(re);if(jt.__formatReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(jt.__typeReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=A.width-j&&at>=0&&at<=A.height-nt&&V.readPixels(q,at,j,nt,Rt.convert(Me),Rt.convert(Oe),Ht)}finally{let re=pt!==null?he.get(pt).__webglFramebuffer:null;Ft.bindFramebuffer(V.FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(A,q,at,j,nt,Ht,ie,Nt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=he.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ie!==void 0&&(qt=qt[ie],Array.isArray(qt)&&(qt=qt[0])),qt)if(q>=0&&q<=A.width-j&&at>=0&&at<=A.height-nt){Ft.bindFramebuffer(V.FRAMEBUFFER,qt);let re=A.textures[Nt],Me=re.format,Oe=re.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Nt);let jt=eo(re);if(jt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(jt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ne=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ne),V.bufferData(V.PIXEL_PACK_BUFFER,Ht.byteLength,V.STREAM_READ),V.readPixels(q,at,j,nt,Rt.convert(Me),Rt.convert(Oe),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let en=pt!==null?he.get(pt).__webglFramebuffer:null;Ft.bindFramebuffer(V.FRAMEBUFFER,en);let Ke=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Qd(V,Ke,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ne),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Ht),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Ne),V.deleteSync(Ke),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,q=null,at=0){let j=Math.pow(2,-at),nt=Math.floor(A.image.width*j),Ht=Math.floor(A.image.height*j),ie=q!==null?q.x:0,Nt=q!==null?q.y:0;se.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,at,0,0,ie,Nt,nt,Ht),Ft.unbindTexture()},this.copyTextureToTexture=function(A,q,at=null,j=null,nt=0,Ht=0){let ie,Nt,qt,re,Me,Oe,jt,Ne,en,Ke=A.isCompressedTexture?A.mipmaps[Ht]:A.image;if(at!==null)ie=at.max.x-at.min.x,Nt=at.max.y-at.min.y,qt=at.isBox3?at.max.z-at.min.z:1,re=at.min.x,Me=at.min.y,Oe=at.isBox3?at.min.z:0;else{let He=Math.pow(2,-nt);ie=Math.floor(Ke.width*He),Nt=Math.floor(Ke.height*He),A.isDataArrayTexture?qt=Ke.depth:A.isData3DTexture?qt=Math.floor(Ke.depth*He):qt=1,re=0,Me=0,Oe=0}j!==null?(jt=j.x,Ne=j.y,en=j.z):(jt=0,Ne=0,en=0);let Qe=Rt.convert(q.format),ze=Rt.convert(q.type),te;q.isData3DTexture?(se.setTexture3D(q,0),te=V.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(se.setTexture2DArray(q,0),te=V.TEXTURE_2D_ARRAY):(se.setTexture2D(q,0),te=V.TEXTURE_2D),Ft.activeTexture(V.TEXTURE0),Ft.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,q.flipY),Ft.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Ft.pixelStorei(V.UNPACK_ALIGNMENT,q.unpackAlignment);let An=Ft.getParameter(V.UNPACK_ROW_LENGTH),We=Ft.getParameter(V.UNPACK_IMAGE_HEIGHT),_i=Ft.getParameter(V.UNPACK_SKIP_PIXELS),xn=Ft.getParameter(V.UNPACK_SKIP_ROWS),As=Ft.getParameter(V.UNPACK_SKIP_IMAGES);Ft.pixelStorei(V.UNPACK_ROW_LENGTH,Ke.width),Ft.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ke.height),Ft.pixelStorei(V.UNPACK_SKIP_PIXELS,re),Ft.pixelStorei(V.UNPACK_SKIP_ROWS,Me),Ft.pixelStorei(V.UNPACK_SKIP_IMAGES,Oe);let zn=A.isDataArrayTexture||A.isData3DTexture,Li=q.isDataArrayTexture||q.isData3DTexture;if(A.isDepthTexture){let He=he.get(A),hn=he.get(q),Wn=he.get(He.__renderTarget),je=he.get(hn.__renderTarget);Ft.bindFramebuffer(V.READ_FRAMEBUFFER,Wn.__webglFramebuffer),Ft.bindFramebuffer(V.DRAW_FRAMEBUFFER,je.__webglFramebuffer);for(let dn=0;dn<qt;dn++)zn&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,he.get(A).__webglTexture,nt,Oe+dn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,he.get(q).__webglTexture,Ht,en+dn)),V.blitFramebuffer(re,Me,re+ie,Me+Nt,jt,Ne,jt+ie,Ne+Nt,V.DEPTH_BUFFER_BIT,V.NEAREST);Ft.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(nt!==0||A.isRenderTargetTexture||he.has(A)){let He=he.get(A),hn=he.get(q);Ft.bindFramebuffer(V.READ_FRAMEBUFFER,W),Ft.bindFramebuffer(V.DRAW_FRAMEBUFFER,st);for(let Wn=0;Wn<qt;Wn++)zn?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,He.__webglTexture,nt,Oe+Wn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,He.__webglTexture,nt),Li?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,hn.__webglTexture,Ht,en+Wn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,hn.__webglTexture,Ht),nt!==0?V.blitFramebuffer(re,Me,re+ie,Me+Nt,jt,Ne,jt+ie,Ne+Nt,V.COLOR_BUFFER_BIT,V.NEAREST):Li?V.copyTexSubImage3D(te,Ht,jt,Ne,en+Wn,re,Me,ie,Nt):V.copyTexSubImage2D(te,Ht,jt,Ne,re,Me,ie,Nt);Ft.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ft.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Li?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(te,Ht,jt,Ne,en,ie,Nt,qt,Qe,ze,Ke.data):q.isCompressedArrayTexture?V.compressedTexSubImage3D(te,Ht,jt,Ne,en,ie,Nt,qt,Qe,Ke.data):V.texSubImage3D(te,Ht,jt,Ne,en,ie,Nt,qt,Qe,ze,Ke):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Ht,jt,Ne,ie,Nt,Qe,ze,Ke.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Ht,jt,Ne,Ke.width,Ke.height,Qe,Ke.data):V.texSubImage2D(V.TEXTURE_2D,Ht,jt,Ne,ie,Nt,Qe,ze,Ke);Ft.pixelStorei(V.UNPACK_ROW_LENGTH,An),Ft.pixelStorei(V.UNPACK_IMAGE_HEIGHT,We),Ft.pixelStorei(V.UNPACK_SKIP_PIXELS,_i),Ft.pixelStorei(V.UNPACK_SKIP_ROWS,xn),Ft.pixelStorei(V.UNPACK_SKIP_IMAGES,As),Ht===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&V.generateMipmap(te),Ft.unbindTexture()},this.initRenderTarget=function(A){he.get(A).__webglFramebuffer===void 0&&se.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?se.setTextureCube(A,0):A.isData3DTexture?se.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?se.setTexture2DArray(A,0):se.setTexture2D(A,0),Ft.unbindTexture()},this.resetState=function(){rt=0,$=0,pt=null,Ft.reset(),Dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Be._getDrawingBufferColorSpace(t),e.unpackColorSpace=Be._getUnpackColorSpace()}};var Re=window.__game;if(Re)try{Gf()}catch(i){console.error(i)}function Gf(){let i=document.createElement("canvas");if(!(i.getContext("webgl2")||i.getContext("webgl")))return;let{WORLD:t,ZONES:e,SPOTS:n,SLOTS:s,COUNTERS:r,STATIONS:a,PADS:o,PALMS:l,ITEMS:c,has:h,fmt:p,price:f}=Re,d=Re.theme||0,x=Re.ISLE||{},w=d===2,m=Object.keys(r).filter(u=>r[u].qx!=null),g=Object.keys(r).filter(u=>r[u].table),_=Z,P=Math.min(innerWidth,innerHeight)<600,M=new gc({antialias:!0,powerPreference:"high-performance"});M.setPixelRatio(Math.min(devicePixelRatio||1,P?1.5:2)),M.setSize(innerWidth,innerHeight),M.shadowMap.enabled=!0,M.shadowMap.type=bl,M.toneMapping=Oa,M.toneMappingExposure=.95,M.outputColorSpace=In,M.domElement.id="gl",document.body.prepend(M.domElement);let I=new ia;I.background=new gt(2786992),I.fog=new na(2786992,30,60);let D=new Ln(38,innerWidth/innerHeight,.5,140),y=new Pa(14677247,8357560,.95);I.add(y);let C=new Ua(16773336,2.3);d===1&&(I.background.set(8365722),I.fog.color.set(8365722),y.color.set(15660768),y.groundColor.set(7305810),C.color.set(16773320),C.intensity=2.1),w&&(I.background.set(793139),I.fog.color.set(793139),I.fog.near=22,I.fog.far=48,y.color.set(10335487),y.groundColor.set(2761792),y.intensity=.55,C.color.set(12111103),C.intensity=.85,M.toneMappingExposure=1.05),C.castShadow=!0;let Y=P?1536:2048;C.shadow.mapSize.set(Y,Y),Object.assign(C.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:60}),C.shadow.bias=-6e-4,C.shadow.normalBias=.03,C.shadow.radius=3,I.add(C,C.target);let z={},H=(u,R={})=>{let T=u+JSON.stringify(R);return z[T]||(z[T]=new Ze(Object.assign({color:u,roughness:.8},R)))};function O(u,R,T=0,E=0,b=0,v=!0,L=!0){let N=new sn(u,R);return N.position.set(T,E,b),N.castShadow=v,N.receiveShadow=L,N}function it(u,R,T,E){let b=document.createElement("canvas");b.width=u,b.height=R;let v=b.getContext("2d");T(v,u,R);let L=new fr(b);return L.colorSpace=In,L.anisotropy=4,E&&(L.wrapS=L.wrapT=bi,L.repeat.set(E[0],E[1])),L.userData={c:b,g:v,draw:T},L}let W='"Baloo 2", "Be Vietnam Pro", system-ui, sans-serif';function st(u,R,T,E,b,v){u.beginPath(),u.moveTo(R+v,T),u.arcTo(R+E,T,R+E,T+b,v),u.arcTo(R+E,T+b,R,T+b,v),u.arcTo(R,T+b,R,T,v),u.arcTo(R,T,R+E,T,v),u.closePath()}function rt(u){let R=[],T=[],E=[];for(let[v,L,N]of u){let U=v.index?v.toNonIndexed():v;U.computeVertexNormals&&!U.attributes.normal&&U.computeVertexNormals();let B=U.attributes.position,J=U.attributes.normal,tt=new gt;for(let et=0;et<B.count;et++)R.push(B.getX(et),B.getY(et),B.getZ(et)),T.push(J.getX(et),J.getY(et),J.getZ(et)),N?tt.set(N(B.getX(et),B.getY(et),B.getZ(et))):tt.set(L),E.push(tt.r,tt.g,tt.b)}let b=new Xe;return b.setAttribute("position",new ee(R,3)),b.setAttribute("normal",new ee(T,3)),b.setAttribute("color",new ee(E,3)),b}let $=(u,R)=>{let T=new ye;return R(T),u.applyMatrix4(T),u},pt=(u,R,T,E,b=0,v=0,L=0,N=14,U=10)=>{let B=new Ti(u,N,U);return B.scale(R,T,E),B.translate(b,v,L),B},ot=(u,R,T)=>new gt(u).lerp(new gt(R),Math.max(0,Math.min(1,T)));function St(u,R,T,E,b,v,L=!0){let N=[],U=[];for(let J=0;J<=T;J++){let tt=J/T,et=u+(R-u)*tt,_t=b(tt),lt=v(tt);for(let k=0;k<E;k++){let X=k/E*Math.PI*2,ct=Math.sin(X);N.push(et,lt*Math.sign(ct)*Math.pow(Math.abs(ct),.85),_t*Math.cos(X))}}for(let J=0;J<T;J++)for(let tt=0;tt<E;tt++){let et=J*E+tt,_t=J*E+(tt+1)%E,lt=et+E,k=_t+E;U.push(et,lt,_t,_t,lt,k)}if(L){let J=N.length/3;N.push(u-.002,0,0);for(let tt=0;tt<E;tt++)U.push(J,tt,(tt+1)%E)}let B=new Xe;return B.setAttribute("position",new ee(N,3)),B.setIndex(U),B.computeVertexNormals(),B}let Mt=(u,R)=>{let T=new ni;u.forEach(([b,v],L)=>L?T.lineTo(b,v):T.moveTo(b,v));let E=new Vi(T,{depth:R,bevelEnabled:!1});return E.translate(0,0,-R/2),E.rotateX(Math.PI/2),E},Qt=(u,R,T)=>{let E=Math.sin(u*127.1+R*311.7+T*74.7)*43758.5453;return E-Math.floor(E)};function le(u,R,T,E,b,v="ca"){let L=u/.46,N=u/2,U=.088*L,B=.036*L,J=v==="ngu",tt=pe=>pe<.62?U*(.15+.85*Math.pow(Math.sin(pe/.62*Math.PI/2),1.25)):U*Math.pow(Math.max(0,1-Math.pow((pe-.62)/.38,1.7)),.7),et=pe=>pe<.6?B*(.3+.7*Math.sin(pe/.6*Math.PI/2)):B*Math.pow(Math.max(0,1-Math.pow((pe-.6)/.4,2)),.6),_t=-N*.86,lt=N,k=St(_t,lt,20,12,tt,et),X=new gt(R),ct=new gt(T),vt=new gt(E),Vt=new gt(R).multiplyScalar(.55),Wt=new gt,Pt=(pe,Ve,fn)=>{let Sn=(pe-_t)/(lt-_t),ds=Math.max(1e-4,tt(Math.min(1,Math.max(0,Sn)))),pn=fn/ds;return Wt.copy(vt).lerp(ct,Math.min(1,Math.max(0,(pn+.35)/.55))),pn>.2&&Wt.lerp(X,Math.min(1,(pn-.2)/.45)),!J&&pn>.3&&Math.sin(pe/L*62+Math.sin(pn*5+pe/L*20)*2.2)>.45&&Wt.lerp(Vt,.75),J&&Math.abs(pn-.18)<.09&&Sn>.2&&Sn<.8&&Wt.lerp(new gt("#9fb3c8"),.6),Math.abs(pn-.12)<.05&&Sn>.12&&Sn<.78&&Wt.multiplyScalar(.8),Math.abs(Sn-.8+pn*pn*.03)<.014&&pn<.75&&Wt.multiplyScalar(.62),Sn>.965&&pn<.1&&Wt.lerp(Vt,.6),Sn>.78&&pn<-.2&&Wt.lerp(new gt("#ffffff"),.25),Wt},$t=new gt(b),ge=$t.clone().lerp(new gt(E),.55),ut=(pe,Ve,fn)=>Wt.copy($t).lerp(ge,Math.min(1,Math.max(0,(Math.abs(fn)-U*.8)/(U*.7)))),kt=.006*L,Q=(pe,Ve)=>[pe*L,Ve*L],Et=[[k,0,Pt]];Et.push([Mt(J?[Q(-.18,.009),Q(-.255,.115),Q(-.225,0),Q(-.255,-.115),Q(-.18,-.009)]:[Q(-.175,.012),Q(-.26,.1),Q(-.245,.04),Q(-.225,0),Q(-.245,-.04),Q(-.26,-.1),Q(-.175,-.012)],kt),0,(pe,Ve,fn)=>Wt.copy($t).lerp(ge,Math.min(1,Math.max(0,(-pe/L-.19)/.07)))]);let Kt=U/L;if(Et.push([Mt(J?[Q(.07,Kt*.92),Q(.035,Kt*1.5),Q(.005,Kt*1.32),Q(-.03,Kt*.86)]:[Q(.07,Kt*.93),Q(.055,Kt*1.55),Q(.035,Kt*1.35),Q(.02,Kt*1.6),Q(0,Kt*1.32),Q(-.015,Kt*1.45),Q(-.04,Kt*.8)],kt),0,ut]),Et.push([Mt([Q(-.07,Kt*.62),Q(-.095,Kt*1.15),Q(-.12,Kt*.45)],kt),0,ut]),Et.push([Mt([Q(-.06,-Kt*.62),Q(-.09,-Kt*1.12),Q(-.12,-Kt*.42)],kt),0,ut]),Et.push([Mt([Q(.07,-Kt*.85),Q(.035,-Kt*1.3),Q(.02,-Kt*.75)],kt),0,ut]),J)for(let pe=0;pe<5;pe++){let Ve=-.11-pe*.014,fn=tt(Math.max(0,(Ve*L-_t)/(lt-_t)))/L;Et.push([Mt([Q(Ve+.006,fn*.9),Q(Ve-.004,fn+.022),Q(Ve-.008,fn*.9)],kt),"#f2c84a"]),Et.push([Mt([Q(Ve+.006,-fn*.9),Q(Ve-.004,-fn-.022),Q(Ve-.008,-fn*.9)],kt),"#f2c84a"])}for(let pe of[1,-1]){let Ve=Mt([Q(.125,-.004),Q(.065,.016),Q(.055,.004),Q(.08,-.01)],kt);Ve.rotateZ(pe*.08),Ve.translate(0,pe*B*.8,-U*.15),Et.push([Ve,0,(fn,Sn,ds)=>Wt.copy($t).lerp(ge,Math.min(1,Math.max(0,(.125*L-fn)/(.07*L))))])}let _e=_t+(lt-_t)*.87,Pe=tt(.87)*.28,nn=et(.87);for(let pe of[1,-1])Et.push([pt(.021*L,1,.45,1,_e,pe*nn*.82,Pe,9,5),J?"#d9e2ea":"#f1d27a"]),Et.push([pt(.0135*L,1,.45,1,_e+.001,pe*(nn*.82+.006*L),Pe,8,5),"#0c0c10"]),Et.push([pt(.004*L,1,.5,1,_e+.004*L,pe*(nn*.82+.011*L),Pe+.004*L,5,3),"#ffffff"]);return rt(Et)}function ft(u,R,T=!0){let E=new gt(u),b=new gt(R),v=new gt,L=_t=>.072*Math.pow(Math.min(1,_t/.9),.62)*(_t>.9?1-(_t-.9)*.6:1),B=St(-.31,.04,24,12,_t=>L(_t),_t=>L(_t)*.6,!1),J=(_t,lt,k,X)=>T&&(Math.sin(_t*95+1.7*Math.sin(k*61))+Math.sin(k*83+1.3*Math.sin(_t*57))+Math.sin((_t+k)*47+lt*30))/3>.55-X,tt=(_t,lt,k,X)=>{v.copy(X);let ct=lt>-.005;return J(_t,lt,k,ct?.55:.12)?v.lerp(b,ct?.6:.3):ct&&v.lerp(b,.12),v},et=[[B,0,(_t,lt,k)=>tt(_t,lt,k,E)]];et.push([Mt([[-.318,0],[-.235,.1],[-.17,.035],[-.14,0],[-.17,-.035],[-.235,-.1]],.008),0,(_t,lt,k)=>(v.copy(E).lerp(new gt("#ffffff"),Math.abs(k)/.115*.35),J(_t,lt+.01,k,.3)&&v.lerp(b,.6),v)]),et.push([pt(.05,1.05,.62,.95,.085,0,0,12,8),0,(_t,lt,k)=>tt(_t,lt,k,E)]),et.push([$(new rn(.066,.01,5,14),_t=>_t.makeRotationY(Math.PI/2)).scale(1,.6,1).translate(.045,0,0),E.clone().multiplyScalar(.9)]);for(let _t of[1,-1])et.push([pt(.027,.9,.85,.6,.09,.008,_t*.042,9,6),"#2a2f3a"]),et.push([pt(.016,.9,.85,.6,.094,.012,_t*.054,7,5),"#05070c"]),et.push([pt(.005,1,1,.6,.1,.02,_t*.059,5,3),"#ffffff"]);for(let _t=0;_t<10;_t++){let lt=_t>=8,k=lt?.27:.14+_t%4*.012,X=lt?_t===8?-.12:.12:(_t/7-.5)*.62,ct=lt?0:(_t%2-.5)*.018,vt=(lt?.05:.03)*(_t%2?1:-1),Vt=new ve(lt?.004:.003,lt?.01:.016,k,5,lt?7:5),Wt=Vt.attributes.position;for(let Pt=0;Pt<Wt.count;Pt++){let $t=(Wt.getY(Pt)+k/2)/k,ge=Wt.getX(Pt),ut=Wt.getZ(Pt),kt=$t*k,Q=vt*$t*$t,Et=Math.cos(X),Kt=Math.sin(X),_e=kt+ge*0,Pe=Q+ut;Wt.setXYZ(Pt,.125+_e*Et-Pe*Kt,ct+ge*.8-$t*$t*.01,_e*Kt+Pe*Et)}if(Vt.computeVertexNormals(),et.push([Vt,0,(Pt,$t,ge)=>tt(Pt,$t,ge,E)]),lt){let Pt=Math.cos(X),$t=Math.sin(X),ge=k,ut=vt;et.push([pt(.016,1.8,.5,1,.125+ge*Pt-ut*$t,-.01,ge*$t+ut*Pt,8,5),0,(kt,Q,Et)=>tt(kt,Q,Et,E)])}}return rt(et)}function Gt(u,R,T){let E=R?ft("#e08a48","#9c4a1e"):T?le(...T):le(.46,"#7a3a14","#c87a3a","#e3a45c","#6b3412"),b=E.attributes.color,v=E.attributes.position;for(let N=0;N<v.count;N++){let U=v.getX(N),B=v.getZ(N);Math.abs(((U*9+B*4)%1+1)%1-.5)<.12&&v.getY(N)>0&&b.setXYZ(N,.2,.08,.03)}let L=new ve(.012,.012,.8,5);return L.rotateZ(Math.PI/2),ne(E,L)}function ne(u,R){let T=rt([[R,"#e8cf9a"]]),E=new Xe;for(let b of["position","normal","color"]){let v=u.attributes[b].array,L=T.attributes[b].array,N=new Float32Array(v.length+L.length);N.set(v),N.set(L,v.length),E.setAttribute(b,new kn(N,3))}return E}function ue(){let u=new ve(.1,.1,.13,16);return u.rotateZ(Math.PI/2),rt([[u,0,(R,T,E)=>Math.abs(R)>.05?"#c9d1d8":Math.abs(R)<.025&&T>.05?"#ffffff":"#d23c3c"]])}function Xt(u,R,T,E={}){let b=u/.3,v=[],L=new gt(R),N=new gt(T),U=new gt,B=8,J=.036*b,tt=X=>{let ct=(E.straight?.35:1.25)*(1-X);return[.13*b-X*.27*b,0,-Math.sin(ct)*.05*b*(1-X*.4)+X*.01*b]};for(let X=0;X<B;X++){let ct=X/(B-1),[vt,,Vt]=tt(ct),Wt=J*(X<3?1-X*.04:1-(X-2)*.1),Pt=pt(Wt,1.15,.85,1,vt,0,Vt,9,6);v.push([Pt,0,($t,ge,ut)=>(U.copy(L).lerp(N,Math.min(1,Math.max(0,(ut-Vt)/Wt*.6+.45))),Math.abs(($t-vt)/Wt)>.82&&U.multiplyScalar(.8),U)])}let[et,,_t]=tt(1);for(let X of[-.55,0,.55]){let ct=Mt([[0,0],[-.05*b,.028*b],[-.06*b,0],[-.05*b,-.028*b]],.006*b);ct.rotateY(X*.4),ct.rotateX(Math.PI/2),ct.rotateZ(0),ct.translate(et,0,_t),v.push([ct,0,()=>U.copy(N).lerp(L,.3)])}let[lt,,k]=tt(0);v.push([$(new mi(.012*b,.07*b,5),X=>X.makeRotationZ(-Math.PI/2)).translate(lt+.05*b,0,k+.012*b),N]);for(let X of[1,-1])v.push([pt(.009*b,1,1,1,lt+.025*b,X*.022*b,k+.012*b,6,4),"#111111"]);for(let X of[1,-1]){let ct=new ve(.0022*b,.003*b,.32*b,4,6),vt=ct.attributes.position;for(let Vt=0;Vt<vt.count;Vt++){let Wt=(vt.getY(Vt)+.16*b)/(.32*b);vt.setXYZ(Vt,lt+.03*b+Wt*.2*b+vt.getX(Vt),X*(.02*b+Wt*.09*b)+vt.getZ(Vt),k+.02*b-Wt*Wt*.04*b)}ct.computeVertexNormals(),v.push([ct,N])}for(let X=0;X<3;X++){let[ct,,vt]=tt(.14+X*.14);for(let Vt of[1,-1])v.push([$(new ve(.003*b,.003*b,.04*b,4),Wt=>Wt.makeRotationX(Vt*.6)).translate(ct,Vt*.022*b,vt-.028*b),L.clone().lerp(new gt("#ffffff"),.2)])}if(E.claws)for(let X of[1,-1])v.push([$(new ve(.009*b,.012*b,.12*b,6),ct=>ct.makeRotationZ(-Math.PI/2+.2).premultiply(new ye().makeRotationY(X*.45))).translate(lt+.07*b,X*.06*b,k),L]),v.push([pt(.03*b,1.8,.7,.9,lt+.16*b,X*.1*b,k,10,6),0,ct=>U.copy(L).lerp(N,Math.min(1,Math.max(0,(ct-lt-.14*b)/(.05*b))))]);return rt(v)}function ce(u,R){let T=new gt(u),E=new gt(R),b=new gt,v=[];v.push([pt(.1,1.15,.42,.85,0,0,0,14,8),0,(L,N,U)=>(b.copy(E).lerp(T,Math.min(1,Math.max(0,N/.04+.4))),N>.02&&Math.sin(L*60)*Math.sin(U*50)>.6&&b.multiplyScalar(.85),b)]);for(let L of[1,-1]){for(let N=0;N<4;N++){let U=-.05+N*.03,B=(N-1.5)*.28,J=new ve(.008,.011,.13,4,3),tt=J.attributes.position;for(let et=0;et<tt.count;et++){let _t=(tt.getY(et)+.065)/.13,lt=-Math.sin(B)*_t*.13,k=L*(.07+Math.cos(B)*_t*.11);tt.setXYZ(et,U+lt+tt.getX(et),.01+Math.sin(_t*Math.PI)*.03-_t*.02,k+tt.getZ(et))}J.computeVertexNormals(),v.push([J,E])}v.push([$(new ve(.012,.016,.09,6),N=>N.makeRotationZ(-Math.PI/2).premultiply(new ye().makeRotationY(L*.7))).translate(.1,.01,L*.06),E]),v.push([pt(.034,1.5,.7,.9,.155,.012,L*.1,10,7),0,N=>b.copy(E).lerp(new gt("#2a1a10"),N>.18?.7:0)]),v.push([pt(.009,1,1,1,.085,.04,L*.025,6,4),"#111111"])}return rt(v)}function $e(u,R,T){let E=[],b=new gt(u),v=new gt(R),L=new gt,N=pt(.09,1.25,.38,.95,0,0,0,18,10);E.push([N,0,(U,B,J)=>{let tt=Math.hypot(U/1.25,J)/.09,et=Math.atan2(J,U);return L.copy(v),Math.sin(tt*22+et*2)>.5&&L.multiplyScalar(.82),B<.006&&L.copy(b).lerp(new gt("#d8e8f0"),.5+.5*Math.sin(et*3+tt*9)),L}]);for(let U=0;U<6;U++)E.push([pt(.009,1,.6,1,-.06+U*.022,.028-Math.abs(U-2.5)*.002,.06-U*.004,6,4),"#3a2e28"]);if(E.push([pt(.07,1.25,.32,.9,0,.012,0,14,8),T?"#b8742e":"#e8dccb"]),T)for(let U=0;U<7;U++)E.push([pt(.008,1.5,.6,1,Math.cos(U*2.4)*.05,.04,Math.sin(U*2.4)*.04,5,3),U%2?"#4caf50":"#f2c14e"]);return rt(E)}function me(){let u=[];u.push([we([[.001,0],[.1,.004],[.13,.03],[.14,.08],[.135,.1],[.12,.1],[.12,.08]],18),"#5a3626"]),u.push([$(new ve(.124,.124,.01,18),R=>R.makeTranslation(0,.085,0)),"#c2412d"]);for(let R=0;R<6;R++)u.push([pt(.024,1.4,.5,1,Math.cos(R*1.05)*.07,.095,Math.sin(R*1.05)*.07,6,4),R%3?"#f4e2d6":"#e05a4a"]);for(let R=0;R<5;R++)u.push([pt(.018,1.6,.3,.8,Math.cos(R*1.3+.5)*.04,.094,Math.sin(R*1.3+.5)*.045,6,3),"#3e9a49"]);for(let R of[-1,1])u.push([$(new rn(.025,.008,4,8,Math.PI),T=>T.makeRotationY(Math.PI/2)).translate(R*.14,.08,0),"#5a3626"]);return rt(u)}function Ce(){return rt([[new Te(.3,.16,.2),0,(u,R,T)=>R>.075?"#e8f6ff":Math.abs(u)<.05?"#2b7fbf":Math.sin(u*60)*Math.sin(R*80)>.5?"#bfe2f7":"#9fcfee"]])}let we=(u,R=24)=>new Ea(u.map(([T,E])=>new Tt(T,E)),R),bt={tom:()=>Xt(.28,"#cdb6a6","#8a9a98"),tomhap:()=>Xt(.28,"#ff8a5a","#e0482a"),tomhum:()=>Xt(.42,"#3b4f78","#1e2c48",{straight:!0,claws:!0}),tomdong:Ce,cua:()=>ce("#6b7a52","#3e4a30"),cuahap:()=>ce("#ff7a3c","#d9441e"),camu:()=>le(.5,"#5a3e2a","#9a7656","#e6d6bc","#6b4a32"),cahong:()=>le(.52,"#a8203a","#e0485a","#f8d4d4","#c83a4a"),camunuong:()=>Gt(0,!1,[.5,"#6a3010","#b8682e","#d9984e","#5a2a0e"]),baongu:()=>$e("#c9d8e0","#7a6a58"),baongunuong:()=>$e("#c9d8e0","#7a5a40",!0),lauca:me},Bt={tom:.06,tomhap:.06,tomhum:.08,tomdong:.16,cua:.07,cuahap:.07,camu:.08,cahong:.08,camunuong:.08,baongu:.06,baongunuong:.07,lauca:.12},Ut=new Set(["ca","ngu","camu","cahong"]),Yt={};{let u={ca:()=>le(.46,"#2a5f7a","#8fbccb","#eef4f5","#6f97a4"),ngu:()=>le(.6,"#14244a","#4f6f96","#e4eaf0","#3a4f6e","ngu"),muc:()=>ft("#f3dcd6","#b8574e"),canuong:()=>Gt(0,!1),mucnuong:()=>Gt(0,!0),hop:ue};for(let R in u)c[R]&&(Yt[R]=u[R]())}let zt={ca:.075,ngu:.095,muc:.08,canuong:.08,mucnuong:.08,hop:.2};for(let u of Object.keys(Yt))c[u]||delete Yt[u];for(let u in c)Yt[u]||(Yt[u]=bt[u]?bt[u]():new Te(.2,.08,.14),zt[u]=Bt[u]||.08);let be=new Ze({vertexColors:!0,roughness:.45,metalness:.05}),oe=new Ze({vertexColors:!0,roughness:.3,metalness:.5}),Ie=(u,R,T)=>(u.onBeforeCompile=E=>{E.vertexShader=`varying vec3 vLp;
`+E.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vLp = position;`),E.fragmentShader=`varying vec3 vLp;
`+E.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+(R?` float sc = sin(vLp.x*190.0 + sin(vLp.z*190.0)*1.3) * sin(vLp.z*190.0 + vLp.x*50.0);
 diffuseColor.rgb *= 0.9 + 0.1*smoothstep(-0.3, 0.9, sc);
`:"")).replace("#include <opaque_fragment>",`float rimF = pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), 2.5);
 outgoingLight += vec3(`+T+`) * rimF;
#include <opaque_fragment>`)},u),Fe=Ie(new Ze({vertexColors:!0,roughness:.26,metalness:.12}),!0,"0.35, 0.45, 0.5"),ke=Ie(new Ze({vertexColors:!0,roughness:.3,metalness:0}),!1,"0.3, 0.22, 0.25"),V={};for(let u in Yt){let R=new pi(Yt[u],u==="hop"?oe:Ut.has(u)?Fe:u==="muc"||u==="tom"||u==="tomhum"?ke:be,1e3);R.castShadow=!0,R.receiveShadow=!0,R.frustumCulled=!1,R.count=0,I.add(R),V[u]=R}let cn=rt([[new Te(.32,.035,.17),0,(u,R,T)=>Math.abs(u)<.06&&R>0?"#bff0c8":R>0?"#3fb36e":"#2b8a52"]]);V.bill=new pi(cn,new Ze({vertexColors:!0,roughness:.6}),1200),V.bill.castShadow=!0,V.bill.receiveShadow=!0,V.bill.frustumCulled=!1,I.add(V.bill);let Le=new Ta(.07);V.spark=new pi(Le,new Dn({color:16777215}),400),V.spark.frustumCulled=!1,I.add(V.spark);let Ge=new ye,Ft=new Tn,an=new wn,he=new _(1,1,1),se=new _,F=new gt,S={};function K(u,R,T,E,b=0,v=0,L=0,N=1){let U=V[u];if(!U)return;let B=S[u]=S[u]||0;B>=U.instanceMatrix.count||(S[u]++,an.set(v,b,L),Ft.setFromEuler(an),he.set(N,N,N),se.set(R,T,E),Ge.compose(se,Ft,he),U.setMatrixAt(B,Ge))}V.puff=new pi(new ys(.08,1),new Ra({color:16777215,transparent:!0,opacity:.8,depthWrite:!1}),500),V.puff.frustumCulled=!1,V.puff.setColorAt(0,new gt),I.add(V.puff);function wt(u,R,T,E,b){K("puff",u,R,T,0,0,0,E),V.puff.setColorAt(S.puff-1,F.set(b))}function yt(u,R,T,E,b){K("spark",u,R,T,.5,.3,0,E),V.spark.setColorAt(S.spark-1,F.set(b))}let Ct=it(512,512,(u,R,T)=>{u.fillStyle="#7fbf58",u.fillRect(0,0,R,T);for(let b=0;b<40;b++){let v=Math.random()*R,L=Math.random()*T,N=30+Math.random()*70,U=u.createRadialGradient(v,L,0,v,L,N),B=Math.random()<.5?"96,160,64":"160,210,110";U.addColorStop(0,`rgba(${B},0.4)`),U.addColorStop(1,`rgba(${B},0)`);for(let J of[-R,0,R])for(let tt of[-T,0,T])u.fillStyle=U,u.fillRect(v-N+J,L-N+tt,N*2,N*2)}let E=["#6aa846","#8fcf62","#a7dc7c","#5d9a3e","#9bd36e","#78b850"];u.lineCap="round";for(let b=0;b<14e3;b++){let v=Math.random()*R,L=Math.random()*T,N=3+Math.random()*6,U=-Math.PI/2+(Math.random()-.5)*.9;u.strokeStyle=E[Math.floor(Math.random()*E.length)],u.lineWidth=1+Math.random(),u.beginPath(),u.moveTo(v,L),u.lineTo(v+Math.cos(U)*N,L+Math.sin(U)*N),u.stroke()}for(let b=0;b<60;b++)u.fillStyle=Math.random()<.6?"#fffbe8":"#ffe36b",u.beginPath(),u.arc(Math.random()*R,Math.random()*T,1.6,0,7),u.fill()});Ct.wrapS=Ct.wrapT=bi;let It=512,dt=new Float32Array(It*It),mt=it(It,It,(u,R,T)=>{let E=(()=>{let B=98765;return()=>(B=B*16807%2147483647,B/2147483647)})();u.fillStyle="#e8c98e",u.fillRect(0,0,R,T);for(let B=0;B<70;B++){let J=E()*R,tt=E()*T,et=30+E()*90,_t=u.createRadialGradient(J,tt,0,J,tt,et),lt=E()<.5?"214,180,120":"246,222,170";_t.addColorStop(0,`rgba(${lt},0.35)`),_t.addColorStop(1,`rgba(${lt},0)`);for(let k of[-R,0,R])for(let X of[-T,0,T])u.save(),u.translate(k,X),u.fillStyle=_t,u.fillRect(J-et,tt-et,et*2,et*2),u.restore()}for(let B=0;B<T;B++)for(let J=0;J<R;J++){let tt=J/R*Math.PI*2,et=B/T*Math.PI*2;dt[B*R+J]=.5+.22*Math.sin(et*14+Math.sin(tt*3)*1.6+Math.sin(tt*2+et)*.8)+.08*Math.sin(tt*9+et*5)}let b=u.getImageData(0,0,R,T),v=b.data;for(let B=0;B<R*T;B++){let J=(dt[B]-.5)*26;v[B*4]+=J,v[B*4+1]+=J*.9,v[B*4+2]+=J*.7}u.putImageData(b,0,0);let L=["#d9b475","#f6dfab","#c49a5c","#fff2d2","#b98d55","#e2c48a"];for(let B=0;B<9e3;B++)u.fillStyle=L[Math.floor(E()*L.length)],u.globalAlpha=.35+E()*.5,u.fillRect(E()*R,E()*T,1+E()*1.6,1+E()*1.6);u.globalAlpha=1;let N=(B,J,tt,et)=>{for(let _t=-tt;_t<=tt;_t++)for(let lt=-tt;lt<=tt;lt++){let k=1-(lt*lt+_t*_t)/(tt*tt);if(k<=0)continue;let X=((Math.round(B)+lt)%R+R)%R,ct=((Math.round(J)+_t)%T+T)%T;dt[ct*R+X]=Math.max(dt[ct*R+X],.6+et*Math.sqrt(k))}},U=["#9c8f80","#b5a895","#7d7265","#c9bba4","#8a8178"];for(let B=0;B<34;B++){let J=E()*R,tt=E()*T,et=2+E()*4,_t=E()*3;u.save(),u.translate(J,tt),u.rotate(_t),u.fillStyle="rgba(90,60,30,0.28)",u.beginPath(),u.ellipse(1.5,1.8,et*1.25,et*.95,0,0,7),u.fill(),u.fillStyle=U[Math.floor(E()*U.length)],u.beginPath(),u.ellipse(0,0,et*1.25,et*.9,0,0,7),u.fill(),u.fillStyle="rgba(255,255,255,0.35)",u.beginPath(),u.ellipse(-et*.35,-et*.3,et*.45,et*.3,0,0,7),u.fill(),u.restore(),N(J,tt,Math.ceil(et*1.2),.4)}for(let B=0;B<30;B++){let J=E()*R,tt=E()*T,et=2+E()*3;u.fillStyle=E()<.5?"#fff6ea":"#f4d6c6",u.beginPath(),u.moveTo(J,tt),u.arc(J,tt,et*1.4,E()*3,E()*3+1.6),u.closePath(),u.fill(),N(J,tt,Math.ceil(et),.2)}});mt.wrapS=mt.wrapT=bi;let Ot=(()=>{let u=It,R=document.createElement("canvas");R.width=R.height=u;let T=R.getContext("2d"),E=T.createImageData(u,u);for(let v=0;v<u*u;v++){let L=Math.max(0,Math.min(255,dt[v]*255));E.data[v*4]=E.data[v*4+1]=E.data[v*4+2]=L,E.data[v*4+3]=255}T.putImageData(E,0,0);let b=new fr(R);return b.wrapS=b.wrapT=bi,b.anisotropy=4,b})(),G={uWet:{value:t.shore}};function xt(u,R,T,E,b=1.2){let v=new Ze({map:u,bumpMap:R||null,bumpScale:b,roughness:1});return v.onBeforeCompile=L=>{L.uniforms.uWet=G.uWet,L.vertexShader=`varying vec3 vGW;
`+L.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
        vec3 gw = (modelMatrix * vec4(position, 1.0)).xyz; vGW = gw;
        #ifdef USE_MAP
        vMapUv = gw.xz * ${T.toFixed(4)};
        #endif
        #ifdef USE_BUMPMAP
        vBumpMapUv = gw.xz * ${T.toFixed(4)};
        #endif`),L.fragmentShader=`varying vec3 vGW;
uniform float uWet;
float gN(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); float a=fract(sin(dot(i,vec2(127.1,311.7)))*43758.5), b=fract(sin(dot(i+vec2(1,0),vec2(127.1,311.7)))*43758.5), c=fract(sin(dot(i+vec2(0,1),vec2(127.1,311.7)))*43758.5), d=fract(sin(dot(i+vec2(1,1),vec2(127.1,311.7)))*43758.5); return mix(mix(a,b,f.x),mix(c,d,f.x),f.y); }
`+L.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        float gv = gN(vGW.xz * 0.35) * 0.6 + gN(vGW.xz * 1.1) * 0.4;
        diffuseColor.rgb *= 0.9 + 0.17 * gv;
        ${E?"float wetK = smoothstep(uWet + 1.4, uWet - 0.05, vGW.z + (gN(vGW.xz * 2.0) - 0.5) * 0.4); diffuseColor.rgb *= mix(1.0, 0.7, wetK);":""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        ${E?"roughnessFactor = mix(roughnessFactor, 0.35, wetK);":""}`)},v}let ht=xt(mt,Ot,.25,!0,1.4),Lt=O(new gn(90,70),xt(Ct,null,.33,!1),t.w/2,-.02,20,!1,!0);d===1&&Lt.material.color.set(11055738),Lt.rotation.x=-Math.PI/2,I.add(Lt);let Rt=O(new gn(90,.9),ht,t.w/2,-.005,t.shore+.15,!1,!0);Rt.rotation.x=-Math.PI/2,I.add(Rt);let Dt=O(new gn(90,3),xt(mt,Ot,.25,!1,.6),t.w/2,-.09,t.shore-1.2,!1,!0);Dt.rotation.x=-Math.PI/2+.05,I.add(Dt);let ae={uT:{value:0},uShore:{value:t.shore-.25},uSun:{value:new _(-.4,.8,.45).normalize()},uCam:{value:new _},uTint:{value:new _(...d===1?[.2,.33,.24]:[.02,.06,.14])},uMix:{value:d===1?.42:w?.62:0}},Ee=new sn(new gn(90,40,1,1),new ii({uniforms:ae,transparent:!0,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`
      uniform float uT; uniform float uShore; uniform vec3 uSun; uniform vec3 uCam; uniform vec3 uTint; uniform float uMix; varying vec3 vW;
      float h(vec2 p){ return sin(p.x*1.3+uT*1.1)*0.5 + sin(p.y*1.9-uT*1.4+p.x*0.4)*0.35 + sin((p.x+p.y)*3.1+uT*2.2)*0.15 + sin((p.x*2.7-p.y*1.7)-uT*1.7)*0.12; }
      float n2(vec2 p){ return fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453); }
      void main(){
        vec2 p = vW.xz;
        float d = uShore - p.y;               // kho\u1EA3ng c\xE1ch ra bi\u1EC3n
        float e = 0.06;
        vec3 n = normalize(vec3(-(h(p+vec2(e,0.))-h(p-vec2(e,0.)))*1.4, 1.0, -(h(p+vec2(0.,e))-h(p-vec2(0.,e)))*1.4));
        vec3 deep = vec3(0.01,0.20,0.42), mid = vec3(0.02,0.45,0.66), shallow = vec3(0.20,0.78,0.80);
        vec3 col = mix(shallow, mid, smoothstep(0.0, 2.5, d));
        col = mix(col, deep, smoothstep(2.5, 14.0, d));
        vec3 v = normalize(uCam - vW);
        float fres = pow(1.0 - max(dot(n, v), 0.0), 3.0);
        col = mix(col, vec3(0.6,0.85,1.0), fres*0.35);
        vec3 hv = normalize(uSun + v);
        float spec = pow(max(dot(n, hv), 0.0), 120.0);
        col += vec3(1.0,0.97,0.9) * spec * 0.9;
        col *= 0.92 + 0.08*dot(n, uSun);
        // b\u1ECDt s\xF3ng \u1EDF b\u1EDD
        float wave = sin(p.x*0.9 + uT*1.2)*0.12 + sin(p.x*2.3 - uT*0.7)*0.06;
        float foamLine = smoothstep(0.42, 0.0, abs(d - 0.25 - wave - (sin(uT*0.9)*0.5+0.5)*0.35));
        float foamEdge = smoothstep(0.35, 0.0, d - wave*0.5);
        float speck = 0.0;
        col = mix(col, vec3(1.0), clamp(foamLine*0.85 + foamEdge + speck*0.5, 0.0, 1.0));
        // v\xE2n s\xE1ng d\u01B0\u1EDBi \u0111\xE1y n\u01B0\u1EDBc n\xF4ng
        float sh = 1.0 - smoothstep(0.2, 4.0, d);
        vec2 q = p*1.7;
        float c1 = sin(q.x*2.1+uT*1.3+sin(q.y*1.7+uT*0.8)*1.6)*sin(q.y*2.4-uT*1.1+sin(q.x*1.3-uT*0.6)*1.6);
        col += vec3(0.75,1.0,0.95)*pow(abs(c1),4.0)*0.2*sh*(1.0-foamEdge);
        // g\u1EE3n s\xE1ng l\u1EA5p l\xE1nh xa b\u1EDD, m\u1EC1m theo s\xF3ng
        float glint = pow(max(dot(reflect(-uSun, n), v), 0.0), 36.0);
        col += vec3(1.0,0.95,0.82)*glint*0.3*smoothstep(1.5,7.0,d);
        // v\u1EC7t b\u1ECDt m\u1EDD tr\xF4i ngo\xE0i xa
        float fp = sin(p.x*0.7+uT*0.3+sin(p.y*0.9)*2.0)*sin(p.y*1.1-uT*0.25);
        col = mix(col, vec3(0.85,0.95,1.0), smoothstep(0.82,0.98,fp)*0.18*smoothstep(2.0,5.0,d));

        col = mix(col, uTint + col * 0.25, uMix);
        float a = smoothstep(-0.05, 0.12, d);
        gl_FragColor = vec4(col, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));Ee.rotation.x=-Math.PI/2,Ee.position.set(t.w/2,.02,t.shore-20.3),I.add(Ee);let At=15843965,de=(u,R)=>new pr(u,R,4,10),Ae=new Ze({vertexColors:!0,roughness:.75}),Zt=u=>"#"+new gt(u).getHexString();function qe(u){let R=new mi(.3,.19,20,3),T=new gt(u);return[R,0,(E,b,v)=>{let L=Math.atan2(v,E),N=Math.floor((b+.1)*30)%2,U=Math.abs(Math.sin(L*10))>.9;return T.clone().multiplyScalar(U?.82:N?.95:1.05)}]}let un=new Ze({vertexColors:!0,roughness:.62});un.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`float rimF = pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), 3.0);
 outgoingLight += vec3(1.0, 0.93, 0.8) * rimF * 0.32;
#include <opaque_fragment>`)};let Vn=["hip","spine","head","face","shL","elL","shR","elR","thL","knL","thR","knR"],$a={hip:null,spine:"hip",head:"spine",face:"head",shL:"spine",elL:"shL",shR:"spine",elR:"shR",thL:"hip",knL:"thL",thR:"hip",knR:"thR"},cs={hip:[0,.4,0],spine:[0,.46,0],head:[0,.78,0],face:[0,.945,.16],shL:[-.2,.68,0],elL:[-.2,.545,0],shR:[.2,.68,0],elR:[.2,.545,0],thL:[-.08,.38,0],knL:[-.08,.225,0],thR:[.08,.38,0],knR:[.08,.225,0]};function yc(u,R,T){let E=[],b=(ut,kt,Q)=>E.push([ut,kt,Q]),v=(ut,kt,Q)=>E.push([ut,kt,Q,null,!0]),L=!!T.fisher,N=new gt(u),U=new gt(R),B=new gt(L?13011544:At),J=new gt(T.hair||3811100),tt=N.clone().multiplyScalar(.78),et=U.clone().lerp(new gt(16777215),.25),_t=B.clone().multiplyScalar(.9),lt=(ut,kt,Q,Et=14)=>new ve(ut,kt,Q,Et),k=(ut,kt,Q,Et,Kt)=>{let _e=new pr(ut,kt,3,10);return _e.translate(Q,Et,Kt),_e},X=(ut,kt,Q,Et,Kt,_e,Pe,nn=10,pe=7)=>pt(ut,kt,Q,Et,Kt,_e,Pe,nn,pe);if(v(X(.148,1,.62,.86,0,.405,0,14,8),U,"hip"),T.hero){let ut=new gt;E.push([we([[.001,.37],[.15,.375],[.168,.42],[.163,.52],[.155,.6],[.14,.67],[.1,.73],[.05,.755],[.001,.76]],28),null,"spine",(kt,Q,Et)=>{let Kt=Math.atan2(kt,Et);return ut.copy(N).multiplyScalar(.8+.22*Math.min(1,Math.max(0,(Q-.38)/.3))),Q<.5&&Math.sin(Kt*7+Q*20)>.75&&ut.multiplyScalar(.9),Math.abs(Kt)>2.2&&ut.multiplyScalar(.93),ut},!0]),b(new Te(.008,.33,.006).translate(0,.565,.163),tt.clone().multiplyScalar(.85),"spine");for(let kt of[-1,1])b(new Te(.068,.06,.012).translate(kt*.078,.452,.162),tt,"spine"),b(new Te(.072,.012,.016).translate(kt*.078,.483,.163),tt.clone().multiplyScalar(.85),"spine");b(lt(.064,.07,.035,14).translate(0,.76,.005),tt,"spine")}else v(we([[.001,.37],[.15,.375],[.168,.42],[.163,.52],[.155,.6],[.14,.67],[.1,.73],[.05,.755],[.001,.76]],16),N,"spine");b($(new rn(.06,.018,6,16),ut=>ut.makeRotationX(Math.PI/2)).translate(0,.748,.005),tt,"spine");for(let ut of[.66,.57,.48])b(X(.013,1,1,.6,0,ut,ut>.6?.148:.162,8,6),tt,"spine");if(b($(new rn(.165,.012,4,18),ut=>ut.makeRotationX(Math.PI/2)).translate(0,.385,0),tt,"spine"),L){let ut=new gt("#1d2a3a"),kt=new gt("#ece6d8"),Q=(Pe,nn,pe)=>(Math.floor((Math.atan2(pe,Pe)+4)*6)+Math.floor(nn*70))%2?ut:kt;E.push([$(new rn(.068,.026,8,32),Pe=>Pe.makeRotationX(Math.PI/2)).translate(0,.752,.008),null,"spine",Q,!1,!0]),E.push([$(new Te(.06,.15,.016,5,12,1),Pe=>Pe.compose(new _(-.045,.675,.158),new Tn().setFromEuler(new wn(-.18,0,.12)),new _(1,1,1))),null,"spine",(Pe,nn)=>(Math.floor(Pe*80+10)+Math.floor(nn*80))%2?ut:kt,!1,!0]),b($(new rn(.163,.011,4,20),Pe=>Pe.makeRotationX(Math.PI/2)).translate(0,.41,0),new gt("#9a7a48"),"spine");let Et=new gt("#e2c27a"),Kt=new gt("#9c7434"),_e=we([[.001,0],[.055,.004],[.075,.04],[.07,.095],[.05,.125],[.062,.15],[.058,.158]],16);_e.translate(-.225,.2,.03),E.push([_e,null,"hip",(Pe,nn,pe)=>(Math.floor(nn*70)+Math.floor((Math.atan2(pe-.03,Pe+.225)+4)*5))%2?Et:Kt,!1,!0]),b(lt(.006,.006,.12,4).rotateZ(-.6).translate(-.19,.41,.03),new gt("#6b4a2a"),"hip")}if(T.apron){let ut=new ve(.172,.178,.25,18,1,!0,-.9,1.8);ut.translate(0,.5,0),b(ut,new gt(T.apron),"spine"),b(lt(.006,.006,.2,5).rotateZ(.5).translate(-.05,.69,.11),new gt(T.apron),"spine"),b(lt(.006,.006,.2,5).rotateZ(-.5).translate(.05,.69,.11),new gt(T.apron),"spine")}b(lt(.045,.05,.08,10).translate(0,.78,0),_t,"head"),v(X(.185,1,.95,.95,0,.95,0,20,14),B,"head");for(let ut of[-1,1])b(X(.038,.6,1,.8,ut*.178,.935,-.005,8,6),B,"head");let ct=new Ti(.193,14,10,Math.PI-.15,Math.PI+.3,0,2);ct.scale(1,.96,.96),ct.translate(0,.952,-.004),b(ct,J,"head");let vt=new Ti(.194,18,5,0,Math.PI*2,0,.98);vt.scale(1,.96,.97),vt.translate(0,.953,0),b(vt,J,"head");for(let[ut,kt]of[[-.07,.5],[0,0],[.07,-.5]])b(X(.06,1.1,.45,.5,ut,1.07,.135,8,6).rotateZ(0),J,"head");if(L){b(X(.024,.9,1.15,1,0,.913,.176,8,6),_t,"head"),b(X(.072,1.3,.75,.6,0,.858,.112,10,7),B.clone().lerp(J,.3),"head");for(let ut of[-1,1])b(X(.026,1.5,.55,.65,ut*.028,.881,.168,8,6),J.clone().lerp(new gt(16777215),.15),"head");b(X(.02,1.3,.3,.4,0,.861,.165,8,5),new gt(5909024),"head");for(let ut of[-1,1])b(X(.023,1.25,.72,.45,ut*.064,.948,.161,10,7),new gt(15986406),"face"),b(X(.014,1,1,.5,ut*.062,.947,.171,8,6),new gt(2825234),"face"),b(X(.0045,1,1,.6,ut*.062+.005,.953,.177,5,4),new gt(16777215),"face"),b(k(.01,.04,0,0,0).rotateZ(Math.PI/2-ut*.12).translate(ut*.066,.984,.164),J,"head"),b(X(.02,1.2,.5,.5,ut*.064,.93,.163,8,5),_t,"head")}else{b(X(.017,1,.85,1,0,.918,.18,8,6),_t,"head"),b($(new rn(.026,.0075,6,12,Math.PI),ut=>ut.makeRotationZ(Math.PI)).translate(0,.888,.168),new gt(8006178),"head");for(let ut of[-1,1])b(X(.03,1.3,.7,.35,ut*.108,.902,.142,8,6),new gt(15899272),"head"),b(k(.006,.026,0,0,0).rotateZ(Math.PI/2+ut*.15).translate(ut*.066,.995,.164),J.clone().lerp(B,.25),"head"),b(X(.031,.82,1.15,.6,ut*.066,.942,.163,10,8),new gt(1905680),"face"),b(X(.0095,1,1,.6,ut*.066+.011,.957,.18,6,5),new gt(16777215),"face")}let Vt=new gt(T.hat||15983014);if(T.hero){let kt=new mi(.345,.215,64,16,!0);kt.translate(0,1.1575,0);let Q=Vt.clone(),Et=Vt.clone().lerp(new gt("#c9a866"),.45),Kt=new gt,_e=(pe,Ve,fn)=>{let Sn=Math.atan2(fn,pe),ds=(1.265-Ve)/.215,pn=Math.floor(ds*16),_n=Math.floor((Sn+Math.PI)/(Math.PI*2)*64);return Kt.copy(pn%2?Et:Q).lerp(Q,.35),_n%4===0&&Kt.multiplyScalar(.8),Kt.multiplyScalar(.94+Qt(_n,pn,1)*.12),ds<.12&&Kt.multiplyScalar(.92),Kt};E.push([kt,null,"head",_e,!0,!0]),b(X(.014,1,1,1,0,1.262,0,8,6),Et.clone().multiplyScalar(.85),"head"),b($(new rn(.345,.015,6,48),pe=>pe.makeRotationX(Math.PI/2)).translate(0,1.05,0),Et.clone().multiplyScalar(.8),"head"),b($(new rn(.29,.006,4,40),pe=>pe.makeRotationX(Math.PI/2)).translate(0,1.082,0),Et.clone().multiplyScalar(.78),"head");for(let pe=0;pe<28;pe++){let Ve=pe/28*Math.PI*2;b(X(.006,1,1.6,1,Math.cos(Ve)*.346,1.062,Math.sin(Ve)*.346,5,4),new gt("#7a5a30"),"head")}let Pe=new gt(T.strap||4891608),nn=new vs(new is([new _(-.19,1.05,0),new _(-.19,.95,.05),new _(-.11,.86,.12),new _(0,.835,.15),new _(.11,.86,.12),new _(.19,.95,.05),new _(.19,1.05,0)]),20,.009,5,!1);b(nn,Pe,"head");for(let pe of[-1,1])b(X(.016,1,1,.6,pe*.19,1.05,0,6,5),Pe.clone().multiplyScalar(.8),"head")}else{let ut=new mi(.34,.21,28,3,!0);ut.translate(0,1.155,0);let kt=(Q,Et,Kt)=>{let _e=Math.atan2(Kt,Q),Pe=Math.floor((1.26-Et)*42)%2,nn=Math.abs(Math.sin(_e*12))>.93;return Vt.clone().multiplyScalar(nn?.84:Pe?.94:1.04)};E.push([ut,null,"head",kt,!0]),b($(new rn(.34,.009,4,28),Q=>Q.makeRotationX(Math.PI/2)).translate(0,1.05,0),Vt.clone().multiplyScalar(.86),"head")}for(let[ut,kt,Q]of[[-1,"shL","elL"],[1,"shR","elR"]])v(X(.066,1,1,1,ut*.2,.675,0,10,7),N,kt),v(k(.058,.08,ut*.2,.61,0),N,kt),v(k(.045,.06,ut*.2,.47,0),B,Q),v(X(.052,1,1.05,.9,ut*.2,.39,.005,10,7),B,Q),L?(b($(new rn(.056,.02,5,12),Et=>Et.makeRotationX(Math.PI/2)).translate(ut*.2,.552,0),N.clone().lerp(new gt(16777215),.12),Q),b(k(.017,.03,0,0,0).rotateX(.9).rotateZ(ut*.5).translate(ut*.172,.405,.036),B,Q)):T.hero?(b($(new rn(.056,.018,6,14),Et=>Et.makeRotationX(Math.PI/2)).translate(ut*.2,.548,0),N.clone().lerp(new gt(16777215),.1),Q),b(k(.016,.028,0,0,0).rotateX(.9).rotateZ(ut*.5).translate(ut*.172,.405,.036),B,Q)):b($(new rn(.055,.012,4,10),Et=>Et.makeRotationX(Math.PI/2)).translate(ut*.2,.545,0),tt,Q);for(let[ut,kt,Q]of[[-1,"thL","knL"],[1,"thR","knR"]])if(v(k(.07,.09,ut*.08,.3,0),U,kt),L)b($(new rn(.064,.022,5,12),Et=>Et.makeRotationX(Math.PI/2)).translate(ut*.08,.205,0),et,Q),b(k(.045,.08,ut*.08,.13,0),B,Q),b(X(.048,1,.5,1.6,ut*.08,.034,.035,10,6),B,Q),b(lt(.056,.056,.016,12).scale(1,1,1.65).translate(ut*.08,.008,.035),new gt("#4a3020"),Q),b($(new rn(.04,.008,4,10,Math.PI),Et=>Et.makeRotationY(Math.PI/2)).translate(ut*.08,.02,.06),new gt("#2f6fb6"),Q);else if(T.hero){v(k(.06,.06,ut*.08,.15,0),U,Q),b($(new rn(.06,.017,5,12),Et=>Et.makeRotationX(Math.PI/2)).translate(ut*.08,.1,0),et,Q),b(k(.04,.03,ut*.08,.07,0),B,Q),b(X(.05,1,.48,1.65,ut*.08,.032,.035,12,7),B,Q);for(let Et of[.1,.112]);b(lt(.058,.058,.02,14).scale(1,1,1.7).translate(ut*.08,.009,.035),new gt("#3b2a20"),Q),b(lt(.056,.056,.006,14).scale(1,1,1.68).translate(ut*.08,.021,.035),new gt("#e9dcc4"),Q),b($(new rn(.046,.009,4,12,Math.PI),Et=>Et.makeRotationY(Math.PI/2)).translate(ut*.08,.025,.05),new gt("#f2c14e"),Q),b(X(.008,1,1,1,ut*.08,.05,.095,5,4),new gt("#f2c14e"),Q)}else v(k(.06,.06,ut*.08,.15,0),U,Q),b($(new rn(.058,.014,4,10),Et=>Et.makeRotationX(Math.PI/2)).translate(ut*.08,.1,0),et,Q),v(X(.064,1,.58,1.45,ut*.08,.05,.03,12,7),new gt(T.shoe||3877408),Q),b(lt(.062,.062,.018,14).scale(1,1,1.42).translate(ut*.08,.012,.03),new gt(15326404),Q);let Wt=cs,Pt=.155;if(L){let ut=Q=>Q<.4?Q*1.28:Q<.78?.512+(Q-.4)*1.12:.9376+(Q-.78)*.86,kt=Q=>Q<.4?1.28:Q<.78?1.12:.86;for(let Q of E){let Et=Q[2]==="head"||Q[2]==="face",Kt=Et?.86:1,_e=Q[0].index?Q[0].toNonIndexed():Q[0].clone();_e.attributes.normal||_e.computeVertexNormals();let Pe=_e.attributes.position,nn=_e.attributes.normal,pe=new _;for(let Ve=0;Ve<Pe.count;Ve++){let fn=Pe.getY(Ve),Sn=kt(fn);Pe.setXYZ(Ve,Pe.getX(Ve)*Kt,ut(fn),Pe.getZ(Ve)*Kt),pe.set(nn.getX(Ve)/Kt,nn.getY(Ve)/Sn,nn.getZ(Ve)/Kt).normalize(),nn.setXYZ(Ve,pe.x,pe.y,pe.z)}Q[0]=_e}Wt={};for(let Q in cs){let[Et,Kt,_e]=cs[Q],Pe=Q==="face"?.86:1;Wt[Q]=[Et*Pe,ut(Kt),_e*Pe]}Pt=ut(.545)-ut(.39)}let $t=ut=>{let kt=[],Q=[],Et=[],Kt=[],_e=[],Pe=new gt;for(let[pe,Ve,fn,Sn,,ds]of ut){let pn=pe.index?pe.toNonIndexed():pe;pn.attributes.normal||pn.computeVertexNormals();let _n=pn.attributes.position,Bc=pn.attributes.normal,rp=Vn.indexOf(fn);for(let Xn=0;Xn<_n.count;Xn++){if(kt.push(_n.getX(Xn),_n.getY(Xn),_n.getZ(Xn)),Q.push(Bc.getX(Xn),Bc.getY(Xn),Bc.getZ(Xn)),Sn&&ds){let Di=Xn-Xn%3;Pe.copy(Sn((_n.getX(Di)+_n.getX(Di+1)+_n.getX(Di+2))/3,(_n.getY(Di)+_n.getY(Di+1)+_n.getY(Di+2))/3,(_n.getZ(Di)+_n.getZ(Di+1)+_n.getZ(Di+2))/3))}else Sn?Pe.copy(Sn(_n.getX(Xn),_n.getY(Xn),_n.getZ(Xn))):Pe.copy(Ve);Et.push(Pe.r,Pe.g,Pe.b),Kt.push(rp,0,0,0),_e.push(1,0,0,0)}}let nn=new Xe;return nn.setAttribute("position",new ee(kt,3)),nn.setAttribute("normal",new ee(Q,3)),nn.setAttribute("color",new ee(Et,3)),nn.setAttribute("skinIndex",new xs(Kt,4)),nn.setAttribute("skinWeight",new ee(_e,4)),nn},ge=$t(E);return ge.userData.boneAt=Wt,ge.userData.handY=Pt,T.outline&&(ge.userData.ol=$t(E.filter(ut=>ut[4]))),ge}let wr=it(128,128,u=>{let R=u.createRadialGradient(64,64,4,64,64,62);R.addColorStop(0,"rgba(0,0,0,1)"),R.addColorStop(.45,"rgba(0,0,0,0.6)"),R.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=R,u.fillRect(0,0,128,128)}),ws=new gn(.85,.85);ws.rotateX(-Math.PI/2);let Pi=new Dn({map:wr,transparent:!0,opacity:.38,depthWrite:!1,color:1714736,polygonOffset:!0,polygonOffsetFactor:-2}),Ar=new Dn({map:wr,transparent:!0,opacity:.32,depthWrite:!1,color:1714736,polygonOffset:!0,polygonOffsetFactor:-2});function ri(u,R=3490650,T={}){let E=new tn,b=new tn;E.add(b);let v=yc(u,R,T),L=new cr(v,un);L.castShadow=!0,L.receiveShadow=!0,L.frustumCulled=!1;let N={};for(let J of Vn)N[J]=new hr,N[J].name=J;for(let J of Vn){let tt=v.userData.boneAt,et=$a[J],_t=tt[J],lt=et?tt[et]:[0,0,0];N[J].position.set(_t[0]-lt[0],_t[1]-lt[1],_t[2]-lt[2]),et?N[et].add(N[J]):L.add(N[J])}L.updateMatrixWorld(!0);let U=new oa(Vn.map(J=>N[J]));if(L.bind(U),b.add(L),T.outline){let J=v.userData.ol,tt=J.attributes.position,et=J.attributes.normal;for(let lt=0;lt<tt.count;lt++)tt.setXYZ(lt,tt.getX(lt)+et.getX(lt)*.018,tt.getY(lt)+et.getY(lt)*.018,tt.getZ(lt)+et.getZ(lt)*.018);let _t=new cr(J,new Dn({color:3807760,side:Rn}));_t.frustumCulled=!1,b.add(_t),_t.bind(U,L.bindMatrix)}let B=new sn(ws,Pi);return B.position.y=.012,B.renderOrder=1,E.add(B),E.userData={handY:v.userData.handY,blob:B,body:b,b:N,phase:Math.random()*6,lx:0,lz:0,face:0,spd:0,t:Math.random()*5,blink:2+Math.random()*3,look:0,lookT:2+Math.random()*4,cheer:0,hand:new _},I.add(E),E}let hs=(u,R,T)=>u+(R-u)*T;function Qn(u,R,T,E,b,v,L={}){let N=u.userData,U=N.b,B=R-N.lx,J=T-N.lz,tt=Math.hypot(B,J)/Math.max(E,.001);N.lx=R,N.lz=T,u.position.set(R,.12,T),N.blob.position.y=T<t.shore?.11:.012;{let Q=Math.max(0,N.body.position.y),Et=1-Math.min(.4,Q*1.5);N.blob.scale.set(Et,1,Et)}let et=tt<40?tt:0,_t=N.spd;N.spd=hs(N.spd,et,Math.min(1,E*10)),et>.2&&(N.face=Math.atan2(B,J)),v!=null&&(N.face=v);let lt=N.face-u.rotation.y;lt=Math.atan2(Math.sin(lt),Math.cos(lt));let k=lt*Math.min(1,E*11);u.rotation.y+=k,N.turn=hs(N.turn||0,Math.max(-1,Math.min(1,k/Math.max(E,.001)*.12)),Math.min(1,E*8)),N.acc=hs(N.acc||0,Math.max(-1,Math.min(1,(N.spd-_t)/Math.max(E,.001)*.08)),Math.min(1,E*6));let X=Math.min(1,N.spd/2.2),ct=X>.12&&!L.sit,vt=Math.min(1,Math.max(0,(N.spd-2.6)/1.8));N.t+=E,ct&&(N.phase+=E*Math.min(19,Math.PI*2*N.spd/(.95+.11*N.spd)));let Vt=Math.sin(N.phase),Wt=Math.cos(N.phase),Pt=Math.sin(N.t*2.2),$t=L.load||0;N.blink-=E,N.blink<-.12&&(N.blink=1.8+Math.random()*3.5),U.face.scale.y=N.blink<0?.12:1,N.lookT-=E,N.lookT<0&&(N.lookT=1.5+Math.random()*3.5,N.look=ct||L.fish!=null||L.sit?0:(Math.random()-.5)*1.1),ct&&(N.look=0),U.head.rotation.y=hs(U.head.rotation.y,N.look-Vt*.1*X+N.turn*.45,Math.min(1,E*6));let ge=Math.min(.85,.45+.1*N.spd)*X,ut=(b?.12:.05)+vt*.1;U.thL.rotation.x=Vt*ge-vt*.1,U.thR.rotation.x=-Vt*ge-vt*.1,U.knL.rotation.x=ut+Math.max(0,-Wt)*(1+vt*.6)*X+Math.max(0,Vt)*.15*X,U.knR.rotation.x=ut+Math.max(0,Wt)*(1+vt*.6)*X+Math.max(0,-Vt)*.15*X,U.hip.rotation.y=Vt*.12*X,U.hip.rotation.z=ct?Wt*.04*X:Math.sin(N.t*.7)*.02,U.spine.rotation.y=-Vt*(.2+vt*.1)*X,U.spine.rotation.x=(.08+vt*.14)*X+N.acc*.15+(b?-.04-Math.min(.1,$t*.004):0)+(ct?0:Pt*.018),U.spine.rotation.z=-N.turn*.18*X,U.spine.scale.set(1+(ct?0:Pt*.012),1,1+(ct?0:Pt*.012));let kt=ct?(Math.abs(Wt)*(1-vt)*.035+Math.abs(Vt)*vt*.07)*X-(b?.01:0):0;if(N.body.position.x=ct?Vt*.016*X*(1-vt):Math.sin(N.t*.7)*.008,N.body.rotation.z=-N.turn*.12*X,U.head.rotation.x=ct?-Math.abs(Vt)*.04*X-vt*.08:Pt*.025,U.head.rotation.z=Wt*.035*X+N.turn*.08,L.fish!=null){let Q=L.fish>.86?Math.sin((L.fish-.86)/.14*Math.PI):0,Et=Math.sin(N.t*3)*.05;U.shL.rotation.set(-.95-Q*.6+Et,0,-.45),U.shR.rotation.set(-.85-Q*.6+Et,0,.12),U.elL.rotation.set(-.7,0,0),U.elR.rotation.set(-.75-Q*.3,0,0),U.spine.rotation.x=.06-Q*.12,U.head.rotation.x=.12}else if(b){let Q=Wt*.05*X,Et=Math.abs(Vt)*.06*X;U.shL.rotation.set(-1.05+Q-Et,0,.2),U.shR.rotation.set(-1.05-Q-Et,0,-.2),U.elL.rotation.set(-.6+Et,0,0),U.elR.rotation.set(-.6+Et,0,0)}else{let Q=ct?Math.sin(N.phase-.25)*(.7+vt*.35)*X:Math.sin(N.t*1.3)*.04;U.shL.rotation.set(-Q,0,-.09-(ct?0:.03)),U.shR.rotation.set(Q,0,.09+(ct?0:.03));let Et=ct?Math.sin(N.phase-.7)*.25*X:0;U.elL.rotation.set(-.22-vt*.95-Math.max(0,Q)*.55-Math.max(0,-Et),0,0),U.elR.rotation.set(-.22-vt*.95-Math.max(0,-Q)*.55-Math.max(0,Et),0,0)}if(L.sit)if(U.thL.rotation.x=U.thR.rotation.x=-1.45,U.knL.rotation.x=U.knR.rotation.x=1.45,U.hip.rotation.set(0,0,0),U.spine.rotation.set(.12+Pt*.015,0,0),kt=-.05,N.body.position.x=0,U.shL.rotation.set(-.75,0,.1),U.elL.rotation.set(-.7,0,0),L.eat){let Q=Math.sin(N.t*7);U.shR.rotation.set(-1.25+Q*.25,0,-.15),U.elR.rotation.set(-1.6-Q*.2,0,0),U.head.rotation.x=.1+Math.max(0,Q)*.08}else U.shR.rotation.set(-.75,0,-.1),U.elR.rotation.set(-.7,0,0),U.head.rotation.x=Math.sin(N.t*.9)*.05;if(L.wave){let Q=Math.sin(N.t*14)*.35;U.shR.rotation.set(-2.6,0,.35+Q),U.elR.rotation.set(-.4,0,0)}if(N.cheer>0){N.cheer-=E;let Q=Math.sin(Math.min(1,(.6-Math.max(0,N.cheer))/.6)*Math.PI);L.sit||(kt+=Q*.16,!b&&L.fish==null&&(U.shL.rotation.set(-2.7*Math.min(1,Q*2),0,-.35),U.shR.rotation.set(-2.7*Math.min(1,Q*2),0,.35),U.elL.rotation.x=U.elR.rotation.x=-.3),U.knL.rotation.x+=Q*.5,U.knR.rotation.x+=Q*.5,U.thL.rotation.x-=Q*.3,U.thR.rotation.x-=Q*.3)}return N.body.position.y=kt,ct}function Ka(u,R){let T=u.userData.b;return u.updateMatrixWorld(!0),T.elR.localToWorld(R.set(0,-u.userData.handY,.01))}function us(u,R,T=0){let E=u.userData,b=u.rotation.y,v=Math.sin(b),L=Math.cos(b),N=.6+E.body.position.y,U=20,B=Math.ceil(R.length/U),J=N,tt=N;for(let et=0;et<R.length;et++){let _t=Math.floor(et/U),lt=et%U;lt===0&&(J=N);let k=B>1?(_t-(B-1)/2)*.34:0,X=B>2?.32+_t%2*.12:.32,ct=R[et],vt=zt[ct],Vt=Math.sin(E.phase*.5+et*.3)*.004*lt+k;K(ct,u.position.x+v*X+Math.cos(b)*Vt,u.position.y+J+vt/2,u.position.z+L*X-Math.sin(b)*Vt,b+(et%2?Math.PI+.06:-.06)),J+=vt*.92,J>tt&&(tt=J)}return tt}let Yi=new ve(.012,.02,1.3,6);Yi.translate(0,.65,0);function Qa(){let u=new tn,R=O(Yi,H(5978654));R.rotation.x=.9,u.add(R),I.add(u);let T=new Xe().setFromPoints([new _,new _]),E=new ca(T,new dr({color:16777215,transparent:!0,opacity:.8}));I.add(E);let b=O(pt(.06,1,1,1),H(16730666,{roughness:.4}));return I.add(b),{g:u,r:R,line:E,bob:b}}let ja=new _;function Rr(u,R,T,E,b,v){let L=R.rotation.y,N=Ka(R,ja);u.g.position.copy(N),u.g.rotation.y=L;let U=new _(0,1.3,0).applyAxisAngle(new _(1,0,0),.9).applyAxisAngle(new _(0,1,0),L).add(u.g.position),B=.03+Math.sin(v*5)*.02-(b>.85?.06:0);u.bob.position.set(T,B,E);let J=u.line.geometry.attributes.position;J.setXYZ(0,U.x,U.y,U.z),J.setXYZ(1,T,B,E),J.needsUpdate=!0,u.g.visible=u.line.visible=u.bob.visible=!0}function vc(u){u.g.visible=u.line.visible=u.bob.visible=!1}let Ii=new tn;I.add(Ii);let to=it(128,256,(u,R,T)=>{for(let E=0;E<T;E+=16){u.fillStyle=E/16%2?"#b37b45":"#a8703c",u.fillRect(0,E,R,15),u.fillStyle="#6b4520",u.fillRect(0,E+15,R,1);for(let b=0;b<6;b++)u.fillStyle="#8f5f30",u.fillRect(Math.random()*R,E+2+Math.random()*10,10+Math.random()*20,1)}}),eo=it(64,64,(u,R,T)=>{u.fillStyle="#b07a44",u.fillRect(0,0,R,T);for(let E=0;E<18;E++)u.strokeStyle=E%2?"#9a6634":"#c08a52",u.beginPath(),u.moveTo(0,E*4+Math.random()*2),u.lineTo(R,E*4+Math.random()*2),u.stroke()}),A=new Ze({map:eo,roughness:.85}),q=H(8213030);function at(u,R){return it(256,64,(T,E,b)=>{for(let v=0;v<8;v++)T.fillStyle=v%2?R:u,T.fillRect(v*32,0,32,b);T.fillStyle="#00000022",T.fillRect(0,b-10,E,10)})}function j(u,R,T,E={}){let v=Math.round(512*T/R),L=it(512,v,(U,B,J)=>{U.clearRect(0,0,B,J),E.bg&&(U.fillStyle=E.bg,st(U,4,4,B-8,J-8,J*.25),U.fill(),E.border&&(U.strokeStyle=E.border,U.lineWidth=8,U.stroke())),U.fillStyle=E.color||"#fff",U.font=`800 ${Math.round(J*(E.size||.55))}px ${W}`,U.textAlign="center",U.textBaseline="middle",E.stroke&&(U.strokeStyle=E.stroke,U.lineWidth=J*.08,U.lineJoin="round",U.strokeText(u,B/2,J*.54)),U.fillText(u,B/2,J*.54)});return nt.push(L),new sn(new gn(R,T),new Dn({map:L,transparent:!0,depthWrite:!1,toneMapped:!1}))}let nt=[];function Ht(u,R,T,E){let b=[],v=[],L=[],U=lt=>new _(lt*u,-Math.pow(lt,1.7)*R*u,Math.sin(lt*2)*T*.1),B=(lt,k)=>(b.push(lt.x,lt.y,lt.z),L.push(k.r,k.g,k.b),b.length/3-1),J=new gt(E()<.15?"#9a8a3a":"#2f8a44"),tt=new gt(E()<.15?"#c9b25a":"#86cf5c"),et=new gt("#9a8a4a");for(let lt=0;lt<16;lt++){let k=U(lt/16),X=U((lt+1)/16),ct=.018*(1-lt/16*.7),vt=B(new _(k.x,k.y+.01,k.z-ct),et),Vt=B(new _(k.x,k.y+.01,k.z+ct),et),Wt=B(new _(X.x,X.y+.01,X.z-ct*.9),et),Pt=B(new _(X.x,X.y+.01,X.z+ct*.9),et);v.push(vt,Wt,Vt,Vt,Wt,Pt)}for(let lt=2;lt<16;lt++){let k=lt/16,X=U(k),ct=U(Math.min(1,k+.06)).sub(X).normalize(),vt=.42*Math.sin(Math.PI*Math.min(1,k*1.15))+.08,Vt=.035;for(let Wt of[-1,1]){let Pt=new _(-ct.y*.2,-.35-k*.25,Wt).normalize(),$t=X.clone().addScaledVector(Pt,vt).addScaledVector(ct,vt*.45),ge=X.clone().lerp($t,.5).addScaledVector(ct,Vt),ut=J.clone().lerp(tt,E()*.4),kt=tt.clone().lerp(J,E()*.3),Q=B(X,ut),Et=B(ge,kt),Kt=B($t,kt),_e=B(X.clone().addScaledVector(ct,Vt*1.5),ut);v.push(Q,Et,Kt,Q,Kt,_e)}}let _t=new Xe;return _t.setAttribute("position",new ee(b,3)),_t.setAttribute("color",new ee(L,3)),_t.setIndex(v),_t.computeVertexNormals(),_t.toNonIndexed()}let ie={uT:{value:0}},Nt=new Ze({vertexColors:!0,roughness:.75,side:Bn});Nt.onBeforeCompile=u=>{u.uniforms.uT=ie.uT,u.vertexShader=`uniform float uT; attribute float aSway;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float sw = aSway; transformed.x += sin(uT * 1.6 + position.x * 1.5 + position.z) * 0.05 * sw; transformed.z += sin(uT * 1.3 + position.z * 1.7) * 0.04 * sw; transformed.y += sin(uT * 2.1 + position.x * 3.0) * 0.02 * sw;`)};let qt=[new gt("#7a5532"),new gt("#a47a4c"),new gt("#5e4128"),new gt("#8c7a66")];function re(u,R,T=1){let E=Math.random,b=new _((E()-.5)*.9,0,(E()-.5)*.6),v=2.3+E()*.5,L=new is([new _(0,0,0),new _(b.x*.25,v*.35,b.z*.25),new _(b.x*.8,v*.72,b.z*.8),new _(b.x*1.4,v,b.z*1.4)]),N=36,U=9,B=new vs(L,N,.11,U,!1);{let Pt=B.attributes.position,$t=new _;for(let ge=0;ge<=N;ge++){let ut=ge/N;L.getPointAt(ut,$t);let kt=ut*22%1,Q=(1.35-ut*.5)*(ut<.06?1+(.06-ut)*6:1)*(kt<.25?1.12:1);for(let Et=0;Et<=U;Et++){let Kt=ge*(U+1)+Et;Pt.setXYZ(Kt,$t.x+(Pt.getX(Kt)-$t.x)*Q,Pt.getY(Kt)+(Pt.getY(Kt)-$t.y)*(Q-1),$t.z+(Pt.getZ(Kt)-$t.z)*Q)}}B.computeVertexNormals()}let J=[[B,0,(Pt,$t,ge)=>{let ut=$t/v,Q=ut*22%1<.25?qt[0]:qt[1].clone().lerp(qt[3],Math.abs(Math.sin(Math.atan2(ge,Pt)*5+ut*9))*.4);return ut<.08?Q.clone().lerp(qt[2],.4):Q},0]],tt=L.getPoint(1),et=12;for(let Pt=0;Pt<et;Pt++){let $t=Pt%2,ge=Pt/et*Math.PI*2+E()*.35,ut=($t?1.6:1.35)+E()*.3,kt=$t?.55+E()*.2:.3+E()*.15,Q=$t?-.05:.35+E()*.15,Et=Ht(ut,kt,E()-.5,E);Et.applyMatrix4(new ye().compose(tt,new Tn().setFromEuler(new wn(0,ge,Q,"YXZ")),new _(1,1,1))),J.push([Et,0,null,1])}let _t=3+Math.floor(E()*4);for(let Pt=0;Pt<_t;Pt++){let $t=Pt/_t*Math.PI*2+E(),ge=.13;J.push([pt(.1,1,1.12,1,tt.x+Math.cos($t)*ge,tt.y-.16-E()*.06,tt.z+Math.sin($t)*ge,10,7),E()<.6?"#5f8a2e":"#7a5228",null,.2])}let lt=[],k=[],X=[],ct=[],vt=new gt;for(let[Pt,$t,ge,ut]of J){let kt=Pt.index?Pt.toNonIndexed():Pt;kt.attributes.normal||kt.computeVertexNormals();let Q=kt.attributes.position,Et=kt.attributes.normal,Kt=kt.attributes.color;for(let _e=0;_e<Q.count;_e++)lt.push(Q.getX(_e),Q.getY(_e),Q.getZ(_e)),k.push(Et.getX(_e),Et.getY(_e),Et.getZ(_e)),Kt&&!ge&&!$t?vt.setRGB(Kt.getX(_e),Kt.getY(_e),Kt.getZ(_e)):ge?vt.copy(ge(Q.getX(_e),Q.getY(_e),Q.getZ(_e))):vt.set($t),X.push(vt.r,vt.g,vt.b),ct.push(ut*Math.max(0,Math.hypot(Q.getX(_e)-tt.x,Q.getZ(_e)-tt.z)-.1))}let Vt=new Xe;Vt.setAttribute("position",new ee(lt,3)),Vt.setAttribute("normal",new ee(k,3)),Vt.setAttribute("color",new ee(X,3)),Vt.setAttribute("aSway",new ee(ct,1));let Wt=O(Vt,Nt);return Wt.position.set(u,0,R),Wt.scale.setScalar(T),Wt.rotation.y=E()*6,Wt.userData.sway=E()*6,Wt}function Me(u,R,T=1){let E=Math.random,b=[],v=1.5+E()*.5,L=(E()-.5)*.25,N=new gt("#5a4632"),U=new gt("#7a6248"),B=(Wt,Pt)=>new vs(new is(Wt),10,Pt,6,!1);b.push([B([new _(0,.45,0),new _(L*.4,v*.6,0),new _(L,v,L*.3)],.085),0,(Wt,Pt)=>N.clone().lerp(U,Math.sin(Pt*30)*.5+.5),0]);let J=6+Math.floor(E()*3);for(let Wt=0;Wt<J;Wt++){let Pt=Wt/J*Math.PI*2+E()*.5,$t=.55+E()*.35,ge=.5+E()*.35;b.push([B([new _(Math.cos(Pt)*.05,ge,Math.sin(Pt)*.05),new _(Math.cos(Pt)*$t*.45,ge+.12,Math.sin(Pt)*$t*.45),new _(Math.cos(Pt)*$t*.85,ge*.45,Math.sin(Pt)*$t*.85),new _(Math.cos(Pt)*$t,-.05,Math.sin(Pt)*$t)],.028+E()*.012),0,()=>N.clone().lerp(U,E()*.5),0])}for(let Wt=0;Wt<3;Wt++){let Pt=E()*6.3;b.push([B([new _(L*.8,v*.8,0),new _(L+Math.cos(Pt)*.4,v+.15,Math.sin(Pt)*.4),new _(L+Math.cos(Pt)*.7,v+.1,Math.sin(Pt)*.7)],.035),N,null,.2])}let tt=9+Math.floor(E()*4),et=["#2f6a34","#3c7d3c","#4b8c45","#2a5a30","#56994c"];for(let Wt=0;Wt<tt;Wt++){let Pt=E()*6.3,$t=Wt<2?0:.35+E()*.55,ge=.38+E()*.22,ut=new ys(ge,1),kt=ut.attributes.position;for(let Et=0;Et<kt.count;Et++){let Kt=1+(Qt(kt.getX(Et)*9+Wt,kt.getY(Et)*9,kt.getZ(Et)*9)-.5)*.35;kt.setXYZ(Et,kt.getX(Et)*Kt,kt.getY(Et)*Kt*.7,kt.getZ(Et)*Kt)}ut.translate(L+Math.cos(Pt)*$t,v+.15+E()*.35-$t*.2,Math.sin(Pt)*$t);let Q=new gt(et[Math.floor(E()*et.length)]);b.push([ut,0,(Et,Kt)=>Q.clone().multiplyScalar(.75+Math.min(.45,Math.max(0,(Kt-v)*.5))),.5])}let _t=[],lt=[],k=[],X=[],ct=new gt;for(let[Wt,Pt,$t,ge]of b){let ut=Wt.index?Wt.toNonIndexed():Wt;ut.computeVertexNormals();let kt=ut.attributes.position,Q=ut.attributes.normal;for(let Et=0;Et<kt.count;Et++)_t.push(kt.getX(Et),kt.getY(Et),kt.getZ(Et)),lt.push(Q.getX(Et),Q.getY(Et),Q.getZ(Et)),$t?ct.copy($t(kt.getX(Et),kt.getY(Et),kt.getZ(Et))):ct.set(Pt),k.push(ct.r,ct.g,ct.b),X.push(ge*Math.max(0,kt.getY(Et)-v*.8))}let vt=new Xe;vt.setAttribute("position",new ee(_t,3)),vt.setAttribute("normal",new ee(lt,3)),vt.setAttribute("color",new ee(k,3)),vt.setAttribute("aSway",new ee(X,1));let Vt=O(vt,Nt);return Vt.position.set(u,0,R),Vt.scale.setScalar(T),Vt.rotation.y=E()*6,Vt.userData.sway=E()*6,Vt}function Oe(u,R,T=1){let E=Math.random,b=[];for(let tt=0;tt<7;tt++){let et=Ht(1.2+E()*.5,.25+E()*.15,E()-.5,E);et.applyMatrix4(new ye().compose(new _(0,.05,0),new Tn().setFromEuler(new wn(0,tt/7*6.28+E()*.4,.9+E()*.3,"YXZ")),new _(1,1,1))),b.push(et)}let v=[],L=[],N=[],U=[];for(let tt of b){let et=tt.attributes.position,_t=tt.attributes.normal,lt=tt.attributes.color;for(let k=0;k<et.count;k++)v.push(et.getX(k),et.getY(k),et.getZ(k)),L.push(_t.getX(k),_t.getY(k),_t.getZ(k)),N.push(lt.getX(k),lt.getY(k),lt.getZ(k)),U.push(Math.max(0,et.getY(k))*.6)}let B=new Xe;B.setAttribute("position",new ee(v,3)),B.setAttribute("normal",new ee(L,3)),B.setAttribute("color",new ee(N,3)),B.setAttribute("aSway",new ee(U,1));let J=O(B,Nt);return J.position.set(u,0,R),J.scale.setScalar(T),J.userData.sway=E()*6,J}let jt=new tn;I.add(jt);let Ne=d===1?Me:re;for(let[u,R]of l)jt.add(Ne(u,R,.85+Math.random()*.4));for(let[u,R]of[[-2,7],[-2.5,15],[-1.8,22],[24,8],[24.5,15],[23.6,23],[-3,3.5],[25,3.5],[6,25.5],[16,25.8],[11,27]])jt.add(Ne(u,R,1+Math.random()*.35));if(d===1)for(let[u,R]of[[-4,4.6],[-1.5,4.8],[22.5,4.7],[25.5,4.9],[27,6],[-5.5,6.2]])jt.add(Oe(u,R,.9+Math.random()*.3));let en=new tn;I.add(en);let Ke=new pa(.3,0);for(let[u,R,T]of[[.2,4.2,1.2],[21.8,4.3,1.4],[-1,4.1,1.8],[23,4,1.1],[7,1,.8],[16,.5,1]]){let E=O(Ke,H(10133667,{flatShading:!0}),u,.05,R);E.scale.set(T,T*.7,T),E.rotation.y=u,en.add(E)}let Qe=new ys(.35,1),ze=(()=>{let u=1234567;return()=>(u=u*16807%2147483647,u/2147483647)})();{let u=[],R=ze;for(let[E,b]of[[.5,16],[22,17],[-.6,12],[22.4,12.6],[3.5,25],[19,26],[12.5,25.2],[-1.4,18.5],[23.3,20.5]]){let v=5+Math.floor(R()*3),L=R()<.7;for(let N=0;N<v;N++){let U=R()*6.3,B=N?.18+R()*.2:0,J=(N?.24:.32)+R()*.1,tt=new Ti(J,12,9),et=tt.attributes.position;for(let lt=0;lt<et.count;lt++){let k=1+(Qt(et.getX(lt)*7,et.getY(lt)*7,et.getZ(lt)*7)-.5)*.25;et.setXYZ(lt,et.getX(lt)*k,et.getY(lt)*k*.85,et.getZ(lt)*k)}tt.computeVertexNormals(),tt.translate(E+Math.cos(U)*B,J*.8+(N?0:.08),b+Math.sin(U)*B);let _t=te(["#2f8a40","#3e9a49","#4aa955","#367f3c"]);u.push([tt,0,(lt,k)=>ot(_t,"#8fd06a",(k-.1)*.9)])}if(L)for(let N=0;N<9;N++){let U=R()*6.3,B=.38+R()*.12;u.push([pt(.05,1,.6,1,E+Math.cos(U)*B,.3+R()*.3,b+Math.sin(U)*B,6,4),te(["#e8352a","#ff6b8a","#ffd23f"])])}}let T=O(rt(u),new Ze({vertexColors:!0,roughness:.85}));en.add(T)}{let u=[],R=new ni;for(let v=0;v<10;v++){let L=v%2?.045:.11,N=v/10*Math.PI*2;v?R.lineTo(Math.cos(N)*L,Math.sin(N)*L):R.moveTo(Math.cos(N)*L,Math.sin(N)*L)}let T=new Vi(R,{depth:.025,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1});T.rotateX(-Math.PI/2);let E=[];for(let v=0;v<46;v++){let L=ze(),N=L<.25?-5+ze()*5.6:L<.5?21.4+ze()*5.6:1+ze()*20,U=L<.5?4.35+ze()*.7:4.27+ze()*.18;Object.values(n).some(B=>Math.abs(B.x-N)<.75)||E.push([N,U])}E.forEach(([v,L],N)=>{let U=ze()*6,B=1.15+ze()*.6;if(N%3===0)u.push([$(T.clone(),J=>J.compose(new _(v,0,L),new Tn().setFromEuler(new wn(0,U,0)),new _(B,B,B))),te(["#f07a4a","#e85d75","#f2a541"])]);else{let J=pt(.07,1,.45,1.15,0,0,0,10,6),tt=te(["#fff4e6","#f7d9c4","#f2c6c6","#e8dcc8"]);u.push([$(J,et=>et.compose(new _(v,0,L),new Tn().setFromEuler(new wn(0,U,0)),new _(B,B,B))),0,(et,_t,lt)=>Math.abs(Math.sin(Math.atan2(lt-L,et-v)*7))>.85?"#c9a48a":tt])}});let b=O(rt(u),new Ze({vertexColors:!0,roughness:.55}),0,0,0,!1,!0);en.add(b)}function te(u){return u[Math.floor(ze()*u.length)]}{let u=[],R=Object.values(r).filter(b=>b.qx),T=(b,v)=>{for(let L in e){let N=e[L];if(b>N.x-.4&&b<N.x+N.w+.4&&v>N.y-.4&&v<N.y+N.h+.4)return!1}return o.some(L=>Math.hypot(L.x-b,L.y-v)<1.3)||R.some(L=>Math.abs(L.qx-b)<.9&&v>L.qy-1)||l.some(([L,N])=>Math.hypot(L-b,N-v)<.5)?!1:v>5.2},E=0;for(let b=0;b<900&&E<170;b++){let v=-6+ze()*34,L=5+ze()*27;if(!T(v,L))continue;E++;let N=.8+ze()*.6;for(let U=0;U<4;U++){let B=U/4*Math.PI*2+ze(),J=(.16+ze()*.12)*N,tt=new mi(.035*N,J,3);u.push([$(tt,et=>et.compose(new _(v+Math.cos(B)*.05,J/2-.02,L+Math.sin(B)*.05),new Tn().setFromEuler(new wn(Math.sin(B)*.35,0,-Math.cos(B)*.35)),new _(1,1,1))),0,(et,_t)=>_t>.12*N?"#a8db6e":"#5c9e3c"])}if(ze()<.3){let U=te(["#ffffff","#ffe36b","#ff9ec2","#c9a7ff"]);u.push([pt(.045,1,.7,1,v,.24*N,L,6,4),U]),u.push([pt(.02,1,1,1,v,.255*N,L,5,3),"#f2a541"])}}en.add(O(rt(u),new Ze({vertexColors:!0,roughness:.9}),0,0,0,!1,!0))}let An=it(256,128,(u,R,T)=>{u.clearRect(0,0,R,T),u.strokeStyle="#3d5a5c",u.lineWidth=2.2;for(let E=-T;E<R+T;E+=14)u.beginPath(),u.moveTo(E,0),u.lineTo(E+T,T),u.stroke(),u.beginPath(),u.moveTo(E+T,0),u.lineTo(E,T),u.stroke();u.fillStyle="#e8c14a";for(let E=10;E<R;E+=36)u.beginPath(),u.arc(E,T-8,6,0,7),u.fill()}),We=new Ze({map:An,transparent:!0,alphaTest:.3,side:Bn,roughness:1});for(let[u,R,T]of[[-1.3,5.7,.35],[23.3,5.6,-.4]]){let E=new tn;E.position.set(u,0,R),E.rotation.y=T;for(let N of[-1,1])E.add(O(new ve(.05,.06,1.7,6),H(7031338),N,.85,0));E.add(O(new ve(.04,.04,2.3,6),H(7031338),0,1.65,0)).children,E.children[2].rotation.z=Math.PI/2;let b=new gn(2,1.3,8,4),v=b.attributes.position;for(let N=0;N<v.count;N++){let U=v.getX(N),B=v.getY(N);v.setZ(N,Math.sin(U*3)*.05+(.65-B)*.1)}b.computeVertexNormals();let L=O(b,We,0,1,.03);L.castShadow=!0,E.add(L),en.add(E)}let _i=[];{let u=it(128,64,(E,b,v)=>{E.fillStyle="#a07a4c",E.fillRect(0,0,b,v),E.strokeStyle="#c49a64",E.lineWidth=3;for(let L=0;L<b;L+=8)E.beginPath(),E.moveTo(L,0),E.lineTo(L+8,v),E.stroke();for(let L=0;L<v;L+=8)E.strokeStyle="#7a5532",E.beginPath(),E.moveTo(0,L),E.lineTo(b,L),E.stroke()},[4,2]),R=new Ti(.62,18,8,0,Math.PI*2,Math.PI/2,Math.PI/2);R.scale(1,.55,1);let T=new Ze({map:u,roughness:.9,side:Bn});for(let[E,b,v]of[[10.8,1.4,1],[16.1,.9,.9],[-.7,2,1.05],[23.6,1.7,.95],[6.4,-1.6,.85]]){let L=new tn;L.position.set(E,0,b),L.scale.setScalar(v),L.add(O(R,T,0,.12,0));let N=O(new rn(.62,.04,6,24),H(7031338),0,.12,0);N.rotation.x=Math.PI/2,L.add(N);let U=O(new ve(.02,.02,1.3,5),H(9071172),.25,.25,.1);U.rotation.z=1.2,U.rotation.y=.4,L.add(U),L.add(O(new ve(.12,.15,.14,10),H(3108790),-.2,.08,-.15)),L.add(O(pt(.2,1.4,.45,1,.15,.06,.18,10,6),H(4024940,{roughness:1}))),L.userData={y0:-.02,ph:ze()*6,ry:ze()*6},_i.push(L),I.add(L)}}let xn=[];{let u=new Te(.42,.015,.13);u.translate(.21,0,0);let R=H(16777215,{roughness:.7}),T=H(3818576);for(let E=0;E<3;E++){let b=new tn;b.add(O(pt(.07,1,.8,2.2,0,0,0,8,6),R,0,0,0,!1,!1)),b.add(O(new mi(.02,.08,4),H(15902017),0,0,.18,!1,!1)).children,b.children[1].rotation.x=Math.PI/2;let v=new tn,L=new tn;v.add(O(u,R,0,0,0,!1,!1)),v.add(O(new Te(.1,.016,.12),T,.42,0,0,!1,!1)),L.add(v.children[0].clone(),v.children[1].clone()),L.scale.x=-1,b.add(v,L),b.userData={L:v,R:L,a:E*2.1,w:(E%2?-1:1)*(.25+E*.05),r:6+E*2.5,cx:11+(E-1)*4,cz:-4-E,h:4+E*.6,ph:E},xn.push(b),I.add(b)}}function As(){let u=[];for(let R in e){let T=e[R];if(!h(T.req))continue;let E=[[T.x,T.y+T.h,T.x+T.w,T.y+T.h],[T.x,T.y+.3,T.x,T.y+T.h],[T.x+T.w,T.y+.3,T.x+T.w,T.y+T.h]];for(let[b,v,L,N]of E){let U=Math.round(Math.hypot(L-b,N-v)/.5),B=[];for(let J=0;J<=U;J++){let tt=b+(L-b)*J/U,et=v+(N-v)*J/U,_t=b===L?tt===T.x?-.2:.2:0,lt=v===N?.2:0,k=Re.walkable(tt+_t,et+lt);v===N&&Object.values(r).some(X=>X.qx&&h(X.req)&&Math.abs(tt-X.qx)<.6)&&(k=!0),k?(B.length>1&&u.push(B),B=[]):B.push([tt,et])}B.length>1&&u.push(B)}}return u}function zn(u,R,T,E){let b=new sn(ws,Ar);return b.scale.set(u/.85,1,R/.85),b.position.set(T,.006,E),b.renderOrder=1,b.userData.keep=!0,b}let Li=(()=>{let u=[],R=pt(.15,1,1.25,1,0,-.24,0,14,10);return u.push([R,0,(T,E,b)=>Math.abs(Math.sin(Math.atan2(b,T)*4))>.93?"#a01818":"#e8352a"]),u.push([$(new ve(.09,.11,.05,12),T=>T.makeTranslation(0,-.06,0)),"#f2c14e"]),u.push([$(new ve(.11,.09,.05,12),T=>T.makeTranslation(0,-.42,0)),"#f2c14e"]),u.push([$(new ve(.008,.008,.06,4),T=>T.makeTranslation(0,-.01,0)),"#3a2a1a"]),u.push([$(new mi(.035,.14,6),T=>T.makeTranslation(0,-.51,0).multiply(new ye().makeRotationX(Math.PI))),"#e8352a"]),rt(u)})(),He=new Ze({vertexColors:!0,roughness:.6,emissive:16730650,emissiveIntensity:.35});function hn(u,R,T){let E=new sn(Li,He);return E.position.set(u,R,T),E.castShadow=!0,E.userData.lantern=Math.random()*6,E.userData.keep=!0,E}function Wn(){I.remove(Ii),Ii.traverse(b=>{b.geometry&&!b.userData.keep&&b.geometry.dispose()});for(let b of nt.splice(0))b.dispose();Ii=new tn,I.add(Ii);let u=(...b)=>Ii.add(...b);for(let b in e){let v=e[b];if(h(v.req)){let L=O(new Te(v.w,.12,v.h+(b==="south"?0:.15)),v.mud?Mc:ht,v.x+v.w/2,.06,v.y+v.h/2-(b==="south"?0:.075),!1,!0);u(L),v.mud&&x.HOLES&&x.HOLES.forEach(([N,U],B)=>{if(B>=(h("trap1")?12:8))return;let J=O(_u,Vf,N,.123,U,!1,!1);J.rotation.y=B,u(J);let tt=O(Sc,Wf,N,.12,U,!1,!0);tt.rotation.y=B*1.3,u(tt)})}else{let L=j("",1,1),N=it(512,Math.round(512*v.h/v.w),(B,J,tt)=>{B.clearRect(0,0,J,tt),B.setLineDash([26,18]),B.lineWidth=10,B.strokeStyle="#ffffffb0",st(B,12,12,J-24,tt-24,40),B.stroke(),B.setLineDash([]),B.fillStyle="#ffffffd8";let et=Math.min(J,tt)*.13;B.font=`800 ${Math.round(et)}px ${W}`,B.textAlign="center",B.textBaseline="middle",B.fillText(v.name,J/2,tt/2-et*.55),B.font=`700 ${Math.round(et*.6)}px ${W}`,B.fillText("Ch\u01B0a m\u1EDF",J/2,tt/2+et*.55)});nt.push(N);let U=new sn(new gn(v.w,v.h),new Dn({map:N,transparent:!0,depthWrite:!1}));U.rotation.x=-Math.PI/2,U.position.set(v.x+v.w/2,.01,v.y+v.h/2),u(U)}}for(let b of m){let v=r[b];if(!h(v.req))continue;let L=t.h+6-v.qy,N=O(new gn(.95,L),H(14926986,{roughness:1}),v.qx,.005,v.qy+L/2-.4,!1,!0);N.rotation.x=-Math.PI/2,u(N);for(let U in e){let B=e[U];if(!h(B.req)||v.qx<B.x||v.qx>B.x+B.w||v.qy<B.y||v.qy>B.y+B.h)continue;let J=B.y+B.h-v.qy+.4,tt=O(new gn(.95,J),N.material,v.qx,.125,v.qy-.4+J/2,!1,!0);tt.rotation.x=-Math.PI/2,u(tt)}}if(r.tr&&h(r.tr.req)){let b=it(512,64,(L,N,U)=>{L.fillStyle="#7d878c",L.fillRect(0,0,N,U),L.fillStyle="#6f797e";for(let B=0;B<300;B++)L.fillRect(Math.random()*N,Math.random()*U,2,2);L.fillStyle="#fff";for(let B=0;B<N;B+=64)L.fillRect(B,U/2-3,36,6)},[8,1]);nt.push(b);let v=O(new gn(90,1.4),new Ze({map:b,roughness:.9}),t.w/2,.13,r.tr.y+.05,!1,!0);v.rotation.x=-Math.PI/2,u(v)}let R=As(),T=[];for(let b of R)for(let v of b)T.push(v);if(T.length){let b=new ve(.06,.07,.5,7);b.translate(0,.25,0);let v=new pi(b,H(12157514),T.length);v.castShadow=!0,v.receiveShadow=!0,T.forEach(([B,J],tt)=>{Ge.makeTranslation(B,.1,J),v.setMatrixAt(tt,Ge)}),u(v);let L=[];for(let B of R)for(let J=0;J<B.length-1;J++)L.push([B[J],B[J+1]]);let N=new Te(1,.05,.05),U=new pi(N,H(13671006),L.length*2);U.castShadow=!0,L.forEach(([B,J],tt)=>{for(let et of[.28,.46]){let _t=J[0]-B[0],lt=J[1]-B[1],k=Math.hypot(_t,lt);Ft.setFromAxisAngle(new _(0,1,0),-Math.atan2(lt,_t)),Ge.compose(new _((B[0]+J[0])/2,et,(B[1]+J[1])/2),Ft,new _(k,1,1)),U.setMatrixAt(tt*2+(et>.3?1:0),Ge)}}),u(U)}for(let b in n){let v=n[b];if(!h(v.req))continue;let L=to.clone();L.needsUpdate=!0,L.repeat.set(1,1.2),u(O(new Te(1.2,.1,2.5),new Ze({map:L,roughness:.85}),v.x,.17,3.55));for(let N of[-.55,.55])for(let U of[2.4,3.5,4.6])u(O(new ve(.07,.07,.8,7),q,v.x+N,-.15,U));for(let N of[-.55,.55])u(O(new ve(.075,.075,.5,7),q,v.x+N,.35,2.35));if(v.item==="ngu"){let N=new tn,U=new ni;U.moveTo(-1.3,0),U.lineTo(1,0),U.quadraticCurveTo(1.6,.35,1.35,.75),U.lineTo(-1.3,.75),U.closePath();let B=new Vi(U,{depth:.9,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});B.translate(0,0,-.45),N.add(O(B,H(14045007,{roughness:.5}),0,-.25,0)),N.add(O(new Te(2.4,.06,.8),H(15918792),-.1,.5,0)),N.add(O(new Te(.7,.5,.6),H(16185078),-.6,.78,0)),N.add(O(new Te(.75,.06,.65),H(3108790),-.6,1.05,0)),N.add(O(new ve(.03,.03,1.4,6),q,.3,1.2,0)),N.position.set(v.x+1.9,0,1.9),N.rotation.y=-.15,N.userData.boat=!0,u(N)}}for(let b in r){let v=r[b];if(!h(v.req))continue;if(v.truck){let et=O(new Te(1.2,.12,1),A,s.tr.x,.18,s.tr.y);u(et);continue}if(v.table){u(ai(v.x,v.y));continue}let L=new tn;L.position.set(v.x,.12,v.y),L.add(O(new Te(2.3,.62,.72),A,0,.31,0)),L.add(O(new Te(2.42,.07,.84),H(14198888),0,.65,0));for(let et of[-1.12,1.12])L.add(O(new ve(.045,.05,1.95,8),q,et,1.3,-.4));let N=at(v.stripe||(b==="c1"?"#ff5a3c":"#2f9e5b"),"#fff6e6");nt.push(N);let U=new Ze({map:N,roughness:.8}),B=O(new Te(2.6,.05,.85),U,0,2.2,-.62);B.rotation.x=-.32,L.add(B);let J=O(new Te(2.6,.14,.02),U,0,2.27,-.21);L.add(J);let tt=j(v.name,1.9,.38,{bg:"#7d5226",color:"#fff6dc",size:.62,border:"#5a3a18"});tt.position.set(0,2.62,-.62),tt.rotation.x=-.35,L.add(tt);for(let et of[-1.15,1.15])L.add(hn(et,2.12,-.24));L.add(zn(3.2,1.6,0,-.05)),u(L)}for(let b in a){let v=a[b];if(!h(v.req))continue;let L=new tn;L.position.set(v.x,.12,v.y);let N=dn(b),U=v.type||(b==="canner"?"machine":"grill");if(U==="grill"){L.add(O(new Te(1.7,.55,.85),H(3815994,{roughness:.5,metalness:.4}),0,.28,0)),N.glow.position.set(0,.57,0),L.add(N.glow);for(let B=-3;B<=3;B++)L.add(O(new Te(.02,.02,.75),H(11184810,{metalness:.8,roughness:.3}),B*.22,.6,0));for(let B of[-.75,.75])L.add(O(new ve(.03,.03,.3,6),H(2236962),B,0,.35));L.add(zn(2.4,1.5,0,0))}else if(U==="pot"){L.add(O(new ve(.62,.68,.42,20),H(8014382,{roughness:.9}),0,.21,0)),N.glow.position.set(0,.2,.52),N.glow.scale.set(.45,4,.2),L.add(N.glow),L.add(O(new ve(.55,.48,.5,22,1,!0),H(10134440,{metalness:.7,roughness:.35,side:Bn}),0,.67,0)),L.add(O(new ve(.5,.5,.03,22),H(14212576,{metalness:.6,roughness:.3}),0,.82,0)),L.add(O(pt(.06,1,.7,1,0,.86,0,10,6),H(2763306)));for(let B of[-1,1]){let J=O(new rn(.08,.018,6,10,Math.PI),H(2763306),B*.57,.8,0);J.rotation.y=Math.PI/2,L.add(J)}L.add(zn(2,1.8,0,0))}else{L.add(O(new Te(1.5,1.1,.9),H(b==="canner"&&d===1?7315140:5991288,{roughness:.45,metalness:.3}),0,.75,-.2)),L.add(O(new Te(1.2,.35,.05),H(10466243,{roughness:.2,metalness:.2}),0,.95,.27)),L.add(O(new Te(2.5,.12,.5),H(2763306,{roughness:.6}),0,.42,.25)),L.add(O(new Te(2.5,.42,.06),H(9080724),0,.2,.25)),N.light.position.set(.5,1.15,.27),L.add(N.light);let B=j(v.sign||"\u0110\xF3ng h\u1ED9p",1.2,.3,{bg:d===1?"#8fd3ff":"#ffb703",color:d===1?"#0d3550":"#3a2a00",size:.7});B.position.set(0,1.45,.06),L.add(B),L.add(zn(3.2,1.7,0,0))}u(L)}if(s.ord&&h(s.ord.req)){let b=s.ord,v=new tn;v.position.set(b.x,.12,b.y-.55);for(let N of[-.55,.55])v.add(O(new ve(.04,.05,1.5,7),q,N,.75,0));let L=j("\u0110\u01A0N H\xC0NG",1.3,.75,{bg:"#2f4a3a",color:"#fff6dc",size:.32,border:"#7d5226"});L.position.set(0,1.15,.05),v.add(L),v.add(O(new Te(1.35,.8,.05),A,0,1.15,0)),u(v),u(O(new ve(.5,.5,.05,20),H(14198888),b.x,.15,b.y,!1,!0))}for(let b in x.BOATS||{}){if(!h(b))continue;let v=x.BOATS[b],L=to.clone();L.needsUpdate=!0,L.repeat.set(1,1.6),u(O(new Te(1.3,.1,3.4),new Ze({map:L,roughness:.85}),v.x,.17,3.1));for(let N of[-.6,.6])for(let U of[1.6,2.8,4])u(O(new ve(.07,.07,.8,7),q,v.x+N,-.15,U));if(w)for(let N of[1.6,3.4])u(O(new ve(.04,.04,1.2,6),q,v.x+.6,.75,N)),u(hn(v.x+.6,1.45,N))}for(let b in s){let v=s[b];if(!(!h(v.req)||v.kind==="counter"||v.kind==="table"||v.kind==="order")&&(u(O(new Te(1.05,.08,.8),A,v.x,.16,v.y,!1,!0)),v.label)){let L=j(v.label,1.4,.26,{color:"#7a5a2a",size:.75});L.rotation.x=-Math.PI/2,L.position.set(v.x,.13,v.y+.62),u(L)}}for(let b of m){let v=s[b];if(!v||!h(v.req)||!v.label)continue;let L=j(v.label,1.6,.28,{color:"#7a5a2a",size:.75});L.rotation.x=-Math.PI/2,L.position.set(v.x,.13,v.y-.45),u(L)}if(s.ord&&h(s.ord.req)){let b=j(s.ord.label,1.6,.28,{color:"#7a5a2a",size:.75});b.rotation.x=-Math.PI/2,b.position.set(s.ord.x,.13,s.ord.y+.72),u(b)}if(w)for(let[b,v,L]of[[6.3,5.3,"base"],[15.7,5.3,"base"],[6.3,14.6,"base"],[16.3,5.3,"east"],[20.7,5.3,"east"],[20.7,13,"east"],[1.3,5.3,"west"],[6.3,15.4,"south"],[15.7,15.4,"south"]])e[L]&&h(e[L].req)&&(u(O(new ve(.045,.05,1.6,6),q,b,.9,v)),u(hn(b,1.75,v)));let E=new Te(.5,.5,.5);for(let[b,v,L]of[[6.6,5.2,"base"],[15.4,14.4,"base"],[20.5,14.3,"east"],[1.6,14.3,"west"],[15.3,15.6,"south"]])e[L]&&!e[L].mud&&h(e[L].req)&&u(O(E,A,b,.37,v));for(let[b,v,L]of[[6.5,14.4,"base"],[20.6,4.9,"east"]])e[L]&&!e[L].mud&&h(e[L].req)&&u(O(new ve(.22,.22,.55,12),H(3960474,{roughness:.5}),b,.4,v));vu()}let je={};function dn(u){if(je[u])return je[u];let R=new sn(new Te(1.5,.04,.7),new Ze({color:3806472,emissive:16734736,emissiveIntensity:.3,roughness:.9}));R.userData.keep=!0;let T=new sn(new Ti(.06,10,8),new Ze({color:4460817,emissive:16722474,emissiveIntensity:.5}));T.userData.keep=!0;let E=[];for(let b=0;b<10;b++){let v=new aa(new or({map:Jf,transparent:!0,depthWrite:!1,color:14540253}));v.visible=!1,v.userData.t=b/10,I.add(v),E.push(v)}return je[u]={glow:R,light:T,smoke:E}}function ai(u,R){let T=new tn;T.position.set(u,.12,R),T.add(O(new ve(.62,.6,.06,22),A,0,.62,0)),T.add(O(new rn(.61,.025,6,26),q,0,.62,0)).children,T.children[1].rotation.x=Math.PI/2,T.add(O(new ve(.06,.09,.6,8),q,0,.3,0)),T.add(O(new ve(.3,.32,.04,14),q,0,.02,0));for(let[E,b]of[[0,.8],[.72,.35],[-.72,.35]])T.add(O(new ve(.17,.15,.05,12),H(12597547),E,.34,b)),T.add(O(new ve(.03,.04,.32,6),q,E,.16,b));return w&&T.add(O(new ve(.05,.06,.09,10),H(16773320,{emissive:16756800,emissiveIntensity:1.6}),.25,.7,-.2)),T.add(zn(1.9,1.9,0,.1)),T}let Rs=it(256,256,(u,R,T)=>{u.fillStyle="#6b5638",u.fillRect(0,0,R,T);for(let E=0;E<2500;E++)u.fillStyle=Math.random()<.5?"#5a4630":"#7e6846",u.globalAlpha=.5,u.beginPath(),u.arc(Math.random()*R,Math.random()*T,1+Math.random()*4,0,7),u.fill();u.globalAlpha=1;for(let E=0;E<14;E++){u.strokeStyle="#4a3a26",u.lineWidth=1.5,u.beginPath();let b=Math.random()*R,v=Math.random()*T;u.moveTo(b,v);for(let L=0;L<6;L++)b+=(Math.random()-.5)*30,v+=(Math.random()-.5)*30,u.lineTo(b,v);u.stroke()}},[1,1]);Rs.wrapS=Rs.wrapT=bi;let Mc=xt(Rs,null,.4,!1);Mc.roughness=.45,Mc.color.set(13154464);let _u=new fa(.16,14);_u.rotateX(-Math.PI/2);let Vf=new Dn({color:1840140}),Sc=new rn(.19,.045,5,14);Sc.rotateX(Math.PI/2),Sc.scale(1,.6,1);let Wf=H(5916208,{roughness:1}),Cr=(()=>{let u=Object.values(e).find(T=>T.mud);if(!u)return null;let R=new sn(new gn(u.w,u.h),new Ze({color:5208686,transparent:!0,opacity:0,roughness:.15,metalness:.1,depthWrite:!1}));return R.rotation.x=-Math.PI/2,R.position.set(u.x+u.w/2,.13,u.y+u.h/2),R.renderOrder=3,I.add(R),R.userData.z=u,R})(),Cs=1,yu=[];if(w)for(let[u,R,T,E]of[[13.4,9.6,16747066,9],[11,13,16760944,7],[18.6,10,16756832,9],[11,19.5,16760944,7],[18.6,16.5,16751184,7]].slice(0,P?4:5)){let b=new Da(T,E,7.5,1.6);b.position.set(u,2.2,R),I.add(b),yu.push(b)}let Ps={},Xf=new gn(1.36,1.36);function qf(u,R,T,E,b,v,L){u.clearRect(0,0,R,T);let N=Re.padLocked(E);N&&(L=!1),L&&!N&&(u.save(),u.shadowColor="rgba(255,227,107,0.9)",u.shadowBlur=18,st(u,14,14,R-28,T-28,30),u.strokeStyle="rgba(255,227,107,0.7)",u.lineWidth=6,u.stroke(),u.restore());{let tt=u.createLinearGradient(0,10,0,T-10);tt.addColorStop(0,N?"rgba(60,60,70,0.45)":"rgba(34,78,98,0.62)"),tt.addColorStop(1,N?"rgba(30,30,38,0.4)":"rgba(14,36,48,0.62)"),st(u,10,10,R-20,T-20,34),u.fillStyle=tt,u.fill()}if(b>0){u.save(),st(u,10,10,R-20,T-20,34),u.clip();let tt=(T-20)*b/v,et=u.createLinearGradient(0,T-10-tt,0,T-10);et.addColorStop(0,"rgba(110,222,170,0.95)"),et.addColorStop(1,"rgba(40,150,105,0.95)"),u.fillStyle=et,u.fillRect(0,T-10-tt,R,tt),u.fillStyle="rgba(255,255,255,0.35)",u.fillRect(0,T-10-tt,R,4),u.restore()}u.setLineDash([22,12]),u.lineWidth=8,u.strokeStyle=N?"rgba(255,255,255,0.35)":L?"#ffffff":"rgba(255,255,255,0.6)",st(u,14,14,R-28,T-28,30),u.stroke(),u.setLineDash([]),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#fff";let[U,B]=Re.labelOf(E).split("|");if(u.font=`800 ${R*.15}px ${W}`,u.shadowColor="rgba(0,0,0,0.35)",u.shadowOffsetY=3,u.fillText(U,R/2,T*.27),u.fillText(B||"",R/2,T*.45),u.shadowColor="transparent",u.shadowOffsetY=0,Re.padLocked(E)){u.font=`800 ${R*.12}px ${W}`,u.fillStyle="#ffe9a8",u.fillText(`M\u1EDF th\xEAm ${Re.needMore(E)} \xF4`,R/2,T*.66),u.fillText("\u0111\u1EC3 n\xE2ng ti\u1EBFp",R/2,T*.8);return}u.font=`800 ${R*.2}px ${W}`,u.fillStyle=L?"#ffe36b":"#ffffff",u.lineWidth=8,u.strokeStyle="rgba(0,0,0,0.25)";let J=p(v-b);u.strokeText(J,R/2,T*.72),u.fillText(J,R/2,T*.72)}function vu(){for(let u in Ps){let R=Ps[u];Re.padVisible(o.find(T=>T.id===u))||(I.remove(R.m),R.tex.dispose(),R.m.material.dispose(),delete Ps[u])}for(let u of o)if(Re.padVisible(u)&&!Ps[u.id]){let R=it(256,256,()=>{}),T=new sn(Xf,new Dn({map:R,transparent:!0,depthWrite:!1,toneMapped:!1}));T.rotation.x=-Math.PI/2,T.position.set(u.x,.135,u.y),T.renderOrder=2,I.add(T),Ps[u.id]={m:T,tex:R,key:"",born:performance.now()}}}function Yf(u){let R=Re.S;for(let T of o){let E=Ps[T.id];if(!E)continue;let b=f(T),v=R.paid[T.id]||0,L=R.money+v>=b,N=Re.labelOf(T)+Re.needMore(T)+p(b-v)+"|"+Math.round(v/b*60)+"|"+L+"|"+Dc;N!==E.key&&(E.key=N,qf(E.tex.userData.g,256,256,T,v,b,L),E.tex.needsUpdate=!0);let U=(performance.now()-E.born)/1e3,B=U<.6?1-Math.cos(U/.6*Math.PI*2.5)*Math.exp(-U*6)*(1-U/.6):1,J=(L?1+Math.sin(u*5)*.04:1)*Math.max(.05,Math.min(1.3,U<.15?U/.15*1.2:B));E.m.scale.set(J,J,1)}}let Zi=ri(16734780,2965084,{hat:16773569,outline:!0,hero:!0,strap:4891608}),Mu=Qa(),Is={},bc={},no=new Map,Su=[15228277,15902017,6000111,9333718,4175499,14711359,14045083,4891576],bu=[],io={},yi=u=>u[Math.floor(Math.random()*u.length)],Ec=(()=>{let u=new tn;u.add(O(new Te(.95,.85,1),H(3108790,{roughness:.4}),-1.05,.65,0)),u.add(O(new Te(.3,.35,.86),H(12576498,{roughness:.1,metalness:.3}),-1.45,.82,0));let R=it(256,128,(E,b,v)=>{E.fillStyle="#f7f7f7",E.fillRect(0,0,b,v),E.fillStyle="#d23c3c",E.fillRect(0,v*.62,b,v*.16),E.font=`800 ${v*.36}px ${W}`,E.textAlign="center",E.textBaseline="middle",E.fillText(x.truckLabel||"C\xC1 H\u1ED8P",b/2,v*.35)}),T=O(new Te(2.1,1.15,1.05),[H(15658734),H(15658734),H(16053492),H(15658734),new Ze({map:R,roughness:.6}),new Ze({map:R,roughness:.6})],.45,.8,0);u.add(T);for(let E of[-1.1,-.1,1])for(let b of[-.5,.5]){let v=O(new ve(.2,.2,.14,14),H(2236962),E,.2,b);v.rotation.x=Math.PI/2,u.add(v)}return u.visible=!1,I.add(u),u})(),Pr=(()=>{let u=new ni;u.moveTo(0,0),u.lineTo(-.42,.45),u.lineTo(-.17,.45),u.lineTo(-.17,.95),u.lineTo(.17,.95),u.lineTo(.17,.45),u.lineTo(.42,.45),u.closePath();let R=new Vi(u,{depth:.14,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:2});R.translate(0,0,-.07);let T=O(R,H(16765503,{emissive:9067008,emissiveIntensity:.45,roughness:.35})),E=new tn;return E.add(T),I.add(E),E})(),so=(()=>{let u=new ni;u.moveTo(0,.5),u.lineTo(-.3,0),u.lineTo(.3,0),u.closePath();let R=new sn(new Aa(u),new Dn({color:16765503,transparent:!0,opacity:.9,depthWrite:!1}));return R.rotation.x=-Math.PI/2,I.add(R),R})(),Ji={},Zf=new wa(.42,.52,32),Jf=it(64,64,u=>{let R=u.createRadialGradient(32,32,2,32,32,30);R.addColorStop(0,"rgba(255,255,255,0.9)"),R.addColorStop(1,"rgba(255,255,255,0)"),u.fillStyle=R,u.fillRect(0,0,64,64)}),ro=document.createElement("div");ro.id="ov3d",document.body.appendChild(ro);let Ir=[],ao=0;function Hn(u,R,T,E,b){if(se.set(T,E,b).project(D),se.z>1||se.x<-1.2||se.x>1.2||se.y<-1.2||se.y>1.2)return;let v=Ir[ao];v||(v=document.createElement("div"),ro.appendChild(v),Ir.push(v),v._h=null,v._c=null),ao++,v._c!==u&&(v.className=u,v._c=u),v._h!==R&&(v.innerHTML=R,v._h=R),v.style.display="",v.style.transform=`translate(${((se.x+1)/2*innerWidth).toFixed(1)}px,${((1-se.y)/2*innerHeight).toFixed(1)}px)`}let _y={ca:"C\xE1",muc:"M\u1EF1c",ngu:"Ng\u1EEB",canuong:"C\xE1 n\u01B0\u1EDBng",mucnuong:"M\u1EF1c n\u01B0\u1EDBng",hop:"H\u1ED9p"},Tc=u=>`<i style="--p:${(u*100).toFixed(0)}%"></i>`,jn=new _(Re.player.x,0,Re.player.y);function wc(u){if(window.__cam){let et=window.__cam;D.aspect=innerWidth/innerHeight,D.position.set(et[0],et[1],et[2]),D.lookAt(et[3],et[4],et[5]),D.updateProjectionMatrix();return}let R=innerWidth/innerHeight;D.aspect=R;let T=dc.degToRad(D.fov),E=2*Math.atan(Math.tan(T/2)*R),b=R<1?8.2:Math.min(18,10*R),v=R<1?9.5:10.5,L=Math.max(b/2/Math.tan(E/2),v/2/Math.tan(T/2))*1.05*(window.__zoom||1),N=Math.tan(E/2)*L,U=Re.player.x,B=Re.player.y-.4;U=N*2>=t.w?t.w/2:Math.max(N-.5,Math.min(t.w-N+.5,U)),B=Math.max(4.2,Math.min(t.h-4,B));let J=u?1:.1;jn.x+=(U-jn.x)*J,jn.z+=(B-jn.z)*J;let tt=dc.degToRad(50);D.position.set(jn.x,Math.sin(tt)*L,jn.z+Math.cos(tt)*L),D.lookAt(jn.x,0,jn.z),Ns>0&&(D.position.x+=(Math.random()-.5)*Ns*.5,D.position.y+=(Math.random()-.5)*Ns*.3),D.updateProjectionMatrix(),C.position.set(jn.x-9,20,jn.z+8),C.target.position.set(jn.x,0,jn.z),ae.uCam.value.copy(D.position)}let Eu=()=>{M.setSize(innerWidth,innerHeight),wc(!0)};addEventListener("resize",Eu);let $f=it(64,128,(u,R,T)=>{u.clearRect(0,0,R,T),u.fillStyle="rgba(60,40,20,1)",u.filter="blur(3px)",u.beginPath(),u.ellipse(32,42,17,30,0,0,7),u.fill(),u.beginPath(),u.ellipse(32,100,13,18,0,0,7),u.fill()}),Tu=new gn(.1,.19);Tu.rotateX(-Math.PI/2),V.step=new pi(Tu,new Dn({map:$f,transparent:!0,opacity:.22,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),160),V.step.frustumCulled=!1,V.step.renderOrder=1,I.add(V.step);let Ls=[],wu=new Map,Kf=(u,R)=>{for(let T in e){let E=e[T];if(h(E.req)&&u>E.x&&u<E.x+E.w&&R>E.y-.1&&R<E.y+E.h)return .122}return R>t.shore-.2&&R<t.shore+.6?0:null};function Ac(u,R,T,E){let b=wu.get(u);b||(b={x:R,z:T,d:0,side:1},wu.set(u,b));let v=Math.hypot(R-b.x,T-b.z);if(b.x=R,b.z=T,!(v>1)&&(b.d+=v,b.d>.3)){b.d=0,b.side=-b.side;let L=Kf(R,T);if(L==null)return;let N=u.rotation.y;Ls.push({x:R+Math.cos(N)*.07*b.side,z:T-Math.sin(N)*.07*b.side,y:L,a:N,t:0}),Ls.length>150&&Ls.shift()}}function Qf(u){for(let R=Ls.length-1;R>=0;R--){let T=Ls[R];if(T.t+=u,T.t>6){Ls.splice(R,1);continue}let E=T.t>4?1-(T.t-4)/2:1;K("step",T.x,T.y+.002,T.z,T.a,0,0,.4+E*.6)}}let $i=[];function Ds(u,R,T,E,b,v={}){for(let L=0;L<b&&$i.length<420;L++){let N=Math.random()*Math.PI*2,U=(v.spread||1)*(.4+Math.random()*.6);$i.push({k:u,x:R,y:T,z:E,vx:Math.cos(N)*U,vy:(v.up||1)*(.7+Math.random()*.6),vz:Math.sin(N)*U,t:0,life:(v.life||.6)*(.7+Math.random()*.5),s:v.s||1,c:v.c,g:v.g??0})}}function jf(u){for(let R=$i.length-1;R>=0;R--){let T=$i[R];if(T.t+=u,T.t>=T.life){$i[R]=$i[$i.length-1],$i.pop();continue}T.vy-=T.g*u,T.x+=T.vx*u,T.y+=T.vy*u,T.z+=T.vz*u;let E=T.t/T.life;if(T.k==="dust")T.vx*=.94,T.vz*=.94,wt(T.x,T.y,T.z,T.s*(.6+E*1.2)*(1-E*E),T.c);else if(T.k==="drop"){if(T.y<.02){T.life=0;continue}wt(T.x,T.y,T.z,T.s*(1-E*.5),T.c)}else yt(T.x,T.y,T.z,T.s*(1-E)*(.8+Math.sin(T.t*30)*.3),T.c)}}let Rc=0,Cc=-1,Pc={},tp=["#ead2a0","#e2c58c","#f1dfb6"],oo=new Map,Au=[],Ic={},lo={};function ep(){let u=new tn,R=new ni;R.moveTo(-1.3,0),R.lineTo(1,0),R.quadraticCurveTo(1.6,.35,1.35,.75),R.lineTo(-1.3,.75),R.closePath();let T=new Vi(R,{depth:.9,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});T.translate(0,0,-.45),u.add(O(T,H(3108790,{roughness:.5}),0,-.25,0)),u.add(O(new Te(2.4,.06,.8),H(15918792),-.1,.5,0)),u.add(O(new Te(.7,.5,.6),H(16185078),-.6,.78,0)),u.add(O(new Te(.75,.06,.65),H(14045007),-.6,1.05,0)),u.add(O(new ve(.03,.03,1.4,6),q,.3,1.2,0));for(let E of[-1,1])u.add(O(pt(.07,1,1,1,.9,.35,E*.47,8,6),H(16777215,{emissive:16777215,emissiveIntensity:.15})));return w&&u.add(hn(.3,1.9,0)),I.add(u),u}let Ru=u=>u*u*(3-2*u);function np(u,R){let T=Re.S;if(Cr){let v=Re.tideInfo();Cs+=((v.low?0:1)-Cs)*Math.min(1,u*1.5),Cr.material.opacity=.78*Cs,Cr.position.y=.122+.025*Cs+Math.sin(R*1.3)*.004*Cs,Cr.visible=Cs>.02;let L=Cr.userData.z;Hn(v.low?"tide tideL":"tide",v.low?`N\u01B0\u1EDBc r\xF2ng: nh\u1EB7t cua! ${Math.ceil(v.left)}s`:`N\u01B0\u1EDBc l\xEAn, r\xF2ng sau ${Math.ceil(v.left)}s`,L.x+L.w/2,.9,L.y+.6);for(let U of Re.crabs()){let B=Math.min(1,U.t/.35),J=Math.sin(R*9+U.h*2),tt=Math.sin(R*1.7+U.h)*.12*B;K("cua",U.x+tt,.07+B*.09+Math.abs(J)*.01,U.y,U.h+J*.15,0,J*.05),U.t<.4&&Ds("dust",U.x,.15,U.y,1,{spread:.25,up:.4,life:.4,s:.7,c:"#6b5638"})}let N=Re.crabbers();for(let U in N){Ic[U]||(Ic[U]=ri(7309898,3815978,{hat:15258522,strap:3832789,shoe:2763306}));let B=N[U],J=Ic[U];Qn(J,B.x,B.y,u,B.stack.length>0),us(J,B.stack),Ac(J,B.x,B.y,u)}}if(s.ord&&h(s.ord.req)){let v=Re.order(),L=s.ord;v?Hn(v.left<15?"order orderU":"order",`<b class="it it-${v.t}"></b>${v.got}/${v.n}<small>${Math.ceil(v.left)}s \xB7 th\u01B0\u1EDFng x${v.mult}</small>`,L.x,2.2,L.y-.55):Hn("order","Ch\u1EDD \u0111\u01A1n m\u1EDBi",L.x,2.2,L.y-.55)}if(g.length){let v=Re.diners(),L=new Set;for(let N of g){let U=v[N];if(!U)continue;L.add(U);let B=oo.get(U);B||(B=Au.pop()||ri(yi(Su),yi([3490650,7031338,2771514,4864602]),{hair:yi([2825494,1709072,4861468]),shoe:yi([3877408,9067066,2763306])}),B.visible=!0,B.userData.lx=U.x,B.userData.lz=U.y,oo.set(U,B));let J=U.st==="wait"||U.st==="eat";if(U.st==="eat"&&!B.userData.ate&&(B.userData.ate=1,B.userData.cheer=.5),Qn(B,U.x,U.y,u,!1,J?Math.PI:null,{sit:J,eat:U.st==="eat"}),U.st==="wait"){let tt=r[N],et=T.slots[N].length,_t=Math.max(0,U.pat/U.pmax);Hn(_t<.3?"bub bubU":"bub",`<b class="it it-${U.want}"></b>${U.n-et}<i class="pat" style="--p:${(_t*100).toFixed(0)}%"></i>`,tt.x,1.95,tt.y+.6)}U.st==="leave"&&U.angry&&!B.userData.ang&&(B.userData.ang=1,Re.pops().push({x:U.x,y:U.y,t:0,text:"Ch\u1EDD l\xE2u qu\xE1!"}))}for(let[N,U]of oo)L.has(N)||(U.visible=!1,U.userData.ate=U.userData.ang=0,oo.delete(N),Au.push(U))}let E=x.BOATS||{},b=Re.boats();for(let v in E){if(!h(v))continue;let L=E[v],N=b[v]||{st:"dock",p:0},U=lo[v]||(lo[v]=ep()),B=L.x+1.3,J=2.2,tt=Math.PI/2;if(N.st==="trip"){let et=N.p;if(et<.5){let _t=Ru(et/.5);J=2.2-_t*18,B+=Math.sin(_t*3)*1.2,tt=Math.PI/2-Math.cos(_t*3)*.25}else{let _t=Ru((et-.5)/.5);J=-15.8+_t*18,B+=Math.sin((1-_t)*3)*1.2,tt=_t>.85?-Math.PI/2+(_t-.85)/.15*Math.PI:-Math.PI/2+Math.cos((1-_t)*3)*.25;for(let lt=0;lt<6;lt++)K(L.item,B+(lt%3-1)*.3,.6,J+(lt<3?-.15:.15),lt)}Math.random()<u*8&&Ds("dust",B,.08,J+(et<.5?1.3:-1.3),1,{spread:.5,up:.3,life:.7,s:1.2,c:"#e6f8ff"})}U.position.set(B,Math.sin(R*1.3)*.05,J),U.rotation.y=tt,U.rotation.z=Math.sin(R*1.1)*.03,N.st==="dock"&&Hn("cash","T\xE0u \u0111ang ch\u1EDD",L.x+1.3,2,2.2)}for(let v in lo)lo[v].visible=h(v);for(let v of yu)v.intensity=v.userData.i??(v.userData.i=v.intensity),v.intensity=v.userData.i*(.92+Math.sin(R*7+v.position.x)*.05+Math.sin(R*13+v.position.z)*.03)}let Lc="",Cu="",Dc=0,Ns=0,Nc=-1,Uc=0,Us=0;document.fonts&&document.fonts.ready.then(()=>{Dc++,Lc=""});let ip=u=>{let R=u.k,T=u.x1+(u.x2-u.x1)*R,E=u.y1+(u.y2-u.y1)*R,b=u.h1+(u.h2-u.h1)*R+Math.sin(R*Math.PI)*1.2;return[T,b+.25,E]};function Fc(u,R){let T=Re.S,E=Object.keys(T.done).sort().join(",")+"|"+T.L+"|"+Dc,b=Re.progress();b>Nc&&Nc>=0&&(Ns=.4,Zi.userData.cheer=.6),Nc=b,E!==Lc&&(Lc=E,Wn());for(let k in S)S[k]=0;ao=0,Ns=Math.max(0,Ns-u),wc(!Fc.started),Fc.started=!0,ae.uT.value=R,ie.uT.value=R;for(let k of jt.children)k.rotation.z=Math.sin(R*.8+k.userData.sway)*.015;Ii.traverse(k=>{k.userData.boat?(k.position.y=Math.sin(R*1.3)*.05,k.rotation.z=Math.sin(R*1.1)*.03):k.userData.lantern!=null&&(k.rotation.z=Math.sin(R*1.6+k.userData.lantern)*.09,k.rotation.x=Math.sin(R*1.1+k.userData.lantern)*.05)});for(let k of _i)k.position.y=k.userData.y0+Math.sin(R*1.2+k.userData.ph)*.05,k.rotation.z=Math.sin(R*.9+k.userData.ph)*.06,k.rotation.x=Math.sin(R*1.1+k.userData.ph*2)*.05,k.rotation.y=k.userData.ry+Math.sin(R*.2+k.userData.ph)*.2;for(let k of xn){let X=k.userData;X.a+=u*X.w,k.position.set(X.cx+Math.cos(X.a)*X.r,X.h+Math.sin(X.a*2)*.3,X.cz+Math.sin(X.a)*X.r*.5),k.rotation.y=-X.a+(X.w>0?0:Math.PI);let ct=Math.sin(R*9+X.ph)*.55;X.L.rotation.z=ct,X.R.rotation.z=-ct}let v=Re.player;if(Qn(Zi,v.x,v.y,u,T.stack.length>0&&!v.fishing,v.fishing?Math.PI:null,{fish:v.fishing?v.fishP:null,load:T.stack.length}),T.stack.length!==Uc){if(v.fishing&&T.stack.length>Uc){let k=n[v.fishing];Ds("drop",k.x,.08,k.y-1.3,16,{spread:1.2,up:3.2,life:.9,s:.5,c:"#e6f8ff",g:9})}Us=1,Uc=T.stack.length}Us=Math.max(0,Us-u*6),Zi.userData.body.scale.set(1+Us*.06,1-Us*.08,1+Us*.06);let L=us(Zi,T.stack);if(Ac(Zi,v.x,v.y,u),Rc-=u,Zi.userData.spd>1.6&&!v.fishing&&Rc<=0){Rc=.07;let k=Zi.rotation.y;Ds("dust",v.x-Math.sin(k)*.2+(Math.random()-.5)*.2,.16,v.y-Math.cos(k)*.2,1,{spread:.35,up:.5,life:.55,s:1.1,c:tp[Math.floor(Math.random()*3)]})}if(Cc>=0&&T.money>Cc&&Ds("gold",v.x,1.2,v.y,3,{spread:.9,up:2.2,life:.7,s:1.1,c:Math.random()<.5?"#ffd23f":"#fff3b0",g:3}),Cc=T.money,v.fishing){let k=n[v.fishing];Rr(Mu,Zi,k.x,k.y-1.3,v.fishP,R),v.fishP>.02&&Hn("ring",Tc(v.fishP),k.x,.6,k.y-1.3)}else vc(Mu);T.stack.length>=Re.cap()&&Hn("full","\u0110\u1EA6Y",v.x,L+.45,v.y);for(let k in n){let X=n[k],ct=h(X.req);if(ct&&!Ji[k]){let vt=new sn(Zf,new Dn({color:16777215,transparent:!0,opacity:.6,depthWrite:!1}));vt.rotation.x=-Math.PI/2,vt.position.set(X.x,.06,X.y-1.3),I.add(vt),Ji[k]=vt}if(!ct&&Ji[k]&&(I.remove(Ji[k]),delete Ji[k]),Ji[k]){let vt=1+R*.6%1*.5;Ji[k].scale.set(vt,vt,1),Ji[k].material.opacity=.7*(1-R*.6%1)}}let N=Re.fishers();for(let k in Is)N[k]||(I.remove(Is[k].p),delete Is[k]);for(let k in N){Is[k]||(Is[k]={p:ri({A:4612478,B:8018492,C:5926476,D:9062974,E:4151914}[k]||4612478,2829104,{hat:15653791,fisher:!0,hair:4867136}),rod:Qa()});let X=Is[k],ct=n[k];Qn(X.p,ct.x-.3,ct.y-.15,u,!1,Math.PI,{fish:N[k].t}),Rr(X.rod,X.p,ct.x-.3,ct.y-1.3,N[k].t,R+k.charCodeAt(0)),Pc[k]!=null&&N[k].t<Pc[k]-.3&&Ds("drop",ct.x,.08,ct.y-1.3,9,{spread:1,up:2.8,life:.8,s:.45,c:"#e6f8ff",g:9}),Pc[k]=N[k].t}let U=Re.carriers();for(let k in U){bc[k]||(bc[k]=Re.CARRIERS[k]&&Re.CARRIERS[k].waiter?ri(16185078,2237742,{apron:2829099,hair:1709072}):ri(4175499,3490650,{apron:16777215}));let X=U[k],ct=bc[k];Qn(ct,X.x,X.y,u,X.stack.length>0),Ac(ct,X.x,X.y,u),us(ct,X.stack)}for(let k of m){let X=r[k],ct=h(X.req)&&T.done[X.cashier];ct&&!io[k]&&(io[k]=ri(16763210,3490650,{apron:16774108,hat:16247236,strap:14698298}));let vt=io[k];vt&&(vt.visible=!!ct,ct&&(vt.userData.waveT=Math.max(0,(vt.userData.waveT||0)-u),Qn(vt,X.x+1.45,X.y-.1,u,!1,.35,{wave:vt.userData.waveT>0})))}for(let k of m){let X=r[k];if(!h(X.req)||!s[k])continue;let ct=T.slots[k].length,vt=s[k].cap,Vt=ct?T.slots[k][ct-1]:s[k].acc[s[k].acc.length-1];Hn(ct>=vt?"cnt cntF":"cnt",`<b class="it it-${Vt}"></b>${ct>=vt?"\u0110\u1EA6Y ":""}${ct}/${vt}`,X.x-.75,1.05,X.y+.5)}let B=Re.customers(),J=new Set;for(let k in B)for(let X of B[k]){J.add(X);let ct=no.get(X);if(ct||(ct=bu.pop()||ri(yi(Su),yi([3490650,7031338,2771514,4864602]),{hat:yi([15983014,15785134,16247236,15258522]),strap:yi([14240330,3832789,3120731,14715434,10177241]),hair:yi([2825494,1709072,4861468]),shoe:yi([3877408,9067066,2763306])}),ct.visible=!0,ct.userData.lx=X.x,ct.userData.lz=X.y,ct.userData.got=0,no.set(X,ct)),X.got>ct.userData.got){ct.userData.cheer=X.got>=X.want?.6:.3;let vt=io[k];vt&&(vt.userData.waveT=.6)}if(ct.userData.got=X.got,Qn(ct,X.x,X.y,u,X.got>0,X.st==="buy"||X.st==="queue"?Math.PI:null),X.got&&us(ct,(X.bag||[]).slice(0,6)),X.st==="buy"){let vt=T.slots[k],Vt=vt.length?vt[vt.length-1]:s[k].acc[s[k].acc.length-1];Hn("bub",`<b class="it it-${Vt}"></b>${X.want-X.got}`,X.x,1.75,X.y)}}for(let[k,X]of no)J.has(k)||(X.visible=!1,no.delete(k),bu.push(X));for(let k in s){let X=s[k];if(!h(X.req))continue;let ct=T.slots[k];if(X.kind==="table")for(let vt=0;vt<ct.length;vt++){let Vt=vt/Math.max(3,ct.length)*Math.PI*2+.6;K(ct[vt],X.x+Math.cos(Vt)*.3,.8+zt[ct[vt]]/2,X.y+Math.sin(Vt)*.22,Vt)}else if(X.kind!=="order")if(X.kind==="counter"&&k!=="tr"){let vt=r[k];for(let Vt=0;Vt<ct.length;Vt++){let Wt=Vt%5,Pt=Math.floor(Vt/5);K(ct[Vt],vt.x+(Wt-2)*.42,.835+Math.floor(Pt/2)*zt[ct[Vt]]*.85,vt.y+(Pt%2?.14:-.14),(Pt%2?Math.PI:0)+(Vt%3-1)*.08)}}else for(let vt=0;vt<ct.length;vt++){let Vt=vt%3,Wt=Math.floor(vt/3),Pt=Math.floor(Wt/2),$t=ct[vt];K($t,X.x+(Vt-1)*.06,.28+Pt*zt[$t]*.85,X.y+(Vt-1)*.22+(Wt%2?.05:-.05),(Pt%2?Math.PI:0)+(vt*7%5-2)*.06)}}for(let k in r){let X=r[k];if(!h(X.req)||T.cash[k]<=0)continue;let ct=Math.min(24,2+Math.floor(Math.log2(1+T.cash[k]/Re.val(Object.keys(c)[0]))*2));for(let vt=0;vt<ct;vt++){let Vt=vt%4,Wt=Math.floor(vt/4);K("bill",X.cash.x+(Vt%2-.5)*.34,.15+Wt*.04,X.cash.y+(Vt<2?-.1:.1),Wt%2*.15)}Hn("cash",p(T.cash[k]),X.cash.x,.5+Math.floor(ct/4)*.04,X.cash.y)}let tt=Re.stations();for(let k in a){let X=a[k],ct=je[k],vt=tt[k];if(!ct)continue;let Vt=h(X.req)&&vt,Wt=X.type||(k==="canner"?"machine":"grill");for(let $t of ct.smoke)$t.visible=!1;if(!Vt)continue;if(Wt==="machine"){ct.light.material.emissive.set(vt.cur?3407735:16722474),vt.cur&&(K(vt.t<.5?vt.cur:X.map[vt.cur]||vt.cur,X.x-1.1+vt.t*2.2,.62,X.y+.25,0),Hn("ring",Tc(vt.t),X.x,2,X.y));continue}let Pt=Wt==="pot";ct.glow.material.emissiveIntensity=vt.cur?.9+Math.sin(R*13)*.25+Math.sin(R*7)*.15:.25,vt.cur&&(Pt||K(vt.cur,X.x,.8,X.y,0),Hn("ring",Tc(vt.t),X.x,Pt?1.8:1.5,X.y));for(let $t of ct.smoke){$t.userData.t=($t.userData.t+u*(Pt?.6:.45))%1;let ge=$t.userData.t;$t.visible=!!vt.cur,$t.position.set(X.x+Math.sin(ge*6+$t.id)*(Pt?.18:.25),(Pt?1.05:.9)+ge*1.6,X.y);let ut=(Pt?.4:.3)+ge*.6;$t.scale.set(ut,ut,1),$t.material.opacity=(Pt?.7:.55)*(1-ge),$t.material.color.set(Pt?16777215:14540253)}}let et=Re.truck();if(Ec.visible=!!et&&!!r.tr&&h(r.tr.req),Ec.visible){let k=s.tr.acc[0];Ec.position.set(et.x,.13,r.tr.y),et.st==="load"&&Hn("cash",et.load+"/25",et.x+.45,1.7,r.tr.y);for(let X=0;X<Math.min(et.load,12);X++)K(k,et.x+.9-X%4*.25,1.45+Math.floor(X/4)*0,r.tr.y+(Math.floor(X/4)-1)*.25)}np(u,R),jf(Math.min(u,.05)),Qf(Math.min(u,.1));for(let k of Re.fx()){if(k.k<0)continue;let[X,ct,vt]=ip(k);k.cash?K("bill",X,ct,vt,k.k*6,.3):K(k.t,X,ct,vt,k.k*3)}for(let k of Re.pops())if(!(k.t<0))if(k.spark){let X=["#ffd23f","#ff5a3c","#3fb68b","#5b8def","#ffffff"][Math.floor(k.x*10)%5];yt(k.x,.4+k.t*2.2,k.y,(1-k.t)*1.4+.2,X)}else Hn("pop",k.text,k.x,1.3+k.t*1.2,k.y);let _t=o.filter(Re.padVisible).map(k=>k.id).join(",");_t!==Cu&&(Cu=_t,vu()),Yf(R);let lt=Re.target();if(Pr.visible=!1,so.visible=!1,lt)if(se.set(lt.x,.5,lt.y).project(D),Math.abs(se.x)<.9&&se.y>-.9&&se.y<.8)Pr.visible=!0,Pr.position.set(lt.x,1.2+Math.abs(Math.sin(R*5))*.35,lt.y),Pr.rotation.y=Math.sin(R*2)*.5,Pr.rotation.x=-.35;else{so.visible=!0;let k=Math.atan2(lt.x-v.x,lt.y-v.y);so.position.set(v.x+Math.sin(k)*.9,.16,v.y+Math.cos(k)*.9),so.rotation.z=k+Math.PI}for(let k in V)V[k].count=S[k]||0,V[k].instanceMatrix.needsUpdate=!0,V[k].instanceColor&&(V[k].instanceColor.needsUpdate=!0);for(let k=ao;k<Ir.length;k++)Ir[k].style.display!=="none"&&(Ir[k].style.display="none");M.render(I,D)}let Oc=document.createElement("style");Oc.textContent=`
  #gl { position: fixed; inset: 0; width: 100vw; height: 100vh; display: block; z-index: 0; }
  #cv { background: transparent !important; z-index: 1; }
  #ov3d { position: fixed; inset: 0; pointer-events: none; z-index: 1; overflow: hidden; }
  #ov3d > div { position: absolute; left: 0; top: 0; will-change: transform; }
  #ov3d .pop { font: 800 22px "Baloo 2", sans-serif; color: #ffe36b; -webkit-text-stroke: 1px #6b4200; text-shadow: 0 2px 0 #6b4200, 0 3px 6px #0006; margin: -14px 0 0 -40px; width: 80px; text-align: center; }
  #ov3d .cash { font: 800 15px "Baloo 2", sans-serif; color: #fff; background: #2a7a55; border-radius: 10px; padding: 0 8px; margin: -12px 0 0 0; transform-origin: 0 0; translate: -50% 0; box-shadow: 0 2px 0 #1a5a3a; white-space: nowrap; }
  #ov3d .cnt { font: 800 14px "Baloo 2", sans-serif; color: #14303d; background: #ffffffe6; border-radius: 10px; padding: 0 7px 0 4px; translate: -50% -50%; display: flex; align-items: center; gap: 3px; box-shadow: 0 2px 0 #0002; white-space: nowrap; }
  #ov3d .cntF { background: #e0473a; color: #fff; box-shadow: 0 2px 0 #9a2a20; }
  #ov3d .full { font: 800 16px "Baloo 2", sans-serif; color: #fff; background: #e0473a; border-radius: 8px; padding: 0 8px; translate: -50% -50%; box-shadow: 0 2px 0 #9a2a20; }
  #ov3d .bub { font: 800 15px "Baloo 2", sans-serif; color: #14303d; background: #fff; border-radius: 12px; padding: 1px 8px 1px 4px; translate: -50% -100%; display: flex; align-items: center; gap: 3px; box-shadow: 0 2px 4px #0003; white-space: nowrap; }
  #ov3d .bub::after { content: ""; position: absolute; left: 50%; bottom: -5px; margin-left: -5px; border: 5px solid transparent; border-bottom: 0; border-top-color: #fff; }
  #ov3d .it { display: inline-block; width: 22px; height: 12px; border-radius: 50% 40% 40% 50%; }
  #ov3d .it-ca { background: linear-gradient(#2f6f8f, #cfe5ec); } #ov3d .it-ngu { background: linear-gradient(#13284a, #9fb6cc); width: 24px; }
  #ov3d .it-muc { background: #f2a7b8; border-radius: 50% 20% 20% 50%; } #ov3d .it-canuong { background: linear-gradient(#7a3c12, #d9934c); }
  #ov3d .it-mucnuong { background: linear-gradient(#a8471a, #e68a4a); border-radius: 50% 20% 20% 50%; } #ov3d .it-hop { background: linear-gradient(90deg, #c9d1d8 25%, #d23c3c 25% 75%, #c9d1d8 75%); width: 14px; height: 14px; border-radius: 3px; }
  #ov3d .tide { font: 800 14px "Baloo 2", sans-serif; color: #fff; background: #2b6f8a; border-radius: 10px; padding: 1px 9px; translate: -50% -50%; white-space: nowrap; box-shadow: 0 2px 0 #1b4a5c; }
  #ov3d .tideL { background: #e08a2a; box-shadow: 0 2px 0 #9a5a10; animation: tdp 0.8s ease-in-out infinite alternate; }
  @keyframes tdp { to { scale: 1.08; } }
  #ov3d .order { font: 800 15px "Baloo 2", sans-serif; color: #14303d; background: #fff8e6; border: 2px solid #7d5226; border-radius: 12px; padding: 1px 8px 1px 4px; translate: -50% -100%; display: flex; align-items: center; gap: 4px; white-space: nowrap; box-shadow: 0 2px 4px #0003; }
  #ov3d .order small { font: 700 12px "Baloo 2", sans-serif; color: #7d5226; margin-left: 2px; }
  #ov3d .orderU { border-color: #e0473a; } #ov3d .orderU small { color: #e0473a; }
  #ov3d .bubU { background: #ffe1dc; }
  #ov3d .pat { display: inline-block; width: 14px; height: 14px; border-radius: 50%; margin-left: 2px; background: conic-gradient(#3fb68b var(--p), #e0473a33 0); }
  #ov3d .bubU .pat { background: conic-gradient(#e0473a var(--p), #e0473a33 0); }
  ${Object.keys(c).filter(u=>!["ca","ngu","muc","canuong","mucnuong","hop"].includes(u)).map(u=>`#ov3d .it-${u} { background: linear-gradient(${new gt(c[u].c).multiplyScalar(.6).getStyle()}, ${c[u].c}); ${/cua|baongu|lauca|tomdong/.test(u)?"width: 16px; height: 14px; border-radius: "+(u==="tomdong"?"3px":"50%")+";":""} }`).join(`
  `)}
  #ov3d .ring i { display: block; width: 26px; height: 26px; margin: -13px 0 0 -13px; border-radius: 50%; background: conic-gradient(#ffe36b var(--p), #ffffff55 0); -webkit-mask: radial-gradient(circle, transparent 7px, #000 8px); mask: radial-gradient(circle, transparent 7px, #000 8px); }
  `,document.head.appendChild(Oc),wc(!0);function sp(){removeEventListener("resize",Eu),I.traverse(u=>{u.geometry&&u.geometry.dispose();let R=u.material;if(R)for(let T of Array.isArray(R)?R:[R])T.map&&T.map.dispose(),T.dispose()});for(let u of nt)u.dispose();M.dispose();try{M.forceContextLoss()}catch{}M.domElement.remove(),ro.remove(),Oc.remove()}window.__view={ok:!0,render:Fc,R:M,scene:I,camera:D,ITEM_GEO:Yt,reinit(){window.__view.ok=!1,sp(),Gf()}}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
