/* includes three.js r188, (c) 2010-2026 three.js authors, MIT License, https://github.com/mrdoob/three.js/blob/dev/LICENSE */
(()=>{var ku=0,Wc=1,Hu=2;var hs=1,Gu=2,tr=3,li=0,rn=1,We=2,us=0,Gi=1,Zn=2,Xc=3,qc=4,Wo=5;var ds=100,Vu=101,Wu=102,Xu=103,qu=104,Yu=200,Xo=201,Zu=202,Ju=203,Yc=204,ia=205,$u=206,Ku=207,ju=208,Qu=209,td=210,ed=211,nd=212,id=213,sd=214,lo=0,co=1,ho=2,Bs=3,uo=4,fo=5,po=6,mo=7,qo=0,rd=1,ad=2,Bn=0,Zc=1,Jc=2,$c=3,Kc=4,sa=5,jc=6,Qc=7;var th=300,Ti=301,Vi=302,ra=303,aa=304,zs=1e3,vn=1001,go=1002,ke=1003,Yo=1004;var eh=1005;var $e=1006,od=1007;var Jn=1008;var Sn=1009,nh=1010,ih=1011,er=1012,Zo=1013,$n=1014,Rn=1015,Cn=1016,Jo=1017,$o=1018,fs=1020,sh=35902,rh=35899,ah=1021,oh=1022,Kn=1023,ii=1026,ci=1027,Ko=1028,jo=1029,Wi=1030,Qo=1031;var tl=1033,oa=33776,la=33777,ca=33778,ha=33779,el=35840,nl=35841,il=35842,sl=35843,rl=36196,al=37492,ol=37496,ll=37488,cl=37489,ua=37490,hl=37491,ul=37808,dl=37809,fl=37810,pl=37811,ml=37812,gl=37813,xl=37814,_l=37815,vl=37816,yl=37817,Ml=37818,Sl=37819,bl=37820,El=37821,wl=36492,Tl=36494,Al=36495,Rl=36283,Cl=36284,da=36285,Il=36286;var Ar=2300,xo=2301,ao=2302,Pc=2303,Lc=2400,Dc=2401,Nc=2402;var ld=3200;var fa=0,cd=1,Ai="",Je="srgb",Rr="srgb-linear",Cr="linear",Ie="srgb";var oo=7680;var hd=519,ud=512,dd=513,fd=514,lh=515,pd=516,md=517,ch=518,hh=519,uh=35044,nr=35048;var dh="300 es",Un=2e3,ks=2001;function Wf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Xf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xf.Float16Array=Float16Array);function qf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function gd(){let i=Ir("canvas");return i.style.display="block",i}var eu={},Hs=null;function Pr(...i){let t="THREE."+i.shift();Hs?Hs("log",t,...i):console.log(t,...i)}function xd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function le(...i){i=xd(i);let t="THREE."+i.shift();if(Hs)Hs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ie(...i){i=xd(i);let t="THREE."+i.shift();if(Hs)Hs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Fn(...i){let t=i.join(" ");t in eu||(eu[t]=!0,le(...i))}function _d(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var vd={[lo]:lo,[ho]:po,[uo]:uo,[Bs]:fo,[co]:co,[po]:ho,[mo]:mo,[fo]:Bs},si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ic=Math.PI/180,_o=180/Math.PI;function Xi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]).toLowerCase()}function xe(i,t,e){return Math.max(t,Math.min(e,i))}function Yf(i,t){return(i%t+t)%t}function sc(i,t,e){return(1-e)*i+e*t}function Pl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ll(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function yd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Md(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ll(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],f=n[s+3],h=r[a+0],d=r[a+1],p=r[a+2],_=r[a+3];if(f!==_||l!==h||c!==d||u!==p){let g=l*h+c*d+u*p+f*_;g<0&&(h=-h,d=-d,p=-p,_=-_,g=-g);let m=1-o;if(g<.9995){let y=Math.acos(g),M=Math.sin(y);m=Math.sin(m*y)/M,o=Math.sin(o*y)/M,l=l*m+h*o,c=c*m+d*o,u=u*m+p*o,f=f*m+_*o}else{l=l*m+h*o,c=c*m+d*o,u=u*m+p*o,f=f*m+_*o;let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],f=r[a],h=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+u*f+l*d-c*h,t[e+1]=l*p+u*h+c*f-o*d,t[e+2]=c*p+u*d+o*h-l*f,t[e+3]=u*p-o*f-l*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),f=o(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"YXZ":this._x=h*u*f+c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"ZXY":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f-h*d*p;break;case"ZYX":this._x=h*u*f-c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f+h*d*p;break;case"YZX":this._x=h*u*f+c*d*p,this._y=c*d*f+h*u*p,this._z=c*u*p-h*d*f,this._w=c*u*f-h*d*p;break;case"XZY":this._x=h*u*f-c*d*p,this._y=c*d*f-h*u*p,this._z=c*u*p+h*d*f,this._w=c*u*f+h*d*p;break;default:le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],f=e[10],h=n+o+f;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*u,this.y=n+l*u+o*c-r*f,this.z=s+l*f+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rc.copy(this).projectOnVector(t),this.sub(rc)}reflect(t){return this.sub(rc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rc=new q,nu=new yn,ue=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],f=n[7],h=n[2],d=n[5],p=n[8],_=s[0],g=s[3],m=s[6],y=s[1],M=s[4],v=s[7],S=s[2],E=s[5],x=s[8];return r[0]=a*_+o*y+l*S,r[3]=a*g+o*M+l*E,r[6]=a*m+o*v+l*x,r[1]=c*_+u*y+f*S,r[4]=c*g+u*M+f*E,r[7]=c*m+u*v+f*x,r[2]=h*_+d*y+p*S,r[5]=h*g+d*M+p*E,r[8]=h*m+d*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=u*a-o*c,h=o*l-u*r,d=c*r-a*l,p=e*f+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*c-u*n)*_,t[2]=(o*n-s*a)*_,t[3]=h*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ac.makeScale(t,e)),this}rotate(t){return Fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ac.makeRotation(-t)),this}translate(t,e){return Fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ac=new ue,iu=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),su=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zf(){let i={enabled:!0,workingColorSpace:Rr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ie&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(s.r=Os(s.r),s.g=Os(s.g),s.b=Os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ai?Cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rr]:{primaries:t,whitePoint:n,transfer:Cr,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:iu,fromXYZ:su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),i}var Me=Zf();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Os(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,vo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vs===void 0&&(vs=Ir("canvas")),vs.width=t.width,vs.height=t.height;let s=vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ir("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jf=0,Gs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oc(s[a].image)):r.push(oc(s[a]))}else r=oc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(le("Texture: Unable to serialize Texture."),{})}var $f=0,lc=new q,xn=class i extends si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=vn,s=vn,r=$e,a=Jn,o=Kn,l=Sn,c=i.DEFAULT_ANISOTROPY,u=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Xi(),this.name="",this.source=new Gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){le(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zs:t.x=t.x-Math.floor(t.x);break;case vn:t.x=t.x<0?0:1;break;case go:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zs:t.y=t.y-Math.floor(t.y);break;case vn:t.y=t.y<0?0:1;break;case go:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=th;xn.DEFAULT_ANISOTROPY=1;var Pe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=xe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],f=l[8],h=l[1],d=l[5],p=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(d+1)/2,S=(m+1)/2,E=(u+h)/4,x=(f+_)/4,b=(p+g)/4;return M>v&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=x/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=x/r,s=b/r),this.set(n,s,r,e),this}let y=Math.sqrt((g-p)*(g-p)+(f-_)*(f-_)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(g-p)/y,this.y=(f-_)/y,this.z=(h-u)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yo=class extends si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$e,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$e,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends yo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Lr=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Mo=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ke,this.minFilter=ke,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Se=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,f,h,d,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,f,h,d,p,_,g)}set(t,e,n,s,r,a,o,l,c,u,f,h,d,p,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=f,m[14]=h,m[3]=d,m[7]=p,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ys.setFromMatrixColumn(t,0).length(),r=1/ys.setFromMatrixColumn(t,1).length(),a=1/ys.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=a*u,d=a*f,p=o*u,_=o*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=h-_*c,e[9]=-o*l,e[2]=_-h*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,d=l*f,p=c*u,_=c*f;e[0]=h+_*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=d*o-p,e[6]=_+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,d=l*f,p=c*u,_=c*f;e[0]=h-_*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*u,e[9]=_-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,d=a*f,p=o*u,_=o*f;e[0]=l*u,e[4]=p*c-d,e[8]=h*c+_,e[1]=l*f,e[5]=_*c+h,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*u,e[4]=_-h*f,e[8]=p*f+d,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=d*f+p,e[10]=h-_*f}else if(t.order==="XZY"){let h=a*l,d=a*c,p=o*l,_=o*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=h*f+_,e[5]=a*u,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*u,e[10]=_*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kf,t,jf)}lookAt(t,e,n){let s=this.elements;return bn.subVectors(t,e),bn.lengthSq()===0&&(bn.z=1),bn.normalize(),Li.crossVectors(n,bn),Li.lengthSq()===0&&(Math.abs(n.z)===1?bn.x+=1e-4:bn.z+=1e-4,bn.normalize(),Li.crossVectors(n,bn)),Li.normalize(),Aa.crossVectors(bn,Li),s[0]=Li.x,s[4]=Aa.x,s[8]=bn.x,s[1]=Li.y,s[5]=Aa.y,s[9]=bn.y,s[2]=Li.z,s[6]=Aa.z,s[10]=bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],f=n[5],h=n[9],d=n[13],p=n[2],_=n[6],g=n[10],m=n[14],y=n[3],M=n[7],v=n[11],S=n[15],E=s[0],x=s[4],b=s[8],R=s[12],w=s[1],I=s[5],D=s[9],U=s[13],z=s[2],N=s[6],L=s[10],F=s[14],W=s[3],k=s[7],Y=s[11],st=s[15];return r[0]=a*E+o*w+l*z+c*W,r[4]=a*x+o*I+l*N+c*k,r[8]=a*b+o*D+l*L+c*Y,r[12]=a*R+o*U+l*F+c*st,r[1]=u*E+f*w+h*z+d*W,r[5]=u*x+f*I+h*N+d*k,r[9]=u*b+f*D+h*L+d*Y,r[13]=u*R+f*U+h*F+d*st,r[2]=p*E+_*w+g*z+m*W,r[6]=p*x+_*I+g*N+m*k,r[10]=p*b+_*D+g*L+m*Y,r[14]=p*R+_*U+g*F+m*st,r[3]=y*E+M*w+v*z+S*W,r[7]=y*x+M*I+v*N+S*k,r[11]=y*b+M*D+v*L+S*Y,r[15]=y*R+M*U+v*F+S*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],f=t[6],h=t[10],d=t[14],p=t[3],_=t[7],g=t[11],m=t[15],y=l*d-c*h,M=o*d-c*f,v=o*h-l*f,S=a*d-c*u,E=a*h-l*u,x=a*f-o*u;return e*(_*y-g*M+m*v)-n*(p*y-g*S+m*E)+s*(p*M-_*S+m*x)-r*(p*v-_*E+g*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],f=t[9],h=t[10],d=t[11],p=t[12],_=t[13],g=t[14],m=t[15],y=e*o-n*a,M=e*l-s*a,v=e*c-r*a,S=n*l-s*o,E=n*c-r*o,x=s*c-r*l,b=u*_-f*p,R=u*g-h*p,w=u*m-d*p,I=f*g-h*_,D=f*m-d*_,U=h*m-d*g,z=y*U-M*D+v*I+S*w-E*R+x*b;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/z;return t[0]=(o*U-l*D+c*I)*N,t[1]=(s*D-n*U-r*I)*N,t[2]=(_*x-g*E+m*S)*N,t[3]=(h*E-f*x-d*S)*N,t[4]=(l*w-a*U-c*R)*N,t[5]=(e*U-s*w+r*R)*N,t[6]=(g*v-p*x-m*M)*N,t[7]=(u*x-h*v+d*M)*N,t[8]=(a*D-o*w+c*b)*N,t[9]=(n*w-e*D-r*b)*N,t[10]=(p*E-_*v+m*y)*N,t[11]=(f*v-u*E-d*y)*N,t[12]=(o*R-a*I-l*b)*N,t[13]=(e*I-n*R+s*b)*N,t[14]=(_*M-p*S-g*y)*N,t[15]=(u*S-f*M+h*y)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,f=o+o,h=r*c,d=r*u,p=r*f,_=a*u,g=a*f,m=o*f,y=l*c,M=l*u,v=l*f,S=n.x,E=n.y,x=n.z;return s[0]=(1-(_+m))*S,s[1]=(d+v)*S,s[2]=(p-M)*S,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(h+m))*E,s[6]=(g+y)*E,s[7]=0,s[8]=(p+M)*x,s[9]=(g-y)*x,s[10]=(1-(h+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ys.set(s[0],s[1],s[2]).length(),o=ys.set(s[4],s[5],s[6]).length(),l=ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let c=1/a,u=1/o,f=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=u,Hn.elements[5]*=u,Hn.elements[6]*=u,Hn.elements[8]*=f,Hn.elements[9]*=f,Hn.elements[10]*=f,e.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Un,l=!1){let c=this.elements,u=2*r/(e-t),f=2*r/(n-s),h=(e+t)/(e-t),d=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===Un)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ks)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Un,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-s),h=-(e+t)/(e-t),d=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===Un)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===ks)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ys=new q,Hn=new Se,Kf=new q(0,0,0),jf=new q(1,1,1),Li=new q,Aa=new q,bn=new q,ru=new Se,au=new yn,Mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],f=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:le("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ru.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ru,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return au.setFromEuler(this),this.setFromQuaternion(au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Dr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qf=0,ou=new q,Ms=new yn,mi=new Se,Ra=new q,mr=new q,tp=new q,ep=new yn,lu=new q(1,0,0),cu=new q(0,1,0),hu=new q(0,0,1),uu={type:"added"},np={type:"removed"},Ss={type:"childadded",child:null},cc={type:"childremoved",child:null},hc=!0,uc=!0,un=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new Mn,n=new yn,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new ue}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=hc,this.matrixWorldAutoUpdate=uc,this.matrixWorldNeedsUpdate=!1,this.layers=new Dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,e){return Ms.setFromAxisAngle(t,e),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(lu,t)}rotateY(t){return this.rotateOnAxis(cu,t)}rotateZ(t){return this.rotateOnAxis(hu,t)}translateOnAxis(t,e){return ou.copy(t).applyQuaternion(this.quaternion),this.position.add(ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lu,t)}translateY(t){return this.translateOnAxis(cu,t)}translateZ(t){return this.translateOnAxis(hu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ra.copy(t):Ra.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(mr,Ra,this.up):mi.lookAt(Ra,mr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Ms.setFromRotationMatrix(mi),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ie("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):ie("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(np),cc.child=t,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),f=a(t.shapes),h=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Fn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Fn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),uc=t}};un.DEFAULT_UP=new q(0,1,0);var fe=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},ip={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&h>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ip)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},Qi={h:0,s:0,l:0};function dc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=Yf(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=dc(a,r,t+1/3),this.g=dc(a,r,t),this.b=dc(a,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=Je){function n(r){r!==void 0&&parseFloat(r)<1&&le("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:le("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);le("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Je){let n=Sd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):le("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=Os(t.r),this.g=Os(t.g),this.b=Os(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Je){return Me.workingToColorSpace(hn.copy(this),t),Math.round(xe(hn.r*255,0,255))*65536+Math.round(xe(hn.g*255,0,255))*256+Math.round(xe(hn.b*255,0,255))}getHexString(t=Je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(hn.copy(this),e);let n=hn.r,s=hn.g,r=hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=u<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=Je){Me.workingToColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,s=hn.b;return t!==Je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(Qi),Gn.s===0&&(Gn.h=Qi.h),Qi.s===0&&(Qi.h=Gn.h);let n=sc(Gn.h,Qi.h,e),s=sc(Gn.s,Qi.s,e),r=sc(Gn.l,Qi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new zt;zt.NAMES=Sd;var Nr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ws=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vn=new q,gi=new q,fc=new q,xi=new q,bs=new q,Es=new q,du=new q,pc=new q,mc=new q,gc=new q,xc=new Pe,_c=new Pe,vc=new Pe,Xs=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vn.subVectors(t,e),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vn.subVectors(s,e),gi.subVectors(n,e),fc.subVectors(t,e);let a=Vn.dot(Vn),o=Vn.dot(gi),l=Vn.dot(fc),c=gi.dot(gi),u=gi.dot(fc),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let h=1/f,d=(c*l-o*u)*h,p=(a*u-o*l)*h;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return xc.setScalar(0),_c.setScalar(0),vc.setScalar(0),xc.fromBufferAttribute(t,e),_c.fromBufferAttribute(t,n),vc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(xc,r.x),a.addScaledVector(_c,r.y),a.addScaledVector(vc,r.z),a}static isFrontFacing(t,e,n,s){return Vn.subVectors(n,e),gi.subVectors(t,e),Vn.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Vn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;bs.subVectors(s,n),Es.subVectors(r,n),pc.subVectors(t,n);let l=bs.dot(pc),c=Es.dot(pc);if(l<=0&&c<=0)return e.copy(n);mc.subVectors(t,s);let u=bs.dot(mc),f=Es.dot(mc);if(u>=0&&f<=u)return e.copy(s);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(bs,a);gc.subVectors(t,r);let d=bs.dot(gc),p=Es.dot(gc);if(p>=0&&d<=p)return e.copy(r);let _=d*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Es,o);let g=u*p-d*f;if(g<=0&&f-u>=0&&d-p>=0)return du.subVectors(r,s),o=(f-u)/(f-u+(d-p)),e.copy(s).addScaledVector(du,o);let m=1/(g+_+h);return a=_*m,o=h*m,e.copy(n).addScaledVector(bs,a).addScaledVector(Es,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ri=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Wn):Wn.fromBufferAttribute(r,a),Wn.applyMatrix4(t.matrixWorld),this.expandByPoint(Wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ca.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ca.copy(n.boundingBox)),Ca.applyMatrix4(t.matrixWorld),this.union(Ca)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wn),Wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(gr),Ia.subVectors(this.max,gr),ws.subVectors(t.a,gr),Ts.subVectors(t.b,gr),As.subVectors(t.c,gr),!yc(sp,ws,Ts,As,Ia)))return!1;Di.subVectors(Ts,ws),Ni.subVectors(As,Ts),ts.subVectors(ws,As);let e=[0,-Di.z,Di.y,0,-Ni.z,Ni.y,0,-ts.z,ts.y,Di.z,0,-Di.x,Ni.z,0,-Ni.x,ts.z,0,-ts.x,-Di.y,Di.x,0,-Ni.y,Ni.x,0,-ts.y,ts.x,0];return yc(e,ws,Ts,As,Ia)?(Pa.crossVectors(Di,Ni),e=[Pa.x,Pa.y,Pa.z],yc(e,ws,Ts,As,Ia)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},_i=[new q,new q,new q,new q,new q,new q,new q,new q],Wn=new q,Ca=new ri,ws=new q,Ts=new q,As=new q,Di=new q,Ni=new q,ts=new q,gr=new q,Ia=new q,Pa=new q,es=new q,sp=[1,0,0,0,1,0,0,0,1];function yc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){es.fromArray(i,r);let o=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=t.dot(es),c=e.dot(es),u=n.dot(es);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var qe=new q,La=new vt,rp=0,Ee=class extends si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=uh,this.updateRanges=[],this.gpuType=Rn,this.version=0,this._normalizationScale=t!==void 0?Ll(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)La.fromBufferAttribute(this,e),La.applyMatrix3(t),this.setXY(e,La.x,La.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Md(t,this.array)}};var Ur=class extends Ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fr=class extends Ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends Ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},ap=new ri,xr=new q,Mc=new q,Xn=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ap.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(Mc)),this.expandByPoint(xr.copy(t.center).sub(Mc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},op=0,Nn=new Se,Sc=new un,Rs=new q,En=new ri,_r=new ri,ei=new q,Da=new q,Na=new q,Ae=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wf(t)?Fr:Ur)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Nn.makeRotationFromQuaternion(t),this.applyMatrix4(Nn),this}rotateX(t){return Nn.makeRotationX(t),this.applyMatrix4(Nn),this}rotateY(t){return Nn.makeRotationY(t),this.applyMatrix4(Nn),this}rotateZ(t){return Nn.makeRotationZ(t),this.applyMatrix4(Nn),this}translate(t,e,n){return Nn.makeTranslation(t,e,n),this.applyMatrix4(Nn),this}scale(t,e,n){return Nn.makeScale(t,e,n),this.applyMatrix4(Nn),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rs).negate(),this.translate(Rs.x,Rs.y,Rs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Da.addVectors(this.boundingBox.min,En.min),Na.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Da),this.boundingBox.expandByPoint(Na)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];_r.setFromBufferAttribute(o),this.morphTargetsRelative?(Da.addVectors(En.min,_r.min),Na.addVectors(En.max,_r.max),En.expandByPoint(Da),En.expandByPoint(Na)):(En.expandByPoint(_r.min),En.expandByPoint(_r.max))}En.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ei.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ei));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ei.fromBufferAttribute(o,c),l&&(Rs.fromBufferAttribute(t,c),ei.add(Rs)),s=Math.max(s,n.distanceToSquared(ei))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)o[R]=new q,l[R]=new q;let u=new q,f=new q,h=new q,d=new vt,p=new vt,_=new vt,g=new q,m=new q;function y(R,w,I){c[R]=c[w]=c[I]=1,u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,w),h.fromBufferAttribute(n,I),d.fromBufferAttribute(r,R),p.fromBufferAttribute(r,w),_.fromBufferAttribute(r,I),f.sub(u),h.sub(u),p.sub(d),_.sub(d);let D=1/(p.x*_.y-_.x*p.y);isFinite(D)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(D),m.copy(h).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(D),o[R].add(g),o[w].add(g),o[I].add(g),l[R].add(m),l[w].add(m),l[I].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,w=M.length;R<w;++R){let I=M[R],D=I.start,U=I.count;for(let z=D,N=Math.min(t.count,D+U);z<N;z+=3)y(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new q,S=new q,E=new q,x=new q;function b(R){E.fromBufferAttribute(s,R),x.copy(E);let w=o[R];v.copy(w),v.sub(E.multiplyScalar(E.dot(w))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),S.crossVectors(x,w);let D=S.dot(l[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,D)}for(let R=0,w=n.count;R<w;++R)c[R]&&b(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new q,r=new q,a=new q,o=new q,l=new q,c=new q,u=new q,f=new q;if(t)for(let h=0,d=t.count;h<d;h+=3){let p=t.getX(h+0),_=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ei.fromBufferAttribute(t,e),ei.normalize(),t.setXYZ(e,ei.x,ei.y,ei.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,f=o.normalized,h=new c.constructor(l.length*u),d=0,p=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*u;for(let m=0;m<u;m++)h[p++]=c[d++]}return new Ee(h,u,f)}if(this.index===null)return le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,f=c.length;u<f;u++){let h=c[u],d=t(h,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let d=c[f];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],f=r[c];for(let h=0,d=f.length;h<d;h++)u.push(f[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},So=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=uh,this.updateRanges=[],this.version=0,this.uuid=Xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=fu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=fu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function fu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Xi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var gn=new q,Or=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ll(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Pr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ee(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Pr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):yd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Md(t,this.data.array)}},bc=new q,lp=new q,cp=new ue,wn=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bc.subVectors(n,e).cross(lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(bc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cp.getNormalMatrix(t),s=this.coplanarPoint(bc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hp=0,qn=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Xi(),this.name="",this.type="Material",this.blending=Gi,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=ia,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oo,this.stencilZFail=oo,this.stencilZPass=oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){le(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){le(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qs=class extends qn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cs,vr=new q,Is=new q,Ps=new q,Ls=new vt,yr=new vt,bd=new Se,Ua=new q,Mr=new q,Fa=new q,pu=new vt,Ec=new vt,mu=new vt,Br=class extends un{constructor(t=new qs){if(super(),this.isSprite=!0,this.type="Sprite",Cs===void 0){Cs=new Ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new So(e,5);Cs.setIndex([0,1,2,0,2,3]),Cs.setAttribute("position",new Or(n,3,0,!1)),Cs.setAttribute("uv",new Or(n,2,3,!1))}this.geometry=Cs,this.material=t,this.center=new vt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ie('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Is.setFromMatrixScale(this.matrixWorld),bd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Is.multiplyScalar(-Ps.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Oa(Ua.set(-.5,-.5,0),Ps,a,Is,s,r),Oa(Mr.set(.5,-.5,0),Ps,a,Is,s,r),Oa(Fa.set(.5,.5,0),Ps,a,Is,s,r),pu.set(0,0),Ec.set(1,0),mu.set(1,1);let o=t.ray.intersectTriangle(Ua,Mr,Fa,!1,vr);if(o===null&&(Oa(Mr.set(-.5,.5,0),Ps,a,Is,s,r),Ec.set(0,1),o=t.ray.intersectTriangle(Ua,Fa,Mr,!1,vr),o===null))return;let l=t.ray.origin.distanceTo(vr);l<t.near||l>t.far||e.push({distance:l,point:vr.clone(),uv:Xs.getInterpolation(vr,Ua,Mr,Fa,pu,Ec,mu,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Oa(i,t,e,n,s,r){Ls.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(yr.x=r*Ls.x-s*Ls.y,yr.y=s*Ls.x+r*Ls.y):yr.copy(Ls),i.copy(t),i.x+=yr.x,i.y+=yr.y,i.applyMatrix4(bd)}var vi=new q,wc=new q,Ba=new q,za=new q,zr=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wc.copy(t).add(e).multiplyScalar(.5),Ba.copy(e).sub(t).normalize(),za.copy(this.origin).sub(wc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ba),o=za.dot(this.direction),l=-za.dot(Ba),c=za.lengthSq(),u=Math.abs(1-a*a),f,h,d,p;if(u>0)if(f=a*l-o,h=a*o-l,p=r*u,f>=0)if(h>=-p)if(h<=p){let _=1/u;f*=_,h*=_,d=f*(f+a*h+2*o)+h*(a*f+h+2*l)+c}else h=r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;else h<=-p?(f=Math.max(0,-(-a*r+o)),h=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c):h<=p?(f=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+c):(f=Math.max(0,-(a*r+o)),h=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+h*(h+2*l)+c);else h=a>0?-r:r,f=Math.max(0,-(a*h+o)),d=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(wc).addScaledVector(Ba,h),d}intersectSphere(t,e){if(t.radius<0)return null;vi.subVectors(t.center,this.origin);let n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(o=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,f=t.x-a.x,h=t.y-a.y,d=t.z-a.z,p=e.x-a.x,_=e.y-a.y,g=e.z-a.z,m=n.x-a.x,y=n.y-a.y,M=n.z-a.z,v=Math.abs(l),S=Math.abs(c),E=Math.abs(u),x,b,R,w,I,D,U,z,N,L,F,W;if(v>=S&&v>=E?(R=l,D=f,N=p,W=m,l>=0?(x=c,b=u,w=h,I=d,U=_,z=g,L=y,F=M):(x=u,b=c,w=d,I=h,U=g,z=_,L=M,F=y)):S>=E?(R=c,D=h,N=_,W=y,c>=0?(x=u,b=l,w=d,I=f,U=g,z=p,L=M,F=m):(x=l,b=u,w=f,I=d,U=p,z=g,L=m,F=M)):(R=u,D=d,N=g,W=M,u>=0?(x=l,b=c,w=f,I=h,U=p,z=_,L=m,F=y):(x=c,b=l,w=h,I=f,U=_,z=p,L=y,F=m)),R===0)return null;let k=x/R,Y=b/R,st=1/R,mt=w-k*D,bt=I-Y*D,O=U-k*N,nt=z-Y*N,it=L-k*W,gt=F-Y*W,rt=it*nt-gt*O,At=mt*gt-bt*it,Qt=O*bt-nt*mt;if(s){if(rt<0||At<0||Qt<0)return null}else if((rt<0||At<0||Qt<0)&&(rt>0||At>0||Qt>0))return null;let ot=rt+At+Qt;if(ot===0)return null;let $=st*(rt*D+At*N+Qt*W);return(ot>0?$<0:$>0)?null:this.at($/ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Yn=class extends qn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gu=new Se,ns=new zr,ka=new Xn,xu=new q,Ha=new q,Ga=new q,Va=new q,_u=new q,vu=new q,yu=new q,Wa=new vt,Xa=new vt,qa=new vt,Tc=new Pe,Ya=new Pe,Mu=new q,Za=new q,de=class extends un{constructor(t=new Ae,e=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ya.setScalar(0);for(let c=0,u=a.length;c<u;c++){let f=l[c];f!==0&&(Tc.fromBufferAttribute(a[c],e),o?Ya.addScaledVector(Tc,f):Ya.addScaledVector(Tc.sub(n),f))}n.add(Ya)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(ka.containsPoint(ns.origin)===!1&&(ns.intersectSphere(ka,xu)===null||ns.origin.distanceToSquared(xu)>(t.far-t.near)**2))&&(gu.copy(r).invert(),ns.copy(t.ray).applyMatrix4(gu),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=h.length;p<_;p++){let g=h[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),M=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,S=M;v<S;v+=3){let E=o.getX(v),x=o.getX(v+1),b=o.getX(v+2);s=Ja(this,m,t,n,c,u,f,E,x,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let y=o.getX(g),M=o.getX(g+1),v=o.getX(g+2);s=Ja(this,a,t,n,c,u,f,y,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=h.length;p<_;p++){let g=h[p],m=a[g.materialIndex],y=Math.max(g.start,d.start),M=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,S=M;v<S;v+=3){let E=v,x=v+1,b=v+2;s=Ja(this,m,t,n,c,u,f,E,x,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let g=p,m=_;g<m;g+=3){let y=g,M=g+1,v=g+2;s=Ja(this,a,t,n,c,u,f,y,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function up(i,t,e,n,s,r,a,o){let l;if(t.side===rn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===li,o),l===null)return null;Za.copy(o),Za.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Za);return c<e.near||c>e.far?null:{distance:c,point:Za.clone(),object:i}}function Ja(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ha),i.getVertexAttribute("position",l,Ga),i.getVertexAttribute("position",c,Va);let u=up(i,t,e,n,Ha,Ga,Va,Mu);if(u){let f=new q;Xs.getBarycoord(Mu,Ha,Ga,Va,f),s&&(i.getVertexAttribute("uv",o,Wa),i.getVertexAttribute("uv",l,Xa),i.getVertexAttribute("uv",c,qa),u.uv=new vt().addScaledVector(Wa,f.x).addScaledVector(Xa,f.y).addScaledVector(qa,f.z)),r&&(i.getVertexAttribute("uv1",o,Wa),i.getVertexAttribute("uv1",l,Xa),i.getVertexAttribute("uv1",c,qa),u.uv1=new vt().addScaledVector(Wa,f.x).addScaledVector(Xa,f.y).addScaledVector(qa,f.z)),a&&(i.getVertexAttribute("normal",o,_u),i.getVertexAttribute("normal",l,vu),i.getVertexAttribute("normal",c,yu),u.normal=new q().addScaledVector(_u,f.x).addScaledVector(vu,f.y).addScaledVector(yu,f.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new q,materialIndex:0};Xs.getNormal(Ha,Ga,Va,h.normal),u.face=h,u.barycoord=f}return u}var rs=class extends xn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ke,u=ke,f,h){super(null,a,o,l,c,u,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var kr=class extends Ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ds=new Se,Su=new Se,$a=[],bu=new ri,dp=new Se,Sr=new de,br=new Xn,Mi=class extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new kr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),bu.copy(t.boundingBox).applyMatrix4(Ds),this.boundingBox.union(bu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ds),br.copy(t.boundingSphere).applyMatrix4(Ds),this.boundingSphere.union(br)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Sr.geometry=this.geometry,Sr.material=this.material,Sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),br.copy(this.boundingSphere),br.applyMatrix4(n),t.ray.intersectsSphere(br)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ds),Su.multiplyMatrices(n,Ds),Sr.matrixWorld=Su,Sr.raycast(t,$a);for(let a=0,o=$a.length;a<o;a++){let l=$a[a];l.instanceId=r,l.object=this,e.push(l)}$a.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new rs(new Float32Array(s*this.count),s,this.count,Ko,Rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},is=new Xn,fp=new vt(.5,.5),Ka=new q,Fi=class{constructor(t=new wn,e=new wn,n=new wn,s=new wn,r=new wn,a=new wn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],f=r[5],h=r[6],d=r[7],p=r[8],_=r[9],g=r[10],m=r[11],y=r[12],M=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-a,d-u,m-p,S-y).normalize(),s[1].setComponents(c+a,d+u,m+p,S+y).normalize(),s[2].setComponents(c+o,d+f,m+_,S+M).normalize(),s[3].setComponents(c-o,d-f,m-_,S-M).normalize(),n)s[4].setComponents(l,h,g,v).normalize(),s[5].setComponents(c-l,d-h,m-g,S-v).normalize();else if(s[4].setComponents(c-l,d-h,m-g,S-v).normalize(),e===Un)s[5].setComponents(c+l,d+h,m+g,S+v).normalize();else if(e===ks)s[5].setComponents(l,h,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=fp.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ka.x=s.normal.x>0?t.max.x:t.min.x,Ka.y=s.normal.y>0?t.max.y:t.min.y,Ka.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Eu=new Se,bo=class i{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Eu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Fi),n[s].setFromProjectionMatrix(Eu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ys=class extends qn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wu=new Se,Uc=new zr,ja=new Xn,Qa=new q,Zs=class extends un{constructor(t=new Ae,e=new Ys){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ja.copy(n.boundingSphere),ja.applyMatrix4(s),ja.radius+=r,t.ray.intersectsSphere(ja)===!1)return;wu.copy(s).invert(),Uc.copy(t.ray).applyMatrix4(wu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=h,_=d;p<_;p++){let g=c.getX(p);Qa.fromBufferAttribute(f,g),Tu(Qa,g,l,s,t,e,this)}}else{let h=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=h,_=d;p<_;p++)Qa.fromBufferAttribute(f,p),Tu(Qa,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Tu(i,t,e,n,s,r,a){let o=Uc.distanceSqToPoint(i);if(o<e){let l=new q;Uc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Hr=class extends xn{constructor(t=[],e=Ti,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},as=class extends xn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends xn{constructor(t,e,n=$n,s,r,a,o=ke,l=ke,c,u=ii,f=1){if(u!==ii&&u!==ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:f};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Gr=class extends Si{constructor(t,e=$n,n=Ti,s,r,a=ke,o=ke,l,c=ii){let u={width:t,height:t,depth:1},f=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vr=class extends xn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ai=class i extends Ae{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],f=[],h=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(f,2));function p(_,g,m,y,M,v,S,E,x,b,R){let w=v/x,I=S/b,D=v/2,U=S/2,z=E/2,N=x+1,L=b+1,F=0,W=0,k=new q;for(let Y=0;Y<L;Y++){let st=Y*I-U;for(let mt=0;mt<N;mt++){let bt=mt*w-D;k[_]=bt*y,k[g]=st*M,k[m]=z,c.push(k.x,k.y,k.z),k[_]=0,k[g]=0,k[m]=E>0?1:-1,u.push(k.x,k.y,k.z),f.push(mt/x),f.push(1-Y/b),F+=1}}for(let Y=0;Y<b;Y++)for(let st=0;st<x;st++){let mt=h+st+N*Y,bt=h+st+N*(Y+1),O=h+(st+1)+N*(Y+1),nt=h+(st+1)+N*Y;l.push(mt,bt,nt),l.push(bt,O,nt),W+=6}o.addGroup(d,W,R),d+=W,h+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var os=class i extends Ae{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new q,u=new vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new he(a,3)),this.setAttribute("normal",new he(o,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},He=class i extends Ae{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],f=[],h=[],d=[],p=0,_=[],g=n/2,m=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new he(f,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(d,2));function y(){let v=new q,S=new q,E=0,x=(e-t)/n;for(let b=0;b<=r;b++){let R=[],w=b/r,I=w*(e-t)+t;for(let D=0;D<=s;D++){let U=D/s,z=U*l+o,N=Math.sin(z),L=Math.cos(z);S.x=I*N,S.y=-w*n+g,S.z=I*L,f.push(S.x,S.y,S.z),v.set(N,x,L).normalize(),h.push(v.x,v.y,v.z),d.push(U,1-w),R.push(p++)}_.push(R)}for(let b=0;b<s;b++)for(let R=0;R<r;R++){let w=_[R][b],I=_[R+1][b],D=_[R+1][b+1],U=_[R][b+1];(t>0||R!==0)&&(u.push(w,I,U),E+=3),(e>0||R!==r-1)&&(u.push(I,D,U),E+=3)}c.addGroup(m,E,0),m+=E}function M(v){let S=p,E=new vt,x=new q,b=0,R=v===!0?t:e,w=v===!0?1:-1;for(let D=1;D<=s;D++)f.push(0,g*w,0),h.push(0,w,0),d.push(.5,.5),p++;let I=p;for(let D=0;D<=s;D++){let z=D/s*l+o,N=Math.cos(z),L=Math.sin(z);x.x=R*L,x.y=g*w,x.z=R*N,f.push(x.x,x.y,x.z),h.push(0,w,0),E.x=N*.5+.5,E.y=L*.5*w+.5,d.push(E.x,E.y),p++}for(let D=0;D<s;D++){let U=S+D,z=I+D;v===!0?u.push(z,z+1,U):u.push(z+1,z,U),b+=3}c.addGroup(m,b,v===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ne=class i extends He{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Eo=class i extends Ae{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let M=new q,v=new q,S=new q;for(let E=0;E<e.length;E+=3)d(e[E+0],M),d(e[E+1],v),d(e[E+2],S),l(M,v,S,y)}function l(y,M,v,S){let E=S+1,x=[];for(let b=0;b<=E;b++){x[b]=[];let R=y.clone().lerp(v,b/E),w=M.clone().lerp(v,b/E),I=E-b;for(let D=0;D<=I;D++)D===0&&b===E?x[b][D]=R:x[b][D]=R.clone().lerp(w,D/I)}for(let b=0;b<E;b++)for(let R=0;R<2*(E-b)-1;R++){let w=Math.floor(R/2);R%2===0?(h(x[b][w+1]),h(x[b+1][w]),h(x[b][w])):(h(x[b][w+1]),h(x[b+1][w+1]),h(x[b+1][w]))}}function c(y){let M=new q;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(y),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function u(){let y=new q;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let v=g(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;a.push(v,1-S)}p(),f()}function f(){for(let y=0;y<a.length;y+=6){let M=a[y+0],v=a[y+2],S=a[y+4],E=Math.max(M,v,S),x=Math.min(M,v,S);E>.9&&x<.1&&(M<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function d(y,M){let v=y*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function p(){let y=new q,M=new q,v=new q,S=new q,E=new vt,x=new vt,b=new vt;for(let R=0,w=0;R<r.length;R+=9,w+=6){y.set(r[R+0],r[R+1],r[R+2]),M.set(r[R+3],r[R+4],r[R+5]),v.set(r[R+6],r[R+7],r[R+8]),E.set(a[w+0],a[w+1]),x.set(a[w+2],a[w+3]),b.set(a[w+4],a[w+5]),S.copy(y).add(M).add(v).divideScalar(3);let I=g(S);_(E,w+0,y,I),_(x,w+2,M,I),_(b,w+4,v,I)}}function _(y,M,v,S){S<0&&y.x===1&&(a[M]=y.x-1),v.x===0&&v.z===0&&(a[M]=S/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){le("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],h=n[s+1]-u,d=(a-u)/h;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new vt:new q);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new q,s=[],r=[],a=[],o=new q,l=new Se;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new q)}r[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(xe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(xe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Js=class extends Tn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new vt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,d=c-this.aY;l=h*u-d*f+this.aX,c=h*f+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},wo=class extends Js{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function fh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,f){let h=(a-r)/c-(o-r)/(c+u)+(o-a)/u,d=(o-a)/u-(l-a)/(u+f)+(l-o)/f;h*=u,d*=u,s(a,o,h,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Au=new q,Ru=new q,Ac=new fh,Rc=new fh,Cc=new fh,bi=class extends Tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new q){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(Ru.subVectors(s[0],s[1]).add(s[0]),c=Ru);let f=s[o%r],h=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Au.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Au),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),d),_=Math.pow(f.distanceToSquared(h),d),g=Math.pow(h.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),Ac.initNonuniformCatmullRom(c.x,f.x,h.x,u.x,p,_,g),Rc.initNonuniformCatmullRom(c.y,f.y,h.y,u.y,p,_,g),Cc.initNonuniformCatmullRom(c.z,f.z,h.z,u.z,p,_,g)}else this.curveType==="catmullrom"&&(Ac.initCatmullRom(c.x,f.x,h.x,u.x,this.tension),Rc.initCatmullRom(c.y,f.y,h.y,u.y,this.tension),Cc.initCatmullRom(c.z,f.z,h.z,u.z,this.tension));return n.set(Ac.calc(l),Rc.calc(l),Cc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Cu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function pp(i,t){let e=1-i;return e*e*t}function mp(i,t){return 2*(1-i)*i*t}function gp(i,t){return i*i*t}function wr(i,t,e,n){return pp(i,t)+mp(i,e)+gp(i,n)}function xp(i,t){let e=1-i;return e*e*e*t}function _p(i,t){let e=1-i;return 3*e*e*i*t}function vp(i,t){return 3*(1-i)*i*i*t}function yp(i,t){return i*i*i*t}function Tr(i,t,e,n,s){return xp(i,t)+_p(i,e)+vp(i,n)+yp(i,s)}var Wr=class extends Tn{constructor(t=new vt,e=new vt,n=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Tr(t,s.x,r.x,a.x,o.x),Tr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},To=class extends Tn{constructor(t=new q,e=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Tr(t,s.x,r.x,a.x,o.x),Tr(t,s.y,r.y,a.y,o.y),Tr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xr=class extends Tn{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends Tn{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends Tn{constructor(t=new vt,e=new vt,n=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new vt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(wr(t,s.x,r.x,a.x),wr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ro=class extends Tn{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(wr(t,s.x,r.x,a.x),wr(t,s.y,r.y,a.y),wr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Cu(o,l.x,c.x,u.x,f.x),Cu(o,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},Fc=Object.freeze({__proto__:null,ArcCurve:wo,CatmullRomCurve3:bi,CubicBezierCurve:Wr,CubicBezierCurve3:To,EllipseCurve:Js,LineCurve:Xr,LineCurve3:Ao,QuadraticBezierCurve:qr,QuadraticBezierCurve3:Ro,SplineCurve:Yr}),Co=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Fc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Zr=class extends Co{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Xr(this.currentPoint.clone(),new vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new qr(this.currentPoint.clone(),new vt(t,e),new vt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Wr(this.currentPoint.clone(),new vt(t,e),new vt(n,s),new vt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Yr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Js(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Oi=class extends Zr{constructor(t){super(t),this.uuid=Xi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Zr().fromJSON(s))}return this}};function Mp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ed(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Tp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,f=l;for(let h=e;h<s;h+=e){let d=i[h],p=i[h+1];d<o&&(o=d),p<l&&(l=p),d>u&&(u=d),p>f&&(f=p)}c=Math.max(u-o,f-l),c=c!==0?32767/c:0}return Jr(r,a,e,o,l,c,0),a}function Ed(i,t,e,n,s){let r;if(s===Op(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Iu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Iu(a/n|0,i[a],i[a+1],r);return r&&$s(r,r.next)&&(Kr(r),r=r.next),r}function ls(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&($s(e,e.next)||ze(e.prev,e,e.next)===0)){if(Kr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Jr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Pp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?bp(i,n,s,r):Sp(i)){t.push(l.i,i.i,c.i),Kr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ep(ls(i),t),Jr(i,t,e,n,s,r,2)):a===2&&wp(i,t,e,n,s,r):Jr(ls(i),t,e,n,s,r,1);break}}}function Sp(i){let t=i.prev,e=i,n=i.next;if(ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),f=Math.min(o,l,c),h=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=u&&p.x<=h&&p.y>=f&&p.y<=d&&Er(s,o,r,l,a,c,p.x,p.y)&&ze(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function bp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(ze(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,f=r.y,h=a.y,d=Math.min(o,l,c),p=Math.min(u,f,h),_=Math.max(o,l,c),g=Math.max(u,f,h),m=Oc(d,p,t,e,n),y=Oc(_,g,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=m&&v&&v.z<=y;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Er(o,u,l,f,c,h,M.x,M.y)&&ze(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Er(o,u,l,f,c,h,v.x,v.y)&&ze(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=g&&M!==s&&M!==a&&Er(o,u,l,f,c,h,M.x,M.y)&&ze(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=d&&v.x<=_&&v.y>=p&&v.y<=g&&v!==s&&v!==a&&Er(o,u,l,f,c,h,v.x,v.y)&&ze(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Ep(i,t){let e=i;do{let n=e.prev,s=e.next.next;!$s(n,s)&&Td(n,e,e.next,s)&&$r(n,s)&&$r(s,n)&&(t.push(n.i,e.i,s.i),Kr(e),Kr(e.next),e=i=s),e=e.next}while(e!==i);return ls(e)}function wp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Np(a,o)){let l=Ad(a,o);a=ls(a,a.next),l=ls(l,l.next),Jr(a,t,e,n,s,r,0),Jr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Tp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Ed(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Dp(c))}s.sort(Ap);for(let r=0;r<s.length;r++)e=Rp(s[r],e);return e}function Ap(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Rp(i,t){let e=Cp(i,t);if(!e)return t;let n=Ad(e,i);return ls(n,n.next),ls(e,e.next)}function Cp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if($s(i,e))return e;do{if($s(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&wd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);$r(e,i)&&(f<u||f===u&&(e.x>a.x||e.x===a.x&&Ip(a,e)))&&(a=e,u=f)}e=e.next}while(e!==o);return a}function Ip(i,t){return ze(i.prev,i,t.prev)<0&&ze(t.next,i,i.next)<0}function Pp(i,t,e,n){let s=i;do s.z===0&&(s.z=Oc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Lp(s)}function Lp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Oc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Dp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function wd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Er(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&wd(i,t,e,n,s,r,a,o)}function Np(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Up(i,t)&&($r(i,t)&&$r(t,i)&&Fp(i,t)&&(ze(i.prev,i,t.prev)||ze(i,t.prev,t))||$s(i,t)&&ze(i.prev,i,i.next)>0&&ze(t.prev,t,t.next)>0)}function ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function $s(i,t){return i.x===t.x&&i.y===t.y}function Td(i,t,e,n){let s=eo(ze(i,t,e)),r=eo(ze(i,t,n)),a=eo(ze(e,n,i)),o=eo(ze(e,n,t));return!!(s!==r&&a!==o||s===0&&to(i,e,t)||r===0&&to(i,n,t)||a===0&&to(e,i,n)||o===0&&to(e,t,n))}function to(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function eo(i){return i>0?1:i<0?-1:0}function Up(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Td(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function $r(i,t){return ze(i.prev,i,i.next)<0?ze(i,t,i.next)>=0&&ze(i,i.prev,t)>=0:ze(i,t,i.prev)<0||ze(i,i.next,t)<0}function Fp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ad(i,t){let e=Bc(i.i,i.x,i.y),n=Bc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Iu(i,t,e,n){let s=Bc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Kr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Op(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var zc=class{static triangulate(t,e,n=2){return Mp(t,e,n)}},ss=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Pu(t),Lu(n,t);let a=t.length;e.forEach(Pu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Lu(n,e[l]);let o=zc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Pu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Lu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var cs=class i extends Ae{constructor(t=new Oi([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Bp,M,v=!1,S,E,x,b;if(m){M=m.getSpacedPoints(u),v=!0,h=!1;let J=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(u,J),E=new q,x=new q,b=new q}h||(g=0,d=0,p=0,_=0);let R=o.extractPoints(c),w=R.shape,I=R.holes;!ss.isClockWise(w)&&(w=w.reverse());for(let J=0,X=I.length;J<X;J++){let Z=I[J];ss.isClockWise(Z)&&(I[J]=Z.reverse())}function U(J){let Z=10000000000000001e-36,dt=J[0];for(let pt=1;pt<=J.length;pt++){let Ht=pt%J.length,_t=J[Ht],Ft=_t.x-dt.x,Vt=_t.y-dt.y,kt=Ft*Ft+Vt*Vt,H=Math.max(Math.abs(_t.x),Math.abs(_t.y),Math.abs(dt.x),Math.abs(dt.y)),ae=Z*H*H;if(kt<=ae){J.splice(Ht,1),pt--;continue}dt=_t}}U(w),I.forEach(U);let z=I.length,N=w;for(let J=0;J<z;J++){let X=I[J];w=w.concat(X)}function L(J,X,Z){return X||ie("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(X,Z)}let F=w.length;function W(J,X,Z){let dt,pt,Ht,_t=J.x-X.x,Ft=J.y-X.y,Vt=Z.x-J.x,kt=Z.y-J.y,H=_t*_t+Ft*Ft,ae=_t*kt-Ft*Vt;if(Math.abs(ae)>Number.EPSILON){let jt=Math.sqrt(H),be=Math.sqrt(Vt*Vt+kt*kt),St=X.x-Ft/jt,Ce=X.y+_t/jt,Kt=Z.x-kt/be,ee=Z.y+Vt/be,P=((Kt-St)*kt-(ee-Ce)*Vt)/(_t*kt-Ft*Vt);dt=St+_t*P-J.x,pt=Ce+Ft*P-J.y;let T=dt*dt+pt*pt;if(T<=2)return new vt(dt,pt);Ht=Math.sqrt(T/2)}else{let jt=!1;_t>Number.EPSILON?Vt>Number.EPSILON&&(jt=!0):_t<-Number.EPSILON?Vt<-Number.EPSILON&&(jt=!0):Math.sign(Ft)===Math.sign(kt)&&(jt=!0),jt?(dt=-Ft,pt=_t,Ht=Math.sqrt(H)):(dt=_t,pt=Ft,Ht=Math.sqrt(H/2))}return new vt(dt/Ht,pt/Ht)}let k=[];for(let J=0,X=N.length,Z=X-1,dt=J+1;J<X;J++,Z++,dt++)Z===X&&(Z=0),dt===X&&(dt=0),k[J]=W(N[J],N[Z],N[dt]);let Y=[],st,mt=k.concat();for(let J=0,X=z;J<X;J++){let Z=I[J];st=[];for(let dt=0,pt=Z.length,Ht=pt-1,_t=dt+1;dt<pt;dt++,Ht++,_t++)Ht===pt&&(Ht=0),_t===pt&&(_t=0),st[dt]=W(Z[dt],Z[Ht],Z[_t]);Y.push(st),mt=mt.concat(st)}let bt;if(g===0)bt=ss.triangulateShape(N,I);else{let J=[],X=[];for(let Z=0;Z<g;Z++){let dt=Z/g,pt=d*Math.cos(dt*Math.PI/2),Ht=p*Math.sin(dt*Math.PI/2)+_;for(let _t=0,Ft=N.length;_t<Ft;_t++){let Vt=L(N[_t],k[_t],Ht);At(Vt.x,Vt.y,-pt),dt===0&&J.push(Vt)}for(let _t=0,Ft=z;_t<Ft;_t++){let Vt=I[_t];st=Y[_t];let kt=[];for(let H=0,ae=Vt.length;H<ae;H++){let jt=L(Vt[H],st[H],Ht);At(jt.x,jt.y,-pt),dt===0&&kt.push(jt)}dt===0&&X.push(kt)}}bt=ss.triangulateShape(J,X)}let O=bt.length,nt=p+_;for(let J=0;J<F;J++){let X=h?L(w[J],mt[J],nt):w[J];v?(x.copy(S.normals[0]).multiplyScalar(X.x),E.copy(S.binormals[0]).multiplyScalar(X.y),b.copy(M[0]).add(x).add(E),At(b.x,b.y,b.z)):At(X.x,X.y,0)}for(let J=1;J<=u;J++)for(let X=0;X<F;X++){let Z=h?L(w[X],mt[X],nt):w[X];v?(x.copy(S.normals[J]).multiplyScalar(Z.x),E.copy(S.binormals[J]).multiplyScalar(Z.y),b.copy(M[J]).add(x).add(E),At(b.x,b.y,b.z)):At(Z.x,Z.y,f/u*J)}for(let J=g-1;J>=0;J--){let X=J/g,Z=d*Math.cos(X*Math.PI/2),dt=p*Math.sin(X*Math.PI/2)+_;for(let pt=0,Ht=N.length;pt<Ht;pt++){let _t=L(N[pt],k[pt],dt);At(_t.x,_t.y,f+Z)}for(let pt=0,Ht=I.length;pt<Ht;pt++){let _t=I[pt];st=Y[pt];for(let Ft=0,Vt=_t.length;Ft<Vt;Ft++){let kt=L(_t[Ft],st[Ft],dt);v?At(kt.x,kt.y+M[u-1].y,M[u-1].x+Z):At(kt.x,kt.y,f+Z)}}}it(),gt();function it(){let J=s.length/3;if(h){let X=0,Z=F*X;for(let dt=0;dt<O;dt++){let pt=bt[dt];Qt(pt[2]+Z,pt[1]+Z,pt[0]+Z)}X=u+g*2,Z=F*X;for(let dt=0;dt<O;dt++){let pt=bt[dt];Qt(pt[0]+Z,pt[1]+Z,pt[2]+Z)}}else{for(let X=0;X<O;X++){let Z=bt[X];Qt(Z[2],Z[1],Z[0])}for(let X=0;X<O;X++){let Z=bt[X];Qt(Z[0]+F*u,Z[1]+F*u,Z[2]+F*u)}}n.addGroup(J,s.length/3-J,0)}function gt(){let J=s.length/3,X=0;rt(N,X),X+=N.length;for(let Z=0,dt=I.length;Z<dt;Z++){let pt=I[Z];rt(pt,X),X+=pt.length}n.addGroup(J,s.length/3-J,1)}function rt(J,X){let Z=J.length;for(;--Z>=0;){let dt=Z,pt=Z-1;pt<0&&(pt=J.length-1);for(let Ht=0,_t=u+g*2;Ht<_t;Ht++){let Ft=F*Ht,Vt=F*(Ht+1),kt=X+dt+Ft,H=X+pt+Ft,ae=X+pt+Vt,jt=X+dt+Vt;ot(kt,H,ae,jt)}}}function At(J,X,Z){l.push(J),l.push(X),l.push(Z)}function Qt(J,X,Z){$(J),$(X),$(Z);let dt=s.length/3,pt=y.generateTopUV(n,s,dt-3,dt-2,dt-1);lt(pt[0]),lt(pt[1]),lt(pt[2])}function ot(J,X,Z,dt){$(J),$(X),$(dt),$(X),$(Z),$(dt);let pt=s.length/3,Ht=y.generateSideWallUV(n,s,pt-6,pt-3,pt-2,pt-1);lt(Ht[0]),lt(Ht[1]),lt(Ht[3]),lt(Ht[1]),lt(Ht[2]),lt(Ht[3])}function $(J){s.push(l[J*3+0]),s.push(l[J*3+1]),s.push(l[J*3+2])}function lt(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return zp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Fc[s.type]().fromJSON(s)),new i(n,t.options)}},Bp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new vt(r,a),new vt(o,l),new vt(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],f=t[n*3+2],h=t[s*3],d=t[s*3+1],p=t[s*3+2],_=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new vt(a,1-l),new vt(c,1-f),new vt(h,1-p),new vt(_,1-m)]:[new vt(o,1-l),new vt(u,1-f),new vt(d,1-p),new vt(g,1-m)]}};function zp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ei=class i extends Eo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var On=class i extends Ae{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,f=t/o,h=e/l,d=[],p=[],_=[],g=[];for(let m=0;m<u;m++){let y=m*h-a;for(let M=0;M<c;M++){let v=M*f-r;p.push(v,-y,0),_.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let M=y+c*m,v=y+c*(m+1),S=y+1+c*(m+1),E=y+1+c*m;d.push(M,v,E),d.push(v,S,E)}this.setIndex(d),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var dn=class i extends Ae{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],f=new q,h=new q,d=[],p=[],_=[],g=[];for(let m=0;m<=n;m++){let y=[],M=m/n,v=a+M*o,S=t*Math.cos(v),E=Math.sqrt(t*t-S*S),x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let R=b/e,w=s+R*r;f.x=-E*Math.cos(w),f.y=S,f.z=E*Math.sin(w),p.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),g.push(R+x,1-M),y.push(c++)}u.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let M=u[m][y+1],v=u[m][y],S=u[m+1][y],E=u[m+1][y+1];(m!==0||a>0)&&d.push(M,v,E),(m!==n-1||l<Math.PI)&&d.push(v,S,E)}this.setIndex(d),this.setAttribute("position",new he(p,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fn=class i extends Ae{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],f=[],h=new q,d=new q,p=new q;for(let _=0;_<=n;_++){let g=a+_/n*o;for(let m=0;m<=s;m++){let y=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(y),d.y=(t+e*Math.cos(g))*Math.sin(y),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),p.subVectors(d,h).normalize(),u.push(p.x,p.y,p.z),f.push(m/s),f.push(_/n)}}for(let _=1;_<=n;_++)for(let g=1;g<=s;g++){let m=(s+1)*_+g-1,y=(s+1)*(_-1)+g-1,M=(s+1)*(_-1)+g,v=(s+1)*_+g;l.push(m,y,v),l.push(y,M,v)}this.setIndex(l),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ps(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Du(s))s.isRenderTargetTexture?(le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Du(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=ps(i[e]);for(let s in n)t[s]=n[s]}return t}function Du(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function kp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ph(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var Rd={clone:ps,merge:pn},Hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends qn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hp,this.fragmentShader=Gp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ps(t.uniforms),this.uniformsGroups=kp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new zt().setHex(s.value);break;case"v2":this.uniforms[n].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Pe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ue().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Io=class extends nn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},sn=class extends qn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fa,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},oi=class extends sn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new zt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new zt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new zt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return xe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Fn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ks=class extends qn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fa,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=qo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Po=class extends qn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Lo=class extends qn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ns(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function no(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Do=class extends Bi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lc,endingEnd:Lc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dc:r=t,o=2*e-n;break;case Nc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Dc:a=t,l=2*n-e;break;case Nc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),_=p*p,g=_*p,m=-h*g+2*h*_-h*p,y=(1+h)*g+(-1.5-2*h)*_+(-.5+h)*p+1,M=(-1-d)*g+(1.5+d)*_+.5*p,v=d*g-d*_;for(let S=0;S!==o;++S)r[S]=m*a[u+S]+y*a[c+S]+M*a[l+S]+v*a[f+S];return r}},No=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),f=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*f+a[l+h]*u;return r}},Uo=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Fo=class extends Bi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(n-e)/(s-e),_=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*_+a[l+g]*p;return r}let h=o*2,d=t-1;for(let p=0;p!==o;++p){let _=a[c+p],g=a[l+p],m=d*h+p*2,y=f[m],M=f[m+1],v=t*h+p*2,S=u[v],E=u[v+1],x=Wp(n,e,y,S,s);r[p]=Cd(x,_,M,E,g)}return r}};function Cd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Vp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Wp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Cd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Vp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var An=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ns(e,this.TimeBufferType),this.values=Ns(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ns(t.times,Array),values:Ns(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),no(t.settings)&&(n.settings={inTangents:Ns(t.settings.inTangents,Array),outTangents:Ns(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new No(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Do(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Fo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ar:e=this.InterpolantFactoryMethodDiscrete;break;case xo:e=this.InterpolantFactoryMethodLinear;break;case ao:e=this.InterpolantFactoryMethodSmooth;break;case Pc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return le("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return ao;case this.InterpolantFactoryMethodBezier:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;no(this.settings)&&(Nu(this.settings.inTangents,t),Nu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;no(this.settings)&&(Uu(this.settings.inTangents,t),Uu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ie("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ie("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ie("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ie("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&qf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ie("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ao,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,h=f-n,d=f+n;for(let p=0;p!==n;++p){let _=e[f+p];if(_!==e[h+p]||_!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,h=a*n;for(let d=0;d!==n;++d)e[h+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,no(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Uu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}An.prototype.ValueTypeName="";An.prototype.TimeBufferType=Float32Array;An.prototype.ValueBufferType=Float32Array;An.prototype.DefaultInterpolation=xo;var zi=class extends An{constructor(t,e,n){super(t,e,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=Ar;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Oo.prototype.ValueTypeName="color";var Bo=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};Bo.prototype.ValueTypeName="number";var zo=class extends Bi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},jr=class extends An{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new zo(this.times,this.values,this.getValueSize(),t)}};jr.prototype.ValueTypeName="quaternion";jr.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends An{constructor(t,e,n){super(t,e,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Ar;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var ko=class extends An{constructor(t,e,n,s){super(t,e,n,s)}};ko.prototype.ValueTypeName="vector";var Ho=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Id=new Ho,Go=class{constructor(t){this.manager=t!==void 0?t:Id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Go.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Qr=class extends js{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ic=new Se,Fu=new q,Ou=new q,ta=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=Sn,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Fu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fu),Ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ou),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ic.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ic,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ks||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Ic)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},io=new q,so=new yn,ni=new q,ea=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(io,so,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,so,ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(io,so,ni),ni.x===1&&ni.y===1&&ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(io,so,ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ui=new q,Bu=new vt,zu=new vt,en=class extends ea{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_o*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ic*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _o*2*Math.atan(Math.tan(ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,Bu,zu),e.subVectors(zu,Bu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ic*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var kc=class extends ta{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},Hi=class extends js{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new kc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},na=class extends ea{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Hc=class extends ta{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wi=class extends js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Hc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Us=-90,Fs=1,Qs=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new en(Us,Fs,t,e);s.layers=this.layers,this.add(s);let r=new en(Us,Fs,t,e);r.layers=this.layers,this.add(r);let a=new en(Us,Fs,t,e);a.layers=this.layers,this.add(a);let o=new en(Us,Fs,t,e);o.layers=this.layers,this.add(o);let l=new en(Us,Fs,t,e);l.layers=this.layers,this.add(l);let c=new en(Us,Fs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(f,h,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Vo=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var mh="\\[\\]\\.:\\/",Xp=new RegExp("["+mh+"]","g"),gh="[^"+mh+"]",qp="[^"+mh.replace("\\.","")+"]",Yp=/((?:WC+[\/:])*)/.source.replace("WC",gh),Zp=/(WCOD+)?/.source.replace("WCOD",qp),Jp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gh),$p=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gh),Kp=new RegExp("^"+Yp+Zp+Jp+$p+"$"),jp=["material","materials","bones","map"],ro=["__proto__","constructor","prototype"],Gc=class{constructor(t,e,n){let s=n||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xp,"")}static parseTrackName(t){let e=Kp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){le("PropertyBinding: No target node found for track: "+this.path+".");return}if(ro.includes(n)||ro.includes(e.objectIndex)||ro.includes(s)||ro.includes(r)){ie("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ie("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ie("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=Gc;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A1=new Float32Array(1);var Vc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function xh(i,t,e,n){let s=Qp(n);switch(e){case ah:return i*t;case Ko:return i*t/s.components*s.byteLength;case jo:return i*t/s.components*s.byteLength;case Wi:return i*t*2/s.components*s.byteLength;case Qo:return i*t*2/s.components*s.byteLength;case oh:return i*t*3/s.components*s.byteLength;case Kn:return i*t*4/s.components*s.byteLength;case tl:return i*t*4/s.components*s.byteLength;case oa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:case sl:return Math.max(i,16)*Math.max(t,8)/4;case el:case il:return Math.max(i,8)*Math.max(t,8)/2;case rl:case al:case ll:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ol:case ua:case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case wl:case Tl:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rl:case Cl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case da:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qp(i){switch(i){case Sn:case nh:return{byteLength:1,components:1};case er:case ih:case Cn:return{byteLength:2,components:1};case Jo:case $o:return{byteLength:2,components:4};case $n:case Zo:case Rn:return{byteLength:4,components:1};case sh:case rh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function jd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function em(i){let t=new WeakMap;function e(l,c){let u=l.array,f=l.usage,h=u.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=i.HALF_FLOAT;else if(u instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=i.SHORT;else if(u instanceof Uint32Array)p=i.UNSIGNED_INT;else if(u instanceof Int32Array)p=i.INT;else if(u instanceof Int8Array)p=i.BYTE;else if(u instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let f=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,f);else{h.sort(s);let d=0;for(let p=1;p<h.length;p++){let _=h[d],g=h[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,h[d]=g)}h.length=d+1;for(let p=0,_=h.length;p<_;p++){let g=h[p];i.bufferSubData(u,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,im=`#ifdef USE_ALPHAHASH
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
#endif`,sm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,lm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,cm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hm=`#ifdef USE_BATCHING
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
#endif`,um=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,mm=`#ifdef USE_IRIDESCENCE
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
#endif`,gm=`#ifdef USE_BUMPMAP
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ym=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wm=`#define PI 3.141592653589793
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
} // validated`,Tm=`vec3 transformedNormal = objectNormal;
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
#endif`,Am=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Om=`#ifdef USE_ENVMAP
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
#endif`,Bm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Vm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ym=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Zm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jm=`PhysicalMaterial material;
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
#endif`,Qm=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,t0=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,e0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,s0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,l0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,h0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,u0=`#if defined( USE_POINTS_UV )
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
#endif`,d0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,p0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,m0=`#if defined( USE_MORPHCOLORS )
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
#endif`,g0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`#ifdef USE_MORPHTARGETS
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
#endif`,_0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,E0=`#ifdef USE_NORMALMAP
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
#endif`,w0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,R0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,C0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,P0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,U0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,O0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k0=`float getShadowMask() {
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
}`,H0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G0=`#ifdef USE_SKINNING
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
#endif`,V0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,W0=`#ifdef USE_SKINNING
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
#endif`,X0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,q0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Y0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ng=`uniform sampler2D t2D;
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,og=`#include <common>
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
}`,lg=`#if DEPTH_PACKING == 3200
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
}`,cg=`#define DISTANCE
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
}`,hg=`#define DISTANCE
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
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`uniform float scale;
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#include <common>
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
}`,gg=`uniform vec3 diffuse;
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
}`,xg=`#define LAMBERT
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
}`,_g=`#define LAMBERT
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
}`,vg=`#define MATCAP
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
}`,yg=`#define MATCAP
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
}`,Mg=`#define NORMAL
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
}`,Sg=`#define NORMAL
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
}`,bg=`#define PHONG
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
}`,Eg=`#define PHONG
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
}`,wg=`#define STANDARD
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
}`,Tg=`#define STANDARD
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
}`,Ag=`#define TOON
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
}`,Rg=`#define TOON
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
}`,Cg=`uniform float size;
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Pg=`#include <common>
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
}`,Lg=`uniform vec3 color;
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
}`,Dg=`uniform float rotation;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:nm,alphahash_pars_fragment:im,alphamap_fragment:sm,alphamap_pars_fragment:rm,alphatest_fragment:am,alphatest_pars_fragment:om,aomap_fragment:lm,aomap_pars_fragment:cm,batching_pars_vertex:hm,batching_vertex:um,begin_vertex:dm,beginnormal_vertex:fm,bsdfs:pm,iridescence_fragment:mm,bumpmap_pars_fragment:gm,clipping_planes_fragment:xm,clipping_planes_pars_fragment:_m,clipping_planes_pars_vertex:vm,clipping_planes_vertex:ym,color_fragment:Mm,color_pars_fragment:Sm,color_pars_vertex:bm,color_vertex:Em,common:wm,defaultnormal_vertex:Tm,displacementmap_pars_vertex:Am,displacementmap_vertex:Rm,emissivemap_fragment:Cm,emissivemap_pars_fragment:Im,colorspace_fragment:Pm,colorspace_pars_fragment:Lm,envmap_fragment:Dm,envmap_common_pars_fragment:Nm,envmap_pars_fragment:Um,envmap_pars_vertex:Fm,envmap_physical_pars_fragment:Ym,envmap_vertex:Om,fog_vertex:Bm,fog_pars_vertex:zm,fog_fragment:km,fog_pars_fragment:Hm,gradientmap_pars_fragment:Gm,lightmap_pars_fragment:Vm,lights_lambert_fragment:Wm,lights_lambert_pars_fragment:Xm,lights_pars_begin:qm,lights_toon_fragment:Zm,lights_toon_pars_fragment:Jm,lights_phong_fragment:$m,lights_phong_pars_fragment:Km,lights_physical_fragment:jm,lights_physical_pars_fragment:Qm,lights_fragment_begin:t0,lights_fragment_maps:e0,lights_fragment_end:n0,lightprobes_pars_fragment:i0,logdepthbuf_fragment:s0,logdepthbuf_pars_fragment:r0,logdepthbuf_pars_vertex:a0,logdepthbuf_vertex:o0,map_fragment:l0,map_pars_fragment:c0,map_particle_fragment:h0,map_particle_pars_fragment:u0,metalnessmap_fragment:d0,metalnessmap_pars_fragment:f0,morphinstance_vertex:p0,morphcolor_vertex:m0,morphnormal_vertex:g0,morphtarget_pars_vertex:x0,morphtarget_vertex:_0,normal_fragment_begin:v0,normal_fragment_maps:y0,normal_pars_fragment:M0,normal_pars_vertex:S0,normal_vertex:b0,normalmap_pars_fragment:E0,clearcoat_normal_fragment_begin:w0,clearcoat_normal_fragment_maps:T0,clearcoat_pars_fragment:A0,iridescence_pars_fragment:R0,opaque_fragment:C0,packing:I0,premultiplied_alpha_fragment:P0,project_vertex:L0,dithering_fragment:D0,dithering_pars_fragment:N0,roughnessmap_fragment:U0,roughnessmap_pars_fragment:F0,shadowmap_pars_fragment:O0,shadowmap_pars_vertex:B0,shadowmap_vertex:z0,shadowmask_pars_fragment:k0,skinbase_vertex:H0,skinning_pars_vertex:G0,skinning_vertex:V0,skinnormal_vertex:W0,specularmap_fragment:X0,specularmap_pars_fragment:q0,tonemapping_fragment:Y0,tonemapping_pars_fragment:Z0,transmission_fragment:J0,transmission_pars_fragment:$0,uv_pars_fragment:K0,uv_pars_vertex:j0,uv_vertex:Q0,worldpos_vertex:tg,background_vert:eg,background_frag:ng,backgroundCube_vert:ig,backgroundCube_frag:sg,cube_vert:rg,cube_frag:ag,depth_vert:og,depth_frag:lg,distance_vert:cg,distance_frag:hg,equirect_vert:ug,equirect_frag:dg,linedashed_vert:fg,linedashed_frag:pg,meshbasic_vert:mg,meshbasic_frag:gg,meshlambert_vert:xg,meshlambert_frag:_g,meshmatcap_vert:vg,meshmatcap_frag:yg,meshnormal_vert:Mg,meshnormal_frag:Sg,meshphong_vert:bg,meshphong_frag:Eg,meshphysical_vert:wg,meshphysical_frag:Tg,meshtoon_vert:Ag,meshtoon_frag:Rg,points_vert:Cg,points_frag:Ig,shadow_vert:Pg,shadow_frag:Lg,sprite_vert:Dg,sprite_frag:Ng},ga=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ai(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:ps(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:rn,blending:us});r.uniforms.tEquirect.value=e;let a=new de(s,r),o=e.minFilter;return e.minFilter===Jn&&(e.minFilter=$e),new Qs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ul=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Qs(1,10,null),this._boxMesh=new de(new ai(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ti||t.mapping===Vi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Pd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fl(i,t,e){return new ga(i,{minFilter:Jn,generateMipmaps:t,type:Cn,colorSpace:Rr,depthBuffer:e})}function rr(i,t,e){return new nn({name:i,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:rn,blending:us,depthTest:!1,depthWrite:!1})}function Pd(i){return rr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ld(i){return rr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ug=256,Dd=256,Fg=512,yh=class{constructor(t){this._cubeMapGenerator=new Ul(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Pl(6/r),16),Ug),o=Math.min(2*a,Dd),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Fl(a,!1,!1),n.texture.minFilter=$e);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Og());let h=this._blurMaterial.uniforms;return h.envMap.value=f.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(f.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ti||t.mapping===Vi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Pl(s),Dd),Fg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Og(){return rr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ut={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},ui={basic:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:pn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:pn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new zt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:pn([Ut.points,Ut.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:pn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:pn([Ut.common,Ut.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:pn([Ut.sprite,Ut.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:pn([Ut.common,Ut.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:pn([Ut.lights,Ut.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};ui.physical={uniforms:pn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var Dl={r:0,b:0,g:0},Bg=new Se,Qd=new ue;Qd.set(-1,0,0,0,1,0,0,0,1);function zg(i,t,e,n,s,r){let a=new zt(0),o=s===!0?0:1,l,c,u=null,f=0,h=null,d=new WeakMap,p=null;function _(S){let E=S.isScene===!0?S.background:null;if(E&&E.isTexture){let x=E.mapping;(x===Ti||x===Vi||x===ra||x===aa)&&S.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=g(S):E=t.get(E)}return E}function g(S){let E=S.background,x=d.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(S,x));let b=S.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==b){let R=E.image;if(!(R&&(E.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new yh(i)),x.renderTarget=p.fromTexture(E,b,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=b}return x.renderTarget.texture}function m(S){let E=!1,x=_(S);x===null?M(a,o):x&&x.isColor&&(M(x,1),E=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(S,E){let x=_(E);x&&x.isCubeTexture?(c===void 0&&(c=new de(new ai(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:ps(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Bg.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qd),c.material.toneMapped=Me.getTransfer(x.colorSpace)!==Ie,(u!==x||f!==x.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new de(new On(2,2),new nn({name:"BackgroundMaterial",uniforms:ps(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=Me.getTransfer(x.colorSpace)!==Ie,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,h=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function M(S,E){S.getRGB(Dl,ph(i)),e.buffers.color.setClear(Dl.r,Dl.g,Dl.b,E,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(S,E=1){a.set(S),o=E,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,M(a,o)},render:m,addToRenderList:y,dispose:v}}function kg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(I,D,U,z,N){let L=!1,F=f(I,z,U,D);r!==F&&(r=F,c(r.object)),L=d(I,z,U,N),L&&p(I,z,U,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,v(I,D,U,z),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function u(I){return i.deleteVertexArray(I)}function f(I,D,U,z){let N=z.wireframe===!0,L=n[D.id];L===void 0&&(L={},n[D.id]=L);let F=I.isInstancedMesh===!0?I.id:0,W=L[F];W===void 0&&(W={},L[F]=W);let k=W[U.id];k===void 0&&(k={},W[U.id]=k);let Y=k[N];return Y===void 0&&(Y=h(l()),k[N]=Y),Y}function h(I){let D=[],U=[],z=[];for(let N=0;N<e;N++)D[N]=0,U[N]=0,z[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:U,attributeDivisors:z,object:I,attributes:{},index:null}}function d(I,D,U,z){let N=r.attributes,L=D.attributes,F=0,W=U.getAttributes();for(let k in W)if(W[k].location>=0){let st=N[k],mt=L[k];if(mt===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(mt=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(mt=I.instanceColor)),st===void 0||st.attribute!==mt||mt&&st.data!==mt.data)return!0;F++}return r.attributesNum!==F||r.index!==z}function p(I,D,U,z){let N={},L=D.attributes,F=0,W=U.getAttributes();for(let k in W)if(W[k].location>=0){let st=L[k];st===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(st=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(st=I.instanceColor));let mt={};mt.attribute=st,st&&st.data&&(mt.data=st.data),N[k]=mt,F++}r.attributes=N,r.attributesNum=F,r.index=z}function _(){let I=r.newAttributes;for(let D=0,U=I.length;D<U;D++)I[D]=0}function g(I){m(I,0)}function m(I,D){let U=r.newAttributes,z=r.enabledAttributes,N=r.attributeDivisors;U[I]=1,z[I]===0&&(i.enableVertexAttribArray(I),z[I]=1),N[I]!==D&&(i.vertexAttribDivisor(I,D),N[I]=D)}function y(){let I=r.newAttributes,D=r.enabledAttributes;for(let U=0,z=D.length;U<z;U++)D[U]!==I[U]&&(i.disableVertexAttribArray(U),D[U]=0)}function M(I,D,U,z,N,L,F){F===!0?i.vertexAttribIPointer(I,D,U,N,L):i.vertexAttribPointer(I,D,U,z,N,L)}function v(I,D,U,z){_();let N=z.attributes,L=U.getAttributes(),F=D.defaultAttributeValues;for(let W in L){let k=L[W];if(k.location>=0){let Y=N[W];if(Y===void 0&&(W==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),W==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor)),Y!==void 0){let st=Y.normalized,mt=Y.itemSize,bt=t.get(Y);if(bt===void 0)continue;let O=bt.buffer,nt=bt.type,it=bt.bytesPerElement,gt=nt===i.INT||nt===i.UNSIGNED_INT||Y.gpuType===Zo;if(Y.isInterleavedBufferAttribute){let rt=Y.data,At=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,Qt=Y.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let ot=0;ot<k.locationSize;ot++)m(k.location+ot,rt.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let ot=0;ot<k.locationSize;ot++)g(k.location+ot);i.bindBuffer(i.ARRAY_BUFFER,O);for(let ot=0;ot<k.locationSize;ot++)M(k.location+ot,mt/k.locationSize,nt,st,At*it,(Qt+mt/k.locationSize*ot)*it,gt)}else{if(Y.isInstancedBufferAttribute){for(let rt=0;rt<k.locationSize;rt++)m(k.location+rt,Y.meshPerAttribute);I.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let rt=0;rt<k.locationSize;rt++)g(k.location+rt);i.bindBuffer(i.ARRAY_BUFFER,O);for(let rt=0;rt<k.locationSize;rt++)M(k.location+rt,mt/k.locationSize,nt,st,mt*it,mt/k.locationSize*rt*it,gt)}}else if(F!==void 0){let st=F[W];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(k.location,st);break;case 3:i.vertexAttrib3fv(k.location,st);break;case 4:i.vertexAttrib4fv(k.location,st);break;default:i.vertexAttrib1fv(k.location,st)}}}}y()}function S(){R();for(let I in n){let D=n[I];for(let U in D){let z=D[U];for(let N in z){let L=z[N];for(let F in L)u(L[F].object),delete L[F];delete z[N]}}delete n[I]}}function E(I){if(n[I.id]===void 0)return;let D=n[I.id];for(let U in D){let z=D[U];for(let N in z){let L=z[N];for(let F in L)u(L[F].object),delete L[F];delete z[N]}}delete n[I.id]}function x(I){for(let D in n){let U=n[D];for(let z in U){let N=U[z];if(N[I.id]===void 0)continue;let L=N[I.id];for(let F in L)u(L[F].object),delete L[F];delete N[I.id]}}}function b(I){for(let D in n){let U=n[D],z=I.isInstancedMesh===!0?I.id:0,N=U[z];if(N!==void 0){for(let L in N){let F=N[L];for(let W in F)u(F[W].object),delete F[W];delete N[L]}delete U[z],Object.keys(U).length===0&&delete n[D]}}}function R(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function Hg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let d=0;d<u;d++)h+=c[d];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Gg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Kn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let b=x===Cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Sn&&x!==Rn&&!b&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(le("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:S,samples:E}}function Vg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new wn,o=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let d=f.length!==0||h||n!==0||s;return s=h,n=f.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=u(f,h,0)},this.setState=function(f,h,d){let p=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?u(null):c();else{let y=r?0:n,M=y*4,v=m.clippingState||null;l.value=v,v=u(p,h,M,d);for(let S=0;S!==M;++S)v[S]=e[S];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,h,d,p){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let m=d+_*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,v=d;M!==_;++M,v+=4)a.copy(f[M]).applyMatrix4(y,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Nd=256,Wg=3,Xg=20,tf=256,ef=16,qg=3,Yg=new q,Zg=new zt,sr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ul(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Yg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,h=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Zg));let g=new Qs(n,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=f,l.autoClearColor=h,l.autoClearDepth=d,l.autoClearStencil=p,t.background=_,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Nd,Pl(t))}_fromTexture(t,e){t.mapping===Ti||t.mapping===Vi?this._setSize(t.image.length===0?Nd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Fl(t,!1,!1),n=Math.log2(t)-Wg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Jg(),this._integrationMaterial=$g());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ef);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-qg)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(tf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Kg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Jg(){return rr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tf}u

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
	`)}function $g(){return rr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ef}},`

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
	`)}function Kg(){return rr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xg}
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
	`)}function jg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===ra||d===aa)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let _=new ga(p.height);return _.fromEquirectangularTexture(i,h),t.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,p=d===ra||d===aa,_=d===Ti||d===Vi;if(p||_){let g=e.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new sr(i)),g=p?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let y=h.image;return p&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new sr(i)),g=p?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,d){return d===ra?h.mapping=Ti:d===aa&&(h.mapping=Vi),h}function l(h){let d=0,p=6;for(let _=0;_<p;_++)h[_]!==void 0&&d++;return d===p}function c(h){let d=h.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(h){let d=h.target;d.removeEventListener("dispose",u);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Qg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Fn("WebGLRenderer: "+n+" extension not supported."),s}}}function tx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function u(p){let _=p.attributes;for(let g in _)t.update(_[g],i.ARRAY_BUFFER)}function f(p){let _=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let y=_!==null?_.count:g.count-1,M=g.count>=65535?Fr:Ur,v=new M(Math.ceil(y/3)*6,1),S=v.array;if(_!==null){let x=_.array;m=_.version;for(let b=0,R=0;b<y;b+=3){let w=x[b+0],I=x[b+1],D=x[b+2];S[R++]=w,S[R++]=I,S[R++]=I,S[R++]=D,S[R++]=D,S[R++]=w}}else{m=g.version;for(let x=0,b=0;x<y;x+=3){let R=x+0,w=x+1,I=x+2;S[b++]=R,S[b++]=w,S[b++]=w,S[b++]=I,S[b++]=I,S[b++]=R}}v.version=m;let E=r.get(p);E&&t.remove(E),r.set(p,v)}function h(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&f(p)}else f(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:d}}function ex(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,h){i.drawElements(n,h,r,f*a),e.update(h,n,1)}function c(f,h,d){d!==0&&(i.drawElementsInstanced(n,h,r,f*a,d),e.update(h,n,d))}function u(f,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,f,0,d);let _=0;for(let g=0;g<d;g++)_+=h[g];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function nx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ie("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ix(i,t,e){let n=new WeakMap,s=new Pe;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==f){let R=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",R)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let v=o.attributes.position.count*M,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*S*4*f),x=new Lr(E,v,S,f);x.type=Rn,x.needsUpdate=!0;let b=M*4;for(let w=0;w<f;w++){let I=g[w],D=m[w],U=y[w],z=v*S*4*w;for(let N=0;N<I.count;N++){let L=N*b;d===!0&&(s.fromBufferAttribute(I,N),E[z+L+0]=s.x,E[z+L+1]=s.y,E[z+L+2]=s.z,E[z+L+3]=0),p===!0&&(s.fromBufferAttribute(D,N),E[z+L+4]=s.x,E[z+L+5]=s.y,E[z+L+6]=s.z,E[z+L+7]=0),_===!0&&(s.fromBufferAttribute(U,N),E[z+L+8]=s.x,E[z+L+9]=s.y,E[z+L+10]=s.z,E[z+L+11]=U.itemSize===4?s.w:1)}}h={count:f,texture:x,size:new vt(v,S)},n.set(o,h),o.addEventListener("dispose",R)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function sx(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,f=c.geometry,h=t.get(c,f);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var rx={[Zc]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[$c]:"CINEON_TONE_MAPPING",[Kc]:"ACES_FILMIC_TONE_MAPPING",[jc]:"AGX_TONE_MAPPING",[Qc]:"NEUTRAL_TONE_MAPPING",[sa]:"CUSTOM_TONE_MAPPING"};function ax(i,t,e,n,s,r){let a=new _n(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ae;u.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new he([0,2,0,0,2,0],2));let f=new Io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new de(u,f),d=new na(-1,1,1,-1,0,1),p=null,_=null,g=!1,m,y=null,M=[],v=!1,S=performance.now();this.setSize=function(E,x){a.setSize(E,x),o!==null&&o.setSize(E,x),l!==null&&l.setSize(E,x);for(let b=0;b<M.length;b++){let R=M[b];R.setSize&&R.setSize(E,x)}},this.setEffects=function(E){M=E,v=M.length>0&&M[0].isRenderPass===!0;let x=a.width,b=a.height;M.length>0&&o===null&&(o=new _n(x,b,{type:Cn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(x,b,{type:Cn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&M.some(w=>w.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Si(x,b),r===!0&&(c.format=ci,c.type=fs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let w=0;w<M.length;w++){let I=M[w];I.setSize&&I.setSize(x,b),R&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(E,x){if(g||E.toneMapping===Bn&&M.length===0)return!1;if(y=x,x!==null){let b=x.width,R=x.height;(a.width!==b||a.height!==R)&&this.setSize(b,R)}return v===!1&&E.setRenderTarget(a),m=E.toneMapping,E.toneMapping=Bn,!0},this.hasRenderPass=function(){return v},this.end=function(E){E.toneMapping=m,g=!0;let x=performance.now(),b=(x-S)/1e3;S=x;let R=a,w=o;for(let I=0;I<M.length;I++){let D=M[I];D.enabled!==!1&&(D.render(E,w,R,b),D.needsSwap!==!1&&(R=w,w=w===o?l:o))}if(p!==E.outputColorSpace||_!==E.toneMapping){p=E.outputColorSpace,_=E.toneMapping,f.defines={},Me.getTransfer(p)===Ie&&(f.defines.SRGB_TRANSFER="");let I=rx[_];I&&(f.defines[I]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,E.setRenderTarget(y),E.render(h,d),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var nf=new xn,sf=new Si(1,1),rf=new Gr(1),af=new Lr,of=new Mo,lf=new Hr,Ud=[],Fd=[],Od=new Float32Array(16),Bd=new Float32Array(9),zd=new Float32Array(4);function ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ud[s];if(r===void 0&&(r=new Float32Array(s),Ud[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Bl(i,t){let e=Fd[t];e===void 0&&(e=new Int32Array(t),Fd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ox(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;zd.set(n),i.uniformMatrix2fv(this.addr,!1,zd),je(e,n)}}function dx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Bd.set(n),i.uniformMatrix3fv(this.addr,!1,Bd),je(e,n)}}function fx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,n))return;Od.set(n),i.uniformMatrix4fv(this.addr,!1,Od),je(e,n)}}function px(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function xx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function _x(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function zl(i){return i.version===0&&(i.compareFunction=hh,i.needsUpdate=!0),i}function Sx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=zl(sf):r=nf,e.setTexture2D(t||r,s)}function bx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||of,s)}function Ex(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=zl(rf):r=lf,e.setTextureCube(t||r,s)}function wx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||af,s)}function Tx(i){switch(i){case 5126:return ox;case 35664:return lx;case 35665:return cx;case 35666:return hx;case 35674:return ux;case 35675:return dx;case 35676:return fx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return xx;case 5125:return _x;case 36294:return vx;case 36295:return yx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Ex;case 36289:case 36303:case 36311:case 36292:return wx}}function Ax(i,t){i.uniform1fv(this.addr,t)}function Rx(i,t){let e=ar(t,this.size,2);i.uniform2fv(this.addr,e)}function Cx(i,t){let e=ar(t,this.size,3);i.uniform3fv(this.addr,e)}function Ix(i,t){let e=ar(t,this.size,4);i.uniform4fv(this.addr,e)}function Px(i,t){let e=ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Lx(i,t){let e=ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Dx(i,t){let e=ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Nx(i,t){i.uniform1iv(this.addr,t)}function Ux(i,t){i.uniform2iv(this.addr,t)}function Fx(i,t){i.uniform3iv(this.addr,t)}function Ox(i,t){i.uniform4iv(this.addr,t)}function Bx(i,t){i.uniform1uiv(this.addr,t)}function zx(i,t){i.uniform2uiv(this.addr,t)}function kx(i,t){i.uniform3uiv(this.addr,t)}function Hx(i,t){i.uniform4uiv(this.addr,t)}function Gx(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=zl(sf):a=nf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Vx(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||of,r[a])}function Wx(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=zl(rf):a=lf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Xx(i,t,e){let n=this.cache,s=t.length,r=Bl(e,s);Ke(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||af,r[a])}function qx(i){switch(i){case 5126:return Ax;case 35664:return Rx;case 35665:return Cx;case 35666:return Ix;case 35674:return Px;case 35675:return Lx;case 35676:return Dx;case 5124:case 35670:return Nx;case 35667:case 35671:return Ux;case 35668:case 35672:return Fx;case 35669:case 35673:return Ox;case 5125:return Bx;case 36294:return zx;case 36295:return kx;case 36296:return Hx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Vx;case 35680:case 36300:case 36308:case 36293:return Wx;case 36289:case 36303:case 36311:case 36292:return Xx}}var Mh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Tx(e.type)}},Sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qx(e.type)}},bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},_h=/(\w+)(\])?(\[|\.)?/g;function kd(i,t){i.seq.push(t),i.map[t.id]=t}function Yx(i,t,e){let n=i.name,s=n.length;for(_h.lastIndex=0;;){let r=_h.exec(n),a=_h.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){kd(e,c===void 0?new Mh(o,i,t):new Sh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new bh(o),kd(e,f)),e=f}}}var ir=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Yx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Hd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Zx=37297,Jx=0;function $x(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Gd=new ue;function Kx(i){Me._getMatrix(Gd,Me.workingColorSpace,i);let t=`mat3( ${Gd.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case Cr:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return le("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Vd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+$x(i.getShaderSource(t),o)}else return r}function jx(i,t){let e=Kx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qx={[Zc]:"Linear",[Jc]:"Reinhard",[$c]:"Cineon",[Kc]:"ACESFilmic",[jc]:"AgX",[Qc]:"Neutral",[sa]:"Custom"};function t_(i,t){let e=Qx[t];return e===void 0?(le("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nl=new q;function e_(){Me.getLuminanceCoefficients(Nl);let i=Nl.x.toFixed(4),t=Nl.y.toFixed(4),e=Nl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function i_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function s_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ma(i){return i!==""}function Wd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var r_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(i){return i.replace(r_,a_)}function a_(i,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Eh(e)}var o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qd(i){return i.replace(o_,l_)}function l_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var c_={[hs]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function h_(i){return c_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var u_={[Vi]:"ENVMAP_MODE_REFRACTION"};function d_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":u_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var f_={[qo]:"ENVMAP_BLENDING_MULTIPLY",[rd]:"ENVMAP_BLENDING_MIX",[ad]:"ENVMAP_BLENDING_ADD"};function p_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":f_[i.combine]||"ENVMAP_BLENDING_NONE"}function m_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=h_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=d_(e),f=p_(e),h=n_(e),d=i_(r),p=s.createProgram(),_,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ma).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ma).join(`
`),g.length>0&&(g+=`
`)):(_=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),g=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?pe.tonemapping_pars_fragment:"",e.toneMapping!==Bn?t_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,jx("linearToOutputTexel",e.outputColorSpace),e_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ma).join(`
`)),a=Eh(a),a=Wd(a,e),a=Xd(a,e),o=Eh(o),o=Wd(o,e),o=Xd(o,e),a=qd(a),o=qd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+_+a,M=m+g+o,v=Hd(s,s.VERTEX_SHADER,y),S=Hd(s,s.FRAGMENT_SHADER,M);s.attachShader(p,v),s.attachShader(p,S),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(w){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(p)||"",D=s.getShaderInfoLog(v)||"",U=s.getShaderInfoLog(S)||"",z=I.trim(),N=D.trim(),L=U.trim(),F=!0,W=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,v,S);else{let k=Vd(s,v,"vertex"),Y=Vd(s,S,"fragment");ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+z+`
`+k+`
`+Y)}else z!==""?le("WebGLProgram: Program Info Log:",z):(N===""||L==="")&&(W=!1);W&&(w.diagnostics={runnable:F,programLog:z,vertexShader:{log:N,prefix:_},fragmentShader:{log:L,prefix:g}})}s.deleteShader(v),s.deleteShader(S),x=new ir(s,p),b=s_(s,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(p,Zx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=S,this}var g_=0,wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Th(t),e.set(t,n)),n}},Th=class{constructor(t){this.id=g_++,this.code=t,this.usedTimes=0}};function x_(i){return i===Wi||i===ua||i===da}function __(i,t,e,n,s,r){let a=new Dr,o=new wh,l=new Set,c=[],u=new Map,f=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,b,R,w,I,D){let U=w.fog,z=I.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,L=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,F=t.get(x.envMap||N,L),W=h[x.type],k=n.precision;x.precision!==null&&(k=n.getMaxPrecision(x.precision),k!==x.precision&&le("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let Y=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,st=Y!==void 0?Y.length:0,mt=0;z.morphAttributes.position!==void 0&&(mt=1),z.morphAttributes.normal!==void 0&&(mt=2),z.morphAttributes.color!==void 0&&(mt=3);let bt,O,nt,it;if(W){let Dt=ui[W];bt=Dt.vertexShader,O=Dt.fragmentShader}else{bt=x.vertexShader,O=x.fragmentShader;let Dt=o.getVertexShaderStage(x),ge=o.getFragmentShaderStage(x);o.update(x,Dt,ge),nt=Dt.id,it=ge.id}let gt=i.getRenderTarget(),rt=i.state.buffers.depth.getReversed(),At=I.isInstancedMesh===!0,Qt=I.isBatchedMesh===!0,ot=!!x.map,$=!!x.matcap,lt=!!F,J=lt&&F.isPMREMTexture===!0,X=!!x.aoMap,Z=!!x.lightMap,dt=!!x.bumpMap&&x.wireframe===!1,pt=!!x.normalMap,Ht=!!x.displacementMap,_t=!!x.emissiveMap,Ft=!!x.metalnessMap,Vt=!!x.roughnessMap,kt=x.anisotropy>0,H=x.clearcoat>0,ae=x.diffuseRoughness>0,jt=x.dispersion>0,be=x.retroreflectivity>0,St=x.iridescence>0,Ce=x.sheen>0,Kt=x.transmission>0,ee=kt&&!!x.anisotropyMap,P=H&&!!x.clearcoatMap,T=H&&!!x.clearcoatNormalMap,j=H&&!!x.clearcoatRoughnessMap,xt=ae&&!!x.diffuseRoughnessMap,ft=St&&!!x.iridescenceMap,wt=St&&!!x.iridescenceThicknessMap,Rt=Ce&&!!x.sheenColorMap,ht=Ce&&!!x.sheenRoughnessMap,ut=!!x.specularMap,Tt=!!x.specularColorMap,Gt=!!x.specularIntensityMap,B=Kt&&!!x.transmissionMap,ct=Kt&&!!x.thicknessMap,yt=!!x.gradientMap,Et=!!x.alphaMap,Pt=x.alphaTest>0,Lt=!!x.alphaHash,oe=!!x.extensions,Mt=Bn;x.toneMapped&&(gt===null||gt.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let me=J?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Yt={shaderID:W,shaderType:x.type,shaderName:x.name,vertexShader:bt,fragmentShader:O,defines:x.defines,customVertexShaderID:nt,customFragmentShaderID:it,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:Qt,batchingColor:Qt&&I._colorsTexture!==null,instancing:At,instancingColor:At&&I.instanceColor!==null,instancingMorph:At&&I.morphTexture!==null,outputColorSpace:gt===null?i.outputColorSpace:gt.isXRRenderTarget===!0?gt.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ot,matcap:$,envMap:lt,envMapMode:lt&&F.mapping,envMapPMREM:J,envMapMaxLod:J?me.length-1:null,envMapSize:J?me[0].width:null,aoMap:X,lightMap:Z,bumpMap:dt,normalMap:pt,displacementMap:Ht,emissiveMap:_t,normalMapObjectSpace:pt&&x.normalMapType===cd,normalMapTangentSpace:pt&&x.normalMapType===fa,packedNormalMap:pt&&x.normalMapType===fa&&x_(x.normalMap.format),metalnessMap:Ft,roughnessMap:Vt,anisotropy:kt,anisotropyMap:ee,clearcoat:H,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:j,diffuseRoughness:ae,diffuseRoughnessMap:xt,dispersion:jt,retroreflection:be,iridescence:St,iridescenceMap:ft,iridescenceThicknessMap:wt,sheen:Ce,sheenColorMap:Rt,sheenRoughnessMap:ht,specularMap:ut,specularColorMap:Tt,specularIntensityMap:Gt,transmission:Kt,transmissionMap:B,thicknessMap:ct,gradientMap:yt,opaque:x.transparent===!1&&x.blending===Gi&&x.alphaToCoverage===!1,alphaMap:Et,alphaTest:Pt,alphaHash:Lt,combine:x.combine,mapUv:ot&&d(x.map.channel),aoMapUv:X&&d(x.aoMap.channel),lightMapUv:Z&&d(x.lightMap.channel),bumpMapUv:dt&&d(x.bumpMap.channel),normalMapUv:pt&&d(x.normalMap.channel),displacementMapUv:Ht&&d(x.displacementMap.channel),emissiveMapUv:_t&&d(x.emissiveMap.channel),metalnessMapUv:Ft&&d(x.metalnessMap.channel),roughnessMapUv:Vt&&d(x.roughnessMap.channel),anisotropyMapUv:ee&&d(x.anisotropyMap.channel),clearcoatMapUv:P&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xt&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:ht&&d(x.sheenRoughnessMap.channel),specularMapUv:ut&&d(x.specularMap.channel),specularColorMapUv:Tt&&d(x.specularColorMap.channel),specularIntensityMapUv:Gt&&d(x.specularIntensityMap.channel),transmissionMapUv:B&&d(x.transmissionMap.channel),thicknessMapUv:ct&&d(x.thicknessMap.channel),alphaMapUv:Et&&d(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(pt||kt),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!z.attributes.uv&&(ot||Et),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&pt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:rt,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:mt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:D.filter(Dt=>Dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:ot&&x.map.isVideoTexture===!0&&Me.getTransfer(x.map.colorSpace)===Ie,decodeVideoTextureEmissive:_t&&x.emissiveMap.isVideoTexture===!0&&Me.getTransfer(x.emissiveMap.colorSpace)===Ie,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===We,flipSided:x.side===rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:oe&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&x.extensions.multiDraw===!0||Qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Yt.vertexUv1s=l.has(1),Yt.vertexUv2s=l.has(2),Yt.vertexUv3s=l.has(3),l.clear(),Yt}function _(x){let b=[];if(x.shaderID?b.push(x.shaderID):(b.push(x.customVertexShaderID),b.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)b.push(R),b.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(g(b,x),m(b,x)),b.push(x.customProgramCacheKey),b.join()}function g(x,b){x.push(b.precision),x.push(b.outputColorSpace),x.push(b.envMapMode),x.push(b.envMapPMREM),x.push(b.envMapMaxLod),x.push(b.envMapSize),x.push(b.mapUv),x.push(b.alphaMapUv),x.push(b.lightMapUv),x.push(b.aoMapUv),x.push(b.bumpMapUv),x.push(b.normalMapUv),x.push(b.displacementMapUv),x.push(b.emissiveMapUv),x.push(b.metalnessMapUv),x.push(b.roughnessMapUv),x.push(b.anisotropyMapUv),x.push(b.clearcoatMapUv),x.push(b.clearcoatNormalMapUv),x.push(b.clearcoatRoughnessMapUv),x.push(b.diffuseRoughnessMapUv),x.push(b.iridescenceMapUv),x.push(b.iridescenceThicknessMapUv),x.push(b.sheenColorMapUv),x.push(b.sheenRoughnessMapUv),x.push(b.specularMapUv),x.push(b.specularColorMapUv),x.push(b.specularIntensityMapUv),x.push(b.transmissionMapUv),x.push(b.thicknessMapUv),x.push(b.combine),x.push(b.fogExp2),x.push(b.sizeAttenuation),x.push(b.morphTargetsCount),x.push(b.numSunLights),x.push(b.numDirLights),x.push(b.numPointLights),x.push(b.numSpotLights),x.push(b.numSpotLightMaps),x.push(b.numHemiLights),x.push(b.numRectAreaLights),x.push(b.numSunLightShadows),x.push(b.numDirLightShadows),x.push(b.numPointLightShadows),x.push(b.numSpotLightShadows),x.push(b.numSpotLightShadowsWithMaps),x.push(b.numLightProbeGrids),x.push(b.shadowMapType),x.push(b.toneMapping),x.push(b.numClippingPlanes),x.push(b.numClipIntersection),x.push(b.depthPacking)}function m(x,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let b=h[x.type],R;if(b){let w=ui[b];R=Rd.clone(w.uniforms)}else R=x.uniforms;return R}function M(x,b){let R=u.get(b);return R!==void 0?++R.usedTimes:(R=new m_(i,b,x,s),c.push(R),u.set(b,R)),R}function v(x){if(--x.usedTimes===0){let b=c.indexOf(x);c[b]=c[c.length-1],c.pop(),u.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function E(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:E}}function v_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function y_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Zd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Jd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,p,_,g,m){let y=i[t];return y===void 0?(y={id:h.id,object:h,geometry:d,material:p,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:g,group:m},i[t]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=p,y.materialVariant=a(h),y.groupOrder=_,y.renderOrder=h.renderOrder,y.z=g,y.group=m),t++,y}function l(h,d,p,_,g,m,y){y.reversedDepth===!0&&(g=-g);let M=o(h,d,p,_,g,m);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):e.push(M)}function c(h,d,p,_,g,m){let y=o(h,d,p,_,g,m);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):e.unshift(y)}function u(h,d){e.length>1&&e.sort(h||y_),n.length>1&&n.sort(d||Zd),s.length>1&&s.sort(d||Zd)}function f(){for(let h=t,d=i.length;h<d;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:u}}function M_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Jd,i.set(n,[a])):s>=r.length?(a=new Jd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function S_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new zt};break;case"SpotLight":e={position:new q,direction:new q,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function b_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var E_=0;function w_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function T_(i){let t=new S_,e=b_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new q,r=new Se,a=new Se;function o(c){let u=0,f=0,h=0,d=0,p=0,_=0,g=0,m=0,y=0,M=0,v=0,S=0,E=0,x=0,b=0,R=0;c.sort(w_);for(let I=0,D=c.length;I<D;I++){let U=c[I],z=U.color,N=U.intensity,L=U.distance,F=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Wi?F=U.shadow.map.texture:F=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)u+=z.r*N,f+=z.g*N,h+=z.b*N;else if(U.isSunLight){let W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let k=U.shadow,Y=e.get(U);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[p]=Y,n.sunShadowMap[p]=F;let st=k.getViewportCount();for(let mt=0;mt<st;mt++)n.sunShadowMatrix[_+mt]=k.getMatrix(mt),n.sunShadowCascade[_+mt]=k._cascadeData[mt];_+=st,p++}n.sun[d]=W,d++}else if(U.isDirectionalLight){let W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let k=U.shadow,Y=e.get(U);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,n.directionalShadow[g]=Y,n.directionalShadowMap[g]=F,n.directionalShadowMatrix[g]=U.shadow.matrix,S++}n.directional[g]=W,g++}else if(U.isSpotLight){let W=t.get(U);W.position.setFromMatrixPosition(U.matrixWorld),W.color.copy(z).multiplyScalar(N),W.distance=L,W.coneCos=Math.cos(U.angle),W.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),W.decay=U.decay,n.spot[y]=W;let k=U.shadow;if(U.map&&(n.spotLightMap[b]=U.map,b++,k.updateMatrices(U),U.castShadow&&R++),n.spotLightMatrix[y]=k.matrix,U.castShadow){let Y=e.get(U);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,n.spotShadow[y]=Y,n.spotShadowMap[y]=F,x++}y++}else if(U.isRectAreaLight){let W=t.get(U);W.color.copy(z).multiplyScalar(N),W.halfWidth.set(U.width*.5,0,0),W.halfHeight.set(0,U.height*.5,0),n.rectArea[M]=W,M++}else if(U.isPointLight){let W=t.get(U);if(W.color.copy(U.color).multiplyScalar(U.intensity),W.distance=U.distance,W.decay=U.decay,U.castShadow){let k=U.shadow,Y=e.get(U);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,Y.shadowCameraNear=k.camera.near,Y.shadowCameraFar=k.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=U.shadow.matrix,E++}n.point[m]=W,m++}else if(U.isHemisphereLight){let W=t.get(U);W.skyColor.copy(U.color).multiplyScalar(N),W.groundColor.copy(U.groundColor).multiplyScalar(N),n.hemi[v]=W,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=h;let w=n.hash;(w.sunLength!==d||w.directionalLength!==g||w.pointLength!==m||w.spotLength!==y||w.rectAreaLength!==M||w.hemiLength!==v||w.numSunShadows!==p||w.numDirectionalShadows!==S||w.numPointShadows!==E||w.numSpotShadows!==x||w.numSpotMaps!==b)&&(n.sun.length=d,n.directional.length=g,n.spot.length=y,n.rectArea.length=M,n.point.length=m,n.hemi.length=v,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+b-R,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=R,w.sunLength=d,w.directionalLength=g,w.pointLength=m,w.spotLength=y,w.rectAreaLength=M,w.hemiLength=v,w.numSunShadows=p,w.numDirectionalShadows=S,w.numPointShadows=E,w.numSpotShadows=x,w.numSpotMaps=b,n.version=E_++)}function l(c,u){let f=0,h=0,d=0,p=0,_=0,g=0,m=u.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let v=c[y];if(v.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),f++}else if(v.isDirectionalLight){let S=n.directional[h];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),h++}else if(v.isSpotLight){let S=n.spot[p];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),p++}else if(v.isRectAreaLight){let S=n.rectArea[_];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function $d(i){let t=new T_(i),e=[],n=[],s=[];function r(f){u.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,h)=>f.priority-h.priority||f.id-h.id)}function c(f){t.setupView(e,f)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function A_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new $d(i),t.set(s,[o])):r>=a.length?(o=new $d(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var R_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,I_=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],P_=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Kd=new Se,pa=new q,vh=new q;function L_(i,t,e){let n=new Fi,s=new vt,r=new vt,a=new Pe,o=new Po,l=new Lo,c={},u=e.maxTextureSize,f={[li]:rn,[rn]:li,[We]:We},h=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:R_,fragmentShader:C_}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ae;p.setAttribute("position",new Ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new de(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hs;let m=this.type;this.render=function(E,x,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===Gu&&(le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hs);let R=i.getRenderTarget(),w=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(us),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let U=m!==this.type;U&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(N=>N.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,N=E.length;z<N;z++){let L=E[z],F=L.shadow;if(F===void 0){le("WebGLShadowMap:",L,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let W=F.getFrameExtents();s.multiply(W),r.copy(F.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,F.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,F.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=k,F.map===null||U===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===tr){if(L.isPointLight){le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new _n(s.x,s.y,{format:Wi,type:Cn,minFilter:$e,magFilter:$e,generateMipmaps:!1}),F.map.texture.name=L.name+".shadowMap",F.map.depthTexture=new Si(s.x,s.y,Rn),F.map.depthTexture.name=L.name+".shadowMapDepth",F.map.depthTexture.format=ii,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=ke,F.map.depthTexture.magFilter=ke}else L.isPointLight?(F.map=new ga(s.x),F.map.depthTexture=new Gr(s.x,$n)):(F.map=new _n(s.x,s.y),F.map.depthTexture=new Si(s.x,s.y,$n)),F.map.depthTexture.name=L.name+".shadowMap",F.map.depthTexture.format=ii,this.type===hs?(F.map.depthTexture.compareFunction=k?ch:lh,F.map.depthTexture.minFilter=$e,F.map.depthTexture.magFilter=$e):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=ke,F.map.depthTexture.magFilter=ke);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let Y=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();L.isPointLight!==!0&&F.updateMatrices(L,b);let st=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let mt=0;mt<Y;mt++){let bt=F.getCamera(mt);if(L.isPointLight){let O=F.camera,nt=F.matrix,it=L.distance||O.far;it!==O.far&&(O.far=it,O.updateProjectionMatrix()),pa.setFromMatrixPosition(L.matrixWorld),O.position.copy(pa),vh.copy(O.position),vh.add(I_[mt]),O.up.copy(P_[mt]),O.lookAt(vh),O.updateMatrixWorld(),nt.makeTranslation(-pa.x,-pa.y,-pa.z),Kd.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Kd,O.coordinateSystem,O.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,mt),i.clear();else{mt===0&&(i.setRenderTarget(F.map),i.clear());let O=F.getViewport(mt);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),D.viewport(a)}n=F.getFrustum(mt),v(x,b,bt,L,st,this.type)}F.isPointLightShadow!==!0&&this.type===tr&&y(F,b),F.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(R,w,I)};function y(E,x){let b=t.update(_);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new _n(s.x,s.y,{format:Wi,type:Cn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,b,h,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,b,d,_,null)}function M(E,x,b,R){let w=null,I=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(I!==void 0)w=I;else if(w=b.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let D=w.uuid,U=x.uuid,z=c[D];z===void 0&&(z={},c[D]=z);let N=z[U];N===void 0&&(N=w.clone(),z[U]=N,x.addEventListener("dispose",S)),w=N}if(w.visible=x.visible,w.wireframe=x.wireframe,R===tr?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:f[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let D=i.properties.get(w);D.light=b}return w}function v(E,x,b,R,w,I){if(E.visible===!1)return;if(E.layers.test(w)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&I===tr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let z=t.update(E),N=E.material;if(Array.isArray(N)){let L=z.groups;for(let F=0,W=L.length;F<W;F++){let k=L[F],Y=N[k.materialIndex];if(Y&&Y.visible){let st=M(E,Y,R,I);E.onBeforeShadow(i,E,x,b,z,st,k),i.renderBufferDirect(b,null,z,st,E,k),E.onAfterShadow(i,E,x,b,z,st,k)}}}else if(N.visible){let L=M(E,N,R,I);E.onBeforeShadow(i,E,x,b,z,L,null),i.renderBufferDirect(b,null,z,L,E,null),E.onAfterShadow(i,E,x,b,z,L,null)}}let U=E.children;for(let z=0,N=U.length;z<N;z++)v(U[z],x,b,R,w,I)}function S(E){E.target.removeEventListener("dispose",S);for(let b in c){let R=c[b],w=E.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function D_(i,t){function e(){let B=!1,ct=new Pe,yt=null,Et=new Pe(0,0,0,0);return{setMask:function(Pt){yt!==Pt&&!B&&(i.colorMask(Pt,Pt,Pt,Pt),yt=Pt)},setLocked:function(Pt){B=Pt},setClear:function(Pt,Lt,oe,Mt,me){me===!0&&(Pt*=Mt,Lt*=Mt,oe*=Mt),ct.set(Pt,Lt,oe,Mt),Et.equals(ct)===!1&&(i.clearColor(Pt,Lt,oe,Mt),Et.copy(ct))},reset:function(){B=!1,yt=null,Et.set(-1,0,0,0)}}}function n(){let B=!1,ct=!1,yt=null,Et=null,Pt=null;return{setReversed:function(Lt){if(ct!==Lt){let oe=t.get("EXT_clip_control");Lt?oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.ZERO_TO_ONE_EXT):oe.clipControlEXT(oe.LOWER_LEFT_EXT,oe.NEGATIVE_ONE_TO_ONE_EXT),ct=Lt;let Mt=Pt;Pt=null,this.setClear(Mt)}},getReversed:function(){return ct},setTest:function(Lt){Lt?rt(i.DEPTH_TEST):At(i.DEPTH_TEST)},setMask:function(Lt){yt!==Lt&&!B&&(i.depthMask(Lt),yt=Lt)},setFunc:function(Lt){if(ct&&(Lt=vd[Lt]),Et!==Lt){switch(Lt){case lo:i.depthFunc(i.NEVER);break;case co:i.depthFunc(i.ALWAYS);break;case ho:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case uo:i.depthFunc(i.EQUAL);break;case fo:i.depthFunc(i.GEQUAL);break;case po:i.depthFunc(i.GREATER);break;case mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=Lt}},setLocked:function(Lt){B=Lt},setClear:function(Lt){Pt!==Lt&&(Pt=Lt,ct&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){B=!1,yt=null,Et=null,Pt=null,ct=!1}}}function s(){let B=!1,ct=null,yt=null,Et=null,Pt=null,Lt=null,oe=null,Mt=null,me=null;return{setTest:function(Yt){B||(Yt?rt(i.STENCIL_TEST):At(i.STENCIL_TEST))},setMask:function(Yt){ct!==Yt&&!B&&(i.stencilMask(Yt),ct=Yt)},setFunc:function(Yt,Dt,ge){(yt!==Yt||Et!==Dt||Pt!==ge)&&(i.stencilFunc(Yt,Dt,ge),yt=Yt,Et=Dt,Pt=ge)},setOp:function(Yt,Dt,ge){(Lt!==Yt||oe!==Dt||Mt!==ge)&&(i.stencilOp(Yt,Dt,ge),Lt=Yt,oe=Dt,Mt=ge)},setLocked:function(Yt){B=Yt},setClear:function(Yt){me!==Yt&&(i.clearStencil(Yt),me=Yt)},reset:function(){B=!1,ct=null,yt=null,Et=null,Pt=null,Lt=null,oe=null,Mt=null,me=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},f={},h={},d=new WeakMap,p=[],_=null,g=!1,m=null,y=null,M=null,v=null,S=null,E=null,x=null,b=new zt(0,0,0),R=0,w=!1,I=null,D=null,U=null,z=null,N=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,W=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(k)[1]),F=W>=1):k.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),F=W>=2);let Y=null,st={},mt=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),O=new Pe().fromArray(mt),nt=new Pe().fromArray(bt);function it(B,ct,yt,Et){let Pt=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(B,Lt),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let oe=0;oe<yt;oe++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(ct+oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return Lt}let gt={};gt[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),gt[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),gt[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(i.DEPTH_TEST),a.setFunc(Bs),pt(!1),Ht(Wc),rt(i.CULL_FACE),Z(us);function rt(B){u[B]!==!0&&(i.enable(B),u[B]=!0)}function At(B){u[B]!==!1&&(i.disable(B),u[B]=!1)}function Qt(B,ct){return B===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===ct&&h[i.READ_FRAMEBUFFER]===ct?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ct),h[i.DRAW_FRAMEBUFFER]=ct,h[i.READ_FRAMEBUFFER]=ct,!0):h[B]===ct?!1:(i.bindFramebuffer(B,ct),h[B]=ct,!0)}function ot(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),h[B]||null}function $(B,ct){let yt=p,Et=!1;if(B){yt=d.get(ct),yt===void 0&&(yt=[],d.set(ct,yt));let Pt=B.textures;if(yt.length!==Pt.length||yt[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,oe=Pt.length;Lt<oe;Lt++)yt[Lt]=i.COLOR_ATTACHMENT0+Lt;yt.length=Pt.length,Et=!0}}else yt[0]!==i.BACK&&(yt[0]=i.BACK,Et=!0);Et&&i.drawBuffers(yt)}function lt(B){return _!==B?(i.useProgram(B),_=B,!0):!1}let J={[ds]:i.FUNC_ADD,[Vu]:i.FUNC_SUBTRACT,[Wu]:i.FUNC_REVERSE_SUBTRACT};J[Xu]=i.MIN,J[qu]=i.MAX;let X={[Yu]:i.ZERO,[Xo]:i.ONE,[Zu]:i.SRC_COLOR,[Yc]:i.SRC_ALPHA,[td]:i.SRC_ALPHA_SATURATE,[ju]:i.DST_COLOR,[$u]:i.DST_ALPHA,[Ju]:i.ONE_MINUS_SRC_COLOR,[ia]:i.ONE_MINUS_SRC_ALPHA,[Qu]:i.ONE_MINUS_DST_COLOR,[Ku]:i.ONE_MINUS_DST_ALPHA,[ed]:i.CONSTANT_COLOR,[nd]:i.ONE_MINUS_CONSTANT_COLOR,[id]:i.CONSTANT_ALPHA,[sd]:i.ONE_MINUS_CONSTANT_ALPHA};function Z(B,ct,yt,Et,Pt,Lt,oe,Mt,me,Yt){if(B===us){g===!0&&(At(i.BLEND),g=!1);return}if(g===!1&&(rt(i.BLEND),g=!0),B!==Wo){if(B!==m||Yt!==w){if((y!==ds||S!==ds)&&(i.blendEquation(i.FUNC_ADD),y=ds,S=ds),Yt)switch(B){case Gi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zn:i.blendFunc(i.ONE,i.ONE);break;case Xc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ie("WebGLState: Invalid blending: ",B);break}else switch(B){case Gi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xc:ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ie("WebGLState: Invalid blending: ",B);break}M=null,v=null,E=null,x=null,b.set(0,0,0),R=0,m=B,w=Yt}return}Pt=Pt||ct,Lt=Lt||yt,oe=oe||Et,(ct!==y||Pt!==S)&&(i.blendEquationSeparate(J[ct],J[Pt]),y=ct,S=Pt),(yt!==M||Et!==v||Lt!==E||oe!==x)&&(i.blendFuncSeparate(X[yt],X[Et],X[Lt],X[oe]),M=yt,v=Et,E=Lt,x=oe),(Mt.equals(b)===!1||me!==R)&&(i.blendColor(Mt.r,Mt.g,Mt.b,me),b.copy(Mt),R=me),m=B,w=!1}function dt(B,ct){B.side===We?At(i.CULL_FACE):rt(i.CULL_FACE);let yt=B.side===rn;ct&&(yt=!yt),pt(yt),B.blending===Gi&&B.transparent===!1?Z(us):Z(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Et=B.stencilWrite;o.setTest(Et),Et&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Ft(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):At(i.SAMPLE_ALPHA_TO_COVERAGE)}function pt(B){I!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),I=B)}function Ht(B){B!==ku?(rt(i.CULL_FACE),B!==D&&(B===Wc?i.cullFace(i.BACK):B===Hu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):At(i.CULL_FACE),D=B}function _t(B){B!==U&&(F&&i.lineWidth(B),U=B)}function Ft(B,ct,yt){B?(rt(i.POLYGON_OFFSET_FILL),(z!==ct||N!==yt)&&(z=ct,N=yt,a.getReversed()&&(ct=-ct,yt=-yt),i.polygonOffset(ct,yt))):At(i.POLYGON_OFFSET_FILL)}function Vt(B){B?rt(i.SCISSOR_TEST):At(i.SCISSOR_TEST)}function kt(B){B===void 0&&(B=i.TEXTURE0+L-1),Y!==B&&(i.activeTexture(B),Y=B)}function H(B,ct,yt){yt===void 0&&(Y===null?yt=i.TEXTURE0+L-1:yt=Y);let Et=st[yt];Et===void 0&&(Et={type:void 0,texture:void 0},st[yt]=Et),(Et.type!==B||Et.texture!==ct)&&(Y!==yt&&(i.activeTexture(yt),Y=yt),i.bindTexture(B,ct||gt[B]),Et.type=B,Et.texture=ct)}function ae(){let B=st[Y];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function jt(){try{i.compressedTexImage2D(...arguments)}catch(B){ie("WebGLState:",B)}}function be(){try{i.compressedTexImage3D(...arguments)}catch(B){ie("WebGLState:",B)}}function St(){try{i.texSubImage2D(...arguments)}catch(B){ie("WebGLState:",B)}}function Ce(){try{i.texSubImage3D(...arguments)}catch(B){ie("WebGLState:",B)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){ie("WebGLState:",B)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(B){ie("WebGLState:",B)}}function P(){try{i.texStorage2D(...arguments)}catch(B){ie("WebGLState:",B)}}function T(){try{i.texStorage3D(...arguments)}catch(B){ie("WebGLState:",B)}}function j(){try{i.texImage2D(...arguments)}catch(B){ie("WebGLState:",B)}}function xt(){try{i.texImage3D(...arguments)}catch(B){ie("WebGLState:",B)}}function ft(B){return f[B]!==void 0?f[B]:i.getParameter(B)}function wt(B,ct){f[B]!==ct&&(i.pixelStorei(B,ct),f[B]=ct)}function Rt(B){O.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),O.copy(B))}function ht(B){nt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),nt.copy(B))}function ut(B,ct){let yt=c.get(ct);yt===void 0&&(yt=new WeakMap,c.set(ct,yt));let Et=yt.get(B);Et===void 0&&(Et=i.getUniformBlockIndex(ct,B.name),i.uniformBlockBinding(ct,Et,Et),yt.set(B,Et))}function Tt(B,ct,yt){let Pt=c.get(ct).get(B);l[Pt]!==yt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pt,yt),l[Pt]=yt)}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},f={},Y=null,st={},h={},l={},d=new WeakMap,p=[],_=null,g=!1,m=null,y=null,M=null,v=null,S=null,E=null,x=null,b=new zt(0,0,0),R=0,w=!1,I=null,D=null,U=null,z=null,N=null,O.set(0,0,i.canvas.width,i.canvas.height),nt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:At,bindFramebuffer:Qt,getBoundFramebuffer:ot,drawBuffers:$,useProgram:lt,setBlending:Z,setMaterial:dt,setFlipSided:pt,setCullFace:Ht,setLineWidth:_t,setPolygonOffset:Ft,setScissorTest:Vt,activeTexture:kt,bindTexture:H,unbindTexture:ae,compressedTexImage2D:jt,compressedTexImage3D:be,texImage2D:j,texImage3D:xt,pixelStorei:wt,getParameter:ft,updateUBOMapping:ut,uniformBlockBinding:Tt,texStorage2D:P,texStorage3D:T,texSubImage2D:St,texSubImage3D:Ce,compressedTexSubImage2D:Kt,compressedTexSubImage3D:ee,scissor:Rt,viewport:ht,reset:Gt}}function N_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,u=new WeakMap,f=new Set,h,d=new WeakMap,p=new Set,_=new FinalizationRegistry(P=>p.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,T){return g?new OffscreenCanvas(P,T):Ir("canvas")}function y(P,T,j){let xt=1,ft=ee(P);if((ft.width>j||ft.height>j)&&(xt=j/Math.max(ft.width,ft.height)),xt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let wt=Math.floor(xt*ft.width),Rt=Math.floor(xt*ft.height);h===void 0&&(h=m(wt,Rt));let ht=T?m(wt,Rt):h;return ht.width=wt,ht.height=Rt,ht.getContext("2d").drawImage(P,0,0,wt,Rt),le("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+wt+"x"+Rt+")."),ht}else return"data"in P&&le("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),P;return P}function M(P){return P.type===Rn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function v(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(P,T,j,xt,ft,wt=!1){if(P!==null){if(i[P]!==void 0)return i[P];le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Rt;xt&&(Rt=t.get("EXT_texture_norm16"),Rt||le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=T;if(T===i.RED&&(j===i.FLOAT&&(ht=i.R32F),j===i.HALF_FLOAT&&(ht=i.R16F),j===i.UNSIGNED_BYTE&&(ht=i.R8),j===i.UNSIGNED_SHORT&&Rt&&(ht=Rt.R16_EXT),j===i.SHORT&&Rt&&(ht=Rt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(j===i.UNSIGNED_BYTE&&(ht=i.R8UI),j===i.UNSIGNED_SHORT&&(ht=i.R16UI),j===i.UNSIGNED_INT&&(ht=i.R32UI),j===i.BYTE&&(ht=i.R8I),j===i.SHORT&&(ht=i.R16I),j===i.INT&&(ht=i.R32I)),T===i.RG&&(j===i.FLOAT&&(ht=i.RG32F),j===i.HALF_FLOAT&&(ht=i.RG16F),j===i.UNSIGNED_BYTE&&(ht=i.RG8),j===i.UNSIGNED_SHORT&&Rt&&(ht=Rt.RG16_EXT),j===i.SHORT&&Rt&&(ht=Rt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(j===i.UNSIGNED_BYTE&&(ht=i.RG8UI),j===i.UNSIGNED_SHORT&&(ht=i.RG16UI),j===i.UNSIGNED_INT&&(ht=i.RG32UI),j===i.BYTE&&(ht=i.RG8I),j===i.SHORT&&(ht=i.RG16I),j===i.INT&&(ht=i.RG32I)),T===i.RGB_INTEGER&&(j===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),j===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),j===i.UNSIGNED_INT&&(ht=i.RGB32UI),j===i.BYTE&&(ht=i.RGB8I),j===i.SHORT&&(ht=i.RGB16I),j===i.INT&&(ht=i.RGB32I)),T===i.RGBA_INTEGER&&(j===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),j===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),j===i.UNSIGNED_INT&&(ht=i.RGBA32UI),j===i.BYTE&&(ht=i.RGBA8I),j===i.SHORT&&(ht=i.RGBA16I),j===i.INT&&(ht=i.RGBA32I)),T===i.RGB&&(j===i.UNSIGNED_SHORT&&Rt&&(ht=Rt.RGB16_EXT),j===i.SHORT&&Rt&&(ht=Rt.RGB16_SNORM_EXT),j===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),j===i.UNSIGNED_INT_10F_11F_11F_REV&&(ht=i.R11F_G11F_B10F)),T===i.RGBA){let ut=wt?Cr:Me.getTransfer(ft);j===i.FLOAT&&(ht=i.RGBA32F),j===i.HALF_FLOAT&&(ht=i.RGBA16F),j===i.UNSIGNED_BYTE&&(ht=ut===Ie?i.SRGB8_ALPHA8:i.RGBA8),j===i.UNSIGNED_SHORT&&Rt&&(ht=Rt.RGBA16_EXT),j===i.SHORT&&Rt&&(ht=Rt.RGBA16_SNORM_EXT),j===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),j===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function x(P,T){let j;return P?T===null||T===$n||T===fs?j=i.DEPTH24_STENCIL8:T===Rn?j=i.DEPTH32F_STENCIL8:T===er&&(j=i.DEPTH24_STENCIL8,le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===$n||T===fs?j=i.DEPTH_COMPONENT24:T===Rn?j=i.DEPTH_COMPONENT32F:T===er&&(j=i.DEPTH_COMPONENT16),j}function b(P,T){return M(P)===!0||P.isFramebufferTexture&&P.minFilter!==ke&&P.minFilter!==$e?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function R(P){let T=new WeakRef(P);n.get(P).__ref=T,p.add(T),_.register(P,T,T)}function w(P){let T=n.get(P).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function I(P){U(P.target)}function D(P){z(P.target)}function U(P){P.removeEventListener("dispose",I),w(P),L(P),P.isVideoTexture&&u.delete(P),P.isHTMLTexture&&f.delete(P)}function z(P){P.removeEventListener("dispose",D),w(P),W(P)}function N(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):U(T))}p.clear(),f.clear()}function L(P){let T=n.get(P);if(T.__webglInit===void 0)return;let j=P.source,xt=d.get(j);if(xt){let ft=xt[T.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&F(P),Object.keys(xt).length===0&&d.delete(j)}n.remove(P)}function F(P){let T=n.get(P);i.deleteTexture(T.__webglTexture);let j=P.source,xt=d.get(j);delete xt[T.__cacheKey],a.memory.textures--}function W(P){let T=n.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let j=P.depthTexture;if(j&&j.renderTarget===P&&U(j),P.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(T.__webglFramebuffer[ft]))for(let wt=0;wt<T.__webglFramebuffer[ft].length;wt++)i.deleteFramebuffer(T.__webglFramebuffer[ft][wt]);else i.deleteFramebuffer(T.__webglFramebuffer[ft]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ft])}else{if(Array.isArray(T.__webglFramebuffer))for(let ft=0;ft<T.__webglFramebuffer.length;ft++)i.deleteFramebuffer(T.__webglFramebuffer[ft]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ft=0;ft<T.__webglColorRenderbuffer.length;ft++)T.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ft]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let xt=P.textures;for(let ft=0,wt=xt.length;ft<wt;ft++){let Rt=n.get(xt[ft]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),a.memory.textures--),n.remove(xt[ft])}n.remove(P)}let k=0;function Y(){k=0}function st(){return k}function mt(P){k=P}function bt(){let P=k;return P>=s.maxTextures&&le("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,P}function O(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function nt(P,T){let j=n.get(P);if(P.isVideoTexture&&Ce(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&j.__version!==P.version){let xt=P.image;if(xt===null)le("WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)le("WebGLRenderer: Texture marked for update but image is incomplete");else{Z(j,P,T);return}}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,j.__webglTexture,i.TEXTURE0+T)}function it(P,T){let j=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){Z(j,P,T);return}else P.isExternalTexture&&(j.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,j.__webglTexture,i.TEXTURE0+T)}function gt(P,T){let j=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){Z(j,P,T);return}e.bindTexture(i.TEXTURE_3D,j.__webglTexture,i.TEXTURE0+T)}function rt(P,T){let j=n.get(P);if(P.version>0&&j.__version!==P.version){dt(j,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+T)}let At={[zs]:i.REPEAT,[vn]:i.CLAMP_TO_EDGE,[go]:i.MIRRORED_REPEAT},Qt={[ke]:i.NEAREST,[Yo]:i.NEAREST_MIPMAP_NEAREST,[eh]:i.NEAREST_MIPMAP_LINEAR,[$e]:i.LINEAR,[od]:i.LINEAR_MIPMAP_NEAREST,[Jn]:i.LINEAR_MIPMAP_LINEAR},ot={[ud]:i.NEVER,[hh]:i.ALWAYS,[dd]:i.LESS,[lh]:i.LEQUAL,[fd]:i.EQUAL,[ch]:i.GEQUAL,[pd]:i.GREATER,[md]:i.NOTEQUAL};function $(P,T){let j=T.magFilter,xt=T.minFilter;if(T.type===Rn&&T.format!==ii&&T.format!==ci&&t.has("OES_texture_float_linear")===!1&&((j!==ke||xt!==ke&&xt!==Yo)&&Fn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),j=ke,xt=xt!==ke&&xt!==$e&&T.mipmaps.length>0?Yo:ke),i.texParameteri(P,i.TEXTURE_WRAP_S,At[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,At[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,At[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,Qt[j]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,Qt[xt]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ot[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ke||T.minFilter!==eh&&T.minFilter!==Jn||T.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function lt(P,T){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",I),R(T));let xt=T.source,ft=d.get(xt);ft===void 0&&(ft={},d.set(xt,ft));let wt=O(T);if(wt!==P.__cacheKey){ft[wt]===void 0&&(ft[wt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,j=!0),ft[wt].usedTimes++;let Rt=ft[P.__cacheKey];Rt!==void 0&&(ft[P.__cacheKey].usedTimes--,Rt.usedTimes===0&&F(T)),P.__cacheKey=wt,P.__webglTexture=ft[wt].texture}return j}function J(P,T,j){return Math.floor(Math.floor(P/j)/T)}function X(P,T,j,xt){let wt=P.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,j,xt,T.data);else{wt.sort((Gt,B)=>Gt.start-B.start);let Rt=0;for(let Gt=1;Gt<wt.length;Gt++){let B=wt[Rt],ct=wt[Gt],yt=B.start+B.count,Et=J(ct.start,T.width,4),Pt=J(B.start,T.width,4);ct.start<=yt+1&&Et===Pt&&J(ct.start+ct.count-1,T.width,4)===Et?B.count=Math.max(B.count,ct.start+ct.count-B.start):(++Rt,wt[Rt]=ct)}wt.length=Rt+1;let ht=e.getParameter(i.UNPACK_ROW_LENGTH),ut=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let Gt=0,B=wt.length;Gt<B;Gt++){let ct=wt[Gt],yt=Math.floor(ct.start/4),Et=Math.ceil(ct.count/4),Pt=yt%T.width,Lt=Math.floor(yt/T.width),oe=Et,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,Pt,Lt,oe,Mt,j,xt,T.data)}P.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ht),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function Z(P,T,j){let xt=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(xt=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(xt=i.TEXTURE_3D);let ft=lt(P,T),wt=T.source;e.bindTexture(xt,P.__webglTexture,i.TEXTURE0+j);let Rt=n.get(wt);if(wt.version!==Rt.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+j),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Mt=Me.getPrimaries(Me.workingColorSpace),me=T.colorSpace===Ai?null:Me.getPrimaries(T.colorSpace),Yt=T.colorSpace===Ai||Mt===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ut=y(T.image,!1,s.maxTextureSize);ut=Kt(T,ut);let Tt=r.convert(T.format,T.colorSpace),Gt=r.convert(T.type),B=E(T.internalFormat,Tt,Gt,T.normalized,T.colorSpace,T.isVideoTexture);$(xt,T);let ct,yt=T.mipmaps,Et=T.isVideoTexture!==!0,Pt=Rt.__version===void 0||ft===!0,Lt=wt.dataReady,oe=b(T,ut);if(T.isDepthTexture)B=x(T.format===ci,T.type),Pt&&(Et?e.texStorage2D(i.TEXTURE_2D,1,B,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,B,ut.width,ut.height,0,Tt,Gt,null));else if(T.isDataTexture)if(yt.length>0){Et&&Pt&&e.texStorage2D(i.TEXTURE_2D,oe,B,yt[0].width,yt[0].height);for(let Mt=0,me=yt.length;Mt<me;Mt++)ct=yt[Mt],Et?Lt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ct.width,ct.height,Tt,Gt,ct.data):e.texImage2D(i.TEXTURE_2D,Mt,B,ct.width,ct.height,0,Tt,Gt,ct.data);T.generateMipmaps=!1}else Et?(Pt&&e.texStorage2D(i.TEXTURE_2D,oe,B,ut.width,ut.height),Lt&&X(T,ut,Tt,Gt)):e.texImage2D(i.TEXTURE_2D,0,B,ut.width,ut.height,0,Tt,Gt,ut.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Et&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,B,yt[0].width,yt[0].height,ut.depth);for(let Mt=0,me=yt.length;Mt<me;Mt++)if(ct=yt[Mt],T.format!==Kn)if(Tt!==null)if(Et){if(Lt)if(T.layerUpdates.size>0){let Yt=xh(ct.width,ct.height,T.format,T.type);for(let Dt of T.layerUpdates){let ge=ct.data.subarray(Dt*Yt/ct.data.BYTES_PER_ELEMENT,(Dt+1)*Yt/ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,Dt,ct.width,ct.height,1,Tt,ge)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,ct.width,ct.height,ut.depth,Tt,ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,B,ct.width,ct.height,ut.depth,0,ct.data,0,0);else le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,ct.width,ct.height,ut.depth,Tt,Gt,ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,B,ct.width,ct.height,ut.depth,0,Tt,Gt,ct.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Et&&Pt&&e.texStorage2D(i.TEXTURE_2D,oe,B,yt[0].width,yt[0].height);for(let Mt=0,me=yt.length;Mt<me;Mt++)ct=yt[Mt],T.format!==Kn?Tt!==null?Et?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,ct.width,ct.height,Tt,ct.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,B,ct.width,ct.height,0,ct.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?Lt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,ct.width,ct.height,Tt,Gt,ct.data):e.texImage2D(i.TEXTURE_2D,Mt,B,ct.width,ct.height,0,Tt,Gt,ct.data)}else if(T.isDataArrayTexture)if(Et){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,oe,B,ut.width,ut.height,ut.depth),Lt)if(T.layerUpdates.size>0){let Mt=xh(ut.width,ut.height,T.format,T.type);for(let me of T.layerUpdates){let Yt=ut.data.subarray(me*Mt/ut.data.BYTES_PER_ELEMENT,(me+1)*Mt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,me,ut.width,ut.height,1,Tt,Gt,Yt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Tt,Gt,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,ut.width,ut.height,ut.depth,0,Tt,Gt,ut.data);else if(T.isData3DTexture)Et?(Pt&&e.texStorage3D(i.TEXTURE_3D,oe,B,ut.width,ut.height,ut.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Tt,Gt,ut.data)):e.texImage3D(i.TEXTURE_3D,0,B,ut.width,ut.height,ut.depth,0,Tt,Gt,ut.data);else if(T.isFramebufferTexture){if(Pt)if(Et)e.texStorage2D(i.TEXTURE_2D,oe,B,ut.width,ut.height);else{let Mt=ut.width,me=ut.height;for(let Yt=0;Yt<oe;Yt++)e.texImage2D(i.TEXTURE_2D,Yt,B,Mt,me,0,Tt,Gt,null),Mt>>=1,me>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Mt=i.canvas;if(Mt.getAttribute("content")!=="drawable"&&Mt.setAttribute("content","drawable"),ut.hasAttribute("drawable")||ut.setAttribute("drawable",""),ut.parentNode!==Mt){Mt.appendChild(ut),f.add(T),Mt.onpaint=ge=>{let Xe=ge.changedElements;for(let zn of f)Xe.includes(zn.image)&&(zn.needsUpdate=!0)},Mt.requestPaint();return}let me;try{me=Mt.getElementImageDefaultSize(ut)}catch(ge){if(ge.name!=="InvalidStateError")throw ge;Mt.requestPaint();return}let Yt=Math.ceil(me.width),Dt=Math.ceil(me.height);if(Yt===0||Dt===0)return;(Pt||P.__width!==Yt||P.__height!==Dt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Yt,Dt,0,i.RGBA,i.UNSIGNED_BYTE,null),P.__width=Yt,P.__height=Dt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ut,{width:Yt,height:Dt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(yt.length>0){if(Et&&Pt){let Mt=ee(yt[0]);e.texStorage2D(i.TEXTURE_2D,oe,B,Mt.width,Mt.height)}for(let Mt=0,me=yt.length;Mt<me;Mt++)ct=yt[Mt],Et?Lt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Tt,Gt,ct):e.texImage2D(i.TEXTURE_2D,Mt,B,Tt,Gt,ct);T.generateMipmaps=!1}else if(Et){if(Pt){let Mt=ee(ut);e.texStorage2D(i.TEXTURE_2D,oe,B,Mt.width,Mt.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Gt,ut)}else e.texImage2D(i.TEXTURE_2D,0,B,Tt,Gt,ut);M(T)&&T.mipmapsAutoUpdate===!0&&v(xt),Rt.__version=wt.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function dt(P,T,j){if(T.image.length!==6)return;let xt=lt(P,T),ft=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+j);let wt=n.get(ft);if(ft.version!==wt.__version||xt===!0){e.activeTexture(i.TEXTURE0+j);let Rt=Me.getPrimaries(Me.workingColorSpace),ht=T.colorSpace===Ai?null:Me.getPrimaries(T.colorSpace),ut=T.colorSpace===Ai||Rt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Tt=T.isCompressedTexture||T.image[0].isCompressedTexture,Gt=T.image[0]&&T.image[0].isDataTexture,B=[];for(let Dt=0;Dt<6;Dt++)!Tt&&!Gt?B[Dt]=y(T.image[Dt],!0,s.maxCubemapSize):B[Dt]=Gt?T.image[Dt].image:T.image[Dt],B[Dt]=Kt(T,B[Dt]);let ct=B[0],yt=r.convert(T.format,T.colorSpace),Et=r.convert(T.type),Pt=E(T.internalFormat,yt,Et,T.normalized,T.colorSpace),Lt=T.isVideoTexture!==!0,oe=wt.__version===void 0||xt===!0,Mt=ft.dataReady,me=b(T,ct);$(i.TEXTURE_CUBE_MAP,T);let Yt;if(T.isDepthTexture){if(Pt=x(T.format===ci,T.type),oe)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pt,ct.width,ct.height);else for(let Dt=0;Dt<6;Dt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Pt,ct.width,ct.height,0,yt,Et,null)}else if(Tt){Lt&&oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,me,Pt,ct.width,ct.height);for(let Dt=0;Dt<6;Dt++){Yt=B[Dt].mipmaps;for(let ge=0;ge<Yt.length;ge++){let Xe=Yt[ge];T.format!==Kn?yt!==null?Lt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ge,0,0,Xe.width,Xe.height,yt,Xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ge,Pt,Xe.width,Xe.height,0,Xe.data):le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ge,0,0,Xe.width,Xe.height,yt,Et,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ge,Pt,Xe.width,Xe.height,0,yt,Et,Xe.data)}}}else{if(Yt=T.mipmaps,Lt&&oe){Yt.length>0&&me++;let Dt=ee(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,me,Pt,Dt.width,Dt.height)}for(let Dt=0;Dt<6;Dt++)if(Gt){Lt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,B[Dt].width,B[Dt].height,yt,Et,B[Dt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Pt,B[Dt].width,B[Dt].height,0,yt,Et,B[Dt].data);for(let ge=0;ge<Yt.length;ge++){let zn=Yt[ge].image[Dt].image;Lt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ge+1,0,0,zn.width,zn.height,yt,Et,zn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ge+1,Pt,zn.width,zn.height,0,yt,Et,zn.data)}}else{Lt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,0,0,yt,Et,B[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0,Pt,yt,Et,B[Dt]);for(let ge=0;ge<Yt.length;ge++){let Xe=Yt[ge];Lt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ge+1,0,0,yt,Et,Xe.image[Dt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,ge+1,Pt,yt,Et,Xe.image[Dt])}}}M(T)&&T.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),wt.__version=ft.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function pt(P,T,j,xt,ft,wt){let Rt=r.convert(j.format,j.colorSpace),ht=r.convert(j.type),ut=E(j.internalFormat,Rt,ht,j.normalized,j.colorSpace),Tt=n.get(T),Gt=n.get(j);if(Gt.__renderTarget=T,!Tt.__hasExternalTextures){let B=Math.max(1,T.width>>wt),ct=Math.max(1,T.height>>wt);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,wt,ut,B,ct,T.depth,0,Rt,ht,null):e.texImage2D(ft,wt,ut,B,ct,0,Rt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),St(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,ft,Gt.__webglTexture,0,be(T)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xt,ft,Gt.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(P,T,j){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){let xt=T.depthTexture,ft=xt&&xt.isDepthTexture?xt.type:null,wt=x(T.stencilBuffer,ft),Rt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;St(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(T),wt,T.width,T.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(T),wt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,wt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,P)}else{let xt=T.textures;for(let ft=0;ft<xt.length;ft++){let wt=xt[ft],Rt=r.convert(wt.format,wt.colorSpace),ht=r.convert(wt.type),ut=E(wt.internalFormat,Rt,ht,wt.normalized,wt.colorSpace);St(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,be(T),ut,T.width,T.height):j?i.renderbufferStorageMultisample(i.RENDERBUFFER,be(T),ut,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ut,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function _t(P,T,j){let xt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(T.depthTexture);ft.__renderTarget=T;let wt=xt?T.depthTexture.image[0]:T.depthTexture.image;(!ft.__webglTexture||wt.width!==T.width||wt.height!==T.height)&&(wt.width=T.width,wt.height=T.height,T.depthTexture.needsUpdate=!0),xt?rt(T.depthTexture,0):nt(T.depthTexture,0);let Rt=ft.__webglTexture,ht=be(T),ut=xt?i.TEXTURE_CUBE_MAP_POSITIVE_X+j:i.TEXTURE_2D,Tt=T.depthTexture.format===ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ii)St(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ut,Rt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ut,Rt,0);else if(T.depthTexture.format===ci)St(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ut,Rt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ut,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ft(P){let T=n.get(P),j=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let xt=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),xt){let ft=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,xt.removeEventListener("dispose",ft)};xt.addEventListener("dispose",ft),T.__depthDisposeCallback=ft}T.__boundDepthTexture=xt}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(j)for(let xt=0;xt<6;xt++)_t(T.__webglFramebuffer[xt],P,xt);else P.texture.mipmaps.length>0?_t(T.__webglFramebuffer[0],P,0):_t(T.__webglFramebuffer,P,0);else if(j){T.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[xt]),T.__webglDepthbuffer[xt]===void 0)T.__webglDepthbuffer[xt]=i.createRenderbuffer(),Ht(T.__webglDepthbuffer[xt],P,!1);else{let ft=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=T.__webglDepthbuffer[xt];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,wt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ht(T.__webglDepthbuffer,P,!1);else{let ft=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(P,T,j){let xt=n.get(P);T!==void 0&&pt(xt.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),j!==void 0&&Ft(P)}function kt(P){let T=P.texture,j=n.get(P),xt=n.get(T);P.addEventListener("dispose",D),R(P);let ft=P.textures,wt=P.isWebGLCubeRenderTarget===!0,Rt=ft.length>1;if(Rt||(xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture()),xt.__version=T.version,a.memory.textures++),wt){j.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(T.mipmaps.length>0){j.__webglFramebuffer[ht]=[];for(let ut=0;ut<T.mipmaps.length;ut++)j.__webglFramebuffer[ht][ut]=i.createFramebuffer()}else j.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(T.mipmaps.length>0){j.__webglFramebuffer=[];for(let ht=0;ht<T.mipmaps.length;ht++)j.__webglFramebuffer[ht]=i.createFramebuffer()}else j.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let ht=0,ut=ft.length;ht<ut;ht++){let Tt=n.get(ft[ht]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&St(P)===!1){j.__webglMultisampledFramebuffer=i.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ht=0;ht<ft.length;ht++){let ut=ft[ht];j.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,j.__webglColorRenderbuffer[ht]);let Tt=r.convert(ut.format,ut.colorSpace),Gt=r.convert(ut.type),B=E(ut.internalFormat,Tt,Gt,ut.normalized,ut.colorSpace,P.isXRRenderTarget===!0),ct=be(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,B,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,j.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=i.createRenderbuffer(),Ht(j.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,xt.__webglTexture),$(i.TEXTURE_CUBE_MAP,T);for(let ht=0;ht<6;ht++)if(T.mipmaps.length>0)for(let ut=0;ut<T.mipmaps.length;ut++)pt(j.__webglFramebuffer[ht][ut],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ut);else pt(j.__webglFramebuffer[ht],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);M(T)?v(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let ht=0,ut=ft.length;ht<ut;ht++){let Tt=ft[ht],Gt=n.get(Tt),B=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(B=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,Gt.__webglTexture),$(B,Tt),pt(j.__webglFramebuffer,P,Tt,i.COLOR_ATTACHMENT0+ht,B,0),M(Tt)&&v(B)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ht=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,xt.__webglTexture),$(ht,T),T.mipmaps.length>0)for(let ut=0;ut<T.mipmaps.length;ut++)pt(j.__webglFramebuffer[ut],P,T,i.COLOR_ATTACHMENT0,ht,ut);else pt(j.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,ht,0);M(T)?v(ht):T.mipmaps.length>0&&i.texParameteri(ht,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Ft(P)}function H(P){let T=P.textures;for(let j=0,xt=T.length;j<xt;j++){let ft=T[j];if(M(ft)&&ft.mipmapsAutoUpdate===!0){let wt=S(P),Rt=n.get(ft).__webglTexture;e.bindTexture(wt,Rt),v(wt),e.unbindTexture()}}}let ae=[];function jt(P){if(P.samples>0){if(St(P)===!1){let T=P.textures,j=P.width,xt=P.height,ft=i.COLOR_BUFFER_BIT,wt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(P),ht=T.length>1;if(ht)for(let Tt=0;Tt<T.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Tt=0;Tt<T.length;Tt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let Gt=n.get(T[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Gt,0)}i.blitFramebuffer(0,0,j,xt,0,0,j,xt,ft,i.NEAREST),l===!0&&(ae.length=0,ae.push(i.COLOR_ATTACHMENT0+Tt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&ae.push(wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let Tt=0;Tt<T.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let Gt=n.get(T[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,Gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function be(P){return Math.min(s.maxSamples,P.samples)}function St(P){let T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ce(P){let T=a.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function Kt(P,T){let j=P.colorSpace,xt=P.format,ft=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==Rr&&j!==Ai&&(Me.getTransfer(j)===Ie?(xt!==Kn||ft!==Sn)&&le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ie("WebGLTextures: Unsupported texture color space:",j)),T}function ee(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=bt,this.resetTextureUnits=Y,this.getTextureUnits=st,this.setTextureUnits=mt,this.setTexture2D=nt,this.setTexture2DArray=it,this.setTexture3D=gt,this.setTextureCube=rt,this.rebindTextures=Vt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=St,this.dispose=N}function U_(i,t){function e(n,s=Ai){let r,a=Me.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===Jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$o)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===rh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nh)return i.BYTE;if(n===ih)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===Zo)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===ah)return i.ALPHA;if(n===oh)return i.RGB;if(n===Kn)return i.RGBA;if(n===ii)return i.DEPTH_COMPONENT;if(n===ci)return i.DEPTH_STENCIL;if(n===Ko)return i.RED;if(n===jo)return i.RED_INTEGER;if(n===Wi)return i.RG;if(n===Qo)return i.RG_INTEGER;if(n===tl)return i.RGBA_INTEGER;if(n===oa||n===la||n===ca||n===ha)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===nl||n===il||n===sl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===rl||n===al||n===ol||n===ll||n===cl||n===ua||n===hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===rl||n===al)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ol)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ll)return r.COMPRESSED_R11_EAC;if(n===cl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ua)return r.COMPRESSED_RG11_EAC;if(n===hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===Sl||n===bl||n===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ul)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===dl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ml)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===xl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_l)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ml)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wl||n===Tl||n===Al)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===wl)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rl||n===Cl||n===da||n===Il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===da)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===fs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var F_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O_=`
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

}`,Ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new nn({vertexShader:F_,fragmentShader:O_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rh=class extends si{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,f=null,h=null,d=null,p=null,_=typeof XRWebGLBinding<"u",g=new Ah,m={},y=e.getContextAttributes(),M=null,v=null,S=[],E=[],x=new vt,b=null,R=null,w=new en;w.viewport=new Pe;let I=new en;I.viewport=new Pe;let D=[w,I],U=new Vo,z=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let nt=S[O];return nt===void 0&&(nt=new Vs,S[O]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(O){let nt=S[O];return nt===void 0&&(nt=new Vs,S[O]=nt),nt.getGripSpace()},this.getHand=function(O){let nt=S[O];return nt===void 0&&(nt=new Vs,S[O]=nt),nt.getHandSpace()};function L(O){let nt=E.indexOf(O.inputSource);if(nt===-1)return;let it=S[nt];it!==void 0&&(it.update(O.inputSource,O.frame,c||a),it.dispatchEvent({type:O.type,data:O.inputSource}))}function F(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",W);for(let O=0;O<S.length;O++){let nt=E[O];nt!==null&&(E[O]=null,S[O].disconnect(nt))}z=null,N=null,g.reset();for(let O in m)delete m[O];if(t.setRenderTarget(M),d=null,h=null,f=null,s=null,v=null,bt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(x.width,x.height,!1),R!==null){let O=R.camera;O.fov=R.fov,O.zoom=R.zoom,O.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",F),s.addEventListener("inputsourceschange",W),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,gt=null,rt=null;y.depth&&(rt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=y.stencil?ci:ii,gt=y.stencil?fs:$n);let At={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};f=this.getBinding(),h=f.createProjectionLayer(At),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),v=new _n(h.textureWidth,h.textureHeight,{format:Kn,type:Sn,depthTexture:new Si(h.textureWidth,h.textureHeight,gt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let it={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new _n(d.framebufferWidth,d.framebufferHeight,{format:Kn,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),bt.setContext(s),bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(O){for(let nt=0;nt<O.removed.length;nt++){let it=O.removed[nt],gt=E.indexOf(it);gt>=0&&(E[gt]=null,S[gt].disconnect(it))}for(let nt=0;nt<O.added.length;nt++){let it=O.added[nt],gt=E.indexOf(it);if(gt===-1){for(let At=0;At<S.length;At++)if(At>=E.length){E.push(it),gt=At;break}else if(E[At]===null){E[At]=it,gt=At;break}if(gt===-1)break}let rt=S[gt];rt&&rt.connect(it)}}function k(O,nt){nt===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(nt.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let nt=O.near,it=O.far;g.texture!==null&&(g.depthNear>0&&(nt=g.depthNear),g.depthFar>0&&(it=g.depthFar)),U.near=I.near=w.near=nt,U.far=I.far=w.far=it,(z!==U.near||N!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),z=U.near,N=U.far),U.layers.mask=O.layers.mask|6,w.layers.mask=U.layers.mask&-5,I.layers.mask=U.layers.mask&-3;let gt=O.parent,rt=U.cameras;k(U,gt);for(let At=0;At<rt.length;At++)k(rt[At],gt);U.projectionMatrix.copy(w.projectionMatrix),U.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&O.isPerspectiveCamera&&(R={camera:O,fov:O.fov,zoom:O.zoom}),Y(O,U,gt)};function Y(O,nt,it){it===null?O.matrix.copy(nt.matrixWorld):(O.matrix.copy(it.matrixWorld),O.matrix.invert(),O.matrix.multiply(nt.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(nt.projectionMatrix),O.projectionMatrixInverse.copy(nt.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=_o*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(O){l=O,h!==null&&(h.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(U)},this.getCameraTexture=function(O){return m[O]};let st=null;function mt(O,nt){if(u=nt.getViewerPose(c||a),p=nt,u!==null){let it=u.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let gt=!1;it.length!==U.cameras.length&&(U.cameras.length=0,gt=!0);for(let ot=0;ot<it.length;ot++){let $=it[ot],lt=null;if(d!==null)lt=d.getViewport($);else{let X=f.getViewSubImage(h,$);lt=X.viewport,ot===0&&(t.setRenderTargetTextures(v,X.colorTexture,X.depthStencilTexture),t.setRenderTarget(v))}let J=D[ot];J===void 0&&(J=new en,J.layers.enable(ot),J.viewport=new Pe,D[ot]=J),J.matrix.fromArray($.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray($.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(lt.x,lt.y,lt.width,lt.height),ot===0&&(U.matrix.copy(J.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),gt===!0&&U.cameras.push(J)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let ot=f.getDepthInformation(it[0]);ot&&ot.isValid&&ot.texture&&g.init(ot,s.renderState)}if(rt&&rt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let ot=0;ot<it.length;ot++){let $=it[ot].camera;if($){let lt=m[$];lt||(lt=new Vr,m[$]=lt);let J=f.getCameraImage($);lt.sourceTexture=J}}}}for(let it=0;it<S.length;it++){let gt=E[it],rt=S[it];gt!==null&&rt!==void 0&&rt.update(gt,nt,c||a)}st&&st(O,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),p=null}let bt=new jd;bt.setAnimationLoop(mt),this.setAnimationLoop=function(O){st=O},this.dispose=function(){}}},B_=new Se,cf=new ue;cf.set(-1,0,0,0,1,0,0,0,1);function z_(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,ph(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,y,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,y,M):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===rn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===rn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let y=t.get(m),M=y.envMap,v=y.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(B_.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(cf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,y,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*y,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,y){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===rn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let y=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function k_(i,t,e,n){let s={},r={};function a(y,M){let v=M.program;n.uniformBlockBinding(y,v,s[y.id])}function o(y,M){let v=s[y.id];v===void 0&&(p(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",g));let S=M.program;n.updateUBOMapping(y,S);let E=t.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let M=i.createBuffer(),v=y.__size,S=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,S),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],v=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,x=v.length;E<x;E++){let b=v[E];if(Array.isArray(b))for(let R=0,w=b.length;R<w;R++)u(b[R],E,R,S);else u(b,E,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,M,v,S){if(h(y,M,v,S)===!0){let E=y.__offset,x=y.value;if(Array.isArray(x)){let b=0;for(let R=0;R<x.length;R++){let w=x[R],I=_(w,!0);f(w,y.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function f(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function h(y,M,v,S){let E=y.value,x=M+"_"+v;if(Array.isArray(E)){S[x]===void 0&&(S[x]=[]);let b=S[x],R=!1;for(let w=0;w<E.length;w++)d(E[w],b,w)===!0&&(R=!0);return R}return d(E,S,x)}function d(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let S=M[v];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function p(y){let M=y.uniforms,v=0,S=16;for(let x=0,b=M.length;x<b;x++){let R=Array.isArray(M[x])?M[x]:[M[x]];for(let w=0,I=R.length;w<I;w++){let D=R[w],U=Array.isArray(D.value)?D.value:[D.value],z=Array.isArray(M[x])||Array.isArray(D.value),N=v;for(let F=0,W=U.length;F<W;F++){let k=U[F],Y=_(k,z),st=v%S,mt=st%Y.boundary,bt=st+mt;v+=mt,bt!==0&&S-bt<Y.storage&&(v+=S-bt),F===0&&(N=v),v+=Y.storage}let L=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new L((v-N)/Float32Array.BYTES_PER_ELEMENT),D.__offset=N}}let E=v%S;return E>0&&(v+=S-E),y.__size=v,y.__cache={},this}function _(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):le("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let M=y.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var H_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hi=null;function G_(){return hi===null&&(hi=new rs(H_,16,16,Wi,Cn),hi.name="DFG_LUT",hi.minFilter=$e,hi.magFilter=$e,hi.wrapS=vn,hi.wrapT=vn,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}var Ol=class{constructor(t={}){let{canvas:e=gd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Sn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=d,g=new Set([tl,Qo,jo]),m=new Set([Sn,$n,er,fs,Jo,$o]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,E=null,x=[],b=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,I=!1,D=null,U=null,z=null,N=null;this._outputColorSpace=Je;let L=0,F=0,W=null,k=-1,Y=null,st=new Pe,mt=new Pe,bt=null,O=new zt(0),nt=0,it=e.width,gt=e.height,rt=1,At=null,Qt=null,ot=new Pe(0,0,it,gt),$=new Pe(0,0,it,gt),lt=!1,J=new Fi,X=new bo,Z=!1,dt=!1,pt=new Se,Ht=new q,_t=new Pe,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function kt(){return W===null?rt:1}let H=n;function ae(A,V){return e.getContext(A,V)}let jt,be,St,Ce,Kt,ee,P,T,j,xt,ft,wt,Rt,ht,ut,Tt,Gt,B,ct,yt,Et,Pt,Lt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",me,!1),e.addEventListener("webglcontextrestored",Yt,!1),e.addEventListener("webglcontextcreationerror",Dt,!1),H===null){let V="webgl2";if(H=ae(V,A),H===null)throw ae(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(A){throw e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),ie("WebGLRenderer: "+A.message),A}function oe(){jt=new Qg(H),jt.init(),Et=new U_(H,jt),be=new Gg(H,jt,t,Et),St=new D_(H,jt),be.reversedDepthBuffer&&h&&St.buffers.depth.setReversed(!0),U=H.createFramebuffer(),z=H.createFramebuffer(),N=H.createFramebuffer(),Ce=new nx(H),Kt=new v_,ee=new N_(H,jt,St,Kt,be,Et,Ce),P=new jg(w),T=new em(H),Pt=new kg(H,T),j=new tx(H,T,Ce,Pt),xt=new sx(H,j,T,Pt,Ce),B=new ix(H,be,ee),ut=new Vg(Kt),ft=new __(w,P,jt,be,Pt,ut),wt=new z_(w,Kt),Rt=new M_,ht=new A_(jt),Gt=new zg(w,P,St,xt,p,l),Tt=new L_(w,xt,be),Lt=new k_(H,Ce,be,St),ct=new Hg(H,jt,Ce),yt=new ex(H,jt,Ce),Ce.programs=ft.programs,w.capabilities=be,w.extensions=jt,w.properties=Kt,w.renderLists=Rt,w.shadowMap=Tt,w.state=St,w.info=Ce}_!==Sn&&(R=new ax(_,e.width,e.height,o,s,r));let Mt=new Rh(w,H);this.xr=Mt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let A=jt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=jt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(A){A===void 0||A===rt||(rt=A,this.setSize(it,gt,!1))},this.getSize=function(A){return A.set(it,gt)},this.setSize=function(A,V,at=!0){if(Mt.isPresenting){le("WebGLRenderer: Can't change size while VR device is presenting.");return}it=A,gt=V,e.width=Math.floor(A*rt),e.height=Math.floor(V*rt),at===!0&&(e.style.width=A+"px",e.style.height=V+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(it*rt,gt*rt).floor()},this.setDrawingBufferSize=function(A,V,at){it=A,gt=V,rt=at,e.width=Math.floor(A*at),e.height=Math.floor(V*at),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(_===Sn){ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(st)},this.getViewport=function(A){return A.copy(ot)},this.setViewport=function(A,V,at,tt){A.isVector4?ot.set(A.x,A.y,A.z,A.w):ot.set(A,V,at,tt),St.viewport(st.copy(ot).multiplyScalar(kt()).round())},this.getScissor=function(A){return A.copy($)},this.setScissor=function(A,V,at,tt){A.isVector4?$.set(A.x,A.y,A.z,A.w):$.set(A,V,at,tt),St.scissor(mt.copy($).multiplyScalar(kt()).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(A){St.setScissorTest(lt=A)},this.setOpaqueSort=function(A){At=A},this.setTransparentSort=function(A){Qt=A},this.getClearColor=function(A){return A.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor(...arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,at=!0){let tt=0;if(A){let et=!1;if(W!==null){let Ct=W.texture.format;et=g.has(Ct)}if(et){let Ct=W.texture.type,Wt=m.has(Ct),It=Gt.getClearColor(),Bt=Gt.getClearAlpha(),te=It.r,ce=It.g,ye=It.b;Wt?(y[0]=te,y[1]=ce,y[2]=ye,y[3]=Bt,H.clearBufferuiv(H.COLOR,0,y)):(M[0]=te,M[1]=ce,M[2]=ye,M[3]=Bt,H.clearBufferiv(H.COLOR,0,M))}else tt|=H.COLOR_BUFFER_BIT}V&&(tt|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(tt|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&H.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",Yt,!1),e.removeEventListener("webglcontextcreationerror",Dt,!1),R!==null&&R.dispose(),Gt.dispose(),Rt.dispose(),ht.dispose(),ee.dispose(),Kt.dispose(),P.dispose(),xt.dispose(),j.dispose(),Pt.dispose(),Lt.dispose(),ft.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Xh),Mt.removeEventListener("sessionend",qh),$i.stop()};function me(A){A.preventDefault(),Pr("WebGLRenderer: Context Lost."),I=!0}function Yt(){Pr("WebGLRenderer: Context Restored."),I=!1;let A=Ce.autoReset,V=Tt.enabled,at=Tt.autoUpdate,tt=Tt.needsUpdate,et=Tt.type;oe(),Ce.autoReset=A,Tt.enabled=V,Tt.autoUpdate=at,Tt.needsUpdate=tt,Tt.type=et}function Dt(A){ie("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ge(A){let V=A.target;V.removeEventListener("dispose",ge),Xe(V)}function Xe(A){zn(A),Kt.remove(A)}function zn(A){let V=Kt.get(A).programs;V!==void 0&&(V.forEach(function(at){ft.releaseProgram(at)}),(A.isShaderMaterial||A.isNodeMaterial)&&ft.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,at,tt,et,Ct){V===null&&(V=Ft);let Wt=et.isMesh&&et.matrixWorld.determinantAffine()<0,It=Hf(A,V,at,tt,et);St.setMaterial(tt,Wt);let Bt=at.index,te=1;if(tt.wireframe===!0){if(Bt=j.getWireframeAttribute(at),Bt===void 0)return;te=2}let ce=at.drawRange,ye=at.attributes.position,qt=ce.start*te,ve=(ce.start+ce.count)*te;Ct!==null&&(qt=Math.max(qt,Ct.start*te),ve=Math.min(ve,(Ct.start+Ct.count)*te)),Bt!==null?(qt=Math.max(qt,0),ve=Math.min(ve,Bt.count)):ye!=null&&(qt=Math.max(qt,0),ve=Math.min(ve,ye.count));let Ge=ve-qt;if(Ge<0||Ge===1/0)return;Pt.setup(et,tt,It,at,Bt);let De,Le=ct;if(Bt!==null&&(De=T.get(Bt),Le=yt,Le.setIndex(De)),et.isMesh)tt.wireframe===!0?(St.setLineWidth(tt.wireframeLinewidth*kt()),Le.setMode(H.LINES)):Le.setMode(H.TRIANGLES);else if(et.isLine){let on=tt.linewidth;on===void 0&&(on=1),St.setLineWidth(on*kt()),et.isLineSegments?Le.setMode(H.LINES):et.isLineLoop?Le.setMode(H.LINE_LOOP):Le.setMode(H.LINE_STRIP)}else et.isPoints?Le.setMode(H.POINTS):et.isSprite&&Le.setMode(H.TRIANGLES);if(et.isBatchedMesh)if(jt.get("WEBGL_multi_draw"))Le.renderMultiDraw(et._multiDrawStarts,et._multiDrawCounts,et._multiDrawCount);else{let on=et._multiDrawStarts,Xt=et._multiDrawCounts,mn=et._multiDrawCount,Re=Bt?T.get(Bt).bytesPerElement:1,Ki=Kt.get(tt).currentProgram.getUniforms();for(let ln=0;ln<mn;ln++)Ki.setValue(H,"_gl_DrawID",ln),Le.render(on[ln]/Re,Xt[ln])}else if(et.isInstancedMesh)Le.renderInstances(qt,Ge,et.count);else if(at.isInstancedBufferGeometry){let on=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Xt=Math.min(at.instanceCount,on);Le.renderInstances(qt,Ge,Xt)}else Le.render(qt,Ge)};function Wh(A,V,at,tt){D!==null&&A.isNodeMaterial&&D.setObject(tt,A),Z===!0&&ut.setState(A,at,!1),A.transparent===!0&&A.side===We&&A.forceSinglePass===!1?(A.side=rn,A.needsUpdate=!0,pr(A,V,tt),A.side=li,A.needsUpdate=!0,pr(A,V,tt),A.side=We):pr(A,V,tt)}this.compile=function(A,V,at=null){at===null&&(at=A),D!==null&&D.renderStart(A,V,at),E=ht.get(at),E.init(V),b.push(E),at.traverseVisible(function(et){et.isLight&&et.layers.test(V.layers)&&(E.pushLight(et),et.castShadow&&E.pushShadow(et))}),A!==at&&A.traverseVisible(function(et){et.isLight&&et.layers.test(V.layers)&&(E.pushLight(et),et.castShadow&&E.pushShadow(et))}),E.setupLights(),D!==null&&D.updateLights(E.state.lightsArray),dt=this.localClippingEnabled,Z=ut.init(this.clippingPlanes,dt),Z===!0&&ut.setGlobalState(this.clippingPlanes,V),D!==null&&Tt.render(E.state.shadowsArray,at,V);let tt=new Set;return A.traverse(function(et){if(!(et.isMesh||et.isPoints||et.isLine||et.isSprite))return;let Ct=et.material;if(Ct)if(Array.isArray(Ct))for(let Wt=0;Wt<Ct.length;Wt++){let It=Ct[Wt];Wh(It,at,V,et),tt.add(It)}else Wh(Ct,at,V,et),tt.add(Ct)}),E=b.pop(),D!==null&&D.renderEnd(),tt},this.compileAsync=function(A,V,at=null){let tt=this.compile(A,V,at);return new Promise(et=>{function Ct(){if(tt.forEach(function(Wt){let Bt=Kt.get(Wt).currentProgram;(Bt===void 0||Bt.isReady())&&tt.delete(Wt)}),tt.size===0){et(A);return}setTimeout(Ct,10)}jt.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let ec=null;function zf(A){ec&&ec(A)}function Xh(){$i.stop()}function qh(){$i.start()}let $i=new jd;$i.setAnimationLoop(zf),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(A){ec=A,Mt.setAnimationLoop(A),A===null?$i.stop():$i.start()},Mt.addEventListener("sessionstart",Xh),Mt.addEventListener("sessionend",qh),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;D!==null&&D.renderStart(A,V);let at=Mt.enabled===!0&&Mt.isPresenting===!0,tt=R!==null&&(W===null||at)&&R.begin(w,W);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(V),V=Mt.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,V,W),E=ht.get(A,b.length),E.init(V),E.state.textureUnits=ee.getTextureUnits(),b.push(E),pt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?X.setFromArrayCamera(V):J.setFromProjectionMatrix(pt,Un,V.reversedDepth),dt=this.localClippingEnabled,Z=ut.init(this.clippingPlanes,dt),S=Rt.get(A,x.length),S.init(),x.push(S),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Wt=w.xr.getDepthSensingMesh();Wt!==null&&nc(Wt,V,-1/0,w.sortObjects)}nc(A,V,0,w.sortObjects),S.finish(),D!==null&&D.updateLights(E.state.lightsArray),w.sortObjects===!0&&S.sort(At,Qt),Vt=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Vt&&Gt.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),Z===!0&&ut.beginShadows();let et=E.state.shadowsArray;if(Tt.render(et,A,V),Z===!0&&ut.endShadows(),(tt&&R.hasRenderPass())===!1){let Wt=S.opaque,It=S.transmissive;if(E.setupLights(),V.isArrayCamera){let Bt=V.cameras;if(It.length>0)for(let te=0,ce=Bt.length;te<ce;te++){let ye=Bt[te];Zh(Wt,It,A,ye)}Vt&&Gt.render(A);for(let te=0,ce=Bt.length;te<ce;te++){let ye=Bt[te];Yh(S,A,ye,ye.viewport)}}else It.length>0&&Zh(Wt,It,A,V),Vt&&Gt.render(A),Yh(S,A,V)}W!==null&&F===0&&(ee.updateMultisampleRenderTarget(W),ee.updateRenderTargetMipmap(W)),tt&&R.end(w),A.isScene===!0&&A.onAfterRender(w,A,V),Pt.resetDefaultState(),k=-1,Y=null,b.pop(),b.length>0?(E=b[b.length-1],ee.setTextureUnits(E.state.textureUnits),Z===!0&&ut.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,D!==null&&D.renderEnd()};function nc(A,V,at,tt){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)at=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){let Wt=V.isArrayCamera?X:J;if(!A.frustumCulled||A.intersectsFrustum(Wt)){tt&&_t.setFromMatrixPosition(A.matrixWorld).applyMatrix4(pt);let It=xt.update(A),Bt=A.material;Bt.visible&&S.push(A,It,Bt,at,_t.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){let Wt=V.isArrayCamera?X:J;if(!A.frustumCulled||A.intersectsFrustum(Wt)){let It=xt.update(A),Bt=A.material;if(tt&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),_t.copy(A.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),_t.copy(It.boundingSphere.center)),_t.applyMatrix4(A.matrixWorld).applyMatrix4(pt)),Array.isArray(Bt)){let te=It.groups;for(let ce=0,ye=te.length;ce<ye;ce++){let qt=te[ce],ve=Bt[qt.materialIndex];ve&&ve.visible&&S.push(A,It,ve,at,_t.z,qt,V)}}else Bt.visible&&S.push(A,It,Bt,at,_t.z,null,V)}}}let Ct=A.children;for(let Wt=0,It=Ct.length;Wt<It;Wt++)nc(Ct[Wt],V,at,tt)}function Yh(A,V,at,tt){let{opaque:et,transmissive:Ct,transparent:Wt}=A;E.setupLightsView(at),Z===!0&&ut.setGlobalState(w.clippingPlanes,at),tt&&St.viewport(st.copy(tt)),et.length>0&&wa(et,V,at),Ct.length>0&&wa(Ct,V,at),Wt.length>0&&wa(Wt,V,at),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function Zh(A,V,at,tt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[tt.id]===void 0){let qt=jt.has("EXT_color_buffer_half_float")||jt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[tt.id]=new _n(1,1,{generateMipmaps:!0,type:qt?Cn:Sn,minFilter:Jn,samples:Math.max(4,be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let Ct=E.state.transmissionRenderTarget[tt.id],Wt=tt.viewport||st;Ct.setSize(Wt.z*w.transmissionResolutionScale,Wt.w*w.transmissionResolutionScale);let It=w.getRenderTarget(),Bt=w.getActiveCubeFace(),te=w.getActiveMipmapLevel();w.setRenderTarget(Ct),w.getClearColor(O),nt=w.getClearAlpha(),nt<1&&w.setClearColor(16777215,.5),w.clear(),Vt&&Gt.render(at);let ce=w.toneMapping;w.toneMapping=Bn;let ye=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),E.setupLightsView(tt),Z===!0&&ut.setGlobalState(w.clippingPlanes,tt),wa(A,at,tt),ee.updateMultisampleRenderTarget(Ct),ee.updateRenderTargetMipmap(Ct),jt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let ve=0,Ge=V.length;ve<Ge;ve++){let De=V[ve],{object:Le,geometry:on,material:Xt,group:mn}=De;if(Xt.side===We&&Le.layers.test(tt.layers)){let Re=Xt.side;Xt.side=rn,Xt.needsUpdate=!0,Jh(Le,at,tt,on,Xt,mn),Xt.side=Re,Xt.needsUpdate=!0,qt=!0}}qt===!0&&(ee.updateMultisampleRenderTarget(Ct),ee.updateRenderTargetMipmap(Ct))}w.setRenderTarget(It,Bt,te),w.setClearColor(O,nt),ye!==void 0&&(tt.viewport=ye),w.toneMapping=ce}function wa(A,V,at){let tt=V.isScene===!0?V.overrideMaterial:null;for(let et=0,Ct=A.length;et<Ct;et++){let Wt=A[et],{object:It,geometry:Bt,group:te}=Wt,ce=Wt.material;ce.allowOverride===!0&&tt!==null&&(ce=tt),It.layers.test(at.layers)&&Jh(It,V,at,Bt,ce,te)}}function Jh(A,V,at,tt,et,Ct){D!==null&&et.isNodeMaterial&&D.setObject(A,et),A.onBeforeRender(w,V,at,tt,et,Ct),A.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),et.onBeforeRender(w,V,at,tt,A,Ct),et.transparent===!0&&et.side===We&&et.forceSinglePass===!1?(et.side=rn,et.needsUpdate=!0,w.renderBufferDirect(at,V,tt,et,A,Ct),et.side=li,et.needsUpdate=!0,w.renderBufferDirect(at,V,tt,et,A,Ct),et.side=We):w.renderBufferDirect(at,V,tt,et,A,Ct),A.onAfterRender(w,V,at,tt,et,Ct)}function $h(A){let V=0;for(let at of A)at.texture!==null&&V++;return V}function pr(A,V,at){V.isScene!==!0&&(V=Ft);let tt=Kt.get(A),et=E.state.lights,Ct=E.state.shadowsArray,Wt=et.state.version,It=ft.getParameters(A,et.state,Ct,V,at,E.state.lightProbeGridArray),Bt=ft.getProgramCacheKey(It),te=tt.programs;tt.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,tt.fog=V.fog;let ce=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;tt.envMap=P.get(A.envMap||tt.environment,ce),tt.envMapRotation=tt.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,te===void 0&&(A.addEventListener("dispose",ge),te=new Map,tt.programs=te,tt.programVariants=new Map);let ye=te.get(Bt);if(ye!==void 0){if(tt.currentProgram===ye&&tt.lightsStateVersion===Wt)return jh(A,It),ye}else It.uniforms=ft.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,at,It),A.onBeforeCompile(It,w),ye=ft.acquireProgram(It,Bt),te.set(Bt,ye),tt.uniforms=It.uniforms;let qt=tt.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(qt.clippingPlanes=ut.uniform),jh(A,It),tt.needsLights=Vf(A),tt.lightsStateVersion=Wt,tt.needsLights&&(qt.ambientLightColor.value=et.state.ambient,qt.sunLights.value=et.state.sun,qt.sunLightShadows.value=et.state.sunShadow,qt.directionalLights.value=et.state.directional,qt.directionalLightShadows.value=et.state.directionalShadow,qt.spotLights.value=et.state.spot,qt.spotLightShadows.value=et.state.spotShadow,qt.rectAreaLights.value=et.state.rectArea,qt.ltc_1.value=et.state.rectAreaLTC1,qt.ltc_2.value=et.state.rectAreaLTC2,qt.pointLights.value=et.state.point,qt.pointLightShadows.value=et.state.pointShadow,qt.hemisphereLights.value=et.state.hemi,qt.sunShadowMatrix.value=et.state.sunShadowMatrix,qt.sunShadowCascade.value=et.state.sunShadowCascade,qt.directionalShadowMatrix.value=et.state.directionalShadowMatrix,qt.spotLightMatrix.value=et.state.spotLightMatrix,qt.spotLightMap.value=et.state.spotLightMap,qt.pointShadowMatrix.value=et.state.pointShadowMatrix),tt.numLightProbeGrids=$h(E.state.lightProbeGridArray),tt.currentProgram=ye,tt.uniformsList=null,ye}function kf(A,V,at,tt,et){let Ct=Kt.get(A),Wt=Ct.currentProgram.id+","+tt+","+et,It=Ct.programVariants.get(Wt);return It===void 0?(It=pr(A,V,at),Ct.programVariants.set(Wt,It)):(Ct.currentProgram=It,Ct.uniformsList=null,Ct.outputColorSpace=tt,Ct.toneMapping=et),It}function Kh(A){if(A.uniformsList===null){let V=A.currentProgram.getUniforms();A.uniformsList=ir.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function jh(A,V){let at=Kt.get(A);at.outputColorSpace=V.outputColorSpace,at.batching=V.batching,at.batchingColor=V.batchingColor,at.instancing=V.instancing,at.instancingColor=V.instancingColor,at.instancingMorph=V.instancingMorph,at.skinning=V.skinning,at.morphTargets=V.morphTargets,at.morphNormals=V.morphNormals,at.morphColors=V.morphColors,at.morphTargetsCount=V.morphTargetsCount,at.numClippingPlanes=V.numClippingPlanes,at.numIntersection=V.numClipIntersection,at.vertexAlphas=V.vertexAlphas,at.vertexTangents=V.vertexTangents,at.toneMapping=V.toneMapping}function Hf(A,V,at,tt,et){V.isScene!==!0&&(V=Ft),ee.resetTextureUnits();let Ct=V.fog,Wt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?V.environment:null,It=W===null?w.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Me.workingColorSpace,Bt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,te=P.get(tt.envMap||Wt,Bt),ce=tt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,ye=!!at.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),qt=!!at.morphAttributes.position,ve=!!at.morphAttributes.normal,Ge=!!at.morphAttributes.color,De=Bn;tt.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(De=w.toneMapping);let Le=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,on=Le!==void 0?Le.length:0,Xt=Kt.get(tt),mn=E.state.lights;if(Z===!0&&(dt===!0||A!==Y)){let Fe=A===Y&&tt.id===k;ut.setState(tt,A,Fe)}let Re=!1,Ki=!1;tt.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==mn.state.version||et.isBatchedMesh&&Xt.batching===!1||!et.isBatchedMesh&&Xt.batching===!0||et.isBatchedMesh&&Xt.batchingColor===!0&&et._colorsTexture===null||et.isBatchedMesh&&Xt.batchingColor===!1&&et._colorsTexture!==null||et.isInstancedMesh&&Xt.instancing===!1||!et.isInstancedMesh&&Xt.instancing===!0||et.isSkinnedMesh&&Xt.skinning===!1||!et.isSkinnedMesh&&Xt.skinning===!0||et.isInstancedMesh&&Xt.instancingColor===!0&&et.instanceColor===null||et.isInstancedMesh&&Xt.instancingColor===!1&&et.instanceColor!==null||et.isInstancedMesh&&Xt.instancingMorph===!0&&et.morphTexture===null||et.isInstancedMesh&&Xt.instancingMorph===!1&&et.morphTexture!==null||Xt.envMap!==te||tt.fog===!0&&Xt.fog!==Ct||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==ut.numPlanes||Xt.numIntersection!==ut.numIntersection)||Xt.vertexAlphas!==ce||Xt.vertexTangents!==ye||Xt.morphTargets!==qt||Xt.morphNormals!==ve||Xt.morphColors!==Ge||Xt.morphTargetsCount!==on||Xt.numLightProbeGrids!==$h(E.state.lightProbeGridArray)?Re=!0:(Xt.outputColorSpace!==It||Xt.toneMapping!==De)&&(Ki=!0):(Re=!0,Xt.__version=tt.version);let ln=Xt.currentProgram;(Re===!0||Ki===!0)&&(ln=Ki===!0?kf(tt,V,et,It,De):pr(tt,V,et),D&&tt.isNodeMaterial&&D.onUpdateProgram(tt,ln,Xt));let Ta=!1,Pi=!1,ji=!1,Te=ln.getUniforms(),tn=Xt.uniforms;if(St.useProgram(ln.program)&&(Ta=!0,Pi=!0,ji=!0),tt.id!==k&&(k=tt.id,Pi=!0),Ta||Y!==A){St.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Te.setValue(H,"projectionMatrix",A.projectionMatrix),Te.setValue(H,"viewMatrix",A.matrixWorldInverse);let Ze=Te.map.cameraPosition;Ze!==void 0&&Ze.setValue(H,Ht.setFromMatrixPosition(A.matrixWorld)),be.logarithmicDepthBuffer&&Te.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Te.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),Y!==A&&(Y=A,Pi=!0,ji=!0)}if(Xt.needsLights&&(mn.state.sunShadowMap.length>0&&Te.setValue(H,"sunShadowMap",mn.state.sunShadowMap,ee),mn.state.directionalShadowMap.length>0&&Te.setValue(H,"directionalShadowMap",mn.state.directionalShadowMap,ee),mn.state.spotShadowMap.length>0&&Te.setValue(H,"spotShadowMap",mn.state.spotShadowMap,ee),mn.state.pointShadowMap.length>0&&Te.setValue(H,"pointShadowMap",mn.state.pointShadowMap,ee)),et.isSkinnedMesh){Te.setOptional(H,et,"bindMatrix"),Te.setOptional(H,et,"bindMatrixInverse");let Fe=et.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),Te.setValue(H,"boneTexture",Fe.boneTexture,ee))}et.isBatchedMesh&&(Te.setOptional(H,et,"batchingTexture"),Te.setValue(H,"batchingTexture",et._matricesTexture,ee),Te.setOptional(H,et,"batchingIdTexture"),Te.setValue(H,"batchingIdTexture",et._indirectTexture,ee),Te.setOptional(H,et,"batchingColorTexture"),et._colorsTexture!==null&&Te.setValue(H,"batchingColorTexture",et._colorsTexture,ee));let kn=at.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&B.update(et,at,ln),(Pi||Xt.receiveShadow!==et.receiveShadow)&&(Xt.receiveShadow=et.receiveShadow,Te.setValue(H,"receiveShadow",et.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&V.environment!==null&&(tn.envMapIntensity.value=V.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=G_()),Pi){if(Te.setValue(H,"toneMappingExposure",w.toneMappingExposure),Xt.needsLights&&Gf(tn,ji),Ct&&tt.fog===!0&&wt.refreshFogUniforms(tn,Ct),wt.refreshMaterialUniforms(tn,tt,rt,gt,E.state.transmissionRenderTarget[A.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let Fe=v,Ze=0;for(let ti of E.state.lightProbeGridArray)ti.texture!==null&&(Fe.textures[Ze]=ti.texture,Fe.min[Ze]=ti.boundingBox.min,Fe.max[Ze]=ti.boundingBox.max,Fe.resolution[Ze]=ti.resolution,Fe.intensity[Ze]=ti.intensity,Ze++);for(let ti in Fe)Fe[ti].length=Ze;tn.probesSH.value=Fe.textures,tn.probesMin.value=Fe.min,tn.probesMax.value=Fe.max,tn.probesResolution.value=Fe.resolution,tn.probesIntensity.value=Fe.intensity}ir.upload(H,Kh(Xt),tn,ee)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(ir.upload(H,Kh(Xt),tn,ee),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Te.setValue(H,"center",et.center),Te.setValue(H,"modelViewMatrix",et.modelViewMatrix),Te.setValue(H,"normalMatrix",et.normalMatrix),Te.setValue(H,"modelMatrix",et.matrixWorld),tt.uniformsGroups!==void 0){let Fe=tt.uniformsGroups;for(let Ze=0,ti=Fe.length;Ze<ti;Ze++){let tu=Fe[Ze];Lt.update(tu,ln),Lt.bind(tu,ln)}}return ln}function Gf(A,V){A.ambientLightColor.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function Vf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(A,V,at){let tt=Kt.get(A);tt.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),Kt.get(A.texture).__webglTexture=V,Kt.get(A.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:at,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){let at=Kt.get(A);at.__webglFramebuffer=V,at.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,at=0){W=A,L=V,F=at;let tt=null,et=!1,Ct=!1;if(A){let It=Kt.get(A);if(It.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(H.FRAMEBUFFER,It.__webglFramebuffer),st.copy(A.viewport),mt.copy(A.scissor),bt=A.scissorTest,St.viewport(st),St.scissor(mt),St.setScissorTest(bt),k=-1;return}else if(It.__webglFramebuffer===void 0)ee.setupRenderTarget(A);else if(It.__hasExternalTextures)ee.rebindTextures(A,Kt.get(A.texture).__webglTexture,Kt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ce=A.depthTexture;if(It.__boundDepthTexture!==ce){if(ce!==null&&Kt.has(ce)&&(A.width!==ce.image.width||A.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(A)}}let Bt=A.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(Ct=!0);let te=Kt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(te[V])?tt=te[V][at]:tt=te[V],et=!0):A.samples>0&&ee.useMultisampledRTT(A)===!1?tt=Kt.get(A).__webglMultisampledFramebuffer:Array.isArray(te)?tt=te[at]:tt=te,st.copy(A.viewport),mt.copy(A.scissor),bt=A.scissorTest}else st.copy(ot).multiplyScalar(rt).round(),mt.copy($).multiplyScalar(rt).round(),bt=lt;if(at!==0&&(tt=U),St.bindFramebuffer(H.FRAMEBUFFER,tt)&&St.drawBuffers(A,tt),St.viewport(st),St.scissor(mt),St.setScissorTest(bt),et){let It=Kt.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,It.__webglTexture,at)}else if(Ct){let It=V;for(let Bt=0;Bt<A.textures.length;Bt++){let te=Kt.get(A.textures[Bt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Bt,te.__webglTexture,at,It)}}else if(A!==null&&at!==0){let It=Kt.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,It.__webglTexture,at)}k=-1};function Qh(A){let V=Kt.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=be.textureFormatReadable(A.format),V.__typeReadable=be.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,at,tt,et,Ct,Wt,It=0){if(!(A&&A.isWebGLRenderTarget)){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=Kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Wt!==void 0&&(Bt=Bt[Wt]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt){let te=St.getBoundFramebuffer(H.READ_FRAMEBUFFER);St.bindFramebuffer(H.READ_FRAMEBUFFER,Bt);try{let ce=A.textures[It],ye=ce.format,qt=ce.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+It);let ve=Qh(ce);if(ve.__formatReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ve.__typeReadable===!1){ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-tt&&at>=0&&at<=A.height-et&&H.readPixels(V,at,tt,et,Et.convert(ye),Et.convert(qt),Ct)}finally{St.bindFramebuffer(H.READ_FRAMEBUFFER,te)}}},this.readRenderTargetPixelsAsync=async function(A,V,at,tt,et,Ct,Wt,It=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=Kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Wt!==void 0&&(Bt=Bt[Wt]),Array.isArray(Bt)&&(Bt=Bt[0]),Bt)if(V>=0&&V<=A.width-tt&&at>=0&&at<=A.height-et){let te=St.getBoundFramebuffer(H.READ_FRAMEBUFFER);St.bindFramebuffer(H.READ_FRAMEBUFFER,Bt);let ce=A.textures[It],ye=ce.format,qt=ce.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+It);let ve=Qh(ce);if(ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ge=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ge),H.bufferData(H.PIXEL_PACK_BUFFER,Ct.byteLength,H.STREAM_READ),H.readPixels(V,at,tt,et,Et.convert(ye),Et.convert(qt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),St.bindFramebuffer(H.READ_FRAMEBUFFER,te);let De=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await _d(H,De,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ge),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ct),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Ge),H.deleteSync(De),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,at=0){let tt=Math.pow(2,-at),et=Math.floor(A.image.width*tt),Ct=Math.floor(A.image.height*tt),Wt=V!==null?V.x:0,It=V!==null?V.y:0;ee.setTexture2D(A,0),St.activeTexture(H.TEXTURE0),H.copyTexSubImage2D(H.TEXTURE_2D,at,0,0,Wt,It,et,Ct),St.unbindTexture()},this.copyTextureToTexture=function(A,V,at=null,tt=null,et=0,Ct=0){let Wt,It,Bt,te,ce,ye,qt,ve,Ge,De=A.isCompressedTexture?A.mipmaps[Ct]:A.image;if(at!==null)Wt=at.max.x-at.min.x,It=at.max.y-at.min.y,Bt=at.isBox3?at.max.z-at.min.z:1,te=at.min.x,ce=at.min.y,ye=at.isBox3?at.min.z:0;else{let Te=Math.pow(2,-et);Wt=Math.floor(A.width*Te),It=Math.floor(A.height*Te),A.isDataArrayTexture?Bt=De.depth:A.isData3DTexture?Bt=Math.floor(De.depth*Te):Bt=1,te=0,ce=0,ye=0}tt!==null?(qt=tt.x,ve=tt.y,Ge=tt.z):(qt=0,ve=0,Ge=0);let Le=Et.convert(V.format),on=Et.convert(V.type),Xt;V.isData3DTexture?(ee.setTexture3D(V,0),Xt=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ee.setTexture2DArray(V,0),Xt=H.TEXTURE_2D_ARRAY):(ee.setTexture2D(V,0),Xt=H.TEXTURE_2D),St.activeTexture(H.TEXTURE0),St.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),St.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),St.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let mn=St.getParameter(H.UNPACK_ROW_LENGTH),Re=St.getParameter(H.UNPACK_IMAGE_HEIGHT),Ki=St.getParameter(H.UNPACK_SKIP_PIXELS),ln=St.getParameter(H.UNPACK_SKIP_ROWS),Ta=St.getParameter(H.UNPACK_SKIP_IMAGES);St.pixelStorei(H.UNPACK_ROW_LENGTH,De.width),St.pixelStorei(H.UNPACK_IMAGE_HEIGHT,De.height),St.pixelStorei(H.UNPACK_SKIP_PIXELS,te),St.pixelStorei(H.UNPACK_SKIP_ROWS,ce),St.pixelStorei(H.UNPACK_SKIP_IMAGES,ye);let Pi=A.isDataArrayTexture||A.isData3DTexture,ji=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){let Te=Kt.get(A),tn=Kt.get(V),kn=Kt.get(Te.__renderTarget),Fe=Kt.get(tn.__renderTarget);St.bindFramebuffer(H.READ_FRAMEBUFFER,kn.__webglFramebuffer),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ze=0;Ze<Bt;Ze++)Pi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Kt.get(A).__webglTexture,et,ye+Ze),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Kt.get(V).__webglTexture,Ct,Ge+Ze)),H.blitFramebuffer(te,ce,te+Wt,ce+It,qt,ve,qt+Wt,ve+It,H.DEPTH_BUFFER_BIT,H.NEAREST);St.bindFramebuffer(H.READ_FRAMEBUFFER,null),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(et!==0||A.isRenderTargetTexture||Kt.has(A)){let Te=Kt.get(A),tn=Kt.get(V);St.bindFramebuffer(H.READ_FRAMEBUFFER,z),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,N);for(let kn=0;kn<Bt;kn++)Pi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Te.__webglTexture,et,ye+kn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Te.__webglTexture,et),ji?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,tn.__webglTexture,Ct,Ge+kn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,tn.__webglTexture,Ct),et!==0?H.blitFramebuffer(te,ce,te+Wt,ce+It,qt,ve,qt+Wt,ve+It,H.COLOR_BUFFER_BIT,H.NEAREST):ji?H.copyTexSubImage3D(Xt,Ct,qt,ve,Ge+kn,te,ce,Wt,It):H.copyTexSubImage2D(Xt,Ct,qt,ve,te,ce,Wt,It);St.bindFramebuffer(H.READ_FRAMEBUFFER,null),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ji?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(Xt,Ct,qt,ve,Ge,Wt,It,Bt,Le,on,De.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(Xt,Ct,qt,ve,Ge,De.width,De.height,Bt,Le,De.data):H.texSubImage3D(Xt,Ct,qt,ve,Ge,Wt,It,Bt,Le,on,De):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ct,qt,ve,Wt,It,Le,on,De.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ct,qt,ve,De.width,De.height,Le,De.data):H.texSubImage2D(H.TEXTURE_2D,Ct,qt,ve,Wt,It,Le,on,De);St.pixelStorei(H.UNPACK_ROW_LENGTH,mn),St.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Re),St.pixelStorei(H.UNPACK_SKIP_PIXELS,Ki),St.pixelStorei(H.UNPACK_SKIP_ROWS,ln),St.pixelStorei(H.UNPACK_SKIP_IMAGES,Ta),Ct===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(Xt),St.unbindTexture()},this.initRenderTarget=function(A){Kt.get(A).__webglFramebuffer===void 0&&ee.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ee.setTextureCube(A,0):A.isData3DTexture?ee.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ee.setTexture2DArray(A,0):ee.setTexture2D(A,0),St.unbindTexture()},this.resetState=function(){L=0,F=0,W=null,St.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var C=(i=0,t=0,e=0)=>new q(i,t,e),se=(i,t=0,e=1)=>i<t?t:i>e?e:i,Ot=(i,t,e)=>i+(t-i)*e,_e=(i,t,e)=>{let n=se((e-i)/(t-i));return n*n*(3-2*n)},or=1,Ye=i=>{or=i*7919+13|0||1},K=()=>{or=Math.imul(or^or>>>15,2246822519)+2654435769|0;let i=Math.imul(or^or>>>13,3266489917);return((i^i>>>16)>>>0)/4294967296};var kl=new zt,Nt=i=>(kl.set(i.length===4?"#"+[...i.slice(1)].map(t=>t+t).join(""):i),[kl.r,kl.g,kl.b]),ne=(i,t)=>{let[e,n,s]=Array.isArray(i)?i:Nt(i);return[e*t,n*t,s*t]},we=(i,t,e)=>(i=Array.isArray(i)?i:Nt(i),t=Array.isArray(t)?t:Nt(t),i.map((n,s)=>n+(t[s]-n)*e)),Be=class{constructor(t,e,n=!0){this.nv=t,this.nu=e;let s=e+1,r=t*s;this.P=new Float32Array(r*3),this.N=new Float32Array(r*3),this.C=new Float32Array(r*3).fill(1),this.UV=new Float32Array(r*2);let a=[];for(let l=0;l<t-1;l++)for(let c=0;c<e;c++){let u=l*s+c,f=u+s;a.push(u,f,u+1,f,f+1,u+1)}let o=this.g=new Ae;o.setAttribute("position",this.pa=new Ee(this.P,3).setUsage(nr)),o.setAttribute("normal",this.na=new Ee(this.N,3).setUsage(nr)),o.setAttribute("color",this.ca=new Ee(this.C,3)),o.setAttribute("uv",new Ee(this.UV,2)),o.setIndex(a),o.boundingSphere=new Xn(C(),1e5);for(let l=0;l<t;l++)for(let c=0;c<=e;c++)this.UV[(l*s+c)*2]=c/e,this.UV[(l*s+c)*2+1]=l/(t-1)}set(t,e,n,s,r){let a=(t*(this.nu+1)+e)*3;this.P[a]=n,this.P[a+1]=s,this.P[a+2]=r}col(t,e,n){let s=(t*(this.nu+1)+e)*3;this.C[s]=n[0],this.C[s+1]=n[1],this.C[s+2]=n[2]}ring(t,e){for(let n=0;n<=this.nu;n++)this.col(t,n,e)}done(){let{P:t,N:e,nv:n,nu:s}=this,r=s+1;for(let a=0;a<n;a++){let o=Math.min(n-1,a+1),l=Math.max(0,a-1);for(let f=0;f<s;f++){let h=(a*r+(f+1)%s)*3,d=(a*r+(f+s-1)%s)*3,p=(o*r+f)*3,_=(l*r+f)*3,g=(a*r+f)*3,m=t[h]-t[d],y=t[h+1]-t[d+1],M=t[h+2]-t[d+2],v=t[p]-t[_],S=t[p+1]-t[_+1],E=t[p+2]-t[_+2],x=S*M-E*y,b=E*m-v*M,R=v*y-S*m,w=Math.hypot(x,b,R);if(w<1e-5){let I=a<n/2?-1:1,D=((a<n/2?Math.min(n-1,2):Math.max(0,n-3))*r+f)*3;x=t[g]-t[D],b=t[g+1]-t[D+1],R=t[g+2]-t[D+2],w=Math.hypot(x,b,R)||1}e[g]=x/w,e[g+1]=b/w,e[g+2]=R/w}let c=(a*r+s)*3,u=a*r*3;for(let f=0;f<3;f++)e[c+f]=e[u+f],t[c+f]=t[u+f]}return this.pa.needsUpdate=this.na.needsUpdate=!0,this}},hf=C(),Hl=C(),Gl=C(),CM=C();function xa(i,t,e,n){e.copy(t).addScaledVector(i,-t.dot(i)),e.lengthSq()<1e-6&&e.set(1,0,0).addScaledVector(i,-i.x),e.normalize(),n.crossVectors(e,i)}function V_(i,t){let e=new bi(i,!1,"centripetal"),n=[];for(let s=0;s<t;s++)n.push(e.getPoint(s/(t-1)));return n}function Jt(i,t,e=10,n=C(0,0,1),s=i.length){let r=s===i.length?i:V_(i,s),a=new Be(s+2,e);for(let o=0;o<s;o++){hf.subVectors(r[Math.min(s-1,o+1)],r[Math.max(0,o-1)]).normalize(),xa(hf,n,Hl,Gl);let[l,c]=t(o/(s-1));for(let u=0;u<=e;u++){let f=u/e*6.28319,h=Math.cos(f)*l,d=Math.sin(f)*c;a.set(o+1,u,r[o].x+Hl.x*h+Gl.x*d,r[o].y+Hl.y*h+Gl.y*d,r[o].z+Hl.z*h+Gl.z*d)}}for(let o=0;o<=e;o++)a.set(0,o,r[0].x,r[0].y,r[0].z),a.set(s+1,o,r[s-1].x,r[s-1].y,r[s-1].z);return a.done().g}var $t=(i,t,e,n=20,s=14)=>new dn(1,n,s).scale(i,t,e);function Zt(i,t,e,n=1,s=3){n=Math.min(n,i/2,t/2,e/2);let r=new ai(1,1,1,s*2+2,s*2+2,s*2+2).toNonIndexed(),a=r.attributes.position,o=r.attributes.normal,l=C(),c=C(),u=s*2+2,f=(h,d)=>{let p=Math.round((h+.5)*u);return p<=s?[-d/2+n,-Math.cos(p/s*1.5708)]:p>=u-s?[d/2-n,Math.cos((u-p)/s*1.5708)]:[0,0]};for(let h=0;h<a.count;h++){l.fromBufferAttribute(a,h);let d=[o.getX(h),o.getY(h),o.getZ(h)],p=[i,t,e],_=[],m=[l.x,l.y,l.z].map((y,M)=>{let[v,S]=f(y,p[M]);return _.push(v),d[M]?Math.sign(d[M]):S});for(let y=0;y<3;y++)d[y]&&(_[y]=Math.sign(d[y])*(p[y]/2-n));c.set(...m).normalize(),a.setXYZ(h,_[0]+c.x*n,_[1]+c.y*n,_[2]+c.z*n),o.setXYZ(h,c.x,c.y,c.z)}return r.deleteAttribute("uv"),r}var re=class{constructor(){this.m={}}add(t,e,n="soft",s){if(!t)return this;t=t.index?t.toNonIndexed():t,s&&t.applyMatrix4(s);let r=t.attributes.position,a=r.count,o=e&&e.fn?null:Array.isArray(e)?e:e?Nt(e):null,l=new Float32Array(a*3);if(e&&e.fn){let c=C();for(let u=0;u<a;u++){c.fromBufferAttribute(r,u);let f=e.fn(c);l.set(f,u*3)}}else if(o)for(let c=0;c<a;c++)l.set(o,c*3);else t.attributes.color?l.set(t.attributes.color.array):l.fill(1);return(this.m[n]=this.m[n]||[]).push({p:r.array,n:t.attributes.normal.array,c:l,u:t.attributes.uv?t.attributes.uv.array:null,k:a}),this}meshes(t,e){for(let n in this.m){let s=this.m[n],r=s.reduce((d,p)=>d+p.k,0),a=new Float32Array(r*3),o=new Float32Array(r*3),l=new Float32Array(r*3),c=new Float32Array(r*2),u=0;for(let d of s){if(a.set(d.p.length>d.k*3?d.p.slice(0,d.k*3):d.p,u*3),o.set(d.n,u*3),l.set(d.c,u*3),d.u)c.set(d.u,u*2);else for(let p=0;p<d.k;p++)c[(u+p)*2]=(d.p[p*3]+d.p[p*3+2]*.7)*.06,c[(u+p)*2+1]=d.p[p*3+1]*.06;u+=d.k}let f=new Ae;f.setAttribute("position",new Ee(a,3)),f.setAttribute("normal",new Ee(o,3)),f.setAttribute("color",new Ee(l,3)),f.setAttribute("uv",new Ee(c,2));let h=new de(f,t[n]);h.castShadow=n!=="glass"&&n!=="glow",h.receiveShadow=!0,h.userData.cls=n,e.add(h)}return e}},Q=(i,t,e,n=0,s=0,r=0,a=1)=>new Se().compose(C(i,t,e),new yn().setFromEuler(new Mn(n,s,r)),typeof a=="number"?C(a,a,a):C(...a)),W_=new Set(["#c9ccd1","#c9ccd6","#8f97a3","#aab2be","#8f949c","#a9adb4","#5d6470","#aab2ba","#c6ccd6","#6d7390"]),X_=i=>W_.has(i)?"metal":"soft";function Vl(i,{oy:t=22.5,s:e=1,z0:n=0,thick:s=0,cls:r=null,base:a=[],round:o=!0,steel:l=!1}={}){let c=S=>l?X_(S):"soft",u=S=>(S-20)*e,f=S=>(t-S)*e,h=a,d=0,p=0,_=(S,E)=>{let x=null;for(let b of h){let R=b(S,E);R!=null&&(x==null||R>x)&&(x=R)}return x},g=(S,E,x,b=0)=>{for(let R of[1,-1]){let w=[],I=[];for(let N of S)for(let[L,F,W]of N){let k=_(L,F);I.push(k!=null),w.push(u(L),f(F),k==null?0:R*(k+x+b*(W||0)))}let D=S[0].length,U=[];for(let N=0;N<S.length-1;N++)for(let L=0;L<D-1;L++){let F=N*D+L,W=F+1,k=F+D,Y=k+1;I[F]&&I[W]&&I[k]&&I[Y]&&(R>0?U.push(F,k,W,W,k,Y):U.push(F,W,k,W,Y,k))}if(!U.length)continue;let z=new Ae;if(z.setAttribute("position",new he(w,3)),z.setIndex(U),z.computeVertexNormals(),i.add(z,E,r||c(E)),!d&&b)break}},m=(S,E,x,b)=>{let R=[];for(let w=0;w<=6;w++){let I=w/6,D=[];for(let U=0;U<=22;U++){let z=-U/22*6.28319;D.push([S+Math.cos(z)*x*I,E+Math.sin(z)*b*I,Math.sqrt(1-I*I)])}R.push(D)}return R},y=(S,E)=>{let x=S.filter((I,D)=>D%2),b=Math.min(...x),R=Math.max(...x),w=[];for(let I=0;I<=E;I++){let D=b+(R-b)*(I+.02)/(E+.04),U=q_(S,D);w.push([D,U])}return w},M=S=>{let E=0;for(let[x,b]of S)_(x,b)!=null&&E++;return E/S.length},v={X:u,Y:f,front:_,p:(S,E,x)=>v.b(S,E,1,1,x),e(S,E,x,b,R){if(R===".")return v;let w=Math.max(x,b);if(d||w<7.5&&M([[S,E],[S-x*.8,E],[S+x*.8,E],[S,E-b*.8],[S,E+b*.8]])>.95){if(g(m(S,E,x,b),R,.12*e,d?0:Math.min(x,b)*.45*e),!d){let U=_(S,E);h.push((z,N)=>{let L=((z-S)/x)**2+((N-E)/b)**2;return L<1?U+.12*e+Math.min(x,b)*.45*e*Math.sqrt(1-L):null})}return v}let I=s?Math.min(s,w*.8):w<7?Math.min(x,b)*(x>b*1.8||b>x*1.8?.8:1):Math.max(b,x)*.96;x>17&&!s&&(I=x*.95),!s&&w>=7&&Math.min(x,b)<w*.62&&Math.abs(S-20)>4&&(I=Math.min(x,b)*.8);let D=(w<7&&!s&&Math.abs(S-20)>7,0);return i.add($t(x*e,b*e,I*e,w>7?36:20,w>7?24:14),R,r||c(R),Q(u(S),f(E),n+D)),h.push((U,z)=>{let N=((U-S)/x)**2+((z-E)/b)**2;return N<1?n+I*e*Math.sqrt(1-N):null}),v},b(S,E,x,b,R,w=0){if(R===".")return v;let I=S+x/2,D=E+b/2,U=[[S+x*.1,E+b*.1],[S+x*.9,E+b*.1],[I,D],[S+x*.1,E+b*.9],[S+x*.9,E+b*.9]];if(d||M(U)>.95&&x<14){let N=[],L=Math.min(60,Math.max(6,Math.ceil(b*2))),F=Math.min(60,Math.max(8,Math.ceil(x*2)));for(let W=0;W<=L;W++){let k=[];for(let Y=0;Y<=F;Y++)k.push([S+x*Y/F,E+b*W/L,W&&W<L&&Y&&Y<F?1:0]);N.push(k)}return g(N,R,.14*e,d?0:.35*e),v}let z=s?Math.min(s*1.4,x):x>=16?x*.95:Math.min(x,b,6);if(x>=16&&o&&!s){let N=new Be(8,36),L=Math.min(.9,b*.25);for(let F=0;F<8;F++){let W=[0,.001,.12,.3,.7,.88,.999,1][F],k=[0,1-L/x*2,1-.3*L/x,1,1,1-.3*L/x,1-L/x*2,0][F];for(let Y=0;Y<=36;Y++){let st=Y/36*6.28319;N.set(F,Y,u(I)+Math.cos(st)*x/2*e*k,f(E+b)+b*e*W,n+Math.sin(st)*z/2*e*k)}}i.add(N.done().g,R,r||c(R)),h.push((F,W)=>W>=E&&W<=E+b&&Math.abs(F-I)<x/2?n+z/2*e*Math.sqrt(1-((F-I)/(x/2))**2):null)}else i.add(Zt(x*e,b*e,z*e,Math.min(x,b)*.22*e+w*.3),R,r||c(R),Q(u(I),f(D),n)),h.push((N,L)=>L>=E&&L<=E+b&&Math.abs(N-I)<x/2?n+z/2*e:null);return v},solid(S,E,x,b,R,w){let I=(S-b)/2,D=(E-R)/2;for(let[U,z,N,L]of[[0,E/2-D/2,S,D],[0,-E/2+D/2,S,D],[-S/2+I/2,0,I,E],[S/2-I/2,0,I,E]])i.add(Zt(N*e,L*e,x*1.7*e,1.2*e),w,"soft",Q(U*e,(z+1)*e,0));return i.add(Zt(S*.94*e,E*.94*e,3*e,1.2*e),w,"soft",Q(0,e,-x*.95*e)),v},t(S,E){if(E===".")return v;if(S.length>=50&&!d){let N=0,L=0,F=S.length/2;for(let Y=0;Y<F;Y++)N+=S[Y*2]/F,L+=S[Y*2+1]/F;let W=1e9,k=0;for(let Y=0;Y<F;Y++){let st=Math.hypot(S[Y*2]-N,(S[Y*2+1]-L)*1.1);W=Math.min(W,st),k=Math.max(k,st)}v.fur=1;for(let Y=0;Y<230;Y++){let st=1-(Y+.5)/115,mt=Y*2.39996,bt=Math.sqrt(1-st*st),O=C(Math.cos(mt)*bt,st,Math.sin(mt)*bt);if(O.z>.35&&O.y<.45&&O.y>-.75&&W>13)continue;let nt=O.clone().multiplyScalar(W*.86*e),it=O.clone().multiplyScalar((k+1)*e).add(C(0,-1.6*e,0));nt.x+=u(N),it.x+=u(N),nt.y+=f(L),it.y+=f(L),nt.z+=n,it.z+=n,i.add(Jt([nt,nt.clone().lerp(it,.5).add(C(0,.8,0)),it],gt=>[2.6*e*Math.pow(Math.max(0,1-gt),.7)+.02,2.2*e*Math.pow(Math.max(0,1-gt),.7)+.02],6,C(1,0,0),6),ne(Nt(E),.7+K()*.5),"hair")}return W<=13&&i.add($t(W*.95*e,W*.85*e,W*.9*e),E,"hair",Q(u(N),f(L),n)),v}let x=S.filter((N,L)=>!(L%2)),b=S.filter((N,L)=>L%2),R=Math.min(...x),w=Math.max(...x),I=Math.min(...b),D=Math.max(...b),U=(R+w)/2,z=w-R>15&&Math.abs(U-20)<7;if(d||w-R<13&&M(S.reduce((N,L,F)=>(F%2||N.push([Ot(S[F],U,.12),Ot(S[F+1],(I+D)/2,.12)]),N),[]))>.95){for(let N of uf(y(S,14)))g(N.map(([L,F,W])=>Array.from({length:9},(k,Y)=>[Ot(F,W,Y/8),L,Y&&Y<8?1:0])),E,.13*e,d?0:.5*e);return v}for(let N of uf(y(S,Math.min(40,10+Math.ceil(D-I))))){let L=N.length,F=new Be(L+2,18),W=([,k,Y])=>{let st=(Y-k)/2;return s?Math.min(s,st*.7):z&&Math.abs((k+Y)/2-20)<9&&st>5?st*.95:Math.min(st*.62,3.4)};for(let k=0;k<L;k++){let Y=N[L-1-k],[st,mt,bt]=Y,O=(bt-mt)/2,nt=W(Y);for(let it=0;it<=18;it++){let gt=it/18*6.28319;F.set(k+1,it,u((mt+bt)/2)+Math.cos(gt)*O*e,f(st),n+Math.sin(gt)*nt*e)}}for(let[k,Y]of[[0,N[L-1]],[L+1,N[0]]])for(let st=0;st<=18;st++)F.set(k,st,u((Y[1]+Y[2])/2),f(Y[0]),n);i.add(F.done().g,E,r||c(E)),h.push((k,Y)=>{if(Y<N[0][0]||Y>N[L-1][0])return null;let st=0;for(;st<L-1&&N[st+1][0]<Y;)st++;let mt=N[st],bt=(mt[2]-mt[1])/2,O=(k-(mt[1]+mt[2])/2)/(bt||1);return Math.abs(O)<1?n+W(mt)*e*Math.sqrt(1-O*O):null})}return v},l(S,E,x,b,R,w){if(w===".")return v;if(d){let I=Math.hypot(x-S,b-E)||1,D=-(b-E)/I*R,U=(x-S)/I*R,z=[];for(let N=0;N<=14;N++){let L=Ot(S,x,N/14),F=Ot(E,b,N/14);z.push(U<0?[[L+D,F+U],[L,F],[L-D,F-U]]:[[L-D,F-U],[L,F],[L+D,F+U]])}return g(z,w,.13*e),v}return i.add(Jt([C(u(S),f(E),n),C(u((S+x)/2),f((E+b)/2),n),C(u(x),f(b),n)],I=>[R*e*Math.min(1,.55+Math.sin(I*3.14)*2),R*e*Math.min(1,.55+Math.sin(I*3.14)*2)],10,C(0,0,1),8),w,r||c(w)),v},on(S){return d++,S(v),d--,v}};return v}function q_(i,t){let e=[],n=i.length/2;for(let r=0;r<n;r++){let a=(r+1)%n,o=i[r*2+1],l=i[a*2+1];o<=t!=l<=t&&e.push(i[r*2]+(t-o)/(l-o)*(i[a*2]-i[r*2]))}e.sort((r,a)=>r-a);let s=[];for(let r=0;r+1<e.length;r+=2)e[r+1]-e[r]>.01&&s.push([e[r],e[r+1]]);return s}function uf(i){let t=[],e=[];return i.forEach(([n,s],r)=>{let a=[];for(let[o,l]of s){let c=e.filter(f=>{let h=f[f.length-1];return h[2]>o&&h[1]<l});if(c.length===1&&s.filter(([f,h])=>{let d=c[0][c[0].length-1];return d[2]>f&&d[1]<h}).length===1)c[0].push([n,o,l]),a.push(c[0]);else{let f=[];if(c.length&&r){let h=i[r-1][0];f.push([h,o,l])}f.push([n,o,l]),t.push(f),a.push(f)}}for(let o of e)if(!a.includes(o)&&s.length){let l=o[o.length-1];s.some(([c,u])=>l[2]>c&&l[1]<u)&&o.push([n,l[1],l[2]])}e=a}),t.filter(n=>n.length>1)}function Ch(i,t,e,n,s){let r=document.createElement("canvas");r.width=Math.ceil(i*s),r.height=Math.ceil(t*s);let a=r.getContext("2d",{willReadFrequently:!0});a.scale(s,s),a.translate(e,n);let o=(c,u)=>{let f=c===".";f&&(a.globalCompositeOperation="destination-out"),a.fillStyle=f?"#000":c,a.beginPath(),u(),a.fill(),f&&(a.globalCompositeOperation=l.at?"source-atop":"source-over")},l={c:r,x:a,at:0,p:(c,u,f)=>l.b(c,u,1,1,f),e(c,u,f,h,d){return o(d,()=>a.ellipse(c,u,f,h,0,0,7)),l},b(c,u,f,h,d,p=0){return o(d,()=>a.roundRect(c,u,f,h,Math.min(f,h)*.12+p*.5)),l},t(c,u){return o(u,()=>{for(let f=0;f<c.length;f+=2)a.lineTo(c[f],c[f+1]);a.closePath()}),l},l(c,u,f,h,d,p){let _=p===".";return a.lineCap="round",a.lineWidth=d*2,a.strokeStyle=_?"#000":p,a.beginPath(),a.moveTo(c,u),a.lineTo(f,h),a.stroke(),l},on(c){return a.globalCompositeOperation="source-atop",l.at=1,c(l),l.at=0,a.globalCompositeOperation="source-over",l}};return l}function Wl(i,{cell:t=6,th:e=2,scale:n=1,cx:s=0,cy:r=0,fold:a=0,hang:o=0,box:l=0}={}){let c=i.width,u=i.height,f=i.getContext("2d",{willReadFrequently:!0}),h=f.getImageData(0,0,c,u),d=h.data,p=Math.floor(c/t),_=Math.floor(u/t),g=(N,L)=>N<0||L<0||N>=c||L>=u?0:d[(L*c+N)*4+3],m=new Float32Array((p+1)*(_+1)),y=p+1;for(let N=0;N<=_;N++)for(let L=0;L<=p;L++)m[N*y+L]=g(Math.min(c-1,L*t),Math.min(u-1,N*t))>127?99:0;for(let[N,L,F]of[[0,0,1],[p,_,-1]])for(let W=L;W>=0&&W<=_;W+=F)for(let k=N;k>=0&&k<=p;k+=F){let Y=W*y+k;if(!m[Y])continue;let st=(mt,bt,O)=>{mt=k-mt*F,bt=W-bt*F;let nt=mt<0||bt<0||mt>p||bt>_?0:m[bt*y+mt];m[Y]=Math.min(m[Y],nt+O)};st(1,0,1),st(0,1,1),st(1,1,1.414),st(-1,1,1.414)}for(let N=0;N<3;N++){let L=m.slice();for(let F=1;F<_;F++)for(let W=1;W<p;W++){let k=F*y+W;L[k]&&(m[k]=(L[k]*2+L[k-1]+L[k+1]+L[k-y]+L[k+y])/6)}}let M=[],v=[],S=[],E=new Int32Array(y*(_+1)*2).fill(-1),x=(N,L)=>{for(let F=-1;F<=1;F++)for(let W=-1;W<=1;W++){let k=N+W,Y=L+F;if(k>=0&&Y>=0&&k<=p&&Y<=_&&m[Y*y+k])return 1}return 0},b=(N,L,F)=>{let W=(L*y+N)*2+F;if(E[W]<0){E[W]=M.length/3;let k=m[L*y+N],Y=l?k>1?e:e*.6*Math.min(1,k):e*Math.sqrt(Math.min(1,k/5)),st=(N*t-s)*n,mt=(r-L*t)*n;M.push(st*(1-a*.18),mt,(F?-Y:Y)-Math.abs(st)*a-(mt<0?-mt*o:0)),v.push(N*t/c,1-L*t/u)}return E[W]};for(let N=0;N<_;N++)for(let L=0;L<p;L++)if(x(L,N)||x(L+1,N+1)){let F=b(L,N,0),W=b(L+1,N,0),k=b(L,N+1,0),Y=b(L+1,N+1,0),st=b(L,N,1),mt=b(L+1,N,1),bt=b(L,N+1,1),O=b(L+1,N+1,1);S.push(F,k,W,W,k,Y,st,mt,bt,mt,O,bt)}if(!S.length)return null;let R=new Ae;R.setAttribute("position",new he(M,3)),R.setAttribute("uv",new he(v,2)),R.setIndex(S),R.computeVertexNormals();let w=new Uint8Array(c*u*4),I=document.createElement("canvas");I.width=c,I.height=u;let D=I.getContext("2d",{willReadFrequently:!0});for(let N=9;N>0;N-=3)for(let L=0;L<8;L++)D.drawImage(i,Math.cos(L*.785)*N,Math.sin(L*.785)*N);D.drawImage(i,0,0);let U=D.getImageData(0,0,c,u).data;for(let N=0;N<u;N++)for(let L=0;L<c;L++){let F=(N*c+L)*4,W=((u-1-N)*c+L)*4;w[W]=U[F],w[W+1]=U[F+1],w[W+2]=U[F+2],w[W+3]=d[F+3]}let z=new rs(w,c,u);return z.colorSpace=Je,z.magFilter=$e,z.minFilter=Jn,z.generateMipmaps=!0,z.anisotropy=4,z.needsUpdate=!0,[R,z]}var Qn=(i,t=i)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]};function jn(i,t=4,e=1,n=4,s=4){Ye(e);let r=new Float32Array(i*i),a=1,o=0;for(let l=0;l<t;l++){let c=n<<l,u=s<<l,f=Float32Array.from({length:c*u},K);for(let h=0;h<i;h++)for(let d=0;d<i;d++){let p=d/i*c,_=h/i*u,g=p|0,m=_|0,y=p-g,M=_-m,v=y*y*(3-2*y),S=M*M*(3-2*M),E=f[m*c+g],x=f[m*c+(g+1)%c],b=f[(m+1)%u*c+g],R=f[(m+1)%u*c+(g+1)%c];r[h*i+d]+=a*((E+(x-E)*v)*(1-S)+(b+(R-b)*v)*S)}o+=a,a*=.5}for(let l=0;l<r.length;l++)r[l]/=o;return r}function lr(i,t,e=2,n=1){let[s,r]=Qn(t),a=r.createImageData(t,t);for(let o=0;o<t;o++)for(let l=0;l<t;l++){let c=i[o*t+(l+1)%t]-i[o*t+(l+t-1)%t],u=i[(o+1)%t*t+l]-i[(o+t-1)%t*t+l],f=Math.hypot(c*e,u*e,1)||1,h=(o*t+l)*4;a.data[h]=(-c*e/f*.5+.5)*255,a.data[h+1]=(u*e/f*.5+.5)*255,a.data[h+2]=(1/f*.5+.5)*255,a.data[h+3]=255}return r.putImageData(a,0,0),In(s,n,!1)}function In(i,t=1,e=!0){let n=new as(i);return n.wrapS=n.wrapT=zs,Array.isArray(t)?n.repeat.set(...t):n.repeat.set(t,t),n.anisotropy=8,e&&(n.colorSpace=Je),n}function Ih(i,t,e,n,s=1){let[r,a]=Qn(t),o=a.createImageData(t,t);for(let l=0;l<t*t;l++){let c=se(e+(n-e)*i[l])*255;o.data[l*4]=o.data[l*4+1]=o.data[l*4+2]=c,o.data[l*4+3]=255}return a.putImageData(o,0,0),In(r,s,!1)}var Xl=null;function cr(){if(Xl)return Xl;let i=128,t=new Float32Array(i*i),e=jn(i,2,5,16,16);for(let o=0;o<i;o++)for(let l=0;l<i;l++){let c=l/i*32,u=o/i*32,f=(Math.floor(c)+Math.floor(u))%2;t[o*i+l]=Math.abs(Math.sin(f?c*3.1416:u*3.1416))*.5+e[o*i+l]*.4}let n=jn(i,3,9,32,2),s=jn(256,3,11,64,4),r=jn(256,4,3,4,4),a=jn(i,3,21,24,24);return Xl={weave:lr(t,i,1.6,3),strand:lr(n,i,3,[2,1]),scr:lr(s,256,.8,2),scrR:Ih(r,256,.35,1.1,2),pore:lr(a,i,.7,3)},Xl}function Ph(i){let t=cr(),e=(n,s=i?oi:sn)=>{if(!i)for(let r of["sheen","sheenRoughness","sheenColor","clearcoat","clearcoatRoughness","anisotropy","ior","specularIntensity"])delete n[r];return new s({vertexColors:!0,...n})};return{cloth:e({roughness:.82,normalMap:t.weave,normalScale:new vt(.55,.55),sheen:.16,sheenRoughness:.55,sheenColor:new zt("#bfc8ff")}),soft:e({roughness:.5,normalMap:t.pore,normalScale:new vt(.15,.15),clearcoat:.35,clearcoatRoughness:.45}),skin:e({roughness:.52,normalMap:t.pore,normalScale:new vt(.22,.22),sheen:.3,sheenRoughness:.45,sheenColor:new zt("#ff8a6a"),specularIntensity:.6}),hair:e({roughness:.42,normalMap:t.strand,normalScale:new vt(.8,.8),sheen:.25,sheenRoughness:.3,sheenColor:new zt("#ffffff"),specularIntensity:.8}),gloss:e({roughness:.12,clearcoat:1,clearcoatRoughness:.05}),metal:e({roughness:.42,metalness:.92,normalMap:t.scr,roughnessMap:t.scrR,normalScale:new vt(.5,.5)}),leather:e({roughness:.38,normalMap:t.pore,normalScale:new vt(.6,.6),clearcoat:.25,clearcoatRoughness:.4}),glow:new sn({vertexColors:!0,emissive:"#ffffff",emissiveIntensity:1.6,roughness:.4}),glass:new oi({vertexColors:!0,transparent:!0,opacity:.28,roughness:.04,metalness:0,clearcoat:1,depthWrite:!1})}}var Lh=i=>(i.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance*=vColor.rgb;")},i);var an=(i,t,e,n,s)=>{let r=Math.hypot(t,e,n),a=i.x*t/r+i.y*e/r+i.z*n/r;return Math.exp((a-1)/(s*s*.5))};function mf(i,t){let e=10.4,n=Math.max(0,i.z),s=se(-i.y);return e-=.9*s*s*(1-n*.55)+.9*_e(.3,.95,s)*Math.abs(i.x)*1.2+.95*i.x*i.x,e+=.95*an(i,0,-.72,.72,.34),e+=(t.cute?.7:1.15)*an(i,0,-.16,1,.105)+(t.cute?.2:.42)*an(i,0,.02,1,.09),e+=.35*(an(i,.42,-.3,.8,.26)+an(i,-.42,-.3,.8,.26)),e-=.75*(an(i,.38,.06,.9,.2)+an(i,-.38,.06,.9,.2)),e+=.32*(an(i,.36,.33,.86,.2)+an(i,-.36,.33,.86,.2)),e+=.35*an(i,0,-.46,.88,.2),e*(i.z<0?1+.03*-i.z:1)}var ms=(i,t,e)=>{let n=8,s=C();for(let r=0;r<7;r++){s.set(i,t,n);let a=s.length();s.divideScalar(a);let o=mf(s,e),l=o*o-i*i-t*t;n=l>0?Math.sqrt(l):0}return n};function Y_(i,t){let e=new dn(1,72,54),n=e.attributes.position,s=C(),r=Nt(i),a=[],o=we(r,"#ff5a4a",.42),l=we(r,"#c8403c",.34);for(let f=0;f<n.count;f++){s.fromBufferAttribute(n,f);let h=mf(s,t);n.setXYZ(f,s.x*h,s.y*h,s.z*h);let d=.5*(an(s,.5,-.26,.8,.2)+an(s,-.5,-.26,.8,.2))+.3*an(s,0,-.17,1,.1),p=we(r,o,t.hor?0:d);if(t.hor){let _=an(s,.36,.03,.9,.27)+an(s,-.36,.03,.9,.27);p=we(p,"#120610",se(_*1.15)),p=we(p,"#2a1420",.55*(an(s,.62,-.42,.62,.16)+an(s,-.62,-.42,.62,.16)))}p=we(p,l,.55*se(1.4*Math.exp(-((s.x*h/2.3)**2+((s.y*h+4.75)/.8)**2)*1.2)*(s.z>0?1:0))),a.push(...p)}e.setAttribute("color",new he(a,3)),e.computeVertexNormals();let c=e.attributes.normal,u=73;for(let f=0;f<=54;f++){let h=f*u,d=h+72,p=c.getX(h)+c.getX(d),_=c.getY(h)+c.getY(d),g=c.getZ(h)+c.getZ(d),m=Math.hypot(p,_,g)||1;c.setXYZ(h,p/m,_/m,g/m),c.setXYZ(d,p/m,_/m,g/m)}return e}var ql=(i,t,e,n,s=10,r=1)=>Jt(i,a=>{let o=a<.18?Ot(.55,1,a/.18):Math.pow(Math.max(0,1-(a-.18)/.82),r?.62:.3)+.02;return[t*o,e*o]},8,n,s);function Z_(i,t,e,n){let s=Nt(e),r=(s[0]+s[1]+s[2])/3,a=()=>ne(s,.72+K()*.5),o=11,l=ne(s,r<.03?1:.55),c=n.hat,u=(m=4.6,y=-1.5,M=-6.5,v=o)=>{let S=new Be(18,48);for(let E=0;E<=48;E++){let x=E/48*6.28319,b=Math.cos(x),R=b>0?Ot(y,m,Math.pow(b,1.6)):Ot(y,M,Math.pow(-b,.8)),w=Math.acos(se(R/v,-1,1));for(let I=0;I<18;I++){let D=(17-I)/17*w,U=v+(I===0?-.9:0)+Math.sin(E*2.1+I*.2)*.06;S.set(I,E,-Math.sin(x)*Math.sin(D)*U*.95,Math.cos(D)*U*1,Math.cos(x)*Math.sin(D)*U*1-(b<0?.25:0))}}i.add(S.done().g,{fn:E=>{let x=Math.sin(Math.atan2(E.x,E.z)*26+E.y*.4)*.5+.5;return ne(s,.62+x*.35)}},"hair")},f=(m,y,M=o)=>C(Math.sin(m)*Math.cos(y)*M,Math.sin(y)*M,Math.cos(m)*Math.cos(y)*M),h=(m,y,M,v,S,E=.5,x=.55,b=5)=>{let R=[];for(let I=0;I<b;I++){let D=I/(b-1);R.push(f(Ot(m,M,D),Ot(y,v,D),o+.1+Math.sin(D*3.1)*E+(D===1?.25:0)))}let w=f((m+M)/2,(y+v)/2,1);i.add(ql(R,S,x,C().crossVectors(C().subVectors(R[b-1],R[0]),w).normalize()),a(),"hair")},d=(m=0)=>{for(let M=0;M<9;M++){let v=(M+.5)/9*2-1,S=v*.95,E=m===1?.28:m===2?-.3*Math.sign(v||1):.12;h(S*.62+.05,1.05,S+E,Ot(.36,.02,Math.pow(Math.abs(v),2.2))+K()*.07,1.75-.4*Math.abs(v),.75,.6)}},p=(m=20,y=.05)=>{for(let M=0;M<m;M++){let v=1+M/(m-1)*4.28;h(v*.9+.3,1.25,v,y-.25+K()*.25,2,.5,.55)}},_=(m,y,M,v,S=0,E=1)=>{let x=f(m,y,o+.2),b=C(Math.sin(m),0,Math.cos(m)),R=[f(m,y+.55,o+.3),x];for(let w=1;w<=4;w++){let I=w/4;R.push(C(x.x+b.x*(E*Math.sin(I*2.4)*1.4+S*I*I),x.y-M*I,x.z+b.z*(E*Math.sin(I*2.4)*1.4+S*I*I)))}i.add(ql(R,v,.95,C().crossVectors(b,C(0,1,0)),14,0),a(),"hair")},g=(m,y,M,v,S=.4,E=0)=>{let x=f(m,y,o-1.6),b=f(m,y,1),R=x.clone().addScaledVector(b,M*.5),w=x.clone().addScaledVector(b,M*.92).add(C(E,M*S,-M*.12));i.add(Jt([x,R,w],I=>[v*Math.pow(Math.max(0,1-I),.75)+.03,v*.62*Math.pow(Math.max(0,1-I),.75)+.03],9,C(-Math.cos(m),0,Math.sin(m)),9),a(),"hair")};if(t!==7){if(t===11){let m=new Be(22,44),y=Nt(n.hood||e);for(let M=0;M<22;M++)for(let v=0;v<=44;v++){let S=v/44*6.28319,E=Ot(Math.PI,.86,Math.min(1,M/19)),x=M<20?12.6:M===20?12:11.1,b=M<20?E:.84,R=Math.sin(b)*Math.cos(S),w=Math.sin(b)*Math.sin(S),I=Math.cos(b);m.set(M,v,-R*x*.98,w*x*1.02-(w<0?.6:-.5),I*x)}i.add(m.done().g,y,n.shine?"gloss":"cloth");return}if(t===6){for(let m=0;m<120;m++){let y=1-(m+.5)/120*1.55,M=m*2.39996,v=Math.asin(se(y,-1,1));if(Math.cos(M)*Math.cos(v)>.35&&v<.42)continue;let S=2.5+K()*1.1,E=f(M,v,o+(c?.3:2.2));i.add(new Ei(S,2),a(),"hair",Q(E.x*1.02,E.y,E.z))}u();return}if(u(t===10?6:4.9),t===0&&(c||p(22,.15),d(1),!c))for(let m=0;m<9;m++)h(-.5+m*.12,1.5,-.9+m*.24,.75,1.7,1.1,.7);if(t===1){for(let m=0;m<34;m++){let y=.12+K()*1.35,M=m*2.39996;Math.cos(M)*Math.cos(y)>.55&&y<.62||g(M,y,7+K()*5,2.5,.35,0)}d(2)}if(t===8){for(let m=0;m<30;m++){let y=.2+K()*1.3,M=m*2.39996;Math.cos(M)*Math.cos(y)>.5&&y<.6||g(M,y,8+y*7+K()*3,2.7,.85,(K()-.5)*4)}d(2)}if(t===10)for(let m=0;m<13;m++){let y=.95+m*.17;for(let M of[-.8,.8]){let v=C(M,Math.sin(y)*o*.94,Math.cos(y)*o*.94),S=C(M*2.2,Math.sin(y)*o+7+Math.sin(m*.5)*3,Math.cos(y)*(o+6)-2);i.add(Jt([v,v.clone().lerp(S,.5).add(C(0,.6,.8)),S],E=>[2.2*Math.pow(Math.max(0,1-E),.6)+.03,1.5*Math.pow(Math.max(0,1-E),.6)+.03],8,C(0,0,1),8),a(),"hair")}}if((t===2||t===12||t===4||t===5||t===9||t===3)&&(d(t===5||t===9?2:0),c||p(16,.2)),t===2)for(let m=0;m<21;m++){let y=1.12+m/20*4.06,M=Math.abs(y-3.1416);_(y,.1,M>1.7?17+K()*2:23+K()*4,2.3,M<1.2?-1.5:1.2)}if(t===3)for(let m=0;m<19;m++){let y=1.08+m/18*4.12;_(y,.1,10.5+K()*1.5,2.4,-1.8,1.6)}if(t===4)for(let m of[-1,1]){let y=C(m*11,3.4,-3.5);i.add(new fn(1.7,.75,10,20),n.tie||"#ff6fae","soft",Q(y.x,y.y,y.z,0,m*1.2,0));for(let M=0;M<9;M++){let v=M*.7,S=1.5;i.add(ql([y.clone(),C(y.x+m*3+Math.cos(v)*S,y.y+1.5+Math.sin(v)*S,y.z-1+Math.sin(v)*S),C(y.x+m*4.6+Math.cos(v)*S*1.5,y.y-8,y.z-1+Math.sin(v)*S*1.6),C(y.x+m*3+Math.cos(v)*S,y.y-18-K()*3,y.z+Math.sin(v)*S)],1.9,1.4,C(0,0,1),14),a(),"hair")}}if(t===5){let m=C(0,6.4,-10);i.add(new fn(1.9,.8,10,20),n.tie||"#e5483b","soft",Q(m.x,m.y,m.z,.7,0,0));for(let y=0;y<13;y++){let M=y*.9,v=1.7;i.add(ql([m.clone(),C(Math.cos(M)*v,m.y+2.4,m.z-4),C(Math.cos(M)*v*1.7,m.y-7,m.z-6.5+Math.sin(M)*v),C(Math.cos(M)*v*1.2,m.y-20-K()*4,m.z-3+Math.sin(M)*v)],2,1.4,C(1,0,0),16),a(),"hair")}}if(t===9)for(let m of[-1,1]){let y=C(m*7.2,10,-1.5);i.add($t(4.3,4.1,4.3),ne(s,.8),"hair",Q(y.x,y.y,y.z));for(let M=0;M<7;M++){let v=M*.9;i.add(Jt(Array.from({length:6},(S,E)=>C(y.x+Math.cos(v+E*.4)*4.1*Math.cos(E*.26),y.y+Math.sin(E*.26)*4.4,y.z+Math.sin(v+E*.4)*4.1*Math.cos(E*.26))),()=>[.75,.75],6,C(0,1,0),8),a(),"hair")}}if(t===12)for(let m of[-1,1])for(let y=0;y<8;y++){let M=-2-y*2.7,v=m*(10.6+Math.sin(y*.6)*.9);for(let S of[-1,1])i.add($t(1.9-y*.06,1.8,1.6),a(),"hair",Q(v+S*.7,M+S*.4,2,0,0,S*.5))}}}var Dh={};function df(i,t){let e=i+t;if(Dh[e])return Dh[e];let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d"),r=t.endsWith("h"),a=s.createRadialGradient(128,128,40,128,128,128);a.addColorStop(0,"#ffffff"),a.addColorStop(.7,"#f4f1ee"),a.addColorStop(1,"#d9c4bd"),s.fillStyle=a,s.fillRect(0,0,256,256);let o=t==="big"?70:60,l=s.createRadialGradient(128,140,4,128,128,o),c=new zt(i),u=c.clone().lerp(new zt("#fff"),.35),f=c.clone().multiplyScalar(.28);l.addColorStop(0,"#"+u.getHexString()),l.addColorStop(.62,"#"+c.getHexString()),l.addColorStop(.86,"#"+f.getHexString()),l.addColorStop(1,"#120c10"),s.fillStyle=l,s.beginPath(),s.arc(128,128,o,0,7),s.fill(),s.globalAlpha=.35;for(let d=0;d<70;d++){let p=d*.0898;s.strokeStyle=d%2?"#"+u.getHexString():"#"+f.getHexString(),s.lineWidth=1.6,s.beginPath(),s.moveTo(128+Math.cos(p)*20,128+Math.sin(p)*20),s.lineTo(128+Math.cos(p)*(o-9),128+Math.sin(p)*(o-9)),s.stroke()}if(s.globalAlpha=1,s.fillStyle="#08060a",s.beginPath(),t==="cat"?s.ellipse(128,128,10,40,0,0,7):s.arc(128,128,o*.42,0,7),s.fill(),s.fillStyle="rgba(255,255,255,.95)",s.beginPath(),s.arc(106,102,15,0,7),s.fill(),s.fillStyle="rgba(255,255,255,.5)",s.beginPath(),s.arc(150,152,8,0,7),s.fill(),r){s.fillStyle="#050208",s.fillRect(0,0,256,256);let d=s.createRadialGradient(128,128,4,128,128,62);d.addColorStop(0,"#ffffff"),d.addColorStop(.35,i),d.addColorStop(1,"#050208"),s.fillStyle=d,s.fillRect(0,0,256,256)}let h=new as(n);return h.colorSpace=Je,Dh[e]=h}var ff={},J_=(i,t,e)=>ff[i+t+e]||(ff[i+t+e]=new oi({map:df(i,t+(e>1?"h":"")),roughness:.08,clearcoat:1,clearcoatRoughness:.02,emissive:e?"#ffffff":"#000000",emissiveMap:e?df(i,t+(e>1?"h":"")):null,emissiveIntensity:e>1?3.2:e?.5:0})),pf=new dn(1,24,10,0,6.28319,0,1.5708),Pn=(i,t,e=0,n=0,s=0)=>{let r=new de(i,t);return r.position.set(e,n,s),r.castShadow=!1,r.receiveShadow=!0,r},qi=(i,t)=>{let e=i.attributes.position.count,n=new Float32Array(e*3),s=Array.isArray(t)?t:Nt(t);for(let r=0;r<e;r++)n.set(s,r*3);return i.setAttribute("color",new Ee(n,3)),i};function $_(i,t,e,n){let s=[],r=[],a=i[0].length;for(let l of i)for(let[c,u,f]of l)s.push(c,u,ms(c,u,t)+e+(f||0));for(let l=0;l<i.length-1;l++)for(let c=0;c<a-1;c++){let u=l*a+c;r.push(u,u+a,u+1,u+1,u+a,u+a+1)}let o=new Ae;return o.setAttribute("position",new he(s,3)),o.setIndex(r),o.computeVertexNormals(),qi(o,n)}function gf(i,t){i.hor&&(i.glowEye=2);let e=new fe,n=new re,s=i.eye||"n",r=i.mouth||"n",a=i.cute?1:0;Ye(i.seed||1),n.add(Y_(i.skin,i),null,"skin");let o=i.st===11;if(!o)for(let O of[-1,1])n.add($t(1.1,2.5,1.75),i.skin,"skin",Q(O*9.5,-.8,-.4,0,O*.35,O*-.12)),n.add($t(.6,1.6,1.05),ne(we(i.skin,"#c0392b",.25),.8),"skin",Q(O*10.15,-.8,.05,0,O*.35,O*-.12));let l=[(O,nt)=>{let it=O-20,gt=22.5-nt,rt=it*it+gt*gt;return rt<108?Math.sqrt(108-rt)*1:null}];i.st!==7&&l.push((O,nt)=>{let it=O-20,gt=22.5-nt,rt=it*it+gt*gt;return gt>4.6&&rt<121?Math.sqrt(121-rt):null}),o&&l.push((O,nt)=>{let it=O-20,gt=22.5-nt,rt=it*it+gt*gt;return rt<158&&(gt>8.6||Math.abs(it)>9)?Math.sqrt(158-rt):null});let c=Vl(n,{base:l,round:!i.boxy,steel:i.steel}),u=[],f=c.e;c.e=(O,nt,it,gt,rt)=>{if(rt!=="."&&Math.abs(O-20)<2.5&&nt>17&&nt<26&&it>7.5){if(rt===i.skin)return c;let At=it/10.6,Qt=new Be(20,44),ot=se(9.9/it,.3,1.02);for(let $=0;$<20;$++)for(let lt=0;lt<=44;lt++){let J=lt/44*6.28319,X=Ot(Math.PI,Math.asin(Math.min(.995,ot)),Math.min(1,$/17)),Z=$<18?1:$===18?.96:.88,dt=Math.max(12.3,it+1);Qt.set($,lt,-Math.sin(X)*Math.cos(J)*dt*Z,Math.sin(X)*Math.sin(J)*dt*Z*(gt/it)*1.04+(22.5-nt),Math.cos(X)*dt)}return u.length&&it<u[0]||(u.push(it),n.add(Qt.done().g,rt,i.shine?"gloss":"soft")),c}return f(O,nt,it,gt,rt)},i.fn&&i.fn(c);let h=i.hat;Z_(n,i.st,i.hair,{hat:h,shine:i.shine,tie:i.tie,hood:i.hood}),n.meshes(t,e);let d=.55,p=a?4.05:3.75,_=a?3.35:2.75,g=i.iris||"#5a3420",m=s==="cat"?"cat":a?"big":"n",y=s==="s",M=[],v=[],S=t.skin,E=we(i.skin,"#a0503c",.2),x=s==="vis",b=i.glowEye;if(!x)for(let O of[-1,1]){let nt=ms(O*p,d,i)-_*.62,it=new fe;it.position.set(O*p,d,nt),it.rotation.y=O*.16;let gt=Pn(new dn(_,28,20),J_(g,m,b));gt.rotation.y=-1.5708,it.add(gt);let rt=Pn(qi(pf.clone().scale(_*1.07,_*1.07,_*1.07),E),S),At=Pn(qi(pf.clone().scale(_*1.05,-_*1.05,_*1.05),E),S);At.geometry.index.array.reverse(),At.geometry.computeVertexNormals();let Qt=Pn(qi(new fn(_*1.07,_*(a?.12:.1),6,24,2.5).rotateX(1.5708).rotateY(-.32-1.5708+1.57),"#1a1016"),t.hair);if(rt.add(Qt),i.fem||a)for(let ot=0;ot<3;ot++){let $=.35+ot*.24,lt=Pn(qi(new Ne(_*.07,_*.5,5),"#1a1016"),t.hair);lt.position.set(O*Math.sin($+.35)*_*1.1,_*.06,Math.cos($+.35)*_*1.12),lt.rotation.set(.9,0,-O*1.1),rt.add(lt)}it.add(rt,At),e.add(it),M.push(gt),v.push([rt,At,O])}let R=[];if(!x&&s!=="sun")for(let O of[-1,1]){let nt=[];for(let rt=0;rt<6;rt++){let At=rt/5,Qt=O*Ot(2.1,6.6,At),ot=d+_+1.3+Math.sin(At*2.4+.2)*.75;nt.push(C(Qt,ot,ms(Qt,ot,i)+.18))}let it=Pn(qi(Jt(nt,rt=>[.62*Math.pow(Math.sin(rt*2.6+.45),.7)+.04,.34],7,C(0,1,0),10),i.brow||ne(i.st===7&&!i.browc?we(i.skin,"#3a2018",.65):i.hair,.55)),t.hair),gt=new fe;gt.add(it),e.add(gt),R.push([gt,O])}let w=new re;if(s==="gl"||s==="sun")for(let O of[-1,1]){let nt=ms(O*p,d,i)+1.35;w.add(new fn(3.7,.32,8,36),s==="sun"?"#15151c":i.rim||"#2b2f45","gloss",Q(O*4.05,d,nt,0,O*.2,0)),w.add(new He(3.6,3.6,.2,30),s==="sun"?"#0c0c14":"#dff4ff",s==="sun"?"gloss":"glass",Q(O*4.05,d,nt,1.5708,0,-O*.2)),w.add(Jt([C(O*7.8,d+.6,nt-.8),C(O*10.2,d+.6,2),C(O*10.4,d+.2,-1)],()=>[.28,.28],6),s==="sun"?"#15151c":i.rim||"#2b2f45","gloss"),O>0&&w.add(Jt([C(-.9,d+.4,nt+.1),C(0,d+.8,nt+.35),C(.9,d+.4,nt+.1)],()=>[.28,.28],6),s==="sun"?"#15151c":i.rim||"#2b2f45","gloss")}if(x){let O=new Be(8,30);for(let nt=0;nt<8;nt++)for(let it=0;it<=30;it++){let gt=it/30*6.28319,rt=[0,1,1.02,1.03,1.03,1.02,1,0][nt];O.set(nt,it,-Math.sin(gt)*11.6*rt,Ot(-2.2,3.4,nt/7),Math.cos(gt)*11.9*rt)}w.add(O.done().g,"#ff3b6b","glow")}if(i.blood){let O=i.blood,nt=(gt,rt,At,Qt)=>{let ot=[];for(let $=0;$<9;$++){let lt=rt-At*$/8,J=gt+Math.sin($*.9+O+gt)*.28;ot.push(C(J,lt,ms(J,lt,i)+.08))}w.add(Jt(ot,$=>[Qt*(1+.12*Math.sin($*9)),.22],8,C(0,1,0),16),"#c20d1c","gloss"),w.add($t(Qt*1.5,Qt*1.9,.42,12,10),"#c20d1c","gloss",Q(ot[8].x,ot[8].y,ot[8].z))},it=O%2?1:-1;nt(it*6,5.6,6+O*.5,.38),nt(it*4.6,6,2.8,.3),nt(-it*6.4,-.8,3+O*.3,.26),nt(-1.9,-5.1,2.2+O*.22,.42),nt(1.6,-5.2,3.2-O*.15,.34),nt(2.3,-5,1.6,.26)}w.meshes(t,e);let I={},D=-4.75,U="#3a0d12",z=(O,nt,it,gt,rt,At=D)=>{let Qt=[];for(let ot=0;ot<=5;ot++){let $=[];for(let lt=0;lt<=16;lt++){let J=1-lt/8,X=J*O,Z=At+J*J*it,dt=Z-nt*Math.pow(1-J*J,.7);$.push([X,Ot(Z,dt,ot/5)])}Qt.push($.reverse())}return $_(Qt,i,rt,gt)},N=(O,...nt)=>{let it=new fe;it.add(...nt),it.visible=!1,e.add(it),I[O]=it},L=(O,nt,it=.24)=>{let gt=[];for(let rt=0;rt<=8;rt++){let At=rt/4-1,Qt=At*O,ot=D+At*At*nt;gt.push(C(Qt,ot,ms(Qt,ot,i)+.03))}return Pn(qi(Jt(gt,rt=>[it*Math.sin(rt*2.7+.22)+.03,.14],6,C(0,1,0),12),we(i.skin,"#5a1418",.8)),t.skin)},F=[],W=r==="fg"||r==="tk"||r==="k"||r==="a"||r==="j"||r==="th",k=O=>W&&!i.nofang?[-1,1].map(nt=>{let it=Pn(qi(new Ne(.42,1.25,8),"#fffaf0"),t.gloss,nt*1.7,O,ms(nt*1.7,O,i)+.18);return it.rotation.x=Math.PI,it}):[];N("n",r==="o"?Pn(z(1.1,1.5,.2,U,.06),t.gloss):L(r==="st2"?3.2:2.6,r==="bd2"?.1:.62),...k(D-.45));let Y=(O,nt,it)=>[Pn(z(O+.35,nt+.5,it,we(i.skin,"#b8323a",.55),.05,D+.7),t.skin),Pn(z(O,nt,it,U,.12,D+.5),t.gloss),Pn(z(O*.82,nt*.26,it*.7,"#fff8f0",.2,D+.42),t.gloss),Pn(z(O*.55,nt*.34,-.3,"#e0606a",.19,D-nt*.52),t.gloss)];N("smile",...Y(3.2,2.7,.95),...k(D-.2)),N("shout",...Y(2.7,3.4,.35),...k(D-.3)),N("hurt",...Y(2.2,2.1,-.75));let st="",mt={open:1},bt=(O,nt,it=0)=>{if(O==="blink"&&(O="n",nt=1),O!==st){for(let rt in I)I[rt].visible=rt===O;st=O;for(let[rt,At]of R)rt.rotation.z=0,rt.position.set(0,0,0),O==="shout"&&(rt.position.y=-.75,rt.rotation.z=At*.16),O==="hurt"&&(rt.position.y=.3,rt.rotation.z=-At*.17),O==="smile"&&(rt.position.y=.6)}let gt=nt?0:O==="hurt"?.12:O==="smile"?.9:y&&O!=="shout"?.42:O==="shout"?.92:1;mt.open+=(gt-mt.open)*.45;for(let[rt,At]of v)rt.rotation.x=Ot(.62,a?-.98:-.72,mt.open),At.rotation.x=O==="smile"&&!nt?.42:Ot(-.3,a?.85:.7,mt.open);for(let rt of M)rt.rotation.y=-1.5708+it};return bt("n"),mt.open=1,bt("n"),{g:e,mood:bt}}var zM=C(0,1,0),K_=(()=>{let i;return()=>{if(i)return i;let t=new re,e=new re,n=[1,1,1];t.add(Zt(6.4,5.6,3.6,1.5),n,"s",Q(3.1,0,0));for(let r=0;r<4;r++){let a=2.25-r*1.5;t.add(Jt([C(5.4,a,.4),C(7.3,a,.9),C(7.5,a,-1),C(5.6,a,-1.9)],o=>[.86,.86],8,C(0,1,0),9),n,"s")}t.add(Jt([C(2.2,2.4,-1.4),C(4.6,2.5,-2.7),C(6.6,1.3,-2.9)],r=>[1-.2*r,1-.2*r],8,C(0,1,0),8),n,"s"),e.add(Zt(6.2,5.8,2.8,1.3),n,"s",Q(3,0,0));for(let r=0;r<4;r++){let a=2.3-r*1.52,o=[4.6,5.3,5,3.9][r];e.add(Jt([C(5.4,a,0),C(5.6+o*.5,a*1.25,.4),C(5.6+o,a*1.45,-.5)],l=>[.82-.2*l,.82-.2*l],8,C(0,1,0),8),n,"s")}e.add(Jt([C(1.8,2.6,-.4),C(4,4.6,-1),C(6,5.6,-1.3)],r=>[1-.25*r,1-.25*r],8,C(0,0,1),8),n,"s");let s=r=>{let a=new fe;return r.meshes({s:null},a),a.children[0].geometry};return i=[s(t),s(e)]}})(),j_=(()=>{let i;return()=>{if(i)return i;let t=new re,e=[1,1,1],n=[-1,0,0],s=new Be(12,20);for(let o=0;o<12;o++){let l=o/11,c=Ot(-4.6,8.6,l),u=[0,3.2,4.9,5.3,5.2,4.7,4,3.5,3.1,2.7,1.9,0][o],f=[0,2,2.6,2.7,2.6,2.6,2.8,3,3,2.7,1.9,0][o];for(let h=0;h<=20;h++){let d=h/20*6.28319,p=Math.cos(d),_=Math.sin(d);s.set(o,h,c,1.1+Math.max(0,p)*u+Math.min(0,p)*.6,-_*f)}}t.add(s.done().g,e,"s"),t.add(Jt([C(-1.6,4.4,0),C(-1.7,7.4,0)],()=>[2.9,2.9],16,C(1,0,0),4),e,"s");let r=new Be(5,28);for(let o=0;o<5;o++)for(let l=0;l<=28;l++){let c=l/28*6.28319,u=[0,.96,1,.98,0][o],f=2+Math.cos(c)*7*u,h=Math.sin(c)*(2.9+.5*Math.max(0,Math.cos(c)))*u;r.set(o,l,f,[-.2,-.2,.3,1.7,1.7][o],h)}t.add(r.done().g,n,"s");let a=new fe;return t.meshes({s:null},a),i=a.children[0].geometry}})(),xf=(i,t)=>{i=i.clone();let e=i.attributes.color.array.slice();for(let n=0;n<e.length;n+=3){let s=t(e[n]);e[n]=s[0],e[n+1]=s[1],e[n+2]=s[2]}return i.setAttribute("color",new Ee(e,3)),i},di=C(),_f=C();function vf(i,t,e,n,s,r,a){di.subVectors(t,i);let o=di.length(),l=(e+n)*.995;o>l&&(t.copy(i).addScaledVector(di,l/o),o=l,di.subVectors(t,i)),o<4&&(di.setLength(4),t.copy(i).add(di),o=4),di.divideScalar(o);let c=(e*e-n*n+o*o)/(2*o),u=Math.sqrt(Math.max(0,e*e-c*c));return _f.copy(s).addScaledVector(di,-s.dot(di)).normalize(),r.copy(i).addScaledVector(di,c).addScaledVector(_f,u),u}var Ci=26,Yl=16,_a=C(),va=C(),ya=C(),Yi=C();function yf(i,t,e,n,s,r,a,o){let l=r.length;for(let c=0;c<l;c++){let[u,f,h,d]=r[c],p=.2,_;if(u<1-p)Yi.lerpVectors(t,e,u),_a.subVectors(e,t);else if(u>1+p)Yi.lerpVectors(e,n,u-1),_a.subVectors(n,e);else{_=(u-1+p)/(2*p);let g=Ot(t.x,e.x,1-p),m=Ot(t.y,e.y,1-p),y=Ot(t.z,e.z,1-p),M=Ot(e.x,n.x,p),v=Ot(e.y,n.y,p),S=Ot(e.z,n.z,p),E=(1-_)*(1-_),x=2*_*(1-_),b=_*_;Yi.set(g*E+e.x*x+M*b,m*E+e.y*x+v*b,y*E+e.z*x+S*b),_a.set((e.x-g)*(1-_)+(M-e.x)*_,(e.y-m)*(1-_)+(v-e.y)*_,(e.z-y)*(1-_)+(S-e.z)*_)}_a.normalize(),xa(_a,s,va,ya);for(let g=0;g<=Yl;g++){let m=g/Yl*6.28319,y=Math.cos(m),M=Math.sin(m),v=d?1+d*(Math.sin(u*19+Math.sin(m*2+a)*2.2+a)*.055+Math.sin(m*3+u*7+a)*.035):1;i.set(c,g,Yi.x+(va.x*y*h+ya.x*M*f)*v,Yi.y+(va.y*y*h+ya.y*M*f)*v,Yi.z+(va.z*y*h+ya.z*M*f)*v)}}i.done()}var hr=class{constructor(t,e){this.c=t,this.g=new fe;let n=this.g;this.M=e;let s=se((t.ar-2.2)/3),r=t.kind==="fat"?1:0,a=t.fem;this.fat=r;let o=se(t.T,-14,18);this.L=44+o*.92,this.S=26+o*.22,this.AL=28+o*.5,this.sw=(8.2+Math.max(0,t.sx-6)*.5)*(a?.92:1),this.hs=t.hs||(t.cute?1.1:1.03),this.hr=se((t.hr||t.ar+1.6)/4.2,.82,1.75),this.fr=se(.82+(t.lr-2.8)*.14,.8,1.35);let l=Nt(t.skin),c=Nt(t.arm),u=t.arm===t.skin,f=Nt(t.col),h=Nt(t.leg),d=Nt(t.leg2||t.leg),p=Nt(t.shoe),_=Nt(t.glove||t.arm),g=t.shiny?e.gloss:t.armor?e.metal:e.cloth,m=(3+s*2.1+r*.7)*(a?.88:1),y=u&&!t.noSleeve&&!["dr0"].includes(t.kind),M=ot=>new de(new Be(Ci,Yl).g,ot);this.armP=[];let v=t.glove&&t.glove!==t.skin,S=y?.52:2;for(let ot=0;ot<Ci;ot++){let $=ot<5?[-.13,-.12,-.085,-.03,.05][ot]:ot===Ci-1?2:Ot(.1,1.99,(ot-4.5)/(Ci-6.5));y&&ot===9&&($=.5),y&&ot===10&&($=.515);let lt=Math.exp(-((($-.16)/.2)**2)),J=Math.exp(-((($-.55)/.24)**2)),X=Math.exp(-((($-1.28)/.24)**2)),Z=m*(.84+lt*((u?.34:.16)+s*.2)+J*(.06+s*.25)+X*(.1+s*.2)-_e(1.4,2,$)*.34-Math.exp(-((($-1)/.12)**2))*.05),dt=y?$<S:!u,pt=0;dt&&(Z=Z*1.07+(y?.45*_e(0,.5,$)+.3:.45),pt=.9),!u&&!y&&$>1.86&&(Z*=1.1),$<.08&&(Z*=Math.sqrt(Math.max(.002,1-((.08-$)/.21)**2))),$===2&&(Z*=.05),this.armP.push([$,Z*1,Z*1.04,pt])}let E=(ot,$,lt)=>{let J=new Be(Ci,Yl),X=new de(J.g,$);for(let Z=0;Z<Ci;Z++)J.ring(Z,lt(ot[Z][0],Z));return X.castShadow=X.receiveShadow=!0,X.frustumCulled=!1,n.add(X),{G:J,m:X}},x=u?e.skin:t.armArmor?e.metal:t.hairyArm?e.hair:g,b=ne(c,.72);this.arms=[0,1].map(()=>E(this.armP,x,ot=>y?ot<S?ot>S-.06?Nt(t.trim):f:l:u?l:ot>1.84?b:c));let R=(3.5+(t.lr-2.4)*.55+s*.4)*(a?.95:1),w=t.leg2===t.skin||!t.leg2&&t.leg===t.skin,I=t.leg===t.skin;this.legP=[];let D=!I&&t.leg2&&t.leg2!==t.leg;for(let ot=0;ot<Ci;ot++){let $=ot<5?[-.16,-.15,-.11,-.05,.04][ot]:ot===Ci-1?2:Ot(.1,1.99,(ot-4.5)/(Ci-6.5));D&&ot===13&&($=.86),D&&ot===14&&($=.875);let lt=Math.exp(-((($-.25)/.4)**2)),J=Math.exp(-((($-1.32)/.22)**2)),X=R*(.86+lt*.24*(1+s*.5)-.14*Math.exp(-((($+.02)/.13)**2))+J*.2-_e(1.5,2,$)*.3-Math.exp(-((($-1)/.1)**2))*.04),Z=D?$<.87:!I,dt=0;Z&&(X=X*1.1+(D?.9*_e(.3,.87,$)+.3:.35+_e(1.5,1.85,$)*.9),dt=.8),X*=.66+.34*_e(-.12,.2,$),$<.06&&(X*=Math.sqrt(Math.max(.002,1-((.06-$)/.22)**2))),$===2&&(X*=.05),this.legP.push([$,X,X*1.05,dt])}let U=t.boot?1.45:9;this.legs=[0,1].map(()=>E(this.legP,I||D&&w?e.skin:t.legArmor?e.metal:g,ot=>ot>U?p:D?ot<.87?ot>.8?ne(h,.75):h:d:ot>1.88&&!I?ne(h,.7):h));let z=22,N=36;this.TV=z,this.TU=N,this.torso=new Be(z,N);let L=(a?.74:.86)-s*.06,F=this.sw*1.02;this.tp=[];for(let ot=0;ot<z;ot++){let $=ot/(z-1),lt=[[0,.72],[.07,1.12],[.2,1.04],[.34,L],[.55,.95],[.74,1.08],[.84,.98],[.9,.62],[.94,.36],[1,.33]],J=[[0,.62],[.07,1.02],[.2,.86],[.34,.56],[.55,.66],[.72,.74+s*.1],[.84,.62],[.9,.46],[.94,.35],[1,.34]],X=_t=>{for(let Ft=1;Ft<_t.length;Ft++)if($<=_t[Ft][0]){let[Vt,kt]=_t[Ft-1],[H,ae]=_t[Ft];return Ot(kt,ae,_e(Vt,H,$))}return _t[_t.length-1][1]},Z=X(lt)*F,dt=X(J)*F,pt=Math.exp(-((($-.42)/.27)**2));if(r&&(Z+=pt*(3.6+t.sx*.2),dt+=pt*(5+t.sx*.22)),$<.14){let _t=Math.sqrt(Math.max(.002,1-((.14-$)/.142)**2));Z*=_t,dt*=_t}ot===z-1&&(Z*=.05,dt*=.05),($>.9||!1)&&(Z=Math.min(Z,3.7+s*.9),dt=Math.min(dt,3.7+s*.8)),this.tp.push([$,Z,dt,pt*r])}let W=t.kind,k=Ch(80,28,0,0,8),Y=k.x,st={...k};this.paint(k,t);let mt=In(k.c,1);mt.flipY=!0,mt.wrapT=vn;let bt=(t.armor?e.metal:t.shiny?e.gloss:e.cloth).clone();bt.map=mt,bt.vertexColors=!0,!t.armor&&!t.shiny&&(bt.normalMap=cr().weave),this.bm=bt;let O=this.tm=new de(this.torso.g,bt);O.castShadow=O.receiveShadow=!0,O.frustumCulled=!1,n.add(O);let nt=this.torso.UV;for(let ot=0;ot<z;ot++)for(let $=0;$<=N;$++){let lt=(ot*(N+1)+$)*2;nt[lt]=$/N,nt[lt+1]=ot/(z-1)}this.neck=new Be(6,14),this.nm=new de(this.neck.g,e.skin);for(let ot=0;ot<6;ot++)this.neck.ring(ot,ne(l,.92));if(this.nm.castShadow=this.nm.receiveShadow=!0,n.add(this.nm),["dr","robe","coat"].includes(W)){this.sk={n:10,u:52,len:W==="dr"?15:W==="robe"?this.L*.74:this.L*.62,open:W==="coat"};let ot=this.skirt=new Be(this.sk.n,this.sk.u),$=Nt(t.col),lt=Nt(t.trim);for(let Z=0;Z<this.sk.n;Z++)for(let dt=0;dt<=this.sk.u;dt++){let pt=dt/this.sk.u*6.28319,Ht=Math.cos(pt)>.93;ot.col(Z,dt,Z>=this.sk.n-2&&W!=="coat"||W==="robe"&&Ht?lt:ne($,Z>=this.sk.n-2?.85:1))}let J=(t.shiny?e.gloss:e.cloth).clone();J.side=We;let X=this.skm=new de(ot.g,J);X.castShadow=X.receiveShadow=!0,X.frustumCulled=!1,n.add(X)}let it=Nt(t.claw?t.glove||"#e5483b":t.glove||t.skin),gt=(v||!t.glove)&&t.glove!==t.skin&&t.glove?e.leather:e.skin;this.hands=[0,1].map(()=>{let ot=new fe;if(t.claw){let $=new re;for(let lt of[-1,1])$.add(Jt([C(1,0,0),C(5,lt*4.4,0),C(11,lt*3.4,0),C(14.5,lt*.7,0)],J=>[2.4*(1-J*.8),2.1*(1-J*.75)],10,C(0,0,1),12),it,"g");$.add($t(3.6,3.4,3),it,"g",Q(2,0,0)),$.meshes({g:t.robot?e.metal:e.gloss},ot)}else for(let $ of K_()){let lt=new de(xf($,()=>it),gt);lt.castShadow=lt.receiveShadow=!0,ot.add(lt)}if(t.nails){let $=new re;for(let lt=0;lt<4;lt++)$.add(new Ne(.7,5,6),"#efe2c0","g",Q(11,2.3-lt*1.52,0,0,0,-1.57));$.meshes({g:e.gloss},ot)}return ot.scale.setScalar(this.hr*.78),n.add(ot),ot});let rt=we("#ffffff",t.shoe,.12);this.feet=[0,1].map(()=>{let ot=new de(xf(j_(),$=>$<0?rt:p),t.legArmor?e.metal:e.leather);return ot.castShadow=ot.receiveShadow=!0,ot.scale.setScalar(this.fr*.95),n.add(ot),ot}),this.head=gf(t.head,e),this.head.g.scale.setScalar(this.hs),n.add(this.head.g),this.chest=new fe,n.add(this.chest);let At=new re,Qt=1.45;if(t.extra){let ot=Vl(At,{oy:8,s:this.sw/9,z0:0,base:[]});t.play(ot,t.extra)}if(t.chest&&t.chest(At,this),At.meshes(e,this.chest),t.back){let ot=Ch(92,92,14,16,6);t.back(ot);let $=Wl(ot.c,{cell:5,th:t.backTh||1.8,scale:Qt/6,cx:276,cy:294,fold:t.wing?.5:t.cape?.18:.08,hang:t.cape?.16:0,box:t.boxBack});if($){let lt=(t.wing||t.shiny?e.soft:e.cloth).clone();lt.vertexColors=!1,lt.map=$[1],lt.normalMap=null,lt.side=We,lt.alphaTest=.5,t.glowBack&&(lt.emissiveMap=$[1],lt.emissive=new zt("#fff"),lt.emissiveIntensity=.55);let J=this.backM=new de($[0],lt);J.castShadow=!0,J.receiveShadow=!0,this.back=new fe,this.back.add(J),n.add(this.back)}}this.v={sway:0,sv:0,px:0},this.t=[C(),C(),C(),C(),C(),C(),C(),C(),C(),C()]}paint(t,e){let n=t.x,s=e.kind,r=e.col,a=e.trim,o=0,l=(h,d,p)=>t.b(-2,h,84,d,p);l(-2,32,r);let c=["tee","big","fat","ov","arm","suit"].includes(s),u=s==="fat"?21.2:18.6;if(c?(l(u+1.4,12,e.leg===e.skin?r:e.leg),l(u,1.9,s==="suit"?"#2a2018":a),t.b(38,u-.3,4,2.5,"#e8c860")):l(20,9,r),s==="dr"&&l(17.4,1.7,a),s==="robe"&&(l(15.5,2,a),t.b(38.6,2,2.8,26,a)),n.save(),n.translate(20,0),s==="ov"&&(t.b(10,10,20,18,a),t.b(11,2,3,10,a),t.b(26,2,3,10,a),t.e(12.5,11.5,.9,.9,"#ffe9a0"),t.e(27.5,11.5,.9,.9,"#ffe9a0"),t.b(16,13,8,5,"rgba(0,0,0,.18)")),s==="suit"||s==="coat"){t.t([13,0,27,0,20.5,15,19.5,15],s==="suit"?"#ffffff":a),s==="suit"&&t.t([18.6,3,21.4,3,20.9,5,22,13,20,15,18,13,19.1,5],a),n.strokeStyle="rgba(0,0,0,.45)",n.lineWidth=.35,n.beginPath(),n.moveTo(13,0),n.lineTo(20,15),n.lineTo(27,0),n.moveTo(20,15),n.lineTo(20,20),n.stroke();for(let h of[16,18])t.e(21.2,h,.55,.55,"#e8d8a0")}if((s==="arm"||e.armor)&&(t.t([10,3,30,3,28,13,20,17,12,13],a),n.strokeStyle="rgba(20,24,40,.5)",n.lineWidth=.5,n.strokeRect(12,5,16,10)),e.deco&&e.deco(t),n.restore(),["tee","big","fat","dr","robe","ov"].includes(s)){for(let h of[2])l(-3,h+3.2,e.collar||a);n.save(),n.translate(20,0),t.t([14.5,-2,25.5,-2,20,6.4],e.skin),n.restore()}if(e.blood){Ye(e.blood*5+1);let h=(d,p,_,g)=>{t.l(d,p,d+(K()-.5)*.8,p+_,g,"#bd0e1c"),t.e(d,p+_,g*1.35,g*1.6,"#bd0e1c")};for(let[d,p]of[[14,5],[25,8],[19,12],[50,6],[62,10]]){let _=d+K()*4,g=p+K()*3;t.e(_,g,2.1+K()*1.4,1.3+K(),"#7c0711"),t.e(_+.7,g+.3,1.5+K(),.9+K()*.6,"#bd0e1c");for(let m=0;m<3;m++)h(_-1.8+m*1.7+K(),g,2.5+K()*6.5,.22+K()*.22);for(let m=0;m<4;m++)t.e(_+(K()-.5)*8,g+(K()-.5)*5,.25+K()*.3,.25+K()*.3,"#bd0e1c")}}n.globalAlpha=.1,n.strokeStyle="#000",n.lineWidth=.6,Ye(e.seed||3),n.globalAlpha=.12;let f=n.createLinearGradient(0,0,0,28);f.addColorStop(.55,"rgba(0,0,0,0)"),f.addColorStop(.72,"#000"),f.addColorStop(.8,"rgba(0,0,0,0)"),n.fillStyle=f,n.fillRect(0,0,80,28),n.globalAlpha=1}pose(t,e={}){let{L:n,S:s,AL:r,sw:a}=this,o=this.t,l=this.c,c=n/28.5,u=se(1-t[0]/27),f=Math.min(n*1.005,t[0]*c)+2.6,h=t[1]*1.1,d=t[2]*1.55,p=t[5],_=t[7],g=(e.yaw??38)+se((p-_-7)*.75,-52,40),m=(e.yaw??38)*.75+se((p-_-7)*.25,-16,14),y=Math.PI/180,M=g*y+(e.spin||0),v=m*y+(e.spin||0),S=o[0].set(h,f,0),E=o[1].set(h+d*.72,f+s*(1-Math.abs(d)/90),0),x=o[2].set(h+d*1+1,f+s+3.4-Math.abs(d)*.1,0),b=this.torso,R=1+(e.br||0),w=this.TV,I=this.TU,D=C(),U=C();C().subVectors(x,S).normalize();for(let X=0;X<w;X++){let[Z,dt,pt,Ht]=this.tp[X],_t=Ot(-5.5,s+5.5,Z)-4.5*Math.max(0,1-Z/.24),Ft=se(_t/s),Vt=h+d*(Ft*Ft*.45+Ft*.55)*.92,kt=f+_t*(1-Math.abs(d)/110),H=Ot(v,M,_e(.1,.75,Ft)),ae=Math.cos(H),jt=Math.sin(H),be=-d/s*.8,St=Z>.5&&Z<.85?R:1;for(let Ce=0;Ce<=I;Ce++){let Kt=Ce/I*6.28319,ee=Math.sin(Kt),P=-Math.cos(Kt),T=Math.pow(Math.abs(ee),.86)*Math.sign(ee)*dt,j=Math.pow(Math.abs(P),.9)*Math.sign(P)*pt*St+(Ht?Ht*1.6*Math.max(0,P):0),xt=-T*jt+j*ae,ft=T*ae+j*jt;b.set(X,Ce,Vt+xt*Math.cos(be)*1,kt+xt*Math.sin(be)-(Z>.76&&Z<.9?Math.abs(ee)**3*1.6:0),ft)}}b.done();let N=Math.cos(M),L=Math.sin(M),F=E.y-1.2,W=a*1,k=o[3].set(E.x+L*W,F,-N*W),Y=o[4].set(E.x-L*W,F,N*W),st=r/26,mt=t[1]+t[2],bt=t[0]+15,O=(X,Z)=>se(Math.hypot(X,Z)/27);for(let X=0;X<2;X++){let Z=X?Y:k,dt=t[5+X*2]-mt-(X?-6:8)*.55,pt=t[6+X*2]-bt,Ht=O(dt,pt),_t=o[5+X];_t.set(Z.x+dt*st*1.05,Z.y+pt*st*1.05+(pt<-14?3:0),Ot(Z.z*.45+(X?5:-3),X?2:-1.5,Ht)+(e.hz?e.hz[X]:0)),dt<-6&&(_t.z+=(X?1:-1)*5);let Ft=o[9].set(-.55,-1,X?.75:-.75);pt>20&&Ft.set(.6,-.3,X?1:-1);let Vt=o[7];vf(Z,_t,r*.5,r*.52,Ft,Vt),yf(this.arms[X].G,Z,Vt,_t,Ft,this.armP,X*2+.5);let kt=this.hands[X],H=o[8].subVectors(_t,Vt).normalize();kt.position.copy(_t);let ae=H,jt=va.set(0,1,0);Math.abs(ae.y)>.85&&jt.set(ae.y>0?-1:1,0,0);let be=ya.crossVectors(ae,jt).normalize();if(jt.crossVectors(be,ae).normalize(),Mf.makeBasis(ae,jt,be),kt.quaternion.setFromRotationMatrix(Mf),kt.scale.z=(X?-1:1)*kt.scale.x,!l.claw&&kt.children.length>1){let St=e.open&&e.open[X];kt.children[0].visible=!St,kt.children[1].visible=!!St}}let nt=Math.cos(v),it=Math.sin(v),gt=a*.44;for(let X=0;X<2;X++){let Z=o[3+X].set(h+(X?-it:it)*gt,f-2.6,(X?nt:-nt)*gt),dt=t[9+X*2],pt=Math.max(0,t[10+X*2]),Ht=pt>14,_t=Ht?f/t[0]:c,Ft=o[5+X].set(dt*(Ht?1.5:1.12)*(1+(n-44)*.006),pt*_t+5.6*this.fr,(X?5.5:-5.5)+(Ht?X?-3:3:0)+(e.fz?e.fz[X]:0)),Vt=o[9].set(1,.15,X?.5:-.32),kt=o[7];vf(Z,Ft,n*.5-2.4,n*.5-2.4,Vt,kt),yf(this.legs[X].G,Z,kt,Ft,Vt,this.legP,X*3+1);let H=this.feet[X];H.position.copy(Ft);let ae=Ht?Math.atan2(Ft.y-kt.y,Math.max(.01,Math.abs(Ft.x-kt.x)))*.9+.45:se(-pt*.045,-.9,0),jt=X?-.55:-.12;H.rotation.set(0,jt,ae,"YZX"),Yi.set(0,-5.4*this.fr,0).applyQuaternion(H.quaternion),H.position.add(Yi)}let rt=o[8].set(x.x+(t[3]-1)*.5+d*.12,x.y+t[4]*1.2+this.hs*8.6+(l.nk||0)*.3,0),At=this.neck;for(let X=0;X<6;X++){let Z=X/5,dt=(3.5+se((l.ar-2)/3)*1.1)*(l.fem?.85:1)*(1+Math.abs(Z-.5)*.25),pt=Ot(x.x-d*.1-1,rt.x-1,Z),Ht=Ot(x.y-5,rt.y-5*this.hs,Z);for(let _t=0;_t<=14;_t++){let Ft=_t/14*6.28319;At.set(X,_t,pt+Math.cos(Ft)*dt,Ht,Math.sin(Ft)*dt)}}At.done();let Qt=this.head.g;Qt.position.copy(rt);let ot=(e.hyaw??42)*y+(e.spin||0)*.9;Qt.rotation.set(0,0,0),Qt.rotation.order="ZYX",Qt.rotation.y=Math.PI/2-ot,Qt.rotation.z=(e.nod||0)-d*.006+u*.05,this.head.mood(e.mood||"n",e.blink,e.look||0),this.chest.position.set(E.x-d*.1,E.y-4,0),this.chest.rotation.set(0,Math.PI/2-M,-d*.02,"ZYX");let $=this.v,lt=se((e.vx||0)*.09,-.6,.6)+(e.up||0)*.02;if($.sv+=(lt-$.sway)*.12-$.sv*.22,$.sway+=$.sv,this.back){let X=this.tp[13][2]+2.4,Z=Math.sin((e.time||0)*.07);this.back.position.set(E.x-d*.12-N*X,E.y-6,-L*X),this.back.rotation.set(0,Math.PI/2-M,-d*.02,"ZYX"),this.backM.rotation.x=l.cape?.1+$.sway*.9+Z*.03:0,l.wing&&(this.backM.scale.x=1-.12*(1+Math.sin((e.time||0)*.16)))}if(this.skirt){let X=this.skirt,{n:Z,u:dt,len:pt,open:Ht}=this.sk,_t=o[3],Ft=o[4],Vt=t[9]*1.12,kt=t[11]*1.12;for(let H=0;H<Z;H++){let ae=H/(Z-1),jt=this.tp[6][1]*1.05,be=this.tp[6][2]*1.1+this.fat*2,St=l.kind==="dr"?1:.62,Ce=ae*pt*St*.62,Kt=h+(Vt+kt)*.25*ae*(pt/this.L)+$.sway*-ae*pt*.35,ee=f+5.5-ae*pt*(1-Math.min(.35,u*.5)),P=Math.abs(Vt-kt)*.28*ae*(pt/this.L);for(let T=0;T<=dt;T++){let j=T/dt*6.28319,xt=Math.cos(j),ft=Math.sin(j),wt=jt+Ce*.8,Rt=be+Ce,ht=1+.075*ae*Math.sin(j*11+Math.sin((e.time||0)*.06+T)*.3)+.03*ae*Math.sin(j*5+(e.time||0)*.05),ut=Ht&&xt>.8?1-(xt-.8)*3.2*ae:1,Tt=xt*Rt*ht*ut,Gt=ft*wt*ht,B=Tt*Math.cos(v)-Gt*Math.sin(v),ct=Tt*Math.sin(v)+Gt*Math.cos(v);X.set(H,T,Kt+B+Math.sign(B)*Math.min(Math.abs(B)*.25,P),ee-(Ht&&ae===1?Math.abs(ft)*1.5:0),ct)}}X.done()}this.g.children.forEach(X=>{});let J=e.rot||0;if(this.g.position.set(0,0,0),this.g.rotation.set(0,0,0),J){let X=o[0];this.g.rotation.z=-J;let Z=Math.cos(-J),dt=Math.sin(-J);this.g.position.set(h-(h*Z-f*dt),f-(h*dt+f*Z),0)}return this.headY=rt.y+12*this.hs,this}height(){return this.L+this.S+24*this.hs}dispose(){this.g.traverse(t=>{t.geometry&&t.geometry.dispose()})}},Mf=new Se;var Q_=["e","b","t","l","p"],gs=()=>{let i=[],t=0,e={L:i};for(let n of Q_)e[n]=(...s)=>(i.push([n,s,t]),e);return e.on=n=>(t++,n(e),t--,e),e.X=n=>n,e.Y=n=>n,e},Jl=([i,t])=>i==="e"?[t[0]-t[2],t[1]-t[3],t[0]+t[2],t[1]+t[3]]:i==="b"||i==="p"?[t[0],t[1],t[0]+(t[2]>0?t[2]:1),t[1]+(t[3]>0?t[3]:1)]:i==="l"?[Math.min(t[0],t[2])-t[4],Math.min(t[1],t[3])-t[4],Math.max(t[0],t[2])+t[4],Math.max(t[1],t[3])+t[4]]:[Math.min(...t[0].filter((e,n)=>!(n%2))),Math.min(...t[0].filter((e,n)=>n%2)),Math.max(...t[0].filter((e,n)=>!(n%2))),Math.max(...t[0].filter((e,n)=>n%2))],Sf=i=>{let t=[],e=[];for(let n of i){let s=Jl(n),r=(s[0]+s[2])/2,a=s[2]-s[0];(!n[2]&&(r<9.5||r>30.5||s[3]>25&&a>18)?e:t).push(n)}return[t,e]},bf=i=>t=>xs(t,i.map(([e,n])=>[e,n,0])),t1=[44,49,77,79],e1={cat:"#4fae2f",y:"#c9781a",yy:"#d99a10",red:"#c8283c",led:"#1fa8d8",glow:"#4a7aff",pu:"#8a4cf0",al:"#1a1e2c"};var n1={ribbon:["#2c2833",2,"n","dr","#3d8fe0","#9fe3ff",1],hattu:["#2c2833",3,"n","fat","#ffd23f","#ff6b7a",1],boran:["#2c2833",2,"n","dr","#b47cff","#ffd9ff",1],melon:["#3f8a2a",11,"n","fat","#5fae3a","#2f6b1f",0,"#a8e07a"],kkotbi:["#2c2833",2,"gl","dr","#ff8fc0","#e0609c",1],samkom:["#fff3dc",0,"n","fat","#ff9a1a","#ffb52e",0],chaedady:["#2f63c9",0,"n","big","#3fb8ff","#ffe14d",0],chaemami:["#2f63c9",3,"n","dr","#3fb8ff","#ffffff",1],cheolgol:["#6b4426",3,"n","arm","#c9ccd1","#a9adb4",0],pagoeng:["#24222c",3,"n","big","#8d8d94","#4f4f57",0],seongmami:["#2c2833",2,"n","dr","#ffffff","#2c2833",1],seola:["#ffffff",11,"n","fat","#ffffff","#e5483b",0],donggeul:["#2c2833",7,"n","fat","#5fae3a","#28304a",0],kkobul:["#6b4426",3,"n","tee","#ffd23f","#ffffff",0]};function i1(i){let t={seed:(i.sh??-1)+20};if(i.sh!=null){let S=GOLEM.HM[i.sh],[E,x,b,R,w,I,[D,U,z],N]=S,L={T:3,ar:2.4,lr:3,sx:8,...E},F=gs(),W=gs(),k=gs();N(F,W,k);let Y=!!i.cr.cute,st=i.sh,[mt,bt]=Sf(W.L),O=F.L.some(([it,gt,rt])=>!rt&&Jl([it,gt])[2]-Jl([it,gt])[0]>17&&Jl([it,gt])[1]<9),nt=[2,4,5,9,12].includes(R)&&!["big","fat","arm"].includes(D)||D==="dr";return Object.assign(t,{T:Y?L.T*.6-3:L.T,ar:Math.min(L.ar,5.4),lr:L.lr,hr:L.hr,sx:L.sx,nk:L.nk,kind:D,col:U,trim:z,skin:x,arm:L.ac,glove:L.hc&&L.hc!==x?L.hc:(L.ac!==x&&!L.hc&&L.ac!==x,null),leg:L.lc,leg2:L.l2,shoe:L.fc||"#3a3f55",claw:L.hand==="claw",cute:Y,fem:nt,armor:st===60||st===65,armArmor:st===60,legArmor:st===60,robot:st===60,shiny:[16,28,76].includes(st),deco:mt.length?bf(mt):null,extra:bt.map(([it,gt])=>[it,gt]),wing:t1.includes(st),cape:[8,88,89,74].includes(st),glowBack:[84,20].includes(st),head:{skin:x,hair:b,st:R,eye:w,mouth:I,cute:Y,fem:nt,seed:st+3,hat:O,iris:E.ir||e1[w]||["#5a3420","#3a5a8a","#4a6a2a","#6a4a2a","#7a3a5a"][st%5],steel:i.th===6||st===65,fn:st===62?it=>{let gt=Ma("#8a5a3a"),rt=Ma("#8f97a3");it.solid(30,26,24.5,21,13,gt),it.l(16,8,9,-6,.8,rt).l(24,8,31,-6,.8,rt).e(9,-7,2.2,2.2,Ma("#e5483b")).e(31,-7,2.2,2.2,Ma("#e5483b"))}:F.L.length?it=>xs(it,Ef(F.L)):null,shine:[16,18,61,67,81,90,91,76,30].includes(st),boxy:[60,59,68,91,95].includes(st),tv:st===62,hood:b,glowEye:["led","glow","yy"].includes(w)}}),(L.fl||k.L.length)&&(t.back=k.L.length?it=>xs(it,k.L):null),t}let e=n1[i.id],n=i.cr,s=gs(),r=gs(),a=gs(),o=gs();i.og(s,r,a,o);let[l,c,u,f,h,d,p,_]=e,g=_||"#ffd9b8",m=GOLEM.PAL,[y,M]=Sf(a.L),v=[...r.L];return Object.assign(t,{T:n.T,ar:n.ar,lr:n.lr,hr:n.hr,sx:n.sx,nk:n.nk,kind:f,col:h,trim:d,skin:g,arm:n.ac==="#ffd9b8"||n.ac===g?g:n.ac,glove:n.hc&&n.hc!=="#ffd9b8"?n.hc:null,leg:n.lc==="#ffd9b8"?g:n.lc,shoe:n.fc||"#3a3f55",fem:p,cute:0,seed:i.id.length*7+i.id.charCodeAt(0),armor:i.id==="cheolgol",armArmor:i.id==="cheolgol",legArmor:i.id==="cheolgol",wing:i.id==="boran",cape:0,deco:y.length?bf(y.filter(S=>!(S[0]==="e"&&S[1][2]>13)&&!(S[0]==="b"&&S[1][2]>40))):null,extra:M.filter(S=>!(S[0]==="e"&&Math.abs(S[1][0]-20)<2)),back:o.L.length?S=>xs(S,o.L):null,head:{skin:g,hair:l,st:c,eye:u,mouth:"n",fem:p,seed:i.id.charCodeAt(1),hat:["chaedady","pagoeng","seongmami"].includes(i.id),iris:"#4a2e1c",hood:l,rim:"#3d8fe0",steel:i.id==="pagoeng",fn:S=>{xs(S,Ef(v)),s.L.length&&xs(S,s.L,i.id==="kkobul"||i.id==="kkotbi"?-3.5:0),i.id==="melon"&&S.on(E=>{for(let x of[10,15,25,30])E.l(x,8,20+(x-20)*1.18,24,1,"#1f5a18")}),i.id==="seola"&&S.b(16.5,9,7,3,"#ff9a1a",1).e(13,9,1.4,1.4,"#20242e").e(27,9,1.4,1.4,"#20242e")}}})}var Zl=i=>i<14?i+2.2*se((14-i)/5):i,Ef=i=>i.map(([t,e,n])=>[t,t==="t"?[e[0].map((s,r)=>r%2?Zl(s):s),e[1]]:t==="l"?[e[0],Zl(e[1]),e[2],Zl(e[3]),e[4],e[5]]:[e[0],Zl(e[1]),...e.slice(2)],n]),Zi=null,Ma=i=>Zi&&i&&i[0]==="#"?Zi(i):i;function xs(i,t,e){let n=0;for(t=t.map(([s,r,a])=>[s,r.map(o=>typeof o=="string"?Ma(o):o),a]);n<t.length;){let[s,r,a]=t[n];if(!a)i[s](...r),n++;else{let o=n;for(;o<t.length&&t[o][2];)o++;let l=t.slice(n,o);i.on(c=>{for(let[u,f]of l)c[u](...f)}),n=o}}}var s1=i=>{let[t,e,n]=Nt(i),r=Math.max(t,e,n)-Math.min(t,e,n)<.09?[t*.7+.1,e*.55,n*.85+.09]:[n,t,e];return"#"+new zt(...r).getHexString()};function r1(i,t,e){let n=i1(i);n.play=(a,o)=>xs(a,o);let s=GOLEM.SET.hor,r=n.skin;if(Zi=null,s||t||e){let a=u=>(e&&(u=s1(u)),s?(0,GOLEM.hz)(u):u),o=u=>t?(0,GOLEM.redHex)(a(u)):a(u),l=s?(0,GOLEM.hskin)(i):n.skin;Zi=u=>u===r?l:o(u);for(let u of["col","trim","arm","glove","leg","leg2","shoe","skin"])n[u]&&(n[u]=n[u]===r?l:Zi(n[u]));let c=n.head;if(c.hair=Zi(c.hair),c.hood=Zi(c.hood),c.skin=l,s){let u=(0,GOLEM.hseed)(i);n.blood=c.blood=1+u%7,c.hor=1+u%4,c.iris=["#ff2a12","#ffc21a","#ff2a12","#9fe8ff"][u%4],c.glowEye=1,c.mouth=["a","fg","th","tk"][(u>>2)%4],c.cute=0,c.eye=["gl","sun","vis"].includes(c.eye)?c.eye:"n",n.nails=!n.claw}}return n}var wf=(i,t,e,n)=>{let s=new hr(r1(i,e,n),t);return Zi=null,s};var Tf=(i,t)=>{let e=new fe;return t&&e.position.set(...t),i&&e.add(i),e},$l="#c20d1c",Sa=(i,t,e,n,s,r,a="gloss",o=0)=>{i.add(Jt([C(t,e,n),C(t+o*.5,e-s*.5,n+r*.6),C(t+o,e-s,n)],l=>[r*.55,r],8,C(1,0,0),12),$l,a),i.add($t(r*.9,r*1.8,r*1.5,12,10),$l,a,Q(t+o,e-s,n))},ur=class{constructor(t,e){let n=GOLEM.SET.hor,s=_=>e?(0,GOLEM.redHex)(n?(0,GOLEM.hz)(_):_):n?(0,GOLEM.hz)(_):_,r=s("#d4d7dc"),a=s("#9ba1a9"),o=s("#5d6470"),l=this.g=new fe,c=this.t=Tf();l.add(c),Ye(5);let u=(_,g)=>{let m=new re;_(m);let y=Tf(null,g);return m.meshes(t,y),y},f=(_,g,m,y,M,v,S,E=r)=>_.add(Zt(S,v,M,1.8,3),E,"metal",Q(g,m,y)),h=(_,g,m,y)=>_.add($t(1.3,1.3,1.3,10,8),o,"metal",Q(g,m,y));this.body=u(_=>{f(_,0,20,0,62,42,36),f(_,0,-10,0,40,20,28,a),f(_,3,22,0,46,28,34,a);for(let m of[-1,1]){f(_,2,30,m*26,14,20,40,r);for(let y of[4,14,24,34])h(_,18.5,y,m*28);h(_,14.5,-14,m*16),h(_,14.5,-6,m*16)}for(let m=0;m<4;m++)f(_,19,10+m*7.5,0,34,2.2,2.6,o);let g=m=>{_.add(Jt(m,()=>[1.1,1.1],8,C(0,1,0),24),s("#3f7a2a"),"soft");for(let y=1;y<9;y++){let M=new bi(m).getPoint(y/9);_.add($t(3.6,.7,2.2,10,6),s(y%2?"#5fae3a":"#7ed957"),"soft",Q(M.x+1.4,M.y,M.z,K()*2,K()*3,.6+K()))}};if(g([C(19,41,-24),C(21.5,30,-16),C(22,20,-18),C(22,10,-6),C(21,0,-10)]),g([C(-10,42,20),C(8,42.5,24),C(20,37,20),C(22,26,24)]),n){for(let[m,y,M]of[[39,-20,22],[39,-15,12],[38,3,26],[38,7,15],[37,11,31],[34,22,18],[39,-3,9]])Sa(_,20.6,m,y,M,.9);_.add($t(.9,5,9,18,12),$l,"gloss",Q(20.3,38,6)),_.add($t(.9,3.6,6,18,12),$l,"gloss",Q(20.3,39,-17))}_.add($t(2.2,2.6,2.6),s("#e5483b"),"soft",Q(22.5,21,-15));for(let m=0;m<6;m++){let y=m*1.047;_.add($t(.8,1.8,1.8,8,6),"#ffffff","soft",Q(22,21+Math.cos(y)*3,-15+Math.sin(y)*3))}},[0,46,0]),this.head=u(_=>{f(_,0,17,0,30,34,30),f(_,1,31,0,31,8,30,a),f(_,14.6,25,0,27,3.4,3.4,o),_.add(Zt(8,17,7,1.6),a,"metal",Q(17,13,0));for(let g of[-1,1])_.add(Zt(3,5.4,6.4,1),o,"metal",Q(14.7,19.5,g*8)),_.add($t(1.8,2.1,2.7),"#ff3a1c","glow",Q(15.6,19.5,g*8)),h(_,15.2,31,g*12);for(let g=0;g<4;g++)_.add(Zt(1.6,4,1,.3),o,"metal",Q(15.2,3.4,-6+g*4));if(n)for(let[g,m,y]of[[17,-8.5,9],[17,-6.6,5],[17,8,12],[34,3,8],[34,6,13],[5,-3,6],[5,4,8]])Sa(_,15.7,g,m,y,.7)},[4,42,0]),this.jaw=u(_=>{_.add(Zt(20,5,22,1.6),a,"metal",Q(5,-1,0));for(let g=0;g<5;g++)_.add(new Ne(1.3,3.4,4),"#ffffff","metal",Q(14,2.5,-8+g*4))},[4,43,0]),this.body.add(this.head,this.jaw);let d=_=>u(g=>{g.add(Zt(20,19,19,5),a,"metal",Q(0,0,0)),f(g,0,-18,0,13,26,15,r),g.add($t(8,7,8),o,"metal",Q(0,-32,0)),f(g,1,-44,0,17,24,19,r),f(g,1.5,-37,0,19,3,21,a),g.add(Zt(20,17,20,4.5),a,"metal",Q(2,-61,0));for(let m=0;m<4;m++)g.add(Zt(9,6.5,4.4,1.8),o,"metal",Q(9,-64,-7+m*4.7));for(let m of[-40,-50])h(g,10.5,m,_*4)},[0,34,_*40]);this.arms=[d(-1),d(1)],this.body.add(...this.arms),c.add(this.body);let p=_=>u(g=>{f(g,0,-6,0,18,18,20,a),g.add($t(8.5,6,8.5),o,"metal",Q(1,-15,0)),f(g,0,-24,0,20,16,22,r),g.add(Zt(33,7.5,24,2.4),o,"metal",Q(5,-32.5,0)),g.add(Zt(13,5,20,2),a,"metal",Q(10,-28,0))},[0,36,_*14]);this.legs=[p(-1),p(1)],c.add(...this.legs)}pose(t,e={}){let n=(e.yaw??32)*Math.PI/180;this.t.rotation.y=-n,this.t.rotation.z=-(t.rot||0),this.t.position.set(t.rot?-(t.rot||0)*-14:0,t.rot?Math.abs(t.rot)*12:0,0),this.body.position.set((t.lean||0)*3,46+(t.bob||0)*3,0),this.body.rotation.z=-(t.lean||0)*.035,this.arms[0].rotation.z=-(t.fa||0),this.arms[1].rotation.z=-(t.na||0),this.arms[0].rotation.x=-.06,this.arms[1].rotation.x=.06,this.body.rotation.y=se(((t.fa||0)-(t.na||0))*.16,-.4,.4),this.head.position.x=4+(t.hx||0)*3,this.head.rotation.y=-this.body.rotation.y,this.jaw.position.y=43-(t.mad?4.5:0);for(let s=0;s<2;s++){let r=(s?t.lb:t.lf)||0;this.legs[s].position.set(r*3,36+r*3,this.legs[s].position.z),this.legs[s].rotation.z=r*.09}return this.headY=132,this}height(){return 132}},Kl=class{constructor(t,e,n){this.c=t;let s=GOLEM.SET.hor,r={...t.z},a=M=>n?(0,GOLEM.redHex)(s?(0,GOLEM.hz)(M):M):s?(0,GOLEM.hz)(M):M;for(let M of["c","d","l","h"])r[M]=a(r[M]);this.z=r;let o=this.g=new fe;Ye(t.id.charCodeAt(2));let l=this.mat=e.skin.clone();l.roughness=.3,l.color.set("#ffffff"),l.clearcoat!=null&&(l.clearcoat=.7,l.clearcoatRoughness=.25),l.normalScale.set(.9,.9),this.T=[];let c=(M,v,S,E=l)=>{let x=new Be(M,v),b=new de(x.g,E);b.frustumCulled=!1,b.castShadow=b.receiveShadow=!0,o.add(b);for(let R=0;R<M;R++)for(let w=0;w<=v;w++)x.col(R,w,S(R/(M-1),w/v));return x},u=Nt(r.c),f=Nt(r.d),h=Nt(r.l),d=(M,v)=>{let S=Math.sin(M*31+v*17)*Math.sin(M*13-v*29);return we(we(u,f,se(.35+S*.7)),h,se(-S*.5))};this.legs=[0,1].map(()=>c(24,12,d)),this.arms=[0,1].map(()=>c(22,12,d)),this.tr=c(26,22,(M,v)=>we(d(M,v),h,se(Math.cos((v-.5)*6.283)*.8-.1))),this.feet=[0,1].map(()=>{let M=new re;for(let S=-1;S<2;S++)M.add(Jt([C(-3,1,0),C(4,2.6,S*2.2),C(11,.4,S*5)],E=>[2-E*1.3,1.8-E*1.2],8,C(0,1,0),8),r.d,"s"),M.add(new Ne(.9,4,6),r.h,"g",Q(12.5,.5,S*5.4,0,0,-1.7));M.add(Jt([C(-2,1,0),C(-7,.6,0)],S=>[1.6-S,1.6-S],8,C(0,1,0),6),r.d,"s");let v=new fe;return M.meshes({s:l,g:e.gloss},v),o.add(v),v}),this.hands=[0,1].map(()=>{let M=new re;M.add($t(4,2.6,3.4),r.c,"s",Q(2,0,0));for(let S=0;S<5;S++){let E=(S-2)*.36;M.add(Jt([C(3,0,Math.sin(E)*3),C(9,1.6,Math.sin(E)*7),C(14,-1.5,Math.sin(E)*10)],x=>[1.15-x*.65,1.1-x*.6],7,C(0,1,0),8),r.d,"s"),M.add(new Ne(.6,3.4,6),r.h,"g",Q(15,-2.6,Math.sin(E)*10.4,0,0,-2.2))}let v=new fe;return M.meshes({s:l,g:e.gloss},v),o.add(v),v});let p=new re;{let M=new Be(18,24);for(let v=0;v<18;v++){let S=v/17,E=Ot(-17,13,S),x=Math.sin(Math.min(1,S*1.04)*3+.09)**.6;for(let b=0;b<=24;b++){let R=b/24*6.28319,w=6.2*x*(1-.25*_e(.55,1,S)),I=(Math.cos(R)>0?7.4-4*_e(.4,1,S):4.6)*x;M.set(v,b,E,Math.cos(R)*I+2-_e(.5,1,S)*1.5+(1-S)*3,-Math.sin(R)*w)}}p.add(M.done().g,{fn:v=>we(we(u,f,se(.3+Math.sin(v.x*.9)*Math.sin(v.z*1.3+v.y)*.6)),h,se(-v.y*.12))},"s")}for(let M of[-1,1]){p.add($t(3.3,2.7,1.7),"#07060a","g",Q(5.4,3.2,M*4.7,0,M*-.45,-.25)),p.add($t(1.5,1.7,.8),r.g,"glow",Q(6.4,3.3,M*5.7,0,M*-.45,-.25));for(let v=0;v<4;v++)p.add(Jt([C(-2-v*2.6,3,M*5.4),C(-3.4-v*2.6,0,M*7.2),C(-2.6-v*2.6,-3.4,M*5)],S=>[1.2*Math.sin(S*3)+.1,.5],7,C(1,0,0),10),v%2?"#d8566a":"#8a2a3c","s")}if(r.x==="staff")for(let M of[-1,1])p.add(Jt([C(-3,6,M*3),C(-8,15,M*6),C(-5,24,M*9)],v=>[1-v*.5,1-v*.5],7,C(1,0,0),10),r.h,"s").add($t(2.2,2.2,2.2),r.g,"glow",Q(-5,25.5,M*9));if(r.x==="morph"||r.x==="spike")for(let M of[-1,1])p.add(Jt([C(-7,7,M*3),C(-17,13,M*5),C(-25,10,M*6)],v=>[2.4*(1-v)+.1,2.2*(1-v)+.1],8,C(0,1,0),10),r.h,"g");if(r.x==="mane")for(let M=0;M<46;M++){let v=K()*3.14-1.57,S=-4-K()*12;p.add(Jt([C(S,5+K()*3,Math.sin(v)*5),C(S-9,7+K()*4,Math.sin(v)*10),C(S-16-K()*8,-6-K()*12,Math.sin(v)*11)],E=>[1.5*(1-E)+.05,.8*(1-E)+.05],6,C(0,0,1),9),ne(Nt(r.h),.6+K()*.9),"h")}let _=this.head=new fe;p.meshes({s:l,g:e.gloss,glow:e.glow,h:e.hair},_),o.add(_);let g=new re;g.add($t(8,2.3,4.4),r.d,"s",Q(6,-1,0));for(let M=0;M<7;M++)for(let v of[-1,1])g.add(new Ne(.5,2.6,5),"#efe8d0","g",Q(5+M*1.4,1,v*(3.6-M*.38)));this.jaw=new fe,g.meshes({s:l,g:e.gloss},this.jaw),this.jaw.position.set(0,-2.6,0),_.add(this.jaw);let m=new re;for(let M=0;M<7;M++)for(let v of[-1,1])m.add(new Ne(.5,2.4,5),"#efe8d0","g",Q(6+M*1.2,-3,v*(3.5-M*.36),3.14));if(s)for(let[M,v,S]of[[6,3.6,7],[9,3,4],[11,2.2,8],[7.5,-3.4,6],[10.5,-2.4,9],[13,.4,6]])Sa(m,M,-2.6,v,S,.42,"g");if(s)for(let M of[-1,1])Sa(m,-3,-2,M*5.6,9,.45,"g");m.add($t(5,1.6,3),"#5a1020","g",Q(6,-3,0)),m.meshes({g:e.gloss},_);let y=new re;if(r.x==="shell")for(let M=0;M<6;M++)y.add($t(8-M*.5,5.5,13-M*1.3,18,12),M%2?r.h:"#b8a880","g",Q(-7+M*.2,9-M*7.4,0,0,0,.35));else if(r.x==="spike"||r.x==="morph")for(let M=0;M<9;M++)for(let v of M%2?[-1,1]:[0])y.add(Jt([C(-5,12-M*4.4,v*4),C(-15,14-M*4,v*8),C(-24+M,20-M*4,v*11)],S=>[2.3*(1-S)+.06,2.3*(1-S)+.06],8,C(0,1,0),10),r.h,"g");else for(let M=0;M<10;M++)y.add($t(1.4,1.4,1.4,10,8),M%2?r.g:r.l,M%2?"glow":"s",Q(-6.6,12-M*4.4,0));if(y.add($t(3.2,3.2,2.6),r.g,"glow",Q(8.4,-2,0)),s)for(let[M,v,S,E]of[[6,-5,20,6.6],[7,-2.5,11,7.8],[5,3,24,7.6],[6,5.5,13,6.2],[-4,1,16,8.4]])Sa(y,E,M,v,S,.55,"g",-3);this.bk=new fe,y.meshes({s:l,g:e.gloss,glow:e.glow},this.bk),o.add(this.bk),this.g.scale.setScalar(1),this.s={arm:0,q:0,roar:0}}pose(t){let e=this.s,n=this.z,s=t.a||0;e.arm+=((t.arm||0)-e.arm)*.22,e.q+=((t.quad?1:0)-e.q)*.12,e.roar+=((t.roar?1:0)-e.roar)*.3;let r=e.q,a=Math.max(0,-e.arm)*(1-r),o=Math.max(0,e.arm)*(1-r),l=s*.16,c=t.walk?Math.sin(l)*15:Math.sin(s*.05)*1.5,u=t.walk?Math.cos(l)*8:0,f=Math.sin(s*.07)*1.2,h=C(Ot(-3,-24,r),Ot(53,41,r)+f*.5,0),d=C(Ot(5-a*5+o*8,13,r),Ot(83,47,r)+f,0),p=C(Ot(17-a*7+o*12,32,r),Ot(102-o*5,57,r)+f,0),_=(m,y,M,v)=>{let S=m.nv,E=new bi(y,!1,"centripetal"),x=C(),b=C(),R=C(),w=C();for(let I=0;I<S;I++){let D=I/(S-1);E.getPoint(D,w),E.getTangent(D,x),xa(x,v,b,R);let[U,z]=M(D),N=I===0||I===S-1?.05:1;for(let L=0;L<=m.nu;L++){let F=L/m.nu*6.28319,W=Math.cos(F)*U*N,k=Math.sin(F)*z*N;m.set(I,L,w.x+b.x*W+R.x*k,w.y+b.y*W+R.y*k,w.z+b.z*W+R.z*k)}}m.done()},g=(m,y,M)=>Math.exp(-(((m-y)/M)**2));for(let m=0;m<2;m++){let y=m?1:-1,M=m?c:-c,v=Math.max(0,m?u:-u),S=h.x+M+3,E=h.clone().add(C(0,0,y*7));_(this.legs[m],[E,C(h.x+13+M*.4,h.y*.66+v,y*11),C(S-9,h.y*.3+v,y*10),C(S-2,4+v*.6,y*11)],x=>[6.8-x*4.6+g(x,.22,.16)*2.6+g(x,.55,.1)*1.2,6.4-x*4.2+g(x,.22,.16)*2.2],C(0,0,1)),this.feet[m].position.set(S,1.6+v*.6,y*11),this.feet[m].rotation.set(0,-y*.12,-v*.05)}_(this.tr,[h.clone().add(C(-4,-6,0)),h,C(Ot((h.x+d.x)/2-3,(h.x+d.x)/2,r),Ot((h.y+d.y)/2,(h.y+d.y)/2+4,r),0),d,C(Ot(d.x,p.x,.45),Ot(d.y,p.y,.45),0),p.clone().add(C(-4,-1,0))],m=>{let y=m>.4&&m<.68?Math.sin(m*95)*.5:0,M=4.2+g(m,.16,.1)*4.6+g(m,.58,.13)*7.4-g(m,.36,.07)*.6+y;return[M*1.16,M*.96]},C(0,0,1));for(let m=0;m<2;m++){let y=m?1:-1,M=d.clone().add(C(1,3,y*10)),v;r>.5?v=C(d.x+9-(m?c:-c),4,y*12):v=C(d.x+Ot(Ot(13+(m?-c:c)*.5,-6,a),42,o),Ot(Ot(46,d.y+36,a),d.y+(m?4:-6),o),y*Ot(14,10,o)),this.h||(this.h=[v.clone(),v.clone()]),this.h[m].lerp(v,.35),v=this.h[m];let S=M.clone().add(v).multiplyScalar(.5).add(C(-9,a>.5?2:-6,y*7));_(this.arms[m],[M,S,v],x=>[4.6-x*2.4+g(x,.16,.14)*2+g(x,.66,.14)*1.3,4.4-x*2.2+g(x,.16,.14)*1.8],C(0,0,1));let E=this.hands[m];E.position.copy(v),E.rotation.set(0,0,Math.atan2(v.y-S.y,v.x-S.x)*(r>.5?0:1)+(r>.5?-.2:0))}return this.head.position.copy(p),this.head.rotation.z=.12*e.roar-.1*r+Math.sin(s*.05)*.03,this.head.rotation.y=-.35,this.jaw.rotation.z=-e.roar*.62-.04,this.bk.position.copy(d),this.bk.rotation.z=-r*1.15+(-a*.1+o*.12),this.headY=p.y+14,this}height(){return 112}};function Af(i,t,e){let n=GOLEM.SET.hor,s=l=>e?(0,GOLEM.redHex)(n?(0,GOLEM.hz)(l):l):n?(0,GOLEM.hz)(l):l,r=i.id==="monster",a=r?{T:13,ar:4.4,lr:3.6,hr:6.4,sx:11,nk:2,kind:"big",col:"#5a2a1c",trim:"#2e1712",skin:"#a87848",arm:"#a87848",leg:"#33201a",leg2:"#a87848",shoe:"#4a3020",nails:1,seed:9,deco:l=>{for(let c=0;c<5;c++)l.b(12,6+c*2.6,16,1,"#c89a62");for(let[c,u,f]of[[9,6,3],[30,9,3.4],[14,16,2.6],[27,17,2.2]])l.e(c,u,f,f*.8,"#7a1e16")},hs:1.02,head:{skin:"#a87848",hair:"#120d0d",st:2,eye:"t",mouth:"a",seed:13,iris:"#ffd23f",hor:1,wild:1}}:{T:3,ar:4,lr:3.8,hr:5,sx:11,nk:1,kind:"big",col:"#3a3436",trim:"#7a5230",skin:"#9ea4ab",arm:"#9ea4ab",leg:"#1f5560",shoe:"#2a2426",seed:4,deco:l=>{l.b(18.6,0,2.8,20,"#241f21");for(let c=0;c<3;c++)l.e(14,6+c*4,.9,.9,"#b9bec4"),l.e(26,6+c*4,.9,.9,"#b9bec4")},hs:1,head:{skin:"#9ea4ab",hair:"#222222",st:0,eye:"n",mouth:"n",seed:3,iris:"#2a6a7a",brow:"#15131a",nofang:1}};for(let l of["col","trim","skin","arm","leg","leg2","shoe"])a[l]&&(a[l]=s(a[l]));n&&(a.blood=a.head.blood=r?6:3),a.head.skin=a.skin,a.play=()=>{};let o=new hr(a,t);if(r){let l=new re;Ye(3);for(let c=0;c<150;c++){let u=c*2.39996%6.28319,f=K()*1.7-.35;if(Math.cos(u)*Math.cos(f)>.45&&f<.75)continue;let h=C(Math.sin(u)*Math.cos(f),Math.sin(f),Math.cos(u)*Math.cos(f)),d=13+K()*17;l.add(Jt([h.clone().multiplyScalar(9.5),h.clone().multiplyScalar(10+d*.55).add(C((K()-.5)*9,(K()-.3)*8,(K()-.5)*8)),h.clone().multiplyScalar(10+d).add(C((K()-.5)*16,-6+K()*12,(K()-.5)*12))],p=>[1.9*Math.pow(Math.max(0,1-p),.6)+.05,.9*Math.pow(Math.max(0,1-p),.6)+.05],6,C(0,1,0),10),ne(Nt("#1a1312"),.6+K()*1.4),"hair")}l.meshes(t,o.head.g),o.g.userData.k=1}else{let l=new re;l.add(Jt([C(0,-12,0),C(0,34,0)],()=>[1.3,1.3],10,C(1,0,0),6),s("#6b4a26"),"soft");let c=new Oi([[0,0],[4,5],[15,10],[17,-1],[15,-13],[4,-6]].map(f=>new vt(...f)));l.add(new cs(c,{depth:1.6,bevelEnabled:!0,bevelThickness:1,bevelSize:.8,bevelSegments:3}),"#d8dce2","metal",Q(.5,27,-.8)),l.add($t(2.4,2.4,2.4),"#8f949c","metal",Q(0,34,0));let u=new fe;l.meshes(t,u),u.position.set(4,0,0),u.rotation.set(1.57,0,.15),o.hands[1].add(u),u.scale.setScalar(1/o.hr)}return o}var Qe=i=>new zt(i);var dr={},Ue=512;function a1(i,t){let e=i+t.n+GOLEM.SET.hor;if(dr[e])return dr[e];for(let M in dr){for(let v of dr[M])v&&v.dispose&&v.dispose();delete dr[M]}let n=jn(Ue,6,7,4,4),s=jn(Ue,3,11,32,32),r=new Float32Array(Ue*Ue),[a,o]=Qn(Ue),l=o.createImageData(Ue,Ue),c=Nt(t.top),u=Nt(t.d1),f=Nt(t.d2),h=new Float32Array(Ue*Ue),d=i==="lava"||i==="tech"?o.createImageData(Ue,Ue):null,p=M=>Math.pow(se(M),1/2.2)*255;for(let M=0;M<Ue;M++)for(let v=0;v<Ue;v++){let S=M*Ue+v,E=v/Ue,x=M/Ue,b=n[S],R=s[S],w=b*.6+R*.25,I=se((b-.32)*2.2),D=we(u,c,I),U=.85,z=0;if(["tile","wet","ice","marble","brick","metal","tech"].includes(i)){let L=i==="brick"?8:4,F=i==="brick"?Math.floor(x*L*2):0,W=(E*L+F%2*.5)%1,k=(i==="brick"?x*L*2:x*L)%1,Y=i==="metal"||i==="tech"?.018:.028,st=Math.min(W,1-W,(i==="brick"?.5:1)*Math.min(k,1-k)),mt=_e(0,Y,st),bt=Math.floor(E*L+F%2*.5)%L*7+Math.floor(x*(i==="brick"?L*2:L))*13,O=.82+bt*37%17/17*.3;if(D=we(ne(f,.45),ne(we(u,c,.5+I*.5),O),mt),w=w*.35+mt*.5+(i==="metal"?.04*((Math.floor(E*64)+Math.floor(x*64))%2):0),U=i==="metal"?.5+R*.3:i==="ice"?.08+b*.25:i==="wet"?Ot(.06,.6,_e(.42,.6,b)):i==="marble"?.14+R*.1:i==="metal"||i==="tech"?.3+R*.35:.55+R*.3,mt<.9&&(U=.9),i==="wet"&&(D=ne(D,Ot(.5,1,_e(.42,.6,b)))),i==="marble"||i==="ice"){let nt=Math.abs(Math.sin((E+x)*9+b*14));D=we(D,"#ffffff",Math.pow(1-nt,8)*.5)}i==="tech"&&st<Y*1.4&&bt%3===0&&(z=1)}else if(i==="grass")D=ne(we(we(f,u,.5),c,se(I*1.1)),.55+R*.65),w=R*.8+b*.4,U=.95;else if(i==="sand"){let L=Math.sin((x*26+b*7)*6.28)*.5+.5;w=L*.22+b*.5,D=ne(we(u,c,I*.7+L*.3),.9+R*.15),U=.9}else if(i==="snow")w=b*.7+R*.06,D=we(u,c,.6+I*.4),U=.72;else if(i==="wood"){let F=x*8%1,W=Math.floor(x*8),k=Math.sin((E*3+o1(n,v,M*6)*3+W*1.7)*9)*.5+.5,Y=_e(0,.04,Math.min(F,1-F))*_e(0,.006,Math.abs((E+W*.37)%1-.5));D=we(ne(f,.35),ne(we(u,c,k*.6+.2),.75+W*7%5*.09),Y),w=Y*.5+k*.08,U=.5+k*.2}else if(i==="lava"){let L=Math.abs(b-.5)*2,F=1-_e(0,.075,Math.abs(n[S]-.5)),W=1-_e(0,.03,Math.abs(n[M*2%Ue*Ue+v*2%Ue]-.47));z=Math.max(F,W*.8),D=we(ne(c,.35+R*.6),"#ff5a10",z),w=b*.9+R*.3-z*.4,U=.9}else w=b*.8+R*.4,D=ne(we(f,c,I),.7+R*.5),U=.92;r[S]=w,h[S]=U;let N=S*4;l.data[N]=p(D[0]),l.data[N+1]=p(D[1]),l.data[N+2]=p(D[2]),l.data[N+3]=255,d&&(d.data[N]=255*z,d.data[N+1]=(i==="tech"?220:110)*z,d.data[N+2]=(i==="tech"?255:20)*z,d.data[N+3]=255)}o.putImageData(l,0,0);let _=In(a,1),g=lr(r,Ue,{snow:2.5,sand:3,ice:1,marble:1,wet:3,metal:3,tech:3}[i]||4),m=Ih(h,Ue,0,1),y=null;if(d){let[M,v]=Qn(Ue);v.putImageData(d,0,0),y=In(M,1)}return dr[e]=[_,g,m,y]}var o1=(i,t,e)=>i[((e|0)%Ue+Ue)%Ue*Ue+t],l1={flower:"grass",pine:"snow",candy:"marble",cactus:"sand",star:"tech",lava:"lava",sakura:"tile",palm:"sand",coral:"sand",city:"wet",tent:"brick",maple:"grass",bamboo:"tile",boulder:"rock",pipe:"metal",crystal:"marble",haunt:"brick",lantern:"wood",pole:"tile",fern:"grass",paddy:"grass"},c1={grass:150,sand:240,snow:260,wood:170,lava:260,rock:220},h1=`varying vec3 d;uniform vec3 a,b,sc;uniform vec3 sd;uniform float t,cl,st,sun,au;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,m=.5;for(int i=0;i<5;i++){s+=m*n(p);p=p*2.03+7.1;m*=.5;}return s;}
void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec3 c=mix(b,a,pow(smoothstep(-.02,.62,y),.7));float s=max(dot(v,sd),0.);c+=sc*(pow(s,6.)*.22+pow(s,60.)*.55)*sun;c=mix(c,sc*5.,smoothstep(.9986,.9993,s)*step(.5,sun));
vec2 p=v.xz/(v.y+.16);if(st>0.){vec2 q=vec2(atan(v.x,-v.z)*70.,v.y*70.);vec2 g=floor(q);float r=h(g);vec2 o=fract(q)-.5-.35*(vec2(h(g+3.),h(g+9.))-.5);float w=step(.86,r)*smoothstep(.13,.0,length(o))*(.6+.4*sin(t*2.+r*90.));c+=vec3(1.,.95,.85)*w*st*2.2*smoothstep(.02,.25,v.y);float mw=fb(p*1.6+3.)*fb(p*3.1);c+=st*b*mw*1.3*smoothstep(.1,.5,v.y);}
if(cl>0.){float f=fb(p*1.15+vec2(t*.012,0.)),e=fb(p*2.6+vec2(t*.02,4.));float k=smoothstep(1.02-cl*.62,1.25-cl*.5,f+e*.34);float lit=clamp(.55+(f-fb(p*1.15+sd.xz*.16+vec2(t*.012,0.)))*2.6,0.,1.);vec3 q=mix(b*.62+a*.12,vec3(1.)*max(max(b.r,b.g),b.b)*1.12+sc*.12,lit);c=mix(c,q,k*smoothstep(.02,.2,v.y)*.92);}
if(au>0.){float w=0.;for(int i=0;i<3;i++){float k=float(i);float x=v.x*3.+k*1.7;float y0=.28+.08*sin(x*2.+t*.3+k)+.04*sin(x*5.-t*.5);w+=smoothstep(.0,.03,v.y-y0)*exp(-(v.y-y0)*7.)*(.5+.5*n(vec2(x*9.,t*.6+k)));}c+=mix(vec3(.1,1.,.55),vec3(.5,.3,1.),smoothstep(.3,.7,v.y))*w*.75*au;}
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,u1=(()=>{let i;return()=>{if(i)return i;let[t,e]=Qn(256);Ye(4);for(let n=0;n<190;n++){let s=K()*6.28,r=Math.sqrt(K())*104,a=128+Math.cos(s)*r,o=128+Math.sin(s)*r,l=.55+K()*.45;e.save(),e.translate(a,o),e.rotate(K()*6.28),e.fillStyle=`rgb(${l*255|0},${l*255|0},${l*255|0})`,e.beginPath(),e.ellipse(0,0,11,5,0,0,7),e.fill(),e.strokeStyle="rgba(0,0,0,.18)",e.beginPath(),e.moveTo(-10,0),e.lineTo(10,0),e.stroke(),e.restore()}return i=In(t,1),i}})(),d1=i=>new Ks({map:u1(),color:new zt(i).multiplyScalar(1.45),alphaTest:.45,side:We});function Uh(i,t){let e=[],n=[],s=[],r=[],a=[];for(let[l,c,u,f]of i){let h=new yn().setFromEuler(new Mn(K()*6,K()*6,K()*6)),d=e.length/3;for(let[p,_]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let g=C(p*c,_*c,0).applyQuaternion(h),m=g.clone().multiplyScalar(.5).add(C().subVectors(l,u)).normalize();e.push(l.x+g.x,l.y+g.y,l.z+g.z),n.push(m.x,m.y,m.z),s.push((p+1)/2,(_+1)/2),r.push(...f)}a.push(d,d+1,d+2,d,d+2,d+3)}let o=new Ae;return o.setAttribute("position",new he(e,3)),o.setAttribute("normal",new he(n,3)),o.setAttribute("uv",new he(s,2)),o.setAttribute("color",new he(r,3)),o.setIndex(a),o}function If(i,t,e,n){let s=[];for(let[r,a,o,l]of i)for(let c=0;c<t;c++){let u=K()*2-1,f=K()*6.28,h=Math.sqrt(1-u*u),d=l*(.72+K()*.3),p=ne(n[c%n.length],.55+.5*se((u+1)/2+.15)+K()*.18);s.push([C(r+Math.cos(f)*h*d,a+u*d*.85,o+Math.sin(f)*h*d),e*(.7+K()*.6),C(r,a-l*.3,o),p])}return Uh(s)}var fi=(i,t,e,n,s)=>i.add(Jt(t,r=>[Ot(e,n,r)*(r<.08?1.35-r*4:1),Ot(e,n,r)*(r<.08?1.35-r*4:1)],9,C(0,0,1),12),{fn:r=>ne(Nt(s),.75+.4*Math.abs(Math.sin(r.y*.35+Math.atan2(r.x,r.z)*4)))},"wood"),pi={round(i,t,e="#6b4a2e"){let n=new re;return fi(n,[C(0,-2,0),C(3,26,1),C(-1,52,0),C(2,78,0)],6.5,3.4,e),fi(n,[C(0,44,0),C(14,60,6),C(26,72,8)],2.8,1.2,e),fi(n,[C(0,50,0),C(-14,66,-6),C(-24,78,-6)],2.6,1,e),[n,If([[0,98,0,32],[26,84,10,24],[-25,86,-8,24],[4,82,-22,22],[-4,78,22,22]],74,13,t)]},pine(i){let t=new re;fi(t,[C(0,-2,0),C(0,50,0),C(0,120,0)],5,1,"#5a3f2a");let e=[];for(let n=0;n<9;n++){let s=24+n*12,r=38*(1-n/9.6);for(let a=0;a<20-n;a++){let o=a/(20-n)*6.28+n,l=a%3===0;e.push([C(Math.cos(o)*r*(.45+K()*.5),s-3+K()*6,Math.sin(o)*r*(.45+K()*.5)),9.5*(1-n*.05),C(0,s-22,0),l&&i.snow?[.95,.98,1]:ne(Nt("#2f6b52"),.6+K()*.6)])}}return[t,Uh(e)]},palm(i){let t=new re;fi(t,[C(0,-2,0),C(6,40,0),C(18,82,0),C(36,116,0)],5.5,3.4,"#9a7450");for(let e=0;e<11;e++){let n=e*.571,s=46+K()*10,r=new Be(12,8),a=C(Math.cos(n),0,Math.sin(n));for(let o=0;o<12;o++){let l=o/11,c=C(36+a.x*s*l,116+Math.sin(l*2.3)*15-l*l*30,a.z*s*l),u=Math.sin(Math.min(1,l*1.05)*3+.12)*7*(o%2?1:.72)+.1;for(let f=0;f<=8;f++){let h=f/8*6.283;r.set(o,f,c.x-a.z*Math.cos(h)*u,c.y+Math.sin(h)*.35-Math.abs(Math.cos(h))*u*.42,c.z+a.x*Math.cos(h)*u)}}t.add(r.done().g,ne(Nt("#4f9a3f"),.7+K()*.5),"soft2")}for(let e=0;e<4;e++)t.add($t(4,4.4,4,12,10),"#6b4426","wood",Q(36+Math.cos(e*1.6)*5,111,Math.sin(e*1.6)*5));return[t]},cactus(i,t){let e=new re;if(t%3===2){for(let s=0;s<5;s++)e.add(Zt(80-s*13,20,80-s*13,2),s%2?"#c98a4e":"#d8a066","wood",Q(0,8+s*18,0));return[e]}let n={fn:s=>ne(Nt("#4a8f4e"),.55+.55*Math.abs(Math.sin(Math.atan2(s.z,s.x)*6)))};e.add(Jt([C(0,-3,0),C(0,30,0),C(0,72,0)],s=>[9*Math.pow(Math.max(0,1-Math.max(0,s-.86)/.142),.5)+.1,9*Math.pow(Math.max(0,1-Math.max(0,s-.86)/.142),.5)+.1],24,C(0,0,1),22),n,"soft2");for(let[s,r,a]of[[1,30,26],[-1,22,30]])e.add(Jt([C(0,r,0),C(s*18,r+1,0),C(s*22,r+10,0),C(s*22,r+a,0)],o=>[5.4*Math.pow(Math.max(0,1-Math.max(0,o-.88)/.121),.5)+.1,5.4*Math.pow(Math.max(0,1-Math.max(0,o-.88)/.121),.5)+.1],16,C(0,0,1),22),ne(Nt("#4a8f4e"),.8),"soft2");return e.add($t(4,3,4,12,8),"#ff7ab0","soft2",Q(0,73,0)),[e]},candy(i,t){let e=new re,n=["#e5304a","#38a0f0","#ffc420"][t%3];if(t%2)e.add(Jt([C(0,-2,0),C(0,40,0),C(0,66,0),C(8,80,0),C(20,80,0),C(27,68,0)],()=>[5.5,5.5],16,C(0,0,1),60),{fn:s=>Math.sin(s.y*.42+Math.atan2(s.z,s.x-(s.y>66?14:0)))>0?Nt("#ffffff"):Nt(n)},"gloss");else{e.add(Jt([C(0,-2,0),C(0,56,0)],()=>[2.4,2.4],10,C(1,0,0),4),"#ffffff","gloss"),e.add(new He(24,24,9,48,1).rotateX(1.5708).toNonIndexed(),{fn:s=>{let r=Math.atan2(s.y,s.x),a=Math.hypot(s.x,s.y);return Math.sin(r*2+a*.4)>0?Nt(n):Nt("#fff6fa")}},"gloss",Q(0,76,0)),e.add(new fn(24,4.5,12,48),n,"gloss",Q(0,76,0));for(let s=0;s<5;s++)e.add(new fn(4+s*4.2,.9,6,40),s%2?n:"#ffffff","gloss",Q(0,76,4.6))}return[e]},star(i,t){let e=new re;if(t%2){e.add(new He(16,20,46,28),"#9aa4c4","metal",Q(0,22,0)),e.add(new dn(17,28,14,0,6.283,0,1.57),"#8fd8ff","gloss",Q(0,45,0));for(let n=0;n<8;n++)e.add(Zt(6,9,2,.6),"#ffd98a","glow",Q(Math.cos(n*.785)*18,24,Math.sin(n*.785)*18,0,-n*.785+1.57,0));e.add(Jt([C(0,60,0),C(0,96,0)],()=>[.8,.8],6),"#c9ccd6","metal").add($t(2.4,2.4,2.4),"#ff3b3b","glow",Q(0,97,0))}else{e.add(Zt(44,30,34,3),"#7d86aa","metal",Q(0,14,0)),e.add(Jt([C(0,28,0),C(0,50,0)],()=>[2.4,2.4],8),"#c9ccd6","metal"),e.add(new dn(24,28,10,0,6.283,0,.95).scale(1,1,1),"#dfe3ee","metal",Q(0,74,0,2.5,0,0)),e.add(Jt([C(0,52,2),C(0,64,20)],()=>[1,1],6),"#c9ccd6","metal").add($t(2.6,2.6,2.6),"#6ff0ff","glow",Q(0,65,21));for(let n=0;n<4;n++)e.add(Zt(6,5,1,.4),n%2?"#6ff0ff":"#ffd98a","glow",Q(-15+n*10,16,17.4))}return[e]},lava(i,t){let e=new re;for(let n=0;n<5;n++){let s=30+K()*70,r=8+K()*10;e.add(_s(r,s,r*.9),ne(Nt("#3a2724"),.6+K()*.7),"rock",Q((n-2)*13,s*.3,K()*16-8,0,K()*3,(K()-.5)*.4))}return e.add($t(20,1.4,14),"#ff6a14","glow",Q(16,0,16)),[e]},coral(i,t){let e=new re,n=["#ff6f7f","#ffb03c","#c58aff"][t%3],s=(r,a,o,l,c)=>{let u=r.clone().addScaledVector(a,o);if(e.add(Jt([r,r.clone().lerp(u,.5).add(C(K()*2,0,K()*2)),u],f=>[l*(1-f*.3),l*(1-f*.3)],8,C(1,0,0),6),{fn:f=>ne(Nt(n),.55+f.y*.008)},"soft2"),c)for(let f=0;f<3;f++)s(u,a.clone().add(C(K()*1.6-.8,K()*.4,K()*1.6-.8)).normalize(),o*.72,l*.7,c-1);else e.add($t(l*1.3,l*1.3,l*1.3,8,6),ne(Nt(n),1.3),"soft2",Q(u.x,u.y,u.z))};for(let r=0;r<3;r++)s(C(r*12-12,-2,0),C(K()*.5-.25,1,K()*.4-.2).normalize(),20,3.6,2);e.add(_s(16,14,15),"#7a8f9a","rock",Q(26,3,6));for(let r=0;r<4;r++)e.add(Jt([C(-26+r*3,-2,8),C(-22+r*3,30,10),C(-30+r*5,62+K()*20,6)],a=>[3*(1-a)+.2,.4],8,C(1,0,0),16),ne(Nt("#3f9a6a"),.7+K()*.5),"soft2");return[e]},city(i,t){let e=new re,n=150+K()*230,s=60+K()*34,[r,a]=Qn(128,256);a.fillStyle="#000",a.fillRect(0,0,128,256);for(let u=0;u<20;u++)for(let f=0;f<8;f++)K()>.45&&(a.fillStyle=["#ffd28a","#ffe6b8","#9fc8ff","#ffb46a"][K()*4|0],a.globalAlpha=.5+K()*.5,a.fillRect(f*16+4,u*12.8+3,8,7));a.globalAlpha=1;let o=new ai(s,n,s),l=new de(o,new sn({color:GOLEM.SET.hor?"#14121c":"#2a3050",roughness:.45,metalness:.3,emissive:"#ffffff",emissiveMap:In(r,1),emissiveIntensity:GOLEM.SET.hor?.5:1.1}));l.position.y=n/2-3;let c=["#ff3d8a","#38d8ff","#ffe14d","#7dff6a"][t%4];return e.add(Zt(s+5,4,s+5,1),"#4a5276","metal",Q(0,n-2,0)),t%2?e.add(Zt(8,54,3,1),c,"glow",Q(s*.34,n*.42,s/2+3)):e.add(Zt(40,12,3,1),c,"glow",Q(0,46,s/2+3)),[e,null,l]},tent(i,t){let e=new re,n=["#e5483b","#3d8fe0","#ffb52e"][t%3],s=40,r={fn:a=>Math.sin(Math.atan2(a.z,a.x)*8)>0?Nt(n):Nt("#fff6e4")};e.add(new He(s*.96,s,34,48,1,!0).toNonIndexed(),r,"cloth2",Q(0,16,0)),e.add(new Ne(s*1.22,40,48,6,!0).toNonIndexed(),r,"cloth2",Q(0,53,0)),e.add(Jt([C(0,72,0),C(0,92,0)],()=>[.8,.8],6),"#c98a4a","wood"),e.add(Jt([C(0,91,0),C(9,88,1),C(18,90,0)],a=>[4*(1-a)+.2,.4],6,C(0,1,0),8),"#ffd23f","cloth2");for(let a=0;a<16;a++)e.add($t(1.7,1.7,1.7,8,6),["#ffe9a0","#ff9a6a","#9fe3ff"][a%3],"glow",Q(Math.cos(a*.3927)*s*1.2,33,Math.sin(a*.3927)*s*1.2));return[e]},bamboo(i,t){let e=new re,n=[];for(let s=0;s<7;s++){let r=K()*60-30,a=K()*50-25,o=170+K()*80,l=3+K()*1.4,c=K()*14-7;e.add(Jt([C(r,-2,a),C(r+c*.3,o*.5,a),C(r+c,o,a)],u=>{let f=u*o/17%1;return[l*(1+(f<.09?.16:0)),l*(1+(f<.09?.16:0))]},10,C(0,0,1),Math.ceil(o/2.6)),{fn:u=>ne(Nt(s%2?"#7fae4a":"#93bd58"),.65+.4*(u.y/17%1))},"soft2");for(let u=0;u<16;u++)n.push([C(r+c+K()*50-25,o*(.55+K()*.5),a+K()*40-20),11,C(r,o*.6,a),ne(Nt("#6fa640"),.6+K()*.7)])}return[e,Uh(n)]},boulder(i,t){let e=new re;for(let n=0;n<4;n++){let s=12+K()*20;e.add(_s(s,s*.85,s*.9),{fn:r=>r.y>s*.35?Nt("#6f8f52"):ne(Nt("#7f8880"),.8)},"rock",Q(n*24-36,s*.3,K()*20-10,0,K()*3,0))}if(t%2){let[n,s]=pi.round(i,["#4a8a42","#5f9f4e"]);for(let r in n.m)(e.m[r]=e.m[r]||[]).push(...n.m[r]);return[e,s]}return[e]},pipe(i,t){let e=new re;e.add(new He(13,13,150,28),"#a08468","metal",Q(0,74,0));for(let n of[20,70,120])e.add(new fn(13.6,2.4,10,32),"#c98a5a","metal",Q(0,n,0,1.5708));return e.add(Jt([C(10,36,0),C(34,36,0),C(42,28,0),C(42,-2,0)],()=>[7,7],16,C(0,0,1),24),"#8f7862","metal"),e.add(new fn(8,1.5,8,24),"#c8402c","metal",Q(0,56,16)).add(new He(7,7,3,24),"#f4ead0","gloss",Q(24,58,8,1.57)),Lf(e,-26,92,8,20,t%2?"#b8935a":"#8a8f98"),[e]},crystal(i,t){let e=new re,n=["#b48cff","#7fd8ff","#ff9ee0"][t%3];for(let s=0;s<7;s++){let r=28+K()*64,a=5+K()*7,o=K()*6.28,l=new He(a,a*.8,r,6,1),c=new Ne(a,a*1.8,6),u=Q(Math.cos(o)*s*4,r/2-3,Math.sin(o)*s*4,(K()-.5)*.7,0,(K()-.5)*.7);e.add(l.toNonIndexed(),ne(Nt(n),.7+K()*.5),"crys",u),e.add(c.toNonIndexed(),Nt(n),"crys",u.clone().multiply(Q(0,r/2+a*.9,0)))}return[e]},haunt(i,t){let e=new re;if(t%3===1){let n="#3a3050",s={fn:r=>ne(Nt(n),.7+.4*Math.abs(Math.sin(r.y*.5)))};e.add(Zt(90,74,60,1),s,"wood",Q(0,36,0)),e.add(new Ne(72,46,4).rotateY(.785),"#241c36","wood",Q(0,95,0)),e.add(Zt(28,120,28,1),s,"wood",Q(34,58,14)),e.add(new Ne(23,40,4).rotateY(.785),"#241c36","wood",Q(34,137,14));for(let[r,a,o]of[[-28,46,31],[0,46,31],[-28,18,31],[34,96,29],[34,56,29]])e.add(Zt(11,17,2,.6),"#ffb04a","glow",Q(r,a,o));e.add(Zt(16,28,2,1),"#0e0a16","wood",Q(2,13,31))}else if(t%3===2)for(let n=0;n<4;n++){let s=n*22-33,r=K()*24-12;e.add(Zt(14,17,5,1.2),ne(Nt("#8a8598"),.7+K()*.4),"rock",Q(s,7,r,0,K()*.5,(K()-.5)*.25)),e.add(new He(7,7,5,24).rotateX(1.57),ne(Nt("#8a8598"),.8),"rock",Q(s,15,r,0,0,0)),e.add(Zt(1.6,9,1,.3),"#3a3648","rock",Q(s,10,r+3)).add(Zt(6,1.6,1,.3),"#3a3648","rock",Q(s,12,r+3))}else Pf(e);return[e]},lantern(i,t){let e=new re;for(let n of[-52,52])fi(e,[C(n,-2,0),C(n,60,0),C(n,104,0)],2.6,2.2,"#6b4632");e.add(Jt([C(-52,100,0),C(0,84,0),C(52,100,0)],()=>[.5,.5],5,C(0,1,0),20),"#2a2020","wood");for(let n=0;n<6;n++){let s=-42+n*16.8,r=88+(s/52)**2*13-9;e.add($t(6.4,7.8,6.4,12,8),n%2?"#ff5a34":"#ffb04a","glow",Q(s,r,0));for(let a of[-7.6,7.6])e.add(new He(3.4,3.4,1.6,16),"#2a1c18","wood",Q(s,r+a,0))}if(t%2){e.add(Zt(64,24,30,2),"#8a5a3a","wood",Q(0,10,-18)),e.add(Zt(76,4,44,1.4),{fn:n=>Math.sin(n.x*.33)>0?Nt("#e5483b"):Nt("#fff4e0")},"cloth2",Q(0,62,-14,.18));for(let n of[-30,30])e.add(Jt([C(n,0,-18),C(n,62,-18)],()=>[1.4,1.4],8),"#6b4632","wood")}return[e]},pole(i,t){let e=new re;if(t%4===2){e.add(Zt(110,40,50,1.5),"#dcc09a","wood",Q(0,20,0)),e.add(Zt(126,6,70,2),"#9a4a3a","wood",Q(0,45,0,.1)),e.add(Zt(18,30,2,.5),"#6a4a34","wood",Q(-6,15,26));for(let n of[-38,30])e.add(Zt(18,14,2,.5),"#ffe2a0","glow",Q(n,22,26))}else{fi(e,[C(0,-2,0),C(0,60,0),C(0,126,0)],3,2.4,"#7a6450");for(let n of[110,98]){e.add(Zt(44,3,3,.6),"#7a6450","wood",Q(0,n,0));for(let s of[-18,-8,8,18])e.add(new He(1.3,1.6,4,10),"#e8eef2","gloss",Q(s,n+3.4,0))}e.add($t(5,3,5),"#ffe6b0","glow",Q(0,84,9)).add(Jt([C(0,86,0),C(0,88,8)],()=>[.8,.8],6),"#5a5a60","metal")}return[e]},fern(i,t){let e=new re;if(t%2){let[n,s]=pi.palm(i);return[n,s]}for(let n=0;n<14;n++){let s=n*.4488*1.03,r=30+K()*22,a=C(Math.cos(s),0,Math.sin(s)),o=new Be(14,6);for(let l=0;l<14;l++){let c=l/13,u=(l%2?1:.45)*7*Math.sin(Math.min(1,c)*2.7+.3)+.1,f=Math.sin(c*2.5)*r*.75-2;for(let h=0;h<=6;h++){let d=h/6*6.283;o.set(l,h,a.x*r*c-a.z*Math.cos(d)*u,f+Math.sin(d)*.3,a.z*r*c+a.x*Math.cos(d)*u)}}e.add(o.done().g,ne(Nt("#3f8f45"),.6+K()*.7),"soft2")}return e.add(_s(15,13,13),"#6f7a60","rock",Q(30,3,8)),[e]},paddy(i,t){let e=new re;if(t%4===1)fi(e,[C(0,-2,0),C(0,40,0),C(0,66,0)],2,1.8,"#7a5430"),fi(e,[C(-26,46,0),C(0,48,0),C(26,46,0)],1.7,1.7,"#7a5430"),e.add(Zt(20,28,12,4),"#a8553a","cloth2",Q(0,38,0)),e.add($t(9,9.5,9),"#e8c88e","cloth2",Q(0,62,0)),e.add(new Ne(17,14,24),"#d0a04a","cloth2",Q(0,74,0));else for(let n=0;n<60;n++){let s=K()*90-45,r=K()*50-25,a=20+K()*14;e.add(Jt([C(s,-2,r),C(s+1,a*.6,r),C(s+5+K()*5,a,r+K()*4)],o=>[1.3*(1-o)+.1,.3],5,C(0,0,1),6),ne(Nt(n%3?"#93b84e":"#d4c45a"),.6+K()*.6),"soft2")}return[e]}};pi.flower=(i,t)=>{if(t%4===3){let e=new re;e.add(Zt(64,44,50,1.5),"#f0e0c2","wood",Q(0,20,0)),e.add(new Ne(56,36,4).rotateY(.785),"#c8453a","wood",Q(0,59,0)),e.add(Zt(14,26,2,1),"#7a4e2a","wood",Q(4,12,26));for(let n of[-18,24])e.add(Zt(12,12,2,1),"#bfe8ff","gloss",Q(n,24,26));return e.add(Zt(8,24,8,1),"#a8705a","rock",Q(20,66,8)),[e]}return pi.round(i,["#4fa23a","#6fc04a","#3f8f30"])};pi.sakura=(i,t)=>pi.round(i,["#ffb3d0","#ffd0e2","#ff9cc4"],"#5a3a30");pi.maple=(i,t)=>pi.round(i,[["#e5502f","#f0802a"],["#f0962a","#f7b83a"],["#f2c23a","#e58a2a"]][t%3],"#4a3226");function _s(i,t,e){let n=new Ei(1,2),s=n.attributes.position,r=K()*9;for(let a=0;a<s.count;a++){let o=s.getX(a),l=s.getY(a),c=s.getZ(a),u=1+.2*Math.sin(o*3+r)*Math.sin(l*4+r*2)+.13*Math.sin(c*7+o*5+r);s.setXYZ(a,o*i*u,l*t*u,c*e*u)}return n.computeVertexNormals(),n}function Pf(i){let t=(e,n,s,r,a)=>{let o=e.clone().addScaledVector(n,s).add(C(K()*6-3,0,K()*6-3));if(i.add(Jt([e,e.clone().lerp(o,.5).add(C(K()*8-4,K()*4,K()*6-3)),o],l=>[r*(1-l*.45),r*(1-l*.45)],7,C(1,0,0),8),ne(Nt("#2a2230"),.7+K()*.5),"wood"),a)for(let l=0;l<3;l++)t(o,n.clone().multiplyScalar(.6).add(C(K()*2-1,K()*.7,K()*1.4-.7)).normalize(),s*.7,r*.55,a-1)};t(C(0,-3,0),C(.05,1,0),42,6.5,3)}function Lf(i,t,e,n,s,r){i.add(new fn(s*.8,s*.16,10,36),r,"metal",Q(t,e,n));for(let a=0;a<12;a++)i.add(Zt(s*.24,s*.24,s*.3,.6),r,"metal",Q(t+Math.cos(a*.5236)*s,e+Math.sin(a*.5236)*s,n,0,0,a*.5236));for(let a=0;a<3;a++)i.add(Zt(s*1.6,s*.16,s*.2,.6),r,"metal",Q(t,e,n,0,0,a*1.047));i.add(new He(s*.2,s*.2,s*.4,16).rotateX(1.57),r,"metal",Q(t,e,n))}function Rf(i,t,e,n,s){for(let a=0;a<9;a++){let o=a*.698;i.add($t(s*.5,s*.78,s*.5,14,12),ne(Nt("#e06a14"),.8+K()*.35),"soft2",Q(t+Math.cos(o)*s*.52,e+s*.74,n+Math.sin(o)*s*.52))}i.add(Jt([C(t,e+s*1.4,n),C(t+1,e+s*1.75,n),C(t+s*.3,e+s*1.95,n)],a=>[s*.13,s*.13],7),"#4a6a2a","soft2");let r=a=>{let o=new Oi(a.map(l=>new vt(l[0]*s,l[1]*s)));i.add(new cs(o,{depth:s*.3,bevelEnabled:!1}),"#ffb52e","glow",Q(t,e+s*.74,n+s*.74))};r([[-.5,.1],[-.14,.1],[-.3,.42]]),r([[.5,.1],[.14,.1],[.3,.42]]),r([[-.6,-.1],[-.3,-.18],[-.2,-.06],[-.05,-.2],[.12,-.2],[.2,-.06],[.34,-.18],[.6,-.1],[.36,-.46],[-.36,-.46]])}var Nh=null;function f1(){if(Nh)return Nh;let i=cr(),t=n=>new sn({vertexColors:!0,...n}),e=t({emissive:"#ffffff",emissiveIntensity:1.5});return e.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance*=vColor.rgb;")},Nh={wood:t({roughness:.85,normalMap:i.scr,normalScale:new vt(.8,.8)}),soft2:t({roughness:.65}),cloth2:t({roughness:.85,normalMap:i.weave,side:We}),rock:t({roughness:.92,normalMap:i.pore,normalScale:new vt(1.6,1.6)}),metal:t({roughness:.45,metalness:.85,roughnessMap:i.scrR,normalMap:i.scr}),gloss:t({roughness:.12,metalness:.05}),crys:t({roughness:.08,metalness:.1,emissive:"#ffffff",emissiveIntensity:0,transparent:!0,opacity:.88,flatShading:!0}),glow:e}}var ba=(()=>{let i;return()=>{if(i)return i;let[t,e]=Qn(64),n=e.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,"#fff"),n.addColorStop(.35,"rgba(255,255,255,.75)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),i=In(t,1)}})();var Fh={snow:{n:520,c:["#ffffff"],s:3.4,v:[4,-26,0],w:9},petals:{n:240,c:["#ffb8d4","#ffffff"],s:5.5,v:[22,-20,3],w:16,p:1},leaves:{n:170,c:["#e5483b","#ff9a1a","#ffd23f"],s:7,v:[-20,-24,2],w:16,p:1},rain:{n:900,c:["#c3d6e6"],s:15,v:[-30,-560,0],w:0,r:1},ember:{n:200,c:["#ffb03c","#ff5a2a"],s:3,v:[6,34,0],w:14,g:1},firefly:{n:80,c:["#e8ff8a"],s:5,v:[2,1,0],w:26,g:1},bubbles:{n:140,c:["#dff6ff"],s:4,v:[0,28,0],w:8},dust:{n:160,c:["#fff1cf"],s:2,v:[5,2,0],w:10,g:.5}};function Cf(i,t,e){let n=Fh[i],s=e?n.n:n.n>>1,r=new Ae,a=new Float32Array(s*3),o=new Float32Array(s*3),l=new Float32Array(s);for(let h=0;h<s;h++)a.set([K(),K(),K()],h*3),o.set(Nt(n.c[h%n.c.length]),h*3),l[h]=K();r.setAttribute("position",new Ee(a,3)),r.setAttribute("col",new Ee(o,3)),r.setAttribute("sd",new Ee(l,1));let c={t:{value:0},px:{value:1},B:{value:C(900,420,620)},vel:{value:C(...n.v)},w:{value:n.w},s:{value:n.s},m:{value:ba()},gl:{value:n.g?n.g*3:1}},u=new nn({uniforms:c,transparent:!0,depthWrite:!1,blending:n.g?Zn:Gi,vertexShader:`attribute vec3 col;attribute float sd;uniform float t,px,w,s;uniform vec3 B,vel;varying vec3 vc;varying float a;varying float an;void main(){vec3 p=fract(position+vel*(.6+sd*.8)*t/B)*B;p.x-=B.x*.5;p.z-=B.z*.72;p.x+=sin(t*(.5+sd)+sd*40.)*w;p.y+=cos(t*(.4+sd)+sd*70.)*w*.3;vec4 q=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*q;gl_PointSize=s*(.6+sd*.8)*px/-q.z;vc=col;an=t*(1.+sd*2.)+sd*20.;a=smoothstep(0.,30.,p.y)*smoothstep(B.y,B.y-60.,p.y)*${i==="firefly"?"(.5+.5*sin(t*3.+sd*50.))":"1."};}`,fragmentShader:`uniform sampler2D m;uniform float gl;varying vec3 vc;varying float a;varying float an;void main(){vec2 c=gl_PointCoord-.5;${n.p?"float k=.35+.65*abs(cos(an*1.3));c=mat2(cos(an),-sin(an),sin(an),cos(an))*c;c.y/=k;float d=step(length(c*vec2(1.,1.9)),.46);gl_FragColor=vec4(vc*(.75+.25*k),d*a);":n.r?"float d=smoothstep(.05,.0,abs(c.x+c.y*.05))*smoothstep(.5,.1,abs(c.y));gl_FragColor=vec4(vc,d*a*.42);":"gl_FragColor=vec4(vc*gl,texture2D(m,gl_PointCoord).a*a*.9);"} if(gl_FragColor.a<.01)discard;
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),f=new Zs(r,u);return f.frustumCulled=!1,f.scale.setScalar(t),f.userData.tick=(h,d)=>{c.t.value=h,c.px.value=d*t},f}var jl=class{constructor(){this.rt=new _n(512,288,{type:Cn,generateMipmaps:!0,minFilter:Jn}),this.cam=new en,this.m={value:new Se},this.t={value:this.rt.texture},this.k={value:0}}size(t,e){this.rt.width!==t&&this.rt.setSize(t,e)}draw(t,e,n,s){let r=this.cam;r.copy(n),r.position.set(n.position.x,-n.position.y,n.position.z);let a=C();n.getWorldDirection(a),r.up.set(0,1,0),r.lookAt(n.position.x+a.x,-(n.position.y+a.y),n.position.z+a.z),r.updateMatrixWorld(),r.projectionMatrix.copy(n.projectionMatrix);let o=new wn(C(0,1,0),-.6).applyMatrix4(r.matrixWorldInverse),l=new Pe(o.normal.x,o.normal.y,o.normal.z,o.constant),c=r.projectionMatrix,u=c.elements,f=new Pe((Math.sign(l.x)+u[8])/u[0],(Math.sign(l.y)+u[9])/u[5],-1,(1+u[10])/u[14]);l.multiplyScalar(2/l.dot(f)),u[2]=l.x,u[6]=l.y,u[10]=l.z+1,u[14]=l.w,this.m.value.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(n.projectionMatrix).multiply(r.matrixWorldInverse),s.forEach(d=>d.visible=!1);let h=t.shadowMap.autoUpdate;t.shadowMap.autoUpdate=!1,t.setRenderTarget(this.rt),t.clear(),t.render(e,r),t.setRenderTarget(null),t.shadowMap.autoUpdate=h,s.forEach(d=>d.visible=!0)}};function Df(i,t,e,n,s){let r=new fe,a=GOLEM.SET.hor,o=[],l=[],c=t.mv;Ye(i*17+3);let u=e?1.7:1,f=a||c.some($=>/twinkle|aurora|galaxy|moon|fireworks/.test($)),h=c.includes("rays"),d=l1[t.p]||"rock",p=Qe(t.sky[0]),_=Qe(t.sky[1]),g=$=>$.r*.3+$.g*.59+$.b*.11,m=["lava","cactus"].includes(t.p)||/용암|화산/.test(t.n),y=Qe(a?"#ffcf9a":f?"#9fb8ff":m?"#ffd0a0":h?"#bfeaff":"#fff0d6"),M=C(a||f?.42:-.45,f?.42:.34,-.8).normalize(),v={a:{value:p.clone()},b:{value:(f?_.clone():_.lerp(p,.3)).clone()},sc:{value:y.clone()},sd:{value:M},t:{value:0},cl:{value:h?0:c.includes("cloudfast")?.95:c.includes("rain")?1.25:c.includes("cloud")?.72:a?.62:c.includes("smoke")?.9:f?0:.55},st:{value:f&&!a?1:a?.45:0},sun:{value:h?.3:c.includes("rain")?.15:1},au:{value:c.includes("aurora")?1:0}},S=new de(new dn(6e3,48,32),new nn({uniforms:v,side:rn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:h1}));if(S.frustumCulled=!1,S.renderOrder=6,r.add(S),o.push($=>v.t.value=$),f||a){let $=a?430:260,lt=new de(new os($,64),new Yn({map:p1(),fog:!1,transparent:!0,color:Qe(a?"#ffd9a0":"#eaf0ff").multiplyScalar(a?1.5:1.7)}));lt.position.copy(M).multiplyScalar(5400),lt.position.x*=.72,lt.position.y=a?1500:1700,lt.lookAt(0,60,0),r.add(lt);let J=new Br(new qs({map:ba(),color:y,blending:Zn,opacity:.4,transparent:!0,depthWrite:!1,fog:!1}));J.position.copy(lt.position).multiplyScalar(.99),J.scale.setScalar($*7),r.add(J)}let[E,x,b,R]=a1(d,t),w=(c1[d]||200)*u,I=5200/w;for(let $ of[E,x,b,R])$&&($.repeat.set(I,I),$.needsUpdate=!0);let D={wet:.85,ice:.8,marble:.55,metal:.45,tech:.5,wood:.28,tile:.2}[d]||0,U=new sn({map:E,normalMap:x,roughnessMap:b,roughness:1,metalness:d==="metal"||d==="tech"?.25:0,envMapIntensity:.6,color:Qe(g(Qe(t.top))>.42?"#b9b9b9":"#e4e4e4"),normalScale:new vt(1.1,1.1)});R&&(U.emissive=Qe("#ffffff"),U.emissiveMap=R,U.emissiveIntensity=d==="tech"?1.4:2.6),s.k.value=n>1?D:0,r.userData.mirror=n>1&&D>0,r.userData.mirror&&(U.onBeforeCompile=$=>{Object.assign($.uniforms,{rT:s.t,rM:s.m,rK:s.k}),$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 rM;varying vec4 rP;`).replace("#include <fog_vertex>",`#include <fog_vertex>
rP=rM*modelMatrix*vec4(transformed,1.);`),$.fragmentShader=$.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D rT;uniform float rK;varying vec4 rP;`).replace("#include <opaque_fragment>",`{vec2 q=rP.xy/rP.w;q.x=q.x;vec2 of=normal.xz*vec2(.05,.0)+(normal-nonPerturbedNormal).xy*.05;float lod=roughnessFactor*6.;vec3 r=textureLod(rT,q+of,lod).rgb*.5+textureLod(rT,q+of+vec2(.004,.006)*(1.+lod),lod+1.).rgb*.5;float f=pow(1.-saturate(dot(normalize(vViewPosition),nonPerturbedNormal)),2.2);float k=rK*mix(.32,1.,f)*(1.-smoothstep(.25,.95,roughnessFactor)*.8);outgoingLight=mix(outgoingLight,r*mix(vec3(1.),diffuseColor.rgb*1.6,.35),k*.85);}
#include <opaque_fragment>`)});let z=new de(new On(5200,5200).rotateX(-Math.PI/2),U);z.receiveShadow=!0,z.renderOrder=5,r.add(z),l.push(z),r.userData.floor=z;let N=Qe(t.far),L=Qe(t.mid);if(t.p!=="city"&&t.p!=="star")for(let[$,lt,J,X]of[[-2600,t.p==="pine"||t.p==="boulder"||t.p==="maple"||m?900:520,N,1],[-1500,250,L,2]]){let dt=new On(9e3,1,140,7),pt=dt.attributes.position,Ht=[];for(let _t=0;_t<pt.count;_t++){let Ft=pt.getX(_t),Vt=pt.getY(_t)+.5,kt=Math.abs(Math.sin(Ft*.00115*X+i))*.55+Math.abs(Math.sin(Ft*.0031+i*2))*.3+Math.abs(Math.sin(Ft*.0083+i))*.15;lt>800&&(kt=Math.pow(kt,1.25)*1.25);let H=Vt*lt*kt*u,ae=$+(1-Vt)*420+Math.sin(Ft*.013+Vt*9)*46;pt.setXYZ(_t,Ft,H-8,ae);let jt=J.clone().multiplyScalar(.62+Vt*.5);t.p==="pine"&&Vt*kt>.42&&jt.lerp(Qe("#ffffff"),.85),Ht.push(jt.r,jt.g,jt.b)}dt.setAttribute("color",new he(Ht,3)),dt.computeVertexNormals(),r.add(new de(dt,new sn({vertexColors:!0,roughness:1,flatShading:lt>800})))}let F=f1();F.crys.emissiveIntensity=.12;let W=[0,1,2,3].map($=>{Ye(i*31+$*7+1);let lt;if(a&&$===1){let Z=new re;Pf(Z);for(let dt=0;dt<3;dt++)Rf(Z,-24+dt*24,-1,14+K()*10,7+K()*4);lt=[Z]}else lt=(pi[t.p]||pi.boulder)({...t,snow:t.p==="pine"},$);let J=[],X=new fe;return lt[0]&&lt[0].meshes(F,X),X.children.forEach(Z=>J.push([Z.geometry,Z.material])),lt[1]&&J.push([lt[1],Object.assign(d1(a?"#8a7a8a":"#ffffff"),{vertexColors:!0})]),lt[2]&&(lt[2].geometry.applyMatrix4(lt[2].matrix.compose(lt[2].position,lt[2].quaternion,lt[2].scale)),J.push([lt[2].geometry,lt[2].material])),J}),k=[[],[],[],[]],Y=t.p==="city",st=0,mt=Y?[[-330,120,1.1],[-640,150,1.7],[-1050,190,2.4]]:[[-190,150,1],[-330,120,1.15],[-560,130,1.4],[-900,150,1.8]];Ye(i+5);for(let[$,lt,J]of mt)for(let X=-1500;X<=1500;X+=lt*(.8+K()*.5)*u){if(n<2&&$<(n?-700:-600)||$>-250&&Math.abs(X)<60*u)continue;let dt=Q(X+K()*40,0,($-K()*70)*u,0,Y?0:(K()-.5)*(t.p==="lantern"||t.p==="pole"||t.p==="haunt"?.4:6),0,J*(.85+K()*.35)*(e?1.25:1));k[st++%4].push(dt)}if(W.forEach(($,lt)=>{if(k[lt].length)for(let[J,X]of $){let Z=new Mi(J,X,k[lt].length);k[lt].forEach((dt,pt)=>Z.setMatrixAt(pt,dt)),Z.castShadow=X!==F.glow&&n>1,Z.receiveShadow=!0,Z.frustumCulled=!1,r.add(Z)}}),(d==="grass"||d==="rock")&&n>0){let $=n>1?26e3:5200,lt=new Ae;lt.setAttribute("position",new he([-.5,0,0,.5,0,0,-.32,3.6,.3,.32,3.6,.3,0,7,1.3],3)),lt.setAttribute("normal",new he([0,1,.2,0,1,.2,0,1,.2,0,1,.2,0,1,.2],3)),lt.setIndex([0,1,2,1,3,2,2,3,4]);let J={value:0},X=new Ks({color:new zt(1.4,1.4,1.4),side:We});X.onBeforeCompile=_t=>{_t.uniforms.tm=J,_t.vertexShader=_t.vertexShader.replace("#include <common>",`#include <common>
uniform float tm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vec3 ip=instanceMatrix[3].xyz;float wd=sin(tm*1.8+ip.x*.03+ip.z*.05)+.5*sin(tm*3.1+ip.x*.09);transformed.x+=wd*position.y*position.y*.035;`)},o.push(_t=>J.value=_t);let Z=new Mi(lt,X,$),dt=Nt(t.top),pt=Nt(t.d1),Ht=new zt;for(let _t=0;_t<$;_t++){let Ft=(K()*2-1)*760*u,Vt=K()<.06,kt=Vt?30+K()*150:-46-Math.pow(K(),1.5)*520*u,H=Vt?.45+K()*.4:.7+K()*1.1;Z.setMatrixAt(_t,Q(Ft,-.4,kt,0,K()*6.28,0,[1,H,1]));let ae=we(pt,dt,K());Ht.setRGB(ae[0]*(1+K()*.35),ae[1]*(1.05+K()*.35),ae[2]),Z.setColorAt(_t,Ht)}if(Z.receiveShadow=!0,Z.frustumCulled=!1,r.add(Z),l.push(Z),!a&&["flower","fern"].includes(t.p)){let _t=new re;_t.add(Jt([C(0,0,0),C(0,9,0)],()=>[.35,.35],5),"#4a8a30","soft2");for(let kt=0;kt<6;kt++)_t.add($t(1.9,.6,1.2,5,3),"#ffffff","soft2",Q(Math.cos(kt*1.047)*2,10,Math.sin(kt*1.047)*2,0,-kt*1.047,.2));_t.add($t(1.1,.9,1.1,6,4),"#ffd23f","soft2",Q(0,10.4,0));let Ft=new fe;_t.meshes(F,Ft);let Vt=new Mi(Ft.children[0].geometry,F.soft2.clone(),260);for(let kt=0;kt<260;kt++)Vt.setMatrixAt(kt,Q((K()*2-1)*640,0,K()<.08?70+K()*50:-50-K()*260,0,K()*6,0,.7+K()*.7)),Ht.set(t.fx[kt%t.fx.length]),Vt.setColorAt(kt,Ht);Vt.castShadow=n>1,r.add(Vt)}}if(["sand","snow","lava","rock","grass"].includes(d)){Ye(i+90);let $=_s(1,.7,1),lt=new Mi($,new sn({color:d==="snow"?"#dfeaf5":d==="lava"?"#3a2a28":a?"#4a4656":"#9a948a",roughness:.95}),70);for(let J=0;J<70;J++){let X=2+K()*K()*13;lt.setMatrixAt(J,Q((K()*2-1)*700*u,X*.1,K()<.2?60+K()*70:-60-K()*400*u,0,K()*6,0,X))}lt.castShadow=lt.receiveShadow=!0,r.add(lt)}if(a){let $=new re;Ye(i+40);for(let X=0;X<13;X++)Rf($,-600+X*100+K()*50,-1,X%4===0?62+K()*20:-52-K()*50,(8+K()*9)*Math.sqrt(u));let lt=new fe;$.meshes(F,lt),lt.children.forEach(X=>{X.castShadow=!0}),r.add(lt);for(let X of[-150,150]){let Z=new Hi("#ff8a2a",26e3*u,360*u,2);Z.position.set(X*u,24,-40),r.add(Z),o.push(dt=>Z.intensity=26e3*u*(.75+.25*Math.sin(dt*9+X)*Math.sin(dt*5.3)))}let J=new Mi(new On(420,90),new Yn({map:ba(),color:Qe(t.sky[1]).lerp(Qe("#c8c0dc"),.35),transparent:!0,opacity:.2,depthWrite:!1,fog:!1}),12);o.push(X=>{for(let Z=0;Z<12;Z++)J.setMatrixAt(Z,Q((Z*173+X*(8+Z%3*4))%1400-700,14+Z%3*6,-60-Z*34));J.instanceMatrix.needsUpdate=!0}),J.frustumCulled=!1,r.add(J),l.push(J)}m1(r,t,c,o,l,F,u,a);for(let $ of c)if(Fh[$]){let lt=Cf($,u,n>1);r.add(lt),l.push(lt),o.push((J,X)=>lt.userData.tick(J,X))}if(!c.some($=>Fh[$])&&!h){let $=Cf("dust",u,1);r.add($),l.push($),o.push((lt,J)=>$.userData.tick(lt,J))}let bt=a||f,O=new wi(bt?a?"#c9b8ff":"#cfdcff":y,bt?2.6:3.9);O.position.set(-150,330,250).multiplyScalar(u);let nt=new wi(a?"#ff7a2a":bt?_.clone().lerp(Qe("#ffffff"),.45):y.clone().lerp(Qe("#ffffff"),.3),bt?3.6:2.6);nt.position.copy(M).multiplyScalar(900);let it=new wi(_.clone().lerp(Qe("#8fb8ff"),.5),bt?1.5:1);it.position.set(700,240,-420);let gt=new Qr(p.clone().lerp(Qe("#ffffff"),.45),Qe(t.top).lerp(Qe("#8a8078"),.62),bt?.6:.62),rt=new wi("#fff4ea",bt?.9:.75);rt.position.set(160,90,420),r.add(O,nt,gt,O.target),n>1?r.add(it,rt):(gt.intensity*=1.55,O.intensity*=1.08),O.castShadow=n>=0;let At=n>1?2048:1024;O.shadow.mapSize.set(At,At);let Qt=e?460:330;Object.assign(O.shadow.camera,{left:-Qt,right:Qt,top:e?430:250,bottom:e?-160:-120,near:50,far:1500*u}),O.shadow.bias=-5e-4,O.shadow.normalBias=.9*u,O.shadow.radius=3;let ot=new Nr(_.clone().multiplyScalar(bt?.75:.96),e?1100:620,e?5200:3600);return{g:r,fog:ot,key:O,tick:($,lt)=>o.forEach(J=>J($,lt)),own:l,sky:S,exp:bt?1.12:.92,sun:M}}var p1=(()=>{let i;return()=>{if(i)return i;let[t,e]=Qn(256),n=jn(256,5,8,4,4),s=e.createImageData(256,256);for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=(a-128)/127,l=(r-128)/127,c=o*o+l*l,u=(r*256+a)*4,f=(.66+.5*n[r*256+a]-.22*_e(.45,.62,n[r*2%256*256+a*2%256]))*(1-c*.25)*235;s.data[u]=f,s.data[u+1]=f*.98,s.data[u+2]=f*.93,s.data[u+3]=255*se((1-Math.sqrt(c))*60)}return e.putImageData(s,0,0),i=In(t,1)}})();function m1(i,t,e,n,s,r,a,o){let l=u=>{let f=new re;u(f);let h=new fe;return f.meshes(r,h),h},c=u=>e.includes(u);if(c("sea")||c("boat")){let u=new On(6e3,1700,90,40).rotateX(-1.5708),f=new sn({color:o?"#142a34":"#1f86b8",roughness:.12,metalness:.2,normalMap:cr().pore.clone()});f.normalMap.repeat.set(70,24),f.normalMap.needsUpdate=!0,f.normalScale.set(1.6,1.6);let h=new de(u,f);h.position.set(0,2.4,-1330),i.add(h),n.push(d=>{f.normalMap.offset.set(d*.05,d*.08),h.position.y=2.4+Math.sin(d*.7)*.8})}if(c("wheel")){let u=l(p=>{p.add(new fn(150,4,10,80),"#ffffff","metal"),p.add(new fn(132,2,8,80),"#e5483b","metal");for(let _=0;_<8;_++)p.add(Zt(300,3,3,1),"#ffffff","metal",Q(0,0,0,0,0,_*.3927));for(let _=0;_<48;_++)p.add($t(3,3,3,8,6),["#ffe14d","#ff6a8a","#6ff0ff"][_%3],"glow",Q(Math.cos(_*.1309)*150,Math.sin(_*.1309)*150,5))}),f=l(p=>{p.add(Zt(26,26,22,6),"#ffb52e","soft2"),p.add(Zt(28,8,24,3),"#e5483b","soft2",Q(0,14,0))}),h=new fe;h.add(u);let d=[];for(let p=0;p<12;p++){let _=f.clone();h.add(_),d.push(_)}h.position.set(260,185,-760),h.scale.setScalar(1.25),i.add(h),n.push(p=>{u.rotation.z=p*.12,d.forEach((_,g)=>{let m=p*.12+g*.5236;_.position.set(Math.cos(m)*150,Math.sin(m)*150-16,0)})})}if(c("gears"))for(let[u,f,h,d]of[[-260,190,80,1],[-120,280,54,-1.48],[190,220,96,.83],[340,120,60,-1.33]]){let p=l(_=>Lf(_,0,0,0,h,h>70?"#b8935a":"#8a8f98"));p.position.set(u,f,-420),i.add(p),n.push(_=>p.rotation.z=_*.3*d)}if(c("mills"))for(let u of[-420,60,480]){let f=l(d=>{d.add(new He(24,38,190,20),"#f5ead6","wood",Q(0,92,0)),d.add(new Ne(33,42,20),"#c0553a","wood",Q(0,206,0)),d.add(Zt(16,28,4,1),"#6a4a34","wood",Q(0,14,37))}),h=l(d=>{for(let p=0;p<4;p++)d.add(Zt(6,120,3,1),"#8a5a34","wood",Q(Math.cos(p*1.571)*58,Math.sin(p*1.571)*58,0,0,0,p*1.571+1.571)),d.add(Zt(26,92,1.4,.5),"#fff6e4","cloth2",Q(Math.cos(p*1.571)*66-Math.sin(p*1.571)*14,Math.sin(p*1.571)*66+Math.cos(p*1.571)*14,0,0,0,p*1.571+1.571))});h.position.set(0,186,40),f.add(h),f.position.set(u,0,-700),f.scale.setScalar(1.3),i.add(f),n.push(d=>h.rotation.z=-d*.7)}if(c("falls")||c("lavafall")){let u=c("lavafall"),f={value:0},h=new nn({uniforms:{t:f},transparent:!0,fog:!1,vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 v;uniform float t;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float a=n(vec2(v.x*26.,v.y*7.+t*1.6))*.6+n(vec2(v.x*60.,v.y*16.+t*3.))*.4;float e=smoothstep(0.,.08,v.x)*smoothstep(1.,.92,v.x);vec3 c=${u?"mix(vec3(1.2,.16,.02),vec3(3.2,1.5,.3),smoothstep(.35,.8,a))":"mix(vec3(.32,.62,.78),vec3(1.05,1.12,1.18),smoothstep(.3,.75,a))"};gl_FragColor=vec4(c,e*${u?"1.":"(.78+a*.3)"});
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});for(let[d,p]of u?[[-300,60],[270,80]]:[[-60,230]]){let _=l(m=>{for(let y=0;y<16;y++){let M=y/15*2-1;m.add(_s(100,150+K()*110,60),ne(Nt(u?"#3a2420":o?"#3f4650":"#6f8272"),.7+K()*.5),"rock",Q(d+Math.sign(M)*(p*.5+50)+M*320,110+K()*60,-690-K()*40))}});i.add(_);let g=new de(new On(p,360),h);g.position.set(d,176,-640),i.add(g)}n.push(d=>f.value=d)}if(c("isles"))for(let u=0;u<5;u++){let f=l(d=>{d.add(_s(70,60,60),"#8b6a44","rock",Q(0,-34,0)),d.add($t(74,13,64,28,12),"#74bf52","soft2"),d.add(If([[10,46,0,24],[-12,38,6,18]],34,10,["#5fae3a","#7fc850"]),{fn:()=>Nt("#5fae3a")},"soft2"),fi(d,[C(0,6,0),C(2,22,0),C(3,40,0)],4,2.4,"#6b4a2e")});f.position.set(-560+u*290,180+u%2*120,-700-u%3*160),i.add(f);let h=f.position.y;n.push(d=>f.position.y=h+Math.sin(d*.5+u)*9)}if(c("train")){let u=l(h=>{for(let d=0;d<6;d++){h.add(Zt(120,44,40,6),d%2?"#e8ecf2":"#3d7fd0","metal",Q(d*126,42,0));for(let p=0;p<5;p++)h.add(Zt(15,15,2,1),"#ffe2a0","glow",Q(d*126-44+p*22,48,20));h.add(Zt(120,5,41,1),"#e5483b","metal",Q(d*126,30,0))}});u.position.z=-470;let f=l(h=>{h.add(Zt(4e3,5,60,1),"#6b655a","rock",Q(0,14,-470));for(let d=0;d<20;d++)h.add(Zt(12,22,40,1),"#6b655a","rock",Q(-1900+d*200,3,-470))});i.add(u,f),n.push(h=>u.position.x=h*260%4600-2600)}if(c("ufo"))for(let u of[0,1]){let f=l(h=>{h.add($t(46,9,46,36,12),"#aab4c8","metal"),h.add(new dn(20,24,10,0,6.283,0,1.57),"#a8ffe0","gloss",Q(0,5,0));for(let d=0;d<12;d++)h.add($t(2.6,2.6,2.6,8,6),d%2?"#ffe14d":"#7dffb0","glow",Q(Math.cos(d*.5236)*42,-3,Math.sin(d*.5236)*42))});i.add(f),n.push(h=>{f.position.set(-240+u*470+Math.sin(h*.4+u*2)*80,250+Math.sin(h*.9+u)*16+u*40,-420),f.rotation.set(Math.sin(h*.7)*.12,h*.8,Math.cos(h*.6)*.12)})}if(c("balloon"))for(let u=0;u<6;u++){let f=["#e5483b","#ffd23f","#b47cff","#3fb8ff"][u%4],h=l(_=>{_.add($t(38,44,38,32,24),{fn:g=>Math.sin(Math.atan2(g.z,g.x)*6)>0?Nt(f):Nt("#fff4e4")},"cloth2",Q(0,60,0)),_.add(Zt(18,13,18,3),"#9a6a3a","wood",Q(0,-3,0));for(let g of[-1,1])_.add(Jt([C(g*8,3,0),C(g*22,28,0)],()=>[.5,.5],5),"#5a4030","wood")});i.add(h);let d=-700+u*260,p=-620-u%3*180;n.push(_=>h.position.set(d+Math.sin(_*.12+u)*40,(u*97+_*7)%560+40,p))}if(c("dino")){let u=l(h=>{let d={fn:p=>ne(Nt(o?"#3f5046":"#6a9a6e"),.7+.35*Math.sin(p.x*.12)*Math.sin(p.y*.1)+.15)};h.add($t(88,52,44,36,24),d,"soft2",Q(0,120,0));for(let[p,_]of[[-48,24],[-48,-24],[46,24],[46,-24]])h.add(Jt([C(p,110,_),C(p+3,56,_),C(p,-4,_)],g=>[20-g*6,20-g*6],14,C(1,0,0),10),d,"soft2");h.add(Jt([C(70,130,0),C(140,90,0),C(230,40,0)],p=>[30*(1-p)+1,28*(1-p)+1],14,C(0,0,1),20),d,"soft2")}),f=l(h=>{let d="#6a9a6e";h.add(Jt([C(20,-10,0),C(-22,60,0),C(-44,130,0),C(-86,164,0)],p=>[26-p*15,25-p*14],14,C(0,0,1),24),o?"#3f5046":d,"soft2"),h.add($t(27,14,15,20,14),o?"#3f5046":d,"soft2",Q(-104,166,0));for(let p of[-1,1])h.add($t(3.2,3.4,2),o?"#ff3a1c":"#1d2433",o?"glow":"gloss",Q(-104,174,p*12))});f.position.set(-66,140,0),u.add(f),u.position.set(250,0,-640),u.scale.setScalar(1.3),i.add(u),n.push(h=>{f.rotation.z=Math.sin(h*.5)*.1,f.rotation.y=Math.sin(h*.35)*.2})}if(c("fish")||c("rays")){let u=["#ff9a1a","#ffe14d","#ff7aa8","#5ac8ff"];for(let h=0;h<4;h++){let d=l(p=>{p.add($t(9,5.5,3,16,10),u[h],"soft2"),p.add(new Ne(5,8,4).rotateZ(-1.57).scale(1,1,.3),u[h],"soft2",Q(-11,0,0)),p.add($t(1,1,.6,8,6),"#101018","gloss",Q(5,1,2.6))});for(let p=0;p<7;p++){let _=d.clone();i.add(_);let g=(h+p)%2?1:-1,m=-120-(h*7+p)*61%420,y=60+(h*3+p*5)*37%230,M=20+p*4,v=p*170+h*60;_.scale.set(g,1,1),n.push(S=>{_.position.set(g*((S*M+v)%1300-650),y+Math.sin(S+p)*8,m),_.rotation.y=Math.sin(S*7+p)*.16})}}let f=new Yn({map:ba(),color:"#9fe0ff",transparent:!0,opacity:.13,blending:Zn,depthWrite:!1,fog:!1});for(let h=0;h<7;h++){let d=new de(new On(130,1100),f);d.position.set(-520+h*175,330,-260-h%3*90),d.rotation.z=.28,i.add(d),s.push(d),n.push(p=>{d.position.x=-520+h*175+Math.sin(p*.3+h)*30})}}if(c("bats")||c("bird")){let u=c("bats"),f=new Ae;f.setAttribute("position",new he([0,0,4,0,0,-4,12,2,-2,0,0,4,0,0,-4,-12,2,-2],3)),f.computeVertexNormals();let h=new Yn({color:u?"#0a0610":"#2a3040",side:We});for(let d=0;d<(u?16:9);d++){let p=new fe,_=new de(new Ae().setAttribute("position",new he([0,0,4,0,0,-3,13,0,-3,13,0,-3,5,0,1,0,0,4],3)),h),g=_.clone();g.scale.x=-1,p.add(_,g),p.scale.setScalar(u?1.5:1),i.add(p),n.push(m=>{let y=m*(u?.5:.22)+d*1.7;p.position.set((d*137+m*(u?70:46))%1700-850,210+Math.sin(y)*50+d*9,-380-Math.cos(y)*120),p.rotation.y=1.57;let M=Math.sin(m*(u?14:8)+d*2)*.7;_.rotation.z=M,g.rotation.z=-M})}}if(c("ghosts"))for(let u=0;u<5;u++){let f=l(h=>{let d=new Be(16,28);for(let p=0;p<16;p++)for(let _=0;_<=28;_++){let g=p/15,m=_/28*6.283,y=g>.55?Math.sqrt(Math.max(0,1-((g-.55)/.45)**2))*13:13+(.55-g)*13;d.set(p,_,Math.cos(m)*y*(g<.1?1+.12*Math.sin(m*7):1),g*52+(g<.1?Math.sin(m*7)*3:0),Math.sin(m)*y)}h.add(d.done().g,"#ffffff","soft2");for(let p of[-1,1])h.add($t(2.6,4,1.4),"#0c0814","gloss",Q(p*4.6,38,11.4));h.add($t(2.6,4.4,1.4),"#0c0814","gloss",Q(0,28,12.8))});f.children.forEach(h=>{h.castShadow=!1;let d=h.material.clone();d.transparent=!0,d.opacity=.5,h.userData.cls==="soft2"&&(d.emissive=Qe("#a8b8ff"),d.emissiveIntensity=.35),h.material=d}),i.add(f),n.push(h=>{f.position.set(-420+u*210+Math.sin(h*.35+u*2)*70,46+Math.sin(h*.9+u)*16+u%2*40,-170-u%3*80),f.rotation.y=Math.sin(h*.5+u)*.5})}if(c("fireworks")){let f=new Float32Array(1080),h=new Float32Array(360*3),d=new Ae;d.setAttribute("position",new Ee(f,3)),d.setAttribute("color",new Ee(h,3));let p=new Zs(d,new Ys({size:15,map:ba(),vertexColors:!0,transparent:!0,depthWrite:!1,blending:Zn,fog:!1}));p.frustumCulled=!1,i.add(p);let _=["#ff5a7a","#ffd23f","#6ad8ff","#b98aff"].map(Nt);n.push(g=>{for(let m=0;m<4;m++){let y=g*.55+m*.27,M=Math.floor(y),v=y-M,S=((M*73+m*191)%100/100-.5)*1100,E=330+(M*37+m*53)%100*2.2;for(let x=0;x<90;x++){let b=(m*90+x)*3,R=1-(x+.5)/45,w=x*2.39996,I=Math.sqrt(1-R*R),D=170*(1-Math.exp(-v*4)),U=Math.max(0,1-v*1.15)*2.6;f[b]=S+Math.cos(w)*I*D,f[b+1]=E+R*D-v*v*70,f[b+2]=-1e3+Math.sin(w)*I*D;let z=_[(M+m)%4];h[b]=z[0]*U,h[b+1]=z[1]*U,h[b+2]=z[2]*U}}d.attributes.position.needsUpdate=d.attributes.color.needsUpdate=!0})}if(c("neon"))for(let[u,f]of[[-260,"#ff3d8a"],[240,"#38d8ff"]]){let h=new Hi(f,6e4,520,2);h.position.set(u,90,-120),i.add(h)}if(c("flash")){let u=new wi("#cfe0ff",0);u.position.set(200,600,-300),i.add(u),n.push(f=>{let h=f*1%7.2;u.intensity=h<.08||h>.15&&h<.22?7:0})}}var Ln=128;function g1(){let[i,t]=Qn(Ln*4,Ln*2),e=jn(Ln,5,31,3,3),n=(a,o)=>{let l=t.createImageData(Ln,Ln);for(let c=0;c<Ln;c++)for(let u=0;u<Ln;u++){let f=(u+.5)/Ln*2-1,h=(c+.5)/Ln*2-1,d=se(o(f,h,Math.hypot(f,h),Math.atan2(h,f),e[c*Ln+u])),p=(c*Ln+u)*4;l.data[p]=l.data[p+1]=l.data[p+2]=255,l.data[p+3]=d*255}t.putImageData(l,a%4*Ln,(a>>2)*Ln)},s=a=>1-_e(.82,.98,a);n(0,(a,o,l)=>Math.pow(se(1-l),2.2)+.6*Math.pow(se(1-l*2.4),1.5)),n(1,(a,o,l,c)=>{let u=Math.pow(Math.abs(Math.cos(c*4+.3)),14)*.9+Math.pow(Math.abs(Math.cos(c*7+1.1)),20)*.6;return(se(1-l*2.1)*1.4+u*Math.pow(se(1-l),1.1)*1.3)*s(l)}),n(2,(a,o,l)=>(Math.exp(-(((l-.8)/.045)**2))+.35*Math.exp(-(((l-.72)/.12)**2)))*s(l)),n(3,(a,o,l,c,u)=>_e(.95,.2,l+(u-.5)*1.3)*(.5+u*.6)*s(l)),n(4,(a,o)=>Math.pow(se(1-Math.abs(o)),3)*Math.pow(se(1-Math.abs(a)),.7)),n(5,(a,o,l,c,u)=>{let f=(1-o)/2,h=(.62-Math.pow(f,1.4)*.6)*(1+(u-.5)*1.1);return _e(h,h*.15,Math.abs(a+(u-.5)*.35*f))*_e(0,.12,f)*_e(1,.72,f)}),n(6,(a,o)=>Math.abs(a)<.93&&Math.abs(o)<.93?.32+.6*_e(.78,.92,Math.max(Math.abs(a),Math.abs(o))):0),n(7,(a,o,l,c,u)=>l<.9?.35+.5*_e(.55,.88,l)+(u>.62?.2:0):0);let r=In(i,1);return r.wrapS=r.wrapT=vn,r.generateMipmaps=!1,r.minFilter=$e,r}var Ve=0,Ea=1,Dn=2,Oh=3,fr=4,Nf=5,x1=6,_1=7,Bh={},Uf=i=>Array.isArray(i)?i:Bh[i]?Bh[i]:Bh[i]=Nt(/^(#|rgb)/.test(i||"")?i:"#ffffff"),zh=class{constructor(t){this.n=t;let e=this.g=new Ae,n=(a,o)=>{let l=new Ee(new Float32Array(t*4*o),o);return l.setUsage(nr),e.setAttribute(a,l),l};this.p=n("position",3),this.u=n("uv",2),this.c=n("col",4),this.a=n("ad",1);let s=new Uint16Array(t*6);for(let a=0;a<t;a++)s.set([a*4,a*4+1,a*4+2,a*4,a*4+2,a*4+3],a*6);e.setIndex(new Ee(s,1));let r=new nn({uniforms:{m:{value:g1()}},transparent:!0,depthWrite:!1,side:We,blending:Wo,blendSrc:Xo,blendDst:ia,vertexShader:"attribute vec4 col;attribute float ad;varying vec2 v;varying vec4 c;varying float a;void main(){v=uv;c=col;a=ad;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D m;varying vec2 v;varying vec4 c;varying float a;void main(){float k=texture2D(m,v).a*c.a;if(k<.003)discard;gl_FragColor=vec4(c.rgb,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
gl_FragColor=vec4(gl_FragColor.rgb*k,k*(1.-a));}`});this.m=new de(e,r),this.m.frustumCulled=!1,this.m.renderOrder=20,this.R=C(),this.U=C(),this.k=0}begin(t){this.k=0,this.R.setFromMatrixColumn(t.matrixWorld,0),this.U.setFromMatrixColumn(t.matrixWorld,1)}put(t,e,n,s,r,a,o,l,c=1,u=1,f=1,h=0){if(this.k>=this.n||c<=0)return;let d=this.k++,p=this.R,_=this.U,g=Math.cos(a)*s/2,m=Math.sin(a)*s/2,y=-Math.sin(a)*r/2,M=Math.cos(a)*r/2,v,S,E,x,b,R;h?(v=g,S=0,E=-m,x=y,b=0,R=-M):(v=p.x*g+_.x*m,S=p.y*g+_.y*m,E=p.z*g+_.z*m,x=p.x*y+_.x*M,b=p.y*y+_.y*M,R=p.z*y+_.z*M),this.p.array.set([t-v-x,e-S-b,n-E-R,t+v-x,e+S-b,n+E-R,t+v+x,e+S+b,n+E+R,t-v+x,e-S+b,n-E+R],d*12);let w=o%4*.25,I=o>3?0:.5,D=.004;this.u.array.set([w+D,I+D,w+.25-D,I+D,w+.25-D,I+.5-D,w+D,I+.5-D],d*8);let[U,z,N]=Uf(l);for(let L=0;L<4;L++)this.c.array.set([U*u,z*u,N*u,c],(d*4+L)*4),this.a.array[d*4+L]=f}band(t,e,n,s,r,a){for(let o=0;o<n-1&&this.k<this.n;o++){let l=this.k++,c=t[o],u=e[o],f=e[o+1],h=t[o+1];this.p.array.set([c.x,c.y,c.z,u.x,u.y,u.z,f.x,f.y,f.z,h.x,h.y,h.z],l*12),this.u.array.set([.12,.52,.12,.75,.13,.75,.13,.52],l*8);let[d,p,_]=Uf(s);for(let g=0;g<4;g++){let m=(g<2?o:o+1)/(n-1);this.c.array.set([d*a,p*a,_*a,r*(1-m)*(1-m)*(g===0||g===3?.15:1)],(l*4+g)*4),this.a.array[l*4+g]=1}}}end(){this.g.setDrawRange(0,this.k*6);for(let t of[this.p,this.u,this.c,this.a])t.needsUpdate=!0}};function v1(i,t){let e=i.width/t,n=i.height/t,s=document.createElement("canvas");s.width=e,s.height=n;let r=s.getContext("2d",{willReadFrequently:!0});r.imageSmoothingEnabled=!1,r.drawImage(i,0,0,e,n);let a=r.getImageData(0,0,e,n),o=a.data,l=[],c=0,u=0,f=p=>o[p+3]>99&&Math.abs(o[p]-29)<26&&Math.abs(o[p+1]-36)<26&&Math.abs(o[p+2]-51)<26;for(let p=0;p<n;p++)for(let _=0;_<e;_++){let g=(p*e+_)*4;if(o[g+3]<99||(u++,!f(g)))continue;let m=(y,M)=>y<0||M<0||y>=e||M>=n||o[(M*e+y)*4+3]<99;(m(_-1,p)||m(_+1,p)||m(_,p-1)||m(_,p+1)||m(_-1,p-1)||m(_+1,p+1)||m(_+1,p-1)||m(_-1,p+1))&&(l.push(g),c++)}if(c<u*.8)for(let p of l)o[p+3]=0;let h=new Uint8ClampedArray(o);for(let p=1;p<n-1;p++)for(let _=1;_<e-1;_++){let g=(p*e+_)*4;if(o[g+3])continue;let m=0,y=0,M=0,v=0;for(let S of[-4,4,-e*4,e*4,-e*4-4,-e*4+4,e*4-4,e*4+4])o[g+S+3]&&(m+=o[g+S],y+=o[g+S+1],M+=o[g+S+2],v++);v&&(h[g]=m/v,h[g+1]=y/v,h[g+2]=M/v,h[g+3]=4)}a.data.set(h),r.putImageData(a,0,0);let d=i.getContext("2d");d.setTransform(1,0,0,1,0,0),d.clearRect(0,0,i.width,i.height),d.imageSmoothingEnabled=!0,d.imageSmoothingQuality="high",d.drawImage(s,0,0,i.width,i.height)}var y1=i=>{let t=/rotate\(p\.t\*([.\d]+)/.exec(i.toString());return t?+t[1]:0},kh=class{constructor(){this.g=new fe,this.pool={},this.used={}}geo(t,e,n,s,r,a,o,l={}){let c=document.createElement("canvas");c.width=e*a,c.height=n*a;let u=c.getContext("2d",{willReadFrequently:!0});u.imageSmoothingEnabled=!1,u.scale(a,a),u.translate(s,r),(0,GOLEM.onCanvas)(u,()=>o(u)),l.soft&&v1(c,a);let f=Wl(c,{cell:l.cell||4,th:l.th||2.6,scale:1/a,cx:s*a,cy:r*a});if(!f)return null;let h=new sn({map:f[1],alphaTest:.5,side:We,roughness:.35,metalness:.1,emissive:"#ffffff",emissiveMap:f[1],emissiveIntensity:l.em??.55});return[f[0],h]}begin(){for(let t in this.used)this.used[t]=0}get(t,e){let n=this.pool[t];if(!n){let a=e();n=this.pool[t]={r:a,l:[]}}if(!n.r)return null;let s=this.used[t]=(this.used[t]||0)+1,r=n.l[s-1];return r||(n.r.isObject3D?r=s===1?n.r:n.r.clone():(r=new de(n.r[0],n.r[1]),r.castShadow=!0),n.l.push(r),this.g.add(r)),r.visible=!0,r}pic(t,e,n,s,r,a,o){let l=GOLEM.PIC[t]||GOLEM.PIC.star,c="p"+t+(t==="orb"?o:"");this.sp==null&&(this.sp={}),this.sp[t]==null&&(this.sp[t]=y1(l));let u=this.get(c,()=>this.geo(c,40,40,20,20,6,()=>l({t:0,c:o}),{th:3.2,soft:1}));if(!u)return;u.position.set(e,n,s),u.scale.setScalar(r);let f=this.sp[t];return u.rotation.set(0,Math.sin(a*.09)*.7,-a*f),u}end(){for(let t in this.pool){let e=this.used[t]||0,n=this.pool[t].l;for(let s=e;s<n.length;s++)n[s].visible=!1}}},M1=()=>new nn({uniforms:{t:{value:0},c:{value:new zt},k:{value:1}},transparent:!0,depthWrite:!1,blending:Zn,side:li,vertexShader:"varying vec2 v;varying vec3 n,e;void main(){v=uv;n=normalize(normalMatrix*normal);vec4 p=modelViewMatrix*vec4(position,1.);e=normalize(-p.xyz);gl_Position=projectionMatrix*p;}",fragmentShader:`varying vec2 v;varying vec3 n,e;uniform float t,k;uniform vec3 c;float h(vec2 p){return fract(sin(dot(p,vec2(12.9,78.2)))*43758.5);}float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float w=N(vec2(v.y*34.-t*26.,v.x*7.))*.6+N(vec2(v.y*90.-t*60.,v.x*16.))*.4;float f=pow(abs(dot(n,e)),1.6);vec3 q=mix(c*1.25,vec3(1.5),smoothstep(.72,1.05,f*(.62+w*.62)));gl_FragColor=vec4(q*(f*.75+w*w*.8)*k*.62,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),S1=()=>new nn({uniforms:{t:{value:0},c:{value:new zt("#58d8ff")}},transparent:!0,depthWrite:!1,blending:Zn,vertexShader:"varying vec3 n,e,p;void main(){p=position;n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);e=normalize(-q.xyz);gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec3 n,e,p;uniform float t;uniform vec3 c;void main(){float f=pow(1.-abs(dot(n,e)),2.6);float h=smoothstep(.86,1.,abs(sin(p.y*.42+sin(p.x*.4)*1.2+t*2.)));gl_FragColor=vec4(c*(f*2.2+h*.3+.06),1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}),Ii=i=>i.x-GOLEM.AW/2,Ql=class{constructor(t,e){this.sc=t,this.q=new zh(1900),this.th=new kh,t.add(this.q.m,this.th.g),this.M=e,this.li=[0,1,2].map(()=>{let r=new Hi("#ffffff",0,420,1.7);return t.add(r),r});let n=new He(1,1,1,28,1,!0).rotateZ(Math.PI/2);this.bm=[0,1].map(()=>{let r=new de(n,M1());return r.visible=!1,r.renderOrder=21,t.add(r),r}),this.sh=[0,1,2,3].map(()=>{let r=new de(new dn(48,40,28),S1());return r.visible=!1,r.renderOrder=22,t.add(r),r});let s=new oi({color:"#bfeaff",transparent:!0,opacity:.42,roughness:.08,clearcoat:1,emissive:"#3aa0e0",emissiveIntensity:.25,flatShading:!0,depthWrite:!1});this.ice=[0,1,2,3].map(()=>{let r=new Ei(1,1),a=r.attributes.position;for(let l=0;l<a.count;l++){let c=C(a.getX(l),a.getY(l),a.getZ(l)),u=1+.1*Math.sin(c.x*9+c.y*5)+.08*Math.cos(c.z*11);a.setXYZ(l,c.x*u,c.y*u,c.z*u)}r.computeVertexNormals();let o=new de(r,s);return o.visible=!1,o.renderOrder=12,t.add(o),o}),this.tr=new Map,this.gol=null,this.zz=new WeakMap}warm(t){for(let e of[...this.bm,...this.sh,...this.ice])e.visible=t;t?(this.th.begin(),this.th.pic("star",0,0,0,1,0),this.th.pic("heart",0,0,0,1,0)):(this.th.begin(),this.th.end())}lights(t){this.li.forEach((e,n)=>e.visible=n<t),this.nl=t}light(t,e,n,s,r,a){let o=this.li[t%this.nl];a>o.userData.w&&(o.position.set(e,n,s),o.color.set(r),o.intensity=Math.min(a,42e3)*.3,o.userData.w=a)}dep(t){let e=this.zz.get(t);return e==null&&this.zz.set(t,e=(Math.random()-.5)*2),e}smoke(t,e,n,s,r,a,o){this.q.put(t,e,n,s,s,o,Oh,r,a,1,0)}frame(t,e,n){let s=this.q,r=this.th,a=GOLEM.NOW,o=this.lo;s.begin(t),r.begin();let l=1/Math.sqrt(1+GOLEM.G.fx.reduce((h,d)=>h+(d.k==="star"?1:0),0)*.7);for(let h of this.li)h.userData.w=0,h.intensity*=.6;this.nl||this.lights(3);for(let h of[...this.bm,...this.sh,...this.ice])h.visible=!1;let c=0,u=0,f=this.dark;GOLEM.G.f.forEach((h,d)=>{let p=n.get(h);if(!p||h.y>400)return;let _=Ii(h),g=e(h),m=h.y,y=h.big?h.w*1.25:h.w*1.6+8,M=1/(1+m*.012);if(s.put(_,.7,g,y*2.5,y*1.6,0,Ve,"#000000",.62*M,1,0,1),GOLEM.SET.hor&&!(m>120)){let v=(d*7+h.c.id.length)%9,S=y*1.5;s.put(_,.85,g,S*1.7,S*1.15,v,Oh,"#2a0206",.95,1,0,1),s.put(_-y*.1,.95,g+2,S*1.2,S*.75,v+2,Oh,"#7a0610",.95,1,0,1),s.put(_+y*.3,1,g+4,S*.5,S*.2,0,Ve,"#ff8a8a",.22,1,1,1);let E=h.big?2.6:1,x=h.big?h.h*.62:58;for(let b=0;b<(h.big?9:5);b++){let R=62+b*3,w=(a*1.05+b*23+v*11)%R,I=w/R,D=m+x*(1-I*I)*(.6+b%3*.2),U=_+Math.sin(b*2.4+v+Math.floor((a*1.05+b*23+v*11)/R))*y*.42,z=g+10+Math.cos(b*3.1)*7*E;D>2?s.put(U,D,z,2.1*E,(3+I*4)*E,0,_1,"#8c0814",.95,1,0):s.put(U,1.2,z,9*E,5*E,0,Dn,"#a30c18",.8,1,0,1),I>.93&&s.put(U,1.3,z,14*E*(I-.9)*10,8*E*(I-.9)*10,0,Dn,"#a30c18",.7,1,0,1)}}if(b1().ring&&h.hp>0){let v=h.ctl===GOLEM.CT[0]?"#ffcf1a":h.ctl===GOLEM.CT[1]?"#2a8cff":h.side===GOLEM.G.f[0].side?"#ffffff":"#ff2a2a",S=(h.w+15)*2.3;s.put(_,1.1,g,S,S*.72,a*.02,Dn,v,.95,1.7,1,1),s.put(_,.9,g,S*.9,S*.66,0,Ve,v,.22,1,1,1)}if(h.burst>0){for(let v=0;v<16;v++){let S=(a*1.5+v*23.7)%64/64,E=v*2.4,x=(1-S*.55)*(26+v%3*8);s.put(_+Math.sin(E+a*.05)*(17+S*5),m+4+S*96,g+Math.cos(E+a*.05)*13,x,x*1.7,Math.sin(v+a*.1)*.25,Nf,v%3?"#ff2c08":"#ffa020",.34*(1-S)*(Math.cos(E+a*.05)>0?.55:1),1.5,1)}s.put(_,m+50,g-14,130,170,0,Ve,"#ff1c06",.16+.05*Math.sin(a*.3),1.3,1),s.put(_,1.4,g,120,84,-a*.05,Dn,"#ff4a1a",.8,2,1,1),this.light(0,_,m+60,g+46,"#ff4418",34e3)}if(h.shd>0&&c<4){let v=this.sh[c++];v.visible=!0,v.position.set(_,m+46,g),v.scale.setScalar(1+Math.sin(a*.3)*.02),v.material.uniforms.t.value=a*.03}if(h.frz&&h.st==="hit"&&u<4){let v=this.ice[u++];v.visible=!0;let S=h.big?h.h*1.1:98;v.position.set(_,S*.46+m,g),v.scale.set(h.big?h.w*1.2:31,S*.56,h.big?h.w:27)}if(h.st==="hit"&&h.big&&!h.frz)for(let v=0;v<4;v++){let S=a*.09+v*1.571,E=r.pic("star",_+Math.cos(S)*h.w*.8,h.h+8,g+Math.sin(S)*h.w*.6,1.8,a)}if(h.big&&h.st==="bs"&&h.mv&&h.mv.k==="sweep"&&h.t<(0,GOLEM.WU)()&&a%8<5){let v=h.w+175;s.put(_+h.face*v/2,1.6,g,v,52,0,x1,"#ff1a10",.8,1.6,1,1)}this.swoosh(h,p)});for(let h of this.tr.keys())GOLEM.G.f.includes(h)||this.tr.delete(h);for(let h of GOLEM.G.fx){if(h.t<0||h.k==="txt")continue;let d=Ii(h),p=h.t/h.l;if(h.k==="dot"){let _=this.dep(h)*24+(h.y<9?this.dep(h)*8:4),g=h.r||2;if(/^#(c9|d9|b|e[0-9a-f]d|a)/i.test(h.c)&&h.y<14&&!h.al&&!h.g)this.smoke(d,h.y+5,_,14+p*22,h.c,.35*(1-p),this.dep(h)*3);else{let y=Math.hypot(h.vx||0,h.vy||0);s.put(d,h.y,_,(4+g*1.7)*(1+y*.35),(4+g*1.4)*(1-p*.5),Math.atan2(h.vy||0,h.vx||.01),y>1?fr:Ve,h.c,(h.al||1)*(1-p*p),2.6,1)}}else if(h.k==="star"){let _=Math.min(46,h.r*(h.t<3?.9+h.t*.2:1.55-p*.4)),g=(1-p*p)*l;s.put(d,h.y,30,_*2.6,_*2.6,h.a,Ea,h.c,g*.9,1.7,1),s.put(d,h.y,31,_*1.3,_*1.3,-h.a,Ea,"#ffffff",g*.8,1.5,1),s.put(d,h.y,29,_*3.4,_*3.4,0,Ve,h.c,g*.22,1,1),s.put(d,h.y,30,_*(2+p*5),_*(2+p*5),0,Dn,"#fff2d0",(1-p)*.7,1.4,1),this.light(1,d,h.y,40,h.c,h.r*2600*g)}else if(h.k==="ring"){let _=h.r*Math.sqrt(p)*2.2;if(s.put(d,h.y,8,_,_*.9,0,Dn,h.c,1-p,2.2,1),h.y<70&&s.put(d,1.5,8,_*1.25,_*1.1,0,Dn,h.c,(1-p)*.8,1.7,1,1),h.r>80)for(let g=0;g<7;g++){let m=g*.9+h.r;this.smoke(d+Math.cos(m)*_*.42,10+Math.sin(g*2)*5+p*18,Math.sin(m)*_*.25,26+p*50,f?"#6a6478":"#b8ab98",.38*(1-p),m+p)}}else if(h.k==="after"){let _=h.f,g=0,m=_.y+46;s.put(_.x-GOLEM.AW/2,m,g-6,62,120,0,Ve,h.c,.34*(1-p),1.5,1),s.put(_.x-GOLEM.AW/2-_.face*20,m+6,g-4,130,16,0,fr,h.c,.5*(1-p),1.9,1),s.put(_.x-GOLEM.AW/2-_.face*26,m-16,g-2,110,9,0,fr,"#ffffff",.35*(1-p),1.6,1)}else h.k==="pic"&&r.pic(h.d,d,h.y,20+this.dep(h)*8,h.r/8*(1-Math.max(0,p-.7)*3.2+.01)*1.2,h.t)}for(let h of GOLEM.G.shots)this.shot(h,s,r,a);for(let h of GOLEM.G.pil)this.pillar(h,s,r,a);GOLEM.G.beams.slice(0,2).forEach((h,d)=>{let p=h.own,_=Math.min(1,h.t/5)*Math.min(1,(h.l-h.t)/6),g=h.z||1,m=this.bm[d],y=Ii(p)+p.face*(p.w+16),M=p.y+(p.c.golem?72:58),v=e(p),S=900,E=(13+Math.sin(a*.9)*1.4)*g*Math.max(.02,_);m.visible=!0,m.position.set(y+p.face*S/2,M,v),m.scale.set(S,E,E),m.material.uniforms.t.value=-a*.02*p.face,m.material.uniforms.c.value.set(h.c),m.material.uniforms.k.value=_;let x=60*Math.sqrt(g)*_;s.put(y,M,v+6,x*2,x*2,0,Ve,h.c,.6,1.5,1),s.put(y,M,v+8,x*1.3,x*1.3,a*.2,Ea,h.c,.6,1.6,1);for(let b=0;b<4;b++){let R=(a*2+b*18)%60/60;s.put(y+p.face*R*420,M,v,E*4,E*4,0,Dn,h.c,.3*_*(1-R),1.4,1)}s.put(y+p.face*200,1.6,v,520,E*7,0,Ve,h.c,.5*_,1.4,1,1),this.light(0,y+p.face*70,M+8,v+50,h.c,6e4*_*g)});for(let h of GOLEM.G.drops){let d=Ii(h),p=Math.min(1,h.t/h.w),_=130*p;s.put(d,1.5,0,_,_*.8,a*.03,Dn,"#ff2214",.7+.3*(a%8<4),2.2,1,1),s.put(d,1.2,0,_*.9,_*.72,0,Ve,"#ff2214",.45,1.3,1,1);let g=Math.max(0,(h.t-h.w+13)/13),m=h.t>=h.w?26:26+(1-g*g)*330;h.t>h.w-13&&(r.pic(h.d,d,m,0,4.6,a),s.put(d,m+60,0,40,150,0,fr,h.own.c.c,0,1,1),s.put(d,m+70,-4,60,170,0,Ve,h.own.c.c,.5,1.5,1))}for(let h of GOLEM.G.met)if(h.u==="meteor"){let d=Ii(h);r.pic(h.d,d,h.y,0,h.r/8,h.t*.6);for(let p=0;p<12;p++){let _=(a*2.2+p*9)%50/50;s.put(d+Math.sin(p*2.4)*h.r*.7*(1-_*.5),h.y+_*h.r*3.2,-8+Math.cos(p)*10,h.r*(1.7-_),h.r*(2.4-_),0,Nf,p%2?"#ff4a10":"#ffc030",.7*(1-_),2,1)}s.put(d,h.y,-20,h.r*5,h.r*5,0,Ve,"#ff6a1a",.35,1.3,1),s.put(d,1.6,0,h.r*5,h.r*4,0,Ve,"#ff5a1a",.6*se(1-h.y/500),1.6,1,1),this.light(0,d,Math.max(40,h.y*.6),40,"#ff7a2a",9e4)}else{let d=(0,GOLEM.foe)(h.own),p=Ii(d),_=d.y+48;for(let g=0;g<12;g++){let m=g*.5236+h.t*.13,y=Math.cos(m)*h.r,M=Math.sin(m)*h.r*.8;r.pic(h.d,p+y,_+Math.sin(m*2+h.t*.05)*26,M,2,a+g*9),s.put(p+y,_+Math.sin(m*2+h.t*.05)*26,M,56,56,0,Ve,h.c,.5,1.6,1)}s.put(p,_,-30,h.r*4+60,h.r*4+60,h.t*.05,Ea,h.c,.2+h.t*.003,1.3,1),s.put(p,_,-28,h.r*2.4,h.r*2.4,0,Dn,h.c,.8,2.2,1),this.light(0,p,_,60,h.c,5e4)}if(GOLEM.G.ally){this.gol||(this.gol=new ur(this.M),this.sc.add(this.gol.g),this.gol.g.scale.setScalar(.94));let h=GOLEM.G.ally;this.gol.g.visible=!0,this.gol.pose({fa:h.t>46&&h.t%22<11?-1.7:-2.6,na:h.t>46?-.3:2.6,mad:1}),this.gol.g.position.set(Ii(h),h.y,-10),this.gol.g.scale.x=.94*h.face}else this.gol&&(this.gol.g.visible=!1);s.end(),r.end()}swoosh(t,e){let n=this.tr.get(t),s=(t.st==="atk"||t.st==="sp"||t.st==="su")&&e.tip;if(n||this.tr.set(t,n={a:[],k:0}),s&&GOLEM.G.stop<=0){let r=e.tip();if(r){let a=t.big?t.h/90:1,o=r.clone();o.y+=0,n.a.unshift(o),n.a.length>9&&n.a.pop(),n.c=t.burst>0?"#ff5a1a":t.st==="atk"?"#cfe8ff":t.c.c,n.s=a,n.k=1}}else n.a.pop(),n.k*=.8;if(n.a.length>2){let r=[],a=[],o=n.a.length;for(let c=0;c<o;c++){let u=n.a[c],f=n.a[Math.min(o-1,c+1)],h=n.a[Math.max(0,c-1)],d=h.x-f.x,p=h.y-f.y,_=Math.hypot(d,p)||1,g=9*n.s*(1-c/o);r.push(C(u.x+p/_*g,u.y-d/_*g,u.z)),a.push(C(u.x-p/_*g,u.y+d/_*g,u.z))}let l=n.a[0].distanceTo(n.a[o-1]);l>16&&this.q.band(r,a,o,n.c,.75*n.k*se(l/50),1.8)}}shot(t,e,n,s){let r=Ii(t),a=t.y+(t.y>24?9:3),o=t.r/8,l=t.c||t.own&&t.own.c.c||"#ffffff",c=Math.sign(t.vx||1),u=0;if(t.d==="beast"){let d=Math.floor(t.t/5)%2,p=n.get("beast"+d,()=>n.geo("b",44,28,22,27,8,()=>{w1(d)},{th:5,em:.2,soft:1}));p&&(p.scale.setScalar(2.9),p.scale.x*=-1*-c,p.position.set(r,Math.abs(Math.sin(t.t*.4))*5,u),p.rotation.y=0);for(let _=0;_<4;_++)this.smoke(r-c*(30+_*18),8+_*3,u,24+_*8,"#b0a494",.3-_*.06,_+t.t*.1);return}if(t.d==="mini"){let d="m"+t.ch.id,p=n.get(d,()=>{let _=E1(t.ch);return n.geo(d,_.width+4,_.height+4,(_.width+4)/2,_.height+2,3,g=>g.drawImage(_,-_.width/2,-_.height),{th:4,cell:3,em:.25})});p&&(p.scale.setScalar(1.4),p.scale.x*=c,p.position.set(r,Math.abs(Math.sin(t.t*.5))*8,u),p.rotation.z=Math.sin(t.t*.5)*.14),this.smoke(r-c*22,7,u,24,"#b0a494",.3,t.t*.2),e.put(r-c*30,30,u-3,90,14,0,fr,l,.6,1.8,1);return}if(t.d==="word"){let d="w"+t.word,p=n.get(d,()=>{let _=t.word.length*30+16;return n.geo(d,_,46,_/2,23,4,g=>{g.font='30px "Black Han Sans",sans-serif',g.textAlign="center",g.textBaseline="middle",g.lineJoin="round",g.strokeStyle="#ffffff",g.lineWidth=7,g.strokeText(t.word,0,0),g.fillStyle="#ff4040",g.fillText(t.word,0,0)},{th:4,em:.6})});p&&(p.scale.setScalar(t.r*1.35/24),p.position.set(r,a,u+4),p.rotation.y=-c*.22);for(let _=0;_<4;_++){let g=(t.t*3+_*11)%44/44;e.put(r-c*g*50,a,u-4,t.r*(2.6-g),t.r*(2.6-g),0,Dn,"#ffb0a0",.6*(1-g),1.6,1)}return}if(t.d==="wave"){for(let d=0;d<5;d++){let p=16+(t.t+d*3)%7*4,_=n.get("rk",()=>{let g=new Ne(6,1,5).toNonIndexed();return g.translate(0,.5,0),[g,new sn({color:"#8d7a66",roughness:.9,flatShading:!0})]});_.position.set(r-20+d*9,-1,u+(d%2?6:-5)),_.scale.set(1,p,1),_.rotation.set(0,d*2,(d-2)*-.16)}e.put(r,12,u+4,80,46,0,Ve,"#ffb060",.5,1.4,1);for(let d=0;d<3;d++)this.smoke(r-c*(14+d*16),10+d*4,u+6,30+d*9,"#a89880",.42-d*.1,d+t.t*.1);return}let f=n.pic(t.d,r,a,u,o*1.2,t.t,t.c);f&&c<0&&(f.scale.x*=-1);let h=t.r*2;e.put(r,a,u-5,h*3.4,h*3.4,0,Ve,l,.75,1.7,1),e.put(r,a,u-6,h*2.6,h*2.6,t.t*.12,Ea,l,.45,1.6,1);for(let d=1;d<6;d++)e.put(r-(t.vx||0)*d*2.1,a-(t.vy||0)*d*2,u-6,h*(2-d*.26),h*(2-d*.26),0,Ve,l,.42-d*.06,1.8,1);Math.abs(t.vx||0)>2&&e.put(r-c*h*1.7,a,u-6,h*4.4,h*.8,0,fr,"#ffffff",.5,1.6,1),a<120&&e.put(r,1.4,u,h*4,h*2.6,0,Ve,l,.35*(1-a/120),1.3,1,1),this.light(2,r,a+6,u+34,l,11e3+t.r*900)}pillar(t,e,n,s){let r=Ii(t),a=t.t,o={pencil:"#ffd23f",ice:"#8fdcff",heart:"#ff6a9a",orange:"#ff9a1a",curl:"#c98a4a",flower:"#ff8fc0"}[t.d]||t.c||"#7adf5a";if(a<16){e.put(r,1.6,0,40+a*2,30+a*1.5,a*.1,Dn,o,.9,2.2,1,1),e.put(r,30,0,20,80,0,Ve,o,.3+.02*a,1.4,1);return}let l=Math.min(1,(a-16)/5)*(a>40?Math.max(0,1-(a-40)/8):1);if(!(l<=0)){if(t.d==="pencil"){let c=n.get("pen",()=>{let u=new re;return u.add(new He(11,11,80,6).toNonIndexed(),"#ffc21a","gloss",Q(0,38,0)),u.add(new He(4,11,16,18),"#f0c89a","soft",Q(0,86,0)),u.add(new He(.3,4.1,7,14),"#20242e","soft",Q(0,97.4,0)),u.meshes(this.M,new fe)});c.position.set(r,-98*(1-l),0),c.rotation.y=a*.2}else if(t.d==="ice")n.get("icp",()=>{let u=new re;Ye(8);for(let f=0;f<9;f++){let h=f*.7,d=f?9:0,p=f?34+K()*34:94;u.add(new Ne(f?6:11,p,6).toNonIndexed(),ne(Nt("#a8e4ff"),.75+K()*.4),"gloss",Q(Math.cos(h)*d,p/2-2,Math.sin(h)*d,Math.sin(h)*.32,0,-Math.cos(h)*.32))}return u.meshes(this.M,new fe)}).position.set(r,-96*(1-l),0);else{let c=t.d==="flower"?"petal":t.d,u=88*l;e.put(r,u/2,-3,26,u*1.15,0,Ve,o,.8,2,1),e.put(r,u/2,-2,9,u*1.1,0,Ve,"#ffffff",.7,1.8,1);for(let f=0;f<7;f++){let h=a*.22+f*1.1,d=(f*13+a*2.4)%92*l;n.pic(c,r+Math.cos(h)*13,d,Math.sin(h)*13,1.2,s+f*9)}}e.put(r,1.6,0,96,66,a*.05,Dn,o,.8,2,1,1),e.put(r,40,-10,110,150,0,Ve,o,.35*l,1.3,1);for(let c=0;c<4;c++)this.smoke(r+Math.cos(c*1.6)*24,8,Math.sin(c*1.6)*18,26,"#a89880",.3*l,c+a*.05);this.light(2,r,46,46,o,26e3*l)}}},b1=()=>({ring:GOLEM.MATCH&&(GOLEM.NET.on||GOLEM.MATCH.two||GOLEM.MATCH.mode==="co")}),E1=i=>GOLEM.build(i,0).mini,w1=i=>GOLEM.drawBeast(0,0,1,1,i);pe.tonemapping_pars_fragment=pe.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }","vec3 CustomToneMapping(vec3 c){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);vec3 x=a*(c*toneMappingExposure*1.32);x=(x*(x+.0245786)-.000090537)/(x*(.983729*x+.4329510)+.238081);x=clamp(b*x,0.,1.);float l=dot(x,vec3(.3,.59,.11));x=max(mix(vec3(l),x,1.12),vec3(0.));return x*mix(vec3(1.),smoothstep(vec3(-.08),vec3(.55),x),.3);}");var Hh=27,Ff=Math.PI/180;function T1(i,t){let e=new Set;i.traverse(n=>{if(n.isMesh)for(let s of[].concat(n.material)){if(e.has(s)||!s.isMeshStandardMaterial||s.userData.trim)continue;e.add(s),s.userData.trim=1;let r=s.onBeforeCompile,a=/emissivemap/.test(r.toString());s.onBeforeCompile=(o,l)=>{a&&r(o,l),Object.assign(o.uniforms,t),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 rimC,flC;uniform float flA;`).replace("#include <opaque_fragment>",`{float rf=pow(1.-saturate(dot(normalize(normal),normalize(vViewPosition))),3.2);outgoingLight+=rimC*rf;outgoingLight=mix(outgoingLight,flC,flA*(.35+.65*rf));}
#include <opaque_fragment>`)},s.customProgramCacheKey=()=>a?"trim-g":"trim",s.needsUpdate=!0}})}var tc=class{constructor(t,e){this.key=Gh(t),this.M=Ph(e>2),Lh(this.M.glow);let n=t.c,s=!1;this.U={rimC:{value:new zt},flC:{value:new zt(3,3,3)},flA:{value:0}},this.w=new fe,this.h=n.golem?new ur(this.M):n.al?new Kl(n,this.M):n.hv?Af(n,this.M):wf(n,this.M,!1,t.v%10),this.w.add(this.h.g),T1(this.h.g,this.U),this.w.traverse(r=>{r.isMesh&&(r.frustumCulled=!1,r.renderOrder=-2)}),this.t0=0,this.bq=null,this.hum=!!this.h.head&&!!this.h.head.mood||!n.golem&&!n.al,this.tip0=C()}dispose(){this.h.g.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(t.material.map&&t.material.map.dispose(),t.material.dispose())})}},Gh=i=>i.c.id+"|"+i.v%10+"|"+(GOLEM.SET.hor?1:0),Of=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Bf={wind:[28,0,-7,0,0,-26,86,-30,80,14,0,-13,0],swing:[24,3,9,0,0,52,34,44,30,17,0,-14,0]},Vh=class{constructor(t){let e=this.r=new Ol({canvas:t,antialias:!0,powerPreference:"high-performance",alpha:!1,stencil:!1});e.shadowMap.enabled=!0,e.shadowMap.type=hs,e.toneMapping=Bn,e.info.autoReset=!0,this.sc=new Ws,this.cam=new en(Hh,1.6,14,9e3),this.act=new Map,this.mir=new jl;let n=e.getContext(),s=n.getExtension("WEBGL_debug_renderer_info"),r=s?n.getParameter(s.UNMASKED_RENDERER_WEBGL):"";this.soft=/swiftshader|llvmpipe|software/i.test(r);let a=matchMedia("(pointer:coarse)").matches;this.ph=a,this.hi=a?1:/intel/i.test(r)&&!/arc/i.test(r)?/iris|xe/i.test(r)?2:1:3,this.scale=1;let o=GOLEM.LS.get("ironG3Q",null);o&&o.ph===a&&Date.now()-o.t<26e7&&o.hi<=this.hi&&(this.hi=o.hi,this.scale=o.sc),this.n=0,this.pre=new Map,this.ft=[],this.FM=Ph(!1),Lh(this.FM.glow),this.fx=new Ql(this.sc,this.FM),this.pm=new sr(e),this.p={x:0,y:58,d:420,yaw:0,h:20,fx:0},this.w=this.hgt=0,this.build()}build(){this.r.toneMapping=sa,this.fx.lights([1,1,2,3][this.hi]),this.w=0}size(t,e){let n=devicePixelRatio||1,s=Math.max(Math.min(n,this.ph?1.6:1),Math.min(n,this.ph?[2,2.5,2.5,2.5][this.hi]:[1.25,1.5,1.5,2][this.hi])*this.scale);t===this.w&&e===this.hgt&&s===this.dp||(this.w=t,this.hgt=e,this.dp=s,this.r.setPixelRatio(s),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.mir.size(Math.round(t*s*.5),Math.round(e*s*.5)))}stage(){let t=GOLEM.G.stage+"|"+(GOLEM.SET.hor?1:0)+"|"+(GOLEM.MATCH.boss?1:0)+"|"+this.hi;if(t===this.sk)return;this.sk=t;let e=this.sc;this.s&&(e.remove(this.s.g),this.s.g.traverse(o=>{o.isInstancedMesh&&o.dispose(),o.geometry&&o.geometry.dispose(),o.material&&o.material.emissiveMap&&o.material.emissiveMap.dispose()}),this.s.key.shadow.map&&this.s.key.shadow.map.dispose());let n=this.s=Df(GOLEM.G.stage,GOLEM.stageOf(GOLEM.G.stage),!!GOLEM.MATCH.boss,this.hi,this.mir);e.fog=n.fog,e.add(n.g);let s=new Ws,r=n.sky.clone(),a=new de(new os(4e3,32).rotateX(-1.5708),new Yn({color:n.g.userData.floor.material.emissiveMap?"#7a2a10":new zt(GOLEM.stageOf(GOLEM.G.stage).top).lerp(new zt("#77706a"),.6).multiplyScalar(.45)}));r.position.set(0,0,0),a.position.y=-60,r.material=r.material.clone();for(let o of["a","b"]){let l=r.material.uniforms[o].value,c=l.r*.3+l.g*.59+l.b*.11;l.lerp(new zt(c,c,c),.5)}s.add(r,a),this.env&&this.env.dispose(),this.env=this.pm.fromScene(s,.03,1,9e3),e.environment=this.env.texture,e.environmentIntensity=GOLEM.SET.hor?.85:.72,this.fx.dark=n.exp>1,this.fx.lo=this.hi<1,this.cold=1}actor(t){let e=this.act.get(t),n=Gh(t),s=this.hi>2;if(!e||e.key!==n||e.hi!==s){e&&(this.sc.remove(e.w),e.dispose());for(let[r,a]of this.act)if(!GOLEM.G.f.includes(r)&&a.key===n&&a.hi===s)return this.act.delete(r),e=a,this.act.set(t,e),this.sc.add(e.w),e;e=this.pre.get(n),e&&e.hi===s?this.pre.delete(n):(e=new tc(t,this.hi),e.hi=s),this.act.set(t,e),this.sc.add(e.w)}return e}ready(){let t=[];if(GOLEM.MATCH.slots)for(let e of GOLEM.MATCH.slots)t.push(e.ids[e.i+1]);else for(let e of[0,1])t.push(GOLEM.MATCH.teams[e][GOLEM.MATCH.i[e]+1]);for(let e of t){if(!e)continue;let n={c:GOLEM.byId(e),v:0},s=Gh(n);if(this.pre.has(s))continue;let r=new tc(n,this.hi);if(r.hi=this.hi>2,this.pre.set(s,r),this.pre.size>4){let a=this.pre.keys().next().value;this.pre.get(a).dispose(),this.pre.delete(a)}return}}zOf(t){if(t.big)return-30;if(t.extra)return-20;let e=GOLEM.G.f.filter(s=>s.side===t.side&&!s.extra),n=e.indexOf(t);return e.length>1?n?-26:10:0}fighter(t){let e=this.actor(t),n=t.c,s=e.h,r=t.t,a=e.U,o=this.shot,l=o&&o.f===t,c=t.x-GOLEM.AW/2,u=t.y+(t.hop||0),f=t.face;if(e.w.visible=t.y<420,!e.w.visible)return e;let h=t.fl>0?Math.min(1,t.fl/5):0;a.flA.value=h*.42;let d=t.burst>0||t.red;if(d){let g=.75+.25*Math.sin(GOLEM.NOW*.3);a.rimC.value.setRGB(1.5*g,.16*g,.03)}else if(l)a.rimC.value.set(n.c).multiplyScalar(.5);else{let g=this.s.exp>1;a.rimC.value.setRGB(g?.12:.03,g?.13:.03,g?.22:.03)}let p=t.st,_=p==="hit"||p==="fall"||p==="held"||p==="down"||p==="ko"||p==="bdie";if(p==="hit"&&GOLEM.G.stop>0&&(c+=GOLEM.NOW%2?2:-2),t.big||n.hv){let g=t.mv&&p==="bs"?t.mv.k:"",m=t.big?(0,GOLEM.WU)():0,y=r-m,M=p==="bs"&&y<0,v=["atk","sp","su"].includes(p),S=g&&y>-12||p==="win"||p==="intro"||p==="bdie"||v&&!t.big,E=p==="walk"||g==="charge",x=0;p==="bdie"||p==="ko"||p==="down"?x=-Math.min(1.45,Math.max(0,r-(t.big?24:0))*.05):p==="hit"?x=-.1+Math.sin(GOLEM.NOW*.2)*.05:t.rot&&!t.big&&(x=t.rot);let b=t.big?t.h/(n.al?112:s.height()+6):1;if(M&&(c+=r%4<2?1.5:-1.5),n.al)s.pose({a:GOLEM.NOW*(g==="charge"?2.4:1),arm:M?-1:g&&!["charge","leap"].includes(g)?1:p==="win"||p==="intro"?-1:v?1:0,roar:S,walk:E,quad:g==="charge"||n.id==="al1"&&p==="walk"||n.id==="al5"&&t.red}),s.g.rotation.y=-.42*f*0,e.w.rotation.set(0,f>0?-.45:.45,0),s.g.rotation.z=-x;else{let R=GOLEM.PO.idle;t.big?R=M?Bf.wind:g==="charge"?GOLEM.PO.idle:g==="roar"?GOLEM.PO.win:g?Bf.swing:p==="hit"?GOLEM.PO.hit:p==="win"||p==="intro"?GOLEM.PO.win:GOLEM.PO.idle:R=t.r||t.q,!t.big&&n.hv&&(R=p==="atk"||p==="sp"?r<(t.mv&&t.mv.st||6)?GOLEM.PO.wind:GOLEM.PO.p3:t.q),e.bq=e.bq?Of(e.bq,R,.22):[...R];let w=[...e.bq];if(E){let I=GOLEM.NOW*(g==="charge"?.42:.16);w[9]=Math.cos(I)*17,w[10]=Math.max(0,-Math.sin(I)*10),w[11]=-Math.cos(I)*17,w[12]=Math.max(0,Math.sin(I)*10),w[0]+=Math.abs(Math.sin(I))*2,w[5]+=Math.sin(I)*8,w[7]-=Math.sin(I)*8}else p==="idle"&&(w[0]+=Math.sin(GOLEM.NOW*.07)*1.2,w[6]+=Math.sin(GOLEM.NOW*.07)*2);s.pose(w,{rot:x,mood:_?"hurt":S||t.big?"shout":"n",yaw:40,time:GOLEM.NOW,br:Math.sin(GOLEM.NOW*.07)*.03}),e.w.rotation.set(0,0,0)}e.w.position.set(c,Math.max(0,u),this.zOf(t)),e.w.scale.set(b*f,b,b),e.sc=b}else if(n.golem){let g=l?{...t.g,fa:-2.4,na:2.4,mad:1}:t.g;s.pose(g,{yaw:34}),e.w.position.set(c,u,this.zOf(t)),e.w.scale.set(f*.94,.94,.94),e.sc=.94}else{let g=t.r||t.q,m={rot:t.rot,time:GOLEM.NOW,vx:t.vx*f,up:t.y>0?1:0,br:Math.sin(GOLEM.NOW*.08+t.side*2)*.02,mood:_?"hurt":p==="win"?"smile":["atk","sp","su","thr","bst"].includes(p)||d?"shout":"n",blink:GOLEM.NOW%190<7};if(p==="sp"&&t.mv.k==="spin"&&!t.mv.ball&&r>=(t.mv.st||5)&&(m.spin=r*.62),l){let y=_e(0,1,o.k);g=Of(GOLEM.PO.wind,o.u?GOLEM.PO.win:GOLEM.PO.cast,_e(.25,.6,o.k)),m.mood="shout",m.yaw=54,m.rot=0,m.look=[.2,.05]}else p==="win"&&(m.yaw=70);s.pose(g,m),e.w.position.set(c,u,this.zOf(t)),e.w.scale.set(f,1,1),e.sc=1}return e}tip(t,e){let n=e.h;if(!e.hum||!n.hands)return null;let s=t.mv,r=s&&(s.k==="slide"||s.k==="flip"||s.k==="dive"||s.id&&s.id.includes("k")||s.k==="spin"),a=null,o=-1e9;for(let l of r?n.feet:n.hands){let c=l.getWorldPosition(C()),u=(c.x-(t.x-GOLEM.AW/2))*t.face+(r?c.y*.6:0);u>o&&(o=u,a=c)}return a}film(t){let e=GOLEM.G.f.filter(w=>!w.extra&&w.y<420),n=this.p,s=this.cam.aspect,r=GOLEM.MATCH.boss,a=e.filter(w=>w.hp>0||GOLEM.G.ph!=="fight").map(w=>w.x-GOLEM.AW/2),o=Math.min(...a),l=Math.max(...a),c=l-o,u=e.find(w=>w.big),f=Math.max(...e.filter(w=>!w.big||w.y<200).map(w=>w.y+(w.big?w.h:96))),h=Math.max(r?250:150,(c+(r?s<1?170:250:GOLEM.MATCH.mode==="co"?s<1?105:190:s<1?100:128))/s,f*(r?1.36:1.22)+26);h=Math.min(h,GOLEM.GH*1.12);let d={x:(o+l)/2,vh:h,yaw:Math.sin(GOLEM.NOW*.004)*.05-(o+l)*35e-5,h:r?.16:.13,fy:.19,f:.09},p=.09,_=GOLEM.AW/2+10-h*s*.5;_>0&&(d.x=se(d.x,-_,_));let g=this.shot=GOLEM.G.cut?{f:GOLEM.G.cut.f,u:GOLEM.G.cut.u,k:1-GOLEM.G.cut.t/(GOLEM.G.cut.u?84:54)}:null,m=null;if(g){let w=g.f,I=w.face,D=w.big?w.h/100:w.c.golem?1.35:1,U=_e(0,1,g.k);d={x:w.x-GOLEM.AW/2+I*4*D,vh:Ot(150,g.u?114:102,Math.min(1,g.k*2.6))*D,yaw:I*Ot(g.u?1.25:.95,.32,U),h:Ot(-.12,.03,U)},m=(w.y+Ot(48,g.u?60:63,U)*1)*D,p=GOLEM.NOW-(this.cutAt||0)>1&&!this.was?1:.3}else if(GOLEM.G.ph==="intro"&&GOLEM.G.pt<66){let w=_e(0,62,GOLEM.G.pt);d.yaw=Ot(-.85,0,w),d.vh=Ot(h*.72,h,w),d.h=Ot(.02,d.h,w),p=GOLEM.G.pt<3?1:.3}else if(GOLEM.G.ph==="end"&&GOLEM.G.w>=0){let w=GOLEM.G.f.find(I=>I.side===GOLEM.G.w&&I.hp>0&&!I.extra);if(GOLEM.G.pt>=66&&w){let I=_e(66,150,GOLEM.G.pt),D=w.big?w.h/100:w.c.golem?1.3:1;d={x:w.x-GOLEM.AW/2,vh:Ot(150,118,I)*D,yaw:w.face*Ot(.75,.2,I),h:.02},m=52*D,p=.12}else GOLEM.G.pt<66&&(d.vh*=.8,d.yaw+=.2,p=.06)}else GOLEM.G.ko&&!r&&(d.vh*=.8,p=.12);this.was=!!g,this.p.ok||(p=1,n.ok=1);let y=1-Math.pow(1-p,t);n.x=Ot(n.x,d.x,y),n.vh=Ot(n.vh||d.vh,d.vh,y),n.yaw=Ot(n.yaw,d.yaw,y),n.ph=Ot(n.ph||0,d.h,y);let M=m??n.vh*(.5-.19);n.y=Ot(n.y,M,y);let v=n.vh/2/Math.tan(Hh*Ff/2),S=GOLEM.G.shake>.6?GOLEM.G.shake*.5:0,E=this.cam;E.position.set(n.x+Math.sin(n.yaw)*Math.cos(n.ph)*v+(Math.random()-.5)*S,Math.max(4,n.y+Math.sin(n.ph)*v+(Math.random()-.5)*S),Math.cos(n.yaw)*Math.cos(n.ph)*v),E.lookAt(n.x,n.y,0),g&&E.rotateZ(g.f.face*-.07*(1-_e(0,1,g.k)*.5)),E.updateMatrixWorld();let x=g?1:0;this.dim=(this.dim||0)+(x-(this.dim||0))*.3,this.r.toneMappingExposure=this.s.exp;let b=this.s;b.key.intensity=(b.k0??=b.key.intensity)*(1-this.dim*.35),this.sc.environmentIntensity=(GOLEM.SET.hor?.85:.72)*(1-this.dim*.45),this.sc.fog&&(b.f0??=[b.fog.near,b.fog.far],b.fog.near=Ot(b.f0[0],v*1.1,this.dim),b.fog.far=Ot(b.f0[1],v*3.6,this.dim));let R=n.x;b.key.target.position.set(R,0,0),b.key.position.x=(b.kx??=b.key.position.x)+R,b.sky.position.copy(E.position)}frame(t,e){if(!t||!e)return;let n=performance.now(),s=this.last?n-this.last:16;this.last=n,this.size(t,e),this.stage();for(let[l,c]of this.act)GOLEM.G.f.includes(l)?c.gone=0:(this.sc.remove(c.w),c.gone=(c.gone||0)+1,c.gone>400&&(c.dispose(),this.act.delete(l)));this.film(se(s/16.7,.3,4));let r=new Map;for(let l of GOLEM.G.f){let c=this.fighter(l);r.set(l,{tip:()=>(c.w.updateMatrixWorld(!0),this.tip(l,c))})}let a=this.hgt*this.dp/(2*Math.tan(Hh*Ff/2));this.s.tick(GOLEM.NOW/60,a),this.fx.frame(this.cam,l=>this.zOf(l),r),this.s.g.userData.mirror&&this.mir.draw(this.r,this.sc,this.cam,[...this.s.own,this.fx.q.m]);let o=this.r;this.cold&&(this.cold=0,this.fx.warm(!0),o.compile(this.sc,this.cam),this.fx.warm(!1)),o.shadowMap.autoUpdate=this.hi>1,this.hi<2&&(this.n++%2===0||GOLEM.G.cut)&&(o.shadowMap.needsUpdate=!0),o.render(this.sc,this.cam),!GOLEM.G.cut&&(GOLEM.G.ph==="intro"&&GOLEM.G.pt%14===7||GOLEM.G.ph==="end"&&GOLEM.G.pt%30===29)&&this.ready(),this.watch(s)}watch(t){if(GOLEM.LOCK3||document.hidden||t>3e3||this.set)return;let e=this.ft;e.push(t);let n=0;for(let r of e)n+=r;if(e.length<80&&(n<3500||e.length<7))return;let s=[...e].sort((r,a)=>r-a)[Math.floor(e.length*.6)];if(e.length=0,this.old&&s>this.old.s*.93&&s<40){if(++this.old.n>1){this.hi=this.old.hi,this.scale=this.old.sc,this.set=1,this.build(),this.old=null,this.keep();return}}else this.old&&s<=this.old.s*.93&&(this.old=null);if(s>20.5){if(this.old=this.old||{s,n:0,hi:this.hi,sc:this.scale},this.hi>1)this.hi--;else if(this.scale>.85)this.scale=.84;else if(this.hi>0)this.hi=0,this.scale=1;else if(this.scale>.7)this.scale-=.16;else{this.set=1;return}this.build(),this.keep()}}keep(){GOLEM.LS.set("ironG3Q",{ph:this.ph,hi:this.hi,sc:this.scale,t:Date.now()})}at(t,e,n=0){let s=C(t-GOLEM.AW/2,e,n).project(this.cam);return[(s.x+1)/2,(1-s.y)/2]}},Ji=null;window.G3={start(i){try{return Ji=Ji||new Vh(i),!0}catch(t){return console.error(t),!1}},frame(i,t){Ji.frame(i,t)},at:(i,t,e)=>Ji.at(i,t,e),z:i=>Ji.zOf(i),reset(){Ji&&(Ji.p.ok=0)},get film(){return Ji}};})();
