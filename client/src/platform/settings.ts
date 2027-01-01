/** Choices kept on this device. Storage can be blocked, so both calls fail quietly. */
export function readSetting(name:string) {
  try { return localStorage.getItem('mykicks.'+name) } catch { return null }
}
export function saveSetting(name:string,value:string) {
  try { localStorage.setItem('mykicks.'+name,value) } catch {}
}
/** The stored choice when it is still one the game knows, otherwise the fallback. */
export function savedChoice<T extends string>(name:string,allowed:readonly T[],fallback:T):T {
  const saved=readSetting(name)
  return allowed.find(value=>value===saved)??fallback
}
export function savedSwitch(name:string,fallback:boolean) {
  return savedChoice(name,['on','off'],fallback?'on':'off')==='on'
}
export const saveSwitch=(name:string,on:boolean)=>saveSetting(name,on?'on':'off')
export function savedNumber(name:string,min:number,max:number,fallback:number) {
  const saved=readSetting(name),value=Number(saved)
  return saved!==null && saved!=='' && value>=min && value<=max?value:fallback
}
