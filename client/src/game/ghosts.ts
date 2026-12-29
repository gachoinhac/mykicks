import * as T from 'three'
import type {PlayerRig} from './rig'

const life=.40,gap=.52
const vertexShader=`
  #include <common>
  #include <skinning_pars_vertex>
  uniform float age;
  varying vec3 vNormalView,vEye;
  void main() {
    #include <beginnormal_vertex>
    #include <skinbase_vertex>
    #include <skinnormal_vertex>
    #include <defaultnormal_vertex>
    vec3 transformed=position+normal*(0.004+0.030*age);
    #include <skinning_vertex>
    #include <project_vertex>
    // Sits half a metre further back, so the runner always covers the newest copy.
    vec4 behind=projectionMatrix*(mvPosition-vec4(0.0,0.0,0.55,0.0));
    gl_Position.z=behind.z/behind.w*gl_Position.w;
    vNormalView=normalize(transformedNormal);
    vEye=-mvPosition.xyz;
  }`
const fragmentShader=`
  uniform float age;
  uniform vec3 tint;
  varying vec3 vNormalView,vEye;
  void main() {
    // Strong in the middle and gone at the rim, so the figure looks out of focus.
    float facing=clamp(dot(normalize(vNormalView),normalize(vEye)),0.0,1.0);
    float body=smoothstep(0.05,0.85+0.15*age,facing);
    gl_FragColor=vec4(mix(tint,vec3(1.0),0.16*body),body*0.88*pow(1.0-age,1.15));
    #include <colorspace_fragment>
  }`

interface Ghost {body:T.SkinnedMesh;mask:T.SkinnedMesh;look:T.ShaderMaterial;skeleton:T.Skeleton;age:number}

/** Blurred after-images of a dashing player: frozen copies of the pose that swell and fade. */
export class DashGhosts {
  readonly group=new T.Group()
  private pool:Ghost[]=[]
  private next=0
  private last=new Map<PlayerRig,T.Vector3>()
  /** Fills depth first, so an arm does not shine through the chest. */
  private maskLook=new T.ShaderMaterial({vertexShader,fragmentShader:'void main() { gl_FragColor=vec4(0.0); }',uniforms:{age:{value:0}},colorWrite:false,transparent:true})

  constructor(private readonly size:number) {}

  private make(rig:PlayerRig):Ghost {
    const skeleton=new T.Skeleton(rig.mesh.skeleton.bones,rig.mesh.skeleton.boneInverses)
    skeleton.computeBoneTexture()
    // The pose stays as captured; the live bones have moved on.
    skeleton.update=()=>{}
    const look=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:{age:{value:0},tint:{value:new T.Color()}},transparent:true,depthWrite:false}),still=new T.Matrix4()
    const make=(material:T.Material,order:number)=>{
      const mesh=new T.SkinnedMesh(rig.mesh.geometry,material)
      mesh.bind(skeleton,still)
      mesh.frustumCulled=false
      mesh.renderOrder=5+this.pool.length*.02+order
      this.group.add(mesh)
      return mesh
    }
    return {mask:make(this.maskLook,0),body:make(look,.01),look,skeleton,age:1}
  }

  /** Makes one copy ahead of time, so that its shaders are ready before the first dash. */
  prepare(rig:PlayerRig) {
    const ghost=this.make(rig)
    ghost.body.visible=ghost.mask.visible=false
    this.pool.push(ghost)
  }

  /** Call after the rig has taken its pose. */
  follow(rig:PlayerRig,dashing:boolean,color:number) {
    if (!dashing || rig.modelled) { this.last.delete(rig);return }
    const at=rig.root.position,before=this.last.get(rig)
    if (before && before.distanceTo(at)<gap) return
    this.last.set(rig,(before??new T.Vector3()).copy(at))
    const ghost=this.pool.length<this.size?this.pool[this.pool.push(this.make(rig))-1]:this.pool[this.next++%this.size]
    const live=rig.mesh.skeleton
    rig.root.updateMatrixWorld(true)
    live.update()
    ghost.skeleton.boneMatrices!.set(live.boneMatrices!)
    ghost.skeleton.boneTexture!.needsUpdate=true
    for (const mesh of [ghost.body,ghost.mask]) { mesh.geometry=rig.mesh.geometry;mesh.visible=true }
    ghost.look.uniforms.tint.value.set(color)
    ghost.age=0
  }

  update(dt:number) {
    for (const ghost of this.pool) {
      if (ghost.age>=1) continue
      ghost.age=Math.min(1,ghost.age+dt/life)
      ghost.look.uniforms.age.value=ghost.age
      ghost.body.visible=ghost.mask.visible=ghost.age<1
    }
  }

  clear() {
    this.last.clear()
    for (const ghost of this.pool) { ghost.age=1;ghost.body.visible=ghost.mask.visible=false }
  }

  dispose() {
    for (const ghost of this.pool) { ghost.skeleton.dispose();ghost.look.dispose() }
    this.maskLook.dispose()
    this.pool.length=0
    this.group.clear()
    this.last.clear()
  }
}
