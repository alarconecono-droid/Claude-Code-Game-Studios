function alta31(){actoDos();ponEnc2();ponNove()}
/* si se cerró el juego justo antes de la cena, hablar con mamá la retoma */
{const _c=casaTalk;casaTalk=async function(){const f=S.flags;if(f.ilaS&&!f.fin2){f.luz=1;return cenaFin()}if(f.fin2&&!f.cenaV){f.cenaV=1;save();return say([['Mamá','Ilana escribió. Una carta *entera*, con posdata y todo.',{e:'happy'}],['Mamá','Dice que su mamá ya hace la sopa sola. Le queda salada. Se la comen igual.',{e:'happy'}]])}return _c()}}
