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

const adult={hip:.78,shoulder:1.25,head:1.545,across:.200,girth:1,size:1}
const child={hip:.43,shoulder:.75,head:1.045,across:.158,girth:.84,size:1}
/** Heads are oversized, like the players', so faces read from the pitch. */
const headScale=1.30
const dark=[0x2b2230,0x3a2a28,0x23222c]
export const folk:Folk[]=[
  {...adult,id:'grandpa',name:'Ông cụ',hip:.73,shoulder:1.17,head:1.465,girth:1.02,shirts:[0xe9dcb8,0xbfd0d4,0xd8c7a0],skins:[0xeab689,0xdca173],hairs:[0xe9e6df,0xd4d2cd]},
  {...adult,id:'grandma',name:'Bà cụ',hip:.69,shoulder:1.10,head:1.395,across:.192,girth:1.06,shirts:[0xf6e6d6,0xe4e4ee,0xf0e2c4],skins:[0xf0bd92,0xe2a87c],hairs:[0xa9a8a8,0xc6c4c2]},
  {...adult,id:'dad',name:'Bố',across:.208,girth:1.05,shirts:[0x4f9360,0x3f78ac,0xd8dde0,0xc8574a],skins:[0xe9ac7c,0xb97a50,0xd79767],hairs:dark},
  {...adult,id:'mum',name:'Mẹ',hip:.76,shoulder:1.205,head:1.500,across:.184,girth:.90,shirts:[0xf2c6b8,0xbcd3c2,0xf0d9a0],skins:[0xf6c89f,0xd99e70],hairs:[0x33262c,0x4b3028]},
  {...child,id:'boy',name:'Bé trai',shirts:[0x2f9ea4,0xe8713a,0x5a79bd],skins:[0xf4c095,0xb97a50,0xe0a374],hairs:dark},
  {...child,id:'girl',name:'Bé gái',hip:.40,shoulder:.70,head:.995,across:.146,girth:.76,shirts:[0xf47b3e,0x3fa4a8,0xe88aa0],skins:[0xf8caa2,0xc98a5c],hairs:[0x4a2f2b,0x2b2230]},
  {...adult,id:'baker',name:'Cô bán hàng',hip:.76,shoulder:1.205,head:1.500,across:.186,girth:.94,shirts:[0xe9d9b4],skins:[0xf4c398],hairs:[0x33262c]},
  {...adult,id:'barista',name:'Chú bán nước',across:.210,girth:1.08,shirts:[0xf3e9d2],skins:[0xe9ac7c],hairs:[0x2b2230]},
  {...adult,id:'cyclist',name:'Khách xe đạp',across:.198,girth:.95,shirts:[0xeee2c8,0xd97a4a,0x8fb7c4],skins:[0xe9ae7f,0xa8693f],hairs:dark},
  {id:'puppy',name:'Cún con',hip:.2,shoulder:.4,head:.6,across:.1,girth:1,size:1,shirts:[0xffffff],skins:[0xffffff],hairs:[0xffffff]},
]

/** data.x picks the colour: 0 skin, 1 shirt, 2 hair, 3 painted. data.y the moving part: ±1 free arm, ±2 leg, ±3 arm with something in it, 4 tail. */
type Slot=0|1|2|3
const white=0xffffff

function puppy(s:Sculpt,fine:boolean) {
  const coat=0xe2964a,cream=0xfdf0da,nose=0x231c22,r=fine?1:.7
  const ball=new T.SphereGeometry(1,Math.round(14*r),Math.round(10*r))
  const add=(color:number,x:number,y:number,z:number,rx:number,ry:number,rz:number,pitch=0,turn=0,roll=0,part=0)=>s.add(ball,{color,data:[3,part],at:place(x,y,z,rx,ry,rz,pitch,turn,roll)})
  // Sitting up: a round rump, a fluffy chest and a big soft head.
  s.add(loft([{y:.010,rx:.130,rz:.150,z:-.045},{y:.05,rx:.172,rz:.196,z:-.050},{y:.13,rx:.184,rz:.206,z:-.048},{y:.24,rx:.164,rz:.180,z:-.020},{y:.34,rx:.138,rz:.150,z:.008},{y:.44,rx:.112,rz:.118,z:.024},{y:.50,rx:.085,rz:.090,z:.030}],fine?22:12),{data:[3,0],color:(p,out)=>out.set(p.z>.070-Math.abs(p.x)*.30?cream:coat)})
  add(cream,0,.300,.075,.108,.130,.092,-.15)
  for (const side of [-1,1]) {
    add(coat,side*.140,.110,-.030,.080,.108,.128,.2)
    add(cream,side*.146,.038,.100,.056,.038,.082)
    s.add(tube([v(side*.070,.29,.085),v(side*.072,.15,.130),v(side*.074,.04,.142)],[.062,.052,.048],9),{color:cream,data:[3,0]})
    add(cream,side*.074,.036,.172,.054,.036,.062)
    // Thick rounded ears.
    s.add(loft([{y:-.05,rx:.074,rz:.040},{y:.02,rx:.066,rz:.036},{y:.075,rx:.040,rz:.026},{y:.105,rx:.016,rz:.013}],fine?12:8),{color:coat,data:[3,0],at:place(side*.120,.775,.010,1,1,1,-.08,0,side*-.24)})
    s.add(loft([{y:-.03,rx:.044,rz:.018},{y:.02,rx:.036,rz:.016},{y:.066,rx:.014,rz:.010}],8),{color:0xf6c7a8,data:[3,0],at:place(side*.119,.772,.036,1,1,1,-.08,0,side*-.24)})
    add(nose,side*.074,.638,.194,.020,.025,.014,0,side*.3)
    add(white,side*.074+.007,.648,.206,.0070,.0080,.005)
    add(cream,side*.070,.694,.168,.027,.016,.018,-.3)
    add(cream,side*.088,.566,.098,.094,.076,.098)
  }
  add(coat,0,.630,.026,.196,.170,.178)
  add(cream,0,.576,.160,.086,.062,.080)
  add(nose,0,.608,.238,.028,.020,.018)
  add(0x8c2f35,0,.550,.216,.036,.026,.024)
  add(0xf08a86,0,.532,.230,.024,.028,.014,.3)
  // Red bandana: a rolled collar, a pointed front and a knot.
  s.add(new T.TorusGeometry(.116,.029,8,fine?24:14),{color:0xd23a35,data:[3,0],at:place(0,.468,.032,1,1,1,Math.PI/2-.15)})
  s.add(loft([{y:-.165,rx:.012,rz:.012,z:.020},{y:-.10,rx:.060,rz:.022,z:.014},{y:-.03,rx:.108,rz:.030},{y:.012,rx:.118,rz:.026,z:-.012}],fine?14:8),{color:0xd23a35,data:[3,0],at:place(0,.455,.158,1,1,1,.10)})
  for (const [x,y] of [[-.045,-.030],[.045,-.030],[0,-.070]]) add(0xfff1dc,x,.455+y,.186+(y+.03)*.1,.010,.010,.008)
  for (const lift of [.05,-.06]) add(0xd23a35,.152,.486+lift*.6,-.020,.054,.018,.026,0,.4,lift*8)
  s.add(tube([v(0,.09,-.20),v(.05,.17,-.31),v(.08,.30,-.31),v(.04,.37,-.24)],[.056,.082,.078,.034],9),{color:coat,data:[3,4]})
  add(cream,.045,.372,-.235,.044,.044,.044,0,0,0,4)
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
    const shell=at(.010,-.215,.02,.110,.118,.158,.15,0,.25)
    s.add(new T.SphereGeometry(1,18,10,0,Math.PI*2,0,Math.PI*.55),{color:0xe4e6e6,data,at:shell})
    s.add(new T.TorusGeometry(1,.09,6,18),{color:0x3a3e49,data,at:shell.clone().multiply(place(0,-.10,0,.99,.99,.9,Math.PI/2))})
    // Air slots from front to back.
    for (const lean of [-.72,-.25,.25,.72]) s.add(strand([-.95,-.4,.2,.8].map(t=>v(Math.sin(lean)*Math.cos(t)*1.0,Math.cos(lean)*Math.cos(t)*1.0,Math.sin(t)*1.0)),.13,.05,.2,6,5),{color:0x2b2d35,data,at:shell})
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
  const thigh=.102*Math.sqrt(girth)*(kid?.80:1)
  for (const side of [-1,1]) {
    const x=side*(kid?.082:.105*girth),part=pose==='stand'?side*2:0,reach=person.hip*.53,shin=person.hip*.54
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
      s.add(tube(points,end>.55?[thigh*.94,thigh*.86*legs.wide,thigh*.80*legs.wide]:[thigh*.94,thigh*1.02*legs.wide,thigh*1.02*legs.wide],r),put(3,part,legs.cloth))
      // Turned-up hem, and cargo pockets with a flap.
      const lap=thigh*(end>.55?.80:1.02)*legs.wide+.006
      s.add(tube([at(end-.055),at(end+.004)],lap,r),put(3,part,new T.Color(legs.cloth).multiplyScalar(.80)))
      if (id==='dad' && pose==='stand') {
        s.add(ball,{...put(3,part,0xa98c5b),at:place(x+side*thigh*1.16,hip-.215,.010,.026,.066,.060)})
        s.box(x+side*thigh*1.20,hip-.170,.010,.034,.030,.112,0x977a4c,0,0,0,[3,part])
      }
    }
    const foot=path[2],turn=pose==='ground'?side*-1.2:side*.18,floor=pose==='stand'?.056:foot.y-.026
    if (legs.length<.6) s.add(tube([v(foot.x,foot.y+.07*(kid?.8:1),foot.z),v(foot.x,foot.y-.01,foot.z)],thigh*.53,r),put(3,part,0xfaf5ea))
    s.add(ball,{...put(3,part,legs.shoe),at:place(foot.x+Math.sin(turn)*.04,floor,foot.z+.050,(kid?.064:.074),(kid?.056:.062),(kid?.110:.136),0,turn)})
    s.add(ball,{...put(3,part,0xf6efe0),at:place(foot.x+Math.sin(turn)*.04,floor-.032,foot.z+.052,(kid?.068:.079),.024,(kid?.116:.143),0,turn)})
    if (id!=='grandma') for (const step of [0,1]) s.add(ball,{...put(3,part,0xfaf5ea),at:place(foot.x+Math.sin(turn)*(.075+step*.03),floor+.050-step*.014,foot.z+.080+step*.032,.030,.009,.009,.3,turn)})
  }

  // Torso. Everything worn is cut from the same surface, so pockets, bands and aprons hug the body.
  const long=shoulder-hip,seg=fine?26:14
  const hem=id==='girl'?(pose==='stand'?-.19:-.05):id==='grandma'?-.09:id==='mum'?-.07:-.06
  const cutOf:[number,number,number][]=id==='girl'
    ?[[hip+hem,.262,.240],[hip-.02,.218,.194],[hip+long*.40,.160,.130],[hip+long*.80,.178,.126],[shoulder+.010,.166,.108],[shoulder+.040,.118,.084],[shoulder+.062,.068,.062]]
    :[[hip+hem,.238,.186],[hip+long*.28,.204,.158],[hip+long*.60,.196,.148],[hip+long*.86,.206,.136],[shoulder+.006,.192,.116],[shoulder+.038,.140,.092],[shoulder+.062,.072,.066]]
  const wave=id==='girl'?9:7,deep=id==='girl'?.013:.006
  /** Point on the clothes at a height and an angle from the front. */
  const cloth=(y:number,a:number,lift=0)=>{
    let i=1
    while (i<cutOf.length-1 && cutOf[i][0]<y) i++
    const [y0,x0,z0]=cutOf[i-1],[y1,x1,z1]=cutOf[i],t=T.MathUtils.clamp((y-y0)/(y1-y0),0,1)
    const fold=deep*Math.cos(a*wave+id.length)*(1-T.MathUtils.smoothstep(y,hip+hem,hip+long*.45))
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
    const levels=[hip+hem,hip+hem*.4,hip+long*.10,hip+long*.28,hip+long*.45,hip+long*.60,hip+long*.74,hip+long*.86,hip+long*.94,shoulder+.006,shoulder+.024,shoulder+.038,shoulder+.052,shoulder+.062]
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
    s.add(geometry,id==='mum'?put(3,0,0xfffaf0):put(1,0))
  }
  if (legs.length) s.add(loft([ring(hip-.09,.176,.134),ring(hip+.04,.176,.134)],fine?14:8),put(3,0,legs.cloth))
  const seam=0xd2d2d2,button=(color:number,y:number,a=0,lift=.010,size=.010)=>{ const p=cloth(y,a,lift);blob(3,color,p.x,p.y,p.z,size,size,size*.6) }
  const neckline=(color:T.ColorRepresentation,slot:Slot)=>s.add(new T.TorusGeometry(1,.17,6,fine?18:10),{...put(slot,0,color),at:place(0,shoulder+.052,.004,.080*girth,.076*girth,.085,Math.PI/2+.10)})
  if (id!=='girl' && id!=='mum') band(hip+hem-.002,hip+hem+.022,.004,1,seam)
  if (id==='grandpa') {
    for (const side of [-1,1]) s.add(tube([v(side*.010,shoulder+.004,.128),v(side*.070,shoulder+.030,.108),v(side*.092,shoulder+.072,.012),v(side*.040,shoulder+.080,-.070)],[.014,.036,.030,.020],7,.42),put(1,0,0xf6f1e4))
    panel(shoulder-.155,shoulder+.004,strip(.11),.007,1,0xe4ddcc,3,2)
    panel(hip+long*.52,hip+long*.74,strip(.24,.62),.007,1,0xe9e3d4,2,4)
    panel(hip+long*.70,hip+long*.75,strip(.26,.62),.011,1,0xd8d0bd,1,4)
    for (const y of [.030,.080,.130]) button(0xb39c72,shoulder-y,0,.012)
  } else if (id==='grandma') {
    // Five-petal blossoms scattered over the cotton.
    const random=seeded(23),turned=new T.Vector3(),count=fine?46:20
    for (let i=0;i<count;i++) {
      const y=hip+hem+.045+(i+.5)/count*(long-hem-.06),a=i*2.399+random()*.4,tone=new T.Color(petals[i%4]),r=.022+random()*.009
      if (Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))<.14) continue
      const p=cloth(y,a,.0045),flower:number[]=[]
      turned.copy(cloth(y,a+.1)).sub(cloth(y,a-.1)).normalize()
      const above=v(0,1,0)
      for (let k=0;k<20;k++) {
        const tip=(n:number)=>{ const angle=n/20*Math.PI*2,reach=r*(.62+.42*Math.abs(Math.cos(angle*2.5)));return p.clone().addScaledVector(turned,Math.cos(angle)*reach).addScaledVector(above,Math.sin(angle)*reach) }
        flower.push(...p.toArray(),...tip(k).toArray(),...tip(k+1).toArray())
      }
      const geometry=new T.BufferGeometry()
      geometry.setAttribute('position',new T.Float32BufferAttribute(flower,3))
      geometry.computeVertexNormals()
      s.add(geometry,put(3,0,tone))
      s.add(new T.OctahedronGeometry(.007),{...put(3,0,0xf8dc83),at:place(p.x,p.y,p.z)})
    }
    panel(hip+hem,shoulder+.02,strip(.075),.006,1,0xeadfd6,6,2)
    for (let i=0;i<5;i++) button(0xc79a76,shoulder-.030-i*.105,0,.012,.011)
    for (const side of [-1,1]) s.add(tube([v(side*.012,shoulder+.012,.124),v(side*.070,shoulder+.034,.100),v(side*.088,shoulder+.066,.000)],[.022,.034,.020],7,.42),put(1,0,0xfffaf4))
  } else if (id==='dad') {
    neckline(seam,1)
    panel(hip+long*.55,hip+long*.76,strip(.25,.62),.007,1,0xe6e6e6,2,4)
  } else if (id==='mum') {
    // Open cardigan over a white top.
    const open=.40
    panel(hip+hem-.055,shoulder+.030,t=>[open*(1-.25*t),Math.PI*2-open*(1-.25*t)],.014,1,white,10,seg)
    for (const side of [-1,1]) panel(hip+hem-.057,shoulder+.034,t=>{ const a=side*open*(1-.25*t);return [a-.055,a+.055] },.021,1,0xdcdcdc,8,2)
    panel(hip+hem-.060,hip+hem-.030,()=>[open,Math.PI*2-open],.020,1,0xdcdcdc,1,seg)
    for (const side of [-1,1]) { panel(hip+.010,hip+long*.26,strip(.24,side*.86),.022,1,0xeeeeee,2,4);panel(hip+long*.22,hip+long*.28,strip(.25,side*.86),.027,1,0xd6d6d6,1,4) }
    for (let i=0;i<3;i++) button(0xb98a68,hip+.06+i*.12,open*.94,.027,.011)
  } else if (id==='boy') {
    band(hip+long*.36,hip+long*.60,.005,3,0xf8efdc)
    panel(hip+.012,hip+long*.42,t=>[-.78+.30*t,.78-.30*t],.014,1,0xe6e6e6,4)
    s.add(tube([v(-.112,shoulder+.030,.050),v(-.108,shoulder+.066,-.060),v(0,shoulder+.044,-.140),v(.108,shoulder+.066,-.060),v(.112,shoulder+.030,.050),v(0,shoulder-.002,.120),v(-.112,shoulder+.030,.050)],[.034,.050,.066,.050,.034,.028,.034],8,.9),put(1,0,0xe8e8e8))
    for (const side of [-1,1]) {
      const from=cloth(shoulder-.012,side*.26,.020),to=cloth(shoulder-.105,side*.24,.014)
      s.add(tube([from,to],.0065,5),put(3,0,0xfff8ea))
      blob(3,0xf26a2b,to.x,to.y-.006,to.z,.009,.014,.009)
    }
  } else if (id==='girl') {
    if (pose==='stand') band(hip+hem+.022,hip+hem+.050,.004,3,0xfff4e2)
    band(hip+long*.36,hip+long*.46,.006,3,0xfff4e2)
    // Round white collar in two halves.
    for (const side of [-1,1]) panel(shoulder-.034,shoulder+.050,t=>side>0?[.05+.10*(1-t)**3,Math.PI]:[-Math.PI,-.05-.10*(1-t)**3],.010,3,0xfff8ec,3,seg>>1)
    for (const y of [.075,.115]) button(0xfff4e2,shoulder-y,0,.008)
  } else if (id==='baker'||id==='barista') {
    const apron=id==='baker'?0x3f8450:0x4b4746,trim=id==='baker'?0x2f6a3b:0x7a5136,low=pose==='stand'?hip-.27:hip-.02,waist=hip+long*.24,top=hip+long*.78
    neckline(seam,1)
    // Skirt wraps round, the bib narrows toward the chest.
    panel(low,waist,t=>[-2.35+.15*t,2.35-.15*t],.020,3,apron,5,seg)
    panel(waist-.01,top,t=>{ const half=T.MathUtils.lerp(1.45,.58,T.MathUtils.smoothstep(t,0,.62));return [-half,half] },.018,3,apron,8)
    panel(low-.002,low+.022,strip(2.35),.025,3,trim,1,seg)
    panel(top-.030,top+.002,strip(.59),.024,3,trim,1)
    band(waist-.016,waist+.012,.026,3,trim)
    for (const side of [-1,1]) {
      s.add(tube([cloth(top-.02,side*.50,.024),cloth(shoulder-.02,side*.62,.018),v(side*.108*girth,shoulder+.058,.030),v(side*.100*girth,shoulder+.060,-.040),cloth(shoulder-.05,Math.PI-side*.60,.014),cloth(waist,Math.PI-side*.30,.016)],.017,6,.45),put(3,0,trim))
      panel(hip-.115,hip+.035,strip(.30,side*.50),.029,3,id==='baker'?0x4c9760:0x7a5136,2,5)
      panel(hip+.012,hip+.040,strip(.32,side*.50),.035,3,id==='baker'?trim:0x5f3d29,1,5)
    }
    button(id==='baker'?0xf6df9a:0xc9603e,top-.075,.26,.026,.022)
  } else {
    // Backpack with a front pocket, a handle and padded straps over both shoulders.
    neckline(seam,1)
    s.add(loft([{y:-.02,rx:.120,rz:.070},{y:.03,rx:.160,rz:.105},{y:.28,rx:.156,rz:.102},{y:.40,rx:.120,rz:.076},{y:.44,rx:.060,rz:.036}],fine?14:8),{...put(3,0,0x3e424d),at:place(0,hip+.06,-.225)})
    s.add(loft([{y:.03,rx:.090,rz:.030},{y:.06,rx:.116,rz:.044},{y:.18,rx:.112,rz:.044},{y:.21,rx:.090,rz:.030}],fine?12:8),{...put(3,0,0x5b6270),at:place(0,hip+.05,-.312)})
    s.add(tube([v(-.035,hip+.485,-.225),v(0,hip+.530,-.225),v(.035,hip+.485,-.225)],.010,5),put(3,0,0x5b6270))
    for (const side of [-1,1]) {
      s.add(tube([v(side*.100,shoulder+.010,-.150),v(side*.112*girth,shoulder+.062,-.030),v(side*.114*girth,shoulder+.052,.050),cloth(shoulder-.050,side*.74,.014),cloth(hip+long*.62,side*.80,.014),cloth(hip+long*.36,side*1.02,.013),cloth(hip+long*.22,side*1.75,.012)],[.022,.030,.030,.030,.028,.022,.016],7,.42),put(3,0,0x3e424d))
      const clip=cloth(hip+long*.66,side*.78,.026)
      blob(3,0xe8713a,clip.x,clip.y,clip.z,.018,.014,.010)
    }
  }
  s.add(tube([v(0,shoulder+.02,0),v(0,head-.13,.006)],.062*Math.sqrt(girth),r),put(0,0))

  // Arms. Points are shoulder, elbow and wrist.
  const sleeve={grandpa:.46,grandma:.92,dad:.46,mum:.80,boy:1,girl:.34,baker:.44,barista:.50,cyclist:.46}[id]
  const upper=kid?.17:.255,fore=kid?.15:.235,thick=(kid?.98:1.18)*Math.sqrt(girth)
  const arm=(side:number,elbow:T.Vector3,wrist:T.Vector3,part:number,open=false)=>{
    const root=v(side*across,shoulder-.005,0),bend=root.clone().add(elbow),hand=root.clone().add(wrist)
    const along=(t:number)=>t<.5?root.clone().lerp(bend,t*2):bend.clone().lerp(hand,t*2-1)
    const fabric:Slot=id==='girl'?3:1,hue=id==='girl'?0xfff8ec:white
    // The sleeve starts as a dome over the shoulder, so there is no seam.
    const axis=elbow.clone().normalize(),dome=[.97,.80,.45].map(k=>root.clone().addScaledVector(axis,-k*.062*thick)),round=[.24,.60,.89].map(k=>k*.062*thick)
    s.add(tube([along(.2),along(.5),along(.72),along(1)],[.040*thick,.037*thick,.037*thick,.027*thick],r),put(0,part))
    s.add(tube(sleeve>.6?[...dome,along(0),along(.28),along(.5),along(sleeve)]:[...dome,along(0),along(sleeve*.55),along(sleeve)],sleeve>.6?[...round,.062*thick,.062*thick,.056*thick,.052*thick]:[...round,.062*thick,.065*thick,.068*thick],r),put(fabric,part,hue))
    // Cuff.
    s.add(tube([along(sleeve-.07),along(Math.min(1,sleeve+.006))],(sleeve>.6?.055:.071)*thick,r),put(fabric,part,id==='girl'?0xf1e6d2:seam))
    const out=hand.clone().sub(bend).normalize(),palm=hand.clone().addScaledVector(out,.038*thick)
    // Mitten hand with a thumb.
    blob(0,white,palm.x,palm.y,palm.z,.044*thick,.048*thick,.044*thick,part)
    if (!open) blob(0,white,palm.x-side*.012,palm.y+.008*thick,palm.z+.040*thick,.018*thick,.026*thick,.020*thick,part)
    if (open) {
      const wide=v(0,0,1).cross(out).normalize()
      for (let i=0;i<4;i++) {
        const lean=(i-1.5)*.24,tip=palm.clone().addScaledVector(out,.092*thick*(i===0||i===3?.88:1)).addScaledVector(wide,lean*.13*thick)
        s.add(tube([palm.clone().addScaledVector(wide,(i-1.5)*.021*thick),tip],[.0165*thick,.0150*thick],6),put(0,part))
      }
      s.add(tube([palm,palm.clone().addScaledVector(wide,-side*.072*thick).addScaledVector(out,.030*thick)],[.0180*thick,.0155*thick],6),put(0,part))
    }
    return palm
  }
  const hang=(side:number)=>pose==='stand'?arm(side,v(side*.045,-upper,.004),v(side*.050,-upper-fore*.96,.055),side)
    :arm(side,v(side*.060,-upper*.92,.040),v(side*-.010,-upper-fore*.42,.210),side)
  if (rides) {
    for (const side of [-1,1]) pose==='cycle'?arm(side,v(side*.085,-.235,.090),v(side*.070,-.355,.300),0):arm(side,v(side*.105,-.210,.170),v(side*.110,-.235,.460),0)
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
    held(s,'cup',palm.x,palm.y+.030,palm.z+.060,high?-3:0)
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
  const hx=.158*size,hy=.180*size,hz=.158*size,at=place(0,head,.012,headScale),old=id==='grandpa'||id==='grandma'
  const local=(...a:Parameters<typeof place>)=>at.clone().multiply(place(...a))
  const skull=new T.SphereGeometry(1,fine?22:14,fine?16:10),position=skull.getAttribute('position'),normal=skull.getAttribute('normal'),p=new T.Vector3()
  const shape=(q:T.Vector3,grow=1)=>{ const low=Math.max(0,-q.y);q.set(q.x*hx*(1+.05*Math.exp(-((q.y+.35)**2)*9))*(1-.12*low**3)*grow,q.y*hy*grow,q.z*hz*(q.z>0?1:1-.25*low)*grow);return q }
  for (let i=0;i<position.count;i++) { p.fromBufferAttribute(position,i);normal.setXYZ(i,p.x,p.y*.7,p.z);shape(p);position.setXYZ(i,p.x,p.y,p.z) }
  s.add(skull,{...put(0,0),at})
  const onFace=(x:number,y:number,k=1.0)=>v(x*size,y*size,hz*k*Math.sqrt(Math.max(.03,1-(x*size/hx)**2-(y*size/hy)**2)))
  const ink=0x38262a
  /** Flat painted shape that follows the face. The rim can fade to another colour. */
  const decal=(outline:[number,number][],k:number,slot:Slot,color:T.ColorRepresentation,rim=color)=>{
    const count=outline.length,cx=outline.reduce((sum,q)=>sum+q[0],0)/count,cy=outline.reduce((sum,q)=>sum+q[1],0)/count,middle=onFace(cx,cy,k)
    const positions=[...middle.toArray()],index:number[]=[],inner=new T.Color(color),outer=new T.Color(rim)
    for (const [x,y] of outline) positions.push(...onFace(x,y,k).toArray())
    for (let i=0;i<count;i++) index.push(0,i+1,(i+1)%count+1)
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
    geometry.setIndex(index)
    geometry.computeVertexNormals()
    let i=0
    s.add(geometry,{...put(slot,0),at,color:(_,out)=>{ out.copy(i++?outer:inner) }})
  }
  const oval=(x:number,y:number,rx:number,ry=rx,count=fine?18:9):[number,number][]=>Array.from({length:count},(_,i)=>{ const a=i/count*Math.PI*2;return [x+Math.cos(a)*rx,y+Math.sin(a)*ry] })
  const stroke=(points:[number,number][],radius:number,color:number,k=1.012)=>s.add(tube(points.map(([x,y])=>onFace(x,y,k)),radius*size,5,.6),{...put(3,0,color),at})
  for (const side of [-1,1]) {
    s.add(ball,{...put(0,0),at:local(side*hx*1.01,-.018*size,-.006,.020*size,.038*size,.026*size)})
    if (old) stroke([[side*.034,-.004],[side*.056,.010],[side*.080,-.004]],.0052,ink)
    else {
      // The same button eyes as the players.
      decal(oval(side*.062,-.004,.0245,.0295),1.024,3,0xfffdf8)
      decal(oval(side*.060,-.005,.0180,.0235),1.034,3,0x2a1712,0x5a3524)
      decal(oval(side*.060+.006,.006,.0066,.0072,fine?10:6),1.044,3,white)
      stroke([[side*.038,.012],[side*.050,.024],[side*.064,.028],[side*.077,.023],[side*.087,.010]],.0036,ink,1.034)
      if (id==='mum'||id==='girl'||id==='baker') stroke([[side*.084,.014],[side*.095,.023]],.0028,ink,1.034)
    }
    decal(oval(side*.092,-.052,.026,.021),1.020,0,0xffc0ac,white)
    const lift=old?.040:.047
    s.add(tube([onFace(side*.032,lift+.007,1.02),onFace(side*.058,lift+.012,1.02),onFace(side*.088,lift-.005,1.02)],[.0055,.0075,.0050],5,.6),{...put(2,0,old?0xe0dcdc:0x8a8080),at})
  }
  s.add(ball,{...put(0,0),at:local(0,-.036*size,hz*.99,.016,.014,.016)})
  if (old||id==='cyclist'||id==='dad') stroke([[-.030,-.080],[-.012,-.089],[.012,-.089],[.030,-.079]],.0036,0x8a4038,1.022)
  else {
    const curve=(k:number,w:number,top:number,drop:number)=>{
      const outline:[number,number][]=[]
      for (let i=0;i<=8;i++) { const t=i/8*2-1;outline.push([w*t,top-.007*(1-t*t)]) }
      for (let i=1;i<8;i++) { const a=i/8*Math.PI;outline.push([w*Math.cos(a),top-drop*Math.sin(a)]) }
      return outline.reverse()
    }
    decal(curve(0,.036,-.072,.036),1.022,3,0x8c2833)
    decal(oval(0,-.098,.018,.008,10),1.031,3,0xf27b6d)
    decal(curve(0,.031,-.0735,.014),1.034,3,0xfffdf6)
  }

  // Hair, in the same bold shapes as the players.
  const shell=(front:number,nape:number,thick:number)=>{
    const geometry=new T.SphereGeometry(1,fine?26:16,fine?18:11),q=geometry.getAttribute('position')
    for (let i=0;i<q.count;i++) {
      p.fromBufferAttribute(q,i)
      const low=T.MathUtils.lerp(nape,front,T.MathUtils.smoothstep(p.z,-.10,.55)),cover=T.MathUtils.smoothstep(p.y,low-.07,low+.07)
      shape(p,T.MathUtils.lerp(.88,1+thick*1.35,cover))
      q.setXYZ(i,p.x,p.y,p.z)
    }
    geometry.computeVertexNormals()
    s.add(geometry,{...put(2,0),at})
  }
  const lock=(points:T.Vector3[],width:number,tip=0)=>s.add(strand(points.map(q=>q.multiplyScalar(size)),width*1.14*size,width*.62*size,tip,fine?6:4,fine?6:4),{...put(2,0),at})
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
    for (const [x,y] of [[-.09,.130],[-.045,.150],[.005,.158],[.055,.150],[.095,.125]]) lock([face(x,y,1.02),v(x+.025,y+.036,.090),v(x+.055,y+.010,-.020)],.036)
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
    for (const [x,reach] of [[-.100,.060],[-.055,.075],[-.005,.080],[.045,.070],[.090,.045]]) lock([face(x,.115,1.04),v(x+.015,.182,.120),v(x+reach,.194,.030),v(x+reach*1.2,.146,-.090)],.044,.1)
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
    fringe([[-.100,-.128,.020],[-.055,-.070,.046],[-.010,.012,.036],[.035,.056,.050],[.080,.112,.024]],.078)
    const cap=local(0,.030,-.010,1,1,1,-.16)
    s.add(new T.SphereGeometry(1,fine?22:14,fine?10:7,0,Math.PI*2,0,Math.PI*.5),{...put(3,0,0xd9cbaa),at:cap.clone().multiply(place(0,.030,0,.190,.168,.192))})
    s.add(new T.TorusGeometry(1,.060,6,fine?24:14),{...put(3,0,0xc4b38e),at:cap.clone().multiply(place(0,.034,0,.187,.189,.24,Math.PI/2))})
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
