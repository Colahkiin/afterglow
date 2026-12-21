/*! Afterglow | Engine license in notices/engine.txt */
(()=>{var Qt={"aisle.mp3":[254204,0,"7b4939ed03887ab4"],"atrium.mp3":[261404,0,"0ffe57b264f8d361"],"cinema.mp3":[268604,0,"cf2fc6827acea2e4"],"decor.jpg":[14476557,0,"5c83a064e21963bf"],"directory.png":[1852138,0,"5c6373031fec32ad"],"footfall.bin":[41586,218801,"c57c86f94f745b1d"],"light.bin":[8533690,46500480,"130808794567d7a1"],"mall.bin":[66641153,151062728,"a14b9492ee1cef3f"],"nav.png":[153486,0,"62ef5960d165d76d"],"night.bin":[6525981,46500480,"f88e5acde14f060b"],"plaza.mp3":[246764,0,"96c4b131cbd66461"],"scene.bin":[465046,2889694,"e89aceff3ca9303d"],"shade.png":[3014447,0,"f6e4590aed07960b"],"signs.png":[1981667,0,"3f230451888552e3"],"sky.bin":[747291,8388608,"49516acf072d964b"],"voices.mp3":[390764,0,"0bb15da4598548ad"]};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Op=0,$u=1,Gp=2;var to=1,Vp=2,Nr=3,fs=0,Fi=1,Ie=2,zs=0,ps=1,eo=2,Zu=3,ju=4,Hp=5;var Us=100,Wp=101,Xp=102,qp=103,Yp=104,$p=200,Zp=201,jp=202,Kp=203,Ku=204,Ju=205,Jp=206,Qp=207,tm=208,em=209,im=210,nm=211,sm=212,rm=213,am=214,dl=0,fl=1,pl=2,br=3,_r=4,ml=5,gl=6,vl=7,Qu=0,om=1,lm=2,_n=0,td=1,ed=2,id=3,nd=4,sd=5,rd=6,ad=7;var od=300,Bs=301,kr=302,Zl=303,jl=304,xl=1e3,vn=1001,yl=1002,Ge=1003,hm=1004;var io=1005;var Ve=1006,Kl=1007;var Hn=1008,no=1008,$e=1009,ld=1010,hd=1011,Fr=1012,Jl=1013,Zi=1014,Ti=1015,Ai=1016,Ql=1017,th=1018,Os=1020,cd=35902,ud=35899,dd=1021,fd=1022,Ei=1023,Gn=1026,Wn=1027,eh=1028,ih=1029,nn=1030,nh=1031;var sh=1033,so=33776,ro=33777,ao=33778,oo=33779,rh=35840,ah=35841,oh=35842,lh=35843,hh=36196,ch=37492,uh=37496,dh=37488,fh=37489,lo=37490,ph=37491,mh=37808,gh=37809,vh=37810,xh=37811,yh=37812,bh=37813,_h=37814,Mh=37815,wh=37816,Sh=37817,Th=37818,Ah=37819,Eh=37820,Ch=37821,Rh=36492,Ph=36494,Ih=36495,Lh=36283,Dh=36284,ho=36285,Nh=36286;var wa=2300,bl=2301,hl=2302,Uu=2303,Bu=2400,Ou=2401,Gu=2402;var cm=3200;var pd=0,um=1,Xn="",Xi="srgb",Sa="srgb-linear",Ta="linear",Re="srgb";var cl=7680;var dm=519,fm=512,pm=513,mm=514,md=515,gm=516,vm=517,gd=518,vd=519,xm=35044,sn=35048;var xd="300 es",_i=2e3,Aa=2001;function Kg(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Jg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Mr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ym(){let s=Mr("canvas");return s.style.display="block",s}var rp={},wr=null;function yd(...s){let t="THREE."+s.shift();wr?wr("log",t,...s):console.log(t,...s)}function bm(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function te(...s){s=bm(s);let t="THREE."+s.shift();if(wr)wr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function se(...s){s=bm(s);let t="THREE."+s.shift();if(wr)wr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function ya(...s){let t=s.join(" ");t in rp||(rp[t]=!0,te(...s))}function _m(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Mm={[dl]:dl,[pl]:gl,[_r]:_r,[br]:ml,[fl]:fl,[gl]:pl,[vl]:vl,[ml]:br},xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},yi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ap=1234567,xr=Math.PI/180,Sr=180/Math.PI;function Gs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yi[s&255]+yi[s>>8&255]+yi[s>>16&255]+yi[s>>24&255]+"-"+yi[t&255]+yi[t>>8&255]+"-"+yi[t>>16&15|64]+yi[t>>24&255]+"-"+yi[e&63|128]+yi[e>>8&255]+"-"+yi[e>>16&255]+yi[e>>24&255]+yi[i&255]+yi[i>>8&255]+yi[i>>16&255]+yi[i>>24&255]).toLowerCase()}function xe(s,t,e){return Math.max(t,Math.min(e,s))}function bd(s,t){return(s%t+t)%t}function Qg(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function t1(s,t,e){return s!==t?(e-s)/(t-s):0}function ba(s,t,e){return(1-e)*s+e*t}function e1(s,t,e,i){return ba(s,t,1-Math.exp(-e*i))}function i1(s,t=1){return t-Math.abs(bd(s,t*2)-t)}function n1(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function s1(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function r1(s,t){return s+Math.floor(Math.random()*(t-s+1))}function a1(s,t){return s+Math.random()*(t-s)}function o1(s){return s*(.5-Math.random())}function l1(s){s!==void 0&&(ap=s);let t=ap+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function h1(s){return s*xr}function c1(s){return s*Sr}function u1(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function d1(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function _d(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function f1(s,t,e,i,n){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+i)/2),c=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(n){case"XYX":s.set(o*c,l*u,l*d,o*h);break;case"YZY":s.set(l*d,o*c,l*u,o*h);break;case"ZXZ":s.set(l*u,l*d,o*c,o*h);break;case"XZX":s.set(o*c,l*p,l*f,o*h);break;case"YXY":s.set(l*f,o*c,l*p,o*h);break;case"ZYZ":s.set(l*p,l*f,o*c,o*h);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function Md(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function wm(s,t){if(t.constructor===Float32Array)return s;let e=Md(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Sm(s,t){if(t.constructor===Float32Array)return s;let e=Md(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ji={DEG2RAD:xr,RAD2DEG:Sr,generateUUID:Gs,clamp:xe,euclideanModulo:bd,mapLinear:Qg,inverseLerp:t1,lerp:ba,damp:e1,pingpong:i1,smoothstep:n1,smootherstep:s1,randInt:r1,randFloat:a1,randFloatSpread:o1,seededRandom:l1,degToRad:h1,radToDeg:c1,isPowerOfTwo:u1,ceilPowerOfTwo:d1,floorPowerOfTwo:_d,setQuaternionFromProperEuler:f1,normalize:Sm,denormalize:wm},Cd=class Cd{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Cd.prototype.isVector2=!0;var _t=Cd,tn=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],h=i[n+1],c=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||l!==d||h!==f||c!==p){let m=l*d+h*f+c*p+u*v;m<0&&(d=-d,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let x=Math.acos(m),_=Math.sin(x);g=Math.sin(g*x)/_,o=Math.sin(o*x)/_,l=l*g+d*o,h=h*g+f*o,c=c*g+p*o,u=u*g+v*o}else{l=l*g+d*o,h=h*g+f*o,c=c*g+p*o,u=u*g+v*o;let x=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=x,h*=x,c*=x,u*=x}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],h=i[n+2],c=i[n+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+c*u+l*f-h*d,t[e+1]=l*p+c*d+h*u-o*f,t[e+2]=h*p+c*f+o*d-l*u,t[e+3]=c*p-o*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(i/2),c=o(n/2),u=o(r/2),d=l(i/2),f=l(n/2),p=l(r/2);switch(a){case"XYZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"YXZ":this._x=d*c*u+h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"ZXY":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u-d*f*p;break;case"ZYX":this._x=d*c*u-h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u+d*f*p;break;case"YZX":this._x=d*c*u+h*f*p,this._y=h*f*u+d*c*p,this._z=h*c*p-d*f*u,this._w=h*c*u-d*f*p;break;case"XZY":this._x=d*c*u-h*f*p,this._y=h*f*u-d*c*p,this._z=h*c*p+d*f*u,this._w=h*c*u+d*f*p;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(c-l)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+h)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-h)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=i*c+a*o+n*h-r*l,this._y=n*c+a*l+r*o-i*h,this._z=r*c+a*h+i*l-n*o,this._w=a*c-i*o-n*l-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Rd=class Rd{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(op.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(op.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*n-o*i),c=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+l*h+a*u-o*c,this.y=i+l*c+o*h-r*u,this.z=n+l*u+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return pu.copy(this).projectOnVector(t),this.sub(pu)}reflect(t){return this.sub(pu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(xe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Rd.prototype.isVector3=!0;var k=Rd,pu=new k,op=new tn,Pd=class Pd{constructor(t,e,i,n,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,h)}set(t,e,i,n,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=n,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=i,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],c=i[4],u=i[7],d=i[2],f=i[5],p=i[8],v=n[0],m=n[3],g=n[6],x=n[1],_=n[4],b=n[7],w=n[2],S=n[5],y=n[8];return r[0]=a*v+o*x+l*w,r[3]=a*m+o*_+l*S,r[6]=a*g+o*b+l*y,r[1]=h*v+c*x+u*w,r[4]=h*m+c*_+u*S,r[7]=h*g+c*b+u*y,r[2]=d*v+f*x+p*w,r[5]=d*m+f*_+p*S,r[8]=d*g+f*b+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-i*r*c+i*o*l+n*r*h-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*a-o*h,d=o*l-c*r,f=h*r-a*l,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(n*h-c*i)*v,t[2]=(o*i-n*a)*v,t[3]=d*v,t[4]=(c*e-n*l)*v,t[5]=(n*r-o*e)*v,t[6]=f*v,t[7]=(i*l-h*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+t,-n*h,n*l,-n*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return ya("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mu.makeScale(t,e)),this}rotate(t){return ya("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mu.makeRotation(-t)),this}translate(t,e){return ya("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Pd.prototype.isMatrix3=!0;var re=Pd,mu=new re,lp=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hp=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function p1(){let s={enabled:!0,workingColorSpace:Sa,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Re&&(n.r=On(n.r),n.g=On(n.g),n.b=On(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Re&&(n.r=yr(n.r),n.g=yr(n.g),n.b=yr(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Xn?Ta:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Sa]:{primaries:t,whitePoint:i,transfer:Ta,toXYZ:lp,fromXYZ:hp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xi},outputColorSpaceConfig:{drawingBufferColorSpace:Xi}},[Xi]:{primaries:t,whitePoint:i,transfer:Re,toXYZ:lp,fromXYZ:hp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xi}}}),s}var we=p1();function On(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function yr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var nr,_l=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{nr===void 0&&(nr=Mr("canvas")),nr.width=t.width,nr.height=t.height;let n=nr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=nr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=On(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(On(e[i]/255)*255):e[i]=On(e[i]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},m1=0,Tr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(gu(n[a].image)):r.push(gu(n[a]))}else r=gu(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function gu(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?_l.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var g1=0,vu=new k,Di=class s extends xn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=vn,n=vn,r=Ve,a=Hn,o=Ei,l=$e,h=s.DEFAULT_ANISOTROPY,c=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=Gs(),this.name="",this.source=new Tr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vu).x}get height(){return this.source.getSize(vu).y}get depth(){return this.source.getSize(vu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==od)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xl:t.x=t.x-Math.floor(t.x);break;case vn:t.x=t.x<0?0:1;break;case yl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xl:t.y=t.y-Math.floor(t.y);break;case vn:t.y=t.y<0?0:1;break;case yl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Di.DEFAULT_IMAGE=null;Di.DEFAULT_MAPPING=od;Di.DEFAULT_ANISOTROPY=1;var Id=class Id{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(h+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,b=(f+1)/2,w=(g+1)/2,S=(c+d)/4,y=(u+v)/4,M=(p+m)/4;return _>b&&_>w?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=S/i,r=y/i):b>w?b<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(b),i=S/n,r=M/n):w<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(w),i=y/r,n=M/r),this.set(i,n,r,e),this}let x=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-c)*(d-c));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(u-v)/x,this.z=(d-c)/x,this.w=Math.acos((h+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=xe(this.x,t.x,e.x),this.y=xe(this.y,t.y,e.y),this.z=xe(this.z,t.z,e.z),this.w=xe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=xe(this.x,t,e),this.y=xe(this.y,t,e),this.z=xe(this.z,t,e),this.w=xe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Id.prototype.isVector4=!0;var ge=Id,Ml=class extends xn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ge(0,0,t,e),this.scissorTest=!1,this.viewport=new ge(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Di({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new Tr(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},De=class extends Ml{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ea=class extends Di{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var wl=class extends Di{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ge,this.minFilter=Ge,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var $l=class $l{constructor(t,e,i,n,r,a,o,l,h,c,u,d,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,h,c,u,d,f,p,v,m)}set(t,e,i,n,r,a,o,l,h,c,u,d,f,p,v,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=n,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=h,g[6]=c,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $l().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/sr.setFromMatrixColumn(t,0).length(),r=1/sr.setFromMatrixColumn(t,1).length(),a=1/sr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),h=Math.sin(n),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*c,f=a*u,p=o*c,v=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+p*h,e[5]=d-v*h,e[9]=-o*l,e[2]=v-d*h,e[6]=p+f*h,e[10]=a*l}else if(t.order==="YXZ"){let d=l*c,f=l*u,p=h*c,v=h*u;e[0]=d+v*o,e[4]=p*o-f,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=f*o-p,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*c,f=l*u,p=h*c,v=h*u;e[0]=d-v*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*c,e[9]=v-d*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*c,f=a*u,p=o*c,v=o*u;e[0]=l*c,e[4]=p*h-f,e[8]=d*h+v,e[1]=l*u,e[5]=v*h+d,e[9]=f*h-p,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*h,p=o*l,v=o*h;e[0]=l*c,e[4]=v-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*u+p,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,f=a*h,p=o*l,v=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+v,e[5]=a*c,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*c,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(v1,t,x1)}lookAt(t,e,i){let n=this.elements;return Hi.subVectors(t,e),Hi.lengthSq()===0&&(Hi.z=1),Hi.normalize(),ns.crossVectors(i,Hi),ns.lengthSq()===0&&(Math.abs(i.z)===1?Hi.x+=1e-4:Hi.z+=1e-4,Hi.normalize(),ns.crossVectors(i,Hi)),ns.normalize(),ko.crossVectors(Hi,ns),n[0]=ns.x,n[4]=ko.x,n[8]=Hi.x,n[1]=ns.y,n[5]=ko.y,n[9]=Hi.y,n[2]=ns.z,n[6]=ko.z,n[10]=Hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],c=i[1],u=i[5],d=i[9],f=i[13],p=i[2],v=i[6],m=i[10],g=i[14],x=i[3],_=i[7],b=i[11],w=i[15],S=n[0],y=n[4],M=n[8],N=n[12],E=n[1],C=n[5],L=n[9],U=n[13],P=n[2],B=n[6],W=n[10],D=n[14],Y=n[3],V=n[7],H=n[11],j=n[15];return r[0]=a*S+o*E+l*P+h*Y,r[4]=a*y+o*C+l*B+h*V,r[8]=a*M+o*L+l*W+h*H,r[12]=a*N+o*U+l*D+h*j,r[1]=c*S+u*E+d*P+f*Y,r[5]=c*y+u*C+d*B+f*V,r[9]=c*M+u*L+d*W+f*H,r[13]=c*N+u*U+d*D+f*j,r[2]=p*S+v*E+m*P+g*Y,r[6]=p*y+v*C+m*B+g*V,r[10]=p*M+v*L+m*W+g*H,r[14]=p*N+v*U+m*D+g*j,r[3]=x*S+_*E+b*P+w*Y,r[7]=x*y+_*C+b*B+w*V,r[11]=x*M+_*L+b*W+w*H,r[15]=x*N+_*U+b*D+w*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],p=t[3],v=t[7],m=t[11],g=t[15],x=l*f-h*d,_=o*f-h*u,b=o*d-l*u,w=a*f-h*c,S=a*d-l*c,y=a*u-o*c;return e*(v*x-m*_+g*b)-i*(p*x-m*w+g*S)+n*(p*_-v*w+g*y)-r*(p*b-v*S+m*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-i*(r*c-o*l)+n*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],p=t[12],v=t[13],m=t[14],g=t[15],x=e*o-i*a,_=e*l-n*a,b=e*h-r*a,w=i*l-n*o,S=i*h-r*o,y=n*h-r*l,M=c*v-u*p,N=c*m-d*p,E=c*g-f*p,C=u*m-d*v,L=u*g-f*v,U=d*g-f*m,P=x*U-_*L+b*C+w*E-S*N+y*M;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/P;return t[0]=(o*U-l*L+h*C)*B,t[1]=(n*L-i*U-r*C)*B,t[2]=(v*y-m*S+g*w)*B,t[3]=(d*S-u*y-f*w)*B,t[4]=(l*E-a*U-h*N)*B,t[5]=(e*U-n*E+r*N)*B,t[6]=(m*b-p*y-g*_)*B,t[7]=(c*y-d*b+f*_)*B,t[8]=(a*L-o*E+h*M)*B,t[9]=(i*E-e*L-r*M)*B,t[10]=(p*S-v*b+g*x)*B,t[11]=(u*b-c*S-f*x)*B,t[12]=(o*N-a*C-l*M)*B,t[13]=(e*C-i*N+n*M)*B,t[14]=(v*_-p*w-m*x)*B,t[15]=(c*w-u*_+d*x)*B,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+i,h*o-n*l,h*l+n*o,0,h*o+n*l,c*o+i,c*l-n*a,0,h*l-n*o,c*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,u=o+o,d=r*h,f=r*c,p=r*u,v=a*c,m=a*u,g=o*u,x=l*h,_=l*c,b=l*u,w=i.x,S=i.y,y=i.z;return n[0]=(1-(v+g))*w,n[1]=(f+b)*w,n[2]=(p-_)*w,n[3]=0,n[4]=(f-b)*S,n[5]=(1-(d+g))*S,n[6]=(m+x)*S,n[7]=0,n[8]=(p+_)*y,n[9]=(m-x)*y,n[10]=(1-(d+v))*y,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=sr.set(n[0],n[1],n[2]).length(),o=sr.set(n[4],n[5],n[6]).length(),l=sr.set(n[8],n[9],n[10]).length();r<0&&(a=-a),on.copy(this);let h=1/a,c=1/o,u=1/l;return on.elements[0]*=h,on.elements[1]*=h,on.elements[2]*=h,on.elements[4]*=c,on.elements[5]*=c,on.elements[6]*=c,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,e.setFromRotationMatrix(on),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=_i,l=!1){let h=this.elements,c=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===_i)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Aa)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=_i,l=!1){let h=this.elements,c=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===_i)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Aa)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=u,h[9]=0,h[13]=f,h[2]=0,h[6]=0,h[10]=p,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};$l.prototype.isMatrix4=!0;var le=$l,sr=new k,on=new le,v1=new k(0,0,0),x1=new k(1,1,1),ns=new k,ko=new k,Hi=new k,cp=new le,up=new tn,yn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],h=n[5],c=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(xe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return cp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return up.setFromEuler(this),this.setFromQuaternion(up,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var Ca=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},y1=0,dp=new k,rr=new tn,Nn=new le,Fo=new k,ua=new k,b1=new k,_1=new tn,fp=new k(1,0,0),pp=new k(0,1,0),mp=new k(0,0,1),gp={type:"added"},M1={type:"removed"},ar={type:"childadded",child:null},xu={type:"childremoved",child:null},Ni=class s extends xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new k,e=new yn,i=new tn,n=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new le},normalMatrix:{value:new re}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.multiply(rr),this}rotateOnWorldAxis(t,e){return rr.setFromAxisAngle(t,e),this.quaternion.premultiply(rr),this}rotateX(t){return this.rotateOnAxis(fp,t)}rotateY(t){return this.rotateOnAxis(pp,t)}rotateZ(t){return this.rotateOnAxis(mp,t)}translateOnAxis(t,e){return dp.copy(t).applyQuaternion(this.quaternion),this.position.add(dp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fp,t)}translateY(t){return this.translateOnAxis(pp,t)}translateZ(t){return this.translateOnAxis(mp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Fo.copy(t):Fo.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ua.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(ua,Fo,this.up):Nn.lookAt(Fo,ua,this.up),this.quaternion.setFromRotationMatrix(Nn),n&&(Nn.extractRotation(n.matrixWorld),rr.setFromRotationMatrix(Nn),this.quaternion.premultiply(rr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(se("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gp),ar.child=t,this.dispatchEvent(ar),ar.child=null):se("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(M1),xu.child=t,this.dispatchEvent(xu),xu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gp),ar.child=t,this.dispatchEvent(ar),ar.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,t,b1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ua,_1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),c.length>0&&(i.images=c),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ni.DEFAULT_UP=new k(0,1,0);Ni.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ce=class extends Ni{constructor(){super(),this.isGroup=!0,this.type="Group"}},w1={type:"move"},Ar=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),g=this._getHandJoint(h,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,p=.005;h.inputState.pinching&&d>f+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(w1)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Tm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},zo={h:0,s:0,l:0};function yu(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ae=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=we.workingColorSpace){return this.r=t,this.g=e,this.b=i,we.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=we.workingColorSpace){if(t=bd(t,1),e=xe(e,0,1),i=xe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=yu(a,r,t+1/3),this.g=yu(a,r,t),this.b=yu(a,r,t-1/3)}return we.colorSpaceToWorking(this,n),this}setStyle(t,e=Xi){function i(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xi){let i=Tm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=yr(t.r),this.g=yr(t.g),this.b=yr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xi){return we.workingToColorSpace(bi.copy(this),t),Math.round(xe(bi.r*255,0,255))*65536+Math.round(xe(bi.g*255,0,255))*256+Math.round(xe(bi.b*255,0,255))}getHexString(t=Xi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(bi.copy(this),e);let i=bi.r,n=bi.g,r=bi.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case i:l=(n-r)/u+(n<r?6:0);break;case n:l=(r-i)/u+2;break;case r:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(bi.copy(this),e),t.r=bi.r,t.g=bi.g,t.b=bi.b,t}getStyle(t=Xi){we.workingToColorSpace(bi.copy(this),t);let e=bi.r,i=bi.g,n=bi.b;return t!==Xi?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(ss),this.setHSL(ss.h+t,ss.s+e,ss.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ss),t.getHSL(zo);let i=ba(ss.h,zo.h,e),n=ba(ss.s,zo.s,e),r=ba(ss.l,zo.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bi=new ae;ae.NAMES=Tm;var ki=class extends Ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ln=new k,kn=new k,bu=new k,Fn=new k,or=new k,lr=new k,vp=new k,_u=new k,Mu=new k,wu=new k,Su=new ge,Tu=new ge,Au=new ge,Bn=class s{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),ln.subVectors(t,e),n.cross(ln);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){ln.subVectors(n,e),kn.subVectors(i,e),bu.subVectors(t,e);let a=ln.dot(ln),o=ln.dot(kn),l=ln.dot(bu),h=kn.dot(kn),c=kn.dot(bu),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*l-o*c)*d,p=(a*c-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Fn)===null?!1:Fn.x>=0&&Fn.y>=0&&Fn.x+Fn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Fn.x),l.addScaledVector(a,Fn.y),l.addScaledVector(o,Fn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return Su.setScalar(0),Tu.setScalar(0),Au.setScalar(0),Su.fromBufferAttribute(t,e),Tu.fromBufferAttribute(t,i),Au.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Su,r.x),a.addScaledVector(Tu,r.y),a.addScaledVector(Au,r.z),a}static isFrontFacing(t,e,i,n){return ln.subVectors(i,e),kn.subVectors(t,e),ln.cross(kn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ln.subVectors(this.c,this.b),kn.subVectors(this.a,this.b),ln.cross(kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;or.subVectors(n,i),lr.subVectors(r,i),_u.subVectors(t,i);let l=or.dot(_u),h=lr.dot(_u);if(l<=0&&h<=0)return e.copy(i);Mu.subVectors(t,n);let c=or.dot(Mu),u=lr.dot(Mu);if(c>=0&&u<=c)return e.copy(n);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(i).addScaledVector(or,a);wu.subVectors(t,r);let f=or.dot(wu),p=lr.dot(wu);if(p>=0&&f<=p)return e.copy(r);let v=f*h-l*p;if(v<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(i).addScaledVector(lr,o);let m=c*p-f*u;if(m<=0&&u-c>=0&&f-p>=0)return vp.subVectors(r,n),o=(u-c)/(u-c+(f-p)),e.copy(n).addScaledVector(vp,o);let g=1/(m+v+d);return a=v*g,o=d*g,e.copy(i).addScaledVector(or,a).addScaledVector(lr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hn):hn.fromBufferAttribute(r,a),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Uo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Uo.copy(i.boundingBox)),Uo.applyMatrix4(t.matrixWorld),this.union(Uo)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(da),Bo.subVectors(this.max,da),hr.subVectors(t.a,da),cr.subVectors(t.b,da),ur.subVectors(t.c,da),rs.subVectors(cr,hr),as.subVectors(ur,cr),Ps.subVectors(hr,ur);let e=[0,-rs.z,rs.y,0,-as.z,as.y,0,-Ps.z,Ps.y,rs.z,0,-rs.x,as.z,0,-as.x,Ps.z,0,-Ps.x,-rs.y,rs.x,0,-as.y,as.x,0,-Ps.y,Ps.x,0];return!Eu(e,hr,cr,ur,Bo)||(e=[1,0,0,0,1,0,0,0,1],!Eu(e,hr,cr,ur,Bo))?!1:(Oo.crossVectors(rs,as),e=[Oo.x,Oo.y,Oo.z],Eu(e,hr,cr,ur,Bo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zn=[new k,new k,new k,new k,new k,new k,new k,new k],hn=new k,Uo=new wi,hr=new k,cr=new k,ur=new k,rs=new k,as=new k,Ps=new k,da=new k,Bo=new k,Oo=new k,Is=new k;function Eu(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Is.fromArray(s,r);let o=n.x*Math.abs(Is.x)+n.y*Math.abs(Is.y)+n.z*Math.abs(Is.z),l=t.dot(Is),h=e.dot(Is),c=i.dot(Is);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Ke=new k,Go=new _t,S1=0,Mi=class extends xn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xm,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=t!==void 0?Md(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Go.fromBufferAttribute(this,e),Go.applyMatrix3(t),this.setXY(e,Go.x,Go.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):wm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sm(t,this.array)}};var Ra=class extends Mi{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Pa=class extends Mi{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ye=class extends Mi{constructor(t,e,i){super(new Float32Array(t),e,i)}},T1=new wi,fa=new k,Cu=new k,qi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):T1.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fa.subVectors(t,this.center);let e=fa.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(fa,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fa.copy(t.center).add(Cu)),this.expandByPoint(fa.copy(t.center).sub(Cu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},A1=0,Qi=new le,Ru=new Ni,dr=new k,Wi=new wi,pa=new wi,ai=new k,He=class s extends xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A1++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kg(t)?Pa:Ra)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new re().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qi.makeRotationFromQuaternion(t),this.applyMatrix4(Qi),this}rotateX(t){return Qi.makeRotationX(t),this.applyMatrix4(Qi),this}rotateY(t){return Qi.makeRotationY(t),this.applyMatrix4(Qi),this}rotateZ(t){return Qi.makeRotationZ(t),this.applyMatrix4(Qi),this}translate(t,e,i){return Qi.makeTranslation(t,e,i),this.applyMatrix4(Qi),this}scale(t,e,i){return Qi.makeScale(t,e,i),this.applyMatrix4(Qi),this}lookAt(t){return Ru.lookAt(t),Ru.updateMatrix(),this.applyMatrix4(Ru.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dr).negate(),this.translate(dr.x,dr.y,dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Wi.setFromBufferAttribute(r),this.morphTargetsRelative?(ai.addVectors(this.boundingBox.min,Wi.min),this.boundingBox.expandByPoint(ai),ai.addVectors(this.boundingBox.max,Wi.max),this.boundingBox.expandByPoint(ai)):(this.boundingBox.expandByPoint(Wi.min),this.boundingBox.expandByPoint(Wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&se('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){se("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Wi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];pa.setFromBufferAttribute(o),this.morphTargetsRelative?(ai.addVectors(Wi.min,pa.min),Wi.expandByPoint(ai),ai.addVectors(Wi.max,pa.max),Wi.expandByPoint(ai)):(Wi.expandByPoint(pa.min),Wi.expandByPoint(pa.max))}Wi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)ai.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(ai));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)ai.fromBufferAttribute(o,h),l&&(dr.fromBufferAttribute(t,h),ai.add(dr)),n=Math.max(n,i.distanceToSquared(ai))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&se('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){se("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Mi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new k,l[N]=new k;let c=new k,u=new k,d=new k,f=new _t,p=new _t,v=new _t,m=new k,g=new k;function x(N,E,C){h[N]=h[E]=h[C]=1,c.fromBufferAttribute(i,N),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,C),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,E),v.fromBufferAttribute(r,C),u.sub(c),d.sub(c),p.sub(f),v.sub(f);let L=1/(p.x*v.y-v.x*p.y);isFinite(L)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(L),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(L),o[N].add(m),o[E].add(m),o[C].add(m),l[N].add(g),l[E].add(g),l[C].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let N=0,E=_.length;N<E;++N){let C=_[N],L=C.start,U=C.count;for(let P=L,B=L+U;P<B;P+=3)x(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let b=new k,w=new k,S=new k,y=new k;function M(N){S.fromBufferAttribute(n,N),y.copy(S);let E=o[N];b.copy(E),b.sub(S.multiplyScalar(S.dot(E))).normalize(),w.crossVectors(y,E);let L=w.dot(l[N])<0?-1:1;a.setXYZW(N,b.x,b.y,b.z,L)}for(let N=0,E=i.count;N<E;++N)h[N]&&M(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Mi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new k,r=new k,a=new k,o=new k,l=new k,h=new k,c=new k,u=new k;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,m),o.add(c),l.add(c),h.add(c),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,r),u.subVectors(n,r),c.cross(u),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ai.fromBufferAttribute(t,e),ai.normalize(),t.setXYZ(e,ai.x,ai.y,ai.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),f=0,p=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*c;for(let g=0;g<c;g++)d[p++]=h[f++]}return new Mi(d,c,u)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],h=t(l,i);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(n[l]=c,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let h in n){let c=n[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Pu=new k,E1=new k,C1=new re,cn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Pu.subVectors(i,e).cross(E1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Pu),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||C1.getNormalMatrix(t),n=this.coplanarPoint(Pu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},R1=0,ls=class extends xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=ps,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ku,this.blendDst=Ju,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cl,this.stencilZFail=cl,this.stencilZPass=cl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new cn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new _t().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Un=new k,Iu=new k,Vo=new k,Ho=new k,Ia=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Iu.copy(t).add(e).multiplyScalar(.5),Vo.copy(e).sub(t).normalize(),Ho.copy(this.origin).sub(Iu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Vo),o=Ho.dot(this.direction),l=-Ho.dot(Vo),h=Ho.lengthSq(),c=Math.abs(1-a*a),u,d,f,p;if(c>0)if(u=a*l-o,d=a*o-l,p=r*c,u>=0)if(d>=-p)if(d<=p){let v=1/c;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+h}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Iu).addScaledVector(Vo,d),f}intersectSphere(t,e){if(t.radius<0)return null;Un.subVectors(t.center,this.origin);let i=Un.dot(this.direction),n=Un.dot(Un)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,n=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,n=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,m=e.z-a.z,g=i.x-a.x,x=i.y-a.y,_=i.z-a.z,b=Math.abs(l),w=Math.abs(h),S=Math.abs(c),y,M,N,E,C,L,U,P,B,W,D,Y;if(b>=w&&b>=S?(N=l,L=u,B=p,Y=g,l>=0?(y=h,M=c,E=d,C=f,U=v,P=m,W=x,D=_):(y=c,M=h,E=f,C=d,U=m,P=v,W=_,D=x)):w>=S?(N=h,L=d,B=v,Y=x,h>=0?(y=c,M=l,E=f,C=u,U=m,P=p,W=_,D=g):(y=l,M=c,E=u,C=f,U=p,P=m,W=g,D=_)):(N=c,L=f,B=m,Y=_,c>=0?(y=l,M=h,E=u,C=d,U=p,P=v,W=g,D=x):(y=h,M=l,E=d,C=u,U=v,P=p,W=x,D=g)),N===0)return null;let V=y/N,H=M/N,j=1/N,ct=E-V*L,K=C-H*L,R=U-V*B,lt=P-H*B,Q=W-V*Y,pt=D-H*Y,et=Q*lt-pt*R,dt=ct*pt-K*Q,ie=R*K-lt*ct;if(n){if(et<0||dt<0||ie<0)return null}else if((et<0||dt<0||ie<0)&&(et>0||dt>0||ie>0))return null;let Ut=et+dt+ie;if(Ut===0)return null;let Zt=j*(et*L+dt*B+ie*Y);return(Ut>0?Zt<0:Zt>0)?null:this.at(Zt/Ut,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bn=class extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Qu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},xp=new le,Ls=new Ia,Wo=new qi,yp=new k,Xo=new k,qo=new k,Yo=new k,Lu=new k,$o=new k,bp=new k,Zo=new k,Bt=class extends Ni{constructor(t=new He,e=new bn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){$o.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],u=r[l];c!==0&&(Lu.fromBufferAttribute(u,t),a?$o.addScaledVector(Lu,c):$o.addScaledVector(Lu.sub(e),c))}e.add($o)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wo.copy(i.boundingSphere),Wo.applyMatrix4(r),Ls.copy(t.ray).recast(t.near),!(Wo.containsPoint(Ls.origin)===!1&&(Ls.intersectSphere(Wo,yp)===null||Ls.origin.distanceToSquared(yp)>(t.far-t.near)**2))&&(xp.copy(r).invert(),Ls.copy(t.ray).applyMatrix4(xp),!(i.boundingBox!==null&&Ls.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Ls)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=x,w=_;b<w;b+=3){let S=o.getX(b),y=o.getX(b+1),M=o.getX(b+2);n=jo(this,g,t,i,h,c,u,S,y,M),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let x=o.getX(m),_=o.getX(m+1),b=o.getX(m+2);n=jo(this,a,t,i,h,c,u,x,_,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=x,w=_;b<w;b+=3){let S=b,y=b+1,M=b+2;n=jo(this,g,t,i,h,c,u,S,y,M),n&&(n.faceIndex=Math.floor(b/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){let x=m,_=m+1,b=m+2;n=jo(this,a,t,i,h,c,u,x,_,b),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}};function P1(s,t,e,i,n,r,a,o){let l;if(t.side===Fi?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===fs,o),l===null)return null;Zo.copy(o),Zo.applyMatrix4(s.matrixWorld);let h=e.ray.origin.distanceTo(Zo);return h<e.near||h>e.far?null:{distance:h,point:Zo.clone(),object:s}}function jo(s,t,e,i,n,r,a,o,l,h){s.getVertexPosition(o,Xo),s.getVertexPosition(l,qo),s.getVertexPosition(h,Yo);let c=P1(s,t,e,i,Xo,qo,Yo,bp);if(c){let u=new k;Bn.getBarycoord(bp,Xo,qo,Yo,u),n&&(c.uv=Bn.getInterpolatedAttribute(n,o,l,h,u,new _t)),r&&(c.uv1=Bn.getInterpolatedAttribute(r,o,l,h,u,new _t)),a&&(c.normal=Bn.getInterpolatedAttribute(a,o,l,h,u,new k),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new k,materialIndex:0};Bn.getNormal(Xo,qo,Yo,d.normal),c.face=d,c.barycoord=u}return c}var en=class extends Di{constructor(t=null,e=1,i=1,n,r,a,o,l,h=Ge,c=Ge,u,d){super(null,a,o,l,h,c,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class extends Mi{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fr=new le,_p=new le,Ko=[],Mp=new wi,I1=new le,ma=new Bt,ga=new qi,fi=class extends Bt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new un(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,I1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fr),Mp.copy(t.boundingBox).applyMatrix4(fr),this.boundingBox.union(Mp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fr),ga.copy(t.boundingSphere).applyMatrix4(fr),this.boundingSphere.union(ga)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(ma.geometry=this.geometry,ma.material=this.material,ma.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ga.copy(this.boundingSphere),ga.applyMatrix4(i),t.ray.intersectsSphere(ga)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,fr),_p.multiplyMatrices(i,fr),ma.matrixWorld=_p,ma.raycast(t,Ko);for(let a=0,o=Ko.length;a<o;a++){let l=Ko[a];l.instanceId=r,l.object=this,e.push(l)}Ko.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new un(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new en(new Float32Array(n*this.count),n,this.count,eh,Ti));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=n*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ds=new qi,L1=new _t(.5,.5),Jo=new k,pi=class{constructor(t=new cn,e=new cn,i=new cn,n=new cn,r=new cn,a=new cn){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=_i,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],x=r[12],_=r[13],b=r[14],w=r[15];if(n[0].setComponents(h-a,f-c,g-p,w-x).normalize(),n[1].setComponents(h+a,f+c,g+p,w+x).normalize(),n[2].setComponents(h+o,f+u,g+v,w+_).normalize(),n[3].setComponents(h-o,f-u,g-v,w-_).normalize(),i)n[4].setComponents(l,d,m,b).normalize(),n[5].setComponents(h-l,f-d,g-m,w-b).normalize();else if(n[4].setComponents(h-l,f-d,g-m,w-b).normalize(),e===_i)n[5].setComponents(h+l,f+d,g+m,w+b).normalize();else if(e===Aa)n[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ds.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ds.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ds)}intersectsSprite(t){Ds.center.set(0,0,0);let e=L1.distanceTo(t.center);return Ds.radius=.7071067811865476+e,Ds.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ds)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Jo.x=n.normal.x>0?t.max.x:t.min.x,Jo.y=n.normal.y>0?t.max.y:t.min.y,Jo.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wp=new le,Sl=class s{constructor(){this.coordinateSystem=_i,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];wp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new pi),i[n].setFromProjectionMatrix(wp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new pi),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var Er=class extends ls{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ae(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Tl=new k,Al=new k,Sp=new le,va=new Ia,Qo=new qi,Du=new k,Tp=new k,El=class extends Ni{constructor(t=new He,e=new Er){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)Tl.fromBufferAttribute(e,n-1),Al.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=Tl.distanceTo(Al);t.setAttribute("lineDistance",new ye(i,1))}else te("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qo.copy(i.boundingSphere),Qo.applyMatrix4(n),Qo.radius+=r,t.ray.intersectsSphere(Qo)===!1)return;Sp.copy(n).invert(),va.copy(t.ray).applyMatrix4(Sp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=h){let g=c.getX(v),x=c.getX(v+1),_=tl(this,t,va,l,g,x,v);_&&e.push(_)}if(this.isLineLoop){let v=c.getX(p-1),m=c.getX(f),g=tl(this,t,va,l,v,m,p-1);g&&e.push(g)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=f,m=p-1;v<m;v+=h){let g=tl(this,t,va,l,v,v+1,v);g&&e.push(g)}if(this.isLineLoop){let v=tl(this,t,va,l,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function tl(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(Tl.fromBufferAttribute(o,n),Al.fromBufferAttribute(o,r),e.distanceSqToSegment(Tl,Al,Du,Tp)>i)return;Du.applyMatrix4(s.matrixWorld);let h=t.ray.origin.distanceTo(Du);if(!(h<t.near||h>t.far))return{distance:h,point:Tp.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var Ap=new k,Ep=new k,La=class extends El{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)Ap.fromBufferAttribute(e,n),Ep.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Ap.distanceTo(Ep);t.setAttribute("lineDistance",new ye(i,1))}else te("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Da=class extends Di{constructor(t=[],e=Bs,i,n,r,a,o,l,h,c){super(t,e,i,n,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Si=class extends Di{constructor(t,e,i=Zi,n,r,a,o=Ge,l=Ge,h,c=Gn,u=1){if(c!==Gn&&c!==Wn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,l,c,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Na=class extends Si{constructor(t,e=Zi,i=Bs,n,r,a=Ge,o=Ge,l,h=Gn){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,i,n,r,a,o,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ka=class extends Di{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Vn=class s extends He{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new ye(h,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(u,2));function p(v,m,g,x,_,b,w,S,y,M,N){let E=b/y,C=w/M,L=b/2,U=w/2,P=S/2,B=y+1,W=M+1,D=0,Y=0,V=new k;for(let H=0;H<W;H++){let j=H*C-U;for(let ct=0;ct<B;ct++){let K=ct*E-L;V[v]=K*x,V[m]=j*_,V[g]=P,h.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[g]=S>0?1:-1,c.push(V.x,V.y,V.z),u.push(ct/y),u.push(1-H/M),D+=1}}for(let H=0;H<M;H++)for(let j=0;j<y;j++){let ct=d+j+B*H,K=d+j+B*(H+1),R=d+(j+1)+B*(H+1),lt=d+(j+1)+B*H;l.push(ct,K,lt),l.push(K,R,lt),Y+=6}o.addGroup(f,Y,N),f+=Y,d+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Fa=class s extends He{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);let r=[],a=[],o=[],l=[],h=new k,c=new _t;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*n;h.x=t*Math.cos(f),h.y=t*Math.sin(f),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[d]/t+1)/2,c.y=(a[d+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Cr=class s extends He{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;n=Math.floor(n),r=Math.floor(r);let c=[],u=[],d=[],f=[],p=0,v=[],m=i/2,g=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new ye(u,3)),this.setAttribute("normal",new ye(d,3)),this.setAttribute("uv",new ye(f,2));function x(){let b=new k,w=new k,S=0,y=(e-t)/i;for(let M=0;M<=r;M++){let N=[],E=M/r,C=E*(e-t)+t;for(let L=0;L<=n;L++){let U=L/n,P=U*l+o,B=Math.sin(P),W=Math.cos(P);w.x=C*B,w.y=-E*i+m,w.z=C*W,u.push(w.x,w.y,w.z),b.set(B,y,W).normalize(),d.push(b.x,b.y,b.z),f.push(U,1-E),N.push(p++)}v.push(N)}for(let M=0;M<n;M++)for(let N=0;N<r;N++){let E=v[N][M],C=v[N+1][M],L=v[N+1][M+1],U=v[N][M+1];(t>0||N!==0)&&(c.push(E,C,U),S+=3),(e>0||N!==r-1)&&(c.push(C,L,U),S+=3)}h.addGroup(g,S,0),g+=S}function _(b){let w=p,S=new _t,y=new k,M=0,N=b===!0?t:e,E=b===!0?1:-1;for(let L=1;L<=n;L++)u.push(0,m*E,0),d.push(0,E,0),f.push(.5,.5),p++;let C=p;for(let L=0;L<=n;L++){let P=L/n*l+o,B=Math.cos(P),W=Math.sin(P);y.x=N*W,y.y=m*E,y.z=N*B,u.push(y.x,y.y,y.z),d.push(0,E,0),S.x=B*.5+.5,S.y=W*.5*E+.5,f.push(S.x,S.y),p++}for(let L=0;L<n;L++){let U=w+L,P=C+L;b===!0?c.push(P,P+1,U):c.push(P+1,P,U),M+=3}h.addGroup(g,M,b===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},za=class s extends Cr{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ua=class s extends He{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};let r=[],a=[];o(n),h(i),c(),this.setAttribute("position",new ye(r,3)),this.setAttribute("normal",new ye(r.slice(),3)),this.setAttribute("uv",new ye(a,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new k,b=new k,w=new k;for(let S=0;S<e.length;S+=3)f(e[S+0],_),f(e[S+1],b),f(e[S+2],w),l(_,b,w,x)}function l(x,_,b,w){let S=w+1,y=[];for(let M=0;M<=S;M++){y[M]=[];let N=x.clone().lerp(b,M/S),E=_.clone().lerp(b,M/S),C=S-M;for(let L=0;L<=C;L++)L===0&&M===S?y[M][L]=N:y[M][L]=N.clone().lerp(E,L/C)}for(let M=0;M<S;M++)for(let N=0;N<2*(S-M)-1;N++){let E=Math.floor(N/2);N%2===0?(d(y[M][E+1]),d(y[M+1][E]),d(y[M][E])):(d(y[M][E+1]),d(y[M+1][E+1]),d(y[M+1][E]))}}function h(x){let _=new k;for(let b=0;b<r.length;b+=3)_.x=r[b+0],_.y=r[b+1],_.z=r[b+2],_.normalize().multiplyScalar(x),r[b+0]=_.x,r[b+1]=_.y,r[b+2]=_.z}function c(){let x=new k;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let b=m(x)/2/Math.PI+.5,w=g(x)/Math.PI+.5;a.push(b,1-w)}p(),u()}function u(){for(let x=0;x<a.length;x+=6){let _=a[x+0],b=a[x+2],w=a[x+4],S=Math.max(_,b,w),y=Math.min(_,b,w);S>.9&&y<.1&&(_<.2&&(a[x+0]+=1),b<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,_){let b=x*3;_.x=t[b+0],_.y=t[b+1],_.z=t[b+2]}function p(){let x=new k,_=new k,b=new k,w=new k,S=new _t,y=new _t,M=new _t;for(let N=0,E=0;N<r.length;N+=9,E+=6){x.set(r[N+0],r[N+1],r[N+2]),_.set(r[N+3],r[N+4],r[N+5]),b.set(r[N+6],r[N+7],r[N+8]),S.set(a[E+0],a[E+1]),y.set(a[E+2],a[E+3]),M.set(a[E+4],a[E+5]),w.copy(x).add(_).add(b).divideScalar(3);let C=m(w);v(S,E+0,x,C),v(y,E+2,_,C),v(M,E+4,b,C)}}function v(x,_,b,w){w<0&&x.x===1&&(a[_]=x.x-1),b.x===0&&b.z===0&&(a[_]=w/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var el=new k,il=new k,Nu=new k,nl=new Bn,Ba=class extends He{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let n=Math.pow(10,4),r=Math.cos(xr*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,h=[0,0,0],c=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let p=0;p<l;p+=3){a?(h[0]=a.getX(p),h[1]=a.getX(p+1),h[2]=a.getX(p+2)):(h[0]=p,h[1]=p+1,h[2]=p+2);let{a:v,b:m,c:g}=nl;if(v.fromBufferAttribute(o,h[0]),m.fromBufferAttribute(o,h[1]),g.fromBufferAttribute(o,h[2]),nl.getNormal(Nu),u[0]=`${Math.round(v.x*n)},${Math.round(v.y*n)},${Math.round(v.z*n)}`,u[1]=`${Math.round(m.x*n)},${Math.round(m.y*n)},${Math.round(m.z*n)}`,u[2]=`${Math.round(g.x*n)},${Math.round(g.y*n)},${Math.round(g.z*n)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let x=0;x<3;x++){let _=(x+1)%3,b=u[x],w=u[_],S=nl[c[x]],y=nl[c[_]],M=`${b}_${w}`,N=`${w}_${b}`,E=d.get(N);E?(Nu.dot(E.normal)<=r&&(f.push(S.x,S.y,S.z),f.push(y.x,y.y,y.z)),d.set(N,null)):d.has(M)||d.set(M,{index0:h[x],index1:h[_],normal:Nu.clone()})}}for(let p of d.values())if(p){let{index0:v,index1:m}=p;el.fromBufferAttribute(o,v),il.fromBufferAttribute(o,m),f.push(el.x,el.y,el.z),f.push(il.x,il.y,il.z)}this.setAttribute("position",new ye(f,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Yi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,h;for(;o<=l;)if(n=Math.floor(o+(l-o)/2),h=i[n]-a,h<0)o=n+1;else if(h>0)l=n-1;else{l=n;break}if(n=l,i[n]===a)return n/(r-1);let c=i[n],d=i[n+1]-c,f=(a-c)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),l=e||(a.isVector2?new _t:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new k,n=[],r=[],a=[],o=new k,l=new le;for(let f=0;f<=t;f++){let p=f/t;n[f]=this.getTangentAt(p,new k)}r[0]=new k,a[0]=new k;let h=Number.MAX_VALUE,c=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);c<=h&&(h=c,i.set(1,0,0)),u<=h&&(h=u,i.set(0,1,0)),d<=h&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(xe(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(xe(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(n[p],f*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Rr=class extends Yi{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new _t){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=h-this.aY;l=d*c-f*u+this.aX,h=d*u+f*c+this.aY}return i.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Cl=class extends Rr{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function wd(){let s=0,t=0,e=0,i=0;function n(r,a,o,l){s=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){n(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,u){let d=(a-r)/h-(o-r)/(h+c)+(o-a)/c,f=(o-a)/c-(l-a)/(c+u)+(l-o)/u;d*=c,f*=c,n(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var Cp=new k,Rp=new k,ku=new wd,Fu=new wd,zu=new wd,Rl=class extends Yi{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new k){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=n[(o-1)%r]:(Rp.subVectors(n[0],n[1]).add(n[0]),h=Rp);let u=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?c=n[(o+2)%r]:(Cp.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=Cp),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(h.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(c),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),ku.initNonuniformCatmullRom(h.x,u.x,d.x,c.x,p,v,m),Fu.initNonuniformCatmullRom(h.y,u.y,d.y,c.y,p,v,m),zu.initNonuniformCatmullRom(h.z,u.z,d.z,c.z,p,v,m)}else this.curveType==="catmullrom"&&(ku.initCatmullRom(h.x,u.x,d.x,c.x,this.tension),Fu.initCatmullRom(h.y,u.y,d.y,c.y,this.tension),zu.initCatmullRom(h.z,u.z,d.z,c.z,this.tension));return i.set(ku.calc(l),Fu.calc(l),zu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new k().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Pp(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,l=s*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*s+e}function D1(s,t){let e=1-s;return e*e*t}function N1(s,t){return 2*(1-s)*s*t}function k1(s,t){return s*s*t}function _a(s,t,e,i){return D1(s,t)+N1(s,e)+k1(s,i)}function F1(s,t){let e=1-s;return e*e*e*t}function z1(s,t){let e=1-s;return 3*e*e*s*t}function U1(s,t){return 3*(1-s)*s*s*t}function B1(s,t){return s*s*s*t}function Ma(s,t,e,i,n){return F1(s,t)+z1(s,e)+U1(s,i)+B1(s,n)}var Oa=class extends Yi{constructor(t=new _t,e=new _t,i=new _t,n=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new _t){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ma(t,n.x,r.x,a.x,o.x),Ma(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pl=class extends Yi{constructor(t=new k,e=new k,i=new k,n=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new k){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ma(t,n.x,r.x,a.x,o.x),Ma(t,n.y,r.y,a.y,o.y),Ma(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ga=class extends Yi{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Il=class extends Yi{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Va=class extends Yi{constructor(t=new _t,e=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new _t){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(_a(t,n.x,r.x,a.x),_a(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ll=class extends Yi{constructor(t=new k,e=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new k){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(_a(t,n.x,r.x,a.x),_a(t,n.y,r.y,a.y),_a(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ha=class extends Yi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,l=n[a===0?a:a-1],h=n[a],c=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Pp(o,l.x,h.x,c.x,u.x),Pp(o,l.y,h.y,c.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new _t().fromArray(n))}return this}},Vu=Object.freeze({__proto__:null,ArcCurve:Cl,CatmullRomCurve3:Rl,CubicBezierCurve:Oa,CubicBezierCurve3:Pl,EllipseCurve:Rr,LineCurve:Ga,LineCurve3:Il,QuadraticBezierCurve:Va,QuadraticBezierCurve3:Ll,SplineCurve:Ha}),Dl=class extends Yi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vu[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),n=this.getCurveLengths(),r=0;for(;r<n.length;){if(n[r]>=i){let a=n[r]-i,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,n=this.curves.length;i<n;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let n=0,r=this.curves;n<r.length;n++){let a=r[n],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){let c=l[h];i&&i.equals(c)||(e.push(c),i=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(n.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let n=this.curves[e];t.curves.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let n=t.curves[e];this.curves.push(new Vu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},Wa=class extends Dl{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Ga(this.currentPoint.clone(),new _t(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,n){let r=new Va(this.currentPoint.clone(),new _t(t,e),new _t(i,n));return this.curves.push(r),this.currentPoint.set(i,n),this}bezierCurveTo(t,e,i,n,r,a){let o=new Oa(this.currentPoint.clone(),new _t(t,e),new _t(i,n),new _t(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Ha(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,n,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,n,r,a),this}absarc(t,e,i,n,r,a){return this.absellipse(t,e,i,i,n,r,a),this}ellipse(t,e,i,n,r,a,o,l){let h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,i,n,r,a,o,l),this}absellipse(t,e,i,n,r,a,o,l){let h=new Rr(t,e,i,n,r,a,o,l);if(this.curves.length>0){let u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);let c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Pr=class extends Wa{constructor(t){super(t),this.uuid=Gs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,n=this.holes.length;i<n;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let n=this.holes[e];t.holes.push(n.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let n=t.holes[e];this.holes.push(new Wa().fromJSON(n))}return this}};function O1(s,t,e=2){let i=t&&t.length,n=i?t[0]*e:s.length,r=Am(s,0,n,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,h;if(i&&(r=X1(s,t,r,e)),s.length>80*e){o=s[0],l=s[1];let c=o,u=l;for(let d=e;d<n;d+=e){let f=s[d],p=s[d+1];f<o&&(o=f),p<l&&(l=p),f>c&&(c=f),p>u&&(u=p)}h=Math.max(c-o,u-l),h=h!==0?32767/h:0}return Xa(r,a,e,o,l,h,0),a}function Am(s,t,e,i,n){let r;if(n===iv(s,t,e,i)>0)for(let a=t;a<e;a+=i)r=Ip(a/i|0,s[a],s[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Ip(a/i|0,s[a],s[a+1],r);return r&&Ir(r,r.next)&&(Ya(r),r=r.next),r}function ks(s,t){if(!s)return s;t||(t=s);let e=s,i;do if(i=!1,!e.steiner&&(Ir(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Ya(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Xa(s,t,e,i,n,r,a){if(!s)return;!a&&r&&j1(s,i,n,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,h=s.next;if(r?V1(s,i,n,r):G1(s)){t.push(l.i,s.i,h.i),Ya(s),s=h.next,o=h.next;continue}if(s=h,s===o){a?a===1?(s=H1(ks(s),t),Xa(s,t,e,i,n,r,2)):a===2&&W1(s,t,e,i,n,r):Xa(ks(s),t,e,i,n,r,1);break}}}function G1(s){let t=s.prev,e=s,i=s.next;if(Oe(t,e,i)>=0)return!1;let n=t.x,r=e.x,a=i.x,o=t.y,l=e.y,h=i.y,c=Math.min(n,r,a),u=Math.min(o,l,h),d=Math.max(n,r,a),f=Math.max(o,l,h),p=i.next;for(;p!==t;){if(p.x>=c&&p.x<=d&&p.y>=u&&p.y<=f&&xa(n,o,r,l,a,h,p.x,p.y)&&Oe(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function V1(s,t,e,i){let n=s.prev,r=s,a=s.next;if(Oe(n,r,a)>=0)return!1;let o=n.x,l=r.x,h=a.x,c=n.y,u=r.y,d=a.y,f=Math.min(o,l,h),p=Math.min(c,u,d),v=Math.max(o,l,h),m=Math.max(c,u,d),g=Hu(f,p,t,e,i),x=Hu(v,m,t,e,i),_=s.prevZ,b=s.nextZ;for(;_&&_.z>=g&&b&&b.z<=x;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==n&&_!==a&&xa(o,c,l,u,h,d,_.x,_.y)&&Oe(_.prev,_,_.next)>=0||(_=_.prevZ,b.x>=f&&b.x<=v&&b.y>=p&&b.y<=m&&b!==n&&b!==a&&xa(o,c,l,u,h,d,b.x,b.y)&&Oe(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;_&&_.z>=g;){if(_.x>=f&&_.x<=v&&_.y>=p&&_.y<=m&&_!==n&&_!==a&&xa(o,c,l,u,h,d,_.x,_.y)&&Oe(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;b&&b.z<=x;){if(b.x>=f&&b.x<=v&&b.y>=p&&b.y<=m&&b!==n&&b!==a&&xa(o,c,l,u,h,d,b.x,b.y)&&Oe(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function H1(s,t){let e=s;do{let i=e.prev,n=e.next.next;!Ir(i,n)&&Cm(i,e,e.next,n)&&qa(i,n)&&qa(n,i)&&(t.push(i.i,e.i,n.i),Ya(e),Ya(e.next),e=s=n),e=e.next}while(e!==s);return ks(e)}function W1(s,t,e,i,n,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Q1(a,o)){let l=Rm(a,o);a=ks(a,a.next),l=ks(l,l.next),Xa(a,t,e,i,n,r,0),Xa(l,t,e,i,n,r,0);return}o=o.next}a=a.next}while(a!==s)}function X1(s,t,e,i){let n=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:s.length,h=Am(s,o,l,i,!1);h===h.next&&(h.steiner=!0),n.push(J1(h))}n.sort(q1);for(let r=0;r<n.length;r++)e=Y1(n[r],e);return e}function q1(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let i=(s.next.y-s.y)/(s.next.x-s.x),n=(t.next.y-t.y)/(t.next.x-t.x);e=i-n}return e}function Y1(s,t){let e=$1(s,t);if(!e)return t;let i=Rm(e,s);return ks(i,i.next),ks(e,e.next)}function $1(s,t){let e=t,i=s.x,n=s.y,r=-1/0,a;if(Ir(s,e))return e;do{if(Ir(s,e.next))return e.next;if(n<=e.y&&n>=e.next.y&&e.next.y!==e.y){let u=e.x+(n-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,h=a.y,c=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Em(n<h?i:r,n,l,h,n<h?r:i,n,e.x,e.y)){let u=Math.abs(n-e.y)/(i-e.x);qa(e,s)&&(u<c||u===c&&(e.x>a.x||e.x===a.x&&Z1(a,e)))&&(a=e,c=u)}e=e.next}while(e!==o);return a}function Z1(s,t){return Oe(s.prev,s,t.prev)<0&&Oe(t.next,s,s.next)<0}function j1(s,t,e,i){let n=s;do n.z===0&&(n.z=Hu(n.x,n.y,t,e,i)),n.prevZ=n.prev,n.nextZ=n.next,n=n.next;while(n!==s);n.prevZ.nextZ=null,n.prevZ=null,K1(n)}function K1(s){let t,e=1;do{let i=s,n;s=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,e*=2}while(t>1);return s}function Hu(s,t,e,i,n){return s=(s-e)*n|0,t=(t-i)*n|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function J1(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Em(s,t,e,i,n,r,a,o){return(n-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(n-a)*(i-o)}function xa(s,t,e,i,n,r,a,o){return!(s===a&&t===o)&&Em(s,t,e,i,n,r,a,o)}function Q1(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!tv(s,t)&&(qa(s,t)&&qa(t,s)&&ev(s,t)&&(Oe(s.prev,s,t.prev)||Oe(s,t.prev,t))||Ir(s,t)&&Oe(s.prev,s,s.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Ir(s,t){return s.x===t.x&&s.y===t.y}function Cm(s,t,e,i){let n=rl(Oe(s,t,e)),r=rl(Oe(s,t,i)),a=rl(Oe(e,i,s)),o=rl(Oe(e,i,t));return!!(n!==r&&a!==o||n===0&&sl(s,e,t)||r===0&&sl(s,i,t)||a===0&&sl(e,s,i)||o===0&&sl(e,t,i))}function sl(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function rl(s){return s>0?1:s<0?-1:0}function tv(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Cm(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function qa(s,t){return Oe(s.prev,s,s.next)<0?Oe(s,t,s.next)>=0&&Oe(s,s.prev,t)>=0:Oe(s,t,s.prev)<0||Oe(s,s.next,t)<0}function ev(s,t){let e=s,i=!1,n=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&n<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==s);return i}function Rm(s,t){let e=Wu(s.i,s.x,s.y),i=Wu(t.i,t.x,t.y),n=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=n,n.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ip(s,t,e,i){let n=Wu(s,t,e);return i?(n.next=i.next,n.prev=i,i.next.prev=n,i.next=n):(n.prev=n,n.next=n),n}function Ya(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Wu(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function iv(s,t,e,i){let n=0;for(let r=t,a=e-i;r<e;r+=i)n+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return n}var Xu=class{static triangulate(t,e,i=2){return O1(t,e,i)}},Ns=class s{static area(t){let e=t.length,i=0;for(let n=e-1,r=0;r<e;n=r++)i+=t[n].x*t[r].y-t[r].x*t[n].y;return i*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let i=[],n=[],r=[];Lp(t),Dp(i,t);let a=t.length;e.forEach(Lp);for(let l=0;l<e.length;l++)n.push(a),a+=e[l].length,Dp(i,e[l]);let o=Xu.triangulate(i,n);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Lp(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Dp(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var $a=class s extends He{constructor(t=new Pr([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,n=[],r=[];for(let o=0,l=t.length;o<l;o++){let h=t[o];a(h)}this.setAttribute("position",new ye(n,3)),this.setAttribute("uv",new ye(r,2)),this.computeVertexNormals();function a(o){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,c=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:nv,_,b=!1,w,S,y,M;if(g){_=g.getSpacedPoints(c),b=!0,d=!1;let J=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(c,J),S=new k,y=new k,M=new k}d||(m=0,f=0,p=0,v=0);let N=o.extractPoints(h),E=N.shape,C=N.holes;if(!Ns.isClockWise(E)){E=E.reverse();for(let J=0,$=C.length;J<$;J++){let nt=C[J];Ns.isClockWise(nt)&&(C[J]=nt.reverse())}}function U(J){let nt=10000000000000001e-36,gt=J[0];for(let ft=1;ft<=J.length;ft++){let Vt=ft%J.length,mt=J[Vt],bt=mt.x-gt.x,yt=mt.y-gt.y,Ct=bt*bt+yt*yt,F=Math.max(Math.abs(mt.x),Math.abs(mt.y),Math.abs(gt.x),Math.abs(gt.y)),Yt=nt*F*F;if(Ct<=Yt){J.splice(Vt,1),ft--;continue}gt=mt}}U(E),C.forEach(U);let P=C.length,B=E;for(let J=0;J<P;J++){let $=C[J];E=E.concat($)}function W(J,$,nt){return $||se("ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector($,nt)}let D=E.length;function Y(J,$,nt){let gt,ft,Vt,mt=J.x-$.x,bt=J.y-$.y,yt=nt.x-J.x,Ct=nt.y-J.y,F=mt*mt+bt*bt,Yt=mt*Ct-bt*yt;if(Math.abs(Yt)>Number.EPSILON){let Dt=Math.sqrt(F),ue=Math.sqrt(yt*yt+Ct*Ct),st=$.x-bt/Dt,ne=$.y+mt/Dt,Ft=nt.x-Ct/ue,qt=nt.y+yt/ue,I=((Ft-st)*Ct-(qt-ne)*yt)/(mt*Ct-bt*yt);gt=st+mt*I-J.x,ft=ne+bt*I-J.y;let T=gt*gt+ft*ft;if(T<=2)return new _t(gt,ft);Vt=Math.sqrt(T/2)}else{let Dt=!1;mt>Number.EPSILON?yt>Number.EPSILON&&(Dt=!0):mt<-Number.EPSILON?yt<-Number.EPSILON&&(Dt=!0):Math.sign(bt)===Math.sign(Ct)&&(Dt=!0),Dt?(gt=-bt,ft=mt,Vt=Math.sqrt(F)):(gt=mt,ft=bt,Vt=Math.sqrt(F/2))}return new _t(gt/Vt,ft/Vt)}let V=[];for(let J=0,$=B.length,nt=$-1,gt=J+1;J<$;J++,nt++,gt++)nt===$&&(nt=0),gt===$&&(gt=0),V[J]=Y(B[J],B[nt],B[gt]);let H=[],j,ct=V.concat();for(let J=0,$=P;J<$;J++){let nt=C[J];j=[];for(let gt=0,ft=nt.length,Vt=ft-1,mt=gt+1;gt<ft;gt++,Vt++,mt++)Vt===ft&&(Vt=0),mt===ft&&(mt=0),j[gt]=Y(nt[gt],nt[Vt],nt[mt]);H.push(j),ct=ct.concat(j)}let K;if(m===0)K=Ns.triangulateShape(B,C);else{let J=[],$=[];for(let nt=0;nt<m;nt++){let gt=nt/m,ft=f*Math.cos(gt*Math.PI/2),Vt=p*Math.sin(gt*Math.PI/2)+v;for(let mt=0,bt=B.length;mt<bt;mt++){let yt=W(B[mt],V[mt],Vt);dt(yt.x,yt.y,-ft),gt===0&&J.push(yt)}for(let mt=0,bt=P;mt<bt;mt++){let yt=C[mt];j=H[mt];let Ct=[];for(let F=0,Yt=yt.length;F<Yt;F++){let Dt=W(yt[F],j[F],Vt);dt(Dt.x,Dt.y,-ft),gt===0&&Ct.push(Dt)}gt===0&&$.push(Ct)}}K=Ns.triangulateShape(J,$)}let R=K.length,lt=p+v;for(let J=0;J<D;J++){let $=d?W(E[J],ct[J],lt):E[J];b?(y.copy(w.normals[0]).multiplyScalar($.x),S.copy(w.binormals[0]).multiplyScalar($.y),M.copy(_[0]).add(y).add(S),dt(M.x,M.y,M.z)):dt($.x,$.y,0)}for(let J=1;J<=c;J++)for(let $=0;$<D;$++){let nt=d?W(E[$],ct[$],lt):E[$];b?(y.copy(w.normals[J]).multiplyScalar(nt.x),S.copy(w.binormals[J]).multiplyScalar(nt.y),M.copy(_[J]).add(y).add(S),dt(M.x,M.y,M.z)):dt(nt.x,nt.y,u/c*J)}for(let J=m-1;J>=0;J--){let $=J/m,nt=f*Math.cos($*Math.PI/2),gt=p*Math.sin($*Math.PI/2)+v;for(let ft=0,Vt=B.length;ft<Vt;ft++){let mt=W(B[ft],V[ft],gt);dt(mt.x,mt.y,u+nt)}for(let ft=0,Vt=C.length;ft<Vt;ft++){let mt=C[ft];j=H[ft];for(let bt=0,yt=mt.length;bt<yt;bt++){let Ct=W(mt[bt],j[bt],gt);b?dt(Ct.x,Ct.y+_[c-1].y,_[c-1].x+nt):dt(Ct.x,Ct.y,u+nt)}}}Q(),pt();function Q(){let J=n.length/3;if(d){let $=0,nt=D*$;for(let gt=0;gt<R;gt++){let ft=K[gt];ie(ft[2]+nt,ft[1]+nt,ft[0]+nt)}$=c+m*2,nt=D*$;for(let gt=0;gt<R;gt++){let ft=K[gt];ie(ft[0]+nt,ft[1]+nt,ft[2]+nt)}}else{for(let $=0;$<R;$++){let nt=K[$];ie(nt[2],nt[1],nt[0])}for(let $=0;$<R;$++){let nt=K[$];ie(nt[0]+D*c,nt[1]+D*c,nt[2]+D*c)}}i.addGroup(J,n.length/3-J,0)}function pt(){let J=n.length/3,$=0;et(B,$),$+=B.length;for(let nt=0,gt=C.length;nt<gt;nt++){let ft=C[nt];et(ft,$),$+=ft.length}i.addGroup(J,n.length/3-J,1)}function et(J,$){let nt=J.length;for(;--nt>=0;){let gt=nt,ft=nt-1;ft<0&&(ft=J.length-1);for(let Vt=0,mt=c+m*2;Vt<mt;Vt++){let bt=D*Vt,yt=D*(Vt+1),Ct=$+gt+bt,F=$+ft+bt,Yt=$+ft+yt,Dt=$+gt+yt;Ut(Ct,F,Yt,Dt)}}}function dt(J,$,nt){l.push(J),l.push($),l.push(nt)}function ie(J,$,nt){Zt(J),Zt($),Zt(nt);let gt=n.length/3,ft=x.generateTopUV(i,n,gt-3,gt-2,gt-1);ee(ft[0]),ee(ft[1]),ee(ft[2])}function Ut(J,$,nt,gt){Zt(J),Zt($),Zt(gt),Zt($),Zt(nt),Zt(gt);let ft=n.length/3,Vt=x.generateSideWallUV(i,n,ft-6,ft-3,ft-2,ft-1);ee(Vt[0]),ee(Vt[1]),ee(Vt[3]),ee(Vt[1]),ee(Vt[2]),ee(Vt[3])}function Zt(J){n.push(l[J*3+0]),n.push(l[J*3+1]),n.push(l[J*3+2])}function ee(J){r.push(J.x),r.push(J.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return sv(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let n=t.options.extrudePath;return n!==void 0&&(t.options.extrudePath=new Vu[n.type]().fromJSON(n)),new s(i,t.options)}},nv={generateTopUV:function(s,t,e,i,n){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],h=t[n*3],c=t[n*3+1];return[new _t(r,a),new _t(o,l),new _t(h,c)]},generateSideWallUV:function(s,t,e,i,n,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],h=t[i*3],c=t[i*3+1],u=t[i*3+2],d=t[n*3],f=t[n*3+1],p=t[n*3+2],v=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-c)<Math.abs(a-h)?[new _t(a,1-l),new _t(h,1-u),new _t(d,1-p),new _t(v,1-g)]:[new _t(o,1-l),new _t(c,1-u),new _t(f,1-p),new _t(m,1-g)]}};function sv(s,t,e){if(e.shapes=[],Array.isArray(s))for(let i=0,n=s.length;i<n;i++){let r=s[i];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Za=class s extends Ua{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,n=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(n,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}};var Bi=class s extends Ua{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Fs=class s extends He{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),h=o+1,c=l+1,u=t/o,d=e/l,f=[],p=[],v=[],m=[];for(let g=0;g<c;g++){let x=g*d-a;for(let _=0;_<h;_++){let b=_*u-r;p.push(b,-x,0),v.push(0,0,1),m.push(_/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<o;x++){let _=x+h*g,b=x+h*(g+1),w=x+1+h*(g+1),S=x+1+h*g;f.push(_,b,S),f.push(b,w,S)}this.setIndex(f),this.setAttribute("position",new ye(p,3)),this.setAttribute("normal",new ye(v,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var ja=class s extends He{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new k,d=new k,f=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){let x=[],_=g/i,b=a+_*o,w=t*Math.cos(b),S=Math.sqrt(t*t-w*w),y=0;g===0&&a===0?y=.5/e:g===i&&l===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let N=M/e,E=n+N*r;u.x=-S*Math.cos(E),u.y=w,u.z=S*Math.sin(E),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(N+y,1-_),x.push(h++)}c.push(x)}for(let g=0;g<i;g++)for(let x=0;x<e;x++){let _=c[g][x+1],b=c[g][x],w=c[g+1][x],S=c[g+1][x+1];(g!==0||a>0)&&f.push(_,b,S),(g!==i-1||l<Math.PI)&&f.push(b,w,S)}this.setIndex(f),this.setAttribute("position",new ye(p,3)),this.setAttribute("normal",new ye(v,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var oi=class s extends He{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let l=[],h=[],c=[],u=[],d=new k,f=new k,p=new k;for(let v=0;v<=i;v++){let m=a+v/i*o;for(let g=0;g<=n;g++){let x=g/n*r;f.x=(t+e*Math.cos(m))*Math.cos(x),f.y=(t+e*Math.cos(m))*Math.sin(x),f.z=e*Math.sin(m),h.push(f.x,f.y,f.z),d.x=t*Math.cos(x),d.y=t*Math.sin(x),p.subVectors(f,d).normalize(),c.push(p.x,p.y,p.z),u.push(g/n),u.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=n;m++){let g=(n+1)*v+m-1,x=(n+1)*(v-1)+m-1,_=(n+1)*(v-1)+m,b=(n+1)*v+m;l.push(g,x,b),l.push(x,_,b)}this.setIndex(l),this.setAttribute("position",new ye(h,3)),this.setAttribute("normal",new ye(c,3)),this.setAttribute("uv",new ye(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Vs(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Np(n))n.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Np(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Ci(s){let t={};for(let e=0;e<s.length;e++){let i=Vs(s[e]);for(let n in i)t[n]=i[n]}return t}function Np(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function rv(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Sd(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var Pm={clone:Vs,merge:Ci},av=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ov=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=av,this.fragmentShader=ov,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Vs(t.uniforms),this.uniformsGroups=rv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new ae().setHex(n.value);break;case"v2":this.uniforms[i].value=new _t().fromArray(n.value);break;case"v3":this.uniforms[i].value=new k().fromArray(n.value);break;case"v4":this.uniforms[i].value=new ge().fromArray(n.value);break;case"m3":this.uniforms[i].value=new re().fromArray(n.value);break;case"m4":this.uniforms[i].value=new le().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Nl=class extends be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var kl=class extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Fl=class extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function pr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function al(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var hs=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zl=class extends hs{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bu,endingEnd:Bu}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ou:r=t,o=2*e-i;break;case Gu:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ou:a=t,l=2*i-e;break;case Gu:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let h=(i-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-i),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,_=(-1-f)*m+(1.5+f)*v+.5*p,b=f*m-f*v;for(let w=0;w!==o;++w)r[w]=g*a[c+w]+x*a[h+w]+_*a[l+w]+b*a[u+w];return r}},Ul=class extends hs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(i-e)/(n-e),u=1-c;for(let d=0;d!==o;++d)r[d]=a[h+d]*u+a[l+d]*c;return r}},Bl=class extends hs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},Ol=class extends hs{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let p=(i-e)/(n-e),v=1-p;for(let m=0;m!==o;++m)r[m]=a[h+m]*v+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[h+p],m=a[l+p],g=f*d+p*2,x=u[g],_=u[g+1],b=t*d+p*2,w=c[b],S=c[b+1],y=hv(i,e,x,w,n);r[p]=Im(y,v,_,S,m)}return r}};function Im(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function lv(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function hv(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=Im(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=lv(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var $i=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=pr(e,this.TimeBufferType),this.values=pr(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:pr(t.times,Array),values:pr(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),al(t.settings)&&(i.settings={inTangents:pr(t.settings.inTangents,Array),outTangents:pr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ul(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ol(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wa:e=this.InterpolantFactoryMethodDiscrete;break;case bl:e=this.InterpolantFactoryMethodLinear;break;case hl:e=this.InterpolantFactoryMethodSmooth;break;case Uu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return te("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return bl;case this.InterpolantFactoryMethodSmooth:return hl;case this.InterpolantFactoryMethodBezier:return Uu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;al(this.settings)&&(kp(this.settings.inTangents,t),kp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;al(this.settings)&&(Fp(this.settings.inTangents,t),Fp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(se("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(se("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){se("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){se("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Jg(n))for(let o=0,l=n.length;o!==l;++o){let h=n[o];if(isNaN(h)){se("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===hl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(n)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let v=e[u+p];if(v!==e[d+p]||v!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,al(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function kp(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Fp(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}$i.prototype.ValueTypeName="";$i.prototype.TimeBufferType=Float32Array;$i.prototype.ValueBufferType=Float32Array;$i.prototype.DefaultInterpolation=bl;var cs=class extends $i{constructor(t,e,i){super(t,e,i)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=wa;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var Gl=class extends $i{constructor(t,e,i,n){super(t,e,i,n)}};Gl.prototype.ValueTypeName="color";var Vl=class extends $i{constructor(t,e,i,n){super(t,e,i,n)}};Vl.prototype.ValueTypeName="number";var Hl=class extends hs{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),h=t*o;for(let c=h+o;h!==c;h+=4)tn.slerpFlat(r,0,a,h-o,a,h,l);return r}},Ka=class extends $i{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Hl(this.times,this.values,this.getValueSize(),t)}};Ka.prototype.ValueTypeName="quaternion";Ka.prototype.InterpolantFactoryMethodSmooth=void 0;var us=class extends $i{constructor(t,e,i){super(t,e,i)}};us.prototype.ValueTypeName="string";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=wa;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends $i{constructor(t,e,i,n){super(t,e,i,n)}};Wl.prototype.ValueTypeName="vector";var ul={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(zp(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!zp(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function zp(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Xl=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,r===!1&&n.onStart!==void 0&&n.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,n.onProgress!==void 0&&n.onProgress(c,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(c){n.onError!==void 0&&n.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],p=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Lm=new Xl,Lr=class{constructor(t){this.manager=t!==void 0?t:Lm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Lr.DEFAULT_MATERIAL_NAME="__DEFAULT";var mr=new WeakMap,ql=class extends Lr{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ul.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=mr.get(a);u===void 0&&(u=[],mr.set(a,u)),u.push({onLoad:e,onError:n})}return a}let o=Mr("img");function l(){c(),e&&e(this);let u=mr.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}mr.delete(this),r.manager.itemEnd(t)}function h(u){c(),n&&n(u),ul.remove(`image:${t}`);let d=mr.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}mr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ul.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ja=class extends Lr{constructor(t){super(t)}load(t,e,i,n){let r=new Di,a=new ql(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}};var ol=new k,ll=new tn,gn=new k,Qa=class extends Ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ol,ll,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,ll,gn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(ol,ll,gn),gn.x===1&&gn.y===1&&gn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ol,ll,gn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},os=new k,Up=new _t,Bp=new _t,Ue=class extends Qa{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Sr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Sr*2*Math.atan(Math.tan(xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){os.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(os.x,os.y).multiplyScalar(-t/os.z),os.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(os.x,os.y).multiplyScalar(-t/os.z)}getViewSize(t,e){return this.getViewBounds(t,Up,Bp),e.subVectors(Bp,Up)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xr*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/h,n*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ds=class extends Qa{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var gr=-90,vr=1,Dr=class extends Ni{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ue(gr,vr,t,e);n.layers=this.layers,this.add(n);let r=new Ue(gr,vr,t,e);r.layers=this.layers,this.add(r);let a=new Ue(gr,vr,t,e);a.layers=this.layers,this.add(a);let o=new Ue(gr,vr,t,e);o.layers=this.layers,this.add(o);let l=new Ue(gr,vr,t,e);l.layers=this.layers,this.add(l);let h=new Ue(gr,vr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===_i)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Aa)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Yl=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Td="\\[\\]\\.:\\/",cv=new RegExp("["+Td+"]","g"),Ad="[^"+Td+"]",uv="[^"+Td.replace("\\.","")+"]",dv=/((?:WC+[\/:])*)/.source.replace("WC",Ad),fv=/(WCOD+)?/.source.replace("WCOD",uv),pv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ad),mv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ad),gv=new RegExp("^"+dv+fv+pv+mv+"$"),vv=["material","materials","bones","map"],qu=class{constructor(t,e,i){let n=i||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ze=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cv,"")}static parseTrackName(t){let e=gv.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);vv.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){se("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){se("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){se("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){se("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){se("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){se("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[n];if(a===void 0){let h=e.nodeName;se("PropertyBinding: Trying to update property for track: "+h+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){se("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=qu;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qM=new Float32Array(1);var Ld=class Ld{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Ld.prototype.isMatrix2=!0;var Yu=Ld;function Ed(s,t,e,i){let n=xv(i);switch(e){case dd:return s*t;case eh:return s*t/n.components*n.byteLength;case ih:return s*t/n.components*n.byteLength;case nn:return s*t*2/n.components*n.byteLength;case nh:return s*t*2/n.components*n.byteLength;case fd:return s*t*3/n.components*n.byteLength;case Ei:return s*t*4/n.components*n.byteLength;case sh:return s*t*4/n.components*n.byteLength;case so:case ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ao:case oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ah:case lh:return Math.max(s,16)*Math.max(t,8)/4;case rh:case oh:return Math.max(s,8)*Math.max(t,8)/2;case hh:case ch:case dh:case fh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case uh:case lo:case ph:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mh:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case gh:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case vh:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case xh:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case yh:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case bh:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case _h:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Mh:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case wh:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Th:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ah:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Eh:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Ch:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Rh:case Ph:case Ih:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Lh:case Dh:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ho:case Nh:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xv(s){switch(s){case $e:case ld:return{byteLength:1,components:1};case Fr:case hd:case Ai:return{byteLength:2,components:1};case Ql:case th:return{byteLength:2,components:4};case Zi:case Jl:case Ti:return{byteLength:4,components:1};case cd:case ud:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function t0(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function bv(s){let t=new WeakMap;function e(o,l){let h=o.array,c=o.usage,u=h.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=s.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=s.SHORT;else if(h instanceof Uint32Array)f=s.UNSIGNED_INT;else if(h instanceof Int32Array)f=s.INT;else if(h instanceof Int8Array)f=s.BYTE;else if(h instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,h){let c=l.array,u=l.updateRanges;if(s.bindBuffer(h,o),u.length===0)s.bufferSubData(h,0,c);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let v=u[f];s.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:n,remove:r,update:a}}var _v=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mv=`#ifdef USE_ALPHAHASH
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
#endif`,wv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Av=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ev=`#ifdef USE_AOMAP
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
#endif`,Cv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rv=`#ifdef USE_BATCHING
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
#endif`,Pv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Iv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nv=`#ifdef USE_IRIDESCENCE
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
#endif`,kv=`#ifdef USE_BUMPMAP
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
#endif`,Fv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ov=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Gv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Hv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wv=`#define PI 3.141592653589793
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
} // validated`,Xv=`vec3 transformedNormal = objectNormal;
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
#endif`,qv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$v=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jv="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jv=`#ifdef USE_ENVMAP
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
#endif`,Qv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tx=`#ifdef USE_ENVMAP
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
#endif`,ex=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ox=`#ifdef USE_GRADIENTMAP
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
}`,lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ux=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,dx=`#ifdef USE_ENVMAP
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
#endif`,fx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vx=`PhysicalMaterial material;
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
#endif`,xx=`uniform sampler2D dfgLUT;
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
}`,yx=`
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
#endif`,bx=`#if defined( RE_IndirectDiffuse )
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
#endif`,_x=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ex=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Px=`#if defined( USE_POINTS_UV )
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
#endif`,Ix=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nx=`#if defined( USE_MORPHCOLORS )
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
#endif`,kx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fx=`#ifdef USE_MORPHTARGETS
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
#endif`,zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ux=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ox=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hx=`#ifdef USE_NORMALMAP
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
#endif`,Wx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ty=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ey=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ry=`float getShadowMask() {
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
}`,ay=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oy=`#ifdef USE_SKINNING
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
#endif`,ly=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hy=`#ifdef USE_SKINNING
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
#endif`,cy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,dy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,py=`#ifdef USE_TRANSMISSION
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
#endif`,my=`#ifdef USE_TRANSMISSION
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,by=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_y=`uniform sampler2D t2D;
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
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wy=`uniform float backgroundBlurriness;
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
}`,Sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ty=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ay=`#include <common>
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
}`,Ey=`#if DEPTH_PACKING == 3200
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
}`,Cy=`#define DISTANCE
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
}`,Ry=`#define DISTANCE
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
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ly=`uniform float scale;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,Ny=`#include <common>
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
}`,ky=`uniform vec3 diffuse;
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
}`,Fy=`#define LAMBERT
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
}`,zy=`#define LAMBERT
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
}`,Uy=`#define MATCAP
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
}`,By=`#define MATCAP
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
}`,Oy=`#define NORMAL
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
}`,Gy=`#define NORMAL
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
}`,Vy=`#define PHONG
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
}`,Hy=`#define PHONG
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
}`,Wy=`#define STANDARD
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
}`,Xy=`#define STANDARD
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
}`,qy=`#define TOON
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
}`,Yy=`#define TOON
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
}`,$y=`uniform float size;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,jy=`#include <common>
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
}`,Ky=`uniform vec3 color;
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
}`,Jy=`uniform float rotation;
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
}`,Qy=`uniform vec3 diffuse;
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
}`,me={alphahash_fragment:_v,alphahash_pars_fragment:Mv,alphamap_fragment:wv,alphamap_pars_fragment:Sv,alphatest_fragment:Tv,alphatest_pars_fragment:Av,aomap_fragment:Ev,aomap_pars_fragment:Cv,batching_pars_vertex:Rv,batching_vertex:Pv,begin_vertex:Iv,beginnormal_vertex:Lv,bsdfs:Dv,iridescence_fragment:Nv,bumpmap_pars_fragment:kv,clipping_planes_fragment:Fv,clipping_planes_pars_fragment:zv,clipping_planes_pars_vertex:Uv,clipping_planes_vertex:Bv,color_fragment:Ov,color_pars_fragment:Gv,color_pars_vertex:Vv,color_vertex:Hv,common:Wv,defaultnormal_vertex:Xv,displacementmap_pars_vertex:qv,displacementmap_vertex:Yv,emissivemap_fragment:$v,emissivemap_pars_fragment:Zv,colorspace_fragment:jv,colorspace_pars_fragment:Kv,envmap_fragment:Jv,envmap_common_pars_fragment:Qv,envmap_pars_fragment:tx,envmap_pars_vertex:ex,envmap_physical_pars_fragment:dx,envmap_vertex:ix,fog_vertex:nx,fog_pars_vertex:sx,fog_fragment:rx,fog_pars_fragment:ax,gradientmap_pars_fragment:ox,lightmap_pars_fragment:lx,lights_lambert_fragment:hx,lights_lambert_pars_fragment:cx,lights_pars_begin:ux,lights_toon_fragment:fx,lights_toon_pars_fragment:px,lights_phong_fragment:mx,lights_phong_pars_fragment:gx,lights_physical_fragment:vx,lights_physical_pars_fragment:xx,lights_fragment_begin:yx,lights_fragment_maps:bx,lights_fragment_end:_x,lightprobes_pars_fragment:Mx,logdepthbuf_fragment:wx,logdepthbuf_pars_fragment:Sx,logdepthbuf_pars_vertex:Tx,logdepthbuf_vertex:Ax,map_fragment:Ex,map_pars_fragment:Cx,map_particle_fragment:Rx,map_particle_pars_fragment:Px,metalnessmap_fragment:Ix,metalnessmap_pars_fragment:Lx,morphinstance_vertex:Dx,morphcolor_vertex:Nx,morphnormal_vertex:kx,morphtarget_pars_vertex:Fx,morphtarget_vertex:zx,normal_fragment_begin:Ux,normal_fragment_maps:Bx,normal_pars_fragment:Ox,normal_pars_vertex:Gx,normal_vertex:Vx,normalmap_pars_fragment:Hx,clearcoat_normal_fragment_begin:Wx,clearcoat_normal_fragment_maps:Xx,clearcoat_pars_fragment:qx,iridescence_pars_fragment:Yx,opaque_fragment:$x,packing:Zx,premultiplied_alpha_fragment:jx,project_vertex:Kx,dithering_fragment:Jx,dithering_pars_fragment:Qx,roughnessmap_fragment:ty,roughnessmap_pars_fragment:ey,shadowmap_pars_fragment:iy,shadowmap_pars_vertex:ny,shadowmap_vertex:sy,shadowmask_pars_fragment:ry,skinbase_vertex:ay,skinning_pars_vertex:oy,skinning_vertex:ly,skinnormal_vertex:hy,specularmap_fragment:cy,specularmap_pars_fragment:uy,tonemapping_fragment:dy,tonemapping_pars_fragment:fy,transmission_fragment:py,transmission_pars_fragment:my,uv_pars_fragment:gy,uv_pars_vertex:vy,uv_vertex:xy,worldpos_vertex:yy,background_vert:by,background_frag:_y,backgroundCube_vert:My,backgroundCube_frag:wy,cube_vert:Sy,cube_frag:Ty,depth_vert:Ay,depth_frag:Ey,distance_vert:Cy,distance_frag:Ry,equirect_vert:Py,equirect_frag:Iy,linedashed_vert:Ly,linedashed_frag:Dy,meshbasic_vert:Ny,meshbasic_frag:ky,meshlambert_vert:Fy,meshlambert_frag:zy,meshmatcap_vert:Uy,meshmatcap_frag:By,meshnormal_vert:Oy,meshnormal_frag:Gy,meshphong_vert:Vy,meshphong_frag:Hy,meshphysical_vert:Wy,meshphysical_frag:Xy,meshtoon_vert:qy,meshtoon_frag:Yy,points_vert:$y,points_frag:Zy,shadow_vert:jy,shadow_frag:Ky,sprite_vert:Jy,sprite_frag:Qy},kt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},wn={basic:{uniforms:Ci([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.fog]),vertexShader:me.meshbasic_vert,fragmentShader:me.meshbasic_frag},lambert:{uniforms:Ci([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:me.meshlambert_vert,fragmentShader:me.meshlambert_frag},phong:{uniforms:Ci([kt.common,kt.specularmap,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,kt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:me.meshphong_vert,fragmentShader:me.meshphong_frag},standard:{uniforms:Ci([kt.common,kt.envmap,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.roughnessmap,kt.metalnessmap,kt.fog,kt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag},toon:{uniforms:Ci([kt.common,kt.aomap,kt.lightmap,kt.emissivemap,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.gradientmap,kt.fog,kt.lights,{emissive:{value:new ae(0)}}]),vertexShader:me.meshtoon_vert,fragmentShader:me.meshtoon_frag},matcap:{uniforms:Ci([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,kt.fog,{matcap:{value:null}}]),vertexShader:me.meshmatcap_vert,fragmentShader:me.meshmatcap_frag},points:{uniforms:Ci([kt.points,kt.fog]),vertexShader:me.points_vert,fragmentShader:me.points_frag},dashed:{uniforms:Ci([kt.common,kt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:me.linedashed_vert,fragmentShader:me.linedashed_frag},depth:{uniforms:Ci([kt.common,kt.displacementmap]),vertexShader:me.depth_vert,fragmentShader:me.depth_frag},normal:{uniforms:Ci([kt.common,kt.bumpmap,kt.normalmap,kt.displacementmap,{opacity:{value:1}}]),vertexShader:me.meshnormal_vert,fragmentShader:me.meshnormal_frag},sprite:{uniforms:Ci([kt.sprite,kt.fog]),vertexShader:me.sprite_vert,fragmentShader:me.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:me.background_vert,fragmentShader:me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:me.backgroundCube_vert,fragmentShader:me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:me.cube_vert,fragmentShader:me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:me.equirect_vert,fragmentShader:me.equirect_frag},distance:{uniforms:Ci([kt.common,kt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:me.distance_vert,fragmentShader:me.distance_frag},shadow:{uniforms:Ci([kt.lights,kt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:me.shadow_vert,fragmentShader:me.shadow_frag}};wn.physical={uniforms:Ci([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:me.meshphysical_vert,fragmentShader:me.meshphysical_frag};var kh={r:0,b:0,g:0},tb=new le,e0=new re;e0.set(-1,0,0,0,1,0,0,0,1);function eb(s,t,e,i,n,r){let a=new ae(0),o=n===!0?0:1,l,h,c=null,u=0,d=null;function f(x){let _=x.isScene===!0?x.background:null;if(_&&_.isTexture){let b=x.backgroundBlurriness>0;_=t.get(_,b)}return _}function p(x){let _=!1,b=f(x);b===null?m(a,o):b&&b.isColor&&(m(b,1),_=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||_)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(x,_){let b=f(_);b&&b.isCubeTexture?(h===void 0&&(h=new Bt(new Vn(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:Vs(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Fi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=b,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tb.makeRotationFromEuler(_.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(e0),h.material.toneMapped=we.getTransfer(b.colorSpace)!==Re,(c!==b||u!==b.version||d!==s.toneMapping)&&(h.material.needsUpdate=!0,c=b,u=b.version,d=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Bt(new Fs(2,2),new be({name:"BackgroundMaterial",uniforms:Vs(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=we.getTransfer(b.colorSpace)!==Re,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(c!==b||u!==b.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,c=b,u=b.version,d=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,_){x.getRGB(kh,Sd(s)),e.buffers.color.setClear(kh.r,kh.g,kh.b,_,r)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,_=1){a.set(x),o=_,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,m(a,o)},render:p,addToRenderList:v,dispose:g}}function ib(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(C,L,U,P,B){let W=!1,D=u(C,P,U,L);r!==D&&(r=D,h(r.object)),W=f(C,P,U,B),W&&p(C,P,U,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,b(C,L,U,P),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return s.createVertexArray()}function h(C){return s.bindVertexArray(C)}function c(C){return s.deleteVertexArray(C)}function u(C,L,U,P){let B=P.wireframe===!0,W=i[L.id];W===void 0&&(W={},i[L.id]=W);let D=C.isInstancedMesh===!0?C.id:0,Y=W[D];Y===void 0&&(Y={},W[D]=Y);let V=Y[U.id];V===void 0&&(V={},Y[U.id]=V);let H=V[B];return H===void 0&&(H=d(l()),V[B]=H),H}function d(C){let L=[],U=[],P=[];for(let B=0;B<e;B++)L[B]=0,U[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:U,attributeDivisors:P,object:C,attributes:{},index:null}}function f(C,L,U,P){let B=r.attributes,W=L.attributes,D=0,Y=U.getAttributes();for(let V in Y)if(Y[V].location>=0){let j=B[V],ct=W[V];if(ct===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(ct=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(ct=C.instanceColor)),j===void 0||j.attribute!==ct||ct&&j.data!==ct.data)return!0;D++}return r.attributesNum!==D||r.index!==P}function p(C,L,U,P){let B={},W=L.attributes,D=0,Y=U.getAttributes();for(let V in Y)if(Y[V].location>=0){let j=W[V];j===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(j=C.instanceColor));let ct={};ct.attribute=j,j&&j.data&&(ct.data=j.data),B[V]=ct,D++}r.attributes=B,r.attributesNum=D,r.index=P}function v(){let C=r.newAttributes;for(let L=0,U=C.length;L<U;L++)C[L]=0}function m(C){g(C,0)}function g(C,L){let U=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;U[C]=1,P[C]===0&&(s.enableVertexAttribArray(C),P[C]=1),B[C]!==L&&(s.vertexAttribDivisor(C,L),B[C]=L)}function x(){let C=r.newAttributes,L=r.enabledAttributes;for(let U=0,P=L.length;U<P;U++)L[U]!==C[U]&&(s.disableVertexAttribArray(U),L[U]=0)}function _(C,L,U,P,B,W,D){D===!0?s.vertexAttribIPointer(C,L,U,B,W):s.vertexAttribPointer(C,L,U,P,B,W)}function b(C,L,U,P){v();let B=P.attributes,W=U.getAttributes(),D=L.defaultAttributeValues;for(let Y in W){let V=W[Y];if(V.location>=0){let H=B[Y];if(H===void 0&&(Y==="instanceMatrix"&&C.instanceMatrix&&(H=C.instanceMatrix),Y==="instanceColor"&&C.instanceColor&&(H=C.instanceColor)),H!==void 0){let j=H.normalized,ct=H.itemSize,K=t.get(H);if(K===void 0)continue;let R=K.buffer,lt=K.type,Q=K.bytesPerElement,pt=lt===s.INT||lt===s.UNSIGNED_INT||H.gpuType===Jl;if(H.isInterleavedBufferAttribute){let et=H.data,dt=et.isInterleavedBuffer===!0?et.stride:et.itemSize,ie=H.offset;if(et.isInstancedInterleavedBuffer||et.isInstancedBufferAttribute){for(let Ut=0;Ut<V.locationSize;Ut++)g(V.location+Ut,et.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Ut=0;Ut<V.locationSize;Ut++)m(V.location+Ut);s.bindBuffer(s.ARRAY_BUFFER,R);for(let Ut=0;Ut<V.locationSize;Ut++)_(V.location+Ut,ct/V.locationSize,lt,j,dt*Q,(ie+ct/V.locationSize*Ut)*Q,pt)}else{if(H.isInstancedBufferAttribute){for(let et=0;et<V.locationSize;et++)g(V.location+et,H.meshPerAttribute);C.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let et=0;et<V.locationSize;et++)m(V.location+et);s.bindBuffer(s.ARRAY_BUFFER,R);for(let et=0;et<V.locationSize;et++)_(V.location+et,ct/V.locationSize,lt,j,ct*Q,ct/V.locationSize*et*Q,pt)}}else if(D!==void 0){let j=D[Y];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(V.location,j);break;case 3:s.vertexAttrib3fv(V.location,j);break;case 4:s.vertexAttrib4fv(V.location,j);break;default:s.vertexAttrib1fv(V.location,j)}}}}x()}function w(){N();for(let C in i){let L=i[C];for(let U in L){let P=L[U];for(let B in P){let W=P[B];for(let D in W)c(W[D].object),delete W[D];delete P[B]}}delete i[C]}}function S(C){if(i[C.id]===void 0)return;let L=i[C.id];for(let U in L){let P=L[U];for(let B in P){let W=P[B];for(let D in W)c(W[D].object),delete W[D];delete P[B]}}delete i[C.id]}function y(C){for(let L in i){let U=i[L];for(let P in U){let B=U[P];if(B[C.id]===void 0)continue;let W=B[C.id];for(let D in W)c(W[D].object),delete W[D];delete B[C.id]}}}function M(C){for(let L in i){let U=i[L],P=C.isInstancedMesh===!0?C.id:0,B=U[P];if(B!==void 0){for(let W in B){let D=B[W];for(let Y in D)c(D[Y].object),delete D[Y];delete B[W]}delete U[P],Object.keys(U).length===0&&delete i[L]}}}function N(){E(),a=!0,r!==n&&(r=n,h(r.object))}function E(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:N,resetDefaultState:E,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function nb(s,t,e){let i;function n(l){i=l}function r(l,h){s.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,c){c!==0&&(s.drawArraysInstanced(i,l,h,c),e.update(h,i,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,c);let d=0;for(let f=0;f<c;f++)d+=h[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function sb(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(y){return!(y!==Ei&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let M=y===Ai&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==$e&&y!==Ti&&!M&&i.convert(y)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(te("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),b=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:b,maxSamples:w,samples:S}}function rb(s){let t=this,e=null,i=0,n=!1,r=!1,a=new cn,o=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,g=s.get(u);if(!n||p===null||p.length===0||r&&!m)r?c(null):h();else{let x=r?0:i,_=x*4,b=g.clippingState||null;l.value=b,b=c(p,d,_,f);for(let w=0;w!==_;++w)b[w]=e[w];g.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function c(u,d,f,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let g=f+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let _=0,b=f;_!==v;++_,b+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var fo=class extends De{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Da(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Vn(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:Vs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fi,blending:zs});r.uniforms.tEquirect.value=e;let a=new Bt(n,r),o=e.minFilter;return e.minFilter===Hn&&(e.minFilter=Ve),new Dr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Dm=256,ab=3,ob=20,i0=256,n0=16,lb=3,hb=new k,cb=new ae,zh=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Dr(1,10,null),this._boxMesh=new Bt(new Vn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=hb}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(cb));let m=new Dr(i,n,c);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=v,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=km(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Dm,_d(t))}_fromTexture(t,e){t.mapping===Bs||t.mapping===kr?this._setSize(t.image.length===0?Dm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Nm(t,!1,!1),i=Math.log2(t)-ab;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Nm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Bs||t.mapping===kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=km()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ub(),this._integrationMaterial=db());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/n0);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-lb)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(i0*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=fb());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Nm(s,t,e){return new fo(s,{minFilter:Hn,generateMipmaps:t,type:Ai,colorSpace:Sa,depthBuffer:e})}function po(s,t,e){return new be({name:s,uniforms:t,vertexShader:me.cube_vert,fragmentShader:e,side:Fi,blending:zs,depthTest:!1,depthWrite:!1})}function ub(){return po("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${i0}u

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
	`)}function db(){return po("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:n0}},`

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
	`)}function fb(){return po("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ob}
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
	`)}function km(){return po("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Fm(){return po("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function pb(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Zl||f===jl)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new fo(p.height);return v.fromEquirectangularTexture(s,d),t.set(d,v),d.addEventListener("dispose",h),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Zl||f===jl,v=f===Bs||f===kr;if(p||v){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new zh(s)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let x=d.image;return p&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new zh(s)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",c),m.texture):null}}}return d}function o(d,f){return f===Zl?d.mapping=Bs:f===jl&&(d.mapping=kr),d}function l(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function mb(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&ya("WebGLRenderer: "+i+" extension not supported."),n}}}function gb(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function c(p){let v=p.attributes;for(let m in v)t.update(v[m],s.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=v!==null?v.array.length:m.array.length/3-1,_=m.count>=65535?Pa:Ra,b=new _(Math.ceil(x/3)*6,1),w=b.array;if(v!==null){let y=v.array;g=v.version;for(let M=0,N=0;M<x;M+=3){let E=y[M+0],C=y[M+1],L=y[M+2];w[N++]=E,w[N++]=C,w[N++]=C,w[N++]=L,w[N++]=L,w[N++]=E}}else{g=m.version;for(let y=0,M=0;y<x;y+=3){let N=y+0,E=y+1,C=y+2;w[M++]=N,w[M++]=E,w[M++]=E,w[M++]=C,w[M++]=C,w[M++]=N}}b.version=g;let S=r.get(p);S&&t.remove(S),r.set(p,b)}function d(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in n){let v=n[p].deref();v!==void 0&&l(v)}}return{get:h,update:c,getWireframeAttribute:d,dispose:f}}function vb(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function h(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function c(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let v=0;for(let m=0;m<f;m++)v+=d[m];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function xb(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:se("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function yb(s,t,e){let i=new WeakMap,n=new ge;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=i.get(o);if(d===void 0||d.count!==u){let N=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",N)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),v===!0&&(_=3);let b=o.attributes.position.count*_,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*w*4*u),y=new Ea(S,b,w,u);y.type=Ti,y.needsUpdate=!0;let M=_*4;for(let E=0;E<u;E++){let C=m[E],L=g[E],U=x[E],P=b*w*4*E;for(let B=0;B<C.count;B++){let W=B*M;f===!0&&(n.fromBufferAttribute(C,B),S[P+W+0]=n.x,S[P+W+1]=n.y,S[P+W+2]=n.z,S[P+W+3]=0),p===!0&&(n.fromBufferAttribute(L,B),S[P+W+4]=n.x,S[P+W+5]=n.y,S[P+W+6]=n.z,S[P+W+7]=0),v===!0&&(n.fromBufferAttribute(U,B),S[P+W+8]=n.x,S[P+W+9]=n.y,S[P+W+10]=n.z,S[P+W+11]=U.itemSize===4?n.w:1)}}d={count:u,texture:y,size:new _t(b,w)},i.set(o,d),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",h)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function bb(s,t,e,i,n){let r=new WeakMap;function a(h){let c=n.render.frame,u=h.geometry,d=t.get(h,u);if(r.get(d)!==c&&(t.update(d),r.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,s.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return d}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var _b={[td]:"LINEAR_TONE_MAPPING",[ed]:"REINHARD_TONE_MAPPING",[id]:"CINEON_TONE_MAPPING",[nd]:"ACES_FILMIC_TONE_MAPPING",[rd]:"AGX_TONE_MAPPING",[ad]:"NEUTRAL_TONE_MAPPING",[sd]:"CUSTOM_TONE_MAPPING"};function Mb(s,t,e,i,n,r){let a=new De(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new He;c.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ye([0,2,0,0,2,0],2));let u=new Nl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Bt(c,u),f=new ds(-1,1,1,-1,0,1),p=null,v=null,m=!1,g,x=null,_=[],b=!1;this.setSize=function(w,S){a.setSize(w,S),o!==null&&o.setSize(w,S),l!==null&&l.setSize(w,S);for(let y=0;y<_.length;y++){let M=_[y];M.setSize&&M.setSize(w,S)}},this.setEffects=function(w){_=w,b=_.length>0&&_[0].isRenderPass===!0;let S=a.width,y=a.height;_.length>0&&o===null&&(o=new De(S,y,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new De(S,y,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let M=n===!0&&_.some(N=>N.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&h===null&&(h=new Si(S,y),r===!0&&(h.format=Wn,h.type=Os)),a.dispose(),a.depthTexture=M?h:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let N=0;N<_.length;N++){let E=_[N];E.setSize&&E.setSize(S,y),M&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(h)}},this.begin=function(w,S){if(m||w.toneMapping===_n&&_.length===0)return!1;if(x=S,S!==null){let y=S.width,M=S.height;(a.width!==y||a.height!==M)&&this.setSize(y,M)}return b===!1&&w.setRenderTarget(a),g=w.toneMapping,w.toneMapping=_n,!0},this.hasRenderPass=function(){return b},this.end=function(w,S){w.toneMapping=g,m=!0;let y=a,M=o;for(let N=0;N<_.length;N++){let E=_[N];E.enabled!==!1&&(E.render(w,M,y,S),E.needsSwap!==!1&&(y=M,M=M===o?l:o))}if(p!==w.outputColorSpace||v!==w.toneMapping){p=w.outputColorSpace,v=w.toneMapping,u.defines={},we.getTransfer(p)===Re&&(u.defines.SRGB_TRANSFER="");let N=_b[v];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,w.setRenderTarget(x),w.render(d,f),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),u.dispose()}}var s0=new Di,r0=new Si(1,1),a0=new Na(1),o0=new Ea,l0=new wl,h0=new Da,zm=[],Um=[],Bm=new Float32Array(16),Om=new Float32Array(9),Gm=new Float32Array(4);function Ur(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=zm[n];if(r===void 0&&(r=new Float32Array(n),zm[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function ti(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ei(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Bh(s,t){let e=Um[t];e===void 0&&(e=new Int32Array(t),Um[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function wb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Sb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;s.uniform2fv(this.addr,t),ei(e,t)}}function Tb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ti(e,t))return;s.uniform3fv(this.addr,t),ei(e,t)}}function Ab(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;s.uniform4fv(this.addr,t),ei(e,t)}}function Eb(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;Gm.set(i),s.uniformMatrix2fv(this.addr,!1,Gm),ei(e,i)}}function Cb(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;Om.set(i),s.uniformMatrix3fv(this.addr,!1,Om),ei(e,i)}}function Rb(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(ti(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ei(e,t)}else{if(ti(e,i))return;Bm.set(i),s.uniformMatrix4fv(this.addr,!1,Bm),ei(e,i)}}function Pb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Ib(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;s.uniform2iv(this.addr,t),ei(e,t)}}function Lb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;s.uniform3iv(this.addr,t),ei(e,t)}}function Db(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;s.uniform4iv(this.addr,t),ei(e,t)}}function Nb(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function kb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ti(e,t))return;s.uniform2uiv(this.addr,t),ei(e,t)}}function Fb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ti(e,t))return;s.uniform3uiv(this.addr,t),ei(e,t)}}function zb(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ti(e,t))return;s.uniform4uiv(this.addr,t),ei(e,t)}}function Oh(s){return s.version===0&&(s.compareFunction=vd,s.needsUpdate=!0),s}function Ub(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=Oh(r0):r=s0,e.setTexture2D(t||r,n)}function Bb(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||l0,n)}function Ob(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Oh(a0):r=h0,e.setTextureCube(t||r,n)}function Gb(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||o0,n)}function Vb(s){switch(s){case 5126:return wb;case 35664:return Sb;case 35665:return Tb;case 35666:return Ab;case 35674:return Eb;case 35675:return Cb;case 35676:return Rb;case 5124:case 35670:return Pb;case 35667:case 35671:return Ib;case 35668:case 35672:return Lb;case 35669:case 35673:return Db;case 5125:return Nb;case 36294:return kb;case 36295:return Fb;case 36296:return zb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ub;case 35679:case 36299:case 36307:return Bb;case 35680:case 36300:case 36308:case 36293:return Ob;case 36289:case 36303:case 36311:case 36292:return Gb}}function Hb(s,t){s.uniform1fv(this.addr,t)}function Wb(s,t){let e=Ur(t,this.size,2);s.uniform2fv(this.addr,e)}function Xb(s,t){let e=Ur(t,this.size,3);s.uniform3fv(this.addr,e)}function qb(s,t){let e=Ur(t,this.size,4);s.uniform4fv(this.addr,e)}function Yb(s,t){let e=Ur(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function $b(s,t){let e=Ur(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Zb(s,t){let e=Ur(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function jb(s,t){s.uniform1iv(this.addr,t)}function Kb(s,t){s.uniform2iv(this.addr,t)}function Jb(s,t){s.uniform3iv(this.addr,t)}function Qb(s,t){s.uniform4iv(this.addr,t)}function t_(s,t){s.uniform1uiv(this.addr,t)}function e_(s,t){s.uniform2uiv(this.addr,t)}function i_(s,t){s.uniform3uiv(this.addr,t)}function n_(s,t){s.uniform4uiv(this.addr,t)}function s_(s,t,e){let i=this.cache,n=t.length,r=Bh(e,n);ti(i,r)||(s.uniform1iv(this.addr,r),ei(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=Oh(r0):a=s0;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function r_(s,t,e){let i=this.cache,n=t.length,r=Bh(e,n);ti(i,r)||(s.uniform1iv(this.addr,r),ei(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||l0,r[a])}function a_(s,t,e){let i=this.cache,n=t.length,r=Bh(e,n);ti(i,r)||(s.uniform1iv(this.addr,r),ei(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=Oh(a0):a=h0;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function o_(s,t,e){let i=this.cache,n=t.length,r=Bh(e,n);ti(i,r)||(s.uniform1iv(this.addr,r),ei(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||o0,r[a])}function l_(s){switch(s){case 5126:return Hb;case 35664:return Wb;case 35665:return Xb;case 35666:return qb;case 35674:return Yb;case 35675:return $b;case 35676:return Zb;case 5124:case 35670:return jb;case 35667:case 35671:return Kb;case 35668:case 35672:return Jb;case 35669:case 35673:return Qb;case 5125:return t_;case 36294:return e_;case 36295:return i_;case 36296:return n_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return o_}}var kd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Vb(e.type)}},Fd=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=l_(e.type)}},zd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Dd=/(\w+)(\])?(\[|\.)?/g;function Vm(s,t){s.seq.push(t),s.map[t.id]=t}function h_(s,t,e){let i=s.name,n=i.length;for(Dd.lastIndex=0;;){let r=Dd.exec(i),a=Dd.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===n){Vm(e,h===void 0?new kd(o,s,t):new Fd(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new zd(o),Vm(e,u)),e=u}}}var zr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);h_(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function Hm(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var c_=37297,u_=0;function d_(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Wm=new re;function f_(s){we._getMatrix(Wm,we.workingColorSpace,s);let t=`mat3( ${Wm.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(s)){case Ta:return[t,"LinearTransferOETF"];case Re:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Xm(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+d_(s.getShaderSource(t),o)}else return r}function p_(s,t){let e=f_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var m_={[td]:"Linear",[ed]:"Reinhard",[id]:"Cineon",[nd]:"ACESFilmic",[rd]:"AgX",[ad]:"Neutral",[sd]:"Custom"};function g_(s,t){let e=m_[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fh=new k;function v_(){we.getLuminanceCoefficients(Fh);let s=Fh.x.toFixed(4),t=Fh.y.toFixed(4),e=Fh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function y_(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function b_(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function uo(s){return s!==""}function qm(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ym(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var __=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ud(s){return s.replace(__,M_)}function M_(s,t){let e=me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ud(e)}var w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $m(s){return s.replace(w_,S_)}function S_(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Zm(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var T_={[to]:"SHADOWMAP_TYPE_PCF",[Nr]:"SHADOWMAP_TYPE_VSM"};function A_(s){return T_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var E_={[kr]:"ENVMAP_MODE_REFRACTION"};function C_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":E_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var R_={[Qu]:"ENVMAP_BLENDING_MULTIPLY",[om]:"ENVMAP_BLENDING_MIX",[lm]:"ENVMAP_BLENDING_ADD"};function P_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":R_[s.combine]||"ENVMAP_BLENDING_NONE"}function I_(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=A_(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=C_(e),u=P_(e),d=x_(e),f=y_(r),p=n.createProgram(),v,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(uo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(uo).join(`
`),m.length>0&&(m+=`
`)):(v=[Zm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),m=[Zm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_n?"#define TONE_MAPPING":"",e.toneMapping!==_n?me.tonemapping_pars_fragment:"",e.toneMapping!==_n?g_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",me.colorspace_pars_fragment,p_("linearToOutputTexel",e.outputColorSpace),v_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(uo).join(`
`)),a=Ud(a),a=qm(a,e),a=Ym(a,e),o=Ud(o),o=qm(o,e),o=Ym(o,e),a=$m(a),o=$m(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===xd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+v+a,_=g+m+o,b=Hm(n,n.VERTEX_SHADER,x),w=Hm(n,n.FRAGMENT_SHADER,_);n.attachShader(p,b),n.attachShader(p,w),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function S(E){if(s.debug.checkShaderErrors){let C=n.getProgramInfoLog(p)||"",L=n.getShaderInfoLog(b)||"",U=n.getShaderInfoLog(w)||"",P=C.trim(),B=L.trim(),W=U.trim(),D=!0,Y=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(D=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,b,w);else{let V=Xm(n,b,"vertex"),H=Xm(n,w,"fragment");se("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+P+`
`+V+`
`+H)}else P!==""?te("WebGLProgram: Program Info Log:",P):(B===""||W==="")&&(Y=!1);Y&&(E.diagnostics={runnable:D,programLog:P,vertexShader:{log:B,prefix:v},fragmentShader:{log:W,prefix:m}})}n.deleteShader(b),n.deleteShader(w),y=new zr(n,p),M=b_(n,p)}let y;this.getUniforms=function(){return y===void 0&&S(this),y};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=n.getProgramParameter(p,c_)),N},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=u_++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=w,this}var L_=0,Bd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Od(t),e.set(t,i)),i}},Od=class{constructor(t){this.id=L_++,this.code=t,this.usedTimes=0}};function D_(s){return s===nn||s===lo||s===ho}function N_(s,t,e,i,n,r){let a=new Ca,o=new Bd,l=new Set,h=[],c=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,M,N,E,C,L){let U=E.fog,P=C.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?E.environment:null,W=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,D=t.get(y.envMap||B,W),Y=d[y.type],V=i.precision;y.precision!==null&&(V=i.getMaxPrecision(y.precision),V!==y.precision&&te("WebGLProgram.getParameters:",y.precision,"not supported, using",V,"instead."));let H=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,j=H!==void 0?H.length:0,ct=0;P.morphAttributes.position!==void 0&&(ct=1),P.morphAttributes.normal!==void 0&&(ct=2),P.morphAttributes.color!==void 0&&(ct=3);let K,R,lt,Q;if(Y){let Nt=wn[Y];K=Nt.vertexShader,R=Nt.fragmentShader}else{K=y.vertexShader,R=y.fragmentShader;let Nt=o.getVertexShaderStage(y),Pe=o.getFragmentShaderStage(y);o.update(y,Nt,Pe),lt=Nt.id,Q=Pe.id}let pt=s.getRenderTarget(),et=s.state.buffers.depth.getReversed(),dt=C.isInstancedMesh===!0,ie=C.isBatchedMesh===!0,Ut=!!y.map,Zt=!!y.matcap,ee=!!D,J=ee&&D.isPMREMTexture===!0,$=!!y.aoMap,nt=!!y.lightMap,gt=!!y.bumpMap&&y.wireframe===!1,ft=!!y.normalMap,Vt=!!y.displacementMap,mt=!!y.emissiveMap,bt=!!y.metalnessMap,yt=!!y.roughnessMap,Ct=y.anisotropy>0,F=y.clearcoat>0,Yt=y.diffuseRoughness>0,Dt=y.dispersion>0,ue=y.retroreflectivity>0,st=y.iridescence>0,ne=y.sheen>0,Ft=y.transmission>0,qt=Ct&&!!y.anisotropyMap,I=F&&!!y.clearcoatMap,T=F&&!!y.clearcoatNormalMap,X=F&&!!y.clearcoatRoughnessMap,vt=Yt&&!!y.diffuseRoughnessMap,ut=st&&!!y.iridescenceMap,wt=st&&!!y.iridescenceThicknessMap,Rt=ne&&!!y.sheenColorMap,rt=ne&&!!y.sheenRoughnessMap,at=!!y.specularMap,Tt=!!y.specularColorMap,z=!!y.specularIntensityMap,ot=Ft&&!!y.transmissionMap,it=Ft&&!!y.thicknessMap,At=!!y.gradientMap,Mt=!!y.alphaMap,St=y.alphaTest>0,jt=!!y.alphaHash,pe=!!y.extensions,xt=_n;y.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(xt=s.toneMapping);let Jt=J?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,de={shaderID:Y,shaderType:y.type,shaderName:y.name,vertexShader:K,fragmentShader:R,defines:y.defines,customVertexShaderID:lt,customFragmentShaderID:Q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:V,batching:ie,batchingColor:ie&&C._colorsTexture!==null,instancing:dt,instancingColor:dt&&C.instanceColor!==null,instancingMorph:dt&&C.morphTexture!==null,outputColorSpace:pt===null?s.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Ut,matcap:Zt,envMap:ee,envMapMode:ee&&D.mapping,envMapPMREM:J,envMapMaxLod:J?Jt.length-1:null,envMapSize:J?Jt[0].width:null,aoMap:$,lightMap:nt,bumpMap:gt,normalMap:ft,displacementMap:Vt,emissiveMap:mt,normalMapObjectSpace:ft&&y.normalMapType===um,normalMapTangentSpace:ft&&y.normalMapType===pd,packedNormalMap:ft&&y.normalMapType===pd&&D_(y.normalMap.format),metalnessMap:bt,roughnessMap:yt,anisotropy:Ct,anisotropyMap:qt,clearcoat:F,clearcoatMap:I,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:Yt,diffuseRoughnessMap:vt,dispersion:Dt,retroreflection:ue,iridescence:st,iridescenceMap:ut,iridescenceThicknessMap:wt,sheen:ne,sheenColorMap:Rt,sheenRoughnessMap:rt,specularMap:at,specularColorMap:Tt,specularIntensityMap:z,transmission:Ft,transmissionMap:ot,thicknessMap:it,gradientMap:At,opaque:y.transparent===!1&&y.blending===ps&&y.alphaToCoverage===!1,alphaMap:Mt,alphaTest:St,alphaHash:jt,combine:y.combine,mapUv:Ut&&f(y.map.channel),aoMapUv:$&&f(y.aoMap.channel),lightMapUv:nt&&f(y.lightMap.channel),bumpMapUv:gt&&f(y.bumpMap.channel),normalMapUv:ft&&f(y.normalMap.channel),displacementMapUv:Vt&&f(y.displacementMap.channel),emissiveMapUv:mt&&f(y.emissiveMap.channel),metalnessMapUv:bt&&f(y.metalnessMap.channel),roughnessMapUv:yt&&f(y.roughnessMap.channel),anisotropyMapUv:qt&&f(y.anisotropyMap.channel),clearcoatMapUv:I&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:rt&&f(y.sheenRoughnessMap.channel),specularMapUv:at&&f(y.specularMap.channel),specularColorMapUv:Tt&&f(y.specularColorMap.channel),specularIntensityMapUv:z&&f(y.specularIntensityMap.channel),transmissionMapUv:ot&&f(y.transmissionMap.channel),thicknessMapUv:it&&f(y.thicknessMap.channel),alphaMapUv:Mt&&f(y.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(ft||Ct),vertexNormals:!!P.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!P.attributes.uv&&(Ut||Mt),fog:!!U,useFog:y.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||P.attributes.normal===void 0&&ft===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:et,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ct,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:L.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&N.length>0,shadowMapType:s.shadowMap.type,toneMapping:xt,decodeVideoTexture:Ut&&y.map.isVideoTexture===!0&&we.getTransfer(y.map.colorSpace)===Re,decodeVideoTextureEmissive:mt&&y.emissiveMap.isVideoTexture===!0&&we.getTransfer(y.emissiveMap.colorSpace)===Re,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ie,flipSided:y.side===Fi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:pe&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(pe&&y.extensions.multiDraw===!0||ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return de.vertexUv1s=l.has(1),de.vertexUv2s=l.has(2),de.vertexUv3s=l.has(3),l.clear(),de}function v(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)M.push(N),M.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(m(M,y),g(M,y),M.push(s.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function m(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function g(y,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function x(y){let M=d[y.type],N;if(M){let E=wn[M];N=Pm.clone(E.uniforms)}else N=y.uniforms;return N}function _(y,M){let N=c.get(M);return N!==void 0?++N.usedTimes:(N=new I_(s,M,y,n),h.push(N),c.set(M,N)),N}function b(y){if(--y.usedTimes===0){let M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),c.delete(y.cacheKey),y.destroy()}}function w(y){o.remove(y)}function S(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:x,acquireProgram:_,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:S}}function k_(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function F_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function jm(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Km(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,v,m,g){let x=s[t];return x===void 0?(x={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},s[t]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=p,x.materialVariant=a(d),x.groupOrder=v,x.renderOrder=d.renderOrder,x.z=m,x.group=g),t++,x}function l(d,f,p,v,m,g,x){x.reversedDepth===!0&&(m=-m);let _=o(d,f,p,v,m,g);p.transmission>0?i.push(_):p.transparent===!0?n.push(_):e.push(_)}function h(d,f,p,v,m,g){let x=o(d,f,p,v,m,g);p.transmission>0?i.unshift(x):p.transparent===!0?n.unshift(x):e.unshift(x)}function c(d,f){e.length>1&&e.sort(d||F_),i.length>1&&i.sort(f||jm),n.length>1&&n.sort(f||jm)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:h,finish:u,sort:c}}function z_(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Km,s.set(i,[a])):n>=r.length?(a=new Km,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function U_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new ae};break;case"SpotLight":e={position:new k,direction:new k,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=e,e}}}function B_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var O_=0;function G_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function V_(s){let t=new U_,e=B_(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new k);let n=new k,r=new le,a=new le;function o(h){let c=0,u=0,d=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,x=0,_=0,b=0,w=0,S=0,y=0,M=0,N=0,E=0;h.sort(G_);for(let L=0,U=h.length;L<U;L++){let P=h[L],B=P.color,W=P.intensity,D=P.distance,Y=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===nn?Y=P.shadow.map.texture:Y=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)c+=B.r*W,u+=B.g*W,d+=B.b*W;else if(P.isLightProbe){for(let V=0;V<9;V++)i.probe[V].addScaledVector(P.sh.coefficients[V],W);E++}else if(P.isSunLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,j=e.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[p]=j,i.sunShadowMap[p]=Y;let ct=H.getViewportCount();for(let K=0;K<ct;K++)i.sunShadowMatrix[v+K]=H.getMatrix(K),i.sunShadowCascade[v+K]=H._cascadeData[K];v+=ct,p++}i.sun[f]=V,f++}else if(P.isDirectionalLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,j=e.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,i.directionalShadow[m]=j,i.directionalShadowMap[m]=Y,i.directionalShadowMatrix[m]=P.shadow.matrix,w++}i.directional[m]=V,m++}else if(P.isSpotLight){let V=t.get(P);V.position.setFromMatrixPosition(P.matrixWorld),V.color.copy(B).multiplyScalar(W),V.distance=D,V.coneCos=Math.cos(P.angle),V.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),V.decay=P.decay,i.spot[x]=V;let H=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,H.updateMatrices(P),P.castShadow&&N++),i.spotLightMatrix[x]=H.matrix,P.castShadow){let j=e.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,i.spotShadow[x]=j,i.spotShadowMap[x]=Y,y++}x++}else if(P.isRectAreaLight){let V=t.get(P);V.color.copy(B).multiplyScalar(W),V.halfWidth.set(P.width*.5,0,0),V.halfHeight.set(0,P.height*.5,0),i.rectArea[_]=V,_++}else if(P.isPointLight){let V=t.get(P);if(V.color.copy(P.color).multiplyScalar(P.intensity),V.distance=P.distance,V.decay=P.decay,P.castShadow){let H=P.shadow,j=e.get(P);j.shadowIntensity=H.intensity,j.shadowBias=H.bias,j.shadowNormalBias=H.normalBias,j.shadowRadius=H.radius,j.shadowMapSize=H.mapSize,j.shadowCameraNear=H.camera.near,j.shadowCameraFar=H.camera.far,i.pointShadow[g]=j,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=P.shadow.matrix,S++}i.point[g]=V,g++}else if(P.isHemisphereLight){let V=t.get(P);V.skyColor.copy(P.color).multiplyScalar(W),V.groundColor.copy(P.groundColor).multiplyScalar(W),i.hemi[b]=V,b++}}_>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=kt.LTC_FLOAT_1,i.rectAreaLTC2=kt.LTC_FLOAT_2):(i.rectAreaLTC1=kt.LTC_HALF_1,i.rectAreaLTC2=kt.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=u,i.ambient[2]=d;let C=i.hash;(C.sunLength!==f||C.directionalLength!==m||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==_||C.hemiLength!==b||C.numSunShadows!==p||C.numDirectionalShadows!==w||C.numPointShadows!==S||C.numSpotShadows!==y||C.numSpotMaps!==M||C.numLightProbes!==E)&&(i.sun.length=f,i.directional.length=m,i.spot.length=x,i.rectArea.length=_,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+M-N,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=E,C.sunLength=f,C.directionalLength=m,C.pointLength=g,C.spotLength=x,C.rectAreaLength=_,C.hemiLength=b,C.numSunShadows=p,C.numDirectionalShadows=w,C.numPointShadows=S,C.numSpotShadows=y,C.numSpotMaps=M,C.numLightProbes=E,i.version=O_++)}function l(h,c){let u=0,d=0,f=0,p=0,v=0,m=0,g=c.matrixWorldInverse;for(let x=0,_=h.length;x<_;x++){let b=h[x];if(b.isSunLight){let w=i.sun[u];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),u++}else if(b.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),d++}else if(b.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(b.matrixWorld),n.setFromMatrixPosition(b.target.matrixWorld),w.direction.sub(n),w.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),a.identity(),r.copy(b.matrixWorld),r.premultiply(g),a.extractRotation(r),w.halfWidth.set(b.width*.5,0,0),w.halfHeight.set(0,b.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(b.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(b.matrixWorld),w.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(b.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Jm(s){let t=new V_(s),e=[],i=[],n=[];function r(u){c.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function h(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function H_(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Jm(s),t.set(n,[o])):r>=a.length?(o=new Jm(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var W_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,X_=`uniform sampler2D shadow_pass;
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
}`,q_=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Y_=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Qm=new le,co=new k,Nd=new k;function $_(s,t,e){let i=new pi,n=new _t,r=new _t,a=new ge,o=new kl,l=new Fl,h={},c=e.maxTextureSize,u={[fs]:Fi,[Fi]:fs,[Ie]:Ie},d=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:W_,fragmentShader:X_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new He;p.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Bt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=to;let g=this.type;this.render=function(S,y,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===Vp&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=to);let N=s.getRenderTarget(),E=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),L=s.state;L.setBlending(zs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let U=g!==this.type;U&&y.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(B=>B.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,B=S.length;P<B;P++){let W=S[P],D=W.shadow;if(D===void 0){te("WebGLShadowMap:",W,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;n.copy(D.mapSize);let Y=D.getFrameExtents();n.multiply(Y),r.copy(D.mapSize),(n.x>c||n.y>c)&&(n.x>c&&(r.x=Math.floor(c/Y.x),n.x=r.x*Y.x,D.mapSize.x=r.x),n.y>c&&(r.y=Math.floor(c/Y.y),n.y=r.y*Y.y,D.mapSize.y=r.y));let V=s.state.buffers.depth.getReversed();if(D.camera._reversedDepth=V,D.map===null||U===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===Nr){if(W.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new De(n.x,n.y,{format:nn,type:Ai,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),D.map.texture.name=W.name+".shadowMap",D.map.depthTexture=new Si(n.x,n.y,Ti),D.map.depthTexture.name=W.name+".shadowMapDepth",D.map.depthTexture.format=Gn,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Ge,D.map.depthTexture.magFilter=Ge}else W.isPointLight?(D.map=new fo(n.x),D.map.depthTexture=new Na(n.x,Zi)):(D.map=new De(n.x,n.y),D.map.depthTexture=new Si(n.x,n.y,Zi)),D.map.depthTexture.name=W.name+".shadowMap",D.map.depthTexture.format=Gn,this.type===to?(D.map.depthTexture.compareFunction=V?gd:md,D.map.depthTexture.minFilter=Ve,D.map.depthTexture.magFilter=Ve):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Ge,D.map.depthTexture.magFilter=Ge);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==n.x||D.map.height!==n.y)&&D.map.setSize(n.x,n.y);let H=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();W.isPointLight!==!0&&D.updateMatrices(W,M);let j=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:M.layers;for(let ct=0;ct<H;ct++){let K=D.getCamera(ct);if(W.isPointLight){let R=D.camera,lt=D.matrix,Q=W.distance||R.far;Q!==R.far&&(R.far=Q,R.updateProjectionMatrix()),co.setFromMatrixPosition(W.matrixWorld),R.position.copy(co),Nd.copy(R.position),Nd.add(q_[ct]),R.up.copy(Y_[ct]),R.lookAt(Nd),R.updateMatrixWorld(),lt.makeTranslation(-co.x,-co.y,-co.z),Qm.multiplyMatrices(R.projectionMatrix,R.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Qm,R.coordinateSystem,R.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)s.setRenderTarget(D.map,ct),s.clear();else{ct===0&&(s.setRenderTarget(D.map),s.clear());let R=D.getViewport(ct);a.set(r.x*R.x,r.y*R.y,r.x*R.z,r.y*R.w),L.viewport(a)}i=D.getFrustum(ct),b(y,M,K,W,j,this.type)}D.isPointLightShadow!==!0&&this.type===Nr&&x(D,M),D.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(N,E,C)};function x(S,y){let M=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new De(n.x,n.y,{format:nn,type:Ai}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(y,null,M,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(y,null,M,f,v,null)}function _(S,y,M,N){let E=null,C=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)E=C;else if(E=M.isPointLight===!0?l:o,s.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let L=E.uuid,U=y.uuid,P=h[L];P===void 0&&(P={},h[L]=P);let B=P[U];B===void 0&&(B=E.clone(),P[U]=B,y.addEventListener("dispose",w)),E=B}if(E.visible=y.visible,E.wireframe=y.wireframe,N===Nr?E.side=y.shadowSide!==null?y.shadowSide:y.side:E.side=y.shadowSide!==null?y.shadowSide:u[y.side],E.alphaMap=y.alphaMap,E.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,E.map=y.map,E.clipShadows=y.clipShadows,E.clippingPlanes=y.clippingPlanes,E.clipIntersection=y.clipIntersection,E.displacementMap=y.displacementMap,E.displacementScale=y.displacementScale,E.displacementBias=y.displacementBias,E.wireframeLinewidth=y.wireframeLinewidth,E.linewidth=y.linewidth,M.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let L=s.properties.get(E);L.light=M}return E}function b(S,y,M,N,E,C){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Nr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let P=t.update(S),B=S.material;if(Array.isArray(B)){let W=P.groups;for(let D=0,Y=W.length;D<Y;D++){let V=W[D],H=B[V.materialIndex];if(H&&H.visible){let j=_(S,H,N,C);S.onBeforeShadow(s,S,y,M,P,j,V),s.renderBufferDirect(M,null,P,j,S,V),S.onAfterShadow(s,S,y,M,P,j,V)}}}else if(B.visible){let W=_(S,B,N,C);S.onBeforeShadow(s,S,y,M,P,W,null),s.renderBufferDirect(M,null,P,W,S,null),S.onAfterShadow(s,S,y,M,P,W,null)}}let U=S.children;for(let P=0,B=U.length;P<B;P++)b(U[P],y,M,N,E,C)}function w(S){S.target.removeEventListener("dispose",w);for(let M in h){let N=h[M],E=S.target.uuid;E in N&&(N[E].dispose(),delete N[E])}}}function Z_(s,t){function e(){let z=!1,ot=new ge,it=null,At=new ge(0,0,0,0);return{setMask:function(Mt){it!==Mt&&!z&&(s.colorMask(Mt,Mt,Mt,Mt),it=Mt)},setLocked:function(Mt){z=Mt},setClear:function(Mt,St,jt,pe,xt){xt===!0&&(Mt*=pe,St*=pe,jt*=pe),ot.set(Mt,St,jt,pe),At.equals(ot)===!1&&(s.clearColor(Mt,St,jt,pe),At.copy(ot))},reset:function(){z=!1,it=null,At.set(-1,0,0,0)}}}function i(){let z=!1,ot=!1,it=null,At=null,Mt=null;return{setReversed:function(St){if(ot!==St){let jt=t.get("EXT_clip_control");St?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT),ot=St;let pe=Mt;Mt=null,this.setClear(pe)}},getReversed:function(){return ot},setTest:function(St){St?et(s.DEPTH_TEST):dt(s.DEPTH_TEST)},setMask:function(St){it!==St&&!z&&(s.depthMask(St),it=St)},setFunc:function(St){if(ot&&(St=Mm[St]),At!==St){switch(St){case dl:s.depthFunc(s.NEVER);break;case fl:s.depthFunc(s.ALWAYS);break;case pl:s.depthFunc(s.LESS);break;case br:s.depthFunc(s.LEQUAL);break;case _r:s.depthFunc(s.EQUAL);break;case ml:s.depthFunc(s.GEQUAL);break;case gl:s.depthFunc(s.GREATER);break;case vl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}At=St}},setLocked:function(St){z=St},setClear:function(St){Mt!==St&&(Mt=St,ot&&(St=1-St),s.clearDepth(St))},reset:function(){z=!1,it=null,At=null,Mt=null,ot=!1}}}function n(){let z=!1,ot=null,it=null,At=null,Mt=null,St=null,jt=null,pe=null,xt=null;return{setTest:function(Jt){z||(Jt?et(s.STENCIL_TEST):dt(s.STENCIL_TEST))},setMask:function(Jt){ot!==Jt&&!z&&(s.stencilMask(Jt),ot=Jt)},setFunc:function(Jt,de,Nt){(it!==Jt||At!==de||Mt!==Nt)&&(s.stencilFunc(Jt,de,Nt),it=Jt,At=de,Mt=Nt)},setOp:function(Jt,de,Nt){(St!==Jt||jt!==de||pe!==Nt)&&(s.stencilOp(Jt,de,Nt),St=Jt,jt=de,pe=Nt)},setLocked:function(Jt){z=Jt},setClear:function(Jt){xt!==Jt&&(s.clearStencil(Jt),xt=Jt)},reset:function(){z=!1,ot=null,it=null,At=null,Mt=null,St=null,jt=null,pe=null,xt=null}}}let r=new e,a=new i,o=new n,l={},h=new WeakMap,c={},u={},d={},f=new WeakMap,p=[],v=null,m=!1,g=null,x=null,_=null,b=null,w=null,S=null,y=null,M=new ae(0,0,0),N=0,E=!1,C=null,L=null,U=null,P=null,B=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,Y=0,V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(V)[1]),D=Y>=1):V.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),D=Y>=2);let H=null,j={},ct=s.getParameter(s.SCISSOR_BOX),K=s.getParameter(s.VIEWPORT),R=new ge().fromArray(ct),lt=new ge().fromArray(K);function Q(z,ot,it,At){let Mt=new Uint8Array(4),St=s.createTexture();s.bindTexture(z,St),s.texParameteri(z,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(z,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let jt=0;jt<it;jt++)z===s.TEXTURE_3D||z===s.TEXTURE_2D_ARRAY?s.texImage3D(ot,0,s.RGBA,1,1,At,0,s.RGBA,s.UNSIGNED_BYTE,Mt):s.texImage2D(ot+jt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Mt);return St}let pt={};pt[s.TEXTURE_2D]=Q(s.TEXTURE_2D,s.TEXTURE_2D,1),pt[s.TEXTURE_CUBE_MAP]=Q(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[s.TEXTURE_2D_ARRAY]=Q(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),pt[s.TEXTURE_3D]=Q(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(s.DEPTH_TEST),a.setFunc(br),gt(!1),ft($u),et(s.CULL_FACE),$(zs);function et(z){c[z]!==!0&&(s.enable(z),c[z]=!0)}function dt(z){c[z]!==!1&&(s.disable(z),c[z]=!1)}function ie(z,ot){return d[z]!==ot?(s.bindFramebuffer(z,ot),d[z]=ot,z===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ot),z===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ot),!0):!1}function Ut(z,ot){let it=p,At=!1;if(z){it=f.get(ot),it===void 0&&(it=[],f.set(ot,it));let Mt=z.textures;if(it.length!==Mt.length||it[0]!==s.COLOR_ATTACHMENT0){for(let St=0,jt=Mt.length;St<jt;St++)it[St]=s.COLOR_ATTACHMENT0+St;it.length=Mt.length,At=!0}}else it[0]!==s.BACK&&(it[0]=s.BACK,At=!0);At&&s.drawBuffers(it)}function Zt(z){return v!==z?(s.useProgram(z),v=z,!0):!1}let ee={[Us]:s.FUNC_ADD,[Wp]:s.FUNC_SUBTRACT,[Xp]:s.FUNC_REVERSE_SUBTRACT};ee[qp]=s.MIN,ee[Yp]=s.MAX;let J={[$p]:s.ZERO,[Zp]:s.ONE,[jp]:s.SRC_COLOR,[Ku]:s.SRC_ALPHA,[im]:s.SRC_ALPHA_SATURATE,[tm]:s.DST_COLOR,[Jp]:s.DST_ALPHA,[Kp]:s.ONE_MINUS_SRC_COLOR,[Ju]:s.ONE_MINUS_SRC_ALPHA,[em]:s.ONE_MINUS_DST_COLOR,[Qp]:s.ONE_MINUS_DST_ALPHA,[nm]:s.CONSTANT_COLOR,[sm]:s.ONE_MINUS_CONSTANT_COLOR,[rm]:s.CONSTANT_ALPHA,[am]:s.ONE_MINUS_CONSTANT_ALPHA};function $(z,ot,it,At,Mt,St,jt,pe,xt,Jt){if(z===zs){m===!0&&(dt(s.BLEND),m=!1);return}if(m===!1&&(et(s.BLEND),m=!0),z!==Hp){if(z!==g||Jt!==E){if((x!==Us||w!==Us)&&(s.blendEquation(s.FUNC_ADD),x=Us,w=Us),Jt)switch(z){case ps:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case eo:s.blendFunc(s.ONE,s.ONE);break;case Zu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ju:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:se("WebGLState: Invalid blending: ",z);break}else switch(z){case ps:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case eo:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Zu:se("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ju:se("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:se("WebGLState: Invalid blending: ",z);break}_=null,b=null,S=null,y=null,M.set(0,0,0),N=0,g=z,E=Jt}return}Mt=Mt||ot,St=St||it,jt=jt||At,(ot!==x||Mt!==w)&&(s.blendEquationSeparate(ee[ot],ee[Mt]),x=ot,w=Mt),(it!==_||At!==b||St!==S||jt!==y)&&(s.blendFuncSeparate(J[it],J[At],J[St],J[jt]),_=it,b=At,S=St,y=jt),(pe.equals(M)===!1||xt!==N)&&(s.blendColor(pe.r,pe.g,pe.b,xt),M.copy(pe),N=xt),g=z,E=!1}function nt(z,ot){z.side===Ie?dt(s.CULL_FACE):et(s.CULL_FACE);let it=z.side===Fi;ot&&(it=!it),gt(it),z.blending===ps&&z.transparent===!1?$(zs):$(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let At=z.stencilWrite;o.setTest(At),At&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),mt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?et(s.SAMPLE_ALPHA_TO_COVERAGE):dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function gt(z){C!==z&&(z?s.frontFace(s.CW):s.frontFace(s.CCW),C=z)}function ft(z){z!==Op?(et(s.CULL_FACE),z!==L&&(z===$u?s.cullFace(s.BACK):z===Gp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):dt(s.CULL_FACE),L=z}function Vt(z){z!==U&&(D&&s.lineWidth(z),U=z)}function mt(z,ot,it){z?(et(s.POLYGON_OFFSET_FILL),(P!==ot||B!==it)&&(P=ot,B=it,a.getReversed()&&(ot=-ot,it=-it),s.polygonOffset(ot,it))):dt(s.POLYGON_OFFSET_FILL)}function bt(z){z?et(s.SCISSOR_TEST):dt(s.SCISSOR_TEST)}function yt(z){z===void 0&&(z=s.TEXTURE0+W-1),H!==z&&(s.activeTexture(z),H=z)}function Ct(z,ot,it){it===void 0&&(H===null?it=s.TEXTURE0+W-1:it=H);let At=j[it];At===void 0&&(At={type:void 0,texture:void 0},j[it]=At),(At.type!==z||At.texture!==ot)&&(H!==it&&(s.activeTexture(it),H=it),s.bindTexture(z,ot||pt[z]),At.type=z,At.texture=ot)}function F(){let z=j[H];z!==void 0&&z.type!==void 0&&(s.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Yt(){try{s.compressedTexImage2D(...arguments)}catch(z){se("WebGLState:",z)}}function Dt(){try{s.compressedTexImage3D(...arguments)}catch(z){se("WebGLState:",z)}}function ue(){try{s.texSubImage2D(...arguments)}catch(z){se("WebGLState:",z)}}function st(){try{s.texSubImage3D(...arguments)}catch(z){se("WebGLState:",z)}}function ne(){try{s.compressedTexSubImage2D(...arguments)}catch(z){se("WebGLState:",z)}}function Ft(){try{s.compressedTexSubImage3D(...arguments)}catch(z){se("WebGLState:",z)}}function qt(){try{s.texStorage2D(...arguments)}catch(z){se("WebGLState:",z)}}function I(){try{s.texStorage3D(...arguments)}catch(z){se("WebGLState:",z)}}function T(){try{s.texImage2D(...arguments)}catch(z){se("WebGLState:",z)}}function X(){try{s.texImage3D(...arguments)}catch(z){se("WebGLState:",z)}}function vt(z){return u[z]!==void 0?u[z]:s.getParameter(z)}function ut(z,ot){u[z]!==ot&&(s.pixelStorei(z,ot),u[z]=ot)}function wt(z){R.equals(z)===!1&&(s.scissor(z.x,z.y,z.z,z.w),R.copy(z))}function Rt(z){lt.equals(z)===!1&&(s.viewport(z.x,z.y,z.z,z.w),lt.copy(z))}function rt(z,ot){let it=h.get(ot);it===void 0&&(it=new WeakMap,h.set(ot,it));let At=it.get(z);At===void 0&&(At=s.getUniformBlockIndex(ot,z.name),s.uniformBlockBinding(ot,At,At),it.set(z,At))}function at(z,ot,it){let Mt=h.get(ot).get(z);l[Mt]!==it&&(s.bindBufferBase(s.UNIFORM_BUFFER,Mt,it),l[Mt]=it)}function Tt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),c={},u={},H=null,j={},d={},l={},f=new WeakMap,p=[],v=null,m=!1,g=null,x=null,_=null,b=null,w=null,S=null,y=null,M=new ae(0,0,0),N=0,E=!1,C=null,L=null,U=null,P=null,B=null,R.set(0,0,s.canvas.width,s.canvas.height),lt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:dt,bindFramebuffer:ie,drawBuffers:Ut,useProgram:Zt,setBlending:$,setMaterial:nt,setFlipSided:gt,setCullFace:ft,setLineWidth:Vt,setPolygonOffset:mt,setScissorTest:bt,activeTexture:yt,bindTexture:Ct,unbindTexture:F,compressedTexImage2D:Yt,compressedTexImage3D:Dt,texImage2D:T,texImage3D:X,pixelStorei:ut,getParameter:vt,updateUBOMapping:rt,uniformBlockBinding:at,texStorage2D:qt,texStorage3D:I,texSubImage2D:ue,texSubImage3D:st,compressedTexSubImage2D:ne,compressedTexSubImage3D:Ft,scissor:wt,viewport:Rt,reset:Tt}}function j_(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new _t,c=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return m?new OffscreenCanvas(I,T):Mr("canvas")}function x(I,T,X){let vt=1,ut=qt(I);if((ut.width>X||ut.height>X)&&(vt=X/Math.max(ut.width,ut.height)),vt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let wt=Math.floor(vt*ut.width),Rt=Math.floor(vt*ut.height);d===void 0&&(d=g(wt,Rt));let rt=T?g(wt,Rt):d;return rt.width=wt,rt.height=Rt,rt.getContext("2d").drawImage(I,0,0,wt,Rt),te("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+wt+"x"+Rt+")."),rt}else return"data"in I&&te("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),I;return I}function _(I){return I.generateMipmaps}function b(I){s.generateMipmap(I)}function w(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(I,T,X,vt,ut,wt=!1){if(I!==null){if(s[I]!==void 0)return s[I];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Rt;vt&&(Rt=t.get("EXT_texture_norm16"),Rt||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let rt=T;if(T===s.RED&&(X===s.FLOAT&&(rt=s.R32F),X===s.HALF_FLOAT&&(rt=s.R16F),X===s.UNSIGNED_BYTE&&(rt=s.R8),X===s.UNSIGNED_SHORT&&Rt&&(rt=Rt.R16_EXT),X===s.SHORT&&Rt&&(rt=Rt.R16_SNORM_EXT)),T===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(rt=s.R8UI),X===s.UNSIGNED_SHORT&&(rt=s.R16UI),X===s.UNSIGNED_INT&&(rt=s.R32UI),X===s.BYTE&&(rt=s.R8I),X===s.SHORT&&(rt=s.R16I),X===s.INT&&(rt=s.R32I)),T===s.RG&&(X===s.FLOAT&&(rt=s.RG32F),X===s.HALF_FLOAT&&(rt=s.RG16F),X===s.UNSIGNED_BYTE&&(rt=s.RG8),X===s.UNSIGNED_SHORT&&Rt&&(rt=Rt.RG16_EXT),X===s.SHORT&&Rt&&(rt=Rt.RG16_SNORM_EXT)),T===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(rt=s.RG8UI),X===s.UNSIGNED_SHORT&&(rt=s.RG16UI),X===s.UNSIGNED_INT&&(rt=s.RG32UI),X===s.BYTE&&(rt=s.RG8I),X===s.SHORT&&(rt=s.RG16I),X===s.INT&&(rt=s.RG32I)),T===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(rt=s.RGB8UI),X===s.UNSIGNED_SHORT&&(rt=s.RGB16UI),X===s.UNSIGNED_INT&&(rt=s.RGB32UI),X===s.BYTE&&(rt=s.RGB8I),X===s.SHORT&&(rt=s.RGB16I),X===s.INT&&(rt=s.RGB32I)),T===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(rt=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(rt=s.RGBA16UI),X===s.UNSIGNED_INT&&(rt=s.RGBA32UI),X===s.BYTE&&(rt=s.RGBA8I),X===s.SHORT&&(rt=s.RGBA16I),X===s.INT&&(rt=s.RGBA32I)),T===s.RGB&&(X===s.UNSIGNED_SHORT&&Rt&&(rt=Rt.RGB16_EXT),X===s.SHORT&&Rt&&(rt=Rt.RGB16_SNORM_EXT),X===s.UNSIGNED_INT_5_9_9_9_REV&&(rt=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(rt=s.R11F_G11F_B10F)),T===s.RGBA){let at=wt?Ta:we.getTransfer(ut);X===s.FLOAT&&(rt=s.RGBA32F),X===s.HALF_FLOAT&&(rt=s.RGBA16F),X===s.UNSIGNED_BYTE&&(rt=at===Re?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT&&Rt&&(rt=Rt.RGBA16_EXT),X===s.SHORT&&Rt&&(rt=Rt.RGBA16_SNORM_EXT),X===s.UNSIGNED_SHORT_4_4_4_4&&(rt=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(rt=s.RGB5_A1)}return(rt===s.R16F||rt===s.R32F||rt===s.RG16F||rt===s.RG32F||rt===s.RGBA16F||rt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function y(I,T){let X;return I?T===null||T===Zi||T===Os?X=s.DEPTH24_STENCIL8:T===Ti?X=s.DEPTH32F_STENCIL8:T===Fr&&(X=s.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Zi||T===Os?X=s.DEPTH_COMPONENT24:T===Ti?X=s.DEPTH_COMPONENT32F:T===Fr&&(X=s.DEPTH_COMPONENT16),X}function M(I,T){return _(I)===!0||I.isFramebufferTexture&&I.minFilter!==Ge&&I.minFilter!==Ve?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function N(I){let T=new WeakRef(I);i.get(I).__ref=T,p.add(T),v.register(I,T,T)}function E(I){let T=i.get(I).__ref;T!==void 0&&(p.delete(T),v.unregister(T))}function C(I){U(I.target)}function L(I){P(I.target)}function U(I){I.removeEventListener("dispose",C),E(I),W(I),I.isVideoTexture&&c.delete(I),I.isHTMLTexture&&u.delete(I)}function P(I){I.removeEventListener("dispose",L),E(I),Y(I)}function B(){for(let I of p){let T=I.deref();T!==void 0&&(T.isRenderTarget===!0?P(T):U(T))}p.clear(),u.clear()}function W(I){let T=i.get(I);if(T.__webglInit===void 0)return;let X=I.source,vt=f.get(X);if(vt){let ut=vt[T.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&D(I),Object.keys(vt).length===0&&f.delete(X)}i.remove(I)}function D(I){let T=i.get(I);s.deleteTexture(T.__webglTexture);let X=I.source,vt=f.get(X);delete vt[T.__cacheKey],a.memory.textures--}function Y(I){let T=i.get(I);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=I.depthTexture;if(X&&X.renderTarget===I&&U(X),I.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(T.__webglFramebuffer[ut]))for(let wt=0;wt<T.__webglFramebuffer[ut].length;wt++)s.deleteFramebuffer(T.__webglFramebuffer[ut][wt]);else s.deleteFramebuffer(T.__webglFramebuffer[ut]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[ut])}else{if(Array.isArray(T.__webglFramebuffer))for(let ut=0;ut<T.__webglFramebuffer.length;ut++)s.deleteFramebuffer(T.__webglFramebuffer[ut]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ut=0;ut<T.__webglColorRenderbuffer.length;ut++)T.__webglColorRenderbuffer[ut]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[ut]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let vt=I.textures;for(let ut=0,wt=vt.length;ut<wt;ut++){let Rt=i.get(vt[ut]);Rt.__webglTexture&&(s.deleteTexture(Rt.__webglTexture),a.memory.textures--),i.remove(vt[ut])}i.remove(I)}let V=0;function H(){V=0}function j(){return V}function ct(I){V=I}function K(){let I=V;return I>=n.maxTextures&&te("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+n.maxTextures),V+=1,I}function R(I){let T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.mipmapsAutoUpdate),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function lt(I,T){let X=i.get(I);if(I.isVideoTexture&&ne(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&X.__version!==I.version){let vt=I.image;if(vt===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{nt(X,I,T);return}}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+T)}function Q(I,T){let X=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){nt(X,I,T);return}else I.isExternalTexture&&(X.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+T)}function pt(I,T){let X=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&X.__version!==I.version){nt(X,I,T);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+T)}function et(I,T){let X=i.get(I);if(I.version>0&&X.__version!==I.version){gt(X,I,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+T)}let dt={[xl]:s.REPEAT,[vn]:s.CLAMP_TO_EDGE,[yl]:s.MIRRORED_REPEAT},ie={[Ge]:s.NEAREST,[hm]:s.NEAREST_MIPMAP_NEAREST,[io]:s.NEAREST_MIPMAP_LINEAR,[Ve]:s.LINEAR,[Kl]:s.LINEAR_MIPMAP_NEAREST,[Hn]:s.LINEAR_MIPMAP_LINEAR},Ut={[fm]:s.NEVER,[vd]:s.ALWAYS,[pm]:s.LESS,[md]:s.LEQUAL,[mm]:s.EQUAL,[gd]:s.GEQUAL,[gm]:s.GREATER,[vm]:s.NOTEQUAL};function Zt(I,T){if(T.type===Ti&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Ve||T.magFilter===Kl||T.magFilter===io||T.magFilter===Hn||T.minFilter===Ve||T.minFilter===Kl||T.minFilter===io||T.minFilter===Hn)&&te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,dt[T.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,dt[T.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,dt[T.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,ie[T.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,ie[T.minFilter]),T.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,Ut[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ge||T.minFilter!==io&&T.minFilter!==Hn||T.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ee(I,T){let X=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",C),N(T));let vt=T.source,ut=f.get(vt);ut===void 0&&(ut={},f.set(vt,ut));let wt=R(T);if(wt!==I.__cacheKey){ut[wt]===void 0&&(ut[wt]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ut[wt].usedTimes++;let Rt=ut[I.__cacheKey];Rt!==void 0&&(ut[I.__cacheKey].usedTimes--,Rt.usedTimes===0&&D(T)),I.__cacheKey=wt,I.__webglTexture=ut[wt].texture}return X}function J(I,T,X){return Math.floor(Math.floor(I/X)/T)}function $(I,T,X,vt){let wt=I.updateRanges;if(wt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,T.width,T.height,X,vt,T.data);else{wt.sort((z,ot)=>z.start-ot.start);let Rt=0;for(let z=1;z<wt.length;z++){let ot=wt[Rt],it=wt[z],At=ot.start+ot.count,Mt=J(it.start,T.width,4),St=J(ot.start,T.width,4);it.start<=At+1&&Mt===St&&J(it.start+it.count-1,T.width,4)===Mt?ot.count=Math.max(ot.count,it.start+it.count-ot.start):(++Rt,wt[Rt]=it)}wt.length=Rt+1;let rt=e.getParameter(s.UNPACK_ROW_LENGTH),at=e.getParameter(s.UNPACK_SKIP_PIXELS),Tt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,T.width);for(let z=0,ot=wt.length;z<ot;z++){let it=wt[z],At=Math.floor(it.start/4),Mt=Math.ceil(it.count/4),St=At%T.width,jt=Math.floor(At/T.width),pe=Mt,xt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,St),e.pixelStorei(s.UNPACK_SKIP_ROWS,jt),e.texSubImage2D(s.TEXTURE_2D,0,St,jt,pe,xt,X,vt,T.data)}I.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,rt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,at),e.pixelStorei(s.UNPACK_SKIP_ROWS,Tt)}}function nt(I,T,X){let vt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(vt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(vt=s.TEXTURE_3D);let ut=ee(I,T),wt=T.source;e.bindTexture(vt,I.__webglTexture,s.TEXTURE0+X);let Rt=i.get(wt);if(wt.version!==Rt.__version||ut===!0){if(e.activeTexture(s.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let xt=we.getPrimaries(we.workingColorSpace),Jt=T.colorSpace===Xn?null:we.getPrimaries(T.colorSpace),de=T.colorSpace===Xn||xt===Jt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,de)}e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment);let at=x(T.image,!1,n.maxTextureSize);at=Ft(T,at);let Tt=r.convert(T.format,T.colorSpace),z=r.convert(T.type),ot=S(T.internalFormat,Tt,z,T.normalized,T.colorSpace,T.isVideoTexture);Zt(vt,T);let it,At=T.mipmaps,Mt=T.isVideoTexture!==!0,St=Rt.__version===void 0||ut===!0,jt=wt.dataReady,pe=M(T,at);if(T.isDepthTexture)ot=y(T.format===Wn,T.type),St&&(Mt?e.texStorage2D(s.TEXTURE_2D,1,ot,at.width,at.height):e.texImage2D(s.TEXTURE_2D,0,ot,at.width,at.height,0,Tt,z,null));else if(T.isDataTexture)if(At.length>0){Mt&&St&&e.texStorage2D(s.TEXTURE_2D,pe,ot,At[0].width,At[0].height);for(let xt=0,Jt=At.length;xt<Jt;xt++)it=At[xt],Mt?jt&&e.texSubImage2D(s.TEXTURE_2D,xt,0,0,it.width,it.height,Tt,z,it.data):e.texImage2D(s.TEXTURE_2D,xt,ot,it.width,it.height,0,Tt,z,it.data);T.generateMipmaps=!1}else Mt?(St&&e.texStorage2D(s.TEXTURE_2D,pe,ot,at.width,at.height),jt&&$(T,at,Tt,z)):e.texImage2D(s.TEXTURE_2D,0,ot,at.width,at.height,0,Tt,z,at.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Mt&&St&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pe,ot,At[0].width,At[0].height,at.depth);for(let xt=0,Jt=At.length;xt<Jt;xt++)if(it=At[xt],T.format!==Ei)if(Tt!==null)if(Mt){if(jt)if(T.layerUpdates.size>0){let de=Ed(it.width,it.height,T.format,T.type);for(let Nt of T.layerUpdates){let Pe=it.data.subarray(Nt*de/it.data.BYTES_PER_ELEMENT,(Nt+1)*de/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xt,0,0,Nt,it.width,it.height,1,Tt,Pe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,xt,0,0,0,it.width,it.height,at.depth,Tt,it.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,xt,ot,it.width,it.height,at.depth,0,it.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?jt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,xt,0,0,0,it.width,it.height,at.depth,Tt,z,it.data):e.texImage3D(s.TEXTURE_2D_ARRAY,xt,ot,it.width,it.height,at.depth,0,Tt,z,it.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{Mt&&St&&e.texStorage2D(s.TEXTURE_2D,pe,ot,At[0].width,At[0].height);for(let xt=0,Jt=At.length;xt<Jt;xt++)it=At[xt],T.format!==Ei?Tt!==null?Mt?jt&&e.compressedTexSubImage2D(s.TEXTURE_2D,xt,0,0,it.width,it.height,Tt,it.data):e.compressedTexImage2D(s.TEXTURE_2D,xt,ot,it.width,it.height,0,it.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?jt&&e.texSubImage2D(s.TEXTURE_2D,xt,0,0,it.width,it.height,Tt,z,it.data):e.texImage2D(s.TEXTURE_2D,xt,ot,it.width,it.height,0,Tt,z,it.data)}else if(T.isDataArrayTexture)if(Mt){if(St&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pe,ot,at.width,at.height,at.depth),jt)if(T.layerUpdates.size>0){let xt=Ed(at.width,at.height,T.format,T.type);for(let Jt of T.layerUpdates){let de=at.data.subarray(Jt*xt/at.data.BYTES_PER_ELEMENT,(Jt+1)*xt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Jt,at.width,at.height,1,Tt,z,de)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,Tt,z,at.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,ot,at.width,at.height,at.depth,0,Tt,z,at.data);else if(T.isData3DTexture)Mt?(St&&e.texStorage3D(s.TEXTURE_3D,pe,ot,at.width,at.height,at.depth),jt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,Tt,z,at.data)):e.texImage3D(s.TEXTURE_3D,0,ot,at.width,at.height,at.depth,0,Tt,z,at.data);else if(T.isFramebufferTexture){if(St)if(Mt)e.texStorage2D(s.TEXTURE_2D,pe,ot,at.width,at.height);else{let xt=at.width,Jt=at.height;for(let de=0;de<pe;de++)e.texImage2D(s.TEXTURE_2D,de,ot,xt,Jt,0,Tt,z,null),xt>>=1,Jt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in s){let xt=s.canvas;if(xt.hasAttribute("layoutsubtree")||xt.setAttribute("layoutsubtree","true"),at.parentNode!==xt){xt.appendChild(at),u.add(T),xt.onpaint=Jt=>{let de=Jt.changedElements;for(let Nt of u)de.includes(Nt.image)&&(Nt.needsUpdate=!0)},xt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,at);else{let de=s.RGBA,Nt=s.RGBA,Pe=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,de,Nt,Pe,at)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(At.length>0){if(Mt&&St){let xt=qt(At[0]);e.texStorage2D(s.TEXTURE_2D,pe,ot,xt.width,xt.height)}for(let xt=0,Jt=At.length;xt<Jt;xt++)it=At[xt],Mt?jt&&e.texSubImage2D(s.TEXTURE_2D,xt,0,0,Tt,z,it):e.texImage2D(s.TEXTURE_2D,xt,ot,Tt,z,it);T.generateMipmaps=!1}else if(Mt){if(St){let xt=qt(at);e.texStorage2D(s.TEXTURE_2D,pe,ot,xt.width,xt.height)}jt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Tt,z,at)}else e.texImage2D(s.TEXTURE_2D,0,ot,Tt,z,at);_(T)&&T.mipmapsAutoUpdate===!0&&b(vt),Rt.__version=wt.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function gt(I,T,X){if(T.image.length!==6)return;let vt=ee(I,T),ut=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+X);let wt=i.get(ut);if(ut.version!==wt.__version||vt===!0){e.activeTexture(s.TEXTURE0+X);let Rt=we.getPrimaries(we.workingColorSpace),rt=T.colorSpace===Xn?null:we.getPrimaries(T.colorSpace),at=T.colorSpace===Xn||Rt===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let Tt=T.isCompressedTexture||T.image[0].isCompressedTexture,z=T.image[0]&&T.image[0].isDataTexture,ot=[];for(let Nt=0;Nt<6;Nt++)!Tt&&!z?ot[Nt]=x(T.image[Nt],!0,n.maxCubemapSize):ot[Nt]=z?T.image[Nt].image:T.image[Nt],ot[Nt]=Ft(T,ot[Nt]);let it=ot[0],At=r.convert(T.format,T.colorSpace),Mt=r.convert(T.type),St=S(T.internalFormat,At,Mt,T.normalized,T.colorSpace),jt=T.isVideoTexture!==!0,pe=wt.__version===void 0||vt===!0,xt=ut.dataReady,Jt=M(T,it);Zt(s.TEXTURE_CUBE_MAP,T);let de;if(T.isDepthTexture){if(St=y(T.format===Wn,T.type),pe)if(jt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,St,it.width,it.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,St,it.width,it.height,0,At,Mt,null)}else if(Tt){jt&&pe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Jt,St,it.width,it.height);for(let Nt=0;Nt<6;Nt++){de=ot[Nt].mipmaps;for(let Pe=0;Pe<de.length;Pe++){let si=de[Pe];T.format!==Ei?At!==null?jt?xt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Pe,0,0,si.width,si.height,At,si.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Pe,St,si.width,si.height,0,si.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Pe,0,0,si.width,si.height,At,Mt,si.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Pe,St,si.width,si.height,0,At,Mt,si.data)}}}else{if(de=T.mipmaps,jt&&pe){de.length>0&&Jt++;let Nt=qt(ot[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Jt,St,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(z){jt?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,ot[Nt].width,ot[Nt].height,At,Mt,ot[Nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,St,ot[Nt].width,ot[Nt].height,0,At,Mt,ot[Nt].data);for(let Pe=0;Pe<de.length;Pe++){let es=de[Pe].image[Nt].image;jt?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Pe+1,0,0,es.width,es.height,At,Mt,es.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Pe+1,St,es.width,es.height,0,At,Mt,es.data)}}else{jt?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,At,Mt,ot[Nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,St,At,Mt,ot[Nt]);for(let Pe=0;Pe<de.length;Pe++){let si=de[Pe];jt?xt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Pe+1,0,0,At,Mt,si.image[Nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,Pe+1,St,At,Mt,si.image[Nt])}}}_(T)&&T.mipmapsAutoUpdate===!0&&b(s.TEXTURE_CUBE_MAP),wt.__version=ut.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function ft(I,T,X,vt,ut,wt){let Rt=r.convert(X.format,X.colorSpace),rt=r.convert(X.type),at=S(X.internalFormat,Rt,rt,X.normalized,X.colorSpace),Tt=i.get(T),z=i.get(X);if(z.__renderTarget=T,!Tt.__hasExternalTextures){let ot=Math.max(1,T.width>>wt),it=Math.max(1,T.height>>wt);ut===s.TEXTURE_3D||ut===s.TEXTURE_2D_ARRAY?e.texImage3D(ut,wt,at,ot,it,T.depth,0,Rt,rt,null):e.texImage2D(ut,wt,at,ot,it,0,Rt,rt,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),st(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,vt,ut,z.__webglTexture,0,ue(T)):(ut===s.TEXTURE_2D||ut>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,vt,ut,z.__webglTexture,wt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function Vt(I,T,X){if(s.bindRenderbuffer(s.RENDERBUFFER,I),T.depthBuffer){let vt=T.depthTexture,ut=vt&&vt.isDepthTexture?vt.type:null,wt=y(T.stencilBuffer,ut),Rt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;st(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue(T),wt,T.width,T.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue(T),wt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,wt,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Rt,s.RENDERBUFFER,I)}else{let vt=T.textures;for(let ut=0;ut<vt.length;ut++){let wt=vt[ut],Rt=r.convert(wt.format,wt.colorSpace),rt=r.convert(wt.type),at=S(wt.internalFormat,Rt,rt,wt.normalized,wt.colorSpace);st(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ue(T),at,T.width,T.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,ue(T),at,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,at,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function mt(I,T,X){let vt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=i.get(T.depthTexture);ut.__renderTarget=T;let wt=vt?T.depthTexture.image[0]:T.depthTexture.image;(!ut.__webglTexture||wt.width!==T.width||wt.height!==T.height)&&(wt.width=T.width,wt.height=T.height,T.depthTexture.needsUpdate=!0),vt?et(T.depthTexture,0):lt(T.depthTexture,0);let Rt=ut.__webglTexture,rt=ue(T),at=vt?s.TEXTURE_CUBE_MAP_POSITIVE_X+X:s.TEXTURE_2D,Tt=T.depthTexture.format===Wn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(T.depthTexture.format===Gn)st(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Tt,at,Rt,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,Tt,at,Rt,0);else if(T.depthTexture.format===Wn)st(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Tt,at,Rt,0,rt):s.framebufferTexture2D(s.FRAMEBUFFER,Tt,at,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function bt(I){let T=i.get(I),X=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){let vt=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),vt){let ut=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,vt.removeEventListener("dispose",ut)};vt.addEventListener("dispose",ut),T.__depthDisposeCallback=ut}T.__boundDepthTexture=vt}if(I.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let vt=0;vt<6;vt++)mt(T.__webglFramebuffer[vt],I,vt);else I.texture.mipmaps.length>0?mt(T.__webglFramebuffer[0],I,0):mt(T.__webglFramebuffer,I,0);else if(X){T.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[vt]),T.__webglDepthbuffer[vt]===void 0)T.__webglDepthbuffer[vt]=s.createRenderbuffer(),Vt(T.__webglDepthbuffer[vt],I,!1);else{let ut=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=T.__webglDepthbuffer[vt];s.bindRenderbuffer(s.RENDERBUFFER,wt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,wt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Vt(T.__webglDepthbuffer,I,!1);else{let ut=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,wt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,wt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function yt(I,T,X){let vt=i.get(I);T!==void 0&&ft(vt.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&bt(I)}function Ct(I){let T=I.texture,X=i.get(I),vt=i.get(T);I.addEventListener("dispose",L),N(I);let ut=I.textures,wt=I.isWebGLCubeRenderTarget===!0,Rt=ut.length>1;if(Rt||(vt.__webglTexture===void 0&&(vt.__webglTexture=s.createTexture()),vt.__version=T.version,a.memory.textures++),wt){X.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(T.mipmaps.length>0){X.__webglFramebuffer[rt]=[];for(let at=0;at<T.mipmaps.length;at++)X.__webglFramebuffer[rt][at]=s.createFramebuffer()}else X.__webglFramebuffer[rt]=s.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let rt=0;rt<T.mipmaps.length;rt++)X.__webglFramebuffer[rt]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Rt)for(let rt=0,at=ut.length;rt<at;rt++){let Tt=i.get(ut[rt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=s.createTexture(),a.memory.textures++)}if(I.samples>0&&st(I)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let rt=0;rt<ut.length;rt++){let at=ut[rt];X.__webglColorRenderbuffer[rt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[rt]);let Tt=r.convert(at.format,at.colorSpace),z=r.convert(at.type),ot=S(at.internalFormat,Tt,z,at.normalized,at.colorSpace,I.isXRRenderTarget===!0),it=ue(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,it,ot,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,X.__webglColorRenderbuffer[rt])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),Vt(X.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(wt){e.bindTexture(s.TEXTURE_CUBE_MAP,vt.__webglTexture),Zt(s.TEXTURE_CUBE_MAP,T);for(let rt=0;rt<6;rt++)if(T.mipmaps.length>0)for(let at=0;at<T.mipmaps.length;at++)ft(X.__webglFramebuffer[rt][at],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,at);else ft(X.__webglFramebuffer[rt],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);_(T)?b(s.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let rt=0,at=ut.length;rt<at;rt++){let Tt=ut[rt],z=i.get(Tt),ot=s.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ot=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ot,z.__webglTexture),Zt(ot,Tt),ft(X.__webglFramebuffer,I,Tt,s.COLOR_ATTACHMENT0+rt,ot,0),_(Tt)&&b(ot)}e.unbindTexture()}else{let rt=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(rt=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(rt,vt.__webglTexture),Zt(rt,T),T.mipmaps.length>0)for(let at=0;at<T.mipmaps.length;at++)ft(X.__webglFramebuffer[at],I,T,s.COLOR_ATTACHMENT0,rt,at);else ft(X.__webglFramebuffer,I,T,s.COLOR_ATTACHMENT0,rt,0);_(T)?b(rt):T.mipmaps.length>0&&s.texParameteri(rt,s.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&bt(I)}function F(I){let T=I.textures;for(let X=0,vt=T.length;X<vt;X++){let ut=T[X];if(_(ut)&&ut.mipmapsAutoUpdate===!0){let wt=w(I),Rt=i.get(ut).__webglTexture;e.bindTexture(wt,Rt),b(wt),e.unbindTexture()}}}let Yt=[];function Dt(I){if(I.samples>0){if(st(I)===!1){let T=I.textures,X=I.width,vt=I.height,ut=s.COLOR_BUFFER_BIT,wt=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Rt=i.get(I),rt=T.length>1;if(rt)for(let Tt=0;Tt<T.length;Tt++)e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Tt=0;Tt<T.length;Tt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ut|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ut|=s.STENCIL_BUFFER_BIT)),rt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let z=i.get(T[Tt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,z,0)}s.blitFramebuffer(0,0,X,vt,0,0,X,vt,ut,s.NEAREST),l===!0&&(Yt.length=0,Yt.push(s.COLOR_ATTACHMENT0+Tt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Yt.push(wt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Yt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),rt)for(let Tt=0;Tt<T.length;Tt++){e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,Rt.__webglColorRenderbuffer[Tt]);let z=i.get(T[Tt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Rt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,z,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let T=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ue(I){return Math.min(n.maxSamples,I.samples)}function st(I){let T=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ne(I){let T=a.render.frame;c.get(I)!==T&&(c.set(I,T),I.update())}function Ft(I,T){let X=I.colorSpace,vt=I.format,ut=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||X!==Sa&&X!==Xn&&(we.getTransfer(X)===Re?(vt!==Ei||ut!==$e)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):se("WebGLTextures: Unsupported texture color space:",X)),T}function qt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=K,this.resetTextureUnits=H,this.getTextureUnits=j,this.setTextureUnits=ct,this.setTexture2D=lt,this.setTexture2DArray=Q,this.setTexture3D=pt,this.setTextureCube=et,this.rebindTextures=yt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=st,this.dispose=B}function K_(s,t){function e(i,n=Xn){let r,a=we.getTransfer(n);if(i===$e)return s.UNSIGNED_BYTE;if(i===Ql)return s.UNSIGNED_SHORT_4_4_4_4;if(i===th)return s.UNSIGNED_SHORT_5_5_5_1;if(i===cd)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===ud)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===ld)return s.BYTE;if(i===hd)return s.SHORT;if(i===Fr)return s.UNSIGNED_SHORT;if(i===Jl)return s.INT;if(i===Zi)return s.UNSIGNED_INT;if(i===Ti)return s.FLOAT;if(i===Ai)return s.HALF_FLOAT;if(i===dd)return s.ALPHA;if(i===fd)return s.RGB;if(i===Ei)return s.RGBA;if(i===Gn)return s.DEPTH_COMPONENT;if(i===Wn)return s.DEPTH_STENCIL;if(i===eh)return s.RED;if(i===ih)return s.RED_INTEGER;if(i===nn)return s.RG;if(i===nh)return s.RG_INTEGER;if(i===sh)return s.RGBA_INTEGER;if(i===so||i===ro||i===ao||i===oo)if(a===Re)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===so)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===so)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ro)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ao)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rh||i===ah||i===oh||i===lh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===rh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ah)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hh||i===ch||i===uh||i===dh||i===fh||i===lo||i===ph)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===hh||i===ch)return a===Re?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===uh)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===dh)return r.COMPRESSED_R11_EAC;if(i===fh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===lo)return r.COMPRESSED_RG11_EAC;if(i===ph)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===mh||i===gh||i===vh||i===xh||i===yh||i===bh||i===_h||i===Mh||i===wh||i===Sh||i===Th||i===Ah||i===Eh||i===Ch)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===mh)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gh)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vh)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xh)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===yh)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bh)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_h)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mh)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wh)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sh)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Th)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ah)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Eh)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ch)return a===Re?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rh||i===Ph||i===Ih)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Rh)return a===Re?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ph)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ih)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Lh||i===Dh||i===ho||i===Nh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Lh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Dh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Nh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Os?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var J_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q_=`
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

}`,Gd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ka(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new be({vertexShader:J_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Bt(new Fs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vd=class extends xn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new Gd,g={},x=e.getContextAttributes(),_=null,b=null,w=[],S=[],y=new _t,M=null,N=null,E=new Ue;E.viewport=new ge;let C=new Ue;C.viewport=new ge;let L=[E,C],U=new Yl,P=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let lt=w[R];return lt===void 0&&(lt=new Ar,w[R]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(R){let lt=w[R];return lt===void 0&&(lt=new Ar,w[R]=lt),lt.getGripSpace()},this.getHand=function(R){let lt=w[R];return lt===void 0&&(lt=new Ar,w[R]=lt),lt.getHandSpace()};function W(R){let lt=S.indexOf(R.inputSource);if(lt===-1)return;let Q=w[lt];Q!==void 0&&(Q.update(R.inputSource,R.frame,h||a),Q.dispatchEvent({type:R.type,data:R.inputSource}))}function D(){n.removeEventListener("select",W),n.removeEventListener("selectstart",W),n.removeEventListener("selectend",W),n.removeEventListener("squeeze",W),n.removeEventListener("squeezestart",W),n.removeEventListener("squeezeend",W),n.removeEventListener("end",D),n.removeEventListener("inputsourceschange",Y);for(let R=0;R<w.length;R++){let lt=S[R];lt!==null&&(S[R]=null,w[R].disconnect(lt))}P=null,B=null,m.reset();for(let R in g)delete g[R];if(t.setRenderTarget(_),f=null,d=null,u=null,n=null,b=null,K.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(y.width,y.height,!1),N!==null){let R=N.camera;R.fov=N.fov,R.zoom=N.zoom,R.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){r=R,i.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){o=R,i.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(R){h=R},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(R){if(n=R,n!==null){if(_=t.getRenderTarget(),n.addEventListener("select",W),n.addEventListener("selectstart",W),n.addEventListener("selectend",W),n.addEventListener("squeeze",W),n.addEventListener("squeezestart",W),n.addEventListener("squeezeend",W),n.addEventListener("end",D),n.addEventListener("inputsourceschange",Y),x.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,pt=null,et=null;x.depth&&(et=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=x.stencil?Wn:Gn,pt=x.stencil?Os:Zi);let dt={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(dt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new De(d.textureWidth,d.textureHeight,{format:Ei,type:$e,depthTexture:new Si(d.textureWidth,d.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Q={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,Q),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new De(f.framebufferWidth,f.framebufferHeight,{format:Ei,type:$e,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await n.requestReferenceSpace(o),K.setContext(n),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(R){for(let lt=0;lt<R.removed.length;lt++){let Q=R.removed[lt],pt=S.indexOf(Q);pt>=0&&(S[pt]=null,w[pt].disconnect(Q))}for(let lt=0;lt<R.added.length;lt++){let Q=R.added[lt],pt=S.indexOf(Q);if(pt===-1){for(let dt=0;dt<w.length;dt++)if(dt>=S.length){S.push(Q),pt=dt;break}else if(S[dt]===null){S[dt]=Q,pt=dt;break}if(pt===-1)break}let et=w[pt];et&&et.connect(Q)}}function V(R,lt){lt===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(lt.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(n===null)return;let lt=R.near,Q=R.far;m.texture!==null&&(m.depthNear>0&&(lt=m.depthNear),m.depthFar>0&&(Q=m.depthFar)),U.near=C.near=E.near=lt,U.far=C.far=E.far=Q,(P!==U.near||B!==U.far)&&(n.updateRenderState({depthNear:U.near,depthFar:U.far}),P=U.near,B=U.far),U.layers.mask=R.layers.mask|6,E.layers.mask=U.layers.mask&-5,C.layers.mask=U.layers.mask&-3;let pt=R.parent,et=U.cameras;V(U,pt);for(let dt=0;dt<et.length;dt++)V(et[dt],pt);U.projectionMatrix.copy(E.projectionMatrix),U.projectionMatrixInverse.copy(E.projectionMatrixInverse),N===null&&R.isPerspectiveCamera&&(N={camera:R,fov:R.fov,zoom:R.zoom}),H(R,U,pt)};function H(R,lt,Q){Q===null?R.matrix.copy(lt.matrixWorld):(R.matrix.copy(Q.matrixWorld),R.matrix.invert(),R.matrix.multiply(lt.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(lt.projectionMatrix),R.projectionMatrixInverse.copy(lt.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=Sr*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(R){l=R,d!==null&&(d.fixedFoveation=R),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=R)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(U)},this.getCameraTexture=function(R){return g[R]};let j=null;function ct(R,lt){if(c=lt.getViewerPose(h||a),p=lt,c!==null){let Q=c.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let pt=!1;Q.length!==U.cameras.length&&(U.cameras.length=0,pt=!0);for(let Ut=0;Ut<Q.length;Ut++){let Zt=Q[Ut],ee=null;if(f!==null)ee=f.getViewport(Zt);else{let $=u.getViewSubImage(d,Zt);ee=$.viewport,Ut===0&&(t.setRenderTargetTextures(b,$.colorTexture,$.depthStencilTexture),t.setRenderTarget(b))}let J=L[Ut];J===void 0&&(J=new Ue,J.layers.enable(Ut),J.viewport=new ge,L[Ut]=J),J.matrix.fromArray(Zt.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(Zt.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(ee.x,ee.y,ee.width,ee.height),Ut===0&&(U.matrix.copy(J.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),pt===!0&&U.cameras.push(J)}let et=n.enabledFeatures;if(et&&et.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let Ut=u.getDepthInformation(Q[0]);Ut&&Ut.isValid&&Ut.texture&&m.init(Ut,n.renderState)}if(et&&et.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let Ut=0;Ut<Q.length;Ut++){let Zt=Q[Ut].camera;if(Zt){let ee=g[Zt];ee||(ee=new ka,g[Zt]=ee);let J=u.getCameraImage(Zt);ee.sourceTexture=J}}}}for(let Q=0;Q<w.length;Q++){let pt=S[Q],et=w[Q];pt!==null&&et!==void 0&&et.update(pt,lt,h||a)}j&&j(R,lt),lt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:lt}),p=null}let K=new t0;K.setAnimationLoop(ct),this.setAnimationLoop=function(R){j=R},this.dispose=function(){}}},t2=new le,c0=new re;c0.set(-1,0,0,0,1,0,0,0,1);function e2(s,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Sd(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,x,_,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),c(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,b)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,x,_):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Fi&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Fi&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=t.get(g),_=x.envMap,b=x.envMapRotation;_&&(m.envMap.value=_,m.envMapRotation.value.setFromMatrix4(t2.makeRotationFromEuler(b)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(c0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,_){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=_*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Fi&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){let x=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function i2(s,t,e,i){let n={},r={};function a(x,_){let b=_.program;i.uniformBlockBinding(x,b,n[x.id])}function o(x,_){let b=n[x.id];b===void 0&&(p(x),b=l(x),n[x.id]=b,x.addEventListener("dispose",m));let w=_.program;i.updateUBOMapping(x,w);let S=t.render.frame;r[x.id]!==S&&(h(x),r[x.id]=S)}function l(x){let _=s.createBuffer(),b=x.__size,w=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,b,w),s.bindBuffer(s.UNIFORM_BUFFER,null),_}function h(x){let _=n[x.id],b=x.uniforms,w=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let S=0,y=b.length;S<y;S++){let M=b[S];if(Array.isArray(M))for(let N=0,E=M.length;N<E;N++)c(M[N],S,N,w);else c(M,S,0,w)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function c(x,_,b,w){if(d(x,_,b,w)===!0){let S=x.__offset,y=x.value;if(Array.isArray(y)){let M=0;for(let N=0;N<y.length;N++){let E=y[N],C=v(E,!0);u(E,x.__data,M),M+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,x.__data)}}function u(x,_,b){typeof x=="number"||typeof x=="boolean"?_[b]=x:x.isMatrix3?(_[b]=x.elements[0],_[b+1]=x.elements[1],_[b+2]=x.elements[2],_[b+3]=0,_[b+4]=x.elements[3],_[b+5]=x.elements[4],_[b+6]=x.elements[5],_[b+7]=0,_[b+8]=x.elements[6],_[b+9]=x.elements[7],_[b+10]=x.elements[8],_[b+11]=0):ArrayBuffer.isView(x)?_.set(x.subarray(0,_.length-b),b):x.toArray(_,b)}function d(x,_,b,w){let S=x.value,y=_+"_"+b;if(Array.isArray(S)){w[y]===void 0&&(w[y]=[]);let M=w[y],N=!1;for(let E=0;E<S.length;E++)f(S[E],M,E)===!0&&(N=!0);return N}return f(S,w,y)}function f(x,_,b){if(_[b]===void 0)return typeof x=="number"||typeof x=="boolean"?_[b]=x:ArrayBuffer.isView(x)?_[b]=x.slice():_[b]=x.clone(),!0;{let w=_[b];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return _[b]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function p(x){let _=x.uniforms,b=0,w=16;for(let y=0,M=_.length;y<M;y++){let N=Array.isArray(_[y])?_[y]:[_[y]];for(let E=0,C=N.length;E<C;E++){let L=N[E],U=Array.isArray(L.value)?L.value:[L.value],P=Array.isArray(_[y])||Array.isArray(L.value),B=b;for(let D=0,Y=U.length;D<Y;D++){let V=U[D],H=v(V,P),j=b%w,ct=j%H.boundary,K=j+ct;b+=ct,K!==0&&w-K<H.storage&&(b+=w-K),D===0&&(B=b),b+=H.storage}let W=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new W((b-B)/Float32Array.BYTES_PER_ELEMENT),L.__offset=B}}let S=b%w;return S>0&&(b+=w-S),x.__size=b,x.__cache={},this}function v(x,_){let b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=16,b.storage=48):x.isMatrix4?(b.boundary=16,b.storage=64):x.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(b.boundary=16,b.storage=x.byteLength):te("WebGLRenderer: Unsupported uniform value type.",x),_===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(x){let _=x.target;_.removeEventListener("dispose",m),s.deleteBuffer(n[_.id]),delete n[_.id],delete r[_.id]}function g(){for(let x in n)s.deleteBuffer(n[x]);n={},r={}}return{bind:a,update:o,dispose:g}}var n2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Mn=null;function s2(){return Mn===null&&(Mn=new en(n2,16,16,nn,Ai),Mn.name="DFG_LUT",Mn.minFilter=Ve,Mn.magFilter=Ve,Mn.wrapS=vn,Mn.wrapT=vn,Mn.generateMipmaps=!1,Mn.needsUpdate=!0),Mn}var Uh=class{constructor(t={}){let{canvas:e=ym(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=$e}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=f,m=new Set([sh,nh,ih]),g=new Set([$e,Zi,Fr,Os,Ql,th]),x=new Uint32Array(4),_=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},w=null,S=null,y=[],M=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,C=!1,L=null,U=null,P=null,B=null;this._outputColorSpace=Xi;let W=0,D=0,Y=null,V=-1,H=null,j=new ge,ct=new ge,K=null,R=new ae(0),lt=0,Q=e.width,pt=e.height,et=1,dt=null,ie=null,Ut=new ge(0,0,Q,pt),Zt=new ge(0,0,Q,pt),ee=!1,J=new pi,$=new Sl,nt=!1,gt=!1,ft=new le,Vt=new k,mt=new ge,bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function Ct(){return Y===null?et:1}let F=i;function Yt(A,O){return e.getContext(A,O)}let Dt,ue,st,ne,Ft,qt,I,T,X,vt,ut,wt,Rt,rt,at,Tt,z,ot,it,At,Mt,St,jt;try{let A={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Jt,!1),e.addEventListener("webglcontextrestored",de,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),F===null){let O="webgl2";if(F=Yt(O,A),F===null)throw Yt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}pe()}catch(A){throw e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",de,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),se("WebGLRenderer: "+A.message),A}function pe(){Dt=new mb(F),Dt.init(),Mt=new K_(F,Dt),ue=new sb(F,Dt,t,Mt),st=new Z_(F,Dt),ue.reversedDepthBuffer&&d&&st.buffers.depth.setReversed(!0),U=F.createFramebuffer(),P=F.createFramebuffer(),B=F.createFramebuffer(),ne=new xb(F),Ft=new k_,qt=new j_(F,Dt,st,Ft,ue,Mt,ne),I=new pb(E),T=new bv(F),St=new ib(F,T),X=new gb(F,T,ne,St),vt=new bb(F,X,T,St,ne),ot=new yb(F,ue,qt),at=new rb(Ft),ut=new N_(E,I,Dt,ue,St,at),wt=new e2(E,Ft),Rt=new z_,rt=new H_(Dt),z=new eb(E,I,st,vt,p,l),Tt=new $_(E,vt,ue),jt=new i2(F,ne,ue,st),it=new nb(F,Dt,ne),At=new vb(F,Dt,ne),ne.programs=ut.programs,E.capabilities=ue,E.extensions=Dt,E.properties=Ft,E.renderLists=Rt,E.shadowMap=Tt,E.state=st,E.info=ne}v!==$e&&(N=new Mb(v,e.width,e.height,o,n,r));let xt=new Vd(E,F);this.xr=xt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=Dt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Dt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(A){A!==void 0&&(et=A,this.setSize(Q,pt,!1))},this.getSize=function(A){return A.set(Q,pt)},this.setSize=function(A,O,tt=!0){if(xt.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}Q=A,pt=O,e.width=Math.floor(A*et),e.height=Math.floor(O*et),tt===!0&&(e.style.width=A+"px",e.style.height=O+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(Q*et,pt*et).floor()},this.setDrawingBufferSize=function(A,O,tt){Q=A,pt=O,et=tt,e.width=Math.floor(A*tt),e.height=Math.floor(O*tt),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(v===$e){se("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(j)},this.getViewport=function(A){return A.copy(Ut)},this.setViewport=function(A,O,tt,q){A.isVector4?Ut.set(A.x,A.y,A.z,A.w):Ut.set(A,O,tt,q),st.viewport(j.copy(Ut).multiplyScalar(Ct()).round())},this.getScissor=function(A){return A.copy(Zt)},this.setScissor=function(A,O,tt,q){A.isVector4?Zt.set(A.x,A.y,A.z,A.w):Zt.set(A,O,tt,q),st.scissor(ct.copy(Zt).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(A){st.setScissorTest(ee=A)},this.setOpaqueSort=function(A){dt=A},this.setTransparentSort=function(A){ie=A},this.getClearColor=function(A){return A.copy(z.getClearColor())},this.setClearColor=function(){z.setClearColor(...arguments)},this.getClearAlpha=function(){return z.getClearAlpha()},this.setClearAlpha=function(){z.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,tt=!0){let q=0;if(A){let Z=!1;if(Y!==null){let Pt=Y.texture.format;Z=m.has(Pt)}if(Z){let Pt=Y.texture.type,Ht=g.has(Pt),Et=z.getClearColor(),zt=z.getClearAlpha(),$t=Et.r,he=Et.g,_e=Et.b;Ht?(x[0]=$t,x[1]=he,x[2]=_e,x[3]=zt,F.clearBufferuiv(F.COLOR,0,x)):(_[0]=$t,_[1]=he,_[2]=_e,_[3]=zt,F.clearBufferiv(F.COLOR,0,_))}else q|=F.COLOR_BUFFER_BIT}O&&(q|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(q|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&F.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Jt,!1),e.removeEventListener("webglcontextrestored",de,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),z.dispose(),Rt.dispose(),rt.dispose(),qt.dispose(),Ft.dispose(),I.dispose(),vt.dispose(),X.dispose(),St.dispose(),jt.dispose(),ut.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",Zf),xt.removeEventListener("sessionend",jf),Es.stop()};function Jt(A){A.preventDefault(),yd("WebGLRenderer: Context Lost."),C=!0}function de(){yd("WebGLRenderer: Context Restored."),C=!1;let A=ne.autoReset,O=Tt.enabled,tt=Tt.autoUpdate,q=Tt.needsUpdate,Z=Tt.type;pe(),ne.autoReset=A,Tt.enabled=O,Tt.autoUpdate=tt,Tt.needsUpdate=q,Tt.type=Z}function Nt(A){se("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Pe(A){let O=A.target;O.removeEventListener("dispose",Pe),si(O)}function si(A){es(A),Ft.remove(A)}function es(A){let O=Ft.get(A).programs;O!==void 0&&(O.forEach(function(tt){ut.releaseProgram(tt)}),A.isShaderMaterial&&ut.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,tt,q,Z,Pt){O===null&&(O=bt);let Ht=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Et=Yg(A,O,tt,q,Z);st.setMaterial(q,Ht);let zt=tt.index,$t=1;if(q.wireframe===!0){if(zt=X.getWireframeAttribute(tt),zt===void 0)return;$t=2}let he=tt.drawRange,_e=tt.attributes.position,Wt=he.start*$t,Me=(he.start+he.count)*$t;Pt!==null&&(Wt=Math.max(Wt,Pt.start*$t),Me=Math.min(Me,(Pt.start+Pt.count)*$t)),zt!==null?(Wt=Math.max(Wt,0),Me=Math.min(Me,zt.count)):_e!=null&&(Wt=Math.max(Wt,0),Me=Math.min(Me,_e.count));let je=Me-Wt;if(je<0||je===1/0)return;St.setup(Z,q,Et,tt,zt);let Fe,ke=it;if(zt!==null&&(Fe=T.get(zt),ke=At,ke.setIndex(Fe)),Z.isMesh)q.wireframe===!0?(st.setLineWidth(q.wireframeLinewidth*Ct()),ke.setMode(F.LINES)):ke.setMode(F.TRIANGLES);else if(Z.isLine){let vi=q.linewidth;vi===void 0&&(vi=1),st.setLineWidth(vi*Ct()),Z.isLineSegments?ke.setMode(F.LINES):Z.isLineLoop?ke.setMode(F.LINE_LOOP):ke.setMode(F.LINE_STRIP)}else Z.isPoints?ke.setMode(F.POINTS):Z.isSprite&&ke.setMode(F.TRIANGLES);if(Z.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))ke.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let vi=Z._multiDrawStarts,Xt=Z._multiDrawCounts,Li=Z._multiDrawCount,Ce=zt?T.get(zt).bytesPerElement:1,Cs=Ft.get(q).currentProgram.getUniforms();for(let xi=0;xi<Li;xi++)Cs.setValue(F,"_gl_DrawID",xi),ke.render(vi[xi]/Ce,Xt[xi])}else if(Z.isInstancedMesh)ke.renderInstances(Wt,je,Z.count);else if(tt.isInstancedBufferGeometry){let vi=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,Xt=Math.min(tt.instanceCount,vi);ke.renderInstances(Wt,je,Xt)}else ke.render(Wt,je)};function $f(A,O,tt,q){L!==null&&A.isNodeMaterial&&L.setObject(q,A),nt===!0&&at.setState(A,tt,!1),A.transparent===!0&&A.side===Ie&&A.forceSinglePass===!1?(A.side=Fi,A.needsUpdate=!0,ca(A,O,q),A.side=fs,A.needsUpdate=!0,ca(A,O,q),A.side=Ie):ca(A,O,q)}this.compile=function(A,O,tt=null){tt===null&&(tt=A),L!==null&&L.renderStart(A,O,tt),S=rt.get(tt),S.init(O),M.push(S),tt.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),A!==tt&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(S.pushLight(Z),Z.castShadow&&S.pushShadow(Z))}),S.setupLights(),L!==null&&L.updateLights(S.state.lightsArray),gt=this.localClippingEnabled,nt=at.init(this.clippingPlanes,gt),nt===!0&&at.setGlobalState(this.clippingPlanes,O),L!==null&&Tt.render(S.state.shadowsArray,tt,O);let q=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Pt=Z.material;if(Pt)if(Array.isArray(Pt))for(let Ht=0;Ht<Pt.length;Ht++){let Et=Pt[Ht];$f(Et,tt,O,Z),q.add(Et)}else $f(Pt,tt,O,Z),q.add(Pt)}),S=M.pop(),L!==null&&L.renderEnd(),q},this.compileAsync=function(A,O,tt=null){let q=this.compile(A,O,tt);return new Promise(Z=>{function Pt(){if(q.forEach(function(Ht){let zt=Ft.get(Ht).currentProgram;(zt===void 0||zt.isReady())&&q.delete(Ht)}),q.size===0){Z(A);return}setTimeout(Pt,10)}Dt.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let du=null;function Xg(A){du&&du(A)}function Zf(){Es.stop()}function jf(){Es.start()}let Es=new t0;Es.setAnimationLoop(Xg),typeof self<"u"&&Es.setContext(self),this.setAnimationLoop=function(A){du=A,xt.setAnimationLoop(A),A===null?Es.stop():Es.start()},xt.addEventListener("sessionstart",Zf),xt.addEventListener("sessionend",jf),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){se("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(A,O);let tt=xt.enabled===!0&&xt.isPresenting===!0,q=N!==null&&(Y===null||tt)&&N.begin(E,Y);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(O),O=xt.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,O,Y),S=rt.get(A,M.length),S.init(O),S.state.textureUnits=qt.getTextureUnits(),M.push(S),ft.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?$.setFromArrayCamera(O):J.setFromProjectionMatrix(ft,_i,O.reversedDepth),gt=this.localClippingEnabled,nt=at.init(this.clippingPlanes,gt),w=Rt.get(A,y.length),w.init(),y.push(w),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let Ht=E.xr.getDepthSensingMesh();Ht!==null&&fu(Ht,O,-1/0,E.sortObjects)}fu(A,O,0,E.sortObjects),w.finish(),L!==null&&L.updateLights(S.state.lightsArray),E.sortObjects===!0&&w.sort(dt,ie),yt=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,yt&&z.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),nt===!0&&at.beginShadows();let Z=S.state.shadowsArray;if(Tt.render(Z,A,O),nt===!0&&at.endShadows(),(q&&N.hasRenderPass())===!1){let Ht=w.opaque,Et=w.transmissive;if(S.setupLights(),O.isArrayCamera){let zt=O.cameras;if(Et.length>0)for(let $t=0,he=zt.length;$t<he;$t++){let _e=zt[$t];Jf(Ht,Et,A,_e)}yt&&z.render(A);for(let $t=0,he=zt.length;$t<he;$t++){let _e=zt[$t];Kf(w,A,_e,_e.viewport)}}else Et.length>0&&Jf(Ht,Et,A,O),yt&&z.render(A),Kf(w,A,O)}Y!==null&&D===0&&(qt.updateMultisampleRenderTarget(Y),qt.updateRenderTargetMipmap(Y)),q&&N.end(E),A.isScene===!0&&A.onAfterRender(E,A,O),St.resetDefaultState(),V=-1,H=null,M.pop(),M.length>0?(S=M[M.length-1],qt.setTextureUnits(S.state.textureUnits),nt===!0&&at.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,y.pop(),y.length>0?w=y[y.length-1]:w=null,L!==null&&L.renderEnd()};function fu(A,O,tt,q){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)tt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Ht=O.isArrayCamera?$:J;if(!A.frustumCulled||A.intersectsFrustum(Ht)){q&&mt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ft);let Et=vt.update(A),zt=A.material;zt.visible&&w.push(A,Et,zt,tt,mt.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let Ht=O.isArrayCamera?$:J;if(!A.frustumCulled||A.intersectsFrustum(Ht)){let Et=vt.update(A),zt=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),mt.copy(A.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),mt.copy(Et.boundingSphere.center)),mt.applyMatrix4(A.matrixWorld).applyMatrix4(ft)),Array.isArray(zt)){let $t=Et.groups;for(let he=0,_e=$t.length;he<_e;he++){let Wt=$t[he],Me=zt[Wt.materialIndex];Me&&Me.visible&&w.push(A,Et,Me,tt,mt.z,Wt,O)}}else zt.visible&&w.push(A,Et,zt,tt,mt.z,null,O)}}}let Pt=A.children;for(let Ht=0,Et=Pt.length;Ht<Et;Ht++)fu(Pt[Ht],O,tt,q)}function Kf(A,O,tt,q){let{opaque:Z,transmissive:Pt,transparent:Ht}=A;S.setupLightsView(tt),nt===!0&&at.setGlobalState(E.clippingPlanes,tt),q&&st.viewport(j.copy(q)),Z.length>0&&Do(Z,O,tt),Pt.length>0&&Do(Pt,O,tt),Ht.length>0&&Do(Ht,O,tt),st.buffers.depth.setTest(!0),st.buffers.depth.setMask(!0),st.buffers.color.setMask(!0),st.setPolygonOffset(!1)}function Jf(A,O,tt,q){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[q.id]===void 0){let Wt=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[q.id]=new De(1,1,{generateMipmaps:!0,type:Wt?Ai:$e,minFilter:Hn,samples:Math.max(4,ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let Pt=S.state.transmissionRenderTarget[q.id],Ht=q.viewport||j;Pt.setSize(Ht.z*E.transmissionResolutionScale,Ht.w*E.transmissionResolutionScale);let Et=E.getRenderTarget(),zt=E.getActiveCubeFace(),$t=E.getActiveMipmapLevel();E.setRenderTarget(Pt),E.getClearColor(R),lt=E.getClearAlpha(),lt<1&&E.setClearColor(16777215,.5),E.clear(),yt&&z.render(tt);let he=E.toneMapping;E.toneMapping=_n;let _e=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),S.setupLightsView(q),nt===!0&&at.setGlobalState(E.clippingPlanes,q),Do(A,tt,q),qt.updateMultisampleRenderTarget(Pt),qt.updateRenderTargetMipmap(Pt),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Me=0,je=O.length;Me<je;Me++){let Fe=O[Me],{object:ke,geometry:vi,material:Xt,group:Li}=Fe;if(Xt.side===Ie&&ke.layers.test(q.layers)){let Ce=Xt.side;Xt.side=Fi,Xt.needsUpdate=!0,Qf(ke,tt,q,vi,Xt,Li),Xt.side=Ce,Xt.needsUpdate=!0,Wt=!0}}Wt===!0&&(qt.updateMultisampleRenderTarget(Pt),qt.updateRenderTargetMipmap(Pt))}E.setRenderTarget(Et,zt,$t),E.setClearColor(R,lt),_e!==void 0&&(q.viewport=_e),E.toneMapping=he}function Do(A,O,tt){let q=O.isScene===!0?O.overrideMaterial:null;for(let Z=0,Pt=A.length;Z<Pt;Z++){let Ht=A[Z],{object:Et,geometry:zt,group:$t}=Ht,he=Ht.material;he.allowOverride===!0&&q!==null&&(he=q),Et.layers.test(tt.layers)&&Qf(Et,O,tt,zt,he,$t)}}function Qf(A,O,tt,q,Z,Pt){L!==null&&Z.isNodeMaterial&&L.setObject(A,Z),A.onBeforeRender(E,O,tt,q,Z,Pt),A.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(E,O,tt,q,A,Pt),Z.transparent===!0&&Z.side===Ie&&Z.forceSinglePass===!1?(Z.side=Fi,Z.needsUpdate=!0,E.renderBufferDirect(tt,O,q,Z,A,Pt),Z.side=fs,Z.needsUpdate=!0,E.renderBufferDirect(tt,O,q,Z,A,Pt),Z.side=Ie):E.renderBufferDirect(tt,O,q,Z,A,Pt),A.onAfterRender(E,O,tt,q,Z,Pt)}function tp(A){let O=0;for(let tt of A)tt.texture!==null&&O++;return O}function ca(A,O,tt){O.isScene!==!0&&(O=bt);let q=Ft.get(A),Z=S.state.lights,Pt=S.state.shadowsArray,Ht=Z.state.version,Et=ut.getParameters(A,Z.state,Pt,O,tt,S.state.lightProbeGridArray),zt=ut.getProgramCacheKey(Et),$t=q.programs;q.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;let he=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;q.envMap=I.get(A.envMap||q.environment,he),q.envMapRotation=q.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,$t===void 0&&(A.addEventListener("dispose",Pe),$t=new Map,q.programs=$t,q.programVariants=new Map);let _e=$t.get(zt);if(_e!==void 0){if(q.currentProgram===_e&&q.lightsStateVersion===Ht)return ip(A,Et),_e}else Et.uniforms=ut.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,tt,Et),A.onBeforeCompile(Et,E),_e=ut.acquireProgram(Et,zt),$t.set(zt,_e),q.uniforms=Et.uniforms;let Wt=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Wt.clippingPlanes=at.uniform),ip(A,Et),q.needsLights=Zg(A),q.lightsStateVersion=Ht,q.needsLights&&(Wt.ambientLightColor.value=Z.state.ambient,Wt.lightProbe.value=Z.state.probe,Wt.sunLights.value=Z.state.sun,Wt.sunLightShadows.value=Z.state.sunShadow,Wt.directionalLights.value=Z.state.directional,Wt.directionalLightShadows.value=Z.state.directionalShadow,Wt.spotLights.value=Z.state.spot,Wt.spotLightShadows.value=Z.state.spotShadow,Wt.rectAreaLights.value=Z.state.rectArea,Wt.ltc_1.value=Z.state.rectAreaLTC1,Wt.ltc_2.value=Z.state.rectAreaLTC2,Wt.pointLights.value=Z.state.point,Wt.pointLightShadows.value=Z.state.pointShadow,Wt.hemisphereLights.value=Z.state.hemi,Wt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Wt.sunShadowCascade.value=Z.state.sunShadowCascade,Wt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Wt.spotLightMatrix.value=Z.state.spotLightMatrix,Wt.spotLightMap.value=Z.state.spotLightMap,Wt.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=tp(S.state.lightProbeGridArray),q.currentProgram=_e,q.uniformsList=null,_e}function qg(A,O,tt,q,Z){let Pt=Ft.get(A),Ht=Pt.currentProgram.id+","+q+","+Z,Et=Pt.programVariants.get(Ht);return Et===void 0?(Et=ca(A,O,tt),Pt.programVariants.set(Ht,Et)):(Pt.currentProgram=Et,Pt.uniformsList=null,Pt.outputColorSpace=q,Pt.toneMapping=Z),Et}function ep(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=zr.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function ip(A,O){let tt=Ft.get(A);tt.outputColorSpace=O.outputColorSpace,tt.batching=O.batching,tt.batchingColor=O.batchingColor,tt.instancing=O.instancing,tt.instancingColor=O.instancingColor,tt.instancingMorph=O.instancingMorph,tt.skinning=O.skinning,tt.morphTargets=O.morphTargets,tt.morphNormals=O.morphNormals,tt.morphColors=O.morphColors,tt.morphTargetsCount=O.morphTargetsCount,tt.numClippingPlanes=O.numClippingPlanes,tt.numIntersection=O.numClipIntersection,tt.vertexAlphas=O.vertexAlphas,tt.vertexTangents=O.vertexTangents,tt.toneMapping=O.toneMapping}function Yg(A,O,tt,q,Z){O.isScene!==!0&&(O=bt),qt.resetTextureUnits();let Pt=O.fog,Ht=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,Et=Y===null?E.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:we.workingColorSpace,zt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,$t=I.get(q.envMap||Ht,zt),he=q.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,_e=!!tt.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Wt=!!tt.morphAttributes.position,Me=!!tt.morphAttributes.normal,je=!!tt.morphAttributes.color,Fe=_n;q.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Fe=E.toneMapping);let ke=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,vi=ke!==void 0?ke.length:0,Xt=Ft.get(q),Li=S.state.lights;if(nt===!0&&(gt===!0||A!==H)){let Be=A===H&&q.id===V;at.setState(q,A,Be)}let Ce=!1,Cs=!1;q.version===Xt.__version?Xt.needsLights&&Xt.lightsStateVersion!==Li.state.version||Z.isBatchedMesh&&Xt.batching===!1||!Z.isBatchedMesh&&Xt.batching===!0||Z.isBatchedMesh&&Xt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Xt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Xt.instancing===!1||!Z.isInstancedMesh&&Xt.instancing===!0||Z.isSkinnedMesh&&Xt.skinning===!1||!Z.isSkinnedMesh&&Xt.skinning===!0||Z.isInstancedMesh&&Xt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Xt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Xt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Xt.instancingMorph===!1&&Z.morphTexture!==null||Xt.envMap!==$t||q.fog===!0&&Xt.fog!==Pt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==at.numPlanes||Xt.numIntersection!==at.numIntersection)||Xt.vertexAlphas!==he||Xt.vertexTangents!==_e||Xt.morphTargets!==Wt||Xt.morphNormals!==Me||Xt.morphColors!==je||Xt.morphTargetsCount!==vi||Xt.numLightProbeGrids!==tp(S.state.lightProbeGridArray)?Ce=!0:(Xt.outputColorSpace!==Et||Xt.toneMapping!==Fe)&&(Cs=!0):(Ce=!0,Xt.__version=q.version);let xi=Xt.currentProgram;(Ce===!0||Cs===!0)&&(xi=Cs===!0?qg(q,O,Z,Et,Fe):ca(q,O,Z),L&&q.isNodeMaterial&&L.onUpdateProgram(q,xi,Xt));let No=!1,is=!1,Rs=!1,Ee=xi.getUniforms(),di=Xt.uniforms;if(st.useProgram(xi.program)&&(No=!0,is=!0,Rs=!0),q.id!==V&&(V=q.id,is=!0),No||H!==A){st.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ee.setValue(F,"projectionMatrix",A.projectionMatrix),Ee.setValue(F,"viewMatrix",A.matrixWorldInverse);let ri=Ee.map.cameraPosition;ri!==void 0&&ri.setValue(F,Vt.setFromMatrixPosition(A.matrixWorld)),ue.logarithmicDepthBuffer&&Ee.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Ee.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),H!==A&&(H=A,is=!0,Rs=!0)}if(Xt.needsLights&&(Li.state.sunShadowMap.length>0&&Ee.setValue(F,"sunShadowMap",Li.state.sunShadowMap,qt),Li.state.directionalShadowMap.length>0&&Ee.setValue(F,"directionalShadowMap",Li.state.directionalShadowMap,qt),Li.state.spotShadowMap.length>0&&Ee.setValue(F,"spotShadowMap",Li.state.spotShadowMap,qt),Li.state.pointShadowMap.length>0&&Ee.setValue(F,"pointShadowMap",Li.state.pointShadowMap,qt)),Z.isSkinnedMesh){Ee.setOptional(F,Z,"bindMatrix"),Ee.setOptional(F,Z,"bindMatrixInverse");let Be=Z.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),Ee.setValue(F,"boneTexture",Be.boneTexture,qt))}Z.isBatchedMesh&&(Ee.setOptional(F,Z,"batchingTexture"),Ee.setValue(F,"batchingTexture",Z._matricesTexture,qt),Ee.setOptional(F,Z,"batchingIdTexture"),Ee.setValue(F,"batchingIdTexture",Z._indirectTexture,qt),Ee.setOptional(F,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Ee.setValue(F,"batchingColorTexture",Z._colorsTexture,qt));let an=tt.morphAttributes;if((an.position!==void 0||an.normal!==void 0||an.color!==void 0)&&ot.update(Z,tt,xi),(is||Xt.receiveShadow!==Z.receiveShadow)&&(Xt.receiveShadow=Z.receiveShadow,Ee.setValue(F,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(di.envMapIntensity.value=O.environmentIntensity),di.dfgLUT!==void 0&&(di.dfgLUT.value=s2()),is){if(Ee.setValue(F,"toneMappingExposure",E.toneMappingExposure),Xt.needsLights&&$g(di,Rs),Pt&&q.fog===!0&&wt.refreshFogUniforms(di,Pt),wt.refreshMaterialUniforms(di,q,et,pt,S.state.transmissionRenderTarget[A.id]),Xt.needsLights&&Xt.numLightProbeGrids>0){let Be=b,ri=0;for(let Dn of S.state.lightProbeGridArray)Dn.texture!==null&&(Be.textures[ri]=Dn.texture,Be.min[ri]=Dn.boundingBox.min,Be.max[ri]=Dn.boundingBox.max,Be.resolution[ri]=Dn.resolution,ri++);for(let Dn in Be)Be[Dn].length=ri;di.probesSH.value=Be.textures,di.probesMin.value=Be.min,di.probesMax.value=Be.max,di.probesResolution.value=Be.resolution}zr.upload(F,ep(Xt),di,qt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(zr.upload(F,ep(Xt),di,qt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Ee.setValue(F,"center",Z.center),Ee.setValue(F,"modelViewMatrix",Z.modelViewMatrix),Ee.setValue(F,"normalMatrix",Z.normalMatrix),Ee.setValue(F,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Be=q.uniformsGroups;for(let ri=0,Dn=Be.length;ri<Dn;ri++){let sp=Be[ri];jt.update(sp,xi),jt.bind(sp,xi)}}return xi}function $g(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Zg(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(A,O,tt){let q=Ft.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ft.get(A.texture).__webglTexture=O,Ft.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:tt,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let tt=Ft.get(A);tt.__webglFramebuffer=O,tt.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,tt=0){Y=A,W=O,D=tt;let q=null,Z=!1,Pt=!1;if(A){let Et=Ft.get(A);if(Et.__useDefaultFramebuffer!==void 0){st.bindFramebuffer(F.FRAMEBUFFER,Et.__webglFramebuffer),j.copy(A.viewport),ct.copy(A.scissor),K=A.scissorTest,st.viewport(j),st.scissor(ct),st.setScissorTest(K),V=-1;return}else if(Et.__webglFramebuffer===void 0)qt.setupRenderTarget(A);else if(Et.__hasExternalTextures)qt.rebindTextures(A,Ft.get(A.texture).__webglTexture,Ft.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let he=A.depthTexture;if(Et.__boundDepthTexture!==he){if(he!==null&&Ft.has(he)&&(A.width!==he.image.width||A.height!==he.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");qt.setupDepthRenderbuffer(A)}}let zt=A.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(Pt=!0);let $t=Ft.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray($t[O])?q=$t[O][tt]:q=$t[O],Z=!0):A.samples>0&&qt.useMultisampledRTT(A)===!1?q=Ft.get(A).__webglMultisampledFramebuffer:Array.isArray($t)?q=$t[tt]:q=$t,j.copy(A.viewport),ct.copy(A.scissor),K=A.scissorTest}else j.copy(Ut).multiplyScalar(et).floor(),ct.copy(Zt).multiplyScalar(et).floor(),K=ee;if(tt!==0&&(q=U),st.bindFramebuffer(F.FRAMEBUFFER,q)&&st.drawBuffers(A,q),st.viewport(j),st.scissor(ct),st.setScissorTest(K),Z){let Et=Ft.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+O,Et.__webglTexture,tt)}else if(Pt){let Et=O;for(let zt=0;zt<A.textures.length;zt++){let $t=Ft.get(A.textures[zt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+zt,$t.__webglTexture,tt,Et)}}else if(A!==null&&tt!==0){let Et=Ft.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Et.__webglTexture,tt)}V=-1};function np(A){let O=Ft.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=ue.textureFormatReadable(A.format),O.__typeReadable=ue.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,tt,q,Z,Pt,Ht,Et=0){if(!(A&&A.isWebGLRenderTarget)){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Ft.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ht!==void 0&&(zt=zt[Ht],Array.isArray(zt)&&(zt=zt[0])),zt){st.bindFramebuffer(F.FRAMEBUFFER,zt);try{let $t=A.textures[Et],he=$t.format,_e=$t.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Et);let Wt=np($t);if(Wt.__formatReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Wt.__typeReadable===!1){se("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-q&&tt>=0&&tt<=A.height-Z&&F.readPixels(O,tt,q,Z,Mt.convert(he),Mt.convert(_e),Pt)}finally{let $t=Y!==null?Ft.get(Y).__webglFramebuffer:null;st.bindFramebuffer(F.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(A,O,tt,q,Z,Pt,Ht,Et=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Ft.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ht!==void 0&&(zt=zt[Ht],Array.isArray(zt)&&(zt=zt[0])),zt)if(O>=0&&O<=A.width-q&&tt>=0&&tt<=A.height-Z){st.bindFramebuffer(F.FRAMEBUFFER,zt);let $t=A.textures[Et],he=$t.format,_e=$t.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Et);let Wt=np($t);if(Wt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Wt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Me),F.bufferData(F.PIXEL_PACK_BUFFER,Pt.byteLength,F.STREAM_READ),F.readPixels(O,tt,q,Z,Mt.convert(he),Mt.convert(_e),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let je=Y!==null?Ft.get(Y).__webglFramebuffer:null;st.bindFramebuffer(F.FRAMEBUFFER,je);let Fe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await _m(F,Fe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Me),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Pt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Me),F.deleteSync(Fe),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,tt=0){let q=Math.pow(2,-tt),Z=Math.floor(A.image.width*q),Pt=Math.floor(A.image.height*q),Ht=O!==null?O.x:0,Et=O!==null?O.y:0;qt.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,tt,0,0,Ht,Et,Z,Pt),st.unbindTexture()},this.copyTextureToTexture=function(A,O,tt=null,q=null,Z=0,Pt=0){let Ht,Et,zt,$t,he,_e,Wt,Me,je,Fe=A.isCompressedTexture?A.mipmaps[Pt]:A.image;if(tt!==null)Ht=tt.max.x-tt.min.x,Et=tt.max.y-tt.min.y,zt=tt.isBox3?tt.max.z-tt.min.z:1,$t=tt.min.x,he=tt.min.y,_e=tt.isBox3?tt.min.z:0;else{let Ee=Math.pow(2,-Z);Ht=Math.floor(Fe.width*Ee),Et=Math.floor(Fe.height*Ee),A.isDataArrayTexture?zt=Fe.depth:A.isData3DTexture?zt=Math.floor(Fe.depth*Ee):zt=1,$t=0,he=0,_e=0}q!==null?(Wt=q.x,Me=q.y,je=q.z):(Wt=0,Me=0,je=0);let ke=Mt.convert(O.format),vi=Mt.convert(O.type),Xt;O.isData3DTexture?(qt.setTexture3D(O,0),Xt=F.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(qt.setTexture2DArray(O,0),Xt=F.TEXTURE_2D_ARRAY):(qt.setTexture2D(O,0),Xt=F.TEXTURE_2D),st.activeTexture(F.TEXTURE0),st.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,O.flipY),st.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),st.pixelStorei(F.UNPACK_ALIGNMENT,O.unpackAlignment);let Li=st.getParameter(F.UNPACK_ROW_LENGTH),Ce=st.getParameter(F.UNPACK_IMAGE_HEIGHT),Cs=st.getParameter(F.UNPACK_SKIP_PIXELS),xi=st.getParameter(F.UNPACK_SKIP_ROWS),No=st.getParameter(F.UNPACK_SKIP_IMAGES);st.pixelStorei(F.UNPACK_ROW_LENGTH,Fe.width),st.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Fe.height),st.pixelStorei(F.UNPACK_SKIP_PIXELS,$t),st.pixelStorei(F.UNPACK_SKIP_ROWS,he),st.pixelStorei(F.UNPACK_SKIP_IMAGES,_e);let is=A.isDataArrayTexture||A.isData3DTexture,Rs=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let Ee=Ft.get(A),di=Ft.get(O),an=Ft.get(Ee.__renderTarget),Be=Ft.get(di.__renderTarget);st.bindFramebuffer(F.READ_FRAMEBUFFER,an.__webglFramebuffer),st.bindFramebuffer(F.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let ri=0;ri<zt;ri++)is&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ft.get(A).__webglTexture,Z,_e+ri),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ft.get(O).__webglTexture,Pt,je+ri)),F.blitFramebuffer($t,he,$t+Ht,he+Et,Wt,Me,Wt+Ht,Me+Et,F.DEPTH_BUFFER_BIT,F.NEAREST);st.bindFramebuffer(F.READ_FRAMEBUFFER,null),st.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Ft.has(A)){let Ee=Ft.get(A),di=Ft.get(O);st.bindFramebuffer(F.READ_FRAMEBUFFER,P),st.bindFramebuffer(F.DRAW_FRAMEBUFFER,B);for(let an=0;an<zt;an++)is?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.__webglTexture,Z,_e+an):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ee.__webglTexture,Z),Rs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,di.__webglTexture,Pt,je+an):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,di.__webglTexture,Pt),Z!==0?F.blitFramebuffer($t,he,$t+Ht,he+Et,Wt,Me,Wt+Ht,Me+Et,F.COLOR_BUFFER_BIT,F.NEAREST):Rs?F.copyTexSubImage3D(Xt,Pt,Wt,Me,je+an,$t,he,Ht,Et):F.copyTexSubImage2D(Xt,Pt,Wt,Me,$t,he,Ht,Et);st.bindFramebuffer(F.READ_FRAMEBUFFER,null),st.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Rs?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Xt,Pt,Wt,Me,je,Ht,Et,zt,ke,vi,Fe.data):O.isCompressedArrayTexture?F.compressedTexSubImage3D(Xt,Pt,Wt,Me,je,Ht,Et,zt,ke,Fe.data):F.texSubImage3D(Xt,Pt,Wt,Me,je,Ht,Et,zt,ke,vi,Fe):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Pt,Wt,Me,Ht,Et,ke,vi,Fe.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Pt,Wt,Me,Fe.width,Fe.height,ke,Fe.data):F.texSubImage2D(F.TEXTURE_2D,Pt,Wt,Me,Ht,Et,ke,vi,Fe);st.pixelStorei(F.UNPACK_ROW_LENGTH,Li),st.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ce),st.pixelStorei(F.UNPACK_SKIP_PIXELS,Cs),st.pixelStorei(F.UNPACK_SKIP_ROWS,xi),st.pixelStorei(F.UNPACK_SKIP_IMAGES,No),Pt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&F.generateMipmap(Xt),st.unbindTexture()},this.initRenderTarget=function(A){Ft.get(A).__webglFramebuffer===void 0&&qt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?qt.setTextureCube(A,0):A.isData3DTexture?qt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?qt.setTexture2DArray(A,0):qt.setTexture2D(A,0),st.unbindTexture()},this.resetState=function(){W=0,D=0,Y=null,st.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var G=(s,t,e)=>Math.min(e,Math.max(t,s)),fe=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z),It=(s,t,e)=>s+(t-s)*e,ve=s=>Math.atan2(Math.sin(s),Math.cos(s)),We=(s,t)=>Math.atan2(s.x-t.x,s.z-t.z),Le=(s,t=0)=>({x:s[0],z:s[1],l:t}),Sn=s=>({x:s.x,z:s.z,l:s.l||0});function Hd(s,t,e){let i=!1;for(let n=0,r=s.length-1;n<s.length;r=n++){let a=s[n],o=s[r];a[1]>e!=o[1]>e&&t<(o[0]-a[0])*(e-a[1])/(o[1]-a[1])+a[0]&&(i=!i)}return i}function r2(s,t,e){for(let i of s){if(!Hd(i[0],t,e))continue;let n=!1;for(let r=1;r<i.length;r++)if(Hd(i[r],t,e)){n=!0;break}if(!n)return!0}return!1}function qn(s){let t=0;for(let e=1;e<s.length;e++)t+=fe(s[e-1],s[e]);return t}function dn(s,t){for(let e=1;e<s.length;e++){let i=s[e-1],n=s[e],r=fe(i,n);if(!(r<.001)){if(t<=r){let a=t/r;return{x:It(i.x,n.x,a),z:It(i.z,n.z,a),l:i.l===n.l?i.l:Math.max(i.l,n.l),yaw:We(i,n)}}t-=r}}return{...s.at(-1),yaw:s.length>1?We(s.at(-2),s.at(-1)):0}}var Gh=class{constructor({meta:t,field:e}){let[i,n,r]=t.nav;this.w=i,this.h=n,this.q=r,this.field=e,this.meta=t,this.deck=t.deckY,this.ramps=t.ramps;let a=([o,l,h,c,u,d],f)=>({x:o,z:l,xn:h,zn:c,span:u,height:d,l:f});this.link=a(t.convention,4),this.passage=a(t.passage||[176.27,99.02,0,-1,13.5,6.24],6),this.shops=t.shops,this.index=new Map;for(let o of this.shops){this.index.set(o.id,o);let l=o.outline.map(c=>c[0]),h=o.outline.map(c=>c[1]);o.bounds=[Math.min(...l),Math.min(...h),Math.max(...l),Math.max(...h)]}this.upperW=432,this.upperH=540,this.upper=new Uint8Array(this.upperW*this.upperH);for(let o=0;o<this.upperH;o++)for(let l=0;l<this.upperW;l++){let h=l/r+163,c=o/r+131;r2(t.upper,h,c)&&(this.upper[l+o*this.upperW]=1)}this.grid=[],this.prevSlide=0}prepare(){var t;(t=this.grid)[0]??(t[0]=new mo(this,0,3))}store(t){let e=t.x,i=t.z;if(t.l>0)return null;for(let n of this.shops){let r=n.bounds;if(!(e<r[0]||e>r[2]||i<r[1]||i>r[3])&&Hd(n.outline,e,i))return n}return null}backed(t,e){return t>=0&&e>=0&&t<621&&e<312&&this.field[Math.round(e*this.q)*this.w+Math.round(t*this.q)]>0}bank(t){return t>=6?this.passage:this.link}levelPoint(t,e,i,n=i){let{x:r,z:a,xn:o,zn:l}=this.bank(n);return{x:r+(e*o+t*l),z:a+(e*l-t*o),l:i}}conventionAt(t,e,i=4){let n=this.bank(i);return t-=n.x,e-=n.z,{u:t*n.zn-e*n.xn,h:t*n.xn+e*n.zn}}walk(t,e,i=0){if(i>=4){if(i>7)return!1;let{u:n,h:r}=this.conventionAt(t,e,i),a=Math.abs(n);return i%2===0?a<=1.076&&a>=.347&&r>=-.564&&r<14.164:!(r<1.133||r>21.637||a>(i===7?5.94:6.362)||r<14.164&&a<2.664||a<2.27&&r>20.853||a>=1.93&&a<=2.769&&(i===7?r>16.54&&r<19.568:r>15.245&&r<20.632))}if(i===1){let n=Math.round((t-163)*this.q),r=Math.round((e-131)*this.q);if(n<0||r<0||n>=this.upperW||r>=this.upperH)return!1;if(e>=164.1&&e<164.77){for(let a of this.ramps)if(Math.abs(t-a[0])<1.65)return Math.abs(t-a[0])>=.34&&Math.abs(t-a[0])<=1.06}return this.upper[r*this.upperW+n]>0}if(i>1){let n=this.ramps[i-2],r=Math.abs(t-n[0]);return r<=1.065&&r>=.34&&e>=n[1]-.06&&e<=n[3]+.68}return!(!this.backed(t,e)||e>=150.6&&e<159.72&&(Math.abs(t-171.3)<1.68||Math.abs(t-197.7)<1.68))}height(t,e,i=0){if(i>=4){let n=this.bank(i);return i%2?n.height:n.height*G(this.conventionAt(t,e,i).h/n.span,0,1)}if(i===1)return this.deck;if(i>1){let n=this.ramps[i-2];return G((e-n[1])/(n[3]-n[1]),0,1)*n[5]}if(t>414.3&&t<542.7&&e>116.7&&e<192){let n=Math.abs(t-436)<2.5||Math.abs(t-495)<9||Math.abs(t-523)<2.5;if(e>182&&n){let r=(e-182)*.1;return Math.min(0,4.32*(r-1)+(Math.abs(t-495)<6?.154:.072)*Math.min(1,r*10))}return-4.32-1.92*G((143-e)/20,0,1)}return 0}legal(t,e,i){if(i>=4||!i&&(t>258&&t<261&&e>=189&&e<=193.1||t>174.65&&t<177.9&&e>98&&e<100.1)){let n=i?i&-2:t>220?4:6,{u:r,h:a}=this.conventionAt(t,e,n);return i===n?a<-.564?i=0:a>=14.164&&(i=n+1):i===n+1?Math.abs(r)<1.14&&a<14.164&&a>14.05&&(i=n):a>=-.564&&a<-.451&&Math.abs(r)<1.473&&(i=n),this.walk(t,e,i)?i:-1}if(i>=2)e<150.6&&(i=0),e>=164.762&&(i=1);else if(e>=150.6&&e<164.762&&(i===0&&e<150.82||i===1&&e>=164.51)){for(let n=0;n<2;n++)if(Math.abs(t-this.ramps[n][0])<1.17){i=n+2;break}}return this.walk(t,e,i)?i:-1}move(t,e,i,n=!0){let r=Math.hypot(e,i);if(r<1e-6)return 0;let a=t.x,o=t.z,l=Math.ceil(r/.041),h=e/l,c=i/l;for(let u=0;u<l;u++){let d=t.x+h,f=t.z+c,p=this.legal(d,f,t.l);if(p>=0){t.x=d,t.z=f,t.l=p;continue}if(!n)break;let v=this.legal(d,t.z,t.l),m=this.legal(t.x,f,t.l),g=Math.abs(h),x=Math.abs(c);if(g>x*.16&&v>=0||x>g*.16&&m>=0){v>=0&&(m<0||g>x)?(t.x=d,t.l=v):(t.z=f,t.l=m);continue}let _=r/l,b=.146,w=t.x,S=t.z,y=(this.walk(w+b,S,t.l)-this.walk(w-b,S,t.l))*2,M=(this.walk(w,S+b,t.l)-this.walk(w,S-b,t.l))*2;for(let C of[-1,1])for(let L of[-1,1])this.walk(w+C*b,S+L*b,t.l)&&(y+=C,M+=L);let N=y*y+M*M;if(N<.1)break;let E=(y*c-M*h)/N;if(Math.abs(E)*Math.sqrt(N)<_*.24||(d=w-M*E,f=S+y*E,p=this.legal(d,f,t.l),p<0))break;t.x=d,t.z=f,t.l=p}return Math.hypot(t.x-a,t.z-o)}straight(t,e,i=0){if(t.l!==e.l)return!1;let n=e.x-t.x,r=e.z-t.z,a=Math.hypot(n,r),o=Math.ceil(a*22)+1,l=-r*i/(a||1),h=n*i/(a||1);for(let c=0;c<=o;c++){let u=c/o,d=t.x+n*u,f=t.z+r*u;if(!this.walk(d,f,t.l)||i&&c>1&&c<o-1&&(!this.walk(d+l,f+h,t.l)||!this.walk(d-l,f-h,t.l)))return!1}return!0}closest(t,e,i=0,n=8){if(this.walk(t,e,i))return{x:t,z:e,l:i};for(let r=.16;r<=n+.01;r+=.16)for(let a=0;a<40;a++){let o=a*.1570796327,l=t+r*Math.cos(o),h=e+r*Math.sin(o);if(this.walk(l,h,i))return{x:l,z:h,l:i}}return null}path(t,e,i=!1){let n=Sn(t),r=Sn(e);if(!this.walk(n.x,n.z,n.l)||!this.walk(r.x,r.z,r.l))return null;if(n.l===r.l&&this.straight(n,r,.13))return[n,r];if(n.l===r.l&&(n.l<=1||n.l>3&&n.l%2===1))return this.find(n,r);if(n.l>=4||r.l>=4){if(n.l<4)return this.path(r,n,!0)?.reverse()??null;let h=n.l&-2,c=h+1,u=n.l===c?i?-1:1:Math.sign(this.conventionAt(n.x,n.z,h).u),d=r.l===h?Math.sign(this.conventionAt(r.x,r.z,h).u):u,f=(m,g,x=u)=>this.levelPoint(x*.719,m,g,h);if(n.l===h&&r.l===c){let m=this.find(f(14.64,c),r);return m?[n,f(13.666,h),...m]:null}if(n.l===h&&r.l===h)return[n,f(13.79,h),f(14.64,c),f(14.64,c,d),f(13.79,h,d),r];if(r.l===h)return this.path(r,n)?.reverse()??null;let p=n.l===h?[n]:this.find(n,f(14.677,c))?.concat([f(13.725,h)]),v=this.path(f(-1.052,0),r);return p&&v?[...p,f(-.094,h),...v]:null}if(r.l>1&&n.l<=1)return this.path(r,n)?.reverse()??null;let a=null,o=1/0,l=n.l>1?[n.l-2]:[0,1];for(let h of l){let[c,u,,d]=this.ramps[h];for(let f of n.l>1?[Math.sign(n.x-c)]:[-1,1]){let p=c+f*.714,v={x:p,z:u-.69,l:0},m={x:p,z:d+.92,l:1};if((n.l===1||n.l>1&&r.l===0)&&([v,m]=[m,v]),fe(n,v)+fe(m,r)+(d-u)>=o&&n.l<2)continue;let g=n.l>1&&Math.sign(n.x-c)===f?[n]:this.find(n,v);if(!g)continue;let x=r.l>1?this.path(m,r):this.find(m,r);if(!x)continue;let _=[{x:p,z:u+.05,l:2+h},{x:p,z:d+.64,l:2+h}];v.l===1&&_.reverse(),n.l>1&&_.shift();let b=[...g,..._,...x],w=n.l<=1&&r.l<=1&&f!==(v.l===1?1:-1),S=qn(b)+(w?9:0);S<o&&(a=b,o=S)}}return a}find(t,e){var n,r,a,o;return t.l!==e.l||t.l>1&&t.l!==5&&t.l!==7?null:this.straight(t,e,.19)?[t,e]:((n=this.grid)[r=t.l]??(n[r]=new mo(this,t.l,3))).route(t,e)||((a=this.grid)[o=t.l+16]??(a[o]=new mo(this,t.l,2))).route(t,e)}},mo=class{constructor(t,e,i){this.floor=t,this.l=e,this.stride=i,this.ox=e?163:0,this.oz=e?131:0,e===5&&(this.ox=255,this.oz=182),e===7&&(this.ox=167,this.oz=74);let n=this.w=Math.ceil((e===5?325:e===7?196:e?t.upperW:t.w)/i),r=this.h=Math.ceil((e===5?252:e===7?283:e?t.upperH:t.h)/i);this.spacing=i/t.q;let a=n*r,o=this.space=new Uint8Array(a);for(let l=1;l<r-1;l++){let h=l*n,c=this.oz+l*this.spacing;for(let u=1;u<n-1;u++)t.walk(this.ox+u*this.spacing,c,e)&&(o[h+u]=12)}for(let l=n+1;l<a-n-1;l++)o[l]&&(o[l]=Math.min(o[l],1+Math.min(o[l-1],o[l-n],o[l-n-1],o[l-n+1])));for(let l=a-n-2;l>n;l--)o[l]&&(o[l]=Math.min(o[l],1+Math.min(o[l+1],o[l+n],o[l+n-1],o[l+n+1])));this.g=new Float32Array(a),this.seen=new Int32Array(a),this.from=new Int32Array(a),this.id=0,this.keys=new Int32Array(8192),this.costs=new Float64Array(8192),this.deltas=[1,-1,n,-n,n+1,n-1,-n+1,-n-1]}coord(t){return{x:t%this.w*this.spacing+this.ox,z:Math.floor(t/this.w)*this.spacing+this.oz,l:this.l}}near(t){let e=Math.round((t.x-this.ox)/this.spacing),i=Math.round((t.z-this.oz)/this.spacing),n=-1,r=1/0;for(let a=-3;a<=3;a++)for(let o=-3;o<=3;o++){let l=(i+a)*this.w+o+e,h=this.space[l];if(!h)continue;let c=this.coord(l),u=fe(t,c)+.088/Math.min(h,4);u<r&&this.floor.straight(t,c)&&(n=l,r=u)}return n}push(t,e){let i=this.n++;if(i>=this.keys.length){let a=new Int32Array(i*2),o=new Float64Array(i*2);a.set(this.keys),o.set(this.costs),this.keys=a,this.costs=o}let n=this.keys,r=this.costs;for(;i>0;){let a=i-1>>1;if(e>=r[a])break;n[i]=n[a],r[i]=r[a],i=a}n[i]=t,r[i]=e}pop(){let t=this.keys,e=this.costs,i=t[0],n=--this.n,r=t[n],a=e[n],o=0;for(;o*2+1<n;){let l=o*2+1;if(l+1<n&&e[l+1]<e[l]&&l++,e[l]>=a)break;t[o]=t[l],e[o]=e[l],o=l}return t[o]=r,e[o]=a,i}route(t,e){let i=this.near(t),n=this.near(e);if(i<0||n<0)return null;let{g:r,space:a,from:o,seen:l,w:h,deltas:c}=this,u=++this.id,d=n%h,f=n/h|0;for(r[i]=0,l[i]=u,this.n=0,this.push(i,0);this.n;){let p=this.pop();if(p===n){let v=[e];for(let g=p;g!==i;g=o[g])v.push(this.coord(g));v.push(this.coord(i),t),v.reverse();let m=[t];for(let g=0;g<v.length-1;){let x=g+1;for(let _=v.length-1;_>x;){if(this.floor.straight(v[g],v[_],.128)){x=_;break}_-=Math.max(1,Math.trunc((_-x)*.148))}if(x===g+1&&!this.floor.straight(v[g],v[x]))return null;m.push(v[x]),g=x}return m}if(l[p]!==-u){l[p]=-u;for(let v=0;v<8;v++){let m=p+c[v],g=a[m];if(!g||l[m]===-u||v>=4&&(!a[p+(v%2===0?1:-1)]||!a[p+(v<6?h:-h)]))continue;let x=r[p]+(v>=4?1.41421356:1)*(1+(g>=5?0:g===1?1.14:g===2?.35:g===3?.107:.036));if(l[m]===u&&x+1e-4>=r[m])continue;o[m]=p,l[m]=u,r[m]=x;let _=Math.abs(d-m%h),b=Math.abs(f-(m/h|0));this.push(m,x+1.11*(Math.max(_,b)+Math.min(_,b)*.41421356))}}}return null}},Vh=class{constructor(t){this.floor=t,this.clear()}clear(){this.route=null,this.dest=null,this.pin=null,this.meters=0,this.title="",this.active=!1,this.next=0,this.kind=""}set(t,e,i,n,r=null){return this.clear(),this.title=i,this.kind=n,this.dest=Sn(e),n==="pin"&&r&&(this.pin={id:r.id,look:r.look&&{...r.look},ko:r.ko,type:r.type,view:r.view}),this.rebuild(t),this.route}rebuild(t){this.route=this.floor.path(t,this.dest),this.active=!!this.route,this.route&&(this.meters=qn(this.route)),this.next=.4}update(t,e){if(!this.active)return;let i=this.route;if(this.next-=e,!!i[1]){for(;i.length>2;){let r=i[2];if(fe(t,i[1])<.43||this.next<=0&&fe(t,i[1])<8&&this.floor.straight(t,r,.113))i.splice(1,1);else break}if(this.next<=0){let r=i[1];if(r.l===t.l&&!this.floor.straight(t,r)||r.l!==t.l&&r.l<=1&&t.l<=1||fe(t,i[0])>6.9){this.rebuild(t);return}this.next=.24}i[0]=Sn(t),this.meters=qn(i)}}};var Yn=k,a2=Math.PI,gs=2*a2,Xe=[{title:"First Flight",type:"Crane",place:"Starfield Library",ko:"\uBCC4\uB9C8\uB2F9\uB3C4\uC11C\uAD00",clue:"A paper crane wakes among the holiday lights.",line:"A wish slipped out from between two pages.",pos:[184.12,2.54,165.48],stand:[184,171.82],color:16764008,arc:1.15,speed:.75,tempo:3.9,size:1.04,range:6},{title:"Sugar Moon",type:"Hare",place:"Kakao Friends",ko:"\uCE74\uCE74\uC624\uD504\uB80C\uC988",clue:"Follow the blue track to the yellow toy shop.",line:"A sugar moon rose over the toy shelves.",pos:[174.48,1.62,200.27],stand:[174.47,194.93],color:16755329,arc:.72,speed:1.18,tempo:3.3,size:.77,range:5,shop:"01-19"},{title:"Glasswing",type:"Butterfly",place:"BUTTER",ko:"\uBC84\uD130",clue:"Find the wings in the gift displays past Uniqlo.",line:"Wings scattered a little snow on the ribbon.",pos:[287.36,2.13,113.8],stand:[287.35,107.91],color:16158418,arc:.95,speed:1.52,tempo:3.25,size:.84,range:5.3,shop:"05-13"},{title:"The Archivist",type:"Owl",place:"Youngpoong Books",ko:"\uC601\uD48D\uBB38\uACE0",clue:"Inside the bookstore, follow the long central aisle.",line:"The owl remembered every name in the city.",pos:[338.9,2.15,181.56],stand:[344.7,179.52],color:9889023,arc:.721,speed:1.27,tempo:3.16,size:.87,range:5.4,shop:"08-12"},{title:"Interlude",type:"Fox",place:"Live Plaza",ko:"\uB77C\uC774\uBE0C\uD50C\uB77C\uC790",clue:"A fox dances in front of the grand piano.",line:"Three quiet notes, then the whole room answered.",pos:[335.46,2.16,274.52],stand:[336.6,271.32],color:16749148,arc:1.47,speed:1.42,tempo:2.98,size:.91,range:6.4},{title:"House Lights",type:"Stag",place:"Megabox \xB7 Lower foyer",ko:"\uBA54\uAC00\uBC15\uC2A4",clue:"Descend the broad steps toward the circular screen.",line:"The last screening spilled beyond its frame.",pos:[495.44,-2.26,171.55],stand:[495.4,178.41],color:13807615,arc:2.46,speed:1.17,tempo:2.92,size:1.12,range:7,shop:"10-34"},{title:"Blue Hour",type:"Ray",place:"Aquarium \xB7 Sea tunnel",ko:"\uC544\uCFE0\uC544\uB9AC\uC6C0",clue:"Beyond the jellyfish, look under the glass arch.",line:"An ocean of stars passed overhead.",pos:[559.51,2.38,142.1],stand:[559.5,149.17],color:5434879,arc:1.065,speed:1.756,tempo:2.851,size:1.09,range:6.6,shop:"10-58"},{title:"The Last Page",type:"Dragon",place:"Library \xB7 Upper gallery",ko:"\uBCC4\uB9C8\uB2F9\uB3C4\uC11C\uAD00 \uC704\uCE35",clue:"Return to the library and take an escalator up.",line:"And a thousand wishes found their way home.",pos:[184.26,7.45,145.47],stand:[184,139.7,1],color:16768889,arc:1.906,speed:1.66,tempo:2.759,size:.92,range:6.7}];for(let[s,t]of Xe.entries())t.i=s,t.goal={x:t.stand[0],z:t.stand[1],l:t.stand[2]||0},t.base=new Yn(...t.pos),t.yaw=Math.atan2(t.stand[0]-t.pos[0],t.stand[1]-t.pos[2]);var o2=["fcfbde","e59e39","ffffff","f4cf84","ffd058","291630","ffffff","171035","fff1ad"];function l2(s){let t=o2.map(i=>new ae("#"+i).convertLinearToSRGB()),e=new ae(s).convertLinearToSRGB();return t[0]=e.clone().lerp(t[2],.7),t[1]=e.clone().multiplyScalar(.72),t[3]=e,t[4]=e.clone().lerp(t[2],.19),t[6]=e.clone().lerp(t[2],.35).multiplyScalar(1.24),t[8]=e.clone().lerp(t[2],.5).multiplyScalar(1.12),t}var h2=`
 attribute vec3 shade; varying vec3 p,c,local;
 void main(){vec4 pos=modelMatrix*vec4(position,1.);p=pos.xyz;c=shade;local=position;gl_Position=projectionMatrix*viewMatrix*pos;}`,c2=`
 varying vec3 p,c,local;
 uniform float t,beat;
 void main(){
  vec3 n=normalize(cross(dFdx(p),dFdy(p))),v=normalize(cameraPosition-p);
  float gold=1.-max(0.,dot(n,v));
  float key=max(0.,dot(n,normalize(vec3(.57,.9,.31))));
  float light=.67+.38*key+.14*gold+.07*beat;
  float glint=pow(max(0.,dot(reflect(-v,n),normalize(vec3(sin(t),.82,cos(t))))),16.);
  float band=pow(.5+.5*sin(local.y*10.-t*2.+local.x*3.4),8.);
  gl_FragColor=vec4(c*light+vec3(1.,.92,.73)*(glint*.39+band*.145+pow(gold,3.)*.18),1.);
 }`,Ki=(s,t,e=1)=>s.map((i,n)=>i+t[n]*e),u2=(s,t)=>s.map(e=>e*t),Hh=class{constructor(t,e){this.c=l2(t),this.m=e,this.pos=[],this.colors=[]}tri(t,e,i,n=0){this.pos.push(...t,...e,...i);let r=this.c[n];for(let a=0;a<3;a++)this.colors.push(r.r,r.g,r.b)}fan(t,e,i=[0,4,3,1]){for(let n=0;n<e.length;n++)this.tri(t,e[n],e[(n+1)%e.length],i[n%i.length])}crystal([t,e,i],n,r,a,o=[0,4,3,1],l=7){let h=[],c=[];for(let u=0;u<l;u++){let d=gs*u/l;h.push([t+n*Math.sin(d),e+r*.24,i+a*Math.cos(d)]),c.push([t+n*.85*Math.sin(d+.31),e-r*.41,i+a*.85*Math.cos(d+.31)])}this.fan([t,e+r,i],h,o),this.fan([t,e-r,i],c,o);for(let u=0;u<l;u++){let d=(u+1)%l;this.tri(h[u],h[d],c[u],o[(u+1)%o.length]),this.tri(c[u],c[d],h[d],o[(u+3)%o.length])}}spindle(t,e,i=.03,n=.02,r=0,a=5){let o=new Yn(...e).sub(new Yn(...t)).normalize(),l=o.clone().cross(Math.abs(o.y)>.94?new Yn(1,0,0):new Yn(0,1,0)).normalize(),h=l.clone().cross(o),c=u=>l.clone().multiplyScalar(Math.cos(u*gs/a)).addScaledVector(h,Math.sin(u*gs/a)).toArray();for(let u=0;u<a;u++){let d=Ki(t,c(u),i),f=Ki(t,c(u+1),i),p=Ki(e,c(u),n),v=Ki(e,c(u+1),n);this.tri(d,p,f,r),this.tri(p,v,f,r)}}leaf(t,e,i,n,r=[0,3,1,4]){let a=Ki(u2(t,.51),e,.49),o=[t,Ki(a,i),e,Ki(a,i,-1)];this.fan(Ki(a,n),o,r),this.fan(Ki(a,n,-.7),o,r.slice().reverse())}gem(t,e=.05){this.crystal(t,e,e*1.43,e,[6,8,2],6)}done(t){let e=new He;e.setAttribute("position",new ye(this.pos,3)),e.setAttribute("shade",new ye(this.colors,3)),e.computeBoundingSphere();let i=new Bt(e,this.m);return i.layers.enable(1),t.add(i),i}},ms=[-1,1];function Br(s,t,e,i,n=.036){for(let r of ms)s.crystal([r*t,e,i],n,n*1.24,n,[5,7],8),s.crystal([r*t-.01,e+n*.36,i+n*.94],n*.27,n*.29,n*.2,[8],5)}function Wd(s,t,e,i,n){s.leaf([t,e,i],[t*1.84,e+n,i-.12],[.124,0,0],[0,0,.084]),s.tri([t*1.8,e+n*.867,i-.076],[t-.062,e+.122,i+.071],[t+.062,e+.122,i+.071],1)}function d2(s,t,e){let i=new Hh(t.color,e),n=()=>new Hh(t.color,e),r=[],a=t.type;if(a==="Crane")i.fan([0,.215,.12],[[0,-.073,.473],[.184,0,.08],[0,-.089,-1.103],[-.184,0,.08]],[0,4,3,2]),i.fan([0,-.183,.081],[[0,-.073,.473],[.184,0,.08],[0,-.089,-1.103],[-.184,0,.08]],[1,3,0,3]),i.leaf([0,-.071,.162],[0,.608,.697],[.087,.018,0],[0,-.051,.045],[0,4,3,0]),i.crystal([0,.538,.68],.082,.077,.114,[2,4,0,8],5),i.spindle([0,.572,.711],[0,.433,1.007],.065,.001,4,4),Br(i,.066,.56,.707,.014);else if(a==="Butterfly"){i.crystal([0,0,0],.085,.416,.088,[3,1,4]),i.crystal([0,.31,0],.089,.082,.087,[0,8,3]);for(let o of ms)i.spindle([0,.33,0],[o*.267,.639,0],.015,.006,1),i.gem([o*.267,.639,0],.039)}else if(a==="Ray"){i.leaf([0,0,.559],[0,0,-.67],[.37,0,0],[0,.174,0],[6,3,1,8]),i.spindle([0,0,-.39],[0,-.097,-1.72],.067,.005,6);for(let o of ms)i.leaf([o*.169,0,.252],[o*.25,.096,.711],[.076,0,0],[0,.052,0]);Br(i,.167,.072,.403,.037)}else if(a==="Owl"){i.crystal([0,-.154,-.07],.42,.521,.31,[4,1,3,0,3],10),i.crystal([0,.229,0],.541,.424,.399,[0,3,4,6],10);for(let o of ms)Wd(i,.238,.411,.033,.334),i.crystal([o*.209,.286,.346],.21,.217,.085,[6,8,0],10),i.crystal([o*.202,.287,.409],.147,.149,.064,[1,3],9),i.spindle([o*.137,-.51,.101],[o*.193,-.603,.217],.056,.031,3);i.leaf([0,.241,.453],[0,.031,.436],[.093,0,0],[0,0,.074],[3,4,1]),Br(i,.209,.289,.453,.086)}else if(a==="Hare"){i.crystal([0,-.136,-.178],.372,.411,.453),i.crystal([0,.243,.191],.391,.381,.359,[4,0,8,3,0],9);for(let o of ms)Wd(i,o*.176,.451,.143,.764),i.crystal([o*.237,-.354,-.188],.171,.236,.304,[3,4,2]),i.spindle([o*.201,-.134,.152],[o*.131,-.394,.284],.101,.074,0),i.crystal([o*.131,-.424,.29],.074,.086,.099,[8,0]);Br(i,.154,.279,.477,.042),i.crystal([0,.19,.557],.039,.027,.024,[5]),i.crystal([0,-.09,-.628],.158,.156,.18,[2,8,0])}else if(a==="Fox"||a==="Stag"){let o=a==="Stag";i.crystal([0,-.061,-.106],.286,.302,.603,[3,4,1,0]),i.spindle([0,-.097,.128],[0,.298,.352],.24,.19,0),i.crystal([0,.313,.367],.367,.342,.297,[3,4,0,3,1],8),i.leaf([0,.352,.352],[0,.134,.876],[.159,.013,0],[0,-.097,-.011],[2,0,8,4]),i.crystal([0,.149,.839],.069,.054,.066,[5,7]),Br(i,.153,.342,.622,.035);for(let l of ms){Wd(i,.212*l,.463,.316,o?.275:.413);for(let h of[-.451,.194]){let c=[l*.136,-.103,h];i.spindle(c,Ki(c,[0,-.234,.082]),.102,.058,3),i.spindle(Ki(c,[0,-.201,.071]),Ki(c,[0,-.511,-.093]),.065,.031,1)}if(o){let h=[[.129,.472,.25],[.208,.8,.141],[.426,.897,.049],[.633,1.135,-.01],[.559,1.419,-.023]];for(let c=1;c<h.length;c++){let u=h[c-1].slice(),d=h[c].slice();if(u[0]*=l,d[0]*=l,i.spindle(u,d,.058-c*.009,.046-c*.01,4),c<4){let f=Ki(d,[-l*.04,.226,.031]);i.spindle(d,f,.037,.007,0),i.gem(f,.033)}else i.gem(d,.037)}}}if(!o)for(let l of[-1,0,1]){let h=n();h.leaf([0,0,0],[l*.711,.535,-.866],[.181,.028,.019],[0,.209,.119],[3,0,3,1]),h.leaf([l*.49,.351,-.562],[l*.776,.815,-1.032],[.129,.029,0],[0,.135,.11],[6,0,8,2]);let c=h.done(s);c.position.set(0,-.034,-.45),r.push([c,l])}}else{i.crystal([0,.046,.43],.34,.287,.447,[0,4,6,1],9),i.crystal([0,-.012,.82],.229,.172,.262,[4,0,3]),Br(i,.213,.152,.739,.046);for(let o of ms)i.spindle([o*.123,.19,.421],[o*.411,.633,.057],.07,.008,4),i.leaf([o*.17,.014,.837],[o*.817,.072,.622],[.021,.051,0],[0,.016,.027]),i.gem([o*.411,.633,.057],.055);for(let o=0;o<15;o++){let l=n(),h=.293-o*.016;l.crystal([0,0,0],h,h*.94,.259-o*.004,[3,4,1,6,2],7),l.spindle([0,h*.67,0],[0,h*1.64,-.196],.087,.002,4,4);let c=l.done(s);r.push([c,o])}}if(i.done(s),["Crane","Butterfly","Ray","Owl"].includes(a))for(let o of ms){let l=n();if(a==="Crane"){let c=[.028*o,.061,.314],u=[.121*o,-.011,-.273],d=[1.367*o,.232,-.395],f=[.71*o,.111,.172],p=[.645*o,-.064,-.277];l.fan([.454*o,.071,-.103],[c,u,p,d,f],[4,1,3,0,2]),l.fan([.484*o,-.026,-.12],[c,u,p,d,f],[0,1,4,3,6]),l.spindle(c,f,.018,.008,6),l.spindle(f,d,.013,.007,6)}else if(a==="Ray"){l.fan([.503*o,.1,0],[[0,0,.469],[.68*o,.089,.239],[1.354*o,.09,-.267],[.803*o,0,-.269],[.162*o,0,-.39],[0,.05,-.51]],[3,8,4,1,3]);for(let c=0;c<5;c++)l.gem([(c*.112+.4)*o,.078,.104-c*.055],.03-c*.003)}else if(a==="Butterfly")for(let[c,u,d,f]of[[.305,.764,.646,1.092],[-.246,.63,.526,.844]]){let p=[[0,0,0],[.32*o,c*1.46,0],[u*o,c*2.4,0],[f*o,c*1.97,0],[f*.817*o,c*.39,0],[u*.4*o,c*.26,0]],v=[.598*o,c*1.243,.133];l.fan(v,p,[0,8,4,1,3,4]),l.fan([v[0],v[1],-.09],p,[3,4,1,6,3]);for(let m of p)l.spindle(m,v,.011,.002,2);for(let m=0;m<4;m++)l.gem([(f-.117-m*.032)*o,c*(1.81-.323*m),.059],.025)}else for(let c=0;c<6;c++)l.leaf([.312*o,.068,.012],[o*(1.161-c*.09),.211-.161*c,-.116],[.022,.099,.036],[0,0,.042],[2,4,3,1]);let h=l.done(s);r.push([h,o])}return o=>{for(let[l,h]of r)a==="Fox"?l.rotation.y=Math.sin(o*3+h*.651)*.244:a==="Butterfly"?l.rotation.y=-h*(.44+.657*Math.sin(o*6.784)):a==="Dragon"?(l.position.set(Math.sin(o*2-h*.381)*.442*(1-Math.exp(-h*.49)),Math.sin(o*2-h*.444)*.217,-h*.176+.117),l.rotation.y=.55*Math.cos(o*2-h*.381)):l.rotation.z=h*(a==="Ray"?.358*Math.sin(o*2.86):.148+.531*Math.sin(o*4.242))}}function zi(s=1){let t=new He,e=[],i=[];for(let n=0;n<8;n++){let r=n*Math.PI/4,a=n%2?.252:1;i.push([Math.cos(r)*a,Math.sin(r)*a*s,0])}for(let n=0;n<8;n++)for(let r of[-1,1])e.push(...i[n],...i[(n+1)%8],0,0,r*.318);return t.setAttribute("position",new ye(e,3)),t}function ii(s,t=!1){let e=new bn({color:s,side:Ie,transparent:t,depthWrite:!t,blending:t?eo:ps});return e.color.convertLinearToSRGB(),e}var qe=class{constructor(t,e,i=new Bi(1,0),n=!1){this.o=new fi(i,ii(16777215,n),e),this.o.instanceMatrix.setUsage(sn),this.o.frustumCulled=!1,this.o.layers.enable(1),this.o.count=0,this.m=new le,this.v=new Yn,this.c=new ae,t.add(this.o)}begin(){this.o.count=0}put(t,e,i,n,r,a,o,l=0,h=1){let c=this.o,u=c.count++;this.m.makeRotationY(l),this.v.set(n,r,a),this.m.scale(this.v),this.m.setPosition(t,e,i),c.setMatrixAt(u,this.m),this.c.set(o).convertLinearToSRGB().multiplyScalar(h),c.setColorAt(u,this.c)}end(){let t=this.o;t.visible=!!t.count,t.count&&(t.instanceMatrix.needsUpdate=!0,t.instanceColor.needsUpdate=!0)}},Wh=class{constructor(t){this.world=t,this.root=new ce,t.scene.add(this.root),this.sparks=new qe(t.scene,360,zi(1.29)),this.trail=new qe(t.scene,330),this.halo=new ce,this.root.add(this.halo),this.globe=new ce,this.root.add(this.globe),this.bits=[],this.mat=new be({vertexShader:h2,fragmentShader:c2,side:Ie,uniforms:{t:{value:0},beat:{value:0}}});for(let e of Xe){let i=new ce,n=d2(i,e,this.mat);this.globe.add(i),this.bits.push({group:i,animate:n})}this.halos=[];for(let e=0;e<2;e++){let i=new Bt(new oi(1.326-e*.107,.009-e*.004,5,99,gs*(e?.932:.663)),ii(16768910));this.halos.push(i),i.layers.enable(1),this.halo.add(i)}this.active=-1,this.flash=null,this.pos=new Yn,this.temp=new Yn,this.seer=new Yn}pulse(t,e){return .5+.5*Math.cos(gs*(e-.5)/t.tempo)}locate(t,e,i){let n=e*t.speed,r=Math.sin(n)*t.arc,a=Math.cos(2*n)*.168+Math.sin(1.6*n)*.112,o=Math.cos(n)*.346;return t.i===1&&(a+=Math.max(0,Math.sin(e*3))**2*.434),t.i===5&&(a+=Math.max(0,Math.cos(e*3))*.354),t.i===6&&(a+=Math.sin(n*1.5)*.31),t.i===7&&(a+=Math.cos(n*1.51)*.438),i.set(t.base.x+r*Math.cos(t.yaw)+o*Math.sin(t.yaw),t.base.y+a,t.base.z-r*Math.sin(t.yaw)+o*Math.cos(t.yaw))}gather(t,e,i=!1){this.sparks.begin(),this.trail.begin();let n=h=>{let c=G(h,0,1);return c*c*(3-2*c)};this.root.visible=!0,this.halo.visible=!1,this.root.position.set(0,0,0),this.root.scale.setScalar(1),this.globe.rotation.set(0,0,0),this.active=-2,this.world.uni.focus.value.set(184,6.71,163.8),this.mat.uniforms.t.value=t,this.mat.uniforms.beat.value=.69+.31*Math.cos(t*4);let r=i?0:G((e-.5)/.93,0,1),a=i?.185*t:0,o=i?6.4:2.39+r*3.81,l=(h,c,u)=>{let d=i?1:n((c-2.67-h*.115)/4.058),f=gs*(h+.5)/8+a+Math.sin(c*.86+h)*.04,p=2.87*c/3-h*.718,v=1.5+Math.min(4,c)*.701,m=c*1.775+h*2.892,g=i?Math.sin(m*.537)*.703:Math.sin(m)*.162,x=o*Math.cos(f),_=(i?6.55:7.053)+(i?2.2:3.967-.713*r)*Math.sin(f)+g,b=163.176+Math.cos(2*f)*.576+Math.sin(m*.672)*.323,w=2.54+c*1.063+.54*Math.sin(p*1.3);return u.set(184+(1-d)*Math.sin(p)*v+d*x,(1-d)*w+d*_,(1-d)*(165+Math.cos(p)*.868)+d*b)};for(let h=0;h<8;h++){let c=this.bits[h],u=Xe[h],d=c.group,f=i?1:n((t-h*.374+.24)/.858);if(d.visible=f>0,!d.visible)continue;let p=l(h,t,d.position),v=i?0:1-n((t-3)/4.02),m=t*.957-h*.718;d.rotation.set(.094*Math.sin(t*2+h),-.138*(p.x-184)+.319*Math.sin(t*1.34+h)+Math.cos(m)*v*1.53+(h===0?.98:0),.114*Math.cos(t*1.96+h)+v*.383*Math.sin(m),"YXZ"),d.scale.setScalar(f*u.size*(i?.875:.782+r*.305)*(1+.046*Math.cos(t*3+h))),c.animate(t+h*1.79);for(let g=0;g<39;g++){let x=g/39,_=l(h,t-g*.026,this.temp),b=.046*f*(1-x),w=t*3.9+g*2.4,S=_.x+Math.cos(w)*x*.36,y=_.y-.342*x+Math.sin(w)*x*.39,M=_.z+.06*Math.sin(g);this.trail.put(S,y,M,b,b*1.4,b,u.color,t,1.18),g%5===0&&this.sparks.put(S,y,M,b*1.61,b*2.6,b*1.61,16775110,.53*Math.sin(w))}}if(!i){let h=n((t-6.09)/1.247);for(let c=0;c<144;c++){let u=gs*c/144-.266*t,d=h*(c%9===0?.142:.028)*(.82+.334*Math.cos(2.56*t+1.26*c));this.sparks.put(184+Math.cos(u)*o*1.204,7.053+Math.sin(u)*(3.967-.713*r)*1.237,162.19,d,d,d,16768902,0,1.33)}for(let c=0;c<2;c++){let u=G((t-7.04-c*1.61)*.443,0,1);for(let d=0;d<68&&u>0&&u<1;d++){let f=d*2.39996,p=1-d/34,v=Math.sqrt(1-p*p)*(1-(1-u)**2)*5.93,m=.184*(1-u)*(.618+.381*Math.cos(t*4.3+d));this.sparks.put(184+v*Math.cos(f),7.086+p*u*8.3-2.45*u*u,163.2+Math.sin(f)*v,m,m,m,Xe[d%8].color,t,1.33)}}}this.sparks.end(),this.trail.end()}update(t,e,i=0,n=!1){if(this.active===-2){for(let{group:u}of this.bits)u.position.set(0,0,0),u.scale.setScalar(1),u.rotation.set(0,0,0);this.active=-1}this.sparks.begin(),this.trail.begin();let r=this.world.cam,a=t&&(n||r.position.distanceTo(t.base)<39);if(this.root.visible=!!a,!a){this.world.uni.focus.value.set(-100,-100,-100),this.trail.end(),this.sparks.end();return}this.active!==t.i&&(this.active=t.i,this.bits.forEach((u,d)=>u.group.visible=d===t.i),this.halos[1].material.color.set(t.color).convertLinearToSRGB()),this.bits[t.i].animate(e);let l=this.locate(t,e,this.pos),h=this.pulse(t,e);this.world.uni.focus.value.copy(l),this.mat.uniforms.t.value=e,this.mat.uniforms.beat.value=h,this.root.position.copy(l);let c=t.size*(1+.042*h);this.root.scale.setScalar(c),this.globe.rotation.set(Math.sin(e*2.31)*.1,t.yaw+(t.type==="Crane"?1.19:.25)+.397*Math.sin(e*1.532),Math.cos(e*2.04)*.11,"YXZ"),this.halo.rotation.y=t.yaw,this.halo.visible=!n,this.halos[0].rotation.z=e*.621,this.halos[1].rotation.z=-e*1.412,this.halos[1].scale.setScalar(1.011+(1-h)*.29);for(let u=0;u<80;u++){let d=u/80,f=u*2.39996+e*2,p=this.locate(t,e-.029*u,this.temp),v=.074+d*.443,m=(.01+.019*(1+Math.cos(e*2.16+u))*.5)*(1-d);this.trail.put(p.x+Math.sin(f)*v,p.y+Math.cos(f)*v-d*.486,p.z+.221*Math.cos(f*13),m,m*1.665,m,u%3?t.color:16775628)}for(let u=0;u<24;u++){let d=u*gs/24+e*.419,f=c*(1.326+.017*Math.cos(d*2+e)),p=(u%6?.014:.115)*(.81+.3*h);this.sparks.put(l.x+Math.sin(d)*f*Math.cos(t.yaw),l.y+Math.cos(d)*f,l.z-Math.sin(d)*f*Math.sin(t.yaw),p,p,p,u%2?t.color:16772788,t.yaw)}if(i>0&&i<1.9){let u=i/1.9;for(let d=0;d<128;d++){let f=d*2.39996,p=d*.723,v=(1-Math.pow(1-u,3))*(1+4*Math.sin(d*.76)**2),m=.145*(1-u)**2*(.53+.47*Math.cos(e*4+d));this.sparks.put(l.x+v*Math.cos(f),l.y+v*Math.sin(f)+1.9*u-2.6*u*u,l.z+Math.sin(p)*v,m,m,m,d%3?t.color:16776394,t.yaw+e)}}this.sparks.end(),this.trail.end()}};var Xh=typeof Qt>"u"?{}:Qt;function vs(s){return s+"?v="+Xh[s][2]}function u0(s){let t=0,e=-1,i=Object.entries(Xh).reduce((n,[r,a])=>n+(a[1]?a[0]:0),0);return(n,r)=>{let[a,o]=Xh[n];t+=r*(a/o);let l=Math.min(54,8+Math.floor(46*t/i));l!==e&&(s(null,l),e=l)}}async function d0(s,t){let e=await fetch(vs(s));if(!e.ok||!e.body)throw Error("Could not open "+s+" ("+e.status+"). Check the web folder and try again.");let i=e.body.getReader(),n=await i.read();if(n.done)throw Error("Empty file \xB7 "+s);if(n.value.byteLength===1){let d=await i.read();if(!d.done){let f=new Uint8Array(d.value.byteLength+1);f[0]=n.value[0],f.set(d.value,1),n.value=f}}let r=n.value[0]===31&&n.value[1]===139;if(r&&typeof DecompressionStream>"u")throw Error("This game needs a browser with gzip stream support.");let a=new ReadableStream({start(d){d.enqueue(n.value),n=null},async pull(d){let f=await i.read();f.done?d.close():d.enqueue(f.value)},cancel(d){return i.cancel(d)}}),l=(r?a.pipeThrough(new DecompressionStream("gzip")):a).getReader(),h=new Uint8Array(Xh[s][1]),c=0,u="The game files do not match. Refresh the page or check "+s+".";for(;;){let d=await l.read();if(d.done)break;if(c+d.value.length>h.length)throw await l.cancel(),Error(u);h.set(d.value,c),c+=d.value.length,t(s,d.value.length)}if(c!==h.length)throw Error(u);return h.buffer}var Xd=`
vec4 probe(vec2 xz,float layer,float offset,vec2 size,vec2 grid){
 float cell=offset+floor(layer/(grid.x*grid.y));
 vec2 tile=vec2(mod(cell,3.),floor(cell/3.))*vec2(1242.,624.);
 vec2 sector=vec2(mod(layer,grid.x),mod(floor(layer/grid.x),grid.y))*size;
 if(grid.x==7.)sector+=vec2(768.,grid.y>3.5?192.:0.);
 return texture2D(gi,(tile+sector+clamp(xz,vec2(.5),size-.5))/vec2(3726.,3120.));
}
vec4 bounce_at(vec3 p){
 vec2 size=vec2(1242.,624.),grid=vec2(1.);
 float offset=0.,high=9.;
 if(p.x>410.&&p.z>114.&&p.x<590.&&p.z<216.){
  p-=vec3(410.,-7.,114.);size=vec2(360.,204.);grid=vec2(3.);offset=10.;high=35.;
 }else if(p.x>=160.&&p.x<208.&&p.z>128.&&p.z<192.&&p.y>4.2){
  p-=vec3(160.,4.,128.);size=vec2(96.,128.);grid=vec2(8.,4.);offset=14.;high=31.;
 }else if(p.y>4.3&&p.x>160.&&p.x<192.&&p.z>72.&&p.z<104.){
  p-=vec3(160.,4.,72.);size=vec2(64.);grid=vec2(7.,3.);offset=14.;high=17.;
 }else if(p.y>4.3&&p.x>254.&&p.x<286.&&p.z>178.&&p.z<210.){
  p-=vec3(254.,4.,178.);size=vec2(64.);grid=vec2(7.,4.);offset=14.;high=17.;
 }
 float y=clamp(p.y*2.-.5,0.,high);
 vec4 low=probe(p.xz*2.,floor(y),offset,size,grid);
 vec4 hi=probe(p.xz*2.,ceil(y),offset,size,grid);
 return mix(low,hi,fract(y));
}
`,qd=`
uniform highp sampler2D zenith;
const vec2 slope=vec2(.415,-.213);
float topDepth(vec2 q){
 vec2 a=textureLod(zenith,(q-vec2(151.,130.))/64.,0.).rg;
 return dot(a,vec2(255./3072.,65280./3072.));
}
float pane(vec2 q){
 vec2 p=q+slope*17.36;
 vec2 d=abs(p-vec2(184.41,158.1));
 float edge=(1.-smoothstep(16.8,19.06,d.x))*(1.-smoothstep(21.9,24.4,d.y));
 vec2 u=p-vec2(184.11,160.05);
 vec2 v=p-vec2(197.8,148.94);
 // Light from two unobstructed sections of the glass.
 float a=exp(-dot(u*u,vec2(.026,.061)));
 float b=exp(-dot(v*v,vec2(.153,.023)));
 return edge*(.072+1.09*a+.691*b);
}
float winterSky(vec3 point,vec3 normal){
 if(point.y>17.333)return .57*pane(point.xz-slope*point.y);
 float incidence=dot(normal,normalize(vec3(slope.x,1.,slope.y)));
 if(incidence<.001)return 0.;
 vec3 p=point+normal*.034;
 vec2 q=p.xz-slope*p.y;
 float e=pane(q);
 if(e<.002)return 0.;
 float penumbra=.023+.052*clamp((17.36-p.y)*.071,0.,1.);
 float vis=0.;
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
  vec2 o=vec2(float(i),float(j));
  float w=(i==0?2.:1.)*(j==0?2.:1.);
  vec2 at=q+mat2(.8525,.5227,-.5227,.8525)*o*penumbra;
  vis+=w*smoothstep(-.026,.049,p.y+.035-topDepth(at));
 }
 return e*vis*(.23+.77*incidence)/16.;
}
`,f0=s=>`
varying vec2 st;
uniform sampler2D gi,depthSample;
uniform vec3 eye;
uniform mat3 orient;
uniform vec2 extent;
uniform int steps;
${s}
${Xd}
${qd}
void main(){
 float z=eyeMetres(textureLod(depthSample,st,0.).x);
 vec3 ray=orient*vec3((st*2.-1.)*extent,-1.);
 float scale=length(ray);
 ray/=scale;
 float reach=min(z*scale,49.);
 float segment=reach/float(steps);
 float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 vec3 energy=vec3(0.);
 for(int i=0;i<44;i++){
  if(i>=steps)break;
  float d=(float(i)+jitter)*segment;
  vec3 p=eye+ray*d;
  vec3 s=bounce_at(p).rgb;
  // Single scattering in the air under the remaining fluorescent tubes.
  vec3 light=s*s*.0142;
  if(p.y<17.37&&p.x>165.25&&p.x<203.66&&p.z>133.2&&p.z<183.03){
   vec2 q=p.xz-slope*p.y;
   float T=pane(q)*step(topDepth(q),p.y);
   light+=vec3(.0091,.0164,.0262)*T;
  }
  energy+=light*exp(-d*.021);
 }
 // Keep depth in alpha to avoid blurring light through a close obstacle.
 gl_FragColor=vec4(energy*(segment*3.),clamp(z/48.,0.,1.));
}`,p0=`
uniform sampler2D mist;
uniform float atmosphere;
vec3 inScatter(float z){
 vec2 size=vec2(textureSize(mist,0));
 vec2 p=floor(st*size)+.5;
 vec3 c=vec3(0.);
 float a=0.;
 float inv=1./(.354+.04*z);
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
  vec2 q=p+vec2(float(i),float(j));
  vec4 tap=texture2D(mist,q/size);
  vec2 delta=q-st*size;
  float wt=max(0.,1.-.237*dot(delta,delta));
  float h=(tap.a*48.-z)*inv;
  float w=wt*wt/(1.+h*h);
  c+=tap.rgb*w;
  a+=w;
 }
 return c/(3.*a+.168);
}
`;var Hs=s=>({value:s}),{smoothstep:Yd}=ji,f2=new Set([10,11,33,34,38,39]);function m0(s){return{target:new De(1,1,{depthTexture:new Si(1,1,s),generateMipmaps:!0,minFilter:no}),frustum:new pi,gain:0,height:0}}var qh=class{constructor(t){this.world=t,this.base=m0(t.depthType),this.landing=m0(t.depthType),this.view=new pi,this.transform=new le,this.levels=[],this.surfaces=[];let e=t.uni;Object.assign(e,{mirrorTex:Hs(null),mirrorDepth:Hs(null),landingTex:Hs(null),landingDepth:Hs(null),floorClip:Hs(0),floorPass:Hs(new ge),viewPixel:Hs(new _t)})}register(t){let e=t.geometry.attributes,i=e.position.array,n=e.pigment.array;t.geometry.computeBoundingBox(),this.surfaces.push({pos:i,colors:n,indices:t.geometry.index.array,b:t.geometry.boundingBox});for(let r=0;r<e.position.count;r++){if(!f2.has(n[r*4+3]))continue;let a=i[r*3+1];if(Math.abs(a)<2)continue;let o=this.levels.find(u=>Math.abs(u.h-a)<.04);o||(o={h:Math.round(a*100)/100,boxes:[],extent:new wi},this.levels.push(o));let l=o.boxes.at(-1);(!l||l.owner!==t)&&(l=new wi,l.owner=t,o.boxes.push(l));let h=i[r*3],c=i[r*3+2];l.min.x=Math.min(l.min.x,h),l.max.x=Math.max(l.max.x,h),l.min.z=Math.min(l.min.z,c),l.max.z=Math.max(l.max.z,c),l.min.y=o.h-.046,l.max.y=o.h+.046,o.extent.union(l)}}finish(t,e,i){let n=e-.132,r=0;for(let{pos:a,colors:o,indices:l,b:h}of this.surfaces)if(!(t<h.min.x||t>h.max.x||i<h.min.z||i>h.max.z||h.max.y<n||h.min.y>e+.116))for(let c=0;c<l.length;c+=3){let u=l[c],d=u*3,f=a[d+1];if(f<=n||f>e+.116)continue;let p=l[c+1]*3,v=l[c+2]*3;if(Math.abs(a[p+1]-f)+Math.abs(a[v+1]-f)>.003)continue;let m=t-a[d],g=i-a[d+2],x=a[p]-a[d],_=a[p+2]-a[d+2],b=a[v]-a[d],w=a[v+2]-a[d+2],S=x*w-_*b;if(Math.abs(S)<1e-9)continue;let y=(m*w-g*b)/S;if(y<-1e-5||y>1.00001)continue;let M=(x*g-_*m)/S;M<-1e-5||y+M>1.00001||(n=f,r=o[4*u+3]&63)}return r}resize(t,e,i){this.base.target.setSize(Math.round(t*i),Math.round(e*i));let n=Math.min(.513,i*.796);this.landing.target.setSize(Math.round(t*n),Math.round(e*n)),this.world.uni.viewPixel.value.set(1/t,1/e)}reflect(t){let{cam:e,other:i}=this.world;return i.position.y=2*t-e.position.y,i.updateMatrixWorld(),this.transform.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse)}survey(){let{cam:t,other:e,uni:i}=this.world,n=t.position,r=t.quaternion;e.fov=t.fov,e.aspect=t.aspect,e.near=t.near,e.far=t.far,e.position.copy(n),e.quaternion.set(-r.x,r.y,-r.z,r.w),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrix.elements[9]*=-1,e.projectionMatrixInverse.copy(e.projectionMatrix).invert();let a=(h,c)=>h.setFromProjectionMatrix(c,_i,t.reversedDepth);a(this.view,this.transform.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let{base:o,landing:l}=this;l.gain=0,l.height=0;for(let h of this.levels){if(n.y<=h.h||!this.view.intersectsBox(h.extent))continue;let c=h.extent.distanceToPoint(n),u=(1-Yd(c,16,23))*Yd(n.y-h.h,.001,.075);u<=l.gain||!h.boxes.some(d=>this.view.intersectsBox(d))||(l.gain=u,l.height=h.h)}l.gain>0&&a(l.frustum,this.reflect(l.height)),o.gain=Yd(n.y,.001,.075),a(o.frustum,this.reflect(0)),i.floorPass.value.set(o.gain,l.gain,l.height,Math.abs(t.projectionMatrix.elements[5])*.5),i.mirrorTex.value=i.landingTex.value=i.mirrorDepth.value=i.landingDepth.value=null}sees(t){return this.base.gain>0&&this.base.frustum.intersectsSphere(t)||this.landing.gain>0&&this.landing.frustum.intersectsSphere(t)}draw(){let{scene:t,other:e,renderer:i,uni:n}=this.world,{base:r,landing:a}=this;n.pass.value=1;for(let o of[r,a])o.gain<=0||(this.reflect(o.height),n.floorClip.value=o.height,o.height<0&&e.layers.enable(2),i.setRenderTarget(o.target),this.world.sight.draw(e,o.frustum,o.height-.043),e.layers.disable(2));n.pass.value=0,n.mirrorTex.value=r.gain>0?r.target.texture:null,n.mirrorDepth.value=r.gain>0?r.target.depthTexture:null,n.landingTex.value=a.gain>0?a.target.texture:null,n.landingDepth.value=a.gain>0?a.target.depthTexture:null}};var Or=ji.smoothstep,Yh=class{constructor(t){this.world=t;let{passages:e,streetSteps:i}=t.assets.meta;this.ends=[...e,i];let n=new be({uniforms:{fade:{value:0},intensity:{value:1}},transparent:!0,depthWrite:!1,side:Ie,forceSinglePass:!0,vertexShader:`
    attribute vec4 pigment;
    varying vec3 ink;
    void main(){
     ink=pow(pigment.rgb,vec3(2.2));
     gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`
    uniform float fade,intensity;
    varying vec3 ink;
    void main(){gl_FragColor=vec4(ink*intensity,fade);}`}),r=this.sign=new Bt(t.shared.get("Access marker"),n);r.name="Access marker",r.visible=!1,r.renderOrder=12;let a=n.clone();a.colorWrite=!1,a.depthWrite=!0,a.forceSinglePass=!0;let o=new Bt(r.geometry,a);o.renderOrder=11,r.add(o),n.depthFunc=_r,t.scene.add(r)}update(t,e){let{sign:i,world:n}=this,r=i.material.uniforms;if(i.visible=!1,r.fade.value=0,!t||t.mode==="home"||t.cut||e||n.film||t.fair.active)return;let a=t.follow?.arm||0,o=ji.smoothstep(a,.065,.282),l=a?t.player:n.cam.position;for(let[h,c,u,d,f]of this.ends){let p=(l.x-h)*u+(l.z-c)*d;if(p<-.1||p>=5.55)continue;let v=(l.x-h)*d-(l.z-c)*u;if(Math.abs(v)>=f+.56)continue;let m=(1-Or(p,1.8,5.55))*(1-Or(Math.abs(v),f-.09,f+.56));if(m<.002)continue;let g=1.07-.54*o,{cam:x}=n,_=(x.position.x-h)*u+(x.position.z-c)*d+g,b=2*Math.max(.31,_-.058)*Math.tan(x.fov*Math.PI/360)*x.aspect,w=Math.min(1+.24*o,b*(.79-.1*o)/1.231),S=f-.683*w,y=ji.clamp(v,-S,S)*(1-Or(p,1.7,5.35));i.position.set(h-u*g+d*y,1.73+.56*o,c-d*g-u*y),i.rotation.y=Math.atan2(u,d),i.scale.setScalar(w),r.intensity.value=n.liminal?.65:1.12,r.fade.value=m,i.visible=!0;return}if(!(Math.abs(l.y-(a?0:1.63))>1.5))for(let{x:h,z:c,nx:u,nz:d,open:f}of n.visitors.elevators.cars){if(f<.32)continue;let p=(l.x-h)*u+(l.z-c)*d,v=(l.x-h)*d-(l.z-c)*u;if(p<0||p>1.93||Math.abs(v)>1.19)continue;let m=Or(f,.32,.88)*(1-Or(p,.76,1.93))*(1-Or(Math.abs(v),.72,1.19));if(m<.002)continue;let{cam:g}=n,x=.425,_=(g.position.x-h)*u+(g.position.z-c)*d+x,b=2*Math.max(.25,_-.058)*Math.tan(g.fov*Math.PI/360)*g.aspect,w=Math.min(.46+.212*o,b*.57,f*.95),S=ji.clamp(v,-.434,.434);i.position.set(h-u*x+d*S,1.361+.917*o,c-d*x-u*S),i.rotation.y=Math.atan2(u,d),i.scale.setScalar(w),r.intensity.value=1.04,r.fade.value=m,i.visible=!0;return}}};function p2(s){let t=s.geometry;t.boundingBox||t.computeBoundingBox();let e=t.boundingBox.clone();if(s.isInstancedMesh){if(s.lod){let h=s.lod.tiers[1];h.boundingBox||h.computeBoundingBox(),e.union(h.boundingBox)}let r=new wi,a=new wi,o=new le,l=s.userData.gallery&&s.count>2;l&&(s.cluster={boxes:[],matrices:s.instanceMatrix.array.slice(),order:Uint16Array.from({length:s.count},(h,c)=>c)});for(let h=0;h<s.count;h++)s.getMatrixAt(h,o),r.union(a.copy(e).applyMatrix4(o)),l&&s.cluster.boxes.push(a.clone().expandByScalar(.028));e=r}e.expandByScalar(.028);let i=e.getCenter(new k),n=e.getSize(new k).multiplyScalar(.5);return{b:e,x:i.x,z:i.z,rx:n.x,rz:n.z,lo:e.min.y,hi:e.max.y}}function g0(s,t,e,i){let{matrices:n,boxes:r,order:a}=s.cluster,o=0,l=!1;for(let h=0;h<r.length;h++){let c=r[h];if(!(t&&(c.max.y<e||c.min.y>i||!t.intersectsBox(c)))){if(a[o]!==h){a[o]=h,l=!0;for(let u=0;u<16;u++)s.instanceMatrix.array[16*o+u]=n[16*h+u]}o++}}s.count=o,l&&(s.instanceMatrix.needsUpdate=!0)}function m2(s,t){let e=s.ax-t.x,i=s.az-t.z,n=s.bx-t.x,r=s.bz-t.z,a=(e*r-n*i)*s.inv;if(Math.abs(a)<s.depth+.202||Math.abs(a)>42)return!1;let o=e*e+i*i,l=n*n+r*r;if(Math.min(o,l)>1764&&(e*(n-e)+i*(r-i)>=0||n*(e-n)+r*(i-r)>=0))return!1;let h=Math.floor(Math.atan2(i,e)*8/Math.PI),c=Math.floor(Math.atan2(r,n)*8/Math.PI);s.start=a<0?c:h,s.end=a<0?h:c,s.end<s.start&&(s.end+=16);let u=a<0?-1:1,d=s.owner.material.uniforms.drawLimits.value,f=Math.sqrt(Math.max(o,l)+Math.max(t.y*t.y,(t.y-4.4)**2))+s.depth+.1;return s.solid=f<d.x-d.z,s.mirrored=f<d.y-d.w,!s.solid&&!s.mirrored?!1:(s.d=Math.abs(a),s.nx=(r-i)*s.inv*u,s.nz=(e-n)*s.inv*u,s.lx=-i*u,s.lz=e*u,s.rx=r*u,s.rz=-n*u,s.lpad=.032*Math.sqrt(o),s.rpad=.032*Math.sqrt(l),!0)}var $h=class{constructor(t){this.world=t,this.enabled=!0;let e=new Set([...t.wildlife,...t.conveyors].map(n=>n.obj)),i=new Map;for(let n of t.objects){let r=n[0];if(!e.has(r)){if(r.isInstancedMesh){let a=r.geometry;if(a.userData.flex===void 0){a.userData.flex=!1;let o=a.attributes.pigment.array;for(let l=3;l<o.length;l+=4){let h=o[l]&63;if(h===23||h===24||h===25||h===28||h===30||h===31||h===32){a.userData.flex=!0;break}}}if(a.userData.flex)continue}else i.set(r.name,r);n.push({obj:r,bounds:p2(r)})}}this.cells=new Map,this.bins=Array.from({length:16},()=>[]),this.active=[],this.hidden=[],this.roof=new pi;for(let[n,r,a,o,l,h]of t.assets.meta.partitions){let c=i.get(h);if(!c)continue;let u={ax:n,az:r,bx:a,bz:o,depth:l,owner:c,inv:1/Math.hypot(n-a,r-o),start:0,end:0,d:0,nx:0,nz:0,lx:0,lz:0,rx:0,rz:0,lpad:0,rpad:0};for(let d=Math.floor((Math.min(n,a)-42)/20);d<=Math.floor((Math.max(n,a)+42)/20);d++)for(let f=Math.floor((Math.min(r,o)-42)/20);f<=Math.floor((Math.max(r,o)+42)/20);f++){let p=d*256+f;this.cells.has(p)||this.cells.set(p,[]),this.cells.get(p).push(u)}}}hides(t,e,i,n){let r=e.position,a=t.x-r.x,o=t.z-r.z,{rx:l,rz:h}=t,c=this.bins[Math.floor(Math.atan2(o,a)*8/Math.PI)&15];for(let u=0;u<c.length;u++){let d=c[u],f=d.nx*a+d.nz*o,p=Math.abs(d.nx)*l+Math.abs(d.nz)*h,v=f-p;if(!(v<d.d+d.depth+.042||d.lx*a+d.lz*o-Math.abs(d.lx)*l-Math.abs(d.lz)*h<d.lpad||d.rx*a+d.rz*o-Math.abs(d.rx)*l-Math.abs(d.rz)*h<d.rpad)&&!((t.lo-r.y)*d.d<(i-r.y)*(r.y<i?f+p:v)||(t.hi-r.y)*d.d>(n-r.y)*(r.y>n?f+p:v))&&(e===this.world.cam?d.solid:d.mirrored)&&d.owner.layers.test(e.layers))return!0}return!1}survey(){let{cam:t}=this.world,e=t.position;if(this.enabled){for(let i of this.bins)i.length=0;if(t.near<.14){let i=this.cells.get(Math.floor(e.x/20)*256+Math.floor(e.z/20));if(i)for(let n=0;n<i.length;n++){let r=i[n];if(r.owner.visible&&m2(r,e))for(let a=r.start;a<=r.end;a++)this.bins[a&15].push(r)}}}}draw(t,e,i=-1/0,n=1/0){let{scene:r,renderer:a}=this.world;if(!this.enabled){for(let{obj:u}of this.active)u.cluster&&g0(u,null);return a.render(r,t)}let o=t===this.world.cam||t===this.world.other,l=Math.max(i+.022,.004),h=Math.min(n-.022,4.4),c=this.hidden;c.length=0;for(let u=0;u<this.active.length;u++){let{obj:d,bounds:f}=this.active[u];d.layers.test(t.layers)&&(f.hi<i||f.lo>n||!e.intersectsBox(f.b)||o&&h>l&&this.hides(f,t,l,h)?(d.visible=!1,c.push(d)):d.cluster&&g0(d,e,i,n))}try{a.render(r,t)}finally{for(let u=0;u<c.length;u++)c[u].visible=!0}}};function Gr(s,t,e){return 207.68-(10.95+t*32.12-1.141*e+s*1.861)%96.36}function v0(s,t,e){let i=t>0?t:0,n=i+34715;for(let a=0;a<3;a++){let o=s.get("Telegraph hand "+a)?.[0];o&&(o.rotation.z=-n*6.283185307/[43200,3600,60][a])}for(let a=0;a<8;a++){let o=s.get("Route lamp "+a)?.[0];if(o){let l=201.18-a*11.75;o.visible=e?e.step===a:[0,1,2].some(h=>Math.abs(Gr(i,h,0)-l+1.1)<5)}}if(e){let a=e.s;for(let o=0;o<3;o++){let l=s.get("Local cab "+o)[0],h=s.get("Local coach "+o);l.visible=o===1,l.position.z=206.5-a;for(let c=1;c<=3;c++){let u=h[c-1];u.position.z=206.5-a+1.141*c,u.visible=o===1&&u.position.z<207.68}}s.get("Aurora wheel")[0].rotation.x=e.elapsed*.417;return}for(let a=0;a<3;a++){let o=s.get("Local cab "+a)?.[0];if(!o)continue;o.visible=!0,o.position.z=Gr(t,a,0);let l=s.get("Local coach "+a);for(let h=0;h<l.length;h++)l[h].visible=!0,l[h].position.z=Gr(t,a,h+1)}let r=s.get("Aurora wheel")?.[0];r&&(r.rotation.x=t*.417)}var x0=4,g2=s=>Math.min(2,Math.max(.5,1.22/s)),$n=new k,y0=new le,Zh=new pi,b0=new k(0,1,0);function v2(s){let t=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]];for(let l of Zh.planes){let h=l.distanceToPoint(s.p),c=l.normal.dot(s.R)*s.width,u=l.normal.y*s.height,d=[];for(let f=0;f<t.length;f++){let[p,v]=t[f],[m,g]=t[(f+1)%t.length],x=h+c*p+u*v,_=h+c*m+u*g;if(x>=0&&d.push([p,v]),_<0!=x<0){let b=x/(x-_);d.push([p+b*(m-p),v+b*(g-v)])}}if(d.length<3)return[0,0,1,1];t=d}let e=-.5,i=.5,n=-.5,r=.5,a=t.map(l=>l[0]),o=t.map(l=>l[1]);return e=Math.max(e,Math.min(...a)-.017),i=Math.min(i,Math.max(...a)+.017),n=Math.max(n,Math.min(...o)-.017),r=Math.min(r,Math.max(...o)+.017),[(e+i)/2,(n+r)/2,i-e,r-n]}var jh=class{constructor(t){this.world=t,this.panels=(t.assets.meta.silver||[]).map(([e,i,n,r,a,o,l])=>{let h=new k(e,i,n),c=new k(r,0,a).normalize();return{p:h,n:c,width:o,height:l,R:new k().crossVectors(c,b0),sphere:new qi(h,Math.hypot(o,l)*.5),prior:!1}}),this.visible=[],this.candidates=[],this.slots=Array.from({length:x0},()=>{let e=new Ue;return e._reversedDepth=t.cam.reversedDepth,e.layers.set(1),e.layers.enable(2),e.layers.enable(3),{cam:e,view:new pi,center:new ge,rect:new ge,uv:new ge}}),this.atlas=new De(2,2,{depthTexture:new Si(2,2,t.depthType)}),this.atlas.scissorTest=!0,Object.assign(t.uni,{silver:{value:null},silverCount:{value:0},silverUV:{value:this.slots.map(e=>e.uv)},silverPos:{value:this.slots.map(e=>e.center)},silverRect:{value:this.slots.map(e=>e.rect)}})}survey(){let{cam:t,quality:e,printing:i,dir:n,uni:r}=this.world,a=t.position,o=[4.8,7.7,11.2,16.5][e]+(i?4:0),l=this.candidates;l.length=0,r.silver.value=null,r.silverCount.value=0,Zh.setFromProjectionMatrix(y0.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.coordinateSystem,t.reversedDepth);for(let c of this.panels){$n.subVectors(c.p,a);let u=$n.lengthSq();if(u>o*o)continue;let d=-$n.dot(c.n);if(d<=.075||!Zh.intersectsSphere(c.sphere))continue;let f=Math.sqrt(u),p=Math.min(1,Math.max(0,$n.dot(n)/f)),v=!1;for(let m of Zh.planes)if(m.distanceToPoint(c.p)+Math.abs(m.normal.dot(c.R))*c.width*.5+Math.abs(m.normal.y)*c.height*.5<0){v=!0;break}v||(c.weight=(c.prior?1.21:1)*(.4+p)*c.width*c.height*d/Math.max(.2,f*u),c.alpha=Math.min(1,(o-f)/Math.min(3,o*.297))*Math.min(1,d/f*4),!(c.alpha<.025)&&l.push(c))}for(let c of this.visible)c.prior=!1;if(this.visible.length=0,!l.length)return;l.sort((c,u)=>u.weight-c.weight);let h=Math.min(i?x0:[1,2,3,4][e],l.length);for(let c=0;c<h;c++){let u=l[c],{n:d,R:f}=u,[p,v,m,g]=v2(u),x=u.width*m,_=u.height*g,b=$n.copy(u.p).addScaledVector(f,p*u.width).addScaledVector(b0,v*u.height).clone();u.prior=!0,this.visible.push(u);let w=this.slots[c],{cam:S,view:y,center:M,rect:N}=w;w.aspect=x/_,w.d=a.distanceTo(u.p);let E=$n.subVectors(a,b).dot(d);S.position.copy(a).addScaledVector(d,-2*E),S.lookAt($n.copy(S.position).add(d)),S.updateMatrixWorld();let C=$n.subVectors(b,S.position).dot(f),L=$n.y,U=E+.008,P=U/E;S.near=U,S.far=U+[18,24,34,45][e],S.projectionMatrix.makePerspective((C-.5*x)*P,(C+.5*x)*P,(L+.5*_)*P,(L-.5*_)*P,S.near,S.far,S.coordinateSystem,S.reversedDepth),S.projectionMatrixInverse.copy(S.projectionMatrix).invert(),y.setFromProjectionMatrix(y0.multiplyMatrices(S.projectionMatrix,S.matrixWorldInverse),S.coordinateSystem,S.reversedDepth),M.set(b.x,b.y,b.z,u.alpha),N.set(f.x,f.z,1/x,1/_)}}sees(t){for(let e=0;e<this.visible.length;e++)if(this.slots[e].view.intersectsSphere(t))return!0;return!1}draw(){let{quality:t,printing:e,renderer:i,scene:n,uni:r}=this.world,a=this.visible.length;if(!a)return;let o=e?[576,732,984,1248][t]:[216,396,654,942][t],l=o/3,h=this.atlas;h.width!==o+l&&h.setSize(o+l,o*2),r.pass.value=3;for(let c=0;c<a;c++){let u=c?o:0,d=c?(c-1)*l*2:0,f=this.slots[c],p=c?l:Math.round(o*Math.min(1,3.72/f.d+.18)),v=Math.round(p*g2(f.aspect));f.uv.set(u/h.width,d/h.height,p/h.width,v/h.height),h.scissor.set(u,d,p,v),h.viewport.copy(h.scissor),i.setRenderTarget(h),this.world.sight.draw(f.cam,f.view)}r.silver.value=h.texture,r.silverCount.value=a,r.pass.value=0}};var _0=`
bool floorFinish(int m){return (m>=10 && m<=13)||(m>=33 && m<=39);}
bool coated(int m){return m==10||m==11||m==33||m==34||m==38||m==39;}
vec3 floorTint(vec3 c,vec2 p,int m,out float joint,out float tooth){
 if(m==38)p=p.yx;
 vec3 result=c;
 vec2 footprint=fwidth(p);
 float span=max(footprint.x,footprint.y);
 float stone=noise(p*.82),batch=noise(p*5.9);
 float grit=(noise(p*82.)-.5)*(1.-smoothstep(.004,.019,span));
 tooth=.71*batch+.29*stone;
 joint=0.;
 if(m==11||m==38){
  // Staggered oak strips. Darker end grain on the short cuts.
  vec2 f=p/(m==38?vec2(1.43,.156):vec2(2.32,.218));
  f.x+=hash(vec2(floor(f.y),7.81))*3.55;
  vec2 id=floor(f);
  float knot=hash(id);
  float u=p.y+sin(p.x*1.96+knot*3.)*.009+.017*batch;
  float band=noise(vec2(p.x*.54,u*26.+knot*21.));
  float grain=(noise(vec2(p.x*2.41,u*164.+knot*11.4))-.5)*(1.-smoothstep(.002,.016,footprint.y));
  joint=seam(f,.0035);
  tooth=knot*.29+band*.71;
  result=c*(.822+knot*.165+band*.169+grain*.125+grit*.031)*(1.-.226*joint);
 }else if(m==13||m==35){
  // Bound rubber lane and seamless resin. No polished clear coat.
  float dust=.015*(batch-.5)+.011*(stone-.5)+grit*(m==13?.127:.049);
  result=c*(1.+dust);
 }else if(m==36){
  vec2 tile=p*2.;
  float side=mod(floor(tile.x)+floor(tile.y),2.);
  float thread=mix(p.x,p.y,side);
  float weave=(noise(vec2(thread*253.,p.x+p.y))-.5)*(1.-smoothstep(.001,.012,span));
  joint=seam(tile,.002);
  result=c*(.95+.048*side+.05*hash(floor(tile))+weave*.115+grit*.161)*(1.-joint*.124);
 }else if(m==39){
  float sweep=noise(p*.39+stone*2.6)+.38*batch;
  joint=seam(p/4.4,.00049);
  tooth=clamp(sweep*.65+.17*batch,0.,1.);
  result=c*(.834+.214*sweep+.056*noise(p*16.)+grit*.088)*(1.-.247*joint);
 }else{
 vec2 f=p/(m==10?vec2(.95):m==37?vec2(1.407,.583):m==33?vec2(1.52,.762):vec2(1.2));
 float slab=hash(floor(f));
 float cloud=noise(f*3.6)+noise(f*13.)*.31+noise(f*38.)*.19;
 float vein=abs(sin(dot(f,vec2(2.21,4.55))+cloud*3.+stone*5.));
 tooth=clamp(.61*batch+.27*stone+.12*slab,0.,1.);
 float stain=.916+.058*slab+.069*cloud+grit*.037;
 if(m==10||m==33){
  stain+=.042*pow(vein,21.)*(1.-smoothstep(.025,.09,span));
 }else if(m==34){
  // Broken chips set into terrazzo, with aggregate sizes up to 11 mm.
  vec2 cell=p*58.,cellId=floor(cell),chip=fract(cell)-.5;
  float seed=hash(cellId);
  float hit=1.-smoothstep(.015,.079,dot(chip,chip)-seed*.067);
  stain+=hit*(hash(cellId+57.2)-.55)*.42*(1.-smoothstep(.003,.021,span));
 }else stain+=(cloud-.71)*.057+grit*.082;
 joint=seam(f,m==37?.005:.0025);
 result=c*stain*(1.-(m==37?.43:.26)*joint);
 }
 return result;
}
// The reflected camera has identical intrinsics, with vertical lens shift
// inverted. Reflected depth gives the optical distance between a floor
// sample and the object in it. Near contacts stay tighter than distant light.
vec3 sheen(vec3 c,vec2 p,int m,float h,float cosine,float joint,float tooth){
 bool second=abs(h)>2.;
 float gain=second?floorPass.y:floorPass.x;
 float plane=second?floorPass.z:0.;
 if(gain<=0.||abs(h-plane)>.055)return c;
 vec2 f=gl_FragCoord.xy*viewPixel;f.y=1.-f.y;
 float border=min(min(f.x,f.y),min(1.-f.x,1.-f.y));
 float depth=second?textureLod(landingDepth,f,0.).r:textureLod(mirrorDepth,f,0.).r;
 float gap=sat(1.-1./max(.00001,eyeMetres(depth)*gl_FragCoord.w));
 vec2 size=vec2(second?textureSize(landingTex,0):textureSize(mirrorTex,0));
 float focal=size.y*floorPass.w;
 bool wood=m==11||m==38;
 float gloss=m==10?.212:m==38?.126:m==11?.077:m==33?.083:m==34?.074:.166;
 float scatter=m==10?.014:m==38?.074:m==11?.097:m==33?.061:m==34?.054:.058;
 float facing=pow(1.-cosine,4.);
 float polish=clamp(.59+tooth*.89,.71,1.38);
 float lobe=scatter*polish*(1.-facing*.51)*(.24+.76*gap);
 float radius=max(1.,focal*lobe);
 float lod=log2(radius);
 float lift=noise(p*3.4);
 vec2 variation=vec2(tooth-.5,lift-.5)*(.00157+scatter*.093);
 f+=variation*gap;
 // Extend along the wood grain, and soften the edge of the sampled cone.
 vec3 grainAxis=m==38?viewMatrix[2].xyz:viewMatrix[0].xyz;
 vec2 dir=wood?normalize(vec2(grainAxis.x,-grainAxis.y)+.00001):vec2(.337,.941);
 vec2 spread=dir*(wood?.69:.31)*radius/size;
 vec3 mir=second?textureLod(landingTex,f,lod).rgb:textureLod(mirrorTex,f,lod).rgb;
 vec3 a=second?textureLod(landingTex,f+spread,lod).rgb:textureLod(mirrorTex,f+spread,lod).rgb;
 vec3 b=second?textureLod(landingTex,f-spread,lod).rgb:textureLod(mirrorTex,f-spread,lod).rgb;
 mir=(a+b+2.*mir)*.25;
 float highlight=smoothstep(.614,.983,max(mir.r,max(mir.g,mir.b)));
 float weight=gloss*(.89+.239*tooth)*(1.+facing*(wood?.89:1.287))*(1.-joint*.85);
 float feather=smoothstep(.001,min(.114,.015+.5*lobe),border);
 float intensity=gain*weight*feather;
 c=mix(c,mir*vec3(1.,.993,.976),intensity);
 return c+mir*highlight*intensity*(wood?.241:.511);
}`;var Vr=`
float eyeMetres(highp float d){
 #ifdef USE_REVERSED_DEPTH_BUFFER
  return .042*142./(.042+d*(142.-.042));
 #else
  return .042*142./(142.-d*(142.-.042));
 #endif
}`,$d=`
 #ifdef USE_REVERSED_DEPTH_BUFFER
  gl_Position.z=gl_Position.z*.36+.184*gl_Position.w;
 #else
  gl_Position.z=gl_Position.z*.36+.272*gl_Position.w;
 #endif
`,Zn=`
attribute vec4 pigment;
#if !defined(GUEST) && !defined(GEAR) && !defined(GROUND) && !defined(GLAZING)
#define MODELED_CURVES
varying vec3 curveN;
#endif
#ifdef MODELED_CURVES
vec3 roundForm(float channel){
 // The V component is unused on solid shapes. Decode the two-byte Blender
 // split normal in object space, then take the inverse-transpose of the
 // orthogonal instance transform (including non-uniformly scaled displays).
 int k=int(channel*65535.+.5)-1;
 vec2 p=vec2(float(k&255),float(k>>8))*(1./127.)-1.;
 vec3 b=vec3(p.x,1.-abs(p.x)-abs(p.y),p.y);
 float fold=max(0.,-b.y);
 b.xz+=mix(vec2(fold),vec2(-fold),step(vec2(0.),b.xz));
 #ifdef USE_INSTANCING
 mat3 m=mat3(instanceMatrix);
 b=m*(b/max(vec3(1.e-10),vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]))));
 #endif
 return normalize(mat3(modelMatrix)*b);
}
#endif
#ifdef GEAR
uniform vec3 coatColor;
varying vec3 wool;
#endif
#ifdef GUEST
attribute float concourse;
varying float linkDepth;
attribute vec4 performer;
attribute vec4 swatch;
uniform highp sampler2D joints;
#endif
#if defined(GUEST) || defined(FIXTURE)
varying vec2 coverage;
#endif
#ifdef FIXTURE
uniform float pass;
#endif
#if defined(GUEST) || defined(GEAR)
varying vec4 tailoring;
#endif
varying highp vec3 relative;
#ifdef SHELL
centroid varying highp vec3 rangePosition;
#endif
varying vec4 paint;
varying float circuit;
varying vec2 st;
uniform float clock;
uniform float treadPhase;
void main(){
 vec4 p=vec4(position,1.);
 #if defined(GUEST) || defined(GEAR)
 float seams=float(int(uv.x*65535.+.5)>>4)/255.;
 #endif
 #ifdef GUEST
 int bone=int(uv.x*65535.+.5)&15;
 int row=int(performer.x+.5);
 vec3 anim=vec3(dot(p,texelFetch(joints,ivec2(bone*3,row),0)),
                dot(p,texelFetch(joints,ivec2(bone*3+1,row),0)),
                dot(p,texelFetch(joints,ivec2(bone*3+2,row),0)));
 // The lower hem of a long coat follows each thigh without a rigid seam.
 if(bone==0&&position.y<.973&&abs(position.z)>.045){
  float hem=(.973-position.y);
  float foot=performer.z*(position.x<0.?-1.:1.);
  if(performer.w<0.){
   // Fold the coat up where it rests across a seated visitor's knees.
   anim.y+=min(hem,.186)*(position.z>0.?1.08:.357);
   anim.z+=hem*(position.z>0.?.5:.09);
  }else anim.z+=hem*(.46*foot+performer.w*sign(position.z)*.236);
 }
 p.xyz=anim;
 vec3 n=vec3(dot(texelFetch(joints,ivec2(bone*3,row),0).xyz,normal),
             dot(texelFetch(joints,ivec2(bone*3+1,row),0).xyz,normal),
             dot(texelFetch(joints,ivec2(bone*3+2,row),0).xyz,normal));
 tailoring=vec4(mat3(modelMatrix)*mat3(instanceMatrix)*n,seams);
 linkDepth=concourse;
 coverage=vec2(performer.y,swatch.w);
 #endif
 #ifdef FIXTURE
 coverage=vec2(instanceColor.x*(pass>.5?instanceColor.z:1.),instanceColor.y);
 #endif
 #ifdef USE_INSTANCING
 float f=pigment.a*255.;
 if(f>31.5&&f<32.5){
  // Each enamel wing hinges about the body. The orbit is deliberately slower
  // than the wingbeat, with a short glide every few seconds.
  vec3 origin=instanceMatrix[3].xyz;
  float phase=origin.x*3.457+origin.z*1.482;
  float drift=clock*(1.17+.288*sin(phase))+phase;
  float flap=.43+.192*cos(phase)+(.73+.137*sin(phase))*sin(34.09*clock+phase)*smoothstep(-.91,-.5,cos(drift));
  float wing=flap*sign(p.x)*smoothstep(.007,.016,abs(p.x));
  p.xy=mat2(cos(wing),sin(wing),-sin(wing),cos(wing))*p.xy;
  float turn=drift*.82+sin(drift*.7);
  p.xz=mat2(cos(turn),sin(turn),-sin(turn),cos(turn))*p.xz;
  p.xz+=vec2(.352*cos(drift),.246*sin(drift*1.58));
  p.y+=.149*sin(drift*1.91+phase)+.037*cos(drift*5.58);
 }else if(f>30.5&&f<31.5){
  float t=round((p.z/1.226+.013)*23.)/23.;
  float t2=fract(t+clock*1.586+instanceMatrix[3].x*1.723);
  p.z+=1.226*(t2-t+.013);
  p.y+=(1.945*(1.-t-t2)-.106)*(t2-t);
 }else if(f>29.5&&f<30.5){
  float x=instanceMatrix[3].x;
  bool north=instanceMatrix[3].z<118.;
  bool east=x>240.||north;
  float u=north?176.27-x:dot(instanceMatrix[3].xz-vec2(259.66,191.09),vec2(.263,-1.));
  float sign0=east?(u<0.?1.:-1.):(x<(x<185.?171.30:197.70)?1.:-1.);
  float run=sign0*treadPhase;
  p.z+=run;
  p.y+=min((east?6.24:4.92)-instanceMatrix[3].y,run*(east?.46222222:.36444444));
 }else if(f>27.5&&f<28.5){
  float run=mod(clock*.611,.35208333);
  if(instanceMatrix[3].z>260.)run=.35208333-run;
  p.x+=run;
  p.y+=run*.60946746;
 }else if(f>22.5&&f<24.5){
  float phase=clock*3.84+instanceMatrix[3].x*.443+instanceMatrix[3].z*.723;
  if(f<23.5) p.z+=sin(phase+p.x*3.5)*(.011+max(0.,-p.x)*.178);
  else p.y+=sin(phase*.745+p.x*1.65+abs(p.z)*3.)*abs(p.z)*.57;
 }else if(f>24.5&&f<25.5){
  float pulse=clock*2.24+instanceMatrix[3].x+instanceMatrix[3].z;
  p.xz*=.94+.075*sin(pulse);
  p.x+=max(0.,-p.y)*.125*cos(pulse+p.y*4.);
  p.y+=sin(pulse)*.17;
 }
 p=instanceMatrix*p;
 #endif
 vec4 w=modelMatrix*p;
 #if !defined(USE_INSTANCING) && !defined(GUEST) && !defined(GEAR)
 if(abs(pigment.a*255.-17.)<.2&&w.x<70.&&abs(w.y-.569)<.004){
  float r=length(w.xz-vec2(60.871,199.248));
  w.y+=.012*sin(17.55*r-6.61*clock)+.006*sin(w.x*9.5+.811*clock)*sin(w.z*7.43+clock*.63);
 }
 #endif
 relative=w.xyz-cameraPosition;
 #ifdef SHELL
 rangePosition=w.xyz;
 #endif
 #ifdef GEAR
 wool=position*length(modelMatrix[0].xyz);
 tailoring=vec4(normalize(mat3(modelMatrix)*normal+vec3(.000000001)),seams);
 relative=mat3(modelMatrix)*p.xyz+(modelMatrix[3].xyz-cameraPosition);
 #endif
 paint=pigment;st=uv;
 circuit=floor((pigment.a*255.+.5)/64.);
 paint.a-=circuit*(64./255.);
 #ifdef MODELED_CURVES
 curveN=vec3(0.);
 if(uv.y>0.){
  int m=int(paint.a*255.+.5);
  if(m==0||m==1||m==4||m==5||m==9||m==14||m==23||m==24||m==25)curveN=roundForm(uv.y);
 }
 #endif
 #if defined(GEAR) && !defined(SELF)
 if(distance(paint.rgb,vec3(52.,71.,98.)/255.)<.002)paint.rgb=coatColor;
 #endif
 #ifdef GUEST
 if(uv.y>0.)paint.rgb=min(vec3(1.),swatch.rgb*(uv.y*(65535./256.)));
 #endif
 // Subtract the eye before projection. Multiplying the distant translation by
 // the projection first discards the millimetres between a print and its case.
 highp vec3 eye=mat3(viewMatrix)*relative;
 gl_Position=projectionMatrix*vec4(eye,1.);
 #if defined(GEAR) && !defined(SELF)
 ${$d}
 #elif !defined(USE_REVERSED_DEPTH_BUFFER)
 // A few raster depth steps counter rounding at distance on fixed-depth targets.
 // No draw-order override. Opaque objects and the print still occlude normally.
 if((paint.a>5.5/255.&&paint.a<8.5/255.)||abs(paint.a*255.-22.)<.4||abs(paint.a*255.-26.)<.4||abs(paint.a*255.-29.)<.4){
  gl_Position.z-=max(0.,gl_Position.w)*.00000087;
 }
 #endif
}`,Hr=`
#ifdef GEAR
varying vec3 wool;
#endif
#if !defined(GUEST) && !defined(GEAR) && !defined(GROUND) && !defined(GLAZING)
#define MODELED_CURVES
varying vec3 curveN;
#endif
#if defined(GUEST) || defined(GEAR)
varying vec4 tailoring;
#endif
varying highp vec3 relative;
#ifdef SHELL
centroid varying highp vec3 rangePosition;
#endif
varying vec4 paint;
varying float circuit;
varying vec2 st;
uniform sampler2D guide, deco, lightfield, mirrorTex, gi, footShade;
uniform vec3 feet;
#if defined(GUEST) || defined(FIXTURE)
varying vec2 coverage;
#endif
#ifdef PASSAGE
uniform vec4 mouth;
#elif defined(GUEST)
varying float linkDepth;
#endif
uniform float clock, floorClip, pass, festival, lightGain, afterHours;
uniform highp vec4 cabPortal;
uniform float cabWidth;
#ifdef SHELL
uniform highp vec3 viewer;
uniform vec4 drawLimits;
#endif
uniform highp sampler2D mirrorDepth,landingDepth;
uniform sampler2D landingTex;
uniform vec4 floorPass;
uniform vec2 viewPixel;
uniform mat4 skyward;
uniform float roofStrength;
uniform sampler2D roofTex;
uniform sampler2D silver;
uniform int silverCount;
uniform vec4 silverPos[4],silverRect[4],silverUV[4];
uniform vec3 soles[2];
uniform float chase;
uniform vec3 focus;
float sat(float x){return clamp(x,0.,1.);}
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 p3+=dot(p3,p3.yzx+33.33);
 return fract((p3.x+p3.y)*p3.z);}
float noise(vec2 q){vec2 v=fract(q);v=v*v*(3.-2.*v);vec2 a=floor(q);return mix(mix(hash(a),hash(a+vec2(1,0)),v.x),mix(hash(a+vec2(0,1)),hash(a+1.),v.x),v.y);}
float seam(vec2 p,float s){vec2 f=abs(fract(p+.5)-.5),w=max(fwidth(p),vec2(.0001));vec2 a=(1.-smoothstep(vec2(s)-w*.45,vec2(s)+w*.45,f))*min(vec2(1.),s*1.75/w);return max(a.x,a.y);}
float peak(vec2 p){return exp(-dot(p,p));}
${Vr}
#ifdef GROUND
${_0}
#endif
${Xd}
${qd}
void main(){
 vec3 world=relative+cameraPosition;
 int m=int(paint.a*255.+.5);
 if(pass>2.5){/* the fitting mirror camera clips against its own glass */}
 else if(pass>1.5){if(world.y>4.30)discard;}
 #ifdef GROUND
 else if(pass>.5 && world.y<floorClip+.061)discard;
 #else
 else if(pass>.5 && world.y<floorClip-.032)discard;
 // Porcelain used on small objects has the enamel glaze. Only floor
 // geometry should run the horizontal reflection and contact-shadow pass.
 if(m==10)m=14;
 #endif
 #ifdef SHELL
 // Test individual surfaces against the same physical eye in every pass.
 // The CPU removes a batch only after its closest point is out of range.
 vec2 band=pass>.5?drawLimits.yw:drawLimits.xz;
 // Take range from a covered sample. Pixel-centre extrapolation across a
 // grazing edge can report a point metres outside the mesh with MSAA.
 // Keep the ordinary interpolation for stable screen-space derivatives.
 float meshFade=smoothstep(0.,band.y,band.x-distance(rangePosition,viewer));
 #ifndef GLAZING
 if(meshFade<1.&&fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))))>=meshFade)discard;
 #endif
 #endif
 #if defined(GUEST) || defined(FIXTURE)
 // Complementary masks divide visible pixels between the two solid
 // shapes. They never both write the same sample, even in a mirror.
 if(coverage.x<.996||abs(coverage.y)<1.){
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))));
  if(grain>=coverage.x||(coverage.y>=0.?grain>=coverage.x*coverage.y:grain<coverage.x*(1.+coverage.y)))discard;
 }
 #endif
 vec3 dx=dFdx(relative),dy=dFdy(relative);
 vec3 N=normalize(cross(dx,dy)+vec3(1e-15)),V=-relative;
 float dist=length(V);V/=max(.0001,dist);
 // Anchor pattern directions to the face before smoothing the light.
 // A world coordinate multiplied by a changing normal made the pattern
 // run around small lathed objects and caused grain to swim at a distance.
 vec3 plane=abs(N);
 vec2 uv=plane.y>.58?world.xz:vec2(plane.x>.734?world.z:world.x,world.y);
 #ifdef MODELED_CURVES
 // Flat caps share ring vertices with side walls. Require agreement with
 // the projected face, leaving mitres, end-grain and screen edges untouched.
 if(dot(curveN,curveN)>.28){
  vec3 modelN=normalize(curveN);
  float matchN=dot(modelN,N);
  float amount=smoothstep(.57,.903,abs(matchN))*(1.-smoothstep(30.,55.,dist));
  N=normalize(mix(N,modelN*sign(matchN),amount));
 }
 #endif
 #if defined(GUEST) || defined(GEAR)
 vec3 surfaceN=normalize(tailoring.xyz+vec3(1.e-12));
 float qual=dot(surfaceN,N);
 surfaceN*=sign(qual);
 float blend=smoothstep(.58,.94,abs(qual));
 #ifdef GUEST
 blend*=paint.a*255.>8.9?.91:.84;
 #else
 blend*=paint.a*255.>8.9?.82:.47;
 #endif
 N=normalize(mix(N,surfaceN,blend));
 #endif
 vec3 R=reflect(-V,N);
 float fres=pow(1.-sat(dot(N,V)),3.);
 vec3 c=paint.rgb;
 vec2 xz=world.xz;
 vec3 field=texture2D(lightfield,xz/vec2(621.,312.)).rgb;
 float inLib=(1.-smoothstep(17.7,21.,abs(world.x-184.4)))*(1.-smoothstep(22.,26.5,abs(world.z-158.)));
 float limitX=min(585.955,579.26+(168.228-world.z)*.199);
 float inSea=smoothstep(542.78,543.38,world.x)*(1.-smoothstep(limitX-2.3,limitX+.19,world.x))*(1.-smoothstep(201.,203.,world.z))*smoothstep(115.8,116.75,world.z);
 float inCinema=smoothstep(413.,416.,world.x)*(1.-smoothstep(542.,545.,world.x))*smoothstep(114.,118.,world.z)*(1.-smoothstep(208.,211.,world.z));
 float interior=1.-smoothstep(0.,2.,max(max(abs(xz.x-184.5)-18.,abs(xz.y-158.)-22.),0.));
 float loft=smoothstep(4.18,4.97,world.y)*interior;
 float h=world.y;
 vec3 ap=vec3(184.,5.,157.);
 float center=1.-smoothstep(1.,16.,length(xz-ap.xz));
 float groundAO=.69+.31*field.r;
 float shadow=mix(.57+.43*field.r,1.,smoothstep(.02,1.62,abs(h)));
 float floorLight=.85+field.g*.38;
 vec3 roomLight=mix(vec3(1.,.978,.94),vec3(1.,.903,.769),inLib*.76);
 roomLight=mix(roomLight,vec3(.926,.832,.762),inCinema*.93);
 float inScreen=(1.-smoothstep(147.4,148.16,world.z))*inCinema;
 roomLight=mix(roomLight,vec3(.46,.435,.526),inScreen);
 bool stairs=abs(world.x-436.)<2.5||abs(world.x-495.)<9.||abs(world.x-523.)<2.5;
 float bottom=-4.32+(stairs?4.32*sat((world.z-182.)*.1):4.32*step(192.,world.z))-1.92*sat((143.-world.z)*.05);
 if(inCinema>.1)shadow=mix(.54+.46*field.r,1.,smoothstep(.02,1.62,abs(h-bottom)));
 roomLight=mix(roomLight,vec3(.26,.55,.68),inSea*.88);
 float wrap=.83+N.y*.159+dot(N,normalize(vec3(.45,.47,.8)))*.043;
 float a=abs(fract(xz.x*.229)-.5);
 float d=abs(fract(xz.y*.229)-.5);
 float spot=peak(vec2(a,d)*3.9);
 float spec=pow(sat(dot(R,normalize(vec3(.13,.94,.23)))),12.);
 vec4 volume=bounce_at(world+N*.274);
 float dif=(.904+.171*field.g+.046*spot)*wrap;
 vec3 incoming=vec3(.719,.73,.753)+volume.rgb*.95;
 incoming=min(incoming,vec3(1.147)+.196*volume.rgb);
 float ambient=.655+.498*volume.a;
 incoming*=ambient;
 incoming=mix(incoming,mix(incoming,vec3(1.),.471),max(inSea,inLib));
 if(m==16)incoming=mix(incoming,vec3(1.),.408);
 roomLight*=incoming;
 float night=1.-smoothstep(.0,4.66,max(abs(xz.x-67.73)-26.72,abs(xz.y-260.55)-5.74));
 float plaza=max(night,smoothstep(4.56,6.1,h)*(1.-smoothstep(49.,68.,length(xz-vec2(67.,261.)))));
 if(plaza>.001){
  // Shop windows illuminate the covered edge. The open centre is lit by cool signs.
  float boards=peak(vec2((mod(xz.x-45.02+4.868,9.736)-4.868)*.349,(xz.y-253.34)*.382));
  float arch=peak((xz-vec2(95.62,259.4))*.153);
  vec3 wash=vec3(.531,.61,.795)+vec3(.16,.354,.406)*boards+vec3(.42,.107,.07)*arch;
  if(h>4.57)wash=mix(wash,vec3(.767,.81,.966),smoothstep(4.57,7.,h));
  roomLight*=mix(vec3(1.),wash,plaza);
 }
 dif+=inLib*(.08+center*.091+loft*.085);
 bool closed=afterHours>.5;
 if(closed){
  // The second diffuse volume only receives light from the overnight
  // electrical circuit. The skylight and outdoor plaza face the moon.
  float openSky=inLib*smoothstep(.0,12.,h+4.)*(.37+.75*center)+plaza*.72;
  float v=smoothstep(.01,.98,volume.a);
  vec3 blue=vec3(.147,.208,.25)*(.453+.672*v)+vec3(.137,.20,.362)*openSky;
  blue+=vec3(.013,.092,.105)*inSea+vec3(.009,-.018,.029)*inCinema;
  float pool=max(1.-smoothstep(11.6,14.1,h),inLib);
  vec3 light=volume.rgb;
  roomLight=blue+light*(.396+light*.662)*pool*(.73+.32*v);
  if(inLib>.001&&h<17.46){
   float visibility=winterSky(world,N);
   roomLight+=vec3(.36,.574,.821)*visibility;
  }
  dif=wrap*(.903+.125*field.r);
  spec*=.49;
 }
 // Compile finish families separately. ANGLE expands the film loops
 // during translation, even for programmes that cannot draw a screen.
 #ifdef GROUND
 float joint=0.,tooth=0.;
 c=floorTint(c,uv,m,joint,tooth);
 #elif !defined(GLAZING)
 #ifndef GUEST
 if(m==4){
  #ifdef MODELED_CURVES
  if(st.y>0.){
   // Turned chair legs and utensils have continuous grain and no board joints.
   vec2 b=world.xz*vec2(27.,34.)+world.y*vec2(1.34,1.21);
   float ring=noise(b*.39);
   float strand=noise(b*1.65+2.*ring);
   c*=.9+.133*ring+.098*strand;
  }else
  #endif
  {
  vec2 f=vec2(uv.x*.37,uv.y*3.7);
  vec2 cell=floor(f+vec2(floor(f.y)*.376,0.));
  f.x+=floor(f.y)*.376;
  float veins=noise(vec2(uv.x*1.2,uv.y*73.+4.*noise(uv*2.5)));
  float grain=noise(vec2(uv.x*.43,uv.y*27.+2.*veins));
  c*=.775+hash(cell)*.13+grain*.14+veins*.146;
  c*=1.-.286*seam(f,.0021);
  }
 #ifndef GEAR
 }else if(m==5||m==19){
  if(st.y>0.)uv=world.xz+world.y*vec2(.644,.753);
  vec2 f=uv/.95;
  float g=noise(f*3.6)+noise(f*13.)*.31+noise(f*38.)*.19;
  float v=abs(sin(dot(f,vec2(2.21,4.55))+g*3.+noise(f*.97)*5.));
  c*=.915+.057*hash(floor(f))+.059*g+.032*pow(v,21.);
  if(st.y<=0.)c*=1.-.269*seam(f,.0037);
 #endif
 }else
 #endif
 if(m==1||m==15){
  float stripe=pow(.5+.5*sin(R.x*9.+R.z*12.+R.y*15.),7.);
  float band=pow(.5+.5*cos(R.y*23.),12.);
  c*=.66+.47*stripe+.433*band+.21*R.y;
  c+=vec3(.89,.81,.68)*(.16*fres+.115*band+.19*spec);
 }else if(m==14){
  // Clear glaze on coloured ceramics. Keep the diffuse body underneath the specular lobe.
  float soft=pow(sat(dot(R,normalize(vec3(-.31,.71,.39)))),8.);
  float thin=pow(sat(dot(R,normalize(vec3(.42,.86,.18)))),42.);
  c=c*(.946+.067*soft+.066*sat(N.y))+vec3(1.,.974,.943)*(.127*fres+.174*thin+.046*soft);
 }else if(m==16){
  c*=.98-.115*seam(uv/vec2(1.25,2.5),.0021);
  dif=.81+field.g*.117+spot*.061;
 }
 #ifndef GEAR
 else if(m==9){
  vec2 cloth=world.xz+vec2(.698,.924)*world.y;
  float pixel=max(length(dx),length(dy));
  float visible=1.-smoothstep(.0013,.0061,pixel);
  float lint=visible>.0?noise(cloth*229.)-.5:0.;
  c*=.994+.098*lint*visible;
  c+=vec3(.087,.072,.061)*fres;
 }
 #endif
 #endif
 #ifdef GUEST
 // Soft wrap from the skylight, a narrow warm rim and cloth sheen.
 dif+=.04+.079*sat(dot(N,V))+.087*fres;
 if(m==9)c+=vec3(.14,.118,.104)*pow(fres,1.82);
 roomLight=mix(roomLight,vec3(1.,.953,.857),closed?.027:.109);
 #endif
 #ifdef GEAR
 dif=.91+.23*dot(N,normalize(vec3(.3,.8,.51)))+.118*fres;
 roomLight=closed?mix(roomLight,vec3(.67,.76,.91),.209):mix(roomLight,vec3(1.,.945,.891),.339);
 shadow=1.;
 if(m==9){
  // Stitch colour travels with the gloves. Fade subpixel fibres smoothly.
  float size=max(length(dFdx(wool)),length(dFdy(wool)));
  vec2 weave=(wool.xy+wool.z*vec2(.706,.832))*541.;
  float fiber=noise(weave)+.35*noise(weave*.51)-.675;
  c=paint.rgb*(.983+.174*fiber*(1.-smoothstep(.0007,.0029,size)))+.106*vec3(.91,.86,.73)*fres;
  dif*=.89+.092*dot(N,V);
 }
 if(m==1){
  float top=smoothstep(.18,.79,R.y),edge=pow(.5+.5*sin(R.x*11.+R.z*9.-R.y*17.),9.);
  c=paint.rgb*(.694+.23*top+.244*edge)+vec3(1.,.932,.829)*(.215*fres+.164*top*edge+.17*spec);
 }
 #endif
 #if defined(GUEST) || defined(GEAR)
 shadow*=1.-.405*pow(clamp(tailoring.a,0.,1.),.816);
 #else
 if(m==0||m==1||m==4||m==5||m==9||m==14||m==23||m==24||m==25){
  shadow*=1.-.492*pow(clamp(st.x*16.066,0.,1.),.849);
 }
 #endif
 // Project the warm overhead diffuser through the moving opening. The
 // angular extent of the diffuser softens each edge across the landing.
 #ifndef GEAR
 if(cabWidth>0.&&h<2.65){
  vec2 delta=xz-cabPortal.xy;
  float reach=dot(delta,cabPortal.zw);
  if(reach>-.18&&reach<3.86){
   float k=1.07/(1.07+max(0.,reach));
   float side=dot(delta,vec2(cabPortal.w,-cabPortal.z))*k;
   float penumbra=.049+.815*(1.-k);
   float edge=smoothstep(-penumbra,penumbra,side+cabWidth)-smoothstep(-penumbra,penumbra,side-cabWidth);
   float fall=1.-smoothstep(.07,3.86,reach);
   vec2 foot=-delta-1.07*cabPortal.zw;
   float shade=sat(dot(normalize(vec3(foot.x,2.57-h,foot.y)),N));
   roomLight+=vec3(.497,.383,.228)*edge*fall*fall*shade*smoothstep(-.18,.28,reach)*(1.-smoothstep(30.,43.,dist));
  }
 }
 #endif
 vec3 color=c*dif*roomLight*shadow;
 float alpha=1.;
 #ifdef GROUND
 {
  color*=.959+.047*field.g;
  vec2 sh=(world.xz-feet.xz)/51.2+.5;
  if(all(greaterThan(sh,vec2(0.)))&&all(lessThan(sh,vec2(1.)))){
   vec2 stamps=texture2D(footShade,sh).rg;
   color*=1.-(abs(h)>2.?stamps.g:stamps.r)*.528;
  }
  if(pass>2.5||chase>.5){
   for(int i=0;i<2;i++){
    vec3 ds=world-soles[i];
    float d2=dot(ds.xz,ds.xz);
    color*=1.-(.278*exp(-43.*d2)+.272*exp(-8.*d2))*exp(-abs(ds.y)*7.);
   }
  }
  if(pass<.5&&N.y>.8&&coated(m))color=sheen(color,xz,m,h,sat(dot(N,V)),joint,tooth);

 }
 #elif defined(GLAZING)
 {
  float s=smoothstep(.91,1.,sin(R.y*39.+R.z*6.))*smoothstep(.1,.6,R.y);
  float band=pow(sat(.5+.5*sin(R.x*21.+R.z*31.+R.y*7.)),18.);
  alpha=.039+fres*.304+.092*band+s*.169;
  color=mix(vec3(.51,.63,.702),vec3(1.,.964,.872),s+band*.45);
  if(m==18){alpha+=.12;color=vec3(.12,.56,.71)+s*.19;}
  if(closed){color*=vec3(.066,.125,.178)+roomLight*.71;alpha*=.83;}
 }
 #else
 if(closed&&(m==3||m==21||m==6||m==7||m==8)){
  vec3 tint=circuit<1.5?vec3(.778,1.,.941):circuit<2.5?vec3(1.,.717,.436):vec3(.64,.696,1.);
  if(m==3||m==21){
   color=circuit>.5?tint*1.43:color*(m==21?.483:.626);
  }else{
   vec3 printColor=m==6?texture2D(guide,st).rgb:texture2D(deco,st).rgb;
   color=printColor*paint.rgb*(circuit>.5?tint*1.06:roomLight*(dif*shadow*(m==7?.91:.731)));
  }
 }else if(closed&&(m==22||m==26||m==29)){
  // Theatrical projectors, digital marquees and media fa\xE7ades are switched off.
  color=roomLight*(m==22?.523:.092)+fres*vec3(.011,.021,.034);
 }else if(closed&&(m==27||m==31||m==32||m==17)){
  color+=roomLight*fres*.19;
 }else if(m==3||m==21){
  color=c*(m==21?2.84+.93*sin(clock*2.4+world.y*7.+world.z*4.):1.179);
  if(m==3&&inLib>.001)color*=1.+inLib*.149;
 }else if(m==6){
  color=texture2D(guide,st).rgb*1.106*paint.rgb;
 }else if(m==7||m==8){
  color=texture2D(deco,st).rgb*paint.rgb*(m==8?1.105:.934);
 #if !defined(GUEST) && !defined(GEAR)
 #ifndef FIXTURE
 }else if(m==29){
  vec2 q=st-.5;
  q.x*=8.;
  float t=clock*.33;
  vec3 dusk=mix(c*vec3(.18,.19,.378),c*(.98+.39*cos(t*.71)),.8+.27*sin(6.22*q.y-2.3*q.x+t));
  color=dusk;
  for(int j=0;j<3;j++){
   float k=float(j);
   float e=q.y+.25*cos(q.x*3.+t+.71*k)+sin(2.72*t+q.x*5.+k)*.062;
   color+=mix(vec3(.28,.72,1.),vec3(.901,.16,.366),k*.5)*
    exp(-abs(e)*(e<0.?25.:6.))*vec3(.47,.49,.38);
   vec2 u=(q+vec2(.093*sin(t+q.y*k),-.086*t))*vec2(14.+k*17.);
   float a=hash(floor(u)),b=length(fract(u)-.29-vec2(.28*a,.31*hash(floor(u)+34.)));
   float l=step(.682,a)*(1.-smoothstep(.0,.097,b))*(.59+.47*sin(t*6.+a*35.));
   color+=vec3(.82,.943,1.)*l;
  }
  color+=vec3(.127,.43,.67)*smoothstep(.2,.48,q.y);
 #endif
 }else if(m==26){
  vec2 q=(st-.5)*vec2(1.,8.);
  float t=clock*.73+floor(world.x/6.)*.21;
  if(world.x<91.&&world.z>251.)c=mix(vec3(.043,.428,.494),vec3(.048,.403,.947),.5+.5*sin(.746*clock));
  vec2 b=q;
  b.x+=.07*sin(t+q.y*2.);
  b.y+=.097*sin(t*.72+.7);
  float r=length(b);
  float a=atan(b.y,b.x)+t*.33;
  float star=r*(1.19-.46*cos(a*5.+.77)+.133*sin(10.*a+1.54));
  float circle=abs(length(q)-.421);
  vec3 tint=mix(c,vec3(.058,.021,.275),.64*smoothstep(-.18,.67,q.y));
  color=tint*(.94+.16*cos(q.y*7.+t));
  vec3 ice=vec3(.16,.82,1.);
  color=mix(color,ice,.72*(1.-smoothstep(.0,.29,r))+.19*(.5+.5*sin(11.*q.y+t)));
  color+=vec3(1.,.84,.45)*(.0104/(.01+abs(star-.234))+.006/(.012+circle));
  color=mix(color,vec3(1.,.869,.415),1.-smoothstep(.17,.183,star));
  for(int j=0;j<3;j++){
   vec2 uv=q*vec2(4.,5.)*float(j+1);
   uv+=vec2(sin(uv.y*.13+t),-clock*(.52+.27*float(j)));
   vec2 id=floor(uv);
   float seed=hash(id);
   vec2 u=fract(uv)-.2-.58*vec2(seed,hash(id+89.));
   color+=vec3(1.,.94,.756)*(1.-smoothstep(.0,.05,length(u)))*step(.51,seed);
  }
  if(world.x>275.&&world.z>199.&&world.x<399.&&world.z<261.){
   // Northern light animation on the four faces of the pop-up coat displays.
   vec3 mist=vec3(.74,.937,.984);
   float sweep=.4+.41*sin(q.x*3.+t+q.y);
   vec3 teal=mix(c,vec3(.041,.568,.697),sweep*.39);
   vec3 wave=mix(teal,mist,.47+.437*sin(t+q.y*4.+q.x*2.3+sin(q.x*3.-t)));
   float top=smoothstep(.281,.702,abs(q.y));
   color=mix(wave,teal*.486,top)+.125*color;
  }
  color*=.997+.049*sin(q.y*350.)*(1.-smoothstep(.003,.011,fwidth(q.y)));
 }else if(m==27){
  // The tiny kinetic stages in front of each cinema screen have their own footlights.
  color=c*(.76+.215*sat(dot(N,normalize(vec3(-.42,.64,.77))))+.082*N.y);
  color+=vec3(.099,.093,.161)*fres;
 #ifndef FIXTURE
 }else if(m==22&&world.z<128.){
  float film=floor((world.x-416.)/30.8);
  float h=st.y;
  vec2 q=(st-.5)*vec2(8.,1.);
  vec3 a=vec3(.076,.061,.218),b=vec3(.998,.398,.264);
  if(film>.5){a=vec3(.009,.056,.161);b=vec3(.111,.597,.773);}
  if(film>1.5){a=vec3(.015,.487,.585);b=vec3(.035,.04,.138);}
  if(film>2.5){a=vec3(.066,.026,.159);b=vec3(.334,.081,.444);}
  color=mix(a,b,smoothstep(.04,1.026,h));
  if(film<.5){
   float d=length(q-vec2(-.544,.02));
   color+=vec3(.842,.362,.119)*exp(-d*3.21);
   color=mix(color,vec3(1.,.764,.424),1.-smoothstep(.167,.169,d));
   color+=vec3(.199,.079,.12)*smoothstep(.61,.85,noise(q*vec2(4.,31.)+vec2(clock*.042,.003)));
  }else if(film<1.5){
   for(int i=0;i<3;i++){
    float k=float(i),v=.16*sin(3.7*q.x+clock*.274+k*.817)+.045*cos(q.x*8.1-k+clock*.311);
    float d=.14+q.y+v;
    vec3 glow=mix(vec3(.074,.528,.312),vec3(.174,.172,.498),k*.5);
    color+=glow*exp(-abs(d)*(d>0.?24.:5.2))*(.72+.45*noise(q*vec2(123.,2.)+vec2(clock*.65,.24)));
   }
  }else if(film<2.5){
   vec2 u=vec2((q.x+.44)*16./(h+1.)+clock*.11,h);
   color+=vec3(.054,.201,.14)*smoothstep(.374,.961,noise(u))*pow(1.-h,1.43);
  }else{
   vec2 u=mat2(.87,.49,-.49,.87)*q;
   color+=vec3(.376,.095,.11)*smoothstep(.18,.873,noise(u*6.+clock*.039))*exp(-abs(u.y)*3.11);
  }
  vec2 stars=q*vec2(91.,91.);
  float twinkle=hash(floor(stars));
  color+=vec3(.831,.949,1.)*step(.991,twinkle)*peak((fract(stars)-.5)*5.6)*(.71+.29*sin(twinkle*2395.+clock*2.2));
 }else if(m==22&&world.z>175.3&&(world.x<484.9||world.x>506.2)){
  vec2 q=(st-.5)*vec2(8.,1.);
  color=vec3(.042,.056,.155);
  for(int j=0;j<5;j++){
   float k=float(j),x=q.x*.686+clock*.184+k*.233,d=q.y+.264*sin(2.*x)+.095*sin(x*7.26);
   vec3 b=mix(paint.rgb,vec3(1.,.49,.397),k*.21);
   color+=b*(.027/(.024+abs(d)))*(.729+.23*cos(24.*d+x+clock));
  }
  color*=.91+.09*cos(world.y*149.+clock*4.)*(1.-smoothstep(.009,.021,fwidth(world.y)));
 }else if(m==22){
  vec2 q=st-.5;
  q.x*=8.;
  float t=clock*.383+floor((world.x-415.)/30.8)*.65;
  q.x+=cos(t*.88)*.172;
  float r=length(q);
  float a=atan(q.y,q.x);
  vec3 cool=vec3(.055,.037,.19);
  float fn= .327 + .034*sin(6.*a+t) +.023*cos(2.*a-3.*t) +.011*sin(14.*a+5.*t);
  float wave=1.-smoothstep(.0,.169,abs(r-fn));
  color=mix(cool,paint.rgb,exp(-r*2.)*.836+wave*.25);
  color+=vec3(1.,.84,.65)*(.025/(.014+abs(r-fn)))*.84;
  color+=vec3(.18,.063,.19)*(.61+.59*sin((r-fn)*44.+a*3.-t*7.));
  for(int i=0;i<5;i++){
   float k=float(i);
   vec2 u=q-vec2(cos(t*1.44+k*1.55),sin(t*1.44+k*1.55))*(.24+.061*k);
   color+=paint.rgb*.04/(.016+length(u));
  }
  color=mix(color,cool*(.9+r*6.),1.-smoothstep(.183,.188,r));
  float star=smoothstep(.64,.67,max(abs(q.x),abs(q.y))) * step(.998,hash(floor(q*140.)));
  color+=vec3(star);
  color*=.92+.08*cos(world.y*149.+clock*6.);
 #endif
 }else if(m==31||m==32){
  color=m==31?c*1.58:c*(1.113+fres*.332)+vec3(.243,.191,.109)*spec;
 }else if(m==17&&world.x<70.){
  float wave=noise(xz*8.-clock*.82);
  vec3 shimmer=vec3(.158,.618,.706)*pow(abs(sin(wave*2.8)),5.);
  float radial=length(xz-vec2(60.871,199.248));
  color=c*.801+vec3(.6,.78,.662)*(.085+fres*.52)+shimmer*.119;
  color+=vec3(.112,.264,.184)*pow(abs(sin(radial*16.96-5.06*clock+.6*wave)),6.);
  if(h>.601)color=c*(.819+fres*.431+.19*sin(radial*47.+clock*85.4))+.095;
 }else if(m==17){
  vec2 p=uv*2.6;float j=noise(p+clock*.39)+noise(p*.55-clock*.21);
  color=c*1.1+vec3(.02,.31,.42)*pow(abs(sin(j*3.2)),7.);
 }else if(m==15&&pass<.5&&abs(N.y)<.211&&silverCount>0){
  for(int i=0;i<4;i++){
   if(i>=silverCount)break;
   vec4 panel=silverRect[i];
   vec3 delta=world-silverPos[i].xyz;
   if(abs(dot(vec2(panel.y,-panel.x),delta.xz))>.0059)continue;
   vec2 coords=vec2(dot(panel.xy,delta.xz),delta.y)*panel.zw+.5;
   if(any(greaterThan(abs(coords-.5),vec2(.501))))continue;
   vec2 border=.5/(silverUV[i].zw*vec2(textureSize(silver,0)));
   vec2 f=clamp(coords,border,1.-border)*silverUV[i].zw+silverUV[i].xy;
   vec3 silvered=textureLod(silver,f,0.).rgb;
   color=mix(color,silvered*vec3(.859,.886,.891)+.03,silverPos[i].w*.935);
   break;
  }
 }else if(m==15&&abs(h-4.308)<.022&&N.y<-.82){
  vec4 pr=skyward*vec4(world,1.);
  vec2 f=pr.xy/pr.w*.5+.5;
  if(pass<.5&&roofStrength>.001){
   vec3 mir=textureLod(roofTex,f,.845).rgb;
   float edge=smoothstep(.0,.019,min(min(f.x,f.y),min(1.-f.x,1.-f.y)));
   color=mix(color,mir*vec3(.848,.751,.69)+.033,edge*roofStrength*.929);
  }
  color*=1.-seam(xz/vec2(2.862,3.021),.003)*.772;
 #endif
 }else if(m==1||m==4||m==5){color+=spec*.038+fres*.031;}
 #endif
 if(!closed && inSea>.0 && m!=3 && m!=6 && m!=21){
  vec2 a=xz+world.y*vec2(.3,.8);
  float z=noise(a*.679+clock*.24)+noise(a*1.29-clock*.14)*.4;
  float g=pow(1.-abs(sin(z*6.+a.x*1.622)),4.);
  color+=vec3(.011,.126,.178)*g*inSea;
  if(m==23||m==24)color+=c*(.31+g*.26)+vec3(.013,.032,.083);
  if(m==25)color=c*(.89+.29*sin(clock*1.8+world.x+world.y));
 }
 if(!closed&&inLib>.0&&m!=3&&m!=21){
  float radiance=pow(max(0.,1.-length(world-ap)/11.),2.);
  color+=vec3(.197,.132,.057)*radiance*(1.+festival);
  float bleachers=exp(-abs(h-5.27)*.443);
  float wash=peak(vec2(max(0.,16.-abs(xz.x-184.)),max(0.,min(144.-xz.y,xz.y-171.)))*.235);
  color+=vec3(.118,.082,.021)*bleachers*wash;
  color+=vec3(.048,.032,.016)*inLib;
 }
 float speed=1.-smoothstep(.0,3.2,length(world-focus));
 color+=vec3(.088,.138,.17)*speed*speed;
 float fog=1.-exp(-.000033*dist*dist);
 if(closed){
  vec3 farLight=mix(mix(mix(vec3(.138,.221,.24),vec3(.206,.217,.351),inLib),vec3(.192,.148,.268),inCinema),vec3(.036,.198,.28),inSea);
  color=mix(color,farLight,1.-exp(-dist*(.0041+.000165*dist)));
 }else color=mix(color,mix(mix(mix(vec3(.56,.51,.47),vec3(.058,.093,.184),plaza),vec3(.148,.112,.178),inCinema),vec3(.027,.20,.32),inSea),min(.88,fog+inSea*dist*.009));
 #if defined(SHELL) && defined(GLAZING)
 alpha*=meshFade;
 #endif
 // Light drops to black before the blind end. The walking lanes and
 // surrounding geometry use the same curve, including in reflections.
 #if defined(PASSAGE) || defined(GUEST)
  #ifdef PASSAGE
   float beyond=dot(mouth.xy-world.xz,mouth.zw);
  #else
   float beyond=linkDepth;
  #endif
  float remaining=1.-smoothstep(.12,5.2,beyond);
  color=mix(vec3(.0001,.00014,.0003),color,remaining*remaining);
 #endif
 gl_FragColor=vec4(color*lightGain,alpha);
}`,Wr=`
varying vec2 st;
void main(){gl_Position=vec4(position,1.);st=uv;}`,M0=`
varying vec2 st;
uniform vec2 delta;
uniform sampler2D base;
uniform float first,afterHours;
vec3 sample0(vec2 u){
 vec3 c=texture2D(base,u).rgb;
 return first<.5?c:c*smoothstep(.835-.48*afterHours,1.097-.32*afterHours,dot(c,vec3(.33,.49,.18)));
}
void main(){
 vec3 c=sample0(st)*.227027;
 c+=(sample0(st+delta*1.3846)+sample0(st-delta*1.3846))*.316216;
 c+=(sample0(st+delta*3.2308)+sample0(st-delta*3.2308))*.07027;
 gl_FragColor=vec4(c,1.);
}`,w0=`
varying vec2 st;
uniform vec2 pixel, extent;
uniform sampler2D depthSample;
${Vr}
float linearZ(vec2 u){return eyeMetres(textureLod(depthSample,u,0.).r);}
vec3 viewPoint(vec2 u){return vec3((u*2.-1.)*extent,-1.)*linearZ(u);}
float contact(){
 vec2 origin=(floor(st/pixel)+.5)*pixel;
 vec3 baseP=viewPoint(origin);
 float depth=-baseP.z;
 if(depth>46.)return 0.;
 vec2 w=vec2(pixel.x,0.),h=vec2(0.,pixel.y);
 vec3 a=viewPoint(origin+w)-baseP, b=baseP-viewPoint(origin-w);
 vec3 c=viewPoint(origin+h)-baseP, d=baseP-viewPoint(origin-h);
 vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
 float r=clamp(1.148/(extent.y*depth*pixel.y*2.),4.,170.);
 float spin=6.28318*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
 vec2 dir=vec2(sin(spin),cos(spin));
 mat2 rot=mat2(-.737368,.67549,-.67549,-.737368);
 float amount=0.;
 for (int i=0;i<20;i++){
  float f=(float(i)+.7)/20.;
  vec2 t=origin+round(dir*(1.6+r*f*f))*pixel;
  vec3 diff=viewPoint(t)-baseP;
  float distance2=dot(diff,diff);
  float azimuth=max(dot(n,diff)*inversesqrt(distance2+.00001)-.096,0.);
  amount+=azimuth*max(0.,1.-distance2*.69);
  dir=rot*dir;
 }
 return clamp(amount*.133,0.,.627)*(1.-smoothstep(18.,46.,depth));
}
void main(){
 float a=contact(),z=min(180.,linearZ(st))*1.39;
 gl_FragColor=vec4(a,floor(z)/255.,fract(z),1.);
}`,Kh=`
varying vec2 st;
uniform sampler2D base,bloom,glare,access,depthSample;
uniform float flash,warmth,glow,occlusion,afterHours;
#ifdef FILM
uniform sampler2D historyTex;
uniform float amount;
#endif
uniform vec2 pixel,extent,asize;
${Vr}
float linearZ(vec2 u){return eyeMetres(textureLod(depthSample,u,0.).r);}
${p0}
float softContact(float depth){
 if(depth>46.)return 0.;
 vec2 p=floor(st*asize)+.5;
 float z=depth*1.39,a=0.,w=0.;
 float inv=1./(.058+depth*.0055);
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
  vec2 q=p+vec2(float(i),float(j));
  vec2 delta=q-st*asize;
  vec3 v=textureLod(access,q/asize,0.).rgb;
  float dist=abs(dot(v.gb,vec2(255.,1.))-z)*inv;
  float val=exp(-dot(delta,delta)*.655)/(1.+dist*dist);
  a+=v.r*val;w+=val;
 }
 return a/(w+.04);
}
void main(){
 vec3 c=texture2D(base,st).rgb;
 vec3 b=texture2D(bloom,st).rgb;
 if(occlusion>.01)c*=1.-softContact(linearZ(st))*occlusion*(1.-.86*smoothstep(.78,1.,min(c.r,min(c.g,c.b))));
 vec3 haze=texture2D(glare,st).rgb;
 // Compress high, saturated lights without tinting the pale ceilings.
 float peak=max(c.x,max(c.y,c.z));
 if(peak>1.)c=mix(c,c/peak*.997,smoothstep(1.,1.38,peak)*.45);
 c=min(c,vec3(1.099,1.073,1.044));
 if(afterHours>.5){
  if(atmosphere>.5)c+=inScatter(min(48.,linearZ(st)));
  c+=b*vec3(.298,.369,.353)+haze*vec3(.265,.337,.46);
  c=max(vec3(0.),c-.031);
  c=c*(1.13-.203*min(c,vec3(1.)))+vec3(.012,.014,.028);
  vec2 v=st-.5;
  c*=1.047-dot(v,v)*.722;
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5;
  c+=.015*grain;
 }else{
 c+=(b*mix(vec3(.131,.138,.151),vec3(.319,.241,.147),warmth)+haze*mix(vec3(.065,.061,.058),vec3(.236,.199,.11),warmth))*glow;
 c=(c-.47)*1.071+.461;
 c-=.046*pow(clamp((c-.81)*4.,0.,1.),vec3(2.));
 c+=vec3(-.006,.002,.016)*(1.-c);
 vec2 uv=st-.5;
 c*=1.021-dot(uv,uv)*.31;
 c+=.004*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5);
 }
 #ifdef FILM
 vec3 developed=max(c,vec3(0.));
 vec3 accumulated=developed*developed;
 if(amount<1.)accumulated=mix(texture2D(historyTex,st).rgb,accumulated,amount);
 gl_FragColor=vec4(accumulated,1.);
 #else
 gl_FragColor=vec4(mix(c,vec3(1.),flash),1.);
 #endif
}`;var oe=s=>({value:s}),T0=new Set(["Starfield Library","Winter light festival","Crane pavilion"]),x2=s=>T0.has(s.split(":",1)[0]),go=ji.smoothstep;function S0(s){return new un(new Float32Array([1,1,1]),3,!1,s).setUsage(sn)}function Zd(s,t,e,i=1){let n=s.instanceColor,r=n.array;r[0]===t&&r[1]===e&&r[2]===i||(n.setXYZ(0,t,e,i),n.needsUpdate=!0)}async function A0(s){let t=u0(s),e=w=>d0(w,t),i=new Ja;async function n(w){let S=await i.loadAsync(vs(w));return S.flipY=!1,S.anisotropy=4,S}let[r,a,o,l,h,c,u,d,f,p]=await Promise.all([e("scene.bin").then(w=>JSON.parse(new TextDecoder().decode(w))),e("mall.bin"),n("signs.png"),n("decor.jpg"),n("shade.png"),e("light.bin"),e("night.bin"),e("sky.bin"),e("footfall.bin").then(w=>JSON.parse(new TextDecoder().decode(w))),new Promise((w,S)=>{let y=new Image;y.onload=()=>w(y),y.onerror=S,y.src=vs("nav.png")})]);s("Focusing lights\u2026",58);let v=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});v.canvas.width=p.width,v.canvas.height=p.height,v.drawImage(p,0,0);let m=v.getImageData(0,0,p.width,p.height).data,g=new Uint8Array(p.width*p.height);for(let w=0;w<g.length;w++)g[w]=m[w*4];v.canvas.width=v.canvas.height=0,m=null;let x=new en(new Uint8Array(c),3726,3120,Ei,$e);x.minFilter=Ve,x.magFilter=Ve,x.needsUpdate=!0;let _=new en(new Uint8Array(u),3726,3120,Ei,$e);_.minFilter=Ve,_.magFilter=Ve,_.needsUpdate=!0;let b=new en(new Uint8Array(d),2048,2048,nn,$e);return b.needsUpdate=!0,{meta:r,data:a,signs:o,decor:l,shade:h,field:g,navImage:p,radiance:x,lightsOut:_,zenith:b,footfall:f}}var Jh=class{constructor(t,e,i=2){let{meta:n,data:r,signs:a,decor:o,shade:l}=e;this.assets=e;let h={antialias:!1,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:!1},c=t.getContext("webgl2",h);if(!c)throw Error("WebGL 2 is unavailable");let u=!!c.getExtension("EXT_clip_control"),d=this.renderer=new Uh({canvas:t,context:c,...h,reversedDepthBuffer:u});this.depthType=u?Ti:Zi;let f=c.getInternalformatParameter(c.RENDERBUFFER,u?c.DEPTH_COMPONENT32F:c.DEPTH_COMPONENT24,c.SAMPLES);this.samples=f?.includes(4)?4:f?.includes(2)?2:0,d.setClearColor(2762537,1),d.autoClear=!0,d.info.autoReset=!1;let p=this.scene=new ki,v=this.cam=new Ue(70,1,.042,142);v.rotation.order="YXZ",this.other=new Ue(70,1,.05,115),this.other.layers.set(1);for(let D of[v,this.other])D._reversedDepth=u,D.updateProjectionMatrix();this.ceiling=new De(1,1,{depthTexture:new Si(1,1,this.depthType),generateMipmaps:!0,minFilter:no});let m=this.uni={guide:oe(a),deco:oe(o),lightfield:oe(l),gi:oe(e.radiance),zenith:oe(e.zenith),afterHours:oe(0),roofTex:oe(null),roofStrength:oe(0),skyward:oe(new le),pass:oe(0),clock:oe(0),treadPhase:oe(0),festival:oe(0),focus:oe(new k(-100,-100,-100)),lightGain:oe(1)};m.cabPortal=oe(new ge),m.cabWidth=oe(0),this.floors=new qh(this);let g=(D={},Y=!1)=>new be({defines:D,uniforms:m,vertexShader:Zn,fragmentShader:Hr,side:Ie,transparent:Y,depthWrite:!Y,forceSinglePass:!0});m.viewer=oe(v.position);let x=(D,Y={})=>{let V=g({SHELL:1,...Y},!!Y.GLAZING);return V.uniforms=Object.assign(Object.create(m),{drawLimits:oe(D)}),V},_=this.ranges={walls:new ge,glass:new ge,ground:new ge,gallery:new ge(125,125,14,14),skyline:new ge(193,193,16,16)},b=this.solid=x(_.walls),w=this.glass=x(_.glass,{GLAZING:1}),S=this.ground=x(_.ground,{GROUND:1}),y=this.fixture=g({FIXTURE:1}),M=[x(_.gallery),x(_.gallery,{GLAZING:1}),x(_.gallery,{GROUND:1})],N=n.passages.map(([D,Y,V,H])=>{let j=x(_.walls,{PASSAGE:1});return j.uniforms.mouth=oe(new ge(D,Y,V,H)),j}),E=[x(_.skyline),x(_.skyline,{GLAZING:1})];this.objects=[],this.wildlife=[],this.conveyors=[],this.moveMat=new le;function C(D,Y,V,H,j){let ct=new He,K=new Uint16Array(r,V,D*3),R=new Float32Array(3*D);for(let pt=0;pt<D*3;pt++)R[pt]=K[pt]*j+H[pt%3];ct.setAttribute("position",new Mi(R,3)),ct.setAttribute("pigment",new Mi(new Uint8Array(r,V+6*D,D*4),4,!0)),ct.setAttribute("uv",new Mi(new Uint16Array(r,V+10*D,D*2),2,!0));let lt=V+D*14,Q=D<65535?new Uint16Array(r,lt,3*Y):lt%4?new Uint32Array(r.slice(lt,lt+12*Y)):new Uint32Array(r,lt,3*Y);return ct.setIndex(new Mi(Q,1)),ct.computeBoundingSphere(),ct}let L=this.shared=new Map,U=new Map;for(let[D,Y,...V]of n.index){let H=C(...V);if(Y){(D.includes("Guest")||D.startsWith("Cut \u2022 ")||D.startsWith("Gear \u2022 ")||D.startsWith("Rig \u2022 Toy ")||D.startsWith("Rig \u2022 Keepsake ")||D.startsWith("Treat \u2022 "))&&H.computeVertexNormals(),L.set(D,H);continue}let j=D.includes(":Glass"),ct=D.includes(":Ground"),K=D.startsWith("Teheran-ro")||D.startsWith("Samseong street"),R=x2(D),lt=/^Passage (\d+):/.exec(D),Q=lt?N[+lt[1]]:R?M[j?1:ct?2:0]:K?E[j?1:0]:j?w:ct?S:b,pt=new Bt(H,Q);pt.name=D,pt.layers.enable(ct?2:1),ct&&this.floors.register(pt),pt.matrixWorldAutoUpdate=pt.matrixAutoUpdate=!1,p.add(pt),this.objects.push([pt,H.boundingSphere,Q.uniforms.drawLimits.value,R?6:ct?0:K?4:1])}let P=new le,B=new k;this.boundary=new Yh(this),this.silver=new jh(this),this.devices=new Map;for(let[D,Y,V,H,j,ct,K,R]of n.instances){if(D.startsWith("Rig \u2022 ")){let pt=D.slice(6),et=new Bt(L.get(D),pt==="Glass slider"?w:b);et.name=pt,et.layers.enable(1),et.rotation.order="YXZ",et.position.set(Y,H,V),et.rotation.y=-Math.atan2(ct,j),Array.isArray(K)?et.scale.set(...K):et.scale.setScalar(K),this.devices.has(pt)||this.devices.set(pt,[]),this.devices.get(pt).push(et),p.add(et);continue}let lt=T0.has(R),Q=D+"_"+(Y/18|0)+"_"+(V/18|0)+(lt?"_gallery":"");U.has(Q)||U.set(Q,[D,[],lt]),U.get(Q)[1].push([Y,V,H,j,ct,K])}for(let[D,Y,V]of U.values()){let H=new fi(L.get(D),y,Y.length);H.name=D,H.instanceColor=S0(Y.length),H.userData.dayOnly=D.startsWith("Garden \u2022 Flutter")||D==="Garden \u2022 Spray";for(let K=0;K<Y.length;K++){let[R,lt,Q,pt,et,dt]=Y[K];P.makeRotationY(-Math.atan2(et,pt)),Array.isArray(dt)?B.set(...dt):B.setScalar(dt),P.scale(B).setPosition(R,Q,lt),H.setMatrixAt(K,P)}if(H.matrixWorldAutoUpdate=H.matrixAutoUpdate=!1,H.computeBoundingSphere(),D.startsWith("Nigiri \u2022 ")){let K=Y[0],R=n.sushi.find(([Zt,ee])=>Math.hypot(K[0]-Zt,K[1]-ee)<5),[lt,Q,pt,et,dt,ie]=R;H.boundingSphere.center.set(lt,K[2],Q),H.boundingSphere.radius=dt+ie+.175,H.instanceMatrix.setUsage(sn);let Ut=Y.map(([Zt,ee])=>{let J=(Zt-lt)*pt+(ee-Q)*et,$=(Zt-lt)*et-(ee-Q)*pt,nt=$<0&&$<-dt;return $>dt||$<-dt?(nt?4*dt+Math.PI*ie:2*dt)+ie*Math.atan2(Math.abs($)-dt,J*(nt?-1:1)):J>=0?$+dt:3*dt+Math.PI*ie-$});this.conveyors.push({obj:H,loop:R,offsets:Ut})}if(D==="Manta"||D.startsWith("Swimmer")){let K=D==="Swimmer0"||D==="Manta";H.boundingSphere.radius+=K?6:2.2,H.instanceMatrix.setUsage(sn),this.wildlife.push({obj:H,big:K,poses:Y})}p.add(H);let j=/Row|Bough|shelf |quilt|festoon|Golden rail|Golden Fir|Snow net/.test(D);if(V){H.userData.gallery=!0,/Row|shelf |Snow net|Bough|quilt|festoon/.test(D)||H.layers.enable(1),this.objects.push([H,H.boundingSphere,111,6]);continue}let ct=L.get("Distance \u2022 "+D);if(ct){let K=new fi(ct,y,H.count);K.name=D+" \u2022 transition",K.instanceMatrix=H.instanceMatrix,K.instanceColor=S0(H.count),K.layers=H.layers,K.visible=!1,K.matrixWorldAutoUpdate=K.matrixAutoUpdate=!1,K.computeBoundingSphere(),H.boundingSphere.union(K.boundingSphere),H.add(K),H.lod={second:K,tiers:[H.geometry,ct],tier:D.startsWith("book")?7.5:D==="Golden Fir"?15:9.5}}(!j||ct)&&H.layers.enable(1),this.objects.push([H,H.boundingSphere,j?43:51,ct?5:j?2:3])}this.sight=new $h(this),this.thresholds=n.sliders.map(([D,Y],V)=>({x:D,z:Y,gap:0,drive:0,leaves:["Glass slider","Door slider"].flatMap(H=>this.devices.get(H).slice(V*2,V*2+2).map((j,ct)=>({obj:j,at:j.position.clone(),side:ct?1:-1})))})),this.screen=new ki,this.ortho=new ds(-1,1,1,-1,0,1),this.quad=new Bt(new Fs(2,2)),this.quad.frustumCulled=!1,this.screen.add(this.quad);let W=(D,Y)=>new be({uniforms:Y,vertexShader:Wr,fragmentShader:D,depthWrite:!1,depthTest:!1});this.peek=new De(1,1,{depthBuffer:!1}),this.measure=W(`${Vr}
uniform sampler2D zbuf;uniform vec2 at;
   void main(){float z=textureLod(zbuf,at,0.).r;
   float d=eyeMetres(z);
   gl_FragColor=vec4(floor(d)/255.,fract(d),0.,1.);}`,{zbuf:oe(null),at:oe(new _t)}),this.blurring=W(M0,{afterHours:m.afterHours,base:oe(null),delta:oe(new _t),first:oe(0)}),this.ambient=W(w0,{depthSample:oe(null),pixel:oe(new _t),extent:oe(new _t)}),this.access=new De(1,1,{depthBuffer:!1,minFilter:Ge,magFilter:Ge}),this.hazePass=W(f0(Vr),{depthSample:oe(null),eye:oe(this.cam.position),orient:oe(new re),extent:oe(new _t),gi:m.gi,zenith:m.zenith,steps:oe(0)}),this.mist=new De(1,1,{depthBuffer:!1,minFilter:Ge,magFilter:Ge}),this.finish=W(Kh,{mist:oe(null),atmosphere:oe(0),afterHours:m.afterHours,access:oe(this.access.texture),asize:oe(new _t),glare:oe(null),base:oe(null),bloom:oe(null),flash:oe(0),warmth:oe(1),glow:oe(1),pixel:oe(new _t),extent:oe(new _t),depthSample:oe(null),occlusion:oe(1)}),this.hdr=c.getExtension("EXT_color_buffer_float")&&c.getInternalformatParameter(c.RENDERBUFFER,c.RGBA16F,c.SAMPLES)?.includes(4),this.b1=new De(1,1,{depthBuffer:!1,type:this.hdr?Ai:$e}),this.b2=this.b1.clone(),this.b3=this.b1.clone(),this.b4=this.b1.clone(),this.quality=i,this.resize(),this.dir=new k,this.look=new k,this.frame=0}async prepare(t){let e=this.renderer,i=new ki,n=new Set,r=this.assets;this.scene.traverse(c=>{let u=c.material;!c.isMesh||u?.vertexShader!==Zn&&c!==this.boundary.sign||n.has(u)||(n.add(u),i.add(c.isInstancedMesh?new fi(c.geometry,u,1):new Bt(c.geometry,u)))});for(let c of[this.blurring,...this.quality?[this.ambient,this.hazePass]:[]])i.add(new Bt(this.quad.geometry,c));let a=e.getRenderTarget(),o;try{e.setRenderTarget(this.b1),o=e.compileAsync(i,this.cam,this.scene)}finally{e.setRenderTarget(a)}let l=e.compileAsync(new Bt(this.quad.geometry,this.finish),this.ortho,this.screen),h=[r.signs,r.decor,r.shade,r.radiance,r.zenith];this.quality>=2&&h.push(r.lightsOut);for(let c of h)e.initTexture(c),await new Promise(u=>requestAnimationFrame(u));t("Lighting the stars\u2026",87),await Promise.all([o,l]),t("Opening the doors\u2026",96)}resize(t=!1){let e=this.quality,i=Math.max(1,innerWidth),n=Math.max(1,innerHeight),r=Math.max(i,n),a=[1.26,1.98,3.46,6.4][e]*1e6,o=[1280,1660,2130,3200][e],l=Math.min([.79,1,1.4,2][e],devicePixelRatio*(e===3?1.5:1),o/r),h=a;t&&(l=Math.max(l,[1280,1600,2304,3200][e]/r),h=[1.4,2.15,4.12,6.4][e]*1e6),l=Math.min(l,Math.sqrt(h/(i*n)),this.renderer.capabilities.maxTextureSize/r);let c=Math.max(32,Math.round(i*l)),u=Math.max(32,Math.round(n*l));if(this.cam.aspect=i/n,this.cam.updateProjectionMatrix(),this.printing=t,this.sizeQuality===e&&this.target?.width===c&&this.target?.height===u)return;this.sizeQuality=e,this.renderer.setSize(c,u,!1),this.target&&this.target.dispose(),this.target=new De(c,u,{samples:e>=2?this.samples:0,type:this.hdr&&e>=2?Ai:$e,depthTexture:new Si(c,u,this.depthType)}),this.finish.uniforms.depthSample.value=this.target.depthTexture,this.finish.uniforms.pixel.value.set(1/c,1/u),this.finish.uniforms.occlusion.value=e>=1?1.04:0,this.hazePass.uniforms.depthSample.value=this.target.depthTexture;let d=Math.min([.12,.183,.28,.382][e],752/Math.max(c,u));this.mist.setSize(Math.round(c*d),Math.round(u*d)),this.ambient.uniforms.depthSample.value=this.target.depthTexture,this.ambient.uniforms.pixel.value.set(1/c,1/u);let f=[.1,.5,.667,.85][e];this.access.setSize(Math.round(c*f),Math.round(u*f)),this.finish.uniforms.asize.value.set(this.access.width,this.access.height);let p=[.259,.369,.606,.844][e];this.floors.resize(c,u,p),this.ceiling.setSize(Math.round(c*p*.901),Math.round(u*p*.901)),this.b1.setSize(c>>2,u>>2),this.b2.setSize(c>>2,u>>2),this.b3.setSize(c>>3,u>>3),this.b4.setSize(c>>3,u>>3)}view(t){let e=typeof t=="number"?this.assets.meta.views[t]:this.assets.meta.views.find(i=>i[0]===t);this.cam.position.set(...e[1]),this.cam.lookAt(...e[2])}depthAt(t){let e=this.renderer,i=this.target.depthTexture,n=new Uint8Array(4);return this.measure.uniforms.zbuf.value=i,this.measure.uniforms.at.value.set(t.x*.5+.5,t.y*.5+.5),this.quad.material=this.measure,e.setRenderTarget(this.peek),e.render(this.screen,this.ortho),e.readRenderTargetPixels(this.peek,0,0,1,1,n),e.setRenderTarget(null),n[0]+n[1]/255}doors(t,e){let i=Math.min(.11,Math.max(0,t-(this.previous??t)));this.previous=t;for(let n of this.thresholds){let r=function(l,h){let c=l.x-n.x,u=l.z-n.z;return Math.abs(u-c)*.7071<h&&Math.abs(c+u)*.7071<2.38},a=r(e,4.53);if(!a&&this.visitors?.g.opts.visitors){for(let l of this.visitors.near)if(r(l,2.188)){a=!0;break}}a&&(n.drive=t+.696),n.gap=Math.min(1,Math.max(0,n.gap+i*(n.drive>t?3.19:-1.064))),r(e,1.12)&&(n.gap=1);let o=1.828*Math.SQRT1_2*n.gap*n.gap*(3-2*n.gap);for(let{obj:l,at:h,side:c}of n.leaves)l.position.set(h.x+c*o,0,h.z+c*o)}}draw(t,e=0,i=!1){i!==this.printing&&this.resize(i);let{renderer:n,scene:r,cam:a,other:o,uni:l,quality:h}=this,c=this.liminal===!0;l.afterHours.value=c?1:0,l.gi.value=c?this.assets.lightsOut:this.assets.radiance,n.info.reset();let u=a.position;if(l.clock.value=t,u.x<107&&u.z<293&&u.z>22&&v0(this.devices,c?0:t,this.local),u.x>345&&u.z<244){for(let C of this.devices.get("Ceiling fan")||[])C.rotation.y=(c?0:t)*.8+C.position.x;if(u.z<195){let C=c?0:this.filmTime??t,L=V=>this.devices.get(V)[0],U=L("Seoul train"),P=L("Snow drift"),B=L("Blue whale");U.position.x=431.4+8.5*Math.sin(C*.218),P.position.y=.746*Math.cos(C*.824),P.position.x=462.2+Math.sin(C*.93)*.472,B.position.set(493+6.06*Math.cos(C*.265),.871+.748*Math.sin(C*.43),119.944+.547*Math.sin(C*.265)),B.rotation.y=-1.571+1.545*Math.tanh(3.51*Math.sin(C*.265)),B.rotation.z=Math.sin(C*.94)*.109;let W=L("Saturn"),D=L("Moon"),Y=L("Satellite");W.rotation.set(.406,C*.093,.379,"ZXY"),D.position.set(528.534+4.626*Math.cos(C*.613),1.287+1.568*Math.cos(C*.613)+.704*Math.sin(C*.613),120.428+1.372*Math.sin(C*.613)),D.rotation.y=C*.454,Y.position.y=.823+Math.sin(C*.63)*1.482,Y.rotation.z=C*.269}}a.updateMatrixWorld(),a.getWorldDirection(this.dir);for(let{obj:C,loop:L,offsets:U}of this.conveyors){let[P,B,W,D,Y,V,H]=L;if(Math.abs(u.x-P)+Math.abs(u.z-B)>39)continue;let j=2*Y,ct=Math.PI*V;for(let K=0;K<U.length;K++){let R=(U[K]+(c?0:t)*.218)%(2*(j+ct)),lt=R<j+ct?1:-1;lt<0&&(R-=j+ct);let Q=Math.min(Y,R-Y)*lt,pt=Math.max(0,R-j)/V,et=Math.cos(pt)*lt,dt=Math.sin(pt)*lt,ie=W*et+D*dt,Ut=D*et-W*dt;C.setMatrixAt(K,this.moveMat.makeRotationY(Math.atan2(ie,Ut)).setPosition(P+D*Q+ie*V,H,B-W*Q+Ut*V))}C.instanceMatrix.needsUpdate=!0}if(u.x>491&&u.z<212)for(let{obj:C,big:L,poses:U}of this.wildlife){for(let P=0;P<U.length;P++){let[B,W,D,Y,V,H]=U[P],j=P*1.98+B*.223+W*1.163+t*(L?.231+.016*Math.sin(B):.541+.11*Math.cos(W)),ct=L?B>555&&B<564?4.93:2.18:1.31,K=L?W>149||W<136?2.69:4.31:1.17,R=Math.sin(B*47)<0?1:-1,lt=Math.cos(j),Q=Math.sin(j),pt=this.moveMat.makeRotationY(-Math.atan2(K*lt*R,-ct*Q));pt.scale(this.look.setScalar(H)).setPosition(B+ct*lt,D+Math.sin(j*1.6)*.227,W+R*K*Q),C.setMatrixAt(P,pt)}C.instanceMatrix.needsUpdate=!0}let d=[.63,.83,1,1.25][h],{walls:f,glass:p,ground:v}=this.ranges;f.set(98*d+5,46*d+4,12,9),p.set(45*d+5,45*d+4,10,9),v.set(f.x,f.x,12,12);let m=21*d+2.5,g=[0,3.7,10.2,17][h]+(h?2:0),x=ji.clamp(.6745/Math.tan(a.fov*Math.PI/360),.86,2.5),_=[.18,.57,1.1,2.47][h]*x,b=this.sight.active;b.length=0;for(let C=0;C<this.objects.length;C++){let[L,U,P,B,W]=this.objects[C],D=U.center.distanceTo(u)-U.radius,Y=L.isInstancedMesh?B===6?P:P*d:P.x;if(L.visible=D<Y&&!(c&&L.userData.dayOnly),!!L.visible)if(W&&b.push(W),B===5){let{tier:V,tiers:H,second:j}=L.lod,ct=V*_,K=Math.max(1.24,ct*.21),R=go(D,ct-K,ct+K),lt=go(Y-D,0,6);L.geometry=H[R===1?1:0],j.visible=R>0&&R<1;let Q=go(g-D,0,4);Zd(L,lt,R===1?1:1-R,Q),j.visible&&Zd(j,lt,-R,Q),Q>0?L.layers.enable(1):L.layers.disable(1)}else if(L.isInstancedMesh){let V=B===3?go(m-D,0,5):1;Zd(L,go(Y-D,0,B===6?14:6),1,V),B===3&&(V>0?L.layers.enable(1):L.layers.disable(1))}else B===1&&(D<P.y?L.layers.enable(1):L.layers.disable(1))}this.floors.survey(),this.sight.survey(),this.silver.survey(),this.visitors?.update(t),this.boundary.update(this.visitors?.g,i),u.x<155&&u.z>195&&this.doors(t,u),n.setClearColor(c?1384747:u.x<155&&u.z>195?2438481:2762537,1),l.roofTex.value=null,this.silver.draw();let w=Math.min(Math.hypot(u.x-Math.min(393,Math.max(331,u.x)),u.z-97.44),Math.hypot(u.x-354.8,u.z-Math.min(149,Math.max(97,u.z)))),S=[15,24,34,42][h];l.roofStrength.value=Math.min(1,Math.max(0,(S-w)*.153)),l.roofStrength.value>0&&u.y<4.397?(l.skyward.value.copy(this.floors.reflect(4.308)),o.layers.enable(2),l.pass.value=2,n.setRenderTarget(this.ceiling),this.sight.roof.setFromProjectionMatrix(l.skyward.value,o.coordinateSystem,o.reversedDepth),this.sight.draw(o,this.sight.roof,-1/0,4.31),o.layers.disable(2),l.roofTex.value=this.ceiling.texture):l.roofStrength.value=0,this.floors.draw(),c?n.setClearColor(1714487):u.x>128&&u.x<406&&n.setClearColor(11773596),n.setRenderTarget(this.target),this.sight.draw(a,this.floors.view);let y=this.blurring;this.quad.material=y,y.uniforms.base.value=this.target.texture,y.uniforms.first.value=1,y.uniforms.delta.value.set(1.28/this.b1.width,0),n.setRenderTarget(this.b1),n.render(this.screen,this.ortho),y.uniforms.base.value=this.b1.texture,y.uniforms.first.value=0,y.uniforms.delta.value.set(0,1.28/this.b1.height),n.setRenderTarget(this.b2),n.render(this.screen,this.ortho),y.uniforms.base.value=this.b2.texture,y.uniforms.delta.value.set(1.95/this.b3.width,0),n.setRenderTarget(this.b3),n.render(this.screen,this.ortho),y.uniforms.base.value=this.b3.texture,y.uniforms.delta.value.set(0,1.95/this.b3.height),n.setRenderTarget(this.b4),n.render(this.screen,this.ortho);let M=this.finish,N=Math.tan(a.fov*Math.PI/360),E=c&&h>0;if(E){let C=this.hazePass.uniforms;C.extent.value.set(N*a.aspect,N),C.orient.value.setFromMatrix4(a.matrixWorld),C.steps.value=[0,16,28,44][h],this.quad.material=this.hazePass,n.setRenderTarget(this.mist),n.render(this.screen,this.ortho)}M.uniforms.mist.value=E?this.mist.texture:null,M.uniforms.atmosphere.value=E?1:0,M.uniforms.glare.value=this.b4.texture,h>0&&(this.ambient.uniforms.extent.value.set(N*a.aspect,N),this.quad.material=this.ambient,n.setRenderTarget(this.access),n.render(this.screen,this.ortho)),M.uniforms.extent.value.set(N*a.aspect,N),M.uniforms.base.value=this.target.texture,M.uniforms.bloom.value=this.b2.texture,M.uniforms.flash.value=e,M.uniforms.warmth.value=Math.max(0,1-Math.hypot(u.x-184,u.z-157)/27),this.film?this.film.finish():(this.quad.material=M,n.setRenderTarget(null),n.render(this.screen,this.ortho)),this.frame++}};var jd=s=>s*s*(3-2*s),E0=(s,t)=>Math.floor(s/3)*256+Math.floor(t/3),y2={counter:-.25,library:-.226,table:-.24,booth:-.245,sofa:0,bench:.016},Qh=class{constructor(t){this.g=t,this.rows=new Map,this.byName=new Map;for(let[e,i,n,r,a,o,l]of t.assets.footfall.seats){let h=e+"/"+i+"/"+a,c={x:e,z:i,h:n,yaw:r,l:a,type:o,room:l,id:h,pitch:y2[o]||0};if(o==="cinema"){let d=431.4+30.8*Math.round((e-431.4)/30.8);c.yaw=Math.atan2(e-d,i-118.45),c.pitch=Math.atan2(.2-n,Math.hypot(e-d,i-118.45))}let u=E0(e,i);this.rows.has(u)||this.rows.set(u,[]),this.rows.get(u).push(c),this.byName.set(h,c)}this.clear()}clear(){this.seat=this.nearest=this.turn=null,this.sitting=!1,this.progress=0}get bookmark(){return this.sitting?this.seat.id:void 0}restore(t){let e=this.byName.get(t),i=this.g.player;!e||e.l!==i.l||Math.hypot(e.x-i.x,e.z-i.z)>1.56||(this.seat=e,this.progress=1,this.sitting=!0)}detect(){let t=this.g,e=t.player;if(this.nearest=null,this.seat||e.l>1||e.v>2.58||t.mode==="rush"||t.journey.strolling)return;let i=100,n=E0(e.x,e.z),r=-Math.sin(e.yaw),a=-Math.cos(e.yaw),o=t.venue?.id||"";for(let l=-256;l<=256;l+=256)for(let h=-1;h<=1;h++){let c=this.rows.get(n+l+h);if(c)for(let u of c){if(u.l!==e.l||u.room!==o||Math.abs(u.h-e.y-1.245)>.356)continue;let d=u.x-e.x,f=u.z-e.z,p=Math.hypot(d,f);if(p>(u.type==="cinema"?1.51:1.35))continue;let v=(r*d+a*f)/Math.max(.01,p);if(v<-.06)continue;let m=p*(1.34-.48*v);m<i&&(this.nearest=u,i=m)}}}toggle(){let t=this.g,e=t.player;if(t.page||t.fair.active||t.mode==="rush"||t.cut||t.develop||t.shutter)return;if(this.sitting){this.rise();return}this.detect();let i=this.nearest;i&&(this.seat=i,this.sitting=!0,this.turn=[e.yaw,e.pitch,ve(i.yaw-e.yaw),i.pitch],e.vx=e.vz=e.v=e.bob=e.roll=e.bank=0,t.journey.look(),t.audio.rustle(1576,.045,.51,.007),t.audio.rustle(571,.078,.36,.244),t.audio.tone(123,.033,.124,.278,"sine",.022,void 0,0,65))}rise(){this.sitting&&(this.sitting=!1,this.turn=null,this.g.audio.rustle(861,.059,.415,.01))}adjust(t,e,i){if(!this.seat)return;let n=this.seat,r=this.g.opts.motion*.01,a=this.progress=G(this.progress+(this.sitting?1.43:-2.73)*i/Math.max(.07,.59+.59*r),0,1);if(a<=0&&!this.sitting){this.clear();return}if(this.turn){let[l,h,c,u]=this.turn,d=jd(G(a*1.063,0,1));e.yaw=ve(l+c*d),e.pitch=It(h,u,d),a>=1&&(this.turn=null)}let o=jd(G(a*1.27,0,1));t.position.x=It(t.position.x,n.x,o),t.position.z=It(t.position.z,n.z,o),t.position.y=It(t.position.y,n.h+.0021*Math.sin(this.g.t*1.51)*r,jd(G((a-.19)*1.235,0,1)))}};var tc=class{constructor(t){this.g=t,this.aim=new k,this.next=0,this.dwell=0}centered(t){let e=this.g.world.cam;return this.aim.set(t.x,t.y+t.scale*1.52,t.z).project(e),this.aim.z>1||this.aim.z<0||Math.abs(this.aim.x)>.719?100:Math.hypot(this.aim.x*e.aspect,this.aim.y)}update(t,e,i){if(!e)return;let n=this.g,r=n.player,a=n.world.cam.position,o=n.mode==="roam"&&n.opts.visitors&&!n.journey.strolling&&!n.cut&&!n.page&&!n.fair.active&&r.zoom>.36&&r.v<.39,l=this.model;if(l){let u=t-this.start;(!o||!l.active||this.centered(l)>.93)&&this.end>t+.52&&(this.end=t+.52);let d=this.end-t,f=G(d/.44,0,1);l.brake=G(u/.326,0,1)*f,l.hold=G((u-.11)/.417,0,1)*f,l.smile=G((u-.163)/.51,0,1)*G((d-.12)/.397,0,1),l.portraitTime=u,l.lookAt=Math.atan2(a.x-l.x,a.z-l.z),l.lookUp=G(Math.atan2(l.y+l.scale*1.642-a.y,Math.hypot(l.x-a.x,l.z-a.z)),-.35,.42),l.path&&(l.delay=(l.delay||0)+e*l.brake),d<=0&&(l.smile=l.brake=l.hold=0,this.model=this.subject=null,this.dwell=0,this.next=t+.49);return}if(!o||this.next>t){this.dwell=0,this.subject=null;return}let h=null,c=.442;for(let u of i){if(!u.active||u.trip||u.depth>-2.3||u.seat||u.l!==r.l||u.kind==="staff"||u.kind==="lift"||u.fade<.86||u.range>66||u.range<2.87||u.readyAt>t||Math.abs(ve(Math.atan2(a.x-u.x,a.z-u.z)-u.yaw))>(u.path?1.32:.735))continue;let f=this.centered(u)+u.range*.0014;f<c&&n.floor.straight(r,u)&&(c=f,h=u)}this.dwell=h&&h===this.subject?this.dwell+e:0,this.subject=h,h&&this.dwell>.144&&(h.brake=h.smile=h.hold=0,this.model=h,this.start=t,this.end=t+4.9,h.readyAt=t+9.1)}};var ec=13.5/42,{abs:jn,cos:Kd,sin:vo,PI:Xr,min:xs,max:xo,sqrt:R0}=Math,qr=s=>(s=G(s,0,1),s*s*(3-2*s)),P0=s=>s*.72%ec-ec*.5;function ic(s,t){return t<=181.21||t>=192.72?0:jn(s-495)<6?14:jn(s-436)<2.5||jn(s-495)<9||jn(s-523)<2.5?30:0}function nc(s,t,e,i){let n=e===0?ic(s,t):0;return n===14?10/14*(1+qr((i-3.29)/2.12)):n||e===2||e===3||e===4||e===6?(n?10/n:ec)*(2+qr((i-1.73)/1.28)+qr((i-3.59)/1.94)+qr((i-5.7)/2.01)):.492+.237*xs(6.5,i)+.132*xo(0,i-6.5)}function sc(s,t,e,i,n,r,a,o=1){let l=0,h=1,c,u=ec,d=0,f,p=0,v=0,m=.005,g=13.5;if(n===2||n===3){let w=s.ramps[n-2];c=i-w[1],f=w[5],p=t<w[0]?a:-a,v=.044}else if(n===4||n===6){let w=s.bank(n),S=s.conventionAt(t,i,n);l=w.xn,h=w.zn,c=S.h,f=w.height,p=S.u<0?a:-a,v=.064}else if(!n&&ic(t,i)){let w=jn(t-495)<6;g=10,u=g/(w?14:30),d=-4.32,f=0,c=i-182,m=w?.007:0}else return null;let x=(f-d)/g,_=Kd(r)*l-vo(r)*h,b=vo(r)*l+Kd(r)*h;return{x:t,y:e,z:i,h:c,w:u,span:g,lip:v,shift:p,start:d,top:f,trim:m,grade:x,sx:_,sz:b,scale:o}}function b2(s,t){let{w:e,span:i,shift:n,start:r,top:a,lip:o,grade:l,trim:h}=s,c=Math.floor((t-n)/e+1e-6)*e+n;return t<0&&c<0?r+o:t>=i?a+o:c+e<=0?r:xs(a,r+(c+e)*l)+h}function C0(s,t,e){let{sx:i,sz:n,w:r,shift:a,h:o,scale:l,grade:h,span:c}=s,u=e.run||0,d=e.motion,f=e.gear?e.stride/l:.626,p=xs(f*.485,.204+.033*u),v=2*p/xo(.1,f),m=(e.phase+(t<0?Xr:0))%(2*Xr)/Xr,g=G((m-v)/(2-v),0,1),x=vo(g*Xr),_=vo(g*2*Xr),b=.182*n-.061,w=(.115+.108*u)*_*d,S=xs(r*.498,(jn(i)*.057+jn(n)*.146)*l+.054*jn(n)+.009);function y(ct){let K=o+l*(i*t*.105+n*(d*(b+p-f*ct)+.066)),R=Math.floor((K-a)/r)*r+a,lt=d*(r<.4?.058:.026)+.024*u,Q=K>-.013&&K<c+.008?G(K,R+S-lt,R+r-S-lt)-K:0,pt=s.start+h*G(K+r*.5,0,c)+s.trim;return{snug:Q/l,dy:(b2(s,K)-pt)/l}}let M=y(m),N=g?y(m-2):M,E=qr(g),C=It(M.snug,N.snug,E),L=G(i*C,-.059,.059),U=d*(m<v?p-m*f:p*(2*E-1)+f*(2-v)*g*(1-g)*(2*g-1)),P=U+b*d+n*C,B=o+l*(i*t*.105+n*(U+d*b+.066)),W=(G(B+r*.5,0,c)*h+s.start+s.trim-s.y)/l,D=It(M.dy,N.dy,E),Y=d*xs(1,x*(r<.4?1.68:1.1)*G(1+.46*n*Kd(g*Xr),.52,1.46)),V=Y*(2-Y)*(r<.4?1:.72+.28*Y),H=W+D+V*(h*(r*.484/l+xo(0,C))-D)+(.137+.046*u)*x*d+.008+.104*jn(vo(w)),j=H+R0(xo(.01,.833*.833-L*L-P*P))-.834;return{x:L,y:H,z:P,pitch:w,ceiling:j,air:g,dy:D,center:B}}function I0(s,t,e){let i=C0(s,-1,t),n=C0(s,1,t),r=(s.start+s.grade*G(s.h+s.w*.5,0,s.span)-s.y)/t.scale,a=1-qr(t.motion*.98),o=xs(0,i.dy,n.dy)*1.21,l=e+It(r+o,(i.y+n.y)*.5,a),h=xs(l,i.ceiling,n.ceiling);for(let c of[i,n]){c.y=xs(c.y,h+.747);let u=R0(xo(.01,.833*.833-(.834+h-c.y)**2-c.x*c.x));c.z=G(c.z,-u,u)}return{left:i,right:n,lift:h}}var{abs:yo,min:D0,max:N0,atan2:L0,hypot:k0,floor:F0,PI:Jd}=Math,Qd=(s,t)=>s-t*F0(s/t);function Ye(s,t,e){let i=G((s-t)/(e-t),0,1);return i*i*(3-2*i)}var Ws=.42,tf=2.7;function rc(s){if(s>=Ws)return s-Ws/2;if(s<=0)return 0;let t=s/Ws;return s*t*t*(1-t*.5)}function z0(s,t){let{trip:e,speed:i,path:n}=s,{visit:r,repeat:a,board:o,arrive:l,go:h,close:c}=e,u=o?c+3-Qd(r+c+3-t,a):Qd(t-r+2,a)-2;s.active&&yo(s.tripTime-u)>.16&&(s.active=!1,s.since=null),s.tripTime=u,s.turn=s.press=s.approach=s.backstep=0;let d=n.length,f;if(o){if(u>=c+2.54)return-1;let p=n.segments[e.wait-1].end,v=(d-p)/i+Ws,m=u-h;if(u<l?(f=p-i*rc(l-u),s.motion=Ye(l-u,0,Ws)):(f=m<v*.5?p+i*rc(m):d-i*rc(v-m),s.motion=Ye(D0(m,v-m),0,Ws),s.turn=Ye(m,v-.067,v+.9)),!e.slot&&u>l-2.48&&u<-1.43){let g=u+tf;s.press=Ye(g,-.57,-.01)*(1-Ye(g,.08,.548)),s.approach=Ye(u,l-2.48,l)*(1-Ye(g,.451,1.27)),s.backstep=Ye(g,.424,.836)*(1-Ye(g,.836,1.264))}s.insideFade=1-Ye(u,c+1.67,c+2.48)}else f=d-i*rc(u-h),s.motion=Ye(u-h,0,Ws),s.insideFade=Ye(u,-1.84,-.86);return f<0?-1:(s.depth=6.12-f,s.dock=Ye(f,d-9,d-5.75),f)}function U0(s,t){let{board:e,arrive:i,go:n,unit:r}=s.trip;if(e&&s.dock){let a=s.tripTime,o=L0(-r.nx,-r.nz),l=Ye(a,i-.18,i+.48)*(1-Ye(a,n-.18,n+.13));t+=ve(o+.31-t)*l,s.approach&&(t+=ve(o-t)*s.approach),s.turn&&(t+=ve(o+Jd-t)*s.turn)}else!e&&s.tripTime<n&&(t=L0(r.nx,r.nz));return t}function B0(s){let t=s.trip.unit,e=.001+s.hand*.224*s.scale,i=.343+.476*s.scale-1.42;s.bx+=s.approach*(t.nx*i+t.nz*e),s.bz+=s.approach*(t.nz*i-t.nx*e),s.backstep?(s.motion=.52*s.backstep,s.phase-=Jd*(1-s.approach)):s.tripTime<s.trip.arrive&&(s.phase+=s.approach*Jd)}function O0(s,t,e){let i=s.trip.unit,n=s.bx-i.x,r=s.bz-i.z,a=n*i.nx+r*i.nz,o=n*i.nz-r*i.nx,l=t.x-i.x,h=t.z-i.z,c=l*i.nx+h*i.nz,u=l*i.nz-h*i.nx,d=(s.extra==="bag"?.407:.46)+Ye(a,.55,1.74)*(s.extra==="bag"?1.55:1.497),f=s.trip.board&&s.tripTime<s.trip.go?1.957:d,p=0;if(a>-.45&&c>0&&yo(a-c)<1.66&&yo(u-o)<1.096&&s.motion>0&&!s.backstep){let m=o>u?1:-1;yo(u-o)<.185&&(m=s.trip.board?1:-1);let g=G(u+m*1.096,-f,f),x=(1-Ye(yo(a-c),.37,1.64))*Ye(a,-.45,.43)*s.motion*(1-s.approach);p=G(g-o,-.99,.99)*x}let v=s.active?D0(1,e*7.4,e*1.864/N0(.01,k0(s.ox-p*i.nz,s.oz+p*i.nx))):1;if(s.ox=It(s.ox,p*i.nz,v),s.oz=It(s.oz,-p*i.nx,v),a<1.74){let m=G(o+s.ox*i.nz-s.oz*i.nx,-f,f)-o;s.ox=m*i.nz,s.oz=-m*i.nx}s.footing=-1,s.ground=.027*(1-Ye(a,.16,.46))}var ac=class{constructor(t){this.g=t;let{world:e,meta:i,assets:n}=t,r=a=>e.devices.get("Lift "+a);this.cars=i.elevators.map(([a,o,l,h,c],u)=>{let d=[];for(let f of["fast","slow"])for(let p of[-1,1]){let v=r(f)[2*u+(p===1?1:0)];d.push({object:v,a:v.position.clone(),stroke:p*(f==="fast"?.916:.458)})}return{x:a,z:o,nx:l,nz:h,plaza:c,...n.footfall.elevators[u],leaves:d,display:r("B1 up")[u],call:r("called")[u],signal:r("arrival")[u],open:0}})}update(t,e,i){let n=this.g,r=n.world,a=r.cam,o=n.audio,l=i&&!document.hidden&&o.awake&&!o.closed&&n.mode!=="home"&&!n.page&&!n.cut&&!n.develop&&!n.fair.active&&n.opts.sound&&n.opts.sfx>0;!l&&this.bus&&(this.bus.disconnect(),this.bus=null),r.uni.cabWidth.value=0;for(let h of this.cars){let c=F0((t-h.start)/h.period),u=Qd(c,h.stops.length),{close:d}=h.stops[u],f=t-h.start-c*h.period,p=i?Ye(f,.24,1.48)*(1-Ye(f,d,d+1.394)):0;h.open=p,h.time=f,h.close=d,h.round=c,p&&(a.position.x-h.x)**2+(a.position.z-h.z)**2<2401&&(r.uni.cabPortal.value.set(h.x,h.z,h.nx,h.nz),r.uni.cabWidth.value=.916*p);let v=i?f<d+2.07?"B1 up":f<d+4.07?"1F up":f<h.period-2.5?"2F down":"1F down":"B1 idle";h.display.geometry=r.shared.get("Rig \u2022 Lift "+v),h.signal.visible=i&&f<d,h.call.visible=i&&f>=h.period-tf;for(let{object:m,a:g,stroke:x}of h.leaves)m.position.x=g.x+x*h.nz*p,m.position.z=g.z-x*h.nx*p;if(l&&e>0&&this.audible&&Math.abs(t-this.previous-e)<1e-4){let m=h.x-a.position.x,g=h.z-a.position.z,x=k0(m,g,a.position.y-1.56);if(x<14&&m*h.nx+g*h.nz<.43){let _=G((m*r.dir.z*-1+g*r.dir.x)/N0(x,1),-.91,.91),b=(1-Ye(x,1.25,14))**2,w=h.start+c*h.period,S=(y,M)=>{this.previous<w+y&&t>=w+y&&this.sound(M,b,_)};S(h.period-tf,"button"),S(0,"arrival"),S(.24,"open"),S(d,"close"),S(d+1.394,"stop")}}}this.previous=t,this.audible=l}sound(t,e,i){let n=this.g.audio;if(this.bus||(this.bus=n.ctx.createGain(),this.bus.connect(n.foley)),t==="button")n.tone(1108,.026*e,.125,0,"sine",.005,this.bus,i),n.rustle(1533,.068*e,.093,0,i,"bandpass",this.bus);else if(t==="arrival")for(let[r,a]of[[987.77,0],[783.99,.317]])n.tone(r,.091*e,2.61,a,"sine",.006,this.bus,i),n.tone(r*2.023,.016*e,1.31,a,"sine",.003,this.bus,i),n.tone(r*3.174,.007*e,.478,a,"sine",.002,this.bus,i);else t==="stop"?(n.tone(132,.055*e,.156,0,"sine",.008,this.bus,i,78),n.rustle(867,.117*e,.14,0,i,"lowpass",this.bus)):this.drive(t==="close"?1.394:1.24,e,i)}drive(t,e,i){let n=this.g.audio,r=n.ctx,a=r.currentTime,o=a+t,l=r.createOscillator(),h=r.createBufferSource(),c=r.createBiquadFilter(),u=r.createGain(),d=r.createStereoPanner(),f=r.createGain();d.pan.value=i,u.connect(d),d.connect(this.bus),h.buffer=n.noise,h.loop=!0,c.type="bandpass",c.Q.value=.87,c.frequency.value=583,h.connect(c),c.connect(u),l.connect(f),f.gain.value=.19,f.connect(u);for(let p=0;p<=10;p++){let v=p*.1,m=4*v*(1-v);l.frequency.linearRampToValueAtTime(84+57*m,a+v*t),u.gain.linearRampToValueAtTime(e*.068*m,a+v*t)}l.start(a),h.start(a,Math.random()*.55),l.stop(o+.003),h.stop(o+.003),t===1.24&&n.rustle(944,.072*e,.14,t-.023,i,"lowpass",this.bus)}};var _2=new Set(["chef","angel","crown","scoop","juice"]),Kn=class{constructor(t,e,i,n="camera"){this.shared=t.shared;let r=n==="pack",a=this.bail=new Bt(this.shared.get("Gear \u2022 Food bail"),e),o=this.pin=new Bt(this.shared.get("Treat \u2022 burger"),e);i.add(a),a.add(o),a.layers.mask=o.layers.mask=i.layers.mask,a.visible=!1,r?(a.scale.setScalar(2.175),a.position.set(-2.111,-6.32,-.365)):a.position.set(0,-1.64,0),this.pack=r}set(t,e,i){let{bail:n,pin:r,pack:a}=this;if(this.key!==t){this.key=t;let o=t&&this.shared.get("Treat \u2022 "+t);if(n.visible=!!o,!o)return;r.geometry=o;let l=_2.has(t),h=t==="chef"||t==="angel"||t==="crown";if(r.scale.setScalar(l?15.06:17.12),r.rotation.x=h?.076:l?.214:t==="burger"||t==="cake"?.756:1.022,l){let c=o.attributes.position,u=0;for(let d=1;d<c.count;d++)c.getY(d)>c.getY(u)&&(u=d);r.position.fromBufferAttribute(c,u)}else r.position.set(0,.021,-.107);r.position.applyQuaternion(r.quaternion).multiplyScalar(-r.scale.x),r.position.y-=1.106}n.visible&&n.rotation.set(a?-.252:-.153,(a?Math.PI+.16:.13)+e,i,"YXZ")}};var rf=["Snowcap","Headphones","Topknot","Short fringe","Curls","Long layers","Wire frames","Ponytail","Ball cap","French bob"],af=["Quilted down","Field jacket","Wool wrap","Cardigan","Racing stripe","Cropped zip","Cable knit","Longline","Puffer","Travel jacket"],oc=["344762","2a2932","9a3445","d87750","d7a05a","4d6254","40817d","728fc8","716083","db9896","aa8a70","f0e5d2"],hc=["Ink","Charcoal","Berry","Satsuma","Honey","Pine","Jade","Frost","Iris","Blossom","Cocoa","Ivory"],{sin:rn,cos:Yr,PI:sf}=Math,$r=new k,M2=new k(.01,.01,.01),G0=new k(-2.49,-3.2,8.52),w2=new k(9.621,-1.631,6.92);function nf(s,t,e,i,n,r,a,o){s.position.set(t,e,i),s.rotation.set(n,r+sf,a,"YXZ"),s.updateMatrix(),s.target.copy(o).applyMatrix4(s.matrix)}var lc=class{constructor(t,e){this.g=t.g,this.rig=t.rig,this.row=e,this.v={kind:"self",phase0:1,phase:0,index:0,extra:"photo",motion:0,yaw:0,scale:1.012,gear:this};let i=this.g.world;this.mount=new ce,this.mount.visible=!1,i.scene.add(this.mount),this.root=new ce,this.mount.add(this.root);let n=(...d)=>new un(new Float32Array(d),d.length);this.swatch=n(1,1,1,1),this.tint=new k,i.uni.coatColor={value:this.tint},this.soles=[new k,new k],i.uni.soles={value:this.soles},i.uni.chase={value:0};let r=this.cameraMat=new be({vertexShader:Zn,fragmentShader:Hr,uniforms:i.uni,defines:{GEAR:1,SELF:1},side:Ie});this.bodyMat=t.mat,this.performer=n(e,1,0,0);let a=(d,f=this.root)=>(d.layers.set(3),f.add(d),d.frustumCulled=!1,d);this.parts=rf.concat(af).map((d,f)=>{let p=i.shared.get("Guest"+(30+f));p.setAttribute("performer",this.performer),p.setAttribute("swatch",this.swatch),p.setAttribute("concourse",n(0));let v=a(new fi(p,this.bodyMat,1));return v.visible=!1,v});let o=()=>{let d=new ce;return this.root.add(d),d.scale.copy(M2),d.target=new k,d.matrixAutoUpdate=!1,d},l=this.right=o(),h=this.left=o(),c=(d,f=l,p=0,v=0,m=0)=>{let g=a(new Bt(i.shared.get("Gear \u2022 "+d),r),f);return g.position.set(p,v,m),g};c("Rangefinder"),c("Right"),c("Advance",l,3.507,2.923,2.674),this.index=c("Index",l,8.363,3.416,-.288),this.loop=c("Loop",l,-7.176,.577,.22),this.glove=c("Left",h);let u=this.pack=o();c("Daypack",u),this.pins=Array.from({length:8},(d,f)=>c("Light pin",u,(f-3.5)*2.776+.323,106.795,-32.826)),this.clip=c("Charm clip",u,-15.437,118.012,-29.413),this.food=new Kn(i,r,this.clip,"pack"),this.sittingFood=new Kn(i,r,this.loop),this.plush=a(new Bt(this.glove.geometry,r),this.clip),this.plush.position.set(-2.13,-16.32,-1.245),this.plush.rotation.y=sf-.24,this.present=a(new Bt(this.glove.geometry,r),h),this.present.visible=!1,this.style(this.g.save.outfit)}style(t){let[e,i,n]=(Array.isArray(t)?t:[0,0,0]).map(a=>a|0);e=G(e||0,0,9),i=G(i||0,0,9),n=G(n||0,0,oc.length-1),this.pick=[e,i,n],this.parts.forEach((a,o)=>a.visible=o===e||o===i+10);let r=parseInt(oc[n],16);this.tint.set(r>>16,r>>8&255,r&255).divideScalar(255),this.swatch.setXYZ(0,...this.tint),this.swatch.needsUpdate=!0}hands(t,e,i){let n=this.v,r=n.aim,a=n.nod,o=this.right,l=this.left,h=It(-.102,.009,r),c=It(1.32,1.608,r)-.043*e-a*r*.174,u=It(.342,.207,r)-.016*e,d=.078-r*.078-a,f=.047*(1-r),p=-.093*(1-r);nf(o,h,c,u,d,f,p,w2),this.present.visible?nf(l,.217,1.341+.081*r+.009*rn(i*3.5),.357,0,.17,.032,G0):nf(l,h+.049-.011*r,c-.039,u+.04-.015*r,d,-1.054-.052*r,.197,G0),this.index.rotation.z=this.g.shutter?.315:.014,this.loop.rotation.z=.283+rn(i*4.336)*.084+.42*e*Yr(n.phase),o.matrix.premultiply(t),l.matrix.premultiply(t),o.matrixWorldNeedsUpdate=l.matrixWorldNeedsUpdate=!0}prepare(t,e=!1){let{g:i,v:n}=this,r=i.player,a=i.world.cam,o=i.save.dish,l=!o&&i.kit.friends[i.save.buddy],h=this.pack,c=this.clip;h.visible=e||!i.seating.sitting,this.pins.forEach((b,w)=>b.visible=!!i.save.shots[w]),this.food.set(h.visible?o:null,rn(t*2.27)*.174,rn(t*3.001)*.124),this.sittingFood.set(h.visible?null:o,rn(t*2.46)*.226,rn(t*3.16)*.097);let u=l;if(this.plush.visible=!!u&&!i.kit.pose,this.plush.visible&&(this.plush.geometry=u.small.geometry,this.plush.scale.setScalar(i.save.buddy>=8?30.52:31.27),this.plush.position.y=i.save.buddy>=8?-15.75:-15.89),this.present.visible=!!(l&&i.mode==="roam"&&i.kit.pose),this.present.visible){let b=l.large,w=this.present;w.geometry=b.geometry,w.scale.copy(b.scale),w.position.copy(b.position),w.rotation.set(0,sf-.25,.016)}n.motion=e?0:G(r.v*.685,0,1),n.phase=e?1.56:r.cycle,n.run=e?0:G((r.v-1.69)/4.86,0,1),n.drift=!e&&i.follow?.visible?i.follow.drift:0,n.stride=e?0:Math.min(2.854,nc(r.x,r.z,r.l,r.v)),n.aim=e?0:G(r.zoom*1.21,0,1),n.nod=e?.025:G(-Math.asin(G(i.world.dir.y,-1,1))*.814,-.53,.59);let d=a.position.x-r.x,f=a.position.z-r.z,p=Math.hypot(d,f),v=(rn(n.yaw)*d+Yr(n.yaw)*f)/Math.max(.22,p);n.smile=!e&&i.follow.visible?G((v-.431)*2.85,0,1)*(1-n.motion):0,n.lookUp=G(Math.atan2(r.y+1.643-a.position.y,p),-.436,.508),n.portraitTime=t,n.seat=!e&&i.seating.sitting?i.seating.seat.h-r.y-.751:0,n.turnHead=n.seat?G(ve(Math.atan2(-Math.sin(r.yaw),-Math.cos(r.yaw))-n.yaw),-.998,.998):0,n.x=r.x,n.z=r.z,this.performer.setXYZW(0,this.row,1,n.motion*Yr(n.phase),n.seat?-1:n.motion),this.performer.needsUpdate=!0;let m=this.mount.position;n.flight=e?null:sc(i.floor,m.x,m.y,m.z,r.l,n.yaw,i.world.uni.treadPhase.value,n.scale),this.rig.step(n,this.row,t,a.position);let g=n.motion,x=n.phase,_=[0,8].includes(this.pick[1]);h.position.set(0,g*(.005-.004*rn(x*2)),_?-.014:.023),h.rotation.set(-.0014*g*Yr(x*2),.003*g*Yr(x),.003*g*rn(x)),h.updateMatrix(),h.matrix.premultiply(this.rig.mats[0]),h.matrixWorldNeedsUpdate=!0,c.rotation.set(.22+.057*rn(t*2.79)+.169*g*rn(x*2),0,-.132+.084*rn(t*3.5)+.143*g*Yr(x)),this.rig.texture.needsUpdate=!0}mirror(t){let e=this.g,i=e.world,n=e.mode!=="home"&&!e.cut&&!e.fair.active,r=n&&e.follow.visible;for(let a of[i.cam,i.other])r?a.layers.enable(3):a.layers.disable(3);if(i.uni.chase.value=r?1:0,this.mount.visible=n&&(r||!!i.silver.visible.length),!!this.mount.visible){if($r.copy(i.dir),$r.y=0,$r.normalize(),this.v.yaw=r?e.follow.rotation:Math.atan2($r.x,$r.z),r?this.mount.position.set(e.player.x,0,e.player.z):this.mount.position.set(e.player.x,0,e.player.z).addScaledVector($r,-.123),!r&&e.seating.seat){let{seat:a,progress:o}=e.seating,l=G(o*1.27,0,1),h=l*l*(3-2*l);this.v.yaw+=ve(Math.PI+a.yaw-this.v.yaw)*h,this.mount.position.x=It(this.mount.position.x,a.x,h),this.mount.position.z=It(this.mount.position.z,a.z,h)}this.mount.position.y=e.player.y+.006,this.mount.rotation.set(0,this.v.yaw,0),this.mount.scale.setScalar(this.v.scale),this.prepare(t),this.mount.updateMatrix(),this.soles.forEach((a,o)=>a.set(o?.105:-.105,.008,.044).applyMatrix4(this.rig.mats[o?13:10]).applyMatrix4(this.mount.matrix))}}};var dc=16,Jr=145,bs=Math.PI*2,li=Math.PI,{sin:Te,cos:Ri,atan2:ys,abs:Je,hypot:mi,floor:X0,max:gi,min:Oi,exp:Qr}=Math,lf=["25252a","cdad86","e8dccb","a63223","383c3e","3c5142","9c724f","645268","48373a","bda595","d2a149","d1d3cb","314566","924233","3e3a30","9b846c","242737"];function q0(s){return[0,2,4].map(t=>parseInt(s.slice(t,t+2),16)/255)}var V0=lf.map(q0),Tn=s=>{let t=Te(s*579.128+71)*13791.147;return t-X0(t)};function T2(s){let t=[],e=0;for(let i=1;i<s.length;i++){let[n,r,a]=s[i-1],[o,l,h]=s[i],c=mi(o-n,l-r);c<.001||(t.push({x:n,z:r,dx:(o-n)/c,dz:(l-r)/c,l:gi(a,h),start:e,end:e+c}),e+=c)}return{length:e,segments:t}}function A2(s,t,e){let{path:i,speed:n,offset:r}=s,a=i.length,o=s.pause,l=s.kind==="lift",h=a/n,c=h+o,u=(t+r)%(c*2),d=u%c,f=Oi(h,d),p=s.trip?s.trip.board?1:-1:(s.kind==="commute"?r:u)<c?1:-1,v=s.trip?z0(s,t):p>0?f*n:a-f*n;if(s.trip&&v<0)return!1;let m=s.segment;for(;m+1<i.segments.length&&v>i.segments[m].end;)m++;for(;m>0&&v<i.segments[m].start;)m--;let g=i.segments[m];s.kind==="commute"&&(s.depth=6.12-Oi(v,a-v),s.dir=p),s.segment=m,s.bx=g.x+g.dx*(v-g.start),s.bz=g.z+g.dz*(v-g.start),s.l=g.l>=2?s.bz<150.6?0:s.bz>=164.762?1:g.l:g.l;let x=ys(g.dx*p,g.dz*p),_=i.segments[m+p],b=p>0?g.end-v:v-g.start;_&&b<.585&&(x+=ve(ys(_.dx*p,_.dz*p)-x)*.512*(1-b/.585)),s.trip&&(x=U0(s,x));let w=s.trip?0:G((d-h)/(o||1),0,1);w>.03&&(x+=(s.index%2===0?1:-1)*li*Math.min(1,w*1.641)),s.hold&&(x+=ve(s.lookAt-x)*s.hold*.773);let S=s.active?1-Qr(-e*8.3):1;if(s.yaw+=ve(x-s.yaw)*S,s.trip?(s.phase=((p>0?v:a-v)*li/(.626*s.scale)+s.phase0)%bs,s.dock||(s.ground=void 0),s.approach&&B0(s),s.turn>0&&s.turn<1&&(s.phase+=bs*s.turn,s.motion=.242*Te(li*s.turn))):(s.motion=s.l>1?.14:Oi(1,d*6,gi(0,(h-d)*5.3)),s.brake&&(s.motion*=1-s.brake),s.phase=(s.strides*(f/h+(p<0?1:0))*li+s.phase0)%bs),l){let y=p<0,M=G(w*1.26,0,1),N=li*M;s.bx+=1.428*(y?1-M:M),s.bz+=(y?-1:1)*.423*Te(N),s.yaw=li*M+(y?li:0),s.motion=w>0?Oi(1,Te(N)*1.49):Oi(1,gi(0,(150.69-s.bz)*1.6,(s.bz-164.69)*1.6)),s.phase+=li*2*M}return s.dir=p,!0}function Zr(s,t,e,i){let n=i.elements,r=12*(dc*t+e);for(let a=0;a<3;a++)s[r++]=n[a],s[r++]=n[a+4],s[r++]=n[a+8],s[r++]=n[a+12]}var cf=new yn,wo=new le;function Jn(s,t,e,i,n=0,r=0,a=0){return s.makeRotationFromEuler(cf.set(n,r,a,"YXZ")),s.setPosition(t,e,i).multiply(wo.makeTranslation(-t,-e,-i))}var cc=new k,bo=new k,jr=new k,Kr=new k,of=new k,_o=new k,Xs=new k,uc=new k,E2=new k,C2=new k,H0=new tn;function W0(s,t,e,i,n){H0.setFromUnitVectors(E2.subVectors(e,t).normalize(),C2.subVectors(n,i).normalize()),s.makeRotationFromQuaternion(H0).setPosition(i).multiply(wo.makeTranslation(-t.x,-t.y,-t.z))}function Mo(s,t,e,i,n,r,a,o,l,h,c,u=!1){cc.set(n*.205,1.394,0),bo.set(n*.285,1.134,.012),jr.set(n*.289,.911,.041),Kr.copy(cc),_o.set(r,a,o);let d=cc.distanceTo(bo),f=bo.distanceTo(jr);u&&Kr.applyMatrix4(i),Xs.subVectors(_o,Kr);let p=G(Xs.length(),d-f+.001,d+f-1e-4);Xs.normalize();let v=(d*d-f*f+p*p)/(2*p);uc.set(n*(u?1.59:.79),-1,u?-.98:-.347+gi(0,.332-o)*5.42),uc.addScaledVector(Xs,-Xs.dot(uc)).normalize(),of.copy(Kr).addScaledVector(Xs,v).addScaledVector(uc,Math.sqrt(gi(1e-6,d*d-v*v))),_o.copy(Kr).addScaledVector(Xs,p),W0(s,cc,bo,Kr,of),W0(t,bo,jr,of,_o),e.makeRotationFromEuler(cf.set(l,h,c,"YXZ")).setPosition(_o).multiply(wo.makeTranslation(-jr.x,-jr.y,-jr.z)),u||(s.premultiply(i),t.premultiply(i),e.premultiply(i))}var hf=class{constructor(){this.texture=new en(new Float32Array(Jr*dc*12),dc*3,Jr,Ei,Ti),this.data=this.texture.image.data,this.mats=Array.from({length:dc},()=>new le),this.hip=new le}step(t,e,i,n){let r=t.phase,a=t.motion,o=t.smile||0,l=Te(i*1.749+t.phase0),h=.0032*l,c=t.kind==="staff",u=t.extra==="phone",d=t.extra==="coffee",f=!!t.seat,p=t.kind==="read",v=t.kind==="dine",m=t.kind==="watch",g=t.kind==="talk"||v,x=Te(i*.821+t.phase0*3),_=1-a,b=m&&u?G(.93+1.82*Te(i*.689+t.phase0),0,1):0,w=f?t.seat/t.scale+.071-.945:a*(-.0255-.031*Ri(r*2))-.0095-.003*_*l;t.gear&&!f&&(w=a*(-.053-.022*t.run-.033*Ri(r*2-1.02))-.008-.003*_*l);let S=t.flight&&!f?I0(t.flight,t,w):null;S&&(w=S.lift);let y=.013*Te(r)*a+.018*x*_,M=d&&!f?(1-o)*G((Te(.512*i+t.phase0*2)-.62)*4.213,0,1):0,N=G((Te(i*1.052+t.phase0)+.08)*2.28,0,1)*Number(g),E=p?.201+.021*l:v?.11+.024*x:f?.082:.029*a+.028*Number(u),C=.08*a*Ri(r)+.041*l,L=this.mats[0],U=this.mats[1];Jn(L,0,.971,0,E+(t.run||0)*.179,C,.027*a*Te(r)-_*x*.028+(t.drift||0)),L.elements[12]+=y,L.elements[13]+=w+h;let P=(u?.054:.234)*Te(.884*i+t.phase0*3)*(1-a*.721),B=.033*Te(i*1.368+t.phase0),W=ve(ys(n.x-t.x,n.z-t.z)-t.yaw),D=c&&t.range<24&&Je(W)<1.16;D&&!t.welcoming&&i-(t.lastHello??-100)>5.66&&(t.lastHello=i),t.welcoming=D;let Y=i-(t.lastHello??-100),V=c?G(Oi(Y*2.93,(2.14-Y)*2.13),0,1):o;u?(B=.476+.042*l-.571*b,P+=.369-.278*b):p?(P*=.397,B=.512+.037*Te(1.77*i)-.414*G(Te(.719*i)*4-3.115,0,1)):v||g?(P*=.51,B+=(v?.106:0)+.049*N*Te(6.4*i)):m?B-=.162:t.kind==="browse"&&(B+=.106*_),t.gear&&(B=t.nod,P=.026*x-C*.61+(t.turnHead||0),t.gear.hands(L,a,i)),t.approach?(B=It(B,.395,t.approach),P=It(P,t.hand*.287,t.approach)):t.trip?.board&&t.tripTime<.38&&!a&&(B=It(B,-.471,.89),P=It(P,.318,.85)),D&&(P=W*.715),c&&(B+=V*.092*Te(4.43*Y)),M&&(B=.021*l+.043*M,P=.125*M),o&&(P=It(P,G(W-C,-.808,.808),o),B=It(B,t.lookUp-E+.035*Te(4.66*t.portraitTime),o)),Jn(U,0,1.507,0,B,P,(t.cutBend||0)+.031*x+.038*N+.116*o*(t.index%2?1:-1)).premultiply(L),Zr(this.data,e,0,L),Zr(this.data,e,1,U);let H=(i+t.phase0*13.58)%(2.876+.291*t.phase0),j=t.cutSmile?1:G(Je(H-.105)*11.8,.082+.79*o,1),ct=this.mats[14].makeScale(1,j,1).setPosition(0,1.634*(1-j),0).premultiply(U),K=1+.228*(t.cutSmile||0)+.176*V+.128*N*Te(i*12.39),R=1+.454*(t.cutSmile||0)+.432*V+.703*N*(Te(i*11.62)+1)*.5,lt=this.mats[15].makeScale(K,R,1).setPosition(0,1.574*(1-R),0).premultiply(U);Zr(this.data,e,14,ct),Zr(this.data,e,15,lt);for(let Q=-1;Q<=1;Q+=2){let pt=Q<0?2:5,et=Q>0&&(u||d),dt=Q===(u||d?-1:1)?V:0,ie=t.extra==="bag"&&Q<0,Ut=this.mats[pt],Zt=this.mats[pt+1],ee=this.mats[pt+2],J=.301*Q*Ri(r)*a+.023*_*l*Q;if(t.gear){let st=(Q<0?t.gear.right:t.gear.left).target;Mo(Ut,Zt,ee,L,Q,st.x,st.y,st.z,0,0,0)}else if(t.press&&Q===t.hand){let st=t.press,ne=t.trip.unit,Ft=ne.x+.335*ne.nx+1.196*ne.nz-t.x,qt=ne.z+.335*ne.nz-1.196*ne.nx-t.z,I=(Ft*Te(t.yaw)+qt*Ri(t.yaw))/t.scale,T=(Ft*Ri(t.yaw)-qt*Te(t.yaw))/t.scale;Mo(Ut,Zt,ee,L,Q,It(Q*.299,T+.017*Q,st),It(.919,(1.142-t.y)/t.scale-.021,st),It(.082,I-.137,st),-1.571*st,0,0,!0)}else if(et&&u)Mo(Ut,Zt,ee,L,Q,.166-.093*b,1.282+.246*b+.012*l,.309+.102*b+.032*J,-.386+.192*b,.431-.415*b,.019*x);else if(et&&d)Mo(Ut,Zt,ee,L,Q,.242-.203*M,1.154+.253*M+.005*l,.31-.158*M+.022*J,-.794*M,.153+.728*M,.023*x);else if(p||v){let st=v&&Q>0?N:0,ne=(t.table+(p?.063:.047))/t.scale,Ft=(p?.342:.314)+.024*Q*x;Mo(Ut,Zt,ee,L,Q,Q*(.207+.011*l),ne+.124*st,Ft+.013*st,-1.472-.639*st,-.175*Q,-.33*Q,!0)}else{let st=ie?J*.381:J+.087,ne=-.216+.162*J-.071*_*x,Ft=-.12*Q,qt=Q*.023*l,I=0,T=0;if(dt){st-=(.871+.18*o)*dt,ne-=(1.728+.22*o)*dt,qt+=Q*(.192+.24*o)*dt;let X=o?Math.sin(8.46*t.portraitTime+t.phase0)*.36:Te(Y*8.41)*.386;I=Q*dt*(.202+X),T=-.18*o,Ft-=Q*o*.63}else f?(st=-.629-.025*Q*l,ne=-.382+.025*x,Ft=-.417*Q,qt=-Q*.123,T=.811):g&&Q<0&&(st-=.354*N,ne-=1.226*N,I=-.18*N);Jn(Ut,Q*.205,1.394,0,st,0,qt).premultiply(L),Jn(Zt,Q*.285,1.134,.012,ne,Ft,I).premultiply(Ut),Jn(ee,Q*.289,.911,.041,T).premultiply(Zt)}for(let st=pt;st<pt+3;st++)Zr(this.data,e,st,this.mats[st]);let $=(r+(Q<0?li:0))%bs/li,nt=$<1?.313-.626*$:-.313*Ri(($-1)*li),gt=a*nt,ft=$>1?.121*Te(($-1)*li)*a:0;if(t.gear&&!f&&a>.002){let st=.322+.055*t.run,ne=G(2*st/t.stride,.207,1);if($<ne)gt=st*(1-2*$/ne),ft=0;else{let Ft=($-ne)/(2-ne),qt=Te(li*Ft);gt=-st*Ri(Ft*li)-.143*qt*Te(2*li*Ft)*t.run,ft=qt*(.163+.168*t.run+(.051+.084*t.run)*Ri(li*Ft))}gt*=a,ft*=a}let Vt=S&&(Q<0?S.left:S.right);Vt&&(gt=Vt.z,ft=Vt.y);let mt=Vt?Vt.x:0,bt=.945+w-.111-ft;mt&&(bt=mi(bt,mt));let yt=Math.acos(Oi(.99999,mi(bt,gt)/.834)),Ct=-ys(gt,bt),F=$>1?.291*Te(($-1)*bs)*a:0;if(t.gear&&!f){let st=a>.002?G(2*(.322+.055*t.run)/t.stride,.207,1):1,ne=G(($-st)/(2-st),0,1);F=(.257+.24*t.run)*Te(ne*bs)*a}pt=Q<0?8:11;let Yt=this.mats[pt],Dt=this.mats[pt+1],ue=this.mats[pt+2];if(f){let st=.058+.136*Q*Te(t.phase0*3)+.033*l,ne=t.seat/t.scale+.071-.111-.417*Ri(st),Ft=-li/2+Math.asin(G(ne/.417,-.127,.209));yt=(st-Ft)*.5,Ct=Ft+yt}else if(_&&!Vt){let st=_*Q*Te(t.phase0*3)*.07;Ct-=ys(st,.825)}if(Vt){let st=ys(mt,.834+w-ft);Yt.makeRotationFromEuler(cf.set(Ct-yt,0,st,"ZXY")),Yt.setPosition(.105*Q,.945+w,0).multiply(wo.makeTranslation(-.105*Q,-.945,0)),Jn(Dt,.105*Q,.528,0,yt*2).premultiply(Yt),ue.makeRotationX(Vt.pitch).setPosition(.105*Q+mt,.111+ft,gt),ue.multiply(wo.makeTranslation(-.105*Q,-.111,0))}else Jn(Yt,.105*Q,.945,0,Ct-yt,Q*(f?.099:.036*_)),Yt.elements[13]+=w,Jn(Dt,.105*Q,.528,0,yt*2).premultiply(Yt),Jn(ue,.105*Q,.111,0,F-yt-Ct).premultiply(Dt);for(let st=pt;st<pt+3;st++)Zr(this.data,e,st,this.mats[st])}}},Y0=new Uint8Array(289);for(let s=-8;s<=8;s++)for(let t=-8;t<=8;t++){let e=s*s+t*t;Y0[s+8+(t+8)*17]=G(236*Qr(-e*.207)+67*Qr(-e*.044),0,255)}var fc=class{constructor(t){let{world:e,meta:i,assets:n}=t;this.g=t,this.world=e,e.visitors=this,this.rig=new hf,this.portraits=new tc(t),this.elevators=new ac(t),this.shade=new en(new Uint8Array(512*512*2),512,512,nn),this.shade.minFilter=Ve,this.shade.magFilter=Ve,this.shade.needsUpdate=!0,this.feet=new k,Object.assign(e.uni,{footShade:{value:this.shade},feet:{value:this.feet},joints:{value:this.rig.texture}}),this.mat=new be({uniforms:e.uni,vertexShader:Zn,fragmentShader:Hr,defines:{GUEST:1},side:Ie}),this.sets=[...i.cast,...i.cast.map(([h,c,u])=>["Distance \u2022 "+h,c,u])].map(([h,c,u])=>{let d=e.shared.get(h),f=x=>new un(new Float32Array(Jr*x),x).setUsage(sn),p=f(4),v=f(4),m=f(1);d.setAttribute("performer",p),d.setAttribute("swatch",v),d.setAttribute("concourse",m);let g=new fi(d,this.mat,Jr);return g.name=h,g.frustumCulled=!1,g.instanceMatrix.setUsage(sn),g.count=0,e.scene.add(g),g.layers.enable(1),{obj:g,extra:c,base:q0(u),cast:p,swatch:v,concourse:m}}),this.self=new lc(this,Jr-1),this.mat4=new le,this.tmp=new k,this.frustum=new pi,this.sphere=new qi(new k,1.568);let{paths:r,crew:a,cast:o}=n.footfall;this.routes=r.map(T2),this.clock=0,this.last=null,this.all=[],this.near=[],this.seen=[],this.peers=[];let l=(h,c,u,d)=>{let f=this.sets[c],p=u==="read"||u==="dine"||u==="sit",v=u!=="staff"&&Tn(h+2.32)>(p?.25:.42)?V0[X0(lf.length*Tn(h*13.56))]:f.base;p&&this.all.slice(-3).some(g=>g.swatch===v)&&(v=V0[(h*7+c)%lf.length]);let m=.901+Tn(h+64)*.141;return{index:h,set:f,look:c,kind:u,swatch:v,scale:m,extra:f.extra,motion:0,phase:0,phase0:d,yaw:0,path:null,l:0,x:0,z:0,ox:0,oz:0,range:0,active:!1}};i.lost.forEach(({o:[h,c],v:[u,d],look:f},p)=>{let v=l(this.all.length,f,"staff",bs*Tn(h+c));Object.assign(v,{x:h,bx:h,z:c,bz:c,yaw:ys(u,d),stationary:!0,ground:0,owner:p}),this.all.push(v)});for(let[h,c,u,d,f,p,v=0,m,g=0]of a){let x=l(this.all.length,d,f,bs*Tn(h+c));Object.assign(x,{x:h,bx:h,z:c,bz:c,yaw:u,l:p,stationary:!0,seat:v,ground:m,table:g}),v>.56&&(x.scale=.982+.081*Tn(x.index+18)),this.all.push(x)}for(let[h,c,u,d,f,p,v]of o){let m=this.routes[h],g=p==="browse"?5.35:p==="lift"?.8:1.12+4.72*Tn(u+f);p==="lift"&&(d=.72,g=1.97),p==="commute"&&(g=1.6);let x=l(this.all.length,c,p,f);if(Object.assign(x,{speed:d,path:m,strides:Math.max(1,Math.round(m.length/(.626*x.scale))),offset:u*(m.length/d+g),pause:g,segment:0,lane:.207+.565*Tn(f*3.89)}),(p==="commute"||v)&&(x.lane=.594+.154*Tn(f*3.89)),v){let{x:_,z:b,nx:w,nz:S}=this.elevators.cars[v.car];x.trip={...v,unit:{x:_,z:b,nx:w,nz:S}},x.gateLane=1.366+.066*Tn(f*2.41),x.hand=x.extra==="phone"||x.extra==="coffee"?-1:1}this.all.push(x)}}update(t){let e=this.g,i=this.world.cam.position,n=this.world.quality,a=e.page&&e.mode!=="home"||e.develop?0:G(t-(this.last??t-.0167),0,.15);this.last=t,this.clock+=a;let o=this.clock;this.world.uni.treadPhase.value=P0(o),this.self.mirror(o);let l=this.world.liminal?0:e.opts.visitors?2:Object.values(e.save.lost).includes(1)?1:0;if(this.castMode!==l){this.castMode=l,this.near.length=this.seen.length=0;for(let K of this.all)K.active=!1,K.hold=K.brake=K.smile=0,K.heel=null;if(this.portraits.model=this.portraits.subject=null,this.portraits.dwell=0,!l){for(let{obj:K}of this.sets)K.count=0,K.visible=!1;this.shade.image.data.fill(0),this.shade.needsUpdate=!0}}if(this.elevators.update(o,a,l===2),!l)return;this.portraits.update(o,a,this.seen);let h=this.shade.image.data;for(let{obj:K}of this.sets)K.count=0,K.visible=!1;h.fill(0),this.shade.needsUpdate=!0;let c=this.near,u=this.seen;c.length=0,u.length=0;let d=[18,26,36,47][n],f=[34,62,101,Jr-1][n],p=G(.6745/Math.tan(this.world.cam.fov*li/360),.86,2.5),v=[7.8,11.4,16.2,23.4][n]*p,m=e.mode==="rush",g=e.player,x=!e.fair.active&&e.mode!=="home"&&!e.cut,_=x?g.vx:0,b=x?g.vz:0,w=mi(_,b),S=w>.36?_/w:-Te(this.world.cam.rotation.y),y=w>.36?b/w:-Ri(this.world.cam.rotation.y),M=m?5.81:w>.53?Oi(5.061,3.07+w*.36):2.395,N=m?1.552:1.185,E=this.portraits.model,C=E?[E.x,E.y+E.scale*1.52,E.z]:e.target?.pos,L=C&&mi(i.x-C[0],i.z-C[2])<13,U=L?mi(C[0]-i.x,C[2]-i.z):0,P=U?(C[0]-i.x)/U:0,B=U?(C[2]-i.z)/U:0;for(let K of this.all){if(K.owner!=null){if(e.save.lost[K.owner]!==1||m||!x){K.active=!1;continue}let Q=ys(i.x-K.x,i.z-K.z);K.yaw+=ve(Q-K.yaw)*(K.active?1-Qr(-a*7.83):1)}else if(l===1)continue;if(K.path&&!A2(K,o-(K.delay||0),a)){K.active=!1;continue}let R=i.x-K.bx,lt=i.z-K.bz;if(K.range=R*R+lt*lt,K.depth>5.33||K.range>d*d||m&&K.path&&!K.trip&&K.index%2){K.active=!1;continue}c.push(K)}c.sort((K,R)=>K.range-R.range);let W=c.length>f?Math.sqrt(c[f].range):d,D=e.floor,Y=this.frustum.setFromProjectionMatrix(this.mat4.multiplyMatrices(this.world.cam.projectionMatrix,this.world.cam.matrixWorldInverse),_i,this.world.cam.reversedDepth),V=this.world.floors,H=this.sphere;this.feet.set(Math.round(i.x*10)*.1,0,Math.round(i.z*10)*.1);let j=0,ct=0;for(let K=0;K<c.length;K++){let R=c[K],lt=u.length;if(K>=f){R.active=!1,R.since=o;continue}let Q=Math.sqrt(R.range);for(;j<K&&c[j].range<gi(0,Q-5.6)**2;)j++;for(;ct<c.length&&c[ct].range<(Q+5.6)**2;)ct++;let pt=R.ground??D.height(R.bx,R.bz,R.l),et=R.bx,dt=R.bz;if((R.depth>-2.22||R.l>1)&&(R.footing=-1),R.depth>-2.22){let J=R.path.segments[R.segment],$=J.dz*R.dir,nt=-J.dx*R.dir,gt=e.follow?.visible?g:i,ft=(gt.x-et)*$+(gt.z-dt)*nt,Vt=Je((gt.z-dt)*$-(gt.x-et)*nt),mt=1-ji.smoothstep(Vt,.34,2.26),bt=ft<.29?Oi(1.1,ft+1.02):gi(-1.1,ft-1.02),yt=R.gateLane??R.lane,Ct=It(yt,Je(ft-yt)<1.02?bt:yt,mt),F=Ct*$,Yt=Ct*nt,Dt=R.active?Oi(1,a*5.9,a*1.86/gi(1e-4,mi(F-R.ox,Yt-R.oz))):1;et+=R.ox=It(R.ox,F,Dt),dt+=R.oz=It(R.oz,Yt,Dt)}else if(R.trip&&R.dock)O0(R,e.follow?.visible?g:i,a),et+=R.ox,dt+=R.oz,pt=R.ground;else if(R.path&&R.l<2&&R.kind!=="lift"){let J=R.lane*Math.min(1,R.motion+(R.brake||0)+.174),$=Ri(R.yaw)*J,nt=-Te(R.yaw)*J;if(R.range<(M+1.43)**2&&Je(pt-i.y+1.63)<1.62){let mt=et+$-i.x,bt=dt+nt-i.z,yt=mt*S+bt*y,Ct=bt*S-mt*y;if(yt>-.789&&yt<M&&Je(Ct)<N){let F=Ct+(Ri(R.yaw)*S-Te(R.yaw)*y)*R.motion*Oi(.41,gi(.05,yt/(w+.7)));(Je(Ct)>.49||!R.pass||o-R.lastPass>.916)&&(R.pass=F>=0?1:-1),R.lastPass=o;let Yt=G((M-yt)*.725,0,1)*G((yt+.789)*1.417,0,1),Dt=(R.pass*N-Ct)*Yt;$-=y*Dt,nt+=S*Dt}}if(U&&R!==E&&R.range<(U+2)**2&&Je((E?.y??g.y)-pt)<.84){let mt=et+$-i.x,bt=dt+nt-i.z,yt=mt*P+bt*B,Ct=bt*P-mt*B,F=E?1.15:1.478;if(yt>-.58&&yt<U+1.56&&Je(Ct)<F){let Yt=((Ct>=0?1:-1)*F-Ct)*(E?.brake??1)*G(U+1.56-yt,0,1);$-=B*Yt,nt+=P*Yt}}if(e.follow?.visible&&Je(g.y-pt)<.89){let mt=et+$-g.x,bt=dt+nt-g.z,yt=i.x-g.x,Ct=i.z-g.z,F=G((mt*yt+bt*Ct)/(yt*yt+Ct*Ct+1e-4),0,1),Yt=mt-yt*F,Dt=bt-Ct*F,ue=gi(0,1.197/gi(.08,mi(Yt,Dt))-1);$+=Yt*ue,nt+=Dt*ue}if(R.range<10&&Je(pt-i.y+1.63)<1.62){let mt=et+$-i.x,bt=dt+nt-i.z,yt=mi(mt,bt),Ct=m?2.1:1.31;if(yt<Ct){let F=gi(0,Ct/gi(.07,yt)-1)*.97;$+=mt*F,nt+=bt*F}}let gt=this.peers;gt.length=0;for(let mt=j;mt<ct;mt++){let bt=c[mt];bt===R||!(bt.stationary||bt.active)||Je(et-bt.x)<2.7&&Je(dt-bt.z)<2.7&&Je((bt.y??bt.ground??0)-pt)<.73&&gt.push(bt)}for(let mt=0;mt<2;mt++){let bt=mt?.607:.925;for(let yt of gt){let Ct=et+$-yt.x,F=dt+nt-yt.z,Yt=Ct*Ct+F*F;if(Yt>bt*bt||Yt<1e-4)continue;let Dt=bt/Math.sqrt(Yt)-1;$+=Ct*Dt,nt+=F*Dt}if(!mt){let yt=m?2.414:1.428,Ct=R.active?Oi(1-Qr(-a*6.52),a*yt/gi(1e-4,mi($-R.ox,nt-R.oz))):1;$=It(R.ox,$,Ct),nt=It(R.oz,nt,Ct)}}let ft=Oi(1,1.476/(mi($,nt)+1e-4)),Vt=Math.ceil(mi($,nt)*ft*5);for(let mt=1;mt<=Vt;mt++){let bt=ft*mt/Vt;if(!D.walk(et+$*bt,dt+nt*bt,R.l)){let yt=(mt-1)*ft/Vt,Ct=bt;for(let F=0;F<5;F++){let Yt=(yt+Ct)*.5;D.walk(et+$*Yt,dt+nt*Yt,R.l)?yt=Yt:Ct=Yt}ft=yt;break}}$*=ft,nt*=ft;for(let mt of gt){let bt=et+$-mt.x,yt=dt+nt-mt.z,Ct=bt*bt+yt*yt;if(Ct>.541*.541||Ct<1e-4)continue;let F=.545/Math.sqrt(Ct);bt*=F,yt*=F;let Yt=(R.x-mt.x)*yt-(R.z-mt.z)*bt>0?-1:1;for(let Dt=0;Dt<5;Dt++){let ue=Yt*(Dt%2?1:-1)*Math.ceil(Dt/2)*.43,st=Ri(ue),ne=Te(ue),Ft=mt.x+bt*st-yt*ne,qt=mt.z+yt*st+bt*ne;if(!((Ft-et)**2+(qt-dt)**2>2.25||!D.walk(Ft,qt,R.l))){$=Ft-et,nt=qt-dt;break}}}if(R.active&&a>0){let mt=et+$-R.x,bt=dt+nt-R.z,yt=mi(mt,bt),Ct=a*(m?3.59:3.16);if(yt>Ct&&yt<1.89){let F=R.x+mt*Ct/yt,Yt=R.z+bt*Ct/yt;if(D.walk(F,Yt,R.l))$=F-et,nt=Yt-dt;else{let Dt={x:R.x,z:R.z,l:R.l};D.move(Dt,F-Dt.x,Yt-Dt.z),Dt.l===R.l&&D.walk(Dt.x,Dt.z,Dt.l)&&($=Dt.x-et,nt=Dt.z-dt)}}if(mt=et+$-R.x,bt=dt+nt-R.z,R.footing===R.l){let F=Qr(-a*16.8),Yt=et+$+(R.paceX*a-mt)*F,Dt=dt+nt+(R.paceZ*a-bt)*F,ue=(R.range>4||(Yt-i.x)**2+(Dt-i.z)**2>1.15)&&(Yt-et)**2+(Dt-dt)**2<2.25&&D.walk(Yt,Dt,R.l);if(ue){for(let st of gt)if((Yt-st.x)**2+(Dt-st.z)**2<.57**2){ue=!1;break}}ue&&($=Yt-et,nt=Dt-dt,mt=Yt-R.x,bt=Dt-R.z)}R.paceX=mt/a,R.paceZ=bt/a,R.footing=yt<1.89?R.l:-1}else R.active||(R.footing=-1);et+=R.ox=$,dt+=R.oz=nt}let ie=Oi(1,(d-Q)*.243,(W-Q)*.514);R.trip&&(ie*=R.insideFade);let Ut=mi(et-i.x,dt-i.z);if(Je(i.y-pt-1.58)<2.05){if(ie*=G((Ut-.566)/(m?.836:.188),0,1),(e.cut||e.mode==="home")&&(ie*=G((Ut-2.23)*5.37,0,1)),e.follow?.visible&&Je(g.y-pt)<.89){let J=g.x-i.x,$=g.z-i.z,nt=G(((et-i.x)*J+(dt-i.z)*$)/(J*J+$*$+1e-4),0,1);ie*=G((mi(i.x+J*nt-et,i.z+$*nt-dt)-.591)*5.608,0,1)}if(L&&R!==E){let J=C[0]-i.x,$=C[2]-i.z,nt=J*J+$*$,gt=G(((et-i.x)*J+(dt-i.z)*$)/(nt||1),0,1),ft=mi(i.x+J*gt-et,i.z+$*gt-dt);ie*=E?It(1,G((ft-.646)*3.553,0,1),E.hold):G((ft-.768)*6.374,0,1)}}if(ie<.014){R.active=!1,R.since=o;continue}let Zt=0;for(let J=gi(0,lt-23);J<lt;J++){let $=u[J];Je(et-$.x)<.525&&Je(dt-$.z)<.525&&Je(pt-$.y)<.591&&(Zt=gi(Zt,G((.525-mi(et-$.x,dt-$.z))*8,0,1)))}let ee=R.overlap??0;if(R.overlap=R.active?G(Zt,ee-a*4.9,ee+a*5.1):Zt,R!==E&&(ie*=1-R.overlap),ie<.03){R.active=!1,R.since=o;continue}if(R.since!=null){let J=G((o-R.since)*4.7,.043,1);ie*=J*J*(3-2*J),J>=1&&(R.since=null)}if(R.x=et,R.z=dt,R.fade=ie,R.y=R.ground??D.height(et,dt,R.l),R.active=!0,H.center.set(et,R.y+.96,dt),Y.intersectsSphere(H)||V.sees(H)||this.world.silver?.sees(H)){let J=G((Ut/(v*R.scale)-.84)/.32,0,1),$=J*J*(3-2*J),nt=R.l===1?.008:R.l>1?.068:.002;R.flight=sc(D,et,R.y+nt,dt,R.l,R.yaw,this.world.uni.treadPhase.value,R.scale),this.rig.step(R,lt,o+R.phase0,i),this.mat4.makeRotationY(R.yaw).scale(this.tmp.setScalar(R.scale)).setPosition(et,R.y+nt,dt);let gt=R.swatch;for(let ft=$===1?1:0;ft<=($===0?0:1);ft++){let{obj:Vt,swatch:mt,cast:bt,concourse:yt}=ft?this.sets[R.look+this.sets.length/2]:R.set,Ct=Vt.count++;Vt.setMatrixAt(Ct,this.mat4),yt.setX(Ct,R.depth||0),mt.setXYZW(Ct,gt[0],gt[1],gt[2],ft?-$:1-$),bt.setXYZW(Ct,lt,ie,R.motion*Ri(R.phase),R.seat?-1:R.motion)}}if(u.push(R),R.l<=1||R.l===5||R.l===7){let J=Math.round((et-this.feet.x+(R.seat?.421*Te(R.yaw):0))*10)+256,$=Math.round((dt-this.feet.z+(R.seat?.421*Ri(R.yaw):0))*10)+256;if(J>8&&J<503&&$>8&&$<503){let nt=(($-8)*512+J-8)*2+(Je(R.y)>2?1:0);for(let gt=0;gt<17;gt++)for(let ft=0;ft<17;ft++){let Vt=nt+2*(512*gt+ft);h[Vt]=gi(h[Vt],Y0[gt*17+ft]*ie)}}}}for(let{obj:K,cast:R,swatch:lt,concourse:Q}of this.sets)K.count&&(K.visible=!0,K.instanceMatrix.needsUpdate=!0,R.needsUpdate=lt.needsUpdate=Q.needsUpdate=!0);this.rig.texture.needsUpdate=!0}};var R2={moon:'<path d="M20.2 16.3A9.1 9.1 0 0 1 7.7 3.8 9.25 9.25 0 1 0 20.2 16.3Z"/><path d="M16.5 2.4v6.2m-3.1-3.1h6.2m1.1 4.6v2.5m-1.25-1.25H22"/>',train:'<rect x="5" y="2" width="14" height="16" rx="4"/><path d="M5 11h14M5 6h14m-7 0v5M8 14h.8m6.4 0h.8M9 18l-4 4m10-4 4 4M8 21h8"/>',hanger:'<path d="M9 6a3 3 0 1 1 4.5 2.6Q12 9 12 11M2 16l10-5 10 5v2H2Z"/>',chair:'<path d="M6 14V5c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2v9M4 14h16v3H4ZM6 17l-1 5m13-5 1 5M3 14v-3m18 3v-3"/>',stamp:'<path d="M2 4h20v16H2zM12 7v10m3-9h4v3h-4zM5 10h4m-4 4h4m6 1h4"/>',hand:'<path d="M6.25 13.1 4.3 11C2.4 9 .61 11.07 2.37 13.27l4.89 6.37C8.7 21.24 10.4 22 13 22c5.06 0 7-3.18 7-7V7c0-2-3.44-2-3.44 0v4.28V4c0-2.45-3.43-2.45-3.43 0v6.28V2.9c0-2.51-3.45-2.51-3.45 0v7.38V5.1c0-2.37-3.43-2.37-3.43 0Z"/>',globe:'<path d="M6.3 16a8 8 0 1 1 11.4 0M6 16h12l2 5H4zM8 14l4-7 4 7M11 12h2M7 8h.1M16 6h.1"/>',arcade:'<path d="M4 7Q5 5 8 5h8q3 0 4 2l2 9q0 5-4 3l-3-4H9l-3 4q-4 2-4-3ZM5 10h5M7.5 7.5v5M15 11h.2M18 9h.2"/>',grab:'<path d="M12 1v6m0 0L4 11l-1 6 5 4m4-14 8 4 1 6-5 4"/><circle cx="12" cy="7" r="2"/><circle cx="12" cy="16" r="4"/>',music:'<path d="M9 17V6L20 3v12m-11-5 11-3"/><ellipse cx="5.8" cy="18" rx="3" ry="2.5"/><ellipse cx="16.8" cy="16" rx="3" ry="2.5"/>',play:'<path d="m8 5 11 7-11 7z"/>',next:'<path d="M4 12h16m-6-6 6 6-6 6"/>',arrow:'<path d="m8 4 8 8-8 8"/>',left:'<path d="m16 4-8 8 8 8"/>',audio:'<path d="M3 10v4m4-9v14m5-17v20m5-15v10m4-8v6"/>',mute:'<path d="m3 3 18 18M3 10v4m4-3v8m5-3v6m0-20v6m5-1v6m4-4v6"/>',options:'<path d="M3 6h4m4 0h10M3 12h11m4 0h3M3 18h5m4 0h9"/><circle cx="9" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',expand:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6M3 15v6h6"/>',home:'<path d="M2 10 12 2l10 8M5 9v12h5v-7h4v7h5V9"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4.6 2.5Q12 12.5 12 14m0 2.8v.15"/>',map:'<path d="M2 5.5 9 3l6 2 7-2v15l-7 2-6-2-7 2zM9 3v15m6-13v15"/>',pin:'<path d="M19.5 10c0 5.55-7.5 12-7.5 12s-7.5-6.45-7.5-12a7.5 7.5 0 0 1 15 0Z"/><circle cx="12" cy="9.7" r="2.59"/>',route:'<path d="M5 5h11.5a3.5 3.5 0 0 1 0 7h-9a3.5 3.5 0 0 0 0 7H20m-3-3 3 3-3 3"/><circle cx="4.5" cy="5" r="2"/>',aperture:'<circle cx="12" cy="12" r="9.67"/><path d="M14 8.54 17.3 3.9M10 8.54h10.8M8 12l5.4-9.36M10 15.46l-5.38-9.3M14 15.46H3.1M16 12l-5.41 9.36M14 8.54l5.4 9.34"/>',camera:'<path d="M4 6h3.3L9 3.8h6L16.73 6H20a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"/><circle cx="12" cy="12.7" r="4.15"/><path d="M18.8 9h.1"/>',album:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 3v18m3-14h6m-6 3h4"/>',compass:'<circle cx="12" cy="12" r="9.3"/><path d="m16.6 7.4-2.8 6.4-6.4 2.8 2.8-6.4z"/>',rush:'<path d="m13.3 2-10 12h7.3L9.5 22 20.8 9.2H12z"/>',star:'<path d="M12 1c.94 7.9 3.1 10.06 11 11-7.9.94-10.06 3.1-11 11C11.06 15.1 8.9 12.94 1 12 8.9 11.06 11.06 8.9 12 1Z"/>',trophy:'<path d="M7 3h10v6c0 4-2 7-5 7s-5-3-5-7V3Zm5 13v5m-5 0h10M7 5H3c0 5 1.4 7 5 7m9-7h4c0 5-1.4 7-5 7"/>',clock:'<circle cx="12" cy="13.5" r="8"/><path d="M10 2h4m-2 0v3m0 8.5 4-3M5 5 3 7"/>',refresh:'<path d="M4.4 8A8.5 8.5 0 1 1 4 15M4 3v5h5"/>',close:'<path d="M5 5l14 14M19 5 5 19"/>',plus:'<path d="M12 4v16M4 12h16"/>',minus:'<path d="M4 12h16"/>',locate:'<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M2 12h3m14 0h3M12 2v3m0 14v3"/>',check:'<path d="m4 12 5 5L20 6"/>',book:'<path d="M3 4h5a4 4 0 0 1 4 4v13a4 4 0 0 0-4-4H3V4Zm18 0h-5a4 4 0 0 0-4 4v13a4 4 0 0 1 4-4h5V4Z"/>',search:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M3 16v5h18v-5"/>',pause:'<path d="M8.5 4v16m7-16v16" stroke-width="2.8"/>',flag:'<path d="M5 22V4c5-4 8 4 15 0v10c-7 4-10-4-15 0"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',keys:'<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.15M10 9h.15m3.7 0H14m3.8 0h.2M6 12h.15M10 12h.15m3.7 0H14m3.8 0h.2M8 15h8"/>',dish:'<path d="M2 14c1 4 3 6 7 6h6c4 0 6-2 7-6ZM8 22h8M7 11c-4-4 4-4 0-8m5 8c-4-5 4-6 0-10m5 10c-4-4 4-4 0-8"/>',bird:'<path d="m2 5 7 6 3-9 3 9 7-6-5 12-5 5-5-5ZM9 11l3 11 3-11m-8 6 5-3 5 3"/>'},Ot=(s,t=20)=>'<svg viewBox="0 0 24 24" fill="none" width="'+t+'" height="'+t+'" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(R2[s]||"")+"</svg>",$0='<svg viewBox="-25 -25 50 50" fill="none" aria-hidden="true"><g stroke="currentColor" stroke-width=".87"><circle r="17.5"/><circle r="20.6" stroke-dasharray=".84 3.2"/><path fill="currentColor" d="M0 -24 Q1.7 -3 16 0 Q2 2 0 24 Q-2 2 -16 0 Q-2 -2 0 -24Z"/><path d="M-13 -13 13 13M13 -13 -13 13"/></g><circle r="2.1" fill="#142029"/></svg>',Se=s=>String(s).padStart(2,"0"),ht=(s,t,e="",i="")=>'<button class="'+e+'" data-do="'+s+'"'+(i?' title="'+i+'" aria-label="'+i+'"':"")+">"+t+"</button>",Gt=(s,t,e,i="round",n=20)=>ht(s,Ot(t,n),i,e),Lt=(s,t)=>Ot(s)+"<span>"+t+"</span>",Ne=s=>"<kbd>"+s+"</kbd>",Ae=s=>String(s).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]);var{sin:qs,cos:pc,PI:uf}=Math,Z0,mc,j0=`
 varying vec3 P,N;
 void main(){
  vec4 p=modelViewMatrix*vec4(position,1.);
  P=p.xyz;N=normalMatrix*normal;
  gl_Position=projectionMatrix*p;
 }
`;function df(s=!1){mc||(Z0=new ja(.105,56,36,0,Math.PI*2,0,Math.acos(-.075/.105)),mc=new be({vertexShader:j0,fragmentShader:`
    varying vec3 N,P;
    float glare(vec3 r,vec3 l,float power){return pow(max(dot(r,normalize(l)),0.),power);}
    void main(){
     vec3 n=normalize(N);
     vec3 d=normalize(P);
     vec3 r=reflect(d,n);
     float f=pow(clamp(1.+dot(d,n),0.,1.),3.7);
     float spot=glare(r,vec3(-.99,.87,.19),48.)+.46*glare(r,vec3(.91,.53,-.41),67.);
     float rim=glare(r,vec3(.91,-.32,-.33),20.)+glare(r,vec3(-.96,-.18,-.7),34.);
     float halo=smoothstep(.72,1.,dot(r,normalize(vec3(-.835,.6,.028))));
     float h=(1.-smoothstep(.113,.38,abs(r.x+.66)))*.031;
     float band=(1.-smoothstep(.007,.056,abs(r.y+.33*r.x-.24)))*(1.-smoothstep(.56,.91,r.z))*(1.-smoothstep(-.48,0.,r.x));
     vec3 col=mix(vec3(.53,.802,1.),vec3(1.,.974,.88),min(1.,.45*halo+.79*spot));
     gl_FragColor=vec4(col,clamp(.029+f*.847+.841*spot+.48*band+.206*rim+.071*halo+h,0.,1.));
    }`,depthWrite:!1,transparent:!0}));let t=mc;s&&(t=K0??(K0=mc.clone()),t.vertexShader=j0.replace("gl_Position=projectionMatrix*p;","gl_Position=projectionMatrix*p;"+$d));let e=new Bt(Z0,t);return e.position.y=.139,e.renderOrder=6,e}var K0;function ff(s){s.add(df(!0))}var pf=`
 attribute vec4 pigment;
 varying vec4 color;
 varying vec3 p;
 varying vec3 local;
 void main(){
  vec4 pos=modelViewMatrix*vec4(position,1.);
  p=pos.xyz;
  color=pigment;
  local=position;
  gl_Position=projectionMatrix*pos;
 }
`,mf=`
 varying vec4 color;
 varying vec3 p,local;
 void main(){
  vec3 N=normalize(cross(dFdx(p),dFdy(p)));
  vec3 V=normalize(-p);
  float m=floor(color.a*255.+.5);
  float metal=float(m==1.);
  float smoothMaterial=float(m==10.);
  vec3 k=normalize(vec3(-.72,1.16,.842));
  vec3 rim=normalize(vec3(.76,.563,-.661));
  vec3 fill=normalize(vec3(.61,.25,.49));
  vec3 r=reflect(-V,N);
  float f=pow(1.-clamp(dot(V,N),.0,1.),3.);
  float pedestal=float(local.y<.066);
  float snow=1.-smoothstep(.0,.072,length(local.xz));
  float shade=1.-.163*snow*step(.067,local.y)*(1.-smoothstep(.077,.104,local.y));
  vec3 base=pow(color.rgb,vec3(2.2));
  vec3 a=base*(vec3(.308,.352,.402)+max(dot(k,N),.0)*vec3(.821,.759,.68)+max(dot(fill,N),0.)*.37);
  a+=.41*vec3(.8,.96,1.)*max(0.,dot(rim,N))*(.23+f);
  float spec=pow(max(0.,dot(r,k)),54.)+.56*pow(max(0.,dot(r,rim)),29.);
  a+=mix(base,vec3(1.),.64)*(.079+.123*smoothMaterial+metal*.59)*spec;
  a+=vec3(.773,.93,1.)*(.086+metal*.194)*f;
  a+=base*metal*(.36*pow(1.-abs(r.x*.72+r.z*.45),6.)+.15);
  if(m==3.)a=base*1.42;
  a*=shade;
  gl_FragColor=vec4(pow(a,vec3(.454545)),1.);
 }
`,J0=new Bi(1,0),P2=new be({vertexShader:"void main(){gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"void main(){gl_FragColor=vec4(.99,.97,.86,1.);}"}),ta=class{constructor(t){this.g=t;let e=t.world;this.scene=new ki,this.eye=new Ue(38,1,.03,3),this.mount=new ce,this.scene.add(this.mount),this.model=new Bt(e.shared.get("Rig \u2022 Keepsake 0"),new be({vertexShader:pf,fragmentShader:mf,side:Ie})),this.model.position.y=-.122,this.model.add(df()),this.mount.add(this.model),this.flakes=new fi(J0,P2,107),this.flakes.instanceMatrix.setUsage(sn),this.model.add(this.flakes),this.part=new Ni,this.drag=null,this.angle=.043,this.turn=0,this.tilt=.105,this.aim=.14,this.spin=0,this.clock=0}set(t){this.food=!1,this.model.position.y=-.122;for(let e of this.model.children)e.visible=!0;this.model.geometry=this.g.world.shared.get("Rig \u2022 Keepsake "+t),this.angle=-.09,this.turn=.06,this.tilt=.218,this.aim=.122,this.spin=0,this.drag=null}present(t,e){this.food=!0;for(let i of this.model.children)i.visible=!1;this.model.geometry=this.g.world.shared.get("Treat \u2022 "+t),this.model.position.y=-e,this.angle=-.451,this.turn=.102,this.tilt=.25,this.aim=e>.089?.246:e>.073?.397:.753,this.spin=0,this.drag=null}flip(){let t=Math.cos(this.turn)>-.763,e=Math.PI;this.turn=t?e+Math.round((this.turn-e)/(2*e))*2*e:Math.floor((this.turn+e)/(2*e)+.5)*2*e,this.aim=t?.046:.145,this.spin=0,this.g.audio.bell(t?82:76,.071)}bind(){let t=this.el=document.getElementById("rotate");this.readout=document.getElementById("inscription"),this.flipBtn=document.querySelector('[data-do="flip"] span'),this.drag=null,t.onpointerdown=e=>{this.drag||(t.setPointerCapture(e.pointerId),t.classList.add("rolling"),this.spin=0,this.turn=this.angle,this.aim=this.tilt,this.drag={x:e.clientX,y:e.clientY,t:e.timeStamp,id:e.pointerId})},t.onpointermove=e=>{if(this.drag?.id!==e.pointerId)return;let{x:i,y:n,t:r}=this.drag,a=4.24/Math.min(t.clientWidth,t.clientHeight),o=(e.clientX-i)*a;this.turn+=o,this.aim=G(this.aim+(e.clientY-n)*a,-.813,this.food?1.591:.858),this.spin=G(o*1e3/Math.max(9,e.timeStamp-r),-7.4,7.4),Object.assign(this.drag,{x:e.clientX,y:e.clientY,t:e.timeStamp})},t.onlostpointercapture=e=>{t.classList.remove("rolling"),this.drag?.id===e.pointerId&&(e.timeStamp-this.drag.t>94&&(this.spin=0),this.drag=null)}}draw(t){let e=this.g,i=e.world.renderer,n=this.eye,r=this.el.getBoundingClientRect(),a=innerWidth,o=innerHeight,l=r.left+r.width*.5,h=r.top+r.height*.49,c=Math.max(30,Math.min(r.width,r.height)*.863),u=.615;if(n.aspect=a/o,n.fov=360/uf*Math.atan(.129*o/c/u),n.position.set(0,0,u),n.setViewOffset(a,o,a*.5-l,o*.5-h,a,o),n.updateProjectionMatrix(),!this.drag){this.spin*=Math.exp(-7*t),this.turn+=t*this.spin;let m=Math.round(this.turn/uf)*uf;!this.food&&Math.abs(this.turn-m)<.34&&(this.turn+=(m-this.turn)*(1-Math.exp(-t*6)))}let d=this.angle;if(this.angle+=(this.turn-this.angle)*(1-Math.exp(-t*(this.drag?39:9))),this.tilt+=(this.aim-this.tilt)*(1-Math.exp(-t*12)),this.mount.rotation.set(this.tilt,this.angle,0,"XYZ"),this.mount.position.y=e.opts.motion===0?0:.0017*qs(e.t*2.18),this.clock+=t+Math.abs(this.angle-d)*1.75,this.food){!this.drag&&e.opts.motion>0&&(this.turn+=.132*t*(e.opts.motion/68)),i.setRenderTarget(null),i.setClearColor(727079,1),i.render(this.scene,n);return}let f=this.part;for(let m=0;m<this.flakes.count;m++){let g=(m*.6180339+this.clock*(.096+.043*qs(m*31)))%1,x=.098-.165*g,_=Math.sqrt(.0104-x*x)*(.53+.415*qs(m*37)),b=m*145.7+this.clock*.173+qs(m*.46+this.clock*.837)*.22;f.position.set(_*pc(b),.139+x,_*qs(b)),f.scale.setScalar((87e-5+48e-5*pc(m*1.67))*Math.min(1,g*7,(1-g)*7)),f.rotation.set(b,.53,b*2.1),f.updateMatrix(),this.flakes.setMatrixAt(m,f.matrix)}this.flakes.instanceMatrix.needsUpdate=!0;let p=pc(this.angle)<-.763;this.readout.hidden===p&&(this.readout.hidden=!p);let v=pc(this.turn)<-.763?"See front":"Turn over";v!==this.flipBtn.textContent&&(this.flipBtn.textContent=v),i.setRenderTarget(null),i.setClearColor(727079,1),i.render(this.scene,n)}},gc=class{constructor(t,e){this.node=t.devices.get("Keepsake "+e)[0],this.node.add(df()),this.heading=this.node.rotation.y,this.sign=new ce;let i=new Bt(J0,new bn({color:16766310}));i.scale.set(.068,.145,.068);let n=new Bt(new oi(.136,.006,6,24),i.material);this.sign.add(n,i),this.sign.layers.enable(1),t.scene.add(this.sign)}step(t,e,i){if(t.liminal){this.sign.visible=this.node.visible=!1;return}let n=t.save.lost[i],r=n===1,a=!t.rush.active&&!t.fair.active&&!t.cut,[o,l]=r?e.o:e.p,h=t.t+i*.3,c=t.world.cam.position,u=Math.hypot(o-c.x,l-c.z);this.node.visible=!r&&Math.hypot(e.p[0]-c.x,e.p[1]-c.z)<23,this.node.rotation.y=this.heading+.239*qs(h*.71),this.sign.visible=a&&!t.hidden&&!t.shutter&&!t.develop&&n!==2&&u<16&&c.y<4,this.sign.visible&&(this.sign.position.set(o,(r?2.207:1.823)+.057*qs(2.63*h),l),this.sign.rotation.y=Math.atan2(c.x-o,c.z-l),this.sign.children[0].rotation.y=h*1.73,this.sign.children[1].rotation.y=h*.95)}};var vf="coex-afterglow-v1";function xf(s,t){try{let e=JSON.parse(localStorage.getItem(vf+"-"+s));if(e&&typeof e=="object")return{...t,...e}}catch{}return t}function yf(s,t){try{return localStorage.setItem(vf+"-"+s,JSON.stringify(t)),!0}catch{return!1}}var gf=class{constructor(){this.mem=new Map,this.db=new Promise(t=>{try{let e=indexedDB.open(vf,1);e.onupgradeneeded=()=>e.result.createObjectStore("prints"),e.onsuccess=()=>t(e.result),e.onblocked=e.onerror=()=>t(null)}catch{t(null)}})}async transact(t,e){let i=await this.db;return i?new Promise(n=>{try{let r=i.transaction("prints",e===void 0?"readonly":"readwrite"),a=r.objectStore("prints"),o=e===void 0?a.get(t):e===null?a.delete(t):a.put(e,t);r.oncomplete=()=>n(e===void 0?o.result:!0),r.onabort=r.onerror=()=>n(null)}catch{n(null)}}):null}async get(t){return this.mem.get(t)??await this.transact(t)}async save(t,e){return this.mem.set(t,e),this.transact(t,e)}async discard(t){return this.mem.delete(t),this.transact(t,null)}},fn=new gf,Qn=s=>s>=900?3:s>=670?2:1,Q0=s=>s>=900?"Perfect light":s>=670?"Beautiful frame":"Light found",An=s=>Object.values(s.shots).length,bf=s=>Object.values(s.shots).reduce((t,e)=>t+e.score,0);function _f(s,t=1920){let e=document.createElement("canvas"),i=Math.min(1,t/Math.max(s.width,s.height));e.width=Math.round(s.width*i),e.height=Math.round(s.height*i);let n=e.getContext("2d",{alpha:!1});return n.imageSmoothingEnabled=!0,n.imageSmoothingQuality="high",n.drawImage(s,0,0,e.width,e.height),e.toDataURL("image/jpeg",.937)}function $s(s,t="Afterglow"){let e=document.createElement("a");e.download=t.replace(/[^A-Za-z0-9 ._-]/g,"")+".jpg",e.href=s,document.body.append(e),e.click(),e.remove()}var Ys=new k,vc=new k;function So(s,t=!1){let e=s.world.cam,i=s.target;if(!i)return null;let n=s.lanterns.pos;Ys.copy(n).project(e),vc.copy(n).applyMatrix4(e.matrixWorldInverse);let r=n.distanceTo(e.position),a=Math.hypot(Ys.x*e.aspect,Ys.y),o=r*Math.tan(e.fov*Math.PI/360)/Math.tan(61*Math.PI/360),l=G(1-a*.991,0,1),h=G(1-Math.abs(Math.log(o/i.range))*.946,0,1),c=s.lanterns.pulse(i,s.time),u=r<14.6&&r>=1.52&&o>1.432&&o<14,d=i.goal.l===s.player.l,f=a<.592&&Math.abs(Ys.x)<.713&&vc.z<-.18,p=f&&u&&d&&s.lanterns.root.visible,v=p&&t&&s.world.depthAt(Ys)<-vc.z-i.size*1.35;v&&(p=!1);let m=Math.min(1e3,Math.round(44+435*l+257*h+309*c)),g=d?u?f?v?"Clear your view":c>.88&&h>.74&&l>.73?"Take the shot":h<.627?o>i.range?"Zoom in or move closer":"Zoom out or step back":l<.78?"Center the light":"Wait for gold":"Center the "+i.type.toLowerCase():r>=14.6||o>=14?"Move closer":"Step back":i.goal.l?"Take the escalator up":"Return to B1";return{d:r,radius:a,aim:l,fit:h,pulse:c,ok:p,score:m,tip:g,inside:f,close:u,sameLevel:d,x:Ys.x,y:Ys.y,front:vc.z<0}}var Zs=[{title:"Blue Line",tier:"01",name:"Samseong to the library",description:"Cut the corner at Champion and sprint past Kakao Friends.",tint:"#8fdaff",controls:[[51,256.18],[90,256.18],[116,232.4],[154,194.1],[164.9,187.45],[187.7,187.5]],count:12},{title:"Neon Bend",tier:"02",name:"Megabox to the aquarium",description:"Weave between the pillars and turn up the aquarium arcade.",tint:"#75efe0",controls:[[409.2,207],[410.7,225.31],[477,226.05],[538,225.9],[560.43,225.1],[573.2,210.4],[589.9,132.5]],count:19},{title:"Golden Hour",tier:"03",name:"Zara to the reading gallery",description:"Thread the blue lane, pass the book towers and ride up to the gallery.",tint:"#ffd394",controls:[[318.5,228],[273,202.9],[246,192.6],[214,187.11],[193.8,187.5],[187.614,172.07],[192.15,148.8],[198.4,149.51],[198.4,165.46,1],[192.47,172.91,1]],count:20},{title:"Night Circuit",tier:"04",name:"Around the entire atrium district",description:"Cross the south arcade, wind around Live Plaza and finish by the library.",tint:"#ffabca",controls:[[165,187.4],[193.8,187.5],[215,228.4],[239,270.4],[266.48,291.5],[327.4,291.8],[349.44,291.1],[353,255.4],[337.92,233.8],[280.9,205.29],[244,192.6],[210.3,187.48],[179,187.4]],count:32},{title:"Undertow",tier:"05",name:"Through the SEA LIFE tunnel",description:"Cut under the rays and thread between the columns of the jelly gallery.",tint:"#54defe",controls:[[584.01,169.22],[576.22,167.84],[563.34,167.67],[559.52,163.71],[559.52,126.24],[573.277,126.15],[575.485,133.741],[575.413,154.243],[567.22,159.292],[558.98,165.224],[557.6,181.89],[560.02,188.37],[569.65,190.81]],count:15},{title:"Last Train",tier:"06",name:"Across the northern arcades",description:"From the library\u2019s north end, loop past the boutiques and make for Megabox.",tint:"#bdacf9",controls:[[185.62,131.05],[156.17,130.984],[126.317,103.488],[126.13,78.332],[202.43,78.584],[268.6,97.578],[322.9,97.823],[351.18,98.01],[351.9,138.783],[340.28,165.224],[393.32,165.864],[410.16,166.232],[410.776,216.564]],count:34}];function I2(s,t){let e=[];for(let o of t.controls){let l=s.closest(o[0],o[1],o[2]||0,6);if(!l)throw Error("Unreachable "+t.title+" waypoint");if(!e.length)e.push(l);else{let h=s.path(e.at(-1),l);if(!h)throw Error("Unlinked "+t.title+" waypoint");e.push(...h.slice(1))}}let i=qn(e),n=[];for(let o=0;o<=t.count;o++){let l=o*i/t.count,h=dn(e,l),c=dn(e,Math.max(l-2.1,0)),u=dn(e,Math.min(l+2.1,i)),d=We(c,u);if(h.l<=1&&o>0&&o<t.count&&o%4===2){let v=o%8===2?1:-1,m={x:h.x+Math.cos(d)*v*1.164,z:h.z-Math.sin(d)*v*1.164,l:h.l};s.straight(c,m,.51)&&s.straight(m,u,.51)&&!s.store(m)&&(h=m)}s.walk(h.x,h.z,h.l)||(h=s.closest(h.x,h.z,h.l,.75));let f=h.x,p=h.z;n.push({x:f,z:p,y:s.height(f,p,h.l),yaw:d,l:h.l})}let r=i/8;e.some(o=>o.l===1)&&(r+=2.5);let a=t.tier==="05"?.06:t.tier==="06"?.035:0;return{curve:e,gates:n,d:i,goals:[.869+a,1.106+a,1.443+a].map(o=>Math.ceil(r*o*10)/10)}}var yc=["Gold","Silver","Bronze"],bc=(s,t)=>s.findIndex(e=>t<=e+1e-5),tg=new WeakMap;function _c(s,t){let e=tg.get(s);return e||(e=new Map,tg.set(s,e)),e.has(t)||e.set(t,I2(s,t)),e.get(t)}function eg(s,t){let e=Math.min(...s.map(f=>f.x)),i=Math.max(...s.map(f=>f.x)),n=Math.min(...s.map(f=>f.z)),r=Math.max(...s.map(f=>f.z)),a=Math.min(80/Math.max(.01,i-e),38/Math.max(.01,r-n)),o=f=>[46+(f.x-(i+e)*.5)*a,25+(f.z-(r+n)*.5)*a].map(p=>p.toFixed(1)),l=s.map(f=>o(f).join(",")).join(" "),[h,c]=o(s[0]),[u,d]=o(s.at(-1));return'<svg class="routeLine" viewBox="0 0 92 50" style="color:'+t+'" aria-hidden="true"><polyline points="'+l+'" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor" fill="none"/><circle cx="'+h+'" cy="'+c+'" r="3.4" stroke="currentColor" stroke-width="2" fill="#132537"/><circle cx="'+u+'" cy="'+d+'" r="3.5" fill="currentColor"/></svg>'}var To=s=>(s>0?"+":s<0?"\u2212":"\xB1")+Math.abs(s).toFixed(2)+" s";function L2(s,t,e){let i=t.x-s.x,n=t.z-s.z,r=G(((e.x-s.x)*i+(e.z-s.z)*n)/(i*i+n*n||1),0,1),a=s.x+r*i-e.x,o=s.z+r*n-e.z;return Math.abs(e.y-It(s.y,t.y,r))>.98||Math.hypot(a,o)>1.621||Math.abs(a*Math.sin(e.yaw)+o*Math.cos(e.yaw))>.594&&Math.hypot(a,o)>1.12?null:Math.abs(a*Math.cos(e.yaw)-o*Math.sin(e.yaw))<.665}var En=s=>{if(!Number.isFinite(s))return"\u2014";let t=Math.max(0,Math.floor(s*100+1e-5));return String(Math.floor(t/6e3)).padStart(2,"0")+":"+String(Math.floor(t/100)%60).padStart(2,"0")+"."+String(t%100).padStart(2,"0")};function Mf(s,t){let e=new ce;s.add(e);let i=ii(t?16768135:16773841),n=ii(t?16773066:16769989),r=new Bt(new Bi(.253,0),i);r.scale.y=1.55,r.layers.enable(1),e.add(r);let a=new Bt(new oi(1.546,t?.066:.037,8,62),i);a.layers.enable(1),e.add(a);let o=new ce;e.add(o);for(let h=0;h<4;h++){let c=new Bt(new oi(1.727,.018,6,22,1.184),n);c.rotation.z=h*Math.PI*.5,o.add(c);let u=new Bt(zi(1.15),n);u.scale.setScalar(.145),u.position.set(Math.cos(h*Math.PI/2)*1.734,Math.sin(h*Math.PI/2)*1.734,0),u.layers.enable(1),o.add(u)}let l=new Bt(new oi(1.546,.146,10,40),ii(16753191,!0));return l.material.opacity=.26,e.add(l),{holder:e,ring:o,color:i,edge:n,medal:r}}var xc=class{constructor(t){this.g=t;let e=t.world.scene;this.hoops=[Mf(e,!0),Mf(e,!1),Mf(e,!1)],this.sparks=new qe(e,188,zi(1.161)),this.ghost=new qe(e,32,zi(1.41)),this.streaks=new qe(e,56,new Bi(1,0),!0),this.streaks.o.layers.disable(1),this.streaks.o.material.opacity=.74,this.finish()}begin(t){let e=this.g;this.index=t,this.active=!0,this.course=Zs[t],this.plan=_c(e.floor,this.course),this.next=1,this.time=this.hits=this.streak=this.bestStreak=this.bonus=0,this.elapsed=-2.92,this.count=4,this.reward=null,this.result=null,this.track=[],this.splits=[],this.target=e.save.races[t],this.pace=this.target?.track,this.delta=null,this.lastTick=0,this.ref=0;let[i,n]=this.plan.gates;e.player.teleport(i,We(i,n),0),this.previous={x:i.x,y:i.y,z:i.z},e.guide.set(e.player,n,this.course.title,"race"),e.mode="rush"}finish(){this.active=!1;for(let t of this.hoops)t.holder.visible=!1;for(let t of[this.sparks,this.ghost,this.streaks])t.o.visible=!1}update(t){let e=this.g,i=e.player;if(this.elapsed+=t,this.count>0){Math.ceil(-this.elapsed)!==this.count&&(this.count=Math.max(0,Math.ceil(-this.elapsed)),e.audio.bell(this.count===0?88:76,.194),this.count||(e.toast("Go!","good",.58),e.audio.swoop()));return}this.time=this.elapsed-this.bonus;let n=this.previous;for(;this.elapsed>=this.track.length*.1&&this.track.length<3600;){let l=G((this.track.length*.1-this.lastTick)/(this.elapsed-this.lastTick||1),0,1);this.track.push([n.x,n.z,n.y].map((h,c)=>Math.round(It(h,[i.x,i.z,i.y][c],l)*100)))}let r=this.plan.gates[this.next],a=L2(n,i,r);if(n.x=i.x,n.y=i.y,n.z=i.z,this.lastTick=this.elapsed,a===null)return;this.streak=a?this.streak+1:0,this.bestStreak=Math.max(this.streak,this.bestStreak),a&&(this.bonus+=.24,this.hits++,i.cool=Math.max(0,i.cool-.71)),this.time=Math.max(.01,this.elapsed-this.bonus),this.splits.push(Math.floor(this.time*100+1e-5)/100);let o=this.target?.splits?.[this.next-1];if(this.ref=Number.isFinite(o)?o:this.plan.goals[0]*(this.next/this.course.count),this.delta=this.time-this.ref,e.audio.sparkle(this.next-1),this.reward={p:r,t:e.t,perfect:a},e.toast(a?(this.streak>1?"Chain \xD7"+this.streak:"Perfect")+"   \u22120.24 s":"Gate "+this.next,a?"good":"",.89),this.next++,this.next>=this.plan.gates.length){this.time=this.splits.at(-1);let l=bc(this.plan.goals,this.time),h=e.save.races[this.index]?.time,c=!h||this.time<h;this.result={time:this.time,medal:l,record:c,pb:h},c&&(e.save.races[this.index]={time:this.time,medal:l,hits:this.hits,track:this.track,splits:this.splits,chain:this.bestStreak}),e.persist(),e.audio.win(),e.guide.clear(),this.finish(),e.open("results");return}e.guide.set(i,this.plan.gates[this.next],this.course.title,"race")}draw(t){if(!this.active)return;let e=new ae(this.course.tint).convertLinearToSRGB(),i=this.g.player,n=this.sparks;n.begin();for(let o=0;o<3;o++){let l=this.hoops[o],h=this.plan.gates[this.next+o];if(l.holder.visible=!!h,!!h){l.holder.position.set(h.x,h.y+1.54,h.z),l.holder.rotation.y=h.yaw,l.ring.rotation.z=t*.74,l.medal.rotation.y=t*2.6,l.medal.position.y=.09*Math.sin(t*3),o?l.color.color.copy(e):l.color.color.setRGB(1,.73,.22);for(let c=0;c<(o?9:26);c++){let u=1.56+.117*Math.sin(c*7+t*3),d=c*2.39996-t*1.184,f=.02+.022*Math.cos(t*3.14+c)*.8;n.put(h.x+u*Math.cos(d)*Math.cos(h.yaw),h.y+1.55+u*Math.sin(d),h.z-u*Math.cos(d)*Math.sin(h.yaw),f,f,f,16772799,h.yaw)}}}if(this.reward){let o=(t-this.reward.t)*1.94,{p:l,perfect:h}=this.reward;if(o<1)for(let c=0;c<77;c++){let u=c*2.39996,d=1.14+2.61*o,f=l.yaw,p=2.7+o*(3+7*Math.sin(c)),v=.115*(1-o);n.put(l.x+d*Math.cos(u)*Math.cos(f)-Math.sin(f)*p,l.y+1.55+d*Math.sin(u),l.z-d*Math.cos(u)*Math.sin(f)-Math.cos(f)*p,v,v,v,h?16765556:10351597,f)}}n.end();let r=this.ghost;if(r.begin(),this.pace&&this.g.opts.ghost)for(let o=0;o<18;o++){let l=this.elapsed*10-o*.55,h=Math.floor(l),c=this.pace[h],u=this.pace[h+1];if(!c||!u)continue;let d=It(c[0],u[0],l-h)/100,f=It(c[1],u[1],l-h)/100,p=It(c[2],u[2],l-h)/100,v=o?.045*(1-o/18):.181;Math.hypot(d-i.x,f-i.z)>1.2&&r.put(d,p+1+.068*Math.sin(l*.37),f,v,v,v,7789055,i.yaw)}r.end();let a=this.streaks;if(a.begin(),i.boost>0&&this.g.opts.motion>0){let o=Math.sin(i.yaw),l=Math.cos(i.yaw),h=Math.min(1,i.boost*12,(.47-i.boost)*17)*this.g.opts.motion*.01;for(let c=0;c<54;c++){let d=(c%2?1:-1)*(1.27+Math.sin(c*4.48)*.69),f=1.384+Math.cos(c*2.51)*1.187,p=(1-(this.elapsed*(1.39+c%3*.247)+c*.284)%1)*4.7+.351,v=h*(.005+Math.sin(c*4.31)*.003);a.put(i.x+l*d-o*p,i.y+f,i.z-o*d-l*p,v,v,.371*h,c%3?16768916:12710911,i.yaw)}}a.end()}};function Mc(s){let t=s.player;return{...Sn(t),seat:s.seating.bookmark,chase:s.follow.visible,body:s.follow.rotation,fitting:!!t.fitting,yaw:t.yaw,pitch:t.pitch,zoom:t.zoom,ko:s.locale[1],place:s.locale[0],unit:s.venue?.id||""}}function wf(s){let t=s.albumTab===1,e=s.detailIndex,i=t?s.save.free[e]:Xe[e],n=t?i:s.save.shots[e],r=t?i.id:"s"+e,a=t?s.save.free.length:Xe.length,o=t?i.date:n?new Date(n.date).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"}):"",l=t?i.view?.unit:i.shop,h=t?i.title:i.place,c=t?i.view?.ko:i.ko;return{id:r,i:e,n:a,free:t,photo:n,date:o,s:i,unit:l,place:h,ko:c}}function D2(s,t){let{s:e,i,free:n,photo:r,unit:a,ko:o,place:l,date:h}=t,c=s.naturalWidth,u=s.naturalHeight,d=document.createElement("canvas"),f=Math.min(c,Math.max(.7*u,c*.828))/1400,p=Math.round(44*f),v=c>=u;d.width=c+p*2,d.height=u+p+Math.round(232*f);let m=d.getContext("2d",{alpha:!1}),g="#142537",x="#fff8ec",_="#ae682f",b="#56626c";m.fillStyle=x,m.fillRect(0,0,d.width,d.height),m.drawImage(s,p,p),m.translate(p,u+p),m.scale(f,f);let w=c/f,S=(L,U,P,B,W,D="Manrope",Y=700,V=w-242)=>{m.fillStyle=W,m.font=Y+" "+B+"px "+D+', "Noto KR", "Malgun Gothic", sans-serif',m.fillText(L,U,P,V)},y=(L,U,P,B,W,D=1)=>{m.beginPath(),m.moveTo(L,U),m.lineTo(P,B),m.strokeStyle=W,m.lineWidth=D,m.stroke()};m.textAlign="left";let M=n?"C O E X    /    S E O U L    \xB7    B 1":"P A P E R    S P I R I T S    /    "+Se(i+1)+"   O F   0 8";S(M+(a?"      \u2014      "+a:""),0,52,18,_),S(e.title,0,131,75,g,"Bodoni",500);let N=[n?"Starfield COEX Mall":l,o,h].filter(Boolean).join("    \xB7    ");S(N,0,178,23,b,"Manrope",600),m.translate(w-98,113),m.rotate(-.16);let E=(L,U=2)=>{m.strokeStyle=_,m.lineWidth=U,m.beginPath(),m.arc(0,0,L,0,Math.PI*2),m.stroke()};E(87,3),E(80,1.3),E(53,1.4),m.textAlign="center";for(let[L,U]of[["A F T E R G L O W",!1],["S E O U L",!0]])for(let P=0;P<L.length;P++){let B=(P-(L.length-1)*.5)*.166;m.save(),m.rotate(U?-B:B),S(L[P],0,U?72:-60,16,_),m.restore()}function C(L,U,P){m.save(),m.translate(L,U),m.scale(P,P),m.beginPath(),m.moveTo(0,-1),m.quadraticCurveTo(.08,-.08,.73,0),m.quadraticCurveTo(.08,.08,0,1),m.quadraticCurveTo(-.08,.08,-.73,0),m.quadraticCurveTo(-.08,-.08,0,-1),m.fillStyle=_,m.fill(),m.restore()}for(let L of[-1,1])C(66*L,0,10),y(L*30,-13,L*43,-19,_,2),y(L*30,13,L*43,19,_,2);if(C(0,-4,35),!n)for(let L=0;L<Qn(r.score);L++)C((L-(Qn(r.score)-1)*.5)*16,32,6);return d.toDataURL("image/jpeg",.964)}function ig(s,t){let e=wf(s),{i,n,s:r,photo:a,id:o,free:l,place:h,unit:c,date:u}=e,d=a&&s.asCard,f=n>1,p=s.mode!=="rush",v=f?Gt("turnPrint:-","left","Previous frame","round",18)+"<small>"+Se(i+1)+" / "+Se(n)+"</small>"+Gt("turnPrint:+","arrow","Next frame","round",18):"",m=a?'<img alt="Your photo" id="printImage" draggable="false">':'<div class="unseen">'+Ot("star",43)+"<p>"+Ae(r.clue)+"</p></div>",g=a?ht("paper",Lt(d?"camera":"stamp",d?"Original":"Postcard"),d?"flat paperOn":"flat"):"",x=a?ht(d?"exportCard":"download:"+o,Lt("download",d?"Save card":"Save image"),"flat"):"",_=p&&(!l||a.view)?ht(l?"revisit":"track:"+i,Lt(l?"pin":"route",l?"Revisit":a?"Try again":"Track spirit"),"gold"):"";return'<div class="lightbox appear"><header><div><div class="over">'+(l?(a?.view?.liminal?"Liminal":"Free walk")+" &nbsp; / &nbsp; "+Ae(u):Ae(h))+(c?" &nbsp; \u2022 &nbsp; "+Ae(c):"")+"</div><h2>"+Ae(r.title)+"</h2></div><nav>"+v+Gt("back","close","Back to album")+'</nav></header><figure id="picture">'+m+'</figure><footer><div class="exposure">'+(a&&!l?"<b>"+t(Qn(a.score),17)+" &nbsp; "+a.score+" pts</b><p>"+Ae(r.line)+"</p>":a?"<b>"+Ae(e.ko||"Starfield COEX Mall")+'</b><p id="dimensions"></p>':"")+'</div><div class="buttons">'+g+x+_+"</div></footer></div>"}async function ng(s){let t=document.getElementById("printImage"),e=document.getElementById("picture"),i;e.onpointerdown=h=>{i=[h.clientX,h.clientY],e.setPointerCapture(h.pointerId)},e.onpointerup=h=>{if(!i)return;let c=h.clientX-i[0],u=h.clientY-i[1];i=null,Math.abs(c)>Math.max(Math.abs(u)*1.51,46)?s.dispatch("turnPrint",c>0?"-":"+"):Math.abs(c)+Math.abs(u)<9&&t&&e.parentElement.classList.toggle("unframed")};let n=wf(s);if(!t)return;let r=await fn.get(n.id);if(!t.isConnected)return;if(!r){t.replaceWith(document.createTextNode("Photo unavailable"));return}let a=s.asCard,o=new Image;if(o.src=r,await o.decode(),!t.isConnected)return;a?(await document.fonts.load('600 23px "Noto KR"',n.ko||"\uC11C\uC6B8").catch(()=>{}),await document.fonts.ready,t.src=D2(o,n)):t.src=r;let l=document.getElementById("dimensions");l&&(l.textContent=o.width+" \xD7 "+o.height+"   \xB7   "+(n.photo.view?"COEX B1":"Free walk"))}function sg(s,t,e,i){if(s.page!=="detail")return!1;let{n,i:r,s:a,free:o,photo:l}=wf(s);switch(t){case"turnPrint":s.detailIndex=(r+(e==="-"?-1:1)+n)%n,i(s);break;case"paper":l&&(s.asCard=!s.asCard,i(s));break;case"exportCard":{let h=document.getElementById("printImage")?.src;h&&$s(h,"Afterglow - "+a.title+" - Postcard");break}case"revisit":{if(!o||!l.view||s.mode==="rush")break;let h=l.view;if(![h.x,h.z,h.l,h.pitch,h.yaw,h.zoom].every(Number.isFinite)||!s.floor.walk(h.x,h.z,h.l)){s.toast("Viewpoint unavailable");break}s.persist(),s.rush.finish(),s.guide.clear(),s.journey.reset(),s.target=null,s.mode=h.liminal?"liminal":"roam",s.albumTab=1,s.cut=0,s.player.teleport(h,h.yaw,h.pitch),s.seating.restore(h.seat),typeof h.chase=="boolean"&&(s.player.photoView=h.chase),s.player.fitting=!!h.fitting,h.chase&&Number.isFinite(h.body)&&(s.follow.rotation=h.body,s.follow.reset=!1),s.player.targetZoom=s.player.zoom=G(h.zoom,0,1),h.optics?(s.locate(!0),s.player.camera(0),s.lens.enter(h.optics)):s.resume(),s.flash(.29),s.audio.swoop(),s.toast((s.liminal?"Liminal \xB7 ":"Free walk \xB7 ")+a.title,"good");break}default:return!1}return!0}var rg=[{name:"The blue lane",stops:[[35,"Millennium Plaza",[48.15,256.54,97.31,6.711,259.12],"Follow the blue lane from Samseong station to the library."],[63,"WHO.A.U","01-06"],[82,"The North Face",[89.126,253.451,96.88,2.4,244.33]],[109,"Mall entrance",[97.631,251.375,102.141,1.92,246.618],"The doors ahead open onto the indoor shopping arcade."],[135,"Champion","01-12"],[153,"New Era","01-14"],[170,"Studio Tomboy","01-16"]]},{name:"Starfield Library",stops:[[192,"Starfield Library",0,"Look up between the three book towers for the stars under the roof."],[225,"Starbucks","02-01"],[316,"Winter pavilion",3,"The little red pavilion sits on the far side of the holiday display."],[420,"Reading gallery",1,"From here you can follow the lights around the entire balcony."],[565,"The atrium",[189,168,184,5.86,158],"Take the escalator down to the festive arches."]]},{name:"Fashion promenade",stops:[[603,"Library passage",4],[657,"Onitsuka Tiger","06-05"],[702,"Zara","06-11"],[738,"Columbia","06-12"],[783,"The Place","06-14"],[828,"Giordano","06-18"]]},{name:"Cinema arcade",stops:[[891,"Papavalley","10-19","Rows of small dining and beauty shops line this approach to the cinema."],[905,"Tonymoly","10-23"],[927,"Polham","10-29"],[934,"Minigold","10-33"],[954,"Megabox","10-34"]]},{name:"Under the marquee",stops:[[990,"Cinema overlook",5,"The silver arcade gives way to an open industrial ceiling."],[1089,"Concessions",6,"Walk beneath the illuminated drum and look for the doors to the auditoriums."],[1206,"Shake Shack",[520.22,199.84,531.71,2.94,201.32],"Back upstairs, the food counters lead to the main arcade."]]},{name:"Northern rotundas",stops:[[1355,"LG U+","10-11"],[1467,"SPAO","09-01"],[1488,"Dining arcade",[375.7,97.5,343,3.77,97.4],"A series of ceiling rings leads west past the restaurants."],[1580,"Crocs","05-10"],[1588,"Butter","05-13","Look for the giant cat in the yellow and red gift shop."],[1641,"Uniqlo","05-09"]]},{name:"Through the boutiques",stops:[[1674,"List","04-42"],[1683,"Olive Young","04-41"],[1701,"Innisfree","04-38"],[1710,"The Saem","04-37"],[1730,"Pandora","04-08"],[1746,"Rains","04-01","Turn back toward the light of the library."]]},{name:"The last light",stops:[[1807,"Starfield Library",[179.3,151.1,184.5,4.3,158.6],"The second pass through the atrium approaches from the opposite direction."],[1892,"The holiday lights",[184,171.82,184,5.2,158]],[1944,"Kakao Friends","01-19"],[1980,"Hollys","07-03"],[2016,"LEGO","07-07"],[2034,"Goalstudio","06-09"],[2052,"Convention link",[254.93,189.86,264.07,3.62,192.25],"Cross the blue lane to the pair of glass escalators."],[2073,"Convention landing",[274.563,195.01,280.82,8.89,196.66,5],"At the top, follow the red carpet. The return escalator leads back to the shops."]]}],ag=s=>Se(s/60|0)+":"+Se(s%60);function og(s){let t=s.journey,e=rg.map((n,r)=>ht("chapter:"+r,'<span class="tier">'+ag(n.stops[0][0])+"</span><div><b>"+n.name+"</b><span>"+n.stops[0][1]+" &nbsp; \u2192 &nbsp; "+n.stops.at(-1)[1]+"</span></div>"+Ot("next"),"course")).join(""),i=t.index>=0?ht("rejoin",Lt("play","Continue from "+Ae(t.stop.name)),"gold"):"";return`<div class="box pane wide appear tourBox">
 <div class="panelHeader"><div><div class="small over">Seoul Walk &nbsp; / &nbsp; B1</div><h2>Walking tour</h2></div>${Gt("back","close","Back")}</div>
 <p>Follow the Christmas walkthrough in 3D. Choose a chapter to start. Times refer to the original video.</p>
 ${i}
 <div class="courses scroll">${e}</div>
 <p class="footnote">${s.input.touch?"Drag":"Look around"} or take photos along the way. Move to take control. ${s.input.touch?"Tap Play to continue.":"V to resume &nbsp; \xB7 &nbsp; N to skip a stop"}</p></div>`}function N2(s,[t,e,i,n],r){let a=s.floor,o,l;if(typeof i=="number"){let[,h,c]=s.meta.views[i];o=a.closest(h[0],h[2],i===1?1:0,3),l={x:c[0],y:c[1],z:c[2]}}else if(typeof i=="string"){let h=a.index.get(i);o=Le(h.outside),l={...Le(h.inside),y:2.228};for(let c=2.7;c>0;c-=.45){let u={x:o.x+h.n[0]*c,z:o.z+h.n[1]*c,l:0};if(a.straight(o,u,.162)&&!a.store(u)){o=u;break}}}else{let[h,c,u,d,f,p]=i;o=a.closest(h,c,p,3.5),l={x:u,y:d,z:f}}return{time:ag(t),name:e,caption:n,spot:o,look:l,ch:r}}function Sf(s,t,e,i=5.12,n=2.52){let r=ve(We(s,t)-s.yaw),a=1-Math.exp(-e*i);s.yaw=ve(s.yaw+G(r*a,-e*n,e*n));let o=t.y===void 0?0:Math.atan2(t.y-s.y-1.655,Math.max(.6,fe(s,t)));s.pitch+=G((o-s.pitch)*a,-e*1.37,e*1.37)}var wc=class{constructor(t){this.g=t,this.stops=rg.flatMap((e,i)=>e.stops.map(n=>N2(t,n,i))),this.reset()}reset(){this.index=-1,this.stop=null,this.wait=0,this.on=!1,this.lastLook=-10,this.view=null,this.held=!1,this.speed=0,this.blocked=0,this.faceTime=0}get touring(){return this.index>=0}get canRide(){let t=this.g;return!t.rush.active&&t.guide.active&&(this.touring||t.guide.meters>2.2||this.on)}get strolling(){return this.on||this.held}start(t){let e=this.g;e.roam(e.liminal),this.reset(),this.arriveAt(this.stops.findIndex(i=>i.ch===t))}arriveAt(t){let e=this.g,i=e.player,n=this.stops[t];if(!n)return this.done();this.on=!0,this.speed=this.blocked=0,this.lastLook=-10,this.faceTime=0,this.wait=n.caption?5.8:3.9,this.stop=n,this.index=t,this.view=n.look,e.guide.set(n.spot,n.spot,n.name,"tour"),i.teleport(n.spot,We(n.spot,n.look)),i.pitch=Math.atan2(n.look.y-i.y-1.655,Math.max(1,fe(n.spot,n.look))),i.camera(0),e.locate(!0),e.flash(.4),e.hud.reset(),e.lessonsUntil=e.t+4.1,e.hintUntil=0,e.liminal||e.audio.sparkle(n.ch)}next(){let t=this.g,e=this.stops[this.index+1];if(!e)return this.done();if(!t.guide.set(t.player,e.spot,e.name,"tour")){this.on=!1,t.toast("Take the next stop from the tour menu");return}this.index++,this.stop=e,this.view=e.look,this.wait=0,this.faceTime=0,this.lastLook=-10,this.speed=this.blocked=0,this.on=!0,t.hud.reset()}done(){let t=this.g;this.reset(),t.guide.clear(),t.hud.reset(),t.toast("End of the walk \xB7 Explore freely","good",3.8),t.audio.win()}toggle(){this.on?(this.on=!1,this.wait=0,this.g.player.vx=this.g.player.vz=0):this.play()}play(){let t=this.g;t.rush.active||!t.guide.active||(t.guide.rebuild(t.player),this.speed=this.blocked=0,this.on=t.guide.active,this.lastLook=-10,this.touring&&t.guide.meters<.4&&this.next())}bind(t,e){let i=this.g;return t==="tour"?(i.open("tour"),!0):t==="chapter"?(this.start(+e),!0):t==="rejoin"?(i.resume(),this.on||this.play(),!0):t==="follow"?(this.toggle(),!0):t==="skipStop"&&this.touring?(this.arriveAt(this.index+1),!0):!1}prepare(t){let e=this.g,i=e.guide;if(e.rush.active||!i.active){this.held=this.on=!1,this.faceTime>0&&(t.down.size||Math.hypot(t.mx,t.my,t.rx,t.ry)>.12)&&(this.faceTime=0);return}let n=t.down,r=n.has("KeyQ")&&n.has("KeyW")&&!n.has("KeyA")&&!n.has("KeyD")&&!n.has("KeyS");(n.has("KeyA")||n.has("KeyD")||n.has("KeyS")||n.has("KeyW")||Math.hypot(t.mx+t.padX,t.my+t.padZ)>.166)&&!r&&this.on&&(this.on=!1,this.wait=this.speed=0,this.faceTime=0),r&&!this.held&&!this.on&&(i.rebuild(e.player),this.speed=this.blocked=0),this.held=r,(n.has("ArrowLeft")||n.has("ArrowRight")||n.has("ArrowDown")||n.has("ArrowUp")||t.rx||t.ry)&&this.look()}look(){this.lastLook=this.g.t,this.faceTime=0}gaze(t,e){!this.view||this.faceTime<=0||(this.faceTime-=e,Sf(t,this.view,e,5.5))}advance(t,e,i){let n=this.g,r=n.guide,a=r.route,o=n.t-this.lastLook>2.71||this.held;if(this.wait>0)return o&&Sf(t,this.view,i,4.12,1.993),this.wait-=i,this.wait<=0&&this.next(),t.vx=t.vz=0,0;let l=t.x,h=t.z,c=r.meters;if(o&&c>.018){let m=dn(a,this.held?1.52:Math.min(4.8,2.712+this.speed*.43));if(this.view&&c<4.8&&!this.held){let g=G(1-c/4.8,0,1),x=We(t,m),_=We(t,this.view),b=x+ve(_-x)*(g*g*(3-2*g));m={x:t.x-3*Math.sin(b),z:t.z-3*Math.cos(b),y:t.y+1.655+g*3*((this.view.y??1.655)-1.655-t.y)/Math.max(1.1,fe(t,this.view))}}t.l>1&&(t.l<5||t.l===6)&&!m.y&&(m.y=t.y+1.65+G(n.floor.height(m.x,m.z,t.l)-t.y,-1.55,1.55)*.757),Sf(t,m,i,this.held?8.618:4.74,this.held?3.83:2.21)}let u=a[1]||r.dest,d=ve(We(t,u)-t.yaw),f=e*(this.touring?.723:1);o&&c>4.011&&(f*=.153+.847*Math.max(0,Math.cos(d*.843))),t.l>1&&(t.l<5||t.l===6)&&(f=Math.min(f,1.674)),a.length>2&&Math.abs(ve(We(u,a[2])-We(t,u)))>.75&&(f=Math.min(f,1.58+fe(t,u)*1.532)),f=Math.min(f,Math.sqrt(Math.max(0,c)*9.7)+.147),this.speed+=(f-this.speed)*(1-Math.exp(-i*7.3));let p=this.speed*i;for(;a.length>1&&p>0;){let m=a[1],g=fe(t,m),x=g<1e-5?0:Math.min(1,p/g);if(g>1e-5&&(n.floor.move(t,(m.x-t.x)*x,(m.z-t.z)*x,!1),p-=g),fe(t,m)<3e-5&&m.l===t.l&&a.length>2)a.splice(1,1);else break}let v=Math.hypot(t.x-l,t.z-h);return t.vx=(t.x-l)/i,t.vz=(t.z-h)/i,a[0]=Sn(t),r.meters=qn(a),r.meters<.046&&r.dest.l===t.l?(this.speed=t.vx=t.vz=0,this.touring?(this.wait=this.stop.caption?5.69:3.384,this.on&&!n.liminal&&n.audio.bell(79,.089)):this.held||(this.on=!1,this.view&&o&&(this.faceTime=1.52))):(this.blocked=v<16e-5?this.blocked+i:0,this.blocked>.187&&(r.rebuild(t),this.blocked>1.97&&(this.on=!1,this.held=!1,this.blocked=0,n.toast("Walking paused \xB7 Take a step to reroute")))),v}};var ia=(s=0,t=16)=>'<span class="rating">'+[1,2,3].map(e=>'<span class="'+(e<=s?"earned":"")+'">'+Ot("star",t)+"</span>").join("")+"</span>",Sc=(s,t,e="next",i="")=>ht(s,"<span>"+t+"</span>"+i+Ot(e,22),"gold mainAction"),_s=(s,t,e,i="")=>`<div class="box pane appear ${i}">
 <div class="panelHeader"><div><div class="small over">${t}</div><h2>${s}</h2></div>${Gt("back","close","Back")}</div>${e}</div>`,ea=(s,t)=>'<div class="stat"><b>'+s+"</b><small>"+t+"</small></div>",k2=s=>Gt("audio",s.opts.sound?"audio":"mute",s.opts.sound?"Mute sound":"Enable sound","round audioButton",19),F2=["Starfield Library","Sea tunnel","Megabox","Live Plaza","Millennium Plaza"];function Tf(s){return[0,8,5,11,12][s.hero%5]}function Af(s){return`<div class="viewLabel"><span class="small">${Se(s.hero+1)} <i></i> 05</span><b>${F2[s.hero]}</b></div>
 <div>${Gt("scene:-","left","Previous viewpoint","round",16)}${Gt("scene:+","arrow","Next viewpoint","round",16)}</div>`}function z2(s){let t=An(s.save),e=t===8?"View finale":t?"Continue the hunt":"Begin the hunt";return`<div class="titleScreen appear">
 <header><div class="brand">${$0}<div>COEX MALL<small>SEOUL &nbsp; \xB7 &nbsp; B1</small></div></div>
 <nav>${k2(s)}${Gt("settings","options","Settings")}${Gt("full","expand","Fullscreen")}</nav></header>
 <div class="titleBody">
  <div class="over heroOver">\uBCC4\uBE5B \uC0B0\uCC45 &nbsp; <i></i> &nbsp; WINTER NIGHTS</div>
  <h1>Afterglow</h1>
  <p>${t===8?"All eight spirits are home. Let the lights rise.":t?Se(t)+" of 08 spirits found. The next light is waiting.":"Photograph eight paper spirits hidden in the lights of Seoul\u2019s COEX Mall."}</p>
  ${Sc(t===8?"finale":"hunt",e,"next",t&&t<8?"<small>"+Se(t)+" / 08</small>":"")}
  <nav class="subActions">${ht("roam",Lt("compass","Free walk"),"textBtn")}${ht("liminal",Lt("moon","Liminal"),"textBtn nightEntry")}${ht("courses",Lt("rush","Star Rush"),"textBtn")}${ht("arcade",Lt("arcade","Arcade"),"textBtn")}${ht("album",Lt("album","Album"),"textBtn")}</nav>
 </div>
 <footer><div class="tinyLinks">${ht("journal",Lt("globe","Lost & Found"),"textBtn")}${ht("tour",Lt("route","Walking tour"),"textBtn")}${ht("help",Lt("help","How to play"),"textBtn")}${ht("credits",Lt("map","About the mall"),"textBtn")}</div><div id="caption">${Af(s)}</div></footer>
 </div>`}function U2(s){let t=s.mode==="rush",e=s.mode==="hunt",i=t?[["retry","refresh","Restart course","R"],["courses","rush","Select course",""]]:[["map","map","Floor guide","M"],...e?[]:[["lens","aperture","Photo mode","R"]],["album","album","Photo album","P"],["tour","route","Walking tour",""],...s.liminal?[]:[["journal","globe","Lost & Found","L"]],["pantry","dish","Little Plates","T"],["wardrobe","hanger","Wardrobe","O"],...s.journey.touring?[["unpin","close","Leave tour","G"]]:[],...s.guide.kind==="pin"?[["unpin","close","Clear route",""]]:[],s.liminal?["roam","compass","Switch to free walk",""]:["liminal","moon","Liminal mode",""],...e?[["roam","compass","Switch to free walk",""]]:[["hunt","star",An(s.save)===8?"Replay a spirit":"Return to hunt",""]],["courses","rush","Star Rush",""],...s.liminal?[]:[["arcade","arcade","Arcade",""]]];return i.push(["settings","options","Settings",""],["help","help","How to play",""],["title","home","Main menu",""]),_s("Paused",t?s.rush.course.title:e?"The hunt &nbsp; / &nbsp; "+Se(An(s.save))+" of 08":s.liminal?"Liminal \xB7 After closing":"Free walk",Sc("back","Resume","play")+'<div class="rows">'+i.map(([n,r,a,o])=>ht(n,Lt(r,a)+(o?Ne(o):""),"row")).join("")+"</div>","pausePanel")}function B2(s){let t=s.opts,e=(r,a,o,l,h="")=>`<label class="row slider"><span>${a}</span><input type="range" min="${o}" max="${l}" value="${t[r]}" data-option="${r}" data-unit="${h}" aria-label="${a}"><b>${t[r]}${h}</b></label>`,i=(r,a)=>ht("set:"+r,"<span>"+a+'</span><i class="switch '+(t[r]?"on":"")+'"></i>',"row toggle");return _s("Settings","Preferences",`<div class="opts scroll">
 <h4>Display</h4>${((r,a,o)=>`<div class="row"><span>${a}</span><div class="seg">${o.map((l,h)=>ht(r+":"+h,l,t[r]===h?"on":"")).join("")}</div></div>`)("quality","Quality",["Lite","Medium","High","Ultra"])}
 ${e("fov","Field of view",54,89,"\xB0")}${e("motion","Camera motion",0,100,"%")}${i("trail","Guiding lights")}${i("radar","Mini map")}${i("chase","Third-person view")}${i("gear","Show camera in hand")}${i("ghost","Personal best trail")}${i("visitors","Visitors and staff")}
 <h4>Controls</h4>${e("pace","Walking pace",45,135,"%")}${e("sensitivity","Look sensitivity",8,110)}${i("mouse","Capture mouse")}${i("rawMouse","Raw mouse input")}${i("invert","Invert vertical look")}${i("alwaysRun","Sprint by default")}
 <h4>Sound</h4>${i("sound","Audio")}${e("music","Music",0,100,"%")}${e("sfx","Effects",0,100,"%")}${e("ambience","Ambience",0,100,"%")}
 </div><div class="buttons">${ht("defaults","Reset settings","textBtn")}${ht("back","Done","gold")}</div>`,"wide")}function O2(s){let t=s.input.touch?[["Move","Left stick"],["Look","Drag the scene"],["Sprint","Running button"],["Photograph","Camera button"],["Focus","Lens button"],["Boost in a race","Lightning button"]]:[["Walk and strafe","W A S D"],["Look around","Mouse / arrows"],["Sprint / slow walk","Shift / C"],["Photograph / boost","Space / click"],["Change view","Y or 1 / 3"],["Focus","Hold F / right mouse"],["Photo mode in Free walk","R"],["Lens zoom","Scroll wheel"],["Reset lens","Z"],["Auto-walk / pause","V"],["Face next waypoint","Hold Q"],["Next tour stop","N"],["Clear route","G"],["Inspect or play nearby","E"],["Sit / stand","X"],["Lost & Found","L"],["Little Plates","T"],["Wardrobe","O"],["Change souvenir","B"],["Guide / album","M / P"],["Hide interface","H"],["Pause / release cursor","Esc"]];return _s("How to play","Field notes",`<div class="instructions scroll">
  <section><h3>Follow the light</h3><p>Gold diamonds lead to each paper spirit. Aim for the center and take a photo as the two rings meet. Good framing, distance and timing earn up to three stars.</p></section>
  <section><h3>Make your own route</h3><p>Search the floor guide for a shop. Face a dark B1 information board and choose Explore nearby to see what\u2019s around you. Pick Guide me for a walking route, or Go there to jump to its entrance. ${s.input.touch?"Tap the play button by the distance":"Press V"} to follow a route automatically. You can move at any time to take over. In Free walk, hold focus on a visitor walking toward you. Some will stop and pose.</p></section>
  <section><h3>Liminal</h3><p>Walk the mall after closing, with quiet halls and a drifting score. Change between Liminal and Free walk from Pause to keep your position. Lost &amp; Found and the arcade reopen in Free walk.</p></section>
  <section><h3>Frame a photo</h3><p>In Free walk or Liminal, ${s.input.touch?"open Photo mode from Pause":"press R for Photo mode"}. Drag to frame the shot and ${s.input.touch?"tap":"click"} to focus. Try a long lens and a wide aperture for soft lights. The hanger adds your photographer, turns them around or takes them out of the frame.</p></section>
  <section><h3>Try a winter look</h3><p>Turn on Third-person view in Settings${s.input.touch?"":" or press Y"} to see your outfit as you walk. Hold focus for first-person framing. Visit a clothing shop or open Wardrobe from Pause. Mix a style, outfit and colour. Turn your photographer to see the fit. Choose the Zara mirror for a full-length photo or hold focus for a close-up.</p></section>
  <section><h3>Take a seat</h3><p>Look toward an empty seat beside you and ${s.input.touch?"tap Sit down":"press X"}. Try a reading desk above the library, the counter at Gatten Sushi or a recliner in Megabox. Move to stand up. In Free walk, save a photo to revisit that seat.</p></section>
  <section><h3>Star Rush</h3><p>Run through the gold gates in order. Aim for the middle to cut time and refill your boost. Sprinting is automatic. A blue trail marks your best run. Splits compare each gate with your previous best, or with gold pace on your first run. Teal means you\u2019re ahead.</p></section>
  <section><h3>Arcade</h3><p>Try the prize crane at Space Drum, play piano at Live Plaza, fly through four stories in Megabox, match faces in Four Cuts or drive a model train in the west passage. ${s.input.touch?"Tap the play prompt":"Press E"} nearby, or pick a game from the Arcade menu. Toys you win become camera charms. In Free walk, ${s.input.touch?"tap the prize icon":"press B"} to hold one up for photos. Cycle through the collection to put them away.</p></section>
  <section><h3>Little Plates</h3><p>Visit a caf\xE9 or restaurant and ${s.input.touch?"tap the dish prompt":"press E"} for a miniature. Clip it to your camera or daypack. Open the passport from Pause to find more. Fill five squares in a row, column or diagonal to meet the pastry chef.</p></section>
  <div class="controls">${t.map(([e,i])=>"<div><span>"+e+"</span><b>"+i+"</b></div>").join("")}</div>
  ${s.input.touch?"":"<p>Click the view to capture your mouse. If that\u2019s unavailable, drag to look around. On a controller, use both sticks, LT to focus and RT to shoot or boost. Press X for the map and Y to interact. Hold LB for steering or tap RB to follow a route. In the directory, use the bumpers to skip through the list. Press A to select, B to go back.</p>"}
 </div>`,"wide")}function G2(s){let t=Zs.map((i,n)=>{let r=_c(s.floor,i),a=s.save.races[n],o=a?bc(r.goals,a.time):-1;return{line:r,best:a,medal:o}}),e=t.filter(i=>i.medal===0).length;return _s("Star Rush","Time trial &nbsp; / &nbsp; "+e+" of "+Zs.length+" gold",`<p>Run through each gold gate. Boost on straights and hit the center to save 0.24 seconds per gate.</p><div class="courses scroll rushList">
 ${Zs.map((i,n)=>{let{best:r,medal:a,line:o}=t[n],l=r?(yc[a]||"Best")+" &nbsp; "+En(r.time):"Gold &nbsp; "+En(o.goals[0]);return ht("race:"+n,`<span class="tier" style="color:${i.tint}">${i.tier}</span><div><b>${i.title}</b><span>${i.name}</span><small>${i.count} gates &nbsp; \xB7 &nbsp; ${l} ${r&&a!==-1?ia(3-a,12):""}</small></div>${eg(o.curve,i.tint)}${Ot("next")}`,"course")}).join("")}</div><p class="footnote">${s.input.touch?"Tap the bolt":"Space to boost"} &nbsp;\xB7&nbsp; Automatic sprint &nbsp;\xB7&nbsp; Best runs saved on this device</p>`,"wide")}function V2(s){let t=s.rush,e=t.result,i=(t.index+1)%Zs.length,r=Zs.every((h,c)=>bc(_c(s.floor,h).goals,s.save.races[c]?.time)===0)&&e.medal===0?"All six golds":e.record?"Personal best":"Course complete",a=t.target?.splits,o=a&&a.length===t.splits.length,l=t.splits.map((h,c)=>{let u=o?a[c]:(c+1)/t.splits.length*t.plan.goals[0],d=h<=u?"#7bded0":"#efad89";return'<i title="'+("Gate "+(c+1)+" \xB7 "+En(h)+" \xB7 "+To(h-u))+'" style="background:'+d+";height:"+Math.min(100,34+Math.abs(h-u)*29)+'%"></i>'}).join("");return _s(t.course.title,r,`
 <div class="scoreTime">${En(e.time)}</div>
 <div class="medal">${ia(e.medal===-1?0:3-e.medal,28)} ${yc[e.medal]||"Finisher"}</div>
 <div class="stats">${ea(t.hits+"/"+t.course.count,"Perfect")}${ea(t.bestStreak,"Best chain")}${ea("\u2212"+t.bonus.toFixed(2)+" s","Time saved")}</div>
 <div class="scoreDetail"><div class="splitRow">${l}</div>
 <div class="lastSplit"><span>${o?"Previous best":"Gold pace"} &nbsp; ${En(o?e.pb:t.plan.goals[0])}</span><b class="${t.delta<=0?"ahead":"behind"}">${To(t.delta)}</b></div></div>
 <div class="paceTimes">${t.plan.goals.map((h,c)=>"<span><b>"+yc[c]+"</b> "+En(h)+"</span>").join("")}</div>
 ${Sc("retry","Run again","refresh")}<div class="buttons">${ht("race:"+i,Lt("next","Next course"),"textBtn")}${ht("courses","Courses","textBtn")}${ht("title","Main menu","textBtn")}</div>`,"results")}function H2(s){return _s("About the mall","Seoul &nbsp; / &nbsp; South Korea",`<div class="instructions scroll">
 <p>Afterglow is an independent winter exploration game set on B1 of Starfield COEX Mall. Its 287 directory entries include a cinema, the aquarium and a bank.</p>
 <h3>The reconstruction</h3>
 <p>Store outlines and unit numbers come from the supplied floor plan. The Seoul Walk Christmas walkthrough guided the blue lane, the library, the retail arcades and the Megabox foyer. Look for video times in the floor guide.</p>
 <p>The scale, furniture, shop entrances, unfilmed rooms and attraction layouts are interpretations. This is a game map, unsuitable for real-world navigation.</p>
 <h3>Made for offline play</h3>
 <p>The Blender scene runs in Three.js. All music and sound effects are synthesized locally. The game keeps your album and records in this browser on this site.</p>
 <p class="footnote">Manrope and Bodoni Moda &nbsp; \xB7 &nbsp; SIL Open Font License<br>Three.js &nbsp; \xB7 &nbsp; MIT License</p>
 </div>`,"wide")}function W2(s){let t=s.albumTab===1,e=An(s.save),n=(t?s.save.free:Xe).map((r,a)=>{let o=t?r:s.save.shots[a],l=t?r.id:"s"+a;return ht("view:"+a,`<div class="stamp">${o?'<img data-photo="'+l+'" alt="">':Ot("star",34)}<small>${Se(a+1)}</small></div><b>${Ae(r.title)}</b>${t?"<small>"+Ae(r.date)+"</small>":o?ia(Qn(o.score)):"<span>"+Ae(r.place)+"</span>"}`,"photoCard "+(o?"":"empty"))}).join("");return _s("Album",`The hunt &nbsp; / &nbsp; ${Se(e)} of 08 &nbsp; \xB7 &nbsp; ${bf(s.save).toLocaleString("en-US")} pts`,`
 <div class="albumTabs">${ht("tab:0","Paper spirits",t?"":"on")}${ht("tab:1","Free walk &nbsp; "+s.save.free.length,t?"on":"")}${e===8?ht("finale",Lt("star","Finale"),"gold"):""}</div>
 <div class="scroll albumGrid">${n||'<p class="emptypage">Take a photo in Free walk to start your collection. Your last 24 photos stay here.</p>'}</div>
 <div class="albumFoot"><span>${Object.keys(s.save.visits).length} of ${s.meta.shops.length} venues visited</span><span>${(s.save.meters*.001).toFixed(2)} km walked</span></div>`,"albumPanel")}function X2(s){return _s("The lights return","All eight spirits found",`
 <p>From the first paper crane to the last page, you brought the winter lights home.</p>
 <div class="stats">${ea(bf(s.save).toLocaleString("en-US"),"Points")}${ea(Object.values(s.save.shots).reduce((t,e)=>t+Qn(e.score),0)+"/24","Stars")}${ea((s.save.meters*.001).toFixed(2),"km walked")}</div>
 ${s.reunionPhoto?ht("reunion",Lt("download","Save group photo"),"flat"):""}
 ${Sc("album","Open the album","album")}<div class="buttons">${ht("roam","Free walk","textBtn")}${ht("courses","Star Rush","textBtn")}${ht("title","Main menu","textBtn")}</div>`,"wide")}function hi(s){let t=document.getElementById("menu"),e=s.page,i=document.getElementById("play");if(i.hidden=!!e,t.hidden=!e,t.className="show-"+e,document.body.dataset.mode=s.mode,!e){t.innerHTML="";return}let n={title:z2,pause:U2,lens:r=>r.lens.drawHTML(),wardrobe:r=>r.studio.display(),tour:og,settings:B2,help:O2,courses:G2,album:W2,detail:r=>ig(r,ia),credits:H2,results:V2,complete:X2};if(t.innerHTML=e==="map"?s.directory.entry():n[e]?n[e](s):s.pantry.display()||s.post.display()||s.fair.display(),e==="lens"&&s.lens.bind(),e==="wardrobe"&&s.studio.bind(),s.post.closeup&&s.post.cabinet.bind(),s.pantry.showing&&s.pantry.bind(),e==="map"&&s.directory.mount(),e==="detail"&&ng(s).catch(()=>s.toast("Photo unavailable")),e==="album")for(let r of t.querySelectorAll("[data-photo]"))fn.get(r.dataset.photo).then(a=>{a&&r.isConnected?r.src=a:a||r.replaceWith(document.createTextNode("Photo unavailable"))})}var Ms={burger:"Burger",coffee:"Latte",pizza:"Pizza",cake:"Cake",juice:"Smoothie",noodle:"Noodles",rice:"Bibimbap",sushi:"Sushi",spicy:"Tteokbokki",broth:"Stew",steak:"Steak",chicken:"Chicken",bbq:"Grill",curry:"Curry",taco:"Tacos",tea:"Tea",mochi:"Mochi",pretzel:"Pretzel",scoop:"Gelato",bread:"Doughnuts",pasta:"Pasta",cutlet:"Katsu",dumpling:"Dumplings",greens:"Salad",kebab:"Kebab",chef:"Chef Mandu",crown:"King Mandu",angel:"Star Mandu"},ts=["chef","crown","angel"],lg=["One line","Five lines","Full card"],q2=["A pastry chef who first learned to bake in the little ovens above the cinema.","The morning the brioche came out perfect, the kitchen crowned him king.","After hours he drifts up to the skylight and dusts the whole library with sugar."],Y2=["juice","cake","scoop","burger"],Ef=s=>ts.includes(s)?.118:s==="juice"?.106:Y2.includes(s)?.076:["pizza","pretzel","sushi","bread","steak","cutlet"].includes(s)?.032:.057,Tc=Array.from({length:5},(s,t)=>t),$2=[...Tc.map(s=>Tc.map(t=>5*s+t)),...Tc.map(s=>Tc.map(t=>5*t+s)),[0,6,12,18,24],[4,8,12,16,20]],Z2=s=>document.getElementById(s),j2=()=>'<div class="caseFrame"><div id="rotate" aria-label="Drag to turn the miniature"></div><div class="turns">'+Gt("panTurn:left","arrow","Rotate left","spinLeft")+ht("panTurn:top",Lt("eye","Change angle"),"flat")+Gt("panTurn:right","arrow","Rotate right","spinRight")+"</div><small>Drag to inspect</small></div>",Ac=(s,t)=>'<div class="panelHeader"><div><div class="over">'+s+"</div><h2>"+t+"</h2></div>"+Gt("back","close","Back")+"</div>",na=(s,t)=>ht(s,"<span>"+t+"</span>"+Ot("next"),"gold mainAction"),sa=s=>s===12?3:s>=5?2:s?1:0,Cf=class{constructor(t,e){this.g=t,this.eye=new ds(-1,1,1,-1,.01,5e3),this.eye.position.z=1500,this.scene=new ki,this.mat=new be({vertexShader:pf,fragmentShader:mf,side:Ie}),this.plates=e.map(i=>{let n=new Bt(t.world.shared.get("Treat \u2022 "+i),this.mat);n.position.y=-Ef(i);let r=new ce;return r.add(n),this.scene.add(r),r})}bind(){this.refs=[...document.querySelectorAll(".tasteFigure")],this.focus=-1;for(let[t,e]of this.refs.entries())e.parentElement.onpointerenter=()=>this.focus=t,e.parentElement.onpointerleave=()=>this.focus=-1}draw(t){let{eye:e,g:i}=this,n=i.world.renderer,r=innerWidth/2,a=innerHeight/2;Object.assign(e,{left:-r,right:r,top:a,bottom:-a}),e.updateProjectionMatrix();for(let[o,l]of this.plates.entries()){let h=this.refs[o];if(!h){l.visible=!1;continue}let c=h.getBoundingClientRect();if(l.visible=c.width>0&&c.height>0,!l.visible)continue;let u=this.focus===o;l.position.set(.5*(c.left+c.right)-r,a-.5*(c.top+c.bottom),0);let d=Ef(i.meta.plates[o])>.071?.54:.944,f=u&&i.opts.motion>0?.91:0;l.rotation.set(d,l.rotation.y+(f-l.rotation.y)*(1-Math.exp(-t*5)),0,"XYZ"),l.scale.setScalar(Math.min(c.width,c.height)*(u?4.02:3.79))}n.setRenderTarget(null),n.setClearColor(793642,1),n.render(this.scene,e)}},Ec=class{constructor(t){this.g=t,this.ids=t.meta.plates,this.recipes=t.meta.tastings,this.shelf=new Cf(t,this.ids),this.macro=new ta(t),this.shops=t.meta.shops.filter(e=>this.recipes[e.id]),this.current=null,this.slot=null,this.item=null,this.newMark=!1,this.prompt=Z2("bites")}get taking(){return this.g.page==="tasting"}get showing(){return this.taking||this.g.page==="pantry"}get stamps(){return this.g.save.treats}get wins(){return $2.filter(t=>t.every(e=>this.stamps[this.ids[e]]))}get inside(){let t=this.g;return t.mode!=="home"&&t.venue&&this.recipes[t.venue.id]?t.venue:null}detect(){let t=this.g,e=this.inside?.id,i=e&&!t.rush.active&&!t.fair.active&&t.post.near<0&&!t.fair.near&&!t.hidden&&!t.cut&&!t.develop&&t.player.zoom<.29;if(this.prompt.hidden=!i,!i)return;let n=this.recipes[e][0],r=this.stamps[n]?"Little Plates":"Collect \xB7 "+Ms[n];this.memo!==r&&(this.prompt.innerHTML=ht("taste",Ne("E")+Lt("dish",r),"useDevice"),this.memo=r)}board(){let t=this.g,e=Object.keys(this.stamps).length,i=this.wins,n=i.length,r=sa(n),a=new Set(i.flat()),o=this.inside,l=this.ids.map((c,u)=>{let d=this.stamps[c],f=a.has(u),p=o&&c===this.recipes[o.id][0];return ht("flavor:"+c,'<i class="tasteFigure"></i><span>'+Ms[c]+"</span>"+(d?Ot(f?"star":"check",15):p?Ot("pin",15):""),"tasteSquare"+(f?" matched":d?" marked":"")+(p?" local":""),Ms[c]+(d?" collected":" \xB7 Find a restaurant"))}).join(""),h=ts.map((c,u)=>ht("chef:"+c,Ot(u<r?"star":"dish",21)+"<span>"+lg[u]+"</span>"+(u<r?Ot("arrow",13):""),u<r?"earned":"dim",Ms[c])).join("");return'<div class="tastingBook"><div class="stampTray">'+l+'</div><div class="passport">'+Ac("COEX &nbsp; / &nbsp; Food passport","Little Plates")+'<p>Choose a dish to find a stop. Collect five in a row, column or diagonal to unlock a pastry chef for your photos.</p><div class="tallyPlates"><div><strong>'+Se(e)+"</strong> / 25 plates</div><div><strong>"+Se(n)+'</strong> / 12 lines</div></div><div class="chefTiers">'+h+"</div>"+(o?na("taste","At this stop \xB7 "+Ms[this.recipes[o.id][0]]):e<25?na("closest","Find a nearby plate"):na("chef:angel","Meet Star Mandu"))+"<small>"+this.shops.length+" caf\xE9s and restaurants &nbsp; \xB7 &nbsp; B1</small></div></div>"}nearby(t){let e=this.g.mode==="home"?{x:184,z:170}:this.g.player,i=n=>fe(Le(n.inside),e);return this.shops.filter(n=>t?this.recipes[n.id][0]===t:!this.stamps[this.recipes[n.id][0]]).sort((n,r)=>i(n)-i(r))}bind(){this.taking?(this.macro.present(this.slot,Ef(this.slot)),this.macro.bind()):this.shelf.bind()}draw(t){this.taking?this.macro.draw(t):this.shelf.draw(t)}tasting(){let t=this.g,e=this.slot,i=this.item,n=this.stamps[e],r=ts.indexOf(e),a=Ms[e],o=this.shops.find(u=>u.id===n),l=na("wearTaste","Clip on as charm"),h=ht("flavors",Lt("dish","Food passport"),"textBtn"),c="";if(r>=0)c=Ac("Little Plates &nbsp; / &nbsp; "+lg[r],a)+"<p>"+q2[r]+"</p>"+l;else if(i){let u=i.id+" &nbsp; \xB7 &nbsp; "+Ae(i.sign),d=Object.keys(this.stamps).length,f=this.recipes[i.id][1].map((v,m)=>"<li><em>"+Se(m+1)+"</em>"+Ae(v)+"</li>").join(""),p=this.reward?na("chef:"+this.reward,"Meet "+Ms[this.reward]):"";c=Ac(u,a)+(this.newMark?'<div class="made over">'+Ot("check",18)+" Stamped &nbsp; \xB7 &nbsp; "+Se(d)+" of 25</div>":"")+'<div class="tastingList"><h4>Sample menu</h4><ol lang="ko">'+f+"</ol></div>"+(n?p||l:na("takePlate","Collect miniature"))}else{let u=this.nearby(e);u.includes(this.current)||(this.current=u[0]);let d=u.map(f=>ht("counter:"+f.id,"<small>"+f.id+"</small><b>"+Ae(f.sign)+"</b>"+Ot(f===this.current?"check":"arrow",17),f===this.current?"on":"")).join("");c=Ac("Little Plates &nbsp; / &nbsp; "+(n?"Collected":"On the menu"),a),o?c+="<p>Collected at "+Ae(o.sign)+" &nbsp; \xB7 &nbsp; "+o.id+"</p>"+l:c+="<p>Go inside and "+(t.input.touch?"tap the dish prompt":"press E")+" to collect this miniature.</p>",c+='<div class="scroll chooseCounter">'+d+'</div><div class="sendTo">'+ht("panGo:route",Lt("route","Guide me"),n?"flat":"gold")+ht("panGo:warp",Lt("locate","Jump inside"),"flat")+"</div>"}return'<div class="desk platesDesk">'+j2()+'<div class="letter pane plateInfo"><div class="caseBody">'+c+"</div>"+h+"</div></div>"}display(){return this.g.page==="pantry"?this.board():this.taking?this.tasting():""}key(t){let e=this.g;return e.rush.active||e.fair.active?!1:t==="KeyT"&&(!e.page||this.showing||e.page==="title"||e.page==="pause")?(e.page==="pantry"?e.back():this.handle("flavors"),!0):!e.page&&t==="KeyE"&&this.inside&&!e.fair.near?this.handle("taste"):this.showing?t==="Enter"?this.taking?this.reward?this.handle("chef",this.reward):this.stamps[this.slot]||ts.includes(this.slot)?this.handle("wearTaste"):this.item?this.handle("takePlate"):this.handle("panGo","route"):this.inside?this.handle("taste"):this.handle("closest"):this.taking&&["Space","ArrowRight","ArrowLeft","KeyA","KeyD"].includes(t)?this.handle("panTurn",t==="Space"?"top":t==="ArrowRight"||t==="KeyD"?"right":"left"):!1:!1}show(t,e=null){let i=this.g;this.item=e,this.slot=t,this.reward=null,this.newMark=!1,this.current=null,!e&&!ts.includes(t)&&(this.current=this.nearby(t)[0]),this.taking?hi(i):i.open("tasting"),i.dirty=!0}handle(t,e){let i=this.g;if(i.rush.active||i.fair.active)return!1;switch(t){case"pantry":i.open("pantry");break;case"flavors":i.stack.at(-1)==="pantry"?i.back():this.taking?(i.page="pantry",hi(i),i.dirty=!0):i.open("pantry");break;case"flavor":this.inside&&this.recipes[this.inside.id][0]===e?this.show(e,this.inside):this.show(e);break;case"closest":{let n=this.nearby(null)[0];n?this.handle("flavor",this.recipes[n.id][0]):this.show("angel");break}case"counter":this.current=this.shops.find(n=>n.id===e);for(let n of document.querySelectorAll(".chooseCounter button")){let r=n.dataset.do==="counter:"+e;n.classList.toggle("on",r),n.querySelector("svg").outerHTML=Ot(r?"check":"arrow",17)}break;case"panTurn":{let n=this.macro;n.spin=0,e==="top"?n.aim=n.aim>1.18?.321:1.502:n.turn+=e==="left"?-1.048:1.048;break}case"panGo":{let n=this.current;if(!n)return!0;i.mode==="home"&&(i.player.reset(),i.mode="roam",i.albumTab=1);let r=Le(n.inside),a={x:r.x-3*n.n[0],z:r.z-3*n.n[1]};i.travelTo({id:n.id,title:n.sign+" \xB7 "+n.id,spot:r,look:a},e==="warp"),this.detect();break}case"taste":{let n=this.inside;n&&this.show(this.recipes[n.id][0],n);break}case"takePlate":{if(!this.item||this.inside!==this.item||this.stamps[this.slot])break;let n=this.wins.length;this.stamps[this.slot]=this.item.id;let r=this.wins.length;this.newMark=!0,sa(r)>sa(n)&&(this.reward=ts[sa(r)-1]),i.persist(),i.dirty=!0,hi(i),r>n?(i.audio.win(),i.toast(r===12?"Full card \xB7 25 of 25":r===1?"First line complete":r+" lines complete","good",2.642)):i.audio.sing([76,83,88],.072);break}case"chef":{let n=ts.indexOf(e);n>=0&&n<sa(this.wins.length)?this.show(e):i.toast(["Complete a line to meet Chef Mandu","Make five lines for the crown","Collect all 25 plates for the wings"][n]);break}case"wearTaste":{if(!this.stamps[this.slot]&&(!ts.includes(this.slot)||ts.indexOf(this.slot)>=sa(this.wins.length)))break;i.save.dish=this.slot,i.mode==="home"?i.roam():i.resume(),i.kit.pose=!1,i.kit.lift=0,i.persist(),i.toast(Ms[this.slot]+" \xB7 "+(i.input.touch?"Tap the hand to unclip":"B to unclip"),"good"),i.audio.bell(83,.101);break}default:return!1}return!0}};var Ji=["Maple","Mochi","Sunny","Mint","Skipper","Peaches","Ube","Holly"];var ws=2*Math.PI,js=s=>(s=G(s,0,1),s*s*(3-2*s)),Ks=s=>document.getElementById(s);function Cc(s,t){s.textContent!==t&&(s.textContent=t)}var hg={KeyA:0,KeyW:1,KeyD:2,KeyS:3,ArrowLeft:0,ArrowUp:1,ArrowRight:2,ArrowDown:3},Rc=class{constructor(t){this.g=t;let{world:e}=t,[i,n,r]=t.meta.cabinet;this.root=new ce,e.scene.add(this.root),this.root.position.set(i,0,n),this.root.rotation.y=r,this.root.updateMatrixWorld();let a=l=>{let h=e.devices.get(l);for(let c of h)this.root.attach(c);return h};this.hub=a("Hub")[0],this.wire=a("Cable")[0],this.rail=a("Rail")[0],this.motor=a("Motor")[0],this.stick=a("Joystick")[0],this.button=a("Button")[0],this.fingers=a("Finger"),this.rings=[a("Ring 0")[0],a("Ring 1")[0]],this.hats=Array.from({length:8},(l,h)=>a("Toy "+h)),this.toys=[];for(let l=0;l<2;l++)for(let h=0;h<(l?4:8);h++){let c=l?h*2+1:h,u=this.hats[c][l];this.toys.push({i:l,k:h,r:l?.267:.596,y:l?1.024:.94,type:c,mesh:u,angle0:ws*h/(l?4:8)})}this.reticle=new ce,this.root.add(this.reticle),this.glass=ii(8386559);for(let l=0;l<4;l++){let h=new Bt(new oi(.164,.0068,6,18,1.226),this.glass);h.rotation.x=-Math.PI/2,h.rotation.z=l*ws*.25+.157,this.reticle.add(h);let c=new Bt(new Bi(.015),this.glass);c.position.set(Math.cos(l*ws*.25)*.165,0,Math.sin(l*ws*.25)*.165),this.reticle.add(c)}this.halo=new ce,this.reticle.add(this.halo);for(let l=0;l<3;l++){let h=new Bt(new oi(.102,.005,6,21,1.72),this.glass);h.rotation.set(-Math.PI/2,0,l*ws/3),this.halo.add(h)}let o=new Bt(new za(.025,.063,7),this.glass);o.rotation.z=Math.PI,this.halo.add(o),this.glint=new qe(this.root,162,zi(1.25)),this.v=new k,this.u=new k,this.touchDown=new Set,this.reset()}reset(){this.x=0,this.z=.395,this.vx=0,this.vz=0,this.y=1.754,this.bend=-.295,this.theta=.416,this.results=[],this.drops=6,this.points=this.timer=this.streak=this.topStreak=this.lastHit=this.turn=0,this.reticle.visible=!1,this.drop=null,this.directions=[0,0,0,0];for(let t of this.toys)t.won=!1,t.mesh.visible=!0;this.locked=!1,this.release()}release(){this.touchDown.clear(),this.directions.fill(0),this.vx=this.vz=0}begin(){this.reset(),this.theta=.133+Math.random()*1.766;let t=["Left","Forward","Right","Back"].map((i,n)=>'<button class="aimKey dir'+n+'" aria-label="'+i+'" data-move="'+n+'">'+Ot("arrow",24)+"</button>").join("");Ks("playhouse").innerHTML=`<div class="eventHead"><div class="scoreChip"><small class="over">Lucky Orbit</small><strong id="orbitPoints">0000</strong><span class="gameSub" id="orbitTotal">0 / 3 prizes</span></div>
   <div class="eventTools"><div class="scoreChip"><small class="over">Drops left</small><span class="bulbs">${"<i></i>".repeat(6)}</span></div>${Gt("pause","pause","Pause game")}</div></div>
   <div class="stageWord" id="stageWord" hidden></div>
   <div class="grip">${t}</div>
   <div class="aimText"><b id="aimPrompt"></b><span>${this.g.input.touch?"Hold the arrows to move":"WASD or arrows to move"} \xB7 Catch three toys</span></div>
   ${ht("fire",Lt("grab","Drop")+Ne("Space"),"gold castClaw")}`;let e=Ks("playhouse");for(let i of e.querySelectorAll("[data-move]")){let n=+i.dataset.move;i.addEventListener("pointerdown",r=>{r.preventDefault(),i.setPointerCapture(r.pointerId),this.touchDown.add(n)}),i.addEventListener("lostpointercapture",()=>this.touchDown.delete(n))}this.buttons=e.querySelectorAll(".aimKey"),this.indicators=e.querySelectorAll(".bulbs i"),this.cta=e.querySelector(".castClaw"),this.root.visible=!0,this.simulate(0,!0)}locations(){this.rings[0].rotation.y=-this.theta,this.rings[1].rotation.y=this.theta*1.736;for(let t of this.toys)t.won||(t.a=t.angle0+(t.i?-1.736:1)*this.theta,t.x=Math.cos(t.a)*t.r,t.z=Math.sin(t.a)*t.r,t.mesh.position.set(t.x,t.y,t.z),t.mesh.rotation.set(0,.495*Math.cos(t.a+.22),0,"YXZ"))}nearest(t,e,i=0){let n=9,r=null;for(let a of this.toys){if(a.won)continue;let o=a.a+i*(a.i?-1.736:1),l=Math.hypot(t-Math.cos(o)*a.r,e-Math.sin(o)*a.r);l<n&&(n=l,r=a)}return[r,n]}key(t){(t==="Space"||t==="Enter"||t==="KeyE")&&this.fire()}fire(){this.drop||this.drops<=0||(this.drops--,this.cta.disabled=!0,this.indicators[this.drops].classList.add("used"),this.drop={x:this.x,z:this.z,sec:0,grasp:null,level:Math.hypot(this.x,this.z)<.43?1.024:.94},this.g.audio.tone(326,.147,.14,0,"triangle",.005,void 0,.2,164),this.g.audio.rustle(1862,.093,.79,0,-.254,"bandpass"),this.vx=this.vz=0,this.message(""))}message(t,e=""){let i=Ks("stageWord");i.hidden=!t,t&&(i.innerHTML="<strong>"+t+"</strong><span>"+e+"</span>",i.animate([{opacity:0,transform:"translate(-50%,9px)"},{opacity:1,transform:"translate(-50%,0)"}],{duration:222,easing:"ease-out"}))}caught(t,e){let[i,n]=this.nearest(this.x,this.z,(.533-t.sec)*e);if(t.grasp=i,t.error=n,n<.154){i.won=!0,t.level=i.y,this.streak++,this.topStreak=Math.max(this.streak,this.topStreak);let r=i.type,a=n<.068,o=!this.g.save.prizes[r],l=100+Math.round((1-n/.154)*100)+Math.min(3,this.streak-1)*50+(a?50:0);this.results.push(r),this.points+=l,this.g.save.buddy==null&&(this.g.save.buddy=r),this.g.save.prizes[r]=(this.g.save.prizes[r]||0)+1,this.g.persist(),t.msg=Ji[r]+"  +"+l,t.info=o?"New souvenir":a?"Perfect catch":this.streak>1?this.streak+" in a row":"Caught",this.lastHit=this.timer,Cc(Ks("orbitPoints"),String(this.points).padStart(4,"0")),Cc(Ks("orbitTotal"),this.results.length+" / 3 prizes"),this.g.audio.sing([69,74,78,81,86].slice(0,3+Math.min(2,this.streak)),.094)}else this.streak=0,t.grasp=null,t.msg=n<.244?"So close":"Empty claw",t.info="Wait for the gold ring",this.g.audio.tone(179,.124,.48,0,"sine",.015,void 0,0,82)}controls(t){let e=this.g.input,i=this.directions;for(let h=0;h<4;h++)i[h]=this.touchDown.has(h)?1:0;for(let h of e.down)h in hg&&(i[hg[h]]=1);for(let h=0;h<4;h++)this.buttons[h].classList.toggle("pressed",!!i[h]);let n=i[2]-i[0]+e.padX,r=i[3]-i[1]-e.padZ,a=Math.max(1,Math.hypot(n,r)),o=(e.down.has("ShiftLeft")?.35:.886)/a,l=1-Math.exp(-t*25);this.vx=It(this.vx,n*o,l),this.vz=It(this.vz,r*o,l),this.x=G(this.x+this.vx*t,-.705,.705),this.z=G(this.z+this.vz*t,-.697,.697),this.bend=-.295,this.y=1.754}drawHardware(){this.rail.position.x=this.x,this.motor.position.x=this.hub.position.x=this.wire.position.x=this.x,this.motor.position.z=this.hub.position.z=this.wire.position.z=this.z,this.wire.position.y=this.y+.091,this.wire.scale.y=Math.max(.013,1.902-this.wire.position.y),this.hub.position.y=this.y,this.stick.rotation.z=-.256*this.vx,this.stick.rotation.x=-.256*this.vz,this.button.position.y=.811-(this.drop?.sec<.25?.019:0),this.fingers.forEach((t,e)=>{let i=ws*e/3+Math.PI;t.position.set(this.x+Math.sin(i)*.057,this.y,this.z+Math.cos(i)*.057),t.rotation.set(this.bend,i,0,"YXZ")})}simulate(t,e){let i=this.drop;this.timer+=t;let n=.365+Math.min(4,this.results.length)*.034;if(this.theta+=t*n,this.locations(),this.glint.begin(),this.reticle.visible=e&&!i,!e)this.x=Math.sin(this.timer*.829)*.406,this.z=Math.cos(this.timer*.671)*.33,this.y=1.751+.038*Math.cos(this.timer*2);else if(i){i.sec+=t;let r=i.sec;!i.resolved&&r>=.533&&(this.caught(i,n),i.resolved=!0),r>.936&&!i.shown&&(i.shown=!0,this.message(i.msg,i.info));let a=js((r-.429)/.183),o=js((r-.659)/.528),l=js((r-1.258)/.692),h=js((r-2.136)/.192),c=1-js(r/.474)+o;this.y=It(i.level+.328,1.754,c),this.bend=-.295+.526*a*(1-h);let u=i.grasp,d=js((r-2.469)/.642);if(this.x=It(i.x,u?.94:0,l)*(1-d),this.z=It(It(i.z,u?.509:.568,l),.568,d),u){let f=4.91*Math.max(0,r-2.206)**2;u.mesh.position.set(It(u.x,It(i.x,.94,l),o),this.y-.328+.068*o-f,It(u.z,It(i.z,.509,l),o)),u.mesh.rotation.set(.161*Math.sin(r*6.13),It(.426*Math.cos(u.a),ws,js((r-.87)/1.16)),.224*Math.sin((r-.71)*5),"YXZ"),u.mesh.visible=f<.741,f>.476&&!i.landed&&(i.landed=!0,this.g.audio.rustle(459,.095,.7,0,.49,"lowpass"),this.g.audio.bell(86,.067,.055,.64),this.g.audio.bell(90,.062,.126,.491));for(let p=0;p<80;p++){let v=p*2.399967,m=G((r-.711-.373*(p%2))*.85,0,1),g=(1-(1-m)**2)*.49,x=(1-m)*m*.102,_=u.mesh.position;this.glint.put(_.x+Math.sin(v)*g,_.y+.086+Math.cos(v)*g-.151*m*m,_.z+.288*Math.sin(p)*m,x,x,x,p%3===1?16768435:9697791,r*3.443+p,1.248)}}Cc(Ks("aimPrompt"),r<.622?"Closing the claw":u?"Prize collected":"Try leading the turntable"),r>(u?3.112:1.95)&&(this.message(""),this.cta.disabled=!1,this.drop=null,this.x=0,this.z=.568,this.drops||this.g.fair.finish(this.points,this.results.length>=5?3:this.results.length>=4?2:this.results.length>=3?1:0))}else{this.controls(t);let[r,a]=this.nearest(this.x,this.z,n*.534),o=a<.148,l=o?16758045:6218749;this.reticle.position.set(this.x,Math.hypot(this.x,this.z)<.44?1.056:.973,this.z),this.reticle.rotation.y=this.timer*1.71,this.halo.position.y=.371+Math.cos(this.timer*5)*.011,this.halo.scale.setScalar(o?1.113:.816),this.halo.rotation.y=-this.timer*3.291,this.glass.color.set(l).convertLinearToSRGB().multiplyScalar(1.26);for(let h=0;h<=11;h++){let c=1.119+h*.039,u=.009+.003*Math.sin(this.timer*4-h);this.glint.put(this.x,c,this.z,u,u*1.4,u,l,this.timer)}if(o)for(let h=0;h<10;h++){let c=h*ws/10+this.timer*.831,u=r.y+.159+Math.cos(c)*.034;this.glint.put(r.x+.146*Math.sin(c),u,r.z+.146*Math.cos(c),.013,.024,.013,l,this.timer)}Cc(Ks("aimPrompt"),o?"Drop now \xB7 "+Ji[r.type]:"Move the ring over a toy"),this.cta.classList.toggle("ready",o),o&&!this.locked&&this.timer-this.turn>.3&&(this.g.audio.bell(82,.052),this.turn=this.timer),this.locked=o}this.glint.end(),this.drawHardware()}update(t){this.simulate(t,!0);let e=this.g.world.cam,i=G((1.21-e.aspect)*1.394,0,1),n=G(this.g.opts.motion/100,0,1),r=(this.drop?.grasp?Math.sin(Math.PI*G((this.drop.sec-.721)/1.933,0,1)):0)*n;e.position.copy(this.root.localToWorld(this.v.set(.379*n*this.x,2.186-.236*r,2.534-.24*r))),e.lookAt(this.root.localToWorld(this.u.set(.205*n*this.x,1.221+.062*r,.14))),e.fov=Math.min(106,Math.max(37.916+3.4*i,Math.atan(.42/e.aspect)*360/Math.PI)),e.updateProjectionMatrix()}standby(t){let e=this.g.world.cam;this.root.visible=e.position.distanceToSquared(this.root.position)<1100,this.root.visible&&(this.timer=t,this.theta=t*.241,this.simulate(0,!1))}stop(){this.reset(),this.glint.begin(),this.glint.end();for(let t of this.toys)t.mesh.scale.setScalar(1)}};var fg=[{title:"The first train",who:"Sora",book:"A little engine between the plush toys.",note:"\u201CI left a seat for you by the window. I\u2019ll be in the travel section, finding a place for us to go.\u201D",home:"\u201CDad used to draw railways on my schoolbooks. Today he retired. We\u2019ve got two tickets and an atlas, and he still thinks we\u2019re going straight home.\u201D",numbers:["08-02","08-12","08-13"]},{title:"Snow day",who:"Minjun",book:"A tiny snowplow beside two blue bikes.",note:"\u201CIf you find this, please bring it to the building tables. I\u2019m still short two yellow bricks.\u201D",home:"\u201CMy little brother thinks there\u2019s a machine that puts snow back after the plows go by. Turn the blade around and there it is.\u201D",numbers:["07-07","07-01","07-17"]},{title:"The long swim",who:"Nari",book:"A sea turtle among the bath bombs.",note:"\u201CI\u2019ve gone to see the big fish. Meet me just inside, where the ceiling ripples blue.\u201D",home:"\u201CMum made this after our first dive together. We never did see a turtle. At dinner she drew one on every napkin until I laughed.\u201D",numbers:["10-38","10-56","10-58"]},{title:"One warm hat",who:"Jiwon",book:"A snowman with the espresso cups.",note:"\u201CBack in ten. Looking for a matching sweater on the other side of the library.\u201D",home:"\u201CLook at the hat. I made one exactly like that, only mine came out too big. It fits the snowman downstairs at our apartment.\u201D",numbers:["09-01","09-10","09-09"]},{title:"Sunday sweets",who:"Haeun",book:"A strawberry castle near a waving cat.",note:"\u201CSave room for ice cream. I\u2019ll be at the pink counter, choosing between three kinds of chocolate.\u201D",home:"\u201CEvery Sunday, Grandma and I share one scoop. For her birthday I promised her a castle. Think this one\u2019s tall enough?\u201D",numbers:["06-13","06-31","06-33"]}],Rf=fg.map(s=>s.title),cg=s=>document.getElementById(s),ug=(s,t,e,i)=>'<div class="box pane appear '+i+'"><div class="panelHeader"><div><div class="small over">'+t+"</div><h2>"+s+"</h2></div>"+Gt("back","close","Back")+"</div>"+e+"</div>",Pc=s=>s.id==="08-12"?"Youngpoong Books":s.id==="10-58"?"Aquarium":s.sign,dg=["journal","lead","inspect","receipt","parcel"],Ic=class{constructor(t){this.g=t,this.k=0,this.near=-1,this.data=t.meta.lost.map((e,i)=>({...fg[i],...e,origin:t.meta.shops.find(n=>n.id===e.a),dest:t.meta.shops.find(n=>n.id===e.b)})),this.cabinet=new ta(t),this.stands=this.data.map((e,i)=>new gc(t.world,i)),this.prompt=cg("inspectCall"),this.memo=""}get count(){return this.data.filter((t,e)=>this.g.save.lost[e]===2).length}get closeup(){return["inspect","receipt","parcel"].includes(this.g.page)}detect(){let t=this.g,e=t.player,i=!t.liminal&&!t.rush.active&&!e.l?this.data.findIndex((r,a)=>{let o=t.save.lost[a];if(o===2)return!1;let l=o===1,h=fe(e,Le(l?r.o:r.p));return t.venue?.id===(l?r.b:r.a)&&h<(l?5.38:3.91)}):-1;this.near=i;let n=i<0?"":t.save.lost[i]?"Return to "+this.data[i].who:"Inspect snow globe";this.memo!==n&&(this.memo=n,this.prompt.innerHTML=n?ht("collect",Ne("E")+Lt("globe",n),"useDevice"):""),this.prompt.hidden=i<0||t.hidden||!!t.develop||!!t.cut||!!t.fair.active||e.zoom>.23}update(t){if(this.closeup)this.cabinet.draw(t);else for(let e=0;e<this.stands.length;e++)this.stands[e].step(this.g,this.data[e],e)}book(){let t=this.g,e=this.count;return ug("Lost & Found",Se(e)+" of 05 returned",`
  <p>${e===5?"All five made it home. Choose a story to see your keepsakes.":"Five snow globes are missing their owners. Find a globe, read the plate on its back and deliver it in person."}</p>
  <div class="scroll cases">${this.data.map((i,n)=>{let r=t.save.lost[n]||0,a=r===1?i.dest:i.origin;return ht("case:"+n,"<i>"+Ot(r===2?"check":r===1?"route":"globe",24)+"</i><span><b>"+i.title+"</b><small>"+(r===2?"Returned to "+i.who:r===1?"Bring to "+i.who+" \xB7 "+Pc(a):a.id+" &nbsp; "+Pc(a))+"</small></span>"+Ot("next"),"case status"+r)}).join("")}</div>
  <small>Each delivery unlocks a keepsake for your photos.</small>`,"casePanel")}trip(t,e){let i=e?t.dest:t.origin;return'<div class="address">'+Ot("pin",21)+"<div><b>"+Pc(i)+"</b><small>"+i.id+" &nbsp; \xB7 &nbsp; "+i.ko+'</small></div></div><div class="sendTo">'+ht("parcelGo:guide",Lt("route","Set route"),"gold")+ht("parcelGo:warp",Lt("locate","Jump there"),"flat")+"</div>"}display(){let t=this.g,e=this.data[this.k],i=this.k,n=t.save.lost[i];if(!dg.includes(t.page))return"";if(t.page==="journal")return this.book();let r="Case "+Se(i+1)+" &nbsp; / &nbsp; Lost & Found";if(t.page==="lead")return ug(e.title,r,'<div class="scroll caseBody"><p>'+e.book+" Look for the brass stand just inside the shop. Press E or tap the prompt to take a closer look.</p>"+this.trip(e,!1)+"</div>","casePanel");let a=t.page==="receipt",o=t.page==="parcel",l=a?e.home:e.note,h=a?"Thank you":o?"Address found":e.title,c=a?this.count===5?"All five returned":Se(this.count)+" of 05 returned":o?"Deliver to "+e.who:r,u=a?'<div class="souvenir">'+Ot("globe",25)+"<div><b>"+e.title+'</b><small>Photo keepsake unlocked</small></div></div><div class="sendTo">'+ht("wear",Lt("camera","Hold it"),"gold")+ht("cases","Other cases","flat")+"</div>":o?this.trip(e,!0):'<div class="noteTo" id="noteTo" role="status">Which unit is stamped on the back?</div><div class="chooseStamp">'+e.numbers.map((d,f)=>ht("stamp:"+f,d,"flat")).join("")+"</div>";return`<section class="desk">
  <div class="caseFrame"><div id="rotate" aria-label="Drag to turn the snow globe"></div>
   <div class="stampLabel"><b id="inscription" hidden>${e.b}</b></div>
   <div class="turns">${Gt("spin:-","next","Rotate left","spinLeft")}${ht("flip",Lt("refresh","Turn over"),"flat")}${Gt("spin:+","next","Rotate right","spinRight")}</div>
   <small>Drag to rotate</small>
  </div>
  <section class="letter pane">
   <div class="panelHeader"><div><small class="over">${c}</small><h2>${h}</h2></div>${Gt("back","close","Close")}</div>
   <div class="scroll caseBody">
    <blockquote>${l}<cite>${e.who}</cite></blockquote>${u}
   </div>
  </section></section>`}replace(t){let e=this.g;e.page=t,hi(e),e.dirty=!0}send(t){let e=this.g,i=this.data[this.k],n=e.save.lost[this.k]===1,r=n?i.dest:i.origin,a=Le(r.inside),o=Le(n?i.o:i.p);e.mode==="home"&&(e.player.reset(),e.mode="roam",e.albumTab=1);let l={id:r.id,title:Pc(r)+" \xB7 "+r.id,spot:a,look:o};e.travelTo(l,t),t?(e.player.pitch=n?-.027:-Math.atan2(.33,fe(a,o)),e.player.camera(0)):e.journey.view={...o,y:n?1.51:1.29},this.detect()}key(t){let e=this.g;if(e.liminal&&t==="KeyL"&&!e.page)return e.toast("Lost & Found reopens in Free walk"),!0;if(e.liminal||!e.ready||e.rush.active||e.fair.active)return!1;if(t==="KeyL"&&(!e.page||["title","pause","journal"].includes(e.page)))return e.page==="journal"?e.back():e.open("journal"),!0;if(!e.page&&t==="KeyE"&&this.near>=0)return this.handle("collect");if(!dg.includes(e.page))return!1;if(this.closeup){if(t==="ArrowLeft"||t==="KeyA")return this.handle("spin","-");if(t==="ArrowRight"||t==="KeyD")return this.handle("spin","+");if(t==="Space"||t==="KeyF")return this.handle("flip");if(e.page==="inspect"&&/^Digit[123]$/.test(t))return this.handle("stamp",String(+t[5]-1))}return t!=="Enter"?!1:e.page==="journal"?this.handle("case",String(Math.max(0,this.data.findIndex((i,n)=>e.save.lost[n]!==2)))):e.page==="lead"||e.page==="parcel"?this.handle("parcelGo","guide"):e.page==="receipt"?this.handle("wear"):this.handle("flip")}handle(t,e){let i=this.g,n=this.k,r=this.cabinet;if(i.liminal||i.rush.active||i.fair.active)return!1;switch(t){case"journal":i.open("journal");break;case"cases":i.stack.at(-1)==="journal"?i.back():this.replace("journal");break;case"case":{n=this.k=+e,r.set(n),i.open(["lead","parcel","receipt"][i.save.lost[n]||0]);break}case"parcelGo":this.send(e==="warp");break;case"flip":r.flip();break;case"spin":r.spin=0,r.turn+=(e==="-"?-1:1)*Math.PI/4;break;case"collect":{if(this.detect(),this.near<0||i.page)return!0;n=this.k=this.near,r.set(n),i.save.lost[n]===1?(i.save.lost[n]=2,i.audio.sing([67,71,74,78,81,86],.105),i.guide.kind==="pin"&&i.guide.title.includes(this.data[n].b)&&i.unpin(),i.open("receipt")):(i.guide.kind==="pin"&&i.guide.title.includes(this.data[n].a)&&i.unpin(),i.open("inspect"),i.audio.sing([71,79,83]));break}case"stamp":{if(i.page!=="inspect")return!0;let a=this.data[n];a.numbers[+e]!==a.b?(cg("noteTo").textContent="Look again at the gold plate on the back.",r.spin=0,r.aim=.044,r.turn=Math.PI+Math.round((r.turn-Math.PI)/(2*Math.PI))*2*Math.PI,i.audio.bell(56,.094)):(i.save.lost[n]=1,i.persist(),i.audio.sing([74,81,85,90],.092),this.replace("parcel"));break}case"wear":{if(i.save.lost[n]!==2)return!0;i.save.dish=null,i.save.buddy=n+Ji.length,i.opts.gear||(i.opts.gear=!0,i.apply()),i.kit.pose=!0,i.persist(),i.mode!=="roam"?i.roam():i.resume(),i.toast(Rf[n]+" \xB7 Ready for a photo","good",2.3);break}default:return!1}return!0}};var K2=`
 varying vec4 paint,tailoring;
 varying highp vec3 relative;
 void main(){
  vec3 face=normalize(cross(dFdx(relative),dFdy(relative)));
  vec3 detail=normalize(tailoring.xyz);
  vec3 N=normalize(mix(face,detail*sign(dot(detail,face)),.78*smoothstep(.48,.9,abs(dot(detail,face)))));
  vec3 V=normalize(-relative);
  float f=pow(clamp(1.-dot(N,V),0.,1.),2.64);
  float m=floor(paint.a*255.+.5);
  vec3 k=normalize(vec3(-1.,1.2,.91)),fill=normalize(vec3(.68,.34,.81)),rim=normalize(vec3(.95,1.,-.94));
  float occlusion=1.-.54*pow(clamp(tailoring.a,0.,1.),.927);
  vec3 a=pow(paint.rgb,vec3(2.2))*(vec3(.34,.38,.47)+vec3(1.01,.945,.813)*max(dot(k,N),0.)+.44*max(dot(fill,N),.0));
  vec3 r=reflect(-V,N);
  float metal=float(m==1.);
  float spec=pow(max(0.,dot(r,k)),35.)+.6*pow(max(0.,dot(r,rim)),21.);
  a+=vec3(.96,.775,.463)*.713*max(dot(rim,N),0.)*(.186+f);
  a+=mix(paint.rgb,vec3(1.),.59)*(.091+.09*float(m==10.)+metal*.561)*spec;
  a+=vec3(.68,.846,1.)*(.057+metal*.166)*f;
  a*=occlusion;
  gl_FragColor=vec4(pow(a,vec3(.454545)),1.);
 }`,Lc=[rf,af,hc],pg=s=>document.getElementById(s),J2=new Set(["fashion","sports","salon","hats","photo"]),Dc=class{constructor(t){this.g=t,this.self=t.visitors.self,this.eye=new Ue(31,1,.025,12),this.eye.layers.enable(3),this.scene=new ki,this.turn=0,this.copy=new be({vertexShader:Wr,depthWrite:!1,depthTest:!1,uniforms:{picture:{value:null}},fragmentShader:"varying vec2 st; uniform sampler2D picture; void main(){gl_FragColor=texture2D(picture,st);}"});let e=t.world,i=o=>new be({vertexShader:Zn,fragmentShader:K2,uniforms:e.uni,defines:o,side:Ie});this.skin=i({GUEST:1}),this.brass=i({GEAR:1,SELF:1});let n=(o,l,h,c)=>{let u=new Bt(new Cr(o,o,h,96),new bn({color:new ae(c).convertLinearToSRGB()}));return u.position.y=l+h*.5,this.scene.add(u),u};n(.583,-.073,.036,1648185),n(.583,-.037,.006,13807997),n(.58,-.031,.03,3227732);let r=n(.579,-.002,.002,4609123);r.material=new be({vertexShader:"varying vec2 p;void main(){p=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float theta;
    void main(){
     float a=sin(theta),b=cos(theta);
     vec2 x=mat2(b,a,-a,b)*p;
     vec2 foot=vec2(abs(x.x)-.105,(x.y-.054)*.514);
     float shadow=1.-.726*exp(-112.*dot(foot,foot));
     float lit=.457+.537*smoothstep(0.,.48,length(p))-.22*p.x;
     gl_FragColor=vec4(mix(vec3(.274,.36,.448)*lit*shadow,vec3(.65,.54,.36),1.-smoothstep(.002,.004,abs(length(p)-.552))),1.);
    }`,uniforms:{theta:{value:0}}}),this.platform=r;let a=this.trigger=pg("styleCall");a.innerHTML=ht("wardrobe",Ne("E")+Lt("hanger","Try a look"),"useDevice")}get here(){return J2.has(this.g.venue?.kind)}detect(){let t=this.g;this.trigger.classList.toggle("mirrorPrompt",t.world.silver.visible.length>0),this.trigger.hidden=!(this.here&&!t.page&&!t.hidden&&!t.develop&&!t.cut&&!t.rush.active&&!t.fair.active&&!t.fair.near&&t.post.near<0&&t.player.zoom<.27&&!t.journey.strolling)}key(t){let e=this.g;return!e.page&&!e.fair.active&&e.mode!=="rush"&&(t==="KeyO"||t==="KeyE"&&!this.trigger.hidden)?this.handle("wardrobe"):e.page!=="wardrobe"?!1:t==="Enter"||t==="KeyO"?this.handle("wear"):t==="ArrowLeft"||t==="ArrowRight"?this.handle("look",this.field+(t==="ArrowLeft"?"-":"+")):((t==="ArrowDown"||t==="ArrowUp")&&(this.field=(this.field+(t==="ArrowDown"?1:2))%3,this.labels()),t==="Space"&&this.handle("shuffle"),!0)}handle(t,e){let i=this.g;if(t==="wardrobe")return this.field=0,this.zoom=this.aim=0,this.turn=this.angle=-.196,this.drag=null,this.spin=0,i.open("wardrobe"),!0;if(i.page!=="wardrobe")return!1;if(t==="wear")return i.back(),!0;if(t==="pose"){let r={x:277.32,z:218.716,l:0};return i.floor.walk(r.x,r.z,0)?(i.persist(),i.guide.clear(),i.journey.reset(),i.liminal||(i.mode="roam"),i.cut=0,i.albumTab=1,i.target=null,i.player.teleport(r,Math.atan2(.9648,.2631),-.259),i.player.fitting=!0,i.resume(),i.flash(.19),i.audio.swoop(),i.toast((i.input.touch?"Tap the shutter":"Press Space")+" to save a mirror photo","good mirrorNote",3),!0):(i.toast("Mirror unavailable"),!0)}let n=[...this.self.pick];if(t==="shuffle"){for(let r=0;r<3;r++)n[r]=(n[r]+1+Math.floor((Lc[r].length-1)*Math.random()))%Lc[r].length;this.aim=0,this.turn=-.205,this.spin=0}else{if(t==="styleView")return this.aim=1-this.aim,this.labels(),!0;if(t==="styleTurn")return this.turn+=e==="-"?-.61:.61,this.spin=0,!0;if(t==="look"){this.field=+e[0];let r=this.field,a=Lc[r].length;n[r]=(n[r]+(e[1]==="-"?-1:1)+a)%a,r===0&&(this.aim=1),r===1&&(this.aim=0)}else if(t==="shade")n[2]=+e,this.field=2;else return!1}return this.self.style(n),this.labels(),i.save.outfit=n,i.persist(),i.audio.rustle(1243,.045,.32,.025),!0}display(){let t=(e,i)=>'<div class="tailorRow">'+Gt("look:"+i+"-","left","Previous "+e,"tailorArr",17)+'<div><div class="small">'+e+" <i></i></div><strong></strong></div>"+Gt("look:"+i+"+","arrow","Next "+e,"tailorArr",17)+"</div>";return'<div class="salon appear"><div class="turnStyle"><div id="modelView" aria-label="Drag to turn your photographer"></div><div class="moveStyle">'+Gt("styleTurn:-","left","Turn left","round",16)+ht("styleView",Lt("eye","Portrait"),"textBtn")+Gt("styleTurn:+","arrow","Turn right","round",16)+'</div></div><div class="dressing box pane"><div class="panelHeader"><div><div class="small over">Winter collection</div><h2>Wardrobe</h2></div>'+Gt("back","close","Close wardrobe")+'</div><div class="rails scroll">'+t("Style",0)+t("Outfit",1)+'<div class="tailorPalette"><div class="small">Colour</div><b></b></div><div class="hues">'+oc.map((e,i)=>ht("shade:"+i,'<i style="background:#'+e+'"></i>',"",hc[i])).join("")+"</div></div><nav>"+ht("shuffle",Lt("refresh","Shuffle"),"flat")+ht("wear",Lt("hanger","Wear this"),"gold")+"</nav>"+ht("pose",Lt("camera",this.g.liminal?"Liminal at the Zara mirror":"Free walk at the Zara mirror")+Ot("next",17),"textBtn")+"</div></div>"}labels(){let[t,e,i]=this.self.pick;document.querySelectorAll(".tailorRow").forEach((n,r)=>{let a=r?e:t;n.classList.toggle("selected",this.field===r),n.querySelector("i").textContent=Se(a+1)+" / 10",n.querySelector("strong").textContent=Lc[r][a]}),document.querySelector(".tailorPalette b").textContent=hc[i],document.querySelectorAll(".hues button").forEach((n,r)=>n.setAttribute("aria-pressed",String(r===i))),document.querySelector(".moveStyle span").textContent=this.aim?"Full length":"Portrait"}bind(){this.labels();let t=this.el=pg("modelView");t.onpointerdown=e=>{t.setPointerCapture(e.pointerId),this.drag={x:e.clientX,t:e.timeStamp},this.turn=this.angle,this.spin=0},t.onpointermove=e=>{if(!this.drag)return;let i=(e.clientX-this.drag.x)*5.92/Math.min(t.clientWidth,t.clientHeight);this.spin=G(i*1e3/Math.max(8,e.timeStamp-this.drag.t),-8.77,8.77),this.turn+=i,this.drag={x:e.clientX,t:e.timeStamp}},t.onlostpointercapture=e=>{e.timeStamp-this.drag?.t>83&&(this.spin=0),this.drag=null}}draw(t){let e=this.g,i=e.world,n=i.renderer,r=this.eye,a=this.self,o=this.el.getBoundingClientRect(),l=innerWidth,h=innerHeight;if(o.width<=0||o.height<=0)return;this.drag||(this.spin*=Math.exp(-6*t),this.turn+=this.spin*t),this.angle+=(this.turn-this.angle)*(1-Math.exp(-t*(this.drag?39:9))),this.zoom+=(this.aim-this.zoom)*(1-Math.exp(-t*12));let c=this.zoom,u=It(4.49,2.06,c),d=It(2.231,1.012,c),f=Math.min(o.height,o.width*(2.223-c*.976)),p=d/f;r.position.set(0,It(1.29,1.561,c),u),r.lookAt(0,It(.942,1.49,c),0),r.fov=360/Math.PI*Math.atan(p*.5*h/u),r.setViewOffset(l,h,l*.5-o.left-o.width*.5,h*.5-o.top-o.height*.5,l,h),r.updateProjectionMatrix(),a.prepare(e.t,!0);let v=a.root;this.scene.add(v),v.rotation.y=this.angle,this.platform.material.uniforms.theta.value=this.angle,v.traverse(m=>{m.isMesh&&(m.material=m.isInstancedMesh?this.skin:this.brass)}),n.setRenderTarget(i.target),n.setClearColor(new ae(.043,.094,.153),1),n.render(this.scene,r),this.copy.uniforms.picture.value=i.target.texture,i.quad.material=this.copy,n.setRenderTarget(null),n.render(i.screen,i.ortho),v.traverse(m=>{m.isMesh&&(m.material=m.isInstancedMesh?a.bodyMat:a.cameraMat)}),v.rotation.y=0,a.mount.add(v)}};var Q2=[[0,-1],[0,1],[-1,0],[1,0]],mg={W:"LS",WASD:"LS",Shift:"LS click",F:"LT",Space:"RT",M:"X",V:"RB",N:"\u2192",G:"\u2190",X:"\u2191",E:"Y",B:"\u2193",P:"Y",Esc:"B",R:"LB"},Gi=s=>document.querySelector(s);function Pi(s){s&&(s.focus({preventScroll:!0}),s.closest(".scroll,.rows,#list")&&s.scrollIntoView({block:"nearest",inline:"nearest"}))}function tM(){return[...document.querySelectorAll("#menu button:not(:disabled),#menu input[type=range]")].filter(s=>s.offsetWidth&&s.offsetHeight)}function eM(s,t){return s==="map"?Gi("#list button.chosen")||Gi("#list button:first-child")||t[0]:Gi(s==="title"||s==="pause"?".mainAction":"#menu .gold")||t[0]}function Pf(s,t){let e=document.activeElement,[i,n]=Q2[t-12];if(e.matches(".titleBody .mainAction")&&n===1)return Pi(Gi(".subActions button"));let r=s.page==="map",a=e.closest("#list button");if(r){let p=Gi("#list .chosen")||Gi("#list button");if(a){i===1&&(a.click(),Pi(Gi("#selection .mapActions button")||a)),i===-1||n===-1&&!e.previousElementSibling?Pi(Gi(".filters .on")):n&&Pi(n>0?e.nextElementSibling:e.previousElementSibling);return}if(e.closest("#selection")){e.matches(".nextEntrance")?Pi(i===-1||n===-1?p:Gi("#selection .mapActions button")||p):n===-1&&Gi(".nextEntrance")?Pi(Gi(".nextEntrance")):i===-1?Pi(e.previousElementSibling||p):i?Pi(e.nextElementSibling):n&&Pi(p);return}if(e.closest(".filters")&&n===1)return Pi(p)}if(e.matches("input[type=range]")&&i){i===1?e.stepUp(4):e.stepDown(4),e.dispatchEvent(new Event("input",{bubbles:!0}));return}let o=tM(),l=o.indexOf(e);if(l<0)return Pi(eM(s.page,o));let h=e.getBoundingClientRect(),c=h.left+h.width/2,u=h.top+h.height*.5,d=1e9,f=null;for(let p of o){if(e===p)continue;let v=p.getBoundingClientRect(),m=v.left+v.width/2-c,g=v.top+v.height/2-u,x=m*i+g*n,_=Math.abs(m*n-g*i);if(x<3)continue;let b=(i?h.height+v.height:h.width+v.width)*.5,w=Math.max(0,_-b+2),S=x+_*.401+w*(1.78+w/Math.max(51,x));S<d&&(d=S,f=p)}Pi(f||o[(l+(i+n)+o.length)%o.length])}function iM(s,t){let e=document.activeElement;if(t>=12)return Pf(s,t);if(t===0){if(e.matches("#menu button")){let i=!!e.closest("#list"),n=s.page,r=e.dataset.do;e.click(),i?Pi(Gi("#selection button")):!e.isConnected&&r&&s.page===n&&Pi(Gi('#menu [data-do="'+CSS.escape(r)+'"]'))}else e.matches("#menu input[type=range]")?Pf(s,13):s.key("Enter");return}if(t===1||t===9){s.key("Escape");return}if(t===4||t===5){if(s.page==="map"){let i=document.getElementById("list"),n=[...i.children].indexOf(e);Pi(i.children[Math.min(i.children.length-1,Math.max(0,n+(t===4?-12:12)))])}else s.page==="detail"||s.page==="title"?s.key(t===4?"ArrowLeft":"ArrowRight"):s.page==="wardrobe"?s.dispatch("styleTurn",t===4?"-":"+"):t===4&&s.key("KeyR");return}if(t===3&&s.page==="map"){s.directory.toggleLayer((s.directory.layer+1)%3);return}t===2||t===8?s.key("KeyM"):t===3?s.key("KeyP"):t===7&&s.key("Space")}var Nc=class{constructor(t){this.input=t,this.g=t.g,this.using=!1,this.direction=0,this.at=0,this.onChange=()=>{this.scheduled||(this.scheduled=!0,queueMicrotask(()=>{this.scheduled=!1,this.mark()}))},this.observer=new MutationObserver(i=>{i.some(n=>[...n.addedNodes].some(r=>r.nodeType===1&&(r.tagName==="KBD"||r.querySelector("kbd"))))&&this.onChange()});let e=()=>this.use(!1);window.addEventListener("keydown",e,!0),window.addEventListener("pointerdown",e,!0),window.addEventListener("wheel",e,{capture:!0,passive:!0})}use(t){this.using!==t&&(this.using=t,this.direction=0,document.body.classList.toggle("controller",t),t?this.observer.observe(document.body,{subtree:!0,childList:!0}):this.observer.disconnect(),this.mark())}mark(){for(let t of document.querySelectorAll("kbd")){let e=t.dataset.orig??t.textContent;if(!(e in mg))continue;t.dataset.orig=e;let i=t.closest(".shortcut")&&e==="Space"?"A":mg[e];t.closest(".pausePanel")&&["L","T","O","P","M"].includes(e)||t.textContent!==(this.using?i:e)&&(t.textContent=this.using?i:e)}}navigate(t){let{g:e,input:i}=this,n=0;for(let r=12;r<16;r++)if(t.buttons[r]?.pressed){n=r;break}if(!n&&e.page){let r=i.padX,a=i.padZ;Math.max(Math.abs(r),Math.abs(a))>.613&&(n=Math.abs(r)>Math.abs(a)?r>0?15:14:a>0?12:13)}if((n||Math.max(Math.abs(i.padX),Math.abs(i.padZ),Math.abs(i.rx),Math.abs(i.ry))>.317)&&this.use(!0),e.page&&n&&(n!==this.direction||e.t>this.at)&&(Pf(e,n),this.at=e.t+(n===this.direction?.111:.384)),this.direction=n,e.page&&Math.abs(i.ry)>.1){let r=document.activeElement.closest(".scroll,.rows")||Gi("#menu .scroll,#menu .rows");r&&(r.scrollTop+=i.ry*37)}}press(t){let e=this.g;if(this.use(!0),e.audio.begin(),e.page){t<12&&iM(e,t);return}if(e.fair.active?.booth){if(t<4)return e.fair.active.hit([1,3,0,2][t]);if(t===4)return e.fair.active.key("KeyZ");if(t===5)return e.fair.active.key("KeyC");if(t===8)return e.fair.active.undo()}if(e.fair.active&&e.fair.choice===1&&t<4)return e.fair.active.hit([1,3,0,2][t]);if(!e.fair.active&&!e.develop&&!e.cut){if(t===3&&(e.fair.near||e.post.near>=0||e.directory.near||e.pantry.inside||!e.studio.trigger.hidden))return e.key("KeyE");if(t===8)return e.key("KeyY");if(t===12)return e.key("KeyX");if(t===13)return e.key("KeyB");if(t===14)return e.key("KeyG");if(t===15)return e.key("KeyN");if(t===4&&e.mode!=="rush")return;if(t===5)return e.key("KeyV");if(t===11)return e.key("KeyH")}let i=["Enter","Escape","KeyM","KeyP","KeyR","Space",null,"Space","KeyM","Escape",null,null,"ArrowUp","ArrowDown","ArrowLeft","ArrowRight"][t];i&&e.key(i)}};var{hypot:Ss,exp:TE,sin:Lf,cos:Df,min:If,max:AE,random:ni}=Math,nM=["aisle","plaza","cinema","atrium","voices"],Js=(s,t,e,i=.29)=>{Math.abs(t-(s.lastLevel??100))<.0012||(s.lastLevel=t,s.gain.setTargetAtTime(t,e,i))},ra=(s,t,e)=>G(((s-e.x)*Df(e.yaw)-(t-e.z)*Lf(e.yaw))/(Ss(s-e.x,t-e.z)+.35),-.932,.932),Ao=(s,t,e)=>G((e-s)/(e-t),0,1),sM={10:"stone",11:"timber",12:"concrete",13:"rubber",33:"stone",34:"stone",35:"resin",36:"carpet",37:"outside",38:"timber",39:"concrete"};function gg(s){let t=s.player,e=Ss(t.vx,t.vz),i=e>.31?.125/e:0,n=t.x+Df(t.yaw)*t.step*.087+t.vx*i,r=t.z-Lf(t.yaw)*t.step*.087+t.vz*i;if(t.l===2||t.l===3||t.l===4||t.l===6)return"steel";if(t.l===5){let{u:a,h:o}=s.floor.conventionAt(n,r);if(Math.abs(a)<1.623&&o>13.93&&o<22.16)return"carpet"}else if(!t.l&&t.y<.01&&n>414&&n<543&&r>116&&r<192){let a=ic(n,r);if(r>182&&a)return a===14?"timber":"steel";if(r<148.1&&t.y<-.9)return"carpet"}return sM[s.world.floors?.finish(n,t.y,r)]||"stone"}var kc=class{constructor(t){this.a=t,this.next=this.eventAt=this.bubbleAt=this.beltAt=this.echoAt=0;let e=this.ctx=t.ctx;this.bus=e.createGain(),this.bus.gain.value=0,this.bus.connect(t.master);let i=e.createGain();i.gain.value=.73,this.bus.connect(i),i.connect(t.reverb);let n=this.sources={};this.live=0,this.failed=[];for(let r of nM){let a=n[r]=e.createGain();a.gain.value=0,a.connect(this.bus),fetch(vs(r+".mp3")).then(o=>{if(!o.ok)throw Error(r);return o.arrayBuffer()}).then(o=>e.decodeAudioData(o)).then(o=>{let l=e.createBufferSource();l.buffer=o,l.loop=!0;let h=o.getChannelData(0),c=Math.floor(.055*o.sampleRate),u=0;for(;u<c&&Math.abs(h[u])<5e-5;)u++;if(u>64){let d=Math.round(o.sampleRate*.076),f=o.length-d;for(let p=0;p<o.numberOfChannels;p++){let v=o.getChannelData(p);for(let m=0;m<d;m++){let g=m/d*Math.PI*.5;v[f-d+m]=v[f-d+m]*Df(g)+v[d+m]*Lf(g)}}l.loopStart=2*d/o.sampleRate,l.loopEnd=f/o.sampleRate}l.connect(a),l.start(0,.34+ni()*7.5),this.live++}).catch(()=>this.failed.push(r))}this.belt=e.createGain(),this.belt.gain.value=0,this.pan=e.createStereoPanner(),this.belt.connect(this.pan),this.pan.connect(this.bus);for(let r of[78.6,119.1,153.8,318]){let a=e.createOscillator();a.frequency.value=r;let o=e.createGain();o.gain.value=16/r,a.connect(o),o.connect(this.belt),a.start()}}switchOff(t,e){if(this.next=0,this.closed=t,t)for(let i of[this.bus,...Object.values(this.sources),this.belt]){i.lastLevel=0;let n=i.gain;n.cancelScheduledValues(e),n.setValueAtTime(n.value,e),n.linearRampToValueAtTime(0,e+.014)}}update(t){let e=this.a,i=this.ctx,n=i.currentTime;if(e.changeRoom(t.mode==="liminal"),this.closed||n<this.next)return;this.next=n+.046;let r=t.opts,a=this.sources,o=t.player,l=!!t.page,h=t.mode==="home",c=!!t.fair.active,u=c||t.cut?.066:l?.362:t.rush.active?.653:1;if(Js(this.bus,r.sound?u*r.ambience*.00204:0,n,.12),!r.sound||!r.ambience||c||t.cut)return;let d=Ss(o.x-184,o.z-158),f=h?1:Ao(d,17,31),p=h?0:+(t.zone==="cinema"),v=p&&o.z<151,m=!h&&t.zone==="ocean",g=h||o.x<35&&o.z<211?0:o.z>199?Ao(o.x,93,102):0,x=!!t.venue&&!h;Js(a.aisle,(1-f)*(1-p)*(1-g)*(m?.085:x?.428:.671),n),Js(a.plaza,g*.86,n),Js(a.atrium,f*.744,n),Js(a.cinema,m?.443:p*(v?.276:.712),n);let _=0,b=t.visitors.seen;for(let E=0;E<If(29,b.length);E++){let C=b[E];if(C.range>=144)break;_+=1/(1+C.range*.034)}let w=r.visitors&&!m&&!v;Js(a.voices,w?(.158+If(.499,_*.053))*(g>.5?.53:x?.72:1):0,n,.52);let S=o.x<184?171.3:197.7,y=G(o.z,150.6,164.1),M=Ss(S-o.x,y-o.z);for(let E of[t.floor.link,t.floor.passage]){let{u:C,h:L}=t.floor.conventionAt(o.x,o.z,E.l),U=G(L,0,E.span),P=Ss(C,L-U,o.y-U/E.span*E.height);P<M&&(M=P,S=E.x+E.xn*U,y=E.z+E.zn*U)}let N=h?0:Ao(M,1.33,9.61);if(Js(this.belt,N*.34,n,.27),N&&this.pan.pan.setTargetAtTime(ra(S,y,o)*.86,n,.19),!(h||l)){if(N&&n>this.beltAt&&(this.beltAt=n+.576,e.rustle(684,.348*N,.264,.012,ra(S,y,o)*.6,"bandpass",this.bus),e.tone(186,.044*N,.189,.049,"triangle",.007,this.bus,0,111)),o.x<83&&o.z>177&&n>(this.springAt||0)){let E=Ao(Ss(o.x-60.871,o.z-199.248),3.1,17.8),C=ra(60.871,199.248,o);if(this.springAt=n+.133+ni()*.084,E>.01){e.rustle(1493+ni()*700,E*.173,.647,.01,C*.57,"bandpass",this.bus),e.rustle(4777+ni()*966,E*.075,.457,0,C*.47,"highpass",this.bus);for(let L=0;L<5;L++){let U=417+ni()*1664;e.tone(U,E*(.01+.007*ni()),.027+ni()*.039,.197*ni(),"sine",.004,this.bus,C*.64+ni()*.39-.194,U*1.37)}}}if(o.x<41&&o.z>106&&o.z<215&&n>(this.trainAt||0)){let E=Gr(t.t,0,1);for(let U=1;U<3;U++){let P=Gr(t.t,U,1);Math.abs(P-o.z)<Math.abs(E-o.z)&&(E=P)}let C=Ao(Ss(o.x-29.39,o.z-E),1.7,11.6),L=ra(29.39,E,o)*.931;if(this.trainAt=n+.223,C>.006){let U=1+.024*G((E-o.z)*.4,-1,1);e.rustle(492,.225*C,.25,0,L,"bandpass",this.bus);for(let P of[0,.047])e.rustle(1902,.105*C,.039,P,L,"highpass",this.bus),e.tone(271*U,.037*C,.058,P,"triangle",.004,this.bus,L,134*U)}}if(m&&n>this.bubbleAt){let E=ni()*1.72-.86;this.bubbleAt=n+1.56+ni()*2.38,e.rustle(314,.247,1.74,0,E,"lowpass",this.bus);for(let C=0;C<3+ni()*5;C++){let L=372+ni()*405+C*14;e.tone(L,.019+ni()*.036,.135+C*.018,.148*C+ni()*.108,"sine",.027,this.bus,E,L*1.87)}}if(n>this.eventAt){let E=t.venue?.kind,C=ni()<.5?-.7:.7;if(E==="cafe"||E==="dine"||E==="fast"){let L=.88+ni()*.26;for(let U of[1678,2567,3144,3931])e.tone(U*L,.047,1.03,.035,"sine",.003,this.bus,C),e.tone(U*L,.022,.426,.257,"sine",.003,this.bus,C);e.rustle(1679,.237,.271,0,C,"highpass",this.bus)}else E==="books"||f>.45?(e.rustle(1882,.121,.92,.037,C,"bandpass",this.bus),e.rustle(4139,.118,.39,.294,C,"bandpass",this.bus)):g&&r.visitors?(e.rustle(348,.366,5.86,0,.3,"lowpass",this.bus),e.tone(122,.067,3.19,.059,"triangle",1.27,this.bus,-.26,94)):p&&(e.tone(53,.218,3.66,0,"sine",.228,this.bus,-.11,37),e.rustle(163,.447,4.25,.18,.324,"lowpass",this.bus));this.eventAt=n+4.1+ni()*6.23}if(o.x<120&&o.z>221)for(let E of t.world.thresholds){let C=E.gap>.013;if(C&&!E.heard&&Ss(o.x-E.x,o.z-E.z)<7){let L=ra(E.x,E.z,o);e.rustle(763,.413,.717,.011,L,"bandpass",this.bus),e.tone(227,.047,.429,.003,"sine",.081,this.bus,L,263)}E.heard=C}if(!(!r.visitors||t.rush.active))for(let E=0;E<If(5,b.length);E++){let C=b[E];if(C.range>23||!C.path||C.motion<.51||Math.abs(C.y-o.y)>.89)continue;let L=Math.sin(C.phase)>0;if(C.heel!==L&&C.heel!=null&&n>this.echoAt){this.echoAt=n+.132;let U=G(.31/(.6+C.range*.24),.042,.372),P=ra(C.x,C.z,o);e.rustle(682+411*ni(),U,.172,.003,P,"lowpass",this.bus),e.tone(139,.49*U,.163,.01,"sine",.009,this.bus,P,79)}C.heel=L}}}};var Ii=(s,t,e,i)=>It(s,t,1-Math.exp(-e*i)),Fc=class{constructor(t){this.g=t,this.world=t.world,this.floor=t.floor,this.reset()}reset(){this.teleport({x:184,z:171.82,l:0},0,.16)}teleport(t,e=0,i=0){this.g.seating?.clear(),this.photoView=null,this.g.follow&&(this.g.follow.reset=!0),this.x=t.x,this.z=t.z,this.l=t.l||0,this.yaw=e,this.pitch=i,this.fitting=!1,this.y=this.floor.height(this.x,this.z,this.l),this.vx=this.vz=this.v=this.cycle=this.roll=this.bob=this.zoom=this.zoomHold=this.boost=this.cool=this.pauseTime=0,this.cycle=Math.PI*.63,this.push=this.bank=this.heel=this.slow=this.fast=this.breadth=0,this.step=1,this.focus=!1,this.targetZoom=0,this.camera(0)}jumpView(t){let[,e,i]=this.g.meta.views[t],n=e[0],r=e[2],a=t===1?1:0,o=this.floor.closest(n,r,a,3);return o?(this.teleport(o,Math.atan2(n-i[0],r-i[2]),Math.atan2(i[1]-e[1],Math.hypot(n-i[0],r-i[2]))),!0):!1}turn(t,e){if(!Number.isFinite(t)||!Number.isFinite(e))return;(t||e)&&(this.photoView=null,this.fitting=!1,this.g.journey?.look(),this.g.seating&&(this.g.seating.turn=null));let i=this.g.opts.sensitivity*417e-7*(1-.554*this.zoom);this.yaw=ve(this.yaw-t*i),this.pitch=G(this.pitch-e*i*(this.g.opts.invert?-1:1),-1.42,1.48)}sprint(){this.cool>0||this.g.mode!=="rush"||(this.cool=2.61,this.boost=.47,this.g.audio.swoop())}camera(t){let e=this.world.cam,i=this.g.opts,n=i.motion*.01,r=Math.cos(this.cycle),a=G(this.v/7,0,1),o=this.bob*n,l=r*o*(.027-.008*a),h=-(.0176*Math.cos(2*this.cycle-.23)+.003*r+.0022*Math.cos(4*this.cycle-.35))*o;h+=(.00234*Math.sin(this.g.t*1.857)-.0035*this.heel-.016*Math.abs(this.push))*n;let c=(this.roll+this.bank*.009+this.bob*.00246*r)*n;e.position.set(this.x+l*Math.cos(this.yaw),this.y+1.655+h,this.z-l*Math.sin(this.yaw)),this.g.seating?.adjust(e,this,t),e.rotation.set(this.pitch+this.bob*.00182*n*Math.sin(this.cycle*2-.239)-this.push*.0083*n,this.yaw,c,"YXZ");let u=G((this.v-3)*.179,0,1),d=It(i.fov+(u*5.6+this.breadth)*n,32,this.zoom);innerWidth<innerHeight*.87&&(d+=7),e.fov=t?Ii(e.fov,d,16,t):d,this.g.follow?.update(this,e,t),e.updateProjectionMatrix(),e.updateMatrixWorld()}update(t,e){let i=this.g,n=i.opts,r=t.down,a=i.mode==="rush",o=ct=>Number(r.has(ct));this.cool=Math.max(0,this.cool-e),this.boost=Math.max(0,this.boost-e);let l=!a&&(this.focus||t.alt||r.has("KeyF")||t.padFocus);this.zoom=Ii(this.zoom,l?Math.max(.827,this.targetZoom):this.targetZoom,17,e);let h=(1-this.zoom*.49)*e,c=o("ArrowLeft")-o("ArrowRight")-t.rx*.95,u=o("ArrowUp")-o("ArrowDown")-t.ry*.98;this.yaw=ve(this.yaw+h*c*2.26),this.pitch=G(this.pitch+h*u*1.585,-1.42,1.48);let d=o("KeyD")-o("KeyA")+t.mx+t.padX,f=o("KeyW")-o("KeyS")+t.my+t.padZ;t.autoMove&&(f=1),(d||f||c||u||i.journey?.strolling||t.autoLook)&&(this.photoView=null),this.fitting&&(d||f||c||u||i.journey?.strolling?this.fitting=!1:this.pitch=-.259+.145*this.zoom);let p=i.journey?.strolling;if(t.autoLook&&i.guide.active&&!p){let ct=i.guide.route[1]||i.guide.dest;this.yaw+=ve(We(this,ct)-this.yaw)*(1-Math.exp(-e*8))}let v=Math.hypot(d,f),m=Math.max(1,v);i.seating?.sitting&&((c||u||t.autoLook)&&(i.seating.turn=null),(v>.02||p)&&i.seating.rise());let g=t.run||r.has("ShiftLeft")||r.has("ShiftRight")||t.padSprint,x=a?g?4.69:8.019:(n.alwaysRun?!g:g)?6.548:3.211*G((n.pace??100)/100,.45,1.35);this.boost>0&&(x=13.41,v<.1&&(f=1)),r.has("KeyC")&&!a&&(x=1.47),this.l>1&&(this.l<5||this.l===6)&&(x=Math.min(x,3.44)),x*=1-this.zoom*.574;let _=Math.sin(this.yaw),b=Math.cos(this.yaw),w=(d*b-f*_)*x/m,S=(-f*b-d*_)*x/m,y=v>.01?14.23:21.33,M=this.vx,N=this.vz;this.vx=Ii(this.vx,w,y,e),this.vz=Ii(this.vz,S,y,e);let E=w*e+(M-this.vx)/y,C=S*e+(N-this.vz)/y;this.roll=Ii(this.roll,G(-d,-1,1)*(a?.026:.012)*(1-this.zoom)+c*.008,11,e);let L=this.x,U=this.z,P=this.l===4||this.l===6,B=P?this.floor.bank(this.l):null,W=p||this.l<2||this.l===5||this.l===7?0:P?this.floor.conventionAt(this.x,this.z,this.l).u<0?.72:-.72:this.x<this.floor.ramps[this.l-2][0]?.72:-.72,D=P?W*B.xn:0,Y=P?W*B.zn:W,V=p?i.journey.advance(this,x,e):this.floor.move(this,E+D*e,C+Y*e);W&&V&&(i.travel(V),V=Math.min(Math.hypot(E,C),Math.hypot(this.x-L-D*e,this.z-U-Y*e))),p||i.journey?.gaze(this,e);let H=V/Math.max(e,1e-4);!p&&Math.abs(this.x-L)<1e-6&&Math.abs(E)>12e-6&&(this.vx=0),!p&&Math.abs(this.z-U)<1e-6&&Math.abs(C)>12e-6&&(this.vz=0),this.v=Ii(this.v,H,17,e);let j=(-(this.x-L)*_-(this.z-U)*b)/Math.max(1e-4,e);if(this.slow=Ii(this.slow,j,6.54,e),this.fast=Ii(this.fast,j,24.46,e),this.push=Ii(this.push,G((this.fast-this.slow)*.266,-1,1)*(1-this.zoom),18,e),this.bank=Ii(this.bank,G(c*.36,-.54,.54)*Math.min(1,this.v*.211),8.4,e),this.breadth=Ii(this.breadth,this.boost>0?6.7:0,this.boost>0?16:5.7,e),this.heel*=Math.exp(-e*21),this.y=this.floor.height(this.x,this.z,this.l),this.bob=Ii(this.bob,G(this.v*.212,0,1.083)*(1-this.zoom*.842),11,e),V>1e-6){W||i.travel(V);let ct=nc(this.x,this.z,this.l,this.v),K=Math.floor(this.cycle/Math.PI);this.cycle+=Math.PI*V/ct,Math.floor(this.cycle/Math.PI)!==K&&(this.cycle%=Math.PI*2,this.heel=G(this.v*.15,0,1)*(1-this.zoom),this.step=-this.step,i.audio.foot(this.step,G(this.v/6.8,.1,1.17),gg(i)))}this.camera(e)}},rM=["Tab","Space","ArrowUp","ArrowDown","ArrowRight","ArrowLeft","F1","Backspace"],zc=class{constructor(t){this.g=t;let e=this.el=t.canvas;this.down=new Set,this.padKeys=[],this.controller=new Nc(this),this.clear(),this.pointer=!1,this.blockLoss=!1,this.autoMove=!1,this.autoLook=!1,this.padX=this.padZ=this.rx=this.ry=0,this.touch=matchMedia("(pointer: coarse)").matches||navigator.maxTouchPoints>1&&innerWidth<900,document.body.classList.toggle("touch",this.touch),window.addEventListener("keydown",a=>{if(!(a.ctrlKey||a.altKey||a.metaKey)&&!(a.target?.tagName==="INPUT"&&a.code!=="Escape"&&a.code!=="Enter"&&!(t.page==="lens"&&!a.code.startsWith("Arrow")))){if(t.page==="lens"&&a.code==="Space"){a.preventDefault(),a.repeat||t.key(a.code);return}rM.includes(a.code)&&(!t.page||a.code==="F1")&&a.preventDefault(),!(a.target.closest?.("button")&&(a.code==="Enter"||a.code==="Space")&&t.page)&&(a.repeat&&t.page||(a.repeat||(t.audio.begin(),t.key(a.code)),t.page||this.down.add(a.code)))}}),window.addEventListener("keyup",a=>this.down.delete(a.code)),window.addEventListener("blur",()=>{this.clear(),t.canPause()&&!t.qaMode&&t.pause()}),document.addEventListener("visibilitychange",()=>{document.hidden?(this.clear(),t.canPause()&&t.pause(),t.audio.ctx&&t.audio.ctx.suspend().catch(()=>{})):t.audio.awake&&t.audio.begin()}),e.addEventListener("contextmenu",a=>a.preventDefault()),e.addEventListener("pointerdown",a=>{if(!(t.fair.active||t.page||!t.ready||t.cut||t.develop)){if(a.preventDefault(),t.audio.begin(),a.pointerType==="touch"){this.touch=!0,document.body.classList.add("touch"),this.touchDrag={id:a.pointerId,x:a.clientX,y:a.clientY},e.setPointerCapture(a.pointerId);return}if(a.button===2){this.alt=!0;return}a.button===0&&(document.pointerLockElement===e?t.action():t.opts.mouse&&!this.pointerFailed&&!t.qaMode&&e.requestPointerLock&&!this.touch?this.lock():(this.drag={x:a.clientX,y:a.clientY,d:0,id:a.pointerId},e.setPointerCapture(a.pointerId)))}}),document.addEventListener("pointermove",a=>{if(!(t.fair.active||t.page||!t.ready||t.cut||t.develop)){if(a.pointerType==="touch"){let o=this.touchDrag;o&&a.pointerId===o.id&&(t.player.turn((a.clientX-o.x)*1.86,(a.clientY-o.y)*1.86),o.x=a.clientX,o.y=a.clientY)}else if(document.pointerLockElement===e)(a.pointerType==="mouse"||a.pointerType==="")&&this.relativeMotion(a);else if(this.drag&&this.drag.id===a.pointerId){let o=this.drag;t.player.turn(a.clientX-o.x,a.clientY-o.y),o.d+=Math.hypot(a.clientX-o.x,a.clientY-o.y),o.x=a.clientX,o.y=a.clientY}}});let i=a=>{a.pointerId===this.touchDrag?.id&&(this.touchDrag=null),a.button===2&&(this.alt=!1),this.drag&&this.drag.id===a.pointerId&&(this.drag.d<5&&!t.page&&a.type==="pointerup"&&a.button===0&&t.action(),this.drag=null)};document.addEventListener("pointerup",i),document.addEventListener("pointercancel",i),e.addEventListener("wheel",a=>{t.fair.active||t.page||!t.ready||t.develop||t.cut||t.mode==="rush"||(t.player.targetZoom=G(t.player.targetZoom-Math.sign(a.deltaY)*.167,0,1),a.preventDefault())},{passive:!1}),e.addEventListener("lostpointercapture",a=>{a.pointerId===this.drag?.id&&(this.drag=null),a.pointerId===this.touchDrag?.id&&(this.touchDrag=null)}),document.addEventListener("pointerlockerror",()=>{!this.asking&&!document.pointerLockElement&&(this.pointerFailed=!0)}),document.addEventListener("pointerlockchange",()=>{let a=this.pointer;if(this.pointer=document.pointerLockElement===e,this.drag=null,this.clearMotion(),this.pointer&&(this.pointerFailed=!1,!t.ready||t.page||t.develop||t.cut||t.fair.active)){this.unlock();return}document.body.classList.toggle("locked",this.pointer),!this.pointer&&a&&!this.blockLoss&&t.canPause()&&t.pause(),this.blockLoss=!1});let n=document.getElementById("joy"),r=a=>{if(a.pointerId!==this.stick)return;let o=n.getBoundingClientRect(),l=a.clientX-o.left-o.width/2,h=a.clientY-o.top-o.height/2,c=Math.max(o.width*.36,Math.hypot(l,h));this.mx=l/c,this.my=-h/c,n.firstElementChild.style.transform="translate("+this.mx*o.width*.36+"px,"+-this.my*o.height*.36+"px)"};n.addEventListener("pointerdown",a=>{this.stick=a.pointerId,n.setPointerCapture(a.pointerId),r(a)}),n.addEventListener("pointermove",r),n.addEventListener("lostpointercapture",()=>{this.stick=null,this.mx=this.my=0,n.firstElementChild.style.transform=""})}clearMotion(){this.holdPacket=null,this.motionTime=-1e6,this.lastSpeed=0}relativeMotion(t){let e=t.getCoalescedEvents?.();if(e?.length){let i=!1;for(let n of e)(n.movementX||n.movementY)&&(i=!0,this.sample(n.movementX,n.movementY,n.timeStamp));if(i)return}this.sample(t.movementX,t.movementY,t.timeStamp)}sample(t,e,i){if(!t&&!e||!Number.isFinite(t)||!Number.isFinite(e))return;let n=Math.max(Math.abs(t),Math.abs(e)),r=i-this.motionTime>39,a=Math.max(56,21+(r?0:this.lastSpeed)*3.85),o=this.holdPacket;if(this.holdPacket=null,o&&i-o.t<26&&n>o.size*.33&&n<o.size*2.9&&t*o.x+e*o.y>Math.hypot(t,e)*Math.hypot(o.x,o.y)*.81)this.g.player.turn(o.x,o.y);else if(n>Math.min(660,a)){n<660&&(this.holdPacket={x:t,y:e,t:i,size:n});return}this.motionTime=i,this.lastSpeed=Math.max(r?0:this.lastSpeed*.72,n),this.g.player.turn(t,e)}clear(){this.clearMotion(),this.mx=this.my=0,this.run=this.padSprint=this.alt=this.padFocus=!1,this.touchDrag=null,this.drag=null,this.down.clear(),this.autoLook=this.autoMove=!1}async lock(){if(!(this.asking||this.controller.using||this.g.fair.active||this.touch||!this.g.opts.mouse||!this.el.requestPointerLock||document.pointerLockElement||this.g.qaMode)){this.asking=!0,this.pointerFailed=!1,this.clearMotion();try{if(this.g.opts.rawMouse&&!this.noRaw)try{await this.el.requestPointerLock({unadjustedMovement:!0});return}catch(t){if(t.name!=="NotSupportedError"&&t.name!=="TypeError")throw t;this.noRaw=!0}!this.g.page&&!document.pointerLockElement&&await this.el.requestPointerLock()}catch{this.pointerFailed=!0}finally{this.asking=!1}}}unlock(){document.pointerLockElement===this.el&&(this.blockLoss=!0,document.exitPointerLock()),this.clear()}poll(){let t;if(!this.padDenied)try{t=Array.from(navigator.getGamepads?.()||[]).find(i=>i?.connected&&i.mapping==="standard")}catch{this.padDenied=!0}if(!t){this.padKeys.length&&(this.padKeys=[],this.controller.use(!1)),this.padX=this.padZ=this.rx=this.ry=0,this.padSprint=this.padFocus=!1;return}let e=i=>Math.abs(i)<.155?0:Math.sign(i)*(Math.abs(i)-.155)/.845;this.padX=e(t.axes[0]||0),this.padZ=-e(t.axes[1]||0),this.rx=e(t.axes[2]||0),this.ry=e(t.axes[3]||0)*(this.g.opts.invert?-1:1),this.padFocus=t.buttons[6]?.pressed,this.padSprint=t.buttons[10]?.pressed,this.controller.navigate(t);for(let i=0;i<16;i++){let n=!!t.buttons[i]?.pressed;n&&!this.padKeys[i]&&this.controller.press(i),this.padKeys[i]=n}}};var Uc=[...Ji,...Rf],Bc=class{constructor(t){this.g=t;let{world:e}=t,i=new be({uniforms:e.uni,defines:{GEAR:1},vertexShader:e.solid.vertexShader,fragmentShader:e.solid.fragmentShader,side:Ie}),n=h=>{let c=new ce;return h.add(c),c},r=(h,c,u=0,d=0,f=0)=>{let p=e.shared.get(h);if(!p)throw Error("Missing camera part "+h);let v=new Bt(p,i);return v.position.set(u,d,f),v.name=h,c.add(v),v},a=this.rig=n(e.scene),o=this.cam=n(a),l=this.palm=n(a);r("Gear \u2022 Rangefinder",o),r("Gear \u2022 Right",o),r("Gear \u2022 Right cuff",o),this.lever=r("Gear \u2022 Advance",o,3.507,2.923,2.674),this.index=r("Gear \u2022 Index",o,8.363,3.416,-.288),this.loop=r("Gear \u2022 Loop",o,-7.176,.577,.22),this.lamp=r("Gear \u2022 Status",o,-2.53,2.876,2.349),r("Gear \u2022 Left",l),r("Gear \u2022 Left cuff",l),this.friends=Uc.map((h,c)=>{let u=c>=Ji.length,d=u?"Rig \u2022 Keepsake "+(c-Ji.length):"Rig \u2022 Toy "+c,f=r(d,l,.26,-.12,-.491),p=r(d,this.loop,0,-5.833,0);return f.scale.setScalar(46.37),p.scale.setScalar(14.463),f.rotation.order="YXZ",p.rotation.order="YXZ",u&&(f.scale.setScalar(51.46),p.scale.setScalar(15.818),ff(f),ff(p),p.position.y=-7.23),{large:f,small:p}}),this.food=new Kn(e,i,this.loop),this.side=this.up=this.phase=this.swing=this.velocity=0,this.yaw=this.pitch=0,this.seen=!1,this.lift=0,this.pose=!1,this.rig.visible=!1}unlocked(t){return t<Ji.length?this.g.save.prizes[t]:this.g.save.lost[t-Ji.length]===2}get has(){return!!this.g.save.dish||Uc.some((t,e)=>this.unlocked(e))}next(){let t=this.g,e=Uc.map((n,r)=>r).filter(n=>this.unlocked(n));if(t.save.dish){t.save.dish=null,this.pose=!1,t.save.buddy=-1,t.persist(),t.toast("Charm put away \xB7 Little Plates in Pause","good"),t.audio.bell(66,.082);return}if(!e.length){t.toast("Win a toy at Space Drum or return a lost globe");return}let i=t.save.buddy;(t.mode!=="roam"||this.pose||!e.includes(i))&&(i=e[e.indexOf(i)+1]??-1,t.save.buddy=i),this.pose=t.mode==="roam"&&i>=0,t.toast(i>=0?Uc[i]+(this.pose?" \xB7 Ready for a photo":" \xB7 Camera charm"):"Souvenirs put away","good",1.36),t.audio.bell(i<0?66:81,.092),t.persist()}update(t){let e=this.g,i=e.player,n=e.world.cam,r=e.t,a=e.save.dish,o=!e.cut&&!e.fair.active&&e.mode!=="home"&&(e.mode!=="rush"||a)&&!e.develop,l=!a&&this.friends[e.save.buddy],h=o&&e.mode==="roam"&&this.pose&&l,c=o&&e.opts.gear&&!e.hidden&&!e.shutter&&i.zoom<.73;if(e.follow?.visible&&!e.fair.active||!c&&!h){this.rig.visible=!1,this.seen=!1;return}this.rig.visible=!0,this.cam.visible=c,this.palm.visible=!!h,this.rig.position.copy(n.position),this.rig.quaternion.copy(n.quaternion);let u=e.opts.motion*.01,d=n.aspect,f=G((d-.52)/1.17,0,1),p=G((d-.51)*2,0,1),v=Math.tan(n.fov*Math.PI/360),m=0,g=0;this.seen?(m=G(ve(i.yaw-this.yaw),-.12,.12)/Math.max(.007,t),g=G(i.pitch-this.pitch,-.12,.12)/Math.max(.007,t)):(this.phase=r,this.side=this.up=this.swing=this.velocity=0),this.seen=!0,this.yaw=i.yaw,this.pitch=i.pitch,this.side=Ii(this.side,G(m,-4,4)*.0088*u,12,t),this.up=Ii(this.up,-G(g,-3,3)*.009*u,12,t);let x=G((i.v-3.6)/2.83,0,1),_=Math.sin(i.cycle),b=Math.cos(i.cycle),w=i.bob*u,S=w*_*.013+this.side,y=w*_*b*.016+this.up,M=G((r-this.phase)*3.1,0,1),N=(1-M)**2*u,E=.298*v,C=v/.6745*(.636+.364*f),L=-.298,U=G(i.zoom*1.72,0,1),P=It(.345,.55,p)*E*d+S*C,B=(-(a?.648:l&&!h?.734:.837)-(a?.046:.241)*x*u-.81*U-.592*N+.016*Math.sin(r*2.364)*u)*E+y*C;this.cam.scale.setScalar(.01*C),this.cam.position.set(P,B,L),this.cam.rotation.set(.071-.169*N+.074*x*u+.16*U+this.up*3,-Math.atan2(P,-L)*.8+.13*U+this.side*1.986,.156+.227*N+w*_*.086+this.side*2.73,"YXZ"),this.lever.rotation.z=.056+.437*Math.sin(M*3.142)*u,this.index.rotation.z=.077*Math.sin(M*3.142)*u,this.lamp.visible=(e.mode!=="hunt"||e.guide.meters<16)&&Math.cos(r*5)>.1;let W=(this.side*-13+w*.22*b-this.swing)*76-6.721*this.velocity;this.velocity+=G(t,0,.041)*W,this.swing=G(this.swing+G(t,0,.041)*this.velocity,-.713,.535),this.loop.rotation.set(-.086+this.up*2,0,-.351+this.swing);for(let D of this.friends)D.large.visible=D.small.visible=l===D;if(this.food.set(a,.229*u*Math.sin(r*2.46),.126+.13*this.swing),!!l)if(l.large.visible=!!h,l.small.visible=!h,l.small.rotation.set(.17+this.up*3,-.046+.264*u*Math.sin(r*2.6),-.267+.112*this.swing,"YXZ"),h){this.lift=Ii(this.lift,1,13,t);let D=.387*v,Y=v/.675*(.77+.23*f);this.palm.position.set(-D*d*(.31+.117*p)+S*Y*.48,(-.616-(1-this.lift)*.62*u)*D+y*Y*.52,-.387),this.palm.scale.setScalar(Y*.01),this.palm.rotation.set(-.084,.34*p+.019,.058+w*_*.04,"YXZ"),l.large.rotation.set(-.123,.131*Math.sin(r*2.92)*u,.027*Math.sin(r*7.1)*u,"YXZ")}else this.lift=0}};var{min:Cn,max:Oc,sin:vg,cos:xg,exp:Nf,hypot:Gc,PI:yg}=Math,Eo=s=>(s=G(s,0,1),s*s*(3-2*s)),Vc=class{constructor(t){this.g=t,this.visible=!1,this.arm=this.rotation=this.drift=this.stride=0,this.reset=!0}probe(t,e,i,n,r){let a=this.g.floor,o=Math.ceil(n*34),l=t.l,h=0;for(let c=1;c<=o;c++){let u=n*c/o,d=t.x+e*u,f=t.z+i*u,p=a.legal(d,f,l);if(p<0)return h;let v=r*Cn(1,u*5);if(a.legal(d+i*v,f-e*v,l)<0||a.legal(d-i*v,f+e*v,l)<0)return h;l=p,h=u}return h}patch(t){let i=this.g.floor,n=this.clearance;if(n||(n=this.clearance=new Float32Array(17161)),this.px!==void 0&&Math.abs(t.x*10-this.px-65)<14&&Math.abs(t.z*10-this.pz-65)<14)return;let r=this.px=Math.round(t.x*10)-65,a=this.pz=Math.round(t.z*10)-65;for(let o=0,l=0;o<131;o++)for(let h=0;h<131;h++,l++)h===0||o===0||o===130||h===130||!i.walk((h+r)*.1,(o+a)*.1,0)?n[l]=0:n[l]=Cn(n[l-1]+1,n[l-131]+1,n[l-131-1]+1.414,n[l-131+1]+1.414);for(let o=17028;o>131;o--)n[o]>0&&(n[o]=Cn(n[o],n[o+1]+1,n[o+131]+1,n[o+131+1]+1.414,n[o+131-1]+1.414))}runway(t,e,i,n){this.patch(t);let r=this.clearance,a=t.x*10-this.px,o=t.z*10-this.pz,l=n;for(let h=.082;h<=l+.083;h+=.051){let c=a+h*e*10,u=o+h*i*10,d=c|0,f=u|0,p=f*131+d,v=It(It(r[p],r[p+1],c-d),It(r[p+131],r[p+132],c-d),u-f)*.1,m=Oc(0,v-.159)*Cn(4.25,3.682/h);l=Cn(l,h-.082+m)}return l/n}reach(t,e,i){let n=Gc(e,i),r=e/n,a=i/n,o=this.probe(t,r,a,n,.061),l=o<n-1e-5?Oc(0,o/n-.023):1;if(!t.l)return Cn(l,this.runway(t,r,a,n));if(l<.01)return l;let h=180,c=2*yg/h,u=Math.atan2(r,a)/c,d=Math.round(u);this.rays||(this.rays=new Float32Array(h)),(this.X!==t.x||this.Z!==t.z||this.L!==t.l)&&(this.rays.fill(-1),this.X=t.x,this.Z=t.z,this.L=t.l);let f=l;for(let p=0;p<=42;p++){let v=d+(p%2?(p+1)*.5:-p*.5),m=(v+h)%h,g=Math.abs(v-u)*.052;if(g>f+.07)break;let x=this.rays[m];x<0&&(this.rays[m]=x=this.probe(t,vg(v*c),xg(v*c),4.667,.103)),f=Cn(f,Oc(0,(x-.105)/n)+g)}return f}update(t,e,i){let n=this.g,r=n.mode==="rush",a=n.floor,o=(t.photoView??!!n.opts.chase)&&!n.cut&&n.mode!=="home"&&!n.fair?.active,l=o&&!t.fitting&&!n.seating?.sitting,h=n.target?Gc(n.target.goal.x-t.x,n.target.goal.z-t.z):99,c=l?(1-Eo((t.zoom-.001)*2.91))*Eo((h-10.6)/4.4):0,u=vg(t.yaw),d=xg(t.yaw),f=t.yaw+yg;if((this.reset||!o)&&(this.rotation=f,this.reset=!1,this.drift=0),!o){this.arm=0,this.visible=!1;return}let p=G(t.v/6.57,0,1),v=Gc(t.vx,t.vz),m=t.vx,g=t.vz;i&&this.last&&v<.08&&t.v>.21&&(m=(t.x-this.last.x)/i,g=(t.z-this.last.z)/i),this.last||(this.last={}),this.last.x=t.x,this.last.z=t.z;let x=Gc(m,g)>.127&&t.v>.09,_=ve((x?Math.atan2(m,g):this.rotation)-this.rotation),b=i?_*(1-Nf(-i*(x?16:7))):_;this.rotation=ve(this.rotation+b),this.drift+=(G(-b/(i||1)*.053,-.181,.181)*p-this.drift)*(1-Nf(-i*9.51));let w=(r?.08:.433)*Eo(c)*G((1.211-Math.abs(t.pitch))*3,0,1)*Cn(1,e.aspect),S=(r?3.46:3.132)+.21*p+.72*G((65-n.opts.fov)/18,0,1),y=c*(1-Eo((Math.abs(t.pitch)-.46)/.645)),M=u*S+d*w,N=d*S-u*w,E=y>.005||this.arm>.005?this.reach(t,M,N):0,C=Cn(E,y),L=C<this.arm?25.7:9.167;if(this.arm=i?Cn(E,It(this.arm,C,1-Nf(-i*L))):C,this.arm<.005){this.arm=0,this.visible=!1;return}let U=this.arm,P=S*U,B=Eo(U*2.27);this.visible=P>(this.visible?.89:1.08);let W=r?.222:.158,D=t.pitch-W*U*(1.26-.26*U),Y=1.45+G(P*(.233-t.pitch*.82),-.84,1.03),V=t.x+M*U,H=t.z+N*U,j=G(a.height(V,H,t.l)-t.y,-1.47,1.47);!t.l&&V>414&&H<192&&Math.abs(j)>1.39&&(j=0);let ct=It(e.position.y,t.y+Y+j*.729,B);e.position.x=It(e.position.x,t.x,B)+M*U,e.position.z=It(e.position.z,t.z,B)+N*U,e.position.y=ct,D-=Math.atan2(.68*j,Oc(.86,P))*B,e.rotation.set(It(e.rotation.x,D,B),t.yaw,e.rotation.z*(1-.63*B),"YXZ"),this.gap=P}};var Co=[[[39,46,55,62,65],[3,74,6,70,10,67]],[[38,46,53,60,65],[0,65,9,60,12,62,14,65]],[[36,43,51,58,62],[2,67,8,70,11,74]],[[32,39,48,55,62],[6,72,10,67]],[[41,48,55,60,63],[0,63,4,65,7,67,14,72]],[[34,41,51,56,60],[3,70,8,65]],[[39,46,53,55,62],[2,62,5,63,9,67,11,70]],[[37,44,51,56,60],[8,68,12,63]],[[32,39,48,55,58],[1,60,9,63,12,58]],[[31,38,46,53,58],[2,62,5,65,13,70]],[[36,43,51,58,62],[4,67,11,63,14,62]],[[34,41,50,56,60],[]],[[32,39,46,55,60],[0,75,2,74,7,70,10,67]],[[32,39,47,53,60],[0,65,6,63,9,59,12,65]],[[39,46,55,58,65],[4,67,9,62]],[[39,46,53,58,62],[]],[[44,51,55,60,70],[2,74,5,82,9,79]],[[43,50,53,58,65],[0,77,9,70,12,74]],[[41,48,55,60,63],[1,75,8,79,13,72]],[[34,41,51,56,63],[7,70,10,65,12,63]],[[36,43,51,58,62],[0,67,4,70,7,74,14,79]],[[34,41,50,55,62],[3,77,8,74,11,70]],[[32,39,48,55,58],[2,72,5,74,9,75]],[[32,39,47,53,60],[7,71,13,65]],[[39,46,53,55,62],[3,62,6,58,10,55]],[[38,46,53,60,65],[4,53,11,50]],[[36,43,51,58,62],[2,55,8,58,11,62]],[[37,44,51,56,60],[7,60,11,56]],[[32,39,48,55,62],[3,70,10,67]],[[41,48,55,60,63],[5,65,9,60,12,63]],[[34,41,50,55,62],[2,62,5,63,9,65,12,70]],[[34,41,51,56,60],[]]],bg=60/64*.5,aM=s=>440*2**((s-69)/12),Ui=(s,t=1,e)=>{let i=s.createGain();return i.gain.value=t,e&&i.connect(e),i};function Qs(s,t,e,i,n=.65){let r=s.createBiquadFilter();return r.type=t,r.frequency.value=e,r.Q.value=n,i&&r.connect(i),r}function Rn(s,t,e,i=.081){Math.abs(t-(s.previous??-1))<1e-4||(s.previous=t,s.gain.setTargetAtTime(t,e,i))}function Hc(s,t,e){let i=s.createStereoPanner();return i.pan.value=t,i.connect(e),i}function oM(s){return 3.3*Math.sin(s*2.4031)+1.73*Math.sin(s*.7421)}var Wc=class{constructor(t){let e=this.ctx=t.ctx;this.mix=Ui(e,0,t.master),this.air=Ui(e,0,t.master),this.room=Ui(e,0,t.master),this.taps=[],this.tone=Qs(e,"lowpass",2300,this.mix);let i=Qs(e,"highpass",61,this.air),n=Qs(e,"highpass",84,this.tone);this.inlet=Ui(e,.803,n),this.input=Ui(e,.79,this.inlet);let r=e.createBuffer(2,Math.floor(e.sampleRate*6.25),e.sampleRate),a=198812,o=()=>(a=Math.imul(a,1664525)+1013904223|0)/2147483648;for(let c=0;c<2;c++){let u=r.getChannelData(c),d=0;for(let f=0;f<u.length;f++){let p=f/e.sampleRate,v=Math.exp(-p*1.09)*Math.min(1,Math.max(0,(p-.038)*20));d+=(o()-d)*.346,u[f]=d*v}for(let[f,p]of[[.053,.82],[.089,.65],[.142,-.47],[.229,.26]])u[Math.floor((f+.005*o())*e.sampleRate)]+=p}let l=e.createConvolver();l.buffer=r,this.wet=Ui(e,1.25,n),this.inlet.connect(l),l.connect(this.wet);for(let c of[-1,1]){let u=e.createDelay(2),d=Qs(e,"lowpass",1150);u.delayTime.value=bg*(c===1?1.5:2.25)+.0071*c,this.input.connect(u),u.connect(d),d.connect(Hc(e,c*.67,Ui(e,.344,this.inlet))),d.connect(Ui(e,.303,u));for(let f of[.064,.156,.264]){let p=e.createDelay(1);p.delayTime.value=f*(1+c*.157);let v=Ui(e,0,p);this.taps.push(v),t.foley.connect(v);let m=.164*(1-f*3);p.connect(Qs(e,"lowpass",2400-f*4850,Hc(e,c*.81,Ui(e,m,this.room))))}}this.noises=[];let h=e.createBuffer(2,Math.floor(e.sampleRate*5.7),e.sampleRate);for(let c=0;c<2;c++){let u=h.getChannelData(c);for(let d=0;d<u.length;d++)u[d]=o()}this.hiss=h,this.wind=Qs(e,"lowpass",386,Ui(e,.214,i)),this.vent=Qs(e,"bandpass",177,Ui(e,.078,i),2.57),this.hum=Ui(e,.014,i),this.chord=e.createPeriodicWave(new Float32Array(8),Float32Array.of(0,1,.217,.173,.068,.039,.018,.026)),this.felt=e.createPeriodicWave(new Float32Array(9),Float32Array.of(0,1,.377,.127,.068,.042,.031,.016,.015))}start(){let t=this.ctx,e=t.currentTime;this.pos=0,this.next=e+.047,this.zone="",this.active=!0,this.generation=Ui(t,1,this.input);let i=t.createBufferSource();i.buffer=this.hiss,i.loop=!0,i.connect(this.wind),i.connect(this.vent),i.start(),this.noises=[i];for(let[n,r,a]of[[60,-.39,.68],[119.87,.53,.53],[120.21,-.43,.46],[239.7,.07,.142]]){let o=t.createOscillator();o.frequency.value=n,o.connect(Hc(t,r,Ui(t,a,this.hum))),o.start(),this.noises.push(o)}for(let n of this.taps)Rn(n,1,e,.04);Rn(this.room,1,e)}stop(){if(!this.active)return;this.active=!1;let t=this.ctx.currentTime;this.generation.gain.setTargetAtTime(0,t,.012),Rn(this.mix,0,t,.015),Rn(this.air,0,t,.015),Rn(this.room,0,t,.015),this.noises.forEach(e=>e.stop(t+.111));for(let e of this.taps)Rn(e,0,t,.015)}note(t,e,i,n,r,a,o,l="pad"){let h=this.ctx,c=h.createOscillator(),u=h.createGain();l!=="glass"&&c.setPeriodicWave(l==="pad"?this.chord:this.felt),c.frequency.value=aM(t);let d=l==="key"?1.623:3.7;for(let p=0;p<=Math.ceil(n*4);p++){let v=e+p*.25,m=o+d*Math.sin(v*2.117+t)+.93*Math.cos(v*9.317+2*t);!p&&l==="key"&&(m+=8.2),p?c.detune.linearRampToValueAtTime(m,v):c.detune.setValueAtTime(m,v)}let f=u.gain;f.setValueAtTime(1e-5,e),f.linearRampToValueAtTime(i,e+r),l==="pad"&&f.linearRampToValueAtTime(i*.52,e+n*.682),l==="reverse"?f.exponentialRampToValueAtTime(1e-5,e+r+.35):f.exponentialRampToValueAtTime(1e-5,e+n),c.connect(u),u.connect(Hc(h,a,this.generation)),c.start(e),c.stop(e+n+.05)}play(t,e){let i=Math.floor(t/16)%Co.length,n=t%16,r=Math.floor(t/(16*Co.length)),[a,o]=Co[i],l=oM(t)-8,h=this.zone==="library"||this.zone==="ocean";if(!n)for(let c=0;c<a.length;c++){let u=a[c],d=Math.sin(t*2+c*3.874)*.64,f=[.086,.041,.039,.04,.024][c];this.note(u,e+c*.034,f,10.83,c===0?.931:2+c*.13,d,l-3.8),c&&this.note(u,e+.089,f*.514,11.86,1.35+c*.14,-d,l+5.9,"glass")}if(n===11&&i%4!==1){let c=Co[(i+1)%Co.length][0];this.note(c[3]+12,e,.031,3.16,2.32,.57,l+6,"reverse"),this.note(c[2],e+.17,.026,3.2,2.22,-.54,l-11,"reverse")}for(let c=0;c<o.length;c+=2)if(o[c]===n){let u=o[c+1],d=Math.sin(.17*t)*.38,f=.116+.016*Math.cos(4.87*t);this.note(u,e,f,4.27,.028,d,l,"key"),this.note(u+12,e+.018,f*.19,1.88,.009,-d,l+3.6,"glass"),this.note(u+19.026,e,.0097,.747,.008,d,l,"glass")}(h||i>=16&&i<24||r%2)&&n===6&&i%3!==1&&(this.note(a[4]+12,e,.019,5.161,.304,.72,l,"glass"),this.note(a[4]+11.968,e+.21,.013,5.59,.353,-.63,l,"glass"))}update(t,e,i){this.active||this.start();let n=this.ctx.currentTime,r=e==="library"||e==="cinema",a=e==="ocean";if(this.zone!==e&&(this.zone=e,this.tone.frequency.setTargetAtTime(a?976:r?2353:1622,n,1.34),this.wind.frequency.setTargetAtTime(a?247:r?416:559,n,.88),Rn(this.wet,a?1.71:r?1.48:1.16,n,.734),Rn(this.room,r?1.233:.717,n,.373)),Rn(this.mix,t.music*.00867*(i?.791:1),n,t.music?.29:.036),Rn(this.air,t.ambience*.01*(i?.544:1),n,t.ambience?.26:.036),!(!t.sound||document.hidden||!t.music))for(this.next<n-.16&&(this.next=n+.041);this.next<n+.297;)this.play(this.pos++,Math.max(this.next,n+.009)),this.next+=bg}};var lM={D:[50,57,61,66,69],b:[47,54,62,64,69],G:[43,50,57,62,66],A:[45,52,57,61,64],f:[42,49,57,61,66],g:[43,50,54,59,62],e:[40,47,55,59,66],a:[45,52,59,62,64],d:[38,45,54,59,64],C:[48,55,59,62,67],B:[47,54,57,62,66],E:[40,47,56,62,66],F:[42,49,58,61,64],h:[43,50,58,62,64],c:[49,52,57,59,64],m:[45,50,54,59,62]},_g=[["DbGAfgea",[0,6,9,14],[[74,73,69,66],[64,62,69,64],[66,71,74,76],[78,76,69,64],[66,69,73,76],[74,69,71,66],[67,71,74,78],[76,74,73,0]]],["gADbgeca",[0,3,6,8,11,14],[[71,74,78,81,78,74],[73,71,69,64,0,66],[69,71,73,74,0,78],[76,74,71,69,0,62],[67,71,74,78,74,71],[67,66,64,62,0,59],[61,64,69,73,71,69],[66,64,0,62,0,61]]],["BfGdeFba",[0,5,8,13],[[71,69,66,62],[61,0,57,61],[62,66,71,69],[66,0,64,62],[64,67,71,76],[73,70,66,64],[66,62,64,66],[64,62,61,57]]],["dCgfbeha",[2,6,8,10,14],[[69,66,64,62,64],[67,71,72,74,76],[74,71,67,62,66],[69,66,64,61,57],[62,66,69,71,73],[74,71,67,64,62],[64,62,58,55,62],[61,64,69,73,76]]],["GfBeGADm",[0,4,7,11,13],[[79,78,74,71,74],[78,76,73,69,73],[74,71,66,69,71],[67,64,59,62,64],[66,67,71,74,78],[76,73,69,71,73],[74,0,66,69,74],[81,78,76,74,0]]]],hM=[[0,1,2,4,3,1,2,3],[1,3,-1,2,4,-1,3,4],[0,-1,3,-1,4,2,-1,1],[0,3,2,1,3,4,3,-1],[2,1,4,2,3,1,2,4]],Xc=s=>440*Math.pow(2,(s-69)/12);function Mg(s,t,e,i,n){let r=t&15,a=(t>>4)%8,o=(t>>7)%_g.length,[l,h,c]=_g[o],u=lM[l[a]],d=n==="cinema"||n==="ocean",f=d?.813:1,p=f*(o===2?.87:1),v=s.music,m=o===2||n==="ocean",g=o===1||n==="plaza",x=i?.154:[.317,.301,.361,.338,.293][o];if(!s.opts.music)return x;if(g&&r%2&&!i&&(e+=.058),r===0){for(let b of[0,1,3,4]){let w=Xc(u[b]-(b<2?12:0));s.tone(w,.085*p,x*23.82,e+b*.035,"sine",x*2.5,v,b%2?.37:-.37),b>1&&m&&s.tone(w*1.003,.021,x*22.2,e+.21,"triangle",x*3.28,v,b%2?-.49:.49)}s.key(u[0],.17,e,4.4,-.23),s.rustle(d?298:608,.036,6.88,e,-.3,"lowpass",v)}if(r%2===0){let b=hM[o][r/2];if(b>=0){let w=u[b],S=w+(o===3||d?0:12);s.key(S,(.072+Math.sin(r*2)*.016)*p,e,d?3.44:g?1.42:2.38,Math.sin(r)*.6)}}let _=h.indexOf(r);if(_>=0){let b=c[a][_];if(b>0){let w=b+(n==="ocean"?12:0),S=i?1.73:m?5.168:3.5;if(s.key(w,.127*p,e+.009,S,.155),o===4||g){let y=Xc(w-12);s.tone(y,.054*p,2.7,e,"triangle",.082,v,-.164),s.tone(y*2.001,.036*p,2.2,e+.01,"sine",.104,v,-.163)}!i&&m&&s.tone(Xc(w+12)*.999,.024,3.87,e+.212,"sine",.056,v,-.24)}}if(i)r%4===0&&s.tone(139,.313,.318,e,"sine",.007,v,0,43),r%4===2&&s.rustle(3850,.075,.14,e,.165,"highpass",v),r%4===1&&s.key(u[0]-12,.182,e,.32,.03),r%8===4&&s.rustle(1399,.148,.273,e,0,"bandpass",v),[3,11,14].includes(r)&&o%2&&s.key(u[r===14?2:1]-12,.119,e,.338,-.022);else if(g&&!d){if(r%4===2&&s.rustle(5514,.039,.277,e,.362,"highpass",v),[1,6,9,14].includes(r)){let b=Xc(u[[6,14].includes(r)?1:0]-12);s.tone(b,.142,1.32,e,"sine",.018,v,.06,b*.996),s.tone(b*2,.059,.82,e,"sine",.019,v,.06)}[3,7,13].includes(r)&&s.key(u[4]+(r===13?12:0),.113,e+.01,2.31,.41)}else o===3&&[5,13].includes(r)&&s.key(u[3],.083,e,2.07,.611);return x}var wg={stone:[149,1046,4540,1,0],timber:[121,531,3202,1.089,232],steel:[177,1530,3132,1.026,392],resin:[112,773,2920,.897,0],carpet:[105,427,2630,.569,0],outside:[137,917,4720,.993,0],rubber:[93,368,2136,.704,0],concrete:[132,807,3850,.961,0]},Sg=s=>440*Math.pow(2,(s-69)/12),qc=class{constructor(t){this.opts=t,this.step=0,this.next=0,this.awake=!1,this.melodyTime=0}begin(){try{if(!this.ctx){let t=this.ctx=new AudioContext;this.master=t.createGain();let e=t.createDynamicsCompressor();e.threshold.value=-10,e.ratio.value=5,this.master.connect(e),e.connect(t.destination),this.music=t.createGain(),this.foley=t.createGain(),this.music.connect(this.master),this.foley.connect(this.master),this.reverb=t.createConvolver();let i=t.createBuffer(2,Math.round(t.sampleRate*2.77),t.sampleRate);for(let a=0;a<2;a++){let o=i.getChannelData(a);for(let l=0;l<o.length;l++)o[l]=(Math.random()*2-1)*Math.pow(1-l/o.length,3.7)}this.reverb.buffer=i;let n=this.ordinaryWet=t.createGain();n.gain.value=.198,this.reverb.connect(n),n.connect(this.master),this.foley.connect(this.reverb),this.music.connect(this.reverb),this.noise=t.createBuffer(1,t.sampleRate*2,t.sampleRate);let r=this.noise.getChannelData(0);for(let a=0;a<r.length;a++)r[a]=Math.random()*2-1;this.awake=!0,this.apply(),this.rooms=new kc(this)}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{}}apply(){if(!this.awake)return;let t=this.ctx.currentTime;this.master.gain.setTargetAtTime(this.opts.sound?.783:0,t,.039),this.music.gain.setTargetAtTime(this.closed?0:this.opts.music*.0081,t,.155),this.foley.gain.setTargetAtTime(this.opts.sfx*.01,t,.044)}tone(t,e,i,n=0,r="sine",a=.009,o=this.foley,l=0,h=0){if(!this.awake)return;let c=this.ctx,u=c.currentTime+n,d=c.createOscillator(),f=c.createGain();if(d.type=r,d.frequency.setValueAtTime(t,u),h&&d.frequency.exponentialRampToValueAtTime(h,u+i),f.gain.setValueAtTime(1e-5,u),f.gain.linearRampToValueAtTime(e,u+a),f.gain.exponentialRampToValueAtTime(1e-5,u+i),d.connect(f),l!==0){let p=c.createStereoPanner();p.pan.value=G(l,-1,1),f.connect(p),p.connect(o)}else f.connect(o);d.start(u),d.stop(u+i+.015)}rustle(t,e,i,n,r=0,a="lowpass",o=this.foley){if(!this.awake)return;let l=this.ctx,h=l.currentTime+n,c=l.createBufferSource(),u=l.createBiquadFilter(),d=l.createGain();c.buffer=this.noise,c.loop=!0,u.type=a,u.frequency.value=t,u.Q.value=.68,c.connect(u),u.connect(d);let f=l.createStereoPanner();f.pan.value=r,d.connect(f),f.connect(o),d.gain.setValueAtTime(1e-4,h),d.gain.linearRampToValueAtTime(e,h+i*.069),d.gain.exponentialRampToValueAtTime(1e-4,h+i),c.start(h,Math.random()*1.2),c.stop(h+i+.01)}key(t,e=.12,i=0,n=2.8,r=0,a=this.music){let o=Sg(t);this.tone(o,e,n,i,"sine",.009,a,r),this.tone(o*2.003,.18*e,n*.313,i,"sine",.005,a,r),this.tone(o*3.014,.076*e,n*.231,i,"sine",.004,a,r)}changeRoom(t){if(!this.awake||!!this.closed===t)return;this.closed=t;let e=this.ctx,i=e.currentTime;for(let[n,r]of[[this.music.gain,this.opts.music*.0081],[this.ordinaryWet.gain,.198]])n.cancelScheduledValues(i),n.setValueAtTime(n.value,i),n.linearRampToValueAtTime(t?0:r,i+(t?.017:.416));this.rooms?.switchOff(t,i),t?this.dream||(this.dream=new Wc(this)):(this.dream?.stop(),this.next=i+.045)}update(t,e,i,n,r){if(!this.awake)return;if(this.changeRoom(t==="liminal"),this.closed)return this.dream.update(this.opts,i,e);if(!this.opts.sound||document.hidden)return;let a=this.ctx.currentTime,o=t==="rush"&&!e;this.next<a-.15&&(this.next=a+.04),!(this.next>a+.195)&&(this.next+=Mg(this,this.step++,Math.max(.006,this.next-a),o,i))}foot(t,e,i){if(!this.awake||!this.opts.sound||!this.opts.sfx)return;let n=.281+e*.654,r=t*.169,[a,o,l,h,c]=wg[i]||wg.stone,u=.9+Math.random()*.2,d=n*h*(.953+Math.random()*.083);this.tone(a*u,.146*d,.172,.002,"sine",.008,this.foley,r,53*u),this.rustle(o*u,d*.153,.162,.001,r),this.rustle(l*u,d*.053,.111,.042+Math.random()*.016,r*.764,"bandpass"),c&&this.tone(c*u,.031*d,.211,.019,"triangle",.005,this.foley,r,c*u*.774),Math.random()>.55&&this.rustle(l*.36*u,d*.029,.237,.123,r*.763,"bandpass"),i==="rubber"&&this.rustle(940*u,d*.041,.116,.047,r,"lowpass"),i==="steel"&&this.tone(753*u,.021*d,.31,.03,"sine",.003,this.foley,r),i==="outside"&&this.rustle(1746*u,d*.052,.205,.047,r,"highpass"),e>.69&&this.rustle(1130*u,.037*n,.254,.122,-r,"lowpass")}shutter(){this.rustle(3479,.36,.082,.001),this.tone(594,.135,.061,0,"triangle",.002,this.foley,0,144),this.rustle(2166,.219,.063,.091),this.tone(1081,.113,.06,.087,"sine",.002,this.foley,0,232)}bell(t,e=.128,i=0,n=0){this.key(t,e,i,1.521,n,this.foley),this.tone(Sg(t)*3.87,e*.049,.57,i,"sine",.002,this.foley,n)}click(){this.bell(78,.068),this.bell(81,.036,.034)}tick(){this.tone(738,.032,.061,0,"sine",.005)}sparkle(t=0){this.bell([74,76,78,81,83,86,88,90][t%8],.139),this.bell(93,.061,.064)}sing(t=[74,78,81,86],e=.11){t.forEach((i,n)=>this.bell(i,.124,n*e,(n%2-.5)*.42))}win(){this.sing([62,69,74,76,78,81,86,90,93],.123);for(let t=0;t<3;t++)this.key([50,57,66][t],.167,t*.27,5,.054,this.foley)}swoop(){this.rustle(1280,.134,.528,.005,.044,"bandpass"),this.tone(119,.108,.517,.009,"sine",.04,this.foley,0,469)}};var tr=s=>document.getElementById(s),Yc=["Seoul Forest","Bukchon","Palace Gate","Namsan","Han River","Yeouido","Old Town","Jamsil"],Tg=["\uC11C\uC6B8\uC232","\uBD81\uCD0C","\uAD11\uD654\uBB38","\uB0A8\uC0B0","\uD55C\uAC15","\uC5EC\uC758\uB3C4","\uAD6C\uB3C4\uC2EC","\uC7A0\uC2E4"],$c=s=>s.toLocaleString("en-US"),Zc=s=>("0"+(s+1)).slice(-2),cM=[2.89,3.2,3.55,3.69,3.282,3.78,4.47,4.04],uM=[3.8,3.3,2.53,3.62,2.165,2.398,3.019,2.241],jc=class{constructor(t){this.g=t}setup(t,e,i){let n=this.g,r=n.save.arcade.local,a=n.input.touch?"Hold anywhere on the screen":n.input.controller?.using?"Hold A":"Hold Space or the mouse button";return t("Seoul Local","Seoul in Miniature &nbsp; / &nbsp; Model railway","<p>"+a+' to drive. Release to brake. The white pointer predicts where you\u2019ll stop. Let go when it enters the gold band.</p><div class="railLine scroll">'+Yc.map((o,l)=>"<div><i>"+Zc(l)+"</i><span>"+o+"</span><small>"+Tg[l]+"</small></div>").join("")+'</div><div class="buttons gameBest">'+(r?"Best &nbsp; "+$c(r.points)+" &nbsp; "+e(r.stars,16):"Four stops earn a star &nbsp; \xB7 &nbsp; Land all eight with five perfect stops for three")+"</div>"+ht("startActivity",Lt("train","Drive the train"),"gold")+(i?ht("routeGame",Lt("route","Guide me to the railway"),"textBtn"):""),"wide railIntro")}results(t,e){let i=this.g,n=i.fair.result,r=this.hits===8?"All aboard":n.stars?"Right on time":"Last stop";return t(r,"Seoul Local &nbsp; / &nbsp; "+(n.pb&&n.points?"New best":"End of the line"),'<div class="bigTally">'+e(n.stars,26)+"<b>"+$c(this.points)+' pts</b></div><div class="railLine railDone scroll">'+this.resultsList.map((a,o)=>'<div class="s'+a.rank+'"><i>'+Zc(o)+"</i><span>"+Yc[o]+"</span><small>"+a.message+"</small></div>").join("")+'</div><p class="railStat">'+this.hits+" of 8 stops &nbsp; \xB7 &nbsp; "+this.perfect+" perfect &nbsp; \xB7 &nbsp; Best streak "+this.longest+'</p><div class="buttons">'+ht("moreGames",Lt("arcade","Arcade"),"flat")+ht("startActivity",Lt("refresh","Go again"),"gold")+"</div>"+ht("exitGame","Back to mall","textBtn"),"wide railIntro")}begin(){let t=this.g;this.hits=this.perfect=this.step=this.points=this.streak=this.longest=this.elapsed=0,this.s=1.169,this.resultsList=[],this.lever=!1,this.finger=null,this.touchDown=!1,this.pausedHold=this.continueHold=!1,this.station(),this.g.world.local=this,tr("playhouse").innerHTML=`<div class="flyTouch railwayTouch"></div><div class="eventHead"><div class="scoreChip railPts"><small class="over">Seoul Local</small><strong id="railPoints">0</strong><span id="railStats"></span></div>
   <div class="eventTools"><div class="scoreChip railStop"><small class="over" id="railNumber"></small><b id="railName"></b><span id="railKo"></span></div>${Gt("pause","pause","Pause game")}</div></div>
   <div class="railDisplay">
    <div class="railStations">${Yc.map((i,n)=>"<i>"+Zc(n)+"</i>").join("")}</div>
    <div class="railDial"><div class="railGauge"><i class="railZone"></i><i class="railPerfect"></i><i class="railTrack"></i><i class="railPointer"></i><span class="railEngine">${Ot("train",18)}</span></div></div>
    <div class="railInfo"><strong id="railSpeed"></strong><b id="railStatus"></b><span id="railError"></span></div>
   </div>`,this.el=document.querySelector(".railDisplay");let e=document.querySelector(".railwayTouch");e.addEventListener("pointerdown",i=>{i.button!==0||t.page||this.finger!==null||(i.preventDefault(),e.setPointerCapture(i.pointerId),this.finger=i.pointerId,this.touchDown=!0)});for(let i of["pointerup","lostpointercapture","pointercancel"])e.addEventListener(i,n=>{n.pointerId===this.finger&&(this.finger=null)});this.badges=[...document.querySelectorAll(".railStations i")],this.board(),this.camera()}station(){this.v=0,this.lock=0,this.wait=!0,this.restarts=0,this.releaseFirst=!1,this.limit=cM[this.step],this.brake=uM[this.step],this.a=2.747+.709*Math.sin(this.step*1.72),this.goalAt=5.32+11.75*this.step,this.start=this.s,this.goal=.77-this.step*.039,this.inner=this.goal*.426,this.lastAxle=-1,this.drift=0,this.advised=!1,this.started=!1}board(){for(let t=0;t<8;t++)this.badges[t].className=t<this.step?"s"+this.resultsList[t].rank:t===this.step?"current":"";tr("railPoints").textContent=$c(this.points),tr("railStats").textContent=this.streak>1?this.streak+" in a row":this.hits+" / 8 stops",tr("railNumber").textContent="Stop "+Zc(this.step)+" / 08",tr("railName").textContent=Yc[this.step],tr("railKo").textContent=Tg[this.step]}key(t){["Enter","Space","KeyW","ArrowUp"].includes(t)&&(this.touchDown=!0)}pause(){this.continueHold=this.lever}resume(){this.continueHold&&this.v>0&&(this.pausedHold=!0),this.continueHold=!1}release(){this.finger=null,this.touchDown=!1}stop(){this.g.world.local=null,this.release()}get arrival(){return this.s+this.v*this.v/(2*this.brake)}get error(){return this.arrival-this.goalAt}camera(){let t=this.g.world.cam,e=this.v/4.46,i=.411+.103*Math.sin(.161*this.s+.3)+.153*e,n=1.777+Math.max(0,Math.min(1,1.4-t.aspect))*.96+e*.28,r=G((1.15-t.aspect)*1.56,0,1),a=206.5-this.s+.381-.677*e-r*(.685-.586*e),o=1.717+Math.cos(.317*this.s)*.105+.095*e;t.position.set(29.355+n*Math.cos(i),o,a-n*Math.sin(i)),t.lookAt(29.355,1.513+.076*Math.cos(.714*this.s)+.069*(1-e),a),t.fov=G(47.75+4.972*e+12*Math.max(0,1.44-t.aspect),39.3,67),t.updateProjectionMatrix()}judge(){let t=this.s-this.goalAt,e=Math.abs(t),i=e<=this.inner?3:e<=.677*this.goal?2:e<=this.goal?1:0;i?(this.hits++,this.streak++,this.longest=Math.max(this.longest,this.streak),i===3&&this.perfect++):this.streak=0;let n=i?Math.round([0,341,648,964][i]+(1-e/this.goal)*196+53*(this.streak-1)+Math.max(0,136-this.restarts*47)):0;this.points+=n;let r=["Passed","Made it","On time","Perfect"][i];this.resultsList.push({rank:i,message:r,bonus:n,delta:t}),this.board(),this.badges[this.step].className="s"+i;let a=this.g.audio;i>0?(a.sing(i===3?[69,76,81,88]:[67,72,76],.083),a.rustle(556,.046,.16,.14,-.118,"lowpass")):a.sing([60,52],.136),this.lock=this.step===7?1.673:1.254,this.lever=!1}advance(t,e){if(this.lock>0){if(this.lock-=t,this.lock<=0){if(this.step===7){this.lock=1;let o=this.hits===8&&this.perfect>=5?3:this.hits>=6?2:this.hits>=4?1:0;this.g.fair.finish(this.points,o);return}this.step++,this.station(),this.board(),this.releaseFirst=e}return}if(this.releaseFirst){this.releaseFirst=e,this.lever=!1;return}if(this.wait&&!e)return;let i=this.g.audio,n=this.v;e!==this.lever&&(e?(this.wait=!1,this.started=!0,i.tone(223,.034,.117,0,"sine",.01,void 0,-.171,361),i.bell(77,.057,.03)):(this.error<-this.goal&&this.restarts++,i.rustle(948,.048,.319,0,.27,"bandpass"),i.tone(419,.024,.389,.04,"sine",.039,void 0,-.041,175))),this.lever=e;let r=e?this.a:-this.brake,a=Math.min(t,Math.max(0,((e?this.limit:0)-n)/r));if(this.v=G(n+r*a,0,this.limit),this.s+=n*a+.5*r*a*a+this.v*(t-a),this.s-this.goalAt>this.goal&&this.lever){this.s=this.goalAt+this.goal+.025,this.v=0,this.judge();return}if(!e&&this.v<.001){this.v=0,this.s>=this.goalAt-this.goal?this.judge():this.wait=!0;return}this.v>.01&&this.lastAxle!==Math.floor(this.s/.553)&&(this.lastAxle=Math.floor(this.s/.553),i.rustle(773,.058,.073,0,.116,"bandpass"),i.tone(155+this.v*16,.046,.076,0,"triangle",.005,void 0,-.1,116),i.tone(121+this.v*8,.028,.063,.046,"triangle",.007,void 0,.175,94)),e&&!this.advised&&this.error>-.87*this.goal&&(i.bell(84,.053),this.advised=!0)}present(){let t=this.g,e=this.error,i=Math.abs(e)<=this.goal,n=e>this.goal,r=t.input.touch?"Hold screen":t.input.controller?.using?"Hold A":"Hold Space",a=this.pausedHold?r+" to resume":this.releaseFirst?"Release to reset":this.wait?this.started?"Hold to move closer":r+" to drive":this.lever?n?"Too far":i?"Release now":"Release at gold":i?"Braking":n?"Too far":"Hold to move closer";if(this.lock>0){let u=this.resultsList[this.step];a=u.message+(u.bonus?"  +"+$c(u.bonus):"")}let o=this.lock>0?this.resultsList[this.step].rank?"good":"miss":this.wait?"ready":i?"good":n?"miss":"";this.el.dataset.state!==o&&(this.el.dataset.state=o);let l=(u,d)=>{let f=tr(u);f.textContent!==d&&(f.textContent=d)};l("railStatus",a),l("railSpeed",this.v.toFixed(1)+" m/s"),l("railError",this.lock?Math.abs(e)<.005?"Dead centre":Math.round(Math.abs(e)*100)+" cm "+(e>0?"late":"early"):Math.max(0,this.goalAt-this.s).toFixed(1)+" m");let h=this.goalAt-this.start,c=u=>G(.043+.736*(u-this.start)/h,0,1);this.el.style.setProperty("--train",100*c(this.s)+"%"),this.el.style.setProperty("--brake",100*c(this.arrival)+"%"),this.el.style.setProperty("--pointer",this.v>.09?1:0),this.el.style.setProperty("--hit",100*.736*this.goal/h+"%")}update(t){let e=this.g,i=e.input.down,n=e.input.padKeys,r=this.finger!==null||this.touchDown||i.has("Space")||i.has("KeyW")||i.has("Enter")||i.has("ArrowUp")||!!n[0]||!!n[7];this.touchDown=!1,r&&(this.pausedHold=!1),t>0&&!this.pausedHold&&(this.elapsed+=t,this.advance(t,r)),this.camera(),this.present()}};var Qe=s=>document.getElementById(s),dM=["Peace","Heart","Paws","Bloom"],Ag=["V","\u2661","\u2726","\u273F"],fM=["KeyD","KeyF","KeyJ","KeyK"],Kc=["Midnight","Daisy","Rose"],Eg=["Bunny","Stars","Kitten","No prop"],Cg=["#f4cb8d","#9fe4df","#ffabb3","#e2c1f9"],pM=["#142233","#e4f4e8","#562b3c"],kf=[["10-04","Photoism Studio",[403.226,87.16],[402.791,89.679]],["10-60","Photoism Box",[591.307,157.5],[591.802,155.022]],["10-21","Life4cuts",[459.41,235.43],[459.41,238.449]]],mM=[["Free poses","No timer \xB7 choose each pose"],["Snap & smile","Match 2 to 5 poses before the flash"],["Double time","Match 3 to 6 poses \xB7 fast"]],Rg=[[.206,1.506,.19,-.02,-.135,-.147],[.168,1.441,.264,.12,-.196,-.093],[.188,1.508,.192,-.115,-.078,.214],[.136,1.376,.202,-.136,.089,.374]],Pn=1024,pn=768,gM=new le,vM=`
 varying vec2 st;
 uniform sampler2D picture;
 uniform vec4 box;
 uniform vec3 accent;
 void main(){
  vec2 p=(st-box.xy)/box.zw;
  vec3 c=mix(vec3(.039,.086,.132),vec3(.094,.137,.197),st.y);
  c+=accent*.058*exp(-2.*dot(p-.5,p-.5));
  if(min(min(p.x,p.y),min(1.-p.x,1.-p.y))>=0.){
   vec3 a=texture2D(picture,p).rgb;
   c=a*(1.03-.19*dot(p-.5,p-.5))+.009;
  }
  gl_FragColor=vec4(c,1.);
 }`,Ff=class{constructor(t){let e=t.world,i=t.studio.self;this.scene=new ki,this.figure=new ce,this.scene.add(this.figure),this.body=i.parts.map(l=>{let h=new fi(l.geometry,t.studio.skin,1);return h.frustumCulled=!1,this.figure.add(h),h}),this.g=t,this.s=i;let n=(l,h=this.figure)=>{let c=e.shared.get("Cut \u2022 "+l),u=new Bt(c,t.studio.brass);return u.frustumCulled=!1,h.add(u),u},r=this.lapel=new ce;r.matrixAutoUpdate=!1,this.figure.add(r);let a=new Bt(e.shared.get("Gear \u2022 Light pin"),t.studio.brass);a.rotation.y=Math.PI,a.scale.set(.78,.78,3.08),r.add(a,new Bt(e.shared.get("Gear \u2022 Loop"),t.studio.brass)),this.food=new Kn(e,t.studio.brass,r),this.v={gear:this,extra:"photo",x:0,z:0,yaw:0,kind:"self",motion:0,run:0,stride:.732,drift:0,phase:0,scale:1,index:0,phase0:0,smile:0,portraitTime:0,aim:0,nod:0},this.bands=[0,1,2].map(l=>n("band"+l)),this.rooms=[0,1,2].map(l=>n("room"+l,this.scene)),this.handsGeo=[0,1,2,3].map(l=>e.shared.get("Cut \u2022 gesture"+l));let o=l=>{let h=n("gesture0");return h.scale.x=l,{obj:h,target:new k,k:l}};this.right=o(-1),this.left=o(1),this.eye=new Ue(32.81,Pn/pn,.16,5),this.eye.position.set(0,1.594,1.867),this.eye.lookAt(0,1.566,0),this.fade=new be({vertexShader:t.studio.copy.vertexShader,depthTest:!1,depthWrite:!1,uniforms:{picture:{value:null},box:{value:new ge},accent:{value:new k(.77,.51,.51)}},fragmentShader:vM}),this.rtt=new De(Pn,pn,{samples:e.quality>0?4:0})}choose(t){this.previous=this.pose??t,this.pose=t,this.blend=0}hands(t){let e=this.time,i=this.pose,n=this.blend,r=n*n*(3-2*n),a=Math.sin(n*Math.PI);for(let o of[this.left,this.right]){let{obj:l,target:h,k:c}=o,u=p=>It(Rg[this.previous][p],Rg[i][p],r),d=Math.sin(3.821*e+c),f=i===2?1:0;h.set(c*(u(0)+.012*d*(.22+f)+a*.037),u(1)+.011*d+.017*c*f-.129*a,u(2)+a*.147),l.position.copy(h),l.geometry=this.handsGeo[n>.31?i:this.previous],l.rotation.set(u(3)+.065*d*f,u(4)*c,u(5)*c+.085*d,"YXZ"),l.updateMatrix(),l.matrixAutoUpdate=!1,l.matrix.premultiply(t),l.matrixWorldNeedsUpdate=!0}}draw(t,e){let i=this.g,n=i.world,r=this.s,a=n.renderer,o=this.time=t.time,l=t.band;this.rooms.forEach((g,x)=>g.visible=x===t.room),this.body.forEach((g,x)=>g.visible=r.parts[x].visible),this.blend=G(this.blend+e*6.874,0,1);let h=this.v,c=this.pose;h.nod=[-.023,.019,.044,-.035][c]+.024*Math.sin(4.626*o),h.cutSmile=[.737,1.18,.566,1][c],h.cutBend=It([-.124,.154,.207,-.165][this.previous],[-.124,.154,.207,-.165][c],this.blend),r.performer.setXYZW(0,r.row,1,0,0),r.performer.needsUpdate=!0,r.rig.step(h,r.row,o,this.eye.position),r.rig.texture.needsUpdate=!0;let u=this.lapel,d=r.pick[1];if(this.food.set(i.save.dish,.065*Math.sin(o*3.2),.043+.077*Math.sin(o*3)-h.cutBend*.4),u.visible=this.food.bail.visible,u.visible){let g=d===0||d===4||d===8,x=d===8||d===0?1:-1;u.matrix.makeScale(.018,.018,.018).setPosition(x*.104,g?1.268:1.306,g?.156:d===6?.113:.103),u.matrix.premultiply(r.rig.mats[0]),u.matrixWorldNeedsUpdate=!0}this.figure.rotation.y=.113*h.cutBend+.038*Math.sin(o*1.646),this.bands.forEach((g,x)=>{if(g.visible=l===x,!g.visible)return;let _=r.pick[0],b=[.068,.022,.008,.008,.019,.003,.003,.009,.034,.002][_];g.matrixAutoUpdate=!1,g.matrix.copy(r.rig.mats[1]).multiply(gM.makeTranslation(0,b,_===0?.059:.017)),g.matrixWorldNeedsUpdate=!0}),a.setRenderTarget(this.rtt),a.setClearColor(new ae(.036,.081,.129),1),a.render(this.scene,this.eye),a.setRenderTarget(null);let f=this.fade.uniforms;f.picture.value=this.rtt.texture;let p=Qe("negative")?.getBoundingClientRect(),v=innerWidth,m=innerHeight;p?.width&&p.height&&f.box.value.set(p.left/v,1-p.bottom/m,p.width/v,p.height/m),n.quad.material=this.fade,a.render(n.screen,n.ortho)}capture(){let t=new Uint8Array(Pn*pn*4);this.g.world.renderer.readRenderTargetPixels(this.rtt,0,0,Pn,pn,t);let e=document.createElement("canvas");e.width=Pn,e.height=pn;let i=e.getContext("2d",{alpha:!1}),n=i.createImageData(Pn,pn);for(let r=0;r<pn;r++)n.data.set(t.subarray(r*Pn*4,(r+1)*Pn*4),(pn-1-r)*Pn*4);return i.putImageData(n,0,0),e}dispose(){this.rtt.dispose(),this.fade.dispose();for(let t of this.body)t.dispose()}};function xM(s,t,e){let i=t===1?"#214235":"#fffff7",n=t===1?"#906125":"#ffcd95",r=document.createElement("canvas");r.width=Pn+88,r.height=pn*4+340;let a=r.getContext("2d",{alpha:!1}),o=r.width/2;a.fillStyle=pM[t],a.fillRect(0,0,r.width,r.height);let l=(u,d,f,p,v=i)=>{a.font=p,a.fillStyle=v,a.textAlign="center",a.fillText(u,d,f)},h=(u,d,f)=>{a.beginPath(),a.moveTo(u,d-f);for(let p=0;p<4;p++){let v=p*Math.PI*.5;a.quadraticCurveTo(u+.096*f*(Math.cos(v)+Math.sin(v)),d+.096*f*(Math.sin(v)-Math.cos(v)),u+Math.cos(v)*f,d+Math.sin(v)*f)}a.fillStyle=n,a.fill()};l("S T A R F I E L D    C O E X    /    S E O U L    \u2022    B 1",o,64,"700 23px Manrope",n);for(let u of[-1,1])for(let d of[0,1])h(o+u*(388+58*d),52,26-13*d);s.forEach((u,d)=>{let f=105+(pn+26)*d;a.drawImage(u,44,f),a.fillStyle=n,a.fillRect(22,f+74,4,96),a.fillRect(r.width-26,f+pn-170,4,96)});let c=r.height;l("Afterglow",o,c-53,"500 italic 91px Bodoni, serif"),l("FOUR CUTS",174,c-72,"800 25px Manrope",n),l(e+"    /    "+new Date().toLocaleDateString("en-GB",{day:"2-digit",month:"short",year:"numeric"}),r.width-185,c-72,"700 22px Manrope",n);for(let u of[-1,1])h(o+u*245,c-77,27);return r.toDataURL("image/jpeg",.961)}var Jc=class{constructor(t){this.g=t,this.booth=!0,this.level=1,this.room=0,this.band=1,this.venue=0}has(t){return kf.some(e=>e[0]===t)}choose(){let t=kf.findIndex(e=>e[0]===this.g.venue?.id);this.venue=Math.max(0,t),this.room=this.venue,this.band=[1,0,2][this.room]}item(){let[t,e,i,n]=kf[this.venue];return{id:"four",unit:t,title:e,spot:Le(i),look:Le(n)}}get id(){return"four"+this.level}setup(t,e,i){let n=this.g,r=this.item(),a='<p>Make a strip of four portraits. Copy the symbols from left to right before the shutter fires, or take your time in Free poses.</p><div class="scroll songlist">'+mM.map(([o,l],h)=>ht("cutMode:"+h,"<span><b>"+o+"</b><small>"+l+"</small></span>"+(h?e(n.save.arcade["four"+h]?.stars||0,16):Ot("camera")),"pickSong"+(this.level===h?" selected":""))).join("")+'</div><div class="buttons cutSetup">'+ht("cutRoom",Lt("refresh",Kc[this.room]),"flat","Change set")+ht("cutBand",Lt("star",Eg[this.band]),"flat","Change headband")+"</div>"+ht("startActivity",Lt("camera","Enter booth"),"gold");return i&&(a+=ht("routeGame",Lt("route","Guide me to "+r.title),"textBtn")),t("Four Cuts",r.title+" &nbsp; / &nbsp; "+r.unit,a,"wide cutIntro")}results(t){let e=this.g,i=e.fair.result,n=this.clean,r=this.level?'<div class="cutScore">'+t(i.stars,21)+"<b>"+i.points.toLocaleString("en-US")+" pts</b></div><p>"+n+" of 4 sequences matched"+(i.pb&&i.points?" &nbsp; \xB7 &nbsp; New best":"")+"</p>":"";return'<div class="box pane appear stripReady"><div class="cutReview scroll"><img alt="Your four portraits" src="'+this.print+'"></div><div class="cutDone"><header class="panelHeader"><div><div class="small over">Four Cuts &nbsp; / &nbsp; '+Kc[this.room]+"</div><h2>Studio print</h2></div>"+Gt("exitGame","close","Back to mall")+"</header>"+r+'<p class="aside" id="keptStrip">Added to the Free walk album</p>'+ht("cutSave",Lt("download","Save strip"),"gold")+ht("startActivity",Lt("refresh","Play again"),"flat")+'<div class="buttons">'+ht("cutOptions",Lt("options","Booth"),"textBtn")+ht("exitGame",Lt("compass","Back to mall"),"textBtn")+"</div></div></div>"}handle(t,e){let i=this.g;switch(t){case"cutMode":this.level=+e;break;case"cutRoom":this.room=(this.room+1)%3;break;case"cutBand":this.band=(this.band+1)%4;break;case"cutOptions":return i.fair.exit(!0),i.fair.choice=3,i.open("activity"),!0;case"cutSave":return $s(this.print,"Afterglow - Four Cuts "+this.item().unit),!0;case"cutPose":return this.hit(+e),!0;case"cutSnap":return this.snap(),!0;case"cutUndo":return this.undo(),!0;default:return!1}if(i.page==="activity"){Qe("menu").innerHTML=i.fair.display(),Qe("menu").querySelector(".box").classList.remove("appear");let n=t+(e==null?"":":"+e),r=Qe("menu").querySelector('[data-do="'+n+'"]');i.input.padKeys.some(Boolean)&&r?.focus({preventScroll:!0}),r?.scrollIntoView({block:"nearest"})}else this.labels();return!0}begin(){let t=this.g;this.device=new Ff(t),this.device.choose(0),this.print="",this.time=0,this.clean=this.points=0,this.shots=[],this.sequence=[],this.stage="intro",this.when=1.1;let e=t.fair.gate;e.innerHTML='<div class="cuts"><header><div class="cutBrand">'+Ot("camera",24)+'<strong>Four Cuts</strong></div><div id="cutLabel" class="over"></div>'+Gt("pause","pause","Pause")+'</header><div class="cutStudio"><div id="negative"><i></i><span id="cutBeat"></span></div><div class="cutTimeline">'+[1,2,3,4].map(i=>"<div><small>"+Se(i)+"</small></div>").join("")+'</div></div><div class="cutDeck"><div id="cutCues"></div><div class="cutKeys">'+dM.map((i,n)=>ht("cutPose:"+n,"<b>"+Ag[n]+"</b><span>"+i+"</span><i></i>","gesture",i)).join("")+(this.level?"":ht("cutSnap",Lt("camera","Snap"),"gold"))+"</div></div><footer>"+ht("cutRoom",Lt("refresh","Stage"),"textBtn","Change set")+ht("cutBand",Lt("star","Prop"),"textBtn","Change headband")+(this.level?'<span id="cutPoints"></span>':ht("cutUndo",Lt("left","Retake"),"textBtn"))+"</footer></div>",e.querySelectorAll(".gesture").forEach((i,n)=>i.style.setProperty("--tone",Cg[n])),this.labels(),this.row()}labels(){if(!Qe("negative"))return;let t=this.g;this.pad=!!t.input.controller.using;let e=t.fair.gate;e.querySelector('[data-do="cutRoom"] span').textContent=Kc[this.room],e.querySelector('[data-do="cutBand"] span').textContent=Eg[this.band],e.querySelectorAll(".gesture i").forEach((i,n)=>i.textContent=this.pad?["X","A","Y","B"][n]:t.input.touch?"":"DFJK"[n])}row(){let t=this.shots;document.querySelectorAll(".cutTimeline div").forEach((n,r)=>{if(n.classList.toggle("inFrame",r===t.length),n.querySelector("img")?.remove(),t[r]){let a=new Image;a.src=t[r].toDataURL("image/jpeg",.78),n.append(a)}});let e=Qe("playhouse").querySelector('[data-do="cutUndo"]');e&&(e.disabled=!t.length);let i=Math.min(4,t.length+1);Qe("cutLabel").textContent="Frame "+Se(i)+"   /   04",this.level?(Qe("cutPoints").textContent=this.points.toLocaleString("en-US")+" pts",Qe("cutCues").textContent=this.stage==="intro"?"Copy the poses from left to right":""):(this.stage="input",Qe("cutCues").textContent="Choose a pose, then "+(this.g.input.touch?"tap Snap":this.g.input.controller.using?"press RT":"press Space")),this.highlight(this.device.pose)}key(t){let e=fM.indexOf(t);if(e>=0)return this.hit(e);(t==="Enter"||t==="Space")&&this.snap(),t==="KeyR"&&this.undo(),t==="KeyC"&&this.handle("cutBand"),t==="KeyZ"&&this.handle("cutRoom")}highlight(t){document.querySelectorAll(".gesture").forEach((e,i)=>e.classList.toggle("active",t===i))}cue(){let t=this.shots.length+(this.level===1?2:3);this.stage="input",this.when=this.time,this.match=0,this.misses=0,this.warn=0,this.span=(this.level===1?2.84:1.894)+t*(this.level===1?.476:.282),this.sequence=[];for(let e=0;e<t;e++){let i=Math.floor(Math.random()*4);i===this.sequence[e-1]&&(i=(i+1+Math.floor(Math.random()*3))%4),this.sequence.push(i)}Qe("cutCues").innerHTML='<div class="toMatch">'+this.sequence.map(e=>'<span style="--tone:'+Cg[e]+'">'+Ag[e]+"</span>").join("")+'</div><div class="countLine"><i></i></div>',this.progress(),this.g.audio.bell(71,.067)}progress(){Qe("cutCues").querySelectorAll(".toMatch span").forEach((t,e)=>{t.className=e<this.match?"ok":e===this.match?"next":""})}hit(t){if(!(this.stage!=="input"||this.g.page)){if(this.device.choose(t),this.highlight(t),!this.level){this.g.audio.bell(66+2*t,.048);return}if(t===this.sequence[this.match]){if(this.g.audio.bell([67,71,74,79,83,86][this.match],.068),this.match++,this.progress(),this.match===this.sequence.length){let e=G(1-(this.time-this.when)/this.span,0,1);this.points+=Math.max(120,Math.round(670+330*e)-this.misses*103),this.misses||this.clean++,this.ready(this.misses?"Matched":"Perfect")}}else{this.misses++;let e=Qe("cutCues");e.classList.remove("miss"),e.offsetWidth,e.classList.add("miss"),this.g.audio.tone(177,.062,.08,.113,"triangle",.007,void 0,0,102)}}}snap(){!this.level&&!this.g.page&&this.stage==="input"&&this.ready("Smile")}undo(){this.stage!=="input"||this.level||!this.shots.length||this.g.page||(this.shots.pop(),this.row(),this.g.audio.rustle(476,.058,.35,.014))}ready(t){this.stage="snap",this.when=this.time+.426,Qe("cutCues").textContent=t,Qe("cutBeat").textContent="",this.exposure=0}expose(){this.shots.push(this.device.capture()),this.g.audio.shutter(),this.row(),this.stage="flash",this.when=this.time+.672,Qe("cutCues").textContent=this.shots.length===4?"Printing\u2026":this.level?"Get ready":"";let t=Qe("negative");t.classList.remove("flash"),t.offsetWidth,t.classList.add("flash")}finish(){let t=this.g;this.stage="done",this.print=xM(this.shots,this.room,this.item().unit);let e="b"+Date.now();for(t.save.free.unshift({id:e,title:"Four Cuts \xB7 "+Kc[this.room],view:Mc(t),date:new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})});t.save.free.length>24;)fn.discard(t.save.free.pop().id);fn.save(e,this.print).then(n=>{!n&&Qe("keptStrip")&&(Qe("keptStrip").textContent="Storage unavailable. Save a copy before leaving.")}),t.save.strips=(t.save.strips||0)+1;let i=this.level?this.points>=3e3&&this.clean===4?3:this.points>=2230?2:this.points>=1160?1:0:0;this.level?t.fair.finish(this.points,i):(t.audio.sing([69,74,78,81]),t.open("tally")),t.persist()}update(t){if(this.g.page){this.device.draw(this,0);return}if(this.pad!==this.g.input.controller.using&&this.labels(),this.time+=t,this.device.draw(this,t),this.stage==="input"&&this.level){let e=this.span-(this.time-this.when),i=Math.ceil(e),n=Qe("cutBeat");i<=3&&i>0&&i!==this.warn&&(n.textContent=this.warn=i,this.g.audio.bell(75-i,.036)),document.querySelector(".countLine i").style.transform="scaleX("+G(e/this.span,0,1)+")",e<=0&&(this.points+=Math.round(311*this.match/this.sequence.length),this.ready("Time!"))}else this.time>=this.when&&(this.stage==="intro"?this.cue():this.stage==="snap"?this.expose():this.stage==="flash"&&(this.shots.length===4?this.finish():this.level?this.cue():this.row()))}stop(){this.device?.dispose(),this.device=null,this.print="",this.shots=[]}};var aa=s=>document.getElementById(s),Qc=[-.3915,-.1305,.1305,.3915],oa=[6547184,16760931,16745858,10004479],yM=["D","F","J","K"],zf={D:[50,66,69,73,74],G:[43,67,69,71,74],A:[45,64,69,73,76],B:[47,62,66,69,74],e:[40,64,67,71,76],f:[42,66,69,73,78],E:[40,64,68,71,76],a:[45,67,69,72,76],F:[41,65,69,72,76],C:[48,64,67,72,76],d:[50,65,69,72,74],g:[43,62,67,71,74]},Ts=[{title:"Falling Snow",bpm:88,difficulty:"Gentle",bars:"DGBADGBAfeGADBGAD",score:["1.2.3...","2...1...","0.1.2.3.","1.......","1.2.3...","2.3.2...","0.1.2.0.","1...3...","3.2.1...","0.1.2...","2.1.0.1.","3...2...","1.2.3.2.","1...0...","0.1.2.3.","2...1...","0......."]},{title:"City in Blue",bpm:112,difficulty:"Lively",bars:"aFgCaFgCdgaCaFgCadFgCgaC",score:["0.1.2..1","0.23..2.","102.1.3.","2..10.2.","0.1.2..3","2.1.0.2.","1.2.3.21","2.......","0.123.21","0..12.3.","1.0.3.21","0...1..2","3.2.1..2","3.2.1..2","3.2.1.0.","1..02...","0.1.2.13","102.1.3.","0.2.3.21","0.1.2.3.","1..12.3.","2.1.0.2.","3.2.1.21","0......."]},{title:"Last Train",bpm:136,difficulty:"Brisk",bars:"BDGABfGABDGAefGABfGABfEADGBADGAD",score:["X.1.2.12","3.210.1.","2.1.0312","Y.23..1.","X.1.2.12","3.210.1.","2.1.2.31","X...Y...","012.321.","013.210.","X.1.3.12","3.20.1.2","012.321.","3.1.012.","3.21X.12","Y...1..3","X.12X.12","Y.21Y.21","Z.01Z.21","30.12..1","3.20X.12","Y.21X.12","Y.01Z.21","30..1...","X.2.1023","2.10Y.21","0.12X.12","3.21Z.21","X.1.3.21","2.10Y.21","0.1.2.3.","X......."]}],bM={0:[0],1:[1],2:[2],3:[3],X:[0,3],Y:[0,2],Z:[1,3],".":[]};function _M(s){let t=Ts[s],e=30/t.bpm,i=[],n=t.bars.length*8;for(let r=0;r<t.bars.length;r++){let a=zf[t.bars[r]];for(let o=0;o<8;o++)for(let l of bM[t.score[r][o]])i.push({lane:l,at:(r*8+o)*e,note:a[l+1]})}return{piece:t,notes:i,pulse:e,length:n}}function MM(s){return new ae(s).convertLinearToSRGB()}var tu=class{constructor(t){this.g=t;let[e,i,n,r]=t.meta.piano;this.root=new ce,t.world.scene.add(this.root),this.root.position.set(e,r,i),this.root.rotation.y=n,this.root.updateMatrixWorld();let a=t.world.devices.get("Ivory"),o=t.world.devices.get("Ebony"),l=0;this.keys=[];for(let[c,u]of a.entries())this.keys.push(u),![1,4].includes(c%7)&&c<51&&this.keys.push(o[l++]);for(let c of this.keys)this.root.attach(c),c.userData.pressed=0;this.rack=new ce,this.root.add(this.rack),this.rack.position.set(0,.797,-.109),this.rack.rotation.x=-.126;let h=(c,u,d,f,p,v,m,g)=>{let x=ii(g),_=new Bt(new Vn(p,v,m),x);return _.position.set(u,d,f),c.add(_),_};h(this.rack,0,.417,-.049,1.14,1.067,.033,1516086);for(let c=0;c<5;c++)h(this.rack,(c-2)*.261,.441,-.027,.0038,.993,.01,6844798);for(let c of[-1,1])h(this.rack,.562*c,.417,-.025,.017,1.07,.032,12950366),h(this.rack,0,.417+.523*c,-.025,1.126,.017,.025,16767625),h(this.rack,.537*c,.42,-.021,.003,1.043,.012,16772536);h(this.rack,0,.024,.015,1.084,.007,.016,16768650),this.lamps=[],this.fountains=new qe(this.rack,390,zi(1.38)),this.gems=new qe(this.rack,122,zi(1.087)),this.tails=new qe(this.rack,75,new Vn(2,2,2)),this.laneKeys=Qc.map((c,u)=>{let d=h(this.rack,c,-.019,.024,.23,.042,.018,oa[u]);this.lamps.push(d),h(this.rack,c,.467,-.022,.254,.923,.002,oa[u]).material.color.multiplyScalar(.201);let p=new Bt(new oi(.046,.005,6,4),ii(oa[u]));return p.position.set(c,.024,.031),this.rack.add(p),a[[12,21,30,39][u]]}),this.flares=[],this.rack.visible=!1,this.strokes=new Float32Array(4),this.project=new k,this.u=new k,this.v=new k}begin(t){this.index=t,Object.assign(this,_M(t)),this.rack.visible=!0,this.root.visible=!0,this.accuracy=this.points=this.perfect=this.combo=this.comboBest=this.hits=this.judged=this.earned=this.lastFeedback=this.penalties=0,this.elapsed=-Math.max(2.25,8*this.pulse),this.nextSound=-8,this.running=!1,this.lookAhead=[1.59,1.296,1.137][t],this.strokes.fill(0),this.flares.length=0;let e=this.g;aa("playhouse").innerHTML=`<div class="eventHead"><div class="scoreChip"><small class="over">Winter Keys</small><strong id="recPoints">0</strong><span class="gameSub" id="recHits">0 / ${this.notes.length} notes</span></div>
  <div class="eventTools"><div class="scoreChip trackNow"><small class="over">Live Plaza</small><b>${this.piece.title}</b><span>${this.piece.bpm} BPM</span></div>${Gt("pause","pause","Pause game")}</div></div>
  <div class="songProgress"><i></i></div><div class="tempoCall" id="gameCount"></div>
  <div class="phrase"><b id="phrase"></b><span id="chain"></span></div>
  ${(e.input.controller.using?["X","A","Y","B"]:yM).map((i,n)=>'<button class="musicKey lane'+n+'" aria-label="Key '+i+'" data-lane="'+n+'">'+i+"</button>").join("")}
  <div class="pianoHelp">${e.input.controller.using?"Play X \xB7 A \xB7 Y \xB7 B":e.input.touch?"Tap a key":"Play D \xB7 F \xB7 J \xB7 K"} as each note crosses the gold line</div>`,this.pads=Array.from(document.querySelectorAll(".musicKey"));for(let i of this.pads)i.addEventListener("pointerdown",n=>{n.preventDefault(),this.hit(+i.dataset.lane)}),i.addEventListener("click",n=>{n.detail||this.hit(+i.dataset.lane)});this.bar=document.querySelector(".songProgress i"),this.feedback=aa("phrase"),this.chain=aa("chain"),this.help=document.querySelector(".pianoHelp"),this.makeBus(),this.camera()}makeBus(){let t=this.g.audio;if(!t.awake)return;let e=t.ctx;this.bus=e.createGain(),this.bus.connect(t.master),this.bus.connect(t.reverb),this.bus.gain.value=G(t.opts.music*.0093+t.opts.sfx*.0026,0,1)}pause(){if(this.running=!1,this.bus){this.bus.gain.setTargetAtTime(0,this.g.audio.ctx.currentTime,.04);let t=this.bus;setTimeout(()=>t.disconnect(),260),this.bus=null}}resume(){this.running=!0,this.bus||this.makeBus(),this.lastTime=performance.now(),this.nextSound=Math.max(-8,Math.ceil(this.elapsed/this.pulse))}backing(t,e){let i=this.g.audio,n=i.ctx,r=this.bus,a=Math.floor(t/8);if(!i.awake||!r)return;if(t<0){t%2===0&&i.bell(t===-2?82:74,.103,e);return}if(a>=this.piece.bars.length)return;let o=zf[this.piece.bars[a]],l=t%8,h=this.index,c=(d,f,p,v=0)=>i.key(d,f,e,p,v,r),u=440*Math.pow(2,(o[0]-69)/12);if(l===0){c(o[0],.209,4.24,-.168);for(let d of[1,2,3])i.tone(440*Math.pow(2,(o[d]-81)/12),.052,this.pulse*14,e,"sine",.21,r,(d-2)*.474);i.tone(u*.5,.147,2.89,e,"sine",.097,r)}h?((l===0||l===4||l===3&&a%2||h===2&&l%2===0)&&(i.tone(123,.348,.304,e,"sine",.007,r,0,38),l>0&&c(o[0]+(l===3?7:0),.153,.882)),l%4===2&&i.rustle(1530,.147,.222,e,.157,"bandpass",r),l%2===1&&(i.rustle(5318,.082,l===7?.266:.107,e,-.187,"highpass",r),c(o[2]-12,.097,1.115,-.277)),c(o[(l+a)%3+1]-12,.088,1.23,.41)):(l>0&&c(o[[1,2,1,3,2,4,3,2][l]]-12,.087,2.504,l*.127-.51),l===4&&c(o[0]+7,.136,2.323))}key(t){let e=["KeyD","KeyF","KeyJ","KeyK"].indexOf(t);e<0&&(e=["ArrowLeft","ArrowDown","ArrowUp","ArrowRight"].indexOf(t)),e>=0&&this.hit(e)}label(t,e){this.feedback.textContent=t,this.feedback.style.color=e,this.chain.textContent=this.combo>=2?this.combo+" streak":"",this.lastFeedback=this.elapsed,this.feedback.parentElement.animate([{opacity:1,transform:"translate(-50%,3px) scale(1.08)"},{opacity:1,transform:"translate(-50%,0) scale(1)"}],{duration:147})}hit(t){if(!this.running||this.strokes[t]>.924)return;let e=this.g,i=this.elapsed+Math.min(.065,(performance.now()-this.lastTime)*.001),n=null,r=.18;for(let c of this.notes)if(!c.done&&c.lane===t){let u=Math.abs(c.at-i);if(u<r&&(r=u,n=c),c.at>i+.19)break}this.strokes[t]=1;let a=n?n.note:zf[this.piece.bars[G(Math.floor(i/this.pulse/8),0,this.piece.bars.length-1)]][t+1],o=this.keys[a-21];if(o.userData.pressed=1,e.audio.key(a,n?.337:.157,.001,2.364,(t-1.5)*.275,e.audio.foley),!n){i>=-.224&&this.judged<this.notes.length&&(this.combo=0,this.penalties+=.298,this.label("Off beat","#ffaba2"));return}let l=r<.072,h=l?1:r<.124?.802:.553;n.done=!0,this.hits++,this.judged++,this.combo++,l&&this.perfect++,this.earned+=h,this.comboBest=Math.max(this.comboBest,this.combo),this.label(l?"Perfect":r<.124?"Great":"Good",l?"#ffdb8b":"#9cffee"),this.points+=Math.round((100+Math.min(20,this.combo-1)*2)*h),aa("recPoints").textContent=this.points.toLocaleString("en-US"),aa("recHits").textContent=this.hits+" / "+this.notes.length+" notes",this.flares.push({lane:t,t:this.elapsed}),this.combo%12===0&&e.audio.bell(a+12,.039,.09,.477)}camera(){let t=this.g.world.cam,e=this.root;t.position.copy(e.localToWorld(this.u.set(0,1.492,1.072))),t.lookAt(e.localToWorld(this.v.set(0,1.143,-.216))),t.fov=Math.min(117,Math.max(55.5,Math.atan(.548/t.aspect)*360/Math.PI)),t.updateProjectionMatrix(),t.updateMatrixWorld();for(let i=0;i<4;i++){let n=this.project.set(Qc[i],.717,.041);e.localToWorld(n),n.project(t);let r=this.pads[i];r.style.left=((n.x*.5+.5)*100).toFixed(2)+"%",r.style.top=G((.5-.5*n.y)*100+10.8,69,90).toFixed(2)+"%"}}geometry(t){let e=this.elapsed;this.tails.begin(),this.gems.begin(),this.fountains.begin();for(let i of this.notes){if(i.done)continue;let n=(i.at-e)/this.lookAhead;if(n>1)break;if(n<-.178)continue;let r=Qc[i.lane],a=G((1-n)*19,0,1),o=oa[i.lane],l=.024+n*.86;this.tails.put(r,l+.019,.012,.089*a,.019*a,.006,o,0,1.03),this.gems.put(r,l+.015,.035,.052*a,.038*a,.035,o,0,1.38),this.gems.put(r,l+.016,.048,.017*a,.019*a,.016,16776670)}for(let i=0;i<4;i++){let n=this.strokes[i];this.strokes[i]=Math.max(0,n-t*4.13),this.pads[i].classList.toggle("press",n>.397),this.lamps[i].material.color.copy(MM(oa[i])).multiplyScalar(.516+n*1.22),this.laneKeys[i].userData.pressed=Math.max(n,this.laneKeys[i].userData.pressed)}for(let i=0;i<this.keys.length;i++){let n=this.keys[i],r=n.userData.pressed;n.rotation.x=.062*Math.sin(r*2.144),n.userData.pressed=Math.max(0,r-t*4.387)}this.flares=this.flares.filter(i=>e-i.t<.411);for(let i of this.flares){let n=(e-i.t)/.411;for(let r=0;r<23;r++){let a=r*2.399,o=.02*(1-n)*(1+.474*Math.cos(r*42));this.fountains.put(Qc[i.lane]+n*Math.cos(a)*.174,.038+n*(.191+.174*Math.sin(a))-.097*n*n,.066+n*.076*Math.sin(r),o,o,o,oa[i.lane],e*3.2,1.27)}}this.tails.end(),this.gems.end(),this.fountains.end()}update(t){let e=performance.now();this.camera();let i=this.running?G((e-this.lastTime)*.001,0,.271):0;this.lastTime=e,this.elapsed+=i;let n=this.elapsed,r=aa("gameCount");if(r.hidden=n>.426,r.hidden||(r.textContent=n<0?Math.ceil(-n/(this.pulse*2)):"Play"),this.help.hidden=n>3.88,this.running)for(;this.nextSound*this.pulse<n+.131&&this.nextSound<this.length;)this.backing(this.nextSound,Math.max(.004,this.nextSound*this.pulse-n)),this.nextSound++;for(let a of this.notes){if(a.at>n)break;a.done||a.at+.18>=n||(this.combo=0,this.judged++,a.done=!0,this.label("Miss","#ffa9a6"))}if(this.bar.style.transform="scaleX("+G(n/(this.length*this.pulse),0,1)+")",n-this.lastFeedback>.777&&(this.feedback.textContent="",this.chain.textContent=""),this.geometry(i),this.running&&n>this.length*this.pulse+.094){this.accuracy=G((this.earned-this.penalties)/this.notes.length,0,1);let a=this.accuracy>=.921?3:this.accuracy>=.76?2:this.accuracy>=.566?1:0;this.g.fair.finish(Math.max(0,this.points-Math.round(100*this.penalties)),a)}}stop(){this.pause(),this.rack.visible=!1;for(let t of this.keys)t.rotation.x=0,t.userData.pressed=0}idle(t){this.root.visible=this.g.world.cam.position.distanceToSquared(this.root.position)<940}};var In=[{name:"Han River",screen:"A",difficulty:"Easy",beat:.91,speed:4.82,stars:"554333456777654322345566778765432345",pitch:[62,66,69,73,74,76,78,81,83,86]},{name:"North",screen:"B",difficulty:"Normal",beat:.82,speed:5.64,stars:"556678865422346766433457865332124346877655432",pitch:[59,62,66,69,71,74,76,78,81,83]},{name:"Waves",screen:"C",difficulty:"Skilled",beat:.732,speed:6.09,stars:"543224677643344568753223576765423457888654212456643346554",pitch:[57,62,64,66,69,71,73,74,78,81]},{name:"Orbit",screen:"D",difficulty:"Expert",beat:.66,speed:6.63,stars:"5446788654236754422357656786421225479865432457642346864224679865312355754",pitch:[62,64,69,71,74,76,78,81,86,88]}];for(let[s,t]of In.entries())t.x=431.4+s*30.8,t.steps=Array.from(t.stars,e=>(+e-5)*.684),t.length=t.steps.length*t.beat+1.469,t.alt=e=>{e=G(e,0,t.steps.length-1);let i=Math.floor(e),n=e-i;return It(t.steps[i],t.steps[i+1]??t.steps[i],n*n*(3-2*n))};var Ro=s=>document.getElementById(s),Pg=16767847;function wM(){let s=new ce,t=[],e=[16774872,16762722,16775667,16017993,6874349,13598518,15721126,4400460].map(h=>ii(h));function i(h,c,u,d,f){let p=new He;p.setAttribute("position",new ye([...c,...u,...d],3));let v=new Bt(p,e[f]);h.add(v);let m=new La(new Ba(p),new Er({color:4333889}));h.add(m)}let n=[.911,.024,0],r=[.397,.167,0],a=[.153,-.197,0],o=[-.525,.042,0],l=[-.059,.098,0];for(let h of[-1,1]){let c=[.283,.039,h*.165],u=[-.34,.041,h*.129];i(s,n,c,r,1),i(s,n,a,c,5),i(s,a,r,c,0),i(s,c,r,l,2),i(s,a,l,o,3),i(s,l,u,c,1),i(s,a,c,u,0),i(s,[-.136,-.078,0],u,[-.977,.248,h*.309],3),i(s,[-.335,.109,0],u,[-.977,.248,h*.309],1),i(s,[.314,.107,h*.133],[.416,.07,h*.143],[.319,.043,h*.166],7);let d=new ce;s.add(d),t.push(d);let f=[-.504,.302,h*1.083],p=[-.069,.071,h*.502],v=[-.748,.185,h*.795];i(d,[.283,.092,.039*h],p,f,0),i(d,[.283,.092,.039*h],p,u,1),i(d,f,p,v,2),i(d,u,v,p,6),i(d,u,v,[-.639,.152,h*.389],5)}return{bird:s,wings:t}}var Ig=()=>new Bt(new oi(.524,.032,7,30),ii(16768902)),eu=class{constructor(t){this.g=t;let e=this.scene=new ce;t.world.scene.add(e),e.visible=!1,Object.assign(this,wM()),e.add(this.bird),this.shine=new qe(e,480,zi(1.125)),this.ribbon=new qe(e,245),this.flares=new qe(e,128,new Za(1,0),!0),this.flares.o.material.opacity=.186,this.knots=Array.from({length:12},()=>{let i=new ce;e.add(i);let n=new Bt(zi(1.15),ii(16775353)),r=Ig();n.scale.set(.489,.48,.643),i.add(n,r);let a=Ig();a.scale.setScalar(1.114),a.material=ii(4596816);let o=new Bt(new Fa(.537,34),ii(4662850));return o.position.z=-.148,i.add(a,o),{set:i,gem:n,ring:r,rim:a}})}begin(t){let e=this.g,i=this.film=In[t];this.index=t,this.time=-2.749,this.y=this.speed=this.points=this.next=this.combo=this.comboBest=this.hits=this.perfect=0,this.finished=!1,this.touched=!1,this.started=this.startedFlying=!1,this.pressed=!1,this.events=[],this.flightTrail=[],this.scene.visible=!0,Ro("playhouse").innerHTML=`<div class="flyTouch"></div><div class="eventHead"><div class="scoreChip"><small class="over">Paper Flight</small><strong id="flyPts">0</strong><span id="flyCount"></span></div>
    <div class="eventTools"><div class="scoreChip trackNow"><small class="over">Screen ${i.screen}</small><b>${i.name}</b><span>${i.difficulty}</span></div>${Gt("pause","pause","Pause game")}</div></div>
    <div class="songProgress"><i></i></div><div class="tempoCall" id="readyBird"></div>
    <div id="flyScore"></div><div class="flyPrompt">${Ot("bird",21)}<span><b>${e.input.touch?"Hold the screen":"Hold Space"}</b> to climb &nbsp; \xB7 &nbsp; Release to dive</span></div>`;let n=document.querySelector(".flyTouch");n.addEventListener("pointerdown",r=>{r.button!==0||e.page||(r.preventDefault(),n.setPointerCapture(r.pointerId),this.pressed=r.pointerId,this.touched=!0)});for(let r of["pointerup","lostpointercapture","pointercancel"])n.addEventListener(r,a=>{a.pointerId===this.pressed&&(this.pressed=!1)});this.flap=Ro("flyScore"),this.prompt=document.querySelector(".flyPrompt"),this.bar=document.querySelector(".songProgress i"),this.scoreboard()}scoreboard(){Ro("flyPts").textContent=this.points.toLocaleString("en-US"),Ro("flyCount").textContent=this.hits+" / "+this.film.steps.length+" stars"}key(t){["Space","KeyW","ArrowUp","Enter"].includes(t)&&(this.touched=!0)}release(){this.pressed=!1,this.touched=!1}stop(){this.release(),this.scene.visible=!1,this.g.world.filmTime=null}resolve(t,e){let i=this.film,n=e<=.831,r=e<=.339,a="Miss",o="#ffc1c7";if(n){this.combo++,this.hits++,r&&this.perfect++,this.comboBest=Math.max(this.combo,this.comboBest);let l=(r?220:145)+10*Math.min(this.combo-1,12);this.combo%10===0&&(l+=500,this.g.audio.sing([78,81,86],.061)),this.points+=l,a=(this.combo>=3?this.combo+" streak  \xB7  ":r?"Perfect  ":"")+"+"+l,o=r?"#fff1a8":"#adf8fa",this.events.push({at:this.time,y:i.steps[t],perfect:r}),this.g.audio.bell(i.pitch[+i.stars[t]],r?.199:.116,0,i.steps[t]*.163),r&&this.g.audio.bell(i.pitch[+i.stars[t]]+12,.037,.055)}else this.combo=0,this.g.audio.tone(174.6,.08,.24,.003,"sine",.005,this.g.audio.foley,0,93);this.next=t+1,this.scoreboard(),this.flap.textContent=a,this.flap.style.color=o,this.flap.animate([{opacity:0,transform:"translateY(.6em)"},{opacity:1,offset:.17,transform:"translateY(0)"},{opacity:1,offset:.73},{opacity:0}],{duration:623})}step(t,e){if(this.finished)return;let i=this.time+=t,n=this.film;if(i<0)return;if(this.started||(this.started=!0,this.g.audio.swoop()),e||this.startedFlying||i>.831){this.startedFlying=!0;let a=(e?5.35:-4.431)+this.index*(e?.216:-.219);this.speed=It(this.speed,a,1-Math.exp(-t*9.245)),this.y=G(this.y+this.speed*t,-3.488,3.382),(this.y<=-3.488||this.y>=3.382)&&(this.speed=0)}let r=this.next;if(r<n.steps.length){let a=i-(r*n.beat+.653),o=Math.abs(this.y-n.steps[r]);(a>-.063&&o<.293||a>=0&&o<=.831||a>.127)&&this.resolve(r,o)}if(i>=n.length){this.finished=!0;let a=this.hits/n.steps.length;this.g.fair.finish(this.points,a>=.9?3:a>=.7?2:a>=.5?1:0)}}camera(){let t=this.g.world.cam,e=this.film;t.position.set(e.x,-2.589,140.02),t.lookAt(e.x,-.017,121.161);let i=Math.max(12.694,Math.min(25.476,23.58/t.aspect));t.fov=360/Math.PI*Math.atan(i*.5/17.061),t.updateProjectionMatrix(),this.span=Math.min(9.92,i*.45*t.aspect)}update(t){let e=this.g,i=this.film,n=e.input.down,r=e.input.padKeys;this.camera();let a=this.pressed!==!1||this.touched||n.has("Space")||n.has("KeyW")||n.has("Enter")||n.has("ArrowUp")||r[0]||r[7];this.touched=!1;let o=Math.ceil(-this.time);for(let c=Math.ceil(t*120);c>0;c--){let u=t/c;this.step(u,a),t-=u}let l=this.time;this.g.world.filmTime=l+4;let h=Ro("readyBird");h.hidden=l>=.452,l<0&&o!==Math.ceil(-l)&&e.audio.bell(74+o,.114),h.hidden||(h.textContent=l<0?Math.ceil(-l):"Fly"),this.bar.style.transform="scaleX("+G(l/i.length,0,1)+")",this.prompt.hidden=l>4.22&&this.next-this.hits<4,this.prompt.classList.toggle("up",!!a),this.draw(l,a)}draw(t,e){let i=this.film,n=this.span,r=123.802,a=n/9.92,o=i.x-n*.566,l=m=>o+(m*i.beat+.653-t)*i.speed*a,h=Math.min(1,Math.sqrt(a)*1.078),c=this.shine,u=this.ribbon,d=this.flares;c.begin(),u.begin(),d.begin();let f=this.speed+.621*Math.sin(4.368*t);this.bird.position.set(o,this.y,r),this.bird.rotation.z=f*.079,this.bird.rotation.y=-.096,this.bird.scale.setScalar(1.067*h);for(let m=0;m<2;m++)this.wings[m].rotation.x=(m?1:-1)*(.27+(e?.791:.382)*Math.sin(t*11.423));d.put(o,this.y,r-.149,.891*h,.457,.204,Pg);let p=this.flightTrail;if(!p.length||t-p.at(-1).t>.0112)for(p.push({t,y:this.y});p[0].t<t-.871;)p.shift();for(let m=0;m<p.length;m++){let g=p[m],x=(t-g.t)/.87,_=.072*(1-x);u.put(o-(.451+x*4.06)*a,g.y+.066*Math.sin(m*.32+t*18),r,_*1.329,_,_,m%4?16757549:16774094),m%4===0&&c.put(o-(.551+x*4.06)*a,g.y+.231*Math.sin(m*2),r,_,_*1.419,_,16774068)}let v=0;for(let m=this.next;m<i.steps.length;m++){let g=l(m),x=i.steps[m];if(g>i.x+n+.348)break;let _=h*G((i.x+n+.327-g)*2.5,0,1),{set:b,gem:w,ring:S}=this.knots[v++];b.visible=!0,b.position.set(g,x,r+.046),b.scale.setScalar(_),w.rotation.z=Math.sin(m+t*1.782)*.143,w.rotation.y=Math.sin(m+t*2)*.394,S.rotation.x=Math.sin(t*1.481+m)*.287,d.put(g,x,r,.681*_,.682*_,.371,Pg)}for(;v<this.knots.length;v++)this.knots[v].set.visible=!1;for(let m=0;m<98;m++){let g=(t-.653+m*.056)/i.beat,x=l(g);if(g<0||x>i.x+n||g>i.steps.length-1||Math.abs(Math.round(g)-g)<.152)continue;let _=i.alt(g),b=.042*h*(1+.245*Math.cos(t*6+m*.26));u.put(x,_,r,b,b,b,16772513)}for(;this.events.length&&t-this.events[0].at>.518;)this.events.shift();for(let m of this.events){let g=(t-m.at)*1.929,x=m.perfect?16764242:9105407;for(let _=0;_<33;_++){let b=.288+g*(.7+_*3.721%1.636),w=_*2.4+g*.518,S=o+Math.cos(w)*b*.915*a,y=m.y+Math.sin(w)*b-.19*g*g,M=.129*(1-g);c.put(S,y,r+.198,M,M,M,_%3?x:16776161,w*.23)}}c.end(),u.end(),d.end()}};var Ln=s=>document.getElementById(s),mn=[{id:"orbit",name:"Lucky Orbit",venue:"Space Drum",icon:"grab",location:"10-07",tag:"Prize crane",stand:[404.641,120.999],look:[401.911,120.999],range:5.8,hint:"Move the claw over a toy. The ring turns gold when a drop will catch it. Win three toys in six drops."},{id:"recital",name:"Winter Keys",venue:"Live Plaza",icon:"music",tag:"Rhythm",location:"Stage",stand:[336.59,271.32],look:[334.24,278.33],range:10.69,hint:"Play the glowing notes as they cross the gold line. Stay on the beat to build a streak."},{id:"film",name:"Paper Flight",venue:"Megabox",icon:"bird",tag:"Cinema",location:"10-34",stand:[431.4,144.77],look:[431.4,120.2],range:0,hint:"Hold to climb. Release to dive. Follow the dotted path through the gold stars. Collect half to clear the stage."},{id:"four",name:"Four Cuts",venue:"Photoism Studio",icon:"camera",tag:"Portraits",location:"10-04",stand:[403.226,87.16],look:[402.791,89.679],range:0},{id:"local",name:"Seoul Local",venue:"Seoul in Miniature",icon:"train",tag:"Model railway",location:"West passage",stand:[31.7,113.31],look:[31.74,110.732],range:6.331}],SM=(s,t)=>`<div class="panelHeader"><div><div class="small over">${t}</div><h2>${s}</h2></div>${Gt("back","close","Back")}</div>`,er=(s,t,e,i="")=>`<div class="box pane appear ${i}">${SM(s,t)}${e}</div>`,la=(s,t)=>'<div class="stat"><b>'+s+"</b><small>"+t+"</small></div>",As=(s,t=20)=>'<span class="rating">'+[1,2,3].map(e=>'<span class="'+(e<=s?"earned":"")+'">'+Ot("star",t)+"</span>").join("")+"</span>",iu=class{constructor(t){this.g=t,this.games=[new Rc(t),new tu(t),new eu(t),new Jc(t),new jc(t)],this.active=null,this.near=null,this.choice=0,this.song=0,this.film=0,this.callout=Ln("invite"),this.gate=Ln("playhouse")}detect(){let t=this.g,e=t.player,i=!t.rush.active&&!e.l&&mn.find(n=>fe(e,Le(n.look))<n.range&&(n.id!=="orbit"||t.venue?.id==="10-07"));t.venue?.id==="10-34"&&!t.rush.active&&e.z<149.016&&e.x>416&&e.x<539.2&&(i=mn[2]),this.games[3].has(t.venue?.id)&&!t.rush.active&&(i=mn[3]),t.liminal&&(i=!1),i!==this.near&&(this.near=i,this.callout.innerHTML=i?ht("nearby",Ne("E")+Lt(i.icon,"Play "+i.name),"useDevice"):""),this.callout.hidden=!i||t.hidden||t.develop||t.cut||this.active||t.target&&t.target.i===4&&t.guide.kind==="hunt"&&e.zoom>.18}select(t){this.choice=t,t===3&&this.games[3].choose(),t===2&&this.near===mn[2]&&(this.film=Math.min(3,Math.max(0,Math.floor((this.g.player.x-416)/30.8)))),this.g.open("activity")}recordKey(){return this.choice===4?"local":this.choice===3?this.games[3].id:["orbit","recital"+this.song,"film"+this.film][this.choice]}display(){let t=this.g,e=t.save.arcade,i=t.save.prizes,n=this.choice,r=mn[n],a=e[this.recordKey()],o=Object.keys(i).length,l=[o+" / 8 toys found",Ts.filter((p,v)=>e["recital"+v]?.stars).length+" / "+Ts.length+" pieces cleared",In.filter((p,v)=>e["film"+v]?.stars).length+" / "+In.length+" flights cleared",t.save.strips?t.save.strips+" photo "+(t.save.strips===1?"strip":"strips")+" printed":"Pose challenge & free portraits",e.local?e.local.points.toLocaleString("en-US")+" pts \xB7 Model railway":"Drive a miniature night train"];if(t.page==="arcade")return er("Arcade","Afterglow &nbsp; / &nbsp; Side games",'<div class="stationList scroll">'+mn.map((p,v)=>ht("pick:"+v,"<i>"+Ot(p.icon,30)+"</i><div><small>"+p.venue+" &nbsp; \xB7 &nbsp; "+p.location+"</small><b>"+p.name+"</b><span>"+l[v]+"</span></div>"+Ot("next"),"station")).join("")+'</div><p class="aside">Jump into a game, or visit its location on foot. Your hunt progress stays saved.</p>',"wide");let h=t.mode!=="home"&&!this.active;if(n===4&&t.page==="activity")return this.games[4].setup(er,As,h&&r!==this.near);if(n===4&&t.page==="tally")return this.games[4].results(er,As);if(n===3&&t.page==="activity")return this.games[3].setup(er,As,h&&r!==this.near);if(n===3&&t.page==="tally")return this.games[3].results(As);if(t.page==="activity"){let p=n===2?In.map((v,m)=>ht("episode:"+m,"<span><b>"+v.name+"</b><small>Screen "+v.screen+" \xB7 "+v.difficulty+" \xB7 "+v.steps.length+" stars</small></span>"+As(e["film"+m]?.stars||0,16),"pickSong"+(m===this.film?" selected":""))).join(""):Ts.map((v,m)=>ht("piece:"+m,"<span><b>"+v.title+"</b><small>"+v.difficulty+" \xB7 "+v.bpm+" BPM</small></span>"+As(e["recital"+m]?.stars||0,16),"pickSong"+(m===this.song?" selected":""))).join("");return er(r.name,r.venue+" &nbsp; / &nbsp; "+r.tag,"<p>"+r.hint+'</p><div class="scroll">'+(n?'<div class="songlist">'+p+"</div>":'<div class="souvenirs">'+Ji.map((v,m)=>'<div class="'+(i[m]?"earned":"")+'">'+Ot("star",15)+v+"</div>").join("")+"</div>")+'</div><div class="buttons gameBest">'+(a?"Best &nbsp; "+a.points.toLocaleString("en-US")+" &nbsp; "+As(a.stars,16):n===2?t.input.touch?"Touch and hold to climb":"Hold Space or the mouse button":n?t.input.touch?"Tap the four keys":"Use D &nbsp; F &nbsp; J &nbsp; K":t.input.touch?"Arrow pad to move":"WASD to move &nbsp; \xB7 &nbsp; Space to drop")+"</div>"+ht("startActivity",Lt("play",n===2?"Start flight":n?"Play piece":"Start game"),"gold")+(h&&(r!==this.near||n===2&&Math.abs(t.player.x-In[this.film].x)>15.41)?ht("routeGame",Lt("route","Guide me to "+this.item().title),"textBtn"):""),"wide")}if(t.page==="arcPause")return er("Paused",r.name,ht("back",Lt("play","Resume"),"gold")+ht("startActivity",Lt("refresh","Restart"),"flat")+ht("settings",Lt("options","Settings"),"flat")+ht("exitGame",Lt("compass","Back to mall"),"textBtn"),"arcMenu");let c=this.active,u=this.result,d=n?la(c.perfect,"Perfect")+la(c.comboBest,"Best streak")+la(c.hits+"/"+(n===2?c.film.steps.length:c.notes.length),n===2?"Stars":"Notes"):la(c.results.length+"/6","Caught")+la(c.topStreak,"Best streak")+la(o+"/8","Collection"),f=!n&&c.results.length?'<p class="aside">In Free walk, '+(t.input.touch?"tap the prize icon":"press B")+" to pose with your toys.</p>":"";return er(n===2?u.stars?"Clear skies":"Flight complete":u.stars?n?"Standing ovation":"Prize won":n?"Final chord":"One more go?",r.name+" &nbsp; / &nbsp; "+(u.pb&&u.points>0?"New best":"Results"),'<div class="bigTally">'+As(u.stars,28)+"<b>"+u.points.toLocaleString("en-US")+' pts</b></div><div class="stats">'+d+"</div>"+(n===2?"<p>"+c.film.name+" &nbsp; \xB7 &nbsp; "+Math.round(c.hits/c.film.steps.length*100)+"% collected</p>":n?"<p>"+Ts[this.song].title+" &nbsp; \xB7 &nbsp; "+Math.round(c.accuracy*100)+"% accuracy</p>":"<p>"+(c.results.map(p=>Ji[p]).join(" &nbsp; \xB7 &nbsp; ")||"Watch for the gold ring and press Drop.")+"</p>")+f+(n&&u.stars&&(n===2?this.film:this.song)+1<(n===2?In:Ts).length?ht("playNext",Lt("next",n===2?"Next flight":"Next piece"),"gold"):"")+ht("startActivity",Lt("refresh","Play again"),"flat")+'<div class="buttons">'+ht("moreGames",Lt("arcade","Arcade"),"textBtn")+ht("exitGame",Lt("compass","Back to mall"),"textBtn")+"</div>","wide arcMenu")}item(){if(this.choice===3)return this.games[3].item();let t=mn[this.choice],e=Le(t.stand);if(this.choice===2){let i=In[this.film];return{id:t.id,title:"Screen "+i.screen,spot:{...e,x:i.x},look:{...Le(t.look),x:i.x}}}return{id:t.id,title:t.id==="local"?t.name:t.venue,spot:e,look:Le(t.look)}}handle(t,e){let i=this.g;if(t.startsWith("cut")&&this.choice===3)return this.games[3].handle(t,e);switch(t){case"arcade":i.open(t);break;case"nearby":this.near&&this.select(mn.indexOf(this.near));break;case"pick":this.select(+e);break;case"episode":case"piece":{t==="episode"?this.film=+e:this.song=+e,Ln("menu").innerHTML=this.display(),Ln("menu").querySelector(".box").classList.remove("appear");let n=Ln("menu").querySelector(".selected");n.scrollIntoView({block:"nearest"}),i.input.padKeys.some(Boolean)&&n.focus({preventScroll:!0});break}case"playNext":this.choice===2&&(this.film=(this.film+1)%In.length),this.choice===1&&(this.song=(this.song+1)%Ts.length),this.start();break;case"routeGame":i.travelTo(this.item(),!1);break;case"startActivity":this.start();break;case"exitGame":this.exit();break;case"moreGames":this.exit(!0),i.open("arcade");break;case"fire":this.active?.fire?.();break;default:return!1}return!0}start(){let t=this.g,e=mn[this.choice],{spot:i,look:n}=this.item();t.persist(),this.active&&this.active.stop(),t.mode==="home"&&(t.mode="roam"),(this.near!==e||this.choice===3&&this.item().unit!==t.venue?.id||this.choice===2&&Math.abs(t.player.x-i.x)>15.41||!t.floor.walk(t.player.x,t.player.z,t.player.l))&&(t.player.teleport(i,We(i,n),0),t.unpin()),this.active=this.games[this.choice],t.input.unlock(),t.shutter=!1,t.hidden=!1,t.hintUntil=t.lessonsUntil=0,this.gate.className=e.id,Ln("play").classList.add("onStage"),this.callout.hidden=!0,this.active.begin(this.choice===2?this.film:this.song),this.resume(),t.locate(!0),t.flash(.308)}resume(){let t=this.g;t.page="",t.stack=[],t.input.clear(),t.dirty=!0,Ln("menu").innerHTML="",Ln("menu").hidden=!0,Ln("play").hidden=!1,document.body.dataset.mode="stage",t.canvas.focus({preventScroll:!0}),this.active.resume?.()}finish(t,e){let i=this.g,n=this.recordKey(),r=i.save.arcade[n],a=!r||t>r.points;i.save.arcade[n]={points:a?t:r.points,stars:Math.max(e,r?.stars||0)},this.result={points:t,pb:a,stars:e},e>0?i.audio.win():i.audio.sing([64,61,57]),i.open("tally")}exit(t=!1){let e=this.g;this.active?.stop(),this.active=null,this.near=null,this.gate.innerHTML="",Ln("play").classList.remove("onStage"),e.player.targetZoom=e.player.zoom=0,e.player.pitch=0,t?(e.page="",e.stack=[],e.player.camera(0),e.dirty=!0):e.resume(),e.persist()}draw(t){let e=this.g;if(!this.active){this.games[0].standby(e.liminal?0:e.t),this.games[1].idle(e.t);return}if(this.active.booth)return this.active.update(e.page?0:t);(!e.page||e.dirty)&&this.active.update(e.page?0:t),e.lanterns.update(null,e.t),e.effects.update(e.t),e.effects.trail.visible=e.effects.lights.o.visible=!1}};var nu={retail:"#bfced8",fashion:"#aec6d6",sports:"#abcbde",shoes:"#a8c4db",bags:"#bdcdde",hats:"#b4cada",watch:"#c2bede",optics:"#c3cae3",jewel:"#d5c9e1",tech:"#b5cade",dine:"#e8c499",fast:"#f3ce94",cafe:"#efcdaf",mart:"#dea3a7",beauty:"#e2b8c5",toys:"#bbd7c0",books:"#b8d7cd",home:"#b5d7c7",lifestyle:"#c6dec6",arcade:"#d3b8db",salon:"#e4bcad",photo:"#cbb5db",service:"#dbd1ca",cinema:"#a8c0db",aquarium:"#84cbd0"},TM="#244367",Po="#fffaee",AM="#1a2b40",Lg={train:"M4 16V6Q4 3 7 3H17Q20 3 20 6V16L18 18H6Z M4 7H20M4 12H20M12 7V12M8 15h1M15 15h1M8 18l-4 4m12-4 4 4M6 21H18",camera:"M3 8H7L9 5H15L17 8H21V20H3Z M8 14a4 4 0 1 1 8 0a4 4 0 1 1 -8 0",music:"M9 17V6l10-2v11M9 9l10-2M9 17a3 3 0 1 0 -6 0a3 3 0 1 0 6 0M19 15a3 3 0 1 0 -6 0a3 3 0 1 0 6 0",grab:"M12 3V8M12 8L5 12L4 17L8 20M12 8L19 12L20 17L16 20M10 5H14V8H10Z M9 16a3 3 0 1 1 6 0a3 3 0 1 1 -6 0",bird:"M2 6l20-3-9 19-3-11ZM10 11L22 3",pin:"M12 22C10 19 5 15 5 10a7 7 0 0 1 14 0c0 5-5 9-7 12Z M9.5 10a2.5 2.5 0 1 0 5 0a2.5 2.5 0 1 0 -5 0",book:"M12 20Q8 17 2 18V5Q8 4 12 7Q16 4 22 5V18Q16 17 12 20V7",check:"M5 12l5 5 10-11",star:"M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z"},Dg={};function Ng(s,t,e,i,n,r=Po){s.save(),s.translate(e-n*.5,i-n*.5),s.scale(n/24,n/24),s.strokeStyle=r,s.lineWidth=2.13,s.lineJoin="round",s.lineCap="round",s.stroke(Dg[t]||(Dg[t]=new Path2D(Lg[t]||Lg.pin))),s.restore()}function su(s){let t=new Path2D;for(let e of s){t.moveTo(e[0][0],e[0][1]);for(let i=1;i<e.length;i++)t.lineTo(e[i][0],e[i][1]);t.closePath()}return t}function EM(s,t,e,i){let[n,r,a,o]=t;s.font='750 20px Manrope,"Noto KR",sans-serif';let l=e.split(" "),h=[[e]];for(let m=1;m<Math.min(7,l.length);m++)h.push([l.slice(0,m).join(" "),l.slice(m).join(" ")]);l.length===3&&h.push(l);let c=m=>Math.max(...m.map(g=>s.measureText(g).width/20)),u=0,d=[],f=a*.9,p=o*.84,v=m=>{let g=f/Math.max(.25,c(m)),x=p/(1.196*m.length);return Math.min(g,x)};for(let m of h){let g=v(m);g>u&&(d=m,u=g)}return{x:n,z:r,W:a,D:o,name:d,id:i,full:v([...d,i]),hp:u,number:v([i])}}function kg(s,t,e,i,n,r){s.beginPath(),s.roundRect(t,e,i,n,r)}function Uf(s,t,e,i,n,r=null){s.beginPath(),s.arc(t,e,i,0,Math.PI*2),s.fillStyle=n,s.fill(),r&&(s.lineWidth=1.6,s.strokeStyle=r,s.stroke())}var Bf=(s,t,e,i)=>t+i+s.cx<0||t-i+s.cx>s.w||e+i+s.cz<0||e-i+s.cz>s.h,ru=(s,t)=>s[0]<t[2]&&s[2]>t[0]&&s[1]<t[3]&&s[3]>t[1],CM="#126763",RM="#dbe1e5",Io=class{constructor(t,e=t.c){this.d=t;let{g:{meta:{atlas:i}}}=t;this.hall=su(i.hall),this.shell=su([i.shell]);let n=new Map;for(let r of i.objects||[]){let a=r[0][0],o=r[0][1],l=(a>>4)*256+(o>>4);n.has(l)||n.set(l,{l:a,t:o,r:a,b:o,shapes:[]});let h=n.get(l),c=0;for(let u=0,d=r.at(-1);u<r.length;u++){let[f,p]=r[u];h.l=Math.min(f,h.l),h.r=Math.max(f,h.r),h.t=Math.min(p,h.t),h.b=Math.max(p,h.b),c+=d[0]*p-f*d[1],d=r[u]}h.shapes.push(c>0?r:r.slice().reverse())}this.furniture=[...n.values()].map(r=>({...r,path:su(r.shapes),shapes:null})),this.stores=t.shops.map(r=>({path:su([r.s.outline]),item:r,l:Math.min(...r.s.outline.map(a=>a[0])),r:Math.max(...r.s.outline.map(a=>a[0])),t:Math.min(...r.s.outline.map(a=>a[1])),b:Math.max(...r.s.outline.map(a=>a[1])),ink:nu[r.type]||nu.retail,tag:EM(e,i.sites[r.id],r.title,r.id)})),this.games=t.games,this.places=t.places.filter(r=>!["v5","v8","v11"].includes(r.id)),this.pick=[]}drawBase(t,e){let i=this.d,n=i.g.save.visits,r=i.layer===1;t.save(),t.scale(e,e),t.fillStyle="#8495a3",t.strokeStyle="#fffdf1",t.lineJoin="round",t.lineWidth=G(5.2/e,.24,3);let a=-i.cx/e,o=(i.w-i.cx)/e,l=-i.cz/e,h=(i.h-i.cz)/e,c=({l:u,r:d,t:f,b:p})=>d>=a&&u<=o&&p>=l&&f<=h;if(this.visible=this.stores.filter(c),t.fill(this.shell),t.stroke(this.shell),t.fillStyle="#bdc4c5",t.fill(this.shell),t.fillStyle="#fcf8ed",t.fill(this.hall,"evenodd"),e>2.18){t.beginPath(),t.moveTo(42,256.5);for(let[u,d]of[[92.65,256.5],[161.7,187.45],[222,187.45],[243.6,192],[254,196],[293.4,212.4],[350.1,242.2],[362.6,252.3]])t.lineTo(u,d);t.moveTo(193,187.45),t.lineTo(223,239),t.lineTo(244,224),t.lineJoin="round",t.strokeStyle="#bbddeb",t.lineWidth=2.843,t.stroke(),t.strokeStyle="#fffdfa",t.lineWidth=.221,t.stroke()}t.fillStyle="#357776",t.fillRect(28.14,110.4,1.7,98.1),t.fillStyle="#b07e40",t.fillRect(29.71,110.44,.35,98.15),t.fillStyle="#246a70",t.fillRect(30.27,109.69,3.04,1.66);for(let u=0;u<8;u++)t.fillStyle=u%2?"#659595":"#428486",t.fillRect(33.74,112.51+u*11.75,.68,11.72);t.strokeStyle=Po,t.lineWidth=G(1.17/e,.08,.43);for(let{path:u,item:d,ink:f}of this.visible)t.fillStyle=r?n[d.id]?"#73ccb4":RM:f,t.fill(u),t.stroke(u);if(e>3.06){t.save(),t.fillStyle="rgb(13 44 65 / "+G((e-3.06)*.038,0,r?.156:.197)+")";for(let d of this.furniture)c(d)&&t.fill(d.path);t.restore();let u=(d,f,p,v,m,g)=>{t.save(),t.translate(d,f),t.rotate(Math.atan2(v,p)),t.fillStyle="#7094a1",t.fillRect(0,-g/2,m,g),t.fillStyle="#dcecf3";for(let x=.5;x<m;x+=.78)t.fillRect(x,.098-g/2,.452,g-.196);t.fillStyle="#547481",t.fillRect(0,-.211,m,.422),t.restore()};for(let[d,f,p,v,m]of i.g.meta.ramps)u(d,f,p-d,v-f,Math.hypot(p-d,v-f),m);for(let[d,f,p,v,m]of[i.g.meta.convention,i.g.meta.passage])u(d,f,p,v,m,3.05)}if(e>3.27){t.lineCap="butt";for(let{item:u}of this.visible)for(let{door:[d,f],w:p,n:[v,m]}of u.bays)Bf(i,d*e,f*e,26)||(t.beginPath(),t.moveTo(d-p*m/2,f+p*v/2),t.lineTo(d+p*m/2,f-p*v/2),t.strokeStyle="#fffdf6",t.lineWidth=.377,t.stroke(),t.beginPath(),t.moveTo(d-p*m/2,f+p*v/2),t.lineTo(d+p*m/2,f-p*v/2),t.lineWidth=G(1.9/e,.096,.18),t.strokeStyle=AM,t.stroke())}t.restore()}doorMarks(t,e,i){for(let n of i.bays){let{door:[r,a],w:o,n:[l,h]}=n,c=i.bay===n;t.save(),t.translate(r*e,a*e),t.rotate(Math.atan2(l,-h));let u=o*e*.5;t.lineCap="butt",t.lineJoin="round",t.beginPath(),t.moveTo(-u,0),t.lineTo(u,0),t.strokeStyle="#fffdf4",t.lineWidth=Math.max(6,.43*e),t.stroke(),t.strokeStyle=c?"#b14a1b":"#1f3e56",t.lineWidth=2.65,t.stroke(),i.s.more&&(t.beginPath(),t.arc(0,0,9,0,Math.PI*2),t.fillStyle=t.strokeStyle,t.fill(),t.strokeStyle="#fffdf4",t.lineWidth=1.7,t.stroke(),t.fillStyle="#fffdf4",t.font="bold 12px Manrope,sans-serif",t.textAlign="center",t.textBaseline="middle",t.rotate(-Math.atan2(l,-h)),t.fillText(i.bays.indexOf(n)+1,0,.49)),t.restore()}}draw(t,e){let i=this.d,n=i.layer===1,r=i.g.save.visits,a=i.w<650||i.h<358,o=[],l=[],h=[];t.save(),t.textAlign="center",t.textBaseline="middle";let c=(d,f,p,v)=>[d-p*.5-1.6,f-v*.5-1.6,d+p*.5+1.6,f+v*.5+1.6];if(e>3.27&&i.current?.s?.more)for(let d of i.current.bays)o.push(c(d.door[0]*e,d.door[1]*e,21,21));for(let d of[i.current?.spot,i.player])d&&o.push(c(d.x*e,d.z*e-8,26,45));let u=(d,f,p,v,m=!1)=>{let{x:g,z:x}=d.spot,_=g*e,b=x*e;if(d===i.current||Bf(i,_,b,25))return;let w=c(_,b,v*2,v*2);if(o.some(S=>ru(S,w))){if(!d.icon||e>2.11)return;let S=[_,b],y=!1;for(let M=0;M<12;M++){let N=Math.PI*(M+.5)/6;if(_=S[0]+Math.cos(N)*27,b=S[1]+Math.sin(N)*27,w=c(_,b,v*2,v*2),w[0]+i.cx>4&&w[1]+i.cz>6&&w[2]+i.cx<i.w-4&&w[3]+i.cz<i.h-6&&!o.some(E=>ru(E,w))){y=!0;break}}if(!y)return;t.lineWidth=1.3,t.strokeStyle=p,t.beginPath(),t.moveTo(...S),t.lineTo(_,b),t.stroke(),Uf(t,...S,2,p)}o.push(w),l.push({item:d,tag:f,px:_,py:b,rad:v,tint:p,priority:m})};if(this.pick=[],!n){for(let d of this.games)u(d,d.icon,CM,a?10.75:12.6,!0);for(let d of["v0","v12","v9","rail","winter","camellia","lotus","lobby","v3","v6","v1","v4","v2","v7","v10"]){let f=this.places.find(p=>p.id===d);f&&(e>2.9||["v0","v12","rail","winter","v9","camellia"].includes(d))&&u(f,d==="v0"?"book":"pin",TM,a?8.8:10.5,["v0","v12","rail","winter","camellia","lotus"].includes(d))}}for(let{item:d,px:f,py:p,rad:v,tint:m,priority:g}of l){if(!g&&e<5||a&&e<1.46)continue;let x=a?11.5:12.5;t.font="760 "+x+"px Manrope,sans-serif";let _=t.measureText(d.title).width+16,b=x+10;for(let[w,S]of[[f,p-v-b*.5-4],[f,p+v+b*.5+4],[f+v+_/2+4,p],[f-v-_/2-4,p]]){let y=c(w,S,_,b);if(!(y[0]+i.cx<3||y[1]+i.cz<4||y[2]+i.cx>i.w-3||y[3]+i.cz>i.h-3||o.some(M=>ru(M,y)))){o.push(y),h.push({item:d,x:w,y:S,w:_,h:b,tint:m,font:x}),this.pick.push([d,y]);break}}}for(let{item:d,tag:f}of this.visible){let p=f.x*e,v=f.z*e,m=n&&r[d.id];if(Bf(i,p,v,87))continue;let g=a?9.6:10.4,x=Math.min(f.full*e,14),_=a?13.5:15.66;if(m&&e<2.89&&f.W*e>9&&f.D*e>9){let E=G(Math.min(f.W,f.D)*e*.318,4,8);Uf(t,p,v,E,"#115655"),Ng(t,"check",p,v,E*1.63);continue}let b=x>=g,w=f.name,S=b?x:Math.min(_,e*f.hp);if(S<g&&(S=Math.min(11.5,e*f.number),w=[f.id]),S<g)continue;let y=w.length+(b?1:0),M=S*1.183;t.font="750 "+S+'px Manrope,"Noto KR",sans-serif';let N=Math.max(...w.map(E=>t.measureText(E).width),b?t.measureText(f.id).width:0);if(!o.some(E=>ru(E,c(p,v,N,y*M)))){e>4.5&&(kg(t,p-N/2-2.6,v-y*M/2-1.3,N+5.2,y*M+2.6,2.87),t.fillStyle=m?"#97e0ccea":n?"#dbe1e5e6":(nu[d.type]||nu.retail)+"dc",d===i.current&&(t.fillStyle="#efb777ef"),t.fill()),t.fillStyle=m?"#133e38":"#1c3247";for(let E=0;E<w.length;E++)t.fillText(w[E],p,v+M*(E-(y-1)*.5));b&&(t.font="640 "+S*.85+"px Manrope,sans-serif",t.fillStyle=m?"#174c46":"#364656",t.fillText(f.id,p,v+M*(y-1)*.5))}}for(let{item:d,x:f,y:p,w:v,h:m,tint:g,font:x}of h)kg(t,f-v/2,p-m/2,v,m,6.3),t.fillStyle=g,t.fill(),t.strokeStyle=Po,t.lineWidth=1.25,t.stroke(),t.font="760 "+x+"px Manrope,sans-serif",t.fillStyle=Po,t.fillText(d.title,f,p+.37);for(let{item:d,tag:f,px:p,py:v,rad:m,tint:g}of l){let x=2*m;this.pick.push([d,c(p,v,x+2,x+2)]),Uf(t,p,v,m,g,Po),Ng(t,f,p,v,x*.721)}t.restore()}hit(t,e){return this.pick.find(([i,n])=>t>n[0]&&t<n[2]&&e>n[1]&&e<n[3])?.[0]}};var Fg=(s,t)=>{s.bay=t,s.spot=Le(t.outside),s.look=Le(t.inside)},zg=(s,t)=>s.bays.reduce((e,i)=>fe(Le(i.outside),t)<fe(Le(e.outside),t)?i:e),Ug=s=>s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9가-힣ᄀ-ᇿ]/g,""),PM=["\uBCC4\uB9C8\uB2F9\uB3C4\uC11C\uAD00","\uBCC4\uB9C8\uB2F9\uB3C4\uC11C\uAD00 \uC704\uCE35","\uC2A4\uD0C0\uBC85\uC2A4","\uD06C\uB9AC\uC2A4\uB9C8\uC2A4","\uBCC4\uB9C8\uB2F9\uAE38","\uBA54\uAC00\uBC15\uC2A4","\uBA54\uAC00\uBC15\uC2A4 \uB9E4\uC810","\uC601\uD654\uAD00","\uD574\uC800\uD130\uB110","\uC544\uCFE0\uC544\uB9AC\uC6C0","\uD574\uC800\uD130\uB110","\uB77C\uC774\uBE0C\uD50C\uB77C\uC790","\uBC00\uB808\uB2C8\uC5C4 \uAD11\uC7A5"],au=class{constructor(t){this.g=t,this.mapImage=new Image,this.mapImage.src=vs("directory.png"),this.shops=t.meta.shops.map(e=>({id:e.id,title:e.sign,ko:e.ko,type:e.kind,spot:Le(e.outside),look:Le(e.inside),s:e,bays:[e,...e.more||[]]})),this.places=t.meta.views.map(([e,i,n],r)=>({id:"v"+r,title:e,ko:PM[r],type:"Landmark",spot:t.floor.closest(i[0],i[2],r===1?1:0,4),look:{x:n[0],z:n[2]},view:r}));for(let[e,i,n,r]of[[7,"winter","Winter Gallery","\uACA8\uC6B8 \uAC24\uB7EC\uB9AC"],[5,"lobby","Convention landing","\uCEE8\uBCA4\uC158\uC13C\uD130"]])this.places.push({id:i,title:n,ko:r,type:"Landmark",spot:t.floor.levelPoint(0,14.913,e),look:t.floor.levelPoint(0,21.722,e)});this.places.push({id:"rail",title:"Seoul in Miniature",ko:"\uC791\uC740 \uC11C\uC6B8",type:"Landmark",spot:{x:32.168,z:154.5,l:0},look:{x:28.52,z:153.62,l:0}}),this.places.push({id:"camellia",title:"Camellia Court",ko:"\uACA8\uC6B8 \uB3D9\uBC31 \uC815\uC6D0",search:"tree winter garden",type:"Landmark",spot:{x:90.244,z:161.696,l:0},look:{x:81.662,z:164.468,l:0}}),this.places.push({id:"lotus",title:"Lotus fountain",ko:"\uC5F0\uAF43 \uBD84\uC218",type:"Landmark",spot:{x:59.261,z:204.721,l:0},look:{x:60.871,z:199.248,l:0}}),this.player=t.player,this.games=mn.map((e,i)=>({id:e.id,title:e.name,ko:["\uC778\uD615 \uBF51\uAE30","\uD53C\uC544\uB178","\uC885\uC774\uBE44\uD589\uAE30","\uB124 \uCEF7 \uC0AC\uC9C4","\uC5F4\uCC28 \uC6B4\uC804 \uCCB4\uD5D8"][i],type:"Arcade",spot:Le(e.stand),look:Le(e.look),icon:e.icon,search:e.tag+" "+e.location+" "+e.venue})),this.items=[...this.places,...this.shops,...this.games],this.layer=0,this.route=null,this.zoom=1,this.prompt=document.getElementById("guideCall"),this.prompt.innerHTML=ht("here",Ne("E")+Lt("map","Explore nearby"),"useDevice"),this.near=!1}detect(){let t=this.g,e=t.player,i=!t.page&&!e.l&&!t.hidden&&!t.cut&&!t.develop&&!t.seating.seat&&e.zoom<.29&&!t.rush.active&&!t.fair.near&&!t.fair.active&&!t.pantry.inside&&t.post.near<0&&t.studio.trigger.hidden&&!t.journey.strolling;this.near=i&&t.meta.guides.some(([n,r,a,o])=>{let l=e.x-n,h=e.z-r,c=l*a+h*o,u=l*l+h*h;return c<.16||u>8.41||Math.abs(l*o-h*a)>.78+.31*c?!1:Math.sin(e.yaw)*l+Math.cos(e.yaw)*h>.81*Math.sqrt(u)&&Math.abs(e.pitch)<.83}),this.prompt.hidden===this.near&&(this.prompt.hidden=!this.near)}here(){let t=this.g;this.detect(),this.near&&(t.open("map"),this.toggleLayer(0,!1),t.guide.dest||(this.click("filter","2"),this.select(this.visible[0],!1)),this.center(t.player,Math.max(this.unit*6.7,6.3)))}async prepare(){document.fonts&&await Promise.allSettled([document.fonts.load("750 20px Manrope"),document.fonts.load('550 14px "Noto KR"',this.items.map(t=>t.ko+t.title).join(""))]),this.atlas??(this.atlas=new Io(this,document.createElement("canvas").getContext("2d")))}restorePin(){let{dest:t,pin:e,title:i}=this.g.guide;if(!t)return;let n=this.items.find(o=>(e?o.id!==e.id:o.title!==i)?!1:o.bays?o.bays.some(l=>fe(Le(l.outside),t)<.001):o.spot.l===t.l&&fe(o.spot,t)<.001);if(n)return n;let r=this.shops.find(o=>o.id===e?.id),a={id:e?.id||"custom",title:i,ko:e?.ko||r?.ko||"B1",type:e?.type||"Destination",spot:{...t},look:e?.look||{x:t.x,z:t.z-1},view:e?.view};return this.entries=[a,...this.entries],a}entry(){let t=this.g;for(let e of this.shops)e.s.more&&Fg(e,zg(e,t.player));return this.extra=t.target&&t.mode==="hunt"?{id:"tip",title:t.target.title,ko:t.target.place,type:"Hunt",spot:t.target.goal,look:{x:t.target.pos[0],z:t.target.pos[2]}}:null,this.entries=this.extra?[this.extra,...this.items]:this.items,this.current=this.extra||this.places[0],t.guide.kind==="pin"&&(this.current=this.restorePin()??this.current),`<div class="directory pane appear">
   <div class="mapSide">
    <div class="mapHeader">${Gt("back","left","Back","bare")}<h2>Floor guide</h2><b>B1</b></div>
    <label class="search">${Ot("search",18)}<input id="query" spellcheck="false" autocomplete="off" placeholder="Shop, game, Korean name or unit" aria-label="Search directory"></label>
    <div class="filters">${["All","Landmarks","Nearby","Visited"].map((e,i)=>ht("filter:"+i,e,i?"":"on")).join("")}</div>
    <div id="resultNum" class="small"></div>
    <div id="list" class="scroll"></div>
   </div>
   <div class="mapMain">
    <div id="plan"><canvas id="floorplan" aria-label="COEX B1 floor plan. Use the list to select a shop."></canvas></div>
    <div class="mapLayers" role="group" aria-label="Map layers">${["Explore","Visits","Original"].map((e,i)=>ht("layer:"+i,e,"",["Explore landmarks and arcade games","Highlight places you visited","Original Korean floor plan"][i])).join("")}</div>
    <div class="mapLegend"><span></span>You <i></i>Destination<strong id="mapCount"></strong></div>
    <div class="zoomGroup">${Gt("zoom:+","plus","Zoom in")}${Gt("zoom:-","minus","Zoom out")}${Gt("zoom:home","locate","Center player")}${Gt("zoom:all","expand","Show entire map")}</div>
    <section id="selection"></section>
    <div class="mapDismiss">${Gt("back","close","Close map")}</div>
   </div>
  </div>`}mount(){this.canvas=document.getElementById("floorplan"),this.c=this.canvas.getContext("2d"),this.plan=document.getElementById("plan"),this.query=document.getElementById("query"),this.query.oninput=()=>this.list(),this.query.onkeydown=r=>{r.key==="Enter"&&this.visible.length&&(r.stopPropagation(),this.select(this.visible[0],!0),this.query.blur())},this.atlas||(this.atlas=new Io(this)),this.filter=0,this.list(!0),this.toggleLayer(this.layer,!1);let t=this.current.s?.more&&this.g.guide.kind==="pin";this.select(this.current,!1,t?zg(this.current,this.g.guide.dest):null,!0),this.g.guide.kind==="pin"&&document.querySelector("#list .chosen")?.scrollIntoView({block:"nearest"}),this.canvas.addEventListener("wheel",r=>{r.preventDefault();let a=this.canvas.getBoundingClientRect();this.changeZoom(Math.exp(-.00181*r.deltaY),r.clientX-a.left,r.clientY-a.top)},{passive:!1});let e=new Map,i=null,n=0;this.canvas.onpointerdown=r=>{if(this.canvas.setPointerCapture(r.pointerId),e.set(r.pointerId,r),i={x:r.clientX,y:r.clientY,d:0},e.size===2){let[a,o]=e.values();n=Math.hypot(a.clientX-o.clientX,a.clientY-o.clientY)}},this.canvas.onpointermove=r=>{if(!i||!e.has(r.pointerId))return;e.set(r.pointerId,r);let a=r.clientX-i.x,o=r.clientY-i.y;if(e.size===2){let[l,h]=e.values(),c=Math.hypot(l.clientX-h.clientX,l.clientY-h.clientY),u=this.canvas.getBoundingClientRect();this.changeZoom(c/Math.max(1,n),(l.clientX+h.clientX)/2-u.left,(l.clientY+h.clientY)/2-u.top),n=c,i.d=99}else this.cx+=a,this.cz+=o,i.d+=Math.hypot(a,o),this.draw();i.x=r.clientX,i.y=r.clientY},this.canvas.onpointerup=r=>{let a=i?.d??9;if(e.delete(r.pointerId),!e.size)i=null;else{let c=e.values().next().value;i={x:c.clientX,y:c.clientY,d:99}}if(a>6)return;let o={x:(r.offsetX-this.cx)/this.scale,z:(r.offsetY-this.cz)/this.scale,l:0};if(this.scale>3.27&&this.layer!==2){for(let c of this.shops)if(c.s.more){let u=c.bays.find(d=>{let f=o.x-d.door[0],p=o.z-d.door[1],[v,m]=d.n;return Math.abs(f*v+p*m)<Math.max(.63,12/this.scale)&&Math.abs(f*m-p*v)<Math.max(13/this.scale,d.w/2+.27)});if(u){this.select(c,!1,u),document.querySelector("#list .chosen")?.scrollIntoView({block:"nearest"});return}}}let l=this.g.floor.store(o),h=this.layer!==2&&this.atlas.hit(o.x*this.scale,o.z*this.scale);if(!h&&l&&(h=this.shops.find(c=>c.s===l)),!h){let c=this.entries.slice().sort((u,d)=>fe(u.spot,o)-fe(d.spot,o))[0];fe(c.spot,o)<Math.max(4,15/this.scale)&&(h=c)}if(!h){let c=this.g.floor.closest(o.x,o.z,0,3);if(!c)return;h={id:"custom",title:"Dropped pin",type:"Concourse",ko:"B1",spot:c,look:{x:c.x,z:c.z-1}}}this.select(h,!1),document.querySelector("#list .chosen")?.scrollIntoView({block:"nearest"})},this.canvas.onpointercancel=()=>{e.clear(),i=null},this.mapImage.onload=()=>{this.g.page==="map"&&this.draw()}}resize(){if(!this.plan?.isConnected)return;let{width:t,height:e}=this.plan.getBoundingClientRect();this.w=t,this.h=e,this.unit=Math.min((t-44)/621,(e-36)/312),this.pixel=Math.min(2,devicePixelRatio),this.canvas.width=Math.round(t*this.pixel),this.canvas.height=Math.round(e*this.pixel),this.c.setTransform(this.pixel,0,0,this.pixel,0,0),this.fit()}fit(){this.scale=this.unit,this.cx=(this.w-621*this.scale)*.5,this.cz=(this.h-316*this.scale)*.5,this.draw()}changeZoom(t,e=this.w/2,i=this.h/2){let n=G(this.scale*t,this.unit,Math.max(this.unit*21,44));this.cx=e-(e-this.cx)*n/this.scale,this.cz=i-(i-this.cz)*n/this.scale,this.scale=n,this.draw()}center(t,e){this.scale=e||Math.max(this.scale,this.unit*4.34),this.cx=this.w/2-t.x*this.scale,this.cz=this.h/2-t.z*this.scale,this.draw()}list(t=!1){let e=Ug(this.query.value),i=this.g,n=this.entries.filter(a=>!e||Ug([a.title,a.ko,a.type,a.id,a.search].join(" ")).includes(e));this.filter===1&&(n=n.filter(a=>!a.s)),this.filter===2&&(n=n.slice().sort((a,o)=>fe(a.spot,i.player)-fe(o.spot,i.player)).slice(0,30)),this.filter===3&&(n=n.filter(a=>i.save.visits[a.id])),this.visible=n;let r=document.getElementById("list");r.innerHTML=n.map((a,o)=>ht("item:"+o,`<span class="shopId">${a.s?Ae(a.id):Ot(a===this.extra?"star":a.icon||"pin",18)}</span><span><strong>${Ae(a.title)}</strong><small>${Ae(a.ko)}</small></span><em>${Math.round(fe(a.spot,i.player))} m</em>`,a===this.current?"chosen":"")).join("")||"<p>"+(this.filter===3?"Walk into a shop to mark it visited.":"No results. Try a different name or number.")+"</p>",t||(r.scrollTop=0),document.getElementById("resultNum").textContent=this.filter===0&&!e?this.shops.length+" venues  \xB7  "+this.places.length+" viewpoints  \xB7  "+this.games.length+" games":n.length+" results"}select(t,e=!0,i=null,n=!1){let r=this.g;this.current=t;let a;this.route=null;for(let d of i?[i]:t.bays||[null]){let f=d?Le(d.outside):t.spot;if(a!==void 0&&fe(r.player,f)>=a)continue;let p=r.floor.path(r.player,f);if(!p)continue;let v=qn(p);(a===void 0||v<a)&&(d&&Fg(t,d),a=v,this.route=p)}n||(document.querySelector("#list .chosen")?.classList.remove("chosen"),document.getElementById("list").children[this.visible.indexOf(t)]?.classList.add("chosen"));let o=[t.s?t.id:t.type,t.ko,r.liminal&&t.type==="Arcade"?"Closed":null,r.save.visits[t.id]?"Visited":null].filter(Boolean),l=t.s?.more?t.bays.indexOf(t.bay)+1:0,h=l?ht("front","Door "+l+" / "+t.bays.length+Ot("arrow",13),"nextEntrance","Change entrance at "+Ae(t.title)):"",c=document.querySelector("#list button.chosen em");c&&(c.textContent=Math.round(fe(t.spot,r.player))+" m");let u=r.mode==="rush"?"<span>Travel is paused during Star Rush</span>":(this.route?ht("pin",Lt("route","Guide me"),"flat"):"")+ht("warp",Lt("pin","Go there"),"gold");if(document.getElementById("selection").innerHTML=`<div><div class="small">${o.map(Ae).join(" \xB7 ")}${h}</div><h3>${Ae(t.title)}</h3><span>${a!==void 0?Math.round(a)+" m on foot":"B1"}${t.s?.time?" \xB7 Walkthrough "+Se(Math.floor(t.s.time/60))+":"+Se(t.s.time%60):""}</span></div><div class="mapActions">${u}</div>`,n)return this.resize();if(Math.abs(this.h-this.plan.getBoundingClientRect().height)>.1){let d=(this.w/2-this.cx)/this.scale,f=(this.h/2-this.cz)/this.scale,p=this.scale;this.resize(),e||this.center({x:d,z:f},p)}e?this.center(t.spot,Math.max(this.unit*4.3,this.scale,4.5)):this.draw()}toggleLayer(t,e=!0){this.layer=t,document.querySelectorAll(".mapLayers button").forEach((n,r)=>n.setAttribute("aria-pressed",String(r===t)));let i=this.shops.reduce((n,r)=>n+(this.g.save.visits[r.id]?1:0),0);document.getElementById("mapCount").textContent=t===1?i+" / "+this.shops.length+" visited":t===0?this.g.liminal?"Arcade closed":"5 games":"",e&&this.draw()}click(t,e){if(t==="layer"&&this.toggleLayer(+e),t==="item"&&this.select(this.visible[+e]),t==="filter"&&(this.filter=+e,document.querySelectorAll(".filters button").forEach((i,n)=>i.classList.toggle("on",n===+e)),this.list()),t==="zoom"&&(e==="all"?this.fit():e==="home"?this.center(this.g.player):this.changeZoom(e==="+"?1.46:1/1.46)),t==="front"&&this.current.s?.more){let i=this.current;this.select(i,!0,i.bays[(i.bays.indexOf(i.bay)+1)%i.bays.length]),document.querySelector(".nextEntrance")?.focus({preventScroll:!0})}t==="pin"&&this.g.travelTo(this.current,!1),t==="warp"&&this.g.travelTo(this.current,!0)}draw(){if(!this.canvas)return;let{c:t,scale:e,w:i,h:n}=this;this.cx=G(this.cx,Math.min(i-621*e,0)-i*.22,Math.max(0,i-e*621)+i*.22),this.cz=G(this.cz,Math.min(n-312*e,0)-n*.22,Math.max(0,n-e*312)+n*.22);let r=this.cx,a=this.cz;if(t.clearRect(0,0,i,n),t.save(),t.translate(r,a),t.imageSmoothingEnabled=!0,t.imageSmoothingQuality="high",this.layer!==2?this.atlas.drawBase(t,e):this.mapImage.naturalWidth&&t.drawImage(this.mapImage,0,0,621*e,336.9*e),this.current.s){t.beginPath();for(let[o,l]of this.current.s.outline)t.lineTo(o*e,l*e);t.closePath(),t.fillStyle="rgba(234,139,44,.47)",t.fill(),t.strokeStyle="#ab5520",t.lineWidth=1.88,t.stroke(),e>3.27&&this.layer!==2&&this.atlas.doorMarks(t,e,this.current)}if(this.route){t.beginPath();for(let o of this.route)t.lineTo(o.x*e,o.z*e);t.lineWidth=5,t.strokeStyle="white",t.stroke(),t.lineWidth=2.9,t.strokeStyle="#13748b",t.stroke()}this.layer!==2&&this.atlas.draw(t,e);for(let[o,l]of[[this.current.spot,"#be5522"],[this.player,"#19879b"]])t.save(),t.translate(o.x*e,o.z*e),t.strokeStyle="white",t.lineWidth=2.15,t.fillStyle=l,t.shadowColor="#12131580",t.shadowBlur=7,t.beginPath(),t.arc(0,0,7.5,0,Math.PI*2),t.fill(),t.stroke(),o===this.player?(t.rotate(-o.yaw),t.beginPath(),t.moveTo(-6,-11),t.lineTo(0,-21),t.lineTo(6,-11),t.closePath(),t.fill()):(t.beginPath(),t.moveTo(0,-4),t.lineTo(-9,-16),t.arc(0,-22,10,2.55,6.91),t.closePath(),t.fill(),t.stroke()),t.restore();t.restore()}};var IM=2*Math.PI,ou=class{constructor(t){this.g=t;let e=t.world.scene;this.lights=new qe(e,256),this.motes=new qe(e,690,zi(1.21)),this.flakes=new qe(e,1536,new Bi(1,0)),this.trail=new ce,e.add(this.trail);let i=new Pr;i.moveTo(0,-.264),i.lineTo(.213,.073),i.lineTo(.141,.075),i.lineTo(0,-.09),i.lineTo(-.141,.075),i.lineTo(-.213,.073),i.closePath();let n=new $a(i,{depth:.041,bevelEnabled:!1}).rotateX(Math.PI/2);this.pointers=[];for(let r=0;r<18;r++){let a=new Bt(n,ii(16763499));a.layers.enable(1),this.trail.add(a),this.pointers.push(a)}}guide(t){let e=this.g,i=e.guide,n=e.player,r=i.active&&!e.seating.sitting&&(e.opts.trail||e.mode==="rush")&&!e.hidden&&!e.cut&&!e.develop&&i.meters>2.25;this.trail.visible=!!r;let a=this.lights;if(a.begin(),!r){a.end();return}let o=e.mode==="rush",l=i.meters,h=i.kind==="pin"?7267071:o?16761677:16766322,c=o?1.93:1.799,u=Math.floor((l-.815)/c);for(let d=0;d<this.pointers.length;d++){let f=u-d,p=l-.815-f*c,v=this.pointers[d];if(v.visible=f>=0&&p>.29,!v.visible)continue;let m=dn(i.route,p),g=e.floor.height(m.x,m.z,m.l)+.145,x=.6+.4*Math.cos(2.43*t+f*.764),_=G(Math.min((p-.29)*1.585,(this.pointers.length-p/c)*.466),0,1);v.position.set(m.x,g+.012*x,m.z),v.rotation.y=m.yaw,v.scale.setScalar((o?1.27:.953)*_*(.725+.302*x)),v.material.color.set(h).convertLinearToSRGB().multiplyScalar(.877+.303*x),m.l===0&&m.x>414&&m.z>=182&&m.z<=192&&m.x<543&&(v.position.y+=.225);for(let b=0;b<3;b++){let w=p-(b+1)*c*.246;if(w<.273)continue;let S=dn(i.route,w),y=e.floor.height(S.x,S.z,S.l)+.154+.049*Math.sin(t*2.73+d+b),M=(.016+.018*x)*_;a.put(S.x,y,S.z,M,M*1.37,M,h,0,.789+.493*x)}}if(i.kind==="pin"){let d=i.dest,f=e.floor.height(d.x,d.z,d.l);for(let p=0;p<22;p++){let v=t*.673+p*IM/22;a.put(d.x+Math.cos(v)*.73,f+.414+Math.sin(2*t+p*.34)*.116,d.z+Math.sin(v)*.73,.067,.116,.067,h)}a.put(d.x,f+1.571+Math.sin(t*2)*.15,d.z,.238,.381,.238,h,t)}a.end()}update(t,e=!1,i=0){let n=this.g,r=n.world.cam,a=n.world.uni,o=this.motes,l=this.flakes,h=Math.hypot(r.position.x-184,r.position.z-158)<37,c=r.position.x>541&&r.position.z>119&&r.position.z<207,u=i>0||n.save.curtain&&!e;if(o.begin(),l.begin(),r.position.x<131&&r.position.z>210)for(let d=0;d<(n.world.quality===0?478:1360);d++){let f=d*.7351,p=d*2.39996,v=14.63-(f*6.437+t*(.447+.035*(d%14)))%14.63,m=40.128+(d*7.451+t*.383)%53.68+Math.sin(f+t*.66)*.87,g=255.44+d*.973%10.697+Math.sin(p+t*.781)*.79,x=.0098+.0161*Math.sin(f*2.431)**2,_=Math.hypot(r.position.x-m,r.position.z-g);_>.44&&_<50&&l.put(m,v,g,x*.839,x*.492,x,d%4===0?13101823:16776191,p+t*1.8,.71+.26*Math.sin(f+t))}if(h&&!n.liminal){for(let d=0;d<(e?428:209);d++){let f=d*2.39996+t*(.027+.011*(d%8)),p=3.121+Math.abs(Math.cos(d*1.393))*14.3,v=184.23+Math.cos(f)*p,m=158.17+Math.sin(f)*p,g=1+(d*7.66+t*.34)%14.61,x=(.015+.022*Math.sin(5.14*d)**2)*(.63+.451*Math.sin(t*2.72+d));o.put(v,g,m,x,x,x,d%3?16768908:16775384,r.rotation.y)}if(u||e)for(let d=0;d<(i?1470:520);d++){let f=184.36+16.127*Math.cos(1.842*d+t*.013),p=16.413-(d*1.613+t*(.451+.036*(d%11)))%16.25,v=158.1+20.611*Math.sin(.471*d+t*.029),m=.017+.023*Math.cos(d)**2;l.put(f,p,v,m,m*.52,m*.23,d%3===0?16767875:16775388,t+d,1.085)}if(i>0)for(let d=0;d<216;d++){let f=d*2.399+i*.81,p=4.91+1.697*Math.sin(d*.031+i*1.62),v=184.1+Math.cos(f)*p,m=2+(d/26+i*2.11)%12,g=157.8+Math.sin(f)*p,x=.117+.106*Math.sin(t*3+d);o.put(v,m,g,x,x,x,[16758641,16556944,16769428,10022655][d%4],r.rotation.y,1.18)}}else if(c)for(let d=0;d<540;d++){let f=559.5+(d%2?1:-1)*(3.11+9.2*Math.cos(d*.879)**2)+Math.sin(d+t)*.082,p=.5+(d*.738+t*(.125+.042*(d%9)))%5.81,v=143+14.3*Math.sin(d*1.38),m=.008+.021*(.5+.5*Math.sin(d+t*3));l.put(f,p,v,m,m*1.4,m,9296881,0,.873)}l.end(),o.end(),a.festival.value=n.liminal?0:i>0?1.04+.51*Math.sin(i*2):u?.36:0,this.guide(t)}};var Lo=s=>({value:s}),{sin:LM,cos:Og,atan:DM,tan:NM,PI:Gg,round:Hf,log:kM,exp:Vg,abs:lu,min:aC,max:FM}=Math,Vi=s=>document.getElementById(s),Of=Gg/180,Bg=["Original","Marigold","Midnight","Jade","Rose","Silver"],Gf=[0,8,4,2.8,1.8,1.2,.85],ir=[["focal","Lens",14,115,1,s=>Hf(s)+" mm"],["iris","Aperture",0,Gf.length-1,1,s=>s?"\u0192/"+Gf[s]:"Deep"],["focus","Focus",0,1e3,1,s=>s>=90?"\u221E":s.toFixed(s<10?2:1)+" m"],["height","Height",-122,83,1,s=>(s>0?"+":"")+s+" cm"],["roll","Tilt",-35,35,1,s=>s+"\xB0"],["filter","Film",0,Bg.length-1,1,s=>Bg[s]],["ev","Light",-15,15,1,s=>(s>0?"+":"")+(s*.1).toFixed(1)+" EV"]],zM=s=>.22*Vg(s*.00612),UM=s=>Hf(kM(s/.22)/.00612),BM=`
varying vec2 st;
uniform sampler2D frame;
uniform float exposure;
uniform int film;
void main(){
 vec3 c=sqrt(max(vec3(0.),texture2D(frame,st).rgb))*exp2(exposure*.54);
 float l=dot(c,vec3(.264,.649,.087));
 vec3 ink=vec3(.013,.019,.026);
 vec2 p=st-.5;
 float edge=dot(p,p);
 if(film==1){
  c=mix(vec3(l),c,1.05);
  c=mix(vec3(.052,.043,.053),c,vec3(1.,.958,.88));
  c+=vec3(.117,.051,-.012)*smoothstep(.12,.91,l);
  c=(c-.33)*1.056+.353;
 }
 if(film==2){
  c=mix(vec3(l),c,1.24);
  c=(c-.41)*1.163+.384;
  c+=vec3(-.042,.049,.138)*(1.-smoothstep(.21,.86,l));
  c+=vec3(.16,-.042,.048)*smoothstep(.55,1.,l);
  c=mix(c,vec3(.022,.031,.094),.102);
 }
 if(film==3){
  c=mix(vec3(l),c,.786);
  c+=vec3(-.103,.015,-.002)*(1.-l)+vec3(.083,.056,-.029)*l;
  c=c*.869+vec3(.048,.101,.098);
 }
 if(film==4){
  c=mix(vec3(l),c,.746);
  c=mix(vec3(.146,.081,.147),c*vec3(1.132,1.024,1.019),.887);
  c+=vec3(.027,.017,.0);
 }
 if(film==5){
  c=vec3(smoothstep(.02,1.01,l)*.936)+ink;
  c+=vec3(.052,.036,.01)*smoothstep(.5,1.,l);
 }
 if(film!=0){
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  c=c*(1.018-.358*edge)+(.029+.028*float(film==5))*(grain-.5);
 }
 gl_FragColor=vec4(c,1.);
}`,Vf=class{constructor(t){let e=(i,n,r={})=>new be({vertexShader:Wr,fragmentShader:i,uniforms:n,defines:r,depthTest:!1,depthWrite:!1});this.world=t,this.neg=e(Kh,{...t.finish.uniforms,historyTex:Lo(null),amount:Lo(1)},{FILM:1}),this.grade=e(BM,{frame:Lo(null),film:Lo(0),exposure:Lo(0)}),this.past=new De(1,1,{depthBuffer:!1,type:t.hdr?Ai:$e}),this.next=this.past.clone(),this.k=0}dispose(){this.past.dispose(),this.next.dispose(),this.neg.dispose(),this.grade.dispose()}prepare(){let{target:t}=this.world;this.past.setSize(t.width,t.height),this.next.setSize(t.width,t.height)}finish(){let t=this.world,e=t.renderer;this.neg.uniforms.historyTex.value=this.past.texture,this.neg.uniforms.amount.value=1/(1+this.k++),t.quad.material=this.neg,e.setRenderTarget(this.next),e.render(t.screen,t.ortho);let i=this.past;this.past=this.next,this.next=i}show(t){let e=this.world,i=e.renderer;e.quad.material=this.grade,this.grade.uniforms.frame.value=this.past.texture,this.grade.uniforms.film.value=t.filter,this.grade.uniforms.exposure.value=.1*t.ev,i.setRenderTarget(null),i.render(e.screen,e.ortho)}};function OM(s){if(!s)return[0,0];let t=s,e=0,i=.5;for(;t;)e+=(t&1)*i,t>>=1,i*=.5;let n=2.39996323*s,r=Math.sqrt(e);return[r*Og(n),r*LM(n)]}var hu=class{constructor(t){this.g=t,this.state=null,this.busy=!1}enter(t=null){let e=this.g,i=e.player,n=e.world,r=n.cam;if(!e.exploring||e.fair.active||e.develop||e.cut||this.state||e.page&&e.page!=="pause"&&e.page!=="detail")return;this.original={...e.follow};let a=e.follow.visible;if(this.start={yaw:i.yaw,pitch:i.pitch,body:e.follow.rotation,third:a,grid:!1,roll:0,height:0,iris:0,filter:0,ev:0,focus:5,focal:G(12/NM(r.fov*Of*.5),14,115)},this.state={...this.start},t){for(let o in this.start)typeof this.start[o]=="boolean"?this.state[o]=!!t[o]:Number.isFinite(t[o])&&(this.state[o]=t[o]);for(let[o,,l,h]of ir)this.state[o]=o==="focus"?G(this.state[o],.22,100):G(this.state[o],l,h)}this.control=0,this.make=new Vf(n),this.frozen=e.t,this.savedHeight=e.seating.sitting?r.position.y-i.y:1.655,this.busy=!1,this.aim=t?null:{x:0,y:0},this.reveal=!0,this.retire=e.page==="pause",this.savedFX=[e.effects.trail,e.effects.lights.o,e.kit.rig].map(o=>[o,o.visible]);for(let[o]of this.savedFX)o.visible=!1;t?(e.page="lens",e.stack=[],e.develop=null,e.input.unlock(),hi(e)):e.open("lens"),e.dirty=!0}get progress(){return this.state?{...this.state}:null}drawHTML(){let t=this.g,e=Gt("glass:body","hanger","Show or turn photographer","round",20);return'<div id="finder"><div class="lfScene" id="lensGlass"><div class="lfGuide" id="lensGrid"></div><span id="lfCross"></span></div><div class="lfHead"><div class="lfPlate">'+Ot("aperture",23)+"<div><small>Photo mode</small><strong>"+Ae(t.locale[0])+"</strong></div></div><nav>"+(t.seating.sitting?"":e)+Gt("glass:grid","expand","Rule of thirds")+Gt("glass:clear","refresh","Reset lens")+Gt("glass:hidden","eye","Hide controls")+Gt("glass:leave","close","Exit photo mode")+'</nav></div><div class="lfFoot"><div class="lfTips" id="lfTip">Drag to look &nbsp; \xB7 &nbsp; '+(t.input.touch?"Tap":"Click")+" to focus &nbsp; \xB7 &nbsp; "+(t.input.touch?"Pinch to zoom":"Scroll to zoom")+'</div><div class="lfDeck"><div class="lfGroup"><div class="lfTabs">'+ir.map(([i,n],r)=>ht("setLens:"+r,"<span>"+n+'</span><b id="reading'+r+'"></b>',"lfTab",n)).join("")+'</div><div class="lfAdjust">'+Gt("nudge:-","minus","Decrease setting","lfNudge",17)+'<input aria-label="Lens" type="range" id="lfSlider">'+Gt("nudge:+","plus","Increase setting","lfNudge",17)+"</div></div>"+ht("glass:shoot",Ot("camera",28),"lfTrigger gold","Take photo")+"</div></div>"+ht("glass:hidden",Ot("eye",20),"lfReveal round","Show controls")+'<div class="lfMeter" hidden><span id="lfStatus">Exposing film</span><i><b></b></i>'+ht("glass:cancel","Cancel","textBtn")+"</div></div>"}bind(){let t=this.g,e=Vi("lensGlass"),i=Vi("lfSlider");i.oninput=()=>this.set(+i.value);let n=new Map,r=!1,a=null;e.onpointerdown=o=>{if(!this.busy&&(e.setPointerCapture(o.pointerId),n.set(o.pointerId,{x:o.clientX,y:o.clientY}),r=n.size>1,r)){let[l,h]=[...n.values()];a={f:this.state.focal,dist:FM(8,Math.hypot(l.x-h.x,l.y-h.y))}}},e.onpointermove=o=>{let l=n.get(o.pointerId);if(!l||this.busy)return;let h=o.clientX,c=o.clientY,u=h-l.x,d=c-l.y;if(!r&&lu(u)+lu(d)<4)return;if(r=!0,n.set(o.pointerId,{x:h,y:c}),n.size>1&&a){let[p,v]=[...n.values()];this.control=0,this.set(a.f*Math.hypot(p.x-v.x,p.y-v.y)/a.dist);return}let f=24/this.state.focal/innerHeight;this.turn(u*f,-d*f)},e.onpointercancel=o=>{n.delete(o.pointerId)},e.onpointerup=o=>{!n.delete(o.pointerId)||this.busy||r||(Vi("finder").classList.contains("lfHidden")?this.handle("glass","hidden"):this.aimAt(o.clientX/innerWidth,o.clientY/innerHeight,!0))},e.onwheel=o=>{o.preventDefault(),!this.busy&&(this.control=0,this.set(this.state.focal*Vg(-Math.sign(o.deltaY)*.096)))},this.read()}read(){let t=this.state;for(let[e,[i,,n,r,a,o]]of ir.entries()){let l=Vi("reading"+e);if(l.textContent=o(t[i]),l.parentNode.classList.toggle("selected",e===this.control),e===this.control){let h=Vi("lfSlider");h.min=n,h.max=r,h.step=a,h.value=i==="focus"?UM(t.focus):t[i],h.setAttribute("aria-label",ir[e][1]),h.setAttribute("aria-valuetext",l.textContent),h.style.setProperty("--tick",((h.value-n)/(r-n)*100).toFixed(2)+"%")}}Vi("lensGrid").hidden=!t.grid,Vi("finder").querySelector('[data-do="glass:grid"]').classList.toggle("selected",t.grid),Vi("finder").querySelector('[data-do="glass:body"]')?.classList.toggle("selected",t.third),this.g.dirty=!0}reset(){this.make.k=0,this.g.dirty=!0,this.reveal=!0}turn(t,e){let i=this.state;i.yaw=ve(i.yaw+t),i.pitch=G(i.pitch+e,-1.438,1.466),this.reset()}aimAt(t,e,i=!1){let n=Vi("lfCross");n.style.left=t*100+"%",n.style.top=e*100+"%",n.animate([{opacity:1,scale:1.48},{opacity:1,scale:1,offset:.18},{opacity:1,scale:1,offset:.64},{opacity:0,scale:1}],{duration:1130}),this.aim={x:2*t-1,y:1-2*e},i&&!this.state.iris&&(this.state.iris=5),this.reset()}set(t){if(this.busy)return;let[e,,i,n]=ir[this.control],r=G(Hf(t),i,n);e==="focus"&&(this.aim=null,this.state.iris||(this.state.iris=5),r=zM(r)),this.state[e]!==r&&(this.state[e]=r,e!=="filter"&&e!=="ev"&&this.reset(),this.reveal=!0),this.read()}key(t){if(t==="Escape"||t==="Backspace"||t==="KeyR")return this.handle("glass",this.busy?"cancel":"leave");if(!this.busy){if(t==="Space"||t==="Enter")return this.handle("glass","shoot");if(t==="KeyG"||t==="KeyH"||t==="KeyY"||t==="KeyZ")return this.handle("glass",{KeyG:"grid",KeyH:"hidden",KeyY:"body",KeyZ:"clear"}[t]);t==="KeyF"&&this.aimAt(.5,.5,!0),(t==="ArrowRight"||t==="ArrowLeft")&&this.handle("nudge",t==="ArrowRight"?"+":"-"),(t==="ArrowUp"||t==="ArrowDown")&&this.handle("setLens",(this.control+(t==="ArrowDown"?1:ir.length-1))%ir.length)}}handle(t,e){if(!this.state)return;let i=this.state,n=this.g;if(!(this.busy&&e!=="cancel")){if(t==="setLens"){this.control=+e,this.read();return}if(t==="nudge"){let r=Vi("lfSlider"),a=e==="-"?-1:1;this.set(+r.value+a*[1,1,8,2,1,1,1][this.control]);return}if(t==="glass"){if(e==="leave"){this.exit(!1);return}if(e==="hidden"){Vi("finder").classList.toggle("lfHidden");return}if(e==="grid"){i.grid=!i.grid,this.read();return}if(e==="shoot"||e==="cancel"){this.busy=e==="shoot",Vi("finder").classList.toggle("lfBusy",this.busy),Vi("finder").querySelector(".lfMeter").hidden=!this.busy,this.reset();return}e==="clear"&&(Object.assign(i,this.start),this.control=0,this.aim={x:0,y:0}),e==="body"&&!n.seating.sitting&&(i.third?Og(i.body-i.yaw)<0?(i.body=ve(i.yaw-.229),i.pitch=-.056):i.third=!1:(i.third=!0,i.body=ve(i.yaw+Gg),i.pitch=0,i.roll=0,i.height=0,i.focal=17)),this.reset(),this.read()}}}exit(t){let e=this.g,i=e.world,n={...this.state};this.make.dispose(),this.make=null,this.aim=null,Object.assign(e.follow,this.original);for(let[r,a]of this.savedFX)r.visible=a;if(this.state=null,t){e.page="",e.stack=[],e.hidden=!1,hi(e),e.hud.reset(),e.locate(!0),e.capture(n),e.player.camera(0);return}this.retire?(e.player.camera(0),e.back()):e.resume()}pose(){let t=this.g,e=t.player,i=t.world,n=i.cam,r=this.state;if(n.position.set(e.x,e.y+this.savedHeight,e.z),n.rotation.set(r.pitch,r.yaw,0,"YXZ"),r.third&&!t.seating.sitting?(t.follow.reset=!1,t.follow.rotation=r.body,t.follow.update({...e,yaw:r.yaw,pitch:r.pitch,v:0,vx:0,vz:0,zoom:0,photoView:!0,fitting:!1},n,0),t.follow.rotation=r.body):t.follow.visible=!1,n.position.y=e.y+G(n.position.y-e.y+r.height*.01,.34,3.01),n.rotation.z=r.roll*Of,n.fov=2*DM(12/r.focal)/Of,n.updateProjectionMatrix(),!this.make.k)return;let[a,o]=OM(this.make.k),l=r.focal/(2e3*Gf[r.iris]);a*=l,o*=l,n.translateX(a),n.translateY(o);let h=n.projectionMatrix.elements;h[8]-=h[0]*a/r.focus,h[9]-=h[5]*o/r.focus,n.projectionMatrixInverse.copy(n.projectionMatrix).invert()}render(t){let e=this.g,i=e.world,n=this.make,r=this.state;if(!this.busy&&lu(e.input.rx)+lu(e.input.ry)>.012){let h=t*21/r.focal;this.turn(-h*e.input.rx,-h*e.input.ry)}i.printing!==this.busy&&i.resize(this.busy),(n.past.width!==i.target.width||n.past.height!==i.target.height)&&(n.prepare(),this.reset());let a=i.quality,o=r.iris?this.busy?[17,33,55,81][a]:[9,13,21,29][a]:1;if(n.k<o){this.pose(),i.film=n;try{i.draw(this.frozen,0,this.busy)}finally{i.film=null}if(this.aim&&(r.focus=G(i.depthAt(this.aim),.22,100),this.aim=null,this.read()),this.busy){let h=n.k/o*100;Vi("finder").querySelector(".lfMeter b").style.width=h+"%"}this.reveal=!0,n.k<o&&(e.dirty=!0)}this.reveal&&(n.show(r),this.reveal=!1),this.busy&&n.k>=o&&this.exit(!0)}};var Kt=s=>document.getElementById(s),Hg=Math.PI*2,ci=(s,t)=>{s.textContent!==t&&(s.textContent=t)};function GM(s){return s>998?(s/1e3).toFixed(1)+" km":Math.round(s)+" m"}function Wf(s,t,e,i,n){s.fillStyle=n,s.beginPath(),s.arc(t,e,i,0,Hg),s.fill()}var Xf=class{constructor(t,e){this.g=t,this.el=e,this.c=e.getContext("2d");let i=this.map=document.createElement("canvas");i.width=2484,i.height=1248;let n=i.getContext("2d");n.scale(4,4),n.fillStyle="#111e2c",n.fillRect(0,0,621,312),n.lineWidth=.198;for(let p of t.meta.shops){n.beginPath();for(let[v,m]of p.outline)n.lineTo(v,m);n.closePath(),n.fillStyle=p.kind==="cinema"||p.kind==="ocean"?"#123346":"#263b4b",n.fill(),n.strokeStyle="#b6cbcd",n.stroke();for(let v of[p,...p.more||[]]){let[m,g]=v.door,[x,_]=v.n,b=v.w*.45;n.beginPath(),n.moveTo(m+b*_,g-b*x),n.lineTo(m-b*_,g+b*x),n.lineWidth=.66,n.strokeStyle="#e3e1c9",n.stroke(),n.lineWidth=.198}}n.save(),n.globalCompositeOperation="screen",n.globalAlpha=.151,n.imageSmoothingQuality="high",n.drawImage(t.assets.navImage,0,0,621,312),n.restore(),t.assets.navImage=null;let r=t.meta.upper.flat(2),a=r.map(p=>p[0]),o=r.map(p=>p[1]),l=Math.floor(Math.min(...a))-1,h=Math.floor(Math.min(...o))-1,c=Math.ceil(Math.max(...a))+1-l,u=Math.ceil(Math.max(...o))+1-h,d=document.createElement("canvas");d.width=c*8,d.height=u*8;let f=d.getContext("2d");f.drawImage(i,l*4,h*4,c*4,u*4,0,0,d.width,d.height),f.setTransform(8,0,0,8,-8*l,-8*h),f.globalCompositeOperation="screen",f.fillStyle="#d9bc89",f.globalAlpha=.56;for(let p of t.meta.upper){f.beginPath();for(let v of p){for(let[m,g]of v)f.lineTo(m,g);f.closePath()}f.fill("evenodd")}this.gallery={deck:d,x:l,z:h,w:c,h:u}}update(){let t=this.g,e=t.player,i=t.guide,n=this.c;n.save(),n.translate(128,128),n.rotate(e.yaw);let r=t.mode==="rush"?3.059:e.l>0?7.039:4.54;if(n.scale(r,r),n.translate(-e.x,-e.z),n.drawImage(this.map,0,0,621,312),e.l){let{deck:l,x:h,z:c,w:u,h:d}=this.gallery;n.drawImage(l,h,c,u,d)}n.strokeStyle="#aec8cb",n.lineWidth=.21;for(let[l,h,,c]of t.meta.ramps){n.strokeRect(l-1.24,h,2.48,c-h);for(let u=h;u<c;u+=.67)n.beginPath(),n.moveTo(l-1.24,u),n.lineTo(l+1.24,u),n.stroke()}for(let l of[4,6]){let h=t.floor.bank(l);if(fe(h,e)>73)continue;let c=(u,d)=>{let f=t.floor.levelPoint(u,d,l);return[f.x,f.z]};if((e.l&-2)===l){n.fillStyle="#d9bc89",n.globalAlpha=.46,n.beginPath();for(let[u,d]of[[-6.6,1.13],[6.6,1.13],[6.6,22.17],[-6.6,22.17]])n.lineTo(...c(u,d));n.closePath(),n.fill(),n.globalAlpha=1}n.beginPath();for(let u=-1;u<=1;u++)n.moveTo(...c(1.41*u,0)),n.lineTo(...c(1.41*u,13.5));for(let u=0;u<=13.5;u+=.667)n.moveTo(...c(-1.41,u)),n.lineTo(...c(1.41,u));n.stroke()}let a;if(i.active){let l=i.kind==="pin"?"#88e6fc":"#ffcf76";n.beginPath();for(let h of i.route)n.lineTo(h.x,h.z);if(n.lineWidth=5.52/r,n.strokeStyle="#162332",n.stroke(),n.lineWidth=3.93/r,n.strokeStyle=l,n.stroke(),a=i.dest,t.mode==="rush")for(let h=t.rush.next+1;h<t.rush.next+3;h++){let c=t.rush.plan.gates[h];c&&Wf(n,c.x,c.z,4/r,"#94daff")}Wf(n,a.x,a.z,7/r,l)}if(n.restore(),n.save(),n.translate(128,128),t.mode==="hunt"&&t.target&&t.target.goal.l===e.l){let l=t.target.base,h=We(e,l)-e.yaw,c=fe(e,l)*r;Wf(n,-Math.sin(h)*c,-Math.cos(h)*c,6,"#fff8cc")}n.beginPath(),n.moveTo(0,0),n.arc(0,0,119,-1.57-.617,-1.57+.617),n.lineTo(0,0);let o=n.createRadialGradient(0,0,0,0,0,122);o.addColorStop(0,"#89eff988"),o.addColorStop(1,"#96ddff00"),n.fillStyle=o,n.fill(),n.beginPath(),n.moveTo(0,-17),n.lineTo(12,12),n.lineTo(0,7),n.lineTo(-12,12),n.closePath(),n.strokeStyle="#091529",n.lineWidth=4,n.stroke(),n.fillStyle="#98f0ff",n.fill(),n.rotate(e.yaw),n.beginPath(),n.arc(0,0,119,0,Hg),n.strokeStyle="#b0d5dc88",n.lineWidth=2,n.setLineDash([2,13.58]),n.stroke(),n.setLineDash([]),n.beginPath(),n.moveTo(-6,-116),n.lineTo(0,-125),n.lineTo(6,-116),n.fillStyle="#fff2c5",n.fill(),n.restore()}},cu=class{constructor(t){this.g=t,Kt("hud").innerHTML=`
    <section id="info"></section>
    <nav id="gameNav">${Gt("map","map","Floor guide \xB7 M")}${Gt("album","album","Photo album \xB7 P")}${Gt("buddy","hand","Change souvenir \xB7 B")}${Gt("pause","pause","Pause \xB7 Esc")}</nav>
    <button id="takeSeat" data-do="seat" hidden>${Ot("chair",18)}<span>Sit down</span><kbd>X</kbd></button>
    <div id="scope"><i></i><i></i><i></i><i></i></div>
    <div id="dot"></div>
    <div id="focusCue"><i></i><b></b><div id="tip"></div></div>
    <div id="bearing"><span>${Ot("arrow",17)}</span><b></b><em></em>${Gt("follow","play","Follow walking route \xB7 V","bare",17)}</div>
    <section id="bottom"><button id="radar" data-do="map" aria-label="Floor guide"><canvas id="dial" width="256" height="256"></canvas><kbd>M</kbd></button>
     <div id="locale"><span id="unit"></span><b id="region"></b><small id="localeKo"></small></div>
    </section>
    <div id="roll"></div>
    <div id="cue"></div><div id="lesson"></div><div id="combo"></div>
    <div id="count"></div>
   `,Kt("lens").innerHTML=Ot("aperture",24),Kt("jog").innerHTML=Ot("rush",21),this.print=document.createElement("div"),this.print.id="photoPreview",this.print.hidden=!0,Kt("play").append(this.print),this.radar=new Xf(t,Kt("dial")),this.lastRadar=this.lastPlace=-10}reset(){let t=this.g,e=t.rush,i=t.target,n=t.guide,r=t.mode==="rush",a=t.mode==="hunt";this.note="",this.lastPlace=-10,this.onbeat=!1,document.body.dataset.mode=t.mode,Kt("hud").classList.remove("still"),Kt("hud").hidden=!1,Kt("play").classList.remove("cut","review"),this.print.hidden=!0,this.print.innerHTML="",Kt("shutter").innerHTML=Ot(r?"rush":"camera",27),Kt("shutter").setAttribute("aria-label",r?"Boost":"Take photo"),Kt("lens").hidden=r,Kt("gameNav").children[1].hidden=r,Kt("gameNav").children[2].hidden=r||!t.kit.has,Kt("info").innerHTML=r?`
   <div class="small">${Ot("rush",16)} ${e.course.title}</div>
   <div class="timer"><b id="time"></b><span id="gates"></span></div>
   <div class="gauge"><i id="bar"></i></div>
   <div class="lastSplit"><span id="pace"></span><b id="split"></b></div>
  `:t.journey.touring?`
   <div class="small blue">${Ot("route",16)} SEOUL WALK \xB7 ${t.journey.stop.time}</div>
   <h3>${Ae(t.journey.stop.name)}</h3>
   <nav class="tourKeys">${Gt("follow","play","Auto-walk \xB7 V","bare",17)}<small>${Se(t.journey.index+1)} / ${t.journey.stops.length}</small>${Gt("skipStop","next","Skip to next stop \xB7 N","bare",18)}${Gt("unpin","close","Leave tour \xB7 G","bare",16)}</nav>
  `:n.kind==="pin"?`
   <div class="small blue">${Ot("pin",16)} Walking route</div>
   <h3>${Ae(n.title)}</h3><span>${t.input.touch?"Pause to clear":a?"G to return to the hunt":"G to clear"}</span>
  `:a&&i?`
   <div class="small">${Ot("star",17)} ${i.type} \xB7 ${Se(An(t.save))} / 08</div>
   <h3>${Ae(i.title)}</h3><span>${Ae(i.place)}</span>
   <div class="pips">${Xe.map(l=>'<i class="'+(t.save.shots[l.i]?"earned":i===l?"current":"")+'"></i>').join("")}</div>
  `:`
   <div class="small">${Ot(t.liminal?"moon":"compass",16)} ${t.liminal?"Liminal":"Free walk"}</div>
   <div class="walkCount"><b id="visited"></b> of ${t.meta.shops.length} venues</div>
  `,Kt("cue").innerHTML=r?Ot("rush")+'<span id="boost"></span><i><b id="fuel"></b></i>':Ot("camera")+'<span id="take">Photograph</span>',t.input.touch||(Kt("cue").innerHTML+=Ne("Space"));let o=t.input.touch?"Drag to look &nbsp; \xB7 &nbsp; Move with the left stick":r?Ne("W")+" Run &nbsp; "+Ne("Shift")+" Slow &nbsp; "+Ne("R")+" Retry":Ne("WASD")+" Walk &nbsp; "+Ne("Shift")+" Sprint &nbsp; "+Ne("F")+" Focus &nbsp; "+Ne("M")+" Guide";Kt("lesson").innerHTML=t.journey.touring?t.input.touch?"Drag to look around \xB7 Move to take over":Ne("V")+" Auto-walk &nbsp; "+Ne("N")+" Skip stop &nbsp; "+Ne("G")+" Exit":o,Kt("count").hidden=!r,Kt("combo").hidden=!0,this.lastRadar=-10}review(t){let e=this.g,i=e.target,n=!!t.shot,r=t.shot,a=An(e.save)===8;Kt("play").classList.add("review"),this.print.hidden=!1;let o=[["Aim",r?.aim],["Distance",r?.fit],["Timing",r?.pulse]];this.print.innerHTML=`<div class="photoFrame appear">
   <figure><img alt="Your photo" src="${t.src}">${Gt("download:current","download","Save image")}</figure>
   <div class="reviewBody">
    <div class="small over">${n?i.place:Ae(t.place)}</div>
    <h2>${n?Q0(r.score):"Photo saved"}</h2>
    ${n?`<h3>${ia(Qn(r.score),24)} ${r.score} pts</h3>
     <div class="metrics">${o.map(([l,h])=>"<div><span>"+l+'</span><i><b style="width:'+Math.round(h*100)+'%"></b></i></div>').join("")}</div>
     <p>${t.best?"":"Best shot kept in your album. "}${i.line}</p>`:"<p>Find your latest 24 photos in the Free walk album.</p>"}
    <div class="buttons">${n?ht("retake",Lt("refresh","Retry"),"flat"):""}
      ${ht("next",Lt(n&&a?"star":"next",n?a?"Finale":"Next spirit":"Keep walking"),"gold")}</div>
    ${e.input.touch?"":'<div class="shortcut">'+Ne("Space")+" Continue "+(n?"&nbsp; "+Ne("R")+" Retry":"")+"</div>"}
   </div></div>`}place(){let t=this.g,e=t.player,i=t.venue,[n,r]=t.locale;ci(Kt("region"),n),ci(Kt("localeKo"),r),ci(Kt("unit"),i?i.id:e.l===1?"B1 \xB7 Gallery":e.l===7?"1F \xB7 Gallery":e.l===5?"1F \xB7 Lobby":e.l>1?"B1 \xB7 Link":"B1"),Kt("visited")&&ci(Kt("visited"),String(Object.keys(t.save.visits).length))}bearing(t){let e=this.g,i=e.guide,n=e.player,r=e.target,a=Kt("bearing"),o=e.journey,l=o.touring?document.querySelector(".tourKeys button"):a.children[3];if(a.children[3].hidden=o.touring||!o.canRide||e.mode==="rush",l&&l.dataset.running!==String(o.on)){l.dataset.running=String(o.on);let g=o.on?"Pause walk \xB7 V":"Auto-walk \xB7 V";l.innerHTML=Ot(o.on?"pause":"play",15),l.title=g,l.setAttribute("aria-label",g)}let h=i.kind==="hunt"&&r&&r.goal.l===n.l&&t&&t.d<15.6&&i.meters<20,c=h?t.d:i.meters;if(a.hidden=!i.active||e.hidden||!h&&c<2||h&&t.inside&&t.close,a.hidden)return;let u=h?r.base:dn(i.route,Math.min(i.meters,3.7)),d=ve(n.yaw-We(n,u)),f=e.mode==="rush",p=G(d/(e.world.cam.fov*Math.PI/360*e.world.cam.aspect),-1,1),v=Math.max(0,innerWidth*.39-199);a.style.transform="translate(calc(-50% + "+Math.round(v*p)+"px),0)",a.classList.toggle("blue",i.kind==="pin"),a.children[0].style.transform="rotate("+(d-Math.PI/2)+"rad)";let m=h?t.front&&Math.abs(d)<.27&&Math.abs(t.y)>.45?t.y>0?"Look up":"Look down":"":f||i.kind==="pin"?"":Math.abs(d)>2.28?"Turn back":"";ci(a.children[1],m),ci(a.children[2],GM(c))}update(){let t=this.g,e=t.player,i=t.t,n=t.mode==="rush",r=t.rush;if(t.develop||t.page||t.cut||(Kt("hud").hidden=t.hidden,t.hidden))return;let a=t.seating,o=a.sitting,l=Kt("takeSeat");l.hidden=n||!o&&(!a.nearest||e.zoom>.31),l.hidden||ci(l.children[1],o?"Stand up":"Sit down");let h=t.guide,c=So(t);Kt("hud").classList.toggle("still",t.liminal&&!h.active&&i>t.lessonsUntil),i-this.lastPlace>.18&&(this.place(),this.lastPlace=i),Kt("radar").hidden=!t.opts.radar,t.opts.radar&&i-this.lastRadar>.031&&(this.radar.update(),this.lastRadar=i);let u=e.zoom>.17;u&&Kt("notice").classList.contains("mirrorNote")&&Kt("notice").classList.remove("show"),Kt("scope").classList.toggle("zoomed",u),Kt("lens").classList.toggle("used",e.focus),Kt("jog").classList.toggle("used",t.input.run);let d=Kt("focusCue"),f=!!c&&c.sameLevel&&c.d<15.3&&c.front&&Math.abs(c.x)<1.1&&Math.abs(c.y)<1&&t.lanterns.root.visible&&h.kind!=="pin";if(d.hidden=!f,Kt("dot").hidden=f||n,f){d.classList.toggle("ready",c.ok);let m=c.ok&&c.pulse>.86;d.classList.toggle("golden",m),d.children[1].style.transform="scale("+(1.03+.41*(1-c.pulse))+")",m&&!this.onbeat&&t.audio.bell(86,.047),this.onbeat=m,ci(Kt("tip"),c.tip)}else this.onbeat=!1;if(this.bearing(c),Kt("lesson").hidden=t.t>=t.lessonsUntil||t.mode==="rush"&&!r.count,n){ci(Kt("time"),En(r.time));let m=r.delta==null,g=r.target?.splits;ci(Kt("pace"),m?g?"Best":"Gold":g?"vs best":"vs gold"),ci(Kt("split"),m?En(g?r.target.time:r.plan.goals[0]):To(r.delta)),Kt("split").className=m?"":r.delta<=0?"ahead":"behind",ci(Kt("gates"),Se(Math.min(r.course.count,r.next-1))+" / "+Se(r.course.count)),Kt("bar").style.transform="scaleX("+(r.next-1)/r.course.count+")",Kt("fuel").style.transform="scaleX("+(1-e.cool/2.61)+")",Kt("cue").classList.toggle("dim",e.cool>0),ci(Kt("boost"),e.cool>0?e.cool.toFixed(1)+" s":"Boost"),Kt("count").hidden=!r.count,r.count&&(ci(Kt("count"),String(Math.min(3,r.count))),Kt("count").style.transform="translate(-50%,-50%) scale("+(.95+Math.pow(-r.elapsed%1,6)*.37)+")"),Kt("combo").hidden=r.streak<2,r.streak>=2&&ci(Kt("combo"),"\xD7"+r.streak+" chain")}else ci(Kt("take"),c?f&&c.ok?"Capture":"Photograph":"Take photo"),Kt("cue").classList.toggle("dim",!!c&&(!f||!c.ok)),Kt("cue").classList.toggle("hot",this.onbeat);let p=Kt("roll"),v=!!t.target&&h.kind!=="pin"&&!f&&t.t<t.hintUntil;p.hidden=!v,v&&ci(p,t.target.clue),t.journey.touring&&t.journey.stop.caption&&t.journey.on&&t.journey.wait>.471&&(p.hidden=!1,ci(p,t.journey.stop.caption))}};var ui=s=>document.getElementById(s),VM=s=>s*s*(3-2*s),qf={quality:matchMedia("(pointer:coarse)").matches?1:2,fov:68,motion:68,pace:100,sensitivity:50,music:55,sfx:80,ambience:48,sound:!0,mouse:!0,rawMouse:!0,radar:!0,trail:!0,visitors:!0,gear:!0,alwaysRun:!1,invert:!1,ghost:!0,chase:!1},HM=()=>({outfit:[0,0,0],shots:{},free:[],visits:{},races:{},prizes:{},lost:{},treats:{},dish:null,buddy:null,arcade:{},meters:0,curtain:!1}),Wg=(s,t=0)=>Xe.slice(t).concat(Xe.slice(0,t)).find(e=>!s.shots[e.i]),Yf=class{get liminal(){return this.mode==="liminal"}get exploring(){return this.mode==="roam"||this.liminal}get mode(){return this._mode}set mode(t){this._mode=t,this.world.liminal=this.liminal,this.audio?.changeRoom(this.liminal)}constructor(t,e,i){this.assets=t,this.meta=t.meta,this.canvas=ui("world"),this.qaMode=i.has("qa")||i.has("playtest"),this.opts=e,this.save=xf("save",HM()),this.world=new Jh(this.canvas,t,e.quality),this.floor=new Gh(t),this.guide=new Vh(this.floor),this.t=this.time=this.shotTime=this.hero=0,this.mode="home",this.page="title",this.stack=[],this.hidden=!1,this.cut=0,this.albumTab=this.detailIndex=0,this.zone="library",this.venue=null,this.locale=["Starfield Library","\uBCC4\uB9C8\uB2F9\uB3C4\uC11C\uAD00"],this.visitors=new fc(this),this.follow=new Vc(this),this.player=new Fc(this),this.journey=new wc(this),this.seating=new Qh(this),this.audio=new qc(this.opts),this.input=new zc(this),this.lanterns=new Wh(this.world),this.effects=new ou(this),this.rush=new xc(this),this.directory=new au(this),this.kit=new Bc(this),this.studio=new Dc(this),this.hud=new cu(this),this.fair=new iu(this),this.post=new Ic(this),this.pantry=new Ec(this),this.lens=new hu(this),this.target=null,this.develop=null,this.shutter=!1,this.prev=0,this.lastSaved=0,this.lessonsUntil=this.hintUntil=0,this.bind()}bind(){let t=ui("touch");t.addEventListener("pointerdown",e=>{let i=e.target.closest("button");!i||!this.ready||this.page||this.cut||this.develop||this.fair.active||e.pointerType!=="touch"||(e.preventDefault(),i.setPointerCapture(e.pointerId),this.audio.begin(),this.dispatch(i.dataset.do))}),document.addEventListener("click",e=>{if(e.detail>0&&t.contains(e.target)&&e.pointerType==="touch")return;let i=e.target.closest("[data-do]");if(!i||!this.ready)return;e.preventDefault(),this.audio.begin();let[n,r]=i.dataset.do.split(":");n!=="action"&&n!=="run"&&n!=="focus"&&this.audio.click(),this.dispatch(n,r)}),document.addEventListener("input",e=>{let i=e.target,n=i.dataset.option;n&&(this.opts[n]=Number(i.value),i.nextElementSibling.textContent=i.value+i.dataset.unit,this.apply())}),window.addEventListener("resize",()=>{this.world.resize(),this.directory.resize(),this.lens.state&&this.lens.reset(),this.dirty=!0}),window.addEventListener("pagehide",()=>this.persist()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.persist()}),this.canvas.addEventListener("webglcontextlost",e=>{e.preventDefault(),this.persist(),this.canPause()&&this.pause(),this.lost=!0,this.toast("Graphics paused. Reconnecting\u2026","",10)}),this.canvas.addEventListener("webglcontextrestored",()=>{this.lost=!1,this.apply(),this.lens.state&&this.lens.reset(),this.dirty=!0,this.toast("Graphics restored")})}toast(t,e="",i=1.85){if(this.hidden&&!this.page&&!this.lost&&i<4)return;let n=ui("notice");clearTimeout(this.toastTimer),n.textContent=t,n.className=e,n.offsetWidth,n.classList.add("show"),this.toastTimer=setTimeout(()=>{n.classList.remove("show")},i*1e3)}persist(){this.mode==="hunt"&&!this.cut&&!this.develop&&this.target&&(this.save.resume={...Sn(this.player),yaw:this.player.yaw,pitch:this.player.pitch,seat:this.seating.bookmark,i:this.target.i}),this.lastSaved=this.t,!yf("save",this.save)&&!this.warned&&(this.warned=!0,this.toast("Storage unavailable. This session stays in memory.","",4))}apply(){yf("settings",this.opts),this.world.quality!==this.opts.quality&&(this.world.quality=this.opts.quality,this.world.resize()),this.audio.apply(),this.dirty=!0}travel(t){this.save.meters+=t}locate(t=!1){let e=this.player,i=e.x,n=e.z,r=this.floor.store(e);this.zone="mall";let a=fe(e,{x:184,z:158})<=25;r?(this.locale=[r.sign,r.ko],r.id==="10-34"&&(this.zone="cinema"),r.id==="10-58"&&(this.zone="ocean"),!this.save.visits[r.id]&&this.mode!=="rush"&&(this.save.visits[r.id]=1,this.liminal||this.audio.bell(81,.026),Object.keys(this.save.visits).length===this.meta.shops.length&&(this.toast("All 287 venues visited","good",4),this.liminal||this.audio.win()))):e.l>=6?this.locale=e.l===7?["Winter Gallery","\uACA8\uC6B8 \uAC24\uB7EC\uB9AC"]:["Escalator","\uACA8\uC6B8 \uAC24\uB7EC\uB9AC"]:e.l>=4?this.locale=e.l===5?["Convention landing","\uCEE8\uBCA4\uC158\uC13C\uD130"]:["Escalator","\uCEE8\uBCA4\uC158\uC13C\uD130"]:a||e.l?(this.zone="library",this.locale=e.l===1?["Reading gallery","\uBCC4\uB9C8\uB2F9\uB3C4\uC11C\uAD00 \uC704\uCE35"]:e.l>1?["Escalator","\uBCC4\uB9C8\uB2F9\uB3C4\uC11C\uAD00"]:["Starfield Library","\uBCC4\uB9C8\uB2F9\uB3C4\uC11C\uAD00"]):i>314&&i<362&&n>242?(this.zone="plaza",this.locale=["Live Plaza","\uB77C\uC774\uBE0C\uD50C\uB77C\uC790"]):i<35&&n<212?this.locale=["Seoul in Miniature","\uC791\uC740 \uC11C\uC6B8"]:i<120.317&&n>151.28&&n<213.079||i>34.7&&i<53&&n>213&&n<222?this.locale=["Camellia Court","\uACA8\uC6B8 \uB3D9\uBC31 \uC815\uC6D0"]:i<94&&n>205?this.locale=["Samseong entrance","\uC0BC\uC131\uC5ED"]:i>412&&n>206?this.locale=["Cinema arcade","\uBA54\uAC00\uBC15\uC2A4 \uC55E"]:i>363&&n<108?this.locale=["North arcade","\uCF54\uC5D1\uC2A4\uBAB0"]:i>219&&i<311&&n<96?this.locale=["City Airport Tower","\uB3C4\uC2EC\uACF5\uD56D\uD0C0\uC6CC"]:i<206&&n<91?this.locale=["West arcade","\uCF54\uC5D1\uC2A4\uBAB0"]:i>199&&n>215?this.locale=["South arcade","\uCF54\uC5D1\uC2A4\uBAB0"]:this.locale=["Starfield COEX Mall","\uC2A4\uD0C0\uD544\uB4DC \uCF54\uC5D1\uC2A4\uBAB0"],(r!==this.venue||t)&&(this.venue=r,this.hud.place())}canPause(){return this.ready&&!this.page&&!this.develop&&!this.cut&&!this.shutter}pause(){this.canPause()&&this.open(this.fair.active?"arcPause":"pause")}open(t){this.page!==t&&(this.fair.active&&!this.page&&(this.fair.active.release?.(),this.fair.active.pause?.()),this.input.unlock(),this.shutter=!1,ui("notice").classList.remove("show"),t==="title"||t==="results"||t==="complete"?this.stack=[]:this.stack.push(this.page),t==="album"&&(this.albumTab=this.exploring&&this.page!=="complete"?1:0),this.page=t,this.persist(),hi(this))}resume(t=!1){if(this.fair.active)return this.fair.resume();this.page="",this.stack=[],this.shutter=!1,this.hidden=!1,this.ready=!0,this.input.clear(),this.develop=null,this.celebrate=0,this.input.lock(),hi(this),this.canvas.focus({preventScroll:!0}),t&&(this.lessonsUntil=this.t+(this.mode==="rush"?4:7)),this.hud.reset(),this.locate(!0),this.player.camera(0),this.dirty=!0}back(){if(this.cut){this.endFinale();return}if(this.develop){this.advance();return}if(!this.page){this.pause();return}if(this.page==="tally")return this.fair.exit();if(this.page==="title")return;if(this.page==="results"||this.page==="complete")return this.home();let t=this.stack.pop();if(t===void 0)return this.home();if(!t)return this.resume();this.page=t,hi(this)}home(){this.persist(),this.rush.finish(),this.guide.clear(),this.journey.reset(),this.cut=0,this.mode="home",this.target=null,this.hero=0,this.input.unlock(),this.page="title",this.stack=[],hi(this)}setTarget(t){this.player.photoView=null,this.mode="hunt",this.target=t,this.time=0,this.journey.reset(),this.journey.view=t.base,this.guide.set(this.player,t.goal,t.title,"hunt"),this.hintUntil=this.t+6.5,this.player.focus=!1,this.player.targetZoom=0,this.albumTab=0}hunt(t){let e=t===void 0?Wg(this.save):Xe[t];if(!e)return this.open("album");if(this.mode==="home"||this.mode==="rush"||!!this.cut){this.rush.finish(),this.cut=0;let n=this.save.resume;t===void 0&&n&&!this.save.shots[n.i]&&Xe[n.i]&&this.floor.walk(n.x,n.z,n.l)?(this.player.teleport(n,n.yaw,n.pitch),this.seating.restore(n.seat),e=Xe[n.i]):this.player.reset()}this.setTarget(e),this.resume(!0),this.audio.sing([62,69,78])}roam(t=!1){let e=this.mode==="home"||this.mode==="rush"||this.cut,i=t!==this.liminal,n=i&&this.exploring&&!e;this.persist(),this.rush.finish(),this.target=null,this.mode=t?"liminal":"roam",this.cut=0,this.albumTab=1,n||(this.guide.clear(),this.journey.reset()),e&&this.player.jumpView(t?4:Tf(this)),this.resume(!n),this.fair.detect(),this.post.detect(),i&&this.opts.motion&&typeof ui("flashscreen").animate=="function"&&ui("flashscreen").animate([{opacity:1,background:"#050919"},{opacity:0,background:"#050919"}],{duration:t?1110:577,easing:"ease-out"})}race(t){this.persist(),this.cut=0,this.target=null,this.journey.reset(),this.rush.begin(t),this.resume(!0)}unpin(t=!1){let{view:e,faceTime:i}=this.journey;this.journey.reset(),this.journey.view=this.target?.base||null,t&&i>0&&(this.journey.view=e,this.journey.faceTime=i),this.target?this.guide.set(this.player,this.target.goal,this.target.title,"hunt"):this.guide.clear(),this.hud.reset()}travelTo(t,e){if(this.mode!=="rush"){if(!t.spot){this.toast("This viewpoint is unavailable");return}if(this.journey.reset(),e){if(this.audio.swoop(),this.flash(.32),t.view!==void 0)this.player.jumpView(t.view);else{let i=t.id==="tip"?Math.atan2(this.target.base.y-this.floor.height(t.spot.x,t.spot.z,t.spot.l)-1.65,fe(t.spot,t.look)):.018;this.player.teleport(t.spot,We(t.spot,t.look),i)}this.unpin()}else{if(!this.guide.set(this.player,t.spot,t.title,t.id==="tip"?"hunt":"pin",t)){this.toast("No route found");return}this.journey.view=t.id==="tip"?this.target?.base:t.view!==void 0?(i=>({x:i[0],y:i[1],z:i[2]}))(this.meta.views[t.view][2]):t.look?{...t.look,y:this.floor.height(t.spot.x,t.spot.z,t.spot.l)+2}:null,this.toast("Route set \xB7 "+t.title,"good")}this.hintUntil=0,this.resume()}}key(t){if(this.ready){if(this.page==="lens")return this.lens.key(t);if(t==="Escape"||t==="Backspace")return this.back();if(this.develop){(t==="Space"||t==="Enter")&&this.advance(),t==="KeyR"&&this.develop.shot&&this.retake();return}if(this.cut){(t==="Space"||t==="Enter")&&this.endFinale();return}if(!(this.post.key(t)||this.pantry.key(t)||this.studio.key(t))){if(this.page){if(this.page==="detail"&&(t==="ArrowLeft"||t==="ArrowRight"))return this.dispatch("turnPrint",t==="ArrowLeft"?"-":"+");if(t==="KeyL"&&this.page==="map")return this.directory.toggleLayer((this.directory.layer+1)%3);if(t==="KeyM"&&this.page==="map"||t==="KeyP"&&this.page==="album")return this.back();if(this.page==="title"&&(t==="ArrowLeft"||t==="ArrowRight"))return this.dispatch("scene",t==="ArrowLeft"?"-":"+");if(t==="KeyR"&&["pause","results"].includes(this.page)&&this.mode==="rush")return this.race(this.rush.index);if(t==="Enter"){if(this.page==="tour")return this.journey.touring?this.dispatch("rejoin"):this.dispatch("chapter","0");if(this.page==="arcPause")return this.back();if(this.page==="activity"||this.page==="tally")return this.fair.start();if(this.page==="arcade")return this.fair.select(0);if(this.page==="title")return this.dispatch(An(this.save)===8?"finale":"hunt");if(this.page==="pause")return this.back();if(this.page==="results")return this.race(this.rush.index);if(this.page==="courses")return this.race(0);if(this.page==="map"&&this.mode!=="rush")return this.directory.click("pin")}return}if(this.fair.active)return this.fair.active.key(t);if(t==="KeyE"&&this.fair.near)return this.dispatch("nearby");if((t==="Space"||t==="Enter")&&this.action(),t==="KeyE"&&this.directory.near)return this.directory.here();if((t==="KeyM"||t==="Tab")&&this.open("map"),t==="KeyP"&&this.mode!=="rush"&&this.open("album"),t==="KeyH"&&(this.hidden=!this.hidden,this.hidden&&ui("notice").classList.remove("show")),(t==="KeyY"||t==="Digit1"||t==="Digit3")&&(this.opts.chase=t==="KeyY"?!(this.player.photoView??this.opts.chase):t==="Digit3",this.player.photoView=null,this.player.fitting=!1,this.apply(),this.audio.click(),this.toast(this.opts.chase?"Third person \xB7 Hold focus to aim":"First person","",1.31)),t==="KeyX"&&this.seating.toggle(),t==="KeyB"&&this.mode!=="rush"&&this.kit.next(),t==="KeyZ"&&(this.player.targetZoom=0,this.player.focus=!1),t==="KeyR"&&this.exploring)return this.lens.enter();t==="KeyR"&&this.mode==="rush"&&this.race(this.rush.index),t==="KeyV"&&this.journey.canRide&&this.journey.toggle(),t==="KeyN"&&this.journey.touring&&this.journey.arriveAt(this.journey.index+1),t==="KeyG"&&(this.guide.kind==="pin"||this.journey.touring)&&this.unpin(),t==="F1"&&this.open("help")}}}dispatch(t,e){if(this.page==="lens")return this.lens.handle(t,e);if(t==="lens")return this.lens.enter();if(!sg(this,t,e,hi)&&!(this.studio.handle(t,e)||this.post.handle(t,e)||this.pantry.handle(t,e)||this.journey.bind(t,e)||this.fair.handle(t,e))){if(t==="back")return this.back();if(t==="title")return this.home();if(t==="here")return this.directory.here();if(t==="seat")return this.seating.toggle();if(t==="pause")return this.pause();if(t==="scene"){this.hero=(this.hero+(e==="-"?4:1))%5,ui("caption").innerHTML=Af(this),this.flash(.16),this.dirty=!0;return}if(t==="hunt")return this.hunt();if(t==="roam"||t==="liminal")return this.roam(t==="liminal");if(t==="race"||t==="retry")return this.race(t==="race"?+e:this.rush.index);if(t==="track")return this.hunt(+e);if(t==="tab"){this.albumTab=+e,hi(this);return}if(t==="view"){this.asCard=!1,this.detailIndex=+e,this.open("detail");return}if(t==="finale")return this.finale();if(t==="action")return this.action();if(t==="run"){this.input.run=!this.input.run;return}if(t==="buddy")return this.kit.next();if(t==="focus"){this.player.focus=!this.player.focus;return}if(t==="unpin"){this.unpin(),this.resume();return}if(t==="retake")return this.retake();if(t==="next")return this.advance();if(t==="reunion"&&this.reunionPhoto)return $s(this.reunionPhoto,"Afterglow - Eight wishes");if(t==="download"){let i=n=>n?$s(n,"Afterglow - "+(e==="current"?this.develop?.title||"Photo":e.startsWith("s")?Xe[+e.slice(1)].title:e)):this.toast("Photo unavailable");e==="current"?i(this.develop.src):fn.get(e).then(i);return}if(["map","album","settings","help","credits","courses"].includes(t))return this.open(t);if(t==="full"){try{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(()=>this.toast("Fullscreen unavailable in this window"))}catch{this.toast("Fullscreen unavailable in this window")}return}if(t==="audio"){this.opts.sound=!this.opts.sound,this.apply();let i=document.querySelector(".audioButton");i.innerHTML=Ot(this.opts.sound?"audio":"mute",19),i.title=this.opts.sound?"Mute sound":"Enable sound",i.setAttribute("aria-label",i.title);return}if(["defaults","set","quality"].includes(t)){(t==="defaults"||e==="chase")&&(this.player.photoView=null),t==="defaults"&&Object.assign(this.opts,qf),t==="set"&&(this.opts[e]=!this.opts[e]),t==="quality"&&(this.opts.quality=+e),this.apply();let i=document.querySelector(".opts").scrollTop;hi(this),document.querySelector(".opts").scrollTop=i,document.querySelector(".box").classList.remove("appear");return}this.page==="map"&&this.directory.click(t,e)}}action(){if(!(this.page||this.shutter)){if(this.develop)return this.advance();if(this.cut)return this.endFinale();if(this.rush.active){this.rush.count===0&&this.player.sprint();return}this.shutter=!0}}flash(t=.66){ui("flashscreen").animate([{opacity:t},{opacity:0}],{duration:415,easing:"ease-out"})}capture(t){this.shutter=!1;let e=this.target,i=So(this,!0);if(i&&!i.ok){let h=i.d>25?"Find the "+e.type.toLowerCase()+" \xB7 "+e.place:i.tip;this.toast(h,"",1.68),this.audio.tick(),this.hintUntil=this.t+3.5;return}let n=_f(this.canvas,[1280,1600,1920,2880][this.world.quality]),r=e?e.title:this.locale[0],a=e?e.place:this.locale[0],o=this.develop={src:n,title:r,place:a,best:!0,shot:i};this.shotTime=this.t,this.input.unlock(),this.audio.shutter(),this.flash();let l;if(e){l="s"+e.i;let h=this.save.shots[e.i];o.best=!h||h.score<=i.score,o.best&&(this.save.shots[e.i]={score:i.score,date:Date.now()}),this.save.resume=null,this.audio.sing(i.score>=900?[74,78,81,86,90]:[74,78,81],.11)}else for(l="f"+Date.now(),this.save.free.unshift({id:l,title:r,view:{...Mc(this),optics:t,liminal:this.liminal},date:new Date().toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"})});this.save.free.length>24;)fn.discard(this.save.free.pop().id);o.best&&fn.save(l,n).then(h=>{!h&&!this.albumWarning&&(this.albumWarning=!0,this.toast("Photo storage unavailable. Save your photos before leaving.","",4))}),this.persist(),this.hud.review(o)}retake(){this.develop&&(this.resume(),this.hintUntil=0)}advance(){if(!this.develop)return;let t=this.target;if(t){let e=Wg(this.save,t.i+1);if(!e)return this.finale();this.setTarget(e),this.audio.sparkle(e.i)}this.resume(),this.persist()}finale(){this.rush.finish(),this.guide.clear(),this.journey.reset(),this.target=null,this.mode="hunt",this.resume(),this.input.unlock(),this.save.curtain=!0,this.cut=.001,this.persist(),this.reunionPhoto=null,this.audio.win(),ui("play").classList.add("cut"),this.hud.print.hidden=!1,this.hud.print.innerHTML='<div class="ending"><div class="small">Starfield Library &nbsp; / &nbsp; Seoul</div><h2>Eight wishes, one sky</h2></div>'+ht("back","Skip "+Ot("next",18),"skip textBtn"),this.flash(.87)}endFinale(){this.cut=0,this.mode="roam",this.player.reset(),this.hud.reset(),this.lanterns.update(null,this.t),this.effects.update(this.t),this.albumTab=0,this.audio.sing([66,69,74]),this.open("complete")}titleShot(){let t=this.world.cam,e=this.t*.207,i=this.opts.motion*.01,n=innerWidth/innerHeight;t.fov=63+(n<1.12?10:0),this.hero===0?(t.position.set(179+Math.sin(e)*i*.64,2.037+Math.sin(e*.893)*i*.19,173+Math.sin(e*.707)*i*.51),t.rotation.set(.25+.012*i*Math.sin(e),n>1.4?.012:n>.8?-.082:-.196,0,"YXZ")):(this.world.view(Tf(this)),t.rotation.y+=Math.sin(e*.737)*i*.11,t.position.y+=Math.sin(e)*i*.14),t.updateProjectionMatrix(),this.zone=["library","ocean","cinema","plaza","millennium"][this.hero],this.lanterns.update([Xe[0],Xe[6],null,Xe[4],null][this.hero],this.t,0,!0),this.effects.update(this.t,!0)}endingShot(t){let e=this.cut;this.cut+=t;let i=this.world.cam,n=this.cut,r=VM(G(n/7.467,0,1)),a=this.opts.motion*.01,o=G((1.56-i.aspect)/1.15,0,1);i.position.set(184.02-Math.sin(r*Math.PI)*a*2.831,6.687-(1-r)*4.39*a+.28*Math.sin(n*.74)*a,172.33-Math.sin(r*Math.PI)*a*1.883),i.lookAt(184,6.627-(1-r)*2.73*a,163.86),i.fov=65.5+(1-r)*5.37*a+14*o,i.updateProjectionMatrix(),this.lanterns.gather(n,i.aspect),this.effects.update(this.t,!1,n);for(let l=0;l<8;l++){let h=.437+l*.374;e<h&&n>=h&&this.audio.bell([74,76,78,81,83,86,88,90][l],.157,0,Math.sin(l*.773)*.69)}for(let[l,h]of[[3.44,[55,62,66,71,78]],[4.98,[57,64,69,73,76]],[6.47,[62,69,74,78,81,86,90,93]],[8.66,[57,64,69,74,81,88]]])e<l&&n>=l&&(h.forEach((c,u)=>this.audio.key(c,.196,u*.136,4.334,.51*(u%3-1),this.audio.foley)),l===6.47&&this.audio.swoop());n>11.8&&this.endFinale()}update(t){let e=this.player;if(this.input.poll(),this.page||this.develop||this.cut||this.fair.active)return;this.time+=t,this.input.autoLook=this.input.down.has("KeyQ")||!!(this.input.padKeys[4]&&this.mode!=="rush"),this.journey.prepare(this.input);let i=this.journey.strolling;!this.rush.active||!this.rush.count?e.update(this.input,t):e.camera(t),i||this.guide.update(e,t),this.rush.active&&this.rush.update(t),!this.page&&(this.locate(),this.fair.detect(),this.post.detect(),this.pantry.detect(),this.studio.detect(),this.seating.detect(),this.directory.detect(),this.guide.kind==="pin"&&this.guide.meters<(i?.052:1.93)&&this.guide.dest.l===e.l&&(this.toast("Arrived \xB7 "+this.guide.title,"good",2.91),this.liminal||this.audio.sing([78,81,86]),this.unpin(i)),this.t-this.lastSaved>8&&this.persist())}frame(t){if(this.lost||document.hidden)return;let e=G((t-this.prev)*.001,1e-5,.15);if(this.prev===0&&(e=.016),this.prev!==0&&!this.dirty&&!this.shutter&&this.page&&!this.qaMode&&e<(this.page==="wardrobe"||this.post.closeup||this.pantry.taking?.012:this.page==="title"?.023:this.page==="pantry"?this.pantry.shelf.focus>=0?.016:.035:.066))return;if(this.prev=t,this.dirty=!1,this.t+=e,this.update(e),this.audio.rooms?.update(this),this.page==="lens"){this.lens.render(e),this.audio.update(this.mode,this.page,this.zone,this.t,e);return}if(this.page==="wardrobe"){this.studio.draw(e),this.audio.update(this.mode,this.page,this.zone,this.t,e);return}if(this.post.update(e),this.pantry.showing&&this.pantry.draw(e),this.post.closeup||this.pantry.showing){this.audio.update(this.mode,this.page,this.zone,this.t,e);return}let i=this.mode==="home";if(this.fair.active)this.fair.draw(e);else if(i)this.titleShot();else if(this.cut)this.endingShot(e);else{let r=this.shutter||this.hidden;this.save.curtain&&this.mode==="roam"&&this.zone==="library"?this.lanterns.gather(this.t,1.6,!0):this.lanterns.update(this.target,this.time,this.develop?this.t-this.shotTime:0,r),this.rush.draw(this.t),this.effects.update(this.t),this.shutter&&(this.effects.trail.visible=this.effects.lights.o.visible=!1)}if(this.fair.active||this.fair.draw(e),!this.cut&&(!this.fair.active||this.fair.choice!==1)&&this.audio.update(this.mode,this.page,this.zone,this.t,e),this.fair.active?.booth)return;this.kit.update(e);let n=this.cut>=8.251&&!this.reunionPhoto;this.world.draw(this.t,0,this.shutter||n),n&&(this.reunionPhoto=_f(this.canvas,this.world.quality===3?2880:1920)),this.shutter&&this.capture(),!i&&!this.fair.active&&this.hud.update()}};function ha(s,t=45){s&&(ui("status").textContent=s);let e=document.querySelector(".loadingTrack");e.setAttribute("aria-valuenow",t),e.firstElementChild.style.width=t+"%"}var uu=()=>new Promise(s=>requestAnimationFrame(()=>requestAnimationFrame(s)));async function WM(){let s=new URLSearchParams(location.search),t=xf("settings",{...qf});if(s.has("quality")&&(t.quality=G(+s.get("quality")|0,0,3)),(!Number.isInteger(t.quality)||t.quality<0||t.quality>3)&&(t.quality=qf.quality),location.protocol==="file:")throw Error("Serve the web folder with a local static server and open its address in a browser.");ha("Opening the atrium\u2026",8);let e=await A0(ha);ha("Arranging the shelves\u2026",63),await uu();let i=new Yf(e,t,s);ha("Setting the scene\u2026",73),await uu();let n=i.world.prepare(ha);i.floor.prepare(),await Promise.all([n,i.directory.prepare()]),await uu(),s.has("qa")?(i.world.view(0),i.world.draw(0),ui("menu").hidden=ui("loading").hidden=ui("play").hidden=!0,i.ready=!0):(hi(i),i.frame(performance.now()),ha("Welcome to Seoul",100),await uu(),ui("loading").classList.add("done"),setTimeout(()=>ui("loading").hidden=!0,506),i.ready=!0,requestAnimationFrame(function r(a){i.frame(a),requestAnimationFrame(r)})),i.qaMode&&(window.qa={g:i,assets:e,world:i.world,lanterns:i.lanterns,spirits:Xe,floor:i.floor,rateShot:So})}WM().catch(s=>{console.error(s),ui("status").textContent=s?.message||"Could not load the mall. Check that the game files are together.",document.querySelector(".loadingTrack").hidden=!0;let t=document.createElement("button");t.className="gold",t.textContent="Try again",t.onclick=()=>location.reload(),ui("loading").append(t)});})();
