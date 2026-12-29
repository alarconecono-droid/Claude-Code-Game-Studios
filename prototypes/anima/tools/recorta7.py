# carrera de los protagonistas. Uso: python3 tools/recorta7.py lia bastian ayla yako luc (5 hojas 6x4 con transparencia)
import sys,colorsys,numpy as np
from PIL import Image
from scipy import ndimage as nd
CW,CH=384,432
#      alto de pie en la hoja, alto en el juego, cuadros de lado (fila 3) y de espaldas (fila 4)
H={'lia':(330,150,[2,1],[1,3]),'bastian':(336,160,[2,3,6],[1,4]),'ayla':(357,150,[3,6,4,2],[1,5,3,5]),'yako':(351,156,[2,6],[1,4]),'luc':(346,158,[2,6,4,3],[1,3])}
T=[]
for f,(n,(h0,h1,lado,esp)) in zip(sys.argv[1:],H.items()):
    a=np.asarray(Image.open(f).convert('RGBA')).astype('f4');k=h1/h0;Q=[]
    for r,L in((2,lado),(3,esp)):
        cel=[]
        for i in L:
            # figura entera de la celda, aunque la punta de un arma asome a la vecina
            x0,y0=(i-1)*CW,r*CH;m=a[...,3]>128;lab,_=nd.label(m,np.ones((3,3)));sub=lab[y0:y0+CH,x0:x0+CW];v=np.bincount(sub.ravel());v[0]=0
            g=int(v.argmax());P=48;X=np.zeros((CH,CW+2*P,4),'f4');u0,u1=max(0,x0-P),min(a.shape[1],x0+CW+P)
            seg=a[y0:y0+CH,u0:u1].copy();ls=lab[y0:y0+CH,u0:u1];cerca=nd.binary_dilation(ls==g,iterations=26)
            ok=(ls==g)|np.isin(ls,[t for t in np.unique(ls[cerca]) if t and 12<(ls==t).sum()<4000])
            seg*=ok[...,None];X[:,u0-(x0-P):u1-(x0-P)]=seg;cel.append(X)
        b=max(np.where(c[...,3]>0)[0].max() for c in cel);Q+= [(c,b) for c in cel]
    F=[]
    for j,(c,b) in enumerate(Q):
        c=c[:b+1];pm=c.copy();pm[...,:3]*=pm[...,3:]/255
        w,h=round(c.shape[1]*k),round(c.shape[0]*k);z=np.dstack([np.asarray(Image.fromarray(pm[...,q]).resize((w,h),Image.LANCZOS)) for q in range(4)])
        al=z[...,3].clip(0,255);o=np.dstack([(z[...,:3]*255/np.maximum(al[...,None],1)).clip(0,255),np.where(al>128,255,0)]).round().astype('u1');o[o[...,3]==0]=0;F.append(o)
    m=np.zeros(F[0].shape[1],bool);top=min(np.where(f[...,3]>0)[0].min()-f.shape[0] for f in F)
    r=max(max(f.shape[1]/2-np.where(f[...,3]>0)[1].min(),np.where(f[...,3]>0)[1].max()+1-f.shape[1]/2) for f in F);W=2*int(np.ceil(r))+2;HH=-top+1
    S=Image.new('RGBA',(W*len(F),HH))
    for i,f in enumerate(F):
        p=Image.new('RGBA',(W,HH));p.paste(Image.fromarray(f),((W-f.shape[1])//2,HH-f.shape[0]));S.paste(p,(i*W,0))
    S.save(f'juego/img/corre_{n}.webp',lossless=True,method=6);T.append(S);print(n,W,HH,len(lado),len(esp))
M=Image.new('RGB',(max(t.width for t in T),sum(t.height for t in T)),'#557');y=0
for t in T:M.paste(t,(0,y),t);y+=t.height
M.save('cap/corre.png')
