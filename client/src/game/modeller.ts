import * as T from 'three'
import type {CharacterLook} from '../assets/characters/character'
import type {FolkId,Pose} from '../assets/characters/people'

/** One figure to model. `light` and `close` choose the level of detail. */
export type Job={kind:'player';look:CharacterLook;light:boolean}|{kind:'folk';id:FolkId;pose:Pose;fine:boolean;close:boolean}
export interface Modelled {id:number;attributes:[name:string,values:T.TypedArray,size:number][];index:T.TypedArray;groups:T.GeometryGroup[];sphere:number[]}
/** What a building step reports: go on, or come back in the next frame because something is still on its way. */
export type Step=void|'wait'
/** A figure that has been asked for. */
export interface Order {geometry?:T.BufferGeometry}

const waiting=new Map<number,Order>()
let worker:Worker|undefined,count=0
/** People are fetched and modelled in a thread of their own, in the order they were asked for, so the page never stands still for them. */
export function order(job:Job):Order {
  if (!worker) {
    worker=new Worker(new URL('./modelWorker.ts',import.meta.url),{type:'module'})
    worker.onmessage=(event:MessageEvent<Modelled>)=>{
      const {id,attributes,index,groups,sphere:[x,y,z,r]}=event.data,geometry=new T.BufferGeometry()
      for (const [name,values,size] of attributes) geometry.setAttribute(name,new T.BufferAttribute(values,size))
      geometry.setIndex(new T.BufferAttribute(index,1))
      geometry.groups=groups
      geometry.boundingSphere=new T.Sphere(new T.Vector3(x,y,z),r)
      waiting.get(id)!.geometry=geometry
      waiting.delete(id)
    }
    worker.onerror=event=>console.error('modelWorker',event.message)
  }
  const made:Order={}
  waiting.set(++count,made)
  worker.postMessage({id:count,job})
  return made
}
export function* delivered(made:Order):Generator<Step,T.BufferGeometry> {
  while (!made.geometry) yield 'wait'
  return made.geometry
}
