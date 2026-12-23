// Utilidades compartidas: formato, matemática financiera, gráficos y modelo de la empresa ficticia.
const LEC = [], FO = {}, GLO = [];
const UNI = [null,
  { t: 'Las finanzas y los mercados', c: 'var(--l1)' }, { t: 'Información, efectivo y tiempo', c: 'var(--l2)' },
  { t: 'NIIF, valor y microfinanzas', c: 'var(--l3)' }, { t: 'Taller del caso', c: 'var(--l4)' },
  { t: 'Instrumentos y derivados', c: 'var(--l5)' },
  { t: 'Invertir y decidir', c: 'var(--l6)' }];
const ORDEN = [1, 5, 2, 6, 3, 4];              // los bloques 5 y 6 son especiales, fuera del sílabo
const etqU = u => u > 4 ? 'Especial' : 'Unidad ' + u;
const nomU = u => `${etqU(u)}: ${UNI[u].t}`;

// ---------- formato ----------
const nf = (x, d = 0) => (Math.abs(x) < 0.5 * 10 ** -d ? 0 : x).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const S = (x, d = 0) => (x < -0.5 * 10 ** -d ? '−' : '') + 'S/\u00a0' + nf(Math.abs(x), d);
const N = (x, d = 0) => (x < -0.5 * 10 ** -d ? '−' : '') + nf(Math.abs(x), d);
const P = (x, d = 2) => N(x * 100, d) + '%';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- matemática financiera ----------
const anual = (i, n) => Math.abs(i) < 1e-9 ? n : (1 - (1 + i) ** -n) / i;
const vpn = (k, f) => f.reduce((a, x, t) => a + x / (1 + k) ** t, 0);
function tir(f, a = -0.95, b = 10) {           // bisección; null si no cambia de signo
  let fa = vpn(a, f), fb = vpn(b, f);
  if (!isFinite(fa) || fa * fb > 0) return null;
  for (let j = 0; j < 200; j++) { const m = (a + b) / 2, y = vpn(m, f); if (fa * y <= 0) b = m; else { a = m; fa = y; } }
  return (a + b) / 2;
}
const tem = tea => (1 + tea) ** (1 / 12) - 1;

// ---------- bloques de contenido ----------
const fr = (a, b) => `<span class="fr"><i>${a}</i><i>${b}</i></span>`;
const fo = id => `<div class="fx"><b>${FO[id][1]}</b><span>${FO[id][2]}</span></div>`;
const of = (t, f, u) => `<div class="of"><strong>Dato oficial.</strong> ${t} <a href="${u}">${f}</a></div>`;
const esN = x => /^(|—|[−+]?(S\/|US\$)?[\s\u00a0]*[−+-]?[\d.,]+( ?%| veces| días)?)$/.test(String(x).replace(/<[^>]+>/g, '').trim());
// las columnas de números van a la derecha; las de texto, a la izquierda
const tb = (cab, filas, cl = '') => {
  const num = cab.map((_, i) => i > 0 && cl !== 'stack' && filas.every(f => esN((f.c || f)[i] ?? '')));
  return `<div class="scroll"><table class="${cl}"><thead><tr>${cab.map((c, i) => `<th${num[i] ? ' class="n"' : ''}>${c}</th>`).join('')}</tr></thead><tbody>${filas.map(f => `<tr${f.tot ? ' class="tot"' : ''}>${(f.c || f).map((c, i) => `<td${num[i] ? ' class="n"' : ''}${cab[i] ? ` data-l="${cab[i]}"` : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
};
const T = (...c) => ({ tot: 1, c });
const kp = a => `<div class="kp">${a.map(([v, l, c]) => `<div><b class="${c || ''}">${v}</b><span>${l}</span></div>`).join('')}</div>`;
const vere = (t, c) => `<div class="vere ${c || ''}">${t}</div>`;

// barras horizontales; admite negativos
function barras(r, fmt = S) {
  const mx = Math.max(0, ...r.map(x => x[1])), mn = Math.min(0, ...r.map(x => x[1])), R = mx - mn || 1;
  return `<div class="bar">${r.map(([l, v, k]) => `<span>${l}</span><i style="--x:${(Math.min(v, 0) - mn) / R * 100}%;--w:${Math.abs(v) / R * 100}%;--k:${k || (v < 0 ? 'var(--l1)' : 'var(--ink)')}"></i><b>${fmt(v)}</b>`).join('')}</div>`;
}
// cascada: [etiqueta, variación] y totales con tercer valor 1
function cascada(r) {
  let a = 0; const s = r.map(([l, v, t]) => { const d = t ? 0 : a, h = t ? v : a + v; a = h; return [l, v, Math.min(d, h), Math.max(d, h), t]; });
  const mn = Math.min(0, ...s.map(x => x[2])), R = Math.max(0, ...s.map(x => x[3])) - mn || 1;
  return `<div class="bar">${s.map(([l, v, lo, hi, t]) => `<span>${t ? `<strong>${l}</strong>` : l}</span><i style="--x:${(lo - mn) / R * 100}%;--w:${Math.max(.6, (hi - lo) / R * 100)}%;--k:${t ? 'var(--ink)' : v < 0 ? 'var(--l1)' : 'var(--l4)'}"></i><b>${S(v)}</b>`).join('')}</div>`;
}
// líneas: series = [[nombre, color, [y...]]]
function lineas(se, xs, w, { h = 260, fmt = N, marca } = {}) {
  w = Math.max(280, w); const all = se.flatMap(s => s[2]), mx = Math.max(...all), mn = Math.min(0, ...all), L = 10, B = 30, A = 26, R = w < 460 ? 82 : 128;
  const X = i => L + i / (xs.length - 1) * (w - L - R), Y = v => A + (mx - v) / (mx - mn || 1) * (h - A - B);
  let ys = se.map(s => Y(s[2].at(-1))), o = ys.map((y, i) => i).sort((a, b) => ys[a] - ys[b]);
  for (let j = 1; j < o.length; j++) if (ys[o[j]] - ys[o[j - 1]] < 34) ys[o[j]] = ys[o[j - 1]] + 34;
  const paso = Math.ceil(xs.length / (w < 460 ? 5 : 9));
  return `<svg class="gr" viewBox="0 0 ${w} ${h}" height="${h}" role="img" aria-label="${se.map(s => s[0] + ' termina en ' + fmt(s[2].at(-1))).join('; ')}">
  <line x1="${L}" x2="${w - R}" y1="${Y(0)}" y2="${Y(0)}" stroke="var(--ink)" stroke-width="2"/>
  ${xs.map((x, i) => i % paso ? '' : `<text x="${X(i)}" y="${h - 8}" text-anchor="${i ? 'middle' : 'start'}">${x}</text>`).join('')}
  ${marca != null ? `<line x1="${X(marca)}" x2="${X(marca)}" y1="${A}" y2="${h - B}" stroke="var(--mut)" stroke-dasharray="4 4"/>` : ''}
  ${se.map((s, j) => `<polyline points="${s[2].map((v, i) => X(i) + ',' + Y(v)).join(' ')}" fill="none" stroke="${s[1]}" stroke-width="5" stroke-linejoin="round"/><circle cx="${X(xs.length - 1)}" cy="${Y(s[2].at(-1))}" r="6" fill="var(--bg)" stroke="${s[1]}" stroke-width="4"/>
  <text x="${w - R + 12}" y="${ys[j] - 1}">${s[0]}</text><text x="${w - R + 12}" y="${ys[j] + 14}">${fmt(s[2].at(-1))}</text>`).join('')}</svg>`;
}

// ---------- Distribuidora Andina Ficticia S.A.C. ----------
const DAF = {
  24: { ef: 190200, cxc: 600000, inv: 650000, ppeC: 1900000, dep: 400000, cxp: 420000, ir: 50000, dcp: 300000, dlp: 600000, cap: 1000000, ra: 570200, v: 4000000, cv: 2800000, gv: 360000, ga: 240000, d: 100000, i: 60000, div: 150000 },
  25: { ef: 52050, cxc: 1100000, inv: 1050000, ppeC: 2530000, dep: 530000, cxp: 520000, ir: 60000, dcp: 950000, dlp: 900000, cap: 1000000, ra: 772050, v: 5200000, cv: 3640000, gv: 468000, ga: 280000, d: 130000, i: 112000, div: 200000 }
};
const IR = 0.295, WACC = 0.0953;
// Proyección 2026. La línea de crédito cuadra el balance; si sobra dinero, va a caja.
function proforma(p) {
  const b = DAF[25], v = b.v * (1 + p.g), cv = v * p.cv, gv = v * p.gv, ga = p.ga, d = b.d + p.capex / 20;
  const uo = v - cv - gv - ga - d, int = 0.09 * (b.dcp + b.dlp), uai = uo - int, imp = Math.max(0, uai * IR), un = uai - imp;
  const cxc = v * p.dc / 360, inv = cv * p.di / 360, cxp = cv * p.dp / 360, ppe = b.ppeC + p.capex - b.dep - d;
  const ra = b.ra + un - p.div, pat = b.cap + p.ap + ra, sin = cxp + b.ir + b.dcp + b.dlp + pat;
  const fer = p.cm + cxc + inv + ppe - sin, lin = Math.max(0, fer), ef = p.cm + Math.max(0, -fer);
  const ac = ef + cxc + inv, act = ac + ppe, pc = cxp + b.ir + b.dcp + lin, deu = b.dcp + b.dlp + lin;
  const feo = un + d - (cxc - b.cxc) - (inv - b.inv) + (cxp - b.cxp), fef = lin + p.ap - p.div;
  const ci = p.cm + cxc + inv + ppe - cxp - b.ir;
  return { v, cv, ub: v - cv, gv, ga, d, uo, int, uai, imp, un, cxc, inv, cxp, ppe, ra, pat, lin, fer, ef, ac, act, pc, deu, feo, fef, capex: p.capex, div: p.div, ap: p.ap,
    lc: ac / pc, pa: (ac - inv) / pc, cob: uo / int, ccc: p.dc + p.di - p.dp, eva: uo * (1 - IR) - WACC * ci, cf: b.ef + feo - p.capex + fef, pp: pc + b.dlp + pat };
}
const DC25 = 1100000 / 5200000 * 360, DI25 = 1050000 / 3640000 * 360, DP25 = 520000 / 3640000 * 360;   // días de cierre 2025 (pago sobre costo)
const ESC = {
  pes: ['Pesimista', { g: .05, cv: .71, gv: .09, ga: 296800, capex: 300000, dc: 90, di: DI25, dp: DP25, div: 200000, ap: 0, cm: 150000 }],
  bas: ['Base', { g: .15, cv: .70, gv: .09, ga: 296800, capex: 300000, dc: DC25, di: DI25, dp: DP25, div: 200000, ap: 0, cm: 150000 }],
  opt: ['Optimista', { g: .25, cv: .70, gv: .085, ga: 296800, capex: 300000, dc: DC25, di: DI25, dp: DP25, div: 200000, ap: 0, cm: 150000 }]
};
