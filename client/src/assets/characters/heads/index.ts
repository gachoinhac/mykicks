import * as T from 'three'
import {limbs} from './limbs'
import {meshBytes} from './unpack'

/** Sculpted heads, in pixels of the reference sheet: x right, y up, z to the viewer. */
export interface HeadPiece {slot:string;geometry:T.BufferGeometry;colors:Float32Array}
interface HeadFile {levels:unknown;data:string;tint:Record<string,number[]>}
const headFiles={
  baker:()=>import('./baker').then(m=>m.baker),
  barista:()=>import('./barista').then(m=>m.barista),
  bin:()=>import('./bin').then(m=>m.bin),
  bo:()=>import('./bo').then(m=>m.bo),
  boy:()=>import('./boy').then(m=>m.boy),
  cyclist:()=>import('./cyclist').then(m=>m.cyclist),
  dad:()=>import('./dad').then(m=>m.dad),
  dat:()=>import('./dat').then(m=>m.dat),
  girl:()=>import('./girl').then(m=>m.girl),
  grandma:()=>import('./grandma').then(m=>m.grandma),
  grandpa:()=>import('./grandpa').then(m=>m.grandpa),
  khoa:()=>import('./khoa').then(m=>m.khoa),
  long:()=>import('./long').then(m=>m.long),
  mum:()=>import('./mum').then(m=>m.mum),
  my:()=>import('./my').then(m=>m.my),
  na:()=>import('./na').then(m=>m.na),
  su:()=>import('./su').then(m=>m.su),
  ti:()=>import('./ti').then(m=>m.ti),
  vy:()=>import('./vy').then(m=>m.vy),
}
export type HeadId=keyof typeof headFiles
const files={} as Record<HeadId,HeadFile>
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
type BodyFile=Awaited<ReturnType<typeof bodyFiles.boy>>
const bodyFiles={
  grandpa:()=>import('./bodies/grandpa').then(m=>m.grandpa),
  grandma:()=>import('./bodies/grandma').then(m=>m.grandma),
  dad:()=>import('./bodies/dad').then(m=>m.dad),
  mum:()=>import('./bodies/mum').then(m=>m.mum),
  boy:()=>import('./bodies/boy').then(m=>m.boy),
  girl:()=>import('./bodies/girl').then(m=>m.girl),
  baker:()=>import('./bodies/baker').then(m=>m.baker),
  barista:()=>import('./bodies/barista').then(m=>m.barista),
  cyclist:()=>import('./bodies/cyclist').then(m=>m.cyclist),
  puppy:()=>import('./bodies/puppy').then(m=>m.puppy),
}
export type BodyId=keyof typeof bodyFiles
const bodies={} as Record<BodyId,BodyFile>
const knownBodies=new Map<string,BodyPiece[]>()
export const bodyOf=(id:BodyId)=>bodies[id]
export function bodyPieces(id:BodyId,close:boolean) {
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

const arriving=new Map<string,Promise<void>>()
/** Fetches the files of these figures. Each one is large, so they come one by one, whoever is needed first. */
export function loadFigures(headIds:readonly HeadId[],bodyIds:readonly BodyId[]=[]) {
  const once=(key:string,load:()=>Promise<void>)=>{
    let job=arriving.get(key)
    if (!job) {
      arriving.set(key,job=load())
      job.catch(()=>arriving.delete(key))
    }
    return job
  }
  return Promise.all([
    ...headIds.map(id=>once(id,()=>headFiles[id]().then(file=>{files[id]=file}))),
    ...bodyIds.map(id=>once('body '+id,()=>bodyFiles[id]().then(file=>{bodies[id]=file as BodyFile}))),
  ])
}
/** For the asset export, which cuts up everybody. */
export const loadAllFigures=()=>loadFigures(Object.keys(headFiles) as HeadId[],Object.keys(bodyFiles) as BodyId[])
