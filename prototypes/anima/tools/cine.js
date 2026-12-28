const {open}=require('./lib.js');const K=process.argv[2].split(',');(async()=>{const {b,p,errs}=await open('http://localhost:8123/prueba.html',{vp:{width:412,height:860}});
for(const k of K){window=0;const d=await p.evaluate(k=>__X.ev(`(()=>{const c=mk(480,1000);cineEl.width=480;cineEl.height=1000;for(let i=0;i<3;i++)paintCine('${k}',3.2);return cineEl.toDataURL('image/jpeg')})()`),k);require('fs').writeFileSync('cap/c_'+k+'.jpg',Buffer.from(d.split(',')[1],'base64'))}
console.log(errs.filter(e=>!/GL Dr/.test(e)));await b.close()})()
