const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./web-Bhx5w26S.js","./index-BC13INgT.js"])))=>i.map(i=>d[i]);
var S0=Object.defineProperty;var w0=(s,e,t)=>e in s?S0(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var D=(s,e,t)=>w0(s,typeof e!="symbol"?e+"":e,t);import{_ as T0,s as sr,a as E0}from"./index-BC13INgT.js";const Nf=["3v3","4v4","5v5","7v7","11v11"],ot={shot:1,pass:2,chip:4,dash:8,thru:16},Qn={x:0,z:0,buttons:0,seq:0},Ot={"3v3":{count:3,length:36,width:23,goal:6,zoom:13,lines:[1,1]},"4v4":{count:4,length:43,width:27,goal:6.5,zoom:15,lines:[2,1]},"5v5":{count:5,length:49,width:32,goal:7,zoom:16,lines:[2,2]},"7v7":{count:7,length:61,width:39,goal:8,zoom:19,lines:[2,2,2]},"11v11":{count:11,length:78,width:51,goal:9,zoom:24,lines:[4,3,3]}};function Uf(s,e){const t=Ot[s];if(!e)return{x:-t.length*.44,z:0};let n=e-1;for(let i=0;i<t.lines.length;i++){const r=t.lines[i];if(n<r)return{x:-t.length*(.31-i*.23/Math.max(1,t.lines.length-1)),z:(n-(r-1)/2)*t.width/(r+1)};n-=r}return{x:0,z:0}}const Kt=60,A0=6,R0=270,dl=s=>{var e;return s.pause>0&&!s.restart&&((e=s.event)==null?void 0:e.kind)==="goal"},mi=1/Kt,Wr=.86,_t=(s,e,t)=>Math.min(t,Math.max(e,s)),Ys=(s,e)=>Math.hypot(s.x-e.x,s.z-e.z),eo=s=>s===0?1:-1,Lo=s=>s===0?1:0,Th=(s=0,e=0)=>({x:s,y:.33,z:e,vx:0,vy:0,vz:0,owner:null,lock:0}),C0=s=>s==="11v11"?90:30,gr=(s,e=6)=>C0(s)*60*Kt/e;function Wa(s,e="park"){const t={format:s,venue:e,tick:0,round:1,remainingTicks:gr(s),restartTicks:0,score:[0,0],players:[],ball:Th(),pause:0,event:null};return fl(t,0),t}function fl(s,e){const t=Ot[s.format];s.players=Array.from({length:t.count*2},(n,i)=>{var l,h;const r=i<t.count?0:1,o=i%t.count,a=Uf(s.format,o),c=r===e&&o===t.count-1;return{id:i,team:r,keeper:o===0,x:c?-.65*eo(r):a.x*eo(r),z:c?0:a.z,vx:0,vz:0,facing:r===0?0:Math.PI,ack:((l=s.players[i])==null?void 0:l.ack)??0,held:((h=s.players[i])==null?void 0:h.held)??0,cooldown:0,move:"run",animation:0}}),s.ball=Th(),s.ball.owner=e*t.count+t.count-1,s.lastTouch=e,s.offside=void 0,s.restart=void 0}function cc(s,e,t,n,i){s.restart={kind:e,team:t,x:n,z:i},s.ball=Th(n,i),s.offside=void 0,s.pause=54}function P0(s){const e=s.restart,{team:t,kind:n,x:i,z:r}=e,a=s.players.filter(m=>m.team===t&&m.keeper===(n==="goalKick")).reduce((m,g)=>Ys(g,e)<Ys(m,e)?g:m),c=s.players.filter(m=>m.team===t&&m!==a&&!m.keeper).reduce((m,g)=>Ys(g,e)<Ys(m,e)?g:m),l=c.x-i,h=c.z-r,u=Math.hypot(l,h),d=u||1,f=_t(u*1.55,5,17);Object.assign(a,{x:i,z:r,facing:Math.atan2(h,l),vx:0,vz:0,animation:16,move:n==="throwIn"?"throw":"kick"}),Object.assign(s.ball,{vx:l/d*f,vz:h/d*f,vy:n==="offside"?.8:4,lock:14,y:n==="throwIn"?1.8:.34}),s.lastTouch=t,s.restart=void 0}function Su(s,e){const t=eo(e.team),n=s.players.filter(r=>r.team!==e.team).map(r=>r.x*t).sort((r,o)=>o-r),i=Math.max(0,s.ball.x*t,n[1]);s.offside=s.players.filter(r=>r.team===e.team&&r!==e&&r.x*t>i+.12).map(r=>r.id)}function pl(s,e,t,n=!1){const i=Math.max(1,Math.hypot(e.x,e.z)),r=(e.buttons&ot.dash?10.6:7.2)*(n?.88:1);s.move==="bicycle"?(s.vx*=Wr,s.vz*=Wr):(s.vx+=(e.x/i*r-s.vx)*.24,s.vz+=(e.z/i*r-s.vz)*.24,!(s.move==="kick"&&s.animation>=10)&&Math.hypot(e.x,e.z)>.15&&(s.facing=Math.atan2(e.z,e.x))),s.x=_t(s.x+s.vx*mi,-t.length/2+.35,t.length/2-.35),s.z=_t(s.z+s.vz*mi,-t.width/2+.35,t.width/2-.35),s.ack=e.seq}const Xr=8,La=24,L0=mi*Wr*(1-Wr**Xr)/(1-Wr);function wu(s,e){for(const t of s.players){const n=e.get(t.id)??Qn;t.ack=n.seq,t.held=n.buttons}}function I0(s,e){var o,a;if(s.tick++,s.remainingTicks===0){if(wu(s,e),s.pause>0){s.pause--;return}--s.restartTicks===0&&(s.round++,s.remainingTicks=gr(s.format),s.score=[0,0],s.finishReason=void 0,s.pause=0,s.event=null,fl(s,s.round%2===0?1:0));return}if(s.pause>0){wu(s,e),--s.pause===0&&(s.restart?P0(s):fl(s,((o=s.event)==null?void 0:o.team)===0?1:0));return}s.remainingTicks--;const t=Ot[s.format],n=s.ball,i=t.count>=5,r=(c,l,h,u)=>{s.event={id:s.tick,kind:c,team:l,actor:h,receiver:u,point:h===void 0?void 0:{x:n.x,y:n.y,z:n.z}}};n.lock=Math.max(0,n.lock-1);for(const c of s.players){const l=e.get(c.id)??Qn,h=l.buttons&~c.held;c.held=l.buttons,c.cooldown=Math.max(0,c.cooldown-1),c.animation>0&&--c.animation===0&&(c.move="run"),pl(c,l,t,n.owner===c.id);const u=Ys(c,n),d=c.move==="bicycle"&&c.animation===La-Xr&&u<3.6&&n.y>.7&&n.y<4;if(i&&s.remainingTicks>0&&!n.lock&&n.owner===null&&((a=s.offside)!=null&&a.includes(c.id))&&(d||c.move!=="bicycle"&&u<.96&&n.y<.8)){cc(s,"offside",Lo(c.team),c.x,c.z);return}const f=n.owner;if(c.keeper&&n.owner===null&&u<1.65&&n.y<2.35&&Math.abs(c.x)>t.length*.32&&Math.hypot(n.vx,n.vz)>7&&!n.lock&&(n.owner=c.id,n.lock=22,r("save",c.team)),c.move!=="bicycle"&&n.owner===null&&n.y<.8&&u<.96&&!n.lock?(n.owner=c.id,n.lock=24):c.move!=="bicycle"&&n.owner!==null&&n.owner!==c.id&&s.players[n.owner].team!==c.team&&u<1.2&&l.buttons&ot.dash&&!n.lock&&(n.owner=c.id,n.lock=28),n.owner===c.id&&f!==c.id&&(s.lastTouch=c.team,s.offside=void 0),d&&n.owner===null&&!n.lock){const M=eo(c.team)*t.length/2-n.x,C=-n.z*.88,U=Math.hypot(M,C)||1;n.vx=M/U*29,n.vz=C/U*29,n.vy=2.4,n.lock=14,s.lastTouch=c.team,i&&Su(s,c),r("bicycle",c.team,c.id)}if(!h||c.cooldown)continue;if(h&ot.shot&&n.owner===null&&u<2.5&&n.y>.95&&n.y<3.7){const M=n.x+n.vx*Xr*mi-c.x,C=n.z+n.vz*Xr*mi-c.z,U=Math.hypot(M,C);if(U>.15){c.facing=Math.atan2(C,M);const N=_t(U-.72,0,.95)/L0;c.vx=M/U*N,c.vz=C/U*N}c.move="bicycle",c.animation=La,c.cooldown=30;continue}if(n.owner!==c.id)continue;const m=h&ot.shot?"shot":h&ot.chip?"chip":h&ot.thru?"thru":h&ot.pass?"pass":null;if(!m)continue;const g=eo(c.team),x=s.players.filter(M=>M.team===c.team&&M.id!==c.id&&!M.keeper),p=Math.hypot(l.x,l.z)>.25?l.x:g,_=l.z,v=M=>Ys(M,c)-(M.x-c.x)*p*.8-(M.z-c.z)*_*.8;x.sort((M,C)=>v(M)-v(C));const y=x[0],T=m==="chip"&&(l.buttons&ot.dash)!==0&&!c.keeper,w=m==="shot"?g*t.length/2-c.x:T?Math.cos(c.facing):y.x-c.x+(m==="thru"?g*5:0),E=m==="shot"?_t(c.z*.2+_*t.goal*.28,-t.goal*.43,t.goal*.43)-c.z:T?Math.sin(c.facing):y.z-c.z+y.vz*.22,R=Math.hypot(w,E)||1,b=m==="shot"?24:m==="thru"?_t(R*1.6,13,23):T?3.2:m==="chip"?_t(R/.95,6,21):_t(R*2,8,22);s.lastTouch=c.team,i&&Su(s,c),n.x=c.x+w/R*.9,n.z=c.z+E/R*.9,n.y=.38,n.owner=null,n.vx=w/R*b,n.vz=E/R*b,n.vy=m==="chip"?7.6:m==="shot"?1.8:0,n.lock=m==="shot"?8:7,c.move="kick",c.animation=16,c.cooldown=T?10:20,(w!==0||E!==0)&&(c.facing=Math.atan2(E,w)),r(m,c.team,c.id,m==="shot"||T?void 0:y.id)}if(n.owner!==null){const c=s.players[n.owner];n.x=c.x+Math.cos(c.facing)*.68,n.z=c.z+Math.sin(c.facing)*.68,n.y=.33,n.vx=c.vx,n.vz=c.vz,n.vy=0}else n.x+=n.vx*mi,n.z+=n.vz*mi,n.y+=n.vy*mi,n.vy-=15*mi,n.y<=.33&&(n.y=.33,n.vy=n.vy<-1.7?-n.vy*.37:0,n.vx*=.982,n.vz*=.982);if(Math.abs(n.z)>t.width/2){if(i&&s.remainingTicks>0){cc(s,"throwIn",Lo(s.lastTouch??0),_t(n.x,-t.length/2+.4,t.length/2-.4),Math.sign(n.z)*(t.width/2-.36));return}n.z=_t(n.z,-t.width/2,t.width/2),n.vz*=-.76,n.owner=null}if(Math.abs(n.x)>t.length/2)if(Math.abs(n.z)<t.goal/2-.2&&n.y<2.65){const c=n.x>0?0:1;s.score[c]++,s.pause=R0;for(const l of s.players)l.team===c&&(l.move="celebrate");r("goal",c),s.score[c]>=5&&(s.remainingTicks=0,s.finishReason="firstToFive")}else if(i&&s.remainingTicks>0){const c=n.x>0?0:1,l=s.lastTouch===Lo(c);cc(s,l?"corner":"goalKick",l?c:Lo(c),Math.sign(n.x)*(t.length/2-(l?.36:4.4)),l?Math.sign(n.z||1)*(t.width/2-.36):0);return}else n.x=_t(n.x,-t.length/2,t.length/2),n.vx*=-.76,n.owner=null;if(s.remainingTicks===0){s.finishReason??(s.finishReason="time"),s.restartTicks=A0*Kt,n.vx=n.vy=n.vz=0;for(const c of s.players)c.vx=c.vz=0,c.move="run",c.animation=0}}const jn=(s,e)=>Math.hypot(s.x-e.x,s.z-e.z);function _s(s,e,t=0){const n=e.x-s.x,i=e.z-s.z,r=Math.max(.9,Math.hypot(n,i));return{x:n/r,z:i/r,buttons:t,seq:0}}function D0(s,e,t="street"){var l;const n=new Map(e),i=Ot[s.format],r=s.ball,o=r.owner===null?null:s.players[r.owner],a=_t((t==="rookie"?.12:t==="champions"?.36:.22)+Math.max(0,r.y-.6)*.12,.12,.62),c={x:_t(r.x+r.vx*a,-i.length*.47,i.length*.47),z:_t(r.z+r.vz*a,-i.width*.47,i.width*.47)};for(const h of[0,1]){const u=h===0?1:-1,d=-u*i.length/2,f=s.players.filter(v=>v.team===h),m=f.filter(v=>!v.keeper),g=s.players.filter(v=>v.team!==h),x=m.filter(v=>!e.has(v.id)),p=!o&&((l=s.event)==null?void 0:l.team)===h&&s.tick-s.event.id<65?s.event.receiver:void 0,_=x.find(v=>v.id===p)??x.reduce((v,y)=>!v||jn(y,c)<jn(v,c)?y:v,void 0);for(const v of f){if(e.has(v.id))continue;if((o==null?void 0:o.id)===v.id){const R=g.some(N=>jn(N,v)<2.8),b=m.filter(N=>N!==v&&jn(N,v)>2).map(N=>{const B=Math.min(7,...g.map(Z=>jn(Z,N))),W={x:(v.x+N.x)*.5,z:(v.z+N.z)*.5},V=Math.min(6,...g.map(Z=>jn(Z,W)));return{q:N,value:B+V+_t((N.x-v.x)*u*.18,-3,3)-jn(v,N)*.1,clearance:V}}).sort((N,B)=>B.value-N.value)[0],M=i.length/2-v.x*u;let C=0;!v.cooldown&&s.tick>(t==="rookie"?42:t==="champions"?8:20)&&(v.keeper?C=R?ot.chip:ot.pass:M<Math.min(i.length*(t==="champions"?.48:.4),t==="champions"?25:21)&&Math.abs(v.z)<i.width*.39?C=ot.shot:R&&b?C=b.clearance<2?ot.chip:(b.q.x-v.x)*u>3?ot.thru:ot.pass:(v.x-d)*u<i.length*.29&&s.tick%32===0&&(C=ot.pass));const U=C===ot.shot?(v.z>0?-1:1)*i.width*.48:v.z*.65;if(b&&C&&C!==ot.shot&&!(v.held&C)){n.set(v.id,_s(v,b.q,C));continue}n.set(v.id,_s(v,{x:u*i.length*.48,z:U},C&~v.held||ot.dash));continue}if(v.keeper){const R=(r.x-d)*u<Math.min(i.length*.22,12),b=!o&&R&&r.y<1.35&&jn(v,c)<(i.count>=7?7:5),M=r.vx*u<-4?r.z+r.vz*_t((d-r.x)/r.vx,0,.44):r.z,C={x:d+u*Math.min(i.length*.09,Math.max(1.25,Math.abs(r.x-d)*.16)),z:_t(M,-i.goal*.43,i.goal*.43)};n.set(v.id,_s(v,b?c:C,b?ot.dash:0));continue}if(v===_&&!o&&u*r.x>0&&r.y>.95&&r.y<2.9&&jn(v,r)<(t==="rookie"?1.35:t==="champions"?3.1:2.15)&&!v.cooldown&&!(v.held&ot.shot)){n.set(v.id,_s(v,c,ot.shot));continue}if(v===_&&(o==null?void 0:o.team)!==h&&(t!=="rookie"||jn(v,o??c)<13)){const R=o?{x:o.x+o.vx*.16,z:o.z+o.vz*.16}:c;n.set(v.id,_s(v,R,ot.dash));continue}const y=Uf(s.format,v.id%i.count),T=(o==null?void 0:o.team)===h,w=y.x+_t(r.x*u*.5,-i.length*.12,i.length*.23)+(T?i.length*.2:0),E=y.z||(v.id%2===0?-1:1)*i.width*.29;n.set(v.id,_s(v,{x:u*w,z:_t(E+(T?.2:.34)*r.z,-i.width*.45,i.width*.45)}))}}return n}/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Eh="174",k0=0,Tu=1,N0=2,Of=1,Ff=2,fi=3,bi=0,jt=1,nn=2,Gi=0,Js=1,Eu=2,Au=3,Ru=4,U0=5,as=100,O0=101,F0=102,z0=103,B0=104,H0=200,G0=201,V0=202,W0=203,ml=204,gl=205,X0=206,q0=207,K0=208,j0=209,Y0=210,$0=211,Z0=212,J0=213,Q0=214,xl=0,vl=1,yl=2,rr=3,_l=4,Ml=5,bl=6,Sl=7,Ah=0,em=1,tm=2,Vi=0,nm=1,im=2,sm=3,zf=4,rm=5,om=6,am=7,Cu="attached",cm="detached",Bf=300,or=301,ar=302,wl=303,Tl=304,Xa=306,Si=1e3,Bi=1001,Ia=1002,sn=1003,Hf=1004,Br=1005,Mn=1006,ga=1007,gi=1008,wi=1009,Gf=1010,Vf=1011,to=1012,Rh=1013,ps=1014,Hn=1015,yo=1016,Ch=1017,Ph=1018,cr=1020,Wf=35902,Xf=1021,qf=1022,Pn=1023,Kf=1024,jf=1025,Qs=1026,lr=1027,qa=1028,Lh=1029,Yf=1030,Ih=1031,Dh=1033,xa=33776,va=33777,ya=33778,_a=33779,El=35840,Al=35841,Rl=35842,Cl=35843,Pl=36196,Ll=37492,Il=37496,Dl=37808,kl=37809,Nl=37810,Ul=37811,Ol=37812,Fl=37813,zl=37814,Bl=37815,Hl=37816,Gl=37817,Vl=37818,Wl=37819,Xl=37820,ql=37821,Ma=36492,Kl=36494,jl=36495,$f=36283,Yl=36284,$l=36285,Zl=36286,no=2300,io=2301,lc=2302,Pu=2400,Lu=2401,Iu=2402,lm=2500,hm=0,Zf=1,Jl=2,um=3200,Jf=3201,Ka=0,dm=1,Fi="",Tt="srgb",un="srgb-linear",Da="linear",bt="srgb",Ms=7680,Du=519,fm=512,pm=513,mm=514,Qf=515,gm=516,xm=517,vm=518,ym=519,Ql=35044,ku=35048,Nu="300 es",xi=2e3,ka=2001;class xr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const i=n[e];if(i!==void 0){const r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Uu=1234567;const qr=Math.PI/180,hr=180/Math.PI;function Vn(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[s&255]+en[s>>8&255]+en[s>>16&255]+en[s>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function Qe(s,e,t){return Math.max(e,Math.min(t,s))}function kh(s,e){return(s%e+e)%e}function _m(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Mm(s,e,t){return s!==e?(t-s)/(e-s):0}function Kr(s,e,t){return(1-t)*s+t*e}function bm(s,e,t,n){return Kr(s,e,1-Math.exp(-t*n))}function Sm(s,e=1){return e-Math.abs(kh(s,e*2)-e)}function wm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Tm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Em(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Am(s,e){return s+Math.random()*(e-s)}function Rm(s){return s*(.5-Math.random())}function Cm(s){s!==void 0&&(Uu=s);let e=Uu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pm(s){return s*qr}function Lm(s){return s*hr}function Im(s){return(s&s-1)===0&&s!==0}function Dm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function km(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Nm(s,e,t,n,i){const r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":s.set(a*h,c*u,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*u,a*l);break;case"ZXZ":s.set(c*u,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*m,c*f,a*l);break;case"YXY":s.set(c*f,a*h,c*m,a*l);break;case"ZYZ":s.set(c*m,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Bn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function vt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Y={DEG2RAD:qr,RAD2DEG:hr,generateUUID:Vn,clamp:Qe,euclideanModulo:kh,mapLinear:_m,inverseLerp:Mm,lerp:Kr,damp:bm,pingpong:Sm,smoothstep:wm,smootherstep:Tm,randInt:Em,randFloat:Am,randFloatSpread:Rm,seededRandom:Cm,degToRad:Pm,radToDeg:Lm,isPowerOfTwo:Im,ceilPowerOfTwo:Dm,floorPowerOfTwo:km,setQuaternionFromProperEuler:Nm,normalize:vt,denormalize:Bn};class le{constructor(e=0,t=0){le.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ye{constructor(e,t,n,i,r,o,a,c,l){Ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l)}set(e,t,n,i,r,o,a,c,l){const h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],m=n[8],g=i[0],x=i[3],p=i[6],_=i[1],v=i[4],y=i[7],T=i[2],w=i[5],E=i[8];return r[0]=o*g+a*_+c*T,r[3]=o*x+a*v+c*w,r[6]=o*p+a*y+c*E,r[1]=l*g+h*_+u*T,r[4]=l*x+h*v+u*w,r[7]=l*p+h*y+u*E,r[2]=d*g+f*_+m*T,r[5]=d*x+f*v+m*w,r[8]=d*p+f*y+m*E,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,m=t*u+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/m;return e[0]=u*g,e[1]=(i*l-h*n)*g,e[2]=(a*n-i*o)*g,e[3]=d*g,e[4]=(h*t-i*c)*g,e[5]=(i*r-a*t)*g,e[6]=f*g,e[7]=(n*c-l*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-i*l,i*c,-i*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(hc.makeScale(e,t)),this}rotate(e){return this.premultiply(hc.makeRotation(-e)),this}translate(e,t){return this.premultiply(hc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const hc=new Ye;function ep(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function so(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Um(){const s=so("canvas");return s.style.display="block",s}const Ou={};function is(s){s in Ou||(Ou[s]=!0,console.warn(s))}function Om(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Fm(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function zm(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Fu=new Ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zu=new Ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bm(){const s={enabled:!0,workingColorSpace:un,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===bt&&(i.r=_i(i.r),i.g=_i(i.g),i.b=_i(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(i.r=er(i.r),i.g=er(i.g),i.b=er(i.b))),i},fromWorkingColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},toWorkingColorSpace:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fi?Da:this.spaces[i].transfer},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[un]:{primaries:e,whitePoint:n,transfer:Da,toXYZ:Fu,fromXYZ:zu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tt},outputColorSpaceConfig:{drawingBufferColorSpace:Tt}},[Tt]:{primaries:e,whitePoint:n,transfer:bt,toXYZ:Fu,fromXYZ:zu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tt}}}),s}const at=Bm();function _i(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function er(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let bs;class Hm{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{bs===void 0&&(bs=so("canvas")),bs.width=e.width,bs.height=e.height;const n=bs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=bs}return t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=so("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=_i(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Gm=0;class Nh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=Vn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(uc(i[o].image)):r.push(uc(i[o]))}else r=uc(i);n.url=r}return t||(e.images[this.uuid]=n),n}}function uc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Hm.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vm=0;class Ht extends xr{constructor(e=Ht.DEFAULT_IMAGE,t=Ht.DEFAULT_MAPPING,n=Bi,i=Bi,r=Mn,o=gi,a=Pn,c=wi,l=Ht.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vm++}),this.uuid=Vn(),this.name="",this.source=new Nh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Bf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Si:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case Ia:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Si:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case Ia:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ht.DEFAULT_IMAGE=null;Ht.DEFAULT_MAPPING=Bf;Ht.DEFAULT_ANISOTROPY=1;class ct{constructor(e=0,t=0,n=0,i=1){ct.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r;const c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],g=c[2],x=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(m-x)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(m+x)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(l+1)/2,y=(f+1)/2,T=(p+1)/2,w=(h+d)/4,E=(u+g)/4,R=(m+x)/4;return v>y&&v>T?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=w/n,r=E/n):y>T?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=w/i,r=R/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=E/r,i=R/r),this.set(n,i,r,t),this}let _=Math.sqrt((x-m)*(x-m)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(x-m)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wm extends xr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ht(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const i=Object.assign({},e.textures[t].image);this.textures[t].source=new Nh(i)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ms extends Wm{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class tp extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xm extends Ht{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class In{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=r[o+0],f=r[o+1],m=r[o+2],g=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=g;return}if(u!==g||c!==d||l!==f||h!==m){let x=1-a;const p=c*d+l*f+h*m+u*g,_=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const T=Math.sqrt(v),w=Math.atan2(T,p*_);x=Math.sin(x*w)/T,a=Math.sin(a*w)/T}const y=a*_;if(c=c*x+d*y,l=l*x+f*y,h=h*x+m*y,u=u*x+g*y,x===1-a){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[o],d=r[o+1],f=r[o+2],m=r[o+3];return e[t]=a*m+h*u+c*f-l*d,e[t+1]=c*m+h*d+l*u-a*f,e[t+2]=l*m+h*f+a*d-c*u,e[t+3]=h*m-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),u=a(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-i)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,n=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Bu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Bu.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=i+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dc.copy(this).projectOnVector(e),this.sub(dc)}reflect(e){return this.sub(dc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const dc=new P,Bu=new In;class Ei{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(r,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Io.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Io.copy(n.boundingBox)),Io.applyMatrix4(e.matrixWorld),this.union(Io)}const i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wr),Do.subVectors(this.max,wr),Ss.subVectors(e.a,wr),ws.subVectors(e.b,wr),Ts.subVectors(e.c,wr),Ri.subVectors(ws,Ss),Ci.subVectors(Ts,ws),Yi.subVectors(Ss,Ts);let t=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Yi.z,Yi.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Yi.z,0,-Yi.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Yi.y,Yi.x,0];return!fc(t,Ss,ws,Ts,Do)||(t=[1,0,0,0,1,0,0,0,1],!fc(t,Ss,ws,Ts,Do))?!1:(ko.crossVectors(Ri,Ci),t=[ko.x,ko.y,ko.z],fc(t,Ss,ws,Ts,Do))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const oi=[new P,new P,new P,new P,new P,new P,new P,new P],Un=new P,Io=new Ei,Ss=new P,ws=new P,Ts=new P,Ri=new P,Ci=new P,Yi=new P,wr=new P,Do=new P,ko=new P,$i=new P;function fc(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){$i.fromArray(s,r);const a=i.x*Math.abs($i.x)+i.y*Math.abs($i.y)+i.z*Math.abs($i.z),c=e.dot($i),l=t.dot($i),h=n.dot($i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const qm=new Ei,Tr=new P,pc=new P;class Kn{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):qm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Tr.subVectors(e,this.center);const t=Tr.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Tr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(pc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Tr.copy(e.center).add(pc)),this.expandByPoint(Tr.copy(e.center).sub(pc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ai=new P,mc=new P,No=new P,Pi=new P,gc=new P,Uo=new P,xc=new P;class ja{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){mc.copy(e).add(t).multiplyScalar(.5),No.copy(t).sub(e).normalize(),Pi.copy(this.origin).sub(mc);const r=e.distanceTo(t)*.5,o=-this.direction.dot(No),a=Pi.dot(this.direction),c=-Pi.dot(No),l=Pi.lengthSq(),h=Math.abs(1-o*o);let u,d,f,m;if(h>0)if(u=o*c-a,d=o*a-c,m=r*h,u>=0)if(d>=-m)if(d<=m){const g=1/h;u*=g,d*=g,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(mc).addScaledVector(No,d),f}intersectSphere(e,t){ai.subVectors(e.center,this.origin);const n=ai.dot(this.direction),i=ai.dot(ai)-n*n,r=e.radius*e.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(e.min.x-d.x)*l,i=(e.max.x-d.x)*l):(n=(e.max.x-d.x)*l,i=(e.min.x-d.x)*l),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,i,r){gc.subVectors(t,e),Uo.subVectors(n,e),xc.crossVectors(gc,Uo);let o=this.direction.dot(xc),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Pi.subVectors(this.origin,e);const c=a*this.direction.dot(Uo.crossVectors(Pi,Uo));if(c<0)return null;const l=a*this.direction.dot(gc.cross(Pi));if(l<0||c+l>o)return null;const h=-a*Pi.dot(xc);return h<0?null:this.at(h/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Oe{constructor(e,t,n,i,r,o,a,c,l,h,u,d,f,m,g,x){Oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,g,x)}set(e,t,n,i,r,o,a,c,l,h,u,d,f,m,g,x){const p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=g,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oe().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Es.setFromMatrixColumn(e,0).length(),r=1/Es.setFromMatrixColumn(e,1).length(),o=1/Es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=o*h,f=o*u,m=a*h,g=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+m*l,t[5]=d-g*l,t[9]=-a*c,t[2]=g-d*l,t[6]=m+f*l,t[10]=o*c}else if(e.order==="YXZ"){const d=c*h,f=c*u,m=l*h,g=l*u;t[0]=d+g*a,t[4]=m*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-m,t[6]=g+d*a,t[10]=o*c}else if(e.order==="ZXY"){const d=c*h,f=c*u,m=l*h,g=l*u;t[0]=d-g*a,t[4]=-o*u,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*h,t[9]=g-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const d=o*h,f=o*u,m=a*h,g=a*u;t[0]=c*h,t[4]=m*l-f,t[8]=d*l+g,t[1]=c*u,t[5]=g*l+d,t[9]=f*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const d=o*c,f=o*l,m=a*c,g=a*l;t[0]=c*h,t[4]=g-d*u,t[8]=m*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+m,t[10]=d-g*u}else if(e.order==="XZY"){const d=o*c,f=o*l,m=a*c,g=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+g,t[5]=o*h,t[9]=f*u-m,t[2]=m*u-f,t[6]=a*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Km,e,jm)}lookAt(e,t,n){const i=this.elements;return yn.subVectors(e,t),yn.lengthSq()===0&&(yn.z=1),yn.normalize(),Li.crossVectors(n,yn),Li.lengthSq()===0&&(Math.abs(n.z)===1?yn.x+=1e-4:yn.z+=1e-4,yn.normalize(),Li.crossVectors(n,yn)),Li.normalize(),Oo.crossVectors(yn,Li),i[0]=Li.x,i[4]=Oo.x,i[8]=yn.x,i[1]=Li.y,i[5]=Oo.y,i[9]=yn.y,i[2]=Li.z,i[6]=Oo.z,i[10]=yn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],m=n[2],g=n[6],x=n[10],p=n[14],_=n[3],v=n[7],y=n[11],T=n[15],w=i[0],E=i[4],R=i[8],b=i[12],M=i[1],C=i[5],U=i[9],N=i[13],B=i[2],W=i[6],V=i[10],Z=i[14],H=i[3],ie=i[7],he=i[11],pe=i[15];return r[0]=o*w+a*M+c*B+l*H,r[4]=o*E+a*C+c*W+l*ie,r[8]=o*R+a*U+c*V+l*he,r[12]=o*b+a*N+c*Z+l*pe,r[1]=h*w+u*M+d*B+f*H,r[5]=h*E+u*C+d*W+f*ie,r[9]=h*R+u*U+d*V+f*he,r[13]=h*b+u*N+d*Z+f*pe,r[2]=m*w+g*M+x*B+p*H,r[6]=m*E+g*C+x*W+p*ie,r[10]=m*R+g*U+x*V+p*he,r[14]=m*b+g*N+x*Z+p*pe,r[3]=_*w+v*M+y*B+T*H,r[7]=_*E+v*C+y*W+T*ie,r[11]=_*R+v*U+y*V+T*he,r[15]=_*b+v*N+y*Z+T*pe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],m=e[3],g=e[7],x=e[11],p=e[15];return m*(+r*c*u-i*l*u-r*a*d+n*l*d+i*a*f-n*c*f)+g*(+t*c*f-t*l*d+r*o*d-i*o*f+i*l*h-r*c*h)+x*(+t*l*u-t*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-i*a*h-t*c*u+t*a*d+i*o*u-n*o*d+n*c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],m=e[12],g=e[13],x=e[14],p=e[15],_=u*x*l-g*d*l+g*c*f-a*x*f-u*c*p+a*d*p,v=m*d*l-h*x*l-m*c*f+o*x*f+h*c*p-o*d*p,y=h*g*l-m*u*l+m*a*f-o*g*f-h*a*p+o*u*p,T=m*u*c-h*g*c-m*a*d+o*g*d+h*a*x-o*u*x,w=t*_+n*v+i*y+r*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/w;return e[0]=_*E,e[1]=(g*d*r-u*x*r-g*i*f+n*x*f+u*i*p-n*d*p)*E,e[2]=(a*x*r-g*c*r+g*i*l-n*x*l-a*i*p+n*c*p)*E,e[3]=(u*c*r-a*d*r-u*i*l+n*d*l+a*i*f-n*c*f)*E,e[4]=v*E,e[5]=(h*x*r-m*d*r+m*i*f-t*x*f-h*i*p+t*d*p)*E,e[6]=(m*c*r-o*x*r-m*i*l+t*x*l+o*i*p-t*c*p)*E,e[7]=(o*d*r-h*c*r+h*i*l-t*d*l-o*i*f+t*c*f)*E,e[8]=y*E,e[9]=(m*u*r-h*g*r-m*n*f+t*g*f+h*n*p-t*u*p)*E,e[10]=(o*g*r-m*a*r+m*n*l-t*g*l-o*n*p+t*a*p)*E,e[11]=(h*a*r-o*u*r-h*n*l+t*u*l+o*n*f-t*a*f)*E,e[12]=T*E,e[13]=(h*g*i-m*u*i+m*n*d-t*g*d-h*n*x+t*u*x)*E,e[14]=(m*a*i-o*g*i-m*n*c+t*g*c+o*n*x-t*a*x)*E,e[15]=(o*u*i-h*a*i+h*n*c-t*u*c-o*n*d+t*a*d)*E,this}scale(e){const t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,m=r*u,g=o*h,x=o*u,p=a*u,_=c*l,v=c*h,y=c*u,T=n.x,w=n.y,E=n.z;return i[0]=(1-(g+p))*T,i[1]=(f+y)*T,i[2]=(m-v)*T,i[3]=0,i[4]=(f-y)*w,i[5]=(1-(d+p))*w,i[6]=(x+_)*w,i[7]=0,i[8]=(m+v)*E,i[9]=(x-_)*E,i[10]=(1-(d+g))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let r=Es.set(i[0],i[1],i[2]).length();const o=Es.set(i[4],i[5],i[6]).length(),a=Es.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],On.copy(this);const l=1/r,h=1/o,u=1/a;return On.elements[0]*=l,On.elements[1]*=l,On.elements[2]*=l,On.elements[4]*=h,On.elements[5]*=h,On.elements[6]*=h,On.elements[8]*=u,On.elements[9]*=u,On.elements[10]*=u,t.setFromRotationMatrix(On),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=xi){const c=this.elements,l=2*r/(t-e),h=2*r/(n-i),u=(t+e)/(t-e),d=(n+i)/(n-i);let f,m;if(a===xi)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===ka)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=xi){const c=this.elements,l=1/(t-e),h=1/(n-i),u=1/(o-r),d=(t+e)*l,f=(n+i)*h;let m,g;if(a===xi)m=(o+r)*u,g=-2*u;else if(a===ka)m=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=g,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Es=new P,On=new Oe,Km=new P(0,0,0),jm=new P(1,1,1),Li=new P,Oo=new P,yn=new P,Hu=new Oe,Gu=new In;class wn{constructor(e=0,t=0,n=0,i=wn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Qe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Hu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gu.setFromEuler(this),this.setFromQuaternion(Gu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}wn.DEFAULT_ORDER="XYZ";class np{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Ym=0;const Vu=new P,As=new In,ci=new Oe,Fo=new P,Er=new P,$m=new P,Zm=new In,Wu=new P(1,0,0),Xu=new P(0,1,0),qu=new P(0,0,1),Ku={type:"added"},Jm={type:"removed"},Rs={type:"childadded",child:null},vc={type:"childremoved",child:null};class Mt extends xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ym++}),this.uuid=Vn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new P,t=new wn,n=new In,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Oe},normalMatrix:{value:new Ye}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new np,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.multiply(As),this}rotateOnWorldAxis(e,t){return As.setFromAxisAngle(e,t),this.quaternion.premultiply(As),this}rotateX(e){return this.rotateOnAxis(Wu,e)}rotateY(e){return this.rotateOnAxis(Xu,e)}rotateZ(e){return this.rotateOnAxis(qu,e)}translateOnAxis(e,t){return Vu.copy(e).applyQuaternion(this.quaternion),this.position.add(Vu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Wu,e)}translateY(e){return this.translateOnAxis(Xu,e)}translateZ(e){return this.translateOnAxis(qu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ci.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fo.copy(e):Fo.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ci.lookAt(Er,Fo,this.up):ci.lookAt(Fo,Er,this.up),this.quaternion.setFromRotationMatrix(ci),i&&(ci.extractRotation(i.matrixWorld),As.setFromRotationMatrix(ci),this.quaternion.premultiply(As.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ku),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jm),vc.child=e,this.dispatchEvent(vc),vc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ci.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ci.multiply(e.parent.matrixWorld)),e.applyMatrix4(ci),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ku),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,e,$m),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Zm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}Mt.DEFAULT_UP=new P(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fn=new P,li=new P,yc=new P,hi=new P,Cs=new P,Ps=new P,ju=new P,_c=new P,Mc=new P,bc=new P,Sc=new ct,wc=new ct,Tc=new ct;class Cn{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Fn.subVectors(e,t),i.cross(Fn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Fn.subVectors(i,t),li.subVectors(n,t),yc.subVectors(e,t);const o=Fn.dot(Fn),a=Fn.dot(li),c=Fn.dot(yc),l=li.dot(li),h=li.dot(yc),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(l*c-a*h)*d,m=(o*h-a*c)*d;return r.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(e,t,n,i,r,o,a,c){return this.getBarycoord(e,t,n,i,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(o,hi.y),c.addScaledVector(a,hi.z),c)}static getInterpolatedAttribute(e,t,n,i,r,o){return Sc.setScalar(0),wc.setScalar(0),Tc.setScalar(0),Sc.fromBufferAttribute(e,t),wc.fromBufferAttribute(e,n),Tc.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Sc,r.x),o.addScaledVector(wc,r.y),o.addScaledVector(Tc,r.z),o}static isFrontFacing(e,t,n,i){return Fn.subVectors(n,t),li.subVectors(e,t),Fn.cross(li).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Fn.cross(li).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Cn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Cn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return Cn.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return Cn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Cn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,r=this.c;let o,a;Cs.subVectors(i,n),Ps.subVectors(r,n),_c.subVectors(e,n);const c=Cs.dot(_c),l=Ps.dot(_c);if(c<=0&&l<=0)return t.copy(n);Mc.subVectors(e,i);const h=Cs.dot(Mc),u=Ps.dot(Mc);if(h>=0&&u<=h)return t.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Cs,o);bc.subVectors(e,r);const f=Cs.dot(bc),m=Ps.dot(bc);if(m>=0&&f<=m)return t.copy(r);const g=f*l-c*m;if(g<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Ps,a);const x=h*m-f*u;if(x<=0&&u-h>=0&&f-m>=0)return ju.subVectors(r,i),a=(u-h)/(u-h+(f-m)),t.copy(i).addScaledVector(ju,a);const p=1/(x+g+d);return o=g*p,a=d*p,t.copy(n).addScaledVector(Cs,o).addScaledVector(Ps,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},zo={h:0,s:0,l:0};function Ec(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class re{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=at.workingColorSpace){if(e=kh(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ec(o,r,e+1/3),this.g=Ec(o,r,e),this.b=Ec(o,r,e-1/3)}return at.toWorkingColorSpace(this,i),this}setStyle(e,t=Tt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tt){const n=ip[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tt){return at.fromWorkingColorSpace(tn.copy(this),e),Math.round(Qe(tn.r*255,0,255))*65536+Math.round(Qe(tn.g*255,0,255))*256+Math.round(Qe(tn.b*255,0,255))}getHexString(e=Tt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(tn.copy(this),t);const n=tn.r,i=tn.g,r=tn.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=Tt){at.fromWorkingColorSpace(tn.copy(this),e);const t=tn.r,n=tn.g,i=tn.b;return e!==Tt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(zo);const n=Kr(Ii.h,zo.h,t),i=Kr(Ii.s,zo.s,t),r=Kr(Ii.l,zo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new re;re.NAMES=ip;let Qm=0;class bn extends xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=Vn(),this.name="",this.type="Material",this.blending=Js,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ml,this.blendDst=gl,this.blendEquation=as,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new re(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ml&&(n.blendSrc=this.blendSrc),this.blendDst!==gl&&(n.blendDst=this.blendDst),this.blendEquation!==as&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Du&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ft extends bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Bt=new P,Bo=new le;let eg=0;class Jt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:eg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ql,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Bo.fromBufferAttribute(this,t),Bo.applyMatrix3(e),this.setXY(t,Bo.x,Bo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix3(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Bn(t,this.array)),t}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Bn(t,this.array)),t}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Bn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Bn(t,this.array)),t}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),r=vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ql&&(e.usage=this.usage),e}}class Uh extends Jt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class sp extends Jt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class Ve extends Jt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let tg=0;const An=new Oe,Ac=new Mt,Ls=new P,_n=new Ei,Ar=new Ei,Xt=new P;class pt extends xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=Vn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ep(e)?sp:Uh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ye().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return Ac.lookAt(e),Ac.updateMatrix(),this.applyMatrix4(Ac.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,r=e.length;i<r;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ve(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const r=t[n];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const n=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];Ar.setFromBufferAttribute(a),this.morphTargetsRelative?(Xt.addVectors(_n.min,Ar.min),_n.expandByPoint(Xt),Xt.addVectors(_n.max,Ar.max),_n.expandByPoint(Xt)):(_n.expandByPoint(Ar.min),_n.expandByPoint(Ar.max))}_n.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Xt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Xt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Xt.fromBufferAttribute(a,l),c&&(Ls.fromBufferAttribute(e,l),Xt.add(Ls)),i=Math.max(i,n.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Jt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new P,c[R]=new P;const l=new P,h=new P,u=new P,d=new le,f=new le,m=new le,g=new P,x=new P;function p(R,b,M){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,b),m.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),m.sub(d);const C=1/(f.x*m.y-m.x*f.y);isFinite(C)&&(g.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(C),x.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(C),a[R].add(g),a[b].add(g),a[M].add(g),c[R].add(x),c[b].add(x),c[M].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,b=_.length;R<b;++R){const M=_[R],C=M.start,U=M.count;for(let N=C,B=C+U;N<B;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const v=new P,y=new P,T=new P,w=new P;function E(R){T.fromBufferAttribute(i,R),w.copy(T);const b=a[R];v.copy(b),v.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(w,b);const C=y.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,C)}for(let R=0,b=_.length;R<b;++R){const M=_[R],C=M.start,U=M.count;for(let N=C,B=C+U;N<B;N+=3)E(e.getX(N+0)),E(e.getX(N+1)),E(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Jt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new P,r=new P,o=new P,a=new P,c=new P,l=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),g=e.getX(d+1),x=e.getX(d+2);i.fromBufferAttribute(t,m),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,x),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Xt.fromBufferAttribute(e,t),Xt.normalize(),e.setXYZ(t,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(a,c){const l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h);let f=0,m=0;for(let g=0,x=c.length;g<x;g++){a.isInterleavedBufferAttribute?f=c[g]*a.data.stride+a.offset:f=c[g]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Jt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new pt,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=e(c,n);t.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){const d=l[h],f=e(d,n);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const l=n[c];e.data.attributes[c]=l.toJSON(e.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(i[c]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let l=0,h=o.length;l<h;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yu=new Oe,Zi=new ja,Ho=new Kn,$u=new P,Go=new P,Vo=new P,Wo=new P,Rc=new P,Xo=new P,Zu=new P,qo=new P;class tt extends Mt{constructor(e=new pt,t=new Ft){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(r&&a){Xo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],u=r[c];h!==0&&(Rc.fromBufferAttribute(u,e),o?Xo.addScaledVector(Rc,h):Xo.addScaledVector(Rc.sub(t),h))}t.add(Xo)}return t}raycast(e,t){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ho.copy(n.boundingSphere),Ho.applyMatrix4(r),Zi.copy(e.ray).recast(e.near),!(Ho.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(Ho,$u)===null||Zi.origin.distanceToSquared($u)>(e.far-e.near)**2))&&(Yu.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(Yu),!(n.boundingBox!==null&&Zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){const x=d[m],p=o[x.materialIndex],_=Math.max(x.start,f.start),v=Math.min(a.count,Math.min(x.start+x.count,f.start+f.count));for(let y=_,T=v;y<T;y+=3){const w=a.getX(y),E=a.getX(y+1),R=a.getX(y+2);i=Ko(this,p,e,n,l,h,u,w,E,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),g=Math.min(a.count,f.start+f.count);for(let x=m,p=g;x<p;x+=3){const _=a.getX(x),v=a.getX(x+1),y=a.getX(x+2);i=Ko(this,o,e,n,l,h,u,_,v,y),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,g=d.length;m<g;m++){const x=d[m],p=o[x.materialIndex],_=Math.max(x.start,f.start),v=Math.min(c.count,Math.min(x.start+x.count,f.start+f.count));for(let y=_,T=v;y<T;y+=3){const w=y,E=y+1,R=y+2;i=Ko(this,p,e,n,l,h,u,w,E,R),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=x.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),g=Math.min(c.count,f.start+f.count);for(let x=m,p=g;x<p;x+=3){const _=x,v=x+1,y=x+2;i=Ko(this,o,e,n,l,h,u,_,v,y),i&&(i.faceIndex=Math.floor(x/3),t.push(i))}}}}function ng(s,e,t,n,i,r,o,a){let c;if(e.side===jt?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,e.side===bi,a),c===null)return null;qo.copy(a),qo.applyMatrix4(s.matrixWorld);const l=t.ray.origin.distanceTo(qo);return l<t.near||l>t.far?null:{distance:l,point:qo.clone(),object:s}}function Ko(s,e,t,n,i,r,o,a,c,l){s.getVertexPosition(a,Go),s.getVertexPosition(c,Vo),s.getVertexPosition(l,Wo);const h=ng(s,e,t,n,Go,Vo,Wo,Zu);if(h){const u=new P;Cn.getBarycoord(Zu,Go,Vo,Wo,u),i&&(h.uv=Cn.getInterpolatedAttribute(i,a,c,l,u,new le)),r&&(h.uv1=Cn.getInterpolatedAttribute(r,a,c,l,u,new le)),o&&(h.normal=Cn.getInterpolatedAttribute(o,a,c,l,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new P,materialIndex:0};Cn.getNormal(Go,Vo,Wo,d.normal),h.face=d,h.barycoord=u}return h}class mn extends pt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],u=[];let d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,r,4),m("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ve(l,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(u,2));function m(g,x,p,_,v,y,T,w,E,R,b){const M=y/E,C=T/R,U=y/2,N=T/2,B=w/2,W=E+1,V=R+1;let Z=0,H=0;const ie=new P;for(let he=0;he<V;he++){const pe=he*C-N;for(let ve=0;ve<W;ve++){const Be=ve*M-U;ie[g]=Be*_,ie[x]=pe*v,ie[p]=B,l.push(ie.x,ie.y,ie.z),ie[g]=0,ie[x]=0,ie[p]=w>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push(ve/E),u.push(1-he/R),Z+=1}}for(let he=0;he<R;he++)for(let pe=0;pe<E;pe++){const ve=d+pe+W*he,Be=d+pe+W*(he+1),K=d+(pe+1)+W*(he+1),ue=d+(pe+1)+W*he;c.push(ve,Be,ue),c.push(Be,K,ue),H+=6}a.addGroup(f,H,b),f+=H,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ur(s){const e={};for(const t in s){e[t]={};for(const n in s[t]){const i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function cn(s){const e={};for(let t=0;t<s.length;t++){const n=ur(s[t]);for(const i in n)e[i]=n[i]}return e}function ig(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function rp(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const sg={clone:ur,merge:cn};var rg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,og=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ti extends bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rg,this.fragmentShader=og,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=ig(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class op extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Di=new P,Ju=new le,Qu=new le;class hn extends op{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(qr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(qr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,Ju,Qu),t.subVectors(Qu,Ju)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(qr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,t-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Is=-90,Ds=1;class ag extends Mt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new hn(Is,Ds,e,t);i.layers=this.layers,this.add(i);const r=new hn(Is,Ds,e,t);r.layers=this.layers,this.add(r);const o=new hn(Is,Ds,e,t);o.layers=this.layers,this.add(o);const a=new hn(Is,Ds,e,t);a.layers=this.layers,this.add(a);const c=new hn(Is,Ds,e,t);c.layers=this.layers,this.add(c);const l=new hn(Is,Ds,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,c]=t;for(const l of t)this.remove(l);if(e===xi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ka)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,c),e.setRenderTarget(n,4,i),e.render(t,l),n.texture.generateMipmaps=g,e.setRenderTarget(n,5,i),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class ap extends Ht{constructor(e,t,n,i,r,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:or,super(e,t,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cg extends ms{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new ap(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new mn(5,5,5),r=new ti({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:jt,blending:Gi});r.uniforms.tEquirect.value=t;const o=new tt(i,r),a=t.minFilter;return t.minFilter===gi&&(t.minFilter=Mn),new ag(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}}class At extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const lg={type:"move"};class Cc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new At,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new At,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new At,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(const g of e.hand.values()){const x=t.getJointPose(g,n),p=this._getHandJoint(l,g);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lg)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new At;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}class Oh{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new re(e),this.near=t,this.far=n}clone(){return new Oh(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class hg extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class cp{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ql,this.updateRanges=[],this.version=0,this.uuid=Vn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Vn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const an=new P;class ro{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Bn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=vt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=vt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Bn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Bn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Bn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Bn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=vt(t,this.array),n=vt(n,this.array),i=vt(i,this.array),r=vt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Jt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ro(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class lp extends bn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let ks;const Rr=new P,Ns=new P,Us=new P,Os=new le,Cr=new le,hp=new Oe,jo=new P,Pr=new P,Yo=new P,ed=new le,Pc=new le,td=new le;class up extends Mt{constructor(e=new lp){if(super(),this.isSprite=!0,this.type="Sprite",ks===void 0){ks=new pt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new cp(t,5);ks.setIndex([0,1,2,0,2,3]),ks.setAttribute("position",new ro(n,3,0,!1)),ks.setAttribute("uv",new ro(n,2,3,!1))}this.geometry=ks,this.material=e,this.center=new le(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ns.setFromMatrixScale(this.matrixWorld),hp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Us.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ns.multiplyScalar(-Us.z);const n=this.material.rotation;let i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));const o=this.center;$o(jo.set(-.5,-.5,0),Us,o,Ns,i,r),$o(Pr.set(.5,-.5,0),Us,o,Ns,i,r),$o(Yo.set(.5,.5,0),Us,o,Ns,i,r),ed.set(0,0),Pc.set(1,0),td.set(1,1);let a=e.ray.intersectTriangle(jo,Pr,Yo,!1,Rr);if(a===null&&($o(Pr.set(-.5,.5,0),Us,o,Ns,i,r),Pc.set(0,1),a=e.ray.intersectTriangle(jo,Yo,Pr,!1,Rr),a===null))return;const c=e.ray.origin.distanceTo(Rr);c<e.near||c>e.far||t.push({distance:c,point:Rr.clone(),uv:Cn.getInterpolation(Rr,jo,Pr,Yo,ed,Pc,td,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function $o(s,e,t,n,i,r){Os.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Cr.x=r*Os.x-i*Os.y,Cr.y=i*Os.x+r*Os.y):Cr.copy(Os),s.copy(e),s.x+=Cr.x,s.y+=Cr.y,s.applyMatrix4(hp)}const nd=new P,id=new ct,sd=new ct,ug=new P,rd=new Oe,Zo=new P,Lc=new Kn,od=new Oe,Ic=new ja;class eh extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cu,this.bindMatrix=new Oe,this.bindMatrixInverse=new Oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ei),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zo),this.boundingBox.expandByPoint(Zo)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Kn),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Zo),this.boundingSphere.expandByPoint(Zo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Lc.copy(this.boundingSphere),Lc.applyMatrix4(i),e.ray.intersectsSphere(Lc)!==!1&&(od.copy(i).invert(),Ic.copy(e.ray).applyMatrix4(od),!(this.boundingBox!==null&&Ic.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ic)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Cu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===cm?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,i=this.geometry;id.fromBufferAttribute(i.attributes.skinIndex,e),sd.fromBufferAttribute(i.attributes.skinWeight,e),nd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){const o=sd.getComponent(r);if(o!==0){const a=id.getComponent(r);rd.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ug.copy(nd).applyMatrix4(rd),o)}}return t.applyMatrix4(this.bindMatrixInverse)}}class Fh extends Mt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class zh extends Ht{constructor(e=null,t=1,n=1,i,r,o,a,c,l=sn,h=sn,u,d){super(null,o,a,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const ad=new Oe,dg=new Oe;class Ya{constructor(e=[],t=[]){this.uuid=Vn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new Oe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){const a=e[r]?e[r].matrixWorld:dg;ad.multiplyMatrices(a,t[r]),ad.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Ya(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new zh(t,e,e,Pn,Hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){const r=e.bones[n];let o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Fh),this.bones.push(o),this.boneInverses.push(new Oe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){const o=t[i];e.bones.push(o.uuid);const a=n[i];e.boneInverses.push(a.toArray())}return e}}class Wi extends Jt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Fs=new Oe,cd=new Oe,Jo=[],ld=new Ei,fg=new Oe,Lr=new tt,Ir=new Kn;class Wn extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,fg)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ei),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),ld.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(ld)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),Ir.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){const n=this.matrixWorld,i=this.count;if(Lr.geometry=this.geometry,Lr.material=this.material,Lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(n),e.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Fs),cd.multiplyMatrices(n,Fs),Lr.matrixWorld=cd,Lr.raycast(e,Jo);for(let o=0,a=Jo.length;o<a;o++){const c=Jo[o];c.instanceId=r,c.object=this,t.push(c)}Jo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new zh(new Float32Array(i*this.count),i,this.count,qa,Hn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Dc=new P,pg=new P,mg=new Ye;class ss{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=Dc.subVectors(n,t).cross(pg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Dc),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||mg.getNormalMatrix(e),i=this.coplanarPoint(Dc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ji=new Kn,Qo=new P;class Bh{constructor(e=new ss,t=new ss,n=new ss,i=new ss,r=new ss,o=new ss){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xi){const n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],f=i[8],m=i[9],g=i[10],x=i[11],p=i[12],_=i[13],v=i[14],y=i[15];if(n[0].setComponents(c-r,d-l,x-f,y-p).normalize(),n[1].setComponents(c+r,d+l,x+f,y+p).normalize(),n[2].setComponents(c+o,d+h,x+m,y+_).normalize(),n[3].setComponents(c-o,d-h,x-m,y-_).normalize(),n[4].setComponents(c-a,d-u,x-g,y-v).normalize(),t===xi)n[5].setComponents(c+a,d+u,x+g,y+v).normalize();else if(t===ka)n[5].setComponents(a,u,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Qo.x=i.normal.x>0?e.max.x:e.min.x,Qo.y=i.normal.y>0?e.max.y:e.min.y,Qo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Qo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class $a extends bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new re(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Na=new P,Ua=new P,hd=new Oe,Dr=new ja,ea=new Kn,kc=new P,ud=new P;class Hh extends Mt{constructor(e=new pt,t=new $a){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Na.fromBufferAttribute(t,i-1),Ua.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Na.distanceTo(Ua);e.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(i),ea.radius+=r,e.ray.intersectsSphere(ea)===!1)return;hd.copy(i).invert(),Dr.copy(e.ray).applyMatrix4(hd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let g=f,x=m-1;g<x;g+=l){const p=h.getX(g),_=h.getX(g+1),v=ta(this,e,Dr,c,p,_,g);v&&t.push(v)}if(this.isLineLoop){const g=h.getX(m-1),x=h.getX(f),p=ta(this,e,Dr,c,g,x,m-1);p&&t.push(p)}}else{const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let g=f,x=m-1;g<x;g+=l){const p=ta(this,e,Dr,c,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=ta(this,e,Dr,c,m-1,f,m-1);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ta(s,e,t,n,i,r,o){const a=s.geometry.attributes.position;if(Na.fromBufferAttribute(a,i),Ua.fromBufferAttribute(a,r),t.distanceSqToSegment(Na,Ua,kc,ud)>n)return;kc.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(kc);if(!(l<e.near||l>e.far))return{distance:l,point:ud.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}const dd=new P,fd=new P;class Za extends Hh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)dd.fromBufferAttribute(t,i),fd.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+dd.distanceTo(fd);e.setAttribute("lineDistance",new Ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class gg extends Hh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class Gh extends bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new re(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const pd=new Oe,th=new ja,na=new Kn,ia=new P;class dp extends Mt{constructor(e=new pt,t=new Gh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(i),na.radius+=r,e.ray.intersectsSphere(na)===!1)return;pd.copy(i).invert(),th.copy(e.ray).applyMatrix4(pd);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let m=d,g=f;m<g;m++){const x=l.getX(m);ia.fromBufferAttribute(u,x),md(ia,x,c,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let m=d,g=f;m<g;m++)ia.fromBufferAttribute(u,m),md(ia,m,c,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function md(s,e,t,n,i,r,o){const a=th.distanceSqToPoint(s);if(a<t){const c=new P;th.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class Ai extends Ht{constructor(e,t,n,i,r,o,a,c,l){super(e,t,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fp extends Ht{constructor(e,t,n,i,r,o,a,c,l,h=Qs){if(h!==Qs&&h!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Qs&&(n=ps),n===void 0&&h===lr&&(n=cr),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:sn,this.minFilter=c!==void 0?c:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Nh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class ni{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){const t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const n=this.getLengths();let i=0;const r=n.length;let o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,f=(o-h)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=t||(o.isVector2?new le:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){const n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){const n=new P,i=[],r=[],o=[],a=new P,c=new Oe;for(let f=0;f<=e;f++){const m=f/e;i[f]=this.getTangentAt(m,new P)}r[0]=new P,o[0]=new P;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const m=Math.acos(Qe(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Qe(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Vh extends ni{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new le){const n=t,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class xg extends Vh{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Wh(){let s=0,e=0,t=0,n=0;function i(r,o,a,c){s=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,i(o,a,d,f)},calc:function(r){const o=r*r,a=o*r;return s+e*r+t*o+n*a}}}const sa=new P,Nc=new Wh,Uc=new Wh,Oc=new Wh;class pp extends ni{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){const n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(sa.subVectors(i[0],i[1]).add(i[0]),l=sa);const u=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(sa.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=sa),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(d),f),x=Math.pow(d.distanceToSquared(h),f);g<1e-4&&(g=1),m<1e-4&&(m=g),x<1e-4&&(x=g),Nc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,g,x),Uc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,g,x),Oc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,g,x)}else this.curveType==="catmullrom"&&(Nc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Uc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Oc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(Nc.calc(c),Uc.calc(c),Oc.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function gd(s,e,t,n,i){const r=(n-e)*.5,o=(i-t)*.5,a=s*s,c=s*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*s+t}function vg(s,e){const t=1-s;return t*t*e}function yg(s,e){return 2*(1-s)*s*e}function _g(s,e){return s*s*e}function jr(s,e,t,n){return vg(s,e)+yg(s,t)+_g(s,n)}function Mg(s,e){const t=1-s;return t*t*t*e}function bg(s,e){const t=1-s;return 3*t*t*s*e}function Sg(s,e){return 3*(1-s)*s*s*e}function wg(s,e){return s*s*s*e}function Yr(s,e,t,n,i){return Mg(s,e)+bg(s,t)+Sg(s,n)+wg(s,i)}class mp extends ni{constructor(e=new le,t=new le,n=new le,i=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new le){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yr(e,i.x,r.x,o.x,a.x),Yr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Tg extends ni{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){const n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Yr(e,i.x,r.x,o.x,a.x),Yr(e,i.y,r.y,o.y,a.y),Yr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class gp extends ni{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Eg extends ni{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){const n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xp extends ni{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(jr(e,i.x,r.x,o.x),jr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class vp extends ni{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){const n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(jr(e,i.x,r.x,o.x),jr(e,i.y,r.y,o.y),jr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yp extends ni{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){const n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(gd(a,c.x,l.x,h.x,u.x),gd(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(i.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){const i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){const i=e.points[t];this.points.push(new le().fromArray(i))}return this}}var nh=Object.freeze({__proto__:null,ArcCurve:xg,CatmullRomCurve3:pp,CubicBezierCurve:mp,CubicBezierCurve3:Tg,EllipseCurve:Vh,LineCurve:gp,LineCurve3:Eg,QuadraticBezierCurve:xp,QuadraticBezierCurve3:vp,SplineCurve:yp});class Ag extends ni{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nh[n](t,e))}return this}getPoint(e,t){const n=e*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){const i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){const i=e.curves[t];this.curves.push(new nh[i.type]().fromJSON(i))}return this}}class Rg extends Ag{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const n=new gp(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){const r=new xp(this.currentPoint.clone(),new le(e,t),new le(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){const a=new mp(this.currentPoint.clone(),new le(e,t),new le(n,i),new le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),n=new yp(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,i,r,o,a,c),this}absellipse(e,t,n,i,r,o,a,c){const l=new Vh(e,t,n,i,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ja extends pt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Qe(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/t,u=new P,d=new le,f=new P,m=new P,g=new P;let x=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:x=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-x,f.z=p*0,g.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:x=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-x,f.z=p*0,m.copy(f),f.x+=g.x,f.y+=g.y,f.z+=g.z,f.normalize(),c.push(f.x,f.y,f.z),g.copy(m)}for(let _=0;_<=t;_++){const v=n+_*h*i,y=Math.sin(v),T=Math.cos(v);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*y,u.y=e[w].y,u.z=e[w].x*T,o.push(u.x,u.y,u.z),d.x=_/t,d.y=w/(e.length-1),a.push(d.x,d.y);const E=c[3*w+0]*y,R=c[3*w+1],b=c[3*w+0]*T;l.push(E,R,b)}}for(let _=0;_<t;_++)for(let v=0;v<e.length-1;v++){const y=v+_*e.length,T=y,w=y+e.length,E=y+e.length+1,R=y+1;r.push(T,w,R),r.push(E,R,w)}this.setIndex(r),this.setAttribute("position",new Ve(o,3)),this.setAttribute("uv",new Ve(a,2)),this.setAttribute("normal",new Ve(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ja(e.points,e.segments,e.phiStart,e.phiLength)}}class Qa extends Ja{constructor(e=1,t=1,n=4,i=8){const r=new Rg;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:n,radialSegments:i}}static fromJSON(e){return new Qa(e.radius,e.length,e.capSegments,e.radialSegments)}}class ec extends pt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);const r=[],o=[],a=[],c=[],l=new P,h=new le;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=n+u/t*i;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ve(o,3)),this.setAttribute("normal",new Ve(a,3)),this.setAttribute("uv",new Ve(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ec(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class xn extends pt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],u=[],d=[],f=[];let m=0;const g=[],x=n/2;let p=0;_(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(f,2));function _(){const y=new P,T=new P;let w=0;const E=(t-e)/n;for(let R=0;R<=r;R++){const b=[],M=R/r,C=M*(t-e)+e;for(let U=0;U<=i;U++){const N=U/i,B=N*c+a,W=Math.sin(B),V=Math.cos(B);T.x=C*W,T.y=-M*n+x,T.z=C*V,u.push(T.x,T.y,T.z),y.set(W,E,V).normalize(),d.push(y.x,y.y,y.z),f.push(N,1-M),b.push(m++)}g.push(b)}for(let R=0;R<i;R++)for(let b=0;b<r;b++){const M=g[b][R],C=g[b+1][R],U=g[b+1][R+1],N=g[b][R+1];(e>0||b!==0)&&(h.push(M,C,N),w+=3),(t>0||b!==r-1)&&(h.push(C,U,N),w+=3)}l.addGroup(p,w,0),p+=w}function v(y){const T=m,w=new le,E=new P;let R=0;const b=y===!0?e:t,M=y===!0?1:-1;for(let U=1;U<=i;U++)u.push(0,x*M,0),d.push(0,M,0),f.push(.5,.5),m++;const C=m;for(let U=0;U<=i;U++){const B=U/i*c+a,W=Math.cos(B),V=Math.sin(B);E.x=b*V,E.y=x*M,E.z=b*W,u.push(E.x,E.y,E.z),d.push(0,M,0),w.x=W*.5+.5,w.y=V*.5*M+.5,f.push(w.x,w.y),m++}for(let U=0;U<i;U++){const N=T+U,B=C+U;y===!0?h.push(B,B+1,N):h.push(B+1,B,N),R+=3}l.addGroup(p,R,y===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class gs extends xn{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new gs(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class _o extends pt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(r.slice(),3)),this.setAttribute("uv",new Ve(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(_){const v=new P,y=new P,T=new P;for(let w=0;w<t.length;w+=3)f(t[w+0],v),f(t[w+1],y),f(t[w+2],T),c(v,y,T,_)}function c(_,v,y,T){const w=T+1,E=[];for(let R=0;R<=w;R++){E[R]=[];const b=_.clone().lerp(y,R/w),M=v.clone().lerp(y,R/w),C=w-R;for(let U=0;U<=C;U++)U===0&&R===w?E[R][U]=b:E[R][U]=b.clone().lerp(M,U/C)}for(let R=0;R<w;R++)for(let b=0;b<2*(w-R)-1;b++){const M=Math.floor(b/2);b%2===0?(d(E[R][M+1]),d(E[R+1][M]),d(E[R][M])):(d(E[R][M+1]),d(E[R+1][M+1]),d(E[R+1][M]))}}function l(_){const v=new P;for(let y=0;y<r.length;y+=3)v.x=r[y+0],v.y=r[y+1],v.z=r[y+2],v.normalize().multiplyScalar(_),r[y+0]=v.x,r[y+1]=v.y,r[y+2]=v.z}function h(){const _=new P;for(let v=0;v<r.length;v+=3){_.x=r[v+0],_.y=r[v+1],_.z=r[v+2];const y=x(_)/2/Math.PI+.5,T=p(_)/Math.PI+.5;o.push(y,1-T)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){const v=o[_+0],y=o[_+2],T=o[_+4],w=Math.max(v,y,T),E=Math.min(v,y,T);w>.9&&E<.1&&(v<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),T<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function f(_,v){const y=_*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function m(){const _=new P,v=new P,y=new P,T=new P,w=new le,E=new le,R=new le;for(let b=0,M=0;b<r.length;b+=9,M+=6){_.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),w.set(o[M+0],o[M+1]),E.set(o[M+2],o[M+3]),R.set(o[M+4],o[M+5]),T.copy(_).add(v).add(y).divideScalar(3);const C=x(T);g(w,M+0,_,C),g(E,M+2,v,C),g(R,M+4,y,C)}}function g(_,v,y,T){T<0&&_.x===1&&(o[v]=_.x-1),y.x===0&&y.z===0&&(o[v]=T/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _o(e.vertices,e.indices,e.radius,e.details)}}class Xh extends _o{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Xh(e.radius,e.detail)}}class Cg{static triangulate(e,t,n=2){const i=t&&t.length,r=i?t[0]*n:e.length;let o=_p(e,0,r,n,!0);const a=[];if(!o||o.next===o.prev)return a;let c,l,h,u,d,f,m;if(i&&(o=kg(e,t,o,n)),e.length>80*n){c=h=e[0],l=u=e[1];for(let g=n;g<r;g+=n)d=e[g],f=e[g+1],d<c&&(c=d),f<l&&(l=f),d>h&&(h=d),f>u&&(u=f);m=Math.max(h-c,u-l),m=m!==0?32767/m:0}return oo(o,a,n,c,l,m,0),a}}function _p(s,e,t,n,i){let r,o;if(i===Xg(s,e,t,n)>0)for(r=e;r<t;r+=n)o=xd(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=xd(r,s[r],s[r+1],o);return o&&tc(o,o.next)&&(co(o),o=o.next),o}function xs(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(tc(t,t.next)||Ct(t.prev,t,t.next)===0)){if(co(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function oo(s,e,t,n,i,r,o){if(!s)return;!o&&r&&zg(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?Lg(s,n,i,r):Pg(s)){e.push(c.i/t|0),e.push(s.i/t|0),e.push(l.i/t|0),co(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Ig(xs(s),e,t),oo(s,e,t,n,i,r,2)):o===2&&Dg(s,e,t,n,i,r):oo(xs(s),e,t,n,i,r,1);break}}}function Pg(s){const e=s.prev,t=s,n=s.next;if(Ct(e,t,n)>=0)return!1;const i=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,u=a<c?a<l?a:l:c<l?c:l,d=i>r?i>o?i:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l;let m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&$s(i,a,r,c,o,l,m.x,m.y)&&Ct(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Lg(s,e,t,n){const i=s.prev,r=s,o=s.next;if(Ct(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,u=r.y,d=o.y,f=a<c?a<l?a:l:c<l?c:l,m=h<u?h<d?h:d:u<d?u:d,g=a>c?a>l?a:l:c>l?c:l,x=h>u?h>d?h:d:u>d?u:d,p=ih(f,m,e,t,n),_=ih(g,x,e,t,n);let v=s.prevZ,y=s.nextZ;for(;v&&v.z>=p&&y&&y.z<=_;){if(v.x>=f&&v.x<=g&&v.y>=m&&v.y<=x&&v!==i&&v!==o&&$s(a,h,c,u,l,d,v.x,v.y)&&Ct(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=g&&y.y>=m&&y.y<=x&&y!==i&&y!==o&&$s(a,h,c,u,l,d,y.x,y.y)&&Ct(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=g&&v.y>=m&&v.y<=x&&v!==i&&v!==o&&$s(a,h,c,u,l,d,v.x,v.y)&&Ct(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=g&&y.y>=m&&y.y<=x&&y!==i&&y!==o&&$s(a,h,c,u,l,d,y.x,y.y)&&Ct(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ig(s,e,t){let n=s;do{const i=n.prev,r=n.next.next;!tc(i,r)&&Mp(i,n,n.next,r)&&ao(i,r)&&ao(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),co(n),co(n.next),n=s=r),n=n.next}while(n!==s);return xs(n)}function Dg(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gg(o,a)){let c=bp(o,a);o=xs(o,o.next),c=xs(c,c.next),oo(o,e,t,n,i,r,0),oo(c,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function kg(s,e,t,n){const i=[];let r,o,a,c,l;for(r=0,o=e.length;r<o;r++)a=e[r]*n,c=r<o-1?e[r+1]*n:s.length,l=_p(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Hg(l));for(i.sort(Ng),r=0;r<i.length;r++)t=Ug(i[r],t);return t}function Ng(s,e){return s.x-e.x}function Ug(s,e){const t=Og(s,e);if(!t)return e;const n=bp(t,s);return xs(n,n.next),xs(t,t.next)}function Og(s,e){let t=e,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){const d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,u;t=i;do r>=t.x&&t.x>=c&&r!==t.x&&$s(o<l?r:n,o,c,l,o<l?n:r,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(r-t.x),ao(t,s)&&(u<h||u===h&&(t.x>i.x||t.x===i.x&&Fg(i,t)))&&(i=t,h=u)),t=t.next;while(t!==a);return i}function Fg(s,e){return Ct(s.prev,s,e.prev)<0&&Ct(e.next,s,s.next)<0}function zg(s,e,t,n){let i=s;do i.z===0&&(i.z=ih(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Bg(i)}function Bg(s){let e,t,n,i,r,o,a,c,l=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,l*=2}while(o>1);return s}function ih(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function Hg(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function $s(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Gg(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Vg(s,e)&&(ao(s,e)&&ao(e,s)&&Wg(s,e)&&(Ct(s.prev,s,e.prev)||Ct(s,e.prev,e))||tc(s,e)&&Ct(s.prev,s,s.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function tc(s,e){return s.x===e.x&&s.y===e.y}function Mp(s,e,t,n){const i=oa(Ct(s,e,t)),r=oa(Ct(s,e,n)),o=oa(Ct(t,n,s)),a=oa(Ct(t,n,e));return!!(i!==r&&o!==a||i===0&&ra(s,t,e)||r===0&&ra(s,n,e)||o===0&&ra(t,s,n)||a===0&&ra(t,e,n))}function ra(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function oa(s){return s>0?1:s<0?-1:0}function Vg(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Mp(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function ao(s,e){return Ct(s.prev,s,s.next)<0?Ct(s,e,s.next)>=0&&Ct(s,s.prev,e)>=0:Ct(s,e,s.prev)<0||Ct(s,s.next,e)<0}function Wg(s,e){let t=s,n=!1;const i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function bp(s,e){const t=new sh(s.i,s.x,s.y),n=new sh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function xd(s,e,t,n){const i=new sh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function co(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function sh(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Xg(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Oa{static area(e){const t=e.length;let n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return Oa.area(e)<0}static triangulateShape(e,t){const n=[],i=[],r=[];vd(e),yd(n,e);let o=e.length;t.forEach(vd);for(let c=0;c<t.length;c++)i.push(o),o+=t[c].length,yd(n,t[c]);const a=Cg.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function vd(s){const e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function yd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}class nc extends _o{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new nc(e.radius,e.detail)}}class qh extends _o{constructor(e=1,t=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new qh(e.radius,e.detail)}}class dn extends pt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,u=e/a,d=t/c,f=[],m=[],g=[],x=[];for(let p=0;p<h;p++){const _=p*d-o;for(let v=0;v<l;v++){const y=v*u-r;m.push(y,-_,0),g.push(0,0,1),x.push(v/a),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){const v=_+l*p,y=_+l*(p+1),T=_+1+l*(p+1),w=_+1+l*p;f.push(v,y,w),f.push(y,T,w)}this.setIndex(f),this.setAttribute("position",new Ve(m,3)),this.setAttribute("normal",new Ve(g,3)),this.setAttribute("uv",new Ve(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dn(e.width,e.height,e.widthSegments,e.heightSegments)}}class Nt extends pt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],u=new P,d=new P,f=[],m=[],g=[],x=[];for(let p=0;p<=n;p++){const _=[],v=p/n;let y=0;p===0&&o===0?y=.5/t:p===n&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){const w=T/t;u.x=-e*Math.cos(i+w*r)*Math.sin(o+v*a),u.y=e*Math.cos(o+v*a),u.z=e*Math.sin(i+w*r)*Math.sin(o+v*a),m.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),x.push(w+y,1-v),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){const v=h[p][_+1],y=h[p][_],T=h[p+1][_],w=h[p+1][_+1];(p!==0||o>0)&&f.push(v,y,w),(p!==n-1||c<Math.PI)&&f.push(y,T,w)}this.setIndex(f),this.setAttribute("position",new Ve(m,3)),this.setAttribute("normal",new Ve(g,3)),this.setAttribute("uv",new Ve(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class rn extends pt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new P,u=new P,d=new P;for(let f=0;f<=n;f++)for(let m=0;m<=i;m++){const g=m/i*r,x=f/n*Math.PI*2;u.x=(e+t*Math.cos(x))*Math.cos(g),u.y=(e+t*Math.cos(x))*Math.sin(g),u.z=t*Math.sin(x),a.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/i),l.push(f/n)}for(let f=1;f<=n;f++)for(let m=1;m<=i;m++){const g=(i+1)*f+m-1,x=(i+1)*(f-1)+m-1,p=(i+1)*(f-1)+m,_=(i+1)*f+m;o.push(g,x,_),o.push(x,p,_)}this.setIndex(o),this.setAttribute("position",new Ve(a,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rn(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Kh extends pt{constructor(e=new vp(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};const o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new P,c=new P,l=new le;let h=new P;const u=[],d=[],f=[],m=[];g(),this.setIndex(m),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(d,3)),this.setAttribute("uv",new Ve(f,2));function g(){for(let v=0;v<t;v++)x(v);x(r===!1?t:0),_(),p()}function x(v){h=e.getPointAt(v/t,h);const y=o.normals[v],T=o.binormals[v];for(let w=0;w<=i;w++){const E=w/i*Math.PI*2,R=Math.sin(E),b=-Math.cos(E);c.x=b*y.x+R*T.x,c.y=b*y.y+R*T.y,c.z=b*y.z+R*T.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=t;v++)for(let y=1;y<=i;y++){const T=(i+1)*(v-1)+(y-1),w=(i+1)*v+(y-1),E=(i+1)*v+y,R=(i+1)*(v-1)+y;m.push(T,w,R),m.push(w,E,R)}}function _(){for(let v=0;v<=t;v++)for(let y=0;y<=i;y++)l.x=v/t,l.y=y/i,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Kh(new nh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class Mo extends bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new re(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ka,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ii extends Mo{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new re(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new re(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new re(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Sp extends bn{constructor(e){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new re(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ka,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.gradientMap=e.gradientMap,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}class Dn extends bn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new re(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new re(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ka,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Ah,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class wp extends bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=um,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class qg extends bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function aa(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Kg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function jg(s){function e(i,r){return s[i]-s[r]}const t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function _d(s,e,t){const n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){const a=t[r]*e;for(let c=0;c!==e;++c)i[o++]=s[a+c]}return i}function Tp(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}class bo{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){const a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){const a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Yg extends bo{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Pu,endingEnd:Pu}}intervalChanged_(e,t,n){const i=this.parameterPositions;let r=e-2,o=e+1,a=i[r],c=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lu:r=e,a=2*t-n;break;case Iu:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Lu:o=e,c=2*n-t;break;case Iu:o=1,c=n+i[1]-i[0];break;default:o=e-1,c=t}const l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-t)/(i-t),g=m*m,x=g*m,p=-d*x+2*d*g-d*m,_=(1+d)*x+(-1.5-2*d)*g+(-.5+d)*m+1,v=(-1-f)*x+(1.5+f)*g+.5*m,y=f*x-f*g;for(let T=0;T!==a;++T)r[T]=p*o[h+T]+_*o[l+T]+v*o[c+T]+y*o[u+T];return r}}class $g extends bo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(i-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}}class Zg extends bo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}}class si{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=aa(t,this.TimeBufferType),this.values=aa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:aa(e.times,Array),values:aa(e.values,Array)};const i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Zg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new $g(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yg(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case no:t=this.InterpolantFactoryMethodDiscrete;break;case io:t=this.InterpolantFactoryMethodLinear;break;case lc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return no;case this.InterpolantFactoryMethodLinear:return io;case this.InterpolantFactoryMethodSmooth:return lc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){const n=this.times,i=n.length;let r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(i!==void 0&&Kg(i))for(let a=0,c=i.length;a!==c;++a){const l=i[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===lc,r=e.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(i)c=!0;else{const u=a*n,d=u-n,f=u+n;for(let m=0;m!==n;++m){const g=t[u+m];if(g!==t[d+m]||g!==t[f+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];const u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}}si.prototype.TimeBufferType=Float32Array;si.prototype.ValueBufferType=Float32Array;si.prototype.DefaultInterpolation=io;class vr extends si{constructor(e,t,n){super(e,t,n)}}vr.prototype.ValueTypeName="bool";vr.prototype.ValueBufferType=Array;vr.prototype.DefaultInterpolation=no;vr.prototype.InterpolantFactoryMethodLinear=void 0;vr.prototype.InterpolantFactoryMethodSmooth=void 0;class Ep extends si{}Ep.prototype.ValueTypeName="color";class dr extends si{}dr.prototype.ValueTypeName="number";class Jg extends bo{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(i-t);let l=e*a;for(let h=l+a;l!==h;l+=4)In.slerpFlat(r,0,o,l-a,o,l,c);return r}}class fr extends si{InterpolantFactoryMethodLinear(e){return new Jg(this.times,this.values,this.getValueSize(),e)}}fr.prototype.ValueTypeName="quaternion";fr.prototype.InterpolantFactoryMethodSmooth=void 0;class yr extends si{constructor(e,t,n){super(e,t,n)}}yr.prototype.ValueTypeName="string";yr.prototype.ValueBufferType=Array;yr.prototype.DefaultInterpolation=no;yr.prototype.InterpolantFactoryMethodLinear=void 0;yr.prototype.InterpolantFactoryMethodSmooth=void 0;class pr extends si{}pr.prototype.ValueTypeName="vector";class Qg{constructor(e="",t=-1,n=[],i=lm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Vn(),this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(t1(n[o]).scale(i));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){const t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(si.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){const r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const h=jg(c);c=_d(c,1,h),l=_d(l,1,h),!i&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new dr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){const l=e[a],h=l.name.match(r);if(h&&h.length>1){const u=h[1];let d=i[u];d||(i[u]=d=[]),d.push(l)}}const o=[];for(const a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,d,f,m,g){if(f.length!==0){const x=[],p=[];Tp(f,x,p,m),x.length!==0&&g.push(new u(d,x,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode;let c=e.length||-1;const l=e.hierarchy||[];for(let u=0;u<l.length;u++){const d=l[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let g=0;g<d[m].morphTargets.length;g++)f[d[m].morphTargets[g]]=-1;for(const g in f){const x=[],p=[];for(let _=0;_!==d[m].morphTargets.length;++_){const v=d[m];x.push(v.time),p.push(v.morphTarget===g?1:0)}i.push(new dr(".morphTargetInfluence["+g+"]",x,p))}c=f.length*o}else{const f=".bones["+t[u].name+"]";n(pr,f+".position",d,"pos",i),n(fr,f+".quaternion",d,"rot",i),n(pr,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,a)}resetDuration(){const e=this.tracks;let t=0;for(let n=0,i=e.length;n!==i;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function e1(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return dr;case"vector":case"vector2":case"vector3":case"vector4":return pr;case"color":return Ep;case"quaternion":return fr;case"bool":case"boolean":return vr;case"string":return yr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function t1(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=e1(s.type);if(s.times===void 0){const t=[],n=[];Tp(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}const Hi={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class n1{constructor(e,t,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){const u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){const f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}}const i1=new n1;class _r{constructor(e){this.manager=e!==void 0?e:i1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}_r.DEFAULT_MATERIAL_NAME="__DEFAULT";const ui={};class s1 extends Error{constructor(e,t){super(e),this.response=t}}class Ap extends _r{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Hi.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(ui[e]!==void 0){ui[e].push({onLoad:t,onProgress:n,onError:i});return}ui[e]=[],ui[e].push({onLoad:t,onProgress:n,onError:i});const o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=ui[e],u=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0;let g=0;const x=new ReadableStream({start(p){_();function _(){u.read().then(({done:v,value:y})=>{if(v)p.close();else{g+=y.byteLength;const T=new ProgressEvent("progress",{lengthComputable:m,loaded:g,total:f});for(let w=0,E=h.length;w<E;w++){const R=h[w];R.onProgress&&R.onProgress(T)}p.enqueue(y),_()}},v=>{p.error(v)})}}});return new Response(x)}else throw new s1(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Hi.add(e,l);const h=ui[e];delete ui[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=ui[e];if(h===void 0)throw this.manager.itemError(e),l;delete ui[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}class r1 extends _r{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Hi.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;const a=so("img");function c(){h(),Hi.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),i&&i(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}}class Rp extends _r{constructor(e){super(e)}load(e,t,n,i){const r=new Ht,o=new r1(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}}class ic extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new re(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class o1 extends ic{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new re(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Fc=new Oe,Md=new P,bd=new P;class jh{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bh,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Md.setFromMatrixPosition(e.matrixWorld),t.position.copy(Md),bd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bd),t.updateMatrixWorld(),Fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class a1 extends jh{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,n=hr*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Cp extends ic{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new a1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Sd=new Oe,kr=new P,zc=new P;class c1 extends jh{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new le(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),kr.setFromMatrixPosition(e.matrixWorld),n.position.copy(kr),zc.copy(n.position),zc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(zc),n.updateMatrixWorld(),i.makeTranslation(-kr.x,-kr.y,-kr.z),Sd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Sd)}}class l1 extends ic{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new c1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Yh extends op{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=i+t,c=i-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class h1 extends jh{constructor(){super(new Yh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rh extends ic{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new h1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class $r{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}class u1 extends pt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}class d1 extends _r{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,o=Hi.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}const a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;const c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Hi.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){i&&i(l),Hi.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Hi.add(e,c),r.manager.itemStart(e)}}class f1 extends hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const $h="\\[\\]\\.:\\/",p1=new RegExp("["+$h+"]","g"),Zh="[^"+$h+"]",m1="[^"+$h.replace("\\.","")+"]",g1=/((?:WC+[\/:])*)/.source.replace("WC",Zh),x1=/(WCOD+)?/.source.replace("WCOD",m1),v1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zh),y1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zh),_1=new RegExp("^"+g1+x1+v1+y1+"$"),M1=["material","materials","bones","map"];class b1{constructor(e,t,n){const i=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class yt{constructor(e,t,n){this.path=t,this.parsedPath=n||yt.parseTrackName(t),this.node=yt.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new yt.Composite(e,t,n):new yt(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(p1,"")}static parseTrackName(e){const t=_1.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);M1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===t||a.uuid===t)return a;const c=n(a.children);if(c)return c}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,i=t.propertyName;let r=t.propertyIndex;if(e||(e=yt.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}const o=e[i];if(o===void 0){const l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}yt.Composite=b1;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function wd(s,e,t,n){const i=S1(n);switch(t){case Xf:return s*e;case Kf:return s*e;case jf:return s*e*2;case qa:return s*e/i.components*i.byteLength;case Lh:return s*e/i.components*i.byteLength;case Yf:return s*e*2/i.components*i.byteLength;case Ih:return s*e*2/i.components*i.byteLength;case qf:return s*e*3/i.components*i.byteLength;case Pn:return s*e*4/i.components*i.byteLength;case Dh:return s*e*4/i.components*i.byteLength;case xa:case va:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case ya:case _a:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Al:case Cl:return Math.max(s,16)*Math.max(e,8)/4;case El:case Rl:return Math.max(s,8)*Math.max(e,8)/2;case Pl:case Ll:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Il:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case kl:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Ul:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Fl:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case zl:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Hl:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Gl:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Vl:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case ql:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Ma:case Kl:case jl:return Math.ceil(s/4)*Math.ceil(e/4)*16;case $f:case Yl:return Math.ceil(s/4)*Math.ceil(e/4)*8;case $l:case Zl:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function S1(s){switch(s){case wi:case Gf:return{byteLength:1,components:1};case to:case Vf:case yo:return{byteLength:2,components:1};case Ch:case Ph:return{byteLength:2,components:4};case ps:case Rh:case Hn:return{byteLength:4,components:1};case Wf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Eh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Eh);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Pp(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function w1(s){const e=new WeakMap;function t(a,c){const l=a.array,h=a.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,a),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){const m=u[d],g=u[f];g.start<=m.start+m.count+1?m.count=Math.max(m.count,g.start+g.count-m.start):(++d,u[d]=g)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){const g=u[f];s.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(s.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}var T1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E1=`#ifdef USE_ALPHAHASH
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
#endif`,A1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L1=`#ifdef USE_AOMAP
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
#endif`,I1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D1=`#ifdef USE_BATCHING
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
#endif`,k1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F1=`#ifdef USE_IRIDESCENCE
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
#endif`,z1=`#ifdef USE_BUMPMAP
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
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,X1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,q1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,K1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,j1=`#define PI 3.141592653589793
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
} // validated`,Y1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,$1=`vec3 transformedNormal = objectNormal;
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
#endif`,Z1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tx="gl_FragColor = linearToOutputTexel( gl_FragColor );",nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rx=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ux=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dx=`#ifdef USE_GRADIENTMAP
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
}`,fx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,px=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gx=`uniform bool receiveShadow;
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
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,vx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bx=`PhysicalMaterial material;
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
#endif`,Sx=`struct PhysicalMaterial {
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
}`,wx=`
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
#endif`,Tx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ex=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ax=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Px=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kx=`#if defined( USE_POINTS_UV )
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
#endif`,Nx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Fx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bx=`#ifdef USE_MORPHTARGETS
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
#endif`,Hx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Vx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Kx=`#ifdef USE_NORMALMAP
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
#endif`,jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Yx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$x=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ev=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lv=`float getShadowMask() {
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
}`,hv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uv=`#ifdef USE_SKINNING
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
#endif`,dv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fv=`#ifdef USE_SKINNING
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
#endif`,pv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vv=`#ifdef USE_TRANSMISSION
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
#endif`,yv=`#ifdef USE_TRANSMISSION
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
#endif`,_v=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tv=`uniform sampler2D t2D;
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Av=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pv=`#include <common>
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
}`,Lv=`#if DEPTH_PACKING == 3200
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
}`,Iv=`#define DISTANCE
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
}`,Dv=`#define DISTANCE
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
}`,kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Nv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Uv=`uniform float scale;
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
}`,Ov=`uniform vec3 diffuse;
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
}`,Fv=`#include <common>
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
}`,zv=`uniform vec3 diffuse;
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
}`,Bv=`#define LAMBERT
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
}`,Hv=`#define LAMBERT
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
}`,Gv=`#define MATCAP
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
}`,Vv=`#define MATCAP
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
}`,Wv=`#define NORMAL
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
}`,Xv=`#define NORMAL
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
}`,qv=`#define PHONG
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
}`,Kv=`#define PHONG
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
}`,jv=`#define STANDARD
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
}`,Yv=`#define STANDARD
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
}`,$v=`#define TOON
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
}`,Zv=`#define TOON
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
}`,Jv=`uniform float size;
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
}`,Qv=`uniform vec3 diffuse;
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
}`,ey=`#include <common>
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
}`,ty=`uniform vec3 color;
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
}`,ny=`uniform float rotation;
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
}`,iy=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:T1,alphahash_pars_fragment:E1,alphamap_fragment:A1,alphamap_pars_fragment:R1,alphatest_fragment:C1,alphatest_pars_fragment:P1,aomap_fragment:L1,aomap_pars_fragment:I1,batching_pars_vertex:D1,batching_vertex:k1,begin_vertex:N1,beginnormal_vertex:U1,bsdfs:O1,iridescence_fragment:F1,bumpmap_pars_fragment:z1,clipping_planes_fragment:B1,clipping_planes_pars_fragment:H1,clipping_planes_pars_vertex:G1,clipping_planes_vertex:V1,color_fragment:W1,color_pars_fragment:X1,color_pars_vertex:q1,color_vertex:K1,common:j1,cube_uv_reflection_fragment:Y1,defaultnormal_vertex:$1,displacementmap_pars_vertex:Z1,displacementmap_vertex:J1,emissivemap_fragment:Q1,emissivemap_pars_fragment:ex,colorspace_fragment:tx,colorspace_pars_fragment:nx,envmap_fragment:ix,envmap_common_pars_fragment:sx,envmap_pars_fragment:rx,envmap_pars_vertex:ox,envmap_physical_pars_fragment:xx,envmap_vertex:ax,fog_vertex:cx,fog_pars_vertex:lx,fog_fragment:hx,fog_pars_fragment:ux,gradientmap_pars_fragment:dx,lightmap_pars_fragment:fx,lights_lambert_fragment:px,lights_lambert_pars_fragment:mx,lights_pars_begin:gx,lights_toon_fragment:vx,lights_toon_pars_fragment:yx,lights_phong_fragment:_x,lights_phong_pars_fragment:Mx,lights_physical_fragment:bx,lights_physical_pars_fragment:Sx,lights_fragment_begin:wx,lights_fragment_maps:Tx,lights_fragment_end:Ex,logdepthbuf_fragment:Ax,logdepthbuf_pars_fragment:Rx,logdepthbuf_pars_vertex:Cx,logdepthbuf_vertex:Px,map_fragment:Lx,map_pars_fragment:Ix,map_particle_fragment:Dx,map_particle_pars_fragment:kx,metalnessmap_fragment:Nx,metalnessmap_pars_fragment:Ux,morphinstance_vertex:Ox,morphcolor_vertex:Fx,morphnormal_vertex:zx,morphtarget_pars_vertex:Bx,morphtarget_vertex:Hx,normal_fragment_begin:Gx,normal_fragment_maps:Vx,normal_pars_fragment:Wx,normal_pars_vertex:Xx,normal_vertex:qx,normalmap_pars_fragment:Kx,clearcoat_normal_fragment_begin:jx,clearcoat_normal_fragment_maps:Yx,clearcoat_pars_fragment:$x,iridescence_pars_fragment:Zx,opaque_fragment:Jx,packing:Qx,premultiplied_alpha_fragment:ev,project_vertex:tv,dithering_fragment:nv,dithering_pars_fragment:iv,roughnessmap_fragment:sv,roughnessmap_pars_fragment:rv,shadowmap_pars_fragment:ov,shadowmap_pars_vertex:av,shadowmap_vertex:cv,shadowmask_pars_fragment:lv,skinbase_vertex:hv,skinning_pars_vertex:uv,skinning_vertex:dv,skinnormal_vertex:fv,specularmap_fragment:pv,specularmap_pars_fragment:mv,tonemapping_fragment:gv,tonemapping_pars_fragment:xv,transmission_fragment:vv,transmission_pars_fragment:yv,uv_pars_fragment:_v,uv_pars_vertex:Mv,uv_vertex:bv,worldpos_vertex:Sv,background_vert:wv,background_frag:Tv,backgroundCube_vert:Ev,backgroundCube_frag:Av,cube_vert:Rv,cube_frag:Cv,depth_vert:Pv,depth_frag:Lv,distanceRGBA_vert:Iv,distanceRGBA_frag:Dv,equirect_vert:kv,equirect_frag:Nv,linedashed_vert:Uv,linedashed_frag:Ov,meshbasic_vert:Fv,meshbasic_frag:zv,meshlambert_vert:Bv,meshlambert_frag:Hv,meshmatcap_vert:Gv,meshmatcap_frag:Vv,meshnormal_vert:Wv,meshnormal_frag:Xv,meshphong_vert:qv,meshphong_frag:Kv,meshphysical_vert:jv,meshphysical_frag:Yv,meshtoon_vert:$v,meshtoon_frag:Zv,points_vert:Jv,points_frag:Qv,shadow_vert:ey,shadow_frag:ty,sprite_vert:ny,sprite_frag:iy},me={common:{diffuse:{value:new re(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ye}},envmap:{envMap:{value:null},envMapRotation:{value:new Ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ye},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new re(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new re(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0},uvTransform:{value:new Ye}},sprite:{diffuse:{value:new re(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ye},alphaMap:{value:null},alphaMapTransform:{value:new Ye},alphaTest:{value:0}}},Jn={basic:{uniforms:cn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:cn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new re(0)}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:cn([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new re(0)},specular:{value:new re(1118481)},shininess:{value:30}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:cn([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new re(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:cn([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new re(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:cn([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:cn([me.points,me.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:cn([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:cn([me.common,me.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:cn([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:cn([me.sprite,me.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new Ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ye}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distanceRGBA:{uniforms:cn([me.common,me.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distanceRGBA_vert,fragmentShader:Je.distanceRGBA_frag},shadow:{uniforms:cn([me.lights,me.fog,{color:{value:new re(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Jn.physical={uniforms:cn([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ye},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ye},sheen:{value:0},sheenColor:{value:new re(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ye},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ye},attenuationDistance:{value:0},attenuationColor:{value:new re(0)},specularColor:{value:new re(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ye},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ye}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};const ca={r:0,b:0,g:0},Qi=new wn,sy=new Oe;function ry(s,e,t,n,i,r,o){const a=new re(0);let c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function g(v){let y=!1;const T=m(v);T===null?p(a,c):T&&T.isColor&&(p(T,1),y=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function x(v,y){const T=m(y);T&&(T.isCubeTexture||T.mapping===Xa)?(h===void 0&&(h=new tt(new mn(1,1,1),new ti({name:"BackgroundCubeMaterial",uniforms:ur(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Qi.copy(y.backgroundRotation),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sy.makeRotationFromEuler(Qi)),h.material.toneMapped=at.getTransfer(T.colorSpace)!==bt,(u!==T||d!==T.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,f=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new tt(new dn(2,2),new ti({name:"BackgroundMaterial",uniforms:ur(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=at.getTransfer(T.colorSpace)!==bt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,y){v.getRGB(ca,rp(s)),n.buffers.color.setClear(ca.r,ca.g,ca.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:g,addToRenderList:x,dispose:_}}function oy(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(M,C,U,N,B){let W=!1;const V=u(N,U,C);r!==V&&(r=V,l(r.object)),W=f(M,N,U,B),W&&m(M,N,U,B),B!==null&&e.update(B,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(M,C,U,N),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,C,U){const N=U.wireframe===!0;let B=n[M.id];B===void 0&&(B={},n[M.id]=B);let W=B[C.id];W===void 0&&(W={},B[C.id]=W);let V=W[N];return V===void 0&&(V=d(c()),W[N]=V),V}function d(M){const C=[],U=[],N=[];for(let B=0;B<t;B++)C[B]=0,U[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:U,attributeDivisors:N,object:M,attributes:{},index:null}}function f(M,C,U,N){const B=r.attributes,W=C.attributes;let V=0;const Z=U.getAttributes();for(const H in Z)if(Z[H].location>=0){const he=B[H];let pe=W[H];if(pe===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor)),he===void 0||he.attribute!==pe||pe&&he.data!==pe.data)return!0;V++}return r.attributesNum!==V||r.index!==N}function m(M,C,U,N){const B={},W=C.attributes;let V=0;const Z=U.getAttributes();for(const H in Z)if(Z[H].location>=0){let he=W[H];he===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(he=M.instanceColor));const pe={};pe.attribute=he,he&&he.data&&(pe.data=he.data),B[H]=pe,V++}r.attributes=B,r.attributesNum=V,r.index=N}function g(){const M=r.newAttributes;for(let C=0,U=M.length;C<U;C++)M[C]=0}function x(M){p(M,0)}function p(M,C){const U=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;U[M]=1,N[M]===0&&(s.enableVertexAttribArray(M),N[M]=1),B[M]!==C&&(s.vertexAttribDivisor(M,C),B[M]=C)}function _(){const M=r.newAttributes,C=r.enabledAttributes;for(let U=0,N=C.length;U<N;U++)C[U]!==M[U]&&(s.disableVertexAttribArray(U),C[U]=0)}function v(M,C,U,N,B,W,V){V===!0?s.vertexAttribIPointer(M,C,U,B,W):s.vertexAttribPointer(M,C,U,N,B,W)}function y(M,C,U,N){g();const B=N.attributes,W=U.getAttributes(),V=C.defaultAttributeValues;for(const Z in W){const H=W[Z];if(H.location>=0){let ie=B[Z];if(ie===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),ie!==void 0){const he=ie.normalized,pe=ie.itemSize,ve=e.get(ie);if(ve===void 0)continue;const Be=ve.buffer,K=ve.type,ue=ve.bytesPerElement,Se=K===s.INT||K===s.UNSIGNED_INT||ie.gpuType===Rh;if(ie.isInterleavedBufferAttribute){const ce=ie.data,Te=ce.stride,Pe=ie.offset;if(ce.isInstancedInterleavedBuffer){for(let ne=0;ne<H.locationSize;ne++)p(H.location+ne,ce.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ne=0;ne<H.locationSize;ne++)x(H.location+ne);s.bindBuffer(s.ARRAY_BUFFER,Be);for(let ne=0;ne<H.locationSize;ne++)v(H.location+ne,pe/H.locationSize,K,he,Te*ue,(Pe+pe/H.locationSize*ne)*ue,Se)}else{if(ie.isInstancedBufferAttribute){for(let ce=0;ce<H.locationSize;ce++)p(H.location+ce,ie.meshPerAttribute);M.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ce=0;ce<H.locationSize;ce++)x(H.location+ce);s.bindBuffer(s.ARRAY_BUFFER,Be);for(let ce=0;ce<H.locationSize;ce++)v(H.location+ce,pe/H.locationSize,K,he,pe*ue,pe/H.locationSize*ce*ue,Se)}}else if(V!==void 0){const he=V[Z];if(he!==void 0)switch(he.length){case 2:s.vertexAttrib2fv(H.location,he);break;case 3:s.vertexAttrib3fv(H.location,he);break;case 4:s.vertexAttrib4fv(H.location,he);break;default:s.vertexAttrib1fv(H.location,he)}}}}_()}function T(){R();for(const M in n){const C=n[M];for(const U in C){const N=C[U];for(const B in N)h(N[B].object),delete N[B];delete C[U]}delete n[M]}}function w(M){if(n[M.id]===void 0)return;const C=n[M.id];for(const U in C){const N=C[U];for(const B in N)h(N[B].object),delete N[B];delete C[U]}delete n[M.id]}function E(M){for(const C in n){const U=n[C];if(U[M.id]===void 0)continue;const N=U[M.id];for(const B in N)h(N[B].object),delete N[B];delete U[M.id]}}function R(){b(),o=!0,r!==i&&(r=i,l(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:x,disableUnusedAttributes:_}}function ay(s,e,t){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];t.update(f,n,1)}function c(l,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)o(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g]*d[g];t.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function cy(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const E=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(E){return!(E!==Pn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){const R=E===yo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==wi&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Hn&&!R)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:g,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:T,maxSamples:w}}function ly(s){const e=this;let t=null,n=0,i=!1,r=!1;const o=new ss,a=new Ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||i;return i=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const m=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,p=s.get(u);if(!i||m===null||m.length===0||r&&!x)r?h(null):l();else{const _=r?0:n,v=_*4;let y=p.clippingState||null;c.value=y,y=h(m,d,v,f);for(let T=0;T!==v;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,m){const g=u!==null?u.length:0;let x=null;if(g!==0){if(x=c.value,m!==!0||x===null){const p=f+g*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(x===null||x.length<p)&&(x=new Float32Array(p));for(let v=0,y=f;v!==g;++v,y+=4)o.copy(u[v]).applyMatrix4(_,a),o.normal.toArray(x,y),x[y+3]=o.constant}c.value=x,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,x}}function hy(s){let e=new WeakMap;function t(o,a){return a===wl?o.mapping=or:a===Tl&&(o.mapping=ar),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===wl||a===Tl)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new cg(c.height);return l.fromEquirectangularTexture(s,o),e.set(o,l),o.addEventListener("dispose",i),t(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}const Zs=4,Td=[.125,.215,.35,.446,.526,.582],cs=20,Bc=new Yh,Ed=new re;let Hc=null,Gc=0,Vc=0,Wc=!1;const rs=(1+Math.sqrt(5))/2,zs=1/rs,Ad=[new P(-rs,zs,0),new P(rs,zs,0),new P(-zs,0,rs),new P(zs,0,rs),new P(0,rs,-zs),new P(0,rs,zs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],uy=new P;class Rd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100,r={}){const{size:o=256,position:a=uy}=r;Hc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,n,i,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ld(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hc,Gc,Vc),this._renderer.xr.enabled=Wc,e.scissorTest=!1,la(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===or||e.mapping===ar?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Vc=this._renderer.getActiveMipmapLevel(),Wc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:yo,format:Pn,colorSpace:un,depthBuffer:!1},i=Cd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cd(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dy(r)),this._blurMaterial=fy(r,e,t)}return i}_compileMaterial(e){const t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,Bc)}_sceneToCubeUV(e,t,n,i,r){const c=new hn(90,1,t,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Ed),u.toneMapping=Vi,u.autoClear=!1;const m=new Ft({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),g=new tt(new mn,m);let x=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,x=!0):(m.color.copy(Ed),x=!0);for(let _=0;_<6;_++){const v=_%3;v===0?(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[_],r.y,r.z)):v===1?(c.up.set(0,0,l[_]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[_],r.z)):(c.up.set(0,l[_],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[_]));const y=this._cubeSize;la(i,v*y,_>2?y:0,y,y),u.setRenderTarget(i),x&&u.render(g,c),u.render(e,c)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===or||e.mapping===ar;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ld()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pd());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;la(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Bc)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ad[(i-r-1)%Ad.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new tt(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*cs-1),g=r/m,x=isFinite(r)?1+Math.floor(h*g):cs;x>cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${cs}`);const p=[];let _=0;for(let E=0;E<cs;++E){const R=E/g,b=Math.exp(-R*R/2);p.push(b),E===0?_+=b:E<x&&(_+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/_;d.envMap.value=e.texture,d.samples.value=x,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:v}=this;d.dTheta.value=m,d.mipInt.value=v-n;const y=this._sizeLods[i],T=3*y*(i>v-Zs?i-v+Zs:0),w=4*(this._cubeSize-y);la(t,T,w,3*y,2*y),c.setRenderTarget(t),c.render(u,Bc)}}function dy(s){const e=[],t=[],n=[];let i=s;const r=s-Zs+1+Td.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);t.push(a);let c=1/a;o>s-Zs?c=Td[o-s+Zs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,g=3,x=2,p=1,_=new Float32Array(g*m*f),v=new Float32Array(x*m*f),y=new Float32Array(p*m*f);for(let w=0;w<f;w++){const E=w%3*2/3-1,R=w>2?0:-1,b=[E,R,0,E+2/3,R,0,E+2/3,R+1,0,E,R,0,E+2/3,R+1,0,E,R+1,0];_.set(b,g*m*w),v.set(d,x*m*w);const M=[w,w,w,w,w,w];y.set(M,p*m*w)}const T=new pt;T.setAttribute("position",new Jt(_,g)),T.setAttribute("uv",new Jt(v,x)),T.setAttribute("faceIndex",new Jt(y,p)),e.push(T),i>Zs&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Cd(s,e,t){const n=new ms(s,e,t);return n.texture.mapping=Xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function la(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function fy(s,e,t){const n=new Float32Array(cs),i=new P(0,1,0);return new ti({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Pd(){return new ti({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Ld(){return new ti({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Jh(){return`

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
	`}function py(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===wl||c===Tl,h=c===or||c===ar;if(l||h){let u=e.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Rd(s)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&i(f)?(t===null&&(t=new Rd(s)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function my(s){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&is("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function gy(s,e,t,n){const i={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function c(u){const d=u.attributes;for(const f in d)e.update(d[f],s.ARRAY_BUFFER)}function l(u){const d=[],f=u.index,m=u.attributes.position;let g=0;if(f!==null){const _=f.array;g=f.version;for(let v=0,y=_.length;v<y;v+=3){const T=_[v+0],w=_[v+1],E=_[v+2];d.push(T,w,w,E,E,T)}}else if(m!==void 0){const _=m.array;g=m.version;for(let v=0,y=_.length/3-1;v<y;v+=3){const T=v+0,w=v+1,E=v+2;d.push(T,w,w,E,E,T)}}else return;const x=new(ep(d)?sp:Uh)(d,1);x.version=g;const p=r.get(u);p&&e.remove(p),r.set(u,x)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function xy(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function l(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*o,m),t.update(f,n,m))}function h(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let x=0;for(let p=0;p<m;p++)x+=f[p];t.update(x,n,1)}function u(d,f,m,g){if(m===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],g[p]);else{x.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,g,0,m);let p=0;for(let _=0;_<m;_++)p+=f[_]*g[_];t.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vy(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function yy(s,e,t){const n=new WeakMap,i=new ct;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let b=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let v=0;f===!0&&(v=1),m===!0&&(v=2),g===!0&&(v=3);let y=a.attributes.position.count*v,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const w=new Float32Array(y*T*4*u),E=new tp(w,y,T,u);E.type=Hn,E.needsUpdate=!0;const R=v*4;for(let M=0;M<u;M++){const C=x[M],U=p[M],N=_[M],B=y*T*4*M;for(let W=0;W<C.count;W++){const V=W*R;f===!0&&(i.fromBufferAttribute(C,W),w[B+V+0]=i.x,w[B+V+1]=i.y,w[B+V+2]=i.z,w[B+V+3]=0),m===!0&&(i.fromBufferAttribute(U,W),w[B+V+4]=i.x,w[B+V+5]=i.y,w[B+V+6]=i.z,w[B+V+7]=0),g===!0&&(i.fromBufferAttribute(N,W),w[B+V+8]=i.x,w[B+V+9]=i.y,w[B+V+10]=i.z,w[B+V+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:E,size:new le(y,T)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];const m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function _y(s,e,t,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=e.get(c,h);if(i.get(u)!==l&&(e.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}const Lp=new Ht,Id=new fp(1,1),Ip=new tp,Dp=new Xm,kp=new ap,Dd=[],kd=[],Nd=new Float32Array(16),Ud=new Float32Array(9),Od=new Float32Array(4);function Mr(s,e,t){const n=s[0];if(n<=0||n>0)return s;const i=e*t;let r=Dd[i];if(r===void 0&&(r=new Float32Array(i),Dd[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Vt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Wt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function sc(s,e){let t=kd[e];t===void 0&&(t=new Int32Array(e),kd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function My(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function by(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2fv(this.addr,e),Wt(t,e)}}function Sy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;s.uniform3fv(this.addr,e),Wt(t,e)}}function wy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4fv(this.addr,e),Wt(t,e)}}function Ty(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Od.set(n),s.uniformMatrix2fv(this.addr,!1,Od),Wt(t,n)}}function Ey(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Ud.set(n),s.uniformMatrix3fv(this.addr,!1,Ud),Wt(t,n)}}function Ay(s,e){const t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Nd.set(n),s.uniformMatrix4fv(this.addr,!1,Nd),Wt(t,n)}}function Ry(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Cy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2iv(this.addr,e),Wt(t,e)}}function Py(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;s.uniform3iv(this.addr,e),Wt(t,e)}}function Ly(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4iv(this.addr,e),Wt(t,e)}}function Iy(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Dy(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;s.uniform2uiv(this.addr,e),Wt(t,e)}}function ky(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;s.uniform3uiv(this.addr,e),Wt(t,e)}}function Ny(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;s.uniform4uiv(this.addr,e),Wt(t,e)}}function Uy(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Id.compareFunction=Qf,r=Id):r=Lp,t.setTexture2D(e||r,i)}function Oy(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Dp,i)}function Fy(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||kp,i)}function zy(s,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Ip,i)}function By(s){switch(s){case 5126:return My;case 35664:return by;case 35665:return Sy;case 35666:return wy;case 35674:return Ty;case 35675:return Ey;case 35676:return Ay;case 5124:case 35670:return Ry;case 35667:case 35671:return Cy;case 35668:case 35672:return Py;case 35669:case 35673:return Ly;case 5125:return Iy;case 36294:return Dy;case 36295:return ky;case 36296:return Ny;case 35678:case 36198:case 36298:case 36306:case 35682:return Uy;case 35679:case 36299:case 36307:return Oy;case 35680:case 36300:case 36308:case 36293:return Fy;case 36289:case 36303:case 36311:case 36292:return zy}}function Hy(s,e){s.uniform1fv(this.addr,e)}function Gy(s,e){const t=Mr(e,this.size,2);s.uniform2fv(this.addr,t)}function Vy(s,e){const t=Mr(e,this.size,3);s.uniform3fv(this.addr,t)}function Wy(s,e){const t=Mr(e,this.size,4);s.uniform4fv(this.addr,t)}function Xy(s,e){const t=Mr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function qy(s,e){const t=Mr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Ky(s,e){const t=Mr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function jy(s,e){s.uniform1iv(this.addr,e)}function Yy(s,e){s.uniform2iv(this.addr,e)}function $y(s,e){s.uniform3iv(this.addr,e)}function Zy(s,e){s.uniform4iv(this.addr,e)}function Jy(s,e){s.uniform1uiv(this.addr,e)}function Qy(s,e){s.uniform2uiv(this.addr,e)}function e_(s,e){s.uniform3uiv(this.addr,e)}function t_(s,e){s.uniform4uiv(this.addr,e)}function n_(s,e,t){const n=this.cache,i=e.length,r=sc(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Lp,r[o])}function i_(s,e,t){const n=this.cache,i=e.length,r=sc(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Dp,r[o])}function s_(s,e,t){const n=this.cache,i=e.length,r=sc(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||kp,r[o])}function r_(s,e,t){const n=this.cache,i=e.length,r=sc(t,i);Vt(n,r)||(s.uniform1iv(this.addr,r),Wt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Ip,r[o])}function o_(s){switch(s){case 5126:return Hy;case 35664:return Gy;case 35665:return Vy;case 35666:return Wy;case 35674:return Xy;case 35675:return qy;case 35676:return Ky;case 5124:case 35670:return jy;case 35667:case 35671:return Yy;case 35668:case 35672:return $y;case 35669:case 35673:return Zy;case 5125:return Jy;case 36294:return Qy;case 36295:return e_;case 36296:return t_;case 35678:case 36198:case 36298:case 36306:case 35682:return n_;case 35679:case 36299:case 36307:return i_;case 35680:case 36300:case 36308:case 36293:return s_;case 36289:case 36303:case 36311:case 36292:return r_}}class a_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=By(t.type)}}class c_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o_(t.type)}}class l_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(e,t[a.id],n)}}}const Xc=/(\w+)(\])?(\[|\.)?/g;function Fd(s,e){s.seq.push(e),s.map[e.id]=e}function h_(s,e,t){const n=s.name,i=n.length;for(Xc.lastIndex=0;;){const r=Xc.exec(n),o=Xc.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Fd(t,l===void 0?new a_(a,s,e):new c_(a,s,e));break}else{let u=t.map[a];u===void 0&&(u=new l_(a),Fd(t,u)),t=u}}}class ba{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);h_(r,o,this)}}setValue(e,t,n,i){const r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,r=e.length;i!==r;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function zd(s,e,t){const n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}const u_=37297;let d_=0;function f_(s,e){const t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const Bd=new Ye;function p_(s){at._getMatrix(Bd,at.workingColorSpace,s);const e=`mat3( ${Bd.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(s)){case Da:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Hd(s,e,t){const n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+f_(s.getShaderSource(e),o)}else return i}function m_(s,e){const t=p_(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function g_(s,e){let t;switch(e){case nm:t="Linear";break;case im:t="Reinhard";break;case sm:t="Cineon";break;case zf:t="ACESFilmic";break;case om:t="AgX";break;case am:t="Neutral";break;case rm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ha=new P;function x_(){at.getLuminanceCoefficients(ha);const s=ha.x.toFixed(4),e=ha.y.toFixed(4),t=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hr).join(`
`)}function y_(s){const e=[];for(const t in s){const n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function __(s,e){const t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(e,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Hr(s){return s!==""}function Gd(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Vd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const M_=/^[ \t]*#include +<([\w\d./]+)>/gm;function oh(s){return s.replace(M_,S_)}const b_=new Map;function S_(s,e){let t=Je[e];if(t===void 0){const n=b_.get(e);if(n!==void 0)t=Je[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return oh(t)}const w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wd(s){return s.replace(w_,T_)}function T_(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Xd(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function E_(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Of?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Ff?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===fi&&(e="SHADOWMAP_TYPE_VSM"),e}function A_(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case or:case ar:e="ENVMAP_TYPE_CUBE";break;case Xa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function R_(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ar:e="ENVMAP_MODE_REFRACTION";break}return e}function C_(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Ah:e="ENVMAP_BLENDING_MULTIPLY";break;case em:e="ENVMAP_BLENDING_MIX";break;case tm:e="ENVMAP_BLENDING_ADD";break}return e}function P_(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function L_(s,e,t,n){const i=s.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=E_(t),l=A_(t),h=R_(t),u=C_(t),d=P_(t),f=v_(t),m=y_(r),g=i.createProgram();let x,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Hr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Hr).join(`
`),p.length>0&&(p+=`
`)):(x=[Xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hr).join(`
`),p=[Xd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?Je.tonemapping_pars_fragment:"",t.toneMapping!==Vi?g_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,m_("linearToOutputTexel",t.outputColorSpace),x_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Hr).join(`
`)),o=oh(o),o=Gd(o,t),o=Vd(o,t),a=oh(a),a=Gd(a,t),a=Vd(a,t),o=Wd(o),a=Wd(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Nu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=_+x+o,y=_+p+a,T=zd(i,i.VERTEX_SHADER,v),w=zd(i,i.FRAGMENT_SHADER,y);i.attachShader(g,T),i.attachShader(g,w),t.index0AttributeName!==void 0?i.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function E(C){if(s.debug.checkShaderErrors){const U=i.getProgramInfoLog(g).trim(),N=i.getShaderInfoLog(T).trim(),B=i.getShaderInfoLog(w).trim();let W=!0,V=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,T,w);else{const Z=Hd(i,T,"vertex"),H=Hd(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+Z+`
`+H)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(N===""||B==="")&&(V=!1);V&&(C.diagnostics={runnable:W,programLog:U,vertexShader:{log:N,prefix:x},fragmentShader:{log:B,prefix:p}})}i.deleteShader(T),i.deleteShader(w),R=new ba(i,g),b=__(i,g)}let R;this.getUniforms=function(){return R===void 0&&E(this),R};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(g,u_)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d_++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=w,this}let I_=0;class D_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new k_(e),t.set(e,n)),n}}class k_{constructor(e){this.id=I_++,this.code=e,this.usedTimes=0}}function N_(s,e,t,n,i,r,o){const a=new np,c=new D_,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return l.add(b),b===0?"uv":`uv${b}`}function x(b,M,C,U,N){const B=U.fog,W=N.geometry,V=b.isMeshStandardMaterial?U.environment:null,Z=(b.isMeshStandardMaterial?t:e).get(b.envMap||V),H=Z&&Z.mapping===Xa?Z.image.height:null,ie=m[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const he=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pe=he!==void 0?he.length:0;let ve=0;W.morphAttributes.position!==void 0&&(ve=1),W.morphAttributes.normal!==void 0&&(ve=2),W.morphAttributes.color!==void 0&&(ve=3);let Be,K,ue,Se;if(ie){const xt=Jn[ie];Be=xt.vertexShader,K=xt.fragmentShader}else Be=b.vertexShader,K=b.fragmentShader,c.update(b),ue=c.getVertexShaderID(b),Se=c.getFragmentShaderID(b);const ce=s.getRenderTarget(),Te=s.state.buffers.depth.getReversed(),Pe=N.isInstancedMesh===!0,ne=N.isBatchedMesh===!0,oe=!!b.map,qe=!!b.matcap,He=!!Z,k=!!b.aoMap,Gt=!!b.lightMap,et=!!b.bumpMap,st=!!b.normalMap,De=!!b.displacementMap,Et=!!b.emissiveMap,Ie=!!b.metalnessMap,L=!!b.roughnessMap,S=b.anisotropy>0,G=b.clearcoat>0,ee=b.dispersion>0,se=b.iridescence>0,J=b.sheen>0,Le=b.transmission>0,ye=S&&!!b.anisotropyMap,Ee=G&&!!b.clearcoatMap,lt=G&&!!b.clearcoatNormalMap,de=G&&!!b.clearcoatRoughnessMap,Ae=se&&!!b.iridescenceMap,Ge=se&&!!b.iridescenceThicknessMap,We=J&&!!b.sheenColorMap,Re=J&&!!b.sheenRoughnessMap,rt=!!b.specularMap,Ze=!!b.specularColorMap,St=!!b.specularIntensityMap,O=Le&&!!b.transmissionMap,ge=Le&&!!b.thicknessMap,j=!!b.gradientMap,te=!!b.alphaMap,be=b.alphaTest>0,Me=!!b.alphaHash,$e=!!b.extensions;let Pt=Vi;b.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Pt=s.toneMapping);const Qt={shaderID:ie,shaderType:b.type,shaderName:b.name,vertexShader:Be,fragmentShader:K,defines:b.defines,customVertexShaderID:ue,customFragmentShaderID:Se,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:ne,batchingColor:ne&&N._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&N.instanceColor!==null,instancingMorph:Pe&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?s.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:un,alphaToCoverage:!!b.alphaToCoverage,map:oe,matcap:qe,envMap:He,envMapMode:He&&Z.mapping,envMapCubeUVHeight:H,aoMap:k,lightMap:Gt,bumpMap:et,normalMap:st,displacementMap:d&&De,emissiveMap:Et,normalMapObjectSpace:st&&b.normalMapType===dm,normalMapTangentSpace:st&&b.normalMapType===Ka,metalnessMap:Ie,roughnessMap:L,anisotropy:S,anisotropyMap:ye,clearcoat:G,clearcoatMap:Ee,clearcoatNormalMap:lt,clearcoatRoughnessMap:de,dispersion:ee,iridescence:se,iridescenceMap:Ae,iridescenceThicknessMap:Ge,sheen:J,sheenColorMap:We,sheenRoughnessMap:Re,specularMap:rt,specularColorMap:Ze,specularIntensityMap:St,transmission:Le,transmissionMap:O,thicknessMap:ge,gradientMap:j,opaque:b.transparent===!1&&b.blending===Js&&b.alphaToCoverage===!1,alphaMap:te,alphaTest:be,alphaHash:Me,combine:b.combine,mapUv:oe&&g(b.map.channel),aoMapUv:k&&g(b.aoMap.channel),lightMapUv:Gt&&g(b.lightMap.channel),bumpMapUv:et&&g(b.bumpMap.channel),normalMapUv:st&&g(b.normalMap.channel),displacementMapUv:De&&g(b.displacementMap.channel),emissiveMapUv:Et&&g(b.emissiveMap.channel),metalnessMapUv:Ie&&g(b.metalnessMap.channel),roughnessMapUv:L&&g(b.roughnessMap.channel),anisotropyMapUv:ye&&g(b.anisotropyMap.channel),clearcoatMapUv:Ee&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:lt&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:de&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ge&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:We&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:Re&&g(b.sheenRoughnessMap.channel),specularMapUv:rt&&g(b.specularMap.channel),specularColorMapUv:Ze&&g(b.specularColorMap.channel),specularIntensityMapUv:St&&g(b.specularIntensityMap.channel),transmissionMapUv:O&&g(b.transmissionMap.channel),thicknessMapUv:ge&&g(b.thicknessMap.channel),alphaMapUv:te&&g(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(st||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!W.attributes.uv&&(oe||te),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Te,skinning:N.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:ve,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:Pt,decodeVideoTexture:oe&&b.map.isVideoTexture===!0&&at.getTransfer(b.map.colorSpace)===bt,decodeVideoTextureEmissive:Et&&b.emissiveMap.isVideoTexture===!0&&at.getTransfer(b.emissiveMap.colorSpace)===bt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===nn,flipSided:b.side===jt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:$e&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&b.extensions.multiDraw===!0||ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function p(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(_(M,b),v(M,b),M.push(s.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function _(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function v(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){const M=m[b.type];let C;if(M){const U=Jn[M];C=sg.clone(U.uniforms)}else C=b.uniforms;return C}function T(b,M){let C;for(let U=0,N=h.length;U<N;U++){const B=h[U];if(B.cacheKey===M){C=B,++C.usedTimes;break}}return C===void 0&&(C=new L_(s,M,b,r),h.push(C)),C}function w(b){if(--b.usedTimes===0){const M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function E(b){c.remove(b)}function R(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:w,releaseShaderCache:E,programs:h,dispose:R}}function U_(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function O_(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function qd(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Kd(){const s=[];let e=0;const t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(u,d,f,m,g,x){let p=s[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:g,group:x},s[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=g,p.group=x),e++,p}function a(u,d,f,m,g,x){const p=o(u,d,f,m,g,x);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function c(u,d,f,m,g,x){const p=o(u,d,f,m,g,x);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||O_),n.length>1&&n.sort(d||qd),i.length>1&&i.sort(d||qd)}function h(){for(let u=e,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function F_(){let s=new WeakMap;function e(n,i){const r=s.get(n);let o;return r===void 0?(o=new Kd,s.set(n,[o])):i>=r.length?(o=new Kd,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function z_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new re};break;case"SpotLight":t={position:new P,direction:new P,color:new re,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new re,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new re,groundColor:new re};break;case"RectAreaLight":t={color:new re,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function B_(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let H_=0;function G_(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function V_(s){const e=new z_,t=B_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);const i=new P,r=new Oe,o=new Oe;function a(l){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,m=0,g=0,x=0,p=0,_=0,v=0,y=0,T=0,w=0,E=0;l.sort(G_);for(let b=0,M=l.length;b<M;b++){const C=l[b],U=C.color,N=C.intensity,B=C.distance,W=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=U.r*N,u+=U.g*N,d+=U.b*N;else if(C.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(C.sh.coefficients[V],N);E++}else if(C.isDirectionalLight){const V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Z=C.shadow,H=t.get(C);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=W,n.directionalShadowMatrix[f]=C.shadow.matrix,_++}n.directional[f]=V,f++}else if(C.isSpotLight){const V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(U).multiplyScalar(N),V.distance=B,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,n.spot[g]=V;const Z=C.shadow;if(C.map&&(n.spotLightMap[T]=C.map,T++,Z.updateMatrices(C),C.castShadow&&w++),n.spotLightMatrix[g]=Z.matrix,C.castShadow){const H=t.get(C);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,n.spotShadow[g]=H,n.spotShadowMap[g]=W,y++}g++}else if(C.isRectAreaLight){const V=e.get(C);V.color.copy(U).multiplyScalar(N),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),n.rectArea[x]=V,x++}else if(C.isPointLight){const V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){const Z=C.shadow,H=t.get(C);H.shadowIntensity=Z.intensity,H.shadowBias=Z.bias,H.shadowNormalBias=Z.normalBias,H.shadowRadius=Z.radius,H.shadowMapSize=Z.mapSize,H.shadowCameraNear=Z.camera.near,H.shadowCameraFar=Z.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=C.shadow.matrix,v++}n.point[m]=V,m++}else if(C.isHemisphereLight){const V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(N),V.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[p]=V,p++}}x>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const R=n.hash;(R.directionalLength!==f||R.pointLength!==m||R.spotLength!==g||R.rectAreaLength!==x||R.hemiLength!==p||R.numDirectionalShadows!==_||R.numPointShadows!==v||R.numSpotShadows!==y||R.numSpotMaps!==T||R.numLightProbes!==E)&&(n.directional.length=f,n.spot.length=g,n.rectArea.length=x,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=y+T-w,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=E,R.directionalLength=f,R.pointLength=m,R.spotLength=g,R.rectAreaLength=x,R.hemiLength=p,R.numDirectionalShadows=_,R.numPointShadows=v,R.numSpotShadows=y,R.numSpotMaps=T,R.numLightProbes=E,n.version=H_++)}function c(l,h){let u=0,d=0,f=0,m=0,g=0;const x=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){const v=l[p];if(v.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(x),u++}else if(v.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),y.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(x),f++}else if(v.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(x),d++}else if(v.isHemisphereLight){const y=n.hemi[g];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(x),g++}}}return{setup:a,setupView:c,state:n}}function jd(s){const e=new V_(s),t=[],n=[];function i(h){l.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}const l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function W_(s){let e=new WeakMap;function t(i,r=0){const o=e.get(i);let a;return o===void 0?(a=new jd(s),e.set(i,[a])):r>=o.length?(a=new jd(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const X_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q_=`uniform sampler2D shadow_pass;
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
}`;function K_(s,e,t){let n=new Bh;const i=new le,r=new le,o=new ct,a=new wp({depthPacking:Jf}),c=new qg,l={},h=t.maxTextureSize,u={[bi]:jt,[jt]:bi,[nn]:nn},d=new ti({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:X_,fragmentShader:q_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new pt;m.setAttribute("position",new Jt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new tt(m,d),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Of;let p=this.type;this.render=function(w,E,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||w.length===0)return;const b=s.getRenderTarget(),M=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),U=s.state;U.setBlending(Gi),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const N=p!==fi&&this.type===fi,B=p===fi&&this.type!==fi;for(let W=0,V=w.length;W<V;W++){const Z=w[W],H=Z.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const ie=H.getFrameExtents();if(i.multiply(ie),r.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/ie.x),i.x=r.x*ie.x,H.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/ie.y),i.y=r.y*ie.y,H.mapSize.y=r.y)),H.map===null||N===!0||B===!0){const pe=this.type!==fi?{minFilter:sn,magFilter:sn}:{};H.map!==null&&H.map.dispose(),H.map=new ms(i.x,i.y,pe),H.map.texture.name=Z.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const he=H.getViewportCount();for(let pe=0;pe<he;pe++){const ve=H.getViewport(pe);o.set(r.x*ve.x,r.y*ve.y,r.x*ve.z,r.y*ve.w),U.viewport(o),H.updateMatrices(Z,pe),n=H.getFrustum(),y(E,R,H.camera,Z,this.type)}H.isPointLightShadow!==!0&&this.type===fi&&_(H,R),H.needsUpdate=!1}p=this.type,x.needsUpdate=!1,s.setRenderTarget(b,M,C)};function _(w,E){const R=e.update(g);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ms(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(E,null,R,d,g,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(E,null,R,f,g,null)}function v(w,E,R,b){let M=null;const C=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)M=C;else if(M=R.isPointLight===!0?c:a,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const U=M.uuid,N=E.uuid;let B=l[U];B===void 0&&(B={},l[U]=B);let W=B[N];W===void 0&&(W=M.clone(),B[N]=W,E.addEventListener("dispose",T)),M=W}if(M.visible=E.visible,M.wireframe=E.wireframe,b===fi?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=s.properties.get(M);U.light=R}return M}function y(w,E,R,b,M){if(w.visible===!1)return;if(w.layers.test(E.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===fi)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const N=e.update(w),B=w.material;if(Array.isArray(B)){const W=N.groups;for(let V=0,Z=W.length;V<Z;V++){const H=W[V],ie=B[H.materialIndex];if(ie&&ie.visible){const he=v(w,ie,b,M);w.onBeforeShadow(s,w,E,R,N,he,H),s.renderBufferDirect(R,null,N,he,w,H),w.onAfterShadow(s,w,E,R,N,he,H)}}}else if(B.visible){const W=v(w,B,b,M);w.onBeforeShadow(s,w,E,R,N,W,null),s.renderBufferDirect(R,null,N,W,w,null),w.onAfterShadow(s,w,E,R,N,W,null)}}const U=w.children;for(let N=0,B=U.length;N<B;N++)y(U[N],E,R,b,M)}function T(w){w.target.removeEventListener("dispose",T);for(const R in l){const b=l[R],M=w.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const j_={[xl]:vl,[yl]:bl,[_l]:Sl,[rr]:Ml,[vl]:xl,[bl]:yl,[Sl]:_l,[Ml]:rr};function Y_(s,e){function t(){let O=!1;const ge=new ct;let j=null;const te=new ct(0,0,0,0);return{setMask:function(be){j!==be&&!O&&(s.colorMask(be,be,be,be),j=be)},setLocked:function(be){O=be},setClear:function(be,Me,$e,Pt,Qt){Qt===!0&&(be*=Pt,Me*=Pt,$e*=Pt),ge.set(be,Me,$e,Pt),te.equals(ge)===!1&&(s.clearColor(be,Me,$e,Pt),te.copy(ge))},reset:function(){O=!1,j=null,te.set(-1,0,0,0)}}}function n(){let O=!1,ge=!1,j=null,te=null,be=null;return{setReversed:function(Me){if(ge!==Me){const $e=e.get("EXT_clip_control");ge?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);const Pt=be;be=null,this.setClear(Pt)}ge=Me},getReversed:function(){return ge},setTest:function(Me){Me?ce(s.DEPTH_TEST):Te(s.DEPTH_TEST)},setMask:function(Me){j!==Me&&!O&&(s.depthMask(Me),j=Me)},setFunc:function(Me){if(ge&&(Me=j_[Me]),te!==Me){switch(Me){case xl:s.depthFunc(s.NEVER);break;case vl:s.depthFunc(s.ALWAYS);break;case yl:s.depthFunc(s.LESS);break;case rr:s.depthFunc(s.LEQUAL);break;case _l:s.depthFunc(s.EQUAL);break;case Ml:s.depthFunc(s.GEQUAL);break;case bl:s.depthFunc(s.GREATER);break;case Sl:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}te=Me}},setLocked:function(Me){O=Me},setClear:function(Me){be!==Me&&(ge&&(Me=1-Me),s.clearDepth(Me),be=Me)},reset:function(){O=!1,j=null,te=null,be=null,ge=!1}}}function i(){let O=!1,ge=null,j=null,te=null,be=null,Me=null,$e=null,Pt=null,Qt=null;return{setTest:function(xt){O||(xt?ce(s.STENCIL_TEST):Te(s.STENCIL_TEST))},setMask:function(xt){ge!==xt&&!O&&(s.stencilMask(xt),ge=xt)},setFunc:function(xt,kn,ri){(j!==xt||te!==kn||be!==ri)&&(s.stencilFunc(xt,kn,ri),j=xt,te=kn,be=ri)},setOp:function(xt,kn,ri){(Me!==xt||$e!==kn||Pt!==ri)&&(s.stencilOp(xt,kn,ri),Me=xt,$e=kn,Pt=ri)},setLocked:function(xt){O=xt},setClear:function(xt){Qt!==xt&&(s.clearStencil(xt),Qt=xt)},reset:function(){O=!1,ge=null,j=null,te=null,be=null,Me=null,$e=null,Pt=null,Qt=null}}}const r=new t,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,f=[],m=null,g=!1,x=null,p=null,_=null,v=null,y=null,T=null,w=null,E=new re(0,0,0),R=0,b=!1,M=null,C=null,U=null,N=null,B=null;const W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let V=!1,Z=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=Z>=2);let ie=null,he={};const pe=s.getParameter(s.SCISSOR_BOX),ve=s.getParameter(s.VIEWPORT),Be=new ct().fromArray(pe),K=new ct().fromArray(ve);function ue(O,ge,j,te){const be=new Uint8Array(4),Me=s.createTexture();s.bindTexture(O,Me),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let $e=0;$e<j;$e++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(ge,0,s.RGBA,1,1,te,0,s.RGBA,s.UNSIGNED_BYTE,be):s.texImage2D(ge+$e,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,be);return Me}const Se={};Se[s.TEXTURE_2D]=ue(s.TEXTURE_2D,s.TEXTURE_2D,1),Se[s.TEXTURE_CUBE_MAP]=ue(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Se[s.TEXTURE_2D_ARRAY]=ue(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Se[s.TEXTURE_3D]=ue(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(s.DEPTH_TEST),o.setFunc(rr),et(!1),st(Tu),ce(s.CULL_FACE),k(Gi);function ce(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function Te(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function Pe(O,ge){return u[O]!==ge?(s.bindFramebuffer(O,ge),u[O]=ge,O===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ge),O===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ge),!0):!1}function ne(O,ge){let j=f,te=!1;if(O){j=d.get(ge),j===void 0&&(j=[],d.set(ge,j));const be=O.textures;if(j.length!==be.length||j[0]!==s.COLOR_ATTACHMENT0){for(let Me=0,$e=be.length;Me<$e;Me++)j[Me]=s.COLOR_ATTACHMENT0+Me;j.length=be.length,te=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,te=!0);te&&s.drawBuffers(j)}function oe(O){return m!==O?(s.useProgram(O),m=O,!0):!1}const qe={[as]:s.FUNC_ADD,[O0]:s.FUNC_SUBTRACT,[F0]:s.FUNC_REVERSE_SUBTRACT};qe[z0]=s.MIN,qe[B0]=s.MAX;const He={[H0]:s.ZERO,[G0]:s.ONE,[V0]:s.SRC_COLOR,[ml]:s.SRC_ALPHA,[Y0]:s.SRC_ALPHA_SATURATE,[K0]:s.DST_COLOR,[X0]:s.DST_ALPHA,[W0]:s.ONE_MINUS_SRC_COLOR,[gl]:s.ONE_MINUS_SRC_ALPHA,[j0]:s.ONE_MINUS_DST_COLOR,[q0]:s.ONE_MINUS_DST_ALPHA,[$0]:s.CONSTANT_COLOR,[Z0]:s.ONE_MINUS_CONSTANT_COLOR,[J0]:s.CONSTANT_ALPHA,[Q0]:s.ONE_MINUS_CONSTANT_ALPHA};function k(O,ge,j,te,be,Me,$e,Pt,Qt,xt){if(O===Gi){g===!0&&(Te(s.BLEND),g=!1);return}if(g===!1&&(ce(s.BLEND),g=!0),O!==U0){if(O!==x||xt!==b){if((p!==as||y!==as)&&(s.blendEquation(s.FUNC_ADD),p=as,y=as),xt)switch(O){case Js:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Eu:s.blendFunc(s.ONE,s.ONE);break;case Au:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ru:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Js:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Eu:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Au:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ru:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}_=null,v=null,T=null,w=null,E.set(0,0,0),R=0,x=O,b=xt}return}be=be||ge,Me=Me||j,$e=$e||te,(ge!==p||be!==y)&&(s.blendEquationSeparate(qe[ge],qe[be]),p=ge,y=be),(j!==_||te!==v||Me!==T||$e!==w)&&(s.blendFuncSeparate(He[j],He[te],He[Me],He[$e]),_=j,v=te,T=Me,w=$e),(Pt.equals(E)===!1||Qt!==R)&&(s.blendColor(Pt.r,Pt.g,Pt.b,Qt),E.copy(Pt),R=Qt),x=O,b=!1}function Gt(O,ge){O.side===nn?Te(s.CULL_FACE):ce(s.CULL_FACE);let j=O.side===jt;ge&&(j=!j),et(j),O.blending===Js&&O.transparent===!1?k(Gi):k(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const te=O.stencilWrite;a.setTest(te),te&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Et(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ce(s.SAMPLE_ALPHA_TO_COVERAGE):Te(s.SAMPLE_ALPHA_TO_COVERAGE)}function et(O){M!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),M=O)}function st(O){O!==k0?(ce(s.CULL_FACE),O!==C&&(O===Tu?s.cullFace(s.BACK):O===N0?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Te(s.CULL_FACE),C=O}function De(O){O!==U&&(V&&s.lineWidth(O),U=O)}function Et(O,ge,j){O?(ce(s.POLYGON_OFFSET_FILL),(N!==ge||B!==j)&&(s.polygonOffset(ge,j),N=ge,B=j)):Te(s.POLYGON_OFFSET_FILL)}function Ie(O){O?ce(s.SCISSOR_TEST):Te(s.SCISSOR_TEST)}function L(O){O===void 0&&(O=s.TEXTURE0+W-1),ie!==O&&(s.activeTexture(O),ie=O)}function S(O,ge,j){j===void 0&&(ie===null?j=s.TEXTURE0+W-1:j=ie);let te=he[j];te===void 0&&(te={type:void 0,texture:void 0},he[j]=te),(te.type!==O||te.texture!==ge)&&(ie!==j&&(s.activeTexture(j),ie=j),s.bindTexture(O,ge||Se[O]),te.type=O,te.texture=ge)}function G(){const O=he[ie];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ee(){try{s.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(){try{s.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{s.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(){try{s.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ye(){try{s.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ee(){try{s.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{s.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function de(){try{s.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ae(){try{s.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ge(){try{s.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function We(O){Be.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),Be.copy(O))}function Re(O){K.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),K.copy(O))}function rt(O,ge){let j=l.get(ge);j===void 0&&(j=new WeakMap,l.set(ge,j));let te=j.get(O);te===void 0&&(te=s.getUniformBlockIndex(ge,O.name),j.set(O,te))}function Ze(O,ge){const te=l.get(ge).get(O);c.get(ge)!==te&&(s.uniformBlockBinding(ge,te,O.__bindingPointIndex),c.set(ge,te))}function St(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},ie=null,he={},u={},d=new WeakMap,f=[],m=null,g=!1,x=null,p=null,_=null,v=null,y=null,T=null,w=null,E=new re(0,0,0),R=0,b=!1,M=null,C=null,U=null,N=null,B=null,Be.set(0,0,s.canvas.width,s.canvas.height),K.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:Te,bindFramebuffer:Pe,drawBuffers:ne,useProgram:oe,setBlending:k,setMaterial:Gt,setFlipSided:et,setCullFace:st,setLineWidth:De,setPolygonOffset:Et,setScissorTest:Ie,activeTexture:L,bindTexture:S,unbindTexture:G,compressedTexImage2D:ee,compressedTexImage3D:se,texImage2D:Ae,texImage3D:Ge,updateUBOMapping:rt,uniformBlockBinding:Ze,texStorage2D:lt,texStorage3D:de,texSubImage2D:J,texSubImage3D:Le,compressedTexSubImage2D:ye,compressedTexSubImage3D:Ee,scissor:We,viewport:Re,reset:St}}function $_(s,e,t,n,i,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new le,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,S){return f?new OffscreenCanvas(L,S):so("canvas")}function g(L,S,G){let ee=1;const se=Ie(L);if((se.width>G||se.height>G)&&(ee=G/Math.max(se.width,se.height)),ee<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const J=Math.floor(ee*se.width),Le=Math.floor(ee*se.height);u===void 0&&(u=m(J,Le));const ye=S?m(J,Le):u;return ye.width=J,ye.height=Le,ye.getContext("2d").drawImage(L,0,0,J,Le),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+J+"x"+Le+")."),ye}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),L;return L}function x(L){return L.generateMipmaps}function p(L){s.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(L,S,G,ee,se=!1){if(L!==null){if(s[L]!==void 0)return s[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let J=S;if(S===s.RED&&(G===s.FLOAT&&(J=s.R32F),G===s.HALF_FLOAT&&(J=s.R16F),G===s.UNSIGNED_BYTE&&(J=s.R8)),S===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.R8UI),G===s.UNSIGNED_SHORT&&(J=s.R16UI),G===s.UNSIGNED_INT&&(J=s.R32UI),G===s.BYTE&&(J=s.R8I),G===s.SHORT&&(J=s.R16I),G===s.INT&&(J=s.R32I)),S===s.RG&&(G===s.FLOAT&&(J=s.RG32F),G===s.HALF_FLOAT&&(J=s.RG16F),G===s.UNSIGNED_BYTE&&(J=s.RG8)),S===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RG8UI),G===s.UNSIGNED_SHORT&&(J=s.RG16UI),G===s.UNSIGNED_INT&&(J=s.RG32UI),G===s.BYTE&&(J=s.RG8I),G===s.SHORT&&(J=s.RG16I),G===s.INT&&(J=s.RG32I)),S===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RGB8UI),G===s.UNSIGNED_SHORT&&(J=s.RGB16UI),G===s.UNSIGNED_INT&&(J=s.RGB32UI),G===s.BYTE&&(J=s.RGB8I),G===s.SHORT&&(J=s.RGB16I),G===s.INT&&(J=s.RGB32I)),S===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(J=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(J=s.RGBA16UI),G===s.UNSIGNED_INT&&(J=s.RGBA32UI),G===s.BYTE&&(J=s.RGBA8I),G===s.SHORT&&(J=s.RGBA16I),G===s.INT&&(J=s.RGBA32I)),S===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&(J=s.RGB9_E5),S===s.RGBA){const Le=se?Da:at.getTransfer(ee);G===s.FLOAT&&(J=s.RGBA32F),G===s.HALF_FLOAT&&(J=s.RGBA16F),G===s.UNSIGNED_BYTE&&(J=Le===bt?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(L,S){let G;return L?S===null||S===ps||S===cr?G=s.DEPTH24_STENCIL8:S===Hn?G=s.DEPTH32F_STENCIL8:S===to&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ps||S===cr?G=s.DEPTH_COMPONENT24:S===Hn?G=s.DEPTH_COMPONENT32F:S===to&&(G=s.DEPTH_COMPONENT16),G}function T(L,S){return x(L)===!0||L.isFramebufferTexture&&L.minFilter!==sn&&L.minFilter!==Mn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function w(L){const S=L.target;S.removeEventListener("dispose",w),R(S),S.isVideoTexture&&h.delete(S)}function E(L){const S=L.target;S.removeEventListener("dispose",E),M(S)}function R(L){const S=n.get(L);if(S.__webglInit===void 0)return;const G=L.source,ee=d.get(G);if(ee){const se=ee[S.__cacheKey];se.usedTimes--,se.usedTimes===0&&b(L),Object.keys(ee).length===0&&d.delete(G)}n.remove(L)}function b(L){const S=n.get(L);s.deleteTexture(S.__webglTexture);const G=L.source,ee=d.get(G);delete ee[S.__cacheKey],o.memory.textures--}function M(L){const S=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(S.__webglFramebuffer[ee]))for(let se=0;se<S.__webglFramebuffer[ee].length;se++)s.deleteFramebuffer(S.__webglFramebuffer[ee][se]);else s.deleteFramebuffer(S.__webglFramebuffer[ee]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[ee])}else{if(Array.isArray(S.__webglFramebuffer))for(let ee=0;ee<S.__webglFramebuffer.length;ee++)s.deleteFramebuffer(S.__webglFramebuffer[ee]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ee=0;ee<S.__webglColorRenderbuffer.length;ee++)S.__webglColorRenderbuffer[ee]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[ee]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const G=L.textures;for(let ee=0,se=G.length;ee<se;ee++){const J=n.get(G[ee]);J.__webglTexture&&(s.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(G[ee])}n.remove(L)}let C=0;function U(){C=0}function N(){const L=C;return L>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+i.maxTextures),C+=1,L}function B(L){const S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function W(L,S){const G=n.get(L);if(L.isVideoTexture&&De(L),L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){const ee=L.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(G,L,S);return}}t.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+S)}function V(L,S){const G=n.get(L);if(L.version>0&&G.__version!==L.version){K(G,L,S);return}t.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+S)}function Z(L,S){const G=n.get(L);if(L.version>0&&G.__version!==L.version){K(G,L,S);return}t.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+S)}function H(L,S){const G=n.get(L);if(L.version>0&&G.__version!==L.version){ue(G,L,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+S)}const ie={[Si]:s.REPEAT,[Bi]:s.CLAMP_TO_EDGE,[Ia]:s.MIRRORED_REPEAT},he={[sn]:s.NEAREST,[Hf]:s.NEAREST_MIPMAP_NEAREST,[Br]:s.NEAREST_MIPMAP_LINEAR,[Mn]:s.LINEAR,[ga]:s.LINEAR_MIPMAP_NEAREST,[gi]:s.LINEAR_MIPMAP_LINEAR},pe={[fm]:s.NEVER,[ym]:s.ALWAYS,[pm]:s.LESS,[Qf]:s.LEQUAL,[mm]:s.EQUAL,[vm]:s.GEQUAL,[gm]:s.GREATER,[xm]:s.NOTEQUAL};function ve(L,S){if(S.type===Hn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Mn||S.magFilter===ga||S.magFilter===Br||S.magFilter===gi||S.minFilter===Mn||S.minFilter===ga||S.minFilter===Br||S.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(L,s.TEXTURE_WRAP_S,ie[S.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,ie[S.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,ie[S.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,he[S.magFilter]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,he[S.minFilter]),S.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,pe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===sn||S.minFilter!==Br&&S.minFilter!==gi||S.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");s.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Be(L,S){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",w));const ee=S.source;let se=d.get(ee);se===void 0&&(se={},d.set(ee,se));const J=B(S);if(J!==L.__cacheKey){se[J]===void 0&&(se[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,G=!0),se[J].usedTimes++;const Le=se[L.__cacheKey];Le!==void 0&&(se[L.__cacheKey].usedTimes--,Le.usedTimes===0&&b(S)),L.__cacheKey=J,L.__webglTexture=se[J].texture}return G}function K(L,S,G){let ee=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ee=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ee=s.TEXTURE_3D);const se=Be(L,S),J=S.source;t.bindTexture(ee,L.__webglTexture,s.TEXTURE0+G);const Le=n.get(J);if(J.version!==Le.__version||se===!0){t.activeTexture(s.TEXTURE0+G);const ye=at.getPrimaries(at.workingColorSpace),Ee=S.colorSpace===Fi?null:at.getPrimaries(S.colorSpace),lt=S.colorSpace===Fi||ye===Ee?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let de=g(S.image,!1,i.maxTextureSize);de=Et(S,de);const Ae=r.convert(S.format,S.colorSpace),Ge=r.convert(S.type);let We=v(S.internalFormat,Ae,Ge,S.colorSpace,S.isVideoTexture);ve(ee,S);let Re;const rt=S.mipmaps,Ze=S.isVideoTexture!==!0,St=Le.__version===void 0||se===!0,O=J.dataReady,ge=T(S,de);if(S.isDepthTexture)We=y(S.format===lr,S.type),St&&(Ze?t.texStorage2D(s.TEXTURE_2D,1,We,de.width,de.height):t.texImage2D(s.TEXTURE_2D,0,We,de.width,de.height,0,Ae,Ge,null));else if(S.isDataTexture)if(rt.length>0){Ze&&St&&t.texStorage2D(s.TEXTURE_2D,ge,We,rt[0].width,rt[0].height);for(let j=0,te=rt.length;j<te;j++)Re=rt[j],Ze?O&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,Re.width,Re.height,Ae,Ge,Re.data):t.texImage2D(s.TEXTURE_2D,j,We,Re.width,Re.height,0,Ae,Ge,Re.data);S.generateMipmaps=!1}else Ze?(St&&t.texStorage2D(s.TEXTURE_2D,ge,We,de.width,de.height),O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,de.width,de.height,Ae,Ge,de.data)):t.texImage2D(s.TEXTURE_2D,0,We,de.width,de.height,0,Ae,Ge,de.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ze&&St&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,We,rt[0].width,rt[0].height,de.depth);for(let j=0,te=rt.length;j<te;j++)if(Re=rt[j],S.format!==Pn)if(Ae!==null)if(Ze){if(O)if(S.layerUpdates.size>0){const be=wd(Re.width,Re.height,S.format,S.type);for(const Me of S.layerUpdates){const $e=Re.data.subarray(Me*be/Re.data.BYTES_PER_ELEMENT,(Me+1)*be/Re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,Me,Re.width,Re.height,1,Ae,$e)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,Re.width,Re.height,de.depth,Ae,Re.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,We,Re.width,Re.height,de.depth,0,Re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ze?O&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,Re.width,Re.height,de.depth,Ae,Ge,Re.data):t.texImage3D(s.TEXTURE_2D_ARRAY,j,We,Re.width,Re.height,de.depth,0,Ae,Ge,Re.data)}else{Ze&&St&&t.texStorage2D(s.TEXTURE_2D,ge,We,rt[0].width,rt[0].height);for(let j=0,te=rt.length;j<te;j++)Re=rt[j],S.format!==Pn?Ae!==null?Ze?O&&t.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,Re.width,Re.height,Ae,Re.data):t.compressedTexImage2D(s.TEXTURE_2D,j,We,Re.width,Re.height,0,Re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ze?O&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,Re.width,Re.height,Ae,Ge,Re.data):t.texImage2D(s.TEXTURE_2D,j,We,Re.width,Re.height,0,Ae,Ge,Re.data)}else if(S.isDataArrayTexture)if(Ze){if(St&&t.texStorage3D(s.TEXTURE_2D_ARRAY,ge,We,de.width,de.height,de.depth),O)if(S.layerUpdates.size>0){const j=wd(de.width,de.height,S.format,S.type);for(const te of S.layerUpdates){const be=de.data.subarray(te*j/de.data.BYTES_PER_ELEMENT,(te+1)*j/de.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,te,de.width,de.height,1,Ae,Ge,be)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,Ae,Ge,de.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,We,de.width,de.height,de.depth,0,Ae,Ge,de.data);else if(S.isData3DTexture)Ze?(St&&t.texStorage3D(s.TEXTURE_3D,ge,We,de.width,de.height,de.depth),O&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,Ae,Ge,de.data)):t.texImage3D(s.TEXTURE_3D,0,We,de.width,de.height,de.depth,0,Ae,Ge,de.data);else if(S.isFramebufferTexture){if(St)if(Ze)t.texStorage2D(s.TEXTURE_2D,ge,We,de.width,de.height);else{let j=de.width,te=de.height;for(let be=0;be<ge;be++)t.texImage2D(s.TEXTURE_2D,be,We,j,te,0,Ae,Ge,null),j>>=1,te>>=1}}else if(rt.length>0){if(Ze&&St){const j=Ie(rt[0]);t.texStorage2D(s.TEXTURE_2D,ge,We,j.width,j.height)}for(let j=0,te=rt.length;j<te;j++)Re=rt[j],Ze?O&&t.texSubImage2D(s.TEXTURE_2D,j,0,0,Ae,Ge,Re):t.texImage2D(s.TEXTURE_2D,j,We,Ae,Ge,Re);S.generateMipmaps=!1}else if(Ze){if(St){const j=Ie(de);t.texStorage2D(s.TEXTURE_2D,ge,We,j.width,j.height)}O&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ae,Ge,de)}else t.texImage2D(s.TEXTURE_2D,0,We,Ae,Ge,de);x(S)&&p(ee),Le.__version=J.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function ue(L,S,G){if(S.image.length!==6)return;const ee=Be(L,S),se=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+G);const J=n.get(se);if(se.version!==J.__version||ee===!0){t.activeTexture(s.TEXTURE0+G);const Le=at.getPrimaries(at.workingColorSpace),ye=S.colorSpace===Fi?null:at.getPrimaries(S.colorSpace),Ee=S.colorSpace===Fi||Le===ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);const lt=S.isCompressedTexture||S.image[0].isCompressedTexture,de=S.image[0]&&S.image[0].isDataTexture,Ae=[];for(let te=0;te<6;te++)!lt&&!de?Ae[te]=g(S.image[te],!0,i.maxCubemapSize):Ae[te]=de?S.image[te].image:S.image[te],Ae[te]=Et(S,Ae[te]);const Ge=Ae[0],We=r.convert(S.format,S.colorSpace),Re=r.convert(S.type),rt=v(S.internalFormat,We,Re,S.colorSpace),Ze=S.isVideoTexture!==!0,St=J.__version===void 0||ee===!0,O=se.dataReady;let ge=T(S,Ge);ve(s.TEXTURE_CUBE_MAP,S);let j;if(lt){Ze&&St&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,rt,Ge.width,Ge.height);for(let te=0;te<6;te++){j=Ae[te].mipmaps;for(let be=0;be<j.length;be++){const Me=j[be];S.format!==Pn?We!==null?Ze?O&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,be,0,0,Me.width,Me.height,We,Me.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,be,rt,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,be,0,0,Me.width,Me.height,We,Re,Me.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,be,rt,Me.width,Me.height,0,We,Re,Me.data)}}}else{if(j=S.mipmaps,Ze&&St){j.length>0&&ge++;const te=Ie(Ae[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ge,rt,te.width,te.height)}for(let te=0;te<6;te++)if(de){Ze?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ae[te].width,Ae[te].height,We,Re,Ae[te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,rt,Ae[te].width,Ae[te].height,0,We,Re,Ae[te].data);for(let be=0;be<j.length;be++){const $e=j[be].image[te].image;Ze?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,be+1,0,0,$e.width,$e.height,We,Re,$e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,be+1,rt,$e.width,$e.height,0,We,Re,$e.data)}}else{Ze?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,We,Re,Ae[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,rt,We,Re,Ae[te]);for(let be=0;be<j.length;be++){const Me=j[be];Ze?O&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,be+1,0,0,We,Re,Me.image[te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+te,be+1,rt,We,Re,Me.image[te])}}}x(S)&&p(s.TEXTURE_CUBE_MAP),J.__version=se.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Se(L,S,G,ee,se,J){const Le=r.convert(G.format,G.colorSpace),ye=r.convert(G.type),Ee=v(G.internalFormat,Le,ye,G.colorSpace),lt=n.get(S),de=n.get(G);if(de.__renderTarget=S,!lt.__hasExternalTextures){const Ae=Math.max(1,S.width>>J),Ge=Math.max(1,S.height>>J);se===s.TEXTURE_3D||se===s.TEXTURE_2D_ARRAY?t.texImage3D(se,J,Ee,Ae,Ge,S.depth,0,Le,ye,null):t.texImage2D(se,J,Ee,Ae,Ge,0,Le,ye,null)}t.bindFramebuffer(s.FRAMEBUFFER,L),st(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ee,se,de.__webglTexture,0,et(S)):(se===s.TEXTURE_2D||se>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ee,se,de.__webglTexture,J),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ce(L,S,G){if(s.bindRenderbuffer(s.RENDERBUFFER,L),S.depthBuffer){const ee=S.depthTexture,se=ee&&ee.isDepthTexture?ee.type:null,J=y(S.stencilBuffer,se),Le=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=et(S);st(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ye,J,S.width,S.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,ye,J,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,J,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Le,s.RENDERBUFFER,L)}else{const ee=S.textures;for(let se=0;se<ee.length;se++){const J=ee[se],Le=r.convert(J.format,J.colorSpace),ye=r.convert(J.type),Ee=v(J.internalFormat,Le,ye,J.colorSpace),lt=et(S);G&&st(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,Ee,S.width,S.height):st(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,Ee,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Ee,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Te(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=n.get(S.depthTexture);ee.__renderTarget=S,(!ee.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),W(S.depthTexture,0);const se=ee.__webglTexture,J=et(S);if(S.depthTexture.format===Qs)st(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,se,0);else if(S.depthTexture.format===lr)st(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0,J):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Pe(L){const S=n.get(L),G=L.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==L.depthTexture){const ee=L.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ee){const se=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ee.removeEventListener("dispose",se)};ee.addEventListener("dispose",se),S.__depthDisposeCallback=se}S.__boundDepthTexture=ee}if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Te(S.__webglFramebuffer,L)}else if(G){S.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[ee]),S.__webglDepthbuffer[ee]===void 0)S.__webglDepthbuffer[ee]=s.createRenderbuffer(),ce(S.__webglDepthbuffer[ee],L,!1);else{const se=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[ee];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,se,s.RENDERBUFFER,J)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),ce(S.__webglDepthbuffer,L,!1);else{const ee=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,se=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,se),s.framebufferRenderbuffer(s.FRAMEBUFFER,ee,s.RENDERBUFFER,se)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(L,S,G){const ee=n.get(L);S!==void 0&&Se(ee.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&Pe(L)}function oe(L){const S=L.texture,G=n.get(L),ee=n.get(S);L.addEventListener("dispose",E);const se=L.textures,J=L.isWebGLCubeRenderTarget===!0,Le=se.length>1;if(Le||(ee.__webglTexture===void 0&&(ee.__webglTexture=s.createTexture()),ee.__version=S.version,o.memory.textures++),J){G.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[ye]=[];for(let Ee=0;Ee<S.mipmaps.length;Ee++)G.__webglFramebuffer[ye][Ee]=s.createFramebuffer()}else G.__webglFramebuffer[ye]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let ye=0;ye<S.mipmaps.length;ye++)G.__webglFramebuffer[ye]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(Le)for(let ye=0,Ee=se.length;ye<Ee;ye++){const lt=n.get(se[ye]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&st(L)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ye=0;ye<se.length;ye++){const Ee=se[ye];G.__webglColorRenderbuffer[ye]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[ye]);const lt=r.convert(Ee.format,Ee.colorSpace),de=r.convert(Ee.type),Ae=v(Ee.internalFormat,lt,de,Ee.colorSpace,L.isXRRenderTarget===!0),Ge=et(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge,Ae,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ye,s.RENDERBUFFER,G.__webglColorRenderbuffer[ye])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),ce(G.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){t.bindTexture(s.TEXTURE_CUBE_MAP,ee.__webglTexture),ve(s.TEXTURE_CUBE_MAP,S);for(let ye=0;ye<6;ye++)if(S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)Se(G.__webglFramebuffer[ye][Ee],L,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ee);else Se(G.__webglFramebuffer[ye],L,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);x(S)&&p(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Le){for(let ye=0,Ee=se.length;ye<Ee;ye++){const lt=se[ye],de=n.get(lt);t.bindTexture(s.TEXTURE_2D,de.__webglTexture),ve(s.TEXTURE_2D,lt),Se(G.__webglFramebuffer,L,lt,s.COLOR_ATTACHMENT0+ye,s.TEXTURE_2D,0),x(lt)&&p(s.TEXTURE_2D)}t.unbindTexture()}else{let ye=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ye=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ye,ee.__webglTexture),ve(ye,S),S.mipmaps&&S.mipmaps.length>0)for(let Ee=0;Ee<S.mipmaps.length;Ee++)Se(G.__webglFramebuffer[Ee],L,S,s.COLOR_ATTACHMENT0,ye,Ee);else Se(G.__webglFramebuffer,L,S,s.COLOR_ATTACHMENT0,ye,0);x(S)&&p(ye),t.unbindTexture()}L.depthBuffer&&Pe(L)}function qe(L){const S=L.textures;for(let G=0,ee=S.length;G<ee;G++){const se=S[G];if(x(se)){const J=_(L),Le=n.get(se).__webglTexture;t.bindTexture(J,Le),p(J),t.unbindTexture()}}}const He=[],k=[];function Gt(L){if(L.samples>0){if(st(L)===!1){const S=L.textures,G=L.width,ee=L.height;let se=s.COLOR_BUFFER_BIT;const J=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Le=n.get(L),ye=S.length>1;if(ye)for(let Ee=0;Ee<S.length;Ee++)t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Le.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Ee=0;Ee<S.length;Ee++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(se|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(se|=s.STENCIL_BUFFER_BIT)),ye){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Le.__webglColorRenderbuffer[Ee]);const lt=n.get(S[Ee]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,lt,0)}s.blitFramebuffer(0,0,G,ee,0,0,G,ee,se,s.NEAREST),c===!0&&(He.length=0,k.length=0,He.push(s.COLOR_ATTACHMENT0+Ee),L.depthBuffer&&L.resolveDepthBuffer===!1&&(He.push(J),k.push(J),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,k)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,He))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ye)for(let Ee=0;Ee<S.length;Ee++){t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.RENDERBUFFER,Le.__webglColorRenderbuffer[Ee]);const lt=n.get(S[Ee]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Le.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ee,s.TEXTURE_2D,lt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Le.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const S=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function et(L){return Math.min(i.maxSamples,L.samples)}function st(L){const S=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function De(L){const S=o.render.frame;h.get(L)!==S&&(h.set(L,S),L.update())}function Et(L,S){const G=L.colorSpace,ee=L.format,se=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==un&&G!==Fi&&(at.getTransfer(G)===bt?(ee!==Pn||se!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function Ie(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=U,this.setTexture2D=W,this.setTexture2DArray=V,this.setTexture3D=Z,this.setTextureCube=H,this.rebindTextures=ne,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=st}function Z_(s,e){function t(n,i=Fi){let r;const o=at.getTransfer(i);if(n===wi)return s.UNSIGNED_BYTE;if(n===Ch)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ph)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Wf)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Gf)return s.BYTE;if(n===Vf)return s.SHORT;if(n===to)return s.UNSIGNED_SHORT;if(n===Rh)return s.INT;if(n===ps)return s.UNSIGNED_INT;if(n===Hn)return s.FLOAT;if(n===yo)return s.HALF_FLOAT;if(n===Xf)return s.ALPHA;if(n===qf)return s.RGB;if(n===Pn)return s.RGBA;if(n===Kf)return s.LUMINANCE;if(n===jf)return s.LUMINANCE_ALPHA;if(n===Qs)return s.DEPTH_COMPONENT;if(n===lr)return s.DEPTH_STENCIL;if(n===qa)return s.RED;if(n===Lh)return s.RED_INTEGER;if(n===Yf)return s.RG;if(n===Ih)return s.RG_INTEGER;if(n===Dh)return s.RGBA_INTEGER;if(n===xa||n===va||n===ya||n===_a)if(o===bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===El||n===Al||n===Rl||n===Cl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Ll||n===Il)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Ll)return o===bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Il)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dl||n===kl||n===Nl||n===Ul||n===Ol||n===Fl||n===zl||n===Bl||n===Hl||n===Gl||n===Vl||n===Wl||n===Xl||n===ql)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Dl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ul)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ol)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Gl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ql)return o===bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ma||n===Kl||n===jl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ma)return o===bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$f||n===Yl||n===$l||n===Zl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ma)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}const J_=`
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

}`;class eM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Ht,r=e.properties.get(i);r.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new ti({vertexShader:J_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tM extends xr{constructor(e,t){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null;const g=new eM,x=t.getContextAttributes();let p=null,_=null;const v=[],y=[],T=new le;let w=null;const E=new hn;E.viewport=new ct;const R=new hn;R.viewport=new ct;const b=[E,R],M=new f1;let C=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ue=v[K];return ue===void 0&&(ue=new Cc,v[K]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(K){let ue=v[K];return ue===void 0&&(ue=new Cc,v[K]=ue),ue.getGripSpace()},this.getHand=function(K){let ue=v[K];return ue===void 0&&(ue=new Cc,v[K]=ue),ue.getHandSpace()};function N(K){const ue=y.indexOf(K.inputSource);if(ue===-1)return;const Se=v[ue];Se!==void 0&&(Se.update(K.inputSource,K.frame,l||o),Se.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",W);for(let K=0;K<v.length;K++){const ue=y[K];ue!==null&&(y[K]=null,v[K].disconnect(ue))}C=null,U=null,g.reset(),e.setRenderTarget(p),f=null,d=null,u=null,i=null,_=null,Be.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(p=e.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",B),i.addEventListener("inputsourceschange",W),x.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(T),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let Se=null,ce=null,Te=null;x.depth&&(Te=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Se=x.stencil?lr:Qs,ce=x.stencil?cr:ps);const Pe={colorFormat:t.RGBA8,depthFormat:Te,scaleFactor:r};u=new XRWebGLBinding(i,t),d=u.createProjectionLayer(Pe),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new ms(d.textureWidth,d.textureHeight,{format:Pn,type:wi,depthTexture:new fp(d.textureWidth,d.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,Se),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const Se={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,Se),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new ms(f.framebufferWidth,f.framebufferHeight,{format:Pn,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),Be.setContext(i),Be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(K){for(let ue=0;ue<K.removed.length;ue++){const Se=K.removed[ue],ce=y.indexOf(Se);ce>=0&&(y[ce]=null,v[ce].disconnect(Se))}for(let ue=0;ue<K.added.length;ue++){const Se=K.added[ue];let ce=y.indexOf(Se);if(ce===-1){for(let Pe=0;Pe<v.length;Pe++)if(Pe>=y.length){y.push(Se),ce=Pe;break}else if(y[Pe]===null){y[Pe]=Se,ce=Pe;break}if(ce===-1)break}const Te=v[ce];Te&&Te.connect(Se)}}const V=new P,Z=new P;function H(K,ue,Se){V.setFromMatrixPosition(ue.matrixWorld),Z.setFromMatrixPosition(Se.matrixWorld);const ce=V.distanceTo(Z),Te=ue.projectionMatrix.elements,Pe=Se.projectionMatrix.elements,ne=Te[14]/(Te[10]-1),oe=Te[14]/(Te[10]+1),qe=(Te[9]+1)/Te[5],He=(Te[9]-1)/Te[5],k=(Te[8]-1)/Te[0],Gt=(Pe[8]+1)/Pe[0],et=ne*k,st=ne*Gt,De=ce/(-k+Gt),Et=De*-k;if(ue.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Et),K.translateZ(De),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Te[10]===-1)K.projectionMatrix.copy(ue.projectionMatrix),K.projectionMatrixInverse.copy(ue.projectionMatrixInverse);else{const Ie=ne+De,L=oe+De,S=et-Et,G=st+(ce-Et),ee=qe*oe/L*Ie,se=He*oe/L*Ie;K.projectionMatrix.makePerspective(S,G,ee,se,Ie,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ie(K,ue){ue===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ue.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let ue=K.near,Se=K.far;g.texture!==null&&(g.depthNear>0&&(ue=g.depthNear),g.depthFar>0&&(Se=g.depthFar)),M.near=R.near=E.near=ue,M.far=R.far=E.far=Se,(C!==M.near||U!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,U=M.far),E.layers.mask=K.layers.mask|2,R.layers.mask=K.layers.mask|4,M.layers.mask=E.layers.mask|R.layers.mask;const ce=K.parent,Te=M.cameras;ie(M,ce);for(let Pe=0;Pe<Te.length;Pe++)ie(Te[Pe],ce);Te.length===2?H(M,E,R):M.projectionMatrix.copy(E.projectionMatrix),he(K,M,ce)};function he(K,ue,Se){Se===null?K.matrix.copy(ue.matrixWorld):(K.matrix.copy(Se.matrixWorld),K.matrix.invert(),K.matrix.multiply(ue.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ue.projectionMatrix),K.projectionMatrixInverse.copy(ue.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=hr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(K){c=K,d!==null&&(d.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)};let pe=null;function ve(K,ue){if(h=ue.getViewerPose(l||o),m=ue,h!==null){const Se=h.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let ce=!1;Se.length!==M.cameras.length&&(M.cameras.length=0,ce=!0);for(let ne=0;ne<Se.length;ne++){const oe=Se[ne];let qe=null;if(f!==null)qe=f.getViewport(oe);else{const k=u.getViewSubImage(d,oe);qe=k.viewport,ne===0&&(e.setRenderTargetTextures(_,k.colorTexture,d.ignoreDepthValues?void 0:k.depthStencilTexture),e.setRenderTarget(_))}let He=b[ne];He===void 0&&(He=new hn,He.layers.enable(ne),He.viewport=new ct,b[ne]=He),He.matrix.fromArray(oe.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(oe.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(qe.x,qe.y,qe.width,qe.height),ne===0&&(M.matrix.copy(He.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ce===!0&&M.cameras.push(He)}const Te=i.enabledFeatures;if(Te&&Te.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&u){const ne=u.getDepthInformation(Se[0]);ne&&ne.isValid&&ne.texture&&g.init(e,ne,i.renderState)}}for(let Se=0;Se<v.length;Se++){const ce=y[Se],Te=v[Se];ce!==null&&Te!==void 0&&Te.update(ce,ue,l||o)}pe&&pe(K,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),m=null}const Be=new Pp;Be.setAnimationLoop(ve),this.setAnimationLoop=function(K){pe=K},this.dispose=function(){}}}const es=new wn,nM=new Oe;function iM(s,e){function t(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,rp(s)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function i(x,p,_,v,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),d(x,p),p.isMeshPhysicalMaterial&&f(x,p,y)):p.isMeshMatcapMaterial?(r(x,p),m(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),g(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?c(x,p,_,v):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,t(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===jt&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,t(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===jt&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,t(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,t(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const _=e.get(p),v=_.envMap,y=_.envMapRotation;v&&(x.envMap.value=v,es.copy(y),es.x*=-1,es.y*=-1,es.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(es.y*=-1,es.z*=-1),x.envMapRotation.value.setFromMatrix4(nM.makeRotationFromEuler(es)),x.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,_,v){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*_,x.scale.value=v*.5,p.map&&(x.map.value=p.map,t(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,t(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,t(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function d(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function f(x,p,_){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===jt&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,x.specularIntensityMapTransform))}function m(x,p){p.matcap&&(x.matcap.value=p.matcap)}function g(x,p){const _=e.get(p).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function sM(s,e,t,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){const y=v.program;n.uniformBlockBinding(_,y)}function l(_,v){let y=i[_.id];y===void 0&&(m(_),y=h(_),i[_.id]=y,_.addEventListener("dispose",x));const T=v.program;n.updateUBOMapping(_,T);const w=e.render.frame;r[_.id]!==w&&(d(_),r[_.id]=w)}function h(_){const v=u();_.__bindingPointIndex=v;const y=s.createBuffer(),T=_.__size,w=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,T,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const v=i[_.id],y=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let w=0,E=y.length;w<E;w++){const R=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,M=R.length;b<M;b++){const C=R[b];if(f(C,w,b,T)===!0){const U=C.__offset,N=Array.isArray(C.value)?C.value:[C.value];let B=0;for(let W=0;W<N.length;W++){const V=N[W],Z=g(V);typeof V=="number"||typeof V=="boolean"?(C.__data[0]=V,s.bufferSubData(s.UNIFORM_BUFFER,U+B,C.__data)):V.isMatrix3?(C.__data[0]=V.elements[0],C.__data[1]=V.elements[1],C.__data[2]=V.elements[2],C.__data[3]=0,C.__data[4]=V.elements[3],C.__data[5]=V.elements[4],C.__data[6]=V.elements[5],C.__data[7]=0,C.__data[8]=V.elements[6],C.__data[9]=V.elements[7],C.__data[10]=V.elements[8],C.__data[11]=0):(V.toArray(C.__data,B),B+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,U,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(_,v,y,T){const w=_.value,E=v+"_"+y;if(T[E]===void 0)return typeof w=="number"||typeof w=="boolean"?T[E]=w:T[E]=w.clone(),!0;{const R=T[E];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return T[E]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function m(_){const v=_.uniforms;let y=0;const T=16;for(let E=0,R=v.length;E<R;E++){const b=Array.isArray(v[E])?v[E]:[v[E]];for(let M=0,C=b.length;M<C;M++){const U=b[M],N=Array.isArray(U.value)?U.value:[U.value];for(let B=0,W=N.length;B<W;B++){const V=N[B],Z=g(V),H=y%T,ie=H%Z.boundary,he=H+ie;y+=ie,he!==0&&T-he<Z.storage&&(y+=T-he),U.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=Z.storage}}}const w=y%T;return w>0&&(y+=T-w),_.__size=y,_.__cache={},this}function g(_){const v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function x(_){const v=_.target;v.removeEventListener("dispose",x);const y=o.indexOf(v.__bindingPointIndex);o.splice(y,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(const _ in i)s.deleteBuffer(i[_]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class rM{constructor(e={}){const{canvas:t=Um(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),g=new Int32Array(4);let x=null,p=null;const _=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Tt,this.toneMapping=Vi,this.toneMappingExposure=1;const y=this;let T=!1,w=0,E=0,R=null,b=-1,M=null;const C=new ct,U=new ct;let N=null;const B=new re(0);let W=0,V=t.width,Z=t.height,H=1,ie=null,he=null;const pe=new ct(0,0,V,Z),ve=new ct(0,0,V,Z);let Be=!1;const K=new Bh;let ue=!1,Se=!1;this.transmissionResolutionScale=1;const ce=new Oe,Te=new Oe,Pe=new P,ne=new ct,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function He(){return R===null?H:1}let k=n;function Gt(A,F){return t.getContext(A,F)}try{const A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Eh}`),t.addEventListener("webglcontextlost",te,!1),t.addEventListener("webglcontextrestored",be,!1),t.addEventListener("webglcontextcreationerror",Me,!1),k===null){const F="webgl2";if(k=Gt(F,A),k===null)throw Gt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let et,st,De,Et,Ie,L,S,G,ee,se,J,Le,ye,Ee,lt,de,Ae,Ge,We,Re,rt,Ze,St,O;function ge(){et=new my(k),et.init(),Ze=new Z_(k,et),st=new cy(k,et,e,Ze),De=new Y_(k,et),st.reverseDepthBuffer&&d&&De.buffers.depth.setReversed(!0),Et=new vy(k),Ie=new U_,L=new $_(k,et,De,Ie,st,Ze,Et),S=new hy(y),G=new py(y),ee=new w1(k),St=new oy(k,ee),se=new gy(k,ee,Et,St),J=new _y(k,se,ee,Et),We=new yy(k,st,L),de=new ly(Ie),Le=new N_(y,S,G,et,st,St,de),ye=new iM(y,Ie),Ee=new F_,lt=new W_(et),Ge=new ry(y,S,G,De,J,f,c),Ae=new K_(y,J,st),O=new sM(k,Et,st,De),Re=new ay(k,et,Et),rt=new xy(k,et,Et),Et.programs=Le.programs,y.capabilities=st,y.extensions=et,y.properties=Ie,y.renderLists=Ee,y.shadowMap=Ae,y.state=De,y.info=Et}ge();const j=new tM(y,k);this.xr=j,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const A=et.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=et.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(A){A!==void 0&&(H=A,this.setSize(V,Z,!1))},this.getSize=function(A){return A.set(V,Z)},this.setSize=function(A,F,X=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=A,Z=F,t.width=Math.floor(A*H),t.height=Math.floor(F*H),X===!0&&(t.style.width=A+"px",t.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(V*H,Z*H).floor()},this.setDrawingBufferSize=function(A,F,X){V=A,Z=F,H=X,t.width=Math.floor(A*X),t.height=Math.floor(F*X),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(pe)},this.setViewport=function(A,F,X,q){A.isVector4?pe.set(A.x,A.y,A.z,A.w):pe.set(A,F,X,q),De.viewport(C.copy(pe).multiplyScalar(H).round())},this.getScissor=function(A){return A.copy(ve)},this.setScissor=function(A,F,X,q){A.isVector4?ve.set(A.x,A.y,A.z,A.w):ve.set(A,F,X,q),De.scissor(U.copy(ve).multiplyScalar(H).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(A){De.setScissorTest(Be=A)},this.setOpaqueSort=function(A){ie=A},this.setTransparentSort=function(A){he=A},this.getClearColor=function(A){return A.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,X=!0){let q=0;if(A){let z=!1;if(R!==null){const ae=R.texture.format;z=ae===Dh||ae===Ih||ae===Lh}if(z){const ae=R.texture.type,xe=ae===wi||ae===ps||ae===to||ae===cr||ae===Ch||ae===Ph,we=Ge.getClearColor(),Ce=Ge.getClearAlpha(),Xe=we.r,Ke=we.g,ke=we.b;xe?(m[0]=Xe,m[1]=Ke,m[2]=ke,m[3]=Ce,k.clearBufferuiv(k.COLOR,0,m)):(g[0]=Xe,g[1]=Ke,g[2]=ke,g[3]=Ce,k.clearBufferiv(k.COLOR,0,g))}else q|=k.COLOR_BUFFER_BIT}F&&(q|=k.DEPTH_BUFFER_BIT),X&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",te,!1),t.removeEventListener("webglcontextrestored",be,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),Ge.dispose(),Ee.dispose(),lt.dispose(),Ie.dispose(),S.dispose(),G.dispose(),J.dispose(),St.dispose(),O.dispose(),Le.dispose(),j.dispose(),j.removeEventListener("sessionstart",gu),j.removeEventListener("sessionend",xu),Ki.stop()};function te(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function be(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const A=Et.autoReset,F=Ae.enabled,X=Ae.autoUpdate,q=Ae.needsUpdate,z=Ae.type;ge(),Et.autoReset=A,Ae.enabled=F,Ae.autoUpdate=X,Ae.needsUpdate=q,Ae.type=z}function Me(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function $e(A){const F=A.target;F.removeEventListener("dispose",$e),Pt(F)}function Pt(A){Qt(A),Ie.remove(A)}function Qt(A){const F=Ie.get(A).programs;F!==void 0&&(F.forEach(function(X){Le.releaseProgram(X)}),A.isShaderMaterial&&Le.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,X,q,z,ae){F===null&&(F=oe);const xe=z.isMesh&&z.matrixWorld.determinant()<0,we=x0(A,F,X,q,z);De.setMaterial(q,xe);let Ce=X.index,Xe=1;if(q.wireframe===!0){if(Ce=se.getWireframeAttribute(X),Ce===void 0)return;Xe=2}const Ke=X.drawRange,ke=X.attributes.position;let ht=Ke.start*Xe,mt=(Ke.start+Ke.count)*Xe;ae!==null&&(ht=Math.max(ht,ae.start*Xe),mt=Math.min(mt,(ae.start+ae.count)*Xe)),Ce!==null?(ht=Math.max(ht,0),mt=Math.min(mt,Ce.count)):ke!=null&&(ht=Math.max(ht,0),mt=Math.min(mt,ke.count));const zt=mt-ht;if(zt<0||zt===1/0)return;St.setup(z,q,we,X,Ce);let Lt,dt=Re;if(Ce!==null&&(Lt=ee.get(Ce),dt=rt,dt.setIndex(Lt)),z.isMesh)q.wireframe===!0?(De.setLineWidth(q.wireframeLinewidth*He()),dt.setMode(k.LINES)):dt.setMode(k.TRIANGLES);else if(z.isLine){let Fe=q.linewidth;Fe===void 0&&(Fe=1),De.setLineWidth(Fe*He()),z.isLineSegments?dt.setMode(k.LINES):z.isLineLoop?dt.setMode(k.LINE_LOOP):dt.setMode(k.LINE_STRIP)}else z.isPoints?dt.setMode(k.POINTS):z.isSprite&&dt.setMode(k.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)is("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),dt.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))dt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Fe=z._multiDrawStarts,$t=z._multiDrawCounts,gt=z._multiDrawCount,Nn=Ce?ee.get(Ce).bytesPerElement:1,ys=Ie.get(q).currentProgram.getUniforms();for(let vn=0;vn<gt;vn++)ys.setValue(k,"_gl_DrawID",vn),dt.render(Fe[vn]/Nn,$t[vn])}else if(z.isInstancedMesh)dt.renderInstances(ht,zt,z.count);else if(X.isInstancedBufferGeometry){const Fe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,$t=Math.min(X.instanceCount,Fe);dt.renderInstances(ht,zt,$t)}else dt.render(ht,zt)};function xt(A,F,X){A.transparent===!0&&A.side===nn&&A.forceSinglePass===!1?(A.side=jt,A.needsUpdate=!0,Po(A,F,X),A.side=bi,A.needsUpdate=!0,Po(A,F,X),A.side=nn):Po(A,F,X)}this.compile=function(A,F,X=null){X===null&&(X=A),p=lt.get(X),p.init(F),v.push(p),X.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),A!==X&&A.traverseVisible(function(z){z.isLight&&z.layers.test(F.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const q=new Set;return A.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ae=z.material;if(ae)if(Array.isArray(ae))for(let xe=0;xe<ae.length;xe++){const we=ae[xe];xt(we,X,z),q.add(we)}else xt(ae,X,z),q.add(ae)}),p=v.pop(),q},this.compileAsync=function(A,F,X=null){const q=this.compile(A,F,X);return new Promise(z=>{function ae(){if(q.forEach(function(xe){Ie.get(xe).currentProgram.isReady()&&q.delete(xe)}),q.size===0){z(A);return}setTimeout(ae,10)}et.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let kn=null;function ri(A){kn&&kn(A)}function gu(){Ki.stop()}function xu(){Ki.start()}const Ki=new Pp;Ki.setAnimationLoop(ri),typeof self<"u"&&Ki.setContext(self),this.setAnimationLoop=function(A){kn=A,j.setAnimationLoop(A),A===null?Ki.stop():Ki.start()},j.addEventListener("sessionstart",gu),j.addEventListener("sessionend",xu),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(F),F=j.getCamera()),A.isScene===!0&&A.onBeforeRender(y,A,F,R),p=lt.get(A,v.length),p.init(F),v.push(p),Te.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),K.setFromProjectionMatrix(Te),Se=this.localClippingEnabled,ue=de.init(this.clippingPlanes,Se),x=Ee.get(A,_.length),x.init(),_.push(x),j.enabled===!0&&j.isPresenting===!0){const ae=y.xr.getDepthSensingMesh();ae!==null&&oc(ae,F,-1/0,y.sortObjects)}oc(A,F,0,y.sortObjects),x.finish(),y.sortObjects===!0&&x.sort(ie,he),qe=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,qe&&Ge.addToRenderList(x,A),this.info.render.frame++,ue===!0&&de.beginShadows();const X=p.state.shadowsArray;Ae.render(X,A,F),ue===!0&&de.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=x.opaque,z=x.transmissive;if(p.setupLights(),F.isArrayCamera){const ae=F.cameras;if(z.length>0)for(let xe=0,we=ae.length;xe<we;xe++){const Ce=ae[xe];yu(q,z,A,Ce)}qe&&Ge.render(A);for(let xe=0,we=ae.length;xe<we;xe++){const Ce=ae[xe];vu(x,A,Ce,Ce.viewport)}}else z.length>0&&yu(q,z,A,F),qe&&Ge.render(A),vu(x,A,F);R!==null&&E===0&&(L.updateMultisampleRenderTarget(R),L.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(y,A,F),St.resetDefaultState(),b=-1,M=null,v.pop(),v.length>0?(p=v[v.length-1],ue===!0&&de.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function oc(A,F,X,q){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||K.intersectsSprite(A)){q&&ne.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Te);const xe=J.update(A),we=A.material;we.visible&&x.push(A,xe,we,X,ne.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||K.intersectsObject(A))){const xe=J.update(A),we=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ne.copy(A.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),ne.copy(xe.boundingSphere.center)),ne.applyMatrix4(A.matrixWorld).applyMatrix4(Te)),Array.isArray(we)){const Ce=xe.groups;for(let Xe=0,Ke=Ce.length;Xe<Ke;Xe++){const ke=Ce[Xe],ht=we[ke.materialIndex];ht&&ht.visible&&x.push(A,xe,ht,X,ne.z,ke)}}else we.visible&&x.push(A,xe,we,X,ne.z,null)}}const ae=A.children;for(let xe=0,we=ae.length;xe<we;xe++)oc(ae[xe],F,X,q)}function vu(A,F,X,q){const z=A.opaque,ae=A.transmissive,xe=A.transparent;p.setupLightsView(X),ue===!0&&de.setGlobalState(y.clippingPlanes,X),q&&De.viewport(C.copy(q)),z.length>0&&Co(z,F,X),ae.length>0&&Co(ae,F,X),xe.length>0&&Co(xe,F,X),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function yu(A,F,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new ms(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?yo:wi,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const ae=p.state.transmissionRenderTarget[q.id],xe=q.viewport||C;ae.setSize(xe.z*y.transmissionResolutionScale,xe.w*y.transmissionResolutionScale);const we=y.getRenderTarget();y.setRenderTarget(ae),y.getClearColor(B),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),qe&&Ge.render(X);const Ce=y.toneMapping;y.toneMapping=Vi;const Xe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),ue===!0&&de.setGlobalState(y.clippingPlanes,q),Co(A,X,q),L.updateMultisampleRenderTarget(ae),L.updateRenderTargetMipmap(ae),et.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let ke=0,ht=F.length;ke<ht;ke++){const mt=F[ke],zt=mt.object,Lt=mt.geometry,dt=mt.material,Fe=mt.group;if(dt.side===nn&&zt.layers.test(q.layers)){const $t=dt.side;dt.side=jt,dt.needsUpdate=!0,_u(zt,X,q,Lt,dt,Fe),dt.side=$t,dt.needsUpdate=!0,Ke=!0}}Ke===!0&&(L.updateMultisampleRenderTarget(ae),L.updateRenderTargetMipmap(ae))}y.setRenderTarget(we),y.setClearColor(B,W),Xe!==void 0&&(q.viewport=Xe),y.toneMapping=Ce}function Co(A,F,X){const q=F.isScene===!0?F.overrideMaterial:null;for(let z=0,ae=A.length;z<ae;z++){const xe=A[z],we=xe.object,Ce=xe.geometry,Xe=q===null?xe.material:q,Ke=xe.group;we.layers.test(X.layers)&&_u(we,F,X,Ce,Xe,Ke)}}function _u(A,F,X,q,z,ae){A.onBeforeRender(y,F,X,q,z,ae),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),z.onBeforeRender(y,F,X,q,A,ae),z.transparent===!0&&z.side===nn&&z.forceSinglePass===!1?(z.side=jt,z.needsUpdate=!0,y.renderBufferDirect(X,F,q,z,A,ae),z.side=bi,z.needsUpdate=!0,y.renderBufferDirect(X,F,q,z,A,ae),z.side=nn):y.renderBufferDirect(X,F,q,z,A,ae),A.onAfterRender(y,F,X,q,z,ae)}function Po(A,F,X){F.isScene!==!0&&(F=oe);const q=Ie.get(A),z=p.state.lights,ae=p.state.shadowsArray,xe=z.state.version,we=Le.getParameters(A,z.state,ae,F,X),Ce=Le.getProgramCacheKey(we);let Xe=q.programs;q.environment=A.isMeshStandardMaterial?F.environment:null,q.fog=F.fog,q.envMap=(A.isMeshStandardMaterial?G:S).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Xe===void 0&&(A.addEventListener("dispose",$e),Xe=new Map,q.programs=Xe);let Ke=Xe.get(Ce);if(Ke!==void 0){if(q.currentProgram===Ke&&q.lightsStateVersion===xe)return bu(A,we),Ke}else we.uniforms=Le.getUniforms(A),A.onBeforeCompile(we,y),Ke=Le.acquireProgram(we,Ce),Xe.set(Ce,Ke),q.uniforms=we.uniforms;const ke=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=de.uniform),bu(A,we),q.needsLights=y0(A),q.lightsStateVersion=xe,q.needsLights&&(ke.ambientLightColor.value=z.state.ambient,ke.lightProbe.value=z.state.probe,ke.directionalLights.value=z.state.directional,ke.directionalLightShadows.value=z.state.directionalShadow,ke.spotLights.value=z.state.spot,ke.spotLightShadows.value=z.state.spotShadow,ke.rectAreaLights.value=z.state.rectArea,ke.ltc_1.value=z.state.rectAreaLTC1,ke.ltc_2.value=z.state.rectAreaLTC2,ke.pointLights.value=z.state.point,ke.pointLightShadows.value=z.state.pointShadow,ke.hemisphereLights.value=z.state.hemi,ke.directionalShadowMap.value=z.state.directionalShadowMap,ke.directionalShadowMatrix.value=z.state.directionalShadowMatrix,ke.spotShadowMap.value=z.state.spotShadowMap,ke.spotLightMatrix.value=z.state.spotLightMatrix,ke.spotLightMap.value=z.state.spotLightMap,ke.pointShadowMap.value=z.state.pointShadowMap,ke.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=Ke,q.uniformsList=null,Ke}function Mu(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=ba.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function bu(A,F){const X=Ie.get(A);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function x0(A,F,X,q,z){F.isScene!==!0&&(F=oe),L.resetTextureUnits();const ae=F.fog,xe=q.isMeshStandardMaterial?F.environment:null,we=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:un,Ce=(q.isMeshStandardMaterial?G:S).get(q.envMap||xe),Xe=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Ke=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ke=!!X.morphAttributes.position,ht=!!X.morphAttributes.normal,mt=!!X.morphAttributes.color;let zt=Vi;q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(zt=y.toneMapping);const Lt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,dt=Lt!==void 0?Lt.length:0,Fe=Ie.get(q),$t=p.state.lights;if(ue===!0&&(Se===!0||A!==M)){const on=A===M&&q.id===b;de.setState(q,A,on)}let gt=!1;q.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==$t.state.version||Fe.outputColorSpace!==we||z.isBatchedMesh&&Fe.batching===!1||!z.isBatchedMesh&&Fe.batching===!0||z.isBatchedMesh&&Fe.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Fe.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Fe.instancing===!1||!z.isInstancedMesh&&Fe.instancing===!0||z.isSkinnedMesh&&Fe.skinning===!1||!z.isSkinnedMesh&&Fe.skinning===!0||z.isInstancedMesh&&Fe.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Fe.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Fe.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Fe.instancingMorph===!1&&z.morphTexture!==null||Fe.envMap!==Ce||q.fog===!0&&Fe.fog!==ae||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==de.numPlanes||Fe.numIntersection!==de.numIntersection)||Fe.vertexAlphas!==Xe||Fe.vertexTangents!==Ke||Fe.morphTargets!==ke||Fe.morphNormals!==ht||Fe.morphColors!==mt||Fe.toneMapping!==zt||Fe.morphTargetsCount!==dt)&&(gt=!0):(gt=!0,Fe.__version=q.version);let Nn=Fe.currentProgram;gt===!0&&(Nn=Po(q,F,z));let ys=!1,vn=!1,Sr=!1;const Rt=Nn.getUniforms(),Tn=Fe.uniforms;if(De.useProgram(Nn.program)&&(ys=!0,vn=!0,Sr=!0),q.id!==b&&(b=q.id,vn=!0),ys||M!==A){De.buffers.depth.getReversed()?(ce.copy(A.projectionMatrix),Fm(ce),zm(ce),Rt.setValue(k,"projectionMatrix",ce)):Rt.setValue(k,"projectionMatrix",A.projectionMatrix),Rt.setValue(k,"viewMatrix",A.matrixWorldInverse);const fn=Rt.map.cameraPosition;fn!==void 0&&fn.setValue(k,Pe.setFromMatrixPosition(A.matrixWorld)),st.logarithmicDepthBuffer&&Rt.setValue(k,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Rt.setValue(k,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,vn=!0,Sr=!0)}if(z.isSkinnedMesh){Rt.setOptional(k,z,"bindMatrix"),Rt.setOptional(k,z,"bindMatrixInverse");const on=z.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),Rt.setValue(k,"boneTexture",on.boneTexture,L))}z.isBatchedMesh&&(Rt.setOptional(k,z,"batchingTexture"),Rt.setValue(k,"batchingTexture",z._matricesTexture,L),Rt.setOptional(k,z,"batchingIdTexture"),Rt.setValue(k,"batchingIdTexture",z._indirectTexture,L),Rt.setOptional(k,z,"batchingColorTexture"),z._colorsTexture!==null&&Rt.setValue(k,"batchingColorTexture",z._colorsTexture,L));const En=X.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&We.update(z,X,Nn),(vn||Fe.receiveShadow!==z.receiveShadow)&&(Fe.receiveShadow=z.receiveShadow,Rt.setValue(k,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Tn.envMap.value=Ce,Tn.flipEnvMap.value=Ce.isCubeTexture&&Ce.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&F.environment!==null&&(Tn.envMapIntensity.value=F.environmentIntensity),vn&&(Rt.setValue(k,"toneMappingExposure",y.toneMappingExposure),Fe.needsLights&&v0(Tn,Sr),ae&&q.fog===!0&&ye.refreshFogUniforms(Tn,ae),ye.refreshMaterialUniforms(Tn,q,H,Z,p.state.transmissionRenderTarget[A.id]),ba.upload(k,Mu(Fe),Tn,L)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ba.upload(k,Mu(Fe),Tn,L),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Rt.setValue(k,"center",z.center),Rt.setValue(k,"modelViewMatrix",z.modelViewMatrix),Rt.setValue(k,"normalMatrix",z.normalMatrix),Rt.setValue(k,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const on=q.uniformsGroups;for(let fn=0,ac=on.length;fn<ac;fn++){const ji=on[fn];O.update(ji,Nn),O.bind(ji,Nn)}}return Nn}function v0(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function y0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,F,X){Ie.get(A.texture).__webglTexture=F,Ie.get(A.depthTexture).__webglTexture=X;const q=Ie.get(A);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,F){const X=Ie.get(A);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0};const _0=k.createFramebuffer();this.setRenderTarget=function(A,F=0,X=0){R=A,w=F,E=X;let q=!0,z=null,ae=!1,xe=!1;if(A){const Ce=Ie.get(A);if(Ce.__useDefaultFramebuffer!==void 0)De.bindFramebuffer(k.FRAMEBUFFER,null),q=!1;else if(Ce.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(Ce.__hasExternalTextures)L.rebindTextures(A,Ie.get(A.texture).__webglTexture,Ie.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ke=A.depthTexture;if(Ce.__boundDepthTexture!==ke){if(ke!==null&&Ie.has(ke)&&(A.width!==ke.image.width||A.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const Xe=A.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(xe=!0);const Ke=Ie.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ke[F])?z=Ke[F][X]:z=Ke[F],ae=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?z=Ie.get(A).__webglMultisampledFramebuffer:Array.isArray(Ke)?z=Ke[X]:z=Ke,C.copy(A.viewport),U.copy(A.scissor),N=A.scissorTest}else C.copy(pe).multiplyScalar(H).floor(),U.copy(ve).multiplyScalar(H).floor(),N=Be;if(X!==0&&(z=_0),De.bindFramebuffer(k.FRAMEBUFFER,z)&&q&&De.drawBuffers(A,z),De.viewport(C),De.scissor(U),De.setScissorTest(N),ae){const Ce=Ie.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ce.__webglTexture,X)}else if(xe){const Ce=Ie.get(A.texture),Xe=F;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ce.__webglTexture,X,Xe)}else if(A!==null&&X!==0){const Ce=Ie.get(A.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ce.__webglTexture,X)}b=-1},this.readRenderTargetPixels=function(A,F,X,q,z,ae,xe){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let we=Ie.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we){De.bindFramebuffer(k.FRAMEBUFFER,we);try{const Ce=A.texture,Xe=Ce.format,Ke=Ce.type;if(!st.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-q&&X>=0&&X<=A.height-z&&k.readPixels(F,X,q,z,Ze.convert(Xe),Ze.convert(Ke),ae)}finally{const Ce=R!==null?Ie.get(R).__webglFramebuffer:null;De.bindFramebuffer(k.FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(A,F,X,q,z,ae,xe){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=Ie.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&xe!==void 0&&(we=we[xe]),we){const Ce=A.texture,Xe=Ce.format,Ke=Ce.type;if(!st.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=A.width-q&&X>=0&&X<=A.height-z){De.bindFramebuffer(k.FRAMEBUFFER,we);const ke=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ke),k.bufferData(k.PIXEL_PACK_BUFFER,ae.byteLength,k.STREAM_READ),k.readPixels(F,X,q,z,Ze.convert(Xe),Ze.convert(Ke),0);const ht=R!==null?Ie.get(R).__webglFramebuffer:null;De.bindFramebuffer(k.FRAMEBUFFER,ht);const mt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Om(k,mt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ke),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ae),k.deleteBuffer(ke),k.deleteSync(mt),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,F=null,X=0){A.isTexture!==!0&&(is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,A=arguments[1]);const q=Math.pow(2,-X),z=Math.floor(A.image.width*q),ae=Math.floor(A.image.height*q),xe=F!==null?F.x:0,we=F!==null?F.y:0;L.setTexture2D(A,0),k.copyTexSubImage2D(k.TEXTURE_2D,X,0,0,xe,we,z,ae),De.unbindTexture()};const M0=k.createFramebuffer(),b0=k.createFramebuffer();this.copyTextureToTexture=function(A,F,X=null,q=null,z=0,ae=null){A.isTexture!==!0&&(is("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,A=arguments[1],F=arguments[2],ae=arguments[3]||0,X=null),ae===null&&(z!==0?(is("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=z,z=0):ae=0);let xe,we,Ce,Xe,Ke,ke,ht,mt,zt;const Lt=A.isCompressedTexture?A.mipmaps[ae]:A.image;if(X!==null)xe=X.max.x-X.min.x,we=X.max.y-X.min.y,Ce=X.isBox3?X.max.z-X.min.z:1,Xe=X.min.x,Ke=X.min.y,ke=X.isBox3?X.min.z:0;else{const En=Math.pow(2,-z);xe=Math.floor(Lt.width*En),we=Math.floor(Lt.height*En),A.isDataArrayTexture?Ce=Lt.depth:A.isData3DTexture?Ce=Math.floor(Lt.depth*En):Ce=1,Xe=0,Ke=0,ke=0}q!==null?(ht=q.x,mt=q.y,zt=q.z):(ht=0,mt=0,zt=0);const dt=Ze.convert(F.format),Fe=Ze.convert(F.type);let $t;F.isData3DTexture?(L.setTexture3D(F,0),$t=k.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(L.setTexture2DArray(F,0),$t=k.TEXTURE_2D_ARRAY):(L.setTexture2D(F,0),$t=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,F.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,F.unpackAlignment);const gt=k.getParameter(k.UNPACK_ROW_LENGTH),Nn=k.getParameter(k.UNPACK_IMAGE_HEIGHT),ys=k.getParameter(k.UNPACK_SKIP_PIXELS),vn=k.getParameter(k.UNPACK_SKIP_ROWS),Sr=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,Lt.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Lt.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Xe),k.pixelStorei(k.UNPACK_SKIP_ROWS,Ke),k.pixelStorei(k.UNPACK_SKIP_IMAGES,ke);const Rt=A.isDataArrayTexture||A.isData3DTexture,Tn=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){const En=Ie.get(A),on=Ie.get(F),fn=Ie.get(En.__renderTarget),ac=Ie.get(on.__renderTarget);De.bindFramebuffer(k.READ_FRAMEBUFFER,fn.__webglFramebuffer),De.bindFramebuffer(k.DRAW_FRAMEBUFFER,ac.__webglFramebuffer);for(let ji=0;ji<Ce;ji++)Rt&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ie.get(A).__webglTexture,z,ke+ji),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Ie.get(F).__webglTexture,ae,zt+ji)),k.blitFramebuffer(Xe,Ke,xe,we,ht,mt,xe,we,k.DEPTH_BUFFER_BIT,k.NEAREST);De.bindFramebuffer(k.READ_FRAMEBUFFER,null),De.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(z!==0||A.isRenderTargetTexture||Ie.has(A)){const En=Ie.get(A),on=Ie.get(F);De.bindFramebuffer(k.READ_FRAMEBUFFER,M0),De.bindFramebuffer(k.DRAW_FRAMEBUFFER,b0);for(let fn=0;fn<Ce;fn++)Rt?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,En.__webglTexture,z,ke+fn):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,En.__webglTexture,z),Tn?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,on.__webglTexture,ae,zt+fn):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,on.__webglTexture,ae),z!==0?k.blitFramebuffer(Xe,Ke,xe,we,ht,mt,xe,we,k.COLOR_BUFFER_BIT,k.NEAREST):Tn?k.copyTexSubImage3D($t,ae,ht,mt,zt+fn,Xe,Ke,xe,we):k.copyTexSubImage2D($t,ae,ht,mt,Xe,Ke,xe,we);De.bindFramebuffer(k.READ_FRAMEBUFFER,null),De.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else Tn?A.isDataTexture||A.isData3DTexture?k.texSubImage3D($t,ae,ht,mt,zt,xe,we,Ce,dt,Fe,Lt.data):F.isCompressedArrayTexture?k.compressedTexSubImage3D($t,ae,ht,mt,zt,xe,we,Ce,dt,Lt.data):k.texSubImage3D($t,ae,ht,mt,zt,xe,we,Ce,dt,Fe,Lt):A.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,ae,ht,mt,xe,we,dt,Fe,Lt.data):A.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,ae,ht,mt,Lt.width,Lt.height,dt,Lt.data):k.texSubImage2D(k.TEXTURE_2D,ae,ht,mt,xe,we,dt,Fe,Lt);k.pixelStorei(k.UNPACK_ROW_LENGTH,gt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Nn),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ys),k.pixelStorei(k.UNPACK_SKIP_ROWS,vn),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Sr),ae===0&&F.generateMipmaps&&k.generateMipmap($t),De.unbindTexture()},this.copyTextureToTexture3D=function(A,F,X=null,q=null,z=0){return A.isTexture!==!0&&(is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,A=arguments[2],F=arguments[3],z=arguments[4]||0),is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,F,X,q,z)},this.initRenderTarget=function(A){Ie.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),De.unbindTexture()},this.resetState=function(){w=0,E=0,R=null,De.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}function Yd(s,e){if(e===hm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===Jl||e===Zf){let t=s.getIndex();if(t===null){const o=[],a=s.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=t.count-2,i=[];if(e===Jl)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}class oM extends _r{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new uM(t)}),this.register(function(t){return new dM(t)}),this.register(function(t){return new MM(t)}),this.register(function(t){return new bM(t)}),this.register(function(t){return new SM(t)}),this.register(function(t){return new pM(t)}),this.register(function(t){return new mM(t)}),this.register(function(t){return new gM(t)}),this.register(function(t){return new xM(t)}),this.register(function(t){return new hM(t)}),this.register(function(t){return new vM(t)}),this.register(function(t){return new fM(t)}),this.register(function(t){return new _M(t)}),this.register(function(t){return new yM(t)}),this.register(function(t){return new cM(t)}),this.register(function(t){return new wM(t)}),this.register(function(t){return new TM(t)})}load(e,t,n,i){const r=this;let o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){const l=$r.extractUrlBase(e);o=$r.resolveURL(l,this.path)}else o=$r.extractUrlBase(e);this.manager.itemStart(e);const a=function(l){i?i(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Ap(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r;const o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===Np){try{o[it.KHR_BINARY_GLTF]=new EM(e)}catch(u){i&&i(u);return}r=JSON.parse(o[it.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new zM(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case it.KHR_MATERIALS_UNLIT:o[u]=new lM;break;case it.KHR_DRACO_MESH_COMPRESSION:o[u]=new AM(r,this.dracoLoader);break;case it.KHR_TEXTURE_TRANSFORM:o[u]=new RM;break;case it.KHR_MESH_QUANTIZATION:o[u]=new CM;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,i)}parseAsync(e,t){const n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}}function aM(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}const it={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class cM{constructor(e){this.parser=e,this.name=it.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let i=t.cache.get(n);if(i)return i;const r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let l;const h=new re(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],un);const u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new rh(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new l1(h),l.distance=u;break;case"spot":l=new Cp(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),pi(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),i=Promise.resolve(l),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}}class lM{constructor(){this.name=it.KHR_MATERIALS_UNLIT}getMaterialType(){return Ft}extendParams(e,t,n){const i=[];e.color=new re(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],un),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,Tt))}return Promise.all(i)}}class hM{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}}class uM{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ii}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){const a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new le(a,a)}return Promise.all(r)}}class dM{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_DISPERSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ii}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class fM{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ii}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}}class pM{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SHEEN}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ii}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];t.sheenColor=new re(0,0,0),t.sheenRoughness=0,t.sheen=1;const o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){const a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],un)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,Tt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}}class mM{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ii}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}}class gM{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_VOLUME}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ii}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;const a=o.attenuationColor||[1,1,1];return t.attenuationColor=new re().setRGB(a[0],a[1],a[2],un),Promise.all(r)}}class xM{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_IOR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ii}extendMaterialParams(e,t){const i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class vM{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_SPECULAR}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ii}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));const a=o.specularColorFactor||[1,1,1];return t.specularColor=new re().setRGB(a[0],a[1],a[2],un),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,Tt)),Promise.all(r)}}class yM{constructor(e){this.parser=e,this.name=it.EXT_MATERIALS_BUMP}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ii}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}}class _M{constructor(e){this.parser=e,this.name=it.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){const n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:ii}extendMaterialParams(e,t){const n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}}class MM{constructor(e){this.parser=e,this.name=it.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}}class bM{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class SM{constructor(e){this.parser=e,this.name=it.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){const t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;const o=r.extensions[t],a=i.images[o.source];let c=n.textureLoader;if(a.uri){const l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){const t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}}class wM{constructor(e){this.name=it.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){const c=i.byteOffset||0,l=i.byteLength||0,h=i.count,u=i.byteStride,d=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){const f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,i.mode,i.filter),f})})}else return null}}class TM{constructor(e){this.name=it.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=t.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Rn.TRIANGLES&&l.mode!==Rn.TRIANGLE_STRIP&&l.mode!==Rn.TRIANGLE_FAN&&l.mode!==void 0)return null;const o=n.extensions[this.name].attributes,a=[],c={};for(const l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{const h=l.pop(),u=h.isGroup?h.children:[h],d=l[0].count,f=[];for(const m of u){const g=new Oe,x=new P,p=new In,_=new P(1,1,1),v=new Wn(m.geometry,m.material,d);for(let y=0;y<d;y++)c.TRANSLATION&&x.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&_.fromBufferAttribute(c.SCALE,y),v.setMatrixAt(y,g.compose(x,p,_));for(const y in c)if(y==="_COLOR_0"){const T=c[y];v.instanceColor=new Wi(T.array,T.itemSize,T.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,c[y]);Mt.prototype.copy.call(v,m),this.parser.assignFinalMaterial(v),f.push(v)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Np="glTF",Nr=12,$d={JSON:1313821514,BIN:5130562};class EM{constructor(e){this.name=it.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,Nr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Np)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Nr,r=new DataView(e,Nr);let o=0;for(;o<i;){const a=r.getUint32(o,!0);o+=4;const c=r.getUint32(o,!0);if(o+=4,c===$d.JSON){const l=new Uint8Array(e,Nr+o,a);this.content=n.decode(l)}else if(c===$d.BIN){const l=Nr+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class AM{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=it.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(const h in o){const u=ah[h]||h.toLowerCase();a[u]=o[h]}for(const h in e.attributes){const u=ah[h]||h.toLowerCase();if(o[h]!==void 0){const d=n.accessors[e.attributes[h]],f=tr[d.componentType];l[u]=f.name,c[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){i.decodeDracoFile(h,function(f){for(const m in f.attributes){const g=f.attributes[m],x=c[m];x!==void 0&&(g.normalized=x)}u(f)},a,l,un,d)})})}}class RM{constructor(){this.name=it.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}}class CM{constructor(){this.name=it.KHR_MESH_QUANTIZATION}}class Up extends bo{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=i-t,u=(n-t)/h,d=u*u,f=d*u,m=e*l,g=m-l,x=-2*f+3*d,p=f-d,_=1-x,v=p-d+u;for(let y=0;y!==a;y++){const T=o[g+y+a],w=o[g+y+c]*h,E=o[m+y+a],R=o[m+y]*h;r[y]=_*T+v*w+x*E+p*R}return r}}const PM=new In;class LM extends Up{interpolate_(e,t,n,i){const r=super.interpolate_(e,t,n,i);return PM.fromArray(r).normalize().toArray(r),r}}const Rn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},tr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Zd={9728:sn,9729:Mn,9984:Hf,9985:ga,9986:Br,9987:gi},Jd={33071:Bi,33648:Ia,10497:Si},qc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ah={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ki={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},IM={CUBICSPLINE:void 0,LINEAR:io,STEP:no},Kc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function DM(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Mo({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:bi})),s.DefaultMaterial}function ts(s,e,t){for(const n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function pi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function kM(s,e,t){let n=!1,i=!1,r=!1;for(let l=0,h=e.length;l<h;l++){const u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(i=!0),u.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){const u=e[l];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):s.attributes.position;o.push(d)}if(i){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):s.attributes.normal;a.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){const h=l[0],u=l[1],d=l[2];return n&&(s.morphAttributes.position=h),i&&(s.morphAttributes.normal=u),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function NM(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function UM(s){let e;const t=s.extensions&&s.extensions[it.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+jc(t.attributes):e=s.indices+":"+jc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+jc(s.targets[n]);return e}function jc(s){let e="";const t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function ch(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function OM(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const FM=new Oe;class zM{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new aM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,o=-1;if(typeof navigator<"u"){const a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;const c=a.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&o<98?this.textureLoader=new Rp(this.options.manager):this.textureLoader=new d1(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ap(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){const a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return ts(r,a,i),pi(a,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(const c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){const o=t[i].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){const o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const i=n.clone(),r=(o,a)=>{const c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(const[l,h]of o.children.entries())r(h,a.children[l])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const i=e(t[n]);if(i)return i}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let i=0;i<t.length;i++){const r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[it.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,o){n.load($r.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){const t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){const o=qc[i.type],a=tr[i.componentType],c=i.normalized===!0,l=new a(i.count*o);return Promise.resolve(new Jt(l,o,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){const a=o[0],c=qc[i.type],l=tr[i.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let g,x;if(f&&f!==u){const p=Math.floor(d/f),_="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let v=t.cache.get(_);v||(g=new l(a,p*f,i.count*f/h),v=new cp(g,f/h),t.cache.add(_,v)),x=new ro(v,c,d%f/h,m)}else a===null?g=new l(i.count*c):g=new l(a,d,i.count*c),x=new Jt(g,c,m);if(i.sparse!==void 0){const p=qc.SCALAR,_=tr[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,y=i.sparse.values.byteOffset||0,T=new _(o[1],v,i.sparse.count*p),w=new l(o[2],y,i.sparse.count*c);a!==null&&(x=new Jt(x.array.slice(),x.itemSize,x.normalized)),x.normalized=!1;for(let E=0,R=T.length;E<R;E++){const b=T[E];if(x.setX(b,w[E*c]),c>=2&&x.setY(b,w[E*c+1]),c>=3&&x.setZ(b,w[E*c+2]),c>=4&&x.setW(b,w[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}x.normalized=m}return x})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r];let a=this.textureLoader;if(o.uri){const c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){const i=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);const d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Zd[d.magFilter]||Mn,h.minFilter=Zd[d.minFilter]||gi,h.wrapS=Jd[d.wrapS]||Si,h.wrapT=Jd[d.wrapT]||Si,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==sn&&h.minFilter!==Mn,i.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){const n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());const o=i.images[e],a=self.URL||self.webkitURL;let c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;const d=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");const h=Promise.resolve(c).then(function(u){return new Promise(function(d,f){let m=d;t.isImageBitmapLoader===!0&&(m=function(g){const x=new Ht(g);x.needsUpdate=!0,d(x)}),t.load($r.resolveURL(u,r.path),m,void 0,f)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),pi(u,o),u.userData.mimeType=o.mimeType||OM(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,i){const r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[it.KHR_TEXTURE_TRANSFORM]){const a=n.extensions!==void 0?n.extensions[it.KHR_TEXTURE_TRANSFORM]:void 0;if(a){const c=r.associations.get(o);o=r.extensions[it.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){const a="PointsMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new Gh,bn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){const a="LineBasicMaterial:"+n.uuid;let c=this.cache.get(a);c||(c=new $a,bn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Mo}loadMaterial(e){const t=this,n=this.json,i=this.extensions,r=n.materials[e];let o;const a={},c=r.extensions||{},l=[];if(c[it.KHR_MATERIALS_UNLIT]){const u=i[it.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,t))}else{const u=r.pbrMetallicRoughness||{};if(a.color=new re(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],un),a.opacity=d[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,Tt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=nn);const h=r.alphaMode||Kc.OPAQUE;if(h===Kc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Kc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ft&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new le(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ft&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ft){const u=r.emissiveFactor;a.emissive=new re().setRGB(u[0],u[1],u[2],un)}return r.emissiveTexture!==void 0&&o!==Ft&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Tt)),Promise.all(l).then(function(){const u=new o(a);return r.name&&(u.name=r.name),pi(u,r),t.associations.set(u,{materials:e}),r.extensions&&ts(i,u,r),u})}createUniqueName(e){const t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[it.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return Qd(c,a,t)})}const o=[];for(let a=0,c=e.length;a<c;a++){const l=e[a],h=UM(l),u=i[h];if(u)o.push(u.promise);else{let d;l.extensions&&l.extensions[it.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=Qd(new pt,l,t),i[h]={primitive:l,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){const t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){const h=o[c].material===void 0?DM(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){const l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let f=0,m=h.length;f<m;f++){const g=h[f],x=o[f];let p;const _=l[f];if(x.mode===Rn.TRIANGLES||x.mode===Rn.TRIANGLE_STRIP||x.mode===Rn.TRIANGLE_FAN||x.mode===void 0)p=r.isSkinnedMesh===!0?new eh(g,_):new tt(g,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),x.mode===Rn.TRIANGLE_STRIP?p.geometry=Yd(p.geometry,Zf):x.mode===Rn.TRIANGLE_FAN&&(p.geometry=Yd(p.geometry,Jl));else if(x.mode===Rn.LINES)p=new Za(g,_);else if(x.mode===Rn.LINE_STRIP)p=new Hh(g,_);else if(x.mode===Rn.LINE_LOOP)p=new gg(g,_);else if(x.mode===Rn.POINTS)p=new dp(g,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+x.mode);Object.keys(p.geometry.morphAttributes).length>0&&NM(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),pi(p,r),x.extensions&&ts(i,p,x),t.assignFinalMaterial(p),u.push(p)}for(let f=0,m=u.length;f<m;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&ts(i,u[0],r),u[0];const d=new At;r.extensions&&ts(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,m=u.length;f<m;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new hn(Y.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Yh(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),pi(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),o=i,a=[],c=[];for(let l=0,h=o.length;l<h;l++){const u=o[l];if(u){a.push(u);const d=new Oe;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Ya(a,c)})}loadAnimation(e){const t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,d=i.channels.length;u<d;u++){const f=i.channels[u],m=i.samplers[f.sampler],g=f.target,x=g.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,_=i.parameters!==void 0?i.parameters[m.output]:m.output;g.node!==void 0&&(o.push(this.getDependency("node",x)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(m),h.push(g))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],m=u[2],g=u[3],x=u[4],p=[];for(let _=0,v=d.length;_<v;_++){const y=d[_],T=f[_],w=m[_],E=g[_],R=x[_];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();const b=n._createAnimationTracks(y,T,w,E,R);if(b)for(let M=0;M<b.length;M++)p.push(b[M])}return new Qg(r,void 0,p)})}createNodeMesh(e){const t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=i.weights.length;c<l;c++)a.morphTargetInfluences[c]=i.weights[c]}),o})}loadNode(e){const t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){const h=l[0],u=l[1],d=l[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,FM)});for(let f=0,m=u.length;f<m;f++)h.add(u[f]);return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Fh:l.length>1?h=new At:l.length===1?h=l[0]:h=new Mt,h!==l[0])for(let u=0,d=l.length;u<d;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),pi(h,r),r.extensions&&ts(n,h,r),r.matrix!==void 0){const u=new Oe;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return i.associations.has(h)||i.associations.set(h,{}),i.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],i=this,r=new At;n.name&&(r.name=i.createUniqueName(n.name)),pi(r,n),n.extensions&&ts(t,r,n);const o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(i.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);const l=h=>{const u=new Map;for(const[d,f]of i.associations)(d instanceof bn||d instanceof Ht)&&u.set(d,f);return h.traverse(d=>{const f=i.associations.get(d);f!=null&&u.set(d,f)}),u};return i.associations=l(r),r})}_createAnimationTracks(e,t,n,i,r){const o=[],a=e.name?e.name:e.uuid,c=[];ki[r.path]===ki.weights?e.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(a);let l;switch(ki[r.path]){case ki.weights:l=dr;break;case ki.rotation:l=fr;break;case ki.position:case ki.scale:l=pr;break;default:switch(n.itemSize){case 1:l=dr;break;case 2:case 3:default:l=pr;break}break}const h=i.interpolation!==void 0?IM[i.interpolation]:io,u=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const m=new l(c[d]+"."+ki[r.path],t.array,u,h);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=ch(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const i=this instanceof fr?LM:Up;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function BM(s,e,t){const n=e.attributes,i=new Ei;if(n.POSITION!==void 0){const a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(i.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),a.normalized){const h=ch(tr[a.componentType]);i.min.multiplyScalar(h),i.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const a=new P,c=new P;for(let l=0,h=r.length;l<h;l++){const u=r[l];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){const g=ch(tr[d.componentType]);c.multiplyScalar(g)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;const o=new Kn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function Qd(s,e,t){const n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){s.setAttribute(a,c)})}for(const o in n){const a=ah[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){const o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return at.workingColorSpace!==un&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),pi(s,e),BM(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?kM(s,e.targets,t):s})}function ef(s){const e=new Map,t=new Map,n=s.clone();return Op(s,n,function(i,r){e.set(r,i),t.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,o=e.get(i),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Op(s,e,t){t(s,e);for(let n=0;n<s.children.length;n++)Op(s.children[n],e.children[n],t)}const HM={kitBadges:new URL(""+new URL("kit-badges-v1-cseUr5nE.webp",import.meta.url).href,import.meta.url).href,venueMurals:new URL(""+new URL("sidelines-v1-CJL0_uiA.webp",import.meta.url).href,import.meta.url).href};function ls(s){const e=HM[s];return e?new URL(e,document.baseURI).href:void 0}class GM{constructor(){D(this,"group",new At);D(this,"mode","clear");D(this,"count",480);D(this,"flakes",new Float32Array(this.count*3));D(this,"drops",new Float32Array(this.count*6));D(this,"snowGeometry",new pt);D(this,"rainGeometry",new pt);D(this,"snow",new dp(this.snowGeometry,new Gh({color:15792639,size:.11,transparent:!0,opacity:.85,depthWrite:!1})));D(this,"rain",new Za(this.rainGeometry,new $a({color:13036543,transparent:!0,opacity:.55,depthWrite:!1})));D(this,"time",0);const e=document.createElement("canvas");e.width=e.height=32;const t=e.getContext("2d"),n=t.createRadialGradient(16,16,2,16,16,15);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.55,"rgba(255,255,255,.85)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.fillRect(0,0,32,32),this.snow.material.map=new Ai(e);for(let i=0;i<this.flakes.length;i+=3)this.flakes[i]=Math.random()*36-18,this.flakes[i+1]=Math.random()*12,this.flakes[i+2]=Math.random()*32-16;this.snowGeometry.setAttribute("position",new Jt(this.flakes,3).setUsage(ku)),this.rainGeometry.setAttribute("position",new Jt(this.drops,3).setUsage(ku)),this.snow.frustumCulled=this.rain.frustumCulled=!1,this.group.add(this.snow,this.rain)}update(e,t,n){const i=this.mode==="rain";if(this.rain.visible=i,this.snow.visible=this.mode==="snow",this.mode!=="clear"){this.time+=e,this.group.position.set(t,0,n);for(let r=0;r<this.flakes.length;r+=3){const o=i?2.8:Math.sin(this.time*1.6+r)*.72;if(this.flakes[r]=(this.flakes[r]+o*e+54)%36-18,this.flakes[r+1]=(this.flakes[r+1]-(i?14:1.25+r%5*.13)*e+12)%12,i){const[a,c,l]=this.flakes.subarray(r,r+3);this.drops.set([a,c,l,a-.1,c+.54,l],r*2)}}(i?this.rainGeometry:this.snowGeometry).getAttribute("position").needsUpdate=!0}}dispose(){var e;this.snowGeometry.dispose(),this.rainGeometry.dispose(),(e=this.snow.material.map)==null||e.dispose(),this.snow.material.dispose(),this.rain.material.dispose()}}const VM=new P(0,1,0);function Fp(s,e,t){s.computeVertexNormals();const n=s.getAttribute("normal"),i=new P,r=new P;for(let o=0;o<e;o++){const a=o*(t+1),c=a+t;i.fromBufferAttribute(n,a).add(r.fromBufferAttribute(n,c)).normalize(),n.setXYZ(a,i.x,i.y,i.z),n.setXYZ(c,i.x,i.y,i.z)}return s}function zp(s,e){const t=[];for(let n=0;n<s-1;n++)for(let i=0;i<e;i++){const r=n*(e+1)+i,o=r+e+1;t.push(r,r+1,o,r+1,o+1,o)}return t}function Dt(s,e=14){const t=[...s].sort((h,u)=>h.y-u.y),n=t[0],i=t[t.length-1],r=[{...n,rx:1e-4,rz:1e-4},...t,{...i,rx:1e-4,rz:1e-4}],o=[],a=[],c=i.y-n.y||1;for(const h of r)for(let u=0;u<=e;u++){const d=-Math.PI/2+u/e*Math.PI*2;o.push((h.x??0)+Math.sin(d)*h.rx,h.y,(h.z??0)+Math.cos(d)*h.rz),a.push(u/e,(h.y-n.y)/c)}const l=new pt;return l.setAttribute("position",new Ve(o,3)),l.setAttribute("uv",new Ve(a,2)),l.setIndex(zp(r.length,e)),Fp(l,r.length,e)}function Ue(s,e,t=6,n=1){const i=g=>typeof e=="number"?e:e[g],r=s.length,o=[],a=[],c=new P,l=new P,h=new P,u=new P,d=s[1].clone().sub(s[0]).normalize();l.crossVectors(Math.abs(d.y)>.9?new P(0,0,1):VM,d).normalize();const f=[0,...s.keys(),r-1];f.forEach((g,x)=>{c.copy(s[Math.min(r-1,g+1)]).sub(s[Math.max(0,g-1)]).normalize(),l.addScaledVector(c,-l.dot(c)).normalize(),h.crossVectors(c,l);const p=x===0||x===f.length-1?1e-4:Math.max(1e-4,i(g));for(let _=0;_<=t;_++){const v=_/t*Math.PI*2;u.copy(s[g]).addScaledVector(l,Math.cos(v)*p).addScaledVector(h,Math.sin(v)*p*n),o.push(u.x,u.y,u.z),a.push(_/t,g/(r-1))}});const m=new pt;return m.setAttribute("position",new Ve(o,3)),m.setAttribute("uv",new Ve(a,2)),m.setIndex(zp(f.length,t)),Fp(m,f.length,t)}const I=(s,e,t)=>new P(s,e,t);function _e(s=0,e=0,t=0,n=1,i=n,r=n,o=0,a=0,c=0){return new Oe().compose(I(s,e,t),new In().setFromEuler(new wn(o,a,c)),I(n,i,r))}class qn{constructor(){D(this,"positions",[]);D(this,"normals",[]);D(this,"colors",[]);D(this,"uvs",[]);D(this,"data",[]);D(this,"bones",[]);D(this,"weights",[]);D(this,"indices",[])}add(e,{color:t=16777215,at:n,skin:i=0,group:r=0,data:o=[0,0],uv:a=[0,0,1,1]}={}){var v,y;const c=e.getAttribute("position"),l=e.getAttribute("normal"),h=e.getAttribute("uv"),u=this.positions.length/3,d=new P,f=new P,m=new re,g=n?new Ye().getNormalMatrix(n):void 0,x=n?n.determinant()<0:!1;typeof t!="function"&&m.set(t);for(let T=0;T<c.count;T++){d.fromBufferAttribute(c,T),f.fromBufferAttribute(l,T),n&&d.applyMatrix4(n),g&&f.applyMatrix3(g).normalize(),typeof t=="function"&&t(d,m),this.positions.push(d.x,d.y,d.z),this.normals.push(f.x,f.y,f.z),this.colors.push(m.r,m.g,m.b),this.uvs.push(Y.lerp(a[0],a[2],(h==null?void 0:h.getX(T))??0),Y.lerp(a[1],a[3],(h==null?void 0:h.getY(T))??0)),this.data.push(...o);const[w,E,R]=typeof i=="number"?[i,i,0]:i(d);this.bones.push(w,E,0,0),this.weights.push(1-R,R,0,0)}const p=(v=this.indices)[r]??(v[r]=[]),_=((y=e.index)==null?void 0:y.count)??c.count;for(let T=0;T<_;T+=3){const[w,E,R]=[0,1,2].map(b=>u+(e.index?e.index.getX(T+b):T+b));x?p.push(w,R,E):p.push(w,E,R)}return this}box(e,t,n,i,r,o,a,c=0,l=0,h=0){return this.add(WM,{color:a,at:_e(e,t,n,i,r,o,l,c,h)})}ball(e,t,n,i,r,o,a){return this.add(XM,{color:a,at:_e(e,t,n,i,r,o)})}build(e=!1){const t=new pt,n=(r,o,a)=>t.setAttribute(r,new Ve(o,a));n("position",this.positions,3),n("normal",this.normals,3),n("color",this.colors,3),n("uv",this.uvs,2),n("data",this.data,2),e&&(t.setAttribute("skinIndex",new Uh(this.bones,4)),n("skinWeight",this.weights,4));const i=[];return this.indices.forEach((r,o)=>{this.indices.length>1&&t.addGroup(i.length,r.length,o);for(const a of r)i.push(a)}),t.setIndex(i),t.computeBoundingSphere(),t}mesh(e,t=!0){const n=new tt(this.build(),e);return n.castShadow=t,n.receiveShadow=!0,n}}const WM=new mn(1,1,1),XM=new Nt(1,12,9);function Yt(s){return()=>(s=s*1664525+1013904223>>>0,s/4294967296)}const lo=new zh(new Uint8Array([92,118,238,255]),4,1,qa);lo.minFilter=lo.magFilter=sn;lo.needsUpdate=!0;const qM=new Ft({color:1386024,side:jt});function zn(s){return new Sp({color:s,gradientMap:lo})}function Xn(s){const e=new Sp({gradientMap:lo,...s});return e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
      float edgeLight=pow(1.0-clamp(dot(normalize(vViewPosition),normal),0.0,1.0),3.2);
      outgoingLight+=edgeLight*(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse*0.35)*vec3(1.0,0.82,0.55)*0.34;
      #include <opaque_fragment>`)},e.customProgramCacheKey=()=>"rim-toon",e}const Qh=new Ft({color:1318955,side:jt});Qh.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 data;`).replace("#include <begin_vertex>",`
      float inkDistance=length((modelViewMatrix*vec4(0.0,1.0,0.0,1.0)).xyz);
      vec3 transformed=position+normal*data.x*clamp(inkDistance*0.00145,0.0060,0.030);`)};const tf=[16760149,16744788,15857569,4908223,15660508,16764980];class KM{constructor(){D(this,"group",new At);D(this,"trail",new At);D(this,"flash",new At);D(this,"ray",new gs(.034,.52,4));D(this,"gold",new Ft({color:16768611,transparent:!0,depthWrite:!1}));D(this,"flashTime",0);D(this,"particles",[]);D(this,"confettiGeometry",new mn(.16,.035,.11));D(this,"confettiMaterials",tf.map(e=>new Ft({color:e})));D(this,"markers",Array.from({length:14},(e,t)=>{const n=new tt(new Nt(.09,8,6),new Ft({color:16773546,transparent:!0,opacity:(1-t/14)*.7,depthWrite:!1}));return n.visible=!1,this.trail.add(n),n}));D(this,"positions",[]);D(this,"hitstop",0);D(this,"shake",0);this.group.add(this.trail,this.flash);for(let e=0;e<10;e++){const t=new tt(this.ray,this.gold),n=e*Math.PI/5+.23;t.rotation.z=n,t.scale.y=e%2?.54:1;const i=.23+.26*t.scale.y;t.position.set(-Math.sin(n)*i,Math.cos(n)*i,0),this.flash.add(t)}this.flash.visible=!1}setTrailStyle(e){const t=e==="gold-trail"?16766044:16773546;for(const n of this.markers)n.material.color.setHex(t)}clear(){this.positions.length=0;for(const e of this.markers)e.visible=!1;for(const e of this.particles)this.group.remove(e.mesh);this.particles.length=0,this.shake=this.hitstop=0,this.flashTime=0,this.flash.visible=!1}impact(e,t){const n=e==="goal";if(this.shake=n?.6:e==="bicycle"?.45:e==="shot"?.21:0,this.hitstop=n?.07:e==="bicycle"?.085:e==="shot"?.035:0,!this.shake&&e!=="save")return;if(e==="bicycle"||e==="shot"){this.flash.position.set(t.x,t.y,t.z),this.flash.rotation.y=Math.atan2(-t.vz,t.vx)*.35,this.flashTime=e==="bicycle"?.21:.14;return}const i=n?88:12;for(let r=0;r<i;r++){const o=new tt(this.confettiGeometry,this.confettiMaterials[r%tf.length]);o.position.set(t.x+(n?(Math.random()-.5)*2:0),t.y,t.z+(n?(Math.random()-.5)*4:0)),o.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6),o.scale.setScalar(n?.7+Math.random()*.8:1);const a=new P((Math.random()-.5)*(n?12:8),2+Math.random()*(n?10:3),(Math.random()-.5)*(n?12:8));this.group.add(o),this.particles.push({mesh:o,velocity:a,life:n?1.5+Math.random()*1.5:.22+Math.random()*.35})}}update(e,t){if(this.flashTime=Math.max(0,this.flashTime-t),this.flash.visible=this.flashTime>0,this.gold.opacity=Math.min(1,this.flashTime*10),this.flash.scale.setScalar(1.45-this.flashTime*2.6),this.shake=Math.max(0,this.shake-t*1.5),this.hitstop=Math.max(0,this.hitstop-t),e.owner!==null||Math.hypot(e.vx,e.vz)<8)this.positions.length=0;else{const n=this.positions[0],i=new P(e.x,e.y,e.z);n&&i.distanceTo(n)>4&&(this.positions.length=0),(!n||i.distanceTo(n)>.09)&&this.positions.unshift(i),this.positions.length=Math.min(this.positions.length,this.markers.length)}this.markers.forEach((n,i)=>{n.visible=i<this.positions.length,n.visible&&(n.position.copy(this.positions[i]),n.scale.setScalar(1-i/17))}),this.particles=this.particles.filter(n=>(n.life-=t,n.life<=0||n.mesh.position.y<-.05?(this.group.remove(n.mesh),!1):(n.velocity.y-=12*t,n.mesh.position.addScaledVector(n.velocity,t),n.mesh.rotation.x+=t*6,n.mesh.rotation.z+=t*9,!0)))}dispose(){this.clear(),this.ray.dispose(),this.gold.dispose();for(const e of this.markers)e.geometry.dispose(),e.material.dispose();this.confettiGeometry.dispose();for(const e of this.confettiMaterials)e.dispose()}}const Zr={uTime:{value:0},uExcite:{value:0},uSide:{value:0}},jM=[16644330,16644330,15985880,16644330,2792596,15754810,15973203,7314632],YM=[8409662,12089172,14853239,15976599,9986878],$M=[2760991,5977380,9067060,1907490,12880458,14275528];function ZM(s,e){const t=new qn,n=e?7:4,i=s?.1:.7,r=new Nt(1,e?9:6,e?7:4),o=3097704,a=15788250;for(const l of[-1,1]){const h=l*.095,u=s?[I(h,i,0),I(h*1.3,i+.02,.36),I(h*1.35,i-.36,.4)]:[I(h,i,0),I(h*1.1,.38,.015),I(h*1.2,.05,0)];t.add(Ue(u,[.098,.078,.056],n),{color:o,data:[3,0]});const d=u[2];t.add(r,{color:a,data:[3,0],at:_e(d.x,d.y-.01,d.z+.055,.056,.045,.115)}),t.add(Ue([I(l*.195,i+.47,0),I(l*.225,i+.33,.01),I(l*.235,i+.24,.02)],[.066,.064,.06],n),{data:[1,l]}),t.add(Ue([I(l*.234,i+.25,.018),I(l*.24,i+.1,.04),I(l*.236,i-.03,.09)],[.044,.038,.03],n),{data:[0,l]}),t.add(r,{data:[0,l],at:_e(l*.236,i-.07,.1,.045,.055,.045)})}t.add(Dt([{y:i-.07,rx:.165,rz:.125},{y:i+.12,rx:.165,rz:.12},{y:i+.34,rx:.2,rz:.13},{y:i+.47,rx:.185,rz:.115},{y:i+.53,rx:.075,rz:.07}],e?10:7),{data:[1,0]}),t.add(Ue([I(0,i+.5,0),I(0,i+.62,.008)],[.055,.055],n),{data:[0,0]});const c=i+.76;t.add(r,{data:[0,0],at:_e(0,c,.01,.15,.175,.158)}),t.add(r,{data:[2,0],at:_e(0,c+.045,-.03,.166,.165,.16)}),t.add(r,{data:[2,0],at:_e(0,c+.12,.045,.14,.07,.115)});for(const l of[-1,1])t.add(r,{color:1841696,data:[3,0],at:_e(l*.056,c+.012,.158,.017,.026,.01)}),e&&t.add(r,{data:[0,0],at:_e(l*.15,c-.01,0,.022,.036,.026)});return t.add(r,{color:7021616,data:[3,0],at:_e(0,c-.075,.143,.036,.022,.012)}),t.build()}const JM=`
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
  }`;function QM(s){const e=Xn({vertexColors:!0}),t=e.onBeforeCompile;return e.onBeforeCompile=(n,i)=>{t.call(e,n,i),Object.assign(n.uniforms,Zr),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${JM}`).replace("#include <beginnormal_vertex>",`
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
        vColor.rgb*=data.x<0.5?iSkin:data.x<1.5?iShirt:data.x<2.5?iHair:vec3(1.0);`)},e.customProgramCacheKey=()=>"crowd-"+s,e}function nf(s,e,t,n=t){const i=Yt(57);for(const r of[!0,!1]){const o=e.filter(g=>g.seated===r);if(!o.length)continue;const a=ZM(r,t),c=new Float32Array(o.length*3),l=c.slice(),h=c.slice(),u=new Float32Array(o.length*4),d=new Wn(a,QM((r?.1:.7)+.45),o.length),f=new Mt,m=new re;o.forEach((g,x)=>{f.position.set(g.x,g.y,g.z),f.rotation.y=(g.turn??0)+(i()-.5)*.35,f.scale.setScalar(1.04+i()*.2),f.updateMatrix(),d.setMatrixAt(x,f.matrix);const p=_=>m.set(_[Math.floor(i()*_.length)]);p(jM).toArray(c,x*3),p(YM).toArray(l,x*3),p($M).toArray(h,x*3),u.set([i(),i(),g.energy??i(),g.x],x*4)});for(const[g,x,p]of[["iShirt",c,3],["iSkin",l,3],["iHair",h,3],["iMood",u,4]])a.setAttribute(g,new Wi(x,p));d.castShadow=n,d.receiveShadow=!0,d.computeBoundingSphere(),s.add(d)}}function e2(s,e){const t=new qn;t.add(Ue([I(0,-1.2,0),I(0,1.15,0)],.022,6),{color:15326400});const n=new Wn(t.build(),Xn({vertexColors:!0}),e.length),i=new dn(1.25,.78,10,3).translate(.64,.74,0),r=new Dn({side:nn});r.onBeforeCompile=l=>{Object.assign(l.uniforms,Zr),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime,uExcite;varying vec2 vFlag;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vFlag=uv;
        float phase=instanceMatrix[3].x;
        transformed.z+=sin(position.x*5.0-uTime*(5.0+uExcite*3.0)+phase)*0.13*position.x;
        transformed.y+=sin(position.x*3.0-uTime*4.0+phase)*0.05*position.x;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vFlag;`).replace("#include <color_fragment>",`#include <color_fragment>
        float stripe=step(0.36,vFlag.y)*step(vFlag.y,0.64);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.0,0.93,0.78),stripe);`)};const o=new Wn(i,r,e.length),a=new Mt,c=new re;e.forEach((l,h)=>{a.position.set(l.x,l.y,l.z),a.rotation.set(0,Math.sin(l.x*7)*.4,Math.sin(l.x*3)*.16),a.scale.setScalar(l.size??1),a.updateMatrix(),n.setMatrixAt(h,a.matrix),o.setMatrixAt(h,a.matrix),o.setColorAt(h,c.set(l.color))}),s.add(n,o)}function t2(){const t=document.createElement("canvas");t.width=1024,t.height=512;const n=t.getContext("2d"),i=n.createImageData(1024,512),r=h=>{const u=[],d=h.getAttribute("position");for(let f=0;f<d.count;f++){const m=new P().fromBufferAttribute(d,f).normalize();u.every(g=>g.distanceToSquared(m)>.01)&&u.push(m)}return u},o=r(new nc(1)),a=r(new Xh(1)),c=[...o.map(h=>[h.x,h.y,h.z,1/.9393,1]),...a.map(h=>[h.x,h.y,h.z,1/.915,0])];for(let h=0;h<512;h++){const u=(h+.5)/512*Math.PI,d=Math.sin(u),f=Math.cos(u);for(let m=0;m<1024;m++){const g=(m+.5)/1024*Math.PI*2,x=-Math.cos(g)*d,p=Math.sin(g)*d;let _=0,v=0,y=0;for(const[M,C,U,N,B]of c){const W=(x*M+f*C+p*U)*N;W>_?(v=_,_=W,y=B):W>v&&(v=W)}const T=_-v,w=(h*1024+m)*4,E=Y.smoothstep(T,.004,.013),R=.9+.1*Y.smoothstep(T,0,.07),b=y?[30,58,74]:[255,249,232];for(let M=0;M<3;M++)i.data[w+M]=Y.lerp([58,66,74][M],b[M]*R,E);i.data[w+3]=255}}n.putImageData(i,0,0);const l=new Ai(t);return l.colorSpace=Tt,l.anisotropy=8,l}function n2(){const s=new At,e=new Nt(.33,32,24),t=new Mo({map:t2(),roughness:.38}),n=new tt(e,t);n.castShadow=!0;const i=new tt(e,new Ft({color:1777702,side:jt}));return i.scale.setScalar(1.075),s.add(n,i),{group:s,material:t}}function i2(){const s=document.createElement("canvas");s.width=s.height=128;const e=s.getContext("2d");e.strokeStyle="#fff",e.lineWidth=5,e.lineCap="round";for(const n of[-128,0,128])for(const i of[-128,0,128])for(const[r,o]of[[0,0],[64,64]])e.beginPath(),e.moveTo(n+r-32,i+o-21),e.lineTo(n+r,i+o-43),e.lineTo(n+r+32,i+o-21),e.lineTo(n+r+32,i+o+21),e.lineTo(n+r,i+o+43),e.lineTo(n+r-32,i+o+21),e.closePath(),e.moveTo(n+r,i+o+43),e.lineTo(n+r,i+o+64),e.stroke();const t=new Ai(s);return t.wrapS=t.wrapT=Si,t.anisotropy=8,t}const sf=2.72;class s2{constructor(e,t){D(this,"group",new At);D(this,"hit",{value:new ct});D(this,"strength",0);D(this,"speed",0);this.f=e,this.side=t;const n=e.length/2*t,i=e.goal/2,r=sf,o=n+t*.62,a=n+t*1.62,c=new qn,l=16775920,h=13226188,u=(y,T,w=l)=>c.add(Ue(y,T,12),{color:w,data:[1,0]});for(const y of[-i,i])u([I(n,-.05,y),I(n,r,y)],.092),c.ball(n,r,y,.094,.094,.094,l),u([I(n,r,y),I(o,r,y)],.045,h),u([I(o,r,y),I(a,.05,y)],.045,h),u([I(n,.05,y),I(a,.05,y)],.045,h);u([I(n,r,-i),I(n,r,i)],.092),u([I(o,r,-i),I(o,r,i)],.04,h),u([I(a,.05,-i),I(a,.05,i)],.045,h);for(const y of[-i*.7,0,i*.7])c.box(a+t*.12,.12,y,.34,.24,.62,3885647);this.group.add(c.mesh(Xn({vertexColors:!0})));const d=[],f=[],m=[],g=.42,x=(y,T,w,E,R,b)=>{const M=d.length/3,C=y.distanceTo(T)/g,U=y.distanceTo(E)/g;for(let N=0;N<=b;N++)for(let B=0;B<=R;B++){const W=y.clone().lerp(T,B/R).lerp(E.clone().lerp(w,B/R),N/b);d.push(W.x,W.y,W.z),f.push(B/R*C,N/b*U)}for(let N=0;N<b;N++)for(let B=0;B<R;B++){const W=M+N*(R+1)+B;m.push(W,W+1,W+R+1,W+1,W+R+2,W+R+1)}};x(I(a,.03,-i),I(a,.03,i),I(o,r,i),I(o,r,-i),30,16),x(I(n,r,-i),I(n,r,i),I(o,r,i),I(o,r,-i),30,4);for(const y of[-i,i])x(I(n,.03,y),I(a,.03,y),I(o,r,y),I(n,r,y),9,14);const p=new pt;p.setAttribute("position",new Ve(d,3)),p.setAttribute("uv",new Ve(f,2)),p.setIndex(m);const _=new Ft({map:i2(),color:16052966,transparent:!0,opacity:.8,side:nn,depthWrite:!1});_.onBeforeCompile=y=>{y.uniforms.uHit=this.hit,y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
uniform vec4 uHit;`).replace("#include <begin_vertex>",`#include <begin_vertex>
          float pull=exp(-dot(transformed-uHit.xyz,transformed-uHit.xyz)*0.85);
          float loose=smoothstep(0.0,0.5,transformed.y)*smoothstep(0.05,0.5,abs(transformed.x)-${(e.length/2).toFixed(2)});
          transformed.x+=pull*uHit.w*${t.toFixed(1)}*loose;`)};const v=new tt(p,_);v.renderOrder=3,this.group.add(v)}update(e,t){const n=e.x*this.side-this.f.length/2,i=n>.45&&Math.abs(e.z)<this.f.goal/2&&e.y<sf;i&&this.hit.value.set(e.x,e.y,e.z,this.hit.value.w);const r=i?Math.min(.75,(n-.45)*.8):0,o=Math.min(t,.03);this.speed+=((r-this.strength)*190-this.speed*10)*o,this.strength+=this.speed*o,this.hit.value.w=this.strength}}class r2{constructor(){D(this,"time",0);D(this,"position",new P)}apply(e,t,n,i){var g;const r=Ot[e.format].length/2,o=((g=e.event)==null?void 0:g.kind)==="goal"&&Math.abs(e.ball.x)>r;if(this.time=o?i??this.time+n:0,this.position.set(t.x,t.y,t.z),!o)return this.position;const{vx:a,vz:c,vy:l}=e.ball,h=this.time,u=Math.sign(e.ball.x),d=Math.min(1.5,Math.abs(a)*h*.75),f=Y.smoothstep(h,.16,.75);this.position.x=e.ball.x+u*(d-f*.55),this.position.z=e.ball.z+c*Math.min(h,.07);const m=Math.max(.33,e.ball.y+l*Math.min(h,.12)-7.5*Math.max(0,h-.1)**2);return this.position.y=m+(m<=.33?Math.abs(Math.sin(h*9))*.32*Math.exp(-h*3.2):0),this.position}}const o2=["#0e4f49","#7a2c1b"],a2=["#35dcbe","#ff8a5c"];class c2{constructor(){D(this,"group",new At);D(this,"mode","kickoff");D(this,"discs",[]);D(this,"links",[]);D(this,"clock",9);D(this,"opacity",0)}rebuild(e){this.dispose();const t=Ot[e.format],n=new dn(1,1);for(const r of e.players){const o=document.createElement("canvas");o.width=o.height=128;const a=o.getContext("2d");a.fillStyle=a2[r.team],a.globalAlpha=.22,a.beginPath(),a.arc(64,64,56,0,6.3),a.fill(),a.strokeStyle="#fff8e2";for(const[u,d,f,m,g]of[[54,64,64,5,.95],[52,66,63,3,.6]])a.globalAlpha=g,a.lineWidth=m,a.beginPath(),a.ellipse(d,f,u,u*.97,.3,.2,6.35),a.stroke();a.globalAlpha=1,a.font='900 40px "Arial Black", Arial, sans-serif',a.textAlign="center",a.textBaseline="middle",a.lineWidth=8,a.strokeStyle=o2[r.team],a.fillStyle="#fffaf0";const c=r.keeper?"GK":String(r.id%t.count+1);a.strokeText(c,64,99,60),a.fillText(c,64,99,60);const l=new Ai(o);l.colorSpace=Tt,l.anisotropy=4;const h=new tt(n,new Ft({map:l,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1}));h.rotation.x=-Math.PI/2,h.scale.setScalar(2.1),h.renderOrder=1,this.discs.push(h),this.group.add(h)}const i=(r,o,a)=>{const c=new tt(n,new Ft({color:16775394,transparent:!0,depthWrite:!1,depthTest:!1,toneMapped:!1}));c.renderOrder=1,this.links.push({mesh:c,a:r,b:o}),this.group.add(c)};for(const r of[0,1]){let o=[r*t.count],a=1;for(const c of t.lines){const l=Array.from({length:c},(h,u)=>r*t.count+a+u);a+=c;for(let h=1;h<l.length;h++)i(l[h-1],l[h]);l.forEach((h,u)=>i(o[Math.round(u*(o.length-1)/Math.max(1,l.length-1))],h)),o=l}}}show(){this.clock=0}update(e,t,n){this.clock+=t;const i=n&&(this.mode==="always"||this.mode==="kickoff"&&this.clock<3.6);if(this.opacity=Y.damp(this.opacity,i?1:0,i?9:4,t),this.group.visible=this.opacity>.02,!!this.group.visible){this.discs.forEach((r,o)=>{const a=e.players[o];r.position.set(a.x,.05,a.z),r.material.opacity=this.opacity*.95,r.scale.setScalar(2.1*(1.25-.25*Math.min(1,this.clock*3)))});for(const{mesh:r,a:o,b:a}of this.links){const c=e.players[o],l=e.players[a],h=l.x-c.x,u=l.z-c.z,d=Math.max(.01,Math.hypot(h,u)-2);r.position.set((c.x+l.x)/2,.045,(c.z+l.z)/2),r.rotation.set(-Math.PI/2,0,-Math.atan2(u,h)),r.scale.set(d*Math.min(1,this.clock*2.2),.07,1),r.material.opacity=this.opacity*.62}}}dispose(){var e;for(const{geometry:t,material:n}of[...this.discs,...this.links.map(i=>i.mesh)])t.dispose(),(e=n.map)==null||e.dispose(),n.dispose();this.discs.length=this.links.length=0,this.group.clear()}}function l2(s,e){const t=e>5?2:1,n=t===1?e:Math.ceil(e/2),i=(s+e-1)%e,r=i<n?0:1,o=r?e-n:n,c=((r?i-n:i)-(o-1)/2)*(t===1?1.12:1.02);return{x:c,z:-r*1.05-Math.abs(c)*.12,size:n}}const lh=6,ft={uTime:{value:0},uDusk:{value:0},uSnow:{value:0},uWet:{value:0},uCookie:{value:null},uCenter:{value:new le},uPushers:{value:Array.from({length:lh},()=>new P(999,0,999))}};function ho(s,e,t,n=!0){const i=document.createElement("canvas");i.width=s,i.height=e,t(i.getContext("2d"));const r=new Ai(i);return n&&(r.colorSpace=Tt),r}function h2(){const s=Yt(91),e=ho(256,256,t=>{t.fillStyle="#fff",t.fillRect(0,0,256,256);for(let n=0;n<34;n++){const i=s()*256,r=s()*256,o=14+s()*26;for(let a=0;a<26;a++){const c=s()*6.28,l=Math.sqrt(s())*o,h=2+s()*5,u=i+Math.cos(c)*l,d=r+Math.sin(c)*l;t.fillStyle="rgba(0,0,0,.62)";for(const f of[-256,0,256])for(const m of[-256,0,256])t.beginPath(),t.ellipse(u+f,d+m,h*1.5,h,c,0,6.3),t.fill()}}},!1);return e.wrapS=e.wrapT=Si,e}ft.uCookie.value=typeof document>"u"?null:h2();const Bp=`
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
`,u2={park:{base:"#6c9a38",alt:"#76a43d",deep:"#2f7038",tip:"#dfe05c",soil:"#bf9156",outer:"#639036",line:"#fff7de"},street:{base:"#6b8f96",alt:"#739aa0",deep:"#4c6f7a",tip:"#8fb0ae",soil:"#b27a5c",outer:"#b79f83",line:"#fff2d2"},waterfront:{base:"#4a9058",alt:"#5ba566",deep:"#28674f",tip:"#d5d873",soil:"#cfa06a",outer:"#c9ab7d",line:"#fff3dc"}};function d2(s,e){const t=s.length+40,n=s.width+30,i=2048,r=Math.round(i*n/t),o=i/t,a=g=>(g+t/2)*o,c=g=>(g+n/2)*o,l=u2[e],h=Yt(41),u=e==="street",d=512/i,f=ho(512,Math.round(r*d),g=>{g.scale(d,d);const x=p=>{g.fillStyle=`rgb(${p},${p},${p})`};if(x(u?0:e==="park"?150:0),g.fillRect(0,0,i,r),e==="park"&&(g.filter="blur(14px)",x(235),g.fillRect(0,c(-s.width/2-4.4),i,2.6*o),g.fillRect(0,c(s.width/2+2),i,r),g.fillRect(0,0,i,c(-s.width/2-9.4)),g.filter="none"),!u){x(108),g.fillRect(a(-s.length/2-1.2),c(-s.width/2-1.2),(s.length+2.4)*o,(s.width+2.4)*o),g.filter="blur(12px)",x(20);for(const p of[-1,1])g.beginPath(),g.ellipse(a(p*(s.length/2-.7)),c(0),1.5*o,s.goal*.36*o,0,0,6.3),g.fill();g.filter="none"}x(0),e==="park"&&g.fillRect(0,c(-s.width/2-7.6),i,2.5*o)},!1);return{color:ho(i,r,g=>{g.fillStyle=l.outer,g.fillRect(0,0,i,r);const x=(M,C,U,N,B)=>{for(let W=0;W<M;W++){const V=h()*i,Z=h()*r,H=(U+h()*(N-U))*o,ie=g.createRadialGradient(V,Z,0,V,Z,H);ie.addColorStop(0,C),ie.addColorStop(1,"rgba(0,0,0,0)"),g.globalAlpha=B*(.4+h()*.6),g.fillStyle=ie,g.fillRect(V-H,Z-H,H*2,H*2)}g.globalAlpha=1};if(u)for(let M=0,C=0;M<r;M+=.62*o,C++)for(let U=-(C%2)*.55*o;U<i;U+=1.1*o)g.fillStyle=["#c6ae90","#b89d80","#ccb799","#ad9278","#bfa587"][Math.floor(h()*5)],g.fillRect(U+1,M+1,1.1*o-2,.62*o-2);else if(e==="waterfront")for(let M=0;M<r;M+=.34*o){g.fillStyle=["#c79f70","#b88f62","#d0ab7c","#bd9568"][Math.floor(h()*4)],g.fillRect(0,M,i,.34*o-1.4),g.fillStyle="rgba(74,48,30,.35)";for(let C=h()*3*o;C<i;C+=(2.6+h())*o)g.fillRect(C,M,1.6,.34*o)}else{x(150,"#79b04c",1.5,6,.55),x(120,"#2f6838",1.5,5,.55),g.fillStyle="#d2ac78",g.fillRect(0,c(-s.width/2-7.6),i,2.5*o);for(let M=0;M<900;M++)g.fillStyle=h()>.5?"rgba(255,233,190,.5)":"rgba(120,80,48,.35)",g.fillRect(h()*i,c(-s.width/2-7.6+h()*2.5),2+h()*3,1.5+h()*2)}const p=u?1.5:e==="waterfront"?1.9:1,_=a(-s.length/2-p),v=c(-s.width/2-p),y=(s.length+p*2)*o,T=(s.width+p*2)*o;if(g.save(),g.beginPath(),g.roundRect(_,v,y,T,u?6:16),g.clip(),g.fillStyle=l.base,g.fillRect(_,v,y,T),u){g.fillStyle="#c4623f";for(const M of[-1,1])g.fillRect(M<0?_:a(s.length/2-3.1),c(-s.goal*1.54),(3.1+p)*o,s.goal*3.08*o);g.fillStyle="#d9a441",g.beginPath(),g.arc(a(0),c(0),3.1*o,0,6.3),g.fill()}else{const M=Math.round(s.length/3.6);for(let C=0;C<M;C+=2)g.fillStyle=l.alt,g.fillRect(a(-s.length/2+C*s.length/M),v,s.length/M*o,T)}if(g.restore(),g.save(),g.beginPath(),g.rect(_,v,y,T),g.clip(),x(110,u?"#7fa2a6":l.tip,1,4.6,u?.25:.3),x(110,l.deep,1,4.4,.42),e==="park"&&(g.filter="blur(16px)",g.strokeStyle=l.outer,g.lineWidth=.9*o,g.strokeRect(_,v,y,T),g.filter="none"),u){g.strokeStyle="rgba(28,46,56,.5)",g.lineWidth=1.5;for(let M=0;M<9;M++){let C=a((h()-.5)*s.length),U=c((h()-.5)*s.width);g.beginPath(),g.moveTo(C,U);for(let N=0;N<9;N++)g.lineTo(C+=(h()-.4)*.7*o,U+=(h()-.5)*.6*o);g.stroke()}}else{for(const M of[-1,1]){const C=a(M*(s.length/2-.6)),U=c(0),N=2.4*o;g.save(),g.translate(C,U),g.scale(1,s.goal*.17);const B=g.createRadialGradient(0,0,N*.12,0,0,N);B.addColorStop(0,l.soil),B.addColorStop(1,"rgba(0,0,0,0)"),g.globalAlpha=.85,g.fillStyle=B,g.fillRect(-N,-N,N*2,N*2),g.restore()}for(let M=0;M<34;M++){g.save(),g.globalAlpha=.25+h()*.3,g.fillStyle=l.soil,g.translate(a((h()-.5)*s.length*.9),c((h()-.5)*s.width*.86));for(let C=0;C<9;C++)g.fillRect((h()-.5)*1.8*o,(h()-.5)*.5*o,(.1+h()*.4)*o,2+h()*2);g.restore()}}g.restore();for(let M=0;M<3e4;M++){const C=h()*i,U=h()*r;g.fillStyle=h()<.5?"rgba(14,46,40,.20)":u?"rgba(255,246,220,.12)":"rgba(226,240,140,.20)",g.fillRect(C,U,u?1.5:1.6,u?1.5:3+h()*6)}const w=(s.length>60?.15:.125)*o,E=M=>{for(const[C,U]of[[.55,1.35],[.95,.8]])g.globalAlpha=C,g.lineWidth=w*U,g.strokeStyle=l.line,g.beginPath(),M(),g.stroke();g.globalAlpha=1},R=s.length/2,b=s.width/2;E(()=>g.rect(a(-R),c(-b),s.length*o,s.width*o)),E(()=>{g.moveTo(a(0),c(-b)),g.lineTo(a(0),c(b))}),E(()=>g.arc(a(0),c(0),3.1*o,0,Math.PI*2)),g.fillStyle=l.line,g.beginPath(),g.arc(a(0),c(0),.17*o,0,6.3),g.fill();for(const M of[-1,1]){for(const C of[1,2]){const U=s.goal*C*.77,N=1.5*C;E(()=>g.rect(a(M<0?-R:R-N),c(-U),N*o,U*2*o))}for(const C of[-1,1])E(()=>g.arc(a(M*R),c(C*b),.8*o,M<0?C<0?0:-Math.PI/2:C<0?Math.PI/2:Math.PI,M<0?C<0?Math.PI/2:0:C<0?Math.PI:Math.PI*1.5))}for(let M=0;M<2600;M++){g.fillStyle=u?"rgba(70,100,112,.5)":"rgba(74,132,62,.55)";const C=h(),U=h()<.6,N=a(U?(C-.5)*s.length:(h()<.5?-R:R)+(h()-.5)*.1),B=c(U?(h()<.5?-b:b)+(h()-.5)*.1:(C-.5)*s.width);g.fillRect(N,B,1+h()*2,2+h()*2)}}),growth:f,width:t,depth:n,half:new le(s.length/2,s.width/2)}}function f2(){const s=Yt(7),e=ho(256,256,t=>{t.fillStyle="rgb(150,150,150)",t.fillRect(0,0,256,256);for(let n=0;n<2600;n++){const i=s()*256,r=s()*256,o=5+s()*13,a=(s()-.5)*7,c=s();t.strokeStyle=c>.5?`rgba(255,255,255,${.1+s()*.22})`:`rgba(20,20,20,${.1+s()*.2})`,t.lineWidth=1+s(),t.beginPath(),t.moveTo(i,r),t.lineTo(i+a,r-o),t.stroke()}},!1);return e.wrapS=e.wrapT=Si,e.anisotropy=4,e}function p2(s,e){const t=new Dn({map:s.color}),n={value:f2()},i={value:e==="street"?1:0};t.onBeforeCompile=o=>{Object.assign(o.uniforms,ft,{uHalf:{value:s.half},uGrain:n,uCourt:i}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vGround;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGround=(modelMatrix*vec4(position,1.0)).xz;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vGround;uniform sampler2D uGrain;uniform float uCourt;${Bp}`).replace("#include <map_fragment>",`#include <map_fragment>
        float grain=texture2D(uGrain,vGround/2.7).r*0.6+texture2D(uGrain,vGround.yx/7.1).r*0.4;
        diffuseColor.rgb*=mix(1.0,0.42+grain,mix(0.95,0.35,uCourt));
        diffuseColor.rgb*=outdoorShade(vGround);
        float drift=smoothstep(0.30,0.70,texture2D(uGrain,vGround/19.0).r+uSnow*0.55-0.25);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.86,0.92,0.98),uSnow*drift*0.80);`)},t.addEventListener("dispose",()=>{n.value.dispose(),s.growth.dispose()});const r=new tt(new dn(s.width,s.depth),t);return r.rotation.x=-Math.PI/2,r.receiveShadow=!0,r}function m2(s,e){const t=Yt(65),n=[],i=[];for(let l=0;l<5;l++){const h=l*2.399,u=.035+t()*.13,d=Math.cos(h)*u,f=Math.sin(h)*u,m=t()*Math.PI,g=.013+t()*.009,x=.68+t()*.5,p=Math.cos(m)*g,_=Math.sin(m)*g,v=(t()-.5)*.3,y=(t()-.5)*.24,T=n.length/3;n.push(d-p,0,f-_,d+p,0,f+_,d-p*.8+v*.3,x*.55,f-_*.8+y*.3,d+p*.8+v*.3,x*.55,f+_*.8+y*.3,d+v,x,f+y),i.push(T,T+1,T+2,T+1,T+3,T+2,T+2,T+3,T+4)}const r=new u1;r.setAttribute("position",new Ve(n,3)),r.setAttribute("normal",new Ve(n.map((l,h)=>h%3===1?1:0),3)),r.setIndex(i);const o=new Float32Array(e*4);for(let l=0;l<o.length;l++)o[l]=t();r.setAttribute("seed",new Wi(o,4)),r.instanceCount=e;const a=new Dn({side:nn});a.onBeforeCompile=l=>{Object.assign(l.uniforms,ft,{uHalf:{value:s.half},uTurf:{value:s.color},uGrowth:{value:s.growth},uSize:{value:new le(s.width,s.depth)},uPatch:{value:new le(46,34)}}),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 seed;
        varying vec3 vBlade;
        uniform sampler2D uTurf,uGrowth;
        uniform vec2 uCenter,uSize,uPatch;
        uniform vec3 uPushers[${lh}];
        ${Bp}`).replace("#include <begin_vertex>",`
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
        for (int i=0;i<${lh};i++) {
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
varying vec3 vBlade;`).replace("#include <color_fragment>","diffuseColor.rgb*=vBlade;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;")};const c=new tt(r,a);return c.frustumCulled=!1,c.receiveShadow=!0,c}let ua;function g2(){if(ua)return ua;const s=Yt(12);return ua=ho(256,256,e=>{for(let t=0;t<64;t++){const n=s()*6.283,i=Math.sqrt(s())*88,r=128+Math.cos(n)*i,o=128+Math.sin(n)*i,a=17+s()*13,c=190+s()*65;e.save(),e.translate(r,o),e.rotate(n+s()*1.6),e.fillStyle=`rgb(${c},${c},${c*.94})`,e.beginPath(),e.moveTo(-a,0),e.quadraticCurveTo(0,-a*.72,a,0),e.quadraticCurveTo(0,a*.72,-a,0),e.fill(),e.strokeStyle="rgba(60,70,60,.35)",e.lineWidth=1.6,e.beginPath(),e.moveTo(-a*.8,0),e.lineTo(a*.8,0),e.stroke(),e.restore()}}),ua}function x2(){const s=new Dn({map:g2(),alphaTest:.45,side:nn,vertexColors:!0});return s.onBeforeCompile=e=>{Object.assign(e.uniforms,{uTime:ft.uTime,uSnow:ft.uSnow}),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;varying float vUp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vUp=normal.y;
        float phase=instanceMatrix[3].x*0.6+instanceMatrix[3].z;
        transformed.x+=(sin(uTime*1.3+phase+position.y)*0.05+sin(uTime*3.1+position.x*4.0+position.z*3.0)*0.025)*position.y*0.4;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uSnow;varying float vUp;`).replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;").replace("#include <opaque_fragment>",`
        float tone=dot(outgoingLight,vec3(0.3,0.6,0.1));
        // Keep a painted three-step falloff.
        outgoingLight*=mix(1.0,0.72+0.46*smoothstep(0.10,0.17,tone)+0.22*smoothstep(0.30,0.40,tone),0.8);
        outgoingLight=mix(outgoingLight,vec3(0.80,0.87,0.95)*(0.35+tone*1.6),uSnow*smoothstep(0.15,0.75,vUp));
        #include <opaque_fragment>`)},s}const rf=[[[0,3.9,0,1.55],[-1.25,3.3,.2,1.15],[1.2,3.35,-.1,1.2],[.25,3.05,1.05,1.05],[-.2,3.2,-1.1,1.1],[.35,4.9,-.1,1]],[[0,3.7,0,1.35],[-.85,4.5,.2,1.15],[.9,4.3,-.2,1.15],[0,5.5,0,1.05],[.7,3.2,.8,.9],[-.8,3.1,-.6,.95]],[[-.5,3.4,0,1.45],[1.1,3.6,.2,1.3],[2.1,3.1,0,.95],[-1.8,3,.1,1],[.3,4.5,-.2,1.15],[.2,2.9,.95,.95]]];function v2(s,e){const t=Yt(e),n=new qn,i=new re(8015670),r=new re(4993576),o=(v,y)=>{y.lerpColors(i,r,Y.smoothstep(v.y,1.7,3.6))};n.add(Ue([I(0,-.1,0),I(.03,.35,0),I(-.05,1.3,.03),I(.04,2.3,0),I(0,3.3,0)],[.4,.25,.2,.165,.09],8),{color:o});for(let v=0;v<5;v++){const y=v*1.257+.4;n.add(Ue([I(0,.24,0),I(Math.cos(y)*.27,.09,Math.sin(y)*.27),I(Math.cos(y)*.56,-.07,Math.sin(y)*.56)],[.15,.1,.03],5),{color:i})}for(const[v,y,T]of s.slice(1))n.add(Ue([I(0,1.75+t()*.5,0),I(v*.45,y*.72,T*.45),I(v*.9,y,T*.9)],[.105,.07,.03],5),{color:o});const a=[],c=[],l=[],h=[],u=[],d=new P(...s.reduce((v,[y,T,w])=>[v[0]+y/s.length,v[1]+T/s.length,v[2]+w/s.length],[0,0,0])),f=new In,m=new P,g=new P,x=new P,p=new P;for(const[v,y,T,w]of s){const E=Math.round(17*w*w+7);for(let R=0;R<E;R++){const b=1-2*(R+.5)/E,M=Math.sqrt(1-b*b),C=R*2.399+t()*.4;x.set(Math.cos(C)*M,b,Math.sin(C)*M);const U=.7+t()*.28;g.set(v,y,T).addScaledVector(x,w*U),p.copy(x).add(I(t()-.5,t()-.3,t()-.5)).normalize(),f.setFromUnitVectors(new P(0,0,1),p);const N=.5+t()*.24,B=a.length/3,W=t()*6.283,V=(.55+.45*Y.smoothstep(g.y,d.y-1.5,d.y+1.3))*(.86+t()*.24);for(const[Z,H]of[[-1,-1],[1,-1],[1,1],[-1,1]]){m.set((Z*Math.cos(W)-H*Math.sin(W))*N,(Z*Math.sin(W)+H*Math.cos(W))*N,0).applyQuaternion(f).add(g),a.push(m.x,m.y,m.z);const ie=m.clone().sub(d).normalize().multiplyScalar(.6).addScaledVector(x,.6).normalize();c.push(ie.x,ie.y,ie.z),l.push(Z*.5+.5,H*.5+.5),h.push(V,V,V)}u.push(B,B+1,B+2,B,B+2,B+3)}}const _=new pt;for(const[v,y,T]of[["position",a,3],["normal",c,3],["uv",l,2],["color",h,3]])_.setAttribute(v,new Ve(y,T));return _.setIndex(u),{wood:n.build(),crown:_}}const y2=[5936448,8103487,4161352,9678403],_2=[14918970,14255158,12757824];function of(s,e){const t=new Mt,n=new re;rf.forEach((i,r)=>{const o=e.filter((u,d)=>(u.kind??d)%rf.length===r);if(!o.length)return;const{wood:a,crown:c}=v2(i,31+r*7),l=new Wn(a,new Dn({vertexColors:!0}),o.length),h=new Wn(c,x2(),o.length);o.forEach((u,d)=>{t.position.set(u.x,0,u.z),t.rotation.y=u.x*1.7+u.z*.9,t.scale.set(u.scale,u.scale*(1+.12*Math.sin(u.x*3)),u.scale),t.updateMatrix(),l.setMatrixAt(d,t.matrix),h.setMatrixAt(d,t.matrix);const f=u.warm?_2:y2;h.setColorAt(d,n.set(f[Math.abs(Math.round(u.x*3+u.z))%f.length]))}),l.castShadow=h.castShadow=!0,l.receiveShadow=!0,s.add(l,h)})}function eu(s,e,t=1.5){const n=Yt(83),i=new qn,r=new qh(1);i.add(Ue([I(0,0,0),I(.015,.14,0),I(0,.27,0)],[.008,.007,.005],3),{color:5212732});for(let d=0;d<5;d++){const f=d*1.257;i.add(r,{at:_e(Math.cos(f)*.044,.285,Math.sin(f)*.044,.04,.014,.04,0,f)})}i.add(r,{at:_e(0,.296,0,.024,.016,.024)});const o=i.build(),a=[];for(const[d,f,m,g]of e){const x=Math.round((f-d)*(g-m)*t/5);for(let p=0;p<x;p++){const _=Y.lerp(d,f,n()),v=Y.lerp(m,g,n());for(let y=0;y<5;y++)a.push([_+(n()-.5)*.8,v+(n()-.5)*.5])}}if(!a.length)return;const c=new Wn(o,new Dn({vertexColors:!0}),a.length),l=new Mt,h=new re,u=[16777215,16769146,16751280,16773328,13214448,16743014];a.forEach(([d,f],m)=>{l.position.set(d,0,f),l.rotation.set((n()-.5)*.35,n()*6,(n()-.5)*.35),l.scale.setScalar(.8+n()*.75),l.updateMatrix(),c.setMatrixAt(m,l.matrix),c.setColorAt(m,h.set(u[Math.floor(m/5)%u.length]))}),s.add(c)}function M2(){const s=new ti({side:jt,depthWrite:!1,fog:!1,uniforms:{dusk:ft.uDusk,time:ft.uTime,gloom:ft.uWet,zenithDay:{value:new re},zenithNight:{value:new re(1253180)},hazeDay:{value:new re},hazeNight:{value:new re(9659509)}},vertexShader:`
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
      }`}),e=new tt(new Nt(125,32,16),s);return e.frustumCulled=!1,e.renderOrder=-10,e}const b2={park:[0,416/1254],street:[416/1254,836/1254],waterfront:[836/1254,1]},Yc=new Map,S2={park:["#14483c","#a8e76a","#ffe685","PARK CUP"],street:["#20234d","#ff673e","#77bbff","STREET JAM"],waterfront:["#073b59","#4de0ce","#ff9870","COAST LEAGUE"]};function w2(s,e){s.save(),s.scale(s.canvas.width/1024,s.canvas.height/300);const[t,n,i,r]=S2[e];s.fillStyle=t,s.fillRect(0,0,1024,300),s.fillStyle=i,s.beginPath(),s.arc(822,150,128,0,Math.PI*2),s.fill(),s.fillStyle=n;for(let o=0;o<10;o++){const a=545+o*53;if(e==="street"){const c=55+o*83%155;s.fillRect(a,300-c,48,c)}else s.beginPath(),e==="park"?(s.moveTo(a-48,300),s.lineTo(a,75+o%3*52),s.lineTo(a+48,300)):s.arc(a,270+Math.cos(o)*24,55,0,Math.PI*2),s.fill()}s.fillStyle="#fff1d5",s.font="italic 900 114px Arial",s.fillText("myKicks",55,147),s.fillStyle=n,s.font="900 48px monospace",s.fillText(r,62,222),s.strokeStyle="#fff1d5",s.lineWidth=8,s.strokeRect(10,10,1004,280),s.restore()}async function T2(s,e){const t=ls("venueMurals");if(!t)return!1;let n=Yc.get(t);if(!n){const i=new Image;i.crossOrigin="anonymous",i.src=t,n=i.decode().then(()=>i),Yc.set(t,n)}try{const i=await n,[r,o]=b2[e],a=s.getContext("2d");if(!a)return!1;const c=(o-r)*i.height-4,l=Math.max(s.width/i.width,s.height/c),h=s.width/l,u=s.height/l;return a.drawImage(i,(i.width-h)/2,((r+o)*i.height-u)/2,h,u,0,0,s.width,s.height),!0}catch{return Yc.delete(t),!1}}const $={gold:15312954,goldLight:16040028,goldDark:12746538,glass:4937049,rubber:3091244,trim:4537659,metal:10129800,hub:13219996,lamp:16773316,tail:12075823,plate:15984328,wall:15782028,roof:10114352,roofDark:7618602,wood:11562813,woodDark:8210988,brick:11099964,jacket:7291945,jeans:4023664,boot:3812392},E2=new P(0,1,0),A2=new P(0,0,1);class R2{constructor(){D(this,"positions",[]);D(this,"colors",[])}add(e,t,n){const r=(t.index?t.toNonIndexed():t).getAttribute("position"),o=new P,a=new re(e);for(let c=0;c<r.count;c++)o.fromBufferAttribute(r,c).applyMatrix4(n),this.positions.push(o.x,o.y,o.z),this.colors.push(a.r,a.g,a.b)}place(e,t=[0,0,0]){return new Oe().compose(new P(...e),new In().setFromEuler(new wn(...t)),new P(1,1,1))}between(e,t,n){const i=new P(...e),r=new P(...t),o=r.clone().sub(i),a=o.length(),c=new In().setFromUnitVectors(n,o.divideScalar(a));return{length:a,matrix:new Oe().compose(i.add(r).multiplyScalar(.5),c,new P(1,1,1))}}box(e,t,n,i){this.add(e,new mn(...t),this.place(n,i))}bar(e,t,n,i,r=i){const{length:o,matrix:a}=this.between(t,n,A2);this.add(e,new mn(i,r,o),a)}limb(e,t,n,i,r=i,o=6){const{length:a,matrix:c}=this.between(t,n,E2);this.add(e,new xn(r,i,a,o),c)}ring(e,t,n,i){this.add(e,new rn(n,i,5,16),this.place(t,[0,Math.PI/2,0]))}shape(e,t,n,i){this.add(e,t,this.place(n,i))}prism(e,t,n=[0,0,0],i=0){const r=t.map(([h,u])=>new le(h,u)),o=[...t];Oa.isClockWise(r)&&(r.reverse(),o.reverse());const a=[],c=(h,u)=>{const[d,f,m]=o[h];a.push(u*m,f,d)};for(const[h,u,d]of Oa.triangulateShape(r,[]))c(h,-1),c(u,-1),c(d,-1),c(d,1),c(u,1),c(h,1);o.forEach((h,u)=>{const d=(u+1)%o.length;c(u,-1),c(u,1),c(d,1),c(u,-1),c(d,1),c(d,-1)});const l=new pt;l.setAttribute("position",new Ve(a,3)),this.add(e,l,this.place(n,[0,i,0]))}wheel(e,t,n,i){const r=(o,a,c,l)=>this.limb(o,[e-c/2,n,t],[e+c/2,n,t],a,a,l);r($.rubber,n,i,14),r($.hub,n*.6,i+.03,10),r($.trim,n*.2,i+.05,6)}build(e){const t=new pt;t.setAttribute("position",new Ve(this.positions,3)),t.setAttribute("color",new Ve(this.colors,3)),t.computeVertexNormals();const n=new tt(t,new Mo({vertexColors:!0,roughness:1}));return n.name=e,n.castShadow=!0,n.receiveShadow=!0,n}}function hh(s,e,t,n){return Array.from({length:7},(i,r)=>{const o=Math.PI*(1-r/6);return[s+Math.cos(o)*t,e+Math.sin(o)*t,n]})}function C2(s){s.prism($.gold,[[-1.74,.3,.76],...hh(-1.12,.3,.36,.8),...hh(1.14,.3,.36,.8),[1.74,.3,.72],[1.84,.44,.74],[1.81,.7,.74],[1.68,.79,.74],[.88,.95,.77],[-1.62,.98,.77],[-1.79,.88,.76],[-1.81,.45,.76]]),s.box($.trim,[1.24,.36,3.2],[0,.45,0]),s.prism($.glass,[[-1.64,.94,.73],[.96,.92,.73],[.2,1.38,.59],[-1.36,1.38,.59]]),s.prism($.goldLight,[[-1.44,1.36,.63],[.24,1.36,.63],[.1,1.44,.55],[-1.3,1.44,.55]]);for(const e of[-1,1]){s.bar($.gold,[e*.73,.92,.96],[e*.6,1.38,.2],.07),s.bar($.gold,[e*.74,.94,-.34],[e*.605,1.38,-.32],.05,.09),s.bar($.gold,[e*.735,.94,-1.5],[e*.6,1.38,-1.26],.06,.26),s.box($.trim,[.03,.09,1.46],[e*.8,.4,.01]);for(const t of[-.38,.66])s.box($.goldDark,[.012,.46,.018],[e*.792,.69,t]);s.box($.trim,[.03,.035,.16],[e*.795,.84,-.2]),s.box($.trim,[.15,.11,.1],[e*.84,1,.64]),s.box($.lamp,[.3,.14,.06],[e*.55,.68,1.81]),s.box($.tail,[.2,.22,.05],[e*.62,.77,-1.795]);for(const t of[-1.12,1.14])s.wheel(e*.71,t,.3,.19)}s.box($.trim,[.74,.1,.05],[0,.68,1.81]),s.box($.trim,[1.52,.17,.16],[0,.42,1.81]),s.box($.trim,[1.54,.17,.14],[0,.44,-1.79]),s.box($.plate,[.42,.1,.02],[0,.43,1.9]),s.box($.plate,[.42,.11,.02],[0,.68,-1.81])}function P2(s){s.box($.trim,[1.1,.24,5.1],[0,.68,-.2]),s.prism($.gold,[[.9,.42,.92],...hh(1.85,.42,.51,.92),[2.64,.42,.9],[2.68,1.08,.9],[2.58,1.24,.9],[2.22,2.04,.84],[2.08,2.12,.8],[.9,2.12,.82]]),s.prism($.glass,[[2.58,1.28,.78],[2.6,1.29,.78],[2.28,2,.73],[2.2,1.98,.73]]),s.prism($.glass,[[1.18,1.28,.925],[2.36,1.28,.915],[2.09,1.92,.865],[1.18,1.92,.855]]),s.box($.goldLight,[2.04,1.92,3.5],[0,1.86,-1]),s.box($.goldDark,[2.08,.09,3.54],[0,.92,-1]),s.box($.goldDark,[2.08,.07,3.54],[0,2.81,-1]);for(const e of[-1,1]){for(const t of[-2.74,.74])s.box($.goldDark,[.07,1.86,.07],[e*1.01,1.86,t]);s.box($.wood,[.03,.72,.86],[e*1.02,1.86,-1]),s.box($.plate,[.04,.72,.14],[e*1.02,1.86,-1]),s.box($.plate,[.045,.12,.26],[e*1.02,1.68,-.72]),s.box($.goldDark,[.02,1.1,.02],[e*.918,1.02,1.16]),s.box($.trim,[.03,.04,.18],[e*.925,1.14,1.32]),s.bar($.trim,[e*.88,1.5,2.4],[e*1.08,1.56,2.46],.035),s.box($.trim,[.08,.36,.16],[e*1.1,1.5,2.46]),s.box($.lamp,[.26,.2,.06],[e*.68,.86,2.67]),s.box($.goldDark,[.03,1.7,.9],[e*.48,1.86,-2.76]),s.box($.metal,[.04,.36,.05],[e*.09,1.7,-2.79]),s.box($.tail,[.2,.12,.06],[e*.82,.76,-2.76]),s.box($.trim,[.28,.3,.8],[e*.7,.66,.25]),s.wheel(e*.78,1.85,.42,.26),s.wheel(e*.76,-1.75,.42,.34)}s.box($.trim,[.9,.26,.05],[0,.86,2.67]);for(const e of[.81,.91])s.box($.metal,[.82,.025,.02],[0,e,2.705]);s.box($.trim,[1.86,.24,.2],[0,.5,2.68]),s.box($.plate,[.46,.11,.02],[0,.5,2.79]),s.box($.trim,[1.9,.16,.14],[0,.6,-2.78])}function Ur(s,e,t,n,i){const[r,o,a]=e;s.box($.woodDark,[n+.18,i+.18,.12],e,[0,t,0]),s.box($.glass,[n,i,.16],e,[0,t,0]),s.box($.woodDark,[.05,i,.2],e,[0,t,0]),s.box($.woodDark,[n,.05,.2],e,[0,t,0]),s.box($.wood,[n+.3,.08,.28],[r,o-i/2-.1,a],[0,t,0])}function $c(s,e,t,n){const i=s-e*.8;return[[-e,i,n],[0,s,n],[e,i,n],[e,i+t,n],[0,s+t,n],[-e,i+t,n]]}function L2(s){const e=Math.PI/2;s.box($.brick,[6.12,.26,6.12],[0,.13,-1]),s.prism($.wall,[[-3,.1,3],[3,.1,3],[3,2.8,3],[0,5.2,3],[-3,2.8,3]],[0,0,-1],e),s.prism($.roof,$c(5.22,3.42,.22,3.35),[0,0,-1],e),s.prism($.roofDark,$c(5.17,3.38,.13,3.4),[0,0,-1],e),s.box($.brick,[.7,1.8,.7],[-1.25,5,-2.2]),s.box($.roofDark,[.86,.14,.86],[-1.25,5.87,-2.2]),s.prism($.wall,[[-.75,3.2,.9],[.75,3.2,.9],[.75,4.2,.9],[0,4.8,.9],[-.75,4.2,.9]],[1.5,0,-1]),s.prism($.roof,$c(4.82,.98,.14,1),[1.56,0,-1]),Ur(s,[2.4,4,-1],e,.56,.5);for(const r of[-1,1])for(const o of[-2.6,.5])Ur(s,[r*3,1.65,o],r*e,.85,1.05);for(const r of[-1.5,1.5])Ur(s,[r,1.65,-4],Math.PI,.9,1.05);Ur(s,[0,3.95,2],0,.75,.8),Ur(s,[1.45,1.6,2],0,1.15,1.1);const t=-.8;s.box($.woodDark,[1.14,2.16,.12],[t,1.38,2]),s.box($.roof,[.92,2.03,.18],[t,1.32,2]),s.box($.glass,[.5,.42,.21],[t,1.93,2]),s.box($.goldLight,[.07,.07,.28],[t+.34,1.28,2]),s.box($.wood,[6,.3,1.84],[0,.15,2.9]),s.box($.woodDark,[6.06,.07,1.9],[0,.3,2.9]),s.box($.wood,[1.5,.2,.36],[t,.1,3.98]),s.box($.wood,[1.5,.1,.36],[t,.05,4.32]),s.prism($.roof,[[1.95,2.95,3.05],[4.08,2.5,3.05],[4.08,2.66,3.05],[1.95,3.13,3.05]]),s.box($.woodDark,[5.8,.16,.16],[0,2.5,3.7]);const n=[-2.82,-1.65,.05,2.82];for(const r of n)s.box($.woodDark,[.15,2.2,.15],[r,1.4,3.7]);const i=(r,o)=>{const a=new P(...r),c=new P(...o);for(const[h,u]of[[1.08,.09],[.45,.06]])s.bar($.wood,[a.x,h,a.z],[c.x,h,c.z],u);const l=Math.round(a.distanceTo(c)/.34);for(let h=1;h<l;h++){const u=a.clone().lerp(c,h/l);s.box($.wood,[.05,.62,.05],[u.x,.76,u.z])}};i([n[0],0,3.7],[n[1],0,3.7]),i([n[2],0,3.7],[n[3],0,3.7]);for(const r of[n[0],n[3]])i([r,0,2.05],[r,0,3.7])}function I2(s){for(const i of[.7,-.66]){s.ring($.rubber,[0,.31,i],.245,.065),s.ring($.goldDark,[0,.31,i],.185,.022),s.limb($.metal,[-.075,.31,i],[.075,.31,i],.055,.055,8);for(let r=0;r<3;r++){const o=Math.sin(r*Math.PI/3)*.18,a=Math.cos(r*Math.PI/3)*.18;s.bar($.goldDark,[0,.31-o,i-a],[0,.31+o,i+a],.026)}}for(const i of[-1,1])s.limb($.metal,[i*.095,.31,.7],[i*.095,.96,.4],.026),s.bar($.trim,[i*.095,.31,-.66],[i*.095,.42,-.12],.045),s.limb($.metal,[i*.1,.42,-.66+.06],[i*.1,.76,-.42],.028),s.bar($.trim,[i*.08,.8,.34],[i*.09,.36,.2],.04),s.limb($.trim,[i*.24,1.02,.35],[i*.4,1.02,.29],.026),s.bar($.trim,[i*.26,1.02,.35],[i*.3,1.18,.38],.018),s.box($.trim,[.12,.08,.025],[i*.31,1.2,.38]);s.limb($.metal,[-.26,1.02,.35],[.26,1.02,.35],.018),s.box($.goldDark,[.13,.03,.36],[0,.65,.69],[.12,0,0]),s.limb($.trim,[0,.87,.43],[0,.86,.57],.09,.12,8),s.limb($.lamp,[0,.86,.565],[0,.86,.585],.1,.1,8),s.prism($.gold,[[-.1,.74,.1],[.36,.74,.09],[.4,.86,.09],[.28,.97,.1],[.02,.94,.13],[-.1,.84,.1]]),s.prism($.trim,[[-.72,.78,.09],[-.08,.72,.11],[-.06,.83,.11],[-.3,.82,.13],[-.74,.89,.09]]),s.prism($.gold,[[-.84,.8,.05],[-.36,.66,.1],[-.2,.74,.1],[-.72,.8,.09],[-.84,.86,.05]]),s.box($.tail,[.12,.06,.05],[0,.83,-.84]),s.box($.metal,[.25,.24,.36],[0,.42,.03]),s.bar($.trim,[0,.5,.06],[0,.75,.14],.19,.19);for(const i of[.57,.63,.69])s.box($.metal,[.23,.022,.23],[0,i,.1],[.3,0,0]);s.limb($.metal,[.12,.6,.2],[.15,.31,.18],.028),s.limb($.metal,[.15,.31,.18],[.17,.32,-.25],.03),s.limb($.metal,[.17,.32,-.25],[.19,.42,-.78],.045,.055),s.limb($.jeans,[0,.82,-.22],[0,.98,-.17],.16,.16),s.limb($.jacket,[0,.95,-.18],[0,1.4,.05],.16,.2),s.limb($.jacket,[-.23,1.37,.05],[.23,1.37,.05],.085),s.limb($.boot,[0,1.4,.05],[0,1.52,.09],.075);for(const i of[-1,1])s.limb($.jacket,[i*.23,1.38,.05],[i*.37,1.15,.14],.078,.062),s.limb($.jacket,[i*.37,1.17,.13],[i*.33,1.04,.31],.062,.048),s.box($.boot,[.1,.09,.11],[i*.33,1.03,.32]),s.limb($.jeans,[i*.1,.88,-.18],[i*.21,.76,.23],.105,.082),s.limb($.jeans,[i*.21,.79,.22],[i*.2,.38,-.04],.082,.06),s.box($.boot,[.1,.12,.27],[i*.2,.34,.03]),s.box($.metal,[.12,.03,.06],[i*.19,.27,.02]);s.shape($.gold,new Nt(.165,10,7),[0,1.64,.12]),s.box($.goldLight,[.17,.09,.12],[0,1.555,.225]),s.shape($.glass,new Nt(.177,8,2,Math.PI*.15,Math.PI*.7,Math.PI*.38,Math.PI*.2),[0,1.64,.12])}const D2={car:C2,house:L2,truck:P2,motorbike:I2};function Hp(s,e,t,n,i=0,r){const o=new R2,{gold:a,goldLight:c,goldDark:l}=$;r!==void 0&&($.gold=r,$.goldLight=new re(r).lerp(new re(16777215),.22).getHex(),$.goldDark=new re(r).multiplyScalar(.66).getHex()),D2[e](o),Object.assign($,{gold:a,goldLight:c,goldDark:l});const h=new At;return h.name=`street-${e}`,h.position.set(t,0,n),h.rotation.y=i,h.add(o.build(e)),s.add(h),h}function k2(s,e,t){const n=new At;n.position.set(e,0,t),s.add(n);const i=zn(2202513),r=zn(1655370),o=zn(16773070),a=zn(12467280),c=zn(16168003);function l(d,f,m,g,x){const p=new tt(d,f);return p.position.set(m,g,x),p.castShadow=!0,n.add(p),p}function h(d,f,m,g,x,p,_=i){return l(new mn(g,x,p),_,d,f,m)}h(0,.57,-.19,1.12,1.02,.04);for(const d of[-1,1])h(.55*d,.57,0,.055,1.02,.42);const u=new nc(.105,1);for(const d of[.16,.49,.82]){h(0,d,0,1.08,.035,.42),h(0,d+.06,.19,1.08,.034,.034,r);for(const f of[-.36,-.12,.12,.36])l(u,o,f,d+.12,.015)}for(const d of[-.5,-.22])h(d,.018,.39,.23,.036,.23,a),l(new xn(.024,.098,.27,10),a,d,.155,.39),l(new xn(.044,.06,.055,10),o,d,.203,.39);l(new Qa(.14,.27,4,10),c,.93,.14,.04).rotation.z=Math.PI/2,h(.93,.16,.174,.19,.1,.029,r),l(new rn(.072,.012,5,12,Math.PI),a,.93,.27,.04)}function N2(s,e,t){const n=new At;n.position.set(e,0,t),s.add(n);const i=zn(2062968),r=zn(15984328),o=zn(15229501),a=zn(4860754),c=zn(15774510),l=zn(12174534);function h(g,x,p,_,v){const y=new tt(g,x);return y.position.set(p,_,v),y.castShadow=!0,n.add(y),y}h(new mn(.9,.5,.54),i,-.65,.25,0),h(new mn(.98,.058,.62),r,-.65,.51,0),h(new mn(.77,.019,.44),o,-.65,.545,0);const u=new pp([[-.49,.43],[-.49,.65],[-.34,.74],[.34,.74],[.49,.65],[.49,.43]].map(([g,x])=>new P(g-.65,x,0)));h(new Kh(u,16,.022,5),l,0,0,0),h(new Qa(.2,.52,3,8),a,.55,.2,.04).rotation.z=Math.PI/2,h(new mn(.58,.02,.035),l,.55,.394,.04);const d=new rn(.2,.019,4,14);for(const g of[.41,.69])h(d,c,g,.2,.04).rotation.y=Math.PI/2;h(new rn(.1,.016,4,10,Math.PI),c,.55,.39,.04);const f=new Ja([[0,0],[.064,0],[.073,.03],[.073,.2],[.042,.26],[.042,.29]].map(([g,x])=>new le(g,x)),8),m=new xn(.042,.042,.045,8);for(const[g,x]of[o,i,c].entries()){const p=1-g*.1;h(f,x,g*.19,0,.43).scale.setScalar(p),h(m,r,g*.19,.307*p,.43).scale.setScalar(p)}}const U2=[16644330,16644330,16040538,2792596,15295546,8365776,14256800,6261338],O2=[8737850,12089172,14853239,16172956],F2=[1907494,3876386,7027236,13617341];function z2(s){const e=new qn,t=s?7:5,n=new Nt(1,s?10:7,s?8:5);for(const i of[-1,1]){const r=i*.085;e.add(Ue([I(r,.8,0),I(r,.44,.01),I(r,.09,0)],[.095,.072,.052],t),{color:3360875,data:[3,i*2]}),e.add(n,{color:16183004,data:[3,i*2],at:_e(r,.055,.05,.058,.05,.125)}),e.add(Ue([I(i*.175,1.27,0),I(i*.205,1.12,.01),I(i*.215,1.03,.01)],[.062,.062,.058],t),{data:[1,i]}),e.add(Ue([I(i*.213,1.05,.01),I(i*.22,.88,.03),I(i*.215,.76,.07)],[.042,.036,.03],t),{data:[0,i]}),e.add(n,{data:[0,i],at:_e(i*.215,.72,.08,.04,.052,.042)})}e.add(Dt([{y:.7,rx:.165,rz:.125},{y:.9,rx:.155,rz:.112},{y:1.12,rx:.185,rz:.122},{y:1.25,rx:.17,rz:.108},{y:1.33,rx:.065,rz:.062}],s?12:8),{data:[1,0]}),e.add(Ue([I(0,1.28,0),I(0,1.42,.01)],.048,t),{data:[0,0]}),e.add(n,{data:[0,0],at:_e(0,1.56,.01,.15,.17,.152)}),e.add(n,{data:[2,0],at:_e(0,1.61,-.03,.168,.162,.16)}),e.add(n,{data:[2,0],at:_e(0,1.7,.05,.138,.06,.108)});for(const i of[-1,1])e.add(n,{color:1841696,data:[3,0],at:_e(i*.056,1.565,.152,.016,.026,.01)});return e.build()}const Fa=24;function B2(s,e){const t=(n,i)=>{const r=n.onBeforeCompile;return n.onBeforeCompile=(o,a)=>{r.call(n,o,a),Object.assign(o.uniforms,{uTime:ft.uTime,uPlace:{value:s},uGait:{value:e}}),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
          attribute vec2 data;
          attribute float iWho;
          attribute vec3 iShirt,iSkin,iHair;
          uniform float uTime;
          uniform vec4 uPlace[${Fa}]; // x, z, facing, height
          uniform vec4 uGait[${Fa}]; // step phase, stride, cheer, own seed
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
          vColor.rgb*=data.x<0.5?iSkin:data.x<1.5?iShirt:data.x<2.5?iHair:vec3(1.0);`))},n.customProgramCacheKey=()=>i?"walker":"walker-shadow",n};return{look:t(Xn({vertexColors:!0}),!0),shadow:t(new wp({depthPacking:Jf}),!1)}}function H2(s,e){const t=-e.width/2,n=e.length;return s==="street"?{walks:[{z:t-7,count:9},{z:t-17.6,count:5}],lanes:[t-11.9,t-14.9],cars:["car","motorbike","truck","car","motorbike","car"],cyclists:{z:t-10.7,count:2},crosswalk:{x:n*.02+1.86,from:t-9.4,to:t-17.5}}:s==="waterfront"?{walks:[{z:t-9.4,count:8},{z:t-13.2,count:5}],cars:[],cyclists:{z:t-11.6,count:3}}:{walks:[{z:t-6,count:8},{z:t-19.2,count:3}],lanes:[t-15.7,t-17.5],cars:["car","motorbike","car","truck"],cyclists:{z:t-7.1,count:2}}}const af=[14240060,4161448,16052194,15312954,5212778,15234106];class G2{constructor(e,t,n){D(this,"group",new At);D(this,"walkers",[]);D(this,"figures");D(this,"places",Array.from({length:Fa},()=>new ct(0,999,0,1)));D(this,"gaits",Array.from({length:Fa},()=>new ct));D(this,"flock",{value:new P});D(this,"vehicles",[]);D(this,"cyclists",[]);D(this,"birds");D(this,"random",Yt(77));D(this,"reach");D(this,"clock",6);D(this,"walkSignal",0);D(this,"wasLoud",!1);D(this,"layout");this.venue=t,this.reach=e.length/2+26;const i=H2(t,e),r=this.random;this.layout=i;for(const{z:o,count:a}of i.walks)for(let c=0;c<(n?a:Math.ceil(a*.6));c++){const l=r()<.5?-1:1,h=.95+r()*.65;this.walkers.push({x:(r()*2-1)*this.reach,z:o+(r()-.5)*1.3,lane:o+(r()-.5)*1.3,dir:l,speed:h,pace:h,phase:r()*6,turn:l*Math.PI/2,cheer:0,watch:0,delay:-1,seed:r()})}if(this.buildWalkers(n),i.lanes){const o=[-this.reach-8,-this.reach*.1];i.cars.forEach((a,c)=>{const l=c%2?-1:1,h=Hp(this.group,a,0,0,l*Math.PI/2,af[c%af.length]),u=a==="truck"?2.9:a==="car"?1.9:1.1;this.vehicles.push({root:h,x:o[c%2]+Math.floor(c/2)*(this.reach*2+16)/Math.ceil(i.cars.length/2),lane:i.lanes[l>0?0:1],dir:l,cruise:a==="truck"?5.2:a==="car"?7:7.8,speed:5,half:u,tilt:0})})}for(let o=0;o<i.cyclists.count;o++)this.addCyclist(i.cyclists.z,o);this.addBirds(t==="waterfront"?9:7),t!=="waterfront"&&this.addLeaves(e,n?70:30)}buildWalkers(e){const t=this.walkers.length,n=z2(e),{look:i,shadow:r}=B2(this.places,this.gaits),o=new Wn(n,i,t),a=new re,c=h=>{const u=new Float32Array(t*3);for(let d=0;d<t;d++)a.set(h[Math.floor(this.random()*h.length)]).toArray(u,d*3);return new Wi(u,3)};n.setAttribute("iShirt",c(U2)),n.setAttribute("iSkin",c(O2)),n.setAttribute("iHair",c(F2)),n.setAttribute("iWho",new Wi(Float32Array.from({length:t},(h,u)=>u),1));const l=new Oe;for(let h=0;h<t;h++)o.setMatrixAt(h,l);o.customDepthMaterial=r,o.frustumCulled=!1,o.castShadow=e,this.figures=o,this.group.add(o)}addCyclist(e,t){const n=new qn,i=[16644330,15295546,2792596][t%3],r=[14853239,12089172,16172956][t%3],o=new Nt(1,10,8);Xi(n,0,0,0,[2920355,15906365,14240060][t%3],0),n.add(Ue([I(-.2,.92,0),I(-.1,1.18,0),I(.04,1.42,0)],[.13,.14,.12],9),{color:i}),n.add(o,{color:r,at:_e(.1,1.66,0,.145,.165,.14)}),n.add(o,{color:1907494,at:_e(.065,1.71,0,.158,.155,.158)});for(const l of[-1,1])n.add(Ue([I(.03,1.36,l*.15),I(.16,1.13,l*.2),I(.34,1.02,l*.21)],[.05,.04,.032],7),{color:r}),n.add(Ue([I(-.18,.88,l*.09),I(.1,.72,l*.11),I(-.02,.36+l*.07,l*.12)],[.09,.07,.045],7),{color:3360875}),n.add(o,{color:16183004,at:_e(.03,.31+l*.07,l*.12,.1,.045,.05)});n.box(-.52,.8,0,.34,.24,.26,14240060);const a=n.mesh(Xn({vertexColors:!0})),c=t%2?-1:1;a.position.z=e+c*.35,a.rotation.y=c>0?0:Math.PI,this.group.add(a),this.cyclists.push({root:a,x:(this.random()*2-1)*this.reach,dir:c,speed:3.4+this.random()*1.2})}addBirds(e){const t=new pt;t.setAttribute("position",new Ve([0,0,.1,.12,0,-.08,.55,0,-.04,0,0,.1,-.55,0,-.04,-.12,0,-.08,0,0,.22,.05,0,-.2,-.05,0,-.2],3));const n=new Ft({color:this.venue==="waterfront"?16775920:3817298,side:nn});n.onBeforeCompile=r=>{Object.assign(r.uniforms,{uTime:ft.uTime,uFlock:this.flock}),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;uniform vec3 uFlock;`).replace("#include <begin_vertex>","vec3 transformed=position;transformed.y+=abs(position.x)*sin(uTime*9.0+instanceMatrix[3].y*7.0)*0.75;transformed=vec3(transformed.z,transformed.y+sin(uTime*0.5+instanceMatrix[3].z)*0.35,-transformed.x)+uFlock;")},this.birds=new Wn(t,n,e),this.birds.frustumCulled=!1;const i=new Oe;for(let r=0;r<e;r++){const o=Math.ceil(r/2)*(r%2?1:-1);this.birds.setMatrixAt(r,i.makeTranslation(-Math.abs(o)*1.1,Math.abs(o)*.1+r*.03,o))}this.group.add(this.birds)}addLeaves(e,t){const n=new dn(.15,.09),i=new Float32Array(t*4);for(let c=0;c<i.length;c++)i[c]=this.random();n.setAttribute("seed",new Wi(i,4));const r=new Dn({side:nn});r.onBeforeCompile=c=>{Object.assign(c.uniforms,{uTime:ft.uTime,uArea:{value:new le(e.length+16,e.width+14)}}),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 seed;varying vec3 vLeaf;uniform float uTime;uniform vec2 uArea;`).replace("#include <begin_vertex>",`
          float age=fract(uTime*(0.045+0.035*seed.w)+seed.z);
          float spinA=uTime*(1.5+seed.x*2.0)+seed.y*30.0;
          vec3 transformed=position;
          transformed.xy=mat2(cos(spinA),sin(spinA),-sin(spinA),cos(spinA))*transformed.xy;
          transformed.yz=mat2(cos(spinA*0.7),sin(spinA*0.7),-sin(spinA*0.7),cos(spinA*0.7))*transformed.yz;
          transformed+=vec3((seed.x-0.5)*uArea.x+age*4.0+sin(age*18.0+seed.y*6.0)*0.5,(1.0-age)*6.5+0.04,(seed.y-0.5)*uArea.y+cos(age*13.0)*0.4);
          vLeaf=mix(vec3(0.85,0.42,0.10),vec3(0.78,0.68,0.16),seed.w);`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLeaf;`).replace("#include <color_fragment>","diffuseColor.rgb*=vLeaf;")};const o=new Wn(n,r,t),a=new Oe;for(let c=0;c<t;c++)o.setMatrixAt(c,a);o.frustumCulled=!1,this.group.add(o)}update(e,t,n,i){if(e<=0)return;const r=Math.min(e,.1),o=i>.55;if(o&&!this.wasLoud)for(const a of this.walkers)a.crossing===void 0&&Math.abs(a.x-t)<17&&a.seed<.85&&(a.delay=.15+a.seed*.9);this.wasLoud=o,this.moveWalkers(r,t,n,i),this.moveTraffic(r);for(const a of this.cyclists)a.x+=a.dir*a.speed*r,Math.abs(a.x)>this.reach&&(a.x=-a.dir*this.reach),a.root.position.x=a.x,a.root.rotation.x=Math.sin(ft.uTime.value*3+a.speed*9)*.035;this.fly()}traffic(e){let t;for(const n of this.vehicles){const i=n.x-e,r=(.25+.75*Math.min(1,n.speed/n.cruise))/(1+(i/9)**2);(!t||r>t.level)&&(t={level:r,pan:Y.clamp(i/14,-.9,.9),pitch:(n.half>2?.72:n.half>1.5?1:1.7)*(.7+.3*n.speed/n.cruise)})}return t}moveWalkers(e,t,n,i){const r=this.layout.crosswalk;if(r&&(this.clock-=e,this.clock<0)){const o=this.walkers.filter(a=>a.crossing===void 0&&!a.watch&&Math.abs(a.x-r.x)<7);this.clock=o.length?16+this.random()*10:1;for(const a of o.slice(0,3))a.crossing=Math.abs(a.z-r.from)<Math.abs(a.z-r.to)?r.to:r.from}this.walkSignal=0,this.walkers.forEach((o,a)=>{o.delay>=0?(o.delay-=e,o.delay<0&&(o.watch=3.5+this.random()*4.5)):!o.watch&&o.crossing===void 0&&Math.abs(o.x-t)<12&&this.random()<e*.035&&(o.watch=3+this.random()*5);let c=o.dir*Math.PI/2,l=o.speed;if(o.watch>0)i>.8&&(o.watch=Math.max(o.watch,2.2)),o.watch=Math.max(0,o.watch-e),l=0,c=Math.atan2(t-o.x,n-o.z);else if(o.crossing!==void 0&&r){const u=(o.seed-.5)*2.2,d=r.x+u-o.x,f=Math.abs(d)<.25,m=o.crossing===r.to?r.from:r.to;f?(c=o.crossing<o.z?Math.PI:0,this.walkSignal=1,Math.abs(o.crossing-o.z)<.3&&(o.lane=o.crossing+(o.crossing<m?-.4:2.2),o.crossing=void 0)):(c=Math.atan2(d,m-o.z),Math.abs(d)<4&&(this.walkSignal=1)),l=o.speed*1.15}else Math.abs(o.lane-o.z)>.05&&(c=Math.atan2(o.dir,Y.clamp((o.lane-o.z)*.8,-1,1)));o.pace=Y.damp(o.pace,l,5,e);const h=Math.atan2(Math.sin(c-o.turn),Math.cos(c-o.turn));o.turn+=h*(1-Math.exp(-e*6)),o.x+=Math.sin(o.turn)*o.pace*e,o.z+=Math.cos(o.turn)*o.pace*e,Math.abs(o.x)>this.reach&&Math.sign(o.x)===o.dir&&(o.x=-o.dir*this.reach),o.phase+=o.pace*e*4.6,o.cheer=Y.damp(o.cheer,o.watch>0&&i>.72&&o.seed>.18?1:0,6,e),this.places[a].set(o.x,o.z,o.turn,.94+o.seed*.2),this.gaits[a].set(o.phase,Math.min(1,o.pace),o.cheer,o.seed)})}moveTraffic(e){const t=this.layout.crosswalk,n=this.reach+9;for(const i of this.vehicles){let r=99;for(const c of this.vehicles)if(c!==i&&c.dir===i.dir){const l=(c.x-i.x)*i.dir;l>0&&(r=Math.min(r,l-c.half-i.half-1.3))}if(t&&this.walkSignal){const c=(t.x-i.x)*i.dir-i.half-2.6;c>-.6&&(r=Math.min(r,c))}const o=Math.min(i.cruise,Math.sqrt(Math.max(0,r)*5.5)),a=i.speed;i.speed+=Y.clamp(o-i.speed,-9*e,2.6*e),i.speed=Math.max(0,i.speed),i.x+=i.speed*i.dir*e,Math.abs(i.x)>n&&Math.sign(i.x)===i.dir&&(i.x=-i.dir*n),i.tilt=Y.damp(i.tilt,Y.clamp((a-i.speed)/e*.006,-.025,.045),7,e),i.root.position.set(i.x,Math.sin(ft.uTime.value*23+i.cruise)*.006*Math.min(1,i.speed),i.lane),i.root.rotation.set(i.tilt,i.dir*Math.PI/2,0,"YXZ")}}fly(){const e=this.birds,t=ft.uTime.value;e&&(e.visible=ft.uDusk.value<.7&&ft.uWet.value<.5,this.flock.value.set((t*3.1+60)%120-60,9.5,-27+Math.sin(t*.13)*4))}}const V2=2071948,W2=15758410,Gn=16773327,Zc=2310234,ei=2898752,uo=11563327;function X2(s,e,t,n,i,r,o,a,c){const l=Math.max(4,Math.round(i/.42)),h=i/l;for(let u=0;u<l;u++){const d=e-i/2+h*(u+.5),f=u%2?c:a;s.box(d,t-o/2,n+r/2,h,.05,Math.hypot(r,o),f,0,Math.atan2(o,r)),s.box(d,t-o-.09,n+r,h,.2,.035,f)}}function Xi(s,e,t,n,i,r=.1){const o=_e(e,.33,t,1,1,1,0,n,r),a=(m,g,x,p)=>s.add(Ue([m,g],x,6),{color:p,at:o}),c=new rn(.32,.026,6,26),l=I(-.52,0,0),h=I(.55,0,0),u=I(-.05,-.02,0),d=I(-.2,.48,0),f=I(.4,.46,0);for(const m of[l,h]){s.add(c,{color:2303531,at:o.clone().multiply(_e(m.x,0,0))}),s.add(new rn(.293,.01,5,24),{color:14210504,at:o.clone().multiply(_e(m.x,0,0))});for(let g=0;g<5;g++){const x=g*Math.PI/5;a(I(m.x-Math.cos(x)*.29,-Math.sin(x)*.29,0),I(m.x+Math.cos(x)*.29,Math.sin(x)*.29,0),.004,14210504)}}for(const[m,g]of[[l,u],[l,d],[u,d],[u,f],[I(-.17,.4,0),f]])a(m,g,.021,i);a(h,I(.36,.6,0),.02,14210504),s.add(Ue([I(.3,.66,-.24),I(.36,.62,-.08),I(.36,.62,.08),I(.3,.66,.24)],.015,6),{color:14210504,at:o}),s.add(new Nt(1,10,8),{color:4927010,at:o.clone().multiply(_e(-.22,.52,0,.135,.035,.07))}),s.add(new rn(.075,.012,5,14),{color:5922659,at:o.clone().multiply(_e(-.05,-.02,.03))})}function tu(s,e,t,n){s.add(Dt([{y:0,rx:.17,rz:.17},{y:.16,rx:.16,rz:.16},{y:.24,rx:.085,rz:.085},{y:.95,rx:.07,rz:.07},{y:1,rx:.095,rz:.095},{y:1.06,rx:.055,rz:.055},{y:3.3,rx:.042,rz:.042}],10),{color:ei,at:_e(t,0,n)}),s.add(Dt([{y:3.28,rx:.1,rz:.1},{y:3.34,rx:.14,rz:.14}],6),{color:ei,at:_e(t,0,n)}),e.add(Dt([{y:3.34,rx:.12,rz:.12},{y:3.72,rx:.19,rz:.19}],6),{color:16768920,at:_e(t,0,n)}),s.add(Dt([{y:3.72,rx:.24,rz:.24},{y:3.8,rx:.17,rz:.17},{y:3.93,rx:.045,rz:.045},{y:4.02,rx:.03,rz:.03}],6),{color:ei,at:_e(t,0,n)})}function q2(s,e,t,n){s.add(Ue([I(t,0,n),I(t,6.4,n)],[.12,.065],8),{color:ei}),s.box(t,.12,n,.44,.24,.44,9275512),s.box(t,6.5,n,1.5,.09,.12,ei);for(const i of[-.52,0,.52])s.box(t+i,6.62,n+.05,.42,.32,.18,ei,0,.45),e.box(t+i,6.58,n+.15,.34,.24,.02,16769704,0,.45)}function Gp(s,e,t){for(const n of[-.16,0,.16])s.box(e,.46,t+n,2.3,.055,.13,uo);for(const n of[.68,.86])s.box(e,n,t-.27,2.3,.13,.045,uo,0,-.16);for(const n of[-1,1])s.add(Ue([I(e+n*.92,0,t+.22),I(e+n*.92,.42,t+.2),I(e+n*.92,.42,t-.2),I(e+n*.92,.96,t-.32)],.028,6),{color:ei}),s.add(Ue([I(e+n*.92,0,t-.26),I(e+n*.92,.42,t-.2)],.028,6),{color:ei})}function nu(s,e,t,n,i,r,o,a){const c=Yt(Math.round(t*10+i*7)),l=a==="street"?12168344:12419920,h=a==="street"?9146258:8015667,u=new re(l).multiplyScalar(.84).getHex();for(let d=0;d<r;d++){const f=.42+d*.4,m=n-d*.8;for(const x of[0,1])s.box(t,f,m-.1-x*.21,i,.06,.19,x?u:l);s.box(t,f-.3,m+.18,i,.05,.24,u);const g=Math.floor(i/.66);for(let x=0;x<g;x++){const p=t-i/2+(x+.5)*i/g+(c()-.5)*.2,_=c();_<o?e.push({x:p,y:f-.05,z:m-.12,seated:!0,energy:c()}):_<o+.16&&Vp(s,p,f+.03,m-.16,c()*.8-.4,za[Math.floor(c()*za.length)])}}for(let d=-i/2+.25;d<=i/2;d+=(i-.5)/Math.max(2,Math.round(i/3))){s.add(Ue([I(t+d,0,n+.1),I(t+d,.42+(r-1)*.4,n-(r-1)*.8-.2)],.045,6),{color:h});for(let f=0;f<r;f++)s.box(t+d,(.39+f*.4)/2,n-f*.8-.2,.08,.39+f*.4,.08,h)}}const za=[14240060,3112878,15906365,3108452,8018598,15231278];function Vp(s,e,t,n,i,r){const o=_e(e,t,n,1,1,1,-.16,i),a=new re(r).multiplyScalar(.68).getHex();s.add(Dt([{y:0,rx:.19,rz:.11},{y:.04,rx:.205,rz:.125},{y:.3,rx:.195,rz:.115},{y:.42,rx:.155,rz:.09},{y:.47,rx:.09,rz:.05}],12),{color:r,at:o}),s.add(Dt([{y:.05,rx:.145,rz:.06,z:.095},{y:.1,rx:.155,rz:.075,z:.095},{y:.22,rx:.145,rz:.065,z:.095},{y:.25,rx:.12,rz:.03,z:.095}],10),{color:a,at:o}),s.add(Ue([I(-.05,.45,0),I(0,.54,0),I(.05,.45,0)],.014,5),{color:a,at:o});for(const c of[-1,1])s.add(Ue([I(c*.09,.42,-.09),I(c*.13,.26,-.19),I(c*.12,.05,-.12)],.02,5,.5),{color:a,at:o});s.add(new Nt(.022,6,5),{color:Gn,at:o.clone().multiply(_e(0,.2,.172))})}function Bs(s,e,t,n,i,r,o){const a=Yt(o*13+5);for(let c=0;c<i;c++){const l=(c-(i-1)/2)*.95,h=a()<.6;e.push({x:t+Math.cos(r)*l+(a()-.5)*.3,y:h?-.04:0,z:n-Math.sin(r)*l+(a()-.5)*.4,seated:h,turn:r+(a()-.5)*.7,energy:.25+a()*.75})}for(let c=0;c<Math.max(2,i-1);c++)Vp(s,t-Math.sin(r)*.85+Math.cos(r)*(c-1)*.52,0,n-Math.cos(r)*.85-Math.sin(r)*(c-1)*.52,r+(a()-.5),za[(o+c)%za.length])}function iu(s,e,t,n,i){const r=[15231278,2920355,15906365,14240060,5934922,8018598],o=n*.62;s.add(Ue([I(e-o/2-.2,0,t-.25),I(e-o/2-.2,.62,t-.25),I(e+o/2+.2,.62,t-.25),I(e+o/2+.2,0,t-.25)],.03,6),{color:12174534});for(let a=0;a<n;a++)Xi(s,e-o/2+.31+a*.62,t,1.12+Math.sin(a*2.3)*.08,r[(a+i)%r.length],.12)}function su(s,e,t,n,i){s.box(n,.78,i,1.7,.62,.78,16246724),s.box(n,.8,i+.395,1.5,.4,.02,14240060),s.box(n,1.12,i,1.85,.07,.92,uo);for(const r of[-1,1]){s.add(new rn(.33,.035,6,22),{color:2303531,at:_e(n+r*.52,.36,i+.44)});for(let o=0;o<4;o++)s.add(Ue([I(n+r*.52-Math.cos(o*.785)*.31,.36-Math.sin(o*.785)*.31,i+.44),I(n+r*.52+Math.cos(o*.785)*.31,.36+Math.sin(o*.785)*.31,i+.44)],.01,4),{color:14210504})}for(let r=0;r<4;r++){const o=[16748395,16766826,10474656,16032696][r];s.add(new xn(.11,.1,.26,10),{color:o,at:_e(n-.55+r*.29,1.29,i+.12)}),s.add(new xn(.115,.115,.05,10),{color:Gn,at:_e(n-.55+r*.29,1.44,i+.12)})}e.ball(n+.66,1.34,i+.1,.09,.11,.09,16768920),s.add(Ue([I(n-.2,1.1,i-.2),I(n-.2,2.65,i-.2)],.032,6),{color:Gn});for(let r=0;r<10;r++){const o=new gs(1.45,.52,2,1,!1,r*Math.PI/5,Math.PI/5);s.add(o,{color:r%2?Gn:14240060,at:_e(n-.2,2.62,i-.2)}),s.add(o,{color:r%2?Gn:14240060,at:_e(n-.2,2.61,i-.2,1,.96,1)})}t.push({x:n+.1,y:0,z:i-.75,seated:!1,energy:.2},{x:n+1.45,y:0,z:i+.3,seated:!1,turn:-1.2,energy:.6},{x:n-1.4,y:0,z:i+.45,seated:!1,turn:1.1,energy:.5})}function K2(s,e,t,n,i){s.box(t,8.7/2,n-3.4,i,8.7,4.6,16043900);const d=Math.round(i/2.7),f=i/d;for(let m=0;m<3;m++){const g=m*2.9;if(s.box(t,g+2.9-.12,n-.45,i+.3,.24,1.9,16774105),m){s.box(t,g+.95,n+.42,i,.08,.09,3112299);for(let x=0;x<i/.42;x++)s.box(t-i/2+x*.42,g+.52,n+.42,.05,.85,.05,3112299)}for(let x=0;x<=d;x++)s.box(t-i/2+x*f,g+2.9/2,n+.34,.26,2.9,.26,16774105);for(let x=0;x<d;x++){const p=t-i/2+(x+.5)*f;s.box(p,g+1.4,n-1.07,1.75,1.45,.08,16774105),e.box(p,g+1.4,n-1.02,1.55,1.25,.02,(x*7+m*3)%5<2?16768146:11127760);for(const _ of[-.39,0,.39])s.box(p+_,g+1.4,n-1,.06,1.25,.04,3112299)}s.box(t,g+.3,n-1.08,i,.6,.06,13870420)}for(let m=0;m<6;m++)s.box(t,8.7+.16+m*.3,n+.5-m*.52,i+.9-m*.1,.12,.66,m%2?11880495:10239017,0,.55);s.box(t,8.7+1.15,n+.7,3.3,2.5,.5,16043900),s.box(t,8.7+2.46,n+.72,3.7,.2,.7,16774105),s.add(new gs(2.5,1.1,4),{color:11880495,at:_e(t,8.7+3.1,n+.7,1,1,.32,0,Math.PI/4)}),s.add(new xn(.82,.82,.1,28),{color:8015667,at:_e(t,8.7+1.25,n+.98,1,1,1,Math.PI/2)}),s.add(new xn(.72,.72,.12,28),{color:16775658,at:_e(t,8.7+1.25,n+.99,1,1,1,Math.PI/2)});for(let m=0;m<12;m++)s.box(t+Math.sin(m*Math.PI/6)*.6,8.7+1.25+Math.cos(m*Math.PI/6)*.6,n+1.06,.05,.13,.02,Zc,0,0,-m*Math.PI/6);s.box(t-.13,8.7+1.4,n+1.07,.05,.52,.02,Zc,0,0,1.05),s.box(t+.09,8.7+1.11,n+1.07,.07,.36,.02,Zc,0,0,.62)}function j2(s,e,t,n,i){const r=document.createElement("canvas");r.width=1024,r.height=340,w2(r.getContext("2d"),t);const o=new Ai(r);o.colorSpace=Tt,o.anisotropy=8;const a=new tt(new dn(7.8,2.6),new Dn({map:o,emissive:16777215,emissiveMap:o,emissiveIntensity:.18}));a.position.set(n,1.72,i+.07),a.receiveShadow=!0;const c=new qn;c.box(n,1.72,i,8.05,2.85,.1,4928807);for(const l of[-1,1])c.add(Ue([I(n+l*3.5,0,i-.12),I(n+l*3.5,3.2,i-.12)],.07,7),{color:4928807});s.add(a,c.mesh(Xn({vertexColors:!0}))),T2(r,t).then(l=>{l&&a.parent===s&&(o.needsUpdate=!0)})}const cf=[14721132,13202522,15323036,9414554,14256762,12034228,15785140];function uh(s,e,t,n,i,r,o,a){const c=Yt(o*31+7),l=cf[o%cf.length],h=r*2.35+.7,u=4.2,d=16773334,f=[3108452,3956614,10111286,5798466][o%4],m=new re(l).multiplyScalar(.8).getHex();s.box(t,h/2,n-u/2,i,h,u,l),s.box(t,.28,n+.03,i+.04,.56,.1,m),s.box(t,h-.06,n-u/2+.05,i+.34,.2,u+.36,d),s.box(t,2.62,n+.04,i+.06,.13,.14,d);const g=[10111541,8145468,11755325][o%3];for(let _=0;_<5;_++)s.box(t,h+.13+_*.3,n-.12-_*.42,i+.4-_*.06,.12,.56,_%2?g:new re(g).multiplyScalar(.86).getHex(),0,.62);s.box(t+(c()-.5)*i*.5,h+1.5,n-1.5,.55,1.4,.55,10246982);const x=Math.max(2,Math.round(i/1.65)),p=i/x;for(let _=a?1:0;_<r;_++)for(let v=0;v<x;v++){const y=t-i/2+p*(v+.5),T=_*2.35+1.55;if(_===0&&v===Math.floor(x/2)){s.box(y,1.05,n+.03,1,2.1,.08,d),s.box(y,1,n+.06,.8,1.9,.08,f),e.box(y,1.6,n+.11,.5,.45,.02,16768922);continue}s.box(y,T,n+.03,.86,1.24,.07,d),e.box(y,T,n+.075,.68,1.06,.02,c()>.45?16768146:10273743),s.box(y,T,n+.09,.05,1.06,.03,d),s.box(y,T+.12,n+.09,.68,.05,.03,d);for(const w of[-1,1])s.box(y+w*.6,T,n+.07,.3,1.22,.06,f);if(c()>.45){s.box(y,T-.7,n+.17,.86,.18,.24,9131576);for(let w=0;w<5;w++)s.ball(y-.32+w*.16,T-.55,n+.19,.11,.1,.1,[5212741,16747130,5212741,16766826,5212741][w])}}if(a){s.box(t,1.25,n+.04,i-.5,2,.08,3812650),e.box(t-.45,1.25,n+.09,i-1.9,1.6,.02,16767370),s.box(t+i/2-.8,1.05,n+.08,.85,1.95,.06,f),s.box(t,2.62,n+.14,i-.4,.42,.14,f),X2(s,t,2.42,n+.1,i-.3,1.25,.42,[14176319,2071948,14916140][o%3],Gn);for(const _ of[-1.1,.3]){s.add(Ue([I(t+_,0,n+1.7),I(t+_,.66,n+1.7)],.03,6),{color:ei}),s.add(new xn(.36,.36,.05,14),{color:Gn,at:_e(t+_,.68,n+1.7)});for(const v of[-1,1])s.box(t+_+v*.52,.4,n+1.7,.34,.06,.34,f)}}}function Y2(s,e,t,n,i,r){const o=Yt(36),a=r.length,c=-r.width/2,l=Math.min(11,a*.36),h=-a*.17;nu(e,n,h,c-9.3,l,3,.62,"park");const u=new tt(new dn(a+170,190),new Dn({color:7117886}));u.rotation.x=-Math.PI/2,u.position.y=-.06,s.add(u);for(const x of[a*.2,a*.4])Gp(e,x,c-4.6),n.push({x:x-.55,y:.38,z:c-4.55,seated:!0,energy:.9},{x:x+.25,y:.38,z:c-4.55,seated:!0});for(const x of[-a*.4,a*.14,a*.47])tu(e,t,x,c-4.9);const d=new tt(new dn(a+120,4.2),new Dn({color:6974576}));d.rotation.x=-Math.PI/2,d.position.set(0,.02,c-16.6),d.receiveShadow=!0,s.add(d);for(const x of[c-14.3,c-18.9])e.box(0,.05,x,a+120,.12,x<c-15?1.1:.34,14864294);for(let x=-a/2-30;x<a/2+30;x+=2.8)e.box(x,.03,c-16.6,1.3,.012,.11,16180926);iu(e,a*.03,c-4.55,5,0),Xi(e,a*.31,c-4.4,.16,15231278),Xi(e,-a*.46,c-4.4,-.3,2920355),su(e,t,n,a*.13,c-6.5),K2(e,t,a*.06,c-30,Math.min(34,a*.8));const f=a*.33,m=c-9.6;for(let x=0;x<6;x++)for(let p=0;p<4;p++)e.box(f-1.1+x*.44,.1,m-.7+p*.44,.44,.03,.44,(x+p)%2?14833483:16774108);e.box(f+.4,.28,m-.1,.55,.32,.38,uo),e.add(Ue([I(f+.16,.4,m-.1),I(f+.4,.68,m-.1),I(f+.64,.4,m-.1)],.022,6),{color:uo}),n.push({x:f-1,y:-.02,z:m-.6,seated:!0,turn:.4},{x:f-.2,y:-.02,z:m-.85,seated:!0,turn:-.2});for(let x=-a/2-9;x<a/2+11;x+=4.7)Math.abs(x-h)>l/2+1.8&&i.push({x:x+o()*1.4,z:c-11.3-o()*1.5,scale:1.05+o()*.3,warm:o()>.78});for(const[x,p]of[[20.6,4.3],[27,5.2]])for(let _=-a/2-20;_<a/2+22;_+=p)Math.abs(_-a*.06)<Math.min(34,a*.8)*.4&&o()<.72||i.push({x:_+o()*2,z:c-x-o()*3,scale:1.3+o()*.55,warm:o()>.66});for(const x of[-1,1])for(let p=c-4;p<r.width/2+5;p+=5.2)i.push({x:x*(a/2+9+o()*3),z:p+o()*1.5,scale:1.15+o()*.4,warm:o()>.7});const g=[8826986,7315308,10337147];for(let x=0;x<9;x++)e.add(new Nt(1,20,12),{color:g[x%3],at:_e((x-4)*(a/8+9),-2.4,c-46-o()*12,13+o()*9,7+o()*5,12)});for(const x of[-1,1])for(let p=0;p<3;p++)uh(e,t,a*.06+x*(Math.min(34,a*.8)/2+5+p*7),c-32-o()*3,4.4+o()*1.4,2+p%2,p+3+x,!1);eu(s,[[-a/2-6,a/2+6,c-4.2,c-2.3],[a*.16,a/2+8,c-10.6,c-8],[-a/2-9,h-l/2-.6,c-10.6,c-8],[-a/2-8,-a/2-1.6,c,r.width/2+3],[a/2+1.6,a/2+8,c,r.width/2+3],[-a/2,a/2,r.width/2+2,r.width/2+4.2]],1.7)}function $2(s,e,t,n,i,r){const o=Yt(27),a=r.length,c=-r.width/2,l=new tt(new dn(a+170,190),new Dn({color:10915704}));l.rotation.x=-Math.PI/2,l.position.y=-.06;const h=new tt(new dn(a+90,6.4),new Dn({color:5858156}));h.rotation.x=-Math.PI/2,h.position.set(0,.012,c-13.4),h.receiveShadow=!0,s.add(l,h);for(const v of[c-10.1,c-16.7])e.box(0,.07,v,a+90,.14,.26,14996405);for(let v=-a/2-26;v<a/2+28;v+=2.8)e.box(v,.022,c-13.4,1.3,.012,.13,16180926);for(let v=0;v<7;v++)e.box(a*.02+v*.62,.022,c-13.4,.36,.012,5.6,16180926);nu(e,n,-a*.2,c-4.9,Math.min(9,a*.3),3,.62,"street"),iu(e,a*.02,c-4.6,4,2),su(e,t,n,-a*.44,c-7.6);const u=[],d=c-2.35,f=a/2+3,m=2.3;for(let v=-f;v<f;v+=.34)u.push(v,.25,d,Math.min(f,v+2.05),m,d,v,m,d,Math.min(f,v+2.05),.25,d);const g=new pt;g.setAttribute("position",new Ve(u,3)),s.add(new Za(g,new $a({color:14673634,transparent:!0,opacity:.28})));for(let v=-f;v<=f+.1;v+=f/6)e.add(Ue([I(v,0,d),I(v,m+.12,d)],.045,7),{color:3108452});e.add(Ue([I(-f,m,d),I(f,m,d)],.038,7),{color:3108452});let x=-a/2-17,p=0;for(;x<a/2+17;){const v=4.6+o()*2.4;uh(e,t,x+v/2,c-19.4-o()*.7,v,2+Math.floor(o()*2.4),p,p%3===1),x+=v+.12,p++}for(let v=0;v<9;v++)uh(e,t,(v-4)*(a/9+5),c-30,6,4+v%3,v+2,!1);const _=[-a*.52,-a*.17,a*.18,a*.53];_.forEach((v,y)=>{e.add(Ue([I(v,0,c-17.3),I(v,7.4,c-17.3)],[.15,.1],8),{color:7162422}),e.box(v,6.9,c-17.3,1.7,.12,.12,7162422);const T=_[y+1];if(T!==void 0)for(const w of[-.7,0,.7])e.add(Ue(Array.from({length:9},(E,R)=>I(Y.lerp(v,T,R/8)+w,7-Math.sin(R/8*Math.PI)*.75,c-17.3)),.014,4),{color:2829104})});for(const v of[a*.09,a*.33,a*.55,-a*.48,-a*.62])i.push({x:v,z:c-8.2,scale:.98+o()*.2,warm:o()>.35,kind:Math.floor(o()*2)}),e.add(Dt([{y:0,rx:.72,rz:.72},{y:.34,rx:.76,rz:.76}],8),{color:12086606,at:_e(v,0,c-8.2)});for(const v of[-a*.4,a*.21,a*.46])tu(e,t,v,c-9.2);for(const v of[a*.15,a*.4])Gp(e,v,c-5.2),n.push({x:v-.5,y:.38,z:c-5.15,seated:!0,energy:.85},{x:v+.35,y:.38,z:c-5.15,seated:!0});Xi(e,a*.27,c-4.4,.12,15231278),Xi(e,a*.31,c-4.7,.2,3831984),Xi(e,-a*.45,c-4.5,-.15,14264110),Hp(s,"motorbike",a*.24,c-9,1.2),eu(s,[[a*.05,a*.5,c-3.6,c-2.8],[-a*.5,-a*.4,c-3.6,c-2.8]],1.6)}function lf(s,e,t,n,i){const r=Yt(i*17+3),o=(r()-.5)*1.3,a=Array.from({length:7},(l,h)=>I(e+o*(h/6)**2,h*.82*n,t));s.add(Ue(a,[.24,.17,.15,.14,.13,.12,.1],8),{color:(l,h)=>h.set(Math.floor(l.y*3.6)%2?11041618:9397314)});const c=a[6];for(let l=0;l<11;l++){const h=l*.571+r()*.2,u=(1.9+r()*.5)*n,d=Math.cos(h),f=Math.sin(h),m=[0,.35,.7,1].map(g=>I(c.x+d*u*g,c.y+.55*Math.sin(g*2.1)*n-g*g*1*n,c.z+f*u*g));s.add(Ue(m,[.07,.3,.26,.02],6,.16),{color:(g,x)=>x.set(l%2?5216854:7975766).multiplyScalar(.75+.25*Y.smoothstep(g.y,c.y-.8,c.y+.5))})}for(let l=0;l<3;l++)s.ball(c.x+Math.cos(l*2.1)*.16,c.y-.12,c.z+Math.sin(l*2.1)*.16,.12,.13,.12,8015148)}function Z2(s,e,t,n,i){const r=Yt(52),o=i.length,a=-i.width/2,c=new ti({uniforms:{time:ft.uTime,dusk:ft.uDusk},vertexShader:`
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
      }`}),l=new tt(new dn(o+190,200),c);l.rotation.x=-Math.PI/2,l.position.set(0,-.9,0),s.add(l);const h=a-15;e.box(0,-.45,h+.1,o+40,.9,.4,10122832);for(let m=-o/2-19;m<o/2+20;m+=2.6)e.add(Ue([I(m,-.9,h+.2),I(m,1.05,h+.2)],.075,7),{color:15984328}),e.ball(m,1.1,h+.2,.11,.09,.11,3116968);for(const m of[.55,.92])e.add(Ue([I(-o/2-19,m,h+.2),I(o/2+19,m,h+.2)],.035,6),{color:15984328});nu(e,n,-o*.18,a-6.6,Math.min(10,o*.32),3,.62,"waterfront"),iu(e,o*.02,a-5,4,1),su(e,t,n,o*.5,a-6.4);for(const m of[o*.13,o*.27,o*.41]){const g=[14833483,3116968,15906365][Math.round(m*3)%3];e.add(Ue([I(m,0,a-7.4),I(m,2.6,a-7.4)],.035,6),{color:Gn});for(let x=0;x<10;x++){const p=x*Math.PI/5,_=new gs(1.35,.55,2,1,!1,p,Math.PI/5);e.add(_,{color:x%2?Gn:g,at:_e(m,2.55,a-7.4)}),e.add(_,{color:x%2?Gn:g,at:_e(m,2.545,a-7.4,1,.98,1)})}for(const x of[-1,1])e.box(m+x*.78,.34,a-7.1,.55,.07,1.25,g),e.box(m+x*.78,.62,a-7.75,.55,.07,.72,g,0,.95),n.push({x:m+x*.78,y:.3,z:a-7.25,seated:!0})}for(let m=-o/2-7,g=0;m<o/2+9;m+=5.6,g++)Math.abs(m+o*.16)>o*.21+1&&lf(e,m+r(),a-10.5-r()*2,.95+r()*.3,g);for(const m of[-1,1])for(let g=0;g<3;g++)lf(e,m*(o/2+8+r()*2),a+2+g*i.width*.36,1+r()*.25,g+20+m);for(const m of[-o*.42,o*.05,o*.47])tu(e,t,m,a-4.2);Xi(e,o*.2,a-4.3,.2,2920355);for(const[m,g]of[-o*.44,-o*.05,o*.17,o*.46].entries()){const x=h-9-m%2*9-r()*3,p=[14833483,16773327,3116968,15906365][m];e.add(Dt([{y:0,rx:.95,rz:.28},{y:.28,rx:1.5,rz:.5},{y:.55,rx:1.75,rz:.58}],16),{color:p,at:_e(g,-1,x,1.3)}),e.box(g,-.22,x,3.6,.1,1,12157776),e.add(Ue([I(g,-.3,x),I(g,5,x)],.05,6),{color:9067834});const _=new pt;_.setAttribute("position",new Ve([.12,.35,0,.12,4.9,0,2.2,.45,.35,-.12,.45,0,-1.6,.45,.25,-.12,4.1,0],3)),_.setAttribute("normal",new Ve(Array(6).fill([0,.2,1]).flat(),3)),e.add(_,{color:m%2?16766362:16775920,at:_e(g,0,x)});const v=_.clone();v.setIndex([0,2,1,3,5,4]),e.add(v,{color:m%2?16766362:16775920,at:_e(g,0,x)})}const u=o*.33,d=h-26;e.add(new Nt(1,12,8),{color:9078135,at:_e(u,-1.2,d,5,1.6,3.4)});for(let m=0;m<8;m++)e.add(Dt([{y:m*.95,rx:1.15-m*.07,rz:1.15-m*.07},{y:(m+1)*.95,rx:1.08-m*.07,rz:1.08-m*.07}],16),{color:m%2?14176319:Gn,at:_e(u,.1,d)});e.add(new xn(.95,.95,.14,16),{color:ei,at:_e(u,7.8,d)}),t.add(new xn(.42,.42,.8,10),{color:16767114,at:_e(u,8.25,d)}),e.add(new gs(.72,.7,14),{color:14176319,at:_e(u,9,d)});for(let m=0;m<6;m++)e.add(new Nt(1,18,10),{color:[7176096,8753322,6256022][m%3],at:_e((m-2.5)*24,-2,-i.width/2-88-r()*8,20,7+r()*6,8)});const f=new tt(new ec(4.2,48),new Ft({color:16766623,fog:!1,toneMapped:!1,transparent:!0,depthWrite:!1}));return f.position.set(11,8.5,h-74),f.renderOrder=-5,s.add(f),eu(s,[[-o/2,o/2,a-3.4,a-2.8]],1.2),f}function J2(s,e,t,n){const i=new qn,r=new qn,o=[],a=[],c=[],l=[],h=-e.width/2,u=e.length;let d;t==="park"?Y2(s,i,r,o,c,e):t==="street"?$2(s,i,r,o,c,e):d=Z2(s,i,r,o,e),Bs(i,a,-u*.34,h-2.75,4,0,1),Bs(i,a,u*.2,h-2.85,3,0,2),u>30&&Bs(i,a,-u*.04,h-2.8,3,0,5);for(const _ of[-1,1])Bs(i,a,_*(u/2+3.4),h+e.width*.16,n?4:3,-_*Math.PI/2,3+_),Bs(i,a,_*(u/2+3.9),h+e.width*.3,3,-_*Math.PI/2,8+_),u>30&&Bs(i,a,_*(u/2+3.6),h+e.width*.78,4,-_*Math.PI/2,12+_);const f=Yt(19);for(const _ of[-1,1])l.push({x:(t==="park"?-u*.17:-u*.19)+_*1.4,y:2.5,z:h-(t==="street"?6.9:t==="park"?11.3:8.6),color:_<0?V2:W2,size:.85});nf(s,n?o:o.filter((_,v)=>v%5!==0),!1),nf(s,a,n,!1),e2(s,l),of(s,c),t==="street"&&j2(s,e,t,u*.26,h-2.75);for(const _ of[-u*.42,u*.37])q2(i,r,_,h-3.98);k2(s,u*.06,h-3.3),N2(s,-u*.06,h-3.1),s.add(i.mesh(Xn({vertexColors:!0})));const m=new Ft({vertexColors:!0});r.build().index.count&&s.add(r.mesh(m,!1));const g=new At,x=[];for(let _=-u/2-14;_<u/2+16;_+=4.4)x.push({x:_+f()*1.5,z:e.width/2+17+f()*4,scale:1.2+f()*.5,warm:f()>.7});of(g,x),g.visible=!1,s.add(g);const p=new G2(e,t,n);return s.add(p.group),{nearSide:g,life:p,setDusk(_){m.color.setScalar(Y.lerp(.62,1.25,_)),d&&(d.material.opacity=1-Y.smoothstep(_,.26,.78),d.visible=d.material.opacity>.01)}}}const Q2=32e3,hf=["breeze","engine","chatter","waves","rain","crickets"],eb=["pass","shot","whistle","goal","save","thru","chip","bicycle","cheer","ooh","bird","bell"];class tb{constructor(){D(this,"ctx");D(this,"master");D(this,"musicLevel");D(this,"duck");D(this,"muted",!1);D(this,"musicOn",!0);D(this,"sounds",new Map);D(this,"beds",new Map);D(this,"loading",new Map);D(this,"worker");D(this,"birdIn",3);D(this,"cheeredAt",-9);D(this,"wasLobby",!0);D(this,"samples",{});D(this,"onVisibility",()=>{var e,t;document.hidden?(e=this.ctx)==null||e.suspend().catch(()=>{}):(t=this.ctx)==null||t.resume().catch(()=>{})})}async unlock(){const e=window.AudioContext??window.webkitAudioContext;if(e)try{this.ctx||this.start(new e),this.ctx.state==="suspended"&&!document.hidden&&await this.ctx.resume()}catch{}}start(e){this.ctx=e,this.master=e.createGain(),this.master.gain.value=this.muted?0:.8;const t=e.createDynamicsCompressor();t.threshold.value=-10,t.ratio.value=8,this.master.connect(t).connect(e.destination),this.musicLevel=e.createGain(),this.musicLevel.gain.value=0,this.duck=e.createGain(),this.duck.connect(this.musicLevel).connect(this.master),document.addEventListener("visibilitychange",this.onVisibility),this.samples.music&&this.load(this.samples.music).then(n=>this.startMusic(n)).catch(()=>this.request(["song"])),this.request([...eb,...this.samples.music?[]:["song"],...hf])}request(e){const t=this.ctx;this.worker||(this.worker=new Worker(new URL(""+new URL("soundWorker-BHQXmeux.js",import.meta.url).href,import.meta.url),{type:"module"}),this.worker.onmessage=n=>{if(!t||t.state==="closed")return;const{name:i,channels:r}=n.data,o=t.createBuffer(r.length,r[0].length,Q2);r.forEach((a,c)=>o.copyToChannel(a,c)),i==="song"?this.startMusic(o):(this.sounds.set(i,o),hf.includes(i)&&this.startBed(i,o))}),this.worker.postMessage(e)}startMusic(e){const t=this.ctx;if(t.state==="closed")return;const n=t.createBufferSource();n.buffer=e,n.loop=!0,n.connect(this.duck),n.start()}startBed(e,t){const n=this.ctx,i=n.createBufferSource(),r=n.createGain();i.buffer=t,i.loop=!0,r.gain.value=0;const o=e==="engine"&&n.createStereoPanner?n.createStereoPanner():void 0;o?i.connect(o).connect(r):i.connect(r),r.connect(this.master),i.start(),this.beds.set(e,{source:i,gain:r,pan:o})}setMuted(e){this.muted=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(e?0:.8,this.ctx.currentTime,.02)}setMusic(e){this.musicOn=e}whistle(){this.hit("whistle",.5)}play(e){if(!this.ready())return;const t=this.samples[e];t?this.load(t).then(n=>{this.ready()&&this.emit(n,.8)}).catch(()=>this.cue(e)):this.cue(e)}cue(e){this.hit(e,e==="pass"?.6:.85,.94+Math.random()*.12);const t=this.ctx.currentTime;e==="goal"||e==="bicycle"?this.crowd("cheer",e==="goal"?.75:.5,e==="goal"?.12:.25):(e==="save"||e==="shot"&&t-this.cheeredAt>3)&&this.crowd("ooh",.34,e==="save"?.05:.3)}crowd(e,t,n){this.cheeredAt=this.ctx.currentTime,this.hit(e,t,.95+Math.random()*.1,n),this.duck.gain.cancelScheduledValues(this.cheeredAt),this.duck.gain.setTargetAtTime(.45,this.cheeredAt,.08),this.duck.gain.setTargetAtTime(1,this.cheeredAt+(e==="cheer"?2.2:.7),.5)}ready(){return!!(this.ctx&&this.master&&this.ctx.state==="running"&&!this.muted)}hit(e,t,n=1,i=0,r=0){const o=this.sounds.get(e);o&&this.ready()&&this.emit(o,t,n,i,r)}emit(e,t,n=1,i=0,r=0){const o=this.ctx,a=o.createBufferSource(),c=o.createGain();if(a.buffer=e,a.playbackRate.value=n,c.gain.value=t,r&&o.createStereoPanner){const l=o.createStereoPanner();l.pan.value=r,a.connect(l).connect(c)}else a.connect(c);c.connect(this.master),a.start(o.currentTime+i)}load(e){const t=this.loading.get(e)??fetch(e).then(n=>{if(!n.ok)throw new Error("Audio asset unavailable");return n.arrayBuffer()}).then(n=>this.ctx.decodeAudioData(n));return this.loading.set(e,t),t}update(e,t){var h,u;const n=this.ctx;if(!n||!this.ready())return;const i=n.currentTime,r=1-t.rain,o=1-t.dusk,a=t.replay?.45:1,c={breeze:(t.venue==="street"?.18:.4)*a,waves:t.venue==="waterfront"?.42*a:0,rain:.6*t.rain,crickets:t.venue==="park"?.3*t.dusk*r*a:0,chatter:(t.lobby?.14:.2+.34*Math.min(1,t.excitement))*(1-.5*t.rain)*a,engine:.42*(((h=t.traffic)==null?void 0:h.level)??0)*a};for(const[d,f]of this.beds)f.gain.gain.setTargetAtTime(c[d],i,d==="engine"?.1:.4);const l=this.beds.get("engine");l&&t.traffic&&((u=l.pan)==null||u.pan.setTargetAtTime(t.traffic.pan,i,.08),l.source.playbackRate.setTargetAtTime(t.traffic.pitch,i,.12)),this.musicLevel.gain.setTargetAtTime(this.musicOn?t.lobby?.42:t.replay?.2:.17:0,i,.5),this.wasLobby&&!t.lobby&&this.hit("bell",.4),this.wasLobby=t.lobby,this.birdIn-=e,this.birdIn<0&&(this.birdIn=3+Math.random()*7,o>.6&&r>.6&&!t.replay&&this.hit("bird",.14+Math.random()*.12,.8+Math.random()*.45,0,Math.random()*1.6-.8))}dispose(){var e;(e=this.worker)==null||e.terminate(),document.removeEventListener("visibilitychange",this.onVisibility),this.ctx&&this.ctx.close().catch(()=>{})}}const Sa=["steady","wide","auto","close"];class nb{constructor(){D(this,"lens",new hn(40,1,.1,250));D(this,"mode","steady");D(this,"centre",new le);D(this,"drift",new le);D(this,"lastBall",new le);D(this,"anchor",new P);D(this,"offset",new P);D(this,"look",new P);D(this,"previousAnchor",new P);D(this,"composition",new le);D(this,"flight",0);D(this,"initialized",!1);D(this,"action",0);D(this,"aerial",0);D(this,"time",0);D(this,"focus",new P)}resize(e,t){this.lens.aspect=e/Math.max(1,t),this.lens.fov=this.lens.aspect<1?44:36,this.lens.updateProjectionMatrix()}reset(){this.initialized=!1,this.action=0,this.aerial=0,this.flight=0,this.composition.set(0,0)}accent(){this.action=1}photograph(e,t){this.time+=t;const n=Ot[e.format].count,i=this.lens.aspect<.85,r=(n>5?Math.ceil(n/2):n)*1.12+.8,o=Math.tan(Y.degToRad(this.lens.fov/2)),a=o*this.lens.aspect,c=Math.max(i?6:5.6,r/(a*(i?1.75:.88))),l=i?0:a*c*.42,h=Math.sin(this.time*.22)*.09,u=i?o*c*.5:0;this.focus.set(-l,1.12-u,1.6),this.lens.position.set(-l+Math.sin(h)*c,1.75-u*.35,1.6+Math.cos(h)*c),this.lens.lookAt(this.focus),this.initialized=!1}updateReplay(e,t){const{ball:n}=e,i=Ot[e.format],r=t.team===0?1:-1,o=this.lens.aspect<.85,a=r*i.length*.5,c=Y.smoothstep(t.progress,.15,.9),l=o?1.35:1;this.initialized=!1;const h=Math.max(.75,n.y*.72);if(t.angle==="tv")this.lens.position.set(n.x*.72+r*2,7.2*l,Math.max(n.z+11,i.width*.5+3)*l),this.focus.set(n.x+r*1.4,.6,n.z*.7);else if(t.angle==="goal")this.lens.position.set(a+r*2.75,1.75,Y.clamp(-n.z*.25,-2.4,2.4)),this.focus.set(Y.lerp(a-r*4.5,n.x,.35),h+.35,n.z*.6);else if(t.angle==="ball"){const u=a-n.x,d=-n.z,f=Math.max(2.5,Math.hypot(u,d)),m=5.4*l,g=Math.abs(u)<.6?r:u/f;this.lens.position.set(n.x-g*m,Math.max(1.5,n.y+1.25),n.z-d/f*m+1.5),this.focus.set(n.x+g*2.2,h+.25,n.z+d/f*2.2)}else if(t.angle==="free"){const{yaw:u,pitch:d,zoom:f}=t.orbit;this.focus.set(n.x,h+.2,n.z),this.lens.position.set(n.x+Math.sin(u)*Math.cos(d)*f,Math.max(.4,h+Math.sin(d)*f),n.z+Math.cos(u)*Math.cos(d)*f)}else{const u=9.2*l,d=Y.lerp(-.52,.69,c)*r,f=Y.smoothstep(t.progress,.53,.96)*.32,m=Y.lerp(n.x,a,f),g=Y.lerp(n.z,0,f);this.lens.position.set(m+u*d,3.25+c*.9,g+u),this.focus.set(m,Math.max(.88,n.y*.72),g)}this.focus.y-=this.lens.position.distanceTo(this.focus)*.075,this.lens.lookAt(this.focus)}hold(e,t){const{ball:n}=e,i=Ot[e.format],r=this.mode==="wide",o=this.lens.aspect<.85,a=Math.tan(Y.degToRad(this.lens.fov/2)),c=a*this.lens.aspect,l=r?Math.min((i.length/2+1.5)/c+i.width*.36,o?36:64):i.zoom*(o?1.85:1.42),h=r?.68:.56,u=Math.sqrt(1-h*h),d=Math.asin(h),f=Y.degToRad(this.lens.fov/2),m=l*(u-h/Math.tan(d+f)),g=l*(h/Math.tan(Math.max(.05,d-f))-u),x=E=>c*(l-(E-this.centre.y)*u),p=!this.initialized||Math.hypot(n.x-this.lastBall.x,n.z-this.lastBall.y)>3;this.lastBall.set(n.x,n.z);const _=(E,R,b,M,C,U,N)=>{const B=R+_t(b*.1,-1.4,1.4),W=Math.min(U,(U+N)/2),V=Math.max(N,(U+N)/2);if(p)this.centre[E]=_t(B,W,V),this.drift[E]=0;else{const H=_t(_t(this.centre[E],B-M[1],B+M[0]),W,V),ie=2/(r?.8:.55),he=ie*t,pe=1/(1+he+.48*he*he+.235*he*he*he),ve=this.centre[E]-H,Be=(this.drift[E]+ie*ve)*t;this.drift[E]=(this.drift[E]-ie*Be)*pe,this.centre[E]=H+(ve+Be)*pe}const Z=_t(this.centre[E],R-C[1],R+C[0]);Z!==this.centre[E]&&(this.centre[E]=Z,this.drift[E]=b)},v=i.width/2+1;_("y",n.z,n.vz,[g*.4,m*.45],[g*.8,m*.84],-v+g*.75,v-m*.88);const y=x(n.z)*.86,T=x(this.centre.y),w=i.length/2+1.5-T*.92;_("x",n.x,n.vx,[T*.38,T*.38],[y,y],-w,w),this.initialized=!0,this.focus.set(this.centre.x,.9,this.centre.y),this.lens.position.set(this.centre.x,.9+l*h,this.centre.y+l*u),this.lens.lookAt(this.focus)}setMode(e){e!==this.mode&&(this.mode=e,this.reset())}update(e,t,n,i,r=!1){if(r)return this.photograph(e,n);if(this.mode==="steady"||this.mode==="wide")return this.hold(e,n);const o=Ot[e.format],{ball:a}=e,c=e.players[t],l=this.lens.aspect<.85;this.time+=n,this.action=Math.max(0,this.action-n*1.5);const h=e.players.find(Z=>Z.move==="bicycle"&&Math.hypot(Z.x-a.x,Z.z-a.z)<3),u=!!h;this.aerial=Y.damp(this.aerial,u?1:0,u?19:5,n);const d=Math.hypot(a.vx,a.vz),f=a.owner===null&&!r,m=f?Y.smoothstep(d,4,19):0;this.flight=Y.damp(this.flight,m,f?12:5,n);const g=this.mode==="close"?1:.67+this.action*.33,x=o.zoom*(l?1.2:1.11),p=Y.lerp(x,(l?11:10.1)+.13*(o.zoom-13),g),_=Y.lerp(p+this.flight*(l?1.3:1),l?8:6.7,this.aerial),v=a.owner===null?void 0:e.players[a.owner],y=u?h:v??c,T=(u?.45:f?.069:.15)*(1-this.flight*.65),w=Y.lerp(.09,.16,this.flight)*(1-this.aerial),E=l?1.02:2.3,R=l?1.42:2.4,b=_t((((y==null?void 0:y.x)??a.x)-a.x)*T+a.vx*w,-E,E),M=_t((((y==null?void 0:y.z)??a.z)-a.z)*T+a.vz*w,-R,R);this.composition.x=Y.damp(this.composition.x,b,f?13:7,n),this.composition.y=Y.damp(this.composition.y,M,f?13:7,n);const C=a.x+this.composition.x,U=a.z+this.composition.y,N=Y.lerp(1.72,Math.max(1.32,a.y*.8),Math.max(g,this.flight*.44)),B=1-Math.exp(-n*((l?14:9)+this.flight*3));if(this.look.set(r&&!l?C-2.7:C,r?1.2:N,U),r)this.offset.set(-_*.53,_*.4,_*.95);else{const Z=Y.lerp(.51-.12*g,.17,this.aerial);this.offset.set(this.mode==="close"?-_*.1*(1-this.aerial):0,_*Z,_)}this.initialized||(this.anchor.copy(this.look),this.lens.position.copy(this.anchor).add(this.offset),this.initialized=!0),this.previousAnchor.copy(this.anchor);const W=this.anchor.distanceTo(this.look),V=l&&W>1.8?1-1.8/W:0;this.anchor.lerp(this.look,Math.max(B,V)),this.lens.position.add(this.previousAnchor.subVectors(this.anchor,this.previousAnchor)),this.offset.add(this.anchor),this.lens.position.lerp(this.offset,1-Math.exp(-n*(u?21:8))),this.look.copy(this.anchor),this.look.x+=Math.sin(this.time*57)*i*.23,this.look.y+=Math.cos(this.time*74)*i*.22,this.lens.lookAt(this.look),this.focus.copy(this.look)}}const Wp=[{jersey:1806248,shorts:2833756,trim:12579042},{jersey:16015404,shorts:8010548,trim:16765594}],ib=15906354,Or={jersey:16117211,ink:2303272},Hs=1024,uf=512,Gs="#1b1a26",df=new Map,di=s=>`#${s.getHexString()}`;function sb(s){const e=JSON.stringify(s),t=df.get(e);if(t)return t;const n=document.createElement("canvas");n.width=Hs,n.height=uf;const i=n.getContext("2d"),r=new re(s.skin),o=r.clone().multiplyScalar(.8).lerp(new re(11555388),.1),a=r.clone().lerp(new re(15753294),.42),c=new re(s.hair).multiplyScalar(.72);i.fillStyle=di(r),i.fillRect(0,0,Hs,uf),i.fillStyle=di(o),i.beginPath(),i.moveTo(0,0),i.lineTo(Hs,0),i.lineTo(Hs,196),i.quadraticCurveTo(700,186,640,164),i.quadraticCurveTo(512,146,384,164),i.quadraticCurveTo(324,186,0,196),i.fill(),i.fillRect(0,398,Hs,114),i.lineCap=i.lineJoin="round";const l=Hs/2,h=256;for(const m of[-1,1]){const g=l+m*62;if(i.save(),i.translate(g,h),i.scale(m,1),s.mood==="cheer")i.strokeStyle=Gs,i.lineWidth=9,i.beginPath(),i.moveTo(-25,10),i.quadraticCurveTo(2,-26,29,8),i.stroke();else{const v=-34*(s.mood==="smirk"||s.mood==="calm"?.86:1);(()=>{i.beginPath(),i.moveTo(-23,4),i.quadraticCurveTo(-20,v,4,v),i.quadraticCurveTo(28,v+2,29,2),i.quadraticCurveTo(24,30,2,31),i.quadraticCurveTo(-19,30,-23,4)})(),i.fillStyle="#fffaf2",i.fill(),i.save(),i.clip();const T=new re(s.iris),w=i.createLinearGradient(0,-28,0,30);w.addColorStop(0,di(T.clone().multiplyScalar(.42))),w.addColorStop(1,di(T.clone().lerp(new re(16769184),.28))),i.fillStyle=w,i.beginPath(),i.ellipse(0,0,18.5,27,0,0,6.3),i.fill(),i.fillStyle="#14131c",i.beginPath(),i.ellipse(0,-1,9.5,15,0,0,6.3),i.fill(),i.fillStyle="rgba(30,28,50,.34)",i.fillRect(-40,-44,90,24),i.restore(),i.fillStyle="#fff",i.beginPath(),i.ellipse(m*-7,-11,6.6,8.4,0,0,6.3),i.fill(),i.beginPath(),i.ellipse(m*7,12,3.2,4,0,0,6.3),i.fill(),i.fillStyle=Gs,i.beginPath(),i.moveTo(-26,2),i.quadraticCurveTo(-21,v-8,5,v-8),i.quadraticCurveTo(31,v-5,36,s.lashes?-13:0),i.quadraticCurveTo(26,v+9,4,v+3),i.quadraticCurveTo(-16,v+4,-26,2),i.fill(),i.strokeStyle=Gs,s.lashes&&(i.lineWidth=5,i.beginPath(),i.moveTo(27,-14),i.lineTo(41,-23),i.moveTo(30,-4),i.lineTo(43,-9),i.stroke()),i.lineWidth=3.2,i.beginPath(),i.moveTo(-8,33),i.quadraticCurveTo(8,35,20,25),i.stroke()}const p=s.mood==="fierce"?.32:s.mood==="smirk"&&m>0?-.26:s.mood==="cheer"?-.16:0;i.translate(3,s.mood==="fierce"?-47:s.mood==="smirk"&&m>0?-62:-55),i.rotate(-p),i.fillStyle=di(c),i.beginPath(),i.moveTo(-29,5),i.quadraticCurveTo(-4,-12,34,1),i.quadraticCurveTo(0,1,-27,12+(s.lashes?-4:0)),i.fill(),i.restore(),i.strokeStyle=di(a),i.lineWidth=5;for(let _=0;_<3;_++){const v=l+m*(98+_*11);i.beginPath(),i.moveTo(v+3,302),i.lineTo(v-4,315),i.stroke()}if(s.freckles){i.fillStyle=di(o);for(const[_,v]of[[50,303],[64,311],[77,300],[60,322],[88,318]])i.beginPath(),i.arc(l+m*_,v,3.7,0,6.3),i.fill()}}i.fillStyle=di(o),i.beginPath(),i.moveTo(l-3,292),i.quadraticCurveTo(l+15,303,l+2,309),i.quadraticCurveTo(l-9,309,l-3,292),i.fill(),i.strokeStyle=Gs,i.lineWidth=3.4;const u=343,d=()=>{i.strokeStyle=Gs,i.lineWidth=5.5,i.stroke()};if(s.mood==="grin"||s.mood==="cheer"){const m=s.mood==="cheer"?42:35,g=s.mood==="cheer"?42:32,x=()=>{i.beginPath(),i.moveTo(l-m,u-9),i.quadraticCurveTo(l,u+4,l+m,u-9),i.quadraticCurveTo(l+m*.62,u+g,l,u+g),i.quadraticCurveTo(l-m*.62,u+g,l-m,u-9),i.closePath()};x(),i.fillStyle="#74222f",i.fill(),i.save(),i.clip(),i.fillStyle="#fffaf2",i.fillRect(l-60,u-16,120,21),i.fillStyle="#f0705f",i.beginPath(),i.ellipse(l+3,u+g+2,23,15,0,0,6.3),i.fill(),i.restore(),x(),d()}else s.mood==="smirk"?(i.beginPath(),i.moveTo(l-23,u+3),i.quadraticCurveTo(l+10,u+12,l+32,u-10),d(),i.beginPath(),i.moveTo(l+28,u-15),i.lineTo(l+37,u-7),d()):s.mood==="fierce"?(i.beginPath(),i.moveTo(l-25,u+2),i.lineTo(l+25,u-3),i.lineTo(l+22,u+15),i.lineTo(l-21,u+17),i.closePath(),i.fillStyle="#fffaf2",i.fill(),d(),i.lineWidth=2.6,i.beginPath(),i.moveTo(l-22,u+9),i.lineTo(l+22,u+6),i.moveTo(l-1,u),i.lineTo(l-1,u+16),i.stroke()):(i.beginPath(),i.moveTo(l-22,u-2),i.quadraticCurveTo(l,u+13,l+22,u-2),d());i.fillStyle=di(o),i.beginPath(),i.ellipse(l,u+(s.mood==="cheer"?54:s.mood==="grin"?44:29),12,3.4,0,0,6.3),i.fill(),s.plaster&&(i.save(),i.translate(l+92,304),i.rotate(-.35),i.fillStyle="#f9dfae",i.strokeStyle=Gs,i.lineWidth=3.5,i.beginPath(),i.roundRect(-31,-11,62,22,10),i.fill(),i.stroke(),i.fillStyle="#e6b67d",i.fillRect(-11,-9,22,18),i.restore());const f=new Ai(n);return f.colorSpace=Tt,f.anisotropy=8,df.set(e,f),f}const wa=12755821,ff=2833763,dh=4945059,Xp=8225163,qp=7568200,rb=8009027,ob=2895160,pf=8013094,mf=4160076,ab=3896488,gf=11036970,Jc=4861738,cb=[{name:"Bo",mood:"fierce",stance:"crossed",iris:Jc,skin:12615768,hair:1841958,style:"crop",shorts:ob,trim:16774105,shoe:15291180,height:1.05,build:1.22,tee:"plain",extras:["kneepads","plaster"]},{name:"Na",mood:"grin",stance:"hips",iris:pf,skin:16172956,hair:7025443,style:"ponytail",shorts:ff,trim:16765514,shoe:16020314,height:.95,build:.92,tee:"ringer",extras:["wristband","oddsocks"],lashes:!0},{name:"Tí",mood:"cheer",stance:"fist",iris:Jc,skin:14457964,hair:1645094,style:"spikes",shorts:wa,trim:16774105,shoe:4101072,height:.9,build:.96,tee:"plain",extras:["plaster","undershirt"]},{name:"Khoa",mood:"smirk",stance:"relaxed",iris:ab,skin:16372393,hair:3352110,style:"quiff",shorts:Xp,trim:16774105,shoe:16050898,height:1.08,build:.94,tee:"raglan",extras:["glasses","collar"]},{name:"My",mood:"grin",stance:"wave",iris:gf,skin:9855039,hair:2759204,style:"long",shorts:wa,trim:16230459,shoe:15910205,height:1.01,build:.93,tee:"plain",extras:["headband","wristband"],lashes:!0},{name:"Su",mood:"smirk",stance:"crossed",iris:mf,skin:16505270,hair:2237498,style:"bob",shorts:dh,trim:16774105,shoe:4630427,height:1.04,build:1,tee:"plain",extras:["kneepads","headband"],lashes:!0},{name:"Bin",mood:"cheer",stance:"wave",iris:mf,skin:16437414,hair:13656106,style:"curls",shorts:wa,trim:16769704,shoe:4101072,height:.92,build:1.12,tee:"ringer",extras:["freckles","oddsocks"]},{name:"Vy",mood:"fierce",stance:"hips",iris:pf,skin:15577731,hair:4204330,style:"braids",shorts:dh,trim:16765514,shoe:16050898,height:.93,build:.9,tee:"stripe",extras:["wristband"],lashes:!0},{name:"Long",mood:"smirk",stance:"relaxed",iris:Jc,skin:14393456,hair:1973803,style:"mop",shorts:ff,trim:16774105,shoe:15910205,height:1.07,build:1.02,tee:"plain",extras:["cap","jacket"]},{name:"Đạt",mood:"grin",stance:"fist",iris:gf,skin:8737850,hair:1579042,style:"bun",shorts:qp,trim:16774105,shoe:15291180,height:1.02,build:1.04,tee:"raglan",extras:["hood","wristband"]}],lb=[rb,wa,dh,qp,Xp];function ru(s,e){const t=cb[(s*5+e)%10];return e<5?t:{...t,shorts:lb[(e+s)%5],shoe:[15291180,16050898,4630427][e%3],extras:t.extras.filter(n=>n!=="kneepads"&&n!=="jacket")}}const fe={hips:0,chest:1,head:2,tail:3,legL:4,shinL:5,footL:6,armL:7,foreL:8,legR:9,shinR:10,footR:11,armR:12,foreR:13},It={hips:1.045,chest:.13,neck:.375,tailY:.3,tailZ:-.17,legX:.088,legY:-.035,knee:-.465,ankle:-.44,armX:.176,armY:.292,elbow:-.245},Ta={y:-.096,heel:-.115,toe:.245},Gr={cloth:1,boots:2,face:3},Ni=16774623,hb=2106412,us=new Nt(1,12,9),Ea=new Nt(1,8,6),ds={x:.212,y:.226,z:.208},Kp=.222;function ou(s,e){const t=s.getAttribute("position"),n=new P;for(let i=0;i<t.count;i++)e(n.fromBufferAttribute(t,i)),t.setXYZ(i,n.x,n.y,n.z);return s.computeVertexNormals(),s}function jp(s){const e=Math.max(0,-s.y);return s.x*=(1-.46*e**2.6)*(1+.045*Math.exp(-((s.y+.3)**2)*12)),s.z*=s.z>0?1-.08*e+.05*e*e:1-.34*e,s.set(s.x*ds.x,s.y*ds.y,s.z*ds.z)}const ub=ou(new Nt(1,30,22).rotateY(-Math.PI/2),jp);function db(s,e,t){const n=new re(e.skin),i=n.clone().lerp(new re(14838357),.3);s.add(ub,{skin:fe.head,data:[1,0],at:t,group:Gr.face});const r=(o,a,c,l,h,u,d,f=0,m=0)=>s.add(us,{color:o,skin:fe.head,data:[m,0],at:t.clone().multiply(_e(a,c,l,h,u,d,0,0,f))});r(n,0,-.052,.2,.013,.013,.016);for(const o of[-1,1])r(n,o*.203,-.03,-.012,.024,.046,.03,o*.18,1),r(i,o*.213,-.03,-.002,.013,.026,.02,o*.18)}function fb(s,e,t){const n=new re(e.hair),i=n.clone().lerp(new re(9414360),.1).multiplyScalar(1.12),r=n.clone().multiplyScalar(.66),o=t.elements[13],a=(c,l)=>{l.lerpColors(r,i,Y.smoothstep(c.y,o-.12,o+.27))};return{color:a,lock(c,l,h=.55,u=fe.head,d=.8){const f=c.length-1;s.add(Ue(c,c.map((m,g)=>g===f?.004:l*[.72,1,.86,.6][Math.min(3,Math.round(g/f*3))]),7,h),{color:a,at:t,skin:u,data:[d,0]})},shell(c,l,h=fe.head){const u=new Nt(1,28,18);s.add(ou(u,d=>{const f=d.z,m=c(f,Math.abs(d.x)),g=Y.smoothstep(d.y,m-.07,m+.07),x=Y.lerp(.84,1+l,g);jp(d).multiplyScalar(x)}),{color:a,at:t,skin:h,data:[.8,0]})},ball(c,l,h,u,d=u,f=u,m=fe.head){s.add(us,{color:a,skin:m,data:[.7,0],at:t.clone().multiply(_e(c,l,h,u,d,f))})}}}const Fr=(s,e,t=1)=>I(Math.sin(s)*Math.cos(e)*ds.x*t,Math.sin(e)*ds.y*t,Math.cos(s)*Math.cos(e)*ds.z*t),Yn=(s,e)=>t=>Y.lerp(e,s,Y.smoothstep(t,-.15,.5));function pb(s,e,t){const n=Yt(e.seed*97+31),i=fb(s,e,t),r=(c,l,h,u)=>[0,.36,.72,1].map(d=>c.clone().addScaledVector(l,h*d).addScaledVector(u,h*d*d)),o=(c,l=.178)=>{for(const[h,u,d,f]of c){const m=I(h,l-Math.abs(h)*.42,Math.sqrt(Math.max(.01,1-(h/ds.x)**2))*.15);i.lock(r(m,I(u,-.42,.74).normalize(),d,I(u*.35,-.62,-.42)),f,.5)}},a=(c,l,h,u,d=fe.head)=>s.add(us,{color:e.trim,skin:d,data:[.7,0],at:t.clone().multiply(_e(c,l,h,u,u*.62,u))});switch(e.style){case"spikes":{i.shell(Yn(.46,-.34),.06);const c=[[0,1.05,.27],[1,.95,.25],[-1,.95,.26],[2.1,.85,.25],[-2.1,.85,.24],[3.14,.7,.26],[1.45,.4,.21],[-1.45,.4,.22],[2.5,.2,.21],[-2.5,.2,.21]];for(const[l,h,u]of c){const d=Fr(l,h,.86),f=d.clone().normalize().add(I(.12,.7,-.2)).normalize();i.lock(r(d,f,u,I(Math.sin(l)*.3,.06,-.22)),.07,.8)}o([[-.105,-.5,.125,.05],[-.035,.35,.14,.054],[.045,.55,.125,.05],[.115,.7,.105,.044]]);break}case"curls":{i.shell(Yn(.4,-.42),.1);for(let c=0;c<44;c++){const l=-.22+1.7*(c/44),h=c*2.399;if(Math.cos(h)>.3&&l<.5)continue;const u=Fr(h,l,1.18),d=.062+n()*.024;i.ball(u.x,u.y+.014,u.z,d)}for(const[c,l]of[[-.1,.15],[-.03,.168],[.05,.16],[.115,.135]])i.ball(c,l,.182,.044);break}case"ponytail":{i.shell(Yn(.42,-.28),.055),o([[-.12,-.75,.15,.046],[-.055,-.3,.12,.05],[.02,.55,.15,.054],[.1,.85,.155,.046]]);for(const h of[-1,1])i.lock([I(h*.172,.06,.11),I(h*.206,-.03,.118),I(h*.196,-.13,.112),I(h*.168,-.205,.108)],.03,.6);const c=It.tailY-Kp,l=It.tailZ;a(0,c+.006,l-.02,.052),i.lock([I(0,c,l-.01),I(0,c+.09,l-.12),I(.01,c-.04,l-.245),I(.02,c-.23,l-.275),I(0,c-.4,l-.19)],.108,.78,fe.tail),i.lock([I(0,c,l-.01),I(-.05,c+.05,l-.11),I(-.075,c-.08,l-.2),I(-.05,c-.25,l-.2)],.062,.7,fe.tail);break}case"quiff":{i.shell((l,h)=>Yn(.46,-.2)(l)+.14*h,.045);const c=[[-.115,.235,.07],[-.055,.265,.078],[.005,.265,.08],[.065,.225,.07]];for(const[l,h,u]of c)i.lock(r(I(l,.15,.128),I(.34,.8,.42).normalize(),h,I(.72,-.42,-.55)),u,.6);for(const[l,h]of[[-.09,.02],[0,.03],[.09,0],[-.06,-.08],[.05,-.09]])i.lock(r(I(l,.185,h),I(.45,.55,-.55).normalize(),.17,I(.35,-.55,-.45)),.068,.6);break}case"bob":{i.shell(Yn(.44,-.62),.085);for(let c=0;c<9;c++){const l=Math.PI*(.38+1.24*c/8),h=Fr(l,.05,1.07);i.lock([I(h.x,.02,h.z),I(h.x*1.07,-.1,h.z*1.07),I(h.x*1.04,-.21,h.z*1.03),I(h.x*.8,-.275,h.z*.82)],.074,.55)}for(const c of[-1,1])i.lock([I(c*.165,.075,.115),I(c*.205,-.03,.128),I(c*.2,-.14,.125),I(c*.15,-.225,.13)],.046,.6);o([[-.125,-.25,.125,.05],[-.07,-.12,.138,.052],[-.012,0,.142,.052],[.048,.12,.138,.052],[.108,.25,.125,.05]]);break}case"long":{i.shell(Yn(.42,-.66),.08);for(let c=0;c<6;c++){const l=c/5-.5,h=l*.38,u=-.165-.055*(1-4*l*l);i.lock([I(h*.92,.06,u+.02),I(h*1.12,-.14,u-.035),I(h*1.26,-.38,u-.05),I(h*1.1+(n()-.5)*.05,-.62+Math.abs(l)*.12,u+.015)],.088,.6,fe.tail)}for(const c of[-1,1])i.lock([I(c*.16,.09,.112),I(c*.212,-.05,.105),I(c*.218,-.21,.07),I(c*.18,-.38,.08)],.048,.6);o([[-.04,-.95,.2,.052],[.03,.95,.2,.052],[-.1,-.8,.14,.04],[.1,.8,.14,.04]],.196);break}case"crop":{i.shell((c,l)=>Yn(.5,-.12)(c)+.1*l,.03);for(let c=0;c<3;c++)for(let l=0;l<4;l++)i.lock(r(I(-.105+l*.07,.192-Math.abs(l-1.5)*.02,.125-c*.085),I(0,.72,.6).normalize(),.085,I(.1,-.3,.5)),.052,.8);break}case"braids":{i.shell(Yn(.44,-.36),.06),o([[-.115,-.55,.13,.048],[-.05,-.2,.125,.052],[.02,.25,.13,.052],[.09,.6,.135,.048]]);for(const c of[-1,1]){for(let l=0;l<5;l++)i.ball(c*(.205+l*.012),-.06-l*.074,-.055+l%2*.022,.06-l*.004,.052,.056-l*.004,fe.tail);a(c*.262,-.425,-.04,.044,fe.tail),i.lock([I(c*.262,-.43,-.04),I(c*.275,-.475,-.04),I(c*.27,-.52,-.03),I(c*.245,-.56,-.02)],.046,.8,fe.tail)}break}case"mop":{i.shell(Yn(.5,-.46),.065);for(let c=0;c<9;c++){const l=Math.PI*(.36+1.28*c/8),h=Fr(l,.02,1.02);i.lock(r(h,I(h.x*1.6,-1,h.z*1.6).normalize(),.175,I(h.x*3.4,.3,h.z*3)),.062,.6)}for(const c of[-1,1])i.lock([I(c*.17,.06,.1),I(c*.205,-.02,.12),I(c*.215,-.09,.125),I(c*.235,-.13,.12)],.04,.6);o([[-.09,-.5,.13,.044],[-.02,.3,.14,.046],[.06,.6,.125,.044]],.16);break}case"bun":{i.shell((c,l)=>Yn(.46,-.05)(c)+.08*l,.035);for(let c=0;c<8;c++){const l=c*Math.PI/4,h=Fr(l,.8,1.02);i.lock([h,I(h.x*.75,.225,h.z*.75-.02),I(h.x*.35,.262,h.z*.35-.05),I(0,.275,-.06)],.052,.6)}a(0,.262,-.06,.06),i.ball(0,.325,-.065,.09,.082,.088),i.lock([I(.03,.34,-.1),I(.08,.42,-.12),I(.13,.44,-.11),I(.17,.42,-.1)],.032,.6),i.lock([I(-.03,.35,-.08),I(-.07,.42,-.09),I(-.12,.43,-.08),I(-.15,.4,-.06)],.028,.6)}}}function mb(s,e,t){const n=fe.head,i=o=>e.extras.includes(o),r=(...o)=>t.clone().multiply(_e(...o));if(i("headband")&&s.add(new rn(1,.085,7,32),{color:e.trim,skin:n,data:[.7,0],at:r(0,.1,-.004,.226,.222,.3,Math.PI/2-.14)}),i("glasses")){for(const a of[-1,1])s.add(new rn(.058,.0095,7,24),{color:2501178,skin:n,at:r(a*.076,-.002,.2,1,1,1,0,a*.32)}),s.add(Ue([I(a*.132,.006,.18),I(a*.202,.004,.085),I(a*.214,-.004,-.02)],.0085,5),{color:2501178,skin:n,at:t});s.add(Ue([I(-.02,.004,.217),I(0,.012,.221),I(.02,.004,.217)],.0085,5),{color:2501178,skin:n,at:t})}if(i("cap")){const o=new re(3100554),a=new re(16773327),c=t.clone().multiply(_e(0,.018,-.006,1,1,1,-.12,0,-.06)),l=(...h)=>c.clone().multiply(_e(...h));s.add(new Nt(1,24,10,0,Math.PI*2,0,Math.PI*.5),{color:(h,u)=>u.copy(Math.abs(h.x)<.01?a:o),skin:n,data:[1,0],at:l(0,.058,0,.244,.215,.244)}),s.add(new rn(1,.075,7,30),{color:2375021,skin:n,data:[.6,0],at:l(0,.062,0,.236,.236,.28,Math.PI/2)}),s.add(us,{color:15906365,skin:n,data:[1,0],at:l(0,.046,-.285,.155,.018,.125,.22)}),s.add(Ea,{color:15906365,skin:n,at:l(0,.273,0,.026,.014,.026)})}}function gb(s){const e=new qn,{hips:t,chest:n,neck:i}=It,r=_e(0,t,0),o=t+n,a=g=>s.extras.includes(g),c=(g,x)=>new re(g).multiplyScalar(x),l=s.build,h=.45+l*.55,u=(g,x)=>g.map(p=>({...p,rx:p.rx*x,rz:p.rz*x})),d=new re(s.skin),f=g=>[fe.hips,fe.chest,Y.smoothstep(g.y,t+0,t+.22)];if(e.add(Dt(u([{y:-.178,rx:.2,rz:.16},{y:-.175,rx:.232,rz:.188},{y:-.1,rx:.216,rz:.174},{y:0,rx:.188,rz:.146,z:.004},{y:.12,rx:.17,rz:.126,z:.004},{y:.24,rx:.176,rz:.124,z:.006},{y:.33,rx:.18,rz:.124,z:.004},{y:.395,rx:.172,rz:.114},{y:.44,rx:.144,rz:.096},{y:.47,rx:.098,rz:.078},{y:.484,rx:.07,rz:.066}],l),26),{at:r,skin:f,group:Gr.cloth,data:[1,0],uv:[0,.25,1,1]}),e.add(new rn(1,.17,7,22),{color:a("collar")?Ni:s.trim,skin:fe.chest,data:[.5,0],at:_e(0,t+.482,.004,.068*l,.064,.066,Math.PI/2)}),a("collar"))for(const g of[-1,1])e.add(Ue([I(g*.012,t+.44,.098),I(g*.05,t+.47,.078),I(g*.072,t+.492,.02)],[.03,.03,.016],6,.35),{color:Ni,skin:fe.chest,data:[.6,0]});if(a("hood")){e.add(Ue([I(-.12,t+.44,.055),I(-.125,t+.46,-.055),I(0,t+.43,-.15),I(.125,t+.46,-.055),I(.12,t+.44,.055)],[.03,.052,.072,.052,.03],8,.85),{color:14275524,skin:fe.chest,data:[.8,0]});for(const g of[-1,1])e.add(Ue([I(g*.042,t+.44,.094),I(g*.048,t+.37,.13),I(g*.044,t+.3,.136)],.007,5),{color:Ni,skin:fe.chest})}if(e.add(Dt([{y:.42,rx:.05,rz:.05},{y:.5,rx:.043,rz:.046,z:.003},{y:.58,rx:.045,rz:.048,z:.004}],12),{color:c(s.skin,.76),at:r,skin:g=>[fe.chest,fe.head,Y.smoothstep(g.y,t+.47,t+.55)]}),e.add(Dt(u([{y:-.165,rx:.13,rz:.112},{y:-.09,rx:.164,rz:.132},{y:.02,rx:.15,rz:.118}],l),20),{color:s.shorts,at:r,skin:fe.hips,data:[1,0]}),a("jacket")){const p=t-.04;e.add(Dt([{y:-.5,rx:.215,rz:.05,z:-.17},{y:-.28,rx:.225,rz:.07,z:-.155},{y:-.05,rx:.2,rz:.085,z:-.105}],16),{color:(_,v)=>v.set(Math.sin(_.x*44)>.5?14207140:16181968),at:r,skin:fe.hips,data:[1,0]}),e.add(new rn(1,.16,8,26),{color:16181968,skin:fe.hips,data:[.8,0],at:_e(0,p,.002,.2*l,.164*l,.24,Math.PI/2)}),e.add(us,{color:14207140,skin:fe.hips,data:[.8,0],at:_e(.02,p,.182*l,.044,.038,.03)});for(const _ of[-1,1])e.add(Ue([I(.02,p,.182*l),I(.02+_*.06,p-.12,.205*l),I(.02+_*.09,p-.28,.195*l)],[.028,.04,.034],7,.6),{color:16181968,skin:fe.hips,data:[.8,0]})}for(const g of[-1,1]){const[x,p,_,v,y]=g<0?[fe.legL,fe.shinL,fe.footL,fe.armL,fe.foreL]:[fe.legR,fe.shinR,fe.footR,fe.armR,fe.foreR],T=g*It.legX,w=t+It.legY,E=w+It.knee,R=E+It.ankle,b=_e(T,0,0),M=oe=>[fe.hips,x,Y.smoothstep(-oe.y,-w-.03,-w+.12)],C=new re(s.shorts),U=c(s.shorts,.74),N=c(s.shorts,.52);e.add(Dt(u([{y:w+.03,rx:.058,rz:.086},{y:w-.06,rx:.074,rz:.104},{y:w-.17,rx:.094,rz:.122},{y:w-.285,rx:.124,rz:.144},{y:w-.289,rx:.131,rz:.151},{y:w-.345,rx:.133,rz:.153},{y:w-.348,rx:.1,rz:.118}],h),18),{at:b,skin:M,data:[1,0],color:(oe,qe)=>{qe.copy(C).lerp(U,Y.smoothstep(-(oe.x-T)*g,.01,.1)*.85),oe.y<w-.287&&qe.copy(C).multiplyScalar(1.18)}}),e.add(Ue([I(T+g*.066,w-.035,.088),I(T+g*.1,w-.125,.056)],.0065,4),{color:N,skin:x});const B=oe=>[x,p,Y.smoothstep(-oe.y,-E-.06,-E+.06)],W=d.clone().lerp(new re(14704714),.2);e.add(Dt(u([{y:w-.16,rx:.062,rz:.07},{y:w-.3,rx:.055,rz:.062},{y:E+.06,rx:.047,rz:.052},{y:E+.01,rx:.05,rz:.06,z:.006},{y:E-.05,rx:.044,rz:.05,z:.002},{y:E-.14,rx:.05,rz:.058,z:-.011},{y:E-.25,rx:.043,rz:.05,z:-.008},{y:R+.09,rx:.034,rz:.039,z:-.003},{y:R+.02,rx:.034,rz:.039}],h),14),{at:b,skin:B,data:[1,0],color:(oe,qe)=>{qe.lerpColors(d,W,Math.exp(-((oe.y-E)**2)*420))}}),a("kneepads")&&e.add(Dt(u([{y:E-.082,rx:.052,rz:.06,z:.004},{y:E-.074,rx:.064,rz:.076,z:.008},{y:E+.074,rx:.068,rz:.08,z:.008},{y:E+.082,rx:.056,rz:.064,z:.004}],h),14),{at:b,skin:oe=>[x,p,Y.smoothstep(-oe.y,-E-.05,-E+.05)],data:[1,0],color:3818068});const V=a("oddsocks")&&g>0?.115:0;e.add(Dt([{y:R-.01,rx:.046,rz:.052},{y:R+.05,rx:.044,rz:.05},{y:R+.145+V,rx:.05,rz:.057,z:-.005},{y:R+.185+V,rx:.054,rz:.061,z:-.006},{y:R+.188+V,rx:.042,rz:.047,z:-.004}],14),{at:b,skin:oe=>[p,_,1-Y.smoothstep(oe.y,R-.01,R+.05)],group:Gr.cloth,data:[1,0],uv:[.52,.01,.98,.24]});const Z=(oe,qe,He)=>ou(new Nt(1,20,14),k=>{const Gt=.076*(1-.24*Y.smoothstep(-k.z,0,1)),et=.108*(1-.42*Y.smoothstep(k.z,-.15,.9));k.set(k.x*Gt*oe,Y.clamp(-.03+k.y*et,qe,He),.065+k.z*.18*oe)}),H=_e(T,R,0),ie=(...oe)=>H.clone().multiply(_e(...oe));e.add(Z(1,-.064,.085),{at:H,skin:_,group:Gr.boots,data:[1,0]}),e.add(Z(1.07,Ta.y,-.056),{at:H,skin:_,color:Ni,data:[1,0]}),e.add(Z(1.085,-.08,-.072),{at:H,skin:_,color:15291180}),e.add(new rn(.049,.016,7,18),{at:ie(0,.05,-.008,1,1.12,1,Math.PI/2),skin:_,color:Ni,data:[.6,0]}),e.add(us,{color:Ni,skin:_,data:[.5,0],at:ie(0,-.042,.205,.056,.03,.042)});for(let oe=0;oe<4;oe++)e.add(Ea,{color:Ni,skin:_,at:ie(0,.05-oe*.018,.066+oe*.026,.036,.0075,.0085,.42)});e.add(Ea,{color:Ni,skin:_,at:ie(g*.062,-.01,.02,.01,.026,.026)});const he=g*It.armX,pe=o+It.armY,ve=pe+It.elbow,Be=_e(he,0,0),K=s.keeper||a("undershirt"),ue=oe=>[v,y,Y.smoothstep(-oe.y,-ve-.05,-ve+.05)],Se=oe=>oe.y>ve+.05?[fe.chest,v,Y.clamp(.55+Y.smoothstep(-oe.y,-pe-.05,-pe+.07)*.45,0,1)]:ue(oe);e.add(Dt(u(s.keeper?[{y:ve-.195,rx:.038,rz:.041},{y:ve-.05,rx:.045,rz:.048},{y:ve+.02,rx:.049,rz:.052},{y:pe-.14,rx:.056,rz:.06},{y:pe-.03,rx:.06,rz:.068},{y:pe+.035,rx:.05,rz:.062,x:-g*.01},{y:pe+.066,rx:.024,rz:.038,x:-g*.026}]:[{y:pe-.212,rx:.06,rz:.064},{y:pe-.209,rx:.088,rz:.094},{y:pe-.12,rx:.076,rz:.082},{y:pe-.03,rx:.063,rz:.071},{y:pe+.035,rx:.051,rz:.063,x:-g*.01},{y:pe+.066,rx:.024,rz:.038,x:-g*.026}],h),16),{at:Be,skin:Se,group:Gr.cloth,data:[1,0],uv:[.02,.01,.48,.24]});const ce=s.keeper?16446434:s.skin,Te=a("undershirt")&&!s.keeper?16248536:s.skin;e.add(Dt(u([{y:pe-.12,rx:.038,rz:.041},{y:ve+.04,rx:.033,rz:.036},{y:ve-.03,rx:.034,rz:.037},{y:ve-.11,rx:.032,rz:.035},{y:ve-.205,rx:.025,rz:.028},{y:ve-.235,rx:.029,rz:.032}].map(oe=>K?{...oe,rx:oe.rx+.006,rz:oe.rz+.006}:oe),h),12),{color:Te,at:Be,skin:ue,data:[1,0]});const Pe=s.keeper?1.5:1.14,ne=ve-.228;e.add(us,{color:ce,skin:y,data:[1,0],at:_e(he,ne-.036*Pe,.004,.028*Pe,.046*Pe,.041*Pe)});for(let oe=0;oe<4;oe++){const qe=(-.03+oe*.0205)*Pe,He=[.046,.058,.06,.048][oe]*Pe;e.add(Ue([I(he,ne-.056*Pe,qe),I(he-g*.008*Pe,ne-.058*Pe-He*.55,qe*1.06),I(he-g*.026*Pe,ne-.058*Pe-He,qe*1.02)],[.0135*Pe,.013*Pe,.0095*Pe],6),{color:s.keeper&&oe%2===0?15291180:ce,skin:y,data:[.7,0]})}e.add(Ue([I(he-g*.01,ne-.018*Pe,.034*Pe),I(he-g*.02,ne-.046*Pe,.06*Pe),I(he-g*.026,ne-.07*Pe,.064*Pe)],[.016*Pe,.0145*Pe,.01*Pe],6),{color:ce,skin:y,data:[.7,0]}),a("wristband")&&!s.keeper&&g===(s.seed%2?1:-1)&&e.add(Dt([{y:ve-.206,rx:.036,rz:.039},{y:ve-.152,rx:.04,rz:.043}],12),{color:s.trim,at:Be,skin:y,data:[.7,0]})}const m=_e(0,o+i+Kp,.012);return db(e,s,m),pb(e,s,m),mb(e,s,m),s.referee&&(e.add(Ue([I(-.06,t+.46,.066),I(-.04,t+.35,.134),I(0,t+.26,.138),I(.04,t+.35,.134),I(.06,t+.46,.066)],.006,5),{color:hb,skin:fe.chest}),e.add(Ea,{color:14727247,skin:fe.chest,at:_e(0,t+.24,.142,.03,.02,.018)})),e.build(!0)}const xb=["#145951","#9d3f32","#87541d"],Qc=new Map;function vb(s,e,t,n,i,r,o){const a=h=>{s.save(),s.beginPath(),s.ellipse(t+i/2,n+r/2,i/2,r/2,0,0,Math.PI*2),s.clip(),h(),s.restore()};a(()=>{s.fillStyle="#fff0cb",s.fillRect(t,n,i,r),s.fillStyle=xb[e],s.font=`900 ${r*.66}px sans-serif`,s.textAlign="center",s.textBaseline="middle",s.fillText(["T","O","★"][e],t+i/2,n+r*.54)});const c=ls("kitBadges");if(!c)return;let l=Qc.get(c);if(!l){const h=new Image;h.crossOrigin="anonymous",h.src=c,l=h.decode().then(()=>h),Qc.set(c,l)}l.then(h=>{const u=h.width/3;a(()=>s.drawImage(h,e*u,(h.height-u)/2,u,u,t,n,i,r)),o()}).catch(()=>Qc.delete(c))}const Ks=512,fh=256,Ui=192;function Yp(s,e){const n=s.image.getContext("2d"),i=(a,c=1)=>`#${new re(a).multiplyScalar(c).getHexString()}`,r=i(e.base),o=i(e.trim);if(n.globalAlpha=1,n.fillStyle=r,n.fillRect(0,0,Ks,fh),e.pattern==="referee"){n.fillStyle=i(e.dark);for(let a=8;a<Ks;a+=32)n.fillRect(a,0,15,Ui);for(let a=0;a<256;a+=26)n.fillRect(a,Ui,12,64);n.fillRect(256,Ui,256,64)}else{const a=i(e.base,.8);if(e.pattern==="stripe"){n.fillStyle=o;for(const c of[70,86])n.fillRect(0,c,Ks,8)}else e.pattern==="keeper"&&(n.fillStyle=a,n.fillRect(0,64,Ks,30));e.pattern==="raglan"&&(n.fillStyle="#f7edd6",n.fillRect(0,Ui,256,64)),n.fillStyle=e.pattern==="ringer"?o:a,n.fillRect(0,Ui-9,Ks,4),n.fillRect(0,fh-(e.pattern==="ringer"?20:13),256,e.pattern==="ringer"?14:4),n.fillStyle="#fbf4e4",n.fillRect(256,Ui,256,64),n.fillStyle=r,n.fillRect(256,Ui+10,256,8),n.fillRect(256,Ui+22,256,5)}for(const[a,c,l]of[[40,150,-.5],[214,152,.5],[70,84,-.9],[190,82,.9],[300,150,-.5],[468,152,.5],[330,80,-.9],[440,82,.9],[128,166,0],[384,168,0]]){n.save(),n.translate(a,c),n.rotate(l);const h=n.createLinearGradient(0,-9,0,9);h.addColorStop(0,"rgba(255,255,255,0)"),h.addColorStop(.35,"rgba(255,255,255,.13)"),h.addColorStop(.55,"rgba(10,20,40,.24)"),h.addColorStop(1,"rgba(10,20,40,0)"),n.fillStyle=h,n.beginPath(),n.ellipse(0,0,34,9,0,0,Math.PI*2),n.fill(),n.restore()}n.strokeStyle="rgba(18,28,48,.40)",n.lineCap="round";for(const a of[128,384])for(const c of[-1,1])for(const[l,h,u,d,f]of[[92,72,-26,16,3],[96,90,-18,16,2.4],[84,150,-30,-9,3],[78,164,-20,-3,2.2]])n.lineWidth=f,n.beginPath(),n.moveTo(a+c*l,h),n.quadraticCurveTo(a+c*(l+u*.5),h+d*.2,a+c*(l+u),h+d),n.stroke();if(e.number!==void 0){const a=String(e.number);((l,h,u)=>{n.save(),n.translate(l,h),n.scale(1.3,1),n.font=`900 ${u}px "Arial Black", Arial, sans-serif`,n.rotate(-.05),n.textAlign="center",n.textBaseline="middle",n.lineJoin="round",n.lineWidth=u*.17,n.strokeStyle=i(e.dark),n.fillStyle="#fff8e6",n.strokeText(a,0,0,u*1.5),n.fillText(a,0,0,u*1.5),n.restore()})(384,88,74)}e.badge!==void 0&&vb(n,e.badge,146,58,34,27,()=>{s.needsUpdate=!0}),s.needsUpdate=!0}function yb(s){const e=document.createElement("canvas");e.width=Ks,e.height=fh;const t=new Ai(e);return t.colorSpace=Tt,t.anisotropy=8,Yp(t,s),t}const au=Xr,Vs=[{frame:0,lift:0,torso:.12,roll:0,twist:0,leftHip:-.16,rightHip:-.26,leftKnee:.42,rightKnee:.48,leftArmPitch:-.24,rightArmPitch:-.16,armSpread:.28},{frame:2,lift:-.08,torso:-.12,roll:.09,twist:.16,leftHip:-.65,rightHip:-.17,leftKnee:.86,rightKnee:.53,leftArmPitch:-.72,rightArmPitch:.21,armSpread:.48},{frame:4,lift:.34,torso:-.86,roll:.13,twist:.12,leftHip:-1.31,rightHip:.38,leftKnee:.52,rightKnee:1.28,leftArmPitch:-.53,rightArmPitch:.32,armSpread:.89},{frame:6,lift:.71,torso:-1.48,roll:.07,twist:.07,leftHip:-.69,rightHip:-.43,leftKnee:1.03,rightKnee:.93,leftArmPitch:-.4,rightArmPitch:.47,armSpread:1.12},{frame:au,lift:.9,torso:-1.87,roll:-.08,twist:-.06,leftHip:.3,rightHip:-.27,leftKnee:1.67,rightKnee:.06,leftArmPitch:-.4,rightArmPitch:.48,armSpread:1.27},{frame:9,lift:.93,torso:-1.92,roll:-.1,twist:-.08,leftHip:.38,rightHip:-.3,leftKnee:1.6,rightKnee:.08,leftArmPitch:-.35,rightArmPitch:.52,armSpread:1.26},{frame:11,lift:.92,torso:-1.99,roll:-.14,twist:-.16,leftHip:.28,rightHip:-.84,leftKnee:1.17,rightKnee:.54,leftArmPitch:-.04,rightArmPitch:.6,armSpread:1.1},{frame:15,lift:.62,torso:-1.56,roll:-.21,twist:-.19,leftHip:-.31,rightHip:-.55,leftKnee:1.03,rightKnee:1.33,leftArmPitch:.26,rightArmPitch:.43,armSpread:.95},{frame:18,lift:.23,torso:-.91,roll:-.17,twist:-.125,leftHip:-.13,rightHip:-.81,leftKnee:.64,rightKnee:1.36,leftArmPitch:.2,rightArmPitch:-.37,armSpread:.83},{frame:20,lift:-.12,torso:-.39,roll:-.09,twist:-.05,leftHip:-.26,rightHip:-.65,leftKnee:.66,rightKnee:1.18,leftArmPitch:-.29,rightArmPitch:-.65,armSpread:.66},{frame:22,lift:-.17,torso:-.21,roll:-.04,twist:-.03,leftHip:-.3,rightHip:-.33,leftKnee:.69,rightKnee:.72,leftArmPitch:-.38,rightArmPitch:-.45,armSpread:.46},{frame:La,lift:0,torso:0,roll:0,twist:0,leftHip:0,rightHip:0,leftKnee:0,rightKnee:0,leftArmPitch:0,rightArmPitch:0,armSpread:.13}];function _b(s){const e=Vs.findIndex(r=>r.frame>=s);if(e<1)return e===0?Vs[0]:Vs[Vs.length-1];const t=Vs[e-1],n=Vs[e],i=n.frame===au?Y.inverseLerp(t.frame,n.frame,s)**1.65:Y.smoothstep(s,t.frame,n.frame);return{frame:s,lift:Y.lerp(t.lift,n.lift,i),torso:Y.lerp(t.torso,n.torso,i),roll:Y.lerp(t.roll,n.roll,i),twist:Y.lerp(t.twist,n.twist,i),leftHip:Y.lerp(t.leftHip,n.leftHip,i),rightHip:Y.lerp(t.rightHip,n.rightHip,i),leftKnee:Y.lerp(t.leftKnee,n.leftKnee,i),rightKnee:Y.lerp(t.rightKnee,n.rightKnee,i),leftArmPitch:Y.lerp(t.leftArmPitch,n.leftArmPitch,i),rightArmPitch:Y.lerp(t.rightArmPitch,n.rightArmPitch,i),armSpread:Y.lerp(t.armSpread,n.armSpread,i)}}let Ba="classic-kit";const ph=new Set;function $p(s){Ba=s;for(const e of ph)e.applyCosmetic()}function Mb(s){return Ba==="champion-kit"?[16104779,7219527][s]:Ba==="neon-boots"?[2603174,16740156][s]:Wp[s].jersey}const bb=()=>Xn({vertexColors:!0}),Ws=new P;class xf{constructor(e,t=e.id+1,n=!1){D(this,"root",new At);D(this,"body",new At);D(this,"bones",[]);D(this,"skeleton");D(this,"mesh");D(this,"design");D(this,"jersey");D(this,"boots",Xn({}));D(this,"bootTone");D(this,"phase",0);D(this,"idlePhase",0);D(this,"runWeight",0);D(this,"reach",0);D(this,"headYaw",0);D(this,"headPitch",0);D(this,"tailAngle",0);D(this,"tailSpeed",0);D(this,"hairSwing",1);D(this,"soleTransform",new Oe);D(this,"model");D(this,"facingReady",!1);D(this,"keeper");D(this,"team");D(this,"mood");D(this,"stance");D(this,"outline");const i=Wp[e.team];this.keeper=e.keeper&&!n,this.mood=e.id%3,this.phase=e.id*2.4,this.idlePhase=e.id*1.8;const r=ru(e.team,Math.max(0,t-1));this.bootTone=n?Or.ink:r.shoe,this.team=n||e.keeper?void 0:e.team,this.design=n?{base:Or.jersey,trim:Or.ink,dark:Or.ink,pattern:"referee"}:e.keeper?{base:ib,trim:16773314,dark:i.shorts,number:t,pattern:"keeper",badge:2}:{base:i.jersey,trim:i.trim,dark:i.shorts,number:t,pattern:r.tee,badge:e.team},this.jersey=yb(this.design);const o=n?{skin:14393456,hair:3812147,iris:4861738,mood:"calm",style:"crop",shorts:Or.ink,trim:16117211,seed:e.id,height:1.12,build:1.12,extras:[],keeper:!1,referee:n}:{...r,seed:e.id,keeper:this.keeper,referee:n},a=gb(o),{skin:c,hair:l,iris:h,mood:u}=o,d=Xn({map:sb({skin:c,hair:l,iris:h,mood:u,lashes:!n&&!!r.lashes,freckles:!n&&r.extras.includes("freckles"),plaster:!n&&r.extras.includes("plaster")})});this.stance=r.stance,this.hairSwing=r.style==="ponytail"?1:.42,this.root.scale.setScalar(o.height),this.buildSkeleton(),this.skeleton=new Ya(this.bones);const f=Xn({map:this.jersey});this.mesh=new eh(a,[bb(),f,this.boots,d]);const m=new eh(a,Array(4).fill(Qh));for(const g of[this.mesh,m])g.boundingSphere=new Kn(new P(0,1.1,0),1.9),this.body.add(g);this.mesh.castShadow=!0,this.mesh.receiveShadow=!0,this.body.add(this.bones[fe.hips]),this.root.add(this.body),this.root.updateMatrixWorld(!0),this.skeleton.calculateInverses(),this.mesh.bind(this.skeleton,new Oe),m.bind(this.skeleton,new Oe),this.outline=m,ph.add(this),this.applyCosmetic()}buildSkeleton(){const e=(t,n,i,r,o=0)=>{const a=new Fh;a.position.set(i,r,o),this.bones[t]=a,n!==void 0&&this.bones[n].add(a)};e(fe.hips,void 0,0,It.hips),e(fe.chest,fe.hips,0,It.chest),e(fe.head,fe.chest,0,It.neck),e(fe.tail,fe.head,0,It.tailY,It.tailZ);for(const[t,n,i,r,o,a]of[[-1,fe.legL,fe.shinL,fe.footL,fe.armL,fe.foreL],[1,fe.legR,fe.shinR,fe.footR,fe.armR,fe.foreR]])e(n,fe.hips,t*It.legX,It.legY),e(i,n,0,It.knee),e(r,i,0,It.ankle),e(o,fe.chest,t*It.armX,It.armY),e(a,o,0,It.elbow)}applyCosmetic(){if(this.team!==void 0){const e=Mb(this.team);e!==this.design.base&&(this.design.base=e,Yp(this.jersey,this.design))}this.design.pattern!=="referee"?this.boots.color.setHex(Ba==="neon-boots"?10288965:this.bootTone):this.boots.color.setHex(this.bootTone)}dispose(){ph.delete(this),this.skeleton.dispose()}setModel(e){this.model=e,this.body.add(e),this.mesh.visible=this.outline.visible=!1}groundHeight(e,t,n){const i=[this.bones[fe.hips],this.bones[e],this.bones[t],this.bones[n]];this.soleTransform.identity();for(const a of i)a.updateMatrix(),this.soleTransform.multiply(a.matrix);const r=this.soleTransform.elements,o=r[13]+Ta.y*r[5];return Math.min(o+Ta.heel*r[9],o+Ta.toe*r[9])}lowestSole(){return Math.min(this.groundHeight(fe.legL,fe.shinL,fe.footL),this.groundHeight(fe.legR,fe.shinR,fe.footR))}lookAt(e,t,n,i){let r=0,o=0;if(t&&i>0){Ws.set(t.x-e.x,t.y-1.7,t.z-e.z);const a=Math.hypot(Ws.x,Ws.z);if(a>.25){const c=Math.atan2(Ws.x,Ws.z)-this.root.rotation.y;r=Y.clamp(Math.atan2(Math.sin(c),Math.cos(c)),-1.05,1.05),o=Y.clamp(-Math.atan2(Ws.y,a),-.75,.42)}}this.headYaw=Y.damp(this.headYaw,r*i,9,n),this.headPitch=Y.damp(this.headPitch,o*i,9,n),this.bones[fe.head].rotation.set(this.headPitch-this.bones[fe.hips].rotation.x*i*.6,this.headYaw,0,"YXZ")}swingTail(e,t,n){const i=Math.min(n,.04),r=(e*.085+t)*this.hairSwing;this.tailSpeed+=((r-this.tailAngle)*120-this.tailSpeed*11)*i,this.tailAngle=Y.clamp(this.tailAngle+this.tailSpeed*i,-.7,1.6),this.bones[fe.tail].rotation.set(this.tailAngle,0,Math.sin(this.phase)*.22*this.runWeight)}update(e,t,n=!1,i,r=!1){const o=Math.hypot(e.vx,e.vz);this.phase=(this.phase+t*o*2.16)%(Math.PI*2),this.idlePhase=(this.idlePhase+t*2.35)%(Math.PI*2);const a=Y.smoothstep(o,.18,7);this.runWeight+=(a-this.runWeight)*(1-Math.exp(-t*12)),this.root.position.set(e.x,0,e.z);const c=Math.PI/2-e.facing,l=Math.atan2(Math.sin(c-this.root.rotation.y),Math.cos(c-this.root.rotation.y));this.root.rotation.y=this.facingReady&&!n?this.root.rotation.y+l*(1-Math.exp(-t*19)):c,this.facingReady=!0;const h=this.bones,u=h[fe.hips],d=h[fe.chest],f=h[fe.legL],m=h[fe.shinL],g=h[fe.footL],x=h[fe.armL],p=h[fe.foreL],_=h[fe.legR],v=h[fe.shinR],y=h[fe.footR],T=h[fe.armR],w=h[fe.foreR];if(e.move==="bicycle"){const ne=_b(n?au:La-e.animation);u.rotation.set(ne.torso,ne.twist,ne.roll);const oe=Y.smoothstep(ne.frame,2,6)*(1-Y.smoothstep(ne.frame,17,22));d.rotation.set(.16*oe,-ne.twist*.5,0),g.rotation.x=.34*oe,y.rotation.x=.52*oe,this.lookAt(e,void 0,t,0),h[fe.head].rotation.x=-.42*oe,this.swingTail(1,oe*1.1,t),f.rotation.x=ne.leftHip,_.rotation.x=ne.rightHip,m.rotation.x=ne.leftKnee,v.rotation.x=ne.rightKnee,x.rotation.set(ne.leftArmPitch,0,-ne.armSpread),T.rotation.set(ne.rightArmPitch,0,ne.armSpread),p.rotation.x=-.47,w.rotation.x=-.32;const qe=1-Y.smoothstep(ne.frame,0,3),He=Y.smoothstep(ne.frame,18,22),k=Math.max(qe,He),Gt=ne.lift+oe*(1/this.root.scale.y-1)*2;this.body.position.y=Gt,!this.model&&k>0&&(this.body.position.y=Y.lerp(Gt,.015-this.lowestSole(),k)),this.model&&(this.model.rotation.x=ne.torso);return}const E=this.runWeight,R=1-E,b=Math.sin(this.phase),M=Math.cos(this.phase),C=Math.sin(this.idlePhase);let U=Math.max(0,Math.abs(M)-.8)*E*.21,N=E*(.13+.09*Y.smoothstep(o,6.6,10))+R*.025,B=b*E*.067,W=Y.clamp(l*.24,-.15,.15)*E+C*R*.023;const V=b*E*.86,Z=.19+C*.021;let H=V-R*Z*.5,ie=-V-R*Z*.55,he=Math.max(0,-M)*E*1.18+R*Z,pe=Math.max(0,M)*E*1.18+R*Z,ve=-V*.78+C*R*.042,Be=V*.78-.06-C*R*.038,K=.17,ue=.035,Se=0,ce=-.34-E*.45+V*.17,Te=-.4-E*.45-V*.17;if(e.move==="kick"){const ne=n?0:16-e.animation,oe=Y.smoothstep(ne,0,5),qe=Y.smoothstep(ne,5,10),He=Y.smoothstep(ne,10,16),k=(Gt,et)=>Y.lerp(et,Gt,He);N=k(N,-.14+.17*qe),B=k(B,-.19+.28*oe),W=k(W,.15),H=k(H,-.16),he=k(he,.32),ie=k(ie,-.56-.52*oe+.72*qe),pe=k(pe,.18-.1*oe+.76*qe),ve=k(ve,-.54-.22*oe),Be=k(Be,.44-.3*qe),K=k(K,.45),ce=k(ce,-.71),Te=k(Te,-.53),U*=He}else if(e.move==="throw"){const ne=Y.smoothstep(16-e.animation,0,16);N=.2*(1-ne),ve=Y.lerp(-2.78,ve,ne),Be=Y.lerp(-2.78,Be,ne),K=.18,U=0}else if(e.move==="celebrate"){const ne=Math.sin(this.idlePhase*3);this.mood===0?(U=Math.abs(ne)*.4,ve=Be=-2.75,K=.42,ce=Te=-.18,he=pe=.25+Math.abs(ne)*.55,H=ie=-.1-Math.abs(ne)*.25):this.mood===1?(K=1.42,ve=Be=-.12,ce=Te=-.08,W=ne*.26,N=.16):(U=Math.max(0,ne)*.22,Be=-2.35+ne*.35,Te=-1.15-ne*.55,ve=.18,ce=-1.35,K=.24,ie=-.55-Math.max(0,ne)*.55,pe=.75+Math.max(0,ne)*.75,N=-.06)}else if(r){const ne=C*.03,oe=this.mood%2?1:-1;W=.075*oe,H=oe>0?-.02:-.16,ie=oe>0?-.16:-.02,he=oe>0?.04:.34,pe=oe>0?.34:.04,ue=.085,this.stance==="hips"?(ve=Be=.24,K=.74,ce=Te=-.42,Se=1.35):this.stance==="wave"?(Be=-2.2,Te=-.7+Math.sin(this.idlePhase*3)*.28,ve=.16,ce=-.3,K=.34):this.stance==="crossed"?(ve=-.62+ne,Be=-.5+ne,ce=-1.45,Te=-1.45,K=.06,Se=1.18):this.stance==="fist"?(Be=-1.05,Te=-1.75+ne*2,ve=.24,ce=-.72,K=.26):(ve=.1,ce=-.62,Be=-.06+ne,Te=-.22,K=.3,Se=.55),N=-.02}else if(this.keeper){const ne=i&&i.owner===null&&Math.hypot(i.vx,i.vz)>6&&Math.hypot(i.x-e.x,i.z-e.z)<7;this.reach=Y.damp(this.reach,ne?1:0,ne?16:5,t);const oe=R*.8+.2,qe=i?Y.clamp((i.y-.4)/1.6,0,1):0;N+=oe*(.22+.1*this.reach*(1-qe)),H-=oe*.52,ie-=oe*.52,he+=oe*.78,pe+=oe*.78;const He=Y.lerp(-.62,Y.lerp(-.95,-2.65,qe),this.reach);ve=Y.lerp(ve,He,oe),Be=Y.lerp(Be,He,oe),K=.34+.24*this.reach,ce=Y.lerp(ce,-.72*(1-this.reach*.8),oe),Te=Y.lerp(Te,-.72*(1-this.reach*.8),oe),ue=oe*.17}f.rotation.set(H,0,-ue),_.rotation.set(ie,0,ue),m.rotation.x=he,v.rotation.x=pe,x.rotation.set(ve,0,-K),T.rotation.set(Be,0,K),p.rotation.set(ce,0,Se),w.rotation.set(Te,0,-Se),u.rotation.set(N,B,W),d.rotation.set(E*.06+C*R*.022,-B*2.3,-W*.55);const Pe=(ne,oe)=>Y.clamp(-(N+ne+oe)*.82,-.75,.62);g.rotation.x=Pe(H,he),y.rotation.x=e.move==="kick"?Y.lerp(.55,Pe(ie,pe),Y.smoothstep(16-e.animation,6,16)):Pe(ie,pe),this.lookAt(e,i,t,r||e.move==="celebrate"?0:.9),this.swingTail(o,U*1.5,t),this.body.position.y=this.model?U:.015+U-this.lowestSole(),this.model&&(this.model.rotation.x=N)}}const Sb=new re(2503502),wb=new re(11189751),Tb=new re(3161943),ns={park:{sky:4169682,haze:16766354,sun:16763776,skyLight:11062246,ground:8362565,power:3.9,azimuth:-21,height:16,setback:6},street:{sky:4625868,haze:16763780,sun:16762492,skyLight:11847914,ground:11108958,power:3.7,azimuth:-21,height:16,setback:8},waterfront:{sky:5937352,haze:16758903,sun:16760440,skyLight:14862532,ground:9083506,power:3.7,azimuth:-17,height:14,setback:8}},el=matchMedia("(pointer: coarse)").matches||(navigator.hardwareConcurrency??8)<=4;function vf(s,e,t){const n=document.createElement("canvas");n.width=s,n.height=e;const i=n.getContext("2d");i&&t(i);const r=new Ai(n);return r.colorSpace=Tt,r.anisotropy=4,r}function tl(s,e){const t=new At,n=vf(256,256,h=>{h.lineWidth=40,h.strokeStyle="#14202b",h.beginPath(),h.arc(128,128,100,0,6.3),h.stroke(),h.fillStyle=e;for(let u=0;u<14;u++)h.save(),h.translate(128,128),h.rotate(u*Math.PI/7),h.beginPath(),h.moveTo(88,-17),h.lineTo(112,-13),h.lineTo(113,14),h.lineTo(87,17),h.fill(),h.restore()}),i=new tt(new dn(2,2),new Ft({map:n,transparent:!0,depthWrite:!1,toneMapped:!1}));i.rotation.x=-Math.PI/2,i.position.y=.05,i.renderOrder=2,t.add(i);const r=vf(128,104,h=>{h.lineWidth=15,h.lineJoin="round",h.fillStyle=e,h.strokeStyle="#14202b",h.beginPath(),h.moveTo(18,16),h.lineTo(110,14),h.lineTo(65,90),h.closePath(),h.stroke(),h.fill()}),o=new up(new lp({map:r,depthTest:!1,toneMapped:!1}));o.center.set(.5,.05),o.scale.set(.62,.5,1),o.renderOrder=8,t.add(o),t.visible=!1;const a=document.createElement("div");a.className="edge-player",a.style.setProperty("--marker-color",e),a.hidden=!0;const c=document.createElement("span");c.textContent=s;const l=document.createElement("span");return l.className="edge-arrow",l.textContent="➤",a.append(c,l),{group:t,pointer:o,edge:a,arrow:l,halo:i}}function nl(s,e){s.group.visible=!!e,e&&(s.group.position.set(e.x,0,e.z),s.halo.rotation.z-=.012,s.pointer.position.y=e.move==="bicycle"?3.4:2.7)}function yf(s,e,t){if(s.edge.hidden=!0,!s.group.visible)return;t.copy(s.group.position),t.y=.95,t.applyMatrix4(e.matrixWorldInverse);const n=t.z>0;if(t.applyMatrix4(e.projectionMatrix),!n&&Math.abs(t.x)<1&&Math.abs(t.y)<1)return;const i=n?-1:1;let r=(Number.isFinite(t.x)?t.x:Math.sign(t.x)||0)*i,o=(Number.isFinite(t.y)?-t.y:-Math.sign(t.y)||0)*i;Math.abs(r)+Math.abs(o)<.001&&(o=-1);const a=Math.max(Math.abs(r),Math.abs(o));r/=a,o/=a,s.edge.style.left=50+r*50+"%",s.edge.style.top=50+o*50+"%",s.arrow.style.rotate=Math.atan2(o,r)+"rad",s.edge.hidden=!1}function il(s){const e=new Set,t=new Set;s.traverse(n=>{if(n instanceof Wn&&n.dispose(),n instanceof tt||n instanceof Za){t.add(n.geometry);for(const i of Array.isArray(n.material)?n.material:[n.material])e.add(i);n.customDepthMaterial&&e.add(n.customDepthMaterial)}else n instanceof up&&e.add(n.material)});for(const n of t)n.dispose();for(const n of e)n===qM||n===Qh||("map"in n&&n.map instanceof Ht&&n.map.dispose(),n.dispose())}class Eb{constructor(e){D(this,"world",new hg);D(this,"weather",new GM);D(this,"referee");D(this,"previousRestart",!1);D(this,"replaying",!1);D(this,"official",{id:24,team:1,keeper:!1,x:0,z:-5,vx:0,vz:0,facing:0,ack:0,held:0,cooldown:0,move:"run",animation:0});D(this,"sky",M2());D(this,"scenery");D(this,"goals",[]);D(this,"flight",new r2);D(this,"board",new c2);D(this,"grass");D(this,"excitement",0);D(this,"previousPause",0);D(this,"previousRound",0);D(this,"slowTime",0);D(this,"frames",0);D(this,"stage");D(this,"pitch",new At);D(this,"players",new At);D(this,"rigs",[]);D(this,"format");D(this,"renderer");D(this,"camera",new nb);D(this,"ambient",new o1(16771010,4745048,2.05));D(this,"sun",new rh(16769705,2.35));D(this,"fill",new rh(12703487,.18));D(this,"floodlights",Array.from({length:4},()=>new Cp(16766362,0,28,Math.PI*.28,.76,1.55)));D(this,"venue","park");D(this,"daylight",new re(ns.park.sun));D(this,"skylight",new re(ns.park.skyLight));D(this,"bounce",new re(ns.park.ground));D(this,"duskSkylight",new re(7571382));D(this,"night",!1);D(this,"dusk",0);D(this,"observer");D(this,"audio",new tb);D(this,"fx",new KM);D(this,"ball",new At);D(this,"ballModel",n2());D(this,"ballSkin",this.ballModel.group);D(this,"shadow");D(this,"primary",tl("P1","#ffd92e"));D(this,"secondary",tl("P2","#ff8fc0"));D(this,"receiving",tl("⇢","#8ff0dd"));D(this,"markerOverlay",document.createElement("div"));D(this,"markerProjection",new P);D(this,"secondPlayer",null);D(this,"loader",new oM);D(this,"cachedModels",new Map);D(this,"lastTick",-1);D(this,"lastEvent",0);D(this,"alive",!0);D(this,"size",new le);this.world.add(this.weather.group),this.renderer=new rM({antialias:!0,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ff,this.renderer.outputColorSpace=Tt,this.renderer.toneMapping=zf,this.renderer.toneMappingExposure=1.18,this.renderer.domElement.className="game-canvas",this.renderer.domElement.setAttribute("aria-label","myKicks 3D pitch"),this.markerOverlay.className="player-marker-overlay",this.markerOverlay.setAttribute("aria-hidden","true"),this.markerOverlay.append(this.primary.edge,this.secondary.edge),e.append(this.renderer.domElement,this.markerOverlay),this.world.background=new re(ns.park.haze),this.world.fog=new Oh(ns.park.haze,34,118),this.sun.position.set(-16,27,12),this.sun.castShadow=!0,this.sun.shadow.mapSize.setScalar(el?1024:2048),Object.assign(this.sun.shadow.camera,{left:-20,right:20,top:18,bottom:-18,near:.1,far:80}),this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.03,this.fill.position.set(15,18,-7),this.ball.add(this.ballSkin),this.ball.scale.setScalar(.6),this.shadow=new tt(new ec(.47,18),new Ft({color:1586733,transparent:!0,opacity:.48,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1})),this.shadow.rotation.x=-Math.PI/2,this.world.add(this.sky,this.pitch,this.players,this.board.group,this.ball,this.shadow,this.primary.group,this.secondary.group,this.receiving.group,this.ambient,this.sun,this.sun.target,this.fill,this.fx.group);for(const i of this.floodlights)this.world.add(i,i.target);const t=()=>{const i=e.clientWidth,r=e.clientHeight;!i||!r||(this.size.set(i,r),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75)),this.renderer.setSize(i,r,!1),this.camera.resize(i,r))};this.observer=new ResizeObserver(t),this.observer.observe(e),t();const n=ls("ball");n&&this.model(n).then(i=>{this.alive&&(this.ballSkin.visible=!1,this.ball.add(ef(i)))}).catch(()=>{})}setCamera(e){this.camera.setMode(e)}setNight(e){this.night=e}setBallStyle(e){this.ballModel.material.color.setHex(e==="sunset-ball"?16754786:16777215)}setTrailStyle(e){this.fx.setTrailStyle(e)}setWeather(e){this.weather.mode=e}setFormationBoard(e){this.board.mode=e}setSecondPlayer(e){this.secondPlayer=e}setVenue(e){if(this.venue===e)return;this.venue=e;const t=ns[e];this.sky.material.uniforms.zenithDay.value.set(t.sky),this.sky.material.uniforms.hazeDay.value.set(t.haze),this.daylight.set(t.sun),this.skylight.set(t.skyLight),this.bounce.set(t.ground),this.format&&this.rebuildPitch(Ot[this.format])}unlockAudio(){this.audio.samples.music=ls("music"),this.audio.unlock()}setMuted(e){this.audio.setMuted(e)}setMusic(e){this.audio.setMusic(e)}model(e){const t=this.cachedModels.get(e)??this.loader.loadAsync(e).then(n=>n.scene);return this.cachedModels.set(e,t),t}rebuildPitch(e){il(this.pitch),this.pitch.clear(),this.floodlights.forEach((r,o)=>{const a=e.length*(o%2?.37:-.42),c=(e.width/2+3.98)*(o<2?-1:1);r.position.set(a,6.57,c),r.target.position.set(a*.75,0,c*.24)}),this.scenery=J2(this.pitch,e,this.venue,!el);const t=d2(e,this.venue);t.color.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());const n=p2(t,this.venue);this.pitch.add(n),this.grass=void 0;const i=ls("ground");i?new Rp().load(i,r=>{var o;if(!this.alive||n.parent!==this.pitch){r.dispose();return}r.colorSpace=Tt,(o=n.material.map)==null||o.dispose(),n.material.map=r},void 0,()=>{}):this.venue!=="street"&&(this.grass=m2(t,el?9e3:3e4),this.pitch.add(this.grass)),this.goals=[-1,1].map(r=>new s2(e,r));for(const r of this.goals)this.pitch.add(r.group)}adapt(e){var n;if(document.hidden||e>.09||(this.slowTime=Y.lerp(this.slowTime,e,.03),++this.frames<150||this.slowTime<.0245))return;this.frames=0;const t=(n=this.grass)==null?void 0:n.geometry;t&&t.instanceCount>5e3?t.instanceCount=Math.round(t.instanceCount/2):this.renderer.getPixelRatio()>.85&&(this.renderer.setPixelRatio(Math.max(.8,this.renderer.getPixelRatio()*.8)),this.renderer.setSize(this.size.x,this.size.y,!1))}lineup(e){var i;((i=this.stage)==null?void 0:i.format)!==e.format&&(this.stage=structuredClone(e));const t=this.stage,n=Ot[e.format].count;for(const r of t.players){if(r.team!==0)continue;const o=l2(r.id,n);Object.assign(r,{x:o.x,z:2+o.z,facing:Math.PI/2,vx:0,vz:0,move:"run",animation:0})}return Object.assign(t.ball,{x:.42,y:.33,z:2.75,owner:0,vx:0,vy:0,vz:0}),t}rebuild(e){for(const n of[...this.rigs,...this.referee?[this.referee]:[]])n.dispose();il(this.players),this.players.clear(),this.board.rebuild(e),this.format=e.format;const t=Ot[e.format];this.rebuildPitch(t),this.rigs=e.players.map(n=>{const i=new xf(n,n.id%t.count+1);this.players.add(i.root);const r=ls(n.team===0?"playerTeal":"playerOrange");return r&&this.model(r).then(o=>{this.alive&&this.rigs[n.id]===i&&i.setModel(ef(o))}).catch(()=>{}),i}),this.referee=t.count>=5?new xf(this.official,0,!0):void 0,this.referee&&this.players.add(this.referee.root),this.board.show()}reset(){this.lastTick=-1,this.lastEvent=0,this.camera.reset(),this.fx.clear(),this.board.show(),this.previousPause=0,this.excitement=0,this.previousRestart=!1,this.replaying=!1}render(e,t,n,i=!1,r){var T,w,E,R;const o=r!==void 0;if(!this.size.x)return;this.format!==e.format&&(this.rebuild(e),this.reset()),o!==this.replaying&&(this.camera.reset(),this.fx.clear(),this.replaying=o),o||(e.tick<this.lastTick&&this.reset(),this.lastTick=e.tick),i&&(e=this.lineup(e)),this.adapt(n);const a=r?n*r.rate:n;this.scenery&&(this.scenery.nearSide.visible=o);const{ball:c,event:l}=e;(!o&&e.round!==this.previousRound||!o&&this.previousPause>0&&!e.pause&&(l==null?void 0:l.kind)==="goal")&&this.board.show(),o||(this.previousRound=e.round,this.previousPause=e.pause);const h=!o&&l&&l.id>this.lastEvent,u=h?l.actor:void 0,d=h&&l.point?{...c,...l.point}:c;h&&(this.lastEvent=l.id,this.fx.impact(l.kind,d),this.audio.samples[l.kind]=ls(l.kind),this.audio.play(l.kind),(l.kind==="bicycle"||l.kind==="goal"||l.kind==="shot")&&this.camera.accent()),h&&(this.excitement=Math.max(this.excitement,{goal:1.25,bicycle:.95,save:.7,shot:.62}[l.kind]??0)),(l==null?void 0:l.kind)==="goal"&&e.pause>0&&(this.excitement=Math.max(this.excitement,.95)),this.excitement=Math.max(0,this.excitement-n*.34);const f=this.flight.apply(e,d,n,r==null?void 0:r.after);for(const b of this.goals)b.update(f,a);if(this.fx.update(d,n),!this.fx.hitstop||u!==void 0||e.tick<2){this.ball.position.set(f.x,Y.lerp(.2,f.y,Y.smoothstep(f.y,.33,.75)),f.z),this.ball.rotation.x+=c.vz*a*2.6,this.ball.rotation.z-=c.vx*a*2.6,this.shadow.scale.setScalar(.55+Math.min(1.6,f.y*.24)),this.shadow.position.set(f.x,.034,f.z);for(const C of e.players)this.rigs[C.id].update(C,a,C.id===u,d,i&&C.team===0);nl(this.primary,i||o?void 0:e.players[t]),nl(this.secondary,i||o||this.secondPlayer===null?void 0:e.players[this.secondPlayer]);const b=(l==null?void 0:l.receiver)===void 0?void 0:e.players[l.receiver],M=!i&&!o&&!e.pause&&c.owner===null&&(b==null?void 0:b.team)===((T=e.players[t])==null?void 0:T.team)&&(b==null?void 0:b.id)!==t&&(b==null?void 0:b.id)!==this.secondPlayer&&l&&e.tick-l.id<65;nl(this.receiving,M?b:void 0)}this.board.update(e,n,!o&&!i),r?this.camera.updateReplay(e,r):this.camera.update(e,t,n,this.fx.shake,i),this.camera.lens.updateMatrixWorld(),yf(this.primary,this.camera.lens,this.markerProjection),yf(this.secondary,this.camera.lens,this.markerProjection),this.dusk=Y.lerp(this.dusk,Number(this.night),1-Math.exp(-n*2.1)),this.sky.position.copy(this.camera.lens.position),this.world.background.lerpColors(this.sky.material.uniforms.hazeDay.value,Sb,this.dusk),this.world.fog.color.copy(this.world.background);const m=ns[this.venue];this.sun.color.lerpColors(this.daylight,wb,this.dusk),this.sun.intensity=Y.lerp(m.power*(1-ft.uWet.value*.45-ft.uSnow.value*.25),.36,this.dusk),this.ambient.color.lerpColors(this.skylight,this.duskSkylight,this.dusk),this.ambient.groundColor.lerpColors(this.bounce,Tb,this.dusk),this.ambient.intensity=Y.lerp(1.28,1.35,this.dusk)*(1-ft.uWet.value*.12),this.fill.intensity=Y.lerp(.24,.71,this.dusk),this.floodlights.forEach((b,M)=>{const C=M===0||M===3;b.intensity=Y.lerp(0,C?170:140,this.dusk)}),(w=this.scenery)==null||w.setDusk(this.dusk),(E=this.scenery)==null||E.life.update(a,c.x,c.z,Math.min(1.25,this.excitement)),this.audio.update(n,{venue:this.venue,excitement:this.excitement,dusk:this.dusk,rain:ft.uWet.value,lobby:i,replay:o,traffic:a>0?(R=this.scenery)==null?void 0:R.life.traffic(this.camera.focus.x):void 0});const g=(b,M)=>Y.damp(b,Number(M),1.4,n);ft.uTime.value+=n,ft.uDusk.value=this.dusk,ft.uSnow.value=g(ft.uSnow.value,this.weather.mode==="snow"),ft.uWet.value=g(ft.uWet.value,this.weather.mode==="rain");const x=this.camera.focus;ft.uCenter.value.set(x.x,x.z-(i?2:5));const p=ft.uPushers.value,_=[...e.players].sort((b,M)=>Math.hypot(b.x-x.x,b.z-x.z)-Math.hypot(M.x-x.x,M.z-x.z));p[0].set(f.x,f.y<.8?.42:.01,f.z);for(let b=1;b<p.length;b++){const M=_[b-1];M?p[b].set(M.x,.4,M.z):p[b].set(999,.01,999)}Zr.uTime.value=ft.uTime.value,Zr.uExcite.value=Y.damp(Zr.uExcite.value,Math.min(1,this.excitement),7,n);const v=Math.round(c.x*4)/4,y=Math.round((c.z-3)*4)/4;if(this.sun.target.position.set(v,0,y),this.sun.position.set(v+m.azimuth,m.height,y+m.setback),this.weather.update(n,c.x,c.z),e.restart&&!this.previousRestart&&this.audio.whistle(),this.previousRestart=!!e.restart,this.referee){const b=this.official,M=Ot[e.format];this.referee.root.visible=!i;const C=Y.clamp(c.x-3,-M.length*.43,M.length*.43),U=Y.clamp(c.z-5.8,-M.width*.42,M.width*.42);b.vx=Y.clamp((C-b.x)*2,-5,5),b.vz=Y.clamp((U-b.z)*2,-5,5),b.x+=b.vx*n,b.z+=b.vz*n,b.facing=Math.atan2(c.z-b.z,c.x-b.x),this.referee.update(b,a,!1,c)}this.renderer.render(this.world,this.camera.lens)}screenPoint(e){var i;const t=(i=this.rigs[e])==null?void 0:i.root;if(!t)return;const n=this.markerProjection.copy(t.position);return n.y=2.25,n.project(this.camera.lens),{x:(n.x*.5+.5)*this.size.x,y:(.5-n.y*.5)*this.size.y}}dispose(){this.alive=!1,this.observer.disconnect();for(const e of[...this.rigs,...this.referee?[this.referee]:[]])e.dispose();this.board.dispose(),il(this.world),this.fx.dispose(),this.weather.dispose(),this.audio.dispose(),this.renderer.dispose(),this.renderer.domElement.remove(),this.markerOverlay.remove()}}function Zp(s){try{return localStorage.getItem("mykicks."+s)}catch{return null}}function Jp(s,e){try{localStorage.setItem("mykicks."+s,e)}catch{}}const sl=4*Kt,Ab=Math.round(1.6*Kt),Rb=Math.round(.35*Kt),Cb=Math.round(1.1*Kt),Pb=1.1,Lb=1.15,Ib=8,Aa=["cinema","tv","goal","ball","free"],rl=["auto",1,.5,.25],zi=(s,e,t)=>s+(e-s)*t,da=(s,e,t)=>Math.min(t,Math.max(e,s));function Db(s,e,t){const n=Math.atan2(Math.sin(e.facing-s.facing),Math.cos(e.facing-s.facing));return{...s,facing:s.facing+n*t,x:zi(s.x,e.x,t),z:zi(s.z,e.z,t),vx:zi(s.vx,e.vx,t),vz:zi(s.vz,e.vz,t),animation:s.move===e.move?zi(s.animation,e.animation,t):s.animation}}class kb{constructor(){D(this,"library",[]);D(this,"angle","cinema");D(this,"speed","auto");D(this,"playing",!0);D(this,"engaged",!1);D(this,"orbit",{yaw:.5,pitch:.28,zoom:9});D(this,"history",[]);D(this,"marks",[]);D(this,"lastEvent",0);D(this,"pending");D(this,"clip");D(this,"cursor",0);D(this,"reveal",0);D(this,"rate",0)}get active(){return this.clip!==void 0}get visible(){return this.active&&this.reveal<=0}get current(){return this.clip}get index(){return this.clip?this.library.indexOf(this.clip):-1}get length(){return this.clip?this.clip.end-this.clip.start+this.clip.tail:1}get progress(){return this.cursor/this.length}place(e){return this.clip?da((e.tick-this.clip.start)/this.length,0,1):0}get cameraShot(){const e=this.clip;return{team:(e==null?void 0:e.team)??0,progress:this.progress,angle:this.angle,rate:this.rate,orbit:this.orbit,after:e?Math.max(0,this.cursor-(e.end-e.start))/Kt:0}}reset(){this.history=[],this.marks=[],this.lastEvent=0,this.pending=void 0,this.skip()}skip(){this.clip=void 0,this.cursor=0,this.reveal=0,this.rate=0,this.engaged=!1}record(e,t=!1){var c;const n=this.history.at(-1);if(n&&(e.tick<n.tick||e.round!==n.round||e.format!==n.format)&&this.reset(),((c=this.history.at(-1))==null?void 0:c.tick)===e.tick)return;const i=e.event,r=i&&i.id>this.lastEvent?i:void 0;r&&(this.lastEvent=r.id,this.marks.push({tick:r.id,kind:r.kind,team:r.team,actor:r.actor}));const o=(r==null?void 0:r.kind)==="goal"&&e.pause>0;if(!o&&(e.pause||e.restartTicks))return;this.history.length&&n&&e.tick-n.tick>Kt&&(this.history=[]),this.history.push({...e,event:null,score:[...e.score],ball:{...e.ball},players:e.players.map(l=>({...l}))});const a=e.tick-sl;for(;this.history.length>1&&this.history[1].tick<=a;)this.history.shift();if(this.marks=this.marks.filter(l=>l.tick>=a),o){this.pending=void 0;const l=this.marks.filter(u=>u.team===r.team&&(u.kind==="shot"||u.kind==="bicycle")).at(-1),h=this.save("goal",r.team,l==null?void 0:l.actor,e,t?Ab:sl);this.history=[],h&&this.play(h,Lb);return}if((r==null?void 0:r.kind)==="bicycle")this.pending={mark:this.marks.at(-1),score:[...e.score]};else if(this.pending&&e.tick>=this.pending.mark.tick+Cb){const{mark:l}=this.pending;this.pending=void 0,this.save("bicycle",l.team,l.actor,e,sl)}}save(e,t,n,i,r){const o=this.history[0],a=i.tick;if(!o||o.tick>a-Rb)return;const c=Math.max(o.tick,a-r),l={kind:e,team:t,scorer:n,score:[...i.score],frames:this.history.slice(),marks:this.marks.filter(h=>h.tick>=c).map(h=>({...h})),start:c,end:a,tail:e==="goal"?Pb*Kt:0};return this.library.push(l),this.library.length>Ib&&this.library.shift(),l}play(e,t=0){this.clip=e,this.cursor=0,this.reveal=t,this.playing=!0,this.engaged=!1}open(e){const t=this.library.at(e);return t?(this.play(t),this.engaged=!0,!0):!1}toggle(){this.engaged=!0,this.cursor>=this.length?(this.cursor=0,this.playing=!0):this.playing=!this.playing}restart(){this.engaged=!0,this.cursor=0,this.playing=!0}seek(e){this.engaged=!0,this.playing=!1,this.cursor=da(e,0,1)*this.length}step(e){this.engaged=!0,this.playing=!1,this.cursor=da(Math.round(this.cursor)+e,0,this.length)}cycleSpeed(){this.engaged=!0,this.speed=rl[(rl.indexOf(this.speed)+1)%rl.length]}setAngle(e){this.engaged=!0,this.angle=e}cycleAngle(){this.setAngle(Aa[(Aa.indexOf(this.angle)+1)%Aa.length])}playbackRate(e){if(this.speed!=="auto")return this.speed;const t=e.start+this.cursor,n=e.marks.filter(i=>i.kind==="shot"||i.kind==="bicycle").at(-1);return n&&t>n.tick-10&&t<n.tick+9?.3:e.kind==="goal"&&t>e.end-8&&t<=e.end?.4:.8}draw(e){const t=this.clip;if(!t)return null;const n=Math.max(0,e);if(this.reveal>0)return this.reveal-=n,null;if(this.rate=this.playing&&this.cursor<this.length?this.playbackRate(t):0,this.cursor=Math.min(this.length,this.cursor+n*this.rate*Kt),this.playing&&this.cursor>=this.length){if(!this.engaged)return this.skip(),null;this.playing=!1}const i=t.start+this.cursor,r=t.frames[t.frames.length-1];if(i>=r.tick)return t.kind==="goal"?{...r,pause:1,event:{id:r.tick,kind:"goal",team:t.team}}:r;const o=Math.max(1,t.frames.findIndex(h=>h.tick>i)),a=t.frames[o-1],c=t.frames[o],l=da((i-a.tick)/(c.tick-a.tick),0,1);return{...a,players:a.players.map((h,u)=>Db(h,c.players[u],l)),ball:{...a.ball,x:zi(a.ball.x,c.ball.x,l),y:zi(a.ball.y,c.ball.y,l),z:zi(a.ball.z,c.ball.z,l)}}}}function Nb(s=0){var t;const e=[...((t=navigator.getGamepads)==null?void 0:t.call(navigator))??[]].filter(n=>n==null?void 0:n.connected)[s];return/054c|playstation|dualshock|dualsense/i.test((e==null?void 0:e.id)??"")?{pass:"✕",shot:"○",chip:"L1",dash:"R1",thru:"L2"}:{pass:"A",shot:"B",chip:"LB",dash:"RB",thru:"LT"}}function Ub(s,e){const t=Math.hypot(s,e);if(t<.2)return{x:0,z:0};const n=Math.min(1,(t-.2)/.8)/t;return{x:s*n,z:e*n}}function Qp(s){var r;const e=[...((r=navigator.getGamepads)==null?void 0:r.call(navigator))??[]].filter(o=>o==null?void 0:o.connected)[s];if(!e)return Qn;const t=o=>{var a,c;return!!((a=e.buttons[o])!=null&&a.pressed||(((c=e.buttons[o])==null?void 0:c.value)??0)>.4)},n=Number(t(15))-Number(t(14)),i=Number(t(13))-Number(t(12));return{...Ub(n||e.axes[0]||0,i||e.axes[1]||0),buttons:(t(1)?ot.shot:0)|(t(0)?ot.pass:0)|(t(4)?ot.chip:0)|(t(5)?ot.dash:0)|(t(6)?ot.thru:0)}}const Ob={keys:{left:["KeyA","ArrowLeft"],right:["KeyD","ArrowRight"],up:["KeyW","ArrowUp"],down:["KeyS","ArrowDown"],shot:["KeyJ","Space"],pass:["KeyK"],chip:["KeyL"],dash:["ShiftLeft","ShiftRight"],thru:["KeyI"]},teal:{left:["KeyA"],right:["KeyD"],up:["KeyW"],down:["KeyS"],shot:["KeyF"],pass:["KeyG"],chip:["KeyH"],dash:["ShiftLeft"],thru:["KeyT"]},orange:{left:["ArrowLeft"],right:["ArrowRight"],up:["ArrowUp"],down:["ArrowDown"],shot:["KeyJ"],pass:["KeyK"],chip:["KeyL"],dash:["ShiftRight"],thru:["KeyI"]}};class Fb{constructor(){D(this,"down",new Set);D(this,"latched",{keys:new Set,teal:new Set,orange:new Set});D(this,"abort",new AbortController);D(this,"maps",structuredClone(Ob));D(this,"enabled",new Set);D(this,"capture",!0);D(this,"active",!1);var t;const e={signal:this.abort.signal};this.use(["keys"]),window.addEventListener("keydown",n=>{if(!this.active||n.ctrlKey||n.metaKey||n.altKey||!this.enabled.has(n.code))return;const i=n.target;if(!(i instanceof HTMLElement&&(i.isContentEditable||i.closest('input,textarea,select,dialog,[role="dialog"]')||n.code==="Space"&&i.closest("button")))){if(this.capture&&n.preventDefault(),!n.repeat&&!this.down.has(n.code))for(const r of Object.values(this.latched))r.add(n.code);this.down.add(n.code)}},e),window.addEventListener("keyup",n=>this.down.delete(n.code),e),window.addEventListener("blur",()=>this.clear(),e),window.addEventListener("pagehide",()=>this.clear(),e),(t=screen.orientation)==null||t.addEventListener("change",()=>this.clear(),e),matchMedia("(orientation: portrait)").addEventListener("change",()=>this.clear(),e),document.addEventListener("visibilitychange",()=>{document.hidden&&this.clear()},e)}use(e){this.enabled=new Set(e.flatMap(t=>Object.values(this.maps[t]).flat())),this.clear()}remap(e,t,n){this.maps[e][t]=[n]}uses(e){return this.enabled.has(e)}label(e,t){const n=this.maps[e][t][0];return{ShiftLeft:"⇧",ShiftRight:"⇧",Space:"␣",Enter:"↵",Tab:"⇥",Backspace:"⌫",ArrowUp:"↑",ArrowDown:"↓",ArrowLeft:"←",ArrowRight:"→",ControlLeft:"Ctrl",ControlRight:"Ctrl",AltLeft:"Alt",AltRight:"Alt",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\",Minus:"-",Equal:"=",Backquote:"`"}[n]??n.replace(/^(Key|Digit|Numpad)/,"")}clear(){this.down.clear();for(const e of Object.values(this.latched))e.clear()}read(e){const t=r=>this.maps[e][r].some(o=>this.down.has(o)),n=this.latched[e],i=Object.keys(ot).reduce((r,o)=>{const a=t(o)||this.maps[e][o].some(c=>n.has(c));return r|(a?ot[o]:0)},0);return n.clear(),{x:Number(t("right"))-Number(t("left")),z:Number(t("down"))-Number(t("up")),buttons:i}}destroy(){this.abort.abort()}}const nr="#17273d",ir="#fff6e0";function e0(s,e){let t="";for(let n=0;n<e;n++){const i=n/e*Math.PI*2,r=s(i);t+=(n?"L":"M")+(50+Math.sin(i)*r).toFixed(1)+" "+(50-Math.cos(i)*r).toFixed(1)}return t+"z"}const $n=(s,e,t)=>e0(n=>{const i=Math.PI*2/e,r=((n+t)%i+i)%i-i/2;return s*Math.cos(i/2)/Math.cos(r)*.55+s*.45},72),_f=(s,e,t)=>e0(n=>{const i=Math.round(n/Math.PI*t);return i%2?e:s*(i%4?1:.93)},t*2),fa=(s,e=8)=>`<path d="${s}" stroke="${nr}" stroke-width="${e+6}"/><path d="${s}" stroke="${ir}" stroke-width="${e}"/>`,Xs=(s,e=ir)=>`<path d="${s}" fill="${e}" stroke="${nr}" stroke-width="3.500"/>`,Ra=(s,e,t)=>`<g transform="translate(${s} ${e}) scale(${t/20})"><circle r="20" fill="#fffdf3"/><g fill="${nr}"><path d="m0-8 7.600 5.500-2.900 9h-9.400l-2.900-9z"/><path d="m-7-18.700 7 4.200 7-4.200a20 20 0 0 0-14 0zM19.900-2l-5 4.500 2.300 7.900A20 20 0 0 0 19.900-2zM-19.900-2l5 4.500-2.300 7.900A20 20 0 0 1-19.900-2zM5.500 19.200l2-7.300 7.300-.4a20 20 0 0 1-9.300 7.700zM-5.500 19.200l-2-7.300-7.300-.4a20 20 0 0 0 9.300 7.700z"/></g><path d="M0-8v-6.500M7.600-2.500l7.300 5M4.700 6.500l2.800 5.400M-4.700 6.500l-2.800 5.400M-7.600-2.500l-7.300 5" stroke="${nr}" stroke-width="1.800"/><circle r="20" stroke="${nr}" stroke-width="${70/t}"/></g>`,zb={shot:{fill:"#f0592b",back:_f(50,41,14),front:_f(45,35,14),art:fa("M15 40h20M10 52h22M17 64h17",4)+Ra(57,48,20)},pass:{fill:"#ffc928",back:$n(49,7,.3),front:$n(43,7,.5),art:fa("M25 55c14 1 30-5 41-20")+Xs("M53 25 78 21 75 47z")+Ra(26,53,9.5)},thru:{fill:"#35a7a5",back:$n(49,8,.1),front:$n(43,8,.35),art:fa("M17 46h45")+Xs("M59 29 84 46 59 63z")+Xs("M41 14l8 18H33z","#f0592b")+Xs("M41 57l7 13H34z","#f0592b")},dash:{fill:"#8fd9f0",back:$n(49,6,.2),front:$n(43,6,.45),art:Xs("M58 12 27 50h18l-7 24 35-38H54z","#ffd034")},chip:{fill:"#ff9db3",back:$n(49,9,.4),front:$n(43,9,.1),art:fa("M25 55C28 16 65 14 69 44")+Xs("M55 42 83 40 71 63z")+Ra(25,55,9.5)}},fo=(s,e)=>`<svg class="${s}" viewBox="0 0 100 100" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,Bb=s=>{const{fill:e,back:t,front:n,art:i}=zb[s];return fo("touch-paper",`<path d="${t}" fill="${ir}"/><path class="cut" d="${n}" fill="${e}"/>`)+fo("touch-art",i)},Hb="M50 7.500 57.500 17h-15z",Gb=fo("touch-paper",`<path d="${$n(49.5,14,.1)}" fill="${ir}"/><path d="${$n(45,14,.3)}" fill="#3f9150"/>`)+fo("touch-art",`<g stroke="${ir}" stroke-width="1.800"><circle cx="50" cy="50" r="27"/><path d="M50 21v5M50 74v5"/><path d="M23 50h54" opacity=".55"/></g>`+[0,90,180,270].map(s=>`<path d="${Hb}" fill="${ir}" stroke="${nr}" stroke-width="2" transform="rotate(${s} 50 50)"/>`).join("")),Vb=fo("touch-art",Ra(50,50,46)),Wb=["dash","thru","chip","pass","shot"];class Xb{constructor(e){D(this,"panel",document.createElement("div"));D(this,"stick",document.createElement("div"));D(this,"knob",document.createElement("span"));D(this,"abort",new AbortController);D(this,"active",new Map);D(this,"keys",new Map);D(this,"latched",0);D(this,"stickPointer",null);D(this,"x",0);D(this,"z",0);var i;const t={signal:this.abort.signal};this.panel.className="touch-controls",this.panel.hidden=!0,this.stick.className="touch-stick",this.stick.setAttribute("aria-label","Cần điều hướng"),this.knob.className="touch-knob",this.knob.innerHTML=Vb,this.stick.innerHTML=Gb,this.stick.append(this.knob);const n=document.createElement("div");n.className="touch-actions";for(const r of Wb){const o=document.createElement("button");o.type="button",o.className="touch-button touch-"+r,o.innerHTML=Bb(r);const a=document.createElement("span");a.textContent=r.toUpperCase();const c=document.createElement("kbd");c.hidden=!0,o.append(a,c),o.setAttribute("aria-label",r.toUpperCase()),o.addEventListener("click",l=>{l.detail===0&&(this.latched|=ot[r])},t),o.addEventListener("pointerdown",l=>{l.button===0&&(l.preventDefault(),Mf(o,l.pointerId)&&(this.active.set(l.pointerId,r),this.latched|=ot[r],this.refreshButtons()))},t),o.addEventListener("lostpointercapture",l=>this.release(l.pointerId),t),o.addEventListener("contextmenu",l=>l.preventDefault(),t),this.keys.set(r,o),n.append(o)}this.stick.addEventListener("pointerdown",r=>{r.button!==0||this.stickPointer!==null||(r.preventDefault(),Mf(this.stick,r.pointerId)&&(this.stickPointer=r.pointerId,this.move(r)))},t),this.stick.addEventListener("pointermove",r=>this.move(r),t),this.stick.addEventListener("lostpointercapture",r=>this.release(r.pointerId),t),window.addEventListener("pointerup",r=>this.release(r.pointerId),t),window.addEventListener("pointercancel",r=>this.release(r.pointerId),t),this.stick.addEventListener("contextmenu",r=>r.preventDefault(),t);for(const r of["blur","resize","orientationchange","pagehide"])window.addEventListener(r,()=>this.clear(),t);(i=screen.orientation)==null||i.addEventListener("change",()=>this.clear(),t),document.addEventListener("visibilitychange",()=>{document.hidden&&this.clear()},t),matchMedia("(orientation: portrait)").addEventListener("change",()=>this.clear(),t),this.panel.append(this.stick,n),e.append(this.panel),this.options("left",56)}release(e){e===this.stickPointer&&this.clearStick(),this.active.delete(e)&&this.refreshButtons()}move(e){if(e.pointerId!==this.stickPointer)return;const t=this.stick.getBoundingClientRect();if(!t.width)return;const n=t.width*.36,i=e.clientX-t.left-t.width/2,r=e.clientY-t.top-t.height/2,o=Math.max(Math.hypot(i,r),n);this.x=i/o,this.z=r/o,this.knob.style.translate=this.x*n+"px "+this.z*n+"px"}clearStick(){const e=this.stickPointer;this.stickPointer=null,this.x=this.z=0,this.knob.style.translate="",e!==null&&this.stick.hasPointerCapture(e)&&this.stick.releasePointerCapture(e)}refreshButtons(){const e=new Set(this.active.values());for(const[t,n]of this.keys)n.classList.toggle("pressed",e.has(t))}setVisible(e){this.panel.hidden=!e,e||this.clear()}options(e,t){this.clear(),this.panel.dataset.side=e,this.panel.style.setProperty("--touch-size",_t(Number.isFinite(t)?t:56,42,76)+"px")}label(e){for(const[t,n]of this.keys){const i=n.querySelector("kbd");i.textContent=e(t),i.hidden=!i.textContent}}read(){let e=this.latched;this.latched=0;for(const t of this.active.values())e|=ot[t];return{x:this.x,z:this.z,buttons:e}}clear(){this.clearStick();for(const[e,t]of this.active){const n=this.keys.get(t);n!=null&&n.hasPointerCapture(e)&&n.releasePointerCapture(e)}this.active.clear(),this.latched=0,this.refreshButtons()}destroy(){this.clear(),this.abort.abort(),this.panel.remove()}}function Mf(s,e){try{return s.setPointerCapture(e),!0}catch{return!1}}class qb{constructor(e){D(this,"keys",new Fb);D(this,"touch");D(this,"sequences",[0,0]);D(this,"enabled",!0);D(this,"touchOverlay",!1);D(this,"mode");D(this,"labelButtons",()=>{const e=this.mode==="gamepad"?Nb():void 0;this.touch.label(t=>this.mode==="touch"?"":e?e[t]:this.keys.label(this.mode==="2p"?"teal":"keys",t))});this.touch=new Xb(e),this.mode=matchMedia("(pointer: coarse)").matches?"touch":"keys",this.setMode(this.mode),this.setEnabled(!0);for(const t of["gamepadconnected","gamepaddisconnected"])window.addEventListener(t,this.labelButtons)}setMode(e){this.mode=e,this.keys.use(e==="2p"?["teal","orange"]:e==="keys"?["keys"]:[]),this.updateTouch(),this.labelButtons()}uses(e){return this.keys.uses(e)}setEnabled(e){this.enabled=e,this.keys.active=e,this.clear(),this.updateTouch()}setKeyCapture(e){this.keys.capture=e,this.keys.clear()}setTouchOverlay(e){this.touchOverlay=e,this.updateTouch()}updateTouch(){this.touch.setVisible(this.enabled&&(this.touchOverlay||this.mode==="touch"))}setTouchOptions(e,t){this.touch.options(e,t)}remap(e,t,n){this.keys.remap(this.mode==="2p"?e?"orange":"teal":"keys",t,n),this.setMode(this.mode)}clear(){this.keys.clear(),this.touch.clear()}sample(e=0){const t=e===1?1:0,n=++this.sequences[t];if(!this.enabled)return{...Qn,seq:n};const i=this.mode==="touch"?t?Qn:this.touch.read():this.mode==="gamepad"?Qp(t):this.mode==="2p"?this.keys.read(t?"orange":"teal"):t?Qn:this.keys.read("keys"),r=this.touchOverlay&&this.mode!=="touch"&&!t?this.touch.read():Qn,o=Math.hypot(r.x,r.z)>.12,a=o?r.x:i.x,c=o?r.z:i.z,l=Math.max(1,Math.hypot(a,c));return{x:a/l,z:c/l,buttons:i.buttons|r.buttons,seq:n}}destroy(){for(const e of["gamepadconnected","gamepaddisconnected"])window.removeEventListener(e,this.labelButtons);this.keys.destroy(),this.touch.destroy()}}const qs=4,bf=1e3/Kt,ol=6,Kb=25e3,jb=Kt*2,zr=(s,e,t)=>s+(e-s)*t,Oi=s=>s.remainingTicks>0&&s.pause===0;function Yb(){const s=new URL("/ws",location.href);return s.protocol=location.protocol==="https:"?"wss:":"ws:",s.href}class $b{constructor(e=Yb()){D(this,"status","idle");D(this,"code","");D(this,"error","");D(this,"player",null);D(this,"match",null);D(this,"skip",null);D(this,"voted",!1);D(this,"socket",null);D(this,"token","");D(this,"seq",0);D(this,"pending",[]);D(this,"frames",[]);D(this,"predicted",null);D(this,"receivedAt",0);D(this,"renderTick",0);D(this,"drawnAt",0);D(this,"correctionX",0);D(this,"correctionZ",0);D(this,"retryId",0);D(this,"handshakeId",0);D(this,"retryUntil",0);D(this,"retryDelay",300);this.url=e}create(e,t){this.disconnect(),this.connect({v:qs,type:"create",format:e,venue:t})}join(e){this.disconnect();const t=e.trim().toUpperCase();if(!/^[A-Z2-9]{6}$/.test(t)){this.fail("Mã phòng cần có 6 ký tự.");return}this.connect({v:qs,type:"join",code:t})}disconnect(){this.closeSocket(),window.clearTimeout(this.retryId),this.status="idle",this.error=this.code=this.token="",this.player=null,this.match=null,this.skip=null,this.voted=!1,this.predicted=null,this.frames=[],this.pending=[],this.seq=0,this.retryUntil=0,this.retryDelay=300}closeSocket(){window.clearTimeout(this.handshakeId);const e=this.socket;this.socket=null,e==null||e.close()}fail(e){this.closeSocket(),window.clearTimeout(this.retryId),this.status="offline",this.error=e,this.retryUntil=0}connect(e){const t=e.type==="join"&&!!e.token;window.clearTimeout(this.retryId),this.status=t?"reconnecting":"connecting",this.error="";let n;try{n=new WebSocket(this.url)}catch{this.fail("Địa chỉ máy chủ không hợp lệ.");return}this.socket=n,this.handshakeId=window.setTimeout(()=>{this.socket===n&&(this.closeSocket(),this.onDisconnect())},t?Math.min(4e3,Math.max(0,this.retryUntil-Date.now())):4e3),n.onopen=()=>{this.socket===n&&n.send(JSON.stringify(e))},n.onmessage=i=>{if(!(this.socket!==n||typeof i.data!="string"))try{this.receive(JSON.parse(i.data))}catch{this.fail("Phản hồi máy chủ không hợp lệ.")}},n.onclose=i=>{if(this.socket===n){if(this.closeSocket(),i.code===4001){this.fail("Phòng đã được mở ở một phiên khác.");return}this.onDisconnect()}}}onDisconnect(){if(!this.code||!this.token){this.fail("Không kết nối được máy chủ.");return}const e=Date.now();if(this.retryUntil||(this.retryUntil=e+Kb),e>=this.retryUntil){this.fail("Đã quá thời gian kết nối lại.");return}this.status="reconnecting",this.retryId=window.setTimeout(()=>{if(Date.now()>=this.retryUntil){this.fail("Đã quá thời gian kết nối lại.");return}this.connect({v:qs,type:"join",code:this.code,token:this.token})},Math.min(this.retryDelay,Math.max(80,this.retryUntil-e-350))),this.retryDelay=Math.min(2500,this.retryDelay*1.6)}receive(e){switch(e.type){case"error":this.fail(e.message);break;case"welcome":{const t=e.match.players.find(n=>n.id===e.player);if(e.v!==qs||!t){this.fail("Phiên bản máy chủ không tương thích.");return}window.clearTimeout(this.handshakeId),this.status="connected",this.code=e.code,this.token=e.token,this.player=e.player,this.seq=t.ack,this.pending=[],this.frames=[],this.predicted=null,this.retryUntil=0,this.retryDelay=300,this.accept(e.match);break}case"state":this.status==="connected"&&this.match&&e.match.tick>this.match.tick&&(this.accept(e.match),this.skip=e.skip??null,dl(e.match)||(this.voted=!1))}}accept(e){const t=e.players.find(l=>l.id===this.player);if(!t)return;const n=this.predicted,i=this.match!==null&&this.match.round!==e.round,r=!i&&Oi(e)&&this.match!==null&&Oi(this.match)&&this.frames.length>0;if(i&&(this.frames=[]),this.match=e,this.receivedAt=performance.now(),this.frames.length||(this.renderTick=e.tick-ol,this.drawnAt=this.receivedAt),this.frames.push(e),this.frames.length>9&&this.frames.shift(),this.pending=i||!Oi(e)?[]:this.pending.filter(l=>l.seq>t.ack),this.predicted={...t},Oi(e))for(const l of this.pending)pl(this.predicted,l,Ot[e.format],e.ball.owner===t.id);const o=n?n.x-this.predicted.x+this.correctionX:0,a=n?n.z-this.predicted.z+this.correctionZ:0,c=r&&Math.hypot(o,a)<2.5;this.correctionX=c?o:0,this.correctionZ=c?a:0}voteSkip(){const e=this.socket;this.voted||this.status!=="connected"||!this.match||!dl(this.match)||(e==null?void 0:e.readyState)!==WebSocket.OPEN||(this.voted=!0,e.send(JSON.stringify({v:qs,type:"skip"})))}update(e){const t=this.socket;if(this.status!=="connected"||!this.match||!t||t.readyState!==WebSocket.OPEN)return this.match;if(t.bufferedAmount>32768)return this.match;const n={...e,seq:++this.seq},i={v:qs,type:"input",input:n};return t.send(JSON.stringify(i)),this.predicted&&Oi(this.match)&&(this.pending.push(n),this.pending.length>jb&&this.pending.shift(),pl(this.predicted,n,Ot[this.match.format],this.match.ball.owner===this.player)),this.match}draw(){const e=this.match;if(!e||e.remainingTicks===0)return e;const t=performance.now(),n=Math.max(0,t-this.drawnAt);this.drawnAt=t;const i=Math.min(100,n)/bf,r=e.tick-ol+(t-this.receivedAt)/bf,o=_t((r-this.renderTick-i)*.12,-i*.22,i*.22);this.renderTick=Math.min(e.tick,Math.max(this.frames[0].tick-ol,this.renderTick+i+o));const a=Math.exp(-n/80);this.correctionX*=a,this.correctionZ*=a;const c=this.renderTick,l=this.frames.findIndex(p=>p.tick>=c),h=l<0?e:this.frames[l],u=l<0?e:this.frames[Math.max(0,l-1)],d=!!u.restart!=!!h.restart,f=u===h||d||u.pause>0&&h.pause===0?1:_t((c-u.tick)/(h.tick-u.tick),0,1),m=h.players.map((p,_)=>{if(p.id===this.player&&this.predicted&&Oi(h))return{...this.predicted,x:this.predicted.x+this.correctionX,z:this.predicted.z+this.correctionZ};const v=u.players[_],y=(v==null?void 0:v.id)===p.id?v:u.players.find(w=>w.id===p.id)??p,T=Math.atan2(Math.sin(p.facing-y.facing),Math.cos(p.facing-y.facing));return{...p,x:zr(y.x,p.x,f),z:zr(y.z,p.z,f),facing:y.facing+T*f}}),g={...h.ball,x:zr(u.ball.x,h.ball.x,f),y:zr(u.ball.y,h.ball.y,f),z:zr(u.ball.z,h.ball.z,f)},x=m.find(p=>p.id===this.player);return x&&e.ball.owner===this.player&&Oi(e)&&Oi(h)&&(g.owner=this.player,g.x=x.x+Math.cos(x.facing)*.68,g.z=x.z+Math.sin(x.facing)*.68,g.y=e.ball.y),{...h,players:m,ball:g}}}function Zb(s=document.documentElement){const e=matchMedia("(orientation: portrait)"),t=()=>{s.dataset.orientation=e.matches?"portrait":"landscape"};return t(),e.addEventListener("change",t),()=>e.removeEventListener("change",t)}/*! Capacitor: https://capacitorjs.com/ - MIT License */var mr;(function(s){s.Unimplemented="UNIMPLEMENTED",s.Unavailable="UNAVAILABLE"})(mr||(mr={}));class al extends Error{constructor(e,t,n){super(e),this.message=e,this.code=t,this.data=n}}const Jb=s=>{var e,t;return s!=null&&s.androidBridge?"android":!((t=(e=s==null?void 0:s.webkit)===null||e===void 0?void 0:e.messageHandlers)===null||t===void 0)&&t.bridge?"ios":"web"},Qb=s=>{const e=s.CapacitorCustomPlatform||null,t=s.Capacitor||{},n=t.Plugins=t.Plugins||{},i=()=>e!==null?e.name:Jb(s),r=()=>i()!=="web",o=u=>{const d=l.get(u);return!!(d!=null&&d.platforms.has(i())||a(u))},a=u=>{var d;return(d=t.PluginHeaders)===null||d===void 0?void 0:d.find(f=>f.name===u)},c=u=>s.console.error(u),l=new Map,h=(u,d={})=>{const f=l.get(u);if(f)return console.warn(`Capacitor plugin "${u}" already registered. Cannot register plugins twice.`),f.proxy;const m=i(),g=a(u);let x;const p=async()=>(!x&&m in d?x=typeof d[m]=="function"?x=await d[m]():x=d[m]:e!==null&&!x&&"web"in d&&(x=typeof d.web=="function"?x=await d.web():x=d.web),x),_=(R,b)=>{var M,C;if(g){const U=g==null?void 0:g.methods.find(N=>b===N.name);if(U)return U.rtype==="promise"?N=>t.nativePromise(u,b.toString(),N):(N,B)=>t.nativeCallback(u,b.toString(),N,B);if(R)return(M=R[b])===null||M===void 0?void 0:M.bind(R)}else{if(R)return(C=R[b])===null||C===void 0?void 0:C.bind(R);throw new al(`"${u}" plugin is not implemented on ${m}`,mr.Unimplemented)}},v=R=>{let b;const M=(...C)=>{const U=p().then(N=>{const B=_(N,R);if(B){const W=B(...C);return b=W==null?void 0:W.remove,W}else throw new al(`"${u}.${R}()" is not implemented on ${m}`,mr.Unimplemented)});return R==="addListener"&&(U.remove=async()=>b()),U};return M.toString=()=>`${R.toString()}() { [capacitor code] }`,Object.defineProperty(M,"name",{value:R,writable:!1,configurable:!1}),M},y=v("addListener"),T=v("removeListener"),w=(R,b)=>{const M=y({eventName:R},b),C=async()=>{const N=await M;T({eventName:R,callbackId:N},b)},U=new Promise(N=>M.then(()=>N({remove:C})));return U.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await C()},U},E=new Proxy({},{get(R,b){switch(b){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return g?w:y;case"removeListener":return T;default:return v(b)}}});return n[u]=E,l.set(u,{name:u,proxy:E,platforms:new Set([...Object.keys(d),...g?[m]:[]])}),E};return t.convertFileSrc||(t.convertFileSrc=u=>u),t.getPlatform=i,t.handleError=c,t.isNativePlatform=r,t.isPluginAvailable=o,t.registerPlugin=h,t.Exception=al,t.DEBUG=!!t.DEBUG,t.isLoggingEnabled=!!t.isLoggingEnabled,t},eS=s=>s.Capacitor=Qb(s),Ha=eS(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),cu=Ha.registerPlugin;class t0{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(e,t){let n=!1;this.listeners[e]||(this.listeners[e]=[],n=!0),this.listeners[e].push(t);const r=this.windowListeners[e];r&&!r.registered&&this.addWindowListener(r),n&&this.sendRetainedArgumentsForEvent(e);const o=async()=>this.removeListener(e,t);return Promise.resolve({remove:o})}async removeAllListeners(){this.listeners={};for(const e in this.windowListeners)this.removeWindowListener(this.windowListeners[e]);this.windowListeners={}}notifyListeners(e,t,n){const i=this.listeners[e];if(!i){if(n){let r=this.retainedEventArguments[e];r||(r=[]),r.push(t),this.retainedEventArguments[e]=r}return}i.forEach(r=>r(t))}hasListeners(e){var t;return!!(!((t=this.listeners[e])===null||t===void 0)&&t.length)}registerWindowListener(e,t){this.windowListeners[t]={registered:!1,windowEventName:e,pluginEventName:t,handler:n=>{this.notifyListeners(t,n)}}}unimplemented(e="not implemented"){return new Ha.Exception(e,mr.Unimplemented)}unavailable(e="not available"){return new Ha.Exception(e,mr.Unavailable)}async removeListener(e,t){const n=this.listeners[e];if(!n)return;const i=n.indexOf(t);this.listeners[e].splice(i,1),this.listeners[e].length||this.removeWindowListener(this.windowListeners[e])}addWindowListener(e){window.addEventListener(e.windowEventName,e.handler),e.registered=!0}removeWindowListener(e){e&&(window.removeEventListener(e.windowEventName,e.handler),e.registered=!1)}sendRetainedArgumentsForEvent(e){const t=this.retainedEventArguments[e];t&&(delete this.retainedEventArguments[e],t.forEach(n=>{this.notifyListeners(e,n)}))}}const Sf=s=>encodeURIComponent(s).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),wf=s=>s.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class tS extends t0{async getCookies(){const e=document.cookie,t={};return e.split(";").forEach(n=>{if(n.length<=0)return;let[i,r]=n.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");i=wf(i).trim(),r=wf(r).trim(),t[i]=r}),t}async setCookie(e){try{const t=Sf(e.key),n=Sf(e.value),i=e.expires?`; expires=${e.expires.replace("expires=","")}`:"",r=(e.path||"/").replace("path=",""),o=e.url!=null&&e.url.length>0?`domain=${e.url}`:"";document.cookie=`${t}=${n||""}${i}; path=${r}; ${o};`}catch(t){return Promise.reject(t)}}async deleteCookie(e){try{document.cookie=`${e.key}=; Max-Age=0`}catch(t){return Promise.reject(t)}}async clearCookies(){try{const e=document.cookie.split(";")||[];for(const t of e)document.cookie=t.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(e){return Promise.reject(e)}}async clearAllCookies(){try{await this.clearCookies()}catch(e){return Promise.reject(e)}}}cu("CapacitorCookies",{web:()=>new tS});const nS=async s=>new Promise((e,t)=>{const n=new FileReader;n.onload=()=>{const i=n.result;e(i.indexOf(",")>=0?i.split(",")[1]:i)},n.onerror=i=>t(i),n.readAsDataURL(s)}),iS=(s={})=>{const e=Object.keys(s);return Object.keys(s).map(i=>i.toLocaleLowerCase()).reduce((i,r,o)=>(i[r]=s[e[o]],i),{})},sS=(s,e=!0)=>s?Object.entries(s).reduce((n,i)=>{const[r,o]=i;let a,c;return Array.isArray(o)?(c="",o.forEach(l=>{a=e?encodeURIComponent(l):l,c+=`${r}=${a}&`}),c.slice(0,-1)):(a=e?encodeURIComponent(o):o,c=`${r}=${a}`),`${n}&${c}`},"").substr(1):null,rS=(s,e={})=>{const t=Object.assign({method:s.method||"GET",headers:s.headers},e),i=iS(s.headers)["content-type"]||"";if(typeof s.data=="string")t.body=s.data;else if(i.includes("application/x-www-form-urlencoded")){const r=new URLSearchParams;for(const[o,a]of Object.entries(s.data||{}))r.set(o,a);t.body=r.toString()}else if(i.includes("multipart/form-data")||s.data instanceof FormData){const r=new FormData;if(s.data instanceof FormData)s.data.forEach((a,c)=>{r.append(c,a)});else for(const a of Object.keys(s.data))r.append(a,s.data[a]);t.body=r;const o=new Headers(t.headers);o.delete("content-type"),t.headers=o}else(i.includes("application/json")||typeof s.data=="object")&&(t.body=JSON.stringify(s.data));return t};class oS extends t0{async request(e){const t=rS(e,e.webFetchExtra),n=sS(e.params,e.shouldEncodeUrlParams),i=n?`${e.url}?${n}`:e.url,r=await fetch(i,t),o=r.headers.get("content-type")||"";let{responseType:a="text"}=r.ok?e:{};o.includes("application/json")&&(a="json");let c,l;switch(a){case"arraybuffer":case"blob":l=await r.blob(),c=await nS(l);break;case"json":c=await r.json();break;case"document":case"text":default:c=await r.text()}const h={};return r.headers.forEach((u,d)=>{h[d]=u}),{data:c,headers:h,status:r.status,url:r.url}}async get(e){return this.request(Object.assign(Object.assign({},e),{method:"GET"}))}async post(e){return this.request(Object.assign(Object.assign({},e),{method:"POST"}))}async put(e){return this.request(Object.assign(Object.assign({},e),{method:"PUT"}))}async patch(e){return this.request(Object.assign(Object.assign({},e),{method:"PATCH"}))}async delete(e){return this.request(Object.assign(Object.assign({},e),{method:"DELETE"}))}}cu("CapacitorHttp",{web:()=>new oS});var Jr;(function(s){s.Heavy="HEAVY",s.Medium="MEDIUM",s.Light="LIGHT"})(Jr||(Jr={}));var mh;(function(s){s.Success="SUCCESS",s.Warning="WARNING",s.Error="ERROR"})(mh||(mh={}));const Tf=cu("Haptics",{web:()=>T0(()=>import("./web-Bhx5w26S.js"),__vite__mapDeps([0,1]),import.meta.url).then(s=>new s.HapticsWeb)});async function aS(s){var e;if(Ha.isNativePlatform())try{if(s==="goal")await Tf.notification({type:mh.Success});else{const t=s==="tap"?Jr.Light:s==="bicycle"?Jr.Heavy:Jr.Medium;await Tf.impact({style:t})}return}catch{}try{(e=navigator.vibrate)==null||e.call(navigator,s==="goal"?[35,50,45]:s==="tap"?10:s==="bicycle"?38:24)}catch{}}const n0={vi:"Tiếng Việt",en:"English",th:"ไทย","zh-CN":"简体中文",ko:"한국어",es:"Español"},lu=Object.keys(n0),i0=new Map(`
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
Êm mắt|Steady|นิ่ง|平稳|안정|Estable
Toàn sân|Whole pitch|ทั้งสนาม|全场|경기장 전체|Campo entero
Bám bóng|Chase|ตามบอล|追球|공 따라가기|Persecución
Đổi góc nhìn|Change view|เปลี่ยนมุมมอง|切换视角|시점 변경|Cambiar vista
Xoay ngang|Turn sideways|หมุนแนวนอน|横屏|가로로 돌리기|Girar en horizontal
Tự bỏ qua|Auto-skip|ข้ามอัตโนมัติ|自动跳过|자동 건너뛰기|Saltar siempre
Tự bỏ qua phát lại|Auto-skip replays|ข้ามรีเพลย์อัตโนมัติ|自动跳过回放|리플레이 자동 건너뛰기|Saltar repeticiones
Bỏ qua phát lại {votes}/{need} · chờ người còn lại|Skip replay {votes}/{need} · waiting for the others|ข้ามรีเพลย์ {votes}/{need} · รอผู้เล่นอื่น|跳过回放 {votes}/{need} · 等待其他玩家|리플레이 건너뛰기 {votes}/{need} · 다른 플레이어 대기 중|Saltar repetición {votes}/{need} · esperando a los demás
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
`).map(s=>{const e=s.split("|");return[e[0],e]}));let po="vi";try{const s=localStorage.getItem("mykicks.language");s&&lu.includes(s)&&(po=s)}catch{}const gh=new Set,Ef=()=>po,cS=s=>i0.has(s);function hu(s){return gh.add(s),()=>gh.delete(s)}function lS(s){if(!(!lu.includes(s)||s===po)){po=s;try{localStorage.setItem("mykicks.language",s)}catch{}for(const e of gh)e()}}function ut(s,e={}){var n;return(((n=i0.get(s))==null?void 0:n[lu.indexOf(po)])||s).replace(/\{(\w+)\}/g,(i,r)=>Object.hasOwn(e,r)?String(e[r]):i)}function hS(s){const e={"Room not found.":"Không tìm thấy phòng.","Room is full.":"Phòng đã đầy.","Room limit reached.":"Máy chủ đã đạt giới hạn số phòng.","This connection is already in a room.":"Kết nối này đã ở trong một phòng.","Reconnect window expired.":"Đã quá thời gian kết nối lại.","Invalid message or protocol version.":"Thông điệp hoặc phiên bản giao thức không hợp lệ.","Mã phòng cần có 6 ký tự.":"Mã phòng cần đủ 6 ký tự."};return Object.hasOwn(e,s)?e[s]:s}function uS(s,e){if(!("serviceWorker"in navigator))return;const t=document.createElement("aside");t.className="update-banner",t.hidden=!0;const n=document.createElement("span"),i=document.createElement("button");i.type="button",t.append(n,i),s.append(t);let r=null,o=!1;const a=()=>{if(t.setAttribute("aria-label",ut("Cập nhật game")),i.textContent=ut("Cập nhật"),!r)return;const l=e();t.hidden=!1,i.disabled=l||o,n.textContent=ut(l?"Có bản mới. Bạn có thể cập nhật khi rời trận.":"Bản mới đã sẵn sàng.")};hu(a),i.addEventListener("click",()=>{!r||e()||o||(o=!0,a(),r.postMessage({type:"SKIP_WAITING"}))}),navigator.serviceWorker.addEventListener("controllerchange",()=>{o&&(sr()?window.parent:window).location.reload()});const c=l=>{const h=()=>{l.waiting&&navigator.serviceWorker.controller&&(r=l.waiting,a())};l.addEventListener("updatefound",()=>{var u;(u=l.installing)==null||u.addEventListener("statechange",h)}),h()};navigator.serviceWorker.register(new URL("sw.js",document.baseURI),{updateViaCache:"none"}).then(c).catch(()=>t.remove()),window.setInterval(a,500)}const dS={shot:'<path d="M3 10h7M2 16h6M4 22h6"/><circle cx="20" cy="16" r="9"/><path class="solid" d="m20 11.5 4.2 3-1.6 5h-5.2l-1.6-5z"/><path d="M20 7.2v4M28.4 13.4l-4 1.2M25.4 23l-2.6-3.4M14.6 23l2.6-3.4M11.6 13.4l4 1.2"/>',pass:'<circle class="solid" cx="6" cy="22" r="3.6"/><path d="M11 21c5-1 9-4 13-10"/><path d="m16.500 10.500 8.500-1.500.5 8.500"/>',chip:'<circle class="solid" cx="6" cy="25" r="3.4"/><path d="M7 19C9 5 23 3 25 21"/><path d="m19.500 17 5.700 5.500 4-6.700"/>',thru:'<path d="M10 5v7M10 20v7M20 5v4M20 23v4"/><path d="M3 16h24"/><path d="m21 10 6.500 6-6.500 6"/>',dash:'<path class="solid" d="M18.500 2 7 18h7.500L12 30 25 12.500h-7.800z"/>',sound:'<path class="solid" d="M4 12h5l8-6v20l-8-6H4z"/><path d="M21.500 11.500c2.600 2.500 2.600 6.500 0 9M25.500 8c4.600 4.500 4.600 11.500 0 16"/>',mute:'<path class="solid" d="M4 12h5l8-6v20l-8-6H4z"/><path d="m22 12 7 8M29 12l-7 8"/>',sun:'<circle class="solid" cx="16" cy="16" r="5.500"/><path d="M16 3v4M16 25v4M3 16h4M25 16h4M6.800 6.800l2.800 2.800M22.400 22.400l2.800 2.800M25.200 6.800l-2.800 2.800M9.600 22.400l-2.800 2.800"/>',moon:'<path class="solid" d="M25.500 19.500A11 11 0 0 1 12 6a11 11 0 1 0 13.500 13.500z"/>',rain:'<path class="solid" d="M9 18a5 5 0 0 1 .6-9.900A7 7 0 0 1 23 9.500a4.400 4.400 0 0 1 .4 8.500z"/><path d="m10 22-2 5M17 22l-2 5M24 22l-2 5"/>',snow:'<path d="M16 3v26M4.700 9.500l22.600 13M27.300 9.500 4.700 22.500M12 5l4 3.500L20 5M12 27l4-3.500 4 3.500"/>',expand:'<path d="M4 12V4h8M20 4h8v8M28 20v8h-8M12 28H4v-8"/>',close:'<path d="m7 7 18 18M25 7 7 25"/>',settings:'<path d="M4 9h13M25 9h3M4 23h3M15 23h13"/><circle class="solid" cx="21" cy="9" r="3.600"/><circle class="solid" cx="11" cy="23" r="3.600"/>',replay:'<path d="M6 16a10.500 10.500 0 1 0 3.500-7.800"/><path d="M9 2.500 8.800 9l6.500.3"/><path class="solid" d="m13.500 11.500 8 4.700-8 4.700z"/>',restart:'<path d="M6 16a10.500 10.500 0 1 0 3.500-7.800"/><path d="M9 2.500 8.800 9l6.500.3"/>',play:'<path class="solid" d="m9 5 18 11L9 27z"/>',pause:'<path class="solid" d="M8 5h5v22H8zM19 5h5v22h-5z"/>',back:'<path class="solid" d="M20 6 7 16l13 10z"/><path d="M26 6v20"/>',forward:'<path class="solid" d="m12 6 13 10-13 10z"/><path d="M6 6v20"/>',camera:'<rect x="3" y="9" width="18" height="15" rx="3"/><path class="solid" d="m21 14 8-4v13l-8-4z"/>',turn:'<rect x="3" y="13" width="17" height="11" rx="2.500"/><path d="M14 5c7-1 13 4 13 12"/><path d="m22.500 13.500 4.500 4 3-5"/>',view:'<path d="M3 16c4-7 8.500-9.500 13-9.500S25 9 29 16c-4 7-8.500 9.500-13 9.500S7 23 3 16z"/><circle class="solid" cx="16" cy="16" r="4"/>',previous:'<path d="M20 5 9 16l11 11"/>',arrowBack:'<path d="M28 17c-7-2.500-14-2.500-22-.5"/><path d="M14 7.500 5 16.500l10 8"/>',arrowOn:'<path d="M4 17c7-2.500 14-2.500 22-.5"/><path d="m18 7.500 9 9-10 8"/>',next:'<path d="m12 5 11 11-11 11"/>'},qt=s=>`<svg class="icon" viewBox="0 0 32 32" aria-hidden="true">${dS[s]}</svg>`;function mo(s,e,t=""){const n=e+"|"+t;s.dataset.icon!==n&&(s.dataset.icon=n,s.innerHTML=qt(e),t&&s.append(t))}const fS={cinema:"Điện ảnh",tv:"Truyền hình",goal:"Sau khung thành",ball:"Theo bóng",free:"Tự do"},pS={shot:"dash",pass:"pass",chip:"chip",thru:"thru",bicycle:"restart",save:"close",goal:"shot"},mS=`
  <aside id="replay" class="replay" role="group" aria-label="Phát lại" hidden>
    <div class="replay-head">
      <button id="replay-previous" aria-label="Pha trước" title="Pha trước">${qt("previous")}</button>
      <strong id="replay-title"></strong>
      <button id="replay-next" aria-label="Pha sau" title="Pha sau">${qt("next")}</button>
    </div>
    <div class="replay-line">
      <div id="replay-marks" aria-hidden="true"></div>
      <input id="replay-seek" type="range" min="0" max="1000" value="0" aria-label="Tua đoạn phát lại">
    </div>
    <div class="replay-row">
      <button id="replay-restart" aria-label="Xem lại từ đầu" title="Xem lại từ đầu">${qt("restart")}</button>
      <button id="replay-back" aria-label="Lùi một khung hình" title="Lùi một khung hình">${qt("back")}</button>
      <button id="replay-play" class="replay-main" aria-label="Phát hoặc dừng" title="Phát hoặc dừng">${qt("pause")}</button>
      <button id="replay-forward" aria-label="Tiến một khung hình" title="Tiến một khung hình">${qt("forward")}</button>
      <button id="replay-speed" aria-label="Tốc độ phát" title="Tốc độ phát"></button>
      <button id="replay-angle" aria-label="Góc máy" title="Góc máy"></button>
      <button id="skip-replay" class="replay-skip"><span>Bỏ qua</span><b id="skip-votes"></b></button>
      <label class="replay-auto"><input id="auto-skip" type="checkbox"><span>Tự bỏ qua</span></label>
    </div>
  </aside>`;function gS(s,e,t){const n=s("replay-seek"),i=s("world"),r=(d,f)=>{s(d).onclick=f};r("replay-restart",()=>e.restart()),r("replay-back",()=>e.step(-1)),r("replay-forward",()=>e.step(1)),r("replay-play",()=>e.toggle()),r("replay-speed",()=>e.cycleSpeed()),r("replay-angle",()=>e.cycleAngle()),r("replay-previous",()=>e.open(Math.max(0,e.index-1))),r("replay-next",()=>e.open(Math.min(e.library.length-1,e.index+1))),r("skip-replay",t),n.oninput=()=>e.seek(Number(n.value)/1e3);const o={Space:()=>e.toggle(),KeyR:()=>e.restart(),KeyC:()=>e.cycleAngle(),KeyV:()=>e.cycleSpeed(),ArrowLeft:()=>e.step(-2),ArrowRight:()=>e.step(2),Escape:t,Enter:t};Aa.forEach((d,f)=>{o["Digit"+(f+1)]=()=>e.setAngle(d)}),window.addEventListener("keydown",d=>{if(!e.visible||d.ctrlKey||d.metaKey||d.altKey||document.querySelector("dialog[open]")||d.target instanceof HTMLButtonElement&&(d.code==="Enter"||d.code==="Space"))return;const f=o[d.code];f&&(d.preventDefault(),d.stopImmediatePropagation(),(!d.repeat||d.code.startsWith("Arrow"))&&f())},!0);const a=new Map,c=()=>{const[d,f]=[...a.values()];return Math.hypot(d.x-f.x,d.y-f.y)},l=d=>{e.orbit.zoom=Math.min(20,Math.max(3.5,e.orbit.zoom*d))};i.addEventListener("pointerdown",d=>{e.visible&&(a.set(d.pointerId,{x:d.clientX,y:d.clientY}),i.setPointerCapture(d.pointerId))}),i.addEventListener("pointermove",d=>{const f=a.get(d.pointerId);if(!f||!e.visible)return;const m=d.clientX-f.x,g=d.clientY-f.y;if(e.angle!=="free"){if(Math.hypot(m,g)<6)return;e.setAngle("free")}const x=a.size===2?c():0;if(a.set(d.pointerId,{x:d.clientX,y:d.clientY}),a.size===2)return l(x/Math.max(1,c()));e.orbit.yaw-=m*.0075,e.orbit.pitch=Math.min(1.35,Math.max(.05,e.orbit.pitch+g*.005))});for(const d of["pointerup","pointercancel"])i.addEventListener(d,f=>a.delete(f.pointerId));i.addEventListener("wheel",d=>{e.visible&&(d.preventDefault(),e.angle!=="free"&&e.setAngle("free"),l(Math.exp(d.deltaY*.001)))},{passive:!1});let h;const u=(d,f)=>{s(d).textContent!==f&&(s(d).textContent=f)};return()=>{const d=e.current,f=e.visible;if(s("replay").hidden=!f,s("replay-frame").hidden=!f,i.classList.toggle("replay-view",f),!d||!f){h=void 0,a.clear();return}h!==d&&(h=d,s("replay-marks").replaceChildren(...d.marks.map(x=>{const p=document.createElement("i");return p.innerHTML=qt(pS[x.kind]),p.dataset.team=String(x.team),p.style.left=e.place(x)*100+"%",p})));const m=d.frames[0].players.length/2,g=d.scorer===void 0?"":` #${d.scorer%m+1}`;u("replay-title",`${ut(d.kind==="goal"?"BÀN THẮNG":"MÓC BÓNG!")} · ${d.team?"ORANGE":"TEAL"}${g} · ${d.score.join("–")}`),s("replay-previous").disabled=e.index<=0,s("replay-next").disabled=e.index>=e.library.length-1,(document.activeElement!==n||e.playing)&&(n.value=String(Math.round(e.progress*1e3))),mo(s("replay-play"),e.playing?"pause":"play"),u("replay-speed",e.speed==="auto"?ut("Tự động"):e.speed+"×"),mo(s("replay-angle"),"camera",ut(fS[e.angle]))}}function xS(s){s.innerHTML=`
    <svg class="paper-filters" aria-hidden="true"><filter id="torn" x="-3%" y="-8%" width="106%" height="118%"><feTurbulence type="fractalNoise" baseFrequency=".055" numOctaves="3" seed="4"/><feDisplacementMap in="SourceGraphic" scale="7" xChannelSelector="R" yChannelSelector="G"/></filter><filter id="torn-scrap" x="-15%" y="-15%" width="130%" height="140%"><feTurbulence type="fractalNoise" baseFrequency=".075" numOctaves="3" seed="9"/><feDisplacementMap in="SourceGraphic" scale="6" xChannelSelector="R" yChannelSelector="G"/></filter></svg>
    <div class="world" id="world" aria-label="Sân bóng 3D"></div>
    <header class="top">
      <button class="wordmark" id="home" aria-label="myKicks, về sảnh"><img src="./icons/icon-192.png" alt=""><span><em>my</em>Kicks</span></button>
      <div class="score" id="score" aria-label="Tỉ số trận đấu"><span class="teal">00</span><b>:</b><span class="orange">00</span><time id="timer" aria-label="Thời gian còn lại">30:00</time><i class="clock-track" aria-hidden="true"><b id="clock-progress"></b></i></div>
      <div class="tools">
        <button id="highlights" title="Xem lại các bàn thắng" aria-label="Xem lại các bàn thắng" hidden>${qt("replay")}</button>
        <button id="view" title="Đổi góc nhìn" aria-label="Đổi góc nhìn" hidden>${qt("view")}</button>
        <button id="turn" title="Xoay ngang" aria-label="Xoay ngang" aria-pressed="false" hidden>${qt("turn")}</button>
        <button id="mute" title="Âm thanh" aria-label="Tắt âm thanh" aria-pressed="false">${qt("sound")}</button>
        <button id="night" title="Ngày đêm và thời tiết" aria-label="Ngày đêm và thời tiết" aria-haspopup="dialog">${qt("sun")}</button>
        <button id="fullscreen" title="Toàn màn hình" aria-label="Toàn màn hình" aria-pressed="false">${qt("expand")}</button>
        <button id="settings" title="Điều khiển" aria-label="Cài đặt điều khiển">${qt("settings")}</button>
      </div>
    </header>
    <div id="match-note" class="match-note" aria-live="polite"></div>
    <div id="identity" class="identity"></div>
    <div id="goal" class="goal" aria-live="polite" hidden></div>
    <nav id="round-end" class="round-end" aria-label="Kết thúc trận" hidden>
      <button type="button" id="round-back">${qt("arrowBack")}<span>Về sảnh</span></button>
      <button type="button" id="round-next"><span>Đá tiếp</span>${qt("arrowOn")}</button>
    </nav>
    <div id="replay-frame" class="replay-frame" aria-hidden="true" hidden><i></i><i></i><i></i><i></i><span>REPLAY</span></div>
    ${mS}
    <div id="skip-note" class="skip-note" role="status" hidden></div>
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
          <div class="formats">${Nf.map(p=>`<button type="button" data-format="${p}" aria-pressed="${p==="3v3"}">${p}</button>`).join("")}</div>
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
      <label>Camera <select id="camera"><option value="steady">Êm mắt</option><option value="wide">Toàn sân</option><option value="auto">Bám bóng</option><option value="close">Cận bóng</option></select></label>
      <label>Sơ đồ đội hình 3D <select id="formation-board"><option value="kickoff">Lúc giao bóng</option><option value="always">Luôn hiện</option><option value="off">Tắt</option></select></label>
      <label>Tự bỏ qua phát lại <input id="auto-skip-setting" type="checkbox"></label>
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
  `;const e=p=>s.querySelector("#"+p);{const p=document.createElement("label");p.className="venue language",p.append("Ngôn ngữ ");const _=document.createElement("select");_.dataset.language="";for(const[v,y]of Object.entries(n0))_.add(new Option(y,v));_.onchange=()=>lS(_.value),e("controls").querySelector("h2").after(p),p.append(_)}const t=[],n=document.createTreeWalker(s,NodeFilter.SHOW_TEXT);for(;n.nextNode();){const p=n.currentNode;cS(p.data.trim())&&t.push([p,p.data])}const i=[...s.querySelectorAll("[aria-label],[title],[placeholder]")].flatMap(p=>["aria-label","title","placeholder"].flatMap(_=>{const v=p.getAttribute(_);return v===null?[]:[{element:p,name:_,value:v}]}));let r="";const o=p=>{r=p,e("status").textContent=ut(hS(p))};function a(){document.documentElement.lang=Ef();for(const[p,_]of t)p.data=_.replace(_.trim(),ut(_.trim()));for(const{element:p,name:_,value:v}of i)p.setAttribute(_,ut(v));for(const p of s.querySelectorAll("[data-language]"))p.value=Ef();o(r)}hu(a),a();function c(p){s.querySelectorAll("[data-format]").forEach(_=>_.setAttribute("aria-pressed",String(_.dataset.format===p)))}function l(p,_=1){const v=Math.ceil(p.remainingTicks/Kt*_),y=e("timer"),T=[Math.floor(v/60),v%60].map(R=>String(R).padStart(2,"0")).join(":");y.textContent!==T&&(y.textContent=T),y.classList.toggle("urgent",v<=10);const w=gr(p.format,_);e("clock-progress").style.transform=`scaleX(${Math.max(0,Math.min(1,1-p.remainingTicks/w))})`;const E=[e("score").querySelector(".teal"),e("score").querySelector(".orange")];p.score.forEach((R,b)=>{const M=String(R).padStart(2,"0");E[b].textContent!==M&&(E[b].textContent=M)})}function h(p){var y,T;const _=e("goal");if(p.restartTicks>0){const[w,E]=p.score,b=(w===E?ut("Hòa"):ut("{team} thắng",{team:w>E?"Teal":"Orange"}))+" "+w+"–"+E+" · "+ut("Trận mới sau {seconds}s",{seconds:Math.ceil(p.restartTicks/Kt)});_.hidden=!1,_.textContent!==b&&(_.textContent=b);return}if(p.restart){const E=ut({throwIn:"Ném biên",corner:"Phạt góc",goalKick:"Phát bóng",offside:"Việt vị"}[p.restart.kind])+" · "+(p.restart.team===0?"Teal":"Orange");_.hidden=!1,_.textContent!==E&&(_.textContent=E);return}_.hidden=!(p.pause>0&&((y=p.event)==null?void 0:y.kind)==="goal");const v=ut("{team} GHI BÀN!",{team:((T=p.event)==null?void 0:T.team)===0?"TEAL":"ORANGE"});!_.hidden&&_.textContent!==v&&(_.textContent=v)}function u(p,_,v,y){var U,N;const T=((U=p.players[_])==null?void 0:U.team)===1?"Orange":"Teal",w=e("identity"),E=_%(p.players.length/2)+1,R=ru(((N=p.players[_])==null?void 0:N.team)??0,E-1).name,b=y===null?ut("Bạn")+" · "+R+" · "+T+" #"+E:"P1 · "+T+" #"+E+" / P2 · "+(T==="Teal"?"Orange":"Teal")+" #"+(y%(p.players.length/2)+1);w.textContent!==b&&(w.textContent=b);const M=v?p.format+" · "+v:p.format,C=e("match-note");C.textContent!==M&&(C.textContent=M)}function d(p,_,v){const y=e("action-callout");if(y.replaceChildren(p),v){const T=document.createElement("small");T.textContent=v,y.append(T)}_?y.dataset.kind=_:(delete y.dataset.kind,y.classList.remove("speech"))}function f(p){const _=e("action-callout");if(_.classList.toggle("speech",!!p),!p)return;const v=_.offsetWidth/2+8,y=_.offsetHeight+90;_.style.setProperty("--x",String(Math.round(Math.max(v,Math.min(s.clientWidth-v,p.x))))),_.style.setProperty("--y",String(Math.round(Math.max(y,Math.min(s.clientHeight-120,p.y)))))}function m(p,_,v){const y=p?p.join("/"):"",T=e("skip-note");if(e("skip-votes").textContent!==y&&(e("skip-votes").textContent=y),e("skip-replay").setAttribute("aria-pressed",String(!!p&&_)),T.hidden=!p||v,!p)return;const w=ut("Bỏ qua phát lại {votes}/{need} · chờ người còn lại",{votes:p[0],need:p[1]});T.textContent!==w&&(T.textContent=w)}function g(p){const _=e("round-end");if(_.hidden===p&&(_.hidden=!p,s.classList.toggle("round-over",p),p&&!matchMedia("(pointer: coarse)").matches&&e("round-next").focus({preventScroll:!0})),!p)return;const v=e("goal"),y=v.offsetTop+v.offsetHeight+"px";_.style.top!==y&&(_.style.top=y)}function x(p,_,v){e("lobby").hidden=p,e("touch").hidden=!(p&&_),e("hints").hidden=!(p&&!_),e("hints").replaceChildren(...v.map(([y,T],w)=>{const E=document.createElement("span"),R=document.createElement("kbd");E.classList.toggle("move",w===0),R.textContent=y,E.append(R);const b=T.toLowerCase();return["shot","pass","chip","dash","thru"].includes(b)&&E.insertAdjacentHTML("beforeend",qt(b)),E.append(T),E})),e("match-note").hidden=!p,s.classList.toggle("playing",p)}return{el:e,status:o,select:c,score:l,celebration:h,note:u,say:d,pointBubble:f,roundEnd:g,skipVotes:m,showMatch:x}}const So=[["First Touch","Khống chế bóng và giữ quyền kiểm soát."],["Dribbling","Dẫn bóng qua khoảng trống."],["PASS","Chuyền chính xác cho đồng đội."],["THRU","Chọc khe vào khoảng trống phía trước."],["CHIP","Tạo đường bóng bổng vượt đối thủ."],["DASH","Tăng tốc và tranh chấp bóng."],["SHOT","Đưa bóng vào khung thành."],["Combo","Kết hợp chuyền, chọc khe và dứt điểm."],["Bicycle Kick","Tự tâng bóng và thực hiện cú móc ngược."]],s0="mykicks.profile.v1",Ga=()=>new Date().toISOString().slice(0,10),cl=()=>({xp:0,wins:0,goals:0,bicycle:0,passes:0,chips:0,unlocked:["classic-kit","sunset-ball"],equipped:"classic-kit",drillStars:Array(9).fill(0),claimed:[],seasonPoints:0,season:Ga().slice(0,7),lastDaily:"",dailyProgress:0});function vS(){try{const s=localStorage.getItem(s0);if(!s)return cl();const e=JSON.parse(s),t={...cl(),...e};return t.drillStars=Array.from({length:9},(n,i)=>{var r;return Math.max(0,Math.min(3,((r=e.drillStars)==null?void 0:r[i])??0))}),t.season!==Ga().slice(0,7)&&(t.season=Ga().slice(0,7),t.seasonPoints=0),t}catch{return cl()}}function wo(s){try{localStorage.setItem(s0,JSON.stringify(s))}catch{}}function yS(s){const e=Ga();return s.lastDaily===e||s.dailyProgress<3?!1:(s.lastDaily=e,s.dailyProgress=0,s.xp+=100,s.seasonPoints+=50,s.unlocked.includes("gold-trail")||s.unlocked.push("gold-trail"),wo(s),!0)}function _S(s){return Math.floor(s.xp/250)+1}function MS(s){return s.xp%250}const Q=xS(document.querySelector("#app")),xh=Q.el("mode"),Ti=Q.el("controls"),To=Q.el("atmosphere"),go=Q.el("touch-overlay");go.checked=!0;const r0=Q.el("stick"),o0=Q.el("size"),a0=Q.el("join"),bS=a0.querySelector("input"),pn=new qb(Q.el("touch")),nt=new $b,wt=new kb,SS=gS(Q.el,wt,()=>uu());function vh(){var s;wt.skip(),ze==="local"&&((s=je.event)==null?void 0:s.kind)==="goal"&&je.pause>1&&!Mi&&(je.pause=1)}function uu(){ze==="online"&&nt.match&&dl(nt.match)?nt.voteSkip():vh()}const Af=[Q.el("auto-skip"),Q.el("auto-skip-setting")];let hs=Zp("autoSkip")==="on";for(const s of Af)s.checked=hs,s.onchange=()=>{hs=s.checked;for(const e of Af)e.checked=hs;Jp("autoSkip",hs?"on":"off"),s.blur(),hs&&wt.visible&&uu()};Q.el("highlights").onclick=()=>{wt.visible?uu():wt.open(-1)};Zb();let kt;try{kt=new Eb(Q.el("world"))}catch(s){throw Q.status("Cần WebGL để hiển thị sân 3D. Thử bật tăng tốc đồ họa trong trình duyệt."),s}let Ln="3v3",ze="lobby",je=Wa(Ln),gn=matchMedia("(pointer: coarse)").matches?"touch":"keys",yh=!1,os=!1,xo=0,vi=0,ll,Eo=!1,ln=je,Zt=Ot[Ln].count-1,fs=null;const Ne=vS();let c0="street",Ut=null,yi=!1,js=0,du=0,_h=0,Mi=!1,Mh=!1;const Qr=6;let bh=1800*Kt/Qr,Va=!1,Sh=0;function Ao(){Q.el("career-level").textContent=`LV ${_S(Ne)}`,Q.el("career-xp").style.width=`${MS(Ne)/250*100}%`,Q.el("career-stats").textContent=`${Ne.xp} XP · ${Ne.wins} thắng · ${Ne.goals} bàn`;const s=[Ne.goals>=1?"First Goal":null,Ne.bicycle>=1?"Bicycle Specialist":null,Ne.wins>=5?"Five Wins":null,Ne.goals>=10?"Goal Machine":null].filter(Boolean);Q.el("achievement-list").textContent=`🏅 ${s.length?s.join(" · "):"Chưa có huy hiệu"}
⚽ ${Ne.goals} bàn · 🚲 ${Ne.bicycle} Bicycle Kick · 🎯 ${Ne.passes} chuyền · 🥇 ${Ne.chips} CHIP`,Q.el("season-rank").textContent=`Season ${Ne.season} · ${Ne.seasonPoints} điểm · Hạng ${Ne.seasonPoints>=500?"Vàng":Ne.seasonPoints>=200?"Bạc":"Đồng"}`,Q.el("collection").textContent=`Bộ sưu tập đã mở: ${Ne.unlocked.join(", ")}`;const e=Q.el("cosmetic"),t=[["classic-kit","Classic Kit"],["sunset-ball","Sunset Ball"],["champion-kit","Champion Kit · 10 bàn"],["neon-boots","Neon Boots · 250 XP"],["gold-trail","Gold Trail · Daily"]];e.replaceChildren(...t.map(([i,r])=>{const o=new Option(r,i);return o.disabled=!Ne.unlocked.includes(i),o})),e.value=Ne.equipped,Q.el("daily-task").textContent=`Daily: Ghi 3 bàn (${Math.min(3,Ne.dailyProgress)}/3) · Thưởng 100 XP + Gold Trail${Ne.lastDaily===new Date().toISOString().slice(0,10)?" · Đã nhận":""}`;const n=Q.el("drill");So.forEach((i,r)=>{n.options[r].text=`${String(r+1).padStart(2,"0")} · ${i[0]} ${"★".repeat(Ne.drillStars[r])}${"☆".repeat(3-Ne.drillStars[r])}`})}Ao();$p(Ne.equipped);kt.setBallStyle(Ne.equipped);kt.setTrailStyle(Ne.equipped);Q.el("cosmetic").onchange=s=>{const e=s.currentTarget.value;Ne.unlocked.includes(e)&&(Ne.equipped=e,$p(e),kt.setBallStyle(e),kt.setTrailStyle(e),wo(Ne),Ao())};Q.el("training-open").onclick=()=>{Q.el("training-panel").hidden=!Q.el("training-panel").hidden,Q.el("club-panel").hidden=!0};Q.el("club-open").onclick=()=>{Q.el("club-panel").hidden=!Q.el("club-panel").hidden,Q.el("training-panel").hidden=!0};Q.el("drill").onchange=s=>{const e=Number(s.currentTarget.value);Q.el("drill-description").textContent=So[e][1]};Q.el("training-start").onclick=()=>{Ut=Number(Q.el("drill").value),yi=!1,du=performance.now(),Q.status(`Training ${String(Ut+1).padStart(2,"0")}: ${So[Ut][0]} · Hoàn thành mục tiêu để nhận 3 sao.`),pu()};Q.el("difficulty").onchange=s=>c0=s.currentTarget.value;uS(Q.el("updates"),()=>ze==="local"||ze==="online"||ze==="connecting");xh.value=gn;pn.setMode(gn);pn.setTouchOverlay(go.checked);Q.showMatch(!1,!1,[]);const wS=()=>gn==="2p"?[["WASD","Teal"],["F G H T","Shot · Pass · Chip · Thru"],["↑ ← ↓ →","Orange"],["J K L I","Shot · Pass · Chip · Thru"]]:gn==="gamepad"?[["L-STICK",ut("Di chuyển")],["A","Pass"],["B","Shot"],["LB","Chip"],["RB","Dash"],["LT","Thru"]]:[["WASD",ut("Di chuyển")],["J","Shot"],["K","Pass"],["L","Chip"],["SHIFT","Dash"],["I","Thru"]];function l0(){const s=Q.el("turn"),e=sr();s.hidden=!(e!=null&&e.upright)||ze==="lobby"||ze==="connecting",s.setAttribute("aria-pressed",String(!!(e!=null&&e.turned)))}sr()&&(sr().onchange=l0);Q.el("turn").onclick=()=>{var s;return(s=sr())==null?void 0:s.toggle()};const Sn=()=>{var t;const s=ze==="local"||ze==="online",e=s&&!Ti.open&&!To.open;(t=sr())==null||t.setPlaying(s),Q.el("view").hidden=!s,l0(),pn.setEnabled(e),Q.showMatch(s,e&&(gn==="touch"||go.checked),wS())};go.onchange=()=>{pn.setTouchOverlay(go.checked),Sn()};const Rf=Q.el("key-capture");Rf.onchange=()=>pn.setKeyCapture(Rf.checked);const br=Q.el("match-note");br.tabIndex=0;br.role="button";br.title=ut("Sao chép mã phòng khi chơi online");const h0=async()=>{if(!(ze!=="online"||!nt.code))try{await navigator.clipboard.writeText(nt.code)}catch{Ti.open||Ti.showModal(),Sn();const s=Q.el("room-code");s.hidden=!1,s.textContent=ut("Mã phòng {code}",{code:nt.code})}};br.addEventListener("click",()=>void h0());br.addEventListener("keydown",s=>{(s.key==="Enter"||s.key===" ")&&h0()});function fu(){wt.reset(),nt.disconnect(),ze="lobby",kt.reset(),Eo=!1,xo=0,vi=0,Q.status(""),Mi=!1,Ut=null,je=Wa(Ln,vs.value),ln=je,Zt=Ot[Ln].count-1,Zn=null,Sn(),Q.el("goal").hidden=!0}function pu(){if(wt.reset(),nt.disconnect(),kt.unlockAudio(),kt.reset(),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),Eo=!1,je=Wa(Ln,vs.value),bh=gr(Ln,Qr),Zt=Ot[Ln].count-1,Ut===0){const s=je.players[Zt];je.ball.owner=null,je.ball.x=s.x+1.35,je.ball.z=s.z+.35,je.ball.lock=10}Zn=null,ze="local",xo=0,_h=0,je.round,Mi=!1,Mh=!1,Va=!1,js=0,vi=0,Sn()}function u0(s){wt.reset(),kt.unlockAudio(),ze="connecting",Mi=!1,Sh=0,Eo=!1,Q.status("Đang kết nối…"),s?nt.join(s):nt.create(Ln,vs.value)}for(const s of document.querySelectorAll("[data-format]"))s.onclick=()=>{const e=s.dataset.format;Nf.includes(e)&&(Ln=e,je=Wa(Ln,vs.value),Zt=Ot[Ln].count-1,Q.select(Ln))};Q.el("solo").onclick=pu;Q.el("home").onclick=fu;function d0(){Ut!==null&&(yi=!1,du=performance.now()),pu()}Q.el("round-back").onclick=fu;Q.el("round-next").onclick=d0;let Ca=!1;function TS(){const s=Qp(0).buttons;s?Ca&&s&ot.pass?d0():Ca&&s&ot.shot&&fu():Ca=!0}Q.el("create").onclick=()=>u0();a0.onsubmit=s=>{s.preventDefault();const e=bS.value.trim().toUpperCase();if(!/^[A-Z2-9]{6}$/.test(e))return Q.status("Mã phòng cần đủ 6 ký tự.");u0(e)};Q.el("night").onclick=()=>{To.showModal(),Sn()};To.addEventListener("close",Sn);const Cf=Q.el("daylight");Cf.onchange=()=>{yh=Cf.value==="night",kt.setNight(yh),f0()};function f0(){const s=Q.el("weather").value;mo(Q.el("night"),s==="rain"?"rain":s==="snow"?"snow":yh?"moon":"sun")}const Vr=Q.el("fullscreen"),qi=E0(),pa=qi.documentElement,Pa=qi;function wh(){return qi.fullscreenElement??Pa.webkitFullscreenElement}function rc(){const s=!!wh()||document.documentElement.classList.contains("expanded-game");Vr.setAttribute("aria-pressed",String(s));const e=ut(s?"Thoát toàn màn hình":"Toàn màn hình");Vr.title=e,Vr.setAttribute("aria-label",e),mo(Vr,s?"close":"expand")}Vr.onclick=async()=>{var s;try{wh()?qi.exitFullscreen?await qi.exitFullscreen():(s=Pa.webkitExitFullscreen)==null||s.call(Pa):document.documentElement.classList.contains("expanded-game")?document.documentElement.classList.remove("expanded-game"):pa.requestFullscreen&&qi.fullscreenEnabled?await pa.requestFullscreen():pa.webkitRequestFullscreen?pa.webkitRequestFullscreen():document.documentElement.classList.add("expanded-game")}catch{wh()||document.documentElement.classList.toggle("expanded-game")}rc()};qi.addEventListener("fullscreenchange",rc);qi.addEventListener("webkitfullscreenchange",rc);Q.el("mute").onclick=()=>{os=!os,kt.setMuted(os),mo(Q.el("mute"),os?"mute":"sound"),Q.el("mute").setAttribute("aria-pressed",String(os)),Q.el("mute").setAttribute("aria-label",ut(os?"Bật âm thanh":"Tắt âm thanh"))};Q.el("settings").onclick=()=>{kt.unlockAudio(),Q.el("room-code").hidden=ze!=="online",Q.el("room-code").textContent=ut("Mã phòng {code}",{code:nt.code}),Ti.showModal(),Sn()};const vo=Q.el("camera");function mu(s){vo.value=s,kt.setCamera(s),Jp("camera",s)}vo.onchange=()=>mu(vo.value);mu(Sa.find(s=>s===Zp("camera"))??"steady");function p0(){mu(Sa[(Sa.indexOf(vo.value)+1)%Sa.length]),Q.say(ut(vo.selectedOptions[0].text)),vi=performance.now()+1100}Q.el("view").onclick=p0;window.addEventListener("keydown",s=>{s.code!=="KeyC"||s.repeat||s.ctrlKey||s.metaKey||s.altKey||ze!=="local"&&ze!=="online"||Ti.open||To.open||pn.uses("KeyC")||p0()});const Pf=Q.el("music");Pf.onchange=()=>kt.setMusic(Pf.checked);const Lf=Q.el("formation-board");Lf.onchange=()=>kt.setFormationBoard(Lf.value);const If=Q.el("weather");If.onchange=()=>{kt.setWeather(If.value),f0()};xh.onchange=()=>{gn=xh.value,pn.setMode(gn),Ro(),Sn()};function m0(){pn.setTouchOptions(r0.value==="right"?"right":"left",Number(o0.value))}r0.onchange=m0;o0.oninput=m0;const hl=Q.el("remaps");function Ro(){if(fs=null,hl.replaceChildren(),gn!=="keys"&&gn!=="2p")return;const s=["shot","pass","chip","dash","thru"];for(let e=0;e<(gn==="2p"?2:1);e++)for(const t of s){const n=document.createElement("button"),i=(gn==="2p"?e?"Orange ":"Teal ":"")+t.toUpperCase();n.textContent=i,n.onclick=()=>{fs&&Ro();const r=[...hl.querySelectorAll("button")].find(o=>o.textContent===i)??n;fs={slot:e,action:t,button:r},r.textContent=ut("Nhấn phím…")},hl.append(n)}}window.addEventListener("keydown",s=>{if(!Ti.open||!fs||s.code==="Escape")return;s.preventDefault(),s.stopImmediatePropagation();const{slot:e,action:t}=fs;pn.remap(e,t,s.code),Ro()},!0);Ti.addEventListener("close",()=>{Ro(),Sn()});Ro();Sn();hu(()=>{rc(),br.title=ut("Sao chép mã phòng khi chơi online"),Q.el("mute").setAttribute("aria-label",ut(os?"Bật âm thanh":"Tắt âm thanh")),Q.el("room-code").textContent=ut("Mã phòng {code}",{code:nt.code}),fs&&(fs.button.textContent=ut("Nhấn phím…"))});let Df=performance.now(),Zn=null;const vs=Q.el("venue");vs.onchange=()=>kt.setVenue(vs.value);let ul=0;const ES=()=>{var a,c,l;if(Mi){gn==="gamepad"&&!wt.active&&!Ti.open&&!To.open&&TS();return}if(Ca=!1,ze==="local"&&wt.active){pn.sample();return}const s=Ti.open?void 0:pn.sample(),e=(wt.active||ln.pause>0)&&s?{...Qn,seq:s.seq}:s;if(ze==="connecting"||ze==="online"){if(nt.update(e??{x:0,z:0,buttons:0,seq:0}),ze==="online"&&nt.match&&nt.match.remainingTicks>0&&nt.match.remainingTicks<=gr(nt.match.format)/2&&Sh!==nt.match.round&&(Sh=nt.match.round,Q.say("HẾT HIỆP 1 · BẮT ĐẦU HIỆP 2"),Q.el("action-callout").hidden=!1,vi=performance.now()+2600),nt.status==="connected"&&ze==="connecting"&&nt.player!==null)kt.reset(),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),ze="online",nt.match&&(vs.value=nt.match.venue,kt.setVenue(nt.match.venue)),Zt=nt.player,xo=((c=(a=nt.match)==null?void 0:a.event)==null?void 0:c.id)??0,Sn();else if(nt.status==="offline"){const h=ze==="online",u=nt.match,d=nt.error;h&&u?(je=structuredClone(u),ze="local",Eo=!0,Sn()):(ze="lobby",Sn(),Q.status(d||"Không thể kết nối. Có thể chơi với máy."))}}if(ze!=="local")return;const t=new Map,n=e??Qn;t.set(Zt,n);let i=Qn;if(gn==="2p"||gn==="gamepad"&&[...((l=navigator.getGamepads)==null?void 0:l.call(navigator))??[]].filter(h=>h==null?void 0:h.connected).length>1){const h=Ot[je.format].count;Zn??(Zn=je.players[Zt].team===0?h*2-1:h-1),i=pn.sample(1),t.set(Zn,i)}else Zn=null;const r=je.remainingTicks;if(I0(je,D0(je,t,c0)),r>0&&je.remainingTicks===0&&(kf(),Mi=!0,pn.setEnabled(!1),Q.say(je.finishReason==="firstToFive"?"FIRST TO 5 · KẾT THÚC ROUND!":"HẾT GIỜ · FULL TIME"),Q.el("action-callout").hidden=!1,vi=performance.now()+3e3),!Va&&r>bh/2&&je.remainingTicks<=bh/2&&je.remainingTicks>0&&(Va=!0,Q.say("HẾT HIỆP 1 · BẮT ĐẦU HIỆP 2"),Q.el("action-callout").hidden=!1,vi=performance.now()+2600),je.event&&je.event.id>_h){_h=je.event.id;const h=je.event,u=h.team===je.players[Zt].team;if(u&&h.kind==="goal"&&(Ne.goals++,Ne.xp+=15,Ne.dailyProgress++),u&&h.kind==="bicycle"&&(Ne.bicycle++,Ne.xp+=35),u&&h.kind==="pass"&&(Ne.passes++,Ne.xp+=2),u&&h.kind==="chip"&&(Ne.chips++,Ne.xp+=3),u&&Ut===7&&!yi){const d=["pass","thru","shot"];h.kind===d[js]&&(js++,js===d.length?ma():Q.status(`Combo ${js}/3 · tiếp tục ${d[js].toUpperCase()}`))}else if(u&&Ut!==null&&!yi&&Ut>=2){const d=["pass","thru","chip","shot","shot","bicycle"][Ut-2];h.kind===d&&ma()}yS(Ne)&&Q.status("Daily Challenge hoàn thành! Đã nhận 100 XP và Gold Trail."),wo(Ne),Ao(),Math.max(...je.score)>=5&&(Mi=!0,pn.setEnabled(!1),kf(),Q.say("FIRST TO 5 · KẾT THÚC ROUND!"),Q.el("action-callout").hidden=!1,vi=performance.now()+3e3)}Ut===0&&!yi&&je.ball.owner===Zt&&ma(),Ut===1&&!yi&&(n.buttons&8)!==0&&Math.hypot(je.players[Zt].vx,je.players[Zt].vz)>5&&ma();const o=je.ball.owner===null?void 0:je.players[je.ball.owner];o&&!o.keeper&&!je.pause&&(o.team===je.players[Zt].team&&o.id!==Zt?(o.held=n.buttons,Zt=o.id):Zn!==null&&o.team===je.players[Zn].team&&o.id!==Zn&&(o.held=i.buttons,Zn=o.id))};function ma(){if(Ut===null||yi)return;yi=!0;const s=(performance.now()-du)/1e3,e=s<=15?3:s<=35?2:1;Ne.drillStars[Ut]=Math.max(Ne.drillStars[Ut],e);const t=e*25;Ne.xp+=t,Ne.seasonPoints+=e*10,Ut===8&&!Ne.unlocked.includes("bicycle-legend")&&Ne.unlocked.push("bicycle-legend"),wo(Ne),Ao(),Q.status(`Hoàn thành Training ${Ut+1}: ${So[Ut][0]} · ${e} sao · +${t} XP`)}function kf(){if(Mh)return;Mh=!0;const s=je.score[0]>je.score[1];Ne.wins+=Number(s),Ne.xp+=40+Number(s)*40,Ne.seasonPoints+=je.score[0]*10+Number(s)*30,wo(Ne),Ao()}function g0(s){const e=Math.min(.1,(s-Df)/1e3);for(Df=s,ul+=e;ul>=1/Kt;)ES(),ul-=1/Kt;(ze==="local"||ze==="lobby"||ze==="connecting")&&(ln=je),ze==="online"&&(ln=nt.draw()??ln);const t=ze==="local"?Zn:null,n=ze==="local"||ze==="online",i=ze==="online"?nt.match??ln:ln;ze==="online"&&wt.active&&!i.pause&&i.remainingTicks>0&&wt.skip(),n&&wt.record(i,ze==="online"),hs&&ze==="online"&&wt.active&&!wt.engaged&&(nt.voteSkip(),wt.skip());const r=wt.active;let o=wt.draw(e);hs&&wt.visible&&!wt.engaged&&(vh(),o=null),r&&!wt.active&&vh(),ze==="online"&&!wt.active&&nt.voteSkip();const a=ze==="online"?nt.skip:null,c=!!(a&&a[1]>1&&a[0]>0);Q.skipVotes(c?a:null,nt.voted,wt.visible||(a==null?void 0:a[0])===(a==null?void 0:a[1])),SS();const l=wt.library.length>0&&(ze!=="online"||i.pause>0||i.remainingTicks===0);Q.el("highlights").hidden=!l,document.documentElement.classList.toggle("reviewing",!!o),kt.setSecondPlayer(t),kt.render(o??ln,Zt,e,!n&&!o,o?wt.cameraShot:void 0),Q.score(ln,ze==="local"||ze==="online"?Qr:1);const h=Q.el("action-callout");if(h.hidden=!!o||s>vi||ze==="lobby"||ze==="connecting",ze==="local"||ze==="online"){Q.note(ln,Zt,ze==="online"?nt.status==="reconnecting"?ut("Đang kết nối lại…"):ut("Phòng {code}",{code:nt.code}):Eo?ut("Mất kết nối · Chơi với máy"):"",t),ze==="local"&&Ut!==null?Q.el("match-note").textContent=`TRAINING ${String(Ut+1).padStart(2,"0")} · ${So[Ut][0]} · ${yi?"3 ★":"Hoàn thành mục tiêu"}`:ze==="local"?Q.el("match-note").textContent+=` · HIỆP ${Va?"2":"1"}/2 · ĐỒNG HỒ ẢO ×${Qr}`:ze==="online"&&(Q.el("match-note").textContent+=` · HIỆP ${ln.remainingTicks<=gr(ln.format)/2?"2":"1"}/2 · ĐỒNG HỒ ẢO ×${Qr}`),o?Q.el("goal").hidden=!0:Q.celebration(ln),Mi&&(Q.el("goal").hidden=!1,Q.el("goal").textContent=je.finishReason==="firstToFive"?"FIRST TO 5 · KẾT THÚC ROUND!":"HẾT GIỜ · FULL TIME");const u=ln.event;if(u&&u.id>xo){xo=u.id;const d={pass:"CHUYỀN!",thru:"CHỌC KHE!",chip:"LỐP BÓNG!",shot:"SÚT!",save:"CẢN PHÁ!",bicycle:"MÓC BÓNG!"};if(u.kind!=="goal"&&(u.kind==="bicycle"||u.kind==="save"||u.actor===Zt)){const f=u.actor===void 0?0:u.actor%(ln.players.length/2);Q.say(ut(d[u.kind]),u.kind,u.actor===void 0?void 0:`${ru(u.team===1?1:0,f).name} #${f+1}`),ll=u.actor,vi=s+(u.kind==="bicycle"?1800:u.kind==="shot"?950:1100)}(u.kind==="goal"||u.kind==="bicycle"||u.kind==="shot")&&aS(u.kind),u.kind==="bicycle"&&Q.status("BICYCLE KICK! Highlight đã được ghi lại.")}}Q.roundEnd(ze==="local"&&Mi),!h.hidden&&h.dataset.kind&&Q.pointBubble(ll===void 0?void 0:kt.screenPoint(ll)),requestAnimationFrame(g0)}requestAnimationFrame(g0);const CS=Object.freeze(Object.defineProperty({__proto__:null},Symbol.toStringTag,{value:"Module"}));export{Jr as I,mh as N,t0 as W,CS as m};
