import * as T from 'three'
import type {Pitch} from '../../../shared/formats'
import type {Venue} from '../../../shared/types'
import {place,Sculpt,seeded,tube,v} from './sculpt'

const maxPushers=6
/** Values shared by every outdoor shader. The scene updates them once per frame. */
export const climate={
  uTime:{value:0},
  uDusk:{value:0},
  uSnow:{value:0},
  uWet:{value:0},
  uCookie:{value:null as T.Texture|null},
  uCenter:{value:new T.Vector2()},
  uPushers:{value:Array.from({length:maxPushers},()=>new T.Vector3(999,0,999))},
}

function canvasTexture(width:number,height:number,draw:(g:CanvasRenderingContext2D)=>void,color=true) {
  const canvas=document.createElement('canvas')
  canvas.width=width
  canvas.height=height
  draw(canvas.getContext('2d')!)
  const texture=new T.CanvasTexture(canvas)
  if (color) texture.colorSpace=T.SRGBColorSpace
  return texture
}

/** Tiling leaf-shadow mask: white is lit, black is under leaves. */
function cookieTexture() {
  const random=seeded(91)
  const texture=canvasTexture(256,256,g=>{
    g.fillStyle='#fff'
    g.fillRect(0,0,256,256)
    for (let i=0;i<34;i++) {
      const cx=random()*256,cy=random()*256,spread=14+random()*26
      for (let k=0;k<26;k++) {
        const a=random()*6.28,d=Math.sqrt(random())*spread,r=2+random()*5
        const x=cx+Math.cos(a)*d,y=cy+Math.sin(a)*d
        g.fillStyle='rgba(0,0,0,.62)'
        for (const ox of [-256,0,256]) for (const oy of [-256,0,256]) {
          g.beginPath()
          g.ellipse(x+ox,y+oy,r*1.5,r,a,0,6.3)
          g.fill()
        }
      }
    }
  },false)
  texture.wrapS=texture.wrapT=T.RepeatWrapping
  return texture
}
climate.uCookie.value=typeof document==='undefined'?null:cookieTexture()

const shadeGlsl=`
  uniform float uTime,uDusk,uSnow,uWet;
  uniform sampler2D uCookie;
  uniform vec2 uHalf;
  // Dappled light under the sideline trees plus slow cloud shadows.
  vec3 outdoorShade(vec2 xz) {
    vec2 sway=vec2(sin(uTime*0.7),cos(uTime*0.55))*0.006;
    float leaves=textureLod(uCookie,xz/15.0+sway,1.0).r;
    leaves=mix(leaves,textureLod(uCookie,xz/9.0-sway*1.6+0.37,1.0).r,0.4);
    float patches=textureLod(uCookie,xz/74.0+0.13,4.6).r;
    float edge=smoothstep(uHalf.y*0.30,uHalf.y*0.95,abs(xz.y+2.0*sin(xz.x*0.21)));
    float canopy=smoothstep(0.93,0.68,patches)+edge*0.50;
    float clouds=smoothstep(0.42,0.86,textureLod(uCookie,xz/190.0+vec2(uTime*0.0016,0.0),4.8).r);
    float lit=mix(1.0,smoothstep(0.24,0.62,leaves),clamp(canopy,0.0,0.92))*mix(0.84,1.0,clouds);
    lit=mix(lit,1.0,uDusk*0.85+uWet*0.4);
    vec3 result=mix(vec3(0.19,0.40,0.38),vec3(1.20,1.16,0.80),lit);
    return result*mix(1.0,0.74,uWet);
  }
`

export interface TurfMaps {color:T.CanvasTexture;growth:T.CanvasTexture;width:number;depth:number;half:T.Vector2}

const grounds={
  park:{base:'#6c9a38',alt:'#76a43d',deep:'#2f7038',tip:'#dfe05c',soil:'#bf9156',outer:'#639036',line:'#fff7de'},
  street:{base:'#6b8f96',alt:'#739aa0',deep:'#4c6f7a',tip:'#8fb0ae',soil:'#b27a5c',outer:'#b79f83',line:'#fff2d2'},
  waterfront:{base:'#4a9058',alt:'#5ba566',deep:'#28674f',tip:'#d5d873',soil:'#cfa06a',outer:'#c9ab7d',line:'#fff3dc'},
} as const

/**
 * Paints the whole playing area once: mowing bands, worn goalmouths, chalk and the surroundings.
 * Grass blades read their colour from the same sheet, so the lines run over the blades.
 */
export function paintTurf(f:Pitch,venue:Venue):TurfMaps {
  const width=f.length+40,depth=f.width+30
  const w=2048,h=Math.round(w*depth/width),scale=w/width
  const X=(x:number)=>(x+width/2)*scale,Z=(z:number)=>(z+depth/2)*scale
  const tone=grounds[venue],random=seeded(41),court=venue==='street'
  const growthScale=512/w
  const growth=canvasTexture(512,Math.round(h*growthScale),g=>{
    g.scale(growthScale,growthScale)
    const level=(value:number)=>{g.fillStyle=`rgb(${value},${value},${value})`}
    level(court?0:venue==='park'?150:0)
    g.fillRect(0,0,w,h)
    if (venue==='park') {
      // Taller meadow away from the lines.
      g.filter='blur(14px)'
      level(235)
      g.fillRect(0,Z(-f.width/2-4.4),w,2.6*scale)
      g.fillRect(0,Z(f.width/2+2),w,h)
      g.fillRect(0,0,w,Z(-f.width/2-9.4))
      g.filter='none'
    }
    if (!court) {
      level(108)
      g.fillRect(X(-f.length/2-1.2),Z(-f.width/2-1.2),(f.length+2.4)*scale,(f.width+2.4)*scale)
      g.filter='blur(12px)'
      level(20)
      for (const side of [-1,1]) {
        g.beginPath()
        g.ellipse(X(side*(f.length/2-.7)),Z(0),1.5*scale,f.goal*.36*scale,0,0,6.3)
        g.fill()
      }
      g.filter='none'
    }
    level(0)
    if (venue==='park') g.fillRect(0,Z(-f.width/2-7.6),w,2.5*scale)
  },false)
  const color=canvasTexture(w,h,g=>{
    g.fillStyle=tone.outer
    g.fillRect(0,0,w,h)
    const blotch=(count:number,fill:string,min:number,max:number,alpha:number)=>{
      for (let i=0;i<count;i++) {
        const x=random()*w,y=random()*h,r=(min+random()*(max-min))*scale
        const soft=g.createRadialGradient(x,y,0,x,y,r)
        soft.addColorStop(0,fill)
        soft.addColorStop(1,'rgba(0,0,0,0)')
        g.globalAlpha=alpha*(.4+random()*.6)
        g.fillStyle=soft
        g.fillRect(x-r,y-r,r*2,r*2)
      }
      g.globalAlpha=1
    }
    if (court) {
      // Paving stones around the court.
      for (let y=0,row=0;y<h;y+=.62*scale,row++) for (let x=-(row%2)*.55*scale;x<w;x+=1.1*scale) {
        g.fillStyle=['#c6ae90','#b89d80','#ccb799','#ad9278','#bfa587'][Math.floor(random()*5)]
        g.fillRect(x+1,y+1,1.1*scale-2,.62*scale-2)
      }
    } else if (venue==='waterfront') {
      for (let y=0;y<h;y+=.34*scale) {
        g.fillStyle=['#c79f70','#b88f62','#d0ab7c','#bd9568'][Math.floor(random()*4)]
        g.fillRect(0,y,w,.34*scale-1.4)
        g.fillStyle='rgba(74,48,30,.35)'
        for (let x=random()*3*scale;x<w;x+=(2.6+random())*scale) g.fillRect(x,y,1.6,.34*scale)
      }
    } else {
      blotch(150,'#79b04c',1.5,6,.55)
      blotch(120,'#2f6838',1.5,5,.55)
      g.fillStyle='#d2ac78'
      g.fillRect(0,Z(-f.width/2-7.6),w,2.5*scale)
      for (let i=0;i<900;i++) {
        g.fillStyle=random()>.5?'rgba(255,233,190,.5)':'rgba(120,80,48,.35)'
        g.fillRect(random()*w,Z(-f.width/2-7.6+random()*2.5),2+random()*3,1.5+random()*2)
      }
    }
    const margin=court?1.5:venue==='waterfront'?1.9:1
    const left=X(-f.length/2-margin),top=Z(-f.width/2-margin)
    const pw=(f.length+margin*2)*scale,ph=(f.width+margin*2)*scale
    g.save()
    g.beginPath()
    g.roundRect(left,top,pw,ph,court?6:16)
    g.clip()
    g.fillStyle=tone.base
    g.fillRect(left,top,pw,ph)
    if (court) {
      g.fillStyle='#c4623f'
      for (const side of [-1,1]) g.fillRect(side<0?left:X(f.length/2-3.1),Z(-f.goal*1.54),(3.1+margin)*scale,f.goal*3.08*scale)
      g.fillStyle='#d9a441'
      g.beginPath()
      g.arc(X(0),Z(0),3.1*scale,0,6.3)
      g.fill()
    } else {
      const bands=Math.round(f.length/3.6)
      for (let i=0;i<bands;i+=2) {
        g.fillStyle=tone.alt
        g.fillRect(X(-f.length/2+i*f.length/bands),top,f.length/bands*scale,ph)
      }
    }
    g.restore()
    g.save()
    g.beginPath()
    g.rect(left,top,pw,ph)
    g.clip()
    blotch(110,court?'#7fa2a6':tone.tip,1,4.6,court?.25:.30)
    blotch(110,tone.deep,1,4.4,.42)
    if (venue==='park') {
      // Mown grass fades into the meadow. From a high camera a hard edge reads as a dark band.
      g.filter='blur(16px)'
      g.strokeStyle=tone.outer
      g.lineWidth=.9*scale
      g.strokeRect(left,top,pw,ph)
      g.filter='none'
    }
    if (!court) {
      for (const side of [-1,1]) {
        const x=X(side*(f.length/2-.6)),y=Z(0),r=2.4*scale
        g.save()
        g.translate(x,y)
        g.scale(1,f.goal*.17)
        const wear=g.createRadialGradient(0,0,r*.12,0,0,r)
        wear.addColorStop(0,tone.soil)
        wear.addColorStop(1,'rgba(0,0,0,0)')
        g.globalAlpha=.85
        g.fillStyle=wear
        g.fillRect(-r,-r,r*2,r*2)
        g.restore()
      }
      for (let i=0;i<34;i++) {
        g.save()
        g.globalAlpha=.25+random()*.3
        g.fillStyle=tone.soil
        g.translate(X((random()-.5)*f.length*.9),Z((random()-.5)*f.width*.86))
        for (let k=0;k<9;k++) g.fillRect((random()-.5)*1.8*scale,(random()-.5)*.5*scale,(.1+random()*.4)*scale,2+random()*2)
        g.restore()
      }
    } else {
      g.strokeStyle='rgba(28,46,56,.5)'
      g.lineWidth=1.5
      for (let i=0;i<9;i++) {
        let x=X((random()-.5)*f.length),y=Z((random()-.5)*f.width)
        g.beginPath()
        g.moveTo(x,y)
        for (let k=0;k<9;k++) g.lineTo(x+=(random()-.4)*.7*scale,y+=(random()-.5)*.6*scale)
        g.stroke()
      }
    }
    g.restore()
    // Short strokes give the ground a drawn grain.
    for (let i=0;i<30000;i++) {
      const x=random()*w,y=random()*h
      g.fillStyle=random()<.5?'rgba(14,46,40,.20)':court?'rgba(255,246,220,.12)':'rgba(226,240,140,.20)'
      g.fillRect(x,y,court?1.5:1.6,court?1.5:3+random()*6)
    }
    // Chalk, laid in overlapping dabs so it looks rolled on by hand.
    const lw=(f.length>60?.15:.125)*scale
    const chalk=(path:()=>void)=>{
      for (const [alpha,size] of [[.55,1.35],[.95,.8]]) {
        g.globalAlpha=alpha
        g.lineWidth=lw*size
        g.strokeStyle=tone.line
        g.beginPath()
        path()
        g.stroke()
      }
      g.globalAlpha=1
    }
    const l=f.length/2,d=f.width/2
    chalk(()=>g.rect(X(-l),Z(-d),f.length*scale,f.width*scale))
    chalk(()=>{g.moveTo(X(0),Z(-d));g.lineTo(X(0),Z(d))})
    chalk(()=>g.arc(X(0),Z(0),3.1*scale,0,Math.PI*2))
    g.fillStyle=tone.line
    g.beginPath()
    g.arc(X(0),Z(0),.17*scale,0,6.3)
    g.fill()
    for (const side of [-1,1]) {
      for (const box of [1,2]) {
        const bw=f.goal*box*.77,bd=1.5*box
        chalk(()=>g.rect(X(side<0?-l:l-bd),Z(-bw),bd*scale,bw*2*scale))
      }
      for (const end of [-1,1]) chalk(()=>g.arc(X(side*l),Z(end*d),.8*scale,
        side<0?(end<0?0:-Math.PI/2):(end<0?Math.PI/2:Math.PI),side<0?(end<0?Math.PI/2:0):(end<0?Math.PI:Math.PI*1.5)))
    }
    for (let i=0;i<2600;i++) {
      g.fillStyle=court?'rgba(70,100,112,.5)':'rgba(74,132,62,.55)'
      const along=random(),onSide=random()<.6
      const x=onSide?X((along-.5)*f.length):X((random()<.5?-l:l)+(random()-.5)*.1)
      const y=onSide?Z((random()<.5?-d:d)+(random()-.5)*.1):Z((along-.5)*f.width)
      g.fillRect(x,y,1+random()*2,2+random()*2)
    }
  })
  return {color,growth,width,depth,half:new T.Vector2(f.length/2,f.width/2)}
}

function grainTexture() {
  const random=seeded(7)
  const texture=canvasTexture(256,256,g=>{
    g.fillStyle='rgb(150,150,150)'
    g.fillRect(0,0,256,256)
    for (let i=0;i<2600;i++) {
      const x=random()*256,y=random()*256,length=5+random()*13,lean=(random()-.5)*7
      const light=random()
      g.strokeStyle=light>.5?`rgba(255,255,255,${.10+random()*.22})`:`rgba(20,20,20,${.10+random()*.20})`
      g.lineWidth=1+random()
      g.beginPath()
      g.moveTo(x,y)
      g.lineTo(x+lean,y-length)
      g.stroke()
    }
  },false)
  texture.wrapS=texture.wrapT=T.RepeatWrapping
  texture.anisotropy=4
  return texture
}

export function turfGround(maps:TurfMaps,venue:Venue) {
  const material=new T.MeshLambertMaterial({map:maps.color})
  const grain={value:grainTexture()}
  const court={value:venue==='street'?1:0}
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,climate,{uHalf:{value:maps.half},uGrain:grain,uCourt:court})
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>','#include <common>\nvarying vec2 vGround;')
      .replace('#include <begin_vertex>','#include <begin_vertex>\nvGround=(modelMatrix*vec4(position,1.0)).xz;')
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>',`#include <common>\nvarying vec2 vGround;uniform sampler2D uGrain;uniform float uCourt;${shadeGlsl}`)
      .replace('#include <map_fragment>',`#include <map_fragment>
        float grain=texture2D(uGrain,vGround/2.7).r*0.6+texture2D(uGrain,vGround.yx/7.1).r*0.4;
        diffuseColor.rgb*=mix(1.0,0.42+grain,mix(0.95,0.35,uCourt));
        diffuseColor.rgb*=outdoorShade(vGround);
        float drift=smoothstep(0.30,0.70,texture2D(uGrain,vGround/19.0).r+uSnow*0.55-0.25);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.86,0.92,0.98),uSnow*drift*0.80);`)
  }
  material.addEventListener('dispose',()=>{grain.value.dispose();maps.growth.dispose()})
  const mesh=new T.Mesh(new T.PlaneGeometry(maps.width,maps.depth),material)
  mesh.rotation.x=-Math.PI/2
  mesh.receiveShadow=true
  return mesh
}

/** A patch of blades that wraps around the camera's focus, so density stays high on any pitch size. */
export function grassField(maps:TurfMaps,count:number) {
  const random=seeded(65)
  const position:number[]=[],index:number[]=[]
  for (let blade=0;blade<5;blade++) {
    const a=blade*2.399,r=.035+random()*.13,x=Math.cos(a)*r,z=Math.sin(a)*r
    const turn=random()*Math.PI,wide=.013+random()*.009,tall=.68+random()*.5
    const cx=Math.cos(turn)*wide,cz=Math.sin(turn)*wide,lean=(random()-.5)*.30,leanZ=(random()-.5)*.24
    const start=position.length/3
    position.push(x-cx,0,z-cz, x+cx,0,z+cz,
      x-cx*.8+lean*.3,tall*.55,z-cz*.8+leanZ*.3, x+cx*.8+lean*.3,tall*.55,z+cz*.8+leanZ*.3,
      x+lean,tall,z+leanZ)
    index.push(start,start+1,start+2,start+1,start+3,start+2,start+2,start+3,start+4)
  }
  const geometry=new T.InstancedBufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(position,3))
  geometry.setAttribute('normal',new T.Float32BufferAttribute(position.map((_,i)=>i%3===1?1:0),3))
  geometry.setIndex(index)
  const seeds=new Float32Array(count*4)
  for (let i=0;i<seeds.length;i++) seeds[i]=random()
  geometry.setAttribute('seed',new T.InstancedBufferAttribute(seeds,4))
  geometry.instanceCount=count
  const material=new T.MeshLambertMaterial({side:T.DoubleSide})
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,climate,{
      uHalf:{value:maps.half},uTurf:{value:maps.color},uGrowth:{value:maps.growth},
      uSize:{value:new T.Vector2(maps.width,maps.depth)},uPatch:{value:new T.Vector2(46,34)},
    })
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>',`#include <common>
        attribute vec4 seed;
        varying vec3 vBlade;
        uniform sampler2D uTurf,uGrowth;
        uniform vec2 uCenter,uSize,uPatch;
        uniform vec3 uPushers[${maxPushers}];
        ${shadeGlsl}`)
      .replace('#include <begin_vertex>',`
        vec2 home=seed.xy*uPatch;
        vec2 root=uCenter+mod(home-uCenter+uPatch*0.5,uPatch)-uPatch*0.5;
        vec2 sheet=root/uSize+0.5;
        sheet.y=1.0-sheet.y;
        float inside=step(0.0,sheet.x)*step(sheet.x,1.0)*step(0.0,sheet.y)*step(sheet.y,1.0);
        float growth=textureLod(uGrowth,sheet,0.0).r*inside;
        vec2 rim=abs(root-uCenter)/(uPatch*0.5);
        growth*=1.0-smoothstep(0.80,1.0,max(rim.x,rim.y));
        float tall=growth*(0.22+0.24*seed.z*seed.z+0.07*seed.w)*mix(1.0,0.55,uSnow);
        float spin=seed.w*6.283;
        mat2 turn=mat2(cos(spin),-sin(spin),sin(spin),cos(spin));
        vec3 transformed=vec3(0.0);
        transformed.xz=root+turn*position.xz*(0.9+seed.z*0.5);
        transformed.y=position.y*tall;
        float bend=position.y*position.y*tall;
        float gust=sin(root.x*0.33+root.y*0.21-uTime*1.7)*0.5+0.5;
        gust*=sin(root.x*0.11-root.y*0.17-uTime*0.6)*0.5+0.5;
        transformed.x+=bend*(0.25+gust*1.15+sin(uTime*4.0+seed.w*20.0)*0.12);
        transformed.z+=bend*gust*0.35;
        for (int i=0;i<${maxPushers};i++) {
          vec2 away=transformed.xz-uPushers[i].xz;
          float near=1.0-smoothstep(0.0,uPushers[i].y,length(away));
          transformed.xz+=normalize(away+0.0001)*near*bend*1.8;
          transformed.y*=1.0-near*0.70;
        }
        if (growth<0.04) transformed=vec3(0.0,-9.0,0.0);
        vec3 ground=textureLod(uTurf,sheet,0.0).rgb;
        float chalk=smoothstep(0.55,0.80,ground.b);
        vec3 tip=mix(ground*(1.30+gust*0.45)+vec3(0.050,0.055,0.0)*(0.5+seed.z),ground,chalk);
        vBlade=mix(ground*0.58,tip,position.y)*(0.84+0.32*seed.z)*outdoorShade(root);
        vBlade=mix(vBlade,vec3(0.86,0.92,0.98),uSnow*0.75*position.y);`)
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>','#include <common>\nvarying vec3 vBlade;')
      .replace('#include <color_fragment>','diffuseColor.rgb*=vBlade;')
      .replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')
  }
  const mesh=new T.Mesh(geometry,material)
  mesh.frustumCulled=false
  mesh.receiveShadow=true
  return mesh
}

let leafSheet:T.CanvasTexture|undefined
function leaves() {
  if (leafSheet) return leafSheet
  const random=seeded(12)
  leafSheet=canvasTexture(256,256,g=>{
    for (let i=0;i<64;i++) {
      const a=random()*6.283,d=Math.sqrt(random())*88
      const x=128+Math.cos(a)*d,y=128+Math.sin(a)*d,size=17+random()*13
      const light=190+random()*65
      g.save()
      g.translate(x,y)
      g.rotate(a+random()*1.6)
      g.fillStyle=`rgb(${light},${light},${light*.94})`
      g.beginPath()
      g.moveTo(-size,0)
      g.quadraticCurveTo(0,-size*.72,size,0)
      g.quadraticCurveTo(0,size*.72,-size,0)
      g.fill()
      g.strokeStyle='rgba(60,70,60,.35)'
      g.lineWidth=1.6
      g.beginPath()
      g.moveTo(-size*.8,0)
      g.lineTo(size*.8,0)
      g.stroke()
      g.restore()
    }
  })
  return leafSheet
}

/** Leaf cards share the crown's rounded normals, so the toon ramp shades the tree as one mass. */
function leafMaterial() {
  const material=new T.MeshLambertMaterial({map:leaves(),alphaTest:.45,side:T.DoubleSide,vertexColors:true})
  material.onBeforeCompile=shader=>{
    Object.assign(shader.uniforms,{uTime:climate.uTime,uSnow:climate.uSnow})
    shader.vertexShader=shader.vertexShader
      .replace('#include <common>','#include <common>\nuniform float uTime;varying float vUp;')
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        vUp=normal.y;
        float phase=instanceMatrix[3].x*0.6+instanceMatrix[3].z;
        transformed.x+=(sin(uTime*1.3+phase+position.y)*0.05+sin(uTime*3.1+position.x*4.0+position.z*3.0)*0.025)*position.y*0.4;`)
    shader.fragmentShader=shader.fragmentShader
      .replace('#include <common>','#include <common>\nuniform float uSnow;varying float vUp;')
      .replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')
      .replace('#include <opaque_fragment>',`
        float tone=dot(outgoingLight,vec3(0.3,0.6,0.1));
        // Keep a painted three-step falloff.
        outgoingLight*=mix(1.0,0.72+0.46*smoothstep(0.10,0.17,tone)+0.22*smoothstep(0.30,0.40,tone),0.8);
        outgoingLight=mix(outgoingLight,vec3(0.80,0.87,0.95)*(0.35+tone*1.6),uSnow*smoothstep(0.15,0.75,vUp));
        #include <opaque_fragment>`)
  }
  return material
}

type Crown=[x:number,y:number,z:number,r:number]
const treeShapes:Crown[][]=[
  [[0,3.9,0,1.55],[-1.25,3.3,.2,1.15],[1.2,3.35,-.1,1.2],[.25,3.05,1.05,1.05],[-.2,3.2,-1.1,1.1],[.35,4.9,-.1,1.0]],
  [[0,3.7,0,1.35],[-.85,4.5,.2,1.15],[.9,4.3,-.2,1.15],[0,5.5,0,1.05],[.7,3.2,.8,.9],[-.8,3.1,-.6,.95]],
  [[-.5,3.4,0,1.45],[1.1,3.6,.2,1.3],[2.1,3.1,0,.95],[-1.8,3.0,.1,1.0],[.3,4.5,-.2,1.15],[.2,2.9,.95,.95]],
]
function treeGeometry(shape:Crown[],seed:number) {
  const random=seeded(seed)
  const wood=new Sculpt(),bark=new T.Color(0x7a4f36),shadow=new T.Color(0x4c3228)
  const color=(p:T.Vector3,out:T.Color)=>{ out.lerpColors(bark,shadow,T.MathUtils.smoothstep(p.y,1.7,3.6)) }
  wood.add(tube([v(0,-.1,0),v(.03,.35,0),v(-.05,1.3,.03),v(.04,2.3,0),v(0,3.3,0)],[.40,.25,.20,.165,.09],8),{color})
  for (let i=0;i<5;i++) {
    const a=i*1.257+.4
    wood.add(tube([v(0,.24,0),v(Math.cos(a)*.27,.09,Math.sin(a)*.27),v(Math.cos(a)*.56,-.07,Math.sin(a)*.56)],[.15,.10,.03],5),{color:bark})
  }
  for (const [x,y,z] of shape.slice(1)) wood.add(tube([v(0,1.75+random()*.5,0),v(x*.45,y*.72,z*.45),v(x*.9,y,z*.9)],[.105,.07,.03],5),{color})
  const position:number[]=[],normal:number[]=[],uv:number[]=[],colors:number[]=[],index:number[]=[]
  const heart=new T.Vector3(...shape.reduce((sum,[x,y,z])=>[sum[0]+x/shape.length,sum[1]+y/shape.length,sum[2]+z/shape.length],[0,0,0]) as [number,number,number])
  const q=new T.Quaternion(),corner=new T.Vector3(),p=new T.Vector3(),n=new T.Vector3(),facing=new T.Vector3()
  for (const [cx,cy,cz,r] of shape) {
    const cards=Math.round(17*r*r+7)
    for (let i=0;i<cards;i++) {
      const y=1-2*(i+.5)/cards,ring=Math.sqrt(1-y*y),a=i*2.399+random()*.4
      n.set(Math.cos(a)*ring,y,Math.sin(a)*ring)
      const depth=.70+random()*.28
      p.set(cx,cy,cz).addScaledVector(n,r*depth)
      facing.copy(n).add(v(random()-.5,random()-.3,random()-.5)).normalize()
      q.setFromUnitVectors(new T.Vector3(0,0,1),facing)
      const size=.50+random()*.24,start=position.length/3,roll=random()*6.283
      const shade=(.55+.45*T.MathUtils.smoothstep(p.y,heart.y-1.5,heart.y+1.3))*(.86+random()*.24)
      for (const [u,w] of [[-1,-1],[1,-1],[1,1],[-1,1]]) {
        corner.set((u*Math.cos(roll)-w*Math.sin(roll))*size,(u*Math.sin(roll)+w*Math.cos(roll))*size,0).applyQuaternion(q).add(p)
        position.push(corner.x,corner.y,corner.z)
        const round=corner.clone().sub(heart).normalize().multiplyScalar(.6).addScaledVector(n,.6).normalize()
        normal.push(round.x,round.y,round.z)
        uv.push(u*.5+.5,w*.5+.5)
        colors.push(shade,shade,shade)
      }
      index.push(start,start+1,start+2,start,start+2,start+3)
    }
  }
  const crown=new T.BufferGeometry()
  for (const [name,data,size] of [['position',position,3],['normal',normal,3],['uv',uv,2],['color',colors,3]] as const) {
    crown.setAttribute(name,new T.Float32BufferAttribute(data,size))
  }
  crown.setIndex(index)
  return {wood:wood.build(),crown}
}

export type TreeSpot={x:number;z:number;scale:number;warm?:boolean;kind?:number}
const greens=[0x5a9540,0x7ba63f,0x3f7f48,0x93ae43],ambers=[0xe3a53a,0xd98436,0xc2ab40]
export function addTrees(group:T.Group,spots:TreeSpot[]) {
  const pose=new T.Object3D(),tint=new T.Color()
  treeShapes.forEach((shape,kind)=>{
    const own=spots.filter((spot,i)=>(spot.kind??i)%treeShapes.length===kind)
    if (!own.length) return
    const {wood,crown}=treeGeometry(shape,31+kind*7)
    const trunks=new T.InstancedMesh(wood,new T.MeshLambertMaterial({vertexColors:true}),own.length)
    const foliage=new T.InstancedMesh(crown,leafMaterial(),own.length)
    own.forEach((spot,i)=>{
      pose.position.set(spot.x,0,spot.z)
      pose.rotation.y=spot.x*1.7+spot.z*.9
      pose.scale.set(spot.scale,spot.scale*(1+.12*Math.sin(spot.x*3)),spot.scale)
      pose.updateMatrix()
      trunks.setMatrixAt(i,pose.matrix)
      foliage.setMatrixAt(i,pose.matrix)
      const tones=spot.warm?ambers:greens
      foliage.setColorAt(i,tint.set(tones[Math.abs(Math.round(spot.x*3+spot.z))%tones.length]))
    })
    trunks.castShadow=foliage.castShadow=true
    trunks.receiveShadow=true
    group.add(trunks,foliage)
  })
}

/** Wildflowers and seed heads scattered inside strips [x0,x1,z0,z1]. */
export function addFlowers(group:T.Group,strips:[number,number,number,number][],perMetre=1.5) {
  const random=seeded(83)
  // Thousands of these are drawn, so each petal is only eight triangles.
  const flower=new Sculpt(),petal=new T.OctahedronGeometry(1)
  flower.add(tube([v(0,0,0),v(.015,.14,0),v(0,.27,0)],[.008,.007,.005],3),{color:0x4f8a3c})
  for (let i=0;i<5;i++) {
    const a=i*1.257
    flower.add(petal,{at:place(Math.cos(a)*.044,.285,Math.sin(a)*.044,.040,.014,.040,0,a)})
  }
  flower.add(petal,{at:place(0,.296,0,.024,.016,.024)})
  const geometry=flower.build()
  const spots:[number,number][]=[]
  for (const [x0,x1,z0,z1] of strips) {
    const clumps=Math.round((x1-x0)*(z1-z0)*perMetre/5)
    for (let i=0;i<clumps;i++) {
      const x=T.MathUtils.lerp(x0,x1,random()),z=T.MathUtils.lerp(z0,z1,random())
      for (let k=0;k<5;k++) spots.push([x+(random()-.5)*.8,z+(random()-.5)*.5])
    }
  }
  if (!spots.length) return
  const mesh=new T.InstancedMesh(geometry,new T.MeshLambertMaterial({vertexColors:true}),spots.length)
  const pose=new T.Object3D(),tint=new T.Color(),petals=[0xffffff,0xffe07a,0xff9ab0,0xfff0d0,0xc9a2f0,0xff7a66]
  spots.forEach(([x,z],i)=>{
    pose.position.set(x,0,z)
    pose.rotation.set((random()-.5)*.35,random()*6,(random()-.5)*.35)
    pose.scale.setScalar(.8+random()*.75)
    pose.updateMatrix()
    mesh.setMatrixAt(i,pose.matrix)
    mesh.setColorAt(i,tint.set(petals[Math.floor(i/5)%petals.length]))
  })
  group.add(mesh)
}

export function skyDome() {
  const material=new T.ShaderMaterial({
    side:T.BackSide,depthWrite:false,fog:false,
    uniforms:{
      dusk:climate.uDusk,time:climate.uTime,gloom:climate.uWet,
      zenithDay:{value:new T.Color()},zenithNight:{value:new T.Color(0x131f3c)},
      hazeDay:{value:new T.Color()},hazeNight:{value:new T.Color(0x936475)},
    },
    vertexShader:`
      varying vec3 skyDirection;
      void main() {
        skyDirection=normalize(position);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
      }`,
    fragmentShader:`
      uniform float dusk,time,gloom;
      uniform vec3 zenithDay,zenithNight,hazeDay,hazeNight;
      varying vec3 skyDirection;
      float hash(vec2 p) { return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float noise(vec2 p) {
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.0-2.0*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
      }
      float puff(vec2 p) {
        return noise(p)*0.52+noise(p*2.1+3.7)*0.27+noise(p*4.3+9.1)*0.14+noise(p*8.7)*0.07;
      }
      void main() {
        vec3 d=normalize(skyDirection);
        vec3 horizon=mix(hazeDay,hazeNight,dusk);
        vec3 zenith=mix(zenithDay,zenithNight,dusk);
        vec3 color=mix(horizon,zenith,smoothstep(-0.02,0.24,d.y));
        // Stacked cumulus: flat bases, bright tops, a warm rim.
        vec2 p=vec2(atan(d.x,-d.z)*3.4+time*0.006,d.y*8.0);
        float body=puff(p);
        float above=puff(p+vec2(-0.10,0.24));
        float band=smoothstep(0.015,0.10,d.y)*(1.0-smoothstep(0.38,0.75,d.y));
        float cloud=smoothstep(0.50,0.56,body)*band;
        float top=smoothstep(-0.02,0.10,body-above);
        vec3 lit=mix(mix(vec3(1.0,0.74,0.52),vec3(1.0,0.98,0.93),top),vec3(0.20,0.22,0.36)+hazeNight*0.25*top,dusk);
        color=mix(color,lit,cloud*0.92);
        vec2 cell=floor(d.xy*170.0);
        color+=step(0.9965,hash(cell))*dusk*(1.0-cloud)*smoothstep(0.08,0.3,d.y)*0.8;
        color=mix(color,vec3(dot(color,vec3(0.3,0.5,0.2)))*0.86,gloom*0.65);
        gl_FragColor=vec4(color,1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })
  const sky=new T.Mesh(new T.SphereGeometry(125,32,16),material)
  sky.frustumCulled=false
  sky.renderOrder=-10
  return sky
}
