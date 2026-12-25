/** Small choices kept on this device. Storage can be blocked, so both calls fail quietly. */
export function readSetting(name:string) {
  try { return localStorage.getItem('mykicks.'+name) } catch { return null }
}
export function saveSetting(name:string,value:string) {
  try { localStorage.setItem('mykicks.'+name,value) } catch {}
}
