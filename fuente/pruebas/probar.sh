#!/bin/bash
# Prueba la app en un navegador. Necesita node con playwright y python3. Uso: bash fuente/pruebas/probar.sh
P=$(cd "$(dirname "$0")" && pwd); F=$(dirname "$P"); R=$(dirname "$F"); T=/tmp/ritmo
mkdir -p $T/srv; ln -sfn "$F" $T/src; rm -rf $T/web; mkdir $T/web; cp -r "$R"/*.* "$R"/fonts $T/web/; rm -rf $T/web2; cp -r $T/web $T/web2; python3 "$F/build_web.py" $T/web2 "http://localhost:8123/red" >/dev/null; python3 "$F/build_web.py" $T/web "" >/dev/null; ln -sfn $T/web $T/srv/ritmo; ln -sfn $T/web2 $T/srv/par; cp "$P"/*.js "$P"/*.png "$P"/*.mp3 $T/; cp "$R/icon-512.png" $T/foto.png; cd $T
(cd srv; exec python3 -m http.server 8123 >/dev/null 2>&1)& S=$!; sleep 1; L=
# De 0 a 5 a. m. la app sigue en el día anterior: las pruebas usan una zona donde ya amaneció con la misma fecha.
[ "$(date -u +%H)" -lt 5 ] && export TZ=Etc/GMT-6 || export TZ=UTC
for t in t2 t3 t5 t6 t7 t9 t10 t11 t12 t15 t16 t18 t19 t20 test4; do (echo "$t $(timeout 58 node $t.js 2>&1 | tail -1 | cut -c1-300)" >o.$t)& L="$L $!"; done
wait $L; for t in t22 t23 t24; do echo "$t $(timeout 58 node $t.js 2>&1 | tail -1 | cut -c1-300)" >o.$t; done; kill $S; cat o.*
