import * as T from 'three'
import {loft,place,Sculpt,seeded,tube,v} from './sculpt'
import {rimToon} from './vfx'

/** Shared by all spectators: the clock, how loud the crowd is, and which team they cheer. */
export const crowdMood={uTime:{value:0},uExcite:{value:0},uSide:{value:0}}

const shirts=[0xfdf8ea,0xfdf8ea,0xf3ecd8,0xfdf8ea,0x2a9c94,0xf0663a,0xf3bb53,0x6f9cc8]
const skins=[0x80523e,0xb87754,0xe2a477,0xf3c897,0x98633e]
const hairs=[0x2a211f,0x5b3524,0x8a5a34,0x1d1b22,0xc48a4a,0xd9d3c8]
export interface Seat {x:number;y:number;z:number;turn?:number;seated:boolean;energy?:number}

/** data.x picks the colour slot: 0 skin, 1 shirt, 2 hair, 3 own colour. data.y is the arm side. */
function personGeometry(seated:boolean,fine:boolean) {
  const s=new Sculpt(),r=fine?7:4,hip=seated?.10:.70
  const ball=new T.SphereGeometry(1,fine?9:6,fine?7:4)
  const jeans=0x2f4468,shoe=0xf0e8da
  for (const side of [-1,1]) {
    const x=side*.095
    const path=seated?[v(x,hip,0),v(x*1.3,hip+.02,.36),v(x*1.35,hip-.36,.40)]:[v(x,hip,0),v(x*1.1,.38,.015),v(x*1.2,.05,0)]
    s.add(tube(path,[.098,.078,.056],r),{color:jeans,data:[3,0]})
    const foot=path[2]
    s.add(ball,{color:shoe,data:[3,0],at:place(foot.x,foot.y-.01,foot.z+.055,.056,.045,.115)})
    s.add(tube([v(side*.195,hip+.47,0),v(side*.225,hip+.33,.01),v(side*.235,hip+.24,.02)],[.066,.064,.060],r),{data:[1,side]})
    s.add(tube([v(side*.234,hip+.25,.018),v(side*.240,hip+.10,.04),v(side*.236,hip-.03,.09)],[.044,.038,.030],r),{data:[0,side]})
    s.add(ball,{data:[0,side],at:place(side*.236,hip-.07,.10,.045,.055,.045)})
  }
  s.add(loft([{y:hip-.07,rx:.165,rz:.125},{y:hip+.12,rx:.165,rz:.120},{y:hip+.34,rx:.200,rz:.130},{y:hip+.47,rx:.185,rz:.115},{y:hip+.53,rx:.075,rz:.070}],fine?10:7),{data:[1,0]})
  s.add(tube([v(0,hip+.50,0),v(0,hip+.62,.008)],[.055,.055],r),{data:[0,0]})
  const head=hip+.76
  s.add(ball,{data:[0,0],at:place(0,head,.01,.150,.175,.158)})
  s.add(ball,{data:[2,0],at:place(0,head+.045,-.030,.166,.165,.160)})
  s.add(ball,{data:[2,0],at:place(0,head+.120,.045,.140,.070,.115)})
  for (const side of [-1,1]) {
    s.add(ball,{color:0x1c1a20,data:[3,0],at:place(side*.056,head+.012,.158,.017,.026,.010)})
    if (fine) s.add(ball,{data:[0,0],at:place(side*.150,head-.01,.0,.022,.036,.026)})
  }
  s.add(ball,{color:0x6b2430,data:[3,0],at:place(0,head-.075,.143,.036,.022,.012)})
  return s.build()
}

const headGlsl=`
  attribute vec2 data;
  attribute vec3 iShirt,iSkin,iHair;
  attribute vec4 iMood;
  uniform float uTime,uExcite;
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

function crowdMaterial(shoulder:number) {
  const material=rimToon({vertexColors:true})
  const base=material.onBeforeCompile
  material.onBeforeCompile=(shader,renderer)=>{
    base.call(material,shader,renderer)
    Object.assign(shader.uniforms,crowdMood)
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>',`#include <common>\n${headGlsl}`)
      .replace('#include <beginnormal_vertex>',`
        float lift=crowdLift();
        float swing=crowdAngle(lift)*data.y;
        mat2 armTurn=mat2(cos(swing),sin(swing),-sin(swing),cos(swing));
        vec3 objectNormal=normal;
        if (data.y!=0.0) objectNormal.xy=armTurn*objectNormal.xy;`)
      .replace('#include <begin_vertex>',`
        vec3 transformed=position;
        if (data.y!=0.0) {
          vec2 pivot=vec2(data.y*0.185,${shoulder.toFixed(3)});
          transformed.xy=pivot+armTurn*(transformed.xy-pivot);
        }
        float hop=max(0.0,sin(uTime*(6.5+iMood.y*2.0)+iMood.x*6.283));
        transformed.y+=hop*lift*(0.05+0.24*smoothstep(0.3,1.0,uExcite));
        transformed.x+=sin(uTime*1.7+iMood.x*6.283)*0.035*position.y;`)
      .replace('#include <color_vertex>',`#include <color_vertex>
        vColor.rgb*=data.x<0.5?iSkin:data.x<1.5?iShirt:data.x<2.5?iHair:vec3(1.0);`)
  }
  material.customProgramCacheKey=()=>'crowd-'+shoulder
  return material
}

/** Draws any number of animated fans in two draw calls: one for seated and one for standing. */
export function addSpectators(group:T.Group,seats:Seat[],fine:boolean,shadow=fine) {
  const random=seeded(57)
  for (const seated of [true,false]) {
    const own=seats.filter(seat=>seat.seated===seated)
    if (!own.length) continue
    const geometry=personGeometry(seated,fine)
    const shirt=new Float32Array(own.length*3),skin=shirt.slice(),hair=shirt.slice(),mood=new Float32Array(own.length*4)
    const mesh=new T.InstancedMesh(geometry,crowdMaterial((seated?.10:.70)+.45),own.length)
    const pose=new T.Object3D(),tint=new T.Color()
    own.forEach((seat,i)=>{
      pose.position.set(seat.x,seat.y,seat.z)
      pose.rotation.y=(seat.turn??0)+(random()-.5)*.35
      pose.scale.setScalar(1.04+random()*.20)
      pose.updateMatrix()
      mesh.setMatrixAt(i,pose.matrix)
      const pick=(list:number[])=>tint.set(list[Math.floor(random()*list.length)])
      pick(shirts).toArray(shirt,i*3)
      pick(skins).toArray(skin,i*3)
      pick(hairs).toArray(hair,i*3)
      mood.set([random(),random(),seat.energy??random(),seat.x],i*4)
    })
    for (const [name,array,size] of [['iShirt',shirt,3],['iSkin',skin,3],['iHair',hair,3],['iMood',mood,4]] as const) {
      geometry.setAttribute(name,new T.InstancedBufferAttribute(array,size))
    }
    mesh.castShadow=shadow
    mesh.receiveShadow=true
    mesh.computeBoundingSphere()
    group.add(mesh)
  }
}

/** Waving team flags on poles. */
export function addFlags(group:T.Group,spots:{x:number;y:number;z:number;color:number;size?:number}[]) {
  const pole=new Sculpt()
  pole.add(tube([v(0,-1.2,0),v(0,1.15,0)],.022,6),{color:0xe9dcc0})
  const poles=new T.InstancedMesh(pole.build(),rimToon({vertexColors:true}),spots.length)
  const cloth=new T.PlaneGeometry(1.25,.78,10,3).translate(.64,.74,0)
  const material=new T.MeshLambertMaterial({side:T.DoubleSide})
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,crowdMood)
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>','#include <common>\nuniform float uTime,uExcite;varying vec2 vFlag;')
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        vFlag=uv;
        float phase=instanceMatrix[3].x;
        transformed.z+=sin(position.x*5.0-uTime*(5.0+uExcite*3.0)+phase)*0.13*position.x;
        transformed.y+=sin(position.x*3.0-uTime*4.0+phase)*0.05*position.x;`)
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>','#include <common>\nvarying vec2 vFlag;')
      .replace('#include <color_fragment>',`#include <color_fragment>
        float stripe=step(0.36,vFlag.y)*step(vFlag.y,0.64);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.0,0.93,0.78),stripe);`)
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
