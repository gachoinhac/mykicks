/** Listen outside the game: pnpm sounds */
import {mkdirSync,writeFileSync} from 'node:fs'
import {createSong,createSound,RATE,soundNames} from '../client/src/game/sounds'
mkdirSync(new URL('../output/am-thanh/',import.meta.url),{recursive:true})
function wav(name:string,channels:Float32Array[]) {
  const n=channels[0].length,c=channels.length,b=Buffer.alloc(44+n*c*2)
  b.write('RIFF',0);b.writeUInt32LE(36+n*c*2,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(c,22)
  b.writeUInt32LE(RATE,24);b.writeUInt32LE(RATE*c*2,28);b.writeUInt16LE(c*2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(n*c*2,40)
  for (let i=0;i<n;i++) channels.forEach((d,j)=>b.writeInt16LE(Math.round(d[i]*32767),44+(i*c+j)*2))
  writeFileSync(new URL(`../output/am-thanh/${name}.wav`,import.meta.url),b)
}
for (const name of soundNames) { const t=performance.now(),d=createSound(name);console.log(name,Math.round(performance.now()-t)+'ms',(d.length/RATE).toFixed(1)+'s');wav(name,[d]) }
const t=performance.now(),song=createSong();console.log('song',Math.round(performance.now()-t)+'ms');wav('nhac-nen-tan-hoc',song)
