import * as T from 'three'

/**
 * Street props for the "Angular Golden-Hour" direction (concept column B).
 *
 * Units are metres, y=0 is the ground, and every model faces +Z at rotation 0.
 * Each call bakes one vertex-coloured mesh with its own geometry and material,
 * so a prop costs one draw call and disposeTree can free it independently.
 */
export type StreetModelKind='car'|'house'|'truck'|'motorbike'

type Vec=[x:number,y:number,z:number]
/** Side-profile point: z, y, and the half-width of the solid at that point. */
type Profile=[z:number,y:number,half:number]

const paint={
  gold:0xe9a83a, goldLight:0xf4c05c, goldDark:0xc27f2a,
  glass:0x4b5559, rubber:0x2f2b2c, trim:0x453d3b, metal:0x9a9188, hub:0xc9b89c,
  lamp:0xfff0c4, tail:0xb8432f, plate:0xf3e6c8,
  wall:0xf0d08c, roof:0x9a5530, roofDark:0x74402a, wood:0xb06f3d, woodDark:0x7d4a2c, brick:0xa95f3c,
  jacket:0x6f4429, jeans:0x3d6570, boot:0x3a2c28,
}

const up=new T.Vector3(0,1,0)
const forward=new T.Vector3(0,0,1)

class Builder {
  private positions:number[]=[]
  private colors:number[]=[]

  private add(color:number,geometry:T.BufferGeometry,matrix:T.Matrix4) {
    const flat=geometry.index?geometry.toNonIndexed():geometry
    const source=flat.getAttribute('position')
    const point=new T.Vector3(),tint=new T.Color(color)
    for (let i=0;i<source.count;i++) {
      point.fromBufferAttribute(source,i).applyMatrix4(matrix)
      this.positions.push(point.x,point.y,point.z)
      this.colors.push(tint.r,tint.g,tint.b)
    }
  }

  private place(at:Vec,rotation:Vec=[0,0,0]) {
    return new T.Matrix4().compose(
      new T.Vector3(...at),
      new T.Quaternion().setFromEuler(new T.Euler(...rotation)),
      new T.Vector3(1,1,1),
    )
  }

  private between(a:Vec,b:Vec,axis:T.Vector3) {
    const start=new T.Vector3(...a),end=new T.Vector3(...b)
    const direction=end.clone().sub(start),length=direction.length()
    const turn=new T.Quaternion().setFromUnitVectors(axis,direction.divideScalar(length))
    return {length,matrix:new T.Matrix4().compose(start.add(end).multiplyScalar(.5),turn,new T.Vector3(1,1,1))}
  }

  box(color:number,size:Vec,at:Vec,rotation?:Vec) {
    this.add(color,new T.BoxGeometry(...size),this.place(at,rotation))
  }

  /** Rectangular beam between two points. */
  bar(color:number,a:Vec,b:Vec,width:number,height=width) {
    const {length,matrix}=this.between(a,b,forward)
    this.add(color,new T.BoxGeometry(width,height,length),matrix)
  }

  /** Faceted, optionally tapered cylinder between two points. */
  limb(color:number,a:Vec,b:Vec,startRadius:number,endRadius=startRadius,sides=6) {
    const {length,matrix}=this.between(a,b,up)
    this.add(color,new T.CylinderGeometry(endRadius,startRadius,length,sides),matrix)
  }

  /** Upright ring in the rolling plane (axis along x). */
  ring(color:number,at:Vec,radius:number,tube:number) {
    this.add(color,new T.TorusGeometry(radius,tube,5,16),this.place(at,[0,Math.PI/2,0]))
  }

  shape(color:number,geometry:T.BufferGeometry,at:Vec,rotation?:Vec) {
    this.add(color,geometry,this.place(at,rotation))
  }

  /** Extrudes a side profile across x. Half-widths may vary to taper the solid. */
  prism(color:number,profile:Profile[],at:Vec=[0,0,0],yaw=0) {
    const outline=profile.map(([z,y])=>new T.Vector2(z,y))
    const points=[...profile]
    if (T.ShapeUtils.isClockWise(outline)) {
      outline.reverse()
      points.reverse()
    }
    const vertices:number[]=[]
    const put=(index:number,side:number)=>{
      const [z,y,half]=points[index]
      vertices.push(side*half,y,z)
    }
    for (const [a,b,c] of T.ShapeUtils.triangulateShape(outline,[])) {
      put(a,-1); put(b,-1); put(c,-1)
      put(c,1); put(b,1); put(a,1)
    }
    points.forEach((_,a)=>{
      const b=(a+1)%points.length
      put(a,-1); put(a,1); put(b,1)
      put(a,-1); put(b,1); put(b,-1)
    })
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
    this.add(color,geometry,this.place(at,[0,yaw,0]))
  }

  wheel(x:number,z:number,radius:number,width:number) {
    const disc=(color:number,r:number,w:number,sides:number)=>
      this.limb(color,[x-w/2,radius,z],[x+w/2,radius,z],r,r,sides)
    disc(paint.rubber,radius,width,14)
    disc(paint.hub,radius*.6,width+.03,10)
    disc(paint.trim,radius*.2,width+.05,6)
  }

  build(name:string) {
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(this.positions,3))
    geometry.setAttribute('color',new T.Float32BufferAttribute(this.colors,3))
    // The geometry is unindexed, so these are per-face normals: crisp facets.
    geometry.computeVertexNormals()
    const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true,roughness:1}))
    mesh.name=name
    mesh.castShadow=true
    mesh.receiveShadow=true
    return mesh
  }
}

/** Wheel-arch notch, ordered rear to front for the underside of a profile. */
function arch(z:number,y:number,radius:number,half:number):Profile[] {
  return Array.from({length:7},(_,i)=>{
    const angle=Math.PI*(1-i/6)
    return [z+Math.cos(angle)*radius,y+Math.sin(angle)*radius,half]
  })
}

/** 3.7 m three-door hatchback. */
function car(b:Builder) {
  b.prism(paint.gold,[
    [-1.74,.3,.76],...arch(-1.12,.3,.36,.8),...arch(1.14,.3,.36,.8),[1.74,.3,.72],
    [1.84,.44,.74],[1.81,.7,.74],[1.68,.79,.74],[.88,.95,.77],[-1.62,.98,.77],[-1.79,.88,.76],[-1.81,.45,.76],
  ])
  b.box(paint.trim,[1.24,.36,3.2],[0,.45,0])
  b.prism(paint.glass,[[-1.64,.94,.73],[.96,.92,.73],[.2,1.38,.59],[-1.36,1.38,.59]])
  b.prism(paint.goldLight,[[-1.44,1.36,.63],[.24,1.36,.63],[.1,1.44,.55],[-1.3,1.44,.55]])
  for (const side of [-1,1]) {
    b.bar(paint.gold,[side*.73,.92,.96],[side*.6,1.38,.2],.07)
    b.bar(paint.gold,[side*.74,.94,-.34],[side*.605,1.38,-.32],.05,.09)
    b.bar(paint.gold,[side*.735,.94,-1.5],[side*.6,1.38,-1.26],.06,.26)
    b.box(paint.trim,[.03,.09,1.46],[side*.8,.4,.01])
    for (const seam of [-.38,.66]) b.box(paint.goldDark,[.012,.46,.018],[side*.792,.69,seam])
    b.box(paint.trim,[.03,.035,.16],[side*.795,.84,-.2])
    b.box(paint.trim,[.15,.11,.1],[side*.84,1,.64])
    b.box(paint.lamp,[.3,.14,.06],[side*.55,.68,1.81])
    b.box(paint.tail,[.2,.22,.05],[side*.62,.77,-1.795])
    for (const z of [-1.12,1.14]) b.wheel(side*.71,z,.3,.19)
  }
  b.box(paint.trim,[.74,.1,.05],[0,.68,1.81])
  b.box(paint.trim,[1.52,.17,.16],[0,.42,1.81])
  b.box(paint.trim,[1.54,.17,.14],[0,.44,-1.79])
  b.box(paint.plate,[.42,.1,.02],[0,.43,1.9])
  b.box(paint.plate,[.42,.11,.02],[0,.68,-1.81])
}

/** 5.6 m parcel van with a separate cargo box. */
function truck(b:Builder) {
  b.box(paint.trim,[1.1,.24,5.1],[0,.68,-.2])
  b.prism(paint.gold,[
    [.9,.42,.92],...arch(1.85,.42,.51,.92),[2.64,.42,.9],
    [2.68,1.08,.9],[2.58,1.24,.9],[2.22,2.04,.84],[2.08,2.12,.8],[.9,2.12,.82],
  ])
  // Glass solids run through the cab and stand 1-2 cm proud on both sides.
  b.prism(paint.glass,[[2.58,1.28,.78],[2.6,1.29,.78],[2.28,2,.73],[2.2,1.98,.73]])
  b.prism(paint.glass,[[1.18,1.28,.925],[2.36,1.28,.915],[2.09,1.92,.865],[1.18,1.92,.855]])
  b.box(paint.goldLight,[2.04,1.92,3.5],[0,1.86,-1])
  b.box(paint.goldDark,[2.08,.09,3.54],[0,.92,-1])
  b.box(paint.goldDark,[2.08,.07,3.54],[0,2.81,-1])
  for (const side of [-1,1]) {
    for (const z of [-2.74,.74]) b.box(paint.goldDark,[.07,1.86,.07],[side*1.01,1.86,z])
    // Generic taped-parcel emblem.
    b.box(paint.wood,[.03,.72,.86],[side*1.02,1.86,-1])
    b.box(paint.plate,[.04,.72,.14],[side*1.02,1.86,-1])
    b.box(paint.plate,[.045,.12,.26],[side*1.02,1.68,-.72])
    b.box(paint.goldDark,[.02,1.1,.02],[side*.918,1.02,1.16])
    b.box(paint.trim,[.03,.04,.18],[side*.925,1.14,1.32])
    b.bar(paint.trim,[side*.88,1.5,2.4],[side*1.08,1.56,2.46],.035)
    b.box(paint.trim,[.08,.36,.16],[side*1.1,1.5,2.46])
    b.box(paint.lamp,[.26,.2,.06],[side*.68,.86,2.67])
    b.box(paint.goldDark,[.03,1.7,.9],[side*.48,1.86,-2.76])
    b.box(paint.metal,[.04,.36,.05],[side*.09,1.7,-2.79])
    b.box(paint.tail,[.2,.12,.06],[side*.82,.76,-2.76])
    b.box(paint.trim,[.28,.3,.8],[side*.7,.66,.25])
    b.wheel(side*.78,1.85,.42,.26)
    b.wheel(side*.76,-1.75,.42,.34)
  }
  b.box(paint.trim,[.9,.26,.05],[0,.86,2.67])
  for (const y of [.81,.91]) b.box(paint.metal,[.82,.025,.02],[0,y,2.705])
  b.box(paint.trim,[1.86,.24,.2],[0,.5,2.68])
  b.box(paint.plate,[.46,.11,.02],[0,.5,2.79])
  b.box(paint.trim,[1.9,.16,.14],[0,.6,-2.78])
}

/** Window centred on a wall plane; yaw turns its outward side from +Z. */
function pane(b:Builder,at:Vec,yaw:number,width:number,height:number) {
  const [x,y,z]=at
  b.box(paint.woodDark,[width+.18,height+.18,.12],at,[0,yaw,0])
  b.box(paint.glass,[width,height,.16],at,[0,yaw,0])
  b.box(paint.woodDark,[.05,height,.2],at,[0,yaw,0])
  b.box(paint.woodDark,[width,.05,.2],at,[0,yaw,0])
  b.box(paint.wood,[width+.3,.08,.28],[x,y-height/2-.1,z],[0,yaw,0])
}

/** Gabled roof slab: ridge at (0,ridge), pitched at .8 down to `reach`. */
function gable(ridge:number,reach:number,thickness:number,half:number):Profile[] {
  const eave=ridge-reach*.8
  return [
    [-reach,eave,half],[0,ridge,half],[reach,eave,half],
    [reach,eave+thickness,half],[0,ridge+thickness,half],[-reach,eave+thickness,half],
  ]
}

/** 6 x 6 m cottage with a 1.8 m porch; about 5.9 m to the chimney top. */
function house(b:Builder) {
  const quarter=Math.PI/2
  b.box(paint.brick,[6.12,.26,6.12],[0,.13,-1])
  b.prism(paint.wall,[[-3,.1,3],[3,.1,3],[3,2.8,3],[0,5.2,3],[-3,2.8,3]],[0,0,-1],quarter)
  b.prism(paint.roof,gable(5.22,3.42,.22,3.35),[0,0,-1],quarter)
  b.prism(paint.roofDark,gable(5.17,3.38,.13,3.4),[0,0,-1],quarter)
  b.box(paint.brick,[.7,1.8,.7],[-1.25,5,-2.2])
  b.box(paint.roofDark,[.86,.14,.86],[-1.25,5.87,-2.2])

  b.prism(paint.wall,[[-.75,3.2,.9],[.75,3.2,.9],[.75,4.2,.9],[0,4.8,.9],[-.75,4.2,.9]],[1.5,0,-1])
  b.prism(paint.roof,gable(4.82,.98,.14,1),[1.56,0,-1])
  pane(b,[2.4,4,-1],quarter,.56,.5)

  for (const side of [-1,1]) for (const z of [-2.6,.5]) pane(b,[side*3,1.65,z],side*quarter,.85,1.05)
  for (const x of [-1.5,1.5]) pane(b,[x,1.65,-4],Math.PI,.9,1.05)
  pane(b,[0,3.95,2],0,.75,.8)
  pane(b,[1.45,1.6,2],0,1.15,1.1)

  const door=-.8
  b.box(paint.woodDark,[1.14,2.16,.12],[door,1.38,2])
  b.box(paint.roof,[.92,2.03,.18],[door,1.32,2])
  b.box(paint.glass,[.5,.42,.21],[door,1.93,2])
  b.box(paint.goldLight,[.07,.07,.28],[door+.34,1.28,2])

  b.box(paint.wood,[6,.3,1.84],[0,.15,2.9])
  b.box(paint.woodDark,[6.06,.07,1.9],[0,.3,2.9])
  b.box(paint.wood,[1.5,.2,.36],[door,.1,3.98])
  b.box(paint.wood,[1.5,.1,.36],[door,.05,4.32])
  b.prism(paint.roof,[[1.95,2.95,3.05],[4.08,2.5,3.05],[4.08,2.66,3.05],[1.95,3.13,3.05]])
  b.box(paint.woodDark,[5.8,.16,.16],[0,2.5,3.7])
  const posts=[-2.82,-1.65,.05,2.82]
  for (const x of posts) b.box(paint.woodDark,[.15,2.2,.15],[x,1.4,3.7])

  const railing=(from:Vec,to:Vec)=>{
    const start=new T.Vector3(...from),end=new T.Vector3(...to)
    for (const [y,size] of [[1.08,.09],[.45,.06]]) b.bar(paint.wood,[start.x,y,start.z],[end.x,y,end.z],size)
    const count=Math.round(start.distanceTo(end)/.34)
    for (let i=1;i<count;i++) {
      const spot=start.clone().lerp(end,i/count)
      b.box(paint.wood,[.05,.62,.05],[spot.x,.76,spot.z])
    }
  }
  railing([posts[0],0,3.7],[posts[1],0,3.7])
  railing([posts[2],0,3.7],[posts[3],0,3.7])
  for (const x of [posts[0],posts[3]]) railing([x,0,2.05],[x,0,3.7])
}

/** 2 m roadster with a seated, helmeted rider. */
function motorbike(b:Builder) {
  const front=.7,rear=-.66,axle=.31
  for (const z of [front,rear]) {
    b.ring(paint.rubber,[0,axle,z],.245,.065)
    b.ring(paint.goldDark,[0,axle,z],.185,.022)
    b.limb(paint.metal,[-.075,axle,z],[.075,axle,z],.055,.055,8)
    for (let i=0;i<3;i++) {
      const y=Math.sin(i*Math.PI/3)*.18,dz=Math.cos(i*Math.PI/3)*.18
      b.bar(paint.goldDark,[0,axle-y,z-dz],[0,axle+y,z+dz],.026)
    }
  }
  for (const side of [-1,1]) {
    b.limb(paint.metal,[side*.095,axle,front],[side*.095,.96,.4],.026)
    b.bar(paint.trim,[side*.095,axle,rear],[side*.095,.42,-.12],.045)
    b.limb(paint.metal,[side*.1,.42,rear+.06],[side*.1,.76,-.42],.028)
    b.bar(paint.trim,[side*.08,.8,.34],[side*.09,.36,.2],.04)
    b.limb(paint.trim,[side*.24,1.02,.35],[side*.4,1.02,.29],.026)
    b.bar(paint.trim,[side*.26,1.02,.35],[side*.3,1.18,.38],.018)
    b.box(paint.trim,[.12,.08,.025],[side*.31,1.2,.38])
  }
  b.limb(paint.metal,[-.26,1.02,.35],[.26,1.02,.35],.018)
  b.box(paint.goldDark,[.13,.03,.36],[0,.65,.69],[.12,0,0])
  b.limb(paint.trim,[0,.87,.43],[0,.86,.57],.09,.12,8)
  b.limb(paint.lamp,[0,.86,.565],[0,.86,.585],.1,.1,8)

  b.prism(paint.gold,[[-.1,.74,.1],[.36,.74,.09],[.4,.86,.09],[.28,.97,.1],[.02,.94,.13],[-.1,.84,.1]])
  b.prism(paint.trim,[[-.72,.78,.09],[-.08,.72,.11],[-.06,.83,.11],[-.3,.82,.13],[-.74,.89,.09]])
  b.prism(paint.gold,[[-.84,.8,.05],[-.36,.66,.1],[-.2,.74,.1],[-.72,.8,.09],[-.84,.86,.05]])
  b.box(paint.tail,[.12,.06,.05],[0,.83,-.84])
  b.box(paint.metal,[.25,.24,.36],[0,.42,.03])
  b.bar(paint.trim,[0,.5,.06],[0,.75,.14],.19,.19)
  for (const y of [.57,.63,.69]) b.box(paint.metal,[.23,.022,.23],[0,y,.1],[.3,0,0])
  b.limb(paint.metal,[.12,.6,.2],[.15,.31,.18],.028)
  b.limb(paint.metal,[.15,.31,.18],[.17,.32,-.25],.03)
  b.limb(paint.metal,[.17,.32,-.25],[.19,.42,-.78],.045,.055)

  b.limb(paint.jeans,[0,.82,-.22],[0,.98,-.17],.16,.16)
  b.limb(paint.jacket,[0,.95,-.18],[0,1.4,.05],.16,.2)
  b.limb(paint.jacket,[-.23,1.37,.05],[.23,1.37,.05],.085)
  b.limb(paint.boot,[0,1.4,.05],[0,1.52,.09],.075)
  for (const side of [-1,1]) {
    b.limb(paint.jacket,[side*.23,1.38,.05],[side*.37,1.15,.14],.078,.062)
    b.limb(paint.jacket,[side*.37,1.17,.13],[side*.33,1.04,.31],.062,.048)
    b.box(paint.boot,[.1,.09,.11],[side*.33,1.03,.32])
    b.limb(paint.jeans,[side*.1,.88,-.18],[side*.21,.76,.23],.105,.082)
    b.limb(paint.jeans,[side*.21,.79,.22],[side*.2,.38,-.04],.082,.06)
    b.box(paint.boot,[.1,.12,.27],[side*.2,.34,.03])
    b.box(paint.metal,[.12,.03,.06],[side*.19,.27,.02])
  }
  b.shape(paint.gold,new T.SphereGeometry(.165,10,7),[0,1.64,.12])
  b.box(paint.goldLight,[.17,.09,.12],[0,1.555,.225])
  b.shape(paint.glass,new T.SphereGeometry(.177,8,2,Math.PI*.15,Math.PI*.7,Math.PI*.38,Math.PI*.2),[0,1.64,.12])
}

const builders:Record<StreetModelKind,(b:Builder)=>void>={car,house,truck,motorbike}

/** Adds one independent prop to `group` and returns its root for further tweaks. */
export function addStreetModel(group:T.Group,kind:StreetModelKind,x:number,z:number,rotation=0,color?:number):T.Group {
  const builder=new Builder(),{gold,goldLight,goldDark}=paint
  if (color!==undefined) {
    paint.gold=color
    paint.goldLight=new T.Color(color).lerp(new T.Color(0xffffff),.22).getHex()
    paint.goldDark=new T.Color(color).multiplyScalar(.66).getHex()
  }
  builders[kind](builder)
  Object.assign(paint,{gold,goldLight,goldDark})
  const root=new T.Group()
  root.name=`street-${kind}`
  root.position.set(x,0,z)
  root.rotation.y=rotation
  root.add(builder.build(kind))
  group.add(root)
  return root
}
