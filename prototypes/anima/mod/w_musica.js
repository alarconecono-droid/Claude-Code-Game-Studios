/* ================= MÚSICA GRABADA =================
   Antes se programaba nota a nota con un temporizador; si los dibujos ocupaban el teléfono, el navegador
   dejaba el temporizador sin turno y no sonaba nada. Ahora cada tema es una grabación (sfx/mus_*.mp3,
   hecha con tools/mus_graba.js) que el navegador repite por su cuenta. Si no llega, se vuelve al método anterior. */
const MUSB=new Map(),MUSP={},MUSV={battle:.85,boss:.85,nadie:.85},MUSPRE=.1;let MUSN=0;
const _musA={init:Snd.init,tick:Snd.tick};
function traeMus(k){let q=MUSB.get(k);if(q){MUSB.delete(k);MUSB.set(k,q);return q}const ac=Snd.ac;
 q=(async()=>{for(let i=0;i<3;i++)try{const r=await fetch('sfx/mus_'+k+'.mp3');if(!r.ok)throw 0;const a=await r.arrayBuffer();return await new Promise((si,no)=>{const p=ac.decodeAudioData(a,si,no);if(p&&p.catch)p.catch(no)})}catch(e){await espera(700*(i+1))}MUSB.delete(k);return null})();
 MUSB.set(k,q);while(MUSB.size>4)MUSB.delete(MUSB.keys().next().value);return q}
Object.assign(Snd,{src:null,_on:Snd.on,
 init(){const r=_musA.init.apply(this,arguments);if(this.on&&this.kind&&!this.src&&!this.mt)this.suena();return r},
 calla(t=.35){const x=this.src;if(!x)return;this.src=null;const A=this.ac,n=A.currentTime;MUSP[x.k]=(x.o+n-x.t)%x.T;try{x.g.gain.cancelScheduledValues(n);x.g.gain.setValueAtTime(x.g.gain.value,n);x.g.gain.linearRampToValueAtTime(0,n+t);x.s.stop(n+t+.05)}catch(e){}},
 music(kind){if(kind==='map')kind=this.tema();if(kind===this.kind&&(this.src||this.mt||this.pide===kind))return;this.kind=kind;this.para();if(kind)this.suena()},
 para(){MUSN++;this.pide=null;if(this.mt)clearInterval(this.mt);this.mt=null;this.calla()},
 async suena(){const k=this.kind;if(!k||!this.ok()||this.pide===k)return;const n=++MUSN;this.pide=k;const b=await traeMus(k);if(n!==MUSN)return;this.pide=null;if(!this.ok()||this.kind!==k)return;
  if(!b){this.step=0;this.nx=0;this.mt=setInterval(()=>this.tick(),70);return}
  this.prep();this.calla();const A=this.ac,t=A.currentTime+.03,T=TEMAS[k].ms*192/1000,s=A.createBufferSource(),g=A.createGain(),o=/^(battle|boss|nadie|titulo)$/.test(k)?0:MUSP[k]||0;
  s.buffer=b;s.loop=true;s.loopStart=MUSPRE;s.loopEnd=MUSPRE+T;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(MUSV[k]||1,t+(o?.7:.12));s.connect(g);g.connect(this.mus||this.m);s.start(t,MUSPRE+o);this.src={s,g,k,t,o,T};
  if(S.mode==='map')setTimeout(()=>{if(this.ok())traeMus('battle')},4000)}});
/* el botón de sonido corta y recupera la música */
Object.defineProperty(Snd,'on',{get(){return this._on},set(v){this._on=v;if(!v){const k=this.kind;this.para();this.kind=k}else if(this.ac)this.suena()}});
/* los navegadores solo dejan sonar después de un toque; tras una llamada o un bloqueo hay que volver a pedirlo */
for(const ev of['pointerup','touchend','click','keydown'])document.addEventListener(ev,()=>{if(!Snd.on)return;if(!Snd.ac)Snd.init();else if(Snd.ac.state!=='running'&&!document.hidden){const p=Snd.ac.resume();if(p&&p.catch)p.catch(()=>{})}
 if(!Snd.kind&&(S.mode==='title'||!S.mode))Snd.music('titulo')},{capture:true,passive:true});
