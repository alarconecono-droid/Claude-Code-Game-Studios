/* ================= CINCO HABILIDADES NUEVAS POR PERSONAJE, BUFFS DE VERDAD Y BENDICIONES HEREDABLES ================= */
/* b: {buff:rondas}; f: fuerza (1 normal, 2 grande); self: solo quien la usa */
const BUFS={atk:['ATQ','#ffb27a','espada'],mag:['MAG','#c8a8ff','luz'],def:['DEF','#9ec8ff','escudo'],spd:['VEL','#a8f0c0','viento'],reg:['Regenera','#7dffb0','cura'],pe:['PE','#8fb8ff','eter'],crit:['Crítico','#ffe27a','arco'],eva:['Esquiva','#c9b4ff','sombra']};
const HNV=[4,8,10,12,16],HAB5={
 aren:['rompe','corazon','remolino','hogar','ultima'],lia:['certera','canto','granizo','halcon','abrazo'],bastian:['centinela','perfora','favor','vendaval','aguila'],yako:['zarpazo','hojas','sedienta','cuento','zarzas'],luc:['ascenso','orbe','campo','trueno','sinfin']};
Object.assign(SK,{
 rompe:{name:'Tajo rompescudos',cost:7,desc:'Espada a un enemigo, quita 2 escudos',target:'enemy',types:['espada'],hits:1,pow:1.35,stat:'atk',sh:2},
 corazon:{name:'Corazón ardiente',cost:8,desc:'Tu ATQ y MAG suben mucho 3 rondas',target:'self',kind:'buff',b:{atk:3,mag:3},f:2,ic:'fuego'},
 remolino:{name:'Remolino de brasas',cost:14,desc:'Espada y fuego a todos',target:'all',types:['espada','fuego'],hits:1,pow:1,stat:'atk'},
 hogar:{name:'Fuego de hogar',cost:14,desc:'ATQ y MAG del equipo ↑ 3 rondas',target:'party',kind:'buff',b:{atk:3,mag:3},ic:'fuego'},
 ultima:{name:'Última hoguera',cost:18,desc:'Fuego ×3 a un enemigo',target:'enemy',types:['fuego'],hits:3,pow:.95,stat:'mag'},
 certera:{name:'Flecha certera',cost:7,desc:'Arco a un enemigo, crítico fácil',target:'enemy',types:['arco'],hits:1,pow:1.6,stat:'atk',crit:.4},
 canto:{name:'Canto de la marea',cost:11,desc:'El equipo recupera PV 3 rondas',target:'party',kind:'buff',b:{reg:3},ic:'agua'},
 granizo:{name:'Lluvia helada',cost:13,desc:'Agua ×4 al azar',target:'rand',types:['agua'],hits:4,pow:.64,stat:'mag'},
 halcon:{name:'Ojo de halcón',cost:8,desc:'Tu ATQ sube mucho y das más críticos',target:'self',kind:'buff',b:{atk:3,crit:3},f:2,ic:'arco'},
 abrazo:{name:'Abrazo del lago',cost:19,desc:'Cura al equipo y sube su DEF',target:'party',kind:'heal',pow:1.7,stat:'mag',b:{def:3}},
 centinela:{name:'Postura del centinela',cost:7,desc:'Tu DEF sube mucho y recuperas PV',target:'self',kind:'buff',b:{def:3,reg:3},f:2,ic:'escudo'},
 perfora:{name:'Estocada perforante',cost:8,desc:'Lanza a un enemigo, quita 2 escudos',target:'enemy',types:['lanza'],hits:1,pow:1.45,stat:'atk',sh:2},
 favor:{name:'Viento a favor',cost:12,desc:'VEL y esquiva del equipo ↑ 3 rondas',target:'party',kind:'buff',b:{spd:3,eva:3},ic:'viento'},
 vendaval:{name:'Vendaval cortante',cost:14,desc:'Viento y lanza a todos',target:'all',types:['viento','lanza'],hits:1,pow:1.05,stat:'atk'},
 aguila:{name:'Caída del águila',cost:18,desc:'Lanza y viento: golpe enorme',target:'enemy',types:['lanza','viento'],hits:1,pow:2.6,stat:'atk'},
 zarpazo:{name:'Zarpazo doble',cost:7,desc:'Cadena ×2 a un enemigo',target:'enemy',types:['cadena'],hits:2,pow:.86,stat:'atk'},
 hojas:{name:'Mil hojas',cost:8,desc:'Tu VEL sube mucho y esquivas más',target:'self',kind:'buff',b:{spd:3,eva:3},f:2,ic:'planta'},
 sedienta:{name:'Raíces sedientas',cost:12,desc:'Planta a un enemigo, le roba PV',target:'enemy',types:['planta'],hits:1,pow:1.8,stat:'atk',robo:.4},
 cuento:{name:'Cuento junto al fuego',cost:12,desc:'ATQ del equipo ↑ y recupera PE',target:'party',kind:'buff',b:{atk:3,pe:3},ic:'luz'},
 zarzas:{name:'Cadena de zarzas',cost:17,desc:'Cadena y planta a todos',target:'all',types:['cadena','planta'],hits:1,pow:1.2,stat:'atk'},
 ascenso:{name:'Chispa ascendente',cost:7,desc:'Tu MAG sube mucho y das más críticos',target:'self',kind:'buff',b:{mag:3,crit:3},f:2,ic:'rayo'},
 orbe:{name:'Orbe de luz',cost:12,desc:'Luz a todos',target:'all',types:['luz'],hits:1,pow:1,stat:'mag'},
 campo:{name:'Campo magnético',cost:14,desc:'MAG y DEF del equipo ↑ 3 rondas',target:'party',kind:'buff',b:{mag:3,def:3},ic:'rayo'},
 trueno:{name:'Trueno rompescudos',cost:14,desc:'Rayo a un enemigo, quita 2 escudos',target:'enemy',types:['rayo'],hits:1,pow:1.9,stat:'mag',sh:2},
 sinfin:{name:'Relámpago sin fin',cost:19,desc:'Rayo ×5 al azar',target:'rand',types:['rayo'],hits:5,pow:.72,stat:'mag'},
 /* bendiciones: solo se consiguen por herencia, según el elemento de quien se fusiona */
 bFuego:{name:'Bendición de la brasa',cost:9,desc:'ATQ del equipo ↑ 3 rondas',target:'party',kind:'buff',b:{atk:3},ic:'fuego'},
 bAgua:{name:'Bendición del rocío',cost:10,desc:'El equipo recupera PV 3 rondas',target:'party',kind:'buff',b:{reg:3},ic:'agua'},
 bPlanta:{name:'Bendición del bosque',cost:8,desc:'DEF del equipo ↑ 3 rondas',target:'party',kind:'buff',b:{def:3},ic:'planta'},
 bViento:{name:'Bendición de la brisa',cost:8,desc:'VEL del equipo ↑ 3 rondas',target:'party',kind:'buff',b:{spd:3},ic:'viento'},
 bTierra:{name:'Piel de roca',cost:7,desc:'Tu DEF sube mucho 4 rondas',target:'self',kind:'buff',b:{def:4},f:2,ic:'tierra'},
 bLuz:{name:'Bendición del alba',cost:9,desc:'MAG del equipo ↑ 3 rondas',target:'party',kind:'buff',b:{mag:3},ic:'luz'},
 bSombra:{name:'Manto de sombra',cost:7,desc:'Esquivas más y das más críticos',target:'self',kind:'buff',b:{eva:3,crit:3},f:2,ic:'sombra'},
 bRayo:{name:'Bendición del trueno',cost:9,desc:'Críticos del equipo ↑ 3 rondas',target:'party',kind:'buff',b:{crit:3},ic:'rayo'}});
const BEND={fuego:'bFuego',agua:'bAgua',planta:'bPlanta',viento:'bViento',tierra:'bTierra',luz:'bLuz',sombra:'bSombra',rayo:'bRayo'};
const bendDe=s=>SP[s.sp].types.map(t=>BEND[t]).filter(Boolean);
const hab5=h=>HAB5[h.id].filter((k,i)=>h.lv>=HNV[i]);
const nuevaHab=h=>{const i=HNV.indexOf(h.lv);return i<0?[]:[`${esc(h.name)} aprende <b>${esc(SK[HAB5[h.id][i]].name)}</b>`]};
/* --- buffs en combate --- */
const bfN=sk=>sk.b||{def:sk.rondas||3};
const bfUp=(h,k)=>h.buffs&&h.buffs[k]>0,bfG=(h,k)=>bfUp(h,k)?(h.fz&&h.fz[k]>1?2:1):0;
const bfMul=(a,st)=>[1,1.3,1.5][bfG(a,st)]||1;/* ATQ y MAG: +30 %, o +50 % si es grande */
const bfDef=h=>[1.4,2.1,2.6][bfG(h,'def')],bfVel=u=>[1,1.4,1.7][bfG(u,'spd')],bfCrit=a=>[0,.25,.35][bfG(a,'crit')],bfEva=h=>[0,.25,.4][bfG(h,'eva')];
const bfActivo=(u,sk)=>(sk.target==='self'?[u]:aliveH()).every(h=>Object.keys(bfN(sk)).every(k=>bfUp(h,k)));
/* un buff grande no se rebaja si después llega uno normal; Impulso alarga la duración */
function ponBuf(u,sk){const im=Math.round(((u.pot||1)-1)/.4);for(const h of sk.target==='self'?[u]:aliveH()){h.buffs=h.buffs||{};h.fz=h.fz||{};let i=0;for(const[k,n]of Object.entries(bfN(sk))){const B_=BUFS[k];h.fz[k]=Math.max(bfUp(h,k)?h.fz[k]||1:1,sk.f||1);h.buffs[k]=Math.max(h.buffs[k]||0,n+im);sleep(i++*240).then(()=>pop(h,B_[0]+(sk.f>1?' ↑↑':' ↑'),B_[1]))}const c=BUFS[Object.keys(bfN(sk))[0]][1];if(sk.vinc)h.vin=Math.min(100,h.vin+sk.vinc);burst(h,c,14,100);fxAdd(h,[['novaH',.3,'c',.6],['aura',.26,'f',.75,c]])}
 if(bfN(sk).spd){B.next=calcOrder();renderOrder()}updParty()}
/* al cerrar la ronda: regeneran y luego se gastan */
function gastaBuf(){for(const h of S.party){const b=h.buffs||{};if(h.hp<=0){h.buffs={};continue}if(b.reg&&h.hp<h.maxhp){const a=Math.min(h.maxhp-h.hp,Math.round(h.maxhp*(bfG(h,'reg')>1?.12:.08)));h.hp+=a;pop(h,'+'+a,'#7dffb0')}if(b.pe&&h.pe<h.maxpe){const a=bfG(h,'pe')>1?8:4;h.pe=Math.min(h.maxpe,h.pe+a);pop(h,'PE +'+a,'#8fb8ff')}for(const k in b)if(--b[k]<=0)delete b[k]}updParty()}
const bufHTML=h=>h.hp>0&&h.buffs?Object.keys(h.buffs).filter(k=>h.buffs[k]>0).map(k=>`<img class="bfi" src="${iconURL(BUFS[k][2])}" alt="${BUFS[k][0]} arriba, ${h.buffs[k]} rondas">`).join(''):'';
function dibBuf(c,h,x,y){const L=Object.keys(h.buffs||{}).filter(k=>h.buffs[k]>0);L.forEach((k,i)=>drawIcon(c,BUFS[k][2],x-L.length*9+i*18,y,17))}
/* --- listas --- */
const habFila=(k,x='')=>`<li><img src="${iconURL(SK[k].types?SK[k].types[0]:SK[k].ic||(SK[k].kind==='heal'?'cura':'escudo'))}" alt=""><span><b>${esc(SK[k].name)}</b> · ${SK[k].cost} PE<br>${esc(SK[k].desc)}${x?`<em>${x}</em>`:''}</span></li>`;
const HABO=new Set();
function panelHab(h){const T=hsk(h),E=supSkills(h).filter(k=>!T.includes(k)),F=HAB5[h.id].map((k,i)=>[k,'Se aprende en nivel '+HNV[i]]).concat(ANI_SK[h.id].map((k,i)=>[k,`Al evolucionar su ánima (nivel ${EVA[i][0]})`])).filter(([k])=>!T.includes(k)),s=spiritOf(h);
 return`<details class="habs" data-hab="${h.id}" ${HABO.has(h.id)?'open':''}><summary>Habilidades: ${T.length+E.length}${F.length?` · ${F.length} por aprender`:''}</summary><ul>${T.map(k=>habFila(k)).join('')}${E.map(k=>habFila(k,'Gracias a '+esc(spNom(s)))).join('')}</ul>${F.length?`<b class="pa">Por aprender</b><ul class="fut">${F.map(([k,x])=>habFila(k,x)).join('')}</ul>`:''}</details>`}
mwin.addEventListener('toggle',e=>{const d=e.target;if(d.dataset&&d.dataset.hab)HABO[d.open?'add':'delete'](d.dataset.hab)},true);
{const st=document.createElement('style');st.textContent=`.habs{margin-top:6px;font-size:14px}.habs summary{min-height:44px;display:flex;align-items:center;font-weight:700;font-size:15px;color:var(--gold);cursor:pointer}.habs summary::before{content:'▸';width:18px}.habs[open] summary::before{content:'▾'}.habs ul{list-style:none;margin:0;padding:0}.habs li{display:flex;gap:9px;padding:6px 0;line-height:1.3;border-top:1px solid rgba(233,203,126,.14)}.habs li img{width:26px;height:26px;flex:none}.habs em{display:block;font-style:normal;color:var(--gold)}.habs .pa{display:block;margin:10px 0 4px}.habs .fut img{opacity:.5}
.bfi{width:15px;height:15px;margin-left:2px;vertical-align:-3px}
#cmd:has(.hab){grid-auto-rows:max-content}#cmd button.hab{height:auto;min-height:64px}#cmd button.hab small{white-space:normal;line-height:1.2}#cmd button.apo{border-left-color:#7fc4ff!important}#cmd button.volv{grid-column:1/-1;position:sticky;bottom:0;z-index:2;justify-content:center;background:#2a2230}
.her{max-height:146px;overflow-y:auto}.hoja .hd{margin:4px 0;font-size:14px;line-height:1.3}`;document.head.append(st)}
