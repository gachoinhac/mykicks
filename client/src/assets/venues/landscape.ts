import * as T from 'three'
import {loft,place,Sculpt,seeded,tube,v} from '../../game/sculpt'
import {bent,kit} from './props'

/** Toy-town scenery: parks, street fronts, rocks and cliffs. Metres, y=0 is the ground, fronts face +Z. */
const stone=0xaeb4ba,stoneDark=0x858d96,sand=0xf0c98f,iron=0x2b3036,cream=0xfff6e6,brick=0xc4653f,leaf=0x2fa35a,leafDark=0x1f7a4c

export type Blob=[x:number,y:number,z:number,r:number,squash?:number]
interface TreeForm {trunk:[number,number,number][];girth:number;crown?:Blob[];cones?:[y:number,r:number,h:number][]}
/** Round park trees, a leaning one, one big dome, a pine and a flat-topped tree. */
export const treeForms:TreeForm[]=[
  {trunk:[[0,0,0],[.05,1.0,0],[0,2.4,0]],girth:.24,crown:[[0,4.0,0,1.35],[-1.05,3.25,.25,1.00],[1.05,3.30,.10,1.05],[.15,2.95,.95,.95],[-.10,3.10,-.95,1.0]]},
  {trunk:[[-.55,0,0],[-.30,.9,0],[.25,1.8,0],[.35,2.7,0]],girth:.23,crown:[[.35,4.05,0,1.20],[-.70,3.30,.20,.95],[1.35,3.35,.05,1.00],[.45,3.00,.85,.85]]},
  {trunk:[[0,0,0],[.06,.9,0],[-.05,2.0,0]],girth:.34,crown:[[0,3.55,0,1.75,.82],[1.35,2.60,.25,.85],[-1.30,2.45,.15,.70]]},
  {trunk:[[0,0,0],[0,1.6,0]],girth:.20,cones:[[1.0,1.45,1.9],[2.1,1.15,1.7],[3.15,.82,1.6]]},
  {trunk:[[0,0,0],[.12,1.1,0],[-.10,2.2,0],[.10,3.1,0]],girth:.22,crown:[[.10,3.55,0,1.65,.42],[-1.15,2.75,.2,.85,.45],[1.20,2.50,-.1,.75,.45]]},
]
export function treeShape(form:TreeForm) {
  const wood=new Sculpt(),crown=new Sculpt(),ball=new T.SphereGeometry(1,11,8)
  const path=form.trunk.map(p=>v(...p)),bark=(p:T.Vector3,out:T.Color)=>out.set(0xa4553a).multiplyScalar(T.MathUtils.lerp(1.08,.72,T.MathUtils.smoothstep(p.y,1.2,2.8)))
  wood.add(tube([v(path[0].x,-.1,0),...path.slice(1)],path.map((_,i)=>form.girth*(i?.70-.12*i:1.25)),8),{color:bark})
  for (const [x,y,z] of form.crown?.slice(1)??[]) wood.add(tube([path[path.length-2].clone(),v(x*.55,y-.55,z*.55),v(x*.9,y,z*.9)],[form.girth*.5,form.girth*.38,.04],6),{color:bark})
  for (const [i,[x,y,z,r,flat=.90]] of (form.crown??[]).entries()) {
    // Upper masses catch the light, the lower ones sit in shade.
    const tone=i?.74:1
    crown.add(ball,{at:place(x,y,z,r,r*flat,r),color:(p,out)=>out.setScalar(tone*T.MathUtils.lerp(.66,1.10,T.MathUtils.smoothstep(p.y,y-r*flat,y+r*flat*.7)))})
  }
  for (const [i,[y,r,h]] of (form.cones??[]).entries()) {
    const cone=new T.ConeGeometry(r,h,14,3),position=cone.getAttribute('position')
    for (let n=0;n<position.count;n++) {
      const a=Math.atan2(position.getZ(n),position.getX(n)),low=T.MathUtils.smoothstep(-position.getY(n),-.1,h/2),wave=1+Math.sin(a*7+i)*.13*low
      position.setXYZ(n,position.getX(n)*wave,position.getY(n)-low*.14*(1+Math.sin(a*7+i)),position.getZ(n)*wave)
    }
    cone.computeVertexNormals()
    crown.add(cone,{at:place(0,y+h/2,0),color:(p,out)=>out.setScalar(T.MathUtils.lerp(.62,1.08,T.MathUtils.smoothstep(p.y,y-.1,y+h*.75)))})
  }
  return {wood:wood.build(),crown:crown.build()}
}

/** Low clump of round shrubs. */
export function bush(s:Sculpt,x:number,z:number,k=1,seed=0) {
  const random=seeded(seed*37+Math.round(Math.abs(x*7+z*3)))
  for (let i=0;i<3;i++) {
    const r=(i?.36+random()*.16:.56)*k,a=i*2.4+random()*2
    const px=x+(i?Math.cos(a)*.52*k:0),pz=z+(i?Math.sin(a)*.36*k:0),tone=(seed+i)%3?leaf:leafDark
    s.add(new T.SphereGeometry(1,11,7),{at:place(px,r*.62,pz,r,r*.86,r),color:(p,out)=>out.set(tone).multiplyScalar(T.MathUtils.lerp(.68,1.12,T.MathUtils.smoothstep(p.y,0,r*1.2)))})
  }
}
/** Faceted boulders in a small group. */
export function rocks(s:Sculpt,x:number,z:number,k=1,seed=0,y=0) {
  const random=seeded(seed*53+11)
  for (let i=0;i<3;i++) {
    const r=(i?.28+random()*.22:.62)*k,shape=new T.IcosahedronGeometry(1,1),position=shape.getAttribute('position')
    for (let n=0;n<position.count;n++) {
      const a=position.getX(n),b=position.getY(n),c=position.getZ(n),bump=1+.13*Math.sin(a*5+seed)+.11*Math.cos(c*6+b*4+i)
      position.setXYZ(n,a*bump,b*bump,c*bump)
    }
    shape.computeVertexNormals()
    s.add(shape,{at:place(x+(i?(random()-.5)*1.9*k:0),y+r*.45,z+(i?(random()-.2)*.9*k:0),r*1.1,r*.85,r,0,random()*6),color:(p,out)=>out.set(stoneDark).lerp(new T.Color(0xc7ccd1),T.MathUtils.smoothstep(p.y,y,y+r*1.2))})
  }
}

/** Two lanterns on one black post. */
export function lantern(s:Sculpt,glow:Sculpt,x:number,z:number,h=3.2) {
  const at=place(x,0,z)
  s.add(loft([{y:0,rx:.19,rz:.19},{y:.34,rx:.18,rz:.18},{y:.44,rx:.075,rz:.075},{y:h,rx:.050,rz:.050}],10),{color:iron,at})
  s.add(tube(bent([[-.42,h+.02,0],[-.24,h-.16,0],[0,h-.04,0],[.24,h-.16,0],[.42,h+.02,0]]).map(p=>v(...p)),.032,6),{color:iron,at})
  for (const side of [-1,1]) {
    const own=place(x+side*.42,h,z)
    s.add(loft([{y:0,rx:.09,rz:.09},{y:.05,rx:.115,rz:.115}],6),{color:iron,at:own})
    glow.add(loft([{y:.05,rx:.095,rz:.095},{y:.34,rx:.150,rz:.150}],6),{color:0xffc765,at:own})
    s.add(loft([{y:.34,rx:.20,rz:.20},{y:.40,rx:.16,rz:.16},{y:.50,rx:.04,rz:.04}],6),{color:iron,at:own})
  }
}

const slab=(s:Sculpt,geometry:T.BufferGeometry,x:number,z:number,y=0,color:T.ColorRepresentation=sand)=>s.add(geometry,{color,at:place(x,y,z,1,1,1,-Math.PI/2)})
/** Sandy path along a line, slightly above the lawn. */
export function path(s:Sculpt,x0:number,z0:number,x1:number,z1:number,wide:number) {
  const long=Math.hypot(x1-x0,z1-z0)
  s.add(new T.BoxGeometry(long,.05,wide),{color:sand,at:place((x0+x1)/2,.012,(z0+z1)/2,1,1,1,0,-Math.atan2(z1-z0,x1-x0))})
}
export function plaza(s:Sculpt,x:number,z:number,r:number) { slab(s,new T.CircleGeometry(r,36),x,z,.040) }

export function fountain(s:Sculpt,x:number,z:number,r=1.7) {
  plaza(s,x,z,r*1.95)
  const ring=[[r*.80,.04],[r*.80,.50],[r*.86,.60],[r*.97,.62],[r*1.04,.54],[r*1.06,.38],[r*1.00,.30],[r*1.02,0]].map(([a,b])=>new T.Vector2(a,b)).reverse()
  s.add(new T.LatheGeometry(ring,34),{color:(p,out)=>out.set(p.y<.32?stoneDark:stone),at:place(x,0,z)})
  slab(s,new T.CircleGeometry(r*.82,30),x,z,.44,0x57aeea)
  slab(s,new T.RingGeometry(r*.30,r*.36,28),x,z,.450,0xa9dcf7);slab(s,new T.RingGeometry(r*.56,r*.60,28),x,z,.450,0x8accf2)
  s.add(loft([{y:.40,rx:.20,rz:.20},{y:.72,rx:.12,rz:.12},{y:.80,rx:.30,rz:.30},{y:.88,rx:.33,rz:.33}],14),{color:stone,at:place(x,0,z)})
  for (let i=0;i<7;i++) { const a=i*.8976;s.add(tube([v(0,.86,0),v(Math.cos(a)*.20,1.36,Math.sin(a)*.20),v(Math.cos(a)*.52,1.10,Math.sin(a)*.52),v(Math.cos(a)*.74,.46,Math.sin(a)*.74)],[.035,.045,.036,.018],5),{color:0xc9ebfb,at:place(x,0,z)}) }
}
/** Round stone bed; the caller plants a tree in the middle. */
export function planter(s:Sculpt,x:number,z:number,r=1.3) {
  plaza(s,x,z,r*1.9)
  const ring=[[r*1.02,0],[r*1.0,.34],[r*1.08,.42],[r*1.06,.58],[r*.90,.62],[r*.82,.52],[r*.82,.10]].map(([a,b])=>new T.Vector2(a,b))
  s.add(new T.LatheGeometry(ring,30),{color:(p,out)=>out.set(p.y<.36?stoneDark:stone),at:place(x,0,z)})
  slab(s,new T.CircleGeometry(r*.84,24),x,z,.46,0x6b4a35)
  for (let i=0;i<6;i++) { const a=i*1.047;s.ball(x+Math.cos(a)*r*.52,.58,z+Math.sin(a)*r*.52,.30,.26,.30,i%2?leaf:leafDark) }
}

/** Low grey park wall with a wider cap. */
export function wall(s:Sculpt,x0:number,x1:number,z:number,h=.80) {
  const w=x1-x0,x=(x0+x1)/2
  if (w<=0) return
  s.box(x,h*.42,z,w,h*.84,.42,stoneDark);s.box(x,h*.92,z,w+.06,h*.20,.58,stone);s.box(x,.07,z,w+.04,.14,.56,0x9aa1a9)
  for (let px=x0+2.4;px<x1-1;px+=2.4) s.box(px,h*.45,z+.212,.03,h*.62,.01,0x747c85)
}
/** Gate: stone pillars, an iron-red arch and two lanterns. */
export function gate(s:Sculpt,glow:Sculpt,x:number,z:number,wide=3.2) {
  for (const side of [-1,1]) {
    const px=x+side*wide/2
    s.box(px,.55,z,.86,1.10,.86,stoneDark);s.box(px,1.14,z,1.0,.16,1.0,stone)
    s.box(px,2.05,z,.50,1.70,.50,stone);s.box(px,2.94,z,.66,.16,.66,0xc3c8cd)
    lantern(s,glow,px+side*1.15,z+.55,2.5)
  }
  for (const lift of [0,.34]) s.add(tube(Array.from({length:11},(_,i)=>v(x+T.MathUtils.lerp(-1,1,i/10)*(wide/2-.2),2.05+lift+Math.sin(i/10*Math.PI)*.46,z)),.060,7),{color:brick})
  for (let i=1;i<10;i++) { const px=x+T.MathUtils.lerp(-1,1,i/10)*(wide/2-.2),y=2.05+Math.sin(i/10*Math.PI)*.46;s.add(tube([v(px,y,z),v(px,y+.34,z)],.028,5),{color:brick}) }
}

/** Road with yellow edges, white dashes and grey kerbs, running along X. */
export function road(s:Sculpt,z:number,wide:number,long:number,crossing?:number) {
  const half=wide/2
  s.box(0,-.02,z,long,.08,wide,0x6f757d)
  for (const side of [-1,1]) { s.box(0,.026,z+side*(half-.34),long,.012,.11,0xf5b93f);s.box(0,.07,z+side*(half+.13),long,.16,.28,0xc3c8cd) }
  for (let x=-long/2+1;x<long/2;x+=2.8) if (crossing===undefined || Math.abs(x-crossing)>3.4) s.box(x,.026,z,1.35,.012,.13,0xffffff)
  if (crossing!==undefined) for (let i=0;i<7;i++) s.box(crossing-1.95+i*.65,.030,z,.38,.012,wide-1.0,0xffffff)
}
export function pavement(s:Sculpt,z:number,wide:number,long:number) {
  s.box(0,.01,z,long,.12,wide,0xc9ccd0)
  for (let x=-long/2;x<long/2;x+=2.6) s.box(x,.072,z,.035,.006,wide,0xaab0b6)
}

const bodies=[0x4a6a8c,0xe3a336,0xd94a4c,0xc56f4c,0x2f8f5c,0xd9643a,0x2f6b68,0xf0b878]
function awning(s:Sculpt,x:number,y:number,z:number,w:number,color:number) {
  const n=Math.max(5,Math.round(w/.42)),step=w/n
  for (let i=0;i<n;i++) {
    const px=x-w/2+step*(i+.5),tone=i%2?0xffffff:color
    s.box(px,y-.22,z+.52,step,.06,1.14,tone,0,.42)
    s.add(new T.CylinderGeometry(step/2,step/2,.05,10),{color:tone,at:place(px,y-.46,z+1.03,1,1,1,Math.PI/2)})
  }
}
/** Flat-roofed corner house, two to four floors, sometimes with a shop, a water tank or plants by the door. */
export function townHouse(s:Sculpt,glow:Sculpt,x:number,z:number,w:number,floors:number,seed:number,shop:boolean) {
  const random=seeded(seed*41+9),rise=2.35,h=floors*rise+.35,d=5,upper=bodies[seed%bodies.length]
  const ground=shop||seed%3===0?bodies[(seed*3+4)%bodies.length]:upper,base=.12
  s.box(x,base+rise/2+.1,z-d/2,w,rise+.2,d,ground)
  s.box(x,base+rise+(h-rise)/2,z-d/2,w-.02,h-rise,d-.02,upper)
  for (let level=1;level<floors;level++) s.box(x,base+level*rise+.12,z-d/2,w+.16,.24,d+.16,stoneDark)
  s.box(x,base+h+.10,z-d/2,w+.34,.34,d+.34,stone);s.box(x,base+h+.275,z-d/2,w-.10,.02,d-.10,0xd3d8dc)
  s.box(x,base+.12,z-d/2,w+.10,.26,d+.10,stoneDark)
  const columns=Math.max(2,Math.round(w/1.35)),step=w/columns,door=Math.floor(random()*columns)
  const window=(wx:number,wy:number)=>{
    s.box(wx,wy,z+.025,.74,1.02,.07,0x343b45)
    glow.box(wx,wy,z+.065,.60,.88,.02,random()>.62?0xffd98a:0x8fb9d6)
    s.box(wx,wy+.02,z+.080,.62,.055,.03,cream);s.box(wx,wy+.57,z+.09,.96,.17,.20,cream);s.box(wx,wy-.58,z+.11,.96,.15,.26,cream)
  }
  for (let level=shop?1:0;level<floors;level++) for (let c=0;c<columns;c++) {
    const wx=x-w/2+step*(c+.5),y=base+level*rise
    if (level || c!==door) { window(wx,y+1.38);continue }
    s.box(wx,y+1.06,z+.04,1.0,2.02,.10,cream);s.box(wx,y+1.00,z+.08,.78,1.86,.08,0x8e4632)
    glow.box(wx,y+1.52,z+.13,.46,.50,.02,0xffd98a);s.ball(wx+.27,y+.95,z+.15,.045,.045,.045,0xf0c04a);s.box(wx,y+.02,z+.34,1.1,.16,.60,stone)
  }
  if (shop) {
    const side=seed%2?1:-1,trim=[0x2f6b68,0xc56f4c,0x3f78ac][seed%3]
    s.box(x,base+1.22,z+.05,w-.30,2.0,.12,trim)
    glow.box(x-side*w*.17,base+1.22,z+.12,w*.52,1.30,.02,0xffd98a)
    for (const k of [-1,0,1]) s.box(x-side*w*.17+k*w*.26,base+1.22,z+.14,.07,1.34,.04,cream)
    s.box(x+side*w*.32,base+1.02,z+.13,.80,1.84,.05,0x8e4632);glow.box(x+side*w*.32,base+1.34,z+.165,.54,.92,.02,0xffe3a4)
    awning(s,x,base+2.62,z+.10,w-.10,[0xd94a4c,0x2f8f7c,0x3f86d0][seed%3])
    s.add(new T.SphereGeometry(1,14,8),{color:cream,at:place(x-side*w*.17,base+1.98,z+.16,w*.20,.17,.05)})
  }
  if (floors>2 && random()>.35) tank(s,x+(random()-.5)*w*.4,base+h+.27,z-1.8)
  // Things on the pavement.
  const spot=(x:number)=>x>-w/2+.4&&x<w/2-.4
  const left=-w/2+.6,right=w/2-.6
  if (!shop && spot(left)) cypress(s,x+left,z+.62)
  if (seed%3===1) hydrant(s,x+right,z+1.0)
  else if (seed%3===2) skip(s,x+left,z+(shop?1.55:.95))
}
export function tank(s:Sculpt,x:number,y:number,z:number) {
  for (const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]]) s.add(tube([v(x+a*.52,y,z+b*.52),v(x+a*.36,y+.72,z+b*.36)],.055,5),{color:0x54504f})
  s.add(new T.CylinderGeometry(.66,.62,1.05,18),{color:(p,out)=>out.set(Math.abs((p.y-y)%.36-.18)>.13?0x8c4634:0xa9583f),at:place(x,y+1.18,z)})
  s.add(new T.CylinderGeometry(.10,.76,.30,18),{color:0x54504f,at:place(x,y+1.84,z)})
}
function cypress(s:Sculpt,x:number,z:number) {
  s.add(new T.CylinderGeometry(.27,.20,.40,12),{color:0xd9643a,at:place(x,.26,z)})
  s.add(loft([{y:.44,rx:.25,rz:.25},{y:.66,rx:.30,rz:.30},{y:1.05,rx:.20,rz:.20},{y:1.42,rx:.03,rz:.03}],10),{color:leaf,at:place(x,0,z)})
}
export function hydrant(s:Sculpt,x:number,z:number) {
  s.add(loft([{y:.06,rx:.19,rz:.19},{y:.12,rx:.19,rz:.19},{y:.14,rx:.13,rz:.13},{y:.52,rx:.13,rz:.13},{y:.54,rx:.17,rz:.17},{y:.60,rx:.16,rz:.16},{y:.72,rx:.07,rz:.07},{y:.78,rx:.045,rz:.045}],12),{color:0xe2333c,at:place(x,0,z)})
  s.add(new T.CylinderGeometry(.07,.07,.40,10),{color:0xc52530,at:place(x,.42,z,1,1,1,0,0,Math.PI/2)})
}
/** Green street bin with half-open black lids and a box beside it. */
function skip(s:Sculpt,x:number,z:number) {
  s.box(x,.48,z,1.30,.70,.72,0x2f9455);s.box(x,.80,z,1.40,.08,.82,0x237443)
  for (const k of [-1,1]) s.box(x+k*.33,.90,z-.05,.62,.07,.78,0x2b2f35,0,k*.07-.10)
  s.box(x+.98,.26,z+.12,.40,.36,.36,0xc9925a);s.box(x+.98,.445,z+.12,.08,.012,.37,0xe8c48f)
}
/** Yellow signal on a grey post, facing traffic along X. */
export function signal(s:Sculpt,glow:Sculpt,x:number,z:number,dir:number) {
  s.add(loft([{y:0,rx:.16,rz:.16},{y:.38,rx:.13,rz:.13},{y:.46,rx:.060,rz:.060},{y:3.5,rx:.050,rz:.050}],9),{color:0x7d858d,at:place(x,0,z)})
  s.box(x-dir*.02,3.05,z,.30,1.02,.36,0xf0b12f)
  for (const [i,c] of [0xe2402f,0xf7c948,0x4fc46a].entries()) { glow.ball(x-dir*.17,3.36-i*.31,z,.05,.105,.105,c);s.box(x-dir*.24,3.47-i*.31,z,.17,.025,.24,0x3a3f46) }
}
export function streetLight(s:Sculpt,glow:Sculpt,x:number,z:number,dir=1) {
  s.add(loft([{y:0,rx:.17,rz:.17},{y:.42,rx:.14,rz:.14},{y:.50,rx:.065,rz:.065},{y:4.7,rx:.050,rz:.050}],9),{color:0x8b939b,at:place(x,0,z)})
  s.add(tube(bent([[0,4.65,0],[0,5.05,dir*.16],[0,5.18,dir*.60],[0,5.14,dir*1.10]]).map(p=>v(...p)),.045,7),{color:0x8b939b,at:place(x,0,z)})
  s.box(x,5.12,z+dir*1.25,.26,.12,.60,0x6f777f);glow.box(x,5.045,z+dir*1.27,.18,.03,.46,0xffe2a0)
}

/** Grass-topped cliff built from stacked grey blocks, each terrace a little smaller. */
export function cliff(s:Sculpt,x:number,z:number,w:number,d:number,levels:number,seed:number,y=0) {
  const random=seeded(seed*29+3),step=1.5
  let half=w/2,deep=d/2,cx=x,cz=z,top=y
  for (let level=0;level<levels;level++) {
    const count=Math.max(8,Math.round((half+deep)*2.6))
    for (let i=0;i<count;i++) {
      const a=i/count*Math.PI*2,c=Math.cos(a),q=Math.sin(a),n=.42
      const px=cx+Math.sign(c)*Math.abs(c)**n*half*.92,pz=cz+Math.sign(q)*Math.abs(q)**n*deep*.92,r=.62+random()*.34,h=step*(.82+random()*.22)
      s.add(loft([{y:0,rx:r*1.02,rz:r*1.02},{y:h*.46,rx:r,rz:r},{y:h*.52,rx:r*.86,rz:r*.86},{y:h*.58,rx:r*.95,rz:r*.95},{y:h*.94,rx:r*.90,rz:r*.90},{y:h,rx:r*.70,rz:r*.70}],7),
        {color:(p,out)=>out.set(0x8a9099).lerp(new T.Color(0xc5cad0),T.MathUtils.smoothstep(p.y,top,top+step)),at:place(px,top,pz,1,1,1,0,random()*3)})
    }
    s.box(cx,top+step*.4,cz,half*1.6,step*.8,deep*1.6,0x9aa0a8)
    top+=step
    const lawn=new T.CylinderGeometry(1,1.03,.36,32),position=lawn.getAttribute('position')
    for (let i=0;i<position.count;i++) {
      const px=position.getX(i),pz=position.getZ(i),a=Math.atan2(pz,px),r=Math.hypot(px,pz),c=Math.cos(a),q=Math.sin(a),n=.42
      position.setXYZ(i,Math.sign(c)*Math.abs(c)**n*r*(half+.42),position.getY(i),Math.sign(q)*Math.abs(q)**n*r*(deep+.42))
    }
    lawn.computeVertexNormals()
    s.add(lawn,{color:(p,out)=>out.set(p.y>top+.05?0x7ccb48:0x56a83a),at:place(cx,top,cz)})
    cx+=(random()-.5)*half*.5;cz-=deep*.16;half*=.62;deep*=.62
  }
  return {x:cx,y:top+.18,z:cz}
}
