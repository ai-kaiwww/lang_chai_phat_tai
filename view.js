(()=>{var kd=0,Ah=1,Gd=2;var bs=1,Vd=2,vr=3,os=0,In=1,Gn=2,ws=0,yr=1,Eh=2,Rh=3,Ch=4,Hd=5;var Ts=100,Wd=101,Xd=102,qd=103,Yd=104,Zd=200,Jd=201,$d=202,Kd=203,Ph=204,Ih=205,Qd=206,jd=207,tf=208,ef=209,nf=210,sf=211,rf=212,af=213,of=214,ko=0,Go=1,Vo=2,nr=3,Ho=4,Wo=5,Xo=6,qo=7,Sl=0,lf=1,cf=2,Ri=0,Lh=1,Dh=2,Nh=3,Da=4,Uh=5,Fh=6,Oh=7,ph="attached",hf="detached",Bh=300,As=301,Mr=302,bl=303,wl=304,ui=1e3,Mi=1001,Yo=1002,wn=1003,uf=1004;var Na=1005;var Pn=1006,Tl=1007;var Vi=1008;var Wn=1009,zh=1010,kh=1011,Sr=1012,Al=1013,mi=1014,Qn=1015,gi=1016,El=1017,Rl=1018,Es=1020,Gh=35902,Vh=35899,Hh=1021,Wh=1022,ri=1023,zi=1026,Hi=1027,br=1028,Cl=1029,ls=1030,Pl=1031;var Il=1033,Ua=33776,Fa=33777,Oa=33778,Ba=33779,Ll=35840,Dl=35841,Nl=35842,Ul=35843,Fl=36196,Ol=37492,Bl=37496,zl=37488,kl=37489,za=37490,Gl=37491,Vl=37808,Hl=37809,Wl=37810,Xl=37811,ql=37812,Yl=37813,Zl=37814,Jl=37815,$l=37816,Kl=37817,Ql=37818,jl=37819,tc=37820,ec=37821,nc=36492,ic=36494,sc=36495,rc=36283,ac=36284,ka=36285,oc=36286;var Jr=2300,Zo=2301,Bo=2302,mh=2303,gh=2400,_h=2401,xh=2402;var df=3200;var Ga=0,ff=1,Wi="",Fn="srgb",$r="srgb-linear",Kr="linear",$e="srgb";var zo=7680;var pf=519,mf=512,gf=513,_f=514,Xh=515,xf=516,vf=517,qh=518,Yh=519,yf=35044,wr=35048;var Zh="300 es",ni=2e3,ir=2001;function Yp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Zp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mf(){let i=Qr("canvas");return i.style.display="block",i}var ju={},sr=null;function Jh(...i){let t="THREE."+i.shift();sr?sr("log",t,...i):console.log(t,...i)}function Sf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function de(...i){i=Sf(i);let t="THREE."+i.shift();if(sr)sr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function xe(...i){i=Sf(i);let t="THREE."+i.shift();if(sr)sr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Wr(...i){let t=i.join(" ");t in ju||(ju[t]=!0,de(...i))}function bf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var wf={[ko]:ko,[Vo]:Xo,[Ho]:Ho,[nr]:Wo,[Go]:Go,[Xo]:Vo,[qo]:qo,[Wo]:nr},bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],td=1234567,Xr=Math.PI/180,rr=180/Math.PI;function cs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[e&63|128]+Nn[e>>8&255]+"-"+Nn[e>>16&255]+Nn[e>>24&255]+Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]).toLowerCase()}function Oe(i,t,e){return Math.max(t,Math.min(e,i))}function $h(i,t){return(i%t+t)%t}function Jp(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function $p(i,t,e){return i!==t?(e-i)/(t-i):0}function qr(i,t,e){return(1-e)*i+e*t}function Kp(i,t,e,n){return qr(i,t,1-Math.exp(-e*n))}function Qp(i,t=1){return t-Math.abs($h(i,t*2)-t)}function jp(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function t0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function e0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function n0(i,t){return i+Math.random()*(t-i)}function i0(i){return i*(.5-Math.random())}function s0(i){i!==void 0&&(td=i);let t=td+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function r0(i){return i*Xr}function a0(i){return i*rr}function o0(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function l0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Kh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function c0(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),m=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),_=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*m,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*m,o*c);break;case"ZXZ":i.set(l*m,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*_,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*_,o*c);break;case"ZYZ":i.set(l*_,l*d,o*h,o*c);break;default:de("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tf(i,t){if(t.constructor===Float32Array)return i;let e=Qh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Af(i,t){if(t.constructor===Float32Array)return i;let e=Qh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var lc={DEG2RAD:Xr,RAD2DEG:rr,generateUUID:cs,clamp:Oe,euclideanModulo:$h,mapLinear:Jp,inverseLerp:$p,lerp:qr,damp:Kp,pingpong:Qp,smoothstep:jp,smootherstep:t0,randInt:e0,randFloat:n0,randFloatSpread:i0,seededRandom:s0,degToRad:r0,radToDeg:a0,isPowerOfTwo:o0,ceilPowerOfTwo:l0,floorPowerOfTwo:Kh,setQuaternionFromProperEuler:c0,normalize:Af,denormalize:Tf},su=class su{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};su.prototype.isVector2=!0;var Nt=su,Tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],m=n[s+3],f=r[a+0],d=r[a+1],_=r[a+2],T=r[a+3];if(m!==T||l!==f||c!==d||h!==_){let g=l*f+c*d+h*_+m*T;g<0&&(f=-f,d=-d,_=-_,T=-T,g=-g);let p=1-o;if(g<.9995){let S=Math.acos(g),C=Math.sin(S);p=Math.sin(p*S)/C,o=Math.sin(o*S)/C,l=l*p+f*o,c=c*p+d*o,h=h*p+_*o,m=m*p+T*o}else{l=l*p+f*o,c=c*p+d*o,h=h*p+_*o,m=m*p+T*o;let S=1/Math.sqrt(l*l+c*c+h*h+m*m);l*=S,c*=S,h*=S,m*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],m=r[a],f=r[a+1],d=r[a+2],_=r[a+3];return t[e]=o*_+h*m+l*d-c*f,t[e+1]=l*_+h*f+c*m-o*d,t[e+2]=c*_+h*d+o*f-l*m,t[e+3]=h*_-o*m-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),m=o(r/2),f=l(n/2),d=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=f*h*m+c*d*_,this._y=c*d*m-f*h*_,this._z=c*h*_+f*d*m,this._w=c*h*m-f*d*_;break;case"YXZ":this._x=f*h*m+c*d*_,this._y=c*d*m-f*h*_,this._z=c*h*_-f*d*m,this._w=c*h*m+f*d*_;break;case"ZXY":this._x=f*h*m-c*d*_,this._y=c*d*m+f*h*_,this._z=c*h*_+f*d*m,this._w=c*h*m-f*d*_;break;case"ZYX":this._x=f*h*m-c*d*_,this._y=c*d*m+f*h*_,this._z=c*h*_-f*d*m,this._w=c*h*m+f*d*_;break;case"YZX":this._x=f*h*m+c*d*_,this._y=c*d*m+f*h*_,this._z=c*h*_-f*d*m,this._w=c*h*m-f*d*_;break;case"XZY":this._x=f*h*m-c*d*_,this._y=c*d*m-f*h*_,this._z=c*h*_+f*d*m,this._w=c*h*m+f*d*_;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],m=e[10],f=n+o+m;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>m){let d=2*Math.sqrt(1+n-o-m);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>m){let d=2*Math.sqrt(1+o-n-m);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+m-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ru=class ru{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ed.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ed.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+l*c+a*m-o*h,this.y=n+l*h+o*c-r*m,this.z=s+l*m+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this.z=Oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this.z=Oe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Vc.copy(this).projectOnVector(t),this.sub(Vc)}reflect(t){return this.sub(Vc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ru.prototype.isVector3=!0;var B=ru,Vc=new B,ed=new Tn,au=class au{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],m=n[7],f=n[2],d=n[5],_=n[8],T=s[0],g=s[3],p=s[6],S=s[1],C=s[4],y=s[7],U=s[2],D=s[5],x=s[8];return r[0]=a*T+o*S+l*U,r[3]=a*g+o*C+l*D,r[6]=a*p+o*y+l*x,r[1]=c*T+h*S+m*U,r[4]=c*g+h*C+m*D,r[7]=c*p+h*y+m*x,r[2]=f*T+d*S+_*U,r[5]=f*g+d*C+_*D,r[8]=f*p+d*y+_*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=h*a-o*c,f=o*l-h*r,d=c*r-a*l,_=e*m+n*f+s*d;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/_;return t[0]=m*T,t[1]=(s*c-h*n)*T,t[2]=(o*n-s*a)*T,t[3]=f*T,t[4]=(h*e-s*l)*T,t[5]=(s*r-o*e)*T,t[6]=d*T,t[7]=(n*l-c*e)*T,t[8]=(a*e-n*r)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Wr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hc.makeScale(t,e)),this}rotate(t){return Wr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hc.makeRotation(-t)),this}translate(t,e){return Wr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};au.prototype.isMatrix3=!0;var Te=au,Hc=new Te,nd=new Te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),id=new Te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function h0(){let i={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===$e&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$e&&(s.r=er(s.r),s.g=er(s.g),s.b=er(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wi?Kr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$r]:{primaries:t,whitePoint:n,transfer:Kr,toXYZ:nd,fromXYZ:id,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fn},outputColorSpaceConfig:{drawingBufferColorSpace:Fn}},[Fn]:{primaries:t,whitePoint:n,transfer:$e,toXYZ:nd,fromXYZ:id,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fn}}}),i}var Ge=h0();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gs,Jo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Gs===void 0&&(Gs=Qr("canvas")),Gs.width=t.width,Gs.height=t.height;let s=Gs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Gs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Qr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Bi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Bi(e[n]/255)*255):e[n]=Bi(e[n]);return{data:e,width:t.width,height:t.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},u0=0,ar=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=cs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wc(s[a].image)):r.push(Wc(s[a]))}else r=Wc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}var d0=0,Xc=new B,kn=class i extends bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=Pn,a=Vi,o=ri,l=Wn,c=i.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:d0++}),this.uuid=cs(),this.name="",this.source=new ar(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xc).x}get height(){return this.source.getSize(Xc).y}get depth(){return this.source.getSize(Xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){de(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ui:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case Yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ui:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case Yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Bh;kn.DEFAULT_ANISOTROPY=1;var ou=class ou{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],m=l[8],f=l[1],d=l[5],_=l[9],T=l[2],g=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(m-T)<.01&&Math.abs(_-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(m+T)<.1&&Math.abs(_+g)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(c+1)/2,y=(d+1)/2,U=(p+1)/2,D=(h+f)/4,x=(m+T)/4,L=(_+g)/4;return C>y&&C>U?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=D/n,r=x/n):y>U?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=D/s,r=L/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=x/r,s=L/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-_)*(g-_)+(m-T)*(m-T)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(g-_)/S,this.y=(m-T)/S,this.z=(f-h)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Oe(this.x,t.x,e.x),this.y=Oe(this.y,t.y,e.y),this.z=Oe(this.z,t.z,e.z),this.w=Oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Oe(this.x,t,e),this.y=Oe(this.y,t,e),this.z=Oe(this.z,t,e),this.w=Oe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Oe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ou.prototype.isVector4=!0;var tn=ou,$o=class extends bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new kn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ar(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends $o{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},jr=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ko=class extends kn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ml=class Ml{constructor(t,e,n,s,r,a,o,l,c,h,m,f,d,_,T,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,m,f,d,_,T,g)}set(t,e,n,s,r,a,o,l,c,h,m,f,d,_,T,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=m,p[14]=f,p[3]=d,p[7]=_,p[11]=T,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ml().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Vs.setFromMatrixColumn(t,0).length(),r=1/Vs.setFromMatrixColumn(t,1).length(),a=1/Vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*m,_=o*h,T=o*m;e[0]=l*h,e[4]=-l*m,e[8]=c,e[1]=d+_*c,e[5]=f-T*c,e[9]=-o*l,e[2]=T-f*c,e[6]=_+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*m,_=c*h,T=c*m;e[0]=f+T*o,e[4]=_*o-d,e[8]=a*c,e[1]=a*m,e[5]=a*h,e[9]=-o,e[2]=d*o-_,e[6]=T+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*m,_=c*h,T=c*m;e[0]=f-T*o,e[4]=-a*m,e[8]=_+d*o,e[1]=d+_*o,e[5]=a*h,e[9]=T-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*m,_=o*h,T=o*m;e[0]=l*h,e[4]=_*c-d,e[8]=f*c+T,e[1]=l*m,e[5]=T*c+f,e[9]=d*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,_=o*l,T=o*c;e[0]=l*h,e[4]=T-f*m,e[8]=_*m+d,e[1]=m,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*m+_,e[10]=f-T*m}else if(t.order==="XZY"){let f=a*l,d=a*c,_=o*l,T=o*c;e[0]=l*h,e[4]=-m,e[8]=c*h,e[1]=f*m+T,e[5]=a*h,e[9]=d*m-_,e[2]=_*m-d,e[6]=o*h,e[10]=T*m+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(f0,t,p0)}lookAt(t,e,n){let s=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Ji.crossVectors(n,Yn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Ji.crossVectors(n,Yn)),Ji.normalize(),uo.crossVectors(Yn,Ji),s[0]=Ji.x,s[4]=uo.x,s[8]=Yn.x,s[1]=Ji.y,s[5]=uo.y,s[9]=Yn.y,s[2]=Ji.z,s[6]=uo.z,s[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],m=n[5],f=n[9],d=n[13],_=n[2],T=n[6],g=n[10],p=n[14],S=n[3],C=n[7],y=n[11],U=n[15],D=s[0],x=s[4],L=s[8],H=s[12],z=s[1],X=s[5],Q=s[9],ot=s[13],V=s[2],rt=s[6],lt=s[10],it=s[14],wt=s[3],ht=s[7],st=s[11],J=s[15];return r[0]=a*D+o*z+l*V+c*wt,r[4]=a*x+o*X+l*rt+c*ht,r[8]=a*L+o*Q+l*lt+c*st,r[12]=a*H+o*ot+l*it+c*J,r[1]=h*D+m*z+f*V+d*wt,r[5]=h*x+m*X+f*rt+d*ht,r[9]=h*L+m*Q+f*lt+d*st,r[13]=h*H+m*ot+f*it+d*J,r[2]=_*D+T*z+g*V+p*wt,r[6]=_*x+T*X+g*rt+p*ht,r[10]=_*L+T*Q+g*lt+p*st,r[14]=_*H+T*ot+g*it+p*J,r[3]=S*D+C*z+y*V+U*wt,r[7]=S*x+C*X+y*rt+U*ht,r[11]=S*L+C*Q+y*lt+U*st,r[15]=S*H+C*ot+y*it+U*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],m=t[6],f=t[10],d=t[14],_=t[3],T=t[7],g=t[11],p=t[15],S=l*d-c*f,C=o*d-c*m,y=o*f-l*m,U=a*d-c*h,D=a*f-l*h,x=a*m-o*h;return e*(T*S-g*C+p*y)-n*(_*S-g*U+p*D)+s*(_*C-T*U+p*x)-r*(_*y-T*D+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],m=t[9],f=t[10],d=t[11],_=t[12],T=t[13],g=t[14],p=t[15],S=e*o-n*a,C=e*l-s*a,y=e*c-r*a,U=n*l-s*o,D=n*c-r*o,x=s*c-r*l,L=h*T-m*_,H=h*g-f*_,z=h*p-d*_,X=m*g-f*T,Q=m*p-d*T,ot=f*p-d*g,V=S*ot-C*Q+y*X+U*z-D*H+x*L;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let rt=1/V;return t[0]=(o*ot-l*Q+c*X)*rt,t[1]=(s*Q-n*ot-r*X)*rt,t[2]=(T*x-g*D+p*U)*rt,t[3]=(f*D-m*x-d*U)*rt,t[4]=(l*z-a*ot-c*H)*rt,t[5]=(e*ot-s*z+r*H)*rt,t[6]=(g*y-_*x-p*C)*rt,t[7]=(h*x-f*y+d*C)*rt,t[8]=(a*Q-o*z+c*L)*rt,t[9]=(n*z-e*Q-r*L)*rt,t[10]=(_*D-T*y+p*S)*rt,t[11]=(m*y-h*D-d*S)*rt,t[12]=(o*H-a*X-l*L)*rt,t[13]=(e*X-n*H+s*L)*rt,t[14]=(T*C-_*U-g*S)*rt,t[15]=(h*U-m*C+f*S)*rt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,m=o+o,f=r*c,d=r*h,_=r*m,T=a*h,g=a*m,p=o*m,S=l*c,C=l*h,y=l*m,U=n.x,D=n.y,x=n.z;return s[0]=(1-(T+p))*U,s[1]=(d+y)*U,s[2]=(_-C)*U,s[3]=0,s[4]=(d-y)*D,s[5]=(1-(f+p))*D,s[6]=(g+S)*D,s[7]=0,s[8]=(_+C)*x,s[9]=(g-S)*x,s[10]=(1-(f+T))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Vs.set(s[0],s[1],s[2]).length(),o=Vs.set(s[4],s[5],s[6]).length(),l=Vs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),oi.copy(this);let c=1/a,h=1/o,m=1/l;return oi.elements[0]*=c,oi.elements[1]*=c,oi.elements[2]*=c,oi.elements[4]*=h,oi.elements[5]*=h,oi.elements[6]*=h,oi.elements[8]*=m,oi.elements[9]*=m,oi.elements[10]*=m,e.setFromRotationMatrix(oi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=ni,l=!1){let c=this.elements,h=2*r/(e-t),m=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),_,T;if(l)_=r/(a-r),T=a*r/(a-r);else if(o===ni)_=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(o===ir)_=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=m,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ni,l=!1){let c=this.elements,h=2/(e-t),m=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),_,T;if(l)_=1/(a-r),T=a/(a-r);else if(o===ni)_=-2/(a-r),T=-(a+r)/(a-r);else if(o===ir)_=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=m,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=_,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ml.prototype.isMatrix4=!0;var pe=Ml,Vs=new B,oi=new pe,f0=new B(0,0,0),p0=new B(1,1,1),Ji=new B,uo=new B,Yn=new B,sd=new pe,rd=new Tn,vn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],m=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-m,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Oe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rd.setFromEuler(this),this.setFromQuaternion(rd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var ta=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},m0=0,ad=new B,Hs=new Tn,Di=new pe,fo=new B,Ur=new B,g0=new B,_0=new Tn,od=new B(1,0,0),ld=new B(0,1,0),cd=new B(0,0,1),hd={type:"added"},x0={type:"removed"},Ws={type:"childadded",child:null},qc={type:"childremoved",child:null},An=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new B,e=new vn,n=new Tn,s=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new pe},normalMatrix:{value:new Te}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(t,e){return Hs.setFromAxisAngle(t,e),this.quaternion.premultiply(Hs),this}rotateX(t){return this.rotateOnAxis(od,t)}rotateY(t){return this.rotateOnAxis(ld,t)}rotateZ(t){return this.rotateOnAxis(cd,t)}translateOnAxis(t,e){return ad.copy(t).applyQuaternion(this.quaternion),this.position.add(ad.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(od,t)}translateY(t){return this.translateOnAxis(ld,t)}translateZ(t){return this.translateOnAxis(cd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fo.copy(t):fo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Ur,fo,this.up):Di.lookAt(fo,Ur,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Di),this.quaternion.premultiply(Hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(xe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hd),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null):xe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(x0),qc.child=t,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hd),Ws.child=t,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,g0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,_0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),m=a(t.shapes),f=a(t.skeletons),d=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),m.length>0&&(n.shapes=m),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};An.DEFAULT_UP=new B(0,1,0);An.DEFAULT_MATRIX_AUTO_UPDATE=!0;An.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var je=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},v0={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let T of t.hand.values()){let g=e.getJointPose(T,n),p=this._getHandJoint(c,T);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],f=h.position.distanceTo(m.position),d=.02,_=.005;c.inputState.pinching&&f>d+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(v0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new je;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ef={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},po={h:0,s:0,l:0};function Yc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var mt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ge.workingColorSpace){if(t=$h(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Yc(a,r,t+1/3),this.g=Yc(a,r,t),this.b=Yc(a,r,t-1/3)}return Ge.colorSpaceToWorking(this,s),this}setStyle(t,e=Fn){function n(r){r!==void 0&&parseFloat(r)<1&&de("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:de("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);de("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fn){let n=Ef[t.toLowerCase()];return n!==void 0?this.setHex(n,e):de("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Bi(t.r),this.g=Bi(t.g),this.b=Bi(t.b),this}copyLinearToSRGB(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fn){return Ge.workingToColorSpace(Un.copy(this),t),Math.round(Oe(Un.r*255,0,255))*65536+Math.round(Oe(Un.g*255,0,255))*256+Math.round(Oe(Un.b*255,0,255))}getHexString(t=Fn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ge.workingColorSpace){Ge.workingToColorSpace(Un.copy(this),e);let n=Un.r,s=Un.g,r=Un.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=h<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ge.workingColorSpace){return Ge.workingToColorSpace(Un.copy(this),e),t.r=Un.r,t.g=Un.g,t.b=Un.b,t}getStyle(t=Fn){Ge.workingToColorSpace(Un.copy(this),t);let e=Un.r,n=Un.g,s=Un.b;return t!==Fn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(po);let n=qr($i.h,po.h,e),s=qr($i.s,po.s,e),r=qr($i.l,po.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new mt;mt.NAMES=Ef;var ea=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new mt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},na=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},li=new B,Ni=new B,Zc=new B,Ui=new B,Xs=new B,qs=new B,ud=new B,Jc=new B,$c=new B,Kc=new B,Qc=new tn,jc=new tn,th=new tn,ts=class i{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),li.subVectors(t,e),s.cross(li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){li.subVectors(s,e),Ni.subVectors(n,e),Zc.subVectors(t,e);let a=li.dot(li),o=li.dot(Ni),l=li.dot(Zc),c=Ni.dot(Ni),h=Ni.dot(Zc),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let f=1/m,d=(c*l-o*h)*f,_=(a*h-o*l)*f;return r.set(1-d-_,_,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Qc.setScalar(0),jc.setScalar(0),th.setScalar(0),Qc.fromBufferAttribute(t,e),jc.fromBufferAttribute(t,n),th.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Qc,r.x),a.addScaledVector(jc,r.y),a.addScaledVector(th,r.z),a}static isFrontFacing(t,e,n,s){return li.subVectors(n,e),Ni.subVectors(t,e),li.cross(Ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return li.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),li.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Xs.subVectors(s,n),qs.subVectors(r,n),Jc.subVectors(t,n);let l=Xs.dot(Jc),c=qs.dot(Jc);if(l<=0&&c<=0)return e.copy(n);$c.subVectors(t,s);let h=Xs.dot($c),m=qs.dot($c);if(h>=0&&m<=h)return e.copy(s);let f=l*m-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Xs,a);Kc.subVectors(t,r);let d=Xs.dot(Kc),_=qs.dot(Kc);if(_>=0&&d<=_)return e.copy(r);let T=d*c-l*_;if(T<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(qs,o);let g=h*_-d*m;if(g<=0&&m-h>=0&&d-_>=0)return ud.subVectors(r,s),o=(m-h)/(m-h+(d-_)),e.copy(s).addScaledVector(ud,o);let p=1/(g+T+f);return a=T*p,o=f*p,e.copy(n).addScaledVector(Xs,a).addScaledVector(qs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},di=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(t.matrixWorld),this.union(mo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fr),go.subVectors(this.max,Fr),Ys.subVectors(t.a,Fr),Zs.subVectors(t.b,Fr),Js.subVectors(t.c,Fr),Ki.subVectors(Zs,Ys),Qi.subVectors(Js,Zs),gs.subVectors(Ys,Js);let e=[0,-Ki.z,Ki.y,0,-Qi.z,Qi.y,0,-gs.z,gs.y,Ki.z,0,-Ki.x,Qi.z,0,-Qi.x,gs.z,0,-gs.x,-Ki.y,Ki.x,0,-Qi.y,Qi.x,0,-gs.y,gs.x,0];return!eh(e,Ys,Zs,Js,go)||(e=[1,0,0,0,1,0,0,0,1],!eh(e,Ys,Zs,Js,go))?!1:(_o.crossVectors(Ki,Qi),e=[_o.x,_o.y,_o.z],eh(e,Ys,Zs,Js,go))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new B,new B,new B,new B,new B,new B,new B,new B],ci=new B,mo=new di,Ys=new B,Zs=new B,Js=new B,Ki=new B,Qi=new B,gs=new B,Fr=new B,go=new B,_o=new B,_s=new B;function eh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_s.fromArray(i,r);let o=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=t.dot(_s),c=e.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fn=new B,xo=new Nt,y0=0,pn=class extends bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:y0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yf,this.updateRanges=[],this.gpuType=Qn,this.version=0,this._normalizationScale=t!==void 0?Qh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xo.fromBufferAttribute(this,e),xo.applyMatrix3(t),this.setXY(e,xo.x,xo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Tf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Af(t,this.array)}};var ys=class extends pn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ia=class extends pn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ne=class extends pn{constructor(t,e,n){super(new Float32Array(t),e,n)}},M0=new di,Or=new B,nh=new B,fi=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):M0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(nh)),this.expandByPoint(Or.copy(t.center).sub(nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},S0=0,ei=new pe,ih=new An,$s=new B,Zn=new di,Br=new di,bn=new B,We=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yp(t)?ia:ys)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,n){return ei.makeTranslation(t,e,n),this.applyMatrix4(ei),this}scale(t,e,n){return ei.makeScale(t,e,n),this.applyMatrix4(ei),this}lookAt(t){return ih.lookAt(t),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($s).negate(),this.translate($s.x,$s.y,$s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Zn.setFromBufferAttribute(r),this.morphTargetsRelative?(bn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(bn),bn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(bn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Zn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(bn.addVectors(Zn.min,Br.min),Zn.expandByPoint(bn),bn.addVectors(Zn.max,Br.max),Zn.expandByPoint(bn)):(Zn.expandByPoint(Br.min),Zn.expandByPoint(Br.max))}Zn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)bn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(bn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)bn.fromBufferAttribute(o,c),l&&($s.fromBufferAttribute(t,c),bn.add($s)),s=Math.max(s,n.distanceToSquared(bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new pn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let H=0;H<n.count;H++)o[H]=new B,l[H]=new B;let h=new B,m=new B,f=new B,d=new Nt,_=new Nt,T=new Nt,g=new B,p=new B;function S(H,z,X){c[H]=c[z]=c[X]=1,h.fromBufferAttribute(n,H),m.fromBufferAttribute(n,z),f.fromBufferAttribute(n,X),d.fromBufferAttribute(r,H),_.fromBufferAttribute(r,z),T.fromBufferAttribute(r,X),m.sub(h),f.sub(h),_.sub(d),T.sub(d);let Q=1/(_.x*T.y-T.x*_.y);isFinite(Q)&&(g.copy(m).multiplyScalar(T.y).addScaledVector(f,-_.y).multiplyScalar(Q),p.copy(f).multiplyScalar(_.x).addScaledVector(m,-T.x).multiplyScalar(Q),o[H].add(g),o[z].add(g),o[X].add(g),l[H].add(p),l[z].add(p),l[X].add(p))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let H=0,z=C.length;H<z;++H){let X=C[H],Q=X.start,ot=X.count;for(let V=Q,rt=Q+ot;V<rt;V+=3)S(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let y=new B,U=new B,D=new B,x=new B;function L(H){D.fromBufferAttribute(s,H),x.copy(D);let z=o[H];y.copy(z),y.sub(D.multiplyScalar(D.dot(z))).normalize(),U.crossVectors(x,z);let Q=U.dot(l[H])<0?-1:1;a.setXYZW(H,y.x,y.y,y.z,Q)}for(let H=0,z=n.count;H<z;++H)c[H]&&L(H);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new pn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,m=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){let _=t.getX(f+0),T=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,T),a.fromBufferAttribute(e,g),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,T),c.fromBufferAttribute(n,g),o.add(h),l.add(h),c.add(h),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(T,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),m.subVectors(s,r),h.cross(m),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)bn.fromBufferAttribute(t,e),bn.normalize(),t.setXYZ(e,bn.x,bn.y,bn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,m=o.normalized,f=new c.constructor(l.length*h),d=0,_=0;for(let T=0,g=l.length;T<g;T++){o.isInterleavedBufferAttribute?d=l[T]*o.data.stride+o.offset:d=l[T]*h;for(let p=0;p<h;p++)f[_++]=c[d++]}return new pn(f,h,m)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,m=c.length;h<m;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let m=0,f=c.length;m<f;m++){let d=c[m];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],m=r[c];for(let f=0,d=m.length;f<d;f++)h.push(m[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var sh=new B,b0=new B,w0=new Te,hi=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=sh.subVectors(n,e).cross(b0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||w0.getNormalMatrix(t),s=this.coplanarPoint(sh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},T0=0,wi=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=yr,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ph,this.blendDst=Ih,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zo,this.stencilZFail=zo,this.stencilZPass=zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){de(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new hi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Oi=new B,rh=new B,vo=new B,yo=new B,lr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Oi.copy(this.origin).addScaledVector(this.direction,e),Oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){rh.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),yo.copy(this.origin).sub(rh);let r=t.distanceTo(e)*.5,a=-this.direction.dot(vo),o=yo.dot(this.direction),l=-yo.dot(vo),c=yo.lengthSq(),h=Math.abs(1-a*a),m,f,d,_;if(h>0)if(m=a*l-o,f=a*o-l,_=r*h,m>=0)if(f>=-_)if(f<=_){let T=1/h;m*=T,f*=T,d=m*(m+a*f+2*o)+f*(a*m+f+2*l)+c}else f=r,m=Math.max(0,-(a*f+o)),d=-m*m+f*(f+2*l)+c;else f=-r,m=Math.max(0,-(a*f+o)),d=-m*m+f*(f+2*l)+c;else f<=-_?(m=Math.max(0,-(-a*r+o)),f=m>0?-r:Math.min(Math.max(-r,-l),r),d=-m*m+f*(f+2*l)+c):f<=_?(m=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(m=Math.max(0,-(a*r+o)),f=m>0?r:Math.min(Math.max(-r,-l),r),d=-m*m+f*(f+2*l)+c);else f=a>0?-r:r,m=Math.max(0,-(a*f+o)),d=-m*m+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(rh).addScaledVector(vo,f),d}intersectSphere(t,e){if(t.radius<0)return null;Oi.subVectors(t.center,this.origin);let n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,m=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-f.z)*m,l=(t.max.z-f.z)*m):(o=(t.max.z-f.z)*m,l=(t.min.z-f.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Oi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,m=t.x-a.x,f=t.y-a.y,d=t.z-a.z,_=e.x-a.x,T=e.y-a.y,g=e.z-a.z,p=n.x-a.x,S=n.y-a.y,C=n.z-a.z,y=Math.abs(l),U=Math.abs(c),D=Math.abs(h),x,L,H,z,X,Q,ot,V,rt,lt,it,wt;if(y>=U&&y>=D?(H=l,Q=m,rt=_,wt=p,l>=0?(x=c,L=h,z=f,X=d,ot=T,V=g,lt=S,it=C):(x=h,L=c,z=d,X=f,ot=g,V=T,lt=C,it=S)):U>=D?(H=c,Q=f,rt=T,wt=S,c>=0?(x=h,L=l,z=d,X=m,ot=g,V=_,lt=C,it=p):(x=l,L=h,z=m,X=d,ot=_,V=g,lt=p,it=C)):(H=h,Q=d,rt=g,wt=C,h>=0?(x=l,L=c,z=m,X=f,ot=_,V=T,lt=p,it=S):(x=c,L=l,z=f,X=m,ot=T,V=_,lt=S,it=p)),H===0)return null;let ht=x/H,st=L/H,J=1/H,Xt=z-ht*Q,oe=X-st*Q,pt=ot-ht*rt,Ut=V-st*rt,Rt=lt-ht*wt,zt=it-st*wt,Jt=Rt*Ut-zt*pt,he=Xt*zt-oe*Rt,ke=pt*oe-Ut*Xt;if(s){if(Jt<0||he<0||ke<0)return null}else if((Jt<0||he<0||ke<0)&&(Jt>0||he>0||ke>0))return null;let fe=Jt+he+ke;if(fe===0)return null;let Se=J*(Jt*Q+he*rt+ke*wt);return(fe>0?Se<0:Se>0)?null:this.at(Se/fe,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},En=class extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},dd=new pe,xs=new lr,Mo=new fi,fd=new B,So=new B,bo=new B,wo=new B,ah=new B,To=new B,pd=new B,Ao=new B,nn=class extends An{constructor(t=new We,e=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){To.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],m=r[l];h!==0&&(ah.fromBufferAttribute(m,t),a?To.addScaledVector(ah,h):To.addScaledVector(ah.sub(e),h))}e.add(To)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(Mo.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Mo,fd)===null||xs.origin.distanceToSquared(fd)>(t.far-t.near)**2))&&(dd.copy(r).invert(),xs.copy(t.ray).applyMatrix4(dd),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,m=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,T=f.length;_<T;_++){let g=f[_],p=a[g.materialIndex],S=Math.max(g.start,d.start),C=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=S,U=C;y<U;y+=3){let D=o.getX(y),x=o.getX(y+1),L=o.getX(y+2);s=Eo(this,p,t,n,c,h,m,D,x,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),T=Math.min(o.count,d.start+d.count);for(let g=_,p=T;g<p;g+=3){let S=o.getX(g),C=o.getX(g+1),y=o.getX(g+2);s=Eo(this,a,t,n,c,h,m,S,C,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,T=f.length;_<T;_++){let g=f[_],p=a[g.materialIndex],S=Math.max(g.start,d.start),C=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let y=S,U=C;y<U;y+=3){let D=y,x=y+1,L=y+2;s=Eo(this,p,t,n,c,h,m,D,x,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,d.start),T=Math.min(l.count,d.start+d.count);for(let g=_,p=T;g<p;g+=3){let S=g,C=g+1,y=g+2;s=Eo(this,a,t,n,c,h,m,S,C,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function A0(i,t,e,n,s,r,a,o){let l;if(t.side===In?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===os,o),l===null)return null;Ao.copy(o),Ao.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ao);return c<e.near||c>e.far?null:{distance:c,point:Ao.clone(),object:i}}function Eo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,So),i.getVertexPosition(l,bo),i.getVertexPosition(c,wo);let h=A0(i,t,e,n,So,bo,wo,pd);if(h){let m=new B;ts.getBarycoord(pd,So,bo,wo,m),s&&(h.uv=ts.getInterpolatedAttribute(s,o,l,c,m,new Nt)),r&&(h.uv1=ts.getInterpolatedAttribute(r,o,l,c,m,new Nt)),a&&(h.normal=ts.getInterpolatedAttribute(a,o,l,c,m,new B),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new B,materialIndex:0};ts.getNormal(So,bo,wo,f.normal),h.face=f,h.barycoord=m}return h}var zr=new tn,md=new tn,gd=new tn,E0=new tn,_d=new pe,Ro=new B,oh=new fi,xd=new pe,lh=new lr,cr=class extends nn{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ph,this.bindMatrix=new pe,this.bindMatrixInverse=new pe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new di),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ro),this.boundingBox.expandByPoint(Ro)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new fi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Ro),this.boundingSphere.expandByPoint(Ro)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oh.copy(this.boundingSphere),oh.applyMatrix4(s),t.ray.intersectsSphere(oh)!==!1&&(xd.copy(s).invert(),lh.copy(t.ray).applyMatrix4(xd),!(this.boundingBox!==null&&lh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,lh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new tn,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ph?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===hf?this.bindMatrixInverse.copy(this.bindMatrix).invert():de("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;md.fromBufferAttribute(s.attributes.skinIndex,t),gd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(zr.copy(e),e.set(0,0,0,0)):(zr.set(e.x,e.y,e.z,1),e.set(0,0,0)),zr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=gd.getComponent(r);if(a!==0){let o=md.getComponent(r);_d.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(E0.copy(zr).applyMatrix4(_d),a)}}return e.isVector4&&(e.w=zr.w),e.applyMatrix4(this.bindMatrixInverse)}},hr=class extends An{constructor(){super(),this.isBone=!0,this.type="Bone"}},es=class extends kn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=wn,h=wn,m,f){super(null,a,o,l,c,h,s,r,m,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vd=new pe,R0=new pe,sa=class i{constructor(t=[],e=[]){this.uuid=cs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){de("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new pe)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new pe;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:R0;vd.multiplyMatrices(o,e[r]),vd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new es(e,t,t,ri,Qn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(de("Skeleton: No bone found with UUID:",r),a=new hr),this.bones.push(a),this.boneInverses.push(new pe().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},ra=class extends pn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ks=new pe,yd=new pe,Co=[],Md=new di,C0=new pe,kr=new nn,Gr=new fi,Rn=class extends nn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ra(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,C0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),Md.copy(t.boundingBox).applyMatrix4(Ks),this.boundingBox.union(Md)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ks),Gr.copy(t.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gr.copy(this.boundingSphere),Gr.applyMatrix4(n),t.ray.intersectsSphere(Gr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ks),yd.multiplyMatrices(n,Ks),kr.matrixWorld=yd,kr.raycast(t,Co);for(let a=0,o=Co.length;a<o;a++){let l=Co[a];l.instanceId=r,l.object=this,e.push(l)}Co.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new es(new Float32Array(s*this.count),s,this.count,br,Qn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vs=new fi,P0=new Nt(.5,.5),Po=new B,Ti=class{constructor(t=new hi,e=new hi,n=new hi,s=new hi,r=new hi,a=new hi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ni,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],m=r[5],f=r[6],d=r[7],_=r[8],T=r[9],g=r[10],p=r[11],S=r[12],C=r[13],y=r[14],U=r[15];if(s[0].setComponents(c-a,d-h,p-_,U-S).normalize(),s[1].setComponents(c+a,d+h,p+_,U+S).normalize(),s[2].setComponents(c+o,d+m,p+T,U+C).normalize(),s[3].setComponents(c-o,d-m,p-T,U-C).normalize(),n)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(c-l,d-f,p-g,U-y).normalize();else if(s[4].setComponents(c-l,d-f,p-g,U-y).normalize(),e===ni)s[5].setComponents(c+l,d+f,p+g,U+y).normalize();else if(e===ir)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){vs.center.set(0,0,0);let e=P0.distanceTo(t.center);return vs.radius=.7071067811865476+e,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Po.x=s.normal.x>0?t.max.x:t.min.x,Po.y=s.normal.y>0?t.max.y:t.min.y,Po.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Po)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sd=new pe,Qo=class i{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Sd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ti),n[s].setFromProjectionMatrix(Sd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ti),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ur=class extends wi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},jo=new B,tl=new B,bd=new pe,Vr=new lr,Io=new fi,ch=new B,wd=new B,el=class extends An{constructor(t=new We,e=new ur){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)jo.fromBufferAttribute(e,s-1),tl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=jo.distanceTo(tl);t.setAttribute("lineDistance",new ne(n,1))}else de("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(s),Io.radius+=r,t.ray.intersectsSphere(Io)===!1)return;bd.copy(s).invert(),Vr.copy(t.ray).applyMatrix4(bd);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),_=Math.min(h.count,a.start+a.count);for(let T=d,g=_-1;T<g;T+=c){let p=h.getX(T),S=h.getX(T+1),C=Lo(this,t,Vr,l,p,S,T);C&&e.push(C)}if(this.isLineLoop){let T=h.getX(_-1),g=h.getX(d),p=Lo(this,t,Vr,l,T,g,_-1);p&&e.push(p)}}else{let d=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let T=d,g=_-1;T<g;T+=c){let p=Lo(this,t,Vr,l,T,T+1,T);p&&e.push(p)}if(this.isLineLoop){let T=Lo(this,t,Vr,l,_-1,d,_-1);T&&e.push(T)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lo(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(jo.fromBufferAttribute(o,s),tl.fromBufferAttribute(o,r),e.distanceSqToSegment(jo,tl,ch,wd)>n)return;ch.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ch);if(!(c<t.near||c>t.far))return{distance:c,point:wd.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Td=new B,Ad=new B,aa=class extends el{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Td.fromBufferAttribute(e,s),Ad.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Td.distanceTo(Ad);t.setAttribute("lineDistance",new ne(n,1))}else de("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var oa=class extends kn{constructor(t=[],e=As,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},dr=class extends kn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends kn{constructor(t,e,n=mi,s,r,a,o=wn,l=wn,c,h=zi,m=1){if(h!==zi&&h!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:m};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ar(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},la=class extends ki{constructor(t,e=mi,n=As,s,r,a=wn,o=wn,l,c=zi){let h={width:t,height:t,depth:1},m=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ca=class extends kn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Re=class i extends We{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],m=[],f=0,d=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(m,2));function _(T,g,p,S,C,y,U,D,x,L,H){let z=y/x,X=U/L,Q=y/2,ot=U/2,V=D/2,rt=x+1,lt=L+1,it=0,wt=0,ht=new B;for(let st=0;st<lt;st++){let J=st*X-ot;for(let Xt=0;Xt<rt;Xt++){let oe=Xt*z-Q;ht[T]=oe*S,ht[g]=J*C,ht[p]=V,c.push(ht.x,ht.y,ht.z),ht[T]=0,ht[g]=0,ht[p]=D>0?1:-1,h.push(ht.x,ht.y,ht.z),m.push(Xt/x),m.push(1-st/L),it+=1}}for(let st=0;st<L;st++)for(let J=0;J<x;J++){let Xt=f+J+rt*st,oe=f+J+rt*(st+1),pt=f+(J+1)+rt*(st+1),Ut=f+(J+1)+rt*st;l.push(Xt,oe,Ut),l.push(oe,pt,Ut),wt+=6}o.addGroup(d,wt,H),d+=wt,f+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},fr=class i extends We{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,m=Math.PI/2*t,f=e,d=2*m+f,_=n*2+r,T=s+1,g=new B,p=new B;for(let S=0;S<=_;S++){let C=0,y=0,U=0,D=0;if(S<=n){let H=S/n,z=H*Math.PI/2;y=-h-t*Math.cos(z),U=t*Math.sin(z),D=-t*Math.cos(z),C=H*m}else if(S<=n+r){let H=(S-n)/r;y=-h+H*e,U=t,D=0,C=m+H*f}else{let H=(S-n-r)/n,z=H*Math.PI/2;y=h+t*Math.sin(z),U=t*Math.cos(z),D=t*Math.sin(z),C=m+f+H*m}let x=Math.max(0,Math.min(1,C/d)),L=0;S===0?L=.5/s:S===_&&(L=-.5/s);for(let H=0;H<=s;H++){let z=H/s,X=z*Math.PI*2,Q=Math.sin(X),ot=Math.cos(X);p.x=-U*ot,p.y=y,p.z=U*Q,o.push(p.x,p.y,p.z),g.set(-U*ot,D,U*Q),g.normalize(),l.push(g.x,g.y,g.z),c.push(z+L,x)}if(S>0){let H=(S-1)*T;for(let z=0;z<s;z++){let X=H+z,Q=H+z+1,ot=S*T+z,V=S*T+z+1;a.push(X,Q,ot),a.push(Q,V,ot)}}}this.setIndex(a),this.setAttribute("position",new ne(o,3)),this.setAttribute("normal",new ne(l,3)),this.setAttribute("uv",new ne(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},ha=class i extends We{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new B,h=new Nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,f=3;m<=e;m++,f+=3){let d=n+m/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("normal",new ne(o,3)),this.setAttribute("uv",new ne(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Me=class i extends We{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],m=[],f=[],d=[],_=0,T=[],g=n/2,p=0;S(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(d,2));function S(){let y=new B,U=new B,D=0,x=(e-t)/n;for(let L=0;L<=r;L++){let H=[],z=L/r,X=z*(e-t)+t;for(let Q=0;Q<=s;Q++){let ot=Q/s,V=ot*l+o,rt=Math.sin(V),lt=Math.cos(V);U.x=X*rt,U.y=-z*n+g,U.z=X*lt,m.push(U.x,U.y,U.z),y.set(rt,x,lt).normalize(),f.push(y.x,y.y,y.z),d.push(ot,1-z),H.push(_++)}T.push(H)}for(let L=0;L<s;L++)for(let H=0;H<r;H++){let z=T[H][L],X=T[H+1][L],Q=T[H+1][L+1],ot=T[H][L+1];(t>0||H!==0)&&(h.push(z,X,ot),D+=3),(e>0||H!==r-1)&&(h.push(X,Q,ot),D+=3)}c.addGroup(p,D,0),p+=D}function C(y){let U=_,D=new Nt,x=new B,L=0,H=y===!0?t:e,z=y===!0?1:-1;for(let Q=1;Q<=s;Q++)m.push(0,g*z,0),f.push(0,z,0),d.push(.5,.5),_++;let X=_;for(let Q=0;Q<=s;Q++){let V=Q/s*l+o,rt=Math.cos(V),lt=Math.sin(V);x.x=H*lt,x.y=g*z,x.z=H*rt,m.push(x.x,x.y,x.z),f.push(0,z,0),D.x=rt*.5+.5,D.y=lt*.5*z+.5,d.push(D.x,D.y),_++}for(let Q=0;Q<s;Q++){let ot=U+Q,V=X+Q;y===!0?h.push(V,V+1,ot):h.push(V+1,V,ot),L+=3}c.addGroup(p,L,y===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ai=class i extends Me{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pr=class i extends We{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ne(r,3)),this.setAttribute("normal",new ne(r.slice(),3)),this.setAttribute("uv",new ne(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){let C=new B,y=new B,U=new B;for(let D=0;D<e.length;D+=3)d(e[D+0],C),d(e[D+1],y),d(e[D+2],U),l(C,y,U,S)}function l(S,C,y,U){let D=U+1,x=[];for(let L=0;L<=D;L++){x[L]=[];let H=S.clone().lerp(y,L/D),z=C.clone().lerp(y,L/D),X=D-L;for(let Q=0;Q<=X;Q++)Q===0&&L===D?x[L][Q]=H:x[L][Q]=H.clone().lerp(z,Q/X)}for(let L=0;L<D;L++)for(let H=0;H<2*(D-L)-1;H++){let z=Math.floor(H/2);H%2===0?(f(x[L][z+1]),f(x[L+1][z]),f(x[L][z])):(f(x[L][z+1]),f(x[L+1][z+1]),f(x[L+1][z]))}}function c(S){let C=new B;for(let y=0;y<r.length;y+=3)C.x=r[y+0],C.y=r[y+1],C.z=r[y+2],C.normalize().multiplyScalar(S),r[y+0]=C.x,r[y+1]=C.y,r[y+2]=C.z}function h(){let S=new B;for(let C=0;C<r.length;C+=3){S.x=r[C+0],S.y=r[C+1],S.z=r[C+2];let y=g(S)/2/Math.PI+.5,U=p(S)/Math.PI+.5;a.push(y,1-U)}_(),m()}function m(){for(let S=0;S<a.length;S+=6){let C=a[S+0],y=a[S+2],U=a[S+4],D=Math.max(C,y,U),x=Math.min(C,y,U);D>.9&&x<.1&&(C<.2&&(a[S+0]+=1),y<.2&&(a[S+2]+=1),U<.2&&(a[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,C){let y=S*3;C.x=t[y+0],C.y=t[y+1],C.z=t[y+2]}function _(){let S=new B,C=new B,y=new B,U=new B,D=new Nt,x=new Nt,L=new Nt;for(let H=0,z=0;H<r.length;H+=9,z+=6){S.set(r[H+0],r[H+1],r[H+2]),C.set(r[H+3],r[H+4],r[H+5]),y.set(r[H+6],r[H+7],r[H+8]),D.set(a[z+0],a[z+1]),x.set(a[z+2],a[z+3]),L.set(a[z+4],a[z+5]),U.copy(S).add(C).add(y).divideScalar(3);let X=g(U);T(D,z+0,S,X),T(x,z+2,C,X),T(L,z+4,y,X)}}function T(S,C,y,U){U<0&&S.x===1&&(a[C]=S.x-1),y.x===0&&y.z===0&&(a[C]=U/2/Math.PI+.5)}function g(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}},ua=class i extends pr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){de("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Nt:new B);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,s=[],r=[],a=[],o=new B,l=new pe;for(let d=0;d<=t;d++){let _=d/t;s[d]=this.getTangentAt(_,new B)}r[0]=new B,a[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),m=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let _=Math.acos(Oe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,_))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Oe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let _=1;_<=t;_++)r[_].applyMatrix4(l.makeRotationAxis(s[_],d*_)),a[_].crossVectors(s[_],r[_])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},mr=class extends $n{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Nt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),m=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*m+this.aX,c=f*m+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nl=class extends mr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function jh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,m){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+m)+(l-o)/m;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Ed=new B,Rd=new B,hh=new jh,uh=new jh,dh=new jh,ns=class extends $n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new B){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Rd.subVectors(s[0],s[1]).add(s[0]),c=Rd);let m=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ed.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ed),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,_=Math.pow(c.distanceToSquared(m),d),T=Math.pow(m.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);T<1e-4&&(T=1),_<1e-4&&(_=T),g<1e-4&&(g=T),hh.initNonuniformCatmullRom(c.x,m.x,f.x,h.x,_,T,g),uh.initNonuniformCatmullRom(c.y,m.y,f.y,h.y,_,T,g),dh.initNonuniformCatmullRom(c.z,m.z,f.z,h.z,_,T,g)}else this.curveType==="catmullrom"&&(hh.initCatmullRom(c.x,m.x,f.x,h.x,this.tension),uh.initCatmullRom(c.y,m.y,f.y,h.y,this.tension),dh.initCatmullRom(c.z,m.z,f.z,h.z,this.tension));return n.set(hh.calc(l),uh.calc(l),dh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function I0(i,t){let e=1-i;return e*e*t}function L0(i,t){return 2*(1-i)*i*t}function D0(i,t){return i*i*t}function Yr(i,t,e,n){return I0(i,t)+L0(i,e)+D0(i,n)}function N0(i,t){let e=1-i;return e*e*e*t}function U0(i,t){let e=1-i;return 3*e*e*i*t}function F0(i,t){return 3*(1-i)*i*i*t}function O0(i,t){return i*i*i*t}function Zr(i,t,e,n,s){return N0(i,t)+U0(i,e)+F0(i,n)+O0(i,s)}var da=class extends $n{constructor(t=new Nt,e=new Nt,n=new Nt,s=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(t,s.x,r.x,a.x,o.x),Zr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},il=class extends $n{constructor(t=new B,e=new B,n=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zr(t,s.x,r.x,a.x,o.x),Zr(t,s.y,r.y,a.y,o.y),Zr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fa=class extends $n{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},sl=class extends $n{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends $n{constructor(t=new Nt,e=new Nt,n=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Yr(t,s.x,r.x,a.x),Yr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ma=class extends $n{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Yr(t,s.x,r.x,a.x),Yr(t,s.y,r.y,a.y),Yr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ga=class extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(Cd(o,l.x,c.x,h.x,m.x),Cd(o,l.y,c.y,h.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Nt().fromArray(s))}return this}},rl=Object.freeze({__proto__:null,ArcCurve:nl,CatmullRomCurve3:ns,CubicBezierCurve:da,CubicBezierCurve3:il,EllipseCurve:mr,LineCurve:fa,LineCurve3:sl,QuadraticBezierCurve:pa,QuadraticBezierCurve3:ma,SplineCurve:ga}),al=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new rl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_a=class extends al{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new fa(this.currentPoint.clone(),new Nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new pa(this.currentPoint.clone(),new Nt(t,e),new Nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new da(this.currentPoint.clone(),new Nt(t,e),new Nt(n,s),new Nt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ga(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new mr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ii=class extends _a{constructor(t){super(t),this.uuid=cs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new _a().fromJSON(s))}return this}};function B0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Rf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=H0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,m=l;for(let f=e;f<s;f+=e){let d=i[f],_=i[f+1];d<o&&(o=d),_<l&&(l=_),d>h&&(h=d),_>m&&(m=_)}c=Math.max(h-o,m-l),c=c!==0?32767/c:0}return xa(r,a,e,o,l,c,0),a}function Rf(i,t,e,n,s){let r;if(s===tm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Pd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Pd(a/n|0,i[a],i[a+1],r);return r&&gr(r,r.next)&&(ya(r),r=r.next),r}function Ms(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(gr(e,e.next)||on(e.prev,e,e.next)===0)){if(ya(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function xa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Z0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?k0(i,n,s,r):z0(i)){t.push(l.i,i.i,c.i),ya(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=G0(Ms(i),t),xa(i,t,e,n,s,r,2)):a===2&&V0(i,t,e,n,s,r):xa(Ms(i),t,e,n,s,r,1);break}}}function z0(i){let t=i.prev,e=i,n=i.next;if(on(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),m=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),_=n.next;for(;_!==t;){if(_.x>=h&&_.x<=f&&_.y>=m&&_.y<=d&&Hr(s,o,r,l,a,c,_.x,_.y)&&on(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function k0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(on(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,m=r.y,f=a.y,d=Math.min(o,l,c),_=Math.min(h,m,f),T=Math.max(o,l,c),g=Math.max(h,m,f),p=vh(d,_,t,e,n),S=vh(T,g,t,e,n),C=i.prevZ,y=i.nextZ;for(;C&&C.z>=p&&y&&y.z<=S;){if(C.x>=d&&C.x<=T&&C.y>=_&&C.y<=g&&C!==s&&C!==a&&Hr(o,h,l,m,c,f,C.x,C.y)&&on(C.prev,C,C.next)>=0||(C=C.prevZ,y.x>=d&&y.x<=T&&y.y>=_&&y.y<=g&&y!==s&&y!==a&&Hr(o,h,l,m,c,f,y.x,y.y)&&on(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;C&&C.z>=p;){if(C.x>=d&&C.x<=T&&C.y>=_&&C.y<=g&&C!==s&&C!==a&&Hr(o,h,l,m,c,f,C.x,C.y)&&on(C.prev,C,C.next)>=0)return!1;C=C.prevZ}for(;y&&y.z<=S;){if(y.x>=d&&y.x<=T&&y.y>=_&&y.y<=g&&y!==s&&y!==a&&Hr(o,h,l,m,c,f,y.x,y.y)&&on(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function G0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!gr(n,s)&&Pf(n,e,e.next,s)&&va(n,s)&&va(s,n)&&(t.push(n.i,e.i,s.i),ya(e),ya(e.next),e=i=s),e=e.next}while(e!==i);return Ms(e)}function V0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&K0(a,o)){let l=If(a,o);a=Ms(a,a.next),l=Ms(l,l.next),xa(a,t,e,n,s,r,0),xa(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function H0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Rf(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push($0(c))}s.sort(W0);for(let r=0;r<s.length;r++)e=X0(s[r],e);return e}function W0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function X0(i,t){let e=q0(i,t);if(!e)return t;let n=If(e,i);return Ms(n,n.next),Ms(e,e.next)}function q0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(gr(i,e))return e;do{if(gr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,a=e.x<e.next.x?e:e.next,m===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Cf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);va(e,i)&&(m<h||m===h&&(e.x>a.x||e.x===a.x&&Y0(a,e)))&&(a=e,h=m)}e=e.next}while(e!==o);return a}function Y0(i,t){return on(i.prev,i,t.prev)<0&&on(t.next,i,i.next)<0}function Z0(i,t,e,n){let s=i;do s.z===0&&(s.z=vh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,J0(s)}function J0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function vh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Cf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Hr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Cf(i,t,e,n,s,r,a,o)}function K0(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Q0(i,t)&&(va(i,t)&&va(t,i)&&j0(i,t)&&(on(i.prev,i,t.prev)||on(i,t.prev,t))||gr(i,t)&&on(i.prev,i,i.next)>0&&on(t.prev,t,t.next)>0)}function on(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function gr(i,t){return i.x===t.x&&i.y===t.y}function Pf(i,t,e,n){let s=No(on(i,t,e)),r=No(on(i,t,n)),a=No(on(e,n,i)),o=No(on(e,n,t));return!!(s!==r&&a!==o||s===0&&Do(i,e,t)||r===0&&Do(i,n,t)||a===0&&Do(e,i,n)||o===0&&Do(e,t,n))}function Do(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function No(i){return i>0?1:i<0?-1:0}function Q0(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Pf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function va(i,t){return on(i.prev,i,i.next)<0?on(i,t,i.next)>=0&&on(i,i.prev,t)>=0:on(i,t,i.prev)<0||on(i,i.next,t)<0}function j0(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function If(i,t){let e=yh(i.i,i.x,i.y),n=yh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Pd(i,t,e,n){let s=yh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ya(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function tm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Mh=class{static triangulate(t,e,n=2){return B0(t,e,n)}},Si=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Id(t),Ld(n,t);let a=t.length;e.forEach(Id);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ld(n,e[l]);let o=Mh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Id(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ld(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Gi=class i extends We{constructor(t=new ii([new Nt(.5,.5),new Nt(-.5,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ne(s,3)),this.setAttribute("uv",new ne(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,_=e.bevelSize!==void 0?e.bevelSize:d-.1,T=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:em,C,y=!1,U,D,x,L;if(p){C=p.getSpacedPoints(h),y=!0,f=!1;let St=p.isCatmullRomCurve3?p.closed:!1;U=p.computeFrenetFrames(h,St),D=new B,x=new B,L=new B}f||(g=0,d=0,_=0,T=0);let H=o.extractPoints(c),z=H.shape,X=H.holes;if(!Si.isClockWise(z)){z=z.reverse();for(let St=0,Gt=X.length;St<Gt;St++){let kt=X[St];Si.isClockWise(kt)&&(X[St]=kt.reverse())}}function ot(St){let kt=10000000000000001e-36,te=St[0];for(let qt=1;qt<=St.length;qt++){let be=qt%St.length,le=St[be],Ne=le.x-te.x,Ce=le.y-te.y,Ve=Ne*Ne+Ce*Ce,Z=Math.max(Math.abs(le.x),Math.abs(le.y),Math.abs(te.x),Math.abs(te.y)),ln=kt*Z*Z;if(Ve<=ln){St.splice(be,1),qt--;continue}te=le}}ot(z),X.forEach(ot);let V=X.length,rt=z;for(let St=0;St<V;St++){let Gt=X[St];z=z.concat(Gt)}function lt(St,Gt,kt){return Gt||xe("ExtrudeGeometry: vec does not exist"),St.clone().addScaledVector(Gt,kt)}let it=z.length;function wt(St,Gt,kt){let te,qt,be,le=St.x-Gt.x,Ne=St.y-Gt.y,Ce=kt.x-St.x,Ve=kt.y-St.y,Z=le*le+Ne*Ne,ln=le*Ve-Ne*Ce;if(Math.abs(ln)>Number.EPSILON){let ge=Math.sqrt(Z),Xe=Math.sqrt(Ce*Ce+Ve*Ve),Ht=Gt.x-Ne/ge,rn=Gt.y+le/ge,ue=kt.x-Ve/Xe,_e=kt.y+Ce/Xe,F=((ue-Ht)*Ve-(_e-rn)*Ce)/(le*Ve-Ne*Ce);te=Ht+le*F-St.x,qt=rn+Ne*F-St.y;let A=te*te+qt*qt;if(A<=2)return new Nt(te,qt);be=Math.sqrt(A/2)}else{let ge=!1;le>Number.EPSILON?Ce>Number.EPSILON&&(ge=!0):le<-Number.EPSILON?Ce<-Number.EPSILON&&(ge=!0):Math.sign(Ne)===Math.sign(Ve)&&(ge=!0),ge?(te=-Ne,qt=le,be=Math.sqrt(Z)):(te=le,qt=Ne,be=Math.sqrt(Z/2))}return new Nt(te/be,qt/be)}let ht=[];for(let St=0,Gt=rt.length,kt=Gt-1,te=St+1;St<Gt;St++,kt++,te++)kt===Gt&&(kt=0),te===Gt&&(te=0),ht[St]=wt(rt[St],rt[kt],rt[te]);let st=[],J,Xt=ht.concat();for(let St=0,Gt=V;St<Gt;St++){let kt=X[St];J=[];for(let te=0,qt=kt.length,be=qt-1,le=te+1;te<qt;te++,be++,le++)be===qt&&(be=0),le===qt&&(le=0),J[te]=wt(kt[te],kt[be],kt[le]);st.push(J),Xt=Xt.concat(J)}let oe;if(g===0)oe=Si.triangulateShape(rt,X);else{let St=[],Gt=[];for(let kt=0;kt<g;kt++){let te=kt/g,qt=d*Math.cos(te*Math.PI/2),be=_*Math.sin(te*Math.PI/2)+T;for(let le=0,Ne=rt.length;le<Ne;le++){let Ce=lt(rt[le],ht[le],be);he(Ce.x,Ce.y,-qt),te===0&&St.push(Ce)}for(let le=0,Ne=V;le<Ne;le++){let Ce=X[le];J=st[le];let Ve=[];for(let Z=0,ln=Ce.length;Z<ln;Z++){let ge=lt(Ce[Z],J[Z],be);he(ge.x,ge.y,-qt),te===0&&Ve.push(ge)}te===0&&Gt.push(Ve)}}oe=Si.triangulateShape(St,Gt)}let pt=oe.length,Ut=_+T;for(let St=0;St<it;St++){let Gt=f?lt(z[St],Xt[St],Ut):z[St];y?(x.copy(U.normals[0]).multiplyScalar(Gt.x),D.copy(U.binormals[0]).multiplyScalar(Gt.y),L.copy(C[0]).add(x).add(D),he(L.x,L.y,L.z)):he(Gt.x,Gt.y,0)}for(let St=1;St<=h;St++)for(let Gt=0;Gt<it;Gt++){let kt=f?lt(z[Gt],Xt[Gt],Ut):z[Gt];y?(x.copy(U.normals[St]).multiplyScalar(kt.x),D.copy(U.binormals[St]).multiplyScalar(kt.y),L.copy(C[St]).add(x).add(D),he(L.x,L.y,L.z)):he(kt.x,kt.y,m/h*St)}for(let St=g-1;St>=0;St--){let Gt=St/g,kt=d*Math.cos(Gt*Math.PI/2),te=_*Math.sin(Gt*Math.PI/2)+T;for(let qt=0,be=rt.length;qt<be;qt++){let le=lt(rt[qt],ht[qt],te);he(le.x,le.y,m+kt)}for(let qt=0,be=X.length;qt<be;qt++){let le=X[qt];J=st[qt];for(let Ne=0,Ce=le.length;Ne<Ce;Ne++){let Ve=lt(le[Ne],J[Ne],te);y?he(Ve.x,Ve.y+C[h-1].y,C[h-1].x+kt):he(Ve.x,Ve.y,m+kt)}}}Rt(),zt();function Rt(){let St=s.length/3;if(f){let Gt=0,kt=it*Gt;for(let te=0;te<pt;te++){let qt=oe[te];ke(qt[2]+kt,qt[1]+kt,qt[0]+kt)}Gt=h+g*2,kt=it*Gt;for(let te=0;te<pt;te++){let qt=oe[te];ke(qt[0]+kt,qt[1]+kt,qt[2]+kt)}}else{for(let Gt=0;Gt<pt;Gt++){let kt=oe[Gt];ke(kt[2],kt[1],kt[0])}for(let Gt=0;Gt<pt;Gt++){let kt=oe[Gt];ke(kt[0]+it*h,kt[1]+it*h,kt[2]+it*h)}}n.addGroup(St,s.length/3-St,0)}function zt(){let St=s.length/3,Gt=0;Jt(rt,Gt),Gt+=rt.length;for(let kt=0,te=X.length;kt<te;kt++){let qt=X[kt];Jt(qt,Gt),Gt+=qt.length}n.addGroup(St,s.length/3-St,1)}function Jt(St,Gt){let kt=St.length;for(;--kt>=0;){let te=kt,qt=kt-1;qt<0&&(qt=St.length-1);for(let be=0,le=h+g*2;be<le;be++){let Ne=it*be,Ce=it*(be+1),Ve=Gt+te+Ne,Z=Gt+qt+Ne,ln=Gt+qt+Ce,ge=Gt+te+Ce;fe(Ve,Z,ln,ge)}}}function he(St,Gt,kt){l.push(St),l.push(Gt),l.push(kt)}function ke(St,Gt,kt){Se(St),Se(Gt),Se(kt);let te=s.length/3,qt=S.generateTopUV(n,s,te-3,te-2,te-1);Le(qt[0]),Le(qt[1]),Le(qt[2])}function fe(St,Gt,kt,te){Se(St),Se(Gt),Se(te),Se(Gt),Se(kt),Se(te);let qt=s.length/3,be=S.generateSideWallUV(n,s,qt-6,qt-3,qt-2,qt-1);Le(be[0]),Le(be[1]),Le(be[3]),Le(be[1]),Le(be[2]),Le(be[3])}function Se(St){s.push(l[St*3+0]),s.push(l[St*3+1]),s.push(l[St*3+2])}function Le(St){r.push(St.x),r.push(St.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return nm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new rl[s.type]().fromJSON(s)),new i(n,t.options)}},em={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Nt(r,a),new Nt(o,l),new Nt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],m=t[n*3+2],f=t[s*3],d=t[s*3+1],_=t[s*3+2],T=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Nt(a,1-l),new Nt(c,1-m),new Nt(f,1-_),new Nt(T,1-p)]:[new Nt(o,1-l),new Nt(h,1-m),new Nt(d,1-_),new Nt(g,1-p)]}};function nm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var is=class i extends pr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ma=class i extends We{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Oe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,m=new B,f=new Nt,d=new B,_=new B,T=new B,g=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-g,d.z=p*0,T.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:T.normalize(),l.push(T.x,T.y,T.z);break;default:g=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-g,d.z=p*0,_.copy(d),d.x+=T.x,d.y+=T.y,d.z+=T.z,d.normalize(),l.push(d.x,d.y,d.z),T.copy(_)}for(let S=0;S<=e;S++){let C=n+S*h*s,y=Math.sin(C),U=Math.cos(C);for(let D=0;D<=t.length-1;D++){m.x=t[D].x*y,m.y=t[D].y,m.z=t[D].x*U,a.push(m.x,m.y,m.z),f.x=S/e,f.y=D/(t.length-1),o.push(f.x,f.y);let x=l[3*D+0]*y,L=l[3*D+1],H=l[3*D+0]*U;c.push(x,L,H)}}for(let S=0;S<e;S++)for(let C=0;C<t.length-1;C++){let y=C+S*t.length,U=y,D=y+t.length,x=y+t.length+1,L=y+1;r.push(U,D,L),r.push(x,L,D)}this.setIndex(r),this.setAttribute("position",new ne(a,3)),this.setAttribute("uv",new ne(o,2)),this.setAttribute("normal",new ne(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Sa=class i extends pr{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},mn=class i extends We{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,m=t/o,f=e/l,d=[],_=[],T=[],g=[];for(let p=0;p<h;p++){let S=p*f-a;for(let C=0;C<c;C++){let y=C*m-r;_.push(y,-S,0),T.push(0,0,1),g.push(C/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){let C=S+c*p,y=S+c*(p+1),U=S+1+c*(p+1),D=S+1+c*p;d.push(C,y,D),d.push(y,U,D)}this.setIndex(d),this.setAttribute("position",new ne(_,3)),this.setAttribute("normal",new ne(T,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},ba=class i extends We{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],m=t,f=(e-t)/s,d=new B,_=new Nt;for(let T=0;T<=s;T++){for(let g=0;g<=n;g++){let p=r+g/n*a;d.x=m*Math.cos(p),d.y=m*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),_.x=(d.x/e+1)/2,_.y=(d.y/e+1)/2,h.push(_.x,_.y)}m+=f}for(let T=0;T<s;T++){let g=T*(n+1);for(let p=0;p<n;p++){let S=p+g,C=S,y=S+n+1,U=S+n+2,D=S+1;o.push(C,y,D),o.push(y,U,D)}}this.setIndex(o),this.setAttribute("position",new ne(l,3)),this.setAttribute("normal",new ne(c,3)),this.setAttribute("uv",new ne(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},wa=class i extends We{constructor(t=new ii([new Nt(0,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new ne(s,3)),this.setAttribute("normal",new ne(r,3)),this.setAttribute("uv",new ne(a,2));function c(h){let m=s.length/3,f=h.extractPoints(e),d=f.shape,_=f.holes;Si.isClockWise(d)===!1&&(d=d.reverse());for(let g=0,p=_.length;g<p;g++){let S=_[g];Si.isClockWise(S)===!0&&(_[g]=S.reverse())}let T=Si.triangulateShape(d,_);for(let g=0,p=_.length;g<p;g++){let S=_[g];d=d.concat(S)}for(let g=0,p=d.length;g<p;g++){let S=d[g];s.push(S.x,S.y,0),r.push(0,0,1),a.push(S.x,S.y)}for(let g=0,p=T.length;g<p;g++){let S=T[g],C=S[0]+m,y=S[1]+m,U=S[2]+m;n.push(C,y,U),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return im(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function im(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Ei=class i extends We{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],m=new B,f=new B,d=[],_=[],T=[],g=[];for(let p=0;p<=n;p++){let S=[],C=p/n,y=a+C*o,U=t*Math.cos(y),D=Math.sqrt(t*t-U*U),x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let L=0;L<=e;L++){let H=L/e,z=s+H*r;m.x=-D*Math.cos(z),m.y=U,m.z=D*Math.sin(z),_.push(m.x,m.y,m.z),f.copy(m).normalize(),T.push(f.x,f.y,f.z),g.push(H+x,1-C),S.push(c++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){let C=h[p][S+1],y=h[p][S],U=h[p+1][S],D=h[p+1][S+1];(p!==0||a>0)&&d.push(C,y,D),(p!==n-1||l<Math.PI)&&d.push(y,U,D)}this.setIndex(d),this.setAttribute("position",new ne(_,3)),this.setAttribute("normal",new ne(T,3)),this.setAttribute("uv",new ne(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var pi=class i extends We{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],m=[],f=new B,d=new B,_=new B;for(let T=0;T<=n;T++){let g=a+T/n*o;for(let p=0;p<=s;p++){let S=p/s*r;d.x=(t+e*Math.cos(g))*Math.cos(S),d.y=(t+e*Math.cos(g))*Math.sin(S),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),f.x=t*Math.cos(S),f.y=t*Math.sin(S),_.subVectors(d,f).normalize(),h.push(_.x,_.y,_.z),m.push(p/s),m.push(T/n)}}for(let T=1;T<=n;T++)for(let g=1;g<=s;g++){let p=(s+1)*T+g-1,S=(s+1)*(T-1)+g-1,C=(s+1)*(T-1)+g,y=(s+1)*T+g;l.push(p,S,y),l.push(S,C,y)}this.setIndex(l),this.setAttribute("position",new ne(c,3)),this.setAttribute("normal",new ne(h,3)),this.setAttribute("uv",new ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ss=class i extends We{constructor(t=new ma(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new B,l=new B,c=new Nt,h=new B,m=[],f=[],d=[],_=[];T(),this.setIndex(_),this.setAttribute("position",new ne(m,3)),this.setAttribute("normal",new ne(f,3)),this.setAttribute("uv",new ne(d,2));function T(){for(let C=0;C<e;C++)g(C);g(r===!1?e:0),S(),p()}function g(C){h=t.getPointAt(C/e,h);let y=a.normals[C],U=a.binormals[C];for(let D=0;D<=s;D++){let x=D/s*Math.PI*2,L=Math.sin(x),H=-Math.cos(x);l.x=H*y.x+L*U.x,l.y=H*y.y+L*U.y,l.z=H*y.z+L*U.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,m.push(o.x,o.y,o.z)}}function p(){for(let C=1;C<=e;C++)for(let y=1;y<=s;y++){let U=(s+1)*(C-1)+(y-1),D=(s+1)*C+(y-1),x=(s+1)*C+y,L=(s+1)*(C-1)+y;_.push(U,D,L),_.push(D,x,L)}}function S(){for(let C=0;C<=e;C++)for(let y=0;y<=s;y++)c.x=C/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new rl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Dd(s))s.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Dd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Bn(i){let t={};for(let e=0;e<i.length;e++){let n=Rs(i[e]);for(let s in n)t[s]=n[s]}return t}function Dd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function sm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function tu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ge.workingColorSpace}var Lf={clone:Rs,merge:Bn},rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,am=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rm,this.fragmentShader=am,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=sm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new tn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new pe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ol=class extends si{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ke=class extends wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ta=class extends wi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ga,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Sl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ll=class extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cl=class extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Uo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},hl=class extends ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gh,endingEnd:gh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case _h:r=t,o=2*e-n;break;case xh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case _h:a=t,l=2*n-e;break;case xh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,m=this._offsetNext,f=this._weightPrev,d=this._weightNext,_=(n-e)/(s-e),T=_*_,g=T*_,p=-f*g+2*f*T-f*_,S=(1+f)*g+(-1.5-2*f)*T+(-.5+f)*_+1,C=(-1-d)*g+(1.5+d)*T+.5*_,y=d*g-d*T;for(let U=0;U!==o;++U)r[U]=p*a[h+U]+S*a[c+U]+C*a[l+U]+y*a[m+U];return r}},ul=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),m=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*m+a[l+f]*h;return r}},dl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fl=class extends ss{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,m=this.outTangents;if(!h||!m){let _=(n-e)/(s-e),T=1-_;for(let g=0;g!==o;++g)r[g]=a[c+g]*T+a[l+g]*_;return r}let f=o*2,d=t-1;for(let _=0;_!==o;++_){let T=a[c+_],g=a[l+_],p=d*f+_*2,S=m[p],C=m[p+1],y=t*f+_*2,U=h[y],D=h[y+1],x=lm(n,e,S,U,s);r[_]=Df(x,T,C,D,g)}return r}};function Df(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function om(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function lm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Df(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=om(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qs(e,this.TimeBufferType),this.values=Qs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qs(t.times,Array),values:Qs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Uo(t.settings)&&(n.settings={inTangents:Qs(t.settings.inTangents,Array),outTangents:Qs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new fl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Jr:e=this.InterpolantFactoryMethodDiscrete;break;case Zo:e=this.InterpolantFactoryMethodLinear;break;case Bo:e=this.InterpolantFactoryMethodSmooth;break;case mh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return de("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jr;case this.InterpolantFactoryMethodLinear:return Zo;case this.InterpolantFactoryMethodSmooth:return Bo;case this.InterpolantFactoryMethodBezier:return mh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Uo(this.settings)&&(Nd(this.settings.inTangents,t),Nd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Uo(this.settings)&&(Ud(this.settings.inTangents,t),Ud(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(xe("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(xe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){xe("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){xe("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Zp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){xe("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Bo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let m=o*n,f=m-n,d=m+n;for(let _=0;_!==n;++_){let T=e[m+_];if(T!==e[f+_]||T!==e[d+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[m+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Uo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ud(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Zo;var rs=class extends Kn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Jr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};pl.prototype.ValueTypeName="color";var ml=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};ml.prototype.ValueTypeName="number";var gl=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Tn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Aa=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new gl(this.times,this.values,this.getValueSize(),t)}};Aa.prototype.ValueTypeName="quaternion";Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends Kn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Jr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends Kn{constructor(t,e,n,s){super(t,e,n,s)}};_l.prototype.ValueTypeName="vector";var xl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,m){return c.push(h,m),this},this.removeHandler=function(h){let m=c.indexOf(h);return m!==-1&&c.splice(m,2),this},this.getHandler=function(h){for(let m=0,f=c.length;m<f;m+=2){let d=c[m],_=c[m+1];if(d.global&&(d.lastIndex=0),d.test(h))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Nf=new xl,vl=class{constructor(t){this.manager=t!==void 0?t:Nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var _r=class extends An{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ea=class extends _r{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},fh=new pe,Fd=new B,Od=new B,Ra=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=Wn,this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ti,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Fd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fd),Od.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Od),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(fh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ir||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(fh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Fo=new B,Oo=new Tn,yi=new B,Ca=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fo,Oo,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Fo,Oo,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fo,Oo,yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ji=new B,Bd=new Nt,zd=new Nt,On=class extends Ca{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return rr*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,Bd,zd),e.subVectors(zd,Bd)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Sh=class extends Ra{constructor(){super(new On(90,1,.5,500)),this.isPointLightShadow=!0}},Pa=class extends _r{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Sh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ia=class extends Ca{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},bh=class extends Ra{constructor(){super(new Ia(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},La=class extends _r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new bh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var js=-90,tr=1,xr=class extends An{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new On(js,tr,t,e);s.layers=this.layers,this.add(s);let r=new On(js,tr,t,e);r.layers=this.layers,this.add(r);let a=new On(js,tr,t,e);a.layers=this.layers,this.add(a);let o=new On(js,tr,t,e);o.layers=this.layers,this.add(o);let l=new On(js,tr,t,e);l.layers=this.layers,this.add(l);let c=new On(js,tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ir)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,m=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=T,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(m,f,d),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},yl=class extends On{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var eu="\\[\\]\\.:\\/",cm=new RegExp("["+eu+"]","g"),nu="[^"+eu+"]",hm="[^"+eu.replace("\\.","")+"]",um=/((?:WC+[\/:])*)/.source.replace("WC",nu),dm=/(WCOD+)?/.source.replace("WCOD",hm),fm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nu),pm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nu),mm=new RegExp("^"+um+dm+fm+pm+"$"),gm=["material","materials","bones","map"],wh=class{constructor(t,e,n){let s=n||sn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},sn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cm,"")}static parseTrackName(t){let e=mm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){de("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){xe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){xe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){xe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){xe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){xe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){xe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;xe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){xe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};sn.Composite=wh;sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};sn.prototype.GetterByBindingType=[sn.prototype._getValue_direct,sn.prototype._getValue_array,sn.prototype._getValue_arrayElement,sn.prototype._getValue_toArray];sn.prototype.SetterByBindingTypeAndVersioning=[[sn.prototype._setValue_direct,sn.prototype._setValue_direct_setNeedsUpdate,sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_array,sn.prototype._setValue_array_setNeedsUpdate,sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_arrayElement,sn.prototype._setValue_arrayElement_setNeedsUpdate,sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[sn.prototype._setValue_fromArray,sn.prototype._setValue_fromArray_setNeedsUpdate,sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cy=new Float32Array(1);var lu=class lu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};lu.prototype.isMatrix2=!0;var Th=lu;function iu(i,t,e,n){let s=_m(n);switch(e){case Hh:return i*t;case br:return i*t/s.components*s.byteLength;case Cl:return i*t/s.components*s.byteLength;case ls:return i*t*2/s.components*s.byteLength;case Pl:return i*t*2/s.components*s.byteLength;case Wh:return i*t*3/s.components*s.byteLength;case ri:return i*t*4/s.components*s.byteLength;case Il:return i*t*4/s.components*s.byteLength;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dl:case Ul:return Math.max(i,16)*Math.max(t,8)/4;case Ll:case Nl:return Math.max(i,8)*Math.max(t,8)/2;case Fl:case Ol:case zl:case kl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bl:case za:case Gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ql:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Yl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ql:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case jl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case tc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case ec:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case nc:case ic:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case rc:case ac:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ka:case oc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _m(i){switch(i){case Wn:case zh:return{byteLength:1,components:1};case Sr:case kh:case gi:return{byteLength:2,components:1};case El:case Rl:return{byteLength:2,components:4};case mi:case Al:case Qn:return{byteLength:4,components:1};case Gh:case Vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function np(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function vm(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,m=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,c){let h=l.array,m=l.updateRanges;if(i.bindBuffer(c,o),m.length===0)i.bufferSubData(c,0,h);else{m.sort((d,_)=>d.start-_.start);let f=0;for(let d=1;d<m.length;d++){let _=m[f],T=m[d];T.start<=_.start+_.count+1?_.count=Math.max(_.count,T.start+T.count-_.start):(++f,m[f]=T)}m.length=f+1;for(let d=0,_=m.length;d<_;d++){let T=m[d];i.bufferSubData(c,T.start*h.BYTES_PER_ELEMENT,h,T.start,T.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ym=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mm=`#ifdef USE_ALPHAHASH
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
#endif`,Sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Am=`#ifdef USE_AOMAP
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
#endif`,Em=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rm=`#ifdef USE_BATCHING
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
#endif`,Cm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Im=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dm=`#ifdef USE_IRIDESCENCE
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
#endif`,Nm=`#ifdef USE_BUMPMAP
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
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,Wm=`vec3 transformedNormal = objectNormal;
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
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ym=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",$m=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Km=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,tg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,eg=`#ifdef USE_ENVMAP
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
#endif`,ng=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ig=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ag=`#ifdef USE_GRADIENTMAP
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
}`,og=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ug=`#ifdef USE_ENVMAP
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
#endif`,dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gg=`PhysicalMaterial material;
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
#endif`,_g=`uniform sampler2D dfgLUT;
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
}`,xg=`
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
#endif`,vg=`#if defined( RE_IndirectDiffuse )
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
#endif`,yg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Sg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cg=`#if defined( USE_POINTS_UV )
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
#endif`,Pg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ig=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ng=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ug=`#ifdef USE_MORPHTARGETS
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
#endif`,Fg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Og=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Vg=`#ifdef USE_NORMALMAP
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
#endif`,Hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$g=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,s_=`float getShadowMask() {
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
}`,r_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a_=`#ifdef USE_SKINNING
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
#endif`,o_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l_=`#ifdef USE_SKINNING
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
#endif`,c_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,u_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,f_=`#ifdef USE_TRANSMISSION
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
#endif`,p_=`#ifdef USE_TRANSMISSION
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,y_=`uniform sampler2D t2D;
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`uniform float backgroundBlurriness;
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
}`,b_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T_=`#include <common>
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
}`,A_=`#if DEPTH_PACKING == 3200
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
}`,E_=`#define DISTANCE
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
}`,R_=`#define DISTANCE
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`uniform float scale;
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
}`,L_=`uniform vec3 diffuse;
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
}`,D_=`#include <common>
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
}`,N_=`uniform vec3 diffuse;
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
}`,U_=`#define LAMBERT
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
}`,F_=`#define LAMBERT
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
}`,O_=`#define MATCAP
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
}`,B_=`#define MATCAP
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
}`,z_=`#define NORMAL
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
}`,k_=`#define NORMAL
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
}`,G_=`#define PHONG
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
}`,V_=`#define PHONG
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
}`,H_=`#define STANDARD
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
}`,W_=`#define STANDARD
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
}`,X_=`#define TOON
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
}`,q_=`#define TOON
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
}`,Y_=`uniform float size;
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
}`,Z_=`uniform vec3 diffuse;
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
}`,J_=`#include <common>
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
}`,$_=`uniform vec3 color;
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
}`,K_=`uniform float rotation;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:ym,alphahash_pars_fragment:Mm,alphamap_fragment:Sm,alphamap_pars_fragment:bm,alphatest_fragment:wm,alphatest_pars_fragment:Tm,aomap_fragment:Am,aomap_pars_fragment:Em,batching_pars_vertex:Rm,batching_vertex:Cm,begin_vertex:Pm,beginnormal_vertex:Im,bsdfs:Lm,iridescence_fragment:Dm,bumpmap_pars_fragment:Nm,clipping_planes_fragment:Um,clipping_planes_pars_fragment:Fm,clipping_planes_pars_vertex:Om,clipping_planes_vertex:Bm,color_fragment:zm,color_pars_fragment:km,color_pars_vertex:Gm,color_vertex:Vm,common:Hm,defaultnormal_vertex:Wm,displacementmap_pars_vertex:Xm,displacementmap_vertex:qm,emissivemap_fragment:Ym,emissivemap_pars_fragment:Zm,colorspace_fragment:Jm,colorspace_pars_fragment:$m,envmap_fragment:Km,envmap_common_pars_fragment:Qm,envmap_pars_fragment:jm,envmap_pars_vertex:tg,envmap_physical_pars_fragment:ug,envmap_vertex:eg,fog_vertex:ng,fog_pars_vertex:ig,fog_fragment:sg,fog_pars_fragment:rg,gradientmap_pars_fragment:ag,lightmap_pars_fragment:og,lights_lambert_fragment:lg,lights_lambert_pars_fragment:cg,lights_pars_begin:hg,lights_toon_fragment:dg,lights_toon_pars_fragment:fg,lights_phong_fragment:pg,lights_phong_pars_fragment:mg,lights_physical_fragment:gg,lights_physical_pars_fragment:_g,lights_fragment_begin:xg,lights_fragment_maps:vg,lights_fragment_end:yg,lightprobes_pars_fragment:Mg,logdepthbuf_fragment:Sg,logdepthbuf_pars_fragment:bg,logdepthbuf_pars_vertex:wg,logdepthbuf_vertex:Tg,map_fragment:Ag,map_pars_fragment:Eg,map_particle_fragment:Rg,map_particle_pars_fragment:Cg,metalnessmap_fragment:Pg,metalnessmap_pars_fragment:Ig,morphinstance_vertex:Lg,morphcolor_vertex:Dg,morphnormal_vertex:Ng,morphtarget_pars_vertex:Ug,morphtarget_vertex:Fg,normal_fragment_begin:Og,normal_fragment_maps:Bg,normal_pars_fragment:zg,normal_pars_vertex:kg,normal_vertex:Gg,normalmap_pars_fragment:Vg,clearcoat_normal_fragment_begin:Hg,clearcoat_normal_fragment_maps:Wg,clearcoat_pars_fragment:Xg,iridescence_pars_fragment:qg,opaque_fragment:Yg,packing:Zg,premultiplied_alpha_fragment:Jg,project_vertex:$g,dithering_fragment:Kg,dithering_pars_fragment:Qg,roughnessmap_fragment:jg,roughnessmap_pars_fragment:t_,shadowmap_pars_fragment:e_,shadowmap_pars_vertex:n_,shadowmap_vertex:i_,shadowmask_pars_fragment:s_,skinbase_vertex:r_,skinning_pars_vertex:a_,skinning_vertex:o_,skinnormal_vertex:l_,specularmap_fragment:c_,specularmap_pars_fragment:h_,tonemapping_fragment:u_,tonemapping_pars_fragment:d_,transmission_fragment:f_,transmission_pars_fragment:p_,uv_pars_fragment:m_,uv_pars_vertex:g_,uv_vertex:__,worldpos_vertex:x_,background_vert:v_,background_frag:y_,backgroundCube_vert:M_,backgroundCube_frag:S_,cube_vert:b_,cube_frag:w_,depth_vert:T_,depth_frag:A_,distance_vert:E_,distance_frag:R_,equirect_vert:C_,equirect_frag:P_,linedashed_vert:I_,linedashed_frag:L_,meshbasic_vert:D_,meshbasic_frag:N_,meshlambert_vert:U_,meshlambert_frag:F_,meshmatcap_vert:O_,meshmatcap_frag:B_,meshnormal_vert:z_,meshnormal_frag:k_,meshphong_vert:G_,meshphong_frag:V_,meshphysical_vert:H_,meshphysical_frag:W_,meshtoon_vert:X_,meshtoon_frag:q_,points_vert:Y_,points_frag:Z_,shadow_vert:J_,shadow_frag:$_,sprite_vert:K_,sprite_frag:Q_},jt={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Te}},envmap:{envMap:{value:null},envMapRotation:{value:new Te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Te},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0},uvTransform:{value:new Te}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Te},alphaMap:{value:null},alphaMapTransform:{value:new Te},alphaTest:{value:0}}},Pi={basic:{uniforms:Bn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:Bn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:Bn([jt.common,jt.specularmap,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,jt.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:Bn([jt.common,jt.envmap,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.roughnessmap,jt.metalnessmap,jt.fog,jt.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:Bn([jt.common,jt.aomap,jt.lightmap,jt.emissivemap,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.gradientmap,jt.fog,jt.lights,{emissive:{value:new mt(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:Bn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,jt.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:Bn([jt.points,jt.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:Bn([jt.common,jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:Bn([jt.common,jt.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:Bn([jt.common,jt.bumpmap,jt.normalmap,jt.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:Bn([jt.sprite,jt.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new Te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Te}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distance:{uniforms:Bn([jt.common,jt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distance_vert,fragmentShader:De.distance_frag},shadow:{uniforms:Bn([jt.lights,jt.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};Pi.physical={uniforms:Bn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Te},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Te},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Te},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Te},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Te},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Te}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var cc={r:0,b:0,g:0},j_=new pe,ip=new Te;ip.set(-1,0,0,0,1,0,0,0,1);function tx(i,t,e,n,s,r){let a=new mt(0),o=s===!0?0:1,l,c,h=null,m=0,f=null;function d(S){let C=S.isScene===!0?S.background:null;if(C&&C.isTexture){let y=S.backgroundBlurriness>0;C=t.get(C,y)}return C}function _(S){let C=!1,y=d(S);y===null?g(a,o):y&&y.isColor&&(g(y,1),C=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?e.buffers.color.setClear(0,0,0,1,r):U==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||C)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(S,C){let y=d(C);y&&y.isCubeTexture?(c===void 0&&(c=new nn(new Re(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Rs(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(U,D,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(j_.makeRotationFromEuler(C.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ip),c.material.toneMapped=Ge.getTransfer(y.colorSpace)!==$e,(h!==y||m!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,m=y.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new nn(new mn(2,2),new si({name:"BackgroundMaterial",uniforms:Rs(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=Ge.getTransfer(y.colorSpace)!==$e,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||m!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,m=y.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function g(S,C){S.getRGB(cc,tu(i)),e.buffers.color.setClear(cc.r,cc.g,cc.b,C,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,C=1){a.set(S),o=C,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,g(a,o)},render:_,addToRenderList:T,dispose:p}}function ex(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(X,Q,ot,V,rt){let lt=!1,it=m(X,V,ot,Q);r!==it&&(r=it,c(r.object)),lt=d(X,V,ot,rt),lt&&_(X,V,ot,rt),rt!==null&&t.update(rt,i.ELEMENT_ARRAY_BUFFER),(lt||a)&&(a=!1,y(X,Q,ot,V),rt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(rt).buffer))}function l(){return i.createVertexArray()}function c(X){return i.bindVertexArray(X)}function h(X){return i.deleteVertexArray(X)}function m(X,Q,ot,V){let rt=V.wireframe===!0,lt=n[Q.id];lt===void 0&&(lt={},n[Q.id]=lt);let it=X.isInstancedMesh===!0?X.id:0,wt=lt[it];wt===void 0&&(wt={},lt[it]=wt);let ht=wt[ot.id];ht===void 0&&(ht={},wt[ot.id]=ht);let st=ht[rt];return st===void 0&&(st=f(l()),ht[rt]=st),st}function f(X){let Q=[],ot=[],V=[];for(let rt=0;rt<e;rt++)Q[rt]=0,ot[rt]=0,V[rt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Q,enabledAttributes:ot,attributeDivisors:V,object:X,attributes:{},index:null}}function d(X,Q,ot,V){let rt=r.attributes,lt=Q.attributes,it=0,wt=ot.getAttributes();for(let ht in wt)if(wt[ht].location>=0){let J=rt[ht],Xt=lt[ht];if(Xt===void 0&&(ht==="instanceMatrix"&&X.instanceMatrix&&(Xt=X.instanceMatrix),ht==="instanceColor"&&X.instanceColor&&(Xt=X.instanceColor)),J===void 0||J.attribute!==Xt||Xt&&J.data!==Xt.data)return!0;it++}return r.attributesNum!==it||r.index!==V}function _(X,Q,ot,V){let rt={},lt=Q.attributes,it=0,wt=ot.getAttributes();for(let ht in wt)if(wt[ht].location>=0){let J=lt[ht];J===void 0&&(ht==="instanceMatrix"&&X.instanceMatrix&&(J=X.instanceMatrix),ht==="instanceColor"&&X.instanceColor&&(J=X.instanceColor));let Xt={};Xt.attribute=J,J&&J.data&&(Xt.data=J.data),rt[ht]=Xt,it++}r.attributes=rt,r.attributesNum=it,r.index=V}function T(){let X=r.newAttributes;for(let Q=0,ot=X.length;Q<ot;Q++)X[Q]=0}function g(X){p(X,0)}function p(X,Q){let ot=r.newAttributes,V=r.enabledAttributes,rt=r.attributeDivisors;ot[X]=1,V[X]===0&&(i.enableVertexAttribArray(X),V[X]=1),rt[X]!==Q&&(i.vertexAttribDivisor(X,Q),rt[X]=Q)}function S(){let X=r.newAttributes,Q=r.enabledAttributes;for(let ot=0,V=Q.length;ot<V;ot++)Q[ot]!==X[ot]&&(i.disableVertexAttribArray(ot),Q[ot]=0)}function C(X,Q,ot,V,rt,lt,it){it===!0?i.vertexAttribIPointer(X,Q,ot,rt,lt):i.vertexAttribPointer(X,Q,ot,V,rt,lt)}function y(X,Q,ot,V){T();let rt=V.attributes,lt=ot.getAttributes(),it=Q.defaultAttributeValues;for(let wt in lt){let ht=lt[wt];if(ht.location>=0){let st=rt[wt];if(st===void 0&&(wt==="instanceMatrix"&&X.instanceMatrix&&(st=X.instanceMatrix),wt==="instanceColor"&&X.instanceColor&&(st=X.instanceColor)),st!==void 0){let J=st.normalized,Xt=st.itemSize,oe=t.get(st);if(oe===void 0)continue;let pt=oe.buffer,Ut=oe.type,Rt=oe.bytesPerElement,zt=Ut===i.INT||Ut===i.UNSIGNED_INT||st.gpuType===Al;if(st.isInterleavedBufferAttribute){let Jt=st.data,he=Jt.isInterleavedBuffer===!0?Jt.stride:Jt.itemSize,ke=st.offset;if(Jt.isInstancedInterleavedBuffer||Jt.isInstancedBufferAttribute){for(let fe=0;fe<ht.locationSize;fe++)p(ht.location+fe,Jt.meshPerAttribute);X.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Jt.meshPerAttribute*Jt.count)}else for(let fe=0;fe<ht.locationSize;fe++)g(ht.location+fe);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let fe=0;fe<ht.locationSize;fe++)C(ht.location+fe,Xt/ht.locationSize,Ut,J,he*Rt,(ke+Xt/ht.locationSize*fe)*Rt,zt)}else{if(st.isInstancedBufferAttribute){for(let Jt=0;Jt<ht.locationSize;Jt++)p(ht.location+Jt,st.meshPerAttribute);X.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Jt=0;Jt<ht.locationSize;Jt++)g(ht.location+Jt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let Jt=0;Jt<ht.locationSize;Jt++)C(ht.location+Jt,Xt/ht.locationSize,Ut,J,Xt*Rt,Xt/ht.locationSize*Jt*Rt,zt)}}else if(it!==void 0){let J=it[wt];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(ht.location,J);break;case 3:i.vertexAttrib3fv(ht.location,J);break;case 4:i.vertexAttrib4fv(ht.location,J);break;default:i.vertexAttrib1fv(ht.location,J)}}}}S()}function U(){H();for(let X in n){let Q=n[X];for(let ot in Q){let V=Q[ot];for(let rt in V){let lt=V[rt];for(let it in lt)h(lt[it].object),delete lt[it];delete V[rt]}}delete n[X]}}function D(X){if(n[X.id]===void 0)return;let Q=n[X.id];for(let ot in Q){let V=Q[ot];for(let rt in V){let lt=V[rt];for(let it in lt)h(lt[it].object),delete lt[it];delete V[rt]}}delete n[X.id]}function x(X){for(let Q in n){let ot=n[Q];for(let V in ot){let rt=ot[V];if(rt[X.id]===void 0)continue;let lt=rt[X.id];for(let it in lt)h(lt[it].object),delete lt[it];delete rt[X.id]}}}function L(X){for(let Q in n){let ot=n[Q],V=X.isInstancedMesh===!0?X.id:0,rt=ot[V];if(rt!==void 0){for(let lt in rt){let it=rt[lt];for(let wt in it)h(it[wt].object),delete it[wt];delete rt[lt]}delete ot[V],Object.keys(ot).length===0&&delete n[Q]}}}function H(){z(),a=!0,r!==s&&(r=s,c(r.object))}function z(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:H,resetDefaultState:z,dispose:U,releaseStatesOfGeometry:D,releaseStatesOfObject:L,releaseStatesOfProgram:x,initAttributes:T,enableAttribute:g,disableUnusedAttributes:S}}function nx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ix(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ri&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let L=x===gi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Wn&&x!==Qn&&!L&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(de("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&de("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&de("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=i.getParameter(i.MAX_SAMPLES),D=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:d,maxVertexTextures:_,maxTextureSize:T,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:C,maxFragmentUniforms:y,maxSamples:U,samples:D}}function sx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new hi,o=new Te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,f){let d=m.length!==0||f||n!==0||s;return s=f,n=m.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,f){e=h(m,f,0)},this.setState=function(m,f,d){let _=m.clippingPlanes,T=m.clipIntersection,g=m.clipShadows,p=i.get(m);if(!s||_===null||_.length===0||r&&!g)r?h(null):c();else{let S=r?0:n,C=S*4,y=p.clippingState||null;l.value=y,y=h(_,f,C,d);for(let U=0;U!==C;++U)y[U]=e[U];p.clippingState=y,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(m,f,d,_){let T=m!==null?m.length:0,g=null;if(T!==0){if(g=l.value,_!==!0||g===null){let p=d+T*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let C=0,y=d;C!==T;++C,y+=4)a.copy(m[C]).applyMatrix4(S,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,g}}var Wa=class extends Jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Re(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:In,blending:ws});r.uniforms.tEquirect.value=e;let a=new nn(s,r),o=e.minFilter;return e.minFilter===Vi&&(e.minFilter=Pn),new xr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Uf=256,rx=3,ax=20,sp=256,rp=16,ox=3,lx=new B,cx=new mt,uc=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xr(1,10,null),this._boxMesh=new nn(new Re(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=lx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,_=l.autoClearStencil,T=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,T===null&&(t.background=l.getClearColor(cx));let g=new xr(n,s,h);return g.position.copy(o),g.update(l,t),l.autoClear=m,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=_,t.background=T,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Uf,Kh(t))}_fromTexture(t,e){t.mapping===As||t.mapping===Mr?this._setSize(t.image.length===0?Uf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Ff(t,!1,!1),n=Math.log2(t)-rx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ff(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===As||t.mapping===Mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Of()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hx(),this._integrationMaterial=ux());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/rp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ox)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(sp*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=dx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Ff(i,t,e){return new Wa(i,{minFilter:Vi,generateMipmaps:t,type:gi,colorSpace:$r,depthBuffer:e})}function Xa(i,t,e){return new si({name:i,uniforms:t,vertexShader:De.cube_vert,fragmentShader:e,side:In,blending:ws,depthTest:!1,depthWrite:!1})}function hx(){return Xa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sp}u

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
	`)}function ux(){return Xa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rp}},`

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
	`)}function dx(){return Xa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ax}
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
	`)}function Of(){return Xa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bf(){return Xa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===bl||d===wl)if(t.has(f)){let _=t.get(f).texture;return o(_,f.mapping)}else{let _=f.image;if(_&&_.height>0){let T=new Wa(_.height);return T.fromEquirectangularTexture(i,f),t.set(f,T),f.addEventListener("dispose",c),o(T.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,_=d===bl||d===wl,T=d===As||d===Mr;if(_||T){let g=e.get(f),p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new uc(i)),g=_?n.fromEquirectangular(f,g):n.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let S=f.image;return _&&S&&S.height>0||T&&S&&l(S)?(n===null&&(n=new uc(i)),g=_?n.fromEquirectangular(f):n.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function o(f,d){return d===bl?f.mapping=As:d===wl&&(f.mapping=Mr),f}function l(f){let d=0,_=6;for(let T=0;T<_;T++)f[T]!==void 0&&d++;return d===_}function c(f){let d=f.target;d.removeEventListener("dispose",c);let _=t.get(d);_!==void 0&&(t.delete(d),_.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let _=e.get(d);_!==void 0&&(e.delete(d),_.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function px(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wr("WebGLRenderer: "+n+" extension not supported."),s}}}function mx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let T=r.get(_);T&&(t.remove(T),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,T){return s[T.id]!==void 0||(T.addEventListener("dispose",o),s[T.id]=new WeakRef(T),a.register(T,T.id,T),e.memory.geometries++),T}function h(_){let T=_.attributes;for(let g in T)t.update(T[g],i.ARRAY_BUFFER)}function m(_){let T=_.index,g=_.attributes.position,p=0;if(g===void 0)return;let S=T!==null?T.array.length:g.array.length/3-1,C=g.count>=65535?ia:ys,y=new C(Math.ceil(S/3)*6,1),U=y.array;if(T!==null){let x=T.array;p=T.version;for(let L=0,H=0;L<S;L+=3){let z=x[L+0],X=x[L+1],Q=x[L+2];U[H++]=z,U[H++]=X,U[H++]=X,U[H++]=Q,U[H++]=Q,U[H++]=z}}else{p=g.version;for(let x=0,L=0;x<S;x+=3){let H=x+0,z=x+1,X=x+2;U[L++]=H,U[L++]=z,U[L++]=z,U[L++]=X,U[L++]=X,U[L++]=H}}y.version=p;let D=r.get(_);D&&t.remove(D),r.set(_,y)}function f(_){let T=r.get(_);if(T){let g=_.index;g!==null&&T.version<g.version&&m(_)}else m(_);return r.get(_)}function d(){for(let _ in s){let T=s[_].deref();T!==void 0&&l(T)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function gx(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,f){i.drawElements(n,f,r,m*a),e.update(f,n,1)}function c(m,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,m*a,d),e.update(f,n,d))}function h(m,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,m,0,d);let T=0;for(let g=0;g<d;g++)T+=f[g];e.update(T,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _x(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:xe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function xx(i,t,e){let n=new WeakMap,s=new tn;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==m){let H=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",H)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],C=0;d===!0&&(C=1),_===!0&&(C=2),T===!0&&(C=3);let y=o.attributes.position.count*C,U=1;y>t.maxTextureSize&&(U=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let D=new Float32Array(y*U*4*m),x=new jr(D,y,U,m);x.type=Qn,x.needsUpdate=!0;let L=C*4;for(let z=0;z<m;z++){let X=g[z],Q=p[z],ot=S[z],V=y*U*4*z;for(let rt=0;rt<X.count;rt++){let lt=rt*L;d===!0&&(s.fromBufferAttribute(X,rt),D[V+lt+0]=s.x,D[V+lt+1]=s.y,D[V+lt+2]=s.z,D[V+lt+3]=0),_===!0&&(s.fromBufferAttribute(Q,rt),D[V+lt+4]=s.x,D[V+lt+5]=s.y,D[V+lt+6]=s.z,D[V+lt+7]=0),T===!0&&(s.fromBufferAttribute(ot,rt),D[V+lt+8]=s.x,D[V+lt+9]=s.y,D[V+lt+10]=s.z,D[V+lt+11]=ot.itemSize===4?s.w:1)}}f={count:m,texture:x,size:new Nt(y,U)},n.set(o,f),o.addEventListener("dispose",H)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let T=0;T<c.length;T++)d+=c[T];let _=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function vx(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,m=c.geometry,f=t.get(c,m);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var yx={[Lh]:"LINEAR_TONE_MAPPING",[Dh]:"REINHARD_TONE_MAPPING",[Nh]:"CINEON_TONE_MAPPING",[Da]:"ACES_FILMIC_TONE_MAPPING",[Fh]:"AGX_TONE_MAPPING",[Oh]:"NEUTRAL_TONE_MAPPING",[Uh]:"CUSTOM_TONE_MAPPING"};function Mx(i,t,e,n,s,r){let a=new Jn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new We;h.setAttribute("position",new ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ne([0,2,0,0,2,0],2));let m=new ol({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new nn(h,m),d=new Ia(-1,1,1,-1,0,1),_=null,T=null,g=!1,p,S=null,C=[],y=!1;this.setSize=function(U,D){a.setSize(U,D),o!==null&&o.setSize(U,D),l!==null&&l.setSize(U,D);for(let x=0;x<C.length;x++){let L=C[x];L.setSize&&L.setSize(U,D)}},this.setEffects=function(U){C=U,y=C.length>0&&C[0].isRenderPass===!0;let D=a.width,x=a.height;C.length>0&&o===null&&(o=new Jn(D,x,{type:gi,depthBuffer:!1,stencilBuffer:!1}),l=new Jn(D,x,{type:gi,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&C.some(H=>H.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new ki(D,x),r===!0&&(c.format=Hi,c.type=Es)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let H=0;H<C.length;H++){let z=C[H];z.setSize&&z.setSize(D,x),L&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(c)}},this.begin=function(U,D){if(g||U.toneMapping===Ri&&C.length===0)return!1;if(S=D,D!==null){let x=D.width,L=D.height;(a.width!==x||a.height!==L)&&this.setSize(x,L)}return y===!1&&U.setRenderTarget(a),p=U.toneMapping,U.toneMapping=Ri,!0},this.hasRenderPass=function(){return y},this.end=function(U,D){U.toneMapping=p,g=!0;let x=a,L=o;for(let H=0;H<C.length;H++){let z=C[H];z.enabled!==!1&&(z.render(U,L,x,D),z.needsSwap!==!1&&(x=L,L=L===o?l:o))}if(_!==U.outputColorSpace||T!==U.toneMapping){_=U.outputColorSpace,T=U.toneMapping,m.defines={},Ge.getTransfer(_)===$e&&(m.defines.SRGB_TRANSFER="");let H=yx[T];H&&(m.defines[H]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=x.texture,U.setRenderTarget(S),U.render(f,d),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),m.dispose()}}var ap=new kn,op=new ki(1,1),lp=new la(1),cp=new jr,hp=new Ko,up=new oa,zf=[],kf=[],Gf=new Float32Array(16),Vf=new Float32Array(9),Hf=new Float32Array(4);function Ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zf[s];if(r===void 0&&(r=new Float32Array(s),zf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function yn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fc(i,t){let e=kf[t];e===void 0&&(e=new Int32Array(t),kf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Sx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2fv(this.addr,t),Mn(e,t)}}function wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;i.uniform3fv(this.addr,t),Mn(e,t)}}function Tx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4fv(this.addr,t),Mn(e,t)}}function Ax(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,n))return;Hf.set(n),i.uniformMatrix2fv(this.addr,!1,Hf),Mn(e,n)}}function Ex(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,n))return;Vf.set(n),i.uniformMatrix3fv(this.addr,!1,Vf),Mn(e,n)}}function Rx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(yn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Mn(e,t)}else{if(yn(e,n))return;Gf.set(n),i.uniformMatrix4fv(this.addr,!1,Gf),Mn(e,n)}}function Cx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2iv(this.addr,t),Mn(e,t)}}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3iv(this.addr,t),Mn(e,t)}}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4iv(this.addr,t),Mn(e,t)}}function Dx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;i.uniform2uiv(this.addr,t),Mn(e,t)}}function Ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;i.uniform3uiv(this.addr,t),Mn(e,t)}}function Fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;i.uniform4uiv(this.addr,t),Mn(e,t)}}function pc(i){return i.version===0&&(i.compareFunction=Yh,i.needsUpdate=!0),i}function Ox(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=pc(op):r=ap,e.setTexture2D(t||r,s)}function Bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||hp,s)}function zx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=pc(lp):r=up,e.setTextureCube(t||r,s)}function kx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||cp,s)}function Gx(i){switch(i){case 5126:return Sx;case 35664:return bx;case 35665:return wx;case 35666:return Tx;case 35674:return Ax;case 35675:return Ex;case 35676:return Rx;case 5124:case 35670:return Cx;case 35667:case 35671:return Px;case 35668:case 35672:return Ix;case 35669:case 35673:return Lx;case 5125:return Dx;case 36294:return Nx;case 36295:return Ux;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return kx}}function Vx(i,t){i.uniform1fv(this.addr,t)}function Hx(i,t){let e=Ar(t,this.size,2);i.uniform2fv(this.addr,e)}function Wx(i,t){let e=Ar(t,this.size,3);i.uniform3fv(this.addr,e)}function Xx(i,t){let e=Ar(t,this.size,4);i.uniform4fv(this.addr,e)}function qx(i,t){let e=Ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Yx(i,t){let e=Ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Zx(i,t){let e=Ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Jx(i,t){i.uniform1iv(this.addr,t)}function $x(i,t){i.uniform2iv(this.addr,t)}function Kx(i,t){i.uniform3iv(this.addr,t)}function Qx(i,t){i.uniform4iv(this.addr,t)}function jx(i,t){i.uniform1uiv(this.addr,t)}function tv(i,t){i.uniform2uiv(this.addr,t)}function ev(i,t){i.uniform3uiv(this.addr,t)}function nv(i,t){i.uniform4uiv(this.addr,t)}function iv(i,t,e){let n=this.cache,s=t.length,r=fc(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=pc(op):a=ap;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function sv(i,t,e){let n=this.cache,s=t.length,r=fc(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||hp,r[a])}function rv(i,t,e){let n=this.cache,s=t.length,r=fc(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=pc(lp):a=up;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function av(i,t,e){let n=this.cache,s=t.length,r=fc(e,s);yn(n,r)||(i.uniform1iv(this.addr,r),Mn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||cp,r[a])}function ov(i){switch(i){case 5126:return Vx;case 35664:return Hx;case 35665:return Wx;case 35666:return Xx;case 35674:return qx;case 35675:return Yx;case 35676:return Zx;case 5124:case 35670:return Jx;case 35667:case 35671:return $x;case 35668:case 35672:return Kx;case 35669:case 35673:return Qx;case 5125:return jx;case 36294:return tv;case 36295:return ev;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return iv;case 35679:case 36299:case 36307:return sv;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return av}}var uu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Gx(e.type)}},du=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ov(e.type)}},fu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},cu=/(\w+)(\])?(\[|\.)?/g;function Wf(i,t){i.seq.push(t),i.map[t.id]=t}function lv(i,t,e){let n=i.name,s=n.length;for(cu.lastIndex=0;;){let r=cu.exec(n),a=cu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Wf(e,c===void 0?new uu(o,i,t):new du(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new fu(o),Wf(e,m)),e=m}}}var Tr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);lv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Xf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var cv=37297,hv=0;function uv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var qf=new Te;function dv(i){Ge._getMatrix(qf,Ge.workingColorSpace,i);let t=`mat3( ${qf.elements.map(e=>e.toFixed(4))} )`;switch(Ge.getTransfer(i)){case Kr:return[t,"LinearTransferOETF"];case $e:return[t,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Yf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+uv(i.getShaderSource(t),o)}else return r}function fv(i,t){let e=dv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pv={[Lh]:"Linear",[Dh]:"Reinhard",[Nh]:"Cineon",[Da]:"ACESFilmic",[Fh]:"AgX",[Oh]:"Neutral",[Uh]:"Custom"};function mv(i,t){let e=pv[t];return e===void 0?(de("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var hc=new B;function gv(){Ge.getLuminanceCoefficients(hc);let i=hc.x.toFixed(4),t=hc.y.toFixed(4),e=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _v(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function xv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ha(i){return i!==""}function Zf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var yv=/^[ \t]*#include +<([\w\d./]+)>/gm;function pu(i){return i.replace(yv,Mv)}function Mv(i,t){let e=De[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return pu(e)}var Sv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $f(i){return i.replace(Sv,bv)}function bv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var wv={[bs]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function Tv(i){return wv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Av={[Mr]:"ENVMAP_MODE_REFRACTION"};function Ev(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Av[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Rv={[Sl]:"ENVMAP_BLENDING_MULTIPLY",[lf]:"ENVMAP_BLENDING_MIX",[cf]:"ENVMAP_BLENDING_ADD"};function Cv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Rv[i.combine]||"ENVMAP_BLENDING_NONE"}function Pv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Tv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ev(e),m=Cv(e),f=_v(e),d=xv(r),_=s.createProgram(),T,g,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ha).join(`
`),T.length>0&&(T+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ha).join(`
`),g.length>0&&(g+=`
`)):(T=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),g=[Kf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?De.tonemapping_pars_fragment:"",e.toneMapping!==Ri?mv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,fv("linearToOutputTexel",e.outputColorSpace),gv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ha).join(`
`)),a=pu(a),a=Zf(a,e),a=Jf(a,e),o=pu(o),o=Zf(o,e),o=Jf(o,e),a=$f(a),o=$f(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,T=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,g=["#define varying in",e.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=p+T+a,C=p+g+o,y=Xf(s,s.VERTEX_SHADER,S),U=Xf(s,s.FRAGMENT_SHADER,C);s.attachShader(_,y),s.attachShader(_,U),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function D(z){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(_)||"",Q=s.getShaderInfoLog(y)||"",ot=s.getShaderInfoLog(U)||"",V=X.trim(),rt=Q.trim(),lt=ot.trim(),it=!0,wt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(it=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,y,U);else{let ht=Yf(s,y,"vertex"),st=Yf(s,U,"fragment");xe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+V+`
`+ht+`
`+st)}else V!==""?de("WebGLProgram: Program Info Log:",V):(rt===""||lt==="")&&(wt=!1);wt&&(z.diagnostics={runnable:it,programLog:V,vertexShader:{log:rt,prefix:T},fragmentShader:{log:lt,prefix:g}})}s.deleteShader(y),s.deleteShader(U),x=new Tr(s,_),L=vv(s,_)}let x;this.getUniforms=function(){return x===void 0&&D(this),x};let L;this.getAttributes=function(){return L===void 0&&D(this),L};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(_,cv)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hv++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=U,this}var Iv=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new gu(t),e.set(t,n)),n}},gu=class{constructor(t){this.id=Iv++,this.code=t,this.usedTimes=0}};function Lv(i){return i===ls||i===za||i===ka}function Dv(i,t,e,n,s,r){let a=new ta,o=new mu,l=new Set,c=[],h=new Map,m=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function _(x,L,H,z,X,Q){let ot=z.fog,V=X.geometry,rt=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?z.environment:null,lt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,it=t.get(x.envMap||rt,lt),wt=f[x.type],ht=n.precision;x.precision!==null&&(ht=n.getMaxPrecision(x.precision),ht!==x.precision&&de("WebGLProgram.getParameters:",x.precision,"not supported, using",ht,"instead."));let st=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,J=st!==void 0?st.length:0,Xt=0;V.morphAttributes.position!==void 0&&(Xt=1),V.morphAttributes.normal!==void 0&&(Xt=2),V.morphAttributes.color!==void 0&&(Xt=3);let oe,pt,Ut,Rt;if(wt){let Yt=Pi[wt];oe=Yt.vertexShader,pt=Yt.fragmentShader}else{oe=x.vertexShader,pt=x.fragmentShader;let Yt=o.getVertexShaderStage(x),qe=o.getFragmentShaderStage(x);o.update(x,Yt,qe),Ut=Yt.id,Rt=qe.id}let zt=i.getRenderTarget(),Jt=i.state.buffers.depth.getReversed(),he=X.isInstancedMesh===!0,ke=X.isBatchedMesh===!0,fe=!!x.map,Se=!!x.matcap,Le=!!it,St=Le&&it.isPMREMTexture===!0,Gt=!!x.aoMap,kt=!!x.lightMap,te=!!x.bumpMap&&x.wireframe===!1,qt=!!x.normalMap,be=!!x.displacementMap,le=!!x.emissiveMap,Ne=!!x.metalnessMap,Ce=!!x.roughnessMap,Ve=x.anisotropy>0,Z=x.clearcoat>0,ln=x.diffuseRoughness>0,ge=x.dispersion>0,Xe=x.retroreflectivity>0,Ht=x.iridescence>0,rn=x.sheen>0,ue=x.transmission>0,_e=Ve&&!!x.anisotropyMap,F=Z&&!!x.clearcoatMap,A=Z&&!!x.clearcoatNormalMap,j=Z&&!!x.clearcoatRoughnessMap,Tt=ln&&!!x.diffuseRoughnessMap,Mt=Ht&&!!x.iridescenceMap,Ct=Ht&&!!x.iridescenceThicknessMap,Ot=rn&&!!x.sheenColorMap,gt=rn&&!!x.sheenRoughnessMap,xt=!!x.specularMap,Pt=!!x.specularColorMap,G=!!x.specularIntensityMap,yt=ue&&!!x.transmissionMap,ft=ue&&!!x.thicknessMap,At=!!x.gradientMap,Ft=!!x.alphaMap,It=x.alphaTest>0,Qt=!!x.alphaHash,Ee=!!x.extensions,Lt=Ri;x.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(Lt=i.toneMapping);let ce=St?it.isCompressedCubeTexture?it.image[0].mipmaps:it.mipmaps:null,ve={shaderID:wt,shaderType:x.type,shaderName:x.name,vertexShader:oe,fragmentShader:pt,defines:x.defines,customVertexShaderID:Ut,customFragmentShaderID:Rt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:ht,batching:ke,batchingColor:ke&&X._colorsTexture!==null,instancing:he,instancingColor:he&&X.instanceColor!==null,instancingMorph:he&&X.morphTexture!==null,outputColorSpace:zt===null?i.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:Ge.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:fe,matcap:Se,envMap:Le,envMapMode:Le&&it.mapping,envMapPMREM:St,envMapMaxLod:St?ce.length-1:null,envMapSize:St?ce[0].width:null,aoMap:Gt,lightMap:kt,bumpMap:te,normalMap:qt,displacementMap:be,emissiveMap:le,normalMapObjectSpace:qt&&x.normalMapType===ff,normalMapTangentSpace:qt&&x.normalMapType===Ga,packedNormalMap:qt&&x.normalMapType===Ga&&Lv(x.normalMap.format),metalnessMap:Ne,roughnessMap:Ce,anisotropy:Ve,anisotropyMap:_e,clearcoat:Z,clearcoatMap:F,clearcoatNormalMap:A,clearcoatRoughnessMap:j,diffuseRoughness:ln,diffuseRoughnessMap:Tt,dispersion:ge,retroreflection:Xe,iridescence:Ht,iridescenceMap:Mt,iridescenceThicknessMap:Ct,sheen:rn,sheenColorMap:Ot,sheenRoughnessMap:gt,specularMap:xt,specularColorMap:Pt,specularIntensityMap:G,transmission:ue,transmissionMap:yt,thicknessMap:ft,gradientMap:At,opaque:x.transparent===!1&&x.blending===yr&&x.alphaToCoverage===!1,alphaMap:Ft,alphaTest:It,alphaHash:Qt,combine:x.combine,mapUv:fe&&d(x.map.channel),aoMapUv:Gt&&d(x.aoMap.channel),lightMapUv:kt&&d(x.lightMap.channel),bumpMapUv:te&&d(x.bumpMap.channel),normalMapUv:qt&&d(x.normalMap.channel),displacementMapUv:be&&d(x.displacementMap.channel),emissiveMapUv:le&&d(x.emissiveMap.channel),metalnessMapUv:Ne&&d(x.metalnessMap.channel),roughnessMapUv:Ce&&d(x.roughnessMap.channel),anisotropyMapUv:_e&&d(x.anisotropyMap.channel),clearcoatMapUv:F&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Tt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:Mt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:gt&&d(x.sheenRoughnessMap.channel),specularMapUv:xt&&d(x.specularMap.channel),specularColorMapUv:Pt&&d(x.specularColorMap.channel),specularIntensityMapUv:G&&d(x.specularIntensityMap.channel),transmissionMapUv:yt&&d(x.transmissionMap.channel),thicknessMapUv:ft&&d(x.thicknessMap.channel),alphaMapUv:Ft&&d(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(qt||Ve),vertexNormals:!!V.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!V.attributes.uv&&(fe||Ft),fog:!!ot,useFog:x.fog===!0,fogExp2:!!ot&&ot.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||V.attributes.normal===void 0&&qt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Jt,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:Xt,numSunLights:L.sun.length,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numSunLightShadows:L.sunShadowMap.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numLightProbeGrids:Q.filter(Yt=>Yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:Lt,decodeVideoTexture:fe&&x.map.isVideoTexture===!0&&Ge.getTransfer(x.map.colorSpace)===$e,decodeVideoTextureEmissive:le&&x.emissiveMap.isVideoTexture===!0&&Ge.getTransfer(x.emissiveMap.colorSpace)===$e,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Gn,flipSided:x.side===In,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ee&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ee&&x.extensions.multiDraw===!0||ke)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return ve.vertexUv1s=l.has(1),ve.vertexUv2s=l.has(2),ve.vertexUv3s=l.has(3),l.clear(),ve}function T(x){let L=[];if(x.shaderID?L.push(x.shaderID):(L.push(x.customVertexShaderID),L.push(x.customFragmentShaderID)),x.defines!==void 0)for(let H in x.defines)L.push(H),L.push(x.defines[H]);return x.isRawShaderMaterial===!1&&(g(L,x),p(L,x),L.push(i.outputColorSpace)),L.push(x.customProgramCacheKey),L.join()}function g(x,L){x.push(L.precision),x.push(L.outputColorSpace),x.push(L.envMapMode),x.push(L.envMapPMREM),x.push(L.envMapMaxLod),x.push(L.envMapSize),x.push(L.mapUv),x.push(L.alphaMapUv),x.push(L.lightMapUv),x.push(L.aoMapUv),x.push(L.bumpMapUv),x.push(L.normalMapUv),x.push(L.displacementMapUv),x.push(L.emissiveMapUv),x.push(L.metalnessMapUv),x.push(L.roughnessMapUv),x.push(L.anisotropyMapUv),x.push(L.clearcoatMapUv),x.push(L.clearcoatNormalMapUv),x.push(L.clearcoatRoughnessMapUv),x.push(L.diffuseRoughnessMapUv),x.push(L.iridescenceMapUv),x.push(L.iridescenceThicknessMapUv),x.push(L.sheenColorMapUv),x.push(L.sheenRoughnessMapUv),x.push(L.specularMapUv),x.push(L.specularColorMapUv),x.push(L.specularIntensityMapUv),x.push(L.transmissionMapUv),x.push(L.thicknessMapUv),x.push(L.combine),x.push(L.fogExp2),x.push(L.sizeAttenuation),x.push(L.morphTargetsCount),x.push(L.numSunLights),x.push(L.numDirLights),x.push(L.numPointLights),x.push(L.numSpotLights),x.push(L.numSpotLightMaps),x.push(L.numHemiLights),x.push(L.numRectAreaLights),x.push(L.numSunLightShadows),x.push(L.numDirLightShadows),x.push(L.numPointLightShadows),x.push(L.numSpotLightShadows),x.push(L.numSpotLightShadowsWithMaps),x.push(L.numLightProbes),x.push(L.numLightProbeGrids),x.push(L.shadowMapType),x.push(L.toneMapping),x.push(L.numClippingPlanes),x.push(L.numClipIntersection),x.push(L.depthPacking)}function p(x,L){a.disableAll(),L.instancing&&a.enable(0),L.instancingColor&&a.enable(1),L.instancingMorph&&a.enable(2),L.matcap&&a.enable(3),L.envMap&&a.enable(4),L.normalMapObjectSpace&&a.enable(5),L.normalMapTangentSpace&&a.enable(6),L.clearcoat&&a.enable(7),L.iridescence&&a.enable(8),L.alphaTest&&a.enable(9),L.vertexColors&&a.enable(10),L.vertexAlphas&&a.enable(11),L.vertexUv1s&&a.enable(12),L.vertexUv2s&&a.enable(13),L.vertexUv3s&&a.enable(14),L.vertexTangents&&a.enable(15),L.anisotropy&&a.enable(16),L.alphaHash&&a.enable(17),L.batching&&a.enable(18),L.dispersion&&a.enable(19),L.retroreflection&&a.enable(24),L.diffuseRoughness&&a.enable(25),L.batchingColor&&a.enable(20),L.gradientMap&&a.enable(21),L.packedNormalMap&&a.enable(22),L.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),L.fog&&a.enable(0),L.useFog&&a.enable(1),L.flatShading&&a.enable(2),L.logarithmicDepthBuffer&&a.enable(3),L.reversedDepthBuffer&&a.enable(4),L.skinning&&a.enable(5),L.morphTargets&&a.enable(6),L.morphNormals&&a.enable(7),L.morphColors&&a.enable(8),L.premultipliedAlpha&&a.enable(9),L.shadowMapEnabled&&a.enable(10),L.doubleSided&&a.enable(11),L.flipSided&&a.enable(12),L.useDepthPacking&&a.enable(13),L.dithering&&a.enable(14),L.transmission&&a.enable(15),L.sheen&&a.enable(16),L.opaque&&a.enable(17),L.pointsUvs&&a.enable(18),L.decodeVideoTexture&&a.enable(19),L.decodeVideoTextureEmissive&&a.enable(20),L.alphaToCoverage&&a.enable(21),L.numLightProbeGrids>0&&a.enable(22),L.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){let L=f[x.type],H;if(L){let z=Pi[L];H=Lf.clone(z.uniforms)}else H=x.uniforms;return H}function C(x,L){let H=h.get(L);return H!==void 0?++H.usedTimes:(H=new Pv(i,L,x,s),c.push(H),h.set(L,H)),H}function y(x){if(--x.usedTimes===0){let L=c.indexOf(x);c[L]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function U(x){o.remove(x)}function D(){o.dispose()}return{getParameters:_,getProgramCacheKey:T,getUniforms:S,acquireProgram:C,releaseProgram:y,releaseShaderCache:U,programs:c,dispose:D}}function Nv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Uv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Qf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function jf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,_,T,g,p){let S=i[t];return S===void 0?(S={id:f.id,object:f,geometry:d,material:_,materialVariant:a(f),groupOrder:T,renderOrder:f.renderOrder,z:g,group:p},i[t]=S):(S.id=f.id,S.object=f,S.geometry=d,S.material=_,S.materialVariant=a(f),S.groupOrder=T,S.renderOrder=f.renderOrder,S.z=g,S.group=p),t++,S}function l(f,d,_,T,g,p,S){S.reversedDepth===!0&&(g=-g);let C=o(f,d,_,T,g,p);_.transmission>0?n.push(C):_.transparent===!0?s.push(C):e.push(C)}function c(f,d,_,T,g,p){let S=o(f,d,_,T,g,p);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):e.unshift(S)}function h(f,d){e.length>1&&e.sort(f||Uv),n.length>1&&n.sort(d||Qf),s.length>1&&s.sort(d||Qf)}function m(){for(let f=t,d=i.length;f<d;f++){let _=i[f];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:h}}function Fv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new jf,i.set(n,[a])):s>=r.length?(a=new jf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ov(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new mt};break;case"SpotLight":e={position:new B,direction:new B,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new mt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":e={color:new mt,position:new B,halfWidth:new B,halfHeight:new B};break}return i[t.id]=e,e}}}function Bv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zv=0;function kv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gv(i){let t=new Ov,e=Bv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new B);let s=new B,r=new pe,a=new pe;function o(c){let h=0,m=0,f=0;for(let Q=0;Q<9;Q++)n.probe[Q].set(0,0,0);let d=0,_=0,T=0,g=0,p=0,S=0,C=0,y=0,U=0,D=0,x=0,L=0,H=0,z=0;c.sort(kv);for(let Q=0,ot=c.length;Q<ot;Q++){let V=c[Q],rt=V.color,lt=V.intensity,it=V.distance,wt=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===ls?wt=V.shadow.map.texture:wt=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)h+=rt.r*lt,m+=rt.g*lt,f+=rt.b*lt;else if(V.isLightProbe){for(let ht=0;ht<9;ht++)n.probe[ht].addScaledVector(V.sh.coefficients[ht],lt);z++}else if(V.isSunLight){let ht=t.get(V);if(ht.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let st=V.shadow,J=e.get(V);J.shadowIntensity=st.intensity,J.shadowBias=st.bias,J.shadowNormalBias=st.normalBias,J.shadowRadius=st.radius,J.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),n.sunShadow[_]=J,n.sunShadowMap[_]=wt;let Xt=st.getViewportCount();for(let oe=0;oe<Xt;oe++)n.sunShadowMatrix[T+oe]=st.getMatrix(oe),n.sunShadowCascade[T+oe]=st._cascadeData[oe];T+=Xt,_++}n.sun[d]=ht,d++}else if(V.isDirectionalLight){let ht=t.get(V);if(ht.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){let st=V.shadow,J=e.get(V);J.shadowIntensity=st.intensity,J.shadowBias=st.bias,J.shadowNormalBias=st.normalBias,J.shadowRadius=st.radius,J.shadowMapSize=st.mapSize,n.directionalShadow[g]=J,n.directionalShadowMap[g]=wt,n.directionalShadowMatrix[g]=V.shadow.matrix,U++}n.directional[g]=ht,g++}else if(V.isSpotLight){let ht=t.get(V);ht.position.setFromMatrixPosition(V.matrixWorld),ht.color.copy(rt).multiplyScalar(lt),ht.distance=it,ht.coneCos=Math.cos(V.angle),ht.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),ht.decay=V.decay,n.spot[S]=ht;let st=V.shadow;if(V.map&&(n.spotLightMap[L]=V.map,L++,st.updateMatrices(V),V.castShadow&&H++),n.spotLightMatrix[S]=st.matrix,V.castShadow){let J=e.get(V);J.shadowIntensity=st.intensity,J.shadowBias=st.bias,J.shadowNormalBias=st.normalBias,J.shadowRadius=st.radius,J.shadowMapSize=st.mapSize,n.spotShadow[S]=J,n.spotShadowMap[S]=wt,x++}S++}else if(V.isRectAreaLight){let ht=t.get(V);ht.color.copy(rt).multiplyScalar(lt),ht.halfWidth.set(V.width*.5,0,0),ht.halfHeight.set(0,V.height*.5,0),n.rectArea[C]=ht,C++}else if(V.isPointLight){let ht=t.get(V);if(ht.color.copy(V.color).multiplyScalar(V.intensity),ht.distance=V.distance,ht.decay=V.decay,V.castShadow){let st=V.shadow,J=e.get(V);J.shadowIntensity=st.intensity,J.shadowBias=st.bias,J.shadowNormalBias=st.normalBias,J.shadowRadius=st.radius,J.shadowMapSize=st.mapSize,J.shadowCameraNear=st.camera.near,J.shadowCameraFar=st.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=wt,n.pointShadowMatrix[p]=V.shadow.matrix,D++}n.point[p]=ht,p++}else if(V.isHemisphereLight){let ht=t.get(V);ht.skyColor.copy(V.color).multiplyScalar(lt),ht.groundColor.copy(V.groundColor).multiplyScalar(lt),n.hemi[y]=ht,y++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=jt.LTC_FLOAT_1,n.rectAreaLTC2=jt.LTC_FLOAT_2):(n.rectAreaLTC1=jt.LTC_HALF_1,n.rectAreaLTC2=jt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=m,n.ambient[2]=f;let X=n.hash;(X.sunLength!==d||X.directionalLength!==g||X.pointLength!==p||X.spotLength!==S||X.rectAreaLength!==C||X.hemiLength!==y||X.numSunShadows!==_||X.numDirectionalShadows!==U||X.numPointShadows!==D||X.numSpotShadows!==x||X.numSpotMaps!==L||X.numLightProbes!==z)&&(n.sun.length=d,n.directional.length=g,n.spot.length=S,n.rectArea.length=C,n.point.length=p,n.hemi.length=y,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=U,n.directionalShadowMap.length=U,n.directionalShadowMatrix.length=U,n.pointShadow.length=D,n.pointShadowMap.length=D,n.pointShadowMatrix.length=D,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+L-H,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=H,n.numLightProbes=z,X.sunLength=d,X.directionalLength=g,X.pointLength=p,X.spotLength=S,X.rectAreaLength=C,X.hemiLength=y,X.numSunShadows=_,X.numDirectionalShadows=U,X.numPointShadows=D,X.numSpotShadows=x,X.numSpotMaps=L,X.numLightProbes=z,n.version=zv++)}function l(c,h){let m=0,f=0,d=0,_=0,T=0,g=0,p=h.matrixWorldInverse;for(let S=0,C=c.length;S<C;S++){let y=c[S];if(y.isSunLight){let U=n.sun[m];U.direction.setFromMatrixPosition(y.matrixWorld),U.direction.transformDirection(p),m++}else if(y.isDirectionalLight){let U=n.directional[f];U.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(p),f++}else if(y.isSpotLight){let U=n.spot[_];U.position.setFromMatrixPosition(y.matrixWorld),U.position.applyMatrix4(p),U.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),U.direction.sub(s),U.direction.transformDirection(p),_++}else if(y.isRectAreaLight){let U=n.rectArea[T];U.position.setFromMatrixPosition(y.matrixWorld),U.position.applyMatrix4(p),a.identity(),r.copy(y.matrixWorld),r.premultiply(p),a.extractRotation(r),U.halfWidth.set(y.width*.5,0,0),U.halfHeight.set(0,y.height*.5,0),U.halfWidth.applyMatrix4(a),U.halfHeight.applyMatrix4(a),T++}else if(y.isPointLight){let U=n.point[d];U.position.setFromMatrixPosition(y.matrixWorld),U.position.applyMatrix4(p),d++}else if(y.isHemisphereLight){let U=n.hemi[g];U.direction.setFromMatrixPosition(y.matrixWorld),U.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:n}}function tp(i){let t=new Gv(i),e=[],n=[],s=[];function r(m){h.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function l(){t.setup(e),s.sort((m,f)=>m.priority-f.priority||m.id-f.id)}function c(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Vv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new tp(i),t.set(s,[o])):r>=a.length?(o=new tp(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Wv=`uniform sampler2D shadow_pass;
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
}`,Xv=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],qv=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],ep=new pe,Va=new B,hu=new B;function Yv(i,t,e){let n=new Ti,s=new Nt,r=new Nt,a=new tn,o=new ll,l=new cl,c={},h=e.maxTextureSize,m={[os]:In,[In]:os,[Gn]:Gn},f=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:Hv,fragmentShader:Wv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let _=new We;_.setAttribute("position",new pn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new nn(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let p=this.type;this.render=function(D,x,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||D.length===0)return;this.type===Vd&&(de("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bs);let H=i.getRenderTarget(),z=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),Q=i.state;Q.setBlending(ws),Q.buffers.depth.getReversed()===!0?Q.buffers.color.setClear(0,0,0,0):Q.buffers.color.setClear(1,1,1,1),Q.buffers.depth.setTest(!0),Q.setScissorTest(!1);let ot=p!==this.type;ot&&x.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(rt=>rt.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,rt=D.length;V<rt;V++){let lt=D[V],it=lt.shadow;if(it===void 0){de("WebGLShadowMap:",lt,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;s.copy(it.mapSize);let wt=it.getFrameExtents();s.multiply(wt),r.copy(it.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/wt.x),s.x=r.x*wt.x,it.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/wt.y),s.y=r.y*wt.y,it.mapSize.y=r.y));let ht=i.state.buffers.depth.getReversed();if(it.camera._reversedDepth=ht,it.map===null||ot===!0){if(it.map!==null&&(it.map.depthTexture!==null&&(it.map.depthTexture.dispose(),it.map.depthTexture=null),it.map.dispose()),this.type===vr){if(lt.isPointLight){de("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}it.map=new Jn(s.x,s.y,{format:ls,type:gi,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),it.map.texture.name=lt.name+".shadowMap",it.map.depthTexture=new ki(s.x,s.y,Qn),it.map.depthTexture.name=lt.name+".shadowMapDepth",it.map.depthTexture.format=zi,it.map.depthTexture.compareFunction=null,it.map.depthTexture.minFilter=wn,it.map.depthTexture.magFilter=wn}else lt.isPointLight?(it.map=new Wa(s.x),it.map.depthTexture=new la(s.x,mi)):(it.map=new Jn(s.x,s.y),it.map.depthTexture=new ki(s.x,s.y,mi)),it.map.depthTexture.name=lt.name+".shadowMap",it.map.depthTexture.format=zi,this.type===bs?(it.map.depthTexture.compareFunction=ht?qh:Xh,it.map.depthTexture.minFilter=Pn,it.map.depthTexture.magFilter=Pn):(it.map.depthTexture.compareFunction=null,it.map.depthTexture.minFilter=wn,it.map.depthTexture.magFilter=wn);it.camera.updateProjectionMatrix()}it.map.isWebGLCubeRenderTarget!==!0&&(it.map.width!==s.x||it.map.height!==s.y)&&it.map.setSize(s.x,s.y);let st=it.map.isWebGLCubeRenderTarget?6:it.getViewportCount();lt.isPointLight!==!0&&it.updateMatrices(lt,L);let J=(it.camera.layers.mask&4294967294)!==0?it.camera.layers:L.layers;for(let Xt=0;Xt<st;Xt++){let oe=it.getCamera(Xt);if(lt.isPointLight){let pt=it.camera,Ut=it.matrix,Rt=lt.distance||pt.far;Rt!==pt.far&&(pt.far=Rt,pt.updateProjectionMatrix()),Va.setFromMatrixPosition(lt.matrixWorld),pt.position.copy(Va),hu.copy(pt.position),hu.add(Xv[Xt]),pt.up.copy(qv[Xt]),pt.lookAt(hu),pt.updateMatrixWorld(),Ut.makeTranslation(-Va.x,-Va.y,-Va.z),ep.multiplyMatrices(pt.projectionMatrix,pt.matrixWorldInverse),it._frustum.setFromProjectionMatrix(ep,pt.coordinateSystem,pt.reversedDepth)}if(it.map.isWebGLCubeRenderTarget)i.setRenderTarget(it.map,Xt),i.clear();else{Xt===0&&(i.setRenderTarget(it.map),i.clear());let pt=it.getViewport(Xt);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),Q.viewport(a)}n=it.getFrustum(Xt),y(x,L,oe,lt,J,this.type)}it.isPointLightShadow!==!0&&this.type===vr&&S(it,L),it.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(H,z,X)};function S(D,x){let L=t.update(T);f.defines.VSM_SAMPLES!==D.blurSamples&&(f.defines.VSM_SAMPLES=D.blurSamples,d.defines.VSM_SAMPLES=D.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),D.mapPass===null?D.mapPass=new Jn(s.x,s.y,{format:ls,type:gi}):(D.mapPass.width!==D.map.width||D.mapPass.height!==D.map.height)&&D.mapPass.setSize(D.map.width,D.map.height),f.uniforms.shadow_pass.value=D.map.depthTexture,f.uniforms.resolution.value.set(D.map.width,D.map.height),f.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(x,null,L,f,T,null),d.uniforms.shadow_pass.value=D.mapPass.texture,d.uniforms.resolution.value.set(D.map.width,D.map.height),d.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(x,null,L,d,T,null)}function C(D,x,L,H){let z=null,X=L.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(X!==void 0)z=X;else if(z=L.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let Q=z.uuid,ot=x.uuid,V=c[Q];V===void 0&&(V={},c[Q]=V);let rt=V[ot];rt===void 0&&(rt=z.clone(),V[ot]=rt,x.addEventListener("dispose",U)),z=rt}if(z.visible=x.visible,z.wireframe=x.wireframe,H===vr?z.side=x.shadowSide!==null?x.shadowSide:x.side:z.side=x.shadowSide!==null?x.shadowSide:m[x.side],z.alphaMap=x.alphaMap,z.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,z.map=x.map,z.clipShadows=x.clipShadows,z.clippingPlanes=x.clippingPlanes,z.clipIntersection=x.clipIntersection,z.displacementMap=x.displacementMap,z.displacementScale=x.displacementScale,z.displacementBias=x.displacementBias,z.wireframeLinewidth=x.wireframeLinewidth,z.linewidth=x.linewidth,L.isPointLight===!0&&z.isMeshDistanceMaterial===!0){let Q=i.properties.get(z);Q.light=L}return z}function y(D,x,L,H,z,X){if(D.visible===!1)return;if(D.layers.test(z)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&X===vr)&&(!D.frustumCulled||D.intersectsFrustum(n))){D.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,D.matrixWorld);let V=t.update(D),rt=D.material;if(Array.isArray(rt)){let lt=V.groups;for(let it=0,wt=lt.length;it<wt;it++){let ht=lt[it],st=rt[ht.materialIndex];if(st&&st.visible){let J=C(D,st,H,X);D.onBeforeShadow(i,D,x,L,V,J,ht),i.renderBufferDirect(L,null,V,J,D,ht),D.onAfterShadow(i,D,x,L,V,J,ht)}}}else if(rt.visible){let lt=C(D,rt,H,X);D.onBeforeShadow(i,D,x,L,V,lt,null),i.renderBufferDirect(L,null,V,lt,D,null),D.onAfterShadow(i,D,x,L,V,lt,null)}}let ot=D.children;for(let V=0,rt=ot.length;V<rt;V++)y(ot[V],x,L,H,z,X)}function U(D){D.target.removeEventListener("dispose",U);for(let L in c){let H=c[L],z=D.target.uuid;z in H&&(H[z].dispose(),delete H[z])}}}function Zv(i,t){function e(){let G=!1,yt=new tn,ft=null,At=new tn(0,0,0,0);return{setMask:function(Ft){ft!==Ft&&!G&&(i.colorMask(Ft,Ft,Ft,Ft),ft=Ft)},setLocked:function(Ft){G=Ft},setClear:function(Ft,It,Qt,Ee,Lt){Lt===!0&&(Ft*=Ee,It*=Ee,Qt*=Ee),yt.set(Ft,It,Qt,Ee),At.equals(yt)===!1&&(i.clearColor(Ft,It,Qt,Ee),At.copy(yt))},reset:function(){G=!1,ft=null,At.set(-1,0,0,0)}}}function n(){let G=!1,yt=!1,ft=null,At=null,Ft=null;return{setReversed:function(It){if(yt!==It){let Qt=t.get("EXT_clip_control");It?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),yt=It;let Ee=Ft;Ft=null,this.setClear(Ee)}},getReversed:function(){return yt},setTest:function(It){It?Jt(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(It){ft!==It&&!G&&(i.depthMask(It),ft=It)},setFunc:function(It){if(yt&&(It=wf[It]),At!==It){switch(It){case ko:i.depthFunc(i.NEVER);break;case Go:i.depthFunc(i.ALWAYS);break;case Vo:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case Ho:i.depthFunc(i.EQUAL);break;case Wo:i.depthFunc(i.GEQUAL);break;case Xo:i.depthFunc(i.GREATER);break;case qo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}At=It}},setLocked:function(It){G=It},setClear:function(It){Ft!==It&&(Ft=It,yt&&(It=1-It),i.clearDepth(It))},reset:function(){G=!1,ft=null,At=null,Ft=null,yt=!1}}}function s(){let G=!1,yt=null,ft=null,At=null,Ft=null,It=null,Qt=null,Ee=null,Lt=null;return{setTest:function(ce){G||(ce?Jt(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(ce){yt!==ce&&!G&&(i.stencilMask(ce),yt=ce)},setFunc:function(ce,ve,Yt){(ft!==ce||At!==ve||Ft!==Yt)&&(i.stencilFunc(ce,ve,Yt),ft=ce,At=ve,Ft=Yt)},setOp:function(ce,ve,Yt){(It!==ce||Qt!==ve||Ee!==Yt)&&(i.stencilOp(ce,ve,Yt),It=ce,Qt=ve,Ee=Yt)},setLocked:function(ce){G=ce},setClear:function(ce){Lt!==ce&&(i.clearStencil(ce),Lt=ce)},reset:function(){G=!1,yt=null,ft=null,At=null,Ft=null,It=null,Qt=null,Ee=null,Lt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},m={},f={},d=new WeakMap,_=[],T=null,g=!1,p=null,S=null,C=null,y=null,U=null,D=null,x=null,L=new mt(0,0,0),H=0,z=!1,X=null,Q=null,ot=null,V=null,rt=null,lt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),it=!1,wt=0,ht=i.getParameter(i.VERSION);ht.indexOf("WebGL")!==-1?(wt=parseFloat(/^WebGL (\d)/.exec(ht)[1]),it=wt>=1):ht.indexOf("OpenGL ES")!==-1&&(wt=parseFloat(/^OpenGL ES (\d)/.exec(ht)[1]),it=wt>=2);let st=null,J={},Xt=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),pt=new tn().fromArray(Xt),Ut=new tn().fromArray(oe);function Rt(G,yt,ft,At){let Ft=new Uint8Array(4),It=i.createTexture();i.bindTexture(G,It),i.texParameteri(G,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(G,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<ft;Qt++)G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,At,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(yt+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return It}let zt={};zt[i.TEXTURE_2D]=Rt(i.TEXTURE_2D,i.TEXTURE_2D,1),zt[i.TEXTURE_CUBE_MAP]=Rt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[i.TEXTURE_2D_ARRAY]=Rt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),zt[i.TEXTURE_3D]=Rt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Jt(i.DEPTH_TEST),a.setFunc(nr),te(!1),qt(Ah),Jt(i.CULL_FACE),Gt(ws);function Jt(G){h[G]!==!0&&(i.enable(G),h[G]=!0)}function he(G){h[G]!==!1&&(i.disable(G),h[G]=!1)}function ke(G,yt){return f[G]!==yt?(i.bindFramebuffer(G,yt),f[G]=yt,G===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=yt),G===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function fe(G,yt){let ft=_,At=!1;if(G){ft=d.get(yt),ft===void 0&&(ft=[],d.set(yt,ft));let Ft=G.textures;if(ft.length!==Ft.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let It=0,Qt=Ft.length;It<Qt;It++)ft[It]=i.COLOR_ATTACHMENT0+It;ft.length=Ft.length,At=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,At=!0);At&&i.drawBuffers(ft)}function Se(G){return T!==G?(i.useProgram(G),T=G,!0):!1}let Le={[Ts]:i.FUNC_ADD,[Wd]:i.FUNC_SUBTRACT,[Xd]:i.FUNC_REVERSE_SUBTRACT};Le[qd]=i.MIN,Le[Yd]=i.MAX;let St={[Zd]:i.ZERO,[Jd]:i.ONE,[$d]:i.SRC_COLOR,[Ph]:i.SRC_ALPHA,[nf]:i.SRC_ALPHA_SATURATE,[tf]:i.DST_COLOR,[Qd]:i.DST_ALPHA,[Kd]:i.ONE_MINUS_SRC_COLOR,[Ih]:i.ONE_MINUS_SRC_ALPHA,[ef]:i.ONE_MINUS_DST_COLOR,[jd]:i.ONE_MINUS_DST_ALPHA,[sf]:i.CONSTANT_COLOR,[rf]:i.ONE_MINUS_CONSTANT_COLOR,[af]:i.CONSTANT_ALPHA,[of]:i.ONE_MINUS_CONSTANT_ALPHA};function Gt(G,yt,ft,At,Ft,It,Qt,Ee,Lt,ce){if(G===ws){g===!0&&(he(i.BLEND),g=!1);return}if(g===!1&&(Jt(i.BLEND),g=!0),G!==Hd){if(G!==p||ce!==z){if((S!==Ts||U!==Ts)&&(i.blendEquation(i.FUNC_ADD),S=Ts,U=Ts),ce)switch(G){case yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eh:i.blendFunc(i.ONE,i.ONE);break;case Rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ch:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:xe("WebGLState: Invalid blending: ",G);break}else switch(G){case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Eh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Rh:xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ch:xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xe("WebGLState: Invalid blending: ",G);break}C=null,y=null,D=null,x=null,L.set(0,0,0),H=0,p=G,z=ce}return}Ft=Ft||yt,It=It||ft,Qt=Qt||At,(yt!==S||Ft!==U)&&(i.blendEquationSeparate(Le[yt],Le[Ft]),S=yt,U=Ft),(ft!==C||At!==y||It!==D||Qt!==x)&&(i.blendFuncSeparate(St[ft],St[At],St[It],St[Qt]),C=ft,y=At,D=It,x=Qt),(Ee.equals(L)===!1||Lt!==H)&&(i.blendColor(Ee.r,Ee.g,Ee.b,Lt),L.copy(Ee),H=Lt),p=G,z=!1}function kt(G,yt){G.side===Gn?he(i.CULL_FACE):Jt(i.CULL_FACE);let ft=G.side===In;yt&&(ft=!ft),te(ft),G.blending===yr&&G.transparent===!1?Gt(ws):Gt(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),a.setFunc(G.depthFunc),a.setTest(G.depthTest),a.setMask(G.depthWrite),r.setMask(G.colorWrite);let At=G.stencilWrite;o.setTest(At),At&&(o.setMask(G.stencilWriteMask),o.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),o.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),le(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?Jt(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(G){X!==G&&(G?i.frontFace(i.CW):i.frontFace(i.CCW),X=G)}function qt(G){G!==kd?(Jt(i.CULL_FACE),G!==Q&&(G===Ah?i.cullFace(i.BACK):G===Gd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),Q=G}function be(G){G!==ot&&(it&&i.lineWidth(G),ot=G)}function le(G,yt,ft){G?(Jt(i.POLYGON_OFFSET_FILL),(V!==yt||rt!==ft)&&(V=yt,rt=ft,a.getReversed()&&(yt=-yt,ft=-ft),i.polygonOffset(yt,ft))):he(i.POLYGON_OFFSET_FILL)}function Ne(G){G?Jt(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function Ce(G){G===void 0&&(G=i.TEXTURE0+lt-1),st!==G&&(i.activeTexture(G),st=G)}function Ve(G,yt,ft){ft===void 0&&(st===null?ft=i.TEXTURE0+lt-1:ft=st);let At=J[ft];At===void 0&&(At={type:void 0,texture:void 0},J[ft]=At),(At.type!==G||At.texture!==yt)&&(st!==ft&&(i.activeTexture(ft),st=ft),i.bindTexture(G,yt||zt[G]),At.type=G,At.texture=yt)}function Z(){let G=J[st];G!==void 0&&G.type!==void 0&&(i.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function ln(){try{i.compressedTexImage2D(...arguments)}catch(G){xe("WebGLState:",G)}}function ge(){try{i.compressedTexImage3D(...arguments)}catch(G){xe("WebGLState:",G)}}function Xe(){try{i.texSubImage2D(...arguments)}catch(G){xe("WebGLState:",G)}}function Ht(){try{i.texSubImage3D(...arguments)}catch(G){xe("WebGLState:",G)}}function rn(){try{i.compressedTexSubImage2D(...arguments)}catch(G){xe("WebGLState:",G)}}function ue(){try{i.compressedTexSubImage3D(...arguments)}catch(G){xe("WebGLState:",G)}}function _e(){try{i.texStorage2D(...arguments)}catch(G){xe("WebGLState:",G)}}function F(){try{i.texStorage3D(...arguments)}catch(G){xe("WebGLState:",G)}}function A(){try{i.texImage2D(...arguments)}catch(G){xe("WebGLState:",G)}}function j(){try{i.texImage3D(...arguments)}catch(G){xe("WebGLState:",G)}}function Tt(G){return m[G]!==void 0?m[G]:i.getParameter(G)}function Mt(G,yt){m[G]!==yt&&(i.pixelStorei(G,yt),m[G]=yt)}function Ct(G){pt.equals(G)===!1&&(i.scissor(G.x,G.y,G.z,G.w),pt.copy(G))}function Ot(G){Ut.equals(G)===!1&&(i.viewport(G.x,G.y,G.z,G.w),Ut.copy(G))}function gt(G,yt){let ft=c.get(yt);ft===void 0&&(ft=new WeakMap,c.set(yt,ft));let At=ft.get(G);At===void 0&&(At=i.getUniformBlockIndex(yt,G.name),i.uniformBlockBinding(yt,At,At),ft.set(G,At))}function xt(G,yt,ft){let Ft=c.get(yt).get(G);l[Ft]!==ft&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ft,ft),l[Ft]=ft)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},m={},st=null,J={},f={},l={},d=new WeakMap,_=[],T=null,g=!1,p=null,S=null,C=null,y=null,U=null,D=null,x=null,L=new mt(0,0,0),H=0,z=!1,X=null,Q=null,ot=null,V=null,rt=null,pt.set(0,0,i.canvas.width,i.canvas.height),Ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Jt,disable:he,bindFramebuffer:ke,drawBuffers:fe,useProgram:Se,setBlending:Gt,setMaterial:kt,setFlipSided:te,setCullFace:qt,setLineWidth:be,setPolygonOffset:le,setScissorTest:Ne,activeTexture:Ce,bindTexture:Ve,unbindTexture:Z,compressedTexImage2D:ln,compressedTexImage3D:ge,texImage2D:A,texImage3D:j,pixelStorei:Mt,getParameter:Tt,updateUBOMapping:gt,uniformBlockBinding:xt,texStorage2D:_e,texStorage3D:F,texSubImage2D:Xe,texSubImage3D:Ht,compressedTexSubImage2D:rn,compressedTexSubImage3D:ue,scissor:Ct,viewport:Ot,reset:Pt}}function Jv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap,m=new Set,f,d=new WeakMap,_=new Set,T=new FinalizationRegistry(F=>_.delete(F)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(F,A){return g?new OffscreenCanvas(F,A):Qr("canvas")}function S(F,A,j){let Tt=1,Mt=_e(F);if((Mt.width>j||Mt.height>j)&&(Tt=j/Math.max(Mt.width,Mt.height)),Tt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let Ct=Math.floor(Tt*Mt.width),Ot=Math.floor(Tt*Mt.height);f===void 0&&(f=p(Ct,Ot));let gt=A?p(Ct,Ot):f;return gt.width=Ct,gt.height=Ot,gt.getContext("2d").drawImage(F,0,0,Ct,Ot),de("WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+Ct+"x"+Ot+")."),gt}else return"data"in F&&de("WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),F;return F}function C(F){return F.generateMipmaps}function y(F){i.generateMipmap(F)}function U(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function D(F,A,j,Tt,Mt,Ct=!1){if(F!==null){if(i[F]!==void 0)return i[F];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Ot;Tt&&(Ot=t.get("EXT_texture_norm16"),Ot||de("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let gt=A;if(A===i.RED&&(j===i.FLOAT&&(gt=i.R32F),j===i.HALF_FLOAT&&(gt=i.R16F),j===i.UNSIGNED_BYTE&&(gt=i.R8),j===i.UNSIGNED_SHORT&&Ot&&(gt=Ot.R16_EXT),j===i.SHORT&&Ot&&(gt=Ot.R16_SNORM_EXT)),A===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(gt=i.R8UI),j===i.UNSIGNED_SHORT&&(gt=i.R16UI),j===i.UNSIGNED_INT&&(gt=i.R32UI),j===i.BYTE&&(gt=i.R8I),j===i.SHORT&&(gt=i.R16I),j===i.INT&&(gt=i.R32I)),A===i.RG&&(j===i.FLOAT&&(gt=i.RG32F),j===i.HALF_FLOAT&&(gt=i.RG16F),j===i.UNSIGNED_BYTE&&(gt=i.RG8),j===i.UNSIGNED_SHORT&&Ot&&(gt=Ot.RG16_EXT),j===i.SHORT&&Ot&&(gt=Ot.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(gt=i.RG8UI),j===i.UNSIGNED_SHORT&&(gt=i.RG16UI),j===i.UNSIGNED_INT&&(gt=i.RG32UI),j===i.BYTE&&(gt=i.RG8I),j===i.SHORT&&(gt=i.RG16I),j===i.INT&&(gt=i.RG32I)),A===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(gt=i.RGB8UI),j===i.UNSIGNED_SHORT&&(gt=i.RGB16UI),j===i.UNSIGNED_INT&&(gt=i.RGB32UI),j===i.BYTE&&(gt=i.RGB8I),j===i.SHORT&&(gt=i.RGB16I),j===i.INT&&(gt=i.RGB32I)),A===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(gt=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(gt=i.RGBA16UI),j===i.UNSIGNED_INT&&(gt=i.RGBA32UI),j===i.BYTE&&(gt=i.RGBA8I),j===i.SHORT&&(gt=i.RGBA16I),j===i.INT&&(gt=i.RGBA32I)),A===i.RGB&&(j===i.UNSIGNED_SHORT&&Ot&&(gt=Ot.RGB16_EXT),j===i.SHORT&&Ot&&(gt=Ot.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(gt=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(gt=i.R11F_G11F_B10F)),A===i.RGBA){let xt=Ct?Kr:Ge.getTransfer(Mt);j===i.FLOAT&&(gt=i.RGBA32F),j===i.HALF_FLOAT&&(gt=i.RGBA16F),j===i.UNSIGNED_BYTE&&(gt=xt===$e?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&Ot&&(gt=Ot.RGBA16_EXT),j===i.SHORT&&Ot&&(gt=Ot.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(gt=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(gt=i.RGB5_A1)}return(gt===i.R16F||gt===i.R32F||gt===i.RG16F||gt===i.RG32F||gt===i.RGBA16F||gt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function x(F,A){let j;return F?A===null||A===mi||A===Es?j=i.DEPTH24_STENCIL8:A===Qn?j=i.DEPTH32F_STENCIL8:A===Sr&&(j=i.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===mi||A===Es?j=i.DEPTH_COMPONENT24:A===Qn?j=i.DEPTH_COMPONENT32F:A===Sr&&(j=i.DEPTH_COMPONENT16),j}function L(F,A){return C(F)===!0||F.isFramebufferTexture&&F.minFilter!==wn&&F.minFilter!==Pn?Math.log2(Math.max(A.width,A.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?A.mipmaps.length:1}function H(F){let A=new WeakRef(F);n.get(F).__ref=A,_.add(A),T.register(F,A,A)}function z(F){let A=n.get(F).__ref;A!==void 0&&(_.delete(A),T.unregister(A))}function X(F){ot(F.target)}function Q(F){V(F.target)}function ot(F){F.removeEventListener("dispose",X),z(F),lt(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&m.delete(F)}function V(F){F.removeEventListener("dispose",Q),z(F),wt(F)}function rt(){for(let F of _){let A=F.deref();A!==void 0&&(A.isRenderTarget===!0?V(A):ot(A))}_.clear(),m.clear()}function lt(F){let A=n.get(F);if(A.__webglInit===void 0)return;let j=F.source,Tt=d.get(j);if(Tt){let Mt=Tt[A.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&it(F),Object.keys(Tt).length===0&&d.delete(j)}n.remove(F)}function it(F){let A=n.get(F);i.deleteTexture(A.__webglTexture);let j=F.source,Tt=d.get(j);delete Tt[A.__cacheKey],a.memory.textures--}function wt(F){let A=n.get(F);A.__depthDisposeCallback&&A.__depthDisposeCallback();let j=F.depthTexture;if(j&&j.renderTarget===F&&ot(j),F.isWebGLCubeRenderTarget)for(let Mt=0;Mt<6;Mt++){if(Array.isArray(A.__webglFramebuffer[Mt]))for(let Ct=0;Ct<A.__webglFramebuffer[Mt].length;Ct++)i.deleteFramebuffer(A.__webglFramebuffer[Mt][Ct]);else i.deleteFramebuffer(A.__webglFramebuffer[Mt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[Mt])}else{if(Array.isArray(A.__webglFramebuffer))for(let Mt=0;Mt<A.__webglFramebuffer.length;Mt++)i.deleteFramebuffer(A.__webglFramebuffer[Mt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let Mt=0;Mt<A.__webglColorRenderbuffer.length;Mt++)A.__webglColorRenderbuffer[Mt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[Mt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Tt=F.textures;for(let Mt=0,Ct=Tt.length;Mt<Ct;Mt++){let Ot=n.get(Tt[Mt]);Ot.__webglTexture&&(i.deleteTexture(Ot.__webglTexture),a.memory.textures--),n.remove(Tt[Mt])}n.remove(F)}let ht=0;function st(){ht=0}function J(){return ht}function Xt(F){ht=F}function oe(){let F=ht;return F>=s.maxTextures&&de("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),ht+=1,F}function pt(F){let A=[];return A.push(F.wrapS),A.push(F.wrapT),A.push(F.wrapR||0),A.push(F.magFilter),A.push(F.minFilter),A.push(F.anisotropy),A.push(F.internalFormat),A.push(F.format),A.push(F.type),A.push(F.generateMipmaps),A.push(F.mipmapsAutoUpdate),A.push(F.premultiplyAlpha),A.push(F.flipY),A.push(F.unpackAlignment),A.push(F.colorSpace),A.join()}function Ut(F,A){let j=n.get(F);if(F.isVideoTexture&&rn(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&j.__version!==F.version){let Tt=F.image;if(Tt===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(Tt.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(j,F,A);return}}else F.isExternalTexture&&(j.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+A)}function Rt(F,A){let j=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&j.__version!==F.version){kt(j,F,A);return}else F.isExternalTexture&&(j.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+A)}function zt(F,A){let j=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&j.__version!==F.version){kt(j,F,A);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+A)}function Jt(F,A){let j=n.get(F);if(F.version>0&&j.__version!==F.version){te(j,F,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+A)}let he={[ui]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[Yo]:i.MIRRORED_REPEAT},ke={[wn]:i.NEAREST,[uf]:i.NEAREST_MIPMAP_NEAREST,[Na]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[Tl]:i.LINEAR_MIPMAP_NEAREST,[Vi]:i.LINEAR_MIPMAP_LINEAR},fe={[mf]:i.NEVER,[Yh]:i.ALWAYS,[gf]:i.LESS,[Xh]:i.LEQUAL,[_f]:i.EQUAL,[qh]:i.GEQUAL,[xf]:i.GREATER,[vf]:i.NOTEQUAL};function Se(F,A){if(A.type===Qn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===Pn||A.magFilter===Tl||A.magFilter===Na||A.magFilter===Vi||A.minFilter===Pn||A.minFilter===Tl||A.minFilter===Na||A.minFilter===Vi)&&de("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,he[A.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,he[A.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,he[A.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,ke[A.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,ke[A.minFilter]),A.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,fe[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===wn||A.minFilter!==Na&&A.minFilter!==Vi||A.type===Qn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Le(F,A){let j=!1;F.__webglInit===void 0&&(F.__webglInit=!0,A.addEventListener("dispose",X),H(A));let Tt=A.source,Mt=d.get(Tt);Mt===void 0&&(Mt={},d.set(Tt,Mt));let Ct=pt(A);if(Ct!==F.__cacheKey){Mt[Ct]===void 0&&(Mt[Ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),Mt[Ct].usedTimes++;let Ot=Mt[F.__cacheKey];Ot!==void 0&&(Mt[F.__cacheKey].usedTimes--,Ot.usedTimes===0&&it(A)),F.__cacheKey=Ct,F.__webglTexture=Mt[Ct].texture}return j}function St(F,A,j){return Math.floor(Math.floor(F/j)/A)}function Gt(F,A,j,Tt){let Ct=F.updateRanges;if(Ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,j,Tt,A.data);else{Ct.sort((G,yt)=>G.start-yt.start);let Ot=0;for(let G=1;G<Ct.length;G++){let yt=Ct[Ot],ft=Ct[G],At=yt.start+yt.count,Ft=St(ft.start,A.width,4),It=St(yt.start,A.width,4);ft.start<=At+1&&Ft===It&&St(ft.start+ft.count-1,A.width,4)===Ft?yt.count=Math.max(yt.count,ft.start+ft.count-yt.start):(++Ot,Ct[Ot]=ft)}Ct.length=Ot+1;let gt=e.getParameter(i.UNPACK_ROW_LENGTH),xt=e.getParameter(i.UNPACK_SKIP_PIXELS),Pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let G=0,yt=Ct.length;G<yt;G++){let ft=Ct[G],At=Math.floor(ft.start/4),Ft=Math.ceil(ft.count/4),It=At%A.width,Qt=Math.floor(At/A.width),Ee=Ft,Lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,It),e.pixelStorei(i.UNPACK_SKIP_ROWS,Qt),e.texSubImage2D(i.TEXTURE_2D,0,It,Qt,Ee,Lt,j,Tt,A.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,gt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function kt(F,A,j){let Tt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Tt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Tt=i.TEXTURE_3D);let Mt=Le(F,A),Ct=A.source;e.bindTexture(Tt,F.__webglTexture,i.TEXTURE0+j);let Ot=n.get(Ct);if(Ct.version!==Ot.__version||Mt===!0){if(e.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let Lt=Ge.getPrimaries(Ge.workingColorSpace),ce=A.colorSpace===Wi?null:Ge.getPrimaries(A.colorSpace),ve=A.colorSpace===Wi||Lt===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let xt=S(A.image,!1,s.maxTextureSize);xt=ue(A,xt);let Pt=r.convert(A.format,A.colorSpace),G=r.convert(A.type),yt=D(A.internalFormat,Pt,G,A.normalized,A.colorSpace,A.isVideoTexture);Se(Tt,A);let ft,At=A.mipmaps,Ft=A.isVideoTexture!==!0,It=Ot.__version===void 0||Mt===!0,Qt=Ct.dataReady,Ee=L(A,xt);if(A.isDepthTexture)yt=x(A.format===Hi,A.type),It&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,yt,xt.width,xt.height):e.texImage2D(i.TEXTURE_2D,0,yt,xt.width,xt.height,0,Pt,G,null));else if(A.isDataTexture)if(At.length>0){Ft&&It&&e.texStorage2D(i.TEXTURE_2D,Ee,yt,At[0].width,At[0].height);for(let Lt=0,ce=At.length;Lt<ce;Lt++)ft=At[Lt],Ft?Qt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,ft.width,ft.height,Pt,G,ft.data):e.texImage2D(i.TEXTURE_2D,Lt,yt,ft.width,ft.height,0,Pt,G,ft.data);A.generateMipmaps=!1}else Ft?(It&&e.texStorage2D(i.TEXTURE_2D,Ee,yt,xt.width,xt.height),Qt&&Gt(A,xt,Pt,G)):e.texImage2D(i.TEXTURE_2D,0,yt,xt.width,xt.height,0,Pt,G,xt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ft&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,yt,At[0].width,At[0].height,xt.depth);for(let Lt=0,ce=At.length;Lt<ce;Lt++)if(ft=At[Lt],A.format!==ri)if(Pt!==null)if(Ft){if(Qt)if(A.layerUpdates.size>0){let ve=iu(ft.width,ft.height,A.format,A.type);for(let Yt of A.layerUpdates){let qe=ft.data.subarray(Yt*ve/ft.data.BYTES_PER_ELEMENT,(Yt+1)*ve/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,Yt,ft.width,ft.height,1,Pt,qe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,0,ft.width,ft.height,xt.depth,Pt,ft.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Lt,yt,ft.width,ft.height,xt.depth,0,ft.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?Qt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Lt,0,0,0,ft.width,ft.height,xt.depth,Pt,G,ft.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Lt,yt,ft.width,ft.height,xt.depth,0,Pt,G,ft.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Ft&&It&&e.texStorage2D(i.TEXTURE_2D,Ee,yt,At[0].width,At[0].height);for(let Lt=0,ce=At.length;Lt<ce;Lt++)ft=At[Lt],A.format!==ri?Pt!==null?Ft?Qt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Lt,0,0,ft.width,ft.height,Pt,ft.data):e.compressedTexImage2D(i.TEXTURE_2D,Lt,yt,ft.width,ft.height,0,ft.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?Qt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,ft.width,ft.height,Pt,G,ft.data):e.texImage2D(i.TEXTURE_2D,Lt,yt,ft.width,ft.height,0,Pt,G,ft.data)}else if(A.isDataArrayTexture)if(Ft){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ee,yt,xt.width,xt.height,xt.depth),Qt)if(A.layerUpdates.size>0){let Lt=iu(xt.width,xt.height,A.format,A.type);for(let ce of A.layerUpdates){let ve=xt.data.subarray(ce*Lt/xt.data.BYTES_PER_ELEMENT,(ce+1)*Lt/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ce,xt.width,xt.height,1,Pt,G,ve)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Pt,G,xt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,yt,xt.width,xt.height,xt.depth,0,Pt,G,xt.data);else if(A.isData3DTexture)Ft?(It&&e.texStorage3D(i.TEXTURE_3D,Ee,yt,xt.width,xt.height,xt.depth),Qt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Pt,G,xt.data)):e.texImage3D(i.TEXTURE_3D,0,yt,xt.width,xt.height,xt.depth,0,Pt,G,xt.data);else if(A.isFramebufferTexture){if(It)if(Ft)e.texStorage2D(i.TEXTURE_2D,Ee,yt,xt.width,xt.height);else{let Lt=xt.width,ce=xt.height;for(let ve=0;ve<Ee;ve++)e.texImage2D(i.TEXTURE_2D,ve,yt,Lt,ce,0,Pt,G,null),Lt>>=1,ce>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let Lt=i.canvas;if(Lt.hasAttribute("layoutsubtree")||Lt.setAttribute("layoutsubtree","true"),xt.parentNode!==Lt){Lt.appendChild(xt),m.add(A),Lt.onpaint=ce=>{let ve=ce.changedElements;for(let Yt of m)ve.includes(Yt.image)&&(Yt.needsUpdate=!0)},Lt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,xt);else{let ve=i.RGBA,Yt=i.RGBA,qe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ve,Yt,qe,xt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(At.length>0){if(Ft&&It){let Lt=_e(At[0]);e.texStorage2D(i.TEXTURE_2D,Ee,yt,Lt.width,Lt.height)}for(let Lt=0,ce=At.length;Lt<ce;Lt++)ft=At[Lt],Ft?Qt&&e.texSubImage2D(i.TEXTURE_2D,Lt,0,0,Pt,G,ft):e.texImage2D(i.TEXTURE_2D,Lt,yt,Pt,G,ft);A.generateMipmaps=!1}else if(Ft){if(It){let Lt=_e(xt);e.texStorage2D(i.TEXTURE_2D,Ee,yt,Lt.width,Lt.height)}Qt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,G,xt)}else e.texImage2D(i.TEXTURE_2D,0,yt,Pt,G,xt);C(A)&&A.mipmapsAutoUpdate===!0&&y(Tt),Ot.__version=Ct.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function te(F,A,j){if(A.image.length!==6)return;let Tt=Le(F,A),Mt=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+j);let Ct=n.get(Mt);if(Mt.version!==Ct.__version||Tt===!0){e.activeTexture(i.TEXTURE0+j);let Ot=Ge.getPrimaries(Ge.workingColorSpace),gt=A.colorSpace===Wi?null:Ge.getPrimaries(A.colorSpace),xt=A.colorSpace===Wi||Ot===gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Pt=A.isCompressedTexture||A.image[0].isCompressedTexture,G=A.image[0]&&A.image[0].isDataTexture,yt=[];for(let Yt=0;Yt<6;Yt++)!Pt&&!G?yt[Yt]=S(A.image[Yt],!0,s.maxCubemapSize):yt[Yt]=G?A.image[Yt].image:A.image[Yt],yt[Yt]=ue(A,yt[Yt]);let ft=yt[0],At=r.convert(A.format,A.colorSpace),Ft=r.convert(A.type),It=D(A.internalFormat,At,Ft,A.normalized,A.colorSpace),Qt=A.isVideoTexture!==!0,Ee=Ct.__version===void 0||Tt===!0,Lt=Mt.dataReady,ce=L(A,ft);Se(i.TEXTURE_CUBE_MAP,A);let ve;if(A.isDepthTexture){if(It=x(A.format===Hi,A.type),Ee)if(Qt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,It,ft.width,ft.height);else for(let Yt=0;Yt<6;Yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,It,ft.width,ft.height,0,At,Ft,null)}else if(Pt){Qt&&Ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,It,ft.width,ft.height);for(let Yt=0;Yt<6;Yt++){ve=yt[Yt].mipmaps;for(let qe=0;qe<ve.length;qe++){let hn=ve[qe];A.format!==ri?At!==null?Qt?Lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,qe,0,0,hn.width,hn.height,At,hn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,qe,It,hn.width,hn.height,0,hn.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,qe,0,0,hn.width,hn.height,At,Ft,hn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,qe,It,hn.width,hn.height,0,At,Ft,hn.data)}}}else{if(ve=A.mipmaps,Qt&&Ee){ve.length>0&&ce++;let Yt=_e(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ce,It,Yt.width,Yt.height)}for(let Yt=0;Yt<6;Yt++)if(G){Qt?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,0,0,yt[Yt].width,yt[Yt].height,At,Ft,yt[Yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,It,yt[Yt].width,yt[Yt].height,0,At,Ft,yt[Yt].data);for(let qe=0;qe<ve.length;qe++){let _i=ve[qe].image[Yt].image;Qt?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,qe+1,0,0,_i.width,_i.height,At,Ft,_i.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,qe+1,It,_i.width,_i.height,0,At,Ft,_i.data)}}else{Qt?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,0,0,At,Ft,yt[Yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,0,It,At,Ft,yt[Yt]);for(let qe=0;qe<ve.length;qe++){let hn=ve[qe];Qt?Lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,qe+1,0,0,At,Ft,hn.image[Yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Yt,qe+1,It,At,Ft,hn.image[Yt])}}}C(A)&&A.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Ct.__version=Mt.version,A.onUpdate&&A.onUpdate(A)}F.__version=A.version}function qt(F,A,j,Tt,Mt,Ct){let Ot=r.convert(j.format,j.colorSpace),gt=r.convert(j.type),xt=D(j.internalFormat,Ot,gt,j.normalized,j.colorSpace),Pt=n.get(A),G=n.get(j);if(G.__renderTarget=A,!Pt.__hasExternalTextures){let yt=Math.max(1,A.width>>Ct),ft=Math.max(1,A.height>>Ct);Mt===i.TEXTURE_3D||Mt===i.TEXTURE_2D_ARRAY?e.texImage3D(Mt,Ct,xt,yt,ft,A.depth,0,Ot,gt,null):e.texImage2D(Mt,Ct,xt,yt,ft,0,Ot,gt,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),Ht(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,Mt,G.__webglTexture,0,Xe(A)):(Mt===i.TEXTURE_2D||Mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Tt,Mt,G.__webglTexture,Ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function be(F,A,j){if(i.bindRenderbuffer(i.RENDERBUFFER,F),A.depthBuffer){let Tt=A.depthTexture,Mt=Tt&&Tt.isDepthTexture?Tt.type:null,Ct=x(A.stencilBuffer,Mt),Ot=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ht(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe(A),Ct,A.width,A.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe(A),Ct,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,F)}else{let Tt=A.textures;for(let Mt=0;Mt<Tt.length;Mt++){let Ct=Tt[Mt],Ot=r.convert(Ct.format,Ct.colorSpace),gt=r.convert(Ct.type),xt=D(Ct.internalFormat,Ot,gt,Ct.normalized,Ct.colorSpace);Ht(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe(A),xt,A.width,A.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe(A),xt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,xt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function le(F,A,j){let Tt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Mt=n.get(A.depthTexture);Mt.__renderTarget=A;let Ct=Tt?A.depthTexture.image[0]:A.depthTexture.image;(!Mt.__webglTexture||Ct.width!==A.width||Ct.height!==A.height)&&(Ct.width=A.width,Ct.height=A.height,A.depthTexture.needsUpdate=!0),Tt?Jt(A.depthTexture,0):Ut(A.depthTexture,0);let Ot=Mt.__webglTexture,gt=Xe(A),xt=Tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,Pt=A.depthTexture.format===Hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===zi)Ht(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,xt,Ot,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,xt,Ot,0);else if(A.depthTexture.format===Hi)Ht(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,xt,Ot,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,xt,Ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ne(F){let A=n.get(F),j=F.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==F.depthTexture){let Tt=F.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Tt){let Mt=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Tt.removeEventListener("dispose",Mt)};Tt.addEventListener("dispose",Mt),A.__depthDisposeCallback=Mt}A.__boundDepthTexture=Tt}if(F.depthTexture&&!A.__autoAllocateDepthBuffer)if(j)for(let Tt=0;Tt<6;Tt++)le(A.__webglFramebuffer[Tt],F,Tt);else F.texture.mipmaps.length>0?le(A.__webglFramebuffer[0],F,0):le(A.__webglFramebuffer,F,0);else if(j){A.__webglDepthbuffer=[];for(let Tt=0;Tt<6;Tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Tt]),A.__webglDepthbuffer[Tt]===void 0)A.__webglDepthbuffer[Tt]=i.createRenderbuffer(),be(A.__webglDepthbuffer[Tt],F,!1);else{let Mt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=A.__webglDepthbuffer[Tt];i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,Ct)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),be(A.__webglDepthbuffer,F,!1);else{let Mt=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,Ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(F,A,j){let Tt=n.get(F);A!==void 0&&qt(Tt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Ne(F)}function Ve(F){let A=F.texture,j=n.get(F),Tt=n.get(A);F.addEventListener("dispose",Q),H(F);let Mt=F.textures,Ct=F.isWebGLCubeRenderTarget===!0,Ot=Mt.length>1;if(Ot||(Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture()),Tt.__version=A.version,a.memory.textures++),Ct){j.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(A.mipmaps.length>0){j.__webglFramebuffer[gt]=[];for(let xt=0;xt<A.mipmaps.length;xt++)j.__webglFramebuffer[gt][xt]=i.createFramebuffer()}else j.__webglFramebuffer[gt]=i.createFramebuffer()}else{if(A.mipmaps.length>0){j.__webglFramebuffer=[];for(let gt=0;gt<A.mipmaps.length;gt++)j.__webglFramebuffer[gt]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let gt=0,xt=Mt.length;gt<xt;gt++){let Pt=n.get(Mt[gt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&Ht(F)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let gt=0;gt<Mt.length;gt++){let xt=Mt[gt];j.__webglColorRenderbuffer[gt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[gt]);let Pt=r.convert(xt.format,xt.colorSpace),G=r.convert(xt.type),yt=D(xt.internalFormat,Pt,G,xt.normalized,xt.colorSpace,F.isXRRenderTarget===!0),ft=Xe(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,yt,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,j.__webglColorRenderbuffer[gt])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),be(j.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(i.TEXTURE_CUBE_MAP,Tt.__webglTexture),Se(i.TEXTURE_CUBE_MAP,A);for(let gt=0;gt<6;gt++)if(A.mipmaps.length>0)for(let xt=0;xt<A.mipmaps.length;xt++)qt(j.__webglFramebuffer[gt][xt],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,xt);else qt(j.__webglFramebuffer[gt],F,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);C(A)?y(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(Ot){for(let gt=0,xt=Mt.length;gt<xt;gt++){let Pt=Mt[gt],G=n.get(Pt),yt=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(yt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,G.__webglTexture),Se(yt,Pt),qt(j.__webglFramebuffer,F,Pt,i.COLOR_ATTACHMENT0+gt,yt,0),C(Pt)&&y(yt)}e.unbindTexture()}else{let gt=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(gt=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(gt,Tt.__webglTexture),Se(gt,A),A.mipmaps.length>0)for(let xt=0;xt<A.mipmaps.length;xt++)qt(j.__webglFramebuffer[xt],F,A,i.COLOR_ATTACHMENT0,gt,xt);else qt(j.__webglFramebuffer,F,A,i.COLOR_ATTACHMENT0,gt,0);C(A)?y(gt):A.mipmaps.length>0&&i.texParameteri(gt,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&Ne(F)}function Z(F){let A=F.textures;for(let j=0,Tt=A.length;j<Tt;j++){let Mt=A[j];if(C(Mt)&&Mt.mipmapsAutoUpdate===!0){let Ct=U(F),Ot=n.get(Mt).__webglTexture;e.bindTexture(Ct,Ot),y(Ct),e.unbindTexture()}}}let ln=[];function ge(F){if(F.samples>0){if(Ht(F)===!1){let A=F.textures,j=F.width,Tt=F.height,Mt=i.COLOR_BUFFER_BIT,Ct=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(F),gt=A.length>1;if(gt)for(let Pt=0;Pt<A.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Pt=0;Pt<A.length;Pt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(Mt|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(Mt|=i.STENCIL_BUFFER_BIT)),gt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Pt]);let G=n.get(A[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,G,0)}i.blitFramebuffer(0,0,j,Tt,0,0,j,Tt,Mt,i.NEAREST),l===!0&&(ln.length=0,ln.push(i.COLOR_ATTACHMENT0+Pt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&ln.push(Ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ln))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),gt)for(let Pt=0;Pt<A.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Pt]);let G=n.get(A[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,G,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let A=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Xe(F){return Math.min(s.maxSamples,F.samples)}function Ht(F){let A=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function rn(F){let A=a.render.frame;h.get(F)!==A&&(h.set(F,A),F.update())}function ue(F,A){let j=F.colorSpace,Tt=F.format,Mt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||j!==$r&&j!==Wi&&(Ge.getTransfer(j)===$e?(Tt!==ri||Mt!==Wn)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xe("WebGLTextures: Unsupported texture color space:",j)),A}function _e(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=oe,this.resetTextureUnits=st,this.getTextureUnits=J,this.setTextureUnits=Xt,this.setTexture2D=Ut,this.setTexture2DArray=Rt,this.setTexture3D=zt,this.setTextureCube=Jt,this.rebindTextures=Ce,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=qt,this.useMultisampledRTT=Ht,this.dispose=rt}function $v(i,t){function e(n,s=Wi){let r,a=Ge.getTransfer(s);if(n===Wn)return i.UNSIGNED_BYTE;if(n===El)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Vh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===zh)return i.BYTE;if(n===kh)return i.SHORT;if(n===Sr)return i.UNSIGNED_SHORT;if(n===Al)return i.INT;if(n===mi)return i.UNSIGNED_INT;if(n===Qn)return i.FLOAT;if(n===gi)return i.HALF_FLOAT;if(n===Hh)return i.ALPHA;if(n===Wh)return i.RGB;if(n===ri)return i.RGBA;if(n===zi)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===br)return i.RED;if(n===Cl)return i.RED_INTEGER;if(n===ls)return i.RG;if(n===Pl)return i.RG_INTEGER;if(n===Il)return i.RGBA_INTEGER;if(n===Ua||n===Fa||n===Oa||n===Ba)if(a===$e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ll||n===Dl||n===Nl||n===Ul)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ll)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Fl||n===Ol||n===Bl||n===zl||n===kl||n===za||n===Gl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Fl||n===Ol)return a===$e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Bl)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===zl)return r.COMPRESSED_R11_EAC;if(n===kl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===za)return r.COMPRESSED_RG11_EAC;if(n===Gl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl||n===Ql||n===jl||n===tc||n===ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Vl)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hl)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wl)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Xl)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ql)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Yl)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Zl)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Jl)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$l)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Kl)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ql)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jl)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tc)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ec)return a===$e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===nc||n===ic||n===sc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===nc)return a===$e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===rc||n===ac||n===ka||n===oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===rc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ac)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qv=`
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

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new si({vertexShader:Kv,fragmentShader:Qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new nn(new mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xu=class extends bi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,m=null,f=null,d=null,_=null,T=typeof XRWebGLBinding<"u",g=new _u,p={},S=e.getContextAttributes(),C=null,y=null,U=[],D=[],x=new Nt,L=null,H=null,z=new On;z.viewport=new tn;let X=new On;X.viewport=new tn;let Q=[z,X],ot=new yl,V=null,rt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(pt){let Ut=U[pt];return Ut===void 0&&(Ut=new or,U[pt]=Ut),Ut.getTargetRaySpace()},this.getControllerGrip=function(pt){let Ut=U[pt];return Ut===void 0&&(Ut=new or,U[pt]=Ut),Ut.getGripSpace()},this.getHand=function(pt){let Ut=U[pt];return Ut===void 0&&(Ut=new or,U[pt]=Ut),Ut.getHandSpace()};function lt(pt){let Ut=D.indexOf(pt.inputSource);if(Ut===-1)return;let Rt=U[Ut];Rt!==void 0&&(Rt.update(pt.inputSource,pt.frame,c||a),Rt.dispatchEvent({type:pt.type,data:pt.inputSource}))}function it(){s.removeEventListener("select",lt),s.removeEventListener("selectstart",lt),s.removeEventListener("selectend",lt),s.removeEventListener("squeeze",lt),s.removeEventListener("squeezestart",lt),s.removeEventListener("squeezeend",lt),s.removeEventListener("end",it),s.removeEventListener("inputsourceschange",wt);for(let pt=0;pt<U.length;pt++){let Ut=D[pt];Ut!==null&&(D[pt]=null,U[pt].disconnect(Ut))}V=null,rt=null,g.reset();for(let pt in p)delete p[pt];if(t.setRenderTarget(C),d=null,f=null,m=null,s=null,y=null,oe.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(x.width,x.height,!1),H!==null){let pt=H.camera;pt.fov=H.fov,pt.zoom=H.zoom,pt.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(pt){r=pt,n.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(pt){o=pt,n.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(pt){c=pt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return m===null&&T&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(pt){if(s=pt,s!==null){if(C=t.getRenderTarget(),s.addEventListener("select",lt),s.addEventListener("selectstart",lt),s.addEventListener("selectend",lt),s.addEventListener("squeeze",lt),s.addEventListener("squeezestart",lt),s.addEventListener("squeezeend",lt),s.addEventListener("end",it),s.addEventListener("inputsourceschange",wt),S.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(x),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,zt=null,Jt=null;S.depth&&(Jt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=S.stencil?Hi:zi,zt=S.stencil?Es:mi);let he={colorFormat:e.RGBA8,depthFormat:Jt,scaleFactor:r};m=this.getBinding(),f=m.createProjectionLayer(he),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Jn(f.textureWidth,f.textureHeight,{format:ri,type:Wn,depthTexture:new ki(f.textureWidth,f.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Rt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Jn(d.framebufferWidth,d.framebufferHeight,{format:ri,type:Wn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),oe.setContext(s),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function wt(pt){for(let Ut=0;Ut<pt.removed.length;Ut++){let Rt=pt.removed[Ut],zt=D.indexOf(Rt);zt>=0&&(D[zt]=null,U[zt].disconnect(Rt))}for(let Ut=0;Ut<pt.added.length;Ut++){let Rt=pt.added[Ut],zt=D.indexOf(Rt);if(zt===-1){for(let he=0;he<U.length;he++)if(he>=D.length){D.push(Rt),zt=he;break}else if(D[he]===null){D[he]=Rt,zt=he;break}if(zt===-1)break}let Jt=U[zt];Jt&&Jt.connect(Rt)}}function ht(pt,Ut){Ut===null?pt.matrixWorld.copy(pt.matrix):pt.matrixWorld.multiplyMatrices(Ut.matrixWorld,pt.matrix),pt.matrixWorldInverse.copy(pt.matrixWorld).invert()}this.updateCamera=function(pt){if(s===null)return;let Ut=pt.near,Rt=pt.far;g.texture!==null&&(g.depthNear>0&&(Ut=g.depthNear),g.depthFar>0&&(Rt=g.depthFar)),ot.near=X.near=z.near=Ut,ot.far=X.far=z.far=Rt,(V!==ot.near||rt!==ot.far)&&(s.updateRenderState({depthNear:ot.near,depthFar:ot.far}),V=ot.near,rt=ot.far),ot.layers.mask=pt.layers.mask|6,z.layers.mask=ot.layers.mask&-5,X.layers.mask=ot.layers.mask&-3;let zt=pt.parent,Jt=ot.cameras;ht(ot,zt);for(let he=0;he<Jt.length;he++)ht(Jt[he],zt);ot.projectionMatrix.copy(z.projectionMatrix),ot.projectionMatrixInverse.copy(z.projectionMatrixInverse),H===null&&pt.isPerspectiveCamera&&(H={camera:pt,fov:pt.fov,zoom:pt.zoom}),st(pt,ot,zt)};function st(pt,Ut,Rt){Rt===null?pt.matrix.copy(Ut.matrixWorld):(pt.matrix.copy(Rt.matrixWorld),pt.matrix.invert(),pt.matrix.multiply(Ut.matrixWorld)),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.updateMatrixWorld(!0),pt.projectionMatrix.copy(Ut.projectionMatrix),pt.projectionMatrixInverse.copy(Ut.projectionMatrixInverse),pt.isPerspectiveCamera&&(pt.fov=rr*2*Math.atan(1/pt.projectionMatrix.elements[5]),pt.zoom=1)}this.getCamera=function(){return ot},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(pt){l=pt,f!==null&&(f.fixedFoveation=pt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=pt)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(ot)},this.getCameraTexture=function(pt){return p[pt]};let J=null;function Xt(pt,Ut){if(h=Ut.getViewerPose(c||a),_=Ut,h!==null){let Rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let zt=!1;Rt.length!==ot.cameras.length&&(ot.cameras.length=0,zt=!0);for(let fe=0;fe<Rt.length;fe++){let Se=Rt[fe],Le=null;if(d!==null)Le=d.getViewport(Se);else{let Gt=m.getViewSubImage(f,Se);Le=Gt.viewport,fe===0&&(t.setRenderTargetTextures(y,Gt.colorTexture,Gt.depthStencilTexture),t.setRenderTarget(y))}let St=Q[fe];St===void 0&&(St=new On,St.layers.enable(fe),St.viewport=new tn,Q[fe]=St),St.matrix.fromArray(Se.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(Se.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(Le.x,Le.y,Le.width,Le.height),fe===0&&(ot.matrix.copy(St.matrix),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale)),zt===!0&&ot.cameras.push(St)}let Jt=s.enabledFeatures;if(Jt&&Jt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){m=n.getBinding();let fe=m.getDepthInformation(Rt[0]);fe&&fe.isValid&&fe.texture&&g.init(fe,s.renderState)}if(Jt&&Jt.includes("camera-access")&&T){t.state.unbindTexture(),m=n.getBinding();for(let fe=0;fe<Rt.length;fe++){let Se=Rt[fe].camera;if(Se){let Le=p[Se];Le||(Le=new ca,p[Se]=Le);let St=m.getCameraImage(Se);Le.sourceTexture=St}}}}for(let Rt=0;Rt<U.length;Rt++){let zt=D[Rt],Jt=U[Rt];zt!==null&&Jt!==void 0&&Jt.update(zt,Ut,c||a)}J&&J(pt,Ut),Ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ut}),_=null}let oe=new np;oe.setAnimationLoop(Xt),this.setAnimationLoop=function(pt){J=pt},this.dispose=function(){}}},jv=new pe,dp=new Te;dp.set(-1,0,0,0,1,0,0,0,1);function ty(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,tu(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,C,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),m(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),T(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,S,C):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===In&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===In&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=t.get(p),C=S.envMap,y=S.envMapRotation;C&&(g.envMap.value=C,g.envMapRotation.value.setFromMatrix4(jv.makeRotationFromEuler(y)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(dp),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,S,C){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=C*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function m(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,S){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===In&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function T(g,p){let S=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ey(i,t,e,n){let s={},r={};function a(S,C){let y=C.program;n.uniformBlockBinding(S,y,s[S.id])}function o(S,C){let y=s[S.id];y===void 0&&(_(S),y=l(S),s[S.id]=y,S.addEventListener("dispose",g));let U=C.program;n.updateUBOMapping(S,U);let D=t.render.frame;r[S.id]!==D&&(c(S),r[S.id]=D)}function l(S){let C=i.createBuffer(),y=S.__size,U=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,y,U),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(S){let C=s[S.id],y=S.uniforms,U=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let D=0,x=y.length;D<x;D++){let L=y[D];if(Array.isArray(L))for(let H=0,z=L.length;H<z;H++)h(L[H],D,H,U);else h(L,D,0,U)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,C,y,U){if(f(S,C,y,U)===!0){let D=S.__offset,x=S.value;if(Array.isArray(x)){let L=0;for(let H=0;H<x.length;H++){let z=x[H],X=T(z,!0);m(z,S.__data,L),L+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else m(x,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,D,S.__data)}}function m(S,C,y){typeof S=="number"||typeof S=="boolean"?C[y]=S:S.isMatrix3?(C[y]=S.elements[0],C[y+1]=S.elements[1],C[y+2]=S.elements[2],C[y+3]=0,C[y+4]=S.elements[3],C[y+5]=S.elements[4],C[y+6]=S.elements[5],C[y+7]=0,C[y+8]=S.elements[6],C[y+9]=S.elements[7],C[y+10]=S.elements[8],C[y+11]=0):ArrayBuffer.isView(S)?C.set(S.subarray(0,C.length-y),y):S.toArray(C,y)}function f(S,C,y,U){let D=S.value,x=C+"_"+y;if(Array.isArray(D)){U[x]===void 0&&(U[x]=[]);let L=U[x],H=!1;for(let z=0;z<D.length;z++)d(D[z],L,z)===!0&&(H=!0);return H}return d(D,U,x)}function d(S,C,y){if(C[y]===void 0)return typeof S=="number"||typeof S=="boolean"?C[y]=S:ArrayBuffer.isView(S)?C[y]=S.slice():C[y]=S.clone(),!0;{let U=C[y];if(typeof S=="number"||typeof S=="boolean"){if(U!==S)return C[y]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(U.equals(S)===!1)return U.copy(S),!0}}return!1}function _(S){let C=S.uniforms,y=0,U=16;for(let x=0,L=C.length;x<L;x++){let H=Array.isArray(C[x])?C[x]:[C[x]];for(let z=0,X=H.length;z<X;z++){let Q=H[z],ot=Array.isArray(Q.value)?Q.value:[Q.value],V=Array.isArray(C[x])||Array.isArray(Q.value),rt=y;for(let it=0,wt=ot.length;it<wt;it++){let ht=ot[it],st=T(ht,V),J=y%U,Xt=J%st.boundary,oe=J+Xt;y+=Xt,oe!==0&&U-oe<st.storage&&(y+=U-oe),it===0&&(rt=y),y+=st.storage}let lt=Q.type==="int"?Int32Array:Q.type==="uint"?Uint32Array:Float32Array;Q.__data=new lt((y-rt)/Float32Array.BYTES_PER_ELEMENT),Q.__offset=rt}}let D=y%U;return D>0&&(y+=U-D),S.__size=y,S.__cache={},this}function T(S,C){let y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=16,y.storage=48):S.isMatrix4?(y.boundary=16,y.storage=64):S.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(y.boundary=16,y.storage=S.byteLength):de("WebGLRenderer: Unsupported uniform value type.",S),C===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(S){let C=S.target;C.removeEventListener("dispose",g),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:p}}var ny=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function iy(){return Ci===null&&(Ci=new es(ny,16,16,ls,gi),Ci.name="DFG_LUT",Ci.minFilter=Pn,Ci.magFilter=Pn,Ci.wrapS=Mi,Ci.wrapT=Mi,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var dc=class{constructor(t={}){let{canvas:e=Mf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Wn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let T=d,g=new Set([Il,Pl,Cl]),p=new Set([Wn,mi,Sr,Es,El,Rl]),S=new Uint32Array(4),C=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},U=null,D=null,x=[],L=[],H=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let z=this,X=!1,Q=null,ot=null,V=null,rt=null;this._outputColorSpace=Fn;let lt=0,it=0,wt=null,ht=-1,st=null,J=new tn,Xt=new tn,oe=null,pt=new mt(0),Ut=0,Rt=e.width,zt=e.height,Jt=1,he=null,ke=null,fe=new tn(0,0,Rt,zt),Se=new tn(0,0,Rt,zt),Le=!1,St=new Ti,Gt=new Qo,kt=!1,te=!1,qt=new pe,be=new B,le=new tn,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function Ve(){return wt===null?Jt:1}let Z=n;function ln(P,W){return e.getContext(P,W)}let ge,Xe,Ht,rn,ue,_e,F,A,j,Tt,Mt,Ct,Ot,gt,xt,Pt,G,yt,ft,At,Ft,It,Qt;try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ce,!1),e.addEventListener("webglcontextrestored",ve,!1),e.addEventListener("webglcontextcreationerror",Yt,!1),Z===null){let W="webgl2";if(Z=ln(W,P),Z===null)throw ln(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ee()}catch(P){throw e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",Yt,!1),xe("WebGLRenderer: "+P.message),P}function Ee(){ge=new px(Z),ge.init(),Ft=new $v(Z,ge),Xe=new ix(Z,ge,t,Ft),Ht=new Zv(Z,ge),Xe.reversedDepthBuffer&&f&&Ht.buffers.depth.setReversed(!0),ot=Z.createFramebuffer(),V=Z.createFramebuffer(),rt=Z.createFramebuffer(),rn=new _x(Z),ue=new Nv,_e=new Jv(Z,ge,Ht,ue,Xe,Ft,rn),F=new fx(z),A=new vm(Z),It=new ex(Z,A),j=new mx(Z,A,rn,It),Tt=new vx(Z,j,A,It,rn),yt=new xx(Z,Xe,_e),xt=new sx(ue),Mt=new Dv(z,F,ge,Xe,It,xt),Ct=new ty(z,ue),Ot=new Fv,gt=new Vv(ge),G=new tx(z,F,Ht,Tt,_,l),Pt=new Yv(z,Tt,Xe),Qt=new ey(Z,rn,Xe,Ht),ft=new nx(Z,ge,rn),At=new gx(Z,ge,rn),rn.programs=Mt.programs,z.capabilities=Xe,z.extensions=ge,z.properties=ue,z.renderLists=Ot,z.shadowMap=Pt,z.state=Ht,z.info=rn}T!==Wn&&(H=new Mx(T,e.width,e.height,o,s,r));let Lt=new xu(z,Z);this.xr=Lt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let P=ge.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=ge.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return Jt},this.setPixelRatio=function(P){P!==void 0&&(Jt=P,this.setSize(Rt,zt,!1))},this.getSize=function(P){return P.set(Rt,zt)},this.setSize=function(P,W,at=!0){if(Lt.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=P,zt=W,e.width=Math.floor(P*Jt),e.height=Math.floor(W*Jt),at===!0&&(e.style.width=P+"px",e.style.height=W+"px"),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,P,W)},this.getDrawingBufferSize=function(P){return P.set(Rt*Jt,zt*Jt).floor()},this.setDrawingBufferSize=function(P,W,at){Rt=P,zt=W,Jt=at,e.width=Math.floor(P*at),e.height=Math.floor(W*at),this.setViewport(0,0,P,W)},this.setEffects=function(P){if(T===Wn){xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let W=0;W<P.length;W++)if(P[W].isOutputPass===!0){de("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(J)},this.getViewport=function(P){return P.copy(fe)},this.setViewport=function(P,W,at,et){P.isVector4?fe.set(P.x,P.y,P.z,P.w):fe.set(P,W,at,et),Ht.viewport(J.copy(fe).multiplyScalar(Ve()).round())},this.getScissor=function(P){return P.copy(Se)},this.setScissor=function(P,W,at,et){P.isVector4?Se.set(P.x,P.y,P.z,P.w):Se.set(P,W,at,et),Ht.scissor(Xt.copy(Se).multiplyScalar(Ve()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(P){Ht.setScissorTest(Le=P)},this.setOpaqueSort=function(P){he=P},this.setTransparentSort=function(P){ke=P},this.getClearColor=function(P){return P.copy(G.getClearColor())},this.setClearColor=function(){G.setClearColor(...arguments)},this.getClearAlpha=function(){return G.getClearAlpha()},this.setClearAlpha=function(){G.setClearAlpha(...arguments)},this.clear=function(P=!0,W=!0,at=!0){let et=0;if(P){let nt=!1;if(wt!==null){let Wt=wt.texture.format;nt=g.has(Wt)}if(nt){let Wt=wt.texture.type,ee=p.has(Wt),Vt=G.getClearColor(),Zt=G.getClearAlpha(),ie=Vt.r,we=Vt.g,Pe=Vt.b;ee?(S[0]=ie,S[1]=we,S[2]=Pe,S[3]=Zt,Z.clearBufferuiv(Z.COLOR,0,S)):(C[0]=ie,C[1]=we,C[2]=Pe,C[3]=Zt,Z.clearBufferiv(Z.COLOR,0,C))}else et|=Z.COLOR_BUFFER_BIT}W&&(et|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(et|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&Z.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),Q=P},this.dispose=function(){e.removeEventListener("webglcontextlost",ce,!1),e.removeEventListener("webglcontextrestored",ve,!1),e.removeEventListener("webglcontextcreationerror",Yt,!1),G.dispose(),Ot.dispose(),gt.dispose(),_e.dispose(),ue.dispose(),F.dispose(),Tt.dispose(),j.dispose(),It.dispose(),Qt.dispose(),Mt.dispose(),Lt.dispose(),Lt.removeEventListener("sessionstart",Rr),Lt.removeEventListener("sessionend",ds),ai.stop()};function ce(P){P.preventDefault(),Jh("WebGLRenderer: Context Lost."),X=!0}function ve(){Jh("WebGLRenderer: Context Restored."),X=!1;let P=rn.autoReset,W=Pt.enabled,at=Pt.autoUpdate,et=Pt.needsUpdate,nt=Pt.type;Ee(),rn.autoReset=P,Pt.enabled=W,Pt.autoUpdate=at,Pt.needsUpdate=et,Pt.type=nt}function Yt(P){xe("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function qe(P){let W=P.target;W.removeEventListener("dispose",qe),hn(W)}function hn(P){_i(P),ue.remove(P)}function _i(P){let W=ue.get(P).programs;W!==void 0&&(W.forEach(function(at){Mt.releaseProgram(at)}),P.isShaderMaterial&&Mt.releaseShaderCache(P))}this.renderBufferDirect=function(P,W,at,et,nt,Wt){W===null&&(W=Ne);let ee=nt.isMesh&&nt.matrixWorld.determinantAffine()<0,Vt=Ja(P,W,at,et,nt);Ht.setMaterial(et,ee);let Zt=at.index,ie=1;if(et.wireframe===!0){if(Zt=j.getWireframeAttribute(at),Zt===void 0)return;ie=2}let we=at.drawRange,Pe=at.attributes.position,re=we.start*ie,Ue=(we.start+we.count)*ie;Wt!==null&&(re=Math.max(re,Wt.start*ie),Ue=Math.min(Ue,(Wt.start+Wt.count)*ie)),Zt!==null?(re=Math.max(re,0),Ue=Math.min(Ue,Zt.count)):Pe!=null&&(re=Math.max(re,0),Ue=Math.min(Ue,Pe.count));let Ye=Ue-re;if(Ye<0||Ye===1/0)return;It.setup(nt,et,Vt,at,Zt);let en,Qe=ft;if(Zt!==null&&(en=A.get(Zt),Qe=At,Qe.setIndex(en)),nt.isMesh)et.wireframe===!0?(Ht.setLineWidth(et.wireframeLinewidth*Ve()),Qe.setMode(Z.LINES)):Qe.setMode(Z.TRIANGLES);else if(nt.isLine){let an=et.linewidth;an===void 0&&(an=1),Ht.setLineWidth(an*Ve()),nt.isLineSegments?Qe.setMode(Z.LINES):nt.isLineLoop?Qe.setMode(Z.LINE_LOOP):Qe.setMode(Z.LINE_STRIP)}else nt.isPoints?Qe.setMode(Z.POINTS):nt.isSprite&&Qe.setMode(Z.TRIANGLES);if(nt.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))Qe.renderMultiDraw(nt._multiDrawStarts,nt._multiDrawCounts,nt._multiDrawCount);else{let an=nt._multiDrawStarts,Kt=nt._multiDrawCounts,Cn=nt._multiDrawCount,Fe=Zt?A.get(Zt).bytesPerElement:1,zn=ue.get(et).currentProgram.getUniforms();for(let gn=0;gn<Cn;gn++)zn.setValue(Z,"_gl_DrawID",gn),Qe.render(an[gn]/Fe,Kt[gn])}else if(nt.isInstancedMesh)Qe.renderInstances(re,Ye,nt.count);else if(at.isInstancedBufferGeometry){let an=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Kt=Math.min(at.instanceCount,an);Qe.renderInstances(re,Ye,Kt)}else Qe.render(re,Ye)};function Er(P,W,at,et){Q!==null&&P.isNodeMaterial&&Q.setObject(et,P),kt===!0&&xt.setState(P,at,!1),P.transparent===!0&&P.side===Gn&&P.forceSinglePass===!1?(P.side=In,P.needsUpdate=!0,xi(P,W,et),P.side=os,P.needsUpdate=!0,xi(P,W,et),P.side=Gn):xi(P,W,et)}this.compile=function(P,W,at=null){at===null&&(at=P),Q!==null&&Q.renderStart(P,W,at),D=gt.get(at),D.init(W),L.push(D),at.traverseVisible(function(nt){nt.isLight&&nt.layers.test(W.layers)&&(D.pushLight(nt),nt.castShadow&&D.pushShadow(nt))}),P!==at&&P.traverseVisible(function(nt){nt.isLight&&nt.layers.test(W.layers)&&(D.pushLight(nt),nt.castShadow&&D.pushShadow(nt))}),D.setupLights(),Q!==null&&Q.updateLights(D.state.lightsArray),te=this.localClippingEnabled,kt=xt.init(this.clippingPlanes,te),kt===!0&&xt.setGlobalState(this.clippingPlanes,W),Q!==null&&Pt.render(D.state.shadowsArray,at,W);let et=new Set;return P.traverse(function(nt){if(!(nt.isMesh||nt.isPoints||nt.isLine||nt.isSprite))return;let Wt=nt.material;if(Wt)if(Array.isArray(Wt))for(let ee=0;ee<Wt.length;ee++){let Vt=Wt[ee];Er(Vt,at,W,nt),et.add(Vt)}else Er(Wt,at,W,nt),et.add(Wt)}),D=L.pop(),Q!==null&&Q.renderEnd(),et},this.compileAsync=function(P,W,at=null){let et=this.compile(P,W,at);return new Promise(nt=>{function Wt(){if(et.forEach(function(ee){let Zt=ue.get(ee).currentProgram;(Zt===void 0||Zt.isReady())&&et.delete(ee)}),et.size===0){nt(P);return}setTimeout(Wt,10)}ge.get("KHR_parallel_shader_compile")!==null?Wt():setTimeout(Wt,10)})};let us=null;function qa(P){us&&us(P)}function Rr(){ai.stop()}function ds(){ai.start()}let ai=new np;ai.setAnimationLoop(qa),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(P){us=P,Lt.setAnimationLoop(P),P===null?ai.stop():ai.start()},Lt.addEventListener("sessionstart",Rr),Lt.addEventListener("sessionend",ds),this.render=function(P,W){if(W!==void 0&&W.isCamera!==!0){xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;Q!==null&&Q.renderStart(P,W);let at=Lt.enabled===!0&&Lt.isPresenting===!0,et=H!==null&&(wt===null||at)&&H.begin(z,wt);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Lt.enabled===!0&&Lt.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(Lt.cameraAutoUpdate===!0&&Lt.updateCamera(W),W=Lt.getCamera()),P.isScene===!0&&P.onBeforeRender(z,P,W,wt),D=gt.get(P,L.length),D.init(W),D.state.textureUnits=_e.getTextureUnits(),L.push(D),qt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Gt.setFromArrayCamera(W):St.setFromProjectionMatrix(qt,ni,W.reversedDepth),te=this.localClippingEnabled,kt=xt.init(this.clippingPlanes,te),U=Ot.get(P,x.length),U.init(),x.push(U),this.info.render.frame++,Lt.enabled===!0&&Lt.isPresenting===!0){let ee=z.xr.getDepthSensingMesh();ee!==null&&fs(ee,W,-1/0,z.sortObjects)}fs(P,W,0,z.sortObjects),U.finish(),Q!==null&&Q.updateLights(D.state.lightsArray),z.sortObjects===!0&&U.sort(he,ke),Ce=Lt.enabled===!1||Lt.isPresenting===!1||Lt.hasDepthSensing()===!1,Ce&&G.addToRenderList(U,P),this.info.autoReset===!0&&this.info.reset(),kt===!0&&xt.beginShadows();let nt=D.state.shadowsArray;if(Pt.render(nt,P,W),kt===!0&&xt.endShadows(),(et&&H.hasRenderPass())===!1){let ee=U.opaque,Vt=U.transmissive;if(D.setupLights(),W.isArrayCamera){let Zt=W.cameras;if(Vt.length>0)for(let ie=0,we=Zt.length;ie<we;ie++){let Pe=Zt[ie];Ya(ee,Vt,P,Pe)}Ce&&G.render(P);for(let ie=0,we=Zt.length;ie<we;ie++){let Pe=Zt[ie];Ps(U,P,Pe,Pe.viewport)}}else Vt.length>0&&Ya(ee,Vt,P,W),Ce&&G.render(P),Ps(U,P,W)}wt!==null&&it===0&&(_e.updateMultisampleRenderTarget(wt),_e.updateRenderTargetMipmap(wt)),et&&H.end(z),P.isScene===!0&&P.onAfterRender(z,P,W),It.resetDefaultState(),ht=-1,st=null,L.pop(),L.length>0?(D=L[L.length-1],_e.setTextureUnits(D.state.textureUnits),kt===!0&&xt.setGlobalState(z.clippingPlanes,D.state.camera)):D=null,x.pop(),x.length>0?U=x[x.length-1]:U=null,Q!==null&&Q.renderEnd()};function fs(P,W,at,et){if(P.visible===!1)return;if(P.layers.test(W.layers)){if(P.isGroup)at=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(W);else if(P.isLight)D.pushLight(P),P.castShadow&&D.pushShadow(P);else if(P.isSprite){let ee=W.isArrayCamera?Gt:St;if(!P.frustumCulled||P.intersectsFrustum(ee)){et&&le.setFromMatrixPosition(P.matrixWorld).applyMatrix4(qt);let Vt=Tt.update(P),Zt=P.material;Zt.visible&&U.push(P,Vt,Zt,at,le.z,null,W)}}else if(P.isMesh||P.isLine||P.isPoints){let ee=W.isArrayCamera?Gt:St;if(!P.frustumCulled||P.intersectsFrustum(ee)){let Vt=Tt.update(P),Zt=P.material;if(et&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),le.copy(P.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),le.copy(Vt.boundingSphere.center)),le.applyMatrix4(P.matrixWorld).applyMatrix4(qt)),Array.isArray(Zt)){let ie=Vt.groups;for(let we=0,Pe=ie.length;we<Pe;we++){let re=ie[we],Ue=Zt[re.materialIndex];Ue&&Ue.visible&&U.push(P,Vt,Ue,at,le.z,re,W)}}else Zt.visible&&U.push(P,Vt,Zt,at,le.z,null,W)}}}let Wt=P.children;for(let ee=0,Vt=Wt.length;ee<Vt;ee++)fs(Wt[ee],W,at,et)}function Ps(P,W,at,et){let{opaque:nt,transmissive:Wt,transparent:ee}=P;D.setupLightsView(at),kt===!0&&xt.setGlobalState(z.clippingPlanes,at),et&&Ht.viewport(J.copy(et)),nt.length>0&&Cr(nt,W,at),Wt.length>0&&Cr(Wt,W,at),ee.length>0&&Cr(ee,W,at),Ht.buffers.depth.setTest(!0),Ht.buffers.depth.setMask(!0),Ht.buffers.color.setMask(!0),Ht.setPolygonOffset(!1)}function Ya(P,W,at,et){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[et.id]===void 0){let re=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[et.id]=new Jn(1,1,{generateMipmaps:!0,type:re?gi:Wn,minFilter:Vi,samples:Math.max(4,Xe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ge.workingColorSpace})}let Wt=D.state.transmissionRenderTarget[et.id],ee=et.viewport||J;Wt.setSize(ee.z*z.transmissionResolutionScale,ee.w*z.transmissionResolutionScale);let Vt=z.getRenderTarget(),Zt=z.getActiveCubeFace(),ie=z.getActiveMipmapLevel();z.setRenderTarget(Wt),z.getClearColor(pt),Ut=z.getClearAlpha(),Ut<1&&z.setClearColor(16777215,.5),z.clear(),Ce&&G.render(at);let we=z.toneMapping;z.toneMapping=Ri;let Pe=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),D.setupLightsView(et),kt===!0&&xt.setGlobalState(z.clippingPlanes,et),Cr(P,at,et),_e.updateMultisampleRenderTarget(Wt),_e.updateRenderTargetMipmap(Wt),ge.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Ue=0,Ye=W.length;Ue<Ye;Ue++){let en=W[Ue],{object:Qe,geometry:an,material:Kt,group:Cn}=en;if(Kt.side===Gn&&Qe.layers.test(et.layers)){let Fe=Kt.side;Kt.side=In,Kt.needsUpdate=!0,gc(Qe,at,et,an,Kt,Cn),Kt.side=Fe,Kt.needsUpdate=!0,re=!0}}re===!0&&(_e.updateMultisampleRenderTarget(Wt),_e.updateRenderTargetMipmap(Wt))}z.setRenderTarget(Vt,Zt,ie),z.setClearColor(pt,Ut),Pe!==void 0&&(et.viewport=Pe),z.toneMapping=we}function Cr(P,W,at){let et=W.isScene===!0?W.overrideMaterial:null;for(let nt=0,Wt=P.length;nt<Wt;nt++){let ee=P[nt],{object:Vt,geometry:Zt,group:ie}=ee,we=ee.material;we.allowOverride===!0&&et!==null&&(we=et),Vt.layers.test(at.layers)&&gc(Vt,W,at,Zt,we,ie)}}function gc(P,W,at,et,nt,Wt){Q!==null&&nt.isNodeMaterial&&Q.setObject(P,nt),P.onBeforeRender(z,W,at,et,nt,Wt),P.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),nt.onBeforeRender(z,W,at,et,P,Wt),nt.transparent===!0&&nt.side===Gn&&nt.forceSinglePass===!1?(nt.side=In,nt.needsUpdate=!0,z.renderBufferDirect(at,W,et,nt,P,Wt),nt.side=os,nt.needsUpdate=!0,z.renderBufferDirect(at,W,et,nt,P,Wt),nt.side=Gn):z.renderBufferDirect(at,W,et,nt,P,Wt),P.onAfterRender(z,W,at,et,nt,Wt)}function Pr(P){let W=0;for(let at of P)at.texture!==null&&W++;return W}function xi(P,W,at){W.isScene!==!0&&(W=Ne);let et=ue.get(P),nt=D.state.lights,Wt=D.state.shadowsArray,ee=nt.state.version,Vt=Mt.getParameters(P,nt.state,Wt,W,at,D.state.lightProbeGridArray),Zt=Mt.getProgramCacheKey(Vt),ie=et.programs;et.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?W.environment:null,et.fog=W.fog;let we=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;et.envMap=F.get(P.envMap||et.environment,we),et.envMapRotation=et.environment!==null&&P.envMap===null?W.environmentRotation:P.envMapRotation,ie===void 0&&(P.addEventListener("dispose",qe),ie=new Map,et.programs=ie,et.programVariants=new Map);let Pe=ie.get(Zt);if(Pe!==void 0){if(et.currentProgram===Pe&&et.lightsStateVersion===ee)return Za(P,Vt),Pe}else Vt.uniforms=Mt.getUniforms(P),Q!==null&&P.isNodeMaterial&&Q.build(P,at,Vt),P.onBeforeCompile(Vt,z),Pe=Mt.acquireProgram(Vt,Zt),ie.set(Zt,Pe),et.uniforms=Vt.uniforms;let re=et.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(re.clippingPlanes=xt.uniform),Za(P,Vt),et.needsLights=xc(P),et.lightsStateVersion=ee,et.needsLights&&(re.ambientLightColor.value=nt.state.ambient,re.lightProbe.value=nt.state.probe,re.sunLights.value=nt.state.sun,re.sunLightShadows.value=nt.state.sunShadow,re.directionalLights.value=nt.state.directional,re.directionalLightShadows.value=nt.state.directionalShadow,re.spotLights.value=nt.state.spot,re.spotLightShadows.value=nt.state.spotShadow,re.rectAreaLights.value=nt.state.rectArea,re.ltc_1.value=nt.state.rectAreaLTC1,re.ltc_2.value=nt.state.rectAreaLTC2,re.pointLights.value=nt.state.point,re.pointLightShadows.value=nt.state.pointShadow,re.hemisphereLights.value=nt.state.hemi,re.sunShadowMatrix.value=nt.state.sunShadowMatrix,re.sunShadowCascade.value=nt.state.sunShadowCascade,re.directionalShadowMatrix.value=nt.state.directionalShadowMatrix,re.spotLightMatrix.value=nt.state.spotLightMatrix,re.spotLightMap.value=nt.state.spotLightMap,re.pointShadowMatrix.value=nt.state.pointShadowMatrix),et.numLightProbeGrids=Pr(D.state.lightProbeGridArray),et.currentProgram=Pe,et.uniformsList=null,Pe}function _c(P,W,at,et,nt){let Wt=ue.get(P),ee=Wt.currentProgram.id+","+et+","+nt,Vt=Wt.programVariants.get(ee);return Vt===void 0?(Vt=xi(P,W,at),Wt.programVariants.set(ee,Vt)):(Wt.currentProgram=Vt,Wt.uniformsList=null,Wt.outputColorSpace=et,Wt.toneMapping=nt),Vt}function Is(P){if(P.uniformsList===null){let W=P.currentProgram.getUniforms();P.uniformsList=Tr.seqWithValue(W.seq,P.uniforms)}return P.uniformsList}function Za(P,W){let at=ue.get(P);at.outputColorSpace=W.outputColorSpace,at.batching=W.batching,at.batchingColor=W.batchingColor,at.instancing=W.instancing,at.instancingColor=W.instancingColor,at.instancingMorph=W.instancingMorph,at.skinning=W.skinning,at.morphTargets=W.morphTargets,at.morphNormals=W.morphNormals,at.morphColors=W.morphColors,at.morphTargetsCount=W.morphTargetsCount,at.numClippingPlanes=W.numClippingPlanes,at.numIntersection=W.numClipIntersection,at.vertexAlphas=W.vertexAlphas,at.vertexTangents=W.vertexTangents,at.toneMapping=W.toneMapping}function Ja(P,W,at,et,nt){W.isScene!==!0&&(W=Ne),_e.resetTextureUnits();let Wt=W.fog,ee=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?W.environment:null,Vt=wt===null?z.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:Ge.workingColorSpace,Zt=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,ie=F.get(et.envMap||ee,Zt),we=et.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,Pe=!!at.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),re=!!at.morphAttributes.position,Ue=!!at.morphAttributes.normal,Ye=!!at.morphAttributes.color,en=Ri;et.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(en=z.toneMapping);let Qe=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,an=Qe!==void 0?Qe.length:0,Kt=ue.get(et),Cn=D.state.lights;if(kt===!0&&(te===!0||P!==st)){let Ze=P===st&&et.id===ht;xt.setState(et,P,Ze)}let Fe=!1,zn=!1;et.version===Kt.__version?Kt.needsLights&&Kt.lightsStateVersion!==Cn.state.version||nt.isBatchedMesh&&Kt.batching===!1||!nt.isBatchedMesh&&Kt.batching===!0||nt.isBatchedMesh&&Kt.batchingColor===!0&&nt._colorsTexture===null||nt.isBatchedMesh&&Kt.batchingColor===!1&&nt._colorsTexture!==null||nt.isInstancedMesh&&Kt.instancing===!1||!nt.isInstancedMesh&&Kt.instancing===!0||nt.isSkinnedMesh&&Kt.skinning===!1||!nt.isSkinnedMesh&&Kt.skinning===!0||nt.isInstancedMesh&&Kt.instancingColor===!0&&nt.instanceColor===null||nt.isInstancedMesh&&Kt.instancingColor===!1&&nt.instanceColor!==null||nt.isInstancedMesh&&Kt.instancingMorph===!0&&nt.morphTexture===null||nt.isInstancedMesh&&Kt.instancingMorph===!1&&nt.morphTexture!==null||Kt.envMap!==ie||et.fog===!0&&Kt.fog!==Wt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==xt.numPlanes||Kt.numIntersection!==xt.numIntersection)||Kt.vertexAlphas!==we||Kt.vertexTangents!==Pe||Kt.morphTargets!==re||Kt.morphNormals!==Ue||Kt.morphColors!==Ye||Kt.morphTargetsCount!==an||Kt.numLightProbeGrids!==Pr(D.state.lightProbeGridArray)?Fe=!0:(Kt.outputColorSpace!==Vt||Kt.toneMapping!==en)&&(zn=!0):(Fe=!0,Kt.__version=et.version);let gn=Kt.currentProgram;(Fe===!0||zn===!0)&&(gn=zn===!0?_c(et,W,nt,Vt,en):xi(et,W,nt),Q&&et.isNodeMaterial&&Q.onUpdateProgram(et,gn,Kt));let ps=!1,Vn=!1,jn=!1,He=gn.getUniforms(),_n=Kt.uniforms;if(Ht.useProgram(gn.program)&&(ps=!0,Vn=!0,jn=!0),et.id!==ht&&(ht=et.id,Vn=!0),ps||st!==P){Ht.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),He.setValue(Z,"projectionMatrix",P.projectionMatrix),He.setValue(Z,"viewMatrix",P.matrixWorldInverse);let cn=He.map.cameraPosition;cn!==void 0&&cn.setValue(Z,be.setFromMatrixPosition(P.matrixWorld)),Xe.logarithmicDepthBuffer&&He.setValue(Z,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&He.setValue(Z,"isOrthographic",P.isOrthographicCamera===!0),st!==P&&(st=P,Vn=!0,jn=!0)}if(Kt.needsLights&&(Cn.state.sunShadowMap.length>0&&He.setValue(Z,"sunShadowMap",Cn.state.sunShadowMap,_e),Cn.state.directionalShadowMap.length>0&&He.setValue(Z,"directionalShadowMap",Cn.state.directionalShadowMap,_e),Cn.state.spotShadowMap.length>0&&He.setValue(Z,"spotShadowMap",Cn.state.spotShadowMap,_e),Cn.state.pointShadowMap.length>0&&He.setValue(Z,"pointShadowMap",Cn.state.pointShadowMap,_e)),nt.isSkinnedMesh){He.setOptional(Z,nt,"bindMatrix"),He.setOptional(Z,nt,"bindMatrixInverse");let Ze=nt.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),He.setValue(Z,"boneTexture",Ze.boneTexture,_e))}nt.isBatchedMesh&&(He.setOptional(Z,nt,"batchingTexture"),He.setValue(Z,"batchingTexture",nt._matricesTexture,_e),He.setOptional(Z,nt,"batchingIdTexture"),He.setValue(Z,"batchingIdTexture",nt._indirectTexture,_e),He.setOptional(Z,nt,"batchingColorTexture"),nt._colorsTexture!==null&&He.setValue(Z,"batchingColorTexture",nt._colorsTexture,_e));let Xn=at.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&yt.update(nt,at,gn),(Vn||Kt.receiveShadow!==nt.receiveShadow)&&(Kt.receiveShadow=nt.receiveShadow,He.setValue(Z,"receiveShadow",nt.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&W.environment!==null&&(_n.envMapIntensity.value=W.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=iy()),Vn){if(He.setValue(Z,"toneMappingExposure",z.toneMappingExposure),Kt.needsLights&&Ir(_n,jn),Wt&&et.fog===!0&&Ct.refreshFogUniforms(_n,Wt),Ct.refreshMaterialUniforms(_n,et,Jt,zt,D.state.transmissionRenderTarget[P.id]),Kt.needsLights&&Kt.numLightProbeGrids>0){let Ze=y,cn=0;for(let Ln of D.state.lightProbeGridArray)Ln.texture!==null&&(Ze.textures[cn]=Ln.texture,Ze.min[cn]=Ln.boundingBox.min,Ze.max[cn]=Ln.boundingBox.max,Ze.resolution[cn]=Ln.resolution,cn++);for(let Ln in Ze)Ze[Ln].length=cn;_n.probesSH.value=Ze.textures,_n.probesMin.value=Ze.min,_n.probesMax.value=Ze.max,_n.probesResolution.value=Ze.resolution}Tr.upload(Z,Is(Kt),_n,_e)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(Tr.upload(Z,Is(Kt),_n,_e),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&He.setValue(Z,"center",nt.center),He.setValue(Z,"modelViewMatrix",nt.modelViewMatrix),He.setValue(Z,"normalMatrix",nt.normalMatrix),He.setValue(Z,"modelMatrix",nt.matrixWorld),et.uniformsGroups!==void 0){let Ze=et.uniformsGroups;for(let cn=0,Ln=Ze.length;cn<Ln;cn++){let Ka=Ze[cn];Qt.update(Ka,gn),Qt.bind(Ka,gn)}}return gn}function Ir(P,W){P.ambientLightColor.needsUpdate=W,P.lightProbe.needsUpdate=W,P.sunLights.needsUpdate=W,P.sunLightShadows.needsUpdate=W,P.directionalLights.needsUpdate=W,P.directionalLightShadows.needsUpdate=W,P.pointLights.needsUpdate=W,P.pointLightShadows.needsUpdate=W,P.spotLights.needsUpdate=W,P.spotLightShadows.needsUpdate=W,P.rectAreaLights.needsUpdate=W,P.hemisphereLights.needsUpdate=W}function xc(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return lt},this.getActiveMipmapLevel=function(){return it},this.getRenderTarget=function(){return wt},this.setRenderTargetTextures=function(P,W,at){let et=ue.get(P);et.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),ue.get(P.texture).__webglTexture=W,ue.get(P.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:at,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,W){let at=ue.get(P);at.__webglFramebuffer=W,at.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(P,W=0,at=0){wt=P,lt=W,it=at;let et=null,nt=!1,Wt=!1;if(P){let Vt=ue.get(P);if(Vt.__useDefaultFramebuffer!==void 0){Ht.bindFramebuffer(Z.FRAMEBUFFER,Vt.__webglFramebuffer),J.copy(P.viewport),Xt.copy(P.scissor),oe=P.scissorTest,Ht.viewport(J),Ht.scissor(Xt),Ht.setScissorTest(oe),ht=-1;return}else if(Vt.__webglFramebuffer===void 0)_e.setupRenderTarget(P);else if(Vt.__hasExternalTextures)_e.rebindTextures(P,ue.get(P.texture).__webglTexture,ue.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let we=P.depthTexture;if(Vt.__boundDepthTexture!==we){if(we!==null&&ue.has(we)&&(P.width!==we.image.width||P.height!==we.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");_e.setupDepthRenderbuffer(P)}}let Zt=P.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Wt=!0);let ie=ue.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ie[W])?et=ie[W][at]:et=ie[W],nt=!0):P.samples>0&&_e.useMultisampledRTT(P)===!1?et=ue.get(P).__webglMultisampledFramebuffer:Array.isArray(ie)?et=ie[at]:et=ie,J.copy(P.viewport),Xt.copy(P.scissor),oe=P.scissorTest}else J.copy(fe).multiplyScalar(Jt).floor(),Xt.copy(Se).multiplyScalar(Jt).floor(),oe=Le;if(at!==0&&(et=ot),Ht.bindFramebuffer(Z.FRAMEBUFFER,et)&&Ht.drawBuffers(P,et),Ht.viewport(J),Ht.scissor(Xt),Ht.setScissorTest(oe),nt){let Vt=ue.get(P.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+W,Vt.__webglTexture,at)}else if(Wt){let Vt=W;for(let Zt=0;Zt<P.textures.length;Zt++){let ie=ue.get(P.textures[Zt]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+Zt,ie.__webglTexture,at,Vt)}}else if(P!==null&&at!==0){let Vt=ue.get(P.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Vt.__webglTexture,at)}ht=-1};function $a(P){let W=ue.get(P);return(W.__readFormat!==P.format||W.__readType!==P.type)&&(W.__readFormat=P.format,W.__readType=P.type,W.__formatReadable=Xe.textureFormatReadable(P.format),W.__typeReadable=Xe.textureTypeReadable(P.type)),W}this.readRenderTargetPixels=function(P,W,at,et,nt,Wt,ee,Vt=0){if(!(P&&P.isWebGLRenderTarget)){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=ue.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ee!==void 0&&(Zt=Zt[ee],Array.isArray(Zt)&&(Zt=Zt[0])),Zt){Ht.bindFramebuffer(Z.FRAMEBUFFER,Zt);try{let ie=P.textures[Vt],we=ie.format,Pe=ie.type;P.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Vt);let re=$a(ie);if(re.__formatReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(re.__typeReadable===!1){xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=P.width-et&&at>=0&&at<=P.height-nt&&Z.readPixels(W,at,et,nt,Ft.convert(we),Ft.convert(Pe),Wt)}finally{let ie=wt!==null?ue.get(wt).__webglFramebuffer:null;Ht.bindFramebuffer(Z.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(P,W,at,et,nt,Wt,ee,Vt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=ue.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ee!==void 0&&(Zt=Zt[ee],Array.isArray(Zt)&&(Zt=Zt[0])),Zt)if(W>=0&&W<=P.width-et&&at>=0&&at<=P.height-nt){Ht.bindFramebuffer(Z.FRAMEBUFFER,Zt);let ie=P.textures[Vt],we=ie.format,Pe=ie.type;P.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Vt);let re=$a(ie);if(re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ue=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ue),Z.bufferData(Z.PIXEL_PACK_BUFFER,Wt.byteLength,Z.STREAM_READ),Z.readPixels(W,at,et,nt,Ft.convert(we),Ft.convert(Pe),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let Ye=wt!==null?ue.get(wt).__webglFramebuffer:null;Ht.bindFramebuffer(Z.FRAMEBUFFER,Ye);let en=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await bf(Z,en,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,Ue),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Wt),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(Ue),Z.deleteSync(en),Wt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,W=null,at=0){let et=Math.pow(2,-at),nt=Math.floor(P.image.width*et),Wt=Math.floor(P.image.height*et),ee=W!==null?W.x:0,Vt=W!==null?W.y:0;_e.setTexture2D(P,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,at,0,0,ee,Vt,nt,Wt),Ht.unbindTexture()},this.copyTextureToTexture=function(P,W,at=null,et=null,nt=0,Wt=0){let ee,Vt,Zt,ie,we,Pe,re,Ue,Ye,en=P.isCompressedTexture?P.mipmaps[Wt]:P.image;if(at!==null)ee=at.max.x-at.min.x,Vt=at.max.y-at.min.y,Zt=at.isBox3?at.max.z-at.min.z:1,ie=at.min.x,we=at.min.y,Pe=at.isBox3?at.min.z:0;else{let He=Math.pow(2,-nt);ee=Math.floor(en.width*He),Vt=Math.floor(en.height*He),P.isDataArrayTexture?Zt=en.depth:P.isData3DTexture?Zt=Math.floor(en.depth*He):Zt=1,ie=0,we=0,Pe=0}et!==null?(re=et.x,Ue=et.y,Ye=et.z):(re=0,Ue=0,Ye=0);let Qe=Ft.convert(W.format),an=Ft.convert(W.type),Kt;W.isData3DTexture?(_e.setTexture3D(W,0),Kt=Z.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(_e.setTexture2DArray(W,0),Kt=Z.TEXTURE_2D_ARRAY):(_e.setTexture2D(W,0),Kt=Z.TEXTURE_2D),Ht.activeTexture(Z.TEXTURE0),Ht.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,W.flipY),Ht.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Ht.pixelStorei(Z.UNPACK_ALIGNMENT,W.unpackAlignment);let Cn=Ht.getParameter(Z.UNPACK_ROW_LENGTH),Fe=Ht.getParameter(Z.UNPACK_IMAGE_HEIGHT),zn=Ht.getParameter(Z.UNPACK_SKIP_PIXELS),gn=Ht.getParameter(Z.UNPACK_SKIP_ROWS),ps=Ht.getParameter(Z.UNPACK_SKIP_IMAGES);Ht.pixelStorei(Z.UNPACK_ROW_LENGTH,en.width),Ht.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,en.height),Ht.pixelStorei(Z.UNPACK_SKIP_PIXELS,ie),Ht.pixelStorei(Z.UNPACK_SKIP_ROWS,we),Ht.pixelStorei(Z.UNPACK_SKIP_IMAGES,Pe);let Vn=P.isDataArrayTexture||P.isData3DTexture,jn=W.isDataArrayTexture||W.isData3DTexture;if(P.isDepthTexture){let He=ue.get(P),_n=ue.get(W),Xn=ue.get(He.__renderTarget),Ze=ue.get(_n.__renderTarget);Ht.bindFramebuffer(Z.READ_FRAMEBUFFER,Xn.__webglFramebuffer),Ht.bindFramebuffer(Z.DRAW_FRAMEBUFFER,Ze.__webglFramebuffer);for(let cn=0;cn<Zt;cn++)Vn&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ue.get(P).__webglTexture,nt,Pe+cn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,ue.get(W).__webglTexture,Wt,Ye+cn)),Z.blitFramebuffer(ie,we,ie+ee,we+Vt,re,Ue,re+ee,Ue+Vt,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Ht.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(nt!==0||P.isRenderTargetTexture||ue.has(P)){let He=ue.get(P),_n=ue.get(W);Ht.bindFramebuffer(Z.READ_FRAMEBUFFER,V),Ht.bindFramebuffer(Z.DRAW_FRAMEBUFFER,rt);for(let Xn=0;Xn<Zt;Xn++)Vn?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,He.__webglTexture,nt,Pe+Xn):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,He.__webglTexture,nt),jn?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,_n.__webglTexture,Wt,Ye+Xn):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,_n.__webglTexture,Wt),nt!==0?Z.blitFramebuffer(ie,we,ie+ee,we+Vt,re,Ue,re+ee,Ue+Vt,Z.COLOR_BUFFER_BIT,Z.NEAREST):jn?Z.copyTexSubImage3D(Kt,Wt,re,Ue,Ye+Xn,ie,we,ee,Vt):Z.copyTexSubImage2D(Kt,Wt,re,Ue,ie,we,ee,Vt);Ht.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else jn?P.isDataTexture||P.isData3DTexture?Z.texSubImage3D(Kt,Wt,re,Ue,Ye,ee,Vt,Zt,Qe,an,en.data):W.isCompressedArrayTexture?Z.compressedTexSubImage3D(Kt,Wt,re,Ue,Ye,ee,Vt,Zt,Qe,en.data):Z.texSubImage3D(Kt,Wt,re,Ue,Ye,ee,Vt,Zt,Qe,an,en):P.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Wt,re,Ue,ee,Vt,Qe,an,en.data):P.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Wt,re,Ue,en.width,en.height,Qe,en.data):Z.texSubImage2D(Z.TEXTURE_2D,Wt,re,Ue,ee,Vt,Qe,an,en);Ht.pixelStorei(Z.UNPACK_ROW_LENGTH,Cn),Ht.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Fe),Ht.pixelStorei(Z.UNPACK_SKIP_PIXELS,zn),Ht.pixelStorei(Z.UNPACK_SKIP_ROWS,gn),Ht.pixelStorei(Z.UNPACK_SKIP_IMAGES,ps),Wt===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&Z.generateMipmap(Kt),Ht.unbindTexture()},this.initRenderTarget=function(P){ue.get(P).__webglFramebuffer===void 0&&_e.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?_e.setTextureCube(P,0):P.isData3DTexture?_e.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?_e.setTexture2DArray(P,0):_e.setTexture2D(P,0),Ht.unbindTexture()},this.resetState=function(){lt=0,it=0,wt=null,Ht.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ge._getUnpackColorSpace()}};var sy={position:2e4,normal:100,color:255,uv:4096};function Xi(i){let t=i.index?i.toNonIndexed():i,e=Object.keys(t.attributes),n=t.attributes.position.count,s=0;for(let d of e)s+=t.attributes[d].itemSize;let r=new Int32Array(n*s),a=0;for(let d of e){let _=t.attributes[d],T=_.itemSize,g=sy[d]||1e3;for(let p=0;p<n;p++)for(let S=0;S<T;S++)r[p*s+a+S]=Math.round(_.array[p*T+S]*g);a+=T}let o=16;for(;o<n*2;)o*=2;let l=new Int32Array(o).fill(-1),c=new Uint32Array(n),h=[];for(let d=0;d<n;d++){let _=2166136261,T=d*s;for(let p=0;p<s;p++)_=Math.imul(_^r[T+p],16777619);_^=_>>>15;let g=_&o-1;for(;;){let p=l[g];if(p<0){l[g]=h.length,c[d]=h.length,h.push(d);break}let S=h[p]*s,C=!0;for(let y=0;y<s;y++)if(r[S+y]!==r[T+y]){C=!1;break}if(C){c[d]=p;break}g=g+1&o-1}}let m=[];for(let d=0;d+2<n;d+=3){let _=c[d],T=c[d+1],g=c[d+2];_!==T&&T!==g&&_!==g&&m.push(_,T,g)}let f=new We;for(let d of e){let _=t.attributes[d],T=_.itemSize,g=new _.array.constructor(h.length*T);for(let p=0;p<h.length;p++)for(let S=0;S<T;S++)g[p*T+S]=_.array[h[p]*T+S];f.setAttribute(d,new pn(g,T,_.normalized))}return f.setIndex(new pn(h.length<65536?new Uint16Array(m):new Uint32Array(m),1)),f.userData=i.userData,f}function pp(){let i=new Ke({vertexColors:!0});return i.onBeforeCompile=t=>{t.vertexShader=`attribute vec2 aRM; varying vec2 vRM;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vRM = aRM;`),t.fragmentShader=`varying vec2 vRM;
`+t.fragmentShader.replace("#include <roughnessmap_fragment>","float roughnessFactor = vRM.x;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vRM.y;")},i}var ry=i=>i.isMeshStandardMaterial&&!i.map&&!i.bumpMap&&!i.transparent&&i.side===0&&i.emissive.getHex()===0&&!Object.hasOwn(i,"onBeforeCompile"),hs=new B,ay=new mt(1,1,1),yu=class{constructor(t,e,n){this.material=t,this.plain=e,this.cast=n.castShadow,this.receive=n.receiveShadow,this.order=n.renderOrder,this.pos=[],this.nor=[],this.uv=[],this.col=[],this.rm=[]}add(t,e,n,s,r){let a=t;n.flatShading&&(a=a.index?a.toNonIndexed():a.clone(),a.computeVertexNormals());let{position:o,normal:l,uv:c,color:h}=a.attributes,m=a.index,f=oy.getNormalMatrixOf(e),d=e.determinant()<0,_=n.color||ay,T=Math.min(s+r,m?m.count:o.count);for(let g=s;g<T;g+=3)for(let p=0;p<3;p++){let S=g+(d?2-p:p),C=m?m.getX(S):S;hs.fromBufferAttribute(o,C).applyMatrix4(e),this.pos.push(hs.x,hs.y,hs.z),hs.fromBufferAttribute(l,C).applyMatrix4(f).normalize(),this.nor.push(hs.x,hs.y,hs.z),this.plain?(h&&n.vertexColors?this.col.push(h.getX(C)*_.r,h.getY(C)*_.g,h.getZ(C)*_.b):this.col.push(_.r,_.g,_.b),this.rm.push(n.roughness,n.metalness)):c?this.uv.push(c.getX(C),c.getY(C)):this.uv.push(0,0)}}build(){let t=new We,e=(s,r,a)=>t.setAttribute(s,new pn(new Float32Array(r),a));e("position",this.pos,3),e("normal",this.nor,3),this.plain?(e("color",this.col,3),e("aRM",this.rm,2)):e("uv",this.uv,2);let n=new nn(Xi(t),this.material);return n.castShadow=this.cast,n.receiveShadow=this.receive,n.renderOrder=this.order,n.matrixAutoUpdate=!1,n}},oy={m:new pe,getNormalMatrixOf(i){return this.m.copy(i).setPosition(0,0,0).invert().transpose()}};function Cs(i,t){let e=new je,n=new Map,s=[],r=(a,o)=>{a.matrixAutoUpdate&&a.updateMatrix();let l=o?new pe().multiplyMatrices(o,a.matrix):new pe;if(a.userData.dyn||a.isInstancedMesh||a.isLight){s.push([a,l]);return}if(a.isMesh){let c=(h,m,f)=>{let d=ry(h),_=[d?"plain":h.uuid,a.castShadow,a.receiveShadow,a.renderOrder].join(),T=n.get(_);T||n.set(_,T=new yu(d?t:h,d,a)),T.add(a.geometry,l,h,m,f)};if(Array.isArray(a.material))for(let h of a.geometry.groups)c(a.material[h.materialIndex],h.start,h.count);else c(a.material,0,1/0)}for(let c of a.children)r(c,l)};r(i,null);for(let a of n.values())e.add(a.build());for(let[a,o]of s)o.decompose(a.position,a.quaternion,a.scale),e.add(a);return e}var vu=[1,.85,.7,.58,.48],fp="langchai-quality",mc=class{constructor(t){this.apply=t,this.level=0;try{this.level=Math.min(vu.length-1,Math.max(0,parseInt(localStorage.getItem(fp))||0))}catch{}this.base=0,this.locked=!1,this.retryAt=15e3,this.last=0,this.reset(1e3),this.set(this.level,!0)}reset(t=400){this.sum=0,this.n=0,this.skip=t,this.good=0}set(t,e){if(this.level=t,this.apply(vu[t],t),!e)try{localStorage.setItem(fp,String(t))}catch{}}frame(t){let e=t-this.last;if(this.last=t,e<=0||e>250||this.locked)return;if(this.skip>0){this.skip-=e;return}if(this.sum+=e,this.n++,this.sum<1200)return;let n=this.sum/this.n;this.sum=0,this.n=0,n>21?(this.good=0,this.base||(this.base=n),this.level<vu.length-1?(this.set(this.level+1),this.skip=400):n>this.base*.9&&(this.set(0),this.locked=!0)):(this.good+=1200,this.level>0&&n<17.5&&this.good>=this.retryAt&&(this.retryAt*=3,this.base=0,this.set(this.level-1),this.reset()))}};var Ie=window.__game;if(Ie)try{mp()}catch(i){console.error(i)}function mp(){let i=document.createElement("canvas");if(!(i.getContext("webgl2")||i.getContext("webgl")))return;let{WORLD:t,ZONES:e,SPOTS:n,SLOTS:s,COUNTERS:r,STATIONS:a,PADS:o,PALMS:l,ITEMS:c,has:h,fmt:m,price:f}=Ie,d=Ie.theme||0,_=Ie.ISLE||{},T=d===2,g=Object.keys(r).filter(u=>r[u].qx!=null),p=Object.keys(r).filter(u=>r[u].table),S=Math.min(innerWidth,innerHeight)<600,C=new dc({antialias:!0,powerPreference:"high-performance"});C.setSize(innerWidth,innerHeight),C.shadowMap.enabled=!0,C.shadowMap.type=bs,C.toneMapping=Da,C.toneMappingExposure=.95,C.outputColorSpace=Fn,C.domElement.id="gl",document.body.prepend(C.domElement);let y=new na;y.background=new mt(2786992),y.fog=new ea(2786992,30,60);let U=new On(38,innerWidth/innerHeight,.5,140),D=new Ea(14677247,8357560,.95);y.add(D);let x=new La(16773336,2.3);d===1&&(y.background.set(8365722),y.fog.color.set(8365722),D.color.set(15660768),D.groundColor.set(7305810),x.color.set(16773320),x.intensity=2.1),T&&(y.background.set(793139),y.fog.color.set(793139),y.fog.near=22,y.fog.far=48,D.color.set(10335487),D.groundColor.set(2761792),D.intensity=.55,x.color.set(12111103),x.intensity=.85,C.toneMappingExposure=1.05),x.castShadow=!0;let L=S?1024:2048;x.shadow.mapSize.set(L,L),Object.assign(x.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:60}),x.shadow.bias=-6e-4,x.shadow.normalBias=.03,x.shadow.radius=3,y.add(x,x.target);let H=innerWidth,z=innerHeight,X=new Ti,Q=new pe,ot=new B;function V(u,M,v,b){ot.set(u,M,v);for(let w of X.planes)if(w.distanceToPoint(ot)<-b)return!1;return!0}let rt=1,lt=(u,M)=>Math.max(M,Math.round(u*rt)),it=(u,M,v,b,w)=>new pi(u,M,lt(v,3),lt(b,6),w),wt=pp(),ht={},st=(u,M={})=>{let v=u+JSON.stringify(M);return ht[v]||(ht[v]=new Ke(Object.assign({color:u,roughness:.8},M)))};function J(u,M,v=0,b=0,w=0,E=!0,I=!0){let R=new nn(u,M);return R.position.set(v,b,w),R.castShadow=E,R.receiveShadow=I,R}function Xt(u,M,v,b){let w=document.createElement("canvas");w.width=u,w.height=M;let E=w.getContext("2d");v(E,u,M);let I=new dr(w);return I.colorSpace=Fn,I.anisotropy=4,b&&(I.wrapS=I.wrapT=ui,I.repeat.set(b[0],b[1])),I.userData={c:w,g:E,draw:v},I}let oe='"Baloo 2", "Be Vietnam Pro", system-ui, sans-serif';function pt(u,M,v,b,w,E){u.beginPath(),u.moveTo(M+E,v),u.arcTo(M+b,v,M+b,v+w,E),u.arcTo(M+b,v+w,M,v+w,E),u.arcTo(M,v+w,M,v,E),u.arcTo(M,v,M+b,v,E),u.closePath()}function Ut(u){let M=[],v=[],b=[];for(let[E,I,R]of u){let N=E.index?E.toNonIndexed():E;N.computeVertexNormals&&!N.attributes.normal&&N.computeVertexNormals();let O=N.attributes.position,Y=N.attributes.normal,q=new mt;for(let $=0;$<O.count;$++)M.push(O.getX($),O.getY($),O.getZ($)),v.push(Y.getX($),Y.getY($),Y.getZ($)),R?q.set(R(O.getX($),O.getY($),O.getZ($))):q.set(I),b.push(q.r,q.g,q.b)}let w=new We;return w.setAttribute("position",new ne(M,3)),w.setAttribute("normal",new ne(v,3)),w.setAttribute("color",new ne(b,3)),w}let Rt=(u,M)=>{let v=new pe;return M(v),u.applyMatrix4(v),u},zt=(u,M,v,b,w=0,E=0,I=0,R=14,N=10)=>{let O=new Ei(u,lt(R,5),lt(N,3));return O.scale(M,v,b),O.translate(w,E,I),O},Jt=(u,M,v)=>new mt(u).lerp(new mt(M),Math.max(0,Math.min(1,v)));function he(u,M,v,b,w,E,I=!0){v=lt(v,6),b=lt(b,6);let R=[],N=[];for(let Y=0;Y<=v;Y++){let q=Y/v,$=u+(M-u)*q,_t=w(q),vt=E(q);for(let Dt=0;Dt<b;Dt++){let k=Dt/b*Math.PI*2,tt=Math.sin(k);R.push($,vt*Math.sign(tt)*Math.pow(Math.abs(tt),.85),_t*Math.cos(k))}}for(let Y=0;Y<v;Y++)for(let q=0;q<b;q++){let $=Y*b+q,_t=Y*b+(q+1)%b,vt=$+b,Dt=_t+b;N.push($,vt,_t,_t,vt,Dt)}if(I){let Y=R.length/3;R.push(u-.002,0,0);for(let q=0;q<b;q++)N.push(Y,q,(q+1)%b)}let O=new We;return O.setAttribute("position",new ne(R,3)),O.setIndex(N),O.computeVertexNormals(),O}let ke=(u,M)=>{let v=new ii;u.forEach(([w,E],I)=>I?v.lineTo(w,E):v.moveTo(w,E));let b=new Gi(v,{depth:M,bevelEnabled:!1});return b.translate(0,0,-M/2),b.rotateX(Math.PI/2),b},fe=(u,M,v)=>{let b=Math.sin(u*127.1+M*311.7+v*74.7)*43758.5453;return b-Math.floor(b)};function Se(u,M,v,b,w,E="ca"){let I=u/.46,R=u/2,N=.088*I,O=.036*I,Y=E==="ngu",q=ye=>ye<.62?N*(.15+.85*Math.pow(Math.sin(ye/.62*Math.PI/2),1.25)):N*Math.pow(Math.max(0,1-Math.pow((ye-.62)/.38,1.7)),.7),$=ye=>ye<.6?O*(.3+.7*Math.sin(ye/.6*Math.PI/2)):O*Math.pow(Math.max(0,1-Math.pow((ye-.6)/.4,2)),.6),_t=-R*.86,vt=R,Dt=he(_t,vt,20,12,q,$),k=new mt(M),tt=new mt(v),ct=new mt(b),ut=new mt(M).multiplyScalar(.55),Et=new mt,$t=(ye,Je,un)=>{let xn=(ye-_t)/(vt-_t),ms=Math.max(1e-4,q(Math.min(1,Math.max(0,xn)))),dn=un/ms;return Et.copy(ct).lerp(tt,Math.min(1,Math.max(0,(dn+.35)/.55))),dn>.2&&Et.lerp(k,Math.min(1,(dn-.2)/.45)),!Y&&dn>.3&&Math.sin(ye/I*62+Math.sin(dn*5+ye/I*20)*2.2)>.45&&Et.lerp(ut,.75),Y&&Math.abs(dn-.18)<.09&&xn>.2&&xn<.8&&Et.lerp(new mt("#9fb3c8"),.6),Math.abs(dn-.12)<.05&&xn>.12&&xn<.78&&Et.multiplyScalar(.8),Math.abs(xn-.8+dn*dn*.03)<.014&&dn<.75&&Et.multiplyScalar(.62),xn>.965&&dn<.1&&Et.lerp(ut,.6),xn>.78&&dn<-.2&&Et.lerp(new mt("#ffffff"),.25),Et},se=new mt(w),me=se.clone().lerp(new mt(b),.55),dt=(ye,Je,un)=>Et.copy(se).lerp(me,Math.min(1,Math.max(0,(Math.abs(un)-N*.8)/(N*.7)))),Bt=.006*I,K=(ye,Je)=>[ye*I,Je*I],bt=[[Dt,0,$t]];bt.push([ke(Y?[K(-.18,.009),K(-.255,.115),K(-.225,0),K(-.255,-.115),K(-.18,-.009)]:[K(-.175,.012),K(-.26,.1),K(-.245,.04),K(-.225,0),K(-.245,-.04),K(-.26,-.1),K(-.175,-.012)],Bt),0,(ye,Je,un)=>Et.copy(se).lerp(me,Math.min(1,Math.max(0,(-ye/I-.19)/.07)))]);let ae=N/I;if(bt.push([ke(Y?[K(.07,ae*.92),K(.035,ae*1.5),K(.005,ae*1.32),K(-.03,ae*.86)]:[K(.07,ae*.93),K(.055,ae*1.55),K(.035,ae*1.35),K(.02,ae*1.6),K(0,ae*1.32),K(-.015,ae*1.45),K(-.04,ae*.8)],Bt),0,dt]),bt.push([ke([K(-.07,ae*.62),K(-.095,ae*1.15),K(-.12,ae*.45)],Bt),0,dt]),bt.push([ke([K(-.06,-ae*.62),K(-.09,-ae*1.12),K(-.12,-ae*.42)],Bt),0,dt]),bt.push([ke([K(.07,-ae*.85),K(.035,-ae*1.3),K(.02,-ae*.75)],Bt),0,dt]),Y)for(let ye=0;ye<5;ye++){let Je=-.11-ye*.014,un=q(Math.max(0,(Je*I-_t)/(vt-_t)))/I;bt.push([ke([K(Je+.006,un*.9),K(Je-.004,un+.022),K(Je-.008,un*.9)],Bt),"#f2c84a"]),bt.push([ke([K(Je+.006,-un*.9),K(Je-.004,-un-.022),K(Je-.008,-un*.9)],Bt),"#f2c84a"])}for(let ye of[1,-1]){let Je=ke([K(.125,-.004),K(.065,.016),K(.055,.004),K(.08,-.01)],Bt);Je.rotateZ(ye*.08),Je.translate(0,ye*O*.8,-N*.15),bt.push([Je,0,(un,xn,ms)=>Et.copy(se).lerp(me,Math.min(1,Math.max(0,(.125*I-un)/(.07*I))))])}let Ae=_t+(vt-_t)*.87,Be=q(.87)*.28,ze=$(.87);for(let ye of[1,-1])bt.push([zt(.021*I,1,.45,1,Ae,ye*ze*.82,Be,9,5),Y?"#d9e2ea":"#f1d27a"]),bt.push([zt(.0135*I,1,.45,1,Ae+.001,ye*(ze*.82+.006*I),Be,8,5),"#0c0c10"]),bt.push([zt(.004*I,1,.5,1,Ae+.004*I,ye*(ze*.82+.011*I),Be+.004*I,5,3),"#ffffff"]);return Ut(bt)}function Le(u,M,v=!0){let b=new mt(u),w=new mt(M),E=new mt,I=q=>.072*Math.pow(Math.min(1,q/.9),.62)*(q>.9?1-(q-.9)*.6:1),R=he(-.31,.04,24,12,q=>I(q),q=>I(q)*.6,!1),N=(q,$,_t,vt)=>v&&(Math.sin(q*95+1.7*Math.sin(_t*61))+Math.sin(_t*83+1.3*Math.sin(q*57))+Math.sin((q+_t)*47+$*30))/3>.55-vt,O=(q,$,_t,vt)=>{E.copy(vt);let Dt=$>-.005;return N(q,$,_t,Dt?.55:.12)?E.lerp(w,Dt?.6:.3):Dt&&E.lerp(w,.12),E},Y=[[R,0,(q,$,_t)=>O(q,$,_t,b)]];Y.push([ke([[-.318,0],[-.235,.1],[-.17,.035],[-.14,0],[-.17,-.035],[-.235,-.1]],.008),0,(q,$,_t)=>(E.copy(b).lerp(new mt("#ffffff"),Math.abs(_t)/.115*.35),N(q,$+.01,_t,.3)&&E.lerp(w,.6),E)]),Y.push([zt(.05,1.05,.62,.95,.085,0,0,12,8),0,(q,$,_t)=>O(q,$,_t,b)]),Y.push([Rt(new pi(.066,.01,5,14),q=>q.makeRotationY(Math.PI/2)).scale(1,.6,1).translate(.045,0,0),b.clone().multiplyScalar(.9)]);for(let q of[1,-1])Y.push([zt(.027,.9,.85,.6,.09,.008,q*.042,9,6),"#2a2f3a"]),Y.push([zt(.016,.9,.85,.6,.094,.012,q*.054,7,5),"#05070c"]),Y.push([zt(.005,1,1,.6,.1,.02,q*.059,5,3),"#ffffff"]);for(let q=0;q<10;q++){let $=q>=8,_t=$?.27:.14+q%4*.012,vt=$?q===8?-.12:.12:(q/7-.5)*.62,Dt=$?0:(q%2-.5)*.018,k=($?.05:.03)*(q%2?1:-1),tt=new Me($?.004:.003,$?.01:.016,_t,5,$?7:5),ct=tt.attributes.position;for(let ut=0;ut<ct.count;ut++){let Et=(ct.getY(ut)+_t/2)/_t,$t=ct.getX(ut),se=ct.getZ(ut),me=Et*_t,dt=k*Et*Et,Bt=Math.cos(vt),K=Math.sin(vt),bt=me+$t*0,ae=dt+se;ct.setXYZ(ut,.125+bt*Bt-ae*K,Dt+$t*.8-Et*Et*.01,bt*K+ae*Bt)}if(tt.computeVertexNormals(),Y.push([tt,0,(ut,Et,$t)=>O(ut,Et,$t,b)]),$){let ut=Math.cos(vt),Et=Math.sin(vt),$t=_t,se=k;Y.push([zt(.016,1.8,.5,1,.125+$t*ut-se*Et,-.01,$t*Et+se*ut,8,5),0,(me,dt,Bt)=>O(me,dt,Bt,b)])}}return Ut(Y)}function St(u,M,v){let b=M?Le("#e08a48","#9c4a1e"):v?Se(...v):Se(.46,"#7a3a14","#c87a3a","#e3a45c","#6b3412"),w=b.attributes.color,E=b.attributes.position;for(let R=0;R<E.count;R++){let N=E.getX(R),O=E.getZ(R);Math.abs(((N*9+O*4)%1+1)%1-.5)<.12&&E.getY(R)>0&&w.setXYZ(R,.2,.08,.03)}let I=new Me(.012,.012,.8,5);return I.rotateZ(Math.PI/2),Gt(b,I)}function Gt(u,M){let v=Ut([[M,"#e8cf9a"]]),b=new We;for(let w of["position","normal","color"]){let E=u.attributes[w].array,I=v.attributes[w].array,R=new Float32Array(E.length+I.length);R.set(E),R.set(I,E.length),b.setAttribute(w,new pn(R,3))}return b}function kt(){let u=new Me(.1,.1,.13,16);return u.rotateZ(Math.PI/2),Ut([[u,0,(M,v,b)=>Math.abs(M)>.05?"#c9d1d8":Math.abs(M)<.025&&v>.05?"#ffffff":"#d23c3c"]])}function te(u,M,v,b={}){let w=u/.3,E=[],I=new mt(M),R=new mt(v),N=new mt,O=8,Y=.036*w,q=k=>{let tt=(b.straight?.35:1.25)*(1-k);return[.13*w-k*.27*w,0,-Math.sin(tt)*.05*w*(1-k*.4)+k*.01*w]};for(let k=0;k<O;k++){let tt=k/(O-1),[ct,,ut]=q(tt),Et=Y*(k<3?1-k*.04:1-(k-2)*.1),$t=zt(Et,1.15,.85,1,ct,0,ut,9,6);E.push([$t,0,(se,me,dt)=>(N.copy(I).lerp(R,Math.min(1,Math.max(0,(dt-ut)/Et*.6+.45))),Math.abs((se-ct)/Et)>.82&&N.multiplyScalar(.8),N)])}let[$,,_t]=q(1);for(let k of[-.55,0,.55]){let tt=ke([[0,0],[-.05*w,.028*w],[-.06*w,0],[-.05*w,-.028*w]],.006*w);tt.rotateY(k*.4),tt.rotateX(Math.PI/2),tt.rotateZ(0),tt.translate($,0,_t),E.push([tt,0,()=>N.copy(R).lerp(I,.3)])}let[vt,,Dt]=q(0);E.push([Rt(new Ai(.012*w,.07*w,5),k=>k.makeRotationZ(-Math.PI/2)).translate(vt+.05*w,0,Dt+.012*w),R]);for(let k of[1,-1])E.push([zt(.009*w,1,1,1,vt+.025*w,k*.022*w,Dt+.012*w,6,4),"#111111"]);for(let k of[1,-1]){let tt=new Me(.0022*w,.003*w,.32*w,4,6),ct=tt.attributes.position;for(let ut=0;ut<ct.count;ut++){let Et=(ct.getY(ut)+.16*w)/(.32*w);ct.setXYZ(ut,vt+.03*w+Et*.2*w+ct.getX(ut),k*(.02*w+Et*.09*w)+ct.getZ(ut),Dt+.02*w-Et*Et*.04*w)}tt.computeVertexNormals(),E.push([tt,R])}for(let k=0;k<3;k++){let[tt,,ct]=q(.14+k*.14);for(let ut of[1,-1])E.push([Rt(new Me(.003*w,.003*w,.04*w,4),Et=>Et.makeRotationX(ut*.6)).translate(tt,ut*.022*w,ct-.028*w),I.clone().lerp(new mt("#ffffff"),.2)])}if(b.claws)for(let k of[1,-1])E.push([Rt(new Me(.009*w,.012*w,.12*w,6),tt=>tt.makeRotationZ(-Math.PI/2+.2).premultiply(new pe().makeRotationY(k*.45))).translate(vt+.07*w,k*.06*w,Dt),I]),E.push([zt(.03*w,1.8,.7,.9,vt+.16*w,k*.1*w,Dt,10,6),0,tt=>N.copy(I).lerp(R,Math.min(1,Math.max(0,(tt-vt-.14*w)/(.05*w))))]);return Ut(E)}function qt(u,M){let v=new mt(u),b=new mt(M),w=new mt,E=[];E.push([zt(.1,1.15,.42,.85,0,0,0,14,8),0,(I,R,N)=>(w.copy(b).lerp(v,Math.min(1,Math.max(0,R/.04+.4))),R>.02&&Math.sin(I*60)*Math.sin(N*50)>.6&&w.multiplyScalar(.85),w)]);for(let I of[1,-1]){for(let R=0;R<4;R++){let N=-.05+R*.03,O=(R-1.5)*.28,Y=new Me(.008,.011,.13,4,3),q=Y.attributes.position;for(let $=0;$<q.count;$++){let _t=(q.getY($)+.065)/.13,vt=-Math.sin(O)*_t*.13,Dt=I*(.07+Math.cos(O)*_t*.11);q.setXYZ($,N+vt+q.getX($),.01+Math.sin(_t*Math.PI)*.03-_t*.02,Dt+q.getZ($))}Y.computeVertexNormals(),E.push([Y,b])}E.push([Rt(new Me(.012,.016,.09,6),R=>R.makeRotationZ(-Math.PI/2).premultiply(new pe().makeRotationY(I*.7))).translate(.1,.01,I*.06),b]),E.push([zt(.034,1.5,.7,.9,.155,.012,I*.1,10,7),0,R=>w.copy(b).lerp(new mt("#2a1a10"),R>.18?.7:0)]),E.push([zt(.009,1,1,1,.085,.04,I*.025,6,4),"#111111"])}return Ut(E)}function be(u,M,v){let b=[],w=new mt(u),E=new mt(M),I=new mt,R=zt(.09,1.25,.38,.95,0,0,0,18,10);b.push([R,0,(N,O,Y)=>{let q=Math.hypot(N/1.25,Y)/.09,$=Math.atan2(Y,N);return I.copy(E),Math.sin(q*22+$*2)>.5&&I.multiplyScalar(.82),O<.006&&I.copy(w).lerp(new mt("#d8e8f0"),.5+.5*Math.sin($*3+q*9)),I}]);for(let N=0;N<6;N++)b.push([zt(.009,1,.6,1,-.06+N*.022,.028-Math.abs(N-2.5)*.002,.06-N*.004,6,4),"#3a2e28"]);if(b.push([zt(.07,1.25,.32,.9,0,.012,0,14,8),v?"#b8742e":"#e8dccb"]),v)for(let N=0;N<7;N++)b.push([zt(.008,1.5,.6,1,Math.cos(N*2.4)*.05,.04,Math.sin(N*2.4)*.04,5,3),N%2?"#4caf50":"#f2c14e"]);return Ut(b)}function le(){let u=[];u.push([Ce([[.001,0],[.1,.004],[.13,.03],[.14,.08],[.135,.1],[.12,.1],[.12,.08]],18),"#5a3626"]),u.push([Rt(new Me(.124,.124,.01,18),M=>M.makeTranslation(0,.085,0)),"#c2412d"]);for(let M=0;M<6;M++)u.push([zt(.024,1.4,.5,1,Math.cos(M*1.05)*.07,.095,Math.sin(M*1.05)*.07,6,4),M%3?"#f4e2d6":"#e05a4a"]);for(let M=0;M<5;M++)u.push([zt(.018,1.6,.3,.8,Math.cos(M*1.3+.5)*.04,.094,Math.sin(M*1.3+.5)*.045,6,3),"#3e9a49"]);for(let M of[-1,1])u.push([Rt(new pi(.025,.008,4,8,Math.PI),v=>v.makeRotationY(Math.PI/2)).translate(M*.14,.08,0),"#5a3626"]);return Ut(u)}function Ne(){return Ut([[new Re(.3,.16,.2),0,(u,M,v)=>M>.075?"#e8f6ff":Math.abs(u)<.05?"#2b7fbf":Math.sin(u*60)*Math.sin(M*80)>.5?"#bfe2f7":"#9fcfee"]])}rt=.62;let Ce=(u,M=24)=>new Ma(u.map(([v,b])=>new Nt(v,b)),lt(M,8)),Ve={tom:()=>te(.28,"#cdb6a6","#8a9a98"),tomhap:()=>te(.28,"#ff8a5a","#e0482a"),tomhum:()=>te(.42,"#3b4f78","#1e2c48",{straight:!0,claws:!0}),tomdong:Ne,cua:()=>qt("#6b7a52","#3e4a30"),cuahap:()=>qt("#ff7a3c","#d9441e"),camu:()=>Se(.5,"#5a3e2a","#9a7656","#e6d6bc","#6b4a32"),cahong:()=>Se(.52,"#a8203a","#e0485a","#f8d4d4","#c83a4a"),camunuong:()=>St(0,!1,[.5,"#6a3010","#b8682e","#d9984e","#5a2a0e"]),baongu:()=>be("#c9d8e0","#7a6a58"),baongunuong:()=>be("#c9d8e0","#7a5a40",!0),lauca:le},Z={tom:.06,tomhap:.06,tomhum:.08,tomdong:.16,cua:.07,cuahap:.07,camu:.08,cahong:.08,camunuong:.08,baongu:.06,baongunuong:.07,lauca:.12},ln=new Set(["ca","ngu","camu","cahong"]),ge={};{let u={ca:()=>Se(.46,"#2a5f7a","#8fbccb","#eef4f5","#6f97a4"),ngu:()=>Se(.6,"#14244a","#4f6f96","#e4eaf0","#3a4f6e","ngu"),muc:()=>Le("#f3dcd6","#b8574e"),canuong:()=>St(0,!1),mucnuong:()=>St(0,!0),hop:kt};for(let M in u)c[M]&&(ge[M]=u[M]())}let Xe={ca:.075,ngu:.095,muc:.08,canuong:.08,mucnuong:.08,hop:.2};for(let u of Object.keys(ge))c[u]||delete ge[u];for(let u in c)ge[u]||(ge[u]=Ve[u]?Ve[u]():new Re(.2,.08,.14),Xe[u]=Z[u]||.08);for(let u in ge)ge[u]=Xi(ge[u]);rt=1;let Ht=new Ke({vertexColors:!0,roughness:.45,metalness:.05}),rn=new Ke({vertexColors:!0,roughness:.3,metalness:.5}),ue=(u,M)=>(u.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <opaque_fragment>",`float rimF = pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), 2.5);
 outgoingLight += vec3(`+M+`) * rimF;
#include <opaque_fragment>`)},u),_e=ue(new Ke({vertexColors:!0,roughness:.26,metalness:.12}),"0.35, 0.45, 0.5"),F=ue(new Ke({vertexColors:!0,roughness:.3,metalness:0}),"0.3, 0.22, 0.25"),A={};function j(u,M){return M.frustumCulled=!1,M.count=0,M.visible=!1,M.instanceMatrix.setUsage(wr),y.add(M),A[u]=M}let Tt={};function Mt(u,M){M.computeBoundingBox();let{min:v,max:b}=M.boundingBox;Tt[u]=[(b.x-v.x)/2,(b.y-v.y)/2,(b.z-v.z)/2,(v.x+b.x)/2,(v.y+b.y)/2,(v.z+b.z)/2]}let Ct=new Rn(new is(1,1),new En({colorWrite:!1,depthWrite:!1}),3e3),Ot=0;Ct.castShadow=!0,Ct.frustumCulled=!1,Ct.count=0,Ct.instanceMatrix.setUsage(wr),Ct.onBeforeShadow=()=>Ct.count=Ot,Ct.onBeforeRender=()=>Ct.count=0,y.add(Ct);for(let u in ge){let M=new Rn(ge[u],u==="hop"?rn:ln.has(u)?_e:u==="muc"||u==="tom"||u==="tomhum"?F:Ht,1e3);M.receiveShadow=!0,j(u,M),Mt(u,ge[u])}let gt=Ut([[new Re(.32,.035,.17),0,(u,M,v)=>Math.abs(u)<.06&&M>0?"#bff0c8":M>0?"#3fb36e":"#2b8a52"]]);j("bill",new Rn(gt,new Ke({vertexColors:!0,roughness:.6}),1200)).receiveShadow=!0,Mt("bill",gt);let xt=new Sa(.07);j("spark",new Rn(xt,new En({color:16777215}),400)).setColorAt(0,new mt);let Pt=new pe,G=new Tn,yt=new vn,ft=new B(1,1,1),At=new B,Ft=new mt,It={};function Qt(u,M,v,b,w=0,E=0,I=0,R=1){let N=A[u];if(!N||!V(M,v,b,.6+Math.max(0,v)*.5))return!1;let O=It[u]||0;if(O>=N.instanceMatrix.count)return!1;It[u]=O+1;let Y=Pt.elements;if(E===0&&I===0){let $=Math.cos(w)*R,_t=Math.sin(w)*R;Y[0]=$,Y[1]=0,Y[2]=-_t,Y[3]=0,Y[4]=0,Y[5]=R,Y[6]=0,Y[7]=0,Y[8]=_t,Y[9]=0,Y[10]=$,Y[11]=0,Y[12]=M,Y[13]=v,Y[14]=b,Y[15]=1}else Pt.compose(At.set(M,v,b),G.setFromEuler(yt.set(E,w,I)),ft.set(R,R,R));Pt.toArray(N.instanceMatrix.array,O*16);let q=Tt[u];if(q&&Ot<3e3){let $=Ct.instanceMatrix.array,_t=Ot++*16;for(let vt=0;vt<3;vt++)$[_t+vt]=Y[vt]*q[0],$[_t+4+vt]=Y[4+vt]*q[1],$[_t+8+vt]=Y[8+vt]*q[2],$[_t+12+vt]=Y[12+vt]+Y[vt]*q[3]+Y[4+vt]*q[4]+Y[8+vt]*q[5];$[_t+3]=$[_t+7]=$[_t+11]=0,$[_t+15]=1}return!0}j("puff",new Rn(Xi(new is(.08,1)),new Ta({color:16777215,transparent:!0,opacity:.8,depthWrite:!1}),500)).setColorAt(0,new mt);function Ee(u,M,v,b,w){Qt("puff",u,M,v,0,0,0,b)&&A.puff.setColorAt(It.puff-1,Ft.set(w))}function Lt(u,M,v,b,w){Qt("spark",u,M,v,.5,.3,0,b)&&A.spark.setColorAt(It.spark-1,Ft.set(w))}let ce=Xt(512,512,(u,M,v)=>{u.fillStyle="#7fbf58",u.fillRect(0,0,M,v);for(let w=0;w<40;w++){let E=Math.random()*M,I=Math.random()*v,R=30+Math.random()*70,N=u.createRadialGradient(E,I,0,E,I,R),O=Math.random()<.5?"96,160,64":"160,210,110";N.addColorStop(0,`rgba(${O},0.4)`),N.addColorStop(1,`rgba(${O},0)`);for(let Y of[-M,0,M])for(let q of[-v,0,v])u.fillStyle=N,u.fillRect(E-R+Y,I-R+q,R*2,R*2)}let b=["#6aa846","#8fcf62","#a7dc7c","#5d9a3e","#9bd36e","#78b850"];u.lineCap="round";for(let w=0;w<14e3;w++){let E=Math.random()*M,I=Math.random()*v,R=3+Math.random()*6,N=-Math.PI/2+(Math.random()-.5)*.9;u.strokeStyle=b[Math.floor(Math.random()*b.length)],u.lineWidth=1+Math.random(),u.beginPath(),u.moveTo(E,I),u.lineTo(E+Math.cos(N)*R,I+Math.sin(N)*R),u.stroke()}for(let w=0;w<60;w++)u.fillStyle=Math.random()<.6?"#fffbe8":"#ffe36b",u.beginPath(),u.arc(Math.random()*M,Math.random()*v,1.6,0,7),u.fill()});ce.wrapS=ce.wrapT=ui;let ve=512,Yt=new Float32Array(ve*ve),qe=Xt(ve,ve,(u,M,v)=>{let b=(()=>{let O=98765;return()=>(O=O*16807%2147483647,O/2147483647)})();u.fillStyle="#e8c98e",u.fillRect(0,0,M,v);for(let O=0;O<70;O++){let Y=b()*M,q=b()*v,$=30+b()*90,_t=u.createRadialGradient(Y,q,0,Y,q,$),vt=b()<.5?"214,180,120":"246,222,170";_t.addColorStop(0,`rgba(${vt},0.35)`),_t.addColorStop(1,`rgba(${vt},0)`);for(let Dt of[-M,0,M])for(let k of[-v,0,v])u.save(),u.translate(Dt,k),u.fillStyle=_t,u.fillRect(Y-$,q-$,$*2,$*2),u.restore()}for(let O=0;O<v;O++)for(let Y=0;Y<M;Y++){let q=Y/M*Math.PI*2,$=O/v*Math.PI*2;Yt[O*M+Y]=.5+.22*Math.sin($*14+Math.sin(q*3)*1.6+Math.sin(q*2+$)*.8)+.08*Math.sin(q*9+$*5)}let w=u.getImageData(0,0,M,v),E=w.data;for(let O=0;O<M*v;O++){let Y=(Yt[O]-.5)*26;E[O*4]+=Y,E[O*4+1]+=Y*.9,E[O*4+2]+=Y*.7}u.putImageData(w,0,0);let I=["#d9b475","#f6dfab","#c49a5c","#fff2d2","#b98d55","#e2c48a"];for(let O=0;O<9e3;O++)u.fillStyle=I[Math.floor(b()*I.length)],u.globalAlpha=.35+b()*.5,u.fillRect(b()*M,b()*v,1+b()*1.6,1+b()*1.6);u.globalAlpha=1;let R=(O,Y,q,$)=>{for(let _t=-q;_t<=q;_t++)for(let vt=-q;vt<=q;vt++){let Dt=1-(vt*vt+_t*_t)/(q*q);if(Dt<=0)continue;let k=((Math.round(O)+vt)%M+M)%M,tt=((Math.round(Y)+_t)%v+v)%v;Yt[tt*M+k]=Math.max(Yt[tt*M+k],.6+$*Math.sqrt(Dt))}},N=["#9c8f80","#b5a895","#7d7265","#c9bba4","#8a8178"];for(let O=0;O<34;O++){let Y=b()*M,q=b()*v,$=2+b()*4,_t=b()*3;u.save(),u.translate(Y,q),u.rotate(_t),u.fillStyle="rgba(90,60,30,0.28)",u.beginPath(),u.ellipse(1.5,1.8,$*1.25,$*.95,0,0,7),u.fill(),u.fillStyle=N[Math.floor(b()*N.length)],u.beginPath(),u.ellipse(0,0,$*1.25,$*.9,0,0,7),u.fill(),u.fillStyle="rgba(255,255,255,0.35)",u.beginPath(),u.ellipse(-$*.35,-$*.3,$*.45,$*.3,0,0,7),u.fill(),u.restore(),R(Y,q,Math.ceil($*1.2),.4)}for(let O=0;O<30;O++){let Y=b()*M,q=b()*v,$=2+b()*3;u.fillStyle=b()<.5?"#fff6ea":"#f4d6c6",u.beginPath(),u.moveTo(Y,q),u.arc(Y,q,$*1.4,b()*3,b()*3+1.6),u.closePath(),u.fill(),R(Y,q,Math.ceil($),.2)}});qe.wrapS=qe.wrapT=ui;let hn=(()=>{let u=ve,M=document.createElement("canvas");M.width=M.height=u;let v=M.getContext("2d"),b=v.createImageData(u,u);for(let E=0;E<u*u;E++){let I=Math.max(0,Math.min(255,Yt[E]*255));b.data[E*4]=b.data[E*4+1]=b.data[E*4+2]=I,b.data[E*4+3]=255}v.putImageData(b,0,0);let w=new dr(M);return w.wrapS=w.wrapT=ui,w.anisotropy=4,w})(),_i=(()=>{let u=new Uint8Array(65536),M=24680;for(let b=0;b<u.length;b++)M=M*16807%2147483647,u[b]=M>>8;let v=new es(u,256,256,br);return v.wrapS=v.wrapT=ui,v.magFilter=v.minFilter=Pn,v.needsUpdate=!0,v})(),Er={uWet:{value:t.shore},uNoise:{value:_i}};function us(u,M,v,b,w=1.2){let E=new Ke({map:u,bumpMap:M||null,bumpScale:w,roughness:1});return E.onBeforeCompile=I=>{I.uniforms.uWet=Er.uWet,I.uniforms.uNoise=Er.uNoise,I.vertexShader=`varying vec3 vGW;
`+I.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
        vec3 gw = (modelMatrix * vec4(position, 1.0)).xyz; vGW = gw;
        #ifdef USE_MAP
        vMapUv = gw.xz * ${v.toFixed(4)};
        #endif
        #ifdef USE_BUMPMAP
        vBumpMapUv = gw.xz * ${v.toFixed(4)};
        #endif`),I.fragmentShader=`varying vec3 vGW;
uniform float uWet;
uniform sampler2D uNoise;
float gN(vec2 p){ vec2 i=floor(p), f=fract(p); return texture2D(uNoise, (i + f*f*(3.0-2.0*f) + 0.5) / 256.0).r; }
`+I.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
        float gv = gN(vGW.xz * 0.35) * 0.6 + gN(vGW.xz * 1.1) * 0.4;
        diffuseColor.rgb *= 0.9 + 0.17 * gv;
        ${b?"float wetK = smoothstep(uWet + 1.4, uWet - 0.05, vGW.z + (gN(vGW.xz * 2.0) - 0.5) * 0.4); diffuseColor.rgb *= mix(1.0, 0.7, wetK);":""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        ${b?"roughnessFactor = mix(roughnessFactor, 0.35, wetK);":""}`)},E}let qa=us(qe,hn,.25,!0,1.4),Rr=t.shore-.6,ds=J(new mn(90,55-Rr),us(ce,null,.33,!1),t.w/2,-.02,(55+Rr)/2,!1,!0);d===1&&ds.material.color.set(11055738),ds.rotation.x=-Math.PI/2,y.add(ds);let ai=J(new mn(90,.9),qa,t.w/2,-.005,t.shore+.15,!1,!0);ai.rotation.x=-Math.PI/2,y.add(ai),ai.renderOrder=5,ds.renderOrder=6;let fs={uT:{value:0},uShore:{value:t.shore-.25},uSun:{value:new B(-.4,.8,.45).normalize()},uCam:{value:new B},uTint:{value:new B(...d===1?[.2,.33,.24]:[.02,.06,.14])},uMix:{value:d===1?.42:T?.62:0}},Ps=new nn(new mn(90,40,1,1),new si({uniforms:fs,transparent:!0,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`
      uniform float uT; uniform float uShore; uniform vec3 uSun; uniform vec3 uCam; uniform vec3 uTint; uniform float uMix; varying vec3 vW;
      void main(){
        vec2 p = vW.xz;
        float d = uShore - p.y;               // khoảng cách ra biển
        // độ dốc mặt sóng tính thẳng bằng đạo hàm
        float w1 = 0.65*cos(p.x*1.3+uT*1.1), w2 = cos(p.y*1.9-uT*1.4+p.x*0.4), w3 = 0.465*cos((p.x+p.y)*3.1+uT*2.2), w4 = cos((p.x*2.7-p.y*1.7)-uT*1.7);
        vec2 g = vec2(w1 + 0.14*w2 + w3 + 0.324*w4, 0.665*w2 + w3 - 0.204*w4) * 0.168;
        vec3 n = normalize(vec3(-g.x, 1.0, -g.y));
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
        // bọt sóng ở bờ
        float wave = sin(p.x*0.9 + uT*1.2)*0.12 + sin(p.x*2.3 - uT*0.7)*0.06;
        float foamLine = smoothstep(0.42, 0.0, abs(d - 0.25 - wave - (sin(uT*0.9)*0.5+0.5)*0.35));
        float foamEdge = smoothstep(0.35, 0.0, d - wave*0.5);
        col = mix(col, vec3(1.0), clamp(foamLine*0.85 + foamEdge, 0.0, 1.0));
        // vân sáng dưới đáy nước nông
        float sh = 1.0 - smoothstep(0.2, 4.0, d);
        vec2 q = p*1.7;
        float c1 = sin(q.x*2.1+uT*1.3+sin(q.y*1.7+uT*0.8)*1.6)*sin(q.y*2.4-uT*1.1+sin(q.x*1.3-uT*0.6)*1.6);
        col += vec3(0.75,1.0,0.95)*pow(abs(c1),4.0)*0.2*sh*(1.0-foamEdge);
        // gợn sáng lấp lánh xa bờ, mềm theo sóng
        float glint = pow(max(dot(reflect(-uSun, n), v), 0.0), 36.0);
        col += vec3(1.0,0.95,0.82)*glint*0.3*smoothstep(1.5,7.0,d);
        // vệt bọt mờ trôi ngoài xa
        float fp = sin(p.x*0.7+uT*0.3+sin(p.y*0.9)*2.0)*sin(p.y*1.1-uT*0.25);
        col = mix(col, vec3(0.85,0.95,1.0), smoothstep(0.82,0.98,fp)*0.18*smoothstep(2.0,5.0,d));

        col = mix(col, uTint + col * 0.25, uMix);
        float a = smoothstep(-0.05, 0.12, d);
        gl_FragColor = vec4(col, a);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));Ps.rotation.x=-Math.PI/2,Ps.position.set(t.w/2,.02,t.shore-20.3),y.add(Ps);let Ya=15843965,Cr=(u,M)=>new fr(u,M,4,10),gc=u=>"#"+new mt(u).getHexString(),Pr=new Ke({vertexColors:!0,roughness:.62});Pr.onBeforeCompile=u=>{u.fragmentShader=u.fragmentShader.replace("#include <opaque_fragment>",`float rimF = pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), 3.0);
 outgoingLight += vec3(1.0, 0.93, 0.8) * rimF * 0.32;
#include <opaque_fragment>`)};let xi=["hip","spine","head","face","shL","elL","shR","elR","thL","knL","thR","knR"],_c={hip:null,spine:"hip",head:"spine",face:"head",shL:"spine",elL:"shL",shR:"spine",elR:"shR",thL:"hip",knL:"thL",thR:"hip",knR:"thR"},Is={hip:[0,.4,0],spine:[0,.46,0],head:[0,.78,0],face:[0,.945,.16],shL:[-.2,.68,0],elL:[-.2,.545,0],shR:[.2,.68,0],elR:[.2,.545,0],thL:[-.08,.38,0],knL:[-.08,.225,0],thR:[.08,.38,0],knR:[.08,.225,0]};function Za(u,M,v){rt=v.hero?.85:.68;let b=[],w=(dt,Bt,K)=>b.push([dt,Bt,K]),E=(dt,Bt,K)=>b.push([dt,Bt,K,null,!0]),I=!!v.fisher,R=new mt(u),N=new mt(M),O=new mt(I?13011544:Ya),Y=new mt(v.hair||3811100),q=R.clone().multiplyScalar(.78),$=N.clone().lerp(new mt(16777215),.25),_t=O.clone().multiplyScalar(.9),vt=(dt,Bt,K,bt=14)=>new Me(dt,Bt,K,lt(bt,5)),Dt=(dt,Bt,K,bt,ae)=>{let Ae=new fr(dt,Bt,lt(3,2),lt(10,6));return Ae.translate(K,bt,ae),Ae},k=(dt,Bt,K,bt,ae,Ae,Be,ze=10,ye=7)=>zt(dt,Bt,K,bt,ae,Ae,Be,ze,ye);if(E(k(.148,1,.62,.86,0,.405,0,14,8),N,"hip"),v.hero){let dt=new mt;b.push([Ce([[.001,.37],[.15,.375],[.168,.42],[.163,.52],[.155,.6],[.14,.67],[.1,.73],[.05,.755],[.001,.76]],28),null,"spine",(Bt,K,bt)=>{let ae=Math.atan2(Bt,bt);return dt.copy(R).multiplyScalar(.8+.22*Math.min(1,Math.max(0,(K-.38)/.3))),K<.5&&Math.sin(ae*7+K*20)>.75&&dt.multiplyScalar(.9),Math.abs(ae)>2.2&&dt.multiplyScalar(.93),dt},!0]),w(new Re(.008,.33,.006).translate(0,.565,.163),q.clone().multiplyScalar(.85),"spine");for(let Bt of[-1,1])w(new Re(.068,.06,.012).translate(Bt*.078,.452,.162),q,"spine"),w(new Re(.072,.012,.016).translate(Bt*.078,.483,.163),q.clone().multiplyScalar(.85),"spine");w(vt(.064,.07,.035,14).translate(0,.76,.005),q,"spine")}else E(Ce([[.001,.37],[.15,.375],[.168,.42],[.163,.52],[.155,.6],[.14,.67],[.1,.73],[.05,.755],[.001,.76]],16),R,"spine");w(Rt(it(.06,.018,6,16),dt=>dt.makeRotationX(Math.PI/2)).translate(0,.748,.005),q,"spine");for(let dt of[.66,.57,.48])w(k(.013,1,1,.6,0,dt,dt>.6?.148:.162,8,6),q,"spine");if(w(Rt(it(.165,.012,4,18),dt=>dt.makeRotationX(Math.PI/2)).translate(0,.385,0),q,"spine"),I){let dt=new mt("#1d2a3a"),Bt=new mt("#ece6d8"),K=(Be,ze,ye)=>(Math.floor((Math.atan2(ye,Be)+4)*6)+Math.floor(ze*70))%2?dt:Bt;b.push([Rt(it(.068,.026,8,32),Be=>Be.makeRotationX(Math.PI/2)).translate(0,.752,.008),null,"spine",K,!1,!0]),b.push([Rt(new Re(.06,.15,.016,5,12,1),Be=>Be.compose(new B(-.045,.675,.158),new Tn().setFromEuler(new vn(-.18,0,.12)),new B(1,1,1))),null,"spine",(Be,ze)=>(Math.floor(Be*80+10)+Math.floor(ze*80))%2?dt:Bt,!1,!0]),w(Rt(it(.163,.011,4,20),Be=>Be.makeRotationX(Math.PI/2)).translate(0,.41,0),new mt("#9a7a48"),"spine");let bt=new mt("#e2c27a"),ae=new mt("#9c7434"),Ae=Ce([[.001,0],[.055,.004],[.075,.04],[.07,.095],[.05,.125],[.062,.15],[.058,.158]],16);Ae.translate(-.225,.2,.03),b.push([Ae,null,"hip",(Be,ze,ye)=>(Math.floor(ze*70)+Math.floor((Math.atan2(ye-.03,Be+.225)+4)*5))%2?bt:ae,!1,!0]),w(vt(.006,.006,.12,4).rotateZ(-.6).translate(-.19,.41,.03),new mt("#6b4a2a"),"hip")}if(v.apron){let dt=new Me(.172,.178,.25,18,1,!0,-.9,1.8);dt.translate(0,.5,0),w(dt,new mt(v.apron),"spine"),w(vt(.006,.006,.2,5).rotateZ(.5).translate(-.05,.69,.11),new mt(v.apron),"spine"),w(vt(.006,.006,.2,5).rotateZ(-.5).translate(.05,.69,.11),new mt(v.apron),"spine")}w(vt(.045,.05,.08,10).translate(0,.78,0),_t,"head"),E(k(.185,1,.95,.95,0,.95,0,20,14),O,"head");for(let dt of[-1,1])w(k(.038,.6,1,.8,dt*.178,.935,-.005,8,6),O,"head");let tt=new Ei(.193,14,10,Math.PI-.15,Math.PI+.3,0,2);tt.scale(1,.96,.96),tt.translate(0,.952,-.004),w(tt,Y,"head");let ct=new Ei(.194,18,5,0,Math.PI*2,0,.98);ct.scale(1,.96,.97),ct.translate(0,.953,0),w(ct,Y,"head");for(let[dt,Bt]of[[-.07,.5],[0,0],[.07,-.5]])w(k(.06,1.1,.45,.5,dt,1.07,.135,8,6).rotateZ(0),Y,"head");if(I){w(k(.024,.9,1.15,1,0,.913,.176,8,6),_t,"head"),w(k(.072,1.3,.75,.6,0,.858,.112,10,7),O.clone().lerp(Y,.3),"head");for(let dt of[-1,1])w(k(.026,1.5,.55,.65,dt*.028,.881,.168,8,6),Y.clone().lerp(new mt(16777215),.15),"head");w(k(.02,1.3,.3,.4,0,.861,.165,8,5),new mt(5909024),"head");for(let dt of[-1,1])w(k(.023,1.25,.72,.45,dt*.064,.948,.161,10,7),new mt(15986406),"face"),w(k(.014,1,1,.5,dt*.062,.947,.171,8,6),new mt(2825234),"face"),w(k(.0045,1,1,.6,dt*.062+.005,.953,.177,5,4),new mt(16777215),"face"),w(Dt(.01,.04,0,0,0).rotateZ(Math.PI/2-dt*.12).translate(dt*.066,.984,.164),Y,"head"),w(k(.02,1.2,.5,.5,dt*.064,.93,.163,8,5),_t,"head")}else{w(k(.017,1,.85,1,0,.918,.18,8,6),_t,"head"),w(Rt(it(.026,.0075,6,12,Math.PI),dt=>dt.makeRotationZ(Math.PI)).translate(0,.888,.168),new mt(8006178),"head");for(let dt of[-1,1])w(k(.03,1.3,.7,.35,dt*.108,.902,.142,8,6),new mt(15899272),"head"),w(Dt(.006,.026,0,0,0).rotateZ(Math.PI/2+dt*.15).translate(dt*.066,.995,.164),Y.clone().lerp(O,.25),"head"),w(k(.031,.82,1.15,.6,dt*.066,.942,.163,10,8),new mt(1905680),"face"),w(k(.0095,1,1,.6,dt*.066+.011,.957,.18,6,5),new mt(16777215),"face")}let ut=new mt(v.hat||15983014);if(v.hero){let dt=new Ai(.345,.215,64,16,!0);dt.translate(0,1.1575,0);let Bt=ut.clone(),K=ut.clone().lerp(new mt("#c9a866"),.45),bt=new mt,ae=(ze,ye,Je)=>{let un=Math.atan2(Je,ze),xn=(1.265-ye)/.215,ms=Math.floor(xn*16),dn=Math.floor((un+Math.PI)/(Math.PI*2)*64);return bt.copy(ms%2?K:Bt).lerp(Bt,.35),dn%4===0&&bt.multiplyScalar(.8),bt.multiplyScalar(.94+fe(dn,ms,1)*.12),xn<.12&&bt.multiplyScalar(.92),bt};b.push([dt,null,"head",ae,!0,!0]),w(k(.014,1,1,1,0,1.262,0,8,6),K.clone().multiplyScalar(.85),"head"),w(Rt(it(.345,.015,6,48),ze=>ze.makeRotationX(Math.PI/2)).translate(0,1.05,0),K.clone().multiplyScalar(.8),"head"),w(Rt(it(.29,.006,4,40),ze=>ze.makeRotationX(Math.PI/2)).translate(0,1.082,0),K.clone().multiplyScalar(.78),"head");for(let ze=0;ze<28;ze++){let ye=ze/28*Math.PI*2;w(k(.006,1,1.6,1,Math.cos(ye)*.346,1.062,Math.sin(ye)*.346,5,4),new mt("#7a5a30"),"head")}let Ae=new mt(v.strap||4891608),Be=new Ss(new ns([new B(-.19,1.05,0),new B(-.19,.95,.05),new B(-.11,.86,.12),new B(0,.835,.15),new B(.11,.86,.12),new B(.19,.95,.05),new B(.19,1.05,0)]),20,.009,5,!1);w(Be,Ae,"head");for(let ze of[-1,1])w(k(.016,1,1,.6,ze*.19,1.05,0,6,5),Ae.clone().multiplyScalar(.8),"head")}else{let dt=new Ai(.34,.21,28,3,!0);dt.translate(0,1.155,0);let Bt=(K,bt,ae)=>{let Ae=Math.atan2(ae,K),Be=Math.floor((1.26-bt)*42)%2,ze=Math.abs(Math.sin(Ae*12))>.93;return ut.clone().multiplyScalar(ze?.84:Be?.94:1.04)};b.push([dt,null,"head",Bt,!0]),w(Rt(it(.34,.009,4,28),K=>K.makeRotationX(Math.PI/2)).translate(0,1.05,0),ut.clone().multiplyScalar(.86),"head")}for(let[dt,Bt,K]of[[-1,"shL","elL"],[1,"shR","elR"]])E(k(.066,1,1,1,dt*.2,.675,0,10,7),R,Bt),E(Dt(.058,.08,dt*.2,.61,0),R,Bt),E(Dt(.045,.06,dt*.2,.47,0),O,K),E(k(.052,1,1.05,.9,dt*.2,.39,.005,10,7),O,K),I?(w(Rt(it(.056,.02,5,12),bt=>bt.makeRotationX(Math.PI/2)).translate(dt*.2,.552,0),R.clone().lerp(new mt(16777215),.12),K),w(Dt(.017,.03,0,0,0).rotateX(.9).rotateZ(dt*.5).translate(dt*.172,.405,.036),O,K)):v.hero?(w(Rt(it(.056,.018,6,14),bt=>bt.makeRotationX(Math.PI/2)).translate(dt*.2,.548,0),R.clone().lerp(new mt(16777215),.1),K),w(Dt(.016,.028,0,0,0).rotateX(.9).rotateZ(dt*.5).translate(dt*.172,.405,.036),O,K)):w(Rt(it(.055,.012,4,10),bt=>bt.makeRotationX(Math.PI/2)).translate(dt*.2,.545,0),q,K);for(let[dt,Bt,K]of[[-1,"thL","knL"],[1,"thR","knR"]])if(E(Dt(.07,.09,dt*.08,.3,0),N,Bt),I)w(Rt(it(.064,.022,5,12),bt=>bt.makeRotationX(Math.PI/2)).translate(dt*.08,.205,0),$,K),w(Dt(.045,.08,dt*.08,.13,0),O,K),w(k(.048,1,.5,1.6,dt*.08,.034,.035,10,6),O,K),w(vt(.056,.056,.016,12).scale(1,1,1.65).translate(dt*.08,.008,.035),new mt("#4a3020"),K),w(Rt(it(.04,.008,4,10,Math.PI),bt=>bt.makeRotationY(Math.PI/2)).translate(dt*.08,.02,.06),new mt("#2f6fb6"),K);else if(v.hero){E(Dt(.06,.06,dt*.08,.15,0),N,K),w(Rt(it(.06,.017,5,12),bt=>bt.makeRotationX(Math.PI/2)).translate(dt*.08,.1,0),$,K),w(Dt(.04,.03,dt*.08,.07,0),O,K),w(k(.05,1,.48,1.65,dt*.08,.032,.035,12,7),O,K);for(let bt of[.1,.112]);w(vt(.058,.058,.02,14).scale(1,1,1.7).translate(dt*.08,.009,.035),new mt("#3b2a20"),K),w(vt(.056,.056,.006,14).scale(1,1,1.68).translate(dt*.08,.021,.035),new mt("#e9dcc4"),K),w(Rt(it(.046,.009,4,12,Math.PI),bt=>bt.makeRotationY(Math.PI/2)).translate(dt*.08,.025,.05),new mt("#f2c14e"),K),w(k(.008,1,1,1,dt*.08,.05,.095,5,4),new mt("#f2c14e"),K)}else E(Dt(.06,.06,dt*.08,.15,0),N,K),w(Rt(it(.058,.014,4,10),bt=>bt.makeRotationX(Math.PI/2)).translate(dt*.08,.1,0),$,K),E(k(.064,1,.58,1.45,dt*.08,.05,.03,12,7),new mt(v.shoe||3877408),K),w(vt(.062,.062,.018,14).scale(1,1,1.42).translate(dt*.08,.012,.03),new mt(15326404),K);let Et=Is,$t=.155;if(I){let dt=K=>K<.4?K*1.28:K<.78?.512+(K-.4)*1.12:.9376+(K-.78)*.86,Bt=K=>K<.4?1.28:K<.78?1.12:.86;for(let K of b){let bt=K[2]==="head"||K[2]==="face",ae=bt?.86:1,Ae=K[0].index?K[0].toNonIndexed():K[0].clone();Ae.attributes.normal||Ae.computeVertexNormals();let Be=Ae.attributes.position,ze=Ae.attributes.normal,ye=new B;for(let Je=0;Je<Be.count;Je++){let un=Be.getY(Je),xn=Bt(un);Be.setXYZ(Je,Be.getX(Je)*ae,dt(un),Be.getZ(Je)*ae),ye.set(ze.getX(Je)/ae,ze.getY(Je)/xn,ze.getZ(Je)/ae).normalize(),ze.setXYZ(Je,ye.x,ye.y,ye.z)}K[0]=Ae}Et={};for(let K in Is){let[bt,ae,Ae]=Is[K],Be=K==="face"?.86:1;Et[K]=[bt*Be,dt(ae),Ae*Be]}$t=dt(.545)-dt(.39)}let se=dt=>{let Bt=[],K=[],bt=[],ae=[],Ae=[],Be=new mt;for(let[ye,Je,un,xn,,ms]of dt){let dn=ye.index?ye.toNonIndexed():ye;dn.attributes.normal||dn.computeVertexNormals();let Dn=dn.attributes.position,Gc=dn.attributes.normal,qp=xi.indexOf(un);for(let qn=0;qn<Dn.count;qn++){if(Bt.push(Dn.getX(qn),Dn.getY(qn),Dn.getZ(qn)),K.push(Gc.getX(qn),Gc.getY(qn),Gc.getZ(qn)),xn&&ms){let Li=qn-qn%3;Be.copy(xn((Dn.getX(Li)+Dn.getX(Li+1)+Dn.getX(Li+2))/3,(Dn.getY(Li)+Dn.getY(Li+1)+Dn.getY(Li+2))/3,(Dn.getZ(Li)+Dn.getZ(Li+1)+Dn.getZ(Li+2))/3))}else xn?Be.copy(xn(Dn.getX(qn),Dn.getY(qn),Dn.getZ(qn))):Be.copy(Je);bt.push(Be.r,Be.g,Be.b),ae.push(qp,0,0,0),Ae.push(1,0,0,0)}}let ze=new We;return ze.setAttribute("position",new ne(Bt,3)),ze.setAttribute("normal",new ne(K,3)),ze.setAttribute("color",new ne(bt,3)),ze.setAttribute("skinIndex",new ys(ae,4)),ze.setAttribute("skinWeight",new ne(Ae,4)),ze},me=Xi(se(b));return rt=1,me.userData.boneAt=Et,me.userData.handY=$t,v.outline&&(me.userData.ol=se(b.filter(dt=>dt[4]))),me}let Ja=Xt(128,128,u=>{let M=u.createRadialGradient(64,64,4,64,64,62);M.addColorStop(0,"rgba(0,0,0,1)"),M.addColorStop(.45,"rgba(0,0,0,0.6)"),M.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=M,u.fillRect(0,0,128,128)}),Ir=new mn(.85,.85);Ir.rotateX(-Math.PI/2);let xc=new En({map:Ja,transparent:!0,opacity:.38,depthWrite:!1,color:1714736,polygonOffset:!0,polygonOffsetFactor:-2}),$a=new En({map:Ja,transparent:!0,opacity:.32,depthWrite:!1,color:1714736,polygonOffset:!0,polygonOffsetFactor:-2}),P=new Map;function W(u,M,v){let b=JSON.stringify([u,M,v]),w=P.get(b);if(!w){w=Za(u,M,v);let E=w.userData.ol;if(E){let I=E.attributes.position,R=E.attributes.normal;for(let N=0;N<I.count;N++)I.setXYZ(N,I.getX(N)+R.getX(N)*.018,I.getY(N)+R.getY(N)*.018,I.getZ(N)+R.getZ(N)*.018);w.userData.ol=Xi(E)}P.set(b,w)}return w}function at(u,M=3490650,v={}){let b=new je,w=new je;b.add(w);let E=W(u,M,v),I=new cr(E,Pr);I.castShadow=!0,I.receiveShadow=!0,I.frustumCulled=!1;let R={};for(let O of xi)R[O]=new hr,R[O].name=O;for(let O of xi){let Y=E.userData.boneAt,q=_c[O],$=Y[O],_t=q?Y[q]:[0,0,0];R[O].position.set($[0]-_t[0],$[1]-_t[1],$[2]-_t[2]),q?R[q].add(R[O]):I.add(R[O])}I.updateMatrixWorld(!0);let N=new sa(xi.map(O=>R[O]));if(I.bind(N),w.add(I),v.outline){let O=E.userData.ol,Y=new cr(O,new En({color:3807760,side:In}));Y.frustumCulled=!1,w.add(Y),Y.bind(N,I.bindMatrix)}return b.userData={handY:E.userData.handY,body:w,b:R,phase:Math.random()*6,lx:0,lz:0,face:0,spd:0,t:Math.random()*5,blink:2+Math.random()*3,look:0,lookT:2+Math.random()*4,cheer:0},y.add(b),b}j("foot",new Rn(Ir,xc,64)).renderOrder=1;let et=(u,M,v)=>u+(M-u)*v;function nt(u,M,v,b,w,E,I={}){let R=u.userData;if(!(u.visible=V(M,.8,v,1.5))){let K=M-R.lx,bt=v-R.lz;return E!=null?R.face=E:K*K+bt*bt>1e-6&&(R.face=Math.atan2(K,bt)),u.rotation.y=R.face,R.lx=M,R.lz=v,R.t+=b,R.cheer=Math.max(0,R.cheer-b),u.position.set(M,.12,v),!1}let N=R.b,O=M-R.lx,Y=v-R.lz,q=Math.hypot(O,Y)/Math.max(b,.001);R.lx=M,R.lz=v,u.position.set(M,.12,v);{let K=Math.max(0,R.body.position.y),bt=1-Math.min(.4,K*1.5);Qt("foot",M,v<t.shore?.23:.132,v,0,0,0,bt)}let $=q<40?q:0,_t=R.spd;R.spd=et(R.spd,$,Math.min(1,b*10)),$>.2&&(R.face=Math.atan2(O,Y)),E!=null&&(R.face=E);let vt=R.face-u.rotation.y;vt=Math.atan2(Math.sin(vt),Math.cos(vt));let Dt=vt*Math.min(1,b*11);u.rotation.y+=Dt,R.turn=et(R.turn||0,Math.max(-1,Math.min(1,Dt/Math.max(b,.001)*.12)),Math.min(1,b*8)),R.acc=et(R.acc||0,Math.max(-1,Math.min(1,(R.spd-_t)/Math.max(b,.001)*.08)),Math.min(1,b*6));let k=Math.min(1,R.spd/2.2),tt=k>.12&&!I.sit,ct=Math.min(1,Math.max(0,(R.spd-2.6)/1.8));R.t+=b,tt&&(R.phase+=b*Math.min(19,Math.PI*2*R.spd/(.95+.11*R.spd)));let ut=Math.sin(R.phase),Et=Math.cos(R.phase),$t=Math.sin(R.t*2.2),se=I.load||0;R.blink-=b,R.blink<-.12&&(R.blink=1.8+Math.random()*3.5),N.face.scale.y=R.blink<0?.12:1,R.lookT-=b,R.lookT<0&&(R.lookT=1.5+Math.random()*3.5,R.look=tt||I.fish!=null||I.sit?0:(Math.random()-.5)*1.1),tt&&(R.look=0),N.head.rotation.y=et(N.head.rotation.y,R.look-ut*.1*k+R.turn*.45,Math.min(1,b*6));let me=Math.min(.85,.45+.1*R.spd)*k,dt=(w?.12:.05)+ct*.1;N.thL.rotation.x=ut*me-ct*.1,N.thR.rotation.x=-ut*me-ct*.1,N.knL.rotation.x=dt+Math.max(0,-Et)*(1+ct*.6)*k+Math.max(0,ut)*.15*k,N.knR.rotation.x=dt+Math.max(0,Et)*(1+ct*.6)*k+Math.max(0,-ut)*.15*k,N.hip.rotation.y=ut*.12*k,N.hip.rotation.z=tt?Et*.04*k:Math.sin(R.t*.7)*.02,N.spine.rotation.y=-ut*(.2+ct*.1)*k,N.spine.rotation.x=(.08+ct*.14)*k+R.acc*.15+(w?-.04-Math.min(.1,se*.004):0)+(tt?0:$t*.018),N.spine.rotation.z=-R.turn*.18*k,N.spine.scale.set(1+(tt?0:$t*.012),1,1+(tt?0:$t*.012));let Bt=tt?(Math.abs(Et)*(1-ct)*.035+Math.abs(ut)*ct*.07)*k-(w?.01:0):0;if(R.body.position.x=tt?ut*.016*k*(1-ct):Math.sin(R.t*.7)*.008,R.body.rotation.z=-R.turn*.12*k,N.head.rotation.x=tt?-Math.abs(ut)*.04*k-ct*.08:$t*.025,N.head.rotation.z=Et*.035*k+R.turn*.08,I.fish!=null){let K=I.fish>.86?Math.sin((I.fish-.86)/.14*Math.PI):0,bt=Math.sin(R.t*3)*.05;N.shL.rotation.set(-.95-K*.6+bt,0,-.45),N.shR.rotation.set(-.85-K*.6+bt,0,.12),N.elL.rotation.set(-.7,0,0),N.elR.rotation.set(-.75-K*.3,0,0),N.spine.rotation.x=.06-K*.12,N.head.rotation.x=.12}else if(w){let K=Et*.05*k,bt=Math.abs(ut)*.06*k;N.shL.rotation.set(-1.05+K-bt,0,.2),N.shR.rotation.set(-1.05-K-bt,0,-.2),N.elL.rotation.set(-.6+bt,0,0),N.elR.rotation.set(-.6+bt,0,0)}else{let K=tt?Math.sin(R.phase-.25)*(.7+ct*.35)*k:Math.sin(R.t*1.3)*.04;N.shL.rotation.set(-K,0,-.09-(tt?0:.03)),N.shR.rotation.set(K,0,.09+(tt?0:.03));let bt=tt?Math.sin(R.phase-.7)*.25*k:0;N.elL.rotation.set(-.22-ct*.95-Math.max(0,K)*.55-Math.max(0,-bt),0,0),N.elR.rotation.set(-.22-ct*.95-Math.max(0,-K)*.55-Math.max(0,bt),0,0)}if(I.sit)if(N.thL.rotation.x=N.thR.rotation.x=-1.45,N.knL.rotation.x=N.knR.rotation.x=1.45,N.hip.rotation.set(0,0,0),N.spine.rotation.set(.12+$t*.015,0,0),Bt=-.05,R.body.position.x=0,N.shL.rotation.set(-.75,0,.1),N.elL.rotation.set(-.7,0,0),I.eat){let K=Math.sin(R.t*7);N.shR.rotation.set(-1.25+K*.25,0,-.15),N.elR.rotation.set(-1.6-K*.2,0,0),N.head.rotation.x=.1+Math.max(0,K)*.08}else N.shR.rotation.set(-.75,0,-.1),N.elR.rotation.set(-.7,0,0),N.head.rotation.x=Math.sin(R.t*.9)*.05;if(I.wave){let K=Math.sin(R.t*14)*.35;N.shR.rotation.set(-2.6,0,.35+K),N.elR.rotation.set(-.4,0,0)}if(R.cheer>0){R.cheer-=b;let K=Math.sin(Math.min(1,(.6-Math.max(0,R.cheer))/.6)*Math.PI);I.sit||(Bt+=K*.16,!w&&I.fish==null&&(N.shL.rotation.set(-2.7*Math.min(1,K*2),0,-.35),N.shR.rotation.set(-2.7*Math.min(1,K*2),0,.35),N.elL.rotation.x=N.elR.rotation.x=-.3),N.knL.rotation.x+=K*.5,N.knR.rotation.x+=K*.5,N.thL.rotation.x-=K*.3,N.thR.rotation.x-=K*.3)}return R.body.position.y=Bt,tt}function Wt(u,M){let v=u.userData.b;return u.updateMatrixWorld(!0),v.elR.localToWorld(M.set(0,-u.userData.handY,.01))}function ee(u,M,v=0){let b=u.userData,w=u.rotation.y,E=Math.sin(w),I=Math.cos(w),R=.6+b.body.position.y,N=20,O=Math.ceil(M.length/N),Y=R,q=R;for(let $=0;$<M.length;$++){let _t=Math.floor($/N),vt=$%N;vt===0&&(Y=R);let Dt=O>1?(_t-(O-1)/2)*.34:0,k=O>2?.32+_t%2*.12:.32,tt=M[$],ct=Xe[tt],ut=Math.sin(b.phase*.5+$*.3)*.004*vt+Dt;Qt(tt,u.position.x+E*k+Math.cos(w)*ut,u.position.y+Y+ct/2,u.position.z+I*k-Math.sin(w)*ut,w+($%2?Math.PI+.06:-.06)),Y+=ct*.92,Y>q&&(q=Y)}return q}let Vt=new Me(.012,.02,1.3,6);Vt.translate(0,.65,0),j("rod",new Rn(Vt,st(5978654),16)).castShadow=!0,j("bob",new Rn(Xi(zt(.06,1,1,1,0,0,0,10,7)),st(16730666,{roughness:.4}),16)).castShadow=!0;let Zt=0,ie=new aa(new We().setAttribute("position",new pn(new Float32Array(96),3).setUsage(wr)),new ur({color:16777215,transparent:!0,opacity:.8}));ie.frustumCulled=!1,y.add(ie);let we=new B,Pe=new B,re=new vn(0,0,0,"YXZ");function Ue(u,M,v,b,w){if(!u.visible||Zt>=16)return;let E=Wt(u,we),I=It.rod||0,R=.03+Math.sin(w*5)*.02-(b>.85?.06:0);Pt.compose(E,G.setFromEuler(re.set(.9,u.rotation.y,0)),ft.set(1,1,1)),Pt.toArray(A.rod.instanceMatrix.array,I*16),It.rod=I+1,Pe.set(0,1.3,0).applyMatrix4(Pt),ie.geometry.attributes.position.array.set([Pe.x,Pe.y,Pe.z,M,R,v],Zt++*6),Qt("bob",M,R,v)}let Ye=new je;y.add(Ye);let en=Xt(128,256,(u,M,v)=>{for(let b=0;b<v;b+=16){u.fillStyle=b/16%2?"#b37b45":"#a8703c",u.fillRect(0,b,M,15),u.fillStyle="#6b4520",u.fillRect(0,b+15,M,1);for(let w=0;w<6;w++)u.fillStyle="#8f5f30",u.fillRect(Math.random()*M,b+2+Math.random()*10,10+Math.random()*20,1)}},[1,1]),Qe=Xt(64,64,(u,M,v)=>{u.fillStyle="#b07a44",u.fillRect(0,0,M,v);for(let b=0;b<18;b++)u.strokeStyle=b%2?"#9a6634":"#c08a52",u.beginPath(),u.moveTo(0,b*4+Math.random()*2),u.lineTo(M,b*4+Math.random()*2),u.stroke()}),an=new Ke({map:Qe,roughness:.85}),Kt=st(8213030);function Cn(u,M){return Xt(256,64,(v,b,w)=>{for(let E=0;E<8;E++)v.fillStyle=E%2?M:u,v.fillRect(E*32,0,32,w);v.fillStyle="#00000022",v.fillRect(0,w-10,b,10)})}function Fe(u,M,v,b={}){let w=Math.round(512*v/M),E=Xt(512,w,(R,N,O)=>{R.clearRect(0,0,N,O),b.bg&&(R.fillStyle=b.bg,pt(R,4,4,N-8,O-8,O*.25),R.fill(),b.border&&(R.strokeStyle=b.border,R.lineWidth=8,R.stroke())),R.fillStyle=b.color||"#fff",R.font=`800 ${Math.round(O*(b.size||.55))}px ${oe}`,R.textAlign="center",R.textBaseline="middle",b.stroke&&(R.strokeStyle=b.stroke,R.lineWidth=O*.08,R.lineJoin="round",R.strokeText(u,N/2,O*.54)),R.fillText(u,N/2,O*.54)}),I=new En({map:E,transparent:!0,depthWrite:!1,toneMapped:!1});return zn.push(E,I),new nn(new mn(M,v),I)}let zn=[];function gn(u,M,v,b){let w=[],E=[],I=[],R=_t=>new B(_t*u,-Math.pow(_t,1.7)*M*u,Math.sin(_t*2)*v*.1),N=(_t,vt)=>(w.push(_t.x,_t.y,_t.z),I.push(vt.r,vt.g,vt.b),w.length/3-1),O=new mt(b()<.15?"#9a8a3a":"#2f8a44"),Y=new mt(b()<.15?"#c9b25a":"#86cf5c"),q=new mt("#9a8a4a");for(let _t=0;_t<16;_t++){let vt=R(_t/16),Dt=R((_t+1)/16),k=.018*(1-_t/16*.7),tt=N(new B(vt.x,vt.y+.01,vt.z-k),q),ct=N(new B(vt.x,vt.y+.01,vt.z+k),q),ut=N(new B(Dt.x,Dt.y+.01,Dt.z-k*.9),q),Et=N(new B(Dt.x,Dt.y+.01,Dt.z+k*.9),q);E.push(tt,ut,ct,ct,ut,Et)}for(let _t=2;_t<16;_t++){let vt=_t/16,Dt=R(vt),k=R(Math.min(1,vt+.06)).sub(Dt).normalize(),tt=.42*Math.sin(Math.PI*Math.min(1,vt*1.15))+.08,ct=.035;for(let ut of[-1,1]){let Et=new B(-k.y*.2,-.35-vt*.25,ut).normalize(),$t=Dt.clone().addScaledVector(Et,tt).addScaledVector(k,tt*.45),se=Dt.clone().lerp($t,.5).addScaledVector(k,ct),me=O.clone().lerp(Y,b()*.4),dt=Y.clone().lerp(O,b()*.3),Bt=N(Dt,me),K=N(se,dt),bt=N($t,dt),ae=N(Dt.clone().addScaledVector(k,ct*1.5),me);E.push(Bt,K,bt,Bt,bt,ae)}}let $=new We;return $.setAttribute("position",new ne(w,3)),$.setAttribute("color",new ne(I,3)),$.setIndex(E),$.computeVertexNormals(),$.toNonIndexed()}let ps={uT:{value:0}},Vn=new Ke({vertexColors:!0,roughness:.75,side:Gn});Vn.onBeforeCompile=u=>{u.uniforms.uT=ps.uT,u.vertexShader=`uniform float uT; attribute float aSway; attribute vec3 aRoot;
`+u.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 float sw = aSway; transformed.x += sin(uT * 1.6 + position.x * 1.5 + position.z) * 0.05 * sw; transformed.z += sin(uT * 1.3 + position.z * 1.7) * 0.04 * sw; transformed.y += sin(uT * 2.1 + position.x * 3.0) * 0.02 * sw;
 float lean = sin(uT * 0.8 + aRoot.z) * 0.015; transformed.xy += vec2(-position.y, position.x - aRoot.x) * lean;`)};let jn=[new mt("#7a5532"),new mt("#a47a4c"),new mt("#5e4128"),new mt("#8c7a66")];function He(u,M,v=1){let b=Math.random,w=new B((b()-.5)*.9,0,(b()-.5)*.6),E=2.3+b()*.5,I=new ns([new B(0,0,0),new B(w.x*.25,E*.35,w.z*.25),new B(w.x*.8,E*.72,w.z*.8),new B(w.x*1.4,E,w.z*1.4)]),R=36,N=9,O=new Ss(I,R,.11,N,!1);{let $t=O.attributes.position,se=new B;for(let me=0;me<=R;me++){let dt=me/R;I.getPointAt(dt,se);let Bt=dt*22%1,K=(1.35-dt*.5)*(dt<.06?1+(.06-dt)*6:1)*(Bt<.25?1.12:1);for(let bt=0;bt<=N;bt++){let ae=me*(N+1)+bt;$t.setXYZ(ae,se.x+($t.getX(ae)-se.x)*K,$t.getY(ae)+($t.getY(ae)-se.y)*(K-1),se.z+($t.getZ(ae)-se.z)*K)}}O.computeVertexNormals()}let Y=[[O,0,($t,se,me)=>{let dt=se/E,Bt=dt*22%1<.25?jn[0]:jn[1].clone().lerp(jn[3],Math.abs(Math.sin(Math.atan2(me,$t)*5+dt*9))*.4);return dt<.08?Bt.clone().lerp(jn[2],.4):Bt},0]],q=I.getPoint(1),$=12;for(let $t=0;$t<$;$t++){let se=$t%2,me=$t/$*Math.PI*2+b()*.35,dt=(se?1.6:1.35)+b()*.3,Bt=se?.55+b()*.2:.3+b()*.15,K=se?-.05:.35+b()*.15,bt=gn(dt,Bt,b()-.5,b);bt.applyMatrix4(new pe().compose(q,new Tn().setFromEuler(new vn(0,me,K,"YXZ")),new B(1,1,1))),Y.push([bt,0,null,1])}let _t=3+Math.floor(b()*4);for(let $t=0;$t<_t;$t++){let se=$t/_t*Math.PI*2+b(),me=.13;Y.push([zt(.1,1,1.12,1,q.x+Math.cos(se)*me,q.y-.16-b()*.06,q.z+Math.sin(se)*me,10,7),b()<.6?"#5f8a2e":"#7a5228",null,.2])}let vt=[],Dt=[],k=[],tt=[],ct=new mt;for(let[$t,se,me,dt]of Y){let Bt=$t.index?$t.toNonIndexed():$t;Bt.attributes.normal||Bt.computeVertexNormals();let K=Bt.attributes.position,bt=Bt.attributes.normal,ae=Bt.attributes.color;for(let Ae=0;Ae<K.count;Ae++)vt.push(K.getX(Ae),K.getY(Ae),K.getZ(Ae)),Dt.push(bt.getX(Ae),bt.getY(Ae),bt.getZ(Ae)),ae&&!me&&!se?ct.setRGB(ae.getX(Ae),ae.getY(Ae),ae.getZ(Ae)):me?ct.copy(me(K.getX(Ae),K.getY(Ae),K.getZ(Ae))):ct.set(se),k.push(ct.r,ct.g,ct.b),tt.push(dt*Math.max(0,Math.hypot(K.getX(Ae)-q.x,K.getZ(Ae)-q.z)-.1))}let ut=new We;ut.setAttribute("position",new ne(vt,3)),ut.setAttribute("normal",new ne(Dt,3)),ut.setAttribute("color",new ne(k,3)),ut.setAttribute("aSway",new ne(tt,1));let Et=J(ut,Vn);return Et.position.set(u,0,M),Et.scale.setScalar(v),Et.rotation.y=b()*6,Et.userData.sway=b()*6,Et}function _n(u,M,v=1){let b=Math.random,w=[],E=1.5+b()*.5,I=(b()-.5)*.25,R=new mt("#5a4632"),N=new mt("#7a6248"),O=(Et,$t)=>new Ss(new ns(Et),10,$t,6,!1);w.push([O([new B(0,.45,0),new B(I*.4,E*.6,0),new B(I,E,I*.3)],.085),0,(Et,$t)=>R.clone().lerp(N,Math.sin($t*30)*.5+.5),0]);let Y=6+Math.floor(b()*3);for(let Et=0;Et<Y;Et++){let $t=Et/Y*Math.PI*2+b()*.5,se=.55+b()*.35,me=.5+b()*.35;w.push([O([new B(Math.cos($t)*.05,me,Math.sin($t)*.05),new B(Math.cos($t)*se*.45,me+.12,Math.sin($t)*se*.45),new B(Math.cos($t)*se*.85,me*.45,Math.sin($t)*se*.85),new B(Math.cos($t)*se,-.05,Math.sin($t)*se)],.028+b()*.012),0,()=>R.clone().lerp(N,b()*.5),0])}for(let Et=0;Et<3;Et++){let $t=b()*6.3;w.push([O([new B(I*.8,E*.8,0),new B(I+Math.cos($t)*.4,E+.15,Math.sin($t)*.4),new B(I+Math.cos($t)*.7,E+.1,Math.sin($t)*.7)],.035),R,null,.2])}let q=9+Math.floor(b()*4),$=["#2f6a34","#3c7d3c","#4b8c45","#2a5a30","#56994c"];for(let Et=0;Et<q;Et++){let $t=b()*6.3,se=Et<2?0:.35+b()*.55,me=.38+b()*.22,dt=new is(me,1),Bt=dt.attributes.position;for(let bt=0;bt<Bt.count;bt++){let ae=1+(fe(Bt.getX(bt)*9+Et,Bt.getY(bt)*9,Bt.getZ(bt)*9)-.5)*.35;Bt.setXYZ(bt,Bt.getX(bt)*ae,Bt.getY(bt)*ae*.7,Bt.getZ(bt)*ae)}dt.translate(I+Math.cos($t)*se,E+.15+b()*.35-se*.2,Math.sin($t)*se);let K=new mt($[Math.floor(b()*$.length)]);w.push([dt,0,(bt,ae)=>K.clone().multiplyScalar(.75+Math.min(.45,Math.max(0,(ae-E)*.5))),.5])}let _t=[],vt=[],Dt=[],k=[],tt=new mt;for(let[Et,$t,se,me]of w){let dt=Et.index?Et.toNonIndexed():Et;dt.computeVertexNormals();let Bt=dt.attributes.position,K=dt.attributes.normal;for(let bt=0;bt<Bt.count;bt++)_t.push(Bt.getX(bt),Bt.getY(bt),Bt.getZ(bt)),vt.push(K.getX(bt),K.getY(bt),K.getZ(bt)),se?tt.copy(se(Bt.getX(bt),Bt.getY(bt),Bt.getZ(bt))):tt.set($t),Dt.push(tt.r,tt.g,tt.b),k.push(me*Math.max(0,Bt.getY(bt)-E*.8))}let ct=new We;ct.setAttribute("position",new ne(_t,3)),ct.setAttribute("normal",new ne(vt,3)),ct.setAttribute("color",new ne(Dt,3)),ct.setAttribute("aSway",new ne(k,1));let ut=J(ct,Vn);return ut.position.set(u,0,M),ut.scale.setScalar(v),ut.rotation.y=b()*6,ut.userData.sway=b()*6,ut}function Xn(u,M,v=1){let b=Math.random,w=[];for(let q=0;q<7;q++){let $=gn(1.2+b()*.5,.25+b()*.15,b()-.5,b);$.applyMatrix4(new pe().compose(new B(0,.05,0),new Tn().setFromEuler(new vn(0,q/7*6.28+b()*.4,.9+b()*.3,"YXZ")),new B(1,1,1))),w.push($)}let E=[],I=[],R=[],N=[];for(let q of w){let $=q.attributes.position,_t=q.attributes.normal,vt=q.attributes.color;for(let Dt=0;Dt<$.count;Dt++)E.push($.getX(Dt),$.getY(Dt),$.getZ(Dt)),I.push(_t.getX(Dt),_t.getY(Dt),_t.getZ(Dt)),R.push(vt.getX(Dt),vt.getY(Dt),vt.getZ(Dt)),N.push(Math.max(0,$.getY(Dt))*.6)}let O=new We;O.setAttribute("position",new ne(E,3)),O.setAttribute("normal",new ne(I,3)),O.setAttribute("color",new ne(R,3)),O.setAttribute("aSway",new ne(N,1));let Y=J(O,Vn);return Y.position.set(u,0,M),Y.scale.setScalar(v),Y.userData.sway=b()*6,Y}let Ze=new je;y.add(Ze);let cn=d===1?_n:He;for(let[u,M]of l)Ze.add(cn(u,M,.85+Math.random()*.4));for(let[u,M]of[[-2,7],[-2.5,15],[-1.8,22],[24,8],[24.5,15],[23.6,23],[-3,3.5],[25,3.5],[6,25.5],[16,25.8],[11,27]])Ze.add(cn(u,M,1+Math.random()*.35));if(d===1)for(let[u,M]of[[-4,4.6],[-1.5,4.8],[22.5,4.7],[25.5,4.9],[27,6],[-5.5,6.2]])Ze.add(Xn(u,M,.9+Math.random()*.3));{let u=new Map;for(let M of Ze.children){M.updateMatrix();let v=M.geometry.applyMatrix4(M.matrix),b=v.attributes.position.count,w=new Float32Array(b*3);for(let I=0;I<b;I++)w[I*3]=M.position.x,w[I*3+1]=M.position.z,w[I*3+2]=M.userData.sway;v.setAttribute("aRoot",new pn(w,3));let E=Math.floor(M.position.x/8)+","+Math.floor(M.position.z/9);u.has(E)?u.get(E).push(v):u.set(E,[v])}Ze.clear();for(let M of u.values()){let v=new We;for(let b in M[0].attributes){let w=M[0].attributes[b].itemSize,E=new Float32Array(M.reduce((R,N)=>R+N.attributes[b].array.length,0)),I=0;for(let R of M)E.set(R.attributes[b].array,I),I+=R.attributes[b].array.length;v.setAttribute(b,new pn(E,w))}Ze.add(J(Xi(v),Vn))}}let Ln=new je,Ka=new ua(.3,0);for(let[u,M,v]of[[.2,4.2,1.2],[21.8,4.3,1.4],[-1,4.1,1.8],[23,4,1.1],[7,1,.8],[16,.5,1]]){let b=J(Ka,st(10133667,{flatShading:!0}),u,.05,M);b.scale.set(v,v*.7,v),b.rotation.y=u,Ln.add(b)}let ly=new is(.35,1),Sn=(()=>{let u=1234567;return()=>(u=u*16807%2147483647,u/2147483647)})();{let u=[],M=Sn;for(let[b,w]of[[.5,16],[22,17],[-.6,12],[22.4,12.6],[3.5,25],[19,26],[12.5,25.2],[-1.4,18.5],[23.3,20.5]]){let E=5+Math.floor(M()*3),I=M()<.7;for(let R=0;R<E;R++){let N=M()*6.3,O=R?.18+M()*.2:0,Y=(R?.24:.32)+M()*.1,q=new Ei(Y,12,9),$=q.attributes.position;for(let vt=0;vt<$.count;vt++){let Dt=1+(fe($.getX(vt)*7,$.getY(vt)*7,$.getZ(vt)*7)-.5)*.25;$.setXYZ(vt,$.getX(vt)*Dt,$.getY(vt)*Dt*.85,$.getZ(vt)*Dt)}q.computeVertexNormals(),q.translate(b+Math.cos(N)*O,Y*.8+(R?0:.08),w+Math.sin(N)*O);let _t=Lr(["#2f8a40","#3e9a49","#4aa955","#367f3c"]);u.push([q,0,(vt,Dt)=>Jt(_t,"#8fd06a",(Dt-.1)*.9)])}if(I)for(let R=0;R<9;R++){let N=M()*6.3,O=.38+M()*.12;u.push([zt(.05,1,.6,1,b+Math.cos(N)*O,.3+M()*.3,w+Math.sin(N)*O,6,4),Lr(["#e8352a","#ff6b8a","#ffd23f"])])}}let v=J(Ut(u),new Ke({vertexColors:!0,roughness:.85}));Ln.add(v)}{let u=[],M=new ii;for(let E=0;E<10;E++){let I=E%2?.045:.11,R=E/10*Math.PI*2;E?M.lineTo(Math.cos(R)*I,Math.sin(R)*I):M.moveTo(Math.cos(R)*I,Math.sin(R)*I)}let v=new Gi(M,{depth:.025,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:1});v.rotateX(-Math.PI/2);let b=[];for(let E=0;E<46;E++){let I=Sn(),R=I<.25?-5+Sn()*5.6:I<.5?21.4+Sn()*5.6:1+Sn()*20,N=I<.5?4.35+Sn()*.7:4.27+Sn()*.18;Object.values(n).some(O=>Math.abs(O.x-R)<.75)||b.push([R,N])}b.forEach(([E,I],R)=>{let N=Sn()*6,O=1.15+Sn()*.6;if(R%3===0)u.push([Rt(v.clone(),Y=>Y.compose(new B(E,0,I),new Tn().setFromEuler(new vn(0,N,0)),new B(O,O,O))),Lr(["#f07a4a","#e85d75","#f2a541"])]);else{let Y=zt(.07,1,.45,1.15,0,0,0,10,6),q=Lr(["#fff4e6","#f7d9c4","#f2c6c6","#e8dcc8"]);u.push([Rt(Y,$=>$.compose(new B(E,0,I),new Tn().setFromEuler(new vn(0,N,0)),new B(O,O,O))),0,($,_t,vt)=>Math.abs(Math.sin(Math.atan2(vt-I,$-E)*7))>.85?"#c9a48a":q])}});let w=J(Ut(u),new Ke({vertexColors:!0,roughness:.55}),0,0,0,!1,!0);Ln.add(w)}function Lr(u){return u[Math.floor(Sn()*u.length)]}{let u=[],M=Object.values(r).filter(w=>w.qx),v=(w,E)=>{for(let I in e){let R=e[I];if(w>R.x-.4&&w<R.x+R.w+.4&&E>R.y-.4&&E<R.y+R.h+.4)return!1}return o.some(I=>Math.hypot(I.x-w,I.y-E)<1.3)||M.some(I=>Math.abs(I.qx-w)<.9&&E>I.qy-1)||l.some(([I,R])=>Math.hypot(I-w,R-E)<.5)?!1:E>5.2},b=0;for(let w=0;w<900&&b<170;w++){let E=-6+Sn()*34,I=5+Sn()*27;if(!v(E,I))continue;b++;let R=.8+Sn()*.6;for(let N=0;N<4;N++){let O=N/4*Math.PI*2+Sn(),Y=(.16+Sn()*.12)*R,q=new Ai(.035*R,Y,3);u.push([Rt(q,$=>$.compose(new B(E+Math.cos(O)*.05,Y/2-.02,I+Math.sin(O)*.05),new Tn().setFromEuler(new vn(Math.sin(O)*.35,0,-Math.cos(O)*.35)),new B(1,1,1))),0,($,_t)=>_t>.12*R?"#a8db6e":"#5c9e3c"])}if(Sn()<.3){let N=Lr(["#ffffff","#ffe36b","#ff9ec2","#c9a7ff"]);u.push([zt(.045,1,.7,1,E,.24*R,I,6,4),N]),u.push([zt(.02,1,1,1,E,.255*R,I,5,3),"#f2a541"])}}Ln.add(J(Ut(u),new Ke({vertexColors:!0,roughness:.9}),0,0,0,!1,!0))}let gp=Xt(256,128,(u,M,v)=>{u.clearRect(0,0,M,v),u.strokeStyle="#3d5a5c",u.lineWidth=2.2;for(let b=-v;b<M+v;b+=14)u.beginPath(),u.moveTo(b,0),u.lineTo(b+v,v),u.stroke(),u.beginPath(),u.moveTo(b+v,0),u.lineTo(b,v),u.stroke();u.fillStyle="#e8c14a";for(let b=10;b<M;b+=36)u.beginPath(),u.arc(b,v-8,6,0,7),u.fill()}),_p=new Ke({map:gp,transparent:!0,alphaTest:.3,side:Gn,roughness:1});for(let[u,M,v]of[[-1.3,5.7,.35],[23.3,5.6,-.4]]){let b=new je;b.position.set(u,0,M),b.rotation.y=v;for(let R of[-1,1])b.add(J(new Me(.05,.06,1.7,6),st(7031338),R,.85,0));b.add(J(new Me(.04,.04,2.3,6),st(7031338),0,1.65,0)).children,b.children[2].rotation.z=Math.PI/2;let w=new mn(2,1.3,8,4),E=w.attributes.position;for(let R=0;R<E.count;R++){let N=E.getX(R),O=E.getY(R);E.setZ(R,Math.sin(N*3)*.05+(.65-O)*.1)}w.computeVertexNormals();let I=J(w,_p,0,1,.03);I.castShadow=!0,b.add(I),Ln.add(b)}y.add(Cs(Ln,wt));function vc(u,M){return Cs(u,wt).children.map(v=>{let b=new Rn(v.geometry,v.material,M);return b.receiveShadow=v.receiveShadow,b.frustumCulled=!1,b.instanceMatrix.setUsage(wr),y.add(b),b})}function Qa(u,M,v){for(let b of u)b.setMatrixAt(M,v),b.instanceMatrix.needsUpdate=!0}let ja=[];{let u=Xt(128,64,(b,w,E)=>{b.fillStyle="#a07a4c",b.fillRect(0,0,w,E),b.strokeStyle="#c49a64",b.lineWidth=3;for(let I=0;I<w;I+=8)b.beginPath(),b.moveTo(I,0),b.lineTo(I+8,E),b.stroke();for(let I=0;I<E;I+=8)b.strokeStyle="#7a5532",b.beginPath(),b.moveTo(0,I),b.lineTo(w,I),b.stroke()},[4,2]),M=new Ei(.62,18,8,0,Math.PI*2,Math.PI/2,Math.PI/2);M.scale(1,.55,1);let v=new Ke({map:u,roughness:.9,side:Gn});for(let[b,w,E]of[[10.8,1.4,1],[16.1,.9,.9],[-.7,2,1.05],[23.6,1.7,.95],[6.4,-1.6,.85]]){let I=new je;I.position.set(b,0,w),I.scale.setScalar(E),I.add(J(M,v,0,.12,0));let R=J(new pi(.62,.04,6,24),st(7031338),0,.12,0);R.rotation.x=Math.PI/2,I.add(R);let N=J(new Me(.02,.02,1.3,5),st(9071172),.25,.25,.1);N.rotation.z=1.2,N.rotation.y=.4,I.add(N),I.add(J(new Me(.12,.15,.14,10),st(3108790),-.2,.08,-.15)),I.add(J(zt(.2,1.4,.45,1,.15,.06,.18,10,6),st(4024940,{roughness:1}))),I.userData={y0:-.02,ph:Sn()*6,ry:Sn()*6},ja.push(I)}}let xp=vc(ja[0],ja.length),Ii=[];{let u=new Re(.42,.015,.13);u.translate(.21,0,0);let M=st(16777215,{roughness:.7}),v=st(3818576);for(let b=0;b<3;b++){let w=new je;w.add(J(zt(.07,1,.8,2.2,0,0,0,8,6),M,0,0,0,!1,!1)),w.add(J(new Ai(.02,.08,4),st(15902017),0,0,.18,!1,!1)).children,w.children[1].rotation.x=Math.PI/2;let E=new je,I=new je;E.add(J(u,M,0,0,0,!1,!1)),E.add(J(new Re(.1,.016,.12),v,.42,0,0,!1,!1)),I.add(E.children[0].clone(),E.children[1].clone()),I.scale.x=-1,w.add(E,I),w.userData={L:E,R:I,a:b*2.1,w:(b%2?-1:1)*(.25+b*.05),r:6+b*2.5,cx:11+(b-1)*4,cz:-4-b,h:4+b*.6,ph:b},Ii.push(w)}}let Mu=vc(Ii[0].userData.L,Ii.length*2);Ii[0].remove(Ii[0].userData.L,Ii[0].userData.R);let vp=vc(Ii[0],Ii.length),Su=new pe,yp=new pe().makeRotationY(Math.PI);function Mp(){let u=[];for(let M in e){let v=e[M];if(!h(v.req))continue;let b=[[v.x,v.y+v.h,v.x+v.w,v.y+v.h],[v.x,v.y+.3,v.x,v.y+v.h],[v.x+v.w,v.y+.3,v.x+v.w,v.y+v.h]];for(let[w,E,I,R]of b){let N=Math.round(Math.hypot(I-w,R-E)/.5),O=[];for(let Y=0;Y<=N;Y++){let q=w+(I-w)*Y/N,$=E+(R-E)*Y/N,_t=w===I?q===v.x?-.2:.2:0,vt=E===R?.2:0,Dt=Ie.walkable(q+_t,$+vt);E===R&&Object.values(r).some(k=>k.qx&&h(k.req)&&Math.abs(q-k.qx)<.6)&&(Dt=!0),Dt?(O.length>1&&u.push(O),O=[]):O.push([q,$])}O.length>1&&u.push(O)}}return u}function Dr(u,M,v,b){let w=new nn(Ir,$a);return w.scale.set(u/.85,1,M/.85),w.position.set(v,.006,b),w.renderOrder=1,w}let bu=(()=>{let u=[],M=zt(.15,1,1.25,1,0,-.24,0,14,10);return u.push([M,0,(v,b,w)=>Math.abs(Math.sin(Math.atan2(w,v)*4))>.93?"#a01818":"#e8352a"]),u.push([Rt(new Me(.09,.11,.05,12),v=>v.makeTranslation(0,-.06,0)),"#f2c14e"]),u.push([Rt(new Me(.11,.09,.05,12),v=>v.makeTranslation(0,-.42,0)),"#f2c14e"]),u.push([Rt(new Me(.008,.008,.06,4),v=>v.makeTranslation(0,-.01,0)),"#3a2a1a"]),u.push([Rt(new Ai(.035,.14,6),v=>v.makeTranslation(0,-.51,0).multiply(new pe().makeRotationX(Math.PI))),"#e8352a"]),Ut(u)})(),wu=new Ke({vertexColors:!0,roughness:.6,emissive:16730650,emissiveIntensity:.35});function to(u,M,v){let b=new nn(bu,wu);return b.position.set(u,M,v),b.castShadow=!0,b.userData.lantern=Math.random()*6,b.userData.keep=b.userData.dyn=!0,b}j("lantern",new Rn(Xi(bu),wu,48)).castShadow=!0;let yc=[],Mc=[],Sp=new Ke({map:en,roughness:.85});function Tu(u,M,v,b,w,E,I){let R=new Re(u,M,v),N=R.attributes.uv;for(let O=0;O<N.count;O++)N.setY(O,N.getY(O)*b);return J(R,Sp,w,E,I)}function bp(){y.remove(Ye),Ye.traverse(w=>{w.geometry&&!w.userData.keep&&w.geometry.dispose(),w.isInstancedMesh&&w.dispose()});for(let w of zn.splice(0))w.dispose();Ye=new je,yc.length=Mc.length=0;let u=(...w)=>Ye.add(...w);for(let w in e){let E=e[w];if(h(E.req)){let I=J(new Re(E.w,.12,E.h+(w==="south"?0:.15)),E.mud?bc:qa,E.x+E.w/2,.06,E.y+E.h/2-(w==="south"?0:.075),!1,!0);u(I),E.mud&&_.HOLES&&_.HOLES.forEach(([R,N],O)=>{if(O>=(h("trap1")?12:8))return;let Y=J(Au,Ap,R,.123,N,!1,!1);Y.rotation.y=O,u(Y);let q=J(wc,Ep,R,.12,N,!1,!0);q.rotation.y=O*1.3,u(q)})}else{let I=Fe("",1,1),R=Xt(512,Math.round(512*E.h/E.w),(O,Y,q)=>{O.clearRect(0,0,Y,q),O.setLineDash([26,18]),O.lineWidth=10,O.strokeStyle="#ffffffb0",pt(O,12,12,Y-24,q-24,40),O.stroke(),O.setLineDash([]),O.fillStyle="#ffffffd8";let $=Math.min(Y,q)*.13;O.font=`800 ${Math.round($)}px ${oe}`,O.textAlign="center",O.textBaseline="middle",O.fillText(E.name,Y/2,q/2-$*.55),O.font=`700 ${Math.round($*.6)}px ${oe}`,O.fillText("Chưa mở",Y/2,q/2+$*.55)});zn.push(R);let N=new nn(new mn(E.w,E.h),new En({map:R,transparent:!0,depthWrite:!1}));N.rotation.x=-Math.PI/2,N.position.set(E.x+E.w/2,.01,E.y+E.h/2),u(N)}}for(let w of g){let E=r[w];if(!h(E.req))continue;let I=t.h+6-E.qy,R=J(new mn(.95,I),st(14926986,{roughness:1}),E.qx,.005,E.qy+I/2-.4,!1,!0);R.rotation.x=-Math.PI/2,u(R);for(let N in e){let O=e[N];if(!h(O.req)||E.qx<O.x||E.qx>O.x+O.w||E.qy<O.y||E.qy>O.y+O.h)continue;let Y=O.y+O.h-E.qy+.4,q=J(new mn(.95,Y),R.material,E.qx,.125,E.qy-.4+Y/2,!1,!0);q.rotation.x=-Math.PI/2,u(q)}}if(r.tr&&h(r.tr.req)){let w=Xt(512,64,(I,R,N)=>{I.fillStyle="#7d878c",I.fillRect(0,0,R,N),I.fillStyle="#6f797e";for(let O=0;O<300;O++)I.fillRect(Math.random()*R,Math.random()*N,2,2);I.fillStyle="#fff";for(let O=0;O<R;O+=64)I.fillRect(O,N/2-3,36,6)},[8,1]);zn.push(w);let E=J(new mn(90,1.4),new Ke({map:w,roughness:.9}),t.w/2,.13,r.tr.y+.05,!1,!0);E.rotation.x=-Math.PI/2,u(E)}let M=Mp(),v=[];for(let w of M)for(let E of w)v.push(E);if(v.length){let w=new Me(.06,.07,.5,7);w.translate(0,.25,0);let E=new Rn(w,st(12157514),v.length);E.castShadow=!0,E.receiveShadow=!0,v.forEach(([O,Y],q)=>{Pt.makeTranslation(O,.1,Y),E.setMatrixAt(q,Pt)}),u(E);let I=[];for(let O of M)for(let Y=0;Y<O.length-1;Y++)I.push([O[Y],O[Y+1]]);let R=new Re(1,.05,.05),N=new Rn(R,st(13671006),I.length*2);N.castShadow=!0,I.forEach(([O,Y],q)=>{for(let $ of[.28,.46]){let _t=Y[0]-O[0],vt=Y[1]-O[1],Dt=Math.hypot(_t,vt);G.setFromAxisAngle(new B(0,1,0),-Math.atan2(vt,_t)),Pt.compose(new B((O[0]+Y[0])/2,$,(O[1]+Y[1])/2),G,new B(Dt,1,1)),N.setMatrixAt(q*2+($>.3?1:0),Pt)}}),u(N)}for(let w in n){let E=n[w];if(h(E.req)){u(Tu(1.2,.1,2.5,1.2,E.x,.17,3.55));for(let I of[-.55,.55])for(let R of[2.4,3.5,4.6])u(J(new Me(.07,.07,.8,7),Kt,E.x+I,-.15,R));for(let I of[-.55,.55])u(J(new Me(.075,.075,.5,7),Kt,E.x+I,.35,2.35));if(E.item==="ngu"){let I=new je,R=new ii;R.moveTo(-1.3,0),R.lineTo(1,0),R.quadraticCurveTo(1.6,.35,1.35,.75),R.lineTo(-1.3,.75),R.closePath();let N=new Gi(R,{depth:.9,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});N.translate(0,0,-.45),I.add(J(N,st(14045007,{roughness:.5}),0,-.25,0)),I.add(J(new Re(2.4,.06,.8),st(15918792),-.1,.5,0)),I.add(J(new Re(.7,.5,.6),st(16185078),-.6,.78,0)),I.add(J(new Re(.75,.06,.65),st(3108790),-.6,1.05,0)),I.add(J(new Me(.03,.03,1.4,6),Kt,.3,1.2,0)),I=Cs(I,wt),I.position.set(E.x+1.9,0,1.9),I.rotation.y=-.15,I.userData.dyn=!0,Mc.push(I),u(I)}}}for(let w in r){let E=r[w];if(!h(E.req))continue;if(E.truck){let $=J(new Re(1.2,.12,1),an,s.tr.x,.18,s.tr.y);u($);continue}if(E.table){u(Tp(E.x,E.y));continue}let I=new je;I.position.set(E.x,.12,E.y),I.add(J(new Re(2.3,.62,.72),an,0,.31,0)),I.add(J(new Re(2.42,.07,.84),st(14198888),0,.65,0));for(let $ of[-1.12,1.12])I.add(J(new Me(.045,.05,1.95,8),Kt,$,1.3,-.4));let R=Cn(E.stripe||(w==="c1"?"#ff5a3c":"#2f9e5b"),"#fff6e6");zn.push(R);let N=new Ke({map:R,roughness:.8}),O=J(new Re(2.6,.05,.85),N,0,2.2,-.62);zn.push(N),O.rotation.x=-.32,I.add(O);let Y=J(new Re(2.6,.14,.02),N,0,2.27,-.21);I.add(Y);let q=Fe(E.name,1.9,.38,{bg:"#7d5226",color:"#fff6dc",size:.62,border:"#5a3a18"});q.position.set(0,2.62,-.62),q.rotation.x=-.35,I.add(q);for(let $ of[-1.15,1.15])I.add(to($,2.12,-.24));I.add(Dr(3.2,1.6,0,-.05)),u(I)}for(let w in a){let E=a[w];if(!h(E.req))continue;let I=new je;I.position.set(E.x,.12,E.y);let R=wp(w),N=E.type||(w==="canner"?"machine":"grill");if(N==="grill"){I.add(J(new Re(1.7,.55,.85),st(3815994,{roughness:.5,metalness:.4}),0,.28,0)),R.glow.position.set(0,.57,0),I.add(R.glow);for(let O=-3;O<=3;O++)I.add(J(new Re(.02,.02,.75),st(11184810,{metalness:.8,roughness:.3}),O*.22,.6,0));for(let O of[-.75,.75])I.add(J(new Me(.03,.03,.3,6),st(2236962),O,0,.35));I.add(Dr(2.4,1.5,0,0))}else if(N==="pot"){I.add(J(new Me(.62,.68,.42,20),st(8014382,{roughness:.9}),0,.21,0)),R.glow.position.set(0,.2,.52),R.glow.scale.set(.45,4,.2),I.add(R.glow),I.add(J(new Me(.55,.48,.5,22,1,!0),st(10134440,{metalness:.7,roughness:.35,side:Gn}),0,.67,0)),I.add(J(new Me(.5,.5,.03,22),st(14212576,{metalness:.6,roughness:.3}),0,.82,0)),I.add(J(zt(.06,1,.7,1,0,.86,0,10,6),st(2763306)));for(let O of[-1,1]){let Y=J(new pi(.08,.018,6,10,Math.PI),st(2763306),O*.57,.8,0);Y.rotation.y=Math.PI/2,I.add(Y)}I.add(Dr(2,1.8,0,0))}else{I.add(J(new Re(1.5,1.1,.9),st(w==="canner"&&d===1?7315140:5991288,{roughness:.45,metalness:.3}),0,.75,-.2)),I.add(J(new Re(1.2,.35,.05),st(10466243,{roughness:.2,metalness:.2}),0,.95,.27)),I.add(J(new Re(2.5,.12,.5),st(2763306,{roughness:.6}),0,.42,.25)),I.add(J(new Re(2.5,.42,.06),st(9080724),0,.2,.25)),R.light.position.set(.5,1.15,.27),I.add(R.light);let O=Fe(E.sign||"Đóng hộp",1.2,.3,{bg:d===1?"#8fd3ff":"#ffb703",color:d===1?"#0d3550":"#3a2a00",size:.7});O.position.set(0,1.45,.06),I.add(O),I.add(Dr(3.2,1.7,0,0))}u(I)}if(s.ord&&h(s.ord.req)){let w=s.ord,E=new je;E.position.set(w.x,.12,w.y-.55);for(let R of[-.55,.55])E.add(J(new Me(.04,.05,1.5,7),Kt,R,.75,0));let I=Fe("ĐƠN HÀNG",1.3,.75,{bg:"#2f4a3a",color:"#fff6dc",size:.32,border:"#7d5226"});I.position.set(0,1.15,.05),E.add(I),E.add(J(new Re(1.35,.8,.05),an,0,1.15,0)),u(E),u(J(new Me(.5,.5,.05,20),st(14198888),w.x,.15,w.y,!1,!0))}for(let w in _.BOATS||{}){if(!h(w))continue;let E=_.BOATS[w];u(Tu(1.3,.1,3.4,1.6,E.x,.17,3.1));for(let I of[-.6,.6])for(let R of[1.6,2.8,4])u(J(new Me(.07,.07,.8,7),Kt,E.x+I,-.15,R));if(T)for(let I of[1.6,3.4])u(J(new Me(.04,.04,1.2,6),Kt,E.x+.6,.75,I)),u(to(E.x+.6,1.45,I))}for(let w in s){let E=s[w];if(!(!h(E.req)||E.kind==="counter"||E.kind==="table"||E.kind==="order")&&(u(J(new Re(1.05,.08,.8),an,E.x,.16,E.y,!1,!0)),E.label)){let I=Fe(E.label,1.4,.26,{color:"#7a5a2a",size:.75});I.rotation.x=-Math.PI/2,I.position.set(E.x,.13,E.y+.62),u(I)}}for(let w of g){let E=s[w];if(!E||!h(E.req)||!E.label)continue;let I=Fe(E.label,1.6,.28,{color:"#7a5a2a",size:.75});I.rotation.x=-Math.PI/2,I.position.set(E.x,.13,E.y-.45),u(I)}if(s.ord&&h(s.ord.req)){let w=Fe(s.ord.label,1.6,.28,{color:"#7a5a2a",size:.75});w.rotation.x=-Math.PI/2,w.position.set(s.ord.x,.13,s.ord.y+.72),u(w)}if(T)for(let[w,E,I]of[[6.3,5.3,"base"],[15.7,5.3,"base"],[6.3,14.6,"base"],[16.3,5.3,"east"],[20.7,5.3,"east"],[20.7,13,"east"],[1.3,5.3,"west"],[6.3,15.4,"south"],[15.7,15.4,"south"]])e[I]&&h(e[I].req)&&(u(J(new Me(.045,.05,1.6,6),Kt,w,.9,E)),u(to(w,1.75,E)));let b=new Re(.5,.5,.5);for(let[w,E,I]of[[6.6,5.2,"base"],[15.4,14.4,"base"],[20.5,14.3,"east"],[1.6,14.3,"west"],[15.3,15.6,"south"]])e[I]&&!e[I].mud&&h(e[I].req)&&u(J(b,an,w,.37,E));for(let[w,E,I]of[[6.5,14.4,"base"],[20.6,4.9,"east"]])e[I]&&!e[I].mud&&h(e[I].req)&&u(J(new Me(.22,.22,.55,12),st(3960474,{roughness:.5}),w,.4,E));Ye=Cs(Ye,wt);for(let w of Ye.children.filter(E=>E.userData.lantern!=null))Ye.remove(w),yc.push({x:w.position.x,y:w.position.y,z:w.position.z,ph:w.userData.lantern});y.add(Ye),Ru()}let eo={};function wp(u){if(eo[u])return eo[u];let M=new nn(new Re(1.5,.04,.7),new Ke({color:3806472,emissive:16734736,emissiveIntensity:.3,roughness:.9}));M.userData.keep=M.userData.dyn=!0;let v=new nn(new Ei(.06,10,8),new Ke({color:4460817,emissive:16722474,emissiveIntensity:.5}));v.userData.keep=v.userData.dyn=!0;let b=[];for(let w=0;w<10;w++)b.push(w/10);return eo[u]={glow:M,light:v,smoke:b}}function Tp(u,M){let v=new je;v.position.set(u,.12,M),v.add(J(new Me(.62,.6,.06,22),an,0,.62,0)),v.add(J(new pi(.61,.025,6,26),Kt,0,.62,0)).children,v.children[1].rotation.x=Math.PI/2,v.add(J(new Me(.06,.09,.6,8),Kt,0,.3,0)),v.add(J(new Me(.3,.32,.04,14),Kt,0,.02,0));for(let[b,w]of[[0,.8],[.72,.35],[-.72,.35]])v.add(J(new Me(.17,.15,.05,12),st(12597547),b,.34,w)),v.add(J(new Me(.03,.04,.32,6),Kt,b,.16,w));return T&&v.add(J(new Me(.05,.06,.09,10),st(16773320,{emissive:16756800,emissiveIntensity:1.6}),.25,.7,-.2)),v.add(Dr(1.9,1.9,0,.1)),v}let Sc=Xt(256,256,(u,M,v)=>{u.fillStyle="#6b5638",u.fillRect(0,0,M,v);for(let b=0;b<2500;b++)u.fillStyle=Math.random()<.5?"#5a4630":"#7e6846",u.globalAlpha=.5,u.beginPath(),u.arc(Math.random()*M,Math.random()*v,1+Math.random()*4,0,7),u.fill();u.globalAlpha=1;for(let b=0;b<14;b++){u.strokeStyle="#4a3a26",u.lineWidth=1.5,u.beginPath();let w=Math.random()*M,E=Math.random()*v;u.moveTo(w,E);for(let I=0;I<6;I++)w+=(Math.random()-.5)*30,E+=(Math.random()-.5)*30,u.lineTo(w,E);u.stroke()}},[1,1]);Sc.wrapS=Sc.wrapT=ui;let bc=us(Sc,null,.4,!1);bc.roughness=.45,bc.color.set(13154464);let Au=new ha(.16,14);Au.rotateX(-Math.PI/2);let Ap=new En({color:1840140}),wc=new pi(.19,.045,5,14);wc.rotateX(Math.PI/2),wc.scale(1,.6,1);let Ep=st(5916208,{roughness:1}),Ls=(()=>{let u=Object.values(e).find(v=>v.mud);if(!u)return null;let M=new nn(new mn(u.w,u.h),new Ke({color:5208686,transparent:!0,opacity:0,roughness:.15,metalness:.1,depthWrite:!1}));return M.rotation.x=-Math.PI/2,M.position.set(u.x+u.w/2,.13,u.y+u.h/2),M.renderOrder=3,y.add(M),M.userData.z=u,M})(),Ds=1,Eu=[];if(T)for(let[u,M,v,b]of[[13.4,9.6,16747066,9],[11,13,16760944,7],[18.6,10,16756832,9],[11,19.5,16760944,7],[18.6,16.5,16751184,7]].slice(0,S?4:5)){let w=new Pa(v,b,7.5,1.6);w.position.set(u,2.2,M),y.add(w),Eu.push(w)}let Ns={},Rp=new mn(1.36,1.36);function Cp(u,M,v,b,w,E,I){u.clearRect(0,0,M,v);let R=Ie.padLocked(b);R&&(I=!1),I&&!R&&(u.save(),u.shadowColor="rgba(255,227,107,0.9)",u.shadowBlur=18,pt(u,14,14,M-28,v-28,30),u.strokeStyle="rgba(255,227,107,0.7)",u.lineWidth=6,u.stroke(),u.restore());{let q=u.createLinearGradient(0,10,0,v-10);q.addColorStop(0,R?"rgba(60,60,70,0.45)":"rgba(34,78,98,0.62)"),q.addColorStop(1,R?"rgba(30,30,38,0.4)":"rgba(14,36,48,0.62)"),pt(u,10,10,M-20,v-20,34),u.fillStyle=q,u.fill()}if(w>0){u.save(),pt(u,10,10,M-20,v-20,34),u.clip();let q=(v-20)*w/E,$=u.createLinearGradient(0,v-10-q,0,v-10);$.addColorStop(0,"rgba(110,222,170,0.95)"),$.addColorStop(1,"rgba(40,150,105,0.95)"),u.fillStyle=$,u.fillRect(0,v-10-q,M,q),u.fillStyle="rgba(255,255,255,0.35)",u.fillRect(0,v-10-q,M,4),u.restore()}u.setLineDash([22,12]),u.lineWidth=8,u.strokeStyle=R?"rgba(255,255,255,0.35)":I?"#ffffff":"rgba(255,255,255,0.6)",pt(u,14,14,M-28,v-28,30),u.stroke(),u.setLineDash([]),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#fff";let[N,O]=Ie.labelOf(b).split("|");if(u.font=`800 ${M*.15}px ${oe}`,u.shadowColor="rgba(0,0,0,0.35)",u.shadowOffsetY=3,u.fillText(N,M/2,v*.27),u.fillText(O||"",M/2,v*.45),u.shadowColor="transparent",u.shadowOffsetY=0,Ie.padLocked(b)){u.font=`800 ${M*.12}px ${oe}`,u.fillStyle="#ffe9a8",u.fillText(`Mở thêm ${Ie.needMore(b)} ô`,M/2,v*.66),u.fillText("để nâng tiếp",M/2,v*.8);return}u.font=`800 ${M*.2}px ${oe}`,u.fillStyle=I?"#ffe36b":"#ffffff",u.lineWidth=8,u.strokeStyle="rgba(0,0,0,0.25)";let Y=m(E-w);u.strokeText(Y,M/2,v*.72),u.fillText(Y,M/2,v*.72)}function Ru(){for(let u in Ns){let M=Ns[u];Ie.padVisible(o.find(v=>v.id===u))||(y.remove(M.m),M.tex.dispose(),M.m.material.dispose(),delete Ns[u])}for(let u of o)if(Ie.padVisible(u)&&!Ns[u.id]){let M=Xt(256,256,()=>{}),v=new nn(Rp,new En({map:M,transparent:!0,depthWrite:!1,toneMapped:!1}));v.rotation.x=-Math.PI/2,v.position.set(u.x,.135,u.y),v.renderOrder=2,y.add(v),Ns[u.id]={m:v,tex:M,key:"",born:performance.now()}}}function Pp(u){let M=Ie.S;for(let v of o){let b=Ns[v.id];if(!b)continue;let w=f(v),E=M.paid[v.id]||0,I=M.money+E>=w,R=Ie.labelOf(v)+Ie.needMore(v)+m(w-E)+"|"+Math.round(E/w*60)+"|"+I+"|"+Zu;R!==b.key&&(b.key=R,Cp(b.tex.userData.g,256,256,v,E,w,I),b.tex.needsUpdate=!0);let N=(performance.now()-b.born)/1e3,O=N<.6?1-Math.cos(N/.6*Math.PI*2.5)*Math.exp(-N*6)*(1-N/.6):1,Y=(I?1+Math.sin(u*5)*.04:1)*Math.max(.05,Math.min(1.3,N<.15?N/.15*1.2:O));b.m.scale.set(Y,Y,1)}}let no,Cu,qi=at(16734780,2965084,{hat:16773569,outline:!0,hero:!0,strap:4891608}),Us={},Tc={},io=new Map,Ac=[15228277,15902017,6000111,9333718,4175499,14711359,14045083,4891576],Pu=[],so={},vi=u=>u[Math.floor(Math.random()*u.length)],Ec=(()=>{let u=new je;u.add(J(new Re(.95,.85,1),st(3108790,{roughness:.4}),-1.05,.65,0)),u.add(J(new Re(.3,.35,.86),st(12576498,{roughness:.1,metalness:.3}),-1.45,.82,0));let M=Xt(256,128,(b,w,E)=>{b.fillStyle="#f7f7f7",b.fillRect(0,0,w,E),b.fillStyle="#d23c3c",b.fillRect(0,E*.62,w,E*.16),b.font=`800 ${E*.36}px ${oe}`,b.textAlign="center",b.textBaseline="middle",b.fillText(_.truckLabel||"CÁ HỘP",w/2,E*.35)}),v=J(new Re(2.1,1.15,1.05),[st(15658734),st(15658734),st(16053492),st(15658734),new Ke({map:M,roughness:.6}),new Ke({map:M,roughness:.6})],.45,.8,0);u.add(v);for(let b of[-1.1,-.1,1])for(let w of[-.5,.5]){let E=J(new Me(.2,.2,.14,14),st(2236962),b,.2,w);E.rotation.x=Math.PI/2,u.add(E)}return no=M,u=Cs(u,wt),u.visible=!1,y.add(u),u})(),Nr=(()=>{let u=new ii;u.moveTo(0,0),u.lineTo(-.42,.45),u.lineTo(-.17,.45),u.lineTo(-.17,.95),u.lineTo(.17,.95),u.lineTo(.17,.45),u.lineTo(.42,.45),u.closePath();let M=new Gi(u,{depth:.14,bevelEnabled:!0,bevelSize:.04,bevelThickness:.04,bevelSegments:2});M.translate(0,0,-.07);let v=J(M,st(16765503,{emissive:9067008,emissiveIntensity:.45,roughness:.35})),b=new je;return b.add(v),y.add(b),b})(),ro=(()=>{let u=new ii;u.moveTo(0,.5),u.lineTo(-.3,0),u.lineTo(.3,0),u.closePath();let M=new nn(new wa(u),new En({color:16765503,transparent:!0,opacity:.9,depthWrite:!1}));return M.rotation.x=-Math.PI/2,y.add(M),M})(),Yi={},Ip=new ba(.42,.52,32),Lp=Xt(64,64,u=>{let M=u.createRadialGradient(32,32,2,32,32,30);M.addColorStop(0,"rgba(255,255,255,0.9)"),M.addColorStop(1,"rgba(255,255,255,0)"),u.fillStyle=M,u.fillRect(0,0,64,64)}),ao=document.createElement("div");ao.id="ov3d",document.body.appendChild(ao);let Rc="<i></i>",Fs={};{let u=new En({map:Lp,transparent:!0,depthWrite:!1});u.onBeforeCompile=M=>{M.fragmentShader=M.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb *= vColor.r; diffuseColor.a *= vColor.g;")},j("smoke",new Rn(new mn(1,1),u,64)).setColorAt(0,new mt),Cu=(M,v,b,w,E,I)=>{let R=It.smoke||0;R>=64||!V(M,v,b,1)||(It.smoke=R+1,Pt.compose(At.set(M,v,b),U.quaternion,ft.set(w,w,1)),A.smoke.setMatrixAt(R,Pt),A.smoke.setColorAt(R,Ft.setRGB(E,I,0)))}}function Hn(u,M,v,b,w,E){if(At.set(v,b,w).project(U),At.z>1||At.x<-1.2||At.x>1.2||At.y<-1.2||At.y>1.2)return;let I=u.split(" ",1)[0],R=Fs[I]||(Fs[I]={n:0,list:[]}),N=R.list[R.n++];if(N||(N={el:document.createElement("div"),cls:null,html:null,at:null,p:-1,pie:null,shown:!0},ao.appendChild(N.el),R.list.push(N)),N.cls!==u&&(N.el.className=N.cls=u),N.html!==M&&(N.el.innerHTML=N.html=M,N.p=-1,N.pie=N.el.querySelector("i")),E!=null){let Y=Math.round(E*50)*2;Y!==N.p&&(N.pie.style.setProperty("--p",Y+"%"),N.p=Y)}N.shown||(N.shown=!0,N.el.style.display="");let O=`translate(${((At.x+1)/2*H).toFixed(1)}px,${((1-At.y)/2*z).toFixed(1)}px)`;O!==N.at&&(N.el.style.transform=N.at=O)}let ti=new B(Ie.player.x,0,Ie.player.y),Iu=[3490650,7031338,2771514,4864602],Lu=[2825494,1709072,4861468],Du=[3877408,9067066,2763306],Dp=[15983014,15785134,16247236,15258522],Np=[14240330,3832789,3120731,14715434,10177241],Nu=Array.from({length:14},(u,M)=>[Ac[M%Ac.length],vi(Iu),{hat:vi(Dp),strap:vi(Np),hair:vi(Lu),shoe:vi(Du)}]),Uu=Array.from({length:8},(u,M)=>[Ac[M],vi(Iu),{hair:vi(Lu),shoe:vi(Du)}]),Fu=[16185078,2237742,{apron:2829099,hair:1709072}],Ou=[4175499,3490650,{apron:16777215}],Bu=[16763210,3490650,{apron:16774108,hat:16247236,strap:14698298}],zu=[7309898,3815978,{hat:15258522,strap:3832789,shoe:2763306}],ku=u=>[{A:4612478,B:8018492,C:5926476,D:9062974,E:4151914}[u]||4612478,2829104,{hat:15653791,fisher:!0,hair:4867136}],Gu=1/60;function Cc(u){if(window.__cam){let $=window.__cam;U.aspect=H/z,U.position.set($[0],$[1],$[2]),U.lookAt($[3],$[4],$[5]),U.updateProjectionMatrix();return}let M=H/z;U.aspect=M;let v=lc.degToRad(U.fov),b=2*Math.atan(Math.tan(v/2)*M),w=M<1?8.2:Math.min(18,10*M),E=M<1?9.5:10.5,I=Math.max(w/2/Math.tan(b/2),E/2/Math.tan(v/2))*1.05*(window.__zoom||1),R=Math.tan(b/2)*I,N=Ie.player.x,O=Ie.player.y-.4;N=R*2>=t.w?t.w/2:Math.max(R-.5,Math.min(t.w-R+.5,N)),O=Math.max(4.2,Math.min(t.h-4,O));let Y=u?1:1-Math.pow(.9,Gu*60);ti.x+=(N-ti.x)*Y,ti.z+=(O-ti.z)*Y;let q=lc.degToRad(50);U.position.set(ti.x,Math.sin(q)*I,ti.z+Math.cos(q)*I),U.lookAt(ti.x,0,ti.z),zs>0&&(U.position.x+=(Math.random()-.5)*zs*.5,U.position.y+=(Math.random()-.5)*zs*.3),U.updateProjectionMatrix(),x.position.set(ti.x-9,20,ti.z+8),x.target.position.set(ti.x,0,ti.z),fs.uCam.value.copy(U.position)}let Vu=()=>{H=innerWidth,z=innerHeight,C.setSize(H,z),Cc(!0)};addEventListener("resize",Vu);let Up=Xt(64,128,(u,M,v)=>{u.clearRect(0,0,M,v),u.fillStyle="rgba(60,40,20,1)",u.filter="blur(3px)",u.beginPath(),u.ellipse(32,42,17,30,0,0,7),u.fill(),u.beginPath(),u.ellipse(32,100,13,18,0,0,7),u.fill()}),Hu=new mn(.1,.19);Hu.rotateX(-Math.PI/2),A.step=new Rn(Hu,new En({map:Up,transparent:!0,opacity:.22,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1}),160),A.step.frustumCulled=!1,A.step.renderOrder=1,y.add(A.step);let Os=[],Wu=new Map,Fp=(u,M)=>{for(let v in e){let b=e[v];if(h(b.req)&&u>b.x&&u<b.x+b.w&&M>b.y-.1&&M<b.y+b.h)return .122}return M>t.shore-.2&&M<t.shore+.6?0:null};function Pc(u,M,v,b){let w=Wu.get(u);w||(w={x:M,z:v,d:0,side:1},Wu.set(u,w));let E=Math.hypot(M-w.x,v-w.z);if(w.x=M,w.z=v,!(E>1)&&(w.d+=E,w.d>.3)){w.d=0,w.side=-w.side;let I=Fp(M,v);if(I==null)return;let R=u.rotation.y;Os.push({x:M+Math.cos(R)*.07*w.side,z:v-Math.sin(R)*.07*w.side,y:I,a:R,t:0}),Os.length>150&&Os.shift()}}function Op(u){for(let M=Os.length-1;M>=0;M--){let v=Os[M];if(v.t+=u,v.t>6){Os.splice(M,1);continue}let b=v.t>4?1-(v.t-4)/2:1;Qt("step",v.x,v.y+.002,v.z,v.a,0,0,.4+b*.6)}}let Zi=[];function Bs(u,M,v,b,w,E={}){for(let I=0;I<w&&Zi.length<420;I++){let R=Math.random()*Math.PI*2,N=(E.spread||1)*(.4+Math.random()*.6);Zi.push({k:u,x:M,y:v,z:b,vx:Math.cos(R)*N,vy:(E.up||1)*(.7+Math.random()*.6),vz:Math.sin(R)*N,t:0,life:(E.life||.6)*(.7+Math.random()*.5),s:E.s||1,c:E.c,g:E.g??0})}}function Bp(u){for(let M=Zi.length-1;M>=0;M--){let v=Zi[M];if(v.t+=u,v.t>=v.life){Zi[M]=Zi[Zi.length-1],Zi.pop();continue}v.vy-=v.g*u,v.x+=v.vx*u,v.y+=v.vy*u,v.z+=v.vz*u;let b=v.t/v.life;if(v.k==="dust")v.vx*=.94,v.vz*=.94,Ee(v.x,v.y,v.z,v.s*(.6+b*1.2)*(1-b*b),v.c);else if(v.k==="drop"){if(v.y<.02){v.life=0;continue}Ee(v.x,v.y,v.z,v.s*(1-b*.5),v.c)}else Lt(v.x,v.y,v.z,v.s*(1-b)*(.8+Math.sin(v.t*30)*.3),v.c)}}let Ic=0,Lc=-1,Dc={},zp=["#ead2a0","#e2c58c","#f1dfb6"],oo=new Map,Xu=[],Nc={},lo={};function kp(){let u=new je,M=new ii;M.moveTo(-1.3,0),M.lineTo(1,0),M.quadraticCurveTo(1.6,.35,1.35,.75),M.lineTo(-1.3,.75),M.closePath();let v=new Gi(M,{depth:.9,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});v.translate(0,0,-.45),u.add(J(v,st(3108790,{roughness:.5}),0,-.25,0)),u.add(J(new Re(2.4,.06,.8),st(15918792),-.1,.5,0)),u.add(J(new Re(.7,.5,.6),st(16185078),-.6,.78,0)),u.add(J(new Re(.75,.06,.65),st(14045007),-.6,1.05,0)),u.add(J(new Me(.03,.03,1.4,6),Kt,.3,1.2,0));for(let b of[-1,1])u.add(J(zt(.07,1,1,1,.9,.35,b*.47,8,6),st(16777215,{emissive:16777215,emissiveIntensity:.15})));return T&&u.add(to(.3,1.9,0)),u=Cs(u,wt),y.add(u),u}let qu=u=>u*u*(3-2*u);function Gp(u,M){let v=Ie.S;if(Ls){let E=Ie.tideInfo();Ds+=((E.low?0:1)-Ds)*Math.min(1,u*1.5),Ls.material.opacity=.78*Ds,Ls.position.y=.122+.025*Ds+Math.sin(M*1.3)*.004*Ds,Ls.visible=Ds>.02;let I=Ls.userData.z;Hn(E.low?"tide tideL":"tide",E.low?`Nước ròng: nhặt cua! ${Math.ceil(E.left)}s`:`Nước lên, ròng sau ${Math.ceil(E.left)}s`,I.x+I.w/2,.9,I.y+.6);for(let N of Ie.crabs()){let O=Math.min(1,N.t/.35),Y=Math.sin(M*9+N.h*2),q=Math.sin(M*1.7+N.h)*.12*O;Qt("cua",N.x+q,.07+O*.09+Math.abs(Y)*.01,N.y,N.h+Y*.15,0,Y*.05),N.t<.4&&Bs("dust",N.x,.15,N.y,1,{spread:.25,up:.4,life:.4,s:.7,c:"#6b5638"})}let R=Ie.crabbers();for(let N in R){Nc[N]||(Nc[N]=at(...zu));let O=R[N],Y=Nc[N];nt(Y,O.x,O.y,u,O.stack.length>0),ee(Y,O.stack),Pc(Y,O.x,O.y,u)}}if(s.ord&&h(s.ord.req)){let E=Ie.order(),I=s.ord;E?Hn(E.left<15?"order orderU":"order",`<b class="it it-${E.t}"></b>${E.got}/${E.n}<small>${Math.ceil(E.left)}s · thưởng x${E.mult}</small>`,I.x,2.2,I.y-.55):Hn("order","Chờ đơn mới",I.x,2.2,I.y-.55)}if(p.length){let E=Ie.diners(),I=new Set;for(let R of p){let N=E[R];if(!N)continue;I.add(N);let O=oo.get(N);O||(O=Xu.pop()||at(...vi(Uu)),O.visible=!0,O.userData.lx=N.x,O.userData.lz=N.y,oo.set(N,O));let Y=N.st==="wait"||N.st==="eat";if(N.st==="eat"&&!O.userData.ate&&(O.userData.ate=1,O.userData.cheer=.5),nt(O,N.x,N.y,u,!1,Y?Math.PI:null,{sit:Y,eat:N.st==="eat"}),N.st==="wait"){let q=r[R],$=v.slots[R].length,_t=Math.max(0,N.pat/N.pmax);Hn(_t<.3?"bub bubU":"bub",`<b class="it it-${N.want}"></b>${N.n-$}<i class="pat"></i>`,q.x,1.95,q.y+.6,_t)}N.st==="leave"&&N.angry&&!O.userData.ang&&(O.userData.ang=1,Ie.pops().push({x:N.x,y:N.y,t:0,text:"Chờ lâu quá!"}))}for(let[R,N]of oo)I.has(R)||(N.visible=!1,N.userData.ate=N.userData.ang=0,oo.delete(R),Xu.push(N))}let b=_.BOATS||{},w=Ie.boats();for(let E in b){if(!h(E))continue;let I=b[E],R=w[E]||{st:"dock",p:0},N=lo[E]||(lo[E]=kp()),O=I.x+1.3,Y=2.2,q=Math.PI/2;if(R.st==="trip"){let $=R.p;if($<.5){let _t=qu($/.5);Y=2.2-_t*18,O+=Math.sin(_t*3)*1.2,q=Math.PI/2-Math.cos(_t*3)*.25}else{let _t=qu(($-.5)/.5);Y=-15.8+_t*18,O+=Math.sin((1-_t)*3)*1.2,q=_t>.85?-Math.PI/2+(_t-.85)/.15*Math.PI:-Math.PI/2+Math.cos((1-_t)*3)*.25;for(let vt=0;vt<6;vt++)Qt(I.item,O+(vt%3-1)*.3,.6,Y+(vt<3?-.15:.15),vt)}Math.random()<u*8&&Bs("dust",O,.08,Y+($<.5?1.3:-1.3),1,{spread:.5,up:.3,life:.7,s:1.2,c:"#e6f8ff"})}N.position.set(O,Math.sin(M*1.3)*.05,Y),N.rotation.y=q,N.rotation.z=Math.sin(M*1.1)*.03,R.st==="dock"&&Hn("cash","Tàu đang chờ",I.x+1.3,2,2.2)}for(let E in lo)lo[E].visible=h(E);for(let E of Eu)E.intensity=E.userData.i??(E.userData.i=E.intensity),E.intensity=E.userData.i*(.92+Math.sin(M*7+E.position.x)*.05+Math.sin(M*13+E.position.z)*.03)}let co=!1,Uc=null,Yu=-1,Zu=0,zs=0,ho=-1,Fc=0,ks=0,Oc=!0;{let u=document.getElementById("fontCss"),M=()=>Promise.all([700,800].map(v=>document.fonts.load(`${v} 20px "Baloo 2"`,"Aa Đảo ưở"))).then(()=>{Oc&&(Zu++,co=!0,no.userData.draw(no.userData.g,256,128),no.needsUpdate=!0)}).catch(()=>{});document.fonts&&(!u||u.media==="all"?M():u.addEventListener("load",M,{once:!0}))}let Vp=u=>{let M=u.k,v=u.x1+(u.x2-u.x1)*M,b=u.y1+(u.y2-u.y1)*M,w=u.h1+(u.h2-u.h1)*M+Math.sin(M*Math.PI)*1.2;return[v,w+.25,b]};function Bc(u,M){u.clearUpdateRanges(),u.addUpdateRange(0,M),u.needsUpdate=!0}let Ju=1,Hp=-1,$u=null,Ku=0;C.shadowMap.autoUpdate=!1;let Qu=Math.min(devicePixelRatio||1,S?1.5:2),Wp=new mc((u,M)=>{C.setPixelRatio(Math.max(Math.min(.75,Qu),Qu*u)),Ju=M>=2?2:1});function zc(u,M){let v=Ie.S,b=Ie.progress(),w=Object.keys(v.done).length,E=b!==ho||v!==Uc||co,I=w!==Yu||v!==Uc||co;Wp.frame(performance.now()),Gu=Math.min(u,.1),Uc=v,Yu=w,co=!1,b>ho&&ho>=0&&(zs=.4,qi.userData.cheer=.6),ho=b,I?bp():E&&Ru();for(let k in It)It[k]=0;for(let k in Fs)Fs[k].n=0;Ot=Zt=0,zs=Math.max(0,zs-u),Cc(!zc.started),zc.started=!0,fs.uT.value=M,ps.uT.value=M,U.updateMatrixWorld(),X.setFromProjectionMatrix(Q.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse));for(let k of Mc)k.position.y=Math.sin(M*1.3)*.05,k.rotation.z=Math.sin(M*1.1)*.03;for(let k of yc)Qt("lantern",k.x,k.y,k.z,0,Math.sin(M*1.1+k.ph)*.05,Math.sin(M*1.6+k.ph)*.09);ja.forEach((k,tt)=>{k.position.y=k.userData.y0+Math.sin(M*1.2+k.userData.ph)*.05,k.rotation.z=Math.sin(M*.9+k.userData.ph)*.06,k.rotation.x=Math.sin(M*1.1+k.userData.ph*2)*.05,k.rotation.y=k.userData.ry+Math.sin(M*.2+k.userData.ph)*.2,k.updateMatrix(),Qa(xp,tt,k.matrix)}),Ii.forEach((k,tt)=>{let ct=k.userData;ct.a+=u*ct.w,k.position.set(ct.cx+Math.cos(ct.a)*ct.r,ct.h+Math.sin(ct.a*2)*.3,ct.cz+Math.sin(ct.a)*ct.r*.5),k.rotation.y=-ct.a+(ct.w>0?0:Math.PI);let ut=Math.sin(M*9+ct.ph)*.55;k.updateMatrix(),Qa(vp,tt,k.matrix),Qa(Mu,tt*2,Su.makeRotationZ(ut).premultiply(k.matrix)),Qa(Mu,tt*2+1,Su.makeRotationZ(-ut).multiply(yp).premultiply(k.matrix))});let R=Ie.player;if(nt(qi,R.x,R.y,u,v.stack.length>0&&!R.fishing,R.fishing?Math.PI:null,{fish:R.fishing?R.fishP:null,load:v.stack.length}),v.stack.length!==Fc){if(R.fishing&&v.stack.length>Fc){let k=n[R.fishing];Bs("drop",k.x,.08,k.y-1.3,16,{spread:1.2,up:3.2,life:.9,s:.5,c:"#e6f8ff",g:9})}ks=1,Fc=v.stack.length}ks=Math.max(0,ks-u*6),qi.userData.body.scale.set(1+ks*.06,1-ks*.08,1+ks*.06);let N=ee(qi,v.stack);if(Pc(qi,R.x,R.y,u),Ic-=u,qi.userData.spd>1.6&&!R.fishing&&Ic<=0){Ic=.07;let k=qi.rotation.y;Bs("dust",R.x-Math.sin(k)*.2+(Math.random()-.5)*.2,.16,R.y-Math.cos(k)*.2,1,{spread:.35,up:.5,life:.55,s:1.1,c:zp[Math.floor(Math.random()*3)]})}if(Lc>=0&&v.money>Lc&&Bs("gold",R.x,1.2,R.y,3,{spread:.9,up:2.2,life:.7,s:1.1,c:Math.random()<.5?"#ffd23f":"#fff3b0",g:3}),Lc=v.money,R.fishing){let k=n[R.fishing];Ue(qi,k.x,k.y-1.3,R.fishP,M),R.fishP>.02&&Hn("ring",Rc,k.x,.6,k.y-1.3,R.fishP)}v.stack.length>=Ie.cap()&&Hn("full","ĐẦY",R.x,N+.45,R.y);for(let k in n){let tt=n[k],ct=h(tt.req);if(ct&&!Yi[k]){let ut=new nn(Ip,new En({color:16777215,transparent:!0,opacity:.6,depthWrite:!1}));ut.rotation.x=-Math.PI/2,ut.position.set(tt.x,.06,tt.y-1.3),y.add(ut),Yi[k]=ut}if(!ct&&Yi[k]&&(y.remove(Yi[k]),delete Yi[k]),Yi[k]){let ut=1+M*.6%1*.5;Yi[k].scale.set(ut,ut,1),Yi[k].material.opacity=.7*(1-M*.6%1)}}let O=Ie.fishers();for(let k in Us)O[k]||(y.remove(Us[k].p),delete Us[k]);for(let k in O){Us[k]||(Us[k]={p:at(...ku(k))});let tt=Us[k],ct=n[k];nt(tt.p,ct.x-.3,ct.y-.15,u,!1,Math.PI,{fish:O[k].t}),Ue(tt.p,ct.x-.3,ct.y-1.3,O[k].t,M+k.charCodeAt(0)),Dc[k]!=null&&O[k].t<Dc[k]-.3&&Bs("drop",ct.x,.08,ct.y-1.3,9,{spread:1,up:2.8,life:.8,s:.45,c:"#e6f8ff",g:9}),Dc[k]=O[k].t}let Y=Ie.carriers();for(let k in Y){Tc[k]||(Tc[k]=Ie.CARRIERS[k]&&Ie.CARRIERS[k].waiter?at(...Fu):at(...Ou));let tt=Y[k],ct=Tc[k];nt(ct,tt.x,tt.y,u,tt.stack.length>0),Pc(ct,tt.x,tt.y,u),ee(ct,tt.stack)}for(let k of g){let tt=r[k],ct=h(tt.req)&&v.done[tt.cashier];ct&&!so[k]&&(so[k]=at(...Bu));let ut=so[k];ut&&(ut.visible=!!ct,ct&&(ut.userData.waveT=Math.max(0,(ut.userData.waveT||0)-u),nt(ut,tt.x+1.45,tt.y-.1,u,!1,.35,{wave:ut.userData.waveT>0})))}for(let k of g){let tt=r[k];if(!h(tt.req)||!s[k])continue;let ct=v.slots[k].length,ut=s[k].cap,Et=ct?v.slots[k][ct-1]:s[k].acc[s[k].acc.length-1];Hn(ct>=ut?"cnt cntF":"cnt",`<b class="it it-${Et}"></b>${ct>=ut?"ĐẦY ":""}${ct}/${ut}`,tt.x-.75,1.05,tt.y+.5)}let q=Ie.customers(),$=new Set;for(let k in q)for(let tt of q[k]){$.add(tt);let ct=io.get(tt);if(ct||(ct=Pu.pop()||at(...vi(Nu)),ct.visible=!0,ct.userData.lx=tt.x,ct.userData.lz=tt.y,ct.userData.got=0,io.set(tt,ct)),tt.got>ct.userData.got){ct.userData.cheer=tt.got>=tt.want?.6:.3;let ut=so[k];ut&&(ut.userData.waveT=.6)}if(ct.userData.got=tt.got,nt(ct,tt.x,tt.y,u,tt.got>0,tt.st==="buy"||tt.st==="queue"?Math.PI:null),tt.got&&ee(ct,(tt.bag||[]).slice(0,6)),tt.st==="buy"){let ut=v.slots[k],Et=ut.length?ut[ut.length-1]:s[k].acc[s[k].acc.length-1];Hn("bub",`<b class="it it-${Et}"></b>${tt.want-tt.got}`,tt.x,1.75,tt.y)}}for(let[k,tt]of io)$.has(k)||(tt.visible=!1,io.delete(k),Pu.push(tt));for(let k in s){let tt=s[k];if(!h(tt.req))continue;let ct=v.slots[k];if(tt.kind==="table")for(let ut=0;ut<ct.length;ut++){let Et=ut/Math.max(3,ct.length)*Math.PI*2+.6;Qt(ct[ut],tt.x+Math.cos(Et)*.3,.8+Xe[ct[ut]]/2,tt.y+Math.sin(Et)*.22,Et)}else if(tt.kind!=="order")if(tt.kind==="counter"&&k!=="tr"){let ut=r[k];for(let Et=0;Et<ct.length;Et++){let $t=Et%5,se=Math.floor(Et/5);Qt(ct[Et],ut.x+($t-2)*.42,.835+Math.floor(se/2)*Xe[ct[Et]]*.85,ut.y+(se%2?.14:-.14),(se%2?Math.PI:0)+(Et%3-1)*.08)}}else for(let ut=0;ut<ct.length;ut++){let Et=ut%3,$t=Math.floor(ut/3),se=Math.floor($t/2),me=ct[ut];Qt(me,tt.x+(Et-1)*.06,.28+se*Xe[me]*.85,tt.y+(Et-1)*.22+($t%2?.05:-.05),(se%2?Math.PI:0)+(ut*7%5-2)*.06)}}for(let k in r){let tt=r[k];if(!h(tt.req)||v.cash[k]<=0)continue;let ct=Math.min(24,2+Math.floor(Math.log2(1+v.cash[k]/Ie.val(Object.keys(c)[0]))*2));for(let ut=0;ut<ct;ut++){let Et=ut%4,$t=Math.floor(ut/4);Qt("bill",tt.cash.x+(Et%2-.5)*.34,.15+$t*.04,tt.cash.y+(Et<2?-.1:.1),$t%2*.15)}Hn("cash",m(v.cash[k]),tt.cash.x,.5+Math.floor(ct/4)*.04,tt.cash.y)}let _t=Ie.stations();for(let k in a){let tt=a[k],ct=eo[k],ut=_t[k];if(!ct)continue;let Et=h(tt.req)&&ut,$t=tt.type||(k==="canner"?"machine":"grill");if(!Et)continue;if($t==="machine"){ct.light.material.emissive.set(ut.cur?3407735:16722474),ut.cur&&(Qt(ut.t<.5?ut.cur:tt.map[ut.cur]||ut.cur,tt.x-1.1+ut.t*2.2,.62,tt.y+.25,0),Hn("ring",Rc,tt.x,2,tt.y,ut.t));continue}let se=$t==="pot";if(ct.glow.material.emissiveIntensity=ut.cur?.9+Math.sin(M*13)*.25+Math.sin(M*7)*.15:.25,ut.cur&&(se||Qt(ut.cur,tt.x,.8,tt.y,0),Hn("ring",Rc,tt.x,se?1.8:1.5,tt.y,ut.t)),ut.cur)for(let me=0;me<ct.smoke.length;me++){let dt=ct.smoke[me]=(ct.smoke[me]+u*(se?.6:.45))%1,Bt=tt.x+Math.sin(dt*6+me)*(se?.18:.25),K=(se?1.05:.9)+dt*1.6;Cu(Bt,K,tt.y,(se?.4:.3)+dt*.6,se?1:.73,(se?.7:.55)*(1-dt))}}let vt=Ie.truck();if(Ec.visible=!!vt&&!!r.tr&&h(r.tr.req),Ec.visible){let k=s.tr.acc[0];Ec.position.set(vt.x,.13,r.tr.y),vt.st==="load"&&Hn("cash",vt.load+"/25",vt.x+.45,1.7,r.tr.y);for(let tt=0;tt<Math.min(vt.load,12);tt++)Qt(k,vt.x+.9-tt%4*.25,1.45+Math.floor(tt/4)*0,r.tr.y+(Math.floor(tt/4)-1)*.25)}Gp(u,M),Bp(Math.min(u,.05)),Op(Math.min(u,.1));for(let k of Ie.fx()){if(k.k<0)continue;let[tt,ct,ut]=Vp(k);k.cash?Qt("bill",tt,ct,ut,k.k*6,.3):Qt(k.t,tt,ct,ut,k.k*3)}for(let k of Ie.pops())if(!(k.t<0))if(k.spark){let tt=["#ffd23f","#ff5a3c","#3fb68b","#5b8def","#ffffff"][Math.floor(k.x*10)%5];Lt(k.x,.4+k.t*2.2,k.y,(1-k.t)*1.4+.2,tt)}else Hn("pop",k.text,k.x,1.3+k.t*1.2,k.y);Pp(M),((Ku-=u)<=0||E)&&(Ku=.1,$u=Ie.target());let Dt=$u;if(Nr.visible=!1,ro.visible=!1,Dt)if(At.set(Dt.x,.5,Dt.y).project(U),Math.abs(At.x)<.9&&At.y>-.9&&At.y<.8)Nr.visible=!0,Nr.position.set(Dt.x,1.2+Math.abs(Math.sin(M*5))*.35,Dt.y),Nr.rotation.y=Math.sin(M*2)*.5,Nr.rotation.x=-.35;else{ro.visible=!0;let k=Math.atan2(Dt.x-R.x,Dt.y-R.y);ro.position.set(R.x+Math.sin(k)*.9,.16,R.y+Math.cos(k)*.9),ro.rotation.z=k+Math.PI}for(let k in A){let tt=A[k],ct=It[k]||0;tt.count=ct,(tt.visible=ct>0)&&(Bc(tt.instanceMatrix,ct*16),tt.instanceColor&&Bc(tt.instanceColor,ct*3))}Ot&&Bc(Ct.instanceMatrix,Ot*16),ie.visible=Zt>0,ie.geometry.setDrawRange(0,Zt*2),Zt&&(ie.geometry.attributes.position.needsUpdate=!0);for(let k in Fs){let{n:tt,list:ct}=Fs[k];for(let ut=tt;ut<ct.length&&ct[ut].shown;ut++)ct[ut].shown=!1,ct[ut].el.style.display="none"}++Hp%Ju||(C.shadowMap.needsUpdate=!0),C.render(y,U)}let kc=document.createElement("style");kc.textContent=`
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
  ${Object.keys(c).filter(u=>!["ca","ngu","muc","canuong","mucnuong","hop"].includes(u)).map(u=>`#ov3d .it-${u} { background: linear-gradient(${new mt(c[u].c).multiplyScalar(.6).getStyle()}, ${c[u].c}); ${/cua|baongu|lauca|tomdong/.test(u)?"width: 16px; height: 14px; border-radius: "+(u==="tomdong"?"3px":"50%")+";":""} }`).join(`
  `)}
  #ov3d .ring i { display: block; width: 26px; height: 26px; margin: -13px 0 0 -13px; border-radius: 50%; background: conic-gradient(#ffe36b var(--p), #ffffff55 0); -webkit-mask: radial-gradient(circle, transparent 7px, #000 8px); mask: radial-gradient(circle, transparent 7px, #000 8px); }
  `,document.head.appendChild(kc),Cc(!0);{let u=[Ou,Bu,...Object.keys(n).map(ku),...Nu,...p.length?[Fu,...Uu]:[],...Ls?[zu]:[]],M=window.requestIdleCallback?b=>requestIdleCallback(b,{timeout:500}):b=>setTimeout(b,80),v=()=>{if(!Oc||!u.length)return;let[b,w,E]=u.shift();W(b,w,E),M(v)};M(v)}C.compile(y,U);function Xp(){Oc=!1,removeEventListener("resize",Vu),y.traverse(u=>{u.geometry&&u.geometry.dispose();let M=u.material;if(M)for(let v of Array.isArray(M)?M:[M])v.map&&v.map.dispose(),v.dispose()});for(let u of zn)u.dispose();C.dispose();try{C.forceContextLoss()}catch{}C.domElement.remove(),ao.remove(),kc.remove()}window.__view={ok:!0,render:zc,R:C,scene:y,camera:U,ITEM_GEO:ge,reinit(){window.__view.ok=!1,Xp(),mp()}}}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
