#!/usr/bin/env python3
"""Arma la versión instalable a partir de ../pibe. Uso: python3 armar.py"""
import hashlib,json,shutil,re,zipfile
from pathlib import Path
A=Path(__file__).resolve().parent;J=A.parent/'pibe';D=A/'pibe-de-barrio'
if D.exists():shutil.rmtree(D)
shutil.copytree(J,D)
for n in('app.css','app.js'):shutil.copy(A/'extra'/n,D/n.split('.')[1]/n)
for n in('fuentes','iconos'):shutil.copytree(A/'extra'/n,D/n)
h=(D/'index.html').read_text()
h=re.sub(r'<link rel="stylesheet" href="https://fonts[^>]*>\n','',h);h=re.sub(r'<meta name="claude:search"[^>]*>\n','',h)
cab='''<meta name="description" content="Tu carrera de futbolista, de la Novena a Primera.">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" type="image/png" href="iconos/icono-192.png">
<link rel="apple-touch-icon" href="iconos/icono-180.png">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Pibe de barrio">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="format-detection" content="telephone=no">
'''
k='<link rel="stylesheet" href="css/juego.css">';assert h.count(k)==1
h=h.replace(k,cab+k+'\n<link rel="stylesheet" href="css/app.css">')
k='<script src="js/ui.js"></script>';assert h.count(k)==1
h=h.replace(k,k+'<script src="js/app.js"></script>');assert 'https://' not in h
(D/'index.html').write_text(h)
ic=lambda n,p='any':{'src':f'iconos/icono-{n}.png','sizes':f'{n}x{n}','type':'image/png','purpose':p}
(D/'manifest.webmanifest').write_text(json.dumps({'id':'./','name':'Pibe de barrio','short_name':'Pibe de barrio','description':'Tu carrera de futbolista, de la Novena a Primera.','lang':'es-AR','start_url':'./','scope':'./','display':'fullscreen','display_override':['fullscreen','standalone'],'orientation':'landscape','background_color':'#071120','theme_color':'#06090c','icons':[ic(192),ic(512),ic(512,'maskable')]},ensure_ascii=False,indent=1))
fs=sorted(p.relative_to(D).as_posix() for p in D.rglob('*') if p.is_file())
v=hashlib.sha256(b''.join(f.encode()+(D/f).read_bytes() for f in fs)).hexdigest()[:10]
lista=['./']+[f for f in fs if f!='index.html' and not f.endswith('.txt')]
(D/'sw.js').write_text(f'''// generado por armar.py: guarda el juego entero para jugar sin internet
const V='pibe-{v}',F={json.dumps(lista)};
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{{cache:'reload'}})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('pibe-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith(caches.open(V).then(async c=>await c.match(e.request.mode==='navigate'?'./':e.request,{{ignoreSearch:true}})||fetch(e.request)))}});
''')
(D/'.nojekyll').write_text('')
z=A/'pibe-de-barrio.zip'
with zipfile.ZipFile(z,'w',zipfile.ZIP_DEFLATED) as o:
    for p in sorted(D.rglob('*')):
        if p.is_file():o.write(p,p.relative_to(D).as_posix())
print(v,len(lista),'archivos',z.stat().st_size//1024,'KB')
