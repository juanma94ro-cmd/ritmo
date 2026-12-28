// Ritmo · Pareja: guarda un texto cifrado por pareja y reenvía avisos cifrados.
import postgres from "npm:postgres@3.4.5";
import webpush from "npm:web-push@3.6.7";

const sql = postgres(Deno.env.get("SUPABASE_DB_URL")!, { prepare: false, max: 3, idle_timeout: 20 });
const ORIGEN = Deno.env.get("ORIGEN") ?? "https://juanma94ro-cmd.github.io";
const H = { "access-control-allow-origin": ORIGEN, "access-control-allow-headers": "content-type", "access-control-allow-methods": "POST, OPTIONS", "access-control-max-age": "86400", "content-type": "application/json", "cache-control": "no-store" };
const res = (o: unknown, status = 200) => new Response(JSON.stringify(o), { status, headers: H });
const B = (x: unknown, a: number, b: number) => typeof x === "string" && x.length >= a && x.length <= b && /^[\w-]+$/.test(x);
const hash = async (t: string) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)))].map((x) => x.toString(16).padStart(2, "0")).join("");
// Solo servicios de avisos conocidos: así nadie puede usar el servidor para llamar a otras direcciones.
const PERMITIDOS = /^(web\.push\.apple\.com|[\w-]+\.push\.apple\.com|fcm\.googleapis\.com|updates\.push\.services\.mozilla\.com|[\w.-]+\.notify\.windows\.com)$/;
const EXTRA = Deno.env.get("AVISOS_PRUEBA");
const destino = (u: unknown) => { try { const x = new URL(String(u)); return String(u).length < 1000 && (x.protocol === "https:" && !x.port && PERMITIDOS.test(x.hostname) || !!EXTRA && x.origin === EXTRA); } catch { return false; } };

let vk: { publicKey: string; privateKey: string } | null = null;
async function claves() {
  if (vk) return vk;
  const n = webpush.generateVAPIDKeys();
  await sql`insert into ritmo.cfg(k, v) values('vapid', ${sql.json(n)}) on conflict do nothing`;
  return vk = (await sql`select v from ritmo.cfg where k = 'vapid'`)[0].v;
}
async function avisar(id: string, c: string) {
  const v = await claves(), subs = await sql`select endpoint, claves from ritmo.sub where id = ${id}`;
  const r = await Promise.all(subs.map(async (s) => {
    try {
      const q = webpush.generateRequestDetails({ endpoint: s.endpoint, keys: s.claves }, c, { TTL: 43200, urgency: "high", vapidDetails: { subject: ORIGEN.startsWith("https") ? ORIGEN : "https://example.com", ...v } });
      const x = await fetch(q.endpoint, { method: "POST", headers: q.headers as Record<string, string>, body: q.body, redirect: "error", signal: AbortSignal.timeout(8000) });
      await x.body?.cancel();
      if (x.status === 404 || x.status === 410) await sql`delete from ritmo.sub where id = ${id} and endpoint = ${s.endpoint}`;
      return x.ok;
    } catch { return false; }
  }));
  return r.filter(Boolean).length;
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: H });
  if (req.method !== "POST") return res({ e: "metodo" }, 405);
  try {
    const t = await req.text();
    if (t.length > 8000) return res({ e: "tamano" }, 413);
    let m; try { m = JSON.parse(t); } catch { return res({ e: "datos" }, 400); }
    if (m?.a === "clave") return res({ pk: (await claves()).publicKey });
    if (!B(m?.id, 43, 43)) return res({ e: "datos" }, 400);
    const id: string = m.id;
    if (m.a === "leer") {
      const r = await sql`select d, at from ritmo.par where id = ${id}`;
      return r.length ? res({ d: r[0].d, at: r[0].at }) : res({ e: "no" }, 404);
    }
    if (m.a === "suscribir") {
      if (!destino(m.s?.endpoint) || !B(m.s?.keys?.p256dh, 80, 100) || !B(m.s?.keys?.auth, 16, 40)) return res({ e: "datos" }, 400);
      if (!(await sql`select 1 from ritmo.par where id = ${id}`).length) return res({ e: "no" }, 404);
      const n = (await sql`select count(*)::int n from ritmo.sub where id = ${id} and endpoint <> ${m.s.endpoint}`)[0].n;
      if (n >= 4) return res({ e: "limite" }, 429);
      await sql`insert into ritmo.sub(id, endpoint, claves) values(${id}, ${m.s.endpoint}, ${sql.json({ p256dh: m.s.keys.p256dh, auth: m.s.keys.auth })}) on conflict(id, endpoint) do update set claves = excluded.claves`;
      return res({ ok: 1 });
    }
    if (m.a === "salir") { await sql`delete from ritmo.sub where id = ${id} and endpoint = ${String(m.endpoint ?? "")}`; return res({ ok: 1 }); }
    if (!B(m.w, 32, 64)) return res({ e: "datos" }, 400);
    const wh = await hash(m.w);
    if (m.a === "borrar") { await sql`delete from ritmo.par where id = ${id} and wh = ${wh}`; return res({ ok: 1 }); }
    if (m.a === "guardar") {
      if (!B(m.d, 30, 3000) || m.p != null && !B(m.p, 30, 2000)) return res({ e: "datos" }, 400);
      let r = await sql`update ritmo.par set d = ${m.d}, at = now(), avisos = case when dia = current_date then avisos else 0 end, dia = current_date where id = ${id} and wh = ${wh} returning avisos`;
      if (!r.length) {
        if (!m.nuevo) return res({ e: "no" }, 404);
        const c = (await sql`select count(*)::int n, count(*) filter (where creado > now() - interval '1 day')::int h from ritmo.par`)[0];
        if (c.n >= 5000 || c.h >= 200) return res({ e: "limite" }, 429);
        await sql`delete from ritmo.par where at < now() - interval '180 days'`;
        r = await sql`insert into ritmo.par(id, wh, d) values(${id}, ${wh}, ${m.d}) on conflict do nothing returning avisos`;
        if (!r.length) return res({ e: "permiso" }, 403);
      }
      let env = 0, lim = false;
      if (m.p) {
        if (r[0].avisos >= 20) lim = true;
        else { await sql`update ritmo.par set avisos = avisos + 1 where id = ${id}`; env = await avisar(id, m.p); }
      }
      const n = (await sql`select count(*)::int n from ritmo.sub where id = ${id}`)[0].n;
      return res({ ok: 1, n, env, lim });
    }
    return res({ e: "datos" }, 400);
  } catch (e) { console.error(e instanceof Error ? e.message : "error"); return res({ e: "servidor" }, 500); }
});
