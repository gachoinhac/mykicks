"""The puppy, for bodies.py: one skin from muzzle to tail, a real open mouth, a bandana that lies on the chest.

Units are 3.5 mm: x right, y up from the ground, z to the viewer. The chest faces the viewer and the rump lies back to the right.
"""
import numpy as np
from solids import *
COAT,CREAM=0xb27440,0xe6d5bc
def build(piece,srgb,mix,step,area):
    coat,cream=srgb(COAT),srgb(CREAM)
    # ---- Head
    s=Space((-68,104,-52),(68,254,70),.75);X,Y,Z=s.X,s.Y,s.Z;y=s.ax[1]
    wide=smooth([(112,4),(117,17),(122,30),(130,41),(140,50),(152,56),(163,56.5),(174,54),(186,50),(197,45),(207,39),(216,30),(221,22),(224,16)],y)
    front=smooth([(112,3),(120,20),(130,31),(145,41),(160,45),(175,44),(190,42),(203,37),(214,29),(224,16)],y);back=smooth([(112,3),(120,18),(135,34),(155,44),(180,47),(200,41),(214,31),(224,16)],y)
    W=wide[None,:,None];F=np.where(Z>0,front[None,:,None],back[None,:,None]);k=np.sqrt((X/W)**2+(Z/F)**2);f=-U(-(k-1)*np.minimum(W,F),np.broadcast_to(223-Y,k.shape),14);f=np.maximum(f,112.5-Y).astype(np.float32)
    muzzle=ell(s,(0,157,44),(19,12.5,19));
    for d in (-1,1): muzzle=U(muzzle,ell(s,(d*8.5,153,50),(12,9.5,13)),5)
    muzzle=U(muzzle,ell(s,(0,137,38),(15,11,18)),7);f=U(f,muzzle,13)
    f=U(f,rod(s,[(0,196,38),(0,180,45),(0,168,56)],[9,9,7],14),12)
    for d in (-1,1): f=f+1.8*np.exp(-((X-d*20)/9)**2-((Y-186)/8)**2)*(Z>10)
    f=f+.9*np.exp(-(X/2.4)**2)*step(Y,192,204)*(1-step(Y,214,222))*(Z>0)
    for d in (-1,1):
        base,tip=np.array([d*31.,196,-4]),np.array([d*42.5,246,-1]);ear=None
        for t in np.linspace(0,1,15):
            c=base+(tip-base)*t+[d*2.2*np.sin(t*np.pi),0,0];w=(20.0*(1-t)**.70+3.4);e=ell(s,c,(w,6,8.4*(1-t)+3.2));ear=e if ear is None else U(ear,e,2)
        cup=None
        for t in np.linspace(.10,.80,13):
            c=base+(tip-base)*t+[d*1.6*np.sin(t*np.pi)-d*.5,0,9.5-3.5*t];w=(14.8*(1-t)**.84+.8);e=ell(s,c,(w,5,6.0*(1-t)+2.0));cup=e if cup is None else U(cup,e,2)
        f=U(f,ear,6);f=S(f,cup,1.6)
    # The smile: high corners, two soft lips above, a deep round jaw.
    upper=[(-28.5,164.5),(-25,159),(-19,155),(-12,152.4),(-6,152.6),(-2,155),(0,156.4),(2,155),(6,152.6),(12,152.4),(19,155),(25,159),(28.5,164.5)]
    lower=[(23.5,155.5),(18.5,148),(14.6,140),(10,133.5),(4,130.4),(0,130),(-4,130.4),(-10,133.5),(-14.6,140),(-18.5,148),(-23.5,155.5)]
    upper,lower=([(x*.84,157+(q-157)*.86+1.5) for x,q in L] for L in (upper,lower))
    smile=np.vstack([spline(upper,60),spline(lower,40)]);flat=area(s,smile);hole=np.maximum(flat+.2,24-Z);f=S(f,hole,1.6)
    def inside(p,L=smile):
        x,q=p[:,0],p[:,1];out=np.full(len(p),1e9);on=np.zeros(len(p),bool)
        for a,b in zip(L,np.roll(L,-1,0)):
            d=b-a;t=np.clip(((x-a[0])*d[0]+(q-a[1])*d[1])/max(d.dot(d),1e-9),0,1);out=np.minimum(out,np.hypot(x-a[0]-t*d[0],q-a[1]-t*d[1]));on^=((a[1]>q)!=(b[1]>q))&(x<(b[0]-a[0])*(q-a[1])/np.where(b[1]==a[1],1e-9,b[1]-a[1])+a[0])
        return np.where(p[:,2]>8,np.where(on,out,-out),-99)
    def paint(p):
        x,q,z=p.T;ax=np.abs(x);line=np.interp(ax,[0,7,11,20,30,42,52,60],[176.5,174,175.5,176,175,167,157,150]);c=mix(np.tile(coat,(len(p),1)),cream,1-step(q,line-7,line+6))
        c=mix(c,coat,step(-z,-9,9)*step(q,126,150));c=mix(c,coat*.86,.5*step(q,206,221)*(1-step(q,223,230)))
        c=mix(c,srgb(0x3a1a1a),step(inside(p),-1.2,.1))
        # Two pale spots over the eyes, melting into the coat.
        for d in (-1,1): u=(x-d*15)*np.cos(.5*d)-(q-203)*np.sin(.5*d);v=(x-d*15)*np.sin(.5*d)+(q-203)*np.cos(.5*d);c=mix(c,cream,.95*(1-step(np.hypot(u/9.5,v/6.6),.55,1.15))*(z>8))
        # Inside the ears.
        for d in (-1,1):
            a,b=np.array([d*31.,196]),np.array([d*42.5,246]);t=np.clip((q-a[1])/(b[1]-a[1]),0,1);m=a[0]+(b[0]-a[0])*t+d*1.6*np.sin(t*np.pi)-d*.5;w=14.8*np.maximum(1-t,0)**.84*.95
            c=mix(c,srgb(0xe3bba3),(1-step(np.abs(x-m)-w,-2.4,.2))*step(q,207,212)*(1-step(q,233,238))*(z>-3)*(z<9))
        return c
    piece('fur','',0,s,f,paint,(15000,3200),[(lambda p:inside(p)+.9,lambda p:np.tile(srgb(0x3a1a1a),(len(p),1)),(2600,420),.35)])
    seat=lambda x,q:s.ax[2][np.nonzero(f[int((x-s.lo[0])/s.h),int((q-s.lo[1])/s.h)]<0)[0].max()]
    # Tongue with a groove, filling the jaw.
    t=Space((-16,124,18),(16,160,70),.45);g=rod(t,[(0,154,34),(0,151,46),(0,145,53),(0,139,54.5)],[8,8.8,8.7,7.2],20);g=np.maximum(g,np.abs(t.Z-(t.Y-135)*-.55-52.5)*.9-5.0);g=S(g,ell(t,(0,143,60),(1.3,12,4)),2.0);piece('tongue','',0,t,g,lambda p:mix(np.tile(srgb(0xe28583),(len(p),1)),srgb(0xc25f62),step(p[:,1],142,153)),(1500,300))
    # Nose: broad on top with a soft underside and two nostrils.
    z0=seat(0,169);n=Space((-15,154,z0-14),(15,184,z0+16),.4);g=U(ell(n,(0,170.5,z0-.5),(10,6.6,8)),ell(n,(0,165,z0-.5),(5.4,5.6,6.6)),5)
    for d in (-1,1): g=S(g,ell(n,(d*5.0,166.4,z0+6.6),(2.0,1.6,3)),1.4)
    piece('nose','',0,n,g,0x241c1c,(1200,240))
    # Eyes with a thin dark rim, set into the fur.
    for d in (-1,1):
        z0=seat(d*18.6,186);e=Space((d*18.6-13,173,z0-13),(d*18.6+13,199,z0+11),.35);c=(d*18.6,186,z0-2.4);g=ell(e,c,(8.1,8.5,6.6));k=d*.30
        piece('eye','',0,e,g,0x140d0c,(700,180),[(lambda p,c=c:np.where(p[:,2]>c[2]+2,1.95-np.hypot(p[:,0]-c[0]+2.0,p[:,1]-c[1]-2.8),-9),lambda p:np.tile(srgb(0xffffff),(len(p),1)),(60,24),.15),(lambda p,c=c:np.where(p[:,2]>c[2]+2,.9-np.hypot(p[:,0]-c[0]-2.4,p[:,1]-c[1]+2.8),-9),lambda p:np.tile(srgb(0x8d776c),(len(p),1)),(30,0),.15)])
        continue
        z1=seat(d*14.5,201);b=Space((d*14.5-12,190,z1-10),(d*14.5+12,212,z1+8),.4);r=.45*d;u=(b.X-d*14.5)*np.cos(r)-(b.Y-201)*np.sin(r);v=(b.X-d*14.5)*np.sin(r)+(b.Y-201)*np.cos(r);g=(np.sqrt((u/5.4)**2+(v/3.7)**2+((b.Z-z1+1)/3.2)**2)-1)*3.2;piece('brow','',0,b,g,CREAM,(260,90))
    # ---- Body
    s=Space((-52,-1,-78),(100,140,64),.85);X,Y,Z=s.X,s.Y,s.Z
    body=rod(s,[(2,132,2),(4,112,6),(8,86,4),(20,60,-12),(32,42,-28)],[33,42,43,45,42],24)
    body=U(body,ell(s,(0,92,20),(37,30,27)),12)
    body=U(body,ell(s,(58,37,-20),(27,33,35)),9);body=U(body,ell(s,(6,34,-32),(30,32,32)),12)
    fronts=[((-30,86,16),(-33,60,30),(-32,34,36),(-33,12,37)),((26,86,24),(27,60,40),(24,34,47),(20,10,50))]
    for a in fronts: body=U(body,rod(s,list(a),[20,16.5,13,12],20),8)
    paws=[(-34,8,43,14.5),(19.5,7.5,56,14.5),(63,7.5,16,16.5),(3,7.5,-2,14)]
    for x,q,z,r in paws:
        g=ell(s,(x,q-.5,z),(r,8.4,r*1.12))
        for o in (-.58,0,.58): g=U(g,ell(s,(x+o*r,q-1.2,z+r*(.80-.22*abs(o))),(r*.36,6.4,r*.42)),1.0)
        body=U(body,g,5)
    body=S(body,Y-.2,1.5)
    def coatmap(p):
        x,q,z=p.T;c=np.tile(coat,(len(p),1));chest=step(z-.55*np.abs(x-1)-.10*np.abs(q-80),4,17);c=mix(c,cream,chest*step(q,20,40))
        for (x0,z0),side in (((-32,36),-1),((25,47),1)):
            near=(1-step(np.hypot(x-x0,(z-z0)*.8),15,27))*step((x-x0)*side,-15,1);c=mix(c,coat,near*step(q,24,50)*(1-step(q,74,100)))
        c=mix(c,cream,(1-step(q,16,27))*(z>-22)*(x<85));return mix(c,cream,step(z,-4,12)*(1-step(x,34,46))*(1-step(q,34,60)))
    def toes(p):
        k=np.full(len(p),-9.)
        for x,q,z,r in paws:
            for o in (-.30,.30): k=np.maximum(k,np.where((p[:,2]>z+r*.55)&(np.hypot(p[:,0]-x,p[:,2]-z)<r*1.7)&(p[:,1]<11)&(p[:,1]>1.5),.55-np.abs(p[:,0]-x-o*r),-9))
        return k
    piece('fur','',0,s,body,coatmap,(11000,2600),[(toes,lambda p:np.tile(srgb(0x8c6a52),(len(p),1)),(420,0),.5)])
    # Tail: up from the rump and over to the left.
    path=[(74,30,-34),(90,40,-40),(105,60,-41),(106,82,-40),(93,97,-38),(77,95,-36),(69,82,-35)];q=Space((52,12,-66),(128,118,-10),.8);g=rod(q,path,[13,17,19.5,19.5,17,12.5,3.5],44);L=spline(path,60)
    def plume(p):
        i=np.argmin(((p[:,None]-L[None])**2).sum(2),1);d=p-L[i];out=np.hypot(p[:,0]-86,p[:,1]-68);return mix(np.tile(coat*1.04,(len(p),1)),cream,np.maximum(.45*step(i,34,56),.62*step(out,30,43)*step(i,12,26)))
    piece('fur','',4,q,g,plume,(3600,800))
    # ---- Bandana, laid over the chest with soft folds
    b=Space((-58,70,-52),(76,146,66),.75);X,Y,Z=b.X,b.Y,b.Z;base=U(rod(b,[(2,136,2),(4,112,6),(8,86,4),(12,70,0)],[36,42.5,43,44],20),ell(b,(0,92,20),(37,30,27)),12)
    face=area(b,[(-60,138),(-56,113),(-38,99),(-22,86),(-13,78.5),(-9,78),(-3,84),(12,99),(28,112),(48,124),(54,142)]);ring=np.maximum(np.abs(Y-125+.10*Z)-10,-99);region=np.where(Z>6,face,ring);cloth=np.maximum(np.maximum(base-3.0,-(base+1)),region);cloth=S(cloth,139-Y,2)
    for h,u,w in ((114,.012,3.2),(105,.016,2.8)): cloth=cloth+1.2*np.exp(-((Y-h-u*(X+4)**2)/w)**2)*(1-step(np.abs(X+4),16,30))*(Z>10)
    piece('scarf','',0,b,cloth,0x9e372d,(3600,800))
    n=Space((40,112,-22),(78,154,26),.6);g=ell(n,(50,131,6),(7.5,7.5,8))
    for tip,r in (((69,139,6),6.4),((66,122,4),6.0)):
        a=np.array([51,131,6.]);l=None
        for t in np.linspace(0,1,9): c=a+(np.array(tip)-a)*t;e=ell(n,c,(4.0,1.2+r*.86*np.sin(np.pi*min(1,t*.62+.22))*(1-t**4),2.4));l=e if l is None else U(l,e,2.5)
        g=U(g,l,2)
    piece('scarf','',0,n,g,0x95332a,(700,180))
