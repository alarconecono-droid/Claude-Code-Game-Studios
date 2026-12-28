/* ================= SONIDO DE BATALLA: grabaciones mezcladas por capas (sfx/), con respaldo sintetizado =================
   Grabaciones base CC0: Kenney.nl, OpenGameArt y FSD50K. */
const SFXN='espada lanza arco cadena baston fuego agua planta viento tierra luz rayo sombra garra maza gel critico roto escudo debil cura anima encuentro victoria logro muere caida rugido zas conjuro'.split(' ');
const SFXG={baston:1.35,maza:1.3,arco:1.15,tierra:1.1,rayo:1.1};
const SFX={},SFXI={};let SFXC=0;
async function traeSon(){if(SFXC||!Snd.ac)return;SFXC=1;const ac=Snd.ac;const una=async k=>{for(let i=0;i<3;i++)try{const r=await fetch('sfx/'+k+'.mp3');if(!r.ok)throw 0;const a=await r.arrayBuffer(),b=await new Promise((si,no)=>{const p=ac.decodeAudioData(a,si,no);if(p&&p.catch)p.catch(no)});
  /* el mp3 añade un silencio al principio: se salta para que el golpe suene justo al tocar */
  const d=b.getChannelData(0);let q=0;while(q<d.length&&Math.abs(d[q])<.006)q++;SFXI[k]=Math.max(0,q/b.sampleRate-.001);SFX[k]=b;return}catch(e){await espera(600*(i+1))}};
 const L=[...SFXN];await Promise.all([0,1,2,3].map(async()=>{while(L.length)await una(L.shift())}))}
const _sndA={init:Snd.init,prep:Snd.prep,impacta:Snd.impacta,weak:Snd.weak,brk:Snd.brk,heal:Snd.heal,anima:Snd.anima,win:Snd.win,enc:Snd.enc};
Object.assign(Snd,{voc:[],
 init(){const r=_sndA.init.apply(this,arguments);if(PREF.snd!==false)traeSon();return r},
 /* la musica pasa por un volumen propio, que baja un instante en los golpes grandes */
 prep(){if(this.bus||!this.ac)return;const m=this.m,d=this.ac.createGain();d.connect(m);this.mus=d;this.m=d;try{_sndA.prep.call(this)}finally{this.m=m}},
 baja(v,t){const d=this.mus;if(!d)return;const g=d.gain,n=this.ac.currentTime;g.cancelScheduledValues(n);g.setValueAtTime(g.value,n);g.linearRampToValueAtTime(v,n+.04);g.setValueAtTime(v,n+.04+t*.35);g.linearRampToValueAtTime(1,n+.04+t)},
 lim(){const A=this.ac;if(this.lm&&this.lma===A)return this.lm;const c=A.createDynamicsCompressor(),g=A.createGain();c.threshold.value=-7;c.knee.value=5;c.ratio.value=12;c.attack.value=.002;c.release.value=.16;g.gain.value=1.15;c.connect(g);g.connect(this.m);this.lm=c;this.lma=A;return c},
 /* toca una mezcla; devuelve false si aun no ha llegado */
 toca(k,v=1,o={}){const b=SFX[k];if(!b){if(!SFXC&&this.ac)traeSon();return false}if(!this.ok())return true;const A=this.ac,t=A.currentTime+(o.t||0),s=A.createBufferSource(),g=A.createGain();
  this.voc=this.voc.filter(x=>x.f>t);const rep=this.voc.filter(x=>x.k===k&&t-x.t<.4).length;if(rep>2)return true;if(this.voc.length>11){const x=this.voc.shift();try{x.g.gain.setTargetAtTime(0,t,.04);x.s.stop(t+.25)}catch(e){}}
  s.buffer=b;const r=(o.r||1)*rand(.96,1.04);s.playbackRate.value=r;g.gain.value=v*Math.pow(.75,rep);let n=s;if(o.lp){const f=A.createBiquadFilter();f.type='lowpass';f.frequency.value=o.lp;n.connect(f);n=f}if(o.pan&&A.createStereoPanner){const p=A.createStereoPanner();p.pan.value=o.pan;n.connect(p);n=p}n.connect(g);g.connect(o.bus||this.lim());s.start(t,SFXI[k]||0);this.voc.push({k,t,f:t+b.duration/r,s,g});return true},
 impacta(ty,niv,cl,esc,pan){if(!this.ok())return;if(!SFX.maza||!SFX[SFX[ty]?ty:ty==='cristal'?'luz':'maza'])return _sndA.impacta.call(this,ty,niv,cl,esc);const k=SFX[ty]?ty:ty==='cristal'?'luz':'maza';
  this.toca(k,[.36,.58,.74,.85][niv]*(SFXG[k]||1),{r:[.94,1,.98,.92][niv],lp:niv?0:1500,pan});
  if(cl===3&&k!=='tierra'&&niv)this.toca('tierra',.32,{r:1.35,pan});else if(cl===1&&k!=='gel')this.toca('gel',.4,{r:1.15,pan});
  if(esc)this.toca('escudo',.7,{pan});if(niv===3)this.toca('critico',.8,{pan:pan*.4})},
 /* el que cae */
 fin(t){const e=t.side==='e';this.toca(e?'muere':'caida',e?t.boss?.9:.6:.6,{t:.08,r:t.boss?.8:e?rand(.95,1.15):1,pan:e?-.2:.2})},
 zas(u){this.toca('zas',.42,{r:u.side==='h'?1.05:.85,pan:u.side==='h'?.25:-.25})},
 conjuro(ty,h){this.toca('conjuro',.42,{r:{fuego:.9,rayo:1.25,luz:1.15,viento:1.1,sombra:.65,tierra:.75}[ty]||1,pan:h?.25:-.25})},
 ruge(sp){/^(nadie|eco|mago|cassian)/.test(sp)?this.toca('encuentro',.6):this.toca('rugido',.8)},
 weak(){if(!B.on||!this.toca('debil',.5))_sndA.weak.call(this)},
 brk(){if(!this.toca('roto',B.on?.8:.55))_sndA.brk.call(this)},
 heal(){if(!this.toca('cura',.6))_sndA.heal.call(this)},
 anima(){if(!this.toca('anima',.75)) _sndA.anima.call(this)},
 win(){if(!this.toca('logro',.55)) _sndA.win.call(this)},
 triunfo(){if(this.toca('victoria',.8))this.baja(.35,2);else _sndA.win.call(this)},
 enc(){if(!this.toca('encuentro',.8)) _sndA.enc.call(this)},
 tino(){this.tone(1318,.35,'sine',.05);this.tone(1976,.5,'sine',.035,.04)}});
