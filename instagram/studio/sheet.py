import sys,glob
from PIL import Image
d,out=sys.argv[1],sys.argv[2];n=len(glob.glob(d+'/*.jpg'));k=15
idx=[int(i*(n-1)/(k-1)) for i in range(k)]
ims=[Image.open('%s/%05d.jpg'%(d,i)).resize((216,384)) for i in idx]
o=Image.new('RGB',(216*5,384*3));[o.paste(im,((i%5)*216,(i//5)*384)) for i,im in enumerate(ims)];o.save(out);print(idx)
