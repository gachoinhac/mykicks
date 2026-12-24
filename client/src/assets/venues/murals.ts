import type {Venue} from '../../../../shared/types'
import {assetUrl} from '../assetManifest'

// Normalized top and bottom edges allow one source image at any resolution.
const rows:Record<Venue,[number,number]>={
  park:[0,416/1254],
  street:[416/1254,836/1254],
  waterfront:[836/1254,1],
}

const sources=new Map<string,Promise<HTMLImageElement>>()
const prints={
  park:['#14483c','#a8e76a','#ffe685','PARK CUP'],
  street:['#20234d','#ff673e','#77bbff','STREET JAM'],
  waterfront:['#073b59','#4de0ce','#ff9870','COAST LEAGUE'],
} as const

export function drawClubPrint(g:CanvasRenderingContext2D,venue:Venue) {
  g.save()
  g.scale(g.canvas.width/1024,g.canvas.height/300)
  const [ink,accent,sun,title]=prints[venue]
  g.fillStyle=ink
  g.fillRect(0,0,1024,300)
  g.fillStyle=sun
  g.beginPath()
  g.arc(822,150,128,0,Math.PI*2)
  g.fill()
  g.fillStyle=accent
  for (let i=0;i<10;i++) {
    const x=545+i*53
    if (venue==='street') {
      const height=55+((i*83)%155)
      g.fillRect(x,300-height,48,height)
    } else {
      g.beginPath()
      if (venue==='park') {
        g.moveTo(x-48,300)
        g.lineTo(x,75+(i%3)*52)
        g.lineTo(x+48,300)
      } else {
        g.arc(x,270+Math.cos(i)*24,55,0,Math.PI*2)
      }
      g.fill()
    }
  }
  g.fillStyle='#fff1d5'
  g.font='italic 900 114px Arial'
  g.fillText('myKicks',55,147)
  g.fillStyle=accent
  g.font='900 48px monospace'
  g.fillText(title,62,222)
  g.strokeStyle='#fff1d5'
  g.lineWidth=8
  g.strokeRect(10,10,1004,280)
  g.restore()
}

export async function paintMural(canvas:HTMLCanvasElement,venue:Venue) {
  const url=assetUrl('venueMurals')
  if (!url) return false
  let pending=sources.get(url)
  if (!pending) {
    const image=new Image()
    image.crossOrigin='anonymous'
    image.src=url
    pending=image.decode().then(()=>image)
    sources.set(url,pending)
  }
  try {
    const image=await pending
    const [top,bottom]=rows[venue]
    const ctx=canvas.getContext('2d')
    if (!ctx) return false
    const bandHeight=(bottom-top)*image.height-4
    const scale=Math.max(canvas.width/image.width,canvas.height/bandHeight)
    const w=canvas.width/scale
    const h=canvas.height/scale
    ctx.drawImage(image,(image.width-w)/2,((top+bottom)*image.height-h)/2,w,h,0,0,canvas.width,canvas.height)
    return true
  } catch {
    sources.delete(url)
    return false
  }
}
