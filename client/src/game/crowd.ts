import * as T from 'three'
import {folk,type Folk,type FolkId,type Pose} from '../assets/characters/people'
import {delivered,order,type Step} from './modeller'
import {Sculpt,seeded,tube,v} from './sculpt'
import {contactShadows,matte,rimToon,softShadow} from './vfx'

/** Shared by all spectators: the clock, how loud the crowd is, and which team they cheer. */
export const crowdMood={uTime:{value:0},uExcite:{value:0},uSide:{value:0}}

/** `y` is the seat height minus .10, or the ground. People below .05 sit cross-legged. `who` fixes the kind. */
export interface Seat {x:number;y:number;z:number;turn?:number;seated:boolean;energy?:number;who?:FolkId}
/** Who turns up, most common first. The two sellers only stand behind their carts. */
const visitors:FolkId[]=['dad','boy','mum','girl','grandpa','cyclist','grandma','boy','dad','mum','girl']

const headGlsl=`
  attribute vec2 data;
  attribute vec3 iShirt,iSkin,iHair;
  attribute vec4 iMood;
  uniform float uTime,uExcite;
  uniform vec4 uBuild; // half shoulder width, shoulder height, arm swing, hop
  float crowdLift() {
    float eager=smoothstep(0.25,0.75,uExcite+iMood.z*0.5-0.2);
    // A stadium wave rolls along the stand between big moments.
    float wave=pow(max(0.0,sin(iMood.w*0.16-uTime*1.15)),14.0);
    return clamp(max(max(eager,wave),step(0.80,iMood.z)*(0.5+0.5*sin(uTime*0.7+iMood.x*3.0))),0.0,1.0);
  }
  float crowdAngle(float lift) {
    float beat=sin(uTime*(6.5+iMood.y*2.0)+iMood.x*6.283);
    return mix(0.10+0.05*sin(uTime*1.3+iMood.x*9.0),2.55+0.35*beat,lift);
  }`

function crowdMaterial(person:Folk,shoulder:number,pose:Pose) {
  const material=matte({vertexColors:true}),kid=person.id==='boy'||person.id==='girl'
  const build=new T.Vector4(person.across,shoulder,kid?.68:1,pose==='stand'?.24:.07)
  const base=material.onBeforeCompile
  material.onBeforeCompile=(shader,renderer)=>{
    base.call(material,shader,renderer)
    Object.assign(shader.uniforms,crowdMood,{uBuild:{value:build}})
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>',`#include <common>\n${headGlsl}`)
      .replace('#include <beginnormal_vertex>',`
        float lift=crowdLift(),part=abs(data.y),side=sign(data.y);
        // 1 is a free arm that flies up, 3 an arm with something in it, 4 a wagging tail.
        float swing=part==1.0?crowdAngle(lift)*side*uBuild.z
          :part==3.0?(0.05*sin(uTime*2.1+iMood.x*9.0)+lift*(0.22+0.20*sin(uTime*8.0+iMood.x*6.283)))*side:0.0;
        if (part==1.0) swing-=0.10*side;
        mat2 armTurn=mat2(cos(swing),sin(swing),-sin(swing),cos(swing));
        vec3 objectNormal=normal;
        if (part==1.0||part==3.0) objectNormal.xy=armTurn*objectNormal.xy;`)
      .replace('#include <begin_vertex>',`
        vec3 transformed=position;
        if (part==1.0||part==3.0) {
          vec2 pivot=vec2(side*uBuild.x,uBuild.y);
          transformed.xy=pivot+armTurn*(transformed.xy-pivot);
        } else if (part==4.0) transformed.x+=sin(uTime*(9.0+lift*9.0))*0.5*(position.y-0.09);
        float hop=max(0.0,sin(uTime*(6.5+iMood.y*2.0)+iMood.x*6.283));
        transformed.y+=hop*lift*(0.05+uBuild.w*smoothstep(0.3,1.0,uExcite));
        transformed.x+=sin(uTime*1.7+iMood.x*6.283)*0.030*position.y;`)
      .replace('#include <color_vertex>',`#include <color_vertex>
        vColor.rgb*=data.x<0.5?iSkin:data.x<1.5?iShirt:data.x<2.5?iHair:vec3(1.0);`)
  }
  // One program for everybody: compiling one for each kind and pose froze the game for many seconds at the start.
  material.customProgramCacheKey=()=>'crowd'
  return material
}

/** Draws any number of animated onlookers, one draw call for each kind and pose. */
export function* addSpectators(group:T.Group,seats:Seat[],fine:boolean,shadow=fine):Generator<Step> {
  const random=seeded(57),cast:{seat:Seat;id:FolkId}[]=[]
  seats.forEach((seat,i)=>{
    let pick=i*7+Math.floor(random()*3)
    // Neighbours should not be twins.
    while (!seat.who && cast.slice(-2).some(({id})=>id===visitors[pick%visitors.length])) pick++
    cast.push({seat,id:seat.who??visitors[pick%visitors.length]})
  })
  const standing=cast.filter(({seat})=>!seat.seated || seat.y<.05),contact=contactShadows(standing.length),patch=new T.Object3D()
  standing.forEach(({seat,id},i)=>{
    const size=id==='puppy'?.70:seat.seated?1.25:id==='boy'||id==='girl'?.70:.92
    patch.position.set(seat.x,Math.max(0,seat.y)+.030,seat.z+(seat.seated?.12:.02))
    patch.scale.set(size,1,size*.86)
    patch.updateMatrix()
    contact.setMatrixAt(i,patch.matrix)
  })
  if (standing.length) group.add(contact)
  const parties=folk.flatMap(person=>(['sit','ground','stand'] as Pose[]).flatMap(pose=>{
    const own=cast.filter(({seat,id})=>id===person.id && pose===(!seat.seated||id==='puppy'?'stand':seat.y<.05?'ground':'sit'))
    return own.length?[{person,pose,own,made:order({kind:'folk',id:person.id,pose,fine,close:false})}]:[]
  }))
  for (const {person,pose,own,made} of parties) {
    const geometry=yield* delivered(made)
    const shirt=new Float32Array(own.length*3),skin=shirt.slice(),hair=shirt.slice(),mood=new Float32Array(own.length*4)
    const shoulder=person.shoulder-(pose==='stand'?0:person.hip-(pose==='sit'?.10:.09))
    const mesh=new T.InstancedMesh(geometry,crowdMaterial(person,shoulder,pose),own.length)
    const model=new T.Object3D(),tint=new T.Color()
    own.forEach(({seat},i)=>{
      model.position.set(seat.x,pose==='sit'?seat.y:Math.max(0,seat.y),seat.z)
      model.rotation.y=(seat.turn??0)+(random()-.5)*.35
      model.scale.setScalar(.98+random()*.10)
      model.updateMatrix()
      mesh.setMatrixAt(i,model.matrix)
      const pick=(list:number[])=>tint.set(list[Math.floor(random()*list.length)])
      pick(person.shirts).toArray(shirt,i*3)
      pick(person.skins).toArray(skin,i*3)
      pick(person.hairs).toArray(hair,i*3)
      mood.set([random(),random(),seat.energy??random(),seat.x],i*4)
    })
    for (const [name,array,size] of [['iShirt',shirt,3],['iSkin',skin,3],['iHair',hair,3],['iMood',mood,4]] as const) {
      geometry.setAttribute(name,new T.InstancedBufferAttribute(array,size))
    }
    mesh.castShadow=shadow
    mesh.customDepthMaterial=softShadow()
    mesh.receiveShadow=true
    mesh.computeBoundingSphere()
    group.add(mesh)
    yield
  }
}

/** Waving team flags on poles. */
export function addFlags(group:T.Group,spots:{x:number;y:number;z:number;color:number;size?:number}[]) {
  const pole=new Sculpt()
  pole.add(tube([v(0,-1.2,0),v(0,1.15,0)],.022,6),{color:0xb87a45})
  const poles=new T.InstancedMesh(pole.build(),rimToon({vertexColors:true}),spots.length)
  const cloth=new T.PlaneGeometry(1.25,.78,10,3).translate(.64,.74,0)
  const material=new T.MeshLambertMaterial({side:T.DoubleSide})
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,crowdMood)
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>','#include <common>\nuniform float uTime,uExcite;')
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        float phase=instanceMatrix[3].x;
        transformed.z+=sin(position.x*5.0-uTime*(5.0+uExcite*3.0)+phase)*0.13*position.x;
        transformed.y+=sin(position.x*3.0-uTime*4.0+phase)*0.05*position.x;`)
  }
  const flags=new T.InstancedMesh(cloth,material,spots.length)
  const pose=new T.Object3D(),tint=new T.Color()
  spots.forEach((spot,i)=>{
    pose.position.set(spot.x,spot.y,spot.z)
    pose.rotation.set(0,Math.sin(spot.x*7)*.4,Math.sin(spot.x*3)*.16)
    pose.scale.setScalar(spot.size??1)
    pose.updateMatrix()
    poles.setMatrixAt(i,pose.matrix)
    flags.setMatrixAt(i,pose.matrix)
    flags.setColorAt(i,tint.set(spot.color))
  })
  group.add(poles,flags)
}
