// El edificio de la portada y el simulador de ahorro.
const OFI = { 1: 'Recepción', 5: 'Mesa de negociación', 2: 'Contabilidad', 6: 'Inversiones', 3: 'Bóveda', 4: 'Directorio' };
const pisoN = u => ORDEN.indexOf(u) + 1;
const obj = (k, alt = '') => `<img class="obj" src="arte/${k}.webp" width="900" height="579" alt="${alt}" loading="lazy">`;
const ascensor = u => `<nav class="asc" aria-label="Cambiar de piso"><span>Ascensor</span>${ORDEN.map(k => `<a href="#${LEC.find(l => l.u === k).id}" ${k === u ? 'aria-current="true"' : ''} aria-label="Piso ${pisoN(k)}: ${OFI[k]}" title="${OFI[k]}">${pisoN(k)}</a>`).join('')}</nav>`;
// Contorno de cada piso sobre la imagen (1200 × 1120).
const cara = f => [[302, 985], [804, 1038], [900, 987], [900, 851], [804, 902], [302, 849]].map(([x, y]) => x + ',' + (y - 135.6 * f)).join(' ');
const edificio = () => `<div class="edi"><div class="cua"><img src="arte/edificio.webp" width="1200" height="1120" alt="Edificio de seis pisos abierto por el frente. En cada piso trabaja un área de la empresa."><svg viewBox="0 0 1200 1120" aria-hidden="true">${ORDEN.map((u, f) => `<g data-f="${u}"><polygon points="${cara(f)}"/></g>`).join('')}</svg></div>
  <ul class="rot">${[...ORDEN].reverse().map(u => { const f = pisoN(u) - 1, ls = LEC.filter(l => l.u === u), h = ls.filter(hecha).length; return `<li class="u${u}" data-f="${u}" style="top:${((919 - 135.6 * f) / 1120 * 100).toFixed(1)}%"><a href="#piso-${f + 1}"><b>${f + 1}</b><span><strong>${OFI[u]}</strong>${h ? `${h} de ${ls.length} completadas` : UNI[u].t}</span></a></li>`; }).join('')}</ul></div>`;
function montarEdificio() {
  const E = document.querySelector('.edi'), on = u => E.querySelectorAll('[data-f]').forEach(x => x.classList.toggle('on', x.dataset.f === u));
  E.querySelectorAll('[data-f]').forEach(x => { x.onmouseenter = () => on(x.dataset.f); x.onmouseleave = () => on(''); });
  E.addEventListener('focusin', e => on(e.target.closest('[data-f]')?.dataset.f)); E.addEventListener('focusout', () => on(''));
  E.onclick = e => { const x = e.target.closest('[data-f]'); if (!x) return; e.preventDefault(); const s = document.getElementById('piso-' + pisoN(+x.dataset.f)); s.scrollIntoView(); s.focus({ preventScroll: true }); };
}
// Cada moneda son S/ 10: así se ve cuánto tendrás y cuánto podrás comprar.
const REAL = (r, p, n) => 100 * ((1 + r) / (1 + p)) ** n;
const pilas = v => { const n = Math.round(v / 10); return `<div class="pil" aria-hidden="true">${Array.from({ length: Math.ceil(n / 10) }, (_, k) => `<div>${'<i></i>'.repeat(Math.min(10, n - k * 10))}</div>`).join('')}</div>`; };
function montarAhorro(ST, guardar) {
  const $ = i => document.getElementById(i), v = Object.assign({ r: 0, p: 3, n: 10 }, ST.lab.ahorro);
  const C = [['n', 'Años que esperas', 0, 20, 1, ''], ['r', 'Rendimiento al año', 0, 12, .5, '%'], ['p', 'Inflación al año', 0, 12, .5, '%']];
  $('mandos').innerHTML = C.map(([k, l, a, b, s]) => `<label for="b-${k}">${l} <output id="o-${k}"></output><input type="range" id="b-${k}" min="${a}" max="${b}" step="${s}"></label>`).join('');
  const pon = () => {
    const nom = 100 * (1 + v.r / 100) ** v.n, re = REAL(v.r / 100, v.p / 100, v.n), a = v.n === 1 ? '1 año' : v.n + ' años';
    C.forEach(([k, , , , , u]) => { $('b-' + k).value = v[k]; $('o-' + k).textContent = v[k] + u; });
    $('mon').innerHTML = [['Hoy tienes', 100], [v.n ? `En ${a} tendrás` : 'Tendrás', nom], ['Y podrás comprar lo que hoy cuesta', re]].map(([t, x]) => `<div><span>${t}</span><b>S/\u00a0${N(x)}</b>${pilas(x)}</div>`).join('');
    $('lec').textContent = !v.n ? 'Hoy, S/ 100 compran S/ 100. Mueve los años.' : re > 100.5 ? 'Tu dinero creció más rápido que los precios: compras más que hoy.' : re < 99.5 ? (v.r ? 'Tienes más dinero, pero los precios subieron más: compras menos que hoy.' : 'Tienes el mismo dinero, pero los precios subieron: compras menos que hoy.') : 'El rendimiento apenas alcanzó a los precios: compras lo mismo que hoy.';
  };
  C.forEach(([k]) => { $('b-' + k).oninput = e => { v[k] = +e.target.value; ST.lab.ahorro = { ...v }; guardar(); pon(); }; });
  $('pre-b').onclick = e => { const b = e.target.closest('[data-b]'); if (!b) return; Object.assign(v, [{ r: 0, p: 3, n: 20 }, { r: 8, p: 3, n: 20 }, { r: 5, p: 5, n: 20 }][b.dataset.b]); ST.lab.ahorro = { ...v }; guardar(); pon(); };
  pon();
}
