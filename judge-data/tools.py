import numpy as np
from PIL import Image, ImageDraw, ImageFont
F='/home/claude/nti/PatrickHand.ttf'
def recolour(path,out):
    im=np.asarray(Image.open(path).convert('RGB')).astype(float)
    r,g,b=im[...,0],im[...,1],im[...,2]
    m=(b-g>40)&(r-g>15)
    lum=im.mean(axis=2)
    tgt=np.array([0x5b,0x2a,0x86],float)
    ref=np.median(lum[m]) if m.any() else 1
    scale=(lum/ref)[...,None]
    new=np.clip(tgt*scale,0,255)
    im[m]=new[m]
    Image.fromarray(im.astype('uint8')).save(out); return int(m.sum())
def text(img,xy,s,size,angle=0,fill=(29,39,64),anchor='mm'):
    f=ImageFont.truetype(F,size)
    w=int(size*len(s)*0.7)+40; h=int(size*1.6)
    layer=Image.new('RGBA',(w,h),(0,0,0,0)); d=ImageDraw.Draw(layer)
    d.text((w//2,h//2),s,font=f,fill=fill+(255,),anchor='mm')
    layer=layer.rotate(angle,expand=True,resample=Image.BICUBIC)
    x,y=xy; img.alpha_composite(layer,(int(x-layer.width/2),int(y-layer.height/2)))
