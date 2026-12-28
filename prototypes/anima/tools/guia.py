import json,re,runpy,html
from PIL import Image
import io,contextlib
P=runpy.run_path('tools/prompts.py')
s=open('juego/prueba.html').read()
J=lambda k:json.JSONDecoder().raw_decode(s[s.index(k)+len(k)-1:])[0]
GEN,RET,SPH=J('const GEN={'),J('const RET={'),J('const SPH={');AT={}
def azul(i):
    import numpy as np;from matplotlib.colors import rgb_to_hsv as A,hsv_to_rgb as B
    p=np.array(i);h=A(p[...,:3]/255);m=(h[...,0]>.24)&(h[...,0]<.52)&(h[...,1]>.3);h[...,0][m]=.62;h[...,1][m]=np.minimum(1,h[...,1][m]*1.15);h[...,2][m]=np.minimum(1,h[...,2][m]*1.35);p[...,:3]=(B(h)*255).astype('u1');return Image.fromarray(p)
def cut(u):
    if not u.startswith('atl'):return Image.open('pub5/'+u).convert('RGBA')
    q=u.split(':');n=int(q[1]);AT.setdefault(n,Image.open(f'pub5/img/atlas_{n:02d}.webp').convert('RGBA'));x,Y,w,h=map(int,q[2:6]);return AT[n].crop((x,Y,x+w,Y+h))
H=[
("Ayla","aren","FF",False,"verde liso #00FF00","heroína joven y decidida, de unos veinte años. Coleta alta, larga y ondulada, roja encendida; gafas de aviadora sobre la frente; bufanda roja corta; hombreras de plata, peto de cuero marrón, faldón crema con borde dorado, cinturón dorado, botas marrones. Espada recta de plata con empuñadura dorada.",
 "la coleta roja y la bufanda","lleva la espada envainada a la espalda",
 "tajo diagonal con la espada: 1 baja el cuerpo, 2 lleva la espada atrás sobre el hombro, 3 tensión máxima, 4 zancada adelante, 5 tajo a media altura, 6 brazo extendido en el impacto, 7 la inercia le gira el torso, 8 vuelve a la guardia",
 "ataque giratorio con salto: 1 se agacha, 2 salta, 3 y 4 gira en el aire con la espada extendida, 5 cae con la espada en alto, 6 golpe vertical contra el suelo, 7 rodilla en tierra, 8 se levanta en guardia",
 "levanta la mano izquierda y se enciende una llama pequeña que crece entre sus dedos; al final la lanza hacia la IZQUIERDA",
 "clava la espada en el suelo, abre los brazos y mira al cielo con una sonrisa valiente mientras el pelo se levanta con el viento",
 "lanza la espada al aire, la atrapa y se la apoya en el hombro guiñando un ojo"),
("Lía","lia","FF",False,"verde liso #00FF00","arquera y sanadora serena, de unos veinte años. Pelo largo y ondulado azul intenso; capucha y capa moradas con borde dorado; pendiente dorado de aro; corpiño azul oscuro, faldón crema con borde dorado, cinturón dorado, botas marrones. Arco de madera curvo y carcaj con flechas de pluma blanca a la espalda.",
 "la capa morada y los mechones azules","lleva el arco colgado a la espalda junto al carcaj",
 "disparo con arco: 1 levanta el arco, 2 toma una flecha del carcaj, 3 la coloca, 4 tensa hasta la mitad, 5 tensa al máximo y apunta, 6 suelta la cuerda, 7 el arco rebota y la capa se agita, 8 baja el arco a la guardia",
 "disparo triple con salto hacia atrás: 1 toma tres flechas, 2 las coloca, 3 salta atrás, 4 tensa en el aire, 5 suelta, 6 cae de puntillas, 7 la capa la envuelve, 8 vuelve a la guardia",
 "junta las manos y aparece una esfera de agua que gira; al final la empuja suavemente hacia la IZQUIERDA",
 "cierra los ojos, alza una mano y canta en silencio mientras gotas de luz suben a su alrededor y la capucha cae hacia atrás",
 "hace girar el arco, lo apoya en el suelo y sonríe con la mano en el pecho"),
("Bastián","bastian","FF",False,"magenta liso #FF00FF","lancero protector, alto y tranquilo, de unos veinticinco años. Pelo rubio corto y revuelto; bufanda azul; armadura de placas plateadas con detalles dorados; CAPA AZUL REY con borde dorado y un emblema dorado en forma de lanza alada en la espalda; botas y grebas de metal. Lanza larga de madera con punta de plata.",
 "la capa azul y la bufanda","lleva la lanza vertical en la mano como un bastón de caminante",
 "estocada con la lanza: 1 baja la lanza, 2 la lleva atrás con las dos manos, 3 carga el peso en la pierna trasera, 4 zancada larga, 5 lanza extendida a la mitad, 6 estocada completa, 7 retira la lanza, 8 vuelve a la guardia",
 "barrido y clavado: 1 gira la lanza sobre la cabeza, 2 y 3 giro completo, 4 barrido amplio, 5 salta, 6 clava la lanza hacia abajo, 7 una onda de viento sale del suelo, 8 vuelve a la guardia",
 "hace girar la lanza frente a él como un molino y se forma un remolino de viento; al final lo empuja hacia la IZQUIERDA",
 "planta la lanza en el suelo, apoya una rodilla y baja la cabeza con respeto mientras el viento le levanta la capa",
 "golpea el suelo con la base de la lanza, cruza los brazos y asiente con media sonrisa"),
("Yako","yako","FF",False,"verde liso #00FF00","zorro antropomorfo ágil y burlón, adulto. Pelaje naranja con pecho y punta de la cola blancos; orejas grandes de punta oscura; ojos dorados; chaleco oscuro con ribete dorado, faja granate, pantalón oscuro ancho, vendas en las muñecas. Cadenas plateadas en los brazos con eslabones que brillan en rosa y violeta. Cola grande y esponjosa.",
 "la cola, las orejas y las cadenas","lleva las cadenas enrolladas en los antebrazos",
 "latigazo de cadena: 1 encoge el cuerpo, 2 lleva el brazo atrás, 3 la cadena se desenrolla, 4 gira la cintura, 5 la cadena sale hacia adelante, 6 cadena extendida al máximo, 7 la recoge de un tirón, 8 vuelve a la guardia",
 "torbellino de cadenas: 1 se agacha, 2 salta girando, 3 y 4 las dos cadenas dibujan un círculo, 5 cae, 6 cruza los brazos y las cadenas se cierran, 7 tirón fuerte, 8 vuelve a la guardia",
 "abre la mano y nace un fuego fatuo rosa que baila entre sus dedos; al final lo sopla hacia la IZQUIERDA",
 "rompe una cadena con las manos, echa la cabeza atrás y aúlla mientras destellos rosados suben a su alrededor",
 "da una voltereta hacia atrás, cae agachado y saluda con dos dedos, moviendo la cola"),
("Lucián","luc","FF",False,"verde liso #00FF00","mago de luz sereno y melancólico, adulto joven. Pelo plateado muy largo con una trenza fina a cada lado; ojos azules; túnica blanca con bordados dorados, manto y capucha azul cielo caída sobre los hombros, broche dorado, cinturón de cuero con un saquito, botas marrones. Bastón de madera retorcida con un cristal celeste brillante en la punta.",
 "el pelo plateado y el manto azul","lleva el bastón en la mano y lo apoya al caminar",
 "golpe de bastón: 1 levanta el bastón, 2 lo lleva atrás, 3 el cristal brilla, 4 paso adelante, 5 barrido a media altura, 6 bastón extendido en el impacto, 7 la túnica gira con la inercia, 8 vuelve a la guardia",
 "rayo de luz: 1 clava el bastón, 2 el cristal se enciende, 3 lo levanta con las dos manos, 4 un anillo de luz lo rodea, 5 baja el bastón de golpe, 6 dispara un destello, 7 retrocede por la fuerza, 8 vuelve a la guardia",
 "dibuja con la mano libre un círculo de luz dorada en el aire; al final lo empuja hacia la IZQUIERDA",
 "suelta el bastón, que flota a su lado, y abre los brazos con los ojos cerrados mientras plumas de luz suben a su alrededor",
 "hace girar el bastón, lo planta y se inclina en una reverencia tímida"),
]
def tiras(h):
    n,_,_,_,bg,desc,suel,arma,atk,fue,mag,inv,vic=h
    G8="8 cuadros en 2 filas de 4";G6="6 cuadros en 2 filas de 3";G4="4 cuadros en una sola fila"
    MD="De perfil, mirando a la DERECHA";ME="De tres cuartos, mirando a la IZQUIERDA, en combate";FR="De frente, mirando hacia quien lo ve";ES="De espaldas, alejándose"
    cam="1 el talón derecho toca el suelo, 2 el cuerpo baja, 3 pasa la pierna izquierda, 4 el cuerpo sube, 5 el talón izquierdo toca el suelo, 6 baja, 7 pasa la pierna derecha, 8 sube. Los brazos van al contrario de las piernas"
    cor="1 empuja con la pierna derecha, 2 vuelo con las piernas abiertas, 3 cae sobre la izquierda, 4 se comprime, 5 empuja con la izquierda, 6 vuelo, 7 cae sobre la derecha, 8 se comprime. Cuerpo inclinado hacia adelante y brazos doblados"
    bu=f" El último cuadro enlaza con el primero, en bucle perfecto. Con un pequeño retraso se mueve {suel}." if suel.startswith('el ') and ' y ' not in suel else f" El último cuadro enlaza con el primero, en bucle perfecto. Con un pequeño retraso se mueven {suel}."
    M='Mapa';C='Combate';E='Emoción'
    return[
    (M,"Las cuatro vistas",G4,f"De pie y relajado, las cuatro vistas del mismo personaje: 1 de frente, 2 de perfil mirando a la derecha, 3 de espaldas, 4 de tres cuartos mirando a la derecha; {arma}."),
    (M,"Caminar de lado",G8,f"{MD}, caminando con paso seguro: {cam}; {arma}."+bu),
    (M,"Caminar hacia ti",G8,f"{FR}, caminando: {cam}; {arma}."+bu),
    (M,"Caminar de espaldas",G8,f"{ES}, caminando: {cam}; {arma}."+bu),
    (M,"Correr de lado",G8,f"{MD}, corriendo a toda velocidad: {cor}; {arma}."+bu),
    (M,"Correr hacia ti",G8,f"{FR}, corriendo: {cor}; {arma}."+bu),
    (M,"Correr de espaldas",G8,f"{ES}, corriendo: {cor}; {arma}."+bu),
    (M,"Arrancar y frenar",G6,f"{MD}: 1 de pie, 2 se inclina para arrancar, 3 primera zancada; 4 frena con el talón adelante, 5 el cuerpo se echa atrás por la inercia, 6 queda de pie; {arma}."),
    (M,"Respirar de frente",G6,f"{FR}, de pie y respirando con calma: 1 neutro, 2 el pecho sube, 3 aire al máximo, 4 suelta el aire, 5 parpadea con los ojos cerrados, 6 abre los ojos; los pies no se mueven; {arma}."+bu),
    (M,"Gestos del mapa",G8,f"De tres cuartos, mirando a la derecha: 1 saluda con la mano, 2 señala hacia adelante, 3 se agacha a recoger algo, 4 levanta lo que encontró, 5 salta de sorpresa, 6 piensa con la mano en la barbilla, 7 sentado descansando, 8 dormido sentado."),
    (C,"Respirar en guardia",G6,f"{ME}, en guardia con el arma en la mano y las rodillas flexionadas: 1 neutro, 2 el pecho sube, 3 aire al máximo, 4 suelta el aire, 5 baja un poco, 6 vuelve; los pies no se mueven."+bu),
    (C,"Avanzar y retroceder",G8,f"{ME}: 1 se impulsa, 2 y 3 carrera corta hacia la izquierda, 4 frena; 5 se impulsa hacia atrás, 6 salto hacia la derecha sin dejar de mirar a la izquierda, 7 cae, 8 recupera la guardia."),
    (C,"Ataque normal",G8,f"{ME}, {atk}. Sin estelas ni efectos, solo el cuerpo y el arma."),
    (C,"Ataque fuerte",G8,f"{ME}, {fue}. Sin estelas grandes ni efectos que tapen el cuerpo."),
    (C,"Lanzar magia",G6,f"{ME}, en 6 pasos: {mag}. El brillo le ilumina la cara."),
    (C,"Invocar a su ánima",G6,f"{ME}, en 6 pasos: {inv}. Pose solemne y emocionante; no dibujes a la criatura."),
    (C,"Recibir golpes y cubrirse",G8,f"{ME}: 1 impacto con la cabeza hacia atrás, 2 cuerpo doblado y ojos apretados, 3 resbala hacia la derecha, 4 se recupera; 5 levanta el arma para cubrirse, 6 aguanta un golpe cubierto, 7 herido y cansado con una rodilla en tierra, 8 el mismo respirando fuerte. Sin sangre."),
    (C,"Caer y levantarse",G8,f"{ME}: 1 pierde el equilibrio, 2 cae de rodillas, 3 cae hacia adelante, 4 tendido en el suelo con los ojos cerrados; 5 abre los ojos, 6 se apoya en un brazo, 7 se pone en pie con ayuda del arma, 8 vuelve a la guardia. Sin sangre."),
    (C,"Victoria",G6,f"{ME}, celebrando en 6 pasos: {vic}."),
    (E,"Expresiones 1",G6,"RETRATO"+": 1 neutral, 2 alegre con sonrisa amplia, 3 triste, 4 enfadado, 5 sorprendido, 6 decidido."),
    (E,"Expresiones 2",G6,"RETRATO"+": 1 lágrimas contenidas, 2 ternura, 3 miedo, 4 vergüenza con mejillas rojas, 5 agotado y dolorido, 6 riendo con los ojos cerrados."),
    (E,"Parpadear y hablar",G6,"RETRATO"+", con expresión neutral: 1 ojos abiertos y boca cerrada, 2 ojos a medio cerrar, 3 ojos cerrados, 4 boca apenas abierta, 5 boca abierta en «a», 6 boca redonda en «o». Solo cambian los ojos y la boca; todo lo demás queda idéntico."),
    ]
def pr(h,t):
    n,_,_,_,bg,desc=h[:6];cat,tit,g,x=t;g=g.replace(' en ',', repartidos en ',1)
    if x.startswith('RETRATO'):return f"El mismo personaje de las imágenes adjuntas ({n}): {desc} Retrato de la cabeza y los hombros, de tres cuartos mirando a la derecha, estilo pixel art HD de RPG de fantasía, igual al retrato adjunto. {g}, todos con el mismo encuadre, tamaño y peinado{x[7:]} Fondo {bg}, sin marcos, números ni texto."
    return f"Hoja de animación (sprite sheet) para un RPG estilo HD-2D. El mismo personaje de la imagen adjunta, sin cambiar diseño, ropa, colores ni proporciones ({n}): {desc} Pixel art de 32 bits con píxeles visibles, contorno oscuro, colores vivos, cabeza algo grande, luz cálida desde arriba a la derecha. {g}, en celdas del mismo tamaño y en orden de izquierda a derecha y de arriba abajo. En todos los cuadros, el mismo tamaño y los pies a la misma altura, con la figura completa y margen alrededor, sin que se toquen entre sí. {x} Fondo {bg}, sin suelo, sombras, marcos, números ni texto."
DAT=[]
for h in H:
    n,k=h[0],h[1];g=GEN[n];a=cut(g['u']);a=azul(a) if k=='bastian' else a;b=cut(SPH[k]['u']).crop((0,0,SPH[k]['w'],SPH[k]['h']));b=b.crop(b.getbbox());r=cut(RET[n]['u'])
    def lam(L,z,f):
        w=sum(i.width for i in L)+40*(len(L)+1);hh=max(i.height for i in L)+60;c=Image.new('RGB',(w,hh),(236,238,244));x=40
        for i in L:c.paste(i,(x,hh-30-i.height),i);x+=i.width+40
        c.resize((w*z,hh*z),0).save(f,quality=95)
    w=g['w'];lam([a.crop((i*w,0,i*w+w,g['h'])) for i in range(3)]+[b],3,f'guia/ref_{k}.png');c=Image.new('RGB',r.size,(236,238,244));c.paste(r,(0,0),r);c.save(f'guia/ret_{k}.png')
    DAT.append(dict(n=n,k=k,p=[dict(c=t[0],t=t[1],g=t[2],x=pr(h,t)) for t in tiras(h)]))
MON=[]
for(n,t,f,sl,a,b,c,d,e)in P['D']:
    MON.append(dict(n=n,k='',s=t,p=[dict(c='',t='Normal',g='1 imagen',x=P['BASE'].format(f=f)+a)]+[dict(c='',t=q.split('· ')[1],g='adjunta la imagen normal',x=P['REF']+z+y+P['FIN'].format(f=f)) for(q,z),y in zip(P['P'],(b,c,d,e))]))
T=open('tools/guia.html').read().replace('/*DATOS*/',json.dumps(dict(H=DAT,M=MON),ensure_ascii=False).replace('</','<\\/'))
open('guia/index.html','w').write(T);print(len(DAT[0]['p'])*5,len(T)//1024,'KB',max(len(p['x']) for d in DAT for p in d['p']));print(DAT[2]['p'][1]['x']);print(DAT[2]['p'][19]['x'])
def maestro():
    o=["""Eres un artista experto en pixel art para videojuegos. Vas a crear las hojas de animación (sprite sheets) de un RPG de fantasía estilo HD-2D llamado «Ánima». Lee todo este texto y no generes nada todavía: responde solo «Listo». Después te pediré las hojas una por una, por ejemplo «Lía, hoja 2» o «Setamorbo, pose 3», y adjuntaré la imagen de referencia.

REGLAS PARA TODAS LAS IMÁGENES
- Genera una sola hoja por respuesta.
- Respeta la imagen adjunta: mismo diseño, ropa, colores, proporciones y arma. No inventes accesorios.
- Pixel art de 32 bits con píxeles visibles, contorno oscuro, colores vivos, cabeza algo grande, luz cálida desde arriba a la derecha.
- Los cuadros van en celdas del mismo tamaño, en orden de izquierda a derecha y de arriba abajo.
- En todos los cuadros, el mismo tamaño y los pies a la misma altura. Figura completa, con margen, sin tocar a las demás.
- 8 cuadros = 2 filas de 4. 6 cuadros = 2 filas de 3. 4 cuadros = 1 fila.
- Fondo de un solo color liso, el indicado en cada ficha. Sin suelo, sombras, marcos, números ni texto.
- Sin sangre, huesos, cráneos ni terror. No dibujes estelas ni efectos que tapen el cuerpo.
- En las hojas marcadas (bucle), el último cuadro enlaza con el primero, y el pelo y la tela se mueven con un pequeño retraso.
- En el mapa, de lado se mira a la DERECHA. En combate, los protagonistas miran a la IZQUIERDA y los monstruos a la DERECHA.

========== PROTAGONISTAS =========="""]
    for h in H:
        n,_,_,_,bg,desc,suel,arma,atk,fue,mag,inv,vic=h
        o.append(f"""
{n.upper()} · fondo {bg}
Aspecto: {desc}
Se mueve con retraso: {suel}.
En el mapa: {arma}.
Ataque normal: {atk}.
Ataque fuerte: {fue}.
Magia: {mag}.
Invocación: {inv}.
Victoria: {vic}.""")
    o.append("\n========== HOJAS DE CADA PROTAGONISTA ==========\n")
    esp={12:"De tres cuartos, mirando a la IZQUIERDA: el «Ataque normal» de su ficha.",13:"De tres cuartos, mirando a la IZQUIERDA: el «Ataque fuerte» de su ficha.",14:"De tres cuartos, mirando a la IZQUIERDA: la «Magia» de su ficha, en 6 pasos. El brillo le ilumina la cara.",15:"De tres cuartos, mirando a la IZQUIERDA: la «Invocación» de su ficha, en 6 pasos. Pose solemne y emocionante; no dibujes a la criatura.",18:"De tres cuartos, mirando a la IZQUIERDA: la «Victoria» de su ficha, en 6 pasos."}
    h=list(H[0]);h[7]='@@';b=" (bucle)";u=''
    for i,(c,t,g,x) in enumerate(tiras(h)):
        if c!=u:u=c;o.append({'Mapa':'EN EL MAPA','Combate':'\nEN COMBATE','Emoción':'\nEXPRESIONES (adjunto el retrato)'}[c])
        bu=' El último cuadro' in x;x=esp.get(i,x.split(' El último cuadro')[0]).replace('; @@','').replace('RETRATO','Retrato de cabeza y hombros, de tres cuartos mirando a la derecha, con el mismo encuadre y peinado en todos')
        assert '@@' not in x;o.append(f"Hoja {i+1}. {t}, {g.split(' en ')[0]}{b if bu else ''}. {x}")
    o.append("""
========== MONSTRUOS ==========
Una sola figura por imagen, no una hoja. Aspecto fiero, travieso y con carisma: formas redondeadas, silueta sencilla, mirada desafiante.
Pose 1, normal: de tres cuartos, mirando a la DERECHA, lista para pelear.
Pose 2, ataque: en el instante de atacar hacia la DERECHA.
Pose 3, golpeada: mirando a la DERECHA, con el cuerpo echado hacia atrás por el golpe.
Pose 4, derrotada: con humor, sin nada triste ni violento.
Pose 5, de espaldas: de tres cuartos, alejándose, sin que se le vea la cara.
Para las poses 2 a 5 adjuntaré la pose 1.""")
    for(n,t,f,s_,a,b,c,d,e)in P['D']:o.append(f"\n{n.upper()} · fondo {f}\n1. {a[0].upper()+a[1:]}\n2. {b[0].upper()+b[1:]}\n3. {c[0].upper()+c[1:]}\n4. {d[0].upper()+d[1:]}\n5. {e[0].upper()+e[1:]}")
    return '\n'.join(o)
X=maestro();open('prompt-maestro-anima.txt','w').write(X)
T=open('guia/index.html').read().replace('/*TODO*/""',json.dumps(X,ensure_ascii=False).replace('</','<\\/'));open('guia/index.html','w').write(T);print('maestro',len(X),'caracteres')
