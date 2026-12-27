"""Sculpts grandpa's head as blended solids. Units are pixels of the reference sheet: x right, y up, z to the viewer."""
import bpy,numpy as np,openvdb as vdb,sys,math
H=.5 if 'fine' in sys.argv else .7
lo=np.array([-50.,-62.,-46.]);hi=np.array([50.,62.,54.])
ax=[np.arange(lo[i],hi[i],H,dtype=np.float32) for i in range(3)]
X,Y,Z=np.meshgrid(*ax,indexing='ij',sparse=True)
X2,Y2=np.meshgrid(ax[0],ax[1],indexing='ij')
def ell(c,r,rot=0):
    x,y,z=X-c[0],Y-c[1],Z-c[2]
    if rot: a=math.radians(rot);x,y=x*math.cos(a)+y*math.sin(a),-x*math.sin(a)+y*math.cos(a)
    k0=np.sqrt((x/r[0])**2+(y/r[1])**2+(z/r[2])**2);k1=np.sqrt((x/r[0]**2)**2+(y/r[1]**2)**2+(z/r[2]**2)**2)
    return (k0*(k0-1)/np.maximum(k1,1e-4)).astype(np.float32)
def cap(a,b,ra,rb):
    a,b=np.array(a,float),np.array(b,float);d=b-a;t=np.clip(((X-a[0])*d[0]+(Y-a[1])*d[1]+(Z-a[2])*d[2])/d.dot(d),0,1)
    return (np.sqrt((X-a[0]-t*d[0])**2+(Y-a[1]-t*d[1])**2+(Z-a[2]-t*d[2])**2)-(ra+(rb-ra)*t)).astype(np.float32)
def U(a,b,k): h=np.maximum(k-np.abs(a-b),0)/k;return np.minimum(a,b)-h*h*k*.25
def S(a,b,k): return -U(-a,b,k)
def curve(p,n=40):
    p=np.array(p,float);t=np.linspace(0,len(p)-1,n);q=np.vstack([2*p[0]-p[1],p,2*p[-1]-p[-2]]);i=np.minimum(t.astype(int),len(p)-2);f=(t-i)[:,None]
    a,b,c,d=q[i],q[i+1],q[i+2],q[i+3];return .5*(2*b+(c-a)*f+(2*a-5*b+4*c-d)*f**2+(3*b-a-3*c+d)*f**3)
def dist(P,x,y):
    """Distance in the front plane to a polyline."""
    out=np.full(np.broadcast(x,y).shape,1e9,np.float32)
    for a,b in zip(P[:-1],P[1:]):
        d=b-a;t=np.clip(((x-a[0])*d[0]+(y-a[1])*d[1])/max(d.dot(d),1e-9),0,1);out=np.minimum(out,np.hypot(x-a[0]-t*d[0],y-a[1]-t*d[1]))
    return out
step=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
front=step(Z,4,14)
def carve(f,P,depth,wide): return f+depth*np.exp(-(dist(P,X2,Y2)/wide)**2)[:,:,None]*front

SIDE=(-1,1)
fold={s:curve([(s*10.5,-11),(s*14.5,-15.5),(s*17.8,-19.6),(s*19.0,-24.6)]) for s in SIDE}
mouth=curve([(-17,-21.2),(-11,-24.8),(0,-27.0),(11,-24.8),(17,-21.2)])
brow1=curve([(-10,30.6),(0,31),(10,30.6)]);brow2=curve([(-17,25),(-9,26),(0,25.4),(9,26),(17,25)])
EX,EY=14.6,2.6
up={s:curve([(s*(EX-5.6),EY-1.6),(s*(EX-3.6),EY+1.7),(s*(EX-.4),EY+3.0),(s*(EX+3.4),EY+1.6),(s*(EX+6.2),EY-1.7)]) for s in SIDE}
dn={s:curve([(s*(EX-5.6),EY-1.6),(s*(EX-2.5),EY-3.0),(s*(EX+1.5),EY-3.0),(s*(EX+6.2),EY-1.7)]) for s in SIDE}
tail={s:curve([(s*(EX+6.0),EY-1.5),(s*(EX+8.4),EY-3.6)]) for s in SIDE}
bag={s:curve([(s*(EX-5),EY-6.4),(s*(EX),EY-8.6),(s*(EX+5.6),EY-7.4),(s*(EX+8),EY-5)]) for s in SIDE}
def between(s,x,y):
    u=up[s];d=dn[s];xs=x*s;return (xs>s*u[0,0])&(xs<s*u[-1,0])&(y<np.interp(xs,s*u[:,0],u[:,1]))&(y>np.interp(xs,s*d[:,0],d[:,1]))

# Skin
f=ell((0,14,-4),(33.6,37,34.5))
f=U(f,ell((0,-13,4),(28.6,25,26)),14)
for s in SIDE:
    f=U(f,ell((s*16.4,-22.5,9),(12.2,12.0,13)),9)      # jowl
    f=U(f,ell((s*16,-8,17),(9.5,7.5,8.5)),8)      # cheek
    f=U(f,ell((s*13,16,20),(11,5,8)),9)           # brow ridge
f=U(f,ell((0,-33.6,15.5),(17.5,8.8,12)),9)
f=U(f,ell((0,-20,21),(14.5,8.5,9)),7)
for s in SIDE: f=f+2.6*np.exp(-(((X2-s*EX)/9)**2+((Y2-EY-1)/7)**2))[:,:,None]*front
E0=22.2
for s in SIDE: f=U(f,ell((s*EX,EY-.6,E0),(8.6,7.0,7.6)),4)
lip=f
f=U(f,cap((0,9,24),(0,-6,31.5),4.0,5.2),7)
f=U(f,ell((0,-11.8,33.2),(8.3,6.7,7.4)),3.2)
for s in SIDE: f=U(f,ell((s*8.9,-13.0,28.8),(4.2,4.1,5.6)),1.0)
for s in SIDE: f=S(f,ell((s*4.4,-18.3,31.5),(2.1,1.5,2.6)),1.2)
for s in SIDE:
    f=f+1.9*(np.exp(-(dist(fold[s],X2,Y2)/1.8)**2)*(1-.55*step(-Y2,18,28)))[:,:,None]*front;f=carve(f,bag[s],.35,1.0)
    f=carve(f,curve([(s*(EX-6),EY+5.2),(s*(EX),EY+7.0),(s*(EX+7),EY+3.4)]),.7,1.0)
clean=f;f=carve(f,mouth,1.25,.95);f=carve(f,brow1,.55,.7);f=carve(f,brow2,.65,.7)
f=f-1.5*np.exp(-((X2/9)**2+((Y2+29.6)/2.1)**2))[:,:,None]*front
for s in SIDE:
    open_=np.minimum.reduce([dist(up[s],X2,Y2),dist(dn[s],X2,Y2)])*np.where(between(s,X2,Y2),-1,1)
    f=S(f,np.maximum(open_[:,:,None],18-Z),.5)
    e=U(ell((s*37.2,-3.6,-3),(7.0,10.2,4.8),s*8),ell((s*34.0,-13.2,-1.5),(5.2,6.2,4.2),s*20),7)
    e=S(e,ell((s*38.6,-3.2,2.6),(3.9,6.9,4.2),s*9),1.6)
    e=U(e,ell((s*35.0,-7,1.2),(2.0,4.4,2.6),s*9),2)
    f=U(f,e,2.2)
f=U(f,cap((0,-28,-9),(0,-62,-11),14,14.5),3)
skin=f
# Hair: full sides, and a top swept over from a parting.
def groove(u,seed):
    rng=np.random.default_rng(seed);out=0
    for k,a in ((.62,.40),(1.27,.34),(2.3,.26)): out=out+a*(.5+.5*np.sin(u*k*1.5+rng.uniform(0,6)))
    return out
line=curve([(-31.5,-6),(-31.0,12),(-29.5,27),(-27.5,33.5),(-20,38.0),(-6,41.2),(10,42.2),(20,41.4),(25.5,36.5),(29.8,27),(31.2,12),(31.5,-6)],80)
inside=np.zeros_like(X2,bool);P=np.vstack([line,[[31.5,-60],[-31.5,-60]]])
for (xa,ya),(xb,yb) in zip(P,np.roll(P,-1,0)):
    c=((ya>Y2)!=(yb>Y2));inside^=c&(X2<(xb-xa)*(Y2-ya)/np.where(yb==ya,1e-9,yb-ya)+xa)
sd=dist(line,X2,Y2)*np.where(inside,-1,1)
soft=.12+.88*np.maximum(step(sd,0,7)[:,:,None],1-step(Z,-6,4))
h=None
for s in SIDE:
    q=ell((s*26.5,17,-12),(13.4,25,25.5))
    q=U(q,ell((s*24,2,-20),(12,15,14)),8)
    u=Y*.80-Z*.62
    q=q+soft*(.75-1.5*groove(u,3+s))
    h=q if h is None else U(h,q,3)
back=ell((0,18,-13),(33.5,36,28.5));back=back+.8-1.0*groove(X*.9+.02*Y*X,5);h=U(h,back,4)
t=ell((-4,41.5,-6),(27.0,14.0,27.0),5)
t=U(t,ell((-13,38.5,5),(17,6.4,13.5),24),7)
rad=np.sqrt((X+6)**2+(Y-14)**2)
t=t+(.4+.6*soft)*(.75-1.6*groove((np.arctan2(Y-24,24-X)*15+(X*.10-Z*.42)*.9),9))
h=U(h,ell((0,30,-10),(33.5,24,26)),4);h=U(h,t,1.2);h=h+1.7*np.exp(-(dist(curve([(20.5,39.5),(22.5,43),(23.5,47),(22,52)]),X2,Y2)/1.5)**2)[:,:,None]*step(Z,-22,-6)
# Clear the face: an opening bounded by the hairline.
h=S(h,np.maximum(sd[:,:,None],2-Z),4.5)
h=np.maximum(h,-(Y+16+.0*X)-0) if False else h
h=S(h,ell((0,-32,-14),(60,21,60)),3)
# Brows and moustache
b=None
for s in SIDE:
    c=curve([(s*8.4,17.0,30.3),(s*13,18.0,30.3),(s*19,16.2,27.6),(s*24.4,11.4,22.3)],10);rs=np.interp(np.linspace(0,1,10),[0,.12,.6,1],[2.0,2.6,2.4,1.0])
    for i in range(9): q=cap(c[i],c[i+1],rs[i],rs[i+1]);b=q if b is None else U(b,q,1.2)
b=b+.35-.6*groove((np.abs(X)*.9+Y*1.1)*1.6,2)
top_=curve([(-17,-20.6),(-13.5,-17.6),(-8,-16.0),(0,-16.0),(8,-16.0),(13.5,-17.6),(17,-20.6)],30);low_=curve([(-17,-21.0),(-11,-24.0),(0,-26.0),(11,-24.0),(17,-21.0)],30)
yt=np.interp(X2,top_[:,0],top_[:,1]);yl=np.interp(X2,low_[:,0],low_[:,1])
edge=np.maximum(np.maximum(Y2-yt,yl-Y2),np.abs(X2)-14.6)[:,:,None]
m=S(lip-.75,-np.maximum(edge,12-Z),1.6)+.10-.26*groove(np.abs(X)*1.5-Y*.5,4)
def srgb(h): c=np.array([(h>>16)&255,(h>>8)&255,h&255])/255;return np.where(c<.04045,c/12.92,((c+.055)/1.055)**2.4)
mix=lambda a,b,t:a+(b-a)*np.clip(t,0,1)[:,None]
def paint_skin(p):
    x,y,z=p.T;g=lambda cx,cy,rx,ry:np.exp(-((np.abs(x)-cx)/rx)**2-((y-cy)/ry)**2);on=step(z,2,12)
    c=np.tile(srgb(0xe7a67d),(len(p),1));warm=srgb(0xdc7452);deep=srgb(0xa8522f)
    c=mix(c,warm,.72*g(19,-14,9,8)*on);c=mix(c,warm,.80*g(0,-13.5,12,5.5)*step(z,24,32));c=mix(c,warm,.45*g(EX,EY+1,9,6)*on)
    c=mix(c,warm,.55*step(np.abs(x),22,31));c=mix(c,warm,.35*step(-y,28,44))
    for s in SIDE:
        c=mix(c,deep,.72*np.exp(-(dist(fold[s],x,y)/1.5)**2)*on*(1-.5*step(-y,18,28)));c=mix(c,deep,.18*np.exp(-(dist(bag[s],x,y)/.8)**2)*on)
        c=mix(c,srgb(0x2c1a16),.95*np.exp(-(dist(up[s],x,y)/.75)**4)*on);c=mix(c,srgb(0x5a3426),.8*np.exp(-(dist(tail[s],x,y)/.6)**2)*on)
        c=mix(c,deep,.35*np.exp(-(dist(dn[s],x,y)/.6)**2)*on)
    for l,k in ((brow1,.38),(brow2,.42)): c=mix(c,deep,k*np.exp(-(dist(l,x,y)/.7)**2)*on)
    c=mix(c,srgb(0x6a2c1e),.92*np.exp(-(dist(mouth,x,y)/.8)**2)*on)
    c=mix(c,srgb(0xd77f63),.38*g(0,-29.6,9,2)*on);c=mix(c,deep,.55*g(4.2,-18,2.2,1.5)*step(z,28,33))
    c=mix(c,deep,.60*np.exp(-((np.abs(x)-38.6)/3.2)**2-((y+4.5)/7)**2)*step(np.abs(x),33,36))
    return mix(c,deep,.55*step(-y,42,50))
def paint_hair(p):
    x,y,z=p.T;c=np.tile(srgb(0xdcd7d1),(len(p),1));c=mix(c,srgb(0xa39a95),.62*step(-y,-36,12));w=step(y,33,42);k=w*groove((np.arctan2(y-24,24-x)*15+(x*.10-z*.42)*.9),9)+(1-w)*groove(y*.8-z*.62,3);return mix(c,srgb(0x877e79),.50*(1-step(k,.18,.58)))
bpy.ops.wm.read_factory_settings(use_empty=True)
def mesh(name,f,paint,rough):
    g=vdb.FloatGrid(4.0);g.copyFromArray(np.asarray(f,np.float32));pts,tri,quads=g.convertToPolygons(isovalue=0,adaptivity=0)
    p=pts*H+lo;faces=np.vstack([quads[:,::-1][:,[0,1,2]],quads[:,::-1][:,[0,2,3]]])
    me=bpy.data.meshes.new(name);me.from_pydata([(a,-c,b) for a,b,c in p.tolist()],[],quads[:,::-1].tolist());me.update()
    o=bpy.data.objects.new(name,me);bpy.context.collection.objects.link(o)
    q=np.array([v.co for v in me.vertices]);q=np.stack([q[:,0],q[:,2],-q[:,1]],1);c=paint(q)
    at=me.color_attributes.new('Col','FLOAT_COLOR','POINT');at.data.foreach_set('color',np.hstack([c,np.ones((len(c),1))]).ravel().astype(np.float32))
    for poly in me.polygons: poly.use_smooth=True
    ma=bpy.data.materials.new(name);ma.use_nodes=True;n=ma.node_tree.nodes;bs=next(k for k in n if k.type=='BSDF_PRINCIPLED');v=n.new('ShaderNodeVertexColor');v.layer_name='Col';ma.node_tree.links.new(v.outputs[0],bs.inputs['Base Color']);bs.inputs['Roughness'].default_value=rough
    if name=='skin': bs.inputs['Subsurface Weight'].default_value=.12;bs.inputs['Subsurface Radius'].default_value=(1.6,.6,.3)
    me.materials.append(ma);print(name,len(quads),flush=True)
    # Normals must face outward.
    import bmesh;bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free()
    return o
mesh('skin',skin,paint_skin,.62);mesh('hair',h,paint_hair,.55);mesh('brows',b,lambda p:np.tile(srgb(0xd9d3cb),(len(p),1)),.6)
mesh('moustache',m,lambda p:mix(np.tile(srgb(0xcfc4b4),(len(p),1)),srgb(0xe0a481),np.maximum(step(np.abs(p[:,0]),6,14),1-step(p[:,1],-25.5,-23))),.65)
def paint_eye(p):
    x,y,z=p.T;c=np.tile(srgb(0xe9ddd2),(len(p),1))
    for s in SIDE:
        r=np.hypot(x-s*(EX-.7),y-EY-.1);on=(x*s>0);c=np.where((on&(r<3.05))[:,None],srgb(0x3d2216),c);c=np.where((on&(r<1.6))[:,None],srgb(0x0c0808),c)
        c=np.where((on&(np.hypot(x-s*(EX-.7)+.0-1.1,y-EY-1.4)<.75))[:,None],np.array([1.,1,1]),c)
    return c
for s in SIDE:
    bpy.ops.mesh.primitive_uv_sphere_add(segments=160,ring_count=120);o=bpy.context.object;o.name='eye'
    q=np.array([v.co for v in o.data.vertices])*[8.0,6.4,7.4]+[s*EX,EY-.6,E0-1.2];o.data.vertices.foreach_set('co',np.stack([q[:,0],-q[:,2],q[:,1]],1).ravel())
    c=paint_eye(q);at=o.data.color_attributes.new('Col','FLOAT_COLOR','POINT');at.data.foreach_set('color',np.hstack([c,np.ones((len(c),1))]).ravel())
    import bmesh;bm=bmesh.new();bm.from_mesh(o.data);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(o.data);bm.free()
    for p in o.data.polygons: p.use_smooth=True
    if not bpy.data.materials.get('eyes'):
        ma=bpy.data.materials.new('eyes');ma.use_nodes=True;n=ma.node_tree.nodes;bs=next(k for k in n if k.type=='BSDF_PRINCIPLED');vc=n.new('ShaderNodeVertexColor');vc.layer_name='Col';ma.node_tree.links.new(vc.outputs[0],bs.inputs['Base Color']);bs.inputs['Roughness'].default_value=.2
    o.data.materials.append(bpy.data.materials['eyes'])
# Glasses
mat=bpy.data.materials.new('rim');mat.use_nodes=True;bs=next(k for k in mat.node_tree.nodes if k.type=='BSDF_PRINCIPLED');bs.inputs['Base Color'].default_value=(.085,.045,.026,1);bs.inputs['Roughness'].default_value=.4
def rod(pts,r):
    cu=bpy.data.curves.new('rod','CURVE');cu.dimensions='3D';cu.bevel_depth=r;cu.bevel_resolution=3;sp=cu.splines.new('POLY');sp.points.add(len(pts)-1)
    for q,a in zip(sp.points,pts): q.co=(a[0],-a[2],a[1],1)
    o=bpy.data.objects.new('rod',cu);bpy.context.collection.objects.link(o);cu.materials.append(mat)
for s in SIDE:
    rod([(s*17.2+12*math.cos(a),-.2+11.4*math.sin(a),33.5-.018*(s*17.2+12*math.cos(a))**2*.35) for a in np.linspace(0,2*math.pi,60)],.62)
    rod([(s*29.2,2.4,28),(s*32,2.6,18),(s*35,3.2,0)],.62)
rod(curve([(-5.4,2.0,33.6),(0,4.2,35.2),(5.4,2.0,33.6)],14),.62)
# Export for the game: two levels of detail, colours relative to the tint the game applies
if 'xuat' in sys.argv:
    import base64,os,struct
    from mathutils.kdtree import KDTree
    here=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','output','nan');dg=bpy.context.evaluated_depsgraph_get
    base={'skin':srgb(0xe7a67d),'hair':srgb(0xdcd7d1)}
    def pieces(level):
        out=[]
        for o in list(bpy.context.scene.objects):
            if o.type not in ('MESH','CURVE'): continue
            kind='eyes' if o.name.startswith('eye') else 'glasses' if o.type=='CURVE' else o.name
            if o.type=='CURVE': o.data.bevel_resolution=1 if level else 0
            else:
                n=len(o.data.polygons)*2;want={'skin':(15000,3400),'hair':(16000,2300),'brows':(900,260),'moustache':(700,200),'eyes':(5200,700)}[kind][0 if level else 1]
                m=o.modifiers.new('d','DECIMATE');m.ratio=min(1,want/n)
                if kind=='skin':
                    g=o.vertex_groups.new(name='w')
                    q=np.array([v.co for v in o.data.vertices])
                    k=((np.abs(q[:,0])<24)&(q[:,2]>-30)&(q[:,2]<12)&(q[:,1]<-14)).astype(float)
                    for w in (0,1): g.add(np.nonzero(k==w)[0].tolist(),1.0 if w==0 else .25,'REPLACE')
                    m.vertex_group='w'
            bpy.context.view_layer.update();ev=o.evaluated_get(dg());me=ev.to_mesh();me.calc_loop_triangles()
            p=np.array([v.co for v in me.vertices]);n=np.array([v.normal for v in me.vertices]);f=np.array([l.vertices for l in me.loop_triangles])
            p=np.stack([p[:,0],p[:,2],-p[:,1]],1);n=np.stack([n[:,0],n[:,2],-n[:,1]],1)
            keep=np.ones(len(f),bool)
            if kind=='eyes': keep=p[f].mean(1)[:,2]>20.5
            if kind=='skin': keep=p[f].mean(1)[:,1]>-57
            f=f[keep];used=np.unique(f);new=np.full(len(p),-1);new[used]=np.arange(len(used));p,n,f=p[used],n[used],new[f]
            c=paint_skin(p) if kind=='skin' else mix(np.tile(srgb(0xc3a58c),(len(p),1)),srgb(0xc98a65),np.maximum(step(np.abs(p[:,0]),6,14),1-step(p[:,1],-25.5,-23))) if kind=='moustache' else paint_hair(p) if kind=='hair' else paint_eye(p) if kind=='eyes' else np.tile(srgb({'brows':0xc6bfb8,'moustache':0xb8a896,'glasses':0x523c30}[kind]),(len(p),1))
            ev.to_mesh_clear();out.append((kind if kind!='eyes' else 'eye_r' if p[:,0].mean()<0 else 'eye_l',p,n,c,f))
            if o.type=='MESH': o.modifiers.clear();o.vertex_groups.clear()
        return out
    blob=[];index=[];offset=0
    for level in (1,0):
        rows=[]
        for kind,p,n,c,f in pieces(level):
            raw=np.round(p*256).astype('<i2').tobytes()+np.round(n*127).astype('i1').tobytes()+np.round(np.sqrt(np.clip(c,0,1))*255).astype('u1').tobytes()
            raw+=b'\0'*(len(raw)%2);raw+=f.astype('<u2').tobytes()
            rows.append([kind,offset,len(p),len(f)*3]);blob.append(raw);offset+=len(raw)
        index.append(rows);print('level',level,'tris',sum(r[3] for r in rows)//3)
    data=base64.b64encode(b''.join(blob)).decode()
    dest=os.path.join(here,'..','..','client','src','assets','characters','heads');os.makedirs(dest,exist_ok=True)
    import json
    open(os.path.join(dest,'grandpa.ts'),'w',encoding='utf8',newline='\n').write("// Written by tools/heads/grandpa.py. Do not edit by hand.\nexport const grandpa={tint:{"+','.join(k+':['+','.join(f'{q:.5f}' for q in v)+']' for k,v in base.items())+"} as Record<string,number[]>,levels:"+json.dumps(index,separators=(',',':'))+" as [string,number,number,number][][],data:'"+data+"'}\n")
    print('bytes',len(data));sys.exit()
# Light and camera, close to the reference sheet
sc=bpy.context.scene
def lamp(loc,power,size,col=(1,1,1)):
    l=bpy.data.lights.new('l','AREA');l.energy=power;l.size=size;l.color=col;o=bpy.data.objects.new('l',l);bpy.context.collection.objects.link(o);o.location=loc
    from mathutils import Vector;o.rotation_euler=(Vector((0,0,0))-Vector(loc)).to_track_quat('-Z','Y').to_euler()
lamp((-120,-190,150),420000,90,(1,.96,.90));lamp((150,-120,40),90000,140,(1,.93,.88));lamp((60,160,140),160000,90)
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(1,.93,.82,1);w.node_tree.nodes['Background'].inputs[1].default_value=.42
sc.render.engine='CYCLES';sc.cycles.samples=40;sc.cycles.use_denoising=True;sc.view_settings.view_transform='Standard';sc.render.film_transparent=True
sc.render.resolution_x=650;sc.render.resolution_y=750
cam=bpy.data.cameras.new('c');cam.type='ORTHO';cam.ortho_scale=150;co=bpy.data.objects.new('c',cam);bpy.context.collection.objects.link(co);sc.camera=co
import os;here=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','output','nan')
for name,a in (('truoc',0),('nghieng',40),('ngang',88)):
    r=math.radians(a);cx=14.5 if a==0 else 0;co.location=(cx*math.cos(r)+300*math.sin(r),-300*math.cos(r),-10);co.rotation_euler=(math.pi/2,0,r)
    if a==0: co.location=(14.5,-300,-10)
    sc.render.filepath=os.path.join(here,name+'.png');bpy.ops.render.render(write_still=True)
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(here,'ongcu.blend'))
