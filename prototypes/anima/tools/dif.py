s=open('t_pub/index.html').read()
def r(a,b):
    global s;assert s.count(a)==1,a[:50];s=s.replace(a,b)
r("atk:Math.round(at(KD_.pj,1)),mag:Math.round(at(KD_.pj,1)),def","atk:Math.round(at(KD_.pj*(window.__D||1),1)),mag:Math.round(at(KD_.pj*(window.__D||1),1)),def")
r("const _ra=[18,18]","window.__T={get KD(){return KD_},PREFs:()=>PREF};const _ra=[18,18]")
open('t_dif/index.html','w').write(s)
