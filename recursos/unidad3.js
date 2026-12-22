// Unidad 3
Object.assign(FO, {
  tie: ['Tasa de interés efectiva', `Importe neto = Σ ${fr('Flujo<sub>t</sub>', '(1 + TIE)<sup>t</sup>')}`, 'La TIE se despeja por iteración. Incluye comisiones y costos de transacción.', '3-1'],
  ca: ['Costo amortizado', 'CA final = CA inicial + CA inicial × TIE − Pago', 'CA: costo amortizado. El interés del periodo es CA inicial × TIE, no el cupón.', '3-1'],
  difc: ['Diferencia de cambio', 'Diferencia = Saldo en moneda extranjera × (TC cierre − TC anterior)', 'Solo en partidas monetarias. En una deuda, si el tipo de cambio sube, se pierde.', '3-1'],
  pce: ['Pérdida crediticia esperada', 'PCE = PD × LGD × EAD', 'PD: probabilidad de incumplimiento. LGD: porcentaje que se pierde. EAD: monto expuesto.', '3-2'],
  arr: ['Pasivo por arrendamiento', `Pasivo = Σ ${fr('Pago<sub>t</sub>', '(1 + i)<sup>t</sup>')}`, 'i: tasa implícita o, si no se conoce, tasa incremental de endeudamiento.', '3-2'],
  det: ['Deterioro', 'Pérdida = Valor en libros − el mayor entre (VR − CD) y VU', 'VR: valor razonable. CD: costos de disposición. VU: valor en uso.', '3-2'],
  kd: ['Costo de la deuda', 'Kd neto = Kd × (1 − t)', 't: impuesto a la renta, 29.5% en el régimen general. El interés reduce el impuesto.', '3-3'],
  capm: ['CAPM con riesgo país', 'Ke = Rf + β × PRM + RP', 'Rf: tasa libre de riesgo. β: sensibilidad al mercado. PRM: prima de riesgo de mercado. RP: riesgo país.', '3-3'],
  ham: ['Beta apalancada (Hamada)', `β<sub>L</sub> = β<sub>U</sub> × [1 + (1 − t) × ${fr('D', 'E')}]`, 'β<sub>U</sub>: beta sin deuda. D y E: deuda y patrimonio a valor de mercado.', '3-3'],
  wacc: ['WACC o CPPC', `WACC = ${fr('E', 'D + E')} × Ke + ${fr('D', 'D + E')} × Kd × (1 − t)`, 'Costo promedio de todo el dinero que usa la empresa.', '3-3'],
  fcl: ['Flujo de caja libre', 'FCL = NOPAT + Depreciación − Inversión fija − Δ Capital de trabajo', 'NOPAT: utilidad operativa × (1 − t).', '3-3'],
  eva: ['EVA', 'EVA = NOPAT − WACC × Capital invertido', 'Lo que queda después de pagar a todos los que pusieron dinero.', '3-3'],
  mora: ['Morosidad y cobertura', `${fr('Cartera atrasada', 'Créditos directos')} &nbsp; ${fr('Provisiones', 'Cartera atrasada')}`, 'Qué parte está atrasada y cuánto está respaldado.', '3-4'],
  bre: ['Brecha de tasas', 'Δ Margen ≈ (Activos sensibles − Pasivos sensibles) × Δi', 'Si la brecha es negativa y la tasa sube, el margen baja.', '3-4']
});

LEC.push({
  id: '3-1', u: 3, t: 'Costo amortizado y tipo de cambio', c: ['Costo', 'amortizado'],
  obj: 'Armar el cronograma de un préstamo con su tasa efectiva y registrar el efecto del tipo de cambio.',
  idea: 'Las NIIF no registran un préstamo por lo que dice el contrato, sino por lo que cuesta de verdad. Si el banco te descuenta una comisión al inicio, recibes menos y pagas lo mismo: tu tasa real es mayor.',
  labs: [{
    n: 'Costo amortizado', d: 'Préstamo con intereses anuales y devolución al final. Cambia la comisión y mira la tasa efectiva.',
    c: [['p', 'Monto del contrato', 500000, 10000, 2000000, 10000, 'S/'], ['r', 'Tasa del contrato', 8, 0, 40, .25, '%'], ['c', 'Comisión inicial', 12000, 0, 100000, 500, 'S/'], ['n', 'Años', 3, 1, 10, 1, '']],
    f: v => {
      const cu = v.p * v.r / 100, ne = v.p - v.c; if (ne <= 0) return vere('La comisión no puede superar el préstamo.', 'no');
      const t = tir([-ne, ...Array.from({ length: v.n }, (_, k) => cu + (k === v.n - 1 ? v.p : 0))]); let s = ne, ti = 0; const f = Array.from({ length: v.n }, (_, k) => { const a = s, i = a * t; s = a + i - cu; ti += i; return [k + 1, N(a), N(i), N(cu), N(s)]; });
      const i1 = Math.round(ne * t), c1 = Math.round(cu);
      return vere(`El contrato dice ${P(v.r / 100)}, pero te cuesta ${P(t)}.`) + tb(['Año', 'Saldo inicial', 'Interés efectivo', 'Pago', 'Saldo final'], [...f, T('Total', '', N(ti), N(cu * v.n), '')]) +
        `<h4>Asientos</h4>${tb(['Cuenta', 'Debe', 'Haber'], [['104 Cuentas corrientes', N(ne), ''], ['451 Préstamos de instituciones financieras', '', N(ne)], ['673 Intereses por préstamos (año 1)', N(i1), ''], ['104 Cuentas corrientes', '', N(c1)], ['451 Préstamos de instituciones financieras', '', N(i1 - c1)]])}<p>El saldo termina en ${S(v.p)}, que es lo que se devuelve. El interés total es la suma de los pagos anuales más la comisión.</p>`;
    }
  }, {
    n: 'Tipo de cambio', d: 'Importaste mercadería y debes en dólares.', c: [['m', 'Deuda', 20000, 1000, 500000, 1000, 'US$'], ['a', 'Tipo de cambio al comprar', 3.38, 2.5, 5, .001, ''], ['b', 'Tipo de cambio al cierre', 3.368, 2.5, 5, .001, ''], ['c', 'Tipo de cambio al pagar', 3.355, 2.5, 5, .001, '']],
    f: v => { const x = v.m * (v.a - v.b), y = v.m * (v.b - v.c), g = z => z >= 0 ? 'ganancia' : 'pérdida'; return vere(`Resultado total: ${g(x + y)} de ${S(Math.abs(x + y))}.`, x + y >= 0 ? 'si' : 'no') + tb(['Momento', 'Deuda en soles', 'Efecto'], [['Compra', S(v.m * v.a), '—'], ['Cierre', S(v.m * v.b), `${g(x)} ${S(Math.abs(x))}`], ['Pago', S(v.m * v.c), `${g(y)} ${S(Math.abs(y))}`]]) + `<p>La mercadería queda en ${S(v.m * v.a)}: es una partida no monetaria y no se actualiza. La ganancia va a la cuenta 776 y la pérdida, a la 676.</p>`; }
  }, {
    n: '¿Se actualiza al cierre?', tipo: 'clasif', d: 'Solo las partidas monetarias se convierten al tipo de cambio de cierre.', cats: ['Monetaria: sí', 'No monetaria: no'],
    items: [['Cuenta bancaria en dólares', 0, 'Es dinero.'], ['Mercadería importada', 1, 'Queda al tipo de cambio de compra.'], ['Factura por cobrar en dólares', 0, 'Dará una cantidad fija de dólares.'], ['Anticipo a un proveedor extranjero', 1, 'Dará derecho a bienes, no a dinero.'], ['Préstamo en dólares', 0, 'Obliga a entregar dólares.'], ['Máquina comprada en euros', 1, 'Se mide a costo histórico.']]
  }],
  ej: { t: 'Un préstamo con comisión', e: 'La empresa firma un préstamo de S/ 500,000 a 3 años, con 8% anual pagadero cada año. El banco descuenta S/ 12,000 de comisión. La TIE resultante es 8.9472%.', p: [
    ['¿Cuánto recibe en su cuenta?', 488000, 'S/', '500,000 − 12,000 = S/ 488,000'], ['¿Cuál es el interés efectivo del año 1?', 43663, 'S/', '488,000 × 8.9472% = S/ 43,663'], ['¿Cuál es el costo amortizado al cierre del año 1?', 491663, 'S/', '488,000 + 43,663 − 40,000 = S/ 491,663'], ['¿Cuánto interés reconocerá en los tres años?', 132000, 'S/', '120,000 de cupones + 12,000 de comisión = S/ 132,000']] },
  err: [['Usar la tasa del contrato', 'Si hay comisiones, el interés se calcula con la TIE.'], ['Enviar la comisión a gasto de inmediato', 'Forma parte del costo amortizado, salvo en valor razonable con cambios en resultados.'], ['Actualizar inventarios al dólar de cierre', 'Son partidas no monetarias a costo histórico.'], ['Invertir compra y venta', 'Activos a tipo de cambio compra, pasivos a venta.']],
  q: [['¿Por qué la TIE supera la tasa del contrato cuando hay comisión inicial?', ['Porque recibes menos y devuelves lo mismo', 'Porque el banco sube la tasa cada año', 'Porque la comisión se paga dos veces', 'Porque el impuesto aumenta el interés'], 'La comisión se reparte como interés adicional.'],
  ['Saldo inicial S/ 200,000, TIE 10% y pago de S/ 16,000. ¿Saldo final?', ['S/ 204,000', 'S/ 184,000', 'S/ 216,000', 'S/ 220,000'], '200,000 + 20,000 − 16,000 = 204,000.'],
  ['Debes US$ 10,000. El dólar pasa de 3.40 a 3.50. ¿Qué registras?', ['Pérdida de S/ 1,000', 'Ganancia de S/ 1,000', 'Nada hasta pagar', 'Mayor costo del inventario'], '10,000 × 0.10 = 1,000 más de deuda en soles.'],
  ['¿Qué partida no se actualiza al cierre?', ['Un anticipo por mercadería a un proveedor del exterior', 'Una cuenta por cobrar en dólares', 'Un préstamo en euros', 'Efectivo en dólares'], 'Da derecho a recibir bienes, no dinero.'],
  ['En un préstamo a costo amortizado con comisión inicial, el saldo…', ['sube hasta el monto a devolver', 'baja hasta cero antes del vencimiento', 'se mantiene igual todos los años', 'sigue el precio de mercado'], 'La comisión se amortiza y el saldo converge al principal.']]
});

LEC.push({
  id: '3-2', u: 3, t: 'NIIF con lógica financiera', c: ['NIIF', 'financieras'],
  obj: 'Aplicar NIIF 9, NIIF 16, NIC 32, NIIF 13 y NIC 36 entendiendo la idea financiera detrás de cada una.',
  idea: 'Cinco normas, una misma pregunta: ¿cuánto vale hoy lo que voy a cobrar o pagar? Cambia el contrato, no la lógica.',
  labs: [{
    n: 'NIIF 9: clasifica', tipo: 'clasif', d: 'Fíjate en el modelo de negocio y en si los flujos son solo principal e intereses.', cats: ['Costo amortizado', 'VR con cambios en ORI', 'VR con cambios en resultados'],
    items: [['Bono que mantendrás para cobrar sus cupones', 0, 'Mantener para cobrar y flujos de principal e intereses.'], ['Bonos que gestionas cobrando y vendiendo con frecuencia', 1, 'El modelo combina cobrar y vender.'], ['Acciones compradas para revender en semanas', 2, 'Se negocian, y una acción no paga principal e intereses.'], ['Facturas por cobrar a clientes', 0, 'Se mantienen para cobrarlas.'], ['Préstamo cuyo pago depende de las ventas del deudor', 2, 'No cumple la prueba de solo principal e intereses.'], ['Un derivado de tipo de cambio sin cobertura', 2, 'Los derivados van a resultados, salvo contabilidad de coberturas.']]
  }, {
    n: 'NIIF 9: incobrables', d: 'Estima la pérdida esperada de las cuentas por cobrar de la distribuidora, S/ 1,100,000, con una matriz por antigüedad.', c: [['a', 'Vencida de 1 a 30 días', 220000, 0, 400000, 10000, 'S/'], ['b', 'Vencida de 31 a 60 días', 100000, 0, 300000, 10000, 'S/'], ['c', 'Vencida más de 60 días', 80000, 0, 300000, 10000, 'S/'], ['r', 'Provisión ya registrada', 18000, 0, 200000, 1000, 'S/']],
    f: v => { const k = 1100000 - v.a - v.b - v.c, f = [['Al día', k, .01], ['1 a 30 días', v.a, .03], ['31 a 60 días', v.b, .10], ['Más de 60 días', v.c, .25]], t = f.reduce((s, x) => s + x[1] * x[2], 0), d = t - v.r; return vere(d >= 0 ? `Registra ${S(d)} de gasto adicional.` : `Revierte ${S(-d)} de la provisión.`) + tb(['Tramo', 'Saldo', 'Tasa', 'Pérdida'], [...f.map(x => [x[0], N(x[1]), P(x[2], 0), N(x[1] * x[2])]), T('Total', '1,100,000', '', N(t))]) + (d > 0 ? tb(['Cuenta', 'Debe', 'Haber'], [['684 Valuación de activos', N(d), ''], ['19 Estimación de cobranza dudosa', '', N(d)]]) : '') + '<p>Las tasas por tramo son ficticias. No se espera a que el cliente falle: se registra la pérdida esperada.</p>'; }
  }, {
    n: 'NIIF 16: alquiler', d: 'Convierte un alquiler en activo y pasivo.', c: [['p', 'Pago anual', 60000, 5000, 500000, 5000, 'S/'], ['i', 'Tasa incremental', 9, .5, 30, .25, '%'], ['n', 'Años de contrato', 3, 2, 15, 1, '']],
    f: v => {
      const i = v.i / 100, p0 = v.p * anual(i, v.n), dep = p0 / v.n; let s = p0; const g = []; const f = Array.from({ length: v.n }, (_, k) => { const a = s, it = a * i; s = a + it - v.p; g.push(it + dep); return [k + 1, N(a), N(it), N(v.p), N(s)]; });
      return vere(`Nace un activo y un pasivo de ${S(p0)}.`) + tb(['Año', 'Pasivo inicial', 'Interés', 'Pago', 'Pasivo final'], f) + `<h4>Gasto por año: interés más depreciación</h4>${barras(g.map((x, k) => ['Año ' + (k + 1), x, 'var(--l3)']))}<p>El gasto es mayor al inicio y menor al final, pero suma los mismos ${S(v.p * v.n)} de alquiler.</p>`;
    }
  }, {
    n: 'NIC 36: deterioro', d: '¿Ese almacén vale lo que dicen los libros?', c: [['l', 'Valor en libros', 900000, 100000, 2000000, 10000, 'S/'], ['v', 'Valor razonable', 780000, 0, 2000000, 10000, 'S/'], ['d', 'Costo de vender', 20000, 0, 200000, 5000, 'S/'], ['f', 'Flujo del año 1', 200000, 0, 600000, 5000, 'S/'], ['g', 'Aumento del flujo por año', 10000, -50000, 100000, 5000, 'S/'], ['k', 'Tasa antes de impuestos', 11, 1, 30, .5, '%']],
    f: v => { const u = [0, 1, 2, 3, 4].reduce((s, t) => s + (v.f + v.g * t) / (1 + v.k / 100) ** (t + 1), 0), n = v.v - v.d, r = Math.max(u, n), p = Math.max(0, v.l - r); return vere(p ? `Hay deterioro: pérdida de ${S(p)}.` : 'No hay deterioro.', p ? 'no' : 'si') + barras([['Valor en libros', v.l], ['Venderlo hoy', n, 'var(--l2)'], ['Seguir usándolo', u, 'var(--l4)']]) + `<p>Se compara con el mayor de los dos caminos: ${u > n ? 'seguir usándolo' : 'venderlo'}, ${S(r)}. Cinco años de flujos, sin valor final.</p>`; }
  }, {
    n: 'NIC 32: bono convertible', d: 'Un bono que puede volverse acciones tiene una parte de deuda y otra de patrimonio.', c: [['m', 'Emisión', 300000, 50000, 2000000, 10000, 'S/'], ['c', 'Cupón', 4, 0, 15, .25, '%'], ['k', 'Tasa de una deuda similar sin conversión', 7, .5, 25, .25, '%'], ['n', 'Años', 3, 1, 10, 1, '']],
    f: v => { const k = v.k / 100, d = v.m * v.c / 100 * anual(k, v.n) + v.m / (1 + k) ** v.n, e = v.m - d; return e < 0 ? vere('El cupón supera la tasa de mercado: la conversión no tendría valor. Baja el cupón.', 'no') : vere(`${S(d)} son deuda y ${S(e)}, patrimonio.`) + barras([['Pasivo', d, 'var(--l1)'], ['Patrimonio', e, 'var(--l4)']]) + tb(['Cuenta', 'Debe', 'Haber'], [['104 Cuentas corrientes', N(v.m), ''], ['453 Obligaciones emitidas', '', N(d)], ['52 Capital adicional', '', N(e)]]); }
  }],
  ej: { t: 'El primer año de un alquiler', e: 'Contrato de 3 años con pagos de S/ 60,000 al final de cada año. Tasa incremental: 9%.', p: [
    ['¿Cuál es el pasivo inicial?', 60000 * anual(.09, 3), 'S/', '60,000 × 2.531295 = S/ 151,877.68'], ['¿Interés del año 1?', 60000 * anual(.09, 3) * .09, 'S/', '151,877.68 × 9% = S/ 13,668.99'], ['¿Depreciación anual del activo?', 60000 * anual(.09, 3) / 3, 'S/', '151,877.68 ÷ 3 = S/ 50,625.89'], ['¿Gasto total del año 1?', 60000 * anual(.09, 3) * (.09 + 1 / 3), 'S/', '13,668.99 + 50,625.89 = S/ 64,294.88, más que el alquiler de 60,000']] },
  err: [['Esperar la mora para provisionar', 'La NIIF 9 mira lo esperado, no solo lo ocurrido.'], ['Llamar patrimonio a toda acción preferente', 'Si el rescate es obligatorio, es deuda.'], ['Restar comisiones al valor razonable', 'Los costos de transacción no forman parte del precio.'], ['Comparar el activo solo con su precio de venta', 'También hay que calcular su valor en uso y elegir el mayor.']],
  q: [['Probabilidad de incumplimiento 2%, pérdida 50% y exposición S/ 100,000. ¿Pérdida esperada?', ['S/ 1,000', 'S/ 2,000', 'S/ 50,000', 'S/ 500'], '2% × 50% × 100,000 = 1,000.'],
  ['En un arrendamiento con cuotas iguales, el gasto total del primer año es…', ['mayor que en el último', 'menor que en el último', 'igual todos los años', 'cero hasta pagar'], 'El interés es más alto cuando la deuda es mayor.'],
  ['Acción preferente que la empresa debe rescatar en cinco años. ¿Qué es?', ['Pasivo', 'Patrimonio', 'Ingreso diferido', 'Provisión'], 'Existe la obligación de entregar efectivo.'],
  ['Valoras una empresa no cotizada con tus propias proyecciones. ¿Qué nivel es?', ['Nivel 3', 'Nivel 2', 'Nivel 1', 'No aplica la NIIF 13'], 'Usa variables no observables.'],
  ['Libros S/ 500,000, venta neta S/ 420,000 y valor en uso S/ 460,000. ¿Deterioro?', ['S/ 40,000', 'S/ 80,000', 'S/ 0', 'S/ 120,000'], 'El recuperable es el mayor, 460,000. 500,000 − 460,000 = 40,000.']]
});

LEC.push({
  id: '3-3', u: 3, t: 'Costo de capital y creación de valor', c: ['Costo de', 'capital'],
  obj: 'Calcular el WACC en soles y decidir si la empresa crea valor aunque su caja sea negativa.',
  idea: 'Todo el dinero cuesta, también el de los dueños. La empresa crea valor cuando su operación rinde más que ese costo. La distribuidora lo logró en 2025 y, a la vez, quemó más de S/ 800,000 de caja.',
  labs: [{
    n: 'WACC y EVA', d: 'Parte de los datos de 2025. Mueve un supuesto a la vez.', c: [['rf', 'Tasa libre de riesgo en US$', 4.98, 0, 10, .01, '%'], ['b', 'Beta sin deuda del sector', .64, .1, 2, .01, ''], ['pm', 'Prima de riesgo de mercado', 4.23, 2, 10, .01, '%'], ['rp', 'Riesgo país', 2.07, 0, 12, .01, '%'], ['kd', 'Costo de la deuda en soles', 8.145, 2, 25, .05, '%'], ['d', 'Deuda', 1850000, 0, 4000000, 50000, 'S/'], ['p', 'Precio de la acción (100,000 acciones)', 32, 5, 80, 1, 'S/'], ['uo', 'Utilidad operativa', 682000, 0, 1500000, 10000, 'S/']],
    f: v => {
      const E = v.p * 1e5, t = IR, bl = v.b * (1 + (1 - t) * v.d / E), kus = (v.rf + bl * v.pm + v.rp) / 100, ke = (1 + kus) * 1.0579 / (1 + v.rf / 100) - 1, kn = v.kd / 100 * (1 - t), V = E + v.d, w = E / V * ke + v.d / V * kn, ci = v.d + 1772050, no = v.uo * (1 - t), ev = no - w * ci;
      return vere(ev >= 0 ? `Rinde ${P(no / ci)} y el dinero cuesta ${P(w)}: crea valor.` : `Rinde ${P(no / ci)} y el dinero cuesta ${P(w)}: destruye valor.`, ev >= 0 ? 'si' : 'no') +
        kp([[N(bl, 2), 'Beta con su deuda'], [P(ke), 'Costo del accionista, en soles'], [P(kn), 'Costo neto de la deuda'], [P(w), 'WACC']]) + cascada([['Utilidad operativa neta', no], ['Costo de la deuda y el capital', -w * ci], ['EVA', ev, 1]]) + '<p>La conversión a soles usa una tasa libre de riesgo de 5.79%. El capital invertido suma la deuda y el patrimonio contable de S/ 1,772,050.</p>';
    }
  }, {
    n: 'Flujo de caja libre', d: '¿Queda efectivo después de invertir?', c: [['uo', 'Utilidad operativa', 682000, 0, 1500000, 10000, 'S/'], ['de', 'Depreciación', 130000, 0, 400000, 5000, 'S/'], ['cx', 'Inversión en activo fijo', 630000, 0, 1500000, 10000, 'S/'], ['ct', 'Aumento del capital de trabajo', 790000, -500000, 1500000, 10000, 'S/']],
    f: v => { const n = v.uo * (1 - IR), x = n + v.de - v.cx - v.ct; return vere(x >= 0 ? `Quedan ${S(x)} para acreedores y dueños.` : `Faltan ${S(-x)}. Alguien tuvo que financiarlos.`, x >= 0 ? 'si' : 'no') + cascada([['NOPAT', n], ['Depreciación', v.de], ['Activo fijo', -v.cx], ['Capital de trabajo', -v.ct], ['Flujo de caja libre', x, 1]]); }
  }],
  ej: { t: 'De la utilidad operativa al EVA', e: 'Utilidad operativa S/ 682,000, impuesto 29.5%, capital invertido S/ 3,622,050 y WACC de 9.53%.', p: [
    ['¿Cuál es el NOPAT?', 480810, 'S/', '682,000 × 0.705 = S/ 480,810'], ['¿Cuánto cuesta el capital?', 3622050 * .0953, 'S/', '3,622,050 × 9.53% = S/ 345,181'], ['¿Cuál es el EVA?', 480810 - 3622050 * .0953, 'S/', '480,810 − 345,181 = S/ 135,629'], ['Depreciación 130,000, inversión 630,000 y capital de trabajo 790,000. ¿Flujo de caja libre?', -809190, 'S/', '480,810 + 130,000 − 630,000 − 790,000 = −S/ 809,190']] },
  err: [['Creer que el capital propio es gratis', 'No cobra intereses, pero el accionista exige más que el banco.'], ['Mezclar monedas', 'Flujos en soles se descuentan con una tasa en soles.'], ['Contar dos veces el riesgo país', 'Si el bono peruano ya lo incluye, no se vuelve a sumar.'], ['Concluir que un flujo libre negativo destruye valor', 'Puede ser crecimiento. Compara el rendimiento con el WACC.']],
  q: [['¿Por qué el costo neto de la deuda es menor que su tasa?', ['Porque los intereses reducen el impuesto a la renta', 'Porque el banco devuelve una parte', 'Porque la inflación los elimina', 'Porque se paga a largo plazo'], 'Es el escudo fiscal: Kd × (1 − t).'],
  ['Tasa libre 5%, beta 1.2, prima de mercado 5% y riesgo país 2%. ¿Ke?', ['13%', '12%', '8.2%', '11%'], '5 + 1.2 × 5 + 2 = 13%.'],
  ['ROIC de 9% y WACC de 11%. La empresa…', ['destruye valor aunque tenga utilidad', 'crea valor porque el ROIC es positivo', 'no crea ni destruye valor', 'tiene necesariamente pérdida contable'], 'Rinde menos de lo que cuesta su dinero.'],
  ['Si una empresa se endeuda más, su beta apalancada…', ['sube', 'baja', 'no cambia', 'se vuelve cero'], 'Los accionistas asumen más riesgo.'],
  ['¿Con qué tasa se descuenta el flujo de caja libre de la empresa?', ['WACC', 'Ke', 'Kd', 'Tasa de referencia del BCRP'], 'Ese flujo es para acreedores y accionistas.']]
});

LEC.push({
  id: '3-4', u: 3, t: 'Microfinanzas', c: ['Micro-', 'finanzas'],
  obj: 'Entender cómo se presta a un pequeño negocio, cómo se regula y qué riesgos asume quien presta.',
  idea: 'Prestar poco dinero a muchos cuesta caro. Las microfinancieras visitan el negocio, evalúan al hogar junto con la empresa y asumen riesgos que los bancos grandes suelen evitar.',
  labs: [{
    n: 'Un microcrédito', d: 'Mira cuánto paga una bodega y cuánto de la cuota es interés.', c: [['p', 'Monto', 10000, 500, 50000, 500, 'S/'], ['t', 'TEA', 45, 5, 114, 1, '%'], ['n', 'Cuotas mensuales', 12, 3, 36, 1, '']],
    f: v => { const i = tem(v.t / 100), c = v.p / anual(i, v.n); return vere(`Cuota de ${S(c, 2)}. Paga ${S(c * v.n - v.p)} de intereses.`) + barras([['Devuelve del préstamo', v.p, 'var(--l4)'], ['Intereses', c * v.n - v.p, 'var(--l1)']]) + kp([[P(i), 'Tasa mensual'], [S(v.p * i, 2), 'Interés del primer mes']]) + '<p>El BCRP reportó en marzo de 2026 una tasa promedio de 69.59% para microempresas.</p>'; }
  }, {
    n: 'Provisiones de una caja', d: 'Reparte una cartera de S/ 10 millones según el atraso de los clientes.', c: [['a', 'CPP: 9 a 30 días', 400, 0, 2000, 50, 'mil'], ['b', 'Deficiente: 31 a 60 días', 250, 0, 2000, 50, 'mil'], ['c', 'Dudoso: 61 a 120 días', 200, 0, 2000, 50, 'mil'], ['d', 'Pérdida: más de 120 días', 150, 0, 2000, 50, 'mil']],
    f: v => { const f = [['Normal', 10000 - v.a - v.b - v.c - v.d, .01], ['CPP', v.a, .05], ['Deficiente', v.b, .25], ['Dudoso', v.c, .6], ['Pérdida', v.d, 1]], s = f.reduce((x, y) => x + y[1] * y[2], 0), at = v.b + v.c + v.d; return vere(`Morosidad de ${P(at / 10000, 1)}. ${at ? (s / at >= 1 ? 'Las provisiones cubren todo lo atrasado.' : `Solo está respaldado el ${P(s / at, 0)} de lo atrasado.`) : ''}`, at && s / at < 1 ? 'no' : 'si') + tb(['Categoría', 'Saldo (miles)', 'Provisión', 'Miles de S/'], [...f.map(x => [x[0], N(x[1]), P(x[2], 0), N(x[1] * x[2], 1)]), T('Total', '10,000', '', N(s, 1))]) + '<p>Provisiones mínimas sin garantía, simplificadas para microempresa.</p>'; }
  }, {
    n: 'Riesgo de tasas', d: 'La caja prestó a tasa fija y sus depósitos se renuevan cada pocos meses.', c: [['a', 'Activos que cambian de tasa este año', 6000, 0, 15000, 100, 'mill.'], ['p', 'Pasivos que cambian de tasa este año', 7500, 0, 15000, 100, 'mill.'], ['d', 'Cambio de las tasas', 1, -3, 5, .25, '%']],
    f: v => { const x = (v.a - v.p) * v.d / 100; return vere(x >= 0 ? `El margen mejora en S/ ${N(x, 1)} millones.` : `El margen cae S/ ${N(-x, 1)} millones al año.`, x >= 0 ? 'si' : 'no') + barras([['Activos sensibles', v.a, 'var(--l4)'], ['Pasivos sensibles', v.p, 'var(--l1)']], y => N(y)); }
  }],
  ej: { t: 'La cuota de una bodega', e: 'Una bodega pide S/ 10,000 con TEA de 45% en 12 cuotas mensuales.', p: [
    ['¿Cuál es la TEM, en porcentaje?', tem(.45) * 100, '%', '1.45^(1/12) − 1 = 3.1448%'], ['¿Cuál es la cuota?', 10000 / anual(tem(.45), 12), 'S/', '10,000 × 0.031448 ÷ (1 − 1/1.45) = S/ 1,013.32'], ['¿Cuánto interés tiene la primera cuota?', 10000 * tem(.45), 'S/', '10,000 × 3.1448% = S/ 314.48'], ['¿Cuánto interés paga en total?', 12 * 10000 / anual(tem(.45), 12) - 10000, 'S/', '12 × 1,013.32 − 10,000 = S/ 2,159.89']] },
  err: [['Pensar que la tasa alta es solo ganancia', 'Cubre visitas, incobrables y fondeo sobre montos pequeños.'], ['Medir la cartera solo con morosidad', 'Los castigos y las reprogramaciones pueden esconder problemas.'], ['Suponer que un tope siempre ayuda', 'Puede dejar sin crédito formal a los clientes más pequeños.'], ['Aplicar la provisión de la NIIF 9 a una caja', 'Las supervisadas siguen el reglamento de la SBS por días de atraso.']],
  q: [['¿Por qué la tasa de un microcrédito suele superar la de un crédito corporativo?', ['Porque el costo de evaluar y cobrar pesa más en montos pequeños', 'Porque la ley obliga a cobrar más', 'Porque las microempresas no pagan impuestos', 'Porque el BCRP fija una tasa mínima para ellas'], 'Visitar un negocio cuesta casi lo mismo para S/ 1,000 que para S/ 20,000.'],
  ['Un deudor de microempresa tiene 45 días de atraso. ¿Qué categoría le toca?', ['Deficiente', 'CPP', 'Dudoso', 'Normal'], 'Deficiente va de 31 a 60 días.'],
  ['Pasivos sensibles mayores que activos sensibles, y suben las tasas. ¿Qué pasa con el margen?', ['Baja', 'Sube', 'No cambia', 'Se duplica'], 'Paga más por depósitos antes de poder cobrar más.'],
  ['Cartera de S/ 50 millones con S/ 3 millones atrasados. ¿Morosidad?', ['6%', '3%', '15%', '0.6%'], '3 ÷ 50 = 6%.'],
  ['¿Qué evalúa la tecnología microfinanciera cuando no hay estados financieros?', ['El flujo del negocio y del hogar en visita directa', 'La cotización de sus acciones', 'La clasificación de riesgo internacional', 'El balance auditado del año anterior'], 'El analista reconstruye la información en el lugar.']]
});
