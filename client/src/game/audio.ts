import type {Match,Venue} from '../../../shared/types'
import {RATE,type SoundName} from './sounds'

type Cue=NonNullable<Match['event']>['kind']
type Bed='chatter'|'breeze'|'waves'|'rain'|'engine'|'crickets'
const beds:Bed[]=['breeze','engine','chatter','waves','rain','crickets']
const oneShots:SoundName[]=['pass','shot','whistle','goal','save','thru','chip','bicycle','cheer','ooh','bird','bell']

export interface Surroundings {
  venue:Venue
  excitement:number
  dusk:number
  rain:number
  lobby:boolean
  replay:boolean
  /** Loudest passing vehicle: 0–1 loudness, −1–1 across the screen, and its motor pitch. */
  traffic?:{level:number;pan:number;pitch:number}
}

export class GameAudio {
  private ctx?:AudioContext
  private master?:GainNode
  private musicLevel?:GainNode
  private duck?:GainNode
  private muted=false
  private musicOn=true
  private sounds=new Map<SoundName,AudioBuffer>()
  private beds=new Map<Bed,{source:AudioBufferSourceNode;gain:GainNode;pan?:StereoPannerNode}>()
  private loading=new Map<string,Promise<AudioBuffer>>()
  private worker?:Worker
  private birdIn=3
  private cheeredAt=-9
  private wasLobby=true
  samples:Partial<Record<Cue|'music',string>>={}

  async unlock() {
    const AC=window.AudioContext ?? (window as Window & {webkitAudioContext?:typeof AudioContext}).webkitAudioContext
    if (!AC) return
    try {
      if (!this.ctx) this.start(new AC())
      if (this.ctx!.state==='suspended' && !document.hidden) await this.ctx!.resume()
    } catch {}
  }

  private start(ctx:AudioContext) {
    this.ctx=ctx
    this.master=ctx.createGain()
    this.master.gain.value=this.muted?0:.8
    const limiter=ctx.createDynamicsCompressor()
    limiter.threshold.value=-10
    limiter.ratio.value=8
    this.master.connect(limiter).connect(ctx.destination)
    this.musicLevel=ctx.createGain()
    this.musicLevel.gain.value=0
    this.duck=ctx.createGain()
    this.duck.connect(this.musicLevel).connect(this.master)
    document.addEventListener('visibilitychange',this.onVisibility)
    if (this.samples.music) void this.load(this.samples.music).then(buffer=>this.startMusic(buffer)).catch(()=>this.request(['song']))
    this.request([...oneShots,...(this.samples.music?[]:['song' as const]),...beds])
  }

  private request(names:(SoundName|'song')[]) {
    const ctx=this.ctx
    if (!this.worker) {
      this.worker=new Worker(new URL('./soundWorker.ts',import.meta.url),{type:'module'})
      this.worker.onmessage=(event:MessageEvent<{name:SoundName|'song';channels:Float32Array<ArrayBuffer>[]}>)=>{
        if (!ctx || ctx.state==='closed') return
        const {name,channels}=event.data,buffer=ctx.createBuffer(channels.length,channels[0].length,RATE)
        channels.forEach((data,i)=>buffer.copyToChannel(data,i))
        if (name==='song') this.startMusic(buffer)
        else {
          this.sounds.set(name,buffer)
          if ((beds as string[]).includes(name)) this.startBed(name as Bed,buffer)
        }
      }
    }
    this.worker.postMessage(names)
  }

  private onVisibility=()=>{
    if (document.hidden) void this.ctx?.suspend().catch(()=>{})
    else void this.ctx?.resume().catch(()=>{})
  }

  private startMusic(buffer:AudioBuffer) {
    const ctx=this.ctx!
    if (ctx.state==='closed') return
    const source=ctx.createBufferSource()
    source.buffer=buffer
    source.loop=true
    source.connect(this.duck!)
    source.start()
  }

  private startBed(name:Bed,buffer:AudioBuffer) {
    const ctx=this.ctx!,source=ctx.createBufferSource(),gain=ctx.createGain()
    source.buffer=buffer
    source.loop=true
    gain.gain.value=0
    const pan=name==='engine'&&ctx.createStereoPanner?ctx.createStereoPanner():undefined
    if (pan) source.connect(pan).connect(gain)
    else source.connect(gain)
    gain.connect(this.master!)
    source.start()
    this.beds.set(name,{source,gain,pan})
  }

  setMuted(muted:boolean) {
    this.muted=muted
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(muted?0:.8,this.ctx.currentTime,.02)
  }
  setMusic(on:boolean) { this.musicOn=on }

  whistle() { this.hit('whistle',.5) }

  play(kind:Cue) {
    if (!this.ready()) return
    const url=this.samples[kind]
    if (url) void this.load(url).then(buffer=>{ if (this.ready()) this.emit(buffer,.8) }).catch(()=>this.cue(kind))
    else this.cue(kind)
  }

  private cue(kind:Cue) {
    // A touch of random pitch keeps repeated kicks from sounding stamped out.
    this.hit(kind,kind==='pass'?.6:.85,.94+Math.random()*.12)
    const now=this.ctx!.currentTime
    if (kind==='goal' || kind==='bicycle') this.crowd('cheer',kind==='goal'?.75:.5,kind==='goal'?.12:.25)
    else if (kind==='save' || kind==='shot' && now-this.cheeredAt>3) this.crowd('ooh',.34,kind==='save'?.05:.3)
  }

  private crowd(name:'cheer'|'ooh',level:number,delay:number) {
    this.cheeredAt=this.ctx!.currentTime
    this.hit(name,level,.95+Math.random()*.10,delay)
    this.duck!.gain.cancelScheduledValues(this.cheeredAt)
    this.duck!.gain.setTargetAtTime(.45,this.cheeredAt,.08)
    this.duck!.gain.setTargetAtTime(1,this.cheeredAt+(name==='cheer'?2.2:.7),.5)
  }

  private ready() { return Boolean(this.ctx && this.master && this.ctx.state==='running' && !this.muted) }

  private hit(name:SoundName,level:number,rate=1,delay=0,pan=0) {
    const buffer=this.sounds.get(name)
    if (buffer && this.ready()) this.emit(buffer,level,rate,delay,pan)
  }

  private emit(buffer:AudioBuffer,level:number,rate=1,delay=0,pan=0) {
    const ctx=this.ctx!,source=ctx.createBufferSource(),gain=ctx.createGain()
    source.buffer=buffer
    source.playbackRate.value=rate
    gain.gain.value=level
    if (pan && ctx.createStereoPanner) {
      const side=ctx.createStereoPanner()
      side.pan.value=pan
      source.connect(side).connect(gain)
    } else source.connect(gain)
    gain.connect(this.master!)
    source.start(ctx.currentTime+delay)
  }

  private load(url:string) {
    const pending=this.loading.get(url)??fetch(url).then(r=>{
      if (!r.ok) throw new Error('Audio asset unavailable')
      return r.arrayBuffer()
    }).then(data=>this.ctx!.decodeAudioData(data))
    this.loading.set(url,pending)
    return pending
  }

  /** Follows the picture: place, weather, light, mood and passing cars. */
  update(dt:number,s:Surroundings) {
    const ctx=this.ctx
    if (!ctx || !this.ready()) return
    const now=ctx.currentTime,dry=1-s.rain,day=1-s.dusk,quiet=s.replay?.45:1
    const target:Record<Bed,number>={
      breeze:(s.venue==='street'?.18:.40)*quiet,
      waves:s.venue==='waterfront'?.42*quiet:0,
      rain:.6*s.rain,
      crickets:s.venue==='park'?.30*s.dusk*dry*quiet:0,
      chatter:(s.lobby?.14:.20+.34*Math.min(1,s.excitement))*(1-.5*s.rain)*quiet,
      engine:.42*(s.traffic?.level??0)*quiet,
    }
    for (const [name,bed] of this.beds) bed.gain.gain.setTargetAtTime(target[name],now,name==='engine'?.10:.4)
    const motor=this.beds.get('engine')
    if (motor && s.traffic) {
      motor.pan?.pan.setTargetAtTime(s.traffic.pan,now,.08)
      motor.source.playbackRate.setTargetAtTime(s.traffic.pitch,now,.12)
    }
    this.musicLevel!.gain.setTargetAtTime(this.musicOn?(s.lobby?.42:s.replay?.20:.17):0,now,.5)
    if (this.wasLobby && !s.lobby) this.hit('bell',.4)
    this.wasLobby=s.lobby
    this.birdIn-=dt
    if (this.birdIn<0) {
      this.birdIn=3+Math.random()*7
      if (day>.6 && dry>.6 && !s.replay) this.hit('bird',.14+Math.random()*.12,.8+Math.random()*.45,0,Math.random()*1.6-.8)
    }
  }

  dispose() {
    this.worker?.terminate()
    document.removeEventListener('visibilitychange',this.onVisibility)
    if (this.ctx) void this.ctx.close().catch(()=>{})
  }
}
