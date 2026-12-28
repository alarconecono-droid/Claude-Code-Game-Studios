const {open}=require('./lib.js');(async()=>{const {b,p,errs}=await open('http://localhost:8123/prueba.html',{vp:{width:412,height:860}});const E=s=>p.evaluate(s=>__X.ev(s),s);
await E(`(()=>{Object.defineProperty(HQ,'q',{get(){return 2},set(){}});Object.defineProperty(HQ,'lig',{get(){return 0},set(){}});newGame();S.party=newParty().slice(0,3);S.party.forEach(h=>{h.lv=20;recalc(h);h.hp=h.maxhp});S.mode='map';titleEl.classList.add('hide');setLevel('valle');placeP(14,100,'up');battle([{sp:"nadie",lv:12}],{trainer:true,title:'x'});0})()`);await p.waitForTimeout(5500);
for(let i=0;i<3;i++){console.log(await E("JSON.stringify([...B.enemies,...S.party].map(u=>[u.sp||u.id,(MALLA.dbg(u)*100).toFixed(2)+'%',u.spr.width]))"));await p.waitForTimeout(600)}
// dos capturas de la malla con reloj avanzando pero sprite fijo
await b.close()})()
