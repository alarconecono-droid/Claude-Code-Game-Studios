const {open}=require('./tools/lib.js');(async()=>{const {b,p,errs}=await open('http://localhost:8123/prueba.html',{vp:{width:+process.argv[2]||390,height:844}});const E=s=>p.evaluate(s=>__X.ev(s),s);let mal=0;const ok=(t,c,x='')=>{if(!c)mal++;console.log(c?'OK   ':'FALLA',t,c?'':x)};
const T=async s=>{const l=p.locator(s).first();await l.scrollIntoViewIfNeeded();await l.click({timeout:4000,force:s.startsWith("[data-es=\"don|")});await p.waitForTimeout(120)};const cap=async n=>{await p.waitForTimeout(250);await p.screenshot({path:'ev/n'+n+'.png'})};
await E(`(()=>{newGame();const N=newParty();S.party=N.slice(0,3);S.banca=N.slice(3);['brotin','hongo','ondino','ventisca','lucela','aurelia','polilla','glacial','musgel','llamin','brotin','brotin','nombrado','hongo'].forEach((k,i)=>addSpirit(k,3+i%7));S.mode='map';titleEl.classList.add('hide');MT='esp';openGroup();0})()`);await p.waitForTimeout(900);
await cap('q1');ok('14 tarjetas',await p.locator('.esc').count()===14);ok('fotos de dueño',await p.locator('.esc .fot').count()===await E('TD().filter(h=>h.sup).length'));
const nv=()=>E(`[...document.querySelectorAll('.esc')].map(e=>S.spirits.find(s=>s.uid===+e.dataset.es.split('|')[1]))`);
let L=(await nv()).map(s=>s.lv);ok('orden por nivel',L.every((v,i)=>!i||L[i-1]>=v),L);await T('[data-es=rev]');L=(await nv()).map(s=>s.lv);ok('orden inverso',L.every((v,i)=>!i||L[i-1]<=v),L);await T('[data-es=rev]');
for(const k of['afin','tipo','nombre','dueno','nuevo']){await p.selectOption('#esO',k);ok('orden '+k,await p.locator('.esc').count()===14)}ok('orden se recuerda',(await E(`JSON.parse(localStorage.getItem(PKEY)).esO`))==='nuevo');await p.selectOption('#esO','nivel');
for(const f of['libres','uso','rep','fav','agua']){await T(`[data-es="fil|${f}"]`);console.log('   filtro',f,await p.locator('.esc').count())}await T('[data-es="fil|todos"]');
/* dar por personaje, con intercambio */
const a0=await E('S.party[0].sup'),b0=await E('S.party[1].sup');await T('[data-es="para|aren"]');await cap('q2');await T(`[data-es="dar|${b0}"]`);ok('intercambia',await E(`S.party[0].sup===${b0}&&S.party[1].sup===${a0}`));await T('.hoja [data-es="para|aren"]');
/* detalle y proteger */
const lib=await E('S.spirits.find(s=>!TD().some(h=>h.sup===s.uid)&&s.sp==="musgel"||0)||S.spirits.find(s=>!TD().some(h=>h.sup===s.uid))');await T(`[data-es="ver|${lib.uid}"]`);await cap('q3');await T(`[data-es="fav|${lib.uid}"]`);
await T(`[data-es="lleva|${lib.uid}|lia"]`);ok('dar desde la hoja',await E(`S.party.find(h=>h.id==='lia').sup===${lib.uid}`));await T(`[data-es="lleva|${lib.uid}|lia"]`);ok('quitar desde la hoja',await E(`!S.party.find(h=>h.id==='lia').sup`));
/* fusionar */
const base=await E('S.party[0].sup');await T(`[data-es="ver|${lib.uid}"]`);await T(`[data-es="ver|${base}"]`);await T(`.hoja [data-es="base|${base}"]`);
const no=await E('S.spirits.find(s=>s.sp==="nombrado").uid');await T(`[data-es="don|${no}"]`);await T(`[data-es="don|${lib.uid}"]`);ok('aviso encima',await E(`(()=>{const b=banEl.getBoundingClientRect();banEl.style.pointerEvents='auto';const e=document.elementFromPoint(b.x+b.width/2,b.y+b.height/2);banEl.style.pointerEvents='';return e===banEl})()`));ok('no deja fusionar únicos ni protegidos',await E('ES.don.size===0'));await cap('q4');
await T('[data-es=rep]');const rp=await E('ES.don.size');ok('marca repetidos',rp>0,rp);await cap('q5');
const pr=await E('(()=>{const n=fusCalc(esDe(ES.base),[...ES.don].map(esDe)).n;return [n.sp,n.lv,n.af,n.her]})()'),n0=await E('S.spirits.length');
await T('[data-es=fus]');ok('pide confirmación',await E('S.spirits.length')===n0);await T('[data-es=fus]');await p.waitForTimeout(700);await cap('q6');
const re=await E(`(()=>{const n=esDe(${base});return [n.sp,n.lv,n.af,n.her]})()`);ok('resultado = vista previa',JSON.stringify(pr)===JSON.stringify(re),JSON.stringify([pr,re]));ok('desaparecen los usados',await E('S.spirits.length')===n0-rp);ok('sigue con su dueño',await E('S.party[0].sup')===base);
/* igual que la fusión de antes, uno a uno */
ok('misma cuenta que antes',await E(`(()=>{const g=S.spirits;let m=0;for(const[a,c]of[['brotin','hongo'],['hongo','brotin'],['ondino','lucela'],['llamin','llamin']])for(const l of[1,5,11,14]){const x={uid:901,sp:a,lv:l,xp:7,af:20},y={uid:902,sp:c,lv:l,xp:0,af:0};ES.her=null;const n=fusCalc(x,[y]).n;S.spirits=[x,y];unirEsp(901,902);if(n.sp!==x.sp||n.lv!==x.lv||n.xp!==x.xp||n.af!==x.af||!!n.desp!==!!x.desp)m++}S.spirits=g;TD().forEach(recalc);return m===0})()`));
await T('[data-es^="fin|"]');ok('vuelve al detalle',await p.locator('.hoja .gr').count()===1);ok('guardado',await E(`JSON.parse(localStorage.getItem(SKEY)).spirits.length===S.spirits.length`));
await T('[data-es="v|fus"]');ok('paso 1 al entrar',await p.locator('.paso').count()===1);await T('[data-es="v|dex"]');ok('espiritario',await p.locator('.dex>div').count()===await E('DEX.length'));
await T('[data-tab=equipo]');await T('[data-eq="aren|esp"]');ok('foto en equipo',await p.locator('.eqo .fot').count()>0);await T('[data-tab=esp]');
ok('nada se sale',await E('mwin.scrollWidth<=mwin.clientWidth'));ok('objetivos ≥44',await E(`[...mwin.querySelectorAll('[data-es]')].every(e=>e.offsetHeight>=43)`));
await E('(()=>{S.spirits=[];TD().forEach(h=>{h.sup=null;recalc(h)});renderModal();0})()');ok('vacío',await p.locator('.empty').count()>0);
console.log('fallos',mal,errs.filter(e=>!/Driver/.test(e)));await b.close()})().catch(e=>{console.log('ERR',e.message.slice(0,500));process.exit(1)})
