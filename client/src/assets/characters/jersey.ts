import * as T from 'three'
import {drawKitBadge} from './badges'

const width=512,height=256,torso=192,scale=2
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
  g.setTransform(scale,0,0,scale,0,0)
  g.globalAlpha=1
  g.fillStyle=base
  g.fillRect(0,0,width,height)
  if (design.pattern==='referee') {
    g.fillStyle=hex(design.dark)
    for (let x=8;x<width;x+=32) g.fillRect(x,0,15,torso)
    for (let x=0;x<256;x+=26) g.fillRect(x,torso,12,64)
  } else {
    // School-sports shirts: plain cotton with one simple idea each, so the team colour stays loud.
    const deep=hex(design.base,.80),cream='#f8e8d4'
    const cuff=(y:number,h:number,color:string)=>{ g.fillStyle=color;g.fillRect(0,torso+y,256,h) }
    if (design.pattern==='stripe') {
      g.fillStyle=cream
      g.fillRect(0,72,width,26)
      g.fillStyle=base
      g.fillRect(0,82,width,5)
    } else if (design.pattern==='keeper') {
      // Dark yoke over the shoulders, a little wider than the seam of the sleeve so that its edge is one clean curve.
      g.fillStyle=trim
      for (const side of [0,256,512]) {
        g.beginPath();g.moveTo(side-74,7);g.lineTo(side+74,7);g.bezierCurveTo(side+74,30,side+58,52,side+30,72);g.lineTo(side-30,72);g.bezierCurveTo(side-58,52,side-74,30,side-74,7);g.fill()
      }
      // Su's yoke runs on round the collar.
      if (design.trim===0x2f4c74) { g.fillStyle=trim;g.beginPath();g.moveTo(148,0);g.lineTo(204,9);g.lineTo(564,9);g.lineTo(620,0);g.fill();g.beginPath();g.moveTo(-90,0);g.lineTo(108,0);g.lineTo(52,9);g.lineTo(-90,9);g.fill() }
      cuff(0,14,trim)
      cuff(56,8,trim)
      g.fillStyle='rgba(20,24,34,.75)'
      g.fillRect(150,168,30,9)
    } else if (design.pattern==='raglan') {
      g.fillStyle=cream
      for (const side of [0,256,512]) {
        g.beginPath();g.moveTo(side-88,0);g.lineTo(side+88,0);g.quadraticCurveTo(side+50,20,side+28,70);g.lineTo(side-28,70);g.quadraticCurveTo(side-50,20,side-88,0);g.fill()
      }
      cuff(0,64,cream)
    } else if (design.pattern==='vest') {
      // Knitted vest over a white school shirt.
      cuff(0,64,cream)
      cuff(48,3,'#d9cfba')
      g.fillStyle=cream
      g.beginPath();g.moveTo(96,0);g.lineTo(160,0);g.lineTo(128,35);g.fill()
      g.strokeStyle=deep
      g.lineWidth=5
      g.lineWidth=2
      g.beginPath();g.moveTo(95,0);g.lineTo(128,37);g.lineTo(161,0);g.stroke()
      // White line round the neck.
      g.strokeStyle=cream
      g.lineWidth=3.5
      g.beginPath();g.moveTo(86,0);g.lineTo(128,47);g.lineTo(170,0);g.stroke()
      g.strokeStyle=deep
      g.lineWidth=5
      for (const side of [0,256,512]) { g.beginPath();g.moveTo(side-24,4);g.quadraticCurveTo(side-20,40,side-14,62);g.moveTo(side+24,4);g.quadraticCurveTo(side+20,40,side+14,62);g.stroke() }
      g.fillStyle=deep
      g.fillRect(0,torso-15,width,3)
    }
    g.fillStyle=deep
    g.fillRect(0,torso-5,width,1.5)
    if (design.pattern==='ringer'||design.pattern==='stripe') cuff(54,10,cream)
    else if (design.pattern==='plain') cuff(52,3,deep)
    if (design.front) { g.fillStyle=cream;g.fillRect(0,torso-9,width,9) }
  }
  // Flat-lock seams: a soft dark groove.
  if (design.pattern!=='referee') {
    const seam=(path:()=>void)=>{
      g.lineCap='butt'
      g.strokeStyle='rgba(16,24,38,.20)'
      g.lineWidth=1.1
      g.setLineDash([])
      g.beginPath();path();g.stroke()
    }
    seam(()=>{ g.moveTo(0,torso-12);g.lineTo(width,torso-12) })
    seam(()=>{ g.moveTo(0,torso+45);g.lineTo(256,torso+45) })
    for (const x of [1,256,511]) seam(()=>{ g.moveTo(x,60);g.lineTo(x,torso-12) })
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
      // The small one on the chest is plain.
      if (size>50) g.strokeText(text,0,0,size*1.5)
      g.fillText(text,0,0,size*1.5)
      g.restore()
    }
    print(384,88,74)
    if (design.front) print(103,64,35)
  }
  if (design.badge!==undefined) drawKitBadge(g,design.badge,148,design.pattern==='keeper'?33:44,design.pattern==='keeper'?23:27,design.pattern==='keeper'?28:32,()=>{texture.needsUpdate=true})
  texture.needsUpdate=true
}

export function jerseyTexture(design:JerseyDesign) {
  const canvas=document.createElement('canvas')
  canvas.width=width*scale
  canvas.height=height*scale
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  texture.anisotropy=8
  paintJersey(texture,design)
  return texture
}
