# Bestiario nuevo: 12 láminas de 5 filas x 4 poses (reposo, ataque, golpe, derrota). Uso: python3 tools/recorta8.py carpeta n  (n = lámina 0..11)
import sys,json,numpy as np
from PIL import Image
from scipy import ndimage as nd
U=sys.argv[1]
# archivo, primer número, sufijo, cortes de columna (en ancho 2000), inicio por fila si hay rótulo
L=[('0ed31528',1,'',[250,620,1035,1400,1760]),('42175492',1,'b',[60,505,1042,1520,1960]),
('592dde5c',6,'',[190,570,1030,1450,1830]),('b2e0b6b1',6,'b',[350,663,1021,1345,1720]),
('057943c9',11,'',[390,735,1150,1530,1900]),('057a7d25',11,'b',[280,625,1090,1385,1730]),
('6dfc0b7c',16,'',[403,690,1040,1322,1620]),('2253903f',16,'b',[470,830,1240,1570,1960]),
('f3c2a867',21,'',[340,655,1040,1345,1700]),('e2583712',26,'',[400,697,1026,1318,1620]),
('6040aa97',31,'',[348,722,1160,1535,1920]),('bf9b7176',36,'',[90,510,1050,1500,1950])]
def lam(n):
    f,n0,suf,X=L[n];a=np.asarray(Image.open(f'{U}/{f}-image.jpg').convert('RGB')).astype('f4');Hh,Ww=a.shape[:2];k=Ww/2000
    # fondo suave: mediana de lo que se parece al fondo, por bloques
    med=np.median(a[::7,::7].reshape(-1,3),0);d0=np.abs(a-med).max(-1);m0=(d0<16).astype('f4')
    q=8;w=nd.gaussian_filter(m0[::q,::q],8)+1e-4;bg=np.dstack([np.asarray(Image.fromarray(nd.gaussian_filter((a[...,c]*m0)[::q,::q],8)/w).resize((Ww,Hh),Image.BILINEAR)) for c in range(3)])
    D=a-bg;ab=np.abs(D).max(-1);ds=np.abs(np.dstack([nd.gaussian_filter(D[...,c],.9) for c in range(3)])).max(-1)
    # fondo: zonas amplias iguales al fondo (también los huecos entre rayos o entre patas)
    igual=nd.binary_opening(ds<8,iterations=1);lb,z=nd.label(igual);t=np.bincount(lb.ravel());t[0]=0;fondo=(t>110)[lb]
    m=~fondo&(ds>=6)
    if len(X)==5:
        m[:, :int(X[0]*k)]=0;m[:,int(X[4]*k):]=0
    if n==3:m[int(880*k):,:int(388*k)]=0
    if n==10:m[:int(690*k),:int(385*k)]=0;m[int(890*k):,:int(385*k)]=0
    m=nd.binary_opening(m,np.ones((3,3)));fuerte=m
    # filas: valles de ocupación cerca de k*225
    occ=m[:, int(X[0]*k):int(X[4]*k)].sum(1);occ=nd.uniform_filter1d(occ.astype('f4'),9);Y=[0]
    for r in range(1,5):
        c=int(r*223*k);v=int(26*k);Y.append(c-v+int(occ[c-v:c+v].argmin()))
    Y.append(Hh)
    for x in X:fuerte[:,int(x*k)-1:int(x*k)+1]=0
    lb,z=nd.label(fuerte,np.ones((3,3)))
    for i,o in enumerate(nd.find_objects(lb)):
        if o[0].stop-o[0].start>1.12*225*k:
            for y in Y[1:5]:fuerte[y,:]&=lb[y,:]!=i+1
    lab,q=nd.label(fuerte,np.ones((3,3)));ob=nd.find_objects(lab);cm=nd.center_of_mass(np.ones_like(lab),lab,range(1,q+1));ar=nd.sum(fuerte,lab,range(1,q+1))
    XX=[int(x*k) for x in X];cel={}
    for i in range(q):
        if ar[i]<14:continue
        y,x=cm[i];r=np.searchsorted(Y,y,'right')-1;c=np.searchsorted(XX,x,'right')-1
        if 0<=r<5 and 0<=c<4:cel.setdefault((r,c),[]).append(i+1)
    R={}
    for r in range(5):
        P=[]
        for c in range(4):
            ids=cel[(r,c)];y0=max(0,min(ob[i-1][0].start for i in ids)-6);y1=min(Hh,max(ob[i-1][0].stop for i in ids)+6);x0=max(0,min(ob[i-1][1].start for i in ids)-6);x1=min(Ww,max(ob[i-1][1].stop for i in ids)+6)
            sl=np.s_[y0:y1,x0:x1];M=np.isin(lab[sl],ids);otro=(lab[sl]>0)&~M
            I=a[sl];G=bg[sl];dd=I-G;F=fondo[sl]
            neg=(n0+r,suf) in((8,''),(8,'b'),(18,'b'))
            if neg:  # cuerpos del mismo tono que el fondo: se cierra el contorno y se rellena
                t=9 if suf else 7;N=np.pad(M,24);N=nd.binary_closing(N,nd.generate_binary_structure(2,1),iterations=t);N=nd.binary_fill_holes(N);N=nd.binary_opening(N,iterations=2)[24:-24,24:-24]&~otro;M=M|N;F=F&~N
            ad=np.abs(dd).max(-1);duro=(ad>44)|(dd.mean(-1)<-20);muro=nd.binary_closing(np.pad(duro,8),iterations=3)[8:-8,8:-8]
            # resplandor y humo: lo que se alcanza desde fuera sin cruzar un contorno
            hal=nd.binary_propagation(nd.binary_dilation(F)|otro,mask=~muro);C=M&~hal
            if neg:C|=N
            C|=duro&M;al=np.clip(np.max(dd/np.maximum(255-G,1),-1)*1.9,0,1);al=np.where(C,1,np.where(M&(dd.max(-1)>9),al,0))
            col=np.where(C[...,None],I,np.clip(G+dd/np.maximum(al[...,None],.12),0,255))
            # sombra: oscuro, tono de fondo, sin contorno, pegada al suelo
            if neg:  # la sombra suelta bajo los que flotan
                lb,nn=nd.label(al>.2)
                for j,o in enumerate(nd.find_objects(lb)):
                    if o[0].start>(y1-y0)*.8 and c<3 and o[1].stop-o[1].start>2.2*(o[0].stop-o[0].start):al[lb==j+1]=0
                P.append((np.dstack([col*al[...,None],al*255]),y0,x0));continue
            hh=y1-y0;yy=np.arange(hh)[:,None];sat=I.max(-1)-I.min(-1);som=(I.max(-1)<G.max(-1)-4)&(np.abs((I/np.maximum(G,1))-(I/np.maximum(G,1)).mean(-1,keepdims=True)).max(-1)<.13)&(yy>hh*.72)
            g1=nd.gaussian_filter(I.mean(-1),1);som&=nd.gaussian_gradient_magnitude(I.mean(-1),1.2)<3.2;som=nd.binary_opening(som,np.ones((3,7)));lb,nn=nd.label(som)
            for j in range(1,nn+1):
                z=lb==j;hz=np.ptp(np.where(z)[0])+1;wz=np.ptp(np.where(z)[1])+1
                if z.sum()>90 and wz>1.6*hz: al=np.where(nd.binary_dilation(z,iterations=2)&(I.max(-1)<G.max(-1)-2)&(ad<24),0,al)
            P.append((np.dstack([col*al[...,None],al*255]),y0,x0))
        R[r]=P
    return n0,suf,R
def red(p,k):
    H,W=max(1,round(p.shape[0]*k)),max(1,round(p.shape[1]*k));z=np.dstack([np.asarray(Image.fromarray(p[...,q].astype('f4')).resize((W,H),Image.LANCZOS)) for q in range(4)]);al=z[...,3].clip(0,255)
    o=np.dstack([(z[...,:3]*255/np.maximum(al[...,None],1)).clip(0,255),np.where(al>236,255,np.where(al<20,0,al))]).round().astype('u1');o[o[...,3]==0]=0;return o
def caja(o,u=60):
    y,x=np.where(o[...,3]>u);return o[y.min():y.max()+1,x.min():x.max()+1]
def ancla(i,p):  # desplazamiento horizontal en que el cuerpo del ataque calza con el reposo
    h=min(i.shape[0],p.shape[0]);A=np.where(i[...,3:]>200,i[...,:3].astype('f4'),0)[-h:];B=np.where(p[...,3:]>200,p[...,:3].astype('f4'),0)[-h:];A=A.sum(-1);B=B.sum(-1)
    F=np.fft.rfft(A,2048,1);G=np.fft.rfft(B,2048,1);c=np.fft.irfft((np.conj(F)*G).sum(0),2048);n=np.sqrt(nd.uniform_filter1d(np.concatenate([(B**2).sum(0),np.zeros(2048-B.shape[1])]),i.shape[1]//2*2+1,mode='constant')+1)
    s=np.arange(-i.shape[1]//2,p.shape[1]-i.shape[1]//3);return int(s[np.argmax([c[t%2048] for t in s])])
OUT={}
if __name__=='__main__':
    n=int(sys.argv[2]);n0,suf,R=lam(n)
    for r in range(5):
        kk=f'z{n0+r:02d}{suf}';P=R[r];k=.64 if suf else .52
        if not suf and n>=8:k=.57
        o=[caja(red(p[0],k)) for p in P];i=o[0];Image.fromarray(i).save(f'juego/img/mon_{kk}.webp',quality=90,method=6,alpha_quality=100)
        F=[];cx=i.shape[1]/2
        for j,p in enumerate(o[1:]):
            if j==0:
                s=ancla(i,p);c=s+cx;half=int(np.ceil(max(c,p.shape[1]-c)));z=np.zeros((p.shape[0],2*half,4),'u1');x=int(round(half-c));x=max(0,min(x,2*half-p.shape[1]));z[:,x:x+p.shape[1]]=p;p=z
            F.append(p)
        rh=max(f.shape[0] for f in F);W=sum(f.shape[1]+2 for f in F);S=np.zeros((rh,W,4),'u1');x=0;q=[]
        for t,f in zip('ahd',F):
            S[rh-f.shape[0]:,x:x+f.shape[1]]=f;q.append([t,x,f.shape[1]]);x+=f.shape[1]+2
        Image.fromarray(S).save(f'juego/img/mon_{kk}_p.webp',quality=88,method=6,alpha_quality=100)
        OUT[kk]=dict(w=i.shape[1],h=i.shape[0],rh=rh,r=[q[0],q[0],q[1],q[2]])
    json.dump(OUT,open(f'falta/z{n}.json','w'));print(n,'ok')
