"""Барабан для июля: полный круг, крутится в js/gags.js. Запуск: FONTS=… python3 tools/wheel.py"""
import math,os,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from wordart import outline
R=640;st=22.5;C=680
P=lambda r,a:(C+r*math.sin(math.radians(a)),C-r*math.cos(math.radians(a)))
def glyphs(ch,cx,cy,w,h):
    cs=outline(ch,'osw');xs=[p[0] for c in cs for p in c];ys=[p[1] for c in cs for p in c];x0,x1,y0,y1=min(xs),max(xs),min(ys),max(ys)
    return ''.join('M'+'L'.join(f'{cx+((p[0]-x0)/(x1-x0)-.5)*w:.0f} {cy+((p[1]-y0)/(y1-y0)-.5)*h:.0f}' for p in c)+'Z' for c in cs)
s=''
for k in range(16):
    a,b=P(R,(k-.5)*st),P(R,(k+.5)*st);f='#08080A' if k==0 else('#7E828D' if k%2 else '#C4C7CF')
    s+=f'<path d="M{C} {C}L{a[0]:.1f} {a[1]:.1f}A{R} {R} 0 0 1 {b[0]:.1f} {b[1]:.1f}Z" fill="{f}" stroke="#F4F4F4" stroke-width="5"/>'
s+=f'<circle cx="{C}" cy="{C}" r="{R}" fill="none" stroke="#50535D" stroke-width="26"/><circle cx="{C}" cy="{C}" r="{R+13}" fill="none" stroke="#F4F4F4" stroke-width="4"/>'
for k in range(16):
    a=P(R,(k-.5)*st);s+=f'<circle cx="{a[0]:.1f}" cy="{a[1]:.1f}" r="11" fill="#FAFAFA" stroke="#1A1B20" stroke-width="4"/>'
for k,t in enumerate(['БАНКРОТ','ПРИЗ','100','350','67','500','ШАНС','250','777','300','150','ПЛЮС','600','200','Х2','450']):
    y=C-R+92;g=''
    for i,ch in enumerate(t):
        h=(66-3.9*i) if k==0 else 74-5*i;w=min(h*.72,(C-y)*.24)*(.35 if ch in '1' else 1);g+=glyphs(ch,C,y,w,h);y+=h/2+(h-4)/2+12
    s+=f'<path d="{g}" fill="{"#FFF" if k==0 else "#17181C"}" transform="rotate({k*st} {C} {C})"/>'
s+=f'<circle cx="{C}" cy="{C}" r="70" fill="#2B2D35" stroke="#F4F4F4" stroke-width="8"/>'
open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','img','wheel.svg'),'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{2*C}" height="{2*C}" viewBox="0 0 {2*C} {2*C}">{s}</svg>')
