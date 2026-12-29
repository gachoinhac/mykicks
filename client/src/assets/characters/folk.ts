import * as T from 'three'
import {bodyOf,bodyPieces,headHeight,headPieces,headScale,isSculpted,limbPieces} from './heads'
import {capsule,comb,loft,noseSheet,nub,place,refine,Sculpt,seeded,shoeForm,strand,tube,v,type Ring} from '../../game/sculpt'

/** The ten regulars who come to watch: neighbours, families, two sellers, a cyclist and a puppy. */
export type FolkId='grandpa'|'grandma'|'dad'|'mum'|'boy'|'girl'|'baker'|'barista'|'cyclist'|'puppy'
/** 'cycle' and 'ride' hold a handlebar: the first on a bicycle, the second on a scooter with a helmet on. */
export type Pose='stand'|'sit'|'ground'|'cycle'|'ride'
export interface Folk {
  id:FolkId
  name:string
  /** Joint heights while standing, in metres. */
  hip:number
  shoulder:number
  head:number
  /** Half width at the shoulders. */
  across:number
  girth:number
  /** Head size compared with a grown-up. */
  size:number
  shirts:number[]
  skins:number[]
  hairs:number[]
}

const adult={hip:.78,shoulder:1.25,head:1.545,across:.186,girth:1,size:1}
const child={hip:.43,shoulder:.75,head:1.045,across:.158,girth:.84,size:1}
const dark=[0x2b2526,0x3a2a28,0x23222c]
export const folk:Folk[]=[
  {...adult,id:'grandpa',name:'Ông cụ',hip:.73,shoulder:1.17,head:1.465,girth:1.13,shirts:[0xcfbc96,0xbfd0d4,0xd8c7a0],skins:[0xdda07d,0xd3a286],hairs:[0xcdc8c2,0xc4c0bb]},
  {...adult,id:'grandma',name:'Bà cụ',hip:.69,shoulder:1.10,head:1.395,across:.180,girth:1.06,shirts:[0xcfbd9f,0xe4e4ee,0xf0e2c4],skins:[0xe6a17a,0xe2a378],hairs:[0x9d9a94,0xc6c4c2]},
  {...adult,id:'dad',name:'Bố',across:.192,girth:1.05,shirts:[0x5b6645,0x3f78ac,0xd8dde0,0xc8574a],skins:[0xe09a70,0xae7059,0xd69976],hairs:dark},
  {...adult,id:'mum',name:'Mẹ',hip:.76,shoulder:1.205,head:1.500,across:.172,girth:.90,shirts:[0xdd9a94,0xbcd3c2,0xf0d9a0],skins:[0xefab82,0xd99e70],hairs:[0x48322a,0x33262c]},
  {...child,id:'boy',name:'Bé trai',shirts:[0x487f80,0xe8713a,0x5a79bd],skins:[0xe89c7c,0xa76751,0xdea07e],hairs:[0x352d28,0x3a2a28,0x23222c]},
  {...child,id:'girl',name:'Bé gái',hip:.40,shoulder:.70,head:.995,across:.146,girth:.76,shirts:[0xd0683c,0x3fa4a8,0xe88aa0],skins:[0xf0aa89,0xc98a62],hairs:[0x4b3529,0x2b2230]},
  {...adult,id:'baker',name:'Cô bán hàng',hip:.76,shoulder:1.205,head:1.500,across:.172,girth:.94,shirts:[0xd2bf97],skins:[0xeeae8c],hairs:[0x382b23]},
  {...adult,id:'barista',name:'Chú bán nước',across:.194,girth:1.08,shirts:[0xd6c8ab],skins:[0xe39e79],hairs:[0x2a2424]},
  {...adult,id:'cyclist',name:'Khách xe đạp',across:.182,girth:.95,shirts:[0xf3f0ea,0xd97a4a,0x8fb7c4],skins:[0xe29f7b,0x9e674f],hairs:dark},
  {id:'puppy',name:'Cún con',hip:.2,shoulder:.4,head:.6,across:.1,girth:1,size:1,shirts:[0xffffff],skins:[0xffffff],hairs:[0xffffff]},
]

/** data.x picks the colour: 0 skin, 1 shirt, 2 hair, 3 painted. data.y the moving part: ±1 free arm, ±2 leg, ±3 arm with something in it, 4 tail. */
type Slot=0|1|2|3
const white=0xffffff

/** Sculpted in tools/heads/puppy.py, where one unit is 3.5 mm. */
const puppyUnit=.0032
function puppy(s:Sculpt,close:boolean) {
  const at=place(0,0,0,puppyUnit)
  for (const {slot,part,geometry,colors} of bodyPieces('puppy',close)) {
    s.slot=slot
    s.add(geometry,{data:[3,part],grain:slot==='fur'||slot==='brow'?-1:slot==='scarf'?-2:slot==='eye'?-6:0,at,color:(_,out,i)=>{ out.setRGB(colors[i*3],colors[i*3+1],colors[i*3+2]) }})
  }
  s.slot=''
}

/** Everything a hand can carry, built around the palm. */
/** Bare arms and legs lie in less shade than the face, so they take a slightly deeper tone to match it. */
const limbTone=[.94,.80,.79],unchanged=[1,1,1]

function held(s:Sculpt,item:'cup'|'fan'|'flag'|'pom'|'helmet',x:number,y:number,z:number,part:number) {
  const data:[number,number]=[3,part],big=item==='cup'?1.14:item==='fan'?.88:item==='pom'?.98:1,at=(...a:Parameters<typeof place>)=>place(x,y,z,big,big,big).multiply(place(...a))
  s.slot=`acc_${item}`
  if (item==='cup') {
    // Iced coffee: paler and streaked with milk near the top, under a clear wall, a flat rim and a dome.
    s.add(loft(refine([{y:-.090,rx:.036,rz:.036},{y:-.086,rx:.043,rz:.043},{y:.054,rx:.0568,rz:.0568},{y:.056,rx:.040,rz:.040},{y:.0565,rx:.001,rz:.001}],4),28),{data,at:at(),color:(p,out)=>{
      const h=(p.y-y)/big,a=Math.atan2(p.x-x,p.z-z),milk=Math.max(0,Math.sin(a*3+h*70+Math.sin(a*5)*1.2))**3*T.MathUtils.smoothstep(h,-.05,.02)
      out.set(0x3c1d0e).lerp(new T.Color(0x8c4f26),T.MathUtils.smoothstep(h,-.075,.052)).lerp(new T.Color(0xb87a45),milk*.45)
    }})
    s.add(new T.CylinderGeometry(.0625,.0565,.170,28,1,true),{color:0xf1ece2,data,grain:-4.25,at:at(0,-.004,0)})
    for (const [h,r,w] of [[.076,.0635,.0040],[.084,.0660,.0044]]) s.add(new T.TorusGeometry(r,w,8,30),{color:0xe9ebe6,data,grain:-7,at:at(0,h,0,1,1,1,Math.PI/2)})
    s.add(new T.SphereGeometry(.060,28,14,0,Math.PI*2,.24,Math.PI/2-.24),{color:0xe6e4da,data,grain:-4.03,at:at(0,.086,0,1,.95,1)})
    // Light caught on the plastic.
    for (const [a,w] of [[-.70,.0050],[.90,.0026]]) s.add(tube([.25,.5,.75,.95].map(q=>v(Math.sin(a)*Math.cos(q)*.0605,.086+Math.sin(q)*.0575,Math.cos(a)*Math.cos(q)*.0605)),[.0006,w,w,.0006],5,.4),{color:0xffffff,data,grain:-7,at:at()})
    s.add(tube([v(-.012,.020,.012),v(.022,.205,.004)],.0078,8),{color:0xe3d3b6,data,at:at()})
  } else if (item==='fan') {
    s.add(tube([v(0,-.06,0),v(0,.10,.004)],.010,5),{color:0xa97b48,data,grain:-7,at:at()})
    s.add(new T.CylinderGeometry(.150,.150,.012,30),{color:(p,out)=>{ const a=Math.atan2(p.x-x,p.y-y-.05);out.set(Math.floor(a*9)%2?0xcfae78:0xbf9a62) },data,grain:-7,at:at(0,.215,.006,1,1,1,Math.PI/2)})
    s.add(new T.TorusGeometry(.150,.0065,6,30),{color:0xa97b48,data,grain:-7,at:at(0,.215,.006)})
    for (let i=0;i<19;i++) { const a=(i-9)*.12,reach=.286*Math.cos(a);s.add(tube([v(0,.075,.016),v(Math.sin(a)*reach,.070+Math.cos(a)*reach,.015)],.0030,4),{color:0xb98d55,data,grain:-7,at:at()}) }
  } else if (item==='flag') {
    s.add(tube([v(0,-.08,0),v(.02,.46,0)],.011,6),{color:0xb07c4a,data,at:at()})
    const cloth=new T.PlaneGeometry(.31,.20,14,4).translate(.175,.345,0),position=cloth.getAttribute('position')
    for (let i=0;i<position.count;i++) { const x=position.getX(i);position.setXYZ(i,x,position.getY(i)+.016*Math.sin(x*20+.6)-.10*x*x,Math.sin(x*20)*.040) }
    cloth.computeVertexNormals()
    const back=cloth.clone(),index=back.index!
    for (let i=0;i<index.count;i+=3) { const a=index.getX(i);index.setX(i,index.getX(i+1));index.setX(i+1,a) }
    back.computeVertexNormals()
    for (const side of [cloth,back]) s.add(side,{color:0x44739c,data,at:at()})
  } else if (item==='pom') {
    s.add(tube([v(0,-.05,0),v(0,.08,0)],.012,6),{color:0xe9dcc0,data,at:at()})
    const random=seeded(11)
    for (let i=0;i<58;i++) {
      const up=1-2*(i+.5)/58,ring=Math.sqrt(1-up*up),a=i*2.399,reach=.118+random()*.010
      const out=v(Math.cos(a)*ring,up,Math.sin(a)*ring)
      s.add(tube([v(0,.17,0).addScaledVector(out,.03),v(0,.17,0).addScaledVector(out,reach*.7),v(0,.165,0).addScaledVector(out,reach)],[.014,.022,.019],4,.45),{color:i%3?0xe2703c:0xf2c19a,data,at:at()})
    }
  } else {
    // The crown faces the viewer, with the long axis falling to the right and almond-shaped vents in rows along it.
    const up=v(-.60,-.02,.80).normalize(),long=v(.60,-.80,.10).addScaledVector(up,-v(.60,-.80,.10).dot(up)).normalize(),wide=up.clone().cross(long)
    const form=place(-.022,-.190,.012).multiply(new T.Matrix4().makeBasis(wide,up,long)).multiply(place(0,0,0,.104,.118,.150)),shell=at().multiply(form),inside=form.clone().invert()
    s.add(new T.SphereGeometry(1,40,20,0,Math.PI*2,0,Math.PI*.56),{data,at:shell,color:0xaeada8})
    s.add(new T.TorusGeometry(1,.085,8,32),{color:0x2b2e36,data,at:shell.clone().multiply(place(0,-.17,0,.985,.985,.9,Math.PI/2))})
    // Depth of the shell under a point seen from the front.
    const near=(px:number,py:number)=>{
      const o=v(px,py,0).applyMatrix4(inside),d=v(px,py,1).applyMatrix4(inside).sub(o),a=d.dot(d),b=o.dot(d),c=o.dot(o)-1
      return (-b+Math.sqrt(Math.max(0,b*b-a*c)))/a
    }
    for (const [x0,y0,x1,y1,w] of [[-.078,.092,-.050,.066,.016],[-.022,.058,.068,-.006,.018],[-.092,.046,-.050,-.010,.013],[-.018,-.026,.084,-.062,.017],[-.084,-.026,-.040,-.070,.011],[-.006,-.088,.060,-.108,.010]]) {
      s.add(tube([0,.15,.4,.7,1].map((q,k)=>{ const px=-.022+T.MathUtils.lerp(x0,x1,q),py=-.190+T.MathUtils.lerp(y0,y1,q)-Math.sin(q*Math.PI)*.005;return v(px,py,near(px,py)-w*[.42,.5,.5,.5,.35][k]) }),[w*.35,w*.86,w,w*.80,w*.15],14,1),{color:0x26282e,data,at:at()})
    }
    for (const d of [-.030,.030]) s.add(tube([v(d,-.115,.06),v(d*.4,-.02,.02),v(0,.006,.004)],.0065,5),{color:0x2b2d35,data,at:at()})
  }
}

/** Kerchief flowers on grandma's blouse. */
const petals=[0xd68f8a,0x98a884,0xd9b16c,0xd79c8c]

/** Where the limbs of a figure bend, for a skeleton: hip, knee, ankle and shoulder, elbow, wrist. */
/** How far a spectator stands turned to the side, as in the design. The asset export turns the joints by the same angle. */
export const folkYaw=(id:FolkId)=>id==='baker'?.32:id==='cyclist'?.26:0
export type FolkJoints=Record<string,T.Vector3[]>
/** What to keep for the asset export. `neutral` lets the arms hang, `base` adds the body under the clothes. */
export interface Cut {accept:(slot:string)=>boolean;neutral?:boolean;base?:boolean;joints:FolkJoints
  /** Limbs of the sculpted body, which the body under the clothes then follows. */
  follow?:FolkJoints}

/** Unpacks what `folkGeometry` is about to need, in separate steps, so that no single one takes long. */
export function* prepareFolk(person:Folk,pose:Pose,fine:boolean,close=fine):Generator<void> {
  const {id}=person
  if (isSculpted(id)) { headPieces(id,close);yield }
  if (id==='puppy' || isSculpted(id)&&fine&&pose==='stand') { bodyPieces(id,close);yield }
}
/** `close` adds single hairs and deep fur, for views where one figure fills the screen. */
export const folkGeometry=(person:Folk,pose:Pose,fine:boolean,close=fine)=>person.id==='puppy'
  ?sculptFolk(person,pose,fine,close).build().scale(1.17,1.17,1.17):sculptFolk(person,pose,fine,close).build()
export function sculptFolk(person:Folk,pose:Pose,fine:boolean,close=fine,cut?:Cut) {
  const s=new Sculpt()
  s.accept=cut?.accept
  if (person.id==='puppy') { 
    puppy(s,close)
    s.occlude(.42)
    // Thick on the body and tail, short on the face and paws, and none in the mouth or under the scarf.
    if (fine&&!cut) s.fur(close?5:2,p=>{
      const x=p.x/puppyUnit,y=p.y/puppyUnit,z=p.z/puppyUnit,front=T.MathUtils.smoothstep(z,2,22)
      const face=front*T.MathUtils.smoothstep(y,122,134)*(1-T.MathUtils.smoothstep(Math.abs(x),36,56)),ears=T.MathUtils.smoothstep(y,206,218)
      const scarf=T.MathUtils.smoothstep(y,72,88)*(1-T.MathUtils.smoothstep(y,128,142))*Math.max(front,T.MathUtils.smoothstep(y,104,112))
      return .0085*(1-.985*face)*(1-.93*ears)*(1-.96*scarf)*T.MathUtils.smoothstep(y,4,34)+.0003
    })
    return s
  }
  const {id,across,girth,size}=person,r=close?16:fine?9:6,kid=id==='boy'||id==='girl'
  const rides=pose==='cycle'||pose==='ride'
  const drop=pose==='stand'?0:person.hip-(pose==='ground'?.09:.10)
  const hip=person.hip-drop,shoulder=person.shoulder-drop,head=person.head-drop
  const sculpted=isSculpted(id)&&fine&&!rides
  const ball=new T.SphereGeometry(1,fine?12:8,fine?9:6)
  const put=(slot:Slot,part:number,color:T.ColorRepresentation=white)=>({color,data:[slot,part] as [number,number],grain:slot===2?14:slot===1?-2:slot===0?-5:0})
  const blob=(slot:Slot,color:T.ColorRepresentation,x:number,y:number,z:number,rx:number,ry=rx,rz=rx,part=0,roll=0,pitch=0)=>s.add(ball,{...put(slot,part,color),at:place(x,y,z,rx,ry,rz,pitch,0,roll)})
  const ring=(y:number,rx:number,rz:number,z=0):Ring=>({y,rx:rx*girth,rz:rz*girth,z})

  const shoes={grandpa:0x553a26,grandma:0x75685a,dad:0x8b8377,mum:0x9d8b6e,boy:0x4b6272,girl:0xb9aa8d,baker:0x7d6e57,barista:0x7c6b50,cyclist:0x474b53}[id]
  /** One sculpted shoe with its ankle at x, y the ground and `unit` metres for a hundredth of its length. */
  const shoe=(x:number,y:number,z:number,turn:number,unit:number,side:number,part:number)=>{
    const seat=place(x,y+29*unit,z,1,1,1,0,turn).multiply(place(0,0,0,side*unit,unit,unit)),upper=new T.Color(shoes),dark=id==='dad'||id==='cyclist'||id==='barista',leather=id==='grandpa'
    const tones:Record<string,T.ColorRepresentation>={upper,sole:leather?0x3a2418:id==='grandma'||id==='mum'?upper.clone().lerp(new T.Color(0x8f7c60),.5).multiplyScalar(.92):dark?0x9f9788:id==='baker'?0x8f8068:0xad9f86,tread:dark?0x33343a:id==='baker'?0xb5a484:0xd8c8ac,laces:0xded5c4,tongue:upper.clone().multiplyScalar(.82),
      quarter:id==='dad'?0x5f7280:upper.clone().multiplyScalar(.86),bars:id==='dad'?0xa79d8c:id==='cyclist'?0xb9bdc4:0xd6cbb6}
    s.slot=side>0?'shoe_l':'shoe_r'
    for (const {slot,geometry} of limbPieces(id==='grandma'||id==='mum'?'slip':leather?'leather':'trainer',close)) if (slot!=='bars'||dark) s.add(geometry,{...put(3,part,tones[slot]),at:seat})
  }
  const addHead=(yaw=0)=>{
    if (!isSculpted(id)) return
    // Sculpted head, on the same scale as the figure in the reference sheet.
    const seat=place(0,headHeight[id]*headScale-drop,.040,headScale,headScale,headScale,0,yaw)
    for (const {slot,geometry,colors} of headPieces(id,close)) {
      s.slot=slot==='skin'||/^(teeth|tongue|plaster|gauze|lash|iris|pupil|glint|spark)/.test(slot)?'head':slot.startsWith('acc_')?slot.replace(/_\d+$/,''):slot==='brows'||slot==='moustache'||slot==='hair2'||slot==='ties'?'hair':slot==='glasses'?'acc_glasses':slot
      s.add(geometry,{...put(slot==='skin'?0:slot==='hair'?2:3,0),...(slot==='hair'?{grain:1}:slot==='acc_hat'?{grain:-3}:slot==='acc_cap'||slot==='acc_visor'?{grain:-2.3}:slot==='glasses'||slot==='acc_glasses'?{grain:-7}:{}),at:seat,color:(_,out,i)=>{ out.setRGB(colors[i*3],colors[i*3+1],colors[i*3+2]) }})
    }
  }
  if (isSculpted(id) && sculpted && pose==='stand' && !cut?.neutral && !cut?.base) {
    // Sculpted body, clothes and hands; shoes and carried things go where its measurements put them.
    const unit=headScale,yaw=folkYaw(id),face=place(0,0,0,1,1,1,0,yaw),seat=face.clone().multiply(place(0,0,.004,unit)),{hold,feet}=bodyOf(id)
    for (const {slot,tint,part,geometry,colors} of bodyPieces(id,close)) {
      s.slot=slot;s.limb=part===0?'':part===-1||part===-3?'armR':'armL'
      s.add(geometry,{...put(tint==='skin'?0:tint==='top'?1:3,part),grain:tint==='skin'?(id==='baker'?-5.4:-5):slot==='top'||slot==='bottom'||slot==='sock'||slot==='acc_apron'||slot==='acc_backpack'?(id==='baker'?-1.7:-2):slot==='acc_tray'||slot==='acc_buns'?-7:0,at:seat,color:(_,out,i)=>{ const k=tint==='skin'?limbTone:unchanged;out.setRGB(colors[i*3]*k[0],colors[i*3+1]*k[1],colors[i*3+2]*k[2]) }})
    }
    s.limb=''
    for (const [x,y,turn,size] of feet) { const p=v(x*unit,y*unit,.004-.012*Math.cos(turn*Math.PI/180)).applyMatrix4(face);shoe(p.x,p.y,p.z,turn*Math.PI/180+yaw*.6,size*unit,x>0?1:-1,0) }
    for (const [item,[x,y,z]] of Object.entries(hold)) {
      const part=item==='helmet'?-1:id==='dad'?0:id==='boy'||id==='girl'?3:-3
      const spot=v(x*unit+(item==='helmet'?-.045:item==='cup'?.024:item==='pom'?.012:0),y*unit+(item==='cup'?.044:item==='helmet'?.006:0),z*unit+.004).applyMatrix4(face)
      held(s,item as 'cup',spot.x,spot.y,spot.z,part)
    }
    s.slot='head';s.limb='head';addHead(yaw*(person.id==='baker'?.52:.75))
    return s.occlude(.60)
  }
  // Legs: trousers, shorts over bare legs, or a skirt.
  const legs={grandpa:{cloth:0x7d6a50,length:1,wide:1.00,shoe:0x54301f},grandma:{cloth:0x322d33,length:.86,wide:1.12,shoe:0x75685a},dad:{cloth:0xa3875c,length:.52,wide:1.16,shoe:0x8b8377},
    mum:{cloth:0x36465e,length:.84,wide:1.14,shoe:0x9d8b6e},boy:{cloth:0x30343f,length:.52,wide:1.18,shoe:0x466f8c},girl:{cloth:0,length:0,wide:1,shoe:0xb9aa8d},
    baker:{cloth:0x33363d,length:.88,wide:.92,shoe:0x94866f},barista:{cloth:0x8a7451,length:1,wide:1.00,shoe:0x7c6b50},cyclist:{cloth:0x2c3a50,length:.50,wide:1.12,shoe:0x474b53}}[id]
  const thigh=.102*Math.sqrt(girth)*(kid?.80:1)
  for (const side of [-1,1]) {
    const x=side*(kid?.082:.105*girth),part=pose==='stand'?side*2:0,reach=person.hip*.53,shin=person.hip*.54
    const path=pose==='stand'?kid?[v(x,hip,0),v(x*1.08,hip*.5,.012),v(x*1.12,.075,-.004)]:[v(x*.74,hip,0),v(x*.98,hip*.5,.012),v(x*1.06,.075,-.004)]
      :pose==='cycle'?[v(x,hip,.02),v(x*1.15,hip-.15+side*.07,.34),v(x*1.25,hip-.62+side*.10,.24-side*.03)]
      :pose==='ride'?[v(x,hip,.02),v(x*1.35,hip+.02,.36),v(x*1.20,hip-.42,.44)]
      :pose==='sit'?[v(x,hip,.02),v(x*1.25,hip+.025,reach),v(x*1.25,hip-shin,reach+.03)]
      :[v(x,hip,.02),v(side*(kid?.24:.36),hip+.09,reach*.72),v(-side*.02,hip-.015,reach*.92+side*.035)]
    const at=(t:number)=>t<.5?path[0].clone().lerp(path[1],t*2):path[1].clone().lerp(path[2],t*2-1)
    s.limb=side>0?'legL':'legR'
    if (cut?.follow) path.splice(0,3,...cut.follow[s.limb])
    if (cut) cut.joints[s.limb]=path
    s.slot='body'
    const bare=[thigh*.86,thigh*.66,thigh*.70,thigh*.44]
    if (cut?.base) {
      s.add(tube([at(.02),at(.5),at(.66),at(1)],[.84,.66,.70,.44].map(k=>k*thigh*(cut.follow?.74:1)),r),put(0,part))
      const foot=cut.follow?.72:1
      s.add(shoeForm(thigh*.44,thigh*.62,thigh*1.02,-thigh*.40,thigh*.24,18,8),{...put(0,part),at:place(path[2].x+side*(cut.follow?.004:.012),.046,path[2].z+.030*foot,foot,foot,foot,0,side*.40)})
      s.slot='under'
      s.add(tube([at(0),at(.10),at(.235)],[.80,.85,.83].map(k=>k*thigh),20),{...put(3,part,0x8f979f),grain:-2})
      s.add(tube([at(.222),at(.242)],thigh*.85,20),{...put(3,part,0x6f7780),grain:-2})
    } else if (legs.length<1) s.add(tube(legs.length>.3?[at(Math.max(.12,legs.length-.14)),at(Math.max(.66,legs.length)),at(1)]:[at(.12),at(.5),at(.66),at(1)],legs.length>.3?bare.slice(1):bare,r),put(0,part))
    s.slot='bottom'
    if (legs.length) {
      const end=legs.length,rows=fine?(end>.55?13:7):3
      // Slight bulges read as creases behind the knee and above the shoe.
      const girthAt=(q:number)=>{ const t=q*end,full=end>.55?T.MathUtils.lerp(.98,.78,T.MathUtils.smoothstep(t,.05,.75))*T.MathUtils.lerp(1,legs.wide,T.MathUtils.smoothstep(t,.1,.5)):T.MathUtils.lerp(.96,1.00*legs.wide,T.MathUtils.smoothstep(q,0,.7));return thigh*full*(1+(fine?.022:0)*Math.sin(t*46+side*2)*(Math.exp(-((t-.5)**2)*60)+Math.exp(-((t-end+.04)**2)*150))) }
      s.add(tube(Array.from({length:rows},(_,i)=>at(end*i/(rows-1))),Array.from({length:rows},(_,i)=>girthAt(i/(rows-1))),fine?12:6),{...put(3,part,legs.cloth),grain:-2})
      if (pose==='stand' && fine && (id==='grandpa'||id==='grandma'||id==='barista')) s.add(tube([.10,.35,.6,.8,.99].map(q=>at(end*q).add(v(0,0,girthAt(q)*.975))),.0046,4),put(3,part,new T.Color(legs.cloth).multiplyScalar(.90)))
      // Turned-up hem, and cargo pockets with a flap.
      const lap=girthAt(1)+(id==='mum'?.007:.003)
      s.add(tube([at(end-(id==='mum'?.075:.030)),at(end+.004)],lap,fine?12:6),put(3,part,new T.Color(legs.cloth).multiplyScalar(id==='mum'?1.25:.86)))
      if (id==='dad' && pose==='stand') {
        s.add(ball,{...put(3,part,0x9a7f55),at:place(x+side*thigh*.84,hip-.215,thigh*.74,.020,.066,.056,0,side*-.85)})
        s.box(x+side*thigh*.87,hip-.170,thigh*.76,.034,.030,.108,0x86693f,side*-.85,0,0,[3,part])
      }
    }
    const foot=path[2],turn=pose==='ground'?side*-1.2:pose==='stand'?side*(id==='grandpa'?.24:.40):side*.18,floor=pose==='stand'?.056:foot.y-.026
    s.slot='sock'
    if (legs.length<.6) s.add(tube([v(foot.x,foot.y+(kid?.085:id==='cyclist'?.115:.080),foot.z),v(foot.x,foot.y-.01,foot.z)],[thigh*.68,thigh*.56],r),put(3,part,0xfaf5ea))
    s.slot=side>0?'shoe_l':'shoe_r'
    // Shoes: a shaped upper on a pale sole. Slip-ons show the instep, trainers have laces, a toe cap and a side flash.
    const kd=kid?.94:id==='grandma'||id==='mum'||id==='baker'?1.08:id==='grandpa'?1.02:1.20,shoeAt=place(foot.x+Math.sin(turn)*.045,pose==='stand'?.002+.054*kd:floor,foot.z+.046*kd,1,1,1,0,turn),slip=id==='grandma'||id==='mum',leather=id==='grandpa'
    if (fine) {
      const u=.00325*kd,seat=shoeAt.clone().multiply(place(0,-.054*kd,-.048*kd)),p=new T.Vector3().setFromMatrixPosition(seat);shoe(p.x,p.y,p.z,turn,u,side,part)
      continue
    }
    const around=close?18:fine?12:10,tone=new T.Color(legs.shoe)
    s.add(shoeForm(.070*kd,.098*kd,.136*kd,-.030*kd,(slip?.026:.050)*kd,around,close?10:6),{...put(3,part,legs.shoe),at:shoeAt})
    s.add(shoeForm(.074*kd,.098*kd,.142*kd,-.054*kd,-.022*kd,around,close?6:4),{...put(3,part,leather?0x3a2418:id==='dad'||id==='cyclist'||id==='barista'?0x33343a:0xefe5d2),at:shoeAt})
    if (fine && !slip) {
      const on=(...a:Parameters<typeof place>)=>shoeAt.clone().multiply(place(...a)),edge=tone.clone().multiplyScalar(.70)
      s.add(new T.TorusGeometry(.048*kd,.010*kd,6,14),{...put(3,part,edge),at:on(0,.040*kd,-.050*kd,1,1.10,1,Math.PI/2-.12)})
      if (!leather) {
        s.add(shoeForm(.0715*kd,.098*kd,.138*kd,-.030*kd,-.010*kd,around,6),{...put(3,part,0xf3ecdf),at:shoeAt})
        for (const d of [-1,1]) s.add(tube([v(d*.070*kd,-.018*kd,.030*kd),v(d*.070*kd,.004*kd,-.004),v(d*.054*kd,.030*kd,-.026*kd)],[.011*kd,.010*kd,.006*kd],5,.4),{...put(3,part,id==='dad'?0x51708a:id==='cyclist'?0xb9bdc4:0xf3ecdf),at:shoeAt})
      }
      for (let i=0;i<3;i++) { const z=(.020+i*.024)*kd,n=(z+.006)/(.136*kd),h=Math.min(.050,.098*Math.sqrt(1-n*n)*(1-.5*T.MathUtils.smoothstep(n,-.3,.8)))*kd+.004;for (const d of [-1,1]) s.add(tube([v(d*.024*kd,h-.010*kd,z),v(0,h+.002,z+.006),v(-d*.024*kd,h-.012*kd,z+.012)],.0036*kd,4),{...put(3,part,leather?0x2f1c12:0xfaf5ea),at:shoeAt}) }
    }
  }

  /** Cloth over the lap of someone seated: it rests on both thighs, sags between them and hangs at the sides and past the knee. */
  const lap=(paint:ReturnType<typeof put>,to:number,room:number,drop:number,lip:number)=>{
    if (pose==='stand'||pose==='ground') return
    const rows=fine?14:7,half=fine?13:7,[near,far]=pose==='cycle'?[-.02,-.15]:pose==='ride'?[0,.02]:[0,.025],wide=pose==='sit'?1.25:pose==='ride'?1.35:1.15,reach=pose==='sit'?person.hip*.53:pose==='ride'?.36:.34
    const spread=(kid?.082:.105*girth),places:number[]=[],index:number[]=[],across=half*2+1,ringSize=across*2
    for (let i=0;i<=rows+1;i++) {
      const q=Math.min(1,i/rows),k=.10+(to-.10)*q,x0=spread*T.MathUtils.lerp(1,wide,k),over=T.MathUtils.smoothstep(q,.70,1)*thigh*1.02,fall=lip*T.MathUtils.smoothstep(q,.90,1)
      const sheet=(u:number,pad:number)=>{
        const a=Math.abs(u),R=thigh*T.MathUtils.lerp(1.02,.96,k)*room+pad
        if (a<.5) return v(Math.sign(u)*x0*a*2,R*(1-.16*Math.cos(Math.PI*a)),0)
        const turn=(a-.5)*2*drop;return v(Math.sign(u)*(x0+R*Math.sin(Math.min(turn,Math.PI/2))),turn<Math.PI/2?R*Math.cos(turn):-R*(turn-Math.PI/2),0)
      }
      for (let j=0;j<ringSize;j++) {
        const outer=j<across,u=(outer?j:ringSize-1-j)/(across-1)*2-1,pad=i>rows||i===0?-.004:outer?0:-.009,p=sheet(u,pad)
        places.push(p.x,hip+T.MathUtils.lerp(near,far,k)+p.y-fall,.02+reach*k+(i>rows?-.002:0)+over)
      }
    }
    for (let i=0;i<=rows;i++) for (let j=0;j<ringSize;j++) { const a=i*ringSize+j,b=i*ringSize+(j+1)%ringSize,c=a+ringSize,d=b+ringSize;index.push(a,c,b,b,c,d) }
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(places,3));geometry.setIndex(index);geometry.computeVertexNormals()
    s.add(geometry,{...paint,grain:-2})
  }
  // Torso. Everything worn is cut from the same surface, so pockets, bands and aprons hug the body.
  s.limb='';s.slot='top'
  const long=shoulder-hip,seg=fine?38:14
  const hem=id==='girl'?(pose==='stand'?-.19:-.05):id==='grandma'?-.09:id==='mum'?-.07:-.06
  const cutOf:[number,number,number][]=id==='girl'
    ?[[hip+hem,.262,.240],[hip-.02,.218,.194],[hip+long*.40,.160,.130],[hip+long*.80,.178,.126],[shoulder+.010,.166,.108],[shoulder+.040,.118,.084],[shoulder+.062,.068,.062]]
    :[[hip+hem,.218,.178],[hip+long*.28,.189,.154],[hip+long*.60,.181,.145],[hip+long*.84,.179,.130],[shoulder-.030,.160,.116],[shoulder+.004,.126,.102],[shoulder+.026,.102,.088],[shoulder+.034,.088,.078]]
  const wave=id==='girl'?11:7,deep=id==='girl'?.016:id==='grandma'?.011:.007
  /** Point on the clothes at a height and an angle from the front. */
  const cloth=(y:number,a:number,lift=0)=>{
    let i=1
    while (i<cutOf.length-1 && cutOf[i][0]<y) i++
    const [y0,x0,z0]=cutOf[i-1],[y1,x1,z1]=cutOf[i],t=T.MathUtils.clamp((y-y0)/(y1-y0),0,1)
    const fold=deep*Math.cos(a*wave+id.length)*(1-T.MathUtils.smoothstep(y,hip+hem,hip+long*(id==='girl'?.36:.60)))
      +(fine&&id!=='girl'?.0045*Math.sin(y*70+a*3+id.length)*Math.exp(-(((y-hip)/long-.30)**2)*22)+.006*Math.sin(y*62-Math.abs(a)*4)*Math.exp(-(((y-hip)/long-.74)**2)*40)*Math.abs(Math.sin(a))**4:0)
    return v(Math.sin(a)*(T.MathUtils.lerp(x0,x1,t)*girth+lift+fold),y,Math.cos(a)*(T.MathUtils.lerp(z0,z1,t)*girth+lift+fold))
  }
  /** A patch of cloth between two heights. `edge` gives its left and right angle, and its rim turns in to look thick. */
  const panel=(low:number,high:number,edge:(t:number)=>[number,number],lift:number,slot:Slot,color:T.ColorRepresentation,rows=6,cols=fine?10:6)=>{
    const positions:number[]=[],index:number[]=[]
    for (let i=-1;i<=rows+1;i++) for (let j=-1;j<=cols+1;j++) {
      const t=T.MathUtils.clamp(i/rows,0,1),u=T.MathUtils.clamp(j/cols,0,1),rim=i<0||j<0||i>rows||j>cols,[a,b]=edge(t)
      positions.push(...cloth(T.MathUtils.lerp(low,high,t),T.MathUtils.lerp(a,b,u),rim?-.006:lift).toArray())
    }
    const w=cols+3
    for (let i=0;i<rows+2;i++) for (let j=0;j<w-1;j++) { const a=i*w+j,b=a+w;index.push(a,a+1,b,a+1,b+1,b) }
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    geometry.setIndex(index)
    geometry.computeVertexNormals()
    s.add(geometry,put(slot,0,color))
  }
  const strip=(half:number,middle=0)=>():[number,number]=>[middle-half,middle+half]
  const band=(low:number,high:number,lift:number,slot:Slot,color:T.ColorRepresentation)=>panel(low,high,strip(Math.PI),lift,slot,color,1,seg)
  {
    const bottom=hip+hem,levels=[...(fine?[0,.04,.10,.17,.23,.29,.35,.41,.47,.53,.60,.67,.74,.80,.86,.92]:[0,.10,.28,.45,.60,.74,.86,.94]).map(q=>T.MathUtils.lerp(bottom,shoulder-.012,q)),shoulder-.006,...(id==='grandpa'?[]:[shoulder+.010]),...(id==='grandpa'?[shoulder+.002]:id==='girl'?[shoulder+.026,shoulder+.038,shoulder+.050,shoulder+.066]:[shoulder+.022,shoulder+.030,shoulder+.034])]
    const positions:number[]=[],index:number[]=[],rows=levels.length+2,w=seg+1
    for (let i=0;i<rows;i++) for (let j=0;j<=seg;j++) {
      const y=levels[T.MathUtils.clamp(i-1,0,levels.length-1)],p=cloth(y,-Math.PI+j/seg*Math.PI*2)
      if (i===0||i===rows-1) p.set(0,y,0)
      positions.push(p.x,p.y,p.z)
    }
    for (let i=0;i<rows-1;i++) for (let j=0;j<seg;j++) { const a=i*w+j,b=a+w;index.push(a,a+1,b,a+1,b+1,b) }
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    geometry.setIndex(index)
    geometry.computeVertexNormals()
    s.add(geometry,{...(id==='mum'?put(3,0,0xfffaf0):put(1,0)),grain:-2})
  }
  s.slot='under'
  if (cut?.base) s.add(loft(refine([ring(hip-.075,.120,.092),ring(hip-.05,.160,.122),ring(hip+.02,.166,.130),...cutOf.filter(([y])=>y>hip+.05&&y<shoulder-.02).map(([y,x,z])=>ring(y,x*.86,z*.83)),ring(shoulder-.012,.122,.090),ring(shoulder+.004,.090,.074)],2),28),{...put(3,0,0x8f979f),grain:-2})
  s.slot='bottom'
  if (legs.length) s.add(loft([ring(hip-.09,.176,.134),ring(hip+.04,.176,.134)],fine?14:8),put(3,0,legs.cloth))
  s.slot='top'
  const seam=0xe4e4e4,button=(color:number,y:number,a=0,lift=.010,size=.010)=>{ const p=cloth(y,a,lift);blob(3,color,p.x,p.y,p.z,size,size,size*.6) }
  const neckline=(color:T.ColorRepresentation,slot:Slot)=>s.add(new T.TorusGeometry(1,.070,6,fine?28:10),{...put(slot,0,color),at:place(0,shoulder+.024,.006,.098*girth,.092*girth,.085,Math.PI/2+.20)})
  if (id!=='girl' && id!=='mum') band(hip+hem-.002,hip+hem+.022,.002,1,0xf2f0ec)
  const collar=()=>{ for (const side of [-1,1]) {
    panel(shoulder-.040,shoulder+.058,t=>{ const inner=.05+.42*t,outer=.10+1.05*T.MathUtils.smoothstep(t,.05,.85);return side>0?[inner,outer]:[-outer,-inner] },.012,1,0xf4f0e8,5,4)
    s.add(capsule([cloth(shoulder+.052,side*.40,.010),cloth(shoulder+.066,side*1.2,.010),cloth(shoulder+.070,side*2.2,.010),cloth(shoulder+.070,side*Math.PI,.010)],[.006,.009,.010,.010],6),put(1,0,0xf4f0e8))
  } }
  if (id==='grandpa') {
    // Open neck, and a flat collar whose points lie on the chest.
    panel(shoulder-.056,shoulder+.004,t=>[-.03-.62*t,.03+.62*t],.004,0,0xecd2c8,4,8)
    panel(shoulder-.165,shoulder-.050,strip(.13),.007,1,0xf6f2ea,3,2)
    for (const side of [-1,1]) panel(shoulder-.061,shoulder+.034,t=>{ const inner=.06+.62*t,outer=.545+.76*t;return side>0?[inner,outer]:[-outer,-inner] },.010,1,0xdfd9cc,6,5)
    for (const side of [-1,1]) {
      panel(shoulder-.056,shoulder+.034,t=>{ const inner=.07+.62*t,outer=.52+.75*t;return side>0?[inner,outer]:[-outer,-inner] },.019,1,0xffffff,6,5)
      s.add(capsule([1.0,1.5,2.0,2.6,Math.PI].map(a=>cloth(shoulder+.022,side*a,.006)),[.012,.014,.014,.014,.014],7),put(1,0,0xfaf6ee))
    }
    panel(hip+long*.52,hip+long*.74,strip(.24,.62),.007,1,0xf7f4ee,2,4)
    panel(hip+long*.71,hip+long*.745,strip(.25,.62),.010,1,0xeee8dc,1,4)
    for (const y of [.085,.130]) button(0xc9bb98,shoulder-y,0,.012,.008)
  } else if (id==='grandma') {
    // Five-petal blossoms scattered over the cotton.
    const random=seeded(23),turned=new T.Vector3(),count=fine?66:22
    for (let i=0;i<count;i++) {
      const y=hip+hem+.045+(i+.5)/count*(long-hem-.06),a=i*2.399+random()*.4,tone=new T.Color(petals[i%4]),r=.021+random()*.015
      if (Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<.14) continue
      const p=cloth(y,a,.0045),flower:number[]=[]
      turned.copy(cloth(y,a+.1)).sub(cloth(y,a-.1)).normalize()
      const above=v(0,1,0)
      for (let k=0;k<20;k++) {
        const tip=(n:number)=>{ const angle=n/20*Math.PI*2+i,reach=r*(.50+.55*Math.abs(Math.cos((angle-i)*2.5)));return p.clone().addScaledVector(turned,Math.cos(angle)*reach).addScaledVector(above,Math.sin(angle)*reach) }
        flower.push(...p.toArray(),...tip(k).toArray(),...tip(k+1).toArray())
      }
      const geometry=new T.BufferGeometry()
      geometry.setAttribute('position',new T.Float32BufferAttribute(flower,3))
      geometry.computeVertexNormals()
      s.add(geometry,put(3,0,tone))
      s.add(new T.OctahedronGeometry(.007),{...put(3,0,0xf8dc83),at:place(p.x,p.y,p.z)})
    }
    panel(hip+hem,shoulder+.02,strip(.050),.005,1,0xefe8df,6,2)
    for (let i=0;i<5;i++) button(0xe9dcc4,shoulder-.030-i*.105,0,.010,.009)
    neckline(0xe6dccb,1)
  } else if (id==='dad') {
    neckline(0xdedede,1)
  } else if (id==='mum') {
    // Open cardigan over a white top.
    const open=.36
    panel(hip+hem-.055,shoulder+.030,t=>[open*(1-.25*t),Math.PI*2-open*(1-.25*t)],.014,1,white,10,seg)
    for (const side of [-1,1]) panel(hip+hem-.057,shoulder+.034,t=>{ const a=side*open*(1-.25*t);return [a-.055,a+.055] },.021,1,0xdcdcdc,8,2)
    panel(hip+hem-.060,hip+hem-.030,()=>[open,Math.PI*2-open],.020,1,0xdcdcdc,1,seg)
    for (const side of [-1,1]) { panel(hip+.010,hip+long*.26,strip(.24,side*.86),.022,1,0xeeeeee,2,4);panel(hip+long*.22,hip+long*.28,strip(.25,side*.86),.027,1,0xd6d6d6,1,4) }
    for (let i=0;i<3;i++) button(0xb98a68,hip+.06+i*.12,open*.94,.027,.011)
  } else if (id==='boy') {
    band(hip+long*.36,hip+long*.60,.005,3,0xf8efdc)
    panel(hip+.012,hip+long*.42,t=>[-.78+.30*t,.78-.30*t],.014,1,0xe6e6e6,4)
    s.add(tube([v(-.106,shoulder+.022,.050),v(-.104,shoulder+.050,-.060),v(0,shoulder+.036,-.140),v(.104,shoulder+.050,-.060),v(.106,shoulder+.022,.050),v(0,shoulder-.034,.122),v(-.106,shoulder+.022,.050)],[.026,.040,.058,.040,.026,.020,.026],10,.9),put(1,0,0xe8e8e8))
    for (const side of [-1,1]) {
      const from=cloth(shoulder-.012,side*.26,.020),to=cloth(shoulder-.105,side*.24,.014)
      s.add(tube([from,to],.0065,5),put(3,0,0xfff8ea))
      blob(3,0xf26a2b,to.x,to.y-.006,to.z,.009,.014,.009)
    }
  } else if (id==='girl') {
    if (pose==='stand') band(hip+hem+.022,hip+hem+.050,.004,3,0xfff4e2)
    else lap(put(1,0),1,1.18,1.95,.045)
    band(hip+long*.36,hip+long*.46,.006,3,0xfff4e2)
    // Round white collar in two halves.
    for (const side of [-1,1]) panel(shoulder-.006,shoulder+.054,t=>side>0?[.05+.10*(1-t)**3,Math.PI]:[-Math.PI,-.05-.10*(1-t)**3],.015,3,0xfff8ec,3,seg>>1)
    for (const y of [.075,.115]) button(0xfff4e2,shoulder-y,0,.008)
  } else if (id==='baker'||id==='barista') {
    const sells=id==='baker',apron=sells?0x3b6746:0x4b392e,trim=sells?0x30573a:0x3a2a21,stitch=sells?0x5d9a62:0x8d6446,low=pose==='stand'?hip-.27:hip-.02,waist=hip+long*.24,top=hip+long*.78
    collar()
    if (!sells) for (let i=-7;i<=7;i++) if (fine&&i) s.add(tube([.42,.60,.76,.90,1].map(q=>cloth(T.MathUtils.lerp(hip,shoulder+.004,q),i*.20,.0015)),.0026,3),put(1,0,0xa38f78))
    button(0xcabb9c,shoulder-.045,0,.010,.008)
    s.slot='acc_apron'
    lap(put(3,0,apron),1,1.16,1.40,.055)
    // Skirt wraps round, the bib narrows toward the chest.
    const tied=(waist-low)/(top-low)
    panel(low,top,t=>{ const half=t<tied?2.25-.20*t/tied:T.MathUtils.lerp(2.05,.60,T.MathUtils.smoothstep((t-tied)/(1-tied),0,.70));return [-half,half] },.017,3,apron,fine?15:8,seg)
    panel(waist-.016,waist+.012,()=>[2.0,Math.PI*2-2.0],.019,3,trim,1,seg)
    panel(low-.002,low+.016,strip(2.25),.019,3,trim,1,seg)
    panel(top-.020,top+.002,strip(.59),.022,3,trim,1)
    for (const side of [-1,1]) {
      s.add(tube([cloth(top-.02,side*.50,.022),cloth(shoulder-.02,side*.58,.018),v(side*.108*girth,shoulder+.050,.030),v(side*.100*girth,shoulder+.052,-.040),cloth(shoulder-.05,Math.PI-side*.60,.014),cloth(waist,Math.PI-side*.30,.016)],.015,6,.45),put(3,0,trim))
      if (!sells) { const ringAt=cloth(top-.012,side*.50,.030);s.add(new T.TorusGeometry(.014,.0035,5,12),{...put(3,0,0xc9a45c),at:place(ringAt.x,ringAt.y,ringAt.z,1,1,1,0,side*.5)}) }
      if (pose!=='stand') continue
      // Deep patch pockets with a turned edge and a stitched outline.
      const from=hip-.150,to=hip+.020,middle=side*.50,half=.31
      panel(from,to,strip(half,middle),.026,3,new T.Color(apron).multiplyScalar(1.10),3,6)
      panel(to-.022,to+.002,strip(half+.01,middle),.032,3,trim,1,6)
      if (fine) s.add(tube([cloth(to-.030,middle-half+.05,.029),cloth(from+.014,middle-half+.05,.029),cloth(from+.014,middle,.030),cloth(from+.014,middle+half-.05,.029),cloth(to-.030,middle+half-.05,.029)],.0024,4),put(3,0,stitch))
    }
    if (sells) panel(top-.085,top-.052,strip(.15,.28),.026,3,0xe3cd94,1,3)
    if (!sells) { panel(top-.165,top-.045,strip(.30),.024,3,new T.Color(apron).multiplyScalar(1.10),3,6);panel(top-.062,top-.043,strip(.31),.029,3,trim,1,6) }
  } else {
    // Backpack with a front pocket, a handle and padded straps over both shoulders.
    neckline(seam,1)
    s.slot='acc_backpack'
    s.add(loft([{y:-.02,rx:.120,rz:.070},{y:.03,rx:.160,rz:.105},{y:.28,rx:.156,rz:.102},{y:.40,rx:.120,rz:.076},{y:.44,rx:.060,rz:.036}],fine?14:8),{...put(3,0,0x30333b),at:place(0,hip+.06,-.225)})
    s.add(loft([{y:.03,rx:.090,rz:.030},{y:.06,rx:.116,rz:.044},{y:.18,rx:.112,rz:.044},{y:.21,rx:.090,rz:.030}],fine?12:8),{...put(3,0,0x444954),at:place(0,hip+.05,-.312)})
    s.add(tube([v(-.035,hip+.485,-.225),v(0,hip+.530,-.225),v(.035,hip+.485,-.225)],.010,5),put(3,0,0x5b6270))
    for (const side of [-1,1]) {
      const path=[v(side*.104,shoulder+.010,-.150),v(side*.116*girth,shoulder+.050,-.030),v(side*.120*girth,shoulder+.040,.050),cloth(shoulder-.050,side*.78,.016),cloth(hip+long*.62,side*.84,.016),cloth(hip+long*.36,side*1.04,.015),cloth(hip+long*.22,side*1.75,.012)]
      s.add(tube(path,[.024,.034,.034,.034,.032,.024,.016],fine?10:6,.45),put(3,0,0x30333b))
      if (fine) {
        // Raised webbing, a slider and the loose end below it.
        s.add(tube([cloth(shoulder-.030,side*.74,.034),cloth(hip+long*.72,side*.80,.034),cloth(hip+long*.55,side*.88,.032)],.011,6,.4),put(3,0,0x51565f))
        const clip=cloth(hip+long*.60,side*.855,.036)
        s.add(ball,{...put(3,0,0x1f2126),at:place(clip.x,clip.y,clip.z,.030,.013,.011,0,side*.8)})
        s.add(tube([cloth(hip+long*.50,side*.92,.030),cloth(hip+long*.40,side*.88,.022)],.0060,5,.4),put(3,0,0x51565f))
      }
    }
  }
  s.slot='body'
  if (!sculpted) s.add(tube([v(0,shoulder-.005,0),v(0,shoulder+.030,.002),v(0,shoulder+.062,.004),v(0,head-.12,.006)],[.098,.082,.066,.064].map(k=>k*Math.sqrt(girth)*(kid?.92:1)),r),put(0,0))

  // Arms. Points are shoulder, elbow and wrist.
  const sleeve={grandpa:.46,grandma:.92,dad:.46,mum:.93,boy:1,girl:.34,baker:.44,barista:.50,cyclist:.46}[id]
  const upper=kid?.17:.255,fore=kid?.15:.235,thick=(kid?.98:1.18)*Math.sqrt(girth)
  /** Palm, four fingers and a thumb. The far crowd gets a mitten. */
  const hand=(palm:T.Vector3,out:T.Vector3,side:number,part:number,grasp:'rest'|'open'|'fist'|'grip'|'tray')=>{
    const normal=grasp==='open'?v(0,0,1):grasp==='tray'?v(-side*.35,1,0):Math.abs(out.z)>.7?v(-side*.5,-1,0):v(-side,0,.25)
    normal.addScaledVector(out,-normal.dot(out)).normalize()
    const wide=normal.clone().cross(out).normalize()
    if (wide.dot(grasp==='open'?v(-side,0,0):v(0,.4,1))<0) wide.negate()
    if (fine && (grasp==='rest'||grasp==='open'||grasp==='fist')) {
      const k=thick*.96/500,wrist=palm.clone().addScaledVector(out,-.040*thick)
      const seat=new T.Matrix4().makeBasis(normal.clone().multiplyScalar(k),out.clone().multiplyScalar(-k),wide.clone().multiplyScalar(k)).setPosition(wrist)
      s.add(limbPieces(grasp==='rest'?'relaxed':grasp,close)[0].geometry,{...put(0,part),at:seat})
      return
    }
    const on=(o:number,a:number,n:number)=>palm.clone().addScaledVector(out,o*thick).addScaledVector(wide,a*thick).addScaledVector(normal,n*thick)
    const body=new T.Matrix4().makeBasis(wide.clone().multiplyScalar(.036*thick),out.clone().multiplyScalar(.043*thick),normal.clone().multiplyScalar(.023*thick)).setPosition(on(.004,0,0))
    s.add(ball,{...put(0,part),at:body})
    if (!fine||grasp==='grip') { if (!fine) blob(0,white,on(.040,0,.01).x,on(.040,0,.01).y,on(.040,0,.01).z,.032*thick,.032*thick,.032*thick,part);return }
    const finger=(points:T.Vector3[],radius:number)=>s.add(capsule(points,radius*thick,7),put(0,part,0xfff1ec))
    for (let i=0;i<4;i++) {
      const a=.027-i*.018,long=[.038,.045,.041,.031][i]
      finger(grasp==='open'?[on(.034,a,0),on(.034+long*.7,a*1.45,.002),on(.034+long*1.3,a*1.9,.006)]
        :grasp==='fist'?[on(.030,a,-.004),on(.054,a,.006),on(.050,a,.032),on(.026,a,.036)]
        :[on(.034,a,0),on(.034+long*.6,a,.005),on(.034+long*1.1,a*.94,.020)],[.0102,.0106,.0102,.0090][i])
    }
    finger(grasp==='open'?[on(-.010,.028,.004),on(.012,.052,.008),on(.030,.070,.008)]:grasp==='fist'?[on(-.004,.028,.010),on(.022,.030,.036),on(.034,.010,.044)]:[on(-.010,.026,.006),on(.016,.040,.016),on(.040,.038,.022)],.0116)
  }
  /** Fingers closed round an upright thing of the given radius. */
  const grip=(palm:T.Vector3,x:number,y:number,z:number,radius:number,side:number,part:number)=>{
    if (!fine) return
    s.slot='body'
    const start=Math.atan2(palm.x-x,palm.z-z),reach=radius+.008*thick
    const arc=(height:number,angles:number[],r:number)=>s.add(capsule(angles.map((a,i)=>i?v(x+Math.sin(start+a)*reach,y+height,z+Math.cos(start+a)*reach):v(palm.x,y+height,palm.z).lerp(v(x+Math.sin(start+a)*reach,y+height,z+Math.cos(start+a)*reach),.6)),r*thick,7),put(0,part,0xfff1ec))
    const turn=Math.sign(Math.sin(start+.01))||-side
    for (let i=0;i<4;i++) arc((.026-i*.0185)*thick,[.4,.95,1.5,2.05-(i===3?.25:0)].map(a=>-turn*a),.0108)
    arc(.040*thick,[.5,1.1,1.7].map(a=>turn*a),.0118)
  }
  const arm=(side:number,elbow:T.Vector3,wrist:T.Vector3,part:number,grasp:'rest'|'open'|'fist'|'grip'|'pocket'|'tray'='rest')=>{
    const root=v(side*across*(kid?.87:.83),shoulder-(kid?.056:.074),0),bend=root.clone().add(elbow),tip=root.clone().add(wrist)
    s.slot='body';s.limb=side>0?'armL':'armR'
    if (cut?.follow) [root,bend,tip].forEach((p,i)=>p.copy(cut.follow![s.limb][i]))
    if (cut) cut.joints[s.limb]=[root,bend,tip]
    if (cut?.follow) {
      s.add(capsule([root.clone().lerp(bend,.70),bend,tip],[.026,.034,.024].map(k=>k*thick),12),put(0,part))
      return tip
    }
    if (cut?.base) s.add(capsule([root.clone().add(v(-side*.030,.010,0)),root,bend.clone().lerp(root,.6)],[.040,.045,.042].map(k=>k*thick),12),put(0,part))
    const along=(t:number)=>t<.5?root.clone().lerp(bend,t*2):bend.clone().lerp(tip,t*2-1)
    const fabric:Slot=id==='girl'?3:1,hue=id==='girl'?0xfff8ec:white
    // The sleeve starts as a dome over the shoulder, so there is no seam.
    const axis=elbow.clone().normalize(),dome=[1,.72,.36].map(k=>root.clone().add(v(-side*k*.092,k*(1.5-.5*k)*.046,0)).addScaledVector(axis,-k*k*.004*thick)),round=[.76,.95,1.02].map(k=>k*.052*thick)
    s.add(tube([along(.2),along(.5),along(.72),along(1)],[.040*thick,.037*thick,.037*thick,.027*thick],r),put(0,part))
    s.slot='top'
    const spine=sleeve>.6?[...dome,along(0),along(.28),along(.5),along(sleeve)]:[...dome,along(0),along(sleeve*.55),along(sleeve)],width=sleeve>.6?[...round,.054,.057,.055,.052]:[...round,.054,.060,.067]
    // Extra rings along a curve, so the shoulder bends softly.
    const curve=new T.CatmullRomCurve3(spine,false,'centripetal'),parts=(spine.length-1)*(close?4:fine?2:1),at=(i:number)=>i/parts*(spine.length-1)
    s.add(tube(Array.from({length:parts+1},(_,i)=>curve.getPoint(i/parts)),Array.from({length:parts+1},(_,i)=>{ const j=Math.min(spine.length-2,Math.floor(at(i))),t=at(i)-j,w=(k:number)=>k<3?width[k]:width[k]*thick;return T.MathUtils.lerp(w(j),w(j+1),t*t*(3-2*t)) }),r),put(fabric,part,hue))
    // The vendor's shirt is striped down the sleeve too.
    if (fine && id==='barista') {
      const wide=axis.clone().cross(v(0,0,1)).normalize(),front=wide.clone().cross(axis).normalize()
      for (let k=0;k<8;k++) { const a=k/8*Math.PI*2+.2,rim=wide.clone().multiplyScalar(Math.cos(a)).addScaledVector(front,Math.sin(a));s.add(tube([[.06,.0570],[.5,.0615],[.92,.0685]].map(([q,w])=>along(sleeve*q).addScaledVector(rim,w*thick)),.0026,3),put(1,part,0xa38f78)) }
    }
    // Cuff.
    s.add(tube([along(sleeve-.07),along(Math.min(1,sleeve+.006))],(sleeve>.6?.055:.0685)*thick,r),put(fabric,part,id==='girl'?0xf1e6d2:0xf4f2ee))
    s.slot='body'
    const out=tip.clone().sub(bend).normalize(),palm=tip.clone().addScaledVector(out,.038*thick)
    if (fine && grasp!=='pocket') s.add(capsule([bend.clone().lerp(tip,.72),tip,tip.clone().lerp(palm,.75)],[.0300*thick,.0275*thick,.0265*thick],r),put(0,part))
    if (grasp!=='pocket') hand(palm,out,side,part,grasp)
    return palm
  }
  const hang=(side:number)=>pose==='stand'?arm(side,v(side*.045,-upper,.004),v(side*.050,-upper-fore*.96,.055),side)
    :arm(side,v(side*.060,-upper*.92,.040),v(side*-.010,-upper-fore*.42,.210),side)
  if (cut?.neutral) { hang(-1);hang(1) }
  else if (rides) {
    for (const side of [-1,1]) pose==='cycle'?arm(side,v(side*.085,-.235,.090),v(side*.070,-.355,.300),0,'fist'):arm(side,v(side*.105,-.210,.170),v(side*.110,-.235,.460),0,'fist')
  } else if (id==='grandpa') {
    hang(1)
    if (pose==='stand') {
      const palm=arm(-1,v(-.095,-.225,.030),v(-.115,-.400,.155),0,'fist')
      s.slot='acc_cane'
      s.add(tube([v(palm.x-.004,.012,palm.z+.030),v(palm.x,palm.y+.020,palm.z+.005)],.013,9),put(3,0,0x4d2f20))
      s.add(capsule(Array.from({length:14},(_,i)=>{ const a=-.35+i/13*3.5;return v(palm.x-.034+.036*Math.cos(a),palm.y+(i<2?.004+i*.010:.022+.034*Math.sin(a)),palm.z+.010) }),.0150,9),put(3,0,0x4d2f20))
      s.add(tube([v(palm.x-.001,palm.y-.075,palm.z+.007),v(palm.x-.001,palm.y-.052,palm.z+.007)],.0165,9),put(3,0,0x2f1d14))
      blob(3,0x2f2a2a,palm.x-.004,.014,palm.z+.030,.019,.016,.019)
    } else hang(-1)
  } else if (id==='grandma') {
    hang(1)
    const palm=arm(-1,v(-.085,-.215,.050),v(-.115,-.055,.190),-3,'grip')
    held(s,'fan',palm.x-.01,palm.y+.01,palm.z+.035,-3)
    grip(palm,palm.x-.01,palm.y+.004,palm.z+.035,.012,-1,-3)
  } else if (id==='dad'||id==='barista') {
    const high=id==='barista'
    const palm=arm(-1,high?v(-.105,-.215,.055):v(-.070,-.235,.040),high?v(-.185,-.010,.190):v(.045,-.170,.205),high?-3:0,'grip')
    held(s,'cup',palm.x+.014,palm.y+.030,palm.z+.060,high?-3:0)
    grip(palm,palm.x+.014,palm.y+.012,palm.z+.060,.052,-1,high?-3:0)
    if (pose==='stand') {
      const rest=v(across*.83,shoulder-.074,0),into=high?cloth(hip+.040,.62,.024):v(.178*girth,hip-.055,.142)
      arm(1,high?v(.150,-.205,.010):v(.088,-.232,-.010),into.clone().sub(rest),0,'pocket')
      // Back of the hand going in, and the edge of the pocket across it.
      const deep=high?cloth(hip+.008,.55,.022):v(.160*girth,hip-.100,.118)
      s.add(capsule([into,into.clone().lerp(deep,.5),deep],[.030*thick,.034*thick,.030*thick],fine?10:6),put(0,0))
      if (!high) s.add(capsule([v(.110*girth,hip-.098,.128),v(.158*girth,hip-.118,.136),v(.200*girth,hip-.098,.090)],.011,6),put(3,0,0x86693f))
    }
    else hang(1)
  } else if (id==='mum') { hang(-1);arm(1,v(.115,-.205,.040),v(.205,.020,.130),3,'open') }
  else if (id==='boy') {
    arm(-1,v(-.110,-.125,.010),v(-.215,-.225,.050),-1,'open')
    const palm=arm(1,v(.130,-.060,.030),v(.205,.090,.060),3,'grip')
    held(s,'flag',palm.x,palm.y,palm.z+.030,3)
    grip(palm,palm.x,palm.y,palm.z+.030,.011,1,3)
  } else if (id==='girl') {
    arm(-1,v(-.120,-.105,.010),v(-.215,-.215,.050),-1,'open')
    const palm=arm(1,v(.120,-.080,.040),v(.190,.055,.085),3,'grip')
    held(s,'pom',palm.x,palm.y+.01,palm.z+.030,3)
    grip(palm,palm.x,palm.y,palm.z+.030,.012,1,3)
  } else if (id==='baker') {
    for (const side of [-1,1]) arm(side,v(side*.090,-.215,-.005),v(side*.070,-.262,.205),0,'tray')
    const y=shoulder-.272,z=.310
    s.slot='acc_tray';s.limb=''
    s.box(0,y,z,.46,.018,.24,0x74797d,0,0,0,[3,0])
    for (const dz of [-.12,.12]) s.box(0,y+.008,z+dz,.47,.024,.012,0x8b9195,0,0,0,[3,0])
    for (const dx of [-.23,.23]) s.box(dx,y+.008,z,.012,.024,.24,0x8b9195,0,0,0,[3,0])
    for (let i=0;i<7;i++) {
      const x=(i<4?-.156+i*.104:-.104+(i-4)*.104),back=i<4?.052:-.050
      s.add(ball,{at:place(x,y+.046,z+back,.049,.042,.056,0,i),data:[3,0],color:(p,out)=>{ out.set(0x8a4c20).lerp(new T.Color(0xbf7c38),T.MathUtils.smoothstep(p.y-y,.030,.075)) }})
    }
  } else {
    // Cyclist: one hand on the strap, the helmet in the other.
    arm(1,v(.075,-.215,.060),v(-.004,-.105,.135),0,'fist')
    const palm=pose==='stand'?arm(-1,v(-.045,-upper,.004),v(-.050,-upper-fore*.96,.055),-1,'fist'):hang(-1)
    if (pose==='stand') held(s,'helmet',palm.x-.02,palm.y,palm.z,-1)
  }

  // Head.
  s.slot='head';s.limb='head'
  if (isSculpted(id) && sculpted) {
    addHead()
    return s.occlude(.60)
  }
  const jaw={grandpa:1.05,grandma:1.02,dad:1.05,mum:.93,boy:1.0,girl:1.0,baker:.94,barista:1.07,cyclist:1.01}[id],stubble=id==='barista'
  const hx=(kid?.158:.153)*size,hy=.180*size,hz=.158*size,at=place(0,head+(kid?.008:id==='grandma'||id==='mum'||id==='baker'?.010:.016),.012,kid?1.24:1.12),first=s.count,old=id==='grandpa'||id==='grandma'
  const local=(...a:Parameters<typeof place>)=>at.clone().multiply(place(...a))
  const skull=new T.SphereGeometry(1,close?48:fine?26:14,close?36:fine?18:10),position=skull.getAttribute('position'),normal=skull.getAttribute('normal'),p=new T.Vector3()
  const bump=(x:number,y:number,wide:number,tall:number)=>Math.exp(-((x/wide)**2+(y/tall)**2)),squeeze=id==='barista'?.80:1
  /** Distance from the middle of the nearer eye, 1 at the rim of the eyeball. */
  const eyeAt=(x:number,y:number)=>((Math.abs(x)-.062)/.044)**2+((y+.021)/.035)**2,sunk=id==='grandma'?.005:.0115
  /** Brow ridge, cheekbones and chin, in metres in front of the plain skull. */
  const relief=(x:number,y:number)=>.0040*bump(x,y-.040,.105,.020)+.0055*bump(Math.abs(x)-.078,y+.062,.034,.032)+.0060*bump(x,y+.160,.045,.026)
  const shape=(q:T.Vector3,grow=1)=>{ const low=Math.max(0,-q.y),fx=q.x*hx/size,fy=q.y*hy/size,depth=T.MathUtils.smoothstep(q.z,0,.35)*(relief(fx,fy)-sunk*Math.exp(-eyeAt(fx,fy)))*size/hz;q.z+=depth;q.set(q.x*hx*(1+(kid?.05:.03)*Math.exp(-((q.y+.28)**2)*6))*T.MathUtils.lerp(1,jaw,T.MathUtils.smoothstep(low,.2,.8))*(1+(stubble?.07:.04)*T.MathUtils.smoothstep(low,.35,.85)+(kid?.030:id==='grandpa'||id==='dad'||id==='barista'||id==='cyclist'?.055:.040)*Math.exp(-((q.y+.64)**2)*12))*grow,q.y*hy*(1-(kid?.065:.015)*T.MathUtils.smoothstep(low,.6,1))*grow,q.z*hz*(q.z>0?1:1.03-.20*low)*grow);return q }
  for (let i=0;i<position.count;i++) { p.fromBufferAttribute(position,i);normal.setXYZ(i,p.x,p.y*.7,p.z);shape(p);position.setXYZ(i,p.x,p.y,p.z) }
  if (fine) {
    // Half of the light follows the carved face, half a plain ball, so it stays soft.
    const round=normal.clone();skull.computeVertexNormals()
    for (let i=0;i<round.count;i++) { p.fromBufferAttribute(round,i).normalize().multiplyScalar(.45);normal.setXYZ(i,p.x+normal.getX(i)*.55,p.y+normal.getY(i)*.55,p.z+normal.getZ(i)*.55) }
  }
  const shade=new T.Color(0x80828a),back=at.clone().invert()
  s.add(skull,{...put(0,0),at,color:(q,out)=>{
    out.set(white)
    if (fine) {
      const f=q.clone().applyMatrix4(back),dim=.62*T.MathUtils.smoothstep(-f.y/hy,.52,1.0)+.62*T.MathUtils.smoothstep(Math.abs(f.x)/hx,.50,1.0)*T.MathUtils.smoothstep(f.z/hz,-.2,.3)
      const flush=.16*Math.exp(-(((Math.abs(f.x)-.088*size)/(.040*size))**2+((f.y+.058*size)/(.032*size))**2))
      out.setRGB(1-.12*dim,1-.29*dim-flush,1-.34*dim-flush)
    }
    // A day's beard along the jaw and over the lip.
    if (stubble) { const f=q.clone().applyMatrix4(back);const jawline=T.MathUtils.smoothstep(-f.y,.088,.128),cheek=T.MathUtils.smoothstep(-f.y,.045,.085)*T.MathUtils.smoothstep(Math.abs(f.x),.070,.110),lip=Math.exp(-(((f.y+.074)/.011)**2))*(1-T.MathUtils.smoothstep(Math.abs(f.x),.040,.065));out.lerp(shade,.74*Math.max(jawline,cheek,lip)*T.MathUtils.smoothstep(f.z,-.02,.05)) }
  }})
  /** Follows the skull, and arches over the eyeball inside its socket. */
  const onFace=(x:number,y:number,k=1.0)=>{ const r=eyeAt(x,y),sink=sunk*Math.exp(-r),dome=r<1?Math.min(sink,.0135*(1-Math.sqrt(1-r))):sink;return v(x*size,y*size,hz*k*Math.sqrt(Math.max(.03,1-(x*size/hx/1.03)**2-(y*size/hy)**2))+(relief(x,y)-dome)*size) }
  const ink=0x3a2420
  /** Flat painted shape that follows the face. The rim can fade to another colour. */
  const decal=(outline:[number,number][],k:number,slot:Slot,color:T.ColorRepresentation,rim=color)=>{
    const count=outline.length,cx=outline.reduce((sum,q)=>sum+q[0],0)/count,cy=outline.reduce((sum,q)=>sum+q[1],0)/count,middle=onFace(cx,cy,k)
    const positions=[...middle.toArray()],index:number[]=[],inner=new T.Color(color),outer=new T.Color(rim)
    for (const [x,y] of outline) positions.push(...onFace(x,y,k).toArray())
    // A ring halfway keeps wide shapes on the curve of the face.
    for (const [x,y] of outline) positions.push(...onFace((x+cx)/2,(y+cy)/2,k).toArray())
    for (let i=0;i<count;i++) { const next=(i+1)%count,a=i+1,b=next+1,c=a+count,d=b+count;index.push(0,c,d,c,a,b,c,b,d) }
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    geometry.setIndex(index)
    geometry.computeVertexNormals()
    let i=0
    s.add(geometry,{...put(slot,0),at,color:(_,out)=>{ if (!i) out.copy(inner);else if (i>count) out.lerpColors(inner,outer,.5);else out.copy(outer);i++ }})
  }
  const oval=(x:number,y:number,rx:number,ry=rx,count=fine?18:9):[number,number][]=>Array.from({length:count},(_,i)=>{ const a=i/count*Math.PI*2;return [x+Math.cos(a)*rx,y+Math.sin(a)*ry] })
  const stroke=(points:[number,number][],radius:number,color:T.ColorRepresentation,k=1.012,slot:Slot=3)=>s.add(tube(points.map(([x,y])=>onFace(x,y,k)),points.map((_,i)=>radius*size*(i&&i<points.length-1?1:.45)),5,.6),{...put(slot,0,color),at})
  const crease=new T.Color(0xf2d8cc),wink=id==='grandma',eye=id==='grandpa'?.72:id==='dad'||id==='barista'||id==='cyclist'?.86:1
  const almond=(side:number,grow=1)=>{
    const open=(old?.82:1)*squeeze,half:[number,number][]=[[-.031,-.008],[-.026,.010*open],[-.015,.021*open],[.000,.026*open],[.015,.022*open],[.026,.011*open],[.031,-.003],[.024,-.017],[.010,-.024],[-.008,-.024],[-.023,-.018]]
    const placed=half.map(([x,y]):[number,number]=>[side*(.063+x*grow*1.09*eye),-.021+y*grow*.93*eye])
    return side>0?placed.reverse():placed
  }
  for (const side of [-1,1]) {
    // Ear: a round shell with a rolled rim and a warm hollow. Mum's hair covers hers.
    const ear=local(side*hx*(id==='mum'?.90:1.075),-.034*size,.008*size,size*1.06,size*1.03,size*1.06,0,side*-.80,side*-.08)
    s.add(ball,{...put(0,0),at:ear.clone().multiply(place(-side*.005,0,0,.026,.046,.038))})
    if (fine) s.add(new T.TorusGeometry(1,.29,8,20).rotateY(Math.PI/2),{...put(0,0),at:ear.clone().multiply(place(side*.010,.001,0,.028,.038,.029))})
    s.add(ball,{...put(0,0,0xf0cfc4),at:ear.clone().multiply(place(side*.012,.001,.002,.006,.028,.020))})
    if (wink) {
      stroke([[side*.034,-.022],[side*.046,-.008],[side*.062,-.003],[side*.078,-.009],[side*.090,-.024]],.0050,ink,1.02)
      for (const [x,y] of [[.100,-.016],[.101,-.028]]) stroke([[side*.090,-.022],[side*x,y]],.0022,crease,1.012,0)
    } else {
      s.slot=side>0?'eye_l':'eye_r'
      decal(almond(side),1.020,3,0xfffdf8)
      decal(oval(side*.061,-.021,.0212*eye,(old?.0194:.0218)*eye),1.028,3,0x24130e,0x3a2015)
      decal(oval(side*.061,-.021-.003*eye,.0172*eye,.0168*eye),1.034,3,0x1e100d,0x42261a)
      decal(oval(side*.061,-.020,.0108*eye,.0112*eye),1.039,3,0x120b0c)
      decal(oval(side*.061-.007*eye,-.021+.009*eye,.0058*eye,.0060*eye,fine?10:6),1.046,3,white)
      s.slot='head'
      const lid=almond(side,1.04).filter(([,y])=>y>-.024).sort((a,b)=>Math.abs(a[0])-Math.abs(b[0]))
      stroke(lid,id==='mum'||id==='girl'||id==='baker'?.0050:.0040,ink,1.034)
      // A thick lid folds over the top of the eyeball, a thinner one closes it below.
      if (fine) { stroke(almond(side,1.24).filter(([,y])=>y>-.012).sort((a,b)=>a[0]-b[0]),old?.0058:.0046,0xfbeae2,1.038,0);if (old) stroke(almond(side,1.16).filter(([,y])=>y<-.030).sort((a,b)=>a[0]-b[0]),.0026,0xf7ded3,1.024,0) }
      if (fine) stroke(almond(side,1.05).filter(([,y])=>y<-.024).sort((a,b)=>a[0]-b[0]),.0014,0xf3d8ca,1.024,0)
      if (id==='mum'||id==='girl'||id==='baker') for (const [x,y] of [[.100,-.001],[.096,.008]]) stroke([[side*.088,-.012],[side*x,y]],.0024,ink,1.034)
    }
    if (!fine) decal(oval(side*.088,-.062,.030,.022),1.028,0,0xffd4c9,white)
    // Brows are small tufts of hair.
    const heavy=id==='barista'?2.2:id==='grandpa'?1.9:id==='dad'||id==='cyclist'?1.65:id==='boy'?1.15:id==='girl'?.85:.85,rise=(old?.030:.034)+(id==='barista'?-.002:0)
    s.add(strand((stubble?[onFace(side*.026,rise+.003,1.03),onFace(side*.050,rise+.008,1.035),onFace(side*.076,rise+.009,1.035),onFace(side*.104,rise-.003,1.025)]:[onFace(side*.030,rise+(kid?.012:.006),1.025),onFace(side*.050,rise+(kid?.017:.012),1.03),onFace(side*.072,rise+(kid?.014:.010),1.03),onFace(side*.098,rise-.006,1.02)]).map(q=>q),.0085*heavy*size,.0050*size,.1,fine?6:4,6,.12),{...put(2,0,old?0xf4f2ee:0x9a9090),at})
  }
  const noseSize=id==='barista'?1.12:id==='grandpa'?1.24:id==='dad'?1.14:id==='cyclist'?1.06:kid?.88:.98
  const bridge=kid?.35:id==='barista'||id==='dad'||id==='cyclist'||id==='grandpa'?1.25:.75
  const {geometry:nose,tint}=noseSheet((x,y)=>onFace(x,y,1),-.055,noseSize,bridge,close?26:fine?16:8),warmth=new T.Color(.80,.50,.42)
  s.add(nose,{...put(0,0),at,color:(_,out,i)=>out.set(white).lerp(warmth,.80*tint[i])})
  if (old) for (const side of [-1,1]) stroke([[side*.032,-.056],[side*.044,-.063],[side*.053,-.072],[side*.059,-.083],[side*.060,-.094]],.0022,crease,1.010,0)
  if (old&&fine) {
    const soft=0xf4dccf
    for (const side of [-1,1]) {
      for (const [x1,y1,x2,y2] of [[.104,-.012,.116,-.005],[.104,-.028,.116,-.033]]) stroke([[side*x1,y1],[side*(x1+x2)/2,(y1+y2)/2],[side*x2,y2]],.0017,soft,1.006,0)
    }
    stroke([[-.036,.094],[-.012,.097],[.014,.097],[.036,.094]],.0017,soft,1.004,0)
  }
  if (old) for (const y of [.068,.080]) stroke([[-.045,y-.004],[-.015,y],[.018,y],[.045,y-.004]],.0020,crease,1.006,0)
  if (id==='grandpa') for (const side of [-1,1]) s.add(strand([onFace(side*-.003,-.0735,1.03),onFace(side*.020,-.0725,1.04),onFace(side*.040,-.077,1.035),onFace(side*.060,-.088,1.015)],.0088*size,.0040*size,.12,7,8,.14),{...put(2,0,0xc9beb2),at})
  const smile=(w:number,y:number,sag:number)=>Array.from({length:11},(_,i):[number,number]=>{ const t=i/5-1;return [w*t,y-sag*(1-t*t)] })
  if (old||id==='cyclist'||id==='dad') {
    stroke(smile(.040,-.108,.006),.0042,0xf8d9ce,1.006,0);stroke(smile(.056,-.084,.015),.0030,0x7d4335,1.018)
  } else {
    const curve=(k:number,w:number,top:number,drop:number)=>{
      const outline:[number,number][]=[]
      for (let i=0;i<=8;i++) { const t=i/8*2-1;outline.push([w*t,top+.006-.014*(1-t*t)]) }
      for (let i=1;i<8;i++) { const a=i/8*Math.PI;outline.push([w*Math.cos(a),top-drop*Math.sin(a)]) }
      return outline.reverse()
    }
    const w=kid?.054:stubble?.060:.054,drop=kid?.044:stubble?.030:.034
    decal(curve(0,w,-.082,drop),1.018,3,0x5e2224)
    if (!stubble) decal(oval(0,-.080-drop*.74,.020,.0075,10),1.026,3,0xe8705f)
    decal(curve(0,w*.90,-.0835,stubble?.021:.015),1.030,3,0xfffdf6)
    stroke(smile(w+.004,-.075,.014),.0026,0x7a352f,1.030)
  }

  s.slot='hair'
  // Hair, in the same bold shapes as the players.
  const shell=(front:number,nape:number,thick:number)=>{
    const geometry=new T.SphereGeometry(1,fine?26:16,fine?18:11),q=geometry.getAttribute('position')
    for (let i=0;i<q.count;i++) {
      p.fromBufferAttribute(q,i)
      const low=T.MathUtils.lerp(nape,front,T.MathUtils.smoothstep(p.z,-.10,.55)),cover=T.MathUtils.smoothstep(p.y,low-.07,low+.07)
      shape(p,T.MathUtils.lerp(.88,1+thick*1.25,cover))
      q.setXYZ(i,p.x,p.y,p.z)
    }
    geometry.computeVertexNormals()
    s.add(geometry,{...put(2,0,0xc4c0c0),at})
  }
  const random=seeded(id.length*31+7),smooth=T.MathUtils.smoothstep
  /** Combed surface with a smooth outline and fine lines. */
  const veil=(shape:Omit<Parameters<typeof comb>[0],'rx'|'ry'|'rz'>,loose=0,start=.26)=>{
    const {geometry,shade,wisps}=comb({rx:hx,ry:hy,rz:hz,seed:id.length,each:fine?5:3,rows:fine?8:4,...shape})
    s.add(geometry,{...put(2,0),grain:shape.clumps*9,at,color:(_,out,i)=>out.setScalar(Math.min(1.25,.36+shade(i)*.72))})
    if (close) for (const points of wisps(loose,start)) single(points,(.014+random()*.010)*size,.05,9,6)
  }
  /** Combed up from the forehead and over to one side. */
  const swept=(rise:number,reach:number)=>{
    for (const [x,up,k,w] of [[-.108,-.044,.45,.037],[-.074,-.016,.7,.043],[-.036,.000,.95,.046],[.004,.002,1.1,.046],[.042,-.008,1.1,.043],[.076,-.028,.85,.037]]) {
      const h=rise+up,o=reach*k
      lock([face(x,.098,1.07),v(x-.010,h-.044,.164),v(x+o*.3,h,.120),v(x+o*.8,h-.008,.068),v(x+o*1.10,h-.036,.022),v(x+o*1.24,h-.078,-.020)],w,.05)
    }
    for (const [x,z] of [[-.095,.020],[-.035,.028],[.030,.022],[-.075,-.050],[-.005,-.058],[.060,-.044],[-.045,-.110],[.030,-.110]]) lock([v(x,.140,z),v(x+.014,rise-.026,z-.008),v(x+.052,rise-.026,z-.036),v(x+.078,rise-.088,z-.074)],.046,.1)
  }
  /** Combed lock with dark grooves and a soft sheen where it bends. */
  const single=(points:T.Vector3[],width:number,tip:number,rows:number,radial:number)=>{
    const tone=.94+random()*.12
    s.add(strand(points,width*1.10,width*.66,tip,rows,radial,fine?.04:0),{...put(2,0),at,color:(_,out,i)=>{
      const row=Math.floor(i/(radial+1))/(rows+2)
      out.setScalar(tone*(fine&&i%(radial+1)%2?.95:1)*(.92+.34*Math.exp(-((row-.42)**2)/.016)))
    }})
  }
  /** A clump, up close with a thinner lock on either side that parts from it toward the tip. */
  const lock=(points:T.Vector3[],wide:number,tip=0,part=true)=>{
    const width=wide*size,split=part&&close&&wide>.024,last=points.length-1
    for (const q of points) q.multiplyScalar(size)
    single(points,split?width*.88:width,tip,close?13:fine?5:4,close?12:fine?6:4)
    if (!split) return
    const middle=points[Math.round(last/2)],out=middle.clone().normalize(),across=out.clone().cross(points[last].clone().sub(points[0])).normalize()
    for (const side of [-1,1]) {
      const spread=.34+random()*.30,short=.06+random()*.20
      const aside=points.map((q,i)=>q.clone().addScaledVector(across,side*width*(.40+spread*i/last)).addScaledVector(out,width*(.26-.16*i/last)))
      aside[last].lerp(aside[last-1],short)
      single(aside,width*.42,tip*.6,5,6)
    }
  }
  /** Short locks over the top of the head, all lying the same way. */
  const crown=(rise:number)=>{ for (const [x,z] of [[-.095,.020],[-.035,.028],[.030,.022],[-.075,-.050],[-.005,-.058],[.060,-.044],[-.045,-.110],[.030,-.110]]) lock([v(x,.140,z),v(x+.014,rise,z-.008),v(x+.056,rise-.002,z-.034),v(Math.min(.108,x+.092),rise-.052,z-.064)],.044,.1) }
  const nape=(low:number,wide=1.055,rows=2)=>{
    if (!close) return
    for (let row=0;row<rows;row++) for (let i=0;i<11-row;i++) {
      const a=Math.PI*(.66+.68*(i+.5*(row%2)+(random()-.5)*.35)/10),x=Math.sin(a)*hx/size*wide,z=Math.cos(a)*hz/size*wide,top=.160-row*.034-random()*.016,end=low+(rows-1-row)*.026+random()*.026,sway=.030*(random()-.5)
      const near=Math.sqrt(Math.max(.12,1-(top*size/hy)**2))
      lock([v(x*near,top,z*near),v(x*1.03,(top+end)/2+.018,z*1.03),v(x*1.035+sway,(top+end)/2-.026,z*1.035),v(x*.985+sway*2,end,z*.985)],.030+random()*.010,.04,false)
    }
  }
  const face=(x:number,y:number,k=1.08)=>{ const q=onFace(x,y,k);return q.divideScalar(size) }
  const fringe=(tips:[number,number,number][],top=.140,width=.036)=>{ for (const [x1,x2,y] of tips) lock([face(x1*.6,top,1.03),face(x1,(top+y)/2+.02,1.12),face(x2,y,1.09)],width) }
  if (pose==='ride') {
    // Half-shell helmet with a short peak and a chin strap.
    if (id==='mum') for (let i=0;i<13;i++) {
      const a=Math.PI*(.36+1.28*i/12),x=Math.sin(a)*.158,z=Math.cos(a)*.158
      lock([v(x*.98,.006,z*.98),v(x*1.10,-.050,z*1.08),v(x*1.15,-.120,z*1.10),v(x*1.05,-.196,z*1.04)],.044,.15)
    } else {
      shell(.46,-.46,.045)
      const low=id==='girl'||id==='baker'||id==='grandma'?-.120:-.058
      for (let i=0;i<13;i++) {
        const a=Math.PI*(.42+1.16*i/12),x=Math.sin(a)*.158,z=Math.cos(a)*.158
        lock([v(x*.98,.012,z*.98),v(x*1.06,-.018,z*1.05),v(x*1.02,low+(i%2)*.014,z*1.03)],.036,.1)
      }
    }
    const dome=new T.SphereGeometry(1,fine?22:14,fine?10:7,0,Math.PI*2,0,Math.PI*.52),cap=local(0,.022,-.010,1,1,1,-.10)
    s.add(dome,{...put(1,0),at:cap.clone().multiply(place(0,0,0,.196,.192,.198))})
    s.add(new T.TorusGeometry(1,.050,6,fine?24:14),{...put(3,0,0x2f3138),at:cap.clone().multiply(place(0,-.004,0,.193,.196,.22,Math.PI/2))})
    s.add(ball,{...put(3,0,0x2f3138),at:cap.clone().multiply(place(0,.012,.190,.120,.013,.060,.20))})
    for (const side of [-1,1]) s.add(tube([v(side*.176,.020,.030),v(side*.150,-.100,.050),v(0,-.190,.060)],.007,4),{...put(3,0,0x2f3138),at})
  } else if (id==='grandpa') {
    // Full silver hair combed back from a high forehead.
    shell(.76,-.24,.055)
    veil({off:1.11,from:1.16,to:Math.PI*2-1.16,clumps:15,tip:a=>-.012-.044*smooth(-Math.cos(a),0,1),notch:.010,flare:0,body:.04},12)
    nape(-.078)
    // One smooth sweep from a side parting, rolled up off the forehead, with full sides combed back over the ears.
    if (fine) {
      for (const side of [-1,1]) veil({off:1.17,from:side*1.02,to:side*2.1,clumps:4,tip:a=>.020-.050*smooth(Math.abs(a),1.05,1.5),lean:()=>side*.34,notch:.012,body:.045,flare:.03,rows:10},3)
    }
    // The front rolls up and over from the parting.
    if (fine) for (const [z,up,w] of [[-.110,-.022,.052],[-.066,-.004,.056],[-.020,.004,.058]]) lock([v(-.110,.120,z+.034),v(-.066,.186+up,z+.026),v(.008,.208+up,z+.012),v(.084,.182+up,z-.006),v(.140,.118+up,z-.022)],w,.1,false)
    if (fine) { // Three broad bands rolled up off the forehead, from the parting to the other temple.
      lock([face(-.078,.132,1.04),v(-.066,.184,.108),v(-.004,.206,.092),v(.074,.184,.066),v(.146,.122,.030)],.054,.08,false)
      lock([face(-.058,.136,1.04),v(-.034,.180,.128),v(.030,.196,.114),v(.098,.162,.094),v(.154,.098,.050)],.052,.08,false)
      lock([face(-.024,.138,1.04),v(.012,.172,.138),v(.066,.174,.126),v(.120,.138,.098),v(.154,.060,.062)],.042,.08,false)
      lock([face(-.084,.128,1.03),v(-.112,.150,.092),v(-.146,.104,.066),v(-.158,.040,.028)],.040,.1,false)
    }
    if (!fine) for (const [x,up,w] of [[-.100,-.030,.034],[-.066,-.008,.040],[-.026,.002,.042],[.018,.000,.042],[.060,-.012,.040],[.098,-.034,.034]]) lock([face(x,.122,1.03),v(x*1.10-.008,.168+up,.130-Math.abs(x)*.4),v(x*1.18-.022,.196+up,.076),v(x*1.22-.040,.180+up,.010)],w,.1)
    if (!fine) for (const side of [-1,1]) { lock([v(side*.108,.118,.110),v(side*.146,.106,.070),v(side*.164,.056,.026),v(side*.160,-.006,-.020)],.036,.15);lock([v(side*.132,.080,.082),v(side*.154,.050,.056),v(side*.160,.008,.030),v(side*.154,-.036,.010)],.024,.15) }
    s.slot='acc_glasses'
    for (const side of [-1,1]) {
      const c=onFace(side*.062,-.018,1.13),glass=local(c.x,c.y,c.z,1.12,1.02,1,0,side*.30)
      s.add(new T.TorusGeometry(.046*size,.0028*size,7,fine?28:12),{...put(3,0,0x5d4334),at:glass})
      if (cut) { s.slot='lens';s.add(new T.CircleGeometry(.0445*size,28),{...put(3,0),grain:-4,at:glass});s.slot='acc_glasses' }
      // A glint suggests the lens without covering the eyes.
      for (const [from,to,q] of [[2.0,2.7,.036],[2.2,2.5,.028]]) s.add(tube([0,.5,1].map(k=>{ const a=T.MathUtils.lerp(from,to,k);return v(Math.cos(a)*q,Math.sin(a)*q,.004) }),[.0006,.0021,.0006],4,.4),{...put(3,0,white),at:glass})
      s.add(tube([v(side*.102,-.010,.128),v(side*.166,-.010,.030),v(side*.170,-.012,-.010)],.0050,5),{...put(3,0,0x5d4334),at})
    }
    s.add(tube([onFace(-.022,-.012,1.17),onFace(0,-.006,1.18),onFace(.022,-.012,1.17)],.0050,5),{...put(3,0,0x5d4334),at})
  } else if (id==='grandma') {
    // Soft waves from a parting into a low bun.
    shell(.78,-.34,.050)
    for (const side of [-1,1]) veil({off:1.15,from:side*-.03,to:side*(Math.PI-.02),clumps:9,tip:a=>{ const b=Math.abs(a);return .124-.142*Math.min(1,b/1.15)**1.2-.050*smooth(b,1.1,2.2) },lean:a=>side*.26*(1-smooth(Math.abs(a),1.5,3)),notch:.004,body:.045,flare:.05},7)
    const bun=local(.128,-.105,-.110,1.05,.86,1.05,0,.7)
    s.add(ball,{...put(2,0,0xcfcfcf),at:bun.clone().multiply(place(0,0,0,.060,.058,.050))})
    if (fine) for (const [q,z] of [[.044,.018],[.026,.040]]) s.add(new T.TorusGeometry(q,.017,6,16),{...put(2,0,z>.03?white:0xdedede),at:bun.clone().multiply(place(0,0,z*.6))})
  } else if (id==='dad') {
    // Neat short crop, combed over from a side parting.
    shell(.60,-.26,.050)
    veil({off:1.09,from:1.10,to:Math.PI*2-1.10,clumps:17,tip:a=>.004-.050*smooth(-Math.cos(a),0,1),notch:.010,flare:0,body:.03},10)
    nape(-.074)
    // The top lies in broad overlapping bands from the parting, each ending in a point on the far side.
    for (const [z,up,w] of [[-.110,-.020,.050],[-.070,-.004,.052],[-.028,.004,.054],[.014,.004,.054]]) lock([v(-.104,.130,z+.030),v(-.060,.176+up,z+.022),v(.010,.192+up,z+.010),v(.084,.172+up,z-.006),v(.142,.122+up,z-.024)],w*.9,.08,false)
    lock([face(-.096,.092,1.03),v(-.128,.128,.094),v(-.150,.090,.066),v(-.156,.030,.050)],.034,.1,false)
    lock([face(-.092,.116,1.03),v(-.082,.164,.116),v(-.014,.194,.090),v(.066,.180,.068),v(.144,.146,.044)],.044,.05,false)
    lock([face(-.074,.120,1.03),v(-.052,.166,.134),v(.018,.186,.116),v(.092,.172,.094),v(.162,.146,.064)],.042,.03,false)
    lock([face(-.046,.124,1.03),v(-.014,.158,.146),v(.048,.170,.134),v(.112,.152,.110),v(.166,.122,.076)],.036,.03,false)
    lock([face(-.008,.126,1.03),v(.030,.146,.148),v(.080,.144,.134),v(.128,.114,.108),v(.158,.062,.074)],.028,.03,false)
    for (const side of [-1,1]) lock([v(side*.146,.050,.066),v(side*.157,.000,.058),v(side*.153,-.044,.056)],.015,.2)
  } else if (id==='barista') {
    // Tousled: short locks pushed up and away from the forehead.
    shell(.58,-.30,.055)
    veil({off:1.10,from:1.10,to:Math.PI*2-1.10,clumps:15,tip:a=>-.010-.050*smooth(-Math.cos(a),0,1),notch:.022,flare:0,body:.05},10)
    nape(-.092)
    crown(.176)
    // Broad waves that rise from the forehead and break over to one side, the tips flicking up.
    for (const [z,rise] of [[-.085,.176],[-.030,.196],[.025,.206]]) for (const [x,w] of [[-.098,.036],[-.056,.042],[-.012,.044],[.034,.042],[.076,.036]]) {
      const h=rise-Math.abs(x)*.24+random()*.012
      lock([v(x-.006,.128,z+.016),v(x-.010,h-.012,z+.018),v(x+.022,h+.022,z),v(x+.064,h+.016,z-.018),v(x+.090,h+.030+random()*.012,z-.030)],w,0,false)
    }
    for (const [x,up,w] of [[-.104,-.030,.034],[-.074,-.004,.040],[-.036,.010,.044],[.006,.014,.044],[.048,.006,.042],[.086,-.018,.036]]) lock([face(x,.104,1.03),v(x-.012,.150+up*.6,.156-Math.abs(x)*.35),v(x+.004,.196+up,.130-Math.abs(x)*.25),v(x+.046,.212+up,.098),v(x+.078,.206+up,.076),v(x+.100,.226+up,.062)],w,0,false)
    for (const side of [-1,1]) {
      lock([v(side*.146,.050,.066),v(side*.158,-.004,.058),v(side*.153,-.056,.056)],.017,.2)
    }
  } else if (id==='mum') {
    shell(.50,-.60,.060)
    veil({off:1.11,from:.84,to:Math.PI*2-.84,clumps:13,tip:()=>-.180,flare:.32,notch:.005,body:.032,tuck:.34,rows:fine?15:6},6,.68)
    for (const side of [-1,1]) lock([face(side*.104,.104,1.10),v(side*.162,.024,.104),v(side*.186,-.066,.092),v(side*.178,-.124,.082),v(side*.146,-.166,.072)],.032,.12)
    for (const side of [-1,1]) veil({off:1.13,from:side*.05-.10,to:side*1.0,clumps:4,tip:a=>.100-.135*smooth(Math.abs(a+.10),.15,.95),lean:()=>side*.14,notch:.014,body:.04})
    s.slot='acc_hat'
    const hat=local(0,.078,-.016,.98,1.02,.98,-.18)
    s.add(new T.LatheGeometry((fine?[[.178,.010],[.179,.040],[.177,.070],[.172,.096],[.162,.118],[.146,.134],[.122,.144],[.096,.150],[.070,.154],[.044,.157],[.0005,.158]]:[[.178,.010],[.176,.075],[.158,.128],[.100,.152],[.0005,.158]]).map(([a,b])=>new T.Vector2(a*(1-.10*Math.max(0,b/.158)**2),b*1.12)),fine?34:16),{...put(3,0,0xcda96f),grain:-3,at:hat})
    s.add(new T.LatheGeometry([[.182,.008],[.181,.046]].map(([a,b])=>new T.Vector2(a,b)),fine?26:16),{...put(3,0,0x94683a),at:hat})
    s.add(new T.LatheGeometry((fine?[[.176,.004],[.236,-.008],[.300,-.026],[.304,-.022],[.300,-.016],[.284,-.010],[.268,-.004],[.252,.001],[.236,.006],[.220,.010],[.204,.013],[.188,.016],[.176,.018]]:[[.176,.004],[.236,-.008],[.300,-.026],[.302,-.018],[.236,.006],[.176,.018]]).map(([a,b])=>new T.Vector2(a,b-.16*Math.max(0,a-.20))),fine?38:18),{...put(3,0,0xcda96f),grain:-3,at:hat})
  } else if (id==='boy') {
    shell(.50,-.30,.035)
    nape(-.070,1.11)
    // A mop that falls forward from the crown in points.
    veil({off:1.075,from:-Math.PI,to:Math.PI,clumps:19,tip:a=>.096-.105*smooth(Math.abs(a),.7,1.3)-.030*smooth(Math.abs(a),1.6,3),lean:()=>.20,notch:.030,body:.06,flare:.04})
    for (const [x,y,w] of [[-.146,.022,.032],[-.112,.070,.036],[-.066,.054,.040],[-.018,.084,.038],[.034,.056,.042],[.084,.078,.036],[.126,.040,.036],[.152,.006,.028]]) lock([v(x*.40-.020,.176,.060),face(x*.76-.034,.138,1.11),face(x*.95-.020,(y+.140)/2,1.13),face(x+.006,y-.010,1.07)],w*1.02,0)
    for (const side of [-1,1]) for (const z of [.02,-.05]) lock([v(side*.140,.110,z),v(side*.176,.060,z-.01),v(side*.178,.000,z-.02)],.036)
    for (const [x,z,rise,w] of [[.030,-.050,.000,.020],[.070,-.060,-.018,.020]]) lock([v(x-.022,.150,z+.020),v(x-.006,.190+rise*.4,z+.008),v(x+.030,.206+rise,z-.010),v(x+.066,.200+rise*1.5,z-.026)],w,0,false)
    lock([v(.004,.190,-.01),v(.018,.240,-.02),v(.052,.248,-.03)],.016)
    lock([v(-.016,.188,-.02),v(-.024,.226,-.03),v(-.004,.246,-.04)],.012)
  } else if (id==='girl') {
    shell(.48,-.28,.030)
    veil({off:1.065,from:-Math.PI,to:Math.PI,clumps:19,tip:a=>.094-.092*smooth(Math.abs(a),.7,1.3)-.050*smooth(Math.abs(a),1.5,3),lean:a=>a*.05,notch:.022,body:.04,flare:0})
    for (const [x,y,w] of [[-.140,.022,.030],[-.108,.040,.034],[-.070,.034,.036],[-.030,.050,.036],[.012,.036,.036],[.050,.054,.034],[.088,.038,.034],[.122,.044,.032],[.146,.018,.026]]) lock([v(x*.45+.006,.174,.060),face(x*.80+.012,.138,1.09),face(x*.96+.004,(y+.156)/2,1.10),face(x,y+.014,1.06)],w*.92,0)
    for (const side of [-1,1]) {
      s.add(ball,{...put(3,0,0xf26a2b),at:local(side*.150*size,.110*size,-.020,.022,.030,.030)})
      for (const [bend,down] of [[-.035,.010],[-.005,-.020],[.030,.000],[.055,.030]]) lock([v(side*.150,.110,-.020),v(side*.206,.146+bend*.4,-.025+bend),v(side*.244,.082+bend*.3,-.020+bend),v(side*(.236+bend*.4),down-.010,-.015+bend)],.050)
      lock([v(side*.128,.050,.095),v(side*.150,-.030,.085),v(side*.142,-.105,.080)],.016)
    }
  } else if (id==='baker') {
    shell(.52,-.34,.040)
    veil({off:1.075,from:.30,to:Math.PI*2+.10,clumps:15,tip:a=>.085-.110*(1-smooth(Math.abs(a-Math.PI-.2),1.9,2.6))-.030*smooth(-Math.cos(a),0,1),notch:.006,body:.03,flare:0},12)
    // Low ponytail over one shoulder.
    for (const d of [-.020,.004,.026]) lock([v(-.110,-.056,-.110),v(-.182+d,-.066,-.075),v(-.206+d*1.2,-.128,-.045),v(-.178+d,-.186,-.030),v(-.146+d*.5,-.200,-.026)],.040,0,false)
    s.add(ball,{...put(3,0,0x34703f),at:local(-.140,-.062,-.095,.022,.026,.026)})
    fringe([[-.094,-.146,-.006],[-.056,-.112,.040],[-.016,-.064,.074],[.026,.074,.074],[.064,.116,.040],[.098,.148,-.006]],.142,.030)
    for (const side of [-1,1]) lock([face(side*.112,.110,1.06),v(side*.156,.040,.082),v(side*.160,-.030,.082),v(side*.148,-.105,.088)],.012)
    s.slot='acc_visor'
    s.add(loft([{y:-.030,rx:.168,rz:.172},{y:-.026,rx:.176,rz:.181},{y:.026,rx:.168,rz:.173},{y:.030,rx:.160,rz:.164}],fine?36:16,q=>{ q.y-=.050*(q.x/.176)**2 }),{...put(3,0,0xdcc9a0),at:local(0,.104,-.004,1,1,1,-.06)})
    const peak=new T.SphereGeometry(1,fine?18:12,8,0,Math.PI),q=peak.getAttribute('position')
    for (let i=0;i<q.count;i++) { p.fromBufferAttribute(q,i);const reach=Math.max(0,p.z);q.setXYZ(i,p.x*(.164+.012*reach),p.y*.012+.056*(1-p.x*p.x)*(.6+.4*reach)-.046*reach-.012,.085+reach*.205) }
    peak.computeVertexNormals()
    s.add(peak,{...put(3,0,0xdcc9a0),at:local(0,.066,0)})
  } else {
    nape(-.100,1.06,2)
    // Cap worn backwards: a tuft of hair shows through the gap above the strap.
    shell(.44,-.44,.045)
    fringe([[-.122,-.150,.016],[-.086,-.110,.066],[-.030,-.020,.076],[.004,.030,.062],[.040,.070,.058],[.080,.106,.066],[.116,.148,.014]],.100,.024)
    for (const side of [-1,1]) for (const z of [.070,.020,-.035]) lock([v(side*.148,.070,z),v(side*.166,.030,z),v(side*.160,-.030,z-.008)],.024,.3)
    s.slot='acc_cap'
    const cap=local(0,.034,-.006,1,1,1,-.12),canvas=0xcfc1a4,seamTone=0xb3a483
    s.add(new T.SphereGeometry(1,fine?28:14,fine?12:7,0,Math.PI*2,0,Math.PI*.5),{...put(3,0,canvas),at:cap.clone().multiply(place(0,.026,0,.174,.156,.178))})
    s.add(new T.TorusGeometry(1,.045,6,fine?28:14),{...put(3,0,seamTone),at:cap.clone().multiply(place(0,.030,0,.178,.183,.36,Math.PI/2))})
    if (fine) for (const a of [.6,1.57,2.54]) s.add(tube([.05,.5,1,1.5].map(q=>v(Math.cos(a)*Math.sin(q)*.1745,.026+Math.cos(q)*.1670,-Math.sin(a)*Math.sin(q)*.1785)),.0026,4),{...put(3,0,seamTone),at:cap})
    s.add(ball,{...put(3,0,seamTone),at:cap.clone().multiply(place(0,.192,0,.013,.007,.013))})
    // Strap closing the gap.
    s.add(tube([-1,-.5,0,.5,1].map(q=>v(q*.070,.046,.186-q*q*.014)),.011,6,.6),{...put(3,0,canvas),at:cap})
    s.add(ball,{...put(2,0,0xb0a8a8),at:cap.clone().multiply(place(0,.062,.150,.066,.050,.030,-.36))})
    s.add(tube(Array.from({length:13},(_,i)=>{ const a=i/12*Math.PI,x=Math.cos(a)*.068,y=.040+.068*Math.sin(a);return v(x,y,.1785*Math.sqrt(1-(x/.174)**2-((y-.026)/.166)**2)+.001) }),.0060,6),{...put(3,0,seamTone),at:cap})
    s.add(ball,{...put(3,0,seamTone),at:cap.clone().multiply(place(-.085,-.062,-.165,.120,.016,.105,.62,.35,-.22))})
  }
  // Eyes sit halfway up the face: cheeks, mouth and chin fill the lower half.
  return s.stretch(first,at,-.030*size,kid?1.18:id==='grandma'?1.24:id==='mum'||id==='baker'?1.27:1.36).occlude(.60)
}

/** Bakes one figure with fixed colours into a larger model, for riders. */
export function addFigure(s:Sculpt,id:FolkId,pose:Pose,at:T.Matrix4,look:{shirt?:number;skin?:number;hair?:number}={},fine=true) {
  const person=folk.find(p=>p.id===id)!,geometry=folkGeometry(person,pose,fine)
  const colors=geometry.getAttribute('color'),data=geometry.getAttribute('data')
  const tints=[look.skin??person.skins[0],look.shirt??person.shirts[0],look.hair??person.hairs[0],white].map(c=>new T.Color(c))
  let i=0
  s.add(geometry,{at,color:(_,out)=>{ out.setRGB(colors.getX(i),colors.getY(i),colors.getZ(i),T.LinearSRGBColorSpace).multiply(tints[data.getX(i)]);i++ }})
}
