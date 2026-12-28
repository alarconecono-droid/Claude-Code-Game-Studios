/* ================= RELATO: más contexto, escenas «Mientras tanto…» y encargos con principio, medio y fin =================
   Cada línea se escribe «Quién: texto», «> narración», con @emoción al final y [escena] al principio si cambia el fondo */
const lin=t=>{const m=t.match(/^(?:\[(\w+)\])?(>|[^:>]{1,18}:) ([\s\S]*?)(?:@(\w+))?$/),o={};if(m[1])o.c=m[1]==='no'?null:m[1];if(m[4])o.e=m[4];const l=[m[2]==='>'?'':m[2].slice(0,-1),m[3]];if(Object.keys(o).length)l.push(o);return l},lins=L=>L.map(lin);
/* --- lo que pasa lejos de Ayla, sacado de la novela --- */
const INTER=[
 ['gala','La noche de la gala',()=>HY_('lia'),[
  '[gala]> *Mientras tanto…* Volvamos catorce noches atrás, a la ciudad de *Luminara*.',
  '> Es noche de fiesta en el palacio. Cientos de esferas de vidrio dan una luz azul y fría. Nadie pregunta de dónde sale.',
  '> Una muchacha de dieciséis años mira por la ventana. Se llama *Ilana*, y es la hija de la casa.',
  'Ilana: ¿Por qué todo es tan gris, Cassian? Hasta las flores.@sad',
  'Cassian: Baje la voz, mi señora. Esta noche hay muchos oídos.',
  '> Cassian es su guardián. La cuida desde niña, y siempre está contando las salidas.',
  '> Al pasar junto a una vitrina, Ilana oye que alguien la llama desde adentro. Muy bajito. Como quien pide ayuda.',
  '[gala2]> Apoya la mano en el vidrio. No lo piensa. Y el *sello* se abre.',
  '> Una luz dorada llena el salón. Por un segundo, todos ven los colores de verdad. Después, la niebla escapa por las ventanas.',
  'Lady Valerius: Desde hoy no eres mi hija. Llévatela, Cassian. *Ahora.*@mad',
  '> Le arranca el broche de la familia y lo deja caer. No la abraza.',
  'Ilana: Mamá… Yo solo quería ayudar.@sad',
  '> Cassian recoge el broche del suelo y se lo pone a Ilana en la mano.',
  'Cassian: Camine, mi señora. Y no mire atrás.']],
 ['ruido','El hombre que hizo ruido',f=>f.cap2,[
  '[ruido]> *Mientras tanto…* Luminara, la misma noche en que se rompió el sello.',
  '> Ilana corre hacia el norte. Cassian no va con ella. Corre hacia el otro lado.',
  '> Rompe ventanas. Tumba estatuas. Grita su propio nombre en cada plaza.',
  'Rastreador: ¡Allá va! ¡Seguro que la muchacha está con él!@mad',
  '> Lo persiguen todos los *Cazadores de Sombras* de la ciudad. Todos. Eso es justo lo que él quiere.',
  'Cassian: ¿La muchacha? Está muy lejos. Y ustedes acaban de perder la noche entera conmigo.@happy',
  '> Cuando por fin lo derriban, Cassian está sonriendo. En la mano aprieta una *moneda de oro*.',
  '> Se lo llevan encadenado hacia unas minas. Pero Ilana ya está a salvo. Por ahora.']],
 ['balso','El árbol de balso',f=>f.eldric,[
  '[balso]> *Mientras tanto…* En un páramo helado, muy al norte.',
  '> Ilana lleva tres días caminando sola. Cassian le dijo: «Si yo caigo, busca el *árbol de balso*».',
  '> Lo encuentra al amanecer. Es blanco y liviano. Es lo único vivo en todo el páramo.',
  'Madame Elara: Llegas tarde, despeinada y con barro en el vestido. Siéntate. Te guardé té.@happy',
  '> Es *Madame Elara*, su maestra de modales. Ilana la abraza. Eso no está en ningún manual.',
  'Ilana: Cassian se quedó atrás. Fue por mi culpa.@sad',
  'Madame Elara: Cassian sabe caer de pie. Ahora dime: ¿qué oíste cuando tocaste el sello?',
  'Ilana: Voces. Miles. Y una más cerca, que me hablaba solo a mí.',
  '[balso2]> El broche se enciende en su mano. Una voz grave sale de adentro.',
  'Aurelius: Soy *Aurelius*. Fui rey. Y no pienso obedecer a una niña que llora.',
  'Ilana: Entonces no me obedezca. *Acompáñeme.* Con eso me basta.',
  '> El ánima se queda callada mucho rato. Pero no se va.']],
 ['roca','La roca',f=>f.tr_grukk,[
  '[roca]> *Mientras tanto…* Hace unos días, en esta misma mina.',
  '> Un derrumbe cerró el túnel del fondo. Del otro lado hay un minero que pide ayuda. El techo cruje y nadie se acerca.',
  '> «Es solo un Bulbon», dice un Cazador que pasa. «Ya traerán otro».',
  'Ilana: ¿Cómo se llama?@mad',
  '> El Cazador no entiende la pregunta. Ilana se arremanga y empieza a quitar piedras con las manos.',
  '> Otro minero la mira. Es joven y está gris de polvo. Nunca había visto a una noble con las uñas rotas.',
  'Kael: Así no. Empuje con las piernas. …Me llamo *Kael*. ¿Por qué hace esto?',
  'Ilana: Porque pesa. Y entre dos pesa menos.@happy',
  '> Tardan toda la noche. Al amanecer, la roca se mueve y el minero sale con vida.',
  'Kael: Yo voy con usted. No porque me lo ordene. Porque *quiero*. Nunca había podido decir eso.']],
 ['concilio','La orden del Gran Anciano',f=>f.minaBoss,[
  '[concilio]> *Mientras tanto…* En Luminara, esa misma noche.',
  '> Un farol se apaga en la sala del Concilio, donde mandan los nobles. Luego se apaga otro.',
  '> El *Gran Anciano* no levanta la voz. Nunca lo necesita.',
  'Gran Anciano: Otro Prisma vacío. Alguien anda por ahí despertando ánimas.',
  'Cazador de Fuego: Es la muchacha del sello. Está en la ciudad que borramos del mapa. Puedo traerla.',
  'Gran Anciano: La necesito *viva*. Si sabe calmar la niebla, también puede cargarla toda.',
  'Cazador de Fuego: ¿Y si se niega?',
  'Gran Anciano: Tenemos a su guardián. La gente buena es fácil de atrapar: siempre vuelve por alguien.',
  '> El Cazador sale. Detrás de él va su propia ánima, atada con una cadena.',
  '> Ella tiembla. Él finge que no lo nota.']],
 ['cartas','Una carta en blanco',f=>f.elara2,[
  '[cartas]> *Mientras tanto…* En el camino a Luminara, hace tres noches.',
  '> Ilana escribe a la luz de una vela. Le prometió a Elara una carta cada noche.',
  'Ilana: «Querida Madame: hoy ayudé a un pueblo. Había un pozo y…» ¿Y qué más había?',
  '> Vuelve a leer lo que acaba de escribir. No reconoce la letra.',
  'Ilana: Había un niño. Me dio las gracias. ¿Cómo era su cara?@sad',
  '> Se mira la mano. La mancha gris ya le llega al codo.',
  '> Cada vez que devuelve un recuerdo, pierde uno suyo. Lo sabe desde el primer día. Y aun así, no paró.',
  'Ilana: Solo tengo que recordar una cosa. *Cassian. Palacio. Cassian. Palacio.*@sad',
  '> Moja la pluma y pone un punto en la hoja. Ya no se acuerda de qué iba después.',
  '> Dobla la carta con mucho cuidado y la manda así.']],
 ['silla','La silla de piedra',f=>f.balear,[
  '[silla]> *Mientras tanto…* En el palacio de Luminara, hace cuatro días.',
  '> Una muchacha de pelo gris entra al salón más grande de la ciudad. Nadie la detiene. No hace falta.',
  'Gran Anciano: Bienvenida, Ilana. ¿Sabes a qué viniste?',
  'Ilana gris: Busco a alguien. Es… importante. ¿Usted sabe a quién?@sad',
  'Gran Anciano: Pobre niña. Estás cansada. Siéntate ahí. Cuando dejes de recordar, dejará de doler.',
  '> La silla es de piedra y está helada. Ilana se sienta, y todos los faroles de la ciudad brillan más.',
  '> Se le abre la mano. Una *moneda de oro* cae, rueda por el pasillo y se cuela por una rejilla, hacia las celdas.',
  '> Abajo, a oscuras, un hombre encadenado la oye caer. La levanta. La reconoce con los dedos.',
  'Cassian: …No, mi señora. No tenía que volver.@sad']]];
for(const q of INTER)q[3]=lins(q[3]);
const veInter=k=>INTER.find(q=>q[0]===k)[3];
/* --- ampliaciones: ancla «Quién|inicio del texto» → líneas que van después (d) o antes (a) --- */
const REL={
 /* prólogo */
 '|En el valle de Velaria, cada persona':{d:['> Tu ánima te conoce mejor que nadie. Guarda contigo tu primer día de escuela, tus miedos y tus mejores chistes.']},
 '|Lejos de aquí, en la ciudad':{d:['> Una persona sin su ánima sigue viva, pero se siente vacía. Como una casa donde ya no vive nadie.']},
 'Ayla|Son para *Lía* y *Bastián*, mamá':{d:['Mamá: Claro… Lía y Bastián. Lo sabía. Te juro que lo sabía.@sad','> Mamá se ríe, pero le tiemblan las manos. Ayla nunca la había visto así.']},
 'Brasa|¡Fiu! Pues hoy no vinieron':{d:['Ayla: Es esa niebla, ¿verdad? La que vimos anoche desde la ventana.','Brasa: Creo que sí. Soy tu ánima: cuando tú tienes miedo, yo también. Y ahora mismo tengo mucho.@sad']},
 /* aldea */
 'Oria|Primero se olvidan cosas pequeñas':{d:['Ayla: Mi mamá no sabía qué día es hoy. Y tampoco para quién eran los platos.@sad','Oria: Entonces ya empezó con ella. Lo siento, hija. Todavía estamos a tiempo, pero no nos sobra.@sad']},
 'Oria|Cuando estén los tres juntos':{d:['Ayla: ¿Y si Lía no me reconoce?@sad','Oria: Recuérdaselo tú. *Un recuerdo no se pierde del todo si alguien más lo guarda.*@happy']},
 'Lía|Perdona… ¿Nos conocemos?':{d:['> Lo dice con amabilidad, como se le habla a una desconocida en la calle.','Ayla: Soy Ayla. Vivimos a tres casas. Somos amigas desde los cuatro años.@sad']},
 'Lía|Sabía que me faltaba algo':{d:['> Lía la abraza tan fuerte que casi se caen las dos al agua.','Lía: Fue horrible, Ayla. No me dolía nada. Solo estaba… vacía. Y no sabía por qué lloraba.@sad','Mareia: Así funciona la niebla. No lastima el cuerpo. Se lleva lo que te hace ser *tú*.']},
 '|Lía se une al grupo.':{i:'gala'},
 'Bastián|¿Bastián? ¿Quién es Bastián?':{d:['Lía: No puede ser. A él también le pasó…@sad']},
 'Bastián|Bastián… Sí. ¡Ese soy yo!':{d:['Lía: ¡Casi nos clavas la lanza, tonto!@happy','Bastián: Perdón. Cuando no sabes tu nombre, cualquiera parece un enemigo.@sad']},
 '|Bastián se une al grupo.':{d:['Lía: La niebla viene del norte. Y al norte está el santuario de *Nerea*, la guardiana.','Bastián: Si alguien sabe qué está pasando, es ella.','Ayla: Entonces vamos los tres. Como siempre.@happy']},
 'Yako|Me las pusieron unos cazadores':{d:['Lía: ¿Cazadores de animales?','Yako: De ánimas. Llevan frascos de vidrio. Si los ven, primero corran y después pregunten.']},
 'Nerea|Soy *Nerea*, guardiana de este santuario':{d:['Ayla: Mi mamá me está olvidando. Necesito saber cómo detener la niebla.@sad']},
 'Nerea|Una cosa más: la noche':{d:['Nerea: Eran muchas voces a la vez. Y entre todas, la de una muchacha que pedía *perdón*.']},
 'Kira|¡Ayla! ¡Por fin te encuentro!':{d:['> A Ayla se le cae el sello de las manos. Bastián lo recoge y se lo devuelve, sin decir nada.']},
 'Ayla|…Soy yo, mamá.':{d:['> Mamá la mira con cuidado, con ganas de ayudar. Pero no la encuentra en su memoria.']},
 'Mamá|Qué niña tan amable.':{d:['> La puerta se cierra despacio. Ayla se queda un rato mirando la madera.','Brasa: Fiu… Yo sí sé quién eres. Te lo digo todos los días, si quieres.@sad','Lía: No vas sola, ¿me oíste? Esa también es mi casa.','Bastián: Dijiste «antes de la cena». Entonces hay que caminar rápido.']},
 'Guardián|La niebla no es un monstruo.':{d:['Bastián: Entonces, cada vez que peleamos contra ella…','Guardián: …la despiertan un poco. No la destruyen. Alguien ahí adentro vuelve a recordar su nombre.@happy']},
 'Ayla|Si ellas pueden volver a recordar':{d:['Guardián: También. Pero primero hay que saber quién abrió esa puerta. Y quién la había cerrado.']},
 'Bastián|Entonces la niebla viene de más lejos':{i:'ruido'},
 /* cañón y mina */
 'Eldric|La niebla salió de un sello':{d:['Lía: ¿Dieciséis? Es casi como nosotros.@wow','Eldric: Tocó el sello porque oyó a alguien pidiendo ayuda. Los demás también lo oían. Ella fue la única que hizo algo.']},
 'Eldric|Los *Cazadores de Sombras* la':{d:['Bastián: ¿Encerrar un ánima? ¿Para qué?','Eldric: Para encender lámparas. Yo trabajé allí diez años y nunca hice la pregunta que tú acabas de hacer.@sad']},
 'Eldric|El Prisma es débil contra':{i:'balso'},
 'Grukk|Me quedé sin oro y sin mina.':{i:'roca'},
 'Dara|Era de un prisionero':{d:['> En la pared hay rayitas, una por cada día que pasó aquí. Debajo hay un mensaje.']},
 'Ayla|Ilana es quien rompió el sello.':{d:['Bastián: ¿Y si no quiere ayudarnos?','Ayla: Oyó a alguien pidiendo ayuda y fue la única que se movió. Va a querer.@happy']},
 '|Donde estaba el Prisma aparece un':{i:'concilio'},
 /* Ciudad sin Nombre */
 'Madame Elara|Ilana rompió el sello sin querer.':{d:['Madame Elara: Esta era una ciudad alegre. Los nobles se llevaron a su gente y borraron su nombre de todos los mapas.','Lía: ¿Se puede borrar una ciudad entera?@wow','Madame Elara: Basta con que nadie la nombre. Por eso la niebla viene aquí: es el lugar más olvidado del mundo.@sad']},
 'Cazador de Fuego|Para que no me abandone.':{d:['> Lo dice muy bajito. Su ánima ni siquiera levanta la cabeza.','Ilana: Nadie se queda de verdad si está atado.@sad']},
 'Cazador de Fuego|Me dijeron que eras un monstruo':{d:['> El Cazador abre el candado con las manos temblando. Su ánima ya podría irse. Da un paso, duda… y vuelve a su lado.']},
 'Ilana|*Aurora*. Se llamará Aurora.':{d:['> En una ventana rota se enciende una vela. Alguien llevaba años esperando para encenderla.']},
 '|La niebla se abre. El sol ilumina':{d:['> La gente sale de las casas, despacio. Un hombre dice un nombre. Una mujer se da vuelta. Se abrazan en mitad de la calle.']},
 'Ilana|Su moneda… Voy a ir a Luminara':{d:['Lía: ¿Tú sola contra una ciudad entera?@wow','Ilana: Él se quedó solo contra una ciudad entera por mí.']},
 /* la mesa */
 'Nadie|Me llamo Nadie.':{d:['> Mamá lo mira con cariño: cree que es de la familia. Ayla aprieta los puños. Después los afloja.']},
 'Nadie|A mí nunca me pusieron nombre.':{d:['Nadie: Nací de todo lo que la gente olvidó. Miraba las casas con luz y las mesas puestas. Nunca había una silla para mí.@sad']},
 '|La capa se rompe. Los nombres':{d:['> En toda la aldea se oyen gritos: «¡Beto!», «¡Rosa!», «¡Pim!». Todos se llaman a la vez.']},
 /* segundo acto */
 'Bastián|Entonces lo decimos ahora.':{a:['Lía: No sabías qué significaba. Ninguno lo sabía.@sad']},
 'Madame Elara|Pero el olvido no desaparece.':{d:['Ayla: Entonces, cuando salvó a esta ciudad…@sad','Madame Elara: …se quedó con lo que ustedes dejaron de olvidar. Y no dijo una palabra. Nunca supo pedir ayuda.@sad']},
 '|Se le quiebra la voz en la última':{i:'cartas'},
 'Kael|Después me preguntó mi nombre.':{d:['Kael: La primera vez creí que era una broma. La segunda, vi que tenía miedo.@sad']},
 '|La bestia se deshace. De adentro':{d:['Lía: ¡Son ánimas! ¡Se las había tragado!@wow','Brasa: ¡Fiu! ¿Las oyen? Están diciendo «gracias».@happy']},
 'Balear|Se sentó. Me dijo':{d:['Balear: En mil años, nadie me había dado las *buenas noches*.']},
 '|Detrás de Balear se abre un':{i:'silla'},
 'Lía|Son ánimas. Cada farol':{d:['> Un niño pasa corriendo bajo la luz, contento. No lo sabe. Nadie se lo ha dicho.']},
 'Sora|Sí. Y mientras más luz da':{d:['Ayla: ¿Cuánto tiempo nos queda?','Sora: Poco. Cuando olvide su último recuerdo, ya no habrá a quién despertar.@sad']},
 'Valerius|La ciudad necesita luz.':{d:['Bastián: Hay otras luces. Velas. Fuego. El sol.','Valerius: El sol no se puede cobrar, muchacho.']},
 'Gran Anciano|Ochenta años… Yo tenía una hermana.':{d:['> Por primera vez parece lo que es: un hombre muy viejo que también olvidó a alguien.']},
 'Ilana|Guardé los olvidos de todos.':{d:['Cassian: Yo le enseñé eso, mi señora. A cargar sola. Le enseñé mal.@sad']}
};
for(const k in REL){const r=REL[k];if(r.a)r.a=lins(r.a);if(r.d)r.d=lins(r.d)}
const RELK=Object.keys(REL),amplia=L=>{const R=[];for(const l of L){if(!l)continue;const k=l[0]+'|'+l[1],q=RELK.find(q=>k.startsWith(q)),r=q&&REL[q];if(r&&r.a)R.push(...r.a);R.push(l);if(r&&r.d)R.push(...r.d);if(r&&r.i)R.push(...veInter(r.i))}return R};
{const _s=say;say=function(L){return _s(Array.isArray(L)?amplia(L):L)}}
/* --- encargos: por qué importa (a), qué se encuentra a mitad de camino (m) y qué cambió después (b) --- */
const ENCR={
 cometa:{a:['Pim: Mi abuelo ya no está. Decía que las cometas son cartas para el cielo.@sad','Ayla: Entonces hay que alcanzarla antes de que llegue.'],m:['> La cometa está enredada en una rama. En la tela, con letra grande, dice «Pim».','Brasa: ¡Fiu! Lo escribió bien fuerte. Ni la niebla pudo borrarlo.'],b:['Pim: El abuelo sabía que a veces uno se olvida. Por eso lo escribió. ¿Ves? Todavía me cuida.@happy']},
 hierbas:{a:['Ayla: ¿Y usted qué le dijo?','Nilda: Que sí, las tres veces. A quien olvida no se le regaña. Se le acompaña.'],m:['> Las hojas huelen a domingo. Ayla se acuerda de su mamá picándolas y cantando mal.','Brasa: Canta horrible. ¡Que no se le olvide nunca!@happy'],b:['Nilda: El olor es lo último que se lleva la niebla. Por eso cocino con tantas hierbas.@happy']},
 red:{a:['Ayla: ¿Y por qué no lo suelta usted?','Maro: Porque la red es mía, y él lo sabe. A mí me muerde. Y tiene razón.@sad'],b:['Maro: Cuarenta años sacando peces y nunca miré qué más se enredaba. Uno aprende tarde, pero aprende.']},
 hojas:{a:['Sira: Se fue a vivir lejos. El último día peleamos. Quería pedirle perdón.@sad','Ayla: Las vamos a encontrar. Y la carta va a llegar.'],m:['> Esta hoja dice: «…y perdona que no saliera a despedirte. Me quedé mirando detrás de la ventana».','Brasa: Fiu… ¿Por qué la gente escribe lo que podría decir?','Ayla: Porque a veces el papel da menos miedo.'],b:['Sira: Ya sé cómo termina: «Voy a verte en primavera». Lo escribo antes de que se me pase el valor.@happy']},
 arena:{a:['Misha: Sin caravanas no llega comida. Ayer cenamos tres dátiles entre cinco.@sad','Ayla: ¿Siempre han sido tan bravas?','Misha: No. Es desde la niebla. Creo que olvidaron el camino a su nido.'],b:['Misha: ¿Y sabes qué? Las que quedaron ahora caminan junto a los camellos. Como antes.@happy']},
 flor:{a:['Ayla: ¿Y usted qué es lo que más quiere?','Salvia: Ese es el problema, niña. No me acuerdo.@sad'],m:['> Ayla acerca la nariz a la flor. Huele a leña mojada y a sopa recién hecha.','Ayla: Huele a mi casa…@sad','Brasa: A mí me huele a ti. ¿Eso cuenta?'],b:['Salvia: Mi papá era panadero. Se levantaba a las cuatro para que yo desayunara caliente. ¡Ya me acuerdo!@happy']},
 farol:{a:['Rui: Él bajaba primero y yo seguía la lucecita. Nunca me perdí.@sad'],m:['> El farol está apagado, pero tibio. Brasa sopla y la mecha prende.','Brasa: ¡Fiu! Se nota que alguien lo cuidó mucho.@happy'],b:['Rui: Mañana bajo con los mineros nuevos. Yo voy primero. Ellos, que sigan la lucecita.@happy']},
 retrato:{a:['Ayla: ¿Por qué lo soltó?','Clara: Porque tres desconocidos me sonreían desde mi propia pared.@sad'],m:['> En el retrato hay tres manchas grises tomadas de la mano.','Ayla: No se ven las caras. Pero se nota que se querían.','Brasa: ¿Cómo lo sabes?','Ayla: Mira qué cerca están.@happy'],b:['Clara: Se llama Mateo y vive en el sur. Hoy mismo le escribo: «Soy mamá. Ya me acordé».@happy']},
 bufanda:{a:['Ayla: Espere. ¿Está enojada con él y le tejió una bufanda?','Rosa: Las dos cosas caben, niña. Cuarenta años dan para mucho.'],l:['> Gastón se pone la bufanda. Le queda larga. No se la quita.','Gastón: Dile que… pica un poco. Pero que está muy bien.@happy'],b:['Ayla: Dice que pica un poco. Y que está muy bien.','> Rosa se da vuelta para que no la vean sonreír.']},
 cancion:{a:['Ayla: ¿Y ella no se acuerda del medio?','Fermín: Murió hace dos años. Soy el único que sabe la canción. Si la olvido yo, se acaba.@sad'],m:['> La hoja tiene notas torcidas y una mancha de café. Al margen dice: «aquí ella se rió».','Brasa: Eso no es música. Es un recuerdo que suena.'],b:['Fermín: Esta noche la toco en la taberna. Apréndetela, niña. Así somos dos los que la guardamos.@happy']},
 perdon:{a:['Ayla: ¿Por qué pelearon?','Zarco: Por cómo se pone una viga. ¡Una viga! Quince años de amigos.@sad'],l:['Lino: Aquí el viento es muy callado. Extraño los gritos de ese terco.@sad'],b:['> Zarco se peina con la mano, agarra el martillo y sale. A los tres pasos vuelve por un pan. «Para compartir», dice.']},
 pintura:{a:['Ayla: ¿Cómo es verlo todo gris?','Violeta: Como cuando alguien cuenta un chiste. Sabes que es gracioso, pero no te da risa.@sad'],m:['> La flor le mancha los dedos a Ayla. Es el color más vivo que ha visto en todo el día.','Brasa: ¡Te quedó la nariz amarilla! No, no te la limpies.@happy'],b:['Violeta: No es perfecto, pero es verdad. Y eso es más difícil de pintar.@happy']},
 cascos:{a:['Ayla: ¿Y si no la reconocen a usted?','Dara: Los traigo a casa igual. Ya se acordarán después, con una sopa caliente.'],m:['> Dentro del casco hay un dibujo hecho con carbón: una casa, un perro y la palabra «pronto».','Ayla: Alguien los está esperando.@sad'],b:['Dara: Petra ya preguntó por su perro. Cuando preguntan por el perro, es que están bien.@happy']},
 mapaA:{a:['Zafir: Todos mis mapas viejos quedaron en blanco. Este quiero empezarlo bien.'],m:['> Es el dibujo de una calle con un gato enorme, más grande que las casas.','Brasa: ¡Fiu! ¿El gato es así de grande?@wow','Ayla: Para quien lo dibujó, sí.@happy'],b:['Zafir: Abajo voy a escribir: «Mapa hecho por los que viven ahí». Nunca había firmado uno así.@happy']},
 balso:{a:['Ayla: ¿Por qué balso, y no un árbol con fruta?','Hugo: Porque aquí no crecía nada, y él creció. Quiero que los niños vean eso todos los días.'],m:['> La semilla no pesa nada. Si Ayla respira fuerte, se va volando.','Brasa: ¡No respires! ¡No respires!@wow'],b:['> Hugo siembra la primera semilla y le pone un letrero. Dice: «Paciencia».']},
 nota:{a:['Ayla: ¿Y por qué no se la das tú?','Elián: ¡Porque la última vez que le hablé le dije «buenas noches»! ¡Y era de día!@sad'],b:['> Elián sale corriendo. Vuelve por un peine. Sale otra vez.','Brasa: ¡Fiu! El amor es como yo: se enciende y no sabe para dónde ir.']},
 espada:{a:['Ayla: ¿Por qué pelearon?','Bronn: Le dije que esa ciudad era una jaula con adornos. Tenía razón. Pero se lo dije gritando.@sad'],b:['Vera: Seis años creyendo que no quería saber de mí. Y la espada estaba hecha desde el primer día.@sad']},
 cria:{a:['Ayla: ¿Para qué quieren las lámparas?','Kael: Para comerse la luz. Una lámpara les dura toda la noche.'],b:['Kael: Les dejamos una vela en la cantera a las que quedan. Desde entonces no roban. Solo tenían hambre.@happy']},
 campana:{a:['Bram: Todavía hoy, si algo hace *clang*, a mi abuela le tiemblan las manos.@sad'],m:['> El trozo tiene la marca de los nobles. Alguien la rayó con un clavo hasta taparla.','Brasa: ¡Bien hecho, alguien!@happy'],b:['Bram: Mi abuela la oyó y no tembló. Preguntó si ya era hora de merendar.@happy']},
 paginas:{a:['Ayla: ¿Los libros sueñan?','Silas: Claro. ¿Qué crees que hacen cuando nadie los lee?'],m:['> La página está tibia. Si Ayla se la acerca al oído, se oye llover.','Brasa: ¿Eso es un trueno… o alguien llorando?@sad'],b:['Silas: Voy a leérsela a Balear, en voz alta. Creo que nadie le ha leído nunca un cuento sobre él.@happy']},
 escondite:{a:['Tila: Si te rindes, tienes que decir: «Tila es la mejor escondiendo del mundo». Son las reglas.'],m:['> El muñeco está sentado entre dos piedras, tapado con una hoja. Como con una cobija.','Ayla: Lo abrigó para que no tuviera frío.','Brasa: No estoy llorando. Soy de fuego. No puedo.@sad'],b:['Tila: Mañana te escondes tú y yo te busco. Yo siempre encuentro.@happy']},
 nombres:{a:['Ayla: ¿Quiénes eran?','Abuelo Cobre: Los que caminaban delante, para que los demás supiéramos dónde pisar.'],m:['> Ayla limpia el musgo. Debajo hay un nombre y, al lado, la huella de una mano.','Ayla: Lo voy a decir en voz alta. Por si ayuda.','> Dice el nombre. Por un momento, el viento se calla.'],b:['Abuelo Cobre: Yo tenía tu edad. Canción me cargó el último día. Cantó todo el camino para que no me durmiera.@sad']},
 velas:{a:['Ayla: ¿Hace cuánto está ahí?','Mirlo: Desde el invierno. Me dijeron que se fue de viaje. Pero yo sé cómo canta mi hermana.@sad'],m:['> Ayla guarda la vela. Desde el farol llega una canción bajita, de las que se cantan para dormir.','Brasa: Le está cantando a su hermano. Todas las noches.@sad'],b:['Mirlo: Dice que ya no le da miedo lo oscuro. A mí tampoco. Bueno, un poquito.@happy']},
 perla1:{a:['Ayla: ¿Por qué decidió ayudar ahora?','Perla: Anoche mi nieta me preguntó si la luz tiene frío. Y no supe qué contestarle.@sad'],b:['Perla: Dile que tengo guantes, una escalera y buena letra. Algo de eso servirá.@happy']},
 quin2:{a:['Ayla: ¿Y si alguien se da cuenta?','Quin: Entonces, por fin, alguien habrá mirado. También me sirve.'],b:['Quin: Cada luz que solté dio una vuelta antes de irse. Como quien se despide.@happy']},
 frascos:{a:['Ayla: ¿Por qué deberíamos ayudarte?','Darío: Por mí, no. Por ellas. Yo solo sé dónde están.@sad'],m:['> En el frasco hay una luz encogida en un rincón. Cuando Brasa se acerca, se asoma un poco.','Brasa: Hola. Ya vas a salir, ¿sí? Falta poquito.'],b:['Darío: Mi ánima se llama Ceniza. Hoy la llamé por su nombre y volteó a mirarme.@happy']},
 ronda:{a:['Vera: Hay gente que lleva un mes sin salir a comprar pan, por miedo.@sad'],b:['Vera: ¿Sabes qué quiere decir «pronto» cuando lo dice mi papá? Quiere decir «ayer».@happy']},
 flores:{a:['Ayla: ¿Y si ella no las quiere?','Lady Valerius: Mañana traigo otras. Pasé dieciséis años sin llevarle ninguna.@sad'],b:['> Se seca los ojos con el guante, se acomoda el pelo y da el primer paso. Luego, el segundo.']},
 ruido:{a:['Ayla: ¿Y usted? ¿Duerme bien?','Cassian: Yo hago guardia junto a la ventana. Es una costumbre. De las buenas.'],m:['> La campanilla suena apenas. Parece alguien que pide permiso para entrar.','Brasa: Un ruido chiquito, de parte de alguien que hizo tanto ruido. ¡Fiu! Me gusta.@happy'],b:['Cassian: En la mañana preguntó quién las puso. Le dije que el viento. «Dele las gracias al viento», me dijo.@happy']}};
for(const id in ENCR){const q=ENCS.find(q=>q.id===id)||ENC2.find(q=>q.id===id),r=ENCR[id];if(!q){console.warn('encargo sin dueño',id);continue}q.a=[...q.a,...lins(r.a||[])];q.b=[...q.b,...lins(r.b||[])];if(r.l&&q.en)q.en.L=[...q.en.L,...lins(r.l)];if(r.m)q.mi=lins(r.m)}
{const _r=runTalk;runTalk=async function(e){const q=e&&e.kind==='encargo'&&e.q,n0=q&&q.mi&&encE(q)?encE(q).n:null;await _r(e);if(n0==null)return;const n=encE(q).n;if(n>n0&&n===Math.min(2,(q.c||[]).length)){S.busy=true;try{await say(q.mi)}finally{S.busy=false}}}}
/* --- quién es quién, siempre a la vista: una nota corta junto al nombre --- */
const ROL={'Mamá':'mamá de Ayla',Brasa:'ánima de Ayla','Lía':'amiga de Ayla',Mareia:'ánima de Lía','Bastián':'amigo de Ayla','Céfiro':'ánima de Bastián',Yako:'zorro del bosque',Zarza:'ánima de Yako','Lucián':'dibujó el sello',Fulgor:'ánima de Lucián',Oria:'anciana de la aldea',Nerea:'guardiana del santuario',Kira:'mensajera',Brann:'guardia de la puerta norte','Guardián':'protector del bosque','Guardián Hueco':'el Guardián, sin recuerdos',Sylwen:'exploradora',Eldric:'mago que dejó Luminara',Dara:'jefa de la mina',Kael:'minero Bulbon',Grukk:'jefe de los trasgos',Bronn:'herrero del cañón',Rui:'minero',Zafir:'comerciante de mapas','Madame Elara':'maestra de Ilana',Ilana:'la muchacha que abrió el sello','Ilana gris':'Ilana, casi sin recuerdos',Aurelius:'ánima de Ilana',Cassian:'guardián de Ilana',Elbarain:'ánima de Cassian','Cazador de Fuego':'trabaja para los nobles',Rastreador:'Cazador de Sombras',Centinela:'Cazador de Sombras',Nadie:'hecho de olvidos','Abuelo Cobre':'jefe de Auron',Bram:'herrero de Auron',Silas:'lector de ecos',Tila:'nieta de Cobre',Balear:'espíritu de las tormentas',Sora:'vigía de Luminara',Valerius:'primo de Ilana','Lady Valerius':'mamá de Ilana','Gran Anciano':'jefe de los nobles',Vera:'guardia, hija de Bronn','Darío':'antes, Cazador de Fuego',Quin:'farolero',Perla:'señora de la avenida',Mirlo:'niño de Luminara',Anselmo:'molinero',Beto:'hijo del molinero',Pim:'niño de la aldea',Nilda:'vende hierbas',Maro:'pescador',Sira:'escucha el viento',Teo:'aprendiz de guardián',Isolde:'relojera',Misha:'dueño de camellos',Salvia:'hace remedios',Clara:'vecina de Aurora','Elián':'vecino de Aurora',Hugo:'jardinero',Rosa:'vecina de la aldea','Gastón':'vecino de la aldea','Fermín':'músico',Zarco:'carpintero',Lino:'carpintero',Violeta:'pintora'};
{const _o=sayOne;sayOne=function(n,t,o){const p=_o(n,t,o);if(ROL[n]){const s=document.createElement('small');s.textContent=ROL[n];dlgN.append(' ',s)}return p};
 const st=document.createElement('style');st.textContent="#dlg .nm small{font:500 13px 'Alegreya Sans',sans-serif;color:#cfc6b4;letter-spacing:0;margin-left:5px}.itb{display:block;width:100%;text-align:left;margin:6px 0;min-height:44px}";document.head.append(st)}
/* --- Diario: volver a ver las escenas --- */
const galeria=()=>{const L=INTER.filter(q=>q[2](S.flags));return L.length?`<h3 class="dh">Mientras tanto…</h3><p class="dp">Escenas que Ayla no vio. Toca una para verla.</p>${L.map(q=>`<button class="sbtn itb" data-inter="${q[0]}">▸ ${q[1]}</button>`).join('')}`:''};
modal.addEventListener('click',async e=>{const b=e.target.closest('[data-inter]');if(!b||S.busy||S.talking||S.mode!=='map')return;e.stopPropagation();const k=b.dataset.inter;modal.classList.add('hide');S.busy=true;try{await say(veInter(k))}finally{S.busy=false}},true);
