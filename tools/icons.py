"""Пиксельные иконки сайта. Нарисованы с нуля на сетке 32×32, без сглаживания.
Запуск: python3 tools/icons.py  (нужен Pillow)"""
import math, os
from PIL import Image, ImageDraw
OUT=os.path.join(os.path.dirname(__file__),'..','img','icons')
P=dict(K='#000000',W='#FFFFFF',L='#C0C0C0',D='#808080',S='#404040',N='#000080',B='#1034E8',C='#00E8F0',T='#008080',Y='#FFE84A',O='#9A8A10',R='#E8202A',M='#800010',G='#0A8A2A',I='#38E04A',P='#FF6EB4',V='#8A1FB0',H='#8B4A1E',A='#FF9A1E',F='#FFD0A0',E='#FFF7C8',Q='#F7B8D8',J='#5DB4F2')
class I:
    def __init__(s,n,w=32,h=32): s.n=n;s.im=Image.new('RGBA',(w,h),(0,0,0,0));s.d=ImageDraw.Draw(s.im);s.w=w;s.h=h
    def c(s,k): return None if k is None else (P[k] if k in P else k)
    def rect(s,a,b,x,y,f=None,o=None): s.d.rectangle([a,b,x,y],fill=s.c(f),outline=s.c(o));return s
    def ell(s,a,b,x,y,f=None,o=None): s.d.ellipse([a,b,x,y],fill=s.c(f),outline=s.c(o));return s
    def poly(s,p,f=None,o=None):
        s.d.polygon(p,fill=s.c(f));
        if o: s.d.line(list(p)+[p[0]],fill=s.c(o))
        return s
    def line(s,p,f='K',w=1): s.d.line(p,fill=s.c(f),width=w);return s
    def px(s,ps,f='K'):
        for x,y in ps: s.im.putpixel((x,y),tuple(int(s.c(f)[i:i+2],16) for i in(1,3,5))+(255,))
        return s
    def arc(s,a,b,x,y,st,en,f='K',w=1): s.d.arc([a,b,x,y],st,en,fill=s.c(f),width=w);return s
    def dith(s,src,dst,ph=0,box=None):
        """шахматный растр: каждый второй пиксель цвета src становится dst"""
        a=tuple(int(s.c(src)[i:i+2],16) for i in(1,3,5))+(255,);b=tuple(int(s.c(dst)[i:i+2],16) for i in(1,3,5))+(255,)
        x0,y0,x1,y1=box or (0,0,s.w-1,s.h-1)
        for y in range(y0,y1+1):
            for x in range(x0,x1+1):
                if (x+y+ph)%2==0 and s.im.getpixel((x,y))==a: s.im.putpixel((x,y),b)
        return s
    def outline(s,f='K'):
        a=s.im.copy();c=tuple(int(s.c(f)[i:i+2],16) for i in(1,3,5))+(255,)
        for y in range(s.h):
            for x in range(s.w):
                if a.getpixel((x,y))[3]==0 and any(0<=x+i<s.w and 0<=y+j<s.h and a.getpixel((x+i,y+j))[3] for i,j in((1,0),(-1,0),(0,1),(0,-1))): s.im.putpixel((x,y),c)
        return s
    def save(s,k=4): s.im.resize((s.w*k,s.h*k),Image.NEAREST).save(os.path.join(OUT,s.n+'.png'),optimize=True)
def page(n,x0=6,y0=3,x1=25,y1=29):
    i=I(n).rect(x0+1,y0+1,x1+1,y1+1,'D').rect(x0,y0,x1,y1,'W','K')
    for x in range(x0+2,x1,3): i.line([(x,y0-2),(x,y0+1)],'S')
    return i
def lines(i,ys,x0=9,x1=22,f='D'):
    for y in ys: i.line([(x0,y),(x1,y)],f)
    return i
# компьютер
i=I('computer');i.rect(5,2,26,20,'L','K').line([(6,3),(25,3)],'W').line([(6,3),(6,19)],'W').line([(25,4),(25,19)],'D').rect(8,5,23,17,'B','K').rect(10,7,17,11,'W','C').rect(14,10,21,14,'W','N').line([(14,11),(21,11)],'C')
i.rect(3,21,28,28,'L','K').line([(4,22),(27,22)],'W').line([(4,27),(27,27)],'D').rect(18,24,25,25,'S').rect(6,24,7,25,'I').save()
# папка
i=I('folder');i.poly([(3,8),(5,6),(12,6),(14,8),(27,8),(27,26),(3,26)],'Y','K').dith('Y','E').poly([(3,26),(6,13),(30,13),(27,26)],'Y','K').dith('Y','W',1,(4,14,29,25)).line([(7,14),(28,14)],'W').line([(28,27),(31,14)],'D').save()
# корзина с бумагами
i=I('bin');i.poly([(8,11),(26,11),(23,30),(11,30)],'L','K').dith('L','W',0,(12,12,18,29)).line([(22,13),(20,28)],'D').line([(24,13),(22,28)],'D')
for a,b,c,d in((6,5,14,12),(12,2,20,11),(18,4,27,12)): i.ell(a,b,c,d,'W','D')
i.line([(9,8),(12,10)],'D').line([(15,5),(17,8)],'D').line([(21,8),(24,7)],'D').line([(7,11),(27,11)],'K').poly([(17,15),(20,20),(14,20)],'G').rect(13,21,15,23,'G').rect(19,21,21,23,'G').line([(15,24),(19,24)],'G').save()
# блокнот, блокнот с ручкой, документ с печатью
lines(page('notepad'),range(8,28,3)).save()
i=lines(page('notepen',4,3,22,29),range(8,28,3),7,20);i.poly([(13,24),(16,18),(20,21)],'Y','K').poly([(16,18),(26,6),(30,9),(20,21)],'B','K').line([(18,17),(27,7)],'C').px([(14,23)],'K').save()
i=lines(page('cert'),(8,11,14),9,18);i.line([(20,8),(22,8)],'D').line([(18,24),(16,29)],'A',2).line([(21,24),(23,29)],'A',2).ell(14,16,24,25,'Y','K').ell(17,18,21,22,'A','O').save()
# знаки
i=I('warn');i.poly([(16,2),(30,28),(2,28)],'Y','K').dith('Y','A',0,(15,14,29,27)).rect(14,10,17,19,'K').rect(14,22,17,25,'K').line([(3,29),(31,29)],'D').save()
i=I('err');i.ell(3,3,29,29,'D').ell(2,2,28,28,'R','M').line([(9,9),(21,21)],'W',3).line([(21,9),(9,21)],'W',3).arc(4,4,26,26,190,260,'Q').save()
def bubble(n):
    return I(n).ell(3,3,30,26,'D').poly([(15,22),(24,22),(24,31)],'D').ell(2,2,28,24,'W','K').poly([(14,22),(22,22),(22,29)],'W').line([(14,24),(22,30)],'K').line([(22,30),(22,23)],'K')
bubble('info').rect(14,6,16,8,'B').rect(13,11,16,12,'B').rect(14,11,16,18,'B').rect(12,19,18,20,'B').save()
bubble('ask').arc(10,5,20,14,180,60,'B',3).rect(14,13,16,16,'B').rect(14,18,16,20,'B').save()
# палитра
i=I('palette');i.ell(2,4,29,29,'E','K').dith('E','Y').ell(17,16,23,22,(0,0,0,0) and None,'K').ell(18,17,22,21,'D')
for a,b,c in((8,8,'P'),(16,6,'B'),(5,15,'G'),(9,22,'R'),(22,10,'A')): i.ell(a,b,a+5,b+4,c,'K')
i.line([(30,3),(20,20)],'H',2).line([(20,18),(18,22)],'K',2).save()
# диск с нотой
i=I('cd');i.ell(4,6,30,31,'L','K').dith('L','W');i.d.pieslice([5,7,29,30],20,50,fill=P['C']);i.d.pieslice([5,7,29,30],50,75,fill=P['Y']);i.d.pieslice([5,7,29,30],200,230,fill=P['P']);i.d.pieslice([5,7,29,30],230,255,fill=P['I'])
i.ell(13,14,21,23,'L','K').ell(15,16,19,21,'T','K').rect(9,2,10,15,'K').rect(9,1,17,4,'K').rect(16,2,17,12,'K').ell(5,13,10,17,'K').ell(12,10,17,14,'K').save()
# розовый фотоаппарат
i=I('camera');i.rect(2,8,29,26,'P','K').line([(3,9),(28,9)],'Q').rect(5,5,11,8,'Q','K').rect(5,12,20,23,'W','K').rect(6,13,19,22,'J').ell(14,14,17,17,'Y').poly([(6,22),(11,17),(15,22)],'G').ell(23,12,27,16,'L','K').ell(22,18,28,24,'W','K').rect(24,20,26,22,'D').rect(22,6,26,8,'L','K').save()
# дерево
i=I('tree');i.poly([(14,31),(15,18),(18,18),(19,31)],'H','K').line([(15,24),(10,18)],'H',2).line([(18,24),(23,18)],'H',2)
for a,b,c,d in((3,6,15,17),(9,1,23,12),(17,6,29,17),(9,8,23,18)): i.ell(a,b,c,d,'G')
i.dith('G','I',0,(3,1,22,12)).outline().save()
# письмо
i=I('mail');i.rect(3,9,30,27,'D').rect(2,8,29,26,'E','K').line([(3,9),(16,19)],'K').line([(16,19),(28,9)],'K').line([(3,25),(12,16)],'O').line([(28,25),(19,16)],'O').ell(20,3,30,13,'R','K').rect(25,5,26,11,'W').px([(24,6)],'W').save()
# гиря
i=I('kettle');i.ell(8,2,24,18,None,'K').ell(9,3,23,17,'S').ell(12,6,20,16,'W');i.im=i.im.copy();i.d=ImageDraw.Draw(i.im)
for y in range(32):
    for x in range(32):
        if i.im.getpixel((x,y))[:3]==(255,255,255): i.im.putpixel((x,y),(0,0,0,0))
i.ell(4,10,28,30,'S','K').ell(7,13,15,20,'D').rect(11,29,21,30,'K').ell(11,15,21,25,'R','Y').line([(15,18),(15,22)],'W').line([(17,18),(17,22)],'W').line([(15,20),(17,20)],'W').save()
# глобус, сеть
i=I('globe');i.ell(3,3,28,28,'B','K').poly([(8,8),(15,6),(17,11),(12,17),(8,14)],'I').poly([(18,14),(25,12),(26,18),(20,25),(17,20)],'I').poly([(10,20),(14,21),(13,26),(10,24)],'I').dith('I','G').arc(5,5,24,24,180,270,'C',2).save()
i=I('net')
for a,b in((3,3),(17,14)): i.rect(a,b,a+12,b+9,'L','K').rect(a+2,b+2,a+10,b+7,'C','N').rect(a+3,b+10,a+9,b+11,'D')
i.line([(9,15),(9,24),(17,24)],'Y',2).line([(16,8),(24,8),(24,13)],'Y',2).save()
# телефон, калькулятор
i=I('phone');i.poly([(6,14),(26,14),(29,28),(3,28)],'R','K').ell(10,15,22,26,'W','K').ell(14,18,18,22,'R','K').poly([(2,6),(8,3),(24,3),(30,6),(30,12),(23,12),(22,8),(10,8),(9,12),(2,12)],'R','K').line([(9,4),(23,4)],'Q')
i.px([(12,18),(16,16),(20,18),(12,22),(20,22),(16,24)],'K').save()
i=I('calc');i.rect(6,3,27,30,'D').rect(5,2,26,29,'L','K').line([(6,3),(25,3)],'W').rect(8,5,23,10,'I','K').dith('I','G')
for r in range(4):
    for c in range(4): i.rect(8+c*4,13+r*4,10+c*4,15+r*4,'R' if c==3 else 'W','S')
i.save()
# пиво
i=I('beer');i.rect(21,12,29,24,None,'K').rect(22,13,28,23,None,'Y').rect(23,14,27,22,None,'K').rect(5,9,22,30,'A','K').rect(7,12,9,27,'Y').rect(12,12,14,27,'Y').rect(17,12,19,27,'Y').line([(6,29),(21,29)],'H')
for a,b,c,d in((3,5,10,11),(8,2,16,10),(14,4,24,11)): i.ell(a,b,c,d,'W')
i.rect(5,8,22,11,'W').outline().save()
# щит антивируса, огненная стена
i=I('shield');i.poly([(16,2),(28,6),(27,18),(16,30),(5,18),(4,6)],'B','K').poly([(16,4),(16,28),(6,17),(6,8)],'J').rect(14,8,18,22,'W').rect(9,13,23,17,'W').save()
i=I('fw');i.rect(3,14,28,30,'R','K')
for r in range(4):
    i.line([(3,14+r*4),(28,14+r*4)],'Q')
    for x in range(6+(r%2)*4,28,8): i.line([(x,14+r*4),(x,17+r*4)],'Q')
i.rect(3,14,28,30,None,'K').poly([(8,14),(6,8),(10,10),(12,2),(17,8),(20,4),(24,14)],'A','K').poly([(12,14),(12,10),(15,7),(18,11),(19,14)],'Y').save()
# поиск, чемодан, градусник
i=lines(page('find',4,3,20,28),range(8,26,3),7,17);i.ell(12,8,26,22,'J','K').ell(13,9,25,21,None,'L').arc(15,11,22,18,180,270,'W',2).line([(24,20),(30,27)],'K',4).line([(25,21),(29,26)],'A',2).save()
i=I('case');i.rect(3,10,28,28,'H','K').rect(11,5,20,10,None,'K').rect(12,6,19,10,None,'D').line([(4,11),(27,11)],'A').rect(7,10,9,28,'M').rect(22,10,24,28,'M').rect(12,14,19,21,'G').rect(14,14,16,21,'W').rect(17,14,19,21,'R').rect(12,14,19,21,None,'K').save()
i=I('therm');i.line([(8,24),(25,7)],'K',7).line([(8,24),(25,7)],'W',5).line([(9,23),(20,12)],'R',2).ell(3,20,13,30,'R','K').ell(5,22,8,25,'Q').px([(17,18),(20,15),(23,12),(26,9)],'D').save()
# питание, геймпад, остров
i=I('exit');i.rect(3,4,29,29,'D').rect(2,3,28,28,'R','K').line([(3,4),(27,4)],'Q').arc(8,8,22,22,310,230,'W',3).rect(14,6,16,15,'W').save()
i=I('pad');i.poly([(7,10),(25,10),(30,24),(26,27),(21,21),(11,21),(6,27),(2,24)],'L','K').line([(8,11),(24,11)],'W').rect(7,13,8,18,'K').rect(5,15,10,16,'K').ell(20,12,22,14,'R','K').ell(24,14,26,16,'I','K').ell(20,16,22,18,'B','K').rect(14,14,17,15,'S').save()
i=I('palm');i.rect(1,24,31,31,'J').line([(1,26),(31,26)],'W').ell(6,20,27,30,'Y','O').line([(16,24),(17,16),(20,10)],'H',3)
for a in((20,10,8,6),(20,10,10,13),(20,10,29,5),(20,10,30,14),(20,10,20,2)): i.line([a[:2],a[2:]],'G',3)
i.ell(18,10,21,13,'H').outline().save()
# звук
for n,on in(('sound',1),('mute',0)):
    i=I(n);i.rect(3,12,9,20,'L','K').poly([(9,12),(17,4),(17,28),(9,20)],'L','K').line([(10,13),(16,7)],'W')
    if on: i.arc(15,10,23,22,300,60,'N',2).arc(15,5,29,27,300,60,'N',2)
    else: i.line([(20,11),(29,21)],'R',3).line([(29,11),(20,21)],'R',3)
    i.save()
# кино
i=I('film');i.rect(3,12,28,28,'S','K').poly([(3,11),(26,3),(28,7),(4,14)],'W','K')
for x in(7,13,19): i.poly([(x,10-(x-3)//3),(x+3,9-(x-3)//3),(x+4,12-(x-3)//3),(x+1,13-(x-3)//3)],'K')
i.poly([(12,16),(21,20),(12,25)],'Y','K').save()
# флаг для кнопки «Пуск»
i=I('flag')
for x in range(4,29):
    o=round(2.2*math.sin((x-4)/4.0));k='G' if x<12 else('W' if x<20 else 'R');i.line([(x,8+o),(x,22+o)],k)
i.outline().line([(3,5),(3,30)],'H',2).save()
# тамагочи
for n,a,b in(('tama','B','J'),('tama2','R','P')):
    i=I(n);i.ell(4,2,28,31,b,'K').arc(6,4,26,28,180,250,'W',2).ell(12,1,20,5,a,'K').rect(9,10,23,20,'E','K').dith('E','I',0,(10,11,22,19)).px([(13,14),(19,14)],'K').line([(14,17),(18,17)],'K')
    for x in(11,16,21): i.ell(x-1,23,x+1,25,a,'K')
    i.save()
# люди, карты, колобок, вилка, рубль, нота, звезда, сердце
i=I('people');i.ell(5,5,14,14,'F','K').poly([(2,27),(4,17),(15,17),(17,27)],'B','K').ell(17,3,27,13,'F','K').poly([(14,28),(16,16),(28,16),(30,28)],'P','K').arc(17,3,27,13,180,0,'H',3).arc(5,5,14,14,180,0,'K',3).save()
i=I('cards');i.rect(4,5,18,26,'R','K').dith('R','W').rect(12,8,27,29,'W','K').poly([(19,13),(24,19),(19,25),(15,19)],'R').line([(14,10),(14,13)],'R').save()
i=I('ball');i.ell(3,3,28,28,'Y','K').dith('Y','A',0,(14,16,27,27)).ell(9,9,12,14,'W','K').ell(18,9,21,14,'W','K').px([(11,12),(20,12)],'K').arc(9,12,22,23,20,160,'K',2).ell(5,16,8,18,'P').ell(23,16,26,18,'P').save()
i=I('usb');i.rect(11,3,20,11,'L','K').rect(13,5,14,8,'K').rect(17,5,18,8,'K').rect(8,11,23,22,'S','K').line([(9,12),(9,21)],'D').line([(16,22),(16,27),(10,30)],'K',3).ell(13,14,18,19,'I','K').save()
i=I('money');i.rect(2,9,30,24,'D').rect(1,8,29,23,'I','K').dith('I','G',0,(3,10,27,21)).ell(9,9,21,22,'E','K').rect(13,11,14,20,'K').rect(13,11,17,12,'K').rect(17,12,18,14,'K').rect(13,15,17,15,'K').line([(11,17),(16,17)],'K').save()
i=I('star');i.poly([(16+13*math.sin(k*math.pi/5)*(1 if k%2==0 else .42),17-14*math.cos(k*math.pi/5)*(1 if k%2==0 else .42)) for k in range(10)],'Y','K').dith('Y','A',0,(16,17,31,31)).save()
i=I('heart');i.ell(3,5,17,18,'R').ell(15,5,29,18,'R').poly([(4,14),(28,14),(16,28)],'R').ell(7,8,11,12,'Q').outline().save()
i=I('play');i.rect(2,4,30,28,'L','K').line([(3,5),(29,5)],'W').rect(5,7,27,21,'N','K').poly([(12,10),(21,14),(12,19)],'I').rect(6,24,9,26,'S').rect(12,24,26,25,'S').rect(16,23,18,26,'W','K').save()
# пиксельные курсоры
ARROW="""X...........
XX..........
XoX.........
XooX........
XoooX.......
XooooX......
XoooooX.....
XooooooX....
XoooooooX...
XooooooooX..
XoooooXXXXX.
XooXooX.....
XoX.XooX....
XX..XooX....
X....XooX...
.....XooX...
......XX...."""
HAND=""".....XX.........
....XooX........
....XooX........
....XooX........
....XooXXX......
....XooXooXXX...
....XooXooXooXX.
.XX.XooXooXooXoX
XooXXoooooooooXX
XoooXooooooooooX
.XooXooooooooooX
..XoooooooooooX.
..XoooooooooooX.
...XoooooooooX..
....XooooooooX..
....XoooooooX...
....XXXXXXXXX..."""
for n,t in(('cur-arrow',ARROW),('cur-hand',HAND)):
    r=t.split('\n');im=Image.new('RGBA',(max(map(len,r)),len(r)),(0,0,0,0))
    for y,l in enumerate(r):
        for x,ch in enumerate(l):
            if ch!='.': im.putpixel((x,y),(0,0,0,255) if ch=='X' else (255,255,255,255))
    im.resize((im.width*2,im.height*2),Image.NEAREST).save(os.path.join(OUT,n+'.png'))
if __name__=='__main__':
    fs=sorted(f for f in os.listdir(OUT) if f.endswith('.png') and not f.startswith('cur'));print(len(fs))
# большое тамагочи: экран рисует js/gags.js
i=I('tamabig',72,84);i.ell(3,5,68,82,'J','K').ell(6,8,65,79,'#6FC0F7')
for y in range(84):
    for x in range(72):
        if i.im.getpixel((x,y))[:3]==(0x6F,0xC0,0xF7) and (x-26)**2+(y-34)**2>1150 and (x+y)%2: i.im.putpixel((x,y),(0x2A,0x6F,0xE0,255))
i.arc(9,12,60,74,185,250,'W',2).ell(26,1,45,12,'B','K').line([(30,4),(38,3)],'C',2)
i.d.rounded_rectangle([12,24,59,57],5,fill=P['W'],outline=P['K']);i.d.rounded_rectangle([14,26,57,55],4,fill=P['L'],outline=P['D']);i.rect(18,29,53,53,'#C6DDB8','S')
for x in(22,35,48): i.ell(x-4,63,x+4,71,'K').ell(x-3,62,x+3,68,'B').px([(x-1,64)],'C')
i.save(6)
# инструменты Paint: 16 картинок 16×16 в одну полосу
t=I('tools',256,16);X=lambda k,*p:[(k*16+a,b) for a,b in p]
t.poly(X(0,(8,1),(10,6),(15,6),(11,9),(13,14),(8,11),(3,14),(5,9),(1,6),(6,6)),None);t.d.line(X(0,(8,1),(10,6),(15,6),(11,9),(13,14),(8,11),(3,14),(5,9),(1,6),(6,6),(8,1)),fill=P['K']);t.dith('K','W',1,(0,0,15,15))
t.rect(18,3,29,12,None,'K').dith('K','W',1,(16,0,31,15))
t.poly(X(2,(2,11),(8,4),(14,4),(8,11)),'Y','K').poly(X(2,(2,11),(8,11),(8,14),(2,14)),'E','K').line(X(2,(8,14),(14,7),(14,4)),'K')
t.poly(X(3,(3,7),(8,2),(13,8),(7,13)),'S','K').line(X(3,(5,7),(10,8)),'C').poly(X(3,(2,8),(4,8),(3,14),(1,14)),'C','T').arc(54,0,60,7,180,0,'K')
t.line(X(4,(3,13),(9,7)),'K',3).line(X(4,(3,13),(9,7)),'C',1).line(X(4,(8,4),(12,8)),'K',2).poly(X(4,(9,4),(12,1),(15,4),(12,7)),'S','K')
t.ell(82,2,91,11,'J','K').line(X(5,(10,10),(14,14)),'B',3).px(X(5,(4,5),(5,4)),'W')
t.poly(X(6,(3,13),(4,9),(11,2),(14,5),(7,12)),'Y','K').poly(X(6,(11,2),(12,1),(15,4),(14,5)),'R','K').px(X(6,(3,13),(4,12)),'K')
t.rect(118,1,121,6,'H','K').rect(116,7,123,10,'L','K').rect(116,10,123,14,'Y','K').line(X(7,(6,11),(6,13)),'O').line(X(7,(9,11),(9,13)),'O')
t.poly(X(8,(7,6),(11,3),(15,9),(11,12)),'B','K').line(X(8,(8,4),(6,5)),'K',2)
for a,b in((1,2),(3,4),(1,6),(4,7),(2,9),(5,2),(0,4),(4,10)): t.px(X(8,(a,b)),'B')
t.line(X(9,(3,13),(8,2),(13,13)),'K',2).line(X(9,(5,9),(11,9)),'K',1)
t.line(X(10,(2,3),(13,13)),'K',1);t.d.arc([176+4,1,176+12,8],90,300,fill=P['K']);t.d.arc([176+4,7,176+12,14],270,120,fill=P['K'])
t.rect(194,4,205,12,'L','K');t.poly(X(13,(2,13),(2,8),(7,8),(5,3),(13,3),(9,8),(13,13)),'L','K');t.ell(226,4,237,12,'L','K');t.d.rounded_rectangle([242,4,253,12],3,fill=P['L'],outline=P['K']);t.save(3)
# пингвин, который уходит по нижнему краю
WALK=["""......XXXX....
.....XXXXXX...
.....XXXWXX...
.....XXXXXAAA.
.....XXXXXX...
....XXXWWWX...
...XXXWWWWWX..
...XXXWWWWWX..
..XXXXWWWWWX..
..XXXXWWWWWX..
..XXXXWWWWWX..
...XXXWWWWX...
.XXXXXWWWX....
....A....A....
....AA...AAA..""","""......XXXX....
.....XXXXXX...
.....XXXWXX...
.....XXXXXAAA.
.....XXXXXX...
....XXXWWWX...
...XXXWWWWWX..
..XXXXWWWWWX..
.XXXXXWWWWWX..
..XXXXWWWWWX..
..XXXXWWWWWX..
...XXXWWWWX...
.XXXXXWWWX....
......AA......
.....AAAA....."""]
im=Image.new('RGBA',(28,15),(0,0,0,0))
for k,fr in enumerate(WALK):
    for y,l in enumerate(fr.split('\n')):
        for x,ch in enumerate(l):
            if ch!='.': c={'X':'#15151F','W':'#FFFFFF','A':'#FF8A1E'}[ch];im.putpixel((x+k*14,y),tuple(int(c[q:q+2],16) for q in(1,3,5))+(255,))
im.resize((28*6,15*6),Image.NEAREST).save(os.path.join(OUT,'walk.png'))
