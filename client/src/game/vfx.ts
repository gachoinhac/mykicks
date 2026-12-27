import * as T from 'three'
import type { Match } from '../../../shared/types'

const ramp = new T.DataTexture(new Uint8Array([92, 118, 238, 255]), 4, 1, T.RedFormat)
ramp.minFilter = ramp.magFilter = T.NearestFilter
ramp.needsUpdate = true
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
/**
 * Matte miniature look shared by every person and animal: rough paint, warm where the sun lands, cool in the shade.
 * `facet` is how much of the flat triangle shows through the smooth surface.
 */
const grainGlsl=`
  varying vec4 vGrain;
  varying vec2 vStrand;
  float hash1(float n) { return fract(sin(n*127.1)*43758.5453); }
  float line1(float x) { float i=floor(x),f=fract(x);f=f*f*(3.0-2.0*f);return mix(hash1(i),hash1(i+1.0),f); }
  float hash3(vec3 p) { p=fract(p*vec3(0.1031,0.1030,0.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z); }
  float cloud(vec3 x) {
    vec3 i=floor(x),f=fract(x);f=f*f*(3.0-2.0*f);
    return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),
      mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z);
  }`
/** Hair strands, fur and cloth folds from `Piece.grain`. They fade out before they get finer than a pixel. */
const grainSurface=`
  float gloss=0.0,flesh=0.0,seen=1.0;
  {
    float relief=0.0,fine=0.0;
    vec3 eyeX=dFdx(-vViewPosition),eyeY=dFdy(-vViewPosition),spotX=dFdx(vGrain.xyz),spotY=dFdy(vGrain.xyz);
    vec2 strandX=dFdx(vStrand),strandY=dFdy(vStrand);
    float pixel=max(length(spotX),length(spotY));
    if (vGrain.w<-6.5) {
    } else if (vGrain.w>0.5) {
      roughnessFactor=0.50;
      float x=vStrand.x*vGrain.w+0.5*sin(vStrand.y*5.0),wide=(abs(strandX.x)+abs(strandY.x))*vGrain.w;
      fine=1.0-smoothstep(0.30,0.90,wide);
      // Broad streaks stay in view from afar; single hairs show up close.
      float broad=1.0-smoothstep(0.12,0.40,wide*0.36),streak=mix(0.5,line1(x*0.36+3.0),broad);
      float thread=0.40*line1(x)+0.30*line1(x*2.7+7.0)+0.30*streak;
      diffuseColor.rgb*=mix(1.0,0.70+0.60*thread,fine)*(0.80+0.42*streak);
      #if NUM_DIR_LIGHTS>0
        vec3 mid=normalize(directionalLights[0].direction+normalize(vViewPosition));
        gloss=pow(max(0.0,dot(normal,mid)),9.0)*0.30*mix(0.55,0.42+0.36*smoothstep(0.25,0.85,thread),fine);
      #endif
      relief=thread*0.0003*fine;
    } else if (vGrain.w<-5.5) {
      roughnessFactor=0.16;
    } else if (vGrain.w<-4.5) {
      roughnessFactor=0.70;
      flesh=1.0;
      // Skin is never one flat tone: faint warm patches, and pores up close.
      float patches=cloud(vGrain.xyz*16.0)-0.5;
      diffuseColor.rgb*=vec3(1.0)+patches*vec3(0.05,0.10,0.10);
      fine=1.0-smoothstep(0.0010,0.0040,pixel);
      if (fine>0.0) { float pore=cloud(vGrain.xyz*330.0);relief=pore*0.00035*fine;diffuseColor.rgb*=1.0-0.045*fine*(1.0-pore); }
    } else if (vGrain.w<-3.5) {
      roughnessFactor=0.10;
      // Clear plastic: mostly holes when seen face on, solid along its outline.
      float rim=pow(1.0-abs(dot(normalize(vViewPosition),normal)),2.0);
      float cover=max(smoothstep(0.10,0.50,rim),vGrain.w<-4.1?0.24+0.4*rim:0.0);
      #ifdef ALPHA_TO_COVERAGE
        seen=cover;
      #else
      if (fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(0.06711056,0.00583715))))>cover) discard;
      #endif
    } else if (vGrain.w<-2.5) {
      vec2 q=vStrand*vec2(64.0,30.0);
      float wide=max(fwidth(q.x),fwidth(q.y)),row=floor(q.y);
      fine=1.0-smoothstep(0.35,0.95,wide);
      float reed=abs(sin(3.14159*(q.x+0.5*mod(row,2.0))))*sin(3.14159*fract(q.y));
      diffuseColor.rgb*=mix(1.0,0.72+0.46*reed,fine);
      relief=reed*0.0030*fine;
    } else if (vGrain.w<-1.5) {
      roughnessFactor=0.89;
      fine=1.0-smoothstep(0.004,0.016,pixel);
      if (fine>0.0) {
        vec3 q=vGrain.xyz*vec3(13.0,7.0,13.0);
        float bend=cloud(q+cloud(q*0.6)*2.2)-0.5,crease=exp(-bend*bend*21.0);
        // Stiff cloth, such as canvas, creases far less (-1.7).
        if (vGrain.w>-1.85) fine*=0.30;
        // A loose jersey creases more (-2.08).
        else if (vGrain.w<-2.04) fine*=2.6;
        relief=(crease*0.0026+cloud(q*2.6)*0.0012)*fine;
        diffuseColor.rgb*=1.0-0.07*fine*(1.0-crease);
        // Plain weave, seen only from close by.
        diffuseColor.rgb*=1.0-0.05*(1.0-smoothstep(0.0016,0.0032,pixel))*(0.5+0.5*sin((vGrain.x+vGrain.z)*820.0)*sin(vGrain.y*820.0));
      }
    } else if (vGrain.w<-0.5) {
      fine=1.0-smoothstep(0.0012,0.0045,pixel);
      float layer=clamp((-1.0-vGrain.w)*2.5,0.0,1.0);
      if (layer>0.02) {
        float strand=0.72*cloud(vGrain.xyz*290.0)+0.28*cloud(vGrain.xyz*60.0);
        if (fine<0.05||strand<0.30+0.42*layer) discard;
      }
      if (fine>0.0) {
        vec3 q=vGrain.xyz+0.012*vec3(cloud(vGrain.xyz*24.0),0.0,cloud(vGrain.zyx*24.0));
        float hair=0.6*cloud(q*vec3(210.0,34.0,210.0))+0.4*cloud(q*vec3(420.0,60.0,420.0));
        float tuft=cloud(q*vec3(46.0,20.0,46.0));
        diffuseColor.rgb*=mix(1.0,0.74+0.40*hair+0.14*tuft,fine);
        diffuseColor.rgb*=mix(1.0,0.86+0.30*layer,fine);
        relief=(hair*0.0030+tuft*0.0040)*fine*(1.0-layer);
      }
    }
    vec3 r1=cross(eyeY,normal),r2=cross(normal,eyeX);
    float det=dot(eyeX,r1);
    vec3 slope=sign(det)*(dFdx(relief)*r1+dFdy(relief)*r2);
    if (abs(det)>1e-10) normal=normalize(abs(det)*normal-slope);
  }`

export function matte(options:T.MeshStandardMaterialParameters,facet=.05) {
  // Clear plastic covers part of the samples of a pixel, and the picture itself stays solid.
  const material=new T.MeshStandardMaterial({roughness:.8,metalness:0,alphaToCoverage:true,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.ZeroFactor,blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor,...options})
  material.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>',`#include <common>
        attribute float grain;
        varying vec4 vGrain;
        varying vec2 vStrand;`)
      .replace('#include <fog_vertex>',`#include <fog_vertex>
        vGrain=vec4(position,grain);
        // Layers of fur look up the strand at their root.
        if (grain<-1.01&&grain>-1.5) vGrain.xyz-=normal*uv.x-vec3(0.0,uv.x*(-1.0-grain)*2.5*0.55,0.0);
        vStrand=uv;`)
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <clipping_planes_pars_fragment>',`#include <clipping_planes_pars_fragment>${grainGlsl}`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        vec3 plane=cross(dFdx(vViewPosition),dFdy(vViewPosition));
        // Slivers thinner than a pixel have no direction of their own.
        if (dot(plane,plane)>1e-20&&dot(normalize(plane),normal)>0.5) normal=normalize(mix(normal,normalize(plane),${facet.toFixed(3)}));${grainSurface}`)
      .replace('#include <opaque_fragment>',`
        float paint=max(dot(diffuseColor.rgb,vec3(0.3333)),0.02);
        float sunlit=smoothstep(0.0,0.90,dot(reflectedLight.directDiffuse,vec3(0.3333))/paint);
        if (vGrain.w>0.5) {
          // Hair reflects in its own colour, or a warm lamp would leave brown smears on black hair.
          float shine=dot(reflectedLight.directSpecular,vec3(0.3333));
          outgoingLight+=shine*0.55*mix(vec3(1.0),diffuseColor.rgb/paint,0.75)-reflectedLight.directSpecular;
          // Light scatters between the strands, so the shaded side of the hair never falls to black.
          outgoingLight=mix(outgoingLight,diffuseColor.rgb*0.95+vec3(0.010,0.0085,0.0085),0.60);
        }
        outgoingLight+=reflectedLight.indirectDiffuse*0.52;
        // Light that travels through skin comes out red where the sun starts to fade.
        outgoingLight+=flesh*paint*(1.0-abs(2.0*sunlit-1.0))*vec3(0.20,0.045,0.020);
        outgoingLight*=mix(vec3(0.94,0.96,1.05),vec3(1.06,1.0,0.93),sunlit);
        // Warm light catching the edges, then a little more colour than the tone curve would leave.
        float edge=pow(1.0-clamp(dot(normalize(vViewPosition),normal),0.0,1.0),3.0);
        outgoingLight+=(vGrain.w>0.0?0.35:1.0)*edge*(diffuseColor.rgb*0.7+(vGrain.w>0.0?0.10*diffuseColor.rgb/paint*min(1.0,paint*5.0):vec3(0.10)))*(vGrain.w>0.0?vec3(0.92,0.90,0.88):vec3(1.0,0.80,0.56))*(0.16+0.30*sunlit)*min(1.0,dot(reflectedLight.indirectDiffuse,vec3(1.0))/paint);
        outgoingLight+=gloss*(diffuseColor.rgb*1.5+0.045)*(0.25+0.75*sunlit);
        outgoingLight=max(vec3(0.0),mix(vec3(dot(outgoingLight,vec3(0.30,0.59,0.11))),outgoingLight,1.06+0.05*flesh));
        #include <opaque_fragment>
        gl_FragColor.a=seen;`)
  }
  material.customProgramCacheKey=()=>'matte-'+facet
  return material
}

let quiet:T.MeshDepthMaterial|undefined
/**
 * Shadows of people. Thin or clear pieces (grain -7 and -4) cast none: spectacles, a paper fan and a cup lid would only leave stray lines. Cloth hats (-2.3) cast none either: a brim left a grey smear across the nose.
 * Hair and hats cast their shadow from a little behind themselves, so a fringe or a brim darkens the ground and not the face.
 */
export function softShadow() {
  if (quiet) return quiet
  const material=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking})
  material.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nattribute float grain;')
      .replace('#include <project_vertex>',`#include <project_vertex>
        if (grain<-6.5||(grain<-5.2&&grain>-5.5)||(grain<-3.5&&grain>-4.5)||(grain<-2.2&&grain>-2.5)) gl_Position=vec4(0.0,0.0,-2.0,1.0);
        else if (grain>0.5||(grain<-2.1&&grain>-3.4)) gl_Position.z-=0.20*projectionMatrix[2][2];`)
  }
  material.customProgramCacheKey=()=>'soft-shadow'
  quiet=material
  return material
}

let knit:T.CanvasTexture|undefined
/** Fine sports-shirt weave, used as a bump map. */
export function weave() {
  if (knit) return knit
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=32
  const g=canvas.getContext('2d')!
  g.fillStyle='#999'
  g.fillRect(0,0,32,32)
  for (let y=0;y<4;y++) for (let x=0;x<4;x++) {
    g.fillStyle='#fff'
    g.beginPath();g.ellipse(x*8+(y%2?6:2),y*8+4,1.7,3.2,.5,0,6.3);g.fill()
    g.fillStyle='#333'
    g.beginPath();g.ellipse(x*8+(y%2?2:6),y*8+4,1.4,2.2,0,0,6.3);g.fill()
  }
  knit=new T.CanvasTexture(canvas)
  knit.wrapS=knit.wrapT=T.RepeatWrapping
  knit.repeat.set(34,17)
  knit.anisotropy=8
  return knit
}

/**
 * Blends with the ground during the opaque pass. Such a layer shows through grass at render order 1,
 * and players at order 2 still stand on top of it with clean boots.
 */
export const underfoot={transparent:false,blending:T.CustomBlending,blendSrc:T.SrcAlphaFactor,blendDst:T.OneMinusSrcAlphaFactor} as const
const blob=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2)
const blobLook=new T.ShaderMaterial({
  transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
  vertexShader:`varying vec2 at;
    void main() {
      at=uv*2.0-1.0;
      vec4 p=vec4(position,1.0);
      #ifdef USE_INSTANCING
        p=instanceMatrix*p;
      #endif
      gl_Position=projectionMatrix*modelViewMatrix*p;
    }`,
  fragmentShader:`varying vec2 at;
    void main() {
      float near=1.0-smoothstep(0.0,1.0,length(at));
      gl_FragColor=vec4(0.03,0.06,0.09,near*near*0.62);
    }`,
})
/** Soft dark patches where figures meet the ground. Lay one out with a flat scale in x and z. */
export function contactShadows(count:number) {
  const mesh=new T.InstancedMesh(blob,blobLook,count)
  mesh.renderOrder=1
  mesh.frustumCulled=false
  return mesh
}
const footLook=blobLook.clone()
footLook.setValues({...underfoot,depthTest:false})
/** For players, who run through tall grass. Draw them at render order 2. */
export function contactShadow(size:number) {
  const mesh=new T.Mesh(blob,footLook)
  mesh.scale.set(size,1,size*.86)
  mesh.position.y=.026
  mesh.renderOrder=1.5
  return mesh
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
