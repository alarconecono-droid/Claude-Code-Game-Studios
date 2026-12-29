/* ================= CORRER: al mantener la dirección, el grupo pasa de caminar a correr (láminas del autor) ================= */
if(PREF.cor==null)PREF.cor=1;
const CORR={},CORW={lia:[152,2,2],bastian:[198,3,2],aren:[154,4,4,'ayla'],yako:[158,2,2],luc:[176,4,2]};let PSEG=0;
{const _l=loadDEC;loadDEC=async function(){await Promise.all([_l(),...Object.keys(CORW).map(async id=>{const[w,a,b,n]=CORW[id],im=await _im(`img/corre_${n||id}.webp`);if(!im)return;const L=Array.from({length:a+b},(_,i)=>{const c=mk(w,im.height);c.getContext('2d').drawImage(im,i*w,0,w,im.height,0,0,w,im.height);return c});const l=L.slice(0,a);CORR[id]=[null,l,l.map(espejo),L.slice(a)]})])}}
/* d: 0 abajo, 1 izquierda, 2 derecha, 3 arriba. De frente se usa la caminata, más rápida */
const vaCorriendo=()=>!!P.corre&&P.moving,andaC=(id,d,F,v,si)=>{const A=(si||vaCorriendo())&&CORR[id]&&CORR[id][d];return A?A[Math.floor(v*A.length)%A.length]:anda(F,v)};
{const _t=tryMove;tryMove=function(d){const n=P.step;_t(d);PSEG=P.step!==n?PSEG+1:0;P.corre=PREF.cor&&PSEG>3;P.vel=P.corre?7.2:PREF.cor&&PSEG===3?5.8:4.6};
 const _u=updOver;updOver=function(dt){_u(dt);if(!P.moving){PSEG=0;P.corre=0;P.vel=4.6}};
 const _p=pSprite;pSprite=function(){const r=_p();if(!vaCorriendo()||!CORR.aren)return r;const A=CORR.aren[['down','left','right','up'].indexOf(P.dir)];return A?{s:A[Math.floor((P.step%2+Math.min(.999,P.t))/2*A.length)%A.length],flip:false,hd:1,u:.42/HD2}:r}}
