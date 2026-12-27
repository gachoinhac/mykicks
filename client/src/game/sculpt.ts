import * as T from 'three'

/** One horizontal cross-section of a loft: centre, half-width, half-depth. */
export interface Ring {x?:number;y:number;z?:number;rx:number;rz:number}
/** Returns two bone indices and the weight of the second. */
export type Weights=(p:T.Vector3)=>[number,number,number]
export interface Piece {
  color?:T.ColorRepresentation|((p:T.Vector3,out:T.Color,index:number)=>void)
  at?:T.Matrix4
  skin?:number|Weights
  group?:number
  /** Two free per-vertex numbers for shaders. */
  data?:[number,number]
  /** Surface drawn by `matte`: above 0 the number of hair strands around the piece, -1 fur (`fur` adds its layers from there to -1.4), -2 soft cloth folds, -3 woven straw. */
  grain?:number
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
export function loft(input:Ring[],radial=14,warp?:(p:T.Vector3)=>void) {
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
  if (warp) {
    const position=geometry.getAttribute('position'),p=new T.Vector3()
    for (let i=0;i<position.count;i++) { warp(p.fromBufferAttribute(position,i));position.setXYZ(i,p.x,p.y,p.z) }
  }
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

/** A tube whose ends are domes, for fingers, limbs and rolled cloth. */
export function capsule(points:T.Vector3[],radii:number[]|number,radial=8,flatten=1) {
  const r=points.map((_,i)=>typeof radii==='number'?radii:radii[i]),last=points.length-1
  const cap=(at:number,from:number)=>[.95,.72,.38].map(k=>({p:points[at].clone().addScaledVector(points[at].clone().sub(points[from]).normalize(),k*r[at]),r:r[at]*Math.sqrt(1-k*k)}))
  const head=cap(0,1),tail=cap(last,last-1).reverse()
  return tube([...head.map(q=>q.p),...points,...tail.map(q=>q.p)],[...head.map(q=>q.r),...r,...tail.map(q=>q.r)],radial,flatten)
}

/** Extra rings along a smooth curve, so a loft can bend and carry folds. */
export function refine(rings:Ring[],times=3):Ring[] {
  const sorted=[...rings].sort((a,b)=>a.y-b.y),out:Ring[]=[]
  sorted.forEach((b,i)=>{
    const c=sorted[i+1]
    out.push(b)
    if (!c || c.y-b.y<.02) return
    const a=sorted[i-1]??b,d=sorted[i+2]??c
    for (let k=1;k<times;k++) {
      const t=k/times,mix=(p:number,q:number,r:number,w:number)=>T.MathUtils.lerp(T.MathUtils.lerp(q,r,t),.5*(2*q+(r-p)*t+(2*p-5*q+4*r-w)*t*t+(3*q-p-3*r+w)*t**3),.7)
      out.push({y:T.MathUtils.lerp(b.y,c.y,t),x:mix(a.x??0,b.x??0,c.x??0,d.x??0),z:mix(a.z??0,b.z??0,c.z??0,d.z??0),rx:mix(a.rx,b.rx,c.rx,d.rx),rz:mix(a.rz,b.rz,c.rz,d.rz)})
    }
  })
  return out
}

/** Upper of a shoe around the ankle: round toe, narrow waist, firm heel. Half sizes in metres, toe toward +Z. */
export function shoeForm(wide:number,tall:number,long:number,floor:number,ceiling:number,around=20,down=12) {
  const geometry=new T.SphereGeometry(1,around,down),position=geometry.getAttribute('position'),p=new T.Vector3()
  for (let i=0;i<position.count;i++) {
    p.fromBufferAttribute(position,i)
    const waist=1-.20*T.MathUtils.smoothstep(-p.z,0,1)-.10*Math.exp(-((p.z+.12)**2)*14)+.06*T.MathUtils.smoothstep(p.z,.1,.6)
    p.set(p.x*wide*waist,T.MathUtils.clamp(p.y*tall*(1-.50*T.MathUtils.smoothstep(p.z,-.30,.80)),floor,ceiling),p.z*long)
    position.setXYZ(i,p.x,p.y,p.z)
  }
  geometry.computeVertexNormals()
  return geometry
}

export const v=(x:number,y:number,z:number)=>new T.Vector3(x,y,z)

export function place(x=0,y=0,z=0,sx=1,sy=sx,sz=sx,rx=0,ry=0,rz=0) {
  return new T.Matrix4().compose(v(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),v(sx,sy,sz))
}

/** Collects many shapes into one vertex-coloured buffer so a whole model costs one draw call. */
/** One wearable piece cut out of a figure, all of one kind of surface. */
export interface Part {slot:string;kind:'skin'|'eye'|'hair'|'cloth'|'clear'|'fur'|'plain';group:number;geometry:T.BufferGeometry;limbs:string[]}

export class Sculpt {
  /** What the next pieces belong to, such as 'top' or 'hair'. The game ignores it; the asset export cuts along it. */
  slot='body'
  /** Limb the next pieces follow, for figures without a skeleton. */
  limb=''
  /** Whether the sculpted parts use their fine meshes. */
  close=true
  /** Leaves out pieces of slots it refuses. */
  accept?:(slot:string)=>boolean
  private owners:string[]=[]
  private limbs:string[]=[]
  private positions:number[]=[]
  private normals:number[]=[]
  private colors:number[]=[]
  private uvs:number[]=[]
  private data:number[]=[]
  private grains:number[]=[]
  private bones:number[]=[]
  private weights:number[]=[]
  private indices:number[][]=[]

  add(geometry:T.BufferGeometry,{color=0xffffff,at,skin=0,group=0,data=[0,0],grain=0,uv=[0,0,1,1]}:Piece={}) {
    if (this.accept&&!this.accept(this.slot)) return this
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
      if (typeof color==='function') color(p,tint,i)
      this.positions.push(p.x,p.y,p.z)
      this.normals.push(n.x,n.y,n.z)
      this.colors.push(tint.r,tint.g,tint.b)
      this.uvs.push(T.MathUtils.lerp(uv[0],uv[2],map?.getX(i)??0),T.MathUtils.lerp(uv[1],uv[3],map?.getY(i)??0))
      this.data.push(data[0],data[1])
      this.grains.push(grain)
      this.owners.push(this.slot)
      this.limbs.push(this.limb)
      const [a,b,w]=typeof skin==='number'?[skin,skin,0]:skin(p)
      this.bones.push(a,b,0,0)
      this.weights.push(1-w,w,0,0)
    }
    const target=this.indices[group]??=[]
    const order=geometry.index?.array,total=order?.length??position.count
    for (let i=0;i<total;i+=3) {
      const a=base+(order?order[i]:i),b=base+(order?order[i+1]:i+1),c=base+(order?order[i+2]:i+2)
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

  /**
   * Bakes soft shade into creases: every vertex looks outward through a coarse grid of the whole model.
   * It runs once per figure, so crowds pay nothing for it while drawing.
   */
  /** Vertices so far, to mark where a part begins. */
  get count() { return this.positions.length/3 }
  /** Lengthens what was added since `start` below a height, seen from the frame `at`. */
  stretch(start:number,at:T.Matrix4,below:number,k:number) {
    const p=new T.Vector3(),back=at.clone().invert()
    for (let i=start;i<this.count;i++) {
      p.fromArray(this.positions,i*3).applyMatrix4(back)
      if (p.y>=below) continue
      p.y=below+(p.y-below)*k
      p.applyMatrix4(at)
      this.positions[i*3]=p.x;this.positions[i*3+1]=p.y;this.positions[i*3+2]=p.z
      p.fromArray(this.normals,i*3);p.y/=k;p.normalize()
      this.normals[i*3]=p.x;this.normals[i*3+1]=p.y;this.normals[i*3+2]=p.z
    }
    return this
  }
  /** Turns the model around its upright axis: by `low` under y0, by `high` over y1, smoothly in between. */
  twist(y0:number,y1:number,low:number,high:number) {
    const p=new T.Vector3()
    for (let i=0;i<this.count;i++) {
      p.fromArray(this.positions,i*3)
      const a=T.MathUtils.lerp(low,high,T.MathUtils.smoothstep(p.y,y0,y1)),c=Math.cos(a),s=Math.sin(a)
      for (const list of [this.positions,this.normals]) {
        const x=list[i*3],z=list[i*3+2]
        list[i*3]=x*c+z*s;list[i*3+2]=z*c-x*s
      }
    }
    return this
  }
  /**
   * Real depth for fur: copies of every furry surface, each a little further out. The shader keeps only the
   * strands that reach a layer, so the coat thins out toward its tips. `length` is in metres for a spot.
   */
  fur(layers:number,length:(p:T.Vector3)=>number) {
    const count=this.count,p=new T.Vector3(),lists=this.indices.map(list=>list?.slice()??[])
    for (let layer=1;layer<=layers;layer++) {
      const k=layer/layers,moved=new Int32Array(count).fill(-1)
      for (let i=0;i<count;i++) {
        if (this.grains[i]!==-1) continue
        const at=i*3,long=length(p.fromArray(this.positions,at))*k
        moved[i]=this.count
        this.positions.push(p.x+this.normals[at]*long,p.y+this.normals[at+1]*long-long*k*.55,p.z+this.normals[at+2]*long)
        this.normals.push(this.normals[at],this.normals[at+1],this.normals[at+2])
        this.colors.push(this.colors[at],this.colors[at+1],this.colors[at+2])
        this.uvs.push(long,0)
        this.data.push(this.data[i*2],this.data[i*2+1])
        this.grains.push(-1-.4*k)
        for (let j=0;j<4;j++) { this.bones.push(this.bones[i*4+j]);this.weights.push(this.weights[i*4+j]) }
      }
      lists.forEach((list,group)=>{ for (let t=0;t<list.length;t+=3) if (moved[list[t]]>=0&&moved[list[t+1]]>=0&&moved[list[t+2]]>=0) this.indices[group].push(moved[list[t]],moved[list[t+1]],moved[list[t+2]]) })
    }
    return this
  }
  /** `free` are bones that move far from where they are built; their skin keeps only a little of that shade. */
  occlude(strength=.7,cell=.021,free:readonly number[]=[]) {
    const p=this.positions,count=p.length/3,low=[1e9,1e9,1e9],size=[0,0,0]
    for (let i=0;i<p.length;i++) low[i%3]=Math.min(low[i%3],p[i])
    for (let i=0;i<p.length;i++) size[i%3]=Math.max(size[i%3],Math.floor((p[i]-low[i%3])/cell)+1)
    const [wide,tall,deep]=size,[lowX,lowY,lowZ]=low,grid=new Uint8Array(wide*tall*deep)
    const slot=(x:number,y:number,z:number)=>{
      const i=Math.floor((x-lowX)/cell),j=Math.floor((y-lowY)/cell),k=Math.floor((z-lowZ)/cell)
      return i<0||j<0||k<0||i>=wide||j>=tall||k>=deep?-1:(k*tall+j)*wide+i
    }
    for (const list of this.indices) if (list) for (let t=0;t<list.length;t+=3) {
      const a=list[t]*3,b=list[t+1]*3,c=list[t+2]*3
      const reach=Math.max(Math.abs(p[a]-p[b])+Math.abs(p[a+1]-p[b+1])+Math.abs(p[a+2]-p[b+2]),Math.abs(p[a]-p[c])+Math.abs(p[a+1]-p[c+1])+Math.abs(p[a+2]-p[c+2]))
      const steps=Math.min(8,Math.ceil(reach/cell*.8))
      for (let i=0;i<=steps;i++) for (let j=0;j<=steps-i;j++) {
        const u=i/steps||0,w=j/steps||0,o=1-u-w,at=slot(p[a]*o+p[b]*u+p[c]*w,p[a+1]*o+p[b+1]*u+p[c+1]*w,p[a+2]*o+p[b+2]*u+p[c+2]*w)
        if (at>=0) grid[at]=1
      }
    }
    const rays=Array.from({length:14},(_,i)=>{ const y=1-(i+.5)/7,r=Math.sqrt(1-y*y);return [Math.cos(i*2.399)*r,y,Math.sin(i*2.399)*r] })
    const shades=new Float32Array(count)
    for (let i=0;i<count;i++) {
      const nx=this.normals[i*3],ny=this.normals[i*3+1],nz=this.normals[i*3+2]
      const fromX=p[i*3]+nx*cell*1.6,fromY=p[i*3+1]+ny*cell*1.6,fromZ=p[i*3+2]+nz*cell*1.6
      let open=0,all=0
      for (let r=0;r<rays.length;r++) {
        const ray=rays[r],dx=ray[0],dy=ray[1],dz=ray[2],facing=dx*nx+dy*ny+dz*nz
        if (facing<.18) continue
        // Light from above counts for more than light from the ground.
        const weight=facing*(1+.35*dy)
        all+=weight
        let hit=0
        for (let k=0;k<4&&!hit;k++) {
          const far=cell*(.5+k*1.7),at=slot(fromX+dx*far,fromY+dy*far,fromZ+dz*far)
          if (at>=0&&grid[at]) hit=1-k/4.6
        }
        open+=weight*(1-hit)
      }
      shades[i]=all>0?strength*(1-open/all):0
    }
    // Neighbours share their shade, so it reads as soft light and not as cells.
    for (let pass=0;pass<3;pass++) {
      const sum=new Float32Array(count),near=new Uint16Array(count)
      for (const list of this.indices) if (list) for (let t=0;t<list.length;t+=3) for (let k=0;k<3;k++) {
        const a=list[t+k],b=list[t+(k+1)%3]
        sum[a]+=shades[b];sum[b]+=shades[a];near[a]++;near[b]++
      }
      for (let i=0;i<count;i++) if (near[i]) shades[i]=shades[i]*.4+sum[i]/near[i]*.6
    }
    for (let i=0;i<count;i++) {
      const shade=shades[i]*(free.includes(this.bones[i*4])?.35:this.grains[i]===-5?.62:1)
      // Creases stay warm, as light bounces between skin and cloth.
      this.colors[i*3]*=1-shade*.86
      this.colors[i*3+1]*=1-shade
      this.colors[i*3+2]*=1-shade*.97
    }
    return this
  }

  /** Separate geometries for every slot and kind of surface. */
  split(skinned=false) {
    const sets=new Map<string,{slot:string;kind:Part['kind'];group:number;index:number[]}>()
    const kindOf=(g:number):Part['kind']=>g>0?'hair':g<-6.5?'plain':g<-5.5?'eye':g<-4.5?'skin':g<-3.5?'clear':g<-1.5?'cloth':g<-.5?'fur':'plain'
    this.indices.forEach((list,group)=>{ for (let t=0;t<list.length;t+=3) {
      const slot=this.owners[list[t]],kind=kindOf(this.grains[list[t]]),key=`${slot}|${kind}|${group}`
      let set=sets.get(key)
      if (!set) sets.set(key,set={slot,kind,group,index:[]})
      set.index.push(list[t],list[t+1],list[t+2])
    } })
    return [...sets.values()].map(({slot,kind,group,index}):Part=>{
      const from=[...new Set(index)],to=new Map(from.map((old,i)=>[old,i])),geometry=new T.BufferGeometry()
      const pick=(name:string,values:number[],size:number)=>geometry.setAttribute(name,new T.Float32BufferAttribute(from.flatMap(i=>values.slice(i*size,i*size+size)),size))
      pick('position',this.positions,3);pick('normal',this.normals,3);pick('color',this.colors,3);pick('uv',this.uvs,2);pick('data',this.data,2);pick('grain',this.grains,1)
      if (skinned) {
        geometry.setAttribute('skinIndex',new T.Uint16BufferAttribute(from.flatMap(i=>this.bones.slice(i*4,i*4+4)),4))
        pick('skinWeight',this.weights,4)
      }
      geometry.setIndex(index.map(i=>to.get(i)!))
      return {slot,kind,group,geometry,limbs:from.map(i=>this.limbs[i])}
    })
  }

  build(skinned=false) {
    const geometry=new T.BufferGeometry()
    const float=(name:string,values:number[],size:number)=>geometry.setAttribute(name,new T.Float32BufferAttribute(values,size))
    float('position',this.positions,3)
    float('normal',this.normals,3)
    float('color',this.colors,3)
    float('uv',this.uvs,2)
    float('data',this.data,2)
    if (this.grains.some(Boolean)) float('grain',this.grains,1)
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
 * so it lies on the head from every direction. `tip` is the width left at the end, and `groove` cuts combed lines along it.
 */
export function strand(points:T.Vector3[],width:number,thick=width*.45,tip=0,rows=8,radial=6,groove=0) {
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
      const a=j/radial*Math.PI*2,cut=j%2?1-groove:1
      q.copy(p).addScaledVector(side,Math.cos(a)*r*(cap?1:width*cut)).addScaledVector(out,Math.sin(a)*r*(cap?1:thick*cut))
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

export interface Comb {
  /** How far the ends curl in toward the neck. */
  tuck?:number
  /** Half sizes of the head, and how far the hair stands off it. */
  rx:number;ry:number;rz:number;off:number
  /** Angles around the head, 0 in front and positive toward +X. */
  from:number;to:number
  /** Height of the ends for an angle, from the middle of the head. */
  tip:(a:number)=>number
  clumps:number
  /** How far the locks lean around the head on their way down. */
  lean?:(a:number)=>number
  /** Widening below the ears. */
  flare?:number
  /** How deep the ends are cut into points. */
  notch?:number
  body?:number
  rows?:number
  /** Columns per clump. */
  each?:number
  seed?:number
}
/** One closed surface of combed hair: rounded clumps with fine lines, falling from the crown to pointed ends. */
export function comb({rx,ry,rz,off,from,to,tip,clumps,lean=()=>0,flare=.12,notch=.03,body=.045,rows=13,each=9,seed=1,tuck=0}:Comb) {
  const cols=clumps*each,positions:number[]=[],uvs:number[]=[],shades:number[]=[],total=rows*2+2
  /** Loose locks lying on the surface, from the crown to just past the ends. */
  const wisps=(count:number,start=.26)=>Array.from({length:count},(_,i)=>{
    const chance=(n:number)=>{ const q=Math.sin((i+1)*n+seed*3.7)*43758.5;return q-Math.floor(q) }
    const a=T.MathUtils.lerp(from,to,(i+.18+.64*chance(12.9))/count),top=ry*off,end=tip(a)-.012-.020*chance(78.2),turn=end>=0?Math.acos(Math.min(1,end/top)):Math.PI/2-end/ry
    const drift=(chance(37.7)-.5)*.16
    return Array.from({length:9},(_,k)=>{
      const t=start+(1-start)*k/8,s=t*turn,y=s<Math.PI/2?top*Math.cos(s):-(s-Math.PI/2)*ry,low=Math.max(0,-y)/.25,lift=1+body*.55+.018*Math.sin(t*Math.PI*.8)
      const reach=(s<Math.PI/2?Math.sin(s):1+flare*Math.sin(Math.min(1.25,low)*Math.PI*.62))*off*lift*(1-tuck*T.MathUtils.smoothstep(t,.74,1)**1.5)
      const angle=a+lean(a)*t**1.5+drift*t*t
      return new T.Vector3(Math.sin(angle)*rx*reach,(s<Math.PI/2?y*lift:y)+(k===8?.004:0),Math.cos(angle)*rz*reach)
    })
  })
  for (let row=0;row<total;row++) {
    const inner=row>rows,t=(inner?total-1-row:row)/rows
    for (let j=0;j<=cols;j++) {
      const u=j/cols,q=u*clumps,wave=Math.sin((q%1||0)*Math.PI),clump=Math.sqrt(Math.max(0,wave)),own=Math.sin(Math.floor(Math.min(q,clumps-.01))*12.9+seed*7)
      const a=T.MathUtils.lerp(from,to,u),end=tip(a)+notch*(1-clump)*1.2+notch*.35*own
      const top=ry*off,turn=end>=0?Math.acos(Math.min(1,end/top)):Math.PI/2-end/ry,s=t*turn
      const y=s<Math.PI/2?top*Math.cos(s):-(s-Math.PI/2)*ry,low=Math.max(0,-y)/.25
      const line=(j%2?.35:0)*(j%each?1:0)
      const puff=1+body*(clump-.45-line*.16+own*.18)*Math.min(1,t*4)
      const reach=(s<Math.PI/2?Math.sin(s):1+flare*Math.sin(Math.min(1.25,low)*Math.PI*.62))*off*puff*(inner?.93:1)*(u===0||u===1?.97:1)*(1-tuck*T.MathUtils.smoothstep(t,.74,1)**1.5)
      const angle=a+lean(a)*t**1.5
      positions.push(Math.sin(angle)*rx*reach,(s<Math.PI/2?y*puff:y)*(inner&&s<1.2?.94:1),Math.cos(angle)*rz*reach)
      uvs.push(u,t)
      shades.push(inner?.45:(.74+.28*clump-line*.18)*(1+own*.08)*(.86+.50*Math.exp(-((s-.95)**2)/.05)+.10*t))
    }
  }
  const index=gridIndex(total,cols),geometry=new T.BufferGeometry()
  const p=(i:number)=>new T.Vector3().fromArray(positions,i*3),mid=(Math.floor(rows*.6))*(cols+1)+Math.floor(cols/2)
  const out=p(mid+1).sub(p(mid)).cross(p(mid+cols+1).sub(p(mid))).dot(p(mid))
  if (out<0) for (let i=0;i<index.length;i+=3) [index[i+1],index[i+2]]=[index[i+2],index[i+1]]
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  geometry.setAttribute('uv',new T.Float32BufferAttribute(uvs,2))
  geometry.setIndex(index)
  geometry.computeVertexNormals()
  return {geometry,shade:(i:number)=>shades[i],wisps}
}

/** A ball whose light already leans toward the front, so a nose melts into the face around it. */
export const nub=(()=>{
  const geometry=new T.SphereGeometry(1,18,14),normal=geometry.getAttribute('normal'),n=new T.Vector3()
  for (let i=0;i<normal.count;i++) { n.fromBufferAttribute(normal,i);n.z+=1.15;n.normalize();normal.setXYZ(i,n.x,n.y,n.z) }
  return geometry
})()

/**
 * A nose drawn out of the face itself: a small sheet that lies on the skin at its edge and rises to a bridge, a tip and two wings.
 * `tint` tells how warm each point is, from 0 at the edge to 1 around the nostrils.
 */
export function noseSheet(surface:(x:number,y:number)=>T.Vector3,level:number,scale:number,bridge:number,steps:number) {
  const positions:number[]=[],index:number[]=[],tint:number[]=[],cols=steps,rows=steps
  for (let j=0;j<=rows;j++) for (let i=0;i<=cols;i++) {
    const a=i/cols*2-1,u=.036*a*(.55+.45*Math.abs(a)),w=j/rows,h=-.024+.084*w*(.45+.55*w)
    const tip=.0225*Math.exp(-((u/.0150)**2)-(h/(h<0?.0135:.0165))**2)
    const wing=.0085*Math.exp(-(((Math.abs(u)-.0165)/.0085)**2)-((h+.0030)/.0090)**2)
    const ridge=.0085*bridge*Math.exp(-((u/.0125)**2)-((h-.024)/.024)**2)
    const rise=tip+wing+ridge,p=surface(u*scale,level+h*scale)
    p.z+=(rise-.0012)*scale;p.y-=.10*tip*scale
    positions.push(p.x,p.y,p.z)
    const nostril=.22*Math.exp(-(((Math.abs(u)-.0095)/.0055)**2)-((h+.0125)/.0045)**2)
    tint.push(Math.min(1,.26*T.MathUtils.smoothstep(rise,.002,.015)*(1-T.MathUtils.smoothstep(h,-.002,.030))+nostril))
    if (i<cols&&j<rows) { const q=j*(cols+1)+i,o=q+cols+1;index.push(q,q+1,o+1,q,o+1,o) }
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));geometry.setIndex(index);geometry.computeVertexNormals()
  // Light rolls round it softly: the underside leans up, so it never turns into a dark smudge.
  const normal=geometry.getAttribute('normal'),n=new T.Vector3()
  for (let i=0;i<normal.count;i++) { n.fromBufferAttribute(normal,i);n.y=n.y<0?n.y*.45:n.y;n.z+=.35;n.normalize();normal.setXYZ(i,n.x,n.y,n.z) }
  return {geometry,tint}
}
