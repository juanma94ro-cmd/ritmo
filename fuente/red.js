/* Conexión de pareja. Todo se cifra en el celular con una clave que sale del código; el servidor nunca la recibe. */
const RED=(()=>{const URLS=document.documentElement.dataset.red||'',AL='0123456789ABCDEFGHJKMNPQRSTVWXYZ',te=new TextEncoder(),td=new TextDecoder(),
b=u=>btoa(String.fromCharCode(...new Uint8Array(u))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),
u=t=>Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),mem={};
const norma=t=>{const k=String(t).toUpperCase().replace(/[^0-9A-Z]/g,'').replace(/O/g,'0').replace(/[IL]/g,'1');return k.length===12&&[...k].every(x=>AL.includes(x))?k:''};
const codigo=()=>[...crypto.getRandomValues(new Uint8Array(12))].map(x=>AL[x&31]).join(''),ver=k=>k.replace(/(.{4})(?=.)/g,'$1-');
/* 12 signos son 60 bits; el estiramiento de clave hace inviable probar códigos. */
const abrir=k=>mem[k]??=(async()=>{const m=await crypto.subtle.importKey('raw',te.encode(k),'PBKDF2',false,['deriveBits']),x=await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:te.encode('ritmo-pareja-v1'),iterations:250000},m,512);return{id:b(x.slice(0,32)),key:await crypto.subtle.importKey('raw',x.slice(32),'AES-GCM',false,['encrypt','decrypt'])}})();
/* Llave para escribir en el canal de vuelta: sale del código, así sirve aunque la pareja cambie de celular. */
const llave=async k=>b(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:te.encode('ritmo-pareja-escribir'),iterations:250000},await crypto.subtle.importKey('raw',te.encode(k),'PBKDF2',false,['deriveBits']),256));
const cifrar=async(key,o)=>{const iv=crypto.getRandomValues(new Uint8Array(12)),c=new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,te.encode(JSON.stringify(o)))),r=new Uint8Array(12+c.length);r.set(iv);r.set(c,12);return b(r)};
const leerC=async(key,t)=>{const x=u(t);return JSON.parse(td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:x.slice(0,12)},key,x.slice(12))))};
const llamar=async o=>{const r=await fetch(URLS,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(o),keepalive:true,signal:AbortSignal.timeout(12000)}),j=await r.json().catch(()=>({}));if(!r.ok){const e=Error(j.e||'servidor');e.k=j.e||'servidor';throw e}return j};
const tienda=(m,f)=>new Promise((y,n)=>{const q=indexedDB.open('ritmo-par',1);q.onupgradeneeded=()=>q.result.createObjectStore('k');q.onerror=()=>n(q.error);q.onsuccess=()=>{const t=q.result.transaction('k',m),x=f(t.objectStore('k'));t.oncomplete=()=>{y(x.result);q.result.close()};t.onerror=()=>n(t.error)}});
const hay=()=>'serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window;
return{on:!!URLS,llave,norma,ver,codigo,hay,secreto:()=>b(crypto.getRandomValues(new Uint8Array(32))),
async guardar(k,w,doc,aviso,nuevo){const a=await abrir(k);return llamar({a:'guardar',id:a.id,w,d:await cifrar(a.key,doc),...(aviso?{p:await cifrar(a.key,aviso)}:{}),...(nuevo?{nuevo:1}:{})})},
async borrar(k,w){return llamar({a:'borrar',id:(await abrir(k)).id,w})},
async leer(k){const a=await abrir(k),r=await llamar({a:'leer',id:a.id});return leerC(a.key,r.d)},
async estado(){if(!hay()||Notification.permission!=='granted')return false;const r=await navigator.serviceWorker.getRegistration();return!!(r&&await r.pushManager.getSubscription())},
async avisos(k){if(await Notification.requestPermission()!=='granted')return'no';const a=await abrir(k),r=await navigator.serviceWorker.ready,pk=(await llamar({a:'clave'})).pk;let s=await r.pushManager.getSubscription();if(s&&s.options?.applicationServerKey&&b(s.options.applicationServerKey)!==pk){await s.unsubscribe();s=null}s??=await r.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u(pk)});const j=s.toJSON();await llamar({a:'suscribir',id:a.id,s:{endpoint:j.endpoint,keys:{p256dh:j.keys.p256dh,auth:j.keys.auth}}});await tienda('readwrite',t=>t.put(a.key,'clave'));return'ok'},
async salir(k){try{const r=await navigator.serviceWorker?.getRegistration(),s=await r?.pushManager?.getSubscription();if(s){await llamar({a:'salir',id:(await abrir(k)).id,endpoint:s.endpoint}).catch(()=>{});await s.unsubscribe()}}catch{}try{await tienda('readwrite',t=>t.delete('clave'))}catch{}}}})();
