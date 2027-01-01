import type {Action} from '../../../shared/types'
import {drills,level,xpInLevel,type Profile} from '../game/progression'
import {actionArt} from '../input/touchArt'
import {onLanguageChange,t} from './i18n'
import {icon} from './icons'
import {actionNames,badges,careerStats,cosmetics} from './labels'
import {drillKeys} from './markup'

export const pages=['play','training','club'] as const
export type Page=typeof pages[number]
const ranks=[{name:'Đồng',from:0},{name:'Bạc',from:200},{name:'Vàng',from:500}] as const
const stars=(count:number)=>[1,2,3].map(n=>`<i class="${n<=count?'on':''}">${icon('star')}</i>`).join('')

/** The lobby's three pages, and everything on them that comes from the player's saved career. */
export function career(root:HTMLElement,profile:Profile,keyOf:(action:Action)=>string,wear:(id:string)=>void) {
  const el=<T extends HTMLElement=HTMLElement>(id:string)=>root.querySelector<T>('#'+id)!
  const lobby=el('lobby')
  let drill=0
  let page:Page='play'

  function open(next:Page) {
    page=next
    lobby.dataset.page=next
    for (const view of lobby.querySelectorAll<HTMLElement>('.page')) view.hidden=view.dataset.page!==next
    for (const tab of lobby.querySelectorAll<HTMLElement>('[data-open]')) {
      if (tab.dataset.open===next) tab.setAttribute('aria-current','page')
      else tab.removeAttribute('aria-current')
    }
  }
  function choose(index:number) {
    drill=index
    for (const card of lobby.querySelectorAll<HTMLElement>('[data-drill]')) card.setAttribute('aria-pressed',String(Number(card.dataset.drill)===index))
    const {name,how}=drills[index]
    el('drill-name').textContent=t(name)
    el('drill-how').textContent=t(how)
    el('drill-keys').replaceChildren(...drillKeys[index].map(action=>{
      const item=document.createElement('span'),cap=document.createElement('kbd')
      item.innerHTML=actionArt(action)
      cap.textContent=keyOf(action)||t(actionNames[action])
      item.append(cap)
      return item
    }))
  }

  function refresh() {
    const now=level(profile)
    el('career-level').textContent=t('Cấp {level}',{level:now})
    el('career-xp').style.width=`${xpInLevel(profile)/250*100}%`
    el('club-xp').textContent=`${t('Cấp {level}',{level:now})}, ${profile.xp} XP`
    el('star-count').textContent=t('{count} trên 27 sao',{count:profile.drillStars.reduce((sum,n)=>sum+n,0)})
    for (const card of lobby.querySelectorAll<HTMLElement>('[data-drill]')) {
      const earned=profile.drillStars[Number(card.dataset.drill)],row=card.querySelector('.stars')!
      row.innerHTML=stars(earned)
      row.setAttribute('role','img')
      row.setAttribute('aria-label',t('{count} sao',{count:earned}))
    }
    el('career-stats').replaceChildren(...careerStats.map(([stat,name])=>{
      const item=document.createElement('div'),label=document.createElement('dt'),value=document.createElement('dd')
      label.textContent=t(name)
      value.textContent=String(profile[stat])
      item.append(label,value)
      return item
    }))
    el('badges').replaceChildren(...badges.map(({name,task,stat,need})=>{
      const item=document.createElement('li'),done=profile[stat]>=need
      item.className=done?'done':''
      item.innerHTML=`${icon(done?'star':'lock')}<span><b></b><small></small></span>`
      item.querySelector('b')!.textContent=t(name)
      item.querySelector('small')!.textContent=done?t('Đã đạt'):`${t(task)} (${Math.min(need,profile[stat])}/${need})`
      return item
    }))
    el('cosmetics').replaceChildren(...cosmetics.map(({id,name,task})=>{
      const item=document.createElement('button'),open=profile.unlocked.includes(id),worn=profile.equipped===id
      item.type='button'
      item.disabled=!open
      item.setAttribute('aria-pressed',String(worn))
      item.innerHTML='<b></b><small></small>'
      item.querySelector('b')!.textContent=t(name)
      item.querySelector('small')!.textContent=t(worn?'Đang dùng':open?'Bấm để dùng':task)
      item.onclick=()=>{
        wear(id)
        refresh()
        el('cosmetics').querySelector<HTMLElement>('[aria-pressed="true"]')?.focus()
      }
      return item
    }))
    const claimed=profile.lastDaily===new Date().toISOString().slice(0,10),daily=Math.min(3,profile.dailyProgress)
    el('daily-bar').style.width=`${claimed?100:daily/3*100}%`
    el('daily-task').textContent=claimed?t('Hôm nay xong rồi. Mai có thử thách mới.'):t('{count} trên 3 bàn',{count:daily})
    const points=profile.seasonPoints,at=ranks.filter(rank=>points>=rank.from).length-1,next=ranks[at+1]
    const [year,month]=profile.season.split('-')
    el('season-name').textContent=t('Mùa tháng {month}/{year}',{month:Number(month),year})
    el('season-rank').textContent=t('Hạng {rank}, {points} điểm',{rank:t(ranks[at].name),points})
    el('season-bar').style.width=`${next?(points-ranks[at].from)/(next.from-ranks[at].from)*100:100}%`
    el('season-next').textContent=next?t('Còn {points} điểm lên hạng {rank}',{points:next.from-points,rank:t(next.name)}):t('Bạn đang ở hạng cao nhất.')
    choose(drill)
  }
  for (const tab of lobby.querySelectorAll<HTMLElement>('[data-open]')) tab.onclick=()=>open(tab.dataset.open as Page)
  for (const card of lobby.querySelectorAll<HTMLElement>('[data-drill]')) card.onclick=()=>choose(Number(card.dataset.drill))
  onLanguageChange(refresh)
  open('play')
  refresh()
  return {open,refresh,choose,get drill() {return drill},get page() {return page}}
}
