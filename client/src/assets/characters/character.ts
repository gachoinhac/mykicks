import {chinOf,headPieces,limbPieces,type HeadId} from './heads'
import * as T from 'three'
import {capsule,loft,noseSheet,nub,place,refine,Sculpt,seeded,comb,shoeForm,strand,tube,v,type Ring,type Weights} from '../../game/sculpt'
import {eyeAngle,type Brow,type Mood} from './faces'
import type {Extra,Hair,Hand} from './roster'

/** Bone order of the player skeleton. Left is -X, and every model faces +Z. */
export const bone={hips:0,chest:1,head:2,tail:3,
  legL:4,shinL:5,footL:6,armL:7,foreL:8,
  legR:9,shinR:10,footR:11,armR:12,foreR:13} as const
/** Joint positions in metres. Leg and arm values are relative to their parent bone. */
export const joints={
  hips:.950,chest:.13,neck:.375,tailY:.30,tailZ:-.120,
  legX:.102,legY:-.035,knee:-.415,ankle:-.395,
  armX:.172,armY:.200,elbow:-.245,wrist:-.226,
}
export const sole={y:-.096,heel:-.112,toe:.238}
/** Material groups of the character mesh. */
export const surface={body:0,cloth:1,boots:2,face:3} as const

export interface CharacterLook {
  skin:number
  hair:number
  iris:number
  mood:Mood
  brow:Brow
  lashes?:boolean
  style:Hair
  /** How the figure stands; only a raised knee matters to the clothes. */
  stance?:string
  shorts:number
  /** Keeper gloves: colour of the fingers and of the wrist, when they differ from the rest. */
  fingers?:number
  cuff?:number
  /** Colour of the side stripe on the shorts. */
  stripe?:number
  trim:number
  /** Headband and wristband colour. */
  band?:number
  /** Goalkeeper shoulders and gloves. */
  accent?:number
  glove?:number
  sock:{color:number;band:number;rise:number}
  shoeMark?:number
  lace?:number
  /** How far the shirt and shorts stand out at the hem. */
  flare?:number
  hands?:readonly [Hand,Hand]
  seed:number
  height:number
  build:number
  /** Width of the jaw. */
  jaw:number
  extras:readonly Extra[]
  keeper:boolean
  referee:boolean
}

const cream=0xfff5df,ink=0x20242c
const ball=new T.SphereGeometry(1,12,8)
const small=new T.SphereGeometry(1,8,6)
/** Skull half sizes, and how far its centre sits above the neck joint. */
const skull={x:.210,y:.232,z:.212},headLift=.256,headSize=1.12

function bend(geometry:T.BufferGeometry,move:(p:T.Vector3)=>void) {
  const position=geometry.getAttribute('position'),p=new T.Vector3()
  for (let i=0;i<position.count;i++) {
    move(p.fromBufferAttribute(position,i))
    position.setXYZ(i,p.x,p.y,p.z)
  }
  geometry.computeVertexNormals()
  return geometry
}

const bump=(x:number,y:number,wide:number,tall:number)=>Math.exp(-((x/wide)**2+(y/tall)**2))
/** How far a point in front lies inside or outside the plain skull: sockets, brow ridge, cheekbones and chin. */
function relief(p:T.Vector3) {
  if (p.z<=0) return .035*bump(0,p.y-.10,1,.45)*-p.z
  const x=Math.abs(p.x),front=T.MathUtils.smoothstep(p.z,0,.35)
  return front*(.030*bump(p.x,p.y-.26,.70,.11)+.034*bump(x-.52,p.y+.36,.22,.17)+.022*bump(p.x,p.y+.90,.34,.16)-.008*bump(x-.66,p.y+.70,.18,.20)-.052*bump(x-Math.sin(eyeAngle),p.y-eyeHeight,.235,.20))
}
/** Eye level on the unit skull, from the painted face. */
const eyeHeight=-.140
/** Round cranium with a full back, sockets, cheekbones and a soft chin. The texture seam sits at the back. */
function skullShape(p:T.Vector3,jaw=1,carved=true) {
  if (carved) p.multiplyScalar(1+relief(p))
  const low=Math.max(0,-p.y)
  p.x*=(1+.020*Math.exp(-((p.y+.30)**2)*6)+.034*Math.exp(-((p.y+.66)**2)*12))*T.MathUtils.lerp(1,jaw,T.MathUtils.smoothstep(low,.15,.75))*(1+.010*T.MathUtils.smoothstep(low,.35,.85))
  p.z*=p.z>0?1-.06*low+.05*low*low:1-.24*low
  return p.set(p.x*skull.x,p.y*skull.y*(1+.015*T.MathUtils.smoothstep(low,.45,1)),p.z*skull.z)
}
/** Shading normals lean halfway to a plain ball, so the carved face stays soft. */
function headGeometry(jaw:number,fine:boolean) {
  const geometry=bend(new T.SphereGeometry(1,fine?56:36,fine?44:26).rotateY(-Math.PI/2),p=>skullShape(p,jaw))
  const position=geometry.getAttribute('position'),normal=geometry.getAttribute('normal'),n=new T.Vector3()
  for (let i=0;i<position.count;i++) {
    n.fromBufferAttribute(position,i)
    n.set(n.x,n.y*.62+.02,n.z).normalize()
    n.set(n.x*.45+normal.getX(i)*.55,n.y*.45+normal.getY(i)*.55,n.z*.45+normal.getZ(i)*.55).normalize()
    normal.setXYZ(i,n.x,n.y,n.z)
  }
  return geometry
}

/** Clipped sides: hairline in front and at the nape, and the heights between which skin turns to hair. */
const clipped:Partial<Record<Hair,[number,number,number,number]>>={fade:[.60,-.62,-.34,.24],quiff:[.70,-.62,-.44,.06],dreads:[.56,-.60,-.36,.22]}

function addFace(s:Sculpt,look:CharacterLook,at:T.Matrix4) {
  s.slot='head'
  const skin=new T.Color(look.skin),warm=skin.clone().multiply(new T.Color(0xdc9484))
  const cut=clipped[look.style],[ox,oy,oz]=[at.elements[12],at.elements[13],at.elements[14]],size=at.getMaxScaleOnAxis()
  const stubble=new T.Color(look.hair).multiplyScalar(.9)
  stubble.setRGB(Math.min(1,stubble.r/skin.r),Math.min(1,stubble.g/skin.g),Math.min(1,stubble.b/skin.b))
  s.add(headGeometry(look.jaw,true),{grain:-5,skin:bone.head,data:[1,0],at,group:surface.face,color:(p,out)=>{
    const y=(p.y-oy)/size/skull.y,z=(p.z-oz)/size/skull.z,x=Math.abs(p.x-ox)/size/skull.x
    const dim=.62*T.MathUtils.smoothstep(-y,.52,1.0)+.62*T.MathUtils.smoothstep(x,.50,1.0)*T.MathUtils.smoothstep(z,-.2,.3)
    out.setRGB(1-.12*dim,1-.29*dim,1-.34*dim)
    if (!cut) return
    const [front,nape,from,to]=cut
    // A crisp edge at the temple, a slow blend above the ears.
    const edge=(1-T.MathUtils.smoothstep(z,.50-.10*x,.60-.10*x))*T.MathUtils.smoothstep(y,Math.max(from,nape),to)
    out.lerp(stubble,Math.max(edge,T.MathUtils.smoothstep(y,front-.03,front+.03)))
  }})
  // Eyeballs: real domes that sit in the sockets and carry the painted iris, with a thick lid folded over them.
  const point=(px:number,py:number,lift=0)=>{
    const a=(px-512)/163,b=py/163,p=v(Math.sin(a)*Math.sin(b),Math.cos(b),Math.cos(a)*Math.sin(b))
    const r=((Math.abs(px-512)-eyeAngle*163)/41.5)**2+((py-279)/31.5)**2,dome=r<1?.080*(1-r)**1.1-.012:-.012
    p.multiplyScalar(1+relief(p)+Math.max(lift?0:-.012,dome)+lift)
    skullShape(p,look.jaw,false)
    return p
  }
  for (const side of [-1,1]) {
    const middle=512+side*eyeAngle*163,rings=9,around=28,positions:number[]=[],uvs:number[]=[],index:number[]=[]
    for (let i=0;i<=rings;i++) for (let j=0;j<=around;j++) {
      const r=Math.sin(i/rings*Math.PI/2),a=j/around*Math.PI*2,px=middle+Math.cos(a)*r*48,py=279-Math.sin(a)*r*36
      positions.push(...point(px,py).toArray());uvs.push(px/1024,1-py/512)
      if (i<rings&&j<around) { const q=i*(around+1)+j,w=q+around+1;index.push(q,w,q+1,q+1,w,w+1) }
    }
    const eye=new T.BufferGeometry()
    eye.setAttribute('position',new T.Float32BufferAttribute(positions,3));eye.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));eye.setIndex(index);eye.computeVertexNormals()
    s.slot=side>0?'eye_l':'eye_r'
    s.add(eye,{at,grain:-6,skin:bone.head,data:[1,0],group:surface.face})
    s.slot='head'
    const squint=look.brow==='fierce'?.74:1,rim=(list:number[][],up:number,lift:number)=>list.map(([x,y])=>point(middle+side*x*1.12,279+(y+up)*.91,lift)),fold=skin.clone().lerp(warm,.12)
    s.add(tube(new T.CatmullRomCurve3(rim([[-34,8],[-28,-12*squint],[-15,-27*squint],[0,-32*squint],[14,-30*squint],[27,-19*squint],[35,0]],-5,.012)).getPoints(14),Array.from({length:15},(_,i)=>.0012+.0044*Math.sin(i/14*Math.PI)**.8),7),{at,grain:-5,skin:bone.head,data:[.4,0],color:fold})
  }
  const {geometry:nose,tint}=noseSheet((x,y)=>{ const p=v(x/skull.x,y/skull.y,0);p.z=Math.sqrt(Math.max(.05,1-p.x*p.x-p.y*p.y));return skullShape(p,look.jaw) },-.084,look.lashes?1.12:1.36,look.lashes?.6:.9,26)
  s.add(nose,{at,grain:-5,skin:bone.head,data:[1,0],color:(_,out,i)=>out.lerpColors(skin,warm,.95*tint[i])})
  for (const side of [-1,1]) {
    // Ear: a round shell with a rolled rim and a warm hollow. Long hair covers it.
    if (look.style==='lob'||look.style==='bob') continue
    const ear=at.clone().multiply(place(side*.229*Math.min(1,look.jaw+.02),-.046,.004,1.18,1.16,1.18,0,side*-.84,side*-.10))
    const glue={grain:-5,skin:bone.head,data:[0,0] as [number,number]},on=(...a:Parameters<typeof place>)=>ear.clone().multiply(place(...a))
    s.add(ball,{...glue,color:skin,at:on(-side*.006,0,0,.030,.056,.046)})
    s.add(new T.TorusGeometry(1,.29,9,24).rotateY(Math.PI/2),{...glue,color:skin,at:on(side*.012,.002,0,.034,.046,.035)})
    s.add(ball,{...glue,color:skin.clone().lerp(warm,.60),at:on(side*.014,.002,.002,.007,.034,.024)})
  }
}

const scalp=(theta:number,phi:number,r=1)=>v(Math.sin(theta)*Math.cos(phi)*skull.x*r,Math.sin(phi)*skull.y*r,Math.cos(theta)*Math.cos(phi)*skull.z*r)
/** Point on the front of the head at a given x and y. */
const brow=(x:number,y:number,r=1.06)=>v(x,y,skull.z*r*Math.sqrt(Math.max(.02,1-(x/(skull.x*r))**2-(y/(skull.y*r))**2)))
/** Hairline: high over the forehead, dropping past the ears to the nape. */
const line=(front:number,nape:number)=>(z:number)=>T.MathUtils.lerp(nape,front,T.MathUtils.smoothstep(z,-.10,.55))

function addHair(s:Sculpt,look:CharacterLook,at:T.Matrix4,afar:boolean) {
  s.slot='hair'
  /** Fewer steps along and around a lock when it is only seen from afar. */
  const less=(steps:number)=>afar?Math.max(4,Math.round(steps*.55)):steps
  const random=seeded(look.seed*97+31)
  const base=new T.Color(look.hair),light=base.clone().lerp(new T.Color(0xb7b0b8),.02).multiplyScalar(1.12),deep=base.clone().multiplyScalar(.72),shine=base.clone().multiplyScalar(1.8).lerp(new T.Color(0xffe2cc),.10)
  const at0=at.elements[13]
  const color=(p:T.Vector3,out:T.Color)=>{ out.lerpColors(deep,light,T.MathUtils.smoothstep(p.y,at0-.14,at0+.27)) }
  const flow:Weights=p=>[bone.head,bone.tail,T.MathUtils.smoothstep(at0-p.y,.02,.34)*.8]
  /** Combed clump: dark grooves along it, a sheen across the bend and a lighter tip. */
  const single=(points:T.Vector3[],width:number,thick:number,tip:number,skinned:number|Weights,tone:number,along:number,around:number,rows=less(along),radial=less(around)&~1)=>
    s.add(strand(points,width*1.10,thick*1.25,tip,rows,radial,.035),{at,skin:skinned,data:[.7,0],grain:15,color:(p,out,i)=>{
      const row=Math.floor(i/(radial+1))/(rows+2),j=i%(radial+1)
      color(p,out)
      out.lerp(shine,.42*Math.exp(-((row-.40)**2)/.012)).multiplyScalar(tone*(j%2?.94:1.02))
    }})
  /** A clump with a thinner lock on either side that parts from it toward the tip. */
  const lock=(points:T.Vector3[],width:number,thick=width*.5,tip=0,skinned:number|Weights=bone.head,tone=1,rows=10,radial=10,split=rows>=10&&width>.028,part=1)=>{
    single(points,split?width*.90:width,thick,tip,skinned,tone,rows,radial)
    if (!split) return
    // The same draws from the dice, so both versions of a hairstyle match.
    if (afar) { for (let i=0;i<6;i++) random();return }
    const last=points.length-1,middle=points[Math.round(last/2)],out=middle.clone().normalize(),across=out.clone().cross(points[last].clone().sub(points[0])).normalize()
    for (const side of [-1,1]) {
      const spread=(.34+random()*.30)*part-.40*(1-part),short=.06+random()*.20+.30*(1-part)
      const aside=points.map((q,i)=>q.clone().addScaledVector(across,side*width*(.40+spread*i/last)).addScaledVector(out,thick*(.42-.25*i/last)))
      aside[last].lerp(aside[last-1],short)
      single(aside,width*.42,thick*.62,tip*.6,skinned,tone*(.90+random()*.24),8,8)
    }
  }
  /** Shell over the scalp. `edge` gives the lowest covered height for a direction around the head. */
  const shell=(edge:(front:number,x:number)=>number,thick:number,paint=color,ink=.7)=>{
    s.add(bend(new T.SphereGeometry(1,40,28),p=>{
      const low=edge(p.z,Math.abs(p.x)),cover=T.MathUtils.smoothstep(p.y,low-.045,low+.045)
      const grow=T.MathUtils.lerp(.88,1+thick*1.22,cover)
      skullShape(p,Math.min(1,look.jaw)).multiplyScalar(grow)
    }),{color:paint,at,skin:bone.head,data:[ink,0]})
  }
  /** A combed surface instead of single locks: smooth outline, fine lines. */
  const veil=(shape:Omit<Parameters<typeof comb>[0],'rx'|'ry'|'rz'>,skinned:number|Weights=bone.head,loose=0)=>{
    const {geometry,shade,wisps}=comb({...skull,rx:skull.x,ry:skull.y,rz:skull.z,seed:look.seed+1,...shape})
    s.add(geometry,{at,skin:skinned,data:[.7,0],grain:shape.clumps*9,color:(p,out,i)=>{ color(p,out);out.multiplyScalar(shade(i)*1.12) }})
    if (afar) { for (let i=0;i<loose*2;i++) random();return }
    for (const points of wisps(loose)) single(points,.017+random()*.012,.010,.05,skinned,.88+random()*.30,12,6)
  }
  /** Broad locks over a combed surface, in two staggered rows, so long hair has depth all the way round. */
  const layers=(from:number,low:number,wide:number,count:number)=>{
    for (let row=0;row<2;row++) for (let i=0;i<count-row;i++) {
      const a=T.MathUtils.lerp(from,Math.PI*2-from,(i+.5*row)/(count-1)),x=Math.sin(a),z=Math.cos(a),end=low-row*-.075+random()*.014,out=wide*(1+.03*random())
      lock([scalp(a,1.15,1.13),scalp(a,.62,1.17),v(x*out*1.02,-.020,z*out*.99),v(x*out*1.055,end*.55,z*out*1.03),v(x*out*.985,end,z*out*.95)],.052,.017,.22,bone.head,.96+random()*.08,22,14,false)
    }
  }
  const step=T.MathUtils.smoothstep
  const tie=(x:number,y:number,z:number,r:number,skinned:number|Weights=bone.head,ry=r*.6)=>s.add(ball,{color:look.band??look.trim,skin:skinned,data:[.6,0],at:at.clone().multiply(place(x,y,z,r,ry,r))})

  switch (look.style) {
    case 'fade': {
      shell((z,x)=>.60-.10*Math.max(0,-z)+.05*x,.060,(p,out)=>{ out.copy(deep) })
      // A tall flat-top of tight curls.
      const knobs=afar?120:215
      for (let i=0;i<knobs;i++) {
        const phi=.54+1.02*(i/knobs)**1.05,theta=i*2.399,p=scalp(theta,phi,1.03+.060*step(phi,.6,.9)+random()*.085),r=(afar?.0240:.0205)+random()*.0085,tone=.80+random()*.46,rise=step(phi,.44,1.0)
        s.add(small,{color:base.clone().multiplyScalar(tone),skin:bone.head,data:[.6,0],at:at.clone().multiply(place(p.x*(1.0+.06*rise),p.y+.034*rise,p.z*(1.0+.05*rise),r*(.85+random()*.4),r*(.9+random()*.5),r*(.85+random()*.4),random()*3,random()*3,random()*3))})
      }
      break
    }
    case 'lob': {
      shell(line(.46,-.62),.060)
      veil({off:1.115,from:.66,to:Math.PI*2-.66,clumps:15,tip:a=>-.262+.020*Math.cos(a),flare:.30,notch:.008,body:.034,tuck:.24,rows:18},bone.head,3)
      layers(1.45,-.250,.222,11)
      // Fringe in soft points, swept from a parting above the left eye.
      for (const [x,y,w] of [[-.178,-.030,.036],[-.150,.026,.040],[-.112,.054,.040],[-.070,.066,.042],[-.030,.070,.042],[.164,-.016,.036],[.134,.032,.040],[.094,.046,.042],[.050,.052,.042],[.006,.076,.036]]) lock([brow(-.034+x*.10,.236,1.10),brow(-.030+(x+.030)*.50,.198,1.17),brow(-.018+(x+.018)*.86,(y+.190)/2,1.18),brow(x+.004,y+.034,1.15),brow(x+.020*Math.sign(x+.03),y-.008,1.12)],w*1.12,.020,0,bone.head,.96+random()*.10,12,14,false)
      for (const side of [-1,1]) lock([brow(side*.140,.120,1.13),v(side*.200,.030,.142),v(side*.216,-.080,.138),v(side*.206,-.170,.130),v(side*.172,-.236,.122)],.034,.024,.20,bone.head,1,20,14)
      lock([v(.01,.250,.03),v(-.004,.300,.03),v(-.040,.318,.03),v(-.080,.300,.03)],.013,.011)
      break
    }
    case 'spikes': {
      shell(line(.62,-.62),.090)
      // Curved horns: a tall middle one, big ones fanning out, small ones hooking down behind the ears.
      // [around, up, length, rise at the tip, width]
      const crown:[number,number,number,number,number][]=[[.35,1.28,.30,.10,.094],[-.75,1.10,.25,.10,.088],[1.15,1.02,.24,.10,.084],[-1.30,.78,.27,.10,.088],[1.35,.70,.26,.09,.084],
        [-1.50,.42,.26,.05,.078],[1.50,.38,.25,.05,.076],[-1.62,.10,.21,.00,.062],[1.62,.08,.20,.00,.060],[-1.85,-.22,.17,-.03,.050],[1.85,-.22,.17,-.03,.050],
        [2.5,.90,.25,.08,.092],[-2.5,.90,.25,.08,.092],[3.14,.62,.27,.04,.094],[2.4,.34,.23,.02,.084],[-2.4,.34,.23,.02,.084],[3.14,.10,.21,.00,.084],[2.6,-.26,.16,-.03,.070],[-2.6,-.26,.16,-.03,.070],
        [.62,.80,.17,.09,.056],[-.42,.86,.18,.09,.056]]
      const flame=(theta:number,phi:number,length:number,rise:number,wide:number,tone:number)=>{
        const from=scalp(theta,phi,.88),out=from.clone().normalize().add(v(0,.02+.06*Math.max(0,phi),-.05)).normalize(),lean=Math.sign(Math.sin(theta))||1
        // Each one leaves the head outward, then sweeps up like a flame.
        const curl=v(-lean*.030*Math.max(0,phi),rise*.75+.018*T.MathUtils.smoothstep(phi,.05,.6),-.008)
        const spine=[0,.25,.5,.78,1].map(t=>from.clone().addScaledVector(out,length*1.02*(t-.10*t*t)).addScaledVector(curl,t*t).add(v(lean*.012*Math.sin(t*Math.PI),-.006*Math.sin(t*Math.PI),0)))
        const rows=less(14),ring=afar?7:13
        s.add(tube(new T.CatmullRomCurve3(spine).getPoints(rows),Array.from({length:rows+1},(_,i)=>{ const t=i/rows;return wide*Math.max(.02,t<.32?.86+.24*Math.sin(t/.32*Math.PI/2):1.10*(1-((t-.32)/.68)**1.55)) }),ring-1,.72),{at,skin:bone.head,data:[.7,0],grain:15,color:(p,to,i)=>{
          const t=Math.floor(i/ring)/rows
          color(p,to);to.lerp(shine,.36*Math.exp(-((t-.42)**2)/.02)).multiplyScalar(tone*(i%ring%2?.84:1.05)*(.72+.28*Math.min(1,t*3)))
        }})
      }
      for (const [theta,phi,length,rise,wide] of crown) {
        flame(theta,phi,length,rise,wide,.94+random()*.14)
        // A thinner one splits off low on either side.
        for (const side of [-1,1]) flame(theta+side*(.24+random()*.10)/Math.max(.35,Math.cos(Math.min(1.2,phi))),phi-.10+random()*.12,length*(.66+random()*.16),rise*.8,wide*.60,.86+random()*.30)
      }
      // Fringe: broad clumps falling from one root, the longest between the eyes.
      for (const [points,w] of [
        [[[-.100,.196],[-.166,.128],[-.186,.046],[-.176,-.036]],.036],[[[.106,.196],[.172,.122],[.190,.038],[.178,-.046]],.036],
        [[[-.066,.214],[-.122,.158],[-.140,.104],[-.128,.052]],.044],[[[.074,.214],[.130,.156],[.152,.098],[.146,.040]],.044],
        [[[-.040,.224],[-.070,.172],[-.074,.122],[-.056,.082]],.046],[[[.036,.224],[.078,.176],[.100,.126],[.092,.078]],.044],
        [[[-.006,.230],[.004,.170],[.024,.098],[.020,.030]],.048],
      ] as [number[][],number][]) lock(points.map(([x,y],i)=>brow(x,y,[1.08,1.16,1.17,1.11][i])),w*1.08,.030,0,bone.head,.92+random()*.2,12,14,false)
      for (const side of [-1,1]) lock([v(side*.190,-.010,-.050),v(side*.206,-.090,-.044),v(side*.190,-.165,-.020)],.024,.018)
      break
    }
    case 'quiff': {
      shell((z,x)=>.62-.70*step(x,.62,.92)-.42*Math.max(0,-z),.085)
      // Long waves swept over from a parting on one side. Every end flicks up.
      const wave=(w:number,...points:[number,number,number][])=>lock(points.map(([x,y,z])=>v(x,y+.020*step(z,.10,.16),z)),w*1.14,w*.66,.04,bone.head,.94+random()*.12,18,16,w>.034,.35)
      for (const [x,z] of [[-.13,.02],[-.05,.03],[.04,.02],[-.10,-.07],[-.01,-.08],[.06,-.06]]) wave(.044,[x,.175,z],[x+.020,.244,z-.01],[x+.075,.258,z-.04],[x+.130,.214,z-.08],[x+.165,.190,z-.10])
      for (const side of [-1,1]) for (const [y,z] of [[.150,.060],[.105,.010],[.110,-.060]]) wave(.028,[side*.150,y+.045,z],[side*.200,y+.030,z-.004],[side*.222,y-.022,z-.012],[side*.250,y-.026,z-.020])
      wave(.036,[-.066,.160,.176],[-.110,.224,.190],[-.166,.200,.160],[-.204,.134,.130],[-.246,.122,.110])
      wave(.030,[-.076,.146,.184],[-.140,.172,.188],[-.188,.112,.152],[-.208,.066,.124],[-.240,.070,.104])
      wave(.046,[-.080,.160,.170],[-.074,.262,.176],[.022,.304,.128],[.118,.266,.100],[.186,.206,.092],[.226,.222,.080])
      wave(.042,[-.050,.152,.184],[-.014,.236,.216],[.066,.258,.186],[.136,.206,.162],[.180,.146,.140],[.222,.150,.120])
      wave(.036,[-.022,.144,.194],[.040,.196,.226],[.100,.196,.206],[.148,.138,.182],[.170,.090,.158],[.206,.088,.140])
      wave(.018,[-.060,.230,.170],[-.090,.292,.140],[-.076,.326,.120])
      // The back lies on the head in overlapping rows down to the clipped nape.
      for (let row=0;row<3;row++) for (let i=0;i<8;i++) {
        const theta=Math.PI*(.60+.80*(i+.5*(row%2))/7.5),phi=1.12-row*.34,sway=.16+random()*.10
        lock([scalp(theta,phi,1.10),scalp(theta+sway*.4,phi-.22,1.17),scalp(theta+sway*.8,phi-.44,1.16),scalp(theta+sway,phi-.62,1.12+random()*.06)],.052,.026,.03,bone.head,.94+random()*.12,12,12,false)
      }
      // Loose ends that leave the mass and hook upward.
      const flick=(w:number,...points:[number,number,number][])=>single(points.map(([x,y,z])=>v(x,y,z)),w,w*.60,0,bone.head,.96+random()*.24,14,12)
      flick(.026,[.050,.262,.130],[.130,.270,.120],[.196,.236,.104],[.246,.236,.094],[.262,.284,.088])
      flick(.024,[.090,.222,.150],[.168,.204,.138],[.222,.166,.116],[.268,.170,.104],[.284,.212,.098])
      flick(.022,[.120,.160,.150],[.182,.128,.132],[.226,.088,.108],[.264,.092,.096],[.276,.128,.090])
      flick(.024,[.020,.262,.030],[.100,.292,.020],[.170,.272,.010],[.222,.280,.004],[.238,.322,.000])
      flick(.024,[-.040,.236,.130],[-.110,.262,.128],[-.158,.262,.116],[-.176,.302,.108],[-.148,.338,.104])
      flick(.022,[-.110,.190,.140],[-.176,.176,.126],[-.222,.140,.108],[-.264,.150,.098],[-.274,.190,.094])
      flick(.020,[-.150,.130,.120],[-.206,.096,.100],[-.240,.058,.082],[-.274,.066,.074],[-.282,.098,.070])
      flick(.024,[-.020,.200,.190],[.034,.252,.222],[.096,.250,.216],[.140,.206,.198],[.132,.160,.200])
      flick(.020,[-.050,.190,.192],[-.020,.232,.222],[.030,.226,.232],[.060,.184,.226],[.044,.150,.222])
      break
    }
    case 'waves': {
      shell(line(.84,-.66),.110)
      veil({off:1.17,from:1.45,to:Math.PI*2-1.45,clumps:13,tip:()=>-.40,flare:.34,notch:.05,body:.05},flow)
      // Hair combed back from the forehead to the band.
      veil({off:1.120,from:-1.12,to:1.12,clumps:9,tip:a=>.166-.200*step(Math.abs(a),.30,1.20),notch:-.004,body:.024,rows:8})
      // Ringlets: thin springs in three layers.
      const spring=(theta:number,wide:number,long:number,start:number,r:number)=>{
        const p=scalp(theta,0,1),turn=random()*6,hand=random()<.5?-1:1,points=[scalp(theta,.95,1.08),scalp(theta,.45,1.10+(wide-1.1)*.5)]
        for (let k=0;k<15;k++) {
          const t=k/14,a=turn+hand*k*1.55,w=1.12+(wide-1.12)*Math.sin(Math.min(1,t*1.7)*Math.PI*.5)
          points.push(v(p.x*w+Math.cos(a)*r,start-t*long,p.z*w*.95-.012+Math.sin(a)*r))
        }
        const curve=new T.CatmullRomCurve3(points),tone=.78+random()*.55
        const count=afar?30:52
        s.add(tube(curve.getPoints(count),Array.from({length:count+1},(_,i)=>.0165*(i<count*.09?1.3:1)*(1-.70*(i/count)**3)),afar?3:4),{at,skin:flow,data:[.7,0],grain:7,color:(q,out,i)=>{ color(q,out);out.multiplyScalar(tone*(1+.22*Math.sin(Math.floor(i/(afar?4:5))))) }})
      }
      for (let i=0;i<54;i++) { const layer=i%3;spring(Math.PI*(.47+1.06*i/53),[1.28,1.52,1.74][layer]+random()*.07,.42+random()*.10-(Math.abs(i-26.5)>21?.05:0),.100,.021) }
      for (let i=0;i<58;i++) {
        const theta=Math.PI*(.42+1.16*((i*9)%58)/57),phi=.12+(i<40?random()*.86:.80+random()*.48),c=scalp(theta,phi,1.20+.10*random()),out=c.clone().normalize(),a=v(-out.z,0,out.x).normalize(),turn=random()*6
        if (phi>.35) c.multiplyScalar(1.10);lock([0,1,2,3,4,5].map(k=>c.clone().addScaledVector(a,Math.cos(turn+k*1.3)*.030).add(v(0,Math.sin(turn+k*1.3)*.028-k*.010,0)).addScaledVector(out,k*.005)),.022,.022,.3,bone.head,.85+random()*.4,16,8)
      }
      break
    }
    case 'bob': {
      shell(line(.46,-.60),.060)
      veil({off:1.105,from:.84,to:Math.PI*2-.84,clumps:17,tip:a=>-.272+.012*Math.cos(a),flare:.20,notch:.014,body:.032,tuck:.12,rows:15},bone.head,8)
      layers(1.45,-.262,.216,11)
      // Parted fringe tucked behind the visor.
      for (const side of [-1,1]) {
        veil({off:1.120,from:side*.04,to:side*.98,clumps:4,tip:a=>.135-.150*step(Math.abs(a),.55,.98),lean:()=>side*.10,notch:.018,body:.034,rows:9},bone.head,4)
        lock([brow(side*.158,.110,1.12),v(side*.206,.020,.112),v(side*.220,-.080,.110),v(side*.212,-.215,.108)],.026,.020,.15)
      }
      break
    }
    case 'curls': {
      shell(line(.44,-.60),.150)
      /** One curl: a round lock, thick in the middle, that winds in and flicks out to a point. */
      const curl=(middle:T.Vector3,r:number,fat:number,turn:number,hand:number,free:number)=>{
        const out=middle.clone().normalize(),a=v(-out.z,.2,out.x).normalize(),b=out.clone().cross(a).normalize(),tone=.86+random()*.34,rows=afar?10:20,ring=afar?6:9
        const points=Array.from({length:8},(_,k)=>{
          const t=k/7,angle=turn+hand*t*5.2,size=r*(.62+.50*t+.75*Math.max(0,t-.72)/.28*.6)
          return middle.clone().addScaledVector(a,Math.cos(angle)*size).addScaledVector(b,Math.sin(angle)*size).addScaledVector(out,.020-.030*t+free*Math.max(0,t-.72))
        })
        s.add(tube(new T.CatmullRomCurve3(points).getPoints(rows),Array.from({length:rows+1},(_,i)=>{ const t=i/rows;return fat*Math.max(.04,Math.sin(Math.PI*(.16+.84*t))**.8) }),ring-1),{at,skin:bone.head,data:[.7,0],grain:9,color:(p,to,i)=>{
          const t=Math.floor(i/ring)/rows,j=i%ring
          color(p,to);to.lerp(shine,.34*Math.exp(-((t-.45)**2)/.02)).multiplyScalar(tone*(j%2?.86:1.04))
        }})
      }
      for (let i=0;i<112;i++) {
        const phi=-.50+2.04*(i/112),theta=i*2.399,front=Math.cos(theta)
        if (front>.52 && phi<.44) continue
        const middle=scalp(theta,phi,1.17+.08*step(phi,-.4,.3)-.08*step(phi,.85,1.5)+random()*.08)
        curl(middle,.036+random()*.014,.0290+random()*.0075,random()*6,random()<.5?-1:1,phi<.9?.11:.06)
      }
      for (const [x,y] of [[-.176,.058],[-.134,.112],[-.076,.132],[-.014,.118],[.050,.134],[.108,.116],[.160,.078],[.182,.030]]) curl(brow(x,y+.014,1.16),.038,.0295,x*37,x<0?1:-1,.02)
      // Ends that spring away from the outline.
      for (const [a,up] of [[-1.52,.02],[-1.45,.36],[-1.30,.74],[-1.0,1.10],[-.15,1.42],[.75,1.20],[1.22,.84],[1.42,.44],[1.52,.06],[-1.62,-.30],[1.62,-.28],[2.6,.5],[-2.6,.5],[3.1,.9]]) {
        const root=scalp(a,up,1.20),out=root.clone().normalize(),bend=v(-Math.sign(a)*out.y,Math.abs(out.x),0).normalize()
        single([root,root.clone().addScaledVector(out,.036).addScaledVector(bend,-.006),root.clone().addScaledVector(out,.066).addScaledVector(bend,.010),root.clone().addScaledVector(out,.076).addScaledVector(bend,.036),root.clone().addScaledVector(out,.062).addScaledVector(bend,.056)],.026,.023,0,bone.head,1.02,14,10)
      }
      break
    }
    case 'braids': {
      shell((z,x)=>line(.86,-.72)(z)-.62*step(x,.10,.95)*Number(z>-.1),.045)
      for (const side of [-1,1]) {
        // Combed flat from a centre parting toward the ears.
        veil({off:1.085,from:side*.015,to:side*(Math.PI-.015),clumps:9,tip:a=>{ const b=Math.abs(a);return .196-.209*Math.min(1,b/1.05)**.9-.130*step(b,1.1,2.2) },lean:a=>side*.20*(1-step(Math.abs(a),1.6,3)),notch:.004,body:.022,flare:0},bone.head,7)
        lock([brow(side*.070,.185,1.09),brow(side*.140,.120,1.12),brow(side*.178,.030,1.12)],.011,.008)
        const braid=(t:number)=>v(side*(.210+.026*Math.sin(t*2.2)),-.095-t*.330,.000+.135*Math.sin(t*1.9))
        // Three strands crossing over each other.
        for (let i=0;i<12;i++) {
          const p=braid(i/11),sign=i%2?1:-1,r=.034-.009*(i/11)
          lock([p.clone().add(v(sign*r*.30,r*1.55,-r*.30)),p.clone().add(v(sign*r*.80,r*.75,r*.10)),p.clone().add(v(sign*r*.62,-r*.25,r*.46)),p.clone().add(v(sign*r*.08,-r*1.15,r*.44)),p.clone().add(v(-sign*r*.34,-r*1.75,r*.02))],r*.60,r*.66,.30,flow,1,12,10)
        }
        const end=braid(1.05)
        tie(end.x,end.y-.010,end.z,.027,flow,.018)
        for (const dx of [-.014,.002,.016]) lock([end.clone().add(v(dx*.4,-.018,0)),end.clone().add(v(dx*1.6,-.055,.008)),end.clone().add(v(dx*.6,-.105,.012))],.022,.026,0,flow)
      }
      break
    }
    case 'bucket': {
      shell(line(.40,-.44),.045)
      for (let i=0;i<10;i++) {
        const theta=Math.PI*(.56+.88*i/9),p=scalp(theta,0,1)
        lock([v(p.x*1.02,.060,p.z*1.05),v(p.x*1.05,-.045,p.z*1.10),v(p.x*1.00,-.135-(i%2)*.030,p.z*1.08)],.048,.026)
      }
      for (const [x1,x2,y,w] of [[-.150,-.190,-.040,.032],[-.110,-.140,.052,.034],[-.062,-.052,.038,.034],[-.014,.012,.018,.032],[.034,.070,.052,.034],[.084,.112,.058,.032],[.130,.172,-.010,.034]]) lock([brow(x1*.8,.165,1.04),brow(x1,.105,1.13),brow(x2,y,1.09)],w,.024)
      for (const side of [-1,1]) lock([v(side*.186,.040,.086),v(side*.204,-.030,.074),v(side*.200,-.100,.070)],.020,.014)
      break
    }
    case 'dreads': {
      shell((z,x)=>.54-.12*Math.max(0,-z)+.04*x,.020,(p,out)=>{ out.copy(deep) })
      const knot=v(0,.268,-.030)
      /** Rope of hair with a nubbly surface. */
      const rope=(points:T.Vector3[],radius:number,rows:number)=>{
        const curve=new T.CatmullRomCurve3(points),tone=.85+random()*.35
        s.add(tube(curve.getPoints(rows),Array.from({length:rows+1},(_,i)=>radius*(i%2?1.04:.96)*(i>=rows-1?(i===rows?.30:.80):i===0?.30:i===1?.86:1)),8),{at,skin:bone.head,data:[.6,0],grain:9,color:(p,out,i)=>{ color(p,out);out.multiplyScalar(tone*(Math.floor(i/9)%2?.84:1.08)) }})
      }
      for (let i=0;i<17;i++) {
        const theta=i*Math.PI*2/17,from=scalp(theta,.44+.13*((i*7)%5)/4,.985)
        rope([scalp(theta,.53+.05*((i*7)%5)/4,1.00),scalp(theta+.02,.66,1.045),scalp(theta+.05,.82,1.05),scalp(theta-.04,1.14,1.09),knot.clone().add(v(from.x*.14,-.008,from.z*.14))],.0275,16)
      }
      s.add(new T.TorusGeometry(1,.34,8,20),{color:0xc9a25a,skin:bone.head,data:[.6,0],at:at.clone().multiply(place(knot.x,knot.y+.014,knot.z,.044,.044,.040,Math.PI/2))})
      for (let i=0;i<14;i++) {
        // A fan in front, another one behind it.
        const back=i>7,lean=back?-1.0+(i-8)/5*2.0:-1.50+i/7*3.0,out=v(Math.sin(lean),Math.cos(lean),back?-.55:.22+.12*(i%2)).normalize()
        const root=knot.clone().add(v(out.x*.022,.018,out.z*.022)),length=.142+random()*.036
        rope([root,root.clone().addScaledVector(out,length*.35).add(v(0,.045,0)),root.clone().addScaledVector(out,length*.75).add(v(0,.044,0)),root.clone().addScaledVector(out,length*1.04).add(v(0,.004,0))],.0215,14)
      }
    }
  }
}

function addExtras(s:Sculpt,look:CharacterLook,at:T.Matrix4) {
  const skin=bone.head,has=(extra:Extra)=>look.extras.includes(extra)
  const local=(...a:Parameters<typeof place>)=>at.clone().multiply(place(...a))
  /** Cloth band running round the hair, tilted back. */
  const hoop=(y:number,rx:number,rz:number,tall:number,tilt:number,color:number)=>
    s.add(bend(new T.TorusGeometry(1,.06,8,40).rotateX(Math.PI/2),p=>p.set(p.x*rx,p.y*tall/.06,p.z*rz)),{color,skin,data:[.7,0],at:local(0,y,-.004,1,1,1,tilt)})
  s.slot='acc_headband'
  if (has('headband')) s.add(bend(new T.TorusGeometry(1,.075,8,44,Math.PI*.90).rotateZ(Math.PI*.05),p=>p.set(p.x*.250,p.y*.262,p.z*.70)),{color:look.band??look.trim,skin,data:[.7,0],at:local(0,-.004,.016,1,1,1,.40)})
  if (has('visor')) {
    s.slot='acc_visor'
    // One tall band, high in front and lower over the ears, leaning in toward the crown.
    s.add(bend(new T.TorusGeometry(1,.06,10,48).rotateX(Math.PI/2),p=>{ const y=p.y/.06,lean=1-.035*y;p.set(p.x*.236*lean,y*.040-.062*p.x*p.x,p.z*.248*lean) }),{color:0xf5f3ec,skin,data:[.7,0],at:local(0,.146,-.004,1,1,1,-.04)})
    // Curved peak.
    const peak=bend(new T.SphereGeometry(1,28,12,0,Math.PI),p=>{
      const reach=Math.max(0,p.z)
      p.set(p.x*(.240+.020*reach),p.y*.020-.100*p.x*p.x*(.55+.45*reach)-.052*reach,.060+reach*.360)
    })
    s.add(peak,{color:0xf5f3ec,skin,data:[.8,0],at:local(0,.132,.004)})
  }
  if (has('glasses')) {
    s.slot='acc_glasses'
    const rim=0x24222a,x=Math.sin(eyeAngle)*skull.x,z=Math.cos(eyeAngle)*skull.z+.022,y=-.031
    for (const side of [-1,1]) {
      const lens=local(side*(x+.004),y,z,1,1,1,0,side*eyeAngle*.70)
      s.add(new T.TorusGeometry(.073,.0060,8,40),{color:rim,skin,at:lens})
      if (s.accept) { s.slot='lens';s.add(new T.CircleGeometry(.0715,36),{skin,grain:-4,at:lens});s.slot='acc_glasses' }
      // Glint along the glass.
      for (const [from,to,r] of [[2.0,2.6,.054],[2.25,2.5,.043]]) s.add(tube([0,.5,1].map(k=>{ const a=T.MathUtils.lerp(from,to,k);return v(Math.cos(a)*r,Math.sin(a)*r,.006) }),[.0008,.0030,.0008],4,.4),{color:0xffffff,skin,at:lens})
      s.add(tube([v(side*(x+.074),y+.012,z-.040),v(side*.216,y+.012,.080),v(side*.226,y+.006,-.010)],.0062,6),{color:rim,skin,at})
    }
    s.add(tube([v(-.024,y+.010,z+.026),v(0,y+.020,z+.032),v(.024,y+.010,z+.026)],.0062,6),{color:rim,skin,at})
  }
  if (look.style==='bucket') {
    s.slot='acc_hat'
    const cloth=new T.Color(0x343849),fold=new T.Color(0x2a2e3e)
    const hat=at.clone().multiply(place(0,.092,-.012,.95,.80,.95,-.17,0,.02))
    const profile=[[.230,.030],[.246,.040],[.243,.100],[.230,.160],[.212,.215],[.203,.236],[.186,.250],[.150,.258],[.100,.262],[.0005,.264]].map(([r,y])=>new T.Vector2(r,y))
        s.add(new T.LatheGeometry(profile,36),{color:cloth,skin,data:[.9,0],at:hat})
    const brim=[[.230,.056],[.264,.034],[.312,-.018],[.374,-.092],[.376,-.103],[.310,-.032],[.262,.022],[.228,.036]].map(([r,y])=>new T.Vector2(r,y)).reverse()
    s.add(new T.LatheGeometry(brim,36),{color:cloth,skin,data:[.9,0],at:hat})
    s.add(new T.TorusGeometry(.2460,.0095,6,36),{color:fold,skin,at:hat.clone().multiply(place(0,.052,0,1,1,1,Math.PI/2))})
  }
}

const shadeOf=(hex:number,k:number)=>new T.Color(hex).multiplyScalar(k)
/** The part of a mesh between two heights, cut exactly along them. */
const slices=new Map<string,T.BufferGeometry>()
function slice(source:T.BufferGeometry,low:number,high:number) {
  const key=`${source.uuid}|${low}|${high}`,done=slices.get(key)
  if (done) return done
  const p=source.getAttribute('position'),n=source.getAttribute('normal'),index=source.getIndex()!,at:number[]=[],out:number[]=[]
  type Corner=[T.Vector3,T.Vector3]
  const clip=(ring:Corner[],y:number,sign:number)=>ring.flatMap((a,i)=>{
    const b=ring[(i+1)%ring.length],da=(a[0].y-y)*sign,db=(b[0].y-y)*sign,keep:Corner[]=da>=0?[a]:[]
    if (da>=0!==db>=0) { const k=da/(da-db);keep.push([a[0].clone().lerp(b[0],k),a[1].clone().lerp(b[1],k).normalize()]) }
    return keep
  })
  for (let t=0;t<index.count;t+=3) {
    const corners=[0,1,2].map(j=>{ const i=index.getX(t+j);return [new T.Vector3().fromBufferAttribute(p,i),new T.Vector3().fromBufferAttribute(n,i)] as Corner })
    const ring=clip(clip(corners,low,1),high,-1)
    for (let i=1;i<ring.length-1;i++) for (const [a,b] of [ring[0],ring[i],ring[i+1]]) { at.push(a.x,a.y,a.z);out.push(b.x,b.y,b.z) }
  }
  const cut=new T.BufferGeometry()
  cut.setAttribute('position',new T.Float32BufferAttribute(at,3));cut.setAttribute('normal',new T.Float32BufferAttribute(out,3));cut.setIndex(Array.from({length:at.length/3},(_,i)=>i))
  slices.set(key,cut)
  return cut
}
/** Palm, four jointed fingers and a thumb. Fingers hang along -Y, the palm faces the body, the thumb points to +Z. */
/** Keeper's glove for folded arms: a flat padded hand, four long fingers lying side by side, and a broad strap. */
function addPaddedGlove(s:Sculpt,side:number,x:number,wrist:number,skin:number,look:CharacterLook) {
  // Local x points to the palm side, y up the arm, z across the hand; one unit is 3 mm.
  const palm=-side,k=side<0?.0034:.0033,at=place(x,wrist,.004,palm*k,k,k),white=new T.Color(look.glove??0xe9eef2),blue=new T.Color(look.fingers!),strap=new T.Color(look.accent??0x2f4c74),edge=strap.clone().multiplyScalar(.45)
  const round=s.close?24:12
  s.add(loft(refine([{y:-38,rx:4.4,rz:15},{y:-37,rx:6.8,rz:18.6},{y:-32,rx:9.4,rz:20.6},{y:-24,rx:10.8,rz:20.4},{y:-15,rx:11.2,rz:18.4},{y:-8,rx:10.4,rz:15.4},{y:-4,rx:10.4,rz:14.2},{y:-3,rx:8,rz:11}],2),round,p=>{ p.x+=.0020*p.y*p.y }),{at,skin,color:white,data:[.6,0]})
  const long=[29,33,32,26],thick=[5.6,6.0,5.8,5.2]
  ;[15.2,5.2,-5.0,-14.6].forEach((z,i)=>{
    const l=long[i],r=thick[i],bend=(q:number)=>3.0+q*q*7.5
    s.add(capsule([0,.25,.5,.75,1].map(q=>v(bend(q),-32-(l-r)*q,z*(1-.07*q))),[r*1.0,r*1.03,r,r*.96,r*.86],s.close?14:8),{at,skin,color:blue,data:[.6,0]})
  })
  s.add(capsule([v(8,-12,8),v(12,-20,12),v(13,-29,12)],[5.4,5.4,4.6],s.close?12:7),{at,skin,color:white,data:[.6,0]})
  const cuff=place(x,wrist-.012,.002)
  s.add(loft([{y:-.004,rx:.036,rz:.040},{y:.000,rx:.0435,rz:.0475},{y:.058,rx:.0445,rz:.0485},{y:.062,rx:.037,rz:.041}],round),{color:edge,skin,at:cuff,data:[.7,0]})
  s.add(loft([{y:.009,rx:.040,rz:.044},{y:.012,rx:.0495,rz:.0535},{y:.030,rx:.0520,rz:.0560},{y:.047,rx:.0500,rz:.0540},{y:.050,rx:.040,rz:.044}],round),{color:strap,skin,at:cuff,data:[.7,0]})
  // Round pad on the back of the hand that crosses in front.
  if (side<0) { const pad=at.clone().multiply(place(-10.4,-18.5,.6,1/k,1/k,1/k,0,Math.PI/2));s.add(ball,{color:white,skin,at:pad.clone().multiply(place(0,0,0,.030,.030,.007))});s.add(new T.TorusGeometry(.030,.0021,6,32),{color:0x6d7480,skin,at:pad}) }
}

function addHand(s:Sculpt,side:number,x:number,wrist:number,fore:number,shape:Hand,look:CharacterLook) {
  const keeper=look.keeper,k=keeper?(look.fingers!==undefined&&side<0?1.60:1.50):1.34,glove=new T.Color(look.glove??0xe9eef2)
  const skinTone=new T.Color(look.skin),tone=keeper?glove:skinTone,tip=skinTone.clone().lerp(new T.Color(0xe88a78),.16),crease=skinTone.clone().multiply(new T.Color(0xb08070))
  // Local x points to the palm side.
  const palm=-side,skin=fore,glue={skin,grain:keeper?0:-5,data:[.6,0] as [number,number]}
  if (keeper && look.fingers!==undefined) { addPaddedGlove(s,side,x,wrist,fore,look);return }
  const form=limbPieces(shape,s.close)[0].geometry,local=form.getAttribute('position')
  const handAt=place(x,wrist,.004,palm*k/500,k/500,k/500)
  if (keeper) {
    // Panels in two colours, cut straight across the glove.
    const finger=new T.Color(look.fingers??look.glove??0xe9eef2),cuff=new T.Color(look.cuff??look.accent??0x2f3038)
    for (const [low,high,color] of [[-1e3,look.fingers!==undefined?-45:-40,finger],[look.fingers!==undefined?-45:-40,-15,tone],[-15,1e3,cuff]] as const) s.add(slice(form,low,high),{...glue,at:handAt,color})
  } else s.add(form,{...glue,at:handAt,color:(_,out,i)=>{
    const y=local.getY(i)
    // Bare fingers get warmer to the tips.
    out.copy(tone).lerp(tip,T.MathUtils.smoothstep(-y,34,62))
    // Shade between the fingers of a closed hand.
    if (shape==='fist'||shape==='thumb') { const up=shape==='thumb',z=up?-31-y:local.getZ(i);let gap=0;for (const q of [9.6,.1,-9.4]) gap=Math.max(gap,Math.exp(-(((z-q)/1.2)**2)));out.lerp(crease,.45*gap*(up?T.MathUtils.smoothstep(local.getX(i),5,12):T.MathUtils.smoothstep(-y,34,44))) }
  }})
  if (keeper) {
    // Knuckle pad and a strapped cuff.
    s.add(loft([{y:-.004,rx:.032,rz:.036},{y:.002,rx:.040,rz:.044},{y:.052,rx:.043,rz:.047},{y:.056,rx:.036,rz:.040}],16),{color:look.cuff??look.accent??tone,skin,at:place(x,wrist-.012,.002),data:[.7,0]})
    s.add(loft([{y:.014,rx:.036,rz:.040},{y:.016,rx:.0445,rz:.0485},{y:.038,rx:.0455,rz:.0495},{y:.040,rx:.036,rz:.040}],16),{color:look.cuff!==undefined?0x2b2c33:shadeOf(look.accent??0x2f3038,.72),skin,at:place(x,wrist-.012,.002),data:[.7,0]})
    if (look.fingers===undefined) s.add(ball,{color:0xf4f1ea,skin,at:place(x-palm*.044,wrist+.015,.006,.005,.009,.014)})
  }
}

/** Low football boot: rounded toe, padded collar, tongue, criss-cross laces, three side stripes and moulded studs. */
function addBoot(s:Sculpt,look:CharacterLook,x:number,y:number,foot:number,side:number) {
  const mark=look.shoeMark??0xfff8ea,unit=.0032,at=place(x,y,.004,side*unit,unit,unit)
  const tones:Record<string,number>={sole:look.shoeMark?0x34363f:0xf6efe0,studs:0x2a2c34,laces:look.lace??(look.shoeMark?0xf6eef0:0xfff6e4),bars:mark,quarter:mark,tongue:0xe8e2da}
  for (const {slot,geometry} of limbPieces('boot',s.close)) {
    if (slot==='quarter'&&!look.shoeMark) continue
    const own=slot==='upper'||slot==='tongue'&&!look.shoeMark
    s.add(geometry,{at,skin:foot,group:own?surface.boots:surface.body,color:own?0xffffff:tones[slot],data:[.7,0]})
  }
}

/** Unpacks the head that `buildCharacter` is about to need, as a step of its own. */
export function unpackHead(look:CharacterLook,light:boolean) {
  const sculpted=look.referee?undefined:sculptedStyles[look.style]
  if (sculpted) headPieces(sculpted,!light)
}
/** `light` leaves out the fine locks of hair, for players seen from the match camera. */
export const buildCharacter=(look:CharacterLook,light=false)=>sculptCharacter(look,light).build(true)

/** The body that clothes go over: limbs, neck and feet in skin, with a fitted sports vest and shorts in place of a torso. */
function addBase(s:Sculpt) {
  const {hips,chest}=joints,shoulder=hips+chest+joints.armY,knee=hips+joints.legY+joints.knee,ankle=knee+joints.ankle
  const cloth=0x8f979f,edge=0x6f7780,spine:Weights=p=>[bone.hips,bone.chest,T.MathUtils.smoothstep(p.y,hips,hips+.22)]
  s.slot='under'
  s.add(loft(refine([{y:-.212,rx:.040,rz:.044},{y:-.196,rx:.064,rz:.066},{y:-.140,rx:.118,rz:.082},{y:-.07,rx:.142,rz:.095},{y:.06,rx:.146,rz:.104},{y:.20,rx:.156,rz:.108},{y:.30,rx:.158,rz:.102},{y:.355,rx:.128,rz:.084},{y:.378,rx:.098,rz:.068},{y:.390,rx:.074,rz:.050}],2),32),{color:cloth,at:place(0,hips,0),skin:spine,data:[1,0],grain:-2})
  s.add(loft([{y:-.012,rx:.147,rz:.101},{y:-.010,rx:.1505,rz:.1045},{y:.012,rx:.150,rz:.1055},{y:.014,rx:.146,rz:.102}],32),{color:edge,at:place(0,hips,0),skin:spine,grain:-2})
  for (const side of [-1,1]) {
    const x=side*joints.legX,top=hips+joints.legY,[leg,foot,arm,fore]=side<0?[bone.legL,bone.footL,bone.armL,bone.foreL]:[bone.legR,bone.footR,bone.armR,bone.foreR]
    // Bends exactly like the shorts over it, so it stays inside them with a knee raised.
    const blend:Weights=p=>{ const down=top-p.y,middle=(1-T.MathUtils.smoothstep(Math.abs(p.x),0,.10))*(1-T.MathUtils.smoothstep(down,.255,.30));return [bone.hips,leg,T.MathUtils.smoothstep(down,.07,.24)*(1-.75*middle)] }
    s.slot='under'
    s.add(loft([{y:top+.02,rx:.052,rz:.066,x:-side*.014},{y:top-.06,rx:.052,rz:.076,x:-side*.012},{y:top-.15,rx:.0715,rz:.0865,x:-side*.004},{y:top-.232,rx:.0770,rz:.0865},{y:top-.236,rx:.064,rz:.072}],24),{color:cloth,at:place(x,0,0),skin:blend,grain:-2})
    s.add(loft([{y:top-.236,rx:.0755,rz:.0850},{y:top-.234,rx:.0785,rz:.0880},{y:top-.222,rx:.0785,rz:.0885},{y:top-.220,rx:.0760,rz:.0855}],24),{color:edge,at:place(x,0,0),skin:blend,grain:-2})
    s.slot='body'
    s.add(shoeForm(.040,.062,.106,-.026,.030,20,8),{color:0xffffff,at:place(x,ankle-.046,.040),skin:foot,grain:-5})
    s.add(capsule([v(side*joints.armX*.86,shoulder-.004,0),v(side*joints.armX,shoulder-.030,0),v(side*joints.armX,shoulder-.140,0)],[.044,.050,.045],16),{color:0xffffff,skin:p=>[bone.chest,arm,T.MathUtils.smoothstep(p.x*side,joints.armX-.06,joints.armX)],grain:-5})
  }
}

/** Models a player. `accept` chooses the slots to keep, and `base` adds the body under the clothes. */
/** Each of the ten friends has a sculpted head, known by the hair. */
const sculptedStyles:Partial<Record<Hair,HeadId>>={fade:'bo',lob:'na',spikes:'ti',quiff:'khoa',waves:'my',bob:'su',curls:'bin',braids:'vy',bucket:'long',dreads:'dat'}
/** Friends whose head is drawn larger on the design sheet. */
const headGrow:Partial<Record<HeadId,number>>={vy:1.07,long:1.07,su:.985,bin:1.07,ti:1.03}
function addSculptedHead(s:Sculpt,look:CharacterLook,id:HeadId,close:boolean) {
  const unit=.0060*(headGrow[id]??1),eyes=joints.hips+joints.chest+joints.neck-(look.extras.includes('collar')?.030:.041)-chinOf[id]*unit,at=place(0,eyes,.046,unit)
  const tint:Record<string,T.Color>={skin:new T.Color(look.skin),hair:new T.Color(look.hair)},white=new T.Color(0xffffff)
  // Long hair swings with the run.
  const flow:Weights=p=>[bone.head,bone.tail,T.MathUtils.smoothstep(eyes-.10-p.y,.02,.40)*.8]
  for (const {slot,geometry,colors} of headPieces(id,close)) {
    const base=tint[slot]??white,long=slot==='hair'||slot==='ties'
    const kind=slot.replace(/_\d+$/,'')
    s.slot=slot==='skin'||/^(teeth|tongue|plaster|gauze|lash|iris|pupil|glint|spark)/.test(slot)?'head':slot==='brows'||slot==='ties'?'hair':slot.startsWith('acc_')?kind:slot
    s.add(geometry,{at,skin:long?flow:bone.head,data:[slot==='skin'?1:.6,0],grain:slot==='skin'?-5:slot==='hair'?1:slot==='acc_hat'||slot==='acc_visor'?-2.3:slot==='acc_headband'?-2:0,
      color:(_,out,i)=>{ out.setRGB(colors[i*3]*base.r,colors[i*3+1]*base.g,colors[i*3+2]*base.b) }})
  }
}

export function sculptCharacter(look:CharacterLook,light=false,accept?:(slot:string)=>boolean,base=false) {
  const s=new Sculpt()
  s.close=!light
  s.accept=accept
  if (base) addBase(s)
  const {hips,chest,neck}=joints
  const lift=place(0,hips,0),chestY=hips+chest
  const has=(extra:Extra)=>look.extras.includes(extra)
  const shade=(hex:number,k:number)=>new T.Color(hex).multiplyScalar(k)
  const flare=look.flare??1,wide=.07+look.build*.90,limb=(.40+look.build*.60)*1.20
  const fit=(rings:Ring[],k:number)=>rings.map(ring=>({...ring,rx:ring.rx*k,rz:ring.rz*k}))
  const flesh=new T.Color(look.skin)

  // Football shirt: square shoulders, a light waist and a loose hem.
  s.slot='top'
  const neckline=wide*(look.style==='bob'?.77:wide>1.05?.985:.95)
  const spine:Weights=p=>[bone.hips,bone.chest,T.MathUtils.smoothstep(p.y,hips+.00,hips+.22)]
  const crease=look.seed*1.7
  /** Cloth hangs in soft pleats from the chest, and gathers at the waist and under the arms. */
  const drape=(p:T.Vector3)=>{
    const a=Math.atan2(p.x,p.z),low=1-T.MathUtils.smoothstep(p.y,-.16,.12),waist=Math.exp(-((p.y-.06)**2)*70),pit=Math.exp(-((p.y-.27)**2)*60)*Math.abs(Math.sin(a))**3
    const fold=1+.009*low*Math.cos(a*7+crease)+.007*waist*Math.sin(p.y*62+a*3+crease)+.005*pit*Math.sin(p.y*70-Math.abs(a)*5)
    const loose=1+(flare-1)*(1-T.MathUtils.smoothstep(p.y,-.10,.40))
    // Narrow through the waist, wider again at the hem.
    const slim=T.MathUtils.smoothstep(p.y,-.155,.06)*(1-T.MathUtils.smoothstep(p.y,.20,.36))
    p.x*=fold*loose*(1-(look.build>1.1?.135:.085)*slim);p.z*=fold*(1+(loose-1)*.5)*(1-.03*slim)
    // The neckline follows the neck, not the build, so a broad keeper gets no gaping collar.
    if (!has('collar')) { const snug=T.MathUtils.lerp(1,neckline/wide,T.MathUtils.smoothstep(p.y,.35,.43));p.x*=snug;p.z*=snug }
    // The neck opening dips at the front and rises at the nape.
    // The hem hangs lowest at the middle and lifts toward the side seams.
    p.y+=.016*(1-T.MathUtils.smoothstep(p.y,-.16,-.02))*(Math.sin(a)**2-.35)
    // A top knotted round the waist hitches the shirt up.
    if (has('sash')) p.y+=.034*(1-T.MathUtils.smoothstep(p.y,-.16,.16))
    if (!has('collar')) p.y-=(p.z*.50+.003+.003*Math.max(0,Math.cos(a)))*T.MathUtils.smoothstep(p.y,.370,.440)
  }
  s.add(loft(refine(fit([
    {y:-.168,rx:.200,rz:.156},{y:-.166,rx:.223,rz:.180},{y:-.156,rx:.225,rz:.181},{y:-.08,rx:.219,rz:.169},{y:.00,rx:.213,rz:.154,z:.004},{y:.10,rx:.210,rz:.149,z:.006},
    {y:.20,rx:.211,rz:.146,z:.008},{y:.30,rx:.209,rz:.139,z:.006},...(has('collar')?[{y:.345,rx:.202,rz:.128,z:.002},{y:.385,rx:.180,rz:.117},{y:.418,rx:.153,rz:.108},{y:.440,rx:.126,rz:.098},{y:.456,rx:.110,rz:.082}]
    :[{y:.345,rx:.194,rz:.129,z:.002},{y:.385,rx:.167,rz:.119},{y:.412,rx:.144,rz:.111},{y:.430,rx:.129,rz:.104},{y:.442,rx:.121,rz:.098}]),
  ],wide),3),36,drape),{at:lift,skin:spine,group:surface.cloth,data:[1,0],grain:look.style==='bob'?-2.08:-2,uv:[0,.25,1,1]})
  if (!has('collar')) s.add(new T.TorusGeometry(1,look.style==='bob'?.125:.082,8,36).scale(1,1,look.style==='bob'?.46:1),{color:look.keeper?look.accent===0x2f3038?0xf2c437:look.accent??look.trim:look.trim===0xf8c63c?cream:look.trim,skin:bone.chest,data:[.5,0],at:place(0,hips+(look.style==='bob'?.434:.4285),.004,.1215*neckline*(look.style==='bob'?.96:1),.1075*neckline*(look.style==='bob'?.96:1),.125,Math.PI/2+.46)})
  if (has('collar')) {
    // School shirt collar: two flat wings folded over the vest, standing up round the neck.
    const across=(y:number)=>T.MathUtils.lerp(.158,.098,T.MathUtils.smoothstep(y,.375,.475))*wide,deep=(y:number)=>T.MathUtils.lerp(.116,.090,T.MathUtils.smoothstep(y,.375,.475))*wide
    for (const side of [-1,1]) {
      const wing=new T.BufferGeometry(),at:number[]=[],index:number[]=[],rows=9,cols=20
      for (let j=0;j<rows;j++) for (let i=0;i<cols;i++) {
        // Out over the fold, down the front, and back up underneath.
        const q=j/(rows-1),down=q<.75?q/.75:(1-q)/.25,under=q>.75?1:0,a0=.20+.26*down,u=i/(cols-1),a=a0+(Math.PI-a0)*u
        const drop=.052+.066*Math.exp(-(Math.abs((a-.40)/.34)**1.5)),y=.480-.018*Math.cos(a)-drop*down,puff=i===0?.006:under?.004:.020
        at.push(side*Math.sin(a)*(across(y)+puff),y,Math.cos(a)*(deep(y)+puff)+.006)
        if (j<rows-1 && i<cols-1) { const k=j*cols+i,n=k+cols;side>0?index.push(k,n,k+1,k+1,n,n+1):index.push(k,k+1,n,k+1,n+1,n) }
      }
      wing.setAttribute('position',new T.Float32BufferAttribute(at,3));wing.setIndex(index);wing.computeVertexNormals()
      s.add(wing,{color:cream,at:lift,skin:bone.chest,data:[.7,0]})
    }
    // Shirt tail below the vest.
    s.add(loft(fit([{y:-.199,rx:.196,rz:.150},{y:-.196,rx:.219,rz:.176},{y:-.12,rx:.200,rz:.150}],wide*flare),40,p=>{ if (p.y<-.15) p.y+=.022-.034*Math.exp(-((Math.abs(Math.atan2(p.x,p.z))-.42)**2)*9) }),{color:cream,at:lift,skin:bone.hips,data:[.8,0]})
  }
  s.slot='body'
  const bare=look.style==='bob'?.78:1
  s.add(loft([{y:.335,rx:.150*wide*bare,rz:.100*wide},{y:.385,rx:.134*wide*bare,rz:.099*wide*bare},{y:.420,rx:(has('collar')?.106:.116)*wide*bare,rz:(has('collar')?.088:.097)*wide*bare},{y:.448,rx:.090*wide*bare,rz:.078*bare},{y:.472,rx:.076,rz:.069},{y:.50,rx:.067,rz:.064,z:.003},{y:.60,rx:.064,rz:.062,z:.004}],16),
    {grain:-5,color:flesh.clone().multiply(new T.Color(look.style==='bob'?0xc4b0a8:0xf7dacd)),at:lift,skin:p=>[bone.chest,bone.head,T.MathUtils.smoothstep(p.y,hips+.47,hips+.55)]})

  // Cloth follows the thighs, less so near the middle seam, which keeps the two legs of the shorts together.
  const thigh=(side:number):Weights=>p=>{
    const down=hips+joints.legY-p.y,middle=(1-T.MathUtils.smoothstep(Math.abs(p.x),0,.10))*(1-T.MathUtils.smoothstep(down,.255,.30))
    return [bone.hips,side<0?bone.legL:bone.legR,T.MathUtils.smoothstep(down,.07,.24)*(1-.75*middle)]
  }
  s.slot='bottom'
  // The seat lies behind the fronts of the legs, so the crotch is a crease and not a bulge.
  s.add(loft(fit([{y:-.292,rx:.030,rz:.080},{y:-.284,rx:.060,rz:.108},{y:-.25,rx:.100,rz:.124},{y:-.20,rx:.150,rz:.138},{y:-.14,rx:.165,rz:.125},{y:.02,rx:.150,rz:.115}],wide),22),{color:look.shorts,at:lift,skin:bone.hips,grain:-2,data:[1,0]})
  if (has('sash')) {
    s.slot='acc_sash'
    // Tracksuit top knotted round the waist.
    const cloth=0xf4ede0,fold=0xd9cdb6,y=-.146
    s.add(loft(refine(fit([{y:y+.030,rx:.205,rz:.160},{y:y+.024,rx:.232,rz:.188},{y:y+.006,rx:.241,rz:.197},{y:y-.010,rx:.238,rz:.194},{y:y-.022,rx:.242,rz:.197},{y:y-.032,rx:.234,rz:.188},{y:y-.036,rx:.205,rz:.160}],wide*.972),2),36,p=>{ const a=Math.atan2(p.x,p.z);p.y+=.006*Math.sin(a+.6)-.004*Math.cos(a*2) }),{color:cloth,at:lift,skin:p=>thigh(p.x<0?-1:1)(p),grain:-2,data:[.8,0]})
    const front=.218*wide
    s.add(ball,{color:cloth,at:lift.clone().multiply(place(.02,y-.004,front+.014,.030,.024,.020)),skin:bone.hips,grain:-2,data:[.8,0]})
    for (const side of [-1,1]) {
      s.add(strand([v(.02,y-.004,front+.010),v(.02+side*.030,y-.050,front+.012),v(.02+side*.046,y-.105,front+.004),v(.02+side*(side>0?.062:.050),y-(side>0?.165:.150),front-.008)],.027,.012,.35),{color:cloth,at:lift,skin:bone.hips,data:[.8,0]})
      s.add(strand([v(.02-side*.030,y+.012,front+.004),v(.02,y,front+.020),v(.02+side*.026,y-.018,front+.006)],.018,.010,.3),{color:side>0?cloth:fold,at:lift,skin:bone.hips,data:[.8,0]})
    }
  }

  for (const side of [-1,1]) {
    const [leg,shin,foot,arm,fore]=side<0
      ?[bone.legL,bone.shinL,bone.footL,bone.armL,bone.foreL]
      :[bone.legR,bone.shinR,bone.footR,bone.armR,bone.foreR]
    const x=side*joints.legX,hipY=hips+joints.legY,kneeY=hipY+joints.knee,ankleY=kneeY+joints.ankle
    const at=place(x,0,0)
    const thighBlend=thigh(side)
    const crotch=hipY-.262
    const cloth=new T.Color(look.shorts),fold=shade(look.shorts,.78),stripe=new T.Color(look.stripe??look.shorts)
    // Standing shorts part in an open V; the leg that rests on the ball keeps its own cut.
    const open=look.stance!=='ball'
    const pleat=(p:T.Vector3)=>{ const a=Math.atan2(p.x,p.z),k=1+.007*T.MathUtils.smoothstep(hipY-p.y,.10,.33)*Math.cos(a*5+crease+side);p.x*=k*(1+((flare-1)*.8+(open?.03*T.MathUtils.smoothstep(hipY-p.y,.262,.31):0))*Number(p.x*side>0));p.z*=k
      // Above the crotch the two legs join into one trunk, whose waist stays inside the hem of the shirt.
      const joined=T.MathUtils.smoothstep(p.y,crotch-.022,crotch+.018)
      if (joined>0) {
        const q=T.MathUtils.smoothstep(p.y,crotch,hips-.180),loose=(has('sash')?.96:1)*(1-.16*T.MathUtils.smoothstep(p.y,hips-.165,hips-.10)),rx=T.MathUtils.lerp(joints.legX+.0915*limb,.200*wide*loose*flare*(look.style==='bob'?1.05:1),q),rz=T.MathUtils.lerp(.111*limb,.158*wide*loose,q)
        let round=Math.atan2(p.x*side,p.z);if (round<-Math.PI/2) round+=Math.PI*2
        const from=-.62,to=Math.PI-from;let X=0,Z=0
        if (round>=from && round<=to) { const b=(round-from)/(to-from)*Math.PI;X=Math.sin(b)*rx;Z=Math.cos(b)*rz }
        else { const w=round<from?(from-round)/(from+Math.PI/2):(round-to)/(Math.PI*1.5-to);Z=(round<from?1:-1)*rz*(1-w) }
        p.x=T.MathUtils.lerp(p.x,side*X-x,joined);p.z=T.MathUtils.lerp(p.z,Z,joined)
      }
    }
    s.slot='bottom'
    // With a knee raised, the leg of the shorts lies closer to the thigh, or its hem would stand off like a hoop.
    const hug=look.stance==='ball'?.90:open?.945:1,close=open?-.001:0
    const legRings:Ring[]=[
      {y:hipY+.02,rx:.046,rz:.074,x:-side*.014},{y:hipY-.05,rx:.060,rz:.090,x:-side*.014},{y:hipY-.13,rx:.077,rz:.105,x:-side*.011},{y:hipY-.18,rx:.088,rz:.115,x:-side*.007},{y:hipY-.225,rx:.090,rz:.113,x:-side*close},{y:hipY-.245,rx:.091,rz:.112,x:-side*close},{y:hipY-.258,rx:.0915,rz:.111,x:-side*close},
      {y:hipY-.272,rx:.0915,rz:.111,x:-side*close},{y:hipY-.286,rx:.0935*(hug+1)/2,rz:.111*(hug+1)/2,x:-side*(.002+close)},{y:hipY-.336,rx:.0985*hug,rz:.111*hug,x:-side*(.007+close)*(hug===.945?-.6:1)},{y:hipY-.342,rx:.0950*hug,rz:.107*hug,x:-side*(.007+close)*(hug===.945?-.6:1)},{y:hipY-.343,rx:.080,rz:.086,x:-side*(.005+close)},
    ]
    s.add(loft(refine(fit(legRings,limb),2),36,pleat),{at,skin:thighBlend,data:[1,0],grain:-2,color:(p,out)=>{
      out.copy(cloth)
      if (p.y<hipY-.3425) out.copy(fold).multiplyScalar(.45)
    }})
    // Stripe and stitching follow the pleats of the cloth.
    const seam=(side:number,y:number,depth:number,out:number)=>{ const p=v(side*(T.MathUtils.lerp(.0885,.0915,T.MathUtils.smoothstep(hipY-y,.18,.27))*limb),y,0);p.applyAxisAngle(v(0,1,0),side*-depth);const k=.111/.0915;p.z*=k;p.x-=side*close*limb*T.MathUtils.smoothstep(hipY-y,.17,.225);pleat(p);return p.multiply(v(1+out,1,1+out)) }
    if (look.stripe!==undefined && open) {
      // The stripe is a strip of the shorts themselves, lifted off the cloth, so it follows every fold unbroken.
      const strip=loft(refine(fit(legRings.filter(r=>r.y<hipY-.10&&r.y>hipY-.3425),limb),2),72,pleat),all=strip.getIndex()!,kept:number[]=[],from=side>0?31:3
      for (let k=0;k<all.count;k+=6) { const column=k/6%72;if (column>=from&&column<from+2) for (let n=0;n<6;n++) kept.push(all.getX(k+n)) }
      strip.setIndex(kept)
      const at3=strip.getAttribute('position'),n3=strip.getAttribute('normal')
      // The leg turns as it widens; sliding the strip round it keeps the stripe upright from waist to hem.
      const was=at3.clone(),turned=n3.clone(),wide=73,mixed=(a:T.BufferAttribute|T.InterleavedBufferAttribute,i:number,j:number,f:number)=>v(T.MathUtils.lerp(a.getX(i),a.getX(j),f),T.MathUtils.lerp(a.getY(i),a.getY(j),f),T.MathUtils.lerp(a.getZ(i),a.getZ(j),f))
      for (let k=0;k<at3.count;k++) {
        const column=k%wide;if (column<from||column>from+2||k-column+wide>at3.count) continue
        const c=column+side*T.MathUtils.lerp(-1.5,.5,T.MathUtils.smoothstep(was.getY(k),hipY-.34,hipY-.13)),i=k-column+Math.floor(c),f=c-Math.floor(c),p=mixed(was,i,i+1,f),n=mixed(turned,i,i+1,f)
        at3.setXYZ(k,p.x,p.y,p.z);n3.setXYZ(k,n.x,n.y,n.z)
      }
      for (let k=0;k<at3.count;k++) at3.setXYZ(k,at3.getX(k)+n3.getX(k)*.0030,at3.getY(k),at3.getZ(k)+n3.getZ(k)*.0030)
      s.add(strip,{at,skin:thighBlend,color:stripe})
    } else if (look.stripe!==undefined) s.add(strand([-.226,-.245,-.27,-.305,-.338].map(y=>seam(side,hipY+y,.42,.004)),.0105,.0022,1,10,6),{at,skin:thighBlend,color:stripe})
    s.add(loft(refine(fit([{y:hipY-.3205,rx:.0984*hug,rz:.1122*hug,x:-side*(hug===.945?-.0022:.0056+close)},{y:hipY-.3188,rx:.0983*hug,rz:.1122*hug,x:-side*(hug===.945?-.0021:.0055+close)}],limb),2),24,pleat),{at,skin:thighBlend,color:fold})
    const legBlend:Weights=p=>[leg,shin,T.MathUtils.smoothstep(-p.y,-kneeY-.06,-kneeY+.06)]
    s.slot='body'
    const kneeTone=flesh.clone().multiply(new T.Color(0xf9dccf))
    s.add(loft(fit([
      {y:hipY-.282,rx:.060,rz:.066},{y:hipY-.296,rx:.068,rz:.075},{y:kneeY+.06,rx:.056,rz:.061},{y:kneeY+.01,rx:.057,rz:.065,z:.005},
      {y:kneeY-.05,rx:.052,rz:.058,z:.002},{y:kneeY-.13,rx:.056,rz:.064,z:-.009},{y:kneeY-.24,rx:.049,rz:.055,z:-.007},{y:ankleY+.09,rx:.040,rz:.044,z:-.003},{y:ankleY+.02,rx:.038,rz:.042},
    ],limb),16),{at,grain:-5,skin:legBlend,data:[.9,0],color:(p,out)=>{ out.lerpColors(flesh,kneeTone,Math.exp(-((p.y-kneeY+.01)**2)*700)*Number(p.z>0)) }})
    if (has('kneepads')) {
      const padBlend=legBlend,tall=look.style==='bob'?1.38:1,padY=kneeY-(tall>1?.012:0)
      s.slot='gear_kneepads'
      if (tall>1) s.add(loft(refine(fit([{y:padY-.090,rx:.052,rz:.058},{y:padY-.084,rx:.0585,rz:.067},{y:padY-.060,rx:.0600,rz:.070},{y:padY-.020,rx:.0620,rz:.073},{y:padY+.020,rx:.0645,rz:.076},{y:padY+.050,rx:.0660,rz:.076},{y:padY+.056,rx:.0580,rz:.066}],limb),2),26),{at,skin:padBlend,data:[.9,0],color:0x2a2d2b})
      else s.add(loft(fit([{y:padY-.066*tall,rx:.056,rz:.062},{y:padY-.060*tall,rx:.066,rz:.075},{y:padY-.044,rx:.068,rz:.078},{y:padY-.020,rx:.069,rz:.080},{y:padY+.010,rx:.070,rz:.082},{y:padY+.030,rx:.070,rz:.081},{y:padY+.050,rx:.070,rz:.080},{y:padY+.056,rx:.060,rz:.068}],limb),18),{at,skin:padBlend,data:[.9,0],color:tall>1?0x2a2d2b:0x33343c})
      // One moulded pad, square with round corners, with a groove just inside its edge.
      const pad=(w:number,h:number,out:number,color:number)=>s.add(bend(new T.SphereGeometry(1,tall>1&&s.close?64:28,tall>1&&s.close?40:18),p=>{
        const soft=(q:number)=>Math.sign(q)*Math.abs(q)**(tall>1?.62:.55);p.set(soft(p.x)*w*limb,soft(p.y)*h*(tall+1)/2,p.z*out)
        p.z-=p.x*p.x/(limb*limb)*5.5
      }),{at:place(x,padY-(tall>1?.008:.008)*tall*tall,(tall>1?.0625:.064)*limb),skin:padBlend,data:[.8,0],color})
      if (tall>1) { pad(.048,.043,.0275,0x2f332f) } else { pad(.056,.066,.022,0x343433);pad(.047,.056,.0275,0x3e3e3d) }
    }
    s.slot='sock'
    // Football sock with two bands under the turn-over.
    const {rise}=look.sock,top=ankleY+rise*.88,sockTone=new T.Color(look.sock.color),bandTone=new T.Color(look.sock.band)
    const calf=(y:number)=>T.MathUtils.lerp(.043,.060,T.MathUtils.smoothstep(y,ankleY+.05,ankleY+.27))
    const sock:Ring[]=[{y:ankleY-.03,rx:.043*limb,rz:.048*limb},{y:ankleY+.02,rx:.0415*limb,rz:.0465*limb},{y:ankleY+.045,rx:.0415*limb,rz:.0465*limb}]
    const bands=[top-.074,top-.052,top-.040,top-.018]
    for (const y of [ankleY+.10,...bands,top]) if (y>ankleY+.05) sock.push({y,rx:calf(y)*limb+.004,rz:calf(y)*1.10*limb+.004,z:-.006*T.MathUtils.smoothstep(y,ankleY+.05,ankleY+.2)})
    sock.push({y:top+.003,rx:calf(top)*.86*limb,rz:calf(top)*.92*limb,z:-.005})
    // Bands are separate thin sleeves, so their edges stay crisp.
    const sockBlend:Weights=p=>p.y>ankleY+.06?[shin,shin,0]:[shin,foot,1-T.MathUtils.smoothstep(p.y,ankleY-.01,ankleY+.05)]
    s.add(loft(sock,16),{at,skin:sockBlend,data:[.9,0],color:sockTone})
    for (const [low,high] of [[bands[0],bands[1]],[bands[2],bands[3]]]) {
      const ring=(y:number):Ring=>({y,rx:calf(y)*limb+.0062,rz:calf(y)*1.10*limb+.0062,z:-.006*T.MathUtils.smoothstep(y,ankleY+.05,ankleY+.2)})
      s.add(loft([ring(low),ring(high)],16),{at,skin:shin,color:bandTone})
    }
    s.slot=side>0?'shoe_l':'shoe_r'
    addBoot(s,look,x,ankleY,foot,side)
    s.slot='top'

    const ax=side*joints.armX,shoulderY=chestY+joints.armY,elbowY=shoulderY+joints.elbow,wristY=elbowY+joints.wrist
    const armAt=place(ax,0,0)
    const armBlend:Weights=p=>[arm,fore,T.MathUtils.smoothstep(-p.y,-elbowY-.05,-elbowY+.05)]
    // Raglan sleeve: one tube from the base of the neck, over the shoulder and down the arm.
    const over=has('collar')?1.0:1.22,round=.075,reach=has('collar')?.170:.158,near=reach*.60,last=reach*.82,thin=has('collar')?1:.66
    const raglan=(p:T.Vector3)=>{
      const h=p.y-shoulderY+.030
      if (h<=0) return
      const a=Math.min(over,h/round),rest=Math.max(0,h-over*round),out=p.x*side,sin=Math.sin(a),cos=Math.cos(a)
      p.x=side*(-round*(1-cos)-rest*sin+out*cos)
      p.y=shoulderY-.030+round*sin+rest*cos+out*sin
      if (!has('collar')) { const high=p.y-hips;p.y-=(p.z*.50+.024)*T.MathUtils.smoothstep(high,.350,.440) }
    }
    const shoulderBlend:Weights=p=>p.y<elbowY+.05?armBlend(p):[bone.chest,arm,T.MathUtils.smoothstep((p.x*side-joints.armX)*Math.sin(over/2)-(p.y-shoulderY)*Math.cos(over/2),-.075,.065)]
    const vest=has('collar'),hem=look.keeper?wristY+.020:shoulderY-.196,strip=(shoulderY+.044-hem)/(shoulderY+reach-hem)
    const sleeve=loft(refine(fit(look.keeper?[
      {y:wristY+.020,rx:.036,rz:.039},{y:elbowY-.10,rx:.046,rz:.049},{y:elbowY-.02,rx:.050,rz:.053},{y:elbowY+.05,rx:.052,rz:.056},{y:shoulderY-.12,rx:.058,rz:.063},
      {y:shoulderY-.05,rx:.062,rz:.070},{y:shoulderY,rx:.069,rz:.075},{y:shoulderY+.045,rx:.069,rz:.075},{y:shoulderY+near,rx:.058*(1+thin)/2,rz:.074},{y:shoulderY+last,rx:.050*thin,rz:.070},{y:shoulderY+reach,rx:.036*thin,rz:.060},
    ]:[
      {y:shoulderY-.196,rx:.056,rz:.060},{y:shoulderY-.194,rx:.070,rz:.078},{y:shoulderY-.12,rx:.067,rz:.076},
      {y:shoulderY-.05,rx:.067,rz:.075},{y:shoulderY,rx:.071,rz:.076},{y:shoulderY+.040,rx:.071,rz:.076},{y:shoulderY+.044,rx:.071,rz:.076},{y:shoulderY+near,rx:.064*(1+thin)/2,rz:.075},{y:shoulderY+last,rx:.050*thin,rz:.070},{y:shoulderY+reach,rx:.036*thin,rz:.060},
    ],limb),2),light?16:24,raglan)
    // The printed sleeve ends at the shoulder; past it the cloth is plain, or the vest's own knit.
    const print=sleeve.getAttribute('uv')
    for (let i=0;i<print.count;i++) { const q=print.getY(i)/strip;print.setY(i,vest&&q>1.0001?2.4:Math.min(1,q)) }
    s.add(sleeve,{at:armAt,skin:shoulderBlend,group:surface.cloth,data:[1,0],grain:-2,uv:[.02,.01,.48,.24]})
    if (look.keeper) {
      // Padded elbow: a dark sleeve section with a softly raised edge.
      s.add(loft(refine(fit([{y:elbowY-(look.fingers?.052:.078),rx:.046,rz:.049},{y:elbowY-(look.fingers?.046:.070),rx:.0560,rz:.0590},{y:elbowY-.02,rx:look.fingers?.0560:.0600,rz:look.fingers?.0600:.0640},{y:elbowY+.045,rx:look.fingers?.0570:.0610,rz:look.fingers?.0615:.0655},{y:elbowY+.052,rx:.050,rz:.054}],limb),2),light?14:22),{color:0x33353e,skin:armBlend,data:[.6,0],grain:-2,at:armAt})
    }
    s.slot='body'
    if (!look.keeper||base) s.add(loft(refine(fit([
      {y:shoulderY-.12,rx:.048,rz:.052},{y:elbowY+.05,rx:.043,rz:.047},{y:elbowY,rx:.041,rz:.045},{y:elbowY-.05,rx:.043,rz:.046},
      {y:elbowY-.13,rx:.038,rz:.041},{y:wristY+.020,rx:.030,rz:.033},{y:wristY-.010,rx:.029,rz:.033},
    ],limb),2),light?12:20),{grain:-5,color:look.skin,at:armAt,skin:armBlend,data:[.9,0]})
    s.slot=look.keeper?'gear_gloves':'body'
    addHand(s,side,ax,wristY,fore,look.hands?.[side<0?0:1]??'relaxed',look)
    if (has('wristband') && !look.keeper && (look.style!=='dreads'||side>0)) {
      s.slot='acc_wristband'
      if (look.style==='quiff'&&side<0) for (const [size,thick,tone] of [[.030,.012,0x1b2f42],[.024,.014,0xe9e6dc]] as const) s.add(new T.CylinderGeometry(size,size,thick,20).rotateZ(Math.PI/2),{color:tone,at:place(ax,wristY+.041,0,1,1,1,0,0).multiply(place(side*.042*limb,0,0)),skin:fore,data:[.7,0]})
      s.add(loft(fit([{y:wristY+.016,rx:.032,rz:.036},{y:wristY+.020,rx:.037,rz:.041},{y:wristY+.062,rx:.040,rz:.043},{y:wristY+.066,rx:.034,rz:.037}],limb),16),{color:look.band??0x24465c,at:armAt,skin:fore,data:[.7,0]})
    }
  }

  const headAt=place(0,chestY+neck+headLift,.012,headSize)
  const sculpted=look.referee?undefined:sculptedStyles[look.style]
  if (sculpted) addSculptedHead(s,look,sculpted,!light)
  else {
    addFace(s,look,headAt)
    addHair(s,look,headAt,light)
    addExtras(s,look,headAt)
  }
  if (look.referee) {
    s.slot='acc_whistle'
    s.add(tube([v(-.06,hips+.46,.066),v(-.040,hips+.35,.140),v(0,hips+.26,.146),v(.040,hips+.35,.140),v(.06,hips+.46,.066)],.006,5),{color:ink,skin:bone.chest})
    s.add(small,{color:0xe0b84f,skin:bone.chest,at:place(0,hips+.24,.150,.030,.020,.018)})
  }
  return s.occlude(.62,.021,[bone.foreL,bone.foreR])
}
