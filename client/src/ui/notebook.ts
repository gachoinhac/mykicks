import type {Action,Match} from '../../../shared/types'
import {hz,virtualMatchTicks} from '../../../shared/physics'
import {classmate} from '../assets/characters/roster'
import type {Goal} from '../game/goalLog'
import {actionArt} from '../input/touchArt'
import {getLanguage,hasTranslation,onLanguageChange,statusSource,t} from './i18n'
import {actionNames,actionOrder,kickNames,restartNames,teamNames} from './labels'
import {markup} from './markup'

/** Match minutes shown for the ticks that are left. */
export function clock(ticks:number,rate:number) {
  const seconds=Math.ceil(ticks/hz*rate)
  return [Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':')
}
export const playerName=(match:Match,id:number)=>classmate(match.players[id].team,id%(match.players.length/2)).name
export const halfOf=(match:Match)=>match.remainingTicks>virtualMatchTicks(match.format)/2?1:2

export interface KeyRow {team?:0|1;move:string;key:(action:Action)=>string}
export interface Result {
  match:Match
  goals:Goal[]
  rate:number
  venue:string
  /** Missing online, where no experience is earned. */
  xp?:{parts:[label:string,amount:number,count?:number][];level:number;inLevel:number}
  clips:number
}

export function notebook(root:HTMLElement) {
  root.innerHTML=markup(import.meta.env.VITE_ONLINE!=='off')
  const el=<T extends HTMLElement=HTMLElement>(id:string)=>root.querySelector<T>('#'+id)!
  const write=(element:Element,text:string)=>{ if (element.textContent!==text) element.textContent=text }

  const text:[Text,string][]=[]
  const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
  while (walker.nextNode()) {
    const node=walker.currentNode as Text
    if (hasTranslation(node.data.trim())) text.push([node,node.data])
  }
  const attributes=[...root.querySelectorAll('[aria-label],[title],[placeholder]')].flatMap(element=>
    ['aria-label','title','placeholder'].flatMap(name=>{
      const value=element.getAttribute(name)
      return value===null?[]:[{element,name,value}]
    }),
  )
  let statusMessage=''
  /** Messages about rooms and connections, shown where the player asked for one. */
  const status=(message:string)=>{
    statusMessage=message
    el('status').textContent=t(statusSource(message))
  }
  function localize() {
    document.documentElement.lang=getLanguage()
    for (const [node,source] of text) node.data=source.replace(source.trim(),t(source.trim()))
    for (const {element,name,value} of attributes) element.setAttribute(name,t(value))
    status(statusMessage)
  }
  onLanguageChange(localize)
  localize()
  // A button clicked with the mouse would otherwise swallow the next Space.
  el('hud').addEventListener('click',event=>{ if (event.detail) (document.activeElement as HTMLElement|null)?.blur() })

  const waiting:{text:string;ms:number}[]=[]
  let toastUntil=0
  /** A short message over whatever screen is open. Several in a row wait their turn. */
  function toast(text:string,ms=3600) { waiting.push({text,ms}) }
  function updateToast(now:number) {
    const box=el('toast')
    if (now<toastUntil) return
    const next=waiting.shift()
    box.hidden=!next
    if (!next) return
    box.textContent=next.text
    toastUntil=now+next.ms
  }

  function score(match:Match,rate:number) {
    write(el('timer'),clock(match.remainingTicks,rate))
    el('timer').classList.toggle('urgent',match.remainingTicks/hz<=10)
    write(el('half'),t('Hiệp {half}',{half:halfOf(match)}))
    for (const side of root.querySelectorAll<HTMLElement>('#score .side')) write(side.querySelector('b')!,String(match.score[Number(side.dataset.team)]))
  }

  /** The big words over the pitch: a goal, a set piece or the final whistle. */
  function celebration(match:Match,over:boolean) {
    const box=el('goal'),goal=match.pause>0 && match.event?.kind==='goal'
    const team=match.restart?.team??match.event?.team
    box.hidden=!over && !match.restart && !goal
    if (box.hidden) return
    box.dataset.kind=match.restart && !over?'restart':'goal'
    if (team===undefined || over && !goal) delete box.dataset.team
    else box.dataset.team=String(team)
    write(box,over && !goal?t(match.finishReason==='firstToFive'?'Đủ 5 bàn!':'Hết giờ!')
      :match.restart?t('{what}, bóng của {team}',{what:t(restartNames[match.restart.kind]),team:t(teamNames[match.restart.team])})
        :t('{team} ghi bàn!',{team:t(teamNames[match.event!.team])}))
  }

  const cards=[el('player-one'),el('player-two')]
  for (const card of cards) card.innerHTML='<b></b><div><span></span><div class="bar"><i></i></div></div>'
  function playerCards(match:Match,first:number,second:number|null) {
    ;[first,second].forEach((id,index)=>{
      const card=cards[index],player=id===null?undefined:match.players[id]
      card.hidden=!player
      if (!player) return
      card.dataset.team=String(player.team)
      card.classList.toggle('shared',second!==null)
      write(card.querySelector('b')!,String(player.id%(match.players.length/2)+1))
      const name=playerName(match,player.id)
      write(card.querySelector('span')!,second===null?t('{name} (bạn)',{name}):name)
      card.classList.toggle('tired',player.tired)
      card.querySelector<HTMLElement>('i')!.style.width=`${Math.round(player.stamina*100)}%`
    })
  }

  let noteAction:(()=>void)|undefined
  /** The strip under the score: the drill being practised, or the room. */
  function note(text:string,action='',run?:()=>void) {
    const button=el('note-action')
    el('match-note').hidden=!text
    write(el('note-text'),text)
    write(button,action)
    button.hidden=!action
    noteAction=run
  }
  el('note-action').onclick=()=>noteAction?.()

  /** Speech bubble over the player who did something, or a plain banner when no kind is given. */
  function say(text:string,kind?:string,who?:string) {
    const bubble=el('action-callout')
    bubble.replaceChildren(text)
    if (who) {
      const small=document.createElement('small')
      small.textContent=who
      bubble.append(small)
    }
    if (kind) bubble.dataset.kind=kind
    else {
      delete bubble.dataset.kind
      bubble.classList.remove('speech')
    }
  }
  function pointBubble(at:{x:number;y:number}|undefined) {
    const bubble=el('action-callout')
    bubble.classList.toggle('speech',Boolean(at))
    if (!at) return
    const half=bubble.offsetWidth/2+8,top=bubble.offsetHeight+90
    bubble.style.setProperty('--x',String(Math.round(Math.max(half,Math.min(root.clientWidth-half,at.x)))))
    bubble.style.setProperty('--y',String(Math.round(Math.max(top,Math.min(root.clientHeight-120,at.y)))))
  }
  function skipVotes(votes:readonly [number,number]|null,mine:boolean,watching:boolean) {
    const note=el('skip-note')
    write(el('skip-votes'),votes?votes.join('/'):'')
    el('skip-replay').setAttribute('aria-pressed',String(Boolean(votes)&&mine))
    note.hidden=!votes || watching
    if (votes) write(note,t('Bỏ qua xem lại {votes}/{need}, chờ người còn lại',{votes:votes[0],need:votes[1]}))
  }

  function keyStrip(rows:KeyRow[]) {
    el('hints').replaceChildren(...rows.map(({team,move,key})=>{
      const row=document.createElement('div')
      row.innerHTML=`${team===undefined?'':`<strong class="team-tag" data-team="${team}"></strong>`}<span class="key move"><b></b><kbd></kbd></span>`+
        actionOrder.map(action=>`<span class="key">${actionArt(action)}<b></b><kbd></kbd></span>`).join('')
      if (team!==undefined) row.querySelector('strong')!.textContent=t(teamNames[team])
      const keys=[...row.querySelectorAll('.key')]
      const fill=(at:number,name:string,cap:string)=>{
        keys[at].querySelector('b')!.textContent=name
        keys[at].querySelector('kbd')!.textContent=cap
      }
      fill(0,t('Di chuyển'),move)
      actionOrder.forEach((action,index)=>fill(index+1,t(actionNames[action]),key(action)))
      return row
    }))
    el('hints').classList.toggle('two',rows.length>1)
  }

  function showResult(result:Result|undefined) {
    const {match}=result??{}
    el('result').hidden=!result
    if (!result || !match) return
    const [a,b]=match.score
    write(el('result-title'),a===b?t('Hòa!'):t('{team} thắng!',{team:t(teamNames[a>b?0:1])}))
    write(el('result-info'),`${t(match.finishReason==='firstToFive'?'Đủ 5 bàn':'Hết giờ')}. ${match.format}, ${t(result.venue)}`)
    for (const flip of root.querySelectorAll<HTMLElement>('.flip')) {
      const team=Number(flip.dataset.team) as 0|1
      write(flip,String(match.score[team]))
      flip.setAttribute('aria-label',`${t(teamNames[team])} ${match.score[team]}`)
    }
    el('result-xp').hidden=!result.xp
    if (result.xp) {
      const {parts,level,inLevel}=result.xp
      write(el('xp-total'),`+${parts.reduce((sum,part)=>sum+part[1],0)} XP`)
      write(el('xp-parts'),parts.filter(part=>part[1]).map(([label,amount,count])=>`${t(label,{count:count??0})} ${amount}`).join(', '))
      el('xp-bar').style.width=`${inLevel/250*100}%`
      write(el('xp-next'),t('Cấp {level}, còn {xp} XP lên cấp {next}',{level,xp:250-inLevel,next:level+1}))
    }
    el('result-goals').replaceChildren(...(result.goals.length?result.goals:[undefined]).map(goal=>{
      const row=document.createElement('li')
      if (!goal) {
        row.className='quiet'
        row.textContent=t('Chưa có bàn nào.')
        return row
      }
      row.dataset.team=String(goal.team)
      const part=(name:string,value:string)=>{
        const piece=document.createElement(name)
        piece.textContent=value
        row.append(piece)
      }
      part('time',clock(goal.remainingTicks,result.rate))
      part('b',goal.actor===undefined?t(teamNames[goal.team]):playerName(match,goal.actor))
      part('span',goal.kind?t(kickNames[goal.kind]):t('Bóng đổi hướng'))
      return row
    }))
    el('round-review').hidden=!result.clips
    el('round-review').querySelector('span')!.textContent=t('Xem {count} bàn',{count:result.clips})
  }

  /** The part of the screen the lobby leaves free for the team photo, as fractions of the whole. */
  function photoFrame() {
    const width=root.clientWidth||1,height=root.clientHeight||1
    const box=(selector:string)=>root.querySelector(selector)?.getBoundingClientRect()
    const frame={left:0,right:1,top:0,bottom:1}
    const upright=height>width
    const over=(panel:DOMRect|undefined)=>{
      if (!panel?.width) return
      if (upright) frame.bottom=Math.min(frame.bottom,panel.top/height)
      else frame.left=Math.max(frame.left,panel.right/width)
    }
    if (!el('result').hidden) over(box('.result-card'))
    else if (!el('lobby').hidden) {
      const top=box('.tools'),dock=box('.dock')
      if (dock?.height) frame.bottom=dock.top/height
      const headline=box('.headline')
      if (upright && headline?.height) frame.bottom=headline.top/height
      // On a small phone heads may reach past the two buttons in the corner.
      if (top?.height) frame.top=Math.min(top.bottom/height,Math.max(.03,frame.bottom-.25))
      if (!upright) frame.left=(headline?.right??0)/width
    }
    return frame.right-frame.left>.2 && frame.bottom-frame.top>.1?frame:{left:0,right:1,top:0,bottom:1}
  }

  return {el,status,toast,updateToast,score,celebration,playerCards,note,say,pointBubble,skipVotes,keyStrip,showResult,photoFrame}
}
