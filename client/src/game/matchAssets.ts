import * as T from 'three'
import {formats,type Pitch} from '../../../shared/formats'
import type {Ball,Match} from '../../../shared/types'
import {Sculpt,tube,v} from './sculpt'
import {rimToon,underfoot} from './vfx'

const navyPanel=[30,58,74],creamPanel=[255,249,232],seamTone=[58,66,74]
/** Classic 32-panel ball, painted from the true truncated-icosahedron layout. */
/** Works the panels out row by row: `paint` has to run to its end before the ball is shown. */
function ballTexture() {
  const width=1024,height=512
  const canvas=document.createElement('canvas')
  canvas.width=width
  canvas.height=height
  const g=canvas.getContext('2d')!
  const image=g.createImageData(width,height)
  const unique=(geometry:T.BufferGeometry)=>{
    const list:T.Vector3[]=[],source=geometry.getAttribute('position')
    for (let i=0;i<source.count;i++) {
      const p=new T.Vector3().fromBufferAttribute(source,i).normalize()
      if (list.every(q=>q.distanceToSquared(p)>.01)) list.push(p)
    }
    return list
  }
  const pentagons=unique(new T.IcosahedronGeometry(1)),hexagons=unique(new T.DodecahedronGeometry(1))
  // Face distances of a truncated icosahedron, relative to its circumradius.
  const panels=Float64Array.from([...pentagons.map(p=>[p.x,p.y,p.z,1/.9393,1]),...hexagons.map(p=>[p.x,p.y,p.z,1/.9150,0])].flat())
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  texture.anisotropy=8
  function* paint():Generator<void> {
    for (let y=0;y<height;y++) {
      if (y%32===31) yield
      const polar=(y+.5)/height*Math.PI,ring=Math.sin(polar),dy=Math.cos(polar)
      for (let x=0;x<width;x++) {
        const a=(x+.5)/width*Math.PI*2,dx=-Math.cos(a)*ring,dz=Math.sin(a)*ring
        let best=0,second=0,dark=0
        for (let k=0;k<panels.length;k+=5) {
          const d=(dx*panels[k]+dy*panels[k+1]+dz*panels[k+2])*panels[k+3]
          if (d>best) {second=best;best=d;dark=panels[k+4]}
          else if (d>second) second=d
        }
        const gap=best-second,i=(y*width+x)*4
        const seam=T.MathUtils.smoothstep(gap,.004,.013),puff=.90+.10*T.MathUtils.smoothstep(gap,.0,.07)
        const tone=dark?navyPanel:creamPanel
        for (let k=0;k<3;k++) image.data[i+k]=T.MathUtils.lerp(seamTone[k],tone[k]*puff,seam)
        image.data[i+3]=255
      }
    }
    g.putImageData(image,0,0)
    texture.needsUpdate=true
  }
  return {texture,paint}
}

export function football() {
  const group=new T.Group()
  const geometry=new T.SphereGeometry(.33,32,24)
  const {texture:map,paint}=ballTexture(),material=new T.MeshStandardMaterial({map,roughness:.38})
  const shell=new T.Mesh(geometry,material)
  shell.castShadow=true
  const outline=new T.Mesh(geometry,new T.MeshBasicMaterial({color:0x1b2026,side:T.BackSide}))
  outline.scale.setScalar(1.075)
  group.add(shell,outline)
  return {group,material,paint:paint()}
}

function netTexture() {
  const canvas=document.createElement('canvas')
  canvas.width=canvas.height=128
  const g=canvas.getContext('2d')!
  g.strokeStyle='#fff'
  g.lineWidth=5
  g.lineCap='round'
  // Hexagonal mesh that tiles on the square.
  for (const ox of [-128,0,128]) for (const oy of [-128,0,128]) for (const [x,y] of [[0,0],[64,64]]) {
    g.beginPath()
    g.moveTo(ox+x-32,oy+y-21);g.lineTo(ox+x,oy+y-43);g.lineTo(ox+x+32,oy+y-21)
    g.lineTo(ox+x+32,oy+y+21);g.lineTo(ox+x,oy+y+43);g.lineTo(ox+x-32,oy+y+21);g.closePath()
    g.moveTo(ox+x,oy+y+43);g.lineTo(ox+x,oy+y+64)
    g.stroke()
  }
  const texture=new T.CanvasTexture(canvas)
  texture.wrapS=texture.wrapT=T.RepeatWrapping
  texture.anisotropy=8
  return texture
}

const goalHeight=2.72
/** Goal frame plus a net that stretches where the ball hits it. */
export class Goal {
  readonly group=new T.Group()
  private hit={value:new T.Vector4()}
  private strength=0
  private speed=0

  constructor(private f:Pitch,private side:number) {
    const x=f.length/2*side,z=f.goal/2,h=goalHeight,top=x+side*.62,back=x+side*1.62
    const s=new Sculpt(),white=0xfffaf0,grey=0xc9d0cc
    const bar=(points:T.Vector3[],r:number,color=white)=>s.add(tube(points,r,12),{color,data:[1,0]})
    for (const end of [-z,z]) {
      bar([v(x,-.05,end),v(x,h,end)],.092)
      s.ball(x,h,end,.094,.094,.094,white)
      bar([v(x,h,end),v(top,h,end)],.045,grey)
      bar([v(top,h,end),v(back,.05,end)],.045,grey)
      bar([v(x,.05,end),v(back,.05,end)],.045,grey)
    }
    bar([v(x,h,-z),v(x,h,z)],.092)
    bar([v(top,h,-z),v(top,h,z)],.040,grey)
    bar([v(back,.05,-z),v(back,.05,z)],.045,grey)
    for (const end of [-z*.7,0,z*.7]) s.box(back+side*.12,.12,end,.34,.24,.62,0x3b4a4f)
    this.group.add(s.mesh(rimToon({vertexColors:true})))

    const position:number[]=[],uv:number[]=[],index:number[]=[],cell=.42
    const sheet=(a:T.Vector3,b:T.Vector3,c:T.Vector3,d:T.Vector3,columns:number,rows:number)=>{
      const start=position.length/3,wide=a.distanceTo(b)/cell,tall=a.distanceTo(d)/cell
      for (let r=0;r<=rows;r++) for (let q=0;q<=columns;q++) {
        const p=a.clone().lerp(b,q/columns).lerp(d.clone().lerp(c,q/columns),r/rows)
        position.push(p.x,p.y,p.z)
        uv.push(q/columns*wide,r/rows*tall)
      }
      for (let r=0;r<rows;r++) for (let q=0;q<columns;q++) {
        const i=start+r*(columns+1)+q
        index.push(i,i+1,i+columns+1,i+1,i+columns+2,i+columns+1)
      }
    }
    sheet(v(back,.03,-z),v(back,.03,z),v(top,h,z),v(top,h,-z),30,16)
    sheet(v(x,h,-z),v(x,h,z),v(top,h,z),v(top,h,-z),30,4)
    for (const end of [-z,z]) sheet(v(x,.03,end),v(back,.03,end),v(top,h,end),v(x,h,end),9,14)
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(position,3))
    geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    geometry.setIndex(index)
    const material=new T.MeshBasicMaterial({map:netTexture(),color:0xf4f2e6,transparent:true,opacity:.80,side:T.DoubleSide,depthWrite:false})
    material.onBeforeCompile=shader=>{
      shader.uniforms.uHit=this.hit
      shader.vertexShader=shader.vertexShader
        .replace('#include <common>','#include <common>\nuniform vec4 uHit;')
        .replace('#include <begin_vertex>',`#include <begin_vertex>
          float pull=exp(-dot(transformed-uHit.xyz,transformed-uHit.xyz)*0.85);
          float loose=smoothstep(0.0,0.5,transformed.y)*smoothstep(0.05,0.5,abs(transformed.x)-${(f.length/2).toFixed(2)});
          transformed.x+=pull*uHit.w*${side.toFixed(1)}*loose;`)
    }
    const net=new T.Mesh(geometry,material)
    net.renderOrder=3
    this.group.add(net)
  }

  update(ball:{x:number;y:number;z:number},dt:number) {
    const depth=ball.x*this.side-this.f.length/2
    const inside=depth>.45 && Math.abs(ball.z)<this.f.goal/2 && ball.y<goalHeight
    if (inside) this.hit.value.set(ball.x,ball.y,ball.z,this.hit.value.w)
    const target=inside?Math.min(.75,(depth-.45)*.8):0,h=Math.min(dt,.03)
    this.speed+=((target-this.strength)*190-this.speed*10)*h
    this.strength+=this.speed*h
    this.hit.value.w=this.strength
  }
}

/** Carries a scored ball on into the net while the match state holds it at the line. */
export class GoalFlight {
  private time=0
  readonly position=new T.Vector3()
  apply(match:Match,ball:{x:number;y:number;z:number},dt:number,after?:number) {
    const line=formats[match.format].length/2
    const scored=match.event?.kind==='goal' && Math.abs(match.ball.x)>line
    this.time=scored?after??this.time+dt:0
    this.position.set(ball.x,ball.y,ball.z)
    if (!scored) return this.position
    const {vx,vz,vy}=match.ball as Ball,t=this.time,side=Math.sign(match.ball.x)
    const run=Math.min(1.50,Math.abs(vx)*t*.75)
    const settle=T.MathUtils.smoothstep(t,.16,.75)
    this.position.x=match.ball.x+side*(run-settle*.55)
    this.position.z=match.ball.z+vz*Math.min(t,.07)
    const fall=Math.max(.33,match.ball.y+vy*Math.min(t,.12)-7.5*Math.max(0,t-.10)**2)
    this.position.y=fall+(fall<=.33?Math.abs(Math.sin(t*9))*.32*Math.exp(-t*3.2):0)
    return this.position
  }
}

const teamInk=['#0e4f49','#7a2c1b'],teamFill=['#35dcbe','#ff8a5c']
export type FormationMode='kickoff'|'always'|'off'
/** Holographic line-up board laid on the grass: numbered discs joined by the shape of each line. */
export class FormationBoard {
  readonly group=new T.Group()
  mode:FormationMode='kickoff'
  private discs:T.Mesh<T.PlaneGeometry,T.MeshBasicMaterial>[]=[]
  private links:{mesh:T.Mesh<T.PlaneGeometry,T.MeshBasicMaterial>;a:number;b:number}[]=[]
  private clock=9
  private opacity=0

  rebuild(match:Match) {
    this.dispose()
    const f=formats[match.format]
    const plane=new T.PlaneGeometry(1,1)
    for (const player of match.players) {
      const canvas=document.createElement('canvas')
      canvas.width=canvas.height=128
      const g=canvas.getContext('2d')!
      g.fillStyle=teamFill[player.team]
      g.globalAlpha=.22
      g.beginPath();g.arc(64,64,56,0,6.3);g.fill()
      // Two loose chalk passes, like a tactic drawn on the ground.
      g.strokeStyle='#fff8e2'
      for (const [r,x,y,w,a] of [[54,64,64,5,.95],[52,66,63,3,.6]]) {
        g.globalAlpha=a
        g.lineWidth=w
        g.beginPath();g.ellipse(x,y,r,r*.97,.3,.2,6.35);g.stroke()
      }
      g.globalAlpha=1
      g.font='900 40px "Arial Black", Arial, sans-serif'
      g.textAlign='center'
      g.textBaseline='middle'
      g.lineWidth=8
      g.strokeStyle=teamInk[player.team]
      g.fillStyle='#fffaf0'
      const text=player.keeper?'GK':String(player.id%f.count+1)
      g.strokeText(text,64,99,60)
      g.fillText(text,64,99,60)
      const map=new T.CanvasTexture(canvas)
      map.colorSpace=T.SRGBColorSpace
      map.anisotropy=4
      const disc=new T.Mesh(plane,new T.MeshBasicMaterial({map,...underfoot,depthWrite:false,depthTest:false,toneMapped:false}))
      disc.rotation.x=-Math.PI/2
      disc.scale.setScalar(2.1)
      disc.renderOrder=1
      this.discs.push(disc)
      this.group.add(disc)
    }
    const link=(a:number,b:number,team:number)=>{
      const mesh=new T.Mesh(plane,new T.MeshBasicMaterial({color:0xfff8e2,...underfoot,depthWrite:false,depthTest:false,toneMapped:false}))
      mesh.renderOrder=1
      this.links.push({mesh,a,b})
      this.group.add(mesh)
    }
    for (const team of [0,1]) {
      let previous=[team*f.count],slot=1
      for (const size of f.lines) {
        const row=Array.from({length:size},(_,i)=>team*f.count+slot+i)
        slot+=size
        for (let i=1;i<row.length;i++) link(row[i-1],row[i],team)
        // Each player connects to the closest slot in the line behind.
        row.forEach((id,i)=>link(previous[Math.round(i*(previous.length-1)/Math.max(1,row.length-1))],id,team))
        previous=row
      }
    }
  }

  show() { this.clock=0 }

  update(match:Match,dt:number,allowed:boolean) {
    this.clock+=dt
    const on=allowed && (this.mode==='always' || this.mode==='kickoff' && this.clock<3.6)
    this.opacity=T.MathUtils.damp(this.opacity,on?1:0,on?9:4,dt)
    this.group.visible=this.opacity>.02
    if (!this.group.visible) return
    this.discs.forEach((disc,i)=>{
      const p=match.players[i]
      disc.position.set(p.x,.05,p.z)
      disc.material.opacity=this.opacity*.95
      disc.scale.setScalar(2.1*(1.25-.25*Math.min(1,this.clock*3)))
    })
    for (const {mesh,a,b} of this.links) {
      const p=match.players[a],q=match.players[b],dx=q.x-p.x,dz=q.z-p.z
      const length=Math.max(.01,Math.hypot(dx,dz)-2.0)
      mesh.position.set((p.x+q.x)/2,.045,(p.z+q.z)/2)
      mesh.rotation.set(-Math.PI/2,0,-Math.atan2(dz,dx))
      mesh.scale.set(length*Math.min(1,this.clock*2.2),.07,1)
      mesh.material.opacity=this.opacity*.62
    }
  }

  dispose() {
    for (const {geometry,material} of [...this.discs,...this.links.map(link=>link.mesh)]) {
      geometry.dispose()
      material.map?.dispose()
      material.dispose()
    }
    this.discs.length=this.links.length=0
    this.group.clear()
  }
}

/** Team-photo slot for a player on the lobby stage. The first line kneels nobody, it just stands in front. */
export function lineupSlot(index:number,count:number) {
  const rows=count>5?2:1,front=rows===1?count:Math.ceil(count/2)
  const order=(index+count-1)%count
  const row=order<front?0:1,size=row?count-front:front,slot=row?order-front:order
  const x=(slot-(size-1)/2)*(rows===1?1.12:1.02)
  return {x,z:-row*1.05-Math.abs(x)*.12,size:front}
}
