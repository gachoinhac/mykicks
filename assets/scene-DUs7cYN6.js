var Ef=Object.defineProperty;var Af=(s,e,t)=>e in s?Ef(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var F=(s,e,t)=>Af(s,typeof e!="symbol"?e+"":e,t);import{f as Ln,a as xs,c as Ti,b as Yu,d as Ku,e as Rf}from"./main-CS5qni2Z.js";import"./index-CtA1sOy_.js";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nc="174",Cf=0,jc=1,Pf=2,ju=1,$u=2,Kn=3,Cn=0,Pt=1,Ot=2,_i=0,Ss=1,$c=2,Zc=3,Jc=4,ic=5,zi=100,Lf=101,If=102,Df=103,Nf=104,Zu=200,rl=201,Uf=202,Ff=203,Co=204,gr=205,Of=206,Bf=207,zf=208,kf=209,Hf=210,Gf=211,Vf=212,Wf=213,Xf=214,ol=0,al=1,ll=2,As=3,cl=4,hl=5,ul=6,dl=7,sc=0,qf=1,Yf=2,xi=0,Kf=1,jf=2,$f=3,Ju=4,Zf=5,Jf=6,Qf=7,Qc="attached",e0="detached",Qu=300,Rs=301,Cs=302,fl=303,pl=304,Xo=306,In=1e3,mi=1001,Po=1002,Vt=1003,ed=1004,rr=1005,on=1006,yo=1007,Jn=1008,ii=1009,td=1010,nd=1011,_r=1012,rc=1013,Gi=1014,An=1015,Tr=1016,oc=1017,ac=1018,Ps=1020,id=35902,sd=1021,rd=1022,mn=1023,od=1024,ad=1025,bs=1026,Ls=1027,qo=1028,lc=1029,ld=1030,cc=1031,hc=1033,Mo=33776,So=33777,bo=33778,wo=33779,ml=35840,gl=35841,_l=35842,xl=35843,vl=36196,yl=37492,Ml=37496,Sl=37808,bl=37809,wl=37810,Tl=37811,El=37812,Al=37813,Rl=37814,Cl=37815,Pl=37816,Ll=37817,Il=37818,Dl=37819,Nl=37820,Ul=37821,To=36492,Fl=36494,Ol=36495,cd=36283,Bl=36284,zl=36285,kl=36286,xr=2300,vr=2301,ra=2302,eh=2400,th=2401,nh=2402,t0=2500,n0=0,hd=1,Hl=2,i0=3200,Yo=3201,Ko=0,s0=1,pi="",xt="srgb",Bt="srgb-linear",Lo="linear",mt="srgb",ji=7680,ih=519,r0=512,o0=513,a0=514,ud=515,l0=516,c0=517,h0=518,u0=519,Gl=35044,sh=35048,rh="300 es",Qn=2e3,Io=2001;class Bs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let oh=1234567;const ar=Math.PI/180,Is=180/Math.PI;function Rn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[s&255]+kt[s>>8&255]+kt[s>>16&255]+kt[s>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function qe(s,e,t){return Math.max(e,Math.min(t,s))}function uc(s,e){return(s%e+e)%e}function d0(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function f0(s,e,t){return s!==e?(t-s)/(e-s):0}function lr(s,e,t){return(1-t)*s+t*e}function p0(s,e,t,n){return lr(s,e,1-Math.exp(-t*n))}function m0(s,e=1){return e-Math.abs(uc(s,e*2)-e)}function g0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function _0(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function x0(s,e){return s+Math.floor(Math.random()*(e-s+1))}function v0(s,e){return s+Math.random()*(e-s)}function y0(s){return s*(.5-Math.random())}function M0(s){s!==void 0&&(oh=s);let e=oh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function S0(s){return s*ar}function b0(s){return s*Is}function w0(s){return(s&s-1)===0&&s!==0}function T0(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function E0(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function A0(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),_=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*d,a*c);break;case"YZY":s.set(l*d,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*d,a*u,a*c);break;case"XZX":s.set(a*u,l*_,l*f,a*c);break;case"YXY":s.set(l*f,a*u,l*_,a*c);break;case"ZYZ":s.set(l*_,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function En(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ft(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const K={DEG2RAD:ar,RAD2DEG:Is,generateUUID:Rn,clamp:qe,euclideanModulo:uc,mapLinear:d0,inverseLerp:f0,lerp:lr,damp:p0,pingpong:m0,smoothstep:g0,smootherstep:_0,randInt:x0,randFloat:v0,randFloatSpread:y0,seededRandom:M0,degToRad:S0,radToDeg:b0,isPowerOfTwo:w0,ceilPowerOfTwo:T0,floorPowerOfTwo:E0,setQuaternionFromProperEuler:A0,normalize:ft,denormalize:En};class ie{constructor(e=0,t=0){ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ke{constructor(e,t,n,i,r,o,a,l,c){ke.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],_=n[8],g=i[0],m=i[3],p=i[6],x=i[1],M=i[4],v=i[7],w=i[2],b=i[5],E=i[8];return r[0]=o*g+a*x+l*w,r[3]=o*m+a*M+l*b,r[6]=o*p+a*v+l*E,r[1]=c*g+u*x+h*w,r[4]=c*m+u*M+h*b,r[7]=c*p+u*v+h*E,r[2]=d*g+f*x+_*w,r[5]=d*m+f*M+_*b,r[8]=d*p+f*v+_*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,_=t*h+n*d+i*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=h*g,e[1]=(i*c-u*n)*g,e[2]=(a*n-i*o)*g,e[3]=d*g,e[4]=(u*t-i*l)*g,e[5]=(i*r-a*t)*g,e[6]=f*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(oa.makeScale(e,t)),this}rotate(e){return this.premultiply(oa.makeRotation(-e)),this}translate(e,t){return this.premultiply(oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const oa=new ke;function dd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function yr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function R0(){const s=yr("canvas");return s.style.display="block",s}const ah={};function Fi(s){s in ah||(ah[s]=!0,console.warn(s))}function C0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function P0(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function L0(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const lh=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function I0(){const s={enabled:!0,workingColorSpace:Bt,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===mt&&(i.r=ni(i.r),i.g=ni(i.g),i.b=ni(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===mt&&(i.r=ws(i.r),i.g=ws(i.g),i.b=ws(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===pi?Lo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Bt]:{primaries:e,whitePoint:n,transfer:Lo,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:e,whitePoint:n,transfer:mt,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}}),s}const tt=I0();function ni(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ws(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let $i;class D0{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{$i===void 0&&($i=yr("canvas")),$i.width=e.width,$i.height=e.height;const n=$i.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=$i}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=yr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ni(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ni(t[n]/255)*255):t[n]=ni(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let N0=0;class dc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:N0++}),this.uuid=Rn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(aa(i[o].image)):r.push(aa(i[o]))}else r=aa(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function aa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?D0.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let U0=0;class Ct extends Bs{constructor(e=Ct.DEFAULT_IMAGE,t=Ct.DEFAULT_MAPPING,n=mi,i=mi,r=on,o=Jn,a=mn,l=ii,c=Ct.DEFAULT_ANISOTROPY,u=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U0++}),this.uuid=Rn(),this.name="",this.source=new dc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case In:e.x=e.x-Math.floor(e.x);break;case mi:e.x=e.x<0?0:1;break;case Po:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case In:e.y=e.y-Math.floor(e.y);break;case mi:e.y=e.y<0?0:1;break;case Po:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ct.DEFAULT_IMAGE=null;Ct.DEFAULT_MAPPING=Qu;Ct.DEFAULT_ANISOTROPY=1;class $e{constructor(e=0,t=0,n=0,i=1){$e.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],_=l[9],g=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+g)<.1&&Math.abs(_+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,v=(f+1)/2,w=(p+1)/2,b=(u+d)/4,E=(h+g)/4,C=(_+m)/4;return M>v&&M>w?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=b/n,r=E/n):v>w?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=b/i,r=C/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=E/r,i=C/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-_)*(m-_)+(h-g)*(h-g)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(m-_)/x,this.y=(h-g)/x,this.z=(d-u)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this.w=qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this.w=qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class F0 extends Bs{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new $e(0,0,e,t),this.scissorTest=!1,this.viewport=new $e(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ct(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new dc(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class yi extends F0{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class fd extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class O0 extends Ct{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class si{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3];const d=r[o+0],f=r[o+1],_=r[o+2],g=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=_,e[t+3]=g;return}if(h!==g||l!==d||c!==f||u!==_){let m=1-a;const p=l*d+c*f+u*_+h*g,x=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){const w=Math.sqrt(M),b=Math.atan2(w,p*x);m=Math.sin(m*b)/w,a=Math.sin(a*b)/w}const v=a*x;if(l=l*m+d*v,c=c*m+f*v,u=u*m+_*v,h=h*m+g*v,m===1-a){const w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],d=r[o+1],f=r[o+2],_=r[o+3];return e[t]=a*_+u*h+l*f-c*d,e[t+1]=l*_+u*d+c*h-a*f,e[t+2]=c*_+u*f+a*d-l*h,e[t+3]=u*_-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),d=l(n/2),f=l(i/2),_=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"YXZ":this._x=d*u*h+c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"ZXY":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h-d*f*_;break;case"ZYX":this._x=d*u*h-c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h+d*f*_;break;case"YZX":this._x=d*u*h+c*f*_,this._y=c*f*h+d*u*_,this._z=c*u*_-d*f*h,this._w=c*u*h-d*f*_;break;case"XZY":this._x=d*u*h-c*f*_,this._y=c*f*h-d*u*_,this._z=c*u*_+d*f*h,this._w=c*u*h+d*f*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hh.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=qe(this.x,e.x,t.x),this.y=qe(this.y,e.y,t.y),this.z=qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=qe(this.x,e,t),this.y=qe(this.y,e,t),this.z=qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return la.copy(this).projectOnVector(e),this.sub(la)}reflect(e){return this.sub(la.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const la=new L,hh=new si;class ri{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mn):Mn.fromBufferAttribute(r,o),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dr.copy(n.boundingBox)),Dr.applyMatrix4(e.matrixWorld),this.union(Dr)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),Nr.subVectors(this.max,Xs),Zi.subVectors(e.a,Xs),Ji.subVectors(e.b,Xs),Qi.subVectors(e.c,Xs),oi.subVectors(Ji,Zi),ai.subVectors(Qi,Ji),Ei.subVectors(Zi,Qi);let t=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-Ei.z,Ei.y,oi.z,0,-oi.x,ai.z,0,-ai.x,Ei.z,0,-Ei.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-Ei.y,Ei.x,0];return!ca(t,Zi,Ji,Qi,Nr)||(t=[1,0,0,0,1,0,0,0,1],!ca(t,Zi,Ji,Qi,Nr))?!1:(Ur.crossVectors(oi,ai),t=[Ur.x,Ur.y,Ur.z],ca(t,Zi,Ji,Qi,Nr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Hn=[new L,new L,new L,new L,new L,new L,new L,new L],Mn=new L,Dr=new ri,Zi=new L,Ji=new L,Qi=new L,oi=new L,ai=new L,Ei=new L,Xs=new L,Nr=new L,Ur=new L,Ai=new L;function ca(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ai.fromArray(s,r);const a=i.x*Math.abs(Ai.x)+i.y*Math.abs(Ai.y)+i.z*Math.abs(Ai.z),l=e.dot(Ai),c=t.dot(Ai),u=n.dot(Ai);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const B0=new ri,qs=new L,ha=new L;class xn{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):B0.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qs.subVectors(e,this.center);const t=qs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(qs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qs.copy(e.center).add(ha)),this.expandByPoint(qs.copy(e.center).sub(ha))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Gn=new L,ua=new L,Fr=new L,li=new L,da=new L,Or=new L,fa=new L;class jo{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Gn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gn.copy(this.origin).addScaledVector(this.direction,t),Gn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ua.copy(e).add(t).multiplyScalar(.5),Fr.copy(t).sub(e).normalize(),li.copy(this.origin).sub(ua);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Fr),a=li.dot(this.direction),l=-li.dot(Fr),c=li.lengthSq(),u=Math.abs(1-o*o);let h,d,f,_;if(u>0)if(h=o*l-a,d=o*a-l,_=r*u,h>=0)if(d>=-_)if(d<=_){const g=1/u;h*=g,d*=g,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-_?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=_?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(ua).addScaledVector(Fr,d),f}intersectSphere(e,t){Gn.subVectors(e.center,this.origin);const n=Gn.dot(this.direction),i=Gn.dot(Gn)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Gn)!==null}intersectTriangle(e,t,n,i,r){da.subVectors(t,e),Or.subVectors(n,e),fa.crossVectors(da,Or);let o=this.direction.dot(fa),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;li.subVectors(this.origin,e);const l=a*this.direction.dot(Or.crossVectors(li,Or));if(l<0)return null;const c=a*this.direction.dot(da.cross(li));if(c<0||l+c>o)return null;const u=-a*li.dot(fa);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ce{constructor(e,t,n,i,r,o,a,l,c,u,h,d,f,_,g,m){Ce.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,d,f,_,g,m)}set(e,t,n,i,r,o,a,l,c,u,h,d,f,_,g,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=_,p[11]=g,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ce().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/es.setFromMatrixColumn(e,0).length(),r=1/es.setFromMatrixColumn(e,1).length(),o=1/es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){const d=o*u,f=o*h,_=a*u,g=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+_*c,t[5]=d-g*c,t[9]=-a*l,t[2]=g-d*c,t[6]=_+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,_=c*u,g=c*h;t[0]=d+g*a,t[4]=_*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-_,t[6]=g+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,_=c*u,g=c*h;t[0]=d-g*a,t[4]=-o*h,t[8]=_+f*a,t[1]=f+_*a,t[5]=o*u,t[9]=g-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,f=o*h,_=a*u,g=a*h;t[0]=l*u,t[4]=_*c-f,t[8]=d*c+g,t[1]=l*h,t[5]=g*c+d,t[9]=f*c-_,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=g-d*h,t[8]=_*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+_,t[10]=d-g*h}else if(e.order==="XZY"){const d=o*l,f=o*c,_=a*l,g=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+g,t[5]=o*u,t[9]=f*h-_,t[2]=_*h-f,t[6]=a*u,t[10]=g*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(z0,e,k0)}lookAt(e,t,n){const i=this.elements;return sn.subVectors(e,t),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ci.crossVectors(n,sn),ci.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ci.crossVectors(n,sn)),ci.normalize(),Br.crossVectors(sn,ci),i[0]=ci.x,i[4]=Br.x,i[8]=sn.x,i[1]=ci.y,i[5]=Br.y,i[9]=sn.y,i[2]=ci.z,i[6]=Br.z,i[10]=sn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],_=n[2],g=n[6],m=n[10],p=n[14],x=n[3],M=n[7],v=n[11],w=n[15],b=i[0],E=i[4],C=i[8],S=i[12],y=i[1],R=i[5],N=i[9],I=i[13],U=i[2],H=i[6],V=i[10],Z=i[14],k=i[3],te=i[7],le=i[11],pe=i[15];return r[0]=o*b+a*y+l*U+c*k,r[4]=o*E+a*R+l*H+c*te,r[8]=o*C+a*N+l*V+c*le,r[12]=o*S+a*I+l*Z+c*pe,r[1]=u*b+h*y+d*U+f*k,r[5]=u*E+h*R+d*H+f*te,r[9]=u*C+h*N+d*V+f*le,r[13]=u*S+h*I+d*Z+f*pe,r[2]=_*b+g*y+m*U+p*k,r[6]=_*E+g*R+m*H+p*te,r[10]=_*C+g*N+m*V+p*le,r[14]=_*S+g*I+m*Z+p*pe,r[3]=x*b+M*y+v*U+w*k,r[7]=x*E+M*R+v*H+w*te,r[11]=x*C+M*N+v*V+w*le,r[15]=x*S+M*I+v*Z+w*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],_=e[3],g=e[7],m=e[11],p=e[15];return _*(+r*l*h-i*c*h-r*a*d+n*c*d+i*a*f-n*l*f)+g*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*u-r*l*u)+m*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-i*a*u-t*l*h+t*a*d+i*o*h-n*o*d+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],_=e[12],g=e[13],m=e[14],p=e[15],x=h*m*c-g*d*c+g*l*f-a*m*f-h*l*p+a*d*p,M=_*d*c-u*m*c-_*l*f+o*m*f+u*l*p-o*d*p,v=u*g*c-_*h*c+_*a*f-o*g*f-u*a*p+o*h*p,w=_*h*l-u*g*l-_*a*d+o*g*d+u*a*m-o*h*m,b=t*x+n*M+i*v+r*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/b;return e[0]=x*E,e[1]=(g*d*r-h*m*r-g*i*f+n*m*f+h*i*p-n*d*p)*E,e[2]=(a*m*r-g*l*r+g*i*c-n*m*c-a*i*p+n*l*p)*E,e[3]=(h*l*r-a*d*r-h*i*c+n*d*c+a*i*f-n*l*f)*E,e[4]=M*E,e[5]=(u*m*r-_*d*r+_*i*f-t*m*f-u*i*p+t*d*p)*E,e[6]=(_*l*r-o*m*r-_*i*c+t*m*c+o*i*p-t*l*p)*E,e[7]=(o*d*r-u*l*r+u*i*c-t*d*c-o*i*f+t*l*f)*E,e[8]=v*E,e[9]=(_*h*r-u*g*r-_*n*f+t*g*f+u*n*p-t*h*p)*E,e[10]=(o*g*r-_*a*r+_*n*c-t*g*c-o*n*p+t*a*p)*E,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*E,e[12]=w*E,e[13]=(u*g*i-_*h*i+_*n*d-t*g*d-u*n*m+t*h*m)*E,e[14]=(_*a*i-o*g*i-_*n*l+t*g*l+o*n*m-t*a*m)*E,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*d+t*a*d)*E,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,_=r*h,g=o*u,m=o*h,p=a*h,x=l*c,M=l*u,v=l*h,w=n.x,b=n.y,E=n.z;return i[0]=(1-(g+p))*w,i[1]=(f+v)*w,i[2]=(_-M)*w,i[3]=0,i[4]=(f-v)*b,i[5]=(1-(d+p))*b,i[6]=(m+x)*b,i[7]=0,i[8]=(_+M)*E,i[9]=(m-x)*E,i[10]=(1-(d+g))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=es.set(i[0],i[1],i[2]).length();const o=es.set(i[4],i[5],i[6]).length(),a=es.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],Sn.copy(this);const c=1/r,u=1/o,h=1/a;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=u,Sn.elements[5]*=u,Sn.elements[6]*=u,Sn.elements[8]*=h,Sn.elements[9]*=h,Sn.elements[10]*=h,t.setFromRotationMatrix(Sn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Qn){const l=this.elements,c=2*r/(t-e),u=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i);let f,_;if(a===Qn)f=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Io)f=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Qn){const l=this.elements,c=1/(t-e),u=1/(n-i),h=1/(o-r),d=(t+e)*c,f=(n+i)*u;let _,g;if(a===Qn)_=(o+r)*h,g=-2*h;else if(a===Io)_=r*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const es=new L,Sn=new Ce,z0=new L(0,0,0),k0=new L(1,1,1),ci=new L,Br=new L,sn=new L,uh=new Ce,dh=new si;class _n{constructor(e=0,t=0,n=0,i=_n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dh.setFromEuler(this),this.setFromQuaternion(dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_n.DEFAULT_ORDER="XYZ";class pd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let H0=0;const fh=new L,ts=new si,Vn=new Ce,zr=new L,Ys=new L,G0=new L,V0=new si,ph=new L(1,0,0),mh=new L(0,1,0),gh=new L(0,0,1),_h={type:"added"},W0={type:"removed"},ns={type:"childadded",child:null},pa={type:"childremoved",child:null};class ut extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ut.DEFAULT_UP.clone();const e=new L,t=new _n,n=new si,i=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ce},normalMatrix:{value:new ke}}),this.matrix=new Ce,this.matrixWorld=new Ce,this.matrixAutoUpdate=ut.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.multiply(ts),this}rotateOnWorldAxis(e,t){return ts.setFromAxisAngle(e,t),this.quaternion.premultiply(ts),this}rotateX(e){return this.rotateOnAxis(ph,e)}rotateY(e){return this.rotateOnAxis(mh,e)}rotateZ(e){return this.rotateOnAxis(gh,e)}translateOnAxis(e,t){return fh.copy(e).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ph,e)}translateY(e){return this.translateOnAxis(mh,e)}translateZ(e){return this.translateOnAxis(gh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?zr.copy(e):zr.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Ys,zr,this.up):Vn.lookAt(zr,Ys,this.up),this.quaternion.setFromRotationMatrix(Vn),i&&(Vn.extractRotation(i.matrixWorld),ts.setFromRotationMatrix(Vn),this.quaternion.premultiply(ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_h),ns.child=e,this.dispatchEvent(ns),ns.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(W0),pa.child=e,this.dispatchEvent(pa),pa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_h),ns.child=e,this.dispatchEvent(ns),ns.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,e,G0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,V0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),_=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}ut.DEFAULT_UP=new L(0,1,0);ut.DEFAULT_MATRIX_AUTO_UPDATE=!0;ut.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new L,Wn=new L,ma=new L,Xn=new L,is=new L,ss=new L,xh=new L,ga=new L,_a=new L,xa=new L,va=new $e,ya=new $e,Ma=new $e;class fn{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),bn.subVectors(e,t),i.cross(bn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){bn.subVectors(i,t),Wn.subVectors(n,t),ma.subVectors(e,t);const o=bn.dot(bn),a=bn.dot(Wn),l=bn.dot(ma),c=Wn.dot(Wn),u=Wn.dot(ma),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(c*l-a*u)*d,_=(o*u-a*l)*d;return r.set(1-f-_,_,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Xn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xn.x),l.addScaledVector(o,Xn.y),l.addScaledVector(a,Xn.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return va.setScalar(0),ya.setScalar(0),Ma.setScalar(0),va.fromBufferAttribute(e,t),ya.fromBufferAttribute(e,n),Ma.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(va,r.x),o.addScaledVector(ya,r.y),o.addScaledVector(Ma,r.z),o}static isFrontFacing(e,t,n,i){return bn.subVectors(n,t),Wn.subVectors(e,t),bn.cross(Wn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Wn.subVectors(this.a,this.b),bn.cross(Wn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return fn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return fn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return fn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;is.subVectors(i,n),ss.subVectors(r,n),ga.subVectors(e,n);const l=is.dot(ga),c=ss.dot(ga);if(l<=0&&c<=0)return t.copy(n);_a.subVectors(e,i);const u=is.dot(_a),h=ss.dot(_a);if(u>=0&&h<=u)return t.copy(i);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(is,o);xa.subVectors(e,r);const f=is.dot(xa),_=ss.dot(xa);if(_>=0&&f<=_)return t.copy(r);const g=f*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),t.copy(n).addScaledVector(ss,a);const m=u*_-f*h;if(m<=0&&h-u>=0&&f-_>=0)return xh.subVectors(r,i),a=(h-u)/(h-u+(f-_)),t.copy(i).addScaledVector(xh,a);const p=1/(m+g+d);return o=g*p,a=d*p,t.copy(n).addScaledVector(is,o).addScaledVector(ss,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},kr={h:0,s:0,l:0};function Sa(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class se{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=tt.workingColorSpace){if(e=uc(e,1),t=qe(t,0,1),n=qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Sa(o,r,e+1/3),this.g=Sa(o,r,e),this.b=Sa(o,r,e-1/3)}return tt.toWorkingColorSpace(this,i),this}setStyle(e,t=xt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){const n=md[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=ws(e.r),this.g=ws(e.g),this.b=ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return tt.fromWorkingColorSpace(Ht.copy(this),e),Math.round(qe(Ht.r*255,0,255))*65536+Math.round(qe(Ht.g*255,0,255))*256+Math.round(qe(Ht.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(Ht.copy(this),t);const n=Ht.r,i=Ht.g,r=Ht.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=xt){tt.fromWorkingColorSpace(Ht.copy(this),e);const t=Ht.r,n=Ht.g,i=Ht.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(hi),this.setHSL(hi.h+e,hi.s+t,hi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(hi),e.getHSL(kr);const n=lr(hi.h,kr.h,t),i=lr(hi.s,kr.s,t),r=lr(hi.l,kr.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ht=new se;se.NAMES=md;let X0=0;class ln extends Bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:X0++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=Ss,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Co,this.blendDst=gr,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ji,this.stencilZFail=ji,this.stencilZPass=ji,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ss&&(n.blending=this.blending),this.side!==Cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Co&&(n.blendSrc=this.blendSrc),this.blendDst!==gr&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ih&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ji&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ji&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ji&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Rt extends ln{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new L,Hr=new ie;let q0=0;class Lt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:q0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Gl,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Hr.fromBufferAttribute(this,t),Hr.applyMatrix3(e),this.setXY(t,Hr.x,Hr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=En(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=En(t,this.array)),t}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=En(t,this.array)),t}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=En(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=En(t,this.array)),t}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gl&&(e.usage=this.usage),e}}class Do extends Lt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class gd extends Lt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class De extends Lt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Y0=0;const un=new Ce,ba=new ut,rs=new L,rn=new ri,Ks=new ri,Ut=new L;class rt extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y0++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(dd(e)?gd:Do)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return ba.lookAt(e),ba.updateMatrix(),this.applyMatrix4(ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new De(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ri);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(rn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Ks.setFromBufferAttribute(a),this.morphTargetsRelative?(Ut.addVectors(rn.min,Ks.min),rn.expandByPoint(Ut),Ut.addVectors(rn.max,Ks.max),rn.expandByPoint(Ut)):(rn.expandByPoint(Ks.min),rn.expandByPoint(Ks.max))}rn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Ut.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Ut));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ut.fromBufferAttribute(a,c),l&&(rs.fromBufferAttribute(e,c),Ut.add(rs)),i=Math.max(i,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Lt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new L,l[C]=new L;const c=new L,u=new L,h=new L,d=new ie,f=new ie,_=new ie,g=new L,m=new L;function p(C,S,y){c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,y),d.fromBufferAttribute(r,C),f.fromBufferAttribute(r,S),_.fromBufferAttribute(r,y),u.sub(c),h.sub(c),f.sub(d),_.sub(d);const R=1/(f.x*_.y-_.x*f.y);isFinite(R)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(h,-f.y).multiplyScalar(R),m.copy(h).multiplyScalar(f.x).addScaledVector(u,-_.x).multiplyScalar(R),a[C].add(g),a[S].add(g),a[y].add(g),l[C].add(m),l[S].add(m),l[y].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let C=0,S=x.length;C<S;++C){const y=x[C],R=y.start,N=y.count;for(let I=R,U=R+N;I<U;I+=3)p(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const M=new L,v=new L,w=new L,b=new L;function E(C){w.fromBufferAttribute(i,C),b.copy(w);const S=a[C];M.copy(S),M.sub(w.multiplyScalar(w.dot(S))).normalize(),v.crossVectors(b,S);const R=v.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,R)}for(let C=0,S=x.length;C<S;++C){const y=x[C],R=y.start,N=y.count;for(let I=R,U=R+N;I<U;I+=3)E(e.getX(I+0)),E(e.getX(I+1)),E(e.getX(I+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Lt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new L,r=new L,o=new L,a=new L,l=new L,c=new L,u=new L,h=new L;if(e)for(let d=0,f=e.count;d<f;d+=3){const _=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,_),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,_=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?f=l[g]*a.data.stride+a.offset:f=l[g]*u;for(let p=0;p<u;p++)d[_++]=c[f++]}return new Lt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new rt,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const r=e.morphAttributes;for(const c in r){const u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vh=new Ce,Ri=new jo,Gr=new xn,yh=new L,Vr=new L,Wr=new L,Xr=new L,wa=new L,qr=new L,Mh=new L,Yr=new L;class Ze extends ut{constructor(e=new rt,t=new Rt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){qr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(wa.fromBufferAttribute(h,e),o?qr.addScaledVector(wa,u):qr.addScaledVector(wa.sub(t),u))}t.add(qr)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(r),Ri.copy(e.ray).recast(e.near),!(Gr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Gr,yh)===null||Ri.origin.distanceToSquared(yh)>(e.far-e.near)**2))&&(vh.copy(r).invert(),Ri.copy(e.ray).applyMatrix4(vh),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ri)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const m=d[_],p=o[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,w=M;v<w;v+=3){const b=a.getX(v),E=a.getX(v+1),C=a.getX(v+2);i=Kr(this,p,e,n,c,u,h,b,E,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const _=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){const x=a.getX(m),M=a.getX(m+1),v=a.getX(m+2);i=Kr(this,o,e,n,c,u,h,x,M,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=d.length;_<g;_++){const m=d[_],p=o[m.materialIndex],x=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=x,w=M;v<w;v+=3){const b=v,E=v+1,C=v+2;i=Kr(this,p,e,n,c,u,h,b,E,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{const _=Math.max(0,f.start),g=Math.min(l.count,f.start+f.count);for(let m=_,p=g;m<p;m+=3){const x=m,M=m+1,v=m+2;i=Kr(this,o,e,n,c,u,h,x,M,v),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}}function K0(s,e,t,n,i,r,o,a){let l;if(e.side===Pt?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Cn,a),l===null)return null;Yr.copy(a),Yr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Yr);return c<t.near||c>t.far?null:{distance:c,point:Yr.clone(),object:s}}function Kr(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Vr),s.getVertexPosition(l,Wr),s.getVertexPosition(c,Xr);const u=K0(s,e,t,n,Vr,Wr,Xr,Mh);if(u){const h=new L;fn.getBarycoord(Mh,Vr,Wr,Xr,h),i&&(u.uv=fn.getInterpolatedAttribute(i,a,l,c,h,new ie)),r&&(u.uv1=fn.getInterpolatedAttribute(r,a,l,c,h,new ie)),o&&(u.normal=fn.getInterpolatedAttribute(o,a,l,c,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new L,materialIndex:0};fn.getNormal(Vr,Wr,Xr,d.normal),u.face=d,u.barycoord=h}return u}class Un extends rt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;_("z","y","x",-1,-1,n,t,e,o,r,0),_("z","y","x",1,-1,n,t,-e,o,r,1),_("x","z","y",1,1,e,n,t,i,o,2),_("x","z","y",1,-1,e,n,-t,i,o,3),_("x","y","z",1,-1,e,t,n,i,r,4),_("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(u,3)),this.setAttribute("uv",new De(h,2));function _(g,m,p,x,M,v,w,b,E,C,S){const y=v/E,R=w/C,N=v/2,I=w/2,U=b/2,H=E+1,V=C+1;let Z=0,k=0;const te=new L;for(let le=0;le<V;le++){const pe=le*R-I;for(let Pe=0;Pe<H;Pe++){const He=Pe*y-N;te[g]=He*x,te[m]=pe*M,te[p]=U,c.push(te.x,te.y,te.z),te[g]=0,te[m]=0,te[p]=b>0?1:-1,u.push(te.x,te.y,te.z),h.push(Pe/E),h.push(1-le/C),Z+=1}}for(let le=0;le<C;le++)for(let pe=0;pe<E;pe++){const Pe=d+pe+H*le,He=d+pe+H*(le+1),Y=d+(pe+1)+H*(le+1),ce=d+(pe+1)+H*le;l.push(Pe,He,ce),l.push(He,Y,ce),k+=6}a.addGroup(f,k,S),f+=k,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Un(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ds(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function qt(s){const e={};for(let t=0;t<s.length;t++){const n=Ds(s[t]);for(const i in n)e[i]=n[i]}return e}function j0(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function _d(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}const $0={clone:Ds,merge:qt};var Z0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qt extends ln{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z0,this.fragmentShader=J0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=j0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class xd extends ut{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ce,this.projectionMatrix=new Ce,this.projectionMatrixInverse=new Ce,this.coordinateSystem=Qn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ui=new L,Sh=new ie,bh=new ie;class Yt extends xd{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Is*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ui.x,ui.y).multiplyScalar(-e/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-e/ui.z)}getViewSize(e,t){return this.getViewBounds(e,Sh,bh),t.subVectors(bh,Sh)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ar*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const os=-90,as=1;class Q0 extends ut{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Yt(os,as,e,t);i.layers=this.layers,this.add(i);const r=new Yt(os,as,e,t);r.layers=this.layers,this.add(r);const o=new Yt(os,as,e,t);o.layers=this.layers,this.add(o);const a=new Yt(os,as,e,t);a.layers=this.layers,this.add(a);const l=new Yt(os,as,e,t);l.layers=this.layers,this.add(l);const c=new Yt(os,as,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(const c of t)this.remove(c);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Io)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class vd extends Ct{constructor(e,t,n,i,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Rs,super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ep extends yi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new vd(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:on}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Un(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pt,blending:_i});r.uniforms.tEquirect.value=t;const o=new Ze(i,r),a=t.minFilter;return t.minFilter===Jn&&(t.minFilter=on),new Q0(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class yt extends ut{constructor(){super(),this.isGroup=!0,this.type="Group"}}const tp={type:"move"};class Ta{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const g of e.hand.values()){const m=t.getJointPose(g,n),p=this._getHandJoint(c,g);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,_=.005;c.inputState.pinching&&d>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class fc{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new se(e),this.near=t,this.far=n}clone(){return new fc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class np extends ut{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class yd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Gl,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xt=new L;class Mr{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=En(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=ft(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ft(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=En(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=En(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=En(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=En(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ft(t,this.array),n=ft(n,this.array),i=ft(i,this.array),r=ft(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Lt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Mr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Md extends ln{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ls;const js=new L,cs=new L,hs=new L,us=new ie,$s=new ie,Sd=new Ce,jr=new L,Zs=new L,$r=new L,wh=new ie,Ea=new ie,Th=new ie;class bd extends ut{constructor(e=new Md){if(super(),this.isSprite=!0,this.type="Sprite",ls===void 0){ls=new rt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new yd(t,5);ls.setIndex([0,1,2,0,2,3]),ls.setAttribute("position",new Mr(n,3,0,!1)),ls.setAttribute("uv",new Mr(n,2,3,!1))}this.geometry=ls,this.material=e,this.center=new ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),cs.setFromMatrixScale(this.matrixWorld),Sd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&cs.multiplyScalar(-hs.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;Zr(jr.set(-.5,-.5,0),hs,o,cs,i,r),Zr(Zs.set(.5,-.5,0),hs,o,cs,i,r),Zr($r.set(.5,.5,0),hs,o,cs,i,r),wh.set(0,0),Ea.set(1,0),Th.set(1,1);let a=e.ray.intersectTriangle(jr,Zs,$r,!1,js);if(a===null&&(Zr(Zs.set(-.5,.5,0),hs,o,cs,i,r),Ea.set(0,1),a=e.ray.intersectTriangle(jr,$r,Zs,!1,js),a===null))return;const l=e.ray.origin.distanceTo(js);l<e.near||l>e.far||t.push({distance:l,point:js.clone(),uv:fn.getInterpolation(js,jr,Zs,$r,wh,Ea,Th,new ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Zr(s,e,t,n,i,r){us.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?($s.x=r*us.x-i*us.y,$s.y=i*us.x+r*us.y):$s.copy(us),s.copy(e),s.x+=$s.x,s.y+=$s.y,s.applyMatrix4(Sd)}const Eh=new L,Ah=new $e,Rh=new $e,ip=new L,Ch=new Ce,Jr=new L,Aa=new xn,Ph=new Ce,Ra=new jo;class pc extends Ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Qc,this.bindMatrix=new Ce,this.bindMatrixInverse=new Ce,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ri),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Jr),this.boundingBox.expandByPoint(Jr)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new xn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Jr),this.boundingSphere.expandByPoint(Jr)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(i),e.ray.intersectsSphere(Aa)!==!1&&(Ph.copy(i).invert(),Ra.copy(e.ray).applyMatrix4(Ph),!(this.boundingBox!==null&&Ra.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ra)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new $e,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Qc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===e0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Ah.fromBufferAttribute(i.attributes.skinIndex,e),Rh.fromBufferAttribute(i.attributes.skinWeight,e),Eh.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=Rh.getComponent(r);if(o!==0){const a=Ah.getComponent(r);Ch.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ip.copy(Eh).applyMatrix4(Ch),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class mc extends ut{constructor(){super(),this.isBone=!0,this.type="Bone"}}class gc extends Ct{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Vt,u=Vt,h,d){super(null,o,a,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Lh=new Ce,sp=new Ce;class Er{constructor(e=[],t=[]){this.uuid=Rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ce)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Ce;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:sp;Lh.multiplyMatrices(a,t[r]),Lh.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Er(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new gc(t,e,e,mn,An);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new mc),this.bones.push(o),this.boneInverses.push(new Ce().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class vi extends Lt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ds=new Ce,Ih=new Ce,Qr=[],Dh=new ri,rp=new Ce,Js=new Ze,Qs=new xn;class gn extends Ze{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,rp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ri),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),Dh.copy(e.boundingBox).applyMatrix4(ds),this.boundingBox.union(Dh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new xn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ds),Qs.copy(e.boundingSphere).applyMatrix4(ds),this.boundingSphere.union(Qs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qs.copy(this.boundingSphere),Qs.applyMatrix4(n),e.ray.intersectsSphere(Qs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ds),Ih.multiplyMatrices(n,ds),Js.matrixWorld=Ih,Js.raycast(e,Qr);for(let o=0,a=Qr.length;o<a;o++){const l=Qr[o];l.instanceId=r,l.object=this,t.push(l)}Qr.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new gc(new Float32Array(i*this.count),i,this.count,qo,An));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ca=new L,op=new L,ap=new ke;class Oi{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Ca.subVectors(n,t).cross(op.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Ca),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||ap.getNormalMatrix(e),i=this.coplanarPoint(Ca).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ci=new xn,eo=new L;class _c{constructor(e=new Oi,t=new Oi,n=new Oi,i=new Oi,r=new Oi,o=new Oi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],h=i[6],d=i[7],f=i[8],_=i[9],g=i[10],m=i[11],p=i[12],x=i[13],M=i[14],v=i[15];if(n[0].setComponents(l-r,d-c,m-f,v-p).normalize(),n[1].setComponents(l+r,d+c,m+f,v+p).normalize(),n[2].setComponents(l+o,d+u,m+_,v+x).normalize(),n[3].setComponents(l-o,d-u,m-_,v-x).normalize(),n[4].setComponents(l-a,d-h,m-g,v-M).normalize(),t===Qn)n[5].setComponents(l+a,d+h,m+g,v+M).normalize();else if(t===Io)n[5].setComponents(a,h,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(e){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(eo.x=i.normal.x>0?e.max.x:e.min.x,eo.y=i.normal.y>0?e.max.y:e.min.y,eo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(eo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class $o extends ln{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const No=new L,Uo=new L,Nh=new Ce,er=new jo,to=new xn,Pa=new L,Uh=new L;class xc extends ut{constructor(e=new rt,t=new $o){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)No.fromBufferAttribute(t,i-1),Uo.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=No.distanceTo(Uo);e.setAttribute("lineDistance",new De(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(i),to.radius+=r,e.ray.intersectsSphere(to)===!1)return;Nh.copy(i).invert(),er.copy(e.ray).applyMatrix4(Nh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),_=Math.min(u.count,o.start+o.count);for(let g=f,m=_-1;g<m;g+=c){const p=u.getX(g),x=u.getX(g+1),M=no(this,e,er,l,p,x,g);M&&t.push(M)}if(this.isLineLoop){const g=u.getX(_-1),m=u.getX(f),p=no(this,e,er,l,g,m,_-1);p&&t.push(p)}}else{const f=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let g=f,m=_-1;g<m;g+=c){const p=no(this,e,er,l,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=no(this,e,er,l,_-1,f,_-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function no(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(No.fromBufferAttribute(a,i),Uo.fromBufferAttribute(a,r),t.distanceSqToSegment(No,Uo,Pa,Uh)>n)return;Pa.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(Pa);if(!(c<e.near||c>e.far))return{distance:c,point:Uh.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const Fh=new L,Oh=new L;class Zo extends xc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Fh.fromBufferAttribute(t,i),Oh.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Fh.distanceTo(Oh);e.setAttribute("lineDistance",new De(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class lp extends xc{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class vc extends ln{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Bh=new Ce,Vl=new jo,io=new xn,so=new L;class wd extends ut{constructor(e=new rt,t=new vc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(i),io.radius+=r,e.ray.intersectsSphere(io)===!1)return;Bh.copy(i).invert(),Vl.copy(e.ray).applyMatrix4(Bh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let _=d,g=f;_<g;_++){const m=c.getX(_);so.fromBufferAttribute(h,m),zh(so,m,l,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let _=d,g=f;_<g;_++)so.fromBufferAttribute(h,_),zh(so,_,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function zh(s,e,t,n,i,r,o){const a=Vl.distanceSqToPoint(s);if(a<t){const l=new L;Vl.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Fn extends Ct{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Td extends Ct{constructor(e,t,n,i,r,o,a,l,c,u=bs){if(u!==bs&&u!==Ls)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===bs&&(n=Gi),n===void 0&&u===Ls&&(n=Ps),super(null,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Vt,this.minFilter=l!==void 0?l:Vt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new dc(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);const u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new ie:new L);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new L,i=[],r=[],o=[],a=new L,l=new Ce;for(let f=0;f<=e;f++){const _=f/e;i[f]=this.getTangentAt(_,new L)}r[0]=new L,o[0]=new L;let c=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const _=Math.acos(qe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,_))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(qe(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let _=1;_<=e;_++)r[_].applyMatrix4(l.makeRotationAxis(i[_],f*_)),o[_].crossVectors(i[_],r[_])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class yc extends On{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ie){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class cp extends yc{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Mc(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const ro=new L,La=new Mc,Ia=new Mc,Da=new Mc;class Ed extends On{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new L){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(ro.subVectors(i[0],i[1]).add(i[0]),c=ro);const h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(ro.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=ro),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let _=Math.pow(c.distanceToSquared(h),f),g=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);g<1e-4&&(g=1),_<1e-4&&(_=g),m<1e-4&&(m=g),La.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,_,g,m),Ia.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,_,g,m),Da.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,_,g,m)}else this.curveType==="catmullrom"&&(La.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Ia.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Da.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(La.calc(l),Ia.calc(l),Da.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new L().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function kh(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function hp(s,e){const t=1-s;return t*t*e}function up(s,e){return 2*(1-s)*s*e}function dp(s,e){return s*s*e}function cr(s,e,t,n){return hp(s,e)+up(s,t)+dp(s,n)}function fp(s,e){const t=1-s;return t*t*t*e}function pp(s,e){const t=1-s;return 3*t*t*s*e}function mp(s,e){return 3*(1-s)*s*s*e}function gp(s,e){return s*s*s*e}function hr(s,e,t,n,i){return fp(s,e)+pp(s,t)+mp(s,n)+gp(s,i)}class Ad extends On{constructor(e=new ie,t=new ie,n=new ie,i=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ie){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(hr(e,i.x,r.x,o.x,a.x),hr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _p extends On{constructor(e=new L,t=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new L){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(hr(e,i.x,r.x,o.x,a.x),hr(e,i.y,r.y,o.y,a.y),hr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Rd extends On{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xp extends On{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cd extends On{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(cr(e,i.x,r.x,o.x),cr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vp extends On{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(cr(e,i.x,r.x,o.x),cr(e,i.y,r.y,o.y),cr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pd extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(kh(a,l.x,c.x,u.x,h.x),kh(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ie().fromArray(i))}return this}}var Hh=Object.freeze({__proto__:null,ArcCurve:cp,CatmullRomCurve3:Ed,CubicBezierCurve:Ad,CubicBezierCurve3:_p,EllipseCurve:yc,LineCurve:Rd,LineCurve3:xp,QuadraticBezierCurve:Cd,QuadraticBezierCurve3:vp,SplineCurve:Pd});class yp extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){const u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new Hh[i.type]().fromJSON(i))}return this}}class Mp extends yp{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new Rd(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new Cd(this.currentPoint.clone(),new ie(e,t),new ie(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new Ad(this.currentPoint.clone(),new ie(e,t),new ie(n,i),new ie(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new Pd(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){const c=new yc(e,t,n,i,r,o,a,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Dn extends rt{constructor(e=[new ie(0,-.5),new ie(.5,0),new ie(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=qe(i,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],u=1/t,h=new L,d=new ie,f=new L,_=new L,g=new L;let m=0,p=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(g.x,g.y,g.z);break;default:m=e[x+1].x-e[x].x,p=e[x+1].y-e[x].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),l.push(f.x,f.y,f.z),g.copy(_)}for(let x=0;x<=t;x++){const M=n+x*u*i,v=Math.sin(M),w=Math.cos(M);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*v,h.y=e[b].y,h.z=e[b].x*w,o.push(h.x,h.y,h.z),d.x=x/t,d.y=b/(e.length-1),a.push(d.x,d.y);const E=l[3*b+0]*v,C=l[3*b+1],S=l[3*b+0]*w;c.push(E,C,S)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){const v=M+x*e.length,w=v,b=v+e.length,E=v+e.length+1,C=v+1;r.push(w,b,C),r.push(E,C,b)}this.setIndex(r),this.setAttribute("position",new De(o,3)),this.setAttribute("uv",new De(a,2)),this.setAttribute("normal",new De(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Dn(e.points,e.segments,e.phiStart,e.phiLength)}}class Sc extends Dn{constructor(e=1,t=1,n=4,i=8){const r=new Mp;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Sc(e.radius,e.length,e.capSegments,e.radialSegments)}}class Xi extends rt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],l=[],c=new L,u=new ie;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){const f=n+h/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(a,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xi(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ve extends rt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),r=Math.floor(r);const u=[],h=[],d=[],f=[];let _=0;const g=[],m=n/2;let p=0;x(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(u),this.setAttribute("position",new De(h,3)),this.setAttribute("normal",new De(d,3)),this.setAttribute("uv",new De(f,2));function x(){const v=new L,w=new L;let b=0;const E=(t-e)/n;for(let C=0;C<=r;C++){const S=[],y=C/r,R=y*(t-e)+e;for(let N=0;N<=i;N++){const I=N/i,U=I*l+a,H=Math.sin(U),V=Math.cos(U);w.x=R*H,w.y=-y*n+m,w.z=R*V,h.push(w.x,w.y,w.z),v.set(H,E,V).normalize(),d.push(v.x,v.y,v.z),f.push(I,1-y),S.push(_++)}g.push(S)}for(let C=0;C<i;C++)for(let S=0;S<r;S++){const y=g[S][C],R=g[S+1][C],N=g[S+1][C+1],I=g[S][C+1];(e>0||S!==0)&&(u.push(y,R,I),b+=3),(t>0||S!==r-1)&&(u.push(R,N,I),b+=3)}c.addGroup(p,b,0),p+=b}function M(v){const w=_,b=new ie,E=new L;let C=0;const S=v===!0?e:t,y=v===!0?1:-1;for(let N=1;N<=i;N++)h.push(0,m*y,0),d.push(0,y,0),f.push(.5,.5),_++;const R=_;for(let N=0;N<=i;N++){const U=N/i*l+a,H=Math.cos(U),V=Math.sin(U);E.x=S*V,E.y=m*y,E.z=S*H,h.push(E.x,E.y,E.z),d.push(0,y,0),b.x=H*.5+.5,b.y=V*.5*y+.5,f.push(b.x,b.y),_++}for(let N=0;N<i;N++){const I=w+N,U=R+N;v===!0?u.push(U,U+1,I):u.push(U+1,U,I),C+=3}c.addGroup(p,C,v===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ve(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class zs extends Ve{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new zs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ar extends rt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new De(r,3)),this.setAttribute("normal",new De(r.slice(),3)),this.setAttribute("uv",new De(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new L,v=new L,w=new L;for(let b=0;b<t.length;b+=3)f(t[b+0],M),f(t[b+1],v),f(t[b+2],w),l(M,v,w,x)}function l(x,M,v,w){const b=w+1,E=[];for(let C=0;C<=b;C++){E[C]=[];const S=x.clone().lerp(v,C/b),y=M.clone().lerp(v,C/b),R=b-C;for(let N=0;N<=R;N++)N===0&&C===b?E[C][N]=S:E[C][N]=S.clone().lerp(y,N/R)}for(let C=0;C<b;C++)for(let S=0;S<2*(b-C)-1;S++){const y=Math.floor(S/2);S%2===0?(d(E[C][y+1]),d(E[C+1][y]),d(E[C][y])):(d(E[C][y+1]),d(E[C+1][y+1]),d(E[C+1][y]))}}function c(x){const M=new L;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(x),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function u(){const x=new L;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];const v=m(x)/2/Math.PI+.5,w=p(x)/Math.PI+.5;o.push(v,1-w)}_(),h()}function h(){for(let x=0;x<o.length;x+=6){const M=o[x+0],v=o[x+2],w=o[x+4],b=Math.max(M,v,w),E=Math.min(M,v,w);b>.9&&E<.1&&(M<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,M){const v=x*3;M.x=e[v+0],M.y=e[v+1],M.z=e[v+2]}function _(){const x=new L,M=new L,v=new L,w=new L,b=new ie,E=new ie,C=new ie;for(let S=0,y=0;S<r.length;S+=9,y+=6){x.set(r[S+0],r[S+1],r[S+2]),M.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),b.set(o[y+0],o[y+1]),E.set(o[y+2],o[y+3]),C.set(o[y+4],o[y+5]),w.copy(x).add(M).add(v).divideScalar(3);const R=m(w);g(b,y+0,x,R),g(E,y+2,M,R),g(C,y+4,v,R)}}function g(x,M,v,w){w<0&&x.x===1&&(o[M]=x.x-1),v.x===0&&v.z===0&&(o[M]=w/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ar(e.vertices,e.indices,e.radius,e.details)}}class bc extends Ar{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new bc(e.radius,e.detail)}}class Rr extends Ar{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Rr(e.radius,e.detail)}}class wc extends Ar{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new wc(e.radius,e.detail)}}class en extends rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,d=t/l,f=[],_=[],g=[],m=[];for(let p=0;p<u;p++){const x=p*d-o;for(let M=0;M<c;M++){const v=M*h-r;_.push(v,-x,0),g.push(0,0,1),m.push(M/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const M=x+c*p,v=x+c*(p+1),w=x+1+c*(p+1),b=x+1+c*p;f.push(M,v,b),f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new De(_,3)),this.setAttribute("normal",new De(g,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new en(e.width,e.height,e.widthSegments,e.heightSegments)}}class Sr extends rt{constructor(e=.5,t=1,n=32,i=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],u=[];let h=e;const d=(t-e)/i,f=new L,_=new ie;for(let g=0;g<=i;g++){for(let m=0;m<=n;m++){const p=r+m/n*o;f.x=h*Math.cos(p),f.y=h*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),_.x=(f.x/t+1)/2,_.y=(f.y/t+1)/2,u.push(_.x,_.y)}h+=d}for(let g=0;g<i;g++){const m=g*(n+1);for(let p=0;p<n;p++){const x=p+m,M=x,v=x+n+1,w=x+n+2,b=x+1;a.push(M,v,b),a.push(v,w,b)}}this.setIndex(a),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Sr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class tn extends rt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const u=[],h=new L,d=new L,f=[],_=[],g=[],m=[];for(let p=0;p<=n;p++){const x=[],M=p/n;let v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let w=0;w<=t;w++){const b=w/t;h.x=-e*Math.cos(i+b*r)*Math.sin(o+M*a),h.y=e*Math.cos(o+M*a),h.z=e*Math.sin(i+b*r)*Math.sin(o+M*a),_.push(h.x,h.y,h.z),d.copy(h).normalize(),g.push(d.x,d.y,d.z),m.push(b+v,1-M),x.push(c++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<t;x++){const M=u[p][x+1],v=u[p][x],w=u[p+1][x],b=u[p+1][x+1];(p!==0||o>0)&&f.push(M,v,b),(p!==n-1||l<Math.PI)&&f.push(v,w,b)}this.setIndex(f),this.setAttribute("position",new De(_,3)),this.setAttribute("normal",new De(g,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Gt extends rt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],l=[],c=[],u=new L,h=new L,d=new L;for(let f=0;f<=n;f++)for(let _=0;_<=i;_++){const g=_/i*r,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(g),h.y=(e+t*Math.cos(m))*Math.sin(g),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(g),u.y=e*Math.sin(g),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(_/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let _=1;_<=i;_++){const g=(i+1)*f+_-1,m=(i+1)*(f-1)+_-1,p=(i+1)*(f-1)+_,x=(i+1)*f+_;o.push(g,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gt(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Cr extends ln{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bn extends Cr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Ld extends ln{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new se(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class qi extends ln{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ko,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Jo extends ln{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=i0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Sp extends ln{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function oo(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function bp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function wp(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Gh(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Id(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class Pr{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Tp extends Pr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case th:r=e,a=2*t-n;break;case nh:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case th:o=e,l=2*n-t;break;case nh:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}const c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,_=(n-t)/(i-t),g=_*_,m=g*_,p=-d*m+2*d*g-d*_,x=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*_+1,M=(-1-f)*m+(1.5+f)*g+.5*_,v=f*m-f*g;for(let w=0;w!==a;++w)r[w]=p*o[u+w]+x*o[c+w]+M*o[l+w]+v*o[h+w];return r}}class Ep extends Pr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}}class Ap extends Pr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class zn{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=oo(t,this.TimeBufferType),this.values=oo(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:oo(e.times,Array),values:oo(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ap(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ep(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tp(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case xr:t=this.InterpolantFactoryMethodDiscrete;break;case vr:t=this.InterpolantFactoryMethodLinear;break;case ra:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xr;case this.InterpolantFactoryMethodLinear:return vr;case this.InterpolantFactoryMethodSmooth:return ra}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&bp(i))for(let a=0,l=i.length;a!==l;++a){const c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ra,r=e.length-1;let o=1;for(let a=1;a<r;++a){let l=!1;const c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{const h=a*n,d=h-n,f=h+n;for(let _=0;_!==n;++_){const g=t[h+_];if(g!==t[d+_]||g!==t[f+_]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];const h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=vr;class ks extends zn{constructor(e,t,n){super(e,t,n)}}ks.prototype.ValueTypeName="bool";ks.prototype.ValueBufferType=Array;ks.prototype.DefaultInterpolation=xr;ks.prototype.InterpolantFactoryMethodLinear=void 0;ks.prototype.InterpolantFactoryMethodSmooth=void 0;class Dd extends zn{}Dd.prototype.ValueTypeName="color";class Ns extends zn{}Ns.prototype.ValueTypeName="number";class Rp extends Pr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t);let c=e*a;for(let u=c+a;c!==u;c+=4)si.slerpFlat(r,0,o,c-a,o,c,l);return r}}class Us extends zn{InterpolantFactoryMethodLinear(e){return new Rp(this.times,this.values,this.getValueSize(),e)}}Us.prototype.ValueTypeName="quaternion";Us.prototype.InterpolantFactoryMethodSmooth=void 0;class Hs extends zn{constructor(e,t,n){super(e,t,n)}}Hs.prototype.ValueTypeName="string";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=xr;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;class Fs extends zn{}Fs.prototype.ValueTypeName="vector";class Cp{constructor(e="",t=-1,n=[],i=t0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Rn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Lp(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(zn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);const u=wp(l);l=Gh(l,1,u),c=Gh(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ns(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){const c=e[a],u=c.name.match(r);if(u&&u.length>1){const h=u[1];let d=i[h];d||(i[h]=d=[]),d.push(c)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,f,_,g){if(f.length!==0){const m=[],p=[];Id(f,m,p,_),m.length!==0&&g.push(new h(d,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let l=e.length||-1;const c=e.hierarchy||[];for(let h=0;h<c.length;h++){const d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let _;for(_=0;_<d.length;_++)if(d[_].morphTargets)for(let g=0;g<d[_].morphTargets.length;g++)f[d[_].morphTargets[g]]=-1;for(const g in f){const m=[],p=[];for(let x=0;x!==d[_].morphTargets.length;++x){const M=d[_];m.push(M.time),p.push(M.morphTarget===g?1:0)}i.push(new Ns(".morphTargetInfluence["+g+"]",m,p))}l=f.length*o}else{const f=".bones["+t[h].name+"]";n(Fs,f+".position",d,"pos",i),n(Us,f+".quaternion",d,"rot",i),n(Fs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Pp(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ns;case"vector":case"vector2":case"vector3":case"vector4":return Fs;case"color":return Dd;case"quaternion":return Us;case"bool":case"boolean":return ks;case"string":return Hs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Lp(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Pp(s.type);if(s.times===void 0){const t=[],n=[];Id(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const gi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Ip{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){const f=c[h],_=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null}}}const Dp=new Ip;class Gs{constructor(e){this.manager=e!==void 0?e:Dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Gs.DEFAULT_MATERIAL_NAME="__DEFAULT";const qn={};class Np extends Error{constructor(e,t){super(e),this.response=t}}class Nd extends Gs{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=gi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(qn[e]!==void 0){qn[e].push({onLoad:t,onProgress:n,onError:i});return}qn[e]=[],qn[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=qn[e],h=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,_=f!==0;let g=0;const m=new ReadableStream({start(p){x();function x(){h.read().then(({done:M,value:v})=>{if(M)p.close();else{g+=v.byteLength;const w=new ProgressEvent("progress",{lengthComputable:_,loaded:g,total:f});for(let b=0,E=u.length;b<E;b++){const C=u[b];C.onProgress&&C.onProgress(w)}p.enqueue(v),x()}},M=>{p.error(M)})}}});return new Response(m)}else throw new Np(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(_=>f.decode(_))}}}).then(c=>{gi.add(e,c);const u=qn[e];delete qn[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{const u=qn[e];if(u===void 0)throw this.manager.itemError(e),c;delete qn[e];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Up extends Gs{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=gi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=yr("img");function l(){u(),gi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Ud extends Gs{constructor(e){super(e)}load(e,t,n,i){const r=new Ct,o=new Up(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Qo extends ut{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Fp extends Qo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Na=new Ce,Vh=new L,Wh=new L;class Tc{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _c,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Vh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vh),Wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wh),t.updateMatrixWorld(),Na.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Na),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Na)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Op extends Tc{constructor(){super(new Yt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=Is*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Fd extends Qo{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Op}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Xh=new Ce,tr=new L,Ua=new L;class Bp extends Tc{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new $e(2,1,1,1),new $e(0,1,1,1),new $e(3,1,1,1),new $e(1,1,1,1),new $e(3,0,1,1),new $e(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),tr.setFromMatrixPosition(e.matrixWorld),n.position.copy(tr),Ua.copy(n.position),Ua.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ua),n.updateMatrixWorld(),i.makeTranslation(-tr.x,-tr.y,-tr.z),Xh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xh)}}class zp extends Qo{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Bp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Ec extends xd{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class kp extends Tc{constructor(){super(new Ec(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Wl extends Qo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ut.DEFAULT_UP),this.updateMatrix(),this.target=new ut,this.shadow=new kp}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class ur{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Hp extends rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Gp extends Gs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=gi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return gi.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),gi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});gi.add(e,l),r.manager.itemStart(e)}}class Vp extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const Ac="\\[\\]\\.:\\/",Wp=new RegExp("["+Ac+"]","g"),Rc="[^"+Ac+"]",Xp="[^"+Ac.replace("\\.","")+"]",qp=/((?:WC+[\/:])*)/.source.replace("WC",Rc),Yp=/(WCOD+)?/.source.replace("WCOD",Xp),Kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rc),jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rc),$p=new RegExp("^"+qp+Yp+Kp+jp+"$"),Zp=["material","materials","bones","map"];class Jp{constructor(e,t,n){const i=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class pt{constructor(e,t,n){this.path=t,this.parsedPath=n||pt.parseTrackName(t),this.node=pt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new pt.Composite(e,t,n):new pt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wp,"")}static parseTrackName(e){const t=$p.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);Zp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=pt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const o=e[i];if(o===void 0){const c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}pt.Composite=Jp;pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray];pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function qh(s,e,t,n){const i=Qp(n);switch(t){case sd:return s*e;case od:return s*e;case ad:return s*e*2;case qo:return s*e/i.components*i.byteLength;case lc:return s*e/i.components*i.byteLength;case ld:return s*e*2/i.components*i.byteLength;case cc:return s*e*2/i.components*i.byteLength;case rd:return s*e*3/i.components*i.byteLength;case mn:return s*e*4/i.components*i.byteLength;case hc:return s*e*4/i.components*i.byteLength;case Mo:case So:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case bo:case wo:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case gl:case xl:return Math.max(s,16)*Math.max(e,8)/4;case ml:case _l:return Math.max(s,8)*Math.max(e,8)/2;case vl:case yl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Ml:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Sl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case bl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case wl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case El:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Al:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Pl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Il:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Nl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Ul:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case To:case Fl:case Ol:return Math.ceil(s/4)*Math.ceil(e/4)*16;case cd:case Bl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case zl:case kl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Qp(s){switch(s){case ii:case td:return{byteLength:1,components:1};case _r:case nd:case Tr:return{byteLength:2,components:1};case oc:case ac:return{byteLength:2,components:4};case Gi:case rc:case An:return{byteLength:4,components:1};case id:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nc);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Od(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function em(s){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(s.bindBuffer(c,a),h.length===0)s.bufferSubData(c,0,u);else{h.sort((f,_)=>f.start-_.start);let d=0;for(let f=1;f<h.length;f++){const _=h[d],g=h[f];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,h[d]=g)}h.length=d+1;for(let f=0,_=h.length;f<_;f++){const g=h[f];s.bufferSubData(c,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}var tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nm=`#ifdef USE_ALPHAHASH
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
#endif`,im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,am=`#ifdef USE_AOMAP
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
#endif`,lm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cm=`#ifdef USE_BATCHING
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
#endif`,hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,dm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,fm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pm=`#ifdef USE_IRIDESCENCE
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
#endif`,mm=`#ifdef USE_BUMPMAP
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ym=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Mm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bm=`#if defined( USE_COLOR_ALPHA )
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
} // validated`,Tm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Em=`vec3 transformedNormal = objectNormal;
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
#endif`,Pm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Im=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,Nm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Km=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jm=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jm=`PhysicalMaterial material;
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
#endif`,Qm=`struct PhysicalMaterial {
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
}`,eg=`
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
#endif`,tg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ig=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hg=`#if defined( USE_POINTS_UV )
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
#endif`,ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gg=`#ifdef USE_MORPHTARGETS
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
#endif`,_g=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,bg=`#ifdef USE_NORMALMAP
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
#endif`,wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ig=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ug=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,Og=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zg=`float getShadowMask() {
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
}`,kg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hg=`#ifdef USE_SKINNING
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
#endif`,Gg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,jg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const e1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t1=`uniform sampler2D t2D;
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
}`,n1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o1=`#include <common>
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
}`,a1=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,l1=`#define DISTANCE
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
}`,c1=`#define DISTANCE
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
}`,h1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`uniform float scale;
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
}`,f1=`uniform vec3 diffuse;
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
}`,p1=`#include <common>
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
}`,m1=`uniform vec3 diffuse;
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
}`,g1=`#define LAMBERT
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
}`,_1=`#define LAMBERT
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
}`,x1=`#define MATCAP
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
}`,v1=`#define MATCAP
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
}`,y1=`#define NORMAL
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
}`,M1=`#define NORMAL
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
}`,S1=`#define PHONG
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
}`,b1=`#define PHONG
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
}`,w1=`#define STANDARD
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
}`,T1=`#define STANDARD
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
}`,E1=`#define TOON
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
}`,A1=`#define TOON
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
}`,R1=`uniform float size;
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
}`,C1=`uniform vec3 diffuse;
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
}`,P1=`#include <common>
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
}`,L1=`uniform vec3 color;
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
}`,I1=`uniform float rotation;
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
}`,D1=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:tm,alphahash_pars_fragment:nm,alphamap_fragment:im,alphamap_pars_fragment:sm,alphatest_fragment:rm,alphatest_pars_fragment:om,aomap_fragment:am,aomap_pars_fragment:lm,batching_pars_vertex:cm,batching_vertex:hm,begin_vertex:um,beginnormal_vertex:dm,bsdfs:fm,iridescence_fragment:pm,bumpmap_pars_fragment:mm,clipping_planes_fragment:gm,clipping_planes_pars_fragment:_m,clipping_planes_pars_vertex:xm,clipping_planes_vertex:vm,color_fragment:ym,color_pars_fragment:Mm,color_pars_vertex:Sm,color_vertex:bm,common:wm,cube_uv_reflection_fragment:Tm,defaultnormal_vertex:Em,displacementmap_pars_vertex:Am,displacementmap_vertex:Rm,emissivemap_fragment:Cm,emissivemap_pars_fragment:Pm,colorspace_fragment:Lm,colorspace_pars_fragment:Im,envmap_fragment:Dm,envmap_common_pars_fragment:Nm,envmap_pars_fragment:Um,envmap_pars_vertex:Fm,envmap_physical_pars_fragment:Ym,envmap_vertex:Om,fog_vertex:Bm,fog_pars_vertex:zm,fog_fragment:km,fog_pars_fragment:Hm,gradientmap_pars_fragment:Gm,lightmap_pars_fragment:Vm,lights_lambert_fragment:Wm,lights_lambert_pars_fragment:Xm,lights_pars_begin:qm,lights_toon_fragment:Km,lights_toon_pars_fragment:jm,lights_phong_fragment:$m,lights_phong_pars_fragment:Zm,lights_physical_fragment:Jm,lights_physical_pars_fragment:Qm,lights_fragment_begin:eg,lights_fragment_maps:tg,lights_fragment_end:ng,logdepthbuf_fragment:ig,logdepthbuf_pars_fragment:sg,logdepthbuf_pars_vertex:rg,logdepthbuf_vertex:og,map_fragment:ag,map_pars_fragment:lg,map_particle_fragment:cg,map_particle_pars_fragment:hg,metalnessmap_fragment:ug,metalnessmap_pars_fragment:dg,morphinstance_vertex:fg,morphcolor_vertex:pg,morphnormal_vertex:mg,morphtarget_pars_vertex:gg,morphtarget_vertex:_g,normal_fragment_begin:xg,normal_fragment_maps:vg,normal_pars_fragment:yg,normal_pars_vertex:Mg,normal_vertex:Sg,normalmap_pars_fragment:bg,clearcoat_normal_fragment_begin:wg,clearcoat_normal_fragment_maps:Tg,clearcoat_pars_fragment:Eg,iridescence_pars_fragment:Ag,opaque_fragment:Rg,packing:Cg,premultiplied_alpha_fragment:Pg,project_vertex:Lg,dithering_fragment:Ig,dithering_pars_fragment:Dg,roughnessmap_fragment:Ng,roughnessmap_pars_fragment:Ug,shadowmap_pars_fragment:Fg,shadowmap_pars_vertex:Og,shadowmap_vertex:Bg,shadowmask_pars_fragment:zg,skinbase_vertex:kg,skinning_pars_vertex:Hg,skinning_vertex:Gg,skinnormal_vertex:Vg,specularmap_fragment:Wg,specularmap_pars_fragment:Xg,tonemapping_fragment:qg,tonemapping_pars_fragment:Yg,transmission_fragment:Kg,transmission_pars_fragment:jg,uv_pars_fragment:$g,uv_pars_vertex:Zg,uv_vertex:Jg,worldpos_vertex:Qg,background_vert:e1,background_frag:t1,backgroundCube_vert:n1,backgroundCube_frag:i1,cube_vert:s1,cube_frag:r1,depth_vert:o1,depth_frag:a1,distanceRGBA_vert:l1,distanceRGBA_frag:c1,equirect_vert:h1,equirect_frag:u1,linedashed_vert:d1,linedashed_frag:f1,meshbasic_vert:p1,meshbasic_frag:m1,meshlambert_vert:g1,meshlambert_frag:_1,meshmatcap_vert:x1,meshmatcap_frag:v1,meshnormal_vert:y1,meshnormal_frag:M1,meshphong_vert:S1,meshphong_frag:b1,meshphysical_vert:w1,meshphysical_frag:T1,meshtoon_vert:E1,meshtoon_frag:A1,points_vert:R1,points_frag:C1,shadow_vert:P1,shadow_frag:L1,sprite_vert:I1,sprite_frag:D1},ue={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Pn={basic:{uniforms:qt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:qt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new se(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:qt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:qt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:qt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new se(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:qt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:qt([ue.points,ue.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:qt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:qt([ue.common,ue.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:qt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:qt([ue.sprite,ue.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:qt([ue.common,ue.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:qt([ue.lights,ue.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Pn.physical={uniforms:qt([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};const ao={r:0,b:0,g:0},Pi=new _n,N1=new Ce;function U1(s,e,t,n,i,r,o){const a=new se(0);let l=r===!0?0:1,c,u,h=null,d=0,f=null;function _(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?t:e).get(v)),v}function g(M){let v=!1;const w=_(M);w===null?p(a,l):w&&w.isColor&&(p(w,1),v=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(M,v){const w=_(v);w&&(w.isCubeTexture||w.mapping===Xo)?(u===void 0&&(u=new Ze(new Un(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:Ds(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Pt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Pi.copy(v.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(N1.makeRotationFromEuler(Pi)),u.material.toneMapped=tt.getTransfer(w.colorSpace)!==mt,(h!==w||d!==w.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=w,d=w.version,f=s.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new Ze(new en(2,2),new Qt({name:"BackgroundMaterial",uniforms:Ds(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=tt.getTransfer(w.colorSpace)!==mt,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=w,d=w.version,f=s.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,v){M.getRGB(ao,_d(s)),n.buffers.color.setClear(ao.r,ao.g,ao.b,v,o)}function x(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:g,addToRenderList:m,dispose:x}}function F1(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(y,R,N,I,U){let H=!1;const V=h(I,N,R);r!==V&&(r=V,c(r.object)),H=f(y,I,N,U),H&&_(y,I,N,U),U!==null&&e.update(U,s.ELEMENT_ARRAY_BUFFER),(H||o)&&(o=!1,v(y,R,N,I),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return s.createVertexArray()}function c(y){return s.bindVertexArray(y)}function u(y){return s.deleteVertexArray(y)}function h(y,R,N){const I=N.wireframe===!0;let U=n[y.id];U===void 0&&(U={},n[y.id]=U);let H=U[R.id];H===void 0&&(H={},U[R.id]=H);let V=H[I];return V===void 0&&(V=d(l()),H[I]=V),V}function d(y){const R=[],N=[],I=[];for(let U=0;U<t;U++)R[U]=0,N[U]=0,I[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:I,object:y,attributes:{},index:null}}function f(y,R,N,I){const U=r.attributes,H=R.attributes;let V=0;const Z=N.getAttributes();for(const k in Z)if(Z[k].location>=0){const le=U[k];let pe=H[k];if(pe===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(pe=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(pe=y.instanceColor)),le===void 0||le.attribute!==pe||pe&&le.data!==pe.data)return!0;V++}return r.attributesNum!==V||r.index!==I}function _(y,R,N,I){const U={},H=R.attributes;let V=0;const Z=N.getAttributes();for(const k in Z)if(Z[k].location>=0){let le=H[k];le===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(le=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(le=y.instanceColor));const pe={};pe.attribute=le,le&&le.data&&(pe.data=le.data),U[k]=pe,V++}r.attributes=U,r.attributesNum=V,r.index=I}function g(){const y=r.newAttributes;for(let R=0,N=y.length;R<N;R++)y[R]=0}function m(y){p(y,0)}function p(y,R){const N=r.newAttributes,I=r.enabledAttributes,U=r.attributeDivisors;N[y]=1,I[y]===0&&(s.enableVertexAttribArray(y),I[y]=1),U[y]!==R&&(s.vertexAttribDivisor(y,R),U[y]=R)}function x(){const y=r.newAttributes,R=r.enabledAttributes;for(let N=0,I=R.length;N<I;N++)R[N]!==y[N]&&(s.disableVertexAttribArray(N),R[N]=0)}function M(y,R,N,I,U,H,V){V===!0?s.vertexAttribIPointer(y,R,N,U,H):s.vertexAttribPointer(y,R,N,I,U,H)}function v(y,R,N,I){g();const U=I.attributes,H=N.getAttributes(),V=R.defaultAttributeValues;for(const Z in H){const k=H[Z];if(k.location>=0){let te=U[Z];if(te===void 0&&(Z==="instanceMatrix"&&y.instanceMatrix&&(te=y.instanceMatrix),Z==="instanceColor"&&y.instanceColor&&(te=y.instanceColor)),te!==void 0){const le=te.normalized,pe=te.itemSize,Pe=e.get(te);if(Pe===void 0)continue;const He=Pe.buffer,Y=Pe.type,ce=Pe.bytesPerElement,be=Y===s.INT||Y===s.UNSIGNED_INT||te.gpuType===rc;if(te.isInterleavedBufferAttribute){const he=te.data,we=he.stride,Je=te.offset;if(he.isInstancedInterleavedBuffer){for(let $=0;$<k.locationSize;$++)p(k.location+$,he.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let $=0;$<k.locationSize;$++)m(k.location+$);s.bindBuffer(s.ARRAY_BUFFER,He);for(let $=0;$<k.locationSize;$++)M(k.location+$,pe/k.locationSize,Y,le,we*ce,(Je+pe/k.locationSize*$)*ce,be)}else{if(te.isInstancedBufferAttribute){for(let he=0;he<k.locationSize;he++)p(k.location+he,te.meshPerAttribute);y.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let he=0;he<k.locationSize;he++)m(k.location+he);s.bindBuffer(s.ARRAY_BUFFER,He);for(let he=0;he<k.locationSize;he++)M(k.location+he,pe/k.locationSize,Y,le,pe*ce,pe/k.locationSize*he*ce,be)}}else if(V!==void 0){const le=V[Z];if(le!==void 0)switch(le.length){case 2:s.vertexAttrib2fv(k.location,le);break;case 3:s.vertexAttrib3fv(k.location,le);break;case 4:s.vertexAttrib4fv(k.location,le);break;default:s.vertexAttrib1fv(k.location,le)}}}}x()}function w(){C();for(const y in n){const R=n[y];for(const N in R){const I=R[N];for(const U in I)u(I[U].object),delete I[U];delete R[N]}delete n[y]}}function b(y){if(n[y.id]===void 0)return;const R=n[y.id];for(const N in R){const I=R[N];for(const U in I)u(I[U].object),delete I[U];delete R[N]}delete n[y.id]}function E(y){for(const R in n){const N=n[R];if(N[y.id]===void 0)continue;const I=N[y.id];for(const U in I)u(I[U].object),delete I[U];delete N[y.id]}}function C(){S(),o=!0,r!==i&&(r=i,c(r.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:x}}function O1(s,e,t){let n;function i(c){n=c}function r(c,u){s.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(s.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let _=0;_<h;_++)f+=u[_];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let _=0;_<c.length;_++)o(c[_],u[_],d[_]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let _=0;for(let g=0;g<h;g++)_+=u[g]*d[g];t.update(_,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function B1(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==mn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const C=E===Tr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==ii&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==An&&!C)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=_>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:w,maxSamples:b}}function z1(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new Oi,a=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const _=h.clippingPlanes,g=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||_===null||_.length===0||r&&!m)r?u(null):c();else{const x=r?0:n,M=x*4;let v=p.clippingState||null;l.value=v,v=u(_,d,M,f);for(let w=0;w!==M;++w)v[w]=t[w];p.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,_){const g=h!==null?h.length:0;let m=null;if(g!==0){if(m=l.value,_!==!0||m===null){const p=f+g*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,v=f;M!==g;++M,v+=4)o.copy(h[M]).applyMatrix4(x,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function k1(s){let e=new WeakMap;function t(o,a){return a===fl?o.mapping=Rs:a===pl&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===fl||a===pl)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new ep(l.height);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const vs=4,Yh=[.125,.215,.35,.446,.526,.582],ki=20,Fa=new Ec,Kh=new se;let Oa=null,Ba=0,za=0,ka=!1;const Bi=(1+Math.sqrt(5))/2,fs=1/Bi,jh=[new L(-Bi,fs,0),new L(Bi,fs,0),new L(-fs,0,Bi),new L(fs,0,Bi),new L(0,Bi,-fs),new L(0,Bi,fs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],H1=new L;class $h{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=H1}=r;Oa=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,i,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Oa,Ba,za),this._renderer.xr.enabled=ka,e.scissorTest=!1,lo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Rs||e.mapping===Cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Oa=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:Tr,format:mn,colorSpace:Bt,depthBuffer:!1},i=Zh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zh(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G1(r)),this._blurMaterial=V1(r,e,t)}return i}_compileMaterial(e){const t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,Fa)}_sceneToCubeUV(e,t,n,i,r){const l=new Yt(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(Kh),h.toneMapping=xi,h.autoClear=!1;const _=new Rt({name:"PMREM.Background",side:Pt,depthWrite:!1,depthTest:!1}),g=new Ze(new Un,_);let m=!1;const p=e.background;p?p.isColor&&(_.color.copy(p),e.background=null,m=!0):(_.color.copy(Kh),m=!0);for(let x=0;x<6;x++){const M=x%3;M===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[x],r.y,r.z)):M===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[x]));const v=this._cubeSize;lo(i,M*v,x>2?v:0,v,v),h.setRenderTarget(i),m&&h.render(g,l),h.render(e,l)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Rs||e.mapping===Cs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jh());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ze(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const l=this._cubeSize;lo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Fa)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=jh[(i-r-1)%jh.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Ze(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ki-1),g=r/_,m=isFinite(r)?1+Math.floor(u*g):ki;m>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);const p=[];let x=0;for(let E=0;E<ki;++E){const C=E/g,S=Math.exp(-C*C/2);p.push(S),E===0?x+=S:E<m&&(x+=2*S)}for(let E=0;E<p.length;E++)p[E]=p[E]/x;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=_,d.mipInt.value=M-n;const v=this._sizeLods[i],w=3*v*(i>M-vs?i-M+vs:0),b=4*(this._cubeSize-v);lo(t,w,b,3*v,2*v),l.setRenderTarget(t),l.render(h,Fa)}}function G1(s){const e=[],t=[],n=[];let i=s;const r=s-vs+1+Yh.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>s-vs?l=Yh[o-s+vs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,_=6,g=3,m=2,p=1,x=new Float32Array(g*_*f),M=new Float32Array(m*_*f),v=new Float32Array(p*_*f);for(let b=0;b<f;b++){const E=b%3*2/3-1,C=b>2?0:-1,S=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];x.set(S,g*_*b),M.set(d,m*_*b);const y=[b,b,b,b,b,b];v.set(y,p*_*b)}const w=new rt;w.setAttribute("position",new Lt(x,g)),w.setAttribute("uv",new Lt(M,m)),w.setAttribute("faceIndex",new Lt(v,p)),e.push(w),i>vs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Zh(s,e,t){const n=new yi(s,e,t);return n.texture.mapping=Xo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function lo(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function V1(s,e,t){const n=new Float32Array(ki),i=new L(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Jh(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Cc(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Qh(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Cc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Cc(){return`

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
	`}function W1(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===fl||l===pl,u=l===Rs||l===Cs;if(c||u){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new $h(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&i(f)?(t===null&&(t=new $h(s)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function X1(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&Fi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function q1(s,e,t,n){const i={},r=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const _ in d.attributes)e.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)e.update(d[f],s.ARRAY_BUFFER)}function c(h){const d=[],f=h.index,_=h.attributes.position;let g=0;if(f!==null){const x=f.array;g=f.version;for(let M=0,v=x.length;M<v;M+=3){const w=x[M+0],b=x[M+1],E=x[M+2];d.push(w,b,b,E,E,w)}}else if(_!==void 0){const x=_.array;g=_.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const w=M+0,b=M+1,E=M+2;d.push(w,b,b,E,E,w)}}else return;const m=new(dd(d)?gd:Do)(d,1);m.version=g;const p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Y1(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,_){_!==0&&(s.drawElementsInstanced(n,f,r,d*o,_),t.update(f,n,_))}function u(d,f,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,_);let m=0;for(let p=0;p<_;p++)m+=f[p];t.update(m,n,1)}function h(d,f,_,g){if(_===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,f[p],g[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,_);let p=0;for(let x=0;x<_;x++)p+=f[x]*g[x];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function K1(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function j1(s,e,t){const n=new WeakMap,i=new $e;function r(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;f===!0&&(M=1),_===!0&&(M=2),g===!0&&(M=3);let v=a.attributes.position.count*M,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const b=new Float32Array(v*w*4*h),E=new fd(b,v,w,h);E.type=An,E.needsUpdate=!0;const C=M*4;for(let y=0;y<h;y++){const R=m[y],N=p[y],I=x[y],U=v*w*4*y;for(let H=0;H<R.count;H++){const V=H*C;f===!0&&(i.fromBufferAttribute(R,H),b[U+V+0]=i.x,b[U+V+1]=i.y,b[U+V+2]=i.z,b[U+V+3]=0),_===!0&&(i.fromBufferAttribute(N,H),b[U+V+4]=i.x,b[U+V+5]=i.y,b[U+V+6]=i.z,b[U+V+7]=0),g===!0&&(i.fromBufferAttribute(I,H),b[U+V+8]=i.x,b[U+V+9]=i.y,b[U+V+10]=i.z,b[U+V+11]=I.itemSize===4?i.w:1)}}d={count:h,texture:E,size:new ie(v,w)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<c.length;g++)f+=c[g];const _=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function $1(s,e,t,n){let i=new WeakMap;function r(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}const Bd=new Ct,eu=new Td(1,1),zd=new fd,kd=new O0,Hd=new vd,tu=[],nu=[],iu=new Float32Array(16),su=new Float32Array(9),ru=new Float32Array(4);function Vs(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=tu[i];if(r===void 0&&(r=new Float32Array(i),tu[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function It(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Dt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ea(s,e){let t=nu[e];t===void 0&&(t=new Int32Array(e),nu[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Z1(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function J1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2fv(this.addr,e),Dt(t,e)}}function Q1(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(It(t,e))return;s.uniform3fv(this.addr,e),Dt(t,e)}}function e_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4fv(this.addr,e),Dt(t,e)}}function t_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,n))return;ru.set(n),s.uniformMatrix2fv(this.addr,!1,ru),Dt(t,n)}}function n_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,n))return;su.set(n),s.uniformMatrix3fv(this.addr,!1,su),Dt(t,n)}}function i_(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(It(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(It(t,n))return;iu.set(n),s.uniformMatrix4fv(this.addr,!1,iu),Dt(t,n)}}function s_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function r_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2iv(this.addr,e),Dt(t,e)}}function o_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;s.uniform3iv(this.addr,e),Dt(t,e)}}function a_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4iv(this.addr,e),Dt(t,e)}}function l_(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function c_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(It(t,e))return;s.uniform2uiv(this.addr,e),Dt(t,e)}}function h_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(It(t,e))return;s.uniform3uiv(this.addr,e),Dt(t,e)}}function u_(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(It(t,e))return;s.uniform4uiv(this.addr,e),Dt(t,e)}}function d_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(eu.compareFunction=ud,r=eu):r=Bd,t.setTexture2D(e||r,i)}function f_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||kd,i)}function p_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Hd,i)}function m_(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||zd,i)}function g_(s){switch(s){case 5126:return Z1;case 35664:return J1;case 35665:return Q1;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return o_;case 35669:case 35673:return a_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}function __(s,e){s.uniform1fv(this.addr,e)}function x_(s,e){const t=Vs(e,this.size,2);s.uniform2fv(this.addr,t)}function v_(s,e){const t=Vs(e,this.size,3);s.uniform3fv(this.addr,t)}function y_(s,e){const t=Vs(e,this.size,4);s.uniform4fv(this.addr,t)}function M_(s,e){const t=Vs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function S_(s,e){const t=Vs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function b_(s,e){const t=Vs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function w_(s,e){s.uniform1iv(this.addr,e)}function T_(s,e){s.uniform2iv(this.addr,e)}function E_(s,e){s.uniform3iv(this.addr,e)}function A_(s,e){s.uniform4iv(this.addr,e)}function R_(s,e){s.uniform1uiv(this.addr,e)}function C_(s,e){s.uniform2uiv(this.addr,e)}function P_(s,e){s.uniform3uiv(this.addr,e)}function L_(s,e){s.uniform4uiv(this.addr,e)}function I_(s,e,t){const n=this.cache,i=e.length,r=ea(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Bd,r[o])}function D_(s,e,t){const n=this.cache,i=e.length,r=ea(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||kd,r[o])}function N_(s,e,t){const n=this.cache,i=e.length,r=ea(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Hd,r[o])}function U_(s,e,t){const n=this.cache,i=e.length,r=ea(t,i);It(n,r)||(s.uniform1iv(this.addr,r),Dt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||zd,r[o])}function F_(s){switch(s){case 5126:return __;case 35664:return x_;case 35665:return v_;case 35666:return y_;case 35674:return M_;case 35675:return S_;case 35676:return b_;case 5124:case 35670:return w_;case 35667:case 35671:return T_;case 35668:case 35672:return E_;case 35669:case 35673:return A_;case 5125:return R_;case 36294:return C_;case 36295:return P_;case 36296:return L_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return U_}}class O_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=g_(t.type)}}class B_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F_(t.type)}}class z_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Ha=/(\w+)(\])?(\[|\.)?/g;function ou(s,e){s.seq.push(e),s.map[e.id]=e}function k_(s,e,t){const n=s.name,i=n.length;for(Ha.lastIndex=0;;){const r=Ha.exec(n),o=Ha.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){ou(t,c===void 0?new O_(a,s,e):new B_(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new z_(a),ou(t,h)),t=h}}}class Eo{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);k_(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function au(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const H_=37297;let G_=0;function V_(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const lu=new ke;function W_(s){tt._getMatrix(lu,tt.workingColorSpace,s);const e=`mat3( ${lu.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(s)){case Lo:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function cu(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+V_(s.getShaderSource(e),o)}else return i}function X_(s,e){const t=W_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function q_(s,e){let t;switch(e){case Kf:t="Linear";break;case jf:t="Reinhard";break;case $f:t="Cineon";break;case Ju:t="ACESFilmic";break;case Jf:t="AgX";break;case Qf:t="Neutral";break;case Zf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const co=new L;function Y_(){tt.getLuminanceCoefficients(co);const s=co.x.toFixed(4),e=co.y.toFixed(4),t=co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(or).join(`
`)}function j_(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $_(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function or(s){return s!==""}function hu(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uu(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(s){return s.replace(Z_,Q_)}const J_=new Map;function Q_(s,e){let t=Xe[e];if(t===void 0){const n=J_.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Xl(t)}const ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function du(s){return s.replace(ex,tx)}function tx(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function fu(s){let e=`precision ${s.precision} float;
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
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function nx(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===ju?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===$u?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function ix(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Rs:case Cs:e="ENVMAP_TYPE_CUBE";break;case Xo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function sx(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Cs:e="ENVMAP_MODE_REFRACTION";break}return e}function rx(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case sc:e="ENVMAP_BLENDING_MULTIPLY";break;case qf:e="ENVMAP_BLENDING_MIX";break;case Yf:e="ENVMAP_BLENDING_ADD";break}return e}function ox(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function ax(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=nx(t),c=ix(t),u=sx(t),h=rx(t),d=ox(t),f=K_(t),_=j_(r),g=i.createProgram();let m,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(or).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(or).join(`
`),p.length>0&&(p+=`
`)):(m=[fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(or).join(`
`),p=[fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==xi?"#define TONE_MAPPING":"",t.toneMapping!==xi?Xe.tonemapping_pars_fragment:"",t.toneMapping!==xi?q_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,X_("linearToOutputTexel",t.outputColorSpace),Y_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(or).join(`
`)),o=Xl(o),o=hu(o,t),o=uu(o,t),a=Xl(a),a=hu(a,t),a=uu(a,t),o=du(o),a=du(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const M=x+m+o,v=x+p+a,w=au(i,i.VERTEX_SHADER,M),b=au(i,i.FRAGMENT_SHADER,v);i.attachShader(g,w),i.attachShader(g,b),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function E(R){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(g).trim(),I=i.getShaderInfoLog(w).trim(),U=i.getShaderInfoLog(b).trim();let H=!0,V=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,w,b);else{const Z=cu(i,w,"vertex"),k=cu(i,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+Z+`
`+k)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(I===""||U==="")&&(V=!1);V&&(R.diagnostics={runnable:H,programLog:N,vertexShader:{log:I,prefix:m},fragmentShader:{log:U,prefix:p}})}i.deleteShader(w),i.deleteShader(b),C=new Eo(i,g),S=$_(i,g)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(g,H_)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=G_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=b,this}let lx=0;class cx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new hx(e),t.set(e,n)),n}}class hx{constructor(e){this.id=lx++,this.code=e,this.usedTimes=0}}function ux(s,e,t,n,i,r,o){const a=new pd,l=new cx,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,y,R,N,I){const U=N.fog,H=I.geometry,V=S.isMeshStandardMaterial?N.environment:null,Z=(S.isMeshStandardMaterial?t:e).get(S.envMap||V),k=Z&&Z.mapping===Xo?Z.image.height:null,te=_[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const le=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,pe=le!==void 0?le.length:0;let Pe=0;H.morphAttributes.position!==void 0&&(Pe=1),H.morphAttributes.normal!==void 0&&(Pe=2),H.morphAttributes.color!==void 0&&(Pe=3);let He,Y,ce,be;if(te){const dt=Pn[te];He=dt.vertexShader,Y=dt.fragmentShader}else He=S.vertexShader,Y=S.fragmentShader,l.update(S),ce=l.getVertexShaderID(S),be=l.getFragmentShaderID(S);const he=s.getRenderTarget(),we=s.state.buffers.depth.getReversed(),Je=I.isInstancedMesh===!0,$=I.isBatchedMesh===!0,Ie=!!S.map,je=!!S.matcap,Fe=!!Z,D=!!S.aoMap,St=!!S.lightMap,Ye=!!S.bumpMap,Qe=!!S.normalMap,Ae=!!S.displacementMap,vt=!!S.emissiveMap,Ee=!!S.metalnessMap,P=!!S.roughnessMap,T=S.anisotropy>0,G=S.clearcoat>0,J=S.dispersion>0,ne=S.iridescence>0,j=S.sheen>0,Te=S.transmission>0,me=T&&!!S.anisotropyMap,ve=G&&!!S.clearcoatMap,it=G&&!!S.clearcoatNormalMap,ae=G&&!!S.clearcoatRoughnessMap,ye=ne&&!!S.iridescenceMap,Ue=ne&&!!S.iridescenceThicknessMap,Oe=j&&!!S.sheenColorMap,Me=j&&!!S.sheenRoughnessMap,et=!!S.specularMap,We=!!S.specularColorMap,_t=!!S.specularIntensityMap,O=Te&&!!S.transmissionMap,de=Te&&!!S.thicknessMap,q=!!S.gradientMap,Q=!!S.alphaMap,_e=S.alphaTest>0,ge=!!S.alphaHash,Ge=!!S.extensions;let bt=xi;S.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(bt=s.toneMapping);const zt={shaderID:te,shaderType:S.type,shaderName:S.name,vertexShader:He,fragmentShader:Y,defines:S.defines,customVertexShaderID:ce,customFragmentShaderID:be,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:$,batchingColor:$&&I._colorsTexture!==null,instancing:Je,instancingColor:Je&&I.instanceColor!==null,instancingMorph:Je&&I.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:he===null?s.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Bt,alphaToCoverage:!!S.alphaToCoverage,map:Ie,matcap:je,envMap:Fe,envMapMode:Fe&&Z.mapping,envMapCubeUVHeight:k,aoMap:D,lightMap:St,bumpMap:Ye,normalMap:Qe,displacementMap:d&&Ae,emissiveMap:vt,normalMapObjectSpace:Qe&&S.normalMapType===s0,normalMapTangentSpace:Qe&&S.normalMapType===Ko,metalnessMap:Ee,roughnessMap:P,anisotropy:T,anisotropyMap:me,clearcoat:G,clearcoatMap:ve,clearcoatNormalMap:it,clearcoatRoughnessMap:ae,dispersion:J,iridescence:ne,iridescenceMap:ye,iridescenceThicknessMap:Ue,sheen:j,sheenColorMap:Oe,sheenRoughnessMap:Me,specularMap:et,specularColorMap:We,specularIntensityMap:_t,transmission:Te,transmissionMap:O,thicknessMap:de,gradientMap:q,opaque:S.transparent===!1&&S.blending===Ss&&S.alphaToCoverage===!1,alphaMap:Q,alphaTest:_e,alphaHash:ge,combine:S.combine,mapUv:Ie&&g(S.map.channel),aoMapUv:D&&g(S.aoMap.channel),lightMapUv:St&&g(S.lightMap.channel),bumpMapUv:Ye&&g(S.bumpMap.channel),normalMapUv:Qe&&g(S.normalMap.channel),displacementMapUv:Ae&&g(S.displacementMap.channel),emissiveMapUv:vt&&g(S.emissiveMap.channel),metalnessMapUv:Ee&&g(S.metalnessMap.channel),roughnessMapUv:P&&g(S.roughnessMap.channel),anisotropyMapUv:me&&g(S.anisotropyMap.channel),clearcoatMapUv:ve&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:it&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Me&&g(S.sheenRoughnessMap.channel),specularMapUv:et&&g(S.specularMap.channel),specularColorMapUv:We&&g(S.specularColorMap.channel),specularIntensityMapUv:_t&&g(S.specularIntensityMap.channel),transmissionMapUv:O&&g(S.transmissionMap.channel),thicknessMapUv:de&&g(S.thicknessMap.channel),alphaMapUv:Q&&g(S.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Qe||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!H.attributes.uv&&(Ie||Q),fog:!!U,useFog:S.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:we,skinning:I.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:Pe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:bt,decodeVideoTexture:Ie&&S.map.isVideoTexture===!0&&tt.getTransfer(S.map.colorSpace)===mt,decodeVideoTextureEmissive:vt&&S.emissiveMap.isVideoTexture===!0&&tt.getTransfer(S.emissiveMap.colorSpace)===mt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ot,flipSided:S.side===Pt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ge&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&S.extensions.multiDraw===!0||$)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function p(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)y.push(R),y.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(x(y,S),M(y,S),y.push(s.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function x(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const y=_[S.type];let R;if(y){const N=Pn[y];R=$0.clone(N.uniforms)}else R=S.uniforms;return R}function w(S,y){let R;for(let N=0,I=u.length;N<I;N++){const U=u[N];if(U.cacheKey===y){R=U,++R.usedTimes;break}}return R===void 0&&(R=new ax(s,y,S,r),u.push(R)),R}function b(S){if(--S.usedTimes===0){const y=u.indexOf(S);u[y]=u[u.length-1],u.pop(),S.destroy()}}function E(S){l.remove(S)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:w,releaseProgram:b,releaseShaderCache:E,programs:u,dispose:C}}function dx(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function fx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function pu(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function mu(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,f,_,g,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:_,renderOrder:h.renderOrder,z:g,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=_,p.renderOrder=h.renderOrder,p.z=g,p.group=m),e++,p}function a(h,d,f,_,g,m){const p=o(h,d,f,_,g,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(h,d,f,_,g,m){const p=o(h,d,f,_,g,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||fx),n.length>1&&n.sort(d||pu),i.length>1&&i.sort(d||pu)}function u(){for(let h=e,d=s.length;h<d;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function px(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new mu,s.set(n,[o])):i>=r.length?(o=new mu,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function mx(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new se};break;case"SpotLight":t={position:new L,direction:new L,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new se,groundColor:new se};break;case"RectAreaLight":t={color:new se,position:new L,halfWidth:new L,halfHeight:new L};break}return s[e.id]=t,t}}}function gx(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let _x=0;function xx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function vx(s){const e=new mx,t=gx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new L);const i=new L,r=new Ce,o=new Ce;function a(c){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,_=0,g=0,m=0,p=0,x=0,M=0,v=0,w=0,b=0,E=0;c.sort(xx);for(let S=0,y=c.length;S<y;S++){const R=c[S],N=R.color,I=R.intensity,U=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=N.r*I,h+=N.g*I,d+=N.b*I;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],I);E++}else if(R.isDirectionalLight){const V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Z=R.shadow,k=t.get(R);k.shadowIntensity=Z.intensity,k.shadowBias=Z.bias,k.shadowNormalBias=Z.normalBias,k.shadowRadius=Z.radius,k.shadowMapSize=Z.mapSize,n.directionalShadow[f]=k,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=R.shadow.matrix,x++}n.directional[f]=V,f++}else if(R.isSpotLight){const V=e.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(N).multiplyScalar(I),V.distance=U,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[g]=V;const Z=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,Z.updateMatrices(R),R.castShadow&&b++),n.spotLightMatrix[g]=Z.matrix,R.castShadow){const k=t.get(R);k.shadowIntensity=Z.intensity,k.shadowBias=Z.bias,k.shadowNormalBias=Z.normalBias,k.shadowRadius=Z.radius,k.shadowMapSize=Z.mapSize,n.spotShadow[g]=k,n.spotShadowMap[g]=H,v++}g++}else if(R.isRectAreaLight){const V=e.get(R);V.color.copy(N).multiplyScalar(I),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=V,m++}else if(R.isPointLight){const V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){const Z=R.shadow,k=t.get(R);k.shadowIntensity=Z.intensity,k.shadowBias=Z.bias,k.shadowNormalBias=Z.normalBias,k.shadowRadius=Z.radius,k.shadowMapSize=Z.mapSize,k.shadowCameraNear=Z.camera.near,k.shadowCameraFar=Z.camera.far,n.pointShadow[_]=k,n.pointShadowMap[_]=H,n.pointShadowMatrix[_]=R.shadow.matrix,M++}n.point[_]=V,_++}else if(R.isHemisphereLight){const V=e.get(R);V.skyColor.copy(R.color).multiplyScalar(I),V.groundColor.copy(R.groundColor).multiplyScalar(I),n.hemi[p]=V,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ue.LTC_FLOAT_1,n.rectAreaLTC2=ue.LTC_FLOAT_2):(n.rectAreaLTC1=ue.LTC_HALF_1,n.rectAreaLTC2=ue.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==f||C.pointLength!==_||C.spotLength!==g||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==x||C.numPointShadows!==M||C.numSpotShadows!==v||C.numSpotMaps!==w||C.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+w-b,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,C.directionalLength=f,C.pointLength=_,C.spotLength=g,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=x,C.numPointShadows=M,C.numSpotShadows=v,C.numSpotMaps=w,C.numLightProbes=E,n.version=_x++)}function l(c,u){let h=0,d=0,f=0,_=0,g=0;const m=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const M=c[p];if(M.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),h++}else if(M.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),f++}else if(M.isRectAreaLight){const v=n.rectArea[_];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const v=n.hemi[g];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:a,setupView:l,state:n}}function gu(s){const e=new vx(s),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function yx(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new gu(s),e.set(i,[a])):r>=o.length?(a=new gu(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const Mx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sx=`uniform sampler2D shadow_pass;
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
}`;function bx(s,e,t){let n=new _c;const i=new ie,r=new ie,o=new $e,a=new Jo({depthPacking:Yo}),l=new Sp,c={},u=t.maxTextureSize,h={[Cn]:Pt,[Pt]:Cn,[Ot]:Ot},d=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Mx,fragmentShader:Sx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const _=new rt;_.setAttribute("position",new Lt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Ze(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ju;let p=this.type;this.render=function(b,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;const S=s.getRenderTarget(),y=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),N=s.state;N.setBlending(_i),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const I=p!==Kn&&this.type===Kn,U=p===Kn&&this.type!==Kn;for(let H=0,V=b.length;H<V;H++){const Z=b[H],k=Z.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);const te=k.getFrameExtents();if(i.multiply(te),r.copy(k.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/te.x),i.x=r.x*te.x,k.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/te.y),i.y=r.y*te.y,k.mapSize.y=r.y)),k.map===null||I===!0||U===!0){const pe=this.type!==Kn?{minFilter:Vt,magFilter:Vt}:{};k.map!==null&&k.map.dispose(),k.map=new yi(i.x,i.y,pe),k.map.texture.name=Z.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();const le=k.getViewportCount();for(let pe=0;pe<le;pe++){const Pe=k.getViewport(pe);o.set(r.x*Pe.x,r.y*Pe.y,r.x*Pe.z,r.y*Pe.w),N.viewport(o),k.updateMatrices(Z,pe),n=k.getFrustum(),v(E,C,k.camera,Z,this.type)}k.isPointLightShadow!==!0&&this.type===Kn&&x(k,C),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,y,R)};function x(b,E){const C=e.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new yi(i.x,i.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(E,null,C,d,g,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(E,null,C,f,g,null)}function M(b,E,C,S){let y=null;const R=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(R!==void 0)y=R;else if(y=C.isPointLight===!0?l:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const N=y.uuid,I=E.uuid;let U=c[N];U===void 0&&(U={},c[N]=U);let H=U[I];H===void 0&&(H=y.clone(),U[I]=H,E.addEventListener("dispose",w)),y=H}if(y.visible=E.visible,y.wireframe=E.wireframe,S===Kn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:h[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=s.properties.get(y);N.light=C}return y}function v(b,E,C,S,y){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&y===Kn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);const I=e.update(b),U=b.material;if(Array.isArray(U)){const H=I.groups;for(let V=0,Z=H.length;V<Z;V++){const k=H[V],te=U[k.materialIndex];if(te&&te.visible){const le=M(b,te,S,y);b.onBeforeShadow(s,b,E,C,I,le,k),s.renderBufferDirect(C,null,I,le,b,k),b.onAfterShadow(s,b,E,C,I,le,k)}}}else if(U.visible){const H=M(b,U,S,y);b.onBeforeShadow(s,b,E,C,I,H,null),s.renderBufferDirect(C,null,I,H,b,null),b.onAfterShadow(s,b,E,C,I,H,null)}}const N=b.children;for(let I=0,U=N.length;I<U;I++)v(N[I],E,C,S,y)}function w(b){b.target.removeEventListener("dispose",w);for(const C in c){const S=c[C],y=b.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const wx={[ol]:al,[ll]:ul,[cl]:dl,[As]:hl,[al]:ol,[ul]:ll,[dl]:cl,[hl]:As};function Tx(s,e){function t(){let O=!1;const de=new $e;let q=null;const Q=new $e(0,0,0,0);return{setMask:function(_e){q!==_e&&!O&&(s.colorMask(_e,_e,_e,_e),q=_e)},setLocked:function(_e){O=_e},setClear:function(_e,ge,Ge,bt,zt){zt===!0&&(_e*=bt,ge*=bt,Ge*=bt),de.set(_e,ge,Ge,bt),Q.equals(de)===!1&&(s.clearColor(_e,ge,Ge,bt),Q.copy(de))},reset:function(){O=!1,q=null,Q.set(-1,0,0,0)}}}function n(){let O=!1,de=!1,q=null,Q=null,_e=null;return{setReversed:function(ge){if(de!==ge){const Ge=e.get("EXT_clip_control");de?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT);const bt=_e;_e=null,this.setClear(bt)}de=ge},getReversed:function(){return de},setTest:function(ge){ge?he(s.DEPTH_TEST):we(s.DEPTH_TEST)},setMask:function(ge){q!==ge&&!O&&(s.depthMask(ge),q=ge)},setFunc:function(ge){if(de&&(ge=wx[ge]),Q!==ge){switch(ge){case ol:s.depthFunc(s.NEVER);break;case al:s.depthFunc(s.ALWAYS);break;case ll:s.depthFunc(s.LESS);break;case As:s.depthFunc(s.LEQUAL);break;case cl:s.depthFunc(s.EQUAL);break;case hl:s.depthFunc(s.GEQUAL);break;case ul:s.depthFunc(s.GREATER);break;case dl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Q=ge}},setLocked:function(ge){O=ge},setClear:function(ge){_e!==ge&&(de&&(ge=1-ge),s.clearDepth(ge),_e=ge)},reset:function(){O=!1,q=null,Q=null,_e=null,de=!1}}}function i(){let O=!1,de=null,q=null,Q=null,_e=null,ge=null,Ge=null,bt=null,zt=null;return{setTest:function(dt){O||(dt?he(s.STENCIL_TEST):we(s.STENCIL_TEST))},setMask:function(dt){de!==dt&&!O&&(s.stencilMask(dt),de=dt)},setFunc:function(dt,vn,kn){(q!==dt||Q!==vn||_e!==kn)&&(s.stencilFunc(dt,vn,kn),q=dt,Q=vn,_e=kn)},setOp:function(dt,vn,kn){(ge!==dt||Ge!==vn||bt!==kn)&&(s.stencilOp(dt,vn,kn),ge=dt,Ge=vn,bt=kn)},setLocked:function(dt){O=dt},setClear:function(dt){zt!==dt&&(s.clearStencil(dt),zt=dt)},reset:function(){O=!1,de=null,q=null,Q=null,_e=null,ge=null,Ge=null,bt=null,zt=null}}}const r=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],_=null,g=!1,m=null,p=null,x=null,M=null,v=null,w=null,b=null,E=new se(0,0,0),C=0,S=!1,y=null,R=null,N=null,I=null,U=null;const H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Z=0;const k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(k)[1]),V=Z>=1):k.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),V=Z>=2);let te=null,le={};const pe=s.getParameter(s.SCISSOR_BOX),Pe=s.getParameter(s.VIEWPORT),He=new $e().fromArray(pe),Y=new $e().fromArray(Pe);function ce(O,de,q,Q){const _e=new Uint8Array(4),ge=s.createTexture();s.bindTexture(O,ge),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ge=0;Ge<q;Ge++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(de,0,s.RGBA,1,1,Q,0,s.RGBA,s.UNSIGNED_BYTE,_e):s.texImage2D(de+Ge,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,_e);return ge}const be={};be[s.TEXTURE_2D]=ce(s.TEXTURE_2D,s.TEXTURE_2D,1),be[s.TEXTURE_CUBE_MAP]=ce(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[s.TEXTURE_2D_ARRAY]=ce(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),be[s.TEXTURE_3D]=ce(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(s.DEPTH_TEST),o.setFunc(As),Ye(!1),Qe(jc),he(s.CULL_FACE),D(_i);function he(O){u[O]!==!0&&(s.enable(O),u[O]=!0)}function we(O){u[O]!==!1&&(s.disable(O),u[O]=!1)}function Je(O,de){return h[O]!==de?(s.bindFramebuffer(O,de),h[O]=de,O===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=de),O===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=de),!0):!1}function $(O,de){let q=f,Q=!1;if(O){q=d.get(de),q===void 0&&(q=[],d.set(de,q));const _e=O.textures;if(q.length!==_e.length||q[0]!==s.COLOR_ATTACHMENT0){for(let ge=0,Ge=_e.length;ge<Ge;ge++)q[ge]=s.COLOR_ATTACHMENT0+ge;q.length=_e.length,Q=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,Q=!0);Q&&s.drawBuffers(q)}function Ie(O){return _!==O?(s.useProgram(O),_=O,!0):!1}const je={[zi]:s.FUNC_ADD,[Lf]:s.FUNC_SUBTRACT,[If]:s.FUNC_REVERSE_SUBTRACT};je[Df]=s.MIN,je[Nf]=s.MAX;const Fe={[Zu]:s.ZERO,[rl]:s.ONE,[Uf]:s.SRC_COLOR,[Co]:s.SRC_ALPHA,[Hf]:s.SRC_ALPHA_SATURATE,[zf]:s.DST_COLOR,[Of]:s.DST_ALPHA,[Ff]:s.ONE_MINUS_SRC_COLOR,[gr]:s.ONE_MINUS_SRC_ALPHA,[kf]:s.ONE_MINUS_DST_COLOR,[Bf]:s.ONE_MINUS_DST_ALPHA,[Gf]:s.CONSTANT_COLOR,[Vf]:s.ONE_MINUS_CONSTANT_COLOR,[Wf]:s.CONSTANT_ALPHA,[Xf]:s.ONE_MINUS_CONSTANT_ALPHA};function D(O,de,q,Q,_e,ge,Ge,bt,zt,dt){if(O===_i){g===!0&&(we(s.BLEND),g=!1);return}if(g===!1&&(he(s.BLEND),g=!0),O!==ic){if(O!==m||dt!==S){if((p!==zi||v!==zi)&&(s.blendEquation(s.FUNC_ADD),p=zi,v=zi),dt)switch(O){case Ss:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $c:s.blendFunc(s.ONE,s.ONE);break;case Zc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Jc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ss:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case $c:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Zc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Jc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,M=null,w=null,b=null,E.set(0,0,0),C=0,m=O,S=dt}return}_e=_e||de,ge=ge||q,Ge=Ge||Q,(de!==p||_e!==v)&&(s.blendEquationSeparate(je[de],je[_e]),p=de,v=_e),(q!==x||Q!==M||ge!==w||Ge!==b)&&(s.blendFuncSeparate(Fe[q],Fe[Q],Fe[ge],Fe[Ge]),x=q,M=Q,w=ge,b=Ge),(bt.equals(E)===!1||zt!==C)&&(s.blendColor(bt.r,bt.g,bt.b,zt),E.copy(bt),C=zt),m=O,S=!1}function St(O,de){O.side===Ot?we(s.CULL_FACE):he(s.CULL_FACE);let q=O.side===Pt;de&&(q=!q),Ye(q),O.blending===Ss&&O.transparent===!1?D(_i):D(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const Q=O.stencilWrite;a.setTest(Q),Q&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),vt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?he(s.SAMPLE_ALPHA_TO_COVERAGE):we(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(O){y!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),y=O)}function Qe(O){O!==Cf?(he(s.CULL_FACE),O!==R&&(O===jc?s.cullFace(s.BACK):O===Pf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):we(s.CULL_FACE),R=O}function Ae(O){O!==N&&(V&&s.lineWidth(O),N=O)}function vt(O,de,q){O?(he(s.POLYGON_OFFSET_FILL),(I!==de||U!==q)&&(s.polygonOffset(de,q),I=de,U=q)):we(s.POLYGON_OFFSET_FILL)}function Ee(O){O?he(s.SCISSOR_TEST):we(s.SCISSOR_TEST)}function P(O){O===void 0&&(O=s.TEXTURE0+H-1),te!==O&&(s.activeTexture(O),te=O)}function T(O,de,q){q===void 0&&(te===null?q=s.TEXTURE0+H-1:q=te);let Q=le[q];Q===void 0&&(Q={type:void 0,texture:void 0},le[q]=Q),(Q.type!==O||Q.texture!==de)&&(te!==q&&(s.activeTexture(q),te=q),s.bindTexture(O,de||be[O]),Q.type=O,Q.texture=de)}function G(){const O=le[te];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function J(){try{s.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ne(){try{s.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function j(){try{s.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Te(){try{s.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function me(){try{s.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ve(){try{s.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function it(){try{s.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ae(){try{s.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ye(){try{s.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ue(){try{s.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Oe(O){He.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),He.copy(O))}function Me(O){Y.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),Y.copy(O))}function et(O,de){let q=c.get(de);q===void 0&&(q=new WeakMap,c.set(de,q));let Q=q.get(O);Q===void 0&&(Q=s.getUniformBlockIndex(de,O.name),q.set(O,Q))}function We(O,de){const Q=c.get(de).get(O);l.get(de)!==Q&&(s.uniformBlockBinding(de,Q,O.__bindingPointIndex),l.set(de,Q))}function _t(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},te=null,le={},h={},d=new WeakMap,f=[],_=null,g=!1,m=null,p=null,x=null,M=null,v=null,w=null,b=null,E=new se(0,0,0),C=0,S=!1,y=null,R=null,N=null,I=null,U=null,He.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:we,bindFramebuffer:Je,drawBuffers:$,useProgram:Ie,setBlending:D,setMaterial:St,setFlipSided:Ye,setCullFace:Qe,setLineWidth:Ae,setPolygonOffset:vt,setScissorTest:Ee,activeTexture:P,bindTexture:T,unbindTexture:G,compressedTexImage2D:J,compressedTexImage3D:ne,texImage2D:ye,texImage3D:Ue,updateUBOMapping:et,uniformBlockBinding:We,texStorage2D:it,texStorage3D:ae,texSubImage2D:j,texSubImage3D:Te,compressedTexSubImage2D:me,compressedTexSubImage3D:ve,scissor:Oe,viewport:Me,reset:_t}}function Ex(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,T){return f?new OffscreenCanvas(P,T):yr("canvas")}function g(P,T,G){let J=1;const ne=Ee(P);if((ne.width>G||ne.height>G)&&(J=G/Math.max(ne.width,ne.height)),J<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const j=Math.floor(J*ne.width),Te=Math.floor(J*ne.height);h===void 0&&(h=_(j,Te));const me=T?_(j,Te):h;return me.width=j,me.height=Te,me.getContext("2d").drawImage(P,0,0,j,Te),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+j+"x"+Te+")."),me}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(P,T,G,J,ne=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let j=T;if(T===s.RED&&(G===s.FLOAT&&(j=s.R32F),G===s.HALF_FLOAT&&(j=s.R16F),G===s.UNSIGNED_BYTE&&(j=s.R8)),T===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.R8UI),G===s.UNSIGNED_SHORT&&(j=s.R16UI),G===s.UNSIGNED_INT&&(j=s.R32UI),G===s.BYTE&&(j=s.R8I),G===s.SHORT&&(j=s.R16I),G===s.INT&&(j=s.R32I)),T===s.RG&&(G===s.FLOAT&&(j=s.RG32F),G===s.HALF_FLOAT&&(j=s.RG16F),G===s.UNSIGNED_BYTE&&(j=s.RG8)),T===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.RG8UI),G===s.UNSIGNED_SHORT&&(j=s.RG16UI),G===s.UNSIGNED_INT&&(j=s.RG32UI),G===s.BYTE&&(j=s.RG8I),G===s.SHORT&&(j=s.RG16I),G===s.INT&&(j=s.RG32I)),T===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.RGB8UI),G===s.UNSIGNED_SHORT&&(j=s.RGB16UI),G===s.UNSIGNED_INT&&(j=s.RGB32UI),G===s.BYTE&&(j=s.RGB8I),G===s.SHORT&&(j=s.RGB16I),G===s.INT&&(j=s.RGB32I)),T===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),G===s.UNSIGNED_INT&&(j=s.RGBA32UI),G===s.BYTE&&(j=s.RGBA8I),G===s.SHORT&&(j=s.RGBA16I),G===s.INT&&(j=s.RGBA32I)),T===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),T===s.RGBA){const Te=ne?Lo:tt.getTransfer(J);G===s.FLOAT&&(j=s.RGBA32F),G===s.HALF_FLOAT&&(j=s.RGBA16F),G===s.UNSIGNED_BYTE&&(j=Te===mt?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function v(P,T){let G;return P?T===null||T===Gi||T===Ps?G=s.DEPTH24_STENCIL8:T===An?G=s.DEPTH32F_STENCIL8:T===_r&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Gi||T===Ps?G=s.DEPTH_COMPONENT24:T===An?G=s.DEPTH_COMPONENT32F:T===_r&&(G=s.DEPTH_COMPONENT16),G}function w(P,T){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Vt&&P.minFilter!==on?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function b(P){const T=P.target;T.removeEventListener("dispose",b),C(T),T.isVideoTexture&&u.delete(T)}function E(P){const T=P.target;T.removeEventListener("dispose",E),y(T)}function C(P){const T=n.get(P);if(T.__webglInit===void 0)return;const G=P.source,J=d.get(G);if(J){const ne=J[T.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&S(P),Object.keys(J).length===0&&d.delete(G)}n.remove(P)}function S(P){const T=n.get(P);s.deleteTexture(T.__webglTexture);const G=P.source,J=d.get(G);delete J[T.__cacheKey],o.memory.textures--}function y(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(T.__webglFramebuffer[J]))for(let ne=0;ne<T.__webglFramebuffer[J].length;ne++)s.deleteFramebuffer(T.__webglFramebuffer[J][ne]);else s.deleteFramebuffer(T.__webglFramebuffer[J]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[J])}else{if(Array.isArray(T.__webglFramebuffer))for(let J=0;J<T.__webglFramebuffer.length;J++)s.deleteFramebuffer(T.__webglFramebuffer[J]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let J=0;J<T.__webglColorRenderbuffer.length;J++)T.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[J]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const G=P.textures;for(let J=0,ne=G.length;J<ne;J++){const j=n.get(G[J]);j.__webglTexture&&(s.deleteTexture(j.__webglTexture),o.memory.textures--),n.remove(G[J])}n.remove(P)}let R=0;function N(){R=0}function I(){const P=R;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),R+=1,P}function U(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function H(P,T){const G=n.get(P);if(P.isVideoTexture&&Ae(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){const J=P.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,P,T);return}}t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+T)}function V(P,T){const G=n.get(P);if(P.version>0&&G.__version!==P.version){Y(G,P,T);return}t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+T)}function Z(P,T){const G=n.get(P);if(P.version>0&&G.__version!==P.version){Y(G,P,T);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+T)}function k(P,T){const G=n.get(P);if(P.version>0&&G.__version!==P.version){ce(G,P,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+T)}const te={[In]:s.REPEAT,[mi]:s.CLAMP_TO_EDGE,[Po]:s.MIRRORED_REPEAT},le={[Vt]:s.NEAREST,[ed]:s.NEAREST_MIPMAP_NEAREST,[rr]:s.NEAREST_MIPMAP_LINEAR,[on]:s.LINEAR,[yo]:s.LINEAR_MIPMAP_NEAREST,[Jn]:s.LINEAR_MIPMAP_LINEAR},pe={[r0]:s.NEVER,[u0]:s.ALWAYS,[o0]:s.LESS,[ud]:s.LEQUAL,[a0]:s.EQUAL,[h0]:s.GEQUAL,[l0]:s.GREATER,[c0]:s.NOTEQUAL};function Pe(P,T){if(T.type===An&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===on||T.magFilter===yo||T.magFilter===rr||T.magFilter===Jn||T.minFilter===on||T.minFilter===yo||T.minFilter===rr||T.minFilter===Jn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,te[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,te[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,te[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,le[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,le[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,pe[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Vt||T.minFilter!==rr&&T.minFilter!==Jn||T.type===An&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function He(P,T){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",b));const J=T.source;let ne=d.get(J);ne===void 0&&(ne={},d.set(J,ne));const j=U(T);if(j!==P.__cacheKey){ne[j]===void 0&&(ne[j]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ne[j].usedTimes++;const Te=ne[P.__cacheKey];Te!==void 0&&(ne[P.__cacheKey].usedTimes--,Te.usedTimes===0&&S(T)),P.__cacheKey=j,P.__webglTexture=ne[j].texture}return G}function Y(P,T,G){let J=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(J=s.TEXTURE_3D);const ne=He(P,T),j=T.source;t.bindTexture(J,P.__webglTexture,s.TEXTURE0+G);const Te=n.get(j);if(j.version!==Te.__version||ne===!0){t.activeTexture(s.TEXTURE0+G);const me=tt.getPrimaries(tt.workingColorSpace),ve=T.colorSpace===pi?null:tt.getPrimaries(T.colorSpace),it=T.colorSpace===pi||me===ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let ae=g(T.image,!1,i.maxTextureSize);ae=vt(T,ae);const ye=r.convert(T.format,T.colorSpace),Ue=r.convert(T.type);let Oe=M(T.internalFormat,ye,Ue,T.colorSpace,T.isVideoTexture);Pe(J,T);let Me;const et=T.mipmaps,We=T.isVideoTexture!==!0,_t=Te.__version===void 0||ne===!0,O=j.dataReady,de=w(T,ae);if(T.isDepthTexture)Oe=v(T.format===Ls,T.type),_t&&(We?t.texStorage2D(s.TEXTURE_2D,1,Oe,ae.width,ae.height):t.texImage2D(s.TEXTURE_2D,0,Oe,ae.width,ae.height,0,ye,Ue,null));else if(T.isDataTexture)if(et.length>0){We&&_t&&t.texStorage2D(s.TEXTURE_2D,de,Oe,et[0].width,et[0].height);for(let q=0,Q=et.length;q<Q;q++)Me=et[q],We?O&&t.texSubImage2D(s.TEXTURE_2D,q,0,0,Me.width,Me.height,ye,Ue,Me.data):t.texImage2D(s.TEXTURE_2D,q,Oe,Me.width,Me.height,0,ye,Ue,Me.data);T.generateMipmaps=!1}else We?(_t&&t.texStorage2D(s.TEXTURE_2D,de,Oe,ae.width,ae.height),O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ae.width,ae.height,ye,Ue,ae.data)):t.texImage2D(s.TEXTURE_2D,0,Oe,ae.width,ae.height,0,ye,Ue,ae.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){We&&_t&&t.texStorage3D(s.TEXTURE_2D_ARRAY,de,Oe,et[0].width,et[0].height,ae.depth);for(let q=0,Q=et.length;q<Q;q++)if(Me=et[q],T.format!==mn)if(ye!==null)if(We){if(O)if(T.layerUpdates.size>0){const _e=qh(Me.width,Me.height,T.format,T.type);for(const ge of T.layerUpdates){const Ge=Me.data.subarray(ge*_e/Me.data.BYTES_PER_ELEMENT,(ge+1)*_e/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,ge,Me.width,Me.height,1,ye,Ge)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,Me.width,Me.height,ae.depth,ye,Me.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,Oe,Me.width,Me.height,ae.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?O&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,Me.width,Me.height,ae.depth,ye,Ue,Me.data):t.texImage3D(s.TEXTURE_2D_ARRAY,q,Oe,Me.width,Me.height,ae.depth,0,ye,Ue,Me.data)}else{We&&_t&&t.texStorage2D(s.TEXTURE_2D,de,Oe,et[0].width,et[0].height);for(let q=0,Q=et.length;q<Q;q++)Me=et[q],T.format!==mn?ye!==null?We?O&&t.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,Me.width,Me.height,ye,Me.data):t.compressedTexImage2D(s.TEXTURE_2D,q,Oe,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?O&&t.texSubImage2D(s.TEXTURE_2D,q,0,0,Me.width,Me.height,ye,Ue,Me.data):t.texImage2D(s.TEXTURE_2D,q,Oe,Me.width,Me.height,0,ye,Ue,Me.data)}else if(T.isDataArrayTexture)if(We){if(_t&&t.texStorage3D(s.TEXTURE_2D_ARRAY,de,Oe,ae.width,ae.height,ae.depth),O)if(T.layerUpdates.size>0){const q=qh(ae.width,ae.height,T.format,T.type);for(const Q of T.layerUpdates){const _e=ae.data.subarray(Q*q/ae.data.BYTES_PER_ELEMENT,(Q+1)*q/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Q,ae.width,ae.height,1,ye,Ue,_e)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ye,Ue,ae.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Oe,ae.width,ae.height,ae.depth,0,ye,Ue,ae.data);else if(T.isData3DTexture)We?(_t&&t.texStorage3D(s.TEXTURE_3D,de,Oe,ae.width,ae.height,ae.depth),O&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ye,Ue,ae.data)):t.texImage3D(s.TEXTURE_3D,0,Oe,ae.width,ae.height,ae.depth,0,ye,Ue,ae.data);else if(T.isFramebufferTexture){if(_t)if(We)t.texStorage2D(s.TEXTURE_2D,de,Oe,ae.width,ae.height);else{let q=ae.width,Q=ae.height;for(let _e=0;_e<de;_e++)t.texImage2D(s.TEXTURE_2D,_e,Oe,q,Q,0,ye,Ue,null),q>>=1,Q>>=1}}else if(et.length>0){if(We&&_t){const q=Ee(et[0]);t.texStorage2D(s.TEXTURE_2D,de,Oe,q.width,q.height)}for(let q=0,Q=et.length;q<Q;q++)Me=et[q],We?O&&t.texSubImage2D(s.TEXTURE_2D,q,0,0,ye,Ue,Me):t.texImage2D(s.TEXTURE_2D,q,Oe,ye,Ue,Me);T.generateMipmaps=!1}else if(We){if(_t){const q=Ee(ae);t.texStorage2D(s.TEXTURE_2D,de,Oe,q.width,q.height)}O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,ye,Ue,ae)}else t.texImage2D(s.TEXTURE_2D,0,Oe,ye,Ue,ae);m(T)&&p(J),Te.__version=j.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ce(P,T,G){if(T.image.length!==6)return;const J=He(P,T),ne=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+G);const j=n.get(ne);if(ne.version!==j.__version||J===!0){t.activeTexture(s.TEXTURE0+G);const Te=tt.getPrimaries(tt.workingColorSpace),me=T.colorSpace===pi?null:tt.getPrimaries(T.colorSpace),ve=T.colorSpace===pi||Te===me?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const it=T.isCompressedTexture||T.image[0].isCompressedTexture,ae=T.image[0]&&T.image[0].isDataTexture,ye=[];for(let Q=0;Q<6;Q++)!it&&!ae?ye[Q]=g(T.image[Q],!0,i.maxCubemapSize):ye[Q]=ae?T.image[Q].image:T.image[Q],ye[Q]=vt(T,ye[Q]);const Ue=ye[0],Oe=r.convert(T.format,T.colorSpace),Me=r.convert(T.type),et=M(T.internalFormat,Oe,Me,T.colorSpace),We=T.isVideoTexture!==!0,_t=j.__version===void 0||J===!0,O=ne.dataReady;let de=w(T,Ue);Pe(s.TEXTURE_CUBE_MAP,T);let q;if(it){We&&_t&&t.texStorage2D(s.TEXTURE_CUBE_MAP,de,et,Ue.width,Ue.height);for(let Q=0;Q<6;Q++){q=ye[Q].mipmaps;for(let _e=0;_e<q.length;_e++){const ge=q[_e];T.format!==mn?Oe!==null?We?O&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,0,0,ge.width,ge.height,Oe,ge.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,et,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,0,0,ge.width,ge.height,Oe,Me,ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e,et,ge.width,ge.height,0,Oe,Me,ge.data)}}}else{if(q=T.mipmaps,We&&_t){q.length>0&&de++;const Q=Ee(ye[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,de,et,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(ae){We?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ye[Q].width,ye[Q].height,Oe,Me,ye[Q].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,et,ye[Q].width,ye[Q].height,0,Oe,Me,ye[Q].data);for(let _e=0;_e<q.length;_e++){const Ge=q[_e].image[Q].image;We?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,0,0,Ge.width,Ge.height,Oe,Me,Ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,et,Ge.width,Ge.height,0,Oe,Me,Ge.data)}}else{We?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Oe,Me,ye[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,et,Oe,Me,ye[Q]);for(let _e=0;_e<q.length;_e++){const ge=q[_e];We?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,0,0,Oe,Me,ge.image[Q]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_e+1,et,Oe,Me,ge.image[Q])}}}m(T)&&p(s.TEXTURE_CUBE_MAP),j.__version=ne.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function be(P,T,G,J,ne,j){const Te=r.convert(G.format,G.colorSpace),me=r.convert(G.type),ve=M(G.internalFormat,Te,me,G.colorSpace),it=n.get(T),ae=n.get(G);if(ae.__renderTarget=T,!it.__hasExternalTextures){const ye=Math.max(1,T.width>>j),Ue=Math.max(1,T.height>>j);ne===s.TEXTURE_3D||ne===s.TEXTURE_2D_ARRAY?t.texImage3D(ne,j,ve,ye,Ue,T.depth,0,Te,me,null):t.texImage2D(ne,j,ve,ye,Ue,0,Te,me,null)}t.bindFramebuffer(s.FRAMEBUFFER,P),Qe(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,ne,ae.__webglTexture,0,Ye(T)):(ne===s.TEXTURE_2D||ne>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,ne,ae.__webglTexture,j),t.bindFramebuffer(s.FRAMEBUFFER,null)}function he(P,T,G){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){const J=T.depthTexture,ne=J&&J.isDepthTexture?J.type:null,j=v(T.stencilBuffer,ne),Te=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,me=Ye(T);Qe(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,me,j,T.width,T.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,me,j,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,j,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Te,s.RENDERBUFFER,P)}else{const J=T.textures;for(let ne=0;ne<J.length;ne++){const j=J[ne],Te=r.convert(j.format,j.colorSpace),me=r.convert(j.type),ve=M(j.internalFormat,Te,me,j.colorSpace),it=Ye(T);G&&Qe(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,it,ve,T.width,T.height):Qe(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,it,ve,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ve,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function we(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(T.depthTexture);J.__renderTarget=T,(!J.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),H(T.depthTexture,0);const ne=J.__webglTexture,j=Ye(T);if(T.depthTexture.format===bs)Qe(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ne,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ne,0);else if(T.depthTexture.format===Ls)Qe(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ne,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function Je(P){const T=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const J=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),J){const ne=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,J.removeEventListener("dispose",ne)};J.addEventListener("dispose",ne),T.__depthDisposeCallback=ne}T.__boundDepthTexture=J}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");we(T.__webglFramebuffer,P)}else if(G){T.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[J]),T.__webglDepthbuffer[J]===void 0)T.__webglDepthbuffer[J]=s.createRenderbuffer(),he(T.__webglDepthbuffer[J],P,!1);else{const ne=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=T.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,j)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),he(T.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ne),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,ne)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function $(P,T,G){const J=n.get(P);T!==void 0&&be(J.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Je(P)}function Ie(P){const T=P.texture,G=n.get(P),J=n.get(T);P.addEventListener("dispose",E);const ne=P.textures,j=P.isWebGLCubeRenderTarget===!0,Te=ne.length>1;if(Te||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=T.version,o.memory.textures++),j){G.__webglFramebuffer=[];for(let me=0;me<6;me++)if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer[me]=[];for(let ve=0;ve<T.mipmaps.length;ve++)G.__webglFramebuffer[me][ve]=s.createFramebuffer()}else G.__webglFramebuffer[me]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){G.__webglFramebuffer=[];for(let me=0;me<T.mipmaps.length;me++)G.__webglFramebuffer[me]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Te)for(let me=0,ve=ne.length;me<ve;me++){const it=n.get(ne[me]);it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&Qe(P)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let me=0;me<ne.length;me++){const ve=ne[me];G.__webglColorRenderbuffer[me]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[me]);const it=r.convert(ve.format,ve.colorSpace),ae=r.convert(ve.type),ye=M(ve.internalFormat,it,ae,ve.colorSpace,P.isXRRenderTarget===!0),Ue=Ye(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue,ye,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+me,s.RENDERBUFFER,G.__webglColorRenderbuffer[me])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),he(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(j){t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),Pe(s.TEXTURE_CUBE_MAP,T);for(let me=0;me<6;me++)if(T.mipmaps&&T.mipmaps.length>0)for(let ve=0;ve<T.mipmaps.length;ve++)be(G.__webglFramebuffer[me][ve],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,ve);else be(G.__webglFramebuffer[me],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(T)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Te){for(let me=0,ve=ne.length;me<ve;me++){const it=ne[me],ae=n.get(it);t.bindTexture(s.TEXTURE_2D,ae.__webglTexture),Pe(s.TEXTURE_2D,it),be(G.__webglFramebuffer,P,it,s.COLOR_ATTACHMENT0+me,s.TEXTURE_2D,0),m(it)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let me=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(me=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(me,J.__webglTexture),Pe(me,T),T.mipmaps&&T.mipmaps.length>0)for(let ve=0;ve<T.mipmaps.length;ve++)be(G.__webglFramebuffer[ve],P,T,s.COLOR_ATTACHMENT0,me,ve);else be(G.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,me,0);m(T)&&p(me),t.unbindTexture()}P.depthBuffer&&Je(P)}function je(P){const T=P.textures;for(let G=0,J=T.length;G<J;G++){const ne=T[G];if(m(ne)){const j=x(P),Te=n.get(ne).__webglTexture;t.bindTexture(j,Te),p(j),t.unbindTexture()}}}const Fe=[],D=[];function St(P){if(P.samples>0){if(Qe(P)===!1){const T=P.textures,G=P.width,J=P.height;let ne=s.COLOR_BUFFER_BIT;const j=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Te=n.get(P),me=T.length>1;if(me)for(let ve=0;ve<T.length;ve++)t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let ve=0;ve<T.length;ve++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ne|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ne|=s.STENCIL_BUFFER_BIT)),me){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);const it=n.get(T[ve]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,it,0)}s.blitFramebuffer(0,0,G,J,0,0,G,J,ne,s.NEAREST),l===!0&&(Fe.length=0,D.length=0,Fe.push(s.COLOR_ATTACHMENT0+ve),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Fe.push(j),D.push(j),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),me)for(let ve=0;ve<T.length;ve++){t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,Te.__webglColorRenderbuffer[ve]);const it=n.get(T[ve]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Te.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,it,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Ye(P){return Math.min(i.maxSamples,P.samples)}function Qe(P){const T=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ae(P){const T=o.render.frame;u.get(P)!==T&&(u.set(P,T),P.update())}function vt(P,T){const G=P.colorSpace,J=P.format,ne=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Bt&&G!==pi&&(tt.getTransfer(G)===mt?(J!==mn||ne!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),T}function Ee(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=N,this.setTexture2D=H,this.setTexture2DArray=V,this.setTexture3D=Z,this.setTextureCube=k,this.rebindTextures=$,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=be,this.useMultisampledRTT=Qe}function Ax(s,e){function t(n,i=pi){let r;const o=tt.getTransfer(i);if(n===ii)return s.UNSIGNED_BYTE;if(n===oc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===ac)return s.UNSIGNED_SHORT_5_5_5_1;if(n===id)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===td)return s.BYTE;if(n===nd)return s.SHORT;if(n===_r)return s.UNSIGNED_SHORT;if(n===rc)return s.INT;if(n===Gi)return s.UNSIGNED_INT;if(n===An)return s.FLOAT;if(n===Tr)return s.HALF_FLOAT;if(n===sd)return s.ALPHA;if(n===rd)return s.RGB;if(n===mn)return s.RGBA;if(n===od)return s.LUMINANCE;if(n===ad)return s.LUMINANCE_ALPHA;if(n===bs)return s.DEPTH_COMPONENT;if(n===Ls)return s.DEPTH_STENCIL;if(n===qo)return s.RED;if(n===lc)return s.RED_INTEGER;if(n===ld)return s.RG;if(n===cc)return s.RG_INTEGER;if(n===hc)return s.RGBA_INTEGER;if(n===Mo||n===So||n===bo||n===wo)if(o===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===So)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ml||n===gl||n===_l||n===xl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vl||n===yl||n===Ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vl||n===yl)return o===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ml)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sl||n===bl||n===wl||n===Tl||n===El||n===Al||n===Rl||n===Cl||n===Pl||n===Ll||n===Il||n===Dl||n===Nl||n===Ul)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===bl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Tl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===El)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Rl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ll)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Il)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Nl)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ul)return o===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===To||n===Fl||n===Ol)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===To)return o===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cd||n===Bl||n===zl||n===kl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===To)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===kl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const Rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cx=`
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

}`;class Px{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Ct,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new Qt({vertexShader:Rx,fragmentShader:Cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new en(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lx extends Bs{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,_=null;const g=new Px,m=t.getContextAttributes();let p=null,x=null;const M=[],v=[],w=new ie;let b=null;const E=new Yt;E.viewport=new $e;const C=new Yt;C.viewport=new $e;const S=[E,C],y=new Vp;let R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ce=M[Y];return ce===void 0&&(ce=new Ta,M[Y]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(Y){let ce=M[Y];return ce===void 0&&(ce=new Ta,M[Y]=ce),ce.getGripSpace()},this.getHand=function(Y){let ce=M[Y];return ce===void 0&&(ce=new Ta,M[Y]=ce),ce.getHandSpace()};function I(Y){const ce=v.indexOf(Y.inputSource);if(ce===-1)return;const be=M[ce];be!==void 0&&(be.update(Y.inputSource,Y.frame,c||o),be.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){i.removeEventListener("select",I),i.removeEventListener("selectstart",I),i.removeEventListener("selectend",I),i.removeEventListener("squeeze",I),i.removeEventListener("squeezestart",I),i.removeEventListener("squeezeend",I),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",H);for(let Y=0;Y<M.length;Y++){const ce=v[Y];ce!==null&&(v[Y]=null,M[Y].disconnect(ce))}R=null,N=null,g.reset(),e.setRenderTarget(p),f=null,d=null,h=null,i=null,x=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",I),i.addEventListener("selectstart",I),i.addEventListener("selectend",I),i.addEventListener("squeeze",I),i.addEventListener("squeezestart",I),i.addEventListener("squeezeend",I),i.addEventListener("end",U),i.addEventListener("inputsourceschange",H),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(w),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,he=null,we=null;m.depth&&(we=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=m.stencil?Ls:bs,he=m.stencil?Ps:Gi);const Je={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(Je),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new yi(d.textureWidth,d.textureHeight,{format:mn,type:ii,depthTexture:new Td(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const be={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,be),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new yi(f.framebufferWidth,f.framebufferHeight,{format:mn,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),He.setContext(i),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(Y){for(let ce=0;ce<Y.removed.length;ce++){const be=Y.removed[ce],he=v.indexOf(be);he>=0&&(v[he]=null,M[he].disconnect(be))}for(let ce=0;ce<Y.added.length;ce++){const be=Y.added[ce];let he=v.indexOf(be);if(he===-1){for(let Je=0;Je<M.length;Je++)if(Je>=v.length){v.push(be),he=Je;break}else if(v[Je]===null){v[Je]=be,he=Je;break}if(he===-1)break}const we=M[he];we&&we.connect(be)}}const V=new L,Z=new L;function k(Y,ce,be){V.setFromMatrixPosition(ce.matrixWorld),Z.setFromMatrixPosition(be.matrixWorld);const he=V.distanceTo(Z),we=ce.projectionMatrix.elements,Je=be.projectionMatrix.elements,$=we[14]/(we[10]-1),Ie=we[14]/(we[10]+1),je=(we[9]+1)/we[5],Fe=(we[9]-1)/we[5],D=(we[8]-1)/we[0],St=(Je[8]+1)/Je[0],Ye=$*D,Qe=$*St,Ae=he/(-D+St),vt=Ae*-D;if(ce.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(vt),Y.translateZ(Ae),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),we[10]===-1)Y.projectionMatrix.copy(ce.projectionMatrix),Y.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const Ee=$+Ae,P=Ie+Ae,T=Ye-vt,G=Qe+(he-vt),J=je*Ie/P*Ee,ne=Fe*Ie/P*Ee;Y.projectionMatrix.makePerspective(T,G,J,ne,Ee,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function te(Y,ce){ce===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ce.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let ce=Y.near,be=Y.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(be=g.depthFar)),y.near=C.near=E.near=ce,y.far=C.far=E.far=be,(R!==y.near||N!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,N=y.far),E.layers.mask=Y.layers.mask|2,C.layers.mask=Y.layers.mask|4,y.layers.mask=E.layers.mask|C.layers.mask;const he=Y.parent,we=y.cameras;te(y,he);for(let Je=0;Je<we.length;Je++)te(we[Je],he);we.length===2?k(y,E,C):y.projectionMatrix.copy(E.projectionMatrix),le(Y,y,he)};function le(Y,ce,be){be===null?Y.matrix.copy(ce.matrixWorld):(Y.matrix.copy(be.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ce.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ce.projectionMatrix),Y.projectionMatrixInverse.copy(ce.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Is*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(y)};let pe=null;function Pe(Y,ce){if(u=ce.getViewerPose(c||o),_=ce,u!==null){const be=u.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let he=!1;be.length!==y.cameras.length&&(y.cameras.length=0,he=!0);for(let $=0;$<be.length;$++){const Ie=be[$];let je=null;if(f!==null)je=f.getViewport(Ie);else{const D=h.getViewSubImage(d,Ie);je=D.viewport,$===0&&(e.setRenderTargetTextures(x,D.colorTexture,d.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(x))}let Fe=S[$];Fe===void 0&&(Fe=new Yt,Fe.layers.enable($),Fe.viewport=new $e,S[$]=Fe),Fe.matrix.fromArray(Ie.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Ie.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(je.x,je.y,je.width,je.height),$===0&&(y.matrix.copy(Fe.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),he===!0&&y.cameras.push(Fe)}const we=i.enabledFeatures;if(we&&we.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&h){const $=h.getDepthInformation(be[0]);$&&$.isValid&&$.texture&&g.init(e,$,i.renderState)}}for(let be=0;be<M.length;be++){const he=v[be],we=M[be];he!==null&&we!==void 0&&we.update(he,ce,c||o)}pe&&pe(Y,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),_=null}const He=new Od;He.setAnimationLoop(Pe),this.setAnimationLoop=function(Y){pe=Y},this.dispose=function(){}}}const Li=new _n,Ix=new Ce;function Dx(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,_d(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,M,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),_(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),g(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Pt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Pt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=e.get(p),M=x.envMap,v=x.envMapRotation;M&&(m.envMap.value=M,Li.copy(v),Li.x*=-1,Li.y*=-1,Li.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),m.envMapRotation.value.setFromMatrix4(Ix.makeRotationFromEuler(Li)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=M*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function g(m,p){const x=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Nx(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const v=M.program;n.uniformBlockBinding(x,v)}function c(x,M){let v=i[x.id];v===void 0&&(_(x),v=u(x),i[x.id]=v,x.addEventListener("dispose",m));const w=M.program;n.updateUBOMapping(x,w);const b=e.render.frame;r[x.id]!==b&&(d(x),r[x.id]=b)}function u(x){const M=h();x.__bindingPointIndex=M;const v=s.createBuffer(),w=x.__size,b=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,w,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,v),v}function h(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const M=i[x.id],v=x.uniforms,w=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let b=0,E=v.length;b<E;b++){const C=Array.isArray(v[b])?v[b]:[v[b]];for(let S=0,y=C.length;S<y;S++){const R=C[S];if(f(R,b,S,w)===!0){const N=R.__offset,I=Array.isArray(R.value)?R.value:[R.value];let U=0;for(let H=0;H<I.length;H++){const V=I[H],Z=g(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,N+U,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,U),U+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(x,M,v,w){const b=x.value,E=M+"_"+v;if(w[E]===void 0)return typeof b=="number"||typeof b=="boolean"?w[E]=b:w[E]=b.clone(),!0;{const C=w[E];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return w[E]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function _(x){const M=x.uniforms;let v=0;const w=16;for(let E=0,C=M.length;E<C;E++){const S=Array.isArray(M[E])?M[E]:[M[E]];for(let y=0,R=S.length;y<R;y++){const N=S[y],I=Array.isArray(N.value)?N.value:[N.value];for(let U=0,H=I.length;U<H;U++){const V=I[U],Z=g(V),k=v%w,te=k%Z.boundary,le=k+te;v+=te,le!==0&&w-le<Z.storage&&(v+=w-le),N.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=Z.storage}}}const b=v%w;return b>0&&(v+=w-b),x.__size=v,x.__cache={},this}function g(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function m(x){const M=x.target;M.removeEventListener("dispose",m);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function p(){for(const x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}class Ux{constructor(e={}){const{canvas:t=R0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,p=null;const x=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xt,this.toneMapping=xi,this.toneMappingExposure=1;const v=this;let w=!1,b=0,E=0,C=null,S=-1,y=null;const R=new $e,N=new $e;let I=null;const U=new se(0);let H=0,V=t.width,Z=t.height,k=1,te=null,le=null;const pe=new $e(0,0,V,Z),Pe=new $e(0,0,V,Z);let He=!1;const Y=new _c;let ce=!1,be=!1;this.transmissionResolutionScale=1;const he=new Ce,we=new Ce,Je=new L,$=new $e,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let je=!1;function Fe(){return C===null?k:1}let D=n;function St(A,B){return t.getContext(A,B)}try{const A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${nc}`),t.addEventListener("webglcontextlost",Q,!1),t.addEventListener("webglcontextrestored",_e,!1),t.addEventListener("webglcontextcreationerror",ge,!1),D===null){const B="webgl2";if(D=St(B,A),D===null)throw St(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ye,Qe,Ae,vt,Ee,P,T,G,J,ne,j,Te,me,ve,it,ae,ye,Ue,Oe,Me,et,We,_t,O;function de(){Ye=new X1(D),Ye.init(),We=new Ax(D,Ye),Qe=new B1(D,Ye,e,We),Ae=new Tx(D,Ye),Qe.reverseDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),vt=new K1(D),Ee=new dx,P=new Ex(D,Ye,Ae,Ee,Qe,We,vt),T=new k1(v),G=new W1(v),J=new em(D),_t=new F1(D,J),ne=new q1(D,J,vt,_t),j=new $1(D,ne,J,vt),Oe=new j1(D,Qe,P),ae=new z1(Ee),Te=new ux(v,T,G,Ye,Qe,_t,ae),me=new Dx(v,Ee),ve=new px,it=new yx(Ye),Ue=new U1(v,T,G,Ae,j,f,l),ye=new bx(v,j,Qe),O=new Nx(D,vt,Qe,Ae),Me=new O1(D,Ye,vt),et=new Y1(D,Ye,vt),vt.programs=Te.programs,v.capabilities=Qe,v.extensions=Ye,v.properties=Ee,v.renderLists=ve,v.shadowMap=ye,v.state=Ae,v.info=vt}de();const q=new Lx(v,D);this.xr=q,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const A=Ye.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ye.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(A){A!==void 0&&(k=A,this.setSize(V,Z,!1))},this.getSize=function(A){return A.set(V,Z)},this.setSize=function(A,B,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=A,Z=B,t.width=Math.floor(A*k),t.height=Math.floor(B*k),W===!0&&(t.style.width=A+"px",t.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(V*k,Z*k).floor()},this.setDrawingBufferSize=function(A,B,W){V=A,Z=B,k=W,t.width=Math.floor(A*W),t.height=Math.floor(B*W),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(pe)},this.setViewport=function(A,B,W,X){A.isVector4?pe.set(A.x,A.y,A.z,A.w):pe.set(A,B,W,X),Ae.viewport(R.copy(pe).multiplyScalar(k).round())},this.getScissor=function(A){return A.copy(Pe)},this.setScissor=function(A,B,W,X){A.isVector4?Pe.set(A.x,A.y,A.z,A.w):Pe.set(A,B,W,X),Ae.scissor(N.copy(Pe).multiplyScalar(k).round())},this.getScissorTest=function(){return He},this.setScissorTest=function(A){Ae.setScissorTest(He=A)},this.setOpaqueSort=function(A){te=A},this.setTransparentSort=function(A){le=A},this.getClearColor=function(A){return A.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,W=!0){let X=0;if(A){let z=!1;if(C!==null){const re=C.texture.format;z=re===hc||re===cc||re===lc}if(z){const re=C.texture.type,fe=re===ii||re===Gi||re===_r||re===Ps||re===oc||re===ac,xe=Ue.getClearColor(),Se=Ue.getClearAlpha(),Be=xe.r,ze=xe.g,Re=xe.b;fe?(_[0]=Be,_[1]=ze,_[2]=Re,_[3]=Se,D.clearBufferuiv(D.COLOR,0,_)):(g[0]=Be,g[1]=ze,g[2]=Re,g[3]=Se,D.clearBufferiv(D.COLOR,0,g))}else X|=D.COLOR_BUFFER_BIT}B&&(X|=D.DEPTH_BUFFER_BIT),W&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Q,!1),t.removeEventListener("webglcontextrestored",_e,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Ue.dispose(),ve.dispose(),it.dispose(),Ee.dispose(),T.dispose(),G.dispose(),j.dispose(),_t.dispose(),O.dispose(),Te.dispose(),q.dispose(),q.removeEventListener("sessionstart",Gc),q.removeEventListener("sessionend",Vc),bi.stop()};function Q(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function _e(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const A=vt.autoReset,B=ye.enabled,W=ye.autoUpdate,X=ye.needsUpdate,z=ye.type;de(),vt.autoReset=A,ye.enabled=B,ye.autoUpdate=W,ye.needsUpdate=X,ye.type=z}function ge(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ge(A){const B=A.target;B.removeEventListener("dispose",Ge),bt(B)}function bt(A){zt(A),Ee.remove(A)}function zt(A){const B=Ee.get(A).programs;B!==void 0&&(B.forEach(function(W){Te.releaseProgram(W)}),A.isShaderMaterial&&Te.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,W,X,z,re){B===null&&(B=Ie);const fe=z.isMesh&&z.matrixWorld.determinant()<0,xe=yf(A,B,W,X,z);Ae.setMaterial(X,fe);let Se=W.index,Be=1;if(X.wireframe===!0){if(Se=ne.getWireframeAttribute(W),Se===void 0)return;Be=2}const ze=W.drawRange,Re=W.attributes.position;let st=ze.start*Be,ct=(ze.start+ze.count)*Be;re!==null&&(st=Math.max(st,re.start*Be),ct=Math.min(ct,(re.start+re.count)*Be)),Se!==null?(st=Math.max(st,0),ct=Math.min(ct,Se.count)):Re!=null&&(st=Math.max(st,0),ct=Math.min(ct,Re.count));const Tt=ct-st;if(Tt<0||Tt===1/0)return;_t.setup(z,X,xe,W,Se);let wt,ot=Me;if(Se!==null&&(wt=J.get(Se),ot=et,ot.setIndex(wt)),z.isMesh)X.wireframe===!0?(Ae.setLineWidth(X.wireframeLinewidth*Fe()),ot.setMode(D.LINES)):ot.setMode(D.TRIANGLES);else if(z.isLine){let Le=X.linewidth;Le===void 0&&(Le=1),Ae.setLineWidth(Le*Fe()),z.isLineSegments?ot.setMode(D.LINES):z.isLineLoop?ot.setMode(D.LINE_LOOP):ot.setMode(D.LINE_STRIP)}else z.isPoints?ot.setMode(D.POINTS):z.isSprite&&ot.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)Fi("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ot.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))ot.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Le=z._multiDrawStarts,Ft=z._multiDrawCounts,ht=z._multiDrawCount,yn=Se?J.get(Se).bytesPerElement:1,Ki=Ee.get(X).currentProgram.getUniforms();for(let nn=0;nn<ht;nn++)Ki.setValue(D,"_gl_DrawID",nn),ot.render(Le[nn]/yn,Ft[nn])}else if(z.isInstancedMesh)ot.renderInstances(st,Tt,z.count);else if(W.isInstancedBufferGeometry){const Le=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Ft=Math.min(W.instanceCount,Le);ot.renderInstances(st,Tt,Ft)}else ot.render(st,Tt)};function dt(A,B,W){A.transparent===!0&&A.side===Ot&&A.forceSinglePass===!1?(A.side=Pt,A.needsUpdate=!0,Ir(A,B,W),A.side=Cn,A.needsUpdate=!0,Ir(A,B,W),A.side=Ot):Ir(A,B,W)}this.compile=function(A,B,W=null){W===null&&(W=A),p=it.get(W),p.init(B),M.push(p),W.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),A!==W&&A.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const X=new Set;return A.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const re=z.material;if(re)if(Array.isArray(re))for(let fe=0;fe<re.length;fe++){const xe=re[fe];dt(xe,W,z),X.add(xe)}else dt(re,W,z),X.add(re)}),p=M.pop(),X},this.compileAsync=function(A,B,W=null){const X=this.compile(A,B,W);return new Promise(z=>{function re(){if(X.forEach(function(fe){Ee.get(fe).currentProgram.isReady()&&X.delete(fe)}),X.size===0){z(A);return}setTimeout(re,10)}Ye.get("KHR_parallel_shader_compile")!==null?re():setTimeout(re,10)})};let vn=null;function kn(A){vn&&vn(A)}function Gc(){bi.stop()}function Vc(){bi.start()}const bi=new Od;bi.setAnimationLoop(kn),typeof self<"u"&&bi.setContext(self),this.setAnimationLoop=function(A){vn=A,q.setAnimationLoop(A),A===null?bi.stop():bi.start()},q.addEventListener("sessionstart",Gc),q.addEventListener("sessionend",Vc),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(B),B=q.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,B,C),p=it.get(A,M.length),p.init(B),M.push(p),we.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Y.setFromProjectionMatrix(we),be=this.localClippingEnabled,ce=ae.init(this.clippingPlanes,be),m=ve.get(A,x.length),m.init(),x.push(m),q.enabled===!0&&q.isPresenting===!0){const re=v.xr.getDepthSensingMesh();re!==null&&ia(re,B,-1/0,v.sortObjects)}ia(A,B,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(te,le),je=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,je&&Ue.addToRenderList(m,A),this.info.render.frame++,ce===!0&&ae.beginShadows();const W=p.state.shadowsArray;ye.render(W,A,B),ce===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,z=m.transmissive;if(p.setupLights(),B.isArrayCamera){const re=B.cameras;if(z.length>0)for(let fe=0,xe=re.length;fe<xe;fe++){const Se=re[fe];Xc(X,z,A,Se)}je&&Ue.render(A);for(let fe=0,xe=re.length;fe<xe;fe++){const Se=re[fe];Wc(m,A,Se,Se.viewport)}}else z.length>0&&Xc(X,z,A,B),je&&Ue.render(A),Wc(m,A,B);C!==null&&E===0&&(P.updateMultisampleRenderTarget(C),P.updateRenderTargetMipmap(C)),A.isScene===!0&&A.onAfterRender(v,A,B),_t.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(p=M[M.length-1],ce===!0&&ae.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function ia(A,B,W,X){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Y.intersectsSprite(A)){X&&$.setFromMatrixPosition(A.matrixWorld).applyMatrix4(we);const fe=j.update(A),xe=A.material;xe.visible&&m.push(A,fe,xe,W,$.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Y.intersectsObject(A))){const fe=j.update(A),xe=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),$.copy(A.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),$.copy(fe.boundingSphere.center)),$.applyMatrix4(A.matrixWorld).applyMatrix4(we)),Array.isArray(xe)){const Se=fe.groups;for(let Be=0,ze=Se.length;Be<ze;Be++){const Re=Se[Be],st=xe[Re.materialIndex];st&&st.visible&&m.push(A,fe,st,W,$.z,Re)}}else xe.visible&&m.push(A,fe,xe,W,$.z,null)}}const re=A.children;for(let fe=0,xe=re.length;fe<xe;fe++)ia(re[fe],B,W,X)}function Wc(A,B,W,X){const z=A.opaque,re=A.transmissive,fe=A.transparent;p.setupLightsView(W),ce===!0&&ae.setGlobalState(v.clippingPlanes,W),X&&Ae.viewport(R.copy(X)),z.length>0&&Lr(z,B,W),re.length>0&&Lr(re,B,W),fe.length>0&&Lr(fe,B,W),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Xc(A,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new yi(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?Tr:ii,minFilter:Jn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));const re=p.state.transmissionRenderTarget[X.id],fe=X.viewport||R;re.setSize(fe.z*v.transmissionResolutionScale,fe.w*v.transmissionResolutionScale);const xe=v.getRenderTarget();v.setRenderTarget(re),v.getClearColor(U),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),je&&Ue.render(W);const Se=v.toneMapping;v.toneMapping=xi;const Be=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),ce===!0&&ae.setGlobalState(v.clippingPlanes,X),Lr(A,W,X),P.updateMultisampleRenderTarget(re),P.updateRenderTargetMipmap(re),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Re=0,st=B.length;Re<st;Re++){const ct=B[Re],Tt=ct.object,wt=ct.geometry,ot=ct.material,Le=ct.group;if(ot.side===Ot&&Tt.layers.test(X.layers)){const Ft=ot.side;ot.side=Pt,ot.needsUpdate=!0,qc(Tt,W,X,wt,ot,Le),ot.side=Ft,ot.needsUpdate=!0,ze=!0}}ze===!0&&(P.updateMultisampleRenderTarget(re),P.updateRenderTargetMipmap(re))}v.setRenderTarget(xe),v.setClearColor(U,H),Be!==void 0&&(X.viewport=Be),v.toneMapping=Se}function Lr(A,B,W){const X=B.isScene===!0?B.overrideMaterial:null;for(let z=0,re=A.length;z<re;z++){const fe=A[z],xe=fe.object,Se=fe.geometry,Be=X===null?fe.material:X,ze=fe.group;xe.layers.test(W.layers)&&qc(xe,B,W,Se,Be,ze)}}function qc(A,B,W,X,z,re){A.onBeforeRender(v,B,W,X,z,re),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),z.onBeforeRender(v,B,W,X,A,re),z.transparent===!0&&z.side===Ot&&z.forceSinglePass===!1?(z.side=Pt,z.needsUpdate=!0,v.renderBufferDirect(W,B,X,z,A,re),z.side=Cn,z.needsUpdate=!0,v.renderBufferDirect(W,B,X,z,A,re),z.side=Ot):v.renderBufferDirect(W,B,X,z,A,re),A.onAfterRender(v,B,W,X,z,re)}function Ir(A,B,W){B.isScene!==!0&&(B=Ie);const X=Ee.get(A),z=p.state.lights,re=p.state.shadowsArray,fe=z.state.version,xe=Te.getParameters(A,z.state,re,B,W),Se=Te.getProgramCacheKey(xe);let Be=X.programs;X.environment=A.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(A.isMeshStandardMaterial?G:T).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",Ge),Be=new Map,X.programs=Be);let ze=Be.get(Se);if(ze!==void 0){if(X.currentProgram===ze&&X.lightsStateVersion===fe)return Kc(A,xe),ze}else xe.uniforms=Te.getUniforms(A),A.onBeforeCompile(xe,v),ze=Te.acquireProgram(xe,Se),Be.set(Se,ze),X.uniforms=xe.uniforms;const Re=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Re.clippingPlanes=ae.uniform),Kc(A,xe),X.needsLights=Sf(A),X.lightsStateVersion=fe,X.needsLights&&(Re.ambientLightColor.value=z.state.ambient,Re.lightProbe.value=z.state.probe,Re.directionalLights.value=z.state.directional,Re.directionalLightShadows.value=z.state.directionalShadow,Re.spotLights.value=z.state.spot,Re.spotLightShadows.value=z.state.spotShadow,Re.rectAreaLights.value=z.state.rectArea,Re.ltc_1.value=z.state.rectAreaLTC1,Re.ltc_2.value=z.state.rectAreaLTC2,Re.pointLights.value=z.state.point,Re.pointLightShadows.value=z.state.pointShadow,Re.hemisphereLights.value=z.state.hemi,Re.directionalShadowMap.value=z.state.directionalShadowMap,Re.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Re.spotShadowMap.value=z.state.spotShadowMap,Re.spotLightMatrix.value=z.state.spotLightMatrix,Re.spotLightMap.value=z.state.spotLightMap,Re.pointShadowMap.value=z.state.pointShadowMap,Re.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=ze,X.uniformsList=null,ze}function Yc(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=Eo.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Kc(A,B){const W=Ee.get(A);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function yf(A,B,W,X,z){B.isScene!==!0&&(B=Ie),P.resetTextureUnits();const re=B.fog,fe=X.isMeshStandardMaterial?B.environment:null,xe=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Bt,Se=(X.isMeshStandardMaterial?G:T).get(X.envMap||fe),Be=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ze=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Re=!!W.morphAttributes.position,st=!!W.morphAttributes.normal,ct=!!W.morphAttributes.color;let Tt=xi;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Tt=v.toneMapping);const wt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ot=wt!==void 0?wt.length:0,Le=Ee.get(X),Ft=p.state.lights;if(ce===!0&&(be===!0||A!==y)){const Wt=A===y&&X.id===S;ae.setState(X,A,Wt)}let ht=!1;X.version===Le.__version?(Le.needsLights&&Le.lightsStateVersion!==Ft.state.version||Le.outputColorSpace!==xe||z.isBatchedMesh&&Le.batching===!1||!z.isBatchedMesh&&Le.batching===!0||z.isBatchedMesh&&Le.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Le.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Le.instancing===!1||!z.isInstancedMesh&&Le.instancing===!0||z.isSkinnedMesh&&Le.skinning===!1||!z.isSkinnedMesh&&Le.skinning===!0||z.isInstancedMesh&&Le.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Le.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Le.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Le.instancingMorph===!1&&z.morphTexture!==null||Le.envMap!==Se||X.fog===!0&&Le.fog!==re||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==ae.numPlanes||Le.numIntersection!==ae.numIntersection)||Le.vertexAlphas!==Be||Le.vertexTangents!==ze||Le.morphTargets!==Re||Le.morphNormals!==st||Le.morphColors!==ct||Le.toneMapping!==Tt||Le.morphTargetsCount!==ot)&&(ht=!0):(ht=!0,Le.__version=X.version);let yn=Le.currentProgram;ht===!0&&(yn=Ir(X,B,z));let Ki=!1,nn=!1,Ws=!1;const Mt=yn.getUniforms(),cn=Le.uniforms;if(Ae.useProgram(yn.program)&&(Ki=!0,nn=!0,Ws=!0),X.id!==S&&(S=X.id,nn=!0),Ki||y!==A){Ae.buffers.depth.getReversed()?(he.copy(A.projectionMatrix),P0(he),L0(he),Mt.setValue(D,"projectionMatrix",he)):Mt.setValue(D,"projectionMatrix",A.projectionMatrix),Mt.setValue(D,"viewMatrix",A.matrixWorldInverse);const jt=Mt.map.cameraPosition;jt!==void 0&&jt.setValue(D,Je.setFromMatrixPosition(A.matrixWorld)),Qe.logarithmicDepthBuffer&&Mt.setValue(D,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Mt.setValue(D,"isOrthographic",A.isOrthographicCamera===!0),y!==A&&(y=A,nn=!0,Ws=!0)}if(z.isSkinnedMesh){Mt.setOptional(D,z,"bindMatrix"),Mt.setOptional(D,z,"bindMatrixInverse");const Wt=z.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Mt.setValue(D,"boneTexture",Wt.boneTexture,P))}z.isBatchedMesh&&(Mt.setOptional(D,z,"batchingTexture"),Mt.setValue(D,"batchingTexture",z._matricesTexture,P),Mt.setOptional(D,z,"batchingIdTexture"),Mt.setValue(D,"batchingIdTexture",z._indirectTexture,P),Mt.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&Mt.setValue(D,"batchingColorTexture",z._colorsTexture,P));const hn=W.morphAttributes;if((hn.position!==void 0||hn.normal!==void 0||hn.color!==void 0)&&Oe.update(z,W,yn),(nn||Le.receiveShadow!==z.receiveShadow)&&(Le.receiveShadow=z.receiveShadow,Mt.setValue(D,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(cn.envMap.value=Se,cn.flipEnvMap.value=Se.isCubeTexture&&Se.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(cn.envMapIntensity.value=B.environmentIntensity),nn&&(Mt.setValue(D,"toneMappingExposure",v.toneMappingExposure),Le.needsLights&&Mf(cn,Ws),re&&X.fog===!0&&me.refreshFogUniforms(cn,re),me.refreshMaterialUniforms(cn,X,k,Z,p.state.transmissionRenderTarget[A.id]),Eo.upload(D,Yc(Le),cn,P)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Eo.upload(D,Yc(Le),cn,P),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Mt.setValue(D,"center",z.center),Mt.setValue(D,"modelViewMatrix",z.modelViewMatrix),Mt.setValue(D,"normalMatrix",z.normalMatrix),Mt.setValue(D,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Wt=X.uniformsGroups;for(let jt=0,sa=Wt.length;jt<sa;jt++){const wi=Wt[jt];O.update(wi,yn),O.bind(wi,yn)}}return yn}function Mf(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Sf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(A,B,W){Ee.get(A.texture).__webglTexture=B,Ee.get(A.depthTexture).__webglTexture=W;const X=Ee.get(A);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,B){const W=Ee.get(A);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0};const bf=D.createFramebuffer();this.setRenderTarget=function(A,B=0,W=0){C=A,b=B,E=W;let X=!0,z=null,re=!1,fe=!1;if(A){const Se=Ee.get(A);if(Se.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(Se.__webglFramebuffer===void 0)P.setupRenderTarget(A);else if(Se.__hasExternalTextures)P.rebindTextures(A,Ee.get(A.texture).__webglTexture,Ee.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Re=A.depthTexture;if(Se.__boundDepthTexture!==Re){if(Re!==null&&Ee.has(Re)&&(A.width!==Re.image.width||A.height!==Re.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(A)}}const Be=A.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(fe=!0);const ze=Ee.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ze[B])?z=ze[B][W]:z=ze[B],re=!0):A.samples>0&&P.useMultisampledRTT(A)===!1?z=Ee.get(A).__webglMultisampledFramebuffer:Array.isArray(ze)?z=ze[W]:z=ze,R.copy(A.viewport),N.copy(A.scissor),I=A.scissorTest}else R.copy(pe).multiplyScalar(k).floor(),N.copy(Pe).multiplyScalar(k).floor(),I=He;if(W!==0&&(z=bf),Ae.bindFramebuffer(D.FRAMEBUFFER,z)&&X&&Ae.drawBuffers(A,z),Ae.viewport(R),Ae.scissor(N),Ae.setScissorTest(I),re){const Se=Ee.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Se.__webglTexture,W)}else if(fe){const Se=Ee.get(A.texture),Be=B;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Se.__webglTexture,W,Be)}else if(A!==null&&W!==0){const Se=Ee.get(A.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Se.__webglTexture,W)}S=-1},this.readRenderTargetPixels=function(A,B,W,X,z,re,fe){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&fe!==void 0&&(xe=xe[fe]),xe){Ae.bindFramebuffer(D.FRAMEBUFFER,xe);try{const Se=A.texture,Be=Se.format,ze=Se.type;if(!Qe.textureFormatReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Qe.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-X&&W>=0&&W<=A.height-z&&D.readPixels(B,W,X,z,We.convert(Be),We.convert(ze),re)}finally{const Se=C!==null?Ee.get(C).__webglFramebuffer:null;Ae.bindFramebuffer(D.FRAMEBUFFER,Se)}}},this.readRenderTargetPixelsAsync=async function(A,B,W,X,z,re,fe){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&fe!==void 0&&(xe=xe[fe]),xe){const Se=A.texture,Be=Se.format,ze=Se.type;if(!Qe.textureFormatReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Qe.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=A.width-X&&W>=0&&W<=A.height-z){Ae.bindFramebuffer(D.FRAMEBUFFER,xe);const Re=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Re),D.bufferData(D.PIXEL_PACK_BUFFER,re.byteLength,D.STREAM_READ),D.readPixels(B,W,X,z,We.convert(Be),We.convert(ze),0);const st=C!==null?Ee.get(C).__webglFramebuffer:null;Ae.bindFramebuffer(D.FRAMEBUFFER,st);const ct=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await C0(D,ct,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Re),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,re),D.deleteBuffer(Re),D.deleteSync(ct),re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,B=null,W=0){A.isTexture!==!0&&(Fi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,A=arguments[1]);const X=Math.pow(2,-W),z=Math.floor(A.image.width*X),re=Math.floor(A.image.height*X),fe=B!==null?B.x:0,xe=B!==null?B.y:0;P.setTexture2D(A,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,fe,xe,z,re),Ae.unbindTexture()};const wf=D.createFramebuffer(),Tf=D.createFramebuffer();this.copyTextureToTexture=function(A,B,W=null,X=null,z=0,re=null){A.isTexture!==!0&&(Fi("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,A=arguments[1],B=arguments[2],re=arguments[3]||0,W=null),re===null&&(z!==0?(Fi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),re=z,z=0):re=0);let fe,xe,Se,Be,ze,Re,st,ct,Tt;const wt=A.isCompressedTexture?A.mipmaps[re]:A.image;if(W!==null)fe=W.max.x-W.min.x,xe=W.max.y-W.min.y,Se=W.isBox3?W.max.z-W.min.z:1,Be=W.min.x,ze=W.min.y,Re=W.isBox3?W.min.z:0;else{const hn=Math.pow(2,-z);fe=Math.floor(wt.width*hn),xe=Math.floor(wt.height*hn),A.isDataArrayTexture?Se=wt.depth:A.isData3DTexture?Se=Math.floor(wt.depth*hn):Se=1,Be=0,ze=0,Re=0}X!==null?(st=X.x,ct=X.y,Tt=X.z):(st=0,ct=0,Tt=0);const ot=We.convert(B.format),Le=We.convert(B.type);let Ft;B.isData3DTexture?(P.setTexture3D(B,0),Ft=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(P.setTexture2DArray(B,0),Ft=D.TEXTURE_2D_ARRAY):(P.setTexture2D(B,0),Ft=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);const ht=D.getParameter(D.UNPACK_ROW_LENGTH),yn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Ki=D.getParameter(D.UNPACK_SKIP_PIXELS),nn=D.getParameter(D.UNPACK_SKIP_ROWS),Ws=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,wt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,wt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Be),D.pixelStorei(D.UNPACK_SKIP_ROWS,ze),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Re);const Mt=A.isDataArrayTexture||A.isData3DTexture,cn=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const hn=Ee.get(A),Wt=Ee.get(B),jt=Ee.get(hn.__renderTarget),sa=Ee.get(Wt.__renderTarget);Ae.bindFramebuffer(D.READ_FRAMEBUFFER,jt.__webglFramebuffer),Ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,sa.__webglFramebuffer);for(let wi=0;wi<Se;wi++)Mt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.get(A).__webglTexture,z,Re+wi),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.get(B).__webglTexture,re,Tt+wi)),D.blitFramebuffer(Be,ze,fe,xe,st,ct,fe,xe,D.DEPTH_BUFFER_BIT,D.NEAREST);Ae.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||A.isRenderTargetTexture||Ee.has(A)){const hn=Ee.get(A),Wt=Ee.get(B);Ae.bindFramebuffer(D.READ_FRAMEBUFFER,wf),Ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,Tf);for(let jt=0;jt<Se;jt++)Mt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,hn.__webglTexture,z,Re+jt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,hn.__webglTexture,z),cn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Wt.__webglTexture,re,Tt+jt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Wt.__webglTexture,re),z!==0?D.blitFramebuffer(Be,ze,fe,xe,st,ct,fe,xe,D.COLOR_BUFFER_BIT,D.NEAREST):cn?D.copyTexSubImage3D(Ft,re,st,ct,Tt+jt,Be,ze,fe,xe):D.copyTexSubImage2D(Ft,re,st,ct,Be,ze,fe,xe);Ae.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else cn?A.isDataTexture||A.isData3DTexture?D.texSubImage3D(Ft,re,st,ct,Tt,fe,xe,Se,ot,Le,wt.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(Ft,re,st,ct,Tt,fe,xe,Se,ot,wt.data):D.texSubImage3D(Ft,re,st,ct,Tt,fe,xe,Se,ot,Le,wt):A.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,re,st,ct,fe,xe,ot,Le,wt.data):A.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,re,st,ct,wt.width,wt.height,ot,wt.data):D.texSubImage2D(D.TEXTURE_2D,re,st,ct,fe,xe,ot,Le,wt);D.pixelStorei(D.UNPACK_ROW_LENGTH,ht),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,yn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ki),D.pixelStorei(D.UNPACK_SKIP_ROWS,nn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ws),re===0&&B.generateMipmaps&&D.generateMipmap(Ft),Ae.unbindTexture()},this.copyTextureToTexture3D=function(A,B,W=null,X=null,z=0){return A.isTexture!==!0&&(Fi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,A=arguments[2],B=arguments[3],z=arguments[4]||0),Fi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,B,W,X,z)},this.initRenderTarget=function(A){Ee.get(A).__webglFramebuffer===void 0&&P.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?P.setTextureCube(A,0):A.isData3DTexture?P.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?P.setTexture2DArray(A,0):P.setTexture2D(A,0),Ae.unbindTexture()},this.resetState=function(){b=0,E=0,C=null,Ae.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}}function _u(s,e){if(e===n0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Hl||e===hd){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Hl)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class Fx extends Gs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Hx(t)}),this.register(function(t){return new Gx(t)}),this.register(function(t){return new Zx(t)}),this.register(function(t){return new Jx(t)}),this.register(function(t){return new Qx(t)}),this.register(function(t){return new Wx(t)}),this.register(function(t){return new Xx(t)}),this.register(function(t){return new qx(t)}),this.register(function(t){return new Yx(t)}),this.register(function(t){return new kx(t)}),this.register(function(t){return new Kx(t)}),this.register(function(t){return new Vx(t)}),this.register(function(t){return new $x(t)}),this.register(function(t){return new jx(t)}),this.register(function(t){return new Bx(t)}),this.register(function(t){return new ev(t)}),this.register(function(t){return new tv(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const c=ur.extractUrlBase(e);o=ur.resolveURL(c,this.path)}else o=ur.extractUrlBase(e);this.manager.itemStart(e);const a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Nd(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Gd){try{o[Ke.KHR_BINARY_GLTF]=new nv(e)}catch(h){i&&i(h);return}r=JSON.parse(o[Ke.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new mv(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Ke.KHR_MATERIALS_UNLIT:o[h]=new zx;break;case Ke.KHR_DRACO_MESH_COMPRESSION:o[h]=new iv(r,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:o[h]=new sv;break;case Ke.KHR_MESH_QUANTIZATION:o[h]=new rv;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function Ox(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Bx{constructor(e){this.parser=e,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const u=new se(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Bt);const h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Wl(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new zp(u),c.distance=h;break;case"spot":c=new Fd(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Zn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}}class zx{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return Rt}extendParams(e,t,n){const i=[];e.color=new se(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Bt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,xt))}return Promise.all(i)}}class kx{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Hx{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(a,a)}return Promise.all(r)}}class Gx{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Vx{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class Wx{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new se(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Bt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,xt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class Xx{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class qx{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new se().setRGB(a[0],a[1],a[2],Bt),Promise.all(r)}}class Yx{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Kx{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new se().setRGB(a[0],a[1],a[2],Bt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,xt)),Promise.all(r)}}class jx{constructor(e){this.parser=e,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class $x{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Bn}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class Zx{constructor(e){this.parser=e,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class Jx{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class Qx{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let l=n.textureLoader;if(a.uri){const c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class ev{constructor(e){this.name=Ke.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}}class tv{constructor(e){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const c of i.primitives)if(c.mode!==dn.TRIANGLES&&c.mode!==dn.TRIANGLE_STRIP&&c.mode!==dn.TRIANGLE_FAN&&c.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],l={};for(const c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{const u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(const _ of h){const g=new Ce,m=new L,p=new si,x=new L(1,1,1),M=new gn(_.geometry,_.material,d);for(let v=0;v<d;v++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,v),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,v),l.SCALE&&x.fromBufferAttribute(l.SCALE,v),M.setMatrixAt(v,g.compose(m,p,x));for(const v in l)if(v==="_COLOR_0"){const w=l[v];M.instanceColor=new vi(w.array,w.itemSize,w.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&_.geometry.setAttribute(v,l[v]);ut.prototype.copy.call(M,_),this.parser.assignFinalMaterial(M),f.push(M)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const Gd="glTF",nr=12,xu={JSON:1313821514,BIN:5130562};class nv{constructor(e){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,nr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Gd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-nr,r=new DataView(e,nr);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const l=r.getUint32(o,!0);if(o+=4,l===xu.JSON){const c=new Uint8Array(e,nr+o,a);this.content=n.decode(c)}else if(l===xu.BIN){const c=nr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class iv{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(const u in o){const h=ql[u]||u.toLowerCase();a[h]=o[u]}for(const u in e.attributes){const h=ql[u]||u.toLowerCase();if(o[u]!==void 0){const d=n.accessors[e.attributes[u]],f=Ts[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(const _ in f.attributes){const g=f.attributes[_],m=l[_];m!==void 0&&(g.normalized=m)}h(f)},a,c,Bt,d)})})}}class sv{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class rv{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}}class Vd extends Pr{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,_=e*c,g=_-c,m=-2*f+3*d,p=f-d,x=1-m,M=p-d+h;for(let v=0;v!==a;v++){const w=o[g+v+a],b=o[g+v+l]*u,E=o[_+v+a],C=o[_+v]*u;r[v]=x*w+M*b+m*E+p*C}return r}}const ov=new si;class av extends Vd{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return ov.fromArray(r).normalize().toArray(r),r}}const dn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ts={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vu={9728:Vt,9729:on,9984:ed,9985:yo,9986:rr,9987:Jn},yu={33071:mi,33648:Po,10497:In},Ga={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ql={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},di={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},lv={CUBICSPLINE:void 0,LINEAR:vr,STEP:xr},Va={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function cv(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Cr({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Cn})),s.DefaultMaterial}function Ii(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Zn(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function hv(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){const h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){const h=e[c];if(n){const d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(d)}if(i){const d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){const u=c[0],h=c[1],d=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function uv(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function dv(s){let e;const t=s.extensions&&s.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Wa(t.attributes):e=s.indices+":"+Wa(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Wa(s.targets[n]);return e}function Wa(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function Yl(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function fv(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const pv=new Ce;class mv{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Ox,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const l=a.match(/Version\/(\d+)/);i=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Ud(this.options.manager):this.textureLoader=new Gp(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Nd(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ii(r,a,i),Zn(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(const l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(const[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(ur.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Ga[i.type],a=Ts[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new Lt(c,o,l))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],l=Ga[i.type],c=Ts[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,_=i.normalized===!0;let g,m;if(f&&f!==h){const p=Math.floor(d/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let M=t.cache.get(x);M||(g=new c(a,p*f,i.count*f/u),M=new yd(g,f/u),t.cache.add(x,M)),m=new Mr(M,l,d%f/u,_)}else a===null?g=new c(i.count*l):g=new c(a,d,i.count*l),m=new Lt(g,l,_);if(i.sparse!==void 0){const p=Ga.SCALAR,x=Ts[i.sparse.indices.componentType],M=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,w=new x(o[1],M,i.sparse.count*p),b=new c(o[2],v,i.sparse.count*l);a!==null&&(m=new Lt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,C=w.length;E<C;E++){const S=w[E];if(m.setX(S,b[E*l]),l>=2&&m.setY(S,b[E*l+1]),l>=3&&m.setZ(S,b[E*l+2]),l>=4&&m.setW(S,b[E*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=_}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return u.magFilter=vu[d.magFilter]||on,u.minFilter=vu[d.minFilter]||Jn,u.wrapS=yu[d.wrapS]||In,u.wrapT=yu[d.wrapT]||In,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Vt&&u.minFilter!==on,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());const o=i.images[e],a=self.URL||self.webkitURL;let l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;const d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let _=d;t.isImageBitmapLoader===!0&&(_=function(g){const m=new Ct(g);m.needsUpdate=!0,d(m)}),t.load(ur.resolveURL(h,r.path),_,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),Zn(h,o),h.userData.mimeType=o.mimeType||fv(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Ke.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const l=r.associations.get(o);o=r.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new vc,ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let l=this.cache.get(a);l||(l=new $o,ln.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Cr}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},l=r.extensions||{},c=[];if(l[Ke.KHR_MATERIALS_UNLIT]){const h=i[Ke.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{const h=r.pbrMetallicRoughness||{};if(a.color=new se(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Bt),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,xt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ot);const u=r.alphaMode||Va.OPAQUE;if(u===Va.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Va.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Rt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ie(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Rt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Rt){const h=r.emissiveFactor;a.emissive=new se().setRGB(h[0],h[1],h[2],Bt)}return r.emissiveTexture!==void 0&&o!==Rt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,xt)),Promise.all(c).then(function(){const h=new o(a);return r.name&&(h.name=r.name),Zn(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ii(i,h,r),h})}createUniqueName(e){const t=pt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Mu(l,a,t)})}const o=[];for(let a=0,l=e.length;a<l;a++){const c=e[a],u=dv(c),h=i[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Mu(new rt,c,t),i[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){const u=o[l].material===void 0?cv(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){const c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,_=u.length;f<_;f++){const g=u[f],m=o[f];let p;const x=c[f];if(m.mode===dn.TRIANGLES||m.mode===dn.TRIANGLE_STRIP||m.mode===dn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new pc(g,x):new Ze(g,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===dn.TRIANGLE_STRIP?p.geometry=_u(p.geometry,hd):m.mode===dn.TRIANGLE_FAN&&(p.geometry=_u(p.geometry,Hl));else if(m.mode===dn.LINES)p=new Zo(g,x);else if(m.mode===dn.LINE_STRIP)p=new xc(g,x);else if(m.mode===dn.LINE_LOOP)p=new lp(g,x);else if(m.mode===dn.POINTS)p=new wd(g,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&uv(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Zn(p,r),m.extensions&&Ii(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,_=h.length;f<_;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Ii(i,h[0],r),h[0];const d=new yt;r.extensions&&Ii(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,_=h.length;f<_;f++)d.add(h[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Yt(K.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ec(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Zn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){const h=o[c];if(h){a.push(h);const d=new Ce;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Er(a,l)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){const f=i.channels[h],_=i.samplers[f.sampler],g=f.target,m=g.node,p=i.parameters!==void 0?i.parameters[_.input]:_.input,x=i.parameters!==void 0?i.parameters[_.output]:_.output;g.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",x)),c.push(_),u.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],_=h[2],g=h[3],m=h[4],p=[];for(let x=0,M=d.length;x<M;x++){const v=d[x],w=f[x],b=_[x],E=g[x],C=m[x];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const S=n._createAnimationTracks(v,w,b,E,C);if(S)for(let y=0;y<S.length;y++)p.push(S[y])}return new Cp(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));const l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){const u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,pv)});for(let f=0,_=h.length;f<_;f++)u.add(h[f]);return u})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new mc:c.length>1?u=new yt:c.length===1?u=c[0]:u=new ut,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Zn(u,r),r.extensions&&Ii(n,u,r),r.matrix!==void 0){const h=new Ce;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new yt;n.name&&(r.name=i.createUniqueName(n.name)),Zn(r,n),n.extensions&&Ii(t,r,n);const o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);const c=u=>{const h=new Map;for(const[d,f]of i.associations)(d instanceof ln||d instanceof Ct)&&h.set(d,f);return u.traverse(d=>{const f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,l=[];di[r.path]===di.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(di[r.path]){case di.weights:c=Ns;break;case di.rotation:c=Us;break;case di.position:case di.scale:c=Fs;break;default:switch(n.itemSize){case 1:c=Ns;break;case 2:case 3:default:c=Fs;break}break}const u=i.interpolation!==void 0?lv[i.interpolation]:vr,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){const _=new c(l[d]+"."+di[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),o.push(_)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Yl(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof Us?av:Vd;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function gv(s,e,t){const n=e.attributes,i=new ri;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new L(l[0],l[1],l[2]),new L(c[0],c[1],c[2])),a.normalized){const u=Yl(Ts[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new L,l=new L;for(let c=0,u=r.length;c<u;c++){const h=r[c];if(h.POSITION!==void 0){const d=t.json.accessors[h.POSITION],f=d.min,_=d.max;if(f!==void 0&&_!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(_[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(_[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(_[2]))),d.normalized){const g=Yl(Ts[d.componentType]);l.multiplyScalar(g)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new xn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Mu(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(const o in n){const a=ql[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return tt.workingColorSpace!==Bt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${tt.workingColorSpace}" not supported.`),Zn(s,e),gv(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?hv(s,e.targets,t):s})}function Su(s){const e=new Map,t=new Map,n=s.clone();return Wd(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Wd(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Wd(s.children[n],e.children[n],t)}class _v{constructor(){F(this,"group",new yt);F(this,"mode","clear");F(this,"count",480);F(this,"flakes",new Float32Array(this.count*3));F(this,"drops",new Float32Array(this.count*6));F(this,"snowGeometry",new rt);F(this,"rainGeometry",new rt);F(this,"snow",new wd(this.snowGeometry,new vc({color:15792639,size:.11,transparent:!0,opacity:.85,depthWrite:!1})));F(this,"rain",new Zo(this.rainGeometry,new $o({color:13036543,transparent:!0,opacity:.55,depthWrite:!1})));F(this,"time",0);const e=document.createElement("canvas");e.width=e.height=32;const t=e.getContext("2d"),n=t.createRadialGradient(16,16,2,16,16,15);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.55,"rgba(255,255,255,.85)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,32,32),this.snow.material.map=new Fn(e);for(let i=0;i<this.flakes.length;i+=3)this.flakes[i]=Math.random()*36-18,this.flakes[i+1]=Math.random()*12,this.flakes[i+2]=Math.random()*32-16;this.snowGeometry.setAttribute("position",new Lt(this.flakes,3).setUsage(sh)),this.rainGeometry.setAttribute("position",new Lt(this.drops,3).setUsage(sh)),this.snow.frustumCulled=this.rain.frustumCulled=!1,this.group.add(this.snow,this.rain)}update(e,t,n){const i=this.mode==="rain";if(this.rain.visible=i,this.snow.visible=this.mode==="snow",this.mode!=="clear"){this.time+=e,this.group.position.set(t,0,n);for(let r=0;r<this.flakes.length;r+=3){const o=i?2.8:Math.sin(this.time*1.6+r)*.72;if(this.flakes[r]=(this.flakes[r]+o*e+54)%36-18,this.flakes[r+1]=(this.flakes[r+1]-(i?14:1.25+r%5*.13)*e+12)%12,i){const[a,l,c]=this.flakes.subarray(r,r+3);this.drops.set([a,l,c,a-.1,l+.54,c],r*2)}}(i?this.rainGeometry:this.snowGeometry).getAttribute("position").needsUpdate=!0}}dispose(){var e;this.snowGeometry.dispose(),this.rainGeometry.dispose(),(e=this.snow.material.map)==null||e.dispose(),this.snow.material.dispose(),this.rain.material.dispose()}}const Di={hip:.78,shoulder:1.25,head:1.545,across:.186,girth:1,size:1},bu={hip:.43,shoulder:.75,head:1.045,across:.158,girth:.84,size:1},wu=[2827558,3811880,2302508],Pc=[{...Di,id:"grandpa",name:"Ông cụ",hip:.73,shoulder:1.17,head:1.465,girth:1.13,shirts:[13614230,12570836,14206880],skins:[14524541,13869702],hairs:[13486274,12894395]},{...Di,id:"grandma",name:"Bà cụ",hip:.69,shoulder:1.1,head:1.395,across:.18,girth:1.06,shirts:[13614495,15000814,15786692],skins:[15114618,14852984],hairs:[10328724,13026498]},{...Di,id:"dad",name:"Bố",across:.192,girth:1.05,shirts:[5989957,4159660,14212576,13129546],skins:[14719600,11432025,14063990],hairs:wu},{...Di,id:"mum",name:"Mẹ",hip:.76,shoulder:1.205,head:1.5,across:.172,girth:.9,shirts:[14523028,12374978,15784352],skins:[15707010,14261872],hairs:[4731434,3352108]},{...bu,id:"boy",name:"Bé trai",shirts:[4751232,15233338,5929405],skins:[15244412,10970961,14590078],hairs:[3484968,3811880,2302508]},{...bu,id:"girl",name:"Bé gái",hip:.4,shoulder:.7,head:.995,across:.146,girth:.76,shirts:[13658172,4170920,15239840],skins:[15772297,13208162],hairs:[4928809,2826800]},{...Di,id:"baker",name:"Cô bán hàng",hip:.76,shoulder:1.205,head:1.5,across:.172,girth:.94,shirts:[13811607],skins:[15642252],hairs:[3681059]},{...Di,id:"barista",name:"Chú bán nước",across:.194,girth:1.08,shirts:[14076075],skins:[14917241],hairs:[2761764]},{...Di,id:"cyclist",name:"Khách xe đạp",across:.182,girth:.95,shirts:[15986922,14252618,9418692],skins:[14851963,10381135],hairs:wu},{id:"puppy",name:"Cún con",hip:.2,shoulder:.4,head:.6,across:.1,girth:1,size:1,shirts:[16777215],skins:[16777215],hairs:[16777215]}];function xv(s,e,t,{skin:n,shirt:i,hair:r}){const o=e.getAttribute("color"),a=e.getAttribute("data"),l=[n,i,r,16777215].map(u=>new se(u));let c=0;s.add(e,{at:t,color:(u,h)=>{h.setRGB(o.getX(c),o.getY(c),o.getZ(c),Bt).multiply(l[a.getX(c)]),c++}})}const Xa=new Map;let ir,Tu=0;function Fo(s){ir||(ir=new Worker(new URL(""+new URL("modelWorker-Ds-r8yaV.js",import.meta.url).href,import.meta.url),{type:"module"}),ir.onmessage=t=>{const{id:n,attributes:i,index:r,groups:o,sphere:[a,l,c,u]}=t.data,h=new rt;for(const[d,f,_]of i)h.setAttribute(d,new Lt(f,_));h.setIndex(new Lt(r,1)),h.groups=o,h.boundingSphere=new xn(new L(a,l,c),u),Xa.get(n).geometry=h,Xa.delete(n)},ir.onerror=t=>console.error("modelWorker",t.message));const e={};return Xa.set(++Tu,e),ir.postMessage({id:Tu,job:s}),e}function*dr(s){for(;!s.geometry;)yield"wait";return s.geometry}const vv=new L(0,1,0);function Xd(s,e,t){s.computeVertexNormals();const n=s.getAttribute("normal"),i=new L,r=new L;for(let o=0;o<e;o++){const a=o*(t+1),l=a+t;i.fromBufferAttribute(n,a).add(r.fromBufferAttribute(n,l)).normalize(),n.setXYZ(a,i.x,i.y,i.z),n.setXYZ(l,i.x,i.y,i.z)}return s}function qd(s,e){const t=[];for(let n=0;n<s-1;n++)for(let i=0;i<e;i++){const r=n*(e+1)+i,o=r+e+1;t.push(r,r+1,o,r+1,o+1,o)}return t}function Kt(s,e=14,t){const n=[...s].sort((h,d)=>h.y-d.y),i=n[0],r=n[n.length-1],o=[{...i,rx:1e-4,rz:1e-4},...n,{...r,rx:1e-4,rz:1e-4}],a=[],l=[],c=r.y-i.y||1;for(const h of o)for(let d=0;d<=e;d++){const f=-Math.PI/2+d/e*Math.PI*2;a.push((h.x??0)+Math.sin(f)*h.rx,h.y,(h.z??0)+Math.cos(f)*h.rz),l.push(d/e,(h.y-i.y)/c)}const u=new rt;return u.setAttribute("position",new De(a,3)),u.setAttribute("uv",new De(l,2)),u.setIndex(qd(o.length,e)),Xd(u,o.length,e)}function gt(s,e,t=6,n=1){const i=g=>typeof e=="number"?e:e[g],r=s.length,o=[],a=[],l=new L,c=new L,u=new L,h=new L,d=s[1].clone().sub(s[0]).normalize();c.crossVectors(Math.abs(d.y)>.9?new L(0,0,1):vv,d).normalize();const f=[0,...s.keys(),r-1];f.forEach((g,m)=>{l.copy(s[Math.min(r-1,g+1)]).sub(s[Math.max(0,g-1)]).normalize(),c.addScaledVector(l,-c.dot(l)).normalize(),u.crossVectors(l,c);const p=m===0||m===f.length-1?1e-4:Math.max(1e-4,i(g));for(let x=0;x<=t;x++){const M=x/t*Math.PI*2;h.copy(s[g]).addScaledVector(c,Math.cos(M)*p).addScaledVector(u,Math.sin(M)*p*n),o.push(h.x,h.y,h.z),a.push(x/t,g/(r-1))}});const _=new rt;return _.setAttribute("position",new De(o,3)),_.setAttribute("uv",new De(a,2)),_.setIndex(qd(f.length,t)),Xd(_,f.length,t)}const oe=(s,e,t)=>new L(s,e,t);function ee(s=0,e=0,t=0,n=1,i=n,r=n,o=0,a=0,l=0){return new Ce().compose(oe(s,e,t),new si().setFromEuler(new _n(o,a,l)),oe(n,i,r))}class Nn{constructor(){F(this,"slot","body");F(this,"limb","");F(this,"close",!0);F(this,"accept");F(this,"owners",[]);F(this,"limbs",[]);F(this,"positions",[]);F(this,"normals",[]);F(this,"colors",[]);F(this,"uvs",[]);F(this,"data",[]);F(this,"grains",[]);F(this,"bones",[]);F(this,"weights",[]);F(this,"indices",[])}add(e,{color:t=16777215,at:n,skin:i=0,group:r=0,data:o=[0,0],grain:a=0,uv:l=[0,0,1,1]}={}){var w,b;if(this.accept&&!this.accept(this.slot))return this;const c=e.getAttribute("position"),u=e.getAttribute("normal"),h=e.getAttribute("uv"),d=this.positions.length/3,f=new L,_=new L,g=new se,m=n?new ke().getNormalMatrix(n):void 0,p=n?n.determinant()<0:!1;typeof t!="function"&&g.set(t);for(let E=0;E<c.count;E++){f.fromBufferAttribute(c,E),_.fromBufferAttribute(u,E),n&&f.applyMatrix4(n),m&&_.applyMatrix3(m).normalize(),typeof t=="function"&&t(f,g,E),this.positions.push(f.x,f.y,f.z),this.normals.push(_.x,_.y,_.z),this.colors.push(g.r,g.g,g.b),this.uvs.push(K.lerp(l[0],l[2],(h==null?void 0:h.getX(E))??0),K.lerp(l[1],l[3],(h==null?void 0:h.getY(E))??0)),this.data.push(o[0],o[1]),this.grains.push(a),this.owners.push(this.slot),this.limbs.push(this.limb);const[C,S,y]=typeof i=="number"?[i,i,0]:i(f);this.bones.push(C,S,0,0),this.weights.push(1-y,y,0,0)}const x=(w=this.indices)[r]??(w[r]=[]),M=(b=e.index)==null?void 0:b.array,v=(M==null?void 0:M.length)??c.count;for(let E=0;E<v;E+=3){const C=d+(M?M[E]:E),S=d+(M?M[E+1]:E+1),y=d+(M?M[E+2]:E+2);p?x.push(C,y,S):x.push(C,S,y)}return this}box(e,t,n,i,r,o,a,l=0,c=0,u=0,h=[0,0]){return this.add(yv,{color:a,data:h,at:ee(e,t,n,i,r,o,c,l,u)})}ball(e,t,n,i,r,o,a){return this.add(Mv,{color:a,at:ee(e,t,n,i,r,o)})}get count(){return this.positions.length/3}stretch(e,t,n,i){const r=new L,o=t.clone().invert();for(let a=e;a<this.count;a++)r.fromArray(this.positions,a*3).applyMatrix4(o),!(r.y>=n)&&(r.y=n+(r.y-n)*i,r.applyMatrix4(t),this.positions[a*3]=r.x,this.positions[a*3+1]=r.y,this.positions[a*3+2]=r.z,r.fromArray(this.normals,a*3),r.y/=i,r.normalize(),this.normals[a*3]=r.x,this.normals[a*3+1]=r.y,this.normals[a*3+2]=r.z);return this}twist(e,t,n,i){const r=new L;for(let o=0;o<this.count;o++){r.fromArray(this.positions,o*3);const a=K.lerp(n,i,K.smoothstep(r.y,e,t)),l=Math.cos(a),c=Math.sin(a);for(const u of[this.positions,this.normals]){const h=u[o*3],d=u[o*3+2];u[o*3]=h*l+d*c,u[o*3+2]=d*l-h*c}}return this}fur(e,t){const n=this.count,i=new L,r=this.indices.map(o=>(o==null?void 0:o.slice())??[]);for(let o=1;o<=e;o++){const a=o/e,l=new Int32Array(n).fill(-1);for(let c=0;c<n;c++){if(this.grains[c]!==-1)continue;const u=c*3,h=t(i.fromArray(this.positions,u))*a;l[c]=this.count,this.positions.push(i.x+this.normals[u]*h,i.y+this.normals[u+1]*h-h*a*.55,i.z+this.normals[u+2]*h),this.normals.push(this.normals[u],this.normals[u+1],this.normals[u+2]),this.colors.push(this.colors[u],this.colors[u+1],this.colors[u+2]),this.uvs.push(h,0),this.data.push(this.data[c*2],this.data[c*2+1]),this.grains.push(-1-.4*a);for(let d=0;d<4;d++)this.bones.push(this.bones[c*4+d]),this.weights.push(this.weights[c*4+d])}r.forEach((c,u)=>{for(let h=0;h<c.length;h+=3)l[c[h]]>=0&&l[c[h+1]]>=0&&l[c[h+2]]>=0&&this.indices[u].push(l[c[h]],l[c[h+1]],l[c[h+2]])})}return this}occlude(e=.7,t=.021,n=[]){const i=this.positions,r=i.length/3,o=[1e9,1e9,1e9],a=[0,0,0];for(let x=0;x<i.length;x++)o[x%3]=Math.min(o[x%3],i[x]);for(let x=0;x<i.length;x++)a[x%3]=Math.max(a[x%3],Math.floor((i[x]-o[x%3])/t)+1);const[l,c,u]=a,[h,d,f]=o,_=new Uint8Array(l*c*u),g=(x,M,v)=>{const w=Math.floor((x-h)/t),b=Math.floor((M-d)/t),E=Math.floor((v-f)/t);return w<0||b<0||E<0||w>=l||b>=c||E>=u?-1:(E*c+b)*l+w};for(const x of this.indices)if(x)for(let M=0;M<x.length;M+=3){const v=x[M]*3,w=x[M+1]*3,b=x[M+2]*3,E=Math.max(Math.abs(i[v]-i[w])+Math.abs(i[v+1]-i[w+1])+Math.abs(i[v+2]-i[w+2]),Math.abs(i[v]-i[b])+Math.abs(i[v+1]-i[b+1])+Math.abs(i[v+2]-i[b+2])),C=Math.min(8,Math.ceil(E/t*.8));for(let S=0;S<=C;S++)for(let y=0;y<=C-S;y++){const R=S/C||0,N=y/C||0,I=1-R-N,U=g(i[v]*I+i[w]*R+i[b]*N,i[v+1]*I+i[w+1]*R+i[b+1]*N,i[v+2]*I+i[w+2]*R+i[b+2]*N);U>=0&&(_[U]=1)}}const m=Array.from({length:14},(x,M)=>{const v=1-(M+.5)/7,w=Math.sqrt(1-v*v);return[Math.cos(M*2.399)*w,v,Math.sin(M*2.399)*w]}),p=new Float32Array(r);for(let x=0;x<r;x++){const M=this.normals[x*3],v=this.normals[x*3+1],w=this.normals[x*3+2],b=i[x*3]+M*t*1.6,E=i[x*3+1]+v*t*1.6,C=i[x*3+2]+w*t*1.6;let S=0,y=0;for(let R=0;R<m.length;R++){const N=m[R],I=N[0],U=N[1],H=N[2],V=I*M+U*v+H*w;if(V<.18)continue;const Z=V*(1+.35*U);y+=Z;let k=0;for(let te=0;te<4&&!k;te++){const le=t*(.5+te*1.7),pe=g(b+I*le,E+U*le,C+H*le);pe>=0&&_[pe]&&(k=1-te/4.6)}S+=Z*(1-k)}p[x]=y>0?e*(1-S/y):0}for(let x=0;x<3;x++){const M=new Float32Array(r),v=new Uint16Array(r);for(const w of this.indices)if(w)for(let b=0;b<w.length;b+=3)for(let E=0;E<3;E++){const C=w[b+E],S=w[b+(E+1)%3];M[C]+=p[S],M[S]+=p[C],v[C]++,v[S]++}for(let w=0;w<r;w++)v[w]&&(p[w]=p[w]*.4+M[w]/v[w]*.6)}for(let x=0;x<r;x++){const M=p[x]*(n.includes(this.bones[x*4])?.35:this.grains[x]===-5?.62:1);this.colors[x*3]*=1-M*.86,this.colors[x*3+1]*=1-M,this.colors[x*3+2]*=1-M*.97}return this}split(e=!1){const t=new Map,n=i=>i>0?"hair":i<-6.5?"plain":i<-5.5?"eye":i<-4.5?"skin":i<-3.5?"clear":i<-1.5?"cloth":i<-.5?"fur":"plain";return this.indices.forEach((i,r)=>{for(let o=0;o<i.length;o+=3){const a=this.owners[i[o]],l=n(this.grains[i[o]]),c=`${a}|${l}|${r}`;let u=t.get(c);u||t.set(c,u={slot:a,kind:l,group:r,index:[]}),u.index.push(i[o],i[o+1],i[o+2])}}),[...t.values()].map(({slot:i,kind:r,group:o,index:a})=>{const l=[...new Set(a)],c=new Map(l.map((d,f)=>[d,f])),u=new rt,h=(d,f,_)=>u.setAttribute(d,new De(l.flatMap(g=>f.slice(g*_,g*_+_)),_));return h("position",this.positions,3),h("normal",this.normals,3),h("color",this.colors,3),h("uv",this.uvs,2),h("data",this.data,2),h("grain",this.grains,1),e&&(u.setAttribute("skinIndex",new Do(l.flatMap(d=>this.bones.slice(d*4,d*4+4)),4)),h("skinWeight",this.weights,4)),u.setIndex(a.map(d=>c.get(d))),{slot:i,kind:r,group:o,geometry:u,limbs:l.map(d=>this.limbs[d])}})}build(e=!1){const t=new rt,n=(r,o,a)=>t.setAttribute(r,new De(o,a));n("position",this.positions,3),n("normal",this.normals,3),n("color",this.colors,3),n("uv",this.uvs,2),n("data",this.data,2),this.grains.some(Boolean)&&n("grain",this.grains,1),e&&(t.setAttribute("skinIndex",new Do(this.bones,4)),n("skinWeight",this.weights,4));const i=[];return this.indices.forEach((r,o)=>{this.indices.length>1&&t.addGroup(i.length,r.length,o);for(const a of r)i.push(a)}),t.setIndex(i),t.computeBoundingSphere(),t}mesh(e,t=!0){const n=new Ze(this.build(),e);return n.castShadow=t,n.receiveShadow=!0,n}}const yv=new Un(1,1,1),Mv=new tn(1,12,9);function Nt(s){return()=>(s=s*1664525+1013904223>>>0,s/4294967296)}(()=>{const s=new tn(1,18,14),e=s.getAttribute("normal"),t=new L;for(let n=0;n<e.count;n++)t.fromBufferAttribute(e,n),t.z+=1.15,t.normalize(),e.setXYZ(n,t.x,t.y,t.z);return s})();const br=new gc(new Uint8Array([92,118,238,255]),4,1,qo);br.minFilter=br.magFilter=Vt;br.needsUpdate=!0;const Sv=new Rt({color:1386024,side:Pt});function sr(s){return new Ld({color:s,gradientMap:br})}function Yi(s){const e=new Ld({gradientMap:br,...s});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
      float edgeLight=pow(1.0-clamp(dot(normalize(vViewPosition),normal),0.0,1.0),3.2);
      outgoingLight+=edgeLight*(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse*0.35)*vec3(1.0,0.82,0.55)*0.34;
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"rim-toon",e}const bv=`
  varying vec4 vGrain;
  varying vec2 vStrand;
  float hash1(float n) { return fract(sin(n*127.1)*43758.5453); }
  float line1(float x) { float i=floor(x),f=fract(x);f=f*f*(3.0-2.0*f);return mix(hash1(i),hash1(i+1.0),f); }
  float hash3(vec3 p) { p=fract(p*vec3(0.1031,0.1030,0.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z); }
  float cloud(vec3 x) {
    vec3 i=floor(x),f=fract(x);f=f*f*(3.0-2.0*f);
    return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),
      mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z);
  }`,wv=`
  float gloss=0.0,flesh=0.0,seen=1.0;
  {
    float relief=0.0,fine=0.0;
    vec3 eyeX=dFdx(-vViewPosition),eyeY=dFdy(-vViewPosition),spotX=dFdx(vGrain.xyz),spotY=dFdy(vGrain.xyz);
    vec2 strandX=dFdx(vStrand),strandY=dFdy(vStrand);
    float pixel=max(length(spotX),length(spotY));
    if (vGrain.w<-6.5) {
    } else if (vGrain.w>0.5) {
      roughnessFactor=0.50;
      float x=vStrand.x*vGrain.w+0.5*sin(vStrand.y*5.0),wide=(abs(strandX.x)+abs(strandY.x))*vGrain.w;
      fine=1.0-smoothstep(0.30,0.90,wide);
      // Broad streaks stay in view from afar; single hairs show up close.
      float broad=1.0-smoothstep(0.12,0.40,wide*0.36),streak=mix(0.5,line1(x*0.36+3.0),broad);
      float thread=0.40*line1(x)+0.30*line1(x*2.7+7.0)+0.30*streak;
      diffuseColor.rgb*=mix(1.0,0.70+0.60*thread,fine)*(0.80+0.42*streak);
      #if NUM_DIR_LIGHTS>0
        vec3 mid=normalize(directionalLights[0].direction+normalize(vViewPosition));
        gloss=pow(max(0.0,dot(normal,mid)),9.0)*0.30*mix(0.55,0.42+0.36*smoothstep(0.25,0.85,thread),fine);
      #endif
      relief=thread*0.0003*fine;
    } else if (vGrain.w<-5.5) {
      roughnessFactor=0.16;
    } else if (vGrain.w<-4.5) {
      roughnessFactor=0.70;
      flesh=1.0;
      // Skin is never one flat tone: faint warm patches, and pores up close.
      float patches=cloud(vGrain.xyz*16.0)-0.5;
      diffuseColor.rgb*=vec3(1.0)+patches*vec3(0.05,0.10,0.10);
      fine=1.0-smoothstep(0.0010,0.0040,pixel);
      if (fine>0.0) { float pore=cloud(vGrain.xyz*330.0);relief=pore*0.00035*fine;diffuseColor.rgb*=1.0-0.045*fine*(1.0-pore); }
    } else if (vGrain.w<-3.5) {
      roughnessFactor=0.10;
      // Clear plastic: mostly holes when seen face on, solid along its outline.
      float rim=pow(1.0-abs(dot(normalize(vViewPosition),normal)),2.0);
      float cover=max(smoothstep(0.10,0.50,rim),vGrain.w<-4.1?0.24+0.4*rim:0.0);
      #ifdef ALPHA_TO_COVERAGE
        seen=cover;
      #else
      if (fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))))>cover) discard;
      #endif
    } else if (vGrain.w<-2.5) {
      vec2 q=vStrand*vec2(64.0,30.0);
      float wide=max(fwidth(q.x),fwidth(q.y)),row=floor(q.y);
      fine=1.0-smoothstep(0.35,0.95,wide);
      float reed=abs(sin(3.14159*(q.x+0.5*mod(row,2.0))))*sin(3.14159*fract(q.y));
      diffuseColor.rgb*=mix(1.0,0.72+0.46*reed,fine);
      relief=reed*0.0030*fine;
    } else if (vGrain.w<-1.5) {
      roughnessFactor=0.89;
      fine=1.0-smoothstep(0.004,0.016,pixel);
      if (fine>0.0) {
        vec3 q=vGrain.xyz*vec3(13.0,7.0,13.0);
        float bend=cloud(q+cloud(q*0.6)*2.2)-0.5,crease=exp(-bend*bend*21.0);
        // Stiff cloth, such as canvas, creases far less (-1.7).
        if (vGrain.w>-1.85) fine*=0.30;
        // A loose jersey creases more (-2.08).
        else if (vGrain.w<-2.04) fine*=2.6;
        relief=(crease*0.0026+cloud(q*2.6)*0.0012)*fine;
        diffuseColor.rgb*=1.0-0.07*fine*(1.0-crease);
        // Plain weave, seen only from close by.
        diffuseColor.rgb*=1.0-0.05*(1.0-smoothstep(0.0016,0.0032,pixel))*(0.5+0.5*sin((vGrain.x+vGrain.z)*820.0)*sin(vGrain.y*820.0));
      }
    } else if (vGrain.w<-0.5) {
      fine=1.0-smoothstep(0.0012,0.0045,pixel);
      float layer=clamp((-1.0-vGrain.w)*2.5,0.0,1.0);
      if (layer>0.02) {
        float strand=0.72*cloud(vGrain.xyz*290.0)+0.28*cloud(vGrain.xyz*60.0);
        if (fine<0.05||strand<0.30+0.42*layer) discard;
      }
      if (fine>0.0) {
        vec3 q=vGrain.xyz+0.012*vec3(cloud(vGrain.xyz*24.0),0.0,cloud(vGrain.zyx*24.0));
        float hair=0.6*cloud(q*vec3(210.0,34.0,210.0))+0.4*cloud(q*vec3(420.0,60.0,420.0));
        float tuft=cloud(q*vec3(46.0,20.0,46.0));
        diffuseColor.rgb*=mix(1.0,0.74+0.40*hair+0.14*tuft,fine);
        diffuseColor.rgb*=mix(1.0,0.86+0.30*layer,fine);
        relief=(hair*0.0030+tuft*0.0040)*fine*(1.0-layer);
      }
    }
    vec3 r1=cross(eyeY,normal),r2=cross(normal,eyeX);
    float det=dot(eyeX,r1);
    vec3 slope=sign(det)*(dFdx(relief)*r1+dFdy(relief)*r2);
    if (abs(det)>1e-10) normal=normalize(abs(det)*normal-slope);
  }`;function Hi(s,e=.05){const t=new Cr({roughness:.8,metalness:0,alphaToCoverage:!0,blending:ic,blendSrc:rl,blendDst:Zu,blendSrcAlpha:rl,blendDstAlpha:gr,...s});return t.onBeforeCompile=n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
        attribute float grain;
        varying vec4 vGrain;
        varying vec2 vStrand;`).replace("#include <fog_vertex>",`#include <fog_vertex>
        vGrain=vec4(position,grain);
        // Layers of fur look up the strand at their root.
        if (grain<-1.01&&grain>-1.5) vGrain.xyz-=normal*uv.x-vec3(0.0,uv.x*(-1.0-grain)*2.5*0.55,0.0);
        vStrand=uv;`),n.fragmentShader=n.fragmentShader.replace("#include <clipping_planes_pars_fragment>",`#include <clipping_planes_pars_fragment>${bv}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec3 plane=cross(dFdx(vViewPosition),dFdy(vViewPosition));
        // Slivers thinner than a pixel have no direction of their own.
        if (dot(plane,plane)>1e-20&&dot(normalize(plane),normal)>0.5) normal=normalize(mix(normal,normalize(plane),${e.toFixed(3)}));${wv}`).replace("#include <opaque_fragment>",`
        float paint=max(dot(diffuseColor.rgb,vec3(0.3333)),0.02);
        float sunlit=smoothstep(0.0,0.90,dot(reflectedLight.directDiffuse,vec3(0.3333))/paint);
        if (vGrain.w>0.5) {
          // Hair reflects in its own colour, or a warm lamp would leave brown smears on black hair.
          float shine=dot(reflectedLight.directSpecular,vec3(0.3333));
          outgoingLight+=shine*0.55*mix(vec3(1.0),diffuseColor.rgb/paint,0.75)-reflectedLight.directSpecular;
          // Light scatters between the strands, so the shaded side of the hair never falls to black.
          outgoingLight=mix(outgoingLight,diffuseColor.rgb*0.95+vec3(0.010,0.0085,0.0085),0.60);
        }
        outgoingLight+=reflectedLight.indirectDiffuse*0.52;
        // Light that travels through skin comes out red where the sun starts to fade.
        outgoingLight+=flesh*paint*(1.0-abs(2.0*sunlit-1.0))*vec3(0.20,0.045,0.020);
        outgoingLight*=mix(vec3(0.94,0.96,1.05),vec3(1.06,1.0,0.93),sunlit);
        // Warm light catching the edges, then a little more colour than the tone curve would leave.
        float edge=pow(1.0-clamp(dot(normalize(vViewPosition),normal),0.0,1.0),3.0);
        outgoingLight+=(vGrain.w>0.0?0.35:1.0)*edge*(diffuseColor.rgb*0.7+(vGrain.w>0.0?0.10*diffuseColor.rgb/paint*min(1.0,paint*5.0):vec3(0.10)))*(vGrain.w>0.0?vec3(0.92,0.90,0.88):vec3(1.0,0.80,0.56))*(0.16+0.30*sunlit)*min(1.0,dot(reflectedLight.indirectDiffuse,vec3(1.0))/paint);
        outgoingLight+=gloss*(diffuseColor.rgb*1.5+0.045)*(0.25+0.75*sunlit);
        outgoingLight=max(vec3(0.0),mix(vec3(dot(outgoingLight,vec3(0.30,0.59,0.11))),outgoingLight,1.06+0.05*flesh));
        #include <opaque_fragment>
        gl_FragColor.a=seen;`)},t.customProgramCacheKey=()=>"matte-"+e,t}let qa;function Yd(){if(qa)return qa;const s=new Jo({depthPacking:Yo});return s.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
attribute float grain;`).replace("#include <project_vertex>",`#include <project_vertex>
        if (grain<-6.5||(grain<-5.2&&grain>-5.5)||(grain<-3.5&&grain>-4.5)||(grain<-2.2&&grain>-2.5)) gl_Position=vec4(0.0,0.0,-2.0,1.0);
        else if (grain>0.5||(grain<-2.1&&grain>-3.4)) gl_Position.z-=0.20*projectionMatrix[2][2];`)},s.customProgramCacheKey=()=>"soft-shadow",qa=s,s}let fi;function Tv(){if(fi)return fi;const s=document.createElement("canvas");s.width=s.height=32;const e=s.getContext("2d");e.fillStyle="#999",e.fillRect(0,0,32,32);for(let t=0;t<4;t++)for(let n=0;n<4;n++)e.fillStyle="#fff",e.beginPath(),e.ellipse(n*8+(t%2?6:2),t*8+4,1.7,3.2,.5,0,6.3),e.fill(),e.fillStyle="#333",e.beginPath(),e.ellipse(n*8+(t%2?2:6),t*8+4,1.4,2.2,0,0,6.3),e.fill();return fi=new Fn(s),fi.wrapS=fi.wrapT=In,fi.repeat.set(34,17),fi.anisotropy=8,fi}const Kl={transparent:!1,blending:ic,blendSrc:Co,blendDst:gr},Kd=new en(1,1).rotateX(-Math.PI/2),jd=new Qt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,vertexShader:`varying vec2 at;
    void main() {
      at=uv*2.0-1.0;
      vec4 p=vec4(position,1.0);
      #ifdef USE_INSTANCING
        p=instanceMatrix*p;
      #endif
      gl_Position=projectionMatrix*modelViewMatrix*p;
    }`,fragmentShader:`varying vec2 at;
    void main() {
      float near=1.0-smoothstep(0.0,1.0,length(at));
      gl_FragColor=vec4(0.03,0.06,0.09,near*near*0.62);
    }`});function $d(s){const e=new gn(Kd,jd,s);return e.renderOrder=1,e.frustumCulled=!1,e}const Zd=jd.clone();Zd.setValues({...Kl,depthTest:!1});function Ev(s){const e=new Ze(Kd,Zd);return e.scale.set(s,1,s*.86),e.position.y=.026,e.renderOrder=1.5,e}const Eu=[16760149,16744788,15857569,4908223,15660508,16764980];class Av{constructor(){F(this,"group",new yt);F(this,"trail",new yt);F(this,"flash",new yt);F(this,"ray",new zs(.034,.52,4));F(this,"gold",new Rt({color:16768611,transparent:!0,depthWrite:!1}));F(this,"flashTime",0);F(this,"particles",[]);F(this,"confettiGeometry",new Un(.16,.035,.11));F(this,"confettiMaterials",Eu.map(e=>new Rt({color:e})));F(this,"markers",Array.from({length:14},(e,t)=>{const n=new Ze(new tn(.09,8,6),new Rt({color:16773546,transparent:!0,opacity:(1-t/14)*.7,depthWrite:!1}));return n.visible=!1,this.trail.add(n),n}));F(this,"positions",[]);F(this,"hitstop",0);F(this,"shake",0);this.group.add(this.trail,this.flash);for(let e=0;e<10;e++){const t=new Ze(this.ray,this.gold),n=e*Math.PI/5+.23;t.rotation.z=n,t.scale.y=e%2?.54:1;const i=.23+.26*t.scale.y;t.position.set(-Math.sin(n)*i,Math.cos(n)*i,0),this.flash.add(t)}this.flash.visible=!1}setTrailStyle(e){const t=e==="gold-trail"?16766044:16773546;for(const n of this.markers)n.material.color.setHex(t)}clear(){this.positions.length=0;for(const e of this.markers)e.visible=!1;for(const e of this.particles)this.group.remove(e.mesh);this.particles.length=0,this.shake=this.hitstop=0,this.flashTime=0,this.flash.visible=!1}impact(e,t){const n=e==="goal";if(this.shake=n?.6:e==="bicycle"?.45:e==="shot"?.21:0,this.hitstop=n?.07:e==="bicycle"?.085:e==="shot"?.035:0,!this.shake&&e!=="save")return;if(e==="bicycle"||e==="shot"){this.flash.position.set(t.x,t.y,t.z),this.flash.rotation.y=Math.atan2(-t.vz,t.vx)*.35,this.flashTime=e==="bicycle"?.21:.14;return}const i=n?88:12;for(let r=0;r<i;r++){const o=new Ze(this.confettiGeometry,this.confettiMaterials[r%Eu.length]);o.position.set(t.x+(n?(Math.random()-.5)*2:0),t.y,t.z+(n?(Math.random()-.5)*4:0)),o.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6),o.scale.setScalar(n?.7+Math.random()*.8:1);const a=new L((Math.random()-.5)*(n?12:8),2+Math.random()*(n?10:3),(Math.random()-.5)*(n?12:8));this.group.add(o),this.particles.push({mesh:o,velocity:a,life:n?1.5+Math.random()*1.5:.22+Math.random()*.35})}}update(e,t){if(this.flashTime=Math.max(0,this.flashTime-t),this.flash.visible=this.flashTime>0,this.gold.opacity=Math.min(1,this.flashTime*10),this.flash.scale.setScalar(1.45-this.flashTime*2.6),this.shake=Math.max(0,this.shake-t*1.5),this.hitstop=Math.max(0,this.hitstop-t),e.owner!==null||Math.hypot(e.vx,e.vz)<8)this.positions.length=0;else{const n=this.positions[0],i=new L(e.x,e.y,e.z);n&&i.distanceTo(n)>4&&(this.positions.length=0),(!n||i.distanceTo(n)>.09)&&this.positions.unshift(i),this.positions.length=Math.min(this.positions.length,this.markers.length)}this.markers.forEach((n,i)=>{n.visible=i<this.positions.length,n.visible&&(n.position.copy(this.positions[i]),n.scale.setScalar(1-i/17))}),this.particles=this.particles.filter(n=>(n.life-=t,n.life<=0||n.mesh.position.y<-.05?(this.group.remove(n.mesh),!1):(n.velocity.y-=12*t,n.mesh.position.addScaledVector(n.velocity,t),n.mesh.rotation.x+=t*6,n.mesh.rotation.z+=t*9,!0)))}dispose(){this.clear(),this.ray.dispose(),this.gold.dispose();for(const e of this.markers)e.geometry.dispose(),e.material.dispose();this.confettiGeometry.dispose();for(const e of this.confettiMaterials)e.dispose()}}const fr={uTime:{value:0},uExcite:{value:0},uSide:{value:0}},ho=["dad","boy","mum","girl","grandpa","cyclist","grandma","boy","dad","mum","girl"],Rv=`
  attribute vec2 data;
  attribute vec3 iShirt,iSkin,iHair;
  attribute vec4 iMood;
  uniform float uTime,uExcite;
  uniform vec4 uBuild; // half shoulder width, shoulder height, arm swing, hop
  float crowdLift() {
    float eager=smoothstep(0.25,0.75,uExcite+iMood.z*0.5-0.2);
    // A stadium wave rolls along the stand between big moments.
    float wave=pow(max(0.0,sin(iMood.w*0.16-uTime*1.15)),14.0);
    return clamp(max(max(eager,wave),step(0.80,iMood.z)*(0.5+0.5*sin(uTime*0.7+iMood.x*3.0))),0.0,1.0);
  }
  float crowdAngle(float lift) {
    float beat=sin(uTime*(6.5+iMood.y*2.0)+iMood.x*6.283);
    return mix(0.10+0.05*sin(uTime*1.3+iMood.x*9.0),2.55+0.35*beat,lift);
  }`;function Cv(s,e,t){const n=Hi({vertexColors:!0}),i=s.id==="boy"||s.id==="girl",r=new $e(s.across,e,i?.68:1,t==="stand"?.24:.07),o=n.onBeforeCompile;return n.onBeforeCompile=(a,l)=>{o.call(n,a,l),Object.assign(a.uniforms,fr,{uBuild:{value:r}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
${Rv}`).replace("#include <beginnormal_vertex>",`
        float lift=crowdLift(),part=abs(data.y),side=sign(data.y);
        // 1 is a free arm that flies up, 3 an arm with something in it, 4 a wagging tail.
        float swing=part==1.0?crowdAngle(lift)*side*uBuild.z
          :part==3.0?(0.05*sin(uTime*2.1+iMood.x*9.0)+lift*(0.22+0.20*sin(uTime*8.0+iMood.x*6.283)))*side:0.0;
        if (part==1.0) swing-=0.10*side;
        mat2 armTurn=mat2(cos(swing),sin(swing),-sin(swing),cos(swing));
        vec3 objectNormal=normal;
        if (part==1.0||part==3.0) objectNormal.xy=armTurn*objectNormal.xy;`).replace("#include <begin_vertex>",`
        vec3 transformed=position;
        if (part==1.0||part==3.0) {
          vec2 pivot=vec2(side*uBuild.x,uBuild.y);
          transformed.xy=pivot+armTurn*(transformed.xy-pivot);
        } else if (part==4.0) transformed.x+=sin(uTime*(9.0+lift*9.0))*0.5*(position.y-0.09);
        float hop=max(0.0,sin(uTime*(6.5+iMood.y*2.0)+iMood.x*6.283));
        transformed.y+=hop*lift*(0.05+uBuild.w*smoothstep(0.3,1.0,uExcite));
        transformed.x+=sin(uTime*1.7+iMood.x*6.283)*0.030*position.y;`).replace("#include <color_vertex>",`#include <color_vertex>
        vColor.rgb*=data.x<0.5?iSkin:data.x<1.5?iShirt:data.x<2.5?iHair:vec3(1.0);`)},n.customProgramCacheKey=()=>"crowd",n}function*Au(s,e,t,n=t){const i=Nt(57),r=[];e.forEach((u,h)=>{let d=h*7+Math.floor(i()*3);for(;!u.who&&r.slice(-2).some(({id:f})=>f===ho[d%ho.length]);)d++;r.push({seat:u,id:u.who??ho[d%ho.length]})});const o=r.filter(({seat:u})=>!u.seated||u.y<.05),a=$d(o.length),l=new ut;o.forEach(({seat:u,id:h},d)=>{const f=h==="puppy"?.7:u.seated?1.25:h==="boy"||h==="girl"?.7:.92;l.position.set(u.x,Math.max(0,u.y)+.03,u.z+(u.seated?.12:.02)),l.scale.set(f,1,f*.86),l.updateMatrix(),a.setMatrixAt(d,l.matrix)}),o.length&&s.add(a);const c=Pc.flatMap(u=>["sit","ground","stand"].flatMap(h=>{const d=r.filter(({seat:f,id:_})=>_===u.id&&h===(!f.seated||_==="puppy"?"stand":f.y<.05?"ground":"sit"));return d.length?[{person:u,pose:h,own:d,made:Fo({kind:"folk",id:u.id,pose:h,fine:t,close:!1})}]:[]}));for(const{person:u,pose:h,own:d,made:f}of c){const _=yield*dr(f),g=new Float32Array(d.length*3),m=g.slice(),p=g.slice(),x=new Float32Array(d.length*4),M=u.shoulder-(h==="stand"?0:u.hip-(h==="sit"?.1:.09)),v=new gn(_,Cv(u,M,h),d.length),w=new ut,b=new se;d.forEach(({seat:E},C)=>{w.position.set(E.x,h==="sit"?E.y:Math.max(0,E.y),E.z),w.rotation.y=(E.turn??0)+(i()-.5)*.35,w.scale.setScalar(.98+i()*.1),w.updateMatrix(),v.setMatrixAt(C,w.matrix);const S=y=>b.set(y[Math.floor(i()*y.length)]);S(u.shirts).toArray(g,C*3),S(u.skins).toArray(m,C*3),S(u.hairs).toArray(p,C*3),x.set([i(),i(),E.energy??i(),E.x],C*4)});for(const[E,C,S]of[["iShirt",g,3],["iSkin",m,3],["iHair",p,3],["iMood",x,4]])_.setAttribute(E,new vi(C,S));v.castShadow=n,v.customDepthMaterial=Yd(),v.receiveShadow=!0,v.computeBoundingSphere(),s.add(v),yield}}function Pv(s,e){const t=new Nn;t.add(gt([oe(0,-1.2,0),oe(0,1.15,0)],.022,6),{color:12089925});const n=new gn(t.build(),Yi({vertexColors:!0}),e.length),i=new en(1.25,.78,10,3).translate(.64,.74,0),r=new qi({side:Ot});r.onBeforeCompile=c=>{Object.assign(c.uniforms,fr),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime,uExcite;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float phase=instanceMatrix[3].x;
        transformed.z+=sin(position.x*5.0-uTime*(5.0+uExcite*3.0)+phase)*0.13*position.x;
        transformed.y+=sin(position.x*3.0-uTime*4.0+phase)*0.05*position.x;`)};const o=new gn(i,r,e.length),a=new ut,l=new se;e.forEach((c,u)=>{a.position.set(c.x,c.y,c.z),a.rotation.set(0,Math.sin(c.x*7)*.4,Math.sin(c.x*3)*.16),a.scale.setScalar(c.size??1),a.updateMatrix(),n.setMatrixAt(u,a.matrix),o.setMatrixAt(u,a.matrix),o.setColorAt(u,l.set(c.color))}),s.add(n,o)}const Lv=[30,58,74],Iv=[255,249,232],Dv=[58,66,74];function Nv(){const t=document.createElement("canvas");t.width=1024,t.height=512;const n=t.getContext("2d"),i=n.createImageData(1024,512),r=h=>{const d=[],f=h.getAttribute("position");for(let _=0;_<f.count;_++){const g=new L().fromBufferAttribute(f,_).normalize();d.every(m=>m.distanceToSquared(g)>.01)&&d.push(g)}return d},o=r(new Rr(1)),a=r(new bc(1)),l=Float64Array.from([...o.map(h=>[h.x,h.y,h.z,1/.9393,1]),...a.map(h=>[h.x,h.y,h.z,1/.915,0])].flat()),c=new Fn(t);c.colorSpace=xt,c.anisotropy=8;function*u(){for(let h=0;h<512;h++){h%32===31&&(yield);const d=(h+.5)/512*Math.PI,f=Math.sin(d),_=Math.cos(d);for(let g=0;g<1024;g++){const m=(g+.5)/1024*Math.PI*2,p=-Math.cos(m)*f,x=Math.sin(m)*f;let M=0,v=0,w=0;for(let R=0;R<l.length;R+=5){const N=(p*l[R]+_*l[R+1]+x*l[R+2])*l[R+3];N>M?(v=M,M=N,w=l[R+4]):N>v&&(v=N)}const b=M-v,E=(h*1024+g)*4,C=K.smoothstep(b,.004,.013),S=.9+.1*K.smoothstep(b,0,.07),y=w?Lv:Iv;for(let R=0;R<3;R++)i.data[E+R]=K.lerp(Dv[R],y[R]*S,C);i.data[E+3]=255}}n.putImageData(i,0,0),c.needsUpdate=!0}return{texture:c,paint:u}}function Uv(){const s=new yt,e=new tn(.33,32,24),{texture:t,paint:n}=Nv(),i=new Cr({map:t,roughness:.38}),r=new Ze(e,i);r.castShadow=!0;const o=new Ze(e,new Rt({color:1777702,side:Pt}));return o.scale.setScalar(1.075),s.add(r,o),{group:s,material:i,paint:n()}}function Fv(){const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d");e.strokeStyle="#fff",e.lineWidth=5,e.lineCap="round";for(const n of[-128,0,128])for(const i of[-128,0,128])for(const[r,o]of[[0,0],[64,64]])e.beginPath(),e.moveTo(n+r-32,i+o-21),e.lineTo(n+r,i+o-43),e.lineTo(n+r+32,i+o-21),e.lineTo(n+r+32,i+o+21),e.lineTo(n+r,i+o+43),e.lineTo(n+r-32,i+o+21),e.closePath(),e.moveTo(n+r,i+o+43),e.lineTo(n+r,i+o+64),e.stroke();const t=new Fn(s);return t.wrapS=t.wrapT=In,t.anisotropy=8,t}const Ru=2.72;class Ov{constructor(e,t){F(this,"group",new yt);F(this,"hit",{value:new $e});F(this,"strength",0);F(this,"speed",0);this.f=e,this.side=t;const n=e.length/2*t,i=e.goal/2,r=Ru,o=n+t*.62,a=n+t*1.62,l=new Nn,c=16775920,u=13226188,h=(v,w,b=c)=>l.add(gt(v,w,12),{color:b,data:[1,0]});for(const v of[-i,i])h([oe(n,-.05,v),oe(n,r,v)],.092),l.ball(n,r,v,.094,.094,.094,c),h([oe(n,r,v),oe(o,r,v)],.045,u),h([oe(o,r,v),oe(a,.05,v)],.045,u),h([oe(n,.05,v),oe(a,.05,v)],.045,u);h([oe(n,r,-i),oe(n,r,i)],.092),h([oe(o,r,-i),oe(o,r,i)],.04,u),h([oe(a,.05,-i),oe(a,.05,i)],.045,u);for(const v of[-i*.7,0,i*.7])l.box(a+t*.12,.12,v,.34,.24,.62,3885647);this.group.add(l.mesh(Yi({vertexColors:!0})));const d=[],f=[],_=[],g=.42,m=(v,w,b,E,C,S)=>{const y=d.length/3,R=v.distanceTo(w)/g,N=v.distanceTo(E)/g;for(let I=0;I<=S;I++)for(let U=0;U<=C;U++){const H=v.clone().lerp(w,U/C).lerp(E.clone().lerp(b,U/C),I/S);d.push(H.x,H.y,H.z),f.push(U/C*R,I/S*N)}for(let I=0;I<S;I++)for(let U=0;U<C;U++){const H=y+I*(C+1)+U;_.push(H,H+1,H+C+1,H+1,H+C+2,H+C+1)}};m(oe(a,.03,-i),oe(a,.03,i),oe(o,r,i),oe(o,r,-i),30,16),m(oe(n,r,-i),oe(n,r,i),oe(o,r,i),oe(o,r,-i),30,4);for(const v of[-i,i])m(oe(n,.03,v),oe(a,.03,v),oe(o,r,v),oe(n,r,v),9,14);const p=new rt;p.setAttribute("position",new De(d,3)),p.setAttribute("uv",new De(f,2)),p.setIndex(_);const x=new Rt({map:Fv(),color:16052966,transparent:!0,opacity:.8,side:Ot,depthWrite:!1});x.onBeforeCompile=v=>{v.uniforms.uHit=this.hit,v.vertexShader=v.vertexShader.replace("#include <common>",`#include <common>
uniform vec4 uHit;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          float pull=exp(-dot(transformed-uHit.xyz,transformed-uHit.xyz)*0.85);
          float loose=smoothstep(0.0,0.5,transformed.y)*smoothstep(0.05,0.5,abs(transformed.x)-${(e.length/2).toFixed(2)});
          transformed.x+=pull*uHit.w*${t.toFixed(1)}*loose;`)};const M=new Ze(p,x);M.renderOrder=3,this.group.add(M)}update(e,t){const n=e.x*this.side-this.f.length/2,i=n>.45&&Math.abs(e.z)<this.f.goal/2&&e.y<Ru;i&&this.hit.value.set(e.x,e.y,e.z,this.hit.value.w);const r=i?Math.min(.75,(n-.45)*.8):0,o=Math.min(t,.03);this.speed+=((r-this.strength)*190-this.speed*10)*o,this.strength+=this.speed*o,this.hit.value.w=this.strength}}class Bv{constructor(){F(this,"time",0);F(this,"position",new L)}apply(e,t,n,i){var g;const r=Ln[e.format].length/2,o=((g=e.event)==null?void 0:g.kind)==="goal"&&Math.abs(e.ball.x)>r;if(this.time=o?i??this.time+n:0,this.position.set(t.x,t.y,t.z),!o)return this.position;const{vx:a,vz:l,vy:c}=e.ball,u=this.time,h=Math.sign(e.ball.x),d=Math.min(1.5,Math.abs(a)*u*.75),f=K.smoothstep(u,.16,.75);this.position.x=e.ball.x+h*(d-f*.55),this.position.z=e.ball.z+l*Math.min(u,.07);const _=Math.max(.33,e.ball.y+c*Math.min(u,.12)-7.5*Math.max(0,u-.1)**2);return this.position.y=_+(_<=.33?Math.abs(Math.sin(u*9))*.32*Math.exp(-u*3.2):0),this.position}}const zv=["#0e4f49","#7a2c1b"],kv=["#35dcbe","#ff8a5c"];class Hv{constructor(){F(this,"group",new yt);F(this,"mode","kickoff");F(this,"discs",[]);F(this,"links",[]);F(this,"clock",9);F(this,"opacity",0)}rebuild(e){this.dispose();const t=Ln[e.format],n=new en(1,1);for(const r of e.players){const o=document.createElement("canvas");o.width=o.height=128;const a=o.getContext("2d");a.fillStyle=kv[r.team],a.globalAlpha=.22,a.beginPath(),a.arc(64,64,56,0,6.3),a.fill(),a.strokeStyle="#fff8e2";for(const[h,d,f,_,g]of[[54,64,64,5,.95],[52,66,63,3,.6]])a.globalAlpha=g,a.lineWidth=_,a.beginPath(),a.ellipse(d,f,h,h*.97,.3,.2,6.35),a.stroke();a.globalAlpha=1,a.font='900 40px "Arial Black", Arial, sans-serif',a.textAlign="center",a.textBaseline="middle",a.lineWidth=8,a.strokeStyle=zv[r.team],a.fillStyle="#fffaf0";const l=r.keeper?"GK":String(r.id%t.count+1);a.strokeText(l,64,99,60),a.fillText(l,64,99,60);const c=new Fn(o);c.colorSpace=xt,c.anisotropy=4;const u=new Ze(n,new Rt({map:c,...Kl,depthWrite:!1,depthTest:!1,toneMapped:!1}));u.rotation.x=-Math.PI/2,u.scale.setScalar(2.1),u.renderOrder=1,this.discs.push(u),this.group.add(u)}const i=(r,o,a)=>{const l=new Ze(n,new Rt({color:16775394,...Kl,depthWrite:!1,depthTest:!1,toneMapped:!1}));l.renderOrder=1,this.links.push({mesh:l,a:r,b:o}),this.group.add(l)};for(const r of[0,1]){let o=[r*t.count],a=1;for(const l of t.lines){const c=Array.from({length:l},(u,h)=>r*t.count+a+h);a+=l;for(let u=1;u<c.length;u++)i(c[u-1],c[u]);c.forEach((u,h)=>i(o[Math.round(h*(o.length-1)/Math.max(1,c.length-1))],u)),o=c}}}show(){this.clock=0}update(e,t,n){this.clock+=t;const i=n&&(this.mode==="always"||this.mode==="kickoff"&&this.clock<3.6);if(this.opacity=K.damp(this.opacity,i?1:0,i?9:4,t),this.group.visible=this.opacity>.02,!!this.group.visible){this.discs.forEach((r,o)=>{const a=e.players[o];r.position.set(a.x,.05,a.z),r.material.opacity=this.opacity*.95,r.scale.setScalar(2.1*(1.25-.25*Math.min(1,this.clock*3)))});for(const{mesh:r,a:o,b:a}of this.links){const l=e.players[o],c=e.players[a],u=c.x-l.x,h=c.z-l.z,d=Math.max(.01,Math.hypot(u,h)-2);r.position.set((l.x+c.x)/2,.045,(l.z+c.z)/2),r.rotation.set(-Math.PI/2,0,-Math.atan2(h,u)),r.scale.set(d*Math.min(1,this.clock*2.2),.07,1),r.material.opacity=this.opacity*.62}}}dispose(){var e;for(const{geometry:t,material:n}of[...this.discs,...this.links.map(i=>i.mesh)])t.dispose(),(e=n.map)==null||e.dispose(),n.dispose();this.discs.length=this.links.length=0,this.group.clear()}}function Cu(s,e){const t=e>5?2:1,n=t===1?e:Math.ceil(e/2),i=(s+e-1)%e,r=i<n?0:1,o=r?e-n:n,l=((r?i-n:i)-(o-1)/2)*(t===1?1.12:1.02);return{x:l,z:-r*1.05-Math.abs(l)*.12,size:n}}const lt=12042180,an=7041656,ei=2829618,Yn=3883078,Es=16774108,Lc=12089925,jn=9394739;function Ic(s,e,t,n=0,i=0,r=1){const o=ee(e,i,t,r,r,r,0,n),a=(l,c,u)=>s.add(l,{color:c,at:u?o.clone().multiply(u):o});return{add:a,box:(l,c,u,h,d,f,_,g=0,m=0,p=0)=>a(Gv,_,ee(l,c,u,h,d,f,g,m,p)),ball:(l,c,u,h,d,f,_,g=0,m=0,p=0)=>a(Vv,_,ee(l,c,u,h,d,f,g,m,p)),rod:(l,c,u,h=6,d=1)=>a(gt(l.map(f=>oe(...f)),c,h,d),u),can:(l,c,u,h,d,f,_,g=14)=>a(new Ve(h,d,f,g),_,ee(l,c,u))}}const Gv=new Un(1,1,1),Vv=new tn(1,12,9),At=(s,e=12)=>new Ed(s.map(t=>oe(...t))).getPoints(e).map(t=>t.toArray());function Oo(s,e,t,n,i,r=9){s.add(new Gt(i,i*.095,8,30),ei,ee(e,t,n)),s.add(new Gt(i*.88,i*.045,6,30),lt,ee(e,t,n));for(let o=0;o<r;o++){const a=o*Math.PI/r,l=Math.cos(a)*i*.88,c=Math.sin(a)*i*.88;s.rod([[e-l,t-c,n],[e+l,t+c,n]],i*.014,lt,4)}s.add(new Ve(i*.13,i*.13,i*.22,12),an,ee(e,t,n,1,1,1,Math.PI/2))}function Jd(s,e,t,n){s.rod([[e,n,t],[e,.13,t]],.022,an),s.add(new Ve(.085,.085,.045,14),ei,ee(e,.085,t,1,1,1,0,0,Math.PI/2)),s.add(new Ve(.04,.04,.052,10),lt,ee(e,.085,t,1,1,1,0,0,Math.PI/2))}function Qd(s,e,t,n,i,r,o,a){const c=[[1,-.16*r*2],[1.01,0],[.8,.36],[.55,.66],[.28,.88],[5e-4,1]].map(([h,d],f)=>new ie(h*i,f?d*r:-i*.115)),u=[...c].reverse().map(h=>new ie(h.x*.985,h.y-.012));for(let h=0;h<8;h++){const d=h%2?a:o,f=h*Math.PI/4;s.add(new Dn(c,5,f,Math.PI/4),d,ee(e,t,n)),s.add(new Dn(u,5,f,Math.PI/4),new se(d).multiplyScalar(.78),ee(e,t,n)),s.rod([[e,t+r-.02,n],[e+Math.sin(f)*i*.8,t+r*.36-.02,n+Math.cos(f)*i*.8],[e+Math.sin(f)*i,t-.012,n+Math.cos(f)*i]],.009,an,4)}s.ball(e,t+r+.02,n,.035,.05,.035,an)}const Wv=(s,e)=>{e.set(Math.sin(s.x*60+s.z*34)>.72?15978380:13600832)},uo=(s,e,t,n,i=0,r=.12)=>s.ball(e,t,n,r,.04,.048,Wv,0,i);function Xv(s){s.box(0,(.34+1.06)/2,0,1.5-.08,1.06-.34-.04,.84-.08,16242279);for(const a of[.34,1.06])s.box(0,a,0,1.5,.055,.84,lt);for(const a of[-1,1])for(const l of[-1,1])s.box(a*(1.5/2-.03),(.34+1.06)/2,l*(.84/2-.03),.06,1.06-.34,.06,lt);s.box(0,1.06+.045,0,1.5+.12,.045,.84+.12,13620953);const r=.84/2-.032,o=(a,l,c,u,h)=>{s.add(new Ve(c,c,.014,22),u,ee(a,l,r,1,1,1,Math.PI/2)),s.add(new Ve(c*.84,c*.84,.02,22),h,ee(a,l,r,1,1,1,Math.PI/2));for(let d=0;d<4;d++)s.box(a,l,r+.012,c*1.6,.007,.003,Es,0,0,d*Math.PI/4)};o(-.5,.78,.105,15235619,16361020),o(-.34,.56,.085,15235619,16498007),o(.1,.86,.07,8038716,13163642),s.box(-.12,.68,r+.004,.17,.29,.016,16777215,0,0,.05),s.box(-.12,.655,r+.01,.142,.215,.016,15764021,0,0,.05),s.rod([[-.1,.7,r+.02],[-.065,.88,r+.02],[-.01,.905,r+.02]],.012,13777461,5),Oo(s,.42,.375,.84/2+.075,.37),Oo(s,.42,.375,-.84/2-.075,.37);for(const a of[-.3,.3])Jd(s,-.58,a,.34);s.rod(At([[-1.5/2,.9,-.3],[-1.5/2-.2,.93,-.3],[-1.5/2-.22,.93,0],[-1.5/2-.2,.93,.3],[-1.5/2,.9,.3]],14),.02,lt,7);for(const[a,l]of[[-.5,15227716],[-.19,16240453]])s.can(a,1.06+.1,.05,.115,.125,.07,10397611),s.can(a,1.06+.24,.05,.115,.115,.21,l,18),s.can(a,1.06+.37,.05,.117,.117,.06,15265520,18),s.can(a,1.06+.415,.05,.122,.122,.03,9410717,18),s.ball(a,1.06+.445,.05,.03,.022,.03,an),s.box(a,1.06+.115,.185,.03,.03,.06,an);for(const[a,l]of[5875670,15778367,14833741].entries()){const c=.1+a*.15;for(let u=0;u<4;u++)s.can(c,1.06+.12+u*.045,-.16,.052,.04,.095,u%2?new se(l).multiplyScalar(.88):l,12)}for(const[a,l]of[15694661,9421396,15775037,14833741].entries()){const c=.08+a*.145;s.can(c,1.06+.13,.18,.05,.038,.12,l,12),s.can(c,1.06+.2,.18,.054,.054,.014,Es,12),s.rod([[c,1.06+.19,.18],[c+.025,1.06+.3,.18]],.008,16777215,5)}s.rod([[.02,1.06,-.02],[.02,2.42,-.02]],.026,lt,8),Qd(s,.02,2.12,-.02,1.12,.44,14041402,Es)}function qv(s){s.box(0,(.32+1.02)/2,0,1.5-.06,1.02-.32,.84-.06,Lc);for(let l=0;l<9;l++)s.box(-1.5/2+.1+l*(1.5-.2)/8,(.32+1.02)/2,.84/2-.027,.01,1.02-.32-.06,.008,jn);for(let l=0;l<5;l++)for(const c of[-1,1])s.box(c*(1.5/2-.027),(.32+1.02)/2,-.84/2+.12+l*.15,.008,1.02-.32-.06,.01,jn);for(const l of[.32+.02,1.02])s.box(0,l,0,1.5+.04,.065,.84+.04,jn);s.box(0,1.02+.05,0,1.5+.1,.04,.84+.1,13603928),Oo(s,.44,.33,.84/2+.07,.325),Oo(s,.44,.33,-.84/2-.07,.325);for(const l of[-.3,.3])Jd(s,-.58,l,.32);s.rod(At([[-1.5/2,.88,-.28],[-1.5/2-.18,.9,-.28],[-1.5/2-.2,.9,0],[-1.5/2-.18,.9,.28],[-1.5/2,.88,.28]],14),.022,an,7);for(const l of[-1,1])for(const c of[-1,1])s.box(l*(1.5/2-.05),(1.02+2.1)/2,c*(.84/2-.05),.052,2.1-1.02,.052,jn);for(const l of[-1,1])s.box(0,2.08,l*(.84/2-.05),1.5+.06,.055,.05,jn);const r=(l,c)=>{c.set(Math.sin(l.x*7.5)>.55?15588532:16181446)};for(const l of[-1,1]){s.box(0,2.27,l*.28,1.5+.34,.03,.66,r,l*.56);for(let c=0;c<9;c++)s.add(new Ve(.104,.104,.024,14),c%2?16181446:15324842,ee(-1.84/2+.102+c*.2045,2.085,l*.565,1,1,1,Math.PI/2))}s.rod([[-1.5/2-.2,2.445,0],[1.5/2+.2,2.445,0]],.026,jn,7);for(const l of[-1,1])for(const c of[-1,1])s.rod([[l*(1.5/2+.1),2.44,0],[l*(1.5/2+.1),2.1,c*.52]],.02,jn,6);const o=.36,a=1.02+.07;for(const l of[-1,1])for(const c of[-1,1])s.box(o+l*.29,a+.3,c*.24,.022,.6,.022,lt);for(const l of[0,.2,.4,.6])s.box(o,a+l,0,.6,.016,.5,l===.6?14674412:13227224);s.box(o,a+.3,-.245,.58,.6,.008,14083818);for(const l of[.05,.25,.45])for(let c=0;c<3;c++)uo(s,o-.18+c*.18,a+l,.12,1.25,.105),uo(s,o-.18+c*.18,a+l,-.08,1.25,.105);for(const l of[-.1,.1])uo(s,o+l,a+.655,.02,.35,.13);s.box(-.28,1.02+.085,.12,.52,.022,.36,13212254);for(let l=0;l<4;l++)uo(s,-.44+l*.11,1.02+.125,.12,1.35,.135);s.can(-.62,1.02+.165,.02,.06,.05,.19,Es,12);for(let l=0;l<5;l++)s.rod([[-.62,1.02+.22,.02],[-.655+l*.018,1.02+.4,.02+l%2*.03]],.01,14857320,5);for(const[l,c]of[[-.6,15784372],[-.46,12866351],[-.33,14252860]])s.rod([[l,2.06,.36],[l,1.92,.36]],.006,jn,4),s.ball(l,1.79,.36,.04,.14,.04,c)}function Yv(s){for(let t=0;t<5;t++)s.box(0,.475-.006*Math.abs(t-2),-.19+t*.098,1.95,.04,.078,t%2?11694656:12615498);for(let t=0;t<5;t++)s.box(0,.6+t*.095,-.262-t*.03,1.95,.076,.034,t%2?12615498:11694656,-.3);for(const t of[-1,1]){const n=t*.915;s.rod(At([[n,.02,.36],[n,.07,.29],[n,.24,.235],[n,.44,.25]]),[.034,.03,.026,.026,.026,.026,.026,.026,.026,.026,.026,.028,.03],Yn,7),s.rod(At([[n,.02,-.42],[n,.07,-.35],[n,.24,-.27],[n,.46,-.235],[n,.74,-.305],[n,1.06,-.405]],16),.027,Yn,7),s.rod(At([[n,.72,-.3],[n,.75,-.1],[n,.73,.14],[n,.66,.27],[n,.56,.24],[n,.55,.15],[n,.61,.14]],18),.024,Yn,7),s.rod(At([[n,.56,.24],[n,.5,.27],[n,.44,.25]]),.022,Yn,6),s.rod([[n,.445,-.24],[n,.445,.25]],.026,Yn,7),s.rod(At([[n,.22,-.27],[n,.33,-.1],[n,.33,.08],[n,.22,.235]]),.017,Yn,6),s.ball(n,1.075,-.41,.04,.04,.04,Yn);for(const i of[.375,-.435])s.ball(n,.022,i,.04,.022,.052,Yn)}s.rod([[-1.95/2+.06,.24,-.02],[1.95/2-.06,.24,-.02]],.016,Yn,6)}function Kv(s,e=3108277){const t=new se(e).multiplyScalar(.8),n=.31,i=(o,a)=>{a.set(e).multiplyScalar(.92+.12*Math.sin(o.x*9+o.y*6))};for(const o of[-.27,.27])s.rod([[-n,.03,o],[n,.5,o*.95]],.014,lt),s.rod([[n,.03,o],[-n,.5,o*.95]],.014,lt);for(const o of[-n,n]){s.rod([[o,.03,-.27],[o,.5,.255]],.014,lt),s.rod([[o,.03,.27],[o,.5,-.255]],.014,lt),s.rod([[o,.44,-.25],[o*1.06,1.1,-.37]],.015,lt),s.rod([[o,.44,.255],[o*1.1,.73,.25]],.015,lt);for(const a of[-.27,.27])s.ball(o,.025,a,.034,.025,.034,ei);s.add(gt([oe(o*1.1,.74,.3),oe(o*1.12,.735,.05),oe(o*1.1,.765,-.29)],[.05,.048,.036],8,.3),i)}s.add(new Ve(.062,.05,.095,14),t,ee(-n*1.11,.715,.235)),s.add(new Ve(.05,.05,.012,14),1911877,ee(-n*1.11,.76,.235));const r=(o,a)=>{const l=[],c=[];o.forEach(([,d,f],_)=>{for(let g=0;g<=8;g++){const m=g/8*2-1;l.push(m*a[_],d-.045*(1-m*m)*o[_][0],f-.03*(1-m*m)*(1-o[_][0]))}});for(let d=0;d<o.length-1;d++)for(let f=0;f<8;f++){const _=d*9+f,g=_+8+1;c.push(_,_+1,g,_+1,g+1,g,_,g,_+1,_+1,g,g+1)}const h=new rt;h.setAttribute("position",new De(l,3)),h.setAttribute("uv",new De(new Array(l.length/3*2).fill(0),2)),h.setIndex(c),h.setAttribute("normal",new De(o.flatMap(([d])=>Array.from({length:9},()=>d?[0,1,.1]:[0,.2,1]).flat()),3)),s.add(h,i)};r([[1,.5,.27],[1,.475,.1],[1,.46,-.08],[1,.47,-.23]],[n,n,n,n]),r([[0,.47,-.23],[0,.66,-.285],[0,.88,-.325],[0,1.09,-.365]],[n,n,n*1.03,n*1.05]),s.rod([[-n*1.05,1.1,-.368],[0,1.075,-.385],[n*1.05,1.1,-.368]],.02,t,6)}function jv(s,e,t,n){const i=(r,o)=>{o.set((Math.floor(r.y*42)+Math.floor(Math.atan2(r.z-n,r.x-e)*8))%2?13208910:10841400)};s.add(Kt([{y:0,rx:.205,rz:.145},{y:.02,rx:.215,rz:.155},{y:.1,rx:.23,rz:.168},{y:.18,rx:.245,rz:.18},{y:.235,rx:.252,rz:.186}],26),i,ee(e,t,n)),s.add(new Gt(1,.075,7,26),10118195,ee(e,t+.235,n,.25,.185,.17,Math.PI/2)),s.rod(At([[e-.245,t+.22,n],[e-.225,t+.42,n],[e,t+.5,n],[e+.225,t+.42,n],[e+.245,t+.22,n]],14),.016,10841400,7);for(let r=0;r<5;r++)for(let o=0;o<5;o++)s.box(e+.05+r*.04,t+.252-Math.max(0,r-3)*.022,n-.08+o*.042,.041,.012,.043,(r+o)%2?14371397:Es)}function $v(s){for(let t=0;t<11;t++)for(let n=0;n<9;n++)s.box((t-5)*.2,.022,(n-4)*.2,.2,.018,.2,t%2&&n%2?14172476:t%2||n%2?15634568:16774372);jv(s,.42,.03,-.34)}function Zv(s,e=3111360){const t=new se(e).multiplyScalar(.76);s.box(0,.2,0,.82,.36,.5,e),s.box(0,.025,0,.78,.05,.47,t);for(let n=0;n<8;n++)s.box(-.3+n*.086,.12,.252,.026,.15,.012,t);s.box(0,.405,0,.88,.075,.56,14936298),s.box(0,.475,0,.86,.08,.54,16317178),s.box(0,.52,0,.74,.02,.42,15331056),s.box(0,.42,.288,.13,.09,.022,13620953);for(const n of[-1,1])s.box(n*.455,.42,0,.05,.11,.12,13620953),s.box(n*.46,.6,-.045,.03,.36,.058,14541797,-.25),s.rod([[n*.415,.3,.262],[n*.415,.24,.3],[n*.33,.24,.3],[n*.33,.3,.262]],.012,14541797,5);s.box(0,.775,-.09,.95,.05,.058,14541797,-.25)}function Jv(s,e,t=!0){const n=[-.52,0,0],i=[.56,0,0],r=[-.06,-.04,0],o=[-.24,.46,0],a=[.38,.5,0],l=new se(e).lerp(new se(16777215),.18);for(const[h]of[n,i]){s.add(new Gt(.32,.026,8,30),ei,ee(h,0,0)),s.add(new Gt(.291,.012,6,28),lt,ee(h,0,0));for(let d=0;d<7;d++){const f=d*Math.PI/7;s.rod([[h-Math.cos(f)*.29,-Math.sin(f)*.29,0],[h+Math.cos(f)*.29,Math.sin(f)*.29,0]],.0035,lt,3)}s.add(new Ve(.035,.035,.1,10),an,ee(h,0,0,1,1,1,Math.PI/2)),s.add(new Gt(.362,.02,5,16,h<0?2.1:1.75),e,ee(h,0,0,1,1,1.7,0,0,h<0?.95:.75))}for(const h of[-.045,.045])s.rod([[n[0],0,h],[r[0],r[1],h*.6]],.014,e),s.rod([[n[0],0,h],[o[0],.4,h*.4]],.013,e),s.rod([[i[0],0,h],[.47,.33,h],[.42,.4,h*.4]],.015,lt);s.rod([r,o],.022,e),s.rod(At([r,[.1,.06,0],[.28,.26,0],a]),.024,e,7),s.rod(At([[-.17,.24,0],[.02,.2,0],[.24,.36,0],[.375,.46,0]]),.018,l,6),s.rod([[.42,.36,0],[.355,.64,0]],.021,lt,7),s.rod(At([[.1,.7,-.27],[.24,.72,-.25],[.35,.67,-.09],[.35,.67,.09],[.24,.72,.25],[.1,.7,.27]],14),.013,lt,6);for(const h of[-1,1])s.rod([[.09,.7,h*.272],[.2,.72,h*.262]],.02,8012583,7);s.rod([o,[-.265,.545,0]],.014,lt),s.ball(-.285,.57,0,.135,.04,.08,9063467),s.ball(-.205,.572,0,.105,.03,.036,9063467),s.add(new Gt(.078,.01,6,18),an,ee(r[0],r[1],.05));for(const h of[-1,1])s.rod([[r[0],r[1],h*.06],[r[0]+h*.1,r[1]-h*.1,h*.085]],.011,an,5),s.box(r[0]+h*.1,r[1]-h*.1,h*.125,.095,.022,.07,ei);if(!t)return;for(const h of[-.07,.07])s.rod([[-.3,.375,h],[-.74,.395,h]],.009,lt,5);for(let h=0;h<4;h++)s.rod([[-.36-h*.115,.39,-.07],[-.36-h*.115,.39,.07]],.007,lt,4);for(const h of[-1,1])s.rod([[-.66,.39,h*.07],[n[0],0,h*.05]],.008,lt,4);s.rod([[-.4,-.02,.05],[-.47,-.325,.17]],.012,an,5);const c=.6,u=.44;for(const[h,d,f]of[[0,.105,.125],[.07,.115,.14],[.14,.125,.152],[.215,.135,.165]])s.add(new Gt(1,.045,4,20),lt,ee(c,u+h,0,d,f,.14,Math.PI/2));for(let h=0;h<14;h++){const d=h*Math.PI/7;s.rod([[c+Math.cos(d)*.105,u,Math.sin(d)*.125],[c+Math.cos(d)*.135,u+.215,Math.sin(d)*.165]],.0045,lt,3)}s.add(new Ve(.11,.11,.01,16),lt,ee(c,u,0,.96,1,1.14))}function Mi(s,e,t,n,i,r=.1){const o=ee(e,.35,t,1,1,1,0,n,0).multiply(ee(0,0,0,1,1,1,r)),a=new Nn;Jv(Ic(a,0,0),i),s.add(a.build(),{color:Qv(a),at:o})}function Qv(s){const e=s.build().getAttribute("color");let t=0;return(n,i)=>{i.setRGB(e.getX(t),e.getY(t),e.getZ(t),Bt),t++}}function e2(s,e=3112900,t=15886891){for(const[n,i]of[[-1,e],[1,t]]){const r=n*.022;s.rod([[n*-.16,0,r],[n*.2,1.42,r]],.02,Lc,7),s.ball(n*.205,1.44,r,.026,.026,.026,jn);const o=new en(.74,.48,12,5),a=o.getAttribute("position");for(let h=0;h<a.count;h++){const d=a.getX(h)+.37;a.setXYZ(h,d,a.getY(h)-Math.sin(d*7)*.035-d*.1,Math.sin(d*9+n)*.045*Math.min(1,d*4))}o.computeVertexNormals();const l=o.clone(),c=l.index;for(let h=0;h<c.count;h+=3){const d=c.getX(h);c.setX(h,c.getX(h+1)),c.setX(h+1,d)}l.computeVertexNormals();const u=(h,d)=>{d.set(i).multiplyScalar(.93+.09*Math.sin(h.x*13+h.y*3))};for(const h of[o,l])s.add(h,u,ee(n*.15,1.15,r,n,1,1,0,0,n*-.1))}}function t2(s){for(const r of[.05,.2])s.rod([[-.62/2,r,-.4/2],[.62/2,r,-.4/2],[.62/2,r,.4/2],[-.62/2,r,.4/2],[-.62/2,r,-.4/2]],.014,lt,6);s.box(0,.03,0,.62,.014,.4,10134440);for(const r of[-.62/2,-.62/6,.62/6,.62/2])for(const o of[-.4/2,.4/2])s.rod([[r,.02,o],[r,.2,o]],.012,lt,5);for(const r of[-.62/6,.62/6])s.rod([[r,.2,-.4/2],[r,.2,.4/2]],.01,lt,5);s.rod([[-.62/2,.2,0],[.62/2,.2,0]],.01,lt,5),s.rod(At([[-.62/2,.05,0],[-.62/2,.4,0],[-.62/2+.07,.56,0],[0,.585,0],[.62/2-.07,.56,0],[.62/2,.4,0],[.62/2,.05,0]],20),.018,lt,7),s.rod([[-.12,.582,0],[.12,.582,0]],.028,ei,8);const n=[[5e-4,0],[.066,.002],[.072,.02],[.072,.13],[.058,.17],[.06,.2],[.072,.235],[.07,.275],[.045,.3],[5e-4,.302]].map(([r,o])=>new ie(r,o)),i=new Dn(n,14);[[5224905,ei],[15761466,14702378],[4159680,2377326],[3111360,ei],[15886891,ei],[16041535,9071148]].forEach(([r,o],a)=>{const l=(a%3-1)*.62/3,c=a<3?-.4/4:.4/4;s.add(i,r,ee(l,.04,c)),s.can(l,.357,c,.05,.055,.036,o,14),s.can(l,.39,c,.02,.026,.036,o,10)})}function n2(s,e=3112900){s.can(0,.045,0,.26,.29,.09,12431514,22),s.can(0,.1,0,.2,.25,.03,13616045,22),s.can(0,.2,0,.045,.055,.2,an,12),s.rod([[0,.15,0],[0,2.62,0]],.03,Lc,9),s.rod([[0,1.15,0],[0,1.27,0]],.037,an,9),Qd(s,0,2.22,0,1.38,.46,e,Es)}function pn(s,e,t,n,i=0,r,o=1){if(e==="bicycle"){Mi(s,t,n,i,r??3116946);return}const a=Ic(s,t,n,i,0,o);e==="drinkCart"?Xv(a):e==="breadCart"?qv(a):e==="bench"?Yv(a):e==="campChair"?Kv(a,r):e==="picnic"?$v(a):e==="cooler"?Zv(a,r):e==="flags"?e2(a):e==="bottles"?t2(a):n2(a,r)}const Si=11449530,Vi=8752534,ef=15780239,fo=2830390,ps=16774886,Pu=12870975,Dc=3122010,tf=2062924,i2=[{trunk:[[0,0,0],[.05,1,0],[0,2.4,0]],girth:.24,crown:[[0,4,0,1.35],[-1.05,3.25,.25,1],[1.05,3.3,.1,1.05],[.15,2.95,.95,.95],[-.1,3.1,-.95,1]]},{trunk:[[-.55,0,0],[-.3,.9,0],[.25,1.8,0],[.35,2.7,0]],girth:.23,crown:[[.35,4.05,0,1.2],[-.7,3.3,.2,.95],[1.35,3.35,.05,1],[.45,3,.85,.85]]},{trunk:[[0,0,0],[.06,.9,0],[-.05,2,0]],girth:.34,crown:[[0,3.55,0,1.75,.82],[1.35,2.6,.25,.85],[-1.3,2.45,.15,.7]]},{trunk:[[0,0,0],[0,1.6,0]],girth:.2,cones:[[1,1.45,1.9],[2.1,1.15,1.7],[3.15,.82,1.6]]},{trunk:[[0,0,0],[.12,1.1,0],[-.1,2.2,0],[.1,3.1,0]],girth:.22,crown:[[.1,3.55,0,1.65,.42],[-1.15,2.75,.2,.85,.45],[1.2,2.5,-.1,.75,.45]]}];function s2(s){var o;const e=new Nn,t=new Nn,n=new tn(1,11,8),i=s.trunk.map(a=>oe(...a)),r=(a,l)=>l.set(10769722).multiplyScalar(K.lerp(1.08,.72,K.smoothstep(a.y,1.2,2.8)));e.add(gt([oe(i[0].x,-.1,0),...i.slice(1)],i.map((a,l)=>s.girth*(l?.7-.12*l:1.25)),8),{color:r});for(const[a,l,c]of((o=s.crown)==null?void 0:o.slice(1))??[])e.add(gt([i[i.length-2].clone(),oe(a*.55,l-.55,c*.55),oe(a*.9,l,c*.9)],[s.girth*.5,s.girth*.38,.04],6),{color:r});for(const[a,[l,c,u,h,d=.9]]of(s.crown??[]).entries()){const f=a?.74:1;t.add(n,{at:ee(l,c,u,h,h*d,h),color:(_,g)=>g.setScalar(f*K.lerp(.66,1.1,K.smoothstep(_.y,c-h*d,c+h*d*.7)))})}for(const[a,[l,c,u]]of(s.cones??[]).entries()){const h=new zs(c,u,14,3),d=h.getAttribute("position");for(let f=0;f<d.count;f++){const _=Math.atan2(d.getZ(f),d.getX(f)),g=K.smoothstep(-d.getY(f),-.1,u/2),m=1+Math.sin(_*7+a)*.13*g;d.setXYZ(f,d.getX(f)*m,d.getY(f)-g*.14*(1+Math.sin(_*7+a)),d.getZ(f)*m)}h.computeVertexNormals(),t.add(h,{at:ee(0,l+u/2,0),color:(f,_)=>_.setScalar(K.lerp(.62,1.08,K.smoothstep(f.y,l-.1,l+u*.75)))})}return{wood:e.build(),crown:t.build()}}function Ao(s,e,t,n=1,i=0){const r=Nt(i*37+Math.round(Math.abs(e*7+t*3)));for(let o=0;o<3;o++){const a=(o?.36+r()*.16:.56)*n,l=o*2.4+r()*2,c=e+(o?Math.cos(l)*.52*n:0),u=t+(o?Math.sin(l)*.36*n:0),h=(i+o)%3?Dc:tf;s.add(new tn(1,11,7),{at:ee(c,a*.62,u,a,a*.86,a),color:(d,f)=>f.set(h).multiplyScalar(K.lerp(.68,1.12,K.smoothstep(d.y,0,a*1.2)))})}}function pr(s,e,t,n=1,i=0,r=0){const o=Nt(i*53+11);for(let a=0;a<3;a++){const l=(a?.28+o()*.22:.62)*n,c=new Rr(1,1),u=c.getAttribute("position");for(let h=0;h<u.count;h++){const d=u.getX(h),f=u.getY(h),_=u.getZ(h),g=1+.13*Math.sin(d*5+i)+.11*Math.cos(_*6+f*4+a);u.setXYZ(h,d*g,f*g,_*g)}c.computeVertexNormals(),s.add(c,{at:ee(e+(a?(o()-.5)*1.9*n:0),r+l*.45,t+(a?(o()-.2)*.9*n:0),l*1.1,l*.85,l,0,o()*6),color:(h,d)=>d.set(Vi).lerp(new se(13094097),K.smoothstep(h.y,r,r+l*1.2))})}}function Nc(s,e,t,n,i=3.2){const r=ee(t,0,n);s.add(Kt([{y:0,rx:.19,rz:.19},{y:.34,rx:.18,rz:.18},{y:.44,rx:.075,rz:.075},{y:i,rx:.05,rz:.05}],10),{color:fo,at:r}),s.add(gt(At([[-.42,i+.02,0],[-.24,i-.16,0],[0,i-.04,0],[.24,i-.16,0],[.42,i+.02,0]]).map(o=>oe(...o)),.032,6),{color:fo,at:r});for(const o of[-1,1]){const a=ee(t+o*.42,i,n);s.add(Kt([{y:0,rx:.09,rz:.09},{y:.05,rx:.115,rz:.115}],6),{color:fo,at:a}),e.add(Kt([{y:.05,rx:.095,rz:.095},{y:.34,rx:.15,rz:.15}],6),{color:16762725,at:a}),s.add(Kt([{y:.34,rx:.2,rz:.2},{y:.4,rx:.16,rz:.16},{y:.5,rx:.04,rz:.04}],6),{color:fo,at:a})}}const mr=(s,e,t,n,i=0,r=ef)=>s.add(e,{color:r,at:ee(t,i,n,1,1,1,-Math.PI/2)});function Ya(s,e,t,n,i,r){const o=Math.hypot(n-e,i-t);s.add(new Un(o,.05,r),{color:ef,at:ee((e+n)/2,.012,(t+i)/2,1,1,1,0,-Math.atan2(i-t,n-e))})}function nf(s,e,t,n){mr(s,new Xi(n,36),e,t,.04)}function r2(s,e,t,n=1.7){nf(s,e,t,n*1.95);const i=[[n*.8,.04],[n*.8,.5],[n*.86,.6],[n*.97,.62],[n*1.04,.54],[n*1.06,.38],[n*1,.3],[n*1.02,0]].map(([r,o])=>new ie(r,o)).reverse();s.add(new Dn(i,34),{color:(r,o)=>o.set(r.y<.32?Vi:Si),at:ee(e,0,t)}),mr(s,new Xi(n*.82,30),e,t,.44,5746410),mr(s,new Sr(n*.3,n*.36,28),e,t,.45,11132151),mr(s,new Sr(n*.56,n*.6,28),e,t,.45,9096434),s.add(Kt([{y:.4,rx:.2,rz:.2},{y:.72,rx:.12,rz:.12},{y:.8,rx:.3,rz:.3},{y:.88,rx:.33,rz:.33}],14),{color:Si,at:ee(e,0,t)});for(let r=0;r<7;r++){const o=r*.8976;s.add(gt([oe(0,.86,0),oe(Math.cos(o)*.2,1.36,Math.sin(o)*.2),oe(Math.cos(o)*.52,1.1,Math.sin(o)*.52),oe(Math.cos(o)*.74,.46,Math.sin(o)*.74)],[.035,.045,.036,.018],5),{color:13233147,at:ee(e,0,t)})}}function o2(s,e,t,n=1.3){nf(s,e,t,n*1.9);const i=[[n*1.02,0],[n*1,.34],[n*1.08,.42],[n*1.06,.58],[n*.9,.62],[n*.82,.52],[n*.82,.1]].map(([r,o])=>new ie(r,o));s.add(new Dn(i,30),{color:(r,o)=>o.set(r.y<.36?Vi:Si),at:ee(e,0,t)}),mr(s,new Xi(n*.84,24),e,t,.46,7031349);for(let r=0;r<6;r++){const o=r*1.047;s.ball(e+Math.cos(o)*n*.52,.58,t+Math.sin(o)*n*.52,.3,.26,.3,r%2?Dc:tf)}}function Lu(s,e,t,n,i=.8){const r=t-e,o=(e+t)/2;if(!(r<=0)){s.box(o,i*.42,n,r,i*.84,.42,Vi),s.box(o,i*.92,n,r+.06,i*.2,.58,Si),s.box(o,.07,n,r+.04,.14,.56,10133929);for(let a=e+2.4;a<t-1;a+=2.4)s.box(a,i*.45,n+.212,.03,i*.62,.01,7634053)}}function a2(s,e,t,n,i=3.2){for(const r of[-1,1]){const o=t+r*i/2;s.box(o,.55,n,.86,1.1,.86,Vi),s.box(o,1.14,n,1,.16,1,Si),s.box(o,2.05,n,.5,1.7,.5,Si),s.box(o,2.94,n,.66,.16,.66,12830925),Nc(s,e,o+r*1.15,n+.55,2.5)}for(const r of[0,.34])s.add(gt(Array.from({length:11},(o,a)=>oe(t+K.lerp(-1,1,a/10)*(i/2-.2),2.05+r+Math.sin(a/10*Math.PI)*.46,n)),.06,7),{color:Pu});for(let r=1;r<10;r++){const o=t+K.lerp(-1,1,r/10)*(i/2-.2),a=2.05+Math.sin(r/10*Math.PI)*.46;s.add(gt([oe(o,a,n),oe(o,a+.34,n)],.028,5),{color:Pu})}}function sf(s,e,t,n,i){const r=t/2;s.box(0,-.02,e,n,.08,t,7304573);for(const o of[-1,1])s.box(0,.026,e+o*(r-.34),n,.012,.11,16103743),s.box(0,.07,e+o*(r+.13),n,.16,.28,12830925);for(let o=-n/2+1;o<n/2;o+=2.8)(i===void 0||Math.abs(o-i)>3.4)&&s.box(o,.026,e,1.35,.012,.13,16777215);if(i!==void 0)for(let o=0;o<7;o++)s.box(i-1.95+o*.65,.03,e,.38,.012,t-1,16777215)}function Bo(s,e,t,n){s.box(0,.01,e,n,.12,t,13225168);for(let i=-n/2;i<n/2;i+=2.6)s.box(i,.072,e,.035,.006,t,11186358)}const po=[4876940,14918454,14240332,12939084,3116892,14246970,3107688,15775864];function l2(s,e,t,n,i,r){const o=Math.max(5,Math.round(i/.42)),a=i/o;for(let l=0;l<o;l++){const c=e-i/2+a*(l+.5),u=l%2?16777215:r;s.box(c,t-.22,n+.52,a,.06,1.14,u,0,.42),s.add(new Ve(a/2,a/2,.05,10),{color:u,at:ee(c,t-.46,n+1.03,1,1,1,Math.PI/2)})}}function rf(s,e,t,n,i,r,o,a){const l=Nt(o*41+9),c=2.35,u=r*c+.35,h=5,d=po[o%po.length],f=a||o%3===0?po[(o*3+4)%po.length]:d,_=.12;s.box(t,_+c/2+.1,n-h/2,i,c+.2,h,f),s.box(t,_+c+(u-c)/2,n-h/2,i-.02,u-c,h-.02,d);for(let b=1;b<r;b++)s.box(t,_+b*c+.12,n-h/2,i+.16,.24,h+.16,Vi);s.box(t,_+u+.1,n-h/2,i+.34,.34,h+.34,Si),s.box(t,_+u+.275,n-h/2,i-.1,.02,h-.1,13883612),s.box(t,_+.12,n-h/2,i+.1,.26,h+.1,Vi);const g=Math.max(2,Math.round(i/1.35)),m=i/g,p=Math.floor(l()*g),x=(b,E)=>{s.box(b,E,n+.025,.74,1.02,.07,3423045),e.box(b,E,n+.065,.6,.88,.02,l()>.62?16767370:9419222),s.box(b,E+.02,n+.08,.62,.055,.03,ps),s.box(b,E+.57,n+.09,.96,.17,.2,ps),s.box(b,E-.58,n+.11,.96,.15,.26,ps)};for(let b=a?1:0;b<r;b++)for(let E=0;E<g;E++){const C=t-i/2+m*(E+.5),S=_+b*c;if(b||E!==p){x(C,S+1.38);continue}s.box(C,S+1.06,n+.04,1,2.02,.1,ps),s.box(C,S+1,n+.08,.78,1.86,.08,9324082),e.box(C,S+1.52,n+.13,.46,.5,.02,16767370),s.ball(C+.27,S+.95,n+.15,.045,.045,.045,15777866),s.box(C,S+.02,n+.34,1.1,.16,.6,Si)}if(a){const b=o%2?1:-1,E=[3107688,12939084,4159660][o%3];s.box(t,_+1.22,n+.05,i-.3,2,.12,E),e.box(t-b*i*.17,_+1.22,n+.12,i*.52,1.3,.02,16767370);for(const C of[-1,0,1])s.box(t-b*i*.17+C*i*.26,_+1.22,n+.14,.07,1.34,.04,ps);s.box(t+b*i*.32,_+1.02,n+.13,.8,1.84,.05,9324082),e.box(t+b*i*.32,_+1.34,n+.165,.54,.92,.02,16769956),l2(s,t,_+2.62,n+.1,i-.1,[14240332,3116924,4163280][o%3]),s.add(new tn(1,14,8),{color:ps,at:ee(t-b*i*.17,_+1.98,n+.16,i*.2,.17,.05)})}r>2&&l()>.35&&c2(s,t+(l()-.5)*i*.4,_+u+.27,n-1.8);const M=b=>b>-i/2+.4&&b<i/2-.4,v=-i/2+.6,w=i/2-.6;!a&&M(v)&&h2(s,t+v,n+.62),o%3===1?u2(s,t+w,n+1):o%3===2&&d2(s,t+v,n+(a?1.55:.95))}function c2(s,e,t,n){for(const[i,r]of[[-1,-1],[1,-1],[-1,1],[1,1]])s.add(gt([oe(e+i*.52,t,n+r*.52),oe(e+i*.36,t+.72,n+r*.36)],.055,5),{color:5525583});s.add(new Ve(.66,.62,1.05,18),{color:(i,r)=>r.set(Math.abs((i.y-t)%.36-.18)>.13?9193012:11098175),at:ee(e,t+1.18,n)}),s.add(new Ve(.1,.76,.3,18),{color:5525583,at:ee(e,t+1.84,n)})}function h2(s,e,t){s.add(new Ve(.27,.2,.4,12),{color:14246970,at:ee(e,.26,t)}),s.add(Kt([{y:.44,rx:.25,rz:.25},{y:.66,rx:.3,rz:.3},{y:1.05,rx:.2,rz:.2},{y:1.42,rx:.03,rz:.03}],10),{color:Dc,at:ee(e,0,t)})}function u2(s,e,t){s.add(Kt([{y:.06,rx:.19,rz:.19},{y:.12,rx:.19,rz:.19},{y:.14,rx:.13,rz:.13},{y:.52,rx:.13,rz:.13},{y:.54,rx:.17,rz:.17},{y:.6,rx:.16,rz:.16},{y:.72,rx:.07,rz:.07},{y:.78,rx:.045,rz:.045}],12),{color:14824252,at:ee(e,0,t)}),s.add(new Ve(.07,.07,.4,10),{color:12920112,at:ee(e,.42,t,1,1,1,0,0,Math.PI/2)})}function d2(s,e,t){s.box(e,.48,t,1.3,.7,.72,3118165),s.box(e,.8,t,1.4,.08,.82,2323523);for(const n of[-1,1])s.box(e+n*.33,.9,t-.05,.62,.07,.78,2830133,0,n*.07-.1);s.box(e+.98,.26,t+.12,.4,.36,.36,13210202),s.box(e+.98,.445,t+.12,.08,.012,.37,15254671)}function Iu(s,e,t,n,i){s.add(Kt([{y:0,rx:.16,rz:.16},{y:.38,rx:.13,rz:.13},{y:.46,rx:.06,rz:.06},{y:3.5,rx:.05,rz:.05}],9),{color:8226189,at:ee(t,0,n)}),s.box(t-i*.02,3.05,n,.3,1.02,.36,15773999);for(const[r,o]of[14827567,16238920,5227626].entries())e.ball(t-i*.17,3.36-r*.31,n,.05,.105,.105,o),s.box(t-i*.24,3.47-r*.31,n,.17,.025,.24,3817286)}function f2(s,e,t,n,i=1){s.add(Kt([{y:0,rx:.17,rz:.17},{y:.42,rx:.14,rz:.14},{y:.5,rx:.065,rz:.065},{y:4.7,rx:.05,rz:.05}],9),{color:9147291,at:ee(t,0,n)}),s.add(gt(At([[0,4.65,0],[0,5.05,i*.16],[0,5.18,i*.6],[0,5.14,i*1.1]]).map(r=>oe(...r)),.045,7),{color:9147291,at:ee(t,0,n)}),s.box(t,5.12,n+i*1.25,.26,.12,.6,7305087),e.box(t,5.045,n+i*1.27,.18,.03,.46,16769696)}function Ka(s,e,t,n,i,r,o,a=0){const l=Nt(o*29+3),c=1.5;let u=n/2,h=i/2,d=e,f=t,_=a;for(let g=0;g<r;g++){const m=Math.max(8,Math.round((u+h)*2.6));for(let M=0;M<m;M++){const v=M/m*Math.PI*2,w=Math.cos(v),b=Math.sin(v),E=.42,C=d+Math.sign(w)*Math.abs(w)**E*u*.92,S=f+Math.sign(b)*Math.abs(b)**E*h*.92,y=.62+l()*.34,R=c*(.82+l()*.22);s.add(Kt([{y:0,rx:y*1.02,rz:y*1.02},{y:R*.46,rx:y,rz:y},{y:R*.52,rx:y*.86,rz:y*.86},{y:R*.58,rx:y*.95,rz:y*.95},{y:R*.94,rx:y*.9,rz:y*.9},{y:R,rx:y*.7,rz:y*.7}],7),{color:(N,I)=>I.set(9080985).lerp(new se(12962512),K.smoothstep(N.y,_,_+c)),at:ee(C,_,S,1,1,1,0,l()*3)})}s.box(d,_+c*.4,f,u*1.6,c*.8,h*1.6,10133672),_+=c;const p=new Ve(1,1.03,.36,32),x=p.getAttribute("position");for(let M=0;M<x.count;M++){const v=x.getX(M),w=x.getZ(M),b=Math.atan2(w,v),E=Math.hypot(v,w),C=Math.cos(b),S=Math.sin(b),y=.42;x.setXYZ(M,Math.sign(C)*Math.abs(C)**y*E*(u+.42),x.getY(M),Math.sign(S)*Math.abs(S)**y*E*(h+.42))}p.computeVertexNormals(),s.add(p,{color:(M,v)=>v.set(M.y>_+.05?8178504:5679162),at:ee(d,_,f)}),d+=(l()-.5)*u*.5,f-=h*.16,u*=.62,h*=.62}return{x:d,y:_+.18,z:f}}const jl=6,at={uTime:{value:0},uDusk:{value:0},uSnow:{value:0},uWet:{value:0},uCookie:{value:null},uCenter:{value:new ie},uPushers:{value:Array.from({length:jl},()=>new L(999,0,999))}};function zo(s,e,t,n=!0){const i=document.createElement("canvas");i.width=s,i.height=e,t(i.getContext("2d"));const r=new Fn(i);return n&&(r.colorSpace=xt),r}function p2(){const s=Nt(91),e=zo(256,256,t=>{t.fillStyle="#fff",t.fillRect(0,0,256,256);for(let n=0;n<34;n++){const i=s()*256,r=s()*256,o=14+s()*26;for(let a=0;a<26;a++){const l=s()*6.28,c=Math.sqrt(s())*o,u=2+s()*5,h=i+Math.cos(l)*c,d=r+Math.sin(l)*c;t.fillStyle="rgba(0,0,0,.62)";for(const f of[-256,0,256])for(const _ of[-256,0,256])Math.abs(h+f-128)>140||Math.abs(d+_-128)>140||(t.beginPath(),t.ellipse(h+f,d+_,u*1.5,u,l,0,6.3),t.fill())}}},!1);return e.wrapS=e.wrapT=In,e}at.uCookie.value=typeof document>"u"?null:p2();const of=`
  uniform float uTime,uDusk,uSnow,uWet;
  uniform sampler2D uCookie;
  uniform vec2 uHalf;
  // Dappled light under the sideline trees plus slow cloud shadows.
  vec3 outdoorShade(vec2 xz) {
    vec2 sway=vec2(sin(uTime*0.7),cos(uTime*0.55))*0.006;
    float leaves=textureLod(uCookie,xz/15.0+sway,1.0).r;
    leaves=mix(leaves,textureLod(uCookie,xz/9.0-sway*1.6+0.37,1.0).r,0.4);
    float patches=textureLod(uCookie,xz/74.0+0.13,4.6).r;
    float edge=smoothstep(uHalf.y*0.30,uHalf.y*0.95,abs(xz.y+2.0*sin(xz.x*0.21)));
    float canopy=smoothstep(0.93,0.68,patches)+edge*0.50;
    float clouds=smoothstep(0.42,0.86,textureLod(uCookie,xz/190.0+vec2(uTime*0.0016,0.0),4.8).r);
    float lit=mix(1.0,smoothstep(0.24,0.62,leaves),clamp(canopy,0.0,0.92))*mix(0.84,1.0,clouds);
    lit=mix(lit,1.0,uDusk*0.85+uWet*0.4);
    vec3 result=mix(vec3(0.19,0.40,0.38),vec3(1.20,1.16,0.80),lit);
    return result*mix(1.0,0.74,uWet);
  }
`,m2={park:{base:"#6c9a38",alt:"#76a43d",deep:"#2f7038",tip:"#dfe05c",soil:"#bf9156",outer:"#639036",line:"#fff7de"},street:{base:"#6b8f96",alt:"#739aa0",deep:"#4c6f7a",tip:"#8fb0ae",soil:"#b27a5c",outer:"#b79f83",line:"#fff2d2"},waterfront:{base:"#4a9058",alt:"#5ba566",deep:"#28674f",tip:"#d5d873",soil:"#cfa06a",outer:"#c9ab7d",line:"#fff3dc"}};function g2(s,e){const t=s.length+40,n=s.width+30,i=2048,r=Math.round(i*n/t),o=i/t,a=g=>(g+t/2)*o,l=g=>(g+n/2)*o,c=m2[e],u=Nt(41),h=e==="street",d=512/i,f=zo(512,Math.round(r*d),g=>{g.scale(d,d);const m=p=>{g.fillStyle=`rgb(${p},${p},${p})`};if(m(h?0:e==="park"?150:0),g.fillRect(0,0,i,r),e==="park"&&(g.filter="blur(14px)",m(235),g.fillRect(0,l(-s.width/2-4.4),i,2.6*o),g.fillRect(0,l(s.width/2+2),i,r),g.fillRect(0,0,i,l(-s.width/2-9.4)),g.filter="none"),!h){m(108),g.fillRect(a(-s.length/2-1.2),l(-s.width/2-1.2),(s.length+2.4)*o,(s.width+2.4)*o),g.filter="blur(12px)",m(20);for(const p of[-1,1])g.beginPath(),g.ellipse(a(p*(s.length/2-.7)),l(0),1.5*o,s.goal*.36*o,0,0,6.3),g.fill();g.filter="none"}m(0),e==="park"&&g.fillRect(0,l(-s.width/2-7.6),i,2.5*o)},!1);return{color:zo(i,r,g=>{g.fillStyle=c.outer,g.fillRect(0,0,i,r);const m=(y,R,N,I,U)=>{for(let H=0;H<y;H++){const V=u()*i,Z=u()*r,k=(N+u()*(I-N))*o,te=g.createRadialGradient(V,Z,0,V,Z,k);te.addColorStop(0,R),te.addColorStop(1,"rgba(0,0,0,0)"),g.globalAlpha=U*(.4+u()*.6),g.fillStyle=te,g.fillRect(V-k,Z-k,k*2,k*2)}g.globalAlpha=1};if(h)for(let y=0,R=0;y<r;y+=.62*o,R++)for(let N=-(R%2)*.55*o;N<i;N+=1.1*o)g.fillStyle=["#c6ae90","#b89d80","#ccb799","#ad9278","#bfa587"][Math.floor(u()*5)],g.fillRect(N+1,y+1,1.1*o-2,.62*o-2);else if(e==="waterfront")for(let y=0;y<r;y+=.34*o){g.fillStyle=["#c79f70","#b88f62","#d0ab7c","#bd9568"][Math.floor(u()*4)],g.fillRect(0,y,i,.34*o-1.4),g.fillStyle="rgba(74,48,30,.35)";for(let R=u()*3*o;R<i;R+=(2.6+u())*o)g.fillRect(R,y,1.6,.34*o)}else{m(150,"#79b04c",1.5,6,.55),m(120,"#2f6838",1.5,5,.55),g.fillStyle="#d2ac78",g.fillRect(0,l(-s.width/2-7.6),i,2.5*o);for(let y=0;y<900;y++)g.fillStyle=u()>.5?"rgba(255,233,190,.5)":"rgba(120,80,48,.35)",g.fillRect(u()*i,l(-s.width/2-7.6+u()*2.5),2+u()*3,1.5+u()*2)}const p=h?1.5:e==="waterfront"?1.9:1,x=a(-s.length/2-p),M=l(-s.width/2-p),v=(s.length+p*2)*o,w=(s.width+p*2)*o;if(g.save(),g.beginPath(),g.roundRect(x,M,v,w,h?6:16),g.clip(),g.fillStyle=c.base,g.fillRect(x,M,v,w),h){g.fillStyle="#c4623f";for(const y of[-1,1])g.fillRect(y<0?x:a(s.length/2-3.1),l(-s.goal*1.54),(3.1+p)*o,s.goal*3.08*o);g.fillStyle="#d9a441",g.beginPath(),g.arc(a(0),l(0),3.1*o,0,6.3),g.fill()}else{const y=Math.round(s.length/3.6);for(let R=0;R<y;R+=2)g.fillStyle=c.alt,g.fillRect(a(-s.length/2+R*s.length/y),M,s.length/y*o,w)}if(g.restore(),g.save(),g.beginPath(),g.rect(x,M,v,w),g.clip(),m(110,h?"#7fa2a6":c.tip,1,4.6,h?.25:.3),m(110,c.deep,1,4.4,.42),e==="park"&&(g.filter="blur(16px)",g.strokeStyle=c.outer,g.lineWidth=.9*o,g.strokeRect(x,M,v,w),g.filter="none"),h){g.strokeStyle="rgba(28,46,56,.5)",g.lineWidth=1.5;for(let y=0;y<9;y++){let R=a((u()-.5)*s.length),N=l((u()-.5)*s.width);g.beginPath(),g.moveTo(R,N);for(let I=0;I<9;I++)g.lineTo(R+=(u()-.4)*.7*o,N+=(u()-.5)*.6*o);g.stroke()}}else{for(const y of[-1,1]){const R=a(y*(s.length/2-.6)),N=l(0),I=2.4*o;g.save(),g.translate(R,N),g.scale(1,s.goal*.17);const U=g.createRadialGradient(0,0,I*.12,0,0,I);U.addColorStop(0,c.soil),U.addColorStop(1,"rgba(0,0,0,0)"),g.globalAlpha=.85,g.fillStyle=U,g.fillRect(-I,-I,I*2,I*2),g.restore()}for(let y=0;y<34;y++){g.save(),g.globalAlpha=.25+u()*.3,g.fillStyle=c.soil,g.translate(a((u()-.5)*s.length*.9),l((u()-.5)*s.width*.86));for(let R=0;R<9;R++)g.fillRect((u()-.5)*1.8*o,(u()-.5)*.5*o,(.1+u()*.4)*o,2+u()*2);g.restore()}}g.restore();for(let y=0;y<3e4;y++){const R=u()*i,N=u()*r;g.fillStyle=u()<.5?"rgba(14,46,40,.20)":h?"rgba(255,246,220,.12)":"rgba(226,240,140,.20)",g.fillRect(R,N,h?1.5:1.6,h?1.5:3+u()*6)}const b=(s.length>60?.15:.125)*o,E=y=>{for(const[R,N]of[[.55,1.35],[.95,.8]])g.globalAlpha=R,g.lineWidth=b*N,g.strokeStyle=c.line,g.beginPath(),y(),g.stroke();g.globalAlpha=1},C=s.length/2,S=s.width/2;E(()=>g.rect(a(-C),l(-S),s.length*o,s.width*o)),E(()=>{g.moveTo(a(0),l(-S)),g.lineTo(a(0),l(S))}),E(()=>g.arc(a(0),l(0),3.1*o,0,Math.PI*2)),g.fillStyle=c.line,g.beginPath(),g.arc(a(0),l(0),.17*o,0,6.3),g.fill();for(const y of[-1,1]){for(const R of[1,2]){const N=s.goal*R*.77,I=1.5*R;E(()=>g.rect(a(y<0?-C:C-I),l(-N),I*o,N*2*o))}for(const R of[-1,1])E(()=>g.arc(a(y*C),l(R*S),.8*o,y<0?R<0?0:-Math.PI/2:R<0?Math.PI/2:Math.PI,y<0?R<0?Math.PI/2:0:R<0?Math.PI:Math.PI*1.5))}for(let y=0;y<2600;y++){g.fillStyle=h?"rgba(70,100,112,.5)":"rgba(74,132,62,.55)";const R=u(),N=u()<.6,I=a(N?(R-.5)*s.length:(u()<.5?-C:C)+(u()-.5)*.1),U=l(N?(u()<.5?-S:S)+(u()-.5)*.1:(R-.5)*s.width);g.fillRect(I,U,1+u()*2,2+u()*2)}}),growth:f,width:t,depth:n,half:new ie(s.length/2,s.width/2)}}function _2(){const s=Nt(7),e=zo(256,256,t=>{t.fillStyle="rgb(150,150,150)",t.fillRect(0,0,256,256);for(let n=0;n<2600;n++){const i=s()*256,r=s()*256,o=5+s()*13,a=(s()-.5)*7,l=s();t.strokeStyle=l>.5?`rgba(255,255,255,${.1+s()*.22})`:`rgba(20,20,20,${.1+s()*.2})`,t.lineWidth=1+s(),t.beginPath(),t.moveTo(i,r),t.lineTo(i+a,r-o),t.stroke()}},!1);return e.wrapS=e.wrapT=In,e.anisotropy=4,e}function x2(s,e){const t=new qi({map:s.color}),n={value:_2()},i={value:e==="street"?1:0};t.onBeforeCompile=o=>{Object.assign(o.uniforms,at,{uHalf:{value:s.half},uGrain:n,uCourt:i}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vGround;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGround=(modelMatrix*vec4(position,1.0)).xz;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vGround;uniform sampler2D uGrain;uniform float uCourt;${of}`).replace("#include <map_fragment>",`#include <map_fragment>
        float grain=texture2D(uGrain,vGround/2.7).r*0.6+texture2D(uGrain,vGround.yx/7.1).r*0.4;
        diffuseColor.rgb*=mix(1.0,0.42+grain,mix(0.95,0.35,uCourt));
        diffuseColor.rgb*=outdoorShade(vGround);
        float drift=smoothstep(0.30,0.70,texture2D(uGrain,vGround/19.0).r+uSnow*0.55-0.25);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.86,0.92,0.98),uSnow*drift*0.80);`)},t.addEventListener("dispose",()=>{n.value.dispose(),s.growth.dispose()});const r=new Ze(new en(s.width,s.depth),t);return r.rotation.x=-Math.PI/2,r.receiveShadow=!0,r}function v2(s,e){const t=Nt(65),n=[],i=[];for(let c=0;c<5;c++){const u=c*2.399,h=.035+t()*.13,d=Math.cos(u)*h,f=Math.sin(u)*h,_=t()*Math.PI,g=.013+t()*.009,m=.68+t()*.5,p=Math.cos(_)*g,x=Math.sin(_)*g,M=(t()-.5)*.3,v=(t()-.5)*.24,w=n.length/3;n.push(d-p,0,f-x,d+p,0,f+x,d-p*.8+M*.3,m*.55,f-x*.8+v*.3,d+p*.8+M*.3,m*.55,f+x*.8+v*.3,d+M,m,f+v),i.push(w,w+1,w+2,w+1,w+3,w+2,w+2,w+3,w+4)}const r=new Hp;r.setAttribute("position",new De(n,3)),r.setAttribute("normal",new De(n.map((c,u)=>u%3===1?1:0),3)),r.setIndex(i);const o=new Float32Array(e*4);for(let c=0;c<o.length;c++)o[c]=t();r.setAttribute("seed",new vi(o,4)),r.instanceCount=e;const a=new qi({side:Ot});a.onBeforeCompile=c=>{Object.assign(c.uniforms,at,{uHalf:{value:s.half},uTurf:{value:s.color},uGrowth:{value:s.growth},uSize:{value:new ie(s.width,s.depth)},uPatch:{value:new ie(46,34)}}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 seed;
        varying vec3 vBlade;
        uniform sampler2D uTurf,uGrowth;
        uniform vec2 uCenter,uSize,uPatch;
        uniform vec3 uPushers[${jl}];
        ${of}`).replace("#include <begin_vertex>",`
        vec2 home=seed.xy*uPatch;
        vec2 root=uCenter+mod(home-uCenter+uPatch*0.5,uPatch)-uPatch*0.5;
        vec2 sheet=root/uSize+0.5;
        sheet.y=1.0-sheet.y;
        float inside=step(0.0,sheet.x)*step(sheet.x,1.0)*step(0.0,sheet.y)*step(sheet.y,1.0);
        float growth=textureLod(uGrowth,sheet,0.0).r*inside;
        vec2 rim=abs(root-uCenter)/(uPatch*0.5);
        growth*=1.0-smoothstep(0.80,1.0,max(rim.x,rim.y));
        float tall=growth*(0.22+0.24*seed.z*seed.z+0.07*seed.w)*mix(1.0,0.55,uSnow);
        float spin=seed.w*6.283;
        mat2 turn=mat2(cos(spin),-sin(spin),sin(spin),cos(spin));
        vec3 transformed=vec3(0.0);
        transformed.xz=root+turn*position.xz*(0.9+seed.z*0.5);
        transformed.y=position.y*tall;
        float bend=position.y*position.y*tall;
        float gust=sin(root.x*0.33+root.y*0.21-uTime*1.7)*0.5+0.5;
        gust*=sin(root.x*0.11-root.y*0.17-uTime*0.6)*0.5+0.5;
        transformed.x+=bend*(0.25+gust*1.15+sin(uTime*4.0+seed.w*20.0)*0.12);
        transformed.z+=bend*gust*0.35;
        for (int i=0;i<${jl};i++) {
          vec2 away=transformed.xz-uPushers[i].xz;
          float near=1.0-smoothstep(0.0,uPushers[i].y,length(away));
          transformed.xz+=normalize(away+0.0001)*near*bend*1.8;
          transformed.y*=1.0-near*0.70;
        }
        if (growth<0.04) transformed=vec3(0.0,-9.0,0.0);
        vec3 ground=textureLod(uTurf,sheet,0.0).rgb;
        float chalk=smoothstep(0.55,0.80,ground.b);
        vec3 tip=mix(ground*(1.30+gust*0.45)+vec3(0.050,0.055,0.0)*(0.5+seed.z),ground,chalk);
        vBlade=mix(ground*0.58,tip,position.y)*(0.84+0.32*seed.z)*outdoorShade(root);
        vBlade=mix(vBlade,vec3(0.86,0.92,0.98),uSnow*0.75*position.y);`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBlade;`).replace("#include <color_fragment>","diffuseColor.rgb*=vBlade;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;")};const l=new Ze(r,a);return l.frustumCulled=!1,l.receiveShadow=!0,l}function y2(){const s=Yi({vertexColors:!0}),e=s.onBeforeCompile;return s.onBeforeCompile=(t,n)=>{e.call(s,t,n),Object.assign(t.uniforms,{uTime:at.uTime,uSnow:at.uSnow}),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;varying float vUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vUp=normal.y;
        float phase=instanceMatrix[3].x*0.6+instanceMatrix[3].z;
        transformed.x+=(sin(uTime*1.3+phase+position.y)*0.05+sin(uTime*2.6+position.x*2.0)*0.015)*position.y*0.4;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSnow;varying float vUp;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.86,0.92,1.0),uSnow*smoothstep(0.25,0.60,vUp));`)},s.customProgramCacheKey=()=>"foliage",s}const M2=[3516507,4961622,2856032],S2=[15902267,15237178,14440015,15900840];function Du(s,e){const t=new ut,n=new se;i2.forEach((i,r)=>{const o=e.filter((h,d)=>(h.kind??d%3)===r);if(!o.length)return;const{wood:a,crown:l}=s2(i),c=new gn(a,Yi({vertexColors:!0}),o.length),u=new gn(l,y2(),o.length);o.forEach((h,d)=>{t.position.set(h.x,h.y??0,h.z),t.rotation.y=h.x*1.7+h.z*.9,t.scale.set(h.scale,h.scale*(1+.12*Math.sin(h.x*3)),h.scale),t.updateMatrix(),c.setMatrixAt(d,t.matrix),u.setMatrixAt(d,t.matrix);const f=h.warm?S2:M2;u.setColorAt(d,n.set(f[Math.abs(Math.round(h.x*3+h.z))%f.length]))}),c.castShadow=u.castShadow=!0,c.receiveShadow=!0,s.add(c,u)})}function Uc(s,e,t=1.5){const n=Nt(83),i=new Nn,r=new wc(1);i.add(gt([oe(0,0,0),oe(.015,.14,0),oe(0,.27,0)],[.008,.007,.005],3),{color:5212732});for(let d=0;d<5;d++){const f=d*1.257;i.add(r,{at:ee(Math.cos(f)*.044,.285,Math.sin(f)*.044,.04,.014,.04,0,f)})}i.add(r,{at:ee(0,.296,0,.024,.016,.024)});const o=i.build(),a=[];for(const[d,f,_,g]of e){const m=Math.round((f-d)*(g-_)*t/5);for(let p=0;p<m;p++){const x=K.lerp(d,f,n()),M=K.lerp(_,g,n());for(let v=0;v<5;v++)a.push([x+(n()-.5)*.8,M+(n()-.5)*.5])}}if(!a.length)return;const l=new gn(o,new qi({vertexColors:!0}),a.length),c=new ut,u=new se,h=[16777215,16769146,16751280,16773328,13214448,16743014];a.forEach(([d,f],_)=>{c.position.set(d,0,f),c.rotation.set((n()-.5)*.35,n()*6,(n()-.5)*.35),c.scale.setScalar(.8+n()*.75),c.updateMatrix(),l.setMatrixAt(_,c.matrix),l.setColorAt(_,u.set(h[Math.floor(_/5)%h.length]))}),s.add(l)}function b2(){const s=new Qt({side:Pt,depthWrite:!1,fog:!1,uniforms:{dusk:at.uDusk,time:at.uTime,gloom:at.uWet,zenithDay:{value:new se},zenithNight:{value:new se(1253180)},hazeDay:{value:new se},hazeNight:{value:new se(9659509)}},vertexShader:`
      varying vec3 skyDirection;
      void main() {
        skyDirection=normalize(position);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
      }`,fragmentShader:`
      uniform float dusk,time,gloom;
      uniform vec3 zenithDay,zenithNight,hazeDay,hazeNight;
      varying vec3 skyDirection;
      float hash(vec2 p) { return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float noise(vec2 p) {
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.0-2.0*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
      }
      float puff(vec2 p) {
        return noise(p)*0.52+noise(p*2.1+3.7)*0.27+noise(p*4.3+9.1)*0.14+noise(p*8.7)*0.07;
      }
      void main() {
        vec3 d=normalize(skyDirection);
        vec3 horizon=mix(hazeDay,hazeNight,dusk);
        vec3 zenith=mix(zenithDay,zenithNight,dusk);
        vec3 color=mix(horizon,zenith,smoothstep(-0.02,0.24,d.y));
        // Stacked cumulus: flat bases, bright tops, a warm rim.
        vec2 p=vec2(atan(d.x,-d.z)*3.4+time*0.006,d.y*8.0);
        float body=puff(p);
        float above=puff(p+vec2(-0.10,0.24));
        float band=smoothstep(0.015,0.10,d.y)*(1.0-smoothstep(0.38,0.75,d.y));
        float cloud=smoothstep(0.50,0.56,body)*band;
        float top=smoothstep(-0.02,0.10,body-above);
        vec3 lit=mix(mix(vec3(1.0,0.74,0.52),vec3(1.0,0.98,0.93),top),vec3(0.20,0.22,0.36)+hazeNight*0.25*top,dusk);
        color=mix(color,lit,cloud*0.92);
        vec2 cell=floor(d.xy*170.0);
        color+=step(0.9965,hash(cell))*dusk*(1.0-cloud)*smoothstep(0.08,0.3,d.y)*0.8;
        color=mix(color,vec3(dot(color,vec3(0.3,0.5,0.2)))*0.86,gloom*0.65);
        gl_FragColor=vec4(color,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),e=new Ze(new tn(125,32,16),s);return e.frustumCulled=!1,e.renderOrder=-10,e}const w2={park:[0,416/1254],street:[416/1254,836/1254],waterfront:[836/1254,1]},ja=new Map,T2={park:["#14483c","#a8e76a","#ffe685","PARK CUP"],street:["#20234d","#ff673e","#77bbff","STREET JAM"],waterfront:["#073b59","#4de0ce","#ff9870","COAST LEAGUE"]};function E2(s,e){s.save(),s.scale(s.canvas.width/1024,s.canvas.height/300);const[t,n,i,r]=T2[e];s.fillStyle=t,s.fillRect(0,0,1024,300),s.fillStyle=i,s.beginPath(),s.arc(822,150,128,0,Math.PI*2),s.fill(),s.fillStyle=n;for(let o=0;o<10;o++){const a=545+o*53;if(e==="street"){const l=55+o*83%155;s.fillRect(a,300-l,48,l)}else s.beginPath(),e==="park"?(s.moveTo(a-48,300),s.lineTo(a,75+o%3*52),s.lineTo(a+48,300)):s.arc(a,270+Math.cos(o)*24,55,0,Math.PI*2),s.fill()}s.fillStyle="#fff1d5",s.font="italic 900 114px Arial",s.fillText("myKicks",55,147),s.fillStyle=n,s.font="900 48px monospace",s.fillText(r,62,222),s.strokeStyle="#fff1d5",s.lineWidth=8,s.strokeRect(10,10,1004,280),s.restore()}async function A2(s,e){const t=xs("venueMurals");if(!t)return!1;let n=ja.get(t);if(!n){const i=new Image;i.crossOrigin="anonymous",i.src=t,n=i.decode().then(()=>i),ja.set(t,n)}try{const i=await n,[r,o]=w2[e],a=s.getContext("2d");if(!a)return!1;const l=(o-r)*i.height-4,c=Math.max(s.width/i.width,s.height/l),u=s.width/c,h=s.height/c;return a.drawImage(i,(i.width-u)/2,((r+o)*i.height-h)/2,u,h,0,0,s.width,s.height),!0}catch{return ja.delete(t),!1}}const R2={van:1.85,crawler:1.65,pickup:1.95,scooter:.95,bicycle:.9},ti=2894387,$l=2763312,nt=4012866,Tn=14276306,af=15327200,ko=16774095,ta=14827567,Wi=16095788;function Jt(s,e){const n=[],i=[],r=[s[0],...s,s[s.length-1]],o=21;r.forEach(([c,u,h,d],f)=>{const _=f===0||f===r.length-1,g=(h+d)/2;for(let m=0;m<o;m++){const p=m%(o-1),x=Math.floor(p/5),M=(-1+x+p%5/4)*Math.PI/2,v=(x===1||x===2?1:-1)*(u-e)+Math.sin(M)*e,w=(x<2?d-e:h+e)+Math.cos(M)*e;n.push(_?0:v,c,_?g:w)}});for(let c=0;c<r.length-1;c++)for(let u=0;u<o-1;u++){const h=c*o+u,d=h+o;i.push(h,h+1,d,h+1,d+1,d)}const a=new rt;a.setAttribute("position",new De(n,3)),a.setIndex(i),a.computeVertexNormals();const l=a.getAttribute("normal");for(let c=0;c<r.length;c++){const u=c*o,h=u+o-1,d=oe(l.getX(u)+l.getX(h),l.getY(u)+l.getY(h),l.getZ(u)+l.getZ(h)).normalize();for(const f of[u,h])l.setXYZ(f,d.x,d.y,d.z)}return a}function $a(s,e,t=.14){const[n,i,r,o]=s.map(p=>oe(...p)),a=i.clone().sub(n).cross(o.clone().sub(n)).normalize(),l=i.distanceTo(n),c=o.distanceTo(n),u=Math.min(.5,t/l),h=Math.min(.5,t/c),d=[];for(let p=0;p<4;p++)for(let x=0;x<=4;x++){const M=(p+2+x/4)*Math.PI/2,v=(p===0||p===3?u:1-u)+Math.cos(M)*u,w=(p<2?h:1-h)+Math.sin(M)*h;d.push(n.clone().lerp(i,v).lerp(o.clone().lerp(r,v),w))}const f=d.map(p=>p.clone().addScaledVector(a,e)),_=f.reduce((p,x)=>p.add(x),oe(0,0,0)).divideScalar(f.length),g=[];d.forEach((p,x)=>{const M=(x+1)%d.length;for(const v of[_,f[x],f[M],d[x],d[M],f[M],d[x],f[M],f[x]])g.push(v.x,v.y,v.z)});const m=new rt;return m.setAttribute("position",new De(g,3)),m.computeVertexNormals(),m}function Fc(s,e){const t=n=>{let i=0;for(;i<e.length-2&&e[i+1][0]<n;)i++;const[r,o]=[e[i],e[i+1]],a=K.clamp((n-r[0])/(o[0]-r[0]),0,1);return[1,2,3].map(l=>K.lerp(r[l],o[l],a))};return{at:t,side(n,i,r,o,a,l,c=.014,u=.09){const h=(_,g)=>[n*t(_)[0],_,g],[d,f]=n>0?[1,0]:[0,1];s.add($a([h(i,o[d]),h(i,o[f]),h(r,a[f]),h(r,a[d])],c,u),l)},front(n,i,r,o,a,l=.014,c=.09){const u=(h,d)=>[d,h,t(h)[2]];s.add($a([u(n,r[0]),u(n,r[1]),u(i,o[1]),u(i,o[0])],l,c),a)},back(n,i,r,o,a,l=.014,c=.09){const u=(h,d)=>[d,h,t(h)[1]];s.add($a([u(n,r[1]),u(n,r[0]),u(i,o[0]),u(i,o[1])],l,c),a)}}}function Oc(s,e,t,n,i,r,o=0){const a=u=>ee(u,i,n,1,1,1,0,0,-e*Math.PI/2),l=[[5e-4,-r/2],[i*.8,-r/2],[i*.95,-r*.42],[i,-r*.24],[i,r*.24],[i*.95,r*.42],[i*.8,r/2],[i*.62,r/2]].map(([u,h])=>new ie(u,h));s.add(new Dn(l,o?22:24),$l,a(t));const c=[[i*.62,r*.5],[i*.6,r*.54],[i*.52,r*.54],[i*.46,r*.3],[i*.24,r*.34],[i*.2,r*.5],[5e-4,r*.52]].map(([u,h])=>new ie(u,h));s.add(new Dn(c,20),af,a(t));for(let u=0;u<5;u++){const h=u*1.2566;s.add(new Ve(i*.075,i*.075,.012,8),nt,ee(t+e*r*.33,i+Math.sin(h)*i*.36,n+Math.cos(h)*i*.36,1,1,1,0,0,Math.PI/2))}for(let u=0;u<o;u++)for(const h of[-1,0,1]){const d=(u+(h?.5:0))/o*Math.PI*2;s.box(t+h*r*.33,i+Math.cos(d)*i*1.005,n+Math.sin(d)*i*1.005,r*.27,i*.1,i*.24,3487036,d)}}function lf(s,e,t,n,i,r,o){s.add(new Ve(r,r,.1,22),2105125,ee(t-e*.035,n,i,1,1,1,0,0,Math.PI/2)),s.add(new Gt(r,.05,7,16,Math.PI),o,ee(t+e*.004,n,i,1,1,1.3,0,Math.PI/2))}function Bc(s,e,t,n,i,r){s.rod([[t,n-.05,i],[t+e*.1,n,i+.02]],.018,nt,5),s.box(t+e*.17,n+.045,i+.02,.17,.125,.075,r),s.box(t+e*.17,n+.045,i-.022,.14,.095,.01,12170429)}function wr(s,e,t,n){s.box(0,e,t,.4,.15,.02,16774108),s.box(0,e+.056,t+n*.008,.38,.03,.012,2792596);for(const[i,r]of[[-.125,.055],[-.055,.045],[.03,.055],[.1,.045],[.15,.03]])s.box(i,e-.014,t+n*.01,r,.064,.01,3814466)}function cf(s,e,t,n,i){for(const r of[0,.17]){for(const o of[-t,t])s.rod([[o,e+r,n],[o,e+r,i]],.024,nt,6);for(const o of[n,i])s.rod([[-t,e+r,o],[t,e+r,o]],.024,nt,6)}for(const r of[-t,t])for(let o=0;o<=4;o++){const a=K.lerp(n,i,o/4);s.rod([[r,e-(o%2?0:.05),a],[r,e+.17,a]],.018,nt,5)}for(let r=1;r<5;r++){const o=K.lerp(n,i,r/5);s.rod([[-t,e,o],[t,e,o]],.014,nt,5)}}function hf(s,e,t,n,i,r){const[o,a]=[oe(...e),oe(...t)],l=c=>o.clone().lerp(a,c).toArray();s.rod([e,t],n,i,16);for(const c of[.18,.82])s.rod([l(c-.03),l(c+.03)],n*1.05,r,16);for(const c of[-.004,1.004])s.rod([l(c),l(c+(c>0?.012:-.012))],n*.62,new se(i).multiplyScalar(.78),12)}const na=(s,e)=>new se(s).multiplyScalar(e).getHex(),uf=(s,e)=>new se(s).lerp(new se(16777215),e).getHex();function C2(s,e){const t=[[.24,.7,-1.6,1.56],[.3,.8,-1.7,1.67],[.62,.82,-1.72,1.7],[.96,.8,-1.69,1.67],[1.02,.775,-1.655,1.6],[1.94,.6,-1.36,1],[2.02,.56,-1.3,.93],[2.05,.46,-1.18,.82]],n=na(e,.8),i=uf(e,.16);s.add(Jt(t,.13),e);const r=Fc(s,t);for(const o of[-1,1]){r.side(o,1.08,1.86,[.52,1.36],[.44,.88],ti),r.side(o,.7,1.84,[-1.4,.34],[-1.1,.3],i,.012,.07),r.side(o,.4,.86,[-1.36,.36],[-1.36,.36],n,.004,.05),s.box(o*.835,.93,.62,.035,.05,.17,nt),s.box(o*.83,.72,-1.48,.02,.17,.08,nt),s.box(o*.835,.64,1.42,.02,.055,.1,Wi),Bc(s,o,.76,1.12,1.26,e);for(const a of[-1.02,1.02])lf(s,o,o*.815,.34,a,.385,e),Oc(s,o,o*.76,a,.33,.21);r.back(1.12,1.8,o>0?[.07,.6]:[-.6,-.07],o>0?[.07,.46]:[-.46,-.07],ti),s.box(o*.24,.9,-1.7,.24,.06,.045,nt),s.box(o*.68,.62,-1.7,.17,.38,.06,nt),s.box(o*.68,.71,-1.728,.11,.16,.03,ta),s.box(o*.68,.585,-1.728,.11,.075,.03,Wi),s.box(o*.68,.505,-1.728,.11,.07,.03,15982560),s.add(new Ve(.155,.155,.06,20),nt,ee(o*.52,.7,1.695,1,1,1,Math.PI/2)),s.add(new Ve(.12,.13,.05,20),ko,ee(o*.52,.7,1.725,1,1,1,Math.PI/2))}s.box(0,1.05,-1.655,.018,1,.02,n),r.front(1.1,1.86,[-.62,.62],[-.46,.46],ti);for(const o of[-.32,.12])s.rod([[o,1.12,1.565],[o+.3,1.26,1.485]],.016,nt,5);s.box(0,.7,1.69,.72,.16,.05,nt);for(const o of[.66,.74])s.box(0,o,1.718,.66,.022,.012,Tn);s.add(Jt([[.24,.78,-.12,.12],[.28,.84,-.15,.15],[.44,.84,-.15,.15],[.48,.78,-.12,.12]],.1),nt,ee(0,0,1.66)),s.add(Jt([[.24,.78,-.12,.12],[.28,.84,-.15,.15],[.44,.84,-.15,.15],[.48,.78,-.12,.12]],.1),nt,ee(0,0,-1.7)),wr(s,.37,1.815,1),wr(s,.37,-1.855,-1),s.box(-.52,.37,-1.852,.3,.085,.012,14833483),s.box(.52,.37,-1.852,.22,.075,.012,2792596),cf(s,2.1,.5,-1.18,.62),hf(s,[-.27,2.29,-1.1],[-.27,2.29,-.3],.18,3829712,13201727),s.box(.2,2.26,-.82,.46,.3,.5,14829871),s.box(.2,2.44,-.82,.5,.075,.54,16246754),s.box(.2,2.51,-.82,.44,.075,.47,16643568),s.rod(At([[-.06,2.44,-.6],[-.06,2.36,-.48],[.46,2.36,-.48],[.46,2.44,-.6]]),.017,16246754,6),s.can(-.24,2.23,.2,.17,.17,.24,3420730,18),s.box(.2,2.19,.22,.34,.16,.3,11889215),s.ball(.2,2.33,.22,.095,.085,.08,14254666),s.ball(.2,2.46,.23,.085,.078,.078,14254666);for(const o of[-1,1])s.ball(.2+o*.066,2.525,.225,.03,.03,.022,14254666),s.ball(.2+o*.028,2.47,.305,.009,.011,.007,2759712);s.ball(.2,2.445,.305,.028,.022,.016,15978404)}function P2(s,e){const n=na(e,.8),i=[[.36+.36,.62,-1.18,1.2],[.42+.36,.72,-1.3,1.34],[.66+.36,.74,-1.33,1.38],[.88+.36,.7,-1.28,1.32],[.96+.36,.64,-1.22,1.22],[1+.36,.54,-1.1,1.1]],r=[[.9+.36,.68,-1.24,.66],[1.4+.36,.55,-.98,.26],[1.5+.36,.5,-.9,.18],[1.53+.36,.4,-.8,.08]];s.add(Jt(i,.2),e),s.add(Jt(r,.15),e);const o=Fc(s,r);for(const a of[-1,1]){o.side(a,1+.36,1.4+.36,[-.2,.46],[-.2,.16],ti,.014,.06),o.side(a,1+.36,1.4+.36,[-1.05,-.32],[-.84,-.32],ti,.014,.06),s.box(a*.735,.84+.36,-.12,.03,.04,.14,nt),s.box(a*.745,.7+.36,.46,.022,.055,.1,Wi),Bc(s,a,.62,1.02+.36,.46,Tn);for(const l of[-.92,.92])s.add(new Gt(.44,.06,7,16,Math.PI),nt,ee(a*.7,.6,l,1,1,1.7,0,Math.PI/2)),s.add(new Ve(.42,.42,.1,20),2105125,ee(a*.665,.6,l,1,1,1,0,0,Math.PI/2)),Oc(s,a,a*.8,l,.46,.36,14),s.rod([[a*.4,.46,l],[a*.5,.86,l*.92]],.045,Tn,8);s.add(new Ve(.17,.15,.09,22),Tn,ee(a*.48,.8+.36,1.3,1,1,1,Math.PI/2)),s.add(new Ve(.13,.145,.05,22),ko,ee(a*.48,.8+.36,1.355,1,1,1,Math.PI/2)),s.box(a*.55,.76+.36,-1.325,.13,.22,.04,ta),s.rod(At([[a*.36,.5+.36,1.42],[a*.36,.72+.36,1.52],[a*.33,.9+.36,1.5]]),.03,nt,7),s.rod([[a*.24,.46,-.92],[a*.76,.46,-.92]],.05,mo,8),s.rod([[a*.24,.46,.92],[a*.76,.46,.92]],.05,mo,8)}for(const a of[-.92,.92])s.ball(0,.46,a,.24,.13,.13,mo);s.rod([[0,.5,-.92],[0,.6,.92]],.045,mo,7),o.front(1.02+.36,1.42+.36,[-.52,.52],[-.4,.4],ti),o.back(1.04+.36,1.4+.36,[-.46,.46],[-.36,.36],ti);for(const a of[-.34,.06])s.rod([[a,1.02+.36,.595],[a+.24,1.1+.36,.525]],.014,Tn,5);s.add(Jt([[.94+.36,.4,.62,1.24],[1+.36,.38,.62,1.2],[1.035+.36,.3,.64,1.1]],.1),nt),s.add(new Ve(.115,.115,.12,18),Tn,ee(.14,1.11+.36,.86,1,1,1,Math.PI/2)),s.add(new Ve(.07,.07,.14,14),nt,ee(.14,1.11+.36,.86,1,1,1,Math.PI/2)),s.rod([[-.08,1+.36,.86],[-.08,1.22+.36,.86]],.045,Tn,9),s.box(0,.68+.36,1.365,.62,.22,.04,2236712),s.rod(At([[-.7,.52+.36,1.34],[-.62,.5+.36,1.48],[0,.5+.36,1.54],[.62,.5+.36,1.48],[.7,.52+.36,1.34]]),.05,nt,8),s.rod(At([[-.34,.88+.36,1.5],[0,.91+.36,1.53],[.34,.88+.36,1.5]]),.03,nt,7);for(let a=0;a<4;a++)s.box(-.225+a*.15,.835+.36,1.54,.125,.075,.045,ko);s.rod([[-.18,.63+.36,1.55],[.18,.63+.36,1.55]],.075,3421243,12);for(const a of[-1,1])s.rod([[a*.18,.63+.36,1.55],[a*.225,.63+.36,1.55]],.115,3112912,14);s.box(0,.4+.36,1.38,.54,.14,.05,7828861,-.25),s.box(0,.6+.36,-1.36,1.16,.1,.12,nt),wr(s,.6+.36,-1.43,-1),s.box(0,.42+.36,0,1.34,.07,2,n),cf(s,1.6+.36,.44,-.86,.06),hf(s,[-.16,1.76+.36,-.86],[-.16,1.86+.36,.1],.14,5223322,14706479),s.box(.21,1.7+.36,-.42,.32,.2,.44,11033148),s.box(.21,1.81+.36,-.42,.28,.05,.38,15983840)}const mo=7170677;function L2(s,e){const t=na(e,.78),n=uf(e,.14),i=[[.24,.7,-1.72,1.64],[.3,.79,-1.82,1.76],[.62,.8,-1.84,1.78],[.88,.79,-1.83,1.75],[.92,.75,-1.79,1.7]],r=[[.8,.79,.02,1.76],[1,.77,.06,1.68],[1.92,.6,.22,1.16],[2,.56,.28,1.1],[2.03,.46,.38,1]];s.add(Jt(i,.12),e),s.add(Jt(r,.13),e);const o=Fc(s,r);o.front(1.08,1.86,[-.62,.62],[-.47,.47],ti),o.front(1.7,1.86,[-.495,.495],[-.465,.465],16048860,.024,.03);for(const a of[-.34,.1])s.rod([[a,1.12,1.655],[a+.32,1.22,1.6]],[.034,.022],nt,6);o.back(1.12,1.62,[-.5,.5],[-.42,.42],n,.014,.05),o.back(1.68,1.86,[-.4,.4],[-.37,.37],n,.014,.03),s.box(0,.93,-.9,1.36,.02,1.62,4146768);for(const a of[-1,1]){s.box(a*.75,1.01,-.9,.1,.24,1.86,e),s.box(a*.765,1.12,-.9,.15,.06,1.9,n),o.side(a,1.1,1.84,[.34,1.44],[.36,.98],ti),s.box(a*.805,.95,.42,.035,.05,.16,nt),s.box(a*.808,.62,1.42,.022,.055,.1,Wi),Bc(s,a,.76,1.1,1.4,nt);for(const l of[-1.08,1.06])lf(s,a,a*.795,.34,l,.385,t),Oc(s,a,a*.745,l,.33,.21);s.add(new Ve(.165,.165,.05,22),2039332,ee(a*.5,.76,1.775,1,1,1,Math.PI/2)),s.add(new Ve(.13,.14,.05,22),15982566,ee(a*.5,.76,1.805,1,1,1,Math.PI/2));for(const[l,c]of[[-1,-1],[1,-1],[-1,1],[1,1]])s.ball(a*.5+l*.045,.76+c*.045,1.832,.036,.036,.014,16777215);s.box(a*.42,.42,1.855,.17,.24,.1,nt),s.box(a*.56,.66,-1.845,.34,.15,.04,nt),s.box(a*.6,.66,-1.868,.2,.095,.024,ta),s.box(a*.475,.66,-1.868,.055,.095,.024,Wi)}s.box(0,1.01,-1.8,1.5,.24,.1,e),s.box(0,1.12,-1.815,1.66,.06,.15,n),s.box(0,.76,1.765,1.26,.24,.05,nt),s.box(0,.76,1.79,.62,.15,.02,4867919);for(const a of[1.78,-1.84])s.add(Jt([[.24,.74,-.1,.1],[.28,.82,-.12,.12],[.46,.82,-.12,.12],[.5,.76,-.09,.09]],.08),e,ee(0,0,a));wr(s,.38,1.908,1),wr(s,.38,-1.968,-1),s.box(-.54,.38,-1.965,.26,.08,.012,14833483);for(const[a,l,c]of[[-.36,-.46,15764014],[-.36,-1.1,8368191],[.3,-.52,14833471]]){s.box(a,1.04,l,.56,.22,.5,12618325),s.box(a,1.06,l,.5,.2,.44,9396024);for(let u=0;u<6;u++)s.ball(a-.16+u%3*.16,1.17+u%2*.012,l-.11+Math.floor(u/3)*.22,.092,.08,.105,c)}s.ball(.34,1.13,-1.22,.19,.19,.19,16774886);for(let a=0;a<6;a++){const l=a*1.05;s.ball(.34+Math.cos(l)*.155,1.13+Math.sin(l*2)*.09,-1.22+Math.sin(l)*.155,.045,.045,.045,3093312)}}const I2=[{id:"dad",shirt:4159660,skin:15314044,hair:2826800},{id:"mum",shirt:15769740,skin:16173215,hair:3352108},{id:"cyclist",shirt:15775037,skin:12155472,hair:2302508}];function D2(s,e,t){const n=na(e,.76),i=.66,r=-.58,o=.25;for(const a of[i,r])s.add(new Gt(o-.062,.064,9,24),$l,ee(0,o,a,1,1,1.05,0,Math.PI/2)),s.add(new Ve(o*.56,o*.56,.085,18),af,ee(0,o,a,1,1,1,0,0,Math.PI/2)),s.add(new Ve(o*.2,o*.2,.12,10),nt,ee(0,o,a,1,1,1,0,0,Math.PI/2));s.add(new Gt(o+.03,.062,8,14,2.3),e,ee(0,o,i,1,1,1.5,0,Math.PI/2,0).multiply(ee(0,0,0,1,1,1,0,0,.42))),s.add(Jt([[.3,.2,-.05,.07],[.36,.25,-.06,.08],[.72,.24,-.05,.09],[.93,.17,-.06,.08],[.97,.12,-.04,.05]],.05),e,ee(0,0,.4,1,1,1,-.16)),s.add(Jt([[.24,.17,-.34,.38],[.27,.21,-.38,.42],[.33,.21,-.38,.42],[.35,.19,-.36,.4]],.05),nt),s.add(Jt([[.3,.15,-.72,-.12],[.38,.2,-.8,-.08],[.58,.205,-.88,-.08],[.68,.17,-.9,-.1],[.71,.13,-.86,-.14]],.1),e),s.add(Jt([[.69,.14,-.78,-.04],[.72,.17,-.84,0],[.77,.165,-.84,.02],[.8,.12,-.78,-.03]],.09),7029552);for(const a of[-1,1])s.box(a*.206,.52,-.46,.012,.1,.46,n),s.rod([[a*.085,o,i],[a*.085,.62,.52]],.024,Tn,6),s.rod(At([[a*.05,1.02,.4],[a*.18,1.07,.4],[a*.36,1.03,.33]]),.016,nt,6),s.rod([[a*.25,1.055,.375],[a*.37,1.025,.325]],.026,$l,7),s.rod([[a*.2,1.06,.39],[a*.27,1.23,.42]],.009,nt,4),s.add(new Ve(.062,.062,.016,14),nt,ee(a*.285,1.265,.42,1,1,1,Math.PI/2)),s.box(a*.15,.62,.505,.055,.045,.03,Wi),s.box(a*.13,.57,-.885,.05,.05,.03,Wi);s.add(Jt([[.96,.13,-.07,.08],[1,.16,-.09,.11],[1.09,.15,-.08,.1],[1.12,.1,-.05,.06]],.06),e,ee(0,0,.41)),s.add(new Ve(.088,.098,.045,18),ko,ee(0,1.045,.525,1,1,1,Math.PI/2)),s.add(new Gt(.094,.014,6,18),Tn,ee(0,1.045,.535)),s.box(0,.6,-.895,.17,.075,.035,ta),s.box(0,.44,-.845,.2,.13,.016,16774108),s.rod([[.2,.3,-.3],[.225,.32,-.86]],[.04,.052],Tn,9),s.rod(At([[-.13,.74,-.72],[-.14,.83,-.98],[.14,.83,-.98],[.13,.74,-.72]]),.013,Tn,5),s.box(0,1,-.84,.36,.3,.32,t%2?2792596:14833471),s.box(0,1.165,-.84,.38,.045,.34,N2)}const N2=16774108,U2={van:16099359,crawler:11127084,pickup:8633740,scooter:6272176,bicycle:3116946},F2=[{id:"cyclist",shirt:15655624,skin:15314559},{id:"mum",shirt:15910584,skin:16173215},{id:"dad",shirt:15233338,skin:12155472}];function df(s,e){if(s!=="scooter"&&s!=="bicycle")return;const t=s==="scooter"?I2:F2,n=t[e%t.length];return{hair:Pc.find(i=>i.id===n.id).hairs[0],...n,pose:s==="scooter"?"ride":"cycle",at:s==="scooter"?ee(0,.735,-.2):ee(0,.905,-.25)}}function Zl(s,e=U2[s],t=0,n){const i=new Nn,r=Ic(i,0,0);s==="van"?C2(r,e):s==="crawler"?P2(r,e):s==="pickup"?L2(r,e):s==="scooter"?D2(r,e,t):Mi(i,0,0,-Math.PI/2,e,0);const o=df(s,t);o&&n&&xv(i,n,o.at,o);const a=i.mesh(s==="scooter"||s==="bicycle"?Hi({vertexColors:!0}):Yi({vertexColors:!0}));return a.name=s,a}function O2(s,e,t){const n=new yt;n.position.set(e,0,t),s.add(n);const i=sr(2202513),r=sr(1655370),o=sr(16773070),a=sr(12467280),l=sr(16168003);function c(d,f,_,g,m){const p=new Ze(d,f);return p.position.set(_,g,m),p.castShadow=!0,n.add(p),p}function u(d,f,_,g,m,p,x=i){return c(new Un(g,m,p),x,d,f,_)}u(0,.57,-.19,1.12,1.02,.04);for(const d of[-1,1])u(.55*d,.57,0,.055,1.02,.42);const h=new Rr(.105,1);for(const d of[.16,.49,.82]){u(0,d,0,1.08,.035,.42),u(0,d+.06,.19,1.08,.034,.034,r);for(const f of[-.36,-.12,.12,.36])c(h,o,f,d+.12,.015)}for(const d of[-.5,-.22])u(d,.018,.39,.23,.036,.23,a),c(new Ve(.024,.098,.27,10),a,d,.155,.39),c(new Ve(.044,.06,.055,10),o,d,.203,.39);c(new Sc(.14,.27,4,10),l,.93,.14,.04).rotation.z=Math.PI/2,u(.93,.16,.174,.19,.1,.029,r),c(new Gt(.072,.012,5,12,Math.PI),a,.93,.27,.04)}function B2(s,e,t){pn(s,"cooler",e-.65,t,.12),pn(s,"bottles",e+.42,t+.12,-.18),pn(s,"campChair",e+1.55,t-.28,-.22),pn(s,"campChair",e+2.5,t-.3,.1,14836794),pn(s,"flags",e-1.85,t-.25,.05)}const Nu=["dad","mum","boy","cyclist","girl","grandpa","mum","dad","grandma"],Ho=24;function z2(s,e,t){const n=new $e(s.hip,s.across,s.shoulder,s.id==="boy"||s.id==="girl"?1.7:2.5),i=(r,o)=>{const a=r.onBeforeCompile;return r.onBeforeCompile=(l,c)=>{a.call(r,l,c),Object.assign(l.uniforms,{uTime:at.uTime,uPlace:{value:e},uGait:{value:t},uBuild:{value:n}}),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
          attribute vec2 data;
          attribute float iWho;
          attribute vec3 iShirt,iSkin,iHair;
          uniform float uTime;
          uniform vec4 uBuild; // hip height, half shoulder width, shoulder height, reach
          uniform vec4 uPlace[${Ho}]; // x, z, facing, height
          uniform vec4 uGait[${Ho}]; // step phase, stride, cheer, own seed
          mat2 spin(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }`).replace("#include <begin_vertex>",`
          vec4 spot=uPlace[int(iWho+0.5)],gait=uGait[int(iWho+0.5)];
          float part=abs(data.y),side=sign(data.y);
          bool leg=part==2.0,arm=part==1.0,busy=part==3.0;
          float swing=sin(gait.x)*gait.y*side;
          float legTurn=leg?swing*0.62:0.0;
          float armTurn=arm?-swing*0.50:0.0;
          float beat=sin(uTime*9.0+gait.w*6.283);
          float raise=arm?gait.z*(uBuild.w+0.35*beat)*side:busy?gait.z*(0.25+0.20*beat)*side:0.0;
          vec3 transformed=position;
          if (leg) { transformed.yz-=vec2(uBuild.x,0.0);transformed.yz=spin(legTurn)*transformed.yz+vec2(uBuild.x,0.0); }
          else if (arm||busy) {
            vec3 pivot=vec3(side*uBuild.y,uBuild.z,0.0);
            transformed-=pivot;
            transformed.yz=spin(armTurn)*transformed.yz;
            transformed.xy=spin(raise)*transformed.xy;
            transformed+=pivot;
          }
          transformed.y+=abs(cos(gait.x))*0.035*gait.y+max(0.0,beat)*0.10*gait.z;
          transformed*=spot.w;
          transformed.xz=spin(-spot.z)*transformed.xz+spot.xy;`),o&&(l.vertexShader=l.vertexShader.replace("#include <beginnormal_vertex>",`
          vec4 turned=uGait[int(iWho+0.5)];
          float limb=abs(data.y),hand=sign(data.y),stride=sin(turned.x)*turned.y*hand;
          vec3 objectNormal=normal;
          objectNormal.yz=spin(limb==2.0?stride*0.62:limb==1.0?-stride*0.50:0.0)*objectNormal.yz;
          if (limb==1.0) objectNormal.xy=spin(turned.z*uBuild.w*hand)*objectNormal.xy;
          objectNormal.xz=spin(-uPlace[int(iWho+0.5)].z)*objectNormal.xz;`).replace("#include <color_vertex>",`#include <color_vertex>
          vColor.rgb*=data.x<0.5?iSkin:data.x<1.5?iShirt:data.x<2.5?iHair:vec3(1.0);`))},r.customProgramCacheKey=()=>o?"walker":"walker-shadow",r};return{look:i(Hi({vertexColors:!0}),!0),shadow:i(new Jo({depthPacking:Yo}),!1)}}function k2(s,e){const t=-e.width/2,n=e.length;return s==="street"?{walks:[{z:t-7,count:9},{z:t-17.6,count:5}],lanes:[t-11.9,t-14.9],cars:["van","scooter","pickup","crawler","scooter","van"],cyclists:{z:t-10.7,count:2},crosswalk:{x:n*.02+1.86,from:t-9.4,to:t-17.5}}:s==="waterfront"?{walks:[{z:t-9.4,count:8},{z:t-13.2,count:5}],cars:[],cyclists:{z:t-11.6,count:3}}:{walks:[{z:t-6,count:8},{z:t-19.2,count:3}],lanes:[t-15.7,t-17.5],cars:["van","scooter","crawler","pickup","scooter"],cyclists:{z:t-7.1,count:2}}}const Uu=[void 0,6272176,void 0,void 0,14833483,5215172];class H2{constructor(e,t,n){F(this,"group",new yt);F(this,"walkers",[]);F(this,"contact");F(this,"patch",new Ce);F(this,"places",Array.from({length:Ho},()=>new $e(0,999,0,1)));F(this,"gaits",Array.from({length:Ho},()=>new $e));F(this,"flock",{value:new L});F(this,"vehicles",[]);F(this,"cyclists",[]);F(this,"birds");F(this,"random",Nt(77));F(this,"reach");F(this,"clock",6);F(this,"walkSignal",0);F(this,"wasLoud",!1);F(this,"layout");this.f=e,this.venue=t,this.fine=n,this.reach=e.length/2+26,this.layout=k2(t,e)}*build(){const{layout:e,random:t,f:n,venue:i,fine:r}=this;for(const{z:u,count:h}of e.walks)for(let d=0;d<(r?h:Math.ceil(h*.6));d++){const f=t()<.5?-1:1,_=.95+t()*.65;this.walkers.push({x:(t()*2-1)*this.reach,z:u+(t()-.5)*1.3,lane:u+(t()-.5)*1.3,dir:f,speed:_,pace:_,phase:t()*6,turn:f*Math.PI/2,cheer:0,watch:0,delay:-1,seed:t()})}const o=this.orderWalkers(),a=(u,h)=>{const d=df(u,h);return d&&Fo({kind:"folk",id:d.id,pose:d.pose,fine:r,close:r})},l=e.cars.map((u,h)=>e.lanes?a(u,h>>1):void 0),c=Array.from({length:e.cyclists.count},(u,h)=>a("bicycle",h));if(yield*this.buildWalkers(o,r),e.lanes){const u=[-this.reach-8,-this.reach*.1];for(const[h,d]of e.cars.entries()){const f=l[h]&&(yield*dr(l[h])),_=h%2?-1:1,g=Zl(d,Uu[h%Uu.length],h>>1,f),m=R2[d];this.group.add(g),this.vehicles.push({root:g,x:u[h%2]+Math.floor(h/2)*(this.reach*2+16)/Math.ceil(e.cars.length/2),lane:e.lanes[_>0?0:1],dir:_,cruise:d==="scooter"?7.8:d==="pickup"?5.6:d==="crawler"?6.2:7,speed:5,half:m,tilt:0}),yield}}for(const[u,h]of c.entries())this.addCyclist(e.cyclists.z,u,yield*dr(h)),yield;this.addBirds(i==="waterfront"?9:7),i!=="waterfront"&&this.addLeaves(n,r?70:30)}orderWalkers(){const e=this.walkers.map((t,n)=>Nu[n%Nu.length]);return Pc.flatMap(t=>{const n=e.flatMap((i,r)=>i===t.id?[r]:[]);return n.length?[{person:t,own:n,made:Fo({kind:"folk",id:t.id,pose:"stand",fine:!1,close:!1})}]:[]})}*buildWalkers(e,t){this.contact=$d(this.walkers.length),this.group.add(this.contact);const n=new Ce,i=new se;for(const{person:r,own:o,made:a}of e){const l=yield*dr(a),{look:c,shadow:u}=z2(r,this.places,this.gaits),h=new gn(l,c,o.length);for(const[d,f]of[["iShirt",r.shirts],["iSkin",r.skins],["iHair",r.hairs]])l.setAttribute(d,new vi(Float32Array.from(o.flatMap(()=>i.set(f[Math.floor(this.random()*f.length)]).toArray())),3));l.setAttribute("iWho",new vi(Float32Array.from(o),1)),o.forEach((d,f)=>h.setMatrixAt(f,n)),h.customDepthMaterial=u,h.frustumCulled=!1,h.castShadow=t,this.group.add(h),yield}}addCyclist(e,t,n){const i=Zl("bicycle",[3116946,15906365,14240060][t%3],t,n),r=t%2?-1:1;i.position.z=e+r*.35,i.rotation.set(0,r*Math.PI/2,0,"YXZ"),this.group.add(i),this.cyclists.push({root:i,x:(this.random()*2-1)*this.reach,dir:r,speed:3.4+this.random()*1.2})}addBirds(e){const t=new rt;t.setAttribute("position",new De([0,0,.1,.12,0,-.08,.55,0,-.04,0,0,.1,-.55,0,-.04,-.12,0,-.08,0,0,.22,.05,0,-.2,-.05,0,-.2],3));const n=new Rt({color:this.venue==="waterfront"?16775920:3817298,side:Ot});n.onBeforeCompile=r=>{Object.assign(r.uniforms,{uTime:at.uTime,uFlock:this.flock}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;uniform vec3 uFlock;`).replace("#include <begin_vertex>","vec3 transformed=position;transformed.y+=abs(position.x)*sin(uTime*9.0+instanceMatrix[3].y*7.0)*0.75;transformed=vec3(transformed.z,transformed.y+sin(uTime*0.5+instanceMatrix[3].z)*0.35,-transformed.x)+uFlock;")},this.birds=new gn(t,n,e),this.birds.frustumCulled=!1;const i=new Ce;for(let r=0;r<e;r++){const o=Math.ceil(r/2)*(r%2?1:-1);this.birds.setMatrixAt(r,i.makeTranslation(-Math.abs(o)*1.1,Math.abs(o)*.1+r*.03,o))}this.group.add(this.birds)}addLeaves(e,t){const n=new en(.15,.09),i=new Float32Array(t*4);for(let l=0;l<i.length;l++)i[l]=this.random();n.setAttribute("seed",new vi(i,4));const r=new qi({side:Ot});r.onBeforeCompile=l=>{Object.assign(l.uniforms,{uTime:at.uTime,uArea:{value:new ie(e.length+16,e.width+14)}}),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 seed;varying vec3 vLeaf;uniform float uTime;uniform vec2 uArea;`).replace("#include <begin_vertex>",`
          float age=fract(uTime*(0.045+0.035*seed.w)+seed.z);
          float spinA=uTime*(1.5+seed.x*2.0)+seed.y*30.0;
          vec3 transformed=position;
          transformed.xy=mat2(cos(spinA),sin(spinA),-sin(spinA),cos(spinA))*transformed.xy;
          transformed.yz=mat2(cos(spinA*0.7),sin(spinA*0.7),-sin(spinA*0.7),cos(spinA*0.7))*transformed.yz;
          transformed+=vec3((seed.x-0.5)*uArea.x+age*4.0+sin(age*18.0+seed.y*6.0)*0.5,(1.0-age)*6.5+0.04,(seed.y-0.5)*uArea.y+cos(age*13.0)*0.4);
          vLeaf=mix(vec3(0.85,0.42,0.10),vec3(0.78,0.68,0.16),seed.w);`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLeaf;`).replace("#include <color_fragment>","diffuseColor.rgb*=vLeaf;")};const o=new gn(n,r,t),a=new Ce;for(let l=0;l<t;l++)o.setMatrixAt(l,a);o.frustumCulled=!1,this.group.add(o)}update(e,t,n,i){if(e<=0)return;const r=Math.min(e,.1),o=i>.55;if(o&&!this.wasLoud)for(const a of this.walkers)a.crossing===void 0&&Math.abs(a.x-t)<17&&a.seed<.85&&(a.delay=.15+a.seed*.9);this.wasLoud=o,this.moveWalkers(r,t,n,i),this.moveTraffic(r);for(const a of this.cyclists)a.x+=a.dir*a.speed*r,Math.abs(a.x)>this.reach&&(a.x=-a.dir*this.reach),a.root.position.x=a.x,a.root.rotation.z=Math.sin(at.uTime.value*3+a.speed*9)*.035;this.fly()}traffic(e){let t;for(const n of this.vehicles){const i=n.x-e,r=(.25+.75*Math.min(1,n.speed/n.cruise))/(1+(i/9)**2);(!t||r>t.level)&&(t={level:r,pan:K.clamp(i/14,-.9,.9),pitch:(n.half>1.9?.72:n.half>1.5?1:1.7)*(.7+.3*n.speed/n.cruise)})}return t}moveWalkers(e,t,n,i){const r=this.layout.crosswalk;if(r&&(this.clock-=e,this.clock<0)){const o=this.walkers.filter(a=>a.crossing===void 0&&!a.watch&&Math.abs(a.x-r.x)<7);this.clock=o.length?16+this.random()*10:1;for(const a of o.slice(0,3))a.crossing=Math.abs(a.z-r.from)<Math.abs(a.z-r.to)?r.to:r.from}this.walkSignal=0,this.walkers.forEach((o,a)=>{var h;o.delay>=0?(o.delay-=e,o.delay<0&&(o.watch=3.5+this.random()*4.5)):!o.watch&&o.crossing===void 0&&Math.abs(o.x-t)<12&&this.random()<e*.035&&(o.watch=3+this.random()*5);let l=o.dir*Math.PI/2,c=o.speed;if(o.watch>0)i>.8&&(o.watch=Math.max(o.watch,2.2)),o.watch=Math.max(0,o.watch-e),c=0,l=Math.atan2(t-o.x,n-o.z);else if(o.crossing!==void 0&&r){const d=(o.seed-.5)*2.2,f=r.x+d-o.x,_=Math.abs(f)<.25,g=o.crossing===r.to?r.from:r.to;_?(l=o.crossing<o.z?Math.PI:0,this.walkSignal=1,Math.abs(o.crossing-o.z)<.3&&(o.lane=o.crossing+(o.crossing<g?-.4:2.2),o.crossing=void 0)):(l=Math.atan2(f,g-o.z),Math.abs(f)<4&&(this.walkSignal=1)),c=o.speed*1.15}else Math.abs(o.lane-o.z)>.05&&(l=Math.atan2(o.dir,K.clamp((o.lane-o.z)*.8,-1,1)));o.pace=K.damp(o.pace,c,5,e);const u=Math.atan2(Math.sin(l-o.turn),Math.cos(l-o.turn));o.turn+=u*(1-Math.exp(-e*6)),o.x+=Math.sin(o.turn)*o.pace*e,o.z+=Math.cos(o.turn)*o.pace*e,Math.abs(o.x)>this.reach&&Math.sign(o.x)===o.dir&&(o.x=-o.dir*this.reach),o.phase+=o.pace*e*4.6,o.cheer=K.damp(o.cheer,o.watch>0&&i>.72&&o.seed>.18?1:0,6,e),this.places[a].set(o.x,o.z,o.turn,.97+o.seed*.1),this.gaits[a].set(o.phase,Math.min(1,o.pace),o.cheer,o.seed),(h=this.contact)==null||h.setMatrixAt(a,this.patch.makeScale(.92,1,.8).setPosition(o.x,.03,o.z))}),this.contact&&(this.contact.instanceMatrix.needsUpdate=!0)}moveTraffic(e){const t=this.layout.crosswalk,n=this.reach+9;for(const i of this.vehicles){let r=99;for(const l of this.vehicles)if(l!==i&&l.dir===i.dir){const c=(l.x-i.x)*i.dir;c>0&&(r=Math.min(r,c-l.half-i.half-1.3))}if(t&&this.walkSignal){const l=(t.x-i.x)*i.dir-i.half-2.6;l>-.6&&(r=Math.min(r,l))}const o=Math.min(i.cruise,Math.sqrt(Math.max(0,r)*5.5)),a=i.speed;i.speed+=K.clamp(o-i.speed,-9*e,2.6*e),i.speed=Math.max(0,i.speed),i.x+=i.speed*i.dir*e,Math.abs(i.x)>n&&Math.sign(i.x)===i.dir&&(i.x=-i.dir*n),i.tilt=K.damp(i.tilt,K.clamp((a-i.speed)/e*.006,-.025,.045),7,e),i.root.position.set(i.x,Math.sin(at.uTime.value*23+i.cruise)*.006*Math.min(1,i.speed),i.lane),i.root.rotation.set(i.tilt,i.dir*Math.PI/2,0,"YXZ")}}fly(){const e=this.birds,t=at.uTime.value;e&&(e.visible=at.uDusk.value<.7&&at.uWet.value<.5,this.flock.value.set((t*3.1+60)%120-60,9.5,-27+Math.sin(t*.13)*4))}}const ff=16773327,Za=2310234,Ro=2898752;function G2(s,e,t,n){s.add(gt([oe(t,0,n),oe(t,6.4,n)],[.12,.065],8),{color:Ro}),s.box(t,.12,n,.44,.24,.44,9275512),s.box(t,6.5,n,1.5,.09,.12,Ro);for(const i of[-.52,0,.52])s.box(t+i,6.62,n+.05,.42,.32,.18,Ro,0,.45),e.box(t+i,6.58,n+.15,.34,.24,.02,16769704,0,.45)}function zc(s,e,t,n,i,r,o,a){const l=Nt(Math.round(t*10+i*7)),c=a==="street"?12168344:12419920,u=a==="street"?9146258:8015667,h=new se(c).multiplyScalar(.84).getHex();for(let d=0;d<r;d++){const f=.42+d*.4,_=n-d*.8;for(const m of[0,1])s.box(t,f,_-.1-m*.21,i,.06,.19,m?h:c);s.box(t,f-.3,_+.18,i,.05,.24,h);const g=Math.floor(i/.66);for(let m=0;m<g;m++){const p=t-i/2+(m+.5)*i/g+(l()-.5)*.2,x=l();x<o?e.push({x:p,y:f-.05,z:_-.12,seated:!0,energy:l()}):x<o+.16&&pf(s,p,f+.03,_-.16,l()*.8-.4,Go[Math.floor(l()*Go.length)])}}for(let d=-i/2+.25;d<=i/2;d+=(i-.5)/Math.max(2,Math.round(i/3))){s.add(gt([oe(t+d,0,n+.1),oe(t+d,.42+(r-1)*.4,n-(r-1)*.8-.2)],.045,6),{color:u});for(let f=0;f<r;f++)s.box(t+d,(.39+f*.4)/2,n-f*.8-.2,.08,.39+f*.4,.08,u)}}const Go=[14240060,3112878,15906365,3108452,8018598,15231278];function pf(s,e,t,n,i,r){const o=ee(e,t,n,1,1,1,-.16,i),a=new se(r).multiplyScalar(.68).getHex();s.add(Kt([{y:0,rx:.19,rz:.11},{y:.04,rx:.205,rz:.125},{y:.3,rx:.195,rz:.115},{y:.42,rx:.155,rz:.09},{y:.47,rx:.09,rz:.05}],12),{color:r,at:o}),s.add(Kt([{y:.05,rx:.145,rz:.06,z:.095},{y:.1,rx:.155,rz:.075,z:.095},{y:.22,rx:.145,rz:.065,z:.095},{y:.25,rx:.12,rz:.03,z:.095}],10),{color:a,at:o}),s.add(gt([oe(-.05,.45,0),oe(0,.54,0),oe(.05,.45,0)],.014,5),{color:a,at:o});for(const l of[-1,1])s.add(gt([oe(l*.09,.42,-.09),oe(l*.13,.26,-.19),oe(l*.12,.05,-.12)],.02,5,.5),{color:a,at:o});s.add(new tn(.022,6,5),{color:ff,at:o.clone().multiply(ee(0,.2,.172))})}function ms(s,e,t,n,i,r,o){const a=Nt(o*13+5);for(let l=0;l<i;l++){const c=(l-(i-1)/2)*.95,u=a()<.6;e.push({x:t+Math.cos(r)*c+(a()-.5)*.3,y:u?-.04:0,z:n-Math.sin(r)*c+(a()-.5)*.4,seated:u,turn:r+(a()-.5)*.7,energy:.25+a()*.75})}o%3===2&&e.push({x:t+Math.cos(r)*(i*.5+.25)+Math.sin(r)*.35,y:0,z:n-Math.sin(r)*(i*.5+.25)+Math.cos(r)*.35,seated:!1,turn:r-.4,who:"puppy"});for(let l=0;l<Math.max(2,i-1);l++)pf(s,t-Math.sin(r)*.85+Math.cos(r)*(l-1)*.52,0,n-Math.cos(r)*.85-Math.sin(r)*(l-1)*.52,r+(a()-.5),Go[(o+l)%Go.length])}function kc(s,e,t,n,i){const r=[15231278,2920355,15906365,14240060,5934922,8018598],o=n*.62;s.add(gt([oe(e-o/2-.2,0,t-.25),oe(e-o/2-.2,.62,t-.25),oe(e+o/2+.2,.62,t-.25),oe(e+o/2+.2,0,t-.25)],.03,6),{color:12174534});for(let a=0;a<n;a++)Mi(s,e-o/2+.31+a*.62,t,1.12+Math.sin(a*2.3)*.08,r[(a+i)%r.length],.12)}function V2(s,e,t,n,i){s.box(t,8.7/2,n-3.4,i,8.7,4.6,16043900);const d=Math.round(i/2.7),f=i/d;for(let _=0;_<3;_++){const g=_*2.9;if(s.box(t,g+2.9-.12,n-.45,i+.3,.24,1.9,16774105),_){s.box(t,g+.95,n+.42,i,.08,.09,3112299);for(let m=0;m<i/.42;m++)s.box(t-i/2+m*.42,g+.52,n+.42,.05,.85,.05,3112299)}for(let m=0;m<=d;m++)s.box(t-i/2+m*f,g+2.9/2,n+.34,.26,2.9,.26,16774105);for(let m=0;m<d;m++){const p=t-i/2+(m+.5)*f;s.box(p,g+1.4,n-1.07,1.75,1.45,.08,16774105),e.box(p,g+1.4,n-1.02,1.55,1.25,.02,(m*7+_*3)%5<2?16768146:11127760);for(const x of[-.39,0,.39])s.box(p+x,g+1.4,n-1,.06,1.25,.04,3112299)}s.box(t,g+.3,n-1.08,i,.6,.06,13870420)}for(let _=0;_<6;_++)s.box(t,8.7+.16+_*.3,n+.5-_*.52,i+.9-_*.1,.12,.66,_%2?11880495:10239017,0,.55);s.box(t,8.7+1.15,n+.7,3.3,2.5,.5,16043900),s.box(t,8.7+2.46,n+.72,3.7,.2,.7,16774105),s.add(new zs(2.5,1.1,4),{color:11880495,at:ee(t,8.7+3.1,n+.7,1,1,.32,0,Math.PI/4)}),s.add(new Ve(.82,.82,.1,28),{color:8015667,at:ee(t,8.7+1.25,n+.98,1,1,1,Math.PI/2)}),s.add(new Ve(.72,.72,.12,28),{color:16775658,at:ee(t,8.7+1.25,n+.99,1,1,1,Math.PI/2)});for(let _=0;_<12;_++)s.box(t+Math.sin(_*Math.PI/6)*.6,8.7+1.25+Math.cos(_*Math.PI/6)*.6,n+1.06,.05,.13,.02,Za,0,0,-_*Math.PI/6);s.box(t-.13,8.7+1.4,n+1.07,.05,.52,.02,Za,0,0,1.05),s.box(t+.09,8.7+1.11,n+1.07,.07,.36,.02,Za,0,0,.62)}function W2(s,e,t,n,i){const r=document.createElement("canvas");r.width=1024,r.height=340,E2(r.getContext("2d"),t);const o=new Fn(r);o.colorSpace=xt,o.anisotropy=8;const a=new Ze(new en(7.8,2.6),new qi({map:o,emissive:16777215,emissiveMap:o,emissiveIntensity:.18}));a.position.set(n,1.72,i+.07),a.receiveShadow=!0;const l=new Nn;l.box(n,1.72,i,8.05,2.85,.1,4928807);for(const c of[-1,1])l.add(gt([oe(n+c*3.5,0,i-.12),oe(n+c*3.5,3.2,i-.12)],.07,7),{color:4928807});s.add(a,l.mesh(Yi({vertexColors:!0}))),A2(r,t).then(c=>{c&&a.parent===s&&(o.needsUpdate=!0)})}function Os(s,e,t,n,i){pn(s,t,n,i),e.push({x:n-.15,y:0,z:i-.95,seated:!1,energy:.2,who:t==="drinkCart"?"barista":"baker"},{x:n+1.75,y:0,z:i+.35,seated:!1,turn:-1.2,energy:.6,who:t==="drinkCart"?"girl":"mum"},{x:n-1.75,y:0,z:i+.45,seated:!1,turn:1.1,energy:.5,who:t==="drinkCart"?"dad":"grandma"})}function ys(s,e,t,n,i){pn(s,"bench",t,n),i.forEach((r,o)=>e.push({x:t-.42+o*.86,y:.42,z:n-.04,seated:!0,energy:.55+o*.3,who:r}))}function Jl(s,e,t,n){pn(s,"picnic",t,n,.12),e.push({x:t-.65,y:0,z:n+.1,seated:!0,turn:.5,who:"mum"},{x:t+.05,y:0,z:n-.42,seated:!0,turn:-.1,who:"girl"},{x:t+.95,y:0,z:n+.35,seated:!1,turn:-.5,who:"puppy"})}function X2(s,e,t,n,i,r){const o=Zl(e,r);o.position.set(t,0,n),o.rotation.y=i,s.add(o)}function Ql(s,e,t,n,i,r,o,a){const l=Nt(r*19+5);let c=t,u=r;for(;c<n-3.4;){const h=Math.min(n-c,4.4+l()*2.2);rf(s,e,c+h/2,i-l()*.4,h,o+Math.floor(l()*(a-o+1)),u,u%2===1),c+=h+.1,u++}}function mf(s,e,t){const n=new Ze(new en(e+170,190),new qi({color:t}));n.rotation.x=-Math.PI/2,n.position.y=-.06,s.add(n)}function q2(s,e,t,n,i,r){const o=Nt(36),a=r.length,l=-r.width/2,c=Math.min(11,a*.36),u=-a*.17,h=a*.31,d=-a*.44;zc(e,n,u,l-9.3,c,3,.62,"park"),mf(s,a,6267716),Ya(e,-a/2-26,l-6.6,a/2+26,l-6.6,2.9),Ya(e,h,l-6.6,h,l-14,2.6),Ya(e,d,l-6.6,d,l-10.4,1.8),r2(e,h,l-10.4,1.55),o2(e,d,l-10.6,1.35),i.push({x:d,y:.4,z:l-10.6,scale:.92,kind:0}),ys(e,n,a*.2,l-4.6,["grandpa","grandma"]),ys(e,n,a*.4,l-4.6,["mum","boy"]),ys(e,n,h-3.6,l-11.6,[]),ys(e,n,h+3.6,l-11.6,["cyclist","dad"]);for(const x of[-a*.4,a*.14,a*.47])Nc(e,t,x,l-4.9);const f=l-13.75;Lu(e,-a/2-24,h-2,f),Lu(e,h+2,a/2+24,f),a2(e,t,h,f),sf(e,l-16.6,4.4,a+110,h),Bo(e,l-20,2,a+110),kc(e,a*.03,l-4.55,5,0),Mi(e,a*.31,l-4.4,.16,15231278),Mi(e,-a*.46,l-4.4,-.3,2920355),Os(e,n,"drinkCart",a*.115,l-9),Os(e,n,"breadCart",a*.52,l-9.2),Jl(e,n,-a*.62,l-9.6),Jl(e,n,a*.115,l-11.9),pn(e,"parasol",-a*.62-1.5,l-10.6);const _=Math.min(34,a*.8),g=a*.06;V2(e,t,g,l-29,_),Ql(e,t,g+_/2+1.5,a/2+30,l-22.2,3,2,4),Ql(e,t,-a/2-30,g-_/2-1.5,l-22.2,6,2,4);const m=x=>Math.abs(x-u)>c/2+1.2&&Math.abs(x-h)>5.2&&Math.abs(x-d)>2.6;for(let x=-a/2-14,M=0;x<a/2+16;x+=3.6,M++){const v=x+o()*1.2;m(v)&&i.push({x:v,z:l-12.2-o()*.5,scale:.78+o()*.24,kind:[0,1,2,0][M%4],warm:o()>.84}),m(v+1.8)&&Ao(e,v+1.8,l-11.9-o()*.6,.85+o()*.35,M)}for(let x=-a/2-10,M=0;x<a/2+11;x+=6.1,M++)Math.abs(x-h)>2.4&&Ao(e,x,l-8.55,.55+o()*.2,M+3);for(let x=-a/2-20;x<a/2+22;x+=6.4)Math.abs(x-g)<_/2+1&&Math.abs(x-g)>3.4&&i.push({x,z:l-22.6-o(),scale:.92+o()*.25,warm:o()>.6});for(const x of[-1,1])for(let M=l-3.6,v=0;M<r.width/2+5;M+=4.6,v++)i.push({x:x*(a/2+8.4+o()*2.6),z:M+o()*1.2,scale:1+o()*.35,kind:[2,0,1][v%3],warm:o()>.8}),Ao(e,x*(a/2+7+o()),M+2.2,.8+o()*.4,v);pr(e,a*.62,l-8.6,1,2),pr(e,-a*.56,l-4.9,.8,5);const p=[7583333,6268262,9224304];for(let x=0;x<9;x++)e.add(new tn(1,20,12),{color:p[x%3],at:ee((x-4)*(a/8+9),-2.4,l-50-o()*12,13+o()*9,7+o()*5,12)});Uc(s,[[-a/2-6,a/2+6,l-4.2,l-2.3],[-a/2-9,u-c/2-.6,l-10.6,l-8.6],[-a/2-8,-a/2-1.6,l,r.width/2+3],[a/2+1.6,a/2+8,l,r.width/2+3],[-a/2,a/2,r.width/2+2,r.width/2+4.2]],1.5)}function Y2(s,e,t,n,i,r){const o=Nt(27),a=r.length,l=-r.width/2,c=a*.02+1.86;mf(s,a,10196367),Bo(e,l-7.2,5.4,a+90),sf(e,l-13.4,6.4,a+90,c),Bo(e,l-18.1,2.7,a+90),zc(e,n,-a*.2,l-4.9,Math.min(9,a*.3),3,.62,"street"),kc(e,a*.02,l-4.6,4,2),Os(e,n,"drinkCart",-a*.45,l-5.4),Os(e,n,"breadCart",a*.53,l-5.5);const u=[],h=l-2.35,d=a/2+3,f=2.3;for(let m=-d;m<d;m+=.34)u.push(m,.25,h,Math.min(d,m+2.05),f,h,m,f,h,Math.min(d,m+2.05),.25,h);const _=new rt;_.setAttribute("position",new De(u,3)),s.add(new Zo(_,new $o({color:14673634,transparent:!0,opacity:.28})));for(let m=-d;m<=d+.1;m+=d/6)e.add(gt([oe(m,0,h),oe(m,f+.12,h)],.045,7),{color:3108452});e.add(gt([oe(-d,f,h),oe(d,f,h)],.038,7),{color:3108452}),Ql(e,t,-a/2-24,a/2+24,l-19.6,1,2,4);for(let m=0;m<9;m++)rf(e,t,(m-4)*(a/9+5.4),l-29,6.4,4+m%3,m+2,!1);const g=[-a*.52,-a*.17,a*.18,a*.53];g.forEach((m,p)=>{e.add(gt([oe(m,0,l-17.3),oe(m,7.4,l-17.3)],[.15,.1],8),{color:7162422}),e.box(m,6.9,l-17.3,1.7,.12,.12,7162422);const x=g[p+1];if(x!==void 0)for(const M of[-.7,0,.7])e.add(gt(Array.from({length:9},(v,w)=>oe(K.lerp(m,x,w/8)+M,7-Math.sin(w/8*Math.PI)*.75,l-17.3)),.014,4),{color:2829104})}),Iu(e,t,c-3.1,l-9.75,1),Iu(e,t,c+3.1,l-17.05,-1);for(const m of[-a*.4,a*.24,a*.48])f2(e,t,m,l-9.6,-1);for(const[m,p]of[a*.12,a*.33,a*.62,-a*.33,-a*.62].entries()){i.push({x:p,y:.24,z:l-8.9,scale:.78+o()*.16,warm:m%2===1,kind:m%2}),e.box(p,.22,l-8.9,1.7,.34,1.3,11449530),e.box(p,.4,l-8.9,1.46,.04,1.06,7031349);for(const x of[-1,1])e.ball(p+x*.45,.46,l-8.75,.28,.22,.28,m%2?3122010:2062924)}ys(e,n,a*.15,l-5.2,["grandpa","boy"]),ys(e,n,a*.4,l-5.2,["mum","girl"]),Mi(e,a*.27,l-4.4,.12,15231278),Mi(e,-a*.36,l-4.7,.2,3831984),pn(e,"parasol",a*.27+1.1,l-5.9),X2(s,"van",-a*.58,l-9.35,Math.PI/2);for(const m of[-1,1])for(let p=l+1,x=0;p<r.width/2+4;p+=6.4,x++){const M=m*(a/2+8.6);i.push({x:M,y:.24,z:p,scale:.86+o()*.2,warm:x%2===0,kind:x%2}),e.box(M,.22,p,1.7,.34,1.7,11449530),e.box(M,.4,p,1.46,.04,1.46,7031349)}Uc(s,[[a*.05,a*.5,l-3.6,l-2.8],[-a*.5,-a*.4,l-3.6,l-2.8]],1.6)}function Fu(s,e,t,n,i){const r=Nt(i*17+3),o=(r()-.5)*1.3,a=Array.from({length:7},(c,u)=>oe(e+o*(u/6)**2,u*.82*n,t));s.add(gt(a,[.24,.17,.15,.14,.13,.12,.1],8),{color:(c,u)=>u.set(Math.floor(c.y*3.6)%2?11041618:9397314)});const l=a[6];for(let c=0;c<11;c++){const u=c*.571+r()*.2,h=(1.9+r()*.5)*n,d=Math.cos(u),f=Math.sin(u),_=[0,.35,.7,1].map(g=>oe(l.x+d*h*g,l.y+.55*Math.sin(g*2.1)*n-g*g*1*n,l.z+f*h*g));s.add(gt(_,[.07,.3,.26,.02],6,.16),{color:(g,m)=>m.set(c%2?5216854:7975766).multiplyScalar(.75+.25*K.smoothstep(g.y,l.y-.8,l.y+.5))})}for(let c=0;c<3;c++)s.ball(l.x+Math.cos(c*2.1)*.16,l.y-.12,l.z+Math.sin(c*2.1)*.16,.12,.13,.12,8015148)}function K2(s,e,t,n,i,r){const o=Nt(52),a=r.length,l=-r.width/2,c=new Qt({uniforms:{time:at.uTime,dusk:at.uDusk},vertexShader:`
      varying vec2 waterWorld;
      void main() {
        vec4 world=modelMatrix*vec4(position,1.0);
        waterWorld=world.xz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:`
      varying vec2 waterWorld;
      uniform float time,dusk;
      void main() {
        float ripples=sin(waterWorld.y*5.0+0.9*sin(waterWorld.x*0.9+time*0.6)-time*1.8);
        float broken=sin(waterWorld.x*1.7+waterWorld.y*2.4+time*0.7)*0.5+0.5;
        float crest=smoothstep(0.80,0.97,ripples)*smoothstep(0.35,0.75,broken);
        float sunOffset=waterWorld.x-11.0-2.0*sin(waterWorld.y*0.35);
        float path=exp(-0.012*sunOffset*sunOffset);
        float depth=smoothstep(-20.0,-75.0,waterWorld.y);
        vec3 day=mix(vec3(0.05,0.36,0.40),vec3(0.10,0.27,0.40),depth);
        day=mix(day,vec3(0.98,0.52,0.27),path*(0.35+0.65*crest));
        day+=vec3(0.34,0.40,0.36)*crest*0.55;
        vec3 night=vec3(0.015,0.052,0.09)+vec3(0.05,0.08,0.13)*crest;
        gl_FragColor=vec4(mix(day,night,dusk),1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),u=new Ze(new en(a+190,200),c);u.rotation.x=-Math.PI/2,u.position.set(0,-.9,0),s.add(u);const h=l-15;e.box(0,-.45,h+.1,a+40,.9,.4,10122832);for(let m=-a/2-19;m<a/2+20;m+=2.6)e.add(gt([oe(m,-.9,h+.2),oe(m,1.05,h+.2)],.075,7),{color:15984328}),e.ball(m,1.1,h+.2,.11,.09,.11,3116968);for(const m of[.55,.92])e.add(gt([oe(-a/2-19,m,h+.2),oe(a/2+19,m,h+.2)],.035,6),{color:15984328});Bo(e,l-9.4,2.6,a+38),zc(e,n,-a*.18,l-6.6,Math.min(10,a*.32),3,.62,"waterfront"),kc(e,a*.02,l-5,4,1),Os(e,n,"drinkCart",a*.52,l-6.6),Os(e,n,"breadCart",-a*.47,l-6.6);for(const[m,p]of[a*.13,a*.27,a*.41].entries())if(pn(e,"parasol",p,l-7.3,0,[3112900,14833483,2792596][m]),m===1)Jl(e,n,p,l-6.1);else for(const x of[-1,1])pn(e,"campChair",p+x*.75,l-6.6,-x*.12,x<0?3108277:14836794),n.push({x:p+x*.75,y:.4,z:l-6.62,seated:!0,who:["dad","grandma","cyclist","grandpa"][m+(x>0?1:0)]});for(let m=-a/2-7,p=0;m<a/2+9;m+=5.6,p++)Math.abs(m+a*.16)>a*.21+1&&Fu(e,m+o(),l-11.9-o()*.8,.95+o()*.3,p);for(const m of[-1,1])for(let p=0;p<3;p++)Fu(e,m*(a/2+8+o()*2),l+2+p*r.width*.36,1+o()*.25,p+20+m);for(const m of[-a*.4,a*.05,a*.47])Nc(e,t,m,l-4.3);for(let m=-a/2-15,p=0;m<a/2+16;m+=4.7,p++)Ao(e,m,h+1.15,.62+o()*.2,p);for(const m of[-1,1])pr(e,m*(a/2+6.6),l-4.6,1.1,m+4),pr(e,m*(a/2+7.4),l+r.width*.52,.9,m+8);Mi(e,a*.2,l-4.3,.2,2920355);for(const[m,p]of[-a*.44,-a*.05,a*.17,a*.46].entries()){const x=h-9-m%2*9-o()*3,M=[14833483,16773327,3116968,15906365][m];e.add(Kt([{y:0,rx:.95,rz:.28},{y:.28,rx:1.5,rz:.5},{y:.55,rx:1.75,rz:.58}],16),{color:M,at:ee(p,-1,x,1.3)}),e.box(p,-.22,x,3.6,.1,1,12157776),e.add(gt([oe(p,-.3,x),oe(p,5,x)],.05,6),{color:9067834});const v=new rt;v.setAttribute("position",new De([.12,.35,0,.12,4.9,0,2.2,.45,.35,-.12,.45,0,-1.6,.45,.25,-.12,4.1,0],3)),v.setAttribute("normal",new De(Array(6).fill([0,.2,1]).flat(),3)),e.add(v,{color:m%2?16766362:16775920,at:ee(p,0,x)});const w=v.clone();w.setIndex([0,2,1,3,5,4]),e.add(w,{color:m%2?16766362:16775920,at:ee(p,0,x)})}const d=a*.33,f=h-27,_=Ka(e,d,f,11,7,2,4,-1.2);Ka(e,-a*.42,h-31,14,8,3,7,-1.2);for(const[m,p,x,M,v]of[[-a/2-22,h-10,12,3,2],[a/2+23,h-13,13,3,9],[-a*.06,h-44,9,2,12]]){const w=Ka(e,m,p,x,x*.62,M,v,-1.2);i.push({x:w.x,y:w.y-.2,z:w.z,scale:1,kind:3});for(const b of[-1,1])i.push({x:m+b*x*.4,y:.35,z:p+x*.1,scale:.85,kind:b<0?3:4,warm:b>0})}for(const[m,p]of[[-a*.42-5.4,3],[-a*.42+5.6,4],[d-4.4,3],[d+4.6,2]])i.push({x:m,y:.35,z:(m<0?h-31:f)+.8,scale:.85,kind:p,warm:p===4});for(let m=0;m<7;m++)pr(e,-a/2-8+m*(a+16)/6,h-1.4-o(),.9+o()*.5,m+20,-.95);for(let m=0;m<8;m++)e.add(Kt([{y:m*.95,rx:1.15-m*.07,rz:1.15-m*.07},{y:(m+1)*.95,rx:1.08-m*.07,rz:1.08-m*.07}],16),{color:m%2?14176319:ff,at:ee(_.x,_.y,_.z)});e.add(new Ve(.95,.95,.14,16),{color:Ro,at:ee(_.x,_.y+7.7,_.z)}),t.add(new Ve(.42,.42,.8,10),{color:16767114,at:ee(_.x,_.y+8.15,_.z)}),e.add(new zs(.72,.7,14),{color:14176319,at:ee(_.x,_.y+8.9,_.z)});for(let m=0;m<6;m++)e.add(new tn(1,18,10),{color:[7176096,8753322,6256022][m%3],at:ee((m-2.5)*24,-2,-r.width/2-88-o()*8,20,7+o()*6,8)});const g=new Ze(new Xi(4.2,48),new Rt({color:16766623,fog:!1,toneMapped:!1,transparent:!0,depthWrite:!1}));return g.position.set(11,8.5,h-74),g.renderOrder=-5,s.add(g),Uc(s,[[-a/2,a/2,l-3.4,l-2.8]],1.2),g}function*j2(s,e,t,n){const i=new Nn,r=new Nn,o=[],a=[],l=[],c=[],u=-e.width/2,h=e.length;let d;t==="park"?q2(s,i,r,o,l,e):t==="street"?Y2(s,i,r,o,l,e):d=K2(s,i,r,o,l,e),yield,ms(i,a,-h*.34,u-2.75,4,0,1),ms(i,a,h*.2,u-2.85,3,0,2),h>30&&ms(i,a,-h*.04,u-2.8,3,0,5);for(const p of[-1,1])ms(i,a,p*(h/2+3.4),u+e.width*.16,n?4:3,-p*Math.PI/2,3+p),ms(i,a,p*(h/2+3.9),u+e.width*.3,3,-p*Math.PI/2,8+p),h>30&&ms(i,a,p*(h/2+3.6),u+e.width*.78,4,-p*Math.PI/2,12+p);const f=Nt(19);for(const p of[-1,1])c.push({x:(t==="park"?-h*.17:-h*.19)+p*1.4,y:2.5,z:u-(t==="street"?6.9:t==="park"?11.3:8.6),color:p<0?3112900:15886891,size:.85});Pv(s,c),Du(s,l),yield,t==="street"&&W2(s,e,t,h*.26,u-2.75);for(const p of[-h*.42,h*.37])G2(i,r,p,u-3.98);O2(s,h*.06,u-3.3),B2(i,-h*.1,u-3.2),yield,s.add(i.mesh(Yi({vertexColors:!0}))),yield;const _=new Rt({vertexColors:!0});r.build().index.count&&s.add(r.mesh(_,!1));const g=new yt,m=[];for(let p=-h/2-14;p<h/2+16;p+=4.4)m.push({x:p+f()*1.5,z:e.width/2+17+f()*4,scale:1.2+f()*.5,warm:f()>.7});return Du(g,m),g.visible=!1,s.add(g),{nearSide:g,*spectators(p){yield*Au(p,n?o:o.filter((x,M)=>M%5!==0),!1),yield*Au(p,a,n,!1)},*traffic(p){const x=new H2(e,t,n);yield*x.build(),p.add(x.group),this.life=x},setDusk(p){_.color.setScalar(K.lerp(.62,1.25,p)),d&&(d.material.opacity=1-K.smoothstep(p,.26,.78),d.visible=d.material.opacity>.01)}}}class $2{constructor(){F(this,"lens",new Yt(40,1,.1,250));F(this,"mode","steady");F(this,"centre",new ie);F(this,"drift",new ie);F(this,"lastBall",new ie);F(this,"anchor",new L);F(this,"offset",new L);F(this,"look",new L);F(this,"previousAnchor",new L);F(this,"composition",new ie);F(this,"flight",0);F(this,"initialized",!1);F(this,"action",0);F(this,"aerial",0);F(this,"time",0);F(this,"focus",new L);F(this,"frame",{left:0,right:1,top:0,bottom:1})}resize(e,t){this.lens.aspect=e/Math.max(1,t),this.lens.fov=this.lens.aspect<1?44:36,this.lens.updateProjectionMatrix()}reset(){this.initialized=!1,this.action=0,this.aerial=0,this.flight=0,this.composition.set(0,0)}accent(){this.action=1}photograph(e,t){this.time+=t;const{left:n,right:i,top:r,bottom:o}=this.frame,a=Ln[e.format].count,l=a<5&&this.lens.aspect>1?.95:0,c=(a>5?Math.ceil(a/2):a)*1.12+.35+l,u=Math.tan(K.degToRad(this.lens.fov/2)),h=u*this.lens.aspect,d=Math.max(4.4,c/(2*h*(i-n)),2.3/(2*u*(o-r))),f=(n+i-1)*h*d-l/2,_=(1-r-o)*u*d,g=Math.sin(this.time*.22)*.09;this.focus.set(-f,1.02-_,1.6),this.lens.position.set(-f+Math.sin(g)*d,1.75-_*.35,1.6+Math.cos(g)*d),this.lens.lookAt(this.focus),this.initialized=!1}updateReplay(e,t){const{ball:n}=e,i=Ln[e.format],r=t.team===0?1:-1,o=this.lens.aspect<.85,a=r*i.length*.5,l=K.smoothstep(t.progress,.15,.9),c=o?1.35:1;this.initialized=!1;const u=Math.max(.75,n.y*.72);if(t.angle==="tv")this.lens.position.set(n.x*.72+r*2,7.2*c,Math.max(n.z+11,i.width*.5+3)*c),this.focus.set(n.x+r*1.4,.6,n.z*.7);else if(t.angle==="goal")this.lens.position.set(a+r*2.75,1.75,K.clamp(-n.z*.25,-2.4,2.4)),this.focus.set(K.lerp(a-r*4.5,n.x,.35),u+.35,n.z*.6);else if(t.angle==="ball"){const h=a-n.x,d=-n.z,f=Math.max(2.5,Math.hypot(h,d)),_=5.4*c,g=Math.abs(h)<.6?r:h/f;this.lens.position.set(n.x-g*_,Math.max(1.5,n.y+1.25),n.z-d/f*_+1.5),this.focus.set(n.x+g*2.2,u+.25,n.z+d/f*2.2)}else if(t.angle==="free"){const{yaw:h,pitch:d,zoom:f}=t.orbit;this.focus.set(n.x,u+.2,n.z),this.lens.position.set(n.x+Math.sin(h)*Math.cos(d)*f,Math.max(.4,u+Math.sin(d)*f),n.z+Math.cos(h)*Math.cos(d)*f)}else{const h=9.2*c,d=K.lerp(-.52,.69,l)*r,f=K.smoothstep(t.progress,.53,.96)*.32,_=K.lerp(n.x,a,f),g=K.lerp(n.z,0,f);this.lens.position.set(_+h*d,3.25+l*.9,g+h),this.focus.set(_,Math.max(.88,n.y*.72),g)}this.focus.y-=this.lens.position.distanceTo(this.focus)*.075,this.lens.lookAt(this.focus)}hold(e,t){const{ball:n}=e,i=Ln[e.format],r=this.mode==="wide",o=this.lens.aspect<.85,a=Math.tan(K.degToRad(this.lens.fov/2)),l=a*this.lens.aspect,c=r?Math.min((i.length/2+1.5)/l+i.width*.36,o?36:64):i.zoom*(o?1.85:1.42),u=r?.6:.44,h=Math.sqrt(1-u*u),d=Math.asin(u),f=K.degToRad(this.lens.fov/2),_=c*(h-u/Math.tan(d+f)),g=c*Math.min(1.07,u/Math.tan(Math.max(.05,d-f))-h),m=E=>l*(c-(E-this.centre.y)*h),p=!this.initialized||Math.hypot(n.x-this.lastBall.x,n.z-this.lastBall.y)>3;this.lastBall.set(n.x,n.z);const x=(E,C,S,y,R,N,I)=>{const U=C+Ti(S*.1,-1.4,1.4),H=Math.min(N,(N+I)/2),V=Math.max(I,(N+I)/2);if(p)this.centre[E]=Ti(U,H,V),this.drift[E]=0;else{const k=Ti(Ti(this.centre[E],U-y[1],U+y[0]),H,V),te=2/(r?.8:.55),le=te*t,pe=1/(1+le+.48*le*le+.235*le*le*le),Pe=this.centre[E]-k,He=(this.drift[E]+te*Pe)*t;this.drift[E]=(this.drift[E]-te*He)*pe,this.centre[E]=k+(Pe+He)*pe}const Z=Ti(this.centre[E],C-R[1],C+R[0]);Z!==this.centre[E]&&(this.centre[E]=Z,this.drift[E]=S)},M=i.width/2+1;x("y",n.z,n.vz,[g*.4,_*.45],[g*.8,_*.84],-M+g*.75,M-_*.88);const v=m(n.z)*.86,w=m(this.centre.y),b=i.length/2+1.5-w*.92;x("x",n.x,n.vx,[w*.38,w*.38],[v,v],-b,b),this.initialized=!0,this.focus.set(this.centre.x,.9,this.centre.y),this.lens.position.set(this.centre.x,.9+c*u,this.centre.y+c*h),this.lens.lookAt(this.focus)}setMode(e){e!==this.mode&&(this.mode=e,this.reset())}update(e,t,n,i,r=!1){if(r)return this.photograph(e,n);if(this.mode==="steady"||this.mode==="wide")return this.hold(e,n);const o=Ln[e.format],{ball:a}=e,l=e.players[t],c=this.lens.aspect<.85;this.time+=n,this.action=Math.max(0,this.action-n*1.5);const u=e.players.find(Z=>Z.move==="bicycle"&&Math.hypot(Z.x-a.x,Z.z-a.z)<3),h=!!u;this.aerial=K.damp(this.aerial,h?1:0,h?19:5,n);const d=Math.hypot(a.vx,a.vz),f=a.owner===null&&!r,_=f?K.smoothstep(d,4,19):0;this.flight=K.damp(this.flight,_,f?12:5,n);const g=this.mode==="close"?1:.67+this.action*.33,m=o.zoom*(c?1.2:1.11),p=K.lerp(m,(c?11:10.1)+.13*(o.zoom-13),g),x=K.lerp(p+this.flight*(c?1.3:1),c?8:6.7,this.aerial),M=a.owner===null?void 0:e.players[a.owner],v=h?u:M??l,w=(h?.45:f?.069:.15)*(1-this.flight*.65),b=K.lerp(.09,.16,this.flight)*(1-this.aerial),E=c?1.02:2.3,C=c?1.42:2.4,S=Ti((((v==null?void 0:v.x)??a.x)-a.x)*w+a.vx*b,-E,E),y=Ti((((v==null?void 0:v.z)??a.z)-a.z)*w+a.vz*b,-C,C);this.composition.x=K.damp(this.composition.x,S,f?13:7,n),this.composition.y=K.damp(this.composition.y,y,f?13:7,n);const R=a.x+this.composition.x,N=a.z+this.composition.y,I=K.lerp(1.72,Math.max(1.32,a.y*.8),Math.max(g,this.flight*.44)),U=1-Math.exp(-n*((c?14:9)+this.flight*3));if(this.look.set(r&&!c?R-2.7:R,r?1.2:I,N),r)this.offset.set(-x*.53,x*.4,x*.95);else{const Z=K.lerp(.51-.12*g,.17,this.aerial);this.offset.set(this.mode==="close"?-x*.1*(1-this.aerial):0,x*Z,x)}this.initialized||(this.anchor.copy(this.look),this.lens.position.copy(this.anchor).add(this.offset),this.initialized=!0),this.previousAnchor.copy(this.anchor);const H=this.anchor.distanceTo(this.look),V=c&&H>1.8?1-1.8/H:0;this.anchor.lerp(this.look,Math.max(U,V)),this.lens.position.add(this.previousAnchor.subVectors(this.anchor,this.previousAnchor)),this.offset.add(this.anchor),this.lens.position.lerp(this.offset,1-Math.exp(-n*(h?21:8))),this.look.copy(this.anchor),this.look.x+=Math.sin(this.time*57)*i*.23,this.look.y+=Math.cos(this.time*74)*i*.22,this.lens.lookAt(this.look),this.focus.copy(this.look)}}const Z2=.4,J2=.52,Ou=`
  #include <common>
  #include <skinning_pars_vertex>
  uniform float age;
  varying vec3 vNormalView,vEye;
  void main() {
    #include <beginnormal_vertex>
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <defaultnormal_vertex>
    vec3 transformed=position+normal*(0.004+0.030*age);
    #include <skinning_vertex>
    #include <project_vertex>
    // Sits half a metre further back, so the runner always covers the newest copy.
    vec4 behind=projectionMatrix*(mvPosition-vec4(0.0,0.0,0.55,0.0));
    gl_Position.z=behind.z/behind.w*gl_Position.w;
    vNormalView=normalize(transformedNormal);
    vEye=-mvPosition.xyz;
  }`,Q2=`
  uniform float age;
  uniform vec3 tint;
  varying vec3 vNormalView,vEye;
  void main() {
    // Strong in the middle and gone at the rim, so the figure looks out of focus.
    float facing=clamp(dot(normalize(vNormalView),normalize(vEye)),0.0,1.0);
    float body=smoothstep(0.05,0.85+0.15*age,facing);
    gl_FragColor=vec4(mix(tint,vec3(1.0),0.16*body),body*0.88*pow(1.0-age,1.15));
    #include <colorspace_fragment>
  }`;class ey{constructor(e){F(this,"group",new yt);F(this,"pool",[]);F(this,"next",0);F(this,"last",new Map);F(this,"maskLook",new Qt({vertexShader:Ou,fragmentShader:"void main() { gl_FragColor=vec4(0.0); }",uniforms:{age:{value:0}},colorWrite:!1,transparent:!0}));this.size=e}make(e){const t=new Er(e.mesh.skeleton.bones,e.mesh.skeleton.boneInverses);t.computeBoneTexture(),t.update=()=>{};const n=new Qt({vertexShader:Ou,fragmentShader:Q2,uniforms:{age:{value:0},tint:{value:new se}},transparent:!0,depthWrite:!1}),i=new Ce,r=(o,a)=>{const l=new pc(e.mesh.geometry,o);return l.bind(t,i),l.frustumCulled=!1,l.renderOrder=5+this.pool.length*.02+a,this.group.add(l),l};return{mask:r(this.maskLook,0),body:r(n,.01),look:n,skeleton:t,age:1}}prepare(e){const t=this.make(e);t.body.visible=t.mask.visible=!1,this.pool.push(t)}follow(e,t,n){if(!t||e.modelled){this.last.delete(e);return}const i=e.root.position,r=this.last.get(e);if(r&&r.distanceTo(i)<J2)return;this.last.set(e,(r??new L).copy(i));const o=this.pool.length<this.size?this.pool[this.pool.push(this.make(e))-1]:this.pool[this.next++%this.size],a=e.mesh.skeleton;e.root.updateMatrixWorld(!0),a.update(),o.skeleton.boneMatrices.set(a.boneMatrices),o.skeleton.boneTexture.needsUpdate=!0;for(const l of[o.body,o.mask])l.geometry=e.mesh.geometry,l.visible=!0;o.look.uniforms.tint.value.set(n),o.age=0}update(e){for(const t of this.pool)t.age>=1||(t.age=Math.min(1,t.age+e/Z2),t.look.uniforms.age.value=t.age,t.body.visible=t.mask.visible=t.age<1)}clear(){this.last.clear();for(const e of this.pool)e.age=1,e.body.visible=e.mask.visible=!1}dispose(){for(const e of this.pool)e.skeleton.dispose(),e.look.dispose();this.maskLook.dispose(),this.pool.length=0,this.group.clear(),this.last.clear()}}const gf=[{jersey:4032656,shorts:2833756,trim:12579042},{jersey:14377529,shorts:8010548,trim:16765594}],ty=15118396,Ms={jersey:16117211,ink:2303272},go=1024,Bu=512,_o=2,zu=new Map,$t=s=>`#${s.getHexString()}`,ku=.42;function ny(s){const e=JSON.stringify(s),t=zu.get(e);if(t)return t;const n=document.createElement("canvas");n.width=1024,n.height=640;const i=n.getContext("2d");i.setTransform(_o,0,0,_o,-256*_o,-112*_o);const r=new se(s.skin),o=r.clone().multiply(new se(14853526)),a=r.clone().lerp(new se(15749182),.3),l=new se(s.hair).multiplyScalar(.62);i.fillStyle=$t(r),i.fillRect(0,0,go,Bu);const c=i.createLinearGradient(0,150,0,222);c.addColorStop(0,`${$t(o)}70`),c.addColorStop(1,`${$t(o)}00`),i.fillStyle=c,i.fillRect(0,0,go,222),i.lineCap=i.lineJoin="round";const u=go/2,h=279,d=s.brow==="fierce",f=s.brow==="keen",_=(w,b,E,C,S="ff",y=1)=>{i.save(),i.translate(w,b),i.scale(1,y);const R=i.createRadialGradient(0,0,0,0,0,E);R.addColorStop(0,`${$t(C)}${S}`),R.addColorStop(1,`${$t(C)}00`),i.fillStyle=R,i.fillRect(-E,-E,E*2,E*2),i.restore()};for(const w of[-1,1]){_(u+w*98,328,58,a,"86"),_(u+w*(ku*163-6),h-14,44,o,"8a",.72),i.save(),i.translate(u+w*ku*163,h),i.scale(w*1.12,.91);const b=d?.74:1,E="#2a1a1c",C=()=>{i.moveTo(-32,9),i.bezierCurveTo(-26,-24*b,-8,-33*b,6,-31*b),i.bezierCurveTo(22,-29*b,31,-14*b,33,1)},S=()=>{i.beginPath(),C(),i.bezierCurveTo(29,20,14,27,0,27),i.bezierCurveTo(-15,27,-27,20,-32,9),i.closePath()};i.save(),S(),i.clip(),i.fillStyle="#fffdfa",i.fillRect(-40,-40,80,80);const y=new se(s.iris),R=(H,V,Z,k,te)=>{i.fillStyle=te,i.beginPath(),i.ellipse(H,V,Z,k,0,0,6.3),i.fill()};R(-2,-1,21.5,25,$t(y.clone().multiplyScalar(.16)));const N=i.createLinearGradient(0,-20,0,22);N.addColorStop(0,$t(y.clone().multiplyScalar(.18))),N.addColorStop(.62,$t(y.clone().multiplyScalar(.46))),N.addColorStop(1,$t(y.clone().multiplyScalar(1.1))),R(-2,-1,19.2,22.6,N),R(-2,-2,11.5,14,"#130c0e"),R(-2-w*6.5,-10,5.2,6.2,"#fff"),R(-2+w*7,9,3,2.6,"rgba(255,255,255,.35)");const I=i.createLinearGradient(0,-32*b,0,-32*b+17);if(I.addColorStop(0,"rgba(60,35,50,.55)"),I.addColorStop(1,"rgba(60,35,50,0)"),i.fillStyle=I,i.fillRect(-40,-40,80,60),i.restore(),i.strokeStyle=E,i.lineWidth=s.lashes?6.2:5,i.beginPath(),C(),i.stroke(),i.strokeStyle=$t(o.clone().multiplyScalar(.78)),i.lineWidth=1.6,i.beginPath(),i.moveTo(-28,15),i.bezierCurveTo(-18,28,18,30,31,9),i.stroke(),i.lineWidth=2.4,i.beginPath(),i.moveTo(-22,-27*b),i.bezierCurveTo(-6,-42*b,20,-41*b,33,-19*b),i.stroke(),s.lashes){i.strokeStyle=E,i.lineWidth=4;for(const[H,V,Z,k]of[[30,-7,41,-15]])i.beginPath(),i.moveTo(H,V),i.lineTo(Z,k),i.stroke()}i.translate(0,d?-43:-59),i.rotate(d?-.34:f?-.07:.03);const U=s.lashes?d?1.35:1.25:d?1.55:1.75;if(i.fillStyle=$t(l),i.beginPath(),i.moveTo(-36,6*U),i.quadraticCurveTo(-37,-4*U,-26,-7*U),i.quadraticCurveTo(12,-15*U,42,6),i.quadraticCurveTo(10,-3*U,-26,6*U),i.closePath(),i.fill(),i.restore(),s.freckles){i.fillStyle=$t(o.clone().lerp(new se(13134143),.4));for(const[H,V]of[[52,318],[66,325],[82,315],[60,337],[95,328],[78,338]])i.beginPath(),i.arc(u+w*H,V,2.6,0,6.3),i.fill()}}_(u,342,34,o,"70",.4);for(const w of[-1,1])_(u+w*9,333,7,o.clone().multiplyScalar(.7),"30",.55);const g=367,m=$t(o.clone().multiplyScalar(.46)),p=r.clone().lerp(new se(13124412),.34);_(u,g+(s.mood==="open"?37:s.mood==="teeth"?27:12),s.mood==="frown"?26:36,p,"b0",.26);const x=(w,b)=>{i.beginPath(),i.moveTo(u-w,g-14),i.quadraticCurveTo(u,g-3,u+w,g-14),i.bezierCurveTo(u+w*.92,g+b*.62,u+w*.45,g+b,u,g+b),i.bezierCurveTo(u-w*.45,g+b,u-w*.92,g+b*.62,u-w,g-14),i.closePath()},M=w=>{i.strokeStyle=m,i.lineWidth=3;for(const b of[-1,1])i.beginPath(),i.moveTo(u+b*(w-3),g-10),i.quadraticCurveTo(u+b*(w+4),g-13,u+b*(w+5),g-19),i.stroke()};if(_(u,g+(s.mood==="open"?36:24),40,o,"2c",.36),s.mood==="teeth")i.save(),x(56,23),i.fillStyle="#fffdf6",i.fill(),i.clip(),i.fillStyle="rgba(120,70,60,.28)",i.fillRect(u-66,g-20,132,9),i.restore(),x(56,23),i.strokeStyle=m,i.lineWidth=3,i.stroke(),M(56);else if(s.mood==="open")i.save(),x(56,34),i.fillStyle="#6d1f28",i.fill(),i.clip(),i.fillStyle="#e8705f",i.beginPath(),i.ellipse(u,g+34,32,15,0,0,6.3),i.fill(),i.fillStyle="#fffdf6",i.beginPath(),i.moveTo(u-54,g-18),i.lineTo(u+54,g-18),i.quadraticCurveTo(u+42,g+3,u,g+7),i.quadraticCurveTo(u-42,g+3,u-54,g-18),i.fill(),i.restore(),x(56,34),i.strokeStyle=m,i.lineWidth=3,i.stroke(),M(56);else{const w=s.mood==="frown",b=w?38:54;i.strokeStyle=m,i.lineWidth=4,i.beginPath(),i.moveTo(u-b,g+(w?1:-9)),i.quadraticCurveTo(u,g+(w?-3:9),u+b,g+(w?1:-9)),i.stroke(),w||M(b)}if(s.plaster){i.save(),i.translate(u+112,334),i.rotate(.55),i.shadowColor="rgba(70,30,20,.45)",i.shadowBlur=5,i.shadowOffsetY=2,i.fillStyle="#e9b985",i.beginPath(),i.roundRect(-25,-10,50,20,9),i.fill(),i.shadowColor="transparent",i.strokeStyle="#c98f5e",i.lineWidth=1.6,i.stroke(),i.fillStyle="#d79f6d",i.fillRect(-9,-9,18,18),i.fillStyle="#b97f52";for(const w of[-18,-14,14,18])for(const b of[-3,3])i.beginPath(),i.arc(w,b,1.1,0,6.3),i.fill();i.restore()}if(s.scratch){i.strokeStyle=$t(o.clone().multiplyScalar(.62)),i.lineWidth=2.6;for(const w of[320,332])i.beginPath(),i.moveTo(u-118,w+11),i.lineTo(u-86,w),i.stroke()}const v=new Fn(n);return v.colorSpace=xt,v.anisotropy=8,v.repeat.set(go/512,Bu/320),v.offset.set(-256/512,-80/320),zu.set(e,v),v}const Ne={hips:0,chest:1,head:2,tail:3,legL:4,shinL:5,footL:6,armL:7,foreL:8,legR:9,shinR:10,footR:11,armR:12,foreR:13},Zt={hips:.95,chest:.13,neck:.375,tailY:.3,tailZ:-.12,legX:.102,legY:-.035,knee:-.415,ankle:-.395,armX:.172,armY:.2,elbow:-.245},Ja={y:-.096,heel:-.112,toe:.238},iy=["#145951","#9d3f32","#87541d"],Qa=new Map;function sy(s,e,t,n,i,r,o){const a=u=>{s.save(),s.beginPath(),s.ellipse(t+i/2,n+r/2,i/2,r/2,0,0,Math.PI*2),s.clip(),u(),s.restore()};a(()=>{s.fillStyle="#fff0cb",s.fillRect(t,n,i,r),s.fillStyle=iy[e],s.font=`900 ${r*.66}px sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(["T","O","★"][e],t+i/2,n+r*.54)});const l=xs("kitBadges");if(!l)return;let c=Qa.get(l);if(!c){const u=new Image;u.crossOrigin="anonymous",u.src=l,c=u.decode().then(()=>u),Qa.set(l,c)}c.then(u=>{const h=u.width/3;a(()=>s.drawImage(u,e*h,(u.height-h)/2,h,h,t,n,i,r)),o()}).catch(()=>Qa.delete(l))}const $n=512,_f=256,wn=192,Vo=2;function xf(s,e){const n=s.image.getContext("2d"),i=(a,l=1)=>`#${new se(a).multiplyScalar(l).getHexString()}`,r=i(e.base),o=i(e.trim);if(n.setTransform(Vo,0,0,Vo,0,0),n.globalAlpha=1,n.fillStyle=r,n.fillRect(0,0,$n,_f),e.pattern==="referee"){n.fillStyle=i(e.dark);for(let a=8;a<$n;a+=32)n.fillRect(a,0,15,wn);for(let a=0;a<256;a+=26)n.fillRect(a,wn,12,64)}else{const a=i(e.base,.8),l="#f8e8d4",c=(u,h,d)=>{n.fillStyle=d,n.fillRect(0,wn+u,256,h)};if(e.pattern==="stripe")n.fillStyle=l,n.fillRect(0,72,$n,26),n.fillStyle=r,n.fillRect(0,82,$n,5);else if(e.pattern==="keeper"){n.fillStyle=o;for(const u of[0,256,512])n.beginPath(),n.moveTo(u-74,7),n.lineTo(u+74,7),n.bezierCurveTo(u+74,30,u+58,52,u+30,72),n.lineTo(u-30,72),n.bezierCurveTo(u-58,52,u-74,30,u-74,7),n.fill();e.trim===3099764&&(n.fillStyle=o,n.beginPath(),n.moveTo(148,0),n.lineTo(204,9),n.lineTo(564,9),n.lineTo(620,0),n.fill(),n.beginPath(),n.moveTo(-90,0),n.lineTo(108,0),n.lineTo(52,9),n.lineTo(-90,9),n.fill()),c(0,14,o),c(56,8,o),n.fillStyle="rgba(20,24,34,.75)",n.fillRect(150,168,30,9)}else if(e.pattern==="raglan"){n.fillStyle=l;for(const u of[0,256,512])n.beginPath(),n.moveTo(u-88,0),n.lineTo(u+88,0),n.quadraticCurveTo(u+50,20,u+28,70),n.lineTo(u-28,70),n.quadraticCurveTo(u-50,20,u-88,0),n.fill();c(0,64,l)}else if(e.pattern==="vest"){c(0,64,l),c(48,3,"#d9cfba"),n.fillStyle=l,n.beginPath(),n.moveTo(96,0),n.lineTo(160,0),n.lineTo(128,35),n.fill(),n.strokeStyle=a,n.lineWidth=5,n.lineWidth=2,n.beginPath(),n.moveTo(95,0),n.lineTo(128,37),n.lineTo(161,0),n.stroke(),n.strokeStyle=l,n.lineWidth=3.5,n.beginPath(),n.moveTo(86,0),n.lineTo(128,47),n.lineTo(170,0),n.stroke(),n.strokeStyle=a,n.lineWidth=5;for(const u of[0,256,512])n.beginPath(),n.moveTo(u-24,4),n.quadraticCurveTo(u-20,40,u-14,62),n.moveTo(u+24,4),n.quadraticCurveTo(u+20,40,u+14,62),n.stroke();n.fillStyle=a,n.fillRect(0,wn-15,$n,3)}n.fillStyle=a,n.fillRect(0,wn-5,$n,1.5),e.pattern==="ringer"||e.pattern==="stripe"?c(54,10,l):e.pattern==="plain"&&c(52,3,a),e.front&&(n.fillStyle=l,n.fillRect(0,wn-9,$n,9))}if(e.pattern!=="referee"){const a=l=>{n.lineCap="butt",n.strokeStyle="rgba(16,24,38,.20)",n.lineWidth=1.1,n.setLineDash([]),n.beginPath(),l(),n.stroke()};a(()=>{n.moveTo(0,wn-12),n.lineTo($n,wn-12)}),a(()=>{n.moveTo(0,wn+45),n.lineTo(256,wn+45)});for(const l of[1,256,511])a(()=>{n.moveTo(l,60),n.lineTo(l,wn-12)})}if(e.number!==void 0){const a=String(e.number),l=(c,u,h)=>{n.save(),n.translate(c,u),n.scale(1.12,1),n.font=`900 ${h}px "Arial Black", Arial, sans-serif`,n.rotate(-.05),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=h*.17,n.strokeStyle=i(e.dark),n.fillStyle="#fff8e6",h>50&&n.strokeText(a,0,0,h*1.5),n.fillText(a,0,0,h*1.5),n.restore()};l(384,88,74),e.front&&l(103,64,35)}e.badge!==void 0&&sy(n,e.badge,148,e.pattern==="keeper"?33:44,e.pattern==="keeper"?23:27,e.pattern==="keeper"?28:32,()=>{s.needsUpdate=!0}),s.needsUpdate=!0}function ry(s){const e=document.createElement("canvas");e.width=$n*Vo,e.height=_f*Vo;const t=new Fn(e);return t.colorSpace=xt,t.anisotropy=8,xf(t,s),t}const Hc=Rf,gs=[{frame:0,lift:0,torso:.12,roll:0,twist:0,leftHip:-.16,rightHip:-.26,leftKnee:.42,rightKnee:.48,leftArmPitch:-.24,rightArmPitch:-.16,armSpread:.28},{frame:2,lift:-.08,torso:-.12,roll:.09,twist:.16,leftHip:-.65,rightHip:-.17,leftKnee:.86,rightKnee:.53,leftArmPitch:-.72,rightArmPitch:.21,armSpread:.48},{frame:4,lift:.34,torso:-.86,roll:.13,twist:.12,leftHip:-1.31,rightHip:.38,leftKnee:.52,rightKnee:1.28,leftArmPitch:-.53,rightArmPitch:.32,armSpread:.89},{frame:6,lift:.71,torso:-1.48,roll:.07,twist:.07,leftHip:-.69,rightHip:-.43,leftKnee:1.03,rightKnee:.93,leftArmPitch:-.4,rightArmPitch:.47,armSpread:1.12},{frame:Hc,lift:.9,torso:-1.87,roll:-.08,twist:-.06,leftHip:.3,rightHip:-.27,leftKnee:1.67,rightKnee:.06,leftArmPitch:-.4,rightArmPitch:.48,armSpread:1.27},{frame:9,lift:.93,torso:-1.92,roll:-.1,twist:-.08,leftHip:.38,rightHip:-.3,leftKnee:1.6,rightKnee:.08,leftArmPitch:-.35,rightArmPitch:.52,armSpread:1.26},{frame:11,lift:.92,torso:-1.99,roll:-.14,twist:-.16,leftHip:.28,rightHip:-.84,leftKnee:1.17,rightKnee:.54,leftArmPitch:-.04,rightArmPitch:.6,armSpread:1.1},{frame:15,lift:.62,torso:-1.56,roll:-.21,twist:-.19,leftHip:-.31,rightHip:-.55,leftKnee:1.03,rightKnee:1.33,leftArmPitch:.26,rightArmPitch:.43,armSpread:.95},{frame:18,lift:.23,torso:-.91,roll:-.17,twist:-.125,leftHip:-.13,rightHip:-.81,leftKnee:.64,rightKnee:1.36,leftArmPitch:.2,rightArmPitch:-.37,armSpread:.83},{frame:20,lift:-.12,torso:-.39,roll:-.09,twist:-.05,leftHip:-.26,rightHip:-.65,leftKnee:.66,rightKnee:1.18,leftArmPitch:-.29,rightArmPitch:-.65,armSpread:.66},{frame:22,lift:-.17,torso:-.21,roll:-.04,twist:-.03,leftHip:-.3,rightHip:-.33,leftKnee:.69,rightKnee:.72,leftArmPitch:-.38,rightArmPitch:-.45,armSpread:.46},{frame:Ku,lift:0,torso:0,roll:0,twist:0,leftHip:0,rightHip:0,leftKnee:0,rightKnee:0,leftArmPitch:0,rightArmPitch:0,armSpread:.13}];function oy(s){const e=gs.findIndex(r=>r.frame>=s);if(e<1)return e===0?gs[0]:gs[gs.length-1];const t=gs[e-1],n=gs[e],i=n.frame===Hc?K.inverseLerp(t.frame,n.frame,s)**1.65:K.smoothstep(s,t.frame,n.frame);return{frame:s,lift:K.lerp(t.lift,n.lift,i),torso:K.lerp(t.torso,n.torso,i),roll:K.lerp(t.roll,n.roll,i),twist:K.lerp(t.twist,n.twist,i),leftHip:K.lerp(t.leftHip,n.leftHip,i),rightHip:K.lerp(t.rightHip,n.rightHip,i),leftKnee:K.lerp(t.leftKnee,n.leftKnee,i),rightKnee:K.lerp(t.rightKnee,n.rightKnee,i),leftArmPitch:K.lerp(t.leftArmPitch,n.leftArmPitch,i),rightArmPitch:K.lerp(t.rightArmPitch,n.rightArmPitch,i),armSpread:K.lerp(t.armSpread,n.armSpread,i)}}let Wo="classic-kit";const ec=new Set;function ay(s){Wo=s;for(const e of ec)e.applyCosmetic()}function ly(s){return Wo==="champion-kit"?[16104779,7219527][s]:Wo==="neon-boots"?[2603174,16740156][s]:gf[s].jersey}const Hu=new Map;function tc(s,e){const t=JSON.stringify([s,e]);let n=Hu.get(t);return n||Hu.set(t,n=Fo({kind:"player",look:s,light:e})),n}function Gu(s,e,t=!1){const n=vf(s,e,t),i=[!0,!1].map(r=>tc(n,r));return function*(){for(const r of i)yield*dr(r)}}function vf(s,e,t){return t?{skin:14393456,hair:3812147,iris:4861738,mood:"smile",brow:"soft",style:"fade",shorts:Ms.ink,trim:16117211,sock:{color:Ms.ink,band:16117211,rise:.29},seed:s.id,height:1.1,build:1.12,jaw:1.04,extras:[],keeper:!1,referee:t}:{...Yu(s.team,Math.max(0,e-1)),seed:s.id,keeper:s.keeper,referee:t}}const cy=()=>Hi({vertexColors:!0}),_s=new L,Ni=new L,xo=new L,Vu=new L,el=new L,tl=new L,hy=new Ce;class Wu{constructor(e,t=e.id+1,n=!1){F(this,"root",new yt);F(this,"body",new yt);F(this,"bones",[]);F(this,"skeleton");F(this,"mesh");F(this,"near");F(this,"far");F(this,"design");F(this,"jersey");F(this,"boots",Hi({vertexColors:!0,roughness:.62}));F(this,"contact",Ev(1.05));F(this,"bootTone");F(this,"phase",0);F(this,"idlePhase",0);F(this,"runWeight",0);F(this,"reach",0);F(this,"headYaw",0);F(this,"headPitch",0);F(this,"tailAngle",0);F(this,"tailSpeed",0);F(this,"hairSwing",1);F(this,"soleTransform",new Ce);F(this,"model");F(this,"facingReady",!1);F(this,"keeper");F(this,"team");F(this,"mood");F(this,"stance");const i=gf[e.team];this.keeper=e.keeper&&!n,this.mood=e.id%3,this.phase=e.id*2.4,this.idlePhase=e.id*1.8;const r=Yu(e.team,Math.max(0,t-1));this.bootTone=n?Ms.ink:r.shoe,this.team=n||e.keeper?void 0:e.team,this.design=n?{base:Ms.jersey,trim:Ms.ink,dark:Ms.ink,pattern:"referee"}:e.keeper?{base:ty,trim:r.accent??3092536,dark:3092536,number:t,pattern:"keeper",badge:r.crest??e.team}:{base:i.jersey,trim:i.trim,dark:i.shorts,number:t,front:r.extras.includes("number"),pattern:r.tee,badge:r.tee==="vest"?void 0:e.team},this.jersey=ry(this.design);const o=vf(e,t,n);this.near=tc(o,!1).geometry,this.far=tc(o,!0).geometry;const{skin:a,hair:l,iris:c,mood:u,brow:h}=o,d=Hi({vertexColors:!0,map:ny({skin:a,hair:l,iris:c,mood:u,brow:h,lashes:!n&&!!r.lashes,freckles:!n&&r.extras.includes("freckles"),plaster:!n&&r.extras.includes("plaster"),scratch:!n&&r.extras.includes("whiskers")})},0);this.stance=r.stance,this.hairSwing=r.style==="waves"?.8:.42,this.buildSkeleton(),this.skeleton=new Er(this.bones);const f=Hi({vertexColors:!0,map:this.jersey,bumpMap:Tv(),bumpScale:.18});this.mesh=new pc(this.near,[cy(),f,this.boots,d]),this.mesh.boundingSphere=new xn(new L(0,1.1,0),1.9),this.body.add(this.mesh),this.mesh.castShadow=!0,this.mesh.customDepthMaterial=Yd(),this.mesh.renderOrder=2,this.mesh.receiveShadow=!0,this.body.add(this.bones[Ne.hips]),this.root.add(this.body,this.contact),this.root.updateMatrixWorld(!0),this.skeleton.calculateInverses(),this.mesh.bind(this.skeleton,new Ce),this.root.scale.setScalar(o.height),ec.add(this),this.applyCosmetic()}get modelled(){return!!this.model}setDistance(e){e<8?this.mesh.geometry=this.near:e>9.5&&(this.mesh.geometry=this.far)}buildSkeleton(){const e=(t,n,i,r,o=0)=>{const a=new mc;a.position.set(i,r,o),this.bones[t]=a,n!==void 0&&this.bones[n].add(a)};e(Ne.hips,void 0,0,Zt.hips),e(Ne.chest,Ne.hips,0,Zt.chest),e(Ne.head,Ne.chest,0,Zt.neck),e(Ne.tail,Ne.head,0,Zt.tailY,Zt.tailZ);for(const[t,n,i,r,o,a]of[[-1,Ne.legL,Ne.shinL,Ne.footL,Ne.armL,Ne.foreL],[1,Ne.legR,Ne.shinR,Ne.footR,Ne.armR,Ne.foreR]])e(n,Ne.hips,t*Zt.legX,Zt.legY),e(i,n,0,Zt.knee),e(r,i,0,Zt.ankle),e(o,Ne.chest,t*Zt.armX,Zt.armY),e(a,o,0,Zt.elbow)}applyCosmetic(){if(this.team!==void 0){const e=ly(this.team);e!==this.design.base&&(this.design.base=e,xf(this.jersey,this.design))}this.design.pattern!=="referee"?this.boots.color.setHex(Wo==="neon-boots"?10288965:this.bootTone):this.boots.color.setHex(this.bootTone)}dispose(){ec.delete(this),this.skeleton.dispose()}setModel(e){this.model=e,this.body.add(e),this.mesh.visible=!1}hold(e,t,n,i,r,o=0){const c=this.bones[e<0?Ne.armL:Ne.armR],u=this.bones[e<0?Ne.foreL:Ne.foreR];Ni.set(t-e*Zt.armX,n-Zt.armY,i);const h=K.clamp(Ni.length(),.06,(.245+.226)*.995);Ni.normalize(),xo.set(...r).addScaledVector(Ni,-Ni.dot(xo)).normalize();const d=(.245*.245+h*h-.226*.226)/(2*.245*h),f=Math.sqrt(Math.max(0,1-d*d));el.copy(Ni).multiplyScalar(-d).addScaledVector(xo,-f),tl.copy(Ni).multiplyScalar(f).addScaledVector(xo,-d),Vu.crossVectors(el,tl),c.setRotationFromMatrix(hy.makeBasis(Vu,el,tl));const _=(.245*.245+.226*.226-h*h)/(2*.245*.226);u.rotation.set(-(Math.PI-Math.acos(K.clamp(_,-1,1))),o,0)}settleContact(e){const t=1.05*(1-.45*Math.min(1,e));this.contact.scale.set(t,1,t*.86)}groundHeight(e,t,n){const i=[this.bones[Ne.hips],this.bones[e],this.bones[t],this.bones[n]];this.soleTransform.identity();for(const a of i)a.updateMatrix(),this.soleTransform.multiply(a.matrix);const r=this.soleTransform.elements,o=r[13]+Ja.y*r[5];return Math.min(o+Ja.heel*r[9],o+Ja.toe*r[9])}lowestSole(){return Math.min(this.groundHeight(Ne.legL,Ne.shinL,Ne.footL),this.groundHeight(Ne.legR,Ne.shinR,Ne.footR))}lookAt(e,t,n,i){let r=0,o=0;if(t&&i>0){_s.set(t.x-e.x,t.y-1.7,t.z-e.z);const a=Math.hypot(_s.x,_s.z);if(a>.25){const l=Math.atan2(_s.x,_s.z)-this.root.rotation.y;r=K.clamp(Math.atan2(Math.sin(l),Math.cos(l)),-1.05,1.05),o=K.clamp(-Math.atan2(_s.y,a),-.75,.42)}}this.headYaw=K.damp(this.headYaw,r*i,9,n),this.headPitch=K.damp(this.headPitch,o*i,9,n),this.bones[Ne.head].rotation.set(this.headPitch-this.bones[Ne.hips].rotation.x*i*.6,this.headYaw,0,"YXZ")}swingTail(e,t,n){const i=Math.min(n,.04),r=(e*.085+t)*this.hairSwing;this.tailSpeed+=((r-this.tailAngle)*120-this.tailSpeed*11)*i,this.tailAngle=K.clamp(this.tailAngle+this.tailSpeed*i,-.7,1.6),this.bones[Ne.tail].rotation.set(this.tailAngle,0,Math.sin(this.phase)*.22*this.runWeight)}update(e,t,n=!1,i,r=!1){const o=Math.hypot(e.vx,e.vz);this.phase=(this.phase+t*o*2.16)%(Math.PI*2),this.idlePhase=(this.idlePhase+t*2.35)%(Math.PI*2);const a=K.smoothstep(o,.18,7);this.runWeight+=(a-this.runWeight)*(1-Math.exp(-t*12)),this.root.position.set(e.x,0,e.z);const l=Math.PI/2-e.facing,c=Math.atan2(Math.sin(l-this.root.rotation.y),Math.cos(l-this.root.rotation.y));this.root.rotation.y=this.facingReady&&!n?this.root.rotation.y+c*(1-Math.exp(-t*19)):l,this.facingReady=!0;const u=this.bones,h=u[Ne.hips],d=u[Ne.chest],f=u[Ne.legL],_=u[Ne.shinL],g=u[Ne.footL],m=u[Ne.armL],p=u[Ne.foreL],x=u[Ne.legR],M=u[Ne.shinR],v=u[Ne.footR],w=u[Ne.armR],b=u[Ne.foreR];if(e.move==="bicycle"){const $=oy(n?Hc:Ku-e.animation);h.rotation.set($.torso,$.twist,$.roll);const Ie=K.smoothstep($.frame,2,6)*(1-K.smoothstep($.frame,17,22));d.rotation.set(.16*Ie,-$.twist*.5,0),g.rotation.x=.34*Ie,v.rotation.x=.52*Ie,this.lookAt(e,void 0,t,0),u[Ne.head].rotation.x=-.42*Ie,this.swingTail(1,Ie*1.1,t),f.rotation.x=$.leftHip,x.rotation.x=$.rightHip,_.rotation.x=$.leftKnee,M.rotation.x=$.rightKnee,m.rotation.set($.leftArmPitch,0,-$.armSpread),w.rotation.set($.rightArmPitch,0,$.armSpread),p.rotation.x=-.47,b.rotation.x=-.32;const je=1-K.smoothstep($.frame,0,3),Fe=K.smoothstep($.frame,18,22),D=Math.max(je,Fe),St=$.lift+Ie*((1/this.root.scale.y-1)*2+.17);this.body.position.y=St,!this.model&&D>0&&(this.body.position.y=K.lerp(St,.015-this.lowestSole(),D)),this.settleContact(Ie),this.model&&(this.model.rotation.x=$.torso);return}const E=this.runWeight,C=1-E,S=Math.sin(this.phase),y=Math.cos(this.phase),R=Math.sin(this.idlePhase);let N=Math.max(0,Math.abs(y)-.8)*E*.21,I=E*(.13+.09*K.smoothstep(o,6.6,10))+C*.025,U=S*E*.067,H=K.clamp(c*.24,-.15,.15)*E+R*C*.023;const V=S*E*.86,Z=.19+R*.021;let k=V-C*Z*.5,te=-V-C*Z*.55,le=Math.max(0,-y)*E*1.18+C*Z,pe=Math.max(0,y)*E*1.18+C*Z,Pe=-V*.78+R*C*.042,He=V*.78-.06-R*C*.038,Y=.17,ce=.035,be=0,he=-.34-E*.45+V*.17,we=-.4-E*.45-V*.17;if(e.move==="kick"){const $=n?0:16-e.animation,Ie=K.smoothstep($,0,5),je=K.smoothstep($,5,10),Fe=K.smoothstep($,10,16),D=(St,Ye)=>K.lerp(Ye,St,Fe);I=D(I,-.14+.17*je),U=D(U,-.19+.28*Ie),H=D(H,.15),k=D(k,-.16),le=D(le,.32),te=D(te,-.56-.52*Ie+.72*je),pe=D(pe,.18-.1*Ie+.76*je),Pe=D(Pe,-.54-.22*Ie),He=D(He,.44-.3*je),Y=D(Y,.45),he=D(he,-.71),we=D(we,-.53),N*=Fe}else if(e.move==="throw"){const $=K.smoothstep(16-e.animation,0,16);I=.2*(1-$),Pe=K.lerp(-2.78,Pe,$),He=K.lerp(-2.78,He,$),Y=.18,N=0}else if(e.move==="celebrate"){const $=Math.sin(this.idlePhase*3);this.mood===0?(N=Math.abs($)*.4,Pe=He=-2.75,Y=.42,he=we=-.18,le=pe=.25+Math.abs($)*.55,k=te=-.1-Math.abs($)*.25):this.mood===1?(Y=1.42,Pe=He=-.12,he=we=-.08,H=$*.26,I=.16):(N=Math.max(0,$)*.22,He=-2.35+$*.35,we=-1.15-$*.55,Pe=.18,he=-1.35,Y=.24,te=-.55-Math.max(0,$)*.55,pe=.75+Math.max(0,$)*.75,I=-.06)}else if(r){const $=this.mood%2?1:-1;H=.035*$,k=$>0?-.02:-.1,te=$>0?-.1:-.02,le=$>0?.03:.2,pe=$>0?.2:.03,ce=.1,I=-.02,this.stance==="ready"?(ce=.24,I=.1,H=0,k=-.38,te=-.3,le=.56,pe=.46):this.stance==="ball"&&(H=0,k=0,le=.03,te=-.86,pe=1.1)}else if(this.keeper){const $=i&&i.owner===null&&Math.hypot(i.vx,i.vz)>6&&Math.hypot(i.x-e.x,i.z-e.z)<7;this.reach=K.damp(this.reach,$?1:0,$?16:5,t);const Ie=C*.8+.2,je=i?K.clamp((i.y-.4)/1.6,0,1):0;I+=Ie*(.22+.1*this.reach*(1-je)),k-=Ie*.52,te-=Ie*.52,le+=Ie*.78,pe+=Ie*.78;const Fe=K.lerp(-.62,K.lerp(-.95,-2.65,je),this.reach);Pe=K.lerp(Pe,Fe,Ie),He=K.lerp(He,Fe,Ie),Y=.34+.24*this.reach,he=K.lerp(he,-.72*(1-this.reach*.8),Ie),we=K.lerp(we,-.72*(1-this.reach*.8),Ie),ce=Ie*.17}if(f.rotation.set(k,0,-ce),x.rotation.set(te,0,ce),_.rotation.x=le,M.rotation.x=pe,m.rotation.set(Pe,0,-Y),w.rotation.set(He,0,Y),p.rotation.set(he,0,be),b.rotation.set(we,0,-be),r){f.rotation.y=-.3,x.rotation.y=.3;const $=R*.006,Ie=(je,Fe,D,St,Ye=0)=>{this.hold(-1,-je,Fe,D,[-St[0],St[1],St[2]],-Ye),this.hold(1,je,Fe,D,St,Ye)};this.stance==="crossed"?(this.hold(-1,.015,.04+$,.268,[-1,-.42,.1],-.5),this.hold(1,-.02,.07+$,.205,[1,-.42,.1],.5)):this.stance==="guard"?(this.hold(-1,.018,.082+$,.268,[-1,-.42,.08],-.5),this.hold(1,-.034,.102+$,.204,[1,-.42,.08],.5)):this.stance==="hips"?Ie(.255,-.06+$,.098,[1,0,-.3],.8):this.stance==="ball"?(this.hold(-1,-.315,.215+$,.215,[-1,-1,.1]),this.hold(1,.255,-.065+$,.06,[1,-.4,-.95],.6)):this.stance==="cuff"?(this.hold(-1,-.005,.072+$,.245,[-1,-.38,.05],.3),this.hold(1,.17,.23+$,.245,[1,-1,0],-.3)):this.stance==="wave"?(this.hold(1,.5+Math.sin(this.idlePhase*2)*.035,.6,.19,[1,-.3,-.1],0),this.hold(-1,-.415,-.085+$,.11,[-1,-.45,-.6],0)):this.stance==="thumb"?(this.hold(1,.335,.195+$,.165,[.55,-1,.05],-.4),this.hold(-1,-.27,-.155+$,.05,[-.5,0,-1])):this.stance==="ready"?Ie(.43,-.09+$,.15,[1,-.4,-.9],0):(this.hold(1,.345,.27+$,.17,[1,-.8,0],-.5),this.hold(-1,-.29,-.135+$,.06,[-1,0,-.6]))}h.rotation.set(I,U,H),d.rotation.set(E*.06+R*C*.022,-U*2.3,-H*.55);const Je=($,Ie)=>K.clamp(-(I+$+Ie)*.82,-.75,.62);g.rotation.x=Je(k,le),v.rotation.x=e.move==="kick"?K.lerp(.55,Je(te,pe),K.smoothstep(16-e.animation,6,16)):Je(te,pe),this.lookAt(e,i,t,r||e.move==="celebrate"?0:.9),r&&this.stance==="guard"&&(this.bones[Ne.head].rotation.y-=.055),this.swingTail(o,N*1.5,t),this.body.position.y=this.model?N:.015+N-this.lowestSole(),this.settleContact(N*1.6),this.model&&(this.model.rotation.x=I)}}const uy={[Cn]:Pt,[Pt]:Cn,[Ot]:Ot};class dy{constructor(e,t,n){F(this,"kept",new Set);F(this,"used",new Set);F(this,"seen",new Set);F(this,"target",new yi(1,1));F(this,"depth",new Jo({depthPacking:Yo}));this.renderer=e,this.world=t,this.camera=n}start(e=!1){const t=[],n=[];e&&this.seen.clear(),this.world.traverse(i=>{const{material:r}=i;if(!r)return;const o=`${i.type} ${[r].flat().map(a=>a.uuid)}`;this.seen.has(o)||(this.seen.add(o),t.push(i),i instanceof Ze&&i.castShadow&&n.push(i))}),t.length&&this.compile(t),n.length&&this.shadows(n)}*finish(){this.start(!0);const e=performance.now()+2e4;for(const t of[...this.renderer.info.programs??[]])this.kept.has(t)||t.usedTimes++,this.kept.add(t);for(const t of this.kept)if(!this.used.has(t)){for(;!t.isReady()&&performance.now()<e;)yield"wait";t.getUniforms(),this.used.add(t),yield}}dispose(){this.target.dispose(),this.depth.dispose()}compile(e){const t={traverse:n=>e.forEach(n),traverseVisible(){}};this.renderer.compile(t,this.camera,this.world)}shadows(e){const{fog:t}=this.world,n=this.renderer.getRenderTarget();this.world.fog=null,this.renderer.setRenderTarget(this.target);for(const i of e)for(const r of[i.material].flat()){const o=i.customDepthMaterial??this.depth,{map:a=null,alphaMap:l=null}=r;Object.assign(o,{side:r.shadowSide??uy[r.side],map:a,alphaMap:l,alphaTest:r.alphaTest});const c=i.material;i.material=o,this.compile([i]),i.material=c}this.renderer.setRenderTarget(n),this.world.fog=t}}const fy=new se(2503502),py=new se(11189751),my=new se(3161943),Ui={park:{sky:4169682,haze:16766354,sun:16763776,skyLight:11062246,ground:8362565,power:3.9,azimuth:-21,height:16,setback:6},street:{sky:4625868,haze:16763780,sun:16762492,skyLight:11847914,ground:11108958,power:3.7,azimuth:-21,height:16,setback:8},waterfront:{sky:5937352,haze:16758903,sun:16760440,skyLight:14862532,ground:9083506,power:3.7,azimuth:-17,height:14,setback:8}},gy=matchMedia("(prefers-reduced-motion: reduce)").matches,vo=matchMedia("(pointer: coarse)").matches||(navigator.hardwareConcurrency??8)<=4;function Xu(s,e,t){const n=document.createElement("canvas");n.width=s,n.height=e;const i=n.getContext("2d");i&&t(i);const r=new Fn(n);return r.colorSpace=xt,r.anisotropy=4,r}function nl(s,e){const t=new yt,n=Xu(256,256,h=>{h.lineWidth=40,h.strokeStyle="#14202b",h.beginPath(),h.arc(128,128,100,0,6.3),h.stroke(),h.fillStyle=e;for(let d=0;d<14;d++)h.save(),h.translate(128,128),h.rotate(d*Math.PI/7),h.beginPath(),h.moveTo(88,-17),h.lineTo(112,-13),h.lineTo(113,14),h.lineTo(87,17),h.fill(),h.restore()}),i=new Ze(new en(2,2),new Rt({map:n,transparent:!0,depthWrite:!1,toneMapped:!1}));i.rotation.x=-Math.PI/2,i.position.y=.05,i.renderOrder=2,t.add(i);const r=new Ze(new Sr(1.02,1.24,48),new Qt({uniforms:{level:{value:1},tired:{value:0}},transparent:!0,depthWrite:!1,vertexShader:"varying vec2 at;void main(){at=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`varying vec2 at;uniform float level,tired;
      void main(){
        float turn=fract(atan(at.x,at.y)/6.28318530718),r=length(at);
        vec3 ink=vec3(.08,.13,.17),full=mix(vec3(1.0,.82,.20),vec3(.93,.25,.16),max(tired,1.0-smoothstep(.15,.40,level)));
        bool lit=turn<level && r>1.055 && r<1.205;
        gl_FragColor=vec4(pow(lit?full:ink,vec3(2.2)),lit?1.0:.62);
        #include <colorspace_fragment>
      }`}));r.rotation.x=-Math.PI/2,r.position.y=.052,r.renderOrder=2,t.add(r);const o=Xu(128,104,h=>{h.lineWidth=15,h.lineJoin="round",h.fillStyle=e,h.strokeStyle="#14202b",h.beginPath(),h.moveTo(18,16),h.lineTo(110,14),h.lineTo(65,90),h.closePath(),h.stroke(),h.fill()}),a=new bd(new Md({map:o,depthTest:!1,toneMapped:!1}));a.center.set(.5,.05),a.scale.set(.62,.5,1),a.renderOrder=8,t.add(a),t.visible=!1;const l=document.createElement("div");l.className="edge-player",l.style.setProperty("--marker-color",e),l.hidden=!0;const c=document.createElement("span");c.textContent=s;const u=document.createElement("span");return u.className="edge-arrow",u.textContent="➤",l.append(c,u),{group:t,pointer:a,edge:l,arrow:u,halo:i,energy:r}}function il(s,e){s.group.visible=!!e,e&&(s.group.position.set(e.x,0,e.z),s.halo.rotation.z-=.012,s.energy.visible=e.stamina<.995,s.energy.material.uniforms.level.value=e.stamina,s.energy.material.uniforms.tired.value=Number(e.tired),s.pointer.position.y=e.move==="bicycle"?3.4:2.7)}function qu(s,e,t){if(s.edge.hidden=!0,!s.group.visible)return;t.copy(s.group.position),t.y=.95,t.applyMatrix4(e.matrixWorldInverse);const n=t.z>0;if(t.applyMatrix4(e.projectionMatrix),!n&&Math.abs(t.x)<1&&Math.abs(t.y)<1)return;const i=n?-1:1;let r=(Number.isFinite(t.x)?t.x:Math.sign(t.x)||0)*i,o=(Number.isFinite(t.y)?-t.y:-Math.sign(t.y)||0)*i;Math.abs(r)+Math.abs(o)<.001&&(o=-1);const a=Math.max(Math.abs(r),Math.abs(o));r/=a,o/=a,s.edge.style.left=50+r*50+"%",s.edge.style.top=50+o*50+"%",s.arrow.style.rotate=Math.atan2(o,r)+"rad",s.edge.hidden=!1}function sl(s){const e=new Set,t=new Set;s.traverse(n=>{if(n instanceof gn&&n.dispose(),n instanceof Ze||n instanceof Zo){t.add(n.geometry);for(const i of Array.isArray(n.material)?n.material:[n.material])e.add(i);n.customDepthMaterial&&e.add(n.customDepthMaterial)}else n instanceof bd&&e.add(n.material)});for(const n of t)n.dispose();for(const n of e)n!==Sv&&("map"in n&&n.map instanceof Ct&&n.map.dispose(),n.dispose())}class yy{constructor(e,t){F(this,"world",new np);F(this,"weather",new _v);F(this,"referee");F(this,"previousRestart",!1);F(this,"replaying",!1);F(this,"official",{id:24,team:1,keeper:!1,x:0,z:-5,vx:0,vz:0,facing:0,ack:0,held:0,cooldown:0,stamina:1,tired:!1,dashing:!1,tackle:0,stumble:0,move:"run",animation:0});F(this,"sky",b2());F(this,"scenery");F(this,"goals",[]);F(this,"flight",new Bv);F(this,"board",new Hv);F(this,"grass");F(this,"excitement",0);F(this,"previousPause",0);F(this,"previousRound",0);F(this,"slowTime",0);F(this,"frames",0);F(this,"stage");F(this,"pitch",new yt);F(this,"players",new yt);F(this,"rigs",[]);F(this,"format");F(this,"building");F(this,"open","");F(this,"peopled","");F(this,"complete","");F(this,"rising",[]);F(this,"warmer");F(this,"sharpness");F(this,"renderer");F(this,"camera",new $2);F(this,"ambient",new Fp(16771010,4745048,2.05));F(this,"sun",new Wl(16769705,2.35));F(this,"fill",new Wl(12703487,.18));F(this,"floodlights",Array.from({length:4},()=>new Fd(16766362,0,28,Math.PI*.28,.76,1.55)));F(this,"venue","park");F(this,"daylight",new se(Ui.park.sun));F(this,"skylight",new se(Ui.park.skyLight));F(this,"bounce",new se(Ui.park.ground));F(this,"duskSkylight",new se(7571382));F(this,"night",!1);F(this,"dusk",0);F(this,"observer");F(this,"fx",new Av);F(this,"ghosts",new ey(vo?12:30));F(this,"ball",new yt);F(this,"ballModel",Uv());F(this,"ballSkin",this.ballModel.group);F(this,"shadow");F(this,"primary",nl("P1","#ffd92e"));F(this,"secondary",nl("P2","#ff8fc0"));F(this,"receiving",nl("⇢","#8ff0dd"));F(this,"markerOverlay",document.createElement("div"));F(this,"markerProjection",new L);F(this,"secondPlayer",null);F(this,"loader",new Fx);F(this,"cachedModels",new Map);F(this,"lastTick",-1);F(this,"lastEvent",0);F(this,"alive",!0);F(this,"size",new ie);this.audio=t,this.world.add(this.weather.group),this.renderer=new Ux({antialias:!0,powerPreference:"high-performance"}),this.renderer.debug.checkShaderErrors=!1,this.sharpness=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=$u,this.renderer.outputColorSpace=xt,this.renderer.toneMapping=Ju,this.renderer.toneMappingExposure=1.18,this.renderer.domElement.className="game-canvas",this.renderer.domElement.setAttribute("aria-label","myKicks 3D pitch"),this.markerOverlay.className="player-marker-overlay",this.markerOverlay.setAttribute("aria-hidden","true"),this.markerOverlay.append(this.primary.edge,this.secondary.edge),e.append(this.renderer.domElement,this.markerOverlay),this.world.background=new se(Ui.park.haze),this.world.fog=new fc(Ui.park.haze,34,118),this.sun.position.set(-16,27,12),this.sun.castShadow=!0,this.sun.shadow.mapSize.setScalar(vo?1024:2048),Object.assign(this.sun.shadow.camera,{left:-20,right:20,top:18,bottom:-18,near:.1,far:80}),this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.03,this.fill.position.set(15,18,-7),this.ball.add(this.ballSkin),this.ball.scale.setScalar(.6),this.shadow=new Ze(new Xi(.47,18),new Rt({color:1586733,transparent:!0,opacity:.48,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})),this.shadow.rotation.x=-Math.PI/2,this.world.add(this.sky,this.pitch,this.players,this.board.group,this.ball,this.shadow,this.primary.group,this.secondary.group,this.receiving.group,this.ambient,this.sun,this.sun.target,this.fill,this.fx.group,this.ghosts.group);for(const r of this.floodlights)this.world.add(r,r.target);this.warmer=new dy(this.renderer,this.world,this.camera.lens);const n=()=>{const r=e.clientWidth,o=e.clientHeight;!r||!o||(this.size.set(r,o),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),this.renderer.setSize(r,o,!1),this.camera.resize(r,o))};this.observer=new ResizeObserver(n),this.observer.observe(e),n();const i=xs("ball");i&&this.model(i).then(r=>{this.alive&&(this.ballSkin.visible=!1,this.ball.add(Su(r)))}).catch(()=>{})}setCamera(e){this.camera.setMode(e)}setNight(e){this.night=e}setStyle(e){ay(e),this.ballModel.material.color.setHex(e==="sunset-ball"?16754786:16777215),this.fx.setTrailStyle(e)}setWeather(e){this.weather.mode=e}setFormationBoard(e){this.board.mode=e}setPhotoFrame(e){Object.assign(this.camera.frame,e)}setSecondPlayer(e){this.secondPlayer=e}setVenue(e){if(this.venue===e)return;this.venue=e;const t=Ui[e];this.sky.material.uniforms.zenithDay.value.set(t.sky),this.sky.material.uniforms.hazeDay.value.set(t.haze),this.daylight.set(t.sun),this.skylight.set(t.skyLight),this.bounce.set(t.ground)}model(e){const t=this.cachedModels.get(e)??this.loader.loadAsync(e).then(n=>n.scene);return this.cachedModels.set(e,t),t}*layPitch(e){this.rising=[],yield*this.ballModel.paint,sl(this.pitch),this.pitch.clear(),this.floodlights.forEach((r,o)=>{const a=e.length*(o%2?.37:-.42),l=(e.width/2+3.98)*(o<2?-1:1);r.position.set(a,6.57,l),r.target.position.set(a*.75,0,l*.24)}),this.scenery=void 0;const t=g2(e,this.venue);t.color.anisotropy=this.sharpness;const n=x2(t,this.venue);this.pitch.add(n),yield,this.grass=void 0;const i=xs("ground");i?new Ud().load(i,r=>{var o;if(!this.alive||n.parent!==this.pitch){r.dispose();return}r.colorSpace=xt,(o=n.material.map)==null||o.dispose(),n.material.map=r},void 0,()=>{}):this.venue!=="street"&&(this.grass=v2(t,vo?9e3:3e4),this.pitch.add(this.grass)),this.goals=[-1,1].map(r=>new Ov(e,r));for(const r of this.goals)this.pitch.add(r.group)}adapt(e){var n;if(document.hidden||e>.09||(this.slowTime=K.lerp(this.slowTime,e,.03),++this.frames<150||this.slowTime<.0245))return;this.frames=0;const t=(n=this.grass)==null?void 0:n.geometry;t&&t.instanceCount>5e3?t.instanceCount=Math.round(t.instanceCount/2):this.renderer.getPixelRatio()>.85&&(this.renderer.setPixelRatio(Math.max(.8,this.renderer.getPixelRatio()*.8)),this.renderer.setSize(this.size.x,this.size.y,!1))}lineup(e){var r;((r=this.stage)==null?void 0:r.format)!==e.format&&(this.stage=structuredClone(e));const t=this.stage,n=Ln[e.format].count;for(const o of t.players){if(o.team!==0)continue;const a=Cu(o.id,n);Object.assign(o,{x:a.x,z:2+a.z,facing:Math.PI/2,vx:0,vz:0,move:"run",animation:0})}const i=Cu(2,n);return Object.assign(t.ball,{x:i.x+.1,y:.33,z:2+i.z+.44,owner:0,vx:0,vy:0,vz:0}),t}key(e){return`${e} ${this.venue}`}ready(e){return this.peopled===this.key(e.format)}finished(e){return this.complete===this.key(e.format)}build(e,t){var r;const n=this.key(e.format);((r=this.building)==null?void 0:r.key)!==n&&(this.building={key:n,steps:this.assemble(e,n)});const i=performance.now()+(t&&this.peopled===n?4:12);for(;performance.now()<i;){const{done:o,value:a}=this.building.steps.next();if(a==="wait")return;if(o){this.building=void 0;return}}}*assemble(e,t){this.open=this.peopled=this.complete="";const n=Ln[e.format],i=this.format!==e.format;i&&this.clearTeams();const r=i?e.players.map(l=>Gu(l,l.id%n.count+1)):[];i&&n.count>=5&&r.push(Gu(this.official,0,!0)),i&&this.board.rebuild(e),yield*this.warmed(this.layPitch(n)),this.open=t,performance.mark("pitch"),this.reset(),this.renderer.domElement.classList.add("drawn"),yield;const o=this.part(),a=yield*this.warmed(j2(o,n,this.venue,!vo));this.scenery=a,this.reveal(o),performance.mark("place"),yield,i&&(this.players.visible=!1,yield*this.warmed(this.fieldTeams(e,r)),this.format=e.format,this.reveal(this.players)),this.board.show(),this.peopled=t,performance.mark("players"),yield;for(const l of[a.spectators,a.traffic]){const c=this.part();yield*this.warmed(l.call(a,c)),this.reveal(c),yield}this.complete=t,performance.mark("crowd")}*warmed(e){for(this.warmer.start();;){const{done:t,value:n}=e.next();if(t)return yield*this.warmer.finish(),n;n!=="wait"&&this.warmer.start(),yield n}}part(){const e=new yt;return e.visible=!1,this.pitch.add(e),e}reveal(e){e.visible=!0,!gy&&(e.scale.y=.02,this.rising.push({part:e,age:0}))}rise(e){for(const t of this.rising)t.age=Math.min(1,t.age+e/.55),t.part.scale.y=Math.max(.02,1-(1-t.age)**3);this.rising=this.rising.filter(({age:t})=>t<1)}clearTeams(){this.format=void 0,this.ghosts.dispose();for(const e of[...this.rigs,...this.referee?[this.referee]:[]])e.dispose();sl(this.players),this.players.clear(),this.rigs=[],this.referee=void 0}*fieldTeams(e,t){const{count:n}=Ln[e.format];for(const i of e.players){yield*t[i.id]();const r=new Wu(i,i.id%n+1);this.players.add(r.root);const o=xs(i.team===0?"playerTeal":"playerOrange");o&&this.model(o).then(a=>{this.alive&&this.rigs[i.id]===r&&r.setModel(Su(a))}).catch(()=>{}),this.rigs.push(r),yield}this.ghosts.prepare(this.rigs[0]),!(n<5)&&(yield*t[e.players.length](),this.referee=new Wu(this.official,0,!0),this.players.add(this.referee.root))}reset(){this.lastTick=-1,this.lastEvent=0,this.camera.reset(),this.fx.clear(),this.ghosts.clear(),this.board.show(),this.previousPause=0,this.excitement=0,this.previousRestart=!1,this.replaying=!1}render(e,t,n,i=!1,r,o=!1){var E,C,S,y,R,N;const a=r!==void 0;if(!this.size.x||(this.finished(e)||this.build(e,!i),this.open!==this.key(e.format)))return;const l=this.ready(e);this.rise(n),a!==this.replaying&&(this.camera.reset(),this.fx.clear(),this.ghosts.clear(),this.replaying=a),a||(e.tick<this.lastTick&&this.reset(),this.lastTick=e.tick),i&&(e=this.lineup(e)),this.building||this.adapt(n);const c=o?0:r?n*r.rate:n;this.scenery&&(this.scenery.nearSide.visible=a);const{ball:u,event:h}=e;(!a&&e.round!==this.previousRound||!a&&this.previousPause>0&&!e.pause&&(h==null?void 0:h.kind)==="goal")&&this.board.show(),a||(this.previousRound=e.round,this.previousPause=e.pause);const d=!a&&h&&h.id>this.lastEvent,f=d?h.actor:void 0,_=d&&h.point?{...u,...h.point}:u;d&&(this.lastEvent=h.id,this.fx.impact(h.kind,_),this.audio.samples[h.kind]=xs(h.kind),this.audio.play(h.kind),(h.kind==="bicycle"||h.kind==="goal"||h.kind==="shot")&&this.camera.accent()),d&&(this.excitement=Math.max(this.excitement,{goal:1.25,bicycle:.95,save:.7,shot:.62}[h.kind]??0)),(h==null?void 0:h.kind)==="goal"&&e.pause>0&&(this.excitement=Math.max(this.excitement,.95)),this.excitement=Math.max(0,this.excitement-n*.34);const g=this.flight.apply(e,_,n,r==null?void 0:r.after);for(const I of this.goals)I.update(g,c);if(this.fx.update(_,n),this.ghosts.update(c),!this.fx.hitstop||f!==void 0||e.tick<2){if(this.ball.position.set(g.x,K.lerp(.2,g.y,K.smoothstep(g.y,.33,.75)),g.z),this.ball.rotation.x+=u.vz*c*2.6,this.ball.rotation.z-=u.vx*c*2.6,this.shadow.scale.setScalar(.55+Math.min(1.6,g.y*.24)),this.shadow.position.set(g.x,.034,g.z),l)for(const H of e.players)this.rigs[H.id].update(H,c,H.id===f,_,i&&H.team===0);if(l&&!i&&c>0)for(const H of e.players)this.ghosts.follow(this.rigs[H.id],H.dashing,H.team===0?3130548:16747082);il(this.primary,i||a||!l?void 0:e.players[t]),il(this.secondary,i||a||!l||this.secondPlayer===null?void 0:e.players[this.secondPlayer]);const I=(h==null?void 0:h.receiver)===void 0?void 0:e.players[h.receiver],U=!i&&!a&&!e.pause&&u.owner===null&&(I==null?void 0:I.team)===((E=e.players[t])==null?void 0:E.team)&&(I==null?void 0:I.id)!==t&&(I==null?void 0:I.id)!==this.secondPlayer&&h&&e.tick-h.id<65;il(this.receiving,U?I:void 0)}this.board.update(e,n,!a&&!i),r?this.camera.updateReplay(e,r):this.camera.update(e,t,n,this.fx.shake,i),this.camera.lens.updateMatrixWorld();for(const I of[...this.rigs,...this.referee?[this.referee]:[]])I.setDistance(I.root.position.distanceTo(this.camera.lens.position));qu(this.primary,this.camera.lens,this.markerProjection),qu(this.secondary,this.camera.lens,this.markerProjection),this.dusk=K.lerp(this.dusk,Number(this.night),1-Math.exp(-n*2.1)),this.sky.position.copy(this.camera.lens.position),this.world.background.lerpColors(this.sky.material.uniforms.hazeDay.value,fy,this.dusk),this.world.fog.color.copy(this.world.background);const m=Ui[this.venue];this.sun.color.lerpColors(this.daylight,py,this.dusk),this.sun.intensity=K.lerp(m.power*(1-at.uWet.value*.45-at.uSnow.value*.25),.36,this.dusk),this.ambient.color.lerpColors(this.skylight,this.duskSkylight,this.dusk),this.ambient.groundColor.lerpColors(this.bounce,my,this.dusk),this.ambient.intensity=K.lerp(1.28,1.35,this.dusk)*(1-at.uWet.value*.12),this.fill.intensity=K.lerp(.24,.71,this.dusk),this.floodlights.forEach((I,U)=>{const H=U===0||U===3;I.intensity=K.lerp(0,H?170:140,this.dusk)}),(C=this.scenery)==null||C.setDusk(this.dusk),(y=(S=this.scenery)==null?void 0:S.life)==null||y.update(c,u.x,u.z,Math.min(1.25,this.excitement)),this.audio.update(n,{venue:this.venue,excitement:this.excitement,dusk:this.dusk,rain:at.uWet.value,lobby:i,replay:a,traffic:c>0?(N=(R=this.scenery)==null?void 0:R.life)==null?void 0:N.traffic(this.camera.focus.x):void 0});const p=(I,U)=>K.damp(I,Number(U),1.4,n);at.uTime.value+=n,at.uDusk.value=this.dusk,at.uSnow.value=p(at.uSnow.value,this.weather.mode==="snow"),at.uWet.value=p(at.uWet.value,this.weather.mode==="rain");const x=this.camera.focus;at.uCenter.value.set(x.x,x.z-(i?2:5));const M=at.uPushers.value,v=[...e.players].sort((I,U)=>Math.hypot(I.x-x.x,I.z-x.z)-Math.hypot(U.x-x.x,U.z-x.z));M[0].set(g.x,g.y<.8?.42:.01,g.z);for(let I=1;I<M.length;I++){const U=v[I-1];U?M[I].set(U.x,.4,U.z):M[I].set(999,.01,999)}fr.uTime.value=at.uTime.value,fr.uExcite.value=K.damp(fr.uExcite.value,Math.min(1,this.excitement),7,n);const w=Math.round(u.x*4)/4,b=Math.round((u.z-3)*4)/4;if(this.sun.target.position.set(w,0,b),this.sun.position.set(w+m.azimuth,m.height,b+m.setback),this.weather.update(n,u.x,u.z),e.restart&&!this.previousRestart&&this.audio.whistle(),this.previousRestart=!!e.restart,this.referee){const I=this.official,U=Ln[e.format];this.referee.root.visible=!i;const H=K.clamp(u.x-3,-U.length*.43,U.length*.43),V=K.clamp(u.z-5.8,-U.width*.42,U.width*.42);I.vx=K.clamp((H-I.x)*2,-5,5),I.vz=K.clamp((V-I.z)*2,-5,5),I.x+=I.vx*n,I.z+=I.vz*n,I.facing=Math.atan2(u.z-I.z,u.x-I.x),this.referee.update(I,c,!1,u)}this.renderer.render(this.world,this.camera.lens)}screenPoint(e){var i;const t=(i=this.rigs[e])==null?void 0:i.root;if(!t)return;const n=this.markerProjection.copy(t.position);return n.y=2.25,n.project(this.camera.lens),{x:(n.x*.5+.5)*this.size.x,y:(.5-n.y*.5)*this.size.y}}dispose(){this.alive=!1,this.observer.disconnect();for(const e of[...this.rigs,...this.referee?[this.referee]:[]])e.dispose();this.board.dispose(),this.ghosts.dispose(),sl(this.world),this.fx.dispose(),this.weather.dispose(),this.warmer.dispose(),this.renderer.dispose(),this.renderer.domElement.remove(),this.markerOverlay.remove()}}export{yy as GameScene};
