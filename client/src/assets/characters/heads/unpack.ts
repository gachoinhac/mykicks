import {unzlibSync} from 'three/examples/jsm/libs/fflate.module.js'

/**
 * Meshes travel as differences from what their neighbours suggest; tools/heads/pack.ts writes them while the
 * client is built. This walks over the surface in the same order and puts back the plain layout: for each
 * piece positions, normals, colours, triangles and hair coordinates, at the offsets the lists name.
 */
export const packedMark='~'

/** One mesh inside a file: where each part starts, or -1 for a part it does not have. */
export interface Block {count:number;total:number;position:number;normal:number;color:number;index:number;uv:number;step:number}
export const blockSize=8
/** What a step over an open edge finds: nothing, a new corner, or one that is already there. */
export const enum Step {none,fresh,next,previous,far}

/**
 * Visits the triangles from edge to edge. `third` names the corner that closes a triangle over the open edge a-b,
 * or -1; `seed` starts a new patch. Packing and unpacking share this walk, so both see the same order.
 */
export function walk(count:number,triangles:number,seed:(out:Int32Array)=>void,third:(a:number,b:number,far:number,next:number,previous:number)=>number,triangle:(a:number,b:number,c:number)=>void) {
  // The rim of the visited patch: open edges, each linked to its neighbours along the rim.
  const room=triangles*3+3,from=new Int32Array(room),to=new Int32Array(room),far=new Int32Array(room),next=new Int32Array(room),previous=new Int32Array(room),gone=new Uint8Array(room)
  const leaving=new Int32Array(count).fill(-1),stack:number[]=[],start=new Int32Array(3)
  let edges=0,done=0
  const open=(a:number,b:number,c:number)=>{const e=edges++;from[e]=a;to[e]=b;far[e]=c;next[e]=previous[e]=-1;leaving[a]=e;return e}
  const link=(a:number,b:number)=>{if (a>=0) next[a]=b;if (b>=0) previous[b]=a}
  while (done<triangles) {
    seed(start)
    const [a,b,c]=start
    triangle(a,b,c);done++
    const x=open(b,a,c),y=open(a,c,b),z=open(c,b,a)
    link(x,y);link(y,z);link(z,x)
    stack.push(x,y,z)
    while (stack.length) {
      const e=stack.pop()!
      if (gone[e]) continue
      const p=from[e],q=to[e],after=next[e],before=previous[e],r=third(p,q,far[e],after<0?-1:to[after],before<0?-1:from[before])
      if (r<0) continue
      triangle(p,q,r);done++
      gone[e]=1
      const right=after>=0&&to[after]===r,left=before>=0&&from[before]===r
      if (right) gone[after]=1
      if (left) gone[before]=1
      // Another part of the rim that passes through the third corner.
      let other=right||left?-1:leaving[r]
      if (other>=0&&(gone[other]||from[other]!==r)) other=-1
      const arriving=other<0?-1:previous[other]
      const one=left?-1:open(p,r,q),two=right?-1:open(r,q,p)
      if (one>=0) { link(before,one);link(one,right?next[after]:other>=0?other:two);stack.push(one) }
      if (two>=0) { link(two,after);link(left?previous[before]:other>=0?arriving:one,two);stack.push(two) }
      if (right&&left&&previous[before]!==after) link(previous[before],next[after])
    }
  }
}

/** The upright part of a unit normal follows from the other two; only its rounding is stored. */
export const depth=(x:number,y:number)=>Math.round(Math.sqrt(Math.max(0,16129-x*x-y*y)))

/** Normals the triangles suggest, 127 long. Only sums, products and roots, which every browser rounds alike. */
export function facing(position:ArrayLike<number>,index:ArrayLike<number>) {
  const sum=new Float64Array(position.length)
  for (let i=0;i<index.length;i+=3) {
    const a=index[i]*3,b=index[i+1]*3,c=index[i+2]*3
    const ux=position[b]-position[a],uy=position[b+1]-position[a+1],uz=position[b+2]-position[a+2],vx=position[c]-position[a],vy=position[c+1]-position[a+1],vz=position[c+2]-position[a+2]
    const x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx
    for (const v of [a,b,c]) { sum[v]+=x;sum[v+1]+=y;sum[v+2]+=z }
  }
  for (let i=0;i<sum.length;i+=3) {
    const long=Math.sqrt(sum[i]*sum[i]+sum[i+1]*sum[i+1]+sum[i+2]*sum[i+2])
    if (long) for (let k=0;k<3;k++) sum[i+k]*=127/long
  }
  return sum
}

const plain=(text:string)=>Uint8Array.from(atob(text),c=>c.charCodeAt(0))
export function meshBytes(data:string):ArrayBuffer {
  if (data[0]!==packedMark) return plain(data).buffer
  const bytes=plain(data.slice(1)),head=new Int32Array(bytes.slice(0,8).buffer),size=head[0],blocks=new Int32Array(bytes.slice(8,8+head[1]*blockSize*4).buffer)
  const out=new ArrayBuffer(size),lengthsAt=8+blocks.byteLength,lengths=new Int32Array(bytes.slice(lengthsAt,lengthsAt+streams*4).buffer)
  let from=lengthsAt+streams*4
  const parts=Array.from(lengths,length=>length?unzlibSync(bytes.subarray(from,from+=length)):bytes.subarray(0,0)),at=new Int32Array(streams)
  const small=(s:number)=>{const q=parts[s][at[s]++];return (q>>>1)^-(q&1)}
  const wide=(s:number)=>{const i=at[s]++,q=parts[s][i]|parts[s+1][i]<<8;return (q>>>1)^-(q&1)}
  const long=()=>{let q=0,shift=0,byte;do {byte=parts[1][at[1]++];q|=(byte&127)<<shift;shift+=7} while (byte&128);return q}
  for (let i=0;i<blocks.length;i+=blockSize) {
    const [count,total,positionAt,normalAt,colorAt,indexAt,uvAt,step]=blocks.subarray(i,i+blockSize)
    const position=new Int16Array(out,positionAt,count*3),normal=new Int8Array(out,normalAt,count*3),index=new Uint16Array(out,indexAt,total)
    const color=colorAt<0?undefined:new Uint8Array(out,colorAt,count*3),uv=uvAt<0?undefined:new Int16Array(out,uvAt,count*2)
    let seen=0,written=0
    const corner=(a:number,b:number,c:number)=>{
      const v=seen++
      for (let k=0;k<3;k++) position[v*3+k]=(Math.round((position[a*3+k]+position[b*3+k]-position[c*3+k])/step)+wide(2+k*2))*step
      if (color) {
        const g=((color[a*3+1]+color[b*3+1])>>1)+small(12),shift=g-((color[a*3+1]+color[b*3+1])>>1)
        color[v*3]=((color[a*3]+color[b*3])>>1)+shift+small(11);color[v*3+1]=g;color[v*3+2]=((color[a*3+2]+color[b*3+2])>>1)+shift+small(13)
      }
      if (uv) for (let k=0;k<2;k++) uv[v*2+k]=((uv[a*2+k]+uv[b*2+k])>>1)+wide(14+k*2)
      return v
    }
    walk(count,total/3,out=>{
      for (let k=0;k<3;k++) { const back=long(),near=k?out[k-1]:Math.max(0,seen-1);out[k]=back?seen-back:corner(near,near,near) }
    },(a,b,far,next,previous)=>{
      const op=parts[0][at[0]++]
      return op===Step.none?-1:op===Step.fresh?corner(a,b,far):op===Step.next?next:op===Step.previous?previous:seen-long()
    },(a,b,c)=>{index[written++]=a;index[written++]=b;index[written++]=c})
    while (seen<count) corner(Math.max(0,seen-1),Math.max(0,seen-1),Math.max(0,seen-1))
    const guess=facing(position,index)
    for (let v=0;v<count;v++) {
      const x=(Math.round(guess[v*3])+small(8))<<24>>24,y=(Math.round(guess[v*3+1])+small(9))<<24>>24,z=depth(x,y)
      normal[v*3]=x;normal[v*3+1]=y;normal[v*3+2]=(guess[v*3+2]<0?-z:z)+small(10)
    }
  }
  return out
}
/** Steps, far corners, position x y z (low and high bytes), normal x y z, colour r g b, hair u v (low and high). */
export const streams=18
