import {assetUrl} from '../assets/assetManifest'
import type {Match,Venue} from '../../../shared/types'
import {GameAudio} from './audio'
import type {CameraMode} from './cameraModes'
import type {FormationMode} from './matchAssets'
import type {GameScene} from './scene'
import type {WeatherMode} from './weather'
import './pitch.css'

type Settings={setCamera:CameraMode;setNight:boolean;setStyle:string;setWeather:WeatherMode;setFormationBoard:FormationMode;setSecondPlayer:number|null;setVenue:Venue;setPhotoFrame:{left:number;right:number;top:number;bottom:number}}

/**
 * Stands where the 3D pitch will be, so that the menu works before a line of the 3D code has arrived.
 * It remembers what it is told and passes everything on once the scene is there.
 */
export class Stage {
  scene?:GameScene
  private wishes=new Map<keyof Settings,()=>void>()
  private audio=new GameAudio()

  constructor(private container:HTMLElement,private failed:(error:unknown)=>void) { void this.load() }

  private async load() {
    // Let the menu be painted first.
    await new Promise<void>(done=>{ requestAnimationFrame(()=>setTimeout(done));setTimeout(done,300) })
    let code:typeof import('./scene')|undefined
    while (!code) {
      try { code=await import('./scene') }
      catch { await new Promise(done=>setTimeout(done,2000)) }
    }
    try { this.scene=new code.GameScene(this.container,this.audio) }
    catch (error) { return this.failed(error) }
    for (const wish of this.wishes.values()) wish()
    this.wishes.clear()
  }
  set<K extends keyof Settings>(name:K,value:Settings[K]) {
    const apply=()=>(this.scene![name] as (value:Settings[K])=>void)(value)
    if (this.scene) apply()
    else this.wishes.set(name,apply)
  }
  ready(match:Match) { return Boolean(this.scene?.ready(match)) }
  finished(match:Match) { return Boolean(this.scene?.finished(match)) }
  reset() { this.scene?.reset() }
  render(...args:Parameters<GameScene['render']>) { this.scene?.render(...args) }
  screenPoint(id:number) { return this.scene?.screenPoint(id) }
  unlockAudio() {
    this.audio.samples.music=assetUrl('music')
    void this.audio.unlock()
  }
  setMuted(muted:boolean) { this.audio.setMuted(muted) }
  setMusic(on:boolean) { this.audio.setMusic(on) }
}
