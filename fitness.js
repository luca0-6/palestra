/* Dati di Fitness: un comando rapido legge battito e calorie da Salute e li copia come testo.
   Una pagina web non può leggere Salute da sola, quindi il testo si incolla nell'app.
   Forma: BATTITO, una riga per valore, ORE, una data per riga; poi CALORIE e di nuovo ORE. */
window.FITNESS = (() => {
const D = window.DATI, MIN = 60e3, PAUSA = 20 * MIN, MARGINE = 5 * MIN;
const MESI = { gen: 0, jan: 0, feb: 1, mar: 2, apr: 3, mag: 4, may: 4, giu: 5, jun: 5, lug: 6, jul: 6, ago: 7, aug: 7, set: 8, sep: 8, ott: 9, oct: 9, nov: 10, dic: 11, dec: 11 };

/* Le date arrivano come le scrive l'iPhone: "27 dic 2026, 11:43", "27/12/2026, 11:43" oppure ISO. */
function data(r) {
  let a, m, g, q = /(\d{4})-(\d\d)-(\d\d)/.exec(r);
  if (q) [a, m, g] = [+q[1], q[2] - 1, +q[3]];
  else if ((q = /(\d{1,2})[/.](\d{1,2})[/.](\d{4}|\d\d)(?!\d)/.exec(r))) [g, m, a] = [+q[1], q[2] - 1, +q[3] % 100 + 2000];
  else if ((q = /(\d{1,2})\s+([a-z]{3})[a-z]*\.?\s+(\d{4})/i.exec(r))) [g, m, a] = [+q[1], MESI[q[2].toLowerCase()], +q[3]];
  else return null;
  const o = /(\d{1,2})[:.](\d\d)(?:[:.](\d\d))?\s*([ap]\.?m)?/i.exec(r.slice(q.index + q[0].length));
  if (!o || m === undefined) return null;
  const h = o[4] ? +o[1] % 12 + (/p/i.test(o[4]) ? 12 : 0) : +o[1], t = new Date(a, m, g, h, +o[2], +(o[3] || 0)).getTime();
  return Number.isFinite(t) ? t : null;
}
const valore = r => { const q = /\d+(?:[.,]\d+)?/.exec(r); return q ? parseFloat(q[0].replace(',', '.')) : null; };

function leggi(testo) {
  const p = { BATTITO: [[], []], CALORIE: [[], []] }; let dove = null, col = 0;
  for (const riga of String(testo).split(/\r?\n/)) {
    const r = riga.trim(), T = r.toUpperCase().replace(/:$/, '');
    if (!r) continue;
    if (p[T]) { dove = p[T]; col = 0; } else if (T === 'ORE') col = 1; else if (dove) dove[col].push(r);
  }
  const unisci = ([v, o]) => v.length !== o.length ? null : v.map((x, i) => ({ v: valore(x), t: data(o[i]) })).filter(x => x.v !== null && x.t !== null).sort((a, b) => a.t - b.t);
  return { battito: unisci(p.BATTITO), calorie: unisci(p.CALORIE) };
}

/* Le AirPods misurano il battito solo durante l'allenamento: misure vicine fra loro sono lo stesso allenamento. */
function gruppi(b) {
  const o = [];
  for (const x of b) { const u = o[o.length - 1]; if (u && x.t - u[u.length - 1].t <= PAUSA) u.push(x); else o.push([x]); }
  return o;
}
const inizio = g => g[0].t, termine = g => g[g.length - 1].t;

/* Restituisce { errore } oppure { giorni: [date aggiornate], senza: [date con battito ma senza allenamento segnato] }. */
function incolla(testo) {
  const { battito, calorie } = leggi(testo);
  if (!battito || !calorie) return { errore: 'righe' };
  const b = battito.filter(x => x.v >= 30 && x.v <= 240);
  if (!b.length) return { errore: 'vuoto' };
  const tutti = gruppi(b), giorni = [], usati = new Set();
  for (const k of Object.keys(D.st.sess).sort()) {
    const s = D.st.sess[k], ore = Object.values(D.tutte(s)).flat().filter(z => z && z.t).map(z => z.t);
    let g = [];
    if (ore.length) { const da = Math.min(...ore) - MARGINE, a = Math.max(...ore) + MARGINE; g = tutti.filter(x => termine(x) >= da && inizio(x) <= a); }
    if (!g.length) g = tutti.filter(x => D.iso(new Date(inizio(x))) === k && !usati.has(x)).sort((x, y) => termine(y) - inizio(y) - termine(x) + inizio(x)).slice(0, 1);
    const q = g.flat().sort((x, y) => x.t - y.t);
    if (!q.length || termine(q) - inizio(q) < 5 * MIN) continue;
    g.forEach(x => usati.add(x));
    /* Salute può dare medie di circa 5 minuti invece delle singole misure: l'ultima finisce dopo il suo orario
       (si conta mezzo intervallo) e il battito massimo vero non si può conoscere. */
    const salti = q.slice(1).map((x, i) => x.t - q[i].t).sort((x, y) => x - y), passo = salti[salti.length >> 1], medie = passo >= 3 * MIN;
    const da = inizio(q), a = termine(q) + (medie ? Math.round(Math.min(passo, PAUSA) / 2) : 0), c = calorie.filter(x => x.t >= da - 2 * MIN && x.t <= a + 2 * MIN), v = q.map(x => x.v);
    const f = { da, a, bpm: Math.round(v.reduce((x, y) => x + y, 0) / v.length), max: Math.round(Math.max(...v)), kcal: c.length ? Math.round(c.reduce((x, y) => x + y.v, 0)) : null };
    if (medie) f.medie = true;
    /* il comando può aver tagliato il giorno più vecchio: non si sostituisce un dato più completo */
    if (s.f && s.f.a - s.f.da > a - da + MIN) continue;
    s.f = f; giorni.push(k);
  }
  const senza = [...new Set(tutti.filter(x => !usati.has(x) && termine(x) - inizio(x) >= 5 * MIN).map(x => D.iso(new Date(inizio(x)))))].filter(k => !D.st.sess[k]);
  return { giorni, senza };
}
return { incolla, data };
})();
