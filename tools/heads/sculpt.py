"""Sculpts a character head from measurements of a reference sheet, inside Blender (needs its openvdb).

  blender -b --factory-startup -P tools/heads/sculpt.py -- dad [render] [export]

Units are pixels of the sheet: x right, y up from the eye line, z to the viewer. Specs live in people.py.
"""
import bpy,bmesh,numpy as np,openvdb as vdb,sys,math,os,json,base64
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
from people import people
from solids import patch
from players import players
people.update(players)
args=sys.argv[sys.argv.index('--')+1:];name=args[0];P=people[name]
H=P.get('step',.5);lo=np.array(P.get('low',(-54.,-62.,-50.)),float);hi=np.array(P.get('high',(54.,66.,54.)),float);SIDE=(-1,1)
ax=[np.arange(lo[i],hi[i],H,dtype=np.float32) for i in range(3)]
X,Y,Z=np.meshgrid(*ax,indexing='ij',sparse=True);X2,Y2=np.meshgrid(ax[0],ax[1],indexing='ij');shape=(len(ax[0]),len(ax[1]),len(ax[2]))
def ell(c,r,rot=0):
    x,y,z=X-c[0],Y-c[1],Z-c[2]
    if rot: a=math.radians(rot);x,y=x*math.cos(a)+y*math.sin(a),-x*math.sin(a)+y*math.cos(a)
    k0=np.sqrt((x/r[0])**2+(y/r[1])**2+(z/r[2])**2);k1=np.sqrt((x/r[0]**2)**2+(y/r[1]**2)**2+(z/r[2]**2)**2)
    return (k0*(k0-1)/np.maximum(k1,1e-4)).astype(np.float32)
def U(a,b,k): h=np.maximum(k-np.abs(a-b),0)/k;return np.minimum(a,b)-h*h*k*.25
def S(a,b,k): return -U(-a,b,k)
def curve(p,n=40):
    p=np.array(p,float);t=np.linspace(0,len(p)-1,n);q=np.vstack([2*p[0]-p[1],p,2*p[-1]-p[-2]]);i=np.minimum(t.astype(int),len(p)-2);f=(t-i)[:,None]
    a,b,c,d=q[i],q[i+1],q[i+2],q[i+3];return .5*(2*b+(c-a)*f+(2*a-5*b+4*c-d)*f**2+(3*b-a-3*c+d)*f**3)
def dist(L,x,y):
    out=np.full(np.broadcast(x,y).shape,1e9,np.float32)
    for a,b in zip(L[:-1],L[1:]):
        d=b-a;t=np.clip(((x-a[0])*d[0]+(y-a[1])*d[1])/max(d.dot(d),1e-9),0,1);out=np.minimum(out,np.hypot(x-a[0]-t*d[0],y-a[1]-t*d[1]))
    return out
step=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
def table(keys,y):
    """Smooth radius through (height, radius) keys; the ends close like a ball."""
    k=np.array(sorted(keys),float);fine=np.linspace(k[0,0],k[-1,0],600);v=np.interp(fine,k[:,0],k[:,1]**2);w=34
    pad=np.concatenate([2*v[0]-v[w:0:-1],v,2*v[-1]-v[-2:-w-2:-1]]);ker=np.hanning(2*w+3)[1:-1];v=np.convolve(pad,ker/ker.sum(),'valid')
    return np.sqrt(np.maximum(np.interp(y,fine,v,left=0,right=0),0))
def body(wide,front,back,p=2.3):
    """A solid whose outline from the front and the side follows the given tables."""
    y=ax[1];w=np.maximum(table(wide,y),.02);f=np.maximum(table(front,y),.02);b=np.maximum(table(back,y),.02)
    slope=np.sqrt(1+np.minimum(np.abs(np.gradient(w,y)),2.5)**2);d=np.where(Z>0,f[None,:,None],b[None,:,None]);W=w[None,:,None]
    k=(np.abs(X/W)**p+np.abs(Z/d)**p)**(1/p);out=(k-1)*np.minimum(W,d)/slope[None,:,None]
    out=np.where(np.minimum(W,d)<1.2,np.maximum(out,2.0),out);top=max(q[0] for q in wide);low=min(q[0] for q in wide);return np.maximum(out,np.maximum(Y-top,low-Y)).astype(np.float32)
trail=[]
def stroke(f,pts,radii,k=1.2,n=None,flat=1.0,cut=False):
    """Adds a tapering strand along a curve, touching only the voxels around it."""
    n=n or max(6,len(pts)*7);c=curve(pts,n);r=np.interp(np.linspace(0,1,n),np.linspace(0,1,len(radii)),radii)
    if not cut: trail.append((c[::max(1,n//12)],r[::max(1,n//12)]))
    m=max(radii)*1.0+k+2;a=np.maximum(((c.min(0)-m-lo)/H).astype(int),0);b=np.minimum(((c.max(0)+m-lo)/H).astype(int)+1,shape)
    if (b<=a).any(): return f
    x,y,z=(ax[i][a[i]:b[i]].reshape([-1 if j==i else 1 for j in range(3)]) for i in range(3));q=None
    for i in range(n-1):
        d=c[i+1]-c[i];dz=d[2]/flat;t=np.clip(((x-c[i,0])*d[0]+(y-c[i,1])*d[1]+(z-c[i,2])/flat*dz)/max(d[0]**2+d[1]**2+dz**2,1e-9),0,1)
        g=np.sqrt((x-c[i,0]-t*d[0])**2+(y-c[i,1]-t*d[1])**2+((z-c[i,2]-t*d[2])/flat)**2)-(r[i]+(r[i+1]-r[i])*t);q=g if q is None else np.minimum(q,g)
    s=tuple(slice(a[i],b[i]) for i in range(3));f[s]=S(f[s],q,k) if cut else U(f[s],q,k);return f
def ribbon(f,pts,wide,thick,k=.7,n=None):
    """Adds a lock of hair: a broad, thin, tapering leaf that lies on the head."""
    n=n or max(14,len(pts)*8);c=curve(pts,n);w=np.maximum(np.interp(np.linspace(0,1,n),np.linspace(0,1,len(wide)),wide),.12);th=np.minimum(thick,w*.85);trail.append((c[::max(1,n//14)],w[::max(1,n//14)]))
    m=max(wide)+k+2;a=np.maximum(((c.min(0)-m-lo)/H).astype(int),0);b=np.minimum(((c.max(0)+m-lo)/H).astype(int)+1,shape)
    if (b<=a).any(): return f
    x,y,z=(ax[i][a[i]:b[i]].reshape([-1 if j==i else 1 for j in range(3)]) for i in range(3));q=None
    for i in range(n-1):
        d=c[i+1]-c[i];L=max(np.linalg.norm(d),1e-6);d=d/L;mid_=(c[i]+c[i+1])/2;o=np.array([mid_[0]/1500,(mid_[1]-10)/1900,(mid_[2]+4)/1300]);o=o-d*o.dot(d);o/=np.linalg.norm(o)+1e-9;e=np.cross(d,o)
        r=[x-c[i,0],y-c[i,1],z-c[i,2]];s_=sum(p*v for p,v in zip(r,d));t=np.clip(s_/L,0,1);W_=w[i]+(w[i+1]-w[i])*t;T_=th[i]+(th[i+1]-th[i])*t;u_=sum(p*v for p,v in zip(r,e))/W_;v_=sum(p*v for p,v in zip(r,o))/T_;s_=(s_-t*L)/T_
        k0=np.sqrt(u_*u_+v_*v_+s_*s_);k1=np.sqrt((u_/W_)**2+(v_/T_)**2+(s_/T_)**2);g=k0*(k0-1)/np.maximum(k1,1e-3);g=np.where(k0<.05,-T_,g);q=g if q is None else np.minimum(q,g)
    s=tuple(slice(a[i],b[i]) for i in range(3));f[s]=U(f[s],q.astype(np.float32),k);return f
def groove(u,seed,rough=1):
    rng=np.random.default_rng(seed);return sum(a*(.5+.5*np.sin(u*k*1.5*rough+rng.uniform(0,6))) for k,a in ((.62,.40),(1.27,.34),(2.3,.26)))
def closed(line,floor=-70):
    """Signed distance in the front plane to the area under a hairline."""
    L=np.vstack([line,[[line[-1,0],floor],[line[0,0],floor]]]);inside=np.zeros_like(X2,bool)
    for (xa,ya),(xb,yb) in zip(L,np.roll(L,-1,0)): inside^=((ya>Y2)!=(yb>Y2))&(X2<(xb-xa)*(Y2-ya)/np.where(yb==ya,1e-9,yb-ya)+xa)
    return dist(line,X2,Y2)*np.where(inside,-1,1)
def srgb(h): c=np.array([(h>>16)&255,(h>>8)&255,h&255])/255;return np.where(c<.04045,c/12.92,((c+.055)/1.055)**2.4)
mix=lambda a,b,t:a+(b-a)*np.clip(t,0,1)[:,None]
flip=lambda pts,s:[(s*q[0],)+tuple(q[1:]) for q in pts]

INK=P.get('ink',0)
# ---- Skin
F=P['face'];M=P['mouth'];N=P['nose']
if 'lower' in P:
    # Length of the face below the eyes, and of the chin alone, as measured on the design with both pupils lined up.
    k0,k1=P['lower'];low_=lambda y:y if y>0 else y*k0 if y*k0>-26 else -26+(y*k0+26)*k1
    for q in ('wide','front','back'): F[q]=[(low_(y),w) for y,w in F[q]]
    F['add']=[((c[0],low_(c[1]),c[2]),r,k) for c,r,k in F.get('add',[])];N['tip']=(N['tip'][0],low_(N['tip'][1]),N['tip'][2])
    M['line']=[(x,low_(y)) for x,y in M['line']];M['lipy']=low_(M['lipy'])
    if 'low' in M: M['low']=[(x,low_(y)) for x,y in M['low']]
    if 'tongue' in M: M['tongue']=low_(M['tongue'])
    P['folds']=[([(x,low_(y)) for x,y in L],d,w,p) for L,d,w,p in P.get('folds',[])]
soft=lambda q:(q[0]*F.get('nosewide',.77),q[1],q[2])
N['tip']=soft(N['tip']);N['high']*=.85;N['out']=N.get('out',5)*.88
if 'low' in M: M['line']=[(x*M.get('broad',.99),y) for x,y in M['line']];M['low']=[(x*M.get('broad',.99),y) for x,y in M['low']]
else: ends=(M['line'][0][1]+M['line'][-1][1])/2;M['line']=[(x*.95,ends-.6+(y-ends)*.86) for x,y in M['line']]
chin=F['wide'][0][0]
if 'low' in M:
    # Open mouths: a deeper opening and a thinner row of teeth.
    y_=(M['low'][0][1]+M['low'][-1][1])/2;d_=y_-min(q[1] for q in M['low']);M['low']=[(x,y_+(y-y_)*M.get('open',1.07)) for x,y in M['low']];M['lipy']-=d_*.06;M['teeth']=M.get('teeth',9)*.80
    if 'tongue' in M: M['tongue']-=d_*.07
# 'full' fills out the cheeks beside the mouth, where round faces keep their width.
F['wide']=[(y,w*(1+(F.get('jowl',.09)-.25)*.35*math.exp(-((y-chin*.62)/9.5)**2)+P.get('full',0)*math.exp(-((y-chin*.64)/10.5)**2))) for y,w in F['wide']];f=body(F['wide'],F['front'],F['back'],F.get('square',2.3));front=step(Z,2,12)
def surface(x,y,g=None):
    """Depth of the front surface at a point."""
    g=f if g is None else g;i=int(round((x-lo[0])/H));j=int(round((y-lo[1])/H));col=g[i,j];k=np.nonzero(col<0)[0];return ax[2][k[-1]] if len(k) else 0.
for c,r,k in F.get('add',[]):
    for s in SIDE if c[0] else (1,): f=U(f,ell((s*c[0],c[1],surface(s*c[0],c[1])+c[2]-1.1),r),k)
E=P['eye'];E['inner']+=-.9 if E.get('wide') else .2;E['top']*=1.06*P.get('lid',1);E['low']*=1.06;E['iris']=E.get('iris',5)*1.02;E['outer']+=1.2 if E.get('wide') else .1;E['lash']=E.get('lash',.9)*.88;W=P['brow'];W['size']=[q*P.get('browk',1.16)*.87 for q in W['size']];W['line']=[(x,y+(sum(q[1] for q in W['line'])/len(W['line'])-y)*.18) for x,y in W['line']];R=P['ear'];R['size']=tuple(q*.95 for q in R['size']);R['at']=(R['at'][0]-1.0,R['at'][1]+1.4,R['at'][2]);E['iris']=E['full'] if E.get('full') else min(E['iris']*1.02,(E['top']+E['low'])*.440)*(.94 if E.get('wide') else .96);E['flick']=E.get('flick',0)*.55;E['irisy']=E.get('irisy',(E['top']-E['low'])*.40+E['top']*.07);EX,EY=E['at'];a,b,t,l=E['inner'],E['outer'],E['top'],E['low'];it,ot=E.get('corner',(-.5,-.5))
up={s:curve(flip([(a,EY+it),(a+(b-a)*.22,EY+t*.72),(a+(b-a)*.5,EY+t),(a+(b-a)*.8,EY+t*.62),(b,EY+ot)],s)) for s in SIDE}
dn={s:curve(flip([(a,EY+it),(a+(b-a)*.25,EY-l*.80),(a+(b-a)*.55,EY-l),(a+(b-a)*.82,EY-l*.66),(b,EY+ot)],s)) for s in SIDE}
mid=(a+b)/2;half=(b-a)/2;ry=max(t,l)+1.6;E0=surface(mid,EY)-half*.62
for s in SIDE:
    f=f+E.get('socket',1.2)*np.exp(-(((X2-s*mid)/(half+3))**2+((Y2-EY-1)/(ry+1))**2))[:,:,None]*front
    f=U(f,ell((s*mid,EY,E0),(half+2.0,ry+.9,half+1.4)),3.5)
N=P['nose'];nx,ny,nz=N['tip'];z0=surface(0,ny);lift=N.get('out',5)*1.10+.5
f=stroke(f,[(0,EY+N.get('from',4),surface(0,EY+4)-3),(0,(EY+ny)/2+1,surface(0,(EY+ny)/2)-1.0+lift*N.get('ridge',.15)),(0,ny+2,z0+lift-ny*0-nz*.72)],[N.get('bridge',3.0),N.get('bridge',3.0)*1.12,nx*.72],6,16)
f=U(f,ell((0,ny,z0+lift-nz),(nx,N['high'],nz)),N.get('soft',3.0)*.62)
for s in SIDE:
    if N.get('wing'): f=U(f,ell((s*(nx*.98),ny-1.2,z0+lift-nz*1.25),(N['wing'],N['wing']*.98,N['wing']*1.35)),1.1)
    if N.get('wing'): f=S(f,ell((s*nx*.50,ny-N['high']*1.16,z0+lift-nz*1.0),(nx*.18,1.0,2.2)),1.1)
def carve(g,L,depth,wide): return g+depth*np.exp(-(dist(L,X2,Y2)/wide)**2)[:,:,None]*front
folds=[(curve(flip(L,s)),d,w,p) for L,d,w,p in P.get('folds',[]) for s in SIDE]
for L,d,w,_ in folds: f=carve(f,L,d,w)
lines=[(curve(L),d,w,p) for L,d,w,p in P.get('lines',[])]
for L,d,w,_ in lines: f=carve(f,L,d,w)
M=P['mouth'];mouth=curve(M['line'])
if 'low' in M: # a round, open mouth and not a wedge
    (xa,ya),(xb,yb)=M['low'][0],M['low'][-1];ym=min(q[1] for q in M['low']);q_=np.sin(np.linspace(-math.pi/2,math.pi/2,40));gape=np.stack([(xa+xb)/2+(xb-xa)/2*q_,(ya+yb)/2+(yb-ya)/2*q_-((ya+yb)/2-ym)*np.sqrt(np.maximum(1-np.abs(q_)**2.3,0))],1)
else: gape=None
f=f-M.get('lip',1.2)*.55*np.exp(-((X2/(M.get('lipwide',9)))**2+((Y2-M['lipy'])/2.1)**2))[:,:,None]*front
if gape is None: f=carve(f,mouth,M.get('depth',1.3)*.78,.95)
else:
    yt=np.interp(X2,mouth[:,0],mouth[:,1]);yl=np.interp(X2,gape[:,0],gape[:,1]);x0,x1=mouth[0,0],mouth[-1,0]
    gap=np.maximum(np.maximum(Y2-yt,yl-Y2),np.maximum(x0-X2,X2-x1));f=f+1.3*step(-gap,-.5,.7)[:,:,None]*front
# Eye openings
def eyegap(s,x,y):
    u,d=up[s],dn[s];xs=x*s;i=(xs>a)&(xs<b)&(y<np.interp(xs,s*u[:,0],u[:,1]))&(y>np.interp(xs,s*d[:,0],d[:,1]))
    return np.minimum(dist(u,x,y),dist(d,x,y))*np.where(i,-1,1)
shut={s:curve(flip(E['shut'],s)) for s in SIDE} if 'shut' in E else None
if shut:
    for s in SIDE: f=carve(f,shut[s],.9,1.0)
else:
  for s in SIDE: f=S(f,np.maximum(eyegap(s,X2,Y2)[:,:,None],E0-2-Z),.5)
# Ears
R=P['ear']
for s in SIDE:
    (ex,ey,ez),(rx,ry_,rz)=R['at'],R['size'];e=ell((s*ex,ey,ez),(rx,ry_,rz),s*R.get('tilt',9));e=S(e,ell((s*(ex+rx*.22),ey+ry_*.08,ez+rz*1.12),(rx*.55,ry_*.64,rz*.86),s*R.get('tilt',9)),1.5)
    e=U(e,ell((s*(ex-rx*.36),ey-1.5,ez+rz*.8),(1.9,ry_*.32,2.4),s*9),1.8);f=U(f,e,2.2)
nk=P['neck'];f=U(f,(np.maximum(np.hypot(X,(Z-nk[1]))-nk[0],Y-F['wide'][0][0]-14)).astype(np.float32),3)
skin=f

# ---- Hair
Q=P.get('hair');h=None
if Q:
    h=body(Q['wide'],Q['front'],Q['back'],Q.get('square',2.3));h0=h.copy();line=curve(Q['line'],90);sd=closed(line);h=S(h,np.maximum(sd[:,:,None],Q.get('face',2)-Z),Q.get('edge',2.5))
    for c,r in Q.get('under',[]): h=S(h,ell(c,r),2)
    fade=.15+.85*np.maximum(step(sd,0,5)[:,:,None],1-step(Z,-6,4))
    flow=Q.get('flow',(.8,-.62,.0));u=Y*flow[0]+Z*flow[1]+np.abs(X)*flow[2];h=h+fade*Q.get('cut',.8)*.4*(.5-groove(u,3))
    if 'nape' in Q: h=S(h,ell((0,Q['nape']-22,-14),(70,22,70)),2.5)
    for pts,radii in Q.get('locks',[]): h=stroke(h,pts,radii,Q.get('blend',1.0),flat=Q.get('flat',1.0))
    for pts,wide_,*o in Q.get('sheets',[]):
        thick_,lift_=(list(o)+[2.4,.6][len(o):]);h=ribbon(h,[q if len(q)==3 else (q[0],q[1],surface(q[0],q[1],h0)+lift_) for q in pts],wide_,thick_,Q.get('merge',.7))
    if Q.get('ears'):
        # Hair is tucked behind the ears.
        for s in SIDE: ax_,ay_,az_=R['at'];h=S(h,np.maximum((np.hypot((X-s*(ax_+1))/(R['size'][0]*1.12),(Y-ay_)/(R['size'][1]*1.08))-1)*R['size'][0],np.maximum(az_-4-Z,Q['ears']-np.abs(X))),1.6)
    for pts,radii in Q.get('gaps',[]): h=stroke(h,pts,radii,.8,cut=True)
# ---- The front of the hair follows the design sheet: its outline, its hairline, and grooves where locks part
def blurred(q,s):
    r=int(3*s+1);k=np.exp(-(np.arange(-r,r+1)/s)**2/2);k/=k.sum();q=np.pad(q,r,'edge')
    for axis in (0,1): q=np.apply_along_axis(lambda v:np.convolve(v,k,'valid'),axis,q)
    return q
def spread(q,m,scales=(3,7,16,40)):
    """Fills in a map outside a mask, from the nearest detail outwards."""
    out=np.where(m,q,0.);left=1-m.astype(float)
    done=np.zeros_like(out)
    for s in scales:
        b=blurred(m.astype(float),s);k=np.clip(b*3,0,1)*left;done+=k*blurred(np.where(m,q,0.),s)/np.maximum(b,1e-6);left=left*(1-np.clip(b*3,0,1))
    return out+done
def signed(m):
    """Distance to the edge of a mask on the front grid, negative inside."""
    ys=[]
    for axis in (0,1):
        d=np.diff(m.astype(int),axis=axis);i,j=np.nonzero(d);ys.append(np.stack([i+(.5 if axis==0 else 0),j+(.5 if axis==1 else 0)],1))
    e=np.vstack(ys).astype(np.float32);g=np.stack(np.meshgrid(np.arange(m.shape[0]),np.arange(m.shape[1]),indexing='ij'),-1).reshape(-1,2).astype(np.float32);out=np.empty(len(g),np.float32)
    for k in range(0,len(g),1500): q=g[k:k+1500];out[k:k+1500]=np.sqrt(((q[:,None]-e[None])**2).sum(2).min(1))
    return blurred(out.reshape(m.shape)*np.where(m,-1,1),1.0)*H
def largest(m,seed=None,share=.04):
    """The part of a mask reached from a seed, or its biggest part."""
    kept=[];left=m.copy()
    while left.any():
        if seed is None: p=np.argwhere(left)[0];s=np.zeros_like(m);s[tuple(p)]=True
        else: s=seed&m
        while True:
            n=s.copy();n[1:]|=s[:-1];n[:-1]|=s[1:];n[:,1:]|=s[:,:-1];n[:,:-1]|=s[:,1:];n&=m
            if (n==s).all(): break
            s=n
        if seed is not None: return s
        kept.append(s);left&=~s
    big=max(q.sum() for q in kept);return np.any([q for q in kept if q.sum()>big*share],0)
def follow():
    global h
    O=P['outline'];file,cx,cy=P['sheet'];im=bpy.data.images.load(os.path.join(HERE,'..','..','output','nhan-vat-moi',file));w_,h_=im.size;pic=np.array(im.pixels[:],np.float32).reshape(h_,w_,-1)[::-1,:,:3]
    u=np.clip(X2+cx,0,w_-1.01);v=np.clip(cy-Y2,0,h_-1.01);i,j=v.astype(int),u.astype(int);fv,fu=(v-i)[...,None],(u-j)[...,None];pix=(pic[i,j]*(1-fu)+pic[i,j+1]*fu)*(1-fv)+(pic[i+1,j]*(1-fu)+pic[i+1,j+1]*fu)*fv
    code=lambda c:np.array([(c>>16)&255,(c>>8)&255,c&255])/255
    paper=np.median(pix[:,-6:].reshape(-1,3),0);tones=[code(c) for c in O.get('tones',(P['colors']['hair'],P['colors']['shade'],P['colors']['shine']))]
    near=np.min([np.linalg.norm(pix-c,axis=2) for c in tones],0);others=[code(P['colors']['skin']),code(P['colors']['skin'])*.8,paper]+[code(c) for c in O.get('not',())]
    far=np.min([np.linalg.norm(pix-c,axis=2) for c in others],0);hairy=(near<far)&(Y2>O.get('floor',-46))
    for s in SIDE: hairy&=~((np.hypot((X2-s*E['at'][0])/(half+4),(Y2-EY)/(ry+4))<1)|(dist(np.array([(s*x,y) for x,y in W['line']],float),X2,Y2)<max(W['size'])+.9)) if O.get('eyes',True) else True
    hairy=largest(blurred(hairy.astype(float),O.get('close',.8))>O.get('share',.5));border=np.zeros_like(hairy);border[0]=border[-1]=True;border[:,-1]=True
    empty=largest((np.linalg.norm(pix-paper,axis=2)<O.get('paper',.13))&~hairy,border)
    dh=signed(hairy);de=signed(empty)
    solid=np.minimum(h,f);seen=(h<0).any(2);top=ax[2][shape[2]-1-np.argmax((solid<0)[:,:,::-1],2)].astype(float);front_=np.where(seen|(f<0).any(2),top,0)
    base_=blurred(spread(front_,seen&hairy),O.get('smooth',4)/H);lum=pix@np.array([.3,.5,.2]);lum=np.where(hairy,lum,0);n_=lambda s:blurred(lum,s/H)/np.maximum(blurred(hairy.astype(float),s/H),1e-3)
    detail=np.clip((n_(.6)-n_(O.get('lockwide',4.5)))/max(lum[hairy].mean(),.08),-.6,.6);detail=detail*(.6 if INK>1 else 1.);R_=O.get('round',7.);inner=np.clip(-dh,0,R_);drop=R_-np.sqrt(np.maximum(R_**2-(R_-inner)**2,0))
    zf=base_+O.get('lift',1.2)+O.get('relief',5.)*detail-drop;zf=blurred(zf,O.get('polish',1.0));gx,gy=np.gradient(zf,H);steep=np.sqrt(1+np.minimum(gx**2+gy**2,9.));T_=O.get('thick',9.)
    layer=np.maximum(np.maximum((Z-zf[:,:,None])/steep[:,:,None],(zf-T_)[:,:,None]-Z),dh[:,:,None])
    h=np.maximum(h,np.where(dh<0,-1e3,np.minimum(dh,1e3))[:,:,None]*0+np.minimum(dh[:,:,None],Z-O.get('behind',-4))) # nothing hangs over the face
    if O.get('keep'): zf=base_-2.0-drop;layer=np.maximum(np.maximum(Z-zf[:,:,None],(zf-T_)[:,:,None]-Z),dh[:,:,None])
    else: h=np.where((dh<0)[:,:,None],np.maximum(h,(Z-zf[:,:,None])/steep[:,:,None]),h)
    h=S(U(h,layer,1.2) if O.get('keep') else np.minimum(h,layer),de[:,:,None],O.get('rim',1.6)).astype(np.float32)
    print('outline',name,int(hairy.sum()),int(empty.sum()),flush=True)
follows=h is not None and P.get('outline')
if follows and not P['outline'].get('after'): follow()
# ---- Brows lie on the face
brow=np.full(shape,20.,np.float32)
W=P['brow']
for s in SIDE: brow=stroke(brow,[(s*x,y,surface(s*x,y,skin)+.25) for x,y in W['line']],W['size'],1.0,20,flat=.75)
if W.get('hairy'): brow=brow+.25-.5*groove(np.abs(X)*.9+Y*1.1,2,1.3)
extra={}
for key,item in P.get('extra',{}).items():
    g=np.full(shape,20.,np.float32)
    for pts,radii in item['strokes']: g=stroke(g,pts,radii,item.get('blend',.8),flat=item.get('flat',1))
    extra[key]=(g,item)

if 'make' in P:
    for key,g,paint,opt in P['make'](globals()): extra[key]=(np.asarray(g,np.float32),dict(opt,paint=paint))
if follows and P['outline'].get('after'): follow()
# ---- Colours
C=P['colors'];base={'skin':srgb(C['skin']),'hair':srgb(C.get('hair',0xffffff))}
# The heads are measured in pixels of the design sheet, so its light and dark can be laid straight onto them.
PRINT=P.get('print',0)
def sheet_tone(key):
    """Light and dark of one material on the design sheet, relative to its middle tone, spread past its edges."""
    PRINT=INK if key=='hair' else P.get('print',0)
    file,cx,cy=P['sheet'];im=bpy.data.images.load(os.path.join(HERE,'..','..','output','nhan-vat-moi',file));w,h_=im.size;a=np.array(im.pixels[:],np.float32).reshape(h_,w,-1)[::-1,:,:3]
    n=110;x0,y0=int(cx)-n,int(cy)-n;pad=np.pad(a,((n,n),(n,n),(0,0)),'edge')[y0+n:y0+3*n,x0+n:x0+3*n];lin=np.where(pad<.04045,pad/12.92,((pad+.055)/1.055)**2.4)
    yy,xx=np.mgrid[0:2*n,0:2*n];X_=xx+x0-cx;Y_=cy-(yy+y0);shape_=(h if key=='hair' else skin)
    # Seen from the front: where this material is the nearest one.
    def depth(g):
        d=np.where((g<0).any(2),ax[2][shape[2]-1-np.argmax((g<0)[:,:,::-1],2)],-999.);i=np.clip(((X_-lo[0])/H).round().astype(int),0,shape[0]-1);j=np.clip(((Y_-lo[1])/H).round().astype(int),0,shape[1]-1);out=d[i,j];out[(X_<lo[0])|(X_>lo[0]+H*(shape[0]-1))|(Y_<lo[1])|(Y_>lo[1]+H*(shape[1]-1))]=-999;return out
    mine=depth(shape_);others=[depth(np.broadcast_to(g,shape)) for g in ([skin] if key=='hair' else [h] if h is not None else [])+[brow]+[g for g,_ in extra.values() if g is not None]];on=(mine>-900)&np.all([mine>o for o in others],0)
    if key=='skin':
        for s in SIDE: on&=((X_-s*mid)/(half+3.4))**2+((Y_-EY-.6)/(ry+3.2))**2>1
        m_=np.vstack([mouth] if gape is None else [mouth,gape]);on&=~((X_>m_[:,0].min()-2)&(X_<m_[:,0].max()+2)&(Y_>m_[:,1].min()-1.6)&(Y_<m_[:,1].max()+1.6));on&=Y_>F['wide'][0][0]+1
    px=lin[on]
    if len(px)<60: return None
    middle=np.median(px,0);lum=lambda q:q@np.array([.3,.5,.2]);chroma=lambda q:q/(q.sum(-1,keepdims=True)+.03);off=np.linalg.norm(chroma(lin)-chroma(middle),axis=-1);on&=(off<((.30 if PRINT and not P.get('deeptone') else .13) if key=='hair' else .20 if PRINT else .10))&(lum(lin)<lum(middle)*((6. if PRINT and not P.get('deeptone') else 3.2) if key=='hair' else 1.8 if PRINT else 1.45)+(.05 if key=='hair' else 0))&(lum(lin)>lum(middle)*((.05 if P.get('deeptone') else .02) if PRINT and key=='hair' else .16 if key=='hair' else .60 if PRINT else .35))
    e_=on.copy()
    for sh,ax_ in ((1,0),(-1,0),(1,1),(-1,1)): e_&=np.roll(on,sh,ax_)
    on=e_ if e_.sum()>60 else on
    if on.sum()<60: return None
    middle=lin[on].mean(0);ratio=lin/middle
    if key=='hair': ratio=np.clip(lum(lin)/lum(middle),.12 if PRINT else .35,2.2 if PRINT else 2.0)[:,:,None]**((max(float(PRINT),1.) if P.get('deeptone') else 1.0) if PRINT else .8)*np.ones(3)
    def blur(q,s):
        r=int(3*s+1);k=np.exp(-(np.arange(-r,r+1)/s)**2/2);k/=k.sum()
        for axis in (0,1): q=np.apply_along_axis(lambda v:np.convolve(v,k,'same'),axis,q)
        return q
    m=on.astype(float);out=np.ones_like(ratio);left=np.ones_like(m)
    for s in ((2.2,5.,9.) if key=='skin' and PRINT else (.45,1.5,4.)):
        b=blur(m,s);k=np.clip(b*2.2,0,1)*left;v=np.stack([blur(ratio[:,:,c]*m,s) for c in range(3)],2)/np.maximum(b,1e-6)[:,:,None];out+=k[:,:,None]*(v-1);left=left*(1-np.clip(b*2.2,0,1))
    # The game lights the head itself, so half of the broad light from one side is taken out.
    b=blur(m,13.);wide_=lum(np.stack([blur(ratio[:,:,c]*m,13.) for c in range(3)],2))/np.maximum(b,1e-3);wide_=np.where(b>.02,wide_,1);out/=np.clip(wide_,.4,2.2)[:,:,None]**(((.25 if P.get('deeptone') else .10) if key=='hair' else .2) if PRINT else .55 if key=='hair' else .45)
    print('sheet',key,int(on.sum()),flush=True);return out,X_[0,0],Y_[0,0]
tones_={}
def from_sheet(key,p,c,weight):
    if key not in tones_: tones_[key]=sheet_tone(key) if P.get('sheet') and P.get('project',True) else None
    if tones_[key] is None: return c
    t,xa,ya=tones_[key];u=np.clip(p[:,0]-xa,0,t.shape[1]-1.01);v=np.clip(ya-p[:,1],0,t.shape[0]-1.01);i,j=v.astype(int),u.astype(int);fv,fu=(v-i)[:,None],(u-j)[:,None]
    q=(t[i,j]*(1-fu)+t[i,j+1]*fu)*(1-fv)+(t[i+1,j]*(1-fu)+t[i+1,j+1]*fu)*fv;w=weight[:,None];return c*(1-w)+np.tile(base[key],(len(p),1))*q*w
def paint_skin(p):
    x,y,z=p.T;g=lambda cx,cy,rx,ry:np.exp(-((np.abs(x)-cx)/rx)**2-((y-cy)/ry)**2);on=step(z,2,12)
    c=np.tile(base['skin'],(len(p),1));warm=srgb(C.get('warm',0xdc7452));deep=srgb(C.get('deep',0xa8522f));k=C.get('blush',.45)+.10
    c=mix(c,warm,k*g(EX+4,ny-1,8,7)*on);c=mix(c,warm,(k+.20)*g(0,ny-1,nx*1.3,N['high']*1.1)*step(z,z0-4,z0+3));c=mix(c,warm,.42*g(mid,EY+1.5,half+3.5,ry+1.5)*on)
    c=mix(c,warm,.42*step(np.abs(x),R['at'][0]-4,R['at'][0])*step(-y,-14,-4));c=mix(c,deep,.52*g(0,ny-N['high'],nx,1.9)*step(z,z0-6,z0))
    for L,_,w,q in folds+lines: c=mix(c,deep,q*np.exp(-(dist(L,x,y)/(w*.9))**2)*on)
    if 'stubble' in P: c=P['stubble'](c,x,y,on,mix,srgb,step,dist,curve)
    for s in SIDE if not shut else ():
        c=mix(c,deep,.35*np.exp(-(dist(dn[s],x,y)/.6)**2)*on)
        fold=curve(flip([(a+.6,EY+t*.72+1.6),(mid-.6,EY+t+2.0),(b+.6,EY+t*.45+1.4)],s));c=mix(c,deep,.38*np.exp(-(dist(fold,x,y)/.6)**2)*on)
    c=mix(c,srgb(C.get('lips',0xd77f63)),M.get('tint',.32)*g(0,M['lipy'],M.get('lipwide',9),2)*on);c=mix(c,deep,.30*g(0,M['lipy']-3.4,7,1.3)*on)
    c=mix(c,deep,(.45 if N.get('wing') else .22)*g(nx*.5,ny-N['high']*1.05,nx*.26,1.0)*step(z,z0-4,z0))
    # The ball of the nose stands out by the shade along its sides and below it.
    ball=np.hypot((x-nx*.0)/(nx*(1.22 if N.get('wing') else 1.0)),(y-ny)/N['high']);c=mix(c,deep,.34*np.exp(-((ball-1.10)/.20)**2)*step(-(y-ny)/N['high'],-.75,.45)*step(z,z0-6,z0-1))
    if PRINT: c=from_sheet('skin',p,c,PRINT*.60*step(z,-2,9))
    elif 'stubble' not in P: c=from_sheet('skin',p,c,P.get('cast',.25)*step(z,0,10)) if P.get('cast',.25) else c
    if P.get('brimcast'): c=c*(1-P['brimcast']*(step(y,4,21)*step(z,2,14))[:,None]*np.array([.50,.57,.58])) # shade of the brim on the forehead
    # The skin is a little warmer round the edge of a plaster.
    for cx,cy,w,h,deg,_ in (P['plasters'] if P.get('plasterglow') else []):
        a_=math.radians(deg);u=(x-cx)*math.cos(a_)+(y-cy)*math.sin(a_);q=(y-cy)*math.cos(a_)-(x-cx)*math.sin(a_);c=mix(c,warm,P['plasterglow']*np.exp(-(np.maximum(np.hypot(np.maximum(np.abs(u)-w,0),np.maximum(np.abs(q)-h,0)),0)/1.3)**2)*on)
    dark=srgb(C.get('mouth',0x6a2c1e))
    if gape is None: c=mix(c,deep,M.get('halo',.40)*np.exp(-(dist(mouth,x,y)/1.7)**2)*on);c=mix(c,dark*.6+deep*.4,.80*np.exp(-(dist(mouth,x,y)/(M.get('thin',.8)*.80))**2)*on)
    else:
        yt=np.interp(x,mouth[:,0],mouth[:,1]);yl=np.interp(x,gape[:,0],gape[:,1]);gap=np.maximum(np.maximum(y-yt,yl-y),np.maximum(mouth[0,0]-x,x-mouth[-1,0]))
        i=step(-gap,-.3,.3)*on;c=mix(c,dark,i)
        c=mix(c,deep,M.get('rim',.55)*np.exp(-(np.minimum(dist(mouth,x,y),dist(gape,x,y))/.75)**2)*on)
    ex,ey,ez=R['at'];c=mix(c,deep,.55*np.exp(-((np.abs(x)-ex-1.2)/(R['size'][0]*.42))**2-((y-ey-.8)/(R['size'][1]*.5))**2)*step(np.abs(x),ex-3.5,ex-1))
    if P.get('neckshade'): c=c*(1-P['neckshade']*step(-y,-chin+.5,-chin+5)[:,None]*np.array([.85,1.,1.05]))
    c=mix(c,deep,P.get('chinshade',1)*.26*step(-y,-chin-2,-chin+5)+.12*step(-y,-chin-9,-chin)*(1-step(z,-2,16)))
    # Scalp under hair that swings: hair-coloured, so no bare skin shows when it lifts.
    if 'scalp' in P: c=mix(c,srgb(C['shade']),step(P['scalp'](*p.T),0,1.5))
    return c
def paint_hair(p):
    x,y,z=p.T;c=np.tile(base['hair'],(len(p),1));fl=Q.get('shine',Q.get('flow',(.8,-.62,0)));u=y*fl[0]+z*fl[1]+x*fl[2];k=groove(u,3,1.1)
    c=mix(c,srgb(C['shine']),.09*Q.get('stripes',1)*step(k,.55,.85)*step(y,4,34));c=mix(c,srgb(C['shade']),.16*Q.get('stripes',1)*(1-step(k,.15,.5)));c=mix(c,srgb(C['shade']),.6*step(-y,-14,8));return from_sheet('hair',p,c,(1.0 if INK else P['outline'].get('lay',.85) if follows else P.get('hairlay',.90)*.6)*step(z,-14,2)*(1-step(np.abs(x),P.get('inkside',900),P.get('inkside',900)+5)))
def paint_eye(p):
    x,y,z=p.T;c=np.tile(srgb(0xf6ece0),(len(p),1));top=np.where(x>0,np.interp(x,up[1][:,0],up[1][:,1]),np.interp(-x,-up[-1][:,0],up[-1][:,1]));return mix(c,c*np.array([.50,.43,.40]),1-step(top-y,.2,3.2))
def strands(p):
    """Position across and along the lock that each point of the hair lies on; the shader draws strands from it."""
    fl=Q.get('shine',Q.get('flow',(.8,-.62,0)));u=p[:,1]*fl[0]+p[:,2]*fl[1]+np.abs(p[:,0])*fl[2];v=p[:,1]*.5;u=np.hypot(p[:,0]-Q['arc'],p[:,1])-.7*p[:,2] if 'arc' in Q else u;best=np.full(len(p),.9)
    for c,w in trail:
        # Strands run side by side from root to tip and close up where the lock narrows.
        r=float(w.max())
        if r<.8 or len(c)<3: continue
        near=np.nonzero(((p>c.min(0)-r-1.5)&(p<c.max(0)+r+1.5)).all(1))[0]
        if not len(near): continue
        q=p[near];d=np.gradient(c,axis=0);d/=np.linalg.norm(d,axis=1)[:,None]+1e-9
        a=c[:-1];ab=c[1:]-a;L2=(ab**2).sum(1)+1e-9;rel=q[:,None]-a[None];s_=np.clip((rel*ab[None]).sum(2)/L2,0,1);i=np.argmin(((rel-s_[...,None]*ab[None])**2).sum(2),1);k=np.arange(len(q));s_=s_[k,i][:,None]
        at=c[i]+(c[i+1]-c[i])*s_;dd=d[i]+(d[i+1]-d[i])*s_;dd/=np.linalg.norm(dd,axis=1)[:,None]+1e-9;wi=np.maximum(w[i]+(w[i+1]-w[i])*s_[:,0],.5)
        o=np.stack([at[:,0]/1500,(at[:,1]-10)/1900,(at[:,2]+4)/1300],1);o-=dd*(o*dd).sum(1)[:,None];o/=np.linalg.norm(o,axis=1)[:,None]+1e-9;e=np.cross(dd,o);side=q-at;across=(side*e).sum(1);far=np.maximum(np.abs(across)/wi,np.linalg.norm(side,axis=1)/r)
        ok=(far<np.maximum(best[near],0)+.25)&(far<1.25);m=near[ok];u[m]=(across/wi*r)[ok]+hash((round(float(c[0,0]),1),round(float(c[-1,1]),1)))%50;v[m]=(i+s_[:,0])[ok]*1.5;best[m]=far[ok]
    return np.stack([u*.85,v*.08],1)

# ---- Meshes
bpy.ops.wm.read_factory_settings(use_empty=True)
def finish(o,c,rough,mat,turn=True):
    me=o.data;at=me.color_attributes.new('Col','FLOAT_COLOR','POINT');at.data.foreach_set('color',np.hstack([c,np.ones((len(c),1))]).ravel().astype(np.float32))
    if turn: bm=bmesh.new();bm.from_mesh(me);bmesh.ops.recalc_face_normals(bm,faces=bm.faces);bm.to_mesh(me);bm.free()
    for q in me.polygons: q.use_smooth=True
    ma=bpy.data.materials.get(mat)
    if not ma:
        ma=bpy.data.materials.new(mat);ma.use_nodes=True;n=ma.node_tree.nodes;bs=next(k for k in n if k.type=='BSDF_PRINCIPLED');v=n.new('ShaderNodeVertexColor');v.layer_name='Col';ma.node_tree.links.new(v.outputs[0],bs.inputs['Base Color']);bs.inputs['Roughness'].default_value=rough
        if mat=='skin': bs.inputs['Subsurface Weight'].default_value=.12;bs.inputs['Subsurface Radius'].default_value=(1.6,.6,.3)
    me.materials.append(ma)
def mesh(label,g,paint,rough):
    grid=vdb.FloatGrid(4.0);grid.copyFromArray(np.ascontiguousarray(g,np.float32));pts,_,quads=grid.convertToPolygons(isovalue=0,adaptivity=0)
    if label=='hair' and P.get('tidy'):
        # Crumbs cut loose from the locks are dropped.
        root=list(range(len(pts)))
        def find(i):
            while root[i]!=i: root[i]=root[root[i]];i=root[i]
            return i
        for q in quads.tolist():
            a_=find(q[0])
            for k in q[1:]: root[find(k)]=a_
        own=np.array([find(i) for i in range(len(pts))]);size=np.bincount(own,minlength=len(pts));quads=quads[size[own[quads[:,0]]]>P['tidy']]
        used,new=np.unique(quads,return_inverse=True);pts=pts[used];quads=new.reshape(-1,4)
    p=pts*H+lo
    me=bpy.data.meshes.new(label);me.from_pydata([(u,-w,v) for u,v,w in p.tolist()],[],quads[:,::-1].tolist());me.update();o=bpy.data.objects.new(label,me);bpy.context.collection.objects.link(o)
    finish(o,paint(p),rough,label);print(label,len(quads),flush=True)
def tuple_soft(a,b):
    # Hair of the brows lets a little skin through.
    return sum(int(((a>>s)&255)*.84+((b>>s)&255)*.16)<<s for s in (16,8,0))
flat=lambda c:(lambda p:np.tile(srgb(c),(len(p),1)))
mesh('skin',skin,paint_skin,.62)
if h is not None: mesh('hair',h,paint_hair,.5)
mesh('brows',brow,flat(tuple_soft(C['brow'],C['skin'])),.6)
for item in extra.values(): item[1].setdefault('paint',None) or item[1].update(paint=item[1]['paint'] or flat(item[1]['color']))
for key,(g,item) in extra.items(): mesh(key,g,item['paint'],item.get('rough',.7))
# Teeth, tongue, plasters and hat bands are thin patches cut from the fine mesh, so their edges stay sharp.
def printed(source,key,g,tone,lift=.18,tris=(700,160)):
    me=bpy.data.objects[source].data;v=np.array([q.co for q in me.vertices]);n=np.array([q.normal for q in me.vertices]);t=[]
    for q in me.polygons: k=q.vertices;t.append((k[0],k[1],k[2]));len(k)>3 and t.append((k[0],k[2],k[3]))
    v,n,t=patch(v,n,np.array(t),np.asarray(g(v[:,0],v[:,2],-v[:,1]),float));new=bpy.data.meshes.new(key);new.from_pydata((v+n*lift).tolist(),[],t.tolist());new.update();o=bpy.data.objects.new(key,new);bpy.context.collection.objects.link(o);tone=tone if callable(tone) else flat(tone);finish(o,tone(v),.6,key,False);extra[key]=(None,{'paint':tone,'tris':tris})
if gape is not None:
    inside=lambda x,y,z:np.where(z>4,-np.maximum(np.maximum(y-np.interp(x,mouth[:,0],mouth[:,1]),np.interp(x,gape[:,0],gape[:,1])-y),np.maximum(mouth[0,0]-x,x-mouth[-1,0])),-9)
    drop=lambda x,y:np.interp(x,mouth[:,0],mouth[:,1])-y;gum=M.get('gum',1.7)
    printed('skin','teeth',lambda x,y,z:np.minimum.reduce([inside(x,y,z)-.35,drop(x,y)-.6,y-np.interp(x,gape[:,0],gape[:,1])-gum-.2,(M.get('teeth',9)+.2)*np.sqrt(np.maximum(1-(x/M.get('teethw',1e3))**2,0))-drop(x,y)]),C.get('teeth',0xe4d3bd))
    if 'tongue' in M: printed('skin','tongue',lambda x,y,z:np.minimum(inside(x,y,z)-.45,M['tongue']-.0144*(x-(mouth[0,0]+mouth[-1,0])/2)**2-y),C.get('tongue',0xd8705c),.12)
ink=C.get('lash',0x4a3024)
for n_,s in enumerate(SIDE):
    if shut: printed('skin',f'lash{n_}',lambda x,y,z,s=s:np.where(z>4,E.get('lash',.9)*.95-dist(shut[s],x,y),-9),ink,.16,(260,80));continue
    def lashes(x,y,z,s=s):
        g=np.interp(x*s,[a,a+(b-a)*.35,b],[E.get('lash',.9)*.35,E.get('lash',.9)*.72,E.get('lash',.9)*.85])-dist(up[s],x,y)
        if E.get('flick'): g=np.maximum(g,.42-dist(curve(flip([(b-.4,EY+ot+.2),(b+E['flick']*.7,EY+ot-E.get('drop',1.2)*.3+.5)],s),12),x,y))
        return np.where(z>4,g,-9)
    printed('skin',f'lash{n_}',lashes,ink,.16,(300,90))
def strip(cx,cy,w,h,deg,k=1.):
    a=math.radians(deg)
    def g(x,y,z):
        u=(x-cx)*math.cos(a)+(y-cy)*math.sin(a);v=-(x-cx)*math.sin(a)+(y-cy)*math.cos(a);return np.where(z>2,h*.6-np.hypot(np.maximum(np.abs(u)-w+h*.6,0),np.maximum(np.abs(v)-h*.4,0)) if k==1 else np.minimum(w*.30-np.abs(u),h*.62-np.abs(v)),-9)
    return g
for i,(cx,cy,w,h,deg,tone) in enumerate(P.get('plasters',[])): printed('skin',f'plaster{i}',strip(cx,cy,w,h,deg),tone,.45);printed('skin',f'gauze{i}',strip(cx,cy,w,h,deg,2),C.get('gauze',0xc98d62),.6,(160,40))
for key,(_,item) in list(extra.items()):
    for i,(g,tone,tris) in enumerate(item.get('prints',[])): printed(key,f'{key}_{i}',g,tone,.25,tris)
for s in SIDE if not shut else ():
    bpy.ops.mesh.primitive_uv_sphere_add(segments=140,ring_count=100);o=bpy.context.object;o.name='eye';q=np.array([v.co for v in o.data.vertices])*[half+1.4,ry+.2,half+.7]+[s*mid,EY,E0]
    o.data.vertices.foreach_set('co',np.stack([q[:,0],-q[:,2],q[:,1]],1).ravel());finish(o,paint_eye(q),.2,'eyes');ir=E['iris'];cx_,cy_=s*EX,EY+E['irisy'];sx=E.get('glint',-1);round_=lambda r,dx=0,dy=0,c0=cx_,c1=cy_:(lambda x,y,z:np.where(z>E0,r-np.hypot(x-c0-dx,y-c1-dy),-9));k_=o.name
    oval=lambda r,c0=cx_,c1=cy_:(lambda x,y,z:np.where(z>E0,r-np.hypot((x-c0)*1.08,(y-c1)*.92),-9))
    def rings(v,c0=cx_,c1=cy_):
        d=np.hypot((v[:,0]-c0)*1.08,(v[:,1]-c1)*.92)/ir;i2=srgb(C.get('iris2',0x47281a));low=-(v[:,1]-c1)/ir;c=mix(np.tile(srgb(C.get('iris',0x2a160e))*.50+i2*.22,(len(v),1)),i2*1.30,step(low+.25*np.abs(v[:,0]-c0)/ir,-.15,.85)*(1-.45*step(d,.80,1.)));return c*(1-.22*step(d,.84,1.))[:,None]
    printed(k_,f'iris{s}',oval(ir),rings,.06,(1500,120));printed(k_,f'pupil{s}',oval(ir*.50,cx_,cy_+ir*.06),0x160d0a,.10,(160,60));printed(k_,f'glint{s}',round_(ir*E.get('glintr',.25),sx*ir*.30,ir*.40),0xfaf6f0,.16,(80,30));printed(k_,f'spark{s}',round_(ir*.10,-sx*ir*.38,-ir*.42),0x7c5a48,.16,(40,12))
out=os.path.join(HERE,'..','..','output','nan');os.makedirs(out,exist_ok=True)

if 'render' in args:
    from mathutils import Vector
    sc=bpy.context.scene
    def lamp(loc,power,size,col):
        l=bpy.data.lights.new('l','AREA');l.energy=power;l.size=size;l.color=col;o=bpy.data.objects.new('l',l);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    lamp((-120,-190,150),420000,90,(1,.96,.90));lamp((150,-120,40),90000,140,(1,.93,.88));lamp((60,160,140),160000,90,(1,1,1))
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;n=w.node_tree.nodes['Background'].inputs;n[0].default_value=(1,.93,.82,1);n[1].default_value=.42
    sc.render.engine='CYCLES';sc.cycles.samples=16;sc.cycles.use_denoising=True;sc.view_settings.view_transform='Standard';sc.render.film_transparent=True;sc.render.resolution_x=sc.render.resolution_y=500
    cam=bpy.data.cameras.new('c');cam.type='ORTHO';cam.ortho_scale=125;co=bpy.data.objects.new('c',cam);bpy.context.collection.objects.link(co);sc.camera=co
    for k,deg in enumerate((0,40,88)):
        r=math.radians(deg);co.location=(300*math.sin(r),-300*math.cos(r),0);co.rotation_euler=(math.pi/2,0,r);sc.render.filepath=os.path.join(out,f'{name}_{k}.png');bpy.ops.render.render(write_still=True)

if 'export' in args:
    # Two levels of detail; colours are stored relative to the tint the game applies.
    blob=[];index=[];offset=0
    want={'skin':(36000 if PRINT else 10000,3000),'hair':(56000 if INK else max(P.get('hairtris',17000),26000) if P.get('outline') else P.get('hairtris',17000),2400),'brows':(700,200),'eyes':(4000,700)}
    for level in (0,1):
        rows=[]
        for o in list(bpy.context.scene.objects):
            if o.type!='MESH': continue
            kind='eyes' if o.name.startswith('eye') else o.name;n=len(o.data.polygons)*(2 if kind!='eyes' else 1.98);m=o.modifiers.new('d','DECIMATE');m.ratio=min(1,(want.get(kind) or extra[kind][1].get('tris',(2400,500)))[level]/n)
            if kind=='hair' and level==0:
                # Colour lives in the vertices, so the front keeps more of them.
                g=o.vertex_groups.new(name='w');q=np.array([v.co for v in o.data.vertices]);k=q[:,1]<-2;g.add(np.nonzero(~k)[0].tolist(),1.0,'REPLACE');g.add(np.nonzero(k)[0].tolist(),.3,'REPLACE');m.vertex_group='w'
            if kind=='skin':
                g=o.vertex_groups.new(name='w');q=np.array([v.co for v in o.data.vertices]);k=(np.abs(q[:,0])<26)&(q[:,2]>-34)&(q[:,2]<11)&(q[:,1]<-10);g.add(np.nonzero(~k)[0].tolist(),1.0,'REPLACE');g.add(np.nonzero(k)[0].tolist(),.25,'REPLACE');m.vertex_group='w'
            bpy.context.view_layer.update();ev=o.evaluated_get(bpy.context.evaluated_depsgraph_get());me=ev.to_mesh();me.calc_loop_triangles()
            p=np.array([v.co for v in me.vertices]);v=np.array([v.normal for v in me.vertices]);t3=np.array([l.vertices for l in me.loop_triangles]);p=np.stack([p[:,0],p[:,2],-p[:,1]],1);v=np.stack([v[:,0],v[:,2],-v[:,1]],1);cen=p[t3].mean(1);ev.to_mesh_clear()
            keep=cen[:,2]>E0-1.5 if kind=='eyes' else cen[:,1]>F['wide'][0][0]-13 if kind=='skin' else np.ones(len(t3),bool);t3=t3[keep];used=np.unique(t3);new=np.full(len(p),-1);new[used]=np.arange(len(used));p,v,t3=p[used],v[used],new[t3]
            c=paint_skin(p) if kind=='skin' else paint_hair(p) if kind=='hair' else paint_eye(p) if kind=='eyes' else flat(C['brow'])(p) if kind=='brows' else extra[kind][1]['paint'](p)
            slot=('eye_r' if p[:,0].mean()<0 else 'eye_l') if kind=='eyes' else kind
            raw=np.round(p*256).astype('<i2').tobytes()+np.round(v*127).astype('i1').tobytes()+np.round(np.sqrt(np.clip(c,0,1))*255).astype('u1').tobytes();raw+=b'\0'*(len(raw)%2);raw+=t3.astype('<u2').tobytes()
            if kind=='hair': raw+=np.clip(np.round(strands(p)*200),-32767,32767).astype('<i2').tobytes()
            rows.append([slot,offset,len(p),len(t3)*3]+[1]*(kind=='hair'));blob.append(raw);offset+=len(raw);o.modifiers.clear();o.vertex_groups.clear()
        index.append(rows);print('level',level,'tris',sum(r[3] for r in rows)//3)
    data=base64.b64encode(b''.join(blob)).decode();dest=os.path.join(HERE,'..','..','client','src','assets','characters','heads',name+'.ts')
    open(dest,'w',encoding='utf8',newline='\n').write(f"// Written by tools/heads/sculpt.py. Do not edit by hand.\nexport const {name}={{tint:{{{','.join(f'{k}:[{chr(44).join(format(q,chr(46)+chr(53)+chr(102)) for q in v)}]' for k,v in base.items())}}} as Record<string,number[]>,levels:{json.dumps(index,separators=(',',':'))} as [string,number,number,number,number?][][],data:'{data}'}}\n")
    print('bytes',len(data))
