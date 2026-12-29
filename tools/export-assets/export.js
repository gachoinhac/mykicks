// Cuts every figure into wearable parts and saves them as GLB files. Runs inside the Vite dev server, started by export.py.
const post=(path,body)=>fetch('http://127.0.0.1:5313/'+path,{method:'POST',body}).then(r=>{if(!r.ok)throw new Error(path)})
const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').replace(/Đ/g,'D').toLowerCase().replace(/[^a-z0-9]+/g,'_')
const colours={white:0xf6f2ea,cream:0xe6d8b8,grey:0x92929a,charcoal:0x3a3c44,black:0x202126,red:0xb8322c,orange:0xf07a3a,yellow:0xf0c040,green:0x4c7a48,olive:0x6a6a3c,teal:0x2f979c,blue:0x3a70b4,navy:0x323c58,brown:0x5a3a2a,chestnut:0x8a5238,khaki:0xb89c70,pink:0xdc9a96,silver:0xc8c6c4}
const tones={light:0xf3c4a8,warm:0xe6a878,tan:0xc78a60,brown:0xa9694a,deep:0x7c4a34}

/** v02: the first figures, improved in place. */
const V='v02'

export async function setup(){
 const src=await (await fetch('/src/game/rig.ts')).text()
 const T=await import(/* @vite-ignore */ src.match(/from "([^"]*deps\/three[^"]*)"/)[1])
 const at='/node_modules/three/examples/jsm/'
 const {bicycleTicks:R2}=await import(/* @vite-ignore */ src.match(/from "([^"]*physics[^"]*)"/)[1])
 const [{GLTFExporter},{GLTFLoader},{mergeGeometries},C,R,F,J,F2,P,K,{Sculpt}]=await Promise.all([at+'exporters/GLTFExporter.js',at+'loaders/GLTFLoader.js',at+'utils/BufferGeometryUtils.js',
  '/src/assets/characters/character.ts','/src/assets/characters/roster.ts','/src/assets/characters/faces.ts','/src/assets/characters/jersey.ts','/src/assets/characters/folk.ts','/src/assets/venues/props.ts','/src/assets/characters/palette.ts','/src/game/sculpt.ts'].map(p=>import(/* @vite-ignore */ p)))
 await (await import(/* @vite-ignore */ '/src/assets/characters/heads/index.ts')).loadAllFigures()
 const v=(...a)=>new T.Vector3(...a),step=T.MathUtils.smoothstep,near=(hex,list)=>{const c=new T.Color(hex),d=new T.Color();return Object.entries(list).map(([n,h])=>{d.set(h);return [(c.r-d.r)**2+(c.g-d.g)**2+(c.b-d.b)**2,n]}).sort((a,b)=>a[0]-b[0])[0][1]}

 /** Skeleton in metres, figure facing +Z, so its left side is +X. `p` gives joint positions for one side. */
 function rig({hip,chest,neck,head,shoulder,elbow,wrist,leg,knee,ankle}){
  const bones={},add=(name,parent,p)=>{const b=new T.Bone();b.name=name;b.userData.world=p.clone();b.position.copy(p);if(parent){b.position.sub(bones[parent].userData.world);bones[parent].add(b)}bones[name]=b}
  add('Root',null,v());add('Hips','Root',v(0,hip,0));add('Spine','Hips',v(0,(hip+chest)/2,0));add('Chest','Spine',v(0,chest,0));add('Neck','Chest',v(0,neck,0));add('Head','Neck',v(0,head,0))
  for(const [s,k] of [['L',1],['R',-1]]){const m=p=>v(p.x*k,p.y,p.z)
   add('Shoulder.'+s,'Chest',v(shoulder.x*.45*k,shoulder.y,0));add('UpperArm.'+s,'Shoulder.'+s,m(shoulder));add('LowerArm.'+s,'UpperArm.'+s,m(elbow));add('Hand.'+s,'LowerArm.'+s,m(wrist))
   add('UpperLeg.'+s,'Hips',m(leg));add('LowerLeg.'+s,'UpperLeg.'+s,m(knee));add('Foot.'+s,'LowerLeg.'+s,m(ankle));add('Toe.'+s,'Foot.'+s,m(ankle).add(v(0,-ankle.y*.7,.11)))}
  const socket=(name,bone,x,y,z)=>{const o=new T.Object3D();o.name=name;o.position.set(x,y,z);bones[bone].add(o)}
  socket('Socket_Head','Head',0,.24,0);socket('Socket_Face_Eyes','Head',0,.20,.20);socket('Socket_Hand_L','Hand.L',0,-.045,0);socket('Socket_Hand_R','Hand.R',0,-.045,0);socket('Socket_Back','Chest',0,.05,-.15);socket('Socket_Waist','Hips',0,0,.15);socket('Ground_Z0','Root',0,0,0)
  return bones
 }
 /** The game's fourteen bones become named ones. In the game "L" is the side at -X, which is the figure's right. */
 const j=C.joints,playerRig=()=>rig({hip:j.hips,chest:j.hips+j.chest,neck:j.hips+j.chest+.30,head:j.hips+j.chest+j.neck,shoulder:v(j.armX,j.hips+j.chest+j.armY,0),elbow:v(j.armX,j.hips+j.chest+j.armY+j.elbow,0),wrist:v(j.armX,j.hips+j.chest+j.armY+j.elbow+j.wrist,0),
  leg:v(j.legX,j.hips+j.legY,0),knee:v(j.legX,j.hips+j.legY+j.knee,0),ankle:v(j.legX,j.hips+j.legY+j.knee+j.ankle,0)})
 const named=['Hips','Chest','Head','Head','UpperLeg.R','LowerLeg.R','Foot.R','UpperArm.R','LowerArm.R','UpperLeg.L','LowerLeg.L','Foot.L','UpperArm.L','LowerArm.L']
 const wristY=j.hips+j.chest+j.armY+j.elbow+j.wrist
 const playerWeights=(part,i,p)=>{const g=part.geometry,a=g.getAttribute('skinIndex'),w=g.getAttribute('skinWeight'),out=[]
  for(const k of ['X','Y']){const value=w['get'+k](i);if(!value)continue;const name=named[a['get'+k](i)]
   if(name.startsWith('LowerArm')){const h=step(wristY-p.y,-.01,.03);out.push([name,value*(1-h)],[name.replace('LowerArm','Hand'),value*h])}
   else if(name.startsWith('Foot')){const h=step(p.z,.10,.15);out.push([name,value*(1-h)],[name.replace('Foot','Toe'),value*h])}
   else out.push([name,value])}
  return out}
 const clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),down=()=>v(0,-1,0)
 /** The sculpted spectators are modelled in their stance, so weights follow the limbs and not the height. */
 const folkWeights=(person,joints)=>(part,i,p)=>{const limb=part.limbs[i],{hip,shoulder}=person,slot=part.slot
  if(limb==='head'||/^(head|hair|eye_)/.test(slot))return [['Head',1]]
  const along=(s)=>{const [a,b,c]=joints['arm'+s],ab=b.clone().sub(a),bc=c.clone().sub(b),q=p.clone().sub(a),t=q.dot(ab)/ab.lengthSq(),u=p.clone().sub(b).dot(bc)/bc.lengthSq()
    const near=(o,d,k)=>p.distanceTo(o.clone().addScaledVector(d,clamp(k,0,1)));return {a,b,c,t,u,ab,bc,upper:near(a,ab,t),fore:near(b,bc,u)}}
  const arm=(s,share)=>{const m=along(s),bend=clamp(.5+(m.upper-m.fore)/.09+(m.u<0?-.2:0),0,1),e=bend*bend*(3-2*bend),h=step((m.u-1)*m.bc.length(),-.03,.01);return [['Chest',1-share],['UpperArm.'+s,share*(1-e)],['LowerArm.'+s,share*e*(1-h)],['Hand.'+s,share*e*h]]}
  const leg=(s,share)=>{const [a,b,c]=joints['leg'+s],e=step(b.y-p.y,-.05,.05),f=step(c.y+.01-p.y,-.02,.02),t=step(p.z,c.z+.09,c.z+.13);return [['Hips',1-share],['UpperLeg.'+s,share*(1-e)],['LowerLeg.'+s,share*e*(1-f)],['Foot.'+s,share*e*f*(1-t)],['Toe.'+s,share*e*f*t]]}
  const side=p.x>0?'L':'R',torso=()=>{const up=step(p.y,hip,hip+.25*(shoulder-hip)+.1),h=step(p.y,shoulder+.02,shoulder+.09);return [['Hips',1-up],['Chest',up*(1-h)],['Head',up*h]]}
  if(/^(shoe|sock)/.test(slot))return leg(side,1)
  if(slot==='bottom'||((slot==='body'||slot==='under')&&p.y<hip&&!limb.startsWith('arm'))){const o=step(joints.legL[0].y-p.y,-.03,.12)*(.5+.5*step(Math.abs(p.x),0,.05));return leg(side,o)}
  if(limb.startsWith('arm')){const s=limb.at(-1),m=along(s);return arm(s,slot==='top'?step(m.t*m.ab.length(),-.03,.05):m.t<0?step(m.t*m.ab.length(),-.05,0):1)}
  if(slot==='top'||slot==='body'){
   // Sleeves joined to the shirt: whatever lies outside the inner edge of the arm.
   const m=along(side);if(slot==='body'&&Math.min(m.upper,m.fore)<.075&&p.y<shoulder+.01)return arm(side,1)
   if(p.y<=m.a.y+.06&&p.y>=Math.min(m.b.y,m.c.y)-.05){const t=clamp((m.a.y-p.y)/Math.max(.05,m.a.y-m.b.y),0,1),x=Math.abs(m.a.x+(m.b.x-m.a.x)*t),o=step(Math.abs(p.x),x-.052,x-.018)*step(m.t*m.ab.length(),-.03,.05)*(m.upper<.10?1:0);if(o>0)return arm(side,o)}}
  return torso()}
 /** Joints of a sculpted spectator in metres, in the stance it is modelled in. */
 function stance(person){
  const m=window.MEASURES[person.id],yaw=F2.folkYaw(person.id),unit=.005,turn=p=>p.applyAxisAngle(v(0,1,0),yaw),out={}
  for(const [k,list] of Object.entries(m.arms))out[k]=list.map(([x,y,z])=>turn(v(x*unit,y*unit,z*unit+.004)))
  for(const [x] of m.feet){const s=x>0?1:-1;out[x>0?'legL':'legR']=[turn(v(s*.075,person.hip,0)),turn(v((s*.075+x*unit)/2+s*.004,person.hip*.52,.010)),turn(v(x*unit,.075,-.004))]}
  return out}
 /** Pulls the body under the clothes inside the sculpted shirt. */
 function tuck(person,parts){
  const {wide,deep}=window.MEASURES[person.id],yaw=F2.folkYaw(person.id),rows=[...wide].sort((a,b)=>a[0]-b[0]),axis=v(0,1,0),p=v()
  const width=y=>{for(let k=1;k<rows.length;k++)if(y<=rows[k][0]){const [a,b]=[rows[k-1],rows[k]];return a[1]+(b[1]-a[1])*clamp((y-a[0])/(b[0]-a[0]),0,1)}return rows.at(-1)[1]}
  for(const part of parts){const at=part.geometry.getAttribute('position');for(let i=0;i<at.count;i++){if((part.limbs[i]||'')&&part.slot!=='under')continue;p.fromBufferAttribute(at,i).applyAxisAngle(axis,-yaw);if(part.slot==='under'&&p.y>person.shoulder-.075){p.y=person.shoulder-.075+(p.y-person.shoulder+.075)*.12;p.x*=.86;p.z*=.80}if(part.slot==='under'&&!part.limbs[i]&&p.y<person.hip+.01){p.x*=.72;p.z*=.55}const w=width(p.y*200)*.005*.86,d=w*Math.min(...[].concat(deep))*.95,k=Math.hypot(p.x/w,p.z/d);if(k>1&&p.y*200>rows[0][0]-12){p.x/=k;p.z/=k}p.applyAxisAngle(axis,yaw);at.setXYZ(i,p.x,p.y,p.z)}part.geometry.computeVertexNormals()}
  return parts}

 const rough={skin:.70,eye:.16,hair:.50,cloth:.89,fur:.92,plain:.80,clear:.06},made=new Map()
 function material(kind,name,{map=null,color=0xffffff,vertex=true}={}){
  const key=name+(map?.uuid??'')+color;if(made.has(key))return made.get(key)
  const m=kind==='clear'?new T.MeshPhysicalMaterial({color:0xffffff,roughness:rough.clear,metalness:0,transmission:1,specularIntensity:.35,ior:1.2,thickness:.004}):new T.MeshStandardMaterial({color,roughness:rough[kind],metalness:0,vertexColors:vertex,map})
  if(kind==='skin'){const p=new T.MeshPhysicalMaterial({color,roughness:rough.skin,metalness:0,vertexColors:true,map,sheen:1,sheenRoughness:.6,sheenColor:new T.Color(.05,.017,.010)});p.name=name;made.set(key,p);return p}
  if(kind==='cloth'){const p=new T.MeshPhysicalMaterial({color,roughness:rough.cloth,metalness:0,vertexColors:true,map,sheen:1,sheenRoughness:.8,sheenColor:new T.Color(.012,.012,.012)});p.name=name;made.set(key,p);return p}
  m.name=name;made.set(key,m);return m}
 function average(g){const c=g.getAttribute('color'),t=new T.Color(0,0,0);for(let i=0;i<c.count;i++){t.r+=c.getX(i);t.g+=c.getY(i);t.b+=c.getZ(i)}return t.multiplyScalar(1/c.count)}
 /** One mesh for a slot; every kind of surface keeps its own material slot. */
 function mesh(name,parts,bones,weigh,paint,origin){
  const order=Object.values(bones??{}).filter(b=>b.isBone),index=new Map(order.map((b,i)=>[b.name,i])),mats=[],geometries=parts.map(part=>{
   const g=part.geometry.clone(),position=g.getAttribute('position'),normal=g.getAttribute('normal'),p=v()
   for(let i=0;i<normal.count;i++){p.fromBufferAttribute(normal,i);if(!(p.length()>1e-6))p.set(0,1,0);p.normalize();normal.setXYZ(i,p.x,p.y,p.z)}
   if(weigh){const ids=new Uint16Array(position.count*4),ws=new Float32Array(position.count*4)
    for(let i=0;i<position.count;i++){p.fromBufferAttribute(position,i);const list=weigh(part,i,p).filter(x=>x[1]>1e-4).sort((a,b)=>b[1]-a[1]).slice(0,4),sum=list.reduce((n,x)=>n+x[1],0);list.forEach(([n,w],k)=>{ids[i*4+k]=index.get(n);ws[i*4+k]=w/sum})}
    g.setAttribute('skinIndex',new T.BufferAttribute(ids,4));g.setAttribute('skinWeight',new T.BufferAttribute(ws,4))}
   else{g.deleteAttribute('skinIndex');g.deleteAttribute('skinWeight')}
   if(origin)g.applyMatrix4(origin)
   mats.push(paint(part));g.deleteAttribute('data');return g})
  const merged=geometries.length>1?mergeGeometries(geometries,true):geometries[0],mat=mats.length>1?mats:mats[0]
  const m=weigh?new T.SkinnedMesh(merged,mat):new T.Mesh(merged,mat);m.name=name;return m}
 const saved=[]
 async function save(path,meshes,bones,meta={}){
  const scene=new T.Scene();scene.name=path.split('/').pop().replace('.glb','')
  if(bones){scene.add(bones.Root);scene.updateMatrixWorld(true);const list=Object.values(bones);const skeleton=new T.Skeleton(list);for(const m of meshes){scene.add(m);m.bind(skeleton,new T.Matrix4())}}
  else scene.add(...meshes)
  const data=await new GLTFExporter().parseAsync(scene,{binary:true,onlyVisible:false})
  await post(path,data)
  let triangles=0;const materials=new Set();for(const m of meshes){triangles+=m.geometry.index.count/3;for(const x of [].concat(m.material))materials.add(x.name)}
  saved.push({file:path,meshes:meshes.map(m=>m.name),materials:[...materials],triangles,bytes:data.byteLength,skinned:Boolean(bones),...meta});return path}
 async function picture(name,texture){const canvas=texture.image,blob=await new Promise(r=>canvas.toBlob(r,'image/png'));await post('07_textures_shared/'+name,await blob.arrayBuffer());saved.push({file:'07_textures_shared/'+name,texture:`${canvas.width}x${canvas.height}`,bytes:blob.size})}

 const of=(parts,...slots)=>parts.filter(p=>slots.includes(p.slot))
 async function pack(id,parts,bones,weigh,{names,role,paint}){
  const slots={},put=async(slot,path,sets)=>{const meshes=sets.map(([name,list])=>[name,list]).filter(x=>x[1].length).map(([name,list])=>mesh(name,list,bonesOf(),weigh,paint));if(meshes.length)slots[slot]=await save(path,meshes,last)}
  let last;const bonesOf=()=>last??=bones();const one=async(...a)=>{last=undefined;await put(...a)}
  await one('head',`02_heads_hair/head_${role}_${id}_${V}.glb`,[['mesh_head_base',of(parts,'head')],['mesh_eye_l',of(parts,'eye_l')],['mesh_eye_r',of(parts,'eye_r')]])
  await one('hair',`02_heads_hair/hair_${id}_${names.hair}.glb`,[['mesh_hair',of(parts,'hair')]])
  await one('top',`03_wardrobe/${names.top}.glb`,[[names.topMesh,of(parts,'top')]])
  await one('bottom',`03_wardrobe/${names.bottom}.glb`,[[names.bottomMesh,of(parts,'bottom')]])
  await one('sock',`03_wardrobe/${names.sock}.glb`,[['mesh_sock',of(parts,'sock')]])
  await one('shoe',`04_footwear/${names.shoe}.glb`,[['mesh_shoe_l',of(parts,'shoe_l')],['mesh_shoe_r',of(parts,'shoe_r')]])
  for(const slot of [...new Set(parts.map(p=>p.slot))].filter(s=>/^(acc|gear)_/.test(s))){const item=slot.replace(/^(acc|gear)_/,'')
   const list=of(parts,slot,...(item==='glasses'?['lens']:[]))
   const file=slot.startsWith('gear')?`gear_gk_${item}_${near(average(list[0].geometry),colours)}_${id}`:`acc_${item}_${id}`
   await one(slot,`05_gear_accessories/${file}.glb`,[[`mesh_${slot}`,list]])}
  return slots}
 const cloth=(part,item)=>material(part.kind==='plain'?'cloth':part.kind,`mat_${part.kind==='hair'?'hair':part.kind==='clear'?'glass':'cloth_'+item}_${part.kind==='clear'?'lens':near(average(part.geometry),colours)}`)
 const q=a=>a.toArray().map(x=>+x.toFixed(5))

 /** The game moves its players by code, so each move is sampled into a clip on the shared skeleton. */
 async function motions(S){
  const out={},snap=(id,extra)=>({id,team:0,keeper:false,x:0,y:0,z:0,vx:0,vz:0,facing:Math.PI/2,move:'run',animation:0,...extra}),fps=30
  // One gait cycle is 2 pi of phase, and phase grows by 2.16 per metre.
  const cycle=v=>2*Math.PI/(2.16*v),breath=2*Math.PI/2.35
  const list={idle:[1,breath,()=>({})],run:[1,cycle(5.5),()=>({vz:5.5})],sprint:[1,cycle(9),()=>({vz:9})],kick:[1,16/60,t=>({move:'kick',animation:16-t*60})],throw:[1,16/60,t=>({move:'throw',animation:16-t*60})],bicycle:[1,R2/60,t=>({move:'bicycle',animation:R2-t*60})],
   celebrate_jump:[3,breath*2/3,()=>({move:'celebrate'})],celebrate_plane:[1,breath*2/3,()=>({move:'celebrate'})],celebrate_fist:[2,breath*2/3,()=>({move:'celebrate'})]}
  for(const [name,[id,time,state]] of Object.entries(list)){
   const r=S.rigs[id],loop=!['kick','throw','bicycle'].includes(name),bones=r.mesh.skeleton.bones,frames=Math.max(8,Math.round(time*fps)),times=[],turn={},hips=[]
   // Settle first, so a loop starts in full stride and closes on itself.
   for(let k=0;k<400;k++)r.update(snap(id,loop?state(0):{}),time/40)
   for(let k=0;k<=frames;k++){const t=time*k/frames;if(k||!loop)r.update(snap(id,state(t)),k?time/frames:0);times.push(t)
    bones.forEach((b,n)=>{if(n!==3)(turn[named[n]]??=[]).push(...b.quaternion.toArray())});hips.push(bones[0].position.x,bones[0].position.y+r.body.position.y,bones[0].position.z)}
   const tracks=Object.entries(turn).map(([bone,values])=>new T.QuaternionKeyframeTrack(bone+'.quaternion',times,values));tracks.push(new T.VectorKeyframeTrack('Hips.position',times,hips))
   const scene=new T.Scene(),path=`animations/anim_${name}_v02.glb`;scene.name='anim_'+name;scene.add(playerRig().Root)
   const data=await new GLTFExporter().parseAsync(scene,{binary:true,animations:[new T.AnimationClip(name,time,tracks)]});await post(path,data)
   out[name]={file:path,seconds:+time.toFixed(3),loop};saved.push({file:path,clip:name,meshes:[],materials:[],triangles:0,bytes:data.byteLength,animation:true})}
  return out}

 async function run(){
  const cast={},teams=['teal','orange']
  // One base body for all ten players: slimmer than any of them, so every shirt clears it.
  const slim={...R.roster[1],skin:0xffffff,build:.92,extras:[],keeper:false,referee:false,seed:1,hands:['relaxed','relaxed'],shorts:0xffffff},skinless=n=>n==='body'||n==='under'
  const bodyPaint=tone=>part=>part.slot==='under'?material('cloth','mat_cloth_underwear_grey'):material('skin','mat_skin_'+near(tone,tones),{color:tone})
  async function body(path,parts,bones,weigh,tone){const b=bones(),paint=bodyPaint(tone);return save(path,[mesh('mesh_body_skin',of(parts,'body'),b,weigh,paint),mesh('mesh_body_underwear',of(parts,'under'),b,weigh,paint)],b)}
  const kid=await body('01_base_bodies/body_kid_base_underwear_'+V+'.glb',C.sculptCharacter(slim,false,skinless,true).split(true),playerRig,playerWeights,0xf0bca0)
  // The same body with the hands each player holds: fists, open palms, a thumb up.
  const bodies={'relaxed relaxed':kid},handed=async hands=>{const key=(hands??['relaxed','relaxed']).join(' ');return bodies[key]??=await body(`01_base_bodies/body_kid_base_underwear_${[...new Set(key.split(' '))].join('_')}_${V}.glb`,C.sculptCharacter({...slim,hands},false,skinless,true).split(true),playerRig,playerWeights,0xf0bca0)}
  // Stances come from the game itself.
  const S=await (await import(/* @vite-ignore */ window.OUT+'sheet.js')).setup();await S.shot('_tmp.png',R.roster.map((_,i)=>i),{W:200,rowH:100})
  for(let i=0;i<R.roster.length;i++){
   const f=R.roster[i],team=i<5?0:1,number=i%5+1,keeper=i%5===0,id=slug(f.name),t=teams[team]
   const look={...f,seed:S.rigs[i].seed??i,keeper,referee:false},parts=C.sculptCharacter(look,false,()=>true).split(true)
   const face=F.faceTexture({skin:f.skin,hair:f.hair,iris:f.iris,mood:f.mood,brow:f.brow,lashes:Boolean(f.lashes),freckles:f.extras.includes('freckles'),plaster:f.extras.includes('plaster'),scratch:f.extras.includes('scratch')||f.extras.includes('whiskers')})
   const kit=K.characterKits[team],design=keeper?{base:K.keeperJersey,trim:f.accent??0x2f3038,dark:0x2f3038,number,pattern:'keeper',badge:f.crest??team}:{base:kit.jersey,trim:kit.trim,dark:kit.shorts,number,front:f.extras.includes('number'),pattern:f.tee,badge:team},jersey=J.jerseyTexture(design)
   await picture(`tex_face_${id}_albedo.png`,face);await picture(`tex_jersey_${t}_${number}_albedo.png`,jersey)
   const tone=near(f.skin,tones),paint=part=>part.slot==='shoe_l'||part.slot==='shoe_r'?part.group===2?material('plain',`mat_cloth_cleats_${near(f.shoe,colours)}`,{color:f.shoe}):material('plain',`mat_cloth_cleats_trim_${id}`)
     :part.group===3?material(part.slot==='head'?'skin':'eye',part.slot==='head'?`mat_skin_${tone}`:`mat_eye_${id}`,{map:face}):part.group===1?material('cloth',`mat_cloth_jersey_${keeper?'yellow':t}`,{map:jersey})
     :part.kind==='skin'||part.slot==='head'?material('skin',`mat_skin_${tone}`):part.slot==='hair'?material('hair',`mat_hair_${near(average(part.geometry),colours)}`):cloth(part,part.slot.replace(/^(acc|gear)_/,''))
   const slots=await pack(id,parts,playerRig,playerWeights,{role:'player',paint,names:{hair:f.style,top:`top_jersey_${t}_${number}`,topMesh:'mesh_top_jersey',bottom:`btm_shorts_${t}_${id}`,bottomMesh:'mesh_btm_shorts',sock:`sock_high_${t}_${id}`,shoe:`shoe_cleats_${id}`}})
   const bones=S.rigs[i].mesh.skeleton.bones,pose={};bones.forEach((b,k)=>{if(k!==3)pose[named[k]]=q(b.quaternion)})
   cast[id]={name:f.name,role:'player',team:t,number,keeper,height:f.height,skin:'#'+new T.Color(f.skin).getHexString(),slots:{body:await handed(keeper?undefined:f.hands),...slots},sockets:{},pose,hips:q(bones[0].position)}
  }
  for(const person of F2.folk){
   const plain=slug(person.name),id=cast[plain]?plain+'_npc':plain // without accents Bố would overwrite Bo
   if(person.id==='puppy'){
    const parts=F2.sculptFolk(person,'stand',true,true,{accept:()=>true,joints:{}}).split();const m=mesh('mesh_body_fur',parts,null,null,part=>material(part.kind==='fur'?'fur':'plain',part.kind==='fur'?'mat_fur_shiba':'mat_dog_details'),new T.Matrix4().makeScale(1.09,1.09,1.09))
    cast[id]={name:person.name,role:'npc',height:1,slots:{body:await save(`01_base_bodies/body_dog_cun_con_${V}.glb`,[m],null)},sockets:{},pose:{},note:'One rigid mesh; no underwear or skeleton.'};continue}
   const cut=(accept,extra={})=>({accept,joints:{},...extra}),tints=[person.skins[0],person.shirts[0],person.hairs[0],0xffffff].map(c=>new T.Color(c))
   const dye=(parts,plainSkin)=>{for(const p of parts){const c=p.geometry.getAttribute('color'),d=p.geometry.getAttribute('data');for(let i=0;i<c.count;i++){const t=plainSkin&&d.getX(i)===0?tints[3]:tints[d.getX(i)];c.setXYZ(i,c.getX(i)*t.r,c.getY(i)*t.g,c.getZ(i)*t.b)}}return parts}
   const J2=stance(person),carried=/^acc_(cup|fan|flag|pom|cane|tray|helmet)$/,all=dye(F2.sculptFolk(person,'stand',true,true,cut(()=>true)).split()),parts=all.filter(p=>!carried.test(p.slot)&&p.slot!=='body')
   const fill=dye(F2.sculptFolk(person,'stand',true,true,cut(skinless,{neutral:true,base:true,follow:J2})).split(),true),bared=dye(F2.sculptFolk(person,'stand',true,true,cut(n=>n==='body')).split().filter(p=>p.slot==='body'),false)
   // The body is tinted by its material, so the painted skin is stored relative to that tint.
   for(const p of bared){const c=p.geometry.getAttribute('color');for(let i=0;i<c.count;i++)c.setXYZ(i,Math.min(1,c.getX(i)/tints[0].r),Math.min(1,c.getY(i)/tints[0].g),Math.min(1,c.getZ(i)/tints[0].b))}
   const flesh=[...tuck(person,fill),...bared],pose={},turn={}
   for(const s of ['L','R']){const [a,b,c]=J2['arm'+s],u=new T.Quaternion().setFromUnitVectors(down(),b.clone().sub(a).normalize()),l=new T.Quaternion().setFromUnitVectors(down(),c.clone().sub(b).normalize());turn[s]={u,l,wrist:c};pose['UpperArm.'+s]=q(u);pose['LowerArm.'+s]=q(u.clone().invert().multiply(l))}
   // Hanging arms are the zero pose of the bones, as for the players; the meshes are bound in the stance.
   const bones=()=>{const [a,b,c]=J2.armL,hang=(from,x)=>from.clone().add(v(0,-x,0)),r=rig({hip:person.hip,chest:person.hip+.35*(person.shoulder-person.hip),neck:person.shoulder+.02,head:person.shoulder+.07,shoulder:a,elbow:hang(a,a.distanceTo(b)),wrist:hang(a,a.distanceTo(b)+b.distanceTo(c)),leg:J2.legL[0],knee:J2.legL[1],ankle:J2.legL[2]})
    const place=(name,parent,at)=>{r[name].position.copy(at).sub(parent)},chest=v(0,person.hip+.35*(person.shoulder-person.hip),0)
    for(const s of ['L','R']){const [x,y,z]=J2['arm'+s],[h,n,f]=J2['leg'+s],root=chest.clone().add(r['Shoulder.'+s].position);place('UpperArm.'+s,root,x);r['LowerArm.'+s].position.set(0,-x.distanceTo(y),0);r['Hand.'+s].position.set(0,-y.distanceTo(z),0);place('UpperLeg.'+s,v(0,person.hip,0),h);place('LowerLeg.'+s,h,n);place('Foot.'+s,n,f);for(const k of ['UpperArm.','LowerArm.'])r[k+s].quaternion.fromArray(pose[k+s])}
    return r},weigh=folkWeights(person,J2)
   const tone=near(person.skins[0],tones),size=person.id==='boy'||person.id==='girl'?'kid':'adult',long={grandpa:1,grandma:1,mum:1,baker:1,barista:1}[person.id]
   const paint=part=>part.kind==='skin'?material('skin',`mat_skin_${tone}`):part.slot==='head'?material(part.kind==='hair'?'hair':'plain',part.kind==='hair'?`mat_hair_${near(average(part.geometry),colours)}`:'mat_face_details'):part.slot.startsWith('eye')?material('eye','mat_eye_npc'):part.kind==='hair'?material('hair',`mat_hair_${near(average(part.geometry),colours)}`):cloth(part,part.slot.replace(/^acc_/,'').replace(/_[lr]$/,''))
   const file=await body(`01_base_bodies/body_${size}_base_underwear_${id}_${V}.glb`,flesh,bones,weigh,person.skins[0])
   const bottom=person.id==='girl'?'skirt':long?'trousers':'shorts'
   const slots=await pack(id,parts,bones,weigh,{role:'npc',paint,names:{hair:'default',top:`top_${person.id==='girl'?'dress':'shirt'}_${id}`,topMesh:'mesh_top_shirt',bottom:`btm_${bottom}_${id}`,bottomMesh:`mesh_btm_${bottom}`,sock:`sock_low_${id}`,shoe:`shoe_casual_${id}`}})
   // Things in the hands are modelled in the resting pose, then moved into the space of the hand that holds them.
   const sockets={}
   for(const slot of [...new Set(all.map(p=>p.slot))].filter(s=>carried.test(s))){
    const list=of(all,slot),middle=new T.Box3().setFromBufferAttribute(list[0].geometry.getAttribute('position')).getCenter(v()),s=slot==='acc_tray'?'R':middle.distanceTo(turn.L.wrist)<middle.distanceTo(turn.R.wrist)?'L':'R'
    const move=new T.Matrix4().makeRotationFromQuaternion(turn[s].l.clone().invert()).multiply(new T.Matrix4().makeTranslation(-turn[s].wrist.x,-turn[s].wrist.y,-turn[s].wrist.z)).premultiply(new T.Matrix4().makeTranslation(0,.045,0))
    const path=`05_gear_accessories/${slot}_${id}.glb`;await save(path,[mesh('mesh_'+slot,list,null,null,paint,move)],null);sockets['Socket_Hand_'+s]=path}
   cast[id]={name:person.name,role:'npc',height:1,skin:'#'+new T.Color(person.skins[0]).getHexString(),slots:{body:file,...slots},sockets,pose}
  }
  const animations=await motions(S)
  const props={}
  for(const id of Object.keys(P.propNames)){
   const s=new Sculpt();P.addProp(s,id,0,0,0);s.occlude(.5,.03);const name=id.replace(/[A-Z]/g,c=>'_'+c.toLowerCase()),g=s.split(),low=Math.min(...g.map(({geometry})=>{geometry.computeBoundingBox();return geometry.boundingBox.min.y})),path=`06_props/prop_${name}_01.glb`
   await save(path,[mesh('mesh_prop_'+name,g,null,null,part=>material('plain','mat_prop_'+name),new T.Matrix4().makeTranslation(0,-low,0))],null);props[name]={name:P.propNames[id],file:path}}
  const manifest={version:2,branch:'v02_upgraded',units:'metre',up:'+Y',forward:'+Z',ground:'y = 0',generator:'tools/export-assets',boneNote:"three.js GLTFLoader drops the dot from node names: 'Hand.L' becomes 'HandL'.",
   bones:Object.keys(playerRig()),sockets:['Socket_Head','Socket_Face_Eyes','Socket_Hand_L','Socket_Hand_R','Socket_Back','Socket_Waist','Ground_Z0'],
   usage:'Load every file in `slots`, copy `pose` (local bone quaternions, x y z w) to each skeleton, tint mat_skin_* of the body with `skin`, and add the files in `sockets` to the socket of that name.',characters:cast,animations,props,assets:saved}
  await post('manifest.json',JSON.stringify(manifest,null,1));return {files:saved.length,triangles:saved.reduce((n,x)=>n+(x.triangles??0),0),bytes:saved.reduce((n,x)=>n+x.bytes,0)}
 }

 /** Puts figures back together from the saved files alone, the way a viewer would. */
 async function lineup(base,out,{turn=0,rest=false}={}){
  const manifest=await (await fetch(base+'manifest.json?'+Date.now())).json(),loader=new GLTFLoader(),W=2600,H=1100,c=document.createElement('canvas'),people=Object.values(manifest.characters);c.width=W;c.height=H*Math.ceil(people.length/5)
  const g=c.getContext('2d');g.fillStyle='#fff5de';g.fillRect(0,0,W,c.height);const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setSize(W/5,H,false);r.shadowMap.enabled=true;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.18
  for(let i=0;i<people.length;i++){const one=people[i],s=new T.Scene(),root=new T.Group();let first
   for(const [slot,file] of Object.entries(one.slots)){const {scene}=await loader.loadAsync(base+file);root.add(scene)
    if(!rest)for(const [name,value] of Object.entries(one.pose)){const b=scene.getObjectByName(name.replace('.',''));b?.quaternion.fromArray(value)}
    if(!rest&&one.hips)scene.getObjectByName('Hips')?.position.fromArray(one.hips)
    if(slot==='body'){first=scene;scene.traverse(m=>{for(const x of [].concat(m.material??[]))if(x.name.startsWith('mat_skin'))x.color.set(one.skin)})}}
   if(!rest)for(const [name,file] of Object.entries(one.sockets)){const {scene}=await loader.loadAsync(base+file);first.getObjectByName(name).add(scene)}
   root.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=true;m.frustumCulled=false}});root.scale.setScalar(one.height);root.rotation.y=turn;s.add(root,new T.HemisphereLight(0xe8eefa,0xcdb9a4,1.75))
   for(const [x,y,z,color,power] of [[-4,7,8,0xffeedd,2.4],[6,3,6,0xd5e2ff,.6],[5,5,-6,0xffd9ae,1.6]]){const l=new T.DirectionalLight(color,power);l.position.set(x,y,z);if(x===-4){l.castShadow=true;l.shadow.mapSize.set(2048,2048);l.shadow.normalBias=.012;Object.assign(l.shadow.camera,{left:-2,right:2,top:3,bottom:-1})}s.add(l)}
   const cam=new T.PerspectiveCamera(14,W/5/H,.1,50);cam.position.set(0,1.15,1.28/2/Math.tan(7*Math.PI/180)/cam.aspect);cam.lookAt(0,1.0,0);r.render(s,cam);g.drawImage(r.domElement,i%5*W/5,Math.floor(i/5)*H)
   g.fillStyle='#17263f';g.font='italic 900 34px "Segoe UI",sans-serif';g.textAlign='center';g.fillText(one.name,(i%5+.5)*W/5,Math.floor(i/5)*H+H-16)}
  const blob=await new Promise(done=>c.toBlob(done,'image/png'));await post(out,await blob.arrayBuffer());return people.length}
 return {run,lineup}
}
