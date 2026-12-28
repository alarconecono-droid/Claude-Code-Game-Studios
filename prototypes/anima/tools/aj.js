const {open}=require('./lib.js');(async()=>{const {b,p,errs}=await open('http://localhost:8123/prueba.html',{vp:{width:412,height:860}});const E=s=>p.evaluate(s=>__X.ev(s),s);
await E(`(()=>{Object.defineProperty(HQ,'q',{get(){return this._q??2},set(v){this._q=v}});hqTick=()=>{};newGame();S.party=newParty().slice(0,3);S.flags={fin:1,bas:1,lia:1};S.mode='map';titleEl.classList.add('hide');showMapUI(true);setLevel('valle');placeP(34,113,'up')})()`).catch(e=>console.log(e.message.slice(0,200)));
await p.waitForTimeout(800);await E(`(()=>{const d=document.createElement('div');mwin.appendChild(d);d.id='zz';d.innerHTML=panelAjustes();0})()`);
console.log('filas',await p.evaluate(()=>document.querySelectorAll('[data-fx]').length));
await p.evaluate(()=>document.querySelector('[data-fx=niebla]').click());console.log(await E('JSON.stringify(PREF.fx)'),await p.evaluate(()=>localStorage.anima_ajustes));
// pérdida de tarjeta gráfica
await p.evaluate(()=>{for(const c of [__X.ev('REV.c')]){c.getContext('webgl').getExtension('WEBGL_lose_context').loseContext()}});await p.waitForTimeout(1200);console.log('sin gráfica:',await E('JSON.stringify([REV.ok,REV.on,MALLA.ok,S.mode])'));await p.screenshot({path:'cap/sing.png'});
for(const q of [1,0]){await E('HQ.q='+q);await p.waitForTimeout(700);await p.screenshot({path:'cap/q'+q+'.png'})}
console.log(errs.filter(e=>!/Driver/.test(e)));await b.close()})()
