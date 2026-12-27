"""Signed-distance building blocks shared by the shoe, hand and body sculptors."""
import math
import numpy as np
class Space:
    def __init__(s,lo,hi,h): s.lo=np.array(lo,float);s.h=h;s.ax=[np.arange(a,b,h,dtype=np.float32) for a,b in zip(lo,hi)];s.X,s.Y,s.Z=np.meshgrid(*s.ax,indexing='ij',sparse=True);s.shape=tuple(map(len,s.ax))
def U(a,b,k): h=np.maximum(k-np.abs(a-b),0)/k;return np.minimum(a,b)-h*h*k*.25
def S(a,b,k): return -U(-a,b,k)
def spline(p,n=24):
    p=np.array(p,float);t=np.linspace(0,len(p)-1,n);q=np.vstack([2*p[0]-p[1],p,2*p[-1]-p[-2]]);i=np.minimum(t.astype(int),len(p)-2);f=(t-i)[:,None];a,b,c,d=q[i],q[i+1],q[i+2],q[i+3];return .5*(2*b+(c-a)*f+(2*a-5*b+4*c-d)*f**2+(3*b-a-3*c+d)*f**3)
def rod(s,pts,radii,n=24,flat=1):
    c=spline(pts,n);r=np.interp(np.linspace(0,1,n),np.linspace(0,1,len(radii)),radii);out=np.full(s.shape,1e3,np.float32)
    for i in range(n-1):
        d=c[i+1]-c[i];t=np.clip(((s.X-c[i,0])*d[0]+(s.Y-c[i,1])*d[1]+(s.Z-c[i,2])*d[2])/max(d.dot(d),1e-9),0,1);out=np.minimum(out,np.sqrt((s.X-c[i,0]-t*d[0])**2+((s.Y-c[i,1]-t*d[1])/flat)**2+(s.Z-c[i,2]-t*d[2])**2)-(r[i]+(r[i+1]-r[i])*t))
    return out.astype(np.float32)
def ell(s,c,r):
    x,y,z=s.X-c[0],s.Y-c[1],s.Z-c[2];k0=np.sqrt((x/r[0])**2+(y/r[1])**2+(z/r[2])**2);k1=np.sqrt((x/r[0]**2)**2+(y/r[1]**2)**2+(z/r[2]**2)**2);return (k0*(k0-1)/np.maximum(k1,1e-4)).astype(np.float32)
def smooth(keys,x):
    k=np.array(keys,float);f=np.linspace(k[0,0],k[-1,0],400);v=np.interp(f,k[:,0],k[:,1]);w=np.hanning(41);w/=w.sum();v=np.convolve(np.pad(v,20,mode='edge'),w,'valid');return np.interp(x,f,v)

class Seen:
    """The same voxels in the frame of a hand: `scale` units of the space for one hand unit."""
    def __init__(s,space,at,out,palm,thumb,scale):
        n=lambda q:np.array(q,float)/np.linalg.norm(q);out=n(out);palm=np.array(palm,float);palm=n(palm-out*palm.dot(out));thumb=np.array(thumb,float);thumb=n(thumb-out*thumb.dot(out)-palm*thumb.dot(palm))
        x,y,z=space.X-at[0],space.Y-at[1],space.Z-at[2];s.X,s.Y,s.Z=((x*b[0]+y*b[1]+z*b[2])/scale for b in (palm,-out,thumb));s.shape=space.shape;s.basis=(palm,-out,thumb);s.at=np.array(at,float);s.scale=scale
    def out(s,p): return s.at+sum(q*b for q,b in zip(p,s.basis))*s.scale
def hand(kind,s,R=0):
    if kind=='thumb':
        # The fist is turned a quarter at the wrist: knuckles to the palm side, thumb straight on from the forearm.
        class Turned: pass
        q=Turned();q.X,q.Y,q.Z,q.shape=s.Z+5,-s.X-27,-s.Y-31,s.shape
        return U(hand('up',q),rod(s,[(0,16,0),(0,2,0),(1,-14,-2)],[12.4,12.0,12.6],12),7)
    R,end=R if isinstance(R,tuple) else (R,84);m=lambda *a:tuple(q*500 for q in a);curled=kind in('fist','up');h=None
    # Palm: a soft slab, thicker at the heel and at the root of the thumb.
    palm=np.sqrt(((s.X)/12.2)**2+((s.Z)/14.2)**2);palm=np.maximum((palm-1)*12.2,np.maximum(s.Y-17,-14-s.Y))
    body=ell(s,m(.001,-.036,0),(11.6,25,20.4));body=U(body,ell(s,m(.007,-.026,.018),(9.6,15,11)),6);body=U(body,ell(s,m(.004,-.040,-.018),(9.6,17,10)),6);h=U(palm,body,8)
    for i in range(4):
        z=.030-i*.0198;L=[.050,.058,.053,.041][i];fan=(1.4-i)*(.013 if kind=='open' else .0055 if kind=='wave' else .0030 if kind=='flat' else .0015);r=[6.1,6.4,6.1,5.3][i];drop=[0,.003,.001,-.005][i]
        if kind=='grip':
            q=R+6.2;c=(q,-44);last=end-(7 if i==3 else 3 if i==0 else 0);turn=[8,8+(last-8)*.36,8+(last-8)*.70,last];pts=[(0,-26,z*500*.94)]+[(c[0]-q*math.cos(math.radians(w)),c[1]-q*math.sin(math.radians(w)),z*500) for w in turn];rr=[r*1.02,r*1.10,r*1.10,r*1.06,r*.96]
        elif curled: pts=[m(-.007,-.052,z*.94),m(-.004,-.082-drop,z),m(.022,-.092-drop,z),m(.036,-.074,z*.97),m(.028,-.056,z*.95)];rr=[r*.95,r*1.08,r*1.06,r,r*.9]
        elif kind in('open','wave','flat'): pts=[m(0,-.052,z*.94),m(.001,-.070-L*.4,z+fan*.8),m(.007,-.068-L-drop,z+fan*2.0)];rr=[r,r,r*.86]
        else: pts=[m(0,-.050,z*.94),m(.001,-.066-L*.35,z+fan*.6),m(.012,-.066-L*.72,z+fan),m(.026,-.062-L*.98-drop,z+fan)];rr=[r,r*1.02,r*.96,r*.82]
        f=rod(s,pts,rr,18);h=U(h,f,3.0) if i==0 else U(h,f,.5 if kind=='grip' else 1.5)
    if kind=='grip': q=R+7;pts=[(4,-8,9)]+[(q-q*math.cos(math.radians(w)),-44+q*math.sin(math.radians(w)),13) for w in (30,75,115)];rr=[8.4,7.6,7.0,6.0]
    else: pts,rr={'up':([m(.010,-.030,.014),m(.012,-.044,.044),m(.009,-.048,.070),m(.004,-.046,.094)],[8.6,8.0,7.4,6.4]),'fist':([m(.008,-.020,.024),m(.026,-.044,.040),m(.044,-.070,.028),m(.046,-.080,.004)],[8.2,7.8,7.2,6.2]),
        'open':([m(.004,-.014,.018),m(.010,-.036,.046),m(.010,-.056,.072),m(.008,-.068,.088)],[8.2,7.6,7.0,5.9]),'wave':([m(.004,-.014,.018),m(.010,-.034,.040),m(.010,-.054,.058),m(.008,-.070,.068)],[8.2,7.6,7.0,5.9]),'flat':([m(.004,-.014,.012),m(.012,-.030,.020),m(.022,-.044,.022),m(.030,-.054,.018)],[8.0,7.2,6.6,5.6]),'relaxed':([m(.006,-.014,.020),m(.014,-.040,.042),m(.021,-.066,.050),m(.026,-.086,.046)],[8.2,7.5,6.8,5.7])}[kind]
    return U(h,rod(s,pts,rr,18),4.0)
def patch(v,n,t,g):
    """The part of a triangle mesh where g is positive, with its edge laid exactly along g=0."""
    t=t[(g[t]>0).any(1)];
    if not len(t): return v[:0],n[:0],t
    v,n,out,known=list(v),list(n),[],{}
    def cut(a,b):
        k=(min(a,b),max(a,b))
        if k not in known: q=g[a]/(g[a]-g[b]);known[k]=len(v);v.append(v[a]+(v[b]-v[a])*q);n.append(n[a]+(n[b]-n[a])*q)
        return known[k]
    full=(g[t]>0).all(1);out=t[full].tolist()
    for tri in t[~full].tolist():
        ring=[]
        for a,b in zip(tri,tri[1:]+tri[:1]):
            if g[a]>0: ring.append(a)
            if (g[a]>0)!=(g[b]>0): ring.append(cut(a,b))
        out+=[(ring[0],ring[i],ring[i+1]) for i in range(1,len(ring)-1)]
    out=np.array(out);used,flat=np.unique(out,return_inverse=True);return np.array(v)[used],np.array(n)[used],flat.reshape(-1,3)
