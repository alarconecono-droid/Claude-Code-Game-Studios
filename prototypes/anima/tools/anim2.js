// hojas: parpadeo, caminata en el juego, entrada, preparación, victoria y cansancio
const {open}=require('./lib.js');const fs=require('fs');(async()=>{const {b,p,errs}=await open('http://localhost:8123/prueba.html',{vp:{width:412,height:860}});const E=s=>p.evaluate(s=>__X.ev(s),s);
const u=await E(`(()=>{const L=['Ayla','Lía','Bastián','Yako','Lucián'],o=mk(1560,5*172),g=o.getContext('2d');g.fillStyle='#557878';g.fillRect(0,0,o.width,o.height);L.forEach((n,r)=>{const F=NPF[n];let x=0;for(const s of[F[0].todo.q[0],F[0].todo.q.p[0],F[2].todo.q[0],F[2].todo.q.p[0],F[0].todo[1],F[0].todo[9],F[2].todo[1],F[2].todo[5],F[1].todo[3],F[3].todo[0],F[3].todo[1],F[3].todo[9]]){g.drawImage(s,x,r*172+170-s.height);x+=130}});return o.toDataURL()})()`);fs.writeFileSync('cap/an0.png',Buffer.from(u.split(',')[1],'base64'));
await E(`(()=>{newGame();S.party=newParty().slice(0,3);S.party.forEach(h=>{h.lv=20;recalc(h);h.hp=h.maxhp});S.flags={fin:1};S.mode='map';titleEl.classList.add('hide');setLevel('valle');placeP(14,100,'up');battle([{sp:'hojin',lv:9}],{trainer:true,title:'x'});enemyTurn=async()=>{};0})()`);
let i=1;const f=async()=>p.screenshot({path:`cap/an${i++}.png`,clip:{x:0,y:60,width:412,height:400}});
for(let k=0;k<200;k++){if(await E("S.mode==='battle'&&!!S.party[0].corre&&S.party[0].ox<W*.35"))break;await p.waitForTimeout(25)}await f();await p.waitForTimeout(2600);
await E(`S.party[1].hp=5;S.party[0].prep=S.t;S.party[2].vic=S.t;0`);await p.waitForTimeout(200);await f();await p.waitForTimeout(1500);await f();
console.log(errs.filter(e=>!/Driver/.test(e)));await b.close()})()
