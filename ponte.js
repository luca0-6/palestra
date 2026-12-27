/* Collegamento facoltativo con il widget, attraverso il foglio Google.
   Si confrontano le presenze dell'app con "visti", cioè il foglio com'era all'ultimo scambio:
   ciò che è cambiato qui viene scritto nel foglio, ciò che è cambiato là arriva nell'app.
   L'indirizzo resta solo su questo dispositivo e non entra nelle copie. */
window.PONTE = (() => {
const D = window.DATI, CHIAVE = 'palestra-ponte';
const INDIRIZZO = /^https:\/\/script\.google\.com\/(a\/macros\/[\w.-]+|macros)\/s\/[\w-]+\/exec$/;
let p = { url: '', visti: null, date: null, ora: 0 }, stato = '', inCorso = null, attesa, avvisa = () => {};
try { p = { ...p, ...JSON.parse(localStorage.getItem(CHIAVE) || '{}') }; } catch (e) {}
const tieni = () => { try { localStorage.setItem(CHIAVE, JSON.stringify(p)); } catch (e) {} };

const uguali = (a, b) => !a && !b || !!a && !!b && a.g === b.g && a.m === b.m;
const mappa = () => { const o = {}; for (const [k, x] of Object.entries(D.st.sess)) if (!p.date || (k >= p.date[0] && k <= p.date[1])) o[k] = { g: x.g, m: x.m }; return o; };
const differenze = (io, visti) => { const o = {}; for (const k of new Set([...Object.keys(io), ...Object.keys(visti)])) if (!uguali(io[k], visti[k])) o[k] = io[k] || null; return o; };

async function chiama(scrivi) {
  let r;
  /* testo semplice: con JSON il browser farebbe una richiesta preliminare che Apps Script non accetta */
  try { r = await fetch(p.url, { method: 'POST', body: JSON.stringify({ scrivi }), credentials: 'omit', signal: AbortSignal.timeout ? AbortSignal.timeout(20000) : undefined }); }
  catch (e) { throw navigator.onLine ? 'bloccato' : 'rete'; }
  let j; try { j = await r.json(); } catch (e) { throw 'accesso'; }
  if (!j || !j.ok || !j.giorni) throw j && j.errore === 'foglio' ? 'foglio' : 'script';
  return j;
}

/* Porta nell'app ciò che è cambiato nel foglio. "prima" = le presenze dell'app quando è partita la richiesta. */
function unisci(foglio, prima, primaVolta) {
  let cambiato = false;
  const S = D.st.sess, ora = mappa();
  for (const k of new Set([...Object.keys(ora), ...Object.keys(foglio)])) {
    if (k > D.oggi() || !uguali(ora[k], prima[k])) continue;      /* cambiato nel frattempo: parte al giro dopo */
    const f = foglio[k];
    if (f && !S[k]) { S[k] = { g: f.g, m: f.m, u: 0, auto: false, s: {} }; cambiato = true; }
    else if (f && !uguali(f, ora[k])) {
      const n = primaVolta ? { g: S[k].g || f.g, m: S[k].m || f.m } : f;
      if (!uguali(n, ora[k])) { S[k].g = n.g; S[k].m = n.m; cambiato = true; }
    }
    /* tolto dal widget: si toglie anche qui, ma mai se contiene serie registrate */
    else if (!f && S[k] && !primaVolta && p.visti[k] && !Object.keys(D.tutte(S[k])).length) { delete S[k]; cambiato = true; }
  }
  return cambiato;
}

async function scambia() {
  let cambiato = false;
  try {
    for (let giro = 0; giro < 4; giro++) {
      const url = p.url, primaVolta = !p.visti, prima = mappa(), scrivi = primaVolta ? {} : differenze(prima, p.visti);
      if (giro && !Object.keys(scrivi).length) break;
      const r = await chiama(scrivi);
      if (p.url !== url) return;
      const foglio = {};
      for (const [k, x] of Object.entries(r.giorni)) if (/^\d{4}-\d\d-\d\d$/.test(k)) foglio[k] = { g: [1, 2, 3].includes(x.g) ? x.g : null, m: D.MOMENTI.includes(x.m) ? x.m : null };
      if (Array.isArray(r.date)) p.date = r.date.map(String);
      if (unisci(foglio, prima, primaVolta)) { cambiato = true; D.salva(); }
      p.visti = foglio; p.ora = Date.now(); tieni();
    }
    stato = 'ok';
  } catch (e) { stato = typeof e === 'string' ? e : 'script'; }
  avvisa(cambiato);
}
const aggiorna = () => p.url ? inCorso || (inCorso = scambia().finally(() => { inCorso = null; })) : Promise.resolve();
/* Da chiamare a ogni salvataggio: aspetta un attimo, così più tocchi diventano una sola richiesta. */
const presto = () => { if (!p.url) return; clearTimeout(attesa); attesa = setTimeout(async () => { if (inCorso) await inCorso; if (!p.visti || Object.keys(differenze(mappa(), p.visti)).length) aggiorna(); }, 1500); };

return {
  get url() { return p.url; }, get stato() { return stato; }, get ora() { return p.ora; },
  get daInviare() { return p.visti ? Object.keys(differenze(mappa(), p.visti)).length : 0; },
  aggiorna, presto, ascolta(f) { avvisa = f; },
  async collega(u) { u = u.trim(); if (!INDIRIZZO.test(u)) return false; p = { url: u, visti: null, date: null, ora: 0 }; tieni(); if (inCorso) await inCorso; await aggiorna(); return true; },
  scollega() { p = { url: '', visti: null, date: null, ora: 0 }; stato = ''; tieni(); }
};
})();
