var u0=Object.defineProperty;var d0=(s,e,t)=>e in s?u0(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var N=(s,e,t)=>d0(s,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const Af=["3v3","4v4","5v5","7v7","11v11"],rt={shot:1,pass:2,chip:4,dash:8,thru:16},Qn={x:0,z:0,buttons:0,seq:0},zt={"3v3":{count:3,length:36,width:23,goal:6,zoom:13,lines:[1,1]},"4v4":{count:4,length:43,width:27,goal:6.5,zoom:15,lines:[2,1]},"5v5":{count:5,length:49,width:32,goal:7,zoom:16,lines:[2,2]},"7v7":{count:7,length:61,width:39,goal:8,zoom:19,lines:[2,2,2]},"11v11":{count:11,length:78,width:51,goal:9,zoom:24,lines:[4,3,3]}};function Rf(s,e){const t=zt[s];if(!e)return{x:-t.length*.44,z:0};let n=e-1;for(let i=0;i<t.lines.length;i++){const r=t.lines[i];if(n<r)return{x:-t.length*(.31-i*.23/Math.max(1,t.lines.length-1)),z:(n-(r-1)/2)*t.width/(r+1)};n-=r}return{x:0,z:0}}const qt=60,f0=6,p0=270,gi=1/qt,Gr=.86,At=(s,e,t)=>Math.min(t,Math.max(e,s)),Ks=(s,e)=>Math.hypot(s.x-e.x,s.z-e.z),Jr=s=>s===0?1:-1,Ao=s=>s===0?1:0,vh=(s=0,e=0)=>({x:s,y:.33,z:e,vx:0,vy:0,vz:0,owner:null,lock:0}),m0=s=>s==="11v11"?90:30,fr=(s,e=6)=>m0(s)*60*qt/e;function Fa(s,e="park"){const t={format:s,venue:e,tick:0,round:1,remainingTicks:fr(s),restartTicks:0,score:[0,0],players:[],ball:vh(),pause:0,event:null};return al(t,0),t}function al(s,e){const t=zt[s.format];s.players=Array.from({length:t.count*2},(n,i)=>{var l,h;const r=i<t.count?0:1,o=i%t.count,a=Rf(s.format,o),c=r===e&&o===t.count-1;return{id:i,team:r,keeper:o===0,x:c?-.65*Jr(r):a.x*Jr(r),z:c?0:a.z,vx:0,vz:0,facing:r===0?0:Math.PI,ack:((l=s.players[i])==null?void 0:l.ack)??0,held:((h=s.players[i])==null?void 0:h.held)??0,cooldown:0,move:"run",animation:0}}),s.ball=vh(),s.ball.owner=e*t.count+t.count-1,s.lastTouch=e,s.offside=void 0,s.restart=void 0}function ic(s,e,t,n,i){s.restart={kind:e,team:t,x:n,z:i},s.ball=vh(n,i),s.offside=void 0,s.pause=54}function g0(s){const e=s.restart,{team:t,kind:n,x:i,z:r}=e,a=s.players.filter(g=>g.team===t&&g.keeper===(n==="goalKick")).reduce((g,x)=>Ks(x,e)<Ks(g,e)?x:g),c=s.players.filter(g=>g.team===t&&g!==a&&!g.keeper).reduce((g,x)=>Ks(x,e)<Ks(g,e)?x:g),l=c.x-i,h=c.z-r,u=Math.hypot(l,h),d=u||1,f=At(u*1.55,5,17);Object.assign(a,{x:i,z:r,facing:Math.atan2(h,l),vx:0,vz:0,animation:16,move:n==="throwIn"?"throw":"kick"}),Object.assign(s.ball,{vx:l/d*f,vz:h/d*f,vy:n==="offside"?.8:4,lock:14,y:n==="throwIn"?1.8:.34}),s.lastTouch=t,s.restart=void 0}function mu(s,e){const t=Jr(e.team),n=s.players.filter(r=>r.team!==e.team).map(r=>r.x*t).sort((r,o)=>o-r),i=Math.max(0,s.ball.x*t,n[1]);s.offside=s.players.filter(r=>r.team===e.team&&r!==e&&r.x*t>i+.12).map(r=>r.id)}function cl(s,e,t,n=!1){const i=Math.max(1,Math.hypot(e.x,e.z)),r=(e.buttons&rt.dash?10.6:7.2)*(n?.88:1);s.move==="bicycle"?(s.vx*=Gr,s.vz*=Gr):(s.vx+=(e.x/i*r-s.vx)*.24,s.vz+=(e.z/i*r-s.vz)*.24,!(s.move==="kick"&&s.animation>=10)&&Math.hypot(e.x,e.z)>.15&&(s.facing=Math.atan2(e.z,e.x))),s.x=At(s.x+s.vx*gi,-t.length/2+.35,t.length/2-.35),s.z=At(s.z+s.vz*gi,-t.width/2+.35,t.width/2-.35),s.ack=e.seq}const Vr=8,Ta=24,x0=gi*Gr*(1-Gr**Vr)/(1-Gr);function gu(s,e){for(const t of s.players){const n=e.get(t.id)??Qn;t.ack=n.seq,t.held=n.buttons}}function v0(s,e){var o,a;if(s.tick++,s.remainingTicks===0){if(gu(s,e),s.pause>0){s.pause--;return}--s.restartTicks===0&&(s.round++,s.remainingTicks=fr(s.format),s.score=[0,0],s.finishReason=void 0,s.pause=0,s.event=null,al(s,s.round%2===0?1:0));return}if(s.pause>0){gu(s,e),--s.pause===0&&(s.restart?g0(s):al(s,((o=s.event)==null?void 0:o.team)===0?1:0));return}s.remainingTicks--;const t=zt[s.format],n=s.ball,i=t.count>=5,r=(c,l,h,u)=>{s.event={id:s.tick,kind:c,team:l,actor:h,receiver:u,point:h===void 0?void 0:{x:n.x,y:n.y,z:n.z}}};n.lock=Math.max(0,n.lock-1);for(const c of s.players){const l=e.get(c.id)??Qn,h=l.buttons&~c.held;c.held=l.buttons,c.cooldown=Math.max(0,c.cooldown-1),c.animation>0&&--c.animation===0&&(c.move="run"),cl(c,l,t,n.owner===c.id);const u=Ks(c,n),d=c.move==="bicycle"&&c.animation===Ta-Vr&&u<3.6&&n.y>.7&&n.y<4;if(i&&s.remainingTicks>0&&!n.lock&&n.owner===null&&((a=s.offside)!=null&&a.includes(c.id))&&(d||c.move!=="bicycle"&&u<.96&&n.y<.8)){ic(s,"offside",Ao(c.team),c.x,c.z);return}const f=n.owner;if(c.keeper&&n.owner===null&&u<1.65&&n.y<2.35&&Math.abs(c.x)>t.length*.32&&Math.hypot(n.vx,n.vz)>7&&!n.lock&&(n.owner=c.id,n.lock=22,r("save",c.team)),c.move!=="bicycle"&&n.owner===null&&n.y<.8&&u<.96&&!n.lock?(n.owner=c.id,n.lock=24):c.move!=="bicycle"&&n.owner!==null&&n.owner!==c.id&&s.players[n.owner].team!==c.team&&u<1.2&&l.buttons&rt.dash&&!n.lock&&(n.owner=c.id,n.lock=28),n.owner===c.id&&f!==c.id&&(s.lastTouch=c.team,s.offside=void 0),d&&n.owner===null&&!n.lock){const M=Jr(c.team)*t.length/2-n.x,C=-n.z*.88,U=Math.hypot(M,C)||1;n.vx=M/U*29,n.vz=C/U*29,n.vy=2.4,n.lock=14,s.lastTouch=c.team,i&&mu(s,c),r("bicycle",c.team,c.id)}if(!h||c.cooldown)continue;if(h&rt.shot&&n.owner===null&&u<2.5&&n.y>.95&&n.y<3.7){const M=n.x+n.vx*Vr*gi-c.x,C=n.z+n.vz*Vr*gi-c.z,U=Math.hypot(M,C);if(U>.15){c.facing=Math.atan2(C,M);const k=At(U-.72,0,.95)/x0;c.vx=M/U*k,c.vz=C/U*k}c.move="bicycle",c.animation=Ta,c.cooldown=30;continue}if(n.owner!==c.id)continue;const g=h&rt.shot?"shot":h&rt.chip?"chip":h&rt.thru?"thru":h&rt.pass?"pass":null;if(!g)continue;const x=Jr(c.team),p=s.players.filter(M=>M.team===c.team&&M.id!==c.id&&!M.keeper),m=Math.hypot(l.x,l.z)>.25?l.x:x,_=l.z,v=M=>Ks(M,c)-(M.x-c.x)*m*.8-(M.z-c.z)*_*.8;p.sort((M,C)=>v(M)-v(C));const y=p[0],E=g==="chip"&&(l.buttons&rt.dash)!==0&&!c.keeper,S=g==="shot"?x*t.length/2-c.x:E?Math.cos(c.facing):y.x-c.x+(g==="thru"?x*5:0),R=g==="shot"?At(c.z*.2+_*t.goal*.28,-t.goal*.43,t.goal*.43)-c.z:E?Math.sin(c.facing):y.z-c.z+y.vz*.22,A=Math.hypot(S,R)||1,b=g==="shot"?24:g==="thru"?At(A*1.6,13,23):E?3.2:g==="chip"?At(A/.95,6,21):At(A*2,8,22);s.lastTouch=c.team,i&&mu(s,c),n.x=c.x+S/A*.9,n.z=c.z+R/A*.9,n.y=.38,n.owner=null,n.vx=S/A*b,n.vz=R/A*b,n.vy=g==="chip"?7.6:g==="shot"?1.8:0,n.lock=g==="shot"?8:7,c.move="kick",c.animation=16,c.cooldown=E?10:20,(S!==0||R!==0)&&(c.facing=Math.atan2(R,S)),r(g,c.team,c.id,g==="shot"||E?void 0:y.id)}if(n.owner!==null){const c=s.players[n.owner];n.x=c.x+Math.cos(c.facing)*.68,n.z=c.z+Math.sin(c.facing)*.68,n.y=.33,n.vx=c.vx,n.vz=c.vz,n.vy=0}else n.x+=n.vx*gi,n.z+=n.vz*gi,n.y+=n.vy*gi,n.vy-=15*gi,n.y<=.33&&(n.y=.33,n.vy=n.vy<-1.7?-n.vy*.37:0,n.vx*=.982,n.vz*=.982);if(Math.abs(n.z)>t.width/2){if(i&&s.remainingTicks>0){ic(s,"throwIn",Ao(s.lastTouch??0),At(n.x,-t.length/2+.4,t.length/2-.4),Math.sign(n.z)*(t.width/2-.36));return}n.z=At(n.z,-t.width/2,t.width/2),n.vz*=-.76,n.owner=null}if(Math.abs(n.x)>t.length/2)if(Math.abs(n.z)<t.goal/2-.2&&n.y<2.65){const c=n.x>0?0:1;s.score[c]++,s.pause=p0;for(const l of s.players)l.team===c&&(l.move="celebrate");r("goal",c),s.score[c]>=5&&(s.remainingTicks=0,s.finishReason="firstToFive")}else if(i&&s.remainingTicks>0){const c=n.x>0?0:1,l=s.lastTouch===Ao(c);ic(s,l?"corner":"goalKick",l?c:Ao(c),Math.sign(n.x)*(t.length/2-(l?.36:4.4)),l?Math.sign(n.z||1)*(t.width/2-.36):0);return}else n.x=At(n.x,-t.length/2,t.length/2),n.vx*=-.76,n.owner=null;if(s.remainingTicks===0){s.finishReason??(s.finishReason="time"),s.restartTicks=f0*qt,n.vx=n.vy=n.vz=0;for(const c of s.players)c.vx=c.vz=0,c.move="run",c.animation=0}}const jn=(s,e)=>Math.hypot(s.x-e.x,s.z-e.z);function ys(s,e,t=0){const n=e.x-s.x,i=e.z-s.z,r=Math.max(.9,Math.hypot(n,i));return{x:n/r,z:i/r,buttons:t,seq:0}}function y0(s,e,t="street"){var l;const n=new Map(e),i=zt[s.format],r=s.ball,o=r.owner===null?null:s.players[r.owner],a=At((t==="rookie"?.12:t==="champions"?.36:.22)+Math.max(0,r.y-.6)*.12,.12,.62),c={x:At(r.x+r.vx*a,-i.length*.47,i.length*.47),z:At(r.z+r.vz*a,-i.width*.47,i.width*.47)};for(const h of[0,1]){const u=h===0?1:-1,d=-u*i.length/2,f=s.players.filter(v=>v.team===h),g=f.filter(v=>!v.keeper),x=s.players.filter(v=>v.team!==h),p=g.filter(v=>!e.has(v.id)),m=!o&&((l=s.event)==null?void 0:l.team)===h&&s.tick-s.event.id<65?s.event.receiver:void 0,_=p.find(v=>v.id===m)??p.reduce((v,y)=>!v||jn(y,c)<jn(v,c)?y:v,void 0);for(const v of f){if(e.has(v.id))continue;if((o==null?void 0:o.id)===v.id){const A=x.some(k=>jn(k,v)<2.8),b=g.filter(k=>k!==v&&jn(k,v)>2).map(k=>{const B=Math.min(7,...x.map(J=>jn(J,k))),X={x:(v.x+k.x)*.5,z:(v.z+k.z)*.5},V=Math.min(6,...x.map(J=>jn(J,X)));return{q:k,value:B+V+At((k.x-v.x)*u*.18,-3,3)-jn(v,k)*.1,clearance:V}}).sort((k,B)=>B.value-k.value)[0],M=i.length/2-v.x*u;let C=0;!v.cooldown&&s.tick>(t==="rookie"?42:t==="champions"?8:20)&&(v.keeper?C=A?rt.chip:rt.pass:M<Math.min(i.length*(t==="champions"?.48:.4),t==="champions"?25:21)&&Math.abs(v.z)<i.width*.39?C=rt.shot:A&&b?C=b.clearance<2?rt.chip:(b.q.x-v.x)*u>3?rt.thru:rt.pass:(v.x-d)*u<i.length*.29&&s.tick%32===0&&(C=rt.pass));const U=C===rt.shot?(v.z>0?-1:1)*i.width*.48:v.z*.65;if(b&&C&&C!==rt.shot&&!(v.held&C)){n.set(v.id,ys(v,b.q,C));continue}n.set(v.id,ys(v,{x:u*i.length*.48,z:U},C&~v.held||rt.dash));continue}if(v.keeper){const A=(r.x-d)*u<Math.min(i.length*.22,12),b=!o&&A&&r.y<1.35&&jn(v,c)<(i.count>=7?7:5),M=r.vx*u<-4?r.z+r.vz*At((d-r.x)/r.vx,0,.44):r.z,C={x:d+u*Math.min(i.length*.09,Math.max(1.25,Math.abs(r.x-d)*.16)),z:At(M,-i.goal*.43,i.goal*.43)};n.set(v.id,ys(v,b?c:C,b?rt.dash:0));continue}if(v===_&&!o&&u*r.x>0&&r.y>.95&&r.y<2.9&&jn(v,r)<(t==="rookie"?1.35:t==="champions"?3.1:2.15)&&!v.cooldown&&!(v.held&rt.shot)){n.set(v.id,ys(v,c,rt.shot));continue}if(v===_&&(o==null?void 0:o.team)!==h&&(t!=="rookie"||jn(v,o??c)<13)){const A=o?{x:o.x+o.vx*.16,z:o.z+o.vz*.16}:c;n.set(v.id,ys(v,A,rt.dash));continue}const y=Rf(s.format,v.id%i.count),E=(o==null?void 0:o.team)===h,S=y.x+At(r.x*u*.5,-i.length*.12,i.length*.23)+(E?i.length*.2:0),R=y.z||(v.id%2===0?-1:1)*i.width*.29;n.set(v.id,ys(v,{x:u*S,z:At(R+(E?.2:.34)*r.z,-i.width*.45,i.width*.45)}))}}return n}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yh="174",_0=0,xu=1,M0=2,Cf=1,Pf=2,fi=3,bi=0,Kt=1,nn=2,Gi=0,$s=1,vu=2,yu=3,_u=4,b0=5,as=100,S0=101,w0=102,T0=103,E0=104,A0=200,R0=201,C0=202,P0=203,ll=204,hl=205,L0=206,I0=207,D0=208,N0=209,k0=210,U0=211,O0=212,F0=213,z0=214,ul=0,dl=1,fl=2,nr=3,pl=4,ml=5,gl=6,xl=7,_h=0,B0=1,H0=2,Vi=0,G0=1,V0=2,W0=3,Lf=4,X0=5,q0=6,K0=7,Mu="attached",j0="detached",If=300,ir=301,sr=302,vl=303,yl=304,za=306,Si=1e3,zi=1001,Ea=1002,sn=1003,Df=1004,Fr=1005,Mn=1006,ua=1007,xi=1008,wi=1009,Nf=1010,kf=1011,Qr=1012,Mh=1013,fs=1014,Hn=1015,go=1016,bh=1017,Sh=1018,rr=1020,Uf=35902,Of=1021,Ff=1022,Pn=1023,zf=1024,Bf=1025,Zs=1026,or=1027,Ba=1028,wh=1029,Hf=1030,Th=1031,Eh=1033,da=33776,fa=33777,pa=33778,ma=33779,_l=35840,Ml=35841,bl=35842,Sl=35843,wl=36196,Tl=37492,El=37496,Al=37808,Rl=37809,Cl=37810,Pl=37811,Ll=37812,Il=37813,Dl=37814,Nl=37815,kl=37816,Ul=37817,Ol=37818,Fl=37819,zl=37820,Bl=37821,ga=36492,Hl=36494,Gl=36495,Gf=36283,Vl=36284,Wl=36285,Xl=36286,eo=2300,to=2301,sc=2302,bu=2400,Su=2401,wu=2402,Y0=2500,$0=0,Vf=1,ql=2,Z0=3200,Wf=3201,Ha=0,J0=1,Oi="",St="srgb",un="srgb-linear",Aa="linear",Mt="srgb",_s=7680,Tu=519,Q0=512,em=513,tm=514,Xf=515,nm=516,im=517,sm=518,rm=519,Kl=35044,Eu=35048,Au="300 es",vi=2e3,Ra=2001;class pr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ru=1234567;const Wr=Math.PI/180,ar=180/Math.PI;function Vn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qt[s&255]+Qt[s>>8&255]+Qt[s>>16&255]+Qt[s>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]).toLowerCase()}function Qe(s,e,t){return Math.max(e,Math.min(t,s))}function Ah(s,e){return(s%e+e)%e}function om(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function am(s,e,t){return s!==e?(t-s)/(e-s):0}function Xr(s,e,t){return(1-t)*s+t*e}function cm(s,e,t,n){return Xr(s,e,1-Math.exp(-t*n))}function lm(s,e=1){return e-Math.abs(Ah(s,e*2)-e)}function hm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function um(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function dm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function fm(s,e){return s+Math.random()*(e-s)}function pm(s){return s*(.5-Math.random())}function mm(s){s!==void 0&&(Ru=s);let e=Ru+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gm(s){return s*Wr}function xm(s){return s*ar}function vm(s){return(s&s-1)===0&&s!==0}function ym(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function _m(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Mm(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*g,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*g,a*l);break;case"ZYZ":s.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Bn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function vt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Y={DEG2RAD:Wr,RAD2DEG:ar,generateUUID:Vn,clamp:Qe,euclideanModulo:Ah,mapLinear:om,inverseLerp:am,lerp:Xr,damp:cm,pingpong:lm,smoothstep:hm,smootherstep:um,randInt:dm,randFloat:fm,randFloatSpread:pm,seededRandom:mm,degToRad:gm,radToDeg:xm,isPowerOfTwo:vm,ceilPowerOfTwo:ym,floorPowerOfTwo:_m,setQuaternionFromProperEuler:Mm,normalize:vt,denormalize:Bn};class ue{constructor(e=0,t=0){ue.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ye{constructor(e,t,n,i,r,o,a,c,l){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],x=i[0],p=i[3],m=i[6],_=i[1],v=i[4],y=i[7],E=i[2],S=i[5],R=i[8];return r[0]=o*x+a*_+c*E,r[3]=o*p+a*v+c*S,r[6]=o*m+a*y+c*R,r[1]=l*x+h*_+u*E,r[4]=l*p+h*v+u*S,r[7]=l*m+h*y+u*R,r[2]=d*x+f*_+g*E,r[5]=d*p+f*v+g*S,r[8]=d*m+f*y+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,g=t*u+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=u*x,e[1]=(i*l-h*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(h*t-i*c)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*c-l*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(rc.makeScale(e,t)),this}rotate(e){return this.premultiply(rc.makeRotation(-e)),this}translate(e,t){return this.premultiply(rc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const rc=new Ye;function qf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function no(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function bm(){const s=no("canvas");return s.style.display="block",s}const Cu={};function is(s){s in Cu||(Cu[s]=!0,console.warn(s))}function Sm(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function wm(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Tm(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Pu=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lu=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Em(){const s={enabled:!0,workingColorSpace:un,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Mt&&(i.r=_i(i.r),i.g=_i(i.g),i.b=_i(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(i.r=Js(i.r),i.g=Js(i.g),i.b=Js(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Oi?Aa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[un]:{primaries:e,whitePoint:n,transfer:Aa,toXYZ:Pu,fromXYZ:Lu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:St},outputColorSpaceConfig:{drawingBufferColorSpace:St}},[St]:{primaries:e,whitePoint:n,transfer:Mt,toXYZ:Pu,fromXYZ:Lu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:St}}}),s}const ot=Em();function _i(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Js(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ms;class Am{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ms===void 0&&(Ms=no("canvas")),Ms.width=e.width,Ms.height=e.height;const n=Ms.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ms}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=no("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rm=0;class Rh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rm++}),this.uuid=Vn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(oc(i[o].image)):r.push(oc(i[o]))}else r=oc(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function oc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Am.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Cm=0;class Bt extends pr{constructor(e=Bt.DEFAULT_IMAGE,t=Bt.DEFAULT_MAPPING,n=zi,i=zi,r=Mn,o=xi,a=Pn,c=wi,l=Bt.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Vn(),this.name="",this.source=new Rh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==If)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Si:e.x=e.x-Math.floor(e.x);break;case zi:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Si:e.y=e.y-Math.floor(e.y);break;case zi:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bt.DEFAULT_IMAGE=null;Bt.DEFAULT_MAPPING=If;Bt.DEFAULT_ANISOTROPY=1;class at{constructor(e=0,t=0,n=0,i=1){at.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],x=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,y=(f+1)/2,E=(m+1)/2,S=(h+d)/4,R=(u+x)/4,A=(g+p)/4;return v>y&&v>E?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=S/n,r=R/n):y>E?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=A/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=R/r,i=A/r),this.set(n,i,r,t),this}let _=Math.sqrt((p-g)*(p-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(u-x)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Pm extends pr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new at(0,0,e,t),this.scissorTest=!1,this.viewport=new at(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Bt(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Rh(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ps extends Pm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Kf extends Bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lm extends Bt{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class In{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||c!==d||l!==f||h!==g){let p=1-a;const m=c*d+l*f+h*g+u*x,_=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const E=Math.sqrt(v),S=Math.atan2(E,m*_);p=Math.sin(p*S)/E,a=Math.sin(a*S)/E}const y=a*_;if(c=c*p+d*y,l=l*p+f*y,h=h*p+g*y,u=u*p+x*y,p===1-a){const E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,n=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Iu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Iu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ac.copy(this).projectOnVector(e),this.sub(ac)}reflect(e){return this.sub(ac.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ac=new P,Iu=new In;class Ti{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ro.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ro.copy(n.boundingBox)),Ro.applyMatrix4(e.matrixWorld),this.union(Ro)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Mr),Co.subVectors(this.max,Mr),bs.subVectors(e.a,Mr),Ss.subVectors(e.b,Mr),ws.subVectors(e.c,Mr),Ai.subVectors(Ss,bs),Ri.subVectors(ws,Ss),Yi.subVectors(bs,ws);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Yi.z,Yi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Yi.z,0,-Yi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Yi.y,Yi.x,0];return!cc(t,bs,Ss,ws,Co)||(t=[1,0,0,0,1,0,0,0,1],!cc(t,bs,Ss,ws,Co))?!1:(Po.crossVectors(Ai,Ri),t=[Po.x,Po.y,Po.z],cc(t,bs,Ss,ws,Co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const oi=[new P,new P,new P,new P,new P,new P,new P,new P],Un=new P,Ro=new Ti,bs=new P,Ss=new P,ws=new P,Ai=new P,Ri=new P,Yi=new P,Mr=new P,Co=new P,Po=new P,$i=new P;function cc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){$i.fromArray(s,r);const a=i.x*Math.abs($i.x)+i.y*Math.abs($i.y)+i.z*Math.abs($i.z),c=e.dot($i),l=t.dot($i),h=n.dot($i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Im=new Ti,br=new P,lc=new P;class Kn{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Im.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);const t=br.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(br,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(lc)),this.expandByPoint(br.copy(e.center).sub(lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ai=new P,hc=new P,Lo=new P,Ci=new P,uc=new P,Io=new P,dc=new P;class Ga{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){hc.copy(e).add(t).multiplyScalar(.5),Lo.copy(t).sub(e).normalize(),Ci.copy(this.origin).sub(hc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(Lo),a=Ci.dot(this.direction),c=-Ci.dot(Lo),l=Ci.lengthSq(),h=Math.abs(1-o*o);let u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=r*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(hc).addScaledVector(Lo,d),f}intersectSphere(e,t){ai.subVectors(e.center,this.origin);const n=ai.dot(this.direction),i=ai.dot(ai)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,i,r){uc.subVectors(t,e),Io.subVectors(n,e),dc.crossVectors(uc,Io);let o=this.direction.dot(dc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,e);const c=a*this.direction.dot(Io.crossVectors(Ci,Io));if(c<0)return null;const l=a*this.direction.dot(uc.cross(Ci));if(l<0||c+l>o)return null;const h=-a*Ci.dot(dc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Oe{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,g,x,p){Oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,g,x,p)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,g,x,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Ts.setFromMatrixColumn(e,0).length(),r=1/Ts.setFromMatrixColumn(e,1).length(),o=1/Ts.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*h,f=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,g=l*h,x=l*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*h,f=o*u,g=a*h,x=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+x,t[1]=c*u,t[5]=x*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){const d=o*c,f=o*l,g=a*c,x=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dm,e,Nm)}lookAt(e,t,n){const i=this.elements;return vn.subVectors(e,t),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Pi.crossVectors(n,vn),Pi.lengthSq()===0&&(Math.abs(n.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Pi.crossVectors(n,vn)),Pi.normalize(),Do.crossVectors(vn,Pi),i[0]=Pi.x,i[4]=Do.x,i[8]=vn.x,i[1]=Pi.y,i[5]=Do.y,i[9]=vn.y,i[2]=Pi.z,i[6]=Do.z,i[10]=vn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],x=n[6],p=n[10],m=n[14],_=n[3],v=n[7],y=n[11],E=n[15],S=i[0],R=i[4],A=i[8],b=i[12],M=i[1],C=i[5],U=i[9],k=i[13],B=i[2],X=i[6],V=i[10],J=i[14],H=i[3],re=i[7],fe=i[11],pe=i[15];return r[0]=o*S+a*M+c*B+l*H,r[4]=o*R+a*C+c*X+l*re,r[8]=o*A+a*U+c*V+l*fe,r[12]=o*b+a*k+c*J+l*pe,r[1]=h*S+u*M+d*B+f*H,r[5]=h*R+u*C+d*X+f*re,r[9]=h*A+u*U+d*V+f*fe,r[13]=h*b+u*k+d*J+f*pe,r[2]=g*S+x*M+p*B+m*H,r[6]=g*R+x*C+p*X+m*re,r[10]=g*A+x*U+p*V+m*fe,r[14]=g*b+x*k+p*J+m*pe,r[3]=_*S+v*M+y*B+E*H,r[7]=_*R+v*C+y*X+E*re,r[11]=_*A+v*U+y*V+E*fe,r[15]=_*b+v*k+y*J+E*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],p=e[11],m=e[15];return g*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+x*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+p*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+m*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],p=e[14],m=e[15],_=u*p*l-x*d*l+x*c*f-a*p*f-u*c*m+a*d*m,v=g*d*l-h*p*l-g*c*f+o*p*f+h*c*m-o*d*m,y=h*x*l-g*u*l+g*a*f-o*x*f-h*a*m+o*u*m,E=g*u*c-h*x*c-g*a*d+o*x*d+h*a*p-o*u*p,S=t*_+n*v+i*y+r*E;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/S;return e[0]=_*R,e[1]=(x*d*r-u*p*r-x*i*f+n*p*f+u*i*m-n*d*m)*R,e[2]=(a*p*r-x*c*r+x*i*l-n*p*l-a*i*m+n*c*m)*R,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*R,e[4]=v*R,e[5]=(h*p*r-g*d*r+g*i*f-t*p*f-h*i*m+t*d*m)*R,e[6]=(g*c*r-o*p*r-g*i*l+t*p*l+o*i*m-t*c*m)*R,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*R,e[8]=y*R,e[9]=(g*u*r-h*x*r-g*n*f+t*x*f+h*n*m-t*u*m)*R,e[10]=(o*x*r-g*a*r+g*n*l-t*x*l-o*n*m+t*a*m)*R,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*R,e[12]=E*R,e[13]=(h*x*i-g*u*i+g*n*d-t*x*d-h*n*p+t*u*p)*R,e[14]=(g*a*i-o*x*i-g*n*c+t*x*c+o*n*p-t*a*p)*R,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*R,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,g=r*u,x=o*h,p=o*u,m=a*u,_=c*l,v=c*h,y=c*u,E=n.x,S=n.y,R=n.z;return i[0]=(1-(x+m))*E,i[1]=(f+y)*E,i[2]=(g-v)*E,i[3]=0,i[4]=(f-y)*S,i[5]=(1-(d+m))*S,i[6]=(p+_)*S,i[7]=0,i[8]=(g+v)*R,i[9]=(p-_)*R,i[10]=(1-(d+x))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Ts.set(i[0],i[1],i[2]).length();const o=Ts.set(i[4],i[5],i[6]).length(),a=Ts.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],On.copy(this);const l=1/r,h=1/o,u=1/a;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,t.setFromRotationMatrix(On),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=vi){const c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,g;if(a===vi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ra)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=vi){const c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*l,f=(n+i)*h;let g,x;if(a===vi)g=(o+r)*u,x=-2*u;else if(a===Ra)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Ts=new P,On=new Oe,Dm=new P(0,0,0),Nm=new P(1,1,1),Pi=new P,Do=new P,vn=new P,Du=new Oe,Nu=new In;class wn{constructor(e=0,t=0,n=0,i=wn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Du.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Du,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nu.setFromEuler(this),this.setFromQuaternion(Nu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wn.DEFAULT_ORDER="XYZ";class jf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let km=0;const ku=new P,Es=new In,ci=new Oe,No=new P,Sr=new P,Um=new P,Om=new In,Uu=new P(1,0,0),Ou=new P(0,1,0),Fu=new P(0,0,1),zu={type:"added"},Fm={type:"removed"},As={type:"childadded",child:null},fc={type:"childremoved",child:null};class _t extends pr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:km++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_t.DEFAULT_UP.clone();const e=new P,t=new wn,n=new In,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Oe},normalMatrix:{value:new Ye}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=_t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(Uu,e)}rotateY(e){return this.rotateOnAxis(Ou,e)}rotateZ(e){return this.rotateOnAxis(Fu,e)}translateOnAxis(e,t){return ku.copy(e).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Uu,e)}translateY(e){return this.translateOnAxis(Ou,e)}translateZ(e){return this.translateOnAxis(Fu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?No.copy(e):No.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Sr,No,this.up):ci.lookAt(No,Sr,this.up),this.quaternion.setFromRotationMatrix(ci),i&&(ci.extractRotation(i.matrixWorld),Es.setFromRotationMatrix(ci),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zu),As.child=e,this.dispatchEvent(As),As.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Fm),fc.child=e,this.dispatchEvent(fc),fc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zu),As.child=e,this.dispatchEvent(As),As.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,e,Um),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sr,Om,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}_t.DEFAULT_UP=new P(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fn=new P,li=new P,pc=new P,hi=new P,Rs=new P,Cs=new P,Bu=new P,mc=new P,gc=new P,xc=new P,vc=new at,yc=new at,_c=new at;class Cn{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Fn.subVectors(e,t),i.cross(Fn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Fn.subVectors(i,t),li.subVectors(n,t),pc.subVectors(e,t);const o=Fn.dot(Fn),a=Fn.dot(li),c=Fn.dot(pc),l=li.dot(li),h=li.dot(pc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(o,hi.y),c.addScaledVector(a,hi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return vc.setScalar(0),yc.setScalar(0),_c.setScalar(0),vc.fromBufferAttribute(e,t),yc.fromBufferAttribute(e,n),_c.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(vc,r.x),o.addScaledVector(yc,r.y),o.addScaledVector(_c,r.z),o}static isFrontFacing(e,t,n,i){return Fn.subVectors(n,t),li.subVectors(e,t),Fn.cross(li).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Fn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Cn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Rs.subVectors(i,n),Cs.subVectors(r,n),mc.subVectors(e,n);const c=Rs.dot(mc),l=Cs.dot(mc);if(c<=0&&l<=0)return t.copy(n);gc.subVectors(e,i);const h=Rs.dot(gc),u=Cs.dot(gc);if(h>=0&&u<=h)return t.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Rs,o);xc.subVectors(e,r);const f=Rs.dot(xc),g=Cs.dot(xc);if(g>=0&&f<=g)return t.copy(r);const x=f*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(Cs,a);const p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Bu.subVectors(r,i),a=(u-h)/(u-h+(f-g)),t.copy(i).addScaledVector(Bu,a);const m=1/(p+x+d);return o=x*m,a=d*m,t.copy(n).addScaledVector(Rs,o).addScaledVector(Cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},ko={h:0,s:0,l:0};function Mc(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class se{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ot.workingColorSpace){if(e=Ah(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Mc(o,r,e+1/3),this.g=Mc(o,r,e),this.b=Mc(o,r,e-1/3)}return ot.toWorkingColorSpace(this,i),this}setStyle(e,t=St){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){const n=Yf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return ot.fromWorkingColorSpace(en.copy(this),e),Math.round(Qe(en.r*255,0,255))*65536+Math.round(Qe(en.g*255,0,255))*256+Math.round(Qe(en.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.fromWorkingColorSpace(en.copy(this),t);const n=en.r,i=en.g,r=en.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.fromWorkingColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=St){ot.fromWorkingColorSpace(en.copy(this),e);const t=en.r,n=en.g,i=en.b;return e!==St?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(ko);const n=Xr(Li.h,ko.h,t),i=Xr(Li.s,ko.s,t),r=Xr(Li.l,ko.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new se;se.NAMES=Yf;let zm=0;class bn extends pr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=$s,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=hl,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Tu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==$s&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ll&&(n.blendSrc=this.blendSrc),this.blendDst!==hl&&(n.blendDst=this.blendDst),this.blendEquation!==as&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Tu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(n.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ut extends bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ft=new P,Uo=new ue;let Bm=0;class Zt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Kl,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Uo.fromBufferAttribute(this,t),Uo.applyMatrix3(e),this.setXY(t,Uo.x,Uo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix3(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyMatrix4(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.applyNormalMatrix(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ft.fromBufferAttribute(this,t),Ft.transformDirection(e),this.setXYZ(t,Ft.x,Ft.y,Ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kl&&(e.usage=this.usage),e}}class Ch extends Zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class $f extends Zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ge extends Zt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let Hm=0;const An=new Oe,bc=new _t,Ps=new P,yn=new Ti,wr=new Ti,Wt=new P;class ft extends pr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hm++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qf(e)?$f:Ch)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return bc.lookAt(e),bc.updateMatrix(),this.applyMatrix4(bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ge(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Wt),Wt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Wt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];wr.setFromBufferAttribute(a),this.morphTargetsRelative?(Wt.addVectors(yn.min,wr.min),yn.expandByPoint(Wt),Wt.addVectors(yn.max,wr.max),yn.expandByPoint(Wt)):(yn.expandByPoint(wr.min),yn.expandByPoint(wr.max))}yn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Wt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Wt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Wt.fromBufferAttribute(a,l),c&&(Ps.fromBufferAttribute(e,l),Wt.add(Ps)),i=Math.max(i,n.distanceToSquared(Wt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Zt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<n.count;A++)a[A]=new P,c[A]=new P;const l=new P,h=new P,u=new P,d=new ue,f=new ue,g=new ue,x=new P,p=new P;function m(A,b,M){l.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,A),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),g.sub(d);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),p.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),a[A].add(x),a[b].add(x),a[M].add(x),c[A].add(p),c[b].add(p),c[M].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,b=_.length;A<b;++A){const M=_[A],C=M.start,U=M.count;for(let k=C,B=C+U;k<B;k+=3)m(e.getX(k+0),e.getX(k+1),e.getX(k+2))}const v=new P,y=new P,E=new P,S=new P;function R(A){E.fromBufferAttribute(i,A),S.copy(E);const b=a[A];v.copy(b),v.sub(E.multiplyScalar(E.dot(b))).normalize(),y.crossVectors(S,b);const C=y.dot(c[A])<0?-1:1;o.setXYZW(A,v.x,v.y,v.z,C)}for(let A=0,b=_.length;A<b;++A){const M=_[A],C=M.start,U=M.count;for(let k=C,B=C+U;k<B;k+=3)R(e.getX(k+0)),R(e.getX(k+1)),R(e.getX(k+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),x=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Wt.fromBufferAttribute(e,t),Wt.normalize(),e.setXYZ(t,Wt.x,Wt.y,Wt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,g=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?f=c[x]*a.data.stride+a.offset:f=c[x]*h;for(let m=0;m<h;m++)d[g++]=l[f++]}return new Zt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ft,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hu=new Oe,Zi=new Ga,Oo=new Kn,Gu=new P,Fo=new P,zo=new P,Bo=new P,Sc=new P,Ho=new P,Vu=new P,Go=new P;class tt extends _t{constructor(e=new ft,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Ho.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Sc.fromBufferAttribute(u,e),o?Ho.addScaledVector(Sc,h):Ho.addScaledVector(Sc.sub(t),h))}t.add(Ho)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oo.copy(n.boundingSphere),Oo.applyMatrix4(r),Zi.copy(e.ray).recast(e.near),!(Oo.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Oo,Gu)===null||Zi.origin.distanceToSquared(Gu)>(e.far-e.near)**2))&&(Hu.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(Hu),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=o[p.materialIndex],_=Math.max(p.start,f.start),v=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=_,E=v;y<E;y+=3){const S=a.getX(y),R=a.getX(y+1),A=a.getX(y+2);i=Vo(this,m,e,n,l,h,u,S,R,A),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const _=a.getX(p),v=a.getX(p+1),y=a.getX(p+2);i=Vo(this,o,e,n,l,h,u,_,v,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const p=d[g],m=o[p.materialIndex],_=Math.max(p.start,f.start),v=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let y=_,E=v;y<E;y+=3){const S=y,R=y+1,A=y+2;i=Vo(this,m,e,n,l,h,u,S,R,A),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const g=Math.max(0,f.start),x=Math.min(c.count,f.start+f.count);for(let p=g,m=x;p<m;p+=3){const _=p,v=p+1,y=p+2;i=Vo(this,o,e,n,l,h,u,_,v,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function Gm(s,e,t,n,i,r,o,a){let c;if(e.side===Kt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===bi,a),c===null)return null;Go.copy(a),Go.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(Go);return l<t.near||l>t.far?null:{distance:l,point:Go.clone(),object:s}}function Vo(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Fo),s.getVertexPosition(c,zo),s.getVertexPosition(l,Bo);const h=Gm(s,e,t,n,Fo,zo,Bo,Vu);if(h){const u=new P;Cn.getBarycoord(Vu,Fo,zo,Bo,u),i&&(h.uv=Cn.getInterpolatedAttribute(i,a,c,l,u,new ue)),r&&(h.uv1=Cn.getInterpolatedAttribute(r,a,c,l,u,new ue)),o&&(h.normal=Cn.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new P,materialIndex:0};Cn.getNormal(Fo,zo,Bo,d.normal),h.face=d,h.barycoord=u}return h}class pn extends ft{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ge(l,3)),this.setAttribute("normal",new Ge(h,3)),this.setAttribute("uv",new Ge(u,2));function g(x,p,m,_,v,y,E,S,R,A,b){const M=y/R,C=E/A,U=y/2,k=E/2,B=S/2,X=R+1,V=A+1;let J=0,H=0;const re=new P;for(let fe=0;fe<V;fe++){const pe=fe*C-k;for(let be=0;be<X;be++){const ze=be*M-U;re[x]=ze*_,re[p]=pe*v,re[m]=B,l.push(re.x,re.y,re.z),re[x]=0,re[p]=0,re[m]=S>0?1:-1,h.push(re.x,re.y,re.z),u.push(be/R),u.push(1-fe/A),J+=1}}for(let fe=0;fe<A;fe++)for(let pe=0;pe<R;pe++){const be=d+pe+X*fe,ze=d+pe+X*(fe+1),K=d+(pe+1)+X*(fe+1),le=d+(pe+1)+X*fe;c.push(be,ze,le),c.push(ze,K,le),H+=6}a.addGroup(f,H,b),f+=H,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function cr(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function cn(s){const e={};for(let t=0;t<s.length;t++){const n=cr(s[t]);for(const i in n)e[i]=n[i]}return e}function Vm(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Zf(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}const Wm={clone:cr,merge:cn};var Xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ti extends bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xm,this.fragmentShader=qm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=Vm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Jf extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=vi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ii=new P,Wu=new ue,Xu=new ue;class hn extends Jf{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=ar*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Wr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ar*2*Math.atan(Math.tan(Wr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,Wu,Xu),t.subVectors(Xu,Wu)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Wr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ls=-90,Is=1;class Km extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new hn(Ls,Is,e,t);i.layers=this.layers,this.add(i);const r=new hn(Ls,Is,e,t);r.layers=this.layers,this.add(r);const o=new hn(Ls,Is,e,t);o.layers=this.layers,this.add(o);const a=new hn(Ls,Is,e,t);a.layers=this.layers,this.add(a);const c=new hn(Ls,Is,e,t);c.layers=this.layers,this.add(c);const l=new hn(Ls,Is,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===vi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ra)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Qf extends Bt{constructor(e,t,n,i,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:ir,super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class jm extends ps{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Qf(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new pn(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:Gi});r.uniforms.tEquirect.value=t;const o=new tt(i,r),a=t.minFilter;return t.minFilter===xi&&(t.minFilter=Mn),new Km(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class Tt extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ym={type:"move"};class wc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const x of e.hand.values()){const p=t.getJointPose(x,n),m=this._getHandJoint(l,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ym)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Ph{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new se(e),this.near=t,this.far=n}clone(){return new Ph(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class $m extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ep{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Kl,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const an=new P;class io{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Bn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new io(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class tp extends bn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ds;const Tr=new P,Ns=new P,ks=new P,Us=new ue,Er=new ue,np=new Oe,Wo=new P,Ar=new P,Xo=new P,qu=new ue,Tc=new ue,Ku=new ue;class ip extends _t{constructor(e=new tp){if(super(),this.isSprite=!0,this.type="Sprite",Ds===void 0){Ds=new ft;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ep(t,5);Ds.setIndex([0,1,2,0,2,3]),Ds.setAttribute("position",new io(n,3,0,!1)),Ds.setAttribute("uv",new io(n,2,3,!1))}this.geometry=Ds,this.material=e,this.center=new ue(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ns.setFromMatrixScale(this.matrixWorld),np.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ns.multiplyScalar(-ks.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;qo(Wo.set(-.5,-.5,0),ks,o,Ns,i,r),qo(Ar.set(.5,-.5,0),ks,o,Ns,i,r),qo(Xo.set(.5,.5,0),ks,o,Ns,i,r),qu.set(0,0),Tc.set(1,0),Ku.set(1,1);let a=e.ray.intersectTriangle(Wo,Ar,Xo,!1,Tr);if(a===null&&(qo(Ar.set(-.5,.5,0),ks,o,Ns,i,r),Tc.set(0,1),a=e.ray.intersectTriangle(Wo,Xo,Ar,!1,Tr),a===null))return;const c=e.ray.origin.distanceTo(Tr);c<e.near||c>e.far||t.push({distance:c,point:Tr.clone(),uv:Cn.getInterpolation(Tr,Wo,Ar,Xo,qu,Tc,Ku,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function qo(s,e,t,n,i,r){Us.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Er.x=r*Us.x-i*Us.y,Er.y=i*Us.x+r*Us.y):Er.copy(Us),s.copy(e),s.x+=Er.x,s.y+=Er.y,s.applyMatrix4(np)}const ju=new P,Yu=new at,$u=new at,Zm=new P,Zu=new Oe,Ko=new P,Ec=new Kn,Ju=new Oe,Ac=new Ga;class jl extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Mu,this.bindMatrix=new Oe,this.bindMatrixInverse=new Oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ti),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ko),this.boundingBox.expandByPoint(Ko)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ko),this.boundingSphere.expandByPoint(Ko)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ec.copy(this.boundingSphere),Ec.applyMatrix4(i),e.ray.intersectsSphere(Ec)!==!1&&(Ju.copy(i).invert(),Ac.copy(e.ray).applyMatrix4(Ju),!(this.boundingBox!==null&&Ac.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ac)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new at,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Mu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===j0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;Yu.fromBufferAttribute(i.attributes.skinIndex,e),$u.fromBufferAttribute(i.attributes.skinWeight,e),ju.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=$u.getComponent(r);if(o!==0){const a=Yu.getComponent(r);Zu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Zm.copy(ju).applyMatrix4(Zu),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Lh extends _t{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ih extends Bt{constructor(e=null,t=1,n=1,i,r,o,a,c,l=sn,h=sn,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Qu=new Oe,Jm=new Oe;class Va{constructor(e=[],t=[]){this.uuid=Vn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Oe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:Jm;Qu.multiplyMatrices(a,t[r]),Qu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Va(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Ih(t,e,e,Pn,Hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Lh),this.bones.push(o),this.boneInverses.push(new Oe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Wi extends Zt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Os=new Oe,ed=new Oe,jo=[],td=new Ti,Qm=new Oe,Rr=new tt,Cr=new Kn;class Wn extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Qm)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ti),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),td.copy(e.boundingBox).applyMatrix4(Os),this.boundingBox.union(td)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Os),Cr.copy(e.boundingSphere).applyMatrix4(Os),this.boundingSphere.union(Cr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),e.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Os),ed.multiplyMatrices(n,Os),Rr.matrixWorld=ed,Rr.raycast(e,jo);for(let o=0,a=jo.length;o<a;o++){const c=jo[o];c.instanceId=r,c.object=this,t.push(c)}jo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ih(new Float32Array(i*this.count),i,this.count,Ba,Hn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Rc=new P,eg=new P,tg=new Ye;class ss{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Rc.subVectors(n,t).cross(eg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Rc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||tg.getNormalMatrix(e),i=this.coplanarPoint(Rc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ji=new Kn,Yo=new P;class Dh{constructor(e=new ss,t=new ss,n=new ss,i=new ss,r=new ss,o=new ss){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vi){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],g=i[9],x=i[10],p=i[11],m=i[12],_=i[13],v=i[14],y=i[15];if(n[0].setComponents(c-r,d-l,p-f,y-m).normalize(),n[1].setComponents(c+r,d+l,p+f,y+m).normalize(),n[2].setComponents(c+o,d+h,p+g,y+_).normalize(),n[3].setComponents(c-o,d-h,p-g,y-_).normalize(),n[4].setComponents(c-a,d-u,p-x,y-v).normalize(),t===vi)n[5].setComponents(c+a,d+u,p+x,y+v).normalize();else if(t===Ra)n[5].setComponents(a,u,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Yo.x=i.normal.x>0?e.max.x:e.min.x,Yo.y=i.normal.y>0?e.max.y:e.min.y,Yo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Wa extends bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Ca=new P,Pa=new P,nd=new Oe,Pr=new Ga,$o=new Kn,Cc=new P,id=new P;class Nh extends _t{constructor(e=new ft,t=new Wa){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ca.fromBufferAttribute(t,i-1),Pa.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ca.distanceTo(Pa);e.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(i),$o.radius+=r,e.ray.intersectsSphere($o)===!1)return;nd.copy(i).invert(),Pr.copy(e.ray).applyMatrix4(nd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,p=g-1;x<p;x+=l){const m=h.getX(x),_=h.getX(x+1),v=Zo(this,e,Pr,c,m,_,x);v&&t.push(v)}if(this.isLineLoop){const x=h.getX(g-1),p=h.getX(f),m=Zo(this,e,Pr,c,x,p,g-1);m&&t.push(m)}}else{const f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=f,p=g-1;x<p;x+=l){const m=Zo(this,e,Pr,c,x,x+1,x);m&&t.push(m)}if(this.isLineLoop){const x=Zo(this,e,Pr,c,g-1,f,g-1);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Zo(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(Ca.fromBufferAttribute(a,i),Pa.fromBufferAttribute(a,r),t.distanceSqToSegment(Ca,Pa,Cc,id)>n)return;Cc.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Cc);if(!(l<e.near||l>e.far))return{distance:l,point:id.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const sd=new P,rd=new P;class Xa extends Nh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)sd.fromBufferAttribute(t,i),rd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+sd.distanceTo(rd);e.setAttribute("lineDistance",new Ge(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ng extends Nh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class kh extends bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const od=new Oe,Yl=new Ga,Jo=new Kn,Qo=new P;class sp extends _t{constructor(e=new ft,t=new kh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(i),Jo.radius+=r,e.ray.intersectsSphere(Jo)===!1)return;od.copy(i).invert(),Yl.copy(e.ray).applyMatrix4(od);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=d,x=f;g<x;g++){const p=l.getX(g);Qo.fromBufferAttribute(u,p),ad(Qo,p,c,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,x=f;g<x;g++)Qo.fromBufferAttribute(u,g),ad(Qo,g,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ad(s,e,t,n,i,r,o){const a=Yl.distanceSqToPoint(s);if(a<t){const c=new P;Yl.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Ei extends Bt{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rp extends Bt{constructor(e,t,n,i,r,o,a,c,l,h=Zs){if(h!==Zs&&h!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Zs&&(n=fs),n===void 0&&h===or&&(n=rr),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:sn,this.minFilter=c!==void 0?c:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ni{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new ue:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new P,i=[],r=[],o=[],a=new P,c=new Oe;for(let f=0;f<=e;f++){const g=f/e;i[f]=this.getTangentAt(g,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Qe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Qe(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Uh extends ni{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ue){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class ig extends Uh{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Oh(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const ea=new P,Pc=new Oh,Lc=new Oh,Ic=new Oh;class op extends ni{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(ea.subVectors(i[0],i[1]).add(i[0]),l=ea);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ea.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ea),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),p<1e-4&&(p=x),Pc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,x,p),Lc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,x,p),Ic.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,x,p)}else this.curveType==="catmullrom"&&(Pc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Lc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Ic.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Pc.calc(c),Lc.calc(c),Ic.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function cd(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function sg(s,e){const t=1-s;return t*t*e}function rg(s,e){return 2*(1-s)*s*e}function og(s,e){return s*s*e}function qr(s,e,t,n){return sg(s,e)+rg(s,t)+og(s,n)}function ag(s,e){const t=1-s;return t*t*t*e}function cg(s,e){const t=1-s;return 3*t*t*s*e}function lg(s,e){return 3*(1-s)*s*s*e}function hg(s,e){return s*s*s*e}function Kr(s,e,t,n,i){return ag(s,e)+cg(s,t)+lg(s,n)+hg(s,i)}class ap extends ni{constructor(e=new ue,t=new ue,n=new ue,i=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ue){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Kr(e,i.x,r.x,o.x,a.x),Kr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ug extends ni{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Kr(e,i.x,r.x,o.x,a.x),Kr(e,i.y,r.y,o.y,a.y),Kr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class cp extends ni{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class dg extends ni{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lp extends ni{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(qr(e,i.x,r.x,o.x),qr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hp extends ni{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(qr(e,i.x,r.x,o.x),qr(e,i.y,r.y,o.y),qr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class up extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(cd(a,c.x,l.x,h.x,u.x),cd(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new ue().fromArray(i))}return this}}var $l=Object.freeze({__proto__:null,ArcCurve:ig,CatmullRomCurve3:op,CubicBezierCurve:ap,CubicBezierCurve3:ug,EllipseCurve:Uh,LineCurve:cp,LineCurve3:dg,QuadraticBezierCurve:lp,QuadraticBezierCurve3:hp,SplineCurve:up});class fg extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $l[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new $l[i.type]().fromJSON(i))}return this}}class pg extends fg{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new cp(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new lp(this.currentPoint.clone(),new ue(e,t),new ue(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new ap(this.currentPoint.clone(),new ue(e,t),new ue(n,i),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new up(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new Uh(e,t,n,i,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class qa extends ft{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Qe(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/t,u=new P,d=new ue,f=new P,g=new P,x=new P;let p=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:p=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),c.push(f.x,f.y,f.z),x.copy(g)}for(let _=0;_<=t;_++){const v=n+_*h*i,y=Math.sin(v),E=Math.cos(v);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*y,u.y=e[S].y,u.z=e[S].x*E,o.push(u.x,u.y,u.z),d.x=_/t,d.y=S/(e.length-1),a.push(d.x,d.y);const R=c[3*S+0]*y,A=c[3*S+1],b=c[3*S+0]*E;l.push(R,A,b)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){const y=v+_*e.length,E=y,S=y+e.length,R=y+e.length+1,A=y+1;r.push(E,S,A),r.push(R,A,S)}this.setIndex(r),this.setAttribute("position",new Ge(o,3)),this.setAttribute("uv",new Ge(a,2)),this.setAttribute("normal",new Ge(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new qa(e.points,e.segments,e.phiStart,e.phiLength)}}class Ka extends qa{constructor(e=1,t=1,n=4,i=8){const r=new pg;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Ka(e.radius,e.length,e.capSegments,e.radialSegments)}}class ja extends ft{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new P,h=new ue;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ge(o,3)),this.setAttribute("normal",new Ge(a,3)),this.setAttribute("uv",new Ge(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ja(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class gn extends ft{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const x=[],p=n/2;let m=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(d,3)),this.setAttribute("uv",new Ge(f,2));function _(){const y=new P,E=new P;let S=0;const R=(t-e)/n;for(let A=0;A<=r;A++){const b=[],M=A/r,C=M*(t-e)+e;for(let U=0;U<=i;U++){const k=U/i,B=k*c+a,X=Math.sin(B),V=Math.cos(B);E.x=C*X,E.y=-M*n+p,E.z=C*V,u.push(E.x,E.y,E.z),y.set(X,R,V).normalize(),d.push(y.x,y.y,y.z),f.push(k,1-M),b.push(g++)}x.push(b)}for(let A=0;A<i;A++)for(let b=0;b<r;b++){const M=x[b][A],C=x[b+1][A],U=x[b+1][A+1],k=x[b][A+1];(e>0||b!==0)&&(h.push(M,C,k),S+=3),(t>0||b!==r-1)&&(h.push(C,U,k),S+=3)}l.addGroup(m,S,0),m+=S}function v(y){const E=g,S=new ue,R=new P;let A=0;const b=y===!0?e:t,M=y===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,p*M,0),d.push(0,M,0),f.push(.5,.5),g++;const C=g;for(let U=0;U<=i;U++){const B=U/i*c+a,X=Math.cos(B),V=Math.sin(B);R.x=b*V,R.y=p*M,R.z=b*X,u.push(R.x,R.y,R.z),d.push(0,M,0),S.x=X*.5+.5,S.y=V*.5*M+.5,f.push(S.x,S.y),g++}for(let U=0;U<i;U++){const k=E+U,B=C+U;y===!0?h.push(B,B+1,k):h.push(B+1,B,k),A+=3}l.addGroup(m,A,y===!0?1:2),m+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ms extends gn{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new ms(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class xo extends ft{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Ge(r,3)),this.setAttribute("normal",new Ge(r.slice(),3)),this.setAttribute("uv",new Ge(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const v=new P,y=new P,E=new P;for(let S=0;S<t.length;S+=3)f(t[S+0],v),f(t[S+1],y),f(t[S+2],E),c(v,y,E,_)}function c(_,v,y,E){const S=E+1,R=[];for(let A=0;A<=S;A++){R[A]=[];const b=_.clone().lerp(y,A/S),M=v.clone().lerp(y,A/S),C=S-A;for(let U=0;U<=C;U++)U===0&&A===S?R[A][U]=b:R[A][U]=b.clone().lerp(M,U/C)}for(let A=0;A<S;A++)for(let b=0;b<2*(S-A)-1;b++){const M=Math.floor(b/2);b%2===0?(d(R[A][M+1]),d(R[A+1][M]),d(R[A][M])):(d(R[A][M+1]),d(R[A+1][M+1]),d(R[A+1][M]))}}function l(_){const v=new P;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){const _=new P;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];const y=p(_)/2/Math.PI+.5,E=m(_)/Math.PI+.5;o.push(y,1-E)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){const v=o[_+0],y=o[_+2],E=o[_+4],S=Math.max(v,y,E),R=Math.min(v,y,E);S>.9&&R<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,v){const y=_*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function g(){const _=new P,v=new P,y=new P,E=new P,S=new ue,R=new ue,A=new ue;for(let b=0,M=0;b<r.length;b+=9,M+=6){_.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),S.set(o[M+0],o[M+1]),R.set(o[M+2],o[M+3]),A.set(o[M+4],o[M+5]),E.copy(_).add(v).add(y).divideScalar(3);const C=p(E);x(S,M+0,_,C),x(R,M+2,v,C),x(A,M+4,y,C)}}function x(_,v,y,E){E<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=E/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xo(e.vertices,e.indices,e.radius,e.details)}}class Fh extends xo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Fh(e.radius,e.detail)}}class mg{static triangulate(e,t,n=2){const i=t&&t.length,r=i?t[0]*n:e.length;let o=dp(e,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let c,l,h,u,d,f,g;if(i&&(o=_g(e,t,o,n)),e.length>80*n){c=h=e[0],l=u=e[1];for(let x=n;x<r;x+=n)d=e[x],f=e[x+1],d<c&&(c=d),f<l&&(l=f),d>h&&(h=d),f>u&&(u=f);g=Math.max(h-c,u-l),g=g!==0?32767/g:0}return so(o,a,n,c,l,g,0),a}}function dp(s,e,t,n,i){let r,o;if(i===Lg(s,e,t,n)>0)for(r=e;r<t;r+=n)o=ld(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=ld(r,s[r],s[r+1],o);return o&&Ya(o,o.next)&&(oo(o),o=o.next),o}function gs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Ya(t,t.next)||Rt(t.prev,t,t.next)===0)){if(oo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function so(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Tg(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?xg(s,n,i,r):gg(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),oo(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=vg(gs(s),e,t),so(s,e,t,n,i,r,2)):o===2&&yg(s,e,t,n,i,r):so(gs(s),e,t,n,i,r,1);break}}}function gg(s){const e=s.prev,t=s,n=s.next;if(Rt(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=i>r?i>o?i:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l;let g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&js(i,a,r,c,o,l,g.x,g.y)&&Rt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function xg(s,e,t,n){const i=s.prev,r=s,o=s.next;if(Rt(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,x=a>c?a>l?a:l:c>l?c:l,p=h>u?h>d?h:d:u>d?u:d,m=Zl(f,g,e,t,n),_=Zl(x,p,e,t,n);let v=s.prevZ,y=s.nextZ;for(;v&&v.z>=m&&y&&y.z<=_;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&js(a,h,c,u,l,d,v.x,v.y)&&Rt(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==i&&y!==o&&js(a,h,c,u,l,d,y.x,y.y)&&Rt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=m;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=p&&v!==i&&v!==o&&js(a,h,c,u,l,d,v.x,v.y)&&Rt(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=p&&y!==i&&y!==o&&js(a,h,c,u,l,d,y.x,y.y)&&Rt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function vg(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!Ya(i,r)&&fp(i,n,n.next,r)&&ro(i,r)&&ro(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),oo(n),oo(n.next),n=s=r),n=n.next}while(n!==s);return gs(n)}function yg(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Rg(o,a)){let c=pp(o,a);o=gs(o,o.next),c=gs(c,c.next),so(o,e,t,n,i,r,0),so(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function _g(s,e,t,n){const i=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=dp(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Ag(l));for(i.sort(Mg),r=0;r<i.length;r++)t=bg(i[r],t);return t}function Mg(s,e){return s.x-e.x}function bg(s,e){const t=Sg(s,e);if(!t)return e;const n=pp(t,s);return gs(n,n.next),gs(t,t.next)}function Sg(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,u;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&js(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),ro(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&wg(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function wg(s,e){return Rt(s.prev,s,e.prev)<0&&Rt(e.next,s,s.next)<0}function Tg(s,e,t,n){let i=s;do i.z===0&&(i.z=Zl(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Eg(i)}function Eg(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function Zl(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Ag(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function js(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Rg(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Cg(s,e)&&(ro(s,e)&&ro(e,s)&&Pg(s,e)&&(Rt(s.prev,s,e.prev)||Rt(s,e.prev,e))||Ya(s,e)&&Rt(s.prev,s,s.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Ya(s,e){return s.x===e.x&&s.y===e.y}function fp(s,e,t,n){const i=na(Rt(s,e,t)),r=na(Rt(s,e,n)),o=na(Rt(t,n,s)),a=na(Rt(t,n,e));return!!(i!==r&&o!==a||i===0&&ta(s,t,e)||r===0&&ta(s,n,e)||o===0&&ta(t,s,n)||a===0&&ta(t,e,n))}function ta(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function na(s){return s>0?1:s<0?-1:0}function Cg(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&fp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ro(s,e){return Rt(s.prev,s,s.next)<0?Rt(s,e,s.next)>=0&&Rt(s,s.prev,e)>=0:Rt(s,e,s.prev)<0||Rt(s,s.next,e)<0}function Pg(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function pp(s,e){const t=new Jl(s.i,s.x,s.y),n=new Jl(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function ld(s,e,t,n){const i=new Jl(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function oo(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Jl(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Lg(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class La{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return La.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];hd(e),ud(n,e);let o=e.length;t.forEach(hd);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,ud(n,t[c]);const a=mg.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function hd(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function ud(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class $a extends xo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new $a(e.radius,e.detail)}}class zh extends xo{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new zh(e.radius,e.detail)}}class dn extends ft{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],x=[],p=[];for(let m=0;m<h;m++){const _=m*d-o;for(let v=0;v<l;v++){const y=v*u-r;g.push(y,-_,0),x.push(0,0,1),p.push(v/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<a;_++){const v=_+l*m,y=_+l*(m+1),E=_+1+l*(m+1),S=_+1+l*m;f.push(v,y,S),f.push(y,E,S)}this.setIndex(f),this.setAttribute("position",new Ge(g,3)),this.setAttribute("normal",new Ge(x,3)),this.setAttribute("uv",new Ge(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Nt extends ft{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new P,d=new P,f=[],g=[],x=[],p=[];for(let m=0;m<=n;m++){const _=[],v=m/n;let y=0;m===0&&o===0?y=.5/t:m===n&&c===Math.PI&&(y=-.5/t);for(let E=0;E<=t;E++){const S=E/t;u.x=-e*Math.cos(i+S*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(i+S*r)*Math.sin(o+v*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),p.push(S+y,1-v),_.push(l++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){const v=h[m][_+1],y=h[m][_],E=h[m+1][_],S=h[m+1][_+1];(m!==0||o>0)&&f.push(v,y,S),(m!==n-1||c<Math.PI)&&f.push(y,E,S)}this.setIndex(f),this.setAttribute("position",new Ge(g,3)),this.setAttribute("normal",new Ge(x,3)),this.setAttribute("uv",new Ge(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class rn extends ft{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const x=g/i*r,p=f/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(x),u.y=(e+t*Math.cos(p))*Math.sin(x),u.z=t*Math.sin(p),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const x=(i+1)*f+g-1,p=(i+1)*(f-1)+g-1,m=(i+1)*(f-1)+g,_=(i+1)*f+g;o.push(x,p,_),o.push(p,m,_)}this.setIndex(o),this.setAttribute("position",new Ge(a,3)),this.setAttribute("normal",new Ge(c,3)),this.setAttribute("uv",new Ge(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Bh extends ft{constructor(e=new hp(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,c=new P,l=new ue;let h=new P;const u=[],d=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ge(u,3)),this.setAttribute("normal",new Ge(d,3)),this.setAttribute("uv",new Ge(f,2));function x(){for(let v=0;v<t;v++)p(v);p(r===!1?t:0),_(),m()}function p(v){h=e.getPointAt(v/t,h);const y=o.normals[v],E=o.binormals[v];for(let S=0;S<=i;S++){const R=S/i*Math.PI*2,A=Math.sin(R),b=-Math.cos(R);c.x=b*y.x+A*E.x,c.y=b*y.y+A*E.y,c.z=b*y.z+A*E.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function m(){for(let v=1;v<=t;v++)for(let y=1;y<=i;y++){const E=(i+1)*(v-1)+(y-1),S=(i+1)*v+(y-1),R=(i+1)*v+y,A=(i+1)*(v-1)+y;g.push(E,S,A),g.push(S,R,A)}}function _(){for(let v=0;v<=t;v++)for(let y=0;y<=i;y++)l.x=v/t,l.y=y/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Bh(new $l[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class vo extends bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ii extends vo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class mp extends bn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new se(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Dn extends bn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gp extends bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Z0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ig extends bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function ia(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Dg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ng(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function dd(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function xp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class yo{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class kg extends yo{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bu,endingEnd:bu}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Su:r=e,a=2*t-n;break;case wu:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Su:o=e,c=2*n-t;break;case wu:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),x=g*g,p=x*g,m=-d*p+2*d*x-d*g,_=(1+d)*p+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*p+(1.5+f)*x+.5*g,y=f*p-f*x;for(let E=0;E!==a;++E)r[E]=m*o[h+E]+_*o[l+E]+v*o[c+E]+y*o[u+E];return r}}class Ug extends yo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}}class Og extends yo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class si{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ia(t,this.TimeBufferType),this.values=ia(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ia(e.times,Array),values:ia(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Og(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ug(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kg(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case eo:t=this.InterpolantFactoryMethodDiscrete;break;case to:t=this.InterpolantFactoryMethodLinear;break;case sc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return to;case this.InterpolantFactoryMethodSmooth:return sc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Dg(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===sc,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{const u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){const x=t[u+g];if(x!==t[d+g]||x!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=to;class mr extends si{constructor(e,t,n){super(e,t,n)}}mr.prototype.ValueTypeName="bool";mr.prototype.ValueBufferType=Array;mr.prototype.DefaultInterpolation=eo;mr.prototype.InterpolantFactoryMethodLinear=void 0;mr.prototype.InterpolantFactoryMethodSmooth=void 0;class vp extends si{}vp.prototype.ValueTypeName="color";class lr extends si{}lr.prototype.ValueTypeName="number";class Fg extends yo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let h=l+a;l!==h;l+=4)In.slerpFlat(r,0,o,l-a,o,l,c);return r}}class hr extends si{InterpolantFactoryMethodLinear(e){return new Fg(this.times,this.values,this.getValueSize(),e)}}hr.prototype.ValueTypeName="quaternion";hr.prototype.InterpolantFactoryMethodSmooth=void 0;class gr extends si{constructor(e,t,n){super(e,t,n)}}gr.prototype.ValueTypeName="string";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=eo;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;class ur extends si{}ur.prototype.ValueTypeName="vector";class zg{constructor(e="",t=-1,n=[],i=Y0){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Vn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Hg(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(si.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const h=Ng(c);c=dd(c,1,h),l=dd(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new lr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,g,x){if(f.length!==0){const p=[],m=[];xp(f,p,m,g),p.length!==0&&x.push(new u(d,p,m))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(const x in f){const p=[],m=[];for(let _=0;_!==d[g].morphTargets.length;++_){const v=d[g];p.push(v.time),m.push(v.morphTarget===x?1:0)}i.push(new lr(".morphTargetInfluence["+x+"]",p,m))}c=f.length*o}else{const f=".bones["+t[u].name+"]";n(ur,f+".position",d,"pos",i),n(hr,f+".quaternion",d,"rot",i),n(ur,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Bg(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return lr;case"vector":case"vector2":case"vector3":case"vector4":return ur;case"color":return vp;case"quaternion":return hr;case"bool":case"boolean":return mr;case"string":return gr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Hg(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=Bg(s.type);if(s.times===void 0){const t=[],n=[];xp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Bi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Gg{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const Vg=new Gg;class xr{constructor(e){this.manager=e!==void 0?e:Vg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}xr.DEFAULT_MATERIAL_NAME="__DEFAULT";const ui={};class Wg extends Error{constructor(e,t){super(e),this.response=t}}class yp extends xr{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Bi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ui[e]!==void 0){ui[e].push({onLoad:t,onProgress:n,onError:i});return}ui[e]=[],ui[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=ui[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let x=0;const p=new ReadableStream({start(m){_();function _(){u.read().then(({done:v,value:y})=>{if(v)m.close();else{x+=y.byteLength;const E=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let S=0,R=h.length;S<R;S++){const A=h[S];A.onProgress&&A.onProgress(E)}m.enqueue(y),_()}},v=>{m.error(v)})}}});return new Response(p)}else throw new Wg(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Bi.add(e,l);const h=ui[e];delete ui[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=ui[e];if(h===void 0)throw this.manager.itemError(e),l;delete ui[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class Xg extends xr{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Bi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=no("img");function c(){h(),Bi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class _p extends xr{constructor(e){super(e)}load(e,t,n,i){const r=new Bt,o=new Xg(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class Za extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new se(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class qg extends Za{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Dc=new Oe,fd=new P,pd=new P;class Hh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dh,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new at(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;fd.setFromMatrixPosition(e.matrixWorld),t.position.copy(fd),pd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pd),t.updateMatrixWorld(),Dc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Dc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Kg extends Hh{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=ar*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Mp extends Za{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Kg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const md=new Oe,Lr=new P,Nc=new P;class jg extends Hh{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ue(4,2),this._viewportCount=6,this._viewports=[new at(2,1,1,1),new at(0,1,1,1),new at(3,1,1,1),new at(1,1,1,1),new at(3,0,1,1),new at(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Lr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Lr),Nc.copy(n.position),Nc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Nc),n.updateMatrixWorld(),i.makeTranslation(-Lr.x,-Lr.y,-Lr.z),md.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(md)}}class Yg extends Za{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new jg}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Gh extends Jf{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class $g extends Hh{constructor(){super(new Gh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ql extends Za{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new $g}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class jr{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class Zg extends ft{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class Jg extends xr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Bi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Bi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Bi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Bi.add(e,c),r.manager.itemStart(e)}}class Qg extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const Vh="\\[\\]\\.:\\/",e1=new RegExp("["+Vh+"]","g"),Wh="[^"+Vh+"]",t1="[^"+Vh.replace("\\.","")+"]",n1=/((?:WC+[\/:])*)/.source.replace("WC",Wh),i1=/(WCOD+)?/.source.replace("WCOD",t1),s1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),r1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),o1=new RegExp("^"+n1+i1+s1+r1+"$"),a1=["material","materials","bones","map"];class c1{constructor(e,t,n){const i=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class yt{constructor(e,t,n){this.path=t,this.parsedPath=n||yt.parseTrackName(t),this.node=yt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new yt.Composite(e,t,n):new yt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(e1,"")}static parseTrackName(e){const t=o1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);a1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=yt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}yt.Composite=c1;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function gd(s,e,t,n){const i=l1(n);switch(t){case Of:return s*e;case zf:return s*e;case Bf:return s*e*2;case Ba:return s*e/i.components*i.byteLength;case wh:return s*e/i.components*i.byteLength;case Hf:return s*e*2/i.components*i.byteLength;case Th:return s*e*2/i.components*i.byteLength;case Ff:return s*e*3/i.components*i.byteLength;case Pn:return s*e*4/i.components*i.byteLength;case Eh:return s*e*4/i.components*i.byteLength;case da:case fa:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case pa:case ma:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Ml:case Sl:return Math.max(s,16)*Math.max(e,8)/4;case _l:case bl:return Math.max(s,8)*Math.max(e,8)/2;case wl:case Tl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case El:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Al:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Rl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Cl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ll:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Il:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Dl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Nl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ol:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Fl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case zl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Bl:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ga:case Hl:case Gl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Gf:case Vl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case Wl:case Xl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function l1(s){switch(s){case wi:case Nf:return{byteLength:1,components:1};case Qr:case kf:case go:return{byteLength:2,components:1};case bh:case Sh:return{byteLength:2,components:4};case fs:case Mh:case Hn:return{byteLength:4,components:1};case Uf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bp(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function h1(s){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];s.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var u1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d1=`#ifdef USE_ALPHAHASH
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
#endif`,f1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x1=`#ifdef USE_AOMAP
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
#endif`,v1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y1=`#ifdef USE_BATCHING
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
#endif`,_1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w1=`#ifdef USE_IRIDESCENCE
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
#endif`,T1=`#ifdef USE_BUMPMAP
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
#endif`,E1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,L1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,I1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,D1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,N1=`#define PI 3.141592653589793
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
} // validated`,k1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,U1=`vec3 transformedNormal = objectNormal;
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
#endif`,O1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H1="gl_FragColor = linearToOutputTexel( gl_FragColor );",G1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V1=`#ifdef USE_ENVMAP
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
#endif`,W1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,X1=`#ifdef USE_ENVMAP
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
#endif`,q1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K1=`#ifdef USE_ENVMAP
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
#endif`,j1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J1=`#ifdef USE_GRADIENTMAP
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
}`,Q1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nx=`uniform bool receiveShadow;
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
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ox=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cx=`PhysicalMaterial material;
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
#endif`,lx=`struct PhysicalMaterial {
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
}`,hx=`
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
#endif`,ux=`#if defined( RE_IndirectDiffuse )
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
#endif`,dx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,px=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_x=`#if defined( USE_POINTS_UV )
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
#endif`,Mx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Tx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ex=`#ifdef USE_MORPHTARGETS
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
#endif`,Ax=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ix=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dx=`#ifdef USE_NORMALMAP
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
#endif`,Nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ux=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yx=`float getShadowMask() {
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
}`,$x=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zx=`#ifdef USE_SKINNING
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
#endif`,Jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qx=`#ifdef USE_SKINNING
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
#endif`,ev=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sv=`#ifdef USE_TRANSMISSION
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
#endif`,rv=`#ifdef USE_TRANSMISSION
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
#endif`,ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uv=`uniform sampler2D t2D;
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gv=`#include <common>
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
}`,xv=`#if DEPTH_PACKING == 3200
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
}`,vv=`#define DISTANCE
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
}`,yv=`#define DISTANCE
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
}`,_v=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bv=`uniform float scale;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,wv=`#include <common>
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
}`,Tv=`uniform vec3 diffuse;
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
}`,Ev=`#define LAMBERT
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
}`,Av=`#define LAMBERT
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
}`,Rv=`#define MATCAP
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
}`,Cv=`#define MATCAP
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
}`,Pv=`#define NORMAL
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
}`,Lv=`#define NORMAL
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
}`,Iv=`#define PHONG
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
}`,Dv=`#define PHONG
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
}`,Nv=`#define STANDARD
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
}`,kv=`#define STANDARD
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
}`,Uv=`#define TOON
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
}`,Ov=`#define TOON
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
}`,Fv=`uniform float size;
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
}`,zv=`uniform vec3 diffuse;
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
}`,Bv=`#include <common>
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
}`,Hv=`uniform vec3 color;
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
}`,Gv=`uniform float rotation;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:u1,alphahash_pars_fragment:d1,alphamap_fragment:f1,alphamap_pars_fragment:p1,alphatest_fragment:m1,alphatest_pars_fragment:g1,aomap_fragment:x1,aomap_pars_fragment:v1,batching_pars_vertex:y1,batching_vertex:_1,begin_vertex:M1,beginnormal_vertex:b1,bsdfs:S1,iridescence_fragment:w1,bumpmap_pars_fragment:T1,clipping_planes_fragment:E1,clipping_planes_pars_fragment:A1,clipping_planes_pars_vertex:R1,clipping_planes_vertex:C1,color_fragment:P1,color_pars_fragment:L1,color_pars_vertex:I1,color_vertex:D1,common:N1,cube_uv_reflection_fragment:k1,defaultnormal_vertex:U1,displacementmap_pars_vertex:O1,displacementmap_vertex:F1,emissivemap_fragment:z1,emissivemap_pars_fragment:B1,colorspace_fragment:H1,colorspace_pars_fragment:G1,envmap_fragment:V1,envmap_common_pars_fragment:W1,envmap_pars_fragment:X1,envmap_pars_vertex:q1,envmap_physical_pars_fragment:ix,envmap_vertex:K1,fog_vertex:j1,fog_pars_vertex:Y1,fog_fragment:$1,fog_pars_fragment:Z1,gradientmap_pars_fragment:J1,lightmap_pars_fragment:Q1,lights_lambert_fragment:ex,lights_lambert_pars_fragment:tx,lights_pars_begin:nx,lights_toon_fragment:sx,lights_toon_pars_fragment:rx,lights_phong_fragment:ox,lights_phong_pars_fragment:ax,lights_physical_fragment:cx,lights_physical_pars_fragment:lx,lights_fragment_begin:hx,lights_fragment_maps:ux,lights_fragment_end:dx,logdepthbuf_fragment:fx,logdepthbuf_pars_fragment:px,logdepthbuf_pars_vertex:mx,logdepthbuf_vertex:gx,map_fragment:xx,map_pars_fragment:vx,map_particle_fragment:yx,map_particle_pars_fragment:_x,metalnessmap_fragment:Mx,metalnessmap_pars_fragment:bx,morphinstance_vertex:Sx,morphcolor_vertex:wx,morphnormal_vertex:Tx,morphtarget_pars_vertex:Ex,morphtarget_vertex:Ax,normal_fragment_begin:Rx,normal_fragment_maps:Cx,normal_pars_fragment:Px,normal_pars_vertex:Lx,normal_vertex:Ix,normalmap_pars_fragment:Dx,clearcoat_normal_fragment_begin:Nx,clearcoat_normal_fragment_maps:kx,clearcoat_pars_fragment:Ux,iridescence_pars_fragment:Ox,opaque_fragment:Fx,packing:zx,premultiplied_alpha_fragment:Bx,project_vertex:Hx,dithering_fragment:Gx,dithering_pars_fragment:Vx,roughnessmap_fragment:Wx,roughnessmap_pars_fragment:Xx,shadowmap_pars_fragment:qx,shadowmap_pars_vertex:Kx,shadowmap_vertex:jx,shadowmask_pars_fragment:Yx,skinbase_vertex:$x,skinning_pars_vertex:Zx,skinning_vertex:Jx,skinnormal_vertex:Qx,specularmap_fragment:ev,specularmap_pars_fragment:tv,tonemapping_fragment:nv,tonemapping_pars_fragment:iv,transmission_fragment:sv,transmission_pars_fragment:rv,uv_pars_fragment:ov,uv_pars_vertex:av,uv_vertex:cv,worldpos_vertex:lv,background_vert:hv,background_frag:uv,backgroundCube_vert:dv,backgroundCube_frag:fv,cube_vert:pv,cube_frag:mv,depth_vert:gv,depth_frag:xv,distanceRGBA_vert:vv,distanceRGBA_frag:yv,equirect_vert:_v,equirect_frag:Mv,linedashed_vert:bv,linedashed_frag:Sv,meshbasic_vert:wv,meshbasic_frag:Tv,meshlambert_vert:Ev,meshlambert_frag:Av,meshmatcap_vert:Rv,meshmatcap_frag:Cv,meshnormal_vert:Pv,meshnormal_frag:Lv,meshphong_vert:Iv,meshphong_frag:Dv,meshphysical_vert:Nv,meshphysical_frag:kv,meshtoon_vert:Uv,meshtoon_frag:Ov,points_vert:Fv,points_frag:zv,shadow_vert:Bv,shadow_frag:Hv,sprite_vert:Gv,sprite_frag:Vv},me={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Jn={basic:{uniforms:cn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:cn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new se(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:cn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:cn([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:cn([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new se(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:cn([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:cn([me.points,me.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:cn([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:cn([me.common,me.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:cn([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:cn([me.sprite,me.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:cn([me.common,me.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:cn([me.lights,me.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Jn.physical={uniforms:cn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const sa={r:0,b:0,g:0},Qi=new wn,Wv=new Oe;function Xv(s,e,t,n,i,r,o){const a=new se(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function x(v){let y=!1;const E=g(v);E===null?m(a,c):E&&E.isColor&&(m(E,1),y=!0);const S=s.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(v,y){const E=g(y);E&&(E.isCubeTexture||E.mapping===za)?(h===void 0&&(h=new tt(new pn(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:cr(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Qi.copy(y.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(Qi)),h.material.toneMapped=ot.getTransfer(E.colorSpace)!==Mt,(u!==E||d!==E.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,f=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new tt(new dn(2,2),new ti({name:"BackgroundMaterial",uniforms:cr(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=ot.getTransfer(E.colorSpace)!==Mt,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=E,d=E.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,y){v.getRGB(sa,Zf(s)),n.buffers.color.setClear(sa.r,sa.g,sa.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,m(a,c)},render:x,addToRenderList:p,dispose:_}}function qv(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(M,C,U,k,B){let X=!1;const V=u(k,U,C);r!==V&&(r=V,l(r.object)),X=f(M,k,U,B),X&&g(M,k,U,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(X||o)&&(o=!1,y(M,C,U,k),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,C,U){const k=U.wireframe===!0;let B=n[M.id];B===void 0&&(B={},n[M.id]=B);let X=B[C.id];X===void 0&&(X={},B[C.id]=X);let V=X[k];return V===void 0&&(V=d(c()),X[k]=V),V}function d(M){const C=[],U=[],k=[];for(let B=0;B<t;B++)C[B]=0,U[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:k,object:M,attributes:{},index:null}}function f(M,C,U,k){const B=r.attributes,X=C.attributes;let V=0;const J=U.getAttributes();for(const H in J)if(J[H].location>=0){const fe=B[H];let pe=X[H];if(pe===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor)),fe===void 0||fe.attribute!==pe||pe&&fe.data!==pe.data)return!0;V++}return r.attributesNum!==V||r.index!==k}function g(M,C,U,k){const B={},X=C.attributes;let V=0;const J=U.getAttributes();for(const H in J)if(J[H].location>=0){let fe=X[H];fe===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor));const pe={};pe.attribute=fe,fe&&fe.data&&(pe.data=fe.data),B[H]=pe,V++}r.attributes=B,r.attributesNum=V,r.index=k}function x(){const M=r.newAttributes;for(let C=0,U=M.length;C<U;C++)M[C]=0}function p(M){m(M,0)}function m(M,C){const U=r.newAttributes,k=r.enabledAttributes,B=r.attributeDivisors;U[M]=1,k[M]===0&&(s.enableVertexAttribArray(M),k[M]=1),B[M]!==C&&(s.vertexAttribDivisor(M,C),B[M]=C)}function _(){const M=r.newAttributes,C=r.enabledAttributes;for(let U=0,k=C.length;U<k;U++)C[U]!==M[U]&&(s.disableVertexAttribArray(U),C[U]=0)}function v(M,C,U,k,B,X,V){V===!0?s.vertexAttribIPointer(M,C,U,B,X):s.vertexAttribPointer(M,C,U,k,B,X)}function y(M,C,U,k){x();const B=k.attributes,X=U.getAttributes(),V=C.defaultAttributeValues;for(const J in X){const H=X[J];if(H.location>=0){let re=B[J];if(re===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(re=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(re=M.instanceColor)),re!==void 0){const fe=re.normalized,pe=re.itemSize,be=e.get(re);if(be===void 0)continue;const ze=be.buffer,K=be.type,le=be.bytesPerElement,Se=K===s.INT||K===s.UNSIGNED_INT||re.gpuType===Mh;if(re.isInterleavedBufferAttribute){const ce=re.data,Te=ce.stride,Pe=re.offset;if(ce.isInstancedInterleavedBuffer){for(let te=0;te<H.locationSize;te++)m(H.location+te,ce.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let te=0;te<H.locationSize;te++)p(H.location+te);s.bindBuffer(s.ARRAY_BUFFER,ze);for(let te=0;te<H.locationSize;te++)v(H.location+te,pe/H.locationSize,K,fe,Te*le,(Pe+pe/H.locationSize*te)*le,Se)}else{if(re.isInstancedBufferAttribute){for(let ce=0;ce<H.locationSize;ce++)m(H.location+ce,re.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let ce=0;ce<H.locationSize;ce++)p(H.location+ce);s.bindBuffer(s.ARRAY_BUFFER,ze);for(let ce=0;ce<H.locationSize;ce++)v(H.location+ce,pe/H.locationSize,K,fe,pe*le,pe/H.locationSize*ce*le,Se)}}else if(V!==void 0){const fe=V[J];if(fe!==void 0)switch(fe.length){case 2:s.vertexAttrib2fv(H.location,fe);break;case 3:s.vertexAttrib3fv(H.location,fe);break;case 4:s.vertexAttrib4fv(H.location,fe);break;default:s.vertexAttrib1fv(H.location,fe)}}}}_()}function E(){A();for(const M in n){const C=n[M];for(const U in C){const k=C[U];for(const B in k)h(k[B].object),delete k[B];delete C[U]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;const C=n[M.id];for(const U in C){const k=C[U];for(const B in k)h(k[B].object),delete k[B];delete C[U]}delete n[M.id]}function R(M){for(const C in n){const U=n[C];if(U[M.id]===void 0)continue;const k=U[M.id];for(const B in k)h(k[B].object),delete k[B];delete U[M.id]}}function A(){b(),o=!0,r!==i&&(r=i,l(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function Kv(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function jv(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(R){return!(R!==Pn&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const A=R===go&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==wi&&n.convert(R)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Hn&&!A)}function c(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:E,maxSamples:S}}function Yv(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new ss,a=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,m=s.get(u);if(!i||g===null||g.length===0||r&&!p)r?h(null):l();else{const _=r?0:n,v=_*4;let y=m.clippingState||null;c.value=y,y=h(g,d,v,f);for(let E=0;E!==v;++E)y[E]=t[E];m.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let p=null;if(x!==0){if(p=c.value,g!==!0||p===null){const m=f+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<m)&&(p=new Float32Array(m));for(let v=0,y=f;v!==x;++v,y+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(p,y),p[y+3]=o.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function $v(s){let e=new WeakMap;function t(o,a){return a===vl?o.mapping=ir:a===yl&&(o.mapping=sr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===vl||a===yl)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new jm(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Ys=4,xd=[.125,.215,.35,.446,.526,.582],cs=20,kc=new Gh,vd=new se;let Uc=null,Oc=0,Fc=0,zc=!1;const rs=(1+Math.sqrt(5))/2,Fs=1/rs,yd=[new P(-rs,Fs,0),new P(rs,Fs,0),new P(-Fs,0,rs),new P(Fs,0,rs),new P(0,rs,-Fs),new P(0,rs,Fs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Zv=new P;class _d{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=Zv}=r;Uc=this._renderer.getRenderTarget(),Oc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=bd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uc,Oc,Fc),this._renderer.xr.enabled=zc,e.scissorTest=!1,ra(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ir||e.mapping===sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uc=this._renderer.getRenderTarget(),Oc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:go,format:Pn,colorSpace:un,depthBuffer:!1},i=Md(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Md(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jv(r)),this._blurMaterial=Qv(r,e,t)}return i}_compileMaterial(e){const t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,kc)}_sceneToCubeUV(e,t,n,i,r){const c=new hn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(vd),u.toneMapping=Vi,u.autoClear=!1;const g=new Ut({name:"PMREM.Background",side:Kt,depthWrite:!1,depthTest:!1}),x=new tt(new pn,g);let p=!1;const m=e.background;m?m.isColor&&(g.color.copy(m),e.background=null,p=!0):(g.color.copy(vd),p=!0);for(let _=0;_<6;_++){const v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));const y=this._cubeSize;ra(i,v*y,_>2?y:0,y,y),u.setRenderTarget(i),p&&u.render(x,c),u.render(e,c)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=m}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===ir||e.mapping===sr;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sd()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=bd());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;ra(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,kc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yd[(i-r-1)%yd.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new tt(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*cs-1),x=r/g,p=isFinite(r)?1+Math.floor(h*x):cs;p>cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${cs}`);const m=[];let _=0;for(let R=0;R<cs;++R){const A=R/x,b=Math.exp(-A*A/2);m.push(b),R===0?_+=b:R<p&&(_+=2*b)}for(let R=0;R<m.length;R++)m[R]=m[R]/_;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;const y=this._sizeLods[i],E=3*y*(i>v-Ys?i-v+Ys:0),S=4*(this._cubeSize-y);ra(t,E,S,3*y,2*y),c.setRenderTarget(t),c.render(u,kc)}}function Jv(s){const e=[],t=[],n=[];let i=s;const r=s-Ys+1+xd.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Ys?c=xd[o-s+Ys-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,p=2,m=1,_=new Float32Array(x*g*f),v=new Float32Array(p*g*f),y=new Float32Array(m*g*f);for(let S=0;S<f;S++){const R=S%3*2/3-1,A=S>2?0:-1,b=[R,A,0,R+2/3,A,0,R+2/3,A+1,0,R,A,0,R+2/3,A+1,0,R,A+1,0];_.set(b,x*g*S),v.set(d,p*g*S);const M=[S,S,S,S,S,S];y.set(M,m*g*S)}const E=new ft;E.setAttribute("position",new Zt(_,x)),E.setAttribute("uv",new Zt(v,p)),E.setAttribute("faceIndex",new Zt(y,m)),e.push(E),i>Ys&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Md(s,e,t){const n=new ps(s,e,t);return n.texture.mapping=za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ra(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Qv(s,e,t){const n=new Float32Array(cs),i=new P(0,1,0);return new ti({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function bd(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xh(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Sd(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Xh(){return`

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
	`}function ey(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===vl||c===yl,h=c===ir||c===sr;if(l||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new _d(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new _d(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function ty(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&is("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function ny(s,e,t,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)e.update(d[f],s.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const _=f.array;x=f.version;for(let v=0,y=_.length;v<y;v+=3){const E=_[v+0],S=_[v+1],R=_[v+2];d.push(E,S,S,R,R,E)}}else if(g!==void 0){const _=g.array;x=g.version;for(let v=0,y=_.length/3-1;v<y;v+=3){const E=v+0,S=v+1,R=v+2;d.push(E,S,S,R,R,E)}}else return;const p=new(qf(d)?$f:Ch)(d,1);p.version=x;const m=r.get(u);m&&e.remove(m),r.set(u,p)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function iy(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,g){g!==0&&(s.drawElementsInstanced(n,f,r,d*o,g),t.update(f,n,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];t.update(p,n,1)}function u(d,f,g,x){if(g===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/o,f[m],x[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,x,0,g);let m=0;for(let _=0;_<g;_++)m+=f[_]*x[_];t.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function sy(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ry(s,e,t){const n=new WeakMap,i=new at;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let b=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let v=0;f===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let y=a.attributes.position.count*v,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const S=new Float32Array(y*E*4*u),R=new Kf(S,y,E,u);R.type=Hn,R.needsUpdate=!0;const A=v*4;for(let M=0;M<u;M++){const C=p[M],U=m[M],k=_[M],B=y*E*4*M;for(let X=0;X<C.count;X++){const V=X*A;f===!0&&(i.fromBufferAttribute(C,X),S[B+V+0]=i.x,S[B+V+1]=i.y,S[B+V+2]=i.z,S[B+V+3]=0),g===!0&&(i.fromBufferAttribute(U,X),S[B+V+4]=i.x,S[B+V+5]=i.y,S[B+V+6]=i.z,S[B+V+7]=0),x===!0&&(i.fromBufferAttribute(k,X),S[B+V+8]=i.x,S[B+V+9]=i.y,S[B+V+10]=i.z,S[B+V+11]=k.itemSize===4?i.w:1)}}d={count:u,texture:R,size:new ue(y,E)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<l.length;x++)f+=l[x];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function oy(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const Sp=new Bt,wd=new rp(1,1),wp=new Kf,Tp=new Lm,Ep=new Qf,Td=[],Ed=[],Ad=new Float32Array(16),Rd=new Float32Array(9),Cd=new Float32Array(4);function vr(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Td[i];if(r===void 0&&(r=new Float32Array(i),Td[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Gt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Vt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Ja(s,e){let t=Ed[e];t===void 0&&(t=new Int32Array(e),Ed[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function ay(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function cy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2fv(this.addr,e),Vt(t,e)}}function ly(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;s.uniform3fv(this.addr,e),Vt(t,e)}}function hy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4fv(this.addr,e),Vt(t,e)}}function uy(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Cd.set(n),s.uniformMatrix2fv(this.addr,!1,Cd),Vt(t,n)}}function dy(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Rd.set(n),s.uniformMatrix3fv(this.addr,!1,Rd),Vt(t,n)}}function fy(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Vt(t,e)}else{if(Gt(t,n))return;Ad.set(n),s.uniformMatrix4fv(this.addr,!1,Ad),Vt(t,n)}}function py(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function my(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2iv(this.addr,e),Vt(t,e)}}function gy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;s.uniform3iv(this.addr,e),Vt(t,e)}}function xy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4iv(this.addr,e),Vt(t,e)}}function vy(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function yy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;s.uniform2uiv(this.addr,e),Vt(t,e)}}function _y(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;s.uniform3uiv(this.addr,e),Vt(t,e)}}function My(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;s.uniform4uiv(this.addr,e),Vt(t,e)}}function by(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(wd.compareFunction=Xf,r=wd):r=Sp,t.setTexture2D(e||r,i)}function Sy(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Tp,i)}function wy(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||Ep,i)}function Ty(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||wp,i)}function Ey(s){switch(s){case 5126:return ay;case 35664:return cy;case 35665:return ly;case 35666:return hy;case 35674:return uy;case 35675:return dy;case 35676:return fy;case 5124:case 35670:return py;case 35667:case 35671:return my;case 35668:case 35672:return gy;case 35669:case 35673:return xy;case 5125:return vy;case 36294:return yy;case 36295:return _y;case 36296:return My;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return Sy;case 35680:case 36300:case 36308:case 36293:return wy;case 36289:case 36303:case 36311:case 36292:return Ty}}function Ay(s,e){s.uniform1fv(this.addr,e)}function Ry(s,e){const t=vr(e,this.size,2);s.uniform2fv(this.addr,t)}function Cy(s,e){const t=vr(e,this.size,3);s.uniform3fv(this.addr,t)}function Py(s,e){const t=vr(e,this.size,4);s.uniform4fv(this.addr,t)}function Ly(s,e){const t=vr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Iy(s,e){const t=vr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Dy(s,e){const t=vr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Ny(s,e){s.uniform1iv(this.addr,e)}function ky(s,e){s.uniform2iv(this.addr,e)}function Uy(s,e){s.uniform3iv(this.addr,e)}function Oy(s,e){s.uniform4iv(this.addr,e)}function Fy(s,e){s.uniform1uiv(this.addr,e)}function zy(s,e){s.uniform2uiv(this.addr,e)}function By(s,e){s.uniform3uiv(this.addr,e)}function Hy(s,e){s.uniform4uiv(this.addr,e)}function Gy(s,e,t){const n=this.cache,i=e.length,r=Ja(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Sp,r[o])}function Vy(s,e,t){const n=this.cache,i=e.length,r=Ja(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Tp,r[o])}function Wy(s,e,t){const n=this.cache,i=e.length,r=Ja(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||Ep,r[o])}function Xy(s,e,t){const n=this.cache,i=e.length,r=Ja(t,i);Gt(n,r)||(s.uniform1iv(this.addr,r),Vt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||wp,r[o])}function qy(s){switch(s){case 5126:return Ay;case 35664:return Ry;case 35665:return Cy;case 35666:return Py;case 35674:return Ly;case 35675:return Iy;case 35676:return Dy;case 5124:case 35670:return Ny;case 35667:case 35671:return ky;case 35668:case 35672:return Uy;case 35669:case 35673:return Oy;case 5125:return Fy;case 36294:return zy;case 36295:return By;case 36296:return Hy;case 35678:case 36198:case 36298:case 36306:case 35682:return Gy;case 35679:case 36299:case 36307:return Vy;case 35680:case 36300:case 36308:case 36293:return Wy;case 36289:case 36303:case 36311:case 36292:return Xy}}class Ky{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Ey(t.type)}}class jy{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qy(t.type)}}class Yy{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Bc=/(\w+)(\])?(\[|\.)?/g;function Pd(s,e){s.seq.push(e),s.map[e.id]=e}function $y(s,e,t){const n=s.name,i=n.length;for(Bc.lastIndex=0;;){const r=Bc.exec(n),o=Bc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Pd(t,l===void 0?new Ky(a,s,e):new jy(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new Yy(a),Pd(t,u)),t=u}}}class xa{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);$y(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function Ld(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const Zy=37297;let Jy=0;function Qy(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Id=new Ye;function e_(s){ot._getMatrix(Id,ot.workingColorSpace,s);const e=`mat3( ${Id.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(s)){case Aa:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Dd(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Qy(s.getShaderSource(e),o)}else return i}function t_(s,e){const t=e_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function n_(s,e){let t;switch(e){case G0:t="Linear";break;case V0:t="Reinhard";break;case W0:t="Cineon";break;case Lf:t="ACESFilmic";break;case q0:t="AgX";break;case K0:t="Neutral";break;case X0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const oa=new P;function i_(){ot.getLuminanceCoefficients(oa);const s=oa.x.toFixed(4),e=oa.y.toFixed(4),t=oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function r_(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function o_(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function zr(s){return s!==""}function Nd(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const a_=/^[ \t]*#include +<([\w\d./]+)>/gm;function eh(s){return s.replace(a_,l_)}const c_=new Map;function l_(s,e){let t=Je[e];if(t===void 0){const n=c_.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return eh(t)}const h_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ud(s){return s.replace(h_,u_)}function u_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Od(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function d_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Cf?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Pf?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===fi&&(e="SHADOWMAP_TYPE_VSM"),e}function f_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ir:case sr:e="ENVMAP_TYPE_CUBE";break;case za:e="ENVMAP_TYPE_CUBE_UV";break}return e}function p_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case sr:e="ENVMAP_MODE_REFRACTION";break}return e}function m_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case _h:e="ENVMAP_BLENDING_MULTIPLY";break;case B0:e="ENVMAP_BLENDING_MIX";break;case H0:e="ENVMAP_BLENDING_ADD";break}return e}function g_(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function x_(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=d_(t),l=f_(t),h=p_(t),u=m_(t),d=g_(t),f=s_(t),g=r_(r),x=i.createProgram();let p,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zr).join(`
`),m.length>0&&(m+=`
`)):(p=[Od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),m=[Od(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?Je.tonemapping_pars_fragment:"",t.toneMapping!==Vi?n_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,t_("linearToOutputTexel",t.outputColorSpace),i_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),o=eh(o),o=Nd(o,t),o=kd(o,t),a=eh(a),a=Nd(a,t),a=kd(a,t),o=Ud(o),a=Ud(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Au?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Au?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=_+p+o,y=_+m+a,E=Ld(i,i.VERTEX_SHADER,v),S=Ld(i,i.FRAGMENT_SHADER,y);i.attachShader(x,E),i.attachShader(x,S),t.index0AttributeName!==void 0?i.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(x,0,"position"),i.linkProgram(x);function R(C){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(x).trim(),k=i.getShaderInfoLog(E).trim(),B=i.getShaderInfoLog(S).trim();let X=!0,V=!0;if(i.getProgramParameter(x,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,x,E,S);else{const J=Dd(i,E,"vertex"),H=Dd(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(x,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+J+`
`+H)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(k===""||B==="")&&(V=!1);V&&(C.diagnostics={runnable:X,programLog:U,vertexShader:{log:k,prefix:p},fragmentShader:{log:B,prefix:m}})}i.deleteShader(E),i.deleteShader(S),A=new xa(i,x),b=o_(i,x)}let A;this.getUniforms=function(){return A===void 0&&R(this),A};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(x,Zy)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Jy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=S,this}let v_=0;class y_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new __(e),t.set(e,n)),n}}class __{constructor(e){this.id=v_++,this.code=e,this.usedTimes=0}}function M_(s,e,t,n,i,r,o){const a=new jf,c=new y_,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function p(b,M,C,U,k){const B=U.fog,X=k.geometry,V=b.isMeshStandardMaterial?U.environment:null,J=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),H=J&&J.mapping===za?J.image.height:null,re=g[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const fe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,pe=fe!==void 0?fe.length:0;let be=0;X.morphAttributes.position!==void 0&&(be=1),X.morphAttributes.normal!==void 0&&(be=2),X.morphAttributes.color!==void 0&&(be=3);let ze,K,le,Se;if(re){const xt=Jn[re];ze=xt.vertexShader,K=xt.fragmentShader}else ze=b.vertexShader,K=b.fragmentShader,c.update(b),le=c.getVertexShaderID(b),Se=c.getFragmentShaderID(b);const ce=s.getRenderTarget(),Te=s.state.buffers.depth.getReversed(),Pe=k.isInstancedMesh===!0,te=k.isBatchedMesh===!0,oe=!!b.map,Xe=!!b.matcap,Be=!!J,D=!!b.aoMap,Ht=!!b.lightMap,et=!!b.bumpMap,it=!!b.normalMap,De=!!b.displacementMap,wt=!!b.emissiveMap,Ie=!!b.metalnessMap,L=!!b.roughnessMap,w=b.anisotropy>0,G=b.clearcoat>0,Q=b.dispersion>0,ie=b.iridescence>0,Z=b.sheen>0,Le=b.transmission>0,ve=w&&!!b.anisotropyMap,Ee=G&&!!b.clearcoatMap,ct=G&&!!b.clearcoatNormalMap,he=G&&!!b.clearcoatRoughnessMap,Ae=ie&&!!b.iridescenceMap,He=ie&&!!b.iridescenceThicknessMap,Ve=Z&&!!b.sheenColorMap,Re=Z&&!!b.sheenRoughnessMap,st=!!b.specularMap,Ze=!!b.specularColorMap,bt=!!b.specularIntensityMap,O=Le&&!!b.transmissionMap,ge=Le&&!!b.thicknessMap,j=!!b.gradientMap,ee=!!b.alphaMap,Me=b.alphaTest>0,_e=!!b.alphaHash,$e=!!b.extensions;let Ct=Vi;b.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Ct=s.toneMapping);const Jt={shaderID:re,shaderType:b.type,shaderName:b.name,vertexShader:ze,fragmentShader:K,defines:b.defines,customVertexShaderID:le,customFragmentShaderID:Se,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:te,batchingColor:te&&k._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&k.instanceColor!==null,instancingMorph:Pe&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?s.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:un,alphaToCoverage:!!b.alphaToCoverage,map:oe,matcap:Xe,envMap:Be,envMapMode:Be&&J.mapping,envMapCubeUVHeight:H,aoMap:D,lightMap:Ht,bumpMap:et,normalMap:it,displacementMap:d&&De,emissiveMap:wt,normalMapObjectSpace:it&&b.normalMapType===J0,normalMapTangentSpace:it&&b.normalMapType===Ha,metalnessMap:Ie,roughnessMap:L,anisotropy:w,anisotropyMap:ve,clearcoat:G,clearcoatMap:Ee,clearcoatNormalMap:ct,clearcoatRoughnessMap:he,dispersion:Q,iridescence:ie,iridescenceMap:Ae,iridescenceThicknessMap:He,sheen:Z,sheenColorMap:Ve,sheenRoughnessMap:Re,specularMap:st,specularColorMap:Ze,specularIntensityMap:bt,transmission:Le,transmissionMap:O,thicknessMap:ge,gradientMap:j,opaque:b.transparent===!1&&b.blending===$s&&b.alphaToCoverage===!1,alphaMap:ee,alphaTest:Me,alphaHash:_e,combine:b.combine,mapUv:oe&&x(b.map.channel),aoMapUv:D&&x(b.aoMap.channel),lightMapUv:Ht&&x(b.lightMap.channel),bumpMapUv:et&&x(b.bumpMap.channel),normalMapUv:it&&x(b.normalMap.channel),displacementMapUv:De&&x(b.displacementMap.channel),emissiveMapUv:wt&&x(b.emissiveMap.channel),metalnessMapUv:Ie&&x(b.metalnessMap.channel),roughnessMapUv:L&&x(b.roughnessMap.channel),anisotropyMapUv:ve&&x(b.anisotropyMap.channel),clearcoatMapUv:Ee&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:ct&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:He&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ve&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Re&&x(b.sheenRoughnessMap.channel),specularMapUv:st&&x(b.specularMap.channel),specularColorMapUv:Ze&&x(b.specularColorMap.channel),specularIntensityMapUv:bt&&x(b.specularIntensityMap.channel),transmissionMapUv:O&&x(b.transmissionMap.channel),thicknessMapUv:ge&&x(b.thicknessMap.channel),alphaMapUv:ee&&x(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(it||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!X.attributes.uv&&(oe||ee),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Te,skinning:k.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:be,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ct,decodeVideoTexture:oe&&b.map.isVideoTexture===!0&&ot.getTransfer(b.map.colorSpace)===Mt,decodeVideoTextureEmissive:wt&&b.emissiveMap.isVideoTexture===!0&&ot.getTransfer(b.emissiveMap.colorSpace)===Mt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===nn,flipSided:b.side===Kt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:$e&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&b.extensions.multiDraw===!0||te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function m(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(_(M,b),v(M,b),M.push(s.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){const M=g[b.type];let C;if(M){const U=Jn[M];C=Wm.clone(U.uniforms)}else C=b.uniforms;return C}function E(b,M){let C;for(let U=0,k=h.length;U<k;U++){const B=h[U];if(B.cacheKey===M){C=B,++C.usedTimes;break}}return C===void 0&&(C=new x_(s,M,b,r),h.push(C)),C}function S(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function R(b){c.remove(b)}function A(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:y,acquireProgram:E,releaseProgram:S,releaseShaderCache:R,programs:h,dispose:A}}function b_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function S_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Fd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function zd(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,g,x,p){let m=s[e];return m===void 0?(m={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:p},s[e]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=x,m.group=p),e++,m}function a(u,d,f,g,x,p){const m=o(u,d,f,g,x,p);f.transmission>0?n.push(m):f.transparent===!0?i.push(m):t.push(m)}function c(u,d,f,g,x,p){const m=o(u,d,f,g,x,p);f.transmission>0?n.unshift(m):f.transparent===!0?i.unshift(m):t.unshift(m)}function l(u,d){t.length>1&&t.sort(u||S_),n.length>1&&n.sort(d||Fd),i.length>1&&i.sort(d||Fd)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function w_(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new zd,s.set(n,[o])):i>=r.length?(o=new zd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function T_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new se};break;case"SpotLight":t={position:new P,direction:new P,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new se,groundColor:new se};break;case"RectAreaLight":t={color:new se,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function E_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let A_=0;function R_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function C_(s){const e=new T_,t=E_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const i=new P,r=new Oe,o=new Oe;function a(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,x=0,p=0,m=0,_=0,v=0,y=0,E=0,S=0,R=0;l.sort(R_);for(let b=0,M=l.length;b<M;b++){const C=l[b],U=C.color,k=C.intensity,B=C.distance,X=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*k,u+=U.g*k,d+=U.b*k;else if(C.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(C.sh.coefficients[V],k);R++}else if(C.isDirectionalLight){const V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const J=C.shadow,H=t.get(C);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=X,n.directionalShadowMatrix[f]=C.shadow.matrix,_++}n.directional[f]=V,f++}else if(C.isSpotLight){const V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(U).multiplyScalar(k),V.distance=B,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,n.spot[x]=V;const J=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,J.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[x]=J.matrix,C.castShadow){const H=t.get(C);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=X,y++}x++}else if(C.isRectAreaLight){const V=e.get(C);V.color.copy(U).multiplyScalar(k),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=V,p++}else if(C.isPointLight){const V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){const J=C.shadow,H=t.get(C);H.shadowIntensity=J.intensity,H.shadowBias=J.bias,H.shadowNormalBias=J.normalBias,H.shadowRadius=J.radius,H.shadowMapSize=J.mapSize,H.shadowCameraNear=J.camera.near,H.shadowCameraFar=J.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=C.shadow.matrix,v++}n.point[g]=V,g++}else if(C.isHemisphereLight){const V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(k),V.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[m]=V,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const A=n.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==p||A.hemiLength!==m||A.numDirectionalShadows!==_||A.numPointShadows!==v||A.numSpotShadows!==y||A.numSpotMaps!==E||A.numLightProbes!==R)&&(n.directional.length=f,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+E-S,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=R,A.directionalLength=f,A.pointLength=g,A.spotLength=x,A.rectAreaLength=p,A.hemiLength=m,A.numDirectionalShadows=_,A.numPointShadows=v,A.numSpotShadows=y,A.numSpotMaps=E,A.numLightProbes=R,n.version=A_++)}function c(l,h){let u=0,d=0,f=0,g=0,x=0;const p=h.matrixWorldInverse;for(let m=0,_=l.length;m<_;m++){const v=l[m];if(v.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),u++}else if(v.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),f++}else if(v.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),o.identity(),r.copy(v.matrixWorld),r.premultiply(p),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),d++}else if(v.isHemisphereLight){const y=n.hemi[x];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(p),x++}}}return{setup:a,setupView:c,state:n}}function Bd(s){const e=new C_(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function P_(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new Bd(s),e.set(i,[a])):r>=o.length?(a=new Bd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const L_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I_=`uniform sampler2D shadow_pass;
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
}`;function D_(s,e,t){let n=new Dh;const i=new ue,r=new ue,o=new at,a=new gp({depthPacking:Wf}),c=new Ig,l={},h=t.maxTextureSize,u={[bi]:Kt,[Kt]:bi,[nn]:nn},d=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:L_,fragmentShader:I_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new ft;g.setAttribute("position",new Zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new tt(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cf;let m=this.type;this.render=function(S,R,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;const b=s.getRenderTarget(),M=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Gi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const k=m!==fi&&this.type===fi,B=m===fi&&this.type!==fi;for(let X=0,V=S.length;X<V;X++){const J=S[X],H=J.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const re=H.getFrameExtents();if(i.multiply(re),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/re.x),i.x=r.x*re.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/re.y),i.y=r.y*re.y,H.mapSize.y=r.y)),H.map===null||k===!0||B===!0){const pe=this.type!==fi?{minFilter:sn,magFilter:sn}:{};H.map!==null&&H.map.dispose(),H.map=new ps(i.x,i.y,pe),H.map.texture.name=J.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const fe=H.getViewportCount();for(let pe=0;pe<fe;pe++){const be=H.getViewport(pe);o.set(r.x*be.x,r.y*be.y,r.x*be.z,r.y*be.w),U.viewport(o),H.updateMatrices(J,pe),n=H.getFrustum(),y(R,A,H.camera,J,this.type)}H.isPointLightShadow!==!0&&this.type===fi&&_(H,A),H.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(b,M,C)};function _(S,R){const A=e.update(x);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new ps(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(R,null,A,d,x,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(R,null,A,f,x,null)}function v(S,R,A,b){let M=null;const C=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)M=C;else if(M=A.isPointLight===!0?c:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const U=M.uuid,k=R.uuid;let B=l[U];B===void 0&&(B={},l[U]=B);let X=B[k];X===void 0&&(X=M.clone(),B[k]=X,R.addEventListener("dispose",E)),M=X}if(M.visible=R.visible,M.wireframe=R.wireframe,b===fi?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=s.properties.get(M);U.light=A}return M}function y(S,R,A,b,M){if(S.visible===!1)return;if(S.layers.test(R.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===fi)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);const k=e.update(S),B=S.material;if(Array.isArray(B)){const X=k.groups;for(let V=0,J=X.length;V<J;V++){const H=X[V],re=B[H.materialIndex];if(re&&re.visible){const fe=v(S,re,b,M);S.onBeforeShadow(s,S,R,A,k,fe,H),s.renderBufferDirect(A,null,k,fe,S,H),S.onAfterShadow(s,S,R,A,k,fe,H)}}}else if(B.visible){const X=v(S,B,b,M);S.onBeforeShadow(s,S,R,A,k,X,null),s.renderBufferDirect(A,null,k,X,S,null),S.onAfterShadow(s,S,R,A,k,X,null)}}const U=S.children;for(let k=0,B=U.length;k<B;k++)y(U[k],R,A,b,M)}function E(S){S.target.removeEventListener("dispose",E);for(const A in l){const b=l[A],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const N_={[ul]:dl,[fl]:gl,[pl]:xl,[nr]:ml,[dl]:ul,[gl]:fl,[xl]:pl,[ml]:nr};function k_(s,e){function t(){let O=!1;const ge=new at;let j=null;const ee=new at(0,0,0,0);return{setMask:function(Me){j!==Me&&!O&&(s.colorMask(Me,Me,Me,Me),j=Me)},setLocked:function(Me){O=Me},setClear:function(Me,_e,$e,Ct,Jt){Jt===!0&&(Me*=Ct,_e*=Ct,$e*=Ct),ge.set(Me,_e,$e,Ct),ee.equals(ge)===!1&&(s.clearColor(Me,_e,$e,Ct),ee.copy(ge))},reset:function(){O=!1,j=null,ee.set(-1,0,0,0)}}}function n(){let O=!1,ge=!1,j=null,ee=null,Me=null;return{setReversed:function(_e){if(ge!==_e){const $e=e.get("EXT_clip_control");ge?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);const Ct=Me;Me=null,this.setClear(Ct)}ge=_e},getReversed:function(){return ge},setTest:function(_e){_e?ce(s.DEPTH_TEST):Te(s.DEPTH_TEST)},setMask:function(_e){j!==_e&&!O&&(s.depthMask(_e),j=_e)},setFunc:function(_e){if(ge&&(_e=N_[_e]),ee!==_e){switch(_e){case ul:s.depthFunc(s.NEVER);break;case dl:s.depthFunc(s.ALWAYS);break;case fl:s.depthFunc(s.LESS);break;case nr:s.depthFunc(s.LEQUAL);break;case pl:s.depthFunc(s.EQUAL);break;case ml:s.depthFunc(s.GEQUAL);break;case gl:s.depthFunc(s.GREATER);break;case xl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ee=_e}},setLocked:function(_e){O=_e},setClear:function(_e){Me!==_e&&(ge&&(_e=1-_e),s.clearDepth(_e),Me=_e)},reset:function(){O=!1,j=null,ee=null,Me=null,ge=!1}}}function i(){let O=!1,ge=null,j=null,ee=null,Me=null,_e=null,$e=null,Ct=null,Jt=null;return{setTest:function(xt){O||(xt?ce(s.STENCIL_TEST):Te(s.STENCIL_TEST))},setMask:function(xt){ge!==xt&&!O&&(s.stencilMask(xt),ge=xt)},setFunc:function(xt,Nn,ri){(j!==xt||ee!==Nn||Me!==ri)&&(s.stencilFunc(xt,Nn,ri),j=xt,ee=Nn,Me=ri)},setOp:function(xt,Nn,ri){(_e!==xt||$e!==Nn||Ct!==ri)&&(s.stencilOp(xt,Nn,ri),_e=xt,$e=Nn,Ct=ri)},setLocked:function(xt){O=xt},setClear:function(xt){Jt!==xt&&(s.clearStencil(xt),Jt=xt)},reset:function(){O=!1,ge=null,j=null,ee=null,Me=null,_e=null,$e=null,Ct=null,Jt=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,_=null,v=null,y=null,E=null,S=null,R=new se(0,0,0),A=0,b=!1,M=null,C=null,U=null,k=null,B=null;const X=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,J=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=J>=1):H.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=J>=2);let re=null,fe={};const pe=s.getParameter(s.SCISSOR_BOX),be=s.getParameter(s.VIEWPORT),ze=new at().fromArray(pe),K=new at().fromArray(be);function le(O,ge,j,ee){const Me=new Uint8Array(4),_e=s.createTexture();s.bindTexture(O,_e),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $e=0;$e<j;$e++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ge,0,s.RGBA,1,1,ee,0,s.RGBA,s.UNSIGNED_BYTE,Me):s.texImage2D(ge+$e,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Me);return _e}const Se={};Se[s.TEXTURE_2D]=le(s.TEXTURE_2D,s.TEXTURE_2D,1),Se[s.TEXTURE_CUBE_MAP]=le(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[s.TEXTURE_2D_ARRAY]=le(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Se[s.TEXTURE_3D]=le(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(s.DEPTH_TEST),o.setFunc(nr),et(!1),it(xu),ce(s.CULL_FACE),D(Gi);function ce(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function Te(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Pe(O,ge){return u[O]!==ge?(s.bindFramebuffer(O,ge),u[O]=ge,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ge),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ge),!0):!1}function te(O,ge){let j=f,ee=!1;if(O){j=d.get(ge),j===void 0&&(j=[],d.set(ge,j));const Me=O.textures;if(j.length!==Me.length||j[0]!==s.COLOR_ATTACHMENT0){for(let _e=0,$e=Me.length;_e<$e;_e++)j[_e]=s.COLOR_ATTACHMENT0+_e;j.length=Me.length,ee=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,ee=!0);ee&&s.drawBuffers(j)}function oe(O){return g!==O?(s.useProgram(O),g=O,!0):!1}const Xe={[as]:s.FUNC_ADD,[S0]:s.FUNC_SUBTRACT,[w0]:s.FUNC_REVERSE_SUBTRACT};Xe[T0]=s.MIN,Xe[E0]=s.MAX;const Be={[A0]:s.ZERO,[R0]:s.ONE,[C0]:s.SRC_COLOR,[ll]:s.SRC_ALPHA,[k0]:s.SRC_ALPHA_SATURATE,[D0]:s.DST_COLOR,[L0]:s.DST_ALPHA,[P0]:s.ONE_MINUS_SRC_COLOR,[hl]:s.ONE_MINUS_SRC_ALPHA,[N0]:s.ONE_MINUS_DST_COLOR,[I0]:s.ONE_MINUS_DST_ALPHA,[U0]:s.CONSTANT_COLOR,[O0]:s.ONE_MINUS_CONSTANT_COLOR,[F0]:s.CONSTANT_ALPHA,[z0]:s.ONE_MINUS_CONSTANT_ALPHA};function D(O,ge,j,ee,Me,_e,$e,Ct,Jt,xt){if(O===Gi){x===!0&&(Te(s.BLEND),x=!1);return}if(x===!1&&(ce(s.BLEND),x=!0),O!==b0){if(O!==p||xt!==b){if((m!==as||y!==as)&&(s.blendEquation(s.FUNC_ADD),m=as,y=as),xt)switch(O){case $s:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vu:s.blendFunc(s.ONE,s.ONE);break;case yu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _u:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case $s:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vu:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case yu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _u:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}_=null,v=null,E=null,S=null,R.set(0,0,0),A=0,p=O,b=xt}return}Me=Me||ge,_e=_e||j,$e=$e||ee,(ge!==m||Me!==y)&&(s.blendEquationSeparate(Xe[ge],Xe[Me]),m=ge,y=Me),(j!==_||ee!==v||_e!==E||$e!==S)&&(s.blendFuncSeparate(Be[j],Be[ee],Be[_e],Be[$e]),_=j,v=ee,E=_e,S=$e),(Ct.equals(R)===!1||Jt!==A)&&(s.blendColor(Ct.r,Ct.g,Ct.b,Jt),R.copy(Ct),A=Jt),p=O,b=!1}function Ht(O,ge){O.side===nn?Te(s.CULL_FACE):ce(s.CULL_FACE);let j=O.side===Kt;ge&&(j=!j),et(j),O.blending===$s&&O.transparent===!1?D(Gi):D(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const ee=O.stencilWrite;a.setTest(ee),ee&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),wt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ce(s.SAMPLE_ALPHA_TO_COVERAGE):Te(s.SAMPLE_ALPHA_TO_COVERAGE)}function et(O){M!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),M=O)}function it(O){O!==_0?(ce(s.CULL_FACE),O!==C&&(O===xu?s.cullFace(s.BACK):O===M0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Te(s.CULL_FACE),C=O}function De(O){O!==U&&(V&&s.lineWidth(O),U=O)}function wt(O,ge,j){O?(ce(s.POLYGON_OFFSET_FILL),(k!==ge||B!==j)&&(s.polygonOffset(ge,j),k=ge,B=j)):Te(s.POLYGON_OFFSET_FILL)}function Ie(O){O?ce(s.SCISSOR_TEST):Te(s.SCISSOR_TEST)}function L(O){O===void 0&&(O=s.TEXTURE0+X-1),re!==O&&(s.activeTexture(O),re=O)}function w(O,ge,j){j===void 0&&(re===null?j=s.TEXTURE0+X-1:j=re);let ee=fe[j];ee===void 0&&(ee={type:void 0,texture:void 0},fe[j]=ee),(ee.type!==O||ee.texture!==ge)&&(re!==j&&(s.activeTexture(j),re=j),s.bindTexture(O,ge||Se[O]),ee.type=O,ee.texture=ge)}function G(){const O=fe[re];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Q(){try{s.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ie(){try{s.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{s.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(){try{s.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ve(){try{s.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(){try{s.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{s.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function he(){try{s.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ae(){try{s.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function He(){try{s.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ve(O){ze.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),ze.copy(O))}function Re(O){K.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),K.copy(O))}function st(O,ge){let j=l.get(ge);j===void 0&&(j=new WeakMap,l.set(ge,j));let ee=j.get(O);ee===void 0&&(ee=s.getUniformBlockIndex(ge,O.name),j.set(O,ee))}function Ze(O,ge){const ee=l.get(ge).get(O);c.get(ge)!==ee&&(s.uniformBlockBinding(ge,ee,O.__bindingPointIndex),c.set(ge,ee))}function bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},re=null,fe={},u={},d=new WeakMap,f=[],g=null,x=!1,p=null,m=null,_=null,v=null,y=null,E=null,S=null,R=new se(0,0,0),A=0,b=!1,M=null,C=null,U=null,k=null,B=null,ze.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Te,bindFramebuffer:Pe,drawBuffers:te,useProgram:oe,setBlending:D,setMaterial:Ht,setFlipSided:et,setCullFace:it,setLineWidth:De,setPolygonOffset:wt,setScissorTest:Ie,activeTexture:L,bindTexture:w,unbindTexture:G,compressedTexImage2D:Q,compressedTexImage3D:ie,texImage2D:Ae,texImage3D:He,updateUBOMapping:st,uniformBlockBinding:Ze,texStorage2D:ct,texStorage3D:he,texSubImage2D:Z,texSubImage3D:Le,compressedTexSubImage2D:ve,compressedTexSubImage3D:Ee,scissor:Ve,viewport:Re,reset:bt}}function U_(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ue,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,w){return f?new OffscreenCanvas(L,w):no("canvas")}function x(L,w,G){let Q=1;const ie=Ie(L);if((ie.width>G||ie.height>G)&&(Q=G/Math.max(ie.width,ie.height)),Q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const Z=Math.floor(Q*ie.width),Le=Math.floor(Q*ie.height);u===void 0&&(u=g(Z,Le));const ve=w?g(Z,Le):u;return ve.width=Z,ve.height=Le,ve.getContext("2d").drawImage(L,0,0,Z,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Z+"x"+Le+")."),ve}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),L;return L}function p(L){return L.generateMipmaps}function m(L){s.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(L,w,G,Q,ie=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Z=w;if(w===s.RED&&(G===s.FLOAT&&(Z=s.R32F),G===s.HALF_FLOAT&&(Z=s.R16F),G===s.UNSIGNED_BYTE&&(Z=s.R8)),w===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.R8UI),G===s.UNSIGNED_SHORT&&(Z=s.R16UI),G===s.UNSIGNED_INT&&(Z=s.R32UI),G===s.BYTE&&(Z=s.R8I),G===s.SHORT&&(Z=s.R16I),G===s.INT&&(Z=s.R32I)),w===s.RG&&(G===s.FLOAT&&(Z=s.RG32F),G===s.HALF_FLOAT&&(Z=s.RG16F),G===s.UNSIGNED_BYTE&&(Z=s.RG8)),w===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RG8UI),G===s.UNSIGNED_SHORT&&(Z=s.RG16UI),G===s.UNSIGNED_INT&&(Z=s.RG32UI),G===s.BYTE&&(Z=s.RG8I),G===s.SHORT&&(Z=s.RG16I),G===s.INT&&(Z=s.RG32I)),w===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RGB8UI),G===s.UNSIGNED_SHORT&&(Z=s.RGB16UI),G===s.UNSIGNED_INT&&(Z=s.RGB32UI),G===s.BYTE&&(Z=s.RGB8I),G===s.SHORT&&(Z=s.RGB16I),G===s.INT&&(Z=s.RGB32I)),w===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(Z=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(Z=s.RGBA16UI),G===s.UNSIGNED_INT&&(Z=s.RGBA32UI),G===s.BYTE&&(Z=s.RGBA8I),G===s.SHORT&&(Z=s.RGBA16I),G===s.INT&&(Z=s.RGBA32I)),w===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&(Z=s.RGB9_E5),w===s.RGBA){const Le=ie?Aa:ot.getTransfer(Q);G===s.FLOAT&&(Z=s.RGBA32F),G===s.HALF_FLOAT&&(Z=s.RGBA16F),G===s.UNSIGNED_BYTE&&(Z=Le===Mt?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(Z=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(Z=s.RGB5_A1)}return(Z===s.R16F||Z===s.R32F||Z===s.RG16F||Z===s.RG32F||Z===s.RGBA16F||Z===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(L,w){let G;return L?w===null||w===fs||w===rr?G=s.DEPTH24_STENCIL8:w===Hn?G=s.DEPTH32F_STENCIL8:w===Qr&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===fs||w===rr?G=s.DEPTH_COMPONENT24:w===Hn?G=s.DEPTH_COMPONENT32F:w===Qr&&(G=s.DEPTH_COMPONENT16),G}function E(L,w){return p(L)===!0||L.isFramebufferTexture&&L.minFilter!==sn&&L.minFilter!==Mn?Math.log2(Math.max(w.width,w.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?w.mipmaps.length:1}function S(L){const w=L.target;w.removeEventListener("dispose",S),A(w),w.isVideoTexture&&h.delete(w)}function R(L){const w=L.target;w.removeEventListener("dispose",R),M(w)}function A(L){const w=n.get(L);if(w.__webglInit===void 0)return;const G=L.source,Q=d.get(G);if(Q){const ie=Q[w.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&b(L),Object.keys(Q).length===0&&d.delete(G)}n.remove(L)}function b(L){const w=n.get(L);s.deleteTexture(w.__webglTexture);const G=L.source,Q=d.get(G);delete Q[w.__cacheKey],o.memory.textures--}function M(L){const w=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(w.__webglFramebuffer[Q]))for(let ie=0;ie<w.__webglFramebuffer[Q].length;ie++)s.deleteFramebuffer(w.__webglFramebuffer[Q][ie]);else s.deleteFramebuffer(w.__webglFramebuffer[Q]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[Q])}else{if(Array.isArray(w.__webglFramebuffer))for(let Q=0;Q<w.__webglFramebuffer.length;Q++)s.deleteFramebuffer(w.__webglFramebuffer[Q]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Q=0;Q<w.__webglColorRenderbuffer.length;Q++)w.__webglColorRenderbuffer[Q]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[Q]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const G=L.textures;for(let Q=0,ie=G.length;Q<ie;Q++){const Z=n.get(G[Q]);Z.__webglTexture&&(s.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(G[Q])}n.remove(L)}let C=0;function U(){C=0}function k(){const L=C;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),C+=1,L}function B(L){const w=[];return w.push(L.wrapS),w.push(L.wrapT),w.push(L.wrapR||0),w.push(L.magFilter),w.push(L.minFilter),w.push(L.anisotropy),w.push(L.internalFormat),w.push(L.format),w.push(L.type),w.push(L.generateMipmaps),w.push(L.premultiplyAlpha),w.push(L.flipY),w.push(L.unpackAlignment),w.push(L.colorSpace),w.join()}function X(L,w){const G=n.get(L);if(L.isVideoTexture&&De(L),L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){const Q=L.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,L,w);return}}t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+w)}function V(L,w){const G=n.get(L);if(L.version>0&&G.__version!==L.version){K(G,L,w);return}t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+w)}function J(L,w){const G=n.get(L);if(L.version>0&&G.__version!==L.version){K(G,L,w);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+w)}function H(L,w){const G=n.get(L);if(L.version>0&&G.__version!==L.version){le(G,L,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+w)}const re={[Si]:s.REPEAT,[zi]:s.CLAMP_TO_EDGE,[Ea]:s.MIRRORED_REPEAT},fe={[sn]:s.NEAREST,[Df]:s.NEAREST_MIPMAP_NEAREST,[Fr]:s.NEAREST_MIPMAP_LINEAR,[Mn]:s.LINEAR,[ua]:s.LINEAR_MIPMAP_NEAREST,[xi]:s.LINEAR_MIPMAP_LINEAR},pe={[Q0]:s.NEVER,[rm]:s.ALWAYS,[em]:s.LESS,[Xf]:s.LEQUAL,[tm]:s.EQUAL,[sm]:s.GEQUAL,[nm]:s.GREATER,[im]:s.NOTEQUAL};function be(L,w){if(w.type===Hn&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Mn||w.magFilter===ua||w.magFilter===Fr||w.magFilter===xi||w.minFilter===Mn||w.minFilter===ua||w.minFilter===Fr||w.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,re[w.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,re[w.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,re[w.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,fe[w.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,fe[w.minFilter]),w.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,pe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===sn||w.minFilter!==Fr&&w.minFilter!==xi||w.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ze(L,w){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,w.addEventListener("dispose",S));const Q=w.source;let ie=d.get(Q);ie===void 0&&(ie={},d.set(Q,ie));const Z=B(w);if(Z!==L.__cacheKey){ie[Z]===void 0&&(ie[Z]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ie[Z].usedTimes++;const Le=ie[L.__cacheKey];Le!==void 0&&(ie[L.__cacheKey].usedTimes--,Le.usedTimes===0&&b(w)),L.__cacheKey=Z,L.__webglTexture=ie[Z].texture}return G}function K(L,w,G){let Q=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Q=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Q=s.TEXTURE_3D);const ie=ze(L,w),Z=w.source;t.bindTexture(Q,L.__webglTexture,s.TEXTURE0+G);const Le=n.get(Z);if(Z.version!==Le.__version||ie===!0){t.activeTexture(s.TEXTURE0+G);const ve=ot.getPrimaries(ot.workingColorSpace),Ee=w.colorSpace===Oi?null:ot.getPrimaries(w.colorSpace),ct=w.colorSpace===Oi||ve===Ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let he=x(w.image,!1,i.maxTextureSize);he=wt(w,he);const Ae=r.convert(w.format,w.colorSpace),He=r.convert(w.type);let Ve=v(w.internalFormat,Ae,He,w.colorSpace,w.isVideoTexture);be(Q,w);let Re;const st=w.mipmaps,Ze=w.isVideoTexture!==!0,bt=Le.__version===void 0||ie===!0,O=Z.dataReady,ge=E(w,he);if(w.isDepthTexture)Ve=y(w.format===or,w.type),bt&&(Ze?t.texStorage2D(s.TEXTURE_2D,1,Ve,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,Ve,he.width,he.height,0,Ae,He,null));else if(w.isDataTexture)if(st.length>0){Ze&&bt&&t.texStorage2D(s.TEXTURE_2D,ge,Ve,st[0].width,st[0].height);for(let j=0,ee=st.length;j<ee;j++)Re=st[j],Ze?O&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,Re.width,Re.height,Ae,He,Re.data):t.texImage2D(s.TEXTURE_2D,j,Ve,Re.width,Re.height,0,Ae,He,Re.data);w.generateMipmaps=!1}else Ze?(bt&&t.texStorage2D(s.TEXTURE_2D,ge,Ve,he.width,he.height),O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,he.width,he.height,Ae,He,he.data)):t.texImage2D(s.TEXTURE_2D,0,Ve,he.width,he.height,0,Ae,He,he.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ze&&bt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,Ve,st[0].width,st[0].height,he.depth);for(let j=0,ee=st.length;j<ee;j++)if(Re=st[j],w.format!==Pn)if(Ae!==null)if(Ze){if(O)if(w.layerUpdates.size>0){const Me=gd(Re.width,Re.height,w.format,w.type);for(const _e of w.layerUpdates){const $e=Re.data.subarray(_e*Me/Re.data.BYTES_PER_ELEMENT,(_e+1)*Me/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,_e,Re.width,Re.height,1,Ae,$e)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,Re.width,Re.height,he.depth,Ae,Re.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,Ve,Re.width,Re.height,he.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?O&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,Re.width,Re.height,he.depth,Ae,He,Re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,j,Ve,Re.width,Re.height,he.depth,0,Ae,He,Re.data)}else{Ze&&bt&&t.texStorage2D(s.TEXTURE_2D,ge,Ve,st[0].width,st[0].height);for(let j=0,ee=st.length;j<ee;j++)Re=st[j],w.format!==Pn?Ae!==null?Ze?O&&t.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,Re.width,Re.height,Ae,Re.data):t.compressedTexImage2D(s.TEXTURE_2D,j,Ve,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?O&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,Re.width,Re.height,Ae,He,Re.data):t.texImage2D(s.TEXTURE_2D,j,Ve,Re.width,Re.height,0,Ae,He,Re.data)}else if(w.isDataArrayTexture)if(Ze){if(bt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,Ve,he.width,he.height,he.depth),O)if(w.layerUpdates.size>0){const j=gd(he.width,he.height,w.format,w.type);for(const ee of w.layerUpdates){const Me=he.data.subarray(ee*j/he.data.BYTES_PER_ELEMENT,(ee+1)*j/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ee,he.width,he.height,1,Ae,He,Me)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ae,He,he.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ve,he.width,he.height,he.depth,0,Ae,He,he.data);else if(w.isData3DTexture)Ze?(bt&&t.texStorage3D(s.TEXTURE_3D,ge,Ve,he.width,he.height,he.depth),O&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ae,He,he.data)):t.texImage3D(s.TEXTURE_3D,0,Ve,he.width,he.height,he.depth,0,Ae,He,he.data);else if(w.isFramebufferTexture){if(bt)if(Ze)t.texStorage2D(s.TEXTURE_2D,ge,Ve,he.width,he.height);else{let j=he.width,ee=he.height;for(let Me=0;Me<ge;Me++)t.texImage2D(s.TEXTURE_2D,Me,Ve,j,ee,0,Ae,He,null),j>>=1,ee>>=1}}else if(st.length>0){if(Ze&&bt){const j=Ie(st[0]);t.texStorage2D(s.TEXTURE_2D,ge,Ve,j.width,j.height)}for(let j=0,ee=st.length;j<ee;j++)Re=st[j],Ze?O&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,Ae,He,Re):t.texImage2D(s.TEXTURE_2D,j,Ve,Ae,He,Re);w.generateMipmaps=!1}else if(Ze){if(bt){const j=Ie(he);t.texStorage2D(s.TEXTURE_2D,ge,Ve,j.width,j.height)}O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ae,He,he)}else t.texImage2D(s.TEXTURE_2D,0,Ve,Ae,He,he);p(w)&&m(Q),Le.__version=Z.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function le(L,w,G){if(w.image.length!==6)return;const Q=ze(L,w),ie=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+G);const Z=n.get(ie);if(ie.version!==Z.__version||Q===!0){t.activeTexture(s.TEXTURE0+G);const Le=ot.getPrimaries(ot.workingColorSpace),ve=w.colorSpace===Oi?null:ot.getPrimaries(w.colorSpace),Ee=w.colorSpace===Oi||Le===ve?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const ct=w.isCompressedTexture||w.image[0].isCompressedTexture,he=w.image[0]&&w.image[0].isDataTexture,Ae=[];for(let ee=0;ee<6;ee++)!ct&&!he?Ae[ee]=x(w.image[ee],!0,i.maxCubemapSize):Ae[ee]=he?w.image[ee].image:w.image[ee],Ae[ee]=wt(w,Ae[ee]);const He=Ae[0],Ve=r.convert(w.format,w.colorSpace),Re=r.convert(w.type),st=v(w.internalFormat,Ve,Re,w.colorSpace),Ze=w.isVideoTexture!==!0,bt=Z.__version===void 0||Q===!0,O=ie.dataReady;let ge=E(w,He);be(s.TEXTURE_CUBE_MAP,w);let j;if(ct){Ze&&bt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,st,He.width,He.height);for(let ee=0;ee<6;ee++){j=Ae[ee].mipmaps;for(let Me=0;Me<j.length;Me++){const _e=j[Me];w.format!==Pn?Ve!==null?Ze?O&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Me,0,0,_e.width,_e.height,Ve,_e.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Me,st,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Me,0,0,_e.width,_e.height,Ve,Re,_e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Me,st,_e.width,_e.height,0,Ve,Re,_e.data)}}}else{if(j=w.mipmaps,Ze&&bt){j.length>0&&ge++;const ee=Ie(Ae[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,st,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(he){Ze?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ae[ee].width,Ae[ee].height,Ve,Re,Ae[ee].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,st,Ae[ee].width,Ae[ee].height,0,Ve,Re,Ae[ee].data);for(let Me=0;Me<j.length;Me++){const $e=j[Me].image[ee].image;Ze?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Me+1,0,0,$e.width,$e.height,Ve,Re,$e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Me+1,st,$e.width,$e.height,0,Ve,Re,$e.data)}}else{Ze?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,Ve,Re,Ae[ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,st,Ve,Re,Ae[ee]);for(let Me=0;Me<j.length;Me++){const _e=j[Me];Ze?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Me+1,0,0,Ve,Re,_e.image[ee]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ee,Me+1,st,Ve,Re,_e.image[ee])}}}p(w)&&m(s.TEXTURE_CUBE_MAP),Z.__version=ie.version,w.onUpdate&&w.onUpdate(w)}L.__version=w.version}function Se(L,w,G,Q,ie,Z){const Le=r.convert(G.format,G.colorSpace),ve=r.convert(G.type),Ee=v(G.internalFormat,Le,ve,G.colorSpace),ct=n.get(w),he=n.get(G);if(he.__renderTarget=w,!ct.__hasExternalTextures){const Ae=Math.max(1,w.width>>Z),He=Math.max(1,w.height>>Z);ie===s.TEXTURE_3D||ie===s.TEXTURE_2D_ARRAY?t.texImage3D(ie,Z,Ee,Ae,He,w.depth,0,Le,ve,null):t.texImage2D(ie,Z,Ee,Ae,He,0,Le,ve,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),it(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Q,ie,he.__webglTexture,0,et(w)):(ie===s.TEXTURE_2D||ie>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Q,ie,he.__webglTexture,Z),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ce(L,w,G){if(s.bindRenderbuffer(s.RENDERBUFFER,L),w.depthBuffer){const Q=w.depthTexture,ie=Q&&Q.isDepthTexture?Q.type:null,Z=y(w.stencilBuffer,ie),Le=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=et(w);it(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ve,Z,w.width,w.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,ve,Z,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Z,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Le,s.RENDERBUFFER,L)}else{const Q=w.textures;for(let ie=0;ie<Q.length;ie++){const Z=Q[ie],Le=r.convert(Z.format,Z.colorSpace),ve=r.convert(Z.type),Ee=v(Z.internalFormat,Le,ve,Z.colorSpace),ct=et(w);G&&it(w)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct,Ee,w.width,w.height):it(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct,Ee,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,Ee,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Te(L,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=n.get(w.depthTexture);Q.__renderTarget=w,(!Q.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),X(w.depthTexture,0);const ie=Q.__webglTexture,Z=et(w);if(w.depthTexture.format===Zs)it(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ie,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ie,0);else if(w.depthTexture.format===or)it(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ie,0,Z):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Pe(L){const w=n.get(L),G=L.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==L.depthTexture){const Q=L.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Q){const ie=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Q.removeEventListener("dispose",ie)};Q.addEventListener("dispose",ie),w.__depthDisposeCallback=ie}w.__boundDepthTexture=Q}if(L.depthTexture&&!w.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Te(w.__webglFramebuffer,L)}else if(G){w.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[Q]),w.__webglDepthbuffer[Q]===void 0)w.__webglDepthbuffer[Q]=s.createRenderbuffer(),ce(w.__webglDepthbuffer[Q],L,!1);else{const ie=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[Q];s.bindRenderbuffer(s.RENDERBUFFER,Z),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),ce(w.__webglDepthbuffer,L,!1);else{const Q=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ie=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ie),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,ie)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function te(L,w,G){const Q=n.get(L);w!==void 0&&Se(Q.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Pe(L)}function oe(L){const w=L.texture,G=n.get(L),Q=n.get(w);L.addEventListener("dispose",R);const ie=L.textures,Z=L.isWebGLCubeRenderTarget===!0,Le=ie.length>1;if(Le||(Q.__webglTexture===void 0&&(Q.__webglTexture=s.createTexture()),Q.__version=w.version,o.memory.textures++),Z){G.__webglFramebuffer=[];for(let ve=0;ve<6;ve++)if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer[ve]=[];for(let Ee=0;Ee<w.mipmaps.length;Ee++)G.__webglFramebuffer[ve][Ee]=s.createFramebuffer()}else G.__webglFramebuffer[ve]=s.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){G.__webglFramebuffer=[];for(let ve=0;ve<w.mipmaps.length;ve++)G.__webglFramebuffer[ve]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Le)for(let ve=0,Ee=ie.length;ve<Ee;ve++){const ct=n.get(ie[ve]);ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&it(L)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ve=0;ve<ie.length;ve++){const Ee=ie[ve];G.__webglColorRenderbuffer[ve]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[ve]);const ct=r.convert(Ee.format,Ee.colorSpace),he=r.convert(Ee.type),Ae=v(Ee.internalFormat,ct,he,Ee.colorSpace,L.isXRRenderTarget===!0),He=et(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,He,Ae,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ve,s.RENDERBUFFER,G.__webglColorRenderbuffer[ve])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),ce(G.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Z){t.bindTexture(s.TEXTURE_CUBE_MAP,Q.__webglTexture),be(s.TEXTURE_CUBE_MAP,w);for(let ve=0;ve<6;ve++)if(w.mipmaps&&w.mipmaps.length>0)for(let Ee=0;Ee<w.mipmaps.length;Ee++)Se(G.__webglFramebuffer[ve][Ee],L,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,Ee);else Se(G.__webglFramebuffer[ve],L,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0);p(w)&&m(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let ve=0,Ee=ie.length;ve<Ee;ve++){const ct=ie[ve],he=n.get(ct);t.bindTexture(s.TEXTURE_2D,he.__webglTexture),be(s.TEXTURE_2D,ct),Se(G.__webglFramebuffer,L,ct,s.COLOR_ATTACHMENT0+ve,s.TEXTURE_2D,0),p(ct)&&m(s.TEXTURE_2D)}t.unbindTexture()}else{let ve=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ve=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ve,Q.__webglTexture),be(ve,w),w.mipmaps&&w.mipmaps.length>0)for(let Ee=0;Ee<w.mipmaps.length;Ee++)Se(G.__webglFramebuffer[Ee],L,w,s.COLOR_ATTACHMENT0,ve,Ee);else Se(G.__webglFramebuffer,L,w,s.COLOR_ATTACHMENT0,ve,0);p(w)&&m(ve),t.unbindTexture()}L.depthBuffer&&Pe(L)}function Xe(L){const w=L.textures;for(let G=0,Q=w.length;G<Q;G++){const ie=w[G];if(p(ie)){const Z=_(L),Le=n.get(ie).__webglTexture;t.bindTexture(Z,Le),m(Z),t.unbindTexture()}}}const Be=[],D=[];function Ht(L){if(L.samples>0){if(it(L)===!1){const w=L.textures,G=L.width,Q=L.height;let ie=s.COLOR_BUFFER_BIT;const Z=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=n.get(L),ve=w.length>1;if(ve)for(let Ee=0;Ee<w.length;Ee++)t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ee=0;Ee<w.length;Ee++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ie|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ie|=s.STENCIL_BUFFER_BIT)),ve){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Le.__webglColorRenderbuffer[Ee]);const ct=n.get(w[Ee]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,ct,0)}s.blitFramebuffer(0,0,G,Q,0,0,G,Q,ie,s.NEAREST),c===!0&&(Be.length=0,D.length=0,Be.push(s.COLOR_ATTACHMENT0+Ee),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Be.push(Z),D.push(Z),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,D)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Be))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ve)for(let Ee=0;Ee<w.length;Ee++){t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,Le.__webglColorRenderbuffer[Ee]);const ct=n.get(w[Ee]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,ct,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const w=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function et(L){return Math.min(i.maxSamples,L.samples)}function it(L){const w=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function De(L){const w=o.render.frame;h.get(L)!==w&&(h.set(L,w),L.update())}function wt(L,w){const G=L.colorSpace,Q=L.format,ie=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==un&&G!==Oi&&(ot.getTransfer(G)===Mt?(Q!==Pn||ie!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),w}function Ie(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=U,this.setTexture2D=X,this.setTexture2DArray=V,this.setTexture3D=J,this.setTextureCube=H,this.rebindTextures=te,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Xe,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=it}function O_(s,e){function t(n,i=Oi){let r;const o=ot.getTransfer(i);if(n===wi)return s.UNSIGNED_BYTE;if(n===bh)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Sh)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Uf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Nf)return s.BYTE;if(n===kf)return s.SHORT;if(n===Qr)return s.UNSIGNED_SHORT;if(n===Mh)return s.INT;if(n===fs)return s.UNSIGNED_INT;if(n===Hn)return s.FLOAT;if(n===go)return s.HALF_FLOAT;if(n===Of)return s.ALPHA;if(n===Ff)return s.RGB;if(n===Pn)return s.RGBA;if(n===zf)return s.LUMINANCE;if(n===Bf)return s.LUMINANCE_ALPHA;if(n===Zs)return s.DEPTH_COMPONENT;if(n===or)return s.DEPTH_STENCIL;if(n===Ba)return s.RED;if(n===wh)return s.RED_INTEGER;if(n===Hf)return s.RG;if(n===Th)return s.RG_INTEGER;if(n===Eh)return s.RGBA_INTEGER;if(n===da||n===fa||n===pa||n===ma)if(o===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===da)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===da)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===Ml||n===bl||n===Sl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wl||n===Tl||n===El)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wl||n===Tl)return o===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===El)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Al||n===Rl||n===Cl||n===Pl||n===Ll||n===Il||n===Dl||n===Nl||n===kl||n===Ul||n===Ol||n===Fl||n===zl||n===Bl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Il)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ul)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bl)return o===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ga||n===Hl||n===Gl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ga)return o===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Gf||n===Vl||n===Wl||n===Xl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ga)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const F_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z_=`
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

}`;class B_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Bt,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ti({vertexShader:F_,fragmentShader:z_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class H_ extends pr{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null;const x=new B_,p=t.getContextAttributes();let m=null,_=null;const v=[],y=[],E=new ue;let S=null;const R=new hn;R.viewport=new at;const A=new hn;A.viewport=new at;const b=[R,A],M=new Qg;let C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let le=v[K];return le===void 0&&(le=new wc,v[K]=le),le.getTargetRaySpace()},this.getControllerGrip=function(K){let le=v[K];return le===void 0&&(le=new wc,v[K]=le),le.getGripSpace()},this.getHand=function(K){let le=v[K];return le===void 0&&(le=new wc,v[K]=le),le.getHandSpace()};function k(K){const le=y.indexOf(K.inputSource);if(le===-1)return;const Se=v[le];Se!==void 0&&(Se.update(K.inputSource,K.frame,l||o),Se.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",X);for(let K=0;K<v.length;K++){const le=y[K];le!==null&&(y[K]=null,v[K].disconnect(le))}C=null,U=null,x.reset(),e.setRenderTarget(m),f=null,d=null,u=null,i=null,_=null,ze.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",B),i.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(E),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,ce=null,Te=null;p.depth&&(Te=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=p.stencil?or:Zs,ce=p.stencil?rr:fs);const Pe={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Pe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new ps(d.textureWidth,d.textureHeight,{format:Pn,type:wi,depthTexture:new rp(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Se={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Se),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new ps(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),ze.setContext(i),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(K){for(let le=0;le<K.removed.length;le++){const Se=K.removed[le],ce=y.indexOf(Se);ce>=0&&(y[ce]=null,v[ce].disconnect(Se))}for(let le=0;le<K.added.length;le++){const Se=K.added[le];let ce=y.indexOf(Se);if(ce===-1){for(let Pe=0;Pe<v.length;Pe++)if(Pe>=y.length){y.push(Se),ce=Pe;break}else if(y[Pe]===null){y[Pe]=Se,ce=Pe;break}if(ce===-1)break}const Te=v[ce];Te&&Te.connect(Se)}}const V=new P,J=new P;function H(K,le,Se){V.setFromMatrixPosition(le.matrixWorld),J.setFromMatrixPosition(Se.matrixWorld);const ce=V.distanceTo(J),Te=le.projectionMatrix.elements,Pe=Se.projectionMatrix.elements,te=Te[14]/(Te[10]-1),oe=Te[14]/(Te[10]+1),Xe=(Te[9]+1)/Te[5],Be=(Te[9]-1)/Te[5],D=(Te[8]-1)/Te[0],Ht=(Pe[8]+1)/Pe[0],et=te*D,it=te*Ht,De=ce/(-D+Ht),wt=De*-D;if(le.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(wt),K.translateZ(De),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Te[10]===-1)K.projectionMatrix.copy(le.projectionMatrix),K.projectionMatrixInverse.copy(le.projectionMatrixInverse);else{const Ie=te+De,L=oe+De,w=et-wt,G=it+(ce-wt),Q=Xe*oe/L*Ie,ie=Be*oe/L*Ie;K.projectionMatrix.makePerspective(w,G,Q,ie,Ie,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function re(K,le){le===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(le.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let le=K.near,Se=K.far;x.texture!==null&&(x.depthNear>0&&(le=x.depthNear),x.depthFar>0&&(Se=x.depthFar)),M.near=A.near=R.near=le,M.far=A.far=R.far=Se,(C!==M.near||U!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,U=M.far),R.layers.mask=K.layers.mask|2,A.layers.mask=K.layers.mask|4,M.layers.mask=R.layers.mask|A.layers.mask;const ce=K.parent,Te=M.cameras;re(M,ce);for(let Pe=0;Pe<Te.length;Pe++)re(Te[Pe],ce);Te.length===2?H(M,R,A):M.projectionMatrix.copy(R.projectionMatrix),fe(K,M,ce)};function fe(K,le,Se){Se===null?K.matrix.copy(le.matrixWorld):(K.matrix.copy(Se.matrixWorld),K.matrix.invert(),K.matrix.multiply(le.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(le.projectionMatrix),K.projectionMatrixInverse.copy(le.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ar*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(M)};let pe=null;function be(K,le){if(h=le.getViewerPose(l||o),g=le,h!==null){const Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let ce=!1;Se.length!==M.cameras.length&&(M.cameras.length=0,ce=!0);for(let te=0;te<Se.length;te++){const oe=Se[te];let Xe=null;if(f!==null)Xe=f.getViewport(oe);else{const D=u.getViewSubImage(d,oe);Xe=D.viewport,te===0&&(e.setRenderTargetTextures(_,D.colorTexture,d.ignoreDepthValues?void 0:D.depthStencilTexture),e.setRenderTarget(_))}let Be=b[te];Be===void 0&&(Be=new hn,Be.layers.enable(te),Be.viewport=new at,b[te]=Be),Be.matrix.fromArray(oe.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(oe.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),te===0&&(M.matrix.copy(Be.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ce===!0&&M.cameras.push(Be)}const Te=i.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const te=u.getDepthInformation(Se[0]);te&&te.isValid&&te.texture&&x.init(e,te,i.renderState)}}for(let Se=0;Se<v.length;Se++){const ce=y[Se],Te=v[Se];ce!==null&&Te!==void 0&&Te.update(ce,le,l||o)}pe&&pe(K,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),g=null}const ze=new bp;ze.setAnimationLoop(be),this.setAnimationLoop=function(K){pe=K},this.dispose=function(){}}}const es=new wn,G_=new Oe;function V_(s,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Zf(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,_,v,y){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,_,v):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Kt&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Kt&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const _=e.get(m),v=_.envMap,y=_.envMapRotation;v&&(p.envMap.value=v,es.copy(y),es.x*=-1,es.y*=-1,es.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),p.envMapRotation.value.setFromMatrix4(G_.makeRotationFromEuler(es)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,_,v){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*_,p.scale.value=v*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,_){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Kt&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){const _=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function W_(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){const y=v.program;n.uniformBlockBinding(_,y)}function l(_,v){let y=i[_.id];y===void 0&&(g(_),y=h(_),i[_.id]=y,_.addEventListener("dispose",p));const E=v.program;n.updateUBOMapping(_,E);const S=e.render.frame;r[_.id]!==S&&(d(_),r[_.id]=S)}function h(_){const v=u();_.__bindingPointIndex=v;const y=s.createBuffer(),E=_.__size,S=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,E,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const v=i[_.id],y=_.uniforms,E=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let S=0,R=y.length;S<R;S++){const A=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,M=A.length;b<M;b++){const C=A[b];if(f(C,S,b,E)===!0){const U=C.__offset,k=Array.isArray(C.value)?C.value:[C.value];let B=0;for(let X=0;X<k.length;X++){const V=k[X],J=x(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,U+B,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,B),B+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,v,y,E){const S=_.value,R=v+"_"+y;if(E[R]===void 0)return typeof S=="number"||typeof S=="boolean"?E[R]=S:E[R]=S.clone(),!0;{const A=E[R];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return E[R]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function g(_){const v=_.uniforms;let y=0;const E=16;for(let R=0,A=v.length;R<A;R++){const b=Array.isArray(v[R])?v[R]:[v[R]];for(let M=0,C=b.length;M<C;M++){const U=b[M],k=Array.isArray(U.value)?U.value:[U.value];for(let B=0,X=k.length;B<X;B++){const V=k[B],J=x(V),H=y%E,re=H%J.boundary,fe=H+re;y+=re,fe!==0&&E-fe<J.storage&&(y+=E-fe),U.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=J.storage}}}const S=y%E;return S>0&&(y+=E-S),_.__size=y,_.__cache={},this}function x(_){const v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function p(_){const v=_.target;v.removeEventListener("dispose",p);const y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function m(){for(const _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}class X_{constructor(e={}){const{canvas:t=bm(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),x=new Int32Array(4);let p=null,m=null;const _=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=St,this.toneMapping=Vi,this.toneMappingExposure=1;const y=this;let E=!1,S=0,R=0,A=null,b=-1,M=null;const C=new at,U=new at;let k=null;const B=new se(0);let X=0,V=t.width,J=t.height,H=1,re=null,fe=null;const pe=new at(0,0,V,J),be=new at(0,0,V,J);let ze=!1;const K=new Dh;let le=!1,Se=!1;this.transmissionResolutionScale=1;const ce=new Oe,Te=new Oe,Pe=new P,te=new at,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Xe=!1;function Be(){return A===null?H:1}let D=n;function Ht(T,F){return t.getContext(T,F)}try{const T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${yh}`),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",Me,!1),t.addEventListener("webglcontextcreationerror",_e,!1),D===null){const F="webgl2";if(D=Ht(F,T),D===null)throw Ht(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let et,it,De,wt,Ie,L,w,G,Q,ie,Z,Le,ve,Ee,ct,he,Ae,He,Ve,Re,st,Ze,bt,O;function ge(){et=new ty(D),et.init(),Ze=new O_(D,et),it=new jv(D,et,e,Ze),De=new k_(D,et),it.reverseDepthBuffer&&d&&De.buffers.depth.setReversed(!0),wt=new sy(D),Ie=new b_,L=new U_(D,et,De,Ie,it,Ze,wt),w=new $v(y),G=new ey(y),Q=new h1(D),bt=new qv(D,Q),ie=new ny(D,Q,wt,bt),Z=new oy(D,ie,Q,wt),Ve=new ry(D,it,L),he=new Yv(Ie),Le=new M_(y,w,G,et,it,bt,he),ve=new V_(y,Ie),Ee=new w_,ct=new P_(et),He=new Xv(y,w,G,De,Z,f,c),Ae=new D_(y,Z,it),O=new W_(D,wt,it,De),Re=new Kv(D,et,wt),st=new iy(D,et,wt),wt.programs=Le.programs,y.capabilities=it,y.extensions=et,y.properties=Ie,y.renderLists=Ee,y.shadowMap=Ae,y.state=De,y.info=wt}ge();const j=new H_(y,D);this.xr=j,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const T=et.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=et.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(V,J,!1))},this.getSize=function(T){return T.set(V,J)},this.setSize=function(T,F,W=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,J=F,t.width=Math.floor(T*H),t.height=Math.floor(F*H),W===!0&&(t.style.width=T+"px",t.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(V*H,J*H).floor()},this.setDrawingBufferSize=function(T,F,W){V=T,J=F,H=W,t.width=Math.floor(T*W),t.height=Math.floor(F*W),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(pe)},this.setViewport=function(T,F,W,q){T.isVector4?pe.set(T.x,T.y,T.z,T.w):pe.set(T,F,W,q),De.viewport(C.copy(pe).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(be)},this.setScissor=function(T,F,W,q){T.isVector4?be.set(T.x,T.y,T.z,T.w):be.set(T,F,W,q),De.scissor(U.copy(be).multiplyScalar(H).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(T){De.setScissorTest(ze=T)},this.setOpaqueSort=function(T){re=T},this.setTransparentSort=function(T){fe=T},this.getClearColor=function(T){return T.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor(...arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,W=!0){let q=0;if(T){let z=!1;if(A!==null){const ae=A.texture.format;z=ae===Eh||ae===Th||ae===wh}if(z){const ae=A.texture.type,xe=ae===wi||ae===fs||ae===Qr||ae===rr||ae===bh||ae===Sh,we=He.getClearColor(),Ce=He.getClearAlpha(),We=we.r,qe=we.g,Ne=we.b;xe?(g[0]=We,g[1]=qe,g[2]=Ne,g[3]=Ce,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=We,x[1]=qe,x[2]=Ne,x[3]=Ce,D.clearBufferiv(D.COLOR,0,x))}else q|=D.COLOR_BUFFER_BIT}F&&(q|=D.DEPTH_BUFFER_BIT),W&&(q|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",Me,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),He.dispose(),Ee.dispose(),ct.dispose(),Ie.dispose(),w.dispose(),G.dispose(),Z.dispose(),bt.dispose(),O.dispose(),Le.dispose(),j.dispose(),j.removeEventListener("sessionstart",cu),j.removeEventListener("sessionend",lu),Ki.stop()};function ee(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Me(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const T=wt.autoReset,F=Ae.enabled,W=Ae.autoUpdate,q=Ae.needsUpdate,z=Ae.type;ge(),wt.autoReset=T,Ae.enabled=F,Ae.autoUpdate=W,Ae.needsUpdate=q,Ae.type=z}function _e(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function $e(T){const F=T.target;F.removeEventListener("dispose",$e),Ct(F)}function Ct(T){Jt(T),Ie.remove(T)}function Jt(T){const F=Ie.get(T).programs;F!==void 0&&(F.forEach(function(W){Le.releaseProgram(W)}),T.isShaderMaterial&&Le.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,W,q,z,ae){F===null&&(F=oe);const xe=z.isMesh&&z.matrixWorld.determinant()<0,we=r0(T,F,W,q,z);De.setMaterial(q,xe);let Ce=W.index,We=1;if(q.wireframe===!0){if(Ce=ie.getWireframeAttribute(W),Ce===void 0)return;We=2}const qe=W.drawRange,Ne=W.attributes.position;let lt=qe.start*We,pt=(qe.start+qe.count)*We;ae!==null&&(lt=Math.max(lt,ae.start*We),pt=Math.min(pt,(ae.start+ae.count)*We)),Ce!==null?(lt=Math.max(lt,0),pt=Math.min(pt,Ce.count)):Ne!=null&&(lt=Math.max(lt,0),pt=Math.min(pt,Ne.count));const Ot=pt-lt;if(Ot<0||Ot===1/0)return;bt.setup(z,q,we,W,Ce);let Pt,ht=Re;if(Ce!==null&&(Pt=Q.get(Ce),ht=st,ht.setIndex(Pt)),z.isMesh)q.wireframe===!0?(De.setLineWidth(q.wireframeLinewidth*Be()),ht.setMode(D.LINES)):ht.setMode(D.TRIANGLES);else if(z.isLine){let Fe=q.linewidth;Fe===void 0&&(Fe=1),De.setLineWidth(Fe*Be()),z.isLineSegments?ht.setMode(D.LINES):z.isLineLoop?ht.setMode(D.LINE_LOOP):ht.setMode(D.LINE_STRIP)}else z.isPoints?ht.setMode(D.POINTS):z.isSprite&&ht.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)is("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))ht.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Fe=z._multiDrawStarts,Yt=z._multiDrawCounts,mt=z._multiDrawCount,kn=Ce?Q.get(Ce).bytesPerElement:1,vs=Ie.get(q).currentProgram.getUniforms();for(let xn=0;xn<mt;xn++)vs.setValue(D,"_gl_DrawID",xn),ht.render(Fe[xn]/kn,Yt[xn])}else if(z.isInstancedMesh)ht.renderInstances(lt,Ot,z.count);else if(W.isInstancedBufferGeometry){const Fe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Yt=Math.min(W.instanceCount,Fe);ht.renderInstances(lt,Ot,Yt)}else ht.render(lt,Ot)};function xt(T,F,W){T.transparent===!0&&T.side===nn&&T.forceSinglePass===!1?(T.side=Kt,T.needsUpdate=!0,Eo(T,F,W),T.side=bi,T.needsUpdate=!0,Eo(T,F,W),T.side=nn):Eo(T,F,W)}this.compile=function(T,F,W=null){W===null&&(W=T),m=ct.get(W),m.init(F),v.push(m),W.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),T!==W&&T.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(m.pushLight(z),z.castShadow&&m.pushShadow(z))}),m.setupLights();const q=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ae=z.material;if(ae)if(Array.isArray(ae))for(let xe=0;xe<ae.length;xe++){const we=ae[xe];xt(we,W,z),q.add(we)}else xt(ae,W,z),q.add(ae)}),m=v.pop(),q},this.compileAsync=function(T,F,W=null){const q=this.compile(T,F,W);return new Promise(z=>{function ae(){if(q.forEach(function(xe){Ie.get(xe).currentProgram.isReady()&&q.delete(xe)}),q.size===0){z(T);return}setTimeout(ae,10)}et.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let Nn=null;function ri(T){Nn&&Nn(T)}function cu(){Ki.stop()}function lu(){Ki.start()}const Ki=new bp;Ki.setAnimationLoop(ri),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(T){Nn=T,j.setAnimationLoop(T),T===null?Ki.stop():Ki.start()},j.addEventListener("sessionstart",cu),j.addEventListener("sessionend",lu),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(F),F=j.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,F,A),m=ct.get(T,v.length),m.init(F),v.push(m),Te.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),K.setFromProjectionMatrix(Te),Se=this.localClippingEnabled,le=he.init(this.clippingPlanes,Se),p=Ee.get(T,_.length),p.init(),_.push(p),j.enabled===!0&&j.isPresenting===!0){const ae=y.xr.getDepthSensingMesh();ae!==null&&tc(ae,F,-1/0,y.sortObjects)}tc(T,F,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(re,fe),Xe=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Xe&&He.addToRenderList(p,T),this.info.render.frame++,le===!0&&he.beginShadows();const W=m.state.shadowsArray;Ae.render(W,T,F),le===!0&&he.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=p.opaque,z=p.transmissive;if(m.setupLights(),F.isArrayCamera){const ae=F.cameras;if(z.length>0)for(let xe=0,we=ae.length;xe<we;xe++){const Ce=ae[xe];uu(q,z,T,Ce)}Xe&&He.render(T);for(let xe=0,we=ae.length;xe<we;xe++){const Ce=ae[xe];hu(p,T,Ce,Ce.viewport)}}else z.length>0&&uu(q,z,T,F),Xe&&He.render(T),hu(p,T,F);A!==null&&R===0&&(L.updateMultisampleRenderTarget(A),L.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(y,T,F),bt.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(m=v[v.length-1],le===!0&&he.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function tc(T,F,W,q){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||K.intersectsSprite(T)){q&&te.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Te);const xe=Z.update(T),we=T.material;we.visible&&p.push(T,xe,we,W,te.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||K.intersectsObject(T))){const xe=Z.update(T),we=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),te.copy(T.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),te.copy(xe.boundingSphere.center)),te.applyMatrix4(T.matrixWorld).applyMatrix4(Te)),Array.isArray(we)){const Ce=xe.groups;for(let We=0,qe=Ce.length;We<qe;We++){const Ne=Ce[We],lt=we[Ne.materialIndex];lt&&lt.visible&&p.push(T,xe,lt,W,te.z,Ne)}}else we.visible&&p.push(T,xe,we,W,te.z,null)}}const ae=T.children;for(let xe=0,we=ae.length;xe<we;xe++)tc(ae[xe],F,W,q)}function hu(T,F,W,q){const z=T.opaque,ae=T.transmissive,xe=T.transparent;m.setupLightsView(W),le===!0&&he.setGlobalState(y.clippingPlanes,W),q&&De.viewport(C.copy(q)),z.length>0&&To(z,F,W),ae.length>0&&To(ae,F,W),xe.length>0&&To(xe,F,W),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function uu(T,F,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new ps(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?go:wi,minFilter:xi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ot.workingColorSpace}));const ae=m.state.transmissionRenderTarget[q.id],xe=q.viewport||C;ae.setSize(xe.z*y.transmissionResolutionScale,xe.w*y.transmissionResolutionScale);const we=y.getRenderTarget();y.setRenderTarget(ae),y.getClearColor(B),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),Xe&&He.render(W);const Ce=y.toneMapping;y.toneMapping=Vi;const We=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),le===!0&&he.setGlobalState(y.clippingPlanes,q),To(T,W,q),L.updateMultisampleRenderTarget(ae),L.updateRenderTargetMipmap(ae),et.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let Ne=0,lt=F.length;Ne<lt;Ne++){const pt=F[Ne],Ot=pt.object,Pt=pt.geometry,ht=pt.material,Fe=pt.group;if(ht.side===nn&&Ot.layers.test(q.layers)){const Yt=ht.side;ht.side=Kt,ht.needsUpdate=!0,du(Ot,W,q,Pt,ht,Fe),ht.side=Yt,ht.needsUpdate=!0,qe=!0}}qe===!0&&(L.updateMultisampleRenderTarget(ae),L.updateRenderTargetMipmap(ae))}y.setRenderTarget(we),y.setClearColor(B,X),We!==void 0&&(q.viewport=We),y.toneMapping=Ce}function To(T,F,W){const q=F.isScene===!0?F.overrideMaterial:null;for(let z=0,ae=T.length;z<ae;z++){const xe=T[z],we=xe.object,Ce=xe.geometry,We=q===null?xe.material:q,qe=xe.group;we.layers.test(W.layers)&&du(we,F,W,Ce,We,qe)}}function du(T,F,W,q,z,ae){T.onBeforeRender(y,F,W,q,z,ae),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(y,F,W,q,T,ae),z.transparent===!0&&z.side===nn&&z.forceSinglePass===!1?(z.side=Kt,z.needsUpdate=!0,y.renderBufferDirect(W,F,q,z,T,ae),z.side=bi,z.needsUpdate=!0,y.renderBufferDirect(W,F,q,z,T,ae),z.side=nn):y.renderBufferDirect(W,F,q,z,T,ae),T.onAfterRender(y,F,W,q,z,ae)}function Eo(T,F,W){F.isScene!==!0&&(F=oe);const q=Ie.get(T),z=m.state.lights,ae=m.state.shadowsArray,xe=z.state.version,we=Le.getParameters(T,z.state,ae,F,W),Ce=Le.getProgramCacheKey(we);let We=q.programs;q.environment=T.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(T.isMeshStandardMaterial?G:w).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,We===void 0&&(T.addEventListener("dispose",$e),We=new Map,q.programs=We);let qe=We.get(Ce);if(qe!==void 0){if(q.currentProgram===qe&&q.lightsStateVersion===xe)return pu(T,we),qe}else we.uniforms=Le.getUniforms(T),T.onBeforeCompile(we,y),qe=Le.acquireProgram(we,Ce),We.set(Ce,qe),q.uniforms=we.uniforms;const Ne=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ne.clippingPlanes=he.uniform),pu(T,we),q.needsLights=a0(T),q.lightsStateVersion=xe,q.needsLights&&(Ne.ambientLightColor.value=z.state.ambient,Ne.lightProbe.value=z.state.probe,Ne.directionalLights.value=z.state.directional,Ne.directionalLightShadows.value=z.state.directionalShadow,Ne.spotLights.value=z.state.spot,Ne.spotLightShadows.value=z.state.spotShadow,Ne.rectAreaLights.value=z.state.rectArea,Ne.ltc_1.value=z.state.rectAreaLTC1,Ne.ltc_2.value=z.state.rectAreaLTC2,Ne.pointLights.value=z.state.point,Ne.pointLightShadows.value=z.state.pointShadow,Ne.hemisphereLights.value=z.state.hemi,Ne.directionalShadowMap.value=z.state.directionalShadowMap,Ne.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ne.spotShadowMap.value=z.state.spotShadowMap,Ne.spotLightMatrix.value=z.state.spotLightMatrix,Ne.spotLightMap.value=z.state.spotLightMap,Ne.pointShadowMap.value=z.state.pointShadowMap,Ne.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=qe,q.uniformsList=null,qe}function fu(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=xa.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function pu(T,F){const W=Ie.get(T);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function r0(T,F,W,q,z){F.isScene!==!0&&(F=oe),L.resetTextureUnits();const ae=F.fog,xe=q.isMeshStandardMaterial?F.environment:null,we=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:un,Ce=(q.isMeshStandardMaterial?G:w).get(q.envMap||xe),We=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,qe=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ne=!!W.morphAttributes.position,lt=!!W.morphAttributes.normal,pt=!!W.morphAttributes.color;let Ot=Vi;q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ot=y.toneMapping);const Pt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ht=Pt!==void 0?Pt.length:0,Fe=Ie.get(q),Yt=m.state.lights;if(le===!0&&(Se===!0||T!==M)){const on=T===M&&q.id===b;he.setState(q,T,on)}let mt=!1;q.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Yt.state.version||Fe.outputColorSpace!==we||z.isBatchedMesh&&Fe.batching===!1||!z.isBatchedMesh&&Fe.batching===!0||z.isBatchedMesh&&Fe.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Fe.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Fe.instancing===!1||!z.isInstancedMesh&&Fe.instancing===!0||z.isSkinnedMesh&&Fe.skinning===!1||!z.isSkinnedMesh&&Fe.skinning===!0||z.isInstancedMesh&&Fe.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Fe.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Fe.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Fe.instancingMorph===!1&&z.morphTexture!==null||Fe.envMap!==Ce||q.fog===!0&&Fe.fog!==ae||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==he.numPlanes||Fe.numIntersection!==he.numIntersection)||Fe.vertexAlphas!==We||Fe.vertexTangents!==qe||Fe.morphTargets!==Ne||Fe.morphNormals!==lt||Fe.morphColors!==pt||Fe.toneMapping!==Ot||Fe.morphTargetsCount!==ht)&&(mt=!0):(mt=!0,Fe.__version=q.version);let kn=Fe.currentProgram;mt===!0&&(kn=Eo(q,F,z));let vs=!1,xn=!1,_r=!1;const Et=kn.getUniforms(),Tn=Fe.uniforms;if(De.useProgram(kn.program)&&(vs=!0,xn=!0,_r=!0),q.id!==b&&(b=q.id,xn=!0),vs||M!==T){De.buffers.depth.getReversed()?(ce.copy(T.projectionMatrix),wm(ce),Tm(ce),Et.setValue(D,"projectionMatrix",ce)):Et.setValue(D,"projectionMatrix",T.projectionMatrix),Et.setValue(D,"viewMatrix",T.matrixWorldInverse);const fn=Et.map.cameraPosition;fn!==void 0&&fn.setValue(D,Pe.setFromMatrixPosition(T.matrixWorld)),it.logarithmicDepthBuffer&&Et.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Et.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,xn=!0,_r=!0)}if(z.isSkinnedMesh){Et.setOptional(D,z,"bindMatrix"),Et.setOptional(D,z,"bindMatrixInverse");const on=z.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Et.setValue(D,"boneTexture",on.boneTexture,L))}z.isBatchedMesh&&(Et.setOptional(D,z,"batchingTexture"),Et.setValue(D,"batchingTexture",z._matricesTexture,L),Et.setOptional(D,z,"batchingIdTexture"),Et.setValue(D,"batchingIdTexture",z._indirectTexture,L),Et.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&Et.setValue(D,"batchingColorTexture",z._colorsTexture,L));const En=W.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&Ve.update(z,W,kn),(xn||Fe.receiveShadow!==z.receiveShadow)&&(Fe.receiveShadow=z.receiveShadow,Et.setValue(D,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Tn.envMap.value=Ce,Tn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(Tn.envMapIntensity.value=F.environmentIntensity),xn&&(Et.setValue(D,"toneMappingExposure",y.toneMappingExposure),Fe.needsLights&&o0(Tn,_r),ae&&q.fog===!0&&ve.refreshFogUniforms(Tn,ae),ve.refreshMaterialUniforms(Tn,q,H,J,m.state.transmissionRenderTarget[T.id]),xa.upload(D,fu(Fe),Tn,L)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(xa.upload(D,fu(Fe),Tn,L),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Et.setValue(D,"center",z.center),Et.setValue(D,"modelViewMatrix",z.modelViewMatrix),Et.setValue(D,"normalMatrix",z.normalMatrix),Et.setValue(D,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const on=q.uniformsGroups;for(let fn=0,nc=on.length;fn<nc;fn++){const ji=on[fn];O.update(ji,kn),O.bind(ji,kn)}}return kn}function o0(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function a0(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,F,W){Ie.get(T.texture).__webglTexture=F,Ie.get(T.depthTexture).__webglTexture=W;const q=Ie.get(T);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=W===void 0,q.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){const W=Ie.get(T);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0};const c0=D.createFramebuffer();this.setRenderTarget=function(T,F=0,W=0){A=T,S=F,R=W;let q=!0,z=null,ae=!1,xe=!1;if(T){const Ce=Ie.get(T);if(Ce.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(D.FRAMEBUFFER,null),q=!1;else if(Ce.__webglFramebuffer===void 0)L.setupRenderTarget(T);else if(Ce.__hasExternalTextures)L.rebindTextures(T,Ie.get(T.texture).__webglTexture,Ie.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ne=T.depthTexture;if(Ce.__boundDepthTexture!==Ne){if(Ne!==null&&Ie.has(Ne)&&(T.width!==Ne.image.width||T.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(T)}}const We=T.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(xe=!0);const qe=Ie.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(qe[F])?z=qe[F][W]:z=qe[F],ae=!0):T.samples>0&&L.useMultisampledRTT(T)===!1?z=Ie.get(T).__webglMultisampledFramebuffer:Array.isArray(qe)?z=qe[W]:z=qe,C.copy(T.viewport),U.copy(T.scissor),k=T.scissorTest}else C.copy(pe).multiplyScalar(H).floor(),U.copy(be).multiplyScalar(H).floor(),k=ze;if(W!==0&&(z=c0),De.bindFramebuffer(D.FRAMEBUFFER,z)&&q&&De.drawBuffers(T,z),De.viewport(C),De.scissor(U),De.setScissorTest(k),ae){const Ce=Ie.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ce.__webglTexture,W)}else if(xe){const Ce=Ie.get(T.texture),We=F;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ce.__webglTexture,W,We)}else if(T!==null&&W!==0){const Ce=Ie.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ce.__webglTexture,W)}b=-1},this.readRenderTargetPixels=function(T,F,W,q,z,ae,xe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we){De.bindFramebuffer(D.FRAMEBUFFER,we);try{const Ce=T.texture,We=Ce.format,qe=Ce.type;if(!it.textureFormatReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!it.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-q&&W>=0&&W<=T.height-z&&D.readPixels(F,W,q,z,Ze.convert(We),Ze.convert(qe),ae)}finally{const Ce=A!==null?Ie.get(A).__webglFramebuffer:null;De.bindFramebuffer(D.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(T,F,W,q,z,ae,xe){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ie.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we){const Ce=T.texture,We=Ce.format,qe=Ce.type;if(!it.textureFormatReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!it.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-q&&W>=0&&W<=T.height-z){De.bindFramebuffer(D.FRAMEBUFFER,we);const Ne=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ne),D.bufferData(D.PIXEL_PACK_BUFFER,ae.byteLength,D.STREAM_READ),D.readPixels(F,W,q,z,Ze.convert(We),Ze.convert(qe),0);const lt=A!==null?Ie.get(A).__webglFramebuffer:null;De.bindFramebuffer(D.FRAMEBUFFER,lt);const pt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Sm(D,pt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ne),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ae),D.deleteBuffer(Ne),D.deleteSync(pt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,W=0){T.isTexture!==!0&&(is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);const q=Math.pow(2,-W),z=Math.floor(T.image.width*q),ae=Math.floor(T.image.height*q),xe=F!==null?F.x:0,we=F!==null?F.y:0;L.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,xe,we,z,ae),De.unbindTexture()};const l0=D.createFramebuffer(),h0=D.createFramebuffer();this.copyTextureToTexture=function(T,F,W=null,q=null,z=0,ae=null){T.isTexture!==!0&&(is("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,T=arguments[1],F=arguments[2],ae=arguments[3]||0,W=null),ae===null&&(z!==0?(is("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=z,z=0):ae=0);let xe,we,Ce,We,qe,Ne,lt,pt,Ot;const Pt=T.isCompressedTexture?T.mipmaps[ae]:T.image;if(W!==null)xe=W.max.x-W.min.x,we=W.max.y-W.min.y,Ce=W.isBox3?W.max.z-W.min.z:1,We=W.min.x,qe=W.min.y,Ne=W.isBox3?W.min.z:0;else{const En=Math.pow(2,-z);xe=Math.floor(Pt.width*En),we=Math.floor(Pt.height*En),T.isDataArrayTexture?Ce=Pt.depth:T.isData3DTexture?Ce=Math.floor(Pt.depth*En):Ce=1,We=0,qe=0,Ne=0}q!==null?(lt=q.x,pt=q.y,Ot=q.z):(lt=0,pt=0,Ot=0);const ht=Ze.convert(F.format),Fe=Ze.convert(F.type);let Yt;F.isData3DTexture?(L.setTexture3D(F,0),Yt=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(L.setTexture2DArray(F,0),Yt=D.TEXTURE_2D_ARRAY):(L.setTexture2D(F,0),Yt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);const mt=D.getParameter(D.UNPACK_ROW_LENGTH),kn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),vs=D.getParameter(D.UNPACK_SKIP_PIXELS),xn=D.getParameter(D.UNPACK_SKIP_ROWS),_r=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Pt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Pt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,We),D.pixelStorei(D.UNPACK_SKIP_ROWS,qe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ne);const Et=T.isDataArrayTexture||T.isData3DTexture,Tn=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){const En=Ie.get(T),on=Ie.get(F),fn=Ie.get(En.__renderTarget),nc=Ie.get(on.__renderTarget);De.bindFramebuffer(D.READ_FRAMEBUFFER,fn.__webglFramebuffer),De.bindFramebuffer(D.DRAW_FRAMEBUFFER,nc.__webglFramebuffer);for(let ji=0;ji<Ce;ji++)Et&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ie.get(T).__webglTexture,z,Ne+ji),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ie.get(F).__webglTexture,ae,Ot+ji)),D.blitFramebuffer(We,qe,xe,we,lt,pt,xe,we,D.DEPTH_BUFFER_BIT,D.NEAREST);De.bindFramebuffer(D.READ_FRAMEBUFFER,null),De.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||T.isRenderTargetTexture||Ie.has(T)){const En=Ie.get(T),on=Ie.get(F);De.bindFramebuffer(D.READ_FRAMEBUFFER,l0),De.bindFramebuffer(D.DRAW_FRAMEBUFFER,h0);for(let fn=0;fn<Ce;fn++)Et?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,En.__webglTexture,z,Ne+fn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,En.__webglTexture,z),Tn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,on.__webglTexture,ae,Ot+fn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,on.__webglTexture,ae),z!==0?D.blitFramebuffer(We,qe,xe,we,lt,pt,xe,we,D.COLOR_BUFFER_BIT,D.NEAREST):Tn?D.copyTexSubImage3D(Yt,ae,lt,pt,Ot+fn,We,qe,xe,we):D.copyTexSubImage2D(Yt,ae,lt,pt,We,qe,xe,we);De.bindFramebuffer(D.READ_FRAMEBUFFER,null),De.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Tn?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Yt,ae,lt,pt,Ot,xe,we,Ce,ht,Fe,Pt.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Yt,ae,lt,pt,Ot,xe,we,Ce,ht,Pt.data):D.texSubImage3D(Yt,ae,lt,pt,Ot,xe,we,Ce,ht,Fe,Pt):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ae,lt,pt,xe,we,ht,Fe,Pt.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ae,lt,pt,Pt.width,Pt.height,ht,Pt.data):D.texSubImage2D(D.TEXTURE_2D,ae,lt,pt,xe,we,ht,Fe,Pt);D.pixelStorei(D.UNPACK_ROW_LENGTH,mt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,kn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,vs),D.pixelStorei(D.UNPACK_SKIP_ROWS,xn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,_r),ae===0&&F.generateMipmaps&&D.generateMipmap(Yt),De.unbindTexture()},this.copyTextureToTexture3D=function(T,F,W=null,q=null,z=0){return T.isTexture!==!0&&(is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,q=arguments[1]||null,T=arguments[2],F=arguments[3],z=arguments[4]||0),is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,W,q,z)},this.initRenderTarget=function(T){Ie.get(T).__webglFramebuffer===void 0&&L.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?L.setTextureCube(T,0):T.isData3DTexture?L.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?L.setTexture2DArray(T,0):L.setTexture2D(T,0),De.unbindTexture()},this.resetState=function(){S=0,R=0,A=null,De.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}}function Hd(s,e){if(e===$0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===ql||e===Vf){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===ql)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class q_ extends xr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Z_(t)}),this.register(function(t){return new J_(t)}),this.register(function(t){return new aM(t)}),this.register(function(t){return new cM(t)}),this.register(function(t){return new lM(t)}),this.register(function(t){return new eM(t)}),this.register(function(t){return new tM(t)}),this.register(function(t){return new nM(t)}),this.register(function(t){return new iM(t)}),this.register(function(t){return new $_(t)}),this.register(function(t){return new sM(t)}),this.register(function(t){return new Q_(t)}),this.register(function(t){return new oM(t)}),this.register(function(t){return new rM(t)}),this.register(function(t){return new j_(t)}),this.register(function(t){return new hM(t)}),this.register(function(t){return new uM(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=jr.extractUrlBase(e);o=jr.resolveURL(l,this.path)}else o=jr.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new yp(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Ap){try{o[nt.KHR_BINARY_GLTF]=new dM(e)}catch(u){i&&i(u);return}r=JSON.parse(o[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new TM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case nt.KHR_MATERIALS_UNLIT:o[u]=new Y_;break;case nt.KHR_DRACO_MESH_COMPRESSION:o[u]=new fM(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:o[u]=new pM;break;case nt.KHR_MESH_QUANTIZATION:o[u]=new mM;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function K_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class j_{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new se(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],un);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ql(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Yg(h),l.distance=u;break;case"spot":l=new Mp(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),mi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class Y_{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return Ut}extendParams(e,t,n){const i=[];e.color=new se(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],un),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,St))}return Promise.all(i)}}class $_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class Z_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ii}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ue(a,a)}return Promise.all(r)}}class J_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ii}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Q_{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ii}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class eM{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ii}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new se(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],un)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,St)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class tM{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ii}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class nM{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ii}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new se().setRGB(a[0],a[1],a[2],un),Promise.all(r)}}class iM{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ii}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class sM{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ii}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new se().setRGB(a[0],a[1],a[2],un),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,St)),Promise.all(r)}}class rM{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ii}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class oM{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ii}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class aM{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class cM{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class lM{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class hM{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class uM{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Rn.TRIANGLES&&l.mode!==Rn.TRIANGLE_STRIP&&l.mode!==Rn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(const g of u){const x=new Oe,p=new P,m=new In,_=new P(1,1,1),v=new Wn(g.geometry,g.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,y),c.SCALE&&_.fromBufferAttribute(c.SCALE,y),v.setMatrixAt(y,x.compose(p,m,_));for(const y in c)if(y==="_COLOR_0"){const E=c[y];v.instanceColor=new Wi(E.array,E.itemSize,E.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&g.geometry.setAttribute(y,c[y]);_t.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Ap="glTF",Ir=12,Gd={JSON:1313821514,BIN:5130562};class dM{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Ir),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Ap)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Ir,r=new DataView(e,Ir);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===Gd.JSON){const l=new Uint8Array(e,Ir+o,a);this.content=n.decode(l)}else if(c===Gd.BIN){const l=Ir+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class fM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=th[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=th[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[e.attributes[h]],f=Qs[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const g in f.attributes){const x=f.attributes[g],p=c[g];p!==void 0&&(x.normalized=p)}u(f)},a,l,un,d)})})}}class pM{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class mM{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}}class Rp extends yo{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,g=e*l,x=g-l,p=-2*f+3*d,m=f-d,_=1-p,v=m-d+u;for(let y=0;y!==a;y++){const E=o[x+y+a],S=o[x+y+c]*h,R=o[g+y+a],A=o[g+y]*h;r[y]=_*E+v*S+p*R+m*A}return r}}const gM=new In;class xM extends Rp{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return gM.fromArray(r).normalize().toArray(r),r}}const Rn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Qs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Vd={9728:sn,9729:Mn,9984:Df,9985:ua,9986:Fr,9987:xi},Wd={33071:zi,33648:Ea,10497:Si},Hc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},th={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Di={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},vM={CUBICSPLINE:void 0,LINEAR:to,STEP:eo},Gc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function yM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new vo({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:bi})),s.DefaultMaterial}function ts(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function mi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function _M(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function MM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function bM(s){let e;const t=s.extensions&&s.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Vc(t.attributes):e=s.indices+":"+Vc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Vc(s.targets[n]);return e}function Vc(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function nh(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function SM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const wM=new Oe;class TM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new K_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new _p(this.options.manager):this.textureLoader=new Jg(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new yp(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ts(r,a,i),mi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load(jr.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=Hc[i.type],a=Qs[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Zt(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=Hc[i.type],l=Qs[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0;let x,p;if(f&&f!==u){const m=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+m+":"+i.count;let v=t.cache.get(_);v||(x=new l(a,m*f,i.count*f/h),v=new ep(x,f/h),t.cache.add(_,v)),p=new io(v,c,d%f/h,g)}else a===null?x=new l(i.count*c):x=new l(a,d,i.count*c),p=new Zt(x,c,g);if(i.sparse!==void 0){const m=Hc.SCALAR,_=Qs[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,E=new _(o[1],v,i.sparse.count*m),S=new l(o[2],y,i.sparse.count*c);a!==null&&(p=new Zt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let R=0,A=E.length;R<A;R++){const b=E[R];if(p.setX(b,S[R*c]),c>=2&&p.setY(b,S[R*c+1]),c>=3&&p.setZ(b,S[R*c+2]),c>=4&&p.setW(b,S[R*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Vd[d.magFilter]||Mn,h.minFilter=Vd[d.minFilter]||xi,h.wrapS=Wd[d.wrapS]||Si,h.wrapT=Wd[d.wrapT]||Si,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==sn&&h.minFilter!==Mn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){const p=new Bt(x);p.needsUpdate=!0,d(p)}),t.load(jr.resolveURL(u,r.path),g,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),mi(u,o),u.userData.mimeType=o.mimeType||SM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new kh,bn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Wa,bn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return vo}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[nt.KHR_MATERIALS_UNLIT]){const u=i[nt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new se(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],un),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,St)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=nn);const h=r.alphaMode||Gc.OPAQUE;if(h===Gc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Gc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ut&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ue(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ut&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ut){const u=r.emissiveFactor;a.emissive=new se().setRGB(u[0],u[1],u[2],un)}return r.emissiveTexture!==void 0&&o!==Ut&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,St)),Promise.all(l).then(function(){const u=new o(a);return r.name&&(u.name=r.name),mi(u,r),t.associations.set(u,{materials:e}),r.extensions&&ts(i,u,r),u})}createUniqueName(e){const t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Xd(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=bM(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Xd(new ft,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?yM(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const x=h[f],p=o[f];let m;const _=l[f];if(p.mode===Rn.TRIANGLES||p.mode===Rn.TRIANGLE_STRIP||p.mode===Rn.TRIANGLE_FAN||p.mode===void 0)m=r.isSkinnedMesh===!0?new jl(x,_):new tt(x,_),m.isSkinnedMesh===!0&&m.normalizeSkinWeights(),p.mode===Rn.TRIANGLE_STRIP?m.geometry=Hd(m.geometry,Vf):p.mode===Rn.TRIANGLE_FAN&&(m.geometry=Hd(m.geometry,ql));else if(p.mode===Rn.LINES)m=new Xa(x,_);else if(p.mode===Rn.LINE_STRIP)m=new Nh(x,_);else if(p.mode===Rn.LINE_LOOP)m=new ng(x,_);else if(p.mode===Rn.POINTS)m=new sp(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&MM(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),mi(m,r),p.extensions&&ts(i,m,p),t.assignFinalMaterial(m),u.push(m)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ts(i,u[0],r),u[0];const d=new Tt;r.extensions&&ts(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new hn(Y.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Gh(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),mi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const d=new Oe;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Va(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],g=i.samplers[f.sampler],x=f.target,p=x.node,m=i.parameters!==void 0?i.parameters[g.input]:g.input,_=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",_)),l.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],x=u[3],p=u[4],m=[];for(let _=0,v=d.length;_<v;_++){const y=d[_],E=f[_],S=g[_],R=x[_],A=p[_];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const b=n._createAnimationTracks(y,E,S,R,A);if(b)for(let M=0;M<b.length;M++)m.push(b[M])}return new zg(r,void 0,m)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,wM)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Lh:l.length>1?h=new Tt:l.length===1?h=l[0]:h=new _t,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),mi(h,r),r.extensions&&ts(n,h,r),r.matrix!==void 0){const u=new Oe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new Tt;n.name&&(r.name=i.createUniqueName(n.name)),mi(r,n),n.extensions&&ts(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof bn||d instanceof Bt)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];Di[r.path]===Di.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(Di[r.path]){case Di.weights:l=lr;break;case Di.rotation:l=hr;break;case Di.position:case Di.scale:l=ur;break;default:switch(n.itemSize){case 1:l=lr;break;case 2:case 3:default:l=ur;break}break}const h=i.interpolation!==void 0?vM[i.interpolation]:to,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const g=new l(c[d]+"."+Di[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=nh(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof hr?xM:Rp;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function EM(s,e,t){const n=e.attributes,i=new Ti;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),a.normalized){const h=nh(Qs[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new P,c=new P;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const x=nh(Qs[d.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Kn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Xd(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=th[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ot.workingColorSpace!==un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ot.workingColorSpace}" not supported.`),mi(s,e),EM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?_M(s,e.targets,t):s})}function qd(s){const e=new Map,t=new Map,n=s.clone();return Cp(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Cp(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Cp(s.children[n],e.children[n],t)}const AM={kitBadges:new URL(""+new URL("kit-badges-v1-cseUr5nE.webp",import.meta.url).href,import.meta.url).href,venueMurals:new URL(""+new URL("sidelines-v1-CJL0_uiA.webp",import.meta.url).href,import.meta.url).href};function ls(s){const e=AM[s];return e?new URL(e,document.baseURI).href:void 0}class RM{constructor(){N(this,"group",new Tt);N(this,"mode","clear");N(this,"count",480);N(this,"flakes",new Float32Array(this.count*3));N(this,"drops",new Float32Array(this.count*6));N(this,"snowGeometry",new ft);N(this,"rainGeometry",new ft);N(this,"snow",new sp(this.snowGeometry,new kh({color:15792639,size:.11,transparent:!0,opacity:.85,depthWrite:!1})));N(this,"rain",new Xa(this.rainGeometry,new Wa({color:13036543,transparent:!0,opacity:.55,depthWrite:!1})));N(this,"time",0);const e=document.createElement("canvas");e.width=e.height=32;const t=e.getContext("2d"),n=t.createRadialGradient(16,16,2,16,16,15);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.55,"rgba(255,255,255,.85)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,32,32),this.snow.material.map=new Ei(e);for(let i=0;i<this.flakes.length;i+=3)this.flakes[i]=Math.random()*36-18,this.flakes[i+1]=Math.random()*12,this.flakes[i+2]=Math.random()*32-16;this.snowGeometry.setAttribute("position",new Zt(this.flakes,3).setUsage(Eu)),this.rainGeometry.setAttribute("position",new Zt(this.drops,3).setUsage(Eu)),this.snow.frustumCulled=this.rain.frustumCulled=!1,this.group.add(this.snow,this.rain)}update(e,t,n){const i=this.mode==="rain";if(this.rain.visible=i,this.snow.visible=this.mode==="snow",this.mode!=="clear"){this.time+=e,this.group.position.set(t,0,n);for(let r=0;r<this.flakes.length;r+=3){const o=i?2.8:Math.sin(this.time*1.6+r)*.72;if(this.flakes[r]=(this.flakes[r]+o*e+54)%36-18,this.flakes[r+1]=(this.flakes[r+1]-(i?14:1.25+r%5*.13)*e+12)%12,i){const[a,c,l]=this.flakes.subarray(r,r+3);this.drops.set([a,c,l,a-.1,c+.54,l],r*2)}}(i?this.rainGeometry:this.snowGeometry).getAttribute("position").needsUpdate=!0}}dispose(){var e;this.snowGeometry.dispose(),this.rainGeometry.dispose(),(e=this.snow.material.map)==null||e.dispose(),this.snow.material.dispose(),this.rain.material.dispose()}}const CM=new P(0,1,0);function Pp(s,e,t){s.computeVertexNormals();const n=s.getAttribute("normal"),i=new P,r=new P;for(let o=0;o<e;o++){const a=o*(t+1),c=a+t;i.fromBufferAttribute(n,a).add(r.fromBufferAttribute(n,c)).normalize(),n.setXYZ(a,i.x,i.y,i.z),n.setXYZ(c,i.x,i.y,i.z)}return s}function Lp(s,e){const t=[];for(let n=0;n<s-1;n++)for(let i=0;i<e;i++){const r=n*(e+1)+i,o=r+e+1;t.push(r,r+1,o,r+1,o+1,o)}return t}function It(s,e=14){const t=[...s].sort((h,u)=>h.y-u.y),n=t[0],i=t[t.length-1],r=[{...n,rx:1e-4,rz:1e-4},...t,{...i,rx:1e-4,rz:1e-4}],o=[],a=[],c=i.y-n.y||1;for(const h of r)for(let u=0;u<=e;u++){const d=-Math.PI/2+u/e*Math.PI*2;o.push((h.x??0)+Math.sin(d)*h.rx,h.y,(h.z??0)+Math.cos(d)*h.rz),a.push(u/e,(h.y-n.y)/c)}const l=new ft;return l.setAttribute("position",new Ge(o,3)),l.setAttribute("uv",new Ge(a,2)),l.setIndex(Lp(r.length,e)),Pp(l,r.length,e)}function Ue(s,e,t=6,n=1){const i=x=>typeof e=="number"?e:e[x],r=s.length,o=[],a=[],c=new P,l=new P,h=new P,u=new P,d=s[1].clone().sub(s[0]).normalize();l.crossVectors(Math.abs(d.y)>.9?new P(0,0,1):CM,d).normalize();const f=[0,...s.keys(),r-1];f.forEach((x,p)=>{c.copy(s[Math.min(r-1,x+1)]).sub(s[Math.max(0,x-1)]).normalize(),l.addScaledVector(c,-l.dot(c)).normalize(),h.crossVectors(c,l);const m=p===0||p===f.length-1?1e-4:Math.max(1e-4,i(x));for(let _=0;_<=t;_++){const v=_/t*Math.PI*2;u.copy(s[x]).addScaledVector(l,Math.cos(v)*m).addScaledVector(h,Math.sin(v)*m*n),o.push(u.x,u.y,u.z),a.push(_/t,x/(r-1))}});const g=new ft;return g.setAttribute("position",new Ge(o,3)),g.setAttribute("uv",new Ge(a,2)),g.setIndex(Lp(f.length,t)),Pp(g,f.length,t)}const I=(s,e,t)=>new P(s,e,t);function ye(s=0,e=0,t=0,n=1,i=n,r=n,o=0,a=0,c=0){return new Oe().compose(I(s,e,t),new In().setFromEuler(new wn(o,a,c)),I(n,i,r))}class qn{constructor(){N(this,"positions",[]);N(this,"normals",[]);N(this,"colors",[]);N(this,"uvs",[]);N(this,"data",[]);N(this,"bones",[]);N(this,"weights",[]);N(this,"indices",[])}add(e,{color:t=16777215,at:n,skin:i=0,group:r=0,data:o=[0,0],uv:a=[0,0,1,1]}={}){var v,y;const c=e.getAttribute("position"),l=e.getAttribute("normal"),h=e.getAttribute("uv"),u=this.positions.length/3,d=new P,f=new P,g=new se,x=n?new Ye().getNormalMatrix(n):void 0,p=n?n.determinant()<0:!1;typeof t!="function"&&g.set(t);for(let E=0;E<c.count;E++){d.fromBufferAttribute(c,E),f.fromBufferAttribute(l,E),n&&d.applyMatrix4(n),x&&f.applyMatrix3(x).normalize(),typeof t=="function"&&t(d,g),this.positions.push(d.x,d.y,d.z),this.normals.push(f.x,f.y,f.z),this.colors.push(g.r,g.g,g.b),this.uvs.push(Y.lerp(a[0],a[2],(h==null?void 0:h.getX(E))??0),Y.lerp(a[1],a[3],(h==null?void 0:h.getY(E))??0)),this.data.push(...o);const[S,R,A]=typeof i=="number"?[i,i,0]:i(d);this.bones.push(S,R,0,0),this.weights.push(1-A,A,0,0)}const m=(v=this.indices)[r]??(v[r]=[]),_=((y=e.index)==null?void 0:y.count)??c.count;for(let E=0;E<_;E+=3){const[S,R,A]=[0,1,2].map(b=>u+(e.index?e.index.getX(E+b):E+b));p?m.push(S,A,R):m.push(S,R,A)}return this}box(e,t,n,i,r,o,a,c=0,l=0,h=0){return this.add(PM,{color:a,at:ye(e,t,n,i,r,o,l,c,h)})}ball(e,t,n,i,r,o,a){return this.add(LM,{color:a,at:ye(e,t,n,i,r,o)})}build(e=!1){const t=new ft,n=(r,o,a)=>t.setAttribute(r,new Ge(o,a));n("position",this.positions,3),n("normal",this.normals,3),n("color",this.colors,3),n("uv",this.uvs,2),n("data",this.data,2),e&&(t.setAttribute("skinIndex",new Ch(this.bones,4)),n("skinWeight",this.weights,4));const i=[];return this.indices.forEach((r,o)=>{this.indices.length>1&&t.addGroup(i.length,r.length,o);for(const a of r)i.push(a)}),t.setIndex(i),t.computeBoundingSphere(),t}mesh(e,t=!0){const n=new tt(this.build(),e);return n.castShadow=t,n.receiveShadow=!0,n}}const PM=new pn(1,1,1),LM=new Nt(1,12,9);function jt(s){return()=>(s=s*1664525+1013904223>>>0,s/4294967296)}const ao=new Ih(new Uint8Array([92,118,238,255]),4,1,Ba);ao.minFilter=ao.magFilter=sn;ao.needsUpdate=!0;const IM=new Ut({color:1386024,side:Kt});function zn(s){return new mp({color:s,gradientMap:ao})}function Xn(s){const e=new mp({gradientMap:ao,...s});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
      float edgeLight=pow(1.0-clamp(dot(normalize(vViewPosition),normal),0.0,1.0),3.2);
      outgoingLight+=edgeLight*(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse*0.35)*vec3(1.0,0.82,0.55)*0.34;
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"rim-toon",e}const qh=new Ut({color:1318955,side:Kt});qh.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 data;`).replace("#include <begin_vertex>",`
      float inkDistance=length((modelViewMatrix*vec4(0.0,1.0,0.0,1.0)).xyz);
      vec3 transformed=position+normal*data.x*clamp(inkDistance*0.00145,0.0060,0.030);`)};const Kd=[16760149,16744788,15857569,4908223,15660508,16764980];class DM{constructor(){N(this,"group",new Tt);N(this,"trail",new Tt);N(this,"flash",new Tt);N(this,"ray",new ms(.034,.52,4));N(this,"gold",new Ut({color:16768611,transparent:!0,depthWrite:!1}));N(this,"flashTime",0);N(this,"particles",[]);N(this,"confettiGeometry",new pn(.16,.035,.11));N(this,"confettiMaterials",Kd.map(e=>new Ut({color:e})));N(this,"markers",Array.from({length:14},(e,t)=>{const n=new tt(new Nt(.09,8,6),new Ut({color:16773546,transparent:!0,opacity:(1-t/14)*.7,depthWrite:!1}));return n.visible=!1,this.trail.add(n),n}));N(this,"positions",[]);N(this,"hitstop",0);N(this,"shake",0);this.group.add(this.trail,this.flash);for(let e=0;e<10;e++){const t=new tt(this.ray,this.gold),n=e*Math.PI/5+.23;t.rotation.z=n,t.scale.y=e%2?.54:1;const i=.23+.26*t.scale.y;t.position.set(-Math.sin(n)*i,Math.cos(n)*i,0),this.flash.add(t)}this.flash.visible=!1}setTrailStyle(e){const t=e==="gold-trail"?16766044:16773546;for(const n of this.markers)n.material.color.setHex(t)}clear(){this.positions.length=0;for(const e of this.markers)e.visible=!1;for(const e of this.particles)this.group.remove(e.mesh);this.particles.length=0,this.shake=this.hitstop=0,this.flashTime=0,this.flash.visible=!1}impact(e,t){const n=e==="goal";if(this.shake=n?.6:e==="bicycle"?.45:e==="shot"?.21:0,this.hitstop=n?.07:e==="bicycle"?.085:e==="shot"?.035:0,!this.shake&&e!=="save")return;if(e==="bicycle"||e==="shot"){this.flash.position.set(t.x,t.y,t.z),this.flash.rotation.y=Math.atan2(-t.vz,t.vx)*.35,this.flashTime=e==="bicycle"?.21:.14;return}const i=n?88:12;for(let r=0;r<i;r++){const o=new tt(this.confettiGeometry,this.confettiMaterials[r%Kd.length]);o.position.set(t.x+(n?(Math.random()-.5)*2:0),t.y,t.z+(n?(Math.random()-.5)*4:0)),o.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6),o.scale.setScalar(n?.7+Math.random()*.8:1);const a=new P((Math.random()-.5)*(n?12:8),2+Math.random()*(n?10:3),(Math.random()-.5)*(n?12:8));this.group.add(o),this.particles.push({mesh:o,velocity:a,life:n?1.5+Math.random()*1.5:.22+Math.random()*.35})}}update(e,t){if(this.flashTime=Math.max(0,this.flashTime-t),this.flash.visible=this.flashTime>0,this.gold.opacity=Math.min(1,this.flashTime*10),this.flash.scale.setScalar(1.45-this.flashTime*2.6),this.shake=Math.max(0,this.shake-t*1.5),this.hitstop=Math.max(0,this.hitstop-t),e.owner!==null||Math.hypot(e.vx,e.vz)<8)this.positions.length=0;else{const n=this.positions[0],i=new P(e.x,e.y,e.z);n&&i.distanceTo(n)>4&&(this.positions.length=0),(!n||i.distanceTo(n)>.09)&&this.positions.unshift(i),this.positions.length=Math.min(this.positions.length,this.markers.length)}this.markers.forEach((n,i)=>{n.visible=i<this.positions.length,n.visible&&(n.position.copy(this.positions[i]),n.scale.setScalar(1-i/17))}),this.particles=this.particles.filter(n=>(n.life-=t,n.life<=0||n.mesh.position.y<-.05?(this.group.remove(n.mesh),!1):(n.velocity.y-=12*t,n.mesh.position.addScaledVector(n.velocity,t),n.mesh.rotation.x+=t*6,n.mesh.rotation.z+=t*9,!0)))}dispose(){this.clear(),this.ray.dispose(),this.gold.dispose();for(const e of this.markers)e.geometry.dispose(),e.material.dispose();this.confettiGeometry.dispose();for(const e of this.confettiMaterials)e.dispose()}}const Yr={uTime:{value:0},uExcite:{value:0},uSide:{value:0}},NM=[16644330,16644330,15985880,16644330,2792596,15754810,15973203,7314632],kM=[8409662,12089172,14853239,15976599,9986878],UM=[2760991,5977380,9067060,1907490,12880458,14275528];function OM(s,e){const t=new qn,n=e?7:4,i=s?.1:.7,r=new Nt(1,e?9:6,e?7:4),o=3097704,a=15788250;for(const l of[-1,1]){const h=l*.095,u=s?[I(h,i,0),I(h*1.3,i+.02,.36),I(h*1.35,i-.36,.4)]:[I(h,i,0),I(h*1.1,.38,.015),I(h*1.2,.05,0)];t.add(Ue(u,[.098,.078,.056],n),{color:o,data:[3,0]});const d=u[2];t.add(r,{color:a,data:[3,0],at:ye(d.x,d.y-.01,d.z+.055,.056,.045,.115)}),t.add(Ue([I(l*.195,i+.47,0),I(l*.225,i+.33,.01),I(l*.235,i+.24,.02)],[.066,.064,.06],n),{data:[1,l]}),t.add(Ue([I(l*.234,i+.25,.018),I(l*.24,i+.1,.04),I(l*.236,i-.03,.09)],[.044,.038,.03],n),{data:[0,l]}),t.add(r,{data:[0,l],at:ye(l*.236,i-.07,.1,.045,.055,.045)})}t.add(It([{y:i-.07,rx:.165,rz:.125},{y:i+.12,rx:.165,rz:.12},{y:i+.34,rx:.2,rz:.13},{y:i+.47,rx:.185,rz:.115},{y:i+.53,rx:.075,rz:.07}],e?10:7),{data:[1,0]}),t.add(Ue([I(0,i+.5,0),I(0,i+.62,.008)],[.055,.055],n),{data:[0,0]});const c=i+.76;t.add(r,{data:[0,0],at:ye(0,c,.01,.15,.175,.158)}),t.add(r,{data:[2,0],at:ye(0,c+.045,-.03,.166,.165,.16)}),t.add(r,{data:[2,0],at:ye(0,c+.12,.045,.14,.07,.115)});for(const l of[-1,1])t.add(r,{color:1841696,data:[3,0],at:ye(l*.056,c+.012,.158,.017,.026,.01)}),e&&t.add(r,{data:[0,0],at:ye(l*.15,c-.01,0,.022,.036,.026)});return t.add(r,{color:7021616,data:[3,0],at:ye(0,c-.075,.143,.036,.022,.012)}),t.build()}const FM=`
  attribute vec2 data;
  attribute vec3 iShirt,iSkin,iHair;
  attribute vec4 iMood;
  uniform float uTime,uExcite;
  float crowdLift() {
    float eager=smoothstep(0.25,0.75,uExcite+iMood.z*0.5-0.2);
    // A stadium wave rolls along the stand between big moments.
    float wave=pow(max(0.0,sin(iMood.w*0.16-uTime*1.15)),14.0);
    return clamp(max(max(eager,wave),step(0.80,iMood.z)*(0.5+0.5*sin(uTime*0.7+iMood.x*3.0))),0.0,1.0);
  }
  float crowdAngle(float lift) {
    float beat=sin(uTime*(6.5+iMood.y*2.0)+iMood.x*6.283);
    return mix(0.10+0.05*sin(uTime*1.3+iMood.x*9.0),2.55+0.35*beat,lift);
  }`;function zM(s){const e=Xn({vertexColors:!0}),t=e.onBeforeCompile;return e.onBeforeCompile=(n,i)=>{t.call(e,n,i),Object.assign(n.uniforms,Yr),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${FM}`).replace("#include <beginnormal_vertex>",`
        float lift=crowdLift();
        float swing=crowdAngle(lift)*data.y;
        mat2 armTurn=mat2(cos(swing),sin(swing),-sin(swing),cos(swing));
        vec3 objectNormal=normal;
        if (data.y!=0.0) objectNormal.xy=armTurn*objectNormal.xy;`).replace("#include <begin_vertex>",`
        vec3 transformed=position;
        if (data.y!=0.0) {
          vec2 pivot=vec2(data.y*0.185,${s.toFixed(3)});
          transformed.xy=pivot+armTurn*(transformed.xy-pivot);
        }
        float hop=max(0.0,sin(uTime*(6.5+iMood.y*2.0)+iMood.x*6.283));
        transformed.y+=hop*lift*(0.05+0.24*smoothstep(0.3,1.0,uExcite));
        transformed.x+=sin(uTime*1.7+iMood.x*6.283)*0.035*position.y;`).replace("#include <color_vertex>",`#include <color_vertex>
        vColor.rgb*=data.x<0.5?iSkin:data.x<1.5?iShirt:data.x<2.5?iHair:vec3(1.0);`)},e.customProgramCacheKey=()=>"crowd-"+s,e}function jd(s,e,t,n=t){const i=jt(57);for(const r of[!0,!1]){const o=e.filter(x=>x.seated===r);if(!o.length)continue;const a=OM(r,t),c=new Float32Array(o.length*3),l=c.slice(),h=c.slice(),u=new Float32Array(o.length*4),d=new Wn(a,zM((r?.1:.7)+.45),o.length),f=new _t,g=new se;o.forEach((x,p)=>{f.position.set(x.x,x.y,x.z),f.rotation.y=(x.turn??0)+(i()-.5)*.35,f.scale.setScalar(1.04+i()*.2),f.updateMatrix(),d.setMatrixAt(p,f.matrix);const m=_=>g.set(_[Math.floor(i()*_.length)]);m(NM).toArray(c,p*3),m(kM).toArray(l,p*3),m(UM).toArray(h,p*3),u.set([i(),i(),x.energy??i(),x.x],p*4)});for(const[x,p,m]of[["iShirt",c,3],["iSkin",l,3],["iHair",h,3],["iMood",u,4]])a.setAttribute(x,new Wi(p,m));d.castShadow=n,d.receiveShadow=!0,d.computeBoundingSphere(),s.add(d)}}function BM(s,e){const t=new qn;t.add(Ue([I(0,-1.2,0),I(0,1.15,0)],.022,6),{color:15326400});const n=new Wn(t.build(),Xn({vertexColors:!0}),e.length),i=new dn(1.25,.78,10,3).translate(.64,.74,0),r=new Dn({side:nn});r.onBeforeCompile=l=>{Object.assign(l.uniforms,Yr),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime,uExcite;varying vec2 vFlag;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vFlag=uv;
        float phase=instanceMatrix[3].x;
        transformed.z+=sin(position.x*5.0-uTime*(5.0+uExcite*3.0)+phase)*0.13*position.x;
        transformed.y+=sin(position.x*3.0-uTime*4.0+phase)*0.05*position.x;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vFlag;`).replace("#include <color_fragment>",`#include <color_fragment>
        float stripe=step(0.36,vFlag.y)*step(vFlag.y,0.64);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.0,0.93,0.78),stripe);`)};const o=new Wn(i,r,e.length),a=new _t,c=new se;e.forEach((l,h)=>{a.position.set(l.x,l.y,l.z),a.rotation.set(0,Math.sin(l.x*7)*.4,Math.sin(l.x*3)*.16),a.scale.setScalar(l.size??1),a.updateMatrix(),n.setMatrixAt(h,a.matrix),o.setMatrixAt(h,a.matrix),o.setColorAt(h,c.set(l.color))}),s.add(n,o)}function HM(){const t=document.createElement("canvas");t.width=1024,t.height=512;const n=t.getContext("2d"),i=n.createImageData(1024,512),r=h=>{const u=[],d=h.getAttribute("position");for(let f=0;f<d.count;f++){const g=new P().fromBufferAttribute(d,f).normalize();u.every(x=>x.distanceToSquared(g)>.01)&&u.push(g)}return u},o=r(new $a(1)),a=r(new Fh(1)),c=[...o.map(h=>[h.x,h.y,h.z,1/.9393,1]),...a.map(h=>[h.x,h.y,h.z,1/.915,0])];for(let h=0;h<512;h++){const u=(h+.5)/512*Math.PI,d=Math.sin(u),f=Math.cos(u);for(let g=0;g<1024;g++){const x=(g+.5)/1024*Math.PI*2,p=-Math.cos(x)*d,m=Math.sin(x)*d;let _=0,v=0,y=0;for(const[M,C,U,k,B]of c){const X=(p*M+f*C+m*U)*k;X>_?(v=_,_=X,y=B):X>v&&(v=X)}const E=_-v,S=(h*1024+g)*4,R=Y.smoothstep(E,.004,.013),A=.9+.1*Y.smoothstep(E,0,.07),b=y?[30,58,74]:[255,249,232];for(let M=0;M<3;M++)i.data[S+M]=Y.lerp([58,66,74][M],b[M]*A,R);i.data[S+3]=255}}n.putImageData(i,0,0);const l=new Ei(t);return l.colorSpace=St,l.anisotropy=8,l}function GM(){const s=new Tt,e=new Nt(.33,32,24),t=new vo({map:HM(),roughness:.38}),n=new tt(e,t);n.castShadow=!0;const i=new tt(e,new Ut({color:1777702,side:Kt}));return i.scale.setScalar(1.075),s.add(n,i),{group:s,material:t}}function VM(){const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d");e.strokeStyle="#fff",e.lineWidth=5,e.lineCap="round";for(const n of[-128,0,128])for(const i of[-128,0,128])for(const[r,o]of[[0,0],[64,64]])e.beginPath(),e.moveTo(n+r-32,i+o-21),e.lineTo(n+r,i+o-43),e.lineTo(n+r+32,i+o-21),e.lineTo(n+r+32,i+o+21),e.lineTo(n+r,i+o+43),e.lineTo(n+r-32,i+o+21),e.closePath(),e.moveTo(n+r,i+o+43),e.lineTo(n+r,i+o+64),e.stroke();const t=new Ei(s);return t.wrapS=t.wrapT=Si,t.anisotropy=8,t}const Yd=2.72;class WM{constructor(e,t){N(this,"group",new Tt);N(this,"hit",{value:new at});N(this,"strength",0);N(this,"speed",0);this.f=e,this.side=t;const n=e.length/2*t,i=e.goal/2,r=Yd,o=n+t*.62,a=n+t*1.62,c=new qn,l=16775920,h=13226188,u=(y,E,S=l)=>c.add(Ue(y,E,12),{color:S,data:[1,0]});for(const y of[-i,i])u([I(n,-.05,y),I(n,r,y)],.092),c.ball(n,r,y,.094,.094,.094,l),u([I(n,r,y),I(o,r,y)],.045,h),u([I(o,r,y),I(a,.05,y)],.045,h),u([I(n,.05,y),I(a,.05,y)],.045,h);u([I(n,r,-i),I(n,r,i)],.092),u([I(o,r,-i),I(o,r,i)],.04,h),u([I(a,.05,-i),I(a,.05,i)],.045,h);for(const y of[-i*.7,0,i*.7])c.box(a+t*.12,.12,y,.34,.24,.62,3885647);this.group.add(c.mesh(Xn({vertexColors:!0})));const d=[],f=[],g=[],x=.42,p=(y,E,S,R,A,b)=>{const M=d.length/3,C=y.distanceTo(E)/x,U=y.distanceTo(R)/x;for(let k=0;k<=b;k++)for(let B=0;B<=A;B++){const X=y.clone().lerp(E,B/A).lerp(R.clone().lerp(S,B/A),k/b);d.push(X.x,X.y,X.z),f.push(B/A*C,k/b*U)}for(let k=0;k<b;k++)for(let B=0;B<A;B++){const X=M+k*(A+1)+B;g.push(X,X+1,X+A+1,X+1,X+A+2,X+A+1)}};p(I(a,.03,-i),I(a,.03,i),I(o,r,i),I(o,r,-i),30,16),p(I(n,r,-i),I(n,r,i),I(o,r,i),I(o,r,-i),30,4);for(const y of[-i,i])p(I(n,.03,y),I(a,.03,y),I(o,r,y),I(n,r,y),9,14);const m=new ft;m.setAttribute("position",new Ge(d,3)),m.setAttribute("uv",new Ge(f,2)),m.setIndex(g);const _=new Ut({map:VM(),color:16052966,transparent:!0,opacity:.8,side:nn,depthWrite:!1});_.onBeforeCompile=y=>{y.uniforms.uHit=this.hit,y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
uniform vec4 uHit;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          float pull=exp(-dot(transformed-uHit.xyz,transformed-uHit.xyz)*0.85);
          float loose=smoothstep(0.0,0.5,transformed.y)*smoothstep(0.05,0.5,abs(transformed.x)-${(e.length/2).toFixed(2)});
          transformed.x+=pull*uHit.w*${t.toFixed(1)}*loose;`)};const v=new tt(m,_);v.renderOrder=3,this.group.add(v)}update(e,t){const n=e.x*this.side-this.f.length/2,i=n>.45&&Math.abs(e.z)<this.f.goal/2&&e.y<Yd;i&&this.hit.value.set(e.x,e.y,e.z,this.hit.value.w);const r=i?Math.min(.75,(n-.45)*.8):0,o=Math.min(t,.03);this.speed+=((r-this.strength)*190-this.speed*10)*o,this.strength+=this.speed*o,this.hit.value.w=this.strength}}class XM{constructor(){N(this,"time",0);N(this,"position",new P)}apply(e,t,n,i){var x;const r=zt[e.format].length/2,o=((x=e.event)==null?void 0:x.kind)==="goal"&&Math.abs(e.ball.x)>r;if(this.time=o?i??this.time+n:0,this.position.set(t.x,t.y,t.z),!o)return this.position;const{vx:a,vz:c,vy:l}=e.ball,h=this.time,u=Math.sign(e.ball.x),d=Math.min(1.5,Math.abs(a)*h*.75),f=Y.smoothstep(h,.16,.75);this.position.x=e.ball.x+u*(d-f*.55),this.position.z=e.ball.z+c*Math.min(h,.07);const g=Math.max(.33,e.ball.y+l*Math.min(h,.12)-7.5*Math.max(0,h-.1)**2);return this.position.y=g+(g<=.33?Math.abs(Math.sin(h*9))*.32*Math.exp(-h*3.2):0),this.position}}const qM=["#0e4f49","#7a2c1b"],KM=["#35dcbe","#ff8a5c"];class jM{constructor(){N(this,"group",new Tt);N(this,"mode","kickoff");N(this,"discs",[]);N(this,"links",[]);N(this,"clock",9);N(this,"opacity",0)}rebuild(e){this.dispose();const t=zt[e.format],n=new dn(1,1);for(const r of e.players){const o=document.createElement("canvas");o.width=o.height=128;const a=o.getContext("2d");a.fillStyle=KM[r.team],a.globalAlpha=.22,a.beginPath(),a.arc(64,64,56,0,6.3),a.fill(),a.strokeStyle="#fff8e2";for(const[u,d,f,g,x]of[[54,64,64,5,.95],[52,66,63,3,.6]])a.globalAlpha=x,a.lineWidth=g,a.beginPath(),a.ellipse(d,f,u,u*.97,.3,.2,6.35),a.stroke();a.globalAlpha=1,a.font='900 40px "Arial Black", Arial, sans-serif',a.textAlign="center",a.textBaseline="middle",a.lineWidth=8,a.strokeStyle=qM[r.team],a.fillStyle="#fffaf0";const c=r.keeper?"GK":String(r.id%t.count+1);a.strokeText(c,64,99,60),a.fillText(c,64,99,60);const l=new Ei(o);l.colorSpace=St,l.anisotropy=4;const h=new tt(n,new Ut({map:l,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1}));h.rotation.x=-Math.PI/2,h.scale.setScalar(2.1),h.renderOrder=1,this.discs.push(h),this.group.add(h)}const i=(r,o,a)=>{const c=new tt(n,new Ut({color:16775394,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1}));c.renderOrder=1,this.links.push({mesh:c,a:r,b:o}),this.group.add(c)};for(const r of[0,1]){let o=[r*t.count],a=1;for(const c of t.lines){const l=Array.from({length:c},(h,u)=>r*t.count+a+u);a+=c;for(let h=1;h<l.length;h++)i(l[h-1],l[h]);l.forEach((h,u)=>i(o[Math.round(u*(o.length-1)/Math.max(1,l.length-1))],h)),o=l}}}show(){this.clock=0}update(e,t,n){this.clock+=t;const i=n&&(this.mode==="always"||this.mode==="kickoff"&&this.clock<3.6);if(this.opacity=Y.damp(this.opacity,i?1:0,i?9:4,t),this.group.visible=this.opacity>.02,!!this.group.visible){this.discs.forEach((r,o)=>{const a=e.players[o];r.position.set(a.x,.05,a.z),r.material.opacity=this.opacity*.95,r.scale.setScalar(2.1*(1.25-.25*Math.min(1,this.clock*3)))});for(const{mesh:r,a:o,b:a}of this.links){const c=e.players[o],l=e.players[a],h=l.x-c.x,u=l.z-c.z,d=Math.max(.01,Math.hypot(h,u)-2);r.position.set((c.x+l.x)/2,.045,(c.z+l.z)/2),r.rotation.set(-Math.PI/2,0,-Math.atan2(u,h)),r.scale.set(d*Math.min(1,this.clock*2.2),.07,1),r.material.opacity=this.opacity*.62}}}dispose(){var e;for(const{geometry:t,material:n}of[...this.discs,...this.links.map(i=>i.mesh)])t.dispose(),(e=n.map)==null||e.dispose(),n.dispose();this.discs.length=this.links.length=0,this.group.clear()}}function YM(s,e){const t=e>5?2:1,n=t===1?e:Math.ceil(e/2),i=(s+e-1)%e,r=i<n?0:1,o=r?e-n:n,c=((r?i-n:i)-(o-1)/2)*(t===1?1.12:1.02);return{x:c,z:-r*1.05-Math.abs(c)*.12,size:n}}const ih=6,ut={uTime:{value:0},uDusk:{value:0},uSnow:{value:0},uWet:{value:0},uCookie:{value:null},uCenter:{value:new ue},uPushers:{value:Array.from({length:ih},()=>new P(999,0,999))}};function co(s,e,t,n=!0){const i=document.createElement("canvas");i.width=s,i.height=e,t(i.getContext("2d"));const r=new Ei(i);return n&&(r.colorSpace=St),r}function $M(){const s=jt(91),e=co(256,256,t=>{t.fillStyle="#fff",t.fillRect(0,0,256,256);for(let n=0;n<34;n++){const i=s()*256,r=s()*256,o=14+s()*26;for(let a=0;a<26;a++){const c=s()*6.28,l=Math.sqrt(s())*o,h=2+s()*5,u=i+Math.cos(c)*l,d=r+Math.sin(c)*l;t.fillStyle="rgba(0,0,0,.62)";for(const f of[-256,0,256])for(const g of[-256,0,256])t.beginPath(),t.ellipse(u+f,d+g,h*1.5,h,c,0,6.3),t.fill()}}},!1);return e.wrapS=e.wrapT=Si,e}ut.uCookie.value=typeof document>"u"?null:$M();const Ip=`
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
`,ZM={park:{base:"#6c9a38",alt:"#76a43d",deep:"#2f7038",tip:"#dfe05c",soil:"#bf9156",outer:"#639036",line:"#fff7de"},street:{base:"#6b8f96",alt:"#739aa0",deep:"#4c6f7a",tip:"#8fb0ae",soil:"#b27a5c",outer:"#b79f83",line:"#fff2d2"},waterfront:{base:"#4a9058",alt:"#5ba566",deep:"#28674f",tip:"#d5d873",soil:"#cfa06a",outer:"#c9ab7d",line:"#fff3dc"}};function JM(s,e){const t=s.length+40,n=s.width+30,i=2048,r=Math.round(i*n/t),o=i/t,a=x=>(x+t/2)*o,c=x=>(x+n/2)*o,l=ZM[e],h=jt(41),u=e==="street",d=512/i,f=co(512,Math.round(r*d),x=>{x.scale(d,d);const p=m=>{x.fillStyle=`rgb(${m},${m},${m})`};if(p(u?0:e==="park"?150:0),x.fillRect(0,0,i,r),e==="park"&&(x.filter="blur(14px)",p(235),x.fillRect(0,c(-s.width/2-4.4),i,2.6*o),x.fillRect(0,c(s.width/2+2),i,r),x.fillRect(0,0,i,c(-s.width/2-9.4)),x.filter="none"),!u){p(108),x.fillRect(a(-s.length/2-1.2),c(-s.width/2-1.2),(s.length+2.4)*o,(s.width+2.4)*o),x.filter="blur(12px)",p(20);for(const m of[-1,1])x.beginPath(),x.ellipse(a(m*(s.length/2-.7)),c(0),1.5*o,s.goal*.36*o,0,0,6.3),x.fill();x.filter="none"}p(0),e==="park"&&x.fillRect(0,c(-s.width/2-7.6),i,2.5*o)},!1);return{color:co(i,r,x=>{x.fillStyle=l.outer,x.fillRect(0,0,i,r);const p=(M,C,U,k,B)=>{for(let X=0;X<M;X++){const V=h()*i,J=h()*r,H=(U+h()*(k-U))*o,re=x.createRadialGradient(V,J,0,V,J,H);re.addColorStop(0,C),re.addColorStop(1,"rgba(0,0,0,0)"),x.globalAlpha=B*(.4+h()*.6),x.fillStyle=re,x.fillRect(V-H,J-H,H*2,H*2)}x.globalAlpha=1};if(u)for(let M=0,C=0;M<r;M+=.62*o,C++)for(let U=-(C%2)*.55*o;U<i;U+=1.1*o)x.fillStyle=["#c6ae90","#b89d80","#ccb799","#ad9278","#bfa587"][Math.floor(h()*5)],x.fillRect(U+1,M+1,1.1*o-2,.62*o-2);else if(e==="waterfront")for(let M=0;M<r;M+=.34*o){x.fillStyle=["#c79f70","#b88f62","#d0ab7c","#bd9568"][Math.floor(h()*4)],x.fillRect(0,M,i,.34*o-1.4),x.fillStyle="rgba(74,48,30,.35)";for(let C=h()*3*o;C<i;C+=(2.6+h())*o)x.fillRect(C,M,1.6,.34*o)}else{p(150,"#79b04c",1.5,6,.55),p(120,"#2f6838",1.5,5,.55),x.fillStyle="#d2ac78",x.fillRect(0,c(-s.width/2-7.6),i,2.5*o);for(let M=0;M<900;M++)x.fillStyle=h()>.5?"rgba(255,233,190,.5)":"rgba(120,80,48,.35)",x.fillRect(h()*i,c(-s.width/2-7.6+h()*2.5),2+h()*3,1.5+h()*2)}const m=u?1.5:e==="waterfront"?1.9:1,_=a(-s.length/2-m),v=c(-s.width/2-m),y=(s.length+m*2)*o,E=(s.width+m*2)*o;if(x.save(),x.beginPath(),x.roundRect(_,v,y,E,u?6:16),x.clip(),x.fillStyle=l.base,x.fillRect(_,v,y,E),u){x.fillStyle="#c4623f";for(const M of[-1,1])x.fillRect(M<0?_:a(s.length/2-3.1),c(-s.goal*1.54),(3.1+m)*o,s.goal*3.08*o);x.fillStyle="#d9a441",x.beginPath(),x.arc(a(0),c(0),3.1*o,0,6.3),x.fill()}else{const M=Math.round(s.length/3.6);for(let C=0;C<M;C+=2)x.fillStyle=l.alt,x.fillRect(a(-s.length/2+C*s.length/M),v,s.length/M*o,E)}if(x.restore(),x.save(),x.beginPath(),x.rect(_,v,y,E),x.clip(),p(110,u?"#7fa2a6":l.tip,1,4.6,u?.25:.3),p(110,l.deep,1,4.4,.42),u){x.strokeStyle="rgba(28,46,56,.5)",x.lineWidth=1.5;for(let M=0;M<9;M++){let C=a((h()-.5)*s.length),U=c((h()-.5)*s.width);x.beginPath(),x.moveTo(C,U);for(let k=0;k<9;k++)x.lineTo(C+=(h()-.4)*.7*o,U+=(h()-.5)*.6*o);x.stroke()}}else{for(const M of[-1,1]){const C=a(M*(s.length/2-.6)),U=c(0),k=2.4*o;x.save(),x.translate(C,U),x.scale(1,s.goal*.17);const B=x.createRadialGradient(0,0,k*.12,0,0,k);B.addColorStop(0,l.soil),B.addColorStop(1,"rgba(0,0,0,0)"),x.globalAlpha=.85,x.fillStyle=B,x.fillRect(-k,-k,k*2,k*2),x.restore()}for(let M=0;M<34;M++){x.save(),x.globalAlpha=.25+h()*.3,x.fillStyle=l.soil,x.translate(a((h()-.5)*s.length*.9),c((h()-.5)*s.width*.86));for(let C=0;C<9;C++)x.fillRect((h()-.5)*1.8*o,(h()-.5)*.5*o,(.1+h()*.4)*o,2+h()*2);x.restore()}}x.restore();for(let M=0;M<3e4;M++){const C=h()*i,U=h()*r;x.fillStyle=h()<.5?"rgba(14,46,40,.20)":u?"rgba(255,246,220,.12)":"rgba(226,240,140,.20)",x.fillRect(C,U,u?1.5:1.6,u?1.5:3+h()*6)}const S=(s.length>60?.15:.125)*o,R=M=>{for(const[C,U]of[[.55,1.35],[.95,.8]])x.globalAlpha=C,x.lineWidth=S*U,x.strokeStyle=l.line,x.beginPath(),M(),x.stroke();x.globalAlpha=1},A=s.length/2,b=s.width/2;R(()=>x.rect(a(-A),c(-b),s.length*o,s.width*o)),R(()=>{x.moveTo(a(0),c(-b)),x.lineTo(a(0),c(b))}),R(()=>x.arc(a(0),c(0),3.1*o,0,Math.PI*2)),x.fillStyle=l.line,x.beginPath(),x.arc(a(0),c(0),.17*o,0,6.3),x.fill();for(const M of[-1,1]){for(const C of[1,2]){const U=s.goal*C*.77,k=1.5*C;R(()=>x.rect(a(M<0?-A:A-k),c(-U),k*o,U*2*o))}for(const C of[-1,1])R(()=>x.arc(a(M*A),c(C*b),.8*o,M<0?C<0?0:-Math.PI/2:C<0?Math.PI/2:Math.PI,M<0?C<0?Math.PI/2:0:C<0?Math.PI:Math.PI*1.5))}for(let M=0;M<2600;M++){x.fillStyle=u?"rgba(70,100,112,.5)":"rgba(74,132,62,.55)";const C=h(),U=h()<.6,k=a(U?(C-.5)*s.length:(h()<.5?-A:A)+(h()-.5)*.1),B=c(U?(h()<.5?-b:b)+(h()-.5)*.1:(C-.5)*s.width);x.fillRect(k,B,1+h()*2,2+h()*2)}}),growth:f,width:t,depth:n,half:new ue(s.length/2,s.width/2)}}function QM(){const s=jt(7),e=co(256,256,t=>{t.fillStyle="rgb(150,150,150)",t.fillRect(0,0,256,256);for(let n=0;n<2600;n++){const i=s()*256,r=s()*256,o=5+s()*13,a=(s()-.5)*7,c=s();t.strokeStyle=c>.5?`rgba(255,255,255,${.1+s()*.22})`:`rgba(20,20,20,${.1+s()*.2})`,t.lineWidth=1+s(),t.beginPath(),t.moveTo(i,r),t.lineTo(i+a,r-o),t.stroke()}},!1);return e.wrapS=e.wrapT=Si,e.anisotropy=4,e}function e2(s,e){const t=new Dn({map:s.color}),n={value:QM()},i={value:e==="street"?1:0};t.onBeforeCompile=o=>{Object.assign(o.uniforms,ut,{uHalf:{value:s.half},uGrain:n,uCourt:i}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vGround;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGround=(modelMatrix*vec4(position,1.0)).xz;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vGround;uniform sampler2D uGrain;uniform float uCourt;${Ip}`).replace("#include <map_fragment>",`#include <map_fragment>
        float grain=texture2D(uGrain,vGround/2.7).r*0.6+texture2D(uGrain,vGround.yx/7.1).r*0.4;
        diffuseColor.rgb*=mix(1.0,0.42+grain,mix(0.95,0.35,uCourt));
        diffuseColor.rgb*=outdoorShade(vGround);
        float drift=smoothstep(0.30,0.70,texture2D(uGrain,vGround/19.0).r+uSnow*0.55-0.25);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.86,0.92,0.98),uSnow*drift*0.80);`)},t.addEventListener("dispose",()=>{n.value.dispose(),s.growth.dispose()});const r=new tt(new dn(s.width,s.depth),t);return r.rotation.x=-Math.PI/2,r.receiveShadow=!0,r}function t2(s,e){const t=jt(65),n=[],i=[];for(let l=0;l<5;l++){const h=l*2.399,u=.035+t()*.13,d=Math.cos(h)*u,f=Math.sin(h)*u,g=t()*Math.PI,x=.013+t()*.009,p=.68+t()*.5,m=Math.cos(g)*x,_=Math.sin(g)*x,v=(t()-.5)*.3,y=(t()-.5)*.24,E=n.length/3;n.push(d-m,0,f-_,d+m,0,f+_,d-m*.8+v*.3,p*.55,f-_*.8+y*.3,d+m*.8+v*.3,p*.55,f+_*.8+y*.3,d+v,p,f+y),i.push(E,E+1,E+2,E+1,E+3,E+2,E+2,E+3,E+4)}const r=new Zg;r.setAttribute("position",new Ge(n,3)),r.setAttribute("normal",new Ge(n.map((l,h)=>h%3===1?1:0),3)),r.setIndex(i);const o=new Float32Array(e*4);for(let l=0;l<o.length;l++)o[l]=t();r.setAttribute("seed",new Wi(o,4)),r.instanceCount=e;const a=new Dn({side:nn});a.onBeforeCompile=l=>{Object.assign(l.uniforms,ut,{uHalf:{value:s.half},uTurf:{value:s.color},uGrowth:{value:s.growth},uSize:{value:new ue(s.width,s.depth)},uPatch:{value:new ue(46,34)}}),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 seed;
        varying vec3 vBlade;
        uniform sampler2D uTurf,uGrowth;
        uniform vec2 uCenter,uSize,uPatch;
        uniform vec3 uPushers[${ih}];
        ${Ip}`).replace("#include <begin_vertex>",`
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
        for (int i=0;i<${ih};i++) {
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
        vBlade=mix(vBlade,vec3(0.86,0.92,0.98),uSnow*0.75*position.y);`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBlade;`).replace("#include <color_fragment>","diffuseColor.rgb*=vBlade;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;")};const c=new tt(r,a);return c.frustumCulled=!1,c.receiveShadow=!0,c}let aa;function n2(){if(aa)return aa;const s=jt(12);return aa=co(256,256,e=>{for(let t=0;t<64;t++){const n=s()*6.283,i=Math.sqrt(s())*88,r=128+Math.cos(n)*i,o=128+Math.sin(n)*i,a=17+s()*13,c=190+s()*65;e.save(),e.translate(r,o),e.rotate(n+s()*1.6),e.fillStyle=`rgb(${c},${c},${c*.94})`,e.beginPath(),e.moveTo(-a,0),e.quadraticCurveTo(0,-a*.72,a,0),e.quadraticCurveTo(0,a*.72,-a,0),e.fill(),e.strokeStyle="rgba(60,70,60,.35)",e.lineWidth=1.6,e.beginPath(),e.moveTo(-a*.8,0),e.lineTo(a*.8,0),e.stroke(),e.restore()}}),aa}function i2(){const s=new Dn({map:n2(),alphaTest:.45,side:nn,vertexColors:!0});return s.onBeforeCompile=e=>{Object.assign(e.uniforms,{uTime:ut.uTime,uSnow:ut.uSnow}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;varying float vUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vUp=normal.y;
        float phase=instanceMatrix[3].x*0.6+instanceMatrix[3].z;
        transformed.x+=(sin(uTime*1.3+phase+position.y)*0.05+sin(uTime*3.1+position.x*4.0+position.z*3.0)*0.025)*position.y*0.4;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSnow;varying float vUp;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`
        float tone=dot(outgoingLight,vec3(0.3,0.6,0.1));
        // Keep a painted three-step falloff.
        outgoingLight*=mix(1.0,0.72+0.46*smoothstep(0.10,0.17,tone)+0.22*smoothstep(0.30,0.40,tone),0.8);
        outgoingLight=mix(outgoingLight,vec3(0.80,0.87,0.95)*(0.35+tone*1.6),uSnow*smoothstep(0.15,0.75,vUp));
        #include <opaque_fragment>`)},s}const $d=[[[0,3.9,0,1.55],[-1.25,3.3,.2,1.15],[1.2,3.35,-.1,1.2],[.25,3.05,1.05,1.05],[-.2,3.2,-1.1,1.1],[.35,4.9,-.1,1]],[[0,3.7,0,1.35],[-.85,4.5,.2,1.15],[.9,4.3,-.2,1.15],[0,5.5,0,1.05],[.7,3.2,.8,.9],[-.8,3.1,-.6,.95]],[[-.5,3.4,0,1.45],[1.1,3.6,.2,1.3],[2.1,3.1,0,.95],[-1.8,3,.1,1],[.3,4.5,-.2,1.15],[.2,2.9,.95,.95]]];function s2(s,e){const t=jt(e),n=new qn,i=new se(8015670),r=new se(4993576),o=(v,y)=>{y.lerpColors(i,r,Y.smoothstep(v.y,1.7,3.6))};n.add(Ue([I(0,-.1,0),I(.03,.35,0),I(-.05,1.3,.03),I(.04,2.3,0),I(0,3.3,0)],[.4,.25,.2,.165,.09],8),{color:o});for(let v=0;v<5;v++){const y=v*1.257+.4;n.add(Ue([I(0,.24,0),I(Math.cos(y)*.27,.09,Math.sin(y)*.27),I(Math.cos(y)*.56,-.07,Math.sin(y)*.56)],[.15,.1,.03],5),{color:i})}for(const[v,y,E]of s.slice(1))n.add(Ue([I(0,1.75+t()*.5,0),I(v*.45,y*.72,E*.45),I(v*.9,y,E*.9)],[.105,.07,.03],5),{color:o});const a=[],c=[],l=[],h=[],u=[],d=new P(...s.reduce((v,[y,E,S])=>[v[0]+y/s.length,v[1]+E/s.length,v[2]+S/s.length],[0,0,0])),f=new In,g=new P,x=new P,p=new P,m=new P;for(const[v,y,E,S]of s){const R=Math.round(17*S*S+7);for(let A=0;A<R;A++){const b=1-2*(A+.5)/R,M=Math.sqrt(1-b*b),C=A*2.399+t()*.4;p.set(Math.cos(C)*M,b,Math.sin(C)*M);const U=.7+t()*.28;x.set(v,y,E).addScaledVector(p,S*U),m.copy(p).add(I(t()-.5,t()-.3,t()-.5)).normalize(),f.setFromUnitVectors(new P(0,0,1),m);const k=.5+t()*.24,B=a.length/3,X=t()*6.283,V=(.55+.45*Y.smoothstep(x.y,d.y-1.5,d.y+1.3))*(.86+t()*.24);for(const[J,H]of[[-1,-1],[1,-1],[1,1],[-1,1]]){g.set((J*Math.cos(X)-H*Math.sin(X))*k,(J*Math.sin(X)+H*Math.cos(X))*k,0).applyQuaternion(f).add(x),a.push(g.x,g.y,g.z);const re=g.clone().sub(d).normalize().multiplyScalar(.6).addScaledVector(p,.6).normalize();c.push(re.x,re.y,re.z),l.push(J*.5+.5,H*.5+.5),h.push(V,V,V)}u.push(B,B+1,B+2,B,B+2,B+3)}}const _=new ft;for(const[v,y,E]of[["position",a,3],["normal",c,3],["uv",l,2],["color",h,3]])_.setAttribute(v,new Ge(y,E));return _.setIndex(u),{wood:n.build(),crown:_}}const r2=[5936448,8103487,4161352,9678403],o2=[14918970,14255158,12757824];function Zd(s,e){const t=new _t,n=new se;$d.forEach((i,r)=>{const o=e.filter((u,d)=>(u.kind??d)%$d.length===r);if(!o.length)return;const{wood:a,crown:c}=s2(i,31+r*7),l=new Wn(a,new Dn({vertexColors:!0}),o.length),h=new Wn(c,i2(),o.length);o.forEach((u,d)=>{t.position.set(u.x,0,u.z),t.rotation.y=u.x*1.7+u.z*.9,t.scale.set(u.scale,u.scale*(1+.12*Math.sin(u.x*3)),u.scale),t.updateMatrix(),l.setMatrixAt(d,t.matrix),h.setMatrixAt(d,t.matrix);const f=u.warm?o2:r2;h.setColorAt(d,n.set(f[Math.abs(Math.round(u.x*3+u.z))%f.length]))}),l.castShadow=h.castShadow=!0,l.receiveShadow=!0,s.add(l,h)})}function Kh(s,e,t=1.5){const n=jt(83),i=new qn,r=new zh(1);i.add(Ue([I(0,0,0),I(.015,.14,0),I(0,.27,0)],[.008,.007,.005],3),{color:5212732});for(let d=0;d<5;d++){const f=d*1.257;i.add(r,{at:ye(Math.cos(f)*.044,.285,Math.sin(f)*.044,.04,.014,.04,0,f)})}i.add(r,{at:ye(0,.296,0,.024,.016,.024)});const o=i.build(),a=[];for(const[d,f,g,x]of e){const p=Math.round((f-d)*(x-g)*t/5);for(let m=0;m<p;m++){const _=Y.lerp(d,f,n()),v=Y.lerp(g,x,n());for(let y=0;y<5;y++)a.push([_+(n()-.5)*.8,v+(n()-.5)*.5])}}if(!a.length)return;const c=new Wn(o,new Dn({vertexColors:!0}),a.length),l=new _t,h=new se,u=[16777215,16769146,16751280,16773328,13214448,16743014];a.forEach(([d,f],g)=>{l.position.set(d,0,f),l.rotation.set((n()-.5)*.35,n()*6,(n()-.5)*.35),l.scale.setScalar(.8+n()*.75),l.updateMatrix(),c.setMatrixAt(g,l.matrix),c.setColorAt(g,h.set(u[Math.floor(g/5)%u.length]))}),s.add(c)}function a2(){const s=new ti({side:Kt,depthWrite:!1,fog:!1,uniforms:{dusk:ut.uDusk,time:ut.uTime,gloom:ut.uWet,zenithDay:{value:new se},zenithNight:{value:new se(1253180)},hazeDay:{value:new se},hazeNight:{value:new se(9659509)}},vertexShader:`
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
      }`}),e=new tt(new Nt(125,32,16),s);return e.frustumCulled=!1,e.renderOrder=-10,e}const c2={park:[0,416/1254],street:[416/1254,836/1254],waterfront:[836/1254,1]},Wc=new Map,l2={park:["#14483c","#a8e76a","#ffe685","PARK CUP"],street:["#20234d","#ff673e","#77bbff","STREET JAM"],waterfront:["#073b59","#4de0ce","#ff9870","COAST LEAGUE"]};function h2(s,e){s.save(),s.scale(s.canvas.width/1024,s.canvas.height/300);const[t,n,i,r]=l2[e];s.fillStyle=t,s.fillRect(0,0,1024,300),s.fillStyle=i,s.beginPath(),s.arc(822,150,128,0,Math.PI*2),s.fill(),s.fillStyle=n;for(let o=0;o<10;o++){const a=545+o*53;if(e==="street"){const c=55+o*83%155;s.fillRect(a,300-c,48,c)}else s.beginPath(),e==="park"?(s.moveTo(a-48,300),s.lineTo(a,75+o%3*52),s.lineTo(a+48,300)):s.arc(a,270+Math.cos(o)*24,55,0,Math.PI*2),s.fill()}s.fillStyle="#fff1d5",s.font="italic 900 114px Arial",s.fillText("myKicks",55,147),s.fillStyle=n,s.font="900 48px monospace",s.fillText(r,62,222),s.strokeStyle="#fff1d5",s.lineWidth=8,s.strokeRect(10,10,1004,280),s.restore()}async function u2(s,e){const t=ls("venueMurals");if(!t)return!1;let n=Wc.get(t);if(!n){const i=new Image;i.crossOrigin="anonymous",i.src=t,n=i.decode().then(()=>i),Wc.set(t,n)}try{const i=await n,[r,o]=c2[e],a=s.getContext("2d");if(!a)return!1;const c=(o-r)*i.height-4,l=Math.max(s.width/i.width,s.height/c),h=s.width/l,u=s.height/l;return a.drawImage(i,(i.width-h)/2,((r+o)*i.height-u)/2,h,u,0,0,s.width,s.height),!0}catch{return Wc.delete(t),!1}}const $={gold:15312954,goldLight:16040028,goldDark:12746538,glass:4937049,rubber:3091244,trim:4537659,metal:10129800,hub:13219996,lamp:16773316,tail:12075823,plate:15984328,wall:15782028,roof:10114352,roofDark:7618602,wood:11562813,woodDark:8210988,brick:11099964,jacket:7291945,jeans:4023664,boot:3812392},d2=new P(0,1,0),f2=new P(0,0,1);class p2{constructor(){N(this,"positions",[]);N(this,"colors",[])}add(e,t,n){const r=(t.index?t.toNonIndexed():t).getAttribute("position"),o=new P,a=new se(e);for(let c=0;c<r.count;c++)o.fromBufferAttribute(r,c).applyMatrix4(n),this.positions.push(o.x,o.y,o.z),this.colors.push(a.r,a.g,a.b)}place(e,t=[0,0,0]){return new Oe().compose(new P(...e),new In().setFromEuler(new wn(...t)),new P(1,1,1))}between(e,t,n){const i=new P(...e),r=new P(...t),o=r.clone().sub(i),a=o.length(),c=new In().setFromUnitVectors(n,o.divideScalar(a));return{length:a,matrix:new Oe().compose(i.add(r).multiplyScalar(.5),c,new P(1,1,1))}}box(e,t,n,i){this.add(e,new pn(...t),this.place(n,i))}bar(e,t,n,i,r=i){const{length:o,matrix:a}=this.between(t,n,f2);this.add(e,new pn(i,r,o),a)}limb(e,t,n,i,r=i,o=6){const{length:a,matrix:c}=this.between(t,n,d2);this.add(e,new gn(r,i,a,o),c)}ring(e,t,n,i){this.add(e,new rn(n,i,5,16),this.place(t,[0,Math.PI/2,0]))}shape(e,t,n,i){this.add(e,t,this.place(n,i))}prism(e,t,n=[0,0,0],i=0){const r=t.map(([h,u])=>new ue(h,u)),o=[...t];La.isClockWise(r)&&(r.reverse(),o.reverse());const a=[],c=(h,u)=>{const[d,f,g]=o[h];a.push(u*g,f,d)};for(const[h,u,d]of La.triangulateShape(r,[]))c(h,-1),c(u,-1),c(d,-1),c(d,1),c(u,1),c(h,1);o.forEach((h,u)=>{const d=(u+1)%o.length;c(u,-1),c(u,1),c(d,1),c(u,-1),c(d,1),c(d,-1)});const l=new ft;l.setAttribute("position",new Ge(a,3)),this.add(e,l,this.place(n,[0,i,0]))}wheel(e,t,n,i){const r=(o,a,c,l)=>this.limb(o,[e-c/2,n,t],[e+c/2,n,t],a,a,l);r($.rubber,n,i,14),r($.hub,n*.6,i+.03,10),r($.trim,n*.2,i+.05,6)}build(e){const t=new ft;t.setAttribute("position",new Ge(this.positions,3)),t.setAttribute("color",new Ge(this.colors,3)),t.computeVertexNormals();const n=new tt(t,new vo({vertexColors:!0,roughness:1}));return n.name=e,n.castShadow=!0,n.receiveShadow=!0,n}}function sh(s,e,t,n){return Array.from({length:7},(i,r)=>{const o=Math.PI*(1-r/6);return[s+Math.cos(o)*t,e+Math.sin(o)*t,n]})}function m2(s){s.prism($.gold,[[-1.74,.3,.76],...sh(-1.12,.3,.36,.8),...sh(1.14,.3,.36,.8),[1.74,.3,.72],[1.84,.44,.74],[1.81,.7,.74],[1.68,.79,.74],[.88,.95,.77],[-1.62,.98,.77],[-1.79,.88,.76],[-1.81,.45,.76]]),s.box($.trim,[1.24,.36,3.2],[0,.45,0]),s.prism($.glass,[[-1.64,.94,.73],[.96,.92,.73],[.2,1.38,.59],[-1.36,1.38,.59]]),s.prism($.goldLight,[[-1.44,1.36,.63],[.24,1.36,.63],[.1,1.44,.55],[-1.3,1.44,.55]]);for(const e of[-1,1]){s.bar($.gold,[e*.73,.92,.96],[e*.6,1.38,.2],.07),s.bar($.gold,[e*.74,.94,-.34],[e*.605,1.38,-.32],.05,.09),s.bar($.gold,[e*.735,.94,-1.5],[e*.6,1.38,-1.26],.06,.26),s.box($.trim,[.03,.09,1.46],[e*.8,.4,.01]);for(const t of[-.38,.66])s.box($.goldDark,[.012,.46,.018],[e*.792,.69,t]);s.box($.trim,[.03,.035,.16],[e*.795,.84,-.2]),s.box($.trim,[.15,.11,.1],[e*.84,1,.64]),s.box($.lamp,[.3,.14,.06],[e*.55,.68,1.81]),s.box($.tail,[.2,.22,.05],[e*.62,.77,-1.795]);for(const t of[-1.12,1.14])s.wheel(e*.71,t,.3,.19)}s.box($.trim,[.74,.1,.05],[0,.68,1.81]),s.box($.trim,[1.52,.17,.16],[0,.42,1.81]),s.box($.trim,[1.54,.17,.14],[0,.44,-1.79]),s.box($.plate,[.42,.1,.02],[0,.43,1.9]),s.box($.plate,[.42,.11,.02],[0,.68,-1.81])}function g2(s){s.box($.trim,[1.1,.24,5.1],[0,.68,-.2]),s.prism($.gold,[[.9,.42,.92],...sh(1.85,.42,.51,.92),[2.64,.42,.9],[2.68,1.08,.9],[2.58,1.24,.9],[2.22,2.04,.84],[2.08,2.12,.8],[.9,2.12,.82]]),s.prism($.glass,[[2.58,1.28,.78],[2.6,1.29,.78],[2.28,2,.73],[2.2,1.98,.73]]),s.prism($.glass,[[1.18,1.28,.925],[2.36,1.28,.915],[2.09,1.92,.865],[1.18,1.92,.855]]),s.box($.goldLight,[2.04,1.92,3.5],[0,1.86,-1]),s.box($.goldDark,[2.08,.09,3.54],[0,.92,-1]),s.box($.goldDark,[2.08,.07,3.54],[0,2.81,-1]);for(const e of[-1,1]){for(const t of[-2.74,.74])s.box($.goldDark,[.07,1.86,.07],[e*1.01,1.86,t]);s.box($.wood,[.03,.72,.86],[e*1.02,1.86,-1]),s.box($.plate,[.04,.72,.14],[e*1.02,1.86,-1]),s.box($.plate,[.045,.12,.26],[e*1.02,1.68,-.72]),s.box($.goldDark,[.02,1.1,.02],[e*.918,1.02,1.16]),s.box($.trim,[.03,.04,.18],[e*.925,1.14,1.32]),s.bar($.trim,[e*.88,1.5,2.4],[e*1.08,1.56,2.46],.035),s.box($.trim,[.08,.36,.16],[e*1.1,1.5,2.46]),s.box($.lamp,[.26,.2,.06],[e*.68,.86,2.67]),s.box($.goldDark,[.03,1.7,.9],[e*.48,1.86,-2.76]),s.box($.metal,[.04,.36,.05],[e*.09,1.7,-2.79]),s.box($.tail,[.2,.12,.06],[e*.82,.76,-2.76]),s.box($.trim,[.28,.3,.8],[e*.7,.66,.25]),s.wheel(e*.78,1.85,.42,.26),s.wheel(e*.76,-1.75,.42,.34)}s.box($.trim,[.9,.26,.05],[0,.86,2.67]);for(const e of[.81,.91])s.box($.metal,[.82,.025,.02],[0,e,2.705]);s.box($.trim,[1.86,.24,.2],[0,.5,2.68]),s.box($.plate,[.46,.11,.02],[0,.5,2.79]),s.box($.trim,[1.9,.16,.14],[0,.6,-2.78])}function Dr(s,e,t,n,i){const[r,o,a]=e;s.box($.woodDark,[n+.18,i+.18,.12],e,[0,t,0]),s.box($.glass,[n,i,.16],e,[0,t,0]),s.box($.woodDark,[.05,i,.2],e,[0,t,0]),s.box($.woodDark,[n,.05,.2],e,[0,t,0]),s.box($.wood,[n+.3,.08,.28],[r,o-i/2-.1,a],[0,t,0])}function Xc(s,e,t,n){const i=s-e*.8;return[[-e,i,n],[0,s,n],[e,i,n],[e,i+t,n],[0,s+t,n],[-e,i+t,n]]}function x2(s){const e=Math.PI/2;s.box($.brick,[6.12,.26,6.12],[0,.13,-1]),s.prism($.wall,[[-3,.1,3],[3,.1,3],[3,2.8,3],[0,5.2,3],[-3,2.8,3]],[0,0,-1],e),s.prism($.roof,Xc(5.22,3.42,.22,3.35),[0,0,-1],e),s.prism($.roofDark,Xc(5.17,3.38,.13,3.4),[0,0,-1],e),s.box($.brick,[.7,1.8,.7],[-1.25,5,-2.2]),s.box($.roofDark,[.86,.14,.86],[-1.25,5.87,-2.2]),s.prism($.wall,[[-.75,3.2,.9],[.75,3.2,.9],[.75,4.2,.9],[0,4.8,.9],[-.75,4.2,.9]],[1.5,0,-1]),s.prism($.roof,Xc(4.82,.98,.14,1),[1.56,0,-1]),Dr(s,[2.4,4,-1],e,.56,.5);for(const r of[-1,1])for(const o of[-2.6,.5])Dr(s,[r*3,1.65,o],r*e,.85,1.05);for(const r of[-1.5,1.5])Dr(s,[r,1.65,-4],Math.PI,.9,1.05);Dr(s,[0,3.95,2],0,.75,.8),Dr(s,[1.45,1.6,2],0,1.15,1.1);const t=-.8;s.box($.woodDark,[1.14,2.16,.12],[t,1.38,2]),s.box($.roof,[.92,2.03,.18],[t,1.32,2]),s.box($.glass,[.5,.42,.21],[t,1.93,2]),s.box($.goldLight,[.07,.07,.28],[t+.34,1.28,2]),s.box($.wood,[6,.3,1.84],[0,.15,2.9]),s.box($.woodDark,[6.06,.07,1.9],[0,.3,2.9]),s.box($.wood,[1.5,.2,.36],[t,.1,3.98]),s.box($.wood,[1.5,.1,.36],[t,.05,4.32]),s.prism($.roof,[[1.95,2.95,3.05],[4.08,2.5,3.05],[4.08,2.66,3.05],[1.95,3.13,3.05]]),s.box($.woodDark,[5.8,.16,.16],[0,2.5,3.7]);const n=[-2.82,-1.65,.05,2.82];for(const r of n)s.box($.woodDark,[.15,2.2,.15],[r,1.4,3.7]);const i=(r,o)=>{const a=new P(...r),c=new P(...o);for(const[h,u]of[[1.08,.09],[.45,.06]])s.bar($.wood,[a.x,h,a.z],[c.x,h,c.z],u);const l=Math.round(a.distanceTo(c)/.34);for(let h=1;h<l;h++){const u=a.clone().lerp(c,h/l);s.box($.wood,[.05,.62,.05],[u.x,.76,u.z])}};i([n[0],0,3.7],[n[1],0,3.7]),i([n[2],0,3.7],[n[3],0,3.7]);for(const r of[n[0],n[3]])i([r,0,2.05],[r,0,3.7])}function v2(s){for(const i of[.7,-.66]){s.ring($.rubber,[0,.31,i],.245,.065),s.ring($.goldDark,[0,.31,i],.185,.022),s.limb($.metal,[-.075,.31,i],[.075,.31,i],.055,.055,8);for(let r=0;r<3;r++){const o=Math.sin(r*Math.PI/3)*.18,a=Math.cos(r*Math.PI/3)*.18;s.bar($.goldDark,[0,.31-o,i-a],[0,.31+o,i+a],.026)}}for(const i of[-1,1])s.limb($.metal,[i*.095,.31,.7],[i*.095,.96,.4],.026),s.bar($.trim,[i*.095,.31,-.66],[i*.095,.42,-.12],.045),s.limb($.metal,[i*.1,.42,-.66+.06],[i*.1,.76,-.42],.028),s.bar($.trim,[i*.08,.8,.34],[i*.09,.36,.2],.04),s.limb($.trim,[i*.24,1.02,.35],[i*.4,1.02,.29],.026),s.bar($.trim,[i*.26,1.02,.35],[i*.3,1.18,.38],.018),s.box($.trim,[.12,.08,.025],[i*.31,1.2,.38]);s.limb($.metal,[-.26,1.02,.35],[.26,1.02,.35],.018),s.box($.goldDark,[.13,.03,.36],[0,.65,.69],[.12,0,0]),s.limb($.trim,[0,.87,.43],[0,.86,.57],.09,.12,8),s.limb($.lamp,[0,.86,.565],[0,.86,.585],.1,.1,8),s.prism($.gold,[[-.1,.74,.1],[.36,.74,.09],[.4,.86,.09],[.28,.97,.1],[.02,.94,.13],[-.1,.84,.1]]),s.prism($.trim,[[-.72,.78,.09],[-.08,.72,.11],[-.06,.83,.11],[-.3,.82,.13],[-.74,.89,.09]]),s.prism($.gold,[[-.84,.8,.05],[-.36,.66,.1],[-.2,.74,.1],[-.72,.8,.09],[-.84,.86,.05]]),s.box($.tail,[.12,.06,.05],[0,.83,-.84]),s.box($.metal,[.25,.24,.36],[0,.42,.03]),s.bar($.trim,[0,.5,.06],[0,.75,.14],.19,.19);for(const i of[.57,.63,.69])s.box($.metal,[.23,.022,.23],[0,i,.1],[.3,0,0]);s.limb($.metal,[.12,.6,.2],[.15,.31,.18],.028),s.limb($.metal,[.15,.31,.18],[.17,.32,-.25],.03),s.limb($.metal,[.17,.32,-.25],[.19,.42,-.78],.045,.055),s.limb($.jeans,[0,.82,-.22],[0,.98,-.17],.16,.16),s.limb($.jacket,[0,.95,-.18],[0,1.4,.05],.16,.2),s.limb($.jacket,[-.23,1.37,.05],[.23,1.37,.05],.085),s.limb($.boot,[0,1.4,.05],[0,1.52,.09],.075);for(const i of[-1,1])s.limb($.jacket,[i*.23,1.38,.05],[i*.37,1.15,.14],.078,.062),s.limb($.jacket,[i*.37,1.17,.13],[i*.33,1.04,.31],.062,.048),s.box($.boot,[.1,.09,.11],[i*.33,1.03,.32]),s.limb($.jeans,[i*.1,.88,-.18],[i*.21,.76,.23],.105,.082),s.limb($.jeans,[i*.21,.79,.22],[i*.2,.38,-.04],.082,.06),s.box($.boot,[.1,.12,.27],[i*.2,.34,.03]),s.box($.metal,[.12,.03,.06],[i*.19,.27,.02]);s.shape($.gold,new Nt(.165,10,7),[0,1.64,.12]),s.box($.goldLight,[.17,.09,.12],[0,1.555,.225]),s.shape($.glass,new Nt(.177,8,2,Math.PI*.15,Math.PI*.7,Math.PI*.38,Math.PI*.2),[0,1.64,.12])}const y2={car:m2,house:x2,truck:g2,motorbike:v2};function Dp(s,e,t,n,i=0,r){const o=new p2,{gold:a,goldLight:c,goldDark:l}=$;r!==void 0&&($.gold=r,$.goldLight=new se(r).lerp(new se(16777215),.22).getHex(),$.goldDark=new se(r).multiplyScalar(.66).getHex()),y2[e](o),Object.assign($,{gold:a,goldLight:c,goldDark:l});const h=new Tt;return h.name=`street-${e}`,h.position.set(t,0,n),h.rotation.y=i,h.add(o.build(e)),s.add(h),h}function _2(s,e,t){const n=new Tt;n.position.set(e,0,t),s.add(n);const i=zn(2202513),r=zn(1655370),o=zn(16773070),a=zn(12467280),c=zn(16168003);function l(d,f,g,x,p){const m=new tt(d,f);return m.position.set(g,x,p),m.castShadow=!0,n.add(m),m}function h(d,f,g,x,p,m,_=i){return l(new pn(x,p,m),_,d,f,g)}h(0,.57,-.19,1.12,1.02,.04);for(const d of[-1,1])h(.55*d,.57,0,.055,1.02,.42);const u=new $a(.105,1);for(const d of[.16,.49,.82]){h(0,d,0,1.08,.035,.42),h(0,d+.06,.19,1.08,.034,.034,r);for(const f of[-.36,-.12,.12,.36])l(u,o,f,d+.12,.015)}for(const d of[-.5,-.22])h(d,.018,.39,.23,.036,.23,a),l(new gn(.024,.098,.27,10),a,d,.155,.39),l(new gn(.044,.06,.055,10),o,d,.203,.39);l(new Ka(.14,.27,4,10),c,.93,.14,.04).rotation.z=Math.PI/2,h(.93,.16,.174,.19,.1,.029,r),l(new rn(.072,.012,5,12,Math.PI),a,.93,.27,.04)}function M2(s,e,t){const n=new Tt;n.position.set(e,0,t),s.add(n);const i=zn(2062968),r=zn(15984328),o=zn(15229501),a=zn(4860754),c=zn(15774510),l=zn(12174534);function h(x,p,m,_,v){const y=new tt(x,p);return y.position.set(m,_,v),y.castShadow=!0,n.add(y),y}h(new pn(.9,.5,.54),i,-.65,.25,0),h(new pn(.98,.058,.62),r,-.65,.51,0),h(new pn(.77,.019,.44),o,-.65,.545,0);const u=new op([[-.49,.43],[-.49,.65],[-.34,.74],[.34,.74],[.49,.65],[.49,.43]].map(([x,p])=>new P(x-.65,p,0)));h(new Bh(u,16,.022,5),l,0,0,0),h(new Ka(.2,.52,3,8),a,.55,.2,.04).rotation.z=Math.PI/2,h(new pn(.58,.02,.035),l,.55,.394,.04);const d=new rn(.2,.019,4,14);for(const x of[.41,.69])h(d,c,x,.2,.04).rotation.y=Math.PI/2;h(new rn(.1,.016,4,10,Math.PI),c,.55,.39,.04);const f=new qa([[0,0],[.064,0],[.073,.03],[.073,.2],[.042,.26],[.042,.29]].map(([x,p])=>new ue(x,p)),8),g=new gn(.042,.042,.045,8);for(const[x,p]of[o,i,c].entries()){const m=1-x*.1;h(f,p,x*.19,0,.43).scale.setScalar(m),h(g,r,x*.19,.307*m,.43).scale.setScalar(m)}}const b2=[16644330,16644330,16040538,2792596,15295546,8365776,14256800,6261338],S2=[8737850,12089172,14853239,16172956],w2=[1907494,3876386,7027236,13617341];function T2(s){const e=new qn,t=s?7:5,n=new Nt(1,s?10:7,s?8:5);for(const i of[-1,1]){const r=i*.085;e.add(Ue([I(r,.8,0),I(r,.44,.01),I(r,.09,0)],[.095,.072,.052],t),{color:3360875,data:[3,i*2]}),e.add(n,{color:16183004,data:[3,i*2],at:ye(r,.055,.05,.058,.05,.125)}),e.add(Ue([I(i*.175,1.27,0),I(i*.205,1.12,.01),I(i*.215,1.03,.01)],[.062,.062,.058],t),{data:[1,i]}),e.add(Ue([I(i*.213,1.05,.01),I(i*.22,.88,.03),I(i*.215,.76,.07)],[.042,.036,.03],t),{data:[0,i]}),e.add(n,{data:[0,i],at:ye(i*.215,.72,.08,.04,.052,.042)})}e.add(It([{y:.7,rx:.165,rz:.125},{y:.9,rx:.155,rz:.112},{y:1.12,rx:.185,rz:.122},{y:1.25,rx:.17,rz:.108},{y:1.33,rx:.065,rz:.062}],s?12:8),{data:[1,0]}),e.add(Ue([I(0,1.28,0),I(0,1.42,.01)],.048,t),{data:[0,0]}),e.add(n,{data:[0,0],at:ye(0,1.56,.01,.15,.17,.152)}),e.add(n,{data:[2,0],at:ye(0,1.61,-.03,.168,.162,.16)}),e.add(n,{data:[2,0],at:ye(0,1.7,.05,.138,.06,.108)});for(const i of[-1,1])e.add(n,{color:1841696,data:[3,0],at:ye(i*.056,1.565,.152,.016,.026,.01)});return e.build()}const Ia=24;function E2(s,e){const t=(n,i)=>{const r=n.onBeforeCompile;return n.onBeforeCompile=(o,a)=>{r.call(n,o,a),Object.assign(o.uniforms,{uTime:ut.uTime,uPlace:{value:s},uGait:{value:e}}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
          attribute vec2 data;
          attribute float iWho;
          attribute vec3 iShirt,iSkin,iHair;
          uniform float uTime;
          uniform vec4 uPlace[${Ia}]; // x, z, facing, height
          uniform vec4 uGait[${Ia}]; // step phase, stride, cheer, own seed
          mat2 spin(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }`).replace("#include <begin_vertex>",`
          vec4 spot=uPlace[int(iWho+0.5)],gait=uGait[int(iWho+0.5)];
          float part=abs(data.y),side=sign(data.y);
          float swing=sin(gait.x)*gait.y*side;
          float legTurn=part>1.5?swing*0.62:0.0;
          float armTurn=part>0.5&&part<1.5?-swing*0.50:0.0;
          float beat=sin(uTime*9.0+gait.w*6.283);
          float raise=part>0.5&&part<1.5?gait.z*(2.5+0.35*beat)*side:0.0;
          vec3 transformed=position;
          if (part>1.5) { transformed.yz-=vec2(0.80,0.0);transformed.yz=spin(legTurn)*transformed.yz+vec2(0.80,0.0); }
          else if (part>0.5) {
            vec3 pivot=vec3(side*0.175,1.26,0.0);
            transformed-=pivot;
            transformed.yz=spin(armTurn)*transformed.yz;
            transformed.xy=spin(raise)*transformed.xy;
            transformed+=pivot;
          }
          transformed.y+=abs(cos(gait.x))*0.035*gait.y+max(0.0,beat)*0.10*gait.z;
          transformed*=spot.w;
          transformed.xz=spin(-spot.z)*transformed.xz+spot.xy;`),i&&(o.vertexShader=o.vertexShader.replace("#include <beginnormal_vertex>",`
          vec4 turned=uGait[int(iWho+0.5)];
          float limb=abs(data.y),hand=sign(data.y),stride=sin(turned.x)*turned.y*hand;
          vec3 objectNormal=normal;
          objectNormal.yz=spin(limb>1.5?stride*0.62:limb>0.5?-stride*0.50:0.0)*objectNormal.yz;
          if (limb>0.5&&limb<1.5) objectNormal.xy=spin(turned.z*2.5*hand)*objectNormal.xy;
          objectNormal.xz=spin(-uPlace[int(iWho+0.5)].z)*objectNormal.xz;`).replace("#include <color_vertex>",`#include <color_vertex>
          vColor.rgb*=data.x<0.5?iSkin:data.x<1.5?iShirt:data.x<2.5?iHair:vec3(1.0);`))},n.customProgramCacheKey=()=>i?"walker":"walker-shadow",n};return{look:t(Xn({vertexColors:!0}),!0),shadow:t(new gp({depthPacking:Wf}),!1)}}function A2(s,e){const t=-e.width/2,n=e.length;return s==="street"?{walks:[{z:t-7,count:9},{z:t-17.6,count:5}],lanes:[t-11.9,t-14.9],cars:["car","motorbike","truck","car","motorbike","car"],cyclists:{z:t-10.7,count:2},crosswalk:{x:n*.02+1.86,from:t-9.4,to:t-17.5}}:s==="waterfront"?{walks:[{z:t-9.4,count:8},{z:t-13.2,count:5}],cars:[],cyclists:{z:t-11.6,count:3}}:{walks:[{z:t-6,count:8},{z:t-19.2,count:3}],lanes:[t-15.7,t-17.5],cars:["car","motorbike","car","truck"],cyclists:{z:t-7.1,count:2}}}const Jd=[14240060,4161448,16052194,15312954,5212778,15234106];class R2{constructor(e,t,n){N(this,"group",new Tt);N(this,"walkers",[]);N(this,"figures");N(this,"places",Array.from({length:Ia},()=>new at(0,999,0,1)));N(this,"gaits",Array.from({length:Ia},()=>new at));N(this,"flock",{value:new P});N(this,"vehicles",[]);N(this,"cyclists",[]);N(this,"birds");N(this,"random",jt(77));N(this,"reach");N(this,"clock",6);N(this,"walkSignal",0);N(this,"wasLoud",!1);N(this,"layout");this.venue=t,this.reach=e.length/2+26;const i=A2(t,e),r=this.random;this.layout=i;for(const{z:o,count:a}of i.walks)for(let c=0;c<(n?a:Math.ceil(a*.6));c++){const l=r()<.5?-1:1,h=.95+r()*.65;this.walkers.push({x:(r()*2-1)*this.reach,z:o+(r()-.5)*1.3,lane:o+(r()-.5)*1.3,dir:l,speed:h,pace:h,phase:r()*6,turn:l*Math.PI/2,cheer:0,watch:0,delay:-1,seed:r()})}if(this.buildWalkers(n),i.lanes){const o=[-this.reach-8,-this.reach*.1];i.cars.forEach((a,c)=>{const l=c%2?-1:1,h=Dp(this.group,a,0,0,l*Math.PI/2,Jd[c%Jd.length]),u=a==="truck"?2.9:a==="car"?1.9:1.1;this.vehicles.push({root:h,x:o[c%2]+Math.floor(c/2)*(this.reach*2+16)/Math.ceil(i.cars.length/2),lane:i.lanes[l>0?0:1],dir:l,cruise:a==="truck"?5.2:a==="car"?7:7.8,speed:5,half:u,tilt:0})})}for(let o=0;o<i.cyclists.count;o++)this.addCyclist(i.cyclists.z,o);this.addBirds(t==="waterfront"?9:7),t!=="waterfront"&&this.addLeaves(e,n?70:30)}buildWalkers(e){const t=this.walkers.length,n=T2(e),{look:i,shadow:r}=E2(this.places,this.gaits),o=new Wn(n,i,t),a=new se,c=h=>{const u=new Float32Array(t*3);for(let d=0;d<t;d++)a.set(h[Math.floor(this.random()*h.length)]).toArray(u,d*3);return new Wi(u,3)};n.setAttribute("iShirt",c(b2)),n.setAttribute("iSkin",c(S2)),n.setAttribute("iHair",c(w2)),n.setAttribute("iWho",new Wi(Float32Array.from({length:t},(h,u)=>u),1));const l=new Oe;for(let h=0;h<t;h++)o.setMatrixAt(h,l);o.customDepthMaterial=r,o.frustumCulled=!1,o.castShadow=e,this.figures=o,this.group.add(o)}addCyclist(e,t){const n=new qn,i=[16644330,15295546,2792596][t%3],r=[14853239,12089172,16172956][t%3],o=new Nt(1,10,8);Xi(n,0,0,0,[2920355,15906365,14240060][t%3],0),n.add(Ue([I(-.2,.92,0),I(-.1,1.18,0),I(.04,1.42,0)],[.13,.14,.12],9),{color:i}),n.add(o,{color:r,at:ye(.1,1.66,0,.145,.165,.14)}),n.add(o,{color:1907494,at:ye(.065,1.71,0,.158,.155,.158)});for(const l of[-1,1])n.add(Ue([I(.03,1.36,l*.15),I(.16,1.13,l*.2),I(.34,1.02,l*.21)],[.05,.04,.032],7),{color:r}),n.add(Ue([I(-.18,.88,l*.09),I(.1,.72,l*.11),I(-.02,.36+l*.07,l*.12)],[.09,.07,.045],7),{color:3360875}),n.add(o,{color:16183004,at:ye(.03,.31+l*.07,l*.12,.1,.045,.05)});n.box(-.52,.8,0,.34,.24,.26,14240060);const a=n.mesh(Xn({vertexColors:!0})),c=t%2?-1:1;a.position.z=e+c*.35,a.rotation.y=c>0?0:Math.PI,this.group.add(a),this.cyclists.push({root:a,x:(this.random()*2-1)*this.reach,dir:c,speed:3.4+this.random()*1.2})}addBirds(e){const t=new ft;t.setAttribute("position",new Ge([0,0,.1,.12,0,-.08,.55,0,-.04,0,0,.1,-.55,0,-.04,-.12,0,-.08,0,0,.22,.05,0,-.2,-.05,0,-.2],3));const n=new Ut({color:this.venue==="waterfront"?16775920:3817298,side:nn});n.onBeforeCompile=r=>{Object.assign(r.uniforms,{uTime:ut.uTime,uFlock:this.flock}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;uniform vec3 uFlock;`).replace("#include <begin_vertex>","vec3 transformed=position;transformed.y+=abs(position.x)*sin(uTime*9.0+instanceMatrix[3].y*7.0)*0.75;transformed=vec3(transformed.z,transformed.y+sin(uTime*0.5+instanceMatrix[3].z)*0.35,-transformed.x)+uFlock;")},this.birds=new Wn(t,n,e),this.birds.frustumCulled=!1;const i=new Oe;for(let r=0;r<e;r++){const o=Math.ceil(r/2)*(r%2?1:-1);this.birds.setMatrixAt(r,i.makeTranslation(-Math.abs(o)*1.1,Math.abs(o)*.1+r*.03,o))}this.group.add(this.birds)}addLeaves(e,t){const n=new dn(.15,.09),i=new Float32Array(t*4);for(let c=0;c<i.length;c++)i[c]=this.random();n.setAttribute("seed",new Wi(i,4));const r=new Dn({side:nn});r.onBeforeCompile=c=>{Object.assign(c.uniforms,{uTime:ut.uTime,uArea:{value:new ue(e.length+16,e.width+14)}}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 seed;varying vec3 vLeaf;uniform float uTime;uniform vec2 uArea;`).replace("#include <begin_vertex>",`
          float age=fract(uTime*(0.045+0.035*seed.w)+seed.z);
          float spinA=uTime*(1.5+seed.x*2.0)+seed.y*30.0;
          vec3 transformed=position;
          transformed.xy=mat2(cos(spinA),sin(spinA),-sin(spinA),cos(spinA))*transformed.xy;
          transformed.yz=mat2(cos(spinA*0.7),sin(spinA*0.7),-sin(spinA*0.7),cos(spinA*0.7))*transformed.yz;
          transformed+=vec3((seed.x-0.5)*uArea.x+age*4.0+sin(age*18.0+seed.y*6.0)*0.5,(1.0-age)*6.5+0.04,(seed.y-0.5)*uArea.y+cos(age*13.0)*0.4);
          vLeaf=mix(vec3(0.85,0.42,0.10),vec3(0.78,0.68,0.16),seed.w);`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLeaf;`).replace("#include <color_fragment>","diffuseColor.rgb*=vLeaf;")};const o=new Wn(n,r,t),a=new Oe;for(let c=0;c<t;c++)o.setMatrixAt(c,a);o.frustumCulled=!1,this.group.add(o)}update(e,t,n,i){if(e<=0)return;const r=Math.min(e,.1),o=i>.55;if(o&&!this.wasLoud)for(const a of this.walkers)a.crossing===void 0&&Math.abs(a.x-t)<17&&a.seed<.85&&(a.delay=.15+a.seed*.9);this.wasLoud=o,this.moveWalkers(r,t,n,i),this.moveTraffic(r);for(const a of this.cyclists)a.x+=a.dir*a.speed*r,Math.abs(a.x)>this.reach&&(a.x=-a.dir*this.reach),a.root.position.x=a.x,a.root.rotation.x=Math.sin(ut.uTime.value*3+a.speed*9)*.035;this.fly()}traffic(e){let t;for(const n of this.vehicles){const i=n.x-e,r=(.25+.75*Math.min(1,n.speed/n.cruise))/(1+(i/9)**2);(!t||r>t.level)&&(t={level:r,pan:Y.clamp(i/14,-.9,.9),pitch:(n.half>2?.72:n.half>1.5?1:1.7)*(.7+.3*n.speed/n.cruise)})}return t}moveWalkers(e,t,n,i){const r=this.layout.crosswalk;if(r&&(this.clock-=e,this.clock<0)){const o=this.walkers.filter(a=>a.crossing===void 0&&!a.watch&&Math.abs(a.x-r.x)<7);this.clock=o.length?16+this.random()*10:1;for(const a of o.slice(0,3))a.crossing=Math.abs(a.z-r.from)<Math.abs(a.z-r.to)?r.to:r.from}this.walkSignal=0,this.walkers.forEach((o,a)=>{o.delay>=0?(o.delay-=e,o.delay<0&&(o.watch=3.5+this.random()*4.5)):!o.watch&&o.crossing===void 0&&Math.abs(o.x-t)<12&&this.random()<e*.035&&(o.watch=3+this.random()*5);let c=o.dir*Math.PI/2,l=o.speed;if(o.watch>0)i>.8&&(o.watch=Math.max(o.watch,2.2)),o.watch=Math.max(0,o.watch-e),l=0,c=Math.atan2(t-o.x,n-o.z);else if(o.crossing!==void 0&&r){const u=(o.seed-.5)*2.2,d=r.x+u-o.x,f=Math.abs(d)<.25,g=o.crossing===r.to?r.from:r.to;f?(c=o.crossing<o.z?Math.PI:0,this.walkSignal=1,Math.abs(o.crossing-o.z)<.3&&(o.lane=o.crossing+(o.crossing<g?-.4:2.2),o.crossing=void 0)):(c=Math.atan2(d,g-o.z),Math.abs(d)<4&&(this.walkSignal=1)),l=o.speed*1.15}else Math.abs(o.lane-o.z)>.05&&(c=Math.atan2(o.dir,Y.clamp((o.lane-o.z)*.8,-1,1)));o.pace=Y.damp(o.pace,l,5,e);const h=Math.atan2(Math.sin(c-o.turn),Math.cos(c-o.turn));o.turn+=h*(1-Math.exp(-e*6)),o.x+=Math.sin(o.turn)*o.pace*e,o.z+=Math.cos(o.turn)*o.pace*e,Math.abs(o.x)>this.reach&&Math.sign(o.x)===o.dir&&(o.x=-o.dir*this.reach),o.phase+=o.pace*e*4.6,o.cheer=Y.damp(o.cheer,o.watch>0&&i>.72&&o.seed>.18?1:0,6,e),this.places[a].set(o.x,o.z,o.turn,.94+o.seed*.2),this.gaits[a].set(o.phase,Math.min(1,o.pace),o.cheer,o.seed)})}moveTraffic(e){const t=this.layout.crosswalk,n=this.reach+9;for(const i of this.vehicles){let r=99;for(const c of this.vehicles)if(c!==i&&c.dir===i.dir){const l=(c.x-i.x)*i.dir;l>0&&(r=Math.min(r,l-c.half-i.half-1.3))}if(t&&this.walkSignal){const c=(t.x-i.x)*i.dir-i.half-2.6;c>-.6&&(r=Math.min(r,c))}const o=Math.min(i.cruise,Math.sqrt(Math.max(0,r)*5.5)),a=i.speed;i.speed+=Y.clamp(o-i.speed,-9*e,2.6*e),i.speed=Math.max(0,i.speed),i.x+=i.speed*i.dir*e,Math.abs(i.x)>n&&Math.sign(i.x)===i.dir&&(i.x=-i.dir*n),i.tilt=Y.damp(i.tilt,Y.clamp((a-i.speed)/e*.006,-.025,.045),7,e),i.root.position.set(i.x,Math.sin(ut.uTime.value*23+i.cruise)*.006*Math.min(1,i.speed),i.lane),i.root.rotation.set(i.tilt,i.dir*Math.PI/2,0,"YXZ")}}fly(){const e=this.birds,t=ut.uTime.value;e&&(e.visible=ut.uDusk.value<.7&&ut.uWet.value<.5,this.flock.value.set((t*3.1+60)%120-60,9.5,-27+Math.sin(t*.13)*4))}}const C2=2071948,P2=15758410,Gn=16773327,qc=2310234,ei=2898752,lo=11563327;function L2(s,e,t,n,i,r,o,a,c){const l=Math.max(4,Math.round(i/.42)),h=i/l;for(let u=0;u<l;u++){const d=e-i/2+h*(u+.5),f=u%2?c:a;s.box(d,t-o/2,n+r/2,h,.05,Math.hypot(r,o),f,0,Math.atan2(o,r)),s.box(d,t-o-.09,n+r,h,.2,.035,f)}}function Xi(s,e,t,n,i,r=.1){const o=ye(e,.33,t,1,1,1,0,n,r),a=(g,x,p,m)=>s.add(Ue([g,x],p,6),{color:m,at:o}),c=new rn(.32,.026,6,26),l=I(-.52,0,0),h=I(.55,0,0),u=I(-.05,-.02,0),d=I(-.2,.48,0),f=I(.4,.46,0);for(const g of[l,h]){s.add(c,{color:2303531,at:o.clone().multiply(ye(g.x,0,0))}),s.add(new rn(.293,.01,5,24),{color:14210504,at:o.clone().multiply(ye(g.x,0,0))});for(let x=0;x<5;x++){const p=x*Math.PI/5;a(I(g.x-Math.cos(p)*.29,-Math.sin(p)*.29,0),I(g.x+Math.cos(p)*.29,Math.sin(p)*.29,0),.004,14210504)}}for(const[g,x]of[[l,u],[l,d],[u,d],[u,f],[I(-.17,.4,0),f]])a(g,x,.021,i);a(h,I(.36,.6,0),.02,14210504),s.add(Ue([I(.3,.66,-.24),I(.36,.62,-.08),I(.36,.62,.08),I(.3,.66,.24)],.015,6),{color:14210504,at:o}),s.add(new Nt(1,10,8),{color:4927010,at:o.clone().multiply(ye(-.22,.52,0,.135,.035,.07))}),s.add(new rn(.075,.012,5,14),{color:5922659,at:o.clone().multiply(ye(-.05,-.02,.03))})}function jh(s,e,t,n){s.add(It([{y:0,rx:.17,rz:.17},{y:.16,rx:.16,rz:.16},{y:.24,rx:.085,rz:.085},{y:.95,rx:.07,rz:.07},{y:1,rx:.095,rz:.095},{y:1.06,rx:.055,rz:.055},{y:3.3,rx:.042,rz:.042}],10),{color:ei,at:ye(t,0,n)}),s.add(It([{y:3.28,rx:.1,rz:.1},{y:3.34,rx:.14,rz:.14}],6),{color:ei,at:ye(t,0,n)}),e.add(It([{y:3.34,rx:.12,rz:.12},{y:3.72,rx:.19,rz:.19}],6),{color:16768920,at:ye(t,0,n)}),s.add(It([{y:3.72,rx:.24,rz:.24},{y:3.8,rx:.17,rz:.17},{y:3.93,rx:.045,rz:.045},{y:4.02,rx:.03,rz:.03}],6),{color:ei,at:ye(t,0,n)})}function I2(s,e,t,n){s.add(Ue([I(t,0,n),I(t,6.4,n)],[.12,.065],8),{color:ei}),s.box(t,.12,n,.44,.24,.44,9275512),s.box(t,6.5,n,1.5,.09,.12,ei);for(const i of[-.52,0,.52])s.box(t+i,6.62,n+.05,.42,.32,.18,ei,0,.45),e.box(t+i,6.58,n+.15,.34,.24,.02,16769704,0,.45)}function Np(s,e,t){for(const n of[-.16,0,.16])s.box(e,.46,t+n,2.3,.055,.13,lo);for(const n of[.68,.86])s.box(e,n,t-.27,2.3,.13,.045,lo,0,-.16);for(const n of[-1,1])s.add(Ue([I(e+n*.92,0,t+.22),I(e+n*.92,.42,t+.2),I(e+n*.92,.42,t-.2),I(e+n*.92,.96,t-.32)],.028,6),{color:ei}),s.add(Ue([I(e+n*.92,0,t-.26),I(e+n*.92,.42,t-.2)],.028,6),{color:ei})}function Yh(s,e,t,n,i,r,o,a){const c=jt(Math.round(t*10+i*7)),l=a==="street"?12168344:12419920,h=a==="street"?9146258:8015667,u=new se(l).multiplyScalar(.84).getHex();for(let d=0;d<r;d++){const f=.42+d*.4,g=n-d*.8;for(const p of[0,1])s.box(t,f,g-.1-p*.21,i,.06,.19,p?u:l);s.box(t,f-.3,g+.18,i,.05,.24,u);const x=Math.floor(i/.66);for(let p=0;p<x;p++){const m=t-i/2+(p+.5)*i/x+(c()-.5)*.2,_=c();_<o?e.push({x:m,y:f-.05,z:g-.12,seated:!0,energy:c()}):_<o+.16&&kp(s,m,f+.03,g-.16,c()*.8-.4,Da[Math.floor(c()*Da.length)])}}for(let d=-i/2+.25;d<=i/2;d+=(i-.5)/Math.max(2,Math.round(i/3))){s.add(Ue([I(t+d,0,n+.1),I(t+d,.42+(r-1)*.4,n-(r-1)*.8-.2)],.045,6),{color:h});for(let f=0;f<r;f++)s.box(t+d,(.39+f*.4)/2,n-f*.8-.2,.08,.39+f*.4,.08,h)}}const Da=[14240060,3112878,15906365,3108452,8018598,15231278];function kp(s,e,t,n,i,r){const o=ye(e,t,n,1,1,1,-.16,i),a=new se(r).multiplyScalar(.68).getHex();s.add(It([{y:0,rx:.19,rz:.11},{y:.04,rx:.205,rz:.125},{y:.3,rx:.195,rz:.115},{y:.42,rx:.155,rz:.09},{y:.47,rx:.09,rz:.05}],12),{color:r,at:o}),s.add(It([{y:.05,rx:.145,rz:.06,z:.095},{y:.1,rx:.155,rz:.075,z:.095},{y:.22,rx:.145,rz:.065,z:.095},{y:.25,rx:.12,rz:.03,z:.095}],10),{color:a,at:o}),s.add(Ue([I(-.05,.45,0),I(0,.54,0),I(.05,.45,0)],.014,5),{color:a,at:o});for(const c of[-1,1])s.add(Ue([I(c*.09,.42,-.09),I(c*.13,.26,-.19),I(c*.12,.05,-.12)],.02,5,.5),{color:a,at:o});s.add(new Nt(.022,6,5),{color:Gn,at:o.clone().multiply(ye(0,.2,.172))})}function zs(s,e,t,n,i,r,o){const a=jt(o*13+5);for(let c=0;c<i;c++){const l=(c-(i-1)/2)*.95,h=a()<.6;e.push({x:t+Math.cos(r)*l+(a()-.5)*.3,y:h?-.04:0,z:n-Math.sin(r)*l+(a()-.5)*.4,seated:h,turn:r+(a()-.5)*.7,energy:.25+a()*.75})}for(let c=0;c<Math.max(2,i-1);c++)kp(s,t-Math.sin(r)*.85+Math.cos(r)*(c-1)*.52,0,n-Math.cos(r)*.85-Math.sin(r)*(c-1)*.52,r+(a()-.5),Da[(o+c)%Da.length])}function $h(s,e,t,n,i){const r=[15231278,2920355,15906365,14240060,5934922,8018598],o=n*.62;s.add(Ue([I(e-o/2-.2,0,t-.25),I(e-o/2-.2,.62,t-.25),I(e+o/2+.2,.62,t-.25),I(e+o/2+.2,0,t-.25)],.03,6),{color:12174534});for(let a=0;a<n;a++)Xi(s,e-o/2+.31+a*.62,t,1.12+Math.sin(a*2.3)*.08,r[(a+i)%r.length],.12)}function Zh(s,e,t,n,i){s.box(n,.78,i,1.7,.62,.78,16246724),s.box(n,.8,i+.395,1.5,.4,.02,14240060),s.box(n,1.12,i,1.85,.07,.92,lo);for(const r of[-1,1]){s.add(new rn(.33,.035,6,22),{color:2303531,at:ye(n+r*.52,.36,i+.44)});for(let o=0;o<4;o++)s.add(Ue([I(n+r*.52-Math.cos(o*.785)*.31,.36-Math.sin(o*.785)*.31,i+.44),I(n+r*.52+Math.cos(o*.785)*.31,.36+Math.sin(o*.785)*.31,i+.44)],.01,4),{color:14210504})}for(let r=0;r<4;r++){const o=[16748395,16766826,10474656,16032696][r];s.add(new gn(.11,.1,.26,10),{color:o,at:ye(n-.55+r*.29,1.29,i+.12)}),s.add(new gn(.115,.115,.05,10),{color:Gn,at:ye(n-.55+r*.29,1.44,i+.12)})}e.ball(n+.66,1.34,i+.1,.09,.11,.09,16768920),s.add(Ue([I(n-.2,1.1,i-.2),I(n-.2,2.65,i-.2)],.032,6),{color:Gn});for(let r=0;r<10;r++){const o=new ms(1.45,.52,2,1,!1,r*Math.PI/5,Math.PI/5);s.add(o,{color:r%2?Gn:14240060,at:ye(n-.2,2.62,i-.2)}),s.add(o,{color:r%2?Gn:14240060,at:ye(n-.2,2.61,i-.2,1,.96,1)})}t.push({x:n+.1,y:0,z:i-.75,seated:!1,energy:.2},{x:n+1.45,y:0,z:i+.3,seated:!1,turn:-1.2,energy:.6},{x:n-1.4,y:0,z:i+.45,seated:!1,turn:1.1,energy:.5})}function D2(s,e,t,n,i){s.box(t,8.7/2,n-3.4,i,8.7,4.6,16043900);const d=Math.round(i/2.7),f=i/d;for(let g=0;g<3;g++){const x=g*2.9;if(s.box(t,x+2.9-.12,n-.45,i+.3,.24,1.9,16774105),g){s.box(t,x+.95,n+.42,i,.08,.09,3112299);for(let p=0;p<i/.42;p++)s.box(t-i/2+p*.42,x+.52,n+.42,.05,.85,.05,3112299)}for(let p=0;p<=d;p++)s.box(t-i/2+p*f,x+2.9/2,n+.34,.26,2.9,.26,16774105);for(let p=0;p<d;p++){const m=t-i/2+(p+.5)*f;s.box(m,x+1.4,n-1.07,1.75,1.45,.08,16774105),e.box(m,x+1.4,n-1.02,1.55,1.25,.02,(p*7+g*3)%5<2?16768146:11127760);for(const _ of[-.39,0,.39])s.box(m+_,x+1.4,n-1,.06,1.25,.04,3112299)}s.box(t,x+.3,n-1.08,i,.6,.06,13870420)}for(let g=0;g<6;g++)s.box(t,8.7+.16+g*.3,n+.5-g*.52,i+.9-g*.1,.12,.66,g%2?11880495:10239017,0,.55);s.box(t,8.7+1.15,n+.7,3.3,2.5,.5,16043900),s.box(t,8.7+2.46,n+.72,3.7,.2,.7,16774105),s.add(new ms(2.5,1.1,4),{color:11880495,at:ye(t,8.7+3.1,n+.7,1,1,.32,0,Math.PI/4)}),s.add(new gn(.82,.82,.1,28),{color:8015667,at:ye(t,8.7+1.25,n+.98,1,1,1,Math.PI/2)}),s.add(new gn(.72,.72,.12,28),{color:16775658,at:ye(t,8.7+1.25,n+.99,1,1,1,Math.PI/2)});for(let g=0;g<12;g++)s.box(t+Math.sin(g*Math.PI/6)*.6,8.7+1.25+Math.cos(g*Math.PI/6)*.6,n+1.06,.05,.13,.02,qc,0,0,-g*Math.PI/6);s.box(t-.13,8.7+1.4,n+1.07,.05,.52,.02,qc,0,0,1.05),s.box(t+.09,8.7+1.11,n+1.07,.07,.36,.02,qc,0,0,.62)}function N2(s,e,t,n,i){const r=document.createElement("canvas");r.width=1024,r.height=340,h2(r.getContext("2d"),t);const o=new Ei(r);o.colorSpace=St,o.anisotropy=8;const a=new tt(new dn(7.8,2.6),new Dn({map:o,emissive:16777215,emissiveMap:o,emissiveIntensity:.18}));a.position.set(n,1.72,i+.07),a.receiveShadow=!0;const c=new qn;c.box(n,1.72,i,8.05,2.85,.1,4928807);for(const l of[-1,1])c.add(Ue([I(n+l*3.5,0,i-.12),I(n+l*3.5,3.2,i-.12)],.07,7),{color:4928807});s.add(a,c.mesh(Xn({vertexColors:!0}))),u2(r,t).then(l=>{l&&a.parent===s&&(o.needsUpdate=!0)})}const Qd=[14721132,13202522,15323036,9414554,14256762,12034228,15785140];function rh(s,e,t,n,i,r,o,a){const c=jt(o*31+7),l=Qd[o%Qd.length],h=r*2.35+.7,u=4.2,d=16773334,f=[3108452,3956614,10111286,5798466][o%4],g=new se(l).multiplyScalar(.8).getHex();s.box(t,h/2,n-u/2,i,h,u,l),s.box(t,.28,n+.03,i+.04,.56,.1,g),s.box(t,h-.06,n-u/2+.05,i+.34,.2,u+.36,d),s.box(t,2.62,n+.04,i+.06,.13,.14,d);const x=[10111541,8145468,11755325][o%3];for(let _=0;_<5;_++)s.box(t,h+.13+_*.3,n-.12-_*.42,i+.4-_*.06,.12,.56,_%2?x:new se(x).multiplyScalar(.86).getHex(),0,.62);s.box(t+(c()-.5)*i*.5,h+1.5,n-1.5,.55,1.4,.55,10246982);const p=Math.max(2,Math.round(i/1.65)),m=i/p;for(let _=a?1:0;_<r;_++)for(let v=0;v<p;v++){const y=t-i/2+m*(v+.5),E=_*2.35+1.55;if(_===0&&v===Math.floor(p/2)){s.box(y,1.05,n+.03,1,2.1,.08,d),s.box(y,1,n+.06,.8,1.9,.08,f),e.box(y,1.6,n+.11,.5,.45,.02,16768922);continue}s.box(y,E,n+.03,.86,1.24,.07,d),e.box(y,E,n+.075,.68,1.06,.02,c()>.45?16768146:10273743),s.box(y,E,n+.09,.05,1.06,.03,d),s.box(y,E+.12,n+.09,.68,.05,.03,d);for(const S of[-1,1])s.box(y+S*.6,E,n+.07,.3,1.22,.06,f);if(c()>.45){s.box(y,E-.7,n+.17,.86,.18,.24,9131576);for(let S=0;S<5;S++)s.ball(y-.32+S*.16,E-.55,n+.19,.11,.1,.1,[5212741,16747130,5212741,16766826,5212741][S])}}if(a){s.box(t,1.25,n+.04,i-.5,2,.08,3812650),e.box(t-.45,1.25,n+.09,i-1.9,1.6,.02,16767370),s.box(t+i/2-.8,1.05,n+.08,.85,1.95,.06,f),s.box(t,2.62,n+.14,i-.4,.42,.14,f),L2(s,t,2.42,n+.1,i-.3,1.25,.42,[14176319,2071948,14916140][o%3],Gn);for(const _ of[-1.1,.3]){s.add(Ue([I(t+_,0,n+1.7),I(t+_,.66,n+1.7)],.03,6),{color:ei}),s.add(new gn(.36,.36,.05,14),{color:Gn,at:ye(t+_,.68,n+1.7)});for(const v of[-1,1])s.box(t+_+v*.52,.4,n+1.7,.34,.06,.34,f)}}}function k2(s,e,t,n,i,r){const o=jt(36),a=r.length,c=-r.width/2,l=Math.min(11,a*.36),h=-a*.17;Yh(e,n,h,c-9.3,l,3,.62,"park");const u=new tt(new dn(a+170,190),new Dn({color:7117886}));u.rotation.x=-Math.PI/2,u.position.y=-.06,s.add(u);for(const p of[a*.2,a*.4])Np(e,p,c-4.6),n.push({x:p-.55,y:.38,z:c-4.55,seated:!0,energy:.9},{x:p+.25,y:.38,z:c-4.55,seated:!0});for(const p of[-a*.4,a*.14,a*.47])jh(e,t,p,c-4.9);const d=new tt(new dn(a+120,4.2),new Dn({color:6974576}));d.rotation.x=-Math.PI/2,d.position.set(0,.02,c-16.6),d.receiveShadow=!0,s.add(d);for(const p of[c-14.3,c-18.9])e.box(0,.05,p,a+120,.12,p<c-15?1.1:.34,14864294);for(let p=-a/2-30;p<a/2+30;p+=2.8)e.box(p,.03,c-16.6,1.3,.012,.11,16180926);$h(e,a*.03,c-4.55,5,0),Xi(e,a*.31,c-4.4,.16,15231278),Xi(e,-a*.46,c-4.4,-.3,2920355),Zh(e,t,n,a*.13,c-6.5),D2(e,t,a*.06,c-30,Math.min(34,a*.8));const f=a*.33,g=c-9.6;for(let p=0;p<6;p++)for(let m=0;m<4;m++)e.box(f-1.1+p*.44,.1,g-.7+m*.44,.44,.03,.44,(p+m)%2?14833483:16774108);e.box(f+.4,.28,g-.1,.55,.32,.38,lo),e.add(Ue([I(f+.16,.4,g-.1),I(f+.4,.68,g-.1),I(f+.64,.4,g-.1)],.022,6),{color:lo}),n.push({x:f-1,y:-.02,z:g-.6,seated:!0,turn:.4},{x:f-.2,y:-.02,z:g-.85,seated:!0,turn:-.2});for(let p=-a/2-9;p<a/2+11;p+=4.7)Math.abs(p-h)>l/2+1.8&&i.push({x:p+o()*1.4,z:c-11.3-o()*1.5,scale:1.05+o()*.3,warm:o()>.78});for(const[p,m]of[[20.6,4.3],[27,5.2]])for(let _=-a/2-20;_<a/2+22;_+=m)Math.abs(_-a*.06)<Math.min(34,a*.8)*.4&&o()<.72||i.push({x:_+o()*2,z:c-p-o()*3,scale:1.3+o()*.55,warm:o()>.66});for(const p of[-1,1])for(let m=c-4;m<r.width/2+5;m+=5.2)i.push({x:p*(a/2+9+o()*3),z:m+o()*1.5,scale:1.15+o()*.4,warm:o()>.7});const x=[8826986,7315308,10337147];for(let p=0;p<9;p++)e.add(new Nt(1,20,12),{color:x[p%3],at:ye((p-4)*(a/8+9),-2.4,c-46-o()*12,13+o()*9,7+o()*5,12)});for(const p of[-1,1])for(let m=0;m<3;m++)rh(e,t,a*.06+p*(Math.min(34,a*.8)/2+5+m*7),c-32-o()*3,4.4+o()*1.4,2+m%2,m+3+p,!1);Kh(s,[[-a/2-6,a/2+6,c-4.2,c-2.3],[a*.16,a/2+8,c-10.6,c-8],[-a/2-9,h-l/2-.6,c-10.6,c-8],[-a/2-8,-a/2-1.6,c,r.width/2+3],[a/2+1.6,a/2+8,c,r.width/2+3],[-a/2,a/2,r.width/2+2,r.width/2+4.2]],1.7)}function U2(s,e,t,n,i,r){const o=jt(27),a=r.length,c=-r.width/2,l=new tt(new dn(a+170,190),new Dn({color:10915704}));l.rotation.x=-Math.PI/2,l.position.y=-.06;const h=new tt(new dn(a+90,6.4),new Dn({color:5858156}));h.rotation.x=-Math.PI/2,h.position.set(0,.012,c-13.4),h.receiveShadow=!0,s.add(l,h);for(const v of[c-10.1,c-16.7])e.box(0,.07,v,a+90,.14,.26,14996405);for(let v=-a/2-26;v<a/2+28;v+=2.8)e.box(v,.022,c-13.4,1.3,.012,.13,16180926);for(let v=0;v<7;v++)e.box(a*.02+v*.62,.022,c-13.4,.36,.012,5.6,16180926);Yh(e,n,-a*.2,c-4.9,Math.min(9,a*.3),3,.62,"street"),$h(e,a*.02,c-4.6,4,2),Zh(e,t,n,-a*.44,c-7.6);const u=[],d=c-2.35,f=a/2+3,g=2.3;for(let v=-f;v<f;v+=.34)u.push(v,.25,d,Math.min(f,v+2.05),g,d,v,g,d,Math.min(f,v+2.05),.25,d);const x=new ft;x.setAttribute("position",new Ge(u,3)),s.add(new Xa(x,new Wa({color:14673634,transparent:!0,opacity:.28})));for(let v=-f;v<=f+.1;v+=f/6)e.add(Ue([I(v,0,d),I(v,g+.12,d)],.045,7),{color:3108452});e.add(Ue([I(-f,g,d),I(f,g,d)],.038,7),{color:3108452});let p=-a/2-17,m=0;for(;p<a/2+17;){const v=4.6+o()*2.4;rh(e,t,p+v/2,c-19.4-o()*.7,v,2+Math.floor(o()*2.4),m,m%3===1),p+=v+.12,m++}for(let v=0;v<9;v++)rh(e,t,(v-4)*(a/9+5),c-30,6,4+v%3,v+2,!1);const _=[-a*.52,-a*.17,a*.18,a*.53];_.forEach((v,y)=>{e.add(Ue([I(v,0,c-17.3),I(v,7.4,c-17.3)],[.15,.1],8),{color:7162422}),e.box(v,6.9,c-17.3,1.7,.12,.12,7162422);const E=_[y+1];if(E!==void 0)for(const S of[-.7,0,.7])e.add(Ue(Array.from({length:9},(R,A)=>I(Y.lerp(v,E,A/8)+S,7-Math.sin(A/8*Math.PI)*.75,c-17.3)),.014,4),{color:2829104})});for(const v of[a*.09,a*.33,a*.55,-a*.48,-a*.62])i.push({x:v,z:c-8.2,scale:.98+o()*.2,warm:o()>.35,kind:Math.floor(o()*2)}),e.add(It([{y:0,rx:.72,rz:.72},{y:.34,rx:.76,rz:.76}],8),{color:12086606,at:ye(v,0,c-8.2)});for(const v of[-a*.4,a*.21,a*.46])jh(e,t,v,c-9.2);for(const v of[a*.15,a*.4])Np(e,v,c-5.2),n.push({x:v-.5,y:.38,z:c-5.15,seated:!0,energy:.85},{x:v+.35,y:.38,z:c-5.15,seated:!0});Xi(e,a*.27,c-4.4,.12,15231278),Xi(e,a*.31,c-4.7,.2,3831984),Xi(e,-a*.45,c-4.5,-.15,14264110),Dp(s,"motorbike",a*.24,c-9,1.2),Kh(s,[[a*.05,a*.5,c-3.6,c-2.8],[-a*.5,-a*.4,c-3.6,c-2.8]],1.6)}function ef(s,e,t,n,i){const r=jt(i*17+3),o=(r()-.5)*1.3,a=Array.from({length:7},(l,h)=>I(e+o*(h/6)**2,h*.82*n,t));s.add(Ue(a,[.24,.17,.15,.14,.13,.12,.1],8),{color:(l,h)=>h.set(Math.floor(l.y*3.6)%2?11041618:9397314)});const c=a[6];for(let l=0;l<11;l++){const h=l*.571+r()*.2,u=(1.9+r()*.5)*n,d=Math.cos(h),f=Math.sin(h),g=[0,.35,.7,1].map(x=>I(c.x+d*u*x,c.y+.55*Math.sin(x*2.1)*n-x*x*1*n,c.z+f*u*x));s.add(Ue(g,[.07,.3,.26,.02],6,.16),{color:(x,p)=>p.set(l%2?5216854:7975766).multiplyScalar(.75+.25*Y.smoothstep(x.y,c.y-.8,c.y+.5))})}for(let l=0;l<3;l++)s.ball(c.x+Math.cos(l*2.1)*.16,c.y-.12,c.z+Math.sin(l*2.1)*.16,.12,.13,.12,8015148)}function O2(s,e,t,n,i){const r=jt(52),o=i.length,a=-i.width/2,c=new ti({uniforms:{time:ut.uTime,dusk:ut.uDusk},vertexShader:`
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
      }`}),l=new tt(new dn(o+190,200),c);l.rotation.x=-Math.PI/2,l.position.set(0,-.9,0),s.add(l);const h=a-15;e.box(0,-.45,h+.1,o+40,.9,.4,10122832);for(let g=-o/2-19;g<o/2+20;g+=2.6)e.add(Ue([I(g,-.9,h+.2),I(g,1.05,h+.2)],.075,7),{color:15984328}),e.ball(g,1.1,h+.2,.11,.09,.11,3116968);for(const g of[.55,.92])e.add(Ue([I(-o/2-19,g,h+.2),I(o/2+19,g,h+.2)],.035,6),{color:15984328});Yh(e,n,-o*.18,a-6.6,Math.min(10,o*.32),3,.62,"waterfront"),$h(e,o*.02,a-5,4,1),Zh(e,t,n,o*.5,a-6.4);for(const g of[o*.13,o*.27,o*.41]){const x=[14833483,3116968,15906365][Math.round(g*3)%3];e.add(Ue([I(g,0,a-7.4),I(g,2.6,a-7.4)],.035,6),{color:Gn});for(let p=0;p<10;p++){const m=p*Math.PI/5,_=new ms(1.35,.55,2,1,!1,m,Math.PI/5);e.add(_,{color:p%2?Gn:x,at:ye(g,2.55,a-7.4)}),e.add(_,{color:p%2?Gn:x,at:ye(g,2.545,a-7.4,1,.98,1)})}for(const p of[-1,1])e.box(g+p*.78,.34,a-7.1,.55,.07,1.25,x),e.box(g+p*.78,.62,a-7.75,.55,.07,.72,x,0,.95),n.push({x:g+p*.78,y:.3,z:a-7.25,seated:!0})}for(let g=-o/2-7,x=0;g<o/2+9;g+=5.6,x++)Math.abs(g+o*.16)>o*.21+1&&ef(e,g+r(),a-10.5-r()*2,.95+r()*.3,x);for(const g of[-1,1])for(let x=0;x<3;x++)ef(e,g*(o/2+8+r()*2),a+2+x*i.width*.36,1+r()*.25,x+20+g);for(const g of[-o*.42,o*.05,o*.47])jh(e,t,g,a-4.2);Xi(e,o*.2,a-4.3,.2,2920355);for(const[g,x]of[-o*.44,-o*.05,o*.17,o*.46].entries()){const p=h-9-g%2*9-r()*3,m=[14833483,16773327,3116968,15906365][g];e.add(It([{y:0,rx:.95,rz:.28},{y:.28,rx:1.5,rz:.5},{y:.55,rx:1.75,rz:.58}],16),{color:m,at:ye(x,-1,p,1.3)}),e.box(x,-.22,p,3.6,.1,1,12157776),e.add(Ue([I(x,-.3,p),I(x,5,p)],.05,6),{color:9067834});const _=new ft;_.setAttribute("position",new Ge([.12,.35,0,.12,4.9,0,2.2,.45,.35,-.12,.45,0,-1.6,.45,.25,-.12,4.1,0],3)),_.setAttribute("normal",new Ge(Array(6).fill([0,.2,1]).flat(),3)),e.add(_,{color:g%2?16766362:16775920,at:ye(x,0,p)});const v=_.clone();v.setIndex([0,2,1,3,5,4]),e.add(v,{color:g%2?16766362:16775920,at:ye(x,0,p)})}const u=o*.33,d=h-26;e.add(new Nt(1,12,8),{color:9078135,at:ye(u,-1.2,d,5,1.6,3.4)});for(let g=0;g<8;g++)e.add(It([{y:g*.95,rx:1.15-g*.07,rz:1.15-g*.07},{y:(g+1)*.95,rx:1.08-g*.07,rz:1.08-g*.07}],16),{color:g%2?14176319:Gn,at:ye(u,.1,d)});e.add(new gn(.95,.95,.14,16),{color:ei,at:ye(u,7.8,d)}),t.add(new gn(.42,.42,.8,10),{color:16767114,at:ye(u,8.25,d)}),e.add(new ms(.72,.7,14),{color:14176319,at:ye(u,9,d)});for(let g=0;g<6;g++)e.add(new Nt(1,18,10),{color:[7176096,8753322,6256022][g%3],at:ye((g-2.5)*24,-2,-i.width/2-88-r()*8,20,7+r()*6,8)});const f=new tt(new ja(4.2,48),new Ut({color:16766623,fog:!1,toneMapped:!1,transparent:!0,depthWrite:!1}));return f.position.set(11,8.5,h-74),f.renderOrder=-5,s.add(f),Kh(s,[[-o/2,o/2,a-3.4,a-2.8]],1.2),f}function F2(s,e,t,n){const i=new qn,r=new qn,o=[],a=[],c=[],l=[],h=-e.width/2,u=e.length;let d;t==="park"?k2(s,i,r,o,c,e):t==="street"?U2(s,i,r,o,c,e):d=O2(s,i,r,o,e),zs(i,a,-u*.34,h-2.75,4,0,1),zs(i,a,u*.2,h-2.85,3,0,2),u>30&&zs(i,a,-u*.04,h-2.8,3,0,5);for(const _ of[-1,1])zs(i,a,_*(u/2+3.4),h+e.width*.16,n?4:3,-_*Math.PI/2,3+_),zs(i,a,_*(u/2+3.9),h+e.width*.3,3,-_*Math.PI/2,8+_),u>30&&zs(i,a,_*(u/2+3.6),h+e.width*.78,4,-_*Math.PI/2,12+_);const f=jt(19);for(const _ of[-1,1])l.push({x:(t==="park"?-u*.17:-u*.19)+_*1.4,y:2.5,z:h-(t==="street"?6.9:t==="park"?11.3:8.6),color:_<0?C2:P2,size:.85});jd(s,n?o:o.filter((_,v)=>v%5!==0),!1),jd(s,a,n,!1),BM(s,l),Zd(s,c),t==="street"&&N2(s,e,t,u*.26,h-2.75);for(const _ of[-u*.42,u*.37])I2(i,r,_,h-3.98);_2(s,u*.06,h-3.3),M2(s,-u*.06,h-3.1),s.add(i.mesh(Xn({vertexColors:!0})));const g=new Ut({vertexColors:!0});r.build().index.count&&s.add(r.mesh(g,!1));const x=new Tt,p=[];for(let _=-u/2-14;_<u/2+16;_+=4.4)p.push({x:_+f()*1.5,z:e.width/2+17+f()*4,scale:1.2+f()*.5,warm:f()>.7});Zd(x,p),x.visible=!1,s.add(x);const m=new R2(e,t,n);return s.add(m.group),{nearSide:x,life:m,setDusk(_){g.color.setScalar(Y.lerp(.62,1.25,_)),d&&(d.material.opacity=1-Y.smoothstep(_,.26,.78),d.visible=d.material.opacity>.01)}}}const z2=32e3,tf=["breeze","engine","chatter","waves","rain","crickets"],B2=["pass","shot","whistle","goal","save","thru","chip","bicycle","cheer","ooh","bird","bell"];class H2{constructor(){N(this,"ctx");N(this,"master");N(this,"musicLevel");N(this,"duck");N(this,"muted",!1);N(this,"musicOn",!0);N(this,"sounds",new Map);N(this,"beds",new Map);N(this,"loading",new Map);N(this,"worker");N(this,"birdIn",3);N(this,"cheeredAt",-9);N(this,"wasLobby",!0);N(this,"samples",{});N(this,"onVisibility",()=>{var e,t;document.hidden?(e=this.ctx)==null||e.suspend().catch(()=>{}):(t=this.ctx)==null||t.resume().catch(()=>{})})}async unlock(){const e=window.AudioContext??window.webkitAudioContext;if(e)try{this.ctx||this.start(new e),this.ctx.state==="suspended"&&!document.hidden&&await this.ctx.resume()}catch{}}start(e){this.ctx=e,this.master=e.createGain(),this.master.gain.value=this.muted?0:.8;const t=e.createDynamicsCompressor();t.threshold.value=-10,t.ratio.value=8,this.master.connect(t).connect(e.destination),this.musicLevel=e.createGain(),this.musicLevel.gain.value=0,this.duck=e.createGain(),this.duck.connect(this.musicLevel).connect(this.master),document.addEventListener("visibilitychange",this.onVisibility),this.samples.music&&this.load(this.samples.music).then(n=>this.startMusic(n)).catch(()=>this.request(["song"])),this.request([...B2,...this.samples.music?[]:["song"],...tf])}request(e){const t=this.ctx;this.worker||(this.worker=new Worker(new URL(""+new URL("soundWorker-BHQXmeux.js",import.meta.url).href,import.meta.url),{type:"module"}),this.worker.onmessage=n=>{if(!t||t.state==="closed")return;const{name:i,channels:r}=n.data,o=t.createBuffer(r.length,r[0].length,z2);r.forEach((a,c)=>o.copyToChannel(a,c)),i==="song"?this.startMusic(o):(this.sounds.set(i,o),tf.includes(i)&&this.startBed(i,o))}),this.worker.postMessage(e)}startMusic(e){const t=this.ctx;if(t.state==="closed")return;const n=t.createBufferSource();n.buffer=e,n.loop=!0,n.connect(this.duck),n.start()}startBed(e,t){const n=this.ctx,i=n.createBufferSource(),r=n.createGain();i.buffer=t,i.loop=!0,r.gain.value=0;const o=e==="engine"&&n.createStereoPanner?n.createStereoPanner():void 0;o?i.connect(o).connect(r):i.connect(r),r.connect(this.master),i.start(),this.beds.set(e,{source:i,gain:r,pan:o})}setMuted(e){this.muted=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e?0:.8,this.ctx.currentTime,.02)}setMusic(e){this.musicOn=e}whistle(){this.hit("whistle",.5)}play(e){if(!this.ready())return;const t=this.samples[e];t?this.load(t).then(n=>{this.ready()&&this.emit(n,.8)}).catch(()=>this.cue(e)):this.cue(e)}cue(e){this.hit(e,e==="pass"?.6:.85,.94+Math.random()*.12);const t=this.ctx.currentTime;e==="goal"||e==="bicycle"?this.crowd("cheer",e==="goal"?.75:.5,e==="goal"?.12:.25):(e==="save"||e==="shot"&&t-this.cheeredAt>3)&&this.crowd("ooh",.34,e==="save"?.05:.3)}crowd(e,t,n){this.cheeredAt=this.ctx.currentTime,this.hit(e,t,.95+Math.random()*.1,n),this.duck.gain.cancelScheduledValues(this.cheeredAt),this.duck.gain.setTargetAtTime(.45,this.cheeredAt,.08),this.duck.gain.setTargetAtTime(1,this.cheeredAt+(e==="cheer"?2.2:.7),.5)}ready(){return!!(this.ctx&&this.master&&this.ctx.state==="running"&&!this.muted)}hit(e,t,n=1,i=0,r=0){const o=this.sounds.get(e);o&&this.ready()&&this.emit(o,t,n,i,r)}emit(e,t,n=1,i=0,r=0){const o=this.ctx,a=o.createBufferSource(),c=o.createGain();if(a.buffer=e,a.playbackRate.value=n,c.gain.value=t,r&&o.createStereoPanner){const l=o.createStereoPanner();l.pan.value=r,a.connect(l).connect(c)}else a.connect(c);c.connect(this.master),a.start(o.currentTime+i)}load(e){const t=this.loading.get(e)??fetch(e).then(n=>{if(!n.ok)throw new Error("Audio asset unavailable");return n.arrayBuffer()}).then(n=>this.ctx.decodeAudioData(n));return this.loading.set(e,t),t}update(e,t){var h,u;const n=this.ctx;if(!n||!this.ready())return;const i=n.currentTime,r=1-t.rain,o=1-t.dusk,a=t.replay?.45:1,c={breeze:(t.venue==="street"?.18:.4)*a,waves:t.venue==="waterfront"?.42*a:0,rain:.6*t.rain,crickets:t.venue==="park"?.3*t.dusk*r*a:0,chatter:(t.lobby?.14:.2+.34*Math.min(1,t.excitement))*(1-.5*t.rain)*a,engine:.42*(((h=t.traffic)==null?void 0:h.level)??0)*a};for(const[d,f]of this.beds)f.gain.gain.setTargetAtTime(c[d],i,d==="engine"?.1:.4);const l=this.beds.get("engine");l&&t.traffic&&((u=l.pan)==null||u.pan.setTargetAtTime(t.traffic.pan,i,.08),l.source.playbackRate.setTargetAtTime(t.traffic.pitch,i,.12)),this.musicLevel.gain.setTargetAtTime(this.musicOn?t.lobby?.42:t.replay?.2:.17:0,i,.5),this.wasLobby&&!t.lobby&&this.hit("bell",.4),this.wasLobby=t.lobby,this.birdIn-=e,this.birdIn<0&&(this.birdIn=3+Math.random()*7,o>.6&&r>.6&&!t.replay&&this.hit("bird",.14+Math.random()*.12,.8+Math.random()*.45,0,Math.random()*1.6-.8))}dispose(){var e;(e=this.worker)==null||e.terminate(),document.removeEventListener("visibilitychange",this.onVisibility),this.ctx&&this.ctx.close().catch(()=>{})}}class G2{constructor(){N(this,"lens",new hn(40,1,.1,250));N(this,"mode","auto");N(this,"anchor",new P);N(this,"offset",new P);N(this,"look",new P);N(this,"previousAnchor",new P);N(this,"composition",new ue);N(this,"flight",0);N(this,"initialized",!1);N(this,"action",0);N(this,"aerial",0);N(this,"time",0);N(this,"focus",new P)}resize(e,t){this.lens.aspect=e/Math.max(1,t),this.lens.fov=this.lens.aspect<1?44:36,this.lens.updateProjectionMatrix()}reset(){this.initialized=!1,this.action=0,this.aerial=0,this.flight=0,this.composition.set(0,0)}accent(){this.action=1}photograph(e,t){this.time+=t;const n=zt[e.format].count,i=this.lens.aspect<.85,r=(n>5?Math.ceil(n/2):n)*1.12+.8,o=Math.tan(Y.degToRad(this.lens.fov/2)),a=o*this.lens.aspect,c=Math.max(i?6:5.6,r/(a*(i?1.75:.88))),l=i?0:a*c*.42,h=Math.sin(this.time*.22)*.09,u=i?o*c*.5:0;this.focus.set(-l,1.12-u,1.6),this.lens.position.set(-l+Math.sin(h)*c,1.75-u*.35,1.6+Math.cos(h)*c),this.lens.lookAt(this.focus),this.initialized=!1}updateReplay(e,t){const{ball:n}=e,i=zt[e.format],r=t.team===0?1:-1,o=this.lens.aspect<.85,a=r*i.length*.5,c=Y.smoothstep(t.progress,.15,.9),l=o?1.35:1;this.initialized=!1;const h=Math.max(.75,n.y*.72);if(t.angle==="tv")this.lens.position.set(n.x*.72+r*2,7.2*l,Math.max(n.z+11,i.width*.5+3)*l),this.focus.set(n.x+r*1.4,.6,n.z*.7);else if(t.angle==="goal")this.lens.position.set(a+r*2.75,1.75,Y.clamp(-n.z*.25,-2.4,2.4)),this.focus.set(Y.lerp(a-r*4.5,n.x,.35),h+.35,n.z*.6);else if(t.angle==="ball"){const u=a-n.x,d=-n.z,f=Math.max(2.5,Math.hypot(u,d)),g=5.4*l,x=Math.abs(u)<.6?r:u/f;this.lens.position.set(n.x-x*g,Math.max(1.5,n.y+1.25),n.z-d/f*g+1.5),this.focus.set(n.x+x*2.2,h+.25,n.z+d/f*2.2)}else if(t.angle==="free"){const{yaw:u,pitch:d,zoom:f}=t.orbit;this.focus.set(n.x,h+.2,n.z),this.lens.position.set(n.x+Math.sin(u)*Math.cos(d)*f,Math.max(.4,h+Math.sin(d)*f),n.z+Math.cos(u)*Math.cos(d)*f)}else{const u=9.2*l,d=Y.lerp(-.52,.69,c)*r,f=Y.smoothstep(t.progress,.53,.96)*.32,g=Y.lerp(n.x,a,f),x=Y.lerp(n.z,0,f);this.lens.position.set(g+u*d,3.25+c*.9,x+u),this.focus.set(g,Math.max(.88,n.y*.72),x)}this.focus.y-=this.lens.position.distanceTo(this.focus)*.075,this.lens.lookAt(this.focus)}update(e,t,n,i,r=!1){if(r)return this.photograph(e,n);const o=zt[e.format],{ball:a}=e,c=e.players[t],l=this.lens.aspect<.85;this.time+=n,this.action=Math.max(0,this.action-n*1.5);const h=this.mode==="side",u=e.players.find(H=>H.move==="bicycle"&&Math.hypot(H.x-a.x,H.z-a.z)<3),d=!!u&&!h&&!r;this.aerial=Y.damp(this.aerial,d?1:0,d?19:5,n);const f=Math.hypot(a.vx,a.vz),g=a.owner===null&&!r,x=g?Y.smoothstep(f,4,19):0;this.flight=Y.damp(this.flight,x,g?12:5,n);const p=this.mode==="close"?1:h?0:.67+this.action*.33,m=o.zoom*(l?1.2:1.11),_=Y.lerp(m,(l?11:10.1)+.13*(o.zoom-13),p),v=Y.lerp(_+this.flight*(l?1.3:1),l?8:6.7,this.aerial),y=a.owner===null?void 0:e.players[a.owner],E=d?u:y??c,S=(d?.45:g?.069:.15)*(1-this.flight*.65),R=Y.lerp(.09,.16,this.flight)*(1-this.aerial),A=l?1.02:2.3,b=l?1.42:2.4,M=At((((E==null?void 0:E.x)??a.x)-a.x)*S+a.vx*R,-A,A),C=At((((E==null?void 0:E.z)??a.z)-a.z)*S+a.vz*R,-b,b);this.composition.x=Y.damp(this.composition.x,M,g?13:7,n),this.composition.y=Y.damp(this.composition.y,C,g?13:7,n);const U=a.x+this.composition.x,k=a.z+this.composition.y,B=Y.lerp(1.72,Math.max(1.32,a.y*.8),Math.max(p,this.flight*.44)),X=1-Math.exp(-n*((l?14:p>0?9:5)+this.flight*3));if(this.look.set(r&&!l?U-2.7:U,r?1.2:B,k),r)this.offset.set(-v*.53,v*.4,v*.95);else{const H=Y.lerp(h?.49:.51-.12*p,.17,this.aerial);this.offset.set(this.mode==="close"?-v*.1*(1-this.aerial):0,v*H,v)}this.initialized||(this.anchor.copy(this.look),this.lens.position.copy(this.anchor).add(this.offset),this.initialized=!0),this.previousAnchor.copy(this.anchor);const V=this.anchor.distanceTo(this.look),J=l&&V>1.8?1-1.8/V:0;this.anchor.lerp(this.look,Math.max(X,J)),this.lens.position.add(this.previousAnchor.subVectors(this.anchor,this.previousAnchor)),this.offset.add(this.anchor),this.lens.position.lerp(this.offset,1-Math.exp(-n*(d?21:8))),this.look.copy(this.anchor),this.look.x+=Math.sin(this.time*57)*i*.23,this.look.y+=Math.cos(this.time*74)*i*.22,this.lens.lookAt(this.look),this.focus.copy(this.look)}}const Up=[{jersey:1806248,shorts:2833756,trim:12579042},{jersey:16015404,shorts:8010548,trim:16765594}],V2=15906354,Nr={jersey:16117211,ink:2303272},Bs=1024,nf=512,Hs="#1b1a26",sf=new Map,di=s=>`#${s.getHexString()}`;function W2(s){const e=JSON.stringify(s),t=sf.get(e);if(t)return t;const n=document.createElement("canvas");n.width=Bs,n.height=nf;const i=n.getContext("2d"),r=new se(s.skin),o=r.clone().multiplyScalar(.8).lerp(new se(11555388),.1),a=r.clone().lerp(new se(15753294),.42),c=new se(s.hair).multiplyScalar(.72);i.fillStyle=di(r),i.fillRect(0,0,Bs,nf),i.fillStyle=di(o),i.beginPath(),i.moveTo(0,0),i.lineTo(Bs,0),i.lineTo(Bs,196),i.quadraticCurveTo(700,186,640,164),i.quadraticCurveTo(512,146,384,164),i.quadraticCurveTo(324,186,0,196),i.fill(),i.fillRect(0,398,Bs,114),i.lineCap=i.lineJoin="round";const l=Bs/2,h=256;for(const g of[-1,1]){const x=l+g*62;if(i.save(),i.translate(x,h),i.scale(g,1),s.mood==="cheer")i.strokeStyle=Hs,i.lineWidth=9,i.beginPath(),i.moveTo(-25,10),i.quadraticCurveTo(2,-26,29,8),i.stroke();else{const v=-34*(s.mood==="smirk"||s.mood==="calm"?.86:1);(()=>{i.beginPath(),i.moveTo(-23,4),i.quadraticCurveTo(-20,v,4,v),i.quadraticCurveTo(28,v+2,29,2),i.quadraticCurveTo(24,30,2,31),i.quadraticCurveTo(-19,30,-23,4)})(),i.fillStyle="#fffaf2",i.fill(),i.save(),i.clip();const E=new se(s.iris),S=i.createLinearGradient(0,-28,0,30);S.addColorStop(0,di(E.clone().multiplyScalar(.42))),S.addColorStop(1,di(E.clone().lerp(new se(16769184),.28))),i.fillStyle=S,i.beginPath(),i.ellipse(0,0,18.5,27,0,0,6.3),i.fill(),i.fillStyle="#14131c",i.beginPath(),i.ellipse(0,-1,9.5,15,0,0,6.3),i.fill(),i.fillStyle="rgba(30,28,50,.34)",i.fillRect(-40,-44,90,24),i.restore(),i.fillStyle="#fff",i.beginPath(),i.ellipse(g*-7,-11,6.6,8.4,0,0,6.3),i.fill(),i.beginPath(),i.ellipse(g*7,12,3.2,4,0,0,6.3),i.fill(),i.fillStyle=Hs,i.beginPath(),i.moveTo(-26,2),i.quadraticCurveTo(-21,v-8,5,v-8),i.quadraticCurveTo(31,v-5,36,s.lashes?-13:0),i.quadraticCurveTo(26,v+9,4,v+3),i.quadraticCurveTo(-16,v+4,-26,2),i.fill(),i.strokeStyle=Hs,s.lashes&&(i.lineWidth=5,i.beginPath(),i.moveTo(27,-14),i.lineTo(41,-23),i.moveTo(30,-4),i.lineTo(43,-9),i.stroke()),i.lineWidth=3.2,i.beginPath(),i.moveTo(-8,33),i.quadraticCurveTo(8,35,20,25),i.stroke()}const m=s.mood==="fierce"?.32:s.mood==="smirk"&&g>0?-.26:s.mood==="cheer"?-.16:0;i.translate(3,s.mood==="fierce"?-47:s.mood==="smirk"&&g>0?-62:-55),i.rotate(-m),i.fillStyle=di(c),i.beginPath(),i.moveTo(-29,5),i.quadraticCurveTo(-4,-12,34,1),i.quadraticCurveTo(0,1,-27,12+(s.lashes?-4:0)),i.fill(),i.restore(),i.strokeStyle=di(a),i.lineWidth=5;for(let _=0;_<3;_++){const v=l+g*(98+_*11);i.beginPath(),i.moveTo(v+3,302),i.lineTo(v-4,315),i.stroke()}if(s.freckles){i.fillStyle=di(o);for(const[_,v]of[[50,303],[64,311],[77,300],[60,322],[88,318]])i.beginPath(),i.arc(l+g*_,v,3.7,0,6.3),i.fill()}}i.fillStyle=di(o),i.beginPath(),i.moveTo(l-3,292),i.quadraticCurveTo(l+15,303,l+2,309),i.quadraticCurveTo(l-9,309,l-3,292),i.fill(),i.strokeStyle=Hs,i.lineWidth=3.4;const u=343,d=()=>{i.strokeStyle=Hs,i.lineWidth=5.5,i.stroke()};if(s.mood==="grin"||s.mood==="cheer"){const g=s.mood==="cheer"?42:35,x=s.mood==="cheer"?42:32,p=()=>{i.beginPath(),i.moveTo(l-g,u-9),i.quadraticCurveTo(l,u+4,l+g,u-9),i.quadraticCurveTo(l+g*.62,u+x,l,u+x),i.quadraticCurveTo(l-g*.62,u+x,l-g,u-9),i.closePath()};p(),i.fillStyle="#74222f",i.fill(),i.save(),i.clip(),i.fillStyle="#fffaf2",i.fillRect(l-60,u-16,120,21),i.fillStyle="#f0705f",i.beginPath(),i.ellipse(l+3,u+x+2,23,15,0,0,6.3),i.fill(),i.restore(),p(),d()}else s.mood==="smirk"?(i.beginPath(),i.moveTo(l-23,u+3),i.quadraticCurveTo(l+10,u+12,l+32,u-10),d(),i.beginPath(),i.moveTo(l+28,u-15),i.lineTo(l+37,u-7),d()):s.mood==="fierce"?(i.beginPath(),i.moveTo(l-25,u+2),i.lineTo(l+25,u-3),i.lineTo(l+22,u+15),i.lineTo(l-21,u+17),i.closePath(),i.fillStyle="#fffaf2",i.fill(),d(),i.lineWidth=2.6,i.beginPath(),i.moveTo(l-22,u+9),i.lineTo(l+22,u+6),i.moveTo(l-1,u),i.lineTo(l-1,u+16),i.stroke()):(i.beginPath(),i.moveTo(l-22,u-2),i.quadraticCurveTo(l,u+13,l+22,u-2),d());i.fillStyle=di(o),i.beginPath(),i.ellipse(l,u+(s.mood==="cheer"?54:s.mood==="grin"?44:29),12,3.4,0,0,6.3),i.fill(),s.plaster&&(i.save(),i.translate(l+92,304),i.rotate(-.35),i.fillStyle="#f9dfae",i.strokeStyle=Hs,i.lineWidth=3.5,i.beginPath(),i.roundRect(-31,-11,62,22,10),i.fill(),i.stroke(),i.fillStyle="#e6b67d",i.fillRect(-11,-9,22,18),i.restore());const f=new Ei(n);return f.colorSpace=St,f.anisotropy=8,sf.set(e,f),f}const va=12755821,rf=2833763,oh=4945059,Op=8225163,Fp=7568200,X2=8009027,q2=2895160,of=8013094,af=4160076,K2=3896488,cf=11036970,Kc=4861738,j2=[{name:"Bo",mood:"fierce",stance:"crossed",iris:Kc,skin:12615768,hair:1841958,style:"crop",shorts:q2,trim:16774105,shoe:15291180,height:1.05,build:1.22,tee:"plain",extras:["kneepads","plaster"]},{name:"Na",mood:"grin",stance:"hips",iris:of,skin:16172956,hair:7025443,style:"ponytail",shorts:rf,trim:16765514,shoe:16020314,height:.95,build:.92,tee:"ringer",extras:["wristband","oddsocks"],lashes:!0},{name:"Tí",mood:"cheer",stance:"fist",iris:Kc,skin:14457964,hair:1645094,style:"spikes",shorts:va,trim:16774105,shoe:4101072,height:.9,build:.96,tee:"plain",extras:["plaster","undershirt"]},{name:"Khoa",mood:"smirk",stance:"relaxed",iris:K2,skin:16372393,hair:3352110,style:"quiff",shorts:Op,trim:16774105,shoe:16050898,height:1.08,build:.94,tee:"raglan",extras:["glasses","collar"]},{name:"My",mood:"grin",stance:"wave",iris:cf,skin:9855039,hair:2759204,style:"long",shorts:va,trim:16230459,shoe:15910205,height:1.01,build:.93,tee:"plain",extras:["headband","wristband"],lashes:!0},{name:"Su",mood:"smirk",stance:"crossed",iris:af,skin:16505270,hair:2237498,style:"bob",shorts:oh,trim:16774105,shoe:4630427,height:1.04,build:1,tee:"plain",extras:["kneepads","headband"],lashes:!0},{name:"Bin",mood:"cheer",stance:"wave",iris:af,skin:16437414,hair:13656106,style:"curls",shorts:va,trim:16769704,shoe:4101072,height:.92,build:1.12,tee:"ringer",extras:["freckles","oddsocks"]},{name:"Vy",mood:"fierce",stance:"hips",iris:of,skin:15577731,hair:4204330,style:"braids",shorts:oh,trim:16765514,shoe:16050898,height:.93,build:.9,tee:"stripe",extras:["wristband"],lashes:!0},{name:"Long",mood:"smirk",stance:"relaxed",iris:Kc,skin:14393456,hair:1973803,style:"mop",shorts:rf,trim:16774105,shoe:15910205,height:1.07,build:1.02,tee:"plain",extras:["cap","jacket"]},{name:"Đạt",mood:"grin",stance:"fist",iris:cf,skin:8737850,hair:1579042,style:"bun",shorts:Fp,trim:16774105,shoe:15291180,height:1.02,build:1.04,tee:"raglan",extras:["hood","wristband"]}],Y2=[X2,va,oh,Fp,Op];function Jh(s,e){const t=j2[(s*5+e)%10];return e<5?t:{...t,shorts:Y2[(e+s)%5],shoe:[15291180,16050898,4630427][e%3],extras:t.extras.filter(n=>n!=="kneepads"&&n!=="jacket")}}const de={hips:0,chest:1,head:2,tail:3,legL:4,shinL:5,footL:6,armL:7,foreL:8,legR:9,shinR:10,footR:11,armR:12,foreR:13},Lt={hips:1.045,chest:.13,neck:.375,tailY:.3,tailZ:-.17,legX:.088,legY:-.035,knee:-.465,ankle:-.44,armX:.176,armY:.292,elbow:-.245},ya={y:-.096,heel:-.115,toe:.245},Br={cloth:1,boots:2,face:3},Ni=16774623,$2=2106412,hs=new Nt(1,12,9),_a=new Nt(1,8,6),us={x:.212,y:.226,z:.208},zp=.222;function Qh(s,e){const t=s.getAttribute("position"),n=new P;for(let i=0;i<t.count;i++)e(n.fromBufferAttribute(t,i)),t.setXYZ(i,n.x,n.y,n.z);return s.computeVertexNormals(),s}function Bp(s){const e=Math.max(0,-s.y);return s.x*=(1-.46*e**2.6)*(1+.045*Math.exp(-((s.y+.3)**2)*12)),s.z*=s.z>0?1-.08*e+.05*e*e:1-.34*e,s.set(s.x*us.x,s.y*us.y,s.z*us.z)}const Z2=Qh(new Nt(1,30,22).rotateY(-Math.PI/2),Bp);function J2(s,e,t){const n=new se(e.skin),i=n.clone().lerp(new se(14838357),.3);s.add(Z2,{skin:de.head,data:[1,0],at:t,group:Br.face});const r=(o,a,c,l,h,u,d,f=0,g=0)=>s.add(hs,{color:o,skin:de.head,data:[g,0],at:t.clone().multiply(ye(a,c,l,h,u,d,0,0,f))});r(n,0,-.052,.2,.013,.013,.016);for(const o of[-1,1])r(n,o*.203,-.03,-.012,.024,.046,.03,o*.18,1),r(i,o*.213,-.03,-.002,.013,.026,.02,o*.18)}function Q2(s,e,t){const n=new se(e.hair),i=n.clone().lerp(new se(9414360),.1).multiplyScalar(1.12),r=n.clone().multiplyScalar(.66),o=t.elements[13],a=(c,l)=>{l.lerpColors(r,i,Y.smoothstep(c.y,o-.12,o+.27))};return{color:a,lock(c,l,h=.55,u=de.head,d=.8){const f=c.length-1;s.add(Ue(c,c.map((g,x)=>x===f?.004:l*[.72,1,.86,.6][Math.min(3,Math.round(x/f*3))]),7,h),{color:a,at:t,skin:u,data:[d,0]})},shell(c,l,h=de.head){const u=new Nt(1,28,18);s.add(Qh(u,d=>{const f=d.z,g=c(f,Math.abs(d.x)),x=Y.smoothstep(d.y,g-.07,g+.07),p=Y.lerp(.84,1+l,x);Bp(d).multiplyScalar(p)}),{color:a,at:t,skin:h,data:[.8,0]})},ball(c,l,h,u,d=u,f=u,g=de.head){s.add(hs,{color:a,skin:g,data:[.7,0],at:t.clone().multiply(ye(c,l,h,u,d,f))})}}}const kr=(s,e,t=1)=>I(Math.sin(s)*Math.cos(e)*us.x*t,Math.sin(e)*us.y*t,Math.cos(s)*Math.cos(e)*us.z*t),Yn=(s,e)=>t=>Y.lerp(e,s,Y.smoothstep(t,-.15,.5));function eb(s,e,t){const n=jt(e.seed*97+31),i=Q2(s,e,t),r=(c,l,h,u)=>[0,.36,.72,1].map(d=>c.clone().addScaledVector(l,h*d).addScaledVector(u,h*d*d)),o=(c,l=.178)=>{for(const[h,u,d,f]of c){const g=I(h,l-Math.abs(h)*.42,Math.sqrt(Math.max(.01,1-(h/us.x)**2))*.15);i.lock(r(g,I(u,-.42,.74).normalize(),d,I(u*.35,-.62,-.42)),f,.5)}},a=(c,l,h,u,d=de.head)=>s.add(hs,{color:e.trim,skin:d,data:[.7,0],at:t.clone().multiply(ye(c,l,h,u,u*.62,u))});switch(e.style){case"spikes":{i.shell(Yn(.46,-.34),.06);const c=[[0,1.05,.27],[1,.95,.25],[-1,.95,.26],[2.1,.85,.25],[-2.1,.85,.24],[3.14,.7,.26],[1.45,.4,.21],[-1.45,.4,.22],[2.5,.2,.21],[-2.5,.2,.21]];for(const[l,h,u]of c){const d=kr(l,h,.86),f=d.clone().normalize().add(I(.12,.7,-.2)).normalize();i.lock(r(d,f,u,I(Math.sin(l)*.3,.06,-.22)),.07,.8)}o([[-.105,-.5,.125,.05],[-.035,.35,.14,.054],[.045,.55,.125,.05],[.115,.7,.105,.044]]);break}case"curls":{i.shell(Yn(.4,-.42),.1);for(let c=0;c<44;c++){const l=-.22+1.7*(c/44),h=c*2.399;if(Math.cos(h)>.3&&l<.5)continue;const u=kr(h,l,1.18),d=.062+n()*.024;i.ball(u.x,u.y+.014,u.z,d)}for(const[c,l]of[[-.1,.15],[-.03,.168],[.05,.16],[.115,.135]])i.ball(c,l,.182,.044);break}case"ponytail":{i.shell(Yn(.42,-.28),.055),o([[-.12,-.75,.15,.046],[-.055,-.3,.12,.05],[.02,.55,.15,.054],[.1,.85,.155,.046]]);for(const h of[-1,1])i.lock([I(h*.172,.06,.11),I(h*.206,-.03,.118),I(h*.196,-.13,.112),I(h*.168,-.205,.108)],.03,.6);const c=Lt.tailY-zp,l=Lt.tailZ;a(0,c+.006,l-.02,.052),i.lock([I(0,c,l-.01),I(0,c+.09,l-.12),I(.01,c-.04,l-.245),I(.02,c-.23,l-.275),I(0,c-.4,l-.19)],.108,.78,de.tail),i.lock([I(0,c,l-.01),I(-.05,c+.05,l-.11),I(-.075,c-.08,l-.2),I(-.05,c-.25,l-.2)],.062,.7,de.tail);break}case"quiff":{i.shell((l,h)=>Yn(.46,-.2)(l)+.14*h,.045);const c=[[-.115,.235,.07],[-.055,.265,.078],[.005,.265,.08],[.065,.225,.07]];for(const[l,h,u]of c)i.lock(r(I(l,.15,.128),I(.34,.8,.42).normalize(),h,I(.72,-.42,-.55)),u,.6);for(const[l,h]of[[-.09,.02],[0,.03],[.09,0],[-.06,-.08],[.05,-.09]])i.lock(r(I(l,.185,h),I(.45,.55,-.55).normalize(),.17,I(.35,-.55,-.45)),.068,.6);break}case"bob":{i.shell(Yn(.44,-.62),.085);for(let c=0;c<9;c++){const l=Math.PI*(.38+1.24*c/8),h=kr(l,.05,1.07);i.lock([I(h.x,.02,h.z),I(h.x*1.07,-.1,h.z*1.07),I(h.x*1.04,-.21,h.z*1.03),I(h.x*.8,-.275,h.z*.82)],.074,.55)}for(const c of[-1,1])i.lock([I(c*.165,.075,.115),I(c*.205,-.03,.128),I(c*.2,-.14,.125),I(c*.15,-.225,.13)],.046,.6);o([[-.125,-.25,.125,.05],[-.07,-.12,.138,.052],[-.012,0,.142,.052],[.048,.12,.138,.052],[.108,.25,.125,.05]]);break}case"long":{i.shell(Yn(.42,-.66),.08);for(let c=0;c<6;c++){const l=c/5-.5,h=l*.38,u=-.165-.055*(1-4*l*l);i.lock([I(h*.92,.06,u+.02),I(h*1.12,-.14,u-.035),I(h*1.26,-.38,u-.05),I(h*1.1+(n()-.5)*.05,-.62+Math.abs(l)*.12,u+.015)],.088,.6,de.tail)}for(const c of[-1,1])i.lock([I(c*.16,.09,.112),I(c*.212,-.05,.105),I(c*.218,-.21,.07),I(c*.18,-.38,.08)],.048,.6);o([[-.04,-.95,.2,.052],[.03,.95,.2,.052],[-.1,-.8,.14,.04],[.1,.8,.14,.04]],.196);break}case"crop":{i.shell((c,l)=>Yn(.5,-.12)(c)+.1*l,.03);for(let c=0;c<3;c++)for(let l=0;l<4;l++)i.lock(r(I(-.105+l*.07,.192-Math.abs(l-1.5)*.02,.125-c*.085),I(0,.72,.6).normalize(),.085,I(.1,-.3,.5)),.052,.8);break}case"braids":{i.shell(Yn(.44,-.36),.06),o([[-.115,-.55,.13,.048],[-.05,-.2,.125,.052],[.02,.25,.13,.052],[.09,.6,.135,.048]]);for(const c of[-1,1]){for(let l=0;l<5;l++)i.ball(c*(.205+l*.012),-.06-l*.074,-.055+l%2*.022,.06-l*.004,.052,.056-l*.004,de.tail);a(c*.262,-.425,-.04,.044,de.tail),i.lock([I(c*.262,-.43,-.04),I(c*.275,-.475,-.04),I(c*.27,-.52,-.03),I(c*.245,-.56,-.02)],.046,.8,de.tail)}break}case"mop":{i.shell(Yn(.5,-.46),.065);for(let c=0;c<9;c++){const l=Math.PI*(.36+1.28*c/8),h=kr(l,.02,1.02);i.lock(r(h,I(h.x*1.6,-1,h.z*1.6).normalize(),.175,I(h.x*3.4,.3,h.z*3)),.062,.6)}for(const c of[-1,1])i.lock([I(c*.17,.06,.1),I(c*.205,-.02,.12),I(c*.215,-.09,.125),I(c*.235,-.13,.12)],.04,.6);o([[-.09,-.5,.13,.044],[-.02,.3,.14,.046],[.06,.6,.125,.044]],.16);break}case"bun":{i.shell((c,l)=>Yn(.46,-.05)(c)+.08*l,.035);for(let c=0;c<8;c++){const l=c*Math.PI/4,h=kr(l,.8,1.02);i.lock([h,I(h.x*.75,.225,h.z*.75-.02),I(h.x*.35,.262,h.z*.35-.05),I(0,.275,-.06)],.052,.6)}a(0,.262,-.06,.06),i.ball(0,.325,-.065,.09,.082,.088),i.lock([I(.03,.34,-.1),I(.08,.42,-.12),I(.13,.44,-.11),I(.17,.42,-.1)],.032,.6),i.lock([I(-.03,.35,-.08),I(-.07,.42,-.09),I(-.12,.43,-.08),I(-.15,.4,-.06)],.028,.6)}}}function tb(s,e,t){const n=de.head,i=o=>e.extras.includes(o),r=(...o)=>t.clone().multiply(ye(...o));if(i("headband")&&s.add(new rn(1,.085,7,32),{color:e.trim,skin:n,data:[.7,0],at:r(0,.1,-.004,.226,.222,.3,Math.PI/2-.14)}),i("glasses")){for(const a of[-1,1])s.add(new rn(.058,.0095,7,24),{color:2501178,skin:n,at:r(a*.076,-.002,.2,1,1,1,0,a*.32)}),s.add(Ue([I(a*.132,.006,.18),I(a*.202,.004,.085),I(a*.214,-.004,-.02)],.0085,5),{color:2501178,skin:n,at:t});s.add(Ue([I(-.02,.004,.217),I(0,.012,.221),I(.02,.004,.217)],.0085,5),{color:2501178,skin:n,at:t})}if(i("cap")){const o=new se(3100554),a=new se(16773327),c=t.clone().multiply(ye(0,.018,-.006,1,1,1,-.12,0,-.06)),l=(...h)=>c.clone().multiply(ye(...h));s.add(new Nt(1,24,10,0,Math.PI*2,0,Math.PI*.5),{color:(h,u)=>u.copy(Math.abs(h.x)<.01?a:o),skin:n,data:[1,0],at:l(0,.058,0,.244,.215,.244)}),s.add(new rn(1,.075,7,30),{color:2375021,skin:n,data:[.6,0],at:l(0,.062,0,.236,.236,.28,Math.PI/2)}),s.add(hs,{color:15906365,skin:n,data:[1,0],at:l(0,.046,-.285,.155,.018,.125,.22)}),s.add(_a,{color:15906365,skin:n,at:l(0,.273,0,.026,.014,.026)})}}function nb(s){const e=new qn,{hips:t,chest:n,neck:i}=Lt,r=ye(0,t,0),o=t+n,a=x=>s.extras.includes(x),c=(x,p)=>new se(x).multiplyScalar(p),l=s.build,h=.45+l*.55,u=(x,p)=>x.map(m=>({...m,rx:m.rx*p,rz:m.rz*p})),d=new se(s.skin),f=x=>[de.hips,de.chest,Y.smoothstep(x.y,t+0,t+.22)];if(e.add(It(u([{y:-.178,rx:.2,rz:.16},{y:-.175,rx:.232,rz:.188},{y:-.1,rx:.216,rz:.174},{y:0,rx:.188,rz:.146,z:.004},{y:.12,rx:.17,rz:.126,z:.004},{y:.24,rx:.176,rz:.124,z:.006},{y:.33,rx:.18,rz:.124,z:.004},{y:.395,rx:.172,rz:.114},{y:.44,rx:.144,rz:.096},{y:.47,rx:.098,rz:.078},{y:.484,rx:.07,rz:.066}],l),26),{at:r,skin:f,group:Br.cloth,data:[1,0],uv:[0,.25,1,1]}),e.add(new rn(1,.17,7,22),{color:a("collar")?Ni:s.trim,skin:de.chest,data:[.5,0],at:ye(0,t+.482,.004,.068*l,.064,.066,Math.PI/2)}),a("collar"))for(const x of[-1,1])e.add(Ue([I(x*.012,t+.44,.098),I(x*.05,t+.47,.078),I(x*.072,t+.492,.02)],[.03,.03,.016],6,.35),{color:Ni,skin:de.chest,data:[.6,0]});if(a("hood")){e.add(Ue([I(-.12,t+.44,.055),I(-.125,t+.46,-.055),I(0,t+.43,-.15),I(.125,t+.46,-.055),I(.12,t+.44,.055)],[.03,.052,.072,.052,.03],8,.85),{color:14275524,skin:de.chest,data:[.8,0]});for(const x of[-1,1])e.add(Ue([I(x*.042,t+.44,.094),I(x*.048,t+.37,.13),I(x*.044,t+.3,.136)],.007,5),{color:Ni,skin:de.chest})}if(e.add(It([{y:.42,rx:.05,rz:.05},{y:.5,rx:.043,rz:.046,z:.003},{y:.58,rx:.045,rz:.048,z:.004}],12),{color:c(s.skin,.76),at:r,skin:x=>[de.chest,de.head,Y.smoothstep(x.y,t+.47,t+.55)]}),e.add(It(u([{y:-.165,rx:.13,rz:.112},{y:-.09,rx:.164,rz:.132},{y:.02,rx:.15,rz:.118}],l),20),{color:s.shorts,at:r,skin:de.hips,data:[1,0]}),a("jacket")){const m=t-.04;e.add(It([{y:-.5,rx:.215,rz:.05,z:-.17},{y:-.28,rx:.225,rz:.07,z:-.155},{y:-.05,rx:.2,rz:.085,z:-.105}],16),{color:(_,v)=>v.set(Math.sin(_.x*44)>.5?14207140:16181968),at:r,skin:de.hips,data:[1,0]}),e.add(new rn(1,.16,8,26),{color:16181968,skin:de.hips,data:[.8,0],at:ye(0,m,.002,.2*l,.164*l,.24,Math.PI/2)}),e.add(hs,{color:14207140,skin:de.hips,data:[.8,0],at:ye(.02,m,.182*l,.044,.038,.03)});for(const _ of[-1,1])e.add(Ue([I(.02,m,.182*l),I(.02+_*.06,m-.12,.205*l),I(.02+_*.09,m-.28,.195*l)],[.028,.04,.034],7,.6),{color:16181968,skin:de.hips,data:[.8,0]})}for(const x of[-1,1]){const[p,m,_,v,y]=x<0?[de.legL,de.shinL,de.footL,de.armL,de.foreL]:[de.legR,de.shinR,de.footR,de.armR,de.foreR],E=x*Lt.legX,S=t+Lt.legY,R=S+Lt.knee,A=R+Lt.ankle,b=ye(E,0,0),M=oe=>[de.hips,p,Y.smoothstep(-oe.y,-S-.03,-S+.12)],C=new se(s.shorts),U=c(s.shorts,.74),k=c(s.shorts,.52);e.add(It(u([{y:S+.03,rx:.058,rz:.086},{y:S-.06,rx:.074,rz:.104},{y:S-.17,rx:.094,rz:.122},{y:S-.285,rx:.124,rz:.144},{y:S-.289,rx:.131,rz:.151},{y:S-.345,rx:.133,rz:.153},{y:S-.348,rx:.1,rz:.118}],h),18),{at:b,skin:M,data:[1,0],color:(oe,Xe)=>{Xe.copy(C).lerp(U,Y.smoothstep(-(oe.x-E)*x,.01,.1)*.85),oe.y<S-.287&&Xe.copy(C).multiplyScalar(1.18)}}),e.add(Ue([I(E+x*.066,S-.035,.088),I(E+x*.1,S-.125,.056)],.0065,4),{color:k,skin:p});const B=oe=>[p,m,Y.smoothstep(-oe.y,-R-.06,-R+.06)],X=d.clone().lerp(new se(14704714),.2);e.add(It(u([{y:S-.16,rx:.062,rz:.07},{y:S-.3,rx:.055,rz:.062},{y:R+.06,rx:.047,rz:.052},{y:R+.01,rx:.05,rz:.06,z:.006},{y:R-.05,rx:.044,rz:.05,z:.002},{y:R-.14,rx:.05,rz:.058,z:-.011},{y:R-.25,rx:.043,rz:.05,z:-.008},{y:A+.09,rx:.034,rz:.039,z:-.003},{y:A+.02,rx:.034,rz:.039}],h),14),{at:b,skin:B,data:[1,0],color:(oe,Xe)=>{Xe.lerpColors(d,X,Math.exp(-((oe.y-R)**2)*420))}}),a("kneepads")&&e.add(It(u([{y:R-.082,rx:.052,rz:.06,z:.004},{y:R-.074,rx:.064,rz:.076,z:.008},{y:R+.074,rx:.068,rz:.08,z:.008},{y:R+.082,rx:.056,rz:.064,z:.004}],h),14),{at:b,skin:oe=>[p,m,Y.smoothstep(-oe.y,-R-.05,-R+.05)],data:[1,0],color:3818068});const V=a("oddsocks")&&x>0?.115:0;e.add(It([{y:A-.01,rx:.046,rz:.052},{y:A+.05,rx:.044,rz:.05},{y:A+.145+V,rx:.05,rz:.057,z:-.005},{y:A+.185+V,rx:.054,rz:.061,z:-.006},{y:A+.188+V,rx:.042,rz:.047,z:-.004}],14),{at:b,skin:oe=>[m,_,1-Y.smoothstep(oe.y,A-.01,A+.05)],group:Br.cloth,data:[1,0],uv:[.52,.01,.98,.24]});const J=(oe,Xe,Be)=>Qh(new Nt(1,20,14),D=>{const Ht=.076*(1-.24*Y.smoothstep(-D.z,0,1)),et=.108*(1-.42*Y.smoothstep(D.z,-.15,.9));D.set(D.x*Ht*oe,Y.clamp(-.03+D.y*et,Xe,Be),.065+D.z*.18*oe)}),H=ye(E,A,0),re=(...oe)=>H.clone().multiply(ye(...oe));e.add(J(1,-.064,.085),{at:H,skin:_,group:Br.boots,data:[1,0]}),e.add(J(1.07,ya.y,-.056),{at:H,skin:_,color:Ni,data:[1,0]}),e.add(J(1.085,-.08,-.072),{at:H,skin:_,color:15291180}),e.add(new rn(.049,.016,7,18),{at:re(0,.05,-.008,1,1.12,1,Math.PI/2),skin:_,color:Ni,data:[.6,0]}),e.add(hs,{color:Ni,skin:_,data:[.5,0],at:re(0,-.042,.205,.056,.03,.042)});for(let oe=0;oe<4;oe++)e.add(_a,{color:Ni,skin:_,at:re(0,.05-oe*.018,.066+oe*.026,.036,.0075,.0085,.42)});e.add(_a,{color:Ni,skin:_,at:re(x*.062,-.01,.02,.01,.026,.026)});const fe=x*Lt.armX,pe=o+Lt.armY,be=pe+Lt.elbow,ze=ye(fe,0,0),K=s.keeper||a("undershirt"),le=oe=>[v,y,Y.smoothstep(-oe.y,-be-.05,-be+.05)],Se=oe=>oe.y>be+.05?[de.chest,v,Y.clamp(.55+Y.smoothstep(-oe.y,-pe-.05,-pe+.07)*.45,0,1)]:le(oe);e.add(It(u(s.keeper?[{y:be-.195,rx:.038,rz:.041},{y:be-.05,rx:.045,rz:.048},{y:be+.02,rx:.049,rz:.052},{y:pe-.14,rx:.056,rz:.06},{y:pe-.03,rx:.06,rz:.068},{y:pe+.035,rx:.05,rz:.062,x:-x*.01},{y:pe+.066,rx:.024,rz:.038,x:-x*.026}]:[{y:pe-.212,rx:.06,rz:.064},{y:pe-.209,rx:.088,rz:.094},{y:pe-.12,rx:.076,rz:.082},{y:pe-.03,rx:.063,rz:.071},{y:pe+.035,rx:.051,rz:.063,x:-x*.01},{y:pe+.066,rx:.024,rz:.038,x:-x*.026}],h),16),{at:ze,skin:Se,group:Br.cloth,data:[1,0],uv:[.02,.01,.48,.24]});const ce=s.keeper?16446434:s.skin,Te=a("undershirt")&&!s.keeper?16248536:s.skin;e.add(It(u([{y:pe-.12,rx:.038,rz:.041},{y:be+.04,rx:.033,rz:.036},{y:be-.03,rx:.034,rz:.037},{y:be-.11,rx:.032,rz:.035},{y:be-.205,rx:.025,rz:.028},{y:be-.235,rx:.029,rz:.032}].map(oe=>K?{...oe,rx:oe.rx+.006,rz:oe.rz+.006}:oe),h),12),{color:Te,at:ze,skin:le,data:[1,0]});const Pe=s.keeper?1.5:1.14,te=be-.228;e.add(hs,{color:ce,skin:y,data:[1,0],at:ye(fe,te-.036*Pe,.004,.028*Pe,.046*Pe,.041*Pe)});for(let oe=0;oe<4;oe++){const Xe=(-.03+oe*.0205)*Pe,Be=[.046,.058,.06,.048][oe]*Pe;e.add(Ue([I(fe,te-.056*Pe,Xe),I(fe-x*.008*Pe,te-.058*Pe-Be*.55,Xe*1.06),I(fe-x*.026*Pe,te-.058*Pe-Be,Xe*1.02)],[.0135*Pe,.013*Pe,.0095*Pe],6),{color:s.keeper&&oe%2===0?15291180:ce,skin:y,data:[.7,0]})}e.add(Ue([I(fe-x*.01,te-.018*Pe,.034*Pe),I(fe-x*.02,te-.046*Pe,.06*Pe),I(fe-x*.026,te-.07*Pe,.064*Pe)],[.016*Pe,.0145*Pe,.01*Pe],6),{color:ce,skin:y,data:[.7,0]}),a("wristband")&&!s.keeper&&x===(s.seed%2?1:-1)&&e.add(It([{y:be-.206,rx:.036,rz:.039},{y:be-.152,rx:.04,rz:.043}],12),{color:s.trim,at:ze,skin:y,data:[.7,0]})}const g=ye(0,o+i+zp,.012);return J2(e,s,g),eb(e,s,g),tb(e,s,g),s.referee&&(e.add(Ue([I(-.06,t+.46,.066),I(-.04,t+.35,.134),I(0,t+.26,.138),I(.04,t+.35,.134),I(.06,t+.46,.066)],.006,5),{color:$2,skin:de.chest}),e.add(_a,{color:14727247,skin:de.chest,at:ye(0,t+.24,.142,.03,.02,.018)})),e.build(!0)}const ib=["#145951","#9d3f32","#87541d"],jc=new Map;function sb(s,e,t,n,i,r,o){const a=h=>{s.save(),s.beginPath(),s.ellipse(t+i/2,n+r/2,i/2,r/2,0,0,Math.PI*2),s.clip(),h(),s.restore()};a(()=>{s.fillStyle="#fff0cb",s.fillRect(t,n,i,r),s.fillStyle=ib[e],s.font=`900 ${r*.66}px sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(["T","O","★"][e],t+i/2,n+r*.54)});const c=ls("kitBadges");if(!c)return;let l=jc.get(c);if(!l){const h=new Image;h.crossOrigin="anonymous",h.src=c,l=h.decode().then(()=>h),jc.set(c,l)}l.then(h=>{const u=h.width/3;a(()=>s.drawImage(h,e*u,(h.height-u)/2,u,u,t,n,i,r)),o()}).catch(()=>jc.delete(c))}const Xs=512,ah=256,ki=192;function Hp(s,e){const n=s.image.getContext("2d"),i=(a,c=1)=>`#${new se(a).multiplyScalar(c).getHexString()}`,r=i(e.base),o=i(e.trim);if(n.globalAlpha=1,n.fillStyle=r,n.fillRect(0,0,Xs,ah),e.pattern==="referee"){n.fillStyle=i(e.dark);for(let a=8;a<Xs;a+=32)n.fillRect(a,0,15,ki);for(let a=0;a<256;a+=26)n.fillRect(a,ki,12,64);n.fillRect(256,ki,256,64)}else{const a=i(e.base,.8);if(e.pattern==="stripe"){n.fillStyle=o;for(const c of[70,86])n.fillRect(0,c,Xs,8)}else e.pattern==="keeper"&&(n.fillStyle=a,n.fillRect(0,64,Xs,30));e.pattern==="raglan"&&(n.fillStyle="#f7edd6",n.fillRect(0,ki,256,64)),n.fillStyle=e.pattern==="ringer"?o:a,n.fillRect(0,ki-9,Xs,4),n.fillRect(0,ah-(e.pattern==="ringer"?20:13),256,e.pattern==="ringer"?14:4),n.fillStyle="#fbf4e4",n.fillRect(256,ki,256,64),n.fillStyle=r,n.fillRect(256,ki+10,256,8),n.fillRect(256,ki+22,256,5)}for(const[a,c,l]of[[40,150,-.5],[214,152,.5],[70,84,-.9],[190,82,.9],[300,150,-.5],[468,152,.5],[330,80,-.9],[440,82,.9],[128,166,0],[384,168,0]]){n.save(),n.translate(a,c),n.rotate(l);const h=n.createLinearGradient(0,-9,0,9);h.addColorStop(0,"rgba(255,255,255,0)"),h.addColorStop(.35,"rgba(255,255,255,.13)"),h.addColorStop(.55,"rgba(10,20,40,.24)"),h.addColorStop(1,"rgba(10,20,40,0)"),n.fillStyle=h,n.beginPath(),n.ellipse(0,0,34,9,0,0,Math.PI*2),n.fill(),n.restore()}n.strokeStyle="rgba(18,28,48,.40)",n.lineCap="round";for(const a of[128,384])for(const c of[-1,1])for(const[l,h,u,d,f]of[[92,72,-26,16,3],[96,90,-18,16,2.4],[84,150,-30,-9,3],[78,164,-20,-3,2.2]])n.lineWidth=f,n.beginPath(),n.moveTo(a+c*l,h),n.quadraticCurveTo(a+c*(l+u*.5),h+d*.2,a+c*(l+u),h+d),n.stroke();if(e.number!==void 0){const a=String(e.number);((l,h,u)=>{n.save(),n.translate(l,h),n.scale(1.3,1),n.font=`900 ${u}px "Arial Black", Arial, sans-serif`,n.rotate(-.05),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=u*.17,n.strokeStyle=i(e.dark),n.fillStyle="#fff8e6",n.strokeText(a,0,0,u*1.5),n.fillText(a,0,0,u*1.5),n.restore()})(384,88,74)}e.badge!==void 0&&sb(n,e.badge,146,58,34,27,()=>{s.needsUpdate=!0}),s.needsUpdate=!0}function rb(s){const e=document.createElement("canvas");e.width=Xs,e.height=ah;const t=new Ei(e);return t.colorSpace=St,t.anisotropy=8,Hp(t,s),t}const eu=Vr,Gs=[{frame:0,lift:0,torso:.12,roll:0,twist:0,leftHip:-.16,rightHip:-.26,leftKnee:.42,rightKnee:.48,leftArmPitch:-.24,rightArmPitch:-.16,armSpread:.28},{frame:2,lift:-.08,torso:-.12,roll:.09,twist:.16,leftHip:-.65,rightHip:-.17,leftKnee:.86,rightKnee:.53,leftArmPitch:-.72,rightArmPitch:.21,armSpread:.48},{frame:4,lift:.34,torso:-.86,roll:.13,twist:.12,leftHip:-1.31,rightHip:.38,leftKnee:.52,rightKnee:1.28,leftArmPitch:-.53,rightArmPitch:.32,armSpread:.89},{frame:6,lift:.71,torso:-1.48,roll:.07,twist:.07,leftHip:-.69,rightHip:-.43,leftKnee:1.03,rightKnee:.93,leftArmPitch:-.4,rightArmPitch:.47,armSpread:1.12},{frame:eu,lift:.9,torso:-1.87,roll:-.08,twist:-.06,leftHip:.3,rightHip:-.27,leftKnee:1.67,rightKnee:.06,leftArmPitch:-.4,rightArmPitch:.48,armSpread:1.27},{frame:9,lift:.93,torso:-1.92,roll:-.1,twist:-.08,leftHip:.38,rightHip:-.3,leftKnee:1.6,rightKnee:.08,leftArmPitch:-.35,rightArmPitch:.52,armSpread:1.26},{frame:11,lift:.92,torso:-1.99,roll:-.14,twist:-.16,leftHip:.28,rightHip:-.84,leftKnee:1.17,rightKnee:.54,leftArmPitch:-.04,rightArmPitch:.6,armSpread:1.1},{frame:15,lift:.62,torso:-1.56,roll:-.21,twist:-.19,leftHip:-.31,rightHip:-.55,leftKnee:1.03,rightKnee:1.33,leftArmPitch:.26,rightArmPitch:.43,armSpread:.95},{frame:18,lift:.23,torso:-.91,roll:-.17,twist:-.125,leftHip:-.13,rightHip:-.81,leftKnee:.64,rightKnee:1.36,leftArmPitch:.2,rightArmPitch:-.37,armSpread:.83},{frame:20,lift:-.12,torso:-.39,roll:-.09,twist:-.05,leftHip:-.26,rightHip:-.65,leftKnee:.66,rightKnee:1.18,leftArmPitch:-.29,rightArmPitch:-.65,armSpread:.66},{frame:22,lift:-.17,torso:-.21,roll:-.04,twist:-.03,leftHip:-.3,rightHip:-.33,leftKnee:.69,rightKnee:.72,leftArmPitch:-.38,rightArmPitch:-.45,armSpread:.46},{frame:Ta,lift:0,torso:0,roll:0,twist:0,leftHip:0,rightHip:0,leftKnee:0,rightKnee:0,leftArmPitch:0,rightArmPitch:0,armSpread:.13}];function ob(s){const e=Gs.findIndex(r=>r.frame>=s);if(e<1)return e===0?Gs[0]:Gs[Gs.length-1];const t=Gs[e-1],n=Gs[e],i=n.frame===eu?Y.inverseLerp(t.frame,n.frame,s)**1.65:Y.smoothstep(s,t.frame,n.frame);return{frame:s,lift:Y.lerp(t.lift,n.lift,i),torso:Y.lerp(t.torso,n.torso,i),roll:Y.lerp(t.roll,n.roll,i),twist:Y.lerp(t.twist,n.twist,i),leftHip:Y.lerp(t.leftHip,n.leftHip,i),rightHip:Y.lerp(t.rightHip,n.rightHip,i),leftKnee:Y.lerp(t.leftKnee,n.leftKnee,i),rightKnee:Y.lerp(t.rightKnee,n.rightKnee,i),leftArmPitch:Y.lerp(t.leftArmPitch,n.leftArmPitch,i),rightArmPitch:Y.lerp(t.rightArmPitch,n.rightArmPitch,i),armSpread:Y.lerp(t.armSpread,n.armSpread,i)}}let Na="classic-kit";const ch=new Set;function Gp(s){Na=s;for(const e of ch)e.applyCosmetic()}function ab(s){return Na==="champion-kit"?[16104779,7219527][s]:Na==="neon-boots"?[2603174,16740156][s]:Up[s].jersey}const cb=()=>Xn({vertexColors:!0}),Vs=new P;class lf{constructor(e,t=e.id+1,n=!1){N(this,"root",new Tt);N(this,"body",new Tt);N(this,"bones",[]);N(this,"skeleton");N(this,"mesh");N(this,"design");N(this,"jersey");N(this,"boots",Xn({}));N(this,"bootTone");N(this,"phase",0);N(this,"idlePhase",0);N(this,"runWeight",0);N(this,"reach",0);N(this,"headYaw",0);N(this,"headPitch",0);N(this,"tailAngle",0);N(this,"tailSpeed",0);N(this,"hairSwing",1);N(this,"soleTransform",new Oe);N(this,"model");N(this,"facingReady",!1);N(this,"keeper");N(this,"team");N(this,"mood");N(this,"stance");N(this,"outline");const i=Up[e.team];this.keeper=e.keeper&&!n,this.mood=e.id%3,this.phase=e.id*2.4,this.idlePhase=e.id*1.8;const r=Jh(e.team,Math.max(0,t-1));this.bootTone=n?Nr.ink:r.shoe,this.team=n||e.keeper?void 0:e.team,this.design=n?{base:Nr.jersey,trim:Nr.ink,dark:Nr.ink,pattern:"referee"}:e.keeper?{base:V2,trim:16773314,dark:i.shorts,number:t,pattern:"keeper",badge:2}:{base:i.jersey,trim:i.trim,dark:i.shorts,number:t,pattern:r.tee,badge:e.team},this.jersey=rb(this.design);const o=n?{skin:14393456,hair:3812147,iris:4861738,mood:"calm",style:"crop",shorts:Nr.ink,trim:16117211,seed:e.id,height:1.12,build:1.12,extras:[],keeper:!1,referee:n}:{...r,seed:e.id,keeper:this.keeper,referee:n},a=nb(o),{skin:c,hair:l,iris:h,mood:u}=o,d=Xn({map:W2({skin:c,hair:l,iris:h,mood:u,lashes:!n&&!!r.lashes,freckles:!n&&r.extras.includes("freckles"),plaster:!n&&r.extras.includes("plaster")})});this.stance=r.stance,this.hairSwing=r.style==="ponytail"?1:.42,this.root.scale.setScalar(o.height),this.buildSkeleton(),this.skeleton=new Va(this.bones);const f=Xn({map:this.jersey});this.mesh=new jl(a,[cb(),f,this.boots,d]);const g=new jl(a,Array(4).fill(qh));for(const x of[this.mesh,g])x.boundingSphere=new Kn(new P(0,1.1,0),1.9),this.body.add(x);this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.body.add(this.bones[de.hips]),this.root.add(this.body),this.root.updateMatrixWorld(!0),this.skeleton.calculateInverses(),this.mesh.bind(this.skeleton,new Oe),g.bind(this.skeleton,new Oe),this.outline=g,ch.add(this),this.applyCosmetic()}buildSkeleton(){const e=(t,n,i,r,o=0)=>{const a=new Lh;a.position.set(i,r,o),this.bones[t]=a,n!==void 0&&this.bones[n].add(a)};e(de.hips,void 0,0,Lt.hips),e(de.chest,de.hips,0,Lt.chest),e(de.head,de.chest,0,Lt.neck),e(de.tail,de.head,0,Lt.tailY,Lt.tailZ);for(const[t,n,i,r,o,a]of[[-1,de.legL,de.shinL,de.footL,de.armL,de.foreL],[1,de.legR,de.shinR,de.footR,de.armR,de.foreR]])e(n,de.hips,t*Lt.legX,Lt.legY),e(i,n,0,Lt.knee),e(r,i,0,Lt.ankle),e(o,de.chest,t*Lt.armX,Lt.armY),e(a,o,0,Lt.elbow)}applyCosmetic(){if(this.team!==void 0){const e=ab(this.team);e!==this.design.base&&(this.design.base=e,Hp(this.jersey,this.design))}this.design.pattern!=="referee"?this.boots.color.setHex(Na==="neon-boots"?10288965:this.bootTone):this.boots.color.setHex(this.bootTone)}dispose(){ch.delete(this),this.skeleton.dispose()}setModel(e){this.model=e,this.body.add(e),this.mesh.visible=this.outline.visible=!1}groundHeight(e,t,n){const i=[this.bones[de.hips],this.bones[e],this.bones[t],this.bones[n]];this.soleTransform.identity();for(const a of i)a.updateMatrix(),this.soleTransform.multiply(a.matrix);const r=this.soleTransform.elements,o=r[13]+ya.y*r[5];return Math.min(o+ya.heel*r[9],o+ya.toe*r[9])}lowestSole(){return Math.min(this.groundHeight(de.legL,de.shinL,de.footL),this.groundHeight(de.legR,de.shinR,de.footR))}lookAt(e,t,n,i){let r=0,o=0;if(t&&i>0){Vs.set(t.x-e.x,t.y-1.7,t.z-e.z);const a=Math.hypot(Vs.x,Vs.z);if(a>.25){const c=Math.atan2(Vs.x,Vs.z)-this.root.rotation.y;r=Y.clamp(Math.atan2(Math.sin(c),Math.cos(c)),-1.05,1.05),o=Y.clamp(-Math.atan2(Vs.y,a),-.75,.42)}}this.headYaw=Y.damp(this.headYaw,r*i,9,n),this.headPitch=Y.damp(this.headPitch,o*i,9,n),this.bones[de.head].rotation.set(this.headPitch-this.bones[de.hips].rotation.x*i*.6,this.headYaw,0,"YXZ")}swingTail(e,t,n){const i=Math.min(n,.04),r=(e*.085+t)*this.hairSwing;this.tailSpeed+=((r-this.tailAngle)*120-this.tailSpeed*11)*i,this.tailAngle=Y.clamp(this.tailAngle+this.tailSpeed*i,-.7,1.6),this.bones[de.tail].rotation.set(this.tailAngle,0,Math.sin(this.phase)*.22*this.runWeight)}update(e,t,n=!1,i,r=!1){const o=Math.hypot(e.vx,e.vz);this.phase=(this.phase+t*o*2.16)%(Math.PI*2),this.idlePhase=(this.idlePhase+t*2.35)%(Math.PI*2);const a=Y.smoothstep(o,.18,7);this.runWeight+=(a-this.runWeight)*(1-Math.exp(-t*12)),this.root.position.set(e.x,0,e.z);const c=Math.PI/2-e.facing,l=Math.atan2(Math.sin(c-this.root.rotation.y),Math.cos(c-this.root.rotation.y));this.root.rotation.y=this.facingReady&&!n?this.root.rotation.y+l*(1-Math.exp(-t*19)):c,this.facingReady=!0;const h=this.bones,u=h[de.hips],d=h[de.chest],f=h[de.legL],g=h[de.shinL],x=h[de.footL],p=h[de.armL],m=h[de.foreL],_=h[de.legR],v=h[de.shinR],y=h[de.footR],E=h[de.armR],S=h[de.foreR];if(e.move==="bicycle"){const te=ob(n?eu:Ta-e.animation);u.rotation.set(te.torso,te.twist,te.roll);const oe=Y.smoothstep(te.frame,2,6)*(1-Y.smoothstep(te.frame,17,22));d.rotation.set(.16*oe,-te.twist*.5,0),x.rotation.x=.34*oe,y.rotation.x=.52*oe,this.lookAt(e,void 0,t,0),h[de.head].rotation.x=-.42*oe,this.swingTail(1,oe*1.1,t),f.rotation.x=te.leftHip,_.rotation.x=te.rightHip,g.rotation.x=te.leftKnee,v.rotation.x=te.rightKnee,p.rotation.set(te.leftArmPitch,0,-te.armSpread),E.rotation.set(te.rightArmPitch,0,te.armSpread),m.rotation.x=-.47,S.rotation.x=-.32;const Xe=1-Y.smoothstep(te.frame,0,3),Be=Y.smoothstep(te.frame,18,22),D=Math.max(Xe,Be),Ht=te.lift+oe*(1/this.root.scale.y-1)*2;this.body.position.y=Ht,!this.model&&D>0&&(this.body.position.y=Y.lerp(Ht,.015-this.lowestSole(),D)),this.model&&(this.model.rotation.x=te.torso);return}const R=this.runWeight,A=1-R,b=Math.sin(this.phase),M=Math.cos(this.phase),C=Math.sin(this.idlePhase);let U=Math.max(0,Math.abs(M)-.8)*R*.21,k=R*(.13+.09*Y.smoothstep(o,6.6,10))+A*.025,B=b*R*.067,X=Y.clamp(l*.24,-.15,.15)*R+C*A*.023;const V=b*R*.86,J=.19+C*.021;let H=V-A*J*.5,re=-V-A*J*.55,fe=Math.max(0,-M)*R*1.18+A*J,pe=Math.max(0,M)*R*1.18+A*J,be=-V*.78+C*A*.042,ze=V*.78-.06-C*A*.038,K=.17,le=.035,Se=0,ce=-.34-R*.45+V*.17,Te=-.4-R*.45-V*.17;if(e.move==="kick"){const te=n?0:16-e.animation,oe=Y.smoothstep(te,0,5),Xe=Y.smoothstep(te,5,10),Be=Y.smoothstep(te,10,16),D=(Ht,et)=>Y.lerp(et,Ht,Be);k=D(k,-.14+.17*Xe),B=D(B,-.19+.28*oe),X=D(X,.15),H=D(H,-.16),fe=D(fe,.32),re=D(re,-.56-.52*oe+.72*Xe),pe=D(pe,.18-.1*oe+.76*Xe),be=D(be,-.54-.22*oe),ze=D(ze,.44-.3*Xe),K=D(K,.45),ce=D(ce,-.71),Te=D(Te,-.53),U*=Be}else if(e.move==="throw"){const te=Y.smoothstep(16-e.animation,0,16);k=.2*(1-te),be=Y.lerp(-2.78,be,te),ze=Y.lerp(-2.78,ze,te),K=.18,U=0}else if(e.move==="celebrate"){const te=Math.sin(this.idlePhase*3);this.mood===0?(U=Math.abs(te)*.4,be=ze=-2.75,K=.42,ce=Te=-.18,fe=pe=.25+Math.abs(te)*.55,H=re=-.1-Math.abs(te)*.25):this.mood===1?(K=1.42,be=ze=-.12,ce=Te=-.08,X=te*.26,k=.16):(U=Math.max(0,te)*.22,ze=-2.35+te*.35,Te=-1.15-te*.55,be=.18,ce=-1.35,K=.24,re=-.55-Math.max(0,te)*.55,pe=.75+Math.max(0,te)*.75,k=-.06)}else if(r){const te=C*.03,oe=this.mood%2?1:-1;X=.075*oe,H=oe>0?-.02:-.16,re=oe>0?-.16:-.02,fe=oe>0?.04:.34,pe=oe>0?.34:.04,le=.085,this.stance==="hips"?(be=ze=.24,K=.74,ce=Te=-.42,Se=1.35):this.stance==="wave"?(ze=-2.2,Te=-.7+Math.sin(this.idlePhase*3)*.28,be=.16,ce=-.3,K=.34):this.stance==="crossed"?(be=-.62+te,ze=-.5+te,ce=-1.45,Te=-1.45,K=.06,Se=1.18):this.stance==="fist"?(ze=-1.05,Te=-1.75+te*2,be=.24,ce=-.72,K=.26):(be=.1,ce=-.62,ze=-.06+te,Te=-.22,K=.3,Se=.55),k=-.02}else if(this.keeper){const te=i&&i.owner===null&&Math.hypot(i.vx,i.vz)>6&&Math.hypot(i.x-e.x,i.z-e.z)<7;this.reach=Y.damp(this.reach,te?1:0,te?16:5,t);const oe=A*.8+.2,Xe=i?Y.clamp((i.y-.4)/1.6,0,1):0;k+=oe*(.22+.1*this.reach*(1-Xe)),H-=oe*.52,re-=oe*.52,fe+=oe*.78,pe+=oe*.78;const Be=Y.lerp(-.62,Y.lerp(-.95,-2.65,Xe),this.reach);be=Y.lerp(be,Be,oe),ze=Y.lerp(ze,Be,oe),K=.34+.24*this.reach,ce=Y.lerp(ce,-.72*(1-this.reach*.8),oe),Te=Y.lerp(Te,-.72*(1-this.reach*.8),oe),le=oe*.17}f.rotation.set(H,0,-le),_.rotation.set(re,0,le),g.rotation.x=fe,v.rotation.x=pe,p.rotation.set(be,0,-K),E.rotation.set(ze,0,K),m.rotation.set(ce,0,Se),S.rotation.set(Te,0,-Se),u.rotation.set(k,B,X),d.rotation.set(R*.06+C*A*.022,-B*2.3,-X*.55);const Pe=(te,oe)=>Y.clamp(-(k+te+oe)*.82,-.75,.62);x.rotation.x=Pe(H,fe),y.rotation.x=e.move==="kick"?Y.lerp(.55,Pe(re,pe),Y.smoothstep(16-e.animation,6,16)):Pe(re,pe),this.lookAt(e,i,t,r||e.move==="celebrate"?0:.9),this.swingTail(o,U*1.5,t),this.body.position.y=this.model?U:.015+U-this.lowestSole(),this.model&&(this.model.rotation.x=k)}}const lb=new se(2503502),hb=new se(11189751),ub=new se(3161943),ns={park:{sky:4169682,haze:16766354,sun:16763776,skyLight:11062246,ground:8362565,power:3.9,azimuth:-21,height:16,setback:6},street:{sky:4625868,haze:16763780,sun:16762492,skyLight:11847914,ground:11108958,power:3.7,azimuth:-21,height:16,setback:8},waterfront:{sky:5937352,haze:16758903,sun:16760440,skyLight:14862532,ground:9083506,power:3.7,azimuth:-17,height:14,setback:8}},Yc=matchMedia("(pointer: coarse)").matches||(navigator.hardwareConcurrency??8)<=4;function hf(s,e,t){const n=document.createElement("canvas");n.width=s,n.height=e;const i=n.getContext("2d");i&&t(i);const r=new Ei(n);return r.colorSpace=St,r.anisotropy=4,r}function $c(s,e){const t=new Tt,n=hf(256,256,h=>{h.lineWidth=40,h.strokeStyle="#14202b",h.beginPath(),h.arc(128,128,100,0,6.3),h.stroke(),h.fillStyle=e;for(let u=0;u<14;u++)h.save(),h.translate(128,128),h.rotate(u*Math.PI/7),h.beginPath(),h.moveTo(88,-17),h.lineTo(112,-13),h.lineTo(113,14),h.lineTo(87,17),h.fill(),h.restore()}),i=new tt(new dn(2,2),new Ut({map:n,transparent:!0,depthWrite:!1,toneMapped:!1}));i.rotation.x=-Math.PI/2,i.position.y=.05,i.renderOrder=2,t.add(i);const r=hf(128,104,h=>{h.lineWidth=15,h.lineJoin="round",h.fillStyle=e,h.strokeStyle="#14202b",h.beginPath(),h.moveTo(18,16),h.lineTo(110,14),h.lineTo(65,90),h.closePath(),h.stroke(),h.fill()}),o=new ip(new tp({map:r,depthTest:!1,toneMapped:!1}));o.center.set(.5,.05),o.scale.set(.62,.5,1),o.renderOrder=8,t.add(o),t.visible=!1;const a=document.createElement("div");a.className="edge-player",a.style.setProperty("--marker-color",e),a.hidden=!0;const c=document.createElement("span");c.textContent=s;const l=document.createElement("span");return l.className="edge-arrow",l.textContent="➤",a.append(c,l),{group:t,pointer:o,edge:a,arrow:l,halo:i}}function Zc(s,e){s.group.visible=!!e,e&&(s.group.position.set(e.x,0,e.z),s.halo.rotation.z-=.012,s.pointer.position.y=e.move==="bicycle"?3.4:2.7)}function uf(s,e,t){if(s.edge.hidden=!0,!s.group.visible)return;t.copy(s.group.position),t.y=.95,t.applyMatrix4(e.matrixWorldInverse);const n=t.z>0;if(t.applyMatrix4(e.projectionMatrix),!n&&Math.abs(t.x)<1&&Math.abs(t.y)<1)return;const i=n?-1:1;let r=(Number.isFinite(t.x)?t.x:Math.sign(t.x)||0)*i,o=(Number.isFinite(t.y)?-t.y:-Math.sign(t.y)||0)*i;Math.abs(r)+Math.abs(o)<.001&&(o=-1);const a=Math.max(Math.abs(r),Math.abs(o));r/=a,o/=a,s.edge.style.left=50+r*50+"%",s.edge.style.top=50+o*50+"%",s.arrow.style.rotate=Math.atan2(o,r)+"rad",s.edge.hidden=!1}function Jc(s){const e=new Set,t=new Set;s.traverse(n=>{if(n instanceof Wn&&n.dispose(),n instanceof tt||n instanceof Xa){t.add(n.geometry);for(const i of Array.isArray(n.material)?n.material:[n.material])e.add(i);n.customDepthMaterial&&e.add(n.customDepthMaterial)}else n instanceof ip&&e.add(n.material)});for(const n of t)n.dispose();for(const n of e)n===IM||n===qh||("map"in n&&n.map instanceof Bt&&n.map.dispose(),n.dispose())}class db{constructor(e){N(this,"world",new $m);N(this,"weather",new RM);N(this,"referee");N(this,"previousRestart",!1);N(this,"replaying",!1);N(this,"official",{id:24,team:1,keeper:!1,x:0,z:-5,vx:0,vz:0,facing:0,ack:0,held:0,cooldown:0,move:"run",animation:0});N(this,"sky",a2());N(this,"scenery");N(this,"goals",[]);N(this,"flight",new XM);N(this,"board",new jM);N(this,"grass");N(this,"excitement",0);N(this,"previousPause",0);N(this,"previousRound",0);N(this,"slowTime",0);N(this,"frames",0);N(this,"stage");N(this,"pitch",new Tt);N(this,"players",new Tt);N(this,"rigs",[]);N(this,"format");N(this,"renderer");N(this,"camera",new G2);N(this,"ambient",new qg(16771010,4745048,2.05));N(this,"sun",new Ql(16769705,2.35));N(this,"fill",new Ql(12703487,.18));N(this,"floodlights",Array.from({length:4},()=>new Mp(16766362,0,28,Math.PI*.28,.76,1.55)));N(this,"venue","park");N(this,"daylight",new se(ns.park.sun));N(this,"skylight",new se(ns.park.skyLight));N(this,"bounce",new se(ns.park.ground));N(this,"duskSkylight",new se(7571382));N(this,"night",!1);N(this,"dusk",0);N(this,"observer");N(this,"audio",new H2);N(this,"fx",new DM);N(this,"ball",new Tt);N(this,"ballModel",GM());N(this,"ballSkin",this.ballModel.group);N(this,"shadow");N(this,"primary",$c("P1","#ffd92e"));N(this,"secondary",$c("P2","#ff8fc0"));N(this,"receiving",$c("⇢","#8ff0dd"));N(this,"markerOverlay",document.createElement("div"));N(this,"markerProjection",new P);N(this,"secondPlayer",null);N(this,"loader",new q_);N(this,"cachedModels",new Map);N(this,"lastTick",-1);N(this,"lastEvent",0);N(this,"alive",!0);N(this,"size",new ue);this.world.add(this.weather.group),this.renderer=new X_({antialias:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Pf,this.renderer.outputColorSpace=St,this.renderer.toneMapping=Lf,this.renderer.toneMappingExposure=1.18,this.renderer.domElement.className="game-canvas",this.renderer.domElement.setAttribute("aria-label","myKicks 3D pitch"),this.markerOverlay.className="player-marker-overlay",this.markerOverlay.setAttribute("aria-hidden","true"),this.markerOverlay.append(this.primary.edge,this.secondary.edge),e.append(this.renderer.domElement,this.markerOverlay),this.world.background=new se(ns.park.haze),this.world.fog=new Ph(ns.park.haze,34,118),this.sun.position.set(-16,27,12),this.sun.castShadow=!0,this.sun.shadow.mapSize.setScalar(Yc?1024:2048),Object.assign(this.sun.shadow.camera,{left:-20,right:20,top:18,bottom:-18,near:.1,far:80}),this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.03,this.fill.position.set(15,18,-7),this.ball.add(this.ballSkin),this.ball.scale.setScalar(.6),this.shadow=new tt(new ja(.47,18),new Ut({color:1586733,transparent:!0,opacity:.48,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})),this.shadow.rotation.x=-Math.PI/2,this.world.add(this.sky,this.pitch,this.players,this.board.group,this.ball,this.shadow,this.primary.group,this.secondary.group,this.receiving.group,this.ambient,this.sun,this.sun.target,this.fill,this.fx.group);for(const i of this.floodlights)this.world.add(i,i.target);const t=()=>{const i=e.clientWidth,r=e.clientHeight;!i||!r||(this.size.set(i,r),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),this.renderer.setSize(i,r,!1),this.camera.resize(i,r))};this.observer=new ResizeObserver(t),this.observer.observe(e),t();const n=ls("ball");n&&this.model(n).then(i=>{this.alive&&(this.ballSkin.visible=!1,this.ball.add(qd(i)))}).catch(()=>{})}setCamera(e){this.camera.mode=e}setNight(e){this.night=e}setBallStyle(e){this.ballModel.material.color.setHex(e==="sunset-ball"?16754786:16777215)}setTrailStyle(e){this.fx.setTrailStyle(e)}setWeather(e){this.weather.mode=e}setFormationBoard(e){this.board.mode=e}setSecondPlayer(e){this.secondPlayer=e}setVenue(e){if(this.venue===e)return;this.venue=e;const t=ns[e];this.sky.material.uniforms.zenithDay.value.set(t.sky),this.sky.material.uniforms.hazeDay.value.set(t.haze),this.daylight.set(t.sun),this.skylight.set(t.skyLight),this.bounce.set(t.ground),this.format&&this.rebuildPitch(zt[this.format])}unlockAudio(){this.audio.samples.music=ls("music"),this.audio.unlock()}setMuted(e){this.audio.setMuted(e)}setMusic(e){this.audio.setMusic(e)}model(e){const t=this.cachedModels.get(e)??this.loader.loadAsync(e).then(n=>n.scene);return this.cachedModels.set(e,t),t}rebuildPitch(e){Jc(this.pitch),this.pitch.clear(),this.floodlights.forEach((r,o)=>{const a=e.length*(o%2?.37:-.42),c=(e.width/2+3.98)*(o<2?-1:1);r.position.set(a,6.57,c),r.target.position.set(a*.75,0,c*.24)}),this.scenery=F2(this.pitch,e,this.venue,!Yc);const t=JM(e,this.venue);t.color.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());const n=e2(t,this.venue);this.pitch.add(n),this.grass=void 0;const i=ls("ground");i?new _p().load(i,r=>{var o;if(!this.alive||n.parent!==this.pitch){r.dispose();return}r.colorSpace=St,(o=n.material.map)==null||o.dispose(),n.material.map=r},void 0,()=>{}):this.venue!=="street"&&(this.grass=t2(t,Yc?9e3:3e4),this.pitch.add(this.grass)),this.goals=[-1,1].map(r=>new WM(e,r));for(const r of this.goals)this.pitch.add(r.group)}adapt(e){var n;if(document.hidden||e>.09||(this.slowTime=Y.lerp(this.slowTime,e,.03),++this.frames<150||this.slowTime<.0245))return;this.frames=0;const t=(n=this.grass)==null?void 0:n.geometry;t&&t.instanceCount>5e3?t.instanceCount=Math.round(t.instanceCount/2):this.renderer.getPixelRatio()>.85&&(this.renderer.setPixelRatio(Math.max(.8,this.renderer.getPixelRatio()*.8)),this.renderer.setSize(this.size.x,this.size.y,!1))}lineup(e){var i;((i=this.stage)==null?void 0:i.format)!==e.format&&(this.stage=structuredClone(e));const t=this.stage,n=zt[e.format].count;for(const r of t.players){if(r.team!==0)continue;const o=YM(r.id,n);Object.assign(r,{x:o.x,z:2+o.z,facing:Math.PI/2,vx:0,vz:0,move:"run",animation:0})}return Object.assign(t.ball,{x:.42,y:.33,z:2.75,owner:0,vx:0,vy:0,vz:0}),t}rebuild(e){for(const n of[...this.rigs,...this.referee?[this.referee]:[]])n.dispose();Jc(this.players),this.players.clear(),this.board.rebuild(e),this.format=e.format;const t=zt[e.format];this.rebuildPitch(t),this.rigs=e.players.map(n=>{const i=new lf(n,n.id%t.count+1);this.players.add(i.root);const r=ls(n.team===0?"playerTeal":"playerOrange");return r&&this.model(r).then(o=>{this.alive&&this.rigs[n.id]===i&&i.setModel(qd(o))}).catch(()=>{}),i}),this.referee=t.count>=5?new lf(this.official,0,!0):void 0,this.referee&&this.players.add(this.referee.root),this.board.show()}reset(){this.lastTick=-1,this.lastEvent=0,this.camera.reset(),this.fx.clear(),this.board.show(),this.previousPause=0,this.excitement=0,this.previousRestart=!1,this.replaying=!1}render(e,t,n,i=!1,r){var E,S,R,A;const o=r!==void 0;if(!this.size.x)return;this.format!==e.format&&(this.rebuild(e),this.reset()),o!==this.replaying&&(this.camera.reset(),this.fx.clear(),this.replaying=o),o||(e.tick<this.lastTick&&this.reset(),this.lastTick=e.tick),i&&(e=this.lineup(e)),this.adapt(n);const a=r?n*r.rate:n;this.scenery&&(this.scenery.nearSide.visible=o);const{ball:c,event:l}=e;(!o&&e.round!==this.previousRound||!o&&this.previousPause>0&&!e.pause&&(l==null?void 0:l.kind)==="goal")&&this.board.show(),o||(this.previousRound=e.round,this.previousPause=e.pause);const h=!o&&l&&l.id>this.lastEvent,u=h?l.actor:void 0,d=h&&l.point?{...c,...l.point}:c;h&&(this.lastEvent=l.id,this.fx.impact(l.kind,d),this.audio.samples[l.kind]=ls(l.kind),this.audio.play(l.kind),(l.kind==="bicycle"||l.kind==="goal"||l.kind==="shot")&&this.camera.accent()),h&&(this.excitement=Math.max(this.excitement,{goal:1.25,bicycle:.95,save:.7,shot:.62}[l.kind]??0)),(l==null?void 0:l.kind)==="goal"&&e.pause>0&&(this.excitement=Math.max(this.excitement,.95)),this.excitement=Math.max(0,this.excitement-n*.34);const f=this.flight.apply(e,d,n,r==null?void 0:r.after);for(const b of this.goals)b.update(f,a);if(this.fx.update(d,n),!this.fx.hitstop||u!==void 0||e.tick<2){this.ball.position.set(f.x,Y.lerp(.2,f.y,Y.smoothstep(f.y,.33,.75)),f.z),this.ball.rotation.x+=c.vz*a*2.6,this.ball.rotation.z-=c.vx*a*2.6,this.shadow.scale.setScalar(.55+Math.min(1.6,f.y*.24)),this.shadow.position.set(f.x,.034,f.z);for(const C of e.players)this.rigs[C.id].update(C,a,C.id===u,d,i&&C.team===0);Zc(this.primary,i||o?void 0:e.players[t]),Zc(this.secondary,i||o||this.secondPlayer===null?void 0:e.players[this.secondPlayer]);const b=(l==null?void 0:l.receiver)===void 0?void 0:e.players[l.receiver],M=!i&&!o&&!e.pause&&c.owner===null&&(b==null?void 0:b.team)===((E=e.players[t])==null?void 0:E.team)&&(b==null?void 0:b.id)!==t&&(b==null?void 0:b.id)!==this.secondPlayer&&l&&e.tick-l.id<65;Zc(this.receiving,M?b:void 0)}this.board.update(e,n,!o&&!i),r?this.camera.updateReplay(e,r):this.camera.update(e,t,n,this.fx.shake,i),this.camera.lens.updateMatrixWorld(),uf(this.primary,this.camera.lens,this.markerProjection),uf(this.secondary,this.camera.lens,this.markerProjection),this.dusk=Y.lerp(this.dusk,Number(this.night),1-Math.exp(-n*2.1)),this.sky.position.copy(this.camera.lens.position),this.world.background.lerpColors(this.sky.material.uniforms.hazeDay.value,lb,this.dusk),this.world.fog.color.copy(this.world.background);const g=ns[this.venue];this.sun.color.lerpColors(this.daylight,hb,this.dusk),this.sun.intensity=Y.lerp(g.power*(1-ut.uWet.value*.45-ut.uSnow.value*.25),.36,this.dusk),this.ambient.color.lerpColors(this.skylight,this.duskSkylight,this.dusk),this.ambient.groundColor.lerpColors(this.bounce,ub,this.dusk),this.ambient.intensity=Y.lerp(1.28,1.35,this.dusk)*(1-ut.uWet.value*.12),this.fill.intensity=Y.lerp(.24,.71,this.dusk),this.floodlights.forEach((b,M)=>{const C=M===0||M===3;b.intensity=Y.lerp(0,C?170:140,this.dusk)}),(S=this.scenery)==null||S.setDusk(this.dusk),(R=this.scenery)==null||R.life.update(a,c.x,c.z,Math.min(1.25,this.excitement)),this.audio.update(n,{venue:this.venue,excitement:this.excitement,dusk:this.dusk,rain:ut.uWet.value,lobby:i,replay:o,traffic:a>0?(A=this.scenery)==null?void 0:A.life.traffic(this.camera.focus.x):void 0});const x=(b,M)=>Y.damp(b,Number(M),1.4,n);ut.uTime.value+=n,ut.uDusk.value=this.dusk,ut.uSnow.value=x(ut.uSnow.value,this.weather.mode==="snow"),ut.uWet.value=x(ut.uWet.value,this.weather.mode==="rain");const p=this.camera.focus;ut.uCenter.value.set(p.x,p.z-(i?2:5));const m=ut.uPushers.value,_=[...e.players].sort((b,M)=>Math.hypot(b.x-p.x,b.z-p.z)-Math.hypot(M.x-p.x,M.z-p.z));m[0].set(f.x,f.y<.8?.42:.01,f.z);for(let b=1;b<m.length;b++){const M=_[b-1];M?m[b].set(M.x,.4,M.z):m[b].set(999,.01,999)}Yr.uTime.value=ut.uTime.value,Yr.uExcite.value=Y.damp(Yr.uExcite.value,Math.min(1,this.excitement),7,n);const v=Math.round(c.x*4)/4,y=Math.round((c.z-3)*4)/4;if(this.sun.target.position.set(v,0,y),this.sun.position.set(v+g.azimuth,g.height,y+g.setback),this.weather.update(n,c.x,c.z),e.restart&&!this.previousRestart&&this.audio.whistle(),this.previousRestart=!!e.restart,this.referee){const b=this.official,M=zt[e.format];this.referee.root.visible=!i;const C=Y.clamp(c.x-3,-M.length*.43,M.length*.43),U=Y.clamp(c.z-5.8,-M.width*.42,M.width*.42);b.vx=Y.clamp((C-b.x)*2,-5,5),b.vz=Y.clamp((U-b.z)*2,-5,5),b.x+=b.vx*n,b.z+=b.vz*n,b.facing=Math.atan2(c.z-b.z,c.x-b.x),this.referee.update(b,a,!1,c)}this.renderer.render(this.world,this.camera.lens)}screenPoint(e){var i;const t=(i=this.rigs[e])==null?void 0:i.root;if(!t)return;const n=this.markerProjection.copy(t.position);return n.y=2.25,n.project(this.camera.lens),{x:(n.x*.5+.5)*this.size.x,y:(.5-n.y*.5)*this.size.y}}dispose(){this.alive=!1,this.observer.disconnect();for(const e of[...this.rigs,...this.referee?[this.referee]:[]])e.dispose();this.board.dispose(),Jc(this.world),this.fx.dispose(),this.weather.dispose(),this.audio.dispose(),this.renderer.dispose(),this.renderer.domElement.remove(),this.markerOverlay.remove()}}const Qc=4*qt,fb=Math.round(1.6*qt),pb=Math.round(.35*qt),mb=Math.round(1.1*qt),gb=1.1,xb=1.15,vb=8,Ma=["cinema","tv","goal","ball","free"],el=["auto",1,.5,.25],Fi=(s,e,t)=>s+(e-s)*t,ca=(s,e,t)=>Math.min(t,Math.max(e,s));function yb(s,e,t){const n=Math.atan2(Math.sin(e.facing-s.facing),Math.cos(e.facing-s.facing));return{...s,facing:s.facing+n*t,x:Fi(s.x,e.x,t),z:Fi(s.z,e.z,t),vx:Fi(s.vx,e.vx,t),vz:Fi(s.vz,e.vz,t),animation:s.move===e.move?Fi(s.animation,e.animation,t):s.animation}}class _b{constructor(){N(this,"library",[]);N(this,"angle","cinema");N(this,"speed","auto");N(this,"playing",!0);N(this,"engaged",!1);N(this,"orbit",{yaw:.5,pitch:.28,zoom:9});N(this,"history",[]);N(this,"marks",[]);N(this,"lastEvent",0);N(this,"pending");N(this,"clip");N(this,"cursor",0);N(this,"reveal",0);N(this,"rate",0)}get active(){return this.clip!==void 0}get visible(){return this.active&&this.reveal<=0}get current(){return this.clip}get index(){return this.clip?this.library.indexOf(this.clip):-1}get length(){return this.clip?this.clip.end-this.clip.start+this.clip.tail:1}get progress(){return this.cursor/this.length}place(e){return this.clip?ca((e.tick-this.clip.start)/this.length,0,1):0}get cameraShot(){const e=this.clip;return{team:(e==null?void 0:e.team)??0,progress:this.progress,angle:this.angle,rate:this.rate,orbit:this.orbit,after:e?Math.max(0,this.cursor-(e.end-e.start))/qt:0}}reset(){this.history=[],this.marks=[],this.lastEvent=0,this.pending=void 0,this.skip()}skip(){this.clip=void 0,this.cursor=0,this.reveal=0,this.rate=0,this.engaged=!1}record(e,t=!1){var c;const n=this.history.at(-1);if(n&&(e.tick<n.tick||e.round!==n.round||e.format!==n.format)&&this.reset(),((c=this.history.at(-1))==null?void 0:c.tick)===e.tick)return;const i=e.event,r=i&&i.id>this.lastEvent?i:void 0;r&&(this.lastEvent=r.id,this.marks.push({tick:r.id,kind:r.kind,team:r.team,actor:r.actor}));const o=(r==null?void 0:r.kind)==="goal"&&e.pause>0;if(!o&&(e.pause||e.restartTicks))return;this.history.length&&n&&e.tick-n.tick>qt&&(this.history=[]),this.history.push({...e,event:null,score:[...e.score],ball:{...e.ball},players:e.players.map(l=>({...l}))});const a=e.tick-Qc;for(;this.history.length>1&&this.history[1].tick<=a;)this.history.shift();if(this.marks=this.marks.filter(l=>l.tick>=a),o){this.pending=void 0;const l=this.marks.filter(u=>u.team===r.team&&(u.kind==="shot"||u.kind==="bicycle")).at(-1),h=this.save("goal",r.team,l==null?void 0:l.actor,e,t?fb:Qc);this.history=[],h&&this.play(h,xb);return}if((r==null?void 0:r.kind)==="bicycle")this.pending={mark:this.marks.at(-1),score:[...e.score]};else if(this.pending&&e.tick>=this.pending.mark.tick+mb){const{mark:l}=this.pending;this.pending=void 0,this.save("bicycle",l.team,l.actor,e,Qc)}}save(e,t,n,i,r){const o=this.history[0],a=i.tick;if(!o||o.tick>a-pb)return;const c=Math.max(o.tick,a-r),l={kind:e,team:t,scorer:n,score:[...i.score],frames:this.history.slice(),marks:this.marks.filter(h=>h.tick>=c).map(h=>({...h})),start:c,end:a,tail:e==="goal"?gb*qt:0};return this.library.push(l),this.library.length>vb&&this.library.shift(),l}play(e,t=0){this.clip=e,this.cursor=0,this.reveal=t,this.playing=!0,this.engaged=!1}open(e){const t=this.library.at(e);return t?(this.play(t),this.engaged=!0,!0):!1}toggle(){this.engaged=!0,this.cursor>=this.length?(this.cursor=0,this.playing=!0):this.playing=!this.playing}restart(){this.engaged=!0,this.cursor=0,this.playing=!0}seek(e){this.engaged=!0,this.playing=!1,this.cursor=ca(e,0,1)*this.length}step(e){this.engaged=!0,this.playing=!1,this.cursor=ca(Math.round(this.cursor)+e,0,this.length)}cycleSpeed(){this.engaged=!0,this.speed=el[(el.indexOf(this.speed)+1)%el.length]}setAngle(e){this.engaged=!0,this.angle=e}cycleAngle(){this.setAngle(Ma[(Ma.indexOf(this.angle)+1)%Ma.length])}playbackRate(e){if(this.speed!=="auto")return this.speed;const t=e.start+this.cursor,n=e.marks.filter(i=>i.kind==="shot"||i.kind==="bicycle").at(-1);return n&&t>n.tick-10&&t<n.tick+9?.3:e.kind==="goal"&&t>e.end-8&&t<=e.end?.4:.8}draw(e){const t=this.clip;if(!t)return null;const n=Math.max(0,e);if(this.reveal>0)return this.reveal-=n,null;if(this.rate=this.playing&&this.cursor<this.length?this.playbackRate(t):0,this.cursor=Math.min(this.length,this.cursor+n*this.rate*qt),this.playing&&this.cursor>=this.length){if(!this.engaged)return this.skip(),null;this.playing=!1}const i=t.start+this.cursor,r=t.frames[t.frames.length-1];if(i>=r.tick)return t.kind==="goal"?{...r,pause:1,event:{id:r.tick,kind:"goal",team:t.team}}:r;const o=Math.max(1,t.frames.findIndex(h=>h.tick>i)),a=t.frames[o-1],c=t.frames[o],l=ca((i-a.tick)/(c.tick-a.tick),0,1);return{...a,players:a.players.map((h,u)=>yb(h,c.players[u],l)),ball:{...a.ball,x:Fi(a.ball.x,c.ball.x,l),y:Fi(a.ball.y,c.ball.y,l),z:Fi(a.ball.z,c.ball.z,l)}}}}function Mb(s,e){const t=Math.hypot(s,e);if(t<.2)return{x:0,z:0};const n=Math.min(1,(t-.2)/.8)/t;return{x:s*n,z:e*n}}function Vp(s){var r;const e=[...((r=navigator.getGamepads)==null?void 0:r.call(navigator))??[]].filter(o=>o==null?void 0:o.connected)[s];if(!e)return Qn;const t=o=>{var a,c;return!!((a=e.buttons[o])!=null&&a.pressed||(((c=e.buttons[o])==null?void 0:c.value)??0)>.4)},n=Number(t(15))-Number(t(14)),i=Number(t(13))-Number(t(12));return{...Mb(n||e.axes[0]||0,i||e.axes[1]||0),buttons:(t(1)?rt.shot:0)|(t(0)?rt.pass:0)|(t(4)?rt.chip:0)|(t(5)?rt.dash:0)|(t(6)?rt.thru:0)}}const bb={keys:{left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"],up:["KeyW","ArrowUp"],down:["KeyS","ArrowDown"],shot:["KeyJ","Space"],pass:["KeyK"],chip:["KeyL"],dash:["ShiftLeft","ShiftRight"],thru:["KeyI"]},teal:{left:["KeyA"],right:["KeyD"],up:["KeyW"],down:["KeyS"],shot:["KeyF"],pass:["KeyG"],chip:["KeyH"],dash:["ShiftLeft"],thru:["KeyT"]},orange:{left:["ArrowLeft"],right:["ArrowRight"],up:["ArrowUp"],down:["ArrowDown"],shot:["KeyJ"],pass:["KeyK"],chip:["KeyL"],dash:["ShiftRight"],thru:["KeyI"]}};class Sb{constructor(){N(this,"down",new Set);N(this,"latched",{keys:new Set,teal:new Set,orange:new Set});N(this,"abort",new AbortController);N(this,"maps",structuredClone(bb));N(this,"enabled",new Set);N(this,"capture",!0);N(this,"active",!1);var t;const e={signal:this.abort.signal};this.use(["keys"]),window.addEventListener("keydown",n=>{if(!this.active||n.ctrlKey||n.metaKey||n.altKey||!this.enabled.has(n.code))return;const i=n.target;if(!(i instanceof HTMLElement&&(i.isContentEditable||i.closest('input,textarea,select,dialog,[role="dialog"]')||n.code==="Space"&&i.closest("button")))){if(this.capture&&n.preventDefault(),!n.repeat&&!this.down.has(n.code))for(const r of Object.values(this.latched))r.add(n.code);this.down.add(n.code)}},e),window.addEventListener("keyup",n=>this.down.delete(n.code),e),window.addEventListener("blur",()=>this.clear(),e),window.addEventListener("pagehide",()=>this.clear(),e),(t=screen.orientation)==null||t.addEventListener("change",()=>this.clear(),e),matchMedia("(orientation: portrait)").addEventListener("change",()=>this.clear(),e),document.addEventListener("visibilitychange",()=>{document.hidden&&this.clear()},e)}use(e){this.enabled=new Set(e.flatMap(t=>Object.values(this.maps[t]).flat())),this.clear()}remap(e,t,n){this.maps[e][t]=[n]}clear(){this.down.clear();for(const e of Object.values(this.latched))e.clear()}read(e){const t=r=>this.maps[e][r].some(o=>this.down.has(o)),n=this.latched[e],i=Object.keys(rt).reduce((r,o)=>{const a=t(o)||this.maps[e][o].some(c=>n.has(c));return r|(a?rt[o]:0)},0);return n.clear(),{x:Number(t("right"))-Number(t("left")),z:Number(t("down"))-Number(t("up")),buttons:i}}destroy(){this.abort.abort()}}const er="#17273d",tr="#fff6e0";function Wp(s,e){let t="";for(let n=0;n<e;n++){const i=n/e*Math.PI*2,r=s(i);t+=(n?"L":"M")+(50+Math.sin(i)*r).toFixed(1)+" "+(50-Math.cos(i)*r).toFixed(1)}return t+"z"}const $n=(s,e,t)=>Wp(n=>{const i=Math.PI*2/e,r=((n+t)%i+i)%i-i/2;return s*Math.cos(i/2)/Math.cos(r)*.55+s*.45},72),df=(s,e,t)=>Wp(n=>{const i=Math.round(n/Math.PI*t);return i%2?e:s*(i%4?1:.93)},t*2),la=(s,e=8)=>`<path d="${s}" stroke="${er}" stroke-width="${e+6}"/><path d="${s}" stroke="${tr}" stroke-width="${e}"/>`,Ws=(s,e=tr)=>`<path d="${s}" fill="${e}" stroke="${er}" stroke-width="3.500"/>`,ba=(s,e,t)=>`<g transform="translate(${s} ${e}) scale(${t/20})"><circle r="20" fill="#fffdf3"/><g fill="${er}"><path d="m0-8 7.600 5.500-2.900 9h-9.400l-2.900-9z"/><path d="m-7-18.700 7 4.200 7-4.200a20 20 0 0 0-14 0zM19.900-2l-5 4.500 2.300 7.900A20 20 0 0 0 19.900-2zM-19.900-2l5 4.500-2.300 7.900A20 20 0 0 1-19.900-2zM5.500 19.200l2-7.300 7.300-.4a20 20 0 0 1-9.300 7.700zM-5.500 19.200l-2-7.300-7.300-.4a20 20 0 0 0 9.300 7.700z"/></g><path d="M0-8v-6.500M7.600-2.500l7.300 5M4.700 6.500l2.800 5.400M-4.700 6.500l-2.800 5.400M-7.600-2.500l-7.300 5" stroke="${er}" stroke-width="1.800"/><circle r="20" stroke="${er}" stroke-width="${70/t}"/></g>`,wb={shot:{fill:"#f0592b",back:df(50,41,14),front:df(45,35,14),art:la("M15 40h20M10 52h22M17 64h17",4)+ba(57,48,20)},pass:{fill:"#ffc928",back:$n(49,7,.3),front:$n(43,7,.5),art:la("M25 55c14 1 30-5 41-20")+Ws("M53 25 78 21 75 47z")+ba(26,53,9.5)},thru:{fill:"#35a7a5",back:$n(49,8,.1),front:$n(43,8,.35),art:la("M17 46h45")+Ws("M59 29 84 46 59 63z")+Ws("M41 14l8 18H33z","#f0592b")+Ws("M41 57l7 13H34z","#f0592b")},dash:{fill:"#8fd9f0",back:$n(49,6,.2),front:$n(43,6,.45),art:Ws("M58 12 27 50h18l-7 24 35-38H54z","#ffd034")},chip:{fill:"#ff9db3",back:$n(49,9,.4),front:$n(43,9,.1),art:la("M25 55C28 16 65 14 69 44")+Ws("M55 42 83 40 71 63z")+ba(25,55,9.5)}},ho=(s,e)=>`<svg class="${s}" viewBox="0 0 100 100" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,Tb=s=>{const{fill:e,back:t,front:n,art:i}=wb[s];return ho("touch-paper",`<path d="${t}" fill="${tr}"/><path class="cut" d="${n}" fill="${e}"/>`)+ho("touch-art",i)},Eb="M50 7.500 57.500 17h-15z",Ab=ho("touch-paper",`<path d="${$n(49.5,14,.1)}" fill="${tr}"/><path d="${$n(45,14,.3)}" fill="#3f9150"/>`)+ho("touch-art",`<g stroke="${tr}" stroke-width="1.800"><circle cx="50" cy="50" r="27"/><path d="M50 21v5M50 74v5"/><path d="M23 50h54" opacity=".55"/></g>`+[0,90,180,270].map(s=>`<path d="${Eb}" fill="${tr}" stroke="${er}" stroke-width="2" transform="rotate(${s} 50 50)"/>`).join("")),Rb=ho("touch-art",ba(50,50,46)),Cb=["dash","thru","chip","pass","shot"];class Pb{constructor(e){N(this,"panel",document.createElement("div"));N(this,"stick",document.createElement("div"));N(this,"knob",document.createElement("span"));N(this,"abort",new AbortController);N(this,"active",new Map);N(this,"keys",new Map);N(this,"latched",0);N(this,"stickPointer",null);N(this,"x",0);N(this,"z",0);var i;const t={signal:this.abort.signal};this.panel.className="touch-controls",this.panel.hidden=!0,this.stick.className="touch-stick",this.stick.setAttribute("aria-label","Cần điều hướng"),this.knob.className="touch-knob",this.knob.innerHTML=Rb,this.stick.innerHTML=Ab,this.stick.append(this.knob);const n=document.createElement("div");n.className="touch-actions";for(const r of Cb){const o=document.createElement("button");o.type="button",o.className="touch-button touch-"+r,o.innerHTML=Tb(r);const a=document.createElement("span");a.textContent=r.toUpperCase(),o.append(a),o.setAttribute("aria-label",r.toUpperCase()),o.addEventListener("click",c=>{c.detail===0&&(this.latched|=rt[r])},t),o.addEventListener("pointerdown",c=>{c.button===0&&(c.preventDefault(),ff(o,c.pointerId)&&(this.active.set(c.pointerId,r),this.latched|=rt[r],this.refreshButtons()))},t),o.addEventListener("lostpointercapture",c=>this.release(c.pointerId),t),o.addEventListener("contextmenu",c=>c.preventDefault(),t),this.keys.set(r,o),n.append(o)}this.stick.addEventListener("pointerdown",r=>{r.button!==0||this.stickPointer!==null||(r.preventDefault(),ff(this.stick,r.pointerId)&&(this.stickPointer=r.pointerId,this.move(r)))},t),this.stick.addEventListener("pointermove",r=>this.move(r),t),this.stick.addEventListener("lostpointercapture",r=>this.release(r.pointerId),t),window.addEventListener("pointerup",r=>this.release(r.pointerId),t),window.addEventListener("pointercancel",r=>this.release(r.pointerId),t),this.stick.addEventListener("contextmenu",r=>r.preventDefault(),t);for(const r of["blur","resize","orientationchange","pagehide"])window.addEventListener(r,()=>this.clear(),t);(i=screen.orientation)==null||i.addEventListener("change",()=>this.clear(),t),document.addEventListener("visibilitychange",()=>{document.hidden&&this.clear()},t),matchMedia("(orientation: portrait)").addEventListener("change",()=>this.clear(),t),this.panel.append(this.stick,n),e.append(this.panel),this.options("left",56)}release(e){e===this.stickPointer&&this.clearStick(),this.active.delete(e)&&this.refreshButtons()}move(e){if(e.pointerId!==this.stickPointer)return;const t=this.stick.getBoundingClientRect();if(!t.width)return;const n=t.width*.36,i=e.clientX-t.left-t.width/2,r=e.clientY-t.top-t.height/2,o=Math.max(Math.hypot(i,r),n);this.x=i/o,this.z=r/o,this.knob.style.translate=this.x*n+"px "+this.z*n+"px"}clearStick(){const e=this.stickPointer;this.stickPointer=null,this.x=this.z=0,this.knob.style.translate="",e!==null&&this.stick.hasPointerCapture(e)&&this.stick.releasePointerCapture(e)}refreshButtons(){const e=new Set(this.active.values());for(const[t,n]of this.keys)n.classList.toggle("pressed",e.has(t))}setVisible(e){this.panel.hidden=!e,e||this.clear()}options(e,t){this.clear(),this.panel.dataset.side=e,this.panel.style.setProperty("--touch-size",At(Number.isFinite(t)?t:56,42,76)+"px")}read(){let e=this.latched;this.latched=0;for(const t of this.active.values())e|=rt[t];return{x:this.x,z:this.z,buttons:e}}clear(){this.clearStick();for(const[e,t]of this.active){const n=this.keys.get(t);n!=null&&n.hasPointerCapture(e)&&n.releasePointerCapture(e)}this.active.clear(),this.latched=0,this.refreshButtons()}destroy(){this.clear(),this.abort.abort(),this.panel.remove()}}function ff(s,e){try{return s.setPointerCapture(e),!0}catch{return!1}}class Lb{constructor(e){N(this,"keys",new Sb);N(this,"touch");N(this,"sequences",[0,0]);N(this,"enabled",!0);N(this,"touchOverlay",!1);N(this,"mode");this.touch=new Pb(e),this.mode=matchMedia("(pointer: coarse)").matches?"touch":"keys",this.setMode(this.mode),this.setEnabled(!0)}setMode(e){this.mode=e,this.keys.use(e==="2p"?["teal","orange"]:e==="keys"?["keys"]:[]),this.updateTouch()}setEnabled(e){this.enabled=e,this.keys.active=e,this.clear(),this.updateTouch()}setKeyCapture(e){this.keys.capture=e,this.keys.clear()}setTouchOverlay(e){this.touchOverlay=e,this.updateTouch()}updateTouch(){this.touch.setVisible(this.enabled&&(this.touchOverlay||this.mode==="touch"))}setTouchOptions(e,t){this.touch.options(e,t)}remap(e,t,n){this.keys.remap(this.mode==="2p"?e?"orange":"teal":"keys",t,n),this.setMode(this.mode)}clear(){this.keys.clear(),this.touch.clear()}sample(e=0){const t=e===1?1:0,n=++this.sequences[t];if(!this.enabled)return{...Qn,seq:n};const i=this.mode==="touch"?t?Qn:this.touch.read():this.mode==="gamepad"?Vp(t):this.mode==="2p"?this.keys.read(t?"orange":"teal"):t?Qn:this.keys.read("keys"),r=this.touchOverlay&&this.mode!=="touch"&&!t?this.touch.read():Qn,o=Math.hypot(r.x,r.z)>.12,a=o?r.x:i.x,c=o?r.z:i.z,l=Math.max(1,Math.hypot(a,c));return{x:a/l,z:c/l,buttons:i.buttons|r.buttons,seq:n}}destroy(){this.keys.destroy(),this.touch.destroy()}}const Ur=3,pf=1e3/qt,tl=6,Ib=25e3,Db=qt*2,Or=(s,e,t)=>s+(e-s)*t,Ui=s=>s.remainingTicks>0&&s.pause===0;function Nb(){const s=new URL("/ws",location.href);return s.protocol=location.protocol==="https:"?"wss:":"ws:",s.href}class kb{constructor(e=Nb()){N(this,"status","idle");N(this,"code","");N(this,"error","");N(this,"player",null);N(this,"match",null);N(this,"socket",null);N(this,"token","");N(this,"seq",0);N(this,"pending",[]);N(this,"frames",[]);N(this,"predicted",null);N(this,"receivedAt",0);N(this,"renderTick",0);N(this,"drawnAt",0);N(this,"correctionX",0);N(this,"correctionZ",0);N(this,"retryId",0);N(this,"handshakeId",0);N(this,"retryUntil",0);N(this,"retryDelay",300);this.url=e}create(e,t){this.disconnect(),this.connect({v:Ur,type:"create",format:e,venue:t})}join(e){this.disconnect();const t=e.trim().toUpperCase();if(!/^[A-Z2-9]{6}$/.test(t)){this.fail("Mã phòng cần có 6 ký tự.");return}this.connect({v:Ur,type:"join",code:t})}disconnect(){this.closeSocket(),window.clearTimeout(this.retryId),this.status="idle",this.error=this.code=this.token="",this.player=null,this.match=null,this.predicted=null,this.frames=[],this.pending=[],this.seq=0,this.retryUntil=0,this.retryDelay=300}closeSocket(){window.clearTimeout(this.handshakeId);const e=this.socket;this.socket=null,e==null||e.close()}fail(e){this.closeSocket(),window.clearTimeout(this.retryId),this.status="offline",this.error=e,this.retryUntil=0}connect(e){const t=e.type==="join"&&!!e.token;window.clearTimeout(this.retryId),this.status=t?"reconnecting":"connecting",this.error="";let n;try{n=new WebSocket(this.url)}catch{this.fail("Địa chỉ máy chủ không hợp lệ.");return}this.socket=n,this.handshakeId=window.setTimeout(()=>{this.socket===n&&(this.closeSocket(),this.onDisconnect())},t?Math.min(4e3,Math.max(0,this.retryUntil-Date.now())):4e3),n.onopen=()=>{this.socket===n&&n.send(JSON.stringify(e))},n.onmessage=i=>{if(!(this.socket!==n||typeof i.data!="string"))try{this.receive(JSON.parse(i.data))}catch{this.fail("Phản hồi máy chủ không hợp lệ.")}},n.onclose=i=>{if(this.socket===n){if(this.closeSocket(),i.code===4001){this.fail("Phòng đã được mở ở một phiên khác.");return}this.onDisconnect()}}}onDisconnect(){if(!this.code||!this.token){this.fail("Không kết nối được máy chủ.");return}const e=Date.now();if(this.retryUntil||(this.retryUntil=e+Ib),e>=this.retryUntil){this.fail("Đã quá thời gian kết nối lại.");return}this.status="reconnecting",this.retryId=window.setTimeout(()=>{if(Date.now()>=this.retryUntil){this.fail("Đã quá thời gian kết nối lại.");return}this.connect({v:Ur,type:"join",code:this.code,token:this.token})},Math.min(this.retryDelay,Math.max(80,this.retryUntil-e-350))),this.retryDelay=Math.min(2500,this.retryDelay*1.6)}receive(e){switch(e.type){case"error":this.fail(e.message);break;case"welcome":{const t=e.match.players.find(n=>n.id===e.player);if(e.v!==Ur||!t){this.fail("Phiên bản máy chủ không tương thích.");return}window.clearTimeout(this.handshakeId),this.status="connected",this.code=e.code,this.token=e.token,this.player=e.player,this.seq=t.ack,this.pending=[],this.frames=[],this.predicted=null,this.retryUntil=0,this.retryDelay=300,this.accept(e.match);break}case"state":this.status==="connected"&&this.match&&e.match.tick>this.match.tick&&this.accept(e.match)}}accept(e){const t=e.players.find(l=>l.id===this.player);if(!t)return;const n=this.predicted,i=this.match!==null&&this.match.round!==e.round,r=!i&&Ui(e)&&this.match!==null&&Ui(this.match)&&this.frames.length>0;if(i&&(this.frames=[]),this.match=e,this.receivedAt=performance.now(),this.frames.length||(this.renderTick=e.tick-tl,this.drawnAt=this.receivedAt),this.frames.push(e),this.frames.length>9&&this.frames.shift(),this.pending=i||!Ui(e)?[]:this.pending.filter(l=>l.seq>t.ack),this.predicted={...t},Ui(e))for(const l of this.pending)cl(this.predicted,l,zt[e.format],e.ball.owner===t.id);const o=n?n.x-this.predicted.x+this.correctionX:0,a=n?n.z-this.predicted.z+this.correctionZ:0,c=r&&Math.hypot(o,a)<2.5;this.correctionX=c?o:0,this.correctionZ=c?a:0}update(e){const t=this.socket;if(this.status!=="connected"||!this.match||!t||t.readyState!==WebSocket.OPEN)return this.match;if(t.bufferedAmount>32768)return this.match;const n={...e,seq:++this.seq},i={v:Ur,type:"input",input:n};return t.send(JSON.stringify(i)),this.predicted&&Ui(this.match)&&(this.pending.push(n),this.pending.length>Db&&this.pending.shift(),cl(this.predicted,n,zt[this.match.format],this.match.ball.owner===this.player)),this.match}draw(){const e=this.match;if(!e||e.remainingTicks===0)return e;const t=performance.now(),n=Math.max(0,t-this.drawnAt);this.drawnAt=t;const i=Math.min(100,n)/pf,r=e.tick-tl+(t-this.receivedAt)/pf,o=At((r-this.renderTick-i)*.12,-i*.22,i*.22);this.renderTick=Math.min(e.tick,Math.max(this.frames[0].tick-tl,this.renderTick+i+o));const a=Math.exp(-n/80);this.correctionX*=a,this.correctionZ*=a;const c=this.renderTick,l=this.frames.findIndex(m=>m.tick>=c),h=l<0?e:this.frames[l],u=l<0?e:this.frames[Math.max(0,l-1)],d=!!u.restart!=!!h.restart,f=u===h||d||u.pause>0&&h.pause===0?1:At((c-u.tick)/(h.tick-u.tick),0,1),g=h.players.map((m,_)=>{if(m.id===this.player&&this.predicted&&Ui(h))return{...this.predicted,x:this.predicted.x+this.correctionX,z:this.predicted.z+this.correctionZ};const v=u.players[_],y=(v==null?void 0:v.id)===m.id?v:u.players.find(S=>S.id===m.id)??m,E=Math.atan2(Math.sin(m.facing-y.facing),Math.cos(m.facing-y.facing));return{...m,x:Or(y.x,m.x,f),z:Or(y.z,m.z,f),facing:y.facing+E*f}}),x={...h.ball,x:Or(u.ball.x,h.ball.x,f),y:Or(u.ball.y,h.ball.y,f),z:Or(u.ball.z,h.ball.z,f)},p=g.find(m=>m.id===this.player);return p&&e.ball.owner===this.player&&Ui(e)&&Ui(h)&&(x.owner=this.player,x.x=p.x+Math.cos(p.facing)*.68,x.z=p.z+Math.sin(p.facing)*.68,x.y=e.ball.y),{...h,players:g,ball:x}}}function Ub(s=document.documentElement){const e=matchMedia("(orientation: portrait)"),t=()=>{s.dataset.orientation=e.matches?"portrait":"landscape"};return t(),e.addEventListener("change",t),()=>e.removeEventListener("change",t)}/*! Capacitor: https://capacitorjs.com/ - MIT License */var dr;(function(s){s.Unimplemented="UNIMPLEMENTED",s.Unavailable="UNAVAILABLE"})(dr||(dr={}));class nl extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}}const Ob=s=>{var e,t;return s!=null&&s.androidBridge?"android":!((t=(e=s==null?void 0:s.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},Fb=s=>{const e=s.CapacitorCustomPlatform||null,t=s.Capacitor||{},n=t.Plugins=t.Plugins||{},i=()=>e!==null?e.name:Ob(s),r=()=>i()!=="web",o=u=>{const d=l.get(u);return!!(d!=null&&d.platforms.has(i())||a(u))},a=u=>{var d;return(d=t.PluginHeaders)===null||d===void 0?void 0:d.find(f=>f.name===u)},c=u=>s.console.error(u),l=new Map,h=(u,d={})=>{const f=l.get(u);if(f)return console.warn(`Capacitor plugin "${u}" already registered. Cannot register plugins twice.`),f.proxy;const g=i(),x=a(u);let p;const m=async()=>(!p&&g in d?p=typeof d[g]=="function"?p=await d[g]():p=d[g]:e!==null&&!p&&"web"in d&&(p=typeof d.web=="function"?p=await d.web():p=d.web),p),_=(A,b)=>{var M,C;if(x){const U=x==null?void 0:x.methods.find(k=>b===k.name);if(U)return U.rtype==="promise"?k=>t.nativePromise(u,b.toString(),k):(k,B)=>t.nativeCallback(u,b.toString(),k,B);if(A)return(M=A[b])===null||M===void 0?void 0:M.bind(A)}else{if(A)return(C=A[b])===null||C===void 0?void 0:C.bind(A);throw new nl(`"${u}" plugin is not implemented on ${g}`,dr.Unimplemented)}},v=A=>{let b;const M=(...C)=>{const U=m().then(k=>{const B=_(k,A);if(B){const X=B(...C);return b=X==null?void 0:X.remove,X}else throw new nl(`"${u}.${A}()" is not implemented on ${g}`,dr.Unimplemented)});return A==="addListener"&&(U.remove=async()=>b()),U};return M.toString=()=>`${A.toString()}() { [capacitor code] }`,Object.defineProperty(M,"name",{value:A,writable:!1,configurable:!1}),M},y=v("addListener"),E=v("removeListener"),S=(A,b)=>{const M=y({eventName:A},b),C=async()=>{const k=await M;E({eventName:A,callbackId:k},b)},U=new Promise(k=>M.then(()=>k({remove:C})));return U.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await C()},U},R=new Proxy({},{get(A,b){switch(b){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return x?S:y;case"removeListener":return E;default:return v(b)}}});return n[u]=R,l.set(u,{name:u,proxy:R,platforms:new Set([...Object.keys(d),...x?[g]:[]])}),R};return t.convertFileSrc||(t.convertFileSrc=u=>u),t.getPlatform=i,t.handleError=c,t.isNativePlatform=r,t.isPluginAvailable=o,t.registerPlugin=h,t.Exception=nl,t.DEBUG=!!t.DEBUG,t.isLoggingEnabled=!!t.isLoggingEnabled,t},zb=s=>s.Capacitor=Fb(s),ka=zb(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),tu=ka.registerPlugin;class Xp{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);const r=this.windowListeners[e];r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e);const o=async()=>this.removeListener(e,t);return Promise.resolve({remove:o})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){const i=this.listeners[e];if(!i){if(n){let r=this.retainedEventArguments[e];r||(r=[]),r.push(t),this.retainedEventArguments[e]=r}return}i.forEach(r=>r(t))}hasListeners(e){var t;return!!(!((t=this.listeners[e])===null||t===void 0)&&t.length)}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:n=>{this.notifyListeners(t,n)}}}unimplemented(e="not implemented"){return new ka.Exception(e,dr.Unimplemented)}unavailable(e="not available"){return new ka.Exception(e,dr.Unavailable)}async removeListener(e,t){const n=this.listeners[e];if(!n)return;const i=n.indexOf(t);this.listeners[e].splice(i,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(n=>{this.notifyListeners(e,n)}))}}const mf=s=>encodeURIComponent(s).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),gf=s=>s.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class Bb extends Xp{async getCookies(){const e=document.cookie,t={};return e.split(";").forEach(n=>{if(n.length<=0)return;let[i,r]=n.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=gf(i).trim(),r=gf(r).trim(),t[i]=r}),t}async setCookie(e){try{const t=mf(e.key),n=mf(e.value),i=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",r=(e.path||"/").replace("path=",""),o=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${t}=${n||""}${i}; path=${r}; ${o};`}catch(t){return Promise.reject(t)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const t of e)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}tu("CapacitorCookies",{web:()=>new Bb});const Hb=async s=>new Promise((e,t)=>{const n=new FileReader;n.onload=()=>{const i=n.result;e(i.indexOf(",")>=0?i.split(",")[1]:i)},n.onerror=i=>t(i),n.readAsDataURL(s)}),Gb=(s={})=>{const e=Object.keys(s);return Object.keys(s).map(i=>i.toLocaleLowerCase()).reduce((i,r,o)=>(i[r]=s[e[o]],i),{})},Vb=(s,e=!0)=>s?Object.entries(s).reduce((n,i)=>{const[r,o]=i;let a,c;return Array.isArray(o)?(c="",o.forEach(l=>{a=e?encodeURIComponent(l):l,c+=`${r}=${a}&`}),c.slice(0,-1)):(a=e?encodeURIComponent(o):o,c=`${r}=${a}`),`${n}&${c}`},"").substr(1):null,Wb=(s,e={})=>{const t=Object.assign({method:s.method||"GET",headers:s.headers},e),i=Gb(s.headers)["content-type"]||"";if(typeof s.data=="string")t.body=s.data;else if(i.includes("application/x-www-form-urlencoded")){const r=new URLSearchParams;for(const[o,a]of Object.entries(s.data||{}))r.set(o,a);t.body=r.toString()}else if(i.includes("multipart/form-data")||s.data instanceof FormData){const r=new FormData;if(s.data instanceof FormData)s.data.forEach((a,c)=>{r.append(c,a)});else for(const a of Object.keys(s.data))r.append(a,s.data[a]);t.body=r;const o=new Headers(t.headers);o.delete("content-type"),t.headers=o}else(i.includes("application/json")||typeof s.data=="object")&&(t.body=JSON.stringify(s.data));return t};class Xb extends Xp{async request(e){const t=Wb(e,e.webFetchExtra),n=Vb(e.params,e.shouldEncodeUrlParams),i=n?`${e.url}?${n}`:e.url,r=await fetch(i,t),o=r.headers.get("content-type")||"";let{responseType:a="text"}=r.ok?e:{};o.includes("application/json")&&(a="json");let c,l;switch(a){case"arraybuffer":case"blob":l=await r.blob(),c=await Hb(l);break;case"json":c=await r.json();break;case"document":case"text":default:c=await r.text()}const h={};return r.headers.forEach((u,d)=>{h[d]=u}),{data:c,headers:h,status:r.status,url:r.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}tu("CapacitorHttp",{web:()=>new Xb});const qb="modulepreload",Kb=function(s,e){return new URL(s,e).href},xf={},jb=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let o=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),c=document.querySelector("meta[property=csp-nonce]"),l=(c==null?void 0:c.nonce)||(c==null?void 0:c.getAttribute("nonce"));i=o(t.map(h=>{if(h=Kb(h,n),h in xf)return;xf[h]=!0;const u=h.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(!!n)for(let x=a.length-1;x>=0;x--){const p=a[x];if(p.href===h&&(!u||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${d}`))return;const g=document.createElement("link");if(g.rel=u?"stylesheet":qb,u||(g.as="script"),g.crossOrigin="",g.href=h,l&&g.setAttribute("nonce",l),document.head.appendChild(g),u)return new Promise((x,p)=>{g.addEventListener("load",x),g.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&r(a.reason);return e().catch(r)})};var $r;(function(s){s.Heavy="HEAVY",s.Medium="MEDIUM",s.Light="LIGHT"})($r||($r={}));var lh;(function(s){s.Success="SUCCESS",s.Warning="WARNING",s.Error="ERROR"})(lh||(lh={}));const vf=tu("Haptics",{web:()=>jb(()=>import("./web-BlFxwpXB.js"),[],import.meta.url).then(s=>new s.HapticsWeb)});async function Yb(s){var e;if(ka.isNativePlatform())try{if(s==="goal")await vf.notification({type:lh.Success});else{const t=s==="tap"?$r.Light:s==="bicycle"?$r.Heavy:$r.Medium;await vf.impact({style:t})}return}catch{}try{(e=navigator.vibrate)==null||e.call(navigator,s==="goal"?[35,50,45]:s==="tap"?10:s==="bicycle"?38:24)}catch{}}const qp={vi:"Tiếng Việt",en:"English",th:"ไทย","zh-CN":"简体中文",ko:"한국어",es:"Español"},nu=Object.keys(qp),Kp=new Map(`
Ngôn ngữ|Language|ภาษา|语言|언어|Idioma
SÂN PHỐ / BÓNG ĐÁ ARCADE|STREET PITCH / ARCADE FOOTBALL|สนามข้างถนน / ฟุตบอลอาร์เคด|街头球场 / 街机足球|길거리 경기장 / 아케이드 축구|CANCHA CALLEJERA / FÚTBOL ARCADE
Vào sân!|Kick off!|ลงสนาม!|开球！|킥오프!|¡A la cancha!
Phối hợp nhanh. Lốp bóng. Tung cú móc.|Pass fast. Chip it up. Hit a bicycle kick.|ส่งไว ตักบอล แล้วตีลังกายิง|快速传球，挑球，倒钩射门。|빠르게 패스하고 띄워서 오버헤드 킥!|Pasa rápido, eleva el balón y remata de chilena.
TAN HỌC RỒI, RA SÂN THÔI|SCHOOL'S OUT, LET'S PLAY|เลิกเรียนแล้ว ไปเตะบอลกัน|放学啦，去踢球|학교 끝났다, 축구하러 가자|SE ACABÓ LA CLASE, A JUGAR
Rủ bạn cùng lớp. Đá đến khi đèn đường sáng.|Bring your classmates. Play until the lamps come on.|ชวนเพื่อนร่วมชั้น เล่นจนไฟถนนติด|叫上同学，踢到路灯亮起。|반 친구들과 가로등이 켜질 때까지.|Llama a tu clase. Jugad hasta que se enciendan las farolas.
Di chuyển|Move|เคลื่อนที่|移动|이동|Mover
Đội hình|Team size|ขนาดทีม|队伍人数|팀 인원|Tamaño de equipo
Sân bóng|Pitch|สนาม|球场|경기장|Cancha
Sân bóng 3D|3D pitch|สนามฟุตบอล 3 มิติ|3D 球场|3D 축구장|Campo 3D
Công viên|Park|สวนสาธารณะ|公园|공원|Parque
Sân phố|Street court|สนามข้างถนน|街头球场|길거리 경기장|Cancha callejera
Bờ biển|Waterfront|ริมทะเล|海滨|해안|Paseo marítimo
Đá với máy|Play against bots|เล่นกับบอต|对战电脑|봇과 경기|Jugar contra bots
Về sảnh|Lobby|ล็อบบี้|返回大厅|로비로|Al inicio
Đá tiếp|Play on|เล่นต่อ|继续踢|계속하기|Seguir
Tạo phòng|Create room|สร้างห้อง|创建房间|방 만들기|Crear sala
Mã phòng|Room code|รหัสห้อง|房间代码|방 코드|Código de sala
Vào|Join|เข้าร่วม|加入|참가|Unirse
Đóng|Close|ปิด|关闭|닫기|Cerrar
Điều khiển|Controls|การควบคุม|操作|조작|Controles
Cài đặt điều khiển|Control settings|ตั้งค่าการควบคุม|操作设置|조작 설정|Configurar controles
Thiết bị|Device|อุปกรณ์|设备|장치|Dispositivo
2P TEAL / 2P ORANGE · Cùng máy|2P TEAL / 2P ORANGE · Local|2P TEAL / 2P ORANGE · เครื่องเดียวกัน|2P TEAL / 2P ORANGE · 本地双人|2P TEAL / 2P ORANGE · 로컬|2P TEAL / 2P ORANGE · Local
Điện ảnh|Cinematic|ภาพยนตร์|电影|시네마틱|Cine
Truyền hình|Broadcast|ถ่ายทอดสด|转播|중계|Televisión
Sau khung thành|Behind goal|หลังประตู|球门后|골대 뒤|Tras la portería
Theo bóng|Follow ball|ตามบอล|跟随足球|공 추적|Seguir balón
Tự do|Free|อิสระ|自由|자유|Libre
BÀN THẮNG|GOAL|ประตู|进球|골|GOL
Pha trước|Previous clip|คลิปก่อนหน้า|上一段|이전 장면|Jugada anterior
Pha sau|Next clip|คลิปถัดไป|下一段|다음 장면|Jugada siguiente
Tua đoạn phát lại|Seek replay|เลื่อนรีเพลย์|拖动回放|리플레이 탐색|Buscar en la repetición
Xem lại từ đầu|Restart replay|เล่นใหม่|从头播放|처음부터|Repetir desde el inicio
Lùi một khung hình|Back one frame|ถอยหนึ่งเฟรม|后退一帧|한 프레임 뒤로|Retroceder un fotograma
Tiến một khung hình|Forward one frame|เดินหน้าหนึ่งเฟรม|前进一帧|한 프레임 앞으로|Avanzar un fotograma
Phát hoặc dừng|Play or pause|เล่นหรือหยุด|播放或暂停|재생/일시정지|Reproducir o pausar
Tốc độ phát|Playback speed|ความเร็ว|播放速度|재생 속도|Velocidad
Góc máy|Camera angle|มุมกล้อง|机位|카메라 앵글|Ángulo de cámara
Xem lại các bàn thắng|Watch the goals|ดูประตูย้อนหลัง|回看进球|골 다시 보기|Ver los goles
Sơ đồ đội hình 3D|3D formation board|แผนผังทีม 3 มิติ|3D 阵型图|3D 포메이션 보드|Pizarra táctica 3D
Lúc giao bóng|At kick-off|ตอนเริ่มเล่น|开球时|킥오프 때|En el saque
Nhạc nền|Background music|เพลงประกอบ|背景音乐|배경 음악|Música de fondo
Luôn hiện|Always|แสดงตลอด|始终显示|항상 표시|Siempre
Tắt|Off|ปิด|关闭|끄기|Desactivada
Camera|Camera|กล้อง|镜头|카메라|Cámara
Tự động|Auto|อัตโนมัติ|自动|자동|Automática
Cận bóng|Ball close-up|ตามบอลระยะใกล้|足球特写|공 근접|Cerca del balón
Ngang sân|Sideline|ข้างสนาม|边线视角|사이드라인|Lateral
Thời tiết|Weather|สภาพอากาศ|天气|날씨|Clima
Phát lại|Replay|ภาพย้อนหลัง|回放|다시 보기|Repetición
Bỏ qua|Skip|ข้าม|跳过|건너뛰기|Saltar
Ngày đêm và thời tiết|Day, night and weather|กลางวัน กลางคืน และสภาพอากาศ|昼夜与天气|낮·밤 및 날씨|Día, noche y clima
Ánh sáng|Lighting|แสง|光照|조명|Iluminación
Ngày|Day|กลางวัน|白天|낮|Día
Đêm|Night|กลางคืน|夜晚|밤|Noche
Toàn màn hình|Fullscreen|เต็มหน้าจอ|全屏|전체 화면|Pantalla completa
Thoát toàn màn hình|Exit fullscreen|ออกจากโหมดเต็มหน้าจอ|退出全屏|전체 화면 종료|Salir de pantalla completa
Hiện nút cảm ứng|Show touch controls|แสดงปุ่มสัมผัส|显示触控按钮|터치 조작 표시|Mostrar controles táctiles
Khóa phím chơi trong trận|Capture game keys during play|ล็อกปุ่มเกมขณะเล่น|比赛中捕获游戏按键|경기 중 게임 키 사용 고정|Capturar teclas durante el partido
Trời quang|Clear|ฟ้าใส|晴天|맑음|Despejado
Mưa|Rain|ฝน|雨|비|Lluvia
Tuyết|Snow|หิมะ|雪|눈|Nieve
Vị trí cần ảo|Joystick side|ตำแหน่งจอยเสมือน|虚拟摇杆位置|가상 스틱 위치|Lado del joystick
Trái|Left|ซ้าย|左侧|왼쪽|Izquierda
Phải|Right|ขวา|右侧|오른쪽|Derecha
Kích thước nút|Button size|ขนาดปุ่ม|按钮大小|버튼 크기|Tamaño de botones
Âm thanh|Sound|เสียง|声音|소리|Sonido
Tắt âm thanh|Mute sound|ปิดเสียง|静音|음소거|Silenciar
Bật âm thanh|Unmute sound|เปิดเสียง|取消静音|음소거 해제|Activar sonido
Đổi ngày đêm|Toggle day and night|สลับกลางวันและกลางคืน|切换昼夜|낮과 밤 전환|Alternar día y noche
Tỉ số|Score|คะแนน|比分|점수|Marcador
Sảnh trận đấu|Match lobby|ล็อบบี้การแข่งขัน|比赛大厅|경기 로비|Sala de partido
myKicks, về sảnh|myKicks, back to lobby|myKicks กลับล็อบบี้|myKicks，返回大厅|myKicks, 로비로|myKicks, volver a la sala
Bạn|You|คุณ|你|나|Tú
Hòa|Draw|เสมอ|平局|무승부|Empate
{team} thắng|{team} wins|{team} ชนะ|{team} 获胜|{team} 승리|Gana {team}
Trận mới sau {seconds}s|Next match in {seconds}s|นัดถัดไปใน {seconds} วิ|{seconds} 秒后开始下一场|{seconds}초 후 다음 경기|Próximo partido en {seconds} s
{team} GHI BÀN!|{team} SCORES!|{team} ทำประตู!|{team} 进球！|{team} 득점!|¡GOL DE {team}!
MÓC BÓNG!|BICYCLE KICK!|ตีลังกายิง!|倒钩射门！|오버헤드 킥!|¡CHILENA!
CHUYỀN!|PASS!|ส่ง!|传球！|패스!|¡PASE!
CHỌC KHE!|THROUGH BALL!|แทงบอลทะลุช่อง!|直塞！|스루 패스!|¡PASE AL HUECO!
LỐP BÓNG!|CHIP!|ชิพ!|挑球！|칩!|¡GLOBO!
SÚT!|SHOT!|ยิง!|射门！|슛!|¡TIRO!
CẢN PHÁ!|SAVE!|เซฟ!|扑救！|선방!|¡PARADA!
Nhấn phím…|Press a key…|กดปุ่ม…|按下按键…|키를 누르세요…|Pulsa una tecla…
Đang kết nối…|Connecting…|กำลังเชื่อมต่อ…|正在连接…|연결 중…|Conectando…
Đang kết nối lại…|Reconnecting…|กำลังเชื่อมต่อใหม่…|正在重新连接…|다시 연결 중…|Reconectando…
Phòng {code}|Room {code}|ห้อง {code}|房间 {code}|방 {code}|Sala {code}
Mã phòng {code}|Room code {code}|รหัสห้อง {code}|房间代码 {code}|방 코드 {code}|Código de sala {code}
Mã phòng cần đủ 6 ký tự.|The room code needs 6 characters.|รหัสห้องต้องมี 6 ตัวอักษร|房间代码须为 6 位。|방 코드는 6자리여야 합니다.|El código debe tener 6 caracteres.
Mất kết nối · Chơi với máy|Connection lost · Playing with bots|การเชื่อมต่อขาด · เล่นกับบอต|连接中断 · 对战电脑|연결 끊김 · 봇과 경기|Conexión perdida · Jugando contra bots
Không thể kết nối. Có thể chơi với máy.|Could not connect. You can play against bots.|เชื่อมต่อไม่ได้ คุณยังเล่นกับบอตได้|无法连接。你可以与电脑对战。|연결할 수 없습니다. 봇과 플레이할 수 있습니다.|No se pudo conectar. Puedes jugar contra bots.
Ném biên|Throw-in|ทุ่มบอล|界外球|스로인|Saque de banda
Phạt góc|Corner kick|เตะมุม|角球|코너킥|Saque de esquina
Phát bóng|Goal kick|เตะจากประตู|球门球|골킥|Saque de meta
Việt vị|Offside|ล้ำหน้า|越位|오프사이드|Fuera de juego
Sao chép mã phòng khi chơi online|Copy room code when online|คัดลอกรหัสห้องเมื่อเล่นออนไลน์|在线时复制房间代码|온라인 방 코드 복사|Copiar código de sala en línea
Cập nhật game|Game update|อัปเดตเกม|游戏更新|게임 업데이트|Actualización del juego
Cập nhật|Update|อัปเดต|更新|업데이트|Actualizar
Bản mới đã sẵn sàng.|An update is ready.|อัปเดตพร้อมแล้ว|更新已就绪。|업데이트가 준비되었습니다.|Hay una actualización disponible.
Có bản mới. Bạn có thể cập nhật khi rời trận.|Update available after leaving the match.|อัปเดตได้หลังออกจากการแข่งขัน|离开比赛后可更新。|경기를 나간 후 업데이트할 수 있습니다.|Puedes actualizar al salir del partido.
Cần WebGL để hiển thị sân 3D. Thử bật tăng tốc đồ họa trong trình duyệt.|The 3D pitch needs WebGL. Enable graphics acceleration in your browser.|สนาม 3 มิติต้องใช้ WebGL ลองเปิดการเร่งกราฟิกในเบราว์เซอร์|3D 球场需要 WebGL。请尝试开启浏览器图形加速。|3D 경기장에는 WebGL이 필요합니다. 브라우저에서 그래픽 가속을 켜 보세요.|La cancha 3D requiere WebGL. Activa la aceleración gráfica en el navegador.
Không kết nối được máy chủ.|Unable to connect to the server.|เชื่อมต่อเซิร์ฟเวอร์ไม่ได้|无法连接服务器。|서버에 연결할 수 없습니다.|No se pudo conectar al servidor.
Địa chỉ máy chủ không hợp lệ.|Invalid server address.|ที่อยู่เซิร์ฟเวอร์ไม่ถูกต้อง|服务器地址无效。|서버 주소가 올바르지 않습니다.|La dirección del servidor no es válida.
Phản hồi máy chủ không hợp lệ.|Invalid server response.|การตอบกลับของเซิร์ฟเวอร์ไม่ถูกต้อง|服务器响应无效。|서버 응답이 올바르지 않습니다.|La respuesta del servidor no es válida.
Phòng đã được mở ở một phiên khác.|This room is open in another session.|ห้องนี้เปิดอยู่ในเซสชันอื่น|此房间已在其他会话中打开。|다른 세션에서 이 방을 열었습니다.|La sala está abierta en otra sesión.
Đã quá thời gian kết nối lại.|Reconnection timed out.|หมดเวลาเชื่อมต่อใหม่|重新连接超时。|재연결 시간이 초과되었습니다.|Se agotó el tiempo para reconectar.
Phiên bản máy chủ không tương thích.|Incompatible server version.|เวอร์ชันเซิร์ฟเวอร์ไม่รองรับ|服务器版本不兼容。|호환되지 않는 서버 버전입니다.|La versión del servidor no es compatible.
Không tìm thấy phòng.|Room not found.|ไม่พบห้อง|房间不存在。|방을 찾을 수 없습니다.|No se encontró la sala.
Phòng đã đầy.|Room is full.|ห้องเต็ม|房间已满。|방이 가득 찼습니다.|La sala está llena.
Máy chủ đã đạt giới hạn số phòng.|Room limit reached.|จำนวนห้องถึงขีดจำกัดแล้ว|已达到房间数量上限。|방 개수 한도에 도달했습니다.|Se alcanzó el límite de salas.
Kết nối này đã ở trong một phòng.|This connection is already in a room.|การเชื่อมต่อนี้อยู่ในห้องแล้ว|此连接已加入房间。|이 연결은 이미 방에 참가 중입니다.|Esta conexión ya está en una sala.
Thông điệp hoặc phiên bản giao thức không hợp lệ.|Invalid message or protocol version.|ข้อความหรือเวอร์ชันโปรโตคอลไม่ถูกต้อง|消息或协议版本无效。|메시지 또는 프로토콜 버전이 올바르지 않습니다.|El mensaje o la versión del protocolo no es válido.
· WASD hoặc phím mũi tên để di chuyển.|· Move with WASD or arrows.|· เคลื่อนที่ด้วย WASD หรือลูกศร|· 使用 WASD 或方向键移动。|· WASD 또는 방향키로 이동.|· Muévete con WASD o las flechas.
· Teal dùng WASD, F/G/H/Shift trái/T. Orange dùng phím mũi tên, J/K/L/Shift phải/I.|· Teal: WASD, F/G/H/Left Shift/T. Orange: arrows, J/K/L/Right Shift/I.|· Teal: WASD, F/G/H/Shift ซ้าย/T ส่วน Orange: ลูกศร, J/K/L/Shift ขวา/I|· Teal：WASD、F/G/H/左 Shift/T；Orange：方向键、J/K/L/右 Shift/I。|· Teal: WASD, F/G/H/왼쪽 Shift/T. Orange: 방향키, J/K/L/오른쪽 Shift/I.|· Teal: WASD, F/G/H/Mayús izquierda/T. Orange: flechas, J/K/L/Mayús derecha/I.
· Stick trái, B sút, A chuyền, LB lốp, RB tăng tốc, LT chọc khe.|· Left stick, B shoot, A pass, LB chip, RB dash, LT through ball.|· สติ๊กซ้าย, B ยิง, A ส่ง, LB ตัก, RB เร่ง, LT แทงทะลุช่อง|· 左摇杆移动，B 射门，A 传球，LB 挑球，RB 冲刺，LT 直塞。|· 왼쪽 스틱, B 슛, A 패스, LB 띄우기, RB 질주, LT 스루패스.|· Palanca izquierda, B tiro, A pase, LB globo, RB sprint, LT pase al hueco.
Giữ DASH để tranh bóng. Giữ DASH khi nhấn CHIP để tự tâng. Nhấn SHOT khi bóng bổng ở gần để móc bóng.|Hold DASH to challenge. Hold DASH and press CHIP to pop it up. Press SHOT near an airborne ball for a bicycle kick.|กด DASH ค้างเพื่อแย่งบอล กด DASH ค้างแล้วกด CHIP เพื่อยกบอลให้ตัวเอง กด SHOT ใกล้บอลลอยเพื่อตีลังกายิง|按住 DASH 抢球。按住 DASH 并按 CHIP 挑球。当球在身边腾空时，按 SHOT 倒钩。|DASH를 눌러 공을 빼앗으세요. DASH를 누른 채 CHIP으로 공을 띄우세요. 공이 떠 있을 때 SHOT으로 오버헤드 킥을 하세요.|Mantén DASH para disputar el balón. Mantén DASH y pulsa CHIP para elevarlo. Pulsa SHOT cerca del balón en el aire para rematar de chilena.
`.trim().split(`
`).map(s=>{const e=s.split("|");return[e[0],e]}));let uo="vi";try{const s=localStorage.getItem("mykicks.language");s&&nu.includes(s)&&(uo=s)}catch{}const hh=new Set,yf=()=>uo,$b=s=>Kp.has(s);function iu(s){return hh.add(s),()=>hh.delete(s)}function Zb(s){if(!(!nu.includes(s)||s===uo)){uo=s;try{localStorage.setItem("mykicks.language",s)}catch{}for(const e of hh)e()}}function dt(s,e={}){var n;return(((n=Kp.get(s))==null?void 0:n[nu.indexOf(uo)])||s).replace(/\{(\w+)\}/g,(i,r)=>Object.hasOwn(e,r)?String(e[r]):i)}function Jb(s){const e={"Room not found.":"Không tìm thấy phòng.","Room is full.":"Phòng đã đầy.","Room limit reached.":"Máy chủ đã đạt giới hạn số phòng.","This connection is already in a room.":"Kết nối này đã ở trong một phòng.","Reconnect window expired.":"Đã quá thời gian kết nối lại.","Invalid message or protocol version.":"Thông điệp hoặc phiên bản giao thức không hợp lệ.","Mã phòng cần có 6 ký tự.":"Mã phòng cần đủ 6 ký tự."};return Object.hasOwn(e,s)?e[s]:s}function Qb(s,e){if(!("serviceWorker"in navigator))return;const t=document.createElement("aside");t.className="update-banner",t.hidden=!0;const n=document.createElement("span"),i=document.createElement("button");i.type="button",t.append(n,i),s.append(t);let r=null,o=!1;const a=()=>{if(t.setAttribute("aria-label",dt("Cập nhật game")),i.textContent=dt("Cập nhật"),!r)return;const l=e();t.hidden=!1,i.disabled=l||o,n.textContent=dt(l?"Có bản mới. Bạn có thể cập nhật khi rời trận.":"Bản mới đã sẵn sàng.")};iu(a),i.addEventListener("click",()=>{!r||e()||o||(o=!0,a(),r.postMessage({type:"SKIP_WAITING"}))}),navigator.serviceWorker.addEventListener("controllerchange",()=>{o&&location.reload()});const c=l=>{const h=()=>{l.waiting&&navigator.serviceWorker.controller&&(r=l.waiting,a())};l.addEventListener("updatefound",()=>{var u;(u=l.installing)==null||u.addEventListener("statechange",h)}),h()};navigator.serviceWorker.register(new URL("sw.js",document.baseURI),{updateViaCache:"none"}).then(c).catch(()=>t.remove()),window.setInterval(a,500)}const eS={shot:'<path d="M3 10h7M2 16h6M4 22h6"/><circle cx="20" cy="16" r="9"/><path class="solid" d="m20 11.5 4.2 3-1.6 5h-5.2l-1.6-5z"/><path d="M20 7.2v4M28.4 13.4l-4 1.2M25.4 23l-2.6-3.4M14.6 23l2.6-3.4M11.6 13.4l4 1.2"/>',pass:'<circle class="solid" cx="6" cy="22" r="3.6"/><path d="M11 21c5-1 9-4 13-10"/><path d="m16.500 10.500 8.500-1.500.5 8.500"/>',chip:'<circle class="solid" cx="6" cy="25" r="3.4"/><path d="M7 19C9 5 23 3 25 21"/><path d="m19.500 17 5.700 5.500 4-6.700"/>',thru:'<path d="M10 5v7M10 20v7M20 5v4M20 23v4"/><path d="M3 16h24"/><path d="m21 10 6.500 6-6.500 6"/>',dash:'<path class="solid" d="M18.500 2 7 18h7.500L12 30 25 12.500h-7.800z"/>',sound:'<path class="solid" d="M4 12h5l8-6v20l-8-6H4z"/><path d="M21.500 11.500c2.600 2.500 2.600 6.500 0 9M25.500 8c4.600 4.500 4.600 11.500 0 16"/>',mute:'<path class="solid" d="M4 12h5l8-6v20l-8-6H4z"/><path d="m22 12 7 8M29 12l-7 8"/>',sun:'<circle class="solid" cx="16" cy="16" r="5.500"/><path d="M16 3v4M16 25v4M3 16h4M25 16h4M6.800 6.800l2.800 2.800M22.400 22.400l2.800 2.800M25.200 6.800l-2.800 2.800M9.600 22.400l-2.800 2.800"/>',moon:'<path class="solid" d="M25.500 19.500A11 11 0 0 1 12 6a11 11 0 1 0 13.500 13.500z"/>',rain:'<path class="solid" d="M9 18a5 5 0 0 1 .6-9.900A7 7 0 0 1 23 9.500a4.400 4.400 0 0 1 .4 8.500z"/><path d="m10 22-2 5M17 22l-2 5M24 22l-2 5"/>',snow:'<path d="M16 3v26M4.700 9.500l22.600 13M27.300 9.500 4.700 22.500M12 5l4 3.500L20 5M12 27l4-3.500 4 3.500"/>',expand:'<path d="M4 12V4h8M20 4h8v8M28 20v8h-8M12 28H4v-8"/>',close:'<path d="m7 7 18 18M25 7 7 25"/>',settings:'<path d="M4 9h13M25 9h3M4 23h3M15 23h13"/><circle class="solid" cx="21" cy="9" r="3.600"/><circle class="solid" cx="11" cy="23" r="3.600"/>',replay:'<path d="M6 16a10.500 10.500 0 1 0 3.500-7.800"/><path d="M9 2.500 8.800 9l6.500.3"/><path class="solid" d="m13.500 11.500 8 4.700-8 4.700z"/>',restart:'<path d="M6 16a10.500 10.500 0 1 0 3.500-7.800"/><path d="M9 2.500 8.800 9l6.500.3"/>',play:'<path class="solid" d="m9 5 18 11L9 27z"/>',pause:'<path class="solid" d="M8 5h5v22H8zM19 5h5v22h-5z"/>',back:'<path class="solid" d="M20 6 7 16l13 10z"/><path d="M26 6v20"/>',forward:'<path class="solid" d="m12 6 13 10-13 10z"/><path d="M6 6v20"/>',camera:'<rect x="3" y="9" width="18" height="15" rx="3"/><path class="solid" d="m21 14 8-4v13l-8-4z"/>',previous:'<path d="M20 5 9 16l11 11"/>',arrowBack:'<path d="M28 17c-7-2.500-14-2.500-22-.5"/><path d="M14 7.500 5 16.500l10 8"/>',arrowOn:'<path d="M4 17c7-2.500 14-2.500 22-.5"/><path d="m18 7.500 9 9-10 8"/>',next:'<path d="m12 5 11 11-11 11"/>'},tn=s=>`<svg class="icon" viewBox="0 0 32 32" aria-hidden="true">${eS[s]}</svg>`;function fo(s,e,t=""){const n=e+"|"+t;s.dataset.icon!==n&&(s.dataset.icon=n,s.innerHTML=tn(e),t&&s.append(t))}const tS={cinema:"Điện ảnh",tv:"Truyền hình",goal:"Sau khung thành",ball:"Theo bóng",free:"Tự do"},nS={shot:"dash",pass:"pass",chip:"chip",thru:"thru",bicycle:"restart",save:"close",goal:"shot"},iS=`
  <aside id="replay" class="replay" role="group" aria-label="Phát lại" hidden>
    <div class="replay-head">
      <button id="replay-previous" aria-label="Pha trước" title="Pha trước">${tn("previous")}</button>
      <strong id="replay-title"></strong>
      <button id="replay-next" aria-label="Pha sau" title="Pha sau">${tn("next")}</button>
    </div>
    <div class="replay-line">
      <div id="replay-marks" aria-hidden="true"></div>
      <input id="replay-seek" type="range" min="0" max="1000" value="0" aria-label="Tua đoạn phát lại">
    </div>
    <div class="replay-row">
      <button id="replay-restart" aria-label="Xem lại từ đầu" title="Xem lại từ đầu">${tn("restart")}</button>
      <button id="replay-back" aria-label="Lùi một khung hình" title="Lùi một khung hình">${tn("back")}</button>
      <button id="replay-play" class="replay-main" aria-label="Phát hoặc dừng" title="Phát hoặc dừng">${tn("pause")}</button>
      <button id="replay-forward" aria-label="Tiến một khung hình" title="Tiến một khung hình">${tn("forward")}</button>
      <button id="replay-speed" aria-label="Tốc độ phát" title="Tốc độ phát"></button>
      <button id="replay-angle" aria-label="Góc máy" title="Góc máy"></button>
      <button id="skip-replay" class="replay-skip">Bỏ qua</button>
    </div>
  </aside>`;function sS(s,e,t){const n=s("replay-seek"),i=s("world"),r=(d,f)=>{s(d).onclick=f};r("replay-restart",()=>e.restart()),r("replay-back",()=>e.step(-1)),r("replay-forward",()=>e.step(1)),r("replay-play",()=>e.toggle()),r("replay-speed",()=>e.cycleSpeed()),r("replay-angle",()=>e.cycleAngle()),r("replay-previous",()=>e.open(Math.max(0,e.index-1))),r("replay-next",()=>e.open(Math.min(e.library.length-1,e.index+1))),r("skip-replay",t),n.oninput=()=>e.seek(Number(n.value)/1e3);const o={Space:()=>e.toggle(),KeyR:()=>e.restart(),KeyC:()=>e.cycleAngle(),KeyV:()=>e.cycleSpeed(),ArrowLeft:()=>e.step(-2),ArrowRight:()=>e.step(2),Escape:t,Enter:t};Ma.forEach((d,f)=>{o["Digit"+(f+1)]=()=>e.setAngle(d)}),window.addEventListener("keydown",d=>{if(!e.visible||d.ctrlKey||d.metaKey||d.altKey||document.querySelector("dialog[open]")||d.target instanceof HTMLButtonElement&&(d.code==="Enter"||d.code==="Space"))return;const f=o[d.code];f&&(d.preventDefault(),d.stopImmediatePropagation(),(!d.repeat||d.code.startsWith("Arrow"))&&f())},!0);const a=new Map,c=()=>{const[d,f]=[...a.values()];return Math.hypot(d.x-f.x,d.y-f.y)},l=d=>{e.orbit.zoom=Math.min(20,Math.max(3.5,e.orbit.zoom*d))};i.addEventListener("pointerdown",d=>{e.visible&&(a.set(d.pointerId,{x:d.clientX,y:d.clientY}),i.setPointerCapture(d.pointerId))}),i.addEventListener("pointermove",d=>{const f=a.get(d.pointerId);if(!f||!e.visible)return;const g=d.clientX-f.x,x=d.clientY-f.y;if(e.angle!=="free"){if(Math.hypot(g,x)<6)return;e.setAngle("free")}const p=a.size===2?c():0;if(a.set(d.pointerId,{x:d.clientX,y:d.clientY}),a.size===2)return l(p/Math.max(1,c()));e.orbit.yaw-=g*.0075,e.orbit.pitch=Math.min(1.35,Math.max(.05,e.orbit.pitch+x*.005))});for(const d of["pointerup","pointercancel"])i.addEventListener(d,f=>a.delete(f.pointerId));i.addEventListener("wheel",d=>{e.visible&&(d.preventDefault(),e.angle!=="free"&&e.setAngle("free"),l(Math.exp(d.deltaY*.001)))},{passive:!1});let h;const u=(d,f)=>{s(d).textContent!==f&&(s(d).textContent=f)};return()=>{const d=e.current,f=e.visible;if(s("replay").hidden=!f,s("replay-frame").hidden=!f,i.classList.toggle("replay-view",f),!d||!f){h=void 0,a.clear();return}h!==d&&(h=d,s("replay-marks").replaceChildren(...d.marks.map(p=>{const m=document.createElement("i");return m.innerHTML=tn(nS[p.kind]),m.dataset.team=String(p.team),m.style.left=e.place(p)*100+"%",m})));const g=d.frames[0].players.length/2,x=d.scorer===void 0?"":` #${d.scorer%g+1}`;u("replay-title",`${dt(d.kind==="goal"?"BÀN THẮNG":"MÓC BÓNG!")} · ${d.team?"ORANGE":"TEAL"}${x} · ${d.score.join("–")}`),s("replay-previous").disabled=e.index<=0,s("replay-next").disabled=e.index>=e.library.length-1,(document.activeElement!==n||e.playing)&&(n.value=String(Math.round(e.progress*1e3))),fo(s("replay-play"),e.playing?"pause":"play"),u("replay-speed",e.speed==="auto"?dt("Tự động"):e.speed+"×"),fo(s("replay-angle"),"camera",dt(tS[e.angle]))}}function rS(s){s.innerHTML=`
    <svg class="paper-filters" aria-hidden="true"><filter id="torn" x="-3%" y="-8%" width="106%" height="118%"><feTurbulence type="fractalNoise" baseFrequency=".055" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter><filter id="torn-scrap" x="-15%" y="-15%" width="130%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".075" numOctaves="3" seed="9"/><feDisplacementMap in="SourceGraphic" scale="6" xChannelSelector="R" yChannelSelector="G"/></filter></svg>
    <div class="world" id="world" aria-label="Sân bóng 3D"></div>
    <header class="top">
      <button class="wordmark" id="home" aria-label="myKicks, về sảnh"><img src="./icons/icon-192.png" alt=""><span><em>my</em>Kicks</span></button>
      <div class="score" id="score" aria-label="Tỉ số trận đấu"><span class="teal">00</span><b>:</b><span class="orange">00</span><time id="timer" aria-label="Thời gian còn lại">30:00</time><i class="clock-track" aria-hidden="true"><b id="clock-progress"></b></i></div>
      <div class="tools">
        <button id="highlights" title="Xem lại các bàn thắng" aria-label="Xem lại các bàn thắng" hidden>${tn("replay")}</button>
        <button id="mute" title="Âm thanh" aria-label="Tắt âm thanh" aria-pressed="false">${tn("sound")}</button>
        <button id="night" title="Ngày đêm và thời tiết" aria-label="Ngày đêm và thời tiết" aria-haspopup="dialog">${tn("sun")}</button>
        <button id="fullscreen" title="Toàn màn hình" aria-label="Toàn màn hình" aria-pressed="false">${tn("expand")}</button>
        <button id="settings" title="Điều khiển" aria-label="Cài đặt điều khiển">${tn("settings")}</button>
      </div>
    </header>
    <div id="match-note" class="match-note" aria-live="polite"></div>
    <div id="identity" class="identity"></div>
    <div id="goal" class="goal" aria-live="polite" hidden></div>
    <nav id="round-end" class="round-end" aria-label="Kết thúc trận" hidden>
      <button type="button" id="round-back">${tn("arrowBack")}<span>Về sảnh</span></button>
      <button type="button" id="round-next"><span>Đá tiếp</span>${tn("arrowOn")}</button>
    </nav>
    <div id="replay-frame" class="replay-frame" aria-hidden="true" hidden><i></i><i></i><i></i><i></i><span>REPLAY</span></div>
    ${iS}
    <div id="action-callout" class="action-callout" aria-live="polite" hidden></div>
    <div id="touch" class="touch-layer" hidden></div>
    <div id="updates" class="updates"></div>
    <section id="lobby" class="lobby" aria-label="Sảnh trận đấu">
      <div class="sheet">
        <span class="tape" aria-hidden="true"></span>
        <p class="eyebrow">TAN HỌC RỒI, RA SÂN THÔI</p>
        <h1 id="lobby-heading">Vào sân!</h1>
        <p class="intro">Rủ bạn cùng lớp. Đá đến khi đèn đường sáng.</p>
        <fieldset><legend>Đội hình</legend>
          <div class="formats">${Af.map(p=>`<button type="button" data-format="${p}" aria-pressed="${p==="3v3"}">${p}</button>`).join("")}</div>
        </fieldset>
        <label class="venue">Sân bóng <select id="venue"><option value="park">Công viên</option><option value="street">Sân phố</option><option value="waterfront">Bờ biển</option></select></label>
        <button class="primary" id="solo">Đá với máy <span>↗</span></button>
        <div class="online" hidden>
          <button id="create">Tạo phòng</button>
          <form id="join"><input aria-label="Mã phòng" maxlength="6" placeholder="Mã phòng" autocapitalize="characters" autocomplete="off"><button>Vào</button></form>
        </div>
        <section class="career" aria-label="Tiến trình người chơi">
          <div class="career-head"><div><span class="eyebrow">MYKICKS CLUB</span><h2>Hành trình cầu thủ</h2></div><b id="career-level">LV 1</b></div>
          <div class="xp-track"><i id="career-xp"></i></div>
          <p id="career-stats" class="career-stats">0 XP · 0 thắng · 0 bàn</p>
          <div class="career-actions">
            <button type="button" id="training-open">⚽ Training · 9 bài</button>
            <button type="button" id="club-open">🏆 Thành tích & mùa giải</button>
          </div>
          <div id="training-panel" class="career-panel" hidden>
            <label>Bài tập <select id="drill"><option value="0">01 · First Touch</option><option value="1">02 · Dribbling</option><option value="2">03 · PASS</option><option value="3">04 · THRU</option><option value="4">05 · CHIP</option><option value="5">06 · DASH</option><option value="6">07 · SHOT</option><option value="7">08 · Combo</option><option value="8">09 · Bicycle Kick</option></select></label>
            <p id="drill-description">Khống chế bóng và giữ quyền kiểm soát.</p>
            <button type="button" class="primary" id="training-start">Bắt đầu luyện tập ↗</button>
          </div>
          <div id="club-panel" class="career-panel" hidden>
            <div id="achievement-list"></div>
            <p id="daily-task">Daily: Ghi 3 bàn trong ngày · Thưởng 100 XP + vật phẩm.</p>
            <p id="season-rank">Season ranking · 0 điểm</p>
            <label>Trang phục <select id="cosmetic"></select></label>
            <p id="collection">Bộ sưu tập: Classic Kit, Sunset Ball</p>
          </div>
        </section>
        <p id="status" role="status"></p>
      </div>
    </section>
    <dialog id="controls" class="sheet controls">
      <form method="dialog"><button class="close" aria-label="Đóng">×</button></form>
      <h2>Điều khiển</h2>
      <p id="room-code" hidden></p>
      <label>Thiết bị <select id="mode"><option value="keys">KEYS</option><option value="2p">2P TEAL / 2P ORANGE · Cùng máy</option><option value="gamepad">GAMEPAD</option><option value="touch">TOUCH</option></select></label>
      <label>Độ khó AI <select id="difficulty"><option value="rookie">Rookie · Dễ</option><option value="street" selected>Street Rivals · Vừa</option><option value="champions">Champions · Khó</option></select></label>
      <label>Camera <select id="camera"><option value="auto">Tự động</option><option value="close">Cận bóng</option><option value="side">Ngang sân</option></select></label>
      <label>Sơ đồ đội hình 3D <select id="formation-board"><option value="kickoff">Lúc giao bóng</option><option value="always">Luôn hiện</option><option value="off">Tắt</option></select></label>
      <label>Nhạc nền <input id="music" type="checkbox" checked></label>
      <label>Hiện nút cảm ứng <input id="touch-overlay" type="checkbox"></label>
      <label>Khóa phím chơi trong trận <input id="key-capture" type="checkbox" checked></label>
      <div id="bindings">
        <p><strong>KEYS</strong> · WASD hoặc phím mũi tên để di chuyển.</p>
        <p><strong>2P</strong> · Teal dùng WASD, F/G/H/Shift trái/T. Orange dùng phím mũi tên, J/K/L/Shift phải/I.</p>
        <p><strong>GAMEPAD</strong> · Stick trái, B sút, A chuyền, LB lốp, RB tăng tốc, LT chọc khe.</p>
        <p>Giữ DASH để tranh bóng. Giữ DASH khi nhấn CHIP để tự tâng. Nhấn SHOT khi bóng bổng ở gần để móc bóng.</p>
      </div>
      <div class="remaps" id="remaps"></div>
      <label>Vị trí cần ảo <select id="stick"><option value="left">Trái</option><option value="right">Phải</option></select></label>
      <label>Kích thước nút <input type="range" id="size" min="44" max="76" value="54"></label>
    </dialog>
    <dialog id="atmosphere" class="sheet controls">
      <form method="dialog"><button class="close" aria-label="Đóng">×</button></form>
      <h2>Ngày đêm và thời tiết</h2>
      <label>Ánh sáng <select id="daylight"><option value="day">Ngày</option><option value="night">Đêm</option></select></label>
      <label>Thời tiết <select id="weather"><option value="clear">Trời quang</option><option value="rain">Mưa</option><option value="snow">Tuyết</option></select></label>
    </dialog>
    <footer id="hints" class="hints" hidden></footer>
  `;const e=p=>s.querySelector("#"+p);{const p=document.createElement("label");p.className="venue language",p.append("Ngôn ngữ ");const m=document.createElement("select");m.dataset.language="";for(const[_,v]of Object.entries(qp))m.add(new Option(v,_));m.onchange=()=>Zb(m.value),e("controls").querySelector("h2").after(p),p.append(m)}const t=[],n=document.createTreeWalker(s,NodeFilter.SHOW_TEXT);for(;n.nextNode();){const p=n.currentNode;$b(p.data.trim())&&t.push([p,p.data])}const i=[...s.querySelectorAll("[aria-label],[title],[placeholder]")].flatMap(p=>["aria-label","title","placeholder"].flatMap(m=>{const _=p.getAttribute(m);return _===null?[]:[{element:p,name:m,value:_}]}));let r="";const o=p=>{r=p,e("status").textContent=dt(Jb(p))};function a(){document.documentElement.lang=yf();for(const[p,m]of t)p.data=m.replace(m.trim(),dt(m.trim()));for(const{element:p,name:m,value:_}of i)p.setAttribute(m,dt(_));for(const p of s.querySelectorAll("[data-language]"))p.value=yf();o(r)}iu(a),a();function c(p){s.querySelectorAll("[data-format]").forEach(m=>m.setAttribute("aria-pressed",String(m.dataset.format===p)))}function l(p,m=1){const _=Math.ceil(p.remainingTicks/qt*m),v=e("timer"),y=[Math.floor(_/60),_%60].map(R=>String(R).padStart(2,"0")).join(":");v.textContent!==y&&(v.textContent=y),v.classList.toggle("urgent",_<=10);const E=fr(p.format,m);e("clock-progress").style.transform=`scaleX(${Math.max(0,Math.min(1,1-p.remainingTicks/E))})`;const S=[e("score").querySelector(".teal"),e("score").querySelector(".orange")];p.score.forEach((R,A)=>{const b=String(R).padStart(2,"0");S[A].textContent!==b&&(S[A].textContent=b)})}function h(p){var v,y;const m=e("goal");if(p.restartTicks>0){const[E,S]=p.score,A=(E===S?dt("Hòa"):dt("{team} thắng",{team:E>S?"Teal":"Orange"}))+" "+E+"–"+S+" · "+dt("Trận mới sau {seconds}s",{seconds:Math.ceil(p.restartTicks/qt)});m.hidden=!1,m.textContent!==A&&(m.textContent=A);return}if(p.restart){const S=dt({throwIn:"Ném biên",corner:"Phạt góc",goalKick:"Phát bóng",offside:"Việt vị"}[p.restart.kind])+" · "+(p.restart.team===0?"Teal":"Orange");m.hidden=!1,m.textContent!==S&&(m.textContent=S);return}m.hidden=!(p.pause>0&&((v=p.event)==null?void 0:v.kind)==="goal");const _=dt("{team} GHI BÀN!",{team:((y=p.event)==null?void 0:y.team)===0?"TEAL":"ORANGE"});!m.hidden&&m.textContent!==_&&(m.textContent=_)}function u(p,m,_,v){var C,U;const y=((C=p.players[m])==null?void 0:C.team)===1?"Orange":"Teal",E=e("identity"),S=m%(p.players.length/2)+1,R=Jh(((U=p.players[m])==null?void 0:U.team)??0,S-1).name,A=v===null?dt("Bạn")+" · "+R+" · "+y+" #"+S:"P1 · "+y+" #"+S+" / P2 · "+(y==="Teal"?"Orange":"Teal")+" #"+(v%(p.players.length/2)+1);E.textContent!==A&&(E.textContent=A);const b=_?p.format+" · "+_:p.format,M=e("match-note");M.textContent!==b&&(M.textContent=b)}function d(p,m,_){const v=e("action-callout");if(v.replaceChildren(p),_){const y=document.createElement("small");y.textContent=_,v.append(y)}m?v.dataset.kind=m:(delete v.dataset.kind,v.classList.remove("speech"))}function f(p){const m=e("action-callout");if(m.classList.toggle("speech",!!p),!p)return;const _=m.offsetWidth/2+8,v=m.offsetHeight+90;m.style.setProperty("--x",String(Math.round(Math.max(_,Math.min(s.clientWidth-_,p.x))))),m.style.setProperty("--y",String(Math.round(Math.max(v,Math.min(s.clientHeight-120,p.y)))))}function g(p){const m=e("round-end");if(m.hidden===p&&(m.hidden=!p,s.classList.toggle("round-over",p),p&&!matchMedia("(pointer: coarse)").matches&&e("round-next").focus({preventScroll:!0})),!p)return;const _=e("goal"),v=_.offsetTop+_.offsetHeight+"px";m.style.top!==v&&(m.style.top=v)}function x(p,m,_){e("lobby").hidden=p,e("touch").hidden=!(p&&m),e("hints").hidden=!(p&&!m),e("hints").replaceChildren(..._.map(([v,y],E)=>{const S=document.createElement("span"),R=document.createElement("kbd");S.classList.toggle("move",E===0),R.textContent=v,S.append(R);const A=y.toLowerCase();return["shot","pass","chip","dash","thru"].includes(A)&&S.insertAdjacentHTML("beforeend",tn(A)),S.append(y),S})),e("match-note").hidden=!p,s.classList.toggle("playing",p)}return{el:e,status:o,select:c,score:l,celebration:h,note:u,say:d,pointBubble:f,roundEnd:g,showMatch:x}}const _o=[["First Touch","Khống chế bóng và giữ quyền kiểm soát."],["Dribbling","Dẫn bóng qua khoảng trống."],["PASS","Chuyền chính xác cho đồng đội."],["THRU","Chọc khe vào khoảng trống phía trước."],["CHIP","Tạo đường bóng bổng vượt đối thủ."],["DASH","Tăng tốc và tranh chấp bóng."],["SHOT","Đưa bóng vào khung thành."],["Combo","Kết hợp chuyền, chọc khe và dứt điểm."],["Bicycle Kick","Tự tâng bóng và thực hiện cú móc ngược."]],jp="mykicks.profile.v1",Ua=()=>new Date().toISOString().slice(0,10),il=()=>({xp:0,wins:0,goals:0,bicycle:0,passes:0,chips:0,unlocked:["classic-kit","sunset-ball"],equipped:"classic-kit",drillStars:Array(9).fill(0),claimed:[],seasonPoints:0,season:Ua().slice(0,7),lastDaily:"",dailyProgress:0});function oS(){try{const s=localStorage.getItem(jp);if(!s)return il();const e=JSON.parse(s),t={...il(),...e};return t.drillStars=Array.from({length:9},(n,i)=>{var r;return Math.max(0,Math.min(3,((r=e.drillStars)==null?void 0:r[i])??0))}),t.season!==Ua().slice(0,7)&&(t.season=Ua().slice(0,7),t.seasonPoints=0),t}catch{return il()}}function Mo(s){try{localStorage.setItem(jp,JSON.stringify(s))}catch{}}function aS(s){const e=Ua();return s.lastDaily===e||s.dailyProgress<3?!1:(s.lastDaily=e,s.dailyProgress=0,s.xp+=100,s.seasonPoints+=50,s.unlocked.includes("gold-trail")||s.unlocked.push("gold-trail"),Mo(s),!0)}function cS(s){return Math.floor(s.xp/250)+1}function lS(s){return s.xp%250}const ne=rS(document.querySelector("#app")),uh=ne.el("mode"),qi=ne.el("controls"),Qa=ne.el("atmosphere"),po=ne.el("touch-overlay");po.checked=!0;const Yp=ne.el("stick"),$p=ne.el("size"),Zp=ne.el("join"),hS=Zp.querySelector("input"),_n=new Lb(ne.el("touch")),gt=new kb,Xt=new _b,uS=sS(ne.el,Xt,()=>su());function su(){var s;Xt.skip(),je==="local"&&((s=Ke.event)==null?void 0:s.kind)==="goal"&&Ke.pause>1&&!Mi&&(Ke.pause=1)}ne.el("highlights").onclick=()=>{Xt.visible?su():Xt.open(-1)};Ub();let Dt;try{Dt=new db(ne.el("world"))}catch(s){throw ne.status("Cần WebGL để hiển thị sân 3D. Thử bật tăng tốc đồ họa trong trình duyệt."),s}let Ln="3v3",je="lobby",Ke=Fa(Ln),mn=matchMedia("(pointer: coarse)").matches?"touch":"keys",dh=!1,os=!1,mo=0,Hi=0,sl,bo=!1,ln=Ke,$t=zt[Ln].count-1,ds=null;const ke=oS();let Jp="street",kt=null,yi=!1,qs=0,ru=0,fh=0,Mi=!1,ph=!1;const Zr=6;let mh=1800*qt/Zr,Oa=!1,gh=0;function So(){ne.el("career-level").textContent=`LV ${cS(ke)}`,ne.el("career-xp").style.width=`${lS(ke)/250*100}%`,ne.el("career-stats").textContent=`${ke.xp} XP · ${ke.wins} thắng · ${ke.goals} bàn`;const s=[ke.goals>=1?"First Goal":null,ke.bicycle>=1?"Bicycle Specialist":null,ke.wins>=5?"Five Wins":null,ke.goals>=10?"Goal Machine":null].filter(Boolean);ne.el("achievement-list").textContent=`🏅 ${s.length?s.join(" · "):"Chưa có huy hiệu"}
⚽ ${ke.goals} bàn · 🚲 ${ke.bicycle} Bicycle Kick · 🎯 ${ke.passes} chuyền · 🥇 ${ke.chips} CHIP`,ne.el("season-rank").textContent=`Season ${ke.season} · ${ke.seasonPoints} điểm · Hạng ${ke.seasonPoints>=500?"Vàng":ke.seasonPoints>=200?"Bạc":"Đồng"}`,ne.el("collection").textContent=`Bộ sưu tập đã mở: ${ke.unlocked.join(", ")}`;const e=ne.el("cosmetic"),t=[["classic-kit","Classic Kit"],["sunset-ball","Sunset Ball"],["champion-kit","Champion Kit · 10 bàn"],["neon-boots","Neon Boots · 250 XP"],["gold-trail","Gold Trail · Daily"]];e.replaceChildren(...t.map(([i,r])=>{const o=new Option(r,i);return o.disabled=!ke.unlocked.includes(i),o})),e.value=ke.equipped,ne.el("daily-task").textContent=`Daily: Ghi 3 bàn (${Math.min(3,ke.dailyProgress)}/3) · Thưởng 100 XP + Gold Trail${ke.lastDaily===new Date().toISOString().slice(0,10)?" · Đã nhận":""}`;const n=ne.el("drill");_o.forEach((i,r)=>{n.options[r].text=`${String(r+1).padStart(2,"0")} · ${i[0]} ${"★".repeat(ke.drillStars[r])}${"☆".repeat(3-ke.drillStars[r])}`})}So();Gp(ke.equipped);Dt.setBallStyle(ke.equipped);Dt.setTrailStyle(ke.equipped);ne.el("cosmetic").onchange=s=>{const e=s.currentTarget.value;ke.unlocked.includes(e)&&(ke.equipped=e,Gp(e),Dt.setBallStyle(e),Dt.setTrailStyle(e),Mo(ke),So())};ne.el("training-open").onclick=()=>{ne.el("training-panel").hidden=!ne.el("training-panel").hidden,ne.el("club-panel").hidden=!0};ne.el("club-open").onclick=()=>{ne.el("club-panel").hidden=!ne.el("club-panel").hidden,ne.el("training-panel").hidden=!0};ne.el("drill").onchange=s=>{const e=Number(s.currentTarget.value);ne.el("drill-description").textContent=_o[e][1]};ne.el("training-start").onclick=()=>{kt=Number(ne.el("drill").value),yi=!1,ru=performance.now(),ne.status(`Training ${String(kt+1).padStart(2,"0")}: ${_o[kt][0]} · Hoàn thành mục tiêu để nhận 3 sao.`),au()};ne.el("difficulty").onchange=s=>Jp=s.currentTarget.value;Qb(ne.el("updates"),()=>je==="local"||je==="online"||je==="connecting");uh.value=mn;_n.setMode(mn);_n.setTouchOverlay(po.checked);ne.showMatch(!1,!1,[]);const dS=()=>mn==="2p"?[["WASD","Teal"],["F G H T","Shot · Pass · Chip · Thru"],["↑ ← ↓ →","Orange"],["J K L I","Shot · Pass · Chip · Thru"]]:mn==="gamepad"?[["L-STICK",dt("Di chuyển")],["A","Pass"],["B","Shot"],["LB","Chip"],["RB","Dash"],["LT","Thru"]]:[["WASD",dt("Di chuyển")],["J","Shot"],["K","Pass"],["L","Chip"],["SHIFT","Dash"],["I","Thru"]],Sn=()=>{const s=je==="local"||je==="online",e=s&&!qi.open&&!Qa.open;_n.setEnabled(e),ne.showMatch(s,e&&(mn==="touch"||po.checked),dS())};po.onchange=()=>{_n.setTouchOverlay(po.checked),Sn()};const _f=ne.el("key-capture");_f.onchange=()=>_n.setKeyCapture(_f.checked);const yr=ne.el("match-note");yr.tabIndex=0;yr.role="button";yr.title=dt("Sao chép mã phòng khi chơi online");const Qp=async()=>{if(!(je!=="online"||!gt.code))try{await navigator.clipboard.writeText(gt.code)}catch{qi.open||qi.showModal(),Sn();const s=ne.el("room-code");s.hidden=!1,s.textContent=dt("Mã phòng {code}",{code:gt.code})}};yr.addEventListener("click",()=>void Qp());yr.addEventListener("keydown",s=>{(s.key==="Enter"||s.key===" ")&&Qp()});function ou(){Xt.reset(),gt.disconnect(),je="lobby",Dt.reset(),bo=!1,mo=0,Hi=0,ne.status(""),Mi=!1,kt=null,Ke=Fa(Ln,xs.value),ln=Ke,$t=zt[Ln].count-1,Zn=null,Sn(),ne.el("goal").hidden=!0}function au(){if(Xt.reset(),gt.disconnect(),Dt.unlockAudio(),Dt.reset(),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),bo=!1,Ke=Fa(Ln,xs.value),mh=fr(Ln,Zr),$t=zt[Ln].count-1,kt===0){const s=Ke.players[$t];Ke.ball.owner=null,Ke.ball.x=s.x+1.35,Ke.ball.z=s.z+.35,Ke.ball.lock=10}Zn=null,je="local",mo=0,fh=0,Ke.round,Mi=!1,ph=!1,Oa=!1,qs=0,Hi=0,Sn()}function e0(s){Xt.reset(),Dt.unlockAudio(),je="connecting",Mi=!1,gh=0,bo=!1,ne.status("Đang kết nối…"),s?gt.join(s):gt.create(Ln,xs.value)}for(const s of document.querySelectorAll("[data-format]"))s.onclick=()=>{const e=s.dataset.format;Af.includes(e)&&(Ln=e,Ke=Fa(Ln,xs.value),$t=zt[Ln].count-1,ne.select(Ln))};ne.el("solo").onclick=au;ne.el("home").onclick=ou;function t0(){kt!==null&&(yi=!1,ru=performance.now()),au()}ne.el("round-back").onclick=ou;ne.el("round-next").onclick=t0;let Sa=!1;function fS(){const s=Vp(0).buttons;s?Sa&&s&rt.pass?t0():Sa&&s&rt.shot&&ou():Sa=!0}ne.el("create").onclick=()=>e0();Zp.onsubmit=s=>{s.preventDefault();const e=hS.value.trim().toUpperCase();if(!/^[A-Z2-9]{6}$/.test(e))return ne.status("Mã phòng cần đủ 6 ký tự.");e0(e)};ne.el("night").onclick=()=>{Qa.showModal(),Sn()};Qa.addEventListener("close",Sn);const Mf=ne.el("daylight");Mf.onchange=()=>{dh=Mf.value==="night",Dt.setNight(dh),n0()};function n0(){const s=ne.el("weather").value;fo(ne.el("night"),s==="rain"?"rain":s==="snow"?"snow":dh?"moon":"sun")}const Hr=ne.el("fullscreen"),pi=document.documentElement,wa=document;function xh(){return document.fullscreenElement??wa.webkitFullscreenElement}function ec(){const s=!!xh()||pi.classList.contains("expanded-game");Hr.setAttribute("aria-pressed",String(s));const e=dt(s?"Thoát toàn màn hình":"Toàn màn hình");Hr.title=e,Hr.setAttribute("aria-label",e),fo(Hr,s?"close":"expand")}Hr.onclick=async()=>{var s;try{xh()?document.exitFullscreen?await document.exitFullscreen():(s=wa.webkitExitFullscreen)==null||s.call(wa):pi.classList.contains("expanded-game")?pi.classList.remove("expanded-game"):pi.requestFullscreen&&document.fullscreenEnabled?await pi.requestFullscreen():pi.webkitRequestFullscreen?pi.webkitRequestFullscreen():pi.classList.add("expanded-game")}catch{xh()||pi.classList.toggle("expanded-game")}ec()};document.addEventListener("fullscreenchange",ec);document.addEventListener("webkitfullscreenchange",ec);ne.el("mute").onclick=()=>{os=!os,Dt.setMuted(os),fo(ne.el("mute"),os?"mute":"sound"),ne.el("mute").setAttribute("aria-pressed",String(os)),ne.el("mute").setAttribute("aria-label",dt(os?"Bật âm thanh":"Tắt âm thanh"))};ne.el("settings").onclick=()=>{Dt.unlockAudio(),ne.el("room-code").hidden=je!=="online",ne.el("room-code").textContent=dt("Mã phòng {code}",{code:gt.code}),qi.showModal(),Sn()};ne.el("camera").onchange=s=>Dt.setCamera(s.currentTarget.value);const bf=ne.el("music");bf.onchange=()=>Dt.setMusic(bf.checked);const Sf=ne.el("formation-board");Sf.onchange=()=>Dt.setFormationBoard(Sf.value);const wf=ne.el("weather");wf.onchange=()=>{Dt.setWeather(wf.value),n0()};uh.onchange=()=>{mn=uh.value,_n.setMode(mn),wo(),Sn()};function i0(){_n.setTouchOptions(Yp.value==="right"?"right":"left",Number($p.value))}Yp.onchange=i0;$p.oninput=i0;const rl=ne.el("remaps");function wo(){if(ds=null,rl.replaceChildren(),mn!=="keys"&&mn!=="2p")return;const s=["shot","pass","chip","dash","thru"];for(let e=0;e<(mn==="2p"?2:1);e++)for(const t of s){const n=document.createElement("button"),i=(mn==="2p"?e?"Orange ":"Teal ":"")+t.toUpperCase();n.textContent=i,n.onclick=()=>{ds&&wo();const r=[...rl.querySelectorAll("button")].find(o=>o.textContent===i)??n;ds={slot:e,action:t,button:r},r.textContent=dt("Nhấn phím…")},rl.append(n)}}window.addEventListener("keydown",s=>{if(!qi.open||!ds||s.code==="Escape")return;s.preventDefault(),s.stopImmediatePropagation();const{slot:e,action:t}=ds;_n.remap(e,t,s.code),wo()},!0);qi.addEventListener("close",()=>{wo(),Sn()});wo();Sn();iu(()=>{ec(),yr.title=dt("Sao chép mã phòng khi chơi online"),ne.el("mute").setAttribute("aria-label",dt(os?"Bật âm thanh":"Tắt âm thanh")),ne.el("room-code").textContent=dt("Mã phòng {code}",{code:gt.code}),ds&&(ds.button.textContent=dt("Nhấn phím…"))});let Tf=performance.now(),Zn=null;const xs=ne.el("venue");xs.onchange=()=>Dt.setVenue(xs.value);let ol=0;const pS=()=>{var a,c,l;if(Mi){mn==="gamepad"&&!Xt.active&&!qi.open&&!Qa.open&&fS();return}if(Sa=!1,je==="local"&&Xt.active){_n.sample();return}const s=qi.open?void 0:_n.sample(),e=(Xt.active||ln.pause>0)&&s?{...Qn,seq:s.seq}:s;if(je==="connecting"||je==="online"){if(gt.update(e??{x:0,z:0,buttons:0,seq:0}),je==="online"&&gt.match&&gt.match.remainingTicks>0&&gt.match.remainingTicks<=fr(gt.match.format)/2&&gh!==gt.match.round&&(gh=gt.match.round,ne.say("HẾT HIỆP 1 · BẮT ĐẦU HIỆP 2"),ne.el("action-callout").hidden=!1,Hi=performance.now()+2600),gt.status==="connected"&&je==="connecting"&&gt.player!==null)Dt.reset(),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),je="online",gt.match&&(xs.value=gt.match.venue,Dt.setVenue(gt.match.venue)),$t=gt.player,mo=((c=(a=gt.match)==null?void 0:a.event)==null?void 0:c.id)??0,Sn();else if(gt.status==="offline"){const h=je==="online",u=gt.match,d=gt.error;h&&u?(Ke=structuredClone(u),je="local",bo=!0,Sn()):(je="lobby",Sn(),ne.status(d||"Không thể kết nối. Có thể chơi với máy."))}}if(je!=="local")return;const t=new Map,n=e??Qn;t.set($t,n);let i=Qn;if(mn==="2p"||mn==="gamepad"&&[...((l=navigator.getGamepads)==null?void 0:l.call(navigator))??[]].filter(h=>h==null?void 0:h.connected).length>1){const h=zt[Ke.format].count;Zn??(Zn=Ke.players[$t].team===0?h*2-1:h-1),i=_n.sample(1),t.set(Zn,i)}else Zn=null;const r=Ke.remainingTicks;if(v0(Ke,y0(Ke,t,Jp)),r>0&&Ke.remainingTicks===0&&(Ef(),Mi=!0,_n.setEnabled(!1),ne.say(Ke.finishReason==="firstToFive"?"FIRST TO 5 · KẾT THÚC ROUND!":"HẾT GIỜ · FULL TIME"),ne.el("action-callout").hidden=!1,Hi=performance.now()+3e3),!Oa&&r>mh/2&&Ke.remainingTicks<=mh/2&&Ke.remainingTicks>0&&(Oa=!0,ne.say("HẾT HIỆP 1 · BẮT ĐẦU HIỆP 2"),ne.el("action-callout").hidden=!1,Hi=performance.now()+2600),Ke.event&&Ke.event.id>fh){fh=Ke.event.id;const h=Ke.event,u=h.team===Ke.players[$t].team;if(u&&h.kind==="goal"&&(ke.goals++,ke.xp+=15,ke.dailyProgress++),u&&h.kind==="bicycle"&&(ke.bicycle++,ke.xp+=35),u&&h.kind==="pass"&&(ke.passes++,ke.xp+=2),u&&h.kind==="chip"&&(ke.chips++,ke.xp+=3),u&&kt===7&&!yi){const d=["pass","thru","shot"];h.kind===d[qs]&&(qs++,qs===d.length?ha():ne.status(`Combo ${qs}/3 · tiếp tục ${d[qs].toUpperCase()}`))}else if(u&&kt!==null&&!yi&&kt>=2){const d=["pass","thru","chip","shot","shot","bicycle"][kt-2];h.kind===d&&ha()}aS(ke)&&ne.status("Daily Challenge hoàn thành! Đã nhận 100 XP và Gold Trail."),Mo(ke),So(),Math.max(...Ke.score)>=5&&(Mi=!0,_n.setEnabled(!1),Ef(),ne.say("FIRST TO 5 · KẾT THÚC ROUND!"),ne.el("action-callout").hidden=!1,Hi=performance.now()+3e3)}kt===0&&!yi&&Ke.ball.owner===$t&&ha(),kt===1&&!yi&&(n.buttons&8)!==0&&Math.hypot(Ke.players[$t].vx,Ke.players[$t].vz)>5&&ha();const o=Ke.ball.owner===null?void 0:Ke.players[Ke.ball.owner];o&&!o.keeper&&!Ke.pause&&(o.team===Ke.players[$t].team&&o.id!==$t?(o.held=n.buttons,$t=o.id):Zn!==null&&o.team===Ke.players[Zn].team&&o.id!==Zn&&(o.held=i.buttons,Zn=o.id))};function ha(){if(kt===null||yi)return;yi=!0;const s=(performance.now()-ru)/1e3,e=s<=15?3:s<=35?2:1;ke.drillStars[kt]=Math.max(ke.drillStars[kt],e);const t=e*25;ke.xp+=t,ke.seasonPoints+=e*10,kt===8&&!ke.unlocked.includes("bicycle-legend")&&ke.unlocked.push("bicycle-legend"),Mo(ke),So(),ne.status(`Hoàn thành Training ${kt+1}: ${_o[kt][0]} · ${e} sao · +${t} XP`)}function Ef(){if(ph)return;ph=!0;const s=Ke.score[0]>Ke.score[1];ke.wins+=Number(s),ke.xp+=40+Number(s)*40,ke.seasonPoints+=Ke.score[0]*10+Number(s)*30,Mo(ke),So()}function s0(s){const e=Math.min(.1,(s-Tf)/1e3);for(Tf=s,ol+=e;ol>=1/qt;)pS(),ol-=1/qt;(je==="local"||je==="lobby"||je==="connecting")&&(ln=Ke),je==="online"&&(ln=gt.draw()??ln);const t=je==="local"?Zn:null,n=je==="local"||je==="online",i=je==="online"?gt.match??ln:ln;je==="online"&&Xt.active&&!i.pause&&i.remainingTicks>0&&Xt.skip();const r=Xt.active;n&&Xt.record(i,je==="online");const o=Xt.draw(e);r&&!Xt.active&&su(),uS();const a=Xt.library.length>0&&(je!=="online"||i.pause>0||i.remainingTicks===0);ne.el("highlights").hidden=!a,document.documentElement.classList.toggle("reviewing",!!o),Dt.setSecondPlayer(t),Dt.render(o??ln,$t,e,!n&&!o,o?Xt.cameraShot:void 0),ne.score(ln,je==="local"||je==="online"?Zr:1);const c=ne.el("action-callout");if(c.hidden=!!o||s>Hi||je==="lobby"||je==="connecting",je==="local"||je==="online"){ne.note(ln,$t,je==="online"?gt.status==="reconnecting"?dt("Đang kết nối lại…"):dt("Phòng {code}",{code:gt.code}):bo?dt("Mất kết nối · Chơi với máy"):"",t),je==="local"&&kt!==null?ne.el("match-note").textContent=`TRAINING ${String(kt+1).padStart(2,"0")} · ${_o[kt][0]} · ${yi?"3 ★":"Hoàn thành mục tiêu"}`:je==="local"?ne.el("match-note").textContent+=` · HIỆP ${Oa?"2":"1"}/2 · ĐỒNG HỒ ẢO ×${Zr}`:je==="online"&&(ne.el("match-note").textContent+=` · HIỆP ${ln.remainingTicks<=fr(ln.format)/2?"2":"1"}/2 · ĐỒNG HỒ ẢO ×${Zr}`),o?ne.el("goal").hidden=!0:ne.celebration(ln),Mi&&(ne.el("goal").hidden=!1,ne.el("goal").textContent=Ke.finishReason==="firstToFive"?"FIRST TO 5 · KẾT THÚC ROUND!":"HẾT GIỜ · FULL TIME");const l=ln.event;if(l&&l.id>mo){mo=l.id;const h={pass:"CHUYỀN!",thru:"CHỌC KHE!",chip:"LỐP BÓNG!",shot:"SÚT!",save:"CẢN PHÁ!",bicycle:"MÓC BÓNG!"};if(l.kind!=="goal"&&(l.kind==="bicycle"||l.kind==="save"||l.actor===$t)){const u=l.actor===void 0?0:l.actor%(ln.players.length/2);ne.say(dt(h[l.kind]),l.kind,l.actor===void 0?void 0:`${Jh(l.team===1?1:0,u).name} #${u+1}`),sl=l.actor,Hi=s+(l.kind==="bicycle"?1800:l.kind==="shot"?950:1100)}(l.kind==="goal"||l.kind==="bicycle"||l.kind==="shot")&&Yb(l.kind),l.kind==="bicycle"&&ne.status("BICYCLE KICK! Highlight đã được ghi lại.")}}ne.roundEnd(je==="local"&&Mi),!c.hidden&&c.dataset.kind&&ne.pointBubble(sl===void 0?void 0:Dt.screenPoint(sl)),requestAnimationFrame(s0)}requestAnimationFrame(s0);export{$r as I,lh as N,Xp as W};
