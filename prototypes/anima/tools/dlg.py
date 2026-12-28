# vuelca los dialogos ['Quien','texto'] con la linea del juego y la funcion en la que estan
import re
L=open('juego/prueba.html').read().split('\n');o=[]
for i,l in enumerate(L,1):
    if len(l)>200000: continue
    q=[];
    for m in re.finditer(r"\['([^'\]]{0,16})','((?:[^'\\]|\\.){6,})'",l):
        if m[1]=='' or m[1][:1].isupper(): q.append(m[1]+': '+m[2])
    if len(q)>=1:
        f=re.findall(r'(?:async )?function (\w+)|name:\'(\w+)|^ ?(\w+)[:=]',l);o.append(f'## {i} '+'/'.join([''.join(x) for x in f][:4])+'\n'+'\n'.join(q))
open('dlg.txt','w').write('\n'.join(o));print(len(o),sum(len(x) for x in o))
