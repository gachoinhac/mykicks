import * as T from 'three'
import type {Sculpt} from '../../game/sculpt'

/** The ten regulars who come to watch: neighbours, families, two sellers, a cyclist and a puppy. */
export type FolkId='grandpa'|'grandma'|'dad'|'mum'|'boy'|'girl'|'baker'|'barista'|'cyclist'|'puppy'
/** 'cycle' and 'ride' hold a handlebar: the first on a bicycle, the second on a scooter with a helmet on. */
export type Pose='stand'|'sit'|'ground'|'cycle'|'ride'
export interface Folk {
  id:FolkId
  name:string
  /** Joint heights while standing, in metres. */
  hip:number
  shoulder:number
  head:number
  /** Half width at the shoulders. */
  across:number
  girth:number
  /** Head size compared with a grown-up. */
  size:number
  shirts:number[]
  skins:number[]
  hairs:number[]
}

const adult={hip:.78,shoulder:1.25,head:1.545,across:.186,girth:1,size:1}
const child={hip:.43,shoulder:.75,head:1.045,across:.158,girth:.84,size:1}
const dark=[0x2b2526,0x3a2a28,0x23222c]
export const folk:Folk[]=[
  {...adult,id:'grandpa',name:'Ông cụ',hip:.73,shoulder:1.17,head:1.465,girth:1.13,shirts:[0xcfbc96,0xbfd0d4,0xd8c7a0],skins:[0xdda07d,0xd3a286],hairs:[0xcdc8c2,0xc4c0bb]},
  {...adult,id:'grandma',name:'Bà cụ',hip:.69,shoulder:1.10,head:1.395,across:.180,girth:1.06,shirts:[0xcfbd9f,0xe4e4ee,0xf0e2c4],skins:[0xe6a17a,0xe2a378],hairs:[0x9d9a94,0xc6c4c2]},
  {...adult,id:'dad',name:'Bố',across:.192,girth:1.05,shirts:[0x5b6645,0x3f78ac,0xd8dde0,0xc8574a],skins:[0xe09a70,0xae7059,0xd69976],hairs:dark},
  {...adult,id:'mum',name:'Mẹ',hip:.76,shoulder:1.205,head:1.500,across:.172,girth:.90,shirts:[0xdd9a94,0xbcd3c2,0xf0d9a0],skins:[0xefab82,0xd99e70],hairs:[0x48322a,0x33262c]},
  {...child,id:'boy',name:'Bé trai',shirts:[0x487f80,0xe8713a,0x5a79bd],skins:[0xe89c7c,0xa76751,0xdea07e],hairs:[0x352d28,0x3a2a28,0x23222c]},
  {...child,id:'girl',name:'Bé gái',hip:.40,shoulder:.70,head:.995,across:.146,girth:.76,shirts:[0xd0683c,0x3fa4a8,0xe88aa0],skins:[0xf0aa89,0xc98a62],hairs:[0x4b3529,0x2b2230]},
  {...adult,id:'baker',name:'Cô bán hàng',hip:.76,shoulder:1.205,head:1.500,across:.172,girth:.94,shirts:[0xd2bf97],skins:[0xeeae8c],hairs:[0x382b23]},
  {...adult,id:'barista',name:'Chú bán nước',across:.194,girth:1.08,shirts:[0xd6c8ab],skins:[0xe39e79],hairs:[0x2a2424]},
  {...adult,id:'cyclist',name:'Khách xe đạp',across:.182,girth:.95,shirts:[0xf3f0ea,0xd97a4a,0x8fb7c4],skins:[0xe29f7b,0x9e674f],hairs:dark},
  {id:'puppy',name:'Cún con',hip:.2,shoulder:.4,head:.6,across:.1,girth:1,size:1,shirts:[0xffffff],skins:[0xffffff],hairs:[0xffffff]},
]

/** Bakes one modelled figure with fixed colours into a larger model, for riders. */
export function addFigure(s:Sculpt,geometry:T.BufferGeometry,at:T.Matrix4,{skin,shirt,hair}:{shirt:number;skin:number;hair:number}) {
  const colors=geometry.getAttribute('color'),data=geometry.getAttribute('data')
  const tints=[skin,shirt,hair,0xffffff].map(c=>new T.Color(c))
  let i=0
  s.add(geometry,{at,color:(_,out)=>{ out.setRGB(colors.getX(i),colors.getY(i),colors.getZ(i),T.LinearSRGBColorSpace).multiply(tints[data.getX(i)]);i++ }})
}
