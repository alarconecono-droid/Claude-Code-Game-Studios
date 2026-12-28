/* ================= CRIATURAS DIBUJADAS POR EL AUTOR ================= */
SPX.brotin={w:126,h:128,m:'c',u:'img/mon_brotin.webp',uh:'img/mon_brotin_g.webp'};
SPX.ascuin={w:137,h:122,m:'c',u:'img/mon_ascuin.webp',uh:'img/mon_ascuin_g.webp'};
SPX.gotin={w:136,h:128,m:'g',u:'img/mon_gotin.webp',uh:'img/mon_gotin_g.webp'};
SPX.plumin={w:150,h:138,m:'a',u:'img/mon_plumin.webp',uh:'img/mon_plumin_g.webp'};
SPX.bruma={w:121,h:122,m:'t',u:'img/mon_bruma.webp',uh:'img/mon_bruma_g.webp'};
SPX.gotagel={w:109,h:106,m:'g',u:'img/mon_gotagel.webp',uh:'img/mon_gotagel_g.webp'};
SPX.hongo={w:134,h:128,m:'c',u:'img/mon_hongo.webp',uh:'img/mon_hongo_g.webp'};
SPX.ondino={w:137,h:144,m:'c',u:'img/mon_ondino.webp',uh:'img/mon_ondino_g.webp'};
SPX.ventisca={w:189,h:166,m:'a',u:'img/mon_ventisca.webp',uh:'img/mon_ventisca_g.webp'};
SPX.gelaton={w:183,h:200,m:'g',u:'img/mon_gelaton.webp',uh:'img/mon_gelaton_g.webp'};
SPX.lucela={w:121,h:128,m:'a',u:'img/mon_lucela.webp',uh:'img/mon_lucela_g.webp'};
SPX.aurelia={w:167,h:164,m:'a',u:'img/mon_aurelia.webp',uh:'img/mon_aurelia_g.webp'};
SPX.polilla={w:163,h:140,m:'a',u:'img/mon_polilla.webp'};
SPX.glacial={w:129,h:136,m:'c',u:'img/mon_glacial.webp',uh:'img/mon_glacial_g.webp'};
SPX.musgel={w:115,h:124,m:'c',u:'img/mon_musgel.webp',uh:'img/mon_musgel_g.webp'};
SPX.llamin={w:109,h:122,m:'c',u:'img/mon_llamin.webp',uh:'img/mon_llamin_g.webp'};
/* figuras con huesos o plumas: ya no tiemblan como gelatina */
for(const k of['ascuin','ondino','musgel','ventisca','lucela','aurelia'])GELB.delete(k);
/* los diez que faltaban, y las segundas formas de sus dos jefes */
for(const[k,w,h,m,g]of[['calabaza',149,150,'t',1],['lodon',157,138,'c',1],['explorador',140,160,'c',1],['tentaculin',165,140,'c',1],['hojin',142,128,'c',1],['setamor',110,140,'c',1],['devorito',115,112,'g',1],['farola',106,138,'c',1],['nieblaI',168,215,'t',1],['devorador',259,215,'c',1],['nieblaI2',198,254,'t'],['devorador2',316,262,'c']])SPX[k]={w,h,m,u:`img/mon_${k}.webp`,...(g?{uh:`img/mon_${k}_g.webp`}:{})};
for(const k of['farola','nieblaI','devorador'])GELB.delete(k);
