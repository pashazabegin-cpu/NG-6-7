"""WordArt для сайта: из шрифта в SVG с изгибом, объёмом, градиентом и живым огнём.
Запуск из корня репозитория:
  pip install fonttools brotli && npm i @fontsource/{oswald,rubik,russo-one}
  FONTS=node_modules/@fontsource python3 tools/wordart.py
Добавить надпись: строка в WORDS ниже, потом её id в js/scenes.js."""
import math, os, json
from fontTools.ttLib import TTFont
from fontTools.pens.recordingPen import DecomposingRecordingPen
HERE=os.path.dirname(os.path.abspath(__file__)); OUT=os.path.join(HERE,'..','img','wa')
D=os.environ.get('FONTS',os.path.join(HERE,'..','node_modules','@fontsource'))+'/'
FN={'russo':('russo-one','russo-one-%s-400-normal'),'osw':('oswald','oswald-%s-700-normal'),'rub':('rubik','rubik-%s-900-normal')}
F={k:[TTFont(f'{D}{p}/files/{n % s}.woff2') for s in ('cyrillic','latin')] for k,(p,n) in FN.items()}

def outline(text,font):
    """контуры строки как ломаные: кривые мелко порезаны, чтобы изгиб лёг ровно"""
    x=0;cs=[]
    for ch in text:
        f=next(f for f in F[font] if ord(ch) in f.getBestCmap())
        g=f.getBestCmap()[ord(ch)];gs=f.getGlyphSet();s=1000/f['head'].unitsPerEm
        pen=DecomposingRecordingPen(gs);gs[g].draw(pen);cur=None
        P=lambda p:(x+p[0]*s,-p[1]*s)
        for op,a in pen.value:
            if op=='moveTo': c=[P(a[0])];cs.append(c);cur=a[0]
            elif op=='lineTo':
                q=a[0]
                for i in range(1,7): c.append(P((cur[0]+(q[0]-cur[0])*i/6,cur[1]+(q[1]-cur[1])*i/6)))
                cur=q
            elif op=='qCurveTo':
                pts=list(a)
                if pts[-1] is None:
                    pts=pts[:-1];st=((pts[-1][0]+pts[0][0])/2,(pts[-1][1]+pts[0][1])/2);c=[P(st)];cs.append(c);cur=st;pts.append(st)
                for i in range(len(pts)-1):
                    q=pts[i];e=pts[i+1] if i==len(pts)-2 else ((q[0]+pts[i+1][0])/2,(q[1]+pts[i+1][1])/2)
                    for t in (.2,.4,.6,.8,1): c.append(P(tuple((1-t)**2*cur[j]+2*t*(1-t)*q[j]+t*t*e[j] for j in (0,1))))
                    cur=e
            elif op=='curveTo':
                q,r,e=a
                for t in (.125,.25,.375,.5,.625,.75,.875,1): c.append(P(tuple((1-t)**3*cur[j]+3*t*(1-t)**2*q[j]+3*t*t*(1-t)*r[j]+t**3*e[j] for j in (0,1))))
                cur=e
            elif op=='closePath':
                q=c[0];b=c[-1]
                for i in range(1,6): c.append((b[0]+(q[0]-b[0])*i/6,b[1]+(q[1]-b[1])*i/6))
        x+=gs[g].width*s
    return cs
WARP={'flat':lambda u,v:(u,v),
 'arch':lambda u,v:(u,(.24-.24*math.sin(math.pi*u))*(1-v)+v*(.86+.14*math.sin(math.pi*u))),
 'wave':lambda u,v:(u,.13+.74*v+.13*math.sin(2*math.pi*u)),
 'rise':lambda u,v:(u,(.42*(1-u))*(1-v)+v*(1-.26*u)),
 'bulge':lambda u,v:(u,.5+(v-.5)*(.66+.34*math.sin(math.pi*u)))}
# градиент, направление, обводка, цвет объёма, шаг объёма, глубина
STY={'blue':([(0,'#8AD2FB'),(1,'#5DB4F2')],'v',('#0A0A6B',3),'#0A0A6B',(1,-1),16),
 'fire':([(0,'#E3281E'),(.45,'#F58A1F'),(1,'#FFE83B')],'v',('#120808',9),'#4A17D6',(1,1.4),18),
 'rainbow':([(0,'#C2185B'),(.2,'#F4511E'),(.38,'#FDD835'),(.56,'#43A047'),(.76,'#1E40FF'),(1,'#9C27B0')],'h',None,'#8A8A99',(1,1),6),
 'purple':([(0,'#5B1FB0'),(1,'#F0389A')],'v',('#2A0A55',3),'#0B0B12',(1,1),16),
 'chrome':([(0,'#F0489E'),(.36,'#FBD3E8'),(.5,'#FFFFFF'),(.54,'#7F97A8'),(.75,'#F0489E'),(1,'#F9B4D6')],'v',('#111111',7),'#111111',(-1,1),16),
 'sticker':([(0,'#B0188A'),(.2,'#F4552A'),(.4,'#FFD23A'),(.58,'#66E03A'),(.76,'#4FD0E0'),(1,'#1530F0')],'h',None,None,(0,0),0)}
M=60;MT=220
CSS='<style>@media (prefers-reduced-motion:no-preference){.f{transform-box:fill-box;transform-origin:50% 100%;animation:f .9s ease-in-out infinite alternate}.f:nth-of-type(2n){animation-duration:.7s;animation-delay:-.3s}.f:nth-of-type(3n){animation-duration:1.1s;animation-delay:-.6s}}@keyframes f{0%{transform:scale(1,.86) skewX(-4deg)}50%{transform:scale(.94,1.06) skewX(3deg)}100%{transform:scale(1.05,.95) skewX(-2deg)}}</style>'
def flames(W,H,top):
    out='';k=max(5,int(W/95))
    for i in range(k):
        cx=W*.05+(i+.5)*W*.9/k;h=(110,170,125,190,140)[i%5];w=W/k*.55;b=top(cx/W)*H+62
        s=1 if i%2 else -1
        out+=f'<path class="f" d="M{cx-w:.0f} {b:.0f} C{cx-w*1.1:.0f} {b-h*.5:.0f} {cx-s*w*.1:.0f} {b-h*.55:.0f} {cx+s*w*.35:.0f} {b-h:.0f} C{cx+s*w*.3:.0f} {b-h*.7:.0f} {cx+w*1.15:.0f} {b-h*.45:.0f} {cx+w:.0f} {b:.0f} Z" fill="url(#fl)" stroke="#120808" stroke-width="7" stroke-linejoin="round"/>'
    return out
SIZES={}
def wa(id,text,sty,W,H,font='osw',warp='flat',flame=False):
    cs=outline(text,font);xs=[p[0] for c in cs for p in c];ys=[p[1] for c in cs for p in c]
    x0,x1,y0,y1=min(xs),max(xs),min(ys),max(ys);w=WARP[warp];d=''
    for c in cs:
        q=[w((p[0]-x0)/(x1-x0),(p[1]-y0)/(y1-y0)) for p in c]
        d+='M'+'L'.join(f'{a*W:.0f} {b*H:.0f}' for a,b in q)+'Z'
    st,dr,sk,ex,(dx,dy),N=STY[sty];mt=MT if flame else M
    g=''.join(f'<stop offset="{o}" stop-color="{c}"/>' for o,c in st)
    v=f'x1="0" y1="0" x2="0" y2="{H}"' if dr=='v' else f'x1="0" y1="0" x2="{W}" y2="0"'
    s=f'<defs><linearGradient id="g" gradientUnits="userSpaceOnUse" {v}>{g}</linearGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E3281E"/><stop offset="1" stop-color="#FFD93B"/></linearGradient><path id="t" d="{d}"/></defs>'
    if flame: s+=CSS+flames(W,H,lambda u:w(u,0)[1])
    if ex:
        sw=f' stroke="{ex}" stroke-width="{sk[1]}" stroke-linejoin="round"' if sk else ''
        s+=f'<g fill="{ex}"{sw}>'+''.join(f'<use href="#t" x="{dx*k:.1f}" y="{dy*k:.1f}"/>' for k in range(N,0,-2))+'</g>'
    if sty=='sticker': s+='<use href="#t" fill="url(#g)" stroke="url(#g)" stroke-width="58" stroke-linejoin="round"/><use href="#t" fill="#FFF"/>'
    else:
        if sk: s+=f'<use href="#t" fill="{sk[0]}" stroke="{sk[0]}" stroke-width="{sk[1]*2}" stroke-linejoin="round"/>'
        s+='<use href="#t" fill="url(#g)"/>'
    vw,vh=W+2*M,H+M+mt
    open(f'{OUT}/{id}.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{vw}" height="{vh}" viewBox="{-M} {-mt} {vw} {vh}">{s}</svg>')
    SIZES[id]=[W,H,mt,text]
def label(id,t,k=57,h=92): wa(id,t,'sticker',len(t)*k,h)
if __name__=='__main__':
    os.makedirs(OUT,exist_ok=True)
    for id,t in dict(m_jan='ЯНВАРЬ',m_feb='ФЕВРАЛЬ',m_apr='АПРЕЛЬ',m_may='МАЙ',m_may2='ТОЖЕ МАЙ',m_jun='ИЮНЬ',m_jul='ИЮЛЬ',m_jul2='ТОЖЕ ИЮЛЬ',m_aug='АВГУСТ',m_aug2='ТОЖЕ АВГУСТ',m_aug3='ВСЁ ЕЩЁ АВГУСТ',m_sep='СЕНТЯБРЬ',m_sep2='ТОЖЕ СЕНТЯБРЬ',m_sep3='ВСЁ ЕЩЁ СЕНТЯБРЬ',m_oct='ОКТЯБРЬ',m_nov='НОЯБРЬ',m_nov2='ТОЖЕ НОЯБРЬ',m_dec='ДЕКАБРЬ',m_dec2='ТОЖЕ ДЕКАБРЬ',m_beer='ЛИЧНЫЙ РЕКОРД').items(): label(id,t)
    label('sw1','ПЕРВОЕ КУПАНИЕ',42,82);label('pz1','ПЕРВАЯ ПИЦЦА',36,64)
    A=True
    for r in [
     ('in1','ЭТО МОЯ','blue',620,165,'osw','rise'),('in2','ПРЕЗЕНТАЦИЯ','fire',990,205,'osw','arch',A),('in3','ПРО 2026 ГОД','chrome',950,165,'osw','wave'),
     ('jan1','УЙТИ','blue',600,215,'osw','arch'),('jan2','В ИТАЛИЮ','fire',800,225,'osw','arch',A),
     ('feb1','ВОЗЬМИ','blue',540,175,'osw','rise'),('feb2','ГРАДУСНИК,','fire',740,180),('feb3','ДЕТКА','chrome',400,205,'osw','rise'),
     
     ('apr1','МУСЯ,','chrome',560,225,'osw','rise'),('apr2','ЭТО ТЫ?','fire',610,215,'osw','arch',A),
     
     ('ni1','НИЦЦА:','chrome',760,215,'osw','rise'),('ni2','38 И','fire',400,205),('ni6','6','blue',150,245,'russo'),('ni7','7','purple',150,245),
     ('li1','СКРЕСТИТЬ','purple',820,185,'osw','rise'),('li2','ЛЬВА','fire',490,215),('li3','С ОБЛАКОМ','blue',760,195,'osw','wave'),
     ('jun1','ЗАСОСАЛО','blue',630,150,'osw','wave'),('jun2','НА LINKIN PARK','fire',990,130),
     ('jul1','ЗАХВАТИТЬ','purple',1050,205,'osw','rise'),('jul2','ВСЕ ПЛЯЖИ','fire',1130,200),
     ('aug1','ОЧЕНЬ','blue',560,185,'osw','wave'),('aug2','НЕОБЫЧНО,','chrome',770,200,'osw','rise'),('aug3','ЗАЙКА','fire',480,200,'osw','arch',A),
     ('tu1','УКАТИТЬСЯ','blue',640,215,'osw','wave'),('tu2','В ТУРИН','fire',600,225,'osw','arch',A),
     ('pi1','ВОЗЬМИ','sticker',440,165,'rub'),('pi2','ТЕЛЕФОН,','sticker',760,165,'rub'),('pi3','ЭЙЧАР','chrome',570,215,'osw','rise'),
     ('sep1','ВОТ ТАКИЕ ДЕЛА,','purple',1030,125,'osw','rise'),('sep2','СОБАЧКА','fire',1030,142),
     ('gy1','МОГАТЬ','fire',900,235,'osw','arch',A),('gy2','ГИРЮ','blue',720,190,'osw','wave'),
     ('ne1','Я ТЕБЯ','blue',520,140),('ne2','НЕТВОРКНУ','fire',1180,150),
     ('oct1','Я НАШЁЛ','blue',610,230,'osw','wave'),('oct2','РАБОТУ','fire',600,225,'osw','arch',A),
     ('an1','АНЯ И РОМА','fire',970,150),('an2','ПРИЕХАЛИ','blue',930,138),
     ('nov1','ВЫПУСТИТЬ','blue',890,195,'osw','wave'),('nov2','GTA','chrome',570,235,'osw','rise'),('nov3','РАНЬШЕ GTA','sticker',920,130,'rub'),
     ('de1','РАБОТАЕМ','blue',760,190,'osw','wave'),('de2','И ОТМЕЧАЕМ','chrome',740,155,'osw','rise'),('de3','НОВЫЙ ГОД!','fire',780,205,'osw','arch',A),
     ('dec1','НЕ ОТДАТЬ','blue',560,130),('dec2','ПАТТИНСОНУ','fire',720,135),('dec3','РАБОТУ','chrome',430,150,'osw','rise'),
     ('it1','В ИТОГЕ','chrome',640,185,'osw','bulge'),('it2','ВСЁ ХОРОШО','fire',940,215,'osw','arch',A),
     ('be1','ПИВОСОС','fire',880,175),('be2','ГОДА','chrome',410,215,'osw','rise'),
     ('fi1','LIFE FUCKS','blue',940,190,'osw','arch'),('fi2','ME HARD.','chrome',680,170,'osw','rise'),('fi3','I FUCK BACK','rainbow',940,140),('fi4','HARDER.','fire',860,185,'osw','arch',A),
     ('ny1','С НОВЫМ','blue',760,190,'osw','rise'),('ny2','2027','fire',900,330,'osw','arch',A),('ny3','ГОДОМ!','chrome',700,190,'osw','wave')]: wa(*r)
    json.dump(SIZES,open('/tmp/wa.json','w'),ensure_ascii=False)
    open(os.path.join(HERE,'..','js','wordart.js'),'w').write('// Размеры надписей: [ширина, высота, поле сверху, текст]. Пишет tools/wordart.py\nconst WA='+json.dumps(SIZES,ensure_ascii=False,separators=(',',':')).replace('],','],\n')+';\n')
