import * as T from 'three'
import {matte,rimToon} from '../../game/vfx'
import {place,Sculpt,tube,v} from '../../game/sculpt'
import {addFigure,folk,type FolkId,type Pose} from '../characters/people'
import {bent,bicycle,kit,type Kit} from './props'

/** Everything that rolls. Metres, y=0 is the road, and every model faces +Z at rotation 0. */
export type VehicleId='van'|'crawler'|'pickup'|'scooter'|'bicycle'
export const vehicleNames:Record<VehicleId,string>={van:'Xe van',crawler:'Xe địa hình',pickup:'Xe bán tải',scooter:'Người đi xe máy',bicycle:'Người đi xe đạp'}
/** Half the length, for keeping a distance in traffic. */
export const vehicleHalf:Record<VehicleId,number>={van:1.85,crawler:1.65,pickup:1.95,scooter:.95,bicycle:.9}

type V3=[number,number,number]
/** Horizontal slice of a body: half width, rear end and front end at height y. */
type Slice=[y:number,half:number,back:number,front:number]
const glass=0x2c2a33,rubber=0x2a2a30,trim=0x3d3b42,chrome=0xd9d6d2,rimTone=0xe9dfe0,lamp=0xfff3cf,red=0xe2402f,amber=0xf59a2c

/** Soft box: rounded slices stacked into one smooth shell. */
function hull(slices:Slice[],corner:number) {
  const steps=4,positions:number[]=[],index:number[]=[],rows=[slices[0],...slices,slices[slices.length-1]]
  const wide=(steps+1)*4+1
  rows.forEach(([y,half,back,front],row)=>{
    const cap=row===0||row===rows.length-1,middle=(back+front)/2
    for (let i=0;i<wide;i++) {
      const n=i%(wide-1),c=Math.floor(n/(steps+1)),a=(-1+c+(n%(steps+1))/steps)*Math.PI/2
      const x=(c===1||c===2?1:-1)*(half-corner)+Math.sin(a)*corner,z=(c<2?front-corner:back+corner)+Math.cos(a)*corner
      positions.push(cap?0:x,y,cap?middle:z)
    }
  })
  for (let r=0;r<rows.length-1;r++) for (let j=0;j<wide-1;j++) { const a=r*wide+j,b=a+wide;index.push(a,a+1,b,a+1,b+1,b) }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setIndex(index)
  geometry.computeVertexNormals()
  const normal=geometry.getAttribute('normal')
  for (let r=0;r<rows.length;r++) {
    const a=r*wide,b=a+wide-1,n=v(normal.getX(a)+normal.getX(b),normal.getY(a)+normal.getY(b),normal.getZ(a)+normal.getZ(b)).normalize()
    for (const i of [a,b]) normal.setXYZ(i,n.x,n.y,n.z)
  }
  return geometry
}

/** Raised panel with round corners between four points, given anticlockwise from the lower left as seen from outside. */
function panel(corners:[V3,V3,V3,V3],lift:number,round=.14) {
  const [bl,br,tr,tl]=corners.map(c=>v(...c)),normal=br.clone().sub(bl).cross(tl.clone().sub(bl)).normalize()
  const wide=br.distanceTo(bl),high=tl.distanceTo(bl),rx=Math.min(.5,round/wide),ry=Math.min(.5,round/high),rim:T.Vector3[]=[]
  for (let c=0;c<4;c++) for (let i=0;i<=4;i++) {
    const a=(c+2+i/4)*Math.PI/2
    const u=(c===0||c===3?rx:1-rx)+Math.cos(a)*rx,w=(c<2?ry:1-ry)+Math.sin(a)*ry
    rim.push(bl.clone().lerp(br,u).lerp(tl.clone().lerp(tr,u),w))
  }
  const top=rim.map(p=>p.clone().addScaledVector(normal,lift)),middle=top.reduce((sum,p)=>sum.add(p),v(0,0,0)).divideScalar(top.length),points:number[]=[]
  rim.forEach((_,i)=>{
    const n=(i+1)%rim.length
    for (const p of [middle,top[i],top[n],rim[i],rim[n],top[n],rim[i],top[n],top[i]]) points.push(p.x,p.y,p.z)
  })
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(points,3))
  geometry.computeVertexNormals()
  return geometry
}

/** Paints panels straight onto a body, following its slope. */
function skin(k:Kit,slices:Slice[]) {
  const at=(y:number)=>{
    let i=0
    while (i<slices.length-2 && slices[i+1][0]<y) i++
    const [a,b]=[slices[i],slices[i+1]],t=T.MathUtils.clamp((y-a[0])/(b[0]-a[0]),0,1)
    return [1,2,3].map(n=>T.MathUtils.lerp(a[n],b[n],t))
  }
  return {
    at,
    /** `low` and `high` are the z range at the lower and upper edge. */
    side(side:number,y0:number,y1:number,low:[number,number],high:[number,number],color:number,lift=.014,round=.09) {
      const p=(y:number,z:number):V3=>[side*at(y)[0],y,z],[a,b]=side>0?[1,0]:[0,1]
      k.add(panel([p(y0,low[a]),p(y0,low[b]),p(y1,high[b]),p(y1,high[a])],lift,round),color)
    },
    front(y0:number,y1:number,low:[number,number],high:[number,number],color:number,lift=.014,round=.09) {
      const p=(y:number,x:number):V3=>[x,y,at(y)[2]]
      k.add(panel([p(y0,low[0]),p(y0,low[1]),p(y1,high[1]),p(y1,high[0])],lift,round),color)
    },
    back(y0:number,y1:number,low:[number,number],high:[number,number],color:number,lift=.014,round=.09) {
      const p=(y:number,x:number):V3=>[x,y,at(y)[1]]
      k.add(panel([p(y0,low[1]),p(y0,low[0]),p(y1,high[0]),p(y1,high[1])],lift,round),color)
    },
  }
}

function tyre(k:Kit,side:number,x:number,z:number,r:number,w:number,lugs=0) {
  const axis=(px:number)=>place(px,r,z,1,1,1,0,0,-side*Math.PI/2)
  const profile=[[.0005,-w/2],[r*.80,-w/2],[r*.95,-w*.42],[r,-w*.24],[r,w*.24],[r*.95,w*.42],[r*.80,w/2],[r*.62,w/2]].map(([a,b])=>new T.Vector2(a,b))
  k.add(new T.LatheGeometry(profile,lugs?22:24),rubber,axis(x))
  const rim=[[r*.62,w*.50],[r*.60,w*.54],[r*.52,w*.54],[r*.46,w*.30],[r*.24,w*.34],[r*.20,w*.50],[.0005,w*.52]].map(([a,b])=>new T.Vector2(a,b))
  k.add(new T.LatheGeometry(rim,20),rimTone,axis(x))
  for (let i=0;i<5;i++) { const a=i*1.2566;k.add(new T.CylinderGeometry(r*.075,r*.075,.012,8),trim,place(x+side*w*.33,r+Math.sin(a)*r*.36,z+Math.cos(a)*r*.36,1,1,1,0,0,Math.PI/2)) }
  for (let i=0;i<lugs;i++) for (const row of [-1,0,1]) {
    const a=(i+(row?.5:0))/lugs*Math.PI*2
    k.box(x+row*w*.33,r+Math.cos(a)*r*1.005,z+Math.sin(a)*r*1.005,w*.27,r*.10,r*.24,0x35353c,a)
  }
}
/** Dark wheel well with a flared lip in the body colour. */
function arch(k:Kit,side:number,x:number,y:number,z:number,r:number,color:number) {
  k.add(new T.CylinderGeometry(r,r,.10,22),0x201f25,place(x-side*.035,y,z,1,1,1,0,0,Math.PI/2))
  k.add(new T.TorusGeometry(r,.050,7,16,Math.PI),color,place(x+side*.004,y,z,1,1,1.3,0,Math.PI/2))
}
function mirror(k:Kit,side:number,x:number,y:number,z:number,color:number) {
  k.rod([[x,y-.05,z],[x+side*.10,y,z+.02]],.018,trim,5)
  k.box(x+side*.17,y+.045,z+.02,.17,.125,.075,color)
  k.box(x+side*.17,y+.045,z-.022,.14,.095,.010,0xb9b4bd)
}
function numberPlate(k:Kit,y:number,z:number,face:1|-1) {
  k.box(0,y,z,.40,.15,.020,0xfff3dc)
  k.box(0,y+.056,z+face*.008,.38,.030,.012,0x2a9c94)
  for (const [x,w] of [[-.125,.055],[-.055,.045],[.030,.055],[.100,.045],[.150,.030]] as const) k.box(x,y-.014,z+face*.010,w,.064,.010,0x3a3442)
}
/** Rack with bars and whatever the family is taking along. */
function roofRack(k:Kit,y:number,w:number,z0:number,z1:number) {
  for (const h of [0,.17]) {
    for (const x of [-w,w]) k.rod([[x,y+h,z0],[x,y+h,z1]],.024,trim,6)
    for (const z of [z0,z1]) k.rod([[-w,y+h,z],[w,y+h,z]],.024,trim,6)
  }
  for (const x of [-w,w]) for (let i=0;i<=4;i++) { const z=T.MathUtils.lerp(z0,z1,i/4);k.rod([[x,y-(i%2?0:.05),z],[x,y+.17,z]],.018,trim,5) }
  for (let i=1;i<5;i++) { const z=T.MathUtils.lerp(z0,z1,i/5);k.rod([[-w,y,z],[w,y,z]],.014,trim,5) }
}
function mat(k:Kit,a:V3,b:V3,r:number,color:number,strap:number) {
  const [p,q]=[v(...a),v(...b)],on=(t:number)=>p.clone().lerp(q,t).toArray() as V3
  k.rod([a,b],r,color,16)
  for (const t of [.18,.82]) k.rod([on(t-.03),on(t+.03)],r*1.05,strap,16)
  for (const t of [-.004,1.004]) k.rod([on(t),on(t+(t>0?.012:-.012))],r*.62,new T.Color(color).multiplyScalar(.78),12)
}

const shade=(color:number,k:number)=>new T.Color(color).multiplyScalar(k).getHex(),tintUp=(color:number,k:number)=>new T.Color(color).lerp(new T.Color(0xffffff),k).getHex()

function van(k:Kit,color:number) {
  const body:Slice[]=[[.24,.70,-1.60,1.56],[.30,.80,-1.70,1.67],[.62,.82,-1.72,1.70],[.96,.80,-1.69,1.67],[1.02,.775,-1.655,1.60],[1.94,.60,-1.36,1.00],[2.02,.56,-1.30,.93],[2.05,.46,-1.18,.82]]
  const deep=shade(color,.80),light=tintUp(color,.16)
  k.add(hull(body,.13),color)
  const p=skin(k,body)
  for (const side of [-1,1]) {
    p.side(side,1.08,1.86,[.52,1.36],[.44,.88],glass)
    p.side(side,.70,1.84,[-1.40,.34],[-1.10,.30],light,.012,.07)
    p.side(side,.40,.86,[-1.36,.36],[-1.36,.36],deep,.004,.05)
    k.box(side*.835,.93,.62,.035,.050,.17,trim)
    k.box(side*.830,.72,-1.48,.020,.17,.08,trim)
    k.box(side*.835,.64,1.42,.020,.055,.10,amber)
    mirror(k,side,.76,1.12,1.26,color)
    for (const z of [-1.02,1.02]) { arch(k,side,side*.815,.34,z,.385,color);tyre(k,side,side*.76,z,.33,.21) }
    // Rear doors, lamps and front lights.
    p.back(1.12,1.80,side>0?[.07,.60]:[-.60,-.07],side>0?[.07,.46]:[-.46,-.07],glass)
    k.box(side*.24,.90,-1.700,.24,.060,.045,trim)
    k.box(side*.68,.62,-1.700,.17,.38,.060,trim)
    k.box(side*.68,.71,-1.728,.11,.16,.030,red);k.box(side*.68,.585,-1.728,.11,.075,.030,amber);k.box(side*.68,.505,-1.728,.11,.070,.030,0xf3dfe0)
    k.add(new T.CylinderGeometry(.155,.155,.06,20),trim,place(side*.52,.70,1.695,1,1,1,Math.PI/2))
    k.add(new T.CylinderGeometry(.120,.130,.05,20),lamp,place(side*.52,.70,1.725,1,1,1,Math.PI/2))
  }
  k.box(0,1.05,-1.655,.018,1.00,.02,deep)
  p.front(1.10,1.86,[-.62,.62],[-.46,.46],glass)
  for (const x of [-.32,.12]) k.rod([[x,1.12,1.565],[x+.30,1.26,1.485]],.016,trim,5)
  k.box(0,.70,1.690,.72,.16,.05,trim)
  for (const y of [.66,.74]) k.box(0,y,1.718,.66,.022,.012,chrome)
  k.add(hull([[.24,.78,-.12,.12],[.28,.84,-.15,.15],[.44,.84,-.15,.15],[.48,.78,-.12,.12]],.10),trim,place(0,0,1.66))
  k.add(hull([[.24,.78,-.12,.12],[.28,.84,-.15,.15],[.44,.84,-.15,.15],[.48,.78,-.12,.12]],.10),trim,place(0,0,-1.70))
  numberPlate(k,.37,1.815,1);numberPlate(k,.37,-1.855,-1)
  k.box(-.52,.37,-1.852,.30,.085,.012,0xe2574b);k.box(.52,.37,-1.852,.22,.075,.012,0x2a9c94)
  roofRack(k,2.10,.50,-1.18,.62)
  mat(k,[-.27,2.29,-1.10],[-.27,2.29,-.30],.18,0x3a6fd0,0xc9713f)
  k.box(.20,2.26,-.82,.46,.30,.50,0xe2492f);k.box(.20,2.44,-.82,.50,.075,.54,0xf7e7e2);k.box(.20,2.51,-.82,.44,.075,.47,0xfdf5f0)
  k.rod(bent([[-.06,2.44,-.60],[-.06,2.36,-.48],[.46,2.36,-.48],[.46,2.44,-.60]]),.017,0xf7e7e2,6)
  k.can(-.24,2.23,.20,.17,.17,.24,0x34323a,18)
  k.box(.20,2.19,.22,.34,.16,.30,0xb56a3f)
  // Teddy riding on top of the boxes.
  k.ball(.20,2.33,.22,.095,.085,.080,0xd9824a);k.ball(.20,2.46,.23,.085,.078,.078,0xd9824a)
  for (const side of [-1,1]) { k.ball(.20+side*.066,2.525,.225,.030,.030,.022,0xd9824a);k.ball(.20+side*.028,2.470,.305,.009,.011,.007,0x2a1c20) }
  k.ball(.20,2.445,.305,.028,.022,.016,0xf3cfa4)
}

function crawler(k:Kit,color:number) {
  const lift=.36,deep=shade(color,.80)
  const body:Slice[]=[[.36+lift,.62,-1.18,1.20],[.42+lift,.72,-1.30,1.34],[.66+lift,.74,-1.33,1.38],[.88+lift,.70,-1.28,1.32],[.96+lift,.64,-1.22,1.22],[1.00+lift,.54,-1.10,1.10]]
  const cabin:Slice[]=[[.90+lift,.68,-1.24,.66],[1.40+lift,.55,-.98,.26],[1.50+lift,.50,-.90,.18],[1.53+lift,.40,-.80,.08]]
  k.add(hull(body,.20),color);k.add(hull(cabin,.15),color)
  const p=skin(k,cabin)
  for (const side of [-1,1]) {
    p.side(side,1.00+lift,1.40+lift,[-.20,.46],[-.20,.16],glass,.014,.06)
    p.side(side,1.00+lift,1.40+lift,[-1.05,-.32],[-.84,-.32],glass,.014,.06)
    k.box(side*.735,.84+lift,-.12,.030,.040,.14,trim)
    k.box(side*.745,.70+lift,.46,.022,.055,.10,amber)
    mirror(k,side,.62,1.02+lift,.46,chrome)
    for (const z of [-.92,.92]) {
      k.add(new T.TorusGeometry(.44,.060,7,16,Math.PI),trim,place(side*.70,.60,z,1,1,1.7,0,Math.PI/2))
      k.add(new T.CylinderGeometry(.42,.42,.10,20),0x201f25,place(side*.665,.60,z,1,1,1,0,0,Math.PI/2))
      tyre(k,side,side*.80,z,.46,.36,14)
      k.rod([[side*.40,.46,z],[side*.50,.86,z*.92]],.045,chrome,8)
    }
    k.add(new T.CylinderGeometry(.170,.150,.09,22),chrome,place(side*.48,.80+lift,1.30,1,1,1,Math.PI/2))
    k.add(new T.CylinderGeometry(.130,.145,.05,22),lamp,place(side*.48,.80+lift,1.355,1,1,1,Math.PI/2))
    k.box(side*.55,.76+lift,-1.325,.13,.22,.040,red)
    k.rod(bent([[side*.36,.50+lift,1.42],[side*.36,.72+lift,1.52],[side*.33,.90+lift,1.50]]),.030,trim,7)
    k.rod([[side*.24,.46,-.92],[side*.76,.46,-.92]],.050,darkAxle,8);k.rod([[side*.24,.46,.92],[side*.76,.46,.92]],.050,darkAxle,8)
  }
  for (const z of [-.92,.92]) k.ball(0,.46,z,.24,.13,.13,darkAxle)
  k.rod([[0,.50,-.92],[0,.60,.92]],.045,darkAxle,7)
  p.front(1.02+lift,1.42+lift,[-.52,.52],[-.40,.40],glass)
  p.back(1.04+lift,1.40+lift,[-.46,.46],[-.36,.36],glass)
  for (const x of [-.34,.06]) k.rod([[x,1.02+lift,.595],[x+.24,1.10+lift,.525]],.014,chrome,5)
  // Black bonnet with a chrome filter, then the bull bar with its winch.
  k.add(hull([[.94+lift,.40,.62,1.24],[1.00+lift,.38,.62,1.20],[1.035+lift,.30,.64,1.10]],.10),trim)
  k.add(new T.CylinderGeometry(.115,.115,.12,18),chrome,place(.14,1.11+lift,.86,1,1,1,Math.PI/2));k.add(new T.CylinderGeometry(.070,.070,.14,14),trim,place(.14,1.11+lift,.86,1,1,1,Math.PI/2))
  k.rod([[-.08,1.00+lift,.86],[-.08,1.22+lift,.86]],.045,chrome,9)
  k.box(0,.68+lift,1.365,.62,.22,.04,0x222128)
  k.rod(bent([[-.70,.52+lift,1.34],[-.62,.50+lift,1.48],[0,.50+lift,1.54],[.62,.50+lift,1.48],[.70,.52+lift,1.34]]),.050,trim,8)
  k.rod(bent([[-.34,.88+lift,1.50],[0,.91+lift,1.53],[.34,.88+lift,1.50]]),.030,trim,7)
  for (let i=0;i<4;i++) k.box(-.225+i*.15,.835+lift,1.54,.125,.075,.045,lamp)
  k.rod([[-.18,.63+lift,1.55],[.18,.63+lift,1.55]],.075,0x34343b,12)
  for (const side of [-1,1]) k.rod([[side*.18,.63+lift,1.55],[side*.225,.63+lift,1.55]],.115,0x2f7fd0,14)
  k.box(0,.40+lift,1.38,.54,.14,.05,0x77757d,-.25)
  k.box(0,.60+lift,-1.36,1.16,.10,.12,trim)
  numberPlate(k,.60+lift,-1.43,-1)
  k.box(0,.42+lift,0,1.34,.07,2.0,deep)
  roofRack(k,1.60+lift,.44,-.86,.06)
  mat(k,[-.16,1.76+lift,-.86],[-.16,1.86+lift,.10],.14,0x4fb39a,0xe0672f)
  k.box(.21,1.70+lift,-.42,.32,.20,.44,0xa85a3c);k.box(.21,1.81+lift,-.42,.28,.05,.38,0xf3e4e0)
}
const darkAxle=0x6d6a75

function pickup(k:Kit,color:number) {
  const deep=shade(color,.78),light=tintUp(color,.14)
  const base:Slice[]=[[.24,.70,-1.72,1.64],[.30,.79,-1.82,1.76],[.62,.80,-1.84,1.78],[.88,.79,-1.83,1.75],[.92,.75,-1.79,1.70]]
  const cab:Slice[]=[[.80,.79,.02,1.76],[1.00,.77,.06,1.68],[1.92,.60,.22,1.16],[2.00,.56,.28,1.10],[2.03,.46,.38,1.00]]
  k.add(hull(base,.12),color);k.add(hull(cab,.13),color)
  const p=skin(k,cab)
  p.front(1.08,1.86,[-.62,.62],[-.47,.47],glass)
  p.front(1.70,1.86,[-.495,.495],[-.465,.465],0xf4e2dc,.024,.03)
  for (const x of [-.34,.10]) k.rod([[x,1.12,1.655],[x+.32,1.22,1.600]],[.034,.022],trim,6)
  p.back(1.12,1.62,[-.50,.50],[-.42,.42],light,.014,.05);p.back(1.68,1.86,[-.40,.40],[-.37,.37],light,.014,.03)
  // Open bed: a dark floor framed by thick rails.
  k.box(0,.93,-.90,1.36,.02,1.62,0x3f4650)
  for (const side of [-1,1]) {
    k.box(side*.75,1.01,-.90,.10,.24,1.86,color);k.box(side*.765,1.12,-.90,.15,.06,1.90,light)
    p.side(side,1.10,1.84,[.34,1.44],[.36,.98],glass)
    k.box(side*.805,.95,.42,.035,.050,.16,trim);k.box(side*.808,.62,1.42,.022,.055,.10,amber)
    mirror(k,side,.76,1.10,1.40,trim)
    for (const z of [-1.08,1.06]) { arch(k,side,side*.795,.34,z,.385,deep);tyre(k,side,side*.745,z,.33,.21) }
    k.add(new T.CylinderGeometry(.165,.165,.05,22),0x1f1e24,place(side*.50,.76,1.775,1,1,1,Math.PI/2))
    k.add(new T.CylinderGeometry(.130,.140,.05,22),0xf3dfe6,place(side*.50,.76,1.805,1,1,1,Math.PI/2))
    for (const [dx,dy] of [[-1,-1],[1,-1],[-1,1],[1,1]]) k.ball(side*.50+dx*.045,.76+dy*.045,1.832,.036,.036,.014,0xffffff)
    k.box(side*.42,.42,1.855,.17,.24,.10,trim)
    k.box(side*.56,.66,-1.845,.34,.15,.04,trim);k.box(side*.60,.66,-1.868,.20,.095,.024,red);k.box(side*.475,.66,-1.868,.055,.095,.024,amber)
  }
  k.box(0,1.01,-1.80,1.50,.24,.10,color);k.box(0,1.12,-1.815,1.66,.06,.15,light)
  k.box(0,.76,1.765,1.26,.24,.05,trim);k.box(0,.76,1.79,.62,.15,.02,0x4a474f)
  for (const z of [1.78,-1.84]) k.add(hull([[.24,.74,-.10,.10],[.28,.82,-.12,.12],[.46,.82,-.12,.12],[.50,.76,-.09,.09]],.08),color,place(0,0,z))
  numberPlate(k,.38,1.908,1);numberPlate(k,.38,-1.968,-1)
  k.box(-.54,.38,-1.965,.26,.080,.012,0xe2574b)
  // Loaded with fruit crates and a football.
  for (const [x,z,tone] of [[-.36,-.46,0xf08a2e],[-.36,-1.10,0x7fb03f],[.30,-.52,0xe2573f]] as const) {
    k.box(x,1.04,z,.56,.22,.50,0xc08a55);k.box(x,1.06,z,.50,.20,.44,0x8f5f38)
    for (let i=0;i<6;i++) k.ball(x-.16+(i%3)*.16,1.17+(i%2)*.012,z-.11+Math.floor(i/3)*.22,.092,.080,.105,tone)
  }
  k.ball(.34,1.13,-1.22,.19,.19,.19,0xfff6e6)
  for (let i=0;i<6;i++) { const a=i*1.05;k.ball(.34+Math.cos(a)*.155,1.13+Math.sin(a*2)*.09,-1.22+Math.sin(a)*.155,.045,.045,.045,0x2f3340) }
}

const drivers:{id:FolkId;shirt:number;skin:number;hair:number}[]=[
  {id:'dad',shirt:0x3f78ac,skin:0xe9ac7c,hair:0x2b2230},{id:'mum',shirt:0xf0a08c,skin:0xf6c89f,hair:0x33262c},{id:'cyclist',shirt:0xf0b53d,skin:0xb97a50,hair:0x23222c},
]

/** City scooter: big leg shield, flat floor, long seat and a box at the back. */
function scooter(k:Kit,color:number,who:number) {
  const deep=shade(color,.76),front=.66,rear=-.58,r=.25
  for (const z of [front,rear]) {
    k.add(new T.TorusGeometry(r-.062,.064,9,24),rubber,place(0,r,z,1,1,1.05,0,Math.PI/2))
    k.add(new T.CylinderGeometry(r*.56,r*.56,.085,18),rimTone,place(0,r,z,1,1,1,0,0,Math.PI/2));k.add(new T.CylinderGeometry(r*.20,r*.20,.12,10),trim,place(0,r,z,1,1,1,0,0,Math.PI/2))
  }
  // Mudguard, leg shield, floor and the rounded tail.
  k.add(new T.TorusGeometry(r+.030,.062,8,14,2.3),color,place(0,r,front,1,1,1.5,0,Math.PI/2,0).multiply(place(0,0,0,1,1,1,0,0,.42)))
  k.add(hull([[.30,.20,-.05,.07],[.36,.25,-.06,.08],[.72,.24,-.05,.09],[.93,.17,-.06,.08],[.97,.12,-.04,.05]],.05),color,place(0,0,.40,1,1,1,-.16))
  k.add(hull([[.24,.17,-.34,.38],[.27,.21,-.38,.42],[.33,.21,-.38,.42],[.35,.19,-.36,.40]],.05),trim)
  k.add(hull([[.30,.15,-.72,-.12],[.38,.20,-.80,-.08],[.58,.205,-.88,-.08],[.68,.17,-.90,-.10],[.71,.13,-.86,-.14]],.10),color)
  k.add(hull([[.69,.14,-.78,-.04],[.72,.17,-.84,0],[.77,.165,-.84,.02],[.80,.12,-.78,-.03]],.09),0x6b4330)
  for (const side of [-1,1]) {
    k.box(side*.206,.52,-.46,.012,.10,.46,deep)
    k.rod([[side*.085,r,front],[side*.085,.62,.52]],.024,chrome,6)
    k.rod(bent([[side*.05,1.02,.40],[side*.18,1.07,.40],[side*.36,1.03,.33]]),.016,trim,6);k.rod([[side*.25,1.055,.375],[side*.37,1.025,.325]],.026,rubber,7)
    k.rod([[side*.20,1.06,.39],[side*.27,1.23,.42]],.009,trim,4);k.add(new T.CylinderGeometry(.062,.062,.016,14),trim,place(side*.285,1.265,.42,1,1,1,Math.PI/2))
    k.box(side*.15,.62,.505,.055,.045,.03,amber);k.box(side*.13,.57,-.885,.05,.05,.03,amber)
  }
  k.add(hull([[.96,.13,-.07,.08],[1.00,.16,-.09,.11],[1.09,.15,-.08,.10],[1.12,.10,-.05,.06]],.06),color,place(0,0,.41))
  k.add(new T.CylinderGeometry(.088,.098,.045,18),lamp,place(0,1.045,.525,1,1,1,Math.PI/2));k.add(new T.TorusGeometry(.094,.014,6,18),chrome,place(0,1.045,.535))
  k.box(0,.60,-.895,.17,.075,.035,red);k.box(0,.44,-.845,.20,.13,.016,0xfff3dc)
  k.rod([[.20,.30,-.30],[.225,.32,-.86]],[.040,.052],chrome,9)
  k.rod(bent([[-.13,.74,-.72],[-.14,.83,-.98],[.14,.83,-.98],[.13,.74,-.72]]),.013,chrome,5)
  k.box(0,1.00,-.84,.36,.30,.32,who%2?0x2a9c94:0xe2573f);k.box(0,1.165,-.84,.38,.045,.34,cream)
}
const cream=0xfff3dc

const paint:Record<VehicleId,number>={van:0xf5a81f,crawler:0xa9c92c,pickup:0x83bd8c,scooter:0x5fb4b0,bicycle:0x2f8f92}
const riders=[{id:'cyclist',shirt:0xeee2c8,skin:0xe9ae7f},{id:'mum',shirt:0xf2c6b8,skin:0xf6c89f},{id:'dad',shirt:0xe8713a,skin:0xb97a50}] as {id:FolkId;shirt:number;skin:number;hair?:number}[]
/** Who sits on a scooter or bicycle, and how. The caller has the figure modelled and hands it to `vehicle`. */
export function riderOf(id:VehicleId,who:number):{id:FolkId;pose:Pose;shirt:number;skin:number;hair:number;at:T.Matrix4}|undefined {
  if (id!=='scooter' && id!=='bicycle') return
  const list=id==='scooter'?drivers:riders,rider=list[who%list.length]
  return {hair:folk.find(p=>p.id===rider.id)!.hairs[0],...rider,pose:id==='scooter'?'ride':'cycle',at:id==='scooter'?place(0,.735,-.20):place(0,.905,-.25)}
}
export function vehicle(id:VehicleId,color=paint[id],who=0,figure?:T.BufferGeometry) {
  const s=new Sculpt(),k=kit(s,0,0)
  if (id==='van') van(k,color)
  else if (id==='crawler') crawler(k,color)
  else if (id==='pickup') pickup(k,color)
  else if (id==='scooter') scooter(k,color,who)
  else bicycle(s,0,0,-Math.PI/2,color,0)
  const rider=riderOf(id,who)
  if (rider && figure) addFigure(s,figure,rider.at,rider)
  const mesh=s.mesh(id==='scooter'||id==='bicycle'?matte({vertexColors:true}):rimToon({vertexColors:true}))
  mesh.name=id
  return mesh
}
