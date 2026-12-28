// node sim.js url jefe reps "mult,mult" perfil
const {open,skip}=require('./lib.js');
const J={guardian:[13,['aren','lia','bastian']],mago:[14,['aren','lia','bastian']],umbra:[15,['aren','lia','bastian']],ecoLia:[16,['aren','lia','luc']],gelaton:[16,['aren','lia','bastian']],automata:[17,['aren','lia','bastian']],prisma:[20,['aren','lia','bastian']],ecoBas:[20,['aren','lia','bastian']],cazador:[22,['aren','lia','luc']],nadie:[24,['aren','lia','bastian']],devorador:[26,['aren','lia','bastian']],balear:[28,['aren','lia','luc']],valerB:[28,['aren','lia','bastian']],granAn:[30,['aren','lia','bastian']],nieblaI:[31,['aren','lia','luc']]};
(async()=>{const [,,url,list,reps,mults]=process.argv;const {b,p,errs}=await open(url,{vp:{width:200,height:300}});
await p.click('#bStart');await skip(p,()=>!!localStorage.anima_partida_v3&&__anima.S.mode=='map'&&!__anima.S.busy);
await p.evaluate(P0=>{const now=performance.now.bind(performance),t0=now(),st=window.setTimeout.bind(window);performance.now=()=>t0+(now()-t0)*400;window.setTimeout=(f,ms,...a)=>st(f,Math.min(1,(ms||0)/400),...a);const ch=new MessageChannel(),q=[];ch.port1.onmessage=()=>{const f=q.shift();f&&f(performance.now())};window.requestAnimationFrame=f=>{if(f.name==='frame')return 0;q.push(f);ch.port2.postMessage(0);return 1};__T.PREFs().toq=0;__T.PREFs().cal=1;
 window.POBRE=P0.p;window.NUEVO=P0.n;window.BUILD=P0.b;window.__uno=async(sp,lv,ids,perfil,m)=>{const A=__anima,S=A.S,B=A.B,q=s=>document.querySelector(s);__T.PREFs().jef=m?0:1;
  const B0={aren:[130,30,18,12,10,8,12,'espada'],lia:[102,46,14,17,8,12,15,'arco'],bastian:[146,28,16,11,13,9,9,'lanza'],yako:[120,34,17,13,10,10,17,'cadena'],luc:[98,52,11,20,8,14,14,'baston']};
  const D=JSON.parse(localStorage.anima_partida_v3);D.party=ids.map(id=>{const b=B0[id],o={hp:b[0],pe:b[1],atk:b[2],mag:b[3],def:b[4],res:b[5],spd:b[6]};for(let l=1;l<lv;l++){for(const k of['atk','mag','def','res'])o[k]=Math.round(o[k]*1.08+1);o.spd++;o.hp+=14;o.pe+=3}return{id,lv,xp:0,hp:9999,pe:999,vin:40,base:o,eq:{arma:b[7]+(POBRE?(lv>=20?2:1):lv>=20?3:2),armadura:POBRE?'tunica':'cota',accesorio:POBRE?null:id=='aren'?'amuleto':'anillo'},sup:null,ast:lv>=14?3:2,inv:9}});D.bn=[];D.flags={rec_mesa:1,oria:1,lia:1,bas:1,tut:1,rec_lago:1,rec_puente:1};D.inv={pocion:4,pocionM:3,lagrima:2,eter:2};localStorage.anima_partida_v3=JSON.stringify(D);
  if(!__cargar())throw new Error('carga');if(BUILD)S.party.forEach((h,i)=>{h.sin={[h.elem]:Math.min(25,h.lv)};__T.bdPlan(h,BUILD==='of'?(h.mag>h.atk?'Magia':'Ataque'):{aren:'Ataque',lia:'Apoyo',bastian:'Defensa',luc:'Magia',yako:'Ataque'}[h.id]);h.hp=9999;h.pe=999});S.party.forEach(h=>{h.hp=Math.min(h.hp,h.maxhp);h.pe=Math.min(h.pe,h.maxpe)});S.mode='map';
  let fin=null,peor=1,ko=0,its=0,golpe=0,sk=null,it=null,im='',err=null;const vivos0=new Set();A.battle([{sp,lv}],{boss:true,title:'x',bg:'forest'}).then(r=>fin=r,e=>err=e);
  const ph={},t0=now();while(!fin){if(err)throw err;if(now()-t0>25000)return{r:'colgado',t:q('#cmd').innerText.slice(0,80)};await new Promise(r=>st(r,0));
   const H=S.party;for(const h of H){if(ph[h.id]!=null&&h.hp<ph[h.id])golpe=Math.max(golpe,(ph[h.id]-h.hp)/h.maxhp);if(ph[h.id]>0&&h.hp<=0)ko++;ph[h.id]=h.hp}
   if(B.on)peor=Math.min(peor,H.reduce((s,h)=>s+Math.max(0,h.hp)/h.maxhp,0)/H.length);
   if(S.vicDone){const l=q('#vic h2').textContent;if(l=='Derrota'){fin='lose';break}await new Promise(r=>st(r,2));S.vicDone&&S.vicDone();continue}
   if(q('#dlg.on')){const s=q('#dlg .saltar');s&&s.style.display!='none'?s.click():q('#dlg').onclick&&q('#dlg').onclick();continue}
   const bt=[...document.querySelectorAll('#cmd button')].filter(b=>!b.disabled);if(!bt.length)continue;const T=(q('#cmd .ttl')||{}).textContent||'',by=r=>bt.find(b=>r.test(b.textContent)),u=B.active,al=H.filter(h=>h.hp>0),e=B.enemies[0];if(!u)continue;let x;const bueno=perfil=='cuidadoso',lim=bueno?.45:.35,low=al.filter(h=>h.hp<h.maxhp*lim).sort((a,b)=>a.hp/a.maxhp-b.hp/b.maxhp);
   if(/^Turno de/.test(T)){const rec=by(/^Recordar/),ani=by(/^Invocar/);
    if(rec&&Math.random()<(bueno?.35:.4))x=rec;
    else if(H.some(h=>h.hp<=0)&&S.inv.lagrima>0){it=/^Lágrima/;x=by(/^Objetos/);its++}
    else if(ani&&(bueno?(u.id=='lia'?low.length:true):Math.random()<.6))x=ani;
    else if(low.length&&bueno&&u.id=='lia'&&u.pe>=8){sk=/Marea san/;x=by(/^Habilidades/)}
    else if(low.length&&(S.inv.pocionM||S.inv.pocion)){it=S.inv.pocionM?/^Poción mayor/:/^Poción ×/;x=by(/^Objetos/);its++}
    else if(bueno&&u.pe<8&&S.inv.eter>0&&Math.random()<.5){it=/^Éter/;x=by(/^Objetos/)}
    else{const i=by(/^Impulso/),k=B.round+u.id,pts=u.imp;if(i&&im!==k+pts&&(bueno?e.broken||pts>=3:Math.random()<.4)){im=k+pts;x=i;if(bueno)for(let n=1;n<pts;n++);}
     else if(u.pe>=9&&Math.random()<(bueno?.75:.45)){sk=null;x=by(/^Habilidades/)}else x=by(/^Atacar/)}}
   else if(/^Habilidades/.test(T)){const nn=[...Object.values(__T.HAB5).flat()].map(k=>__T.SK[k].name),nm=b=>b.querySelector('span').firstChild.textContent;if(NUEVO&&!sk){const bs=bt.filter(b=>b.classList.contains('apo')&&!/Marea san|Manant|Abrazo|Savia/.test(b.textContent)).filter(b=>{const K=Object.values(__T.SK).find(k=>k.name===nm(b));return K&&!__T.bfActivo(u,K)});if(bs.length&&Math.random()<(bueno?.5:.2)){bs[bs.length*Math.random()|0].click();continue}}
    const L=bt.filter(b=>!/Volver|Marea san|Savia|Manant/.test(b.textContent)&&!b.classList.contains('apo')&&(NUEVO||!nn.includes(nm(b))));x=sk&&by(sk)||L[L.length*Math.random()|0]||by(/Volver/);if(x&&/Volver/.test(x.textContent))sk=null}
   else if(/^Objetos/.test(T))x=it&&by(it)||by(/Volver/);
   else if(/elige aliado/.test(T))x=(/^Éter/.test(T)?bt.find(b=>b.textContent.includes(u.name)):low.length&&bt.find(b=>b.textContent.includes(low[0].name)))||bt[0];
   else x=bt[0];
   x&&x.click()}
  return{r:fin,ro:B.round,peor,ko,its,golpe}}},{p:!!process.env.POBRE,n:!!process.env.NUEVO,b:process.env.BUILD||''});
for(const sp of list.split(','))for(const m of mults.split(',').map(Number))for(const pf of ['cuidadoso','basico']){const R=[];for(let i=0;i<+reps;i++){const o=await p.evaluate(([a])=>__uno(...a).catch(e=>({r:'ERR '+(e.stack||e).toString().slice(0,200)})),[[sp,...J[sp],pf,m]]);R.push(o);if(o.r!='win')await fresh()}
 const W=R.filter(r=>r.r=='win').length,av=k=>R.reduce((s,r)=>s+(r[k]||0),0)/R.length;console.log(`${process.env.BUILD?('B-'+process.env.BUILD+' '):'SIN  '}${sp.padEnd(9)} x${m} ${pf.padEnd(9)} gana ${W}/${R.length} rondas ${av('ro').toFixed(1)} vidaMin ${(av('peor')*100)|0}% KO ${av('ko').toFixed(1)} objetos ${av('its').toFixed(1)} golpeMax ${(av('golpe')*100)|0}%`,[...new Set(R.map(r=>r.r))].filter(x=>!/^(win|lose)$/.test(x)).join())}
async function fresh(){/* tras derrota: aceptar y 'intentar otra vez' queda en bucle; se abandona esa promesa */await p.evaluate(()=>{const S=__anima.S;__anima.B.on=false;__anima.B.active=null;S.vicDone=null;document.querySelector('#vic').classList.add('hide');document.querySelector('#ask').classList.add('hide');document.querySelector('#cmd').innerHTML='';S.talking=false;S.busy=false})}
if(errs.filter(e=>/PAGEERR/.test(e)).length)console.log(errs.slice(0,3));await b.close()})()
