/* Archivio dell'app: tutto resta sul dispositivo.
   sess[data] = { g: giorno della scheda, m: momento, u: ultimo aggiornamento, auto, s: { esercizio: [ {kg, r, t} | null ] }, f }
   f = dati di Fitness: { da, a, bpm, max, kcal, medie: true se max è la media più alta di 5 minuti }, solo se incollati.
   noti[esercizio] = kg conosciuti ma senza data (dalle versioni precedenti). */
window.DATI = (() => {
const { LIB, GIORNI, slug } = window.ESERCIZI;
const CHIAVE = 'palestra', MOMENTI = ['Mattina', 'Pomeriggio', 'Sera'], ID = /^[a-z0-9-]{1,50}$/;
const vuoto = () => ({ v: 2, sess: {}, noti: {}, prog: [null, null, null], custom: {}, meta: 3, copia: 0 });

const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const giorno = k => { const [a, b, c] = k.split('-').map(Number); return new Date(a, b - 1, c); };
const oggi = () => iso(new Date());
const dataOk = k => /^\d{4}-\d\d-\d\d$/.test(k) && iso(giorno(k)) === k && k >= '2020-01-01' && k <= oggi();
const numero = (v, max) => { const n = typeof v === 'number' ? v : parseFloat(String(v ?? '').trim().replace(',', '.')); return Number.isFinite(n) && n >= 0 && n <= max ? Math.round(n * 100) / 100 : null; };
const intero = (v, min, max, d) => { const n = numero(v, max); return n === null || n < min ? d : Math.round(n); };
const oggetto = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {};

/* Ogni dato che entra, dal telefono o da una copia, passa da qui: ciò che non è valido viene scartato. */
const pulisciFit = x => {
  const f = { da: numero(x.da, 1e14), a: numero(x.a, 1e14), bpm: numero(x.bpm, 240), max: numero(x.max, 240), kcal: numero(x.kcal, 20000) };
  if (x.medie) f.medie = true;
  return f.da && f.a > f.da && f.bpm && f.max ? f : null;
};
const pulisciSess = x => {
  x = oggetto(x);
  const s = {};
  for (const [id, a] of Object.entries(oggetto(x.s))) {
    if (!ID.test(id) || !Array.isArray(a)) continue;
    const r = a.slice(0, 12).map(z => z && typeof z === 'object' ? { kg: numero(z.kg, 999), r: numero(z.r, 999), t: numero(z.t, 1e14) || 0 } : null);
    if (r.some(Boolean)) s[id] = r;
  }
  const f = pulisciFit(oggetto(x.f));
  return { ...(f && { f }), g: [1, 2, 3].includes(+x.g) ? +x.g : null, m: MOMENTI.includes(x.m) ? x.m : null, u: numero(x.u, 1e14) || 0, auto: !!x.auto, s };
};
const pulisci = x => {
  x = oggetto(x);
  const o = vuoto();
  for (const [k, v] of Object.entries(oggetto(x.sess))) if (dataOk(k)) o.sess[k] = pulisciSess(v);
  for (const [k, v] of Object.entries(oggetto(x.noti))) { const n = numero(v, 999); if (ID.test(k) && n !== null) o.noti[k] = n; }
  for (const [k, v] of Object.entries(oggetto(x.custom))) if (ID.test(k) && !LIB[k] && v && typeof v.n === 'string' && v.n.trim()) o.custom[k] = { n: v.n.trim().slice(0, 40) };
  if (Array.isArray(x.prog)) for (let d = 0; d < 3; d++) if (Array.isArray(x.prog[d])) {
    const visti = new Set();
    o.prog[d] = x.prog[d].filter(e => e && (LIB[e.id] || o.custom[e.id]) && !visti.has(e.id) && visti.add(e.id)).slice(0, 30)
      .map(e => ({ id: e.id, serie: intero(e.serie, 1, 10, 2), reps: intero(e.reps, 1, 100, 10), rec: intero(e.rec, 0, 600, 90) }));
  }
  o.meta = intero(x.meta, 1, 7, 3);
  o.copia = numero(x.copia, 1e14) || 0;
  return o;
};

let salva_ok = true, st = vuoto();
const carica = () => {
  let t = null;
  try { t = localStorage.getItem(CHIAVE); } catch (e) { salva_ok = false; }
  if (!t) { st = vuoto(); return; }
  try { st = pulisci(JSON.parse(t)); }
  catch (e) { try { localStorage.setItem(CHIAVE + '-rovinato', t); } catch (e2) {} st = vuoto(); }
};
const salva = () => { try { localStorage.setItem(CHIAVE, JSON.stringify(st)); salva_ok = true; } catch (e) { salva_ok = false; } return salva_ok; };
carica();

/* Un allenamento iniziato prima di mezzanotte continua sulla sua data. */
const corrente = () => { const t = oggi(); if (st.sess[t]) return t; const k = Object.keys(st.sess).sort().pop(); return k && Date.now() - st.sess[k].u < 5 * 3600e3 && Object.keys(st.sess[k].s).length ? k : t; };
const momento = () => { const h = new Date().getHours(); return MOMENTI[h < 13 ? 0 : h < 18 ? 1 : 2]; };
const scheda = d => st.prog[d] || GIORNI[d];
const modificaScheda = d => st.prog[d] || (st.prog[d] = GIORNI[d].map(x => ({ ...x })));
const info = id => LIB[id] || { id, n: st.custom[id] ? st.custom[id].n : id, solo: true, mus: [], st: [], er: [], mac: '' };
/* Volte precedenti di un esercizio, dalla più recente. */
const storia = (id, prima) => Object.keys(st.sess).filter(k => (!prima || k < prima) && st.sess[k].s[id]).sort().reverse().map(k => ({ k, serie: st.sess[k].s[id].filter(Boolean) }));

/* ---------- Copie ---------- */
/* Formato 1: le vecchie pagine "Scheda total body" e "Diario palestra", con i kg salvati per posizione. */
const daVecchio = b => {
  const o = vuoto();
  for (const [k, v] of Object.entries(oggetto(b.giorni))) if (dataOk(k)) o.sess[k] = pulisciSess({ g: v && v.giorno, m: v && v.momento });
  for (const [k, v] of Object.entries(oggetto(b.kg))) {
    const q = /^g([1-3])kg(\d{1,2})$/.exec(k), e = q && GIORNI[q[1] - 1][+q[2]];
    if (!e || !v) continue;
    const metti = (data, val) => {
      const kg = numero(val, 999);
      if (kg === null) return;
      if (o.sess[data]) { const s = o.sess[data].s; if (!s[e.id]) s[e.id] = [{ kg, r: null, t: 0 }]; } else o.noti[e.id] = kg;
    };
    const h = (Array.isArray(v.h) ? v.h : []).filter(z => z && z.v);
    if (h.some(z => z.d)) h.forEach(z => metti(z.d, z.v));
    else metti(Object.keys(o.sess).filter(d => o.sess[d].g === +q[1]).sort().pop(), v.v);
  }
  return o;
};
const importa = testo => {
  let b; try { b = JSON.parse(testo); } catch (e) { return null; }
  if (!b || b.app !== 'palestra' || ![1, 2].includes(b.v)) return null;
  const n = b.v === 1 ? daVecchio(b) : pulisci(b), esito = { giorni: 0, pesi: 0 };
  for (const k in n.sess) {
    const c = n.sess[k], q = st.sess[k];
    if (!q) { st.sess[k] = c; esito.giorni++; esito.pesi += Object.keys(c.s).length; continue; }
    q.g = q.g || c.g; q.m = q.m || c.m; if (!q.f && c.f) q.f = c.f;
    for (const id in c.s) if (!q.s[id]) { q.s[id] = c.s[id]; esito.pesi++; }
  }
  for (const id in n.noti) if (st.noti[id] === undefined) { st.noti[id] = n.noti[id]; esito.pesi++; }
  for (const id in n.custom) if (!st.custom[id]) st.custom[id] = n.custom[id];
  n.prog.forEach((p, d) => { if (p && !st.prog[d]) st.prog[d] = p; });
  salva();
  return esito;
};
const esporta = () => JSON.stringify({ app: 'palestra', ...st });

return { get st() { return st; }, get ok() { return salva_ok; }, salva, carica, corrente, momento, scheda, modificaScheda, info, storia, importa, esporta, iso, giorno, oggi, numero, intero, slug, MOMENTI, CHIAVE };
})();
