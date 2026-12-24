import {assetUrl} from '../assetManifest'

const colors=['#145951','#9d3f32','#87541d']
const images=new Map<string,Promise<HTMLImageElement>>()

/** Draws a round club crest. A lettered crest shows until the artwork is ready. */
export function drawKitBadge(g:CanvasRenderingContext2D,index:0|1|2,x:number,y:number,w:number,h:number,loaded:()=>void) {
  const crest=(paint:()=>void)=>{
    g.save()
    g.beginPath()
    g.ellipse(x+w/2,y+h/2,w/2,h/2,0,0,Math.PI*2)
    g.clip()
    paint()
    g.restore()
  }
  crest(()=>{
    g.fillStyle='#fff0cb'
    g.fillRect(x,y,w,h)
    g.fillStyle=colors[index]
    g.font=`900 ${h*.66}px sans-serif`
    g.textAlign='center'
    g.textBaseline='middle'
    g.fillText(['T','O','★'][index],x+w/2,y+h*.54)
  })
  const url=assetUrl('kitBadges')
  if (!url) return
  let pending=images.get(url)
  if (!pending) {
    const image=new Image()
    image.crossOrigin='anonymous'
    image.src=url
    pending=image.decode().then(()=>image)
    images.set(url,pending)
  }
  void pending.then(image=>{
    const size=image.width/3
    crest(()=>g.drawImage(image,index*size,(image.height-size)/2,size,size,x,y,w,h))
    loaded()
  }).catch(()=>images.delete(url))
}
