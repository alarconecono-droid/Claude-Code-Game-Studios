import sys;sys.path.insert(0,'tools')
import numpy as np,json
from PIL import Image
from scipy import ndimage as nd
from multiprocessing import Pool
U='originales/'
L={'aren':('55865570',150),'lia':('8ca60e69',150),'bastian':('54759900',153),'yako':('34f646b2',152),'luc':('30d2d4e3',155)}
HM={'aren':[(722,1004),(2026,909)],'lia':[(441,697),(378,556),(371,613),(1263,759),(2288,764),(2155,934)],'yako':[(2477,811),(2520,842)],'luc':[(627,868),(1920,967),(2000,982)]}
def haz(t):
    k,(f,H)=t; a=np.asarray(Image.open(U+f+'-image.png').convert('RGB')).astype('f4')
    M=np.median(a[:200].reshape(-1,3),0); s=a.max(-1)-a.min(-1); l=a.mean(-1); warm=a[...,0]-a[...,2]
    d=np.abs(a-M).max(-1)
    gris=(l>62)&(s<34)&(d<78)
    if k=='luc':
        gris&=(warm>-6)
        g=np.zeros_like(gris); g[480:700,835:1062]=1; gris|=g&(l>105)&(s<80)&(a[...,1]>=a[...,0]-6)
    sem=nd.binary_propagation(d<14,mask=gris); 
    sem0=np.zeros_like(sem); sem0[0]=sem0[-1]=1; sem0[:,0]=sem0[:,-1]=1
    bg=nd.binary_propagation(sem0,mask=gris|(d<20))
    # huecos encerrados: mismo gris cálido del fondo (la armadura es gris fría)
    h=nd.binary_opening(gris&(warm>0)&(d<62)&~bg,iterations=2); lab,n=nd.label(h)
    if n:
        ar=np.array(nd.sum(h,lab,range(1,n+1))); hm=np.array(nd.mean(warm,lab,range(1,n+1))); cm=nd.center_of_mass(h,lab,range(1,n+1))
        ok=[q+1 for q,(y,x) in enumerate(cm) if any(abs(x-X)<4 and abs(y-Y)<4 for X,Y in HM.get(k,[]))]; assert len(ok)==len(HM.get(k,[])),(k,ok); bg|=nd.binary_propagation(np.isin(lab,ok),mask=gris&(d<70)&(warm>-5))
    # halo morado oscuro pegado al borde: solo tres pasos hacia adentro y nunca el contorno negro
    borde=nd.binary_dilation(bg,iterations=3)&~bg&(l>48)&(s<40)&(d<95); bg|=borde
    if k=='luc':  # el brillo se come la punta del báculo: se toma de la pose de al lado, que es igual
        dx=394; Y,X=slice(520,690),slice(538,622); D=slice(538+dx,622+dx); a[Y,D]=a[Y,X]; bg[Y,D]=bg[Y,X]
    al=~bg; lab,n=nd.label(al); ar=np.array(nd.sum(al,lab,range(1,n+1))); gr=np.where(ar>9000)[0]+1
    al&=np.isin(lab,np.where(ar>60)[0]+1)
    B=sorted([(sl[1].start,i) for i,sl in enumerate(nd.find_objects(lab),1) if i in gr]); assert len(B)==6,(k,len(B),ar[ar>2000])
    obj=nd.find_objects(lab); e=(obj[B[5][1]-1][0].stop-obj[B[5][1]-1][0].start)/H; O=[]
    for x,i in B:
        sl=obj[i-1]; y0,y1,x0,x1=sl[0].start,sl[0].stop,sl[1].start,sl[1].stop; m=al[y0:y1,x0:x1]&((lab[y0:y1,x0:x1]==i)|(lab[y0:y1,x0:x1]==0)|(ar[lab[y0:y1,x0:x1]-1]<9000))
        w,h_=round((x1-x0)/e),round((y1-y0)/e); r=a[y0:y1,x0:x1]
        c=[np.asarray(Image.fromarray((r[...,q]*m).astype('f4')).resize((w,h_),Image.LANCZOS)) for q in range(3)]; A=np.asarray(Image.fromarray(m.astype('f4')).resize((w,h_),Image.LANCZOS))
        o=np.dstack([np.dstack(c)/np.maximum(A[...,None],1e-3),np.where(A>.5,255,0)]).clip(0,255).round().astype('u1'); o[A<=.5]=0; O.append(Image.fromarray(o))
    W=max(i.width for i in O)+2; HH=max(i.height for i in O)+1; S=Image.new('RGBA',(W*6,HH))
    for q,i in enumerate(O): S.alpha_composite(i,(q*W+(W-i.width)//2,HH-i.height))
    S.save(f'juego/img/pose_{k}.webp',lossless=True); return k,W,HH
if __name__=='__main__':
    R=Pool(4).map(haz,L.items()); print(R)
    o=Image.new('RGBA',(1300,sum(r[2] for r in R)),(120,60,150,255));y=0
    for k,w,h in R:o.alpha_composite(Image.open(f'juego/img/pose_{k}.webp'),(0,y));y+=h
    o.save('cap/poses.png')
