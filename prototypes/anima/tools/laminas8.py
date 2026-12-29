# junta las medidas de recorta8 en mod/z_laminas.js
import json,glob
D={}
for f in glob.glob('falta/z*.json'):
    try:D.update(json.load(open(f)))
    except Exception:pass
N={1:('igniscama','dracoigneo'),2:('estrigoja','estrigavento'),3:('limodraco','pantanodonte'),4:('voltacarcin','escaravoltio'),5:('heraldo','reinaesc'),6:('espinocelote','quimeraesp'),7:('espectraluz','serafin'),8:('sombraja','reysombraja'),9:('quimeraton','juggernaut'),10:('coralombre','corotitan'),11:('volcanito','volcadonte'),12:('cefaloviento','nimbocefalo'),13:('hongoespina','hongarca'),14:('ferrogolem','ferrotitan'),15:('lumisapo','lumiloto'),16:('pirogrillo','mantisgrillo'),17:('cristalino','colosoam'),18:('brumaesp','segador'),19:('raizagon','granraiz'),20:('astrocorzo','ciervocel')}
S='voltejon setafauces engranarana frondraco ambarion erizarza cenagon armaerr leoquimera coraldraco pirolobo aerovibora rocagrillo luzgato hielodon ignibri topadrilo murciescar medusastral polirrayo'.split()
o={}
for i in range(1,41):
    for j,k in enumerate(N[i] if i<=20 else [S[i-21]]):
        z=f'z{i:02d}'+('b' if j else '');d=D[z];o[k]=dict(w=d['w'],h=d['h'],u=f'img/mon_{z}.webp',rz=f'img/mon_{z}_p.webp',rh=d['rh'],r=d['r'])
open('mod/z_laminas.js','w').write('/* medidas de las láminas de tools/recorta8.py; las escribe tools/laminas8.py */\nconst LAMZ='+json.dumps(o,separators=(',',':'))+';\n');print(len(o))
