import sys;sys.path.insert(0,'tools')
from recorta2 import *
G={'ascuin':('15bb79e6','ac06cde0',122),'bruma':('dc794502','a8c7b595',122),'plumin':('983836ab','895fd156',138),'gotin':('96088f08','2c77f5ff',128),'brotin':('9b195f33','ef285ecc',128),'gotagel':('fe21b21c','b7cff5c0',106)}
def cuerpo(p):
    lab,n=nd.label(p[...,3]>.3); s=nd.sum(p[...,3]>.3,lab,range(1,n+1)); m=lab==np.argmax(s)+1; y,x=np.where(m); return x.min(),y.min(),x.max()+1,y.max()+1,int(m.sum())
def uno3(t):
    k,(f,g,H)=t; p,q=key(f),key(g); A,B=cuerpo(p),cuerpo(q); r=R.get(k,(A[4]/B[4])**.5)
    x0,y0,x1,y1=bb(p); e=(y1-y0)/H; W=round((x1-x0)/e); red(p,(x0,y0,x0+W*e,y1),W,H,f'mon/mon_{k}.webp')
    # golpe: misma escala de cuerpo, pies en el mismo suelo, cuerpo centrado en el mismo sitio
    E=e/r; cx=(B[0]+B[2])/2-((A[0]+A[2])/2-(x0+W*e/2))/r; by=B[3]+(y1-A[3])/r
    a0,b0,a1,b1=bb(q); P=max(0,int(np.ceil(max((cx-W*E/2)-a0,a1-(cx+W*E/2))/E))); T=max(0,int(np.ceil((by-H*E-b0)/E)))
    red(q,(cx-(W/2+P)*E,by-(H+T)*E,cx+(W/2+P)*E,by),W+2*P,H+T,f'mon/mon_{k}_g.webp')
    return k,A,B,'escala %.3f'%r,W,H,P,T
R=dict.fromkeys(G,1.0)
if __name__=='__main__':
    for r in Pool(4).map(uno3,G.items(),1):print(*r)
