/* ================= ACTO II · CRIATURAS, JEFES Y OBJETOS ================= */
Object.assign(SP,{
 devorito:{name:'Devorito',types:['sombra'],base:{hp:300,atk:19,mag:20,def:12,res:14,spd:15},weakW:['arco'],xp:34,skill:'velo',sup:['mag','spd'],disp:.32,desc:'Cría de Devorador. Come luz porque nadie le enseñó a comer otra cosa.',acts:[{name:'Mordisco de luz',pow:1.05,type:'sombra',w:3},{name:'Chillido púrpura',pow:.55,all:true,type:'sombra',w:1}]},
 farola:{name:'Farolina',types:['luz'],base:{hp:290,atk:16,mag:22,def:12,res:18,spd:17},weakW:['espada'],xp:36,skill:'nombrar',sup:['mag','res'],disp:.3,desc:'Ánima que pasó años dentro de un farol. Todavía parpadea cuando tiene miedo.',acts:[{name:'Destello azul',pow:1.05,type:'luz',w:3},{name:'Parpadeo',pow:.55,all:true,type:'luz',w:1}]},
 vitral:{name:'Vitral',types:['agua','luz'],noCap:1,base:{hp:320,atk:18,mag:22,def:20,res:16,spd:12},weakW:['lanza'],xp:38,disp:.32,desc:'Un trozo de ventana que aprendió a defender la casa.',acts:[{name:'Astilla de color',pow:1.1,type:'luz',w:3},{name:'Lluvia de vidrio',pow:.6,all:true,type:'agua',w:1}]},
 vigilante:{name:'Vigilante de Cristal',types:['tierra','luz'],noCap:1,base:{hp:350,atk:23,mag:15,def:21,res:15,spd:12},weakW:['arco'],xp:40,disp:.36,desc:'Una armadura sin nadie dentro. La mueve un ánima encerrada.',acts:[{name:'Tajo de ronda',pow:1.15,type:'tierra',w:3},{name:'Reflejo',pow:.6,all:true,type:'luz',w:1}]},
 devorador:{name:'Devorador de Esencia',types:['sombra','fuego'],boss:true,noCap:1,base:{hp:8600,atk:41,mag:40,def:27,res:27,spd:17},weakW:['lanza','arco'],xp:0,sh:7,disp:.46,desc:'Una bestia de niebla púrpura. Traga la luz de las ánimas.',
  acts:[{name:'Zarpa púrpura',pow:1.05,type:'sombra',w:3},{name:'Aliento de brasa',pow:.62,all:true,type:'fuego',w:2}],
  acts2:[{name:'Zarpa púrpura',pow:1.1,type:'sombra',w:3},{name:'Tragar la luz',pow:.7,all:true,drain:3,type:'sombra',w:2}],
  phase2:[['Devorador de Esencia','¡GRRRAAAH!'],['Kael','¡Empuja la jaula! ¡Bulbon, con los pies firmes! ¡No la suelten!'],['Brasa','¡Fiu! Está furioso: ahora ataca *dos veces* por ronda. ¡Rompan su escudo!']]},
 balear:{name:'Balear',types:['viento','tierra'],boss:true,noCap:1,base:{hp:9000,atk:42,mag:42,def:29,res:28,spd:16},weakW:['espada','lanza'],xp:0,sh:8,disp:.5,desc:'El espíritu de las catástrofes. Solo lo llamaban para destruir.',
  acts:[{name:'Golpe de avalancha',pow:1.05,type:'tierra',w:3},{name:'Tormenta antigua',pow:.62,all:true,type:'viento',w:2}],
  acts2:[{name:'Golpe de avalancha',pow:1.1,type:'tierra',w:3},{name:'Fin de una era',pow:.72,all:true,type:'viento',w:2}],
  phase2:[['Balear','¿Por qué no corren? *Todos* corren.'],['Ayla','Porque no estás enojado. Estás solo.'],['Balear','¡NO DIGAS ESA PALABRA!'],['Brasa','¡Fiu! ¡Ahora ataca *dos veces* por ronda!']]},
 valerB:{name:'Valerius',types:['luz','viento'],boss:true,noCap:1,base:{hp:8700,atk:42,mag:41,def:28,res:28,spd:18},weakW:['espada','arco'],xp:0,sh:7,disp:.42,desc:'Primo de Ilana. Firmó su destierro y se quedó con su cuarto.',
  acts:[{name:'Estocada cortés',pow:1.05,type:'viento',w:3},{name:'Lámpara cegadora',pow:.62,all:true,type:'luz',w:2}],
  acts2:[{name:'Estocada cortés',pow:1.1,type:'viento',w:3},{name:'Exprimir un ánima',pow:.7,all:true,drain:2,type:'luz',w:2}],
  phase2:[['Valerius','¡Enciendan más lámparas! ¡Expriman a las que quedan!'],['Lía','¡Cada vez que golpea, se apaga un farol! ¡Está *gastando* ánimas!'],['Bastián','Entonces terminemos rápido. Ahora ataca *dos veces*.']]},
 granAn:{name:'Gran Anciano',types:['luz','tierra'],boss:true,noCap:1,base:{hp:9400,atk:43,mag:44,def:30,res:29,spd:16},weakW:['lanza','espada'],xp:0,sh:8,disp:.46,desc:'Lleva ochenta años mandando en Luminara. Ya no recuerda para qué.',
  acts:[{name:'Decreto',pow:1.05,type:'luz',w:3},{name:'Salón de cristal',pow:.64,all:true,type:'tierra',w:2}],
  acts2:[{name:'Decreto final',pow:1.12,type:'luz',w:3},{name:'Vía de Cristal',pow:.72,all:true,drain:2,type:'luz',w:2}],
  phase2:[['Gran Anciano','¡Sin nosotros, esta ciudad queda a oscuras!'],['Cassian','A oscuras se ven las estrellas, anciano.'],['Céfiro','¡Atentos! ¡Ahora ataca *dos veces* por ronda!']]},
 nieblaI:{name:'La niebla de Ilana',types:['sombra','agua'],boss:true,noCap:1,base:{hp:10200,atk:43,mag:43,def:28,res:30,spd:17},weakW:['arco','lanza'],xp:0,sh:8,disp:.5,ladron:1,desc:'Todos los olvidos que Ilana guardó para que nadie más los sufriera.',
  acts:[{name:'Abrazo gris',pow:1.05,type:'sombra',w:3},{name:'Robar palabra',steal:'sk',w:1},{name:'Llanto antiguo',pow:.62,all:true,type:'agua',w:2}],
  acts2:[{name:'Abrazo gris',pow:1.1,type:'sombra',w:3},{name:'Robar nombre',steal:'nom',w:1},{name:'Mil despedidas',pow:.7,all:true,type:'sombra',w:2}],
  phase2:[['Ilana gris','…Duele… No los suelto… Si los suelto… los olvidan otra vez…'],['Cassian','¡Ilana! ¡No tiene que cargarlos sola!'],['Brasa','¡Fiu! ¡Roba *nombres*! Usen *Recordar* para ayudarse.']]}});
DEX.push('devorito','farola');
Object.assign(FJ,{devorador:1.85,balear:1.5,valerB:1.85,granAn:1.75,nieblaI:2});
Object.assign(GEAR,{capaA:{name:'Capa de Auron',slot:'armadura',b:{def:10,res:10}},vestido:{name:'Abrigo de vitrales',slot:'armadura',b:{def:8,res:14,pe:8}},monedaC:{name:'Moneda de Cassian',slot:'accesorio',b:{def:6,res:6,hp:40},vin:15},balsoA:{name:'Amuleto de balso',slot:'accesorio',b:{spd:4,hp:60}},lucero:{name:'Lucero de Mirlo',slot:'accesorio',b:{mag:8,pe:10}}});

TEMAS.luminara={r:52,e:'armon',ms:350,ac:[0,3,4,0,5,3,4,0],mel:'7--9--8-|7--4----|5--7--6-|4-------|9--b--a-|9--7----|8--6--8-|7-------',i:'piano',arp:1,v:1};
TEMAS.encuentro={r:48,e:'mayor',ms:430,ac:[0,4,5,3,0,4,3,0],mel:'4-------|6---5---|7---9---|8-------|b---9---|8---6---|5---7---|7-------',i:'piano',arp:1,v:1};
TEMAS.auron={r:50,e:'dorio',ms:380,ac:[0,6,3,0,0,6,4,0],mel:'4---5---|3---1---|2---4---|4-------|7---6---|5---3---|4---1---|0-------',i:'flauta',arp:1,v:.95};
