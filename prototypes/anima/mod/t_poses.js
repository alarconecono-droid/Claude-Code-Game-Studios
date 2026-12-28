/* ================= POSES DE LOS PROTAGONISTAS (arte del usuario): celebrar, tristeza, concentración, meditar, descansar y «alto» ================= */
const POSW={aren:115,lia:146,bastian:151,yako:129,luc:138},POSE={};
/* en batalla miran a la izquierda, hacia el enemigo */
const PFL={2:['aren','lia'],5:['aren','lia','bastian','yako','luc']};
async function loadPOSE(){await Promise.all(Object.keys(POSW).map(async id=>{const im=await _im(`img/pose_${id}.webp`);if(!im)return;const w=POSW[id],h=im.height;POSE[id]=Array.from({length:6},(_,i)=>{const c=mk(w,h);c.getContext('2d').drawImage(im,i*w,0,w,h,0,0,w,h);const t=trimC(c),mkR=s=>{const a=[];return Object.assign(a,perez(16,j=>{const c=respira(s,j,'',a);if(j&&c!==a[0])c.sm=a[0];return c}))};return{n:mkR(t),e:mkR(espejo(t))}})}))}
/* un cuadro de la pose: p=número, v=velocidad de la respiración */
const poseDe=(id,p,v,e)=>{const F=POSE[id]&&POSE[id][p];if(!F)return null;const a=(e??(PFL[p]||[]).includes(id))?F.e:F.n;return a[0]?cuadro(a,S.t*(v||8)):null};
{const _a=animFrame;animFrame=function(u){const s=_a(u);if(u.side!=='h'||!POSE[u.id]||u.hp<=0||u.corre||!u.anim||!u.anim.k3)return s;const t=S.t;
  if(u.atkT!=null&&t-u.atkT<u.anim.atk.length/FA)return s;if(u.flash>.9||(u.hitT!=null&&t-u.hitT<u.anim.hit.length/26&&!u.defending))return s;let p=null,v=8;
  if(u.vic!=null){if(t>=u.vic)p=0,v=14}else if(u.prep)p=u.prepK===3?3:2,v=20;else if(u.defending)p=5,v=6;else if(u.hp<u.maxhp*.28)p=1,v=14;
  return p==null?s:poseDe(u.id,p,v)||s}}
{const _s=actSkill;actSkill=function(u,sk,t){if(u.side==='h')u.prepK=sk.kind==='heal'||sk.kind==='buff'?3:2;return _s(u,sk,t)}}
/* en el mapa: Ayla siente lo que dice, y si no la mueves un rato se sienta a descansar */
let QUI=0,DICE=null;
{const _o=sayOne;sayOne=function(n,t,o){const p=_o(n,t,o),e=n==='Ayla'&&o&&o.e;DICE=e==='sad'?{p:1,t:S.t}:e==='happy'?{p:0,t:S.t}:e==='mad'?{p:5,t:S.t}:null;p.then(()=>{DICE=null});return p};
 const _p=pSprite;pSprite=function(){const r=_p();if(!POSE.aren||!AYF)return r;const U=(p,v,e)=>{const s=poseDe('aren',p,v,e);return s?{s,flip:false,hd:1,u:.42/HD2}:r};
  if(P.moving||S.mode!=='map'){QUI=S.t;return r}
  if(S.talking){QUI=S.t;return DICE&&S.t-DICE.t<(DICE.p===0?1.5:9)?U(DICE.p,DICE.p?7:14,DICE.p===5&&P.dir==='left'):r}
  if(S.busy||!modal.classList.contains('hide')){QUI=S.t;return r}const q=S.t-QUI;return q>24?U(3,6,0):q>8?U(4,7,P.dir==='left'):r};
 for(const k of['pointerdown','keydown'])addEventListener(k,()=>{QUI=S.t},true)}
/* ================= LA FOGATA: el grupo se sienta, recupera fuerzas y conversa ================= */
SOLO.add('fogata');PIE.fogata=.8;
CI2.fogata=(c,w,h,t)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#060818');g.addColorStop(.42,'#141a3c');g.addColorStop(.56,'#3a2448');g.addColorStop(1,'#0c0810');c.fillStyle=g;c.fillRect(0,0,w,h);
 for(let i=0;i<70;i++){c.globalAlpha=.35+.5*Math.abs(Math.sin(t*.8+i*2.1));c.fillStyle='#fff';c.fillRect(hash(i,1)*w,hash(i,2)*h*.44,2,2)}c.globalAlpha=1;
 c.fillStyle='#f4ecd0';c.beginPath();c.arc(w*.78,h*.13,26,0,7);c.fill();c.fillStyle='#0a0d22';c.beginPath();c.arc(w*.745,h*.122,24,0,7);c.fill();
 for(const[o,y,k]of[['#10142c',.5,1],['#0a0c1c',.55,1.35]]){c.fillStyle=o;for(let i=-1;i<13;i++){const x=(i+hash(i,k*10))*w/11,a=h*(.1+.07*hash(i,k*7))*k;c.beginPath();c.moveTo(x-22*k,h*y);c.lineTo(x,h*y-a);c.lineTo(x+22*k,h*y);c.fill()}}
 c.fillStyle='#221824';c.fillRect(0,h*.53,w,h*.47);const F=1+.06*Math.sin(t*9)+.04*Math.sin(t*23),R=c.createRadialGradient(w*.5,h*.63,10,w*.5,h*.63,w*.75*F);R.addColorStop(0,'rgba(255,170,80,.75)');R.addColorStop(.4,'rgba(255,120,50,.28)');R.addColorStop(1,'rgba(255,100,40,0)');c.fillStyle=R;c.fillRect(0,0,w,h);
 const L=S.party.concat(S.banca||[]).filter(q=>POSE[q.id]),pon=(q,x,y,k,p,e)=>{const s=poseDe(q.id,p,6+x*3,e);if(!s)return;c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(w*x,h*y,s.width*k*.34,7,0,0,7);c.fill();c.imageSmoothingEnabled=false;c.drawImage(s,Math.round(w*x-s.width*k/2),Math.round(h*y-s.height*k),s.width*k,s.height*k)},A=[[.2,.665,1,4,0],[.8,.665,1,4,1],[.5,.6,.86,3,0],[.23,.775,1.05,3,0],[.78,.775,1.05,4,1]];
 const orden=L.slice(0,5).map((q,i)=>[q,...A[i]]).sort((a,b)=>a[2]-b[2]),z=DEC.fogata;let f=0;const fuego=()=>{f=1;if(z){const k=w*.2/z.width;c.drawImage(z,w*.5-z.width*k/2,h*.7-z.height*k,z.width*k,z.height*k)}for(let i=0;i<26;i++){const u=(t*(.35+.3*hash(i,4))+hash(i,5))%1;c.globalAlpha=(1-u)*.9;c.fillStyle=i%3?'#ffb050':'#ffe8a0';c.fillRect(w*(.5+(hash(i,6)-.5)*.13)+Math.sin(t*2+i)*14*u,h*(.66-.36*u),3,3)}c.globalAlpha=1};
 for(const[q,x,y,k,p,e]of orden){if(!f&&y>.67)fuego();pon(q,x,y,k,p,e)}if(!f)fuego()};
const FOGATA=[
 ['f1',f=>f.bas,['Bastián: ¿Se acuerdan de cuando acampamos en el patio de Ayla?','Lía: Duramos una hora. Tú oíste un búho y te metiste a la casa.@happy','Bastián: Era un búho muy grande.','Ayla: Mamá salió con tres mantas. No nos regañó. Se sentó con nosotros.','> Nadie habla por un momento. El fuego suena bajito.','Ayla: Quiero que ella también se acuerde de esa noche.@sad','Lía: Se va a acordar. Y si no, se la contamos entre los tres.']],
 ['f2',f=>f.bas,['Lía: ¿Puedo decir algo sin que se rían?','Bastián: No prometo nada.','Lía: Todas las mañanas, antes de abrir los ojos, digo sus nombres. Por si la niebla volvió.@sad','> Bastián no se ríe.','Bastián: Yo los tengo escritos dentro del guante. Desde el bosque.@sad','Ayla: ¿Y si los escribimos los tres? Así, si a uno se le borra, quedan dos.@happy']],
 ['f3',f=>f.cap2,['Ayla: Bastián, ¿a ti te da miedo algo? De verdad.','Bastián: Que me necesiten y yo esté dormido.@sad','Lía: Por eso siempre haces la primera guardia. Y la segunda.','Bastián: Y a veces la tercera.','Ayla: Hoy la hago yo. Brasa alumbra y yo miro. Duerme.','Brasa: ¡Fiu! Si viene algo, chisporroteo.@happy']],
 ['f4',f=>f.aurora,['Lía: Pienso mucho en Ilana. Ella también tenía a alguien que la cuidaba.','Bastián: Y él se quedó atrás para que ella pudiera escapar.','Ayla: ¿Ustedes harían eso por mí?','Bastián: Sin pensarlo.','Lía: Yo no.@mad','> Los dos la miran.','Lía: Yo te agarraría del brazo y correríamos los tres. Nadie se queda atrás.@happy']],
 ['f5',f=>f.cobre1,['Ayla: En Luminara tienen luz toda la noche, y nadie mira el cielo.','Lía: Aquí hay menos luz, y se ve todo.','Bastián: Mi papá decía que las estrellas son faroles que nadie tuvo que encerrar.@happy','Ayla: Cuando esto termine, quiero que Ilana vea este cielo.']],
 ['f6',f=>f.fin2,['Bastián: ¿Y ahora qué hacemos? Digo, sin niebla.','Lía: Dormir hasta tarde.@happy','Bastián: Yo puse mi nombre en la lista de guardias. Pero pedí los domingos libres.','Ayla: ¿Para qué?','Bastián: Para acampar en tu patio. Ya no me asustan los búhos.@happy']]].map(q=>[q[0],q[1],lins(q[2])]);
async function campamento(e){const f=S.flags,G=f.fog||(f.fog={});if(!f.lia||!f.bas){await say([['','La fogata del pueblo. Alguien siempre deja leña para el que viene.'],['Brasa','¡Fiu! Cuando estén los tres juntos, aquí podrán descansar y conversar.']]);return}
 const i=await ask('El fuego está encendido. ¿Descansan un rato?',[['Sentarse junto al fuego','El grupo recupera toda la vida y la energía, y conversa.'],['Seguir el camino','']]);if(i!==0)return;
 await fade(1);heal();updMini();const q=FOGATA.find(q=>!G[q[0]]&&q[1](f));cineOn('fogata');await fade(0);
 await say([['','El grupo se sienta alrededor del fuego.',{c:'fogata'}],...(q?q[2]:[['','Hoy nadie tiene ganas de hablar. Miran el fuego, y con eso basta.']]),['','Descansaron. Vida y energía al máximo.']]);if(q){G[q[0]]=1;S.party.forEach(h=>h.vin=Math.min(100,h.vin+8))}}
{const _r=runTalk;runTalk=async function(e){if(e&&e.dec==='fogata'&&S.mode==='map'){S.busy=true;try{await campamento(e)}finally{S.busy=false}return}return _r(e)}}
/* Brasa se aparta un poco para que se vea a Ayla cuando descansa o habla */
function apartaBrasa(){const q=POSE.aren&&AYF&&!P.moving&&S.mode==='map'?S.talking&&DICE?1:Math.min(1,Math.max(0,S.t-QUI-7.6)*2):0,x=FOL.fx+(P.fx-FOL.fx)*FOL.v-P.fx;return q?(P.dir==='left'?1:-1)*q*Math.max(0,1.15-Math.abs(x)):0}
/* arreglo de retratos: hombreras que habían quedado transparentes y un parche blanco */
function curaRet(){const Z=(n,k,x,y,pinta,ok,max)=>{const R=RET[n]&&RET[n].E&&RET[n].E[k],s=R&&(R.im||R);if(!s||!s.getContext)return;const g=s.getContext('2d'),w=s.width,h=s.height,D=g.getImageData(0,0,w,h),d=D.data,V=new Uint8Array(w*h),Q=[y*w+x],L=[];if(!ok(d,Q[0]*4))return;V[Q[0]]=1;while(Q.length){const p=Q.pop();L.push(p);if(L.length>max)return;const X=p%w,Y=p/w|0;for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const i=X+a,j=Y+b;if(i<0||j<0||i>=w||j>=h)continue;const q=j*w+i;if(!V[q]&&ok(d,q*4)){V[q]=1;Q.push(q)}}}
  for(const p of L)pinta(d,p*4,p%w,p/w|0,x,y);g.putImageData(D,0,0);return L.length},hueco=(d,p)=>d[p+3]<200,metal=(d,p,X,Y,x,y)=>{const u=Math.min(1,Math.hypot(X-x,(Y-y)*1.2)/70),e=u<.45?[250,246,250]:u<.8?[214,204,220]:[160,146,176];d[p]=e[0];d[p+1]=e[1];d[p+2]=e[2];d[p+3]=255};
 return[Z('Ayla','happy',201,531,metal,hueco,14000),Z('Ayla','happy',197,444,(d,p)=>{d[p+3]=0},(d,p)=>d[p+3]>60&&Math.min(d[p],d[p+1],d[p+2])>170,6000),Z('Bastián','happy',153,550,metal,hueco,14000),Z('Bastián','mad',54,546,metal,hueco,14000)]}
/* mentón de Ayla enojada: más corto y redondo, como en sus otros retratos */
function mentonAyla(){const R=RET.Ayla&&RET.Ayla.E&&RET.Ayla.E.mad,s=R&&(R.im||R);if(!s||!s.getContext)return 0;const g=s.getContext('2d'),X0=262,Y0=352,w=118,h=72,m=mk(w,h),q=m.getContext('2d',{willReadFrequently:true});
 q.fillStyle='#fff';q.beginPath();q.moveTo(266-X0,Y0-Y0-4);q.lineTo(266-X0,355-Y0);q.bezierCurveTo(286-X0,377-Y0,308-X0,396-Y0,330-X0,396-Y0);q.bezierCurveTo(347-X0,396-Y0,358-X0,381-Y0,373-X0,362-Y0);q.lineTo(380-X0,-4);q.fill();
 const M=q.getImageData(0,0,w,h).data,D=g.getImageData(X0,Y0,w,h),d=D.data;let n=0;for(let y=0;y<h;y++)for(let x=0;x<w;x++){const p=(y*w+x)*4;if(d[p+3]<200)continue;const a=M[p+3]/255,X=x+X0,Y=y+Y0,viejo=X>=298&&X<=374&&Y>=368&&Y<=421&&Y<=(X<334?385+(X-298)*1.12:419-(X-334)*1.32);
  if(a<1&&viejo){d[p]=d[p]*a+8*(1-a);d[p+1]=d[p+1]*a+2*(1-a);d[p+2]=d[p+2]*a+6*(1-a);n++}
  if(a>0&&X>=284&&X<366&&Y>=371&&(d[p]<240||d[p+1]<165)){const e=Math.max(0,(Y-384)/12);d[p]=d[p]*(1-a)+(251-e*6)*a;d[p+1]=d[p+1]*(1-a)+(188-e*18)*a;d[p+2]=d[p+2]*(1-a)+(126-e*14)*a;n++}}g.putImageData(D,X0,Y0);return n}
