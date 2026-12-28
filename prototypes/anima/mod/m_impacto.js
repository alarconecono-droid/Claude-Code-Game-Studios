/* ================= IMPACTO: todo lo que pasa cuando un golpe conecta =================
   nivel del golpe: 0 débil (resiste) · 1 normal · 2 eficaz · 3 crítico */
const IMPN=[{p:.03,r:5,s:2.5,n:7,f:.7,z:21},{p:.07,r:13,s:5.5,n:13,f:1,z:28},{p:.1,r:19,s:8.5,n:19,f:1.08,z:34},{p:.16,r:30,s:13,n:30,f:1.25,z:44}];
const COLN={e:[['#c3cfe2','#8fa0bb'],['#ffffff','#dfe6f5'],['#fff2a0','#ffc02e'],['#ffe45c','#ff3d1f']],h:[['#d8cfd8','#a896a8'],['#ffd9d2','#ff9c90'],['#ffb09a','#ff5a4a'],['#ff9a6a','#e0102a']]};
const pesoU=u=>u.boss?.35:[1,1.1,1.35,.5,1.2][CLASE(u.sp)]||1;
/* a golpea a t. ty: arma o elemento; son: sonido si es distinto */
function impacto(a,t,ty,dmg,niv,o={}){const N=IMPN[niv],fin=t.hp<=0,dir=t.side==='h'?1:-1,el=ELEM.includes(ty)||ty==='rayo',col=COL[ty]||'#ffffff';
 t.flash=1;hitFx(t,col,o.tajo??!el,niv>1);{const n0=(B.ana||[]).length;fxHit(t,ty,niv>1);for(const f of(B.ana||[]).slice(n0))f.atras=1}
 B.stop=Math.max(o.varios?B.stop:0,N.p+(fin?.05:0));
 t.kb={t:0,d:dir*N.r*pesoU(t)*(t.defending?.4:1)*(fin?1.5:1),k0:t.kx||0,h:niv>1?N.r*.35*pesoU(t):0,fin:fin&&t.side==='e',a:1+niv};
 B.shake=Math.max(B.shake,N.s*(fin?1.2:1));B.sdx=dir;B.sk=0;
 chispas(t,ty,niv,dir);salta(t,dmg,niv);if(!o.mudo)Snd.impacta(o.son||ty,niv,CLASE(t.sp),t.defending,t.side==='h'?.28:-.28);if(fin&&Snd.fin)Snd.fin(t)}
/* --- retroceso: quieto y vibrando durante la pausa, sale despedido al soltarla y vuelve a su sitio --- */
function empuja(dt){const v=B.stop>0;for(const u of[...B.enemies,...S.party]){const k=u.kb;let x=0,y=0;if(k){if(v&&k.t===0){B.vb=-(B.vb||1);x=k.k0+B.vb*k.a*(PREF.cal?.3:.8)}else{k.t+=dt;const q=k.t<.07?k.t/.07:1,s=1-Math.pow(1-q,2.5);x=k.k0+(k.d-k.k0)*s;if(k.t<.24)y=-Math.sin(k.t/.24*3.1416)*k.h;if(k.t>.12&&!k.fin)x*=1-sua((k.t-.12)/.26);if(k.t>.4&&!k.fin){u.kb=null;x=y=0}}}u.kx=x;u.ky=y;u.ox+=x;u.oy+=y}}
function suelta(){for(const u of[...B.enemies,...S.party]){u.ox-=u.kx||0;u.oy-=u.ky||0}}
/* --- cámara: un tirón en la dirección del golpe que oscila y se apaga; espera a que acabe la pausa --- */
function tiembla(c,dt,SH){const q=B.shake*(PREF.cal?.15:1);if(!q||B.stop>0)return;B.sk=(B.sk||0)+dt;const t=B.sk,z=B.cam.z,l=7+(z-1)*W*.4,x=(B.sdx||1)*q*Math.cos(t*46)+q*.35*Math.sin(t*83+1),y=q*.6*Math.sin(t*61);c.translate(clamp(x,-l,l),clamp(y,-l,l));if(z>1.04){c.translate(W/2,SH/2);c.rotate(clamp(q*.0011*Math.sin(t*39),-.012,.012));c.translate(-W/2,-SH/2)}}
/* blanco puro mientras dura la pausa y un poco más; luego se va deprisa */
const blancoG=u=>{const f=u.flash||0;return(f>.6?1:Math.max(0,f)/.6)*(PREF.cal?.5:1)};
/* --- números con peso: cada cifra salta, cae al suelo, rebota y se aplasta --- */
function salta(u,n,niv,col){const c=center(u),N=IMPN[niv],s=String(n),w=s.length*N.z*.32+16,d=u.side==='h'?1:-1;B.pops.push({num:1,s,niv,C:col?[col,col]:COLN[u.side==='h'?'h':'e'][niv],x:clamp(c.x+rand(-8,8),w,W-w),y:u.by-5+rand(-4,4),h:Math.max(24,u.by-c.y+10),vx:d*rand(10,22)*(1+niv*.15),v:150+niv*32+rand(-14,14),t:0,w})}
function rebote(p,t){const g=1050+p.niv*110;let v=p.v,t1=(v+Math.sqrt(v*v+2*g*p.h))/g;if(t<t1)return[p.h+v*t-g*t*t/2,9,t];let vi=g*t1-v,q=t-t1,tt=t1;for(let i=0;i<3;i++){vi*=.38;const T=2*vi/g;if(q<T)return[vi*q-g*q*q/2,q,tt+q];q-=T;tt+=T}return[0,9,tt]}
function pintaNum(c,p){const N=IMPN[p.niv],vida=1.15+p.niv*.08;if(p.t>vida)return false;if(p.t<=0)return true;c.textAlign='center';c.lineJoin='round';const al=p.t>vida-.25?(vida-p.t)/.25:1;c.font=`800 ${N.z}px 'Alegreya Sans',sans-serif`;const an=[...p.s].map(q=>c.measureText(q).width),tot=an.reduce((a,b)=>a+b,0);let x0=-tot/2;
 if(p.niv===3&&p.t<.16){const k=p.t/.16,R=N.z*(1+k*1.3);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=(1-k)*.9;c.translate(p.x,p.y-p.h);c.rotate(.3);c.fillStyle='#ffb050';c.beginPath();for(let i=0;i<16;i++){const r=i%2?R*.35:R,g=i*.3927;c.lineTo(Math.cos(g)*r,Math.sin(g)*r)}c.fill();c.restore()}
 for(let i=0;i<p.s.length;i++){const t=p.t-i*.035,cx=x0+an[i]/2;x0+=an[i];if(t<=0)continue;const[h,q,tm]=rebote(p,t),z=t<.09?.5+t/.09*.85:t<.17?1.35-(t-.09)/.08*.35:1,ap=q<.08?1-q/.08:0,g=c.createLinearGradient(0,-N.z*.75,0,0);g.addColorStop(.15,p.C[0]);g.addColorStop(1,p.C[1]);c.save();c.globalAlpha=al;c.translate(clamp(p.x+p.vx*tm,p.w,W-p.w)+cx*(1+ap*.12),p.y-h);c.scale(z*(1+ap*.3),z*(1-ap*.36));c.lineWidth=p.niv===3?7:5;c.strokeStyle=p.niv===3?'rgba(70,4,10,.95)':'rgba(10,8,20,.92)';c.strokeText(p.s[i],0,0);c.fillStyle=g;c.fillText(p.s[i],0,0);c.restore()}return true}
/* --- partículas: cada arma y cada elemento sueltan lo suyo, en la dirección del golpe --- 
   forma: l chispa alargada · r piedra · h hoja · g gota · m humo · e estrella */
const PIM={espada:{f:'l',c:['#fff','#ffe9b0','#ffb45a'],v:330,g:520,a:.75},lanza:{f:'l',c:['#fff','#cfe4ff'],v:430,g:340,a:.3},arco:{f:'l',c:['#fff','#e8c890','#a87848'],v:290,g:620,a:.55},cadena:{f:'l',c:['#fff','#ffd890','#c8ccd8'],v:310,g:640,a:1.2},baston:{f:'e',c:['#fff','#d8c0ff'],v:180,g:120,a:1.1},
 fuego:{f:'b',c:['#fff2b0','#ffa03a','#ff5a1e'],v:210,g:-190,a:1.5,m:'#40221a'},agua:{f:'g',c:['#e8fbff','#7fd4ff','#3a9ae8'],v:260,g:760,a:1.2},planta:{f:'h',c:['#c8f07a','#6cc24a','#3f8a3a'],v:210,g:170,a:1.3},viento:{f:'l',c:['#fff','#c8f8e0','#8fe0c0'],v:400,g:-40,a:.4},tierra:{f:'r',c:['#c8a070','#8a6848','#5f4a38'],v:240,g:900,a:1.1,m:'#8a7458'},luz:{f:'e',c:['#fff','#fff2b0','#ffe06a'],v:190,g:-30,a:3.14},rayo:{f:'l',c:['#fff','#c8f0ff','#8ab8ff'],v:480,g:0,a:3.14},sombra:{f:'b',c:['#c890ff','#7a3ac8','#3a1a6a'],v:170,g:-90,a:3.14,m:'#241038'}};
PIM.cristal=PIM.luz;
function chispas(t,ty,niv,dir){const M=PIM[ty]||PIM.espada,c=center(t),L=B.imp=B.imp||[],n=Math.round(IMPN[niv].n*(HQ.q<1?.5:1)),cl=CLASE(t.sp);const pon=(o)=>{if(L.length<240)L.push({x:c.x+rand(-7,7),y:c.y+rand(-9,9),t:0,r:rand(0,6.28),vr:rand(-9,9),s:t.by+rand(-3,9),...o})};
 for(let i=0;i<n;i++){const a=rand(-M.a,M.a)-.35,v=rand(.35,1)*M.v*(1+niv*.09);pon({vx:Math.cos(a)*v*dir,vy:Math.sin(a)*v,g:M.g,f:M.f,c:pick(M.c),z:rand(1.6,3.4)*(M.f==='r'||M.f==='h'?1.6:1)*(1+niv*.08),d:rand(.28,.62)})}
 if(M.m&&niv)for(let i=0;i<3+niv;i++)pon({vx:rand(-30,30)+dir*24,vy:rand(-46,-14),g:-16,f:'m',c:M.m,z:rand(8,15),d:rand(.5,.85)});
 /* de qué está hecho el que recibe: la piedra se astilla y la gelatina salpica */
 if(cl===3||cl===1)for(let i=0;i<4+niv*2;i++){const a=rand(-1.2,1.2)-.4,v=rand(90,230);pon({vx:Math.cos(a)*v*dir,vy:Math.sin(a)*v,g:cl===3?900:700,f:cl===3?'r':'g',c:cl===3?pick(['#a8a8b4','#74747f']):COL[t.types[0]]||'#8fd8ff',z:rand(2.4,4.6),d:rand(.45,.75)})}
 /* polvo en los pies al salir despedido */
 if(niv>1)for(let i=0;i<5+niv;i++)pon({x:t.bx+rand(-16,16),y:t.by-2,vx:rand(10,70)*-dir+rand(-20,20),vy:rand(-26,-4),g:-8,f:'m',c:'#b8a88c',z:rand(5,10),d:rand(.35,.6)})}
function pintaImp(c,dt){const L=B.imp;if(!L||!L.length)return;c.save();c.imageSmoothingEnabled=true;c.lineCap='round';for(let i=L.length-1;i>=0;i--){const p=L[i];p.t+=dt;const k=p.t/p.d;if(k>=1){L.splice(i,1);continue}const f=p.f;p.vx*=Math.exp(-dt*(f==='h'||f==='b'||f==='m'?3.2:f==='l'?2.6:.8));p.vy+=p.g*dt;p.x+=p.vx*dt+(f==='h'?Math.sin(p.t*11+p.r)*50*dt:0);p.y+=p.vy*dt;p.r+=p.vr*dt;if(p.y>p.s&&p.vy>0&&f!=='m'){p.y=p.s;p.vy*=f==='r'?-.42:-.2;p.vx*=.6;p.vr*=.5}
  c.fillStyle=c.strokeStyle=p.c;c.globalCompositeOperation=f==='l'||f==='b'||f==='e'?'lighter':'source-over';c.globalAlpha=f==='m'?(1-k)*.3:k<.6?1:(1-k)/.4;const z=p.z;c.beginPath();
  if(f==='l'){const e=.034*(1-k*.6);c.lineWidth=z*(1-k*.7);c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*e,p.y-p.vy*e);c.stroke()}
  else if(f==='m'){c.arc(p.x,p.y,z*(.6+k),0,7);c.fill()}
  else if(f==='b'){c.arc(p.x,p.y,z*(1.15-k),0,7);c.fill()}
  else if(f==='g'){const g=Math.atan2(p.vy,p.vx);c.ellipse(p.x,p.y,z*1.35,z*.75,g,0,7);c.fill()}
  else{const C=Math.cos(p.r),Q=Math.sin(p.r),P=f==='h'?[[-1.7,0],[0,-.7],[1.7,0],[0,.7]]:f==='r'?[[-1,-.6],[.3,-1],[1,.1],[.2,.9],[-.9,.5]]:[[0,-2],[.4,-.4],[2,0],[.4,.4],[0,2],[-.4,.4],[-2,0],[-.4,-.4]],zz=f==='e'?z*(1-k*.6):z;for(const[a,b]of P)c.lineTo(p.x+(a*C-b*Q)*zz,p.y+(a*Q+b*C)*zz);c.closePath();c.fill()}}c.restore()}
/* --- sonido: cada arma, elemento y material suena distinto --- */
Snd.ras=function(d,v,tipo,f0,f1,q=1,t0=0,at=.002){if(!this.ok())return;const ac=this.ac;if(!this.rz||this.rzc!==ac){const n=ac.sampleRate,b=ac.createBuffer(1,n,n),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=Math.random()*2-1;this.rz=b;this.rzc=ac}const t=ac.currentTime+t0,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();g.gain.value=0;s.buffer=this.rz;s.loop=true;f.type=tipo;f.Q.value=q;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(f);f.connect(g);g.connect(this.m);s.start(t,Math.random()*.8);s.stop(t+d+.02)};
const SGO={
 espada(s,v,k){s.ras(.13,.3*v,'highpass',5200*k,1700,.8);s.tone(2150*k,.2,'triangle',.05*v);s.tone(3320*k,.13,'sine',.032*v);s.tone(150*k,.1,'sine',.2*v,0,.45)},
 lanza(s,v,k){s.ras(.05,.42*v,'bandpass',2600*k,1300,1.4);s.tone(230*k,.12,'sine',.26*v,0,.33);s.tone(1480*k,.1,'triangle',.04*v,.01)},
 arco(s,v,k){s.ras(.035,.5*v,'bandpass',1150*k,800,2);s.tone(390*k,.08,'triangle',.18*v,0,.35);s.tone(96*k,.16,'triangle',.07*v,.03);s.ras(.05,.09*v,'highpass',5200,4200,.7,.02)},
 cadena(s,v,k){[0,.022,.05,.085,.13].forEach((t,i)=>{s.tone([2620,3180,2240,3560,2900][i]*k,.06,'square',.02*v*(1-i*.14),t);s.ras(.025,.16*v,'highpass',4600,3600,1,t)});s.tone(135*k,.12,'sine',.22*v,0,.45)},
 baston(s,v,k){s.tone(540*k,.07,'triangle',.18*v,0,.55);s.ras(.04,.3*v,'bandpass',780*k,560,3);s.tone(1240*k,.24,'sine',.035*v,.02,1.3)},
 fuego(s,v,k){s.ras(.36,.55*v,'lowpass',1500*k,170,.7,0,.012);s.tone(92*k,.24,'sine',.22*v,0,.42);[.07,.13,.18,.26].forEach(t=>s.ras(.014,.22*v,'highpass',3200,2600,1,t))},
 agua(s,v,k){s.ras(.24,.42*v,'bandpass',420*k,1900,1.1,0,.01);s.tone(250*k,.1,'sine',.15*v,0,.5);[[.07,720],[.12,980],[.18,840]].forEach(([t,f])=>s.tone(f*k,.07,'sine',.055*v,t,1.9))},
 planta(s,v,k){[0,.035,.08].forEach((t,i)=>s.ras(.07,.27*v,'bandpass',(2100+i*700)*k,1500,1.6,t));s.ras(.02,.4*v,'bandpass',1500*k,900,3);s.tone(170*k,.11,'triangle',.18*v,0,.5)},
 viento(s,v,k){s.ras(.32,.42*v,'bandpass',620*k,3400,2.4,0,.05);s.ras(.1,.2*v,'highpass',5200,2800,.8,.03);s.tone(140*k,.1,'sine',.15*v,.04,.5)},
 tierra(s,v,k){s.ras(.34,.7*v,'lowpass',620*k,110,.8);s.tone(82*k,.32,'sine',.32*v,0,.4);[.1,.16,.2,.29].forEach((t,i)=>s.ras(.03,.22*v,'bandpass',(560-i*70)*k,340,3,t))},
 luz(s,v,k){[1318,1976,2637,3520].forEach((f,i)=>s.tone(f*k,.4-i*.05,'sine',.05*v/(1+i*.35),i*.016));s.ras(.08,.12*v,'highpass',6200,8200,.7);s.tone(190*k,.1,'sine',.15*v,0,.5)},
 rayo(s,v,k){[0,.03,.052,.1].forEach((t,i)=>s.ras(.032,.4*v*(1-i*.17),'highpass',3300*k,1700,1,t,.001));s.tone(1500*k,.13,'sawtooth',.055*v,0,.06);s.ras(.32,.3*v,'lowpass',420,90,.8,.05,.02)},
 sombra(s,v,k){s.tone(124*k,.34,'sawtooth',.07*v,0,.4);s.tone(131*k,.34,'sawtooth',.07*v,0,.38);s.ras(.3,.4*v,'lowpass',260,950,3,0,.09);s.tone(66*k,.22,'sine',.25*v,.02,.5)},
 garra(s,v,k){[0,.028,.056].forEach(t=>s.ras(.05,.25*v,'bandpass',3000*k,1300,1.3,t));s.tone(165*k,.1,'sine',.22*v,0,.45)},
 maza(s,v,k){s.tone(105*k,.22,'sine',.36*v,0,.36);s.ras(.12,.45*v,'lowpass',760*k,170,.8)},
 gel(s,v,k){s.tone(210*k,.17,'sine',.24*v,0,2.1);s.ras(.12,.27*v,'bandpass',340*k,960,4,0,.01)}};
SGO.cristal=SGO.luz;
/* mismo volumen percibido para todos */
const GVOL={lanza:1.5,arco:1.7,cadena:1.35,baston:2.3,fuego:1.5,agua:2.3,planta:1.8,viento:1.6,tierra:1.15,luz:1.7,rayo:.95,sombra:1.8,garra:1.7,maza:1.25,gel:1.8};
Snd.impacta=function(ty,niv,cl,esc){if(!this.ok())return;const k=rand(.94,1.06),v=[.5,.8,.95,1.1][niv];(SGO[ty]||SGO.maza)(this,v*(GVOL[ty]||1),k*(niv===0?.8:1));
 if(cl===3)this.ras(.06,.26*v,'bandpass',1050*k,620,5,.006);else if(cl===1)this.tone(170*k,.13,'sine',.11*v,.02,1.9);
 if(esc){this.tone(1760*k,.22,'triangle',.05);this.tone(2480*k,.16,'sine',.035,.01)}
 if(niv>1)this.tone(98*k,.24,'sine',.2+.08*(niv-2),0,.36);
 if(niv===3){this.tone(56,.42,'sine',.36,.01,.55);this.ras(.05,.42,'highpass',2600,5200,.7,0,.001);this.ras(.4,.17,'lowpass',900,140,.7,.05,.03)}};
