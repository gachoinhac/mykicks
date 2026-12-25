import * as T from 'three'

/** Shape of the mouth. The brow sets the attitude above it. */
export type Mood='teeth'|'open'|'smile'|'frown'
export type Brow='soft'|'keen'|'fierce'
export interface FaceLook {skin:number;hair:number;iris:number;mood:Mood;brow:Brow;lashes:boolean;freckles:boolean;plaster:boolean}

const width=1024,height=512,ink='#22161a'
const cache=new Map<string,T.CanvasTexture>()
const hex=(color:T.Color)=>`#${color.getHexString()}`
/** Where the eyes sit: radians away from the nose around the head. */
export const eyeAngle=.41

/**
 * Hand-drawn face wrapped around the head. x=512 is the nose and 163 px is one radian,
 * so the features stay flat and graphic like a comic panel, whatever the light does.
 */
export function faceTexture(look:FaceLook) {
  const key=JSON.stringify(look)
  const known=cache.get(key)
  if (known) return known
  const canvas=document.createElement('canvas')
  canvas.width=width
  canvas.height=height
  const g=canvas.getContext('2d')!
  const skin=new T.Color(look.skin),shade=skin.clone().multiply(new T.Color(0xe2a596))
  const blush=skin.clone().lerp(new T.Color(0xf0604e),.26),brow=new T.Color(look.hair).multiplyScalar(.55)
  g.fillStyle=hex(skin)
  g.fillRect(0,0,width,height)
  // Soft shadow where the fringe meets the forehead.
  const fringe=g.createLinearGradient(0,150,0,212)
  fringe.addColorStop(0,hex(shade))
  fringe.addColorStop(1,hex(skin))
  g.fillStyle=fringe
  g.fillRect(0,0,width,212)
  g.lineCap=g.lineJoin='round'
  const cx=width/2,eyeY=262,fierce=look.brow==='fierce',keen=look.brow==='keen'
  for (const side of [-1,1]) {
    const cheek=g.createRadialGradient(cx+side*104,318,2,cx+side*104,318,34)
    cheek.addColorStop(0,hex(blush))
    cheek.addColorStop(1,`${hex(blush)}00`)
    g.fillStyle=cheek
    g.fillRect(cx+side*104-40,278,80,80)
    g.save()
    g.translate(cx+side*eyeAngle*width/(Math.PI*2),eyeY)
    // Local +x points away from the nose.
    g.scale(side*1.14,1.14)
    const inner=fierce?-13:keen?-19:-24,outer=fierce?-31:-31
    const lid=(offset:number)=>{
      g.moveTo(-28,5+offset*.3)
      g.quadraticCurveTo(-25,inner+offset,-6,inner-(fierce?4:7)+offset)
      g.quadraticCurveTo(14,outer-6+offset,27,-15+offset*.6)
      g.quadraticCurveTo(32,-8+offset*.4,31,1)
    }
    const eye=()=>{
      g.beginPath()
      lid(0)
      g.quadraticCurveTo(28,24,4,27)
      g.quadraticCurveTo(-22,26,-28,5)
      g.closePath()
    }
    eye()
    g.fillStyle='#fffdf8'
    g.fill()
    g.save()
    g.clip()
    const iris=new T.Color(look.iris),depth=g.createLinearGradient(0,-26,0,26)
    depth.addColorStop(0,hex(iris.clone().multiplyScalar(.36)))
    depth.addColorStop(.55,hex(iris))
    depth.addColorStop(1,hex(iris.clone().lerp(new T.Color(0xffc489),.42)))
    g.fillStyle=depth
    g.strokeStyle=ink
    g.lineWidth=3.4
    g.beginPath();g.ellipse(-1,-1,19.5,23.5,0,0,6.3);g.fill();g.stroke()
    g.fillStyle='#120c10'
    g.beginPath();g.ellipse(-1,-2,10,13,0,0,6.3);g.fill()
    g.fillStyle='rgba(40,24,40,.26)'
    g.beginPath();lid(9);g.lineTo(40,-60);g.lineTo(-40,-60);g.fill()
    g.restore()
    g.fillStyle='#fff'
    g.beginPath();g.ellipse(-1-side*7,-11,6.6,7.6,0,0,6.3);g.fill()
    g.beginPath();g.ellipse(-1+side*7,10,3,3.6,0,0,6.3);g.fill()
    // Thick upper lid, heavier toward the outside.
    g.strokeStyle=ink
    g.lineWidth=7.5
    g.beginPath();lid(-1);g.stroke()
    if (look.lashes) {
      g.lineWidth=5
      g.beginPath();g.moveTo(26,-17);g.lineTo(40,-27);g.moveTo(31,-8);g.lineTo(44,-13);g.stroke()
    }
    g.lineWidth=2.6
    g.beginPath();g.moveTo(-10,29);g.quadraticCurveTo(12,31,25,18);g.stroke()
    // Eyebrow carries most of the character.
    g.translate(2,fierce?-40:keen?-46:-52)
    g.rotate(fierce?-.40:keen?-.24:look.lashes?.04:.02)
    const heavy=look.lashes?.70:1
    g.fillStyle=hex(brow)
    g.beginPath()
    g.moveTo(-31,-3*heavy);g.quadraticCurveTo(2,-15*heavy,37,1);g.quadraticCurveTo(4,2*heavy-1,-30,10*heavy);g.closePath()
    g.fill()
    g.restore()
    if (look.freckles) {
      g.fillStyle=hex(shade)
      for (const [fx,fy] of [[62,308],[77,315],[92,305],[73,326],[104,320]]) { g.beginPath();g.arc(cx+side*fx,fy,3.4,0,6.3);g.fill() }
    }
  }
  // Nose: one short flick.
  g.strokeStyle=hex(shade.clone().multiplyScalar(.62))
  g.lineWidth=4.2
  g.beginPath();g.moveTo(cx-7,308);g.quadraticCurveTo(cx+3,314,cx+9,306);g.stroke()
  const my=350
  g.strokeStyle=ink
  if (look.mood==='teeth') {
    const w=44,mouth=()=>{ g.beginPath();g.moveTo(cx-w,my-14);g.quadraticCurveTo(cx,my-1,cx+w,my-15);g.quadraticCurveTo(cx+w*.80,my+24,cx,my+27);g.quadraticCurveTo(cx-w*.80,my+24,cx-w,my-14);g.closePath() }
    mouth()
    g.fillStyle='#fffdf6'
    g.fill()
    g.save()
    g.clip()
    g.strokeStyle='rgba(60,40,50,.30)'
    g.lineWidth=2
    g.beginPath();g.moveTo(cx-w,my+6);g.quadraticCurveTo(cx,my+17,cx+w,my+5)
    g.moveTo(cx,my-10);g.lineTo(cx,my+30);g.stroke()
    g.restore()
    g.strokeStyle=ink
    g.lineWidth=5.5
    mouth();g.stroke()
    g.lineWidth=4.5
    g.beginPath();g.moveTo(cx-w-6,my-17);g.lineTo(cx-w+3,my-10);g.moveTo(cx+w+6,my-18);g.lineTo(cx+w-3,my-11);g.stroke()
  } else if (look.mood==='open') {
    const w=40,drop=39
    const mouth=()=>{ g.beginPath();g.moveTo(cx-w,my-13);g.quadraticCurveTo(cx,my-1,cx+w,my-13);g.quadraticCurveTo(cx+w*.76,my+drop-4,cx,my+drop-4);g.quadraticCurveTo(cx-w*.76,my+drop-4,cx-w,my-13);g.closePath() }
    mouth()
    g.fillStyle='#8c2833'
    g.fill()
    g.save()
    g.clip()
    g.fillStyle='#fffdf6'
    g.beginPath();g.moveTo(cx-60,my-20);g.lineTo(cx+60,my-20);g.lineTo(cx+60,my+1);g.quadraticCurveTo(cx,my+13,cx-60,my+1);g.fill()
    g.fillStyle='#f27b6d'
    g.beginPath();g.ellipse(cx,my+drop,25,17,0,0,6.3);g.fill()
    g.restore()
    g.lineWidth=5
    mouth();g.stroke()
  } else if (look.mood==='smile') {
    g.lineWidth=5.5
    g.beginPath();g.moveTo(cx-29,my-4);g.quadraticCurveTo(cx+2,my+14,cx+31,my-9);g.stroke()
    g.beginPath();g.moveTo(cx+27,my-13);g.lineTo(cx+35,my-6);g.stroke()
  } else {
    g.lineWidth=5.5
    g.beginPath();g.moveTo(cx-24,my+8);g.quadraticCurveTo(cx,my-4,cx+24,my+7);g.stroke()
  }
  g.strokeStyle=hex(shade)
  g.lineWidth=4
  g.beginPath();g.moveTo(cx-10,my+(look.mood==='smile'||look.mood==='frown'?24:45));g.quadraticCurveTo(cx,my+(look.mood==='smile'||look.mood==='frown'?28:49),cx+10,my+(look.mood==='smile'||look.mood==='frown'?24:45));g.stroke()
  if (look.plaster) {
    g.save()
    g.translate(cx+112,322)
    g.rotate(.38)
    g.fillStyle='#f3cf9c'
    g.strokeStyle=ink
    g.lineWidth=3
    g.beginPath();g.roundRect(-28,-10,56,20,9);g.fill();g.stroke()
    g.fillStyle='#dda873'
    g.fillRect(-10,-8,20,16)
    g.restore()
  }
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  texture.anisotropy=8
  cache.set(key,texture)
  return texture
}
