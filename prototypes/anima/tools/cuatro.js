const {open}=require('./lib.js');(async()=>{const {b,p,errs}=await open('http://localhost:8123/prueba.html',{dpr:2});const e=s=>p.evaluate(s=>__X.ev(s),s);
await e(`newGame();S.party=newParty().slice(0,3);S.party.forEach(recalc);titleEl.classList.add('hide');S.mode='map';setLevel('canon');window.__b=battle([{sp:'setamor',lv:13},{sp:'kobold',lv:14}],{bg:'canyon'});0`);
await p.waitForTimeout(6000);const n=process.argv[2]||'';
await p.screenshot({path:'cap/q1.png'});
await e(`B.enemies.forEach(u=>u.atkT=S.t-9/FA);window.__h=setInterval(()=>B.enemies.forEach(u=>u.atkT=S.t-9/FA),10);0`);await p.waitForTimeout(700);await p.screenshot({path:'cap/q2.png'});
await e(`clearInterval(__h);B.enemies.forEach(u=>u.atkT=null);window.__of=animFrame;animFrame=u=>u.side==='e'?u.anim.atk[8]:__of(u);0`);await p.waitForTimeout(700);await p.screenshot({path:'cap/q3a.png'});
await e(`animFrame=u=>u.side==='e'?u.anim.die[14]:__of(u);0`);await p.waitForTimeout(700);await p.screenshot({path:'cap/q4.png'});
console.log(await e(`JSON.stringify([B.enemies.map(x=>[x.name,x.spr&&x.spr.width]),MSP.setamor,SPX.setamor,['kobold','osario','ojerizo','setamor'].map(k=>MANIM['e3_'+k].atk.length+' '+MANIM['e3_'+k].die.length)])`));console.log(errs.filter(x=>!/Driver/.test(x)));await b.close()})()
