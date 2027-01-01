import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {clone} from 'three/addons/utils/SkeletonUtils.js'
import {formats,type Pitch} from '../../../shared/formats'
import type {Match,PlayerSnapshot} from '../../../shared/types'
import {assetUrl} from '../assets/assetManifest'
import {Weather,type WeatherMode} from './weather'
import {crowdMood} from './crowd'
import {FormationBoard,football,Goal,GoalFlight,lineupSlot,type FormationMode} from './matchAssets'
import {climate,grassField,paintTurf,skyDome,turfGround} from './nature'
import {buildScenery,type Scenery} from './scenery'
import type {GameAudio} from './audio'
import type {ReplayCameraShot} from './goalReplay'
import {BallCamera} from './camera'
import type {CameraMode} from './cameraModes'
import {DashGhosts} from './ghosts'
import type {Step} from './modeller'
import {orderBodies,PlayerRig,setClubCosmetic} from './rig'
import {ShaderWarmer} from './warm'
import {Effects,ink} from './vfx'

export type Venue = 'park'|'street'|'waterfront'

const skyNight=new T.Color(0x26334e), nightSun=new T.Color(0xaabdf7)
const nightGround=new T.Color(0x303f57)
// Late afternoon, just after the last bell: low warm sun against cool, deep shade.
const palette={
  park:{sky:0x3f9fd2,haze:0xffd592,sun:0xffcb80,skyLight:0xa8cbe6,ground:0x7f9a45,power:3.9,azimuth:-21,height:16,setback:6},
  street:{sky:0x4695cc,haze:0xffcb84,sun:0xffc67c,skyLight:0xb4c8ea,ground:0xa9825e,power:3.7,azimuth:-21,height:16,setback:8},
  waterfront:{sky:0x5a98c8,haze:0xffb877,sun:0xffbe78,skyLight:0xe2c8c4,ground:0x8a9a72,power:3.7,azimuth:-17,height:14,setback:8},
}
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
/** Phones and small laptops get fewer blades and simpler shadows. */
const lowPower=matchMedia('(pointer: coarse)').matches || (navigator.hardwareConcurrency??8)<=4
function paintedTexture(width:number,height:number,draw:(g:CanvasRenderingContext2D)=>void) {
  const canvas=document.createElement('canvas')
  canvas.width=width
  canvas.height=height
  const context=canvas.getContext('2d')
  if (context) draw(context)
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  texture.anisotropy=4
  return texture
}

function playerMarker(label:string,color:string) {
  const group=new T.Group()
  // Hand-drawn dashed ring on the ground, and a bold arrow head above the player.
  const dashes=paintedTexture(256,256,g=>{
    g.lineWidth=40
    g.strokeStyle='#14202b'
    g.beginPath();g.arc(128,128,100,0,6.3);g.stroke()
    g.fillStyle=color
    for (let i=0;i<14;i++) {
      g.save()
      g.translate(128,128)
      g.rotate(i*Math.PI/7)
      g.beginPath()
      g.moveTo(88,-17);g.lineTo(112,-13);g.lineTo(113,14);g.lineTo(87,17)
      g.fill()
      g.restore()
    }
  })
  const halo=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({map:dashes,transparent:true,depthWrite:false,toneMapped:false}))
  halo.rotation.x=-Math.PI/2
  halo.position.y=.05
  halo.renderOrder=2
  group.add(halo)
  const energy=new T.Mesh(new T.RingGeometry(1.02,1.24,48),new T.ShaderMaterial({
    uniforms:{level:{value:1},tired:{value:0}},transparent:true,depthWrite:false,
    vertexShader:'varying vec2 at;void main(){at=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader:`varying vec2 at;uniform float level,tired;
      void main(){
        float turn=fract(atan(at.x,at.y)/6.28318530718),r=length(at);
        vec3 ink=vec3(.08,.13,.17),full=mix(vec3(1.0,.82,.20),vec3(.93,.25,.16),max(tired,1.0-smoothstep(.15,.40,level)));
        bool lit=turn<level && r>1.055 && r<1.205;
        gl_FragColor=vec4(pow(lit?full:ink,vec3(2.2)),lit?1.0:.62);
        #include <colorspace_fragment>
      }`,
  }))
  energy.rotation.x=-Math.PI/2
  energy.position.y=.052
  energy.renderOrder=2
  group.add(energy)
  const map=paintedTexture(128,104,g=>{
    g.lineWidth=15
    g.lineJoin='round'
    g.fillStyle=color
    g.strokeStyle='#14202b'
    g.beginPath()
    g.moveTo(18,16);g.lineTo(110,14);g.lineTo(65,90)
    g.closePath()
    g.stroke()
    g.fill()
  })
  const pointer=new T.Sprite(new T.SpriteMaterial({map,depthTest:false,toneMapped:false}))
  pointer.center.set(.5,.05)
  pointer.scale.set(.62,.50,1)
  pointer.renderOrder=8
  group.add(pointer)
  group.visible=false
  const edge=document.createElement('div')
  edge.className='edge-player'
  edge.style.setProperty('--marker-color',color)
  edge.hidden=true
  const labelText=document.createElement('span')
  labelText.textContent=label
  const arrow=document.createElement('span')
  arrow.className='edge-arrow'
  arrow.textContent='➤'
  edge.append(labelText,arrow)
  return {group,pointer,edge,arrow,halo,energy}
}

function updateMarker(marker:ReturnType<typeof playerMarker>,player:PlayerSnapshot|undefined) {
  marker.group.visible=Boolean(player)
  if (!player) return
  marker.group.position.set(player.x,0,player.z)
  marker.halo.rotation.z-=.012
  // The energy ring stays out of the way until a dash has used some.
  marker.energy.visible=player.stamina<.995
  marker.energy.material.uniforms.level.value=player.stamina
  marker.energy.material.uniforms.tired.value=Number(player.tired)
  marker.pointer.position.y=player.move==='bicycle'?3.4:2.7
}

function updateEdgeMarker(marker:ReturnType<typeof playerMarker>,camera:T.Camera,point:T.Vector3) {
  marker.edge.hidden=true
  if (!marker.group.visible) return
  point.copy(marker.group.position)
  point.y=.95
  point.applyMatrix4(camera.matrixWorldInverse)
  const behind=point.z>0
  point.applyMatrix4(camera.projectionMatrix)
  if (!behind && Math.abs(point.x)<1 && Math.abs(point.y)<1) return
  const direction=behind?-1:1
  let x=(Number.isFinite(point.x)?point.x:Math.sign(point.x)||0)*direction
  let y=(Number.isFinite(point.y)?-point.y:-Math.sign(point.y)||0)*direction
  if (Math.abs(x)+Math.abs(y)<.001) y=-1
  const edge=Math.max(Math.abs(x),Math.abs(y))
  x/=edge
  y/=edge
  marker.edge.style.left=(50+x*50)+'%'
  marker.edge.style.top=(50+y*50)+'%'
  marker.arrow.style.rotate=Math.atan2(y,x)+'rad'
  marker.edge.hidden=false
}

function disposeTree(root:T.Object3D) {
  const materials=new Set<T.Material>()
  const geometries=new Set<T.BufferGeometry>()
  root.traverse(item=>{
    if (item instanceof T.InstancedMesh) item.dispose()
    if (item instanceof T.Mesh || item instanceof T.LineSegments) {
      geometries.add(item.geometry)
      for (const m of Array.isArray(item.material)?item.material:[item.material]) materials.add(m)
      if (item.customDepthMaterial) materials.add(item.customDepthMaterial)
    } else if (item instanceof T.Sprite) materials.add(item.material)
  })
  for (const g of geometries) g.dispose()
  for (const m of materials) {
    if (m===ink) continue
    if ('map' in m && m.map instanceof T.Texture) m.map.dispose()
    m.dispose()
  }
}

export class GameScene {
  private world=new T.Scene()
  private weather=new Weather()
  private referee?:PlayerRig
  private previousRestart=false
  private replaying=false
  private official:PlayerSnapshot={id:24,team:1,keeper:false,x:0,z:-5,vx:0,vz:0,facing:0,ack:0,held:0,cooldown:0,stamina:1,tired:false,dashing:false,tackle:0,stumble:0,move:'run',animation:0}
  private sky=skyDome()
  private scenery?:Scenery
  private goals:Goal[]=[]
  private flight=new GoalFlight()
  private board=new FormationBoard()
  private grass?:ReturnType<typeof grassField>
  private excitement=0
  private previousPause=0
  private previousRound=0
  private slowTime=0
  private frames=0
  private stage?:Match
  private pitch=new T.Group()
  private players=new T.Group()
  private rigs:PlayerRig[]=[]
  private format?:Match['format']
  /** The world now being put together, a little in each frame. */
  private building?:{key:string;steps:Generator<Step>}
  /** Names the match and place whose pitch can be drawn, whose players are on it, and whose surroundings are complete. */
  private open=''
  private peopled=''
  private complete=''
  /** Parts that have just arrived and are still standing up, like a page in a pop-up book. */
  private rising:{part:T.Object3D;age:number}[]=[]
  private warmer:ShaderWarmer
  private sharpness:number
  private renderer:T.WebGLRenderer
  private camera=new BallCamera()
  private ambient=new T.HemisphereLight(0xffe7c2,0x486758,2.05)
  private sun=new T.DirectionalLight(0xffe2a9,2.35)
  private fill=new T.DirectionalLight(0xc1d6ff,.18)
  private floodlights=Array.from({length:4},()=>new T.SpotLight(0xffd59a,0,28,Math.PI*.28,.76,1.55))
  private venue:Venue='park'
  private daylight=new T.Color(palette.park.sun)
  private skylight=new T.Color(palette.park.skyLight)
  private bounce=new T.Color(palette.park.ground)
  private duskSkylight=new T.Color(0x7387b6)
  private night=false
  private dusk=0
  private observer:ResizeObserver
  private fx=new Effects()
  private ghosts=new DashGhosts(lowPower?12:30)
  private ball=new T.Group()
  private ballModel=football()
  private ballSkin=this.ballModel.group
  private shadow: T.Mesh
  private primary=playerMarker('P1','#ffd92e')
  private secondary=playerMarker('P2','#ff8fc0')
  private receiving=playerMarker('⇢','#8ff0dd')
  private markerOverlay=document.createElement('div')
  private markerProjection=new T.Vector3()
  private secondPlayer:number|null=null
  private loader=new GLTFLoader()
  private cachedModels=new Map<string,Promise<T.Group>>()
  private lastTick=-1
  private lastEvent=0
  private alive=true
  private size=new T.Vector2()

  constructor(container:HTMLElement,private audio:GameAudio) {
    this.world.add(this.weather.group)
    this.renderer=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'})
    // Asking for the logs makes the browser wait for the graphics card after every shader.
    this.renderer.debug.checkShaderErrors=import.meta.env.DEV
    this.sharpness=Math.min(8,this.renderer.capabilities.getMaxAnisotropy())
    this.renderer.shadowMap.enabled=true
    this.renderer.shadowMap.type=T.PCFSoftShadowMap
    this.renderer.outputColorSpace=T.SRGBColorSpace
    this.renderer.toneMapping=T.ACESFilmicToneMapping
    this.renderer.toneMappingExposure=1.18
    this.renderer.domElement.className='game-canvas'
    this.renderer.domElement.setAttribute('aria-label','myKicks 3D pitch')
    this.markerOverlay.className='player-marker-overlay'
    this.markerOverlay.setAttribute('aria-hidden','true')
    this.markerOverlay.append(this.primary.edge,this.secondary.edge)
    container.append(this.renderer.domElement,this.markerOverlay)
    this.world.background=new T.Color(palette.park.haze)
    this.world.fog=new T.Fog(palette.park.haze,34,118)
    this.sun.position.set(-16,27,12)
    this.sun.castShadow=true
    this.sun.shadow.mapSize.setScalar(lowPower?1024:2048)
    Object.assign(this.sun.shadow.camera,{left:-20,right:20,top:18,bottom:-18,near:.1,far:80})
    this.sun.shadow.bias=-.0005
    this.sun.shadow.normalBias=.03
    this.fill.position.set(15,18,-7)
    this.ball.add(this.ballSkin)
    this.ball.scale.setScalar(.60)
    this.shadow=new T.Mesh(new T.CircleGeometry(.47,18),new T.MeshBasicMaterial({color:0x18362d,transparent:true,opacity:.48,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1}))
    this.shadow.rotation.x=-Math.PI/2
    this.world.add(this.sky,this.pitch,this.players,this.board.group,this.ball,this.shadow,this.primary.group,this.secondary.group,this.receiving.group,this.ambient,this.sun,this.sun.target,this.fill,this.fx.group,this.ghosts.group)
    for (const light of this.floodlights) this.world.add(light,light.target)
    this.warmer=new ShaderWarmer(this.renderer,this.world,this.camera.lens)
    const resize=()=>{
      const width=container.clientWidth,height=container.clientHeight
      if (!width || !height) return
      this.size.set(width,height)
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.75))
      this.renderer.setSize(width,height,false)
      this.camera.resize(width,height)
    }
    this.observer=new ResizeObserver(resize)
    this.observer.observe(container)
    resize()
    const ballUrl=assetUrl('ball')
    if (ballUrl) void this.model(ballUrl).then(group=>{
      if (!this.alive) return
      this.ballSkin.visible=false
      this.ball.add(clone(group))
    }).catch(()=>{})
  }

  setCamera(mode:CameraMode) { this.camera.setMode(mode) }
  setNight(night:boolean) { this.night=night }
  setStyle(style:string) {
    setClubCosmetic(style)
    this.ballModel.material.color.setHex(style==='sunset-ball'?0xffa862:0xffffff)
    this.fx.setTrailStyle(style)
  }
  setWeather(mode:WeatherMode) { this.weather.mode=mode }
  setFormationBoard(mode:FormationMode) { this.board.mode=mode }
  setPhotoFrame(frame:BallCamera['frame']) { Object.assign(this.camera.frame,frame) }
  setSecondPlayer(id:number|null) { this.secondPlayer=id }
  setVenue(venue:Venue) {
    if (this.venue===venue) return
    this.venue=venue
    const style=palette[venue]
    this.sky.material.uniforms.zenithDay.value.set(style.sky)
    this.sky.material.uniforms.hazeDay.value.set(style.haze)
    this.daylight.set(style.sun)
    this.skylight.set(style.skyLight)
    this.bounce.set(style.ground)
  }

  private model(url:string) {
    const pending=this.cachedModels.get(url)??this.loader.loadAsync(url).then(gltf=>gltf.scene)
    this.cachedModels.set(url,pending)
    return pending
  }

  /** Turf and goals alone, so that there is something to look at at once. */
  private *layPitch(f:Pitch):Generator<Step> {
    this.rising=[]
    yield* this.ballModel.paint
    disposeTree(this.pitch)
    this.pitch.clear()
    this.floodlights.forEach((light,i)=>{
      const x=f.length*(i%2?.37:-.42), z=(f.width/2+3.98)*(i<2?-1:1)
      light.position.set(x,6.57,z)
      light.target.position.set(x*.75,0,z*.24)
    })
    this.scenery=undefined
    const maps=paintTurf(f,this.venue)
    maps.color.anisotropy=this.sharpness
    const surface=turfGround(maps,this.venue)
    this.pitch.add(surface)
    yield
    this.grass=undefined
    const ground=assetUrl('ground')
    if (ground) {
      new T.TextureLoader().load(ground,texture=>{
        if (!this.alive || surface.parent!==this.pitch) {
          texture.dispose()
          return
        }
        texture.colorSpace=T.SRGBColorSpace
        surface.material.map?.dispose()
        surface.material.map=texture
      },undefined,()=>{})
    } else if (this.venue!=='street') {
      this.grass=grassField(maps,lowPower?9000:30000)
      this.pitch.add(this.grass)
    }
    this.goals=[-1,1].map(side=>new Goal(f,side))
    for (const goal of this.goals) this.pitch.add(goal.group)
  }

  /** Halves the grass, then lowers the resolution, when a device cannot hold a steady rate. */
  private adapt(dt:number) {
    if (document.hidden || dt>.09) return
    this.slowTime=T.MathUtils.lerp(this.slowTime,dt,.03)
    if (++this.frames<150 || this.slowTime<.0245) return
    this.frames=0
    const blades=this.grass?.geometry
    if (blades && blades.instanceCount>5000) blades.instanceCount=Math.round(blades.instanceCount/2)
    else if (this.renderer.getPixelRatio()>.85) {
      this.renderer.setPixelRatio(Math.max(.8,this.renderer.getPixelRatio()*.8))
      this.renderer.setSize(this.size.x,this.size.y,false)
    }
  }

  /** The lobby shows the home side as a team photo, with the visitors in formation behind. */
  private lineup(match:Match) {
    if (this.stage?.format!==match.format) this.stage=structuredClone(match)
    const stage=this.stage!,count=formats[match.format].count
    for (const p of stage.players) {
      if (p.team!==0) continue
      const slot=lineupSlot(p.id,count)
      Object.assign(p,{x:slot.x,z:2+slot.z,facing:Math.PI/2,vx:0,vz:0,move:'run',animation:0})
    }
    // Tí keeps the ball under one foot.
    const keep=lineupSlot(2,count)
    Object.assign(stage.ball,{x:keep.x+.10,y:.33,z:2+keep.z+.44,owner:0,vx:0,vy:0,vz:0})
    return stage
  }

  private key(format:Match['format']) { return `${format} ${this.venue}` }
  /** False until the players of this match are on the pitch; play should wait for them. */
  ready(match:Match) { return this.peopled===this.key(match.format) }
  /** True once everything around the pitch is there too. */
  finished(match:Match) { return this.complete===this.key(match.format) }

  /**
   * Building takes seconds on a slow machine, so it goes piece by piece between frames and the menu stays alive.
   * Shaders compile in the background meanwhile; drawing any sooner would make the browser wait for each in turn.
   */
  private build(match:Match,playing:boolean) {
    const key=this.key(match.format)
    if (this.building?.key!==key) this.building={key,steps:this.assemble(match,key)}
    const stop=performance.now()+(playing && this.peopled===key?4:12)
    while (performance.now()<stop) {
      const {done,value}=this.building.steps.next()
      if (value==='wait') return
      if (!done) continue
      this.building=undefined
      return
    }
  }

  /** From the outside in: pitch and sky, the place around them, both teams, and then everybody who came to watch. */
  private *assemble(match:Match,key:string):Generator<Step> {
    this.open=this.peopled=this.complete=''
    const f=formats[match.format],newTeams=this.format!==match.format
    if (newTeams) this.clearTeams()
    // Ordered first, because they take longest to arrive and the match waits for them.
    const bodies=newTeams?match.players.map(player=>orderBodies(player,player.id%f.count+1)):[]
    if (newTeams && f.count>=5) bodies.push(orderBodies(this.official,0,true))
    if (newTeams) this.board.rebuild(match)
    yield* this.warmed(this.layPitch(f))
    this.open=key
    performance.mark('pitch')
    this.reset()
    this.renderer.domElement.classList.add('drawn')
    yield
    const site=this.part()
    const scenery=yield* this.warmed(buildScenery(site,f,this.venue,!lowPower))
    this.scenery=scenery
    this.reveal(site)
    performance.mark('place')
    yield
    if (newTeams) {
      this.players.visible=false
      yield* this.warmed(this.fieldTeams(match,bodies))
      this.format=match.format
      this.reveal(this.players)
    }
    this.board.show()
    this.peopled=key
    performance.mark('players')
    yield
    for (const arrive of [scenery.spectators,scenery.traffic]) {
      const part=this.part()
      yield* this.warmed(arrive.call(scenery,part))
      this.reveal(part)
      yield
    }
    this.complete=key
    performance.mark('crowd')
  }

  /** Runs the steps while the browser compiles the shaders they bring, and ends when those can be used without a pause. */
  private *warmed<R>(steps:Generator<Step,R>):Generator<Step,R> {
    this.warmer.start()
    for (;;) {
      const {done,value}=steps.next()
      if (done) {
        yield* this.warmer.finish()
        return value as R
      }
      if (value!=='wait') this.warmer.start()
      yield value as Step
    }
  }
  private part() {
    const part=new T.Group()
    part.visible=false
    this.pitch.add(part)
    return part
  }
  private reveal(part:T.Object3D) {
    part.visible=true
    if (calm) return
    part.scale.y=.02
    this.rising.push({part,age:0})
  }
  private rise(dt:number) {
    for (const item of this.rising) {
      item.age=Math.min(1,item.age+dt/.55)
      item.part.scale.y=Math.max(.02,1-(1-item.age)**3)
    }
    this.rising=this.rising.filter(({age})=>age<1)
  }

  private clearTeams() {
    this.format=undefined
    this.ghosts.dispose()
    for (const rig of [...this.rigs,...(this.referee?[this.referee]:[])]) rig.dispose()
    disposeTree(this.players)
    this.players.clear()
    this.rigs=[]
    this.referee=undefined
  }
  private *fieldTeams(match:Match,bodies:(()=>Generator<Step>)[]):Generator<Step> {
    const {count}=formats[match.format]
    for (const player of match.players) {
      yield* bodies[player.id]()
      const rig=new PlayerRig(player,player.id%count+1)
      this.players.add(rig.root)
      const url=assetUrl(player.team===0?'playerTeal':'playerOrange')
      if (url) void this.model(url).then(group=>{
        if (this.alive && this.rigs[player.id]===rig) rig.setModel(clone(group))
      }).catch(()=>{})
      this.rigs.push(rig)
      yield
    }
    this.ghosts.prepare(this.rigs[0])
    if (count<5) return
    yield* bodies[match.players.length]()
    this.referee=new PlayerRig(this.official,0,true)
    this.players.add(this.referee.root)
  }

  reset() {
    this.lastTick=-1
    this.lastEvent=0
    this.camera.reset()
    this.fx.clear()
    this.ghosts.clear()
    this.board.show()
    this.previousPause=0
    this.excitement=0
    this.previousRestart=false
    this.replaying=false
  }

  render(match:Match,playerId:number,dt:number,showcase=false,replayShot?:ReplayCameraShot,still=false) {
    const replay=replayShot!==undefined
    if (!this.size.x) return
    if (!this.finished(match)) this.build(match,!showcase)
    if (this.open!==this.key(match.format)) return
    const peopled=this.ready(match)
    this.rise(dt)
    if (replay!==this.replaying) {
      this.camera.reset()
      this.fx.clear()
      this.ghosts.clear()
      this.replaying=replay
    }
    if (!replay) {
      if (match.tick<this.lastTick) this.reset()
      this.lastTick=match.tick
    }
    if (showcase) match=this.lineup(match)
    if (!this.building) this.adapt(dt)
    // Replays drive figures at the clip's own pace, so a paused clip is a still picture.
    const motion=still?0:replayShot?dt*replayShot.rate:dt
    if (this.scenery) this.scenery.nearSide.visible=replay
    const {ball,event}=match
    if (!replay && match.round!==this.previousRound || !replay && this.previousPause>0 && !match.pause && event?.kind==='goal') this.board.show()
    if (!replay) {
      this.previousRound=match.round
      this.previousPause=match.pause
    }
    const freshEvent=!replay && event && event.id>this.lastEvent
    const contactActor=freshEvent?event.actor:undefined
    const displayBall=freshEvent && event.point?{...ball,...event.point}:ball
    if (freshEvent) {
      this.lastEvent=event.id
      this.fx.impact(event.kind,displayBall)
      this.audio.samples[event.kind]=assetUrl(event.kind)
      this.audio.play(event.kind)
      if (event.kind==='bicycle' || event.kind==='goal' || event.kind==='shot') this.camera.accent()
    }
    if (freshEvent) this.excitement=Math.max(this.excitement,({goal:1.25,bicycle:.95,save:.7,shot:.62} as Record<string,number>)[event.kind]??0)
    if (event?.kind==='goal' && match.pause>0) this.excitement=Math.max(this.excitement,.95)
    this.excitement=Math.max(0,this.excitement-dt*.34)
    const shown=this.flight.apply(match,displayBall,dt,replayShot?.after)
    for (const goal of this.goals) goal.update(shown,motion)
    this.fx.update(displayBall,dt)
    this.ghosts.update(motion)
    if (!this.fx.hitstop || contactActor!==undefined || match.tick<2) {
      this.ball.position.set(shown.x,T.MathUtils.lerp(.20,shown.y,T.MathUtils.smoothstep(shown.y,.33,.75)),shown.z)
      this.ball.rotation.x+=ball.vz*motion*2.6
      this.ball.rotation.z-=ball.vx*motion*2.6
      this.shadow.scale.setScalar(.55+Math.min(1.6,shown.y*.24))
      this.shadow.position.set(shown.x,.034,shown.z)
      if (peopled) for (const p of match.players) this.rigs[p.id].update(p,motion,p.id===contactActor,displayBall,showcase&&p.team===0)
      if (peopled && !showcase && motion>0) for (const p of match.players) this.ghosts.follow(this.rigs[p.id],p.dashing,p.team===0?0x2fc4b4:0xff8a4a)
      updateMarker(this.primary,showcase||replay||!peopled?undefined:match.players[playerId])
      updateMarker(this.secondary,showcase || replay || !peopled || this.secondPlayer===null?undefined:match.players[this.secondPlayer])
      const target=event?.receiver===undefined?undefined:match.players[event.receiver]
      const showReceiver=!showcase&&!replay&&!match.pause&&ball.owner===null&&target?.team===match.players[playerId]?.team&&
        target?.id!==playerId && target?.id!==this.secondPlayer && event && match.tick-event.id<65
      updateMarker(this.receiving,showReceiver?target:undefined)
    }
    this.board.update(match,dt,!replay && !showcase)
    if (replayShot) this.camera.updateReplay(match,replayShot)
    else this.camera.update(match,playerId,dt,this.fx.shake,showcase)
    this.camera.lens.updateMatrixWorld()
    for (const rig of [...this.rigs,...(this.referee?[this.referee]:[])]) rig.setDistance(rig.root.position.distanceTo(this.camera.lens.position))
    updateEdgeMarker(this.primary,this.camera.lens,this.markerProjection)
    updateEdgeMarker(this.secondary,this.camera.lens,this.markerProjection)
    this.dusk=T.MathUtils.lerp(this.dusk,Number(this.night),1-Math.exp(-dt*2.1))
    this.sky.position.copy(this.camera.lens.position)
    ;(this.world.background as T.Color).lerpColors(this.sky.material.uniforms.hazeDay.value,skyNight,this.dusk)
    ;(this.world.fog as T.Fog).color.copy(this.world.background as T.Color)
    const style=palette[this.venue]
    this.sun.color.lerpColors(this.daylight,nightSun,this.dusk)
    this.sun.intensity=T.MathUtils.lerp(style.power*(1-climate.uWet.value*.45-climate.uSnow.value*.25),.36,this.dusk)
    this.ambient.color.lerpColors(this.skylight,this.duskSkylight,this.dusk)
    this.ambient.groundColor.lerpColors(this.bounce,nightGround,this.dusk)
    this.ambient.intensity=T.MathUtils.lerp(1.28,1.35,this.dusk)*(1-climate.uWet.value*.12)
    this.fill.intensity=T.MathUtils.lerp(.24,.71,this.dusk)
    this.floodlights.forEach((light,index)=>{
      const diagonal=index===0 || index===3
      light.intensity=T.MathUtils.lerp(0,diagonal?170:140,this.dusk)
    })
    this.scenery?.setDusk(this.dusk)
    this.scenery?.life?.update(motion,ball.x,ball.z,Math.min(1.25,this.excitement))
    this.audio.update(dt,{venue:this.venue,excitement:this.excitement,dusk:this.dusk,rain:climate.uWet.value,lobby:showcase,replay,
      traffic:motion>0?this.scenery?.life?.traffic(this.camera.focus.x):undefined})
    const settle=(value:number,on:boolean)=>T.MathUtils.damp(value,Number(on),1.4,dt)
    climate.uTime.value+=dt
    climate.uDusk.value=this.dusk
    climate.uSnow.value=settle(climate.uSnow.value,this.weather.mode==='snow')
    climate.uWet.value=settle(climate.uWet.value,this.weather.mode==='rain')
    const view=this.camera.focus
    climate.uCenter.value.set(view.x,view.z-(showcase?2:5))
    const pushers=climate.uPushers.value
    const closest=[...match.players].sort((a,b)=>Math.hypot(a.x-view.x,a.z-view.z)-Math.hypot(b.x-view.x,b.z-view.z))
    pushers[0].set(shown.x,shown.y<.8?.42:.01,shown.z)
    for (let i=1;i<pushers.length;i++) {
      const p=closest[i-1]
      if (p) pushers[i].set(p.x,.40,p.z)
      else pushers[i].set(999,.01,999)
    }
    crowdMood.uTime.value=climate.uTime.value
    crowdMood.uExcite.value=T.MathUtils.damp(crowdMood.uExcite.value,Math.min(1,this.excitement),7,dt)
    // Snap the shadow camera to whole steps so edges do not crawl while it follows play.
    const sx=Math.round(ball.x*4)/4,sz=Math.round((ball.z-3)*4)/4
    this.sun.target.position.set(sx,0,sz)
    this.sun.position.set(sx+style.azimuth,style.height,sz+style.setback)
    this.weather.update(dt,ball.x,ball.z)
    if (match.restart && !this.previousRestart) this.audio.whistle()
    this.previousRestart=Boolean(match.restart)
    if (this.referee) {
      const ref=this.official
      const f=formats[match.format]
      this.referee.root.visible=!showcase
      const x=T.MathUtils.clamp(ball.x-3,-f.length*.43,f.length*.43)
      const z=T.MathUtils.clamp(ball.z-5.8,-f.width*.42,f.width*.42)
      ref.vx=T.MathUtils.clamp((x-ref.x)*2,-5,5)
      ref.vz=T.MathUtils.clamp((z-ref.z)*2,-5,5)
      ref.x+=ref.vx*dt
      ref.z+=ref.vz*dt
      ref.facing=Math.atan2(ball.z-ref.z,ball.x-ref.x)
      this.referee.update(ref,motion,false,ball)
    }
    this.renderer.render(this.world,this.camera.lens)
  }

  /** Where a player's head is on screen, in CSS pixels. */
  screenPoint(id:number) {
    const root=this.rigs[id]?.root
    if (!root) return undefined
    const point=this.markerProjection.copy(root.position)
    point.y=2.25
    point.project(this.camera.lens)
    return {x:(point.x*.5+.5)*this.size.x,y:(.5-point.y*.5)*this.size.y}
  }

  dispose() {
    this.alive=false
    this.observer.disconnect()
    for (const rig of [...this.rigs,...(this.referee?[this.referee]:[])]) rig.dispose()
    this.board.dispose()
    this.ghosts.dispose()
    disposeTree(this.world)
    this.fx.dispose()
    this.weather.dispose()
    this.warmer.dispose()
    this.renderer.dispose()
    this.renderer.domElement.remove()
    this.markerOverlay.remove()
  }
}
