import * as T from 'three'
import {drawKitBadge} from './badges'

const width=512,height=256,torso=192
export interface JerseyDesign {base:number;trim:number;dark:number;number?:number;front?:boolean;pattern:'plain'|'ringer'|'stripe'|'raglan'|'vest'|'keeper'|'referee';badge?:0|1|2}

/**
 * Shirt sheet, 2:1. The top three quarters wrap the torso with the front centred at x=128 and the back at x=384.
 * The bottom strip holds the sleeves on its left half.
 */
export function paintJersey(texture:T.CanvasTexture,design:JerseyDesign) {
  const canvas=texture.image as HTMLCanvasElement
  const g=canvas.getContext('2d')!
  const hex=(value:number,k=1)=>`#${new T.Color(value).multiplyScalar(k).getHexString()}`
  const base=hex(design.base),trim=hex(design.trim)
  g.globalAlpha=1
  g.fillStyle=base
  g.fillRect(0,0,width,height)
  if (design.pattern==='referee') {
    g.fillStyle=hex(design.dark)
    for (let x=8;x<width;x+=32) g.fillRect(x,0,15,torso)
    for (let x=0;x<256;x+=26) g.fillRect(x,torso,12,64)
  } else {
    // School-sports shirts: plain cotton with one simple idea each, so the team colour stays loud.
    const deep=hex(design.base,.80),cream='#fdf4e0'
    const cuff=(y:number,h:number,color:string)=>{ g.fillStyle=color;g.fillRect(0,torso+y,256,h) }
    if (design.pattern==='stripe') {
      g.fillStyle=cream
      g.fillRect(0,72,width,26)
      g.fillStyle=base
      g.fillRect(0,82,width,5)
    } else if (design.pattern==='keeper') {
      // Dark yoke over the shoulders and a panel down each side.
      g.fillStyle=trim
      for (const side of [0,256,512]) {
        g.beginPath();g.moveTo(side-46,0);g.lineTo(side+46,0);g.quadraticCurveTo(side+26,34,side+17,58);g.lineTo(side-17,58);g.quadraticCurveTo(side-26,34,side-46,0);g.fill()
        g.globalAlpha=.55;g.fillRect(side-9,58,18,torso-58);g.globalAlpha=1
      }
      cuff(0,17,trim)
      cuff(56,8,trim)
      g.fillStyle='rgba(20,24,34,.75)'
      g.fillRect(150,168,30,9)
    } else if (design.pattern==='raglan') {
      g.fillStyle=cream
      for (const side of [0,256,512]) {
        g.beginPath();g.moveTo(side-50,0);g.lineTo(side+50,0);g.quadraticCurveTo(side+34,30,side+26,66);g.lineTo(side-26,66);g.quadraticCurveTo(side-34,30,side-50,0);g.fill()
      }
      cuff(0,64,cream)
    } else if (design.pattern==='vest') {
      // Knitted vest over a white school shirt.
      cuff(0,64,cream)
      cuff(48,3,'#d9cfba')
      g.fillStyle=cream
      g.beginPath();g.moveTo(102,0);g.lineTo(154,0);g.lineTo(128,36);g.fill()
      g.strokeStyle=deep
      g.lineWidth=5
      g.beginPath();g.moveTo(100,0);g.lineTo(128,39);g.lineTo(156,0);g.stroke()
      for (const side of [0,256,512]) { g.beginPath();g.moveTo(side-24,4);g.quadraticCurveTo(side-20,40,side-14,62);g.moveTo(side+24,4);g.quadraticCurveTo(side+20,40,side+14,62);g.stroke() }
      g.fillStyle=deep
      g.fillRect(0,torso-15,width,3)
    }
    g.fillStyle=design.pattern==='ringer'?cream:deep
    g.fillRect(0,torso-8,width,design.pattern==='ringer'?5:3)
    if (design.pattern==='ringer'||design.pattern==='stripe') cuff(49,15,cream)
    else if (design.pattern==='plain') cuff(52,3,deep)
  }
  // Folds: soft diagonals give the cloth volume without extra geometry.
  for (const [x,y,tilt] of [[40,150,-.5],[214,152,.5],[70,84,-.9],[190,82,.9],[300,150,-.5],[468,152,.5],[330,80,-.9],[440,82,.9],[128,166,0],[384,168,0]]) {
    g.save()
    g.translate(x,y)
    g.rotate(tilt)
    const fold=g.createLinearGradient(0,-9,0,9)
    fold.addColorStop(0,'rgba(255,255,255,0)')
    fold.addColorStop(.35,'rgba(255,255,255,.07)')
    fold.addColorStop(.55,'rgba(10,20,40,.16)')
    fold.addColorStop(1,'rgba(10,20,40,0)')
    g.fillStyle=fold
    g.beginPath()
    g.ellipse(0,0,34,9,0,0,Math.PI*2)
    g.fill()
    g.restore()
  }
  // A few brush lines at the waist and armpits, like inked cloth.
  g.strokeStyle='rgba(18,28,48,.40)'
  g.lineCap='round'
  for (const center of [128,384]) for (const side of [-1,1]) for (const [x,y,dx,dy,w] of [[92,72,-26,16,3],[96,90,-18,16,2.4],[84,150,-30,-9,3],[78,164,-20,-3,2.2]]) {
    g.lineWidth=w
    g.beginPath()
    g.moveTo(center+side*x,y)
    g.quadraticCurveTo(center+side*(x+dx*.5),y+dy*.2,center+side*(x+dx),y+dy)
    g.stroke()
  }
  if (design.number!==undefined) {
    const text=String(design.number)
    const print=(x:number,y:number,size:number)=>{
      g.save()
      g.translate(x,y)
      g.scale(1.12,1)
      g.font=`900 ${size}px "Arial Black", Arial, sans-serif`
      g.rotate(-.05)
      g.textAlign='center'
      g.textBaseline='middle'
      g.lineJoin='round'
      g.lineWidth=size*.17
      g.strokeStyle=hex(design.dark)
      g.fillStyle='#fff8e6'
      g.strokeText(text,0,0,size*1.5)
      g.fillText(text,0,0,size*1.5)
      g.restore()
    }
    print(384,88,74)
    if (design.front) print(104,70,25)
  }
  if (design.badge!==undefined) drawKitBadge(g,design.badge,143,56,25,28,()=>{texture.needsUpdate=true})
  texture.needsUpdate=true
}

export function jerseyTexture(design:JerseyDesign) {
  const canvas=document.createElement('canvas')
  canvas.width=width
  canvas.height=height
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  texture.anisotropy=8
  paintJersey(texture,design)
  return texture
}
