import * as T from 'three'
import {addProp} from '../assets/venues/props'
import type {Sculpt} from './sculpt'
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

/** What the team brings along: a cooler, a carrier of bottles, two folding chairs and a pair of flags. */
export function addSidelineKit(s:Sculpt,x:number,z:number) {
  addProp(s,'cooler',x-.65,z,.12)
  addProp(s,'bottles',x+.42,z+.12,-.18)
  addProp(s,'campChair',x+1.55,z-.28,-.22)
  addProp(s,'campChair',x+2.50,z-.30,.10,0xe2643a)
  addProp(s,'flags',x-1.85,z-.25,.05)
}
