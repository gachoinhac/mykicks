import * as T from 'three'

const shadowSide={[T.FrontSide]:T.BackSide,[T.BackSide]:T.FrontSide,[T.DoubleSide]:T.DoubleSide} as Record<T.Side,T.Side>

/** The parts of three's own program record that its types leave out. */
interface Program {usedTimes:number;isReady():boolean;getUniforms():unknown}

/**
 * Has the browser compile every shader in the background before the first draw.
 * Left to the first draw, each one is compiled on its own while the page stands still: seven seconds in all on a desktop.
 */
export class ShaderWarmer {
  private kept=new Set<Program>()
  private used=new Set<Program>()
  private seen=new Set<string>()
  private target=new T.WebGLRenderTarget(1,1)
  private depth=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking})

  constructor(private renderer:T.WebGLRenderer,private world:T.Scene,private camera:T.Camera) {}

  /** Starts on whatever joined the world since the last call, or on all of it. Does not wait. */
  start(all=false) {
    const fresh:T.Object3D[]=[],casters:T.Mesh[]=[]
    if (all) this.seen.clear()
    this.world.traverse(item=>{
      const {material}=item as T.Mesh
      if (!material) return
      const key=`${item.type} ${[material].flat().map(m=>m.uuid)}`
      if (this.seen.has(key)) return
      this.seen.add(key)
      fresh.push(item)
      if (item instanceof T.Mesh && item.castShadow) casters.push(item)
    })
    if (fresh.length) this.compile(fresh)
    if (casters.length) this.shadows(casters)
  }

  /** Goes on until the first draw will not have to wait for any of them, taking them into use one at a time. */
  *finish():Generator<void|'wait'> {
    this.start(true)
    // A driver that never reports back must not keep the pitch away for good.
    const limit=performance.now()+20000
    for (const program of [...this.renderer.info.programs??[]] as unknown as Program[]) {
      // Counted as one more user, so it outlives its materials: the next pitch needs nearly all of them again.
      if (!this.kept.has(program)) program.usedTimes++
      this.kept.add(program)
    }
    for (const program of this.kept) if (!this.used.has(program)) {
      while (!program.isReady() && performance.now()<limit) yield 'wait'
      program.getUniforms()
      this.used.add(program)
      yield
    }
  }

  dispose() {
    this.target.dispose()
    this.depth.dispose()
  }

  private compile(items:T.Object3D[]) {
    const list={traverse:(visit:(item:T.Object3D)=>void)=>items.forEach(visit),traverseVisible() {}}
    this.renderer.compile(list as unknown as T.Object3D,this.camera,this.world)
  }

  /** The renderer picks shadow materials only while it draws, so this follows the same rules as its shadow pass. */
  private shadows(casters:T.Mesh[]) {
    const {fog}=this.world,before=this.renderer.getRenderTarget()
    this.world.fog=null
    this.renderer.setRenderTarget(this.target)
    for (const caster of casters) for (const look of [caster.material].flat()) {
      const material=(caster.customDepthMaterial??this.depth) as T.MeshDepthMaterial,{map=null,alphaMap=null}=look as T.MeshStandardMaterial
      Object.assign(material,{side:look.shadowSide??shadowSide[look.side],map,alphaMap,alphaTest:look.alphaTest})
      const own=caster.material
      caster.material=material
      this.compile([caster])
      caster.material=own
    }
    this.renderer.setRenderTarget(before)
    this.world.fog=fog
  }
}
