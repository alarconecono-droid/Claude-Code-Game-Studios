/* Mide el nivel real de la música de cada tema y de algunos efectos. */
const {open}=require('./lib.js');(async()=>{const {b,p,errs}=await open('http://localhost:8123/prueba.html',{vp:{width:390,height:844}});
const e=s=>p.evaluate(s=>__X.ev(s),s);
console.log('inicio',await e(`JSON.stringify({ac:Snd.ac&&Snd.ac.state,on:Snd.on,kind:Snd.kind,mt:!!Snd.mt,pref:PREF.snd,bus:!!Snd.bus,mode:S.mode,cur:CUR})`));
await p.mouse.click(5,5);await p.waitForTimeout(400);console.log('tras tocar',await e(`Snd.kind+' '+Snd.pide`));await p.waitForTimeout(600);
await e(`Snd.prep();window.__an=(()=>{const a=Snd.ac.createAnalyser();a.fftSize=32768;Snd.m.connect(a);return a})();window.__rms=()=>{const d=new Float32Array(32768);__an.getFloatTimeDomainData(d);let s=0,k=0;for(const v of d){s+=v*v;k=Math.max(k,Math.abs(v))}return Math.sqrt(s/d.length).toFixed(4)+' pico '+k.toFixed(3)};0`);
for(const k of await e(`Object.keys(TEMAS)`)){await e(`Snd.music('${k}');0`);await p.waitForTimeout(3200);console.log(k.padEnd(10),await p.evaluate(()=>__rms()),await e(`Snd.ac.state+' '+(Snd.src&&Snd.src.k)+' g'+Snd.bus.gain.value.toFixed(2)+' m'+Snd.mus.gain.value.toFixed(2)`))}
await e(`Snd.music(null);0`);await p.waitForTimeout(1500);for(const k of['espada','cura','fuego']){await e(`Snd.toca('${k}',.6);0`);await p.waitForTimeout(600);console.log('efecto',k,await p.evaluate(()=>__rms()))}
console.log(errs.slice(0,8));await b.close()})()
