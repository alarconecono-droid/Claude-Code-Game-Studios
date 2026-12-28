import re,subprocess
s=open('juego/prueba.html').read();b=max(re.findall(r'<script[^>]*>([\s\S]*?)</script>',s),key=len);open('sin.js','w').write(b);print(subprocess.run(['node','--check','sin.js'],capture_output=True,text=True).stderr[:400] or 'sintaxis OK')
