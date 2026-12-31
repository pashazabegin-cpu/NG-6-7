"""Одна HTML-страница со всем внутри: python3 tools/bundle.py out.html"""
import base64,glob,json,os,re,sys
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..');rd=lambda p:open(os.path.join(R,p),encoding='utf-8').read()
MIME={'webp':'image/webp','png':'image/png','svg':'image/svg+xml','woff2':'font/woff2','jpg':'image/jpeg','mp4':'video/mp4'}
uri=lambda p:f"data:{MIME[p.rsplit('.',1)[1]]};base64,"+base64.b64encode(open(os.path.join(R,p),'rb').read()).decode()
h=rd('index.html');css=re.sub(r'url\(\.\./([^)]+)\)',lambda m:f'url({uri(m.group(1))})',rd('css/style.css'))
A={os.path.relpath(p,R):uri(os.path.relpath(p,R)) for p in sorted(glob.glob(R+'/img/**/*.*',recursive=True)+glob.glob(R+'/media/*.*')) if not os.path.basename(p).startswith('cur-')}
h=re.sub(r'<link rel="(preload|icon)"[^>]*>\n?','',h);h=h.replace('<link rel="stylesheet" href="css/style.css">',f'<style>{css}</style>')
h=re.sub(r'src="(img/[^"]+)"',lambda m:f'src="{A[m.group(1)]}"',h)
h=h.replace('<script src="js/wordart.js">','<script>window.ASSETS='+json.dumps(A)+'</script>\n<script src="js/wordart.js">',1)
h=re.sub(r'<script src="(js/[^"]+)"></script>',lambda m:'<script>'+rd(m.group(1)).replace('</script','<\\/script')+'</script>',h)
open(sys.argv[1],'w',encoding='utf-8').write(h);print(len(h)//1024,'КБ')
