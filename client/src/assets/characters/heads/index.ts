import * as T from 'three'
import {limbs} from './limbs'
import {meshBytes} from './unpack'
import {grandpa as grandpaBody} from './bodies/grandpa'
import {grandma as grandmaBody} from './bodies/grandma'
import {dad as dadBody} from './bodies/dad'
import {mum as mumBody} from './bodies/mum'
import {boy as boyBody} from './bodies/boy'
import {girl as girlBody} from './bodies/girl'
import {baker as bakerBody} from './bodies/baker'
import {barista as baristaBody} from './bodies/barista'
import {puppy as puppyBody} from './bodies/puppy'
import {cyclist as cyclistBody} from './bodies/cyclist'
import {baker} from './baker'
import {barista} from './barista'
import {bin} from './bin'
import {bo} from './bo'
import {boy} from './boy'
import {cyclist} from './cyclist'
import {dad} from './dad'
import {dat} from './dat'
import {girl} from './girl'
import {grandma} from './grandma'
import {grandpa} from './grandpa'
import {khoa} from './khoa'
import {long} from './long'
import {mum} from './mum'
import {my} from './my'
import {na} from './na'
import {su} from './su'
import {ti} from './ti'
import {vy} from './vy'

/** Sculpted heads, in pixels of the reference sheet: x right, y up, z to the viewer. */
export interface HeadPiece {slot:string;geometry:T.BufferGeometry;colors:Float32Array}
const files={baker,barista,bin,bo,boy,cyclist,dad,dat,girl,grandma,grandpa,khoa,long,mum,my,na,su,ti,vy}
export type HeadId=keyof typeof files
/** The spectators: height of each head's origin over the ground, in sheet pixels. All of them share one scale. */
const heights={grandpa:285,grandma:270,dad:302,mum:288,boy:193,girl:198,baker:290,barista:302,cyclist:302}
export const headScale=.0050
const known=new Map<string,HeadPiece[]>()
const unpacked=new Map<string,ArrayBuffer>()
/** Both distances share one file, so it is unpacked once. */
function bytesOf(data:string) {
  let bytes=unpacked.get(data)
  if (!bytes) unpacked.set(data,bytes=meshBytes(data))
  return bytes
}

export const isSculpted=(id:string):id is keyof typeof heights=>id in heights
export const headHeight=heights
/** The players: how far the chin lies below the eyes. */
export const chinOf={bo:-38.8,na:-38.2,ti:-39.6,khoa:-39,my:-40.4,su:-34.2,bin:-38.4,vy:-37.6,long:-36.6,dat:-38.8} as Record<HeadId,number>
export function headPieces(id:HeadId,close:boolean) {
  const key=id+close,done=known.get(key)
  if (done) return done
  const {levels,data,tint}=files[id],bytes=bytesOf(data)
  const pieces=(levels as [string,number,number,number,number?][][])[close?0:1].map(([slot,at,count,total,combed])=>{
    const geometry=new T.BufferGeometry(),position=Float32Array.from(new Int16Array(bytes,at,count*3),q=>q/256)
    const normal=Float32Array.from(new Int8Array(bytes,at+count*6,count*3),q=>q/127)
    // Colours are stored as square roots of the linear value, and handed out relative to the tint the game applies.
    const base=tint[slot]??[1,1,1]
    const colors=Float32Array.from(new Uint8Array(bytes,at+count*9,count*3),(q,i)=>(q/255)**2/base[i%3])
    geometry.setAttribute('position',new T.BufferAttribute(position,3));geometry.setAttribute('normal',new T.BufferAttribute(normal,3))
    const start=at+count*12
    geometry.setIndex(new T.BufferAttribute(new Uint16Array(bytes,start,total),1))
    // Hair also carries its place across and along each lock, which the shader turns into strands.
    if (combed) geometry.setAttribute('uv',new T.BufferAttribute(Float32Array.from(new Int16Array(bytes,start+total*2,count*2),q=>q/200),2))
    else if (slot==='hair') geometry.setAttribute('uv',new T.BufferAttribute(Float32Array.from({length:count*2},(_,i)=>i%2?0:(position[i/2*3+1]*.1+position[i/2*3+2]*.95)*.85),2))
    return {slot,geometry,colors}
  })
  known.set(key,pieces)
  return pieces
}

/** Sculpted shoes and hands without colours; units and axes are described in tools/heads/limbs.py. */
export type LimbSet='boot'|'trainer'|'leather'|'slip'|'relaxed'|'open'|'fist'|'thumb'|'flat'
let limbBytes:ArrayBuffer|undefined
const knownLimbs=new Map<string,{slot:string;geometry:T.BufferGeometry}[]>()
export function limbPieces(name:LimbSet,close:boolean) {
  const key=name+close,done=knownLimbs.get(key)
  if (done) return done
  const bytes=limbBytes??=meshBytes(limbs.data)
  const pieces=limbs.sets[name][close?0:1].map(([slot,at,count,total])=>{
    const geometry=new T.BufferGeometry(),start=at+count*9+(count*9)%2
    geometry.setAttribute('position',new T.BufferAttribute(Float32Array.from(new Int16Array(bytes,at,count*3),q=>q/256),3))
    geometry.setAttribute('normal',new T.BufferAttribute(Float32Array.from(new Int8Array(bytes,at+count*6,count*3),q=>q/127),3))
    geometry.setIndex(new T.BufferAttribute(new Uint16Array(bytes,start,total),1))
    return {slot,geometry}
  })
  knownLimbs.set(key,pieces)
  return pieces
}

/** Dressed bodies of the standing spectators, on the same scale as the heads and with the ground at zero. */
export interface BodyPiece {slot:string;tint:string;part:number;geometry:T.BufferGeometry;colors:Float32Array}
const bodies={grandpa:grandpaBody,grandma:grandmaBody,dad:dadBody,mum:mumBody,boy:boyBody,girl:girlBody,baker:bakerBody,barista:baristaBody,cyclist:cyclistBody,puppy:puppyBody}
const knownBodies=new Map<string,BodyPiece[]>()
export const bodyOf=(id:keyof typeof bodies)=>bodies[id]
export function bodyPieces(id:keyof typeof bodies,close:boolean) {
  const key=id+close,done=knownBodies.get(key)
  if (done) return done
  const {levels,data,tint}=bodies[id],bytes=bytesOf(data)
  const pieces=levels[close?0:1].map(([slot,tone,part,at,count,total])=>{
    const geometry=new T.BufferGeometry(),base=tint[tone]??[1,1,1]
    geometry.setAttribute('position',new T.BufferAttribute(Float32Array.from(new Int16Array(bytes,at,count*3),q=>q/100),3))
    geometry.setAttribute('normal',new T.BufferAttribute(Float32Array.from(new Int8Array(bytes,at+count*6,count*3),q=>q/127),3))
    geometry.setIndex(new T.BufferAttribute(new Uint16Array(bytes,at+count*12,total),1))
    return {slot,tint:tone,part,geometry,colors:Float32Array.from(new Uint8Array(bytes,at+count*9,count*3),(q,i)=>(q/255)**2/base[i%3])}
  })
  knownBodies.set(key,pieces)
  return pieces
}
