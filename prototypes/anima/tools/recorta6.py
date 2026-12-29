# objetos (2x2 sobre magenta), texturas del cañón (2x2) y de la mina (3x2). Uso: python3 tools/recorta6.py objetos.jpg canon.jpg mina.jpg
import sys,numpy as np
from PIL import Image
from scipy import ndimage as nd
A=[np.asarray(Image.open(f).convert('RGB')).astype('f4') for f in sys.argv[1:4]]
def red(p,W,H,duro=True):
    c=[np.asarray(Image.fromarray(p[...,i].astype('f4')).resize((W,H),Image.LANCZOS)) for i in range(4)];a=c[3].clip(0,1)
    C=np.dstack(c[:3])/np.maximum(a[...,None],1e-3);a=np.where(a>.5,1.,0) if duro else a
    o=np.dstack([C.clip(0,255),a*255]).round().astype('u1');o[o[...,3]==0]=0;return Image.fromarray(o)
def suelta(a,extra=None):
    m=np.minimum(a[...,0],a[...,2])-a[...,1];al=m<60
    if extra is not None:al&=~extra
    lab,n=nd.label(al,np.ones((3,3)));s=nd.sum(al,lab,range(1,n+1));al[np.isin(lab,np.where(s<300)[0]+1)]=0
    x=a.copy();g=np.clip(m-6,0,None)*(nd.binary_dilation(~al,iterations=5));x[...,0]-=g;x[...,2]-=g   # sin borde rosado
    return np.dstack([x*al[...,None],al]).astype('f4')
a=A[0];N=a.shape[0];h=N//2
for k,(r,c),W in(('yunque',(0,0),112),('abrevadero',(0,1),150),('puerta',(1,0),128),('nenufar',(1,1),120)):
    q=a[r*h:(r+1)*h,c*h:(c+1)*h];e=None
    if k=='nenufar':
        e=(q[...,2]>q[...,1]+6)&(q[...,2]>q[...,0]-25);p=suelta(q,e);rosa=(q[...,0]>q[...,1]+25)&(q[...,0]>150)&(np.minimum(q[...,0],q[...,2])-q[...,1]<95)&~e
        p=np.dstack([q*(p[...,3:]>0),p[...,3]]) # el rosa de la flor se respeta
    else:p=suelta(q)
    y,x=np.where(p[...,3]>0);p=p[y.min():y.max()+1,x.min():x.max()+1];H=round(W*p.shape[0]/p.shape[1]);red(p,W,H).save(f'juego/img/obj_{k}.webp',lossless=True);print(k,W,H)
def celdas(a,C,R):
    m=(np.minimum(a[...,0],a[...,2])-a[...,1])>70;O=[]
    def tr(v):
        i=np.where(~v)[0];g=np.split(i,np.where(np.diff(i)>3)[0]+1);return [(x[0]+3,min(x[-1]-2,x[0]+3+int(len(v)/round(len(v)/max(len(x),1))*.965))) for x in g if len(x)>200]
    X,Y=tr(m.mean(0)>.6),tr(m.mean(1)>.6);print(X,Y);assert len(X)==C and len(Y)==R
    for y0,y1 in Y:
        for x0,x1 in X:O.append(np.asarray(Image.fromarray(a[y0:y1,x0:x1].astype('u1')).resize((128,128),Image.LANCZOS)))
    return O
def une(t,n=10):   # disimula la unión izquierda-derecha y arriba-abajo
    t=t.astype('f4')
    for _ in(0,1):
        L=t[:,:n].copy();R=t[:,-n:].copy();w=np.linspace(.5,0,n)[None,:,None]
        t[:,:n]=L*(1-w)+R[:,::-1]*w;t[:,-n:]=R*(1-w[:,::-1])+L[:,::-1]*w[:,::-1];t=t.transpose(1,0,2)
    return t.clip(0,255).astype('u1')
B=celdas(A[1],2,2);C=celdas(A[2],3,2);B[3]=une(B[3]);C[0]=une(C[0])
S=Image.new('RGB',(128*6,128))
for i,t in enumerate(B+C[:2]):S.paste(Image.fromarray(t),(i*128,0))
S.save('juego/img/tex_rocas.webp',quality=92,method=6)
V=Image.new('RGBA',(4*36,34));b=C[1].astype('f4')
for i,t in enumerate(C[2:]):
    t=t.astype('f4');sat=t.max(-1)-t.min(-1);m=(sat>42) if i!=2 else (t.min(-1)>128)|((t.mean(-1)>112)&(sat<26)&(np.abs(t-b).max(-1)>34))
    m=nd.binary_closing(m,iterations=2);lab,n=nd.label(m);s=nd.sum(m,lab,range(1,n+1));m=np.isin(lab,np.where(s>14)[0]+1);m=nd.binary_dilation(m)
    if i==1:cobre=m
    if i==2:m=cobre   # la plata tiene la misma forma que el cobre
    y,x=np.where(m);p=np.dstack([t*m[...,None],m])[y.min():y.max()+1,x.min():x.max()+1];V.paste(red(p,34,round(34*p.shape[0]/p.shape[1])),(i*36+1,1))
V.save('juego/img/tex_vetas.webp',lossless=True)
