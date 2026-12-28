# recorte de criaturas (fondo magenta o verde), con la pose de golpe alineada a la normal
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from multiprocessing import Pool
U='originales/'
L={'llamin':('b8f34eca','de3be517',122),'lucela':('f2032803','fccb13dc',128),'aurelia':('54f71ae5','0c712363',164),'polilla':('15a445be',None,140),
'glacial':('6049b5e9','b161c554',136),'musgel':('43c5686d','682b2a7b',124),'hongo':('a011a43d','8bCC',128),'ondino':('785b09b9','2ef49166',144),
'ventisca':('2a0e029d','90e7d100',166),'gelaton':('50734426','362e07a5',200)}
L['hongo']=('a011a43d','b378ef25',128)
def key(f):
    a=np.asarray(Image.open(U+f+'-image.jpg').convert('RGB')).astype('f4')/255
    v=a[5,5]; verde=v[1]>.5
    m=(a[...,1]-np.maximum(a[...,0],a[...,2])) if verde else np.minimum(a[...,0],a[...,2])-a[...,1]
    M=np.median(a[:40].reshape(-1,3),0); top=(M[1]-max(M[0],M[2])) if verde else min(M[0],M[2])-M[1]
    m=m/top; bg=m>.86
    z=nd.binary_dilation(nd.binary_propagation(bg,mask=m>.22),iterations=3)
    al=np.where(z,1-np.clip((m-.08)/.84,0,1),1.0); al[bg]=0
    c=np.where(al[...,None]>.02,(a-(1-al[...,None])*M)/np.maximum(al[...,None],.02),0).clip(0,1)
    al=np.where(al<.66,0,al)            # los halos difuminados no pasan
    lab,n=nd.label(al>0); s=nd.sum(al>0,lab,range(1,n+1)); al[np.isin(lab,np.where(np.array(s)<150)[0]+1)]=0
    return np.dstack([c*al[...,None],al]).astype('f4')
def calido(p):  # luz dorada: quita el rosa que deja el magenta a través del cristal
    A=np.maximum(p[...,3:],1e-3); c=p[...,:3]/A; m=np.minimum(c[...,0],c[...,2])-c[...,1]; t=m>.05
    g=np.where(t,np.maximum(c[...,1],.8*c[...,0]),c[...,1]); b=np.where(t,np.minimum(c[...,2],.72*g),c[...,2])
    return np.dstack([np.dstack([c[...,0],g,b])*p[...,3:],p[...,3]]).astype('f4')
def red(p,box,W,H,f):
    x0,y0,x1,y1=box; P=400; q=np.pad(p,((P,P),(P,P),(0,0)))
    ch=[np.asarray(Image.fromarray(q[...,i]).resize((W,H),Image.LANCZOS,box=(x0+P,y0+P,x1+P,y1+P))) for i in range(4)]
    A=ch[3].clip(0,1); C=np.dstack(ch[:3])/np.maximum(A[...,None],1e-3); A=np.where(A>.5,1.,0)
    o=(np.dstack([C,A]).clip(0,1)*255).round().astype('u1'); o[A==0]=0; Image.fromarray(o).save(f,lossless=True)
def bb(p):
    y,x=np.where(p[...,3]>.3); return x.min(),y.min(),x.max()+1,y.max()+1
def uno(t):
    k,(f,g,H)=t; Z=calido if k in('lucela','aurelia') else (lambda p:p); p=Z(key(f)); x0,y0,x1,y1=bb(p); e=(y1-y0)/H; W=round((x1-x0)/e); red(p,(x0,y0,x0+W*e,y1),W,H,f'mon/mon_{k}.webp')
    if g:
        q=Z(key(g)); a0,b0,a1,b1=bb(q); X=x0+W*e
        P=max(0,int(np.ceil(max(x0-a0,a1-X)/e))); T=max(0,int(np.ceil((y0-b0)/e)))
        red(q,(x0-P*e,y0-T*e,X+P*e,y1),W+2*P,H+T,f'mon/mon_{k}_g.webp')
        return k,W,H,(P,T,int(b1-y1))
    return k,W,H,None
if __name__=='__main__':
    for r in Pool(4).map(uno,L.items(),1):print(*r)
