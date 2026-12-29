const {open}=require('./lib.js');(async()=>{const {b,p}=await open('http://localhost:8123/prueba.html');
const L=await p.evaluate(()=>__X.ev(`JSON.stringify(['kobold','osario','ojerizo','setamor'].map(k=>{const A=MANIM['e3_'+k];return[k,['idle','atk','hit','die'].map(a=>[a,[A[a][0],A[a][Math.floor(A[a].length/2)]].map(c=>c.toDataURL())])]}).concat([]))`));require('fs').writeFileSync('falta/act.json',L);
console.log(await p.evaluate(()=>__X.ev(`JSON.stringify({z:Object.values(LV).flatMap(l=>(l.areas||[]).map(a=>[a.name,(a.wild||[]).filter(w=>['kobold','osario','ojerizo','setamor'].includes(w[0])).map(w=>w[0]+w[1]+'-'+w[2]).join()])).filter(x=>x[1]),en:['kobold','osario','ojerizo'].map(k=>TR(SP[k].name))})`)));
await b.close()})()
