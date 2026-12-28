import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {packSource,blocksOf} from '../tools/heads/pack'
import {meshBytes,type Block} from '../client/src/assets/characters/heads/unpack'

/** Every triangle with all its corners' values, wherever it stands in the list. */
function triangles(buffer:ArrayBuffer,b:Block) {
  const p=new Int16Array(buffer,b.position,b.count*3),n=new Int8Array(buffer,b.normal,b.count*3),c=b.color<0?undefined:new Uint8Array(buffer,b.color,b.count*3),u=b.uv<0?undefined:new Int16Array(buffer,b.uv,b.count*2),index=new Uint16Array(buffer,b.index,b.total)
  const corner=Array.from({length:b.count},(_,v)=>[...p.subarray(v*3,v*3+3),...n.subarray(v*3,v*3+3),...(c?.subarray(v*3,v*3+3)??[]),...(u?.subarray(v*2,v*2+2)??[])].join())
  const list:string[]=[]
  for (let i=0;i<b.total;i+=3) { const k=[0,1,2].map(j=>corner[index[i+j]]);list.push([0,1,2].map(m=>[k[m],k[(m+1)%3],k[(m+2)%3]].join('|')).sort()[0]) }
  return {list:list.sort(),corner:corner.sort()}
}

for (const [name,file] of [['a head','my'],['a head without combed hair','grandpa'],['a body','bodies/girl'],['shoes and hands','limbs']]) test(`packing ${name} loses nothing`,async()=>{
  const at=new URL(`../client/src/assets/characters/heads/${file}.ts`,import.meta.url),source=Object.values(await import(at.href))[0] as {data:string}
  const text=packSource(readFileSync(at,'utf8')),data=/data:'([^']+)'/.exec(text)![1]
  assert.ok(data.length<source.data.length*.45)
  const before=meshBytes(source.data),after=meshBytes(data)
  assert.equal(after.byteLength,before.byteLength)
  for (const block of blocksOf(source,()=>1)) assert.deepEqual(triangles(after,block),triangles(before,block))
})
