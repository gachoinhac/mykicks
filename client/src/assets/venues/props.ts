import * as T from 'three'
import {loft,place,Sculpt,tube,v} from '../../game/sculpt'

/** Things around the pitch. Each one stands on the ground at its own origin and faces +Z. */
export type PropId='drinkCart'|'breadCart'|'bench'|'campChair'|'picnic'|'cooler'|'bicycle'|'flags'|'bottles'|'parasol'
export const propNames:Record<PropId,string>={drinkCart:'Xe bán nước',breadCart:'Xe bánh mì',bench:'Ghế đá',campChair:'Ghế xếp',picnic:'Thảm picnic',cooler:'Thùng đá',bicycle:'Xe đạp',flags:'Cờ cổ vũ',bottles:'Bình nước',parasol:'Ô che nắng'}

const steel=0xb7bfc4,darkSteel=0x6b7278,rubber=0x2b2d32,iron=0x3b4046,cream=0xfff3dc,timber=0xb87a45,deepTimber=0x8f5a33
type Color=T.ColorRepresentation|((p:T.Vector3,out:T.Color)=>void)
type Point=[number,number,number]

/** Adds shapes in the prop's own space. */
export function kit(s:Sculpt,x:number,z:number,turn=0,y=0,scale=1) {
  const root=place(x,y,z,scale,scale,scale,0,turn)
  const add=(geometry:T.BufferGeometry,color:Color,at?:T.Matrix4)=>s.add(geometry,{color,at:at?root.clone().multiply(at):root})
  return {
    add,
    box:(px:number,py:number,pz:number,w:number,h:number,d:number,color:Color,rx=0,ry=0,rz=0)=>add(cube,color,place(px,py,pz,w,h,d,rx,ry,rz)),
    ball:(px:number,py:number,pz:number,rx:number,ry:number,rz:number,color:Color,pitch=0,yaw=0,roll=0)=>add(orb,color,place(px,py,pz,rx,ry,rz,pitch,yaw,roll)),
    rod:(points:Point[],radius:number|number[],color:Color,sides=6,flat=1)=>add(tube(points.map(p=>v(...p)),radius,sides,flat),color),
    can:(px:number,py:number,pz:number,top:number,bottom:number,h:number,color:Color,sides=14)=>add(new T.CylinderGeometry(top,bottom,h,sides),color,place(px,py,pz)),
  }
}
export type Kit=ReturnType<typeof kit>
const cube=new T.BoxGeometry(1,1,1),orb=new T.SphereGeometry(1,12,9)
/** Curved line through a few points, for bent metal. */
export const bent=(points:Point[],steps=12)=>new T.CatmullRomCurve3(points.map(p=>v(...p))).getPoints(steps).map(p=>p.toArray() as Point)

function spokedWheel(k:Kit,x:number,y:number,z:number,r:number,spokes=9) {
  k.add(new T.TorusGeometry(r,r*.095,8,30),rubber,place(x,y,z))
  k.add(new T.TorusGeometry(r*.88,r*.045,6,30),steel,place(x,y,z))
  for (let i=0;i<spokes;i++) {
    const a=i*Math.PI/spokes,c=Math.cos(a)*r*.88,q=Math.sin(a)*r*.88
    k.rod([[x-c,y-q,z],[x+c,y+q,z]],r*.014,steel,4)
  }
  k.add(new T.CylinderGeometry(r*.13,r*.13,r*.22,12),darkSteel,place(x,y,z,1,1,1,Math.PI/2))
}
function caster(k:Kit,x:number,z:number,top:number) {
  k.rod([[x,top,z],[x,.13,z]],.022,darkSteel)
  k.add(new T.CylinderGeometry(.085,.085,.045,14),rubber,place(x,.085,z,1,1,1,0,0,Math.PI/2))
  k.add(new T.CylinderGeometry(.040,.040,.052,10),steel,place(x,.085,z,1,1,1,0,0,Math.PI/2))
}

/** Domed canopy of coloured gores with a scalloped edge, seen from above and below. */
export function canopy(k:Kit,x:number,y:number,z:number,r:number,rise:number,a:number,b:number) {
  const outline:[number,number][]=[[1,-.16*rise*2],[1.01,0],[.80,.36],[.55,.66],[.28,.88],[.0005,1]]
  const profile=outline.map(([q,h],i)=>new T.Vector2(q*r,i?h*rise:-r*.115))
  const inside=[...profile].reverse().map(p=>new T.Vector2(p.x*.985,p.y-.012))
  for (let i=0;i<8;i++) {
    const color=i%2?b:a,from=i*Math.PI/4
    k.add(new T.LatheGeometry(profile,5,from,Math.PI/4),color,place(x,y,z))
    k.add(new T.LatheGeometry(inside,5,from,Math.PI/4),new T.Color(color).multiplyScalar(.78),place(x,y,z))
    k.rod([[x,y+rise-.02,z],[x+Math.sin(from)*r*.80,y+rise*.36-.02,z+Math.cos(from)*r*.80],[x+Math.sin(from)*r,y-.012,z+Math.cos(from)*r]],.009,darkSteel,4)
  }
  k.ball(x,y+rise+.02,z,.035,.050,.035,darkSteel)
}

const loafSkin=(p:T.Vector3,out:T.Color)=>{ out.set(Math.sin(p.x*60+p.z*34)>.72?0xf3cf8c:0xcf8840) }
const loaf=(k:Kit,x:number,y:number,z:number,turn=0,long=.12)=>k.ball(x,y,z,long,.040,.048,loafSkin,0,turn)

function drinkCart(k:Kit) {
  const w=1.50,d=.84,low=.34,top=1.06
  k.box(0,(low+top)/2,0,w-.08,top-low-.04,d-.08,0xf7d667)
  for (const y of [low,top]) k.box(0,y,0,w,.055,d,steel)
  for (const x of [-1,1]) for (const z of [-1,1]) k.box(x*(w/2-.03),(low+top)/2,z*(d/2-.03),.06,top-low,.06,steel)
  k.box(0,top+.045,0,w+.12,.045,d+.12,0xcfd6d9)
  // Painted panel: an iced drink between oranges and lime.
  const face=d/2-.032
  const slice=(x:number,y:number,r:number,rind:number,flesh:number)=>{
    k.add(new T.CylinderGeometry(r,r,.014,22),rind,place(x,y,face,1,1,1,Math.PI/2))
    k.add(new T.CylinderGeometry(r*.84,r*.84,.020,22),flesh,place(x,y,face,1,1,1,Math.PI/2))
    for (let i=0;i<4;i++) k.box(x,y,face+.012,r*1.6,.007,.003,cream,0,0,i*Math.PI/4)
  }
  slice(-.50,.78,.105,0xe87a23,0xf9a63c);slice(-.34,.56,.085,0xe87a23,0xfbbd57);slice(.10,.86,.070,0x7aa93c,0xc8dc7a)
  k.box(-.12,.68,face+.004,.17,.29,.016,0xffffff,0,0,.05)
  k.box(-.12,.655,face+.010,.142,.215,.016,0xf08a35,0,0,.05)
  k.rod([[-.10,.70,face+.02],[-.065,.88,face+.02],[-.01,.905,face+.02]],.012,0xd23a35,5)
  spokedWheel(k,.42,.375,d/2+.075,.37)
  spokedWheel(k,.42,.375,-d/2-.075,.37)
  for (const z of [-.30,.30]) caster(k,-.58,z,low)
  k.rod(bent([[-w/2,.90,-.30],[-w/2-.20,.93,-.30],[-w/2-.22,.93,0],[-w/2-.20,.93,.30],[-w/2,.90,.30]],14),.020,steel,7)
  // Two dispensers.
  for (const [x,juice] of [[-.50,0xe85b44],[-.19,0xf7cf45]] as const) {
    k.can(x,top+.10,.05,.115,.125,.07,0x9ea7ab)
    k.can(x,top+.24,.05,.115,.115,.21,juice,18)
    k.can(x,top+.37,.05,.117,.117,.06,0xe8eef0,18)
    k.can(x,top+.415,.05,.122,.122,.030,0x8f989d,18)
    k.ball(x,top+.445,.05,.030,.022,.030,darkSteel)
    k.box(x,top+.115,.185,.030,.030,.060,darkSteel)
  }
  // Paper cups, stacked and filled.
  for (const [i,color] of [0x59a7d6,0xf0c23f,0xe2584d].entries()) {
    const x=.10+i*.15
    for (let n=0;n<4;n++) k.can(x,top+.12+n*.045,-.16,.052,.040,.095,n%2?new T.Color(color).multiplyScalar(.88):color,12)
  }
  for (const [i,color] of [0xef7b45,0x8fc254,0xf0b53d,0xe2584d].entries()) {
    const x=.08+i*.145
    k.can(x,top+.13,.18,.050,.038,.12,color,12)
    k.can(x,top+.20,.18,.054,.054,.014,cream,12)
    k.rod([[x,top+.19,.18],[x+.025,top+.30,.18]],.008,0xffffff,5)
  }
  k.rod([[.02,top,-.02],[.02,2.42,-.02]],.026,steel,8)
  canopy(k,.02,2.12,-.02,1.12,.44,0xd6413a,cream)
}

function breadCart(k:Kit) {
  const w=1.50,d=.84,low=.32,top=1.02
  k.box(0,(low+top)/2,0,w-.06,top-low,d-.06,timber)
  for (let i=0;i<9;i++) k.box(-w/2+.10+i*(w-.20)/8,(low+top)/2,d/2-.027,.010,top-low-.06,.008,deepTimber)
  for (let i=0;i<5;i++) for (const side of [-1,1]) k.box(side*(w/2-.027),(low+top)/2,-d/2+.12+i*.15,.008,top-low-.06,.010,deepTimber)
  for (const y of [low+.02,top]) k.box(0,y,0,w+.04,.065,d+.04,deepTimber)
  k.box(0,top+.050,0,w+.10,.040,d+.10,0xcf9458)
  spokedWheel(k,.44,.33,d/2+.07,.325)
  spokedWheel(k,.44,.33,-d/2-.07,.325)
  for (const z of [-.30,.30]) caster(k,-.58,z,low)
  k.rod(bent([[-w/2,.88,-.28],[-w/2-.18,.90,-.28],[-w/2-.20,.90,0],[-w/2-.18,.90,.28],[-w/2,.88,.28]],14),.022,darkSteel,7)
  for (const x of [-1,1]) for (const z of [-1,1]) k.box(x*(w/2-.05),(top+2.10)/2,z*(d/2-.05),.052,2.10-top,.052,deepTimber)
  for (const z of [-1,1]) k.box(0,2.08,z*(d/2-.05),w+.06,.055,.050,deepTimber)
  // Canvas roof: two slopes and a scalloped edge.
  const canvas=(p:T.Vector3,out:T.Color)=>{ out.set(Math.sin(p.x*7.5)>.55?0xeddcb4:0xf6e8c6) }
  for (const side of [-1,1]) {
    k.box(0,2.27,side*.28,w+.34,.030,.66,canvas,side*.56)
    for (let i=0;i<9;i++) k.add(new T.CylinderGeometry(.104,.104,.024,14),i%2?0xf6e8c6:0xe9d6aa,place(-(w+.34)/2+.102+i*.2045,2.085,side*.565,1,1,1,Math.PI/2))
  }
  k.rod([[-w/2-.20,2.445,0],[w/2+.20,2.445,0]],.026,deepTimber,7)
  for (const side of [-1,1]) for (const z of [-1,1]) k.rod([[side*(w/2+.10),2.44,0],[side*(w/2+.10),2.10,z*.52]],.020,deepTimber,6)
  // Glass case with three trays of loaves.
  const cx=.36,cy=top+.07
  for (const x of [-1,1]) for (const z of [-1,1]) k.box(cx+x*.29,cy+.30,z*.24,.022,.60,.022,steel)
  for (const y of [0,.20,.40,.60]) k.box(cx,cy+y,0,.60,.016,.50,y===.60?0xdfe9ec:0xc9d4d8)
  k.box(cx,cy+.30,-.245,.58,.60,.008,0xd6e6ea)
  for (const y of [.050,.250,.450]) for (let i=0;i<3;i++) { loaf(k,cx-.18+i*.18,cy+y,.12,1.25,.105);loaf(k,cx-.18+i*.18,cy+y,-.08,1.25,.105) }
  for (const x of [-.10,.10]) loaf(k,cx+x,cy+.655,.02,.35,.13)
  k.box(-.28,top+.085,.12,.52,.022,.36,0xc99a5e)
  for (let i=0;i<4;i++) loaf(k,-.44+i*.11,top+.125,.12,1.35,.135)
  k.can(-.62,top+.165,.02,.060,.050,.19,cream,12)
  for (let i=0;i<5;i++) k.rod([[-.62,top+.22,.02],[-.655+i*.018,top+.40,.02+(i%2)*.03]],.010,0xe2b468,5)
  for (const [x,color] of [[-.60,0xf0d9b4],[-.46,0xc4532f],[-.33,0xd97b3c]] as const) {
    k.rod([[x,2.06,.36],[x,1.92,.36]],.006,deepTimber,4)
    k.ball(x,1.79,.36,.040,.140,.040,color)
  }
}

function bench(k:Kit) {
  const w=1.95
  for (let i=0;i<5;i++) k.box(0,.475-.006*Math.abs(i-2),-.19+i*.098,w,.040,.078,i%2?0xb27240:0xc07f4a)
  for (let i=0;i<5;i++) k.box(0,.600+i*.095,-.262-i*.030,w,.076,.034,i%2?0xc07f4a:0xb27240,-.30)
  for (const side of [-1,1]) {
    const x=side*(w/2-.06)
    // Cast-iron end: curled legs, a back post and a scrolled arm.
    k.rod(bent([[x,.02,.36],[x,.07,.29],[x,.24,.235],[x,.44,.25]]),[.034,.030,.026,.026,.026,.026,.026,.026,.026,.026,.026,.028,.030],iron,7)
    k.rod(bent([[x,.02,-.42],[x,.07,-.35],[x,.24,-.27],[x,.46,-.235],[x,.74,-.305],[x,1.06,-.405]],16),.027,iron,7)
    k.rod(bent([[x,.72,-.30],[x,.75,-.10],[x,.73,.14],[x,.66,.27],[x,.56,.24],[x,.55,.15],[x,.61,.14]],18),.024,iron,7)
    k.rod(bent([[x,.56,.24],[x,.50,.27],[x,.44,.25]]),.022,iron,6)
    k.rod([[x,.445,-.24],[x,.445,.25]],.026,iron,7)
    k.rod(bent([[x,.22,-.27],[x,.33,-.10],[x,.33,.08],[x,.22,.235]]),.017,iron,6)
    k.ball(x,1.075,-.410,.040,.040,.040,iron)
    for (const z of [.375,-.435]) k.ball(x,.022,z,.040,.022,.052,iron)
  }
  k.rod([[-w/2+.06,.24,-.02],[w/2-.06,.24,-.02]],.016,iron,6)
}

function campChair(k:Kit,color=0x2f6db5) {
  const deep=new T.Color(color).multiplyScalar(.80),w=.31
  const cloth=(p:T.Vector3,out:T.Color)=>{ out.set(color).multiplyScalar(.92+.12*Math.sin(p.x*9+p.y*6)) }
  // Crossed legs.
  for (const z of [-.27,.27]) {
    k.rod([[-w,.03,z],[w,.50,z*.95]],.014,steel);k.rod([[w,.03,z],[-w,.50,z*.95]],.014,steel)
  }
  for (const x of [-w,w]) {
    k.rod([[x,.03,-.27],[x,.50,.255]],.014,steel);k.rod([[x,.03,.27],[x,.50,-.255]],.014,steel)
    k.rod([[x,.44,-.25],[x*1.06,1.10,-.37]],.015,steel)
    k.rod([[x,.44,.255],[x*1.10,.73,.25]],.015,steel)
    for (const z of [-.27,.27]) k.ball(x,.025,z,.034,.025,.034,rubber)
    // Padded arm rest, with a cup holder on one side.
    k.add(tube([v(x*1.10,.74,.30),v(x*1.12,.735,.05),v(x*1.10,.765,-.29)],[.050,.048,.036],8,.30),cloth)
  }
  k.add(new T.CylinderGeometry(.062,.050,.095,14),deep,place(-w*1.11,.715,.235))
  k.add(new T.CylinderGeometry(.050,.050,.012,14),0x1d2c45,place(-w*1.11,.760,.235))
  const panel=(rows:Point[],half:number[])=>{
    const position:number[]=[],index:number[]=[],across=8
    rows.forEach(([,y,z],i)=>{ for (let j=0;j<=across;j++) { const t=j/across*2-1;position.push(t*half[i],y-.045*(1-t*t)*rows[i][0],z-.030*(1-t*t)*(1-rows[i][0])) } })
    for (let i=0;i<rows.length-1;i++) for (let j=0;j<across;j++) { const a=i*(across+1)+j,b=a+across+1;index.push(a,a+1,b,a+1,b+1,b, a,b,a+1,a+1,b,b+1) }
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(position,3))
    geometry.setAttribute('uv',new T.Float32BufferAttribute(new Array(position.length/3*2).fill(0),2))
    geometry.setIndex(index)
    // Both faces share vertices, so point the normals at the sitter.
    geometry.setAttribute('normal',new T.Float32BufferAttribute(rows.flatMap(([flat])=>Array.from({length:across+1},()=>flat?[0,1,.1]:[0,.2,1]).flat()),3))
    k.add(geometry,cloth)
  }
  panel([[1,.50,.27],[1,.475,.10],[1,.46,-.08],[1,.47,-.23]],[w,w,w,w])
  panel([[0,.47,-.23],[0,.66,-.285],[0,.88,-.325],[0,1.09,-.365]],[w,w,w*1.03,w*1.05])
  k.rod([[-w*1.05,1.10,-.368],[0,1.075,-.385],[w*1.05,1.10,-.368]],.020,deep,6)
}

function basket(k:Kit,x:number,y:number,z:number) {
  const weave=(p:T.Vector3,out:T.Color)=>{ out.set((Math.floor(p.y*42)+Math.floor(Math.atan2(p.z-z,p.x-x)*8))%2?0xc98d4e:0xa56d38) }
  k.add(loft([{y:0,rx:.205,rz:.145},{y:.02,rx:.215,rz:.155},{y:.10,rx:.230,rz:.168},{y:.18,rx:.245,rz:.180},{y:.235,rx:.252,rz:.186}],26),weave,place(x,y,z))
  k.add(new T.TorusGeometry(1,.075,7,26),0x9a6433,place(x,y+.235,z,.250,.185,.17,Math.PI/2))
  k.rod(bent([[x-.245,y+.22,z],[x-.225,y+.42,z],[x,y+.50,z],[x+.225,y+.42,z],[x+.245,y+.22,z]],14),.016,0xa56d38,7)
  // Checked cloth over one side.
  for (let i=0;i<5;i++) for (let n=0;n<5;n++) k.box(x+.050+i*.040,y+.252-Math.max(0,i-3)*.022,z-.080+n*.042,.041,.012,.043,(i+n)%2?0xdb4a45:cream)
}
function picnic(k:Kit) {
  const cell=.20
  for (let i=0;i<11;i++) for (let n=0;n<9;n++) k.box((i-5)*cell,.022,(n-4)*cell,cell,.018,cell,i%2&&n%2?0xd8413c:i%2||n%2?0xee9088:0xfff4e4)
  basket(k,.42,.030,-.34)
}

function cooler(k:Kit,color=0x2f79c0) {
  const deep=new T.Color(color).multiplyScalar(.76)
  k.box(0,.20,0,.82,.36,.50,color)
  k.box(0,.025,0,.78,.05,.47,deep)
  for (let i=0;i<8;i++) k.box(-.30+i*.086,.12,.252,.026,.15,.012,deep)
  k.box(0,.405,0,.88,.075,.56,0xe3e8ea)
  k.box(0,.475,0,.86,.080,.54,0xf8fafa)
  k.box(0,.520,0,.74,.020,.42,0xe9eef0)
  k.box(0,.420,.288,.13,.090,.022,0xcfd6d9)
  for (const side of [-1,1]) {
    k.box(side*.455,.42,0,.050,.11,.12,0xcfd6d9)
    k.box(side*.460,.60,-.045,.030,.36,.058,0xdde3e5,-.25)
    k.rod([[side*.415,.30,.262],[side*.415,.24,.300],[side*.33,.24,.300],[side*.33,.30,.262]],.012,0xdde3e5,5)
  }
  k.box(0,.775,-.090,.95,.050,.058,0xdde3e5,-.25)
}

/** Town bike with a step-through frame, mudguards, a wire basket and a rack. Rides toward +X. */
export function bicycleKit(k:Kit,color:number,full=true) {
  const back:Point=[-.52,0,0],front:Point=[.56,0,0],pedal:Point=[-.06,-.04,0],seat:Point=[-.24,.46,0],head:Point=[.38,.50,0]
  const light=new T.Color(color).lerp(new T.Color(0xffffff),.18)
  for (const [x] of [back,front]) {
    k.add(new T.TorusGeometry(.32,.026,8,30),rubber,place(x,0,0))
    k.add(new T.TorusGeometry(.291,.012,6,28),steel,place(x,0,0))
    for (let i=0;i<7;i++) { const a=i*Math.PI/7;k.rod([[x-Math.cos(a)*.29,-Math.sin(a)*.29,0],[x+Math.cos(a)*.29,Math.sin(a)*.29,0]],.0035,steel,3) }
    k.add(new T.CylinderGeometry(.035,.035,.10,10),darkSteel,place(x,0,0,1,1,1,Math.PI/2))
    k.add(new T.TorusGeometry(.362,.020,5,16,x<0?2.1:1.75),color,place(x,0,0,1,1,1.7,0,0,x<0?.95:.75))
  }
  for (const z of [-.045,.045]) { k.rod([[back[0],0,z],[pedal[0],pedal[1],z*.6]],.014,color);k.rod([[back[0],0,z],[seat[0],.40,z*.4]],.013,color);k.rod([[front[0],0,z],[.47,.33,z],[.42,.40,z*.4]],.015,steel) }
  k.rod([pedal,seat],.022,color)
  k.rod(bent([pedal,[.10,.06,0],[.28,.26,0],head]),.024,color,7)
  k.rod(bent([[-.17,.24,0],[.02,.20,0],[.24,.36,0],[.375,.46,0]]),.018,light,6)
  k.rod([[.42,.36,0],[.355,.64,0]],.021,steel,7)
  k.rod(bent([[.10,.70,-.27],[.24,.72,-.25],[.35,.67,-.09],[.35,.67,.09],[.24,.72,.25],[.10,.70,.27]],14),.013,steel,6)
  for (const side of [-1,1]) k.rod([[.09,.70,side*.272],[.20,.72,side*.262]],.020,0x7a4327,7)
  k.rod([seat,[-.265,.545,0]],.014,steel)
  k.ball(-.285,.570,0,.135,.040,.080,0x8a4c2b);k.ball(-.205,.572,0,.105,.030,.036,0x8a4c2b)
  k.add(new T.TorusGeometry(.078,.010,6,18),darkSteel,place(pedal[0],pedal[1],.050))
  for (const side of [-1,1]) { k.rod([[pedal[0],pedal[1],side*.06],[pedal[0]+side*.10,pedal[1]-side*.10,side*.085]],.011,darkSteel,5);k.box(pedal[0]+side*.10,pedal[1]-side*.10,side*.125,.095,.022,.070,rubber) }
  if (!full) return
  for (const z of [-.07,.07]) k.rod([[-.30,.375,z],[-.74,.395,z]],.009,steel,5)
  for (let i=0;i<4;i++) k.rod([[-.36-i*.115,.390,-.07],[-.36-i*.115,.390,.07]],.007,steel,4)
  for (const side of [-1,1]) k.rod([[-.66,.39,side*.07],[back[0],0,side*.05]],.008,steel,4)
  k.rod([[-.40,-.02,.05],[-.47,-.325,.17]],.012,darkSteel,5)
  // Wire basket in front of the bars.
  const x=.60,y=.44
  for (const [h,rx,rz] of [[0,.105,.125],[.07,.115,.140],[.14,.125,.152],[.215,.135,.165]]) k.add(new T.TorusGeometry(1,.045,4,20),steel,place(x,y+h,0,rx,rz,.14,Math.PI/2))
  for (let i=0;i<14;i++) { const a=i*Math.PI/7;k.rod([[x+Math.cos(a)*.105,y,Math.sin(a)*.125],[x+Math.cos(a)*.135,y+.215,Math.sin(a)*.165]],.0045,steel,3) }
  k.add(new T.CylinderGeometry(.110,.110,.010,16),steel,place(x,y,0,.96,1,1.14))
}
export function bicycle(s:Sculpt,x:number,z:number,turn:number,color:number,lean=.10) {
  const at=place(x,.35,z,1,1,1,0,turn,0).multiply(place(0,0,0,1,1,1,lean))
  const own=new Sculpt()
  bicycleKit(kit(own,0,0),color)
  s.add(own.build(),{color:vertexTint(own),at})
}
/** Reads back the colours of a finished model while it is copied into a bigger one. */
function vertexTint(source:Sculpt) {
  const colors=source.build().getAttribute('color')
  let i=0
  return (_:T.Vector3,out:T.Color)=>{ out.setRGB(colors.getX(i),colors.getY(i),colors.getZ(i),T.LinearSRGBColorSpace);i++ }
}

/** Two team flags planted crosswise, with cloth caught in the wind. */
function crossedFlags(k:Kit,a=0x2f7fc4,b=0xf26a2b) {
  for (const [side,color] of [[-1,a],[1,b]] as const) {
    const z=side*.022
    k.rod([[side*-.16,0,z],[side*.20,1.42,z]],.020,timber,7)
    k.ball(side*.205,1.44,z,.026,.026,.026,deepTimber)
    const cloth=new T.PlaneGeometry(.74,.48,12,5),position=cloth.getAttribute('position')
    for (let i=0;i<position.count;i++) {
      const x=position.getX(i)+.37
      position.setXYZ(i,x,position.getY(i)-Math.sin(x*7)*.035-x*.10,Math.sin(x*9+side)*.045*Math.min(1,x*4))
    }
    cloth.computeVertexNormals()
    const reverse=cloth.clone(),index=reverse.index!
    for (let i=0;i<index.count;i+=3) { const q=index.getX(i);index.setX(i,index.getX(i+1));index.setX(i+1,q) }
    reverse.computeVertexNormals()
    const wave=(p:T.Vector3,out:T.Color)=>{ out.set(color).multiplyScalar(.93+.09*Math.sin(p.x*13+p.y*3)) }
    for (const face of [cloth,reverse]) k.add(face,wave,place(side*.150,1.150,z,side,1,1,0,0,side*-.10))
  }
}

function bottles(k:Kit) {
  const w=.62,d=.40
  for (const y of [.05,.20]) k.rod([[-w/2,y,-d/2],[w/2,y,-d/2],[w/2,y,d/2],[-w/2,y,d/2],[-w/2,y,-d/2]],.014,steel,6)
  k.box(0,.030,0,w,.014,d,0x9aa3a8)
  for (const x of [-w/2,-w/6,w/6,w/2]) for (const z of [-d/2,d/2]) k.rod([[x,.02,z],[x,.20,z]],.012,steel,5)
  for (const x of [-w/6,w/6]) k.rod([[x,.20,-d/2],[x,.20,d/2]],.010,steel,5)
  k.rod([[-w/2,.20,0],[w/2,.20,0]],.010,steel,5)
  k.rod(bent([[-w/2,.05,0],[-w/2,.40,0],[-w/2+.07,.56,0],[0,.585,0],[w/2-.07,.56,0],[w/2,.40,0],[w/2,.05,0]],20),.018,steel,7)
  k.rod([[-.12,.582,0],[.12,.582,0]],.028,rubber,8)
  const shape=[[.0005,0],[.066,.002],[.072,.02],[.072,.13],[.058,.17],[.060,.20],[.072,.235],[.070,.275],[.045,.300],[.0005,.302]].map(([r,y])=>new T.Vector2(r,y))
  const body=new T.LatheGeometry(shape,14)
  ;[[0x4fb9c9,rubber],[0xf0803a,0xe0572a],[0x3f78c0,0x24466e],[0x2f79c0,rubber],[0xf26a2b,rubber],[0xf4c63f,0x8a6a2c]].forEach(([color,cap],i)=>{
    const x=(i%3-1)*w/3,z=i<3?-d/4:d/4
    k.add(body,color,place(x,.04,z))
    k.can(x,.357,z,.050,.055,.036,cap,14)
    k.can(x,.390,z,.020,.026,.036,cap,10)
  })
}

function parasol(k:Kit,color=0x2f7fc4) {
  k.can(0,.045,0,.26,.29,.09,0xbdb09a,22)
  k.can(0,.100,0,.20,.25,.030,0xcfc3ad,22)
  k.can(0,.20,0,.045,.055,.20,darkSteel,12)
  k.rod([[0,.15,0],[0,2.62,0]],.030,timber,9)
  k.rod([[0,1.15,0],[0,1.27,0]],.037,darkSteel,9)
  canopy(k,0,2.22,0,1.38,.46,color,cream)
}

/** Places one prop. `tint` changes the main colour where that makes sense. */
export function addProp(s:Sculpt,id:PropId,x:number,z:number,turn=0,tint?:number,scale=1) {
  if (id==='bicycle') { bicycle(s,x,z,turn,tint??0x2f8f92);return }
  const k=kit(s,x,z,turn,0,scale)
  if (id==='drinkCart') drinkCart(k)
  else if (id==='breadCart') breadCart(k)
  else if (id==='bench') bench(k)
  else if (id==='campChair') campChair(k,tint)
  else if (id==='picnic') picnic(k)
  else if (id==='cooler') cooler(k,tint)
  else if (id==='flags') crossedFlags(k)
  else if (id==='bottles') bottles(k)
  else parasol(k,tint)
}
