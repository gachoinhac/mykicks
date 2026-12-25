import * as T from 'three'
import type { Match } from '../../../shared/types'

const ramp = new T.DataTexture(new Uint8Array([92, 118, 238, 255]), 4, 1, T.RedFormat)
ramp.minFilter = ramp.magFilter = T.NearestFilter
ramp.needsUpdate = true
/** Shallower shade for faces, where a hard terminator would cut through the drawing. */
export const softRamp = new T.DataTexture(new Uint8Array([176, 190, 244, 255]), 4, 1, T.RedFormat)
softRamp.minFilter = softRamp.magFilter = T.LinearFilter
softRamp.needsUpdate = true
export const ink = new T.MeshBasicMaterial({color:0x152628,side:T.BackSide})
export function toon(color:T.ColorRepresentation) {
  return new T.MeshToonMaterial({color,gradientMap:ramp})
}
/** Toon surface with a warm edge light, so figures lift off the pitch in any light. */
export function rimToon(options:T.MeshToonMaterialParameters) {
  const material=new T.MeshToonMaterial({gradientMap:ramp,...options})
  material.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
      float edgeLight=pow(1.0-clamp(dot(normalize(vViewPosition),normal),0.0,1.0),3.2);
      outgoingLight+=edgeLight*(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse*0.35)*vec3(1.0,0.82,0.55)*0.34;
      #include <opaque_fragment>`)
  }
  material.customProgramCacheKey=()=>'rim-toon'
  return material
}
/** Ink line pushed along the normals. data.x scales the line per vertex, and it holds its width on screen. */
export const inkSkin=new T.MeshBasicMaterial({color:0x14202b,side:T.BackSide})
inkSkin.onBeforeCompile=shader=>{
  shader.vertexShader=shader.vertexShader
    .replace('#include <common>','#include <common>\nattribute vec2 data;')
    .replace('#include <begin_vertex>',`
      float inkDistance=length((modelViewMatrix*vec4(0.0,1.0,0.0,1.0)).xyz);
      vec3 transformed=position+normal*data.x*clamp(inkDistance*0.00118,0.0048,0.030);`)
}
export function outlined(geometry:T.BufferGeometry, material:T.Material, width=.045) {
  const mesh = new T.Mesh(geometry,material)
  const outline = new T.Mesh(geometry,ink)
  outline.scale.setScalar(1+width)
  mesh.add(outline)
  mesh.castShadow = true
  mesh.receiveShadow = true
  return mesh
}

const palette=[0xffbd55,0xff8154,0xf1f7a1,0x4ae4bf,0xeef5dc,0xffd034]
export class Effects {
  readonly group = new T.Group()
  private trail = new T.Group()
  private flash=new T.Group()
  private ray=new T.ConeGeometry(.034,.52,4)
  private gold=new T.MeshBasicMaterial({color:0xffde63,transparent:true,depthWrite:false})
  private flashTime=0
  private particles: {mesh:T.Mesh; velocity:T.Vector3;life:number}[] = []
  private confettiGeometry = new T.BoxGeometry(.16,.035,.11)
  private confettiMaterials = palette.map(color=>new T.MeshBasicMaterial({color}))
  private markers = Array.from({length:14},(_,i)=>{
    const mesh=new T.Mesh(new T.SphereGeometry(.09,8,6),new T.MeshBasicMaterial({color:0xfff1aa,transparent:true,opacity:(1-i/14)*.7,depthWrite:false}))
    mesh.visible=false
    this.trail.add(mesh)
    return mesh
  })
  private positions:T.Vector3[] = []
  hitstop=0
  shake=0

  constructor() {
    this.group.add(this.trail,this.flash)
    for (let i=0;i<10;i++) {
      const beam=new T.Mesh(this.ray,this.gold)
      const angle=i*Math.PI/5+.23
      beam.rotation.z=angle
      beam.scale.y=i%2?.54:1
      const radius=.23+.26*beam.scale.y
      beam.position.set(-Math.sin(angle)*radius,Math.cos(angle)*radius,0)
      this.flash.add(beam)
    }
    this.flash.visible=false
  }

  setTrailStyle(style:string) {
    const color=style==='gold-trail'?0xffd45c:0xfff1aa
    for (const marker of this.markers) (marker.material as T.MeshBasicMaterial).color.setHex(color)
  }

  clear() {
    this.positions.length=0
    for (const marker of this.markers) marker.visible=false
    for (const p of this.particles) this.group.remove(p.mesh)
    this.particles.length=0
    this.shake=this.hitstop=0
    this.flashTime=0
    this.flash.visible=false
  }

  impact(kind:NonNullable<Match['event']>['kind'],ball:Match['ball']) {
    const goal=kind==='goal'
    this.shake=goal?.6:kind==='bicycle'?.45:kind==='shot'?.21:0
    this.hitstop=goal?.07:kind==='bicycle'?.085:kind==='shot'?.035:0
    if (!this.shake && kind!=='save') return
    if (kind==='bicycle' || kind==='shot') {
      this.flash.position.set(ball.x,ball.y,ball.z)
      this.flash.rotation.y=Math.atan2(-ball.vz,ball.vx)*.35
      this.flashTime=kind==='bicycle'?.21:.14
      return
    }
    const count=goal?88:12
    for (let i=0;i<count;i++) {
      const mesh=new T.Mesh(this.confettiGeometry,this.confettiMaterials[i%palette.length])
      mesh.position.set(ball.x+(goal?(Math.random()-.5)*2:0),ball.y,ball.z+(goal?(Math.random()-.5)*4:0))
      mesh.rotation.set(Math.random()*6,Math.random()*6,Math.random()*6)
      mesh.scale.setScalar(goal?.7+Math.random()*.8:1)
      const velocity=new T.Vector3((Math.random()-.5)*(goal?12:8),2+Math.random()*(goal?10:3),(Math.random()-.5)*(goal?12:8))
      this.group.add(mesh)
      this.particles.push({mesh,velocity,life:goal?1.5+Math.random()*1.5:.22+Math.random()*.35})
    }
  }

  update(ball:Match['ball'],dt:number) {
    this.flashTime=Math.max(0,this.flashTime-dt)
    this.flash.visible=this.flashTime>0
    this.gold.opacity=Math.min(1,this.flashTime*10)
    this.flash.scale.setScalar(1.45-this.flashTime*2.6)
    this.shake=Math.max(0,this.shake-dt*1.5)
    this.hitstop=Math.max(0,this.hitstop-dt)
    if (ball.owner!==null || Math.hypot(ball.vx,ball.vz)<8) this.positions.length=0
    else {
      const end=this.positions[0]
      const next=new T.Vector3(ball.x,ball.y,ball.z)
      if (end && next.distanceTo(end)>4) this.positions.length=0
      if (!end || next.distanceTo(end)>.09) this.positions.unshift(next)
      this.positions.length=Math.min(this.positions.length,this.markers.length)
    }
    this.markers.forEach((mesh,i)=>{
      mesh.visible=i<this.positions.length
      if (mesh.visible) {
        mesh.position.copy(this.positions[i])
        mesh.scale.setScalar(1-i/17)
      }
    })
    this.particles=this.particles.filter(p=>{
      p.life-=dt
      if (p.life<=0 || p.mesh.position.y<-.05) {
        this.group.remove(p.mesh)
        return false
      }
      p.velocity.y-=12*dt
      p.mesh.position.addScaledVector(p.velocity,dt)
      p.mesh.rotation.x+=dt*6
      p.mesh.rotation.z+=dt*9
      return true
    })
  }

  dispose() {
    this.clear()
    this.ray.dispose()
    this.gold.dispose()
    for (const marker of this.markers) {
      marker.geometry.dispose()
      marker.material.dispose()
    }
    this.confettiGeometry.dispose()
    for (const material of this.confettiMaterials) material.dispose()
  }
}
