/* ================= TIEMPO DE JUEGO: cuenta solo mientras se juega (pantalla visible y sin más de dos minutos quieto) ================= */
let ULTI=performance.now(),TJL=performance.now();for(const k of['pointerdown','pointermove','keydown'])addEventListener(k,()=>{ULTI=performance.now()},{capture:true,passive:true});
const tjFmt=s=>{const m=Math.floor((s||0)/60),h=Math.floor(m/60);return m<1?'menos de 1 min':h?`${h} h ${m%60} min`:`${m} min`};
function tjPaso(){const n=performance.now(),dt=Math.min(5,(n-TJL)/1000),f=S.flags;TJL=n;if(!f||!S.party||S.mode==='title')return;
 /* partidas de antes del contador: se avisa que el total es parcial */if(f.tj==null){f.tj=0;if(f.lia||f.fin)f.tjp=1}
 if(f.fin&&f.tj1==null)f.tj1=f.tj;if(f.fin2&&f.tj2==null)f.tj2=f.tj;
 if(S.mode==='end'||document.hidden||(S.mode!=='battle'&&n-ULTI>12e4))return;f.tj+=dt}
setInterval(tjPaso,1000);(function v(){if(performance.now()-TJL>=1000)tjPaso();requestAnimationFrame(v)})();
const tjLinea=()=>{const f=S.flags||{};return`<p class="tj">Tiempo de juego: <b>${tjFmt(f.tj)}</b>${f.tjp?' <small>(desde que existe el contador)</small>':''}</p>`};
{const _e=showEnd;showEnd=function(){tjPaso();const r=_e(),f=S.flags,p=document.createElement('p');p.className='tj';const t=f.fin2?f.tj2:f.tj1;p.innerHTML=`Tiempo de juego: <b>${tjFmt(t??f.tj)}</b>${f.tjp?' <small>(desde que existe el contador)</small>':''}${f.fin2&&f.tj1!=null&&!f.tjp?`<br>Primer acto: <b>${tjFmt(f.tj1)}</b>`:''}`;const b=titleEl.querySelector('.tbtns');b&&b.before(p);return r};
 const st=document.createElement('style');st.textContent='.tj{margin:4px 0 10px;font-size:15px;color:#d9d0bd}.tj b{color:#f0cf7a}.tj small{font-size:13px;color:#b9b09e}';document.head.append(st)}
