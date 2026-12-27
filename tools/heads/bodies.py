"""Sculpts the dressed body of one spectator, inside Blender.

  blender -b --factory-startup -P tools/heads/bodies.py -- dad [render]

Units are pixels of the reference sheet: x right, y up from the ground, z to the viewer. Measurements live in
wardrobe.py. A piece is (slot, tint, moving part, field, paint, triangles); tint is 'top', 'skin' or ''.
"""
import bpy,sys,math,os,json,base64,numpy as np,openvdb as vdb
from mathutils import Vector
HERE=os.path.dirname(os.path.abspath(__file__));OUT=os.path.join(HERE,'..','..');sys.path.insert(0,HERE)
from solids import *
from wardrobe import wardrobe
args=sys.argv[sys.argv.index('--')+1:];name=args[0];P=wardrobe.get(name,{'top':{'color':0xffffff},'skin':0xffffff,'feet':[]});SHOW='render' in args;SIDE=(-1,1)
step=lambda x,a,b:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1))
mix=lambda a,b,t:a+(b-a)*np.clip(t,0,1)[:,None]
def srgb(h): c=np.array([(h>>16)&255,(h>>8)&255,h&255])/255;return np.where(c<.04045,c/12.92,((c+.055)/1.055)**2.4)
plain=lambda c:(lambda p:np.tile(srgb(c),(len(p),1)))
pieces=[]
def piece(slot,tint,part,s,f,paint,tris,prints=()): pieces.append((slot,tint,part,s,np.array(np.broadcast_to(f,s.shape),np.float32,order='C'),paint if callable(paint) else plain(paint),tris,prints))

def trunk(s,t,depth=(.70,.62),power=2.35,grow=0):
    """Upright body from (height, half width) keys, with an oval section; the ends are left open."""
    y=s.ax[1];w=smooth(sorted(t),y)+grow;f=np.array([depth[0]]) if np.isscalar(depth[0]) else None
    fr=(smooth(sorted(depth[0]),y)+grow) if f is None else w*depth[0];bk=(smooth(sorted(depth[1]),y)+grow) if not np.isscalar(depth[1]) else w*depth[1]
    slope=np.sqrt(1+np.minimum(np.abs(np.gradient(w,y)),2.2)**2);W=w[None,:,None];F=np.where(s.Z>0,fr[None,:,None],bk[None,:,None]);k=(np.abs(s.X)/W)**power+(np.abs(s.Z)/F)**power
    return ((k**(1/power)-1)*np.minimum(W,F)/slope[None,:,None]).astype(np.float32)
def shell(f,grow,region,deep=1.4,round_=.8):
    """Cloth laid over a surface, inside a region, with a soft edge."""
    a=np.maximum(f-grow,-(f+deep));return S(a,-region,round_) if round_ else np.maximum(a,region)
def area(s,line):
    """Signed distance in the front plane to a closed outline."""
    x,y=np.meshgrid(s.ax[0],s.ax[1],indexing='ij');L=np.array(line,float);out=np.full(x.shape,1e9);inside=np.zeros(x.shape,bool)
    for a,b in zip(L,np.roll(L,-1,0)):
        d=b-a;t=np.clip(((x-a[0])*d[0]+(y-a[1])*d[1])/max(d.dot(d),1e-9),0,1);out=np.minimum(out,np.hypot(x-a[0]-t*d[0],y-a[1]-t*d[1]));inside^=((a[1]>y)!=(b[1]>y))&(x<(b[0]-a[0])*(y-a[1])/np.where(b[1]==a[1],1e-9,b[1]-a[1])+a[0])
    return (out*np.where(inside,-1,1)).astype(np.float32)[:,:,None]
def box(s,cx,cy,w,h,r=3): x=np.abs(s.X-cx)-w+r;y=np.abs(s.Y-cy)-h+r;return np.hypot(np.maximum(x,0),np.maximum(y,0))+np.minimum(np.maximum(x,y),0)-r
def pocket(s,f,cx,cy,w,h,raise_=.9,band=0,seam=True):
    """Patch pocket: raised cloth, a stitch line inside the edge, and an open top with a shadow."""
    b=box(s,cx,cy,w,h);b=np.where(s.Z>0,b,30);g=U(f,shell(f,raise_,b),.5)
    if seam: g=g+.55*np.exp(-((b+2.4)/.55)**2)
    g=g+1.0*np.exp(-((s.Y-cy-h-.9)/.8)**2)*(np.abs(s.X-cx)<w-1)*(s.Z>0)
    if band: g=g+.55*np.exp(-((s.Y-(cy+h-band))/.6)**2)*(b<0)
    return g
def hollow(s,f,hem,depth=9,wall=2.0): return S(f,np.maximum(f+wall,s.Y-hem-depth),1.0)
def sag(s,hem,drop,front): return hem+drop*(1-np.clip(s.Z/front,-1,1))
hashes=lambda a,b:np.modf(np.abs(np.sin(a*12.9898+b*78.233)*43758.5453))[0]

def trousers():
    q=P['legs'];s=Space((-56,q['hem']-6,-34),(56,q['waist']+3,36),.7);dep=q.get('deep',(.78,.72));out=None
    y=s.ax[1]
    for d in SIDE:
        o=smooth(sorted(q['outer']),y);i=smooth(sorted(q['inner']),y);c=((o+i)/2)[None,:,None]*d;w=((o-i)/2)[None,:,None];W=np.maximum(w,4.);zc=q.get('z',0)
        F=np.where(s.Z-zc>0,np.maximum(W*1.08,smooth(q['depth'],y)[None,:,None]),np.maximum(W*1.02,smooth(q['depth'],y)[None,:,None]*.94));k=(np.abs(s.X-c)/W)**2.3+(np.abs(s.Z-zc)/F)**2.3;f=(k**(1/2.3)-1)*np.minimum(W,F)
        fold=q.get('fold',.42);f=f+fold*np.exp(-((s.Y-q['hem']-13)/10)**2)*np.sin(s.Y*.55+s.X*.10*d+d)*.8
        if q.get('crease'): f=f-1.0*np.exp(-((s.X-c)/1.1)**2)*(s.Z>zc)*step(s.Y,q['hem'],q['hem']+8)
        hem=sag(s,q['hem'],1.6,18);f=S(f,s.Y-hem,1.2)
        if q.get('cuff'): f=U(f,shell(f,1.3,np.abs(s.Y-hem-q['cuff']/2)-q['cuff']/2),.6);f=f+.5*np.exp(-((s.Y-hem-q['cuff']*.62)/.6)**2)
        else: f=f+.45*np.exp(-((s.Y-hem-q.get('stitch',5))/.55)**2)
        f=hollow(s,f,hem,7)
        out=f if out is None else U(out,f,3.0)
    hips=trunk(s,q['hips'],q.get('hipdeep',(.62,.58)));hips=np.maximum(hips+7*step(-s.Y,-(q['crotch']+17),-(q['crotch']+3)),q['crotch']+2-s.Y+.02*s.X**2);out=U(out,hips,7);out=out+4.5*step(s.Y,P['top']['hem']-1,P['top']['hem']+3)
    out=np.maximum(out,s.Y-q['waist'])
    # Fly and the pull of the cloth at the crotch.
    out=out+.7*np.exp(-(s.X/.8)**2)*(s.Z>0)*step(s.Y,q['crotch']+4,q['crotch']+9)
    for d in SIDE:
        for a in (0,1): out=out+.6*np.exp(-((s.Y-q['crotch']-3-a*5-(np.abs(s.X)*(.30+.25*a)))/1.5)**2)*(s.Z>0)*np.exp(-(np.abs(s.X)/13)**2)*.7
    if q.get('cargo'):
        cy,h=q['cargo'];b=np.maximum(np.abs(s.Y-cy)-h,np.maximum(q['side']-np.abs(s.X),np.abs(s.Z+1)-13));base=out.copy();out=U(out,shell(base,2.0,b,2,1.2),.8);flap=np.maximum(np.maximum(np.abs(s.Y-cy-h+3.6)-5.4,q['side']-1-np.abs(s.X)),np.abs(s.Z+1)-14);out=U(out,shell(base,3.1,flap,2,1),.6);out=out+.6*np.exp(-((b+2.4)/.6)**2)
    dark=q.get('stripe');c=srgb(q['color'])
    def paint(p):
        k=np.tile(c,(len(p),1))
        if dark: k=mix(k,c*dark,.5+.5*np.sin(np.arctan2(p[:,0]-np.sign(p[:,0])*20,p[:,2])*34))
        return mix(k,c*.45,1-step(p[:,1],q['hem']-1,q['hem']+.4)*1.0)
    piece('bottom','',0,s,out,paint,(4200,1000))
def shins():
    q=P['shin'];s=Space((-46,8,-20),(46,q['top']+2,22),.7);y=s.ax[1];f=None
    for d in SIDE:
        o=smooth(sorted(q['outer']),y);i=smooth(sorted(q['inner']),y);c=((o+i)/2)[None,:,None]*d;w=((o-i)/2)[None,:,None];calf=2.2*np.exp(-((s.Y-q.get('calf',55))/16)**2);k=np.sqrt(((s.X-c)/w)**2+((s.Z+1)/(w*1.02+calf*np.where(s.Z<0,1,.2)))**2);g=(k-1)*w;f=g if f is None else np.minimum(f,g)
    f=np.maximum(f,s.Y-q['top']);piece('body','skin',0,s,f,P['skin'],(1300,360))
    if 'sock' in q:
        lo=np.maximum(np.abs(s.Y-(q['sock']/2+4))-(q['sock']/2-4),f-1.0);rib=.22*np.sin(np.arctan2(np.abs(s.X)-20,s.Z)*26);piece('sock','',0,s,np.where(np.abs(s.Y-q['sock']+3)<3,lo-.5,lo+rib),0xe4ddd0,(700,200))

def neckhole(s,cy,cz,rx,rz,drop=9):
    """Round neckline seen from the front, which rises towards the back."""
    y=s.Y-cy-3;d=drop-(drop-1.5)*(1-step(s.Z,-9,9));d=np.maximum(d,1.5);low=np.where(y<0,y/d,0);return ((np.sqrt((s.X/(rx+1.5))**2+low**2)-1)*np.where(y<0,np.minimum(d,rx),rx)).astype(np.float32)
def neckcone(s,cy,cz,rx,rz,tilt=.30):
    c,n=math.cos(tilt),math.sin(tilt);zz=(s.Z-cz)*c+(s.Y-cy)*n;return ((np.sqrt((s.X/rx)**2+(zz/rz)**2)-1)*min(rx,rz)).astype(np.float32)
def flowers(p,centre,u=None,v=None,at=None,eye=False):
    """Small five-petal blossoms, spread round the body on a loose grid."""
    if u is None: u=np.arctan2(p[:,0],p[:,2])*38;v=p[:,1]
    tones=[srgb(q) for q in (0xc96f74,0xd09a3e,0x72905f,0xc96f74)]
    for size,cell,seed in ((5.1,18.,1),(1.8,12.,5)):
        i=np.floor(u/cell);j=np.floor((v+i%2*cell*.5)/cell);h=hashes(i+seed,j*1.7+seed);h2=hashes(j+seed*3,i*2.3);x=u-(i+.5)*cell-(h-.5)*cell*.35;y=v+i%2*cell*.5-(j+.5)*cell-(h2-.5)*cell*.35
        if at is not None and size!=at: continue
        r=np.hypot(x,y);a=np.arctan2(y,x)+h*6;petal=size*(.42+.58*np.abs(np.cos(a*2.5))**.7);there=h2<(.86 if size>3 else .5);pick=np.stack(tones)[(h*3.99).astype(int)]
        if eye: return np.where(there,size*.22-r,-9)
        return np.where(there,petal-r,-9),srgb(centre)*.40+pick*.60
def blossoms(c,where=lambda p:(None,None)):
    out=[]
    for size,n in ((5.1,(3000,500)),(1.8,(900,0))): out.append((lambda p,z=size:flowers(p,c,*where(p),at=z)[0],lambda p,z=size:flowers(p,c,*where(p),at=z)[1],n,.35))
    out.append((lambda p:flowers(p,c,*where(p),at=5.1,eye=True),plain(0xe3c37c),(500,0),.6));return out
def shirt():
    q=P['top'];kind=q['kind'];hemy=q['hem'];s=Space((-54,hemy-8,-38),(54,q['wide'][-1][0]+(14 if kind=='hood' else 5),46),.5 if kind=='polo' else .7);f0=trunk(s,q['wide'],q.get('deep',(.70,.60)));f=f0.copy()
    a=np.arctan2(s.X,s.Z);low=1-step(s.Y,hemy,hemy+45);f=f+q.get('fold',.7)*low*np.cos(a*6+1.3+s.Y*.03)+.55*np.exp(-((s.Y-hemy-18)/9)**2)*np.sin(s.Y*.42+np.abs(s.X)*.16)*(np.abs(s.X)>8)
    hem=sag(s,hemy,q.get('sag',2.2),26);base=f.copy()
    top=srgb(q['color']);paint=lambda p:np.tile(top,(len(p),1))
    cy,cz,rx,rz=q['neck'];hole=neckhole(s,cy,cz,rx,rz);above=np.where(s.Y>cy-14,hole,30)
    if kind in('tee','jacket','dress','cardigan'):
        f=S(f,above,1.2)
        if kind!='cardigan': band=np.abs(hole-1.9)-1.9;f=U(f,shell(base,.7,np.where(s.Y>cy-16,band,30),2.2,.6),.4)
    if kind in('tee','jacket') and 'neckr' in P:
        # A ribbed band of its own keeps the neckline clean and close to the neck.
        if 'collar' in q: # as wide as the opening, so that it closes the edge of the cloth
            n_=Space((-rx-6,cy-12,cz-rz-6),(rx+6,cy+10,cz+rz+6),.45);r_=np.hypot(n_.X/rx,(n_.Z-cz)/rz);ring=(r_-1)*min(rx,rz);up_=n_.Y-(cy+q['collar']-.26*(n_.Z-cz+3));t_=np.arctan2(n_.X,n_.Z-cz);tone_=srgb(q['color'])*.90;piece('top','top',0,n_,(np.sqrt((ring/2.2)**2+(up_/2.7)**2)-1)*2.2+.10*np.sin(t_*60),lambda p:np.tile(tone_,(len(p),1)),(1800,400))
        R_=P['neckr']+1.5;n_=Space((-R_-5,cy-12,cz-3-R_-5),(R_+5,cy+9,cz-3+R_+5),.45);ring=np.hypot(n_.X,(n_.Z-cz+3))-R_;up_=n_.Y-(cy+.6-.26*(n_.Z-cz+3));'collar' in q or piece('top','top',0,n_,(np.sqrt((ring/1.5)**2+(up_/2.5)**2)-1)*1.5+.10*np.sin(np.arctan2(n_.X,n_.Z-cz+3)*60),q['color'],(1800,400))
    if kind=='polo':
        v=area(s,q['vee']);f=S(f,np.where(s.Z>0,v,30),.9);f=S(f,np.where(s.Y>cy-6,hole,30),1.0)
    if kind=='hood': f=S(f,above,1.2)
    f=S(f,np.where(s.Y>cy-14,cy+(7 if kind=='polo' else 5.5 if kind in('hood','dress') else -1.0)-s.Y,30),1.5);f=S(f,s.Y-hem,1.4)
    if kind=='jacket': f=S(f,np.where(s.Z>0,area(s,[(-.4,hemy-9),(1.6,hemy+16),(4.0,hemy-9)]),30),.8);f=f+.75*np.exp(-((s.X-3)/.6)**2)*(s.Z>0)
    if kind=='cardigan':
        o=smooth(q['open'],s.ax[1])[None,:,None];gap=np.where(s.Z>0,np.abs(s.X)-o,30);f=S(f,gap,1.2);band=np.where(s.Z>0,np.abs(np.abs(s.X)-o-3.6)-3.4,30);f=U(f,shell(base,.9,np.maximum(band,-gap),2.2,.7),.4);rib=np.maximum(np.abs(s.Y-hem-5)-5,-gap);f=f+.32*np.sin(a*70)*(np.abs(s.Y-hem-5)<5)+.28*np.sin(s.Y*2.2)*(band<-.6)*0;f=f+.5*np.exp(-((s.Y-hem-10.5)/.6)**2)
        for d in SIDE: f=pocket(s,f,d*q['pocket'][0],*q['pocket'][1:],.9,4)
    elif kind=='hood':
        f=U(f,shell(base,.6,np.abs(s.Y-hem-4)-4,2,.8),.4);f=f+.30*np.sin(a*64)*(np.abs(s.Y-hem-4)<3.6)+1.1*np.exp(-((s.Y-hem-9)/1.0)**2)
        k=area(s,q['pouch']);k=np.where(s.Z>0,k,30);f=U(f,shell(base,1.1,k,2,.8),.4);f=f+.5*np.exp(-((k+2)/.5)**2)
    else: f=f+.45*np.exp(-((s.Y-hem-5)/.55)**2)
    if kind=='polo':
        # Placket with buttons, then a collar that folds flat from a cone round the neck.
        lo,hi=q['placket'];pk=np.where(s.Z>0,box(s,0,(lo+hi)/2,3.9,(hi-lo)/2,1),30);f=U(f,shell(base,.7,pk,2,.5),.3);f=f+.4*np.exp(-((pk+1)/.4)**2)
        cone=U(base,np.maximum(neckcone(s,cy,cz,rx+.5,rz+.5),np.abs(s.Y-cy)-16)+0*base,9);wing=np.minimum(area(s,q['wing']),area(s,[(-x,y) for x,y in q['wing']]));back=np.maximum(q['wing'][1][1]+4-s.Y+.25*np.abs(s.Z),s.Y-q['wing'][0][1]+5);region=np.where(s.Z>2,wing,np.maximum(back,np.hypot(s.X,s.Z*.9)-rx-7.0))
        col=np.maximum(np.maximum(cone-3.5,-(cone-.5)),region);col=S(col,np.where(s.Z>0,v+0.0,30),.8);collar=q.get('collar',q['color']);piece('top','top',0,s,col+.35*np.exp(-((region+1.7)/.45)**2),collar,(3400,500))
        if q.get('chest'): f=pocket(s,f,*q['chest'],.6)
    if kind=='dress':
        w=np.abs(s.Y-q['belt'])-3.0;f=U(f,shell(base,1.3,w,2,.8),.4)
        r=np.minimum(np.hypot(s.X-8.5,s.Y-q['collar'][0]),np.hypot(s.X+8.5,s.Y-q['collar'][0]))-q['collar'][1];r=np.where(s.Z>0,r,np.hypot(s.X*.62,s.Y-q['collar'][0]-1)-q['collar'][1]);cone=U(base,np.maximum(neckcone(s,cy,cz,rx+.5,rz+.5),np.abs(s.Y-cy)-8),6);col=S(np.maximum(np.maximum(cone-2.0,-(cone+.2)),r),above,.8);piece('top','',0,s,col,0xf5eee0,(1200,300))
    stripes=q.get('stripes');zone=q.get('zone');bloom=q.get('flowers')
    prints=[]
    if stripes: prints=[(lambda p:.42-np.abs(np.modf(np.abs(p[:,0])/5.2+.5)[0]-.5)*5.2,plain(stripes),(2600,500),.3)]
    if zone: prints=[(lambda p:(zone[1]-zone[0])/2-np.abs(p[:,1]+.03*p[:,2]-(zone[0]+zone[1])/2),plain(zone[2]),(900,260),.35)]
    if bloom: prints=blossoms(q['color'])
    f=S(f,s.Y-hem,1.2)
    if kind=='dress':
        prints=[(lambda p,b=q['belt']:3.1-np.abs(p[:,1]-b),plain(0xe6dccb),(700,220),.4)]
    piece('top','top',0,s,hollow(s,f,hem,8),paint,q.get('tris',(4600,1100)),prints)
    for x,y in q.get('buttons',[]):
        i,j=int((x-s.lo[0])/s.h),int((y-s.lo[1])/s.h);z=s.ax[2][np.nonzero(base[i,j]<0)[0].max()];b=Space((x-4,y-4,z-4),(x+4,y+4,z+5),.3);r=q.get('button',1.9);d=ell(b,(x,y,z+.7),(r,r,1.0));d=np.maximum(d,1.-np.hypot(np.hypot(b.X-x,b.Y-y)-0,(b.Z-z-2.0)*1.4)) if r>1.4 else d;piece('top','',0,b,d,q.get('buttontone',0xe9e0cf),(120,40))
    if kind=='cardigan':
        t=Space((-34,q['tee'][0]-4,-30),(34,q['wide'][-1][0]+3,36),.7);g=trunk(t,q['wide'],q.get('deep',(.70,.60)))+2.6;g=S(g,np.where(t.Y>cy-14,neckhole(t,q['tee'][1],cz,rx,rz),30),1.0);g=S(g,t.Y-sag(t,q["tee"][0],1.4,24),1.2);piece('top','',0,t,np.maximum(g,-t.Z-4),0xe4ded3,(900,240))
    if kind=='hood':
        # The hood lies behind the neck and closes in a soft V over the chest.
        h=rod(s,q['hood'],q['hoodr'],70);back=ell(s,(0,q['hood'][0][1]-4,-20),(23,13,12));h=U(h,back,7);h=S(h,ell(s,(0,cy+9,cz-1),(rx-1,15,rz-1)),2);piece('top','top',0,s,h,q['color'],(2000,450))
        for d in SIDE:
            c=Space((d*9-6,q['cord'][1]-4,10),(d*9+6,q['cord'][0]+4,40),.35);zs=[]
            for y in np.linspace(q['cord'][0],q['cord'][1],5): i,j=int((d*9-s.lo[0])/s.h),int((y-s.lo[1])/s.h);zs.append((d*(9+(q['cord'][0]-y)*.02),y,s.ax[2][np.nonzero(np.minimum(base,h)[i,j]<0)[0].max()]+.9))
            piece('top','',0,c,np.minimum(rod(c,zs,[1.15,1.2],20),rod(c,zs[-2:],[1.15,1.6,1.6],8)),0xf3eee6,(260,80))
    return s,base
def skin_under(top):
    s0,base=top;q=P['top'];cy,cz,rx,rz=q['neck'];r=P['neckr'];s=Space((-26,cy-18,-22),(26,q['wide'][-1][0]+P.get('neckup',8),26),.7);g=trunk(s,q['wide'],q.get('deep',(.70,.60)))+(4.2 if q['kind']=='cardigan' else 1.7);n=rod(s,[(0,cy-12,cz-3),(0,cy+22,cz-3)],[r+1,r],6)
    piece('body','skin',0,s,np.maximum(U(g,n,8),np.hypot(s.X/1.3,np.maximum(cy-6-s.Y,0))-17),(lambda p:np.tile(srgb(P['skin']),(len(p),1))*(1-P['neckshade']*step(p[:,1],cy-8,cy+8)[:,None]*np.array([.85,1.,1.05]))) if 'neckshade' in P else P['skin'],(900,220))
def skirt():
    q=P['skirt'];s=Space((-54,q['hem']-6,-46),(54,q['wide'][-1][0]+2,48),.7);f=trunk(s,q['wide'],(.86,.82),2.05);a=np.arctan2(s.X,s.Z);low=1-step(s.Y,q['hem'],q['wide'][-1][0]-4);f=f+(.5+2.1*low)*np.cos(a*11+.6*np.sin(a*3))*(.35+.65*low)
    hem=q['hem']+1.2*np.cos(a*11+.6*np.sin(a*3)+3.1)+0*s.Y;f=S(f,s.Y-hem,1.2);f=S(f,np.maximum(f+1.8,s.Y-q['hem']-16),1);c=srgb(q['color'])
    line=lambda p:1.0-np.abs(p[:,1]-q['line']-1.2*np.cos(np.arctan2(p[:,0],p[:,2])*11+.6*np.sin(np.arctan2(p[:,0],p[:,2])*3)+3.1))
    piece('bottom','top',0,s,f,lambda p:np.tile(c,(len(p),1)),(3600,800),[(lambda p:np.where(np.hypot(p[:,0],p[:,2])>20,line(p),-9),plain(0xe6dccb),(1100,300),.4)])
def apron():
    q=P['apron'];s=Space((-56,q['hem']-6,-34),(56,q['wide'][-1][0]+4,46),.5 if 'seam' in q else .7);c=q['color'];body=trunk(s,q['wide'],q['deep']);a=np.arctan2(s.X,s.Z);low=1-step(s.Y,q['hem'],q['hem']+60);body=body+.8*low*np.cos(a*5+.8)+.5*np.exp(-((s.Y-q['waist'])/8)**2)*np.sin(s.Y*.5+np.abs(s.X)*.14)
    g=smooth(q['bib'],s.ax[1])[None,:,None];side=np.where(s.Y>q['waist'],np.maximum(np.abs(s.X)-g,2-s.Z),-s.Z-14);region=np.maximum(side,s.Y-q['top']);f=np.maximum(np.maximum(body-1.2,-(body+1.0)),region);base=body-1.2
    f=S(f,s.Y-sag(s,q["hem"],2.4,30),1.2);f=f+.5*np.exp(-((region+2.6)/.5)**2)+.45*np.exp(-((s.Y-sag(s,q['hem'],2.4,30)-4)/.5)**2)
    for cx,cy,w,h in q['pockets']:
        b=np.where(s.Z>0,box(s,cx,cy,w,h),30);f=U(f,np.maximum(np.maximum(base-.5,-(base+1)),b),.4);f=f+.22*np.exp(-((b+2)/.45)**2)+.3*np.exp(-((s.Y-cy-h-.7)/.7)**2)*(np.abs(s.X-cx)<w)*(s.Z>0)
    # Straps over the shoulders, down to the bib and across the back.
    rows=q['strap'];line=smooth(sorted((y,x) for x,y in rows),s.ax[1])[None,:,None];strap=np.maximum(np.maximum(body-(1.0 if 'strapw' in q and q['strapw']<3.5 else 1.8),-(body+.8)),np.maximum(np.abs(np.abs(s.X)-line)-q['strapw'],np.where(s.Z>0,q['top']-7-s.Y,170-s.Y)))
    # The collar folds over the straps, so they end just inside its outline.
    if 'wing' in P['top']: wg=P['top']['wing'];strap=np.maximum(strap,np.where(s.Z>2,-1.6-np.minimum(area(s,wg),area(s,[(-x,y) for x,y in wg])),-99))
    if q.get('strapw',0)==3.2: strap=np.maximum(strap,s.Y-246)
    f=U(f,strap,.4)
    seam=srgb(q.get('seam',c));C=srgb(c)
    def stitch(p):
        k=np.full(len(p),-9.)
        for cx,cy,w,h in q['pockets']:
            x=np.abs(p[:,0]-cx)-w+3;y=np.abs(p[:,1]-cy)-h+3;d=np.hypot(np.maximum(x,0),np.maximum(y,0))+np.minimum(np.maximum(x,y),0)-3;k=np.maximum(k,np.where(p[:,2]>0,(.24 if 'soft' in q else .36)-np.abs(d+2),-9))
        return k
    def cloth(p):
        # Contact shade: round the pockets, under the bib's edge and where the skirt turns under at the hem.
        k=np.zeros(len(p))
        for cx,cy,w,h in q['pockets']:
            x=np.abs(p[:,0]-cx)-w+3;y=np.abs(p[:,1]-cy)-h+3;d=np.hypot(np.maximum(x,0),np.maximum(y,0))+np.minimum(np.maximum(x,y),0)-3
            k=np.maximum(k,np.where((p[:,2]>0)&(d>0),np.exp(-(d/1.0)**2),0));k=np.maximum(k,.55*np.exp(-((p[:,1]-cy-h+.2)/1.1)**2)*(np.abs(p[:,0]-cx)<w)*(p[:,2]>0))
        return C*(1-q['soft']*k)[:,None]*np.ones((len(p),1))
    # A faint ripple keeps the mesh even, or the shade would smear along long thin triangles.
    if 'soft' in q: f=f+.035*np.sin(s.X*1.1+.3*s.Z)*np.sin(s.Y*1.1)
    piece('acc_apron','',0,s,f,cloth if 'soft' in q else c,(26000 if q.get('strapw',0)==3.2 else 15000,1400),[(stitch,plain(q['seam']),(1100,0),.3)] if 'seam' in q else [])
    def front(x,y): i,j=int((x-s.lo[0])/s.h),int((y-s.lo[1])/s.h);return s.ax[2][np.nonzero(np.minimum(base,0*base+base)[i,j]<0)[0].max()]
    if q.get('rings'):
        for d in SIDE:
            x,y=d*q['rings'][0],q['rings'][1];z=front(x,y)+1.6;b=Space((x-5,y-5,z-4),(x+5,y+5,z+4),.3);piece('acc_apron','',0,b,np.hypot(np.hypot(b.X-x,b.Y-y)-2.9,b.Z-z-.12*(b.Y-y)*0)-.65,0xa98d63,(300,90))
    if q.get('badge'):
        x,y=q['badge'];z=front(x,y);b=Space((x-8,y-5,z-4),(x+8,y+5,z+5),.35);piece('acc_apron','',0,b,np.maximum(box(b,x,y,6.2,3,1)-0,np.abs(b.Z-z-.5+.06*(b.X-x)*np.sign(x))-.9),0xcfa968,(160,60))
def curve_of(pts): return spline(pts,40)
def wrap(p,L):
    """Length along a bent sleeve and distance round it."""
    i=np.argmin(((p[:,None]-L[None])**2).sum(2),1);T=np.gradient(L,axis=0);T/=np.linalg.norm(T,axis=1)[:,None];run=np.concatenate([[0],np.cumsum(np.linalg.norm(np.diff(L,axis=0),axis=1))]);e=np.cross(T[i],[0.,0.,1.]);e/=np.linalg.norm(e,axis=1)[:,None];g=np.cross(T[i],e);d=p-L[i];return np.arctan2((d*e).sum(1),-(d*g).sum(1))*11+7,run[i]+(d*T[i]).sum(1)+5
def arms():
    for q in P['arms']:
        pts=np.array(q['sleeve'],float);small=P['shin']['top']>50 and 'neckup' in P;r=list(q['sleever']);w=np.sign(pts[0,0]);k=.6 if small else 1;
        if small: pts[0]-=[w*3.5,4,0];pts[1]-=[w*(3.4 if q.get('knit') else 1.2),2.4 if q.get('knit') else .8,0];pts[2]-=[w*(2.0 if q.get('knit') else 0),.6 if q.get('knit') else 0,0];r[1]-=2.0 if q.get('knit') else .6;r[2]-=1.2 if q.get('knit') else 0
        else: pts[0]-=[w*4,8,0];pts[1]-=[w*2.4,4.5,0];r[1]-=2.3
        r=[v*(1 if small else .94) for v in r];part=q.get('part',0);m=max(r)+4;a,b=pts.min(0)-m,pts.max(0)+m;s=Space(a,b,.6);f=rod(s,pts,r,36);end=pts[-1];d=np.array(q.get('cut',pts[-1]-pts[-2]),float);d/=np.linalg.norm(d);plane=(s.X-end[0])*d[0]+(s.Y-end[1])*d[1]+(s.Z-end[2])*d[2]
        along=plane;f=f+q.get('fold',.28)*np.exp(-((along+13)/9)**2)*np.sin(along*.62+s.X*.2);base=f.copy();f=S(f,-plane,1.3);cuff=q.get('cuff',4.5)
        if q.get('knit'): f=f+.8*np.exp(-((along+cuff)/1.1)**2)+.30*np.sin(np.arctan2(s.Z-end[2],s.X-end[0])*26)*(along>-cuff)
        else: f=f+.45*np.exp(-((along+cuff)/.5)**2)
        f=S(f,np.maximum(f+1.7,-along-9),.9);t=P['top'];tone=srgb(q.get('color',t['color']));paint=lambda p,tone=tone:np.tile(tone,(len(p),1))
        prints=[]
        if t.get('flowers'): prints=blossoms(t['color'],lambda p,L=curve_of(pts):wrap(p,L))
        if t.get('stripes'):
            A,B=np.array(q['sleeve'][0],float),end;ax=(B-A)/np.linalg.norm(B-A);e=np.cross(ax,[0,0,1.]);e/=np.linalg.norm(e);g=np.cross(ax,e)
            prints=[(lambda p,A=A,e=e,g=g:.42-np.abs(np.modf(np.abs(np.arctan2((p-A)@e,(p-A)@g))/.42+.5)[0]-.5)*5.2,plain(t['stripes']),(900,200),.3)]
        piece('top','' if 'color' in q else 'top',part,s,f,paint,(1500,420),prints)
        # The bare arm and the hand are one skin.
        h=q.get('hand');pts=np.array(q['arm'],float);m=max(q['armr'])+3;a,b=pts.min(0)-m,pts.max(0)+m
        if h: a=np.minimum(a,np.array(h[1],float)-46*h[5]-8);b=np.maximum(b,np.array(h[1],float)+46*h[5]+8);c=np.array(h[1],float)+np.array(h[2],float)/np.linalg.norm(h[2])*30*h[5];a=np.minimum(a,c-40*h[5]);b=np.maximum(b,c+40*h[5])
        for l,_ in q.get('digits',[]): a=np.minimum(a,np.min(l,0)-9);b=np.maximum(b,np.max(l,0)+9)
        s=Space(a,b,.5 if 'digits' not in q else .4);f=rod(s,q['arm'],q['armr'],36);
        for i,(l,g) in enumerate(q.get('digits',[])): f=U(f,rod(s,l,g,16),[4,2.4,1.2,.6,.6,.6][i])
        tip=None;f=U(f,rod(s,*q['thumb'],16),3) if 'thumb' in q and not h else f
        if h:
            seen=Seen(s,h[1],h[2],h[3],h[4],h[5]);f=U(f,(hand(h[0],seen,h[6] if len(h)>6 else 0)*h[5]).astype(np.float32),6.0);f=U(f,rod(s,*q['thumb'],16),2.5) if 'thumb' in q else f;tip=(np.array(h[1],float),seen)
            if q.get('hold'): R=h[6][0] if len(h)>6 else 0;hold[q['hold']]=[round(float(v),2) for v in seen.out((R+7,-45,0) if h[0]=='grip' else (12,-37,0))]
        base=srgb(P['skin']);warm=srgb(P.get('warm',0xd9805c))
        def paint(p,tip=tip,kind=h[0] if h else ''):
            c=np.tile(base,(len(p),1))
            if tip:
                y=((p-tip[0])@tip[1].basis[1])/tip[1].scale;z=((p-tip[0])@tip[1].basis[2])/tip[1].scale;c=mix(c,warm,.22*step(-y,36,62))
                # Shade between the fingers of a closed hand.
                if kind in('fist','grip'):
                    for i in range(3): c=mix(c,srgb(0x9c4f30),.50*np.exp(-((z-(15-(i+.5)*9.9)*.96)/1.1)**2)*step(-y,34,44))
            return c
        piece('body','skin',part,s,f,paint,(3200,520))
hold={}
def extras():
    for e in P.get('extra',[]):
        kind=e[0]
        if kind=='rod': _,slot,part,pts,r,tone,tris=e;p=np.array(pts,float);m=max(r)+2;s=Space(p.min(0)-m,p.max(0)+m,min(.5,max(.3,min(r)/4)));piece(slot,'',part,s,rod(s,pts,r,40),tone,tris)
        if kind=='pack':
            s=Space((-50,150,-60),(50,266,44),.7);shell0=trunk(s,P['top']['wide'],P['top'].get('deep',(.70,.60)));y=s.ax[1]
            line=smooth(sorted((yy,x) for x,yy in e[1]),y)[None,:,None];e_=np.clip(np.abs(np.abs(s.X)-line)/6.8,0,1);pad=np.maximum(np.maximum(shell0-1.2-2.2*np.sqrt(1-e_**2.5),-(shell0+.5)),np.maximum(np.abs(np.abs(s.X)-line)-6.8,206-s.Y));web=np.maximum(np.maximum(shell0-1.6,-(shell0+.5)),np.maximum(np.abs(np.abs(s.X)-line)-2.6,np.maximum(180-s.Y,s.Y-212)));pad=S(pad,-(np.maximum(np.abs(np.abs(s.X)-line)-3.8,0)-6),.5)
            pad=pad+.5*np.exp(-((np.abs(np.abs(s.X)-line)-4.2)/.5)**2)*(s.Z>0);buckle=np.maximum(np.maximum(shell0-3.4,-(shell0)),np.maximum(np.abs(np.abs(s.X)-line)-4.0,np.abs(s.Y-203)-3.4));front=np.minimum(np.minimum(pad,web),buckle+.4*np.sin(s.Y*2.6))
            x=np.maximum(np.abs(s.X)-30,0);yy=np.maximum(np.abs(s.Y-194)-30,0);z=np.maximum(np.abs(s.Z+37)-4,0);bag=np.sqrt(x*x+yy*yy+z*z)-13;pock=np.sqrt(np.maximum(np.abs(s.X)-18,0)**2+np.maximum(np.abs(s.Y-190)-12,0)**2+np.maximum(np.abs(s.Z+50)-1,0)**2)-6;bag=U(bag,np.maximum(pock,-(bag-0)*0-99),2);bag=S(bag,shell0+1,1);piece('acc_backpack','',0,s,np.minimum(front,bag),lambda p:mix(np.tile(srgb(0x403f43),(len(p),1)),srgb(0x242429),(p[:,1]<207)*(p[:,2]>0)*1.),(5200,1200))
        if kind=='tray':
            # Tipped toward the viewer, so the buns can be counted.
            _,c,half,deep,tilt=e;s=Space((c[0]-half-8,c[1]-16,c[2]-deep-12),(c[0]+half+8,c[1]+27,c[2]+deep+12),.55);k,n=math.cos(tilt),math.sin(tilt);roll=lambda x:(x-c[0])*.045;level=lambda Y,Z:((Y-c[1])*k+(Z-c[2])*n,(Z-c[2])*k-(Y-c[1])*n)
            rest=((-22,-9,.95),(1,-10,.93),(22.5,-9.5,.95),(-16.5,8.5,1.02),(6.5,9.5,.86),(26,7.5,.92))
            def under(p):
                # The buns darken the tray where they rest on it.
                h,w_=level(p[:,1]-roll(p[:,0]),p[:,2]);r=np.min([np.hypot((p[:,0]-c[0]-u)/(12.9*a),(w_-w)/(8.0*a)) for u,w,a in rest],0);return srgb(0x848481)*(1-.55*np.exp(-(np.maximum(r-.72,0)/.30)**2)*(h<4.6))[:,None]*np.ones((len(p),1))
            x=s.X-c[0];y,z=level(s.Y-roll(s.X),s.Z);flare=.55*y;q=np.hypot(np.maximum(np.abs(x)-half+4-flare,0),np.maximum(np.abs(z)-deep+4-flare,0))-4;solid=np.maximum(q,np.abs(y-2.5)-2.8);tray=S(solid,np.maximum(q+1.3,1.0-y),.6);rim=np.maximum(np.abs(q-.3)-1.5,np.abs(y-5)-.8);piece('acc_tray','',0,s,U(tray,rim,.5),under,(1500,400))
            b=None
            for i,(u,w,a) in enumerate(rest):
                ball=(np.sqrt(((x-u)/(12.9*a))**2+((y-6.4-.7*math.sin(i*2.1))/(7.6+.7*math.sin(i*1.7)))**2+((z-w)/(8.0*a))**2)-1)*7.2+.16*np.sin(x*.42+i*2)*np.sin(z*.4+i);b=ball if b is None else np.minimum(b,ball)
            def crust(p): h,w=level(p[:,1]-roll(p[:,0]),p[:,2]);bun=hashes(np.round((p[:,0]-c[0]+29+np.where(w>0,9.5,0))/19.5),np.where(w>0,2.,1.));return ((.96+.24*bun)*(1-.38*np.exp(-(np.maximum(h-1.2,0)/1.5)**2)))[:,None]*mix(mix(np.tile(srgb(0xe2b26c),(len(p),1)),srgb(0xbe7a3a),step(h,3,8)),srgb(0xa3602d),step(h,7.5,11.5))*(.80+.36*hashes(np.floor(p[:,0]*1.0+.4*p[:,1]),np.floor(p[:,2]*1.0-.3*p[:,1])))[:,None]
            piece('acc_buns','',0,s,np.maximum(b,1.4-y),crust,(6000,600))

if name=='puppy':
    from puppy import build
    build(piece,srgb,mix,step,area)
else:
    if 'legs' in P: trousers()
    if 'skirt' in P: skirt()
    shins();T=shirt();skin_under(T)
    if 'apron' in P: apron()
    arms();extras()
blob=[];offset=0;index=[[],[]]
tint={'top':srgb(P['top']['color']),'skin':srgb(P['skin'])}
def emit(o,slot,tone,part,paint,tris,count,normals=None):
    global offset
    for level in (0,1):
        if not tris[level]: continue
        m=o.modifiers.new('d','DECIMATE');m.ratio=min(1,tris[level]/count);bpy.context.view_layer.update();e=o.evaluated_get(bpy.context.evaluated_depsgraph_get());q=e.to_mesh();q.calc_loop_triangles();a=np.array([v.co for v in q.vertices]);b=np.array([v.normal for v in q.vertices]);t=np.array([l.vertices for l in q.loop_triangles]);e.to_mesh_clear();o.modifiers.remove(m)
        a=np.stack([a[:,0],a[:,2],-a[:,1]],1);b=np.stack([b[:,0],b[:,2],-b[:,1]],1);c=np.clip(paint(a),0,1);raw=np.round(a*100).astype('<i2').tobytes()+np.round(b*127).astype('i1').tobytes()+np.round(np.sqrt(c)*255).astype('u1').tobytes();raw+=b'\0'*(len(raw)%2);raw+=t.astype('<u2').tobytes();index[level].append([slot,tone,part,offset,len(a),len(t)*3]);blob.append(raw);offset+=len(raw)
def show(me,p,paint):
    at=me.color_attributes.new('c','FLOAT_COLOR','POINT');c=np.clip(paint(p),0,1);at.data.foreach_set('color',np.concatenate([c,np.ones((len(c),1))],1).astype(np.float32).ravel());mat=bpy.data.materials.new('m');mat.use_nodes=True;N=mat.node_tree;v=N.nodes.new('ShaderNodeVertexColor');v.layer_name='c';N.links.new(v.outputs[0],N.nodes['Principled BSDF'].inputs['Base Color']);N.nodes['Principled BSDF'].inputs['Roughness'].default_value=.75;me.materials.append(mat)
def mesh_of(p,faces): me=bpy.data.meshes.new('m');me.from_pydata([(u,-w,v) for u,v,w in p.tolist()],[],faces);me.update();o=bpy.data.objects.new('m',me);bpy.context.collection.objects.link(o);me.polygons.foreach_set('use_smooth',[True]*len(me.polygons));return me,o
for n,(slot,tone,part,s,f,paint,tris,prints) in enumerate(pieces):
    grid=vdb.FloatGrid(4.0);grid.copyFromArray(f);pts,_,quads=grid.convertToPolygons(isovalue=0,adaptivity=0);p=pts*s.h+s.lo
    if not len(quads): print('empty',slot,n);continue
    me,o=mesh_of(p,quads.tolist());k=o.modifiers.new('s','SMOOTH');k.factor=.5;k.iterations=3
    emit(o,slot,tone,part,paint,tris,len(quads)*2)
    if SHOW: show(me,p,paint)
    if prints:
        bpy.context.view_layer.update();e=o.evaluated_get(bpy.context.evaluated_depsgraph_get());q=e.to_mesh();a=np.array([v.co for v in q.vertices]);b=np.array([v.normal for v in q.vertices]);e.to_mesh_clear();a=np.stack([a[:,0],a[:,2],-a[:,1]],1);b=np.stack([b[:,0],b[:,2],-b[:,1]],1);T=np.concatenate([quads[:,[0,1,2]],quads[:,[0,2,3]]]).astype(int)
        # Only cloth that faces out is printed: the inside of a hem is left plain.
        mid=np.array([0,0,0.]);out=np.ones(len(a),bool) if part or slot=='top' and abs(a[:,0].mean())>12 else (a[:,0]*b[:,0]+a[:,2]*b[:,2])>0
        for g,tint_,count,lift in prints:
            v,m,tri=patch(a,b,T[out[T].all(1)],np.asarray(g(a),float))
            if not len(tri): print("no print",slot,n);continue
            v=v+m*lift;me2,o2=mesh_of(v,tri.tolist());emit(o2,slot,tone if tone=='x' else '',part,tint_,count,len(tri))
            if SHOW: show(me2,v,tint_)
data=base64.b64encode(b''.join(blob)).decode();dest=os.path.join(OUT,'client','src','assets','characters','heads','bodies');os.makedirs(dest,exist_ok=True)
text=lambda c:'['+','.join(f'{v:.5f}' for v in c)+']'
open(os.path.join(dest,name+'.ts'),'w',encoding='utf8',newline='\n').write(f"// Written by tools/heads/bodies.py. Do not edit by hand.\nexport const {name}={{tint:{{top:{text(tint['top'])},skin:{text(tint['skin'])}}} as Record<string,number[]>,hold:{json.dumps(hold)} as Record<string,number[]>,feet:{json.dumps(P['feet'])},levels:{json.dumps(index,separators=(',',':'))} as [string,string,number,number,number,number][][],data:'{data}'}}\n")
print(name,'tris',[sum(r[5] for r in l)//3 for l in index],'bytes',len(data),hold,flush=True)
if SHOW:
    sc=bpy.context.scene;sc.render.engine='CYCLES';sc.cycles.samples=20;sc.cycles.use_denoising=True
    try:
        pr=bpy.context.preferences.addons['cycles'].preferences;pr.compute_device_type='OPTIX';pr.get_devices();[setattr(d,'use',True) for d in pr.devices];sc.cycles.device='GPU'
    except Exception: pass
    for loc,e in (((-350,-600,700),3.2),((600,-300,200),.8)): l=bpy.data.lights.new('l','SUN');l.energy=e;l.angle=.35;q=bpy.data.objects.new('l',l);bpy.context.collection.objects.link(q);q.rotation_euler=(-Vector(loc)).to_track_quat('-Z','Y').to_euler()
    w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(1,.93,.80,1);w.node_tree.nodes['Background'].inputs[1].default_value=.75;sc.view_settings.view_transform='Standard'
    cam=bpy.data.cameras.new('c');cam.type='ORTHO';cam.ortho_scale=290;cam.clip_end=5000;c=bpy.data.objects.new('c',cam);bpy.context.collection.objects.link(c);sc.camera=c;sc.render.resolution_x,sc.render.resolution_y=560,828
    for i,deg in enumerate((0,40,180)): a=math.radians(deg);c.location=(900*math.sin(a),-900*math.cos(a),135);c.rotation_euler=(math.pi/2,0,a);sc.render.filepath=os.path.join(OUT,'output','nan',f'than_{name}_{i}.png');bpy.ops.render.render(write_still=True)
