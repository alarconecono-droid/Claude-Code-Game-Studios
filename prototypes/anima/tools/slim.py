import re,sys
t=open(sys.argv[1]).read()
tot=0;kinds={};seen={};dup=0
def r(m):
    global tot,dup
    s=m.group(0);tot+=len(s);k=m.group(1);kinds.setdefault(k,[0,0]);kinds[k][0]+=1;kinds[k][1]+=len(s)
    if s in seen: dup+=len(s)
    seen[s]=1
    return f'data:{k};<{len(s)}>'
o=re.sub(r'data:([a-z0-9/+.-]+);base64,[A-Za-z0-9+/=]+',r,t)
open(sys.argv[2],'w').write(o)
print(tot,kinds,'dup',dup,'slim',len(o),'lines',o.count('\n'))
big=[(len(l),i+1,l[:120]) for i,l in enumerate(o.split('\n')) if len(l)>6000]
for b in sorted(big,reverse=True)[:40]:print(b)
