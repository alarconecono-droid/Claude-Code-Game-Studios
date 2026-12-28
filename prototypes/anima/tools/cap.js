const {open}=require('./lib.js');(async()=>{const {b,p,errs}=await open('http://localhost:8123/prueba.html',{vp:{width:412,height:860}});const sps=process.argv.slice(2);
await p.evaluate(()=>__X.ev(`(()=>{newGame();S.party=newParty().slice(0,3);S.mode='map';titleEl.classList.add('hide')})()`));let n=0;for(const sp of sps){
// reloj controlado para fotos exactas
await p.evaluate(sp=>{window.__sp=sp;if(!window.__pn){window.__pn=performance.now.bind(performance)}window.__ck=0;performance.now=()=>window.__ck;window.__ok=0;__X.ev('escenaCap(__sp,S.party[0]).then(()=>window.__ok=1);0')},sp);
for(const t of [500,1000,1500,1900,2200,2600,3600]){await p.evaluate(async t=>{window.__ck=t;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))},t);await p.screenshot({path:`cap/c${n++}.png`})}
await p.evaluate(()=>{window.__ck=9000;__X.ev('evoEl.click();0')});await p.waitForTimeout(150);console.log(sp,'cierra:',await p.evaluate(()=>window.__ok))}
console.log(errs);await b.close()})()
