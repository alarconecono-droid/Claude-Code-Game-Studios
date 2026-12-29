# cuatro criaturas x cuatro poses sobre fondo azul gris con sombra en el suelo. Uso: python3 tools/recorta5.py hoja.jpg
import sys,json;sys.path.insert(0,'tools')
import numpy as np
from PIL import Image
from scipy import ndimage as nd
a=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype('f4');N=a.shape[0];K=N/1932
B=np.median(np.concatenate([a[:60].reshape(-1,3),a[:,:40].reshape(-1,3)]),0)
sm=nd.median_filter(a,(3,3,1));d=np.abs(sm-B).max(-1)
lum=sm.mean(-1);som=(sm[...,2]>sm[...,0]+7)&(lum<B.mean()+4)&(np.abs((sm[...,2]-sm[...,0])/(lum+1)-(B[2]-B[0])/B.mean())<.42)&(sm[...,1]<sm[...,2])
yy=(np.arange(N)/K)[:,None];piso=np.zeros((N,1),bool)
for y0,y1 in((330,470),(840,960),(1310,1440),(1790,1932)):piso|=(yy>y0)&(yy<y1)   # la sombra solo existe junto al suelo
som&=piso;bg=d<13;cam=bg|som;sem=np.zeros_like(bg);sem[0]=sem[-1]=1;sem[:,0]=sem[:,-1]=1
fuera=nd.binary_propagation(sem&cam,mask=cam)
lab,n=nd.label(d<9);s=nd.sum(d<9,lab,range(1,n+1));fuera|=np.isin(lab,np.where(s>60)[0]+1)
borde=nd.binary_dilation(fuera,iterations=2)&~fuera&(d<30)&(sm[...,2]>sm[...,0]+4);fuera|=borde
al=~fuera;lab,n=nd.label(al,np.ones((3,3)));s=nd.sum(al,lab,range(1,n+1));al[np.isin(lab,np.where(s<40)[0]+1)]=0
P=np.dstack([a/255*al[...,None],al]).astype('f4')
Z=dict(kobold=(112,[229,671,1217]),osario=(109,[228,684,1208]),ojerizo=(101,[240,694,1194]),setamor=(140,[243,670,1221]))
def red(box,W,H):
    q=np.pad(P,((400,400),(400,400),(0,0)));b=tuple(v+400 for v in box)
    c=[np.asarray(Image.fromarray(q[...,i]).resize((W,H),Image.LANCZOS,box=b)) for i in range(4)]
    A=c[3].clip(0,1);C=np.dstack(c[:3])/np.maximum(A[...,None],1e-3);A=np.where(A>.5,1.,0);o=(np.dstack([C,A]).clip(0,1)*255).round().astype('u1');o[A==0]=0;return Image.fromarray(o)
for r,(k,(H,cx)) in enumerate(Z.items()):
    bb=[]
    for c in range(4):
        x0,x1=[int(v*K) for v in((0,490),(490,1000),(1000,1450),(1450,1932))[c]];y0,y1=int(r*N/4),int((r+1)*N/4)
        if k=='osario':y0-=int(8*K)
        if k=='kobold':y1-=int(8*K)
        m=al[y0:y1,x0:x1];Y,X=np.where(m);bb.append((X.min()+x0,Y.min()+y0,X.max()+x0+1,Y.max()+y0+1))
    x0,y0,x1,y1=bb[0];e=(y1-y0)/H;W=round((x1-x0)/e);red((x0,y0,x0+W*e,y1),W,H).save(f'juego/img/mon_{k}.webp',lossless=True)
    F=[]
    for c in(1,2,3):
        b=bb[c];m=(b[0]+b[2])/2 if c==3 else cx[c]*K+(x0+x1)/2-cx[0]*K
        base=b[3] if c==3 else max(y1,b[3]) if k!='ojerizo' else y1
        w=2*int(np.ceil(max(m-b[0],b[2]-m)/e));h=int(np.ceil((base-b[1])/e));F.append(red((m-w/2*e,base-h*e,m+w/2*e,base),w,h))
    hh=max(f.height for f in F);S=Image.new('RGBA',(sum(f.width+2 for f in F),hh));x=0;R=[]
    for t,f in zip('ahd',F):S.paste(f,(x,hh-f.height));R+=[[t,x,f.width]]*(2 if t=='a' else 1);x+=f.width+2
    S.save(f'juego/img/mon_{k}_p.webp',lossless=True);print(f"SPX.{k}={{w:{W},h:{H},m:'{'r' if k=='ojerizo' else 'c'}',u:'img/mon_{k}.webp',ru:'img/mon_{k}_p.webp',rh:{hh},r:{json.dumps(R,separators=(',',':'))}}};",[f.size for f in F])
