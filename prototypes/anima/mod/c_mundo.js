/* ================= ACTO II · MAPAS: AURON Y LUMINARA ================= */
Object.assign(REFU,{auron:[14,58],luminara:[14,69]});
const CIELO={auron:()=>S.flags.devo?['#2c1c4a','#6a3f7c','#d88a9a','#ffd2a8']:['#150c26','#33204e','#5e3f78','#9a78aa'],luminara:()=>S.flags.luz?['#0c1030','#2a2c66','#7a5a94','#f0b48c']:['#060a1c','#101c40','#1f3c6c','#5f92b8']};
const BRUMA={auron:()=>S.flags.devo?'236,176,170':'138,104,168',luminara:()=>S.flags.luz?'236,180,150':'92,140,190'};
const DE=(k,x,y,W,o={})=>{const s=DEC[k];if(!s)return null;const w=o.w||Math.max(1,Math.round(W/16-.15)),{d,...r}=o;return addE({kind:'deco',dec:k,x,y,w,h:1,u:1,tall:W*s.height/s.width>34,spr:visto(k,W),...(d?{talk:()=>say(typeof d==='function'?d():[['',d]])}:{}),...r})};
const GL=(c,r=34,y=16,a=.6)=>({c,r,y,a});
const PNJ=(n,x,y,talk,o)=>{const e=addE({kind:'npc',name:n,x,y,spr:person(n),u:.42/HD2,talk,...(o||{})});return e};
/* pinta los muros, árboles y rocas propios de estos dos mapas */
const MUR={};function deco2(x,y,t,hh,add){const V=(k,w)=>MUR[k+w]||(MUR[k+w]=visto(k,w));
 if(CUR==='auron'){if(t==='T')add(V(['magico','muertoB','setaMo','estMo'][(hh*40|0)%4],[30,20,26,22][(hh*40|0)%4]),x*TS+8+(hash(x,y)-.5)*7,y*TS+11,.85+hh*.3,{tree:1});else if(t==='W'){if(T(x,y+1)!=='W')add(V(hh<.5?'rocaG':'roca',hh<.5?25:21),x*TS+8,y*TS+15.6,1,{tree:1,noSh:1});else if(hh<.4)add(V('rocaG2',26),x*TS+8,y*TS+12,1,{tree:1,noSh:1})}else if(t==='o')add(V(hh<.35?'pepOr':hh<.7?'piedra':'cuMo',hh<.7?15:13),x*TS+8,y*TS+11,1);else if(t===',')hierba(SPR.tallDry,x,y,add);return}
 if(t==='T')add(V(['maceta','seto','arb2'][(hh*30|0)%3],[13,20,19][(hh*30|0)%3]),x*TS+8,y*TS+12,1,{tree:1});else if(t==='W'){if(T(x,y+1)!=='W')add(V('muro',18),x*TS+8,y*TS+15.6,1,{tree:1,noSh:1})}else if(t==='o')add(V(hh<.5?'cristR2':'criC',11),x*TS+8,y*TS+11,1);else if(t===',')add(V(hh<.5?'florZ':'florA',14),x*TS+8,y*TS+13,1,{noSh:1})}

function genAuron(){MW=30;MH=66;MAP=Array.from({length:MH},()=>Array(MW).fill('.'));ENT=[];const r=mulberry(1717);
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++)if(x<2||x>27||((x<3||x>26)&&r()<.6))setT(x,y,'T');fillR(0,64,30,2,'T');
 /* cueva de Balear */fillR(2,2,26,16,'#');fillR(0,0,30,3,'W');fillR(0,3,3,15,'W');fillR(27,3,3,15,'W');fillR(2,17,26,2,'W');fillR(13,17,4,2,'=');
 for(const[x,y]of[[5,5],[24,5],[6,13],[23,13],[8,8],[21,9]])setT(x,y,'o');
 /* cantera */for(const[x,y,w,h]of[[4,21,6,6],[20,22,6,6],[4,56,5,4],[20,55,6,5]])fillR(x,y,w,h,',');
 for(let k=0;k<30;k++){const x=4+(r()*22|0),y=20+(r()*13|0);if(T(x,y)==='.')setT(x,y,r()<.6?'o':'T')}
 pathLine([[14,61],[14,46],[14,33],[14,19]]);pathLine([[7,43],[22,43]]);pathLine([[6,51],[22,51]]);ellR(14.5,42,4.6,3.4,'=');
 fillR(3,33,10,1,'W');fillR(18,33,9,1,'W');
 const C=(k,x,y,d,q)=>addE({kind:'house',x,y,w:4,h:3,spr:visto(k,q||72),u:1,talk:()=>say([['',d]])});
 C('musgo',4,45,'Una casa de piedra, sin una sola grieta. Los Bulbon construyeron palacios ajenos durante siglos. Esta es de ellos.');C('domo',22,45,'Huele a pan de raíz. En la puerta hay tres nombres tallados y sitio para más.',70);C('casaP',4,36,'La escuela. En la pizarra dice: «Hoy aprendemos a escribir nuestro nombre».');C('establo',22,37,'El taller del pueblo. Hay más herramientas que paredes.');
 addE({kind:'fountain',x:17,y:58,spr:SPR.fountain,light:{c:'cyan',r:26},talk:()=>healSpot('Agua limpia, sacada de la piedra. Tu grupo recupera fuerzas.')});
 addE(sign(12,60,'AURON. Debajo, tallado a mano: «Aquí nos tiraron. Aquí nos quedamos».'));
 addE({kind:'portal',x:9,y:61,w:2,spr:visto('pOr',52),u:1,light:GL('warm',50,26,.7),talk:()=>warp('aurora',14,16,'down')});
 addE({kind:'portal',x:14,y:4,w:2,spr:visto('pAz',60),u:1,get hidden(){return!S.flags.balear},light:GL('cyan',56,26,.7),talk:()=>warp('luminara',14,70,'up')});
 addE({kind:'deco',x:13,y:18,w:4,h:1,spr:visto('carcel',62),u:1,tall:true,get hidden(){return!!S.flags.devo},talk:()=>say([['','Una reja de piedra tapa la cueva. Los Bulbon la levantaron entre todos.'],['Kael','Detrás hay un camino a Luminara. Pero primero hay que ocuparse del Devorador. Habla con el *Abuelo Cobre*, en la plaza.']])});
 /* las tres piedras ancla */
 for(const[id,x,y]of[['an1',7,49],['an2',20,49],['an3',9,40]])addE({kind:'ancla',name:'Piedra ancla',x,y,w:2,u:1,get spr(){return visto2(S.flags[id]?'altarA':'altarV',34)},get light(){return S.flags[id]?GL('cyan',40,12,.8):null},talk:()=>ancla(id)});
 PNJ('Kael',12,56,kaelAuron);PNJ('Abuelo Cobre',15,39,cobreTalk);PNJ('Bram',6,49,bramTalk);PNJ('Silas',22,49,silasTalk);PNJ('Tila',8,41,tilaTalk);PNJ('Greda',19,55,gredaTalk);
 addE({kind:'boss',name:'Balear',x:14,y:9,w:2,get spr(){const A=MANIM.e3_balear;return A?cuadro(A.idle,S.t*12):SPR.lantern},u:.42,get hidden(){return!!S.flags.balear},light:GL('purple',70,20,.7),talk:()=>balearEvent()});
 addE(chest('a1',25,24,{items:{elixir:2,eter:2}}));addE(chest('a2',4,28,{items:{lagrima:2,cristal:4}}));addE(chest('a3',4,11,{items:{elixir:2},gear:['capaA']}));addE(chest('a4',24,58,{items:{pocionM:4}}));
 DE('fogata',12,45,22,{light:GL('fire',44,14,.7),d:'La fogata del pueblo. Kael dice que lleva encendida desde el día en que llegaron.'});DE('olla',18,45,24);DE('carreta',10,54,36);DE('cajas',24,42,26);DE('barriles',9,47,22);DE('forja',3,51,70,{w:4,light:GL('fire',46,18,.7),d:'La forja de Bram. No hay carbón: el calor sale de sus manos.'});
 DE('mina',5,19,54,{w:3,d:'La mina vieja. Alguien pintó en la entrada, tachada con furia, la palabra «Propiedad».'});DE('vigia',25,34,30);DE('cuMo',11,24,24,{light:GL('purple')});DE('cuMo',19,28,20,{light:GL('purple')});DE('cuAz',5,8,24,{light:GL('cyan')});DE('cuMo',23,7,26,{light:GL('purple')});DE('craneos',8,14,18);DE('braMo',12,15,13,{light:GL('purple')});DE('braMo',17,15,13,{light:GL('purple')});DE('monje',24,49,20,{d:'Una estatua sin cara. Al pie dice: «Al que cargó la primera piedra. No le preguntaron el nombre».'});
 AREAS=[{y0:0,y1:18,name:'Cueva de Balear',bg:'cave'},{y0:19,y1:33,name:'Cantera Púrpura',bg:'gris',wild:[['devorito',24,26,5],['sinnombre',24,25,2],['osaria',24,26,1],['golem',24,26,2],['minotauro',25,26,1]]},{y0:34,y1:53,name:'Auron, pueblo de los Bulbon',bg:'gris'},{y0:54,y1:65,name:'Entrada de Auron',bg:'gris',wild:[['devorito',23,25,4],['bruma',23,24,2],['hongo',23,24,2]]}];
 GROUND=buildGroundGris();storeLevel('auron','gris',AREAS,{warps:[],onEnter:auronEntra})}
const visto2=(k,w)=>MUR[k+w]||(MUR[k+w]=visto(k,w));

function genLuminara(){MW=30;MH=76;MAP=Array.from({length:MH},()=>Array(MW).fill('#'));ENT=[];
 fillR(0,0,2,MH,'W');fillR(28,0,2,MH,'W');fillR(0,0,30,3,'W');fillR(0,74,30,2,'W');
 const muro=(y,x0=13,w=4)=>{fillR(2,y,26,2,'W');fillR(x0,y,w,2,'=')};muro(55);muro(36);fillR(2,16,26,2,'W');
 fillR(14,55,2,19,'=');fillR(13,36,4,19,'=');fillR(13,18,4,18,'=');fillR(14,5,2,11,'=');
 /* jardines del palacio */fillR(3,20,9,14,'.');fillR(18,20,9,14,'.');ellR(7,27,2.6,2.2,'~');ellR(22.5,27,2.6,2.2,'~');for(const[x,y]of[[4,21],[10,21],[4,32],[10,32],[19,21],[25,21],[19,32],[25,32]])setT(x,y,'T');for(const[x,y,w]of[[5,23,4],[5,31,4],[20,23,4],[20,31,4]])fillR(x,y,w,1,',');
 /* celdas */fillR(19,3,1,10,'W');fillR(19,9,1,2,'#');
 const casa=(k,x,y,w,d)=>addE({kind:'house',x,y,w:4,h:3,spr:visto(k,w),u:1,talk:()=>say([['',d]])});
 casa('casaR',3,68,74,'La puerta tiene tres cerrojos. Por la ranura alguien susurra: «No compramos luz. No tenemos con qué».');casa('casaA',23,68,72,'Un cartel: «Se arreglan faroles. No pregunte qué llevan adentro».');casa('tabernaX',3,60,74,'La taberna está llena y en silencio. Todos miran su vaso.');casa('musgo',23,60,72,'Una casa sin farol. La única de la calle.');
 casa('casaR',4,49,74,'Cortinas de seda. Adentro, alguien toca el piano para nadie.');casa('casaR',22,49,74,'Un perro diminuto ladra con mucha educación.');casa('casaA',4,41,72,'Hay un baile adentro. La música suena igual que hace veinte años.');casa('casaA',22,41,72,'Una placa: «Casa de la Memoria. Cerrada por falta de visitas».');
 const CAS_=visto('castillo',196),NAD_=mk(1,1);NAD_.k3=1;addE({kind:'house',x:8,y:15,w:13,h:3,get spr(){return CUR==='luminara'&&P.ty<17?NAD_:CAS_},u:1,talk:palacio});
 addE({kind:'fountain',x:17,y:69,spr:SPR.fountain,light:{c:'cyan',r:26},talk:()=>healSpot('El agua sabe a metal, pero cura. Tu grupo recupera fuerzas.')});
 addE({kind:'portal',x:11,y:71,w:2,spr:visto('pMo',52),u:1,light:GL('purple',50,26,.7),talk:()=>warp('auron',14,12,'down')});
 addE(sign(16,72,'LUMINARA. «La ciudad que nunca duerme.» Alguien escribió debajo: «porque no la dejan».'));
 /* faroles con ánimas dentro */
 for(const[x,y]of[[12,66],[17,66],[12,59],[17,59],[11,52],[18,52],[11,47],[18,47],[11,42],[18,42],[11,38],[18,38],[12,33],[17,33],[12,28],[17,28],[12,22],[17,22],[11,12],[18,12],[11,6]])addE({kind:'lantern',x,y,u:1,spr:visto('farol',17),get light(){return S.flags.luz?{c:'warm',r:36,y:26,a:.55}:{c:'cyan',r:52,y:28,a:.95}},talk:()=>say(S.flags.luz?[['','El farol lleva una vela. Tiembla con el viento, pero es suya.']]:[['','Dentro del vidrio hay una luz azul. Se pega al cristal cuando te acercas.'],['Brasa','Fiu… Es una *ánima*. Dice que tiene frío.']])});
 DE('puesto',19,63,42,{d:'El puesto vende velas. Nadie se atreve a comprarlas: están prohibidas.'});DE('barriles',9,64,22);DE('cajas',8,58,26);DE('banco',19,58,26);DE('tablon',10,68,28,{d:'Un aviso oficial: «Se busca muchacha de pelo rubio, 16 años. Responde al nombre de Ilana». La tinta del nombre se está borrando sola.'});DE('estA',12,54,15);DE('estA',17,54,15);DE('estA',12,35,15);DE('estA',17,35,15);
 DE('fuente',14,45,40,{w:2,light:GL('cyan',50,16,.7),d:'La *Vía de Cristal*: un canal que corre bajo toda la ciudad. Por ahí viaja la fuerza que les quitan a las ánimas.'});DE('angel',9,38,26);DE('angel',20,38,26);DE('busto',9,45,24,{d:'«Al Concilio, por ochenta años de paz». El pedestal tiene marcas de velas apagadas.'});
 DE('rosa',4,28,34);DE('rosa',25,28,34);DE('arco',5,34,40);DE('pilaP',20,34,34);DE('banco',9,24,26);
 for(const x of[9,20])DE('columna',x,9,18);DE('estR',9,4,15);DE('cande',9,7,18,{light:GL('warm',30,20,.6)});DE('jaula',21,5,20,{d:'Una jaula vacía. En el suelo hay marcas: rayitas de cinco en cinco. Alguien contaba los días.'});DE('craneos',26,12,14);DE('orbe',4,5,22,{light:GL('cyan')});DE('orbe',4,9,22,{light:GL('cyan')});DE('orbe',4,13,22,{light:GL('cyan')});
 addE({kind:'deco',x:14,y:14,w:2,h:1,u:1,spr:visto('arco',46),block:true,talk:()=>{placeP(14,18,'down');hcam.z=P.fy*TS+10+HD.DP}});
 addE({kind:'celda',name:'Celda',x:23,y:4,w:2,u:1,tall:true,get spr(){return visto2('carcel',44)},get hidden(){return!!S.flags.cas},light:GL('cyan',30,14,.4),talk:()=>celdaEvent()});
 addE({kind:'trono',name:'Sello nuevo',x:14,y:4,w:2,u:1,get spr(){return visto2(S.flags.ilaS?'altarV':'altarA',52)},get light(){return S.flags.ilaS?null:GL('cyan',80,18,.9)},talk:()=>selloEvent()});
 PNJ('Ilana gris',13,5,()=>selloEvent(),{get hidden(){return!!S.flags.ilaS}});PNJ('Gran Anciano',16,6,()=>selloEvent(),{get hidden(){return!!S.flags.granA}});
 PNJ('Sora',12,70,soraTalk);PNJ('Quin',18,65,quinTalk);PNJ('Mirlo',10,62,mirloTalk);PNJ('Perla',9,48,perlaTalk);PNJ('Vera',19,45,veraTalk);PNJ('Darío',19,57,darioTalk);PNJ('Lady Valerius',11,26,ladyTalk);
 PNJ('Valerius',15,38,()=>valerEvent(),{get hidden(){return!!S.flags.valer}});
 addE(chest('l1',26,65,{items:{elixir:2,pocionM:3}}));addE(chest('l2',3,45,{items:{eter:4,lagrima:2}}));addE(chest('l3',26,45,{gear:['vestido']}));addE(chest('l4',3,30,{items:{elixir:2,cristal:4}}));addE(chest('l5',26,7,{items:{elixir:3,lagrima:3}}));
 const lp=()=>S.flags.luz;AREAS=[{y0:0,y1:17,get name(){return lp()?'Salón del Pueblo':'Salón del Sello'},bg:'gris'},{y0:18,y1:35,name:'Jardines del Palacio',bg:'gris'},{y0:36,y1:54,name:'Avenida de los Faroles',bg:'gris',cave:1,floor:'#',wild:[['vigilante',26,28,3],['vitral',26,28,3],['farola',26,27,2],['centinela',26,27,1]]},{y0:55,y1:75,name:'Barrio Bajo',bg:'gris'}];
 GROUND=buildGroundGris();storeLevel('luminara','gris',AREAS,{warps:[],onEnter:luminaraEntra})}
