import * as T from 'three'
import type {Pitch} from '../../../shared/formats'
import type {Venue} from '../../../shared/types'
import {folk,type Folk,type FolkId} from '../assets/characters/people'
import {riderOf,vehicle,vehicleHalf,type VehicleId} from '../assets/venues/vehicles'
import {delivered,order,type Step} from './modeller'
import {climate} from './nature'
import {seeded} from './sculpt'
import {contactShadows,matte,rimToon} from './vfx'

/** Passers-by, dealt out in turn. */
const passers:FolkId[]=['dad','mum','boy','cyclist','girl','grandpa','mum','dad','grandma']

const crowdSize=24

/**
 * Walkers move through small uniform arrays, not instanced buffers: rewriting a buffer
 * that the shadow pass has just read stalls the GPU and doubled the frame time.
 */
function walkerMaterials(person:Folk,places:T.Vector4[],gaits:T.Vector4[]) {
  // As a uniform, so that all walkers share one program.
  const build=new T.Vector4(person.hip,person.across,person.shoulder,person.id==='boy'||person.id==='girl'?1.7:2.5)
  const patch=(material:T.Material,shaded:boolean)=>{
    const base=material.onBeforeCompile
    material.onBeforeCompile=(shader,renderer)=>{
      base.call(material,shader,renderer)
      Object.assign(shader.uniforms,{uTime:climate.uTime,uPlace:{value:places},uGait:{value:gaits},uBuild:{value:build}})
      shader.vertexShader=shader.vertexShader
        .replace('#include <common>',`#include <common>
          attribute vec2 data;
          attribute float iWho;
          attribute vec3 iShirt,iSkin,iHair;
          uniform float uTime;
          uniform vec4 uBuild; // hip height, half shoulder width, shoulder height, reach
          uniform vec4 uPlace[${crowdSize}]; // x, z, facing, height
          uniform vec4 uGait[${crowdSize}]; // step phase, stride, cheer, own seed
          mat2 spin(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }`)
        .replace('#include <begin_vertex>',`
          vec4 spot=uPlace[int(iWho+0.5)],gait=uGait[int(iWho+0.5)];
          float part=abs(data.y),side=sign(data.y);
          bool leg=part==2.0,arm=part==1.0,busy=part==3.0;
          float swing=sin(gait.x)*gait.y*side;
          float legTurn=leg?swing*0.62:0.0;
          float armTurn=arm?-swing*0.50:0.0;
          float beat=sin(uTime*9.0+gait.w*6.283);
          float raise=arm?gait.z*(uBuild.w+0.35*beat)*side:busy?gait.z*(0.25+0.20*beat)*side:0.0;
          vec3 transformed=position;
          if (leg) { transformed.yz-=vec2(uBuild.x,0.0);transformed.yz=spin(legTurn)*transformed.yz+vec2(uBuild.x,0.0); }
          else if (arm||busy) {
            vec3 pivot=vec3(side*uBuild.y,uBuild.z,0.0);
            transformed-=pivot;
            transformed.yz=spin(armTurn)*transformed.yz;
            transformed.xy=spin(raise)*transformed.xy;
            transformed+=pivot;
          }
          transformed.y+=abs(cos(gait.x))*0.035*gait.y+max(0.0,beat)*0.10*gait.z;
          transformed*=spot.w;
          transformed.xz=spin(-spot.z)*transformed.xz+spot.xy;`)
      if (shaded) shader.vertexShader=shader.vertexShader
        .replace('#include <beginnormal_vertex>',`
          vec4 turned=uGait[int(iWho+0.5)];
          float limb=abs(data.y),hand=sign(data.y),stride=sin(turned.x)*turned.y*hand;
          vec3 objectNormal=normal;
          objectNormal.yz=spin(limb==2.0?stride*0.62:limb==1.0?-stride*0.50:0.0)*objectNormal.yz;
          if (limb==1.0) objectNormal.xy=spin(turned.z*uBuild.w*hand)*objectNormal.xy;
          objectNormal.xz=spin(-uPlace[int(iWho+0.5)].z)*objectNormal.xz;`)
        .replace('#include <color_vertex>',`#include <color_vertex>
          vColor.rgb*=data.x<0.5?iSkin:data.x<1.5?iShirt:data.x<2.5?iHair:vec3(1.0);`)
    }
    material.customProgramCacheKey=()=>shaded?'walker':'walker-shadow'
    return material
  }
  return {look:patch(matte({vertexColors:true}),true),shadow:patch(new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking}),false)}
}

interface Walker {x:number;z:number;lane:number;dir:1|-1;speed:number;pace:number;phase:number;turn:number;cheer:number;watch:number;delay:number;seed:number;crossing?:number}
interface Vehicle {root:T.Object3D;x:number;lane:number;dir:1|-1;cruise:number;speed:number;half:number;tilt:number}
interface Layout {
  walks:{z:number;count:number}[]
  /** Middle of each traffic lane. The near one runs toward +X, because traffic keeps right. */
  lanes?:[near:number,far:number]
  cars:VehicleId[]
  cyclists:{z:number;count:number}
  crosswalk?:{x:number;from:number;to:number}
}

export function layoutFor(venue:Venue,f:Pitch):Layout {
  const far=-f.width/2,l=f.length
  if (venue==='street') return {walks:[{z:far-7.0,count:9},{z:far-17.6,count:5}],lanes:[far-11.9,far-14.9],cars:['van','scooter','pickup','crawler','scooter','van'],
    cyclists:{z:far-10.7,count:2},crosswalk:{x:l*.02+1.86,from:far-9.4,to:far-17.5}}
  if (venue==='waterfront') return {walks:[{z:far-9.4,count:8},{z:far-13.2,count:5}],cars:[],cyclists:{z:far-11.6,count:3}}
  return {walks:[{z:far-6.0,count:8},{z:far-19.2,count:3}],lanes:[far-15.7,far-17.5],cars:['van','scooter','crawler','pickup','scooter'],cyclists:{z:far-7.1,count:2}}
}

const paints:(number|undefined)[]=[undefined,0x5fb4b0,undefined,undefined,0xe2574b,0x4f93c4]

/** Everything that passes by: traffic, cyclists, people who stop to watch, birds and falling leaves. */
export class StreetLife {
  readonly group=new T.Group()
  private walkers:Walker[]=[]
  private contact?:T.InstancedMesh
  private patch=new T.Matrix4()
  private places=Array.from({length:crowdSize},()=>new T.Vector4(0,999,0,1))
  private gaits=Array.from({length:crowdSize},()=>new T.Vector4())
  private flock={value:new T.Vector3()}
  private vehicles:Vehicle[]=[]
  private cyclists:{root:T.Object3D;x:number;dir:1|-1;speed:number}[]=[]
  private birds?:T.InstancedMesh
  private random=seeded(77)
  private reach:number
  private clock=6
  private walkSignal=0
  private wasLoud=false

  constructor(private f:Pitch,private venue:Venue,private fine:boolean) {
    this.reach=f.length/2+26
    this.layout=layoutFor(venue,f)
  }

  /** Models everybody and everything, with a pause after each piece. Run it to the end before `update`. */
  *build():Generator<Step> {
    const {layout,random,f,venue,fine}=this
    for (const {z,count} of layout.walks) for (let i=0;i<(fine?count:Math.ceil(count*.6));i++) {
      const dir=random()<.5?-1:1,speed=.95+random()*.65
      this.walkers.push({x:(random()*2-1)*this.reach,z:z+(random()-.5)*1.3,lane:z+(random()-.5)*1.3,dir,speed,pace:speed,phase:random()*6,turn:dir*Math.PI/2,cheer:0,watch:0,delay:-1,seed:random()})
    }
    // Everybody is asked for at once, so that the next is under way while one joins the scene.
    const walkers=this.orderWalkers()
    const rider=(kind:VehicleId,who:number)=>{ const figure=riderOf(kind,who);return figure&&order({kind:'folk',id:figure.id,pose:figure.pose,fine,close:fine}) }
    const drivers=layout.cars.map((kind,i)=>layout.lanes?rider(kind,i>>1):undefined)
    const cyclists=Array.from({length:layout.cyclists.count},(_,i)=>rider('bicycle',i)!)
    yield* this.buildWalkers(walkers,fine)
    if (layout.lanes) {
      const gap=[-this.reach-8,-this.reach*.1]
      for (const [i,kind] of layout.cars.entries()) {
        const figure=drivers[i]&&(yield* delivered(drivers[i]!))
        const dir=i%2?-1:1,root=vehicle(kind,paints[i%paints.length],i>>1,figure),half=vehicleHalf[kind]
        this.group.add(root)
        this.vehicles.push({root,x:gap[i%2]+Math.floor(i/2)*(this.reach*2+16)/Math.ceil(layout.cars.length/2),lane:layout.lanes![dir>0?0:1],dir,cruise:kind==='scooter'?7.8:kind==='pickup'?5.6:kind==='crawler'?6.2:7,speed:5,half,tilt:0})
        yield
      }
    }
    for (const [i,made] of cyclists.entries()) {
      this.addCyclist(layout.cyclists.z,i,yield* delivered(made))
      yield
    }
    this.addBirds(venue==='waterfront'?9:7)
    if (venue!=='waterfront') this.addLeaves(f,fine?70:30)
  }
  private layout:Layout

  private orderWalkers() {
    const stature=this.walkers.map((_,i)=>passers[i%passers.length])
    return folk.flatMap(person=>{
      const own=stature.flatMap((id,i)=>id===person.id?[i]:[])
      return own.length?[{person,own,made:order({kind:'folk',id:person.id,pose:'stand',fine:false,close:false})}]:[]
    })
  }
  private *buildWalkers(walkers:ReturnType<StreetLife['orderWalkers']>,fine:boolean):Generator<Step> {
    this.contact=contactShadows(this.walkers.length)
    this.group.add(this.contact)
    const still=new T.Matrix4(),tint=new T.Color()
    for (const {person,own,made} of walkers) {
      const geometry=yield* delivered(made),{look,shadow}=walkerMaterials(person,this.places,this.gaits),mesh=new T.InstancedMesh(geometry,look,own.length)
      for (const [name,list] of [['iShirt',person.shirts],['iSkin',person.skins],['iHair',person.hairs]] as const) {
        geometry.setAttribute(name,new T.InstancedBufferAttribute(Float32Array.from(own.flatMap(()=>tint.set(list[Math.floor(this.random()*list.length)]).toArray())),3))
      }
      geometry.setAttribute('iWho',new T.InstancedBufferAttribute(Float32Array.from(own),1))
      own.forEach((_,i)=>mesh.setMatrixAt(i,still))
      mesh.customDepthMaterial=shadow
      mesh.frustumCulled=false
      mesh.castShadow=fine
      this.group.add(mesh)
      yield
    }
  }

  private addCyclist(z:number,i:number,figure:T.BufferGeometry) {
    const root=vehicle('bicycle',[0x2f8f92,0xf2b63d,0xd9493c][i%3],i,figure),dir=i%2?-1:1
    root.position.z=z+dir*.35
    root.rotation.set(0,dir*Math.PI/2,0,'YXZ')
    this.group.add(root)
    this.cyclists.push({root,x:(this.random()*2-1)*this.reach,dir,speed:3.4+this.random()*1.2})
  }

  private addBirds(count:number) {
    const shape=new T.BufferGeometry()
    // x is the wing span, so the shader can flap by |x|.
    shape.setAttribute('position',new T.Float32BufferAttribute([0,0,.10,.12,0,-.08,.55,0,-.04, 0,0,.10,-.55,0,-.04,-.12,0,-.08, 0,0,.22,.05,0,-.20,-.05,0,-.20],3))
    const material=new T.MeshBasicMaterial({color:this.venue==='waterfront'?0xfffaf0:0x3a3f52,side:T.DoubleSide})
    material.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,{uTime:climate.uTime,uFlock:this.flock})
      shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nuniform float uTime;uniform vec3 uFlock;')
        .replace('#include <begin_vertex>','vec3 transformed=position;transformed.y+=abs(position.x)*sin(uTime*9.0+instanceMatrix[3].y*7.0)*0.75;transformed=vec3(transformed.z,transformed.y+sin(uTime*0.5+instanceMatrix[3].z)*0.35,-transformed.x)+uFlock;')
    }
    this.birds=new T.InstancedMesh(shape,material,count)
    this.birds.frustumCulled=false
    const spot=new T.Matrix4()
    for (let i=0;i<count;i++) {
      const row=Math.ceil(i/2)*(i%2?1:-1)
      this.birds.setMatrixAt(i,spot.makeTranslation(-Math.abs(row)*1.1,Math.abs(row)*.1+i*.03,row))
    }
    this.group.add(this.birds)
  }

  /** Leaves drift down through the whole pitch and loop, all in the vertex shader. */
  private addLeaves(f:Pitch,count:number) {
    const leaf=new T.PlaneGeometry(.15,.09),seeds=new Float32Array(count*4)
    for (let i=0;i<seeds.length;i++) seeds[i]=this.random()
    leaf.setAttribute('seed',new T.InstancedBufferAttribute(seeds,4))
    const material=new T.MeshLambertMaterial({side:T.DoubleSide})
    material.onBeforeCompile=shader=>{
      Object.assign(shader.uniforms,{uTime:climate.uTime,uArea:{value:new T.Vector2(f.length+16,f.width+14)}})
      shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 seed;varying vec3 vLeaf;uniform float uTime;uniform vec2 uArea;')
        .replace('#include <begin_vertex>',`
          float age=fract(uTime*(0.045+0.035*seed.w)+seed.z);
          float spinA=uTime*(1.5+seed.x*2.0)+seed.y*30.0;
          vec3 transformed=position;
          transformed.xy=mat2(cos(spinA),sin(spinA),-sin(spinA),cos(spinA))*transformed.xy;
          transformed.yz=mat2(cos(spinA*0.7),sin(spinA*0.7),-sin(spinA*0.7),cos(spinA*0.7))*transformed.yz;
          transformed+=vec3((seed.x-0.5)*uArea.x+age*4.0+sin(age*18.0+seed.y*6.0)*0.5,(1.0-age)*6.5+0.04,(seed.y-0.5)*uArea.y+cos(age*13.0)*0.4);
          vLeaf=mix(vec3(0.85,0.42,0.10),vec3(0.78,0.68,0.16),seed.w);`)
      shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vLeaf;').replace('#include <color_fragment>','diffuseColor.rgb*=vLeaf;')
    }
    const mesh=new T.InstancedMesh(leaf,material,count),still=new T.Matrix4()
    for (let i=0;i<count;i++) mesh.setMatrixAt(i,still)
    mesh.frustumCulled=false
    this.group.add(mesh)
  }

  /** `excitement` runs from 0 to 1.25 and jumps when somebody shoots, saves or scores. */
  update(dt:number,ballX:number,ballZ:number,excitement:number) {
    if (dt<=0) return
    const step=Math.min(dt,.1),loud=excitement>.55
    if (loud && !this.wasLoud) for (const w of this.walkers) {
      // Whoever is near the action notices, each after a beat of their own.
      if (w.crossing===undefined && Math.abs(w.x-ballX)<17 && w.seed<.85) w.delay=.15+w.seed*.9
    }
    this.wasLoud=loud
    this.moveWalkers(step,ballX,ballZ,excitement)
    this.moveTraffic(step)
    for (const c of this.cyclists) {
      c.x+=c.dir*c.speed*step
      if (Math.abs(c.x)>this.reach) c.x=-c.dir*this.reach
      c.root.position.x=c.x
      c.root.rotation.z=Math.sin(climate.uTime.value*3+c.speed*9)*.035
    }
    this.fly()
  }

  /** What the listener at `x` hears of the road. */
  traffic(x:number) {
    let loudest:{level:number;pan:number;pitch:number}|undefined
    for (const car of this.vehicles) {
      const away=car.x-x,level=(.25+.75*Math.min(1,car.speed/car.cruise))/(1+(away/9)**2)
      if (!loudest || level>loudest.level) loudest={level,pan:T.MathUtils.clamp(away/14,-.9,.9),pitch:(car.half>1.9?.72:car.half>1.5?1:1.7)*(.7+.3*car.speed/car.cruise)}
    }
    return loudest
  }

  private moveWalkers(dt:number,ballX:number,ballZ:number,excitement:number) {
    const cross=this.layout.crosswalk
    if (cross) {
      this.clock-=dt
      if (this.clock<0) {
        const near=this.walkers.filter(w=>w.crossing===undefined&&!w.watch&&Math.abs(w.x-cross.x)<7)
        this.clock=near.length?16+this.random()*10:1
        for (const w of near.slice(0,3)) w.crossing=Math.abs(w.z-cross.from)<Math.abs(w.z-cross.to)?cross.to:cross.from
      }
    }
    this.walkSignal=0
    this.walkers.forEach((w,i)=>{
      if (w.delay>=0) {
        w.delay-=dt
        if (w.delay<0) w.watch=3.5+this.random()*4.5
      } else if (!w.watch && w.crossing===undefined && Math.abs(w.x-ballX)<12 && this.random()<dt*.035) w.watch=3+this.random()*5
      let heading=w.dir*Math.PI/2,target=w.speed
      if (w.watch>0) {
        if (excitement>.8) w.watch=Math.max(w.watch,2.2)
        w.watch=Math.max(0,w.watch-dt)
        target=0
        heading=Math.atan2(ballX-w.x,ballZ-w.z)
      } else if (w.crossing!==undefined && cross) {
        // First to the kerb beside the stripes, then straight over.
        const offset=(w.seed-.5)*2.2,dx=cross.x+offset-w.x,onRoad=Math.abs(dx)<.25
        const start=w.crossing===cross.to?cross.from:cross.to
        if (!onRoad) {
          heading=Math.atan2(dx,start-w.z)
          if (Math.abs(dx)<4) this.walkSignal=1
        } else {
          heading=w.crossing<w.z?Math.PI:0
          this.walkSignal=1
          if (Math.abs(w.crossing-w.z)<.3) { w.lane=w.crossing+(w.crossing<start?-.4:2.2);w.crossing=undefined }
        }
        target=w.speed*1.15
      } else if (Math.abs(w.lane-w.z)>.05) heading=Math.atan2(w.dir,T.MathUtils.clamp((w.lane-w.z)*.8,-1,1))
      w.pace=T.MathUtils.damp(w.pace,target,5,dt)
      const delta=Math.atan2(Math.sin(heading-w.turn),Math.cos(heading-w.turn))
      w.turn+=delta*(1-Math.exp(-dt*6))
      w.x+=Math.sin(w.turn)*w.pace*dt
      w.z+=Math.cos(w.turn)*w.pace*dt
      if (Math.abs(w.x)>this.reach && Math.sign(w.x)===w.dir) w.x=-w.dir*this.reach
      w.phase+=w.pace*dt*4.6
      w.cheer=T.MathUtils.damp(w.cheer,w.watch>0&&excitement>.72&&w.seed>.18?1:0,6,dt)
      this.places[i].set(w.x,w.z,w.turn,.97+w.seed*.10)
      this.gaits[i].set(w.phase,Math.min(1,w.pace),w.cheer,w.seed)
      this.contact?.setMatrixAt(i,this.patch.makeScale(.92,1,.80).setPosition(w.x,.030,w.z))
    })
    if (this.contact) this.contact.instanceMatrix.needsUpdate=true
  }

  private moveTraffic(dt:number) {
    const cross=this.layout.crosswalk,loop=this.reach+9
    for (const car of this.vehicles) {
      let room=99
      for (const other of this.vehicles) if (other!==car && other.dir===car.dir) {
        const gap=(other.x-car.x)*car.dir
        if (gap>0) room=Math.min(room,gap-other.half-car.half-1.3)
      }
      if (cross && this.walkSignal) {
        const gap=(cross.x-car.x)*car.dir-car.half-2.6
        // Too late to stop means drive on, as a real driver would.
        if (gap>-.6) room=Math.min(room,gap)
      }
      const wanted=Math.min(car.cruise,Math.sqrt(Math.max(0,room)*5.5)),before=car.speed
      car.speed+=T.MathUtils.clamp(wanted-car.speed,-9*dt,2.6*dt)
      car.speed=Math.max(0,car.speed)
      car.x+=car.speed*car.dir*dt
      if (Math.abs(car.x)>loop && Math.sign(car.x)===car.dir) car.x=-car.dir*loop
      // Nose dips under braking and the body hums over the road.
      car.tilt=T.MathUtils.damp(car.tilt,T.MathUtils.clamp((before-car.speed)/dt*.006,-.025,.045),7,dt)
      car.root.position.set(car.x,Math.sin(climate.uTime.value*23+car.cruise)*.006*Math.min(1,car.speed),car.lane)
      car.root.rotation.set(car.tilt,car.dir*Math.PI/2,0,'YXZ')
    }
  }

  private fly() {
    const birds=this.birds,time=climate.uTime.value
    if (!birds) return
    birds.visible=climate.uDusk.value<.7&&climate.uWet.value<.5
    this.flock.value.set(((time*3.1+60)%120)-60,9.5,-27+Math.sin(time*.13)*4)
  }
}
