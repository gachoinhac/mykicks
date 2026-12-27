import * as T from 'three'
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js'

/** One entry of `vfx` in the manifest. */
export interface Preset {
  file:string;element:string;layer:'body'|'ground'|'attachment'|'world'|'particle'
  socket:string|null;clip?:string;blending:'additive'|'normal'
  columns?:number;rows?:number;fps?:number
}
const loader=new GLTFLoader()

/** Brightens a shell where it is seen edge-on, which a GLB file cannot say by itself. */
export function rimGlow(material:T.MeshBasicMaterial,power=2.2) {
  material.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vRimN,vRimE;')
      .replace('#include <project_vertex>','#include <project_vertex>\nvRimN=normalMatrix*normal;vRimE=-mvPosition.xyz;')
    shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vRimN,vRimE;')
      .replace('#include <opaque_fragment>',`diffuseColor.a*=0.12+1.0*pow(1.0-abs(dot(normalize(vRimN),normalize(vRimE))),${power.toFixed(2)});\n#include <opaque_fragment>`)
  }
  material.customProgramCacheKey=()=>'rim'+power
}

/** An effect on its own: attach it to any figure with the same sockets, and take it off again. */
export class Effect {
  readonly root=new T.Group()
  private readonly mixer:T.AnimationMixer

  private constructor(readonly preset:Preset,scene:T.Object3D,clips:T.AnimationClip[]) {
    this.root.add(scene)
    this.mixer=new T.AnimationMixer(scene)
    for (const clip of clips) this.mixer.clipAction(clip).play()
    scene.traverse(node=>{
      if (!(node instanceof T.Mesh)) return
      node.frustumCulled=false
      node.renderOrder=preset.layer==='ground'?3:6
      for (const material of [node.material].flat() as T.MeshBasicMaterial[]) {
        if (material.transparent) material.depthWrite=false
        if (preset.blending==='additive') {
          material.blending=T.AdditiveBlending
          material.transparent=true
          material.depthWrite=false
        }
        // Clear in the middle, so the clothes stay readable inside it.
        if (/shield|aura/.test(material.name)) rimGlow(material,/aura/.test(material.name)?1.6:2.2)
      }
    })
  }

  static async load(url:string,preset:Preset) {
    const {scene,animations}=await loader.loadAsync(url+preset.file)
    return new Effect(preset,scene,animations)
  }

  /** Puts the effect on a figure. A ground ring, a body effect and something in a hand can be on at once. */
  attach(figure:T.Object3D,socket=this.preset.socket) {
    const place=socket?figure.getObjectByName(socket):figure
    if (!place) throw new Error(`No ${socket} on this figure`)
    place.add(this.root)
    return this
  }
  remove() { this.root.removeFromParent() }
  update(dt:number) { this.mixer.update(dt) }
}

/** Plays a burst sheet on a card that faces the camera. */
export class Flipbook {
  readonly sprite:T.Sprite
  private time=0
  constructor(texture:T.Texture,private readonly preset:Preset) {
    const {columns=4,rows=4}=preset
    texture.colorSpace=T.SRGBColorSpace
    texture.repeat.set(1/columns,1/rows)
    this.sprite=new T.Sprite(new T.SpriteMaterial({map:texture,blending:T.AdditiveBlending,depthWrite:false}))
    this.update(0)
  }
  /** Returns false when the burst is over. */
  update(dt:number) {
    const {columns=4,rows=4,fps=24}=this.preset,frame=Math.min(columns*rows-1,Math.floor((this.time+=dt)*fps))
    this.sprite.material.map!.offset.set(frame%columns/columns,1-(1+Math.floor(frame/columns))/rows)
    return this.time*fps<columns*rows
  }
}
