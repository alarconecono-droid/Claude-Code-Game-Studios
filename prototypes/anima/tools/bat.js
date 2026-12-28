// simula combates: node bat.js file out idx/total reps
const {open,skip}=require('./lib.js');
const CASES=[['valle',2,['aren'],[{sp:'brotin',lv:2}],{wild:1}],['bruma',2,['aren','lia'],[{sp:'bruma',lv:2,weak:['espada','arco'],sh:2}],{trainer:1}],['borron',3,['aren','lia'],[{sp:'borron',lv:3}],{trainer:1}],['yakoD',4,['aren','lia','bastian'],[{sp:'yakoD',lv:4}],{trainer:1}],
['guardian',10,['aren','lia','bastian'],[{sp:'guardian',lv:10}],{boss:1}],['mago',14,['aren','lia','bastian'],[{sp:'mago',lv:14}],{boss:1}],['prisma',17,['aren','lia','bastian'],[{sp:'prisma',lv:17}],{boss:1}],['umbra',20,['aren','lia','luc'],[{sp:'umbra',lv:20}],{boss:1}],['ecoLia',16,['aren','lia','yako'],[{sp:'ecoLia',lv:16}],{boss:1}],['ecoBas',20,['aren','lia','bastian'],[{sp:'ecoBas',lv:20}],{boss:1}],['cazador',22,['aren','lia','bastian'],[{sp:'cazador',lv:22}],{boss:1}],['nadie',24,['aren','lia','bastian'],[{sp:'nadie',lv:24}],{boss:1}]];
(async()=>{const f=process.argv[2],[i,n]=process.argv[3].split('/').map(Number),reps=+process.argv[4]||2;const {b,p,errs}=await open(f);
await p.evaluate(()=>{const s=performance.now.bind(performance);/* tiempo x12 */const st=window.setTimeout;const t0=s();performance.now=()=>t0+(s()-t0)*12;window.setTimeout=(f,ms,...a)=>st(f,(ms||0)/12,...a);const r=requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>r(()=>f(performance.now()))});
await p.click('#bStart');await skip(p,()=>!!localStorage.anima_partida_v3&&__anima.S.mode=='map'&&!__anima.S.busy);
for(const [k,c] of CASES.entries()){if(k%n!=i)continue;for(let r=0;r<reps;r++){
 // preparar partida
 await p.evaluate(({ids,lv})=>{const B0={aren:[130,30,18,12,10,8,12,'espada1'],lia:[102,46,14,17,8,12,15,'arco1'],bastian:[146,28,16,11,13,9,9,'lanza1'],yako:[120,34,17,13,10,10,17,'cadena1'],luc:[98,52,11,20,8,14,14,'baston1']};
  const w2=lv>=9,D=JSON.parse(localStorage.anima_partida_v3);D.party=ids.map(id=>{const b=B0[id],o={hp:b[0],pe:b[1],atk:b[2],mag:b[3],def:b[4],res:b[5],spd:b[6]};for(let l=1;l<lv;l++){for(const k of['atk','mag','def','res'])o[k]=Math.round(o[k]*1.08+1);o.spd++;o.hp+=14;o.pe+=3}return{id,lv,xp:0,hp:o.hp,pe:o.pe,vin:30,base:o,eq:{arma:w2?b[7].replace('1','2'):b[7],armadura:w2?'cota':'tunica',accesorio:null},sup:null,ast:lv>=14?3:lv>=6?2:1,inv:9}});D.bn=[];D.flags={rec_mesa:1,oria:1,lia:1,bas:1,tut:1,rec_lago:1,rec_puente:1};D.inv={pocion:5,pocionM:3,lagrima:2,eter:2};localStorage.anima_partida_v3=JSON.stringify(D)},{ids:c[2],lv:c[1]});
 await p.evaluate(()=>{window.__load&&0});
 // cargar via código interno: usa #bCont tras showTitle no expuesto -> recargar estado manual
 await p.evaluate(()=>{const A=__anima,S=A.S,D=JSON.parse(localStorage.anima_partida_v3);const src=S.party[0];const HD=window.__HD;S.__d=D});
 const out=await p.evaluate(async c=>{const A=__anima,S=A.S,D=S.__d;return typeof window.__cargar},c);
 if(out!='function'){console.log('falta gancho');await b.close();return}
 await p.evaluate(()=>window.__cargar());
 await p.evaluate(c=>{window.__r=null;__anima.S.busy=true;__anima.battle(c[3],{...c[4],title:'x',bg:'forest'}).then(r=>window.__r=r)},c);
 let peor=1,t0=Date.now(),perd=0;while(Date.now()-t0<40000){const s=await p.evaluate(()=>{const A=__anima,B=A.B,S=A.S,q=s=>document.querySelector(s);if(window.__r)return{fin:window.__r,round:B.round};
   const vis=e=>e&&!e.classList.contains('hide');if(S.vicDone){const l=q('#vic h2').textContent=='Derrota';if(l){return{fin:'lose',round:B.round}}S.vicDone();return{}}
   if(q('#dlg.on')){const s=q('#dlg .saltar');(s&&s.style.display!='none')?s.click():q('#dlg').onclick&&q('#dlg').onclick();return{}}
   const bt=[...document.querySelectorAll('#cmd button')].filter(b=>!b.disabled);if(!bt.length)return{};const T=(q('#cmd .ttl')||{}).textContent||'',by=r=>bt.find(b=>r.test(b.textContent));
   const u=B.active,H=S.party.filter(h=>h.hp>0),low=H.filter(h=>h.hp<h.maxhp*.42);let x;
   if(/^Turno de/.test(T)){const a=by(/^Invocar/);if(a&&u.vin>=100)x=a;else if(by(/^Recordar/)&&Math.random()<.3)x=by(/^Recordar/);else if(low.length&&u.id=='lia'&&u.pe>=10){window.__sk=/Marea|Manantial/;x=by(/^Habilidades/)}else if(S.party.some(h=>h.hp<=0)&&S.inv.lagrima>0){window.__it=/Lágrima/;x=by(/^Objetos/)}else if(low.length&&(S.inv.pocionM>0||S.inv.pocion>0)){window.__it=S.inv.pocionM>0?/Poción mayor/:/^Poción ×/;x=by(/^Objetos/)}
     else{const ro=B.enemies.some(e=>e.broken&&e.hp>0),imp=by(/^Impulso/);if(imp&&ro&&!/●/.test(imp.textContent.replace(/○/g,''))==false&&window.__im!==B.round+u.id){window.__im=B.round+u.id;x=imp}else if(u.pe>=14&&Math.random()<.7){window.__sk=null;x=by(/^Habilidades/)}else x=by(/^Atacar/)}}
   else if(/^Habilidades/.test(T)){const L=bt.filter(b=>!/Volver|Marea san|Muro|Savia|Manant|Égida/.test(b.textContent));x=window.__sk&&by(window.__sk)||L[L.length*Math.random()|0]||by(/Volver/)}
   else if(/^Objetos/.test(T))x=by(window.__it)||by(/Volver/);
   else if(/elige aliado/.test(T))x=low.length&&bt.find(b=>b.textContent.includes(low[0].name))||bt[0];
   else x=bt[0];
   x&&x.click();return{hp:H.reduce((s,h)=>s+h.hp/h.maxhp,0)/S.party.length}});if(s.fin){perd=s;break}if(s.hp!=null)peor=Math.min(peor,s.hp);await p.waitForTimeout(12)}
 console.log(`${c[0]} nv${c[1]}: ${perd?perd.fin:'SIN TERMINAR '+JSON.stringify(await p.evaluate(()=>[document.querySelector('#cmd').innerText.slice(0,120),__anima.B.round,!!__anima.B.active]))} rondas=${perd.round} vidaMin=${(peor*100)|0}%`);
 if(!perd||perd.fin=='lose'){await p.reload();await p.waitForFunction(()=>window.__anima&&__anima.S.mode=='title',null,{timeout:120000});await p.evaluate(()=>{const s=performance.now.bind(performance);const st=window.setTimeout;const t0=s();performance.now=()=>t0+(s()-t0)*12;window.setTimeout=(f,ms,...a)=>st(f,(ms||0)/12,...a);const r=requestAnimationFrame.bind(window);window.requestAnimationFrame=f=>r(()=>f(performance.now()))});await p.click('#bCont');await p.waitForTimeout(500)}
}}
console.log('errs',errs.filter(e=>!/GL Driver|sin sitio/.test(e)).slice(0,6));await b.close()})()
