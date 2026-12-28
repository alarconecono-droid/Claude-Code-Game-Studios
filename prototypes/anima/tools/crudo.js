const {open}=require('./lib.js');const fs=require('fs');(async()=>{const {b,p}=await open('http://localhost:8123/prueba.html');fs.mkdirSync('rig',{recursive:true});
for(const n of ['Ayla','Lía','Bastián','Yako','Lucián']){const u=await p.evaluate(n=>__X.ev(`(()=>{const F=NPF['${n}'];return JSON.stringify([0,2,3].map(d=>F[d].todo[0].toDataURL()))})()`),n);JSON.parse(u).forEach((d,i)=>fs.writeFileSync('rig/'+n.normalize('NFD').replace(/[^a-zA-Z]/g,'')+'_'+'fsb'[i]+'.png',Buffer.from(d.split(',')[1],'base64')))}
for(const id of['aren','lia','bastian','yako','luc']){const u=await p.evaluate(id=>__X.ev(`JSON.stringify([0].map(i=>MANIM['e3_g_${id}'].idle[0].toDataURL()))`),id);fs.writeFileSync('rig/bat_'+id+'.png',Buffer.from(JSON.parse(u)[0].split(',')[1],'base64'))}
await b.close()})()
