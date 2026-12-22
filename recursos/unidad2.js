// Unidad 2
Object.assign(FO, {
  ecu: ['Ecuación contable', 'Activo = Pasivo + Patrimonio', 'Lo que la empresa controla proviene de terceros o de los dueños.', '2-1'],
  caja: ['Conciliación de la caja', 'Efectivo final = Efectivo inicial + Operación + Inversión + Financiamiento', 'Los tres flujos explican toda la variación del efectivo del año.', '2-1'],
  feo: ['Flujo de operación (indirecto)', 'FEO = Utilidad neta + Depreciación − ΔCxC − ΔInventarios + ΔCxP + ΔIR por pagar', 'Δ: saldo final menos saldo inicial. CxC: cuentas por cobrar. CxP: cuentas por pagar. IR: impuesto a la renta.', '2-2'],
  hor: ['Análisis horizontal', `Variación = ${fr('Año actual − Año anterior', 'Año anterior')}`, 'Mide cuánto creció cada partida.', '2-2'],
  ver: ['Análisis vertical', `Peso = ${fr('Partida', 'Base')}`, 'La base es el activo total en el balance y las ventas en el estado de resultados.', '2-2'],
  gsos: ['Crecimiento sostenible', `g* = ${fr('Utilidad neta − Dividendos', 'Patrimonio inicial')}`, 'Crecimiento de ventas que se sostiene sin cambiar las políticas financieras (Higgins).', '2-2'],
  liq: ['Liquidez corriente y prueba ácida', `LC = ${fr('Activo corriente', 'Pasivo corriente')} &nbsp; PA = ${fr('Activo corriente − Inventarios', 'Pasivo corriente')}`, 'La prueba ácida quita lo que más demora en volverse efectivo.', '2-3'],
  ccc: ['Ciclo de conversión del efectivo', 'CCE = Días de inventario + Días de cobro − Días de pago', 'Inventario y pago se miden sobre el costo o las compras; cobro, sobre las ventas. Año de 360 días.', '2-3'],
  dup: ['DuPont', `ROE = ${fr('Utilidad', 'Ventas')} × ${fr('Ventas', 'Activo')} × ${fr('Activo', 'Patrimonio')}`, 'Margen × rotación × apalancamiento. Explica de dónde sale el ROE.', '2-3'],
  end: ['Endeudamiento y cobertura', `${fr('Pasivo total', 'Activo total')} &nbsp; ${fr('Utilidad operativa', 'Intereses')}`, 'Qué parte del activo se debe y cuántas veces la operación cubre los intereses.', '2-3'],
  mer: ['Ratios de mercado', `UPA = ${fr('Utilidad neta', 'Acciones')} &nbsp; P/U = ${fr('Precio', 'UPA')}`, 'UPA: utilidad por acción. P/U: cuánto paga el mercado por cada sol de utilidad.', '2-3'],
  sim: ['Interés simple', 'S = P × (1 + i × t)', 'P: capital. i: tasa por periodo. t: número de periodos. El interés no gana interés.', '2-4'],
  com: ['Interés compuesto', 'VF = VP × (1 + i)<sup>n</sup>', 'VF: valor futuro. VP: valor presente. n: periodos de capitalización.', '2-4'],
  vp: ['Valor presente', `VP = ${fr('VF', '(1 + i)<sup>n</sup>')}`, 'i: tasa de descuento, el rendimiento al que renuncias más el riesgo.', '2-4'],
  tea: ['De tasa nominal a efectiva', `TEA = (1 + ${fr('TNA', 'm')})<sup>m</sup> − 1`, 'm: capitalizaciones por año. TNA: tasa nominal anual.', '2-4'],
  temf: ['Tasa efectiva mensual', 'TEM = (1 + TEA)<sup>1/12</sup> − 1', 'Nunca se divide la TEA entre 12.', '2-4'],
  cuo: ['Cuota fija', `C = VP × ${fr('i', '1 − (1 + i)<sup>−n</sup>')}`, 'i: tasa por periodo de pago. n: número de cuotas vencidas.', '2-4']
});

// Estado inicial del simulador de transacciones
const EF0 = () => ({ ef: 100, cxc: 0, inv: 60, ppe: 140, cxp: 40, deu: 80, cap: 180, ra: 0, v: 0, cv: 0, ga: 0, feo: 0, fei: 0, fef: 0, h: [] });
const TX = [
  ['Vender S/ 50 mil al contado (costo 30)', s => s.inv >= 30 && (s.ef += 50, s.inv -= 30, s.v += 50, s.cv += 30, s.feo += 50, 1), 'Sube la utilidad en 20 y la caja en 50.'],
  ['Vender S/ 50 mil al crédito (costo 30)', s => s.inv >= 30 && (s.cxc += 50, s.inv -= 30, s.v += 50, s.cv += 30, 1), 'Sube la utilidad en 20, pero no entra ni un sol a caja.'],
  ['Cobrar S/ 25 mil a clientes', s => s.cxc >= 25 && (s.cxc -= 25, s.ef += 25, s.feo += 25, 1), 'Entra caja, pero la utilidad no cambia: ya se registró al vender.'],
  ['Comprar S/ 30 mil de mercadería al crédito', s => (s.inv += 30, s.cxp += 30, 1), 'Crecen el activo y el pasivo. No hay gasto ni salida de caja.'],
  ['Pagar S/ 20 mil a proveedores', s => s.ef >= 20 && s.cxp >= 20 && (s.ef -= 20, s.cxp -= 20, s.feo -= 20, 1), 'Sale caja de operación. La utilidad no cambia.'],
  ['Pagar S/ 10 mil de sueldos', s => s.ef >= 10 && (s.ef -= 10, s.ga += 10, s.feo -= 10, 1), 'Baja la utilidad y baja la caja.'],
  ['Registrar S/ 5 mil de depreciación', s => s.ppe >= 5 && (s.ppe -= 5, s.ga += 5, 1), 'Baja la utilidad, pero no sale efectivo.'],
  ['Comprar una máquina de S/ 40 mil', s => s.ef >= 40 && (s.ef -= 40, s.ppe += 40, s.fei -= 40, 1), 'Es inversión: cambia caja por activo fijo, sin gasto inmediato.'],
  ['Recibir un préstamo de S/ 50 mil', s => (s.ef += 50, s.deu += 50, s.fef += 50, 1), 'Entra caja de financiamiento. No es un ingreso.'],
  ['Pagar S/ 10 mil de dividendos', s => s.ef >= 10 && (s.ef -= 10, s.ra -= 10, s.fef -= 10, 1), 'Baja el patrimonio. No es un gasto: no pasa por resultados.']
];

LEC.push({
  id: '2-1', u: 2, t: 'Los estados financieros', c: ['Estados', 'financieros'],
  obj: 'Leer los tres estados principales y seguir cómo una misma operación aparece en cada uno.',
  idea: 'El balance es una foto de lo que se tiene y se debe. El estado de resultados cuenta si se ganó. El flujo de efectivo muestra si entró dinero. Una misma venta puede verse excelente en uno y no aparecer en otro.',
  labs: [{
    n: 'Tres estados, una operación', tipo: 'custom', d: 'Eres el contador. Registra operaciones y mira qué se mueve en cada estado. Todo está en miles de soles.',
    m: (el, st, guardar) => {
      let s = st.v || EF0(), msg = 'Empieza con una venta al crédito y compara la utilidad con la caja.', ant = null;
      const dib = () => {
        const un = s.v - s.cv - s.ga, A = s.ef + s.cxc + s.inv + s.ppe, PP = s.cxp + s.deu + s.cap + s.ra + un, d = (k, v) => { const a = ant ? ant[k] : v, z = v - a; return N(v) + (z ? ` <strong class="${z > 0 ? 'si' : 'no'}">${z > 0 ? '+' : '−'}${N(Math.abs(z))}</strong>` : ''); };
        el.innerHTML = `<div class="lcu"><div class="lin-c"><div class="fila">${TX.map((t, i) => `<button class="btn" data-i="${i}">${t[0]}</button>`).join('')}<button class="btn p" data-i="r">Empezar de nuevo</button></div></div>
        <div class="sal" aria-live="polite">${vere(msg)}<div class="dos"><div><h4>Situación financiera</h4>${tb(['Miles de S/', ''], [['Efectivo', d('ef', s.ef)], ['Cuentas por cobrar', d('cxc', s.cxc)], ['Inventarios', d('inv', s.inv)], ['Activo fijo neto', d('ppe', s.ppe)], T('Activo total', N(A)), ['Proveedores', d('cxp', s.cxp)], ['Préstamos', d('deu', s.deu)], ['Capital', N(s.cap)], ['Resultados acumulados', d('rt', s.ra + un)], T('Pasivo y patrimonio', N(PP))])}</div>
        <div><h4>Resultados</h4>${tb(['Miles de S/', ''], [['Ventas', d('v', s.v)], ['Costo de ventas', N(-s.cv)], ['Gastos', N(-s.ga)], T('Utilidad', d('un', un))])}<h4 style="margin-top:22px">Flujo de efectivo</h4>${tb(['Miles de S/', ''], [['Efectivo inicial', '100'], ['Operación', d('feo', s.feo)], ['Inversión', d('fei', s.fei)], ['Financiamiento', d('fef', s.fef)], T('Efectivo final', N(100 + s.feo + s.fei + s.fef))])}</div></div>
        <p class="si"><strong>Cuadra:</strong> activo ${N(A)} = pasivo y patrimonio ${N(PP)}. La caja del balance coincide con la del flujo.</p></div></div>`;
      };
      el.onclick = e => {
        const b = e.target.closest('[data-i]'); if (!b) return;
        if (b.dataset.i === 'r') { s = EF0(); ant = null; msg = 'Listo, desde cero.'; }
        else { const c = { ...s, un: s.v - s.cv - s.ga, rt: s.ra + s.v - s.cv - s.ga }, t = TX[b.dataset.i]; if (t[1](s)) { ant = c; msg = t[2]; } else { ant = null; msg = 'No alcanza: revisa la caja, el inventario o el saldo por cobrar o pagar.'; } }
        guardar(s); const i = b.dataset.i; dib(); el.querySelector(`[data-i="${i}"]`)?.focus({ preventScroll: true });
      };
      dib();
    }
  }],
  ej: { t: 'Une los tres estados', e: 'En 2025 la distribuidora tuvo utilidad operativa de S/ 682,000 e intereses de S/ 112,000. El impuesto es 29.5%. Empezó con resultados acumulados de S/ 570,200 y pagó dividendos de S/ 200,000.', p: [
    ['¿Cuál es la utilidad antes de impuestos?', 570000, 'S/', '682,000 − 112,000 = S/ 570,000'], ['¿Y la utilidad neta?', 401850, 'S/', '570,000 × (1 − 0.295) = S/ 401,850'], ['¿Cuánto quedan los resultados acumulados?', 772050, 'S/', '570,200 + 401,850 − 200,000 = S/ 772,050'], ['Flujos: operación −258,150, inversión −630,000, financiamiento +750,000. La caja inicial era 190,200. ¿Cuál es la final?', 52050, 'S/', '190,200 − 258,150 − 630,000 + 750,000 = S/ 52,050']] },
  err: [['Creer que utilidad es lo mismo que efectivo', 'La utilidad se reconoce al vender. El efectivo entra al cobrar.'], ['Pensar que la depreciación genera caja', 'Solo se suma en el flujo porque se restó en resultados sin haber salido dinero.'], ['Registrar un préstamo como ingreso', 'Aumenta la caja y también la deuda. No hay ganancia.'], ['Tratar los dividendos como gasto', 'Salen del patrimonio, no del estado de resultados.']],
  q: [['Vendes al crédito con ganancia. ¿Qué ocurre ese día?', ['Sube la utilidad y la caja no cambia', 'Suben la utilidad y la caja', 'Sube la caja y la utilidad no cambia', 'No cambia nada hasta cobrar'], 'El devengo reconoce la venta cuando se transfiere el bien.'],
  ['Pagar una deuda con un proveedor afecta…', ['el efectivo y el pasivo', 'el efectivo y la utilidad', 'solo el estado de resultados', 'el patrimonio y el pasivo'], 'El gasto o costo se registró antes. Hoy solo baja la caja y la deuda.'],
  ['¿Cuáles son las dos características fundamentales de la información útil?', ['Relevancia y representación fiel', 'Comparabilidad y oportunidad', 'Prudencia y verificabilidad', 'Comprensibilidad y materialidad'], 'Las demás, como la comparabilidad, la mejoran.'],
  ['La NIIF 18 cambiará en 2027…', ['la presentación del estado de resultados', 'el monto de la utilidad neta', 'la forma de medir los inventarios', 'la ecuación contable'], 'Trae categorías y subtotales. No modifica reconocimiento ni medición.'],
  ['¿Qué estado mira primero un proveedor que quiere saber si le pagarán en 30 días?', ['Situación financiera y flujo de efectivo', 'Solo el estado de resultados', 'Solo cambios en el patrimonio', 'Solo la memoria anual'], 'Necesita ver liquidez y capacidad de generar caja.']]
});

LEC.push({
  id: '2-2', u: 2, t: 'Análisis financiero y efectivo', c: ['Análisis', 'y efectivo'],
  obj: 'Explicar con números por qué una empresa rentable puede quedarse sin dinero.',
  idea: 'Crecer consume efectivo. Si los clientes pagan más tarde y el almacén se llena más rápido de lo que suben las ventas, la utilidad queda atrapada y la empresa sale a pedir prestado.',
  labs: [{
    n: 'Del papel a la caja', d: 'Es 2025 en la distribuidora. Cambia sus políticas y mira si el flujo de operación se vuelve positivo.',
    c: [['g', 'Crecimiento de ventas', 30, -10, 60, 1, '%'], ['c', 'Días que tardan en pagarte', 76.2, 20, 120, .1, 'días'], ['i', 'Días de inventario', 103.8, 20, 160, .1, 'días'], ['p', 'Días que tardas en pagar', 51.4, 0, 120, .1, 'días']],
    pre: [['Lo que pasó en 2025', { g: 30, c: 76.2, i: 103.8, p: 51.4 }], ['Con los plazos de 2024', { g: 30, c: 54, i: 83.6, p: 51.4 }], ['Sin crecer', { g: 0, c: 54, i: 83.6, p: 54 }]],
    f: v => {
      const ex = x => [DC25, DI25, DP25, 650 * 360 / 2800].find(d => Math.abs(d - x) < .05) ?? x, V = 4e6 * (1 + v.g / 100), CV = V * .7, un = (V * .21 - 280000 - 130000 - 112000) * (1 - IR), a = V * ex(v.c) / 360 - 6e5, b = CV * ex(v.i) / 360 - 65e4, c = CV * ex(v.p) / 360 - 42e4, x = un + 130000 - a - b + c + 1e4;
      return vere(x >= 0 ? `La operación genera ${S(x)}. El negocio se paga solo.` : `Gana ${S(un)} y aun así la operación consume ${S(-x)}.`, x >= 0 ? 'si' : 'no') +
        cascada([['Utilidad neta', un], ['Depreciación', 130000], ['Clientes que deben más', -a], ['Más inventario', -b], ['Más crédito de proveedores', c], ['Impuesto por pagar', 10000], ['Flujo de operación', x, 1]]) +
        '<p>Se mantienen el margen bruto de 30%, los gastos de administración, los intereses y la depreciación de 2025. Los días de pago se miden sobre el costo de ventas.</p>';
    }
  }, {
    n: '¿Económica o financiera?', tipo: 'clasif', d: 'Separa si el dato habla de ganar o de poder pagar.', cats: ['Situación económica', 'Situación financiera'],
    items: [['El margen bruto se mantiene en 30%', 0, 'Habla de rentabilidad.'], ['La caja cayó a 1.2% del activo', 1, 'Habla de capacidad de pago.'], ['La deuda de corto plazo se triplicó', 1, 'Habla de estructura y vencimientos.'], ['El margen operativo subió de 12.5% a 13.1%', 0, 'La operación gana más por cada sol vendido.'], ['Los clientes pagan en 76 días y no en 54', 1, 'Retrasa la entrada de efectivo.'], ['La utilidad neta creció 29.5%', 0, 'Mide resultados.']]
  }],
  ej: { t: 'Reconstruye el flujo de 2025', e: 'Utilidad neta S/ 401,850 y depreciación S/ 130,000. Suben las cuentas por cobrar de 600,000 a 1,100,000; los inventarios de 650,000 a 1,050,000; los proveedores de 420,000 a 520,000, y el impuesto por pagar de 50,000 a 60,000.', p: [
    ['¿Cuánto aumentaron juntos clientes e inventarios?', 900000, 'S/', '500,000 + 400,000 = S/ 900,000'], ['¿Cuánto financiaron proveedores e impuestos por pagar?', 110000, 'S/', '100,000 + 10,000 = S/ 110,000'], ['¿Cuál es el flujo de operación? Usa signo menos si corresponde.', -258150, 'S/', '401,850 + 130,000 − 900,000 + 110,000 = −S/ 258,150']] },
  err: [['Mirar solo la utilidad', 'Un +29.5% de utilidad escondía un −72.6% de caja.'], ['Llamar mala gestión a todo flujo negativo', 'Puede ser normal al crecer. Preocupa si persiste y se cubre con corto plazo.'], ['Confundir los signos', 'Si sube un activo, resta caja. Si sube un pasivo operativo, suma.'], ['Usar ventas como base del balance', 'El balance se compara con el activo total.']],
  q: [['Las cuentas por cobrar suben S/ 80,000. En el flujo de operación…', ['se restan S/ 80,000', 'se suman S/ 80,000', 'no se consideran', 'van al flujo de inversión'], 'Vendiste, pero ese dinero aún no entra.'],
  ['Un flujo de operación negativo con utilidad positiva suele indicar que…', ['la utilidad quedó atrapada en capital de trabajo', 'hubo un error y el balance no cuadra', 'la empresa pagó demasiados dividendos', 'la depreciación fue muy alta'], 'Los dividendos van en financiamiento y la depreciación se suma.'],
  ['Inventarios de S/ 400,000 a S/ 500,000. ¿Cuál es la variación horizontal?', ['+25%', '+20%', '+80%', '+125%'], '100,000 ÷ 400,000 = 25%.'],
  ['Utilidad S/ 300,000, dividendos S/ 100,000 y patrimonio inicial S/ 2,000,000. ¿Crecimiento sostenible?', ['10%', '15%', '5%', '20%'], '(300,000 − 100,000) ÷ 2,000,000 = 10%.'],
  ['¿Cuál combinación es la más peligrosa?', ['Operación −, inversión −, financiamiento + con deuda corta', 'Operación +, inversión −, financiamiento −', 'Operación +, inversión −, financiamiento +', 'Operación +, inversión +, financiamiento −'], 'El negocio no genera caja y depende de que el banco renueve.']]
});

LEC.push({
  id: '2-3', u: 2, t: 'Ratios para decidir', c: ['Ratios', 'para decidir'],
  obj: 'Calcular los cinco grupos de ratios y convertirlos en una decisión.',
  idea: 'Un ratio solo no dice nada. Habla cuando lo comparas con el año anterior, con el sector y con otros ratios. La distribuidora subió su ROE, y la causa no fue buena noticia.',
  labs: [{
    n: 'Tablero de diagnóstico', d: 'Trae los datos de 2025. Cámbialos o escribe los de otra empresa.', cl: 'num',
    pre: [['Distribuidora 2025', { ac: 2202050, inv: 1050000, ef: 52050, cxc: 1100000, at: 4202050, pc: 1530000, pt: 2430000, cxp: 520000, v: 5200000, cv: 3640000, uo: 682000, it: 112000, un: 401850 }], ['Distribuidora 2024', { ac: 1440200, inv: 650000, ef: 190200, cxc: 600000, at: 2940200, pc: 770000, pt: 1370000, cxp: 420000, v: 4000000, cv: 2800000, uo: 500000, it: 60000, un: 310200 }]],
    c: [['v', 'Ventas', 5200000], ['cv', 'Costo de ventas', 3640000], ['uo', 'Utilidad operativa', 682000], ['it', 'Intereses', 112000], ['un', 'Utilidad neta', 401850], ['ef', 'Efectivo', 52050], ['cxc', 'Cuentas por cobrar', 1100000], ['inv', 'Inventarios', 1050000], ['ac', 'Activo corriente', 2202050], ['at', 'Activo total', 4202050], ['cxp', 'Proveedores', 520000], ['pc', 'Pasivo corriente', 1530000], ['pt', 'Pasivo total', 2430000]],
    f: v => {
      const pat = v.at - v.pt; if (!(v.v > 0 && v.cv > 0 && v.pc > 0 && v.at > 0 && pat > 0)) return vere('Revisa los datos: ventas, costo, pasivo corriente y patrimonio deben ser mayores que cero.', 'no');
      const lc = v.ac / v.pc, pa = (v.ac - v.inv) / v.pc, dc = v.cxc * 360 / v.v, di = v.inv * 360 / v.cv, dp = v.cxp * 360 / v.cv, m = v.un / v.v, r = v.v / v.at, a = v.at / pat, cob = v.it > 0 ? v.uo / v.it : null;
      const av = []; if (pa < 1) av.push('Sin vender inventario, no cubre lo que vence en el año.'); if (dc + di - dp > 100) av.push(`El efectivo tarda ${N(dc + di - dp)} días en regresar.`); if (a > 2.2) av.push('El apalancamiento sostiene buena parte del ROE.'); if (cob != null && cob < 3) av.push('La operación cubre los intereses con poco margen.'); if (v.un < 0) av.push('Hay pérdida: revisa márgenes antes que nada.');
      return vere(av.length ? 'Señales para investigar' : 'Sin señales de alerta con estos criterios') + (av.length ? `<ul>${av.map(x => `<li>${x}</li>`).join('')}</ul>` : '') +
        `<h4>Liquidez</h4>${kp([[N(lc, 2), 'Liquidez corriente'], [N(pa, 2), 'Prueba ácida', pa < 1 ? 'no' : ''], [N(v.ef / v.pc, 2), 'Razón de efectivo']])}<h4>Gestión</h4>${kp([[N(dc, 1), 'Días de cobro'], [N(di, 1), 'Días de inventario'], [N(dp, 1), 'Días de pago'], [N(dc + di - dp, 1), 'Ciclo de efectivo']])}<h4>Endeudamiento</h4>${kp([[P(v.pt / v.at, 1), 'Pasivo / activo'], [N(v.pt / pat, 2), 'Pasivo / patrimonio'], [cob == null ? '—' : N(cob, 2), 'Cobertura de intereses']])}<h4>Rentabilidad con DuPont</h4>${kp([[P(m, 2), 'Margen neto'], ['× ' + N(r, 2), 'Rotación del activo'], ['× ' + N(a, 2), 'Apalancamiento'], ['= ' + P(m * r * a, 2), 'ROE'], [P(v.un / v.at, 2), 'ROA']])}<p>Los umbrales son una guía general; el nivel sano depende del sector. Aquí los días de pago usan el costo de ventas. Con compras, los de 2025 son 46.3 y el ciclo llega a 133.7 días.</p>`;
    }
  }],
  ej: { t: 'Lee el ciclo de efectivo', e: 'Ventas S/ 5,200,000, costo de ventas S/ 3,640,000, cuentas por cobrar S/ 1,100,000 e inventarios S/ 1,050,000. Las compras fueron S/ 4,040,000 y los proveedores suman S/ 520,000. Año de 360 días.', p: [
    ['¿Días de cobro?', 1100000 * 360 / 5200000, 'días', '1,100,000 × 360 ÷ 5,200,000 = 76.2 días'], ['¿Días de inventario?', 1050000 * 360 / 3640000, 'días', '1,050,000 × 360 ÷ 3,640,000 = 103.8 días'], ['¿Días de pago, sobre compras?', 520000 * 360 / 4040000, 'días', '520,000 × 360 ÷ 4,040,000 = 46.3 días'], ['¿Ciclo de conversión?', 1100000 * 360 / 5200000 + 1050000 * 360 / 3640000 - 520000 * 360 / 4040000, 'días', '103.8 + 76.2 − 46.3 = 133.7 días']] },
  err: [['Creer que más liquidez siempre es mejor', 'El efectivo ocioso baja la rentabilidad.'], ['Celebrar el ROE sin descomponerlo', 'Puede subir solo por endeudarse más.'], ['Calcular días de inventario con ventas', 'Se usa el costo de ventas. Con ventas sale 72.7 y no 103.8.'], ['Comparar empresas de sectores distintos', 'Una minera y un supermercado tienen ciclos muy diferentes.']],
  q: [['Liquidez corriente 1.44 y prueba ácida 0.75. ¿Qué revela la diferencia?', ['Mucho activo corriente está en inventarios', 'La empresa tiene demasiado efectivo', 'El pasivo corriente es muy bajo', 'Las ventas al contado son altas'], 'La prueba ácida quita los inventarios.'],
  ['Margen 5%, rotación 2 y apalancamiento 2. ¿ROE?', ['20%', '9%', '10%', '12.5%'], '5% × 2 × 2 = 20%.'],
  ['Inventario 60 días, cobro 45 y pago 30. ¿Ciclo de efectivo?', ['75 días', '135 días', '15 días', '105 días'], '60 + 45 − 30 = 75.'],
  ['El ROE sube, el margen no cambia y la rotación baja. ¿Qué lo explica?', ['Más apalancamiento', 'Mejor eficiencia', 'Precios más altos', 'Menos deuda'], 'Es el único componente que queda.'],
  ['Precio S/ 32 y utilidad por acción S/ 4. ¿Qué significa el P/U de 8?', ['Se pagan S/ 8 por cada sol de utilidad anual', 'La acción rinde 8% al año', 'La empresa reparte S/ 8 de dividendo', 'El precio subirá ocho veces'], '32 ÷ 4 = 8.']]
});

LEC.push({
  id: '2-4', u: 2, t: 'Valor del dinero en el tiempo', c: ['Dinero en', 'el tiempo'],
  obj: 'Mover dinero entre fechas distintas y comparar créditos e inversiones con la tasa correcta.',
  idea: 'Un sol de hoy vale más que uno de mañana porque puedes invertirlo, porque los precios suben y porque el futuro es incierto. La tasa es el puente entre las dos fechas.',
  labs: [{
    n: 'Simple o compuesto', d: 'La diferencia parece pequeña al inicio. Alarga el plazo.', c: [['p', 'Capital', 10000, 500, 200000, 500, 'S/'], ['i', 'Tasa anual', 12, 0, 60, .5, '%'], ['n', 'Años', 10, 1, 40, 1, '']],
    f: (v, w) => { const i = v.i / 100, x = [...Array(v.n + 1).keys()], a = x.map(t => v.p * (1 + i * t)), b = x.map(t => v.p * (1 + i) ** t); return vere(`El interés sobre interés suma ${S(b.at(-1) - a.at(-1))}.`) + lineas([['Compuesto', 'var(--l2)', b], ['Simple', 'var(--l1)', a]], x, w, { fmt: S }) + `<p>Eje horizontal: años.</p>`; }
  }, {
    n: 'Hoy y mañana', d: 'Trae al presente una suma futura.', c: [['f', 'Monto futuro', 50000, 1000, 500000, 1000, 'S/'], ['i', 'Tasa de descuento anual', 10, 0, 50, .5, '%'], ['n', 'Años de espera', 4, 1, 30, 1, '']],
    f: (v, w) => { const i = v.i / 100, x = [...Array(v.n + 1).keys()]; return vere(`${S(v.f)} dentro de ${v.n} ${v.n > 1 ? 'años' : 'año'} equivalen hoy a ${S(v.f / (1 + i) ** v.n, 2)}.`) + lineas([['Vale hoy', 'var(--l2)', x.map(t => v.f / (1 + i) ** t)]], x, w, { fmt: S }) + '<p>Cada punto muestra cuánto valdría hoy el mismo monto si lo recibieras ese año.</p>'; }
  }, {
    n: 'Tu préstamo', d: 'Calcula la cuota y descubre el costo total con comisiones.', c: [['p', 'Préstamo', 100000, 500, 500000, 500, 'S/'], ['t', 'TEA', 18, 1, 115, .5, '%'], ['n', 'Cuotas mensuales', 12, 3, 60, 1, ''], ['c', 'Seguro y comisiones por mes', 30, 0, 500, 5, 'S/']],
    f: v => {
      const i = tem(v.t / 100), q = v.p / anual(i, v.n), q2 = q + v.c, m = tir([-v.p, ...Array(v.n).fill(q2)]), tc = (1 + m) ** 12 - 1; let s = v.p; const f = Array.from({ length: v.n }, (_, k) => { const it = s * i, a = q - it; s -= a; return [k + 1, N(it, 2), N(a, 2), N(v.c, 2), N(q2, 2), N(s, 2)]; });
      return vere(`Pagas ${S(q2, 2)} al mes. La TCEA es ${P(tc)}, no ${P(v.t / 100)}.`) + barras([['Lo que recibes', v.p, 'var(--l4)'], ['Intereses', q * v.n - v.p, 'var(--l1)'], ['Seguro y comisiones', v.c * v.n, 'var(--l3)']]) + `<details class="det"><summary>Ver el cronograma completo</summary>${tb(['Mes', 'Interés', 'Amortización', 'Seguro', 'Pago', 'Saldo'], f)}</details>`;
    }
  }, {
    n: 'Convertir tasas', d: 'Compara una tasa nominal con lo que cuesta de verdad.', c: [['t', 'Tasa nominal anual', 24, 0, 120, .5, '%'], ['m', 'Capitalizaciones por año', 12, 1, 360, 1, '']],
    f: v => { const e = (1 + v.t / 100 / v.m) ** v.m - 1; return vere(`Una nominal de ${P(v.t / 100)} equivale a una TEA de ${P(e)}.`) + kp([[P(e), 'Efectiva anual'], [P(tem(e), 4), 'Efectiva mensual'], [P((1 + e) ** (90 / 360) - 1, 4), 'Efectiva a 90 días']]); }
  }],
  ej: { t: 'Descuenta una letra', e: 'La distribuidora tiene una letra de S/ 20,000 que vence en 90 días. El banco la descuenta con una TEA de 15%. Año de 360 días.', p: [
    ['¿Cuál es la tasa efectiva de 90 días, en porcentaje?', (1.15 ** .25 - 1) * 100, '%', '1.15^(90/360) − 1 = 3.5558%'], ['¿Cuánto recibe hoy?', 20000 / 1.15 ** .25, 'S/', '20,000 ÷ 1.035558 = S/ 19,313.26'], ['¿Cuánto le cuesta adelantar el dinero?', 20000 - 20000 / 1.15 ** .25, 'S/', '20,000 − 19,313.26 = S/ 686.74']] },
  err: [['Dividir la TEA entre 12', 'Eso solo vale con tasas nominales. Con TEA se usa la raíz doceava.'], ['Mezclar tasa anual con periodos mensuales', 'La tasa y el número de periodos deben estar en la misma unidad.'], ['Comparar créditos por la TEA', 'Una TEA baja con comisiones altas puede salir más cara. Compara la TCEA.'], ['Decidir solo por la TIR', 'Ante proyectos excluyentes, elige por VAN.']],
  q: [['¿Qué prefieres si puedes invertir al 12%?', ['S/ 10,000 hoy', 'S/ 11,000 dentro de un año', 'Da igual', 'Depende solo de la inflación'], '10,000 × 1.12 = 11,200, más que 11,000.'],
  ['Una TNA de 24% que capitaliza cada mes equivale a una TEA de…', ['26.82%', '24.00%', '2.00%', '288.00%'], '1.02¹² − 1 = 26.82%.'],
  ['Si sube la tasa de descuento, el valor presente…', ['baja', 'sube', 'no cambia', 'baja solo si hay inflación'], 'Se divide entre un número mayor.'],
  ['S/ 5,000 al 10% compuesto por 2 años dan…', ['S/ 6,050', 'S/ 6,000', 'S/ 5,500', 'S/ 6,655'], '5,000 × 1.21 = 6,050. Con interés simple serían 6,000.'],
  ['Banco A: TEA 20% y TCEA 29%. Banco B: TEA 23% y TCEA 25%. ¿Cuál cuesta menos?', ['El banco B', 'El banco A', 'Cuestan igual', 'No puede saberse sin la TNA'], 'La TCEA incluye todos los cargos.']]
});
