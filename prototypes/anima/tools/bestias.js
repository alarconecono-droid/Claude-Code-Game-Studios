// combates con las criaturas y efectos nuevos: node tools/bestias.js parte(0..3)
const {open}=require('./lib.js');(async()=>{const q=+process.argv[2]||0;const {b,p,errs}=await open('http://localhost:8123/prueba.html',{dpr:1});const e=s=>p.evaluate(s=>__X.ev(s),s);
await e(`newGame();S.party=newParty().slice(0,3);S.party.forEach(h=>{h.lv=14;recalc(h);h.hp=h.maxhp;h.pe=h.maxpe});titleEl.classList.add('hide');S.mode='map';0`);
const M=[['valle',['igniscama','estrigoja','erizarza'],'forest'],['mina',['cristalino','heraldo'],'cave'],['aurora',['reysombraja:1'],'gris'],['valle',['dracoigneo:1'],'ash']][q];
await e(`setLevel('${M[0]}');window.__r=0;battle(${JSON.stringify(M[1].map(s=>({sp:s.split(':')[0],lv:14,gu:s.includes(':')?1:0})))},{bg:'${M[2]}',boss:${M[1][0].includes(':')},title:'x'}).then(r=>__r=r);0`);
await p.waitForTimeout(5500);await p.screenshot({path:`cap/be${q}a.png`});
console.log(await e(`JSON.stringify(B.enemies.map(x=>[x.name,x.hp,x.atk,x.mag,x.shields,x.boss,x.anim.atk.length,x.anim.die.length]))+' héroes '+S.party.map(h=>h.maxhp+'/'+h.atk)`));
const F=[['ultima','doble','bFuego','granizo'],['rompe','d_mag_luz','muro','e_m_fuego'],['polvo','espora','marea','aurora'],['tormentaE','alud','torrente','raiz']][q];
for(const k of F){await e(`B.enemies.forEach(x=>{x.hp=x.maxhp=99999});S.party.forEach(h=>h.pe=999);window.__d=0;actSkill(S.party[0],SK['${k}'],B.enemies[0]).then(()=>__d=1);0`);let i=0;for(;i<60&&!await e('(B.ana||[]).some(a=>/^[sm]_/.test(a.n)&&a.t>a.d*.4)');i++)await p.waitForTimeout(40);await p.screenshot({path:`cap/be${q}_${k}.png`});console.log(k,i<60?'efecto OK':'SIN EFECTO',await e("(B.ana||[]).map(a=>a.n).join()"));for(let j=0;j<120&&!await e('__d');j++)await p.waitForTimeout(80)}
await e(`B.enemies[0].broken=true;B.enemies[0].brokenRound=99;window.__d=0;enemyTurn(B.enemies[0]).then(()=>__d=1);0`);await p.waitForTimeout(900);await p.screenshot({path:`cap/be${q}z.png`});for(let j=0;j<100&&!await e('__d');j++)await p.waitForTimeout(80);console.log('turno enemigo',await e('__d'));
console.log(errs.filter(x=>!/Driver|15 44/.test(x)));await b.close()})()
