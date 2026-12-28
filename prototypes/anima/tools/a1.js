const {open}=require('./lib.js');(async()=>{const {b,p,errs}=await open('http://localhost:8123/prueba.html',{vp:{width:412,height:860}});
p.on('console',m=>/sin (vecino|sitio|portal|destino)/.test(m.text())&&console.log(m.text()));
console.log(await p.evaluate(()=>{try{return __X.ev(`JSON.stringify({lv:Object.keys(LV),enc:ENCS.length,ret:!!RET.Cassian.im,falt:Object.keys(GN).filter(n=>!PORT[n])})`)}catch(e){return e.stack}}));console.log(errs.filter(e=>!/GL Driver/.test(e)));await b.close()})()
