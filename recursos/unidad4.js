// Unidad 4
Object.assign(FO, {
  fer: ['Financiamiento externo requerido', 'FER = Activo proyectado − (Pasivo + Patrimonio proyectados antes de la nueva deuda)', 'Si es positivo, falta dinero. Si es negativo, sobra y va a caja.', '4-3'],
  cir: ['Línea con intereses, sin circularidad', `L = ${fr('FER₀', '1 − (1 − t) × i × fracción del año')}`, 'FER₀: necesidad sin intereses nuevos. i: tasa. Evita activar el cálculo iterativo en Excel.', '4-3'],
  cal: ['Calidad de la utilidad', `${fr('Flujo de operación', 'Utilidad neta')}`, 'Cerca de 1 o más: la utilidad se convierte en caja. Negativo: revisa cobranzas e inventarios.', '4-2']
});

// Lectura de notas: [texto, ¿es alerta?, explicación]
const NOTAS = [
  ['Nota 2. Bases de preparación', [['Los estados financieros se preparan de acuerdo con las NIIF. ', 0, 'Es la declaración habitual.'], ['Durante el año, la gerencia amplió de 10 a 18 años la vida útil de los equipos. ', 1, 'Baja la depreciación y sube la utilidad sin vender más. Pregunta por qué.']]],
  ['Nota 6. Cuentas por cobrar', [['Las cuentas por cobrar se originan en la venta de mercadería. ', 0, 'Información normal del giro.'], ['El 28% del saldo corresponde a dos clientes mayoristas con plazo de 90 días. ', 1, 'Concentración: si uno falla, la caja no aguanta.'], ['La estimación de incobrables se redujo respecto del año anterior. ', 1, 'Las cobranzas crecieron 83% y son más lentas. La provisión debería subir.']]],
  ['Nota 7. Inventarios', [['Los inventarios se miden al costo o al valor neto realizable, el menor. ', 0, 'Es la regla de la NIC 2.'], ['El saldo incluye S/ 120,000 de mercadería sin movimiento por más de 180 días. ', 1, 'Puede haber que rematarla o darla de baja.']]],
  ['Nota 12. Obligaciones financieras', [['La deuda está denominada en soles. ', 0, 'Es buena señal: vende en la misma moneda.'], ['El préstamo de S/ 950,000 vence en marzo de 2026 y está garantizado con los inventarios. ', 1, 'Vence en tres meses y la caja es S/ 52,050. Es el riesgo más urgente.']]],
  ['Nota 15. Partes relacionadas', [['Existe un préstamo de S/ 60,000 a un accionista, sin intereses ni fecha de devolución. ', 1, 'Sale dinero de una empresa sin caja, en condiciones que no son de mercado.'], ['Las remuneraciones de la gerencia se revelan según la norma. ', 0, 'Revelación habitual.']]]
];
const PASOS = [['Rol', 'Actúa como analista de crédito de un banco peruano.', 'Orienta el criterio y el vocabulario.'], ['Datos', 'Usa solo estos datos de una distribuidora anonimizada: ventas 2024 S/ 4,000,000 y 2025 S/ 5,200,000; costo de ventas 2025 S/ 3,640,000; cuentas por cobrar S/ 600,000 y S/ 1,100,000; inventarios S/ 650,000 y S/ 1,050,000; flujo de operación 2025 −S/ 258,150.', 'Sin datos, el modelo los inventa.'], ['Tarea', 'Calcula los días de cobro y de inventario de 2025 con año de 360 días y propón tres hipótesis que expliquen el flujo negativo.', 'Una tarea concreta se puede revisar.'], ['Formato', 'Muestra cada operación en una tabla y ordena las hipótesis por evidencia.', 'Ver la operación permite detectar errores.'], ['Verificación', 'Si falta información, dilo. No inventes cifras ni fuentes y marca tus supuestos.', 'Reduce, aunque no elimina, las respuestas inventadas.']];

LEC.push({
  id: '4-1', u: 4, t: 'El método del caso', c: ['Método', 'del caso'],
  obj: 'Pasar de resolver ejercicios a encontrar el problema, comparar alternativas y defender una decisión.',
  idea: 'Un ejercicio te da los datos y espera un número. Un caso te da una historia incompleta y espera una decisión. Lo primero que se califica es si encontraste el problema correcto.',
  labs: [{
    n: '¿Síntoma o causa?', tipo: 'clasif', d: 'Una causa es algo sobre lo que la gerencia puede actuar.', cats: ['Síntoma', 'Causa'],
    items: [['No hay dinero para la planilla de enero', 0, 'Es lo que duele, no lo que lo provoca.'], ['Se dio más plazo a clientes sin una política de crédito', 1, 'La gerencia puede cambiarlo.'], ['El banco pide más garantías', 0, 'Reacciona al riesgo que ya existe.'], ['Se compró mercadería muy por encima de la demanda', 1, 'Es una decisión de operación.'], ['La prueba ácida cayó a 0.75', 0, 'Mide el resultado del problema.'], ['Se creció 30% cuando lo sostenible era 12.9%', 1, 'Es la decisión de fondo.']]
  }, {
    n: 'Arma el enunciado', tipo: 'custom', d: 'Un buen enunciado une causa, consecuencia con cifra y decisión con plazo.',
    m: (el, st, guardar) => {
      const O = [['La causa', ['creció 30% y alargó su ciclo de efectivo de 86 a 134 días', 'tiene poca caja', 'vende productos de calidad']], ['La consecuencia', ['por eso ganó S/ 401,850, pero su operación consumió S/ 258,150', 'por eso está en problemas', 'por eso el gerente está preocupado']], ['La decisión', ['y debe decidir antes de marzo de 2026 cómo financiar su crecimiento sin perder liquidez', 'y debería mejorar', 'y necesita un préstamo']]];
      const F = [['', 'Es un síntoma: explica qué falta, no por qué.', 'No explica el problema financiero.'], ['', 'Falta la cifra. ¿Qué problema y de qué tamaño?', 'Describe una emoción, no un hecho medible.'], ['', 'No dice qué se decide ni para cuándo.', 'Salta a una solución antes de analizar.']];
      const s = st.v || [1, 1, 1]; const dib = () => { const ok = s.every(x => !x); el.innerHTML = `<div class="sal">${O.map(([h, o], i) => `<fieldset style="border:0;padding:0;margin:0"><legend style="font-weight:800;padding:0 0 8px">${h}</legend><div class="fila">${o.map((x, j) => `<button class="btn" data-i="${i}${j}" aria-pressed="${s[i] === j}">${x}</button>`).join('')}</div>${s[i] ? `<p class="no" style="margin-top:8px">${F[i][s[i]]}</p>` : ''}</fieldset>`).join('')}<div class="${ok ? 'si' : ''}">${vere(`«La distribuidora ${O.map(([, o], i) => o[s[i]]).join(', ')}».`)}</div>${ok ? '<p class="si"><strong>Bien formulado.</strong> Cualquier persona del directorio entiende qué pasa y qué se decide.</p>' : ''}</div>`; };
      el.onclick = e => { const b = e.target.closest('[data-i]'); if (b) { const k = b.dataset.i; s[+k[0]] = +k[1]; guardar(s); dib(); el.querySelector(`[data-i="${k}"]`).focus({ preventScroll: true }); } }; dib();
    }
  }],
  ej: { t: 'Dale cifras al problema', e: 'Para sustentar el caso necesitas mostrar cuánto se alejó la empresa de un crecimiento sano. Utilidad S/ 401,850, dividendos S/ 200,000, patrimonio inicial S/ 1,570,200. Las ventas crecieron 30%.', p: [
    ['¿Cuánta utilidad retuvo?', 201850, 'S/', '401,850 − 200,000 = S/ 201,850'], ['¿Cuál era su crecimiento sostenible, en porcentaje?', 201850 / 1570200 * 100, '%', '201,850 ÷ 1,570,200 = 12.86%'], ['¿Cuántas veces lo superó?', 30 / (201850 / 1570200 * 100), 'veces', '30 ÷ 12.86 = 2.33 veces']] },
  err: [['Resolver el caso como ejercicio', 'Veinte ratios sin una decisión no resuelven nada.'], ['Confundir síntoma y causa', '«Falta caja» no dice qué cambiar.'], ['Cambiar los criterios según la alternativa', 'Parece que ya habías elegido antes de analizar.'], ['Repartirse las partes y pegarlas', 'Sin un problema acordado, cada quien resuelve un caso distinto.']],
  q: [['¿Cuál de estas es una pregunta de caso?', ['¿Cómo debe financiar su crecimiento la empresa en 2026?', '¿Cuál es la liquidez corriente de 2025?', '¿Cuánto suma el activo total?', '¿Cuál es la fórmula de la prueba ácida?'], 'Exige diagnosticar, comparar y decidir.'],
  ['¿Cuál es el mejor enunciado del problema?', ['Creció sobre lo sostenible y su ciclo más largo consumió la caja', 'A la empresa le falta dinero', 'La empresa necesita un préstamo', 'El banco no confía en la empresa'], 'Señala una causa sobre la que se puede actuar.'],
  ['¿Cuándo se fijan los criterios de decisión?', ['Antes de analizar las alternativas', 'Después de elegir una', 'Al redactar las conclusiones', 'Solo si hay empate'], 'Así no se acomodan a la favorita.'],
  ['¿Qué va primero en un informe gerencial?', ['La recomendación y su efecto principal', 'La historia de la empresa', 'La metodología', 'Las tablas del anexo'], 'Quien decide necesita la conclusión de entrada.'],
  ['¿Quién debe revisar las cifras?', ['Alguien que no hizo los cálculos', 'Quien construyó el modelo', 'Solo el coordinador', 'Nadie, si Excel no marca errores'], 'Una mirada independiente encuentra errores que el autor ya no ve.']]
});

LEC.push({
  id: '4-2', u: 4, t: 'Leer las notas con ojo crítico', c: ['Notas y', 'alertas'],
  obj: 'Encontrar estados financieros públicos y detectar en sus notas lo que los números no gritan.',
  idea: 'Los estados dicen cuánto. Las notas dicen cómo, con quién y hasta cuándo. Casi todos los problemas aparecen ahí antes que en la utilidad.',
  labs: [{
    n: 'Detective de notas', tipo: 'custom', d: 'Hay seis señales de alerta escondidas. Toca las frases sospechosas. Las notas son ficticias.',
    m: (el, st, guardar) => {
      const s = new Set(st.v || []); let ult = null; const tot = NOTAS.flatMap(n => n[1]).filter(x => x[1]).length;
      const dib = () => { let v = 0, f = 0; const h = NOTAS.map(([t, fr_], i) => `<h4 style="margin-top:16px">${t}</h4><p>${fr_.map((x, j) => { const k = i + '-' + j, on = s.has(k); if (on) x[1] ? v++ : f++; return `<mark role="button" tabindex="0" data-k="${k}" aria-pressed="${on}" class="${on ? (x[1] ? 'v' : 'f') : ''}">${x[0]}</mark>`; }).join('')}</p>`).join('');
        el.innerHTML = `<div class="sal"><div aria-live="polite">${vere(v === tot ? 'Encontraste las seis. Buen ojo.' : `Alertas encontradas: ${v} de ${tot}${f ? `. Falsas alarmas: ${f}` : ''}`, v === tot ? 'si' : '')}${ult ? `<p><strong>${ult[1] ? 'Sí es una alerta.' : 'No es una alerta.'}</strong> ${ult[2]}</p>` : '<p>Lee como si fueras a prestarle tu dinero.</p>'}</div><div class="nota">${h}</div><button class="btn" data-k="r">Empezar de nuevo</button></div>`; };
      const act = k => { if (k === 'r') { s.clear(); ult = null; } else { const [i, j] = k.split('-'); s.add(k); ult = NOTAS[i][1][j]; } guardar([...s]); dib(); el.querySelector(`[data-k="${k}"]`)?.focus({ preventScroll: true }); };
      el.onclick = e => { const b = e.target.closest('[data-k]'); if (b) act(b.dataset.k); }; el.onkeydown = e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('mark')) { e.preventDefault(); act(e.target.dataset.k); } }; dib();
    }
  }],
  ej: { t: 'Mide la calidad de la utilidad', e: 'Si la distribuidora hubiera mantenido los plazos de 2024, en 2025 tendría cuentas por cobrar de S/ 780,000 y no de 1,100,000, e inventarios de S/ 845,000 y no de 1,050,000. Su flujo de operación real fue −S/ 258,150 y su utilidad, S/ 401,850.', p: [
    ['¿Cuánto vale el ratio flujo de operación entre utilidad?', -258150 / 401850, '', '−258,150 ÷ 401,850 = −0.64'], ['¿Cuánto efectivo habría liberado?', 525000, 'S/', '320,000 + 205,000 = S/ 525,000'], ['¿Cuál habría sido su flujo de operación?', 266850, 'S/', '−258,150 + 525,000 = S/ 266,850. El negocio no era el problema.']] },
  err: [['Mezclar miles, soles y dólares', 'Verifica la unidad y la moneda antes de comparar.'], ['Leer ratios y saltarse las notas', 'Una deuda que vence en tres meses no se ve en el ratio.'], ['Tratar una alerta como prueba de fraude', 'Es una pregunta por responder, no una conclusión.'], ['Comparar estados individuales con consolidados', 'Miden perímetros distintos.']],
  q: [['La utilidad crece y el flujo de operación es negativo dos años seguidos. ¿Qué revisas primero?', ['Las notas de cobranzas e inventarios', 'La remuneración de la gerencia', 'El número de trabajadores', 'La dirección fiscal'], 'Ahí suele quedar atrapada la utilidad.'],
  ['Un archivo de la SMV muestra ventas de 5,200. ¿Qué haces?', ['Confirmo si está en miles y en qué moneda', 'Asumo que vendió S/ 5,200', 'Descarto a la empresa por pequeña', 'Multiplico por el tipo de cambio'], 'Los datos abiertos se publican en miles y pueden estar en dólares.'],
  ['La empresa alarga la vida útil de sus equipos. ¿Qué efecto inmediato tiene?', ['Baja la depreciación y sube la utilidad', 'Sube el efectivo', 'Baja la utilidad', 'Sube la deuda'], 'Mejora el resultado contable sin generar caja.'],
  ['¿Cómo se redacta bien una señal de alerta?', ['Como hipótesis, con fuente y fecha', 'Como acusación, para llamar la atención', 'Sin mencionar la fuente', 'Solo si hay una denuncia'], 'Describe el dato público y qué conviene revisar.'],
  ['¿Dónde se publica la renuncia de un auditor o un director?', ['En los hechos de importancia', 'En el estado de resultados', 'En el flujo de efectivo', 'En la nota de inventarios'], 'Son la línea de tiempo que explica los números.']]
});

const tablaPro = r => tb(['Proyección 2026', 'S/'], [['Ventas', N(r.v)], ['Costo de ventas', N(-r.cv)], ['Gastos y depreciación', N(-(r.gv + r.ga + r.d))], ['Utilidad operativa', N(r.uo)], ['Intereses', N(-r.int)], ['Impuesto', N(-r.imp)], T('Utilidad neta', N(r.un))]);
const tablaBal = r => tb(['31 de diciembre de 2026', 'S/'], [['Efectivo', N(r.ef)], ['Cuentas por cobrar', N(r.cxc)], ['Inventarios', N(r.inv)], ['Activo fijo neto', N(r.ppe)], T('Activo total', N(r.act)), ['Proveedores e impuesto', N(r.cxp + 60000)], ['Deuda actual', '1,850,000'], ['Línea nueva', N(r.lin)], ['Patrimonio', N(r.pat)], T('Pasivo y patrimonio', N(r.pp))]);
const tablaFlu = r => tb(['Flujo de efectivo 2026', 'S/'], [['Efectivo inicial', '52,050'], ['Operación', N(r.feo)], ['Inversión', N(-r.capex)], ['Línea nueva', N(r.lin)], ['Aporte de socios', N(r.ap)], ['Dividendos', N(-r.div)], T('Efectivo final', N(r.cf))]);

LEC.push({
  id: '4-3', u: 4, t: 'Proyectar y poner a prueba', c: ['Proyección', 'y escenarios'],
  obj: 'Construir estados proforma que cuadren y descubrir qué variable puede hundir el plan.',
  idea: 'Una proyección no adivina el futuro: muestra cuánto dinero faltaría si tus supuestos se cumplen. Su mayor utilidad es señalar qué supuesto no puede fallar.',
  labs: [{
    n: 'Proyecta 2026', d: 'El modelo completa los tres estados. La línea de crédito cubre lo que falte para mantener S/ 150,000 en caja.',
    pre: Object.values(ESC).map(([n, e]) => [n, { g: e.g * 100, cv: e.cv * 100, gv: e.gv * 100, dc: +e.dc.toFixed(1), di: 103.8, cx: e.capex, di2: e.div }]),
    c: [['g', 'Crecimiento de ventas', 15, -20, 50, 1, '%'], ['cv', 'Costo de ventas', 70, 60, 85, .5, '% de ventas'], ['gv', 'Gastos de ventas', 9, 5, 15, .1, '% de ventas'], ['dc', 'Días de cobro', 76.2, 20, 120, .1, 'días'], ['di', 'Días de inventario', 103.8, 30, 160, .1, 'días'], ['cx', 'Inversión en activo fijo', 300000, 0, 1000000, 10000, 'S/'], ['di2', 'Dividendos', 200000, 0, 400000, 10000, 'S/']],
    f: v => {
      const p = { ...ESC.bas[1], g: v.g / 100, cv: v.cv / 100, gv: v.gv / 100, dc: Math.abs(v.dc - 76.2) < .05 ? DC25 : v.dc, di: Math.abs(v.di - 103.8) < .05 ? DI25 : v.di, capex: v.cx, div: v.di2 }, r = proforma(p), meta = p.dc - r.fer / (r.v / 360);
      return vere(r.lin ? `Necesitas ${S(r.lin)} de deuda nueva.` : `No necesitas deuda nueva. Terminas con ${S(r.ef)} en caja.`, r.lin ? 'no' : 'si') + kp([[N(r.pa, 2), 'Prueba ácida', r.pa < .8 ? 'no' : ''], [N(r.cob, 2), 'Cobertura de intereses'], [S(r.feo), 'Flujo de operación'], [S(r.eva), 'EVA']]) +
        `<p><strong>Buscar objetivo:</strong> ${meta > 0 ? `con ${N(meta, 1)} días de cobro, la línea nueva sería cero.` : 'ni cobrando al contado evitarías la deuda nueva.'} Cada día de cobro vale ${S(r.v / 360)}.</p><div class="dos"><div>${tablaPro(r)}</div><div>${tablaBal(r)}</div><div>${tablaFlu(r)}</div></div><p class="si"><strong>Cuadra:</strong> activo ${N(r.act)} = pasivo y patrimonio ${N(r.pp)}. La caja del flujo es la del balance.</p>`;
    }
  }, {
    n: '¿Qué variable pesa más?', d: 'Cada variable empeora el mismo porcentaje y todo lo demás queda igual. Así se ve cuál amenaza más la caja.', c: [['x', 'Cuánto empeora cada variable', 10, 1, 30, 1, '%']],
    f: v => { const b = ESC.bas[1], z = v.x / 100, b0 = proforma(b).fer, r = [['Más días de cobro', { dc: b.dc * (1 + z) }], ['Más días de inventario', { di: b.di * (1 + z) }], ['Más costo de ventas', { cv: b.cv * (1 + z) }], ['Más gastos de ventas', { gv: b.gv * (1 + z) }], ['Más gastos administrativos', { ga: b.ga * (1 + z) }], ['Menos días de pago', { dp: b.dp * (1 - z) }], ['Más inversión en activo fijo', { capex: b.capex * (1 + z) }]].map(([n, q]) => [n, proforma({ ...b, ...q }).fer - b0]).sort((a, c) => c[1] - a[1]); return vere(`Lo que más duele: ${r[0][0].toLowerCase()}.`) + '<p>Deuda adicional que exigiría cada cambio, frente al escenario base:</p>' + barras(r.map(x => [x[0], x[1], 'var(--l1)'])) + '<p>El margen es muy sensible, pero la gerencia suele tener más control sobre cobranza e inventarios.</p>'; }
  }],
  ej: { t: 'Calcula la necesidad de fondos', e: 'Escenario base: ventas de S/ 5,980,000. Activo proyectado S/ 4,777,500, que ya incluye la caja mínima. Proveedores 598,000, impuesto por pagar 60,000, deuda actual 1,850,000, capital 1,000,000. Resultados acumulados iniciales 772,050, utilidad 456,487 y dividendos 200,000.', p: [
    ['¿Resultados acumulados al cierre?', 1028537, 'S/', '772,050 + 456,487 − 200,000 = S/ 1,028,537'], ['¿Pasivo y patrimonio antes de nueva deuda?', 4536537, 'S/', '598,000 + 60,000 + 1,850,000 + 1,000,000 + 1,028,537 = S/ 4,536,537'], ['¿Financiamiento externo requerido?', 240963, 'S/', '4,777,500 − 4,536,537 = S/ 240,963']] },
  err: [['Proyectar todo como porcentaje de ventas', 'Los gastos fijos no suben porque vendas más.'], ['Armar escenarios incoherentes', 'Si el mercado cae, es raro que los clientes paguen más rápido.'], ['Ocultar una referencia circular', 'Decláralo y resuélvelo con una fórmula o con iteración controlada.'], ['Entregar un solo número', 'Sin sensibilidad, nadie sabe qué vigilar.']],
  q: [['Un financiamiento externo requerido negativo significa que…', ['sobran fondos', 'faltan fondos', 'el balance no cuadra', 'la empresa tendrá pérdida'], 'La empresa genera más de lo que necesita.'],
  ['¿Qué partida no conviene proyectar como porcentaje de ventas?', ['La depreciación', 'El costo de ventas', 'Las cuentas por cobrar', 'Los proveedores'], 'Depende del activo fijo, no de lo que se venda.'],
  ['Quieres saber qué días de cobro dejan la deuda nueva en cero. ¿Qué usas?', ['Buscar objetivo', 'Tabla dinámica', 'Ordenar y filtrar', 'Formato condicional'], 'Fija el resultado y despeja una entrada.'],
  ['Cambiar a la vez ventas, márgenes y cobranza de forma coherente es un análisis de…', ['escenarios', 'sensibilidad', 'razones', 'punto de equilibrio'], 'La sensibilidad mueve una variable a la vez.'],
  ['Ventas de S/ 7,200,000 al año de 360 días. Cobrar 5 días antes libera…', ['S/ 100,000', 'S/ 20,000', 'S/ 36,000', 'S/ 1,440,000'], '7,200,000 ÷ 360 = 20,000 por día. Por 5 días, 100,000.']]
});

LEC.push({
  id: '4-4', u: 4, t: 'Usar IA sin dejar de pensar', c: ['IA en', 'finanzas'],
  obj: 'Pedir bien, verificar siempre y saber qué información nunca debes pegar.',
  idea: 'Un modelo de lenguaje resume, ordena ideas y revisa fórmulas en segundos. También puede inventar una cifra con total seguridad. La firma del informe es tuya.',
  labs: [{
    n: 'Construye el pedido', tipo: 'custom', d: 'Activa las piezas y mira qué tan revisable queda la respuesta.',
    m: (el, st, guardar) => {
      const s = new Set(st.v || [2]); const dib = () => { const n = s.size, t = PASOS.filter((_, i) => s.has(i)).map(x => x[1]).join(' '); el.innerHTML = `<div class="lcu"><div class="lin-c"><div class="fila">${PASOS.map((p, i) => `<button class="btn" data-i="${i}" aria-pressed="${s.has(i)}">${p[0]}</button>`).join('')}</div><ul style="margin-top:18px;font-size:15px">${PASOS.map((p, i) => `<li class="${s.has(i) ? 'si' : ''}"><strong>${p[0]}:</strong> ${p[2]}</li>`).join('')}</ul></div><div class="sal">${vere(n === 5 ? 'Pedido completo y verificable.' : !s.has(1) ? 'Sin datos, tendrá que inventarlos.' : !s.has(4) ? 'No le pediste que admita lo que no sabe.' : `Faltan ${5 - n} ${5 - n > 1 ? 'piezas' : 'pieza'}.`, n === 5 ? 'si' : 'no')}<div class="nota"><p id="ped">${t || 'Activa al menos una pieza.'}</p></div><button class="btn" data-i="c">Copiar el pedido</button></div></div>`; };
      el.onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const i = b.dataset.i; if (i === 'c') { copiar(el.querySelector('#ped').textContent, b); return; } s.has(+i) ? s.delete(+i) : s.add(+i); guardar([...s]); dib(); el.querySelector(`[data-i="${i}"]`).focus({ preventScroll: true }); }; dib();
    }
  }, {
    n: 'Caza el error', tipo: 'clasif', d: 'La IA respondió sobre la distribuidora. Ventas 5,200,000; costo 3,640,000; cobranzas 1,100,000; inventarios 1,050,000; utilidad 401,850; patrimonio 1,772,050. Verifica cada frase.', cats: ['Correcta', 'Tiene un error'],
    items: [['«Los días de cobro son 76.2»', 0, '1,100,000 × 360 ÷ 5,200,000 = 76.2.'], ['«Los días de inventario son 72.7»', 1, 'Usó ventas. Con el costo son 103.8.'], ['«El ROE es 22.7%»', 0, '401,850 ÷ 1,772,050 = 22.7%.'], ['«El sector tiene un promedio de 45 días de cobro, según la SMV»', 1, 'No le diste ese dato. Pide la fuente y búscala tú.'], ['«El margen bruto es 30%»', 0, '1,560,000 ÷ 5,200,000 = 30%.'], ['«Como el ROE subió, el riesgo bajó»', 1, 'El ROE subió por más deuda. El riesgo aumentó.']]
  }, {
    n: '¿Lo pegarías?', tipo: 'clasif', d: 'Estás por usar una herramienta de IA pública. Decide qué información puede ir.', cats: ['Se puede', 'No se pega'],
    items: [['Estados auditados publicados en la SMV', 0, 'Son información pública. Anota la fecha.'], ['Lista de clientes con RUC, deuda y teléfonos', 1, 'Tiene datos confidenciales y personales.'], ['Una fórmula de Excel sin datos de la empresa', 0, 'No revela información.'], ['Estados del trimestre que aún no se publican', 1, 'Es información confidencial, y privilegiada si la empresa cotiza.'], ['Datos anonimizados y redondeados para un ejercicio', 0, 'Comprueba que no se pueda deducir la empresa.'], ['La planilla con nombres y sueldos', 1, 'Son datos personales protegidos por la Ley 29733.']]
  }],
  ej: { t: 'Audita a la máquina', e: 'Una IA afirma que, si la distribuidora vende S/ 5,980,000 y cobra a 61 días en vez de 76.2, libera S/ 90,000. Compruébalo con un año de 360 días.', p: [
    ['¿Cuánto vale un día de cobro?', 5980000 / 360, 'S/', '5,980,000 ÷ 360 = S/ 16,611'], ['¿Cuántos días se adelantan?', 15.2, 'días', '76.2 − 61 = 15.2 días'], ['¿Cuánto efectivo se libera de verdad?', 5980000 / 360 * 15.2, 'S/', '16,611 × 15.2 = S/ 252,489. La IA se equivocó por más de la mitad.']] },
  err: [['Pedir cifras de una empresa real', 'Descárgalas de la SMV y entrégaselas tú.'], ['Creer porque suena profesional', 'La seguridad del texto no prueba nada.'], ['Pegar datos de clientes', 'Reemplaza nombres y elimina RUC antes de usar cualquier herramienta externa.'], ['Pedir «optimiza el modelo»', 'Fija los supuestos o los cambiará sin avisarte.']],
  q: [['La IA cita un informe que no encuentras por ningún lado. ¿Qué haces?', ['No lo uso hasta comprobar que existe', 'Lo cito, porque la IA lo mencionó', 'Lo cito y aclaro que no lo leí', 'Le pido a la IA que lo confirme y lo cito'], 'Preguntarle de nuevo no es verificar.'],
  ['Aceptas un dato de la herramienta aunque tu Excel diga otra cosa. ¿Qué sesgo es?', ['De automatización', 'De supervivencia', 'De disponibilidad', 'De anclaje'], 'Se confía de más en el resultado automático.'],
  ['¿Cuál pedido es más verificable?', ['«Con estos datos, calcula los días de cobro y muestra la operación»', '«Dime si la empresa está bien»', '«Haz un análisis financiero completo»', '«¿Conviene invertir en esta empresa?»'], 'Tiene datos, tarea concreta y pide el procedimiento.'],
  ['Una caja quiere que una IA apruebe sola los créditos a personas. En el Perú…', ['es un uso de riesgo alto que exige supervisión humana', 'está permitido sin condiciones', 'solo requiere avisar al BCRP', 'es obligatorio desde 2026'], 'Así lo trata el reglamento de la Ley 31814.'],
  ['¿Qué debe decir el informe sobre el uso de IA?', ['Para qué se usó y cómo se verificó', 'Nada, para no restarle seriedad', 'Que la IA es responsable de los errores', 'Solo el nombre de la herramienta'], 'La transparencia permite confiar en el trabajo.']]
});
