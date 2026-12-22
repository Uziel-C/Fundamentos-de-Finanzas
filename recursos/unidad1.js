// Unidad 1. En cada pregunta la primera opción es la correcta; app.js las mezcla al mostrarlas.
Object.assign(FO, {
  vpn: ['Valor presente neto', `VPN = −I₀ + Σ ${fr('FC<sub>t</sub>', '(1 + k)<sup>t</sup>')}`, 'I₀: inversión inicial. FC: flujo de caja del periodo t. k: costo de capital. Si VPN > 0, el proyecto crea valor.', '1-1'],
  marg: ['Margen de intermediación', 'Margen = Intereses cobrados − Intereses pagados', 'Con ese margen la entidad cubre incobrables, gastos operativos, impuestos y capital.', '1-2'],
  enc: ['Encaje', 'Fondos prestables = Depósitos × (1 − e)', 'e: tasa de encaje. En soles, 5.5% en el régimen general (Circular 0008-2025-BCRP).', '1-2'],
  fis: ['Tasa real (Fisher)', `r = ${fr('1 + i', '1 + π')} − 1`, 'i: tasa nominal. π: inflación del mismo periodo. Para decidir hacia adelante se usa la inflación esperada.', '1-3'],
  bono: ['Precio de un bono', `P = Σ ${fr('Cupón', '(1 + y)<sup>t</sup>')} + ${fr('Principal', '(1 + y)<sup>n</sup>')}`, 'y: tasa que exige hoy el mercado. n: periodos al vencimiento. Si y sube, P baja.', '1-3']
});

LEC.push({
  id: '1-1', u: 1, t: 'Finanzas corporativas', c: ['Finanzas', 'corporativas'],
  obj: 'Distinguir las tres decisiones financieras y reconocer cuándo una decisión crea valor.',
  idea: 'Una empresa crea valor cuando lo que invierte rinde más de lo que cuesta el dinero que usa. Ganar utilidades no basta: importan cuándo llega el efectivo y cuánto riesgo se corre.',
  labs: [{
    n: '¿Crea valor?', d: 'Mueve la inversión, el flujo anual y el costo de capital. Mira cuánto vale hoy cada flujo futuro.',
    c: [['i', 'Inversión inicial', 100000, 20000, 300000, 5000, 'S/'], ['f', 'Flujo de caja por año', 40000, 5000, 120000, 1000, 'S/'], ['n', 'Años', 3, 1, 10, 1, ''], ['k', 'Costo de capital', 10, 0, 40, .5, '%']],
    f: v => {
      const k = v.k / 100, vp = Array.from({ length: v.n }, (_, t) => v.f / (1 + k) ** (t + 1)), s = vp.reduce((a, b) => a + b, 0), x = s - v.i, t = tir([-v.i, ...vp.map(() => v.f)]);
      return vere(x >= 0 ? `Crea valor: rinde ${S(x)} más de lo que cuesta el dinero.` : `Destruye valor: le faltan ${S(-x)} para pagar el costo del dinero.`, x >= 0 ? 'si' : 'no') +
        barras([['Inversión', v.i, 'var(--l1)'], ...vp.map((y, j) => ['Año ' + (j + 1) + ', hoy vale', y, 'var(--l4)'])]) +
        kp([[S(v.f * v.n), 'Suma sin descontar'], [S(s), 'Suma en valor de hoy'], [S(x), 'VPN', x >= 0 ? 'si' : 'no'], [t == null ? '—' : P(t, 1), 'Rendimiento (TIR)']]);
    }
  }, {
    n: 'Clasifica la decisión', tipo: 'clasif', d: 'Toda decisión financiera cae en una de tres cajas.', cats: ['Inversión', 'Financiamiento', 'Operación'],
    items: [['Comprar un camión de reparto', 0, 'Es un activo de largo plazo.'], ['Emitir bonos corporativos', 1, 'Consigue fondos de terceros.'], ['Dar 30 días de crédito a los clientes', 2, 'Define las cuentas por cobrar: capital de trabajo.'], ['Abrir un almacén en Arequipa', 0, 'Compromete dinero en activos por varios años.'], ['Repartir menos dividendos y retener utilidades', 1, 'Retener utilidades es financiarse con capital propio.'], ['Negociar 45 días con el proveedor', 2, 'Cambia el ciclo de efectivo del día a día.'], ['Pedir un préstamo a cinco años', 1, 'Define la estructura de deuda.'], ['Reducir el inventario de baja rotación', 2, 'Libera capital de trabajo.']]
  }],
  ej: { t: 'Dos años de flujos', e: 'Un proyecto cuesta S/ 50,000 y genera S/ 30,000 al final de los años 1 y 2. El costo de capital es 12%.', p: [
    ['¿Cuánto vale hoy el flujo del año 1?', 30000 / 1.12, 'S/', '30,000 ÷ 1.12 = S/ 26,785.71'],
    ['¿Y el del año 2?', 30000 / 1.2544, 'S/', '30,000 ÷ 1.12² = 30,000 ÷ 1.2544 = S/ 23,915.82'],
    ['¿Cuál es el VPN?', 30000 / 1.12 + 30000 / 1.2544 - 50000, 'S/', '26,785.71 + 23,915.82 − 50,000 = S/ 701.53. Es positivo: se acepta.']] },
  err: [['Sumar soles de distintos años', 'S/ 40,000 por tres años son S/ 120,000 en papel, pero S/ 99,474 en valor de hoy al 10%.'], ['Creer que la meta es vender o ganar más', 'La meta es aumentar el valor, considerando tiempo y riesgo.'], ['Pensar que la deuda siempre conviene', 'Es más barata, pero más deuda eleva el riesgo y encarece el capital propio.'], ['Limitar al contador al registro', 'Su información es el insumo de las tres decisiones.']],
  q: [['¿Por qué maximizar la utilidad no es una buena meta?', ['Porque ignora el momento, el efectivo y el riesgo', 'Porque la utilidad no puede medirse con precisión', 'Porque la utilidad solo interesa a los acreedores', 'Porque las normas contables lo prohíben'], 'El precio de la acción sí refleja los tres factores.'],
  ['Una empresa emite bonos para pagar un almacén. La emisión es una decisión de…', ['financiamiento', 'inversión', 'operación', 'dividendos'], 'Emitir bonos consigue fondos. Construir el almacén sería la inversión.'],
  ['Un proyecto tiene VPN de −S/ 526, aunque suma S/ 20,000 más que su costo. ¿Qué haces?', ['Rechazarlo, porque no cubre el costo de capital', 'Aceptarlo, porque gana S/ 20,000 nominales', 'Aceptarlo, porque la pérdida es pequeña', 'Rechazarlo, porque su utilidad es negativa'], 'La suma nominal ignora el tiempo. Un VPN negativo destruye valor.'],
  ['¿Qué describe un problema de agencia?', ['El gerente compra oficinas lujosas que no aportan valor', 'El proveedor sube sus precios por la inflación', 'El banco pide una garantía adicional', 'El cliente se retrasa en el pago de su factura'], 'El gerente usa recursos de los dueños en beneficio propio.'],
  ['¿Cuál es un aporte propio del contador a una decisión de inversión?', ['Estimar los flujos incrementales y sus impuestos', 'Fijar la tasa de referencia que usará el banco', 'Garantizar que el proyecto será rentable', 'Decidir solo si la empresa debe invertir'], 'Sin flujos bien estimados, el VPN no sirve.']]
});

LEC.push({
  id: '1-2', u: 1, t: 'Sistema y mercados financieros', c: ['Sistema y', 'mercados'],
  obj: 'Seguir el camino del dinero desde quien ahorra hasta quien invierte, y saber quién vigila cada tramo.',
  idea: 'El sistema financiero conecta a quien le sobra dinero con quien lo necesita. Puede hacerlo a través de un intermediario, como un banco, o directamente, con valores que se negocian en el mercado.',
  labs: [{
    n: 'El viaje de un depósito', d: 'Eres una caja municipal. Capta depósitos, guarda el encaje y presta el resto.',
    c: [['d', 'Depósitos captados', 1000000, 100000, 5000000, 50000, 'S/'], ['e', 'Encaje en soles', 5.5, 0, 35, .5, '%'], ['p', 'Tasa que pagas al ahorrista', 4, 0, 15, .25, '%'], ['a', 'Tasa que cobras al cliente', 12, 1, 80, .5, '%'], ['m', 'Préstamos que no se recuperan', 3.1, 0, 25, .1, '%']],
    f: v => {
      const pr = v.d * (1 - v.e / 100), ic = pr * v.a / 100, ip = v.d * v.p / 100, mo = pr * v.m / 100, r = ic - ip - mo;
      return vere(r >= 0 ? `Quedan ${S(r)} para pagar personal, agencias, impuestos y capital.` : `Pierdes ${S(-r)} antes de pagar un solo sueldo.`, r >= 0 ? 'si' : 'no') +
        cascada([['Intereses cobrados', ic], ['Intereses pagados', -ip], ['Préstamos perdidos', -mo], ['Margen restante', r, 1]]) +
        kp([[S(v.d * v.e / 100), 'Encaje inmovilizado'], [S(pr), 'Prestado a clientes'], [P((v.a - v.p) / 100, 1), 'Diferencia de tasas']]) + '<p>Simplificación: el encaje no gana intereses y la pérdida ocurre una sola vez en el año.</p>';
    }
  }, {
    n: '¿Está cubierto tu ahorro?', d: 'El Fondo de Seguro de Depósitos cubre un máximo por persona y por entidad.',
    c: [['m', 'Ahorro total', 150000, 5000, 600000, 5000, 'S/'], ['n', 'Entidades en que lo repartes', 1, 1, 5, 1, '']],
    f: v => { const T_ = 125100, x = v.m / v.n, cu = Math.min(x, T_) * v.n, s = v.m - cu; return vere(s > 0 ? `Quedan ${S(s)} sin cobertura.` : 'Todo tu ahorro está cubierto.', s > 0 ? 'no' : 'si') + barras([['Cubierto', cu, 'var(--l4)'], ['Sin cobertura', s, 'var(--l1)']]) + `<p>Tope de S/ 125,100 entre diciembre de 2026 y febrero de 2027, por depositante en cada entidad miembro del Fondo.</p>`; }
  }, {
    n: '¿Quién se encarga?', tipo: 'clasif', d: 'Tres autoridades, tres encargos distintos.', cats: ['BCRP', 'SBS', 'SMV'],
    items: [['Fijar la tasa de referencia', 0, 'Conduce la política monetaria.'], ['Supervisar una caja municipal', 1, 'Supervisa bancos, cajas, seguros, AFP y cooperativas.'], ['Inscribir un programa de bonos', 2, 'Regula las ofertas públicas de valores.'], ['Administrar las reservas internacionales', 0, 'Es función del banco central.'], ['Recibir los hechos de importancia de un emisor', 2, 'Los difunde al mercado.'], ['Fijar los topes de cobertura del seguro de depósitos', 1, 'Los actualiza cada trimestre por circular.'], ['Vigilar a las sociedades agentes de bolsa', 2, 'Son intermediarios del mercado de valores.'], ['Regular el encaje', 0, 'Es un instrumento de liquidez.']]
  }],
  ej: { t: 'El margen de una caja', e: 'Una caja capta S/ 2,000,000 al 4% anual. El encaje es 5.5% y presta todo lo demás al 12%.', p: [
    ['¿Cuánto guarda como encaje?', 110000, 'S/', '2,000,000 × 5.5% = S/ 110,000'], ['¿Cuánto puede prestar?', 1890000, 'S/', '2,000,000 − 110,000 = S/ 1,890,000'], ['¿Cuánto cobra de intereses?', 226800, 'S/', '1,890,000 × 12% = S/ 226,800'], ['¿Cuál es el margen antes de pérdidas y gastos?', 146800, 'S/', '226,800 − (2,000,000 × 4%) = 226,800 − 80,000 = S/ 146,800']] },
  err: [['Creer que el sistema financiero son los bancos', 'También lo forman el mercado de valores, los seguros, las AFP y los reguladores.'], ['Decir que el BCRP supervisa a los bancos', 'Los supervisa la SBS. El BCRP conduce la política monetaria.'], ['Pensar que la empresa cobra cuando su acción se negocia', 'Solo recibe dinero en la emisión, en el mercado primario.'], ['Ver el margen como ganancia pura', 'Con él se pagan incobrables, operación, impuestos y capital.']],
  q: [['Compras en la bolsa acciones que vende otro inversionista. ¿Qué mercado es?', ['Secundario', 'Primario', 'Monetario', 'Interbancario'], 'El dinero va al inversionista que vende, no a la empresa.'],
  ['Un cliente recibe un préstamo para mercadería y lo apuesta. ¿Qué problema es?', ['Riesgo moral', 'Selección adversa', 'Riesgo cambiario', 'Problema de encaje'], 'Ocurre después de otorgar el crédito.'],
  ['¿Qué instrumento pertenece al mercado monetario?', ['Un certificado de depósito del BCRP a tres meses', 'Un bono corporativo a diez años', 'Una acción de una empresa minera', 'Un bono soberano con vencimiento en 2040'], 'El mercado monetario llega hasta un año.'],
  ['Tienes S/ 180,000 en un solo banco miembro del Fondo. Con el tope de S/ 125,100, ¿cuánto queda sin cubrir?', ['S/ 54,900', 'S/ 125,100', 'S/ 180,000', 'S/ 0'], '180,000 − 125,100 = 54,900. Repartirlo en dos entidades lo cubriría todo.'],
  ['¿Cuál es un ejemplo de financiamiento directo?', ['Una empresa coloca bonos por oferta pública', 'Una caja presta a una bodega', 'Un banco otorga un crédito hipotecario', 'Una financiera capta un depósito a plazo'], 'El inversionista compra el valor emitido por la empresa, sin intermediario que asuma el crédito.']]
});

LEC.push({
  id: '1-3', u: 1, t: 'Política monetaria', c: ['Política', 'monetaria'],
  obj: 'Explicar cómo una decisión del BCRP llega hasta el préstamo, el bono y los proyectos de una empresa.',
  idea: 'El banco central mueve el precio del dinero para cuidar que la inflación sea baja y estable. Cuando ese precio sube, el crédito se encarece, los bonos ya emitidos valen menos y algunos proyectos dejan de convenir.',
  labs: [{
    n: 'Siéntate en el directorio', d: 'Cambia la tasa de referencia y mira qué le ocurre a tres personas distintas.',
    c: [['t', 'Tasa de referencia nueva', 4.5, 0, 12, .25, '%'], ['s', 'Margen que suma el banco', 6, 1, 20, .5, '%'], ['d', 'Préstamo a tasa variable', 500000, 50000, 3000000, 50000, 'S/']],
    f: v => {
      const b = 4.5, dt = v.t - b, y = .07 + dt / 100, pb = 60 * anual(y, 3) + 1000 / (1 + y) ** 3, pb0 = 60 * anual(.07, 3) + 1000 / 1.07 ** 3, i0 = v.d * (b + v.s) / 100, i1 = v.d * (v.t + v.s) / 100, k = .10 + dt / 100, x = vpn(k, [-100000, 42000, 42000, 42000]);
      const fl = dt > 0 ? ['encarece', 'menos', 'frena', 'tiende a fortalecerse'] : ['abarata', 'más', 'estimula', 'tiende a debilitarse'];
      return vere(dt === 0 ? 'Mantienes la tasa en 4.50%, como el BCRP el 10 de diciembre de 2026.' : `${dt > 0 ? 'Pisas el freno' : 'Pisas el acelerador'}: ${dt > 0 ? '+' : '−'}${N(Math.abs(dt), 2)} puntos.`) +
        kp([[S(i1), `La empresa: interés anual (antes ${S(i0)})`, i1 > i0 ? 'no' : i1 < i0 ? 'si' : ''], [S(pb, 2), `El inversionista: precio de su bono (antes ${S(pb0, 2)})`, pb < pb0 ? 'no' : pb > pb0 ? 'si' : ''], [S(x), 'El gerente: VPN de su proyecto', x < 0 ? 'no' : 'si']]) +
        (dt === 0 ? '' : `<p><strong>Cadena de transmisión:</strong> el crédito en soles se ${fl[0]}, hay ${fl[1]} consumo e inversión, la demanda se ${fl[2] === 'frena' ? 'frena' : 'estimula'} y la inflación ${dt > 0 ? 'cede' : 'sube'} con meses de rezago. El sol ${fl[3]}, si lo demás no cambia.</p>`) +
        '<p>Supuesto del modelo: la tasa de mercado del bono (7%) y el costo de capital del proyecto (10%) se mueven igual que la referencia. En la realidad se mueven distinto.</p>';
    }
  }, {
    n: 'Tasa real', d: 'Descubre cuánto gana de verdad quien presta o ahorra.', c: [['i', 'Tasa nominal', 4.5, 0, 30, .1, '%'], ['p', 'Inflación', 6.27, -2, 30, .01, '%']],
    f: v => { const r = (1 + v.i / 100) / (1 + v.p / 100) - 1; return vere(r < 0 ? `Pierdes poder de compra: ${P(r)} real.` : `Ganas ${P(r)} de poder de compra.`, r < 0 ? 'no' : 'si') + barras([['Tasa nominal', v.i / 100, 'var(--ink)'], ['Inflación', v.p / 100, 'var(--l3)'], ['Tasa real', r]], x => P(x)) + '<p>Con la inflación pasada de 6.27% la tasa real es negativa. Con la inflación esperada de 2.5% sería positiva. Prueba ambos valores.</p>'; }
  }],
  ej: { t: 'Un bono cuando suben las tasas', e: 'Tienes un bono de S/ 1,000 a 3 años con cupón anual de 6%. El mercado ahora exige 7%.', p: [
    ['¿Cuánto valen hoy los tres cupones?', 60 * anual(.07, 3), 'S/', '60 ÷ 1.07 + 60 ÷ 1.07² + 60 ÷ 1.07³ = S/ 157.46'], ['¿Y los S/ 1,000 del principal?', 1000 / 1.07 ** 3, 'S/', '1,000 ÷ 1.225043 = S/ 816.30'], ['¿Cuál es el precio del bono?', 60 * anual(.07, 3) + 1000 / 1.07 ** 3, 'S/', '157.46 + 816.30 = S/ 973.76. Vale menos de 1,000 porque paga menos de lo que exige el mercado.']] },
  err: [['Creer que el BCRP fija la tasa de tu préstamo', 'Fija una referencia. El banco añade riesgo, plazo y costos.'], ['Confundir política monetaria con fiscal', 'La monetaria es del BCRP: tasas y liquidez. La fiscal es del MEF: gasto e impuestos.'], ['Esperar que la inflación baje de inmediato', 'La tasa actúa con rezagos y no hace crecer cosechas perdidas por El Niño.'], ['Olvidar que tasas y bonos van en sentido contrario', 'Los flujos del bono son fijos. A mayor tasa, valen menos hoy.']],
  q: [['Sube la tasa de mercado. ¿Qué pasa con el precio de un bono ya emitido a tasa fija?', ['Baja', 'Sube', 'No cambia hasta el vencimiento', 'Sube solo si el emisor es el Estado'], 'Sus flujos fijos se descuentan a una tasa mayor.'],
  ['Tasa nominal de 8% e inflación de 3%. ¿Cuál es la tasa real?', ['4.85%', '5.00%', '11.00%', '2.67%'], '1.08 ÷ 1.03 − 1 = 4.85%. Restar 8 − 3 es solo una aproximación.'],
  ['¿Por qué un alza de la tasa corrige poco una inflación causada por El Niño?', ['Porque el problema es de oferta, no de exceso de demanda', 'Porque el BCRP no puede subir la tasa durante un desastre', 'Porque los alimentos no entran en la inflación', 'Porque la tasa solo afecta a los créditos en dólares'], 'Aun así, el alza ayuda a que las expectativas no se desborden.'],
  ['El BCRP quiere retirar soles de la economía. ¿Qué hace?', ['Vende certificados de depósito a los bancos', 'Compra bonos con repos', 'Reduce el encaje', 'Baja la tasa de referencia'], 'Los bancos entregan soles a cambio del certificado.'],
  ['Una empresa vende en soles y debe en dólares. El dólar sube mucho. ¿Qué ocurre?', ['Su deuda en soles crece y su balance se debilita', 'Su deuda en soles baja y gana patrimonio', 'Nada, porque la deuda sigue siendo la misma en dólares', 'Sus ventas en soles suben en la misma proporción'], 'Es el descalce cambiario, un detonante clásico de crisis en economías dolarizadas.']]
});
