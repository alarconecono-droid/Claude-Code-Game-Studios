# magenta → transparente, sin borde rosado, y reducido a la altura de las criaturas del juego
import sys,numpy as np
from PIL import Image
from scipy import ndimage as nd
U='originales/'
L={'bruma':('dc794502',122),'gotagel':('fe21b21c',106),'plumin':('983836ab',138),'ascuin':('15bb79e6',122),'brotin':('9b195f33',128),'gotin':('96088f08',128)}
for k,(f,H) in L.items():
    a=np.asarray(Image.open(U+f+'-image.jpg').convert('RGB')).astype(float)/255
    m=np.minimum(a[...,0],a[...,2])-a[...,1]
    bg=m>.86; zona=nd.binary_propagation(bg,mask=m>.3); zona=nd.binary_dilation(zona,iterations=3)
    al=np.where(zona,1-np.clip((m-.1)/.8,0,1),1.0); al[bg]=0
    M=np.array([1,0,1.]); c=np.where(al[...,None]>.02,(a-(1-al[...,None])*M)/np.maximum(al[...,None],.02),0); c=np.clip(c,0,1)
    al=np.where(al<.25,0,al)
    lab,n=nd.label(al>0); s=nd.sum(al>0,lab,range(1,n+1)); al[np.isin(lab,[i+1 for i,v in enumerate(s) if v<150])]=0
    y,x=np.where(al>.3); y0,y1,x0,x1=y.min(),y.max()+1,x.min(),x.max()+1
    c,al=c[y0:y1,x0:x1],al[y0:y1,x0:x1]; W=round(H*(x1-x0)/(y1-y0))
    p=np.dstack([c*al[...,None],al]); ch=[np.asarray(Image.fromarray(p[...,i].astype('f4')).resize((W,H),Image.BOX if k in('bruma',) else Image.LANCZOS)) for i in range(4)]
    A=np.clip(ch[3],0,1); C=np.dstack(ch[:3])/np.maximum(A[...,None],1e-3); A=np.where(A>.5,1.0,0)
    o=(np.clip(np.dstack([C,A]),0,1)*255).round().astype('u1'); o[A==0]=0
    Image.fromarray(o).save(f'mon/mon_{k}.webp',lossless=True); print(k,W,H)
