import * as T from 'three'
import type {Pitch} from '../../../shared/formats'
import type {Venue} from '../../../shared/types'
import {drawClubPrint,paintMural} from '../assets/venues/murals'
import {bush,cliff,fountain,gate,lantern,path,pavement,planter,road,rocks,signal,streetLight,townHouse,wall} from '../assets/venues/landscape'
import {addProp,bicycle} from '../assets/venues/props'
import {vehicle,type VehicleId} from '../assets/venues/vehicles'
import type {FolkId} from '../assets/characters/people'
import {addFlags,addSpectators,type Seat} from './crowd'
import {addEquipment,addSidelineKit} from './equipment'
import {addFlowers,addTrees,climate,type TreeSpot} from './nature'
import {StreetLife} from './life'
import type {Step} from './modeller'
import {loft,place,Sculpt,seeded,tube,v} from './sculpt'
import {rimToon} from './vfx'

/** Everything behind the far touchline and the goals. The camera never looks toward +Z, so that side stays open. */
export interface Scenery {
  nearSide:T.Group
  /** Everybody who moves around the pitch, once `traffic` has brought them. */
  life?:StreetLife
  setDusk:(dusk:number)=>void
  spectators(group:T.Group):Generator<Step>
  traffic(group:T.Group):Generator<Step>
}
const cream=0xfff0cf,navy=0x23405a,iron=0x2c3b40

function floodlight(s:Sculpt,glow:Sculpt,x:number,z:number) {
  s.add(tube([v(x,0,z),v(x,6.4,z)],[.12,.065],8),{color:iron})
  s.box(x,.12,z,.44,.24,.44,0x8d8878)
  s.box(x,6.5,z,1.5,.09,.12,iron)
  for (const dx of [-.52,0,.52]) {
    s.box(x+dx,6.62,z+.05,.42,.32,.18,iron,0,.45)
    glow.box(x+dx,6.58,z+.15,.34,.24,.02,0xffe2a8,0,.45)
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
  if (seed%3===2) near.push({x:x+Math.cos(turn)*(count*.5+.25)+Math.sin(turn)*.35,y:0,z:z-Math.sin(turn)*(count*.5+.25)+Math.cos(turn)*.35,seated:false,turn:turn-.4,who:'puppy'})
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

/** A cart with its seller behind and a customer or two in front. */
function stall(s:Sculpt,seats:Seat[],kind:'drinkCart'|'breadCart',x:number,z:number) {
  addProp(s,kind,x,z)
  seats.push({x:x-.15,y:0,z:z-.95,seated:false,energy:.2,who:kind==='drinkCart'?'barista':'baker'},
    {x:x+1.75,y:0,z:z+.35,seated:false,turn:-1.2,energy:.6,who:kind==='drinkCart'?'girl':'mum'},{x:x-1.75,y:0,z:z+.45,seated:false,turn:1.1,energy:.5,who:kind==='drinkCart'?'dad':'grandma'})
}
/** Park bench with room for two. */
function benchFor(s:Sculpt,seats:Seat[],x:number,z:number,pair:[FolkId,FolkId]|[]) {
  addProp(s,'bench',x,z)
  pair.forEach((who,i)=>seats.push({x:x-.42+i*.86,y:.42,z:z-.04,seated:true,energy:.55+i*.3,who}))
}
function picnicFor(s:Sculpt,seats:Seat[],x:number,z:number) {
  addProp(s,'picnic',x,z,.12)
  seats.push({x:x-.65,y:0,z:z+.10,seated:true,turn:.5,who:'mum'},{x:x+.05,y:0,z:z-.42,seated:true,turn:-.1,who:'girl'},{x:x+.95,y:0,z:z+.35,seated:false,turn:-.5,who:'puppy'})
}
function parked(group:T.Group,id:VehicleId,x:number,z:number,turn:number,color?:number) {
  const model=vehicle(id,color)
  model.position.set(x,0,z)
  model.rotation.y=turn
  group.add(model)
}
/** Row of toy-town fronts between two points, shops mixed in. */
function row(s:Sculpt,glow:Sculpt,from:number,to:number,z:number,seed:number,low:number,high:number) {
  const random=seeded(seed*19+5)
  let x=from,i=seed
  while (x<to-3.4) {
    const w=Math.min(to-x,4.4+random()*2.2)
    townHouse(s,glow,x+w/2,z-random()*.4,w,low+Math.floor(random()*(high-low+1)),i,i%2===1)
    x+=w+.10
    i++
  }
}
function meadow(group:T.Group,l:number,color:number) {
  const lawn=new T.Mesh(new T.PlaneGeometry(l+170,190),new T.MeshLambertMaterial({color}))
  lawn.rotation.x=-Math.PI/2
  lawn.position.y=-.06
  group.add(lawn)
}

/** City park: sandy paths, fountain, planted ring, stone wall with a gate, then the road and the school. */
function park(group:T.Group,s:Sculpt,glow:Sculpt,seats:Seat[],trees:TreeSpot[],f:Pitch) {
  const random=seeded(36),l=f.length,far=-f.width/2
  const stand=Math.min(11,l*.36),center=-l*.17,door=l*.31,ring=-l*.44
  bleacher(s,seats,center,far-9.3,stand,3,.62,'park')
  meadow(group,l,0x5fa344)
  path(s,-l/2-26,far-6.6,l/2+26,far-6.6,2.9)
  path(s,door,far-6.6,door,far-14.0,2.6)
  path(s,ring,far-6.6,ring,far-10.4,1.8)
  fountain(s,door,far-10.4,1.55)
  planter(s,ring,far-10.6,1.35)
  trees.push({x:ring,y:.40,z:far-10.6,scale:.92,kind:0})
  benchFor(s,seats,l*.20,far-4.6,['grandpa','grandma']);benchFor(s,seats,l*.40,far-4.6,['mum','boy'])
  benchFor(s,seats,door-3.6,far-11.6,[]);benchFor(s,seats,door+3.6,far-11.6,['cyclist','dad'])
  for (const x of [-l*.40,l*.14,l*.47]) lantern(s,glow,x,far-4.9)
  // Wall and gate toward the road.
  const wz=far-13.75
  wall(s,-l/2-24,door-2.0,wz);wall(s,door+2.0,l/2+24,wz)
  gate(s,glow,door,wz)
  road(s,far-16.6,4.4,l+110,door)
  pavement(s,far-20.0,2.0,l+110)
  bikeRack(s,l*.03,far-4.55,5,0)
  bicycle(s,l*.31,far-4.4,.16,0xe8692e)
  bicycle(s,-l*.46,far-4.4,-.3,0x2c8fa3)
  stall(s,seats,'drinkCart',l*.115,far-9.0)
  stall(s,seats,'breadCart',l*.52,far-9.2)
  picnicFor(s,seats,-l*.62,far-9.6);picnicFor(s,seats,l*.115,far-11.9)
  addProp(s,'parasol',-l*.62-1.5,far-10.6)
  const width=Math.min(34,l*.8),middle=l*.06
  school(s,glow,middle,far-29,width)
  row(s,glow,middle+width/2+1.5,l/2+30,far-22.2,3,2,4)
  row(s,glow,-l/2-30,middle-width/2-1.5,far-22.2,6,2,4)
  // Trees and shrubs inside the wall, thick where nobody sits.
  const free=(x:number)=>Math.abs(x-center)>stand/2+1.2&&Math.abs(x-door)>5.2&&Math.abs(x-ring)>2.6
  for (let x=-l/2-14,i=0;x<l/2+16;x+=3.6,i++) {
    const at=x+random()*1.2
    if (free(at)) trees.push({x:at,z:far-12.2-random()*.5,scale:.78+random()*.24,kind:[0,1,2,0][i%4],warm:random()>.84})
    if (free(at+1.8)) bush(s,at+1.8,far-11.9-random()*.6,.85+random()*.35,i)
  }
  for (let x=-l/2-10,i=0;x<l/2+11;x+=6.1,i++) if (Math.abs(x-door)>2.4) bush(s,x,far-8.55,.55+random()*.2,i+3)
  for (let x=-l/2-20;x<l/2+22;x+=6.4) if (Math.abs(x-middle)<width/2+1 && Math.abs(x-middle)>3.4) trees.push({x,z:far-22.6-random(),scale:.92+random()*.25,warm:random()>.6})
  for (const side of [-1,1]) for (let z=far-3.6,i=0;z<f.width/2+5;z+=4.6,i++) {
    trees.push({x:side*(l/2+8.4+random()*2.6),z:z+random()*1.2,scale:1.0+random()*.35,kind:[2,0,1][i%3],warm:random()>.80})
    bush(s,side*(l/2+7.0+random()),z+2.2,.8+random()*.4,i)
  }
  rocks(s,l*.62,far-8.6,1.0,2);rocks(s,-l*.56,far-4.9,.8,5)
  const hills=[0x73b665,0x5fa566,0x8cc070]
  for (let i=0;i<9;i++) s.add(new T.SphereGeometry(1,20,12),{color:hills[i%3],at:place((i-4)*(l/8+9),-2.4,far-50-random()*12,13+random()*9,7+random()*5,12)})
  addFlowers(group,[
    [-l/2-6,l/2+6,far-4.2,far-2.3],[-l/2-9,center-stand/2-.6,far-10.6,far-8.6],
    [-l/2-8,-l/2-1.6,far,f.width/2+3],[l/2+1.6,l/2+8,far,f.width/2+3],[-l/2,l/2,f.width/2+2.0,f.width/2+4.2],
  ],1.5)
}

/** Shopping street: pavement, a road with a crossing and signals, and a full row of coloured houses. */
function street(group:T.Group,s:Sculpt,glow:Sculpt,seats:Seat[],trees:TreeSpot[],f:Pitch) {
  const random=seeded(27),l=f.length,far=-f.width/2,cross=l*.02+1.86
  meadow(group,l,0x9b958f)
  pavement(s,far-7.2,5.4,l+90)
  road(s,far-13.4,6.4,l+90,cross)
  pavement(s,far-18.1,2.7,l+90)
  bleacher(s,seats,-l*.20,far-4.9,Math.min(9,l*.30),3,.62,'street')
  bikeRack(s,l*.02,far-4.6,4,2)
  stall(s,seats,'drinkCart',-l*.45,far-5.4)
  stall(s,seats,'breadCart',l*.53,far-5.5)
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
  row(s,glow,-l/2-24,l/2+24,far-19.6,1,2,4)
  for (let k=0;k<9;k++) townHouse(s,glow,(k-4)*(l/9+5.4),far-29,6.4,4+k%3,k+2,false)
  // Power poles with sagging lines.
  const poles=[-l*.52,-l*.17,l*.18,l*.53]
  poles.forEach((px,k)=>{
    s.add(tube([v(px,0,far-17.3),v(px,7.4,far-17.3)],[.15,.10],8),{color:0x6d4a36})
    s.box(px,6.9,far-17.3,1.7,.12,.12,0x6d4a36)
    const next=poles[k+1]
    if (next===undefined) return
    for (const dz of [-.7,0,.7]) s.add(tube(Array.from({length:9},(_,n)=>v(T.MathUtils.lerp(px,next,n/8)+dz,7.0-Math.sin(n/8*Math.PI)*.75,far-17.3)),.014,4),{color:0x2b2b30})
  })
  // Traffic keeps right: each signal stands on the driver's side of the crossing.
  signal(s,glow,cross-3.1,far-9.75,1);signal(s,glow,cross+3.1,far-17.05,-1)
  for (const lx of [-l*.40,l*.24,l*.48]) streetLight(s,glow,lx,far-9.6,-1)
  for (const [i,tx] of [l*.12,l*.33,l*.62,-l*.33,-l*.62].entries()) {
    trees.push({x:tx,y:.24,z:far-8.9,scale:.78+random()*.16,warm:i%2===1,kind:i%2})
    s.box(tx,.22,far-8.9,1.7,.34,1.3,0xaeb4ba);s.box(tx,.40,far-8.9,1.46,.04,1.06,0x6b4a35)
    for (const side of [-1,1]) s.ball(tx+side*.45,.46,far-8.75,.28,.22,.28,i%2?0x2fa35a:0x1f7a4c)
  }
  benchFor(s,seats,l*.15,far-5.2,['grandpa','boy']);benchFor(s,seats,l*.40,far-5.2,['mum','girl'])
  bicycle(s,l*.27,far-4.4,.12,0xe8692e)
  bicycle(s,-l*.36,far-4.7,.20,0x3a78b0)
  addProp(s,'parasol',l*.27+1.1,far-5.9)
  parked(group,'van',-l*.58,far-9.35,Math.PI/2)
  for (const side of [-1,1]) for (let z=far+1,i=0;z<f.width/2+4;z+=6.4,i++) {
    const x=side*(l/2+8.6)
    trees.push({x,y:.24,z,scale:.86+random()*.2,warm:i%2===0,kind:i%2})
    s.box(x,.22,z,1.7,.34,1.7,0xaeb4ba);s.box(x,.40,z,1.46,.04,1.46,0x6b4a35)
  }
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

function waterfront(group:T.Group,s:Sculpt,glow:Sculpt,seats:Seat[],trees:TreeSpot[],f:Pitch) {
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
  pavement(s,far-9.4,2.6,l+38)
  bleacher(s,seats,-l*.18,far-6.6,Math.min(10,l*.32),3,.62,'waterfront')
  bikeRack(s,l*.02,far-5.0,4,1)
  stall(s,seats,'drinkCart',l*.52,far-6.6)
  stall(s,seats,'breadCart',-l*.47,far-6.6)
  for (const [i,x] of [l*.13,l*.27,l*.41].entries()) {
    addProp(s,'parasol',x,far-7.3,0,[0x2f7fc4,0xe2574b,0x2a9c94][i])
    if (i===1) picnicFor(s,seats,x,far-6.1)
    else for (const side of [-1,1]) {
      addProp(s,'campChair',x+side*.75,far-6.6,-side*.12,side<0?0x2f6db5:0xe2643a)
      seats.push({x:x+side*.75,y:.40,z:far-6.62,seated:true,who:(['dad','grandma','cyclist','grandpa'] as const)[i+(side>0?1:0)]})
    }
  }
  for (let x=-l/2-7,i=0;x<l/2+9;x+=5.6,i++) if (Math.abs(x+l*.16)>l*.21+1) palm(s,x+random(),far-11.9-random()*.8,.95+random()*.3,i)
  for (const side of [-1,1]) for (let i=0;i<3;i++) palm(s,side*(l/2+8+random()*2),far+2+i*f.width*.36,1+random()*.25,i+20+side)
  for (const lx of [-l*.40,l*.05,l*.47]) lantern(s,glow,lx,far-4.3)
  for (let x=-l/2-15,i=0;x<l/2+16;x+=4.7,i++) bush(s,x,edge+1.15,.62+random()*.2,i)
  for (const side of [-1,1]) { rocks(s,side*(l/2+6.6),far-4.6,1.1,side+4);rocks(s,side*(l/2+7.4),far+f.width*.52,.9,side+8) }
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
  // Grassy cliffs rising out of the bay; the lighthouse stands on the largest.
  const bx=l*.33,bz=edge-27,crown=cliff(s,bx,bz,11,7,2,4,-1.2)
  cliff(s,-l*.42,edge-31,14,8,3,7,-1.2)
  for (const [cx,cz,w,levels,seed] of [[-l/2-22,edge-10,12,3,2],[l/2+23,edge-13,13,3,9],[-l*.06,edge-44,9,2,12]] as const) {
    const top=cliff(s,cx,cz,w,w*.62,levels,seed,-1.2)
    trees.push({x:top.x,y:top.y-.2,z:top.z,scale:1.0,kind:3})
    for (const side of [-1,1]) trees.push({x:cx+side*w*.40,y:.35,z:cz+w*.10,scale:.85,kind:side<0?3:4,warm:side>0})
  }
  for (const [x,k] of [[-l*.42-5.4,3],[-l*.42+5.6,4],[bx-4.4,3],[bx+4.6,2]] as const) trees.push({x,y:.35,z:(x<0?edge-31:bz)+.8,scale:.85,kind:k,warm:k===4})
  for (let i=0;i<7;i++) rocks(s,-l/2-8+i*(l+16)/6,edge-1.4-random(),.9+random()*.5,i+20,-.95)
  for (let i=0;i<8;i++) s.add(loft([{y:i*.95,rx:1.15-i*.07,rz:1.15-i*.07},{y:(i+1)*.95,rx:1.08-i*.07,rz:1.08-i*.07}],16),{color:i%2?0xd8503f:cream,at:place(crown.x,crown.y,crown.z)})
  s.add(new T.CylinderGeometry(.95,.95,.14,16),{color:iron,at:place(crown.x,crown.y+7.7,crown.z)})
  glow.add(new T.CylinderGeometry(.42,.42,.8,10),{color:0xffd88a,at:place(crown.x,crown.y+8.15,crown.z)})
  s.add(new T.ConeGeometry(.72,.7,14),{color:0xd8503f,at:place(crown.x,crown.y+8.9,crown.z)})
  for (let i=0;i<6;i++) s.add(new T.SphereGeometry(1,18,10),{color:[0x6d7fa0,0x8590aa,0x5f7596][i%3],at:place((i-2.5)*24,-2,-f.width/2-88-random()*8,20,7+random()*6,8)})
  const sun=new T.Mesh(new T.CircleGeometry(4.2,48),new T.MeshBasicMaterial({color:0xffd69f,fog:false,toneMapped:false,transparent:true,depthWrite:false}))
  sun.position.set(11,8.5,edge-74)
  sun.renderOrder=-5
  group.add(sun)
  addFlowers(group,[[-l/2,l/2,far-3.4,far-2.8]],1.2)
  return sun
}

/** The place without its people, who follow later. Yields between pieces, so that a caller can spread the work over several frames. */
export function* buildScenery(group:T.Group,f:Pitch,venue:Venue,fine:boolean):Generator<void,Scenery> {
  const s=new Sculpt(),glow=new Sculpt(),seats:Seat[]=[],near:Seat[]=[],trees:TreeSpot[]=[]
  const flags:Parameters<typeof addFlags>[1]=[]
  const far=-f.width/2,l=f.length
  let sun:ReturnType<typeof waterfront>|undefined
  if (venue==='park') park(group,s,glow,seats,trees,f)
  else if (venue==='street') street(group,s,glow,seats,trees,f)
  else sun=waterfront(group,s,glow,seats,trees,f)
  yield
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
  for (const side of [-1,1]) flags.push({x:(venue==='park'?-l*.17:-l*.19)+side*1.4,y:2.5,z:far-(venue==='street'?6.9:venue==='park'?11.3:8.6),color:side<0?0x2f7fc4:0xf26a2b,size:.85})
  addFlags(group,flags)
  addTrees(group,trees)
  yield
  if (venue==='street') mural(group,f,venue,l*.26,far-2.75)
  for (const x of [-l*.42,l*.37]) floodlight(s,glow,x,far-3.98)
  addEquipment(group,l*.06,far-3.3)
  addSidelineKit(s,-l*.10,far-3.2)
  yield
  group.add(s.mesh(rimToon({vertexColors:true})))
  yield
  const lamps=new T.MeshBasicMaterial({vertexColors:true})
  if (glow.build().index!.count) group.add(glow.mesh(lamps,false))
  // Only replay cameras can turn this way, so these trees stay hidden during play.
  const nearSide=new T.Group(),row:TreeSpot[]=[]
  for (let x=-l/2-14;x<l/2+16;x+=4.4) row.push({x:x+random()*1.5,z:f.width/2+17+random()*4,scale:1.2+random()*.5,warm:random()>.7})
  addTrees(nearSide,row)
  nearSide.visible=false
  group.add(nearSide)
  return {
    nearSide,
    *spectators(group) {
      yield* addSpectators(group,fine?seats:seats.filter((_,i)=>i%5!==0),false)
      yield* addSpectators(group,near,fine,false)
    },
    *traffic(group) {
      const life=new StreetLife(f,venue,fine)
      yield* life.build()
      group.add(life.group)
      this.life=life
    },
    setDusk(dusk) {
      lamps.color.setScalar(T.MathUtils.lerp(.62,1.25,dusk))
      if (sun) {
        sun.material.opacity=1-T.MathUtils.smoothstep(dusk,.26,.78)
        sun.visible=sun.material.opacity>.01
      }
    },
  }
}
