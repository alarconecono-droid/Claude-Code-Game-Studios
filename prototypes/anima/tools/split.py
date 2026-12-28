import re,base64,os,hashlib,json
src='work/index.html';L=open(src).read().split('\n');out='pub';os.makedirs(out+'/img',exist_ok=True)
files={}
def saca(n,nom):
    def f(m):
        name=nom(L0[max(0,m.start()-60):m.start()],len(files));p='img/%s.%s'%(name,m[1]);assert p not in files,p
        d=base64.b64decode(m[2],validate=True);files[p]=hashlib.sha256(d).hexdigest();open(out+'/'+p,'wb').write(d);return p
    L0=L[n];L[n]=re.sub(r'data:image/([a-z]+);base64,([A-Za-z0-9+/=]+)',f,L0)
ln=lambda t:[i for i,l in enumerate(L) if l.startswith(t)][0]
key=lambda pre:lambda b,i:pre+re.findall(r'"(\w+)": "$',b)[0]
saca(ln('const ATLAS='),lambda b,i:'atlas_%02d'%i)
n=ln('const FXP=');saca(n,lambda b,i:'efectos_1');L[n]=L[n].replace(',FXU="',';let FXU="')
n=ln('const FXN=');saca(n,lambda b,i:'efectos_2');L[n]=L[n].replace(',FXNU="',';let FXNU="')
saca(ln('const RECU='),key('recuerdo_'));saca(ln('const EQ27='),key('equipo_'));saca(ln('const AN27='),key('anima_'))
s='\n'.join(L);assert 'let FXU=' in s and 'let FXNU=' in s
def r(a,b):
    global s;assert s.count(a)==1,a[:60];s=s.replace(a,b)
r("async function loadATL(){","""/* El arte vive en img/. Se descarga una vez y se usa como blob: así el lienzo puede leer sus píxeles */
const espera=ms=>new Promise(r=>setTimeout(r,ms));
async function bajaArte(u){for(let i=0;;i++){try{const r=await fetch(u);if(!r.ok)throw new Error(u+' '+r.status);const b=await r.blob();if(!b.size)throw new Error(u+' vacío');return URL.createObjectURL(b)}catch(e){if(i>=3)throw e;await espera(400*2**i)}}}
async function traeArte(){const Q=[],pon=(o,k)=>Q.push([o[k],v=>o[k]=v]);ATLAS.forEach((_,i)=>pon(ATLAS,i));for(const o of[RECU,EQ27,AN27])for(const k in o)pon(o,k);Q.push([FXU,v=>FXU=v],[FXNU,v=>FXNU=v]);
 const el=$('#load'),n=Q.length;let k=0,j=0;const una=async()=>{while(j<n){const[u,fn]=Q[j++];fn(await bajaArte(u));el.textContent='Tejiendo el mundo… '+Math.round(++k/n*100)+' %'}};await Promise.all(Array.from({length:8},una));el.textContent='Despertando a las ánimas…';await espera(30)}
function falloArte(e){console.error(e);const el=$('#load');el.innerHTML='<div style="text-align:center;padding:24px"><p>No se pudo cargar el juego. Revisa tu conexión. Tu partida está a salvo.</p><button class="big">Intentar otra vez</button></div>';el.querySelector('button').onclick=()=>location.reload()}
async function loadATL(){""")
r("setTimeout(async()=>{await loadATL();","setTimeout(async()=>{try{await traeArte()}catch(e){return falloArte(e)}await loadATL();")
open(out+'/index.html','w').write(s)
json.dump(files,open('files.json','w'))
t=s.replace("window.__anima={get meta()","window.__cargar=()=>load();window.__anima={get meta()");os.makedirs('t_pub',exist_ok=True);open('t_pub/index.html','w').write(t)
print(len(files),'archivos',sum(os.path.getsize(out+'/'+p) for p in files),'bytes; index',len(s.encode()),'data: restantes',s.count('data:image'))
