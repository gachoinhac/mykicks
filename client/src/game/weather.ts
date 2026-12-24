import * as T from 'three'

export type WeatherMode='clear'|'rain'|'snow'

export class Weather {
  readonly group=new T.Group()
  mode:WeatherMode='clear'
  private readonly count=480
  private readonly flakes=new Float32Array(this.count*3)
  private readonly drops=new Float32Array(this.count*6)
  private readonly snowGeometry=new T.BufferGeometry()
  private readonly rainGeometry=new T.BufferGeometry()
  private readonly snow=new T.Points(this.snowGeometry,new T.PointsMaterial({color:0xf0f9ff,size:.11,transparent:true,opacity:.85,depthWrite:false}))
  private readonly rain=new T.LineSegments(this.rainGeometry,new T.LineBasicMaterial({color:0xc6ebff,transparent:true,opacity:.55,depthWrite:false}))
  private time=0

  constructor() {
    const sprite=document.createElement('canvas')
    sprite.width=sprite.height=32
    const paint=sprite.getContext('2d')!
    const glow=paint.createRadialGradient(16,16,2,16,16,15)
    glow.addColorStop(0,'rgba(255,255,255,1)')
    glow.addColorStop(.55,'rgba(255,255,255,.85)')
    glow.addColorStop(1,'rgba(255,255,255,0)')
    paint.fillStyle=glow
    paint.fillRect(0,0,32,32)
    this.snow.material.map=new T.CanvasTexture(sprite)
    for (let i=0;i<this.flakes.length;i+=3) {
      this.flakes[i]=Math.random()*36-18
      this.flakes[i+1]=Math.random()*12
      this.flakes[i+2]=Math.random()*32-16
    }
    this.snowGeometry.setAttribute('position',new T.BufferAttribute(this.flakes,3).setUsage(T.DynamicDrawUsage))
    this.rainGeometry.setAttribute('position',new T.BufferAttribute(this.drops,3).setUsage(T.DynamicDrawUsage))
    this.snow.frustumCulled=this.rain.frustumCulled=false
    this.group.add(this.snow,this.rain)
  }

  update(dt:number,x:number,z:number) {
    const rain=this.mode==='rain'
    this.rain.visible=rain
    this.snow.visible=this.mode==='snow'
    if (this.mode==='clear') return
    this.time+=dt
    this.group.position.set(x,0,z)
    for (let i=0;i<this.flakes.length;i+=3) {
      const drift=rain?2.8:Math.sin(this.time*1.6+i)*.72
      this.flakes[i]=(this.flakes[i]+drift*dt+54)%36-18
      this.flakes[i+1]=(this.flakes[i+1]-(rain?14:1.25+(i%5)*.13)*dt+12)%12
      if (rain) {
        const [x,y,z]=this.flakes.subarray(i,i+3)
        this.drops.set([x,y,z,x-.10,y+.54,z],i*2)
      }
    }
    ;(rain?this.rainGeometry:this.snowGeometry).getAttribute('position').needsUpdate=true
  }

  dispose() {
    this.snowGeometry.dispose()
    this.rainGeometry.dispose()
    this.snow.material.map?.dispose()
    this.snow.material.dispose()
    this.rain.material.dispose()
  }
}
