import type {CharacterLook} from './character'

export type Extra='glasses'|'headband'|'visor'|'plaster'|'freckles'|'wristband'|'kneepads'|'sash'|'collar'|'number'|'whiskers'
export type Hair='fade'|'lob'|'spikes'|'quiff'|'waves'|'bob'|'curls'|'braids'|'bucket'|'dreads'
export type Hand='relaxed'|'open'|'fist'|'thumb'|'flat'
/** How a student stands in the team photo. */
export type Stance='crossed'|'guard'|'hips'|'ball'|'cuff'|'wave'|'thumb'|'ready'|'fist'
export interface Classmate extends Omit<CharacterLook,'seed'|'keeper'|'referee'> {
  name:string
  stance:Stance
  shoe:number
  tee:'plain'|'ringer'|'stripe'|'raglan'|'vest'
  /** Club badge when it is not the one of the side. */
  crest?:0|1
}

const cream=0xfff5df,white=0xfdf8ec,teal=0x23969c,orange=0xf26a2b
const khaki=0xcdb27f,navy=0x34415f,grey=0x9b999b,black=0x2f3038,blue=0x336ab0,midnight=0x2b3045,moss=0x646a3a
const brown=0x74431f,green=0x41705a

/** Ten friends, five a side. Index 0 of each side keeps goal. */
export const roster:Classmate[]=[
  {name:'Bo',mood:'smile',brow:'keen',stance:'crossed',iris:0x5a3424,skin:0x81533f,hair:0x2d221e,style:'fade',shorts:0x302f2f,stripe:0x6d8088,trim:black,accent:black,glove:0x454648,cuff:0xe08a2e,sock:{color:orange,band:white,rise:.17},shoe:0xee5a24,lace:0x3a3c44,height:1.03,build:1.20,jaw:1.10,tee:'plain',extras:['kneepads','plaster']},
  {name:'Na',mood:'smile',brow:'soft',stance:'hips',iris:0x7a4426,skin:0xe9af90,hair:0x633f30,style:'lob',flare:1.07,shorts:navy,stripe:white,trim:cream,sock:{color:white,band:teal,rise:.29},shoe:0xf3e6d8,shoeMark:0xe0569b,height:.97,build:.92,jaw:.95,tee:'ringer',extras:[],hands:['flat','flat'],lashes:true},
  {name:'Tí',mood:'open',brow:'keen',stance:'ball',iris:0x5a3424,skin:0xda9a74,hair:0x2f343e,style:'spikes',flare:1.07,shorts:khaki,trim:cream,sock:{color:white,band:teal,rise:.29},shoe:0x1d8f95,height:.96,build:.98,jaw:.97,tee:'ringer',extras:['number','whiskers'],hands:['fist','fist']},
  {name:'Khoa',mood:'smile',brow:'soft',stance:'cuff',iris:0x5a3424,skin:0xe4b598,hair:0x342e32,style:'quiff',flare:1.12,shorts:0xa39e96,trim:cream,sock:{color:white,band:teal,rise:.15},shoe:0xe9e4da,shoeMark:0x5fa9ad,height:1.02,build:.95,jaw:.99,tee:'vest',extras:['glasses','collar','wristband'],hands:['fist','fist']},
  {name:'My',mood:'open',brow:'soft',stance:'wave',iris:brown,skin:0xa06c50,hair:0x39302b,style:'waves',flare:1.08,shorts:khaki,trim:0xf8c63c,band:0xf8c63c,sock:{color:0xf6c640,band:white,rise:.29},shoe:0xf4efdf,shoeMark:0xf3c23a,height:1.02,build:.93,jaw:.93,tee:'ringer',extras:['headband'],hands:['open','open'],lashes:true},
  {name:'Su',mood:'frown',brow:'fierce',stance:'guard',iris:0x5a3424,skin:0xcfa485,hair:0x32323b,style:'bob',shorts:0x313e58,stripe:0xdfe4ea,trim:0x2f4c74,accent:0x2f4c74,glove:0xeceae4,fingers:0x4882b8,sock:{color:0x3d5b8e,band:0xeef0ee,rise:.30},shoe:midnight,height:1.03,build:1.03,jaw:.93,tee:'plain',extras:['kneepads','visor','plaster'],crest:0,lashes:true},
  {name:'Bin',mood:'open',brow:'soft',stance:'thumb',iris:green,skin:0xf4bb9e,hair:0xb05933,style:'curls',flare:1.12,shorts:khaki,trim:cream,sock:{color:orange,band:white,rise:.29},shoe:0xeadfca,shoeMark:0xe58a4c,height:.985,build:.98,jaw:.97,tee:'ringer',extras:['freckles'],hands:['relaxed','thumb']},
  {name:'Vy',mood:'smile',brow:'keen',stance:'hips',iris:brown,skin:0xe2a281,hair:0x443028,style:'braids',flare:1.05,shorts:blue,trim:cream,sock:{color:white,band:orange,rise:.21},shoe:0xf0e5d2,shoeMark:0xe9743a,height:1.0,build:.92,jaw:.95,tee:'stripe',extras:[],hands:['flat','flat'],lashes:true},
  {name:'Long',mood:'frown',brow:'fierce',stance:'ready',iris:0x5a3424,skin:0xd99a72,hair:0x28262f,style:'bucket',shorts:midnight,stripe:white,trim:cream,sock:{color:white,band:orange,rise:.25},shoe:0x2b3350,height:1.005,build:1,jaw:.96,tee:'plain',extras:['sash'],hands:['open','open']},
  {name:'Đạt',mood:'teeth',brow:'keen',stance:'fist',iris:0x5a3424,skin:0x956a52,hair:0x2e231e,style:'dreads',shorts:moss,trim:cream,band:white,sock:{color:white,band:orange,rise:.25},shoe:0xf0632a,height:1.065,build:1.03,jaw:1.02,tee:'raglan',extras:['wristband'],hands:['fist','fist']},
]

const swaps=[navy,khaki,blue,moss,grey]
/** Larger formats reuse the ten faces with other clothes, so no side has the same friend twice up to 10v10. */
export function classmate(team:0|1,index:number):Classmate {
  const base=roster[(team*5+index)%10]
  if (index<5) return base
  return {...base,shorts:swaps[(index+team)%5],shoe:[0xee5a24,0xf0e5d2,0x1d8f95][index%3],
    sock:{color:white,band:team?orange:teal,rise:base.sock.rise},extras:base.extras.filter(extra=>extra!=='kneepads'&&extra!=='number')}
}
