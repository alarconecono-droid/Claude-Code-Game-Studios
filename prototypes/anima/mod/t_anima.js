/* ================= LOS PROTAGONISTAS SE MUEVEN MEJOR ================= */
/* hojas de caminata por piezas: 16 cuadros de perfil, de frente y de espaldas */
{const C=(n,v,w,h,oy)=>({w,h,...(oy?{oy}:{}),u:`img/cam_${n}_${v}.webp`});
 Object.assign(GEN['Lía'],{c:C('lia','s',124,160,2),f:C('lia','f',126,160),b:C('lia','b',108,160)});
 Object.assign(GEN['Bastián'],{c:C('bastian','s',136,172,2),f:C('bastian','f',130,172),b:C('bastian','b',110,172)});
 GEN.Ayla.f=C('ayla','f',103,160);GEN.Ayla.b=C('ayla','b',87,160);GEN.Yako.f=C('yako','f',102,162);GEN.Yako.b=C('yako','b',110,161)}
/* parpadeo: [x0,x1,y0,y1] de cada ojo en el dibujo quieto, de frente y de perfil */
const OJOS={Ayla:{f:[[54,64,53,63],[74,84,53,63]],s:[[84,93,50,61]]},'Lía':{f:[[63,73,46,56],[82,91,46,56]],s:[[76,84,46,56]]},'Bastián':{f:[[61,72,47,57],[81,91,47,57]],s:[[80,90,47,57]]},Yako:{f:[[54,64,40,47]],s:[[64,73,39,46]],c:[205,110,52]},'Lucián':{f:[[50,59,37,47],[66,76,37,47]],s:[[65,73,37,46]]}};
function parpa(s,L,C){const c=mk(s.width,s.height),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(s,0,0);for(const[a,b,y0,y1]of L){const x=a-6,w=b-a,y=y0-6,h=y1-y0,D=g.getImageData(x,y,w,h+3),d=D.data,px=(i,j)=>(j*w+i)*4;
  /* piel: el color más repetido justo debajo del ojo */let R=0,G_=0,B_=0,n=0;for(let i=1;i<w-1;i++){const p=px(i,h+1);if(d[p+3]>200&&d[p]+d[p+1]+d[p+2]>330){R+=d[p];G_+=d[p+1];B_+=d[p+2];n++}}if(!n)continue;R/=n;G_/=n;B_/=n;if(C)[R,G_,B_]=C;
  const m=Math.round(h*.66);for(let j=1;j<=h;j++)for(let i=1;i<w-1;i++){const p=px(i,j);if(d[p+3]<200)continue;const l=(j===m&&i>1&&i<w-2)||(j===m-1&&(i===1||i===w-2));if(j>m&&d[p]+d[p+1]+d[p+2]>480)continue;const q=l?.3:1;d[p]=R*q;d[p+1]=G_*q;d[p+2]=B_*q}g.putImageData(D,x,y)}return c}
/* cada quien parpadea a su ritmo; a veces dos veces seguidas */
const cierra=(k)=>{const t=(S.t+k*1.37)%4.3;return t<.11||(k%2<1&&t>.24&&t<.33)};
/* ================= EN BATALLA ================= */
{const _a=animFrame;animFrame=function(u){if(u.side!=='h'||!u.anim||!u.anim.k3||!u.anim.atk)return _a(u);const A=u.anim,t=S.t;
  if(u.corre){const k=(t-u.corre.t)/u.corre.d,N=NPF[NOMH[u.id]];if(k<1&&N&&u.hp>0){const q=Math.max(0,k);u.ox=W*.5*(1-q)*(1-q*.25);return visteMapa(u,andaC(u.id,1,N[1],t*1.75+u.i*.3,1))}u.corre=null;u.ox=0}
  if(u.hp<=0)return _a(u);
  if(u.atkT!=null&&t-u.atkT<A.atk.length/FA)return _a(u);
  if(u.flash>.9||(u.hitT!=null&&t-u.hitT<A.hit.length/26))return _a(u);
  if(u.vic!=null){const q=t-u.vic;if(q<0)return _a(u);const s=q%.62/.44;u.oy=q<1.24&&s<1?-Math.sin(s*3.1416)*20*(PREF.cal?.3:1):0;return A.atk[q<1.24?(s<.15||s>=1?2:4):3+Math.round(1+Math.sin(q*3.2))]}
  if(u.prep)return A.atk[2+Math.round(1.5+1.5*Math.sin((t-u.prep)*7-1.57))];
  if(u.hp<u.maxhp*.28)return A.hit[[6,7,8,8,7][Math.floor(t*5+u.i*2)%5]];
  return _a(u)}}
function entra(){if(PREF.cal)return;S.party.forEach((h,i)=>{if(h.hp>0){h.corre={t:S.t+i*.1,d:.85};h.ox=W*.5}})}
{const _s=actSkill;actSkill=async function(u,sk,t){if(u.side==='h')u.prep=S.t;try{return await _s(u,sk,t)}finally{u.prep=0}};
 const _l=lunge;lunge=function(u){u.prep=0;return _l(u)};
 const _v=victory;victory=async function(){S.party.forEach((h,i)=>{if(h.hp>0)h.vic=S.t+.05+i*.13});try{return await _v()}finally{S.party.forEach(h=>{h.vic=null;h.oy=0})}};
 const _b=battleRun;battleRun=function(f,o){S.party.forEach(h=>{h.vic=null;h.prep=0;h.corre=null});return _b(f,o)}}
