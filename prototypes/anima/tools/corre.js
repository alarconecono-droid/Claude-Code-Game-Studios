/* Mide y fotografía la carrera: node tools/corre.js */
const {open}=require('./lib.js');(async()=>{const {b,p,errs}=await open('http://localhost:8123/prueba.html',{dpr:2});const e=s=>p.evaluate(s=>__X.ev(s),s);
await e(`newGame();S.party=newParty();['yako','luc'].forEach(k=>{});S.party.forEach(recalc);S.mode='map';titleEl.classList.add('hide');showMapUI(true);S.busy=false;0`);
console.log(await e(`JSON.stringify([S.party.map(h=>h.id),Object.keys(CORR).map(k=>[k,CORR[k].map(a=>a&&a.length)])])`));
/* tramos libres de 9 casillas en un mapa sin vecinos */
const Z=JSON.parse(await e(`(()=>{setLevel('valle');const o={};const ok=(x,y)=>walk(x,y)&&!entAt(x,y)&&walk(x,y+2);for(const[n,dx,dy]of[['left',-1,0],['right',1,0],['up',0,-1],['down',0,1]]){f:for(let y=20;y<MH-20;y++)for(let x=6;x<MW-6;x++){let k=0;for(;k<11;k++)if(!ok(x+dx*k,y+dy*k))break;if(k===11){o[n]=[x,y];break f}}}return JSON.stringify(o)})()`));console.log(Z);
for(const d in Z){const[x,y]=Z[d];await e(`placeP(${x},${y},'${d}');hcam.x=clamp(P.fx*TS+8,72,MW*TS-72);hcam.z=P.fy*TS+10+HD.DP;BCH&&(BCH.gr=S.t+99);S.busy=false;__d0=S.t;HELD='${d}';0`.replace('__d0=','window.__d0='));const V=[];for(let i=0;i<11;i++){V.push(await e(`(P.corre?'C':'c')+P.vel+'@'+P.fx.toFixed(1)+','+P.fy.toFixed(1)`));if(i>5&&i<9)await p.screenshot({path:`cap/cor_${d}${i-6}.png`,clip:{x:40,y:300,width:310,height:310}});else await p.waitForTimeout(130)}
await e(`HELD=null;0`);await p.waitForTimeout(500);console.log(d,V.join(' '),'| al soltar:',await e(`String(P.corre)+P.moving+S.mode+S.busy`))}
console.log(errs.filter(x=>!/Driver/.test(x)));await b.close()})()
