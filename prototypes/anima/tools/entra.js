const {open}=require('/home/user/Claude-Code-Game-Studios/prototypes/anima/tools/lib.js');(async()=>{const {b,p}=await open('http://localhost:8123/prueba.html',{dpr:2});const e=s=>p.evaluate(s=>__X.ev(s),s);
console.log(await e(`newGame();S.party=newParty();S.party.forEach(recalc);S.mode='map';titleEl.classList.add('hide');showMapUI(true);S.busy=true;setLevel('valle');placeP(43,26,'up');JSON.stringify(ENT.filter(e=>Math.abs(e.x-47)<4&&Math.abs(e.y-26)<5).map(e=>[e.kind,e.name,e.x,e.y,e.spr&&e.spr.width,e.spr&&e.spr.height,e.spr&&e.spr.k3]))`));
/* entrada al combate */
e(`S.busy=false;battle([{sp:'kobold',lv:5}],{wild:true,bg:'forest'});0`);
for(let i=0;i<40;i++){if(await e(`S.party.some(h=>h.corre&&S.t>h.corre.t+.1)`))break;await p.waitForTimeout(40)}
for(let i=0;i<4;i++)await p.screenshot({path:`cap/ent${i}.png`});await b.close()})()
