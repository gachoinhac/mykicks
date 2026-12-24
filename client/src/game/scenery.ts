import * as T from 'three'
import type {Pitch} from '../../../shared/formats'
import type {Venue} from '../../../shared/types'
import {drawClubPrint,paintMural} from '../assets/venues/murals'
import {addStreetModel} from '../assets/venues/streetModels'
import {addFlags,addSpectators,type Seat} from './crowd'
import {addEquipment,addSidelineKit} from './equipment'
import {addFlowers,addTrees,climate,type TreeSpot} from './nature'
import {StreetLife} from './life'
import {loft,place,Sculpt,seeded,tube,v} from './sculpt'
import {rimToon} from './vfx'

/** Everything behind the far touchline and the goals. The camera never looks toward +Z, so that side stays open. */
export interface Scenery {nearSide:T.Group;life:StreetLife;setDusk:(dusk:number)=>void}
const teal=0x1f9d8c,orange=0xf0744a,cream=0xfff0cf,gold=0xf2b63d,navy=0x23405a,iron=0x2c3b40,wood=0xb0713f

function stripes(s:Sculpt,x:number,y:number,z:number,w:number,d:number,drop:number,a:number,b:number) {
  const count=Math.max(4,Math.round(w/.42)),step=w/count
  for (let i=0;i<count;i++) {
    const px=x-w/2+step*(i+.5),color=i%2?b:a
    s.box(px,y-drop/2,z+d/2,step,.05,Math.hypot(d,drop),color,0,Math.atan2(drop,d))
    s.box(px,y-drop-.09,z+d,step,.20,.035,color)
  }
}

export function bicycle(s:Sculpt,x:number,z:number,turn:number,color:number,lean=.10) {
  const at=place(x,.33,z,1,1,1,0,turn,lean)
  const rod=(a:T.Vector3,b:T.Vector3,r:number,c:number)=>s.add(tube([a,b],r,6),{color:c,at})
  const wheel=new T.TorusGeometry(.32,.026,6,26)
  const back=v(-.52,0,0),front=v(.55,0,0),pedal=v(-.05,-.02,0),seat=v(-.20,.48,0),head=v(.40,.46,0)
  for (const hub of [back,front]) {
    s.add(wheel,{color:0x23262b,at:at.clone().multiply(place(hub.x,0,0))})
    s.add(new T.TorusGeometry(.293,.010,5,24),{color:0xd8d5c8,at:at.clone().multiply(place(hub.x,0,0))})
    for (let i=0;i<5;i++) {
      const a=i*Math.PI/5
      rod(v(hub.x-Math.cos(a)*.29,-Math.sin(a)*.29,0),v(hub.x+Math.cos(a)*.29,Math.sin(a)*.29,0),.004,0xd8d5c8)
    }
  }
  for (const [a,b] of [[back,pedal],[back,seat],[pedal,seat],[pedal,head],[v(-.17,.40,0),head]]) rod(a,b,.021,color)
  rod(front,v(.36,.60,0),.020,0xd8d5c8)
  s.add(tube([v(.30,.66,-.24),v(.36,.62,-.08),v(.36,.62,.08),v(.30,.66,.24)],.015,6),{color:0xd8d5c8,at})
  s.add(new T.SphereGeometry(1,10,8),{color:0x4b2e22,at:at.clone().multiply(place(-.22,.52,0,.135,.035,.070))})
  s.add(new T.TorusGeometry(.075,.012,5,14),{color:0x5a5f63,at:at.clone().multiply(place(-.05,-.02,.03))})
}

function lampPost(s:Sculpt,glow:Sculpt,x:number,z:number) {
  s.add(loft([{y:0,rx:.17,rz:.17},{y:.16,rx:.16,rz:.16},{y:.24,rx:.085,rz:.085},{y:.95,rx:.070,rz:.070},{y:1.0,rx:.095,rz:.095},{y:1.06,rx:.055,rz:.055},{y:3.3,rx:.042,rz:.042}],10),{color:iron,at:place(x,0,z)})
  s.add(loft([{y:3.28,rx:.10,rz:.10},{y:3.34,rx:.14,rz:.14}],6),{color:iron,at:place(x,0,z)})
  glow.add(loft([{y:3.34,rx:.12,rz:.12},{y:3.72,rx:.19,rz:.19}],6),{color:0xffdf98,at:place(x,0,z)})
  s.add(loft([{y:3.72,rx:.24,rz:.24},{y:3.80,rx:.17,rz:.17},{y:3.93,rx:.045,rz:.045},{y:4.02,rx:.03,rz:.03}],6),{color:iron,at:place(x,0,z)})
}

function floodlight(s:Sculpt,glow:Sculpt,x:number,z:number) {
  s.add(tube([v(x,0,z),v(x,6.4,z)],[.12,.065],8),{color:iron})
  s.box(x,.12,z,.44,.24,.44,0x8d8878)
  s.box(x,6.5,z,1.5,.09,.12,iron)
  for (const dx of [-.52,0,.52]) {
    s.box(x+dx,6.62,z+.05,.42,.32,.18,iron,0,.45)
    glow.box(x+dx,6.58,z+.15,.34,.24,.02,0xffe2a8,0,.45)
  }
}

function bench(s:Sculpt,x:number,z:number) {
  for (const dz of [-.16,0,.16]) s.box(x,.46,z+dz,2.3,.055,.13,wood)
  for (const y of [.68,.86]) s.box(x,y,z-.27,2.3,.13,.045,wood,0,-.16)
  for (const side of [-1,1]) {
    s.add(tube([v(x+side*.92,0,z+.22),v(x+side*.92,.42,z+.20),v(x+side*.92,.42,z-.20),v(x+side*.92,.96,z-.32)],.028,6),{color:iron})
    s.add(tube([v(x+side*.92,0,z-.26),v(x+side*.92,.42,z-.20)],.028,6),{color:iron})
  }
}

/** Low plank bleacher where classmates drop their bags and watch. */
function bleacher(s:Sculpt,seats:Seat[],x:number,z:number,length:number,rows:number,fill:number,venue:Venue) {
  const random=seeded(Math.round(x*10+length*7))
  const plank=venue==='street'?0xb9ac98:0xbd8350,frame=venue==='street'?0x8b8f92:0x7a4f33
  const dark=new T.Color(plank).multiplyScalar(.84).getHex()
  for (let row=0;row<rows;row++) {
    const y=.42+row*.40,dz=z-row*.80
    for (const k of [0,1]) s.box(x,y,dz-.10-k*.21,length,.06,.19,k?dark:plank)
    s.box(x,y-.30,dz+.18,length,.05,.24,dark)
    const count=Math.floor(length/.66)
    for (let i=0;i<count;i++) {
      const px=x-length/2+(i+.5)*length/count+(random()-.5)*.2,roll=random()
      if (roll<fill) seats.push({x:px,y:y-.05,z:dz-.12,seated:true,energy:random()})
      else if (roll<fill+.16) backpack(s,px,y+.03,dz-.16,random()*.8-.4,bagTones[Math.floor(random()*bagTones.length)])
    }
  }
  for (let px=-length/2+.25;px<=length/2;px+=(length-.5)/Math.max(2,Math.round(length/3))) {
    s.add(tube([v(x+px,0,z+.1),v(x+px,.42+(rows-1)*.40,z-(rows-1)*.80-.2)],.045,6),{color:frame})
    for (let row=0;row<rows;row++) s.box(x+px,(.39+row*.40)/2,z-row*.80-.2,.08,.39+row*.40,.08,frame)
  }
}

const bagTones=[0xd9493c,0x2f7fae,0xf2b63d,0x2f6e64,0x7a5aa6,0xe8692e]
/** School backpack with a front pocket, flap and straps. */
function backpack(s:Sculpt,x:number,y:number,z:number,turn:number,color:number) {
  const at=place(x,y,z,1,1,1,-.16,turn),deep=new T.Color(color).multiplyScalar(.68).getHex()
  s.add(loft([{y:0,rx:.19,rz:.11},{y:.04,rx:.205,rz:.125},{y:.30,rx:.195,rz:.115},{y:.42,rx:.155,rz:.090},{y:.47,rx:.09,rz:.05}],12),{color,at})
  s.add(loft([{y:.05,rx:.145,rz:.06,z:.095},{y:.10,rx:.155,rz:.075,z:.095},{y:.22,rx:.145,rz:.065,z:.095},{y:.25,rx:.12,rz:.03,z:.095}],10),{color:deep,at})
  s.add(tube([v(-.05,.45,0),v(0,.54,0),v(.05,.45,0)],.014,5),{color:deep,at})
  for (const side of [-1,1]) s.add(tube([v(side*.09,.42,-.09),v(side*.13,.26,-.19),v(side*.12,.05,-.12)],.020,5,.5),{color:deep,at})
  s.add(new T.SphereGeometry(.022,6,5),{color:cream,at:at.clone().multiply(place(.0,.20,.172))})
}

/** A few friends hanging out on the grass with their bags. */
function hangout(s:Sculpt,near:Seat[],x:number,z:number,count:number,turn:number,seed:number) {
  const random=seeded(seed*13+5)
  for (let i=0;i<count;i++) {
    const a=(i-(count-1)/2)*.95,seated=random()<.6
    near.push({x:x+Math.cos(turn)*a+(random()-.5)*.3,y:seated?-.04:0,z:z-Math.sin(turn)*a+(random()-.5)*.4,seated,turn:turn+(random()-.5)*.7,energy:.25+random()*.75})
  }
  for (let i=0;i<Math.max(2,count-1);i++) {
    backpack(s,x-Math.sin(turn)*.85+Math.cos(turn)*(i-1)*.52,0,z-Math.cos(turn)*.85-Math.sin(turn)*(i-1)*.52,turn+(random()-.5),bagTones[(seed+i)%bagTones.length])
  }
}

/** Row of bikes leaning on a steel rail. */
function bikeRack(s:Sculpt,x:number,z:number,count:number,seed:number) {
  const tones=[0xe8692e,0x2c8fa3,0xf2b63d,0xd9493c,0x5a8f4a,0x7a5aa6]
  const w=count*.62
  s.add(tube([v(x-w/2-.2,0,z-.25),v(x-w/2-.2,.62,z-.25),v(x+w/2+.2,.62,z-.25),v(x+w/2+.2,0,z-.25)],.03,6),{color:0xb9c4c6})
  for (let i=0;i<count;i++) bicycle(s,x-w/2+.31+i*.62,z,1.12+Math.sin(i*2.3)*.08,tones[(i+seed)%tones.length],.12)
}

/** Snack cart: striped parasol, glass jars and a little menu board. */
function snackCart(s:Sculpt,glow:Sculpt,seats:Seat[],x:number,z:number) {
  s.box(x,.78,z,1.7,.62,.78,0xf7e7c4)
  s.box(x,.80,z+.395,1.5,.40,.02,0xd9493c)
  s.box(x,1.12,z,1.85,.07,.92,wood)
  for (const side of [-1,1]) {
    s.add(new T.TorusGeometry(.33,.035,6,22),{color:0x23262b,at:place(x+side*.52,.36,z+.44)})
    for (let i=0;i<4;i++) s.add(tube([v(x+side*.52-Math.cos(i*.785)*.31,.36-Math.sin(i*.785)*.31,z+.44),v(x+side*.52+Math.cos(i*.785)*.31,.36+Math.sin(i*.785)*.31,z+.44)],.010,4),{color:0xd8d5c8})
  }
  for (let i=0;i<4;i++) {
    const jar=[0xff8f6b,0xffd76a,0x9fd4a0,0xf4a3b8][i]
    s.add(new T.CylinderGeometry(.11,.10,.26,10),{color:jar,at:place(x-.55+i*.29,1.29,z+.12)})
    s.add(new T.CylinderGeometry(.115,.115,.05,10),{color:cream,at:place(x-.55+i*.29,1.44,z+.12)})
  }
  glow.ball(x+.66,1.34,z+.1,.09,.11,.09,0xffdf98)
  s.add(tube([v(x-.2,1.1,z-.2),v(x-.2,2.65,z-.2)],.032,6),{color:cream})
  for (let i=0;i<10;i++) {
    const wedge=new T.ConeGeometry(1.45,.52,2,1,false,i*Math.PI/5,Math.PI/5)
    s.add(wedge,{color:i%2?cream:0xd9493c,at:place(x-.2,2.62,z-.2)})
    s.add(wedge,{color:i%2?cream:0xd9493c,at:place(x-.2,2.61,z-.2,1,.96,1)})
  }
  seats.push({x:x+.1,y:0,z:z-.75,seated:false,energy:.2},{x:x+1.45,y:0,z:z+.3,seated:false,turn:-1.2,energy:.6},{x:x-1.4,y:0,z:z+.45,seated:false,turn:1.1,energy:.5})
}

/** Three-storey school with open corridors, a tiled roof and a clock over the entrance. */
function school(s:Sculpt,glass:Sculpt,x:number,z:number,w:number) {
  const wall=0xf4cf7c,trim=0xfff3d9,rail=0x2f7d6b,deep=0xd3a554,floors=3,rise=2.9,h=floors*rise
  s.box(x,h/2,z-3.4,w,h,4.6,wall)
  const bays=Math.round(w/2.7),step=w/bays
  for (let level=0;level<floors;level++) {
    const y=level*rise
    s.box(x,y+rise-.12,z-.45,w+.3,.24,1.9,trim)
    if (level) {
      s.box(x,y+.95,z+.42,w,.08,.09,rail)
      for (let k=0;k<w/.42;k++) s.box(x-w/2+k*.42,y+.52,z+.42,.05,.85,.05,rail)
    }
    for (let i=0;i<=bays;i++) s.box(x-w/2+i*step,y+rise/2,z+.34,.26,rise,.26,trim)
    for (let i=0;i<bays;i++) {
      const wx=x-w/2+(i+.5)*step
      s.box(wx,y+1.40,z-1.07,1.75,1.45,.08,trim)
      glass.box(wx,y+1.40,z-1.02,1.55,1.25,.02,(i*7+level*3)%5<2?0xffdc92:0xa9cbd0)
      for (const dx of [-.39,0,.39]) s.box(wx+dx,y+1.40,z-1.0,.06,1.25,.04,rail)
    }
    s.box(x,y+.3,z-1.08,w,.6,.06,deep)
  }
  for (let row=0;row<6;row++) s.box(x,h+.16+row*.30,z+.50-row*.52,w+.9-row*.1,.12,.66,row%2?0xb5482f:0x9c3c29,0,.55)
  // Clock gable.
  s.box(x,h+1.15,z+.70,3.3,2.5,.5,wall)
  s.box(x,h+2.46,z+.72,3.7,.20,.7,trim)
  s.add(new T.ConeGeometry(2.5,1.1,4),{color:0xb5482f,at:place(x,h+3.1,z+.70,1,1,.32,0,Math.PI/4)})
  s.add(new T.CylinderGeometry(.82,.82,.10,28),{color:0x7a4f33,at:place(x,h+1.25,z+.98,1,1,1,Math.PI/2)})
  s.add(new T.CylinderGeometry(.72,.72,.12,28),{color:0xfff9ea,at:place(x,h+1.25,z+.99,1,1,1,Math.PI/2)})
  for (let i=0;i<12;i++) s.box(x+Math.sin(i*Math.PI/6)*.60,h+1.25+Math.cos(i*Math.PI/6)*.60,z+1.06,.05,.13,.02,navy,0,0,-i*Math.PI/6)
  // Ten to five: class is over.
  s.box(x-.13,h+1.40,z+1.07,.05,.52,.02,navy,0,0,1.05)
  s.box(x+.09,h+1.11,z+1.07,.07,.36,.02,navy,0,0,.62)
}

function mural(group:T.Group,f:Pitch,venue:Venue,x:number,z:number) {
  const canvas=document.createElement('canvas')
  canvas.width=1024
  canvas.height=340
  drawClubPrint(canvas.getContext('2d')!,venue)
  const map=new T.CanvasTexture(canvas)
  map.colorSpace=T.SRGBColorSpace
  map.anisotropy=8
  const sign=new T.Mesh(new T.PlaneGeometry(7.8,2.6),new T.MeshLambertMaterial({map,emissive:0xffffff,emissiveMap:map,emissiveIntensity:.18}))
  sign.position.set(x,1.72,z+.07)
  sign.receiveShadow=true
  const frame=new Sculpt()
  frame.box(x,1.72,z,8.05,2.85,.10,0x4b3527)
  for (const side of [-1,1]) frame.add(tube([v(x+side*3.5,0,z-.12),v(x+side*3.5,3.2,z-.12)],.07,7),{color:0x4b3527})
  group.add(sign,frame.mesh(rimToon({vertexColors:true})))
  void paintMural(canvas,venue).then(changed=>{ if (changed && sign.parent===group) map.needsUpdate=true })
}

const facades=[0xe0a06c,0xc9745a,0xe9cf9c,0x8fa79a,0xd98a7a,0xb7a0b4,0xf0dcb4]
function townhouse(s:Sculpt,glass:Sculpt,x:number,z:number,w:number,floors:number,seed:number,shop:boolean) {
  const random=seeded(seed*31+7),wall=facades[seed%facades.length],h=floors*2.35+.7,d=4.2
  const trim=0xfff0d6,shutter=[0x2f6e64,0x3c5f86,0x9a4936,0x587a42][seed%4]
  const deep=new T.Color(wall).multiplyScalar(.80).getHex()
  s.box(x,h/2,z-d/2,w,h,d,wall)
  s.box(x,.28,z+.03,w+.04,.56,.10,deep)
  s.box(x,h-.06,z-d/2+.05,w+.34,.20,d+.36,trim)
  s.box(x,2.62,z+.04,w+.06,.13,.14,trim)
  // Pitched tile roof with a visible front slope.
  const roof=[0x9a4a35,0x7c4a3c,0xb35f3d][seed%3]
  for (let row=0;row<5;row++) s.box(x,h+.13+row*.30,z-.12-row*.42,w+.40-row*.06,.12,.56,row%2?roof:new T.Color(roof).multiplyScalar(.86).getHex(),0,.62)
  s.box(x+(random()-.5)*w*.5,h+1.5,z-1.5,.55,1.4,.55,0x9c5b46)
  const columns=Math.max(2,Math.round(w/1.65)),step=w/columns
  for (let level=shop?1:0;level<floors;level++) for (let c=0;c<columns;c++) {
    const wx=x-w/2+step*(c+.5),wy=level*2.35+1.55
    if (level===0 && c===Math.floor(columns/2)) {
      s.box(wx,1.05,z+.03,1.0,2.1,.08,trim)
      s.box(wx,1.0,z+.06,.80,1.9,.08,shutter)
      glass.box(wx,1.6,z+.11,.5,.45,.02,0xffdf9a)
      continue
    }
    s.box(wx,wy,z+.03,.86,1.24,.07,trim)
    glass.box(wx,wy,z+.075,.68,1.06,.02,random()>.45?0xffdc92:0x9cc3cf)
    s.box(wx,wy,z+.09,.05,1.06,.03,trim)
    s.box(wx,wy+.12,z+.09,.68,.05,.03,trim)
    for (const side of [-1,1]) s.box(wx+side*.60,wy,z+.07,.30,1.22,.06,shutter)
    if (random()>.45) {
      s.box(wx,wy-.70,z+.17,.86,.18,.24,0x8b5638)
      for (let k=0;k<5;k++) s.ball(wx-.32+k*.16,wy-.55,z+.19,.11,.10,.10,[0x4f8a45,0xff8a7a,0x4f8a45,0xffd76a,0x4f8a45][k])
    }
  }
  if (shop) {
    s.box(x,1.25,z+.04,w-.5,2.0,.08,0x3a2d2a)
    glass.box(x-.45,1.25,z+.09,w-1.9,1.6,.02,0xffd98a)
    s.box(x+w/2-.80,1.05,z+.08,.85,1.95,.06,shutter)
    s.box(x,2.62,z+.14,w-.4,.42,.14,shutter)
    stripes(s,x,2.42,z+.1,w-.3,1.25,.42,[0xd8503f,0x1f9d8c,0xe39a2c][seed%3],cream)
    for (const dx of [-1.1,.3]) {
      s.add(tube([v(x+dx,0,z+1.7),v(x+dx,.66,z+1.7)],.03,6),{color:iron})
      s.add(new T.CylinderGeometry(.36,.36,.05,14),{color:cream,at:place(x+dx,.68,z+1.7)})
      for (const side of [-1,1]) s.box(x+dx+side*.52,.40,z+1.7,.34,.06,.34,shutter)
    }
  }
}

function park(group:T.Group,s:Sculpt,glow:Sculpt,seats:Seat[],trees:TreeSpot[],f:Pitch) {
  const random=seeded(36),l=f.length,far=-f.width/2
  const stand=Math.min(11,l*.36),center=-l*.17
  bleacher(s,seats,center,far-9.3,stand,3,.62,'park')
  const lawn=new T.Mesh(new T.PlaneGeometry(l+170,190),new T.MeshLambertMaterial({color:0x6c9c3e}))
  lawn.rotation.x=-Math.PI/2
  lawn.position.y=-.06
  group.add(lawn)
  for (const x of [l*.20,l*.40]) {
    bench(s,x,far-4.6)
    seats.push({x:x-.55,y:.38,z:far-4.55,seated:true,energy:.9},{x:x+.25,y:.38,z:far-4.55,seated:true})
  }
  for (const x of [-l*.40,l*.14,l*.47]) lampPost(s,glow,x,far-4.9)
  // Quiet road between the trees, with a pavement on both sides.
  const road=new T.Mesh(new T.PlaneGeometry(l+120,4.2),new T.MeshLambertMaterial({color:0x6a6c70}))
  road.rotation.x=-Math.PI/2
  road.position.set(0,.02,far-16.6)
  road.receiveShadow=true
  group.add(road)
  for (const z of [far-14.3,far-18.9]) s.box(0,.05,z,l+120,.12,z<far-15?1.1:.34,0xe2cfa6)
  for (let x=-l/2-30;x<l/2+30;x+=2.8) s.box(x,.03,far-16.6,1.3,.012,.11,0xf6e6be)
  bikeRack(s,l*.03,far-4.55,5,0)
  bicycle(s,l*.31,far-4.4,.16,0xe8692e)
  bicycle(s,-l*.46,far-4.4,-.3,0x2c8fa3)
  snackCart(s,glow,seats,l*.13,far-6.5)
  school(s,glow,l*.06,far-30,Math.min(34,l*.8))
  // Picnic spot.
  const px=l*.33,pz=far-9.6
  for (let i=0;i<6;i++) for (let k=0;k<4;k++) s.box(px-1.1+i*.44,.10,pz-.7+k*.44,.44,.03,.44,(i+k)%2?0xe2574b:0xfff3dc)
  s.box(px+.4,.28,pz-.1,.55,.32,.38,wood)
  s.add(tube([v(px+.16,.40,pz-.1),v(px+.4,.68,pz-.1),v(px+.64,.40,pz-.1)],.022,6),{color:wood})
  seats.push({x:px-1.0,y:-.02,z:pz-.6,seated:true,turn:.4},{x:px-.2,y:-.02,z:pz-.85,seated:true,turn:-.2})
  // Treeline: a loose front row, then two denser rows for depth.
  for (let x=-l/2-9;x<l/2+11;x+=4.7) {
    if (Math.abs(x-center)>stand/2+1.8) trees.push({x:x+random()*1.4,z:far-11.3-random()*1.5,scale:1.05+random()*.30,warm:random()>.78})
  }
  for (const [row,gap] of [[20.6,4.3],[27,5.2]] as const) for (let x=-l/2-20;x<l/2+22;x+=gap) {
    if (Math.abs(x-l*.06)<Math.min(34,l*.8)*.40 && random()<.72) continue
    trees.push({x:x+random()*2,z:far-row-random()*3,scale:1.30+random()*.55,warm:random()>.66})
  }
  for (const side of [-1,1]) for (let z=far-4;z<f.width/2+5;z+=5.2) {
    trees.push({x:side*(l/2+9+random()*3),z:z+random()*1.5,scale:1.15+random()*.4,warm:random()>.7})
  }
  const hills=[0x86b06a,0x6f9f6c,0x9dbb7b]
  for (let i=0;i<9;i++) s.add(new T.SphereGeometry(1,20,12),{color:hills[i%3],at:place((i-4)*(l/8+9),-2.4,far-46-random()*12,13+random()*9,7+random()*5,12)})
  for (const side of [-1,1]) for (let i=0;i<3;i++) townhouse(s,glow,l*.06+side*(Math.min(34,l*.8)/2+5+i*7),far-32-random()*3,4.4+random()*1.4,2+i%2,i+3+side,false)
  addFlowers(group,[
    [-l/2-6,l/2+6,far-4.2,far-2.3],[l*.16,l/2+8,far-10.6,far-8],[-l/2-9,center-stand/2-.6,far-10.6,far-8],
    [-l/2-8,-l/2-1.6,far,f.width/2+3],[l/2+1.6,l/2+8,far,f.width/2+3],[-l/2,l/2,f.width/2+2.0,f.width/2+4.2],
  ],1.7)
}

function street(group:T.Group,s:Sculpt,glow:Sculpt,seats:Seat[],trees:TreeSpot[],f:Pitch) {
  const random=seeded(27),l=f.length,far=-f.width/2
  const surround=new T.Mesh(new T.PlaneGeometry(l+170,190),new T.MeshLambertMaterial({color:0xa68f78}))
  surround.rotation.x=-Math.PI/2
  surround.position.y=-.06
  const road=new T.Mesh(new T.PlaneGeometry(l+90,6.4),new T.MeshLambertMaterial({color:0x59636c}))
  road.rotation.x=-Math.PI/2
  road.position.set(0,.012,far-13.4)
  road.receiveShadow=true
  group.add(surround,road)
  for (const z of [far-10.1,far-16.7]) s.box(0,.07,z,l+90,.14,.26,0xe4d3b5)
  for (let x=-l/2-26;x<l/2+28;x+=2.8) s.box(x,.022,far-13.4,1.3,.012,.13,0xf6e6be)
  for (let i=0;i<7;i++) s.box(l*.02+i*.62,.022,far-13.4,.36,.012,5.6,0xf6e6be)
  bleacher(s,seats,-l*.20,far-4.9,Math.min(9,l*.30),3,.62,'street')
  bikeRack(s,l*.02,far-4.6,4,2)
  snackCart(s,glow,seats,-l*.44,far-7.6)
  // Chain-link fence with a painted rail.
  const fence:number[]=[],fz=far-2.35,fx=l/2+3.0,height=2.3
  for (let x=-fx;x<fx;x+=.34) {
    fence.push(x,.25,fz,Math.min(fx,x+2.05),height,fz,x,height,fz,Math.min(fx,x+2.05),.25,fz)
  }
  const wire=new T.BufferGeometry()
  wire.setAttribute('position',new T.Float32BufferAttribute(fence,3))
  group.add(new T.LineSegments(wire,new T.LineBasicMaterial({color:0xdfe6e2,transparent:true,opacity:.28})))
  for (let x=-fx;x<=fx+.1;x+=fx/6) s.add(tube([v(x,0,fz),v(x,height+.12,fz)],.045,7),{color:0x2f6e64})
  s.add(tube([v(-fx,height,fz),v(fx,height,fz)],.038,7),{color:0x2f6e64})
  let x=-l/2-17,i=0
  while (x<l/2+17) {
    const w=4.6+random()*2.4
    townhouse(s,glow,x+w/2,far-19.4-random()*.7,w,2+Math.floor(random()*2.4),i,i%3===1)
    x+=w+.12
    i++
  }
  for (let k=0;k<9;k++) townhouse(s,glow,(k-4)*(l/9+5),far-30,6,4+k%3,k+2,false)
  // Power poles with sagging lines.
  const poles=[-l*.52,-l*.17,l*.18,l*.53]
  poles.forEach((px,k)=>{
    s.add(tube([v(px,0,far-17.3),v(px,7.4,far-17.3)],[.15,.10],8),{color:0x6d4a36})
    s.box(px,6.9,far-17.3,1.7,.12,.12,0x6d4a36)
    const next=poles[k+1]
    if (next===undefined) return
    for (const dz of [-.7,0,.7]) s.add(tube(Array.from({length:9},(_,n)=>v(T.MathUtils.lerp(px,next,n/8)+dz,7.0-Math.sin(n/8*Math.PI)*.75,far-17.3)),.014,4),{color:0x2b2b30})
  })
  for (const tx of [l*.09,l*.33,l*.55,-l*.48,-l*.62]) {
    trees.push({x:tx,z:far-8.2,scale:.98+random()*.2,warm:random()>.35,kind:Math.floor(random()*2)})
    s.add(loft([{y:0,rx:.72,rz:.72},{y:.34,rx:.76,rz:.76}],8),{color:0xb86d4e,at:place(tx,0,far-8.2)})
  }
  for (const lx of [-l*.40,l*.21,l*.46]) lampPost(s,glow,lx,far-9.2)
  for (const bx of [l*.15,l*.40]) {
    bench(s,bx,far-5.2)
    seats.push({x:bx-.5,y:.38,z:far-5.15,seated:true,energy:.85},{x:bx+.35,y:.38,z:far-5.15,seated:true})
  }
  bicycle(s,l*.27,far-4.4,.12,0xe8692e)
  bicycle(s,l*.31,far-4.7,.20,0x3a78b0)
  bicycle(s,-l*.45,far-4.5,-.15,0xd9a72e)
  addStreetModel(group,'motorbike',l*.24,far-9.0,1.2)
  addFlowers(group,[[l*.05,l*.5,far-3.6,far-2.8],[-l*.5,-l*.4,far-3.6,far-2.8]],1.6)
}

function palm(s:Sculpt,x:number,z:number,k:number,seed:number) {
  const random=seeded(seed*17+3),lean=(random()-.5)*1.3
  const trunk=Array.from({length:7},(_,i)=>v(x+lean*(i/6)**2,i*.82*k,z))
  s.add(tube(trunk,[.24,.17,.15,.14,.13,.12,.10],8),{color:(p,out)=>out.set(Math.floor(p.y*3.6)%2?0xa87b52:0x8f6442)})
  const top=trunk[6]
  for (let i=0;i<11;i++) {
    const a=i*.571+random()*.2,reach=(1.9+random()*.5)*k,cx=Math.cos(a),cz=Math.sin(a)
    const spine=[0,.35,.7,1].map(t=>v(top.x+cx*reach*t,top.y+.55*Math.sin(t*2.1)*k-t*t*1.0*k,top.z+cz*reach*t))
    s.add(tube(spine,[.07,.30,.26,.02],6,.16),{color:(p,out)=>out.set(i%2?0x4f9a56:0x79b356).multiplyScalar(.75+.25*T.MathUtils.smoothstep(p.y,top.y-.8,top.y+.5))})
  }
  for (let i=0;i<3;i++) s.ball(top.x+Math.cos(i*2.1)*.16,top.y-.12,top.z+Math.sin(i*2.1)*.16,.12,.13,.12,0x7a4d2c)
}

function waterfront(group:T.Group,s:Sculpt,glow:Sculpt,seats:Seat[],f:Pitch) {
  const random=seeded(52),l=f.length,far=-f.width/2
  const water=new T.ShaderMaterial({
    uniforms:{time:climate.uTime,dusk:climate.uDusk},
    vertexShader:`
      varying vec2 waterWorld;
      void main() {
        vec4 world=modelMatrix*vec4(position,1.0);
        waterWorld=world.xz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,
    fragmentShader:`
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
      }`,
  })
  const sea=new T.Mesh(new T.PlaneGeometry(l+190,200),water)
  sea.rotation.x=-Math.PI/2
  sea.position.set(0,-.9,0)
  group.add(sea)
  const edge=far-15
  s.box(0,-.45,edge+.1,l+40,.9,.4,0x9a7650)
  for (let x=-l/2-19;x<l/2+20;x+=2.6) {
    s.add(tube([v(x,-.9,edge+.2),v(x,1.05,edge+.2)],.075,7),{color:0xf3e6c8})
    s.ball(x,1.10,edge+.2,.11,.09,.11,0x2f8fa8)
  }
  for (const y of [.55,.92]) s.add(tube([v(-l/2-19,y,edge+.2),v(l/2+19,y,edge+.2)],.035,6),{color:0xf3e6c8})
  bleacher(s,seats,-l*.18,far-6.6,Math.min(10,l*.32),3,.62,'waterfront')
  bikeRack(s,l*.02,far-5.0,4,1)
  snackCart(s,glow,seats,l*.50,far-6.4)
  for (const x of [l*.13,l*.27,l*.41]) {
    const color=[0xe2574b,0x2f8fa8,0xf2b63d][Math.round(x*3)%3]
    s.add(tube([v(x,0,far-7.4),v(x,2.6,far-7.4)],.035,6),{color:cream})
    for (let i=0;i<10;i++) {
      const a=i*Math.PI/5
      const wedge=new T.ConeGeometry(1.35,.55,2,1,false,a,Math.PI/5)
      s.add(wedge,{color:i%2?cream:color,at:place(x,2.55,far-7.4)})
      s.add(wedge,{color:i%2?cream:color,at:place(x,2.545,far-7.4,1,.98,1)})
    }
    for (const side of [-1,1]) {
      s.box(x+side*.78,.34,far-7.1,.55,.07,1.25,color)
      s.box(x+side*.78,.62,far-7.75,.55,.07,.72,color,0,.95)
      seats.push({x:x+side*.78,y:.30,z:far-7.25,seated:true})
    }
  }
  for (let x=-l/2-7,i=0;x<l/2+9;x+=5.6,i++) if (Math.abs(x+l*.16)>l*.21+1) palm(s,x+random(),far-10.5-random()*2,.95+random()*.3,i)
  for (const side of [-1,1]) for (let i=0;i<3;i++) palm(s,side*(l/2+8+random()*2),far+2+i*f.width*.36,1+random()*.25,i+20+side)
  for (const lx of [-l*.42,l*.05,l*.47]) lampPost(s,glow,lx,far-4.2)
  bicycle(s,l*.20,far-4.3,.2,0x2c8fa3)
  // Sailing boats with shaped hulls.
  for (const [i,x] of [-l*.44,-l*.05,l*.17,l*.46].entries()) {
    const z=edge-9-i%2*9-random()*3,hull=[0xe2574b,0xfff0cf,0x2f8fa8,0xf2b63d][i]
    s.add(loft([{y:0,rx:.95,rz:.28},{y:.28,rx:1.5,rz:.50},{y:.55,rx:1.75,rz:.58}],16),{color:hull,at:place(x,-1.0,z,1.3)})
    s.box(x,-.22,z,3.6,.10,1.0,0xb98350)
    s.add(tube([v(x,-.3,z),v(x,5.0,z)],.05,6),{color:0x8a5d3a})
    const sail=new T.BufferGeometry()
    sail.setAttribute('position',new T.Float32BufferAttribute([.12,.35,0,.12,4.9,0,2.2,.45,.35,-.12,.45,0,-1.6,.45,.25,-.12,4.1,0],3))
    sail.setAttribute('normal',new T.Float32BufferAttribute(Array(6).fill([0,.2,1]).flat(),3))
    s.add(sail,{color:i%2?0xffd59a:0xfffaf0,at:place(x,0,z)})
    const back=sail.clone()
    back.setIndex([0,2,1,3,5,4])
    s.add(back,{color:i%2?0xffd59a:0xfffaf0,at:place(x,0,z)})
  }
  const bx=l*.33,bz=edge-26
  s.add(new T.SphereGeometry(1,12,8),{color:0x8a8577,at:place(bx,-1.2,bz,5,1.6,3.4)})
  for (let i=0;i<8;i++) s.add(loft([{y:i*.95,rx:1.15-i*.07,rz:1.15-i*.07},{y:(i+1)*.95,rx:1.08-i*.07,rz:1.08-i*.07}],16),{color:i%2?0xd8503f:cream,at:place(bx,.1,bz)})
  s.add(new T.CylinderGeometry(.95,.95,.14,16),{color:iron,at:place(bx,7.8,bz)})
  glow.add(new T.CylinderGeometry(.42,.42,.8,10),{color:0xffd88a,at:place(bx,8.25,bz)})
  s.add(new T.ConeGeometry(.72,.7,14),{color:0xd8503f,at:place(bx,9.0,bz)})
  for (let i=0;i<6;i++) s.add(new T.SphereGeometry(1,18,10),{color:[0x6d7fa0,0x8590aa,0x5f7596][i%3],at:place((i-2.5)*24,-2,-f.width/2-88-random()*8,20,7+random()*6,8)})
  const sun=new T.Mesh(new T.CircleGeometry(4.2,48),new T.MeshBasicMaterial({color:0xffd69f,fog:false,toneMapped:false,transparent:true,depthWrite:false}))
  sun.position.set(11,8.5,edge-74)
  sun.renderOrder=-5
  group.add(sun)
  addFlowers(group,[[-l/2,l/2,far-3.4,far-2.8]],1.2)
  return sun
}

export function buildScenery(group:T.Group,f:Pitch,venue:Venue,fine:boolean):Scenery {
  const s=new Sculpt(),glow=new Sculpt(),seats:Seat[]=[],near:Seat[]=[],trees:TreeSpot[]=[]
  const flags:Parameters<typeof addFlags>[1]=[]
  const far=-f.width/2,l=f.length
  let sun:ReturnType<typeof waterfront>|undefined
  if (venue==='park') park(group,s,glow,seats,trees,f)
  else if (venue==='street') street(group,s,glow,seats,trees,f)
  else sun=waterfront(group,s,glow,seats,f)
  // Small groups of classmates around the pitch. Nobody bought a ticket here.
  hangout(s,near,-l*.34,far-2.75,4,0,1)
  hangout(s,near,l*.20,far-2.85,3,0,2)
  if (l>30) hangout(s,near,-l*.04,far-2.8,3,0,5)
  for (const side of [-1,1]) {
    hangout(s,near,side*(l/2+3.4),far+f.width*.16,fine?4:3,-side*Math.PI/2,3+side)
    hangout(s,near,side*(l/2+3.9),far+f.width*.30,3,-side*Math.PI/2,8+side)
    if (l>30) hangout(s,near,side*(l/2+3.6),far+f.width*.78,4,-side*Math.PI/2,12+side)
  }
  const random=seeded(19)
  for (const side of [-1,1]) flags.push({x:(venue==='park'?-l*.17:-l*.19)+side*1.4,y:2.5,z:far-(venue==='street'?6.9:venue==='park'?11.3:8.6),color:side<0?teal:orange,size:.85})
  addSpectators(group,fine?seats:seats.filter((_,i)=>i%5!==0),false)
  addSpectators(group,near,fine,false)
  addFlags(group,flags)
  addTrees(group,trees)
  if (venue==='street') mural(group,f,venue,l*.26,far-2.75)
  for (const x of [-l*.42,l*.37]) floodlight(s,glow,x,far-3.98)
  addEquipment(group,l*.06,far-3.3)
  addSidelineKit(group,-l*.06,far-3.1)
  group.add(s.mesh(rimToon({vertexColors:true})))
  const lamps=new T.MeshBasicMaterial({vertexColors:true})
  if (glow.build().index!.count) group.add(glow.mesh(lamps,false))
  // Only replay cameras can turn this way, so these trees stay hidden during play.
  const nearSide=new T.Group(),row:TreeSpot[]=[]
  for (let x=-l/2-14;x<l/2+16;x+=4.4) row.push({x:x+random()*1.5,z:f.width/2+17+random()*4,scale:1.2+random()*.5,warm:random()>.7})
  addTrees(nearSide,row)
  nearSide.visible=false
  group.add(nearSide)
  const life=new StreetLife(f,venue,fine)
  group.add(life.group)
  return {
    nearSide,life,
    setDusk(dusk) {
      lamps.color.setScalar(T.MathUtils.lerp(.62,1.25,dusk))
      if (sun) {
        sun.material.opacity=1-T.MathUtils.smoothstep(dusk,.26,.78)
        sun.visible=sun.material.opacity>.01
      }
    },
  }
}
