from PIL import Image
import os
S=Image.new('RGB',(4*465,3*465))
for i,d in enumerate(['left','right','up','down']):
  for j in range(3):
    f=f'cap/cor_{d}{j}.png'
    if os.path.exists(f):S.paste(Image.open(f).convert('RGB').resize((460,460)),(i*465,j*465))
S.save('cap/cor.png')
