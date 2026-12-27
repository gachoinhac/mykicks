"""Puts the reference beside the renders of one head: python tools/heads/compare.py dad"""
import sys,os
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,HERE)
from people import people
from players import players
people.update(players)
out=os.path.join(HERE,'..','..','output');rows=[]
for n in sys.argv[1:]:
    sheet,cx,cy=people[n]['sheet'];r=Image.open(os.path.join(out,'nhan-vat-moi',sheet)).convert('RGB').transform((750,750),Image.AFFINE,(1/6,0,cx-62.5,0,1/6,cy-62.5),Image.BICUBIC)
    s=Image.new('RGB',(3000,750),(254,244,224));s.paste(r,(0,0))
    for k in range(3):
        i=Image.open(os.path.join(out,'nan',f'{n}_{k}.png')).convert('RGBA').resize((750,750),3)
        s.paste(i,(750*(k+1),0),i)
    rows.append(s)
c=Image.new('RGB',(3000,750*len(rows)))
for i,s in enumerate(rows): c.paste(s,(0,750*i))
c.resize((1800,450*len(rows)),3).save(os.path.join(out,'nan','so.jpg'),quality=93)
