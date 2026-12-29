import sys,glob
from PIL import Image
F=sorted(glob.glob(f'cap/lug*_{sys.argv[1]}.png'));S=Image.new('RGB',(4*480,2*700))
for i,f in enumerate(F[:8]): S.paste(Image.open(f).convert('RGB').crop((0,150,780,1288)).resize((480,700)),(i%4*480,i//4*700))
S.save('cap/lugares.png')
