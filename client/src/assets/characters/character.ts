import * as T from 'three'
import {loft,place,Sculpt,seeded,strand,tube,v,type Ring,type Weights} from '../../game/sculpt'
import {eyeAngle,type Brow,type Mood} from './faces'
import type {Extra,Hair,Hand} from './roster'

/** Bone order of the player skeleton. Left is -X, and every model faces +Z. */
export const bone={hips:0,chest:1,head:2,tail:3,
  legL:4,shinL:5,footL:6,armL:7,foreL:8,
  legR:9,shinR:10,footR:11,armR:12,foreR:13} as const
/** Joint positions in metres. Leg and arm values are relative to their parent bone. */
export const joints={
  hips:.950,chest:.13,neck:.375,tailY:.30,tailZ:-.120,
  legX:.112,legY:-.035,knee:-.415,ankle:-.395,
  armX:.200,armY:.286,elbow:-.245,wrist:-.226,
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
  shorts:number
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
const ball=new T.SphereGeometry(1,14,10)
const small=new T.SphereGeometry(1,8,6)
/** Skull half sizes, and how far its centre sits above the neck joint. */
const skull={x:.210,y:.232,z:.212},headLift=.246,headSize=1.15

function bend(geometry:T.BufferGeometry,move:(p:T.Vector3)=>void) {
  const position=geometry.getAttribute('position'),p=new T.Vector3()
  for (let i=0;i<position.count;i++) {
    move(p.fromBufferAttribute(position,i))
    position.setXYZ(i,p.x,p.y,p.z)
  }
  geometry.computeVertexNormals()
  return geometry
}

/** Round cranium, full cheeks and a soft chin. The texture seam sits at the back. */
function skullShape(p:T.Vector3,jaw=1) {
  const low=Math.max(0,-p.y)
  p.x*=(1+.07*Math.exp(-((p.y+.34)**2)*9))*T.MathUtils.lerp(1,jaw,T.MathUtils.smoothstep(low,.15,.75))*(1-.10*low**3)
  p.z*=p.z>0?1-.06*low+.05*low*low:1-.30*low
  return p.set(p.x*skull.x,p.y*skull.y,p.z*skull.z)
}
/** Shading normals come from a plain ball, so light falls across the face without facets. */
function headGeometry(jaw:number) {
  const geometry=bend(new T.SphereGeometry(1,36,26).rotateY(-Math.PI/2),p=>skullShape(p,jaw))
  const position=geometry.getAttribute('position'),normal=geometry.getAttribute('normal'),n=new T.Vector3()
  for (let i=0;i<position.count;i++) {
    n.fromBufferAttribute(position,i)
    n.set(n.x,n.y*.62+.02,n.z).normalize()
    normal.setXYZ(i,n.x,n.y,n.z)
  }
  return geometry
}

function addFace(s:Sculpt,look:CharacterLook,at:T.Matrix4) {
  const skin=new T.Color(look.skin),warm=skin.clone().multiply(new T.Color(0xe2a596))
  s.add(headGeometry(look.jaw),{skin:bone.head,data:[1,0],at,group:surface.face})
  const part=(color:T.ColorRepresentation,x:number,y:number,z:number,rx:number,ry:number,rz:number,roll=0,line=0)=>
    s.add(ball,{color,skin:bone.head,data:[line,0],at:at.clone().multiply(place(x,y,z,rx,ry,rz,0,0,roll))})
  part(skin,0,-.050,.206,.014,.012,.016)
  for (const side of [-1,1]) {
    part(skin,side*.212,-.030,-.010,.024,.052,.034,side*-.20,.8)
    part(warm,side*.224,-.028,.002,.014,.030,.021,side*-.20)
  }
}

const scalp=(theta:number,phi:number,r=1)=>v(Math.sin(theta)*Math.cos(phi)*skull.x*r,Math.sin(phi)*skull.y*r,Math.cos(theta)*Math.cos(phi)*skull.z*r)
/** Point on the front of the head at a given x and y. */
const brow=(x:number,y:number,r=1.06)=>v(x,y,skull.z*r*Math.sqrt(Math.max(.02,1-(x/(skull.x*r))**2-(y/(skull.y*r))**2)))
/** Hairline: high over the forehead, dropping past the ears to the nape. */
const line=(front:number,nape:number)=>(z:number)=>T.MathUtils.lerp(nape,front,T.MathUtils.smoothstep(z,-.10,.55))

function addHair(s:Sculpt,look:CharacterLook,at:T.Matrix4) {
  const random=seeded(look.seed*97+31)
  const base=new T.Color(look.hair),light=base.clone().lerp(new T.Color(0x9fb4e2),.035).multiplyScalar(1.25),deep=base.clone().multiplyScalar(.70)
  const skin=new T.Color(look.skin),at0=at.elements[13]
  const color=(p:T.Vector3,out:T.Color)=>{ out.lerpColors(deep,light,T.MathUtils.smoothstep(p.y,at0-.14,at0+.27)) }
  const flow:Weights=p=>[bone.head,bone.tail,T.MathUtils.smoothstep(at0-p.y,.02,.34)*.8]
  const lock=(points:T.Vector3[],width:number,thick=width*.5,tip=0,skinned:number|Weights=bone.head,paint:typeof color|T.ColorRepresentation=color)=>
    s.add(strand(points,width*1.10,thick*1.18,tip),{color:paint,at,skin:skinned,data:[.7,0]})
  /** Shell over the scalp. `edge` gives the lowest covered height for a direction around the head. */
  const shell=(edge:(front:number,x:number)=>number,thick:number,paint=color,ink=.7)=>{
    s.add(bend(new T.SphereGeometry(1,40,28),p=>{
      const low=edge(p.z,Math.abs(p.x)),cover=T.MathUtils.smoothstep(p.y,low-.045,low+.045)
      const grow=T.MathUtils.lerp(.88,1+thick*1.22,cover)
      skullShape(p,Math.min(1,look.jaw)).multiplyScalar(grow)
    }),{color:paint,at,skin:bone.head,data:[ink,0]})
  }
  const dot=(p:T.Vector3,r:number,ry=r,rz=r,skinned:number|Weights=bone.head,paint:typeof color|T.ColorRepresentation=color)=>
    s.add(small,{color:paint,skin:skinned,data:[.6,0],at:at.clone().multiply(place(p.x,p.y,p.z,r,ry,rz))})
  /** Clipped sides that blend into the skin, under a fuller top. */
  const fade=(front:number,nape:number,from:number,to:number)=>shell(line(front,nape),.004,(p,out)=>{
    color(p,out)
    out.lerp(skin,(1-T.MathUtils.smoothstep((p.y-at0)/skull.y,from,to))*.72)
  },.4)
  const tie=(x:number,y:number,z:number,r:number,skinned:number|Weights=bone.head,ry=r*.6)=>s.add(ball,{color:look.band??look.trim,skin:skinned,data:[.6,0],at:at.clone().multiply(place(x,y,z,r,ry,r))})

  switch (look.style) {
    case 'fade': {
      fade(.54,-.55,-.20,.50)
      shell((z,x)=>.56-.10*Math.max(0,-z)+.05*x,.115)
      // Short tight curls on top.
      for (let i=0;i<34;i++) {
        const phi=.60+.95*(i/34),theta=i*2.399,p=scalp(theta,phi,1.10)
        dot(p,.040+random()*.010,.032,.040)
      }
      break
    }
    case 'lob': {
      shell(line(.46,-.62),.080)
      for (let i=0;i<13;i++) {
        const theta=Math.PI*(.33+1.34*i/12),p=scalp(theta,0,1),out=i%2?.03:0
        lock([scalp(theta,1.0,1.06),scalp(theta,.42,1.15),v(p.x*1.17,-.085,p.z*1.15),v(p.x*1.13,-.215,p.z*1.10),v(p.x*(1.32+out),-.300-out,p.z*(1.24+out))],.076,.034,.08)
      }
      // Side parting: the fringe falls away from one point above the left eye.
      for (const [x1,x2,y] of [[.100,.158,.030],[.062,.112,.064],[.020,.058,.078],[-.030,-.012,.084],[-.075,-.082,.066],[-.112,-.146,.030]]) {
        lock([v(.045,.238,.060),brow((x1+.045)*.62,.178,1.15),brow(x1,.115,1.13),brow(x2,y,1.12)],.048,.022)
      }
      for (const side of [-1,1]) lock([brow(side*.110,.150,1.12),v(side*.202,.055,.105),v(side*.218,-.060,.100),v(side*.200,-.175,.098),v(side*.176,-.250,.112)],.044,.022)
      lock([v(.03,.235,.03),v(-.01,.300,.02),v(-.065,.305,.03)],.014,.010)
      break
    }
    case 'spikes': {
      shell(line(.66,-.62),.075)
      // [around, up, length, lean to the side]
      const crown:[number,number,number,number][]=[[0,1.30,.30,.10],[.75,1.02,.27,.16],[-.75,1.02,.29,-.06],[1.45,.80,.27,.10],[-1.45,.80,.28,-.10],[1.75,.42,.24,.05],[-1.75,.42,.25,-.05],
        [2.4,.86,.30,.06],[-2.4,.86,.30,-.04],[3.14,1.10,.32,.05],[3.14,.55,.27,0],[2.4,.28,.24,0],[-2.4,.28,.24,0],[3.14,.05,.22,0]]
      for (const [theta,phi,length,lean] of crown) {
        const from=scalp(theta,phi,.92),out=from.clone().normalize().add(v(lean+.10,.40,-.12)).normalize()
        const curl=v(Math.sin(theta)*.10+lean*.2,.09,-.05)
        lock([0,.4,.75,1].map(t=>from.clone().addScaledVector(out,length*t).addScaledVector(curl,t*t)),.076,.056)
      }
      for (const [x1,x2,y,w] of [[-.150,-.186,-.004,.036],[-.100,-.136,.034,.038],[-.052,-.040,.012,.040],[.004,.040,.058,.038],[.060,.098,.022,.040],[.112,.140,.058,.034],[.150,.186,.000,.036]]) {
        lock([brow(x1*.70,.196,1.04),brow(x1*.92,.150,1.17),brow(x1,.095,1.16),brow(x2,y,1.08)],w,.022)
      }
      break
    }
    case 'quiff': {
      fade(.56,-.60,-.30,.45)
      shell((z,x)=>.52+.10*x-.16*Math.max(0,-z),.105)
      // Long top combed up and over to one side.
      for (const [x,height,reach,w] of [[-.125,.265,.13,.056],[-.075,.310,.17,.064],[-.020,.330,.19,.068],[.035,.318,.19,.064],[.085,.280,.17,.054]]) {
        lock([brow(x,.140,1.06),v(x+.005,height-.055,.190),v(x+reach*.42,height,.125),v(x+reach*.86,height-.018,.045),v(x+reach*1.18,height-.075,-.015)],w,.036)
      }
      for (const [x,z] of [[-.10,.03],[-.03,.04],[.05,.02],[-.07,-.07],[.02,-.08],[.10,-.05]]) {
        lock([v(x,.200,z),v(x+.050,.285,z-.02),v(x+.130,.290,z-.07),v(x+.190,.225,z-.12)],.062,.032)
      }
      lock([brow(.090,.165,1.10),brow(.128,.150,1.20),brow(.150,.100,1.18)],.024,.014)
      break
    }
    case 'waves': {
      shell(line(.50,-.66),.100)
      for (let i=0;i<17;i++) {
        const theta=Math.PI*(.26+1.48*i/16),p=scalp(theta,0,1),swing=i%2?1:-1,long=.50+random()*.09-(Math.abs(i-8)>6?.05:0)
        const points=[scalp(theta,.95,1.08)]
        for (let k=0;k<6;k++) {
          const t=k/5,wide=1.14+.42*Math.sin(Math.min(1,t*1.25)*Math.PI*.62)+(k%2?swing*.10:-swing*.06)
          points.push(v(p.x*wide,.09-t*long,p.z*(1.12+.16*Math.sin(t*2.4))-.02+(k%2?.018:-.018)*swing))
        }
        s.add(strand(points,.082,.046,.12,13),{color,at,skin:flow,data:[.7,0]})
      }
      // Loose waves in front of the ears.
      for (const side of [-1,1]) lock([brow(side*.085,.196,1.10),v(side*.182,.120,.128),v(side*.236,.010,.098),v(side*.222,-.105,.112),v(side*.262,-.215,.090),v(side*.236,-.330,.104)],.052,.030,.05,flow)
      for (const side of [-1,1]) lock([brow(side*.012,.206,1.05),brow(side*.080,.168,1.11),brow(side*.146,.100,1.12),brow(side*.176,.030,1.12)],.036,.018)
      break
    }
    case 'bob': {
      shell(line(.46,-.60),.085)
      for (let i=0;i<15;i++) {
        const theta=Math.PI*(.32+1.36*i/14),p=scalp(theta,0,1)
        lock([scalp(theta,.95,1.07),scalp(theta,.40,1.14),v(p.x*1.17,-.080,p.z*1.15),v(p.x*1.19,-.165,p.z*1.17),v(p.x*1.10,-.248,p.z*1.09)],.070,.030,.42)
      }
      for (let i=0;i<8;i++) {
        const x=-.146+i*.0417
        lock([brow(x*.55,.210,1.06),brow(x*.92,.145,1.14),brow(x*1.02,.092,1.13),brow(x*1.05,.052+Math.abs(x)*.05,1.10)],.034,.017,.55)
      }
      for (const side of [-1,1]) lock([brow(side*.120,.140,1.12),v(side*.208,.050,.108),v(side*.226,-.070,.106),v(side*.220,-.160,.104),v(side*.198,-.232,.110)],.046,.022,.35)
      break
    }
    case 'curls': {
      shell(line(.44,-.66),.150)
      for (let i=0;i<50;i++) {
        const phi=-.30+1.86*(i/50),theta=i*2.399,front=Math.cos(theta)
        if (front>.55 && phi<.52) continue
        const middle=scalp(theta,phi,1.24),out=middle.clone().normalize()
        const a=v(-out.z,.2,out.x).normalize(),b=out.clone().cross(a).normalize(),r=.050+random()*.016,turn=random()*6
        const points=[0,1,2,3,4].map(k=>{
          const angle=turn+k*1.25,size=r*(1-k*.13)
          return middle.clone().addScaledVector(a,Math.cos(angle)*size).addScaledVector(b,Math.sin(angle)*size).addScaledVector(out,k*.009)
        })
        lock(points,.042,.040,.35)
      }
      for (const [x,y] of [[-.145,.090],[-.095,.128],[-.035,.142],[.030,.136],[.090,.126],[.145,.086]]) {
        const c=brow(x,y,1.12)
        lock([0,1,2,3,4].map(k=>c.clone().add(v(Math.cos(k*1.2+x*9)*.034,Math.sin(k*1.2+x*9)*.032,k*.004))),.033,.028,.4)
      }
      break
    }
    case 'braids': {
      shell((z,x)=>line(.62,-.72)(z)-.42*T.MathUtils.smoothstep(x,.30,.95)*Number(z>-.1),.060)
      for (const side of [-1,1]) {
        // Combed flat from a centre parting.
        lock([v(side*.006,.244,.055),brow(side*.050,.200,1.09),brow(side*.118,.130,1.11),brow(side*.166,.050,1.12),v(side*.214,-.050,.040)],.050,.018,.25)
        lock([v(side*.006,.250,.000),v(side*.080,.226,.085),v(side*.168,.130,.085),v(side*.216,.010,.030),v(side*.212,-.080,-.005)],.058,.020,.3)
        lock([v(side*.006,.250,-.06),v(side*.105,.215,-.010),v(side*.196,.100,-.015),v(side*.220,-.030,-.030),v(side*.205,-.110,-.020)],.060,.022,.3)
        const braid=(t:number)=>v(side*(.206+.052*Math.sin(t*2.2)),-.095-t*.335,.010+.120*Math.sin(t*1.9))
        for (let i=0;i<8;i++) {
          const p=braid(i/7),across=i%2?.017:-.017,r=.050-.012*(i/7)
          s.add(ball,{color,skin:flow,data:[.7,0],at:at.clone().multiply(place(p.x+across,p.y,p.z,r*.86,r*1.10,r*.90,0,0,(i%2?1:-1)*.62))})
        }
        const end=braid(1.04)
        tie(end.x,end.y-.020,end.z,.030,flow,.022)
        lock([end.clone().add(v(0,-.030,0)),end.clone().add(v(side*.010,-.075,.010)),end.clone().add(v(side*.004,-.125,.020))],.036,.030,0,flow)
      }
      break
    }
    case 'bucket': {
      shell(line(.40,-.44),.045)
      for (let i=0;i<9;i++) {
        const theta=Math.PI*(.40+1.20*i/8),p=scalp(theta,0,1)
        lock([v(p.x*1.05,.06,p.z*1.05),v(p.x*1.15,-.045,p.z*1.13),v(p.x*1.22,-.135-(i%2)*.028,p.z*1.18)],.058,.026)
      }
      for (const [x1,x2,y] of [[-.140,-.182,-.010],[-.090,-.112,.036],[-.040,-.020,.020],[.015,.044,.046],[.070,.094,.024],[.128,.172,-.004]]) lock([brow(x1*.8,.165,1.03),brow(x1,.105,1.11),brow(x2,y,1.08)],.040,.020)
      break
    }
    case 'dreads': {
      fade(.52,-.58,-.25,.42)
      const knot=v(0,.262,-.040)
      for (let i=0;i<11;i++) {
        const theta=i*Math.PI*2/11,from=scalp(theta,.52,1.03)
        lock([from,scalp(theta,.92,1.12),knot.clone().add(v(from.x*.16,-.012,from.z*.16))],.038,.026,.7)
      }
      s.add(ball,{color:0x2f7f9b,skin:bone.head,data:[.6,0],at:at.clone().multiply(place(knot.x,knot.y+.012,knot.z,.060,.026,.060))})
      for (let i=0;i<13;i++) {
        const theta=i*2.399,lift=.18+.76*((i*5)%13)/12,out=v(Math.sin(theta)*Math.cos(lift*1.45),Math.sin(lift*1.45),Math.cos(theta)*Math.cos(lift*1.45))
        const root=knot.clone().add(v(out.x*.024,.026,out.z*.024)),length=.190+random()*.050
        lock([root,root.clone().addScaledVector(out,length*.45).add(v(0,.030,0)),root.clone().addScaledVector(out,length*.82).add(v(0,.022,0)),root.clone().addScaledVector(out,length).add(v(out.x*.012,-.012,out.z*.012))],.025,.025,.72)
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
  if (has('headband')) hoop(.120,.222,.232,.030,-.42,look.band??look.trim)
  if (has('visor')) {
    hoop(.112,.232,.240,.036,-.10,0xf5f3ec)
    // Curved peak.
    const peak=bend(new T.SphereGeometry(1,28,12,0,Math.PI),p=>{
      const reach=Math.max(0,p.z)
      p.set(p.x*.205,p.y*.013+.030*(1-p.x*p.x)-.075*reach,.120+reach*.250)
    })
    s.add(peak,{color:0xf5f3ec,skin,data:[.8,0],at:local(0,.092,0)})
  }
  if (has('glasses')) {
    const rim=0x1f2230,x=Math.sin(eyeAngle)*skull.x,z=Math.cos(eyeAngle)*skull.z+.016
    for (const side of [-1,1]) {
      s.add(new T.TorusGeometry(.063,.0085,8,32),{color:rim,skin,at:local(side*(x+.002),-.004,z,1,1,1,0,side*eyeAngle*.72)})
      s.add(tube([v(side*(x+.060),.006,z-.034),v(side*.214,.004,.080),v(side*.222,-.002,-.010)],.0080,6),{color:rim,skin,at})
    }
    s.add(tube([v(-.023,.004,z+.024),v(0,.014,z+.030),v(.023,.004,z+.024)],.0080,6),{color:rim,skin,at})
  }
  if (look.style==='bucket') {
    const cloth=new T.Color(0x2c3658),fold=new T.Color(0x222a47)
    const hat=at.clone().multiply(place(0,.052,-.012,1,1,1,-.17,0,.03))
    const profile=[[.226,.040],[.236,.064],[.240,.120],[.232,.190],[.206,.246],[.150,.274],[.0005,.282]].map(([r,y])=>new T.Vector2(r,y))
    const wall=(p:T.Vector3,out:T.Color)=>{ out.copy(cloth);if (Math.abs(p.y-at.elements[13]-.105)<.014) out.copy(fold) }
    s.add(new T.LatheGeometry(profile,36),{color:wall,skin,data:[.9,0],at:hat})
    const brim=[[.226,.064],[.284,.040],[.344,-.010],[.346,-.022],[.282,.022],[.224,.046]].map(([r,y])=>new T.Vector2(r,y)).reverse()
    s.add(new T.LatheGeometry(brim,36),{color:cloth,skin,data:[.9,0],at:hat})
  }
}

/** Palm, four jointed fingers and a thumb. Fingers hang along -Y, the palm faces the body, the thumb points to +Z. */
function addHand(s:Sculpt,side:number,x:number,wrist:number,fore:number,shape:Hand,look:CharacterLook) {
  const keeper=look.keeper,k=keeper?1.62:1.46,glove=look.glove??0xe9eef2
  const tone=keeper?glove:look.skin,dark=keeper?look.accent??0x2f3038:look.skin
  const at=place(x,wrist,.004,k)
  // Local x points to the palm side.
  const palm=-side,skin=fore
  s.add(ball,{color:tone,skin,data:[.8,0],at:at.clone().multiply(place(0,-.040,0,.032,.049,.044))})
  const curled=shape==='fist'||shape==='thumb'
  for (let i=0;i<4;i++) {
    const spread=shape==='open'?1.35:1,z=(.030-i*.0205),length=[.052,.060,.055,.043][i]
    const fan=(1.2-i)*(shape==='open'?.013:.002)
    const points=curled
      ?[v(-palm*.006,-.066,z),v(palm*.006,-.096,z),v(palm*.034,-.090,z),v(palm*.036,-.062,z)]
      :[v(0,-.064,z),v(palm*.004,-.068-length*.5,z*spread+fan),v(palm*(shape==='open'?.006:.020),-.068-length,z*spread+fan*1.8)]
    s.add(tube(points,curled?[.0140,.0152,.0145,.0120]:[.0142,.0145,.0128],7),{color:keeper&&i%2===1?dark:tone,skin,at,data:[.6,0]})
  }
  const thumb=shape==='thumb'?[v(palm*.006,-.030,.030),v(palm*.012,-.046,.062),v(palm*.010,-.044,.104)]
    :shape==='fist'?[v(palm*.010,-.026,.032),v(palm*.032,-.056,.040),v(palm*.044,-.078,.016)]
    :shape==='open'?[v(palm*.004,-.018,.028),v(palm*.010,-.040,.062),v(palm*.010,-.056,.090)]
    :[v(palm*.006,-.018,.030),v(palm*.016,-.046,.052),v(palm*.022,-.076,.054)]
  s.add(tube(thumb,[.0185,.0180,.0152],7),{color:tone,skin,at,data:[.6,0]})
  if (keeper) s.add(loft([{y:.004,rx:.032,rz:.036},{y:.010,rx:.037,rz:.041},{y:.046,rx:.040,rz:.044},{y:.050,rx:.034,rz:.038}],14),{color:dark,skin,at:place(x,wrist-.012,.002),data:[.7,0]})
}

/** Low football boot with studs, laces and two side stripes. */
function addBoot(s:Sculpt,look:CharacterLook,x:number,y:number,foot:number) {
  const last=(grow:number,floor:number,ceiling:number)=>bend(new T.SphereGeometry(1,22,14),p=>{
    const wideness=.064*(1-.20*T.MathUtils.smoothstep(-p.z,0,1)+.05*T.MathUtils.smoothstep(p.z,.1,.6))
    const tall=.122*(1-.48*T.MathUtils.smoothstep(p.z,-.25,.85))
    p.set(p.x*wideness*grow,T.MathUtils.clamp(-.026+p.y*tall,floor,ceiling),.056+p.z*.152*grow)
  })
  const mark=look.shoeMark??0xfff8ea,at=place(x,y,0,1.26,1,1.15),on=(...a:Parameters<typeof place>)=>at.clone().multiply(place(...a))
  s.add(last(1,-.054,.072),{at,skin:foot,group:surface.boots,data:[.9,0]})
  s.add(last(1.07,-.082,-.044),{at,skin:foot,color:0xfff6e4,data:[.9,0]})
  s.add(new T.TorusGeometry(.046,.013,8,20),{at:on(0,.044,-.010,1,1.10,1,Math.PI/2-.12),skin:foot,color:mark,data:[.5,0]})
  s.add(ball,{at:on(0,.030,.062,.026,.014,.050,.44),skin:foot,color:mark})
  for (let i=0;i<4;i++) s.add(small,{color:0xfffdf6,skin:foot,at:on(0,.050-i*.0135,.044+i*.024,.031,.0060,.0065,.44)})
  for (const side of [-1,1]) for (const z of [.018,.052]) {
    s.add(tube([v(side*.060,-.050,z+.026),v(side*.0655,-.022,z+.012),v(side*.056,.012,z)],.0075,5,.6),{color:mark,skin:foot,at})
  }
  for (const [sx,sz] of [[-.036,-.060],[.036,-.060],[-.044,.070],[.044,.070],[-.036,.130],[.036,.130],[0,.178]]) {
    s.add(new T.CylinderGeometry(.014,.010,.026,7),{color:0x2a2c34,skin:foot,at:on(sx,sole.y+.013,sz)})
  }
}

export function buildCharacter(look:CharacterLook) {
  const s=new Sculpt()
  const {hips,chest,neck}=joints
  const lift=place(0,hips,0),chestY=hips+chest
  const has=(extra:Extra)=>look.extras.includes(extra)
  const shade=(hex:number,k:number)=>new T.Color(hex).multiplyScalar(k)
  const wide=.10+look.build*.97,limb=(.40+look.build*.60)*1.20
  const fit=(rings:Ring[],k:number)=>rings.map(ring=>({...ring,rx:ring.rx*k,rz:ring.rz*k}))
  const flesh=new T.Color(look.skin)

  // Football shirt: square shoulders, a light waist and a loose hem.
  const spine:Weights=p=>[bone.hips,bone.chest,T.MathUtils.smoothstep(p.y,hips+.00,hips+.22)]
  s.add(loft(fit([
    {y:-.196,rx:.200,rz:.160},{y:-.192,rx:.252,rz:.206},{y:-.11,rx:.236,rz:.186},{y:.00,rx:.206,rz:.160,z:.004},{y:.10,rx:.179,rz:.134,z:.006},
    {y:.20,rx:.182,rz:.134,z:.008},{y:.30,rx:.190,rz:.132,z:.006},{y:.365,rx:.188,rz:.122,z:.002},{y:.415,rx:.168,rz:.106},{y:.448,rx:.132,rz:.090},
    {y:.472,rx:.092,rz:.076},{y:.484,rx:.066,rz:.064},
  ],wide),30),{at:lift,skin:spine,group:surface.cloth,data:[1,0],uv:[0,.25,1,1]})
  s.add(new T.TorusGeometry(1,.15,8,26),{color:look.keeper?look.accent??look.trim:look.trim===0xf8c63c?cream:look.trim,skin:bone.chest,data:[.5,0],at:place(0,hips+.478,.004,.072*wide,.070,.070,Math.PI/2+.10)})
  if (has('collar')) {
    for (const side of [-1,1]) s.add(tube([v(side*.010,hips+.415,.118),v(side*.054,hips+.462,.098),v(side*.082,hips+.494,.030),v(side*.062,hips+.500,-.040)],[.012,.034,.030,.020],8,.36),{color:cream,skin:bone.chest,data:[.7,0]})
    // Shirt tail below the vest.
    s.add(loft(fit([{y:-.234,rx:.200,rz:.160},{y:-.230,rx:.244,rz:.198},{y:-.16,rx:.232,rz:.182}],wide),26),{color:cream,at:lift,skin:bone.hips,data:[.8,0]})
  }
  s.add(loft([{y:.42,rx:.056,rz:.056},{y:.50,rx:.050,rz:.052,z:.003},{y:.60,rx:.052,rz:.054,z:.004}],16),
    {color:flesh.clone().multiply(new T.Color(0xe2a596)),at:lift,skin:p=>[bone.chest,bone.head,T.MathUtils.smoothstep(p.y,hips+.47,hips+.55)]})

  s.add(loft(fit([{y:-.165,rx:.140,rz:.118},{y:-.09,rx:.172,rz:.134},{y:.02,rx:.160,rz:.120}],wide),22),{color:look.shorts,at:lift,skin:bone.hips,data:[1,0]})
  if (has('sash')) {
    // Tracksuit top knotted round the waist.
    const cloth=0xf8f1df,fold=0xdccfb0,y=hips-.128
    s.add(bend(new T.TorusGeometry(1,.16,10,34).rotateX(Math.PI/2),p=>p.set(p.x*.226*wide,p.y*.25,p.z*.186*wide)),{color:cloth,skin:bone.hips,data:[.8,0],at:place(0,y,.002,1,1,1,.05)})
    s.add(ball,{color:fold,skin:bone.hips,data:[.8,0],at:place(.03,y,.210*wide,.036,.034,.028)})
    for (const side of [-1,1]) s.add(strand([v(.03,y-hips,.214*wide),v(.03+side*.045,y-hips-.075,.230*wide),v(.03+side*.066,y-hips-.185,.216*wide)],.034,.012,.6),{color:cloth,at:lift,skin:bone.hips,data:[.8,0]})
  }

  for (const side of [-1,1]) {
    const [leg,shin,foot,arm,fore]=side<0
      ?[bone.legL,bone.shinL,bone.footL,bone.armL,bone.foreL]
      :[bone.legR,bone.shinR,bone.footR,bone.armR,bone.foreR]
    const x=side*joints.legX,hipY=hips+joints.legY,kneeY=hipY+joints.knee,ankleY=kneeY+joints.ankle
    const at=place(x,0,0)
    const thighBlend:Weights=p=>[bone.hips,leg,T.MathUtils.smoothstep(-p.y,-hipY-.03,-hipY+.12)]
    const cloth=new T.Color(look.shorts),fold=shade(look.shorts,.78),stripe=new T.Color(look.stripe??look.shorts)
    s.add(loft(fit([
      {y:hipY+.02,rx:.052,rz:.074},{y:hipY-.05,rx:.064,rz:.090},{y:hipY-.13,rx:.080,rz:.106},{y:hipY-.18,rx:.097,rz:.122},
      {y:hipY-.27,rx:.105,rz:.127},{y:hipY-.314,rx:.108,rz:.130},{y:hipY-.318,rx:.084,rz:.102},
    ],limb),24),{at,skin:thighBlend,data:[1,0],color:(p,out)=>{
      out.copy(cloth).lerp(fold,T.MathUtils.smoothstep(-(p.x-x)*side,.02,.09)*.8)
      if (look.stripe!==undefined && (p.x-x)*side>.045 && Math.abs(p.z)<.036) out.copy(stripe)
    }})
    s.add(loft(fit([{y:hipY-.306,rx:.1115,rz:.1335},{y:hipY-.284,rx:.1100,rz:.1320}],limb),24),{at,skin:leg,color:fold})
    const legBlend:Weights=p=>[leg,shin,T.MathUtils.smoothstep(-p.y,-kneeY-.06,-kneeY+.06)]
    const kneeTone=flesh.clone().multiply(new T.Color(0xf6cabc))
    s.add(loft(fit([
      {y:hipY-.16,rx:.070,rz:.078},{y:hipY-.28,rx:.065,rz:.072},{y:kneeY+.06,rx:.056,rz:.061},{y:kneeY+.01,rx:.057,rz:.065,z:.005},
      {y:kneeY-.05,rx:.052,rz:.058,z:.002},{y:kneeY-.13,rx:.056,rz:.064,z:-.009},{y:kneeY-.24,rx:.049,rz:.055,z:-.007},{y:ankleY+.09,rx:.040,rz:.044,z:-.003},{y:ankleY+.02,rx:.038,rz:.042},
    ],limb),16),{at,skin:legBlend,data:[.9,0],color:(p,out)=>{ out.lerpColors(flesh,kneeTone,Math.exp(-((p.y-kneeY+.01)**2)*700)*Number(p.z>0)) }})
    if (has('kneepads')) {
      const padBlend=legBlend
      s.add(loft(fit([{y:kneeY-.086,rx:.058,rz:.066},{y:kneeY-.080,rx:.067,rz:.076},{y:kneeY-.050,rx:.068,rz:.078},{y:kneeY-.020,rx:.069,rz:.080},{y:kneeY+.010,rx:.070,rz:.082},{y:kneeY+.040,rx:.070,rz:.081},{y:kneeY+.080,rx:.070,rz:.080},{y:kneeY+.086,rx:.060,rz:.068}],limb),18),{at,skin:padBlend,data:[.9,0],color:0x33343c})
      s.add(ball,{at:place(x,kneeY+.012,.056*limb,.046*limb,.056,.042),skin:padBlend,data:[.5,0],color:0x4a4c56})
    }
    // Football sock with two bands under the turn-over.
    const {rise}=look.sock,top=ankleY+rise*.88,sockTone=new T.Color(look.sock.color),bandTone=new T.Color(look.sock.band)
    const calf=(y:number)=>T.MathUtils.lerp(.043,.060,T.MathUtils.smoothstep(y,ankleY+.05,ankleY+.27))
    const sock:Ring[]=[{y:ankleY-.01,rx:.044,rz:.050},{y:ankleY+.045,rx:.043,rz:.048}]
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
    addBoot(s,look,x,ankleY,foot)

    const ax=side*joints.armX,shoulderY=chestY+joints.armY,elbowY=shoulderY+joints.elbow,wristY=elbowY+joints.wrist
    const armAt=place(ax,0,0)
    const armBlend:Weights=p=>[arm,fore,T.MathUtils.smoothstep(-p.y,-elbowY-.05,-elbowY+.05)]
    const shoulderBlend:Weights=p=>p.y>elbowY+.05?[bone.chest,arm,T.MathUtils.clamp(.50+T.MathUtils.smoothstep(-p.y,-shoulderY-.04,-shoulderY+.07)*.5,0,1)]:armBlend(p)
    s.add(loft(fit(look.keeper?[
      {y:wristY+.020,rx:.036,rz:.039},{y:elbowY-.10,rx:.046,rz:.049},{y:elbowY-.02,rx:.050,rz:.053},{y:elbowY+.05,rx:.052,rz:.056},{y:shoulderY-.12,rx:.058,rz:.063},
      {y:shoulderY-.03,rx:.062,rz:.071},{y:shoulderY+.030,rx:.056,rz:.068,x:-side*.010},{y:shoulderY+.066,rx:.028,rz:.044,x:-side*.030},
    ]:[
      {y:shoulderY-.196,rx:.056,rz:.060},{y:shoulderY-.193,rx:.077,rz:.083},{y:shoulderY-.11,rx:.070,rz:.077},
      {y:shoulderY-.03,rx:.063,rz:.072},{y:shoulderY+.030,rx:.056,rz:.068,x:-side*.010},{y:shoulderY+.066,rx:.028,rz:.044,x:-side*.030},
    ],limb),20),{at:armAt,skin:shoulderBlend,group:surface.cloth,data:[1,0],uv:[.02,.01,.48,.24]})
    if (look.keeper) s.add(ball,{color:0x2c2e38,skin:armBlend,data:[.5,0],at:place(ax+side*.012,elbowY-.005,-.022,.043*limb,.066,.042*limb)})
    else s.add(loft(fit([
      {y:shoulderY-.12,rx:.046,rz:.050},{y:elbowY+.05,rx:.043,rz:.047},{y:elbowY,rx:.041,rz:.045},{y:elbowY-.05,rx:.043,rz:.046},
      {y:elbowY-.13,rx:.038,rz:.041},{y:wristY+.020,rx:.030,rz:.033},{y:wristY-.010,rx:.029,rz:.033},
    ],limb),14),{color:look.skin,at:armAt,skin:armBlend,data:[.9,0]})
    addHand(s,side,ax,wristY,fore,look.hands?.[side<0?0:1]??'relaxed',look)
    if (has('wristband') && !look.keeper && (look.hands?.[1]!=='fist'||side>0)) {
      s.add(loft(fit([{y:wristY+.016,rx:.032,rz:.036},{y:wristY+.020,rx:.037,rz:.041},{y:wristY+.062,rx:.040,rz:.043},{y:wristY+.066,rx:.034,rz:.037}],limb),16),{color:look.band??0x24465c,at:armAt,skin:fore,data:[.7,0]})
    }
  }

  const headAt=place(0,chestY+neck+headLift,.012,headSize)
  addFace(s,look,headAt)
  addHair(s,look,headAt)
  addExtras(s,look,headAt)
  if (look.referee) {
    s.add(tube([v(-.06,hips+.46,.066),v(-.040,hips+.35,.140),v(0,hips+.26,.146),v(.040,hips+.35,.140),v(.06,hips+.46,.066)],.006,5),{color:ink,skin:bone.chest})
    s.add(small,{color:0xe0b84f,skin:bone.chest,at:place(0,hips+.24,.150,.030,.020,.018)})
  }
  return s.build(true)
}
