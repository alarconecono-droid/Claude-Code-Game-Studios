s=open('tools/jefes.py').read()
i=s.index('r("st=curva(');j=s.index('r("flu:0,snd')
s=s[:i]+'''r("st=curva(d,lv,S.party.length,all.length);","st=curva(d,lv,S.party.length,all.length,B.opt.trainer||PREF.jef?1:FJ[f.sp]);")
r("function curva(d,lv,n,m){","function curva(d,lv,n,m,k=1){")
r("atk:Math.round(at(KD_.pj,1)),mag:Math.round(at(KD_.pj,1))","atk:Math.round(at(KD_.pj*k,1)),mag:Math.round(at(KD_.pj*k,1))")
'''+s[j:]
open('tools/jefes.py','w').write(s)
