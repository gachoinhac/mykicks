/**
 * Every sound in the game, synthesised as plain samples: no downloads, no licences, no audio files.
 * Pure functions, so they also run outside a browser (see tests).
 */
export const RATE=32000
export type Pcm=Float32Array<ArrayBuffer>
export type SoundName='pass'|'thru'|'chip'|'shot'|'bicycle'|'save'|'goal'|'whistle'|'cheer'|'ooh'|'bell'|'bird'|'chatter'|'breeze'|'waves'|'rain'|'engine'|'crickets'

const TAU=Math.PI*2
const make=(seconds:number)=>new Float32Array(Math.round(seconds*RATE)) as Pcm
function dice(seed:number) {
  let s=seed>>>0
  return ()=>{ s=s+0x6d2b79f5>>>0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296 }
}
function normalise(out:Pcm,peak:number) {
  let top=0
  for (const x of out) top=Math.max(top,Math.abs(x))
  if (top) for (let i=0;i<out.length;i++) out[i]*=peak/top
  return out
}
/** Two-pole resonator, the building block for voices and whooshes. */
function resonator() {
  let a=0,b=0
  return (x:number,frequency:number,width:number)=>{
    const r=Math.exp(-Math.PI*width/RATE),y=(1-r)*x+2*r*Math.cos(TAU*frequency/RATE)*a-r*r*b
    b=a;a=y
    return y
  }
}
/** Folds the tail over the head so that a loop has no seam. */
function loopable(source:Pcm,fade:number) {
  const n=Math.round(fade*RATE),out=source.slice(0,source.length-n) as Pcm
  for (let i=0;i<n;i++) {
    const k=i/n
    out[i]=source[i]*Math.sqrt(k)+source[out.length+i]*Math.sqrt(1-k)
  }
  return out
}

/** Leather on boot: a falling thump, a slap of noise, and air for the hard ones. */
function kick(power:number,pitch:number,air=0) {
  const out=make(.16+power*.16+air*.35),random=dice(power*991+pitch),whoosh=resonator()
  let phase=0,low=0
  for (let i=0;i<out.length;i++) {
    const t=i/RATE,frequency=pitch*(.42+.58*Math.exp(-t*34))
    phase+=TAU*frequency/RATE
    const noise=random()*2-1
    low+=(noise-low)*.34
    out[i]=Math.sin(phase)*Math.exp(-t*(24-power*10))*(.75+power*.4)+low*Math.exp(-t*(170-power*60))*1.15
    if (air) out[i]+=whoosh(noise,650+1500*Math.exp(-t*7),420)*Math.sin(Math.min(1,t/.42)*Math.PI)*air*2.4
  }
  return normalise(out,.5+power*.4)
}

type Vowel=[number,number,number]
const vowels:Record<'ah'|'eh'|'oh'|'oo'|'ee',Vowel>={ah:[900,1450,2900],eh:[680,2150,3000],oh:[600,1000,2850],oo:[420,900,2700],ee:[380,2600,3300]}
/** One young voice gliding between two vowels, mixed into `out`. */
function voice(out:Pcm,at:number,seconds:number,from:Vowel,to:Vowel,pitch:(k:number)=>number,level:number,random:()=>number) {
  const start=Math.round(at*RATE),n=Math.min(out.length-start,Math.round(seconds*RATE)),bands=[resonator(),resonator(),resonator()]
  const size=1.04+random()*.16,wobble=4.5+random()*2,shift=random()*TAU
  let phase=random(),soft=0
  for (let i=0;i<n;i++) {
    const k=i/n,t=i/RATE
    phase+=pitch(k)*(1+.012*Math.sin(TAU*wobble*t+shift))/RATE
    if (phase>=1) phase-=1
    const open=phase<.6?Math.sin(Math.PI*phase/.6)**2:0,source=open-.3+(random()-.5)*.24
    const edge=source-soft
    soft=source
    let y=0
    for (let j=0;j<3;j++) y+=bands[j](edge,(from[j]+(to[j]-from[j])*k)*size,[110,140,220][j])*[1,.62,.30][j]
    out[start+i]+=y*level*Math.min(1,i/900)*Math.min(1,(n-i)/2600)
  }
}
function cheer() {
  const out=make(3.1),random=dice(41)
  for (let i=0;i<20;i++) {
    const base=235+random()*230,long=.8+random()*1.5
    voice(out,random()*.45,long,random()<.5?vowels.eh:vowels.ee,vowels.ah,k=>base*(1+.34*Math.sin(Math.min(1,k*1.5)*Math.PI*.8)),.6+random()*.5,random)
  }
  // Clapping hands, each at its own tempo.
  for (let i=0;i<9;i++) {
    const gap=.17+random()*.09
    for (let t=.35+random()*.3;t<2.7;t+=gap*(.9+random()*.2)) {
      const start=Math.round(t*RATE),ring=resonator(),tone=1000+random()*900
      for (let j=0;j<900;j++) out[start+j]+=ring(random()*2-1,tone,900)*Math.exp(-j/170)*.32
    }
  }
  return normalise(out,.8)
}
function ooh() {
  const out=make(1.5),random=dice(17)
  for (let i=0;i<13;i++) {
    const base=215+random()*170
    voice(out,random()*.16,.8+random()*.5,vowels.oo,vowels.oh,k=>base*(1.22-.38*k),.7,random)
  }
  return normalise(out,.55)
}
/** Friends talking on the touchline: short invented syllables, never real words. */
function chatter() {
  const out=make(13),random=dice(8),all=Object.values(vowels)
  for (let speaker=0;speaker<7;speaker++) {
    const base=205+random()*150,level=.35+random()*.65
    for (let t=random()*2;t<12.2;) {
      const words=3+Math.floor(random()*6),lift=random()<.4?1.25:.9
      for (let w=0;w<words && t<12.3;w++) {
        const long=.08+random()*.13,tune=base*(1+(random()-.5)*.24)
        voice(out,t,long,all[Math.floor(random()*5)],all[Math.floor(random()*5)],k=>tune*(1+(lift-1)*k*(w===words-1?1:.2)),level,random)
        t+=long+.015+random()*.05
      }
      t+=.7+random()*2.6
    }
  }
  return normalise(loopable(out,1),.4)
}

function whistle() {
  const out=make(.78),random=dice(5),air=resonator()
  let a=0,b=0
  for (let i=0;i<out.length;i++) {
    const t=i/RATE,trill=Math.sin(TAU*31*t)
    a+=TAU*(2380+95*trill)/RATE
    b+=TAU*(2610+80*trill)/RATE
    // Two blasts: a short one, then the long one.
    const gate=(from:number,to:number)=>Math.min(1,Math.max(0,(t-from)/.012))*Math.min(1,Math.max(0,(to-t)/.05))
    out[i]=(Math.sin(a)+.55*Math.sin(b)+air(random()*2-1,2500,700)*1.6)*(.72+.28*trill)*(gate(0,.17)+gate(.25,.76))
  }
  return normalise(out,.42)
}
/** Net: the ball drags through cords and the poles hum. */
function net() {
  const out=make(.75),random=dice(23),band=resonator()
  for (let i=0;i<out.length;i++) {
    const t=i/RATE,rustle=Math.max(0,Math.sin(TAU*19*t*(1-.3*t)))
    out[i]=band(random()*2-1,3300-2100*Math.min(1,t*1.8),1500)*Math.min(1,t/.012)*Math.exp(-t*6)*(.45+.55*rustle)*4+Math.sin(TAU*96*t)*Math.exp(-t*20)*.55
  }
  return normalise(out,.7)
}
function save() {
  const out=make(.3),random=dice(31)
  let low=0
  for (let i=0;i<out.length;i++) {
    const t=i/RATE
    low+=(random()*2-1-low)*.22
    out[i]=low*Math.exp(-t*42)*1.6+Math.sin(TAU*(150-190*t)*t)*Math.exp(-t*26)*.8
  }
  return normalise(out,.75)
}
/** The bell that ends the school day. */
function bell() {
  const out=make(2.6)
  for (let i=0;i<out.length;i++) {
    const t=i/RATE,beat=t<1.5?t%.075:t-1.425
    let y=0
    for (const [ratio,level,fall] of [[1,1,5],[2.32,.6,8],[3.86,.42,11],[5.41,.25,15]]) y+=Math.sin(TAU*1180*ratio*t)*level*Math.exp(-beat*fall)
    out[i]=y*Math.min(1,t/.004)*Math.exp(-Math.max(0,t-1.5)*3)
  }
  return normalise(out,.30)
}
function bird() {
  const out=make(1.25)
  for (const [at,from,to,long] of [[0,3300,4500,.09],[.14,4400,3500,.08],[.27,3400,4700,.10],[.62,4900,3900,.06],[.71,4900,3900,.06],[.80,4900,3900,.06],[.90,3700,5000,.16]]) {
    let phase=0
    const start=Math.round(at*RATE),n=Math.round(long*RATE)
    for (let i=0;i<n;i++) {
      const k=i/n
      phase+=TAU*(from+(to-from)*k+140*Math.sin(k*28))/RATE
      out[start+i]+=Math.sin(phase)*Math.sin(Math.PI*k)
    }
  }
  return normalise(out,.35)
}
function noiseLoop(seconds:number,seed:number,shape:(t:number)=>[tone:number,width:number,level:number],peak:number) {
  const out=make(seconds+1),random=dice(seed),band=resonator()
  for (let i=0;i<out.length;i++) {
    const [tone,width,level]=shape(i/RATE%seconds)
    out[i]=band(random()*2-1,tone,width)*level
  }
  return normalise(loopable(out,1),peak)
}
const breeze=()=>noiseLoop(10,61,t=>[520+260*Math.sin(TAU*t/10),900,.5+.28*Math.sin(TAU*t/5)+.16*Math.sin(TAU*t*3/10)],.3)
const waves=()=>noiseLoop(12,62,t=>{
  const k=t%6/6,swell=k<.35?(k/.35)**2:Math.exp(-(k-.35)*4.2)
  return [380+900*swell,1100,.12+swell]
},.45)
function rain() {
  const out=make(7),random=dice(63)
  let last=0
  for (let i=0;i<out.length;i++) {
    const x=random()*2-1
    out[i]=(x-last)*.28
    last=x
  }
  for (let d=0;d<700;d++) {
    const start=Math.floor(random()*(out.length-700)),tone=1300+random()*2600,level=.2+random()*.6
    for (let j=0;j<600;j++) out[start+j]+=Math.sin(TAU*tone*j/RATE)*Math.exp(-j/110)*level
  }
  return normalise(loopable(out,1),.4)
}
/** Tyres and motor. Each vehicle plays it at its own speed. */
function engine() {
  const out=make(5),random=dice(64),tyres=resonator()
  let phase=0
  for (let i=0;i<out.length;i++) {
    phase=(phase+46/RATE)%1
    const hum=Math.sin(TAU*phase)+.6*Math.sin(TAU*phase*2+.5)+.35*Math.sin(TAU*phase*3)+.18*Math.sin(TAU*phase*5)
    out[i]=hum*.35+tyres(random()*2-1,430,520)*2.6
  }
  return normalise(loopable(out,1),.5)
}
function crickets() {
  const out=make(4)
  for (const [tone,gap,offset,level] of [[4300,.5,.05,1],[4720,.8,.30,.6]]) for (let t=offset;t<3.8;t+=gap) for (let pulse=0;pulse<3;pulse++) {
    const start=Math.round((t+pulse*.042)*RATE)
    for (let i=0;i<900 && start+i<out.length;i++) out[start+i]+=Math.sin(TAU*tone*i/RATE)*Math.sin(Math.PI*i/900)*level
  }
  return normalise(out,.22)
}

const recipes:Record<SoundName,()=>Pcm>={
  pass:()=>kick(.25,170),thru:()=>kick(.42,190,.18),chip:()=>kick(.30,235,.22),shot:()=>kick(1,150,.5),bicycle:()=>kick(1,128,.95),
  save,goal:net,whistle,cheer,ooh,bell,bird,chatter,breeze,waves,rain,engine,crickets,
}
export const soundNames=Object.keys(recipes) as SoundName[]
export const createSound=(name:SoundName)=>recipes[name]()

// ---------------------------------------------------------------- music

const BPM=104,BEATS=64
export const songSeconds=BEATS*60/BPM
const hertz=(midi:number)=>440*2**((midi-69)/12)
/** Ukulele shapes, low string to high. */
const chords:Record<string,number[]>={G:[67,62,67,71],Em:[67,64,67,71],C:[67,60,64,72],D:[69,62,66,69],Bm:[66,62,66,71],Am:[69,60,64,69]}
const bars=['G','Em','C','D','G','Em','C','D','C','D','Bm','Em','Am','D','G','D']
/** Whistled tune: beat, note, length in beats. */
const tune:[number,number,number][]=[
  [0,74,1],[1,79,.5],[1.5,78,.5],[2,79,1.5],[4,76,1],[5,79,.5],[5.5,76,.5],[6,74,1.5],[8,72,1],[9,76,.5],[9.5,79,.5],[10,81,1],[11,79,.5],[11.5,76,.5],[12,78,2.5],
  [16,74,1],[17,79,.5],[17.5,78,.5],[18,79,1.5],[20,83,1],[21,81,.5],[21.5,79,.5],[22,76,1.5],[24,79,.5],[24.5,76,.5],[25,72,1],[26,76,1],[27,79,1],[28,81,2.5],
  [32,84,1.5],[33.5,83,.5],[34,79,1.5],[36,81,1.5],[37.5,79,.5],[38,78,1.5],[40,78,1],[41,81,1],[42,83,1.5],[44,79,1],[45,76,1],[46,79,1.5],
  [48,76,.5],[48.5,79,.5],[49,81,1],[50,84,1.5],[52,81,.5],[52.5,83,.5],[53,81,1],[54,78,1.5],[56,79,3],[60.5,69,.5],[61,71,.5],[61.5,72,.5],[62,73,1.2],
]

/** "Tan học": ukulele, bass, a whistled melody and hand claps, as one seamless stereo loop. */
export function createSong():[Pcm,Pcm] {
  const n=Math.round(songSeconds*RATE),left=new Float32Array(n) as Pcm,right=new Float32Array(n) as Pcm,random=dice(2024)
  // Notes that ring past the last bar wrap around to the first one.
  const put=(index:number,x:number,pan:number)=>{ const i=index%n;left[i]+=x*(1-pan);right[i]+=x*(1+pan) }
  // Off-beat quavers come a little late, for a lazy swing.
  const when=(beat:number)=>Math.round((Math.floor(beat)+(beat%1===.5?.57:beat%1))*60/BPM*RATE)
  const pluck=(start:number,midi:number,seconds:number,level:number,dark:number,pan:number)=>{
    // The averaging below delays by half a sample, which would leave high notes flat.
    const delay=RATE/hertz(midi)-.5,size=Math.ceil(delay),part=size-delay,line=new Float32Array(size)
    let smooth=0
    for (let i=0;i<size;i++) line[i]=smooth+=(random()*2-1-smooth)*dark
    const loss=.001**(1/(hertz(midi)*seconds)),total=Math.round(seconds*RATE)
    let at=0,previous=0
    for (let i=0;i<total;i++) {
      const now=line[at],next=line[(at+1)%size]
      put(start+i,now*level*Math.min(1,(total-i)/1500),pan)
      const y=(now*(1-part)+next*part)
      line[at]=(y+previous)*.5*loss
      previous=y
      at=(at+1)%size
    }
  }
  const noise=(start:number,seconds:number,tone:number,width:number,level:number,pan:number)=>{
    const band=resonator(),total=Math.round(seconds*RATE)
    for (let i=0;i<total;i++) put(start+i,band(random()*2-1,tone,width)*Math.exp(-i/total*5)*level,pan)
  }
  bars.forEach((name,bar)=>{
    const shape=chords[name],beat=bar*4
    for (const [at,down,level] of [[0,1,.9],[1,1,.62],[1.5,0,.5],[2.5,0,.6],[3,1,.7],[3.5,0,.5]] as const) {
      const order=down?[0,1,2,3]:[3,2,1]
      order.forEach((string,i)=>pluck(when(beat+at)+Math.round(i*(.011+random()*.004)*RATE),shape[string],.85,level*.26,.62,-.34))
    }
    const root=({G:43,Em:40,C:48,D:50,Bm:47,Am:45} as Record<string,number>)[name]
    pluck(when(beat),root,1.1,1.1,.14,0)
    pluck(when(beat+2),root+7>54?root-5:root+7,.9,.85,.14,0)
    for (let i=0;i<8;i++) noise(when(beat+i*.5),.05,6800,2600,i%2?.42:.22,.45)
    for (const at of [1,3]) if (bar>3) for (const late of [0,.011,.021]) noise(when(beat+at)+Math.round(late*RATE),.09,1500,900,.42,late?.2:-.2)
  })
  let phase=0
  const air=resonator()
  for (const [beat,midi,beats] of tune) {
    const start=when(beat),total=Math.round((beats*60/BPM-.03)*RATE),f=hertz(midi+12)
    for (let i=0;i<total;i++) {
      const t=i/RATE,scoop=1-.045*Math.exp(-t*38),vibrato=1+.008*Math.sin(TAU*5.6*t)*Math.min(1,t*3)
      phase+=TAU*f*scoop*vibrato/RATE
      const shape=Math.min(1,t/.03)*Math.min(1,(total-i)/1400)
      put(start+i,(Math.sin(phase)+.06*Math.sin(phase*2)+air(random()*2-1,f,500)*.5)*shape*.155,.12)
    }
  }
  let top=0
  for (let i=0;i<n;i++) top=Math.max(top,Math.abs(left[i]),Math.abs(right[i]))
  for (let i=0;i<n;i++) { left[i]*=.8/top;right[i]*=.8/top }
  return [left,right]
}
