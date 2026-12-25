import type {CharacterLook} from './character'

export type Extra='glasses'|'headband'|'visor'|'plaster'|'freckles'|'wristband'|'kneepads'|'sash'|'collar'|'number'
export type Hair='fade'|'lob'|'spikes'|'quiff'|'waves'|'bob'|'curls'|'braids'|'bucket'|'dreads'
export type Hand='relaxed'|'open'|'fist'|'thumb'
/** How a student stands in the team photo. */
export type Stance='crossed'|'hips'|'ball'|'cuff'|'wave'|'thumb'|'ready'|'fist'
export interface Classmate extends Omit<CharacterLook,'seed'|'keeper'|'referee'> {
  name:string
  stance:Stance
  shoe:number
  tee:'plain'|'ringer'|'stripe'|'raglan'|'vest'
}

const cream=0xfff5df,white=0xfdf8ec,teal=0x1f9fa3,orange=0xf26a2b
const khaki=0xcdb27f,navy=0x2b3f70,grey=0x85868c,black=0x2f3038,blue=0x3d74bd,midnight=0x262d47,moss=0x64923f
const brown=0x6b3d22,dark=0x3d2620,green=0x4c8a68

/** Ten friends, five a side. Index 0 of each side keeps goal. */
export const roster:Classmate[]=[
  {name:'Bo',mood:'teeth',brow:'fierce',stance:'crossed',iris:dark,skin:0x8f5836,hair:0x2a1c1a,style:'fade',shorts:black,stripe:0x6d8088,trim:black,accent:black,glove:0x3c7dba,sock:{color:orange,band:white,rise:.17},shoe:0xee5a24,height:1.03,build:1.20,jaw:1.10,tee:'plain',extras:['kneepads','plaster']},
  {name:'Na',mood:'open',brow:'soft',stance:'hips',iris:brown,skin:0xf7cba4,hair:0x7a4128,style:'lob',shorts:navy,stripe:white,trim:cream,sock:{color:white,band:teal,rise:.29},shoe:0xf3e6d8,shoeMark:0xec5f6d,height:.97,build:.92,jaw:.92,tee:'ringer',extras:[],lashes:true},
  {name:'Tí',mood:'teeth',brow:'keen',stance:'ball',iris:dark,skin:0xe9ae7d,hair:0x202a45,style:'spikes',shorts:khaki,trim:cream,sock:{color:white,band:teal,rise:.29},shoe:0x1d8f95,height:.96,build:.98,jaw:.97,tee:'ringer',extras:['number'],hands:['thumb','relaxed']},
  {name:'Khoa',mood:'teeth',brow:'soft',stance:'cuff',iris:dark,skin:0xf5c89c,hair:0x33293a,style:'quiff',shorts:grey,trim:cream,sock:{color:white,band:teal,rise:.15},shoe:0xe9e4da,shoeMark:0xb9b7b4,height:1.02,build:.95,jaw:.96,tee:'vest',extras:['glasses','collar','wristband']},
  {name:'My',mood:'open',brow:'soft',stance:'wave',iris:brown,skin:0xa8683f,hair:0x3a2320,style:'waves',shorts:khaki,trim:0xf8c63c,band:0xf8c63c,sock:{color:0xf6c640,band:white,rise:.29},shoe:0xf4efdf,shoeMark:0xf3c23a,height:1.00,build:.93,jaw:.93,tee:'ringer',extras:['headband'],hands:['open','open'],lashes:true},
  {name:'Su',mood:'smile',brow:'fierce',stance:'crossed',iris:dark,skin:0xf7d0aa,hair:0x20253f,style:'bob',shorts:navy,stripe:0x7fb0e0,trim:0x2f5fa3,accent:0x2f5fa3,glove:0xe9eef2,sock:{color:0x3567b5,band:0x5b8dd2,rise:.30},shoe:midnight,height:.99,build:.97,jaw:.90,tee:'plain',extras:['kneepads','visor','plaster'],lashes:true},
  {name:'Bin',mood:'open',brow:'soft',stance:'thumb',iris:green,skin:0xfacda6,hair:0xe0692a,style:'curls',shorts:khaki,trim:cream,sock:{color:orange,band:white,rise:.29},shoe:0xeadfca,shoeMark:0xe58a4c,height:.97,build:.98,jaw:.97,tee:'ringer',extras:['freckles'],hands:['relaxed','thumb']},
  {name:'Vy',mood:'smile',brow:'keen',stance:'hips',iris:brown,skin:0xe8b07f,hair:0x4a2c26,style:'braids',shorts:blue,trim:cream,sock:{color:white,band:orange,rise:.21},shoe:0xf0e5d2,shoeMark:0xe9743a,height:.96,build:.92,jaw:.92,tee:'stripe',extras:[],lashes:true},
  {name:'Long',mood:'frown',brow:'fierce',stance:'ready',iris:dark,skin:0xe4aa78,hair:0x222230,style:'bucket',shorts:midnight,stripe:white,trim:cream,sock:{color:white,band:orange,rise:.25},shoe:0x2b3350,height:.99,build:1,jaw:.96,tee:'plain',extras:['sash'],hands:['open','open']},
  {name:'Đạt',mood:'teeth',brow:'fierce',stance:'fist',iris:dark,skin:0x935b39,hair:0x2b1f1f,style:'dreads',shorts:moss,stripe:white,trim:cream,band:white,sock:{color:white,band:orange,rise:.25},shoe:0xf0632a,height:1.03,build:1.03,jaw:1.02,tee:'raglan',extras:['wristband'],hands:['fist','fist']},
]

const swaps=[navy,khaki,blue,moss,grey]
/** Larger formats reuse the ten faces with other clothes, so no side has the same friend twice up to 10v10. */
export function classmate(team:0|1,index:number):Classmate {
  const base=roster[(team*5+index)%10]
  if (index<5) return base
  return {...base,shorts:swaps[(index+team)%5],shoe:[0xee5a24,0xf0e5d2,0x1d8f95][index%3],
    sock:{color:white,band:team?orange:teal,rise:base.sock.rise},extras:base.extras.filter(extra=>extra!=='kneepads'&&extra!=='number')}
}
