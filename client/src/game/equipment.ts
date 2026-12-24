import * as T from 'three'
import {toon} from './vfx'

export function addEquipment(group:T.Group,x:number,z:number) {
  const rack=new T.Group()
  rack.position.set(x,0,z)
  group.add(rack)
  const teal=toon(0x219b91), shadow=toon(0x19424a), cream=toon(0xffefce)
  const carmine=toon(0xbe3c50), yellow=toon(0xf6b443)
  function mesh(geometry:T.BufferGeometry,material:T.Material,x:number,y:number,z:number) {
    const item=new T.Mesh(geometry,material)
    item.position.set(x,y,z)
    item.castShadow=true
    rack.add(item)
    return item
  }
  function beam(x:number,y:number,z:number,w:number,h:number,d:number,material=teal) {
    return mesh(new T.BoxGeometry(w,h,d),material,x,y,z)
  }
  beam(0,.57,-.19,1.12,1.02,.04)
  for (const side of [-1,1]) beam(.55*side,.57,0,.055,1.02,.42)
  const ball=new T.IcosahedronGeometry(.105,1)
  for (const y of [.16,.49,.82]) {
    beam(0,y,0,1.08,.035,.42)
    beam(0,y+.06,.19,1.08,.034,.034,shadow)
    for (const x of [-.36,-.12,.12,.36]) mesh(ball,cream,x,y+.12,.015)
  }
  for (const x of [-.5,-.22]) {
    beam(x,.018,.39,.23,.036,.23,carmine)
    mesh(new T.CylinderGeometry(.024,.098,.27,10),carmine,x,.155,.39)
    mesh(new T.CylinderGeometry(.044,.060,.055,10),cream,x,.203,.39)
  }
  mesh(new T.CapsuleGeometry(.14,.27,4,10),yellow,.93,.14,.04).rotation.z=Math.PI/2
  beam(.93,.16,.174,.19,.1,.029,shadow)
  mesh(new T.TorusGeometry(.072,.012,5,12,Math.PI),carmine,.93,.27,.04)
}

export function addSidelineKit(group:T.Group,x:number,z:number) {
  const kit=new T.Group()
  kit.position.set(x,0,z)
  group.add(kit)
  const teal=toon(0x1f7a78), cream=toon(0xf3e6c8), coral=toon(0xe8623d)
  const plum=toon(0x4a2b52), mustard=toon(0xf0b32e), steel=toon(0xb9c4c6)
  function add(geometry:T.BufferGeometry,material:T.Material,x:number,y:number,z:number) {
    const mesh=new T.Mesh(geometry,material)
    mesh.position.set(x,y,z)
    mesh.castShadow=true
    kit.add(mesh)
    return mesh
  }
  add(new T.BoxGeometry(.9,.5,.54),teal,-.65,.25,0)
  add(new T.BoxGeometry(.98,.058,.62),cream,-.65,.51,0)
  add(new T.BoxGeometry(.77,.019,.44),coral,-.65,.545,0)
  const handle=new T.CatmullRomCurve3(
    [[-.49,.43],[-.49,.65],[-.34,.74],[.34,.74],[.49,.65],[.49,.43]]
      .map(([x,y])=>new T.Vector3(x-.65,y,0)),
  )
  add(new T.TubeGeometry(handle,16,.022,5),steel,0,0,0)
  add(new T.CapsuleGeometry(.20,.52,3,8),plum,.55,.2,.04).rotation.z=Math.PI/2
  add(new T.BoxGeometry(.58,.02,.035),steel,.55,.394,.04)
  const straps=new T.TorusGeometry(.20,.019,4,14)
  for (const x of [.41,.69]) add(straps,mustard,x,.20,.04).rotation.y=Math.PI/2
  add(new T.TorusGeometry(.10,.016,4,10,Math.PI),mustard,.55,.39,.04)
  const body=new T.LatheGeometry([[0,0],[.064,0],[.073,.03],[.073,.20],[.042,.26],[.042,.29]]
    .map(([r,y])=>new T.Vector2(r,y)),8)
  const cap=new T.CylinderGeometry(.042,.042,.045,8)
  for (const [i,color] of [coral,teal,mustard].entries()) {
    const scale=1-i*.10
    add(body,color,i*.19,0,.43).scale.setScalar(scale)
    add(cap,cream,i*.19,.307*scale,.43).scale.setScalar(scale)
  }
}
