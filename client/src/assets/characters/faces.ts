import * as T from 'three'

export type Mood='grin'|'smirk'|'calm'|'fierce'|'cheer'
export interface FaceLook {skin:number;hair:number;iris:number;mood:Mood;lashes:boolean;freckles:boolean;plaster:boolean}

const width=1024,height=512,ink='#1b1a26'
const cache=new Map<string,T.CanvasTexture>()
const hex=(color:T.Color)=>`#${color.getHexString()}`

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
  const skin=new T.Color(look.skin),shade=skin.clone().multiplyScalar(.80).lerp(new T.Color(0xb0523c),.10)
  const blush=skin.clone().lerp(new T.Color(0xf0604e),.42),brow=new T.Color(look.hair).multiplyScalar(.72)
  g.fillStyle=hex(skin)
  g.fillRect(0,0,width,height)
  // Shadow under the fringe and under the jaw.
  g.fillStyle=hex(shade)
  g.beginPath()
  g.moveTo(0,0);g.lineTo(width,0);g.lineTo(width,196);g.quadraticCurveTo(700,186,640,164);g.quadraticCurveTo(512,146,384,164);g.quadraticCurveTo(324,186,0,196)
  g.fill()
  g.fillRect(0,398,width,114)
  g.lineCap=g.lineJoin='round'
  const cx=width/2,eyeY=256
  for (const side of [-1,1]) {
    const x=cx+side*62
    g.save()
    g.translate(x,eyeY)
    g.scale(side,1)
    // Local +x points away from the nose.
    const shut=look.mood==='cheer'
    if (shut) {
      g.strokeStyle=ink
      g.lineWidth=9
      g.beginPath();g.moveTo(-25,10);g.quadraticCurveTo(2,-26,29,8);g.stroke()
    } else {
      const open=look.mood==='smirk'||look.mood==='calm'?.86:1
      const top=-34*open
      const eye=()=>{
        g.beginPath()
        g.moveTo(-23,4)
        g.quadraticCurveTo(-20,top,4,top)
        g.quadraticCurveTo(28,top+2,29,2)
        g.quadraticCurveTo(24,30,2,31)
        g.quadraticCurveTo(-19,30,-23,4)
      }
      eye()
      g.fillStyle='#fffaf2'
      g.fill()
      g.save()
      g.clip()
      const iris=new T.Color(look.iris),depth=g.createLinearGradient(0,-28,0,30)
      depth.addColorStop(0,hex(iris.clone().multiplyScalar(.42)))
      depth.addColorStop(1,hex(iris.clone().lerp(new T.Color(0xffe0a0),.28)))
      g.fillStyle=depth
      g.beginPath();g.ellipse(0,0,18.5,27,0,0,6.3);g.fill()
      g.fillStyle='#14131c'
      g.beginPath();g.ellipse(0,-1,9.5,15,0,0,6.3);g.fill()
      g.fillStyle='rgba(30,28,50,.34)'
      g.fillRect(-40,-44,90,24)
      g.restore()
      g.fillStyle='#fff'
      g.beginPath();g.ellipse(side*-7,-11,6.6,8.4,0,0,6.3);g.fill()
      g.beginPath();g.ellipse(side*7,12,3.2,4,0,0,6.3);g.fill()
      // Thick upper lid tapering outward.
      g.fillStyle=ink
      g.beginPath()
      g.moveTo(-26,2)
      g.quadraticCurveTo(-21,top-8,5,top-8)
      g.quadraticCurveTo(31,top-5,36,look.lashes?-13:0)
      g.quadraticCurveTo(26,top+9,4,top+3)
      g.quadraticCurveTo(-16,top+4,-26,2)
      g.fill()
      g.strokeStyle=ink
      if (look.lashes) {
        g.lineWidth=5
        g.beginPath();g.moveTo(27,-14);g.lineTo(41,-23);g.moveTo(30,-4);g.lineTo(43,-9);g.stroke()
      }
      g.lineWidth=3.2
      g.beginPath();g.moveTo(-8,33);g.quadraticCurveTo(8,35,20,25);g.stroke()
    }
    // Eyebrow carries most of the character.
    const tilt=look.mood==='fierce'?.32:look.mood==='smirk'&&side>0?-.26:look.mood==='cheer'?-.16:0
    g.translate(3,look.mood==='fierce'?-47:look.mood==='smirk'&&side>0?-62:-55)
    g.rotate(-tilt)
    g.fillStyle=hex(brow)
    g.beginPath()
    g.moveTo(-29,5);g.quadraticCurveTo(-4,-12,34,1);g.quadraticCurveTo(0,1,-27,12+(look.lashes?-4:0))
    g.fill()
    g.restore()
    // Hatched blush.
    g.strokeStyle=hex(blush)
    g.lineWidth=5
    for (let i=0;i<3;i++) {
      const bx=cx+side*(98+i*11)
      g.beginPath();g.moveTo(bx+3,302);g.lineTo(bx-4,315);g.stroke()
    }
    if (look.freckles) {
      g.fillStyle=hex(shade)
      for (const [fx,fy] of [[50,303],[64,311],[77,300],[60,322],[88,318]]) { g.beginPath();g.arc(cx+side*fx,fy,3.7,0,6.3);g.fill() }
    }
  }
  // Nose: one flick of ink and a small shadow.
  g.fillStyle=hex(shade)
  g.beginPath();g.moveTo(cx-3,292);g.quadraticCurveTo(cx+15,303,cx+2,309);g.quadraticCurveTo(cx-9,309,cx-3,292);g.fill()
  g.strokeStyle=ink
  g.lineWidth=3.4
  const my=343
  const lipLine=()=>{ g.strokeStyle=ink;g.lineWidth=5.5;g.stroke() }
  if (look.mood==='grin'||look.mood==='cheer') {
    const w=look.mood==='cheer'?42:35,drop=look.mood==='cheer'?42:32
    const mouth=()=>{ g.beginPath();g.moveTo(cx-w,my-9);g.quadraticCurveTo(cx,my+4,cx+w,my-9);g.quadraticCurveTo(cx+w*.62,my+drop,cx,my+drop);g.quadraticCurveTo(cx-w*.62,my+drop,cx-w,my-9);g.closePath() }
    mouth()
    g.fillStyle='#74222f'
    g.fill()
    g.save()
    g.clip()
    g.fillStyle='#fffaf2'
    g.fillRect(cx-60,my-16,120,21)
    g.fillStyle='#f0705f'
    g.beginPath();g.ellipse(cx+3,my+drop+2,23,15,0,0,6.3);g.fill()
    g.restore()
    mouth()
    lipLine()
  } else if (look.mood==='smirk') {
    g.beginPath();g.moveTo(cx-23,my+3);g.quadraticCurveTo(cx+10,my+12,cx+32,my-10);lipLine()
    g.beginPath();g.moveTo(cx+28,my-15);g.lineTo(cx+37,my-7);lipLine()
  } else if (look.mood==='fierce') {
    g.beginPath();g.moveTo(cx-25,my+2);g.lineTo(cx+25,my-3);g.lineTo(cx+22,my+15);g.lineTo(cx-21,my+17);g.closePath()
    g.fillStyle='#fffaf2'
    g.fill()
    lipLine()
    g.lineWidth=2.6
    g.beginPath();g.moveTo(cx-22,my+9);g.lineTo(cx+22,my+6);g.moveTo(cx-1,my);g.lineTo(cx-1,my+16);g.stroke()
  } else {
    g.beginPath();g.moveTo(cx-22,my-2);g.quadraticCurveTo(cx,my+13,cx+22,my-2);lipLine()
  }
  g.fillStyle=hex(shade)
  g.beginPath();g.ellipse(cx,my+(look.mood==='cheer'?54:look.mood==='grin'?44:29),12,3.4,0,0,6.3);g.fill()
  if (look.plaster) {
    g.save()
    g.translate(cx+92,304)
    g.rotate(-.35)
    g.fillStyle='#f9dfae'
    g.strokeStyle=ink
    g.lineWidth=3.5
    g.beginPath();g.roundRect(-31,-11,62,22,10);g.fill();g.stroke()
    g.fillStyle='#e6b67d'
    g.fillRect(-11,-9,22,18)
    g.restore()
  }
  const texture=new T.CanvasTexture(canvas)
  texture.colorSpace=T.SRGBColorSpace
  texture.anisotropy=8
  cache.set(key,texture)
  return texture
}
