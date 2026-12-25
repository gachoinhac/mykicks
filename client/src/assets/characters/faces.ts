import * as T from 'three'

/** Shape of the mouth. The brow sets the attitude above it. */
export type Mood='teeth'|'open'|'smile'|'frown'
export type Brow='soft'|'keen'|'fierce'
export interface FaceLook {skin:number;hair:number;iris:number;mood:Mood;brow:Brow;lashes:boolean;freckles:boolean;plaster:boolean}

const width=1024,height=512
const cache=new Map<string,T.CanvasTexture>()
const hex=(color:T.Color)=>`#${color.getHexString()}`
/** Where the eyes sit: radians away from the nose around the head. */
export const eyeAngle=.41

/**
 * Friendly painted face wrapped around the head, as simple as the spectators' faces. x=512 is the nose and 163 px is one radian,
 * so the features follow the curve of the head.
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
    const lash='#38262a',fill=(x:number,y:number,rx:number,ry:number,color:string|CanvasGradient)=>{ g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,0,0,6.3);g.fill() }
    // Simple button eyes: a white oval, a dark iris with a hint of colour, and one glint.
    fill(0,0,21.5,25,'#fffdf8')
    const iris=new T.Color(look.iris),depth=g.createLinearGradient(0,-18,0,22)
    depth.addColorStop(0,hex(iris.clone().multiplyScalar(.30)))
    depth.addColorStop(1,hex(iris))
    fill(-2,1,16,20.5,depth)
    fill(-2,0,9.5,13,'#1b1214')
    fill(-2-side*5,-8,5.8,6.4,'#fff')
    g.strokeStyle=lash
    g.lineWidth=5
    g.beginPath();g.moveTo(-21,-10);g.quadraticCurveTo(-3,-35,23,-11);g.stroke()
    if (look.lashes) { g.lineWidth=4;g.beginPath();g.moveTo(22,-13);g.lineTo(32,-21);g.stroke() }
    g.translate(1,-44)
    g.rotate(fierce?-.20:keen?-.10:.05)
    g.strokeStyle=hex(brow)
    g.lineWidth=look.lashes?7:9.5
    g.beginPath();g.moveTo(-22,2);g.quadraticCurveTo(2,-9,25,3);g.stroke()
    g.restore()
    if (look.freckles) {
      g.fillStyle=hex(shade)
      for (const [fx,fy] of [[62,308],[77,315],[92,305],[73,326],[104,320]]) { g.beginPath();g.arc(cx+side*fx,fy,3.4,0,6.3);g.fill() }
    }
  }
  // Nose: one short flick.
  g.strokeStyle=hex(shade.clone().multiplyScalar(.62))
  g.lineWidth=3.4
  g.beginPath();g.moveTo(cx-7,308);g.quadraticCurveTo(cx+3,314,cx+9,306);g.stroke()
  const my=350
  const lip='#8a4038'
  const smile=(w:number,drop:number)=>{ g.beginPath();g.moveTo(cx-w,my-12);g.quadraticCurveTo(cx,my-2,cx+w,my-12);g.quadraticCurveTo(cx+w*.74,my+drop,cx,my+drop);g.quadraticCurveTo(cx-w*.74,my+drop,cx-w,my-12);g.closePath() }
  if (look.mood==='teeth') {
    smile(37,20)
    g.fillStyle='#fffdf6'
    g.fill()
    g.strokeStyle=lip
    g.lineWidth=4
    g.stroke()
  } else if (look.mood==='open') {
    g.save()
    smile(35,30)
    g.fillStyle='#8c2833'
    g.fill()
    g.clip()
    g.fillStyle='#fffdf6'
    g.fillRect(cx-60,my-24,120,24)
    g.fillStyle='#f27b6d'
    g.beginPath();g.ellipse(cx,my+34,24,17,0,0,6.3);g.fill()
    g.restore()
  } else {
    // A calm mouth still turns up a little at the ends.
    const calm=look.mood==='frown',w=calm?19:28
    g.strokeStyle=lip
    g.lineWidth=5.5
    g.beginPath();g.moveTo(cx-w,my-(calm?0:4));g.quadraticCurveTo(cx+2,my+(calm?5:14),cx+w,my-(calm?2:7));g.stroke()
  }
  if (look.plaster) {
    g.save()
    g.translate(cx+112,322)
    g.rotate(.38)
    g.fillStyle='#f3cf9c'
    g.strokeStyle='#d9a873'
    g.lineWidth=2.5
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
