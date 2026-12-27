"""Builds the effects as separate GLB files: no character mesh, no skeleton, no clothes.
blender -b --factory-startup -P tools/export-assets/vfx_blender.py -- mykicks_assets
One element per file, so ice can replace fire on any figure of the same height (1 unit = 1 metre, figure about 1.5 m, ground at Z = 0)."""
import bpy,json,math,os,re,struct,sys
import numpy as np
from mathutils import Vector
ROOT=os.path.abspath(sys.argv[sys.argv.index('--')+1]);DIR=os.path.join(ROOT,'08_vfx');os.makedirs(DIR,exist_ok=True)
FPS,LOOP=24,48
# core, middle, edge: linear-ish display colours
ELEMENTS={'ice':((.93,1,1),(.45,.84,1),(.12,.42,.95)),'shadow':((.80,.66,1),(.42,.24,.78),(.13,.06,.30)),'fire':((1,.95,.62),(1,.55,.12),(.86,.15,.04)),'lightning':((1,1,.90),(1,.88,.28),(.95,.55,.06))}
bpy.ops.wm.read_factory_settings(use_empty=True);scene=bpy.context.scene;scene.render.fps=FPS;scene.frame_start,scene.frame_end=0,LOOP
rng=np.random.default_rng(7)

def noise(h,w,cells,octaves=4,seed=0):
    """Smooth noise that repeats across both edges."""
    r=np.random.default_rng(seed);out=np.zeros((h,w));total=0
    for o in range(octaves):
        cy,cx=cells[0]*2**o,cells[1]*2**o;g=r.random((cy,cx));y=np.arange(h)/h*cy;x=np.arange(w)/w*cx;i=y.astype(int);j=x.astype(int);s=lambda t:t*t*(3-2*t);fy=s(y-i)[:,None];fx=s(x-j)[None]
        a=lambda m,n:g[np.ix_((i+m)%cy,(j+n)%cx)];out+=((a(0,0)*(1-fx)+a(0,1)*fx)*(1-fy)+(a(1,0)*(1-fx)+a(1,1)*fx)*fy)*.5**o;total+=.5**o
    return out/total
step=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def tint(e,heat,alpha):
    """Heat runs from the edge colour through the middle colour to the core."""
    core,mid,edge=map(np.array,ELEMENTS[e]);h=np.clip(heat,0,1)[...,None];rgb=np.where(h<.5,edge+(mid-edge)*h*2,mid+(core-mid)*(h*2-1));return np.dstack([rgb,np.clip(alpha,0,1)])
def image(name,rgba,save=False):
    """Rows run upwards, as in Blender."""
    h,w=rgba.shape[:2];im=bpy.data.images.new(name,w,h,alpha=True);im.alpha_mode='STRAIGHT';im.pixels.foreach_set(rgba.astype(np.float32).ravel());im.update()
    if save: im.filepath_raw=os.path.join(DIR,name+'.png');im.file_format='PNG';im.save()
    im.pack();return im
def look(name,im=None,colour=(1,1,1)):
    m=bpy.data.materials.new(name);m.use_nodes=True;m.use_backface_culling=False;n=m.node_tree.nodes;l=m.node_tree.links;b=next(x for x in n if x.type=='BSDF_PRINCIPLED');b.inputs['Roughness'].default_value=1
    b.inputs['Base Color'].default_value=(*colour,1);b.inputs['Emission Color'].default_value=(*colour,1);b.inputs['Emission Strength'].default_value=1
    if im:
        t=n.new('ShaderNodeTexImage');t.image=im;l.new(t.outputs['Color'],b.inputs['Base Color']);l.new(t.outputs['Color'],b.inputs['Emission Color']);l.new(t.outputs['Alpha'],b.inputs['Alpha']);m.surface_render_method='BLENDED'
    return m
def grid(name,mat,nu,nv,point,uv=lambda u,v:(u,v)):
    vs=[point(i/nu,j/nv) for j in range(nv+1) for i in range(nu+1)];k=lambda i,j:j*(nu+1)+i;fs=[(k(i,j),k(i+1,j),k(i+1,j+1),k(i,j+1)) for j in range(nv) for i in range(nu)]
    me=bpy.data.meshes.new(name);me.from_pydata(vs,[],fs);layer=me.uv_layers.new(name='UVMap')
    for p in me.polygons:
        p.use_smooth=True
        for li,vi in zip(p.loop_indices,p.vertices): layer.data[li].uv=uv((vi%(nu+1))/nu,(vi//(nu+1))/nv)
    me.materials.append(mat);o=bpy.data.objects.new(name,me);scene.collection.objects.link(o);return o
def turn(o,times,axis=2):
    for f in range(0,LOOP+1,6): o.rotation_euler[axis]=2*math.pi*times*f/LOOP;o.keyframe_insert('rotation_euler',index=axis,frame=f)
    linear(o)
def pulse(o,a,b,beats=1):
    for f in range(0,LOOP+1,3): o.scale=[a+(b-a)*(.5-.5*math.cos(2*math.pi*beats*f/LOOP))]*3;o.keyframe_insert('scale',frame=f)
def linear(o):
    act=o.animation_data.action
    for layer in act.layers:
        for strip in layer.strips:
            for bag in strip.channelbags:
                for c in bag.fcurves:
                    for k in c.keyframe_points: k.interpolation='LINEAR'
presets={};written=[]
def write(preset,element,objects,socket,note,layer,additive=True,kind=None):
    """Saves one effect and marks its materials unlit, so it glows the same under any light."""
    name=f'vfx_{preset}_{element}';root=bpy.data.objects.new(name,None);scene.collection.objects.link(root)
    for o in objects: o.parent=root
    bpy.ops.object.select_all(action='DESELECT')
    for o in [root,*objects]: o.select_set(True)
    path=os.path.join(DIR,name+'.glb');scene.frame_set(0);bpy.ops.export_scene.gltf(filepath=path,export_format='GLB',use_selection=True,export_animations=True,export_animation_mode='SCENE',export_yup=True)
    data=open(path,'rb').read();size=struct.unpack('<I',data[12:16])[0];g=json.loads(data[20:20+size]);rest=data[20+size:]
    for m in g['materials']:
        for k in ('emissiveFactor','emissiveTexture'): m.pop(k,None)
        m['extensions']={'KHR_materials_unlit':{}};m['extras']={'blending':'additive' if additive else 'normal','depthWrite':m.get('alphaMode')!='BLEND' and not additive}
    g['extensionsUsed']=sorted({*(x for x in g.get('extensionsUsed',[]) if x!='KHR_materials_emissive_strength'),'KHR_materials_unlit'})
    for x in g['nodes']+g['meshes']: x['name']=re.sub(r'\.\d{3}$','',x['name'])
    if g.get('animations'): # one clip drives every part
        one={'name':'loop','channels':[],'samplers':[]}
        for a in g['animations']:
            one['channels']+=[{**c,'sampler':c['sampler']+len(one['samplers'])} for c in a['channels']];one['samplers']+=a['samplers']
        g['animations']=[one]
    text=json.dumps(g,separators=(',',':')).encode();text+=b' '*(-len(text)%4);out=struct.pack('<III',0x46546C67,2,20+len(text)+len(rest))+struct.pack('<II',len(text),0x4E4F534A)+text+rest;open(path,'wb').write(out)
    tris=sum(len(p.vertices)-2 for o in objects for p in o.data.polygons);written.append({'file':'08_vfx/'+name+'.glb','meshes':[re.sub(r'\.\d{3}$','',o.name) for o in objects],'materials':sorted({m.name for o in objects for m in o.data.materials}),'triangles':tris,'bytes':len(out),'skinned':False,'vfx':True})
    presets[f'{preset}_{element}']={'file':'08_vfx/'+name+'.glb','element':element,'layer':layer,'socket':socket,'clip':'loop','blending':'additive' if additive else 'normal','note':note};return root

for e in ELEMENTS:
    s=list(ELEMENTS).index(e);H,W=256,512;y=(np.arange(H)+.5)[:,None]/H;x=(np.arange(W)+.5)[None]/W
    # Aura: tongues that thin out upwards, in two shells turning against each other.
    n=noise(H,W,(3,8),4,s+1);edge=n*1.25-y*.95+(.12 if e!='shadow' else .20);a=step(edge,.0,.34)*step(y,0,.08)*(1-step(y,.72,1))
    if e=='lightning': n2=noise(H,W,(2,12),3,40);bolt=np.exp(-(np.abs(noise(H,W,(5,10),4,50)-.5)/.018)**2);a=np.maximum(a*.14,bolt*step(n2,.42,.6)*step(y,0,.05)*(1-step(y,.75,1)));edge=np.maximum(edge*.5,bolt)
    aura=image(f'tex_vfx_aura_{e}',tint(e,edge*1.1,a*.34));m=look(f'mat_vfx_aura_{e}',aura);objs=[]
    for k,(r,h,t) in enumerate(((.40,1.62,1),(.47,1.36,-1))):
        o=grid(f'mesh_vfx_aura_{k+1}',m,36,14,lambda u,v,r=r,h=h:(math.cos(2*math.pi*u)*r*(1-.30*v*v+.10*math.sin(math.pi*v)),math.sin(2*math.pi*u)*r*(1-.30*v*v+.10*math.sin(math.pi*v)),.02+h*v));turn(o,t);objs.append(o)
    write('aura',e,objs,'Ground_Z0','Body aura; scale by the height of the figure.','body')
    # Shield: a hexagon net, brightest where it is seen edge-on in the game shader.
    H,W=256,512;Y,X=np.mgrid[0:H,0:W];px,py=X/W*24,Y/H*12*1.1547/1.1547;q=np.stack([px,py*1.0],-1)
    def cell(u,v,ou,ov): return np.abs((u-ou+.5)%1-.5),np.abs((v-ov+.866)%1.732-.866)
    v_=py/12*10.392;d=np.full(q.shape[:2],9.)
    near=[]
    for ou,ov in ((0,0),(.5,.866)): du,dv=cell(px,v_,ou,ov);near.append(np.maximum(du,du*.5+dv*.866))
    hexd=np.minimum(*near);line=step(hexd,.42,.485);glow=noise(H,W,(3,5),3,s+20)
    im=image(f'tex_vfx_shield_{e}',tint(e,line*.75+glow*.35,line*.62+.10+.16*step(glow,.5,.75)));m=look(f'mat_vfx_shield_{e}',im)
    o=grid('mesh_vfx_shield',m,40,20,lambda u,v:(math.cos(2*math.pi*u)*math.sin(math.pi*v)*1.0,math.sin(2*math.pi*u)*math.sin(math.pi*v)*1.0,-math.cos(math.pi*v)*1.25));o.location.z=1.10;turn(o,1);write('shield',e,[o],'Ground_Z0','Closed bubble around one figure.','body')
    # Ring on the ground: its own file, never part of the aura.
    N=512;Y,X=np.mgrid[0:N,0:N];p=(X+.5)/N*2-1;r_=np.hypot(p,(Y+.5)/N*2-1);ang=np.arctan2((Y+.5)/N*2-1,p);n=noise(N,N,(6,6),4,s+30)
    ring=np.exp(-((r_-.80)/.030)**2)+.75*np.exp(-((r_-.62)/.012)**2);dash=np.exp(-((r_-.71)/.035)**2)*step(np.cos(ang*18),.35,.6);halo=np.exp(-((r_-.80)/.14)**2)*(.25+.55*n)
    heat=ring*.95+dash*.7+halo*.5;im=image(f'tex_vfx_ground_ring_{e}',tint(e,heat,np.maximum.reduce([ring,dash*.8,halo*.6])*(1-step(r_,.93,.995))));m=look(f'mat_vfx_ground_ring_{e}',im)
    o=grid('mesh_vfx_ground_ring',m,2,2,lambda u,v:((u-.5)*1.5,(v-.5)*1.5,.012));turn(o,1);write('ground_ring',e,[o],'Ground_Z0','Selection or buff ring; toggled on its own.','ground')
    # Orb for a hand: a core with loose shells round it.
    N=256;y=(np.arange(N)+.5)[:,None]/N;n=noise(N,N,(4,6),4,s+60);im=image(f'tex_vfx_hand_{e}',tint(e,n*1.5-.15,step(n,.38,.72)*.6*step(y,0,.12)*(1-step(y,.80,1))));m=look(f'mat_vfx_hand_{e}',im);c=look(f'mat_vfx_core_{e}',None,ELEMENTS[e][0])
    ball=lambda name,mat,r,stretch=1:grid(name,mat,20,10,lambda u,v:(math.cos(2*math.pi*u)*math.sin(math.pi*v)*r,math.sin(2*math.pi*u)*math.sin(math.pi*v)*r,-math.cos(math.pi*v)*r*stretch))
    core=ball('mesh_vfx_core',c,.032);pulse(core,.85,1.15,2);o1=ball('mesh_vfx_shell_1',m,.068);turn(o1,1);o2=ball('mesh_vfx_shell_2',m,.090,1.35);turn(o2,-1);write('hand',e,[core,o1,o2],'Socket_Hand_R','Fits either hand socket, and Socket_Head with an offset.','attachment')
    # Flipbook: sixteen frames of one burst, left to right and top to bottom.
    F=128;sheet=np.zeros((F*4,F*4,4));Y,X=np.mgrid[0:F,0:F];px,py=(X+.5)/F*2-1,(Y+.5)/F*2-1;r_=np.hypot(px,py);ang=np.arctan2(py,px)
    for f in range(16):
        t=f/15;n=noise(F,F,(4,4),4,s*17+3);spikes=.10*np.sin(ang*7+s)+.08*np.sin(ang*12+2*s);reach=.12+.72*t**.55
        body=step(reach+spikes*(1-t*.4)+(n-.5)*.55-r_,0,.16);hole=step(r_-(1.02*max(0,t-.22))+(n-.5)*.45,0,.22);a=body*hole*(1-step(np.array(t),.72,1))*(1-step(r_,.86,.98));heat=1.15-r_/max(reach,.2)*.55-t*.55+(n-.5)*.4
        sheet[(3-f//4)*F:(4-f//4)*F,(f%4)*F:(f%4+1)*F]=tint(e,heat,a)
    image(f'tex_vfx_burst_{e}_flipbook',sheet,True);written.append({'file':f'08_vfx/tex_vfx_burst_{e}_flipbook.png','texture':'512x512','bytes':os.path.getsize(os.path.join(DIR,f'tex_vfx_burst_{e}_flipbook.png'))});presets[f'burst_{e}']={'file':f'08_vfx/tex_vfx_burst_{e}_flipbook.png','element':e,'layer':'particle','socket':None,'columns':4,'rows':4,'fps':24,'blending':'additive'}

# Trail of a dash: a ribbon that starts at the back and thins out behind.
H,W=64,256;x=(np.arange(W)+.5)[None]/W;y=(np.arange(H)+.5)[:,None]/H;n=noise(H,W,(3,4),4,80);a=(1-x)**1.4*np.sin(np.pi*y)**.8*(.55+.45*step(n,.35,.65));m=look('mat_vfx_dash_trail_shadow',image('tex_vfx_dash_trail_shadow',tint('shadow',(1-x)*.55+n*.25,a*.7)));objs=[]
for k,(z,w) in enumerate(((.18,.30),(-.14,.24),(-.46,.20))):
    o=grid(f'mesh_vfx_trail_{k+1}',m,16,2,lambda u,v,z=z,w=w,k=k:(.05*math.sin(u*5+k),.02+1.35*u,z+(v-.5)*w*(1-.55*u)),lambda u,v:(u,v))
    for f in range(0,LOOP+1,6): o.scale.y=1+.08*math.sin(2*math.pi*(f/LOOP*2+k/3));o.keyframe_insert('scale',index=1,frame=f)
    objs.append(o)
write('dash_trail','shadow',objs,'Socket_Back','Ribbons behind a dash. The game itself draws blurred copies of the pose with a shader; see the template.','body',False)
# Star of a struck ball, as in the game.
m=look('mat_vfx_kick_flash_light',None,(1,.73,.12));objs=[]
for k in range(10):
    q=k*math.pi/5+.23;s_=.54 if k%2 else 1;r=.23+.26*s_
    def ray(u,v,q=q,s_=s_): 
        l=(v-.5)*.52*s_;w=.034*(1-v);c=(math.cos(2*math.pi*u)*w,math.sin(2*math.pi*u)*w);d=r+l;return (-math.sin(q)*d+math.cos(q)*c[0],c[1],math.cos(q)*d+math.sin(q)*c[0])
    objs.append(grid(f'mesh_vfx_ray_{k+1}',m,4,1,ray));pulse(objs[-1],.55,1.25,4)
write('kick_flash','light',objs,None,'Placed at the ball for 0.14 to 0.21 s.','world',False)
# Paper confetti of a goal.
mats=[look(f'mat_vfx_confetti_{i+1}',None,[((h>>k)&255)/255 for k in (16,8,0)]) for i,h in enumerate((0xffbd55,0xff8154,0xf1f7a1,0x4ae4bf,0xeef5dc,0xffd034))];objs=[]
for k in range(48):
    o=grid(f'mesh_vfx_paper_{k+1}',mats[k%6],1,1,lambda u,v:((u-.5)*.16,(v-.5)*.11,0));q,d,h=rng.random()*6.283,.3+1.7*rng.random(),1.2+1.6*rng.random();spin=rng.random(3)*9
    for f in range(0,LOOP+1,4): t=f/LOOP;o.location=(math.cos(q)*d*t,math.sin(q)*d*t,max(.01,h*4*t*(1-t)));o.rotation_euler=spin*t;o.keyframe_insert('location',frame=f);o.keyframe_insert('rotation_euler',frame=f)
    objs.append(o)
write('confetti','party',objs,None,'Placed at the goal; plays once.','world',False)

path=os.path.join(ROOT,'manifest.json')
if os.path.exists(path):
    M=json.load(open(path,encoding='utf8'));M['assets']=[a for a in M['assets'] if not a['file'].startswith('08_vfx/')]+written;M['vfx']=presets
    M['vfxNote']='Nothing is baked into characters. Add a file to its socket. Materials are unlit; read extras.blending for additive ones. Ground rings, body effects and hand attachments switch on separately; use one element at a time.'
    ids=list(presets)
    for c in M['characters'].values(): c['vfx_presets']=[k for k in ids if presets[k]['socket'] and (c['slots'].get('head') or presets[k]['socket']=='Ground_Z0')]
    json.dump(M,open(path,'w',encoding='utf8'),ensure_ascii=False,indent=1)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(DIR,'vfx_staging_v01.blend'),compress=True)
# One picture of every effect, on black, with no figure in it.
world=bpy.data.worlds.new('black');scene.world=world;world.use_nodes=True;world.node_tree.nodes['Background'].inputs[0].default_value=(0,0,0,1)
roots=[o for o in bpy.data.objects if o.type=='EMPTY' and o.name.startswith('vfx_')];order=['aura','shield','ground_ring','hand'];place=[]
for o in roots:
    for r,p in enumerate(order):
        if o.name.startswith(f'vfx_{p}_'): c=list(ELEMENTS).index(o.name.rsplit('_',1)[1]);place.append((o,c*2.3,-r*2.4));break
    else: c=['vfx_dash_trail_shadow','vfx_kick_flash_light','vfx_confetti_party'].index(o.name);place.append((o,4*2.3,-c*2.4))
for o,x,z in place:
    o.location=(x,0,z)
    if '_hand_' in o.name: o.scale=(5,5,5);o.location.z+=.7
    if 'ground' in o.name: o.rotation_euler.x=math.radians(50);o.location.z+=.5
    if 'dash' in o.name: o.rotation_euler.z=math.radians(-90);o.location=(x-.6,0,z+1)
    if 'kick' in o.name: o.location.z+=.7;o.scale=(1.4,)*3
    if 'confetti' in o.name: o.scale=(.5,)*3
cam=bpy.data.objects.new('cam',bpy.data.cameras.new('cam'));scene.collection.objects.link(cam);cam.data.type='ORTHO';cam.data.ortho_scale=11.8;cam.location=(4.6,-20,-2.75);cam.rotation_euler=(math.pi/2,0,0);scene.camera=cam
scene.render.resolution_x,scene.render.resolution_y=1600,1330;scene.render.engine='BLENDER_EEVEE';scene.view_settings.view_transform='Standard';scene.frame_set(14);scene.render.filepath=os.path.join(ROOT,'preview_vfx.png');bpy.ops.render.render(write_still=True)
print('VFX',len([w for w in written if w['file'].endswith('.glb')]),'glb',len(written),'files')
