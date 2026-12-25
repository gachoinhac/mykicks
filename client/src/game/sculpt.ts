import * as T from 'three'

/** One horizontal cross-section of a loft: centre, half-width, half-depth. */
export interface Ring {x?:number;y:number;z?:number;rx:number;rz:number}
/** Returns two bone indices and the weight of the second. */
export type Weights=(p:T.Vector3)=>[number,number,number]
export interface Piece {
  color?:T.ColorRepresentation|((p:T.Vector3,out:T.Color)=>void)
  at?:T.Matrix4
  skin?:number|Weights
  group?:number
  /** Two free per-vertex numbers for shaders. */
  data?:[number,number]
  /** Target rectangle for the piece's own 0..1 uv. */
  uv?:[u0:number,v0:number,u1:number,v1:number]
}

const up=new T.Vector3(0,1,0)

function smoothSeam(geometry:T.BufferGeometry,rows:number,radial:number) {
  geometry.computeVertexNormals()
  const normals=geometry.getAttribute('normal')
  const a=new T.Vector3(),b=new T.Vector3()
  for (let row=0;row<rows;row++) {
    const first=row*(radial+1),last=first+radial
    a.fromBufferAttribute(normals,first).add(b.fromBufferAttribute(normals,last)).normalize()
    normals.setXYZ(first,a.x,a.y,a.z)
    normals.setXYZ(last,a.x,a.y,a.z)
  }
  return geometry
}

function gridIndex(rows:number,radial:number) {
  const index:number[]=[]
  for (let i=0;i<rows-1;i++) for (let j=0;j<radial;j++) {
    const a=i*(radial+1)+j,b=a+radial+1
    index.push(a,a+1,b,a+1,b+1,b)
  }
  return index
}

/** Closed body through horizontal rings. u=.25 faces +Z, u=.75 faces -Z. */
export function loft(input:Ring[],radial=14) {
  const rings=[...input].sort((a,b)=>a.y-b.y)
  const first=rings[0],last=rings[rings.length-1]
  const all=[{...first,rx:.0001,rz:.0001},...rings,{...last,rx:.0001,rz:.0001}]
  const positions:number[]=[],uvs:number[]=[]
  const height=last.y-first.y||1
  for (const ring of all) for (let j=0;j<=radial;j++) {
    const angle=-Math.PI/2+j/radial*Math.PI*2
    positions.push((ring.x??0)+Math.sin(angle)*ring.rx,ring.y,(ring.z??0)+Math.cos(angle)*ring.rz)
    uvs.push(j/radial,(ring.y-first.y)/height)
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uvs,2))
  geometry.setIndex(gridIndex(all.length,radial))
  return smoothSeam(geometry,all.length,radial)
}

/** Tapered tube along a polyline, for hair locks, branches, frames and fingers. */
export function tube(points:T.Vector3[],radii:number[]|number,radial=6,flatten=1) {
  const radius=(i:number)=>typeof radii==='number'?radii:radii[i]
  const count=points.length
  const positions:number[]=[],uvs:number[]=[]
  const tangent=new T.Vector3(),side=new T.Vector3(),normal=new T.Vector3(),p=new T.Vector3()
  const start=points[1].clone().sub(points[0]).normalize()
  side.crossVectors(Math.abs(start.y)>.9?new T.Vector3(0,0,1):up,start).normalize()
  const rows=[0,...points.keys(),count-1]
  rows.forEach((i,row)=>{
    tangent.copy(points[Math.min(count-1,i+1)]).sub(points[Math.max(0,i-1)]).normalize()
    side.addScaledVector(tangent,-side.dot(tangent)).normalize()
    normal.crossVectors(tangent,side)
    const r=row===0||row===rows.length-1?.0001:Math.max(.0001,radius(i))
    for (let j=0;j<=radial;j++) {
      const a=j/radial*Math.PI*2
      p.copy(points[i]).addScaledVector(side,Math.cos(a)*r).addScaledVector(normal,Math.sin(a)*r*flatten)
      positions.push(p.x,p.y,p.z)
      uvs.push(j/radial,i/(count-1))
    }
  })
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uvs,2))
  geometry.setIndex(gridIndex(rows.length,radial))
  return smoothSeam(geometry,rows.length,radial)
}

export const v=(x:number,y:number,z:number)=>new T.Vector3(x,y,z)

export function place(x=0,y=0,z=0,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0) {
  return new T.Matrix4().compose(v(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),v(sx,sy,sz))
}

/** Collects many shapes into one vertex-coloured buffer so a whole model costs one draw call. */
export class Sculpt {
  private positions:number[]=[]
  private normals:number[]=[]
  private colors:number[]=[]
  private uvs:number[]=[]
  private data:number[]=[]
  private bones:number[]=[]
  private weights:number[]=[]
  private indices:number[][]=[]

  add(geometry:T.BufferGeometry,{color=0xffffff,at,skin=0,group=0,data=[0,0],uv=[0,0,1,1]}:Piece={}) {
    const position=geometry.getAttribute('position'),normal=geometry.getAttribute('normal'),map=geometry.getAttribute('uv')
    const base=this.positions.length/3
    const p=new T.Vector3(),n=new T.Vector3(),tint=new T.Color()
    const normalMatrix=at?new T.Matrix3().getNormalMatrix(at):undefined
    const flip=at?at.determinant()<0:false
    if (typeof color!=='function') tint.set(color)
    for (let i=0;i<position.count;i++) {
      p.fromBufferAttribute(position,i)
      n.fromBufferAttribute(normal,i)
      if (at) p.applyMatrix4(at)
      if (normalMatrix) n.applyMatrix3(normalMatrix).normalize()
      if (typeof color==='function') color(p,tint)
      this.positions.push(p.x,p.y,p.z)
      this.normals.push(n.x,n.y,n.z)
      this.colors.push(tint.r,tint.g,tint.b)
      this.uvs.push(T.MathUtils.lerp(uv[0],uv[2],map?.getX(i)??0),T.MathUtils.lerp(uv[1],uv[3],map?.getY(i)??0))
      this.data.push(...data)
      const [a,b,w]=typeof skin==='number'?[skin,skin,0]:skin(p)
      this.bones.push(a,b,0,0)
      this.weights.push(1-w,w,0,0)
    }
    const target=this.indices[group]??=[]
    const total=geometry.index?.count??position.count
    for (let i=0;i<total;i+=3) {
      const [a,b,c]=[0,1,2].map(k=>base+(geometry.index?geometry.index.getX(i+k):i+k))
      if (flip) target.push(a,c,b)
      else target.push(a,b,c)
    }
    return this
  }

  box(x:number,y:number,z:number,w:number,h:number,d:number,color:T.ColorRepresentation,ry=0,rx=0,rz=0,data:[number,number]=[0,0]) {
    return this.add(unitBox,{color,data,at:place(x,y,z,w,h,d,rx,ry,rz)})
  }

  ball(x:number,y:number,z:number,rx:number,ry:number,rz:number,color:T.ColorRepresentation) {
    return this.add(unitBall,{color,at:place(x,y,z,rx,ry,rz)})
  }

  build(skinned=false) {
    const geometry=new T.BufferGeometry()
    const float=(name:string,values:number[],size:number)=>geometry.setAttribute(name,new T.Float32BufferAttribute(values,size))
    float('position',this.positions,3)
    float('normal',this.normals,3)
    float('color',this.colors,3)
    float('uv',this.uvs,2)
    float('data',this.data,2)
    if (skinned) {
      geometry.setAttribute('skinIndex',new T.Uint16BufferAttribute(this.bones,4))
      float('skinWeight',this.weights,4)
    }
    const index:number[]=[]
    this.indices.forEach((list,group)=>{
      if (this.indices.length>1) geometry.addGroup(index.length,list.length,group)
      for (const i of list) index.push(i)
    })
    geometry.setIndex(index)
    geometry.computeBoundingSphere()
    return geometry
  }

  mesh(material:T.Material,shadow=true) {
    const mesh=new T.Mesh(this.build(),material)
    mesh.castShadow=shadow
    mesh.receiveShadow=true
    return mesh
  }
}

const unitBox=new T.BoxGeometry(1,1,1)
const unitBall=new T.SphereGeometry(1,12,9)

export function seeded(seed:number) {
  return ()=>{
    seed=(seed*1664525+1013904223)>>>0
    return seed/4294967296
  }
}

/**
 * A lock of hair: a lens-shaped blade along a smooth curve. Its flat side faces away from the origin,
 * so it lies on the head from every direction. `tip` is the width left at the end.
 */
export function strand(points:T.Vector3[],width:number,thick=width*.45,tip=0,rows=8,radial=6) {
  const curve=new T.CatmullRomCurve3(points,false,'centripetal')
  const positions:number[]=[],uvs:number[]=[]
  const p=new T.Vector3(),tangent=new T.Vector3(),out=new T.Vector3(),side=new T.Vector3(),kept=new T.Vector3(0,0,1),q=new T.Vector3()
  const total=rows+3
  for (let row=0;row<total;row++) {
    const t=T.MathUtils.clamp((row-1)/rows,0,1)
    curve.getPoint(t,p)
    curve.getTangent(t,tangent)
    out.copy(p).addScaledVector(tangent,-p.dot(tangent))
    if (out.length()<.05) out.copy(kept).addScaledVector(tangent,-kept.dot(tangent))
    out.normalize()
    kept.copy(out)
    side.crossVectors(out,tangent)
    const cap=row===0||row===total-1
    const swell=t<.35?T.MathUtils.lerp(.68,1,t/.35):T.MathUtils.lerp(tip,1,(1-((t-.35)/.65)**1.7)**.85)
    const r=cap?.0001:Math.max(.0015,swell)
    for (let j=0;j<=radial;j++) {
      const a=j/radial*Math.PI*2
      q.copy(p).addScaledVector(side,Math.cos(a)*r*(cap?1:width)).addScaledVector(out,Math.sin(a)*r*(cap?1:thick))
      positions.push(q.x,q.y,q.z)
      uvs.push(j/radial,t)
    }
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uvs,2))
  geometry.setIndex(gridIndex(total,radial))
  return smoothSeam(geometry,total,radial)
}
