import * as T from 'three'

const life=.40,gap=.52
//SHADERS
interface Ghost {meshes:T.SkinnedMesh[];look:T.ShaderMaterial;age:number}

/** Blurred after-images of a dashing figure: frozen copies of the pose that swell and fade. */
export class DashGhosts {
  readonly group=new T.Group()
  private ghosts:Ghost[]=[]
  private last=new Map<T.Object3D,T.Vector3>()
  /** Fills depth first, so an arm does not shine through the chest. */
  private maskLook=new T.ShaderMaterial({vertexShader,fragmentShader:'void main() { gl_FragColor=vec4(0.0); }',uniforms:{age:{value:0}},colorWrite:false,transparent:true})

  /** Call after the figure has taken its pose. */
  follow(root:T.Object3D,dashing:boolean,color:T.ColorRepresentation) {
    if (!dashing) { this.last.delete(root);return }
    const at=root.position,before=this.last.get(root)
    if (before && before.distanceTo(at)<gap) return
    this.last.set(root,at.clone())
    root.updateMatrixWorld(true)
    const look=new T.ShaderMaterial({vertexShader,fragmentShader,uniforms:{age:{value:0},tint:{value:new T.Color(color)}},transparent:true,depthWrite:false}),meshes:T.SkinnedMesh[]=[]
    root.traverseVisible(node=>{
      if (!(node instanceof T.SkinnedMesh)) return
      const skeleton=new T.Skeleton(node.skeleton.bones,node.skeleton.boneInverses)
      skeleton.computeBoneTexture()
      skeleton.update()
      // The pose stays as captured; the live bones move on.
      skeleton.update=()=>{}
      for (const [material,order] of [[this.maskLook,5],[look,5.01]] as const) {
        const copy=new T.SkinnedMesh(node.geometry,material)
        copy.bind(skeleton,new T.Matrix4())
        copy.frustumCulled=false
        copy.renderOrder=order
        meshes.push(copy)
        this.group.add(copy)
      }
    })
    this.ghosts.push({meshes,look,age:0})
  }

  update(dt:number) {
    for (const ghost of this.ghosts) {
      ghost.age=Math.min(1,ghost.age+dt/life)
      ghost.look.uniforms.age.value=ghost.age
      if (ghost.age===1) remove(ghost)
    }
    this.ghosts=this.ghosts.filter(ghost=>ghost.age<1)
  }

  dispose() {
    this.ghosts.forEach(remove)
    this.ghosts.length=0
    this.last.clear()
    this.maskLook.dispose()
  }
}

function remove(ghost:Ghost) {
  for (const mesh of ghost.meshes) { mesh.skeleton.dispose();mesh.removeFromParent() }
  ghost.look.dispose()
}
