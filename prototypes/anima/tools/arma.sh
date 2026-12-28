python3 -I tools/jefes.py t_pub/index.html t_dif/index.html && python3 -I -c "
s=open('t_dif/index.html').read();a='const _ra=[18,18]';assert s.count(a)==1
open('t_dif/index.html','w').write(s.replace(a,'window.__T={PREFs:()=>PREF};'+a))"
