/* Recorrido real: tocar Nueva partida y ver si la música avanza. */
const {open,skip}=require('./lib.js');(async()=>{const {b,p,errs}=await open('http://localhost:8123/'+(process.argv[2]||'prueba.html'),{vp:{width:390,height:844}});
const e=s=>p.evaluate(s=>__X.ev(s),s);
await e(`window.__tk=0;window.__er='';window.__raf=0;{const o=Snd.tick;Snd.tick=function(){__tk++;try{return o.apply(this,arguments)}catch(e){__er=e.stack.slice(0,300);throw e}}};window.__si=0;setInterval(()=>__si++,70);(function f(){__raf++;requestAnimationFrame(f)})();0`);
await p.click('#bStart');
for(let i=0;i<14;i++){await p.waitForTimeout(2500);await e(`if(Snd.bus&&!window.__an){const a=Snd.ac.createAnalyser();a.fftSize=32768;Snd.m.connect(a);window.__an=a};0`);
console.log(i,await e(`(()=>{let r=0;if(window.__an){const d=new Float32Array(32768);__an.getFloatTimeDomainData(d);for(const v of d)r+=v*v;r=Math.sqrt(r/d.length)}return JSON.stringify({kind:Snd.kind,mt:!!Snd.mt,tk:__tk,si:__si,raf:__raf,src:Snd.src&&Snd.src.k,pide:Snd.pide,ac:Snd.ac&&Snd.ac.state,ct:Snd.ac&&+Snd.ac.currentTime.toFixed(1),nx:+Snd.nx.toFixed(1),bus:Snd.bus&&+Snd.bus.gain.value.toFixed(2),rms:+r.toFixed(4),mode:S.mode,sfx:Object.keys(SFX).length,er:__er})})()`));
if(i>3)await skip(p,()=>false,300)}
console.log(errs.filter(x=>!/Driver/.test(x)).slice(0,5));await b.close()})()
