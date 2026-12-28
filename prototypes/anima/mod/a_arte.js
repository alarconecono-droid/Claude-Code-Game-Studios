/* ================= ACTO II · GENTE NUEVA A PARTIR DEL ARTE DEL AUTOR ================= */
/* cada receta: [tono desde, tono hasta, tono nuevo (null = igual), × saturación, × luz, saturación mínima para contar] */
const RCT={
 cas:[[195,262,24,.62,.62,.12],[36,70,42,1,.98,.3]],
 mad:[[165,200,33,.62,1.14,.16],[200,262,300,.32,.4,.12]],
 tio:[[240,300,218,.18,1.75,.12],[345,360,212,.9,.9,.4],[0,8,212,.9,.9,.5]],
 sor:[[36,60,172,.22,1.12,.35],[195,235,160,.75,1,.2]],
 bra:[[200,262,14,2.2,.95,.04]],
 sil:[[340,360,262,.42,.62,.2],[0,13,262,.42,.62,.3]],
 cob:[[36,75,18,1.1,.95,.3]],
 til:[[165,200,30,1,1,.2],[0,30,16,1.35,1.05,.62]],
 gra:[[345,360,46,.5,1.5,.35],[0,12,46,.5,1.5,.55]],
 dar:[[230,290,212,.25,1.2,.1]],
 qui:[[60,165,225,.8,.85,.2]],
 per:[[70,160,330,.7,1.05,.15],[280,340,345,.8,1.05,.05]],
 mir:[[165,200,52,.95,1.12,.2]],
 ver:[[345,360,205,.9,.9,.4],[0,8,205,.9,.9,.5]],
 gre:[[345,360,120,.45,.8,.4],[0,8,120,.45,.8,.5]],
 iga:[[36,60,220,.1,.9,.2],[240,330,215,.16,.72,.04],[200,240,215,.3,.7,.1],[0,36,20,.42,.94,.08]],
 bal:[[230,320,214,.8,.86,.1]],bal2:[[230,320,352,1.1,.95,.1]],
 dev:[[230,330,322,1.1,.82,.1]],dev2:[[230,330,340,1.2,.9,.1]],
 far:[[36,70,200,1,1.05,.25],[0,36,205,.9,1,.45]],
 vit:[[230,330,188,.9,1.12,.1]],gua:[[230,330,46,.6,1.35,.08]],
 niI:[[225,330,205,.3,1.12,.08]]};
function tinte(c,rc){const R=RCT[rc];if(!R)return c;const g=c.getContext('2d',{willReadFrequently:true}),I=g.getImageData(0,0,c.width,c.height),d=I.data;for(let i=0;i<d.length;i+=4){if(d[i+3]<8)continue;const r=d[i]/255,G=d[i+1]/255,b=d[i+2]/255,M=Math.max(r,G,b),m=Math.min(r,G,b),D=M-m;if(D<.015)continue;let h=M===r?((G-b)/D+6)%6:M===G?(b-r)/D+2:(r-G)/D+4;h*=60;let l=(M+m)/2,s=D/(1-Math.abs(2*l-1)+1e-6);for(const q of R)if(h>=q[0]&&h<=q[1]&&s>=q[5]){if(q[2]!=null)h=q[2]+(h-(q[0]+q[1])/2)*.18;s=Math.min(1,s*q[3]);l=Math.min(.97,l*q[4]);const C=(1-Math.abs(2*l-1))*s,H=((h+360)%360)/60,X=C*(1-Math.abs(H%2-1)),k=l-C/2,[a,e,f]=H<1?[C,X,0]:H<2?[X,C,0]:H<3?[0,C,X]:H<4?[0,X,C]:H<5?[X,0,C]:[C,0,X];d[i]=(a+k)*255;d[i+1]=(e+k)*255;d[i+2]=(f+k)*255;break}}g.putImageData(I,0,0);return c}
/* nombre nuevo → [de quién parte, receta] */
const GN={Cassian:['Duro','cas'],'Lady Valerius':['Nerea','mad'],Valerius:['Tobías','tio'],Sora:['Dunia','sor'],Bram:['Maro','bra'],Silas:['Ivo','sil'],'Abuelo Cobre':['Anselmo','cob'],Tila:['Luz','til'],'Gran Anciano':['Zafir','gra'],Quin:['Teo','qui'],Perla:['Nilda','per'],Mirlo:['Pim','mir'],Vera:['Garret','ver'],Greda:['Nina','gre'],'Darío':['Kael','dar'],'Ilana gris':['Ilana','iga']};
{const con=(o,rc)=>{if(typeof o==='string')return o.startsWith('atl:')?o+':'+rc:o;if(Array.isArray(o)||!o||typeof o!=='object')return o;const n={};for(const k in o)n[k]=k==='sk'?o[k]:con(o[k],rc);return n};
 for(const n in GN){const[b,rc]=GN[n];if(RET[b])RET[n]=con(RET[b],rc);if(GEN[b])GEN[n]=con(GEN[b],rc);BUST[n]={...(BUST[b]||{}),seed:101+Object.keys(GN).indexOf(n)};HP48[n]={...(HP48[b]||HP48.Tobías)}}
 for(const[k,b,rc]of[['balear','guardian2','bal'],['balear2','guardian2','bal2'],['devorador','umbra','dev'],['devorador2','umbra2','dev2'],['devorito','ojopulpo','dev'],['farola','lucela','far'],['vitral','prisma','vit'],['vigilante','caballero','gua'],['granAn','osaria','gua'],['nieblaI','nadie','niI'],['nieblaI2','nadie2','niI']])if(SPX[b])SPX[k]=con(SPX[b],rc)}
Object.assign(NPCBG,{Cassian:'#5a4020','Lady Valerius':'#2a1830',Valerius:'#24344e',Sora:'#1e5a50',Bram:'#5a2414',Silas:'#2a2456','Abuelo Cobre':'#5a3420',Tila:'#6a4a1a','Gran Anciano':'#5a4a1a',Quin:'#1e2a4a',Perla:'#5a2440',Mirlo:'#5a5014',Vera:'#1e3a5a',Greda:'#2a4a2a','Darío':'#2a3040','Ilana gris':'#2e3440'});
RCT.vaB=[[340,360,212,.55,1.25,.2],[0,20,212,.55,1.25,.45]];RCT.vaB2=[[340,360,205,.9,1.05,.15],[0,60,200,.85,1.05,.15]];RCT.gr2=[[225,330,46,.8,1.25,.1]];
for(const[k,b,rc]of[['valerB','brizna','vaB'],['valerB2','cazador2','vaB2'],['granAn2','nadie2','gr2']])if(SPX[b]){const con=o=>{if(typeof o==='string')return o.startsWith('atl:')?o+':'+rc:o;if(Array.isArray(o)||!o||typeof o!=='object')return o;const n={};for(const q in o)n[q]=con(o[q]);return n};SPX[k]=con(SPX[b])}
/* retratos dibujados por el autor para el segundo acto */
for(const[n,u,c]of[['Cassian','cassian',[372,262]],['Ilana gris','ilanag',[372,272]],['Gran Anciano','anciano',[372,272]],['Lady Valerius','lady',[372,292]]])RET[n]={u:'img/retrato_'+u+'.webp',c};
for(const[k,b,rc]of[['granAn','Zafir','gra'],['valerB','Tobías','tio']]){const G=GEN[b];if(!G)continue;const q=G.u.split(':'),n=+q[4]/G.w|0;q[4]=''+(n?G.w:q[4]);SPX[k]={w:G.w,h:G.h,m:'c',u:q.slice(0,6).join(':')+':'+rc}}delete SPX.valerB2;
