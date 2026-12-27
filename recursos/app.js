// Navegación por #ancla, estado guardado, laboratorios, preguntas y vistas.
const app = document.getElementById('app'), CLAVE = 'finanzas-guia-v1';
let ST = { lab: {}, q: {}, ej: {}, caso: {}, pq: {}, exa: null, ex: null };
try { const g = JSON.parse(localStorage.getItem(CLAVE)); if (g && typeof g === 'object') ST = { ...ST, ...g }; } catch (e) { /* sin almacenamiento */ }
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(ST)); } catch (e) { /* sin almacenamiento */ } window.claude?.hot?.snapshot?.(() => ST); };
const VID = window.VIDEOS || {};
const porId = id => LEC.find(l => l.id === id), hecha = l => (ST.q[l.id] || 0) >= 4;
const mezclar = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; };
function copiar(t, b) { const o = b.textContent, f = m => { b.textContent = m; setTimeout(() => b.textContent = o, 1800); }; try { navigator.clipboard.writeText(t).then(() => f('Copiado'), () => f('No se pudo copiar')); } catch (e) { f('No se pudo copiar'); } }
const leer = s => { s = String(s).trim().replace(/[−–]/g, '-').replace(/s\/|us\$|%|\s/gi, ''); if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(s)) s = s.replace(/,/g, ''); else if (/^-?\d+,\d+$/.test(s)) s = s.replace(',', '.'); return s === '' ? NaN : Number(s); };
const cerca = (x, r) => Math.abs(x - r) <= Math.max(Math.abs(r) * .005, Math.abs(r) < 10 ? .011 : Math.abs(r) < 1000 ? .11 : 1.01);

// ---------- laboratorios ----------
function lab(host, labs, pre) {
  let act = Math.min(ST.lab[pre + '.t'] || 0, labs.length - 1);
  const pinta = () => {
    const L = labs[act], k = pre + '.' + act;
    host.innerHTML = (labs.length > 1 ? `<div class="tabs scroll" role="tablist">${labs.map((x, i) => `<button role="tab" id="${pre}-tab${i}" aria-selected="${i === act}" data-t="${i}">${x.n}</button>`).join('')}</div>` : '') + `<p class="des">${L.d}</p><div class="cu"></div>`;
    host.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { act = +b.dataset.t; ST.lab[pre + '.t'] = act; guardar(); pinta(); host.querySelector(`[data-t="${act}"]`).focus({ preventScroll: true }); });
    const cu = host.querySelector('.cu');
    if (L.tipo === 'custom') L.m(cu, { v: ST.lab[k] }, v => { ST.lab[k] = v; guardar(); });
    else if (L.tipo === 'clasif') clasif(cu, L, k); else calc(cu, L, k);
  };
  pinta();
}
function calc(el, L, k) {
  const num = L.cl === 'num', base = Object.fromEntries(L.c.map(c => [c[0], c[2]])), v = { ...base, ...(ST.lab[k] || {}) }, id = c => (k + '-' + c).replace(/\./g, '-');
  el.innerHTML = `<div class="lcu"><div class="lin-c">${L.pre ? `<div class="fila" style="margin-bottom:18px">${L.pre.map((p, i) => `<button class="btn" data-p="${i}">${p[0]}</button>`).join('')}</div>` : ''}
  ${L.c.map(([c, l, d, a, b, s, u]) => `<div class="cam"><span><label for="${id(c)}">${l}${u ? ` <small>(${u})</small>` : ''}</label><input type="number" inputmode="decimal" id="${id(c)}" data-c="${c}" step="any" ${num ? '' : `min="${a}" max="${b}"`}></span>${num ? '' : `<input type="range" data-c="${c}" min="${a}" max="${b}" step="${s}" aria-label="${l}">`}</div>`).join('')}
  <button class="btn" data-p="r">Restablecer</button></div><div class="sal" aria-live="polite"></div></div>`;
  const sal = el.querySelector('.sal'), pon = x => el.querySelectorAll('[data-c]').forEach(i => { if (i !== x) i.value = v[i.dataset.c]; });
  const cal = () => { const ab = sal.querySelector('details')?.open; try { sal.innerHTML = L.f(v, sal.clientWidth - 40); if (ab) sal.querySelector('details').open = true; } catch (e) { sal.innerHTML = vere('Revisa los valores: con esos datos no se puede calcular.', 'no'); } };
  el.oninput = e => { const c = e.target.dataset.c; if (!c) return; const x = parseFloat(e.target.value); if (!isFinite(x)) return; const d = L.c.find(y => y[0] === c); v[c] = num ? x : Math.min(d[4], Math.max(d[3], x)); if (d[5] === 1 && !num && !/días|%/.test(d[6] || '')) v[c] = Math.round(v[c]); pon(e.target); ST.lab[k] = { ...v }; guardar(); cal(); };
  el.onchange = () => pon(null);
  el.onclick = e => { const p = e.target.dataset?.p; if (p == null) return; Object.assign(v, p === 'r' ? base : L.pre[p][1]); pon(null); ST.lab[k] = { ...v }; guardar(); cal(); };
  pon(null); cal();
  if (calc.ro) calc.ro.disconnect(); let w0 = sal.clientWidth; calc.ro = new ResizeObserver(() => { if (Math.abs(sal.clientWidth - w0) > 8) { w0 = sal.clientWidth; cal(); } }); calc.ro.observe(sal);
}
function clasif(el, L, k) {
  const r = ST.lab[k] || {}; const dib = () => {
    const n = Object.keys(r).length, b = L.items.filter((x, i) => r[i] === x[1]).length;
    el.innerHTML = `<div class="sal"><div aria-live="polite">${vere(n === L.items.length ? `Acertaste ${b} de ${n}.` : `Respondidas: ${n} de ${L.items.length}`, n === L.items.length && b === n ? 'si' : '')}</div>${L.items.map(([t, c, x], i) => { const h = i in r; return `<div class="tar"><p><strong>${t}</strong></p><div class="fila" style="margin-top:10px">${L.cats.map((q, j) => `<button class="btn op ${h && j === c ? 'b' : h && j === r[i] ? 'm' : ''}" style="border-radius:999px" data-i="${i}" data-j="${j}" ${h ? 'disabled' : ''}>${q}</button>`).join('')}</div>${h ? `<p class="fb"><b class="${r[i] === c ? 'si' : 'no'}">${r[i] === c ? 'Correcto.' : 'No es esa.'}</b> ${x}</p>` : ''}</div>`; }).join('')}<button class="btn" data-i="r">Empezar de nuevo</button></div>`;
  };
  el.onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const i = b.dataset.i; if (i === 'r') Object.keys(r).forEach(x => delete r[x]); else r[i] = +b.dataset.j; ST.lab[k] = r; guardar(); dib(); (el.querySelector('.op:not(:disabled)') || el.querySelector('[data-i="r"]')).focus({ preventScroll: true }); };
  dib();
}

// ---------- ejercicio guiado y preguntas ----------
function guiado(el, l) {
  const r = ST.ej[l.id] || (ST.ej[l.id] = {}); const u = x => x === 'S/' ? 'S/' : x;
  const dib = foco => {
    el.innerHTML = `<p>${l.ej.e}</p>${l.ej.p.map(([p, v, un, s], i) => { const x = r[i] || {}, prev = i && !r[i - 1]?.ok; return prev ? '' : `<div class="paso"><p><strong>Paso ${i + 1}.</strong> ${p}</p>${x.ok ? `<p class="fb"><b class="si">${x.ok === 2 ? 'Procedimiento:' : 'Correcto.'}</b> ${s}</p>` : `<div class="fila"><input id="ej-${l.id}-${i}" inputmode="text" autocomplete="off" aria-label="Respuesta del paso ${i + 1}" placeholder="${u(un) || 'Número'}" value="${esc(x.v || '')}"><button class="btn p" data-r="${i}">Comprobar</button><button class="btn" data-v="${i}">Ver el procedimiento</button></div>${x.e ? `<p class="fb"><b class="no">${x.e}</b></p>` : ''}`}</div>`; }).join('')}${r[l.ej.p.length - 1]?.ok ? '<button class="btn" data-z="1">Repetir el ejercicio</button>' : ''}`;
    if (foco != null) el.querySelector(`#ej-${l.id}-${foco}`)?.focus({ preventScroll: true });
  };
  const ver = i => { const t = el.querySelector(`#ej-${l.id}-${i}`).value, n = leer(t), v = l.ej.p[i][1]; if (isNaN(n)) r[i] = { v: t, e: 'Escribe un número, por ejemplo 12,500.50' }; else if (cerca(n, v)) r[i] = { ok: 1 }; else r[i] = { v: t, e: cerca(-n, v) ? 'El número está bien. Revisa el signo.' : cerca(n * 100, v) ? 'Escríbelo en porcentaje.' : n > v ? 'Todavía no: tu resultado es muy alto.' : 'Todavía no: tu resultado es muy bajo.' }; guardar(); dib(r[i].ok ? i + 1 : i); };
  el.onclick = e => { const d = e.target.dataset; if (d.r) ver(+d.r); else if (d.v) { r[d.v] = { ok: 2 }; guardar(); dib(+d.v + 1); } else if (d.z) { ST.ej[l.id] = {}; Object.keys(r).forEach(k => delete r[k]); ST.ej[l.id] = r; guardar(); dib(0); } };
  el.onkeydown = e => { if (e.key === 'Enter' && e.target.id.startsWith('ej-')) ver(+e.target.id.split('-').at(-1)); };
  el.oninput = e => { const i = e.target.id.split('-').at(-1); r[i] = { ...(r[i] || {}), v: e.target.value }; guardar(); };
  dib();
}
// Con «slot» (un objeto dentro de ST) el orden de las opciones y las respuestas sobreviven a una recarga.
function preguntas(el, qs, fin, slot) {
  const S = slot || {}; if (!S.o || S.o.length !== qs.length) { S.o = qs.map(q => mezclar(q[1].map((_, i) => i))); S.r = {}; }
  const Q = qs.map((q, i) => ({ p: q[0], o: S.o[i].map(k => [q[1][k], k === 0]), x: q[2], l: q[3], k: q[4] })); let n = 0, ok = 0;
  el.innerHTML = '<p class="van" role="status"></p>' + Q.map((q, i) => `<div class="preg"><h3>${i + 1}. ${q.p}</h3><div class="ops">${q.o.map((o, j) => `<button class="op" data-q="${i}" data-o="${j}">${o[0]}</button>`).join('')}</div><div class="fb" aria-live="polite"></div></div>`).join('') + '<div class="fin" aria-live="polite"></div>';
  const van = () => { el.querySelector('.van').textContent = n ? `Respondidas: ${n} de ${Q.length}. Aciertos: ${ok}.` : ''; };
  const marca = (i, j, nueva) => {
    const q = Q[i], pr = el.querySelectorAll('.preg')[i], B = pr.querySelectorAll('.op'), c = q.o[j][1];
    B.forEach((y, t) => { y.disabled = true; if (q.o[t][1]) y.classList.add('b'); }); if (!c) B[j].classList.add('m'); n++; if (c) ok++;
    if (nueva) { S.r[i] = j; guardar(); }
    pr.querySelector('.fb').innerHTML = `<b class="${c ? 'si' : 'no'}">${c ? 'Correcto.' : 'No es esa.'}</b> ${q.x}${q.l && !c ? ` <a href="#${q.l}">Repasar la lección</a>` : ''}`;
  };
  Object.keys(S.r).forEach(i => { if (Q[i] && Q[i].o[S.r[i]]) marca(+i, S.r[i]); }); van(); if (n === Q.length) fin(ok, el.querySelector('.fin'));
  el.onclick = e => { const b = e.target.closest('.op'); if (!b || b.disabled) return; marca(+b.dataset.q, +b.dataset.o, true); van(); if (n === Q.length) fin(ok, el.querySelector('.fin')); };
}

// ---------- vistas ----------
const DUR = id => (VID[id] || '').match(/\d+:\d\d/)?.[0] || '';
const PRE = ['', 'Por qué existe la empresa, por dónde circula el dinero y quién lo cuida.', 'Cómo leer una empresa, encontrar su efectivo y mover dinero en el tiempo.', 'Medir deudas y activos, saber cuánto cuesta el dinero y quién le presta a los pequeños.', 'Diagnosticar, revisar, proyectar y decidir como en el trabajo real.', 'Un bloque adicional, más allá del sílabo: bonos, acciones y fondos, y los cuatro derivados que todos nombran y pocos explican.', 'Un bloque adicional: mide el riesgo, calcula cuánto vale una inversión, elige entre proyectos y evita quedarte sin efectivo.'];
const tarj = l => `<a class="not" href="#${l.id}">${hecha(l) ? '<em class="sello">Completada</em>' : ''}<strong>${l.t}</strong><span class="des">${VID[l.id].replace(/ Dura.*/, '')}</span>${obj(l.id)}</a>`;

const V = {
  inicio() {
    const n = LEC.filter(hecha).length, sig = LEC.find(l => !hecha(l));
    const k = sig ? sig.id : 'caso', tit = sig ? sig.t : 'Caso final';
    app.innerHTML = `<section class="port"><div class="tx"><h1>Sube piso por piso</h1><p>Aprende finanzas dentro de una empresa. Cada piso es una unidad: entra a la oficina, mira la historia y resuelve su problema de dinero.</p><a class="btn p" href="#${k}">${n ? `Continuar: ${tit}` : 'Empezar en el piso 1'}</a></div>${edificio()}</section>
    ${ORDEN.map(u => { const ls = LEC.filter(l => l.u === u), h = ls.filter(hecha).length, p = pisoN(u); return `<section class="band piso u${u}" id="piso-${p}" tabindex="-1" aria-labelledby="hp${p}"><header><img src="arte/piso${p}.webp" width="1000" height="346" alt="" loading="lazy"><div><p class="eu">Piso ${p}: ${OFI[u]}</p><h2 id="hp${p}">${UNI[u].t}</h2><p>${PRE[u]}</p><p class="ha">${h ? `${h} de ${ls.length} completadas` : `${ls.length} lecciones`}</p></div></header><div class="sala n${ls.length}">${ls.map(tarj).join('')}</div></section>`; }).join('')}
    <section class="band idea aho u6"><div><h2>¿Cuánto comprarán tus S/\u00a0100?</h2><p>El dinero cambia de valor con el tiempo. Cada moneda son S/\u00a010.</p><div id="mandos"></div><div class="fila" id="pre-b"><button type="button" class="btn" data-b="0">Bajo el colchón</button><button type="button" class="btn" data-b="1">Invertido al 8%</button><button type="button" class="btn" data-b="2">Empatado con los precios</button></div></div><div><div class="mon" id="mon"></div><p id="lec" aria-live="polite"></p><p><a href="#2-4">Ver la lección: valor del dinero en el tiempo</a></p></div></section>
    <section class="band dep u4">${obj('caso')}<div><h2>Caso final</h2><p>Una empresa ganó S/\u00a0401,850 y tiene la caja casi vacía. Averigua por qué, elige una salida y mira qué pasa.</p><div class="fila"><a class="btn p" href="#caso">Resolver el caso</a></div></div></section>
    <section class="band u5"><h2>La economía hoy</h2><p style="font-size:17px;font-weight:400;margin-top:12px">Datos oficiales que usarás en las lecciones, con su fecha.</p><div class="datos">
    ${[['4.50%', 'Tasa de referencia del BCRP, 10 de diciembre de 2026'], ['6.27%', 'Inflación anual de Lima, noviembre de 2026. La meta es de 1% a 3%'], ['3.1%', 'Morosidad del sistema financiero, setiembre de 2026 (SBS)'], ['S/ 3.477', 'Dólar interbancario al cierre del 14 de diciembre de 2026 (BCRP)'], ['S/ 125,100', 'Tope del seguro de depósitos, diciembre de 2026 a febrero de 2027'], ['29.5%', 'Impuesto a la renta, régimen general (SUNAT)']].map(x => `<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div></section>
    <section class="band" style="padding-top:0"><h2>Cómo estudiar aquí</h2><p style="margin-top:12px">Una lección queda completada con cuatro aciertos de cinco en sus preguntas.</p><div class="dos" style="margin-top:28px"><div><h3>Primero entiende</h3><p>Cada lección explica el tema desde cero, con comparaciones de la vida diaria y ejemplos resueltos paso a paso.</p></div><div><h3>Después practica</h3><p>El ejercicio guiado revisa cada número y te dice si vas alto o bajo. Luego el laboratorio te deja mover los valores, con instrucciones.</p></div><div><h3>Practica sin repetir</h3><p>La <a href="#practica">práctica</a> crea ejercicios con números nuevos cada vez, con su procedimiento.</p></div><div><h3>Decide como gerente</h3><p>El <a href="#caso">caso final</a> junta todo: diagnosticas, eliges y vives las consecuencias.</p></div></div></section>`;
    montarEdificio(); montarAhorro(ST, guardar);
  },
  leccion(l) {
    const ls = LEC.filter(x => x.u === l.u), i = LEC.indexOf(l), a = LEC[i - 1], b = LEC[i + 1];
    app.innerHTML = `<div class="u${l.u}"><section class="band cab"><div><p class="mini">Piso ${pisoN(l.u)}: ${OFI[l.u]}. ${nomU(l.u)}</p><h1>${l.t}</h1><p>${l.obj}</p><nav class="cinta" aria-label="Lecciones de la unidad">${ls.map(x => `<a href="#${x.id}" ${x === l ? 'aria-current="page"' : ''} aria-label="${x.t}">${x.c.join(' ').replace('- ', '')}</a>`).join('')}</nav>${ascensor(l.u)}</div>${obj(l.id)}</section>
    <section class="band idea"><p>${l.idea}</p><div class="saltos">${[...(VID[l.id] ? [['vid', 'Video']] : []), ['teo', 'Teoría'], ['err', 'Errores comunes'], ['eje', 'Ejercicio guiado'], ['labo', 'Laboratorio'], ['pre', 'Preguntas']].map(x => `<a href="#${l.id}" data-s="${x[0]}">${x[1]}</a>`).join('')}</div></section>
    ${VID[l.id] ? `<section class="band" id="vid"><h2 style="margin-bottom:16px">Primero, mira la historia</h2><video controls playsinline preload="none" poster="arte/${l.id}.jpg" src="videos/${l.id}.mp4" aria-label="Video: ${l.t}"></video><p style="margin-top:12px">${VID[l.id]}</p></section>` : ''}
    <section class="band teo" id="teo"><nav class="ind" aria-label="Contenido de la teoría"><details ${innerWidth > 980 ? 'open' : ''}><summary>En esta lección</summary><ol></ol></details></nav><div class="txt"><h2>La teoría, desde cero</h2>${TEO[l.id]}</div></section>
    <section class="band" id="err" style="padding-top:0"><h2 style="margin-bottom:20px">Errores comunes</h2><div class="errs">${l.err.map(x => `<div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join('')}</div></section>
    <section class="band idea" id="eje"><h2>Ahora tú: ejercicio guiado</h2><h3 style="margin:10px 0">${l.ej.t}</h3><div class="gui" style="font-size:17px"></div></section>
    <section class="band" id="labo"><h2>Laboratorio</h2><p style="margin:10px 0 8px"><strong>Ya conoces la teoría. Pruébala así:</strong></p><ol style="margin-bottom:24px">${PRU[l.id].map(x => `<li>${x}</li>`).join('')}</ol><div class="lab"></div></section>
    <section class="band" id="pre" style="padding-top:0"><h2 style="margin-bottom:18px">Ponte a prueba</h2><div class="pq"></div></section>
    <nav class="band sig" style="padding-block:0" aria-label="Siguiente lección">${a ? `<a href="#${a.id}"><small>Anterior</small>${a.t}</a>` : '<span></span>'}<a href="#${b ? b.id : 'caso'}"><small>Siguiente</small>${b ? b.t : 'Caso final'}</a></nav></div>`;
    app.querySelectorAll('#teo .txt h3').forEach((h, k) => { h.id = 't' + k; const li = document.createElement('li'), a = document.createElement('a'); a.href = '#' + l.id; a.textContent = h.textContent.replace(/^\d+\. /, ''); a.onclick = e => { e.preventDefault(); if (innerWidth <= 980) app.querySelector('.ind details').open = false; h.scrollIntoView(); }; li.append(a); app.querySelector('.ind ol').append(li); });
    lab(app.querySelector('.lab'), l.labs, l.id); guiado(app.querySelector('#eje .gui'), l);
    const hacer = () => preguntas(app.querySelector('.pq'), l.q, (ok, f) => { ST.q[l.id] = Math.max(ST.q[l.id] || 0, ok); guardar(); f.innerHTML = vere(ok >= 4 ? `${ok} de 5. Lección completada.` : `${ok} de 5. Con 4 completas la lección.`, ok >= 4 ? 'si' : '') + `<div class="fila"><button class="btn" id="otra">Intentar de nuevo</button>${ok >= 4 ? `<a class="btn p" href="#${b ? b.id : 'caso'}">Siguiente: ${b ? b.t : 'caso final'}</a>` : ''}</div>`; f.querySelector('#otra').onclick = () => { delete ST.pq[l.id]; guardar(); hacer(); document.getElementById('pre').scrollIntoView(); }; }, ST.pq[l.id] || (ST.pq[l.id] = {})); hacer();
    app.querySelectorAll('[data-s]').forEach(x => x.onclick = e => { e.preventDefault(); document.getElementById(x.dataset.s).scrollIntoView(); });
  },
  videos() {
    app.innerHTML = `<section class="band"><h1>Videos</h1><p style="margin-top:14px;font-size:19px">Una historia animada por lección. Míralas en orden o úsalas para repasar.</p><div class="fila filtro" role="group" aria-label="Unidad">${ORDEN.map(k => `<button type="button" class="btn" data-u="${k}" aria-pressed="${k === (ST.lab.vu || 1)}">${UNI[k].t}</button>`).join('')}</div></section>
      ${ORDEN.map(u => `<section class="band u${u}" data-un="${u}" ${u === (ST.lab.vu || 1) ? '' : 'hidden'} style="padding-top:0"><h2>${UNI[u].t}</h2><div class="vids">${LEC.filter(l => l.u === u && VID[l.id]).map(l => `<a href="#${l.id}" data-l="${l.id}"><span class="pan">${obj(l.id)}<i></i></span><strong>${l.t}</strong><span>${VID[l.id]}</span></a>`).join('')}</div></section>`).join('')}`;
    app.querySelector('.filtro').onclick = e => { const b = e.target.closest('[data-u]'); if (!b) return; ST.lab.vu = +b.dataset.u; guardar(); app.querySelectorAll('.filtro .btn').forEach(x => x.setAttribute('aria-pressed', x === b)); app.querySelectorAll('[data-un]').forEach(x => { x.hidden = x.dataset.un !== b.dataset.u; }); };
    app.querySelectorAll('[data-l]').forEach(a => a.onclick = () => { V.salto = 'vid'; });
  },
  laboratorios() {
    app.innerHTML = `<section class="band"><h1>Laboratorios</h1><p style="margin-top:14px;font-size:19px">Todas las calculadoras y simuladores. Cada uno se entiende mejor después de leer la teoría de su lección.</p><div class="fila filtro" role="group" aria-label="Unidad">${ORDEN.map(k => `<button type="button" class="btn" data-u="${k}" aria-pressed="${k === (ST.lab.vu || 1)}">${UNI[k].t}</button>`).join('')}</div></section>${ORDEN.map(u => `<section class="band u${u}" data-un="${u}" ${u === (ST.lab.vu || 1) ? '' : 'hidden'} style="padding-top:0"><h2>${UNI[u].t}</h2><div class="lbl">${LEC.filter(l => l.u === u).map(l => `<div>${obj(l.id)}<div><h3>${l.t}</h3><ul>${l.labs.map((b, i) => `<li><a href="#${l.id}" data-l="${l.id}" data-n="${i}">${b.n}</a></li>`).join('')}</ul></div></div>`).join('')}</div></section>`).join('')}`;
    app.querySelector('.filtro').onclick = e => { const b = e.target.closest('[data-u]'); if (!b) return; ST.lab.vu = +b.dataset.u; guardar(); app.querySelectorAll('.filtro .btn').forEach(x => x.setAttribute('aria-pressed', x === b)); app.querySelectorAll('[data-un]').forEach(x => { x.hidden = x.dataset.un !== b.dataset.u; }); };
    app.querySelectorAll('[data-l]').forEach(a => a.onclick = () => { ST.lab[a.dataset.l + '.t'] = +a.dataset.n; guardar(); V.salto = 'labo'; });
  },
  practica() {
    app.innerHTML = `<section class="band"><h1>Práctica</h1><p style="margin:14px 0 24px;font-size:19px">Elige un tema o mézclalos todos. Los números cambian cada vez.</p><div class="fila" id="tem"></div><div id="ejer" style="margin-top:30px" class="pila"></div></section>`;
    let t = ST.lab.pt || 'Todos', E, b = 0, n = 0; const te = document.getElementById('tem'), ej = document.getElementById('ejer');
    const nuevo = f => { const k = t === 'Todos' ? Object.keys(GEN)[az(0, Object.keys(GEN).length - 1)] : t, g = GEN[k], x = g[1](); E = { k, l: g[0], p: x[0], r: x[1], u: x[2], s: x[3], c: 0 }; dib(''); if (f) document.getElementById('res').focus({ preventScroll: true }); };
    const dib = m => { ej.innerHTML = `<div class="preg pila"><p class="mut"><strong>${E.k}</strong></p><h3 style="font-size:23px;line-height:1.35;font-weight:600;max-width:56ch">${E.p}</h3><div class="fila" style="align-items:center"><input class="res" id="res" autocomplete="off" aria-label="Tu respuesta" placeholder="${E.u || 'Número'}" ${E.c ? 'disabled' : ''} value="${esc(E.v || '')}">${E.c ? '<button class="btn p" id="nue">Otro ejercicio</button>' : '<button class="btn p" id="com">Comprobar</button><button class="btn" id="sol">Ver la solución</button>'}</div><div class="fb" aria-live="polite">${m}</div></div><p>Aciertos en esta visita: <strong>${b} de ${n}</strong>. <a href="#${E.l}">Repasar la lección</a></p>`; };
    const cierra = (ok, m) => { n++; if (ok) b++; E.c = 1; dib(m + ' ' + E.s); document.getElementById('nue').focus({ preventScroll: true }); };
    const com = () => { E.v = document.getElementById('res').value; const x = leer(E.v); if (isNaN(x)) return dib('<b class="no">Escribe un número.</b>'); if (cerca(x, E.r)) cierra(1, '<b class="si">Correcto.</b>'); else if (E.i) cierra(0, '<b class="no">No es ese valor.</b>'); else { E.i = 1; dib(`<b class="no">${cerca(-x, E.r) && x ? 'Revisa el signo.' : x > E.r ? 'Muy alto.' : 'Muy bajo.'}</b> Te queda un intento.`); document.getElementById('res').select(); } };
    ej.onclick = e => { const i = e.target.id; if (i === 'com') com(); else if (i === 'sol') { E.v = document.getElementById('res').value; cierra(0, '<b>Procedimiento:</b>'); } else if (i === 'nue') nuevo(1); }; ej.onkeydown = e => { if (e.key === 'Enter' && e.target.id === 'res') { e.preventDefault(); com(); } };
    const bot = () => te.innerHTML = ['Todos', ...Object.keys(GEN)].map(k => `<button class="btn" data-k="${k}" aria-pressed="${k === t}">${k}</button>`).join(''); te.onclick = e => { const k = e.target.dataset.k; if (!k) return; t = ST.lab.pt = k; guardar(); bot(); te.querySelector(`[data-k="${k}"]`).focus({ preventScroll: true }); nuevo(); }; bot(); nuevo();
  },
  examen() {
    const T = Object.fromEntries(LEC.flatMap(l => l.q.map((x, i) => [l.id + '.' + i, [x[0], x[1], x[2], l.id]]))), vale = ST.exa && ST.exa.k?.length === 20 && ST.exa.k.every(k => T[k]);
    if (!vale) { ST.exa = { k: mezclar(Object.keys(T)).slice(0, 20) }; }
    const otro = () => { ST.exa = null; guardar(); V.examen(); scrollTo(0, 0); }, sigue = vale && Object.keys(ST.exa.r || {}).length;
    app.innerHTML = `<section class="band"><h1>Examen</h1><p style="margin:16px 0 10px;font-size:19px">Veinte preguntas al azar de las veinticuatro lecciones. Cada acierto vale un punto. Tus respuestas se guardan en este navegador: puedes salir y seguir después.${ST.ex != null ? ` Tu mejor nota es <strong>${ST.ex} de 20</strong>.` : ''}</p>${sigue && sigue < 20 ? '<div class="fila" style="margin-top:16px"><button class="btn p" id="seguir">Seguir donde me quedé</button><button class="btn" id="cero">Empezar otro examen</button></div>' : ''}<h2 class="oculto">Preguntas</h2><div class="pq"></div></section>`;
    preguntas(app.querySelector('.pq'), ST.exa.k.map(k => T[k]), (ok, f) => { ST.ex = Math.max(ST.ex || 0, ok); guardar(); f.innerHTML = vere(`Nota: ${ok} de 20. ${ok >= 17 ? 'Dominas el curso.' : ok >= 14 ? 'Vas muy bien.' : ok >= 11 ? 'Aprobado, con temas por reforzar.' : 'Repasa las lecciones enlazadas y vuelve a intentarlo.'}`, ok >= 11 ? 'si' : 'no') + `<div class="fila"><button class="btn p" id="otro">Nuevo examen</button></div>`; f.querySelector('#otro').onclick = otro; }, ST.exa); guardar();
    const c = document.getElementById('cero'); if (c) { c.onclick = otro; document.getElementById('seguir').onclick = () => { const p = [...app.querySelectorAll('.preg')].find(x => x.querySelector('.op:not(:disabled)')); p.scrollIntoView(); p.querySelector('.op').focus({ preventScroll: true }); }; }
  },
  formulas(sub) {
    let u = ST.lab.fu ?? (innerWidth < 800 ? 1 : 0);
    app.innerHTML = `<section class="band pila"><h1>Fórmulas</h1><input class="busca" id="bus" type="search" placeholder="Buscar: cuota, WACC, ciclo…" aria-label="Buscar fórmula"><div class="fila filtro" role="group" aria-label="Unidad"></div><div id="lis"></div></section>`;
    const B = document.getElementById('bus'), F = app.querySelector('.filtro'); if (sub) B.value = sub;
    const f = () => { const t = plano(B.value), r = Object.values(FO).filter(x => t ? plano(x[0] + x[2] + porId(x[3]).t).includes(t) : !u || x[3][0] == u); F.hidden = !!t; F.innerHTML = [0, ...ORDEN].map(k => `<button type="button" class="btn" data-u="${k}" aria-pressed="${k === u}">${k ? UNI[k].t : 'Todas'}</button>`).join(''); document.getElementById('lis').innerHTML = r.length ? ORDEN.map(u => { const s = r.filter(x => x[3][0] == u); return s.length ? `<div class="u${u}"><h2 style="margin:34px 0 18px">${UNI[u].t}</h2><div class="dos">${s.map(x => `<div class="fx"><a href="#${x[3]}">${x[0]}</a><b style="margin-top:8px">${x[1]}</b><span>${x[2]}</span></div>`).join('')}</div></div>` : ''; }).join('') : '<p>No hay fórmulas con ese texto. Prueba con otra palabra.</p>'; };
    B.oninput = f; F.onclick = e => { const b = e.target.closest('[data-u]'); if (!b) return; u = ST.lab.fu = +b.dataset.u; guardar(); f(); F.querySelector(`[data-u="${u}"]`).focus({ preventScroll: true }); }; f();
  },
  glosario(sub) {
    app.innerHTML = `<section class="band pila"><h1>Glosario</h1><input class="busca" id="bus" type="search" placeholder="Buscar un término" aria-label="Buscar término"><nav class="letras" aria-label="Ir a una letra"></nav><div id="lis"></div></section>`;
    const B = document.getElementById('bus'), K = app.querySelector('.letras'), ini = x => plano(x[0])[0].toUpperCase(); if (sub) B.value = sub;
    const f = () => { const t = plano(B.value), r = GLOS.filter(x => plano(x[0] + ' ' + x[1]).includes(t)); document.getElementById('lis').innerHTML = r.length ? tb(['Término', 'Qué significa', 'Lección'], r.map(x => [`<strong>${x[0]}</strong>`, x[1], `<a href="#${x[2]}">${porId(x[2]).t}</a>`]), 'stack') : '<p>No encontramos ese término. Revisa la ortografía o prueba con un sinónimo.</p>'; K.hidden = r.length < 25; K.innerHTML = [...new Set(r.map(ini))].map(x => `<button type="button" data-x="${x}">${x}</button>`).join(''); document.querySelectorAll('#lis tbody tr').forEach((tr, i) => { tr.dataset.x = ini(r[i]); }); };
    B.oninput = f; K.onclick = e => { const x = e.target.dataset.x; if (x) document.querySelector(`#lis tr[data-x="${x}"]`).scrollIntoView({ behavior: 'instant' }); }; f();
  },
  fuentes() {
    app.innerHTML = `<section class="band txt"><h1>Fuentes</h1><p>Los datos actuales tienen corte al 21 de diciembre de 2026. Antes de citarlos en un trabajo, abre la fuente y confirma si hay una cifra más reciente.</p>${FUENTES.map(([t, r]) => `<h2 style="margin-top:34px">${t}</h2>${tb(['Fuente', 'Para qué se usó'], r.map(x => [`<a href="${x[1]}">${x[0]}</a>`, x[2]]), 'stack')}`).join('')}<h2 style="margin-top:34px">Libros del sílabo</h2><ul>${LIBROS.map(x => `<li>${x}</li>`).join('')}</ul><p>La teoría resume ideas estándar de estos libros con palabras propias. Verifica la página en la edición de tu biblioteca antes de citarlos.</p><h2 style="margin-top:34px">Precisiones</h2><ul><li>El sílabo menciona «NIIF 32» y «NIIF 36». Los nombres correctos son <strong>NIC 32</strong> y <strong>NIC 36</strong>.</li><li>La tasa libre de riesgo en dólares y el rendimiento del bono peruano provienen de proveedores de datos financieros, no de una publicación del BCRP.</li><li>Los simuladores simplifican la realidad. Cada uno indica sus supuestos.</li></ul></section>`;
  },
  caso() {
    const c = ST.caso, PR = [['A la empresa le falta efectivo', 'Es el síntoma. ¿Por qué falta?'], ['El banco cobra intereses muy altos', 'Los intereses pesan, pero la operación los cubre seis veces.'], ['Creció sobre lo sostenible y su dinero quedó en clientes e inventario', ''], ['El negocio no es rentable', 'Su margen es estable y crea valor: el EVA fue positivo.']];
    const pasoB = (n, t, h) => `<section class="band ${n % 2 ? '' : 'idea'}" id="cp${n}" style="${n % 2 ? '' : 'font-size:17px'}"><h2 style="margin-bottom:16px">${t}</h2><div class="pila" style="font-size:17px">${h}</div></section>`;
    let h = `<section class="band cab u4"><div><h1>Caso final: ganar y quedarse sin caja</h1><p>Es enero de 2026. Eres la nueva persona a cargo de finanzas de Distribuidora Andina Ficticia S.A.C. El directorio decide mañana.</p></div>${obj('caso')}</section>` +
      pasoB(1, 'Lo que encuentras en tu escritorio', `<div class="dos"><div class="nota"><h4>Gerente general</h4><p style="font-size:17px">«¡Récord! Vendimos S/ 5.2 millones, 30% más, y ganamos S/ 401,850. Quiero otro año igual y el mismo dividendo».</p></div><div class="nota"><h4>Tesorería</h4><p style="font-size:17px">«Tenemos S/ 52,050 en el banco. No sé cómo cerraré la planilla de enero».</p></div><div class="nota"><h4>El banco</h4><p style="font-size:17px">«Su préstamo de S/ 950,000 vence en marzo. Para renovarlo necesitamos ver un plan».</p></div><div class="nota"><h4>Ventas</h4><p style="font-size:17px">«Si dejamos de dar 90 días a los mayoristas, se van con la competencia».</p></div></div>` + kp([['−S/ 258,150', 'Flujo de operación 2025', 'no'], ['76 días', 'Para cobrar; antes 54'], ['104 días', 'De inventario; antes 84'], ['0.75', 'Prueba ácida', 'no'], ['12.9%', 'Crecimiento sostenible']])) +
      pasoB(2, '1. ¿Cuál es el problema central?', `<div class="ops">${PR.map((x, i) => `<button class="op ${c.p === i ? (i === 2 ? 'b' : 'm') : ''}" data-p="${i}">${x[0]}</button>`).join('')}</div>${c.p != null ? `<p style="font-size:17px;font-weight:400" class="fb"><b class="${c.p === 2 ? 'si' : 'no'}">${c.p === 2 ? 'Exacto.' : 'Mira más hondo.'}</b> ${c.p === 2 ? 'Es una causa, tiene cifras y la gerencia puede actuar sobre ella.' : PR[c.p][1]}</p>` : ''}`);
    if (c.p === 2) h += pasoB(3, '2. ¿Qué recomiendas?', `<p>Las tres alternativas suponen que el banco renueva la deuda actual e invierten S/ 300,000 en activo fijo.</p><div class="dos">${Object.entries(ALT).map(([k, a]) => `<div class="tar"><h3>${k}. ${a[0]}</h3><p style="margin:8px 0 14px">${a[1]}</p><button class="btn" data-a="${k}" aria-pressed="${c.a === k}">${c.a === k ? 'Elegida' : 'Elegir esta'}</button></div>`).join('')}</div>`);
    if (c.p === 2 && c.a) {
      const e = c.e || 'bas', r = correr(c.a, e), al = r.pa < .8;
      const T_ = { A: ['Creciste, pero dependes más del banco. El ciclo de efectivo sigue igual de largo.', 'La deuda nueva se dispara justo cuando los clientes pagan más tarde.', 'Vender más también pidió más deuda. El éxito te sale caro.'], B: ['El dinero que faltaba estaba en tus propios clientes y tu almacén.', 'Cobrar más rápido amortiguó el golpe. Aun así, vigila la caja cada semana.', 'Creces fuerte y casi sin depender de nadie.'], C: ['Hay caja, pero los socios pusieron S/ 500,000 y el ciclo no cambió.', 'El aporte evitó una crisis. El problema de fondo volverá en 2027.', 'El aporte alcanza para crecer, aunque la causa sigue intacta.'] }[c.a][{ bas: 0, pes: 1, opt: 2 }[e]];
      h += pasoB(4, '3. Vive el año 2026', `<p style="font-size:17px;font-weight:400">Cambia el tipo de año y mira cómo resiste tu decisión.</p><div class="fila">${Object.entries(ESC).map(([k, x]) => `<button class="btn" data-e="${k}" aria-pressed="${k === e}">${x[0]}</button>`).join('')}</div><div class="sal" style="padding:0" aria-live="polite">${vere(T_, al ? 'no' : 'si')}${kp([[S(r.ef), 'Efectivo al cierre'], [S(r.lin), 'Deuda nueva', r.lin ? 'no' : 'si'], [N(r.pa, 2), 'Prueba ácida', r.pa < .8 ? 'no' : 'si'], [S(r.un), 'Utilidad neta'], [S(r.feo), 'Flujo de operación'], [S(r.eva), 'EVA']])}<details class="det"><summary>Ver los estados proyectados</summary><div class="dos">${tablaPro(r)}${tablaBal(r)}${tablaFlu(r)}</div></details></div>`) +
        pasoB(5, '4. Compara con los mismos criterios', `<p>Año ${ESC[e][0].toLowerCase()}. En el pesimista, los clientes se atrasan casi 14 días más en las tres alternativas.</p>${(() => { const R = 'ABC'.split('').map(k => correr(k, e)), f = (t, g, m) => { const v = R.map(g), b = m === 'max' ? Math.max(...v) : m === 'min' ? Math.min(...v) : null; return [t, ...v.map((x, i) => { const s = x && Math.abs(x) < 50 ? N(x, 2) : N(x); return b != null && Math.abs(x - b) < .005 ? `<strong class="si">${s}</strong>` : s; })]; }; return tb(['', 'A. Banco', 'B. Ordenar', 'C. Socios'], [f('Efectivo al cierre', x => x.ef, 'max'), f('Deuda nueva', x => x.lin, 'min'), f('Prueba ácida', x => x.pa, 'max'), f('Flujo de operación', x => x.feo, 'max'), f('Utilidad neta', x => x.un, 'max'), f('EVA', x => x.eva, 'max'), f('Ciclo de efectivo (días)', x => x.ccc, 'min'), ['Dinero de los socios', '0', '0', '500,000'], ['Ataca la causa', 'No', '<strong class="si">Sí</strong>', 'No']]); })()}<p>No hay una respuesta única. <strong>B</strong> sale mejor en valor y ciclo porque ataca la causa, pero depende de ejecutarla bien y de no perder clientes. <strong>C</strong> da la mejor prueba ácida, si los socios tienen el dinero. <strong>A</strong> es la más rápida y la que más depende del banco. El ciclo mide los días de pago sobre el costo de ventas.</p>`) +
        pasoB(6, '5. Defiende tu decisión', `<label for="por" style="font-size:17px;font-weight:600">¿Por qué esta alternativa, qué puede salir mal y qué indicador vigilarás?</label><textarea id="por" style="margin-top:10px;font-weight:400">${esc(c.t || '')}</textarea>`) +
        pasoB(7, 'Tu informe para el directorio', `<div class="inf" id="inf"></div><button class="btn p" id="cop">Copiar el informe</button><button class="btn" data-z="1" style="margin-left:10px">Reiniciar el caso</button>`);
    }
    app.innerHTML = h;
    const inf = () => { const x = document.getElementById('inf'); if (!x) return; const b = correr(c.a, 'bas'), m = correr(c.a, 'pes'); x.innerHTML = `<h3>Financiamiento del crecimiento 2026</h3><p><strong>Recomendación.</strong> Aprobar la alternativa ${c.a}: ${ALT[c.a][0].toLowerCase()}. ${ALT[c.a][1]} En un año base cerraríamos con ${S(b.ef)} en caja y ${b.lin ? S(b.lin) + ' de deuda nueva' : 'sin deuda nueva'}.</p><p><strong>Problema.</strong> En 2025 las ventas crecieron 30%, frente a un crecimiento sostenible de 12.9%. Cobramos en 76 días y ya no en 54, y el inventario pasó de 84 a 104 días. Con una utilidad de S/ 401,850, la operación consumió S/ 258,150.</p><p><strong>Análisis.</strong> En un año pesimista la caja sería ${S(m.ef)}, la deuda nueva ${S(m.lin)} y la prueba ácida ${N(m.pa, 2)}. Cada día de cobro equivale a ${S(b.v / 360)}.</p><p><strong>Sustento y riesgos.</strong> <span id="sus"></span></p><p><strong>Seguimiento.</strong> Revisar la caja cada semana y los días de cobro cada mes. Convocar al directorio si la prueba ácida baja de 0.80 o si el banco no renueva los S/ 950,000 de marzo.</p>`; x.querySelector('#sus').textContent = c.t?.trim() || 'Escribe tu argumento en el paso anterior y aparecerá aquí.'; }; inf();
    const ir = (sel, id) => { guardar(); V.caso(); app.querySelector(sel)?.focus({ preventScroll: true }); if (id) document.getElementById(id)?.scrollIntoView(); };
    app.onclick = e => { const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.p) { c.p = +d.p; ir(`[data-p="${d.p}"]`, c.p === 2 ? 'cp3' : 0); } else if (d.a) { c.a = d.a; ir(`[data-a="${d.a}"]`, 'cp4'); } else if (d.e) { c.e = d.e; ir(`[data-e="${d.e}"]`); } else if (d.z) { ST.caso = {}; guardar(); V.caso(); scrollTo(0, 0); } else if (b.id === 'cop') copiar(document.getElementById('inf').innerText, b); };
    app.oninput = e => { if (e.target.id === 'por') { c.t = e.target.value; guardar(); inf(); } };
  }
};
const plano = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

const TIT = { videos: 'Videos', laboratorios: 'Laboratorios', caso: 'Caso final', practica: 'Práctica', examen: 'Examen', formulas: 'Fórmulas', glosario: 'Glosario', fuentes: 'Fuentes' };
function ruta() {
  const [h, sub] = (decodeURIComponent(location.hash.slice(1)) || 'inicio').split(/\/(.*)/s), l = porId(h), v = l ? null : TIT[h] ? h : 'inicio';
  app.onclick = app.oninput = null; document.body.className = l ? 'u' + l.u : v === 'caso' ? 'u4' : 'u0';
  l ? V.leccion(l) : V[v](sub);
  document.title = l ? `${l.t} · Fundamentos de finanzas` : TIT[v] ? `${TIT[v]} · Fundamentos de finanzas` : 'Fundamentos de finanzas';
  document.querySelectorAll('#nav a, #indice a').forEach(a => { a.hash === '#' + (v || h) ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  document.querySelector('#nav button').classList.toggle('on', !!l);
  const d = V.salto || (l && sub); V.salto = null; const e = d && document.getElementById(d);
  if (e) requestAnimationFrame(() => e.scrollIntoView({ behavior: 'instant' })); else scrollTo({ top: 0, behavior: 'instant' });
}
// ---------- menú con buscador ----------
const MEN = document.getElementById('indice'), BUS = document.getElementById('buscar');
MEN.querySelector('.todo').innerHTML = [['Estudiar', ['inicio', 'videos', 'laboratorios']], ['Practicar', ['practica', 'examen', 'caso']], ['Consultar', ['formulas', 'glosario', 'fuentes']]].map(([t, x]) => `<div class="gru"><h2>${t}</h2>${x.map(k => `<a href="#${k}">${TIT[k] || 'Inicio'}</a>`).join('')}</div>`).join('') + ORDEN.map(u => `<div class="gru u${u} uni"><h2>${pisoN(u)}. ${OFI[u]}</h2>${LEC.filter(l => l.u === u).map(l => `<a href="#${l.id}" data-id="${l.id}">${l.t}</a>`).join('')}</div>`).join('');
const AREA_ = document.createElement('textarea'), limpio = x => { AREA_.innerHTML = String(x).replace(/<[^>]+>/g, ' '); return AREA_.value.replace(/\s+/g, ' ').trim(); };
let IDX; const indexa = () => IDX || (IDX = [...LEC.flatMap(l => [['Lección', l.t, l.obj + ' ' + l.idea, l.id], ...[...TEO[l.id].matchAll(/<h3[^>]*>(.*?)<\/h3>/gs)].map((m, i) => ['Teoría', limpio(m[1]).replace(/^\d+\. /, ''), '', `${l.id}/t${i}`, l.t]), ...l.labs.map(b => ['Laboratorio', b.n, limpio(b.d), `${l.id}/labo`, l.t])]), ...Object.values(FO).map(x => ['Fórmula', limpio(x[0]), limpio(x[2]), 'formulas/' + limpio(x[0]), porId(x[3]).t]), ...GLOS.map(x => ['Glosario', limpio(x[0]), limpio(x[1]), 'glosario/' + limpio(x[0]), porId(x[2]).t])].map(x => [...x, plano(x[1]), plano(x[2])]).filter((x, i, a) => a.findIndex(y => y[0] === x[0] && y[1] === x[1] && y[3] === x[3]) === i));
const buscar = () => {
  const w = plano(BUS.value.trim()).split(/\s+/).filter(x => x.length > 1), res = MEN.querySelector('.res-b'), n = MEN.querySelector('.cuan'); MEN.querySelector('.todo').hidden = !!w.length; res.textContent = ''; n.textContent = ''; if (!w.length) return;
  const r = indexa().map(x => { const p = x.at(-2), q = x.at(-1); let z = 0; for (const k of w) { if (p.includes(k)) z += p.startsWith(k) ? 5 : 3; else if (q.includes(k)) z++; else return null; } return [z + (x[0] === 'Lección' ? 1 : 0), x]; }).filter(Boolean).sort((a, b) => b[0] - a[0]).slice(0, 14);
  r.forEach(([, x]) => { const a = document.createElement('a'), b = document.createElement('b'), s = document.createElement('small'); a.href = '#' + x[3].split('/').map((k, i) => i ? encodeURIComponent(k) : k).join('/'); b.textContent = x[1]; s.textContent = x[0] + (x.length > 6 ? ' · ' + x[4] : ''); a.append(b, s); res.append(a); });
  n.textContent = r.length ? `${r.length} ${r.length === 1 ? 'resultado' : 'resultados'}` : `No hay resultados para «${BUS.value.trim()}». Prueba con una sola palabra.`;
};
const abrir = foco => { MEN.querySelectorAll('[data-id]').forEach(a => a.classList.toggle('ok', hecha(porId(a.dataset.id)))); BUS.value = ''; buscar(); MEN.showModal(); if (foco) BUS.focus(); else MEN.querySelector('.x').focus(); };
BUS.oninput = buscar; MEN.onclick = e => { if (e.target === MEN || e.target.closest('.x')) MEN.close(); const a = e.target.closest('a'); if (a) { MEN.close(); if (a.hash === location.hash) ruta(); } };
document.querySelectorAll('[data-abre]').forEach(b => { b.onclick = () => abrir(b.dataset.abre === 'busca'); });
addEventListener('keydown', e => { if (e.key === '/' && !e.ctrlKey && !e.metaKey && !MEN.open && !e.target.closest('input,select,textarea,dialog')) { e.preventDefault(); abrir(true); } });
document.querySelector('.salta').onclick = e => { e.preventDefault(); app.tabIndex = -1; app.focus(); };

const arranca = d => { if (d && d.lab) ST = { ...ST, ...d }; addEventListener('hashchange', ruta); ruta(); };
window.claude?.hot?.ready ? window.claude.hot.ready(arranca) : arranca(window.claude?.hot?.data);
