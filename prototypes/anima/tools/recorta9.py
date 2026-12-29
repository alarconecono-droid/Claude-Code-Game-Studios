# Efectos de habilidades: 18 animaciones de 6 cuadros y 24 emblemas. Uso: python3 tools/recorta9.py carpeta
import sys,json,numpy as np
from PIL import Image
from scipy import ndimage as nd
U=sys.argv[1];O={}
def limpia(a,oscuro=False,gan=1.9):
    a=a.astype('f4');H,W=a.shape[:2];bd=np.concatenate([a[:4].reshape(-1,3),a[-4:].reshape(-1,3),a[:,:3].reshape(-1,3),a[:,-3:].reshape(-1,3)])
    G=np.median(bd,0);d=a-G;x=np.max(d/(255-G),-1);al=np.clip((x-.035)*gan,0,1)
    if oscuro:
        ad=np.abs(d).max(-1);D=(ad>38)|(d.mean(-1)<-14);D=nd.binary_closing(np.pad(D,8),iterations=3)[8:-8,8:-8];D=nd.binary_fill_holes(D);D=nd.binary_opening(D,iterations=1);al=np.where(D,1,al)
    col=np.where((al>=.99)[...,None]&(np.abs(d).max(-1)>0)[...,None],np.where((x*gan>=1)[...,None],a,a),G+d/np.maximum(x[...,None]*gan if False else al[...,None],.1)).clip(0,255)
    al[:3]=0;al[-3:]=0
    lb,n=nd.label(al>.08);t=nd.sum(al,lb,range(n+1));al=np.where((t<5)[lb]&(lb>0),0,al);al=np.where(al<.08,0,al)
    return np.dstack([col*al[...,None],al*255])
def red(p,k):
    H,W=round(p.shape[0]*k),round(p.shape[1]*k);z=np.dstack([np.asarray(Image.fromarray(p[...,q].astype('f4')).resize((W,H),Image.LANCZOS)) for q in range(4)]);A=z[...,3].clip(0,255);o=np.dstack([(z[...,:3]*255/np.maximum(A[...,None],1)).clip(0,255),np.where(A<10,0,A)]).round().astype('u1');o[o[...,3]==0]=0;return o
def guarda(n,F,q=86):
    A=np.max([f[...,3] for f in F],0);y,x=np.where(A>24);b=np.s_[y.min():y.max()+1,x.min():x.max()+1];F=[f[b] for f in F];S=np.concatenate(F,1);Image.fromarray(S).save(f'juego/img/sk_{n}.webp',quality=q,method=6,alpha_quality=90);O[n]=[F[0].shape[1],F[0].shape[0],len(F)]
def hoja(f,N,osc):
    a=np.asarray(Image.open(f'{U}/{f}').convert('RGB'))
    for r,n in enumerate(N):guarda(n,[red(limpia(a[r*126+3:(r+1)*126-1,c*224:(c+1)*224],n in osc),1) for c in range(6)])
hoja('cf078f07-image.jpg',['corte','danza','tierra','sombra','agua','meteoro'],{'tierra','sombra','meteoro'})
hoja('78aee35d-image.jpg',['fuego','ardor','hielo','rayo','cura','domo'],{'hielo'})
a=np.asarray(Image.open(f'{U}/d2aa4b31-image.png').convert('RGBA')).astype('f4');k=.5
def celda(r,x0,x1):
    s=a[r*252+4:(r+1)*252-4,int(x0):int(x1)].copy();s[s[...,3]<26]=0;lb,n=nd.label(s[...,3]>40);t=np.bincount(lb.ravel());m=(t[lb]>26)&(lb>0);m=nd.binary_dilation(m,iterations=3);s[~m]=0;s[...,:3]*=s[...,3:]/255;return red(s,k)
c=[0,448,895,1790,2239,2688];F=[]
for i in range(5):
    q=celda(0,c[i],c[i+1]);z=np.zeros((q.shape[0],448,4),'u1');x=np.where(q[...,3].max(0)>30)[0];w=q[:,x.min():x.max()+1];z[:,:min(448,w.shape[1])]=w[:,:448];F.append(z)
guarda('haz',F)
for r,n in enumerate(['veneno','zarza','negro','juicio','onda'],1):guarda(n,[celda(r,i*448,(i+1)*448) for i in range(6)])
a=np.asarray(Image.open(f'{U}/43eebf4e-image.jpg').convert('RGB'));N='fuego escudo viento arcano cura piedra bola hielo rayo corte tierra agua sombra veneno juicio danza meteoro drena carga portal estrella escarcha grito orbe'.split()
C=[]
for i,n in enumerate(N):
    r,c=divmod(i,6);p=red(limpia(a[r*187+6:r*187+166,c*224+2:c*224+222],n in('piedra','tierra','sombra','veneno','meteoro','danza')),.72)
    y,x=np.where(p[...,3]>30);p=p[y.min():y.max()+1,x.min():x.max()+1];z=np.zeros((118,150,4),'u1');h,w=p.shape[:2];h=min(h,118);w=min(w,150);z[(118-h)//2:(118-h)//2+h,(150-w)//2:(150-w)//2+w]=p[:h,:w];C.append(z)
Image.fromarray(np.concatenate([np.concatenate(C[r*6:r*6+6],1) for r in range(4)],0)).save('juego/img/sk_emblemas.webp',quality=88,method=6)
open('mod/z_efectos_d.js','w').write('/* medidas de tools/recorta9.py: ancho, alto y cuadros */\nconst SKFX='+json.dumps(O,separators=(',',':'))+',SKEM='+json.dumps(N)+';\n')
S=Image.new('RGB',(1400,18*132+480),'#6f8a78');y=0
for n in O:
    i=Image.open(f'juego/img/sk_{n}.webp').convert('RGBA');S.paste(i,(0,y),i);y+=132
i=Image.open('juego/img/sk_emblemas.webp').convert('RGBA');S.paste(i,(0,y),i);S.save('cap/z9.png')
