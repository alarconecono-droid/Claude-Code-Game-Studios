const {open,skip}=require('./lib.js');(async()=>{const f=process.argv[2],o=process.argv[3];const {b,p,errs}=await open(f);
await p.click('#bStart');await p.waitForTimeout(2500);await p.screenshot({path:o+'-intro.png'});
await skip(p,()=>__anima.S.mode=='map'&&!__anima.S.busy&&!__anima.S.talking);await p.waitForTimeout(900);await p.screenshot({path:o+'-map.png'});
console.log('guardado tras intro:',await p.evaluate(()=>!!localStorage.anima_partida_v3));
await p.click('#bGroup');await p.waitForTimeout(400);
for(const t of ['estado','esp','equipo','objetos','mapa','diario','encargos','refugio','ajustes']){await p.click(`[data-tab=${t}]`);await p.waitForTimeout(250);await p.screenshot({path:`${o}-m-${t}.png`});console.log(t,await p.evaluate(()=>{const g=document.querySelector('#mwin');const small=[...g.querySelectorAll('button')].filter(b=>b.offsetHeight&&b.offsetHeight<40).length;return JSON.stringify({ancho:g.scrollWidth-g.clientWidth,alto:g.scrollHeight,bpeq:small})}))}
await p.click('#mclose');console.log('errs',errs);await b.close()})()
