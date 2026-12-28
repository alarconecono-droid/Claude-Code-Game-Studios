import sys;sys.path.insert(0,'tools')
from recorta3 import *
import recorta2 as r2
HOJA='c67c273f'
# clave: (archivo, columna, fila, alto en el juego)
D={'calabaza':('6d8bd3ce',3,1,150),'lodon':('b3c9b2f8',2,1,138),'explorador':('1763abcb',4,1,160),'tentaculin':('9601be25',1,1,140),'hojin':('f3f393cf',0,1,128),'setamor':('9cd5b1ce',4,0,140),'devorito':('de5aa5df',2,0,112),'nieblaI':('fd8ed240',1,0,215),'farola':('837c59d1',3,0,138),'devorador':('14acf543',0,0,215)}
CX=[(0,.217),(.217,.4),(.4,.6),(.6,.803),(.803,1)]; CX2=[(0,.2),(.2,.405),(.405,.599),(.599,.799),(.799,1)]
def golpe(c,f):
    global S
    h,w=S.shape[:2]; a,b=(CX2 if f else CX)[c]; q=np.zeros_like(S); y0,y1=(0,h//2) if not f else (h//2,h); q[y0:y1,int(a*w):int(b*w)]=S[y0:y1,int(a*w):int(b*w)]
    lab,n=nd.label(q[...,3]>.3); s=nd.sum(q[...,3]>.3,lab,range(1,n+1)); return q
def hazlo(t):
    k,(f,c,r,H)=t; p,q=key(f),golpe(c,r); A,B=cuerpo(p),cuerpo(q); x0,y0,x1,y1=bb(p); e=(y1-y0)/H; W=round((x1-x0)/e); red(p,(x0,y0,x0+W*e,y1),W,H,f'mon/mon_{k}.webp')
    ra=(A[4]/B[4])**.5; E=e/ra; cx=(B[0]+B[2])/2-((A[0]+A[2])/2-(x0+W*e/2))/ra; by=B[3]+(y1-A[3])/ra; a0,b0,a1,b1=bb(q)
    P=max(0,int(np.ceil(max((cx-W*E/2)-a0,a1-(cx+W*E/2))/E))); T=max(0,int(np.ceil((by-H*E-b0)/E)))
    red(q,(cx-(W/2+P)*E,by-(H+T)*E,cx+(W/2+P)*E,by),W+2*P,H+T,f'mon/mon_{k}_g.webp'); return k,W,H,'escala %.2f'%ra,P,T
def keyM(f):  # figura morada sobre magenta: solo cae el fondo casi puro
    a=np.asarray(Image.open(U+f+'-image.jpg').convert('RGB')).astype('f4')/255; M=np.median(a[:40].reshape(-1,3),0)
    d=np.abs(a-M).max(-1); bg=nd.binary_propagation(d<.12,mask=d<.42); bg|=d<.2
    z=nd.binary_dilation(bg,iterations=2); al=np.where(bg,0,1.); m=np.minimum(a[...,0],a[...,2])-a[...,1]
    al[z&(m>.45)]=0
    lab,n=nd.label(al>0); s=nd.sum(al>0,lab,range(1,n+1)); al[np.isin(lab,np.where(np.array(s)<400)[0]+1)]=0
    return np.dstack([a*al[...,None],al]).astype('f4')
if __name__=='__main__':
    S=key(HOJA)
    MO=('tentaculin','devorito','devorador')
    for r in Pool(4).map(hazlo,[i for i in D.items() if i[0] not in MO],1):print(*r)
    S=keyM(HOJA)
    for r in Pool(3).map(hazlo,[i for i in D.items() if i[0] in MO],1):print(*r)
