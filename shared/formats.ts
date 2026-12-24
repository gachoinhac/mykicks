import type {Format} from './types'
export interface Pitch { count:number; length:number; width:number; goal:number; zoom:number; lines:number[] }
export const formats: Record<Format,Pitch> = {
  '3v3': {count:3,length:36,width:23,goal:6,zoom:13,lines:[1,1]},
  '4v4': {count:4,length:43,width:27,goal:6.5,zoom:15,lines:[2,1]},
  '5v5': {count:5,length:49,width:32,goal:7,zoom:16,lines:[2,2]},
  '7v7': {count:7,length:61,width:39,goal:8,zoom:19,lines:[2,2,2]},
  '11v11': {count:11,length:78,width:51,goal:9,zoom:24,lines:[4,3,3]},
}
export function formation(format:Format,index:number) {
  const f = formats[format]
  if (!index) return {x:-f.length*.44,z:0}
  let slot = index-1
  for (let row=0;row<f.lines.length;row++) {
    const count=f.lines[row]
    if (slot<count) return {x:-f.length*(.31-row*.23/Math.max(1,f.lines.length-1)),z:(slot-(count-1)/2)*f.width/(count+1)}
    slot-=count
  }
  return {x:0,z:0}
}
