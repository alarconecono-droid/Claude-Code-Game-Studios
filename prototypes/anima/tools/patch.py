import sys
src,dst,test=sys.argv[1],sys.argv[2],len(sys.argv)>3
s=open(src).read()
def r(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a[:80]); s=s.replace(a,b)
r("<title>Ánima: Ecos del Vínculo</title>","""<title>Ánima: Ecos del Vínculo</title>
<meta name="claude:search" content="Ánima: Ecos del Vínculo es un juego de rol HD-2D en español para el teléfono. Ayla recorre Velaria con sus amigos y sus ánimas para frenar la Niebla Gris, que borra los recuerdos. Tiene combates por turnos con escudos y debilidades, espíritus para vincular, encargos, equipo y una torre de desafíos.">""")
# --- partida: nunca se pierde sin avisar
r("""uid:S.uid,p:[P.tx,P.ty,P.dir],level:CUR}))}catch(e){}}""","""uid:S.uid,p:[P.tx,P.ty,P.dir],level:CUR}));GFALLO=0}catch(e){if(!GFALLO){GFALLO=1;banner('No se pudo guardar. Copia tu código en Ajustes',2400,'toast')}}}
/* copia de la partida anterior: se hace antes de reemplazarla */
const BKEY='anima_partida_v3_previa';let GFALLO=0;
function respalda(){try{const t=localStorage.getItem(SKEY);if(!t)return true;localStorage.setItem(BKEY,t);return true}catch(e){return false}}
function hayPrevia(){try{return!!localStorage.getItem(BKEY)}catch(e){return false}}
function traePrevia(){try{const a=localStorage.getItem(SKEY),b=localStorage.getItem(BKEY);if(!b)return false;localStorage.setItem(SKEY,b);if(a)localStorage.setItem(BKEY,a);else localStorage.removeItem(BKEY);return true}catch(e){return false}}
async function nuevaPartida(){if(hasSave()){if(await ask('Ya tienes una partida guardada. ¿Empezar otra desde el principio?',[['Volver','Tu partida se queda como está.'],['Empezar de nuevo','La partida actual queda guardada aparte. Puedes recuperarla desde la portada.']])!==1)return;if(!respalda()&&await ask('No se pudo hacer la copia de tu partida. Si empiezas de nuevo, se perderá.',[['Volver','No cambia nada.'],['Empezar de todos modos','La partida actual se pierde.']])!==1)return}newGame();enterMap(true)}
/* al salir o cambiar de aplicación se guarda, solo si el grupo está quieto en el mapa */
const guardaAlSalir=()=>{if(S.mode==='map'&&S.party&&!B.on&&!S.busy&&!S.talking)save()};
document.addEventListener('visibilitychange',()=>{if(document.hidden)guardaAlSalir()});addEventListener('pagehide',guardaAlSalir);""")
r("""$('#bStart').onclick=()=>{Snd.init();Snd.sel();newGame();enterMap(true)};""","""$('#bStart').onclick=()=>{Snd.init();Snd.sel();nuevaPartida()};const bp=$('#bPrev');if(bp)bp.onclick=async()=>{Snd.init();Snd.sel();if(hasSave()&&await ask('¿Volver a la partida anterior?',[['No, seguir con esta',''],['Sí, recuperarla','La de ahora queda guardada aparte.']])!==1)return;if(traePrevia()&&load())enterMap(false);else{traePrevia();showTitle();banner('No se pudo abrir esa partida',2000,'toast')}};""")
r("""if(load())enterMap(false);else{newGame();enterMap(true)}}}""","""if(load())enterMap(false);else{bc.disabled=true;S.party=null;await ask('No se pudo abrir tu partida. No la borramos: sigue guardada en este navegador.',[['Entendido','Recarga la página para intentarlo otra vez.']]);bc.disabled=false}}}""")
r("if(bc)bc.onclick=()=>{","if(bc)bc.onclick=async()=>{")
r("""<button class="lk" id="bCod">Recuperar con un código</button></div>""","""<button class="lk" id="bCod">Recuperar con un código</button>${hayPrevia()?'<button class="lk" id="bPrev">Volver a la partida anterior</button>':''}</div>""")
r("$('#bAgain').onclick=()=>{Snd.sel();newGame();enterMap(true)}","$('#bAgain').onclick=()=>{Snd.sel();nuevaPartida()}")
r("!Array.isArray(d.p))return false;localStorage.setItem(SKEY,t)","!Array.isArray(d.p))return false;respalda();localStorage.setItem(SKEY,t)")
r("ok=!!d&&d.level===CUR","ok=!GFALLO&&!!d&&d.level===CUR")
# --- ajustes
r("Object.assign({toq:1,vel:1,tq:0,comp:1,flu:0},","Object.assign({toq:1,vel:1,tq:0,comp:1,flu:0,snd:1,cal:matchMedia('(prefers-reduced-motion: reduce)').matches?1:0},")
r("localStorage.setItem(PKEY,JSON.stringify(PREF))}catch(e){}};","localStorage.setItem(PKEY,JSON.stringify(PREF))}catch(e){}};\nif(!PREF.snd){Snd.on=false;$('#bSnd').classList.add('off')}")
r("if(Snd.on)Snd.init()};","if(Snd.on)Snd.init();PREF.snd=Snd.on?1:0;guardaPref()};")
r("${sw('vel','Combate rápido'","${sw('cal','Menos sacudidas','La pantalla casi no tiembla con los golpes.')}${sw('vel','Combate rápido'")
r("c.translate(B.shake?rand(-B.shake,B.shake):0,B.shake?rand(-B.shake,B.shake):0);","{const q=B.shake*(PREF.cal?.15:1);c.translate(q?rand(-q,q):0,q?rand(-q,q):0)}")
r("nuevo('aurora','Náyade',44,12,","nuevo('aurora','Náyade',17,71,")
# --- pantalla
r("""#cmd button img{image-rendering:auto!important}</style>""","""#cmd button img{image-rendering:auto!important}
#ask{z-index:31}#title{justify-content:safe flex-end;overflow-y:auto}#title .lk{min-height:44px}
.mh b,.hn small,.hn em,#flecha span,.dex div,.slot em,#cmd button small,.sbtn span,.row .t span,.mc .st,#title small,#vic small{font-size:14px}.bar span{font-size:13px}.mh b{width:54px}
#cmd button small{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#cmd button>*{min-width:0}@media (max-width:350px){#cmd button small{font-size:13px}}
#title h2{color:#ffe3a0;text-shadow:0 0 3px #1a0f08,0 1px 8px rgba(10,6,20,.95),0 0 18px rgba(10,6,20,.9)}#title p{color:#f6eed8;text-shadow:0 0 3px #0b0812,0 1px 8px rgba(10,6,20,.95)}#title small{color:rgba(244,236,214,.8)}
#gira{display:none;position:fixed;inset:0;z-index:60;background:#0b0f1e;color:#f4ecd6;place-content:center;text-align:center;font-size:18px;padding:20px}#gira b{display:block;font:700 24px 'Cinzel',serif;color:#e9cb7e;margin-bottom:6px}
@media (orientation:landscape) and (max-height:480px) and (min-width:560px) and (pointer:coarse){#gira{display:grid}}</style>""")
r("""<div id="load">Tejiendo""","""<div id="gira"><div><b>Gira el teléfono</b>Ánima se juega en vertical.</div></div>
  <div id="load">Tejiendo""")
if test: r("window.__anima={get meta()","window.__cargar=()=>load();window.__anima={get meta()")
open(dst,'w').write(s)
