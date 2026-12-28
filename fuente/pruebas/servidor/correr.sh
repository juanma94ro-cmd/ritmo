X=/tmp/ritmo # guía: requiere postgres, deno y npm install
PGB=/usr/lib/postgresql/16/bin; D=/var/tmp/pgr9193
su postgres -c "$PGB/pg_ctl -D $D -o '-p 5544 -k $D' -l $D/log -w start >/dev/null"; psql -h localhost -p 5544 -U postgres -q -c 'drop schema if exists ritmo cascade' -f /tmp/ritmo/src/servidor/tablas.sql 2>/dev/null
node push.js & P1=$!; (cd web; exec python3 -m http.server 8124 >/dev/null 2>&1)& P2=$!
(cd $X/fnd; exec env SUPABASE_DB_URL=postgres://postgres@localhost:5544/postgres ORIGEN=http://localhost:8124 AVISOS_PRUEBA=http://localhost:8126 DENO_TLS_CA_STORE=system DENO_SERVE_ADDRESS=tcp:127.0.0.1:8125 $X/srvfn/node_modules/.bin/deno run -A index.ts >$X/deno.log 2>&1)& P3=$!
for i in $(seq 25); do curl -s -m2 -XPOST localhost:8125 -d '{"a":"clave"}' && break; sleep 1; done; echo
timeout 55 node t17.js 2>&1 | head -60; psql -h localhost -p 5544 -U postgres -tc "select count(*),left(max(d),30) from ritmo.par"; tail -5 $X/deno.log
kill $P1 $P2 $P3 2>/dev/null; su postgres -c "$PGB/pg_ctl -D $D -m fast stop >/dev/null"
