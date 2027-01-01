import * as T from 'three'
import {formats} from '../../../shared/formats'
import {clamp} from '../../../shared/physics'
import type {Match} from '../../../shared/types'
import type {ReplayCameraShot} from './goalReplay'
import type {CameraMode} from './cameraModes'
export class BallCamera {
  readonly lens = new T.PerspectiveCamera(40,1,.1,250)
  mode:CameraMode='steady'
  private readonly centre=new T.Vector2()
  private readonly drift=new T.Vector2()
  private readonly lastBall=new T.Vector2()
  private anchor=new T.Vector3()
  private offset=new T.Vector3()
  private look=new T.Vector3()
  private previousAnchor=new T.Vector3()
  private composition=new T.Vector2()
  private flight=0
  private initialized=false
  private action=0
  private aerial=0
  private time=0

  resize(width:number,height:number) {
    this.lens.aspect=width/Math.max(1,height)
    this.lens.fov=this.lens.aspect<1?44:36
    this.lens.updateProjectionMatrix()
  }

  reset() {
    this.initialized=false
    this.action=0
    this.aerial=0
    this.flight=0
    this.composition.set(0,0)
  }

  accent() {
    this.action=1
  }

  /** Point the lens is looking at, on the ground. */
  readonly focus=new T.Vector3()

  /** The part of the picture the menus leave free, as fractions from the top left. */
  readonly frame={left:0,right:1,top:0,bottom:1}
  /** Slow hero shot of the team photo, framed inside the free part of the picture. */
  private photograph(match:Match,dt:number) {
    this.time+=dt
    const {left,right,top,bottom}=this.frame
    const count=formats[match.format].count
    // A rival looks over the shoulder of a small team; a wide picture has room for them too.
    const guest=count<5 && this.lens.aspect>1?.95:0
    const wide=(count>5?Math.ceil(count/2):count)*1.12+.35+guest
    const tangent=Math.tan(T.MathUtils.degToRad(this.lens.fov/2)),half=tangent*this.lens.aspect
    const distance=Math.max(4.4,wide/(2*half*(right-left)),2.3/(2*tangent*(bottom-top)))
    const shift=(left+right-1)*half*distance-guest/2,drop=(1-top-bottom)*tangent*distance
    const drift=Math.sin(this.time*.22)*.09
    this.focus.set(-shift,1.02-drop,1.6)
    this.lens.position.set(-shift+Math.sin(drift)*distance,1.75-drop*.35,1.6+Math.cos(drift)*distance)
    this.lens.lookAt(this.focus)
    this.initialized=false
  }

  updateReplay(match:Match,shot:ReplayCameraShot) {
    const {ball}=match
    const pitch=formats[match.format]
    const attack=shot.team===0?1:-1
    const portrait=this.lens.aspect<.85
    const goalX=attack*pitch.length*.5
    const approach=T.MathUtils.smoothstep(shot.progress,.15,.90)
    const portraitScale=portrait?1.35:1
    this.initialized=false
    const height=Math.max(.75,ball.y*.72)
    if (shot.angle==='tv') {
      this.lens.position.set(ball.x*.72+attack*2,7.2*portraitScale,Math.max(ball.z+11,pitch.width*.5+3)*portraitScale)
      this.focus.set(ball.x+attack*1.4,.6,ball.z*.7)
    } else if (shot.angle==='goal') {
      this.lens.position.set(goalX+attack*2.75,1.75,T.MathUtils.clamp(-ball.z*.25,-2.4,2.4))
      this.focus.set(T.MathUtils.lerp(goalX-attack*4.5,ball.x,.35),height+.35,ball.z*.6)
    } else if (shot.angle==='ball') {
      const dx=goalX-ball.x,dz=-ball.z,n=Math.max(2.5,Math.hypot(dx,dz)),reach=5.4*portraitScale
      const towardX=Math.abs(dx)<.6?attack:dx/n
      this.lens.position.set(ball.x-towardX*reach,Math.max(1.5,ball.y+1.25),ball.z-dz/n*reach+1.5)
      this.focus.set(ball.x+towardX*2.2,height+.25,ball.z+dz/n*2.2)
    } else if (shot.angle==='free') {
      const {yaw,pitch:tilt,zoom}=shot.orbit
      this.focus.set(ball.x,height+.2,ball.z)
      this.lens.position.set(ball.x+Math.sin(yaw)*Math.cos(tilt)*zoom,Math.max(.4,height+Math.sin(tilt)*zoom),ball.z+Math.cos(yaw)*Math.cos(tilt)*zoom)
    } else {
      const range=9.2*portraitScale
      const sweep=T.MathUtils.lerp(-.52,.69,approach)*attack
      const goalWeight=T.MathUtils.smoothstep(shot.progress,.53,.96)*.32
      const x=T.MathUtils.lerp(ball.x,goalX,goalWeight),z=T.MathUtils.lerp(ball.z,0,goalWeight)
      this.lens.position.set(x+range*sweep,3.25+approach*.9,z+range)
      this.focus.set(x,Math.max(.88,ball.y*.72),z)
    }
    // Aim a little low so the action clears the control panel.
    this.focus.y-=this.lens.position.distanceTo(this.focus)*.075
    this.lens.lookAt(this.focus)
  }

  /** A tripod view: one height, one zoom, no shake. It pans gently and only when play leaves the middle of the picture. */
  private hold(match:Match,dt:number) {
    const {ball}=match,pitch=formats[match.format]
    const wide=this.mode==='wide',portrait=this.lens.aspect<.85
    const tangent=Math.tan(T.MathUtils.degToRad(this.lens.fov/2)),half=tangent*this.lens.aspect
    const distance=wide?Math.min((pitch.length/2+1.5)/half+pitch.width*.36,portrait?36:64):pitch.zoom*(portrait?1.85:1.42)
    // Low enough to keep the park, street or bay behind the far touchline in the picture.
    const rise=wide?.60:.44,back=Math.sqrt(1-rise*rise)
    // Ground reach from the aim point: short toward the lens, long away from it.
    const tilt=Math.asin(rise),lens=T.MathUtils.degToRad(this.lens.fov/2)
    // The far reach is capped: a flat view runs on past the pitch into the scenery.
    const near=distance*(back-rise/Math.tan(tilt+lens)),far=distance*Math.min(1.07,rise/Math.tan(Math.max(.05,tilt-lens))-back)
    const width=(z:number)=>half*(distance-(z-this.centre.y)*back)
    const jumped=!this.initialized || Math.hypot(ball.x-this.lastBall.x,ball.z-this.lastBall.y)>3
    this.lastBall.set(ball.x,ball.z)
    // Quiet zone, hard edge and pitch limit are all given as [behind, ahead] of the aim point.
    const pan=(axis:'x'|'y',at:number,speed:number,quiet:[number,number],edge:[number,number],from:number,to:number)=>{
      const aim=at+clamp(speed*.10,-1.4,1.4)
      const low=Math.min(from,(from+to)/2),high=Math.max(to,(from+to)/2)
      // A kickoff moves the ball in one step. Cutting is calmer than whipping across the pitch.
      if (jumped) {
        this.centre[axis]=clamp(aim,low,high)
        this.drift[axis]=0
      } else {
        const target=clamp(clamp(this.centre[axis],aim-quiet[1],aim+quiet[0]),low,high)
        // Critically damped spring: eases in and out and never overshoots.
        const omega=2/(wide?.8:.55),x=omega*dt,decay=1/(1+x+.48*x*x+.235*x*x*x)
        const change=this.centre[axis]-target,temp=(this.drift[axis]+omega*change)*dt
        this.drift[axis]=(this.drift[axis]-omega*temp)*decay
        this.centre[axis]=target+(change+temp)*decay
      }
      const kept=clamp(this.centre[axis],at-edge[1],at+edge[0])
      if (kept!==this.centre[axis]) {
        this.centre[axis]=kept
        this.drift[axis]=speed
      }
    }
    const endZ=pitch.width/2+1
    pan('y',ball.z,ball.vz,[far*.40,near*.45],[far*.80,near*.84],-endZ+far*.75,endZ-near*.88)
    const edge=width(ball.z)*.86,view=width(this.centre.y),room=pitch.length/2+1.5-view*.92
    pan('x',ball.x,ball.vx,[view*.38,view*.38],[edge,edge],-room,room)
    this.initialized=true
    this.focus.set(this.centre.x,.9,this.centre.y)
    this.lens.position.set(this.centre.x,.9+distance*rise,this.centre.y+distance*back)
    this.lens.lookAt(this.focus)
  }

  setMode(mode:CameraMode) {
    if (mode===this.mode) return
    this.mode=mode
    this.reset()
  }

  update(match:Match,id:number,dt:number,shake:number,showcase=false) {
    if (showcase) return this.photograph(match,dt)
    if (this.mode==='steady' || this.mode==='wide') return this.hold(match,dt)
    const f=formats[match.format]
    const {ball}=match
    const player=match.players[id]
    const portrait=this.lens.aspect<.85
    this.time+=dt
    this.action=Math.max(0,this.action-dt*1.5)
    const kicker=match.players.find(p=>p.move==='bicycle' && Math.hypot(p.x-ball.x,p.z-ball.z)<3)
    const windingUp=!!kicker
    this.aerial=T.MathUtils.damp(this.aerial,windingUp?1:0,windingUp?19:5,dt)
    const ballSpeed=Math.hypot(ball.vx,ball.vz)
    const traveling=ball.owner===null&&!showcase
    const flightTarget=traveling?T.MathUtils.smoothstep(ballSpeed,4,19):0
    this.flight=T.MathUtils.damp(this.flight,flightTarget,traveling?12:5,dt)
    const chase=this.mode==='close'?1:.67+this.action*.33
    const defaultZoom=f.zoom*(portrait?1.2:1.11)
    const normalZoom=T.MathUtils.lerp(defaultZoom,(portrait?11:10.1)+.13*(f.zoom-13),chase)
    const zoom=T.MathUtils.lerp(normalZoom+this.flight*(portrait?1.3:1),portrait?8:6.7,this.aerial)
    // Bound the pull toward a distant teammate so a fast pass stays in frame.
    const owner=ball.owner===null?undefined:match.players[ball.owner]
    const focus=windingUp?kicker:owner??player
    const pull=(windingUp?.45:traveling?.069:.15)*(1-this.flight*.65)
    const lead=T.MathUtils.lerp(.09,.16,this.flight)*(1-this.aerial)
    const xLimit=portrait?1.02:2.3
    const zLimit=portrait?1.42:2.4
    const biasX=clamp(((focus?.x??ball.x)-ball.x)*pull+ball.vx*lead,-xLimit,xLimit)
    const biasZ=clamp(((focus?.z??ball.z)-ball.z)*pull+ball.vz*lead,-zLimit,zLimit)
    this.composition.x=T.MathUtils.damp(this.composition.x,biasX,traveling?13:7,dt)
    this.composition.y=T.MathUtils.damp(this.composition.y,biasZ,traveling?13:7,dt)
    const x=ball.x+this.composition.x
    const z=ball.z+this.composition.y
    const y=T.MathUtils.lerp(1.72,Math.max(1.32,ball.y*.8),Math.max(chase,this.flight*.44))
    const follow=1-Math.exp(-dt*((portrait?14:9)+this.flight*3))
    this.look.set(showcase&&!portrait?x-2.7:x,showcase?1.2:y,z)
    if (showcase) this.offset.set(-zoom*.53,zoom*.40,zoom*.95)
    else {
      const height=T.MathUtils.lerp(.51-.12*chase,.17,this.aerial)
      this.offset.set(this.mode==='close'?-zoom*.1*(1-this.aerial):0,zoom*height,zoom)
    }
    if (!this.initialized) {
      this.anchor.copy(this.look)
      this.lens.position.copy(this.anchor).add(this.offset)
      this.initialized=true
    }
    this.previousAnchor.copy(this.anchor)
    const gap=this.anchor.distanceTo(this.look)
    const minimum=portrait&&gap>1.8?1-1.8/gap:0
    this.anchor.lerp(this.look,Math.max(follow,minimum))
    this.lens.position.add(this.previousAnchor.subVectors(this.anchor,this.previousAnchor))
    this.offset.add(this.anchor)
    this.lens.position.lerp(this.offset,1-Math.exp(-dt*(windingUp?21:8)))
    this.look.copy(this.anchor)
    this.look.x+=Math.sin(this.time*57)*shake*.23
    this.look.y+=Math.cos(this.time*74)*shake*.22
    this.lens.lookAt(this.look)
    this.focus.copy(this.look)
  }
}
