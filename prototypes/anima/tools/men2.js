const {open}=require('./lib.js');(async()=>{const {b,p,errs}=await open('http://localhost:8123/prueba.html',{vp:{width:412,height:860}});const E=s=>p.evaluate(s=>__X.ev(s),s);
await E(`(()=>{newGame();['hongo','ondino','ventisca','lucela','aurelia','polilla','glacial','musgel','llamin'].forEach(k=>addSpirit(k,5));S.mode='map';titleEl.classList.add('hide');MT='refugio';openGroup();0})()`);await p.waitForTimeout(1800);await p.screenshot({path:'cap/m0.png'});
console.log(await E(`(()=>{closeAll&&0;for(const k in LV){const e=LV[k].ent.find(e=>e.name==='Engullidor');if(e)return k+' '+e.x+','+e.y+' u='+e.u+' h='+e.spr.height}})()`).catch(e=>'x'+e.message.slice(0,80)));
console.log('muerte', await E(`(()=>{const A=MANIM.e3_ondino;return [A.die.length,A.hit[2].width,A.idle[0].width,A.die[2].width]})()`));
console.log(errs.filter(e=>!/Driver/.test(e)));await b.close()})()
