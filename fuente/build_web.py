"""Genera la versión instalable en la raíz del repositorio a partir de esta carpeta."""
import hashlib,json,pathlib,re,shutil,sys
S=pathlib.Path(__file__).parent;W=S.parent
h=(S/'index.html').read_text()
h=re.sub(r'<meta name="claude:search"[^>]*>\n','<meta name="description" content="Diario personal de ciclo, comida, agua, ejercicio, sueño y bienestar.">\n<meta name="robots" content="noindex">\n',h)
h=re.sub(r'<link rel="stylesheet" href="https://fonts[^>]*>','<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="icon-192.png">\n<link rel="apple-touch-icon" href="icon-180.png">\n<meta name="theme-color" content="#2b150c">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-title" content="Ritmo">\n<meta name="apple-mobile-web-app-status-bar-style" content="black">',h)
h=h.replace('<html lang="es">','<html lang="es" data-web="1">').replace('initial-scale=1"','initial-scale=1,viewport-fit=cover"')
F=''.join(f'@font-face{{font-family:Poppins;font-weight:{w};font-display:swap;src:url(fonts/poppins-{w}.woff2) format("woff2")}}' for w in(400,500,600,700,800))
h=h.replace('<style>','<style>\n'+F+'\nbody{padding-bottom:env(safe-area-inset-bottom,0px)}',1)
RU=(S/'servidor'/'url.txt');RU=RU.read_text().strip() if RU.exists() else ''
if len(sys.argv)>1:W=pathlib.Path(sys.argv[1]);RU=sys.argv[2]
if RU:h=h.replace(' data-web="1"',f' data-web="1" data-red="{RU}"')
assert 'data-web' in h and 'googleapis' not in h and 'claude:search' not in h
(W/'index.html').write_text(h)
for f in('app.js','red.js','data.js','dibujos.js','sohum.js','zxing.min.js'):shutil.copy(S/f,W/f)
# Lector de la foto del reloj: pesa 7 MB y solo se descarga al usarlo, por eso no va en la lista de sw.js.
shutil.copytree(S/'lector',W/'lector',dirs_exist_ok=True)
(W/'manifest.webmanifest').write_text(json.dumps({"name":"Ritmo","short_name":"Ritmo","description":"Diario personal de ciclo, comida, agua, ejercicio, sueño y bienestar.","lang":"es","start_url":"./","scope":"./","id":"./","display":"standalone","orientation":"portrait","background_color":"#3a0610","theme_color":"#2b150c","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-mask.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]},ensure_ascii=False,indent=1))
A=['index.html','app.js','red.js','data.js','dibujos.js','sohum.js','zxing.min.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-mask.png']+[f'fonts/poppins-{w}.woff2' for w in(400,500,600,700,800)]
v=hashlib.sha256(b''.join((W/f).read_bytes() for f in A)).hexdigest()[:10]
(W/'sw.js').write_text(f"""// Guarda la app para usarla sin internet. Cada versión nueva cambia V.
const V='ritmo-{v}',A={json.dumps(['./']+A)};
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{{cache:'reload'}})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ritmo-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;e.respondWith(caches.match(e.request,{{ignoreSearch:true}}).then(r=>r||fetch(e.request)))}});
// Avisos de pareja: llegan cifrados y se abren aquí, en el celular.
const clave=()=>new Promise(y=>{{const q=indexedDB.open('ritmo-par',1);q.onupgradeneeded=()=>q.result.createObjectStore('k');q.onerror=()=>y(null);q.onsuccess=()=>{{const x=q.result.transaction('k').objectStore('k').get('clave');x.onsuccess=()=>{{y(x.result);q.result.close()}};x.onerror=()=>y(null)}}}});
self.addEventListener('push',e=>e.waitUntil((async()=>{{let t='Ritmo',b='Tu pareja actualizó cómo está. Abre Ritmo para verlo.';try{{const k=await clave(),s=e.data.text(),x=Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),o=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({{name:'AES-GCM',iv:x.slice(0,12)}},k,x.slice(12))));t=String(o.t).slice(0,120);b=String(o.b||'').slice(0,300)}}catch{{}}for(const c of await self.clients.matchAll({{type:'window',includeUncontrolled:true}}))c.postMessage('nuevo');await self.registration.showNotification(t,{{body:b,icon:'icon-192.png',badge:'icon-192.png',tag:'pareja',renotify:true,lang:'es'}})}})()));
self.addEventListener('notificationclick',e=>{{e.notification.close();e.waitUntil((async()=>{{const w=(await self.clients.matchAll({{type:'window',includeUncontrolled:true}}))[0];if(w){{await w.focus();w.postMessage('pareja')}}else await self.clients.openWindow('./#pareja')}})())}});
""")
(W/'.nojekyll').write_text('')
(W/'README.md').write_text("""# Ritmo

Diario personal de ciclo, comida, agua, ejercicio, sueño, digestión, chequeos y meditación. Se instala desde el navegador en iPhone y Android, y funciona sin internet.

Los datos de cada persona se guardan solo en su dispositivo. En Pareja, cada quien elige qué compartir y viaja cifrado. Este repositorio no contiene datos de nadie.

Ritmo orienta, no diagnostica, y no sustituye a un profesional de salud.

Incluye [Tesseract.js](https://github.com/naptha/tesseract.js) (Apache 2.0), [ZXing](https://github.com/zxing-js/library) (MIT) y la letra [Poppins](https://fonts.google.com/specimen/Poppins) (SIL OFL 1.1). Los datos de productos por código de barras vienen de [Open Food Facts](https://world.openfoodfacts.org) (ODbL).
""")
print('ok',v)
