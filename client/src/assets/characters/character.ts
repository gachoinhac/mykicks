import * as T from 'three'
import {loft,place,Sculpt,seeded,tube,v,type Ring,type Weights} from '../../game/sculpt'
import type {Mood} from './faces'
import type {Extra,Hair} from './roster'

/** Bone order of the player skeleton. Left is -X, and every model faces +Z. */
export const bone={hips:0,chest:1,head:2,tail:3,
  legL:4,shinL:5,footL:6,armL:7,foreL:8,
  legR:9,shinR:10,footR:11,armR:12,foreR:13} as const
/** Joint positions in metres. Leg and arm values are relative to their parent bone. */
export const joints={
  hips:1.045,chest:.13,neck:.375,tailY:.30,tailZ:-.170,
  legX:.088,legY:-.035,knee:-.465,ankle:-.440,
  armX:.176,armY:.292,elbow:-.245,
}
export const sole={y:-.096,heel:-.115,toe:.245}
/** Material groups of the character mesh. */
export const surface={body:0,cloth:1,boots:2,face:3} as const

export interface CharacterLook {
  skin:number
  hair:number
  iris:number
  mood:Mood
  lashes?:boolean
  style:Hair
  shorts:number
  trim:number
  seed:number
  height:number
  build:number
  extras:readonly Extra[]
  keeper:boolean
  referee:boolean
}

const cream=0xfff5df,ink=0x20242c
const ball=new T.SphereGeometry(1,12,9)
const small=new T.SphereGeometry(1,8,6)
/** Skull half sizes, and how far its centre sits above the neck joint. */
const skull={x:.212,y:.226,z:.208},headLift=.222

function bend(geometry:T.BufferGeometry,move:(p:T.Vector3)=>void) {
  const position=geometry.getAttribute('position'),p=new T.Vector3()
  for (let i=0;i<position.count;i++) {
    move(p.fromBufferAttribute(position,i))
    position.setXYZ(i,p.x,p.y,p.z)
  }
  geometry.computeVertexNormals()
  return geometry
}

/** Round cranium, full cheeks and a small chin. The texture seam sits at the back. */
function skullShape(p:T.Vector3) {
  const low=Math.max(0,-p.y)
  p.x*=(1-.46*low**2.6)*(1+.045*Math.exp(-((p.y+.30)**2)*12))
  p.z*=p.z>0?1-.08*low+.05*low*low:1-.34*low
  return p.set(p.x*skull.x,p.y*skull.y,p.z*skull.z)
}
const headGeometry=bend(new T.SphereGeometry(1,30,22).rotateY(-Math.PI/2),skullShape)

function addFace(s:Sculpt,look:CharacterLook,at:T.Matrix4) {
  const skin=new T.Color(look.skin),warm=skin.clone().lerp(new T.Color(0xe26a55),.30)
  s.add(headGeometry,{skin:bone.head,data:[1,0],at,group:surface.face})
  const part=(color:T.ColorRepresentation,x:number,y:number,z:number,rx:number,ry:number,rz:number,roll=0,line=0)=>
    s.add(ball,{color,skin:bone.head,data:[line,0],at:at.clone().multiply(place(x,y,z,rx,ry,rz,0,0,roll))})
  part(skin,0,-.052,.200,.013,.013,.016)
  for (const side of [-1,1]) {
    part(skin,side*.203,-.030,-.012,.024,.046,.030,side*.18,1)
    part(warm,side*.213,-.030,-.002,.013,.026,.020,side*.18)
  }
}

/** One thick lock with its own ink line, so hair reads as a few bold brush shapes. */
function hairBrush(s:Sculpt,look:CharacterLook,at:T.Matrix4) {
  const base=new T.Color(look.hair),light=base.clone().lerp(new T.Color(0x8fa6d8),.10).multiplyScalar(1.12),deep=base.clone().multiplyScalar(.66)
  const at0=at.elements[13]
  const color=(p:T.Vector3,out:T.Color)=>{ out.lerpColors(deep,light,T.MathUtils.smoothstep(p.y,at0-.12,at0+.27)) }
  return {
    color,
    lock(points:T.Vector3[],r:number,flat=.55,skin:number=bone.head,line=.8) {
      const n=points.length-1
      s.add(tube(points,points.map((_,i)=>i===n?.004:r*[.72,1,.86,.60][Math.min(3,Math.round(i/n*3))]),7,flat),{color,at,skin,data:[line,0]})
    },
    /** Shell over the scalp. `edge` gives the lowest covered height for a direction around the head. */
    shell(edge:(front:number,x:number)=>number,thick:number,skin:number=bone.head) {
      const geometry=new T.SphereGeometry(1,28,18)
      s.add(bend(geometry,p=>{
        const front=p.z,line=edge(front,Math.abs(p.x)),cover=T.MathUtils.smoothstep(p.y,line-.07,line+.07)
        const grow=T.MathUtils.lerp(.84,1+thick,cover)
        skullShape(p).multiplyScalar(grow)
      }),{color,at,skin,data:[.8,0]})
    },
    ball(x:number,y:number,z:number,r:number,ry=r,rz=r,skin:number=bone.head) {
      s.add(ball,{color,skin,data:[.7,0],at:at.clone().multiply(place(x,y,z,r,ry,rz))})
    },
  }
}
const scalp=(theta:number,phi:number,r=1)=>v(Math.sin(theta)*Math.cos(phi)*skull.x*r,Math.sin(phi)*skull.y*r,Math.cos(theta)*Math.cos(phi)*skull.z*r)
/** Hairline: high over the forehead, dropping past the ears to the nape. */
const line=(front:number,nape:number)=>(z:number)=>T.MathUtils.lerp(nape,front,T.MathUtils.smoothstep(z,-.15,.50))

function addHair(s:Sculpt,look:CharacterLook,at:T.Matrix4) {
  const random=seeded(look.seed*97+31),hair=hairBrush(s,look,at)
  const along=(from:T.Vector3,out:T.Vector3,length:number,curl:T.Vector3)=>[0,.36,.72,1].map(t=>from.clone().addScaledVector(out,length*t).addScaledVector(curl,length*t*t))
  /** Fringe locks hanging over the forehead: [x at the root, sideways lean, length, width]. */
  const fringe=(locks:[number,number,number,number][],y=.178)=>{
    for (const [x,lean,length,r] of locks) {
      const root=v(x,y-Math.abs(x)*.42,Math.sqrt(Math.max(.01,1-(x/skull.x)**2))*.150)
      hair.lock(along(root,v(lean,-.42,.74).normalize(),length,v(lean*.35,-.62,-.42)),r,.5)
    }
  }
  const tie=(x:number,y:number,z:number,r:number,skin:number=bone.head)=>s.add(ball,{color:look.trim,skin,data:[.7,0],at:at.clone().multiply(place(x,y,z,r,r*.62,r))})
  switch (look.style) {
    case 'spikes': {
      hair.shell(line(.46,-.34),.06)
      const crown:[number,number,number][]=[[0,1.05,.27],[1.0,.95,.25],[-1.0,.95,.26],[2.1,.85,.25],[-2.1,.85,.24],[3.14,.70,.26],[1.45,.40,.21],[-1.45,.40,.22],[2.5,.20,.21],[-2.5,.20,.21]]
      for (const [theta,phi,length] of crown) {
        const from=scalp(theta,phi,.86),out=from.clone().normalize().add(v(.12,.70,-.20)).normalize()
        hair.lock(along(from,out,length,v(Math.sin(theta)*.30,.06,-.22)),.070,.80)
      }
      fringe([[-.105,-.5,.125,.050],[-.035,.35,.140,.054],[.045,.55,.125,.050],[.115,.7,.105,.044]])
      break
    }
    case 'curls': {
      hair.shell(line(.40,-.42),.10)
      for (let i=0;i<44;i++) {
        const phi=-.22+1.70*(i/44),theta=i*2.399
        if (Math.cos(theta)>.30 && phi<.50) continue
        const p=scalp(theta,phi,1.18),r=.062+random()*.024
        hair.ball(p.x,p.y+.014,p.z,r)
      }
      for (const [x,y] of [[-.10,.150],[-.03,.168],[.05,.160],[.115,.135]]) hair.ball(x,y,.182,.044)
      break
    }
    case 'ponytail': {
      hair.shell(line(.42,-.28),.055)
      fringe([[-.12,-.75,.150,.046],[-.055,-.30,.120,.050],[.02,.55,.150,.054],[.10,.85,.155,.046]])
      for (const side of [-1,1]) hair.lock([v(side*.172,.060,.110),v(side*.206,-.030,.118),v(side*.196,-.130,.112),v(side*.168,-.205,.108)],.030,.6)
      const y=joints.tailY-headLift,z=joints.tailZ
      tie(0,y+.006,z-.020,.052)
      hair.lock([v(0,y,z-.010),v(0,y+.090,z-.120),v(.01,y-.040,z-.245),v(.02,y-.230,z-.275),v(0,y-.400,z-.190)],.108,.78,bone.tail)
      hair.lock([v(0,y,z-.010),v(-.05,y+.050,z-.110),v(-.075,y-.080,z-.200),v(-.05,y-.250,z-.200)],.062,.7,bone.tail)
      break
    }
    case 'quiff': {
      hair.shell((z,x)=>line(.46,-.20)(z)+.14*x,.045)
      const sweep:[number,number,number][]=[[-.115,.235,.070],[-.055,.265,.078],[.005,.265,.080],[.065,.225,.070]]
      for (const [x,length,r] of sweep) hair.lock(along(v(x,.150,.128),v(.34,.80,.42).normalize(),length,v(.72,-.42,-.55)),r,.6)
      for (const [x,z] of [[-.09,.02],[.0,.03],[.09,.0],[-.06,-.08],[.05,-.09]]) hair.lock(along(v(x,.185,z),v(.45,.55,-.55).normalize(),.17,v(.35,-.55,-.45)),.068,.6)
      break
    }
    case 'bob': {
      hair.shell(line(.44,-.62),.085)
      for (let i=0;i<9;i++) {
        const theta=Math.PI*(.38+1.24*i/8),p=scalp(theta,.05,1.07)
        hair.lock([v(p.x,.02,p.z),v(p.x*1.07,-.10,p.z*1.07),v(p.x*1.04,-.21,p.z*1.03),v(p.x*.80,-.275,p.z*.82)],.074,.55)
      }
      for (const side of [-1,1]) hair.lock([v(side*.165,.075,.115),v(side*.205,-.030,.128),v(side*.200,-.140,.125),v(side*.150,-.225,.130)],.046,.6)
      fringe([[-.125,-.25,.125,.050],[-.070,-.12,.138,.052],[-.012,.0,.142,.052],[.048,.12,.138,.052],[.108,.25,.125,.050]])
      break
    }
    case 'long': {
      hair.shell(line(.42,-.66),.080)
      for (let i=0;i<6;i++) {
        const t=i/5-.5,x=t*.38,z=-.165-.055*(1-4*t*t)
        hair.lock([v(x*.92,.06,z+.02),v(x*1.12,-.14,z-.035),v(x*1.26,-.38,z-.050),v(x*1.10+(random()-.5)*.05,-.62+Math.abs(t)*.12,z+.015)],.088,.6,bone.tail)
      }
      for (const side of [-1,1]) hair.lock([v(side*.160,.090,.112),v(side*.212,-.050,.105),v(side*.218,-.210,.070),v(side*.180,-.380,.080)],.048,.6)
      fringe([[-.04,-.95,.200,.052],[.03,.95,.200,.052],[-.10,-.8,.140,.040],[.10,.8,.140,.040]],.196)
      break
    }
    case 'crop': {
      hair.shell((z,x)=>line(.50,-.12)(z)+.10*x,.030)
      for (let row=0;row<3;row++) for (let i=0;i<4;i++) {
        hair.lock(along(v(-.105+i*.070,.192-Math.abs(i-1.5)*.020,.125-row*.085),v(0,.72,.60).normalize(),.085,v(.1,-.3,.5)),.052,.8)
      }
      break
    }
    case 'braids': {
      hair.shell(line(.44,-.36),.060)
      fringe([[-.115,-.55,.130,.048],[-.050,-.20,.125,.052],[.020,.25,.130,.052],[.090,.60,.135,.048]])
      for (const side of [-1,1]) {
        for (let i=0;i<5;i++) hair.ball(side*(.205+i*.012),-.060-i*.074,-.055+(i%2)*.022,.060-i*.004,.052,.056-i*.004,bone.tail)
        tie(side*.262,-.425,-.040,.044,bone.tail)
        hair.lock([v(side*.262,-.430,-.040),v(side*.275,-.475,-.040),v(side*.270,-.520,-.030),v(side*.245,-.560,-.020)],.046,.8,bone.tail)
      }
      break
    }
    case 'mop': {
      hair.shell(line(.50,-.46),.065)
      for (let i=0;i<9;i++) {
        const theta=Math.PI*(.36+1.28*i/8),p=scalp(theta,.02,1.02)
        hair.lock(along(p,v(p.x*1.6,-1,p.z*1.6).normalize(),.175,v(p.x*3.4,.30,p.z*3.0)),.062,.6)
      }
      for (const side of [-1,1]) hair.lock([v(side*.170,.060,.100),v(side*.205,-.020,.120),v(side*.215,-.090,.125),v(side*.235,-.130,.120)],.040,.6)
      fringe([[-.09,-.5,.130,.044],[-.02,.3,.140,.046],[.06,.6,.125,.044]],.160)
      break
    }
    case 'bun': {
      hair.shell((z,x)=>line(.46,-.05)(z)+.08*x,.035)
      for (let i=0;i<8;i++) {
        const theta=i*Math.PI/4,from=scalp(theta,.80,1.02)
        hair.lock([from,v(from.x*.75,.225,from.z*.75-.02),v(from.x*.35,.262,from.z*.35-.05),v(0,.275,-.06)],.052,.6)
      }
      tie(0,.262,-.060,.060)
      hair.ball(0,.325,-.065,.090,.082,.088)
      hair.lock([v(.03,.34,-.10),v(.08,.42,-.12),v(.13,.44,-.11),v(.17,.42,-.10)],.032,.6)
      hair.lock([v(-.03,.35,-.08),v(-.07,.42,-.09),v(-.12,.43,-.08),v(-.15,.40,-.06)],.028,.6)
    }
  }
}

function addExtras(s:Sculpt,look:CharacterLook,at:T.Matrix4) {
  const skin=bone.head,has=(extra:Extra)=>look.extras.includes(extra)
  const local=(...a:Parameters<typeof place>)=>at.clone().multiply(place(...a))
  if (has('headband')) s.add(new T.TorusGeometry(1,.085,7,32),{color:look.trim,skin,data:[.7,0],at:local(0,.100,-.004,.226,.222,.30,Math.PI/2-.14)})
  if (has('glasses')) {
    const rim=0x262a3a
    for (const side of [-1,1]) {
      s.add(new T.TorusGeometry(.058,.0095,7,24),{color:rim,skin,at:local(side*.076,-.002,.200,1,1,1,0,side*.32)})
      s.add(tube([v(side*.132,.006,.180),v(side*.202,.004,.085),v(side*.214,-.004,-.02)],.0085,5),{color:rim,skin,at})
    }
    s.add(tube([v(-.020,.004,.217),v(0,.012,.221),v(.020,.004,.217)],.0085,5),{color:rim,skin,at})
  }
  if (has('cap')) {
    // Worn backwards, slightly tilted.
    const cloth=new T.Color(0x2f4f8a),panel=new T.Color(0xfff0cf)
    const cap=at.clone().multiply(place(0,.018,-.006,1,1,1,-.12,0,-.06))
    const on=(...a:Parameters<typeof place>)=>cap.clone().multiply(place(...a))
    s.add(new T.SphereGeometry(1,24,10,0,Math.PI*2,0,Math.PI*.5),{color:(p,out)=>out.copy(Math.abs(p.x)<.010?panel:cloth),skin,data:[1,0],at:on(0,.058,0,.244,.215,.244)})
    s.add(new T.TorusGeometry(1,.075,7,30),{color:0x243d6d,skin,data:[.6,0],at:on(0,.062,0,.236,.236,.28,Math.PI/2)})
    s.add(ball,{color:0xf2b63d,skin,data:[1,0],at:on(0,.046,-.285,.155,.018,.125,.22)})
    s.add(small,{color:0xf2b63d,skin,at:on(0,.273,0,.026,.014,.026)})
  }
}

export function buildCharacter(look:CharacterLook) {
  const s=new Sculpt()
  const {hips,chest,neck}=joints
  const lift=place(0,hips,0),chestY=hips+chest
  const has=(extra:Extra)=>look.extras.includes(extra)
  const shade=(hex:number,k:number)=>new T.Color(hex).multiplyScalar(k)
  const wide=look.build,limb=.45+wide*.55
  const fit=(rings:Ring[],k:number)=>rings.map(ring=>({...ring,rx:ring.rx*k,rz:ring.rz*k}))
  const flesh=new T.Color(look.skin)

  // Oversized tee: narrow shoulders falling into a wide, boxy hem.
  const spine:Weights=p=>[bone.hips,bone.chest,T.MathUtils.smoothstep(p.y,hips+.00,hips+.22)]
  s.add(loft(fit([
    {y:-.178,rx:.200,rz:.160},{y:-.175,rx:.232,rz:.188},{y:-.10,rx:.216,rz:.174},{y:.00,rx:.188,rz:.146,z:.004},{y:.12,rx:.170,rz:.126,z:.004},
    {y:.24,rx:.176,rz:.124,z:.006},{y:.33,rx:.180,rz:.124,z:.004},{y:.395,rx:.172,rz:.114},{y:.440,rx:.144,rz:.096},
    {y:.470,rx:.098,rz:.078},{y:.484,rx:.070,rz:.066},
  ],wide),26),{at:lift,skin:spine,group:surface.cloth,data:[1,0],uv:[0,.25,1,1]})
  s.add(new T.TorusGeometry(1,.17,7,22),{color:has('collar')?cream:look.trim,skin:bone.chest,data:[.5,0],at:place(0,hips+.482,.004,.068*wide,.064,.066,Math.PI/2)})
  if (has('collar')) for (const side of [-1,1]) {
    s.add(tube([v(side*.012,hips+.440,.098),v(side*.050,hips+.470,.078),v(side*.072,hips+.492,.020)],[.030,.030,.016],6,.35),{color:cream,skin:bone.chest,data:[.6,0]})
  }
  if (has('hood')) {
    s.add(tube([v(-.120,hips+.440,.055),v(-.125,hips+.460,-.055),v(0,hips+.430,-.150),v(.125,hips+.460,-.055),v(.120,hips+.440,.055)],[.030,.052,.072,.052,.030],8,.85),{color:0xd9d3c4,skin:bone.chest,data:[.8,0]})
    for (const side of [-1,1]) s.add(tube([v(side*.042,hips+.440,.094),v(side*.048,hips+.37,.130),v(side*.044,hips+.30,.136)],.007,5),{color:cream,skin:bone.chest})
  }
  s.add(loft([{y:.42,rx:.050,rz:.050},{y:.50,rx:.043,rz:.046,z:.003},{y:.58,rx:.045,rz:.048,z:.004}],12),
    {color:shade(look.skin,.76),at:lift,skin:p=>[bone.chest,bone.head,T.MathUtils.smoothstep(p.y,hips+.47,hips+.55)]})

  s.add(loft(fit([{y:-.165,rx:.130,rz:.112},{y:-.09,rx:.164,rz:.132},{y:.02,rx:.150,rz:.118}],wide),20),{color:look.shorts,at:lift,skin:bone.hips,data:[1,0]})
  if (has('jacket')) {
    const cloth=0xf6ead0,fold=0xd8c8a4,y=hips-.040
    s.add(loft([{y:-.50,rx:.215,rz:.050,z:-.170},{y:-.28,rx:.225,rz:.070,z:-.155},{y:-.05,rx:.200,rz:.085,z:-.105}],16),{color:(p,out)=>out.set(Math.sin(p.x*44)>.5?fold:cloth),at:lift,skin:bone.hips,data:[1,0]})
    s.add(new T.TorusGeometry(1,.16,8,26),{color:cloth,skin:bone.hips,data:[.8,0],at:place(0,y,.002,.200*wide,.164*wide,.24,Math.PI/2)})
    s.add(ball,{color:fold,skin:bone.hips,data:[.8,0],at:place(.02,y,.182*wide,.044,.038,.030)})
    for (const side of [-1,1]) s.add(tube([v(.02,y,.182*wide),v(.02+side*.060,y-.12,.205*wide),v(.02+side*.090,y-.28,.195*wide)],[.028,.040,.034],7,.6),{color:cloth,skin:bone.hips,data:[.8,0]})
  }

  for (const side of [-1,1]) {
    const [leg,shin,foot,arm,fore]=side<0
      ?[bone.legL,bone.shinL,bone.footL,bone.armL,bone.foreL]
      :[bone.legR,bone.shinR,bone.footR,bone.armR,bone.foreR]
    const x=side*joints.legX,hipY=hips+joints.legY,kneeY=hipY+joints.knee,ankleY=kneeY+joints.ankle
    const at=place(x,0,0)
    const thighBlend:Weights=p=>[bone.hips,leg,T.MathUtils.smoothstep(-p.y,-hipY-.03,-hipY+.12)]
    const dark=new T.Color(look.shorts),fold=shade(look.shorts,.74),seam=shade(look.shorts,.52)
    // Baggy shorts that flare toward the knee, with a turned-up hem.
    s.add(loft(fit([
      {y:hipY+.03,rx:.058,rz:.086},{y:hipY-.06,rx:.074,rz:.104},{y:hipY-.17,rx:.094,rz:.122},
      {y:hipY-.285,rx:.124,rz:.144},{y:hipY-.289,rx:.131,rz:.151},{y:hipY-.345,rx:.133,rz:.153},{y:hipY-.348,rx:.100,rz:.118},
    ],limb),18),{at,skin:thighBlend,data:[1,0],color:(p,out)=>{
      out.copy(dark).lerp(fold,T.MathUtils.smoothstep(-(p.x-x)*side,.01,.10)*.85)
      if (p.y<hipY-.287) out.copy(dark).multiplyScalar(1.18)
    }})
    s.add(tube([v(x+side*.066,hipY-.035,.088),v(x+side*.100,hipY-.125,.056)],.0065,4),{color:seam,skin:leg})
    const legBlend:Weights=p=>[leg,shin,T.MathUtils.smoothstep(-p.y,-kneeY-.06,-kneeY+.06)]
    const kneeTone=flesh.clone().lerp(new T.Color(0xe0604a),.20)
    s.add(loft(fit([
      {y:hipY-.16,rx:.062,rz:.070},{y:hipY-.30,rx:.055,rz:.062},{y:kneeY+.06,rx:.047,rz:.052},{y:kneeY+.01,rx:.050,rz:.060,z:.006},
      {y:kneeY-.05,rx:.044,rz:.050,z:.002},{y:kneeY-.14,rx:.050,rz:.058,z:-.011},{y:kneeY-.25,rx:.043,rz:.050,z:-.008},{y:ankleY+.09,rx:.034,rz:.039,z:-.003},{y:ankleY+.02,rx:.034,rz:.039},
    ],limb),14),{at,skin:legBlend,data:[1,0],color:(p,out)=>{ out.lerpColors(flesh,kneeTone,Math.exp(-((p.y-kneeY)**2)*420)) }})
    if (has('kneepads')) s.add(loft(fit([{y:kneeY-.082,rx:.052,rz:.060,z:.004},{y:kneeY-.074,rx:.064,rz:.076,z:.008},{y:kneeY+.074,rx:.068,rz:.080,z:.008},{y:kneeY+.082,rx:.056,rz:.064,z:.004}],limb),14),
      {at,skin:p=>[leg,shin,T.MathUtils.smoothstep(-p.y,-kneeY-.05,-kneeY+.05)],data:[1,0],color:0x3a4254})
    const up=has('oddsocks')&&side>0?.115:0
    s.add(loft([
      {y:ankleY-.01,rx:.046,rz:.052},{y:ankleY+.05,rx:.044,rz:.050},{y:ankleY+.145+up,rx:.050,rz:.057,z:-.005},{y:ankleY+.185+up,rx:.054,rz:.061,z:-.006},{y:ankleY+.188+up,rx:.042,rz:.047,z:-.004},
    ],14),{at,skin:p=>[shin,foot,1-T.MathUtils.smoothstep(p.y,ankleY-.01,ankleY+.05)],group:surface.cloth,data:[1,0],uv:[.52,.01,.98,.24]})

    // Big high-top sneaker on a chunky rubber sole.
    const last=(grow:number,floor:number,ceiling:number)=>bend(new T.SphereGeometry(1,20,14),p=>{
      const wideness=.076*(1-.24*T.MathUtils.smoothstep(-p.z,0,1)),tall=.108*(1-.42*T.MathUtils.smoothstep(p.z,-.15,.9))
      p.set(p.x*wideness*grow,T.MathUtils.clamp(-.030+p.y*tall,floor,ceiling),.065+p.z*.180*grow)
    })
    const footAt=place(x,ankleY,0),on=(...a:Parameters<typeof place>)=>footAt.clone().multiply(place(...a))
    s.add(last(1,-.064,.085),{at:footAt,skin:foot,group:surface.boots,data:[1,0]})
    s.add(last(1.07,sole.y,-.056),{at:footAt,skin:foot,color:cream,data:[1,0]})
    s.add(last(1.085,-.080,-.072),{at:footAt,skin:foot,color:0xe9532c})
    s.add(new T.TorusGeometry(.049,.016,7,18),{at:on(0,.050,-.008,1,1.12,1,Math.PI/2),skin:foot,color:cream,data:[.6,0]})
    s.add(ball,{color:cream,skin:foot,data:[.5,0],at:on(0,-.042,.205,.056,.030,.042)})
    for (let i=0;i<4;i++) s.add(small,{color:cream,skin:foot,at:on(0,.050-i*.018,.066+i*.026,.036,.0075,.0085,.42)})
    s.add(small,{color:cream,skin:foot,at:on(side*.062,-.010,.020,.010,.026,.026)})

    // Loose sleeve, slim arm and a large, readable hand.
    const ax=side*joints.armX,shoulderY=chestY+joints.armY,elbowY=shoulderY+joints.elbow
    const armAt=place(ax,0,0),long=look.keeper||has('undershirt')
    const armBlend:Weights=p=>[arm,fore,T.MathUtils.smoothstep(-p.y,-elbowY-.05,-elbowY+.05)]
    const shoulderBlend:Weights=p=>p.y>elbowY+.05?[bone.chest,arm,T.MathUtils.clamp(.55+T.MathUtils.smoothstep(-p.y,-shoulderY-.05,-shoulderY+.07)*.45,0,1)]:armBlend(p)
    s.add(loft(fit(look.keeper?[
      {y:elbowY-.195,rx:.038,rz:.041},{y:elbowY-.05,rx:.045,rz:.048},{y:elbowY+.02,rx:.049,rz:.052},{y:shoulderY-.14,rx:.056,rz:.060},
      {y:shoulderY-.03,rx:.060,rz:.068},{y:shoulderY+.035,rx:.050,rz:.062,x:-side*.010},{y:shoulderY+.066,rx:.024,rz:.038,x:-side*.026},
    ]:[
      {y:shoulderY-.212,rx:.060,rz:.064},{y:shoulderY-.209,rx:.088,rz:.094},{y:shoulderY-.12,rx:.076,rz:.082},
      {y:shoulderY-.03,rx:.063,rz:.071},{y:shoulderY+.035,rx:.051,rz:.063,x:-side*.010},{y:shoulderY+.066,rx:.024,rz:.038,x:-side*.026},
    ],limb),16),{at:armAt,skin:shoulderBlend,group:surface.cloth,data:[1,0],uv:[.02,.01,.48,.24]})
    const handTone=look.keeper?0xfaf3e2:look.skin,sleeve=has('undershirt')&&!look.keeper?0xf7eed8:look.skin
    s.add(loft(fit([
      {y:shoulderY-.12,rx:.038,rz:.041},{y:elbowY+.04,rx:.033,rz:.036},{y:elbowY-.03,rx:.034,rz:.037},
      {y:elbowY-.11,rx:.032,rz:.035},{y:elbowY-.205,rx:.025,rz:.028},{y:elbowY-.235,rx:.029,rz:.032},
    ].map(ring=>long?{...ring,rx:ring.rx+.006,rz:ring.rz+.006}:ring),limb),12),{color:sleeve,at:armAt,skin:armBlend,data:[1,0]})
    const k=look.keeper?1.50:1.14,wrist=elbowY-.228
    s.add(ball,{color:handTone,skin:fore,data:[1,0],at:place(ax,wrist-.036*k,.004,.028*k,.046*k,.041*k)})
    for (let i=0;i<4;i++) {
      const z=(-.030+i*.0205)*k,length=[.046,.058,.060,.048][i]*k
      s.add(tube([v(ax,wrist-.056*k,z),v(ax-side*.008*k,wrist-.058*k-length*.55,z*1.06),v(ax-side*.026*k,wrist-.058*k-length,z*1.02)],[.0135*k,.0130*k,.0095*k],6),
        {color:look.keeper&&i%2===0?0xe9532c:handTone,skin:fore,data:[.7,0]})
    }
    s.add(tube([v(ax-side*.010,wrist-.018*k,.034*k),v(ax-side*.020,wrist-.046*k,.060*k),v(ax-side*.026,wrist-.070*k,.064*k)],[.016*k,.0145*k,.010*k],6),{color:handTone,skin:fore,data:[.7,0]})
    if (has('wristband') && !look.keeper && side===(look.seed%2?1:-1)) s.add(loft([{y:elbowY-.206,rx:.036,rz:.039},{y:elbowY-.152,rx:.040,rz:.043}],12),{color:look.trim,at:armAt,skin:fore,data:[.7,0]})
  }

  const headAt=place(0,chestY+neck+headLift,.012)
  addFace(s,look,headAt)
  addHair(s,look,headAt)
  addExtras(s,look,headAt)
  if (look.referee) {
    s.add(tube([v(-.06,hips+.46,.066),v(-.040,hips+.35,.134),v(0,hips+.26,.138),v(.040,hips+.35,.134),v(.06,hips+.46,.066)],.006,5),{color:ink,skin:bone.chest})
    s.add(small,{color:0xe0b84f,skin:bone.chest,at:place(0,hips+.24,.142,.030,.020,.018)})
  }
  return s.build(true)
}
