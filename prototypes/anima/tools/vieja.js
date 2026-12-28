const {open,skip}=require('./lib.js');(async()=>{const {b,p,errs}=await open('http://localhost:8124/index.html',{vp:{width:412,height:860}});
await p.click('#bStart');await skip(p,()=>!!localStorage.anima_partida_v3&&__anima.S.mode=='map'&&!__anima.S.busy);
await p.evaluate(()=>{const d=JSON.parse(localStorage.anima_partida_v3),h=d.party[0];d.party=[h,{...JSON.parse(JSON.stringify(h)),id:'lia'},{...JSON.parse(JSON.stringify(h)),id:'bastian'}];d.party.forEach(h=>h.lv=24);d.flags={rec_mesa:1,oria:1,lia:1,bas:1,sello:1,bossDone:1,eldric:1,minaBoss:1,gris:1,kael:1,aurora:1,fin:1,nomN:'Alba'};localStorage.__v=JSON.stringify(d)});
await p.evaluate(()=>{window.onbeforeunload=null;__anima.S.mode='x'});await p.evaluate(()=>{const v=localStorage.__v;addEventListener('pagehide',()=>localStorage.anima_partida_v3=v);localStorage.anima_partida_v3=v});
await p.reload();await p.waitForFunction(()=>window.__anima&&__anima.S.mode=='title',null,{timeout:60000});await p.evaluate(()=>{});await p.click('#bCont');await p.waitForTimeout(3200);
console.log('carta:',await p.evaluate(()=>[document.querySelector('#dlg').innerText,__anima.S.party.length]));await p.screenshot({path:'cap/carta.png'});
console.log(await skip(p,()=>__anima.S.flags.carta&&!__anima.S.busy&&!__anima.S.talking,20000),await p.evaluate(()=>document.querySelector('#obj').textContent));await p.waitForTimeout(1500);await p.screenshot({path:'cap/tras.png'});
console.log(errs.filter(e=>!/GL Dr/.test(e)));await b.close()})()
