import assert from 'node:assert/strict'
import {readdirSync,readFileSync} from 'node:fs'
import {join} from 'node:path'
import {test} from 'node:test'
import {fileURLToPath} from 'node:url'
import {drills,level} from '../client/src/game/progression'
import {GoalLog} from '../client/src/game/goalLog'
import {BallCamera} from '../client/src/game/camera'
import {keyboardLayouts,packKeys,remapKey,unpackKeys,type Maps} from '../client/src/input/keyboard'
import {savedChoice,savedNumber,savedSwitch,saveSetting,saveSwitch} from '../client/src/platform/settings'
import {getLanguage,languages,setLanguage,t,translations,type Language} from '../client/src/ui/i18n'
import * as labels from '../client/src/ui/labels'
import {clock,halfOf} from '../client/src/ui/notebook'
import {drillArt,drillKeys,markup} from '../client/src/ui/markup'
import {formats} from '../shared/formats'
import {makeMatch} from '../shared/physics'

const root=fileURLToPath(new URL('../client/src/',import.meta.url))
const sources=readdirSync(root,{recursive:true,encoding:'utf8'}).filter(name=>name.endsWith('.ts')&&!/characters[\\/]heads/.test(name))
  .map(name=>({name:name.replaceAll('\\','/'),text:readFileSync(join(root,name),'utf8')}))
const vietnamese=/[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i
/** Same in every language, or a name. */
const fixed=new Set(['myKicks','my','Kicks','XP','WASD',...Object.values(languages),...Object.keys(formats)])
const known=(source:string)=>translations.has(source)||fixed.has(source)||!/\p{L}/u.test(source)

test('every text on every screen has a translation',()=>{
  const html=markup(true),missing=new Set<string>()
  for (const [,body] of html.matchAll(/>([^<>]+)</g)) if (!known(body.trim())) missing.add(body.trim())
  for (const [,body] of html.matchAll(/(?:aria-label|title|placeholder)="([^"]+)"/g)) if (!known(body)) missing.add(body)
  for (const {text} of sources) for (const [,body] of text.matchAll(/\bt\('([^']+)'/g)) if (!known(body)) missing.add(body)
  const walk=(value:unknown,skip=false)=>{
    if (typeof value==='string') { if (!skip && !known(value)) missing.add(value) }
    else if (value && typeof value==='object') for (const [key,inner] of Object.entries(value)) walk(inner,key==='id'||key==='stat')
  }
  for (const [name,value] of Object.entries(labels)) if (name!=='careerStats'&&name!=='actionOrder') walk(value)
  for (const [,name] of labels.careerStats) walk(name)
  walk(drills)
  assert.deepEqual([...missing],[])
})
test('no Vietnamese text in the code is left out of the dictionary',()=>{
  const missing:string[]=[]
  for (const {name,text} of sources) {
    // Names of models are for the asset export, not for the screen.
    if (name==='ui/i18n.ts'||name==='ui/markup.ts'||name.startsWith('assets/')) continue
    for (const line of text.split('\n')) {
      if (/^\s*(\/\/|\*|\/\*)/.test(line)) continue
      for (const [,body] of line.replace(/\/\/.*$/,'').matchAll(/'([^'\\\n]+)'/g)) if (vietnamese.test(body) && !known(body)) missing.push(`${name}: ${body}`)
    }
  }
  assert.deepEqual(missing,[])
})
test('every row has six texts that keep the same blanks to fill in',()=>{
  for (const [source,row] of translations) {
    assert.equal(row.length,6,source)
    const blanks=(text:string)=>[...text.matchAll(/\{\w+\}/g)].map(match=>match[0]).sort().join()
    for (const text of row) {
      assert.ok(text.trim(),source)
      assert.equal(blanks(text),blanks(source),`${source} -> ${text}`)
    }
  }
})
test('no translation is kept for a text the game no longer shows',()=>{
  const errors=sources.find(({name})=>name==='ui/i18n.ts')!.text.split('function statusSource')[1]
  const all=sources.filter(({name})=>name!=='ui/i18n.ts').map(({text})=>text).join('\n')+errors+markup(true)
  const shown=(source:string)=>[`'${source}'`,`"${source}"`,`>${source}<`].some(text=>all.includes(text))
  assert.deepEqual([...translations.keys()].filter(source=>!shown(source)),[])
})
test('the page names each action the same way and has no duplicate ids',()=>{
  const html=markup(true),ids=[...html.matchAll(/\sid="([^"]+)"/g)].map(match=>match[1])
  assert.equal(new Set(ids).size,ids.length)
  for (const {name,text} of sources) for (const [,id] of text.matchAll(/\b(?:ui\.)?el(?:<[^>]+>)?\('([\w-]+)'\)/g)) assert.ok(ids.includes(id),`${name} uses #${id}`)
  assert.equal(drillArt.length,drills.length)
  assert.equal(drillKeys.length,drills.length)
  assert.match(markup(false),/id="friends-open"[^>]*hidden/)
  assert.doesNotMatch(html,/\b(?:SHOT|PASS|CHIP|DASH|THRU|TEAL|ORANGE|Training|Daily|Season)\b/)
})
test('the same words in another language',()=>{
  const before=getLanguage()
  setLanguage('en')
  assert.equal(t('{team} thắng!',{team:t('Xanh')}),'Teal wins!')
  setLanguage(before as Language)
})

const store=new Map<string,string>()
Object.assign(globalThis,{localStorage:{getItem:(key:string)=>store.get(key)??null,setItem:(key:string,value:string)=>void store.set(key,value)}})
test('choices are kept, and a stored value the game does not know is ignored',()=>{
  assert.equal(savedChoice('venue',['park','street'],'park'),'park')
  saveSetting('venue','street')
  assert.equal(savedChoice('venue',['park','street'],'park'),'street')
  saveSetting('venue','moon')
  assert.equal(savedChoice('venue',['park','street'],'park'),'park')
  assert.equal(savedSwitch('music',true),true)
  saveSwitch('music',false)
  assert.equal(savedSwitch('music',true),false)
  assert.equal(savedNumber('size',44,76,54),54)
  for (const [raw,value] of [['60',60],['900',54],['',54],['x',54]] as const) {
    saveSetting('size',raw)
    assert.equal(savedNumber('size',44,76,54),value)
  }
})
test('changing a key swaps with the action that had it, and never takes a steering key',()=>{
  const maps:Maps=structuredClone(keyboardLayouts)
  assert.equal(remapKey(maps,'keys','shot','KeyK'),true)
  assert.deepEqual([maps.keys.shot,maps.keys.pass],[['KeyK'],['KeyJ']])
  assert.equal(remapKey(maps,'keys','shot','KeyW'),false)
  assert.equal(remapKey(maps,'keys','shot','ArrowUp'),false)
  assert.deepEqual(maps.keys.shot,['KeyK'])
  // Two players share one keyboard, so their keys may not collide either.
  assert.equal(remapKey(maps,'teal','shot','KeyK'),true)
  assert.deepEqual([maps.teal.shot,maps.orange.pass],[['KeyK'],['KeyF']])
  assert.equal(remapKey(maps,'orange','shot','KeyA'),false)
  assert.deepEqual(unpackKeys(packKeys(maps)),maps)
  for (const raw of [null,'','[]','null','{"keys":{"shot":"KeyQ","pass":[1],"chip":[]}}','{bad']) assert.deepEqual(unpackKeys(raw),keyboardLayouts,String(raw))
})
test('the goal list knows who scored, how and when',()=>{
  const match=makeMatch('3v3'),log=new GoalLog()
  const happen=(tick:number,kind:NonNullable<typeof match.event>['kind'],team:0|1,actor?:number)=>{
    match.tick=tick
    match.event={id:tick,kind,team,actor}
    log.record(match)
    log.record(match)
  }
  match.remainingTicks=900
  happen(10,'shot',0,2)
  happen(20,'save',1,3)
  happen(30,'goal',0)
  happen(50,'bicycle',1,4)
  match.remainingTicks=0
  happen(60,'goal',1)
  happen(100,'shot',0,1)
  happen(900,'goal',0)
  assert.deepEqual(log.goals,[
    {team:0,actor:2,kind:'shot',remainingTicks:900},
    {team:1,actor:4,kind:'bicycle',remainingTicks:900},
    {team:0,actor:undefined,kind:undefined,remainingTicks:900},
  ])
  match.round++
  match.event=null
  log.record(match)
  assert.deepEqual(log.goals,[])
})
test('the team photo stays inside the part the menus leave free',()=>{
  for (const [aspect,frame] of [[16/9,{left:.42,right:1,top:.1,bottom:.68}],[16/9,{left:.5,right:1,top:0,bottom:1}],[.46,{left:0,right:1,top:.08,bottom:.44}],[844/390,{left:.3,right:1,top:.15,bottom:.65}]] as const) {
    const camera=new BallCamera(),match=makeMatch('3v3')
    camera.resize(aspect*900,900)
    Object.assign(camera.frame,frame)
    camera.update(match,0,1/60,0,true)
    camera.lens.updateMatrixWorld()
    const at=(x:number,y:number)=>{
      const point=camera.focus.clone().set(x,y,2).project(camera.lens)
      return {x:point.x*.5+.5,y:.5-point.y*.5}
    }
    for (const point of [at(-1.12,1.9),at(1.12,1.9),at(-1.12,.1),at(1.12,.1)]) {
      assert.ok(point.x>frame.left-.02 && point.x<frame.right+.02,`${aspect}: x ${point.x}`)
      assert.ok(point.y>frame.top-.02 && point.y<frame.bottom+.02,`${aspect}: y ${point.y}`)
    }
  }
})
test('the clock reads the first half until the middle of the match',()=>{
  const match=makeMatch('3v3'),whole=match.remainingTicks
  assert.deepEqual([halfOf(match),clock(whole,6)],[1,'30:00'])
  match.remainingTicks=whole/2+1
  assert.equal(halfOf(match),1)
  match.remainingTicks=whole/2
  assert.deepEqual([halfOf(match),clock(whole/2,6)],[2,'15:00'])
})
test('experience fills a level every 250 points',()=>{
  assert.equal(level({xp:249} as Parameters<typeof level>[0]),1)
  assert.equal(level({xp:250} as Parameters<typeof level>[0]),2)
})
