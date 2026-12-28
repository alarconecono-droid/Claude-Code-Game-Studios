// tira: criatura quieta, golpeada y muriendo
const {open}=require('./lib.js');(async()=>{const {b,p,errs}=await open('http://localhost:8123/prueba.html',{vp:{width:412,height:860}});const E=s=>p.evaluate(s=>__X.ev(s),s);const sp=process.argv.slice(3);
await E(`(()=>{Object.defineProperty(HQ,'q',{get(){return 2},set(){}});Object.defineProperty(HQ,'lig',{get(){return 0},set(){}});newGame();S.party=newParty().slice(0,3);S.party.forEach(h=>{h.lv=20;recalc(h);h.hp=h.maxhp=9999});S.flags={fin:1};S.mode='map';titleEl.classList.add('hide');setLevel('valle');placeP(14,100,'up');battle(${JSON.stringify(sp.map(s=>({sp:s,lv:9})))},{trainer:true,title:'x'});enemyTurn=async()=>{};0})()`);await p.waitForTimeout(4500);
await p.evaluate(()=>{window.requestAnimationFrame=()=>0});await p.waitForTimeout(300);const paso=(n,dt)=>E(`(()=>{window.__fr=1;for(let i=0;i<${n};i++){S.t+=${dt};ctx.setTransform(DPR,0,0,DPR,0,0);drawBattle(${dt});REV.run();MALLA.vuelca()}0})()`);
const cl={x:0,y:50,width:260,height:400};const foto=i=>p.screenshot({path:`cap/${process.argv[2]}${i}.png`,clip:cl});await foto(0);
await E(`(()=>{B.enemies.forEach(e=>e.flash=1);0})()`);await paso(4,.016);await foto(1);await paso(8,.016);await foto(2);
await E(`(()=>{B.enemies.forEach(e=>{e.hp=0});0})()`);for(let i=3;i<6;i++){await paso(i===3?10:14,.016);await foto(i)}
console.log(errs.filter(e=>!/Driver/.test(e)));await b.close()})()
