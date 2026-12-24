import {createSong,createSound,type SoundName} from './sounds'

// Rendering takes a second or two on a phone, so it stays off the game's thread.
self.onmessage=(event:MessageEvent<(SoundName|'song')[]>)=>{
  for (const name of event.data) {
    const channels=name==='song'?createSong():[createSound(name)]
    self.postMessage({name,channels},{transfer:channels.map(c=>c.buffer)})
  }
}
