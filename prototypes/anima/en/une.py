import json,re,collections
es=json.load(open('es.json')); print(type(es),len(es), es[2874+1] if isinstance(es,list) else list(es)[:2])
en={}
for i in range(1,8):
  for l in open(f'e{i}.txt',encoding='utf8'):
    l=l.rstrip('\n')
    if not l.strip(): continue
    k,v=l.split('|',1); k=int(k); assert k not in en,k; en[k]=v
H='\u0001'
pre=re.compile(r'^(\[\w+\])?(> |[A-ZÁÉÍÓÚ][\wáéíóúñ ]{1,18}: )')
bad=0; D={}; falt=[]; conf=[]
for i,s in enumerate(es):
  s=s if isinstance(s,str) else s.get('t') or s[0]
  if i not in en: falt.append((i,s)); continue
  t=en[i].replace('{}',H)
  if i>=2874:
    s2=re.sub(r'@(sad|happy|mad|wow)$','',s); 
    if re.match(r'^(\[\w+\])?> ',s2) or re.match(r'^[A-ZÁÉÍÓÚ][\wáéíóúñ ]{1,18}: ',s2): s2=pre.sub('',s2)
    s=s2
  if s.count(H)!=t.count(H): print('huecos',i,s,'=>',t); bad+=1
  if s.count('*')!=t.count('*'): print('aster',i,s,'=>',t); bad+=1
  if s.count('|')!=t.count('|'): print('barra',i,s); bad+=1
  if s in D and D[s]!=t: conf.append((i,s,D[s],t))
  D[s]=t
print('faltan',[ (i,s) for i,s in falt]); print('conflictos',conf); print(len(D),'malos',bad)
json.dump(D,open('dic.json','w'),ensure_ascii=False,indent=0)
n=0
for l in open('e0.txt',encoding='utf8'):
  l=l.rstrip('\n')
  if '=>' not in l: continue
  a,b=l.split('=>',1); a=a.replace('{}',H);b=b.replace('{}',H); assert a.count(H)==b.count(H),l
  D[a]=b;n+=1
for a,b in list(D.items()):
  if '|' in a:
    for x,y in zip(a.split('|'),b.split('|')):
      if x.strip(): D.setdefault(x,y)
# un texto inglés que también es clave española con otro sentido
print('choques',[(v,D[v]) for v in set(D.values()) if v in D and D[v]!=v])
open('../juego/en.js','w').write('window.ANIMA_EN='+json.dumps(D,ensure_ascii=False,separators=(',',':'))+';')
import os;print(len(D),'claves',os.path.getsize('../juego/en.js')//1024,'KB')
