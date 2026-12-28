const {open}=require('./lib.js');(async()=>{const {b,p}=await open('http://localhost:8123/prueba.html',{vp:{width:390,height:844}});const E=s=>p.evaluate(s=>__X.ev(s),s);
console.log(await E(`(()=>{const n={};DEX.concat('nombrado').forEach(k=>SP[k].types.forEach(t=>(n[t]=n[t]||[]).push(k)));return JSON.stringify(Object.fromEntries(Object.entries(n).map(([k,v])=>[k,v.length])))+' rayo:'+(n.rayo||[])})()`));
console.log(await E(`newGame(),newParty().map(h=>{for(const L of[1,8,16,24,30]){while(h.lv<L)subeNivel(h);}return h.name+JSON.stringify(h.base)}).join('\\n')`));await b.close()})()
