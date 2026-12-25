"""Kapak sahnelerini uretir: public/images/sahneler/<bolge>-<cit>.webp  (+ -800 surumleri)
Kurulum: pip install cairocffi opencv-python-headless numpy
Kullanim: python3 scripts/render_scenes.py [bolge-cit ...]   (argumansiz: hepsi)
          python3 scripts/render_scenes.py --kapak   -> public/images/kapak.webp (2400x1200)"""
import cairocffi as C, numpy as np, cv2, random, math, sys, os
W,H=1600,800; VX,HY,F,A,CAM=430,452,1100,4.1,1.18
OUT=os.path.join(os.path.dirname(__file__),'..','public','images','sahneler')
def rgb(h,a=1): h=h.lstrip('#'); return tuple(int(h[i:i+2],16)/255 for i in(0,2,4))+(a,)
SC=1.5 if '--kapak' in sys.argv else 1
def surf(): s=C.ImageSurface(C.FORMAT_ARGB32,int(W*SC),int(H*SC)); c=C.Context(s); c.scale(SC,SC); return s,c
def P(z,h,lat=0): return VX+F*(A+lat)/z, HY-F*(h-CAM)/z
def poly(c,pts,col,a=1):
    c.move_to(*pts[0]); [c.line_to(*p) for p in pts[1:]]; c.close_path(); c.set_source_rgba(*rgb(col,a)); c.fill()
def line(c,p,q,w,col,a=1):
    m=max(w,.55); c.set_line_width(m); c.set_source_rgba(*rgb(col,min(1,a*w/m))); c.move_to(*p); c.line_to(*q); c.stroke()
Z0,Z1=2.9,70
INK,LITE='#141b21','#c9d6dc'
# ---------- cit katmanlari ----------
def posts(c,kind,step=2.5,top=2.0):
    z=Z1-(Z1%step)+.4
    while z>Z0:
        w={'beton':.11,'demir':.06,'kare':.06}[kind]
        col={'beton':'#8b8f8d','demir':'#56646d','kare':'#1d2a2a'}[kind]
        hl={'beton':'#c6c8c2','demir':'#d5e0e5','kare':'#5b7069'}[kind]
        a,b=P(z,0,-w/2),P(z,0,w/2); t,u=P(z,top,-w/2),P(z,top,w/2)
        poly(c,[a,b,u,t],col); m=(b[0]-a[0])*.28
        poly(c,[a,(a[0]+m,a[1]),(t[0]+m,t[1]),t],hl,.85)
        z-=step
def hwire(c,h,mm,col=INK,hl=True,z0=Z0,z1=Z1):
    zs=np.geomspace(z0,z1,26)
    for a,b in zip(zs,zs[1:]):
        w=mm/1000*F/((a+b)/2); line(c,P(a,h),P(b,h),w,col)
        if hl and w>1.6: p,q=P(a,h),P(b,h); line(c,(p[0],p[1]-w*.25),(q[0],q[1]-w*.25),w*.35,LITE,.8)
def mesh(c,top=2.0,cell=.13,mm=5,base=0.05):
    z=Z0-top
    while z<34:
        for s in(1,-1):
            n=10; hs=np.linspace(base,top,n)
            for a,b in zip(hs,hs[1:]):
                za=z+(a if s>0 else top-a); zb=z+(b if s>0 else top-b)
                if min(za,zb)<Z0: continue
                w=mm/1000*F/za; fade=min(1,14/za)
                line(c,P(za,a),P(zb,b),w,INK if s>0 else '#3c4952',fade)
                if w>1.5: p,q=P(za,a),P(zb,b); line(c,(p[0]-w*.2,p[1]),(q[0]-w*.2,q[1]),w*.3,LITE,.7*fade)
        z+=cell*(1 if z<12 else 1.6)
def barbed(c,hs,mm=7):
    for h in hs:
        hwire(c,h,mm); z=Z0
        while z<16:
            x,y=P(z,h); r=.045*F/z; w=max(.7,5/1000*F/z)
            for an in(.5,2.2,3.9,5.3): line(c,(x,y),(x+r*math.cos(an),y+r*math.sin(an)),w,INK)
            line(c,(x-r*.3,y),(x+r*.3,y),w*2,'#4b5a63'); z+=.22
def coil(c,h=2.33,r=.33,pitch=.17):
    th=0; tot=(32-Z0)/pitch*2*math.pi; prev=None; i=0; st=.21
    while th<tot:
        z=Z0+pitch*th/(2*math.pi); p=P(z,h+r*math.sin(th),r*math.cos(th)*.8)
        if prev:
            w=8/1000*F/z; line(c,prev,p,w,INK if math.cos(th)<0 else '#33414a',min(1,16/z))
            if w>1.3: line(c,(prev[0],prev[1]-w*.25),(p[0],p[1]-w*.25),w*.3,LITE,.8)
            if i%3==0 and z<13:
                k=.036*F/z; dx,dy=p[0]-prev[0],p[1]-prev[1]; L=math.hypot(dx,dy)+1e-6; dx/=L;dy/=L
                nx,ny=-dy,dx
                poly(c,[(p[0]+nx*k-dx*k*.9,p[1]+ny*k-dy*k*.9),(p[0]+nx*k*.25,p[1]+ny*k*.25),(p[0]+nx*k+dx*k*.9,p[1]+ny*k+dy*k*.9),(p[0]-nx*k+dx*k*.9,p[1]-ny*k+dy*k*.9),(p[0]-nx*k*.25,p[1]-ny*k*.25),(p[0]-nx*k-dx*k*.9,p[1]-ny*k-dy*k*.9)],'#2b373f'if math.cos(th)<0 else '#7d8f99')
        prev=p; th+=st; i+=1
    hwire(c,h-r,6); hwire(c,h,5)
def ybr(c,step=2.5):
    z=Z1-(Z1%step)+.4
    while z>Z0:
        w=.045*F/z
        for l in(-.33,.33): line(c,P(z,1.95),P(z,2.42,l),w,'#56646d')
        z-=step
def panel(c,col='#12392c',hl='#6fa88e',top=2.0):
    folds=[.08,.7,1.32,1.92]
    z=Z0
    while z<30:
        w=5/1000*F/z*1.25; fade=min(1,12/z); pts=[(0.02,0)]
        for f in folds: pts+= [(f-.05,0),(f,.05),(f+.05,0)]
        pts.append((top+.03,0)); prev=None
        for h,l in pts:
            p=P(z,h,-l)
            if prev: 
                line(c,prev,p,w,col,fade)
                if w>1.4: line(c,(prev[0]-w*.2,prev[1]),(p[0]-w*.2,p[1]),w*.3,hl,.8)
            prev=p
        z+=.055 if z<10 else .11
    for f in folds:
        for d,l in((-.05,0),(0,.05),(.05,0)): 
            zs=np.geomspace(Z0,Z1,20)
            for a,b in zip(zs,zs[1:]): line(c,P(a,f+d,-l),P(b,f+d,-l),6/1000*F/((a+b)/2),col)
def slats(c):
    st=2.0; z=Z1-(Z1%st)+.4; 
    while z>Z0-st:
        a,b=max(z,Z0*.7),z+st-.07
        if b>Z0*.7:
            poly(c,[P(a,.06),P(b,.06),P(b,2.0),P(a,2.0)],'#161c21'); h=.12
            while h<1.9:
                poly(c,[P(a,h),P(b,h),P(b,h+.082),P(a,h+.082)],'#46535c')
                poly(c,[P(a,h+.05),P(b,h+.05),P(b,h+.082),P(a,h+.082)],'#8c9ba4'); h+=.105
            poly(c,[P(a,1.93),P(b,1.93),P(b,2.02),P(a,2.02)],'#2f3a42')
        z-=st
    posts(c,'kare',2.0,2.08)
def hedge(c):
    R=random.Random(4)
    poly(c,[P(Z0*.7,.02),P(Z1,.02),P(Z1,1.98),P(Z0*.7,1.98)],'#16301a')
    cols=['#1e4a22','#2f6a2c','#43843a','#5b9a47','#275a2a','#173a1c']
    pts=[]
    for _ in range(34000):
        x=R.random(); z=1/(1/(Z0*.72)*(1-x)+1/45*x); pts.append(z)
    pts.sort(reverse=True)
    for z in pts:
        h=R.uniform(0,2.04); x,y=P(z,h); s=.045*F/z*R.uniform(.6,1.25)
        if s<.6: continue
        c.save(); c.translate(x,y); c.rotate(R.uniform(0,6.28)); c.scale(s,s*.5); c.arc(0,0,1,0,6.3); c.restore()
        shade=R.choice(cols[2:4] if h>1.75 and R.random()<.6 else cols); c.set_source_rgba(*rgb(shade)); c.fill()
def fence(k):
    s,c=surf(); c.set_line_cap(C.LINE_CAP_ROUND)
    if k=='kafes-tel': posts(c,'demir'); mesh(c); [hwire(c,h,6) for h in(.06,1.0,1.98)]
    if k=='jiletli-tel': posts(c,'demir'); mesh(c,cell=.15); hwire(c,1.98,6); ybr(c); coil(c)
    if k=='dikenli-tel': posts(c,'beton',3,1.75); barbed(c,[.3,.62,.94,1.26,1.58])
    if k=='panel-cit': posts(c,'kare',2.5,2.1); panel(c)
    if k=='panjur-cit': slats(c)
    if k=='cim-cit': hedge(c); posts(c,'kare',2.0,2.06)
    if k=='beton-direk': posts(c,'beton',2.2,2.1); mesh(c,1.5,cell=.17); barbed(c,[1.7,1.95],6)
    if k=='demir-direk': posts(c,'demir',1.8,2.15); [hwire(c,h,6) for h in(.1,.5,.9,1.3,1.7,2.05)]
    if k=='osb-guvenlik-citi': posts(c,'kare',2.5,2.1); panel(c,'#27323a','#a9bac3'); ybr(c); coil(c)
    if k=='tarim-arazisi-cevreleme': posts(c,'beton',3,1.8); mesh(c,1.1,cell=.18); barbed(c,[1.3,1.62],7)
    return s
# ---------- manzaralar ----------
def grad(c,y0,y1,stops,x=0,w=W):
    g=C.LinearGradient(0,y0,0,y1); [g.add_color_stop_rgba(o,*rgb(h)) for o,h in stops]
    c.set_source(g); c.rectangle(x,y0,w,y1-y0); c.fill()
def ridge(c,pts,col,a=1,rough=5,seed=1):
    R=random.Random(seed); xs=np.arange(-10,W+11,8); ys=np.interp(xs,[p[0] for p in pts],[p[1] for p in pts])
    n=0; c.move_to(-10,HY+4)
    for x,y in zip(xs,ys): n=n*.8+R.uniform(-rough,rough)*.5; c.line_to(x,min(HY+2,y+n))
    c.line_to(W+10,HY+4); c.close_path(); c.set_source_rgba(*rgb(col,a)); c.fill()
SKIES={'altin':[(0,'#31495a'),(.45,'#7f97a1'),(.8,'#e9c98c'),(1,'#f6d58c')],
'celik':[(0,'#3a4b57'),(.5,'#8798a1'),(1,'#d9d3c3')],'mavi':[(0,'#2f5674'),(.5,'#7ea6bb'),(1,'#e6dcc0')],
'bakir':[(0,'#35404f'),(.5,'#94867f'),(.85,'#e8a765'),(1,'#f3c07a')]}
GR={'bugday':[(0,'#d9b264'),(.3,'#b98d43'),(1,'#604521')],'bozkir':[(0,'#c2ad7a'),(.3,'#988157'),(1,'#4d3f2a')],
'beton':[(0,'#a9aaa4'),(.3,'#81847f'),(1,'#454a4a')],'yesil':[(0,'#a6ad69'),(.3,'#748546'),(1,'#364423')],
'tuz':[(0,'#e3dcc8'),(.25,'#bfae86'),(1,'#5b4b30')],'toprak':[(0,'#b9905f'),(.3,'#8c6540'),(1,'#432d1c')]}
def clouds(c,seed):
    R=random.Random(seed)
    for _ in range(9):
        x,y=R.uniform(0,W),R.uniform(60,330); w=R.uniform(200,560)
        for i in range(14):
            c.save(); c.translate(x+R.uniform(-w,w)*.5,y+R.uniform(-7,7)); c.scale(w*R.uniform(.08,.22),R.uniform(3,9)); c.arc(0,0,1,0,6.3); c.restore()
            c.set_source_rgba(1,.94,.84,.10); c.fill()
def hasan(c,x=1000,s=1,col='#5d727f',seed=3):
    b=HY; pts=[(-10,b),(x-620*s,b-12),(x-330*s,b-95*s),(x-150*s,b-215*s),(x-70*s,b-262*s),(x-25*s,b-238*s),(x+25*s,b-250*s),(x+95*s,b-292*s),(x+170*s,b-236*s),(x+330*s,b-110*s),(x+620*s,b-20),(W+10,b-8)]
    ridge(c,pts,col,1,4,seed)
    c.save()   # kar
    for px,py,k in((x-70*s,b-262*s,1),(x+95*s,b-292*s,1.25)):
        R=random.Random(seed+int(k*9))
        for i in range(15):
            dx=(i-7)*9*s*k; L=(56-abs(i-7)*5)*s*k*R.uniform(.6,1.1); y0=py+abs(dx)*.52+3
            poly(c,[(px+dx-6*s,y0+4),(px+dx+6*s,y0+4),(px+dx+R.uniform(-7,7)*s,y0+L)],'#eef2f0',.75)
    c.restore()
def furrows(c,col,a=.3,n=46):
    for i in range(-n,n):
        X=i*.75; p=(VX+F*X/60,HY+F*CAM/60); q=(VX+F*X/2.5,HY+F*CAM/2.5)
        poly(c,[p,(q[0]-60,q[1]),(q[0]+60,q[1])],col,a)
def tufts(c,cols,n=2600,seed=5,hmax=.22):
    R=random.Random(seed); zs=sorted([1/R.uniform(1/50,1/2.9) for _ in range(n)],reverse=True)
    for z in zs:
        x=R.uniform(-50,W+50); y=HY+F*CAM/z; L=R.uniform(.3,1)*hmax*F/z
        for _ in range(3): line(c,(x,y),(x+R.uniform(-.4,.4)*L,y-L),max(.6,5/z),R.choice(cols),.6)
def trees(c,y,xs,col,s=1,poplar=True):
    R=random.Random(9)
    for x in xs:
        h=R.uniform(24,44)*s; w=(5 if poplar else 13)*s
        c.save(); c.translate(x,y-h*.55); c.scale(w,h*.55); c.arc(0,0,1,0,6.3); c.restore(); c.set_source_rgba(*rgb(col)); c.fill()
def house(c,x,y,w,h,wall,roof):
    poly(c,[(x,y),(x+w,y),(x+w,y-h),(x,y-h)],wall); poly(c,[(x-w*.06,y-h),(x+w*1.06,y-h),(x+w*.8,y-h*1.5),(x+w*.2,y-h*1.5)],roof)
    for i in range(3): poly(c,[(x+w*(.14+.28*i),y-h*.75),(x+w*(.28+.28*i),y-h*.75),(x+w*(.28+.28*i),y-h*.4),(x+w*(.14+.28*i),y-h*.4)],'#f4cd7d',.9)
def scene(k):
    s,c=surf(); sky,g={'merkez':('altin','bugday'),'osb':('celik','beton'),'ortakoy':('altin','bozkir'),'eskil':('mavi','tuz'),'sultanhani':('bakir','bozkir'),'gulagac':('mavi','toprak'),'guzelyurt':('bakir','bozkir'),'sariyahsi':('mavi','yesil'),'agacoren':('celik','yesil'),'villa':('altin','yesil'),'okul':('mavi','beton')}[k]
    grad(c,0,HY+2,SKIES[sky]); clouds(c,sum(map(ord,k)))
    rg=C.RadialGradient(640,HY-30,5,640,HY-30,560); rg.add_color_stop_rgba(0,1,.9,.65,.75); rg.add_color_stop_rgba(1,1,.85,.6,0); c.set_source(rg); c.rectangle(0,0,W,HY+2); c.fill()
    H0=[(-10,HY-30),(300,HY-46),(700,HY-28),(1100,HY-58),(1610,HY-34)]
    if k=='merkez': hasan(c,960,1); ridge(c,H0,'#7a7a63',1,3,2); trees(c,HY+4,range(520,900,17),'#4c5640',.7)
    if k=='gulagac': hasan(c,1180,.55,'#7c93a0'); ridge(c,H0,'#8d8a6c',1,4,5)
    if k=='villa': hasan(c,1120,.62,'#74868f'); ridge(c,H0,'#6f7a55',1,3,6)
    if k=='ortakoy': ridge(c,[(-10,HY-70),(250,HY-110),(600,HY-60),(950,HY-130),(1300,HY-80),(1610,HY-120)],'#8c9793',1,6,1); ridge(c,H0,'#a08f5f',1,4,8)
    if k=='agacoren': ridge(c,[(-10,HY-120),(300,HY-190),(620,HY-110),(980,HY-215),(1350,HY-130),(1610,HY-190)],'#7f8d93',1,9,1); ridge(c,[(-10,HY-60),(380,HY-105),(760,HY-50),(1200,HY-110),(1610,HY-60)],'#66754f',1,6,2); trees(c,HY-6,range(480,1500,43),'#3f4f33',.8,False)
    if k=='eskil': ridge(c,[(-10,HY-8),(800,HY-14),(1610,HY-9)],'#9fa9a4',1,2,1)
    if k=='sultanhani':
        ridge(c,[(-10,HY-10),(800,HY-16),(1610,HY-12)],'#a08a6c',1,2,1); x=640; y=HY+4
        poly(c,[(x,y),(x+230,y),(x+230,y-44),(x,y-44)],'#6d5a48'); poly(c,[(x+82,y),(x+148,y),(x+148,y-74),(x+82,y-74)],'#7f6a54')
        c.move_to(x+98,y); c.line_to(x+98,y-34); c.curve_to(x+98,y-50,x+110,y-58,x+115,y-62); c.curve_to(x+120,y-58,x+132,y-50,x+132,y-34); c.line_to(x+132,y); c.set_source_rgba(*rgb('#2c221b')); c.fill()
        for i in(0,38,176,214): poly(c,[(x+i,y),(x+i+16,y),(x+i+16,y-50),(x+i,y-50)],'#5c4b3c')
        poly(c,[(x+165,y-44),(x+205,y-44),(x+185,y-78)],'#5c4b3c')
    if k=='guzelyurt':
        hasan(c,420,.5,'#8b8488'); R=random.Random(12)
        poly(c,[(780,HY+4),(810,HY-120),(1010,HY-150),(1200,HY-125),(1420,HY-170),(1610,HY-160),(1610,HY+4)],'#a88666')
        for i in range(46): x=R.uniform(800,1600); line(c,(x,HY-R.uniform(60,130)),(x+R.uniform(-8,8),HY),R.uniform(2,7),R.choice(['#8f6e52','#bf9d79']),.5)
        for i in range(13):
            x=560+i*62+R.uniform(-18,18); h=R.uniform(60,125); w=R.uniform(22,36)
            c.move_to(x-w,HY+5); c.curve_to(x-w*.6,HY-h*.4,x-w*.3,HY-h*.8,x,HY-h); c.curve_to(x+w*.3,HY-h*.8,x+w*.6,HY-h*.4,x+w,HY+5); c.set_source_rgba(*rgb(R.choice(['#c39d74','#b28b65','#a17a58']))); c.fill()
            for d in range(2): poly(c,[(x-4+d*9,HY-h*.35-d*9),(x+1+d*9,HY-h*.35-d*9),(x+1+d*9,HY-h*.22-d*9),(x-4+d*9,HY-h*.22-d*9)],'#4a3526')
    if k=='sariyahsi': ridge(c,[(-10,HY-75),(260,HY-100),(620,HY-56),(1000,HY-108),(1350,HY-72),(1610,HY-96)],'#86988f',1,5,3)
    if k=='osb':
        ridge(c,[(-10,HY-24),(800,HY-34),(1610,HY-26)],'#97a0a0',1,2,1); R=random.Random(3)
        for x,w,h in((470,240,62),(690,300,86),(980,360,72),(1330,320,98)):
            poly(c,[(x,HY+5),(x+w,HY+5),(x+w,HY-h),(x,HY-h)],R.choice(['#64727a','#55636b','#707d83'])); n=int(w/40)
            for i in range(n): poly(c,[(x+i*w/n,HY-h),(x+(i+1)*w/n,HY-h),(x+(i+1)*w/n,HY-h-19)],'#46535b')
            for i in range(n): poly(c,[(x+(i+.25)*w/n,HY-h*.62),(x+(i+.75)*w/n,HY-h*.62),(x+(i+.75)*w/n,HY-h*.48),(x+(i+.25)*w/n,HY-h*.48)],'#f0cd86',.8)
        for x in(930,962): poly(c,[(x,HY),(x+12,HY),(x+10,HY-190),(x+2,HY-190)],'#4d5a62')
    grad(c,HY,H,GR[g])
    if k=='sariyahsi':
        grad(c,HY,HY+62,[(0,'#c9d6cf'),(1,'#5e8794')]); R=random.Random(2)
        for _ in range(130): x=R.uniform(0,W); y=HY+R.uniform(4,58); line(c,(x,y),(x+R.uniform(20,110),y),1.2,'#eef3ea',.45)
        for i,(a,b) in enumerate(((0,62),(1,76))): pass
        ys=[(x,HY+62+6*math.sin(x/130)) for x in range(0,W+20,20)]; poly(c,ys+[(W,H),(0,H)],'#7a8a49'); c.save(); [c.line_to(*p) for p in ys+[(W,H),(0,H)]]; c.close_path(); c.clip(); grad(c,HY+55,H,GR['yesil']); c.restore()
        for x in(40,150,300): house(c,x,HY+66,54,24,'#d8cdb7','#8a4a30')
    if k=='eskil': grad(c,HY,HY+22,[(0,'#f4efe2'),(1,'#d5cdb8')]); furrows(c,'#6b5a38',.16)
    if k in('merkez','gulagac','ortakoy','sultanhani'): furrows(c,{'merkez':'#7c5a26','gulagac':'#4a301d'}.get(k,'#6e5a37'),.26)
    if k=='gulagac': tufts(c,['#5f7a35','#7d9646','#48602a'],3800,8,.16)
    if k=='villa':
        house(c,640,HY+30,190,74,'#e6dfd0','#7a4632'); house(c,850,HY+26,140,60,'#d6cfc2','#59636a'); trees(c,HY+34,(600,618,838,1010,1034),'#3c5230',1.5); 
    if k=='okul':
        x,y=560,HY+34; poly(c,[(x,y),(x+520,y),(x+520,y-120),(x,y-120)],'#d9b98b'); poly(c,[(x+210,y),(x+310,y),(x+310,y-142),(x+210,y-142)],'#c4573c')
        for r in range(3):
            for i in range(11):
                if 4<=i<=5: continue
                X=x+16+i*46; poly(c,[(X,y-20-r*36),(X+28,y-20-r*36),(X+28,y-42-r*36),(X,y-42-r*36)],'#4d6470')
        line(c,(x+260,y-142),(x+260,y-190),3,'#444444'); trees(c,y+3,(520,540,1100,1122,1150),'#42603a',1.5,False)
    T={'merkez':['#e3bd6b','#b98a3d','#8a6428'],'eskil':['#a39364','#c8b88a','#6d5e39'],'sariyahsi':['#93a653','#5f7535','#b0b56a'],'agacoren':['#8a9a4f','#5d6f35','#a9a45e'],'villa':['#7f9a45','#56732f','#9cb258']}.get(k,['#c4ab70','#8f774a','#6b5835'])
    if k not in('osb','okul','gulagac'): tufts(c,T,1700 if k=='villa' else 3000,7,.09 if k=='villa' else .24)
    if k in('osb','okul'):
        R=random.Random(1)
        for i in range(9): X=-6+i*2.6; line(c,(VX+F*X/60,HY+20),(VX+F*X/2.5,HY+F*CAM/2.5),1.6,'#5a5f5e',.5)
    # citin golgesi
    for i in range(12): poly(c,[P(Z0*.7,0,.05),P(Z1,0,.05),P(Z1,0,-.12*i),P(Z0*.7,0,-.12*i)],'#1a1206',.045)
    return s
def arr(s): return np.frombuffer(s.get_data(),np.uint8).reshape(int(H*SC),int(W*SC),4).copy()
S=['merkez','osb','ortakoy','eskil','sultanhani','gulagac','guzelyurt','sariyahsi','agacoren']
K=['kafes-tel','jiletli-tel','dikenli-tel','panel-cit','panjur-cit','cim-cit','beton-direk','demir-direk','osb-guvenlik-citi','tarim-arazisi-cevreleme']
jobs=[(s,k) for s in S for k in K]+[('villa',k) for k in('panel-cit','panjur-cit','cim-cit','kafes-tel','demir-direk')]+[('okul',k) for k in('panel-cit','cim-cit','demir-direk')]
secim=[a for a in sys.argv[1:] if a!='--kapak']
if SC>1: jobs=[('merkez','jiletli-tel')]
elif secim: jobs=[j for j in jobs if '-'.join(j) in secim]
bg,fg={},{}; rng=np.random.default_rng(1); grain=rng.normal(0,3.2,(int(H*SC),int(W*SC),1)).astype(np.float32)
os.makedirs(OUT,exist_ok=True)
for s,k in jobs:
    if s not in bg: bg[s]=arr(scene(s))[:,:,:3]
    if k not in fg: fg[k]=arr(fence(k))
    f=fg[k]; al=f[:,:,3:]; im=cv2.add(cv2.convertScaleAbs(bg[s]*(1-al/255.)),f[:,:,:3])
    im=np.clip(im+grain,0,255).astype(np.uint8)
    if SC>1: cv2.imwrite(os.path.join(OUT,'..','kapak.webp'),im,[cv2.IMWRITE_WEBP_QUALITY,72]); continue
    n=os.path.join(OUT,f'{s}-{k}'); cv2.imwrite(n+'.webp',im,[cv2.IMWRITE_WEBP_QUALITY,68])
    cv2.imwrite(n+'-800.webp',cv2.resize(im,(800,400),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_WEBP_QUALITY,66])
