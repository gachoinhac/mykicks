import type {CharacterLook} from './character'

export type Extra='glasses'|'headband'|'cap'|'jacket'|'plaster'|'freckles'|'wristband'|'kneepads'|'hood'|'undershirt'|'oddsocks'|'collar'
export type Hair='spikes'|'curls'|'ponytail'|'quiff'|'bob'|'long'|'crop'|'braids'|'mop'|'bun'
/** How a student stands in the team photo. */
export type Stance='hips'|'wave'|'relaxed'|'crossed'|'fist'
export interface Classmate extends Omit<CharacterLook,'seed'|'keeper'|'referee'> {
  name:string
  stance:Stance
  shoe:number
  tee:'plain'|'ringer'|'stripe'|'raglan'
}

const khaki=0xc2a36d,navy=0x2b3d63,denim=0x4b74a3,grey=0x7d818b,olive=0x737b48,wine=0x7a3543,black=0x2c2d38
const brown=0x7a4526,green=0x3f7a4c,blue=0x3b74a8,amber=0xa8692a,dark=0x4a2f2a

/** Ten friends, five a side. Index 0 of each side keeps goal. */
export const roster:Classmate[]=[
  {name:'Bo',mood:'fierce',stance:'crossed',iris:dark,skin:0xc08058,hair:0x1c1b26,style:'crop',shorts:black,trim:0xfff3d9,shoe:0xe9532c,height:1.05,build:1.22,tee:'plain',extras:['kneepads','plaster']},
  {name:'Na',mood:'grin',stance:'hips',iris:brown,skin:0xf6c79c,hair:0x6b3323,style:'ponytail',shorts:navy,trim:0xffd24a,shoe:0xf4735a,height:.95,build:.92,tee:'ringer',extras:['wristband','oddsocks'],lashes:true},
  {name:'Tí',mood:'cheer',stance:'fist',iris:dark,skin:0xdc9c6c,hair:0x191a26,style:'spikes',shorts:khaki,trim:0xfff3d9,shoe:0x3e93d0,height:.90,build:.96,tee:'plain',extras:['plaster','undershirt']},
  {name:'Khoa',mood:'smirk',stance:'relaxed',iris:blue,skin:0xf9d2a9,hair:0x33262e,style:'quiff',shorts:grey,trim:0xfff3d9,shoe:0xf4ead2,height:1.08,build:.94,tee:'raglan',extras:['glasses','collar']},
  {name:'My',mood:'grin',stance:'wave',iris:amber,skin:0x96603f,hair:0x2a1a24,style:'long',shorts:khaki,trim:0xf7a83b,shoe:0xf2c53d,height:1.01,build:.93,tee:'plain',extras:['headband','wristband'],lashes:true},
  {name:'Su',mood:'smirk',stance:'crossed',iris:green,skin:0xfbd9b6,hair:0x22243a,style:'bob',shorts:denim,trim:0xfff3d9,shoe:0x46a79b,height:1.04,build:1,tee:'plain',extras:['kneepads','headband'],lashes:true},
  {name:'Bin',mood:'cheer',stance:'wave',iris:green,skin:0xfad0a6,hair:0xd0602a,style:'curls',shorts:khaki,trim:0xffe2a8,shoe:0x3e93d0,height:.92,build:1.12,tee:'ringer',extras:['freckles','oddsocks']},
  {name:'Vy',mood:'fierce',stance:'hips',iris:brown,skin:0xedb283,hair:0x40272a,style:'braids',shorts:denim,trim:0xffd24a,shoe:0xf4ead2,height:.93,build:.90,tee:'stripe',extras:['wristband'],lashes:true},
  {name:'Long',mood:'smirk',stance:'relaxed',iris:dark,skin:0xdba070,hair:0x1e1e2b,style:'mop',shorts:navy,trim:0xfff3d9,shoe:0xf2c53d,height:1.07,build:1.02,tee:'plain',extras:['cap','jacket']},
  {name:'Đạt',mood:'grin',stance:'fist',iris:amber,skin:0x85543a,hair:0x181822,style:'bun',shorts:olive,trim:0xfff3d9,shoe:0xe9532c,height:1.02,build:1.04,tee:'raglan',extras:['hood','wristband']},
]

const swaps=[wine,khaki,denim,olive,grey]
/** Larger formats reuse the ten faces with other clothes, so no side has the same friend twice up to 10v10. */
export function classmate(team:0|1,index:number):Classmate {
  const base=roster[(team*5+index)%10]
  if (index<5) return base
  return {...base,shorts:swaps[(index+team)%5],shoe:[0xe9532c,0xf4ead2,0x46a79b][index%3],extras:base.extras.filter(extra=>extra!=='kneepads'&&extra!=='jacket')}
}
