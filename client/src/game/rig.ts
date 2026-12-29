import * as T from 'three'
import {bicycleTicks,contactTick} from '../../../shared/physics'
import type {Ball,PlayerSnapshot} from '../../../shared/types'
import {characterKits,keeperJersey,officialKit} from '../assets/characters/palette'
import {faceTexture} from '../assets/characters/faces'
import {classmate,type Stance} from '../assets/characters/roster'
import type {CharacterLook} from '../assets/characters/character'
import {bone,joints,sole} from '../assets/characters/skeleton'
import {jerseyTexture,paintJersey,type JerseyDesign} from '../assets/characters/jersey'
import {delivered,order,type Order,type Step} from './modeller'
import {contactShadow,matte,softShadow,weave} from './vfx'

export const contactFrame=contactTick
type BicyclePose = {
  frame:number
  lift:number
  torso:number
  roll:number
  twist:number
  leftHip:number
  rightHip:number
  leftKnee:number
  rightKnee:number
  leftArmPitch:number
  rightArmPitch:number
  armSpread:number
}

const bicyclePoses: BicyclePose[] = [
  {frame:0,lift:0,torso:.12,roll:0,twist:0,leftHip:-.16,rightHip:-.26,leftKnee:.42,rightKnee:.48,leftArmPitch:-.24,rightArmPitch:-.16,armSpread:.28},
  {frame:2,lift:-.08,torso:-.12,roll:.09,twist:.16,leftHip:-.65,rightHip:-.17,leftKnee:.86,rightKnee:.53,leftArmPitch:-.72,rightArmPitch:.21,armSpread:.48},
  {frame:4,lift:.34,torso:-.86,roll:.13,twist:.12,leftHip:-1.31,rightHip:.38,leftKnee:.52,rightKnee:1.28,leftArmPitch:-.53,rightArmPitch:.32,armSpread:.89},
  {frame:6,lift:.71,torso:-1.48,roll:.07,twist:.07,leftHip:-.69,rightHip:-.43,leftKnee:1.03,rightKnee:.93,leftArmPitch:-.40,rightArmPitch:.47,armSpread:1.12},
  {frame:contactFrame,lift:.90,torso:-1.87,roll:-.08,twist:-.06,leftHip:.30,rightHip:-.27,leftKnee:1.67,rightKnee:.06,leftArmPitch:-.40,rightArmPitch:.48,armSpread:1.27},
  {frame:9,lift:.93,torso:-1.92,roll:-.10,twist:-.08,leftHip:.38,rightHip:-.30,leftKnee:1.60,rightKnee:.08,leftArmPitch:-.35,rightArmPitch:.52,armSpread:1.26},
  {frame:11,lift:.92,torso:-1.99,roll:-.14,twist:-.16,leftHip:.28,rightHip:-.84,leftKnee:1.17,rightKnee:.54,leftArmPitch:-.04,rightArmPitch:.60,armSpread:1.10},
  {frame:15,lift:.62,torso:-1.56,roll:-.21,twist:-.19,leftHip:-.31,rightHip:-.55,leftKnee:1.03,rightKnee:1.33,leftArmPitch:.26,rightArmPitch:.43,armSpread:.95},
  {frame:18,lift:.23,torso:-.91,roll:-.17,twist:-.125,leftHip:-.13,rightHip:-.81,leftKnee:.64,rightKnee:1.36,leftArmPitch:.20,rightArmPitch:-.37,armSpread:.83},
  {frame:20,lift:-.12,torso:-.39,roll:-.09,twist:-.05,leftHip:-.26,rightHip:-.65,leftKnee:.66,rightKnee:1.18,leftArmPitch:-.29,rightArmPitch:-.65,armSpread:.66},
  {frame:22,lift:-.17,torso:-.21,roll:-.04,twist:-.03,leftHip:-.30,rightHip:-.33,leftKnee:.69,rightKnee:.72,leftArmPitch:-.38,rightArmPitch:-.45,armSpread:.46},
  {frame:bicycleTicks,lift:0,torso:0,roll:0,twist:0,leftHip:0,rightHip:0,leftKnee:0,rightKnee:0,leftArmPitch:0,rightArmPitch:0,armSpread:.13},
]

function bicyclePose(frame:number): BicyclePose {
  const next=bicyclePoses.findIndex(pose=>pose.frame>=frame)
  if (next<1) return next===0?bicyclePoses[0]:bicyclePoses[bicyclePoses.length-1]
  const from=bicyclePoses[next-1], to=bicyclePoses[next]
  const t=to.frame===contactFrame
    ? T.MathUtils.inverseLerp(from.frame,to.frame,frame)**1.65
    : T.MathUtils.smoothstep(frame,from.frame,to.frame)
  return {
    frame,
    lift:T.MathUtils.lerp(from.lift,to.lift,t),
    torso:T.MathUtils.lerp(from.torso,to.torso,t),
    roll:T.MathUtils.lerp(from.roll,to.roll,t),
    twist:T.MathUtils.lerp(from.twist,to.twist,t),
    leftHip:T.MathUtils.lerp(from.leftHip,to.leftHip,t),
    rightHip:T.MathUtils.lerp(from.rightHip,to.rightHip,t),
    leftKnee:T.MathUtils.lerp(from.leftKnee,to.leftKnee,t),
    rightKnee:T.MathUtils.lerp(from.rightKnee,to.rightKnee,t),
    leftArmPitch:T.MathUtils.lerp(from.leftArmPitch,to.leftArmPitch,t),
    rightArmPitch:T.MathUtils.lerp(from.rightArmPitch,to.rightArmPitch,t),
    armSpread:T.MathUtils.lerp(from.armSpread,to.armSpread,t),
  }
}

let clubStyle='classic-kit'
const liveRigs=new Set<PlayerRig>()
export function setClubCosmetic(style:string) {
  clubStyle=style
  for (const rig of liveRigs) rig.applyCosmetic()
}
function kitColors(team:0|1) {
  if (clubStyle==='champion-kit') return [0xf5bd4b,0x6e2947][team]
  if (clubStyle==='neon-boots') return [0x27b8a6,0xff6f3c][team]
  return characterKits[team].jersey
}

/** Bodies by look, so a rematch or a new venue does not model them again. */
const bodies=new Map<string,Order>()
function bodyOf(look:CharacterLook,light:boolean) {
  const key=JSON.stringify([look,light])
  let body=bodies.get(key)
  if (!body) bodies.set(key,body=order({kind:'player',look,light}))
  return body
}
/** Has both bodies of a player modelled in the background. The rig can be made once the generator is done. */
export function orderBodies(player:PlayerSnapshot,number:number,referee=false) {
  const look=lookOf(player,number,referee),both=[true,false].map(light=>bodyOf(look,light))
  return function*():Generator<Step> { for (const body of both) yield* delivered(body) }
}
function lookOf(player:PlayerSnapshot,number:number,referee:boolean) {
  return referee
    ?{skin:0xdba070,hair:0x3a2b33,iris:0x4a2f2a,mood:'smile' as const,brow:'soft' as const,style:'fade' as const,shorts:officialKit.ink,trim:0xf5eddb,sock:{color:officialKit.ink,band:0xf5eddb,rise:.29},seed:player.id,height:1.10,build:1.12,jaw:1.04,extras:[],keeper:false,referee}
    :{...classmate(player.team,Math.max(0,number-1)),seed:player.id,keeper:player.keeper,referee}
}
const skinMaterial=()=>matte({vertexColors:true})
const targetDirection=new T.Vector3()
const reachTo=new T.Vector3(),bendTo=new T.Vector3(),axisX=new T.Vector3(),axisY=new T.Vector3(),axisZ=new T.Vector3(),basis=new T.Matrix4()

export class PlayerRig {
  readonly root=new T.Group()
  private body=new T.Group()
  private bones:T.Bone[]=[]
  private skeleton:T.Skeleton
  readonly mesh:T.SkinnedMesh
  /** True when an imported model replaces the built-in figure. */
  get modelled() { return Boolean(this.model) }
  private readonly near:T.BufferGeometry
  private readonly far:T.BufferGeometry
  private design:JerseyDesign
  private jersey:T.CanvasTexture
  private boots=matte({vertexColors:true,roughness:.62})
  private contact=contactShadow(1.05)
  private bootTone:number
  private phase=0
  private idlePhase=0
  private runWeight=0
  private reach=0
  private headYaw=0
  private headPitch=0
  private tailAngle=0
  private tailSpeed=0
  private hairSwing=1
  private soleTransform=new T.Matrix4()
  private model?:T.Object3D
  private facingReady=false
  private readonly keeper:boolean
  /** Set for outfield players, whose shirts follow the club cosmetic. */
  private readonly team?:0|1
  private readonly mood:number
  private readonly stance:Stance

  constructor(player:PlayerSnapshot,number=player.id+1,referee=false) {
    const kit=characterKits[player.team]
    this.keeper=player.keeper&&!referee
    this.mood=player.id%3
    this.phase=player.id*2.4
    this.idlePhase=player.id*1.8
    const friend=classmate(player.team,Math.max(0,number-1))
    this.bootTone=referee?officialKit.ink:friend.shoe
    this.team=referee||player.keeper?undefined:player.team
    this.design=referee
      ?{base:officialKit.jersey,trim:officialKit.ink,dark:officialKit.ink,pattern:'referee'}
      :player.keeper
        ?{base:keeperJersey,trim:friend.accent??0x2f3038,dark:0x2f3038,number,pattern:'keeper',badge:friend.crest??player.team}
        :{base:kit.jersey,trim:kit.trim,dark:kit.shorts,number,front:friend.extras.includes('number'),pattern:friend.tee,badge:friend.tee==='vest'?undefined:player.team}
    this.jersey=jerseyTexture(this.design)
    const look=lookOf(player,number,referee)
    this.near=bodyOf(look,false).geometry!
    this.far=bodyOf(look,true).geometry!
    const {skin,hair,iris,mood,brow}=look
    const face=matte({vertexColors:true,map:faceTexture({skin,hair,iris,mood,brow,lashes:!referee&&Boolean(friend.lashes),freckles:!referee&&friend.extras.includes('freckles'),plaster:!referee&&friend.extras.includes('plaster'),scratch:!referee&&friend.extras.includes('whiskers')})},0)
    this.stance=friend.stance
    this.hairSwing=friend.style==='waves'?.8:.42
    this.buildSkeleton()
    this.skeleton=new T.Skeleton(this.bones)
    const cloth=matte({vertexColors:true,map:this.jersey,bumpMap:weave(),bumpScale:.18})
    this.mesh=new T.SkinnedMesh(this.near,[skinMaterial(),cloth,this.boots,face])
    this.mesh.boundingSphere=new T.Sphere(new T.Vector3(0,1.1,0),1.9)
    this.body.add(this.mesh)
    this.mesh.castShadow=true
    this.mesh.customDepthMaterial=softShadow()
    this.mesh.renderOrder=2
    this.mesh.receiveShadow=true
    this.body.add(this.bones[bone.hips])
    this.root.add(this.body,this.contact)
    this.root.updateMatrixWorld(true)
    this.skeleton.calculateInverses()
    this.mesh.bind(this.skeleton,new T.Matrix4())
    // Height comes after binding, otherwise the bind pose would cancel it out.
    this.root.scale.setScalar(look.height)
    liveRigs.add(this)
    this.applyCosmetic()
  }

  /** Full detail close to the camera, light hair further out. The gap between the two limits stops flicker. */
  setDistance(metres:number) {
    if (metres<8) this.mesh.geometry=this.near
    else if (metres>9.5) this.mesh.geometry=this.far
  }

  private buildSkeleton() {
    const add=(id:number,parent:number|undefined,x:number,y:number,z=0)=>{
      const joint=new T.Bone()
      joint.position.set(x,y,z)
      this.bones[id]=joint
      if (parent!==undefined) this.bones[parent].add(joint)
    }
    add(bone.hips,undefined,0,joints.hips)
    add(bone.chest,bone.hips,0,joints.chest)
    add(bone.head,bone.chest,0,joints.neck)
    add(bone.tail,bone.head,0,joints.tailY,joints.tailZ)
    for (const [side,leg,shin,foot,arm,fore] of [
      [-1,bone.legL,bone.shinL,bone.footL,bone.armL,bone.foreL],
      [1,bone.legR,bone.shinR,bone.footR,bone.armR,bone.foreR],
    ]) {
      add(leg,bone.hips,side*joints.legX,joints.legY)
      add(shin,leg,0,joints.knee)
      add(foot,shin,0,joints.ankle)
      add(arm,bone.chest,side*joints.armX,joints.armY)
      add(fore,arm,0,joints.elbow)
    }
  }

  applyCosmetic() {
    if (this.team!==undefined) {
      const base=kitColors(this.team)
      if (base!==this.design.base) {
        this.design.base=base
        paintJersey(this.jersey,this.design)
      }
    }
    if (this.design.pattern!=='referee') this.boots.color.setHex(clubStyle==='neon-boots'?0x9cff45:this.bootTone)
    else this.boots.color.setHex(this.bootTone)
  }

  dispose() {
    liveRigs.delete(this)
    this.skeleton.dispose()
  }

  setModel(model:T.Object3D) {
    this.model=model
    this.body.add(model)
    this.mesh.visible=false
  }

  /** Puts a hand at a point in chest space. `pole` is where the elbow points, `roll` turns the palm. */
  private hold(side:-1|1,x:number,y:number,z:number,pole:readonly [number,number,number],roll=0) {
    const upper=-joints.elbow,lower=-joints.wrist
    const arm=this.bones[side<0?bone.armL:bone.armR],elbow=this.bones[side<0?bone.foreL:bone.foreR]
    reachTo.set(x-side*joints.armX,y-joints.armY,z)
    const length=T.MathUtils.clamp(reachTo.length(),.06,(upper+lower)*.995)
    reachTo.normalize()
    bendTo.set(...pole).addScaledVector(reachTo,-reachTo.dot(bendTo)).normalize()
    const cosine=(upper*upper+length*length-lower*lower)/(2*upper*length),sine=Math.sqrt(Math.max(0,1-cosine*cosine))
    // Upper arm runs along local -Y, and the forearm folds toward local +Z.
    axisY.copy(reachTo).multiplyScalar(-cosine).addScaledVector(bendTo,-sine)
    axisZ.copy(reachTo).multiplyScalar(sine).addScaledVector(bendTo,-cosine)
    axisX.crossVectors(axisY,axisZ)
    arm.setRotationFromMatrix(basis.makeBasis(axisX,axisY,axisZ))
    const inner=(upper*upper+lower*lower-length*length)/(2*upper*lower)
    elbow.rotation.set(-(Math.PI-Math.acos(T.MathUtils.clamp(inner,-1,1))),roll,0)
  }

  /** The patch on the ground shrinks as the feet leave it. */
  private settleContact(height:number) {
    const size=1.05*(1-.45*Math.min(1,height))
    this.contact.scale.set(size,1,size*.86)
  }

  /** Lowest point of a boot in body space, before the pelvis lift. */
  private groundHeight(leg:number,shin:number,foot:number) {
    const joints=[this.bones[bone.hips],this.bones[leg],this.bones[shin],this.bones[foot]]
    this.soleTransform.identity()
    for (const joint of joints) {
      joint.updateMatrix()
      this.soleTransform.multiply(joint.matrix)
    }
    const m=this.soleTransform.elements
    const base=m[13]+sole.y*m[5]
    return Math.min(base+sole.heel*m[9],base+sole.toe*m[9])
  }
  private lowestSole() {
    return Math.min(this.groundHeight(bone.legL,bone.shinL,bone.footL),this.groundHeight(bone.legR,bone.shinR,bone.footR))
  }

  private lookAt(p:PlayerSnapshot,ball:Ball|undefined,dt:number,weight:number) {
    let yaw=0,pitch=0
    if (ball && weight>0) {
      targetDirection.set(ball.x-p.x,ball.y-1.7,ball.z-p.z)
      const flat=Math.hypot(targetDirection.x,targetDirection.z)
      if (flat>.25) {
        const wanted=Math.atan2(targetDirection.x,targetDirection.z)-this.root.rotation.y
        yaw=T.MathUtils.clamp(Math.atan2(Math.sin(wanted),Math.cos(wanted)),-1.05,1.05)
        pitch=T.MathUtils.clamp(-Math.atan2(targetDirection.y,flat),-.75,.42)
      }
    }
    this.headYaw=T.MathUtils.damp(this.headYaw,yaw*weight,9,dt)
    this.headPitch=T.MathUtils.damp(this.headPitch,pitch*weight,9,dt)
    this.bones[bone.head].rotation.set(this.headPitch-this.bones[bone.hips].rotation.x*weight*.6,this.headYaw,0,'YXZ')
  }

  /** Spring for hair that trails behind the head. */
  private swingTail(speed:number,lift:number,dt:number) {
    const h=Math.min(dt,.04)
    const target=(speed*.085+lift)*this.hairSwing
    this.tailSpeed+=((target-this.tailAngle)*120-this.tailSpeed*11)*h
    this.tailAngle=T.MathUtils.clamp(this.tailAngle+this.tailSpeed*h,-.7,1.6)
    this.bones[bone.tail].rotation.set(this.tailAngle,0,Math.sin(this.phase)*.22*this.runWeight)
  }

  update(p:PlayerSnapshot,dt:number,holdContact=false,ball?:Ball,lineup=false) {
    const speed=Math.hypot(p.vx,p.vz)
    this.phase=(this.phase+dt*speed*2.16)%(Math.PI*2)
    this.idlePhase=(this.idlePhase+dt*2.35)%(Math.PI*2)
    const running=T.MathUtils.smoothstep(speed,.18,7)
    this.runWeight+=(running-this.runWeight)*(1-Math.exp(-dt*12))
    this.root.position.set(p.x,0,p.z)
    const target=Math.PI/2-p.facing
    const delta=Math.atan2(Math.sin(target-this.root.rotation.y),Math.cos(target-this.root.rotation.y))
    this.root.rotation.y=this.facingReady&&!holdContact?this.root.rotation.y+delta*(1-Math.exp(-dt*19)):target
    this.facingReady=true
    const j=this.bones,hips=j[bone.hips],chest=j[bone.chest]
    const left=j[bone.legL],leftShin=j[bone.shinL],leftFoot=j[bone.footL],leftArm=j[bone.armL],leftElbow=j[bone.foreL]
    const right=j[bone.legR],rightShin=j[bone.shinR],rightFoot=j[bone.footR],rightArm=j[bone.armR],rightElbow=j[bone.foreR]
    if (p.move==='bicycle') {
      const pose=bicyclePose(holdContact?contactFrame:bicycleTicks-p.animation)
      hips.rotation.set(pose.torso,pose.twist,pose.roll)
      const airborne=T.MathUtils.smoothstep(pose.frame,2,6)*(1-T.MathUtils.smoothstep(pose.frame,17,22))
      chest.rotation.set(.16*airborne,-pose.twist*.5,0)
      leftFoot.rotation.x=.34*airborne
      rightFoot.rotation.x=.52*airborne
      this.lookAt(p,undefined,dt,0)
      j[bone.head].rotation.x=-.42*airborne
      this.swingTail(1,airborne*1.1,dt)
      left.rotation.x=pose.leftHip
      right.rotation.x=pose.rightHip
      leftShin.rotation.x=pose.leftKnee
      rightShin.rotation.x=pose.rightKnee
      leftArm.rotation.set(pose.leftArmPitch,0,-pose.armSpread)
      rightArm.rotation.set(pose.rightArmPitch,0,pose.armSpread)
      leftElbow.rotation.x=-.47
      rightElbow.rotation.x=-.32
      const planting=1-T.MathUtils.smoothstep(pose.frame,0,3)
      const landing=T.MathUtils.smoothstep(pose.frame,18,22)
      const grounded=Math.max(planting,landing)
      // Short and tall students must all meet the ball at the same height.
      const rise=pose.lift+airborne*((1/this.root.scale.y-1)*2+.17)
      this.body.position.y=rise
      if (!this.model && grounded>0) this.body.position.y=T.MathUtils.lerp(rise,.015-this.lowestSole(),grounded)
      this.settleContact(airborne)
      if (this.model) this.model.rotation.x=pose.torso
      return
    }
    const gait=this.runWeight, idle=1-gait
    const stride=Math.sin(this.phase), recovery=Math.cos(this.phase)
    const breathing=Math.sin(this.idlePhase)
    let air=Math.max(0,Math.abs(recovery)-.80)*gait*.21
    let pitch=gait*(.13+.09*T.MathUtils.smoothstep(speed,6.6,10))+idle*.025
    let yaw=stride*gait*.067
    let bank=T.MathUtils.clamp(delta*.24,-.15,.15)*gait+breathing*idle*.023
    const swing=stride*gait*.86
    const softKnee=.19+breathing*.021
    let leftHip=swing-idle*softKnee*.50
    let rightHip=-swing-idle*softKnee*.55
    let leftKnee=Math.max(0,-recovery)*gait*1.18+idle*softKnee
    let rightKnee=Math.max(0,recovery)*gait*1.18+idle*softKnee
    let leftShoulder=-swing*.78+breathing*idle*.042
    let rightShoulder=swing*.78-.06-breathing*idle*.038
    let armSpread=.17
    let stance=.035,elbowTurn=0
    let leftForearm=-.34-gait*.45+swing*.17
    let rightForearm=-.40-gait*.45-swing*.17
    if (p.move==='kick') {
      // The server releases the ball on frame zero. Pose contact immediately,
      // extend through the strike, then fold the kicking leg back under the body.
      const frame=holdContact?0:16-p.animation
      const extend=T.MathUtils.smoothstep(frame,0,5)
      const recoil=T.MathUtils.smoothstep(frame,5,10)
      const recover=T.MathUtils.smoothstep(frame,10,16)
      const mix=(runningPose:number,kickPose:number)=>T.MathUtils.lerp(kickPose,runningPose,recover)
      pitch=mix(pitch,-.14+.17*recoil)
      yaw=mix(yaw,-.19+.28*extend)
      bank=mix(bank,.15)
      leftHip=mix(leftHip,-.16)
      leftKnee=mix(leftKnee,.32)
      rightHip=mix(rightHip,-.56-.52*extend+.72*recoil)
      rightKnee=mix(rightKnee,.18-.10*extend+.76*recoil)
      leftShoulder=mix(leftShoulder,-.54-.22*extend)
      rightShoulder=mix(rightShoulder,.44-.30*recoil)
      armSpread=mix(armSpread,.45)
      leftForearm=mix(leftForearm,-.71)
      rightForearm=mix(rightForearm,-.53)
      air*=recover
    } else if (p.move==='throw') {
      const release=T.MathUtils.smoothstep(16-p.animation,0,16)
      pitch=.20*(1-release)
      leftShoulder=T.MathUtils.lerp(-2.78,leftShoulder,release)
      rightShoulder=T.MathUtils.lerp(-2.78,rightShoulder,release)
      armSpread=.18
      air=0
    } else if (p.move==='celebrate') {
      const beat=Math.sin(this.idlePhase*3)
      if (this.mood===0) {
        // Star jump with both arms up.
        air=Math.abs(beat)*.40
        leftShoulder=rightShoulder=-2.75
        armSpread=.42
        leftForearm=rightForearm=-.18
        leftKnee=rightKnee=.25+Math.abs(beat)*.55
        leftHip=rightHip=-.10-Math.abs(beat)*.25
      } else if (this.mood===1) {
        // Aeroplane run.
        armSpread=1.42
        leftShoulder=rightShoulder=-.12
        leftForearm=rightForearm=-.08
        bank=beat*.26
        pitch=.16
      } else {
        // Fist pump.
        air=Math.max(0,beat)*.22
        rightShoulder=-2.35+beat*.35
        rightForearm=-1.15-beat*.55
        leftShoulder=.18
        leftForearm=-1.35
        armSpread=.24
        rightHip=-.55-Math.max(0,beat)*.55
        rightKnee=.75+Math.max(0,beat)*.75
        pitch=-.06
      }
    } else if (lineup) {
      // Everyone puts the weight on one leg. Arms are placed below, by where the hands go.
      const lean=this.mood%2?1:-1
      bank=.035*lean
      leftHip=lean>0?-.02:-.10;rightHip=lean>0?-.10:-.02
      leftKnee=lean>0?.03:.20;rightKnee=lean>0?.20:.03
      stance=.10
      pitch=-.02
      if (this.stance==='ready') {
        stance=.24;pitch=.10;bank=0
        leftHip=-.38;rightHip=-.30;leftKnee=.56;rightKnee=.46
      } else if (this.stance==='ball') {
        // One foot resting on the ball.
        bank=0
        leftHip=0;leftKnee=.03
        rightHip=-.86;rightKnee=1.10
      }
    } else if (this.keeper) {
      const threat=ball && ball.owner===null && Math.hypot(ball.vx,ball.vz)>6 && Math.hypot(ball.x-p.x,ball.z-p.z)<7
      this.reach=T.MathUtils.damp(this.reach,threat?1:0,threat?16:5,dt)
      const ready=idle*.8+.2
      const height=ball?T.MathUtils.clamp((ball.y-.4)/1.6,0,1):0
      pitch+=ready*(.22+.10*this.reach*(1-height))
      leftHip-=ready*.52;rightHip-=ready*.52
      leftKnee+=ready*.78;rightKnee+=ready*.78
      const guard=T.MathUtils.lerp(-.62,T.MathUtils.lerp(-.95,-2.65,height),this.reach)
      leftShoulder=T.MathUtils.lerp(leftShoulder,guard,ready)
      rightShoulder=T.MathUtils.lerp(rightShoulder,guard,ready)
      armSpread=.34+.24*this.reach
      leftForearm=T.MathUtils.lerp(leftForearm,-.72*(1-this.reach*.8),ready)
      rightForearm=T.MathUtils.lerp(rightForearm,-.72*(1-this.reach*.8),ready)
      stance=ready*.17
    }
    left.rotation.set(leftHip,0,-stance)
    right.rotation.set(rightHip,0,stance)
    leftShin.rotation.x=leftKnee
    rightShin.rotation.x=rightKnee
    leftArm.rotation.set(leftShoulder,0,-armSpread)
    rightArm.rotation.set(rightShoulder,0,armSpread)
    leftElbow.rotation.set(leftForearm,0,elbowTurn)
    rightElbow.rotation.set(rightForearm,0,-elbowTurn)
    if (lineup) {
      left.rotation.y=-.30
      right.rotation.y=.30
      const b=breathing*.006
      const both=(x:number,y:number,z:number,pole:readonly [number,number,number],roll=0)=>{ this.hold(-1,-x,y,z,[-pole[0],pole[1],pole[2]],-roll);this.hold(1,x,y,z,pole,roll) }
      if (this.stance==='crossed') {
        this.hold(-1,.015,.040+b,.268,[-1,-.42,.10],-.5)
        this.hold(1,-.020,.070+b,.205,[1,-.42,.10],.5)
      } else if (this.stance==='guard') {
        this.hold(-1,.018,.082+b,.268,[-1,-.42,.08],-.5)
        this.hold(1,-.034,.102+b,.204,[1,-.42,.08],.5)
      } else if (this.stance==='hips') both(.255,-.060+b,.098,[1,0,-.3],.8)
      else if (this.stance==='ball') {
        this.hold(-1,-.315,.215+b,.215,[-1,-1,.1])
        this.hold(1,.255,-.065+b,.060,[1,-.4,-.95],.6)
      } else if (this.stance==='cuff') {
        this.hold(-1,-.005,.072+b,.245,[-1,-.38,.05],.3)
        this.hold(1,.170,.230+b,.245,[1,-1,0],-.3)
      } else if (this.stance==='wave') {
        this.hold(1,.500+Math.sin(this.idlePhase*2)*.035,.600,.190,[1,-.3,-.1],0)
        this.hold(-1,-.415,-.085+b,.110,[-1,-.45,-.6],0)
      } else if (this.stance==='thumb') {
        this.hold(1,.335,.195+b,.165,[.55,-1,.05],-.40)
        this.hold(-1,-.270,-.155+b,.050,[-.5,0,-1])
      } else if (this.stance==='ready') both(.430,-.090+b,.150,[1,-.4,-.9],0)
      else {
        this.hold(1,.345,.270+b,.170,[1,-.8,0],-.5)
        this.hold(-1,-.290,-.135+b,.060,[-1,0,-.6])
      }
    }
    hips.rotation.set(pitch,yaw,bank)
    // Shoulders counter the hips, and the ribs breathe while standing.
    chest.rotation.set(gait*.06+breathing*idle*.022,-yaw*2.3,-bank*.55)
    const level=(hip:number,knee:number)=>T.MathUtils.clamp(-(pitch+hip+knee)*.82,-.75,.62)
    leftFoot.rotation.x=level(leftHip,leftKnee)
    rightFoot.rotation.x=p.move==='kick'?T.MathUtils.lerp(.55,level(rightHip,rightKnee),T.MathUtils.smoothstep(16-p.animation,6,16)):level(rightHip,rightKnee)
    this.lookAt(p,ball,dt,lineup||p.move==='celebrate'?0:.9)
    if (lineup && this.stance==='guard') this.bones[bone.head].rotation.y-=.055
    this.swingTail(speed,air*1.5,dt)
    this.body.position.y=this.model?air:.015+air-this.lowestSole()
    this.settleContact(air*1.6)
    if (this.model) this.model.rotation.x=pitch
  }
}
