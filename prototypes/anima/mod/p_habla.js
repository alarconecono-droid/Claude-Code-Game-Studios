/* ================= NADA HABLA SOLO: sale un «!» sobre la protagonista y se conversa con A =================
   PEND: escena del lugar donde estas (se recalcula en cada paso; must = no deja avanzar sin hablar)
   OPC: charla del grupo o carta, que puede esperar */
let PEND=null,OPC=null,PASO_=0,AQ=0,AVK=null;
const _espera1=(f,o={})=>(...a)=>{if(!PASO_)return f(...a);PEND={f:()=>f(...a),must:1,...o}};
trainerBattle=_espera1(trainerBattle);yakoTalk=_espera1(yakoTalk);lucTalk=_espera1(lucTalk);bossEvent=_espera1(bossEvent);cazadorEvent=_espera1(cazadorEvent);mineBoss=_espera1(mineBoss);valerEvent=_espera1(valerEvent);balearEvent=_espera1(balearEvent);
frontera=function(){const f=S.flags;if(CUR!=='valle'||S.busy)return false;
 const L=!HY_('lia')&&P.ty<=102?[['Brasa','¡Fiu! Hay demasiada niebla para ir solos.'],['Ayla','Primero busquemos a *Lía*. Está en el Lago Espejo, al este de la aldea.']]:!HY_('bastian')&&P.ty<=70?[['Lía','No podemos seguir sin *Bastián*. Está aquí mismo, en el Sendero Verde.']]:null;
 if(!L)return false;PEND={must:1,f:async()=>{S.busy=true;HELD=null;try{await say(L)}finally{S.busy=false;PEND={must:1,f:PEND_F}}}};const PEND_F=PEND.f;return true};
{const _c=charla;charla=async function(){if(S.busy||S.talking||S.mode!=='map')return false;CHN.n=0;if(OPC||!CHAR.some(([k,c])=>!S.flags[k]&&c(S.flags)))return false;OPC={f:_c,n:14};return true};
 const _k=cartaEvent;cartaEvent=async function(){if(!PASO_)return _k();if(!OPC||OPC.n)OPC={f:_k}};
 const _v=verSombra;verSombra=async function(e){if(!PEND)PEND={f:()=>_v(e)}};
 const _o=onStep;onStep=function(){PEND=null;if(OPC&&OPC.n&&!--OPC.n)OPC=null;PASO_=1;try{_o()}finally{PASO_=0}if(AQ&&performance.now()-AQ<450)setTimeout(pressA,0);AQ=0}}
/* con quien o que se puede hablar ahora mismo */
function vecino(){const e=facing();if(e&&e.talk)return e;for(const d of['up','left','right','down']){const[x,y]=DIRS[d],q=entAt(P.tx+x,P.ty+y);if(q&&q.talk&&q.kind==='npc')return q}return null}
const libreA=()=>S.mode==='map'&&!S.busy&&!S.talking&&modal.classList.contains('hide');
pressA=function(){if(S.vicDone)return S.vicDone();if(S.talking&&dlg.onclick)return dlg.onclick();if(!libreA())return;if(P.moving){AQ=performance.now();return}
 const e=vecino();if(e){if(e!==facing())for(const d in DIRS)if(entAt(P.tx+DIRS[d][0],P.ty+DIRS[d][1])===e)P.dir=d;HELD=null;return runTalk(e)}
 const q=PEND||OPC;if(!q)return;if(q===PEND)PEND=null;else OPC=null;HELD=null;if(q.must)P.dir='up';return q.f()};
/* el aviso: se dibuja con el mapa y el boton A se ilumina */
function avisoA(c,it){if(!it.o.pl)return;const e=libreA()?vecino()||PEND||OPC:null;if(e!==AVK){AVK=e;AVK_t=S.t;btnA.classList.toggle('avisa',!!e);if(e)Snd.tone(1175,.06,'triangle',.03)}if(!e)return;
 const t=S.t-AVK_t,k=t<.16?t/.16*1.25:t<.24?1.25-(t-.16)/.08*.25:1,x=it.sx,y=it.sy-it.dh-8+Math.sin(S.t*5)*2.5;c.save();c.globalAlpha=1;c.translate(x,y);c.scale(k,k);c.fillStyle='#fff8e6';c.strokeStyle='#2a1a24';c.lineWidth=2.5;c.lineJoin='round';c.beginPath();c.moveTo(-11,-30);c.lineTo(11,-30);c.lineTo(11,-7);c.lineTo(5,-7);c.lineTo(0,0);c.lineTo(-5,-7);c.lineTo(-11,-7);c.closePath();c.stroke();c.fill();c.fillStyle='#e8344a';c.beginPath();c.moveTo(-3.4,-27);c.lineTo(3.4,-27);c.lineTo(2,-16.5);c.lineTo(-2,-16.5);c.closePath();c.fill();c.beginPath();c.arc(0,-12.4,2.5,0,7);c.fill();c.restore()}
let AVK_t=0;
{const s=document.createElement('style');s.textContent='#btnA.avisa{border-color:#ffe08a!important;color:#fff!important;box-shadow:0 0 0 4px rgba(255,214,110,.35),0 0 22px rgba(255,200,90,.75)!important;animation:avisaA 1s ease-in-out infinite}@keyframes avisaA{50%{transform:scale(1.1)}}@media(prefers-reduced-motion:reduce){#btnA.avisa{animation:none}}';document.head.append(s)}
