import {constants as Z,deflateSync} from 'node:zlib'
import {depth,facing,packedMark,Step,streams,walk,type Block} from '../../client/src/assets/characters/heads/unpack'

/** Packs the meshes of one file for the web; client/src/assets/characters/heads/unpack.ts reads them back. */
export function packMeshes(raw:Uint8Array,blocks:Block[]) {
  const buffer=raw.slice().buffer,parts:number[][]=Array.from({length:streams},()=>[])
  const zig=(q:number)=>q<0?-2*q-1:2*q
  const small=(s:number,q:number)=>{q=(q<<24)>>24;parts[s].push(zig(q))}
  const wide=(s:number,q:number)=>{q=zig((q<<16)>>16);parts[s].push(q&255);parts[s+1].push(q>>8)}
  const long=(q:number)=>{while (q>127) {parts[1].push(q&127|128);q>>=7} parts[1].push(q)}
  for (const b of blocks) {
    const position=new Int16Array(buffer,b.position,b.count*3),normal=new Int8Array(buffer,b.normal,b.count*3),index=new Uint16Array(buffer,b.index,b.total)
    const color=b.color<0?undefined:new Uint8Array(buffer,b.color,b.count*3),uv=b.uv<0?undefined:new Int16Array(buffer,b.uv,b.count*2)
    const snapped=Int32Array.from(position,q=>Math.round(q/b.step)*b.step)
    const triangles=b.total/3,used=new Uint8Array(triangles)
    // The edges that leave each corner, as chains.
    const first=new Int32Array(b.count).fill(-1),later=new Int32Array(b.total)
    for (let e=b.total-1;e>=0;e--) { later[e]=first[index[e]];first[index[e]]=e }
    const edge=(from:number,to:number)=>{
      for (let e=first[from];e>=0;e=later[e]) if (!used[Math.floor(e/3)]&&index[e-e%3+(e+1)%3]===to) return e
      return -1
    }
    const nameOf=new Int32Array(b.count).fill(-1),old:number[]=[]
    const corner=(v:number,a:number,c2:number,c3:number)=>{
      nameOf[v]=old.length;old.push(v)
      const first=old.length===1,p=first?-1:old[a],q=first?-1:old[c2],r=first?-1:old[c3],get=(list:ArrayLike<number>|undefined,n:number,i:number,size:number)=>n<0?0:list![n*size+i]
      for (let k=0;k<3;k++) wide(2+k*2,snapped[v*3+k]/b.step-Math.round((get(snapped,p,k,3)+get(snapped,q,k,3)-get(snapped,r,k,3))/b.step))
      const mean=(list:ArrayLike<number>,k:number,size:number)=>(get(list,p,k,size)+get(list,q,k,size))>>1
      if (color) {
        const shift=color[v*3+1]-mean(color,1,3)
        small(12,shift);small(11,color[v*3]-mean(color,0,3)-shift);small(13,color[v*3+2]-mean(color,2,3)-shift)
      }
      if (uv) for (let k=0;k<2;k++) wide(14+k*2,uv[v*2+k]-mean(uv,k,2))
      return nameOf[v]
    }
    let search=0
    const order:number[]=[]
    walk(b.count,triangles,out=>{
      while (used[search]) search++
      used[search]=1
      for (let k=0;k<3;k++) {
        const v=index[search*3+k],near=k?out[k-1]:Math.max(0,old.length-1)
        if (nameOf[v]<0) { long(0);out[k]=corner(v,near,near,near) } else { long(old.length-nameOf[v]);out[k]=nameOf[v] }
      }
    },(a,c,far,next,previous)=>{
      const place=edge(old[a],old[c])
      if (place<0) { parts[0].push(Step.none);return -1 }
      const t=Math.floor(place/3),v=index[t*3+(place%3+2)%3]
      used[t]=1
      if (nameOf[v]<0) { parts[0].push(Step.fresh);return corner(v,a,c,far) }
      const name=nameOf[v]
      if (name===next) parts[0].push(Step.next)
      else if (name===previous) parts[0].push(Step.previous)
      else { parts[0].push(Step.far);long(old.length-name) }
      return name
    },(a,c,d)=>{order.push(a,c,d)})
    for (let v=0;v<b.count;v++) if (nameOf[v]<0) { const near=Math.max(0,old.length-1);corner(v,near,near,near) }
    const sorted=new Int32Array(b.count*3)
    old.forEach((v,i)=>sorted.set(snapped.subarray(v*3,v*3+3),i*3))
    const guess=facing(sorted,order)
    old.forEach((v,i)=>{
      const x=normal[v*3],y=normal[v*3+1]
      small(8,x-Math.round(guess[i*3]));small(9,y-Math.round(guess[i*3+1]));small(10,normal[v*3+2]-(guess[i*3+2]<0?-depth(x,y):depth(x,y)))
    })
  }
  // Each kind of number gets the way of deflating that suits it best.
  const ways=[{level:6},{level:9,strategy:Z.Z_FILTERED},{level:9,strategy:Z.Z_RLE},{level:9,strategy:Z.Z_HUFFMAN_ONLY}]
  const deflated=parts.map(p=>p.length?ways.map(way=>deflateSync(Uint8Array.from(p),way)).reduce((a,c)=>c.length<a.length?c:a):Buffer.alloc(0))
  const head=Int32Array.from([raw.length,blocks.length,...blocks.flatMap(b=>[b.count,b.total,b.position,b.normal,b.color,b.index,b.uv,b.step]),...deflated.map(p=>p.length)])
  return packedMark+Buffer.concat([Buffer.from(head.buffer),...deflated]).toString('base64')
}

type Piece=(string|number)[]
interface Source {data:string;levels?:Piece[][];sets?:Record<string,Piece[][]>}
/** Reads the piece lists of a head, a body or the limbs. */
export function blocksOf(source:Source,step:(body:boolean)=>number):Block[] {
  if (source.sets) return Object.values(source.sets).flat(2).map(([,at,count,total]:any)=>({count,total,position:at,normal:at+count*6,color:-1,index:at+count*9+(count*9)%2,uv:-1,step:step(false)}))
  return source.levels!.flat().map((piece:any)=>{
    const body=typeof piece[1]==='string',[at,count,total,combed]=piece.slice(body?3:1),index=at+count*12
    return {count,total,position:at,normal:at+count*6,color:at+count*9,index,uv:!body&&combed?index+total*2:-1,step:step(body)}
  })
}

/** Swaps the plain data in the source of a generated file for the packed one. */
export function packSource(code:string) {
  const data=/([,{]data:')([A-Za-z0-9+/=]+)'/.exec(code)
  if (!data) throw new Error('No mesh data to pack')
  const lists=/(levels|sets):([[{].*?) as /s.exec(code.slice(0,data.index))
  if (!lists) throw new Error('No piece lists before the data')
  const raw=new Uint8Array(Buffer.from(data[2],'base64')),blocks=blocksOf({data:'',[lists[1]]:JSON.parse(lists[2])},()=>1)
  return code.slice(0,data.index)+data[1]+packMeshes(raw,blocks)+"'"+code.slice(data.index+data[0].length)
}
