import {icon,type IconName} from './icons'

/** A row of buttons of which one is on. Groups sharing a name stay in step, so a choice can appear on two screens. */
export const choiceMarkup=(name:string,label:string,options:readonly (readonly [value:string,text:string,icon?:IconName])[],className='')=>
  `<div class="choice ${className}" role="group" aria-label="${label}" data-choice="${name}">${options.map(([value,text,picture])=>
    `<button type="button" data-value="${value}" aria-pressed="false">${picture?icon(picture):''}<span>${text}</span></button>`).join('')}</div>`

export interface Choice<T extends string> {readonly value:T;set(value:T):void}
export function choice<T extends string>(root:ParentNode,name:string,initial:T,picked:(value:T)=>void):Choice<T> {
  const buttons=[...root.querySelectorAll<HTMLButtonElement>(`[data-choice="${name}"] [data-value]`)]
  let value=initial
  const set=(next:T)=>{
    value=next
    for (const button of buttons) button.setAttribute('aria-pressed',String(button.dataset.value===next))
  }
  for (const button of buttons) button.onclick=()=>{
    set(button.dataset.value as T)
    picked(value)
  }
  set(initial)
  return {get value() {return value},set}
}

/** On and off boxes sharing a name stay in step too. */
export function toggle(root:ParentNode,name:string,initial:boolean,changed:(on:boolean)=>void) {
  const boxes=[...root.querySelectorAll<HTMLInputElement>(`[data-toggle="${name}"]`)]
  let on=initial
  const set=(next:boolean)=>{
    on=next
    for (const box of boxes) box.checked=next
  }
  for (const box of boxes) box.onchange=()=>{
    set(box.checked)
    changed(on)
  }
  set(initial)
  return {get on() {return on},set}
}
