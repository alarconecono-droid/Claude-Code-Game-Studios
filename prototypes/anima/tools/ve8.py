import sys,glob
from PIL import Image,ImageDraw
F=[f'z{i:02d}{s}' for i in range(int(sys.argv[1]),int(sys.argv[2])+1) for s in(['','b'] if i<=20 else [''])]
S=Image.new('RGB',(1900,len(F)*190),'#7a9a6a');y=0;d=ImageDraw.Draw(S)
for k in F:
    i=Image.open(f'juego/img/mon_{k}.webp').convert('RGBA');p=Image.open(f'juego/img/mon_{k}_p.webp').convert('RGBA');S.paste(i,(50,y+185-i.height),i);S.paste(p,(400,y+185-p.height),p);d.text((3,y+5),k);y+=190
S.save('cap/z8.png')
