import * as T from 'three'
import {loft,place,Sculpt,seeded,strand,tube,v,type Ring} from '../../game/sculpt'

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

const adult={hip:.90,shoulder:1.40,head:1.675,across:.190,girth:1,size:1}
const child={hip:.50,shoulder:.86,head:1.125,across:.150,girth:.82,size:1.02}
const dark=[0x2b2230,0x3a2a28,0x23222c]
export const folk:Folk[]=[
  {...adult,id:'grandpa',name:'Ông cụ',hip:.84,shoulder:1.31,head:1.580,girth:1.02,shirts:[0xe9dcb8,0xbfd0d4,0xd8c7a0],skins:[0xeab689,0xdca173],hairs:[0xe9e6df,0xd4d2cd]},
  {...adult,id:'grandma',name:'Bà cụ',hip:.78,shoulder:1.23,head:1.495,across:.180,girth:1.06,shirts:[0xf6e6d6,0xe4e4ee,0xf0e2c4],skins:[0xf0bd92,0xe2a87c],hairs:[0xa9a8a8,0xc6c4c2]},
  {...adult,id:'dad',name:'Bố',across:.200,girth:1.05,shirts:[0x4f9360,0x3f78ac,0xd8dde0,0xc8574a],skins:[0xe9ac7c,0xb97a50,0xd79767],hairs:dark},
  {...adult,id:'mum',name:'Mẹ',hip:.88,shoulder:1.35,head:1.620,across:.172,girth:.90,shirts:[0xf2c6b8,0xbcd3c2,0xf0d9a0],skins:[0xf6c89f,0xd99e70],hairs:[0x33262c,0x4b3028]},
  {...child,id:'boy',name:'Bé trai',shirts:[0x2f9ea4,0xe8713a,0x5a79bd],skins:[0xf4c095,0xb97a50,0xe0a374],hairs:dark},
  {...child,id:'girl',name:'Bé gái',hip:.46,shoulder:.80,head:1.060,across:.138,girth:.76,shirts:[0xf47b3e,0x3fa4a8,0xe88aa0],skins:[0xf8caa2,0xc98a5c],hairs:[0x4a2f2b,0x2b2230]},
  {...adult,id:'baker',name:'Cô bán hàng',hip:.88,shoulder:1.35,head:1.620,across:.174,girth:.94,shirts:[0xe9d9b4],skins:[0xf4c398],hairs:[0x33262c]},
  {...adult,id:'barista',name:'Chú bán nước',across:.202,girth:1.08,shirts:[0xf3e9d2],skins:[0xe9ac7c],hairs:[0x2b2230]},
  {...adult,id:'cyclist',name:'Khách xe đạp',across:.186,girth:.95,shirts:[0xeee2c8,0xd97a4a,0x8fb7c4],skins:[0xe9ae7f,0xa8693f],hairs:dark},
  {id:'puppy',name:'Cún con',hip:.2,shoulder:.4,head:.6,across:.1,girth:1,size:1,shirts:[0xffffff],skins:[0xffffff],hairs:[0xffffff]},
]

/** data.x picks the colour: 0 skin, 1 shirt, 2 hair, 3 painted. data.y the moving part: ±1 free arm, ±2 leg, ±3 arm with something in it, 4 tail. */
type Slot=0|1|2|3
const white=0xffffff

function puppy(s:Sculpt,fine:boolean) {
  const coat=0xe2964a,cream=0xfdf0da,nose=0x231c22,r=fine?1:.7
  const ball=new T.SphereGeometry(1,Math.round(14*r),Math.round(10*r))
  const add=(color:number,x:number,y:number,z:number,rx:number,ry:number,rz:number,pitch=0,turn=0,roll=0,part=0)=>s.add(ball,{color,data:[3,part],at:place(x,y,z,rx,ry,rz,pitch,turn,roll)})
  // Sitting up: round rump, upright chest, big fox-like head.
  s.add(loft([{y:.02,rx:.125,rz:.150,z:-.045},{y:.12,rx:.160,rz:.185,z:-.050},{y:.26,rx:.135,rz:.150,z:-.015},{y:.38,rx:.105,rz:.115,z:.020},{y:.46,rx:.080,rz:.085,z:.030}],fine?16:10),{data:[3,0],color:(p,out)=>out.set(p.z>.055-Math.abs(p.x)*.35?cream:coat)})
  for (const side of [-1,1]) {
    add(coat,side*.120,.105,-.030,.072,.100,.120,.2)
    add(cream,side*.120,.035,.085,.046,.032,.072)
    s.add(tube([v(side*.060,.29,.085),v(side*.062,.15,.125),v(side*.064,.03,.135)],[.052,.042,.038],8),{color:cream,data:[3,0]})
    add(cream,side*.064,.028,.160,.043,.028,.050)
    // Ears.
    s.add(new T.ConeGeometry(.068,.140,5),{color:coat,data:[3,0],at:place(side*.108,.760,.020,1,1,.55,-.10,0,side*-.26)})
    s.add(new T.ConeGeometry(.040,.090,5),{color:0xf6c7a8,data:[3,0],at:place(side*.105,.752,.042,1,1,.40,-.10,0,side*-.26)})
    add(nose,side*.068,.630,.176,.018,.022,.012)
    add(white,side*.063,.638,.186,.006,.007,.005)
    add(cream,side*.066,.682,.160,.024,.014,.016)
    add(cream,side*.090,.562,.096,.080,.062,.090)
  }
  add(coat,0,.620,.030,.172,.152,.158)
  add(cream,0,.572,.150,.078,.058,.080)
  add(nose,0,.604,.224,.026,.018,.016)
  add(0x8c2f35,0,.548,.202,.034,.024,.022)
  add(0xf08a86,0,.532,.212,.024,.026,.014,.3)
  // Red neckerchief.
  s.add(new T.TorusGeometry(.098,.024,7,20),{color:0xd23a35,data:[3,0],at:place(0,.462,.030,1,1,1,Math.PI/2-.15)})
  s.add(new T.ConeGeometry(.105,.150,3),{color:0xd23a35,data:[3,0],at:place(0,.385,.128,1,1,.22,Math.PI+.25)})
  for (const lift of [.05,-.06]) add(0xd23a35,.135,.480+lift*.6,-.020,.050,.016,.022,0,.4,lift*8)
  s.add(tube([v(0,.09,-.19),v(.05,.17,-.29),v(.08,.30,-.29),v(.04,.37,-.23)],[.045,.066,.062,.022],8),{color:coat,data:[3,4]})
  add(cream,.045,.365,-.235,.034,.034,.034,0,0,0,4)
}

/** Everything a hand can carry, built around the palm. */
function held(s:Sculpt,item:'cup'|'fan'|'flag'|'pom'|'helmet',x:number,y:number,z:number,part:number) {
  const data:[number,number]=[3,part],at=(...a:Parameters<typeof place>)=>place(x,y,z).multiply(place(...a))
  if (item==='cup') {
    s.add(loft([{y:-.06,rx:.036,rz:.036},{y:.035,rx:.045,rz:.045}],12),{color:0x9a5a2c,data,at:at()})
    s.add(loft([{y:.035,rx:.0455,rz:.0455},{y:.085,rx:.049,rz:.049}],12),{color:0xe9d8bd,data,at:at()})
    s.add(new T.SphereGeometry(.050,12,6,0,Math.PI*2,0,Math.PI/2),{color:0xe4f1f3,data,at:at(0,.085,0)})
    s.add(tube([v(.004,.08,0),v(.020,.205,0)],.0075,5),{color:0xf6f6f2,data,at:at()})
  } else if (item==='fan') {
    s.add(tube([v(0,-.06,0),v(0,.10,.004)],.010,5),{color:0xa97b48,data,at:at()})
    s.add(new T.CylinderGeometry(.150,.150,.012,22),{color:(p,out)=>{ const a=Math.atan2(p.x-x,p.y-y-.05);out.set(Math.floor(a*9)%2?0xf0dcae:0xe2c78f) },data,at:at(0,.215,.006,1,1,1,Math.PI/2)})
    for (let i=0;i<7;i++) { const a=(i-3)*.30;s.add(tube([v(0,.09,.016),v(Math.sin(a)*.140,.09+Math.cos(a)*.250,.016)],.0035,4),{color:0xb98d55,data,at:at()}) }
  } else if (item==='flag') {
    s.add(tube([v(0,-.08,0),v(.02,.46,0)],.011,6),{color:0xb07c4a,data,at:at()})
    const cloth=new T.PlaneGeometry(.36,.23,8,3).translate(.20,.335,0),position=cloth.getAttribute('position')
    for (let i=0;i<position.count;i++) position.setZ(i,Math.sin(position.getX(i)*17)*.028)
    cloth.computeVertexNormals()
    const back=cloth.clone(),index=back.index!
    for (let i=0;i<index.count;i+=3) { const a=index.getX(i);index.setX(i,index.getX(i+1));index.setX(i+1,a) }
    back.computeVertexNormals()
    for (const side of [cloth,back]) s.add(side,{color:0x2f7fc4,data,at:at()})
  } else if (item==='pom') {
    s.add(tube([v(0,-.05,0),v(0,.08,0)],.012,6),{color:0xe9dcc0,data,at:at()})
    const random=seeded(11)
    for (let i=0;i<34;i++) {
      const up=1-2*(i+.5)/34,ring=Math.sqrt(1-up*up),a=i*2.399,reach=.115+random()*.03
      const out=v(Math.cos(a)*ring,up,Math.sin(a)*ring)
      s.add(tube([v(0,.17,0).addScaledVector(out,.03),v(0,.17,0).addScaledVector(out,reach*.7),v(0,.165,0).addScaledVector(out,reach)],[.018,.022,.008],4,.5),{color:i%3?0xf26a2b:0xffa45e,data,at:at()})
    }
  } else {
    s.add(new T.SphereGeometry(1,16,9,0,Math.PI*2,0,Math.PI*.55),{color:(p,out)=>out.set(Math.abs(Math.sin(p.x*46+p.y*8))<.34?0x2b2d35:0xb9bcc0),data,at:at(.010,-.200,.02,.105,.120,.150,.15,0,.25)})
    s.add(tube([v(-.05,-.17,.05),v(0,-.01,0),v(.05,-.17,-.05)],.008,5),{color:0x2b2d35,data,at:at()})
  }
}

/** Kerchief flowers on grandma's blouse. */
const petals=[0xe98a86,0x8fb58a,0xe9b860,0x9fb7d6]

export function folkGeometry(person:Folk,pose:Pose,fine:boolean) {
  const s=new Sculpt()
  if (person.id==='puppy') { puppy(s,fine);return s.build() }
  const {id,across,girth,size}=person,r=fine?9:6,kid=id==='boy'||id==='girl'
  const rides=pose==='cycle'||pose==='ride'
  const drop=pose==='stand'?0:person.hip-(pose==='ground'?.09:.10)
  const hip=person.hip-drop,shoulder=person.shoulder-drop,head=person.head-drop
  const ball=new T.SphereGeometry(1,fine?12:8,fine?9:6)
  const put=(slot:Slot,part:number,color:T.ColorRepresentation=white)=>({color,data:[slot,part] as [number,number]})
  const blob=(slot:Slot,color:T.ColorRepresentation,x:number,y:number,z:number,rx:number,ry=rx,rz=rx,part=0,roll=0,pitch=0)=>s.add(ball,{...put(slot,part,color),at:place(x,y,z,rx,ry,rz,pitch,0,roll)})
  const ring=(y:number,rx:number,rz:number,z=0):Ring=>({y,rx:rx*girth,rz:rz*girth,z})

  // Legs: trousers, shorts over bare legs, or a skirt.
  const legs={grandpa:{cloth:0x8d7b5f,length:1,wide:1.10,shoe:0x6f4b34},grandma:{cloth:0x3a363e,length:.84,wide:1.26,shoe:0x8b8078},dad:{cloth:0xb79a68,length:.52,wide:1.24,shoe:0x9c8d7a},
    mum:{cloth:0x35466c,length:.80,wide:1.38,shoe:0xd9cbb0},boy:{cloth:0x333c58,length:.52,wide:1.26,shoe:0x4c7f96},girl:{cloth:0,length:0,wide:1,shoe:0xf6efe2},
    baker:{cloth:0x33435f,length:.86,wide:.98,shoe:0xb9ab92},barista:{cloth:0x7d6b55,length:1,wide:1.10,shoe:0x86796a},cyclist:{cloth:0x33405a,length:.50,wide:1.20,shoe:0x3b3f4a}}[id]
  const thigh=.088*Math.sqrt(girth)*(kid?.80:1)
  for (const side of [-1,1]) {
    const x=side*(kid?.070:.092*girth),part=pose==='stand'?side*2:0,reach=person.hip*.46,shin=person.hip*.47
    const path=pose==='stand'?[v(x,hip,0),v(x*1.08,hip*.5,.012),v(x*1.12,.075,-.004)]
      :pose==='cycle'?[v(x,hip,.02),v(x*1.15,hip-.15+side*.07,.34),v(x*1.25,hip-.62+side*.10,.24-side*.03)]
      :pose==='ride'?[v(x,hip,.02),v(x*1.35,hip+.02,.36),v(x*1.20,hip-.42,.44)]
      :pose==='sit'?[v(x,hip,.02),v(x*1.25,hip+.025,reach),v(x*1.25,hip-shin,reach+.03)]
      :[v(x,hip,.02),v(side*(kid?.24:.36),hip+.09,reach*.72),v(-side*.02,hip-.015,reach*.92+side*.035)]
    const at=(t:number)=>t<.5?path[0].clone().lerp(path[1],t*2):path[1].clone().lerp(path[2],t*2-1)
    const bare=[thigh*.86,thigh*.66,thigh*.70,thigh*.44]
    if (legs.length<1) s.add(tube(legs.length>.3?[at(Math.max(.12,legs.length-.14)),at(Math.max(.66,legs.length)),at(1)]:[at(.12),at(.5),at(.66),at(1)],legs.length>.3?bare.slice(1):bare,r),put(0,part))
    if (legs.length) {
      const end=legs.length,points=end>.55?[at(0),at(.5),at(end)]:[at(0),at(end*.6),at(end)]
      s.add(tube(points,end>.55?[thigh*1.10,thigh*.86*legs.wide,thigh*.80*legs.wide]:[thigh*1.10,thigh*1.02*legs.wide,thigh*1.02*legs.wide],r),put(3,part,legs.cloth))
      if (id==='dad' && pose==='stand') blob(3,0xa88b5a,x+side*thigh*1.05,hip-.27,0,.022,.060,.050,part)
    }
    const foot=path[2],turn=pose==='ground'?side*-1.2:side*.18,floor=pose==='stand'?.045:foot.y-.030
    if (legs.length<.6) s.add(tube([v(foot.x,foot.y+.07*(kid?.8:1),foot.z),v(foot.x,foot.y-.01,foot.z)],thigh*.53,r),put(3,part,0xfaf5ea))
    s.add(ball,{...put(3,part,legs.shoe),at:place(foot.x+Math.sin(turn)*.04,floor,foot.z+.045,(kid?.050:.056),(kid?.044:.048),(kid?.092:.118),0,turn)})
    if (pose==='stand') s.add(ball,{...put(3,part,0xf6efe0),at:place(foot.x+Math.sin(turn)*.04,.020,foot.z+.047,(kid?.052:.058),.020,(kid?.096:.122),0,turn)})
  }

  // Torso.
  const long=shoulder-hip
  const paint=(p:T.Vector3,out:T.Color)=>{
    out.setHex(white)
  }
  if (id==='girl') {
    s.add(loft([ring(hip-(pose==='stand'?.20:.06),.235,.215),ring(hip-.02,.205,.180),ring(hip+long*.42,.150,.118),ring(hip+long*.86,.158,.112),ring(shoulder+.015,.120,.085)],fine?18:10),put(1,0))
    if (pose==='stand') s.add(loft([ring(hip-.170,.2335,.212),ring(hip-.145,.2310,.208)],fine?18:10),put(3,0,0xfff4e2))
    s.add(loft([ring(hip+long*.36,.158,.126),ring(hip+long*.44,.156,.123)],fine?18:10),put(3,0,0xfff4e2))
    s.add(loft([ring(shoulder-.045,.166,.108),ring(shoulder+.030,.118,.084),ring(shoulder+.045,.060,.055)],fine?14:8),put(3,0,0xfff8ec))
  } else {
    const hem=id==='grandma'?-.10:id==='mum'?-.12:-.07
    s.add(loft([ring(hip+hem,.208,.156),ring(hip+long*.28,.184,.138),ring(hip+long*.62,.184,.134),ring(hip+long*.88,.190,.124),ring(shoulder+.030,.150,.096),ring(shoulder+.066,.068,.062)],fine?18:10),
      {...put(1,0),color:paint})
    if (legs.length) s.add(loft([ring(hip-.10,.168,.126),ring(hip+.04,.168,.126)],fine?14:8),put(3,0,legs.cloth))
  }
  const front=(x:number,y:number,k=1.02)=>{
    const t=T.MathUtils.clamp((y-hip)/long,0,1),rx=.182*girth,rz=T.MathUtils.lerp(.134,.126,t)*girth
    return v(x,y,rz*k*Math.sqrt(Math.max(.05,1-(x/rx)**2)))
  }
  if (id==='grandpa') {
    for (const side of [-1,1]) s.add(tube([v(side*.008,shoulder+.018,.100),v(side*.050,shoulder+.045,.078),v(side*.064,shoulder+.070,.010)],[.010,.026,.020],6,.4),put(1,0,0xf3efe2))
    s.add(tube([front(0,shoulder+.01,1.03),front(0,shoulder-.13,1.03)],.012,5,.4),put(1,0,0xe6dfd0))
    for (const y of [.03,.085]) blob(3,0xb39c72,0,shoulder-y,front(0,shoulder-y,1.09).z,.007)
  } else if (id==='grandma') {
    const random=seeded(23),petal=new T.SphereGeometry(1,6,4)
    for (let i=0;i<(fine?46:20);i++) {
      const y=hip-.06+random()*(long+.04),a=random()*Math.PI*2,t=(y-hip)/long,k=girth*(t>.88?.93:1)*(t<.2?1.06:1)
      s.add(petal,{...put(3,0,petals[i%4]),at:place(Math.sin(a)*.180*k,y,Math.cos(a)*.134*k,.017,.017,.012)})
    }
    s.add(tube([front(0,shoulder+.02,1.02),front(0,hip-.05,1.04)],.006,4),put(3,0,0xd9bfae))
    for (let i=0;i<4;i++) blob(3,0xc79a76,0,shoulder-.06-i*.12,front(0,shoulder-.06-i*.12,1.05).z,.009)
  } else if (id==='mum') {
    // White top showing between the open sides of the cardigan.
    s.add(loft([ring(hip-.11,.112,.160),ring(hip+long*.3,.098,.142),ring(hip+long*.8,.084,.137),ring(shoulder+.024,.066,.104)],fine?14:8),{...put(3,0,0xfffaf0),at:place(0,0,.004)})
  } else if (id==='boy') {
    s.add(loft([ring(hip+.02,.2065,.1555),ring(hip+long*.28,.1875,.1415),ring(hip+long*.54,.1870,.1395)],fine?18:10),put(3,0,0xf8efdc))
    blob(1,white,0,hip+.080,front(0,hip+.08).z-.010,.085,.060,.026)
    s.add(tube([v(-.105,shoulder+.030,.040),v(-.095,shoulder+.062,-.060),v(0,shoulder+.040,-.125),v(.095,shoulder+.062,-.060),v(.105,shoulder+.030,.040),v(0,shoulder-.004,.108),v(-.105,shoulder+.030,.040)],[.030,.044,.058,.044,.030,.024,.030],7,.9),put(1,0,0xe4e4e4))
    for (const side of [-1,1]) s.add(tube([v(side*.030,shoulder,.112),v(side*.034,shoulder-.090,.128)],.005,4),put(3,0,0xfff8ea))
  } else if (id==='baker'||id==='barista') {
    const cloth=id==='baker'?0x3f8450:0x4b4746,trim=id==='baker'?0x35713f:0x6d4a34,low=pose==='stand'?hip-.33:hip-.02
    s.add(loft([ring(low,.212,.166,.010),ring(hip-.06,.211,.166,.010),ring(hip+long*.18,.194,.154,.010),ring(hip+long*.55,.150,.148,.010),ring(shoulder-.10,.098,.142,.004),ring(shoulder-.095,.090,.120,.002)],fine?18:10),{...put(3,0,cloth)})
    // The back stays open, so the shirt covers it again.
    s.add(loft([ring(hip-.06,.203,.130,-.034),ring(shoulder-.08,.188,.118,-.022)],fine?16:9),{...put(1,0),color:paint})
    for (const side of [-1,1]) s.add(tube([front(side*.070,shoulder-.11,1.08),v(side*.092,shoulder+.020,.092),v(side*.085,shoulder+.062,-.010)],.012,5,.5),put(3,0,id==='baker'?cloth:trim))
    for (const side of [-1,1]) blob(3,trim,side*.075,hip-.08,.160*girth,.060,.066,.014)
    if (id==='baker') blob(3,0xf6df9a,.060,shoulder-.140,front(.06,shoulder-.14,1.10).z,.016,.016,.008)
    else blob(3,0xb5553a,.050,shoulder-.170,front(.05,shoulder-.17,1.12).z,.026,.018,.008)
  } else if (id==='cyclist') {
    // Backpack with straps over both shoulders.
    s.add(loft([{y:0,rx:.130,rz:.070},{y:.05,rx:.150,rz:.090},{y:.32,rx:.145,rz:.085},{y:.43,rx:.090,rz:.050}],fine?12:8),{...put(3,0,0x3e424d),at:place(0,hip+.08,-.200)})
    s.add(loft([{y:.06,rx:.105,rz:.030},{y:.20,rx:.100,rz:.034}],8),{...put(3,0,0x565c69),at:place(0,hip+.08,-.285)})
    for (const side of [-1,1]) s.add(tube([v(side*.110,shoulder+.02,-.110),v(side*.118,shoulder+.052,0),front(side*.115,shoulder-.09,1.06),front(side*.130,hip+.12,1.06),v(side*.170,hip+.10,-.06)],.017,6,.5),put(3,0,0x3e424d))
  }
  s.add(tube([v(0,shoulder+.02,0),v(0,head-.10*size,.006)],.052*Math.sqrt(size),r),put(0,0))

  // Arms. Points are shoulder, elbow and wrist.
  const sleeve={grandpa:.46,grandma:.92,dad:.46,mum:.80,boy:1,girl:.34,baker:.44,barista:.50,cyclist:.46}[id]
  const upper=kid?.17:.255,fore=kid?.15:.235,thick=(kid?.80:1)*Math.sqrt(girth)
  const arm=(side:number,elbow:T.Vector3,wrist:T.Vector3,part:number,open=false)=>{
    const root=v(side*across,shoulder-.005,0),bend=root.clone().add(elbow),hand=root.clone().add(wrist)
    const along=(t:number)=>t<.5?root.clone().lerp(bend,t*2):bend.clone().lerp(hand,t*2-1)
    const cloth:Slot=id==='girl'?3:1,hue=id==='girl'?0xfff8ec:white
    // Rounds off the shoulder, so the sleeve grows out of the shirt.
    blob(cloth,hue,root.x-side*.014,root.y-.004,0,.066*thick,.064*thick,.068*thick)
    s.add(tube([along(.2),along(.5),along(.72),along(1)],[.040*thick,.037*thick,.037*thick,.027*thick],r),put(0,part))
    s.add(tube(sleeve>.6?[along(0),along(.28),along(.5),along(sleeve)]:[along(0),along(sleeve*.55),along(sleeve)],sleeve>.6?[.060*thick,.060*thick,.054*thick,.050*thick]:[.060*thick,.064*thick,.066*thick],r),{...put(cloth,part,hue),color:id==='barista'?paint:hue})
    const out=hand.clone().sub(bend).normalize(),palm=hand.clone().addScaledVector(out,.036*thick)
    blob(0,white,palm.x,palm.y,palm.z,.036*thick,.042*thick,.034*thick,part)
    if (open) {
      const wide=v(0,0,1).cross(out).normalize()
      for (let i=0;i<4;i++) {
        const lean=(i-1.5)*.24,tip=palm.clone().addScaledVector(out,.088*thick*(i===0||i===3?.88:1)).addScaledVector(wide,lean*.13*thick)
        s.add(tube([palm.clone().addScaledVector(wide,(i-1.5)*.017*thick),tip],[.012*thick,.010*thick],5),put(0,part))
      }
      s.add(tube([palm,palm.clone().addScaledVector(wide,-side*.060*thick).addScaledVector(out,.030*thick)],[.013*thick,.010*thick],5),put(0,part))
    }
    return palm
  }
  const hang=(side:number)=>pose==='stand'?arm(side,v(side*.045,-upper,.004),v(side*.050,-upper-fore*.96,.055),side)
    :arm(side,v(side*.060,-upper*.92,.040),v(side*-.010,-upper-fore*.42,.210),side)
  if (rides) {
    for (const side of [-1,1]) pose==='cycle'?arm(side,v(side*.085,-.235,.090),v(side*.070,-.385,.300),0):arm(side,v(side*.105,-.210,.170),v(side*.110,-.265,.460),0)
  } else if (id==='grandpa') {
    hang(1)
    if (pose==='stand') {
      const palm=arm(-1,v(-.095,-.225,.030),v(-.115,-.400,.155),0)
      s.add(tube([v(palm.x-.004,.012,palm.z+.030),v(palm.x,palm.y+.020,palm.z+.005)],.013,7),put(3,0,0x6b4430))
      s.add(tube([v(palm.x,palm.y+.010,palm.z-.055),v(palm.x,palm.y+.040,palm.z-.020),v(palm.x,palm.y+.030,palm.z+.050)],.016,7),put(3,0,0x6b4430))
      blob(3,0x2f2a2a,palm.x-.004,.014,palm.z+.030,.019,.016,.019)
    } else hang(-1)
  } else if (id==='grandma') {
    hang(1)
    const palm=arm(-1,v(-.085,-.215,.050),v(-.115,-.055,.190),-3)
    held(s,'fan',palm.x-.01,palm.y+.01,palm.z+.02,-3)
  } else if (id==='dad'||id==='barista') {
    const high=id==='barista'
    const palm=arm(-1,high?v(-.105,-.215,.055):v(-.070,-.235,.040),high?v(-.185,-.010,.190):v(.045,-.170,.205),high?-3:0)
    held(s,'cup',palm.x,palm.y+.030,palm.z+.034,high?-3:0)
    if (high && pose==='stand') arm(1,v(.165,-.190,-.030),v(.030,-.360,.060),0)
    else hang(1)
  } else if (id==='mum') { hang(-1);arm(1,v(.115,-.205,.040),v(.205,.020,.130),3,true) }
  else if (id==='boy') {
    arm(-1,v(-.110,-.125,.010),v(-.215,-.225,.050),-1,true)
    const palm=arm(1,v(.130,-.060,.030),v(.205,.090,.060),3)
    held(s,'flag',palm.x,palm.y,palm.z+.02,3)
  } else if (id==='girl') {
    arm(-1,v(-.120,-.105,.010),v(-.215,-.215,.050),-1,true)
    const palm=arm(1,v(.120,-.080,.040),v(.190,.055,.085),3)
    held(s,'pom',palm.x,palm.y+.01,palm.z+.01,3)
  } else if (id==='baker') {
    for (const side of [-1,1]) arm(side,v(side*.080,-.225,.045),v(side*-.010,-.300,.250),0)
    const y=shoulder-.315,z=.300
    s.box(0,y,z,.46,.018,.24,0xb9c0c4,0,0,0,[3,0])
    for (const dz of [-.12,.12]) s.box(0,y+.018,z+dz,.47,.044,.012,0xcfd5d8,0,0,0,[3,0])
    for (const dx of [-.23,.23]) s.box(dx,y+.018,z,.012,.044,.24,0xcfd5d8,0,0,0,[3,0])
    for (let i=0;i<4;i++) blob(3,i%2?0xd9924a:0xc87b38,-.150+i*.100,y+.046,z,.044,.036,.092)
  } else {
    // Cyclist: one hand on the strap, the helmet in the other.
    arm(1,v(.075,-.215,.060),v(-.050,-.080,.165),0)
    const palm=hang(-1)
    if (pose==='stand') held(s,'helmet',palm.x-.02,palm.y,palm.z,-1)
  }

  // Head.
  const hx=.158*size,hy=.180*size,hz=.158*size,at=place(0,head,.012),old=id==='grandpa'||id==='grandma'
  const local=(...a:Parameters<typeof place>)=>at.clone().multiply(place(...a))
  const skull=new T.SphereGeometry(1,fine?22:14,fine?16:10),position=skull.getAttribute('position'),normal=skull.getAttribute('normal'),p=new T.Vector3()
  const shape=(q:T.Vector3,grow=1)=>{ const low=Math.max(0,-q.y);q.set(q.x*hx*(1+.05*Math.exp(-((q.y+.35)**2)*9))*(1-.12*low**3)*grow,q.y*hy*grow,q.z*hz*(q.z>0?1:1-.25*low)*grow);return q }
  for (let i=0;i<position.count;i++) { p.fromBufferAttribute(position,i);normal.setXYZ(i,p.x,p.y*.7,p.z);shape(p);position.setXYZ(i,p.x,p.y,p.z) }
  s.add(skull,{...put(0,0),at})
  const onFace=(x:number,y:number,k=1.0)=>v(x*size,y*size,hz*k*Math.sqrt(Math.max(.03,1-(x*size/hx)**2-(y*size/hy)**2)))
  const ink=0x2a1c20
  const stroke=(points:[number,number][],radius:number,color:number,k=1.012)=>s.add(tube(points.map(([x,y])=>onFace(x,y,k)),radius*size,5,.7),{...put(3,0,color),at})
  for (const side of [-1,1]) {
    s.add(ball,{...put(0,0),at:local(side*hx*1.01,-.018*size,-.006,.020*size,.038*size,.026*size)})
    if (old) stroke([[side*.034,-.004],[side*.056,.010],[side*.080,-.004]],.0052,ink)
    else {
      const eye=onFace(side*.056,.000,.985)
      s.add(ball,{...put(3,0,white),at:local(eye.x,eye.y,eye.z,.027*size,.029*size,.012*size,0,side*.35)})
      const iris=onFace(side*.055,-.001,1.035)
      s.add(ball,{...put(3,0,0x33201c),at:local(iris.x,iris.y,iris.z,.0185*size,.0235*size,.010*size,0,side*.35)})
      const glint=onFace(side*.055-.006,.009,1.092)
      s.add(ball,{...put(3,0,white),at:local(glint.x,glint.y,glint.z,.0058*size,.0066*size,.004*size)})
      stroke([[side*.030,.026],[side*.056,.034],[side*.087,.014]],.0056,ink,1.030)
    }
    const lift=old?.044:.058
    s.add(tube([onFace(side*.032,lift+.007,1.02),onFace(side*.058,lift+.012,1.02),onFace(side*.088,lift-.005,1.02)],[.0060*size,.0088*size,.0050*size],5,.7),{...put(2,0,id==='grandpa'?white:0xb0a8a8),at})
  }
  s.add(ball,{...put(0,0),at:local(0,-.036*size,hz*.99,.014*size,.013*size,.014*size)})
  if (old||id==='cyclist'||id==='dad') stroke([[-.034,-.078],[0,-.090],[.034,-.078]],.0050,0x7a3a34)
  else {
    const mouth=onFace(0,-.082,.975)
    s.add(ball,{...put(3,0,0x8c2f35),at:local(mouth.x,mouth.y,mouth.z,.038*size,.024*size,.012*size,.35)})
    const teeth=onFace(0,-.070,1.00)
    s.add(ball,{...put(3,0,white),at:local(teeth.x,teeth.y,teeth.z,.032*size,.009*size,.010*size,.35)})
  }

  // Hair, in the same bold shapes as the players.
  const shell=(front:number,nape:number,thick:number)=>{
    const geometry=new T.SphereGeometry(1,fine?26:16,fine?18:11),q=geometry.getAttribute('position')
    for (let i=0;i<q.count;i++) {
      p.fromBufferAttribute(q,i)
      const low=T.MathUtils.lerp(nape,front,T.MathUtils.smoothstep(p.z,-.10,.55)),cover=T.MathUtils.smoothstep(p.y,low-.07,low+.07)
      shape(p,T.MathUtils.lerp(.88,1+thick,cover))
      q.setXYZ(i,p.x,p.y,p.z)
    }
    geometry.computeVertexNormals()
    s.add(geometry,{...put(2,0),at})
  }
  const lock=(points:T.Vector3[],width:number,tip=0)=>s.add(strand(points.map(q=>q.multiplyScalar(size)),width*size,width*.5*size,tip,fine?6:4,fine?6:4),{...put(2,0),at})
  const face=(x:number,y:number,k=1.08)=>{ const q=onFace(x,y,k);return q.divideScalar(size) }
  const fringe=(tips:[number,number,number][],top=.140,width=.036)=>{ for (const [x1,x2,y] of tips) lock([face(x1*.6,top,1.03),face(x1,(top+y)/2+.02,1.12),face(x2,y,1.09)],width) }
  const curtain=(length:number,tip:number,wide=1.14)=>{
    const count=fine?11:8
    for (let i=0;i<count;i++) {
      const a=Math.PI*(.36+1.28*i/(count-1)),x=Math.sin(a)*.158,z=Math.cos(a)*.158
      lock([v(x*.8,.120,z*.8),v(x*1.14,.030,z*1.12),v(x*wide,-.080,z*1.12),v(x*wide*.98,-length,z*1.08)],.062,tip)
    }
  }
  if (pose==='ride') {
    // Half-shell helmet with a short peak and a chin strap.
    if (id==='mum') curtain(.200,.25)
    else shell(.46,-.46,.045)
    const dome=new T.SphereGeometry(1,fine?22:14,fine?10:7,0,Math.PI*2,0,Math.PI*.52),cap=local(0,.022,-.010,1,1,1,-.10)
    s.add(dome,{...put(1,0),at:cap.clone().multiply(place(0,0,0,.196,.192,.198))})
    s.add(new T.TorusGeometry(1,.050,6,fine?24:14),{...put(3,0,0x2f3138),at:cap.clone().multiply(place(0,-.004,0,.193,.196,.22,Math.PI/2))})
    s.add(ball,{...put(3,0,0x2f3138),at:cap.clone().multiply(place(0,.012,.190,.120,.013,.060,.20))})
    for (const side of [-1,1]) s.add(tube([v(side*.176,.020,.030),v(side*.150,-.100,.050),v(0,-.190,.060)],.007,4),{...put(3,0,0x2f3138),at})
  } else if (id==='grandpa') {
    shell(.58,-.30,.055)
    for (const [x,y] of [[-.09,.130],[-.045,.150],[.005,.158],[.055,.150],[.095,.125]]) lock([face(x,y,1.02),v(x+.025,y+.045,.095),v(x+.060,y+.020,.020)],.036)
    for (const side of [-1,1]) {
      const c=onFace(side*.057,-.004,1.10)
      s.add(new T.TorusGeometry(.034*size,.0042*size,5,fine?18:10),{...put(3,0,0x7a5638),at:local(c.x,c.y,c.z,1.10,.92,1,0,side*.30)})
      s.add(tube([v(side*.090,.004,.135),v(side*.164,.002,.020)],.0042,4),{...put(3,0,0x7a5638),at})
    }
    s.add(tube([onFace(-.022,.002,1.13),onFace(.022,.002,1.13)],.0042,4),{...put(3,0,0x7a5638),at})
  } else if (id==='grandma') {
    shell(.52,-.55,.075)
    for (const side of [-1,1]) lock([v(side*.010,.172,.085),v(side*.090,.135,.120),v(side*.150,.050,.075),v(side*.150,-.040,.010)],.050,.3)
    s.add(ball,{...put(2,0),at:local(.085,-.045,-.155,.070,.066,.058)})
  } else if (id==='dad'||id==='barista') {
    shell(.54,-.45,.050)
    for (const [x,reach] of [[-.100,.060],[-.055,.075],[-.005,.080],[.045,.070],[.090,.045]]) lock([face(x,.115,1.04),v(x+.015,.185,.125),v(x+reach,.205,.040),v(x+reach*1.3,.160,-.040)],.044,.1)
    if (id==='dad') for (const side of [-1,1]) lock([v(side*.150,.060,.050),v(side*.160,.010,.052),v(side*.155,-.045,.050)],.020)
  } else if (id==='mum') {
    shell(.50,-.60,.060)
    curtain(.215,.25)
    fringe([[.060,.130,.026],[.010,.070,.062],[-.030,-.050,.070],[-.080,-.125,.030]])
    const hat=local(0,.082,-.014,1,1,1,-.16),straw=(q:T.Vector3,out:T.Color)=>out.set(Math.sin(Math.hypot(q.x,q.z+.02)*190)>.2?0xe6bd72:0xd9aa5c)
    s.add(new T.LatheGeometry([[.178,.010],[.176,.075],[.158,.128],[.100,.152],[.0005,.158]].map(([a,b])=>new T.Vector2(a,b)),fine?26:16),{...put(3,0),color:straw,at:hat})
    s.add(new T.LatheGeometry([[.182,.008],[.181,.046]].map(([a,b])=>new T.Vector2(a,b)),fine?26:16),{...put(3,0,0xc9713f),at:hat})
    s.add(new T.LatheGeometry([[.176,.004],[.250,-.010],[.318,-.004],[.320,.004],[.250,.002],[.176,.018]].map(([a,b])=>new T.Vector2(a,b)),fine?30:18),{...put(3,0),color:straw,at:hat})
  } else if (id==='boy') {
    shell(.50,-.50,.075)
    for (let i=0;i<9;i++) { const a=i*2.399,phi=.55+i*.09,o=v(Math.sin(a)*Math.cos(phi),Math.sin(phi),Math.cos(a)*Math.cos(phi)*.8);lock([v(o.x*.13,o.y*.15,o.z*.13),v(o.x*.18,o.y*.195,o.z*.18),v(o.x*.215+.015,o.y*.205,o.z*.22-.02)],.046) }
    fringe([[-.110,-.140,.012],[-.070,-.085,.042],[-.025,-.010,.028],[.020,.045,.048],[.065,.085,.026],[.110,.138,.010]])
  } else if (id==='girl') {
    shell(.48,-.52,.060)
    fringe([[-.108,-.128,.014],[-.066,-.074,.032],[-.022,-.022,.036],[.022,.024,.036],[.066,.076,.032],[.108,.128,.014]],.140,.034)
    for (const side of [-1,1]) {
      s.add(ball,{...put(3,0,0xf26a2b),at:local(side*.150*size,.110*size,-.020,.022,.030,.030)})
      for (const bend of [-.03,.02,.06]) lock([v(side*.150,.110,-.020),v(side*.215,.135+bend*.5,-.025+bend),v(side*.250,.070+bend*.3,-.020+bend),v(side*.235,.005,-.015+bend)],.040)
      lock([v(side*.128,.050,.095),v(side*.150,-.030,.085),v(side*.142,-.105,.080)],.016)
    }
  } else if (id==='baker') {
    shell(.52,-.55,.055)
    s.add(ball,{...put(2,0),at:local(.115,-.075,-.115,.062,.060,.055)})
    fringe([[-.060,-.120,.040],[-.020,-.075,.072],[.030,.090,.070],[.070,.128,.036]])
    s.add(new T.TorusGeometry(1,.075,7,fine?26:16),{...put(3,0,0xe8d4a4),at:local(0,.080,-.004,.170,.176,.30,Math.PI/2-.12)})
    const peak=new T.SphereGeometry(1,fine?18:12,8,0,Math.PI),q=peak.getAttribute('position')
    for (let i=0;i<q.count;i++) { p.fromBufferAttribute(q,i);const reach=Math.max(0,p.z);q.setXYZ(i,p.x*.160,p.y*.011+.024*(1-p.x*p.x)-.050*reach,.085+reach*.180) }
    peak.computeVertexNormals()
    s.add(peak,{...put(3,0,0xe8d4a4),at:local(0,.066,0)})
  } else {
    // Cap worn backwards, fringe pushed out in front.
    shell(.44,-.42,.040)
    fringe([[-.100,-.128,.020],[-.055,-.070,.046],[-.010,.012,.036],[.035,.056,.050],[.080,.112,.024]],.120)
    const cap=local(0,.030,-.010,1,1,1,-.16)
    s.add(new T.SphereGeometry(1,fine?22:14,fine?10:7,0,Math.PI*2,0,Math.PI*.5),{...put(3,0,0xd9cbaa),at:cap.clone().multiply(place(0,.030,0,.178,.165,.180))})
    s.add(new T.TorusGeometry(1,.060,6,fine?24:14),{...put(3,0,0xc4b38e),at:cap.clone().multiply(place(0,.034,0,.175,.177,.24,Math.PI/2))})
    s.add(ball,{...put(3,0,0xc4b38e),at:cap.clone().multiply(place(0,.020,-.205,.115,.013,.095,.18))})
  }
  return s.build()
}

/** Bakes one figure with fixed colours into a larger model, for riders. */
export function addFigure(s:Sculpt,id:FolkId,pose:Pose,at:T.Matrix4,look:{shirt?:number;skin?:number;hair?:number}={},fine=true) {
  const person=folk.find(p=>p.id===id)!,geometry=folkGeometry(person,pose,fine)
  const colors=geometry.getAttribute('color'),data=geometry.getAttribute('data')
  const tints=[look.skin??person.skins[0],look.shirt??person.shirts[0],look.hair??person.hairs[0],white].map(c=>new T.Color(c))
  let i=0
  s.add(geometry,{at,color:(_,out)=>{ out.setRGB(colors.getX(i),colors.getY(i),colors.getZ(i),T.LinearSRGBColorSpace).multiply(tints[data.getX(i)]);i++ }})
}
