import type {Action} from '../../../shared/types'

/** Construction-paper art for the touch pad. Every piece sits on a 100 grid: a cream torn backing, a coloured cut-out and a big cut-paper picture. */
const ink='#17273d',cream='#fff6e0'

/** Closed outline from a radius per angle, so no two scraps share the same cut. */
function outline(radius:(turn:number)=>number,steps:number) {
  let path=''
  for (let i=0;i<steps;i++) {
    const turn=i/steps*Math.PI*2,r=radius(turn)
    path+=(i?'L':'M')+(50+Math.sin(turn)*r).toFixed(1)+' '+(50-Math.cos(turn)*r).toFixed(1)
  }
  return path+'z'
}
/** Paper cut with scissors: a few flat sides instead of a smooth circle. */
const scrap=(size:number,sides:number,twist:number)=>outline(turn=>{
  const side=Math.PI*2/sides,offset=((turn+twist)%side+side)%side-side/2
  return size*Math.cos(side/2)/Math.cos(offset)*.55+size*.45
},72)
const burst=(outer:number,inner:number,points:number)=>outline(turn=>{
  const i=Math.round(turn/Math.PI*points)
  return i%2?inner:outer*(i%4?1:.93)
},points*2)

/** A cut-paper stroke: cream with an ink edge. */
const strip=(d:string,width=8)=>`<path d="${d}" stroke="${ink}" stroke-width="${width+6}"/><path d="${d}" stroke="${cream}" stroke-width="${width}"/>`
const cutout=(d:string,fill=cream)=>`<path d="${d}" fill="${fill}" stroke="${ink}" stroke-width="3.500"/>`
export const ball=(x:number,y:number,r:number)=>`<g transform="translate(${x} ${y}) scale(${r/20})"><circle r="20" fill="#fffdf3"/><g fill="${ink}"><path d="m0-8 7.600 5.500-2.900 9h-9.400l-2.900-9z"/><path d="m-7-18.700 7 4.200 7-4.200a20 20 0 0 0-14 0zM19.900-2l-5 4.500 2.300 7.900A20 20 0 0 0 19.900-2zM-19.900-2l5 4.500-2.300 7.900A20 20 0 0 1-19.900-2zM5.500 19.200l2-7.300 7.300-.4a20 20 0 0 1-9.300 7.700zM-5.500 19.200l-2-7.300-7.300-.4a20 20 0 0 0 9.300 7.700z"/></g><path d="M0-8v-6.500M7.600-2.500l7.300 5M4.700 6.500l2.800 5.400M-4.700 6.500l-2.800 5.400M-7.600-2.500l-7.300 5" stroke="${ink}" stroke-width="1.800"/><circle r="20" stroke="${ink}" stroke-width="${70/r}"/></g>`

const pictures:Record<Action,{fill:string;back:string;front:string;art:string}>={
  shot:{fill:'#f0592b',back:burst(50,41,14),front:burst(45,35,14),
    art:strip('M15 40h20M10 52h22M17 64h17',4)+ball(57,48,20)},
  pass:{fill:'#ffc928',back:scrap(49,7,.3),front:scrap(43,7,.5),
    art:strip('M25 55c14 1 30-5 41-20')+cutout('M53 25 78 21 75 47z')+ball(26,53,9.500)},
  thru:{fill:'#35a7a5',back:scrap(49,8,.1),front:scrap(43,8,.35),
    art:strip('M17 46h45')+cutout('M59 29 84 46 59 63z')+cutout('M41 14l8 18H33z','#f0592b')+cutout('M41 57l7 13H34z','#f0592b')},
  dash:{fill:'#8fd9f0',back:scrap(49,6,.2),front:scrap(43,6,.45),
    art:cutout('M58 12 27 50h18l-7 24 35-38H54z','#ffd034')},
  chip:{fill:'#ff9db3',back:scrap(49,9,.4),front:scrap(43,9,.1),
    art:strip('M25 55C28 16 65 14 69 44')+cutout('M55 42 83 40 71 63z')+ball(25,55,9.500)},
}

const svg=(name:string,body:string)=>`<svg class="${name}" viewBox="0 0 100 100" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`

export const buttonArt=(action:Action)=>{
  const {fill,back,front,art}=pictures[action]
  return svg('touch-paper',`<path d="${back}" fill="${cream}"/><path class="cut" d="${front}" fill="${fill}"/>`)+svg('touch-art',art)
}

const arrow='M50 7.500 57.500 17h-15z'
export const stickArt=svg('touch-paper',`<path d="${scrap(49.500,14,.1)}" fill="${cream}"/><path d="${scrap(45,14,.3)}" fill="#3f9150"/>`)+
  svg('touch-art',`<g stroke="${cream}" stroke-width="1.800"><circle cx="50" cy="50" r="27"/><path d="M50 21v5M50 74v5"/><path d="M23 50h54" opacity=".55"/></g>`+
    [0,90,180,270].map(turn=>`<path d="${arrow}" fill="${cream}" stroke="${ink}" stroke-width="2" transform="rotate(${turn} 50 50)"/>`).join(''))
export const knobArt=svg('touch-art',ball(50,50,46))

/** The same pictures at any size, for key strips, drills, settings and the replay timeline. */
const picture=(body:string)=>`<span class="art" aria-hidden="true">${body}</span>`
export const actionArt=(action:Action)=>picture(buttonArt(action))
export const ballArt=picture(knobArt)
export const moveArt=picture(stickArt+`<i>${knobArt}</i>`)
export const saveArt=picture(svg('touch-paper',`<path d="${scrap(49,8,.2)}" fill="${cream}"/><path class="cut" d="${scrap(43,8,.45)}" fill="#a5e6da"/>`)+
  svg('touch-art',cutout('M32 76V50L24 36c-2-6 6-9 9-4l6 9V23c0-7 9-7 9 0v-3c0-7 10-7 10 0v4c0-7 9-7 9 0v5c0-6 8-6 8 0v27c0 9-4 14-7 20z')))
