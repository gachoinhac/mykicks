import * as T from 'three'

/** Shape of the mouth. The brow sets the attitude above it. */
export type Mood='teeth'|'open'|'smile'|'frown'
export type Brow='soft'|'keen'|'fierce'
export interface FaceLook {skin:number;hair:number;iris:number;mood:Mood;brow:Brow;lashes:boolean;freckles:boolean;plaster:boolean;scratch:boolean}

/** Coordinates cover the whole head, but only the front is painted, at double sharpness. */
const width=1024,height=512,left=256,top=112,scale=2
const cache=new Map<string,T.CanvasTexture>()
const hex=(color:T.Color)=>`#${color.getHexString()}`
/** Where the eyes sit: radians away from the nose around the head. */
export const eyeAngle=.42

/**
 * Friendly painted face wrapped around the head, almond eyes, a soft nose and a clear mouth. x=512 is the nose and 163 px is one radian,
 * so the features follow the curve of the head.
 */
export function faceTexture(look:FaceLook) {
  const key=JSON.stringify(look)
  const known=cache.get(key)
  if (known) return known
  const canvas=document.createElement('canvas')
  canvas.width=1024
  canvas.height=640
  const g=canvas.getContext('2d')!
  g.setTransform(scale,0,0,scale,-left*scale,-top*scale)
  const skin=new T.Color(look.skin),shade=skin.clone().multiply(new T.Color(0xe2a596))
  const blush=skin.clone().lerp(new T.Color(0xf0503e),.30),brow=new T.Color(look.hair).multiplyScalar(.62)
  g.fillStyle=hex(skin)
  g.fillRect(0,0,width,height)
  // Soft shadow where the fringe meets the forehead, and under the lower lip.
  const fringe=g.createLinearGradient(0,150,0,222)
  fringe.addColorStop(0,`${hex(shade)}70`)
  fringe.addColorStop(1,`${hex(shade)}00`)
  g.fillStyle=fringe
  g.fillRect(0,0,width,222)
  g.lineCap=g.lineJoin='round'
  const cx=width/2,eyeY=279,fierce=look.brow==='fierce',keen=look.brow==='keen'
  const glow=(x:number,y:number,r:number,color:T.Color,strength='ff',flat=1)=>{
    g.save()
    g.translate(x,y)
    g.scale(1,flat)
    const soft=g.createRadialGradient(0,0,0,0,0,r)
    soft.addColorStop(0,`${hex(color)}${strength}`)
    soft.addColorStop(1,`${hex(color)}00`)
    g.fillStyle=soft
    g.fillRect(-r,-r,r*2,r*2)
    g.restore()
  }
  for (const side of [-1,1]) {
    glow(cx+side*98,328,58,blush,'86')
    // Eye socket.
    glow(cx+side*(eyeAngle*163-6),eyeY-14,44,shade,'8a',.72)
    g.save()
    g.translate(cx+side*eyeAngle*163,eyeY)
    // Local +x points away from the nose.
    g.scale(side*1.12,.91)
    const squint=fierce?.74:1,lash='#2a1a1c'
    const upper=()=>{ g.moveTo(-32,9);g.bezierCurveTo(-26,-24*squint,-8,-33*squint,6,-31*squint);g.bezierCurveTo(22,-29*squint,31,-14*squint,33,1) }
    const almond=()=>{ g.beginPath();upper();g.bezierCurveTo(29,20,14,27,0,27);g.bezierCurveTo(-15,27,-27,20,-32,9);g.closePath() }
    g.save()
    almond()
    g.clip()
    g.fillStyle='#fffdfa'
    g.fillRect(-40,-40,80,80)
    const iris=new T.Color(look.iris),fill=(x:number,y:number,rx:number,ry:number,color:string|CanvasGradient)=>{ g.fillStyle=color;g.beginPath();g.ellipse(x,y,rx,ry,0,0,6.3);g.fill() }
    fill(-2,-1,21.5,25,hex(iris.clone().multiplyScalar(.16)))
    const depth=g.createLinearGradient(0,-20,0,22)
    depth.addColorStop(0,hex(iris.clone().multiplyScalar(.18)))
    depth.addColorStop(.62,hex(iris.clone().multiplyScalar(.46)))
    depth.addColorStop(1,hex(iris.clone().multiplyScalar(1.10)))
    fill(-2,-1,19.2,22.6,depth)
    fill(-2,-2,11.5,14,'#130c0e')
    fill(-2-side*6.5,-10,5.2,6.2,'#fff')
    fill(-2+side*7,9,3,2.6,'rgba(255,255,255,.35)')
    // The lid throws a shadow on the ball of the eye.
    const lid=g.createLinearGradient(0,-32*squint,0,-32*squint+17)
    lid.addColorStop(0,'rgba(60,35,50,.55)')
    lid.addColorStop(1,'rgba(60,35,50,0)')
    g.fillStyle=lid
    g.fillRect(-40,-40,80,60)
    g.restore()
    g.strokeStyle=lash
    g.lineWidth=look.lashes?6.2:5
    g.beginPath();upper();g.stroke()
    g.strokeStyle=hex(shade.clone().multiplyScalar(.78))
    g.lineWidth=1.6
    g.beginPath();g.moveTo(-28,15);g.bezierCurveTo(-18,28,18,30,31,9);g.stroke()
    g.lineWidth=2.4
    g.beginPath();g.moveTo(-22,-27*squint);g.bezierCurveTo(-6,-42*squint,20,-41*squint,33,-19*squint);g.stroke()
    if (look.lashes) {
      g.strokeStyle=lash
      g.lineWidth=4
      for (const [x1,y1,x2,y2] of [[30,-7,41,-15]]) { g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke() }
    }
    // Tapered brow.
    g.translate(0,fierce?-43:-59)
    g.rotate(fierce?-.34:keen?-.07:.03)
    const thick=look.lashes?(fierce?1.35:1.25):fierce?1.55:1.75
    g.fillStyle=hex(brow)
    g.beginPath();g.moveTo(-36,6*thick);g.quadraticCurveTo(-37,-4*thick,-26,-7*thick);g.quadraticCurveTo(12,-15*thick,42,6);g.quadraticCurveTo(10,-3*thick,-26,6*thick);g.closePath();g.fill()
    g.restore()
    if (look.freckles) {
      g.fillStyle=hex(shade.clone().lerp(new T.Color(0xc8693f),.4))
      for (const [fx,fy] of [[52,318],[66,325],[82,315],[60,337],[95,328],[78,338]]) { g.beginPath();g.arc(cx+side*fx,fy,2.6,0,6.3);g.fill() }
    }
  }
  // Nose: the tip is modelled, so only its shadow and nostrils are painted.
  glow(cx,342,34,shade,'70',.40)
  for (const side of [-1,1]) glow(cx+side*9,333,7,shade.clone().multiplyScalar(.70),'30',.55)
  const my=367,lip=hex(shade.clone().multiplyScalar(.46)),rose=skin.clone().lerp(new T.Color(0xc8433c),.34)
  glow(cx,my+(look.mood==='open'?37:look.mood==='teeth'?27:12),look.mood==='frown'?26:36,rose,'b0',.26)
  const smile=(w:number,drop:number)=>{ g.beginPath();g.moveTo(cx-w,my-14);g.quadraticCurveTo(cx,my-3,cx+w,my-14);g.bezierCurveTo(cx+w*.92,my+drop*.62,cx+w*.45,my+drop,cx,my+drop);g.bezierCurveTo(cx-w*.45,my+drop,cx-w*.92,my+drop*.62,cx-w,my-14);g.closePath() }
  const corners=(w:number)=>{ g.strokeStyle=lip;g.lineWidth=3;for (const side of [-1,1]) { g.beginPath();g.moveTo(cx+side*(w-3),my-10);g.quadraticCurveTo(cx+side*(w+4),my-13,cx+side*(w+5),my-19);g.stroke() } }
  glow(cx,my+(look.mood==='open'?36:24),40,shade,'2c',.36)
  if (look.mood==='teeth') {
    g.save()
    smile(56,23)
    g.fillStyle='#fffdf6'
    g.fill()
    g.clip()
    g.fillStyle='rgba(120,70,60,.28)'
    g.fillRect(cx-66,my-20,132,9)
    g.restore()
    smile(56,23)
    g.strokeStyle=lip
    g.lineWidth=3
    g.stroke()
    corners(56)
  } else if (look.mood==='open') {
    g.save()
    smile(56,34)
    g.fillStyle='#6d1f28'
    g.fill()
    g.clip()
    g.fillStyle='#e8705f'
    g.beginPath();g.ellipse(cx,my+34,32,15,0,0,6.3);g.fill()
    g.fillStyle='#fffdf6'
    g.beginPath();g.moveTo(cx-54,my-18);g.lineTo(cx+54,my-18);g.quadraticCurveTo(cx+42,my+3,cx,my+7);g.quadraticCurveTo(cx-42,my+3,cx-54,my-18);g.fill()
    g.restore()
    smile(56,34)
    g.strokeStyle=lip
    g.lineWidth=3
    g.stroke()
    corners(56)
  } else {
    const calm=look.mood==='frown',w=calm?38:54
    g.strokeStyle=lip
    g.lineWidth=4
    g.beginPath();g.moveTo(cx-w,my+(calm?1:-9));g.quadraticCurveTo(cx,my+(calm?-3:9),cx+w,my+(calm?1:-9));g.stroke()
    if (!calm) corners(w)
  }
  if (look.plaster) {
    g.save()
    g.translate(cx+112,334)
    g.rotate(.55)
    g.shadowColor='rgba(70,30,20,.45)'
    g.shadowBlur=5
    g.shadowOffsetY=2
    g.fillStyle='#e9b985'
    g.beginPath();g.roundRect(-25,-10,50,20,9);g.fill()
    g.shadowColor='transparent'
    g.strokeStyle='#c98f5e'
    g.lineWidth=1.6
    g.stroke()
    g.fillStyle='#d79f6d'
    g.fillRect(-9,-9,18,18)
    g.fillStyle='#b97f52'
    for (const x of [-18,-14,14,18]) for (const y of [-3,3]) { g.beginPath();g.arc(x,y,1.1,0,6.3);g.fill() }
    g.restore()
  }
  if (look.scratch) {
    g.strokeStyle=hex(shade.clone().multiplyScalar(.62))
    g.lineWidth=2.6
    for (const y of [320,332]) { g.beginPath();g.moveTo(cx-118,y+11);g.lineTo(cx-86,y);g.stroke() }
  }
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  texture.anisotropy=8
  texture.repeat.set(width/512,height/320)
  texture.offset.set(-left/512,-(height-top-320)/320)
  cache.set(key,texture)
  return texture
}
