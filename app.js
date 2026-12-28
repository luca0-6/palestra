(() => {
const { GIORNI, FRONT, SIDE, BODY, ACC, L, C } = window.ESERCIZI, D = window.DATI, W = window.PONTE;
const $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = (k, o) => D.giorno(k).toLocaleDateString('it-IT', o), LUNGA = { weekday: 'long', day: 'numeric', month: 'long' }, CORTA = { day: 'numeric', month: 'short' };
const it = n => String(n).replace('.', ',');
const piu = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n), lunedi = d => piu(d, -((d.getDay() + 6) % 7));
const calmo = matchMedia('(prefers-reduced-motion: reduce)').matches;
const installata = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;

$('fit-go').hidden = !/iPhone/.test(navigator.userAgent);   /* Comandi Rapidi e Fitness: solo sull'iPhone */

/* ---------- Avvisi ---------- */
let avvisoT, avvisoF = null;
const avviso = (t, f, l, resta) => {
  $('mx').textContent = t; avvisoF = f || null; $('un').hidden = !f; $('un').textContent = l || 'Annulla'; $('msg').hidden = false;
  clearTimeout(avvisoT); if (!resta) avvisoT = setTimeout(() => $('msg').hidden = true, 7000);
};
$('un').onclick = () => { $('msg').hidden = true; if (avvisoF) avvisoF(); };
const scrive = e => e.target.matches && e.target.matches('input,textarea');
addEventListener('focusin', e => { if (scrive(e)) document.body.classList.add('typing'); });
addEventListener('focusout', () => document.body.classList.remove('typing'));
const salva = () => { W.presto(); if (!D.salva()) avviso('Il telefono non riesce a salvare i dati. Esporta subito una copia dal Diario.', null, '', true); };

/* ---------- Allenamento: animazione ---------- */
const PERIODO = 3.6, RIP = 6, DURATA = PERIODO * RIP;
let day = 0, cur = 0, el = 0, playing = true, speed = calmo ? .5 : 1, visibile = true, ora = {};
const voce = () => D.scheda(day)[cur], es = () => D.info(voce().id);

function fase(u, ecc) {
  const x = u * PERIODO, e = v => (1 - Math.cos(Math.PI * v)) / 2;
  if (ecc) { if (x < 1.8) return [e(x / 1.8), -1]; if (x < 2) return [1, -1]; if (x < 3.2) return [1 - e((x - 2) / 1.2), 1]; return [0, 0]; }
  if (x < 1.2) return [e(x / 1.2), 1]; if (x < 1.6) return [1, 0]; if (x < 3.4) return [1 - e((x - 1.6) / 1.8), -1]; return [0, 0];
}
function posa(k, t, rep) {
  if (typeof k === 'function') return k(t, rep);
  const n = k.length - 1, s = Math.min(t * n, n - 1e-6), i = Math.floor(s), f = s - i, a = k[i], b = k[i + 1], P = {};
  for (const q in a) P[q] = [a[q][0] + (b[q][0] - a[q][0]) * f, a[q][1] + (b[q][1] - a[q][1]) * f];
  return P;
}
function figura(P, ossa) {
  let s = '';
  for (const b of ossa) {
    const w = b[b.length - 1], pts = b.slice(0, -1).map(q => P[q]).filter(Boolean);
    if (pts.length > 1) s += `<polyline points="${pts.map(p => p.join(',')).join(' ')}" fill="none" stroke="${BODY}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  if (P.f && P.a) s += L(P.a[0], P.a[1], P.f[0], P.f[1], 10, '#1d2024');
  return s + C(P.h[0], P.h[1], 13, BODY);
}
const SFONDO = '<rect width="400" height="300" fill="url(#bg)"/><rect y="276" width="400" height="24" fill="#141619"/><line x1="0" y1="276" x2="400" y2="276" stroke="#454a51" stroke-width="2"/>';
const metti = (id, v, f) => { if (ora[id] !== v) { ora[id] = v; f ? f(v) : $(id).textContent = v; } };
/* Video dell'esercizio, se c'è: prende il posto della figura. Se non si carica torna l'animazione. */
let rotto = false;
const media = tipo => { const m = (window.MEDIA || {})[voce().id]; return m && m[tipo] ? `media/${voce().id}.${tipo === 'video' ? 'mp4' : 'jpg'}?v=${m[tipo]}` : ''; };
const film = () => !rotto && !!media('video');
function scena() {
  const v = $('vi'), f = film(), solo = !!es().solo, src = f ? media('video') : '';
  if ((v.getAttribute('src') || '') !== src) { if (src) v.src = src; else v.removeAttribute('src'); v.load(); }
  v.hidden = !f; $('st').toggleAttribute('hidden', solo || f); $('hw').hidden = solo || f;
  muovi();
}
function muovi() {
  const v = $('vi'), vai = film() && playing && visibile && !$('vt').hidden && !document.hidden;
  if (v.playbackRate !== speed) v.defaultPlaybackRate = v.playbackRate = speed;
  if (vai && v.paused) v.play().catch(e => { if (e.name === 'NotAllowedError') { playing = false; icona(); } });   /* risparmio energetico: si parte col tasto */
  else if (!vai && !v.paused) v.pause();
}
$('vi').onerror = () => { if (!$('vi').getAttribute('src')) return; rotto = true; ora = {}; scena(); disegna(); };
$('fo').onerror = () => { $('fo').hidden = true; };

function disegna() {
  const x = es(); if (x.solo) return;
  if (film()) { const v = $('vi'); metti('hr', 'Animazione 3D'); passi(x); return barra(v.duration ? v.currentTime / v.duration : 0, v.currentTime); }
  const rep = Math.floor(el / PERIODO), [t, dir] = fase((el % PERIODO) / PERIODO, x.ecc), P = posa(x.k, t, rep);
  const luce = x.g(P).map(g => `<circle cx="${g[0]}" cy="${g[1]}" r="${8 + t * 4}" fill="${ACC}" opacity="${.25 + t * .5}"/>`).join('');
  $('mosso').innerHTML = x.d(P, t) + figura(P, x.bones || (x.front ? FRONT : SIDE)) + (x.post ? x.post(P) : '') + luce;
  metti('hr', `Ripetizione ${Math.min(rep + 1, RIP)} di ${RIP}${x.view ? ' · ' + x.view : ''}`);
  metti('hw', dir > 0 ? x.up : dir < 0 ? (x.down || 'Ritorno lento · inspira') : (t > .5 ? 'Tieni' : 'Pronto'));
  metti('go', dir > 0 ? 'go' : '', v => $('hw').className = v);
  passi(x); barra(el / DURATA, el);
}
function passi(x) {
  metti('passo', Math.min(x.st.length - 1, Math.floor(el / DURATA * x.st.length)), n => {
    [...$('cap').children].forEach((c, i) => c.classList.toggle('on', i === n));
    [...$('steps').children].forEach((c, i) => c.classList.toggle('on', i === n));
  });
}
function barra(q, sec) {
  $('pf').style.transform = `scaleX(${q})`;
  const s = Math.floor(sec); metti('tm', `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`);
}
/* 30 fotogrammi al secondo bastano, e fuori schermo l'animazione si ferma: meno batteria. */
let ultimo = performance.now();
function ciclo(t) {
  requestAnimationFrame(ciclo);
  const dt = t - ultimo; if (dt < 30) return; ultimo = t;
  muovi();
  if (playing && visibile && !$('vt').hidden && !es().solo) { el = (el + Math.min(.1, dt / 1e3) * speed) % DURATA; disegna(); }
}
if ('IntersectionObserver' in window) new IntersectionObserver(q => { visibile = q[q.length - 1].isIntersecting; }).observe($('scr'));

/* ---------- Allenamento: esercizio ---------- */
let bozze = {}, extra = 0;
const fatteDi = (id, k = D.corrente()) => D.serieDi(D.st.sess[k], id, day)[id] || [];   /* solo quelle del giorno aperto */
const nSerie = (id, k) => fatteDi(id, k).filter(Boolean).length;
function apri(i) {
  const lista = D.scheda(day); cur = Math.max(0, Math.min(i, lista.length - 1)); el = 0; ora = {}; rotto = false; bozze = {}; extra = 0;
  const x = es(), v = voce();
  $('nm').textContent = `${cur + 1}. ${x.n}`; $('hn').textContent = x.n;
  $('meta').innerHTML = `<span class="pill hot">${v.serie}×${v.reps}</span>` + x.mus.map(q => `<span class="pill">${esc(q)}</span>`).join('');
  $('noan').hidden = !x.solo; $('testi').hidden = !!x.solo; $('cap').hidden = !!x.solo;
  ['play', 'prog', 'tm', 'slow'].forEach(q => $(q).hidden = !!x.solo);
  $('mac').textContent = x.mac;
  const foto = media('foto'); $('fo').hidden = !foto; if (foto) { $('fo').alt = `${x.n}: il macchinario della tua palestra`; $('fo').src = foto; } else $('fo').removeAttribute('src');
  $('steps').innerHTML = x.st.map(s => `<li>${esc(s)}</li>`).join(''); $('cap').innerHTML = x.st.map(s => `<span>${esc(s)}</span>`).join(''); $('err').innerHTML = x.er.map(s => `<li>${esc(s)}</li>`).join('');
  $('yt').href = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(x.yt || x.n + ' esecuzione corretta palestra');
  $('o-s').value = v.serie; $('o-r').value = v.reps; $('o-t').value = v.rec;
  $('hr').textContent = ''; $('vi').currentTime = 0; scena();
  if (!x.solo) { $('fermo').innerHTML = (x.top ? '<rect width="400" height="300" fill="#262a30"/>' : SFONDO) + x.m(); disegna(); }
  serie(); elenco();
}

/* Valori proposti: ciò che hai scritto, poi la serie appena fatta, poi la volta precedente. */
function proposta(id, j) {
  const k = D.corrente(), fatte = fatteDi(id, k), prec = D.storia(id, k)[0], v = voce(), b = bozze[j] || {};
  const scorsa = prec && (prec.serie[j] || prec.serie[prec.serie.length - 1]);
  let kg = b.kg; for (let q = j - 1; kg === undefined && q >= 0; q--) { if (bozze[q] && bozze[q].kg !== undefined) kg = bozze[q].kg; else if (fatte[q]) kg = fatte[q].kg === null ? '' : it(fatte[q].kg); }
  if (kg === undefined) { const n = scorsa && scorsa.kg !== null ? scorsa.kg : D.st.noti[id]; kg = n === undefined ? '' : it(n); }
  return { kg, r: b.r !== undefined ? b.r : String(scorsa && scorsa.r ? scorsa.r : v.reps) };
}
/* "27 kg, 2×15"; con ripetizioni diverse "27 kg, 1×15 + 1×12"; con pesi diversi "25 kg, 1×15 · 27 kg, 1×12". */
const testoSerie = a => {
  if (a.every(z => z.r === null)) { const kg = a.map(z => z.kg).filter(q => q !== null); return kg.length ? it(Math.max(...kg)) + ' kg' : ''; }
  const pesi = [];
  for (const z of a) {
    let p = pesi[pesi.length - 1]; if (!p || p.kg !== z.kg) pesi.push(p = { kg: z.kg, rip: [] });
    const u = p.rip[p.rip.length - 1]; if (u && u.r === z.r) u.n++; else p.rip.push({ r: z.r, n: 1 });
  }
  return pesi.map(p => (p.kg === null ? '' : it(p.kg) + ' kg, ') + p.rip.map(q => `${q.n}×${q.r === null ? '?' : q.r}`).join(' + ')).join(' · ');
};

function serie() {
  const v = voce(), x = es(), k = D.corrente(), fatte = fatteDi(v.id, k), n = Math.min(12, Math.max(v.serie, fatte.length) + extra), nokg = x.free ? ' nokg' : '';
  let h = `<div class="setrow head${nokg}"><span></span>${x.free ? '' : `<span style="text-align:center">${x.assistito ? 'kg di aiuto' : 'kg'}</span>`}<span style="text-align:center">${x.perBraccio ? 'rip. per braccio' : 'ripetizioni'}</span><span></span></div>`;
  for (let j = 0; j < n; j++) {
    const f = fatte[j], p = f ? { kg: f.kg === null ? '' : it(f.kg), r: f.r === null ? '' : f.r } : proposta(v.id, j);
    h += `<div class="setrow${nokg}${f ? ' ok' : ''}" data-j="${j}"><b>${j + 1}</b>${x.free ? '' : `<input data-f="kg" inputmode="decimal" enterkeyhint="done" autocomplete="off" maxlength="6" aria-label="Kg, serie ${j + 1}" value="${esc(p.kg)}">`}<input data-f="r" inputmode="numeric" enterkeyhint="done" autocomplete="off" maxlength="3" aria-label="Ripetizioni, serie ${j + 1}" value="${esc(p.r)}"><button aria-pressed="${!!f}" aria-label="Serie ${j + 1} ${f ? 'fatta' : 'da fare'}">✓</button></div>`;
  }
  $('sets').innerHTML = h; $('s-add').disabled = n >= 12; $('s-next').hidden = cur + 1 >= D.scheda(day).length;
  const st = D.storia(v.id, k), u = st[0]; let t = '', su = false;
  if (u) {
    t = `L'ultima volta (${fmt(u.k, CORTA)}): ${testoSerie(u.serie)}.`;
    const kg = u.serie.map(z => z.kg);
    if (!x.free && u.serie.length >= v.serie && u.serie.every(z => z.r !== null && z.r >= v.reps && z.kg !== null) && kg.every(q => q === kg[0])) { su = true; t += x.assistito ? ' Hai chiuso tutte le ripetizioni: prova a togliere un po\' di aiuto.' : ' Hai chiuso tutte le ripetizioni: prova ad aumentare un po\' il peso.'; }
  } else if (D.st.noti[v.id] !== undefined) t = `Peso già usato: ${it(D.st.noti[v.id])} kg.`;
  else t = x.free ? 'Segna le ripetizioni di ogni serie.' : 'Prima volta: scegli un peso con cui chiudi le ripetizioni lasciandone 1 o 2 di riserva.';
  if (x.assistito) t += ' Qui più kg significano più aiuto.';
  $('hint').textContent = t; $('hint').className = 'hint' + (su ? ' up' : '');
}
/* Nell'elenco solo il peso: le ripetizioni si confonderebbero con quelle previste, scritte accanto al nome. */
const soloKg = a => { const kg = [...new Set(a.map(z => z.kg).filter(q => q !== null))]; return kg.length ? kg.map(it).join(' / ') + ' kg' : ''; };
function elenco() {
  const l = D.scheda(day), k = D.corrente();
  $('ch').textContent = `Esercizi del giorno ${day + 1}`;
  $('list').innerHTML = l.map((e, i) => { const n = nSerie(e.id, k), x = D.info(e.id), u = D.storia(e.id)[0], prima = u ? soloKg(u.serie) : D.st.noti[e.id] !== undefined ? it(D.st.noti[e.id]) + ' kg' : '', fatto = n ? soloKg(fatteDi(e.id, k).filter(Boolean)) : '', kg = n ? fatto && 'Oggi: ' + fatto : prima && 'Ultima volta: ' + prima;
    return `<button data-i="${i}" class="${i === cur ? 'on' : ''}"><b>${i + 1}</b><span>${esc(x.n)}<small> · ${e.serie}×${e.reps}</small><small class="w">${esc(kg)}</small></span>${n ? `<em class="${n >= e.serie ? 'ok' : ''}">${n >= e.serie ? 'Fatto' : n + ' di ' + e.serie}</em>` : ''}</button>`; }).join('');
  const s = D.st.sess[k], fatti = l.filter(e => nSerie(e.id, k) >= e.serie).length;
  $('t-sub').textContent = s && (fatti || !s.g || s.g === day + 1) && Object.keys(D.tutte(s)).length ? `Oggi: ${fatti} di ${l.length} esercizi completati.` : 'Segna ogni serie: recupero e diario partono da soli.';
}
function spunta(j) {
  const v = voce(), x = es(), k = D.corrente(), riga = $('sets').querySelector(`[data-j="${j}"]`), leggi = f => { const i = riga.querySelector(`[data-f="${f}"]`); return i ? i.value : null; };
  let s = D.st.sess[k];
  const q = D.serieDi(s, v.id, day);
  if (q[v.id] && q[v.id][j]) {
    bozze[j] = { kg: x.free ? undefined : leggi('kg'), r: leggi('r') };
    const a = q[v.id]; a[j] = null; while (a.length && !a[a.length - 1]) a.pop();
    if (!a.length) delete q[v.id];
    D.riordina(s);
    if (s.auto && !Object.keys(D.tutte(s)).length) delete D.st.sess[k];
    salva(); serie(); elenco(); return;
  }
  const kg = x.free ? null : D.numero(leggi('kg'), 999), r = D.numero(leggi('r'), 999);
  if (r === null || (!x.free && kg === null && leggi('kg').trim())) { avviso('Controlla i numeri di questa serie.'); return; }
  const nuova = !s;
  if (!s) s = D.st.sess[k] = { g: day + 1, m: D.momento(), u: 0, auto: true, s: {} };
  if (!s.g) D.cambiaGiorno(s, day + 1);
  const c = D.serieDi(s, v.id, day, true), a = c[v.id] || (c[v.id] = []); while (a.length < j) a.push(null);
  a[j] = { kg, r, t: Date.now() }; s.u = Date.now(); delete bozze[j];
  salva(); serie(); elenco();
  const n = nSerie(v.id, k), prossimo = D.scheda(day)[cur + 1];
  if (n < v.serie || prossimo) recupera(v.rec, n < v.serie ? `Serie ${n + 1}` : D.info(prossimo.id).n);
  if (nuova) avviso(`Presenza segnata nel diario: Giorno ${day + 1}.`, () => { delete D.st.sess[k]; salva(); fermaRecupero(); serie(); elenco(); });
  else if (!prossimo && n >= v.serie) avviso('Ultimo esercizio finito. Ora 10 minuti di cardio.');
}
$('sets').addEventListener('input', e => {
  const i = e.target, j = +i.parentNode.dataset.j, f = i.dataset.f, a = fatteDi(voce().id);
  if (a && a[j]) { const n = D.numero(i.value, 999); if (n !== null || (f === 'kg' && !i.value.trim())) { a[j][f] = n; salva(); } return; }
  bozze[j] = { ...bozze[j], [f]: i.value };
  /* un nuovo peso vale anche per le serie successive non ancora fatte */
  if (f === 'kg') [...$('sets').querySelectorAll('[data-j]')].forEach(r => { const q = +r.dataset.j; if (q > j && !(a && a[q]) && !(bozze[q] && bozze[q].kg !== undefined)) r.querySelector('[data-f=kg]').value = i.value; });
});
$('sets').addEventListener('focusin', e => { if (e.target.select) setTimeout(() => { try { e.target.setSelectionRange(0, 9); } catch (x) {} }, 0); });
$('sets').addEventListener('keydown', e => { if (e.key === 'Enter') e.target.blur(); });
$('sets').addEventListener('focusout', () => elenco());
$('sets').onclick = e => { const b = e.target.closest('button'); if (b) spunta(+b.parentNode.dataset.j); };
$('s-add').onclick = () => { extra++; serie(); };
$('s-next').onclick = () => { apri(cur + 1); inAlto(); };
[['o-s', 'serie', 1, 10], ['o-r', 'reps', 1, 100], ['o-t', 'rec', 0, 600]].forEach(([id, c, min, max]) => {
  $(id).onchange = e => { const id0 = voce().id, x = D.modificaScheda(day).find(q => q.id === id0); x[c] = D.intero(e.target.value, min, max, x[c]); e.target.value = x[c]; salva(); $('meta').firstChild.textContent = `${x.serie}×${x.reps}`; serie(); elenco(); };
  $(id).onkeydown = e => { if (e.key === 'Enter') e.target.blur(); };
});

/* ---------- Recupero: si basa sull'orologio, quindi resta giusto anche se il telefono si blocca ---------- */
const REC = 'palestra-recupero', ls = (v) => { try { if (v === undefined) return +localStorage.getItem(REC) || 0; localStorage.setItem(REC, v); } catch (e) { return 0; } };
let fine = ls(), dopo = '', audio = null, blocco = null, suonato = false;
const sveglio = async on => { try { if (on && !blocco && navigator.wakeLock) { blocco = await navigator.wakeLock.request('screen'); blocco.addEventListener('release', () => blocco = null); } else if (!on && blocco) await blocco.release(); } catch (e) { blocco = null; } };
const suona = () => { try { [0, .25, .5].forEach(d => { const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + d; o.frequency.value = 880; g.gain.setValueAtTime(.25, t); g.gain.exponentialRampToValueAtTime(.001, t + .2); o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + .2); }); } catch (e) {} };
function recupera(sec, poi) {
  if (!sec) return fermaRecupero();
  dopo = poi; fine = Date.now() + sec * 1e3; suonato = false; ls(fine);
  try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch (e) {}
  sveglio(true); batti();
}
function fermaRecupero() { fine = 0; ls(''); $('rest').hidden = true; sveglio(false); }
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
function batti() {
  if (!fine) return;
  const s = Math.ceil((fine - Date.now()) / 1e3), tardi = s <= 0;
  if (s < -600) return fermaRecupero();
  $('rest').hidden = false; $('rest').className = tardi ? 'late' : '';
  $('rl').textContent = tardi ? (dopo ? `Vai: ${dopo}. Finito da` : 'Recupero finito da') : 'Recupero'; $('rs').textContent = mmss(Math.abs(s));
  $('rp').hidden = tardi; $('rx').textContent = tardi ? 'Ok' : 'Salta';
  if (tardi && !suonato) { suonato = true; if (audio) { audio.resume(); suona(); } setTimeout(() => sveglio(false), 30e3); }
}
setInterval(batti, 250);
$('rp').onclick = () => { fine += 30e3; ls(fine); batti(); };
$('rx').onclick = fermaRecupero;

/* ---------- Comandi ---------- */
const inAlto = () => $('scr').scrollIntoView({ behavior: calmo ? 'auto' : 'smooth', block: 'start' });
const icona = () => { $('pi').innerHTML = playing ? '<path d="M4 3h3v12H4zM11 3h3v12h-3z" fill="#fff"/>' : '<path d="M5 3l10 6-10 6z" fill="#fff"/>'; $('play').setAttribute('aria-label', playing ? 'Pausa' : 'Riproduci'); };
const gira = n => { const l = D.scheda(day).length; apri((cur + n + l) % l); };
$('list').onclick = e => { const b = e.target.closest('button'); if (b) { apri(+b.dataset.i); inAlto(); } };
$('play').onclick = () => { playing = !playing; icona(); muovi(); };
$('prev').onclick = () => gira(-1); $('next').onclick = () => gira(1);
$('slow').onclick = () => { speed = speed === 1 ? .5 : 1; $('slow').setAttribute('aria-pressed', speed !== 1); }; $('slow').setAttribute('aria-pressed', speed !== 1);
$('prog').onclick = e => { const r = $('prog').getBoundingClientRect(); const q = Math.min(.999, Math.max(0, (e.clientX - r.left) / r.width)), v = $('vi'); if (film()) { if (v.duration) v.currentTime = q * v.duration; } else el = q * DURATA; disegna(); };
let tx = 0, ty = 0;
$('scr').addEventListener('touchstart', e => { tx = e.touches.length === 1 ? e.touches[0].clientX : -1; ty = e.touches[0].clientY; }, { passive: true });
$('scr').addEventListener('touchend', e => { if (tx < 30) return; const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty; if (Math.abs(dx) > 60 && Math.abs(dy) < 40) gira(dx < 0 ? 1 : -1); }, { passive: true });
function scegli(d) {
  day = d; [...$('days').children].forEach((b, j) => b.setAttribute('aria-pressed', j === d)); modo(false);
  const l = D.scheda(d), k = D.corrente(), i = D.st.sess[k] ? l.findIndex(e => nSerie(e.id, k) < e.serie) : 0; apri(i < 0 ? 0 : i);
}
$('days').onclick = e => { const b = e.target.closest('button'); if (b) scegli(+b.dataset.d); };
const prossimo = () => { const k = Object.keys(D.st.sess).sort().reverse().find(q => D.st.sess[q].g); return k ? D.st.sess[k].g % 3 : 0; };

/* ---------- Modifica della scheda ---------- */
let modifica = false;
function modo(on) { modifica = on; $('e-go').textContent = on ? 'Fine' : 'Modifica'; $('list').hidden = on; $('e-box').hidden = !on; if (on) editor(); }
function editor() {
  const l = D.scheda(day), dentro = new Set(l.map(e => e.id));
  $('e-list').innerHTML = l.map((e, i) => { const n = esc(D.info(e.id).n); return `<div data-i="${i}"><span>${n}</span><button data-a="su" ${i ? '' : 'disabled'} aria-label="Sposta su ${n}">↑</button><button data-a="giu" ${i < l.length - 1 ? '' : 'disabled'} aria-label="Sposta giù ${n}">↓</button><button data-a="via" ${l.length > 1 ? '' : 'disabled'} aria-label="Togli ${n}">✕</button></div>`; }).join('');
  const altri = [...Object.keys(window.ESERCIZI.LIB), ...Object.keys(D.st.custom)].filter(id => !dentro.has(id)).map(id => D.info(id)).sort((a, b) => a.n.localeCompare(b.n, 'it'));
  $('e-sel').innerHTML = '<option value="">Scegli un esercizio da aggiungere</option>' + altri.map(x => `<option value="${x.id}">${esc(x.n)}</option>`).join('');
}
const cambiata = id => { salva(); const i = D.scheda(day).findIndex(e => e.id === id); editor(); apri(i < 0 ? Math.min(cur, D.scheda(day).length - 1) : i); };
$('e-go').onclick = () => modo(!modifica);
$('e-list').onclick = e => {
  const b = e.target.closest('button'); if (!b) return;
  const id = voce().id, l = D.modificaScheda(day), i = +b.parentNode.dataset.i, a = b.dataset.a;
  if (a === 'via') { const [x] = l.splice(i, 1), d = day; avviso(`${D.info(x.id).n} tolto dalla scheda. Lo storico resta.`, () => { D.modificaScheda(d).splice(i, 0, x); if (d === day) cambiata(x.id); else salva(); }); }
  else { const j = a === 'su' ? i - 1 : i + 1; [l[i], l[j]] = [l[j], l[i]]; }
  cambiata(id);
};
$('e-add').onclick = () => {
  let id = $('e-sel').value; const n = $('e-new').value.trim();
  if (!id && !n) { avviso('Scegli un esercizio o scrivi un nome.'); return; }
  if (!id) { id = D.slug(n); if (!id) { avviso('Usa almeno una lettera o un numero.'); return; } if (!window.ESERCIZI.LIB[id] && !D.st.custom[id]) D.st.custom[id] = { n }; }
  const l = D.modificaScheda(day); if (l.some(e => e.id === id)) { avviso('Questo esercizio è già nella scheda.'); return; }
  const base = GIORNI.flat().find(e => e.id === id); l.push(base ? { ...base } : { id, serie: 3, reps: 10, rec: 90 });
  $('e-new').value = ''; cambiata(voce().id); avviso(`${D.info(id).n} aggiunto in fondo.`);
};
$('e-reset').onclick = () => { const d = day, p = D.st.prog[d]; if (!p) { avviso('È già la scheda originale.'); return; } D.st.prog[d] = null; cambiata(voce() ? voce().id : ''); avviso('Scheda originale ripristinata.', () => { D.st.prog[d] = p; if (d === day) cambiata(p[0].id); else salva(); }); };

/* ---------- Fitness ---------- */
const orario = t => new Date(t).toLocaleTimeString('it-IT', { hour: '2-digit', minute: '2-digit' }), minuti = f => Math.round((f.a - f.da) / 60e3);
const fitness = f => `<div class="lab">Fitness${f ? `, dalle ${orario(f.da)} alle ${orario(f.a)}` : ''}</div>`
  + (f ? `<div class="fit"><span><b>${minuti(f)} min</b>${f.medie ? 'durata circa' : 'durata'}</span><span><b>${f.kcal === null ? '–' : f.kcal + ' kcal'}</b>calorie attive</span><span><b>${f.bpm}</b>battito medio</span><span><b>${f.max}</b>${f.medie ? 'picco (media 5 min)' : 'battito massimo'}</span></div>` : '')
  + `<div class="row"><button data-a="fit">${f ? 'Aggiorna da Fitness' : 'Incolla da Fitness'}</button>${f ? '<button data-a="nofit">Togli questi dati</button>' : ''}</div>`;
function daFitness(testo) {
  const r = window.FITNESS.incolla(testo), elenca = a => a.map(k => fmt(k, CORTA)).join(', ');
  if (r.errore) { avviso(r.errore === 'righe' ? 'Valori e orari non corrispondono: controlla il testo del comando rapido.' : 'Non ci sono battiti da leggere. Esegui prima il comando rapido, poi riprova.'); return; }
  $('f-box').hidden = true; $('f-t').value = ''; if (r.giorni.length) salva(); diario();
  avviso(r.giorni.length ? `Dati di Fitness aggiunti: ${elenca(r.giorni)}.` : r.senza.length ? `Prima segna l'allenamento nel diario: ${elenca(r.senza)}.` : 'Non c\'era nulla di nuovo.');
}
/* iOS mostra il fumetto "Incolla": se non è disponibile o viene chiuso resta la casella. */
async function incollaFitness() {
  let t = ''; try { t = await navigator.clipboard.readText(); } catch (e) {}
  if (t.trim()) daFitness(t); else { $('f-box').hidden = false; $('f-box').scrollIntoView({ block: 'center' }); }
}
$('f-ok').onclick = () => daFitness($('f-t').value);
$('f-no').onclick = () => { $('f-box').hidden = true; };

/* ---------- Diario ---------- */
let sel = D.oggi(), visto = D.oggi(), tutti = false, mese = new Date(); mese = new Date(mese.getFullYear(), mese.getMonth(), 1);
const el2 = i => $('d-' + i);
const riassunto = x => [x.g && 'Giorno ' + x.g, x.m].filter(Boolean).join(' · ');
function diario() {
  const S = D.st.sess, t = D.oggi(), chiavi = Object.keys(S).sort().reverse(), w0 = lunedi(new Date()), meta = D.st.meta, tra = (a, b) => chiavi.filter(k => k >= a && k <= b).length;
  el2('go').textContent = S[t] ? 'Oggi è segnato' : 'Segna l\'allenamento di oggi'; el2('go').className = 'main' + (S[t] ? ' done' : '');
  el2('tot').textContent = chiavi.length;
  el2('lab').textContent = chiavi.length ? (chiavi.length === 1 ? 'allenamento dal ' : 'allenamenti dal ') + fmt(chiavi[chiavi.length - 1], { day: 'numeric', month: 'long', year: 'numeric' }) : 'Ancora nessun allenamento segnato.';
  el2('sw').textContent = tra(D.iso(w0), D.iso(piu(w0, 6))); el2('goal').textContent = `questa settimana, su ${meta}`; el2('sm').textContent = chiavi.filter(k => k.slice(0, 7) === t.slice(0, 7)).length;
  el2('mt').textContent = mese.toLocaleDateString('it-IT', { month: 'long', year: 'numeric' }); el2('mn').disabled = D.iso(mese).slice(0, 7) >= t.slice(0, 7); el2('mp').disabled = D.iso(mese) <= '2020-01-01';
  let h = ['lun', 'mar', 'mer', 'gio', 'ven', 'sab', 'dom'].map(x => `<span>${x}</span>`).join('') + '<i></i>'.repeat((mese.getDay() + 6) % 7);
  for (let d = mese; d.getMonth() === mese.getMonth(); d = piu(d, 1)) { const k = D.iso(d), x = S[k]; h += `<button data-k="${k}" class="${x ? 'yes ' : ''}${k === t ? 'now ' : ''}${k === sel ? 'sel' : ''}" ${k > t ? 'disabled' : ''} aria-label="${fmt(k, LUNGA)}${x ? ', allenamento segnato' : ''}">${d.getDate()}${x && x.g ? `<small>G${x.g}</small>` : ''}</button>`; }
  el2('cal').innerHTML = h;
  const x = S[sel], chip = (f, v, l) => `<button data-f="${f}" data-v="${v}" aria-pressed="${!!x && String(x[f]) === String(v)}">${l}</button>`;
  el2('ed').innerHTML = `<strong>${fmt(sel, LUNGA)}</strong>` + (x ? `<div class="lab">Quale scheda hai fatto?</div><div class="row">${[1, 2, 3].map(n => chip('g', n, 'Giorno ' + n)).join('')}</div><div class="lab">Quando?</div><div class="row">${D.MOMENTI.map(n => chip('m', n, n)).join('')}</div>`
    + (Object.keys(D.tutte(x)).length ? `<div class="lab">Esercizi</div><ul>${Object.entries(D.tutte(x)).map(([id, a]) => `<li>${esc(D.info(id).n)}<span>${esc(testoSerie(a.filter(Boolean)))}</span></li>`).join('')}</ul>` : '')
    + fitness(x.f) + '<button data-a="del">Togli questo allenamento</button>' : '<div class="lab">Nessun allenamento segnato.</div><div class="row"><button data-a="add">Segna questo giorno</button></div>');
  el2('li').innerHTML = (tutti ? chiavi : chiavi.slice(0, 8)).map(k => `<button data-k="${k}"><b>${fmt(k, LUNGA)}</b><span>${riassunto(S[k]) || 'Scegli la scheda'}</span></button>`).join('') + (!tutti && chiavi.length > 8 ? `<button class="more">Mostra tutti (${chiavi.length})</button>` : '') || 'Qui compariranno i giorni che segni.';
  let wk = ''; if (chiavi.length) { const primo = D.iso(lunedi(D.giorno(chiavi[chiavi.length - 1]))); for (let w = w0, i = 0; D.iso(w) >= primo && i < 8; w = piu(w, -7), i++) { const n = tra(D.iso(w), D.iso(piu(w, 6))); wk += `<div><span>${fmt(D.iso(w), CORTA)} – ${fmt(D.iso(piu(w, 6)), CORTA)}</span><span>${n}${Array.from({ length: Math.max(meta, n) }, (_, j) => `<i class="${j < n ? 'on' : ''}"></i>`).join('')}</span></div>`; } }
  el2('wk').innerHTML = wk || 'Ancora nessuna settimana.';
  const c = D.st.copia, dopoCopia = chiavi.filter(k => !c || S[k].u > c).length;
  $('t-home').hidden = installata; $('t-bk').hidden = !(dopoCopia >= 4 && Date.now() - c > 21 * 864e5);
  $('t-bkt').textContent = c ? `L'ultima copia dei dati è del ${fmt(D.iso(new Date(c)), { day: 'numeric', month: 'long' })}.` : 'Non hai ancora salvato una copia dei tuoi dati.';
  $('x-dove').textContent = (D.ok ? 'Presenze e kg sono salvati solo su questo dispositivo, dentro l\'app. Se la elimini o cambi telefono ti serve una copia.' : 'Questo browser non conserva i dati.') + (c ? ` Ultima copia: ${fmt(D.iso(new Date(c)), { day: 'numeric', month: 'long', year: 'numeric' })}.` : '');
  $('x-g').value = meta;
  widget();
}
const vai = k => { sel = k; const d = D.giorno(k); mese = new Date(d.getFullYear(), d.getMonth(), 1); diario(); };
const segna = (k, g) => { D.st.sess[k] = { g, m: k === D.oggi() ? D.momento() : null, u: Date.now(), auto: false, s: {} }; salva(); };
el2('go').onclick = () => { const t = D.oggi(); if (!D.st.sess[t]) segna(t, prossimo() + 1); vai(t); el2('ed').scrollIntoView({ block: 'nearest' }); };
el2('cal').onclick = e => { const b = e.target.closest('button'); if (b) vai(b.dataset.k); };
el2('li').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (!b.dataset.k) { tutti = true; diario(); return; } vai(b.dataset.k); el2('ed').scrollIntoView({ block: 'center' }); };
el2('ed').onclick = e => {
  const b = e.target.closest('button'); if (!b) return; const { a, f, v } = b.dataset, x = D.st.sess[sel];
  if (a === 'fit') { incollaFitness(); return; }
  if (a === 'nofit') { const f = x.f; delete x.f; salva(); avviso('Dati di Fitness tolti.', () => { x.f = f; salva(); aggiorna(); }); }
  else if (a === 'add') segna(sel, null);
  else if (a === 'del') { const k = sel; delete D.st.sess[k]; salva(); avviso('Allenamento tolto.', () => { D.st.sess[k] = x; salva(); aggiorna(); }); }
  else if (x) { const n = f === 'g' ? +v : v; if (f === 'g' && x.g !== n) D.cambiaGiorno(x, n); else x[f] = x[f] === n ? null : n; x.auto = false; x.u = Math.max(x.u, 1); salva(); }
  diario();
};
el2('mp').onclick = () => { mese = new Date(mese.getFullYear(), mese.getMonth() - 1, 1); diario(); };
el2('mn').onclick = () => { mese = new Date(mese.getFullYear(), mese.getMonth() + 1, 1); diario(); };
$('x-g').onchange = e => { D.st.meta = +e.target.value; salva(); diario(); };

/* ---------- Widget ---------- */
const PROBLEMI = {
  rete: 'Senza rete: si aggiorna da solo appena torna.',
  bloccato: 'Google non risponde. Se succede sempre, nella distribuzione scegli "Chi ha accesso: Chiunque".',
  accesso: 'Google chiede di accedere: nella distribuzione scegli "Chi ha accesso: Chiunque".',
  foglio: 'Il primo foglio non ha più la colonna "Data" al suo posto.',
  script: 'Lo script nel foglio ha dato un errore. Controlla di averlo incollato per intero.'
};
function widget() {
  const on = !!W.url, n = W.daInviare;
  $('w-new').hidden = on; $('w-on').hidden = !on;
  $('w-l').textContent = !on ? 'Widget: incolla l\'indirizzo del collegamento con il foglio Google.'
    : 'Widget: ' + (PROBLEMI[W.stato] || (W.ora ? `collegato, ultimo scambio ${new Date(W.ora).toLocaleString('it-IT', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}.` : 'collegamento in corso…')) + (n ? ` Da inviare: ${n}.` : '');
}
$('w-ok').onclick = async () => {
  $('w-ok').disabled = true; const ok = await W.collega($('w-u').value); $('w-ok').disabled = false;
  if (!ok) { avviso('L\'indirizzo deve iniziare con https://script.google.com/ e finire con /exec.'); return; }
  $('w-u').value = ''; diario(); avviso(W.stato === 'ok' ? 'Widget collegato.' : PROBLEMI[W.stato]);
};
$('w-now').onclick = async () => { await W.aggiorna(); avviso(W.stato === 'ok' ? 'Presenze aggiornate.' : PROBLEMI[W.stato]); };
$('w-off').onclick = () => { W.scollega(); diario(); avviso('Widget scollegato. Le presenze restano nell\'app e nel foglio.'); };
W.ascolta(cambiato => { if (cambiato && !document.body.classList.contains('typing')) aggiorna(); else widget(); });

/* ---------- Copie ---------- */
async function copia() {
  const nome = `palestra-${D.oggi()}.json`, f = new File([D.esporta()], nome, { type: 'application/json' }), fatto = () => { D.st.copia = Date.now(); salva(); diario(); };
  if (navigator.canShare && navigator.canShare({ files: [f] })) {
    try { await navigator.share({ files: [f] }); fatto(); avviso('Copia pronta. Conservala in File o iCloud Drive.'); return; }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60e3); fatto(); avviso('Copia salvata nei download.');
}
const importa = t => {
  const r = D.importa(t); if (!r) { avviso('Questo non è una copia valida dei dati della palestra.'); return; }
  $('x-box').hidden = true; $('x-t').value = ''; aggiorna(); W.presto();
  avviso(r.giorni + r.pesi ? `Importati: ${r.giorni} ${r.giorni === 1 ? 'allenamento' : 'allenamenti'} e ${r.pesi} ${r.pesi === 1 ? 'peso' : 'pesi'}.` : 'Non c\'era nulla di nuovo.');
};
$('x-save').onclick = $('t-bkb').onclick = copia;
$('x-in').onclick = () => { $('x-box').hidden = !$('x-box').hidden; };
$('x-ok').onclick = () => importa($('x-t').value);
$('x-fb').onclick = () => $('x-f').click();
$('x-f').onchange = async e => { const f = e.target.files[0]; e.target.value = ''; if (f) importa(await f.text()); };

/* ---------- Progressi ---------- */
let scelto = '';
const conFitness = () => { const k = Object.keys(D.st.sess).filter(q => D.st.sess[q].f).sort().reverse(); return k.length ? '<h3 style="font-size:24px;margin-top:28px">Allenamenti con Fitness</h3><div class="log">' + k.slice(0, 30).map(q => { const f = D.st.sess[q].f; return `<div><b>${fmt(q, { day: 'numeric', month: 'short', year: 'numeric' })}</b><span>${minuti(f)} min${f.kcal === null ? '' : ` · ${f.kcal} kcal`} · battito ${f.bpm}, ${f.medie ? 'picco' : 'max'} ${f.max}</span></div>`; }).join('') + '</div>' : ''; };
function progressi() {
  const ids = [...new Set(Object.values(D.st.sess).flatMap(x => Object.keys(D.tutte(x))))].map(D.info).sort((a, b) => a.n.localeCompare(b.n, 'it'));
  $('p-sel').hidden = !ids.length;
  if (!ids.length) { $('p-out').innerHTML = '<p>Qui vedrai i progressi dopo le prime serie segnate.</p>' + conFitness(); return; }
  if (!ids.some(x => x.id === scelto)) scelto = ids.some(x => x.id === voce().id) ? voce().id : ids[0].id;
  $('p-sel').innerHTML = ids.map(x => `<option value="${x.id}">${esc(x.n)}</option>`).join(''); $('p-sel').value = scelto;
  const x = D.info(scelto), st = D.storia(scelto), kgDi = q => { const a = q.serie.map(z => z.kg).filter(n => n !== null); return a.length ? (x.assistito ? Math.min(...a) : Math.max(...a)) : null; };
  const ripDi = q => { const a = q.serie.map(z => z.r).filter(n => n !== null); return a.length ? Math.max(...a) : null; };
  const usaKg = st.some(q => kgDi(q) !== null), un = usaKg ? ' kg' : ' rip.', punti = st.map(q => ({ k: q.k, v: usaKg ? kgDi(q) : ripDi(q) })).filter(p => p.v !== null).reverse().slice(-30);
  let h = '';
  if (punti.length) {
    const v = punti.map(p => p.v), best = x.assistito ? Math.min(...v) : Math.max(...v), diff = Math.round((v[v.length - 1] - v[0]) * 100) / 100;
    h += `<div class="big"><span><b>${it(v[v.length - 1])}${un}</b>ultima volta</span><span><b>${it(best)}${un}</b>${x.assistito ? 'aiuto minimo' : 'record'}</span>${punti.length > 1 ? `<span><b>${diff > 0 ? '+' : ''}${it(diff)}${un}</b>dal ${fmt(punti[0].k, CORTA)}</span>` : ''}</div>`;
    if (punti.length > 1) h += grafico(punti, un); else h += '<p class="hint">Il grafico compare dalla seconda volta.</p>';
  }
  if (x.assistito) h += '<p class="hint">Qui i kg sono l\'aiuto della macchina: se scendono, stai migliorando.</p>';
  h += '<h3 style="font-size:24px;margin-top:20px">Tutte le volte</h3><div class="log">' + st.map(q => `<div><b>${fmt(q.k, { day: 'numeric', month: 'short', year: 'numeric' })}</b><span>${esc(testoSerie(q.serie))}</span></div>`).join('') + '</div>';
  $('p-out').innerHTML = h + conFitness();
}
function grafico(p, un) {
  const W = 360, H = 190, x0 = 40, x1 = W - 16, y0 = 24, y1 = H - 30, v = p.map(q => q.v), a = Math.min(...v), b = Math.max(...v), m = Math.max((b - a) * .15, b * .03, 1), lo = Math.max(0, a - m), hi = b + m;
  const t0 = D.giorno(p[0].k), dt = D.giorno(p[p.length - 1].k) - t0, X = q => x0 + (D.giorno(q.k) - t0) / dt * (x1 - x0), Y = n => y1 - (n - lo) / (hi - lo) * (y1 - y0), u = p[p.length - 1];
  const tacche = a === b ? [a] : [a, b];
  return `<div class="chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Da ${it(p[0].v)}${un} a ${it(u.v)}${un} in ${p.length} allenamenti">`
    + tacche.map(n => `<line x1="${x0}" y1="${Y(n)}" x2="${x1}" y2="${Y(n)}" stroke="var(--line)"/><text x="${x0 - 8}" y="${Y(n) + 4}" text-anchor="end">${it(n)}</text>`).join('')
    + `<polyline points="${p.map(q => `${X(q).toFixed(1)},${Y(q.v).toFixed(1)}`).join(' ')}" fill="none" stroke="var(--acc)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>`
    + p.map(q => `<circle cx="${X(q).toFixed(1)}" cy="${Y(q.v).toFixed(1)}" r="4" fill="var(--acc)" stroke="var(--card)" stroke-width="2"/>`).join('')
    + `<text class="v" x="${x1}" y="${Y(u.v) - 10}" text-anchor="end">${it(u.v)}${un}</text><text x="${x0}" y="${H - 8}">${fmt(p[0].k, CORTA)}</text><text x="${x1}" y="${H - 8}" text-anchor="end">${fmt(u.k, CORTA)}</text></svg></div>`;
}
$('p-sel').onchange = e => { scelto = e.target.value; progressi(); };

/* ---------- Sezioni ---------- */
const VISTE = { vt: '#allenamento', vd: '#diario', vp: '#progressi' }, pos = { vt: 0, vd: 0, vp: 0 };
let vista = 'vt';
const aggiorna = () => { if (vista === 'vt') { serie(); elenco(); } else if (vista === 'vd') diario(); else progressi(); };
function mostra(v) {
  if (v !== vista) pos[vista] = scrollY;
  const cambia = v !== vista; vista = v; for (const k in VISTE) $(k).hidden = k !== v;
  [...$('tabs').children].forEach(b => b.dataset.t === v ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'));
  if (v === 'vp' && cambia) scelto = '';
  aggiorna(); if (cambia) scrollTo(0, pos[v]);
  try { history.replaceState(null, '', VISTE[v]); } catch (e) {}
}
$('tabs').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.t === vista) scrollTo({ top: 0, behavior: calmo ? 'auto' : 'smooth' }); else mostra(b.dataset.t); };

const risveglio = () => {
  if (document.hidden) return;
  if (D.oggi() !== visto) { visto = D.oggi(); sel = visto; const k = D.corrente(); if (!D.st.sess[k] && vista !== 'vt') scegli(prossimo()); if (!document.body.classList.contains('typing')) aggiorna(); }
  if (fine && fine > Date.now()) sveglio(true);
};
const scambio = () => { if (!document.hidden) W.aggiorna(); };
document.addEventListener('visibilitychange', scambio); addEventListener('online', scambio);
document.addEventListener('visibilitychange', risveglio); setInterval(risveglio, 60e3);
addEventListener('storage', e => { if (e.key === D.CHIAVE) { D.carica(); aggiorna(); } });

icona();
const k0 = D.corrente(); scegli(D.st.sess[k0] && D.st.sess[k0].g ? D.st.sess[k0].g - 1 : prossimo());
mostra(Object.keys(VISTE).find(v => VISTE[v] === location.hash) || (installata || Object.keys(D.st.sess).length ? 'vt' : 'vd'));
requestAnimationFrame(ciclo);
W.aggiorna();
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

/* ---------- Uso senza rete e aggiornamenti ---------- */
/* Scarica i video in sottofondo, uno alla volta, così in palestra si vedono anche senza rete. */
async function scarica() {
  if (!navigator.serviceWorker.controller || (navigator.connection && navigator.connection.saveData)) return;
  try {
    for (const id in window.MEDIA) for (const [t, est] of [['video', 'mp4'], ['foto', 'jpg']]) {
      const n = window.MEDIA[id][t], u = `media/${id}.${est}?v=${n}`;
      if (n && !(await caches.match(u))) await (await fetch(u)).arrayBuffer();
    }
  } catch (_) { /* senza rete: si riprova alla prossima apertura */ }
}
/* Sul computer di sviluppo la copia resta spenta, altrimenti le modifiche non si vedrebbero. Per provarla: aggiungi ?sw all'indirizzo. */
const sviluppo = ['localhost', '127.0.0.1'].includes(location.hostname) && !location.search.includes('sw');
if ('serviceWorker' in navigator && location.protocol !== 'file:' && !sviluppo) {
  let ricarica = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (ricarica) location.reload(); });
  navigator.serviceWorker.register('sw.js').then(reg => {
    const pronta = w => avviso('È pronta una nuova versione.', () => { ricarica = true; w.postMessage('aggiorna'); }, 'Aggiorna', true);
    if (reg.waiting && navigator.serviceWorker.controller) pronta(reg.waiting);
    reg.addEventListener('updatefound', () => { const w = reg.installing; w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) pronta(w); }); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) reg.update().catch(() => {}); });
    navigator.serviceWorker.ready.then(() => setTimeout(scarica, 4000));
  }).catch(() => {});
}
})();
