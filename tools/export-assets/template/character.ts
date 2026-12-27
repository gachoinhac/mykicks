import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'
import {surface,thinShadow} from './vfx-shader/surfaces'
import type {Preset} from './vfx-shader/effects'

type Quaternion=[number,number,number,number]
export interface Person {
  name:string;role:string;height:number;skin?:string
  /** Layer 1: body, head and hair. */
  base:Record<string,string>
  /** Layer 2: clothes, boots and accessories, by slot. */
  outfit:Record<string,string>
  /** Things held in a hand or worn on a socket: socket name to file. */
  sockets:Record<string,string>
  pose:Record<string,Quaternion>
  hips?:[number,number,number]
}
export interface Move {file:string;seconds:number;loop:boolean}
export interface Manifest {characters:Record<string,Person>;animations:Record<string,Move>;vfx:Record<string,Preset>}

const loader=new GLTFLoader()
/** GLTFLoader drops the dot from bone names. */
const boneName=(name:string)=>name.replace('.','')

/** One figure: a base that never changes, an outfit that can, and a shader applied over both. */
export class Character {
  readonly root=new T.Group()
  skeleton!:T.Skeleton
  private worn=new Map<string,T.Object3D[]>()
  private mixer?:T.AnimationMixer

  private constructor(private readonly url:string,readonly person:Person) {}

  static async load(url:string,person:Person,{dressed=true,posed=true}={}) {
    const one=new Character(url,person)
    const body=await loader.loadAsync(url+person.base.body)
    one.root.add(body.scene)
    one.root.scale.setScalar(person.height)
    body.scene.traverse(node=>{
      if (node instanceof T.SkinnedMesh) one.skeleton??=node.skeleton
      if (node instanceof T.Mesh) {
        for (const material of [node.material].flat()) if (person.skin && material.name.startsWith('mat_skin')) material.color.set(person.skin)
        finish(node)
      }
    })
    for (const [slot,file] of Object.entries(person.base)) if (slot!=='body') await one.wear(slot,file)
    if (dressed) {
      for (const [slot,file] of Object.entries(person.outfit)) await one.wear(slot,file)
      for (const [socket,file] of Object.entries(person.sockets)) await one.hold(socket,file)
    }
    if (posed) one.pose()
    return one
  }

  /** Puts a file in a slot and takes off what was there. It moves with the bones of the body. */
  async wear(slot:string,file:string) {
    const {scene}=await loader.loadAsync(this.url+file),meshes:T.SkinnedMesh[]=[]
    this.takeOff(slot)
    scene.traverse(node=>{ if (node instanceof T.SkinnedMesh) meshes.push(node) })
    for (const mesh of meshes) {
      const bones=mesh.skeleton.bones.map(bone=>this.skeleton.bones.find(own=>own.name===bone.name)??bone)
      const {bindMatrix}=mesh
      this.root.add(mesh)
      mesh.bind(new T.Skeleton(bones,mesh.skeleton.boneInverses),bindMatrix)
      finish(mesh)
    }
    this.worn.set(slot,meshes)
  }

  async hold(socket:string,file:string) {
    const {scene}=await loader.loadAsync(this.url+file)
    this.takeOff(socket)
    scene.traverse(node=>{ if (node instanceof T.Mesh) finish(node) })
    this.root.getObjectByName(socket)?.add(scene)
    this.worn.set(socket,[scene])
  }

  takeOff(slot:string) {
    for (const node of this.worn.get(slot)??[]) node.removeFromParent()
    this.worn.delete(slot)
  }

  /** Plays a shared move. The hips keep the height of this figure. */
  async play(move:Move) {
    const {animations:[clip],scene}=await loader.loadAsync(this.url+move.file),own=this.root.getObjectByName('Hips')!,start=(this.person.hips??own.position.toArray())[1]
    const from=scene.getObjectByName('Hips')!.position.y,scale=start/from
    for (const track of clip.tracks) if (track.name==='Hips.position') track.values=track.values.map(value=>value*scale)
    this.mixer?.stopAllAction()
    this.mixer=new T.AnimationMixer(this.root)
    const action=this.mixer.clipAction(clip)
    action.setLoop(move.loop?T.LoopRepeat:T.LoopOnce,Infinity)
    action.clampWhenFinished=true
    return action.play()
  }
  update(dt:number) { this.mixer?.update(dt) }

  pose(pose=this.person.pose,hips=this.person.hips) {
    for (const [name,turn] of Object.entries(pose)) this.root.getObjectByName(boneName(name))?.quaternion.fromArray(turn)
    if (hips) this.root.getObjectByName('Hips')?.position.fromArray(hips)
  }
}

function finish(mesh:T.Mesh) {
  mesh.material=Array.isArray(mesh.material)?mesh.material.map(surface):surface(mesh.material)
  mesh.customDepthMaterial=thinShadow()
  mesh.castShadow=mesh.receiveShadow=true
  mesh.frustumCulled=false
}
