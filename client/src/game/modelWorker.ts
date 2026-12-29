import {buildCharacter,headOf} from '../assets/characters/character'
import {filesOf,folk,folkGeometry} from '../assets/characters/folk'
import {loadFigures} from '../assets/characters/heads'
import type {Job,Modelled} from './modeller'

const queue:{id:number;job:Job}[]=[]
let busy=false

function load(job:Job) {
  if (job.kind==='folk') return loadFigures(...filesOf(job.id,job.pose,job.fine))
  const head=headOf(job.look)
  return loadFigures(head?[head]:[])
}
/** A lost connection only delays the people; the match goes on without them. */
async function loaded(job:Job) {
  for (;;) {
    try { return await load(job) }
    catch { await new Promise(done=>setTimeout(done,2000)) }
  }
}
async function work() {
  busy=true
  for (let next=queue.shift();next;next=queue.shift()) {
    const {id,job}=next,files=loaded(job)
    // The next few download while this one is being modelled.
    for (const {job} of queue.slice(0,4)) void load(job).catch(()=>{})
    await files
    const geometry=job.kind==='player'?buildCharacter(job.look,job.light):folkGeometry(folk.find(p=>p.id===job.id)!,job.pose,job.fine,job.close)
    const {center:{x,y,z},radius}=geometry.boundingSphere!
    const made:Modelled={id,index:geometry.index!.array,groups:geometry.groups,sphere:[x,y,z,radius],
      attributes:Object.entries(geometry.attributes).map(([name,{array,itemSize}])=>[name,array,itemSize])}
    self.postMessage(made,{transfer:[made.index.buffer,...made.attributes.map(([,values])=>values.buffer)] as ArrayBuffer[]})
  }
  busy=false
}
self.onmessage=(event:MessageEvent<{id:number;job:Job}>)=>{
  queue.push(event.data)
  // Orders come in bursts; the whole burst should be in the queue before the first one starts.
  if (!busy) { busy=true;setTimeout(work) }
}
