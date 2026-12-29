/* ================= SALIDA DE SONIDO =================
   Tres motivos por los que el juego puede quedarse mudo en un teléfono, aunque el audio esté bien:
   1) el iPhone calla el audio de los juegos web en modo silencio, salvo que la página pida «reproducción»;
   2) el motor de audio se queda parado tras una llamada o un cambio de aplicación: se rehace al tocar;
   3) el botón ♪ quedó apagado en una visita anterior: ahora se ve en la portada. */
const APPLE=/iP(hone|ad|od)/.test(navigator.userAgent)||/Mac/.test(navigator.platform||'')&&navigator.maxTouchPoints>1;
/* un sonido corto como archivo, para reproducirlo sin el motor de audio */
function wavUrl(seg,fn){const R=22050,n=R*seg|0,v=new DataView(new ArrayBuffer(44+n*2)),w=(p,s)=>{for(let i=0;i<s.length;i++)v.setUint8(p+i,s.charCodeAt(i))};
 w(0,'RIFF');v.setUint32(4,36+n*2,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,R,true);v.setUint32(28,R*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);w(36,'data');v.setUint32(40,n*2,true);
 for(let i=0;i<n;i++)v.setInt16(44+i*2,Math.max(-1,Math.min(1,fn(i/R)))*32000,true);return URL.createObjectURL(new Blob([v],{type:'audio/wav'}))}
const SAL={mudo:null,el:null,via:0,mira:0,malo:0,
 categoria(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}},
 /* un silencio en bucle hace que el iPhone trate la página como música y no la calle */
 abre(){this.categoria();if(!APPLE)return;if(!this.mudo){const a=this.mudo=new Audio(wavUrl(.5,()=>0));a.loop=true;a.setAttribute('playsinline','');a.disableRemotePlayback=true}
  if(this.mudo.paused){const p=this.mudo.play();if(p&&p.catch)p.catch(()=>{})}},
 cierra(){if(this.mudo)this.mudo.pause()},
 /* volumen final más alto, con tope para que no sature; PREF.via=1 sale por un reproductor normal */
 conecta(){const A=Snd.ac,m=Snd.m;if(!A||!m||m._sal)return;m._sal=1;m.disconnect();const c=A.createDynamicsCompressor();c.threshold.value=-5;c.knee.value=4;c.ratio.value=16;c.attack.value=.003;c.release.value=.2;m.gain.value=1;m.connect(c);
  if(PREF.via&&A.createMediaStreamDestination){const d=A.createMediaStreamDestination();c.connect(d);const e=this.el||(this.el=new Audio());e.setAttribute('playsinline','');e.srcObject=d.stream;const p=e.play();if(p&&p.catch)p.catch(()=>{PREF.via=0;c.connect(A.destination)})}else c.connect(A.destination)},
 rehace(){const v=Snd.ac,k=Snd.kind;Snd.para();Object.assign(Snd,{ac:null,m:null,bus:null,mus:null,rev:null,lm:null,nb:null,voc:[]});Snd.kind=k;MUSB.clear();if(SFXN.some(q=>!SFX[q]))SFXC=0;this.malo=0;try{v&&v.close().catch(()=>{})}catch(e){}Snd.init()},
 /* ¿el reloj del audio avanza? si no, el siguiente toque lo rehace */
 vigila(){const A=Snd.ac;if(!A||this.mira||!Snd.on)return;this.mira=1;const t=A.currentTime;setTimeout(()=>{this.mira=0;if(A!==Snd.ac||document.hidden||!Snd.on)return;this.malo=A.state==='running'&&A.currentTime>t?0:this.malo+1},700)}};
{const _i=Snd.init;Snd.init=function(){const r=_i.apply(this,arguments);SAL.conecta();return r}}
for(const ev of['touchend','click','keydown'])document.addEventListener(ev,()=>{if(!Snd.on)return;SAL.abre();if(SAL.malo>1)SAL.rehace();SAL.vigila();if(SAL.el&&SAL.el.srcObject&&SAL.el.paused)SAL.el.play().catch(()=>{})},{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)SAL.cierra()});
/* encender y apagar, desde la portada, Ajustes o el botón ♪ */
const ponBotSon=()=>{for(const b of document.querySelectorAll('.bSon')){b.textContent=Snd.on?'♪ Sonido encendido':'♪ Sonido apagado · Toca para encender';b.classList.toggle('no',!Snd.on);b.setAttribute('aria-pressed',!!Snd.on)}};
{const b=$('#bSnd'),f=b.onclick;b.onclick=e=>{f({currentTarget:b});if(Snd.on){SAL.abre();if(!Snd.kind)Snd.music(S.mode==='map'?'map':'titulo')}else SAL.cierra();ponBotSon()}}
/* prueba: una campana por el motor del juego y otra por un reproductor normal */
const campana=t=>[784,1176,1568].reduce((s,f,i)=>{const q=t-i*.13;return q<0?s:s+Math.sin(6.283*f*q)*Math.exp(-q*5)*.3},0);
async function pruebaSon(){if(!Snd.on)$('#bSnd').onclick();SAL.abre();Snd.init();const k=Snd.kind;Snd.music(null);
 await espera(500);const A=Snd.ac,anda=A&&A.state==='running';if(anda)[784,1176,1568].forEach((f,i)=>Snd.tone(f,.7,'sine',.4,i*.13));
 await espera(1700);const a=new Audio(wavUrl(1.3,campana));let ok2=1;try{await Promise.race([a.play(),espera(1500).then(()=>{if(a.paused||!a.currentTime)throw 0})])}catch(e){ok2=0}await espera(1500);
 askEl.style.zIndex=60;const r=await ask('Deben sonar dos campanas, una después de la otra. ¿Qué oíste?',[['Las dos',''],['Solo una',''],['Ninguna','']]);
 if(r===1&&anda){PREF.via=PREF.via?0:1;guardaPref();SAL.rehace()}
 Snd.music(k);
 await ask(r===0?'El sonido funciona. La música vuelve ahora.':r===1?'Cambiamos la salida del sonido. Si la música sigue sin oírse, cierra el juego y ábrelo de nuevo.':!anda&&!ok2?'Tu navegador está bloqueando el sonido. Abre el juego en Safari o Chrome y toca la pantalla una vez.':'El juego está enviando sonido, pero el teléfono no lo saca. Sube el volumen con el juego abierto, quita el modo silencio y revisa si hay audífonos Bluetooth conectados.',[['Entendido','']]);askEl.style.zIndex=''}
{const st=document.createElement('style');st.textContent=`.bSon{min-height:44px;padding:0 18px;border-radius:22px;border:1px solid var(--line);background:rgba(12,14,28,.82);color:#e6dcc4;font:700 16px 'Alegreya Sans',sans-serif;cursor:pointer}.bSon.no{background:#7a2430;color:#fff;border-color:#ffb0a8}#title .bSon{align-self:center;margin:0 auto 12px}.filaSon{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-bottom:12px}`;document.head.append(st)}
const botSon=()=>`<button type="button" class="bSon${Snd.on?'':' no'}" aria-pressed="${!!Snd.on}">${Snd.on?'♪ Sonido encendido':'♪ Sonido apagado · Toca para encender'}</button>`;
{const _t=showTitle;showTitle=function(){const r=_t(),b=titleEl.querySelector('.tbtns');if(b)b.insertAdjacentHTML('beforebegin',botSon());return r}}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('.bSon,#bProbar');if(!t)return;if(t.id==='bProbar'){t.disabled=true;pruebaSon().finally(()=>{t.disabled=false})}else $('#bSnd').onclick()},true);
