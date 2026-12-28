# esqueleto por piezas: caminata de 16 cuadros a partir del dibujo quieto
import numpy as np, math, sys
from PIL import Image
from scipy.ndimage import map_coordinates, rotate
N=16
def lee(n): 
    a=np.asarray(Image.open(f'rig/{n}.png').convert('RGBA')).astype(float)/255; a=a.copy(); a[...,:3]*=a[...,3:]; return a
def sobre(b,t): return t+b*(1-t[...,3:])
def ss(x): x=np.clip(x,0,1); return x*x*(3-2*x)
def mover(a,dx,dy):
    h,w=a.shape[:2]; o=np.zeros_like(a); dx=int(round(dx)); dy=int(round(dy))
    xs0,xs1=max(0,-dx),min(w,w-dx); ys0,ys1=max(0,-dy),min(h,h-dy)
    o[ys0+dy:ys1+dy,xs0+dx:xs1+dx]=a[ys0:ys1,xs0:xs1]; return o
def onda(a,D):  # D: campo (dx,dy)
    h,w=a.shape[:2]; Y,X=np.mgrid[0:h,0:w].astype(float); 
    return np.stack([map_coordinates(a[...,c],[Y-D[1],X-D[0]],order=1,mode='constant') for c in range(4)],-1)
def zona(sh,z,ph,s):
    """z: (tipo, x0,x1,y0,y1, ampx,ampy, pluma, desfase)"""
    h,w=sh; Y,X=np.mgrid[0:h,0:w].astype(float); t,x0,x1,y0,y1,ax,ay,f,df=z
    wy=ss((Y-y0)/(y1-y0)); wx=ss((X-x0+f)/f)*ss((x1+f-X)/f)
    if t=='brazo': fin=ss((y1+9-Y)/9); k=math.sin(ph+df); return wx*wy*fin*ax*k, wx*wy*fin*ay*max(0,k)
    k=np.sin(ph+df-2.4*np.clip((Y-y0)/(y1-y0),0,1.2)); return wx*wy**1.3*ax*k, wx*wy*ay*np.cos(ph*2+df)
def gira(p,piv,ang):
    """gira la pieza (lienzo completo) alrededor de piv=(x,y); ang>0 lleva la punta de abajo hacia +x"""
    h,w=p.shape[:2]; Y,X=np.mgrid[0:h*3,0:w*3]/3.0-1/3; c,s=math.cos(ang),math.sin(ang); u,v=X-piv[0],Y-piv[1]
    # destino->origen
    sx=piv[0]+c*u-s*v; sy=piv[1]+s*u+c*v
    o=np.stack([map_coordinates(p[...,k],[sy,sx],order=1,mode='constant') for k in range(4)],-1)
    return o.reshape(h,3,w,3,4).mean((1,3))
def rot(pt,piv,ang):
    u,v=pt[0]-piv[0],pt[1]-piv[1]; c,s=math.cos(ang),math.sin(ang); return (piv[0]+c*u+s*v, piv[1]-s*u+c*v)
def nitido(a):
    o=a.copy(); al=np.clip((o[...,3]-.22)/.5,0,1); r=np.where(o[...,3:]>1e-3,o[...,:3]/np.maximum(o[...,3:],1e-3),0); return np.concatenate([r*al[...,None],al[...,None]],-1)
def mascara(sh,cajas):
    m=np.zeros(sh,bool)
    for x0,x1,y0,y1 in cajas: m[y0:y1,x0:x1]=1
    return m
PAD=16
def pad(a): return np.pad(a,((0,0),(PAD,PAD),(0,0)))
C={
 'Lia_s':dict(lado=1,hem=123,suelo=156,hip=(65,117),rod=(65,137),pierna=[(53,72,115,146),(51,79,146,158)],borra=[(52,90,124,140),(48,90,140,160)],falda=(46,92,110,124),
   z=[('capa',-5,40,72,146,5,1.6,16,0),('brazo',50,62,86,114,5.5,-1.5,5,math.pi),('capa',40,56,112,140,3,0,8,.4)],atras=-3),
 'Bastian_s':dict(lado=1,hem=133,suelo=168,hip=(74,127),rod=(73,147),pierna=[(61,85,125,156),(59,92,156,170)],borra=[(59,100,134,151),(56,100,151,172)],falda=(48,104,118,134),asta=((94,126),(89,163)),
   z=[('capa',-5,42,84,158,5,1.6,16,0),('brazo',62,82,86,124,5,-1.5,6,math.pi),('capa',42,58,122,148,3,0,8,.4)],atras=-3),
 'Lia_f':dict(hem=124,izq=[(50,67,124,144),(47,68,144,159)],der=[(71,90,124,144),(70,98,144,159)],fondo=(50,89,124,137,(38,26,84)),
   z=[('capa',10,34,80,146,3.4,0,10,0),('capa',101,112,100,146,3.4,0,8,.5),('brazo',42,52,86,114,1.5,-4,6,math.pi),('brazo',95,107,86,112,-1,-3,7,0),('capa',92,106,50,94,1.6,0,8,1)]),
 'Lia_b':dict(hem=139,izq=[(30,52,139,159)],der=[(57,76,139,146),(57,84,146,159)],z=[('capa',4,104,84,142,3,1,10,0)]),
 'Bastian_f':dict(hem=136,izq=[(47,67,136,155),(43,68,155,171)],der=[(75,93,136,155),(73,102,155,171)],fondo=(47,92,136,148,(20,44,34)),
   z=[('capa',4,28,90,152,3.6,0,10,0),('capa',112,120,110,150,3,0,6,.5),('brazo',28,46,84,124,1.5,-4,6,math.pi)]),
 'Bastian_b':dict(hem=151,izq=[(35,52,150,171)],der=[(65,84,150,158),(65,95,158,171)],quita=(31,36,151,160),z=[('capa',6,108,88,150,3.2,1.2,10,0)]),
 'Ayla_f':dict(hem=129,izq=[(39,62,129,159)],der=[(70,95,129,159)],z=[('capa',2,32,24,92,4,1,10,0),('brazo',32,44,86,120,1.5,-4,5,math.pi),('brazo',88,98,86,118,-1.5,-4,5,0),('capa',40,92,106,128,1.6,0,6,.6)]),
 'Ayla_b':dict(hem=127,izq=[(22,44,127,159)],der=[(50,62,127,133),(50,67,133,147),(50,77,147,159)],z=[('capa',6,70,34,98,3.2,0,10,0),('brazo',12,24,86,116,1.5,-4,5,0),('brazo',68,80,86,116,-1.5,-4,5,math.pi),('capa',20,60,104,126,1.6,0,6,.6)]),
 'Yako_f':dict(hem=131,izq=[(26,47,131,162)],der=[(48,70,131,162)],z=[('capa',70,102,108,138,4,2,6,0),('brazo',8,22,84,114,1.5,-5,5,math.pi),('brazo',68,84,84,112,-1.5,-4,5,0)]),
 'Yako_b':dict(hem=139,izq=[(46,59,139,146),(41,59,146,162)],der=[(61,80,139,162)],z=[('capa',4,40,112,140,-5,2,12,0),('brazo',22,34,84,114,1.5,-5,5,0),('brazo',88,102,84,114,-1.5,-4,5,math.pi)]),
}
def cuadros(n):
    c=C[n]; a=lee(n); H,W=a.shape[:2]; a=pad(a); sh=a.shape[:2]; sx=lambda b:(b[0]+PAD,b[1]+PAD,b[2],b[3])
    Z=[(z[0],z[1]+PAD,z[2]+PAD,*z[3:]) for z in c['z']]; out=[]
    def def_(b,ph,arr=0):
        D=[np.zeros(sh),np.zeros(sh)]
        for z in Z:
            d=zona(sh,z,ph,0); D[0]+=d[0]; D[1]+=d[1]
            if arr and z[0]=='capa': 
                Y,X=np.mgrid[0:sh[0],0:sh[1]]; D[0]+=arr*ss((Y-z[3])/(z[4]-z[3]))*ss((X-z[1]+z[7])/z[7])*ss((z[2]+z[7]-X)/z[7])
        return onda(b,D)
    if c.get('lado'):
        mb=mascara(sh,[sx(b) for b in c['borra']]); cu=a.copy(); cu[mb]=0
        mp=mascara(sh,[sx(b) for b in c['pierna']]); L=a.copy(); L[~mp]=0
        hip=(c['hip'][0]+PAD,c['hip'][1]); rod=(c['rod'][0]+PAD,c['rod'][1]); Y=np.arange(sh[0])[:,None,None]
        # muslo y espinilla se montan 3 px para que la rodilla no se abra
        mus=np.where(Y<=rod[1]+4,L,0); esp=np.where(Y>=rod[1]-3,L,0)
        f0,f1,f2,f3=c['falda']; fal=np.zeros_like(a); fal[f2:f3,f0+PAD:f1+PAD]=cu[f2:f3,f0+PAD:f1+PAD]
        def pierna(ph,osc):
            th=.56*math.sin(ph)-.02; kn=.95*max(0,math.cos(ph))**1.3+.10
            m=gira(mus,hip,th); r2=rot(rod,hip,th); e=mover(esp,0,0); e=gira(esp,rod,th-kn)
            ddx,ddy=r2[0]-rod[0],r2[1]-rod[1]
            Yy,Xx=np.mgrid[0:sh[0],0:sh[1]].astype(float); e=np.stack([map_coordinates(e[...,k],[Yy-ddy,Xx-ddx],order=1,mode='constant') for k in range(4)],-1)
            p=sobre(e,m); p=nitido(p)
            if osc: p[...,:3]*=np.array([.62,.6,.72])
            ys=np.where(p[...,3].max(1)>.5)[0]; return p,ys.max()
        for i in range(N):
            ph=(i/N)*2*math.pi; p1,y1=pierna(ph,0); p2,y2=pierna(ph+math.pi,1); dy=c['suelo']-max(y1,y2)
            bdy=def_(cu,ph*1.0,c['atras']); fa=def_(fal,ph,c['atras'])
            f=np.zeros_like(a)
            if 'asta' in c:
                (x0,y0),(x1,y1b)=c['asta']; Yy,Xx=np.mgrid[0:sh[0],0:sh[1]]; q=(Yy-y0)/(y1b-y0); d=np.abs(Xx-(x0+PAD+(x1-x0)*q)); inn=(q>=0)&(q<=1)
                for r,col in((3.2,(14,8,14)),(1.6,(120,66,38))): f[inn&(d<=r)]=[*(np.array(col)/255),1]
            f=sobre(f,p2); f=sobre(f,bdy); f=sobre(f,p1); f=sobre(f,fa); out.append(mover(f,0,dy))
        # inclinacion leve del tronco al andar
        res=[]
        for f in out:
            Yy=np.arange(sh[0]); o=np.zeros_like(f)
            for y in Yy:
                d=int(round(2.4*max(0,1-y/c['hem']))); o[y]=np.roll(f[y],d,0)
            res.append(o)
        return res
    I,Dr=[sx(b) for b in c['izq']],[sx(b) for b in c['der']]; mi,md=mascara(sh,I),mascara(sh,Dr)
    if 'quita' in c: x0,x1,y0,y1=sx(c['quita']); a[y0:y1,x0:x1]=0
    cu=a.copy(); cu[mi|md]=0
    pl=[]
    for m,b in((mi,I),(md,Dr)):
        p=a.copy(); p[~m]=0; y0=b[0][2]; top=p[y0+1].copy()
        for k in range(-1,6): p[y0-k]=top
        pl.append(p)
    for i in range(N):
        ph=(i/N)*2*math.pi; b=round(2.4*abs(math.cos(ph))); f=np.zeros_like(a)
        if 'fondo' in c:
            x0,x1,y0,y1,col=c['fondo']; f[y0-6:y1,x0+PAD:x1+PAD]=[*(np.array(col)/255),1]
        for p,h_ in((pl[0],ph),(pl[1],ph+math.pi)):
            up=9*max(0,math.cos(h_))**1.1; f=sobre(f,mover(p,(1.2 if p is pl[0] else -1.2)*max(0,math.cos(h_)),-up+1.3*math.sin(h_)))
        t=def_(cu,ph); f2=mover(t,round(1.6*math.cos(ph)),-b); o=sobre(f,f2)
        out.append(o)
    return out
def guarda(n,q=92):
    F=cuadros(n); X=[np.where(f[...,3].max(0)>.05)[0] for f in F]; W=F[0].shape[1]; m=min(min(x.min() for x in X),W-1-max(x.max() for x in X)); m=max(0,m-2)
    F=[f[:,m:W-m] for f in F]; h,w=F[0].shape[:2]; S=np.zeros((h*2,w*8,4))
    for i,f in enumerate(F):
        r,q_=(i&1,i>>1) if C[n].get('lado') else (i//8,i%8); S[r*h:(r+1)*h,q_*w:(q_+1)*w]=f
    al=S[...,3:]; S[...,:3]=np.where(al>1e-3,S[...,:3]/np.maximum(al,1e-3),0); im=Image.fromarray((np.clip(S,0,1)*255).round().astype('uint8'),'RGBA')
    fn='cam_'+n.lower()+'.webp'; im.save('juego/img/'+fn,quality=q,method=6); im.save('rig/hoja_'+n+'.png'); print(n,w,h,__import__('os').path.getsize('juego/img/'+fn)); return w,h
if __name__=='__main__':
    import json
    from multiprocessing import Pool
    L=sys.argv[1:] or list(C); D=dict(zip(L,Pool(4).map(guarda,L)))
    if not sys.argv[1:]: json.dump(D,open('rig/tam.json','w'))
