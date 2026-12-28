import sys
src,dst=sys.argv[1:3];s=open(src).read()
def r(a,b):
    global s;assert s.count(a)==1,(s.count(a),a[:70]);s=s.replace(a,b)
r("const KD_={vida:2.8,","""/* Fuerza de los golpes de cada jefe de la historia. 1 = la dificultad de antes, que es también la de «Jefes tranquilos». La Torre de ecos no la usa: ya sube por piso */
const FJ={guardian:1.5,mago:1.6,umbra:1.7,ecoLia:1.8,gelaton:1.7,automata:1.7,prisma:1.5,ecoBas:1.75,cazador:2.1,nadie:1.8};
const KD_={vida:2.8,""")
r("st=curva(d,lv,S.party.length,all.length);","st=curva(d,lv,S.party.length,all.length,B.opt.trainer||PREF.jef?1:FJ[f.sp]);")
r("function curva(d,lv,n,m){","function curva(d,lv,n,m,k=1){")
r("atk:Math.round(at(KD_.pj,1)),mag:Math.round(at(KD_.pj,1))","atk:Math.round(at(KD_.pj*k,1)),mag:Math.round(at(KD_.pj*k,1))")
r("flu:0,snd:1,","flu:0,jef:0,snd:1,")
r("${sw('comp','Compañeros en el mapa'","${sw('jef','Jefes tranquilos','Los jefes de la historia golpean más suave. Puedes cambiarlo cuando quieras.')}${sw('comp','Compañeros en el mapa'")
r("['Ir a un lugar seguro','Se curan y pueden entrenar o comprar antes de volver.']]);","['Ir a un lugar seguro','Se curan y pueden entrenar o comprar antes de volver.'],...(opt.boss&&!opt.trainer&&!PREF.jef?[['Intentarlo con jefes tranquilos','Golpean más suave. Se cambia en Menú › Ajustes.']]:[])]);if(q===2){PREF.jef=1;guardaPref()}")
open(dst,'w').write(s)
