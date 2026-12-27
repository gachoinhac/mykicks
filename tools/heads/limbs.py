"""Sculpts shoes and hands inside Blender and writes limbs.ts.

  blender -b --factory-startup -P tools/heads/limbs.py -- [render]

Shoes: 100 units from heel to toe, ankle at the origin, y up, toes to +z. Hands: 500 units a metre, wrist at the
origin, fingers down, palm to +x, thumb to +z. Pieces carry no colour; the game paints them.
"""
import bpy,numpy as np,openvdb as vdb,sys,math,os,json,base64
HERE=os.path.dirname(os.path.abspath(__file__));OUT=os.path.join(HERE,'..','..');SHOW='render' in sys.argv
sys.path.insert(0,HERE)
from solids import *
import solids
def hand(kind): s=Space((-24,-76,-34),(34,20,50),.6);return s,{'hand':(solids.hand(kind,s),(1500,420))}
def shoe(kind):
    s=Space((-30,-36,-42),(30,30,76),.6);X,Y,Z=s.X,s.Y,s.Z;z=s.ax[2];leather=kind=='leather';slip=kind=='slip';boot=kind=='boot'
    # The plan of the foot, round at both ends, and the ridge height along it.
    wide=lambda q:smooth([(-33,14),(-24,17.4),(-8,17.6),(12,19.4),(34,21.6),(48,20.6),(60,17)],q)
    def outline(grow):
        q=np.clip(z,-14,40);w=wide(q)+grow;back=np.clip((-14-z)/(20+grow),0,1);front=np.clip((z-40)/(28+grow),0,1);k=np.sqrt(np.maximum(1-back**2.3,0))*np.sqrt(np.maximum(1-front**2.3,0));return np.maximum(w*k,.01)
    ridge=smooth([(-34,5),(-26,11.5),(-14,12),(-4,14),(4,16.5),(12,13.5),(26,5),(40,-2.6),(54,-6.6),(68,-9)] if not slip else [(-34,1),(-26,5),(-14,4),(0,3),(12,2),(26,0),(40,-4),(54,-7.5),(68,-10)],z)
    if leather: ridge=ridge-2.4*np.exp(-((z-4)/14)**2)
    low=-26.;def_w=outline(0)
    w=def_w[None,None,:];t=(ridge-low)[None,None,:];sec=((np.abs(X)/w)**2.5+(np.maximum(Y-low,0)/t)**2.5)**(1/2.5)-1;ends=lambda grow:np.maximum(Z-67-grow,-33.4-grow-Z);upper=np.maximum(np.maximum(sec*np.minimum(w,t*.8),low-Y),ends(0))
    top=lambda x,zz:low+(np.interp(zz,z,ridge)-low)*max(1-(abs(x)/np.interp(zz,z,def_w))**2.5,0)**(1/2.5)
    whole=upper.copy()
    # Ankle opening with a rolled rim.
    hole=np.maximum((np.sqrt((X/12.6)**2+((Z+11)/16.5)**2)-1)*12.6,(-2 if slip else 3)-Y) if not slip else np.maximum((np.sqrt((X/13.4)**2+((Z+4)/25)**2)-1)*13.4,-10-Y)
    upper=S(upper,hole,3.0);out={}
    sole_top=-17.5 if kind=='trainer' else -20 if boot else -20.5
    g=outline(1.5 if not leather else 2.2)[None,None,:];plan=np.maximum((np.abs(X)-g)*.8,ends(1.5));toe=smooth([(-34,0),(30,0),(52,.6),(70,4.2)],z)[None,None,:]
    sole=np.maximum(plan,np.abs(Y-toe-(sole_top-(5.6 if boot else 5.4)))-(5.6 if boot else 5.4)+.0*X);sole=np.maximum(sole,(plan+(np.abs(Y-toe-(sole_top-5.5))-5.5))*.7071+1.0)
    if boot:
        under=np.maximum(plan+1.2,np.abs(Y-toe+26.2)-1.9);
        for sx,sz in ((-10,-24),(10,-24),(-11,-8),(11,-8),(-14,18),(14,18),(-14.5,36),(14.5,36),(-7,54),(7,54)):
            y0=np.interp(sz,z,toe[0,0]);under=U(under,np.maximum(np.hypot(X-sx,Z-sz)-3.0-.10*(Y+30),np.abs(Y-y0+29)-3.2),1)
        out['studs']=(under,(620,170));sole=np.maximum(plan+.3,np.abs(Y-toe+22.6)-2.4)
    if kind=='trainer':
        out['tread']=(np.maximum(plan+.2,np.abs(Y-toe+27.0)-1.5),(300,90));sole=np.maximum(sole,-(Y-toe+25.7))
        # A bumper runs up over the toes.
        sole=U(sole,np.maximum(np.maximum(whole-1.3,-(whole+.8)),np.maximum(Y-(-19+.40*(Z-42)),38-Z)),1.5)
    out['sole']=(sole,(620,200))
    if leather:
        # A seam across the instep, as on a plain derby.
        for a,b in (((-15,9),(15,9)),):
            pts=[(x,top(x,zz)+.1,zz) for x,zz in ((-17,2),(-14,12),(-8,20),(0,23),(8,20),(14,12),(17,2))];upper=S(upper,rod(s,pts,[.8]*2,40),1)
    tongue=None
    if not slip and not leather:
        tongue=ell(s,(0,13.5,5.5),(9.2,8.5,3.6));c,sn=math.cos(.5),math.sin(.5);yy=(Y-13)*c-(Z-5)*sn;zz=(Y-13)*sn+(Z-5)*c;tongue=((np.sqrt((X/9.6)**2+(yy/9.5)**2+(zz/2.8)**2)-1)*2.8).astype(np.float32);out['tongue']=(tongue,(260,90))
        # The lace guard stands a touch proud, with a seam at the toe cap.
        guard=np.maximum(np.maximum(whole-.9,-(whole+1)),np.maximum(np.abs(np.abs(X)-10.4)-2.6,np.maximum(9-Z,Z-37)));upper=U(upper,np.maximum(guard,-20-Y),1.0)
        lace=None
        for i in range(5):
            q=13+i*5.3;pts=[(x,top(x,q+.16*abs(x))+1.5,q+.16*abs(x)) for x in (-10,-5,0,5,10)];r=rod(s,pts,[1.25,1.35,1.35,1.35,1.25],14);lace=r if lace is None else np.minimum(lace,r)
        for sg in (-1,1):
            r=rod(s,[(0,top(0,9)+2.4,10),(sg*5,top(5,8)+3.2,9),(sg*9.4,top(9,11)+2.2,12),(sg*6,top(6,14)+1.8,14),(0,top(0,10)+2.4,11)],[1.1,1.3,1.3,1.3,1.1],22);r=np.minimum(r,rod(s,[(0,top(0,10)+2.4,11),(sg*5,top(5,15)+1.8,15),(sg*8,top(8,19)+1.4,19)],[1.1,1.0,.9],12));lace=np.minimum(lace,r)
        out['laces']=(lace,(900,220))
        lip=lambda grow,cut:np.maximum(np.maximum(whole-grow,-(whole+1)),cut)
        side=np.maximum(9.5-np.abs(X),np.maximum(sole_top-.5-Y,Y-(top(12,10)+2)))
        bars=None
        for q in (2,11): r=np.maximum(np.abs(Z-q-.55*(-(Y+4)))*.88-2.3,side);bars=r if bars is None else np.minimum(bars,r)
        out['bars']=(np.maximum(lip(.8,bars),-hole),(380,110))
        quarter=np.maximum(np.maximum(Z+2+.45*Y,-(hole-1.6)),np.maximum(sole_top-.5-Y,Y-14));out['quarter']=(np.maximum(lip(.6,quarter),-(hole-1)),(420,130))
    if slip: rim=np.maximum(np.maximum(whole-1.0,-(whole+1.4)),np.abs(hole-1.2)-1.2);upper=U(upper,rim,1)
    out['upper']=(upper,(1500,420));return s,out

sets={k:shoe(k) for k in ('boot','trainer','leather','slip')};sets.update({k:hand(k) for k in ('relaxed','open','fist','thumb','flat')})
def srgb(h): c=np.array([(h>>16)&255,(h>>8)&255,h&255])/255;return [*np.where(c<.04045,c/12.92,((c+.055)/1.055)**2.4),1]
tones={'upper':0x27a0a4,'sole':0xf2eadc,'studs':0x2a2c34,'tread':0x33343a,'tongue':0x1f8488,'laces':0xfaf5ea,'bars':0xfff8ea,'quarter':0xe0699a,'hand':0xe9b08a}
blob=[];index={};offset=0
for n,(name,(s,pieces)) in enumerate(sets.items()):
    index[name]=[[],[]]
    for label,(g,tris) in pieces.items():
        grid=vdb.FloatGrid(4.0);grid.copyFromArray(np.array(np.broadcast_to(g,s.shape),np.float32,order="C"));pts,_,quads=grid.convertToPolygons(isovalue=0,adaptivity=0);p=pts*s.h+s.lo
        me=bpy.data.meshes.new(label);me.from_pydata([(u,-w,v) for u,v,w in p.tolist()],[],quads.tolist());me.update();o=bpy.data.objects.new(label,me);bpy.context.collection.objects.link(o);me.polygons.foreach_set('use_smooth',[True]*len(me.polygons))
        k=o.modifiers.new('s','SMOOTH');k.factor=.5;k.iterations=3
        for level in (0,1):
            m=o.modifiers.new('d','DECIMATE');m.ratio=min(1,tris[level]/(len(quads)*2));bpy.context.view_layer.update();e=o.evaluated_get(bpy.context.evaluated_depsgraph_get());q=e.to_mesh();q.calc_loop_triangles();a=np.array([v.co for v in q.vertices]);b=np.array([v.normal for v in q.vertices]);t=np.array([l.vertices for l in q.loop_triangles]);e.to_mesh_clear()
            a=np.stack([a[:,0],a[:,2],-a[:,1]],1);b=np.stack([b[:,0],b[:,2],-b[:,1]],1);raw=np.round(a*256).astype('<i2').tobytes()+np.round(b*127).astype('i1').tobytes();raw+=b'\0'*(len(raw)%2);at=len(a)*9;at+=at%2;raw+=t.astype('<u2').tobytes();index[name][level].append([label,offset,len(a),len(t)*3]);blob.append(raw);offset+=len(raw)
            if level==1 or not SHOW: o.modifiers.remove(m)
            else: o.modifiers.remove(m)
        mat=bpy.data.materials.new(label);mat.use_nodes=True;mat.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value=srgb(tones[label]);mat.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value=.6;me.materials.append(mat)
        o.location=((n%4)*95,0,-(n//4)*110);o.rotation_euler=(0,0,math.radians(-28 if n<4 else -60))
    print(name,[sum(r[3] for r in l)//3 for l in index[name]],flush=True)
data=base64.b64encode(b''.join(blob)).decode()
open(os.path.join(OUT,'client','src','assets','characters','heads','limbs.ts'),'w',encoding='utf8',newline='\n').write("// Written by tools/heads/limbs.py. Do not edit by hand.\nexport const limbs={sets:"+json.dumps(index,separators=(',',':'))+" as Record<string,[string,number,number,number][][]>,data:'"+data+"'}\n");print('bytes',len(data))
if SHOW:
    sc=bpy.context.scene;sc.render.engine='BLENDER_EEVEE' if 'BLENDER_EEVEE' in [i.identifier for i in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items] else 'CYCLES'
    for loc,e in (((-200,-500,500),4.0),((500,-300,200),1.5)): l=bpy.data.lights.new('l','SUN');l.energy=e;l.angle=.3;q=bpy.data.objects.new('l',l);bpy.context.collection.objects.link(q);from mathutils import Vector;q.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(1,.95,.85,1);w.node_tree.nodes['Background'].inputs[1].default_value=.7;sc.view_settings.view_transform='Standard'
    cam=bpy.data.cameras.new('c');cam.type='ORTHO';cam.ortho_scale=390;cam.clip_end=5000;c=bpy.data.objects.new('c',cam);bpy.context.collection.objects.link(c);c.location=(142,-600,250);c.rotation_euler=(Vector((142,0,-65))-c.location).to_track_quat('-Z','Y').to_euler();sc.camera=c;sc.render.resolution_x,sc.render.resolution_y=1600,950;sc.render.filepath=os.path.join(OUT,'output','nan','limbs.png');bpy.ops.render.render(write_still=True)
