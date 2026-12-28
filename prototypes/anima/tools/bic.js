const {open}=require('./lib.js');(async()=>{const {b,p,errs}=await open('http://localhost:8123/prueba.html',{vp:{width:412,height:860}});
console.log(await p.evaluate(()=>__X.ev(`(()=>{newGame();S.party=newParty().slice(0,3);S.mode='map';titleEl.classList.add('hide');const o={};for(const[l,x,y]of[['auron',14,26],['auron',14,58],['luminara',14,45]]){S.flags={fin:1,carta:1,devo:1};setLevel(l);placeP(x,y,'up');for(let i=0;i<60;i++)naceBicho();for(const e of BCH.L)o[l+y+e.sp]=(o[l+y+e.sp]||0)+1;vaciaBichos()}return JSON.stringify(o)})()`)));
/* fps aprox */console.log(await p.evaluate(async()=>{let n=0;const t=performance.now();while(performance.now()-t<3000){await new Promise(requestAnimationFrame);n++}return n/3}));
console.log(errs.filter(e=>!/GL Dr/.test(e)));await b.close()})()
