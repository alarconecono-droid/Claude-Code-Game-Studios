import subprocess,numpy as np,os,sys
from scipy.signal import butter,sosfilt,fftconvolve,resample_poly
from concurrent.futures import ProcessPoolExecutor
B=os.path.abspath('dl/xa/package/public/sounds')+'/';SR=44100
D={'k':'impact-sounds/','o':'opengameart/','s':'sci-fi-sounds/','r':'rpg-audio/','f':'freesound/'}
R=np.random.default_rng(7);_c={}
def S(n,rate=1,ini=None,dur=None,rev=0):
    if n not in _c:
        a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',B+D[n[0]]+n[2:]+'.mp3','-ac','1','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,'f4').astype(float)
        assert len(a),n
        a=a/np.abs(a).max();i=np.argmax(np.abs(a)>.04);_c[n]=a[max(0,i-40):]
    a=_c[n]
    if ini is not None:a=a[int(ini*SR):]
    if dur:a=a[:int(dur*SR)].copy();q=min(len(a)//3,int(.12*SR));a[-q:]*=np.linspace(1,0,q)
    a=a.copy();a[:24]*=np.linspace(0,1,24)
    if rate!=1:a=np.interp(np.arange(0,len(a)-1,rate),np.arange(len(a)),a)
    a=a/(np.abs(a).max()+1e-9)
    return a[::-1] if rev else a
def filt(x,t,f,o=2):return sosfilt(butter(o,f,t,fs=SR,output='sos'),x)
def lp(x,f):return filt(x,'low',f)
def hp(x,f):return filt(x,'high',f)
def bp(x,a,b):return filt(x,'band',[a,b])
def T(d):return np.arange(int(d*SR))/SR
def sub(f0,f1,d,c=.06):t=T(d);f=f1+(f0-f1)*np.exp(-t/c);x=np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/(d/4.5));return np.tanh(x*1.6)*np.minimum(1,t/.002)*np.linspace(1,0,len(t))**.5
def ruido(d,f0,f1,at=.01,cae=4):
    n=int(d*SR);x=R.normal(size=n);o=np.zeros(n);H=max(48,min(1024,n//10));w=np.hanning(2*H)
    for i in range(0,n-2*H,H):
        k=i/n;f=f0*(f1/f0)**k;F=np.fft.rfft(x[i:i+2*H]*w);fr=np.fft.rfftfreq(2*H,1/SR);o[i:i+2*H]+=np.fft.irfft(F*np.exp(-(np.log2(np.maximum(fr,1)/f)/.8)**2))
    t=T(d)[:n];e=np.minimum(1,t/at)*np.exp(-np.maximum(0,t-at)*cae/d);o*=e*np.linspace(1,0,n)**.3;return o/np.abs(o).max()
def modal(fs,d,am=None):t=T(d);x=sum((am[i] if am else 1/(1+i*.5))*np.sin(2*np.pi*f*t+R.uniform(0,6))*np.exp(-t*(3+i*1.3)/d) for i,f in enumerate(fs));return x*np.minimum(1,t/.001)/np.abs(x).max()
mf=lambda m:440*2**((m-69)/12)
def voces(ms,d,tipo='coro',at=.08,n=5):
    t=T(d);x=np.zeros(len(t))
    for m in ms:
        for v in range(n):
            f=mf(m)*2**(R.normal(0,.075 if tipo=='coro' else .05)/12);ph=2*np.pi*f*t+(.09*np.sin(2*np.pi*R.uniform(4.6,5.8)*t+R.uniform(0,6))*f/110*np.minimum(1,t/.4));p0=R.uniform(0,6)
            for h in range(1,int(min(9000,f*30)/f)):
                q=f*h
                if tipo=='coro':a=(np.exp(-((q-700)/190)**2)+.65*np.exp(-((q-1120)/210)**2)+.3*np.exp(-((q-2650)/420)**2)+.35*np.exp(-(q/420)**2))/h**.35;x+=a*np.sin(ph*h+p0*h)
                elif tipo=='metal':x+=np.exp(-q/(500+2600*np.exp(-t*3.2)*np.minimum(1,t/.035)))/h**.35*np.sin(ph*h+p0*h)
                else:x+=np.exp(-q/2300)/h**.8*np.sin(ph*h+p0*h)
    r=min(.35,d*.35);x*=np.minimum(1,t/at)*np.minimum(1,(d-t)/r);return x/np.abs(x).max()
def cuerda(m,d=1.2):f=mf(m);t=T(d);x=sum(np.sin(2*np.pi*f*h*t)*np.exp(-t*(2.5+h*1.4)/d*1.3)/h**1.2 for h in range(1,9));return x/np.abs(x).max()
def sala(d,br,pre=.012):
    n=int((d+pre)*SR);o=[]
    for c in range(2):
        x=R.normal(size=n);t=T(d+pre)[:n];a=lp(x,br)*np.exp(-6.9*t/d);b=hp(x,br)*np.exp(-6.9*t/(d*.38))*.5;y=a+b;y[:int(pre*SR)]=0
        for _ in range(7):i=int(R.uniform(.006,.055)*SR);y[i]+=R.choice([-1,1])*R.uniform(2,5)
        o.append(hp(y,140)/np.sqrt((y**2).sum()))
    return o
def mezcla(capas,dur,rev=.3,cola=1.4,br=2600,sat=1.5,nivel=.9):
    """capas: (senal, t, ganancia, pan)"""
    n=int(dur*SR);m=np.zeros((2,n));w=np.zeros((2,n))
    for c in capas:
        x,t,g=c[:3];p=c[3] if len(c)>3 else 0;w_=c[4] if len(c)>4 else 1;i=int(t*SR);x=x[:n-i];l,r=np.cos((p+1)*np.pi/4)*1.414,np.sin((p+1)*np.pi/4)*1.414
        for j,z in enumerate((l,r)):m[j,i:i+len(x)]+=x*g*z;w[j,i:i+len(x)]+=x*g*z*w_
    ir=sala(cola,br);y=np.stack([m[j]+rev*fftconvolve(w[j]*.75+w[1-j]*.25,ir[j])[:n]*1.0 for j in(0,1)])
    y=y+.6*hp(y,250);y=hp(y,55);y=np.tanh(y/np.abs(y).max()*sat);f=int(.25*SR);y[:,-f:]*=np.linspace(1,0,f)**2;y[:,:16]*=np.linspace(0,1,16);return y/np.abs(y).max()*nivel
def G():
    g={}
    pum=lambda a=230,b=72,d=.17:sub(a,b,d,.028)
    tac=lambda f=3500,d=.05:ruido(d,f,f*.5,.001,5)
    def c(L,d=.8,rev=.2,cola=.5,br=4200,sat=1.7,n=.9):return mezcla(L,d,rev,cola,br,sat,n)
    pu=lambda r=1.15:S('k:impactPunch_heavy_001',r)
    g['espada']=lambda:c([(ruido(.13,2600,7200,.05,4),0,.45,-.3),(S('r:knifeSlice2',1.3,None,.3),.03,.8,.2),(S('k:impactMetal_light_001',1.0),.04,.55),(modal([2350,3520,5100],.35),.04,.22,.2),(pu(1.2),.035,.7),(pum(),.035,.5)])
    g['lanza']=lambda:c([(ruido(.1,1800,5200,.05,4),0,.5,-.3),(S('r:knifeSlice',1.4,.13,.22),.02,.6),(tac(4200),.035,.6),(S('k:impactPunch_medium_002',1.1),.035,.9),(pum(270,85,.13),.035,.5)],.7)
    g['arco']=lambda:c([(S('o:arrow-1',1.3,1.02,.16),0,.45,-.35),(S('o:wood_chop-4',1.2),.02,.9),(S('o:wood_chop-2',1.1),.02,.35,.2),(S('k:impactPunch_medium_001',1.25),.02,.7)],.6)
    g['cadena']=lambda:c([(S('o:chain-2',1.0),0,.5,-.35),(S('o:chain-4',1.05),.06,.5,.35),(S('k:impactMetal_medium_002',1.05),.03,.7),(pu(1.2),.03,.7),(pum(),.03,.45)],.8)
    g['baston']=lambda:c([(S('k:impactWood_heavy_001',1.1),0,1),(S('o:wood_chop-5',1.1),0,.45),(modal([1245,2090,3130],.3),.01,.25,.2),(pum(250,90,.12),0,.45)],.6)
    g['fuego']=lambda:c([(ruido(.5,1500,3800,.03,4.5),0,.8,-.2),(ruido(.4,4200,700,.01,4),.03,.6,.3),(S('s:explosionCrunch_002',1.35,None,.55),0,.6),(S('o:campfire-1',1.5,11.4,.45),.12,.4,.3),(pum(200,75,.2),0,.5)],.95)
    g['agua']=lambda:c([(S('o:splash-1',1.1),0,.8,-.2),(S('o:splash-4',1.2),0,.8),(S('o:splash-5',1.15,None,.4),.06,.45,.35),(pu(1.2),0,.5)],.85)
    g['planta']=lambda:c([(S('o:whip-1',1.2,None,.35),0,.8,-.25),(S('o:leaves-3',1.3,None,.4),.02,.45,.3),(S('o:twig_snap-1',1.1,None,.25),.02,.6),(S('k:impactPunch_medium_003',1.1),.02,.75)],.75)
    g['viento']=lambda:c([(ruido(.3,900,5200,.09,3.5),0,.9,-.45),(ruido(.28,5600,1300,.03,3.5),.1,.8,.45),(S('o:whoosh-5',1),.05,.4),(pu(1.3),.09,.5)],.75)
    g['tierra']=lambda:c([(S('k:impactMining_001',1.1),0,.95),(S('k:impactMining_003',1.3),.07,.55,.35),(S('k:impactMining_002',1.5),.14,.35,-.35),(ruido(.35,900,260,.004,4),0,.6),(pum(180,60,.24),0,.6)],.85)
    g['luz']=lambda:c([(modal([1568,2349,3136,4699],.6),0,.45,.25),(modal([2093,3136,6272],.45),.06,.35,-.3),(ruido(.25,3500,8500,.02,4),0,.35),(S('k:impactGlass_light_002',1.1),0,.45),(pu(1.3),0,.5)],.95,.3,.7)
    g['rayo']=lambda:c([(ruido(.09,6500,1800,.001,5),0,1),(ruido(.08,5000,1500,.001,5),.055,.75,-.35),(ruido(.1,4200,1000,.001,5),.12,.6,.35),(S('o:electric-1',1.3,2.5,.35),0,.5,.2),(pum(260,80,.18),0,.55)],.8)
    g['sombra']=lambda:c([(ruido(.35,2200,380,.02,4),0,.8,-.25),(S('o:magic-3',1.2,.1,.5),0,.5,.25),(S('k:impactSoft_heavy_001',1.1),.02,.9),(pum(170,62,.25),.02,.6)],.85)
    g['garra']=lambda:c([(S('r:knifeSlice',1.35,.13,.2),0,.7,-.4),(S('r:knifeSlice2',1.35,None,.2),.045,.65),(S('r:knifeSlice',1.2,.13,.2),.09,.6,.4),(pu(1.2),.03,.8)],.65)
    g['maza']=lambda:c([(pu(1.05),0,1),(S('k:impactPunch_medium_000',1.0),0,.6),(tac(2400,.04),0,.5),(S('k:impactPlank_medium_000',1.2,None,.3),0,.35),(pum(220,62,.22),0,.7)],.65)
    g['gel']=lambda:c([(S('o:squish-1',1.15,None,.4),0,.9),(S('o:splash-4',1.05),0,.7),(sub(110,260,.12,.05),.03,.4),(pu(1.3),0,.45)],.6)
    # capas de accion
    g['critico']=lambda:c([(tac(5200,.07),0,.9),(S('k:impactPunch_heavy_002',.95),0,1),(S('k:impactMetal_heavy_001',1.1),0,.6),(modal([1760,2637,3951],.4),.01,.3,.25),(ruido(.22,7500,2400,.002,4),.05,.6,-.3),(S('s:explosionCrunch_002',1.5,None,.4),0,.45),(pum(260,55,.28),0,.9)],.85,.22,.55)
    g['roto']=lambda:c([(S('k:impactGlass_heavy_001',.95),0,.9,-.2),(S('k:impactGlass_medium_002',1.1),.05,.7,.35),(S('k:impactGlass_light_001',1.2),.11,.55,-.35),(S('k:impactPlate_heavy_000',1.1),0,.7),(modal([2637,3951,5274],.5),.03,.25,.3),(pum(240,60,.25),0,.8)],.95,.25,.6)
    g['escudo']=lambda:c([(S('k:impactPlate_medium_002',1.05),0,.9),(modal([1320,2350,3520],.3),0,.3),(pum(220,90,.12),0,.4)],.55)
    g['debil']=lambda:c([(modal([1568,3136],.2),0,.6,-.15),(modal([2349,4698],.32),.075,.7,.15),(tac(5000,.03),.075,.2)],.55,.2)
    g['cura']=lambda:c([(cuerda(m,.55),i*.055,.5,-.35+i*.12) for i,m in enumerate([67,71,74,79,83,86])]+[(modal([2349,3136,4699],.6),.33,.25,.3)],1.15,.35,.7,5000,1.1)
    g['anima']=lambda:c([(ruido(.34,500,6000,.3,1.2),0,.7,-.3),(S('o:magic-2',1.3,None,.6),.1,.4,.3),(S('k:impactPunch_heavy_003',1.0),.33,.9),(S('s:explosionCrunch_002',1.3,None,.5),.33,.5),(ruido(.35,6500,1800,.003,4),.33,.6,.3),(modal([1175,1760,2349,3520],.7),.34,.35),(pum(240,60,.26),.33,.8)],1.35,.28,.7)
    g['encuentro']=lambda:c([(ruido(.24,600,5200,.21,1.2),0,.7,-.35),(S('k:impactPunch_heavy_001',1.05),.22,.9),(tac(4500,.05),.22,.6),(ruido(.2,5200,900,.03,3),.32,.6,.4),(S('k:impactMetal_heavy_001',1.15),.42,.7),(S('k:impactPunch_heavy_002',1.0),.42,.9),(modal([1480,2217,2960],.45),.42,.3),(pum(),.22,.6),(pum(250,58,.25),.42,.8)],1.2,.2,.5)
    def win():
        L=[]
        for ms,t,d in [([62,66,69],0,.1),([62,66,69],.13,.1),([62,66,69],.26,.1),([67,71,74],.39,.2),([66,69,73],.6,.17),([69,74,78],.8,.65)]:L+=[(voces(ms,d+.08,'metal',.008),t,.7),(voces([ms[0]-12],d+.08,'metal',.008),t,.4),(tac(3800,.04),t,.25)]
        return c(L+[(S('o:drum-2',1.1),t,.45) for t in(0,.13,.26,.39,.6,.8)]+[(modal([1175,1760,2349],.8),.8,.22,.3)],1.9,.22,.7,4500,1.4)
    g['victoria']=win
    g['logro']=lambda:c([(cuerda(m,.7),i*.06,.55,-.2+i*.1) for i,m in enumerate([69,74,78,81])]+[(modal([1760,2349,3520],.6),.18,.28,.2)],1.05,.3,.6,5000,1.1)
    g['muere']=lambda:c([(ruido(.42,5200,420,.01,3.2),0,.9,-.2),(S('o:magic-4',1.5,.3,.4),0,.4,.3),(sub(420,90,.35,.12),0,.4),(S('k:impactSoft_medium_001',1.0),0,.6)],.8)
    g['caida']=lambda:c([(S('k:impactSoft_heavy_001',1.0),0,.9),(S('k:impactPlank_medium_002',1.0,None,.3),.09,.45),(sub(330,80,.35,.14),0,.45),(S('r:cloth1',1.1),.03,.4)],.8)
    g['rugido']=lambda:c([(S('o:roar-4',.85),0,1),(S('o:roar-5',.8),.03,.6,.25),(pum(160,50,.35),0,.6),(ruido(.6,420,240,.05,3),0,.4)],1.3,.25,.7,3200)
    g['zas']=lambda:c([(ruido(.2,1300,5600,.1,4),0,.9,-.2),(ruido(.16,500,1500,.08,4),0,.35)],.4,.12,.3,5000,1.2,.8)
    g['conjuro']=lambda:c([(ruido(.35,900,5200,.2,2),0,.6,.25),(S('o:magic-2',1.45,None,.45),0,.55,-.2),(modal([1760,2637],.35),.12,.2)],.75,.25,.5,4500,1.2,.8)
    return g
def uno(k):
    global R;R=np.random.default_rng(sum(map(ord,k)));y=G()[k]();
    e=np.sqrt(np.convolve((y**2).mean(0),np.ones(4410)/4410,'same'));L=e.max();f=np.where(np.abs(y).max(0)>.006)[0][-1];y=y[:,:f+200]
    p=f'snd_wav/{k}.f32';y.T.astype('f4').tofile(p)
    mono=0;subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i',p]+(['-ac','1'] if mono else [])+['-c:a','libmp3lame','-q:a','5','-ar',str(SR),f'snd_wav/{k}.mp3'],check=True)
    P=np.abs(np.fft.rfft(y.mean(0)))**2;fr=np.fft.rfftfreq(y.shape[1],1/SR);P/=P.sum();i=np.argmax(np.abs(y).max(0)>.2)/SR
    t60=np.where(e>L*.03)[0][-1]/SR
    return f'{k:10} {y.shape[1]/SR:4.1f}s ataque {i:.3f} cola(-30dB) {t60:4.2f}s fuerza {L:.2f} <150Hz {P[fr<150].sum():.2f} 150-2k {P[(fr>=150)&(fr<2000)].sum():.2f} >2k {P[fr>=2000].sum():.3f} {os.path.getsize(f"snd_wav/{k}.mp3")//1024}KB'
if __name__=='__main__':
    ks=sys.argv[1:] or list(G())
    with ProcessPoolExecutor(4) as ex:
        for r in ex.map(uno,ks):print(r,flush=True)
