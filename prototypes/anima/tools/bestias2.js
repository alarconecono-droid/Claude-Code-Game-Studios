// mapa, menú, haz, inglés y encargo de guardianes
const {open}=require('./lib.js');(async()=>{const {b,p,errs}=await open('http://localhost:8123/prueba.html',{dpr:1});const e=s=>p.evaluate(s=>__X.ev(s),s);
const lv=n=>`S.party=newParty().slice(0,3);S.flags.pLia=1;S.party.forEach(h=>{while(h.lv<${n}){h.xp=0;h.lv++;}recalc(h);h.hp=h.maxhp;h.pe=h.maxpe});`;
await e(`newGame();${lv(14)}titleEl.classList.add('hide');S.mode='map';setLevel('valle');0`);
for(const[i,g]of[[0,0],[1,8]]){await e(`{const g=GUAR[${g}];placeP(g.s[0],g.s[1]+2,'up');setLevel&&0}`);await p.waitForTimeout(900);await p.screenshot({path:`cap/bm${i}.png`})}
await e(`setLevel('aurora');placeP(GUAR[17].s[0],GUAR[17].s[1]+2,'up');0`);await p.waitForTimeout(1200);await p.screenshot({path:'cap/bm2.png'});
await e(`setLevel('valle');window.__r=0;battle([{sp:'pirolobo',lv:14},{sp:'luzgato',lv:14}],{bg:'forest'}).then(r=>__r=r);0`);
for(let i=0;i<200&&!await e("!!B.active&&B.active.side==='h'&&/Habilidades/.test(document.querySelector('#cmd').innerText)");i++){await e("S.party.forEach(h=>h.hp=h.maxhp);0");await p.waitForTimeout(100)}
await p.click('#cmd button:has-text("Habilidades")');await p.waitForTimeout(500);await p.screenshot({path:'cap/bm3.png'});
await e(`B.enemies.forEach(x=>x.hp=x.maxhp=9999);S.party[0].pe=99;window.__d=0;actSkill(S.party[0],SK.d_mag_luz,B.enemies[1]).then(()=>__d=1);0`);for(let i=0;i<80&&!await e("(B.ana||[]).some(a=>a.n==='s_haz'&&a.t>.14)");i++)await p.waitForTimeout(15);await p.screenshot({path:'cap/bm4.png'});
await e(`B.enemies[0].broken=true;B.enemies[0].brokenRound=99;0`);await p.waitForTimeout(700);await p.screenshot({path:'cap/bm5.png'});
console.log(errs.filter(x=>!/Driver|15 44/.test(x)));await b.close()})()
