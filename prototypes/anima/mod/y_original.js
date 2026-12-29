/* ================= ÚLTIMAS PIEZAS PROPIAS: yunque, abrevadero, puerta, nenúfares, rocas del cañón y de la mina (láminas del autor) ================= */
const ORI={};
{const _l=loadDEC;loadDEC=async function(){const[Y,A,P,N,R,V]=await Promise.all([_l(),...['obj_yunque','obj_abrevadero','obj_puerta','obj_nenufar','tex_rocas','tex_vetas'].map(k=>_im('img/'+k+'.webp'))].slice(0)).then(r=>r.slice(1));
  const copia=(im,an)=>{const c=mk(im.width,im.height);c.getContext('2d').drawImage(im,0,0);c.k3=1;if(an)c.esc=an/im.width;return c};
  if(Y)ORI.d_yunque=copia(Y,31);if(A)ORI.d_abrevadero=copia(A,56);if(P)ORI.d_puerta=copia(P,38);if(N)ORI.f_nenufares=copia(N,22);
  if(R){const T=128,cara=(col,x,y,h,techo,th,som)=>{const c=mk(32,h+th),g=c.getContext('2d');c.k3=1;g.drawImage(R,col*T+x*32,y,32,h,0,th,32,h);g.drawImage(R,techo*T+x*32,48,32,th,0,0,32,th);g.fillStyle='rgba(30,14,10,.34)';g.fillRect(0,th,32,2);const q=g.createLinearGradient(0,h+th-12,0,h+th);q.addColorStop(0,'rgba(20,10,14,0)');q.addColorStop(1,'rgba(20,10,14,'+som+')');g.fillStyle=q;g.fillRect(0,h+th-12,32,12);return c};
   ORI.cliffC=[];for(let k=0;k<3;k++)for(let x=0;x<4;x++)ORI.cliffC.push(cara(k,x,30,46,3,6,.5));
   ORI.caveC=[0,1,2,3].map(x=>cara(5,x,0,46,4,6,.6));
   if(V)ORI.oreC=[].concat(...[0,1,2,3].map(k=>ORI.caveC.map(s=>{const c=mk(s.width,s.height),g=c.getContext('2d');c.k3=1;g.drawImage(s,0,0);g.drawImage(V,k*36+2,0,32,34,0,12,32,34);return c})));
   const c=mk(T,T),g=c.getContext('2d');g.drawImage(R,4*T,0,T,T,0,0,T,T);TXD.cueva={w:T,h:T,d:new Uint32Array(g.getImageData(0,0,T,T).data.buffer)}}};
 /* las piezas entran antes de armar los mapas: así ya no se usa ninguna de fuera */
 const _c=composeHY;composeHY=function(){_c();for(const k of['d_yunque','d_abrevadero','d_puerta','f_nenufares'])if(ORI[k])HY[k]=ORI[k];for(const k of['cliffC','caveC','oreC'])if(ORI[k])SPR[k]=ORI[k]}}
