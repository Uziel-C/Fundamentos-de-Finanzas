// Generador de ejercicios, glosario, fuentes y caso final.
const az = (a, b, s = 1) => a + s * Math.floor(Math.random() * (Math.floor((b - a) / s) + 1));

// Cada generador devuelve [enunciado, respuesta, unidad, solución]
const GEN = {
  'VPN': ['1-1', () => { const i = az(40, 200, 10) * 1e3, f = Math.round(i * az(35, 60) / 100 / 1e3) * 1e3, n = az(2, 4), k = az(8, 20) / 100, x = f * anual(k, n) - i; return [`Un proyecto cuesta ${S(i)} y genera ${S(f)} al final de cada año durante ${n} años. El costo de capital es ${P(k, 0)}. ¿Cuál es su VPN?`, x, 'S/', `Factor de anualidad = (1 − ${N(1 + k, 2)}⁻${'⁰¹²³⁴'[n]}) ÷ ${N(k, 2)} = ${N(anual(k, n), 6)}. Valor presente = ${S(f * anual(k, n), 2)}. VPN = ${S(x, 2)}: ${x >= 0 ? 'se acepta' : 'se rechaza'}.`]; }],
  'Encaje': ['1-2', () => { const d = az(5, 90) * 1e5, e = az(4, 12, 1) / 100; return [`Un banco capta ${S(d)} y el encaje es ${P(e, 0)}. ¿Cuánto puede prestar como máximo?`, d * (1 - e), 'S/', `${N(d)} × (1 − ${N(e, 2)}) = ${S(d * (1 - e))}.`]; }],
  'Tasa real': ['1-3', () => { const i = az(40, 180, 5) / 1e3, p = az(10, 90, 5) / 1e3, r = (1 + i) / (1 + p) - 1; return [`La tasa nominal es ${P(i, 1)} y la inflación, ${P(p, 1)}. ¿Cuál es la tasa real, en porcentaje?`, r * 100, '%', `${N(1 + i, 3)} ÷ ${N(1 + p, 3)} − 1 = ${P(r)}.`]; }],
  'Precio de un bono': ['1-3', () => { const c = az(4, 9) / 100, y = c + az(-2, 3) / 100, n = az(2, 5), x = 1000 * c * anual(y, n) + 1000 / (1 + y) ** n; return [`Un bono de S/ 1,000 paga un cupón anual de ${P(c, 0)} y vence en ${n} años. El mercado exige ${P(y, 0)}. ¿Cuál es su precio?`, x, 'S/', `Cupones: ${S(1000 * c * anual(y, n), 2)}. Principal: ${S(1000 / (1 + y) ** n, 2)}. Precio: ${S(x, 2)}.`]; }],
  'Forward: resultado': ['5-2', () => { const q = az(1, 20) * 1e4, f = az(340, 370) / 100, s = f + az(-25, 25) / 100, c = az(0, 1); return [`Una empresa ${c ? 'compró' : 'vendió'} US$ ${N(q)} con un forward a ${S(f, 2)}. Al vencimiento el dólar está en ${S(s, 2)}. ¿Cuál es el resultado del forward? Usa signo menos si es pérdida.`, (s - f) * q * (c ? 1 : -1), 'S/', `${c ? `(${N(s, 2)} − ${N(f, 2)})` : `(${N(f, 2)} − ${N(s, 2)})`} × ${N(q)} = ${S((s - f) * q * (c ? 1 : -1))}.`]; }],
  'Futuro: ajuste diario': ['5-3', () => { const k = az(1, 5), a = az(380, 450) / 100, d = az(1, 9) * (az(0, 1) ? 1 : -1) / 100, x = d * 25000 * k; return [`Compraste ${k} ${k > 1 ? 'futuros' : 'futuro'} de cobre de 25,000 libras. Ayer cerró en US$ ${N(a, 2)} y hoy en US$ ${N(a + d, 2)}. ¿Cuál es el ajuste de hoy? Usa signo menos si es pérdida.`, x, 'US$', `(${N(a + d, 2)} − ${N(a, 2)}) × 25,000 × ${k} = ${usd(x)}.`]; }],
  'Opción: resultado': ['5-4', () => { const q = az(1, 10) * 1e4, k = az(340, 370) / 100, r = az(2, 8) / 100, s = k + az(-25, 25) / 100, c = az(0, 1), g = Math.max(c ? s - k : k - s, 0), x = (g - r) * q; return [`Compras una ${c ? 'call' : 'put'} sobre US$ ${N(q)}: precio de ejercicio ${S(k, 2)} y prima de ${S(r, 2)} por dólar. El dólar termina en ${S(s, 2)}. ¿Cuál es tu resultado neto? Usa signo menos si es pérdida.`, x, 'S/', g > 1e-9 ? `Ejerces: ganas ${N(g, 2)} por dólar. (${N(g, 2)} − ${N(r, 2)}) × ${N(q)} = ${S(x)}.` : `No ejerces. Pierdes la prima: ${N(r, 2)} × ${N(q)} = ${S(-x)}.`]; }],
  'Rendimiento y riesgo': ['6-1', () => { const p = az(2, 8) / 10, a = az(10, 40), b = az(-20, 5), m = p * a + (1 - p) * b, d = Math.sqrt(p * (a - m) ** 2 + (1 - p) * (b - m) ** 2), c = az(0, 1); return [`Una inversión puede rendir ${N(a)}% (probabilidad de ${P(p, 0)}) o ${N(b)}% (probabilidad de ${P(1 - p, 0)}). ¿Cuál es su ${c ? 'desviación estándar' : 'rendimiento esperado'}?`, c ? d : m, '%', `Esperado: ${N(p, 1)} × ${N(a)} + ${N(1 - p, 1)} × (${N(b)}) = ${N(m, 2)}%.${c ? ` Varianza: ${N(p, 1)} × (${N(a - m, 2)})² + ${N(1 - p, 1)} × (${N(b - m, 2)})² = ${N(d * d, 2)}. Raíz: ${N(d, 2)}%.` : ''}`]; }],
  'CAPM: exige según la beta': ['6-1', () => { const f = az(6, 16) / 2, b = az(4, 20) / 10, m = az(8, 14) / 2; return [`La tasa libre de riesgo es ${N(f, 1)}%, la prima de mercado ${N(m, 1)}% y la beta de una acción ${N(b, 1)}. ¿Qué rendimiento exige el CAPM?`, f + b * m, '%', `${N(f, 1)}% + ${N(b, 1)} × ${N(m, 1)}% = ${N(f + b * m, 2)}%.`]; }],
  'Bono: precio con todos sus cupones': ['6-2', () => { const c = az(8, 20) / 200, y = az(8, 24) / 200, n = az(2, 5), p = bono(1000, c, y, n); return [`Un bono de S/ 1,000 paga cupón anual de ${P(c, 1)} y vence en ${n} años. El mercado exige ${P(y, 1)}. ¿Cuánto vale hoy?`, p, 'S/', `Cupones: ${N(1000 * c, 2)} × ${N(anual(y, n), 4)} = ${N(1000 * c * anual(y, n), 2)}. Nominal: 1,000 ÷ ${N(1 + y, 3)}^${n} = ${N(1000 / (1 + y) ** n, 2)}. Total: ${S(p, 2)}.`]; }],
  'Precio de una acción': ['6-2', () => { const d = az(10, 60) / 10, g = az(1, 6), k = g + az(4, 10), x = d * (1 + g / 100) / ((k - g) / 100); return [`Una empresa acaba de pagar ${S(d, 2)} de dividendo por acción, que crecerá ${g}% al año. Exiges ${k}%. ¿Cuánto vale la acción?`, x, 'S/', `Próximo dividendo: ${N(d, 2)} × ${N(1 + g / 100, 2)} = ${N(d * (1 + g / 100), 4)}. Dividido entre ${N((k - g) / 100, 2)} = ${S(x, 2)}.`]; }],
  'Periodo de recuperación': ['6-3', () => { const f = [az(8, 20), az(8, 24), az(10, 30)].map(x => x * 1e3), i = f[0] + f[1] + Math.round(f[2] * az(1, 9) / 10 / 1e3) * 1e3, x = pri([-i, ...f]); return [`Inviertes ${S(i)} y recibes ${S(f[0])}, ${S(f[1])} y ${S(f[2])} en los años 1, 2 y 3. ¿En cuántos años recuperas la inversión?`, x, 'años', `En 2 años recuperas ${N(f[0] + f[1])}. Faltan ${N(i - f[0] - f[1])}. 2 + ${N(i - f[0] - f[1])} ÷ ${N(f[2])} = ${N(x, 2)} años.`]; }],
  'Presupuesto de efectivo': ['6-4', () => { const c = az(2, 7) / 10, a = az(20, 60) * 1e3, b = az(20, 60) * 1e3, s = az(3, 15) * 1e3, p = az(20, 60) * 1e3, x = s + b * c + a * (1 - c) - p; return [`Empiezas marzo con ${S(s)}. Vendiste ${S(a)} en febrero y ${S(b)} en marzo. Cobras ${P(c, 0)} al contado y el resto al mes siguiente. Pagas ${S(p)} en marzo. ¿Con cuánto terminas? Usa signo menos si falta.`, x, 'S/', `Cobros: ${N(b * c)} + ${N(a * (1 - c))} = ${N(b * c + a * (1 - c))}. Saldo: ${N(s)} + ${N(b * c + a * (1 - c))} − ${N(p)} = ${S(x)}.`]; }],
  'Factoring': ['6-4', () => { const f = az(10, 90) * 1e3, a = az(16, 19) * 5 / 100, i = az(10, 30) / 1000, d = az(1, 4) * 30, c = az(2, 8) * 50, A = f * a, n = A * i * d / 30; return [`Una factura de ${S(f)} se cobra en ${d} días. Te adelantan ${P(a, 0)}, con tasa de ${P(i, 1)} mensual y comisión de ${S(c)}. ¿Cuánto recibes hoy?`, A - n - c, 'S/', `Adelanto: ${N(A)}. Descuento: ${N(A)} × ${P(i, 1)} × ${d / 30} = ${N(n, 2)}. Recibes ${N(A)} − ${N(n, 2)} − ${N(c)} = ${S(A - n - c, 2)}.`]; }],
  'Swap: costo final': ['5-5', () => { const m = az(2, 50) * 1e5, g = az(2, 8) / 200, x = az(8, 16) / 200, b = az(4, 20) / 200; return [`Una deuda de ${S(m)} cobra una tasa variable más ${P(g, 1)}. Con un swap pagas ${P(x, 1)} fija y recibes la variable, que este año es ${P(b, 1)}. ¿Cuál es tu costo final en soles?`, m * (x + g), 'S/', `Préstamo: ${S(m * (b + g))}. Swap: ${b >= x ? 'recibes' : 'pagas'} ${S(m * Math.abs(b - x))}. Final: ${S(m)} × (${P(x, 1)} + ${P(g, 1)}) = ${S(m * (x + g))}.`]; }],
  'Flujo de operación': ['2-2', () => { const u = az(80, 500, 10) * 1e3, d = az(20, 120, 5) * 1e3, a = az(-50, 300, 10) * 1e3, b = az(-40, 250, 10) * 1e3, c = az(-60, 150, 10) * 1e3, x = u + d - a - b + c, m = (z, n) => `${n} ${z >= 0 ? 'suben' : 'bajan'} ${S(Math.abs(z))}`; return [`Utilidad neta ${S(u)} y depreciación ${S(d)}. ${m(a, 'Las cuentas por cobrar')}, ${m(b, 'los inventarios')} y ${m(c, 'los proveedores')}. ¿Cuál es el flujo de operación?`, x, 'S/', `${N(u)} + ${N(d)} ${a >= 0 ? '−' : '+'} ${N(Math.abs(a))} ${b >= 0 ? '−' : '+'} ${N(Math.abs(b))} ${c >= 0 ? '+' : '−'} ${N(Math.abs(c))} = ${S(x)}.`]; }],
  'Prueba ácida': ['2-3', () => { const p = az(2, 15) * 1e5, i = az(1, 9) * 1e5, a = i + az(1, 14) * 1e5; return [`Activo corriente ${S(a)}, inventarios ${S(i)} y pasivo corriente ${S(p)}. ¿Cuál es la prueba ácida?`, (a - i) / p, '', `(${N(a)} − ${N(i)}) ÷ ${N(p)} = ${N((a - i) / p, 2)}.`]; }],
  'Ciclo de efectivo': ['2-3', () => { const v = az(20, 90) * 1e5, c = v * az(55, 80, 5) / 100, q = Math.round(v * az(20, 100) / 360 / 1e3) * 1e3, i = Math.round(c * az(30, 120) / 360 / 1e3) * 1e3, p = Math.round(c * az(20, 70) / 360 / 1e3) * 1e3, x = (i / c + q / v - p / c) * 360; return [`Ventas ${S(v)}, costo de ventas ${S(c)}, cuentas por cobrar ${S(q)}, inventarios ${S(i)} y proveedores ${S(p)}. Mide el pago sobre el costo y usa 360 días. ¿Cuál es el ciclo de efectivo?`, x, 'días', `Inventario ${N(i / c * 360, 1)} + cobro ${N(q / v * 360, 1)} − pago ${N(p / c * 360, 1)} = ${N(x, 1)} días.`]; }],
  'ROE con DuPont': ['2-3', () => { const m = az(2, 15) / 100, r = az(6, 25) / 10, a = az(12, 30) / 10; return [`Margen neto ${P(m, 0)}, rotación del activo ${N(r, 1)} y apalancamiento ${N(a, 1)}. ¿Cuál es el ROE, en porcentaje?`, m * r * a * 100, '%', `${P(m, 0)} × ${N(r, 1)} × ${N(a, 1)} = ${P(m * r * a)}.`]; }],
  'Interés compuesto': ['2-4', () => { const p = az(2, 80) * 1e3, i = az(4, 25) / 100, n = az(2, 8); return [`Depositas ${S(p)} a una TEA de ${P(i, 0)} por ${n} años. ¿Cuánto tendrás?`, p * (1 + i) ** n, 'S/', `${N(p)} × ${N(1 + i, 2)}<sup>${n}</sup> = ${S(p * (1 + i) ** n, 2)}.`]; }],
  'Valor presente': ['2-4', () => { const f = az(5, 150) * 1e3, i = az(5, 20) / 100, n = az(2, 8); return [`Recibirás ${S(f)} dentro de ${n} años. Con una tasa de ${P(i, 0)}, ¿cuánto vale hoy?`, f / (1 + i) ** n, 'S/', `${N(f)} ÷ ${N(1 + i, 2)}<sup>${n}</sup> = ${S(f / (1 + i) ** n, 2)}.`]; }],
  'Nominal a efectiva': ['2-4', () => { const t = az(6, 48, 2) / 100, m = [2, 4, 6, 12][az(0, 3)], e = (1 + t / m) ** m - 1; return [`Una tasa nominal anual de ${P(t, 0)} capitaliza ${m} veces al año. ¿Cuál es la TEA, en porcentaje?`, e * 100, '%', `(1 + ${N(t, 2)} ÷ ${m})<sup>${m}</sup> − 1 = ${P(e)}.`]; }],
  'Cuota de un préstamo': ['2-4', () => { const p = az(3, 90) * 1e3, t = az(12, 70, 2) / 100, n = [6, 12, 18, 24][az(0, 3)], i = tem(t); return [`Pides ${S(p)} a una TEA de ${P(t, 0)} en ${n} cuotas mensuales iguales. ¿Cuánto pagas al mes?`, p / anual(i, n), 'S/', `TEM = ${P(i, 4)}. Cuota = ${N(p)} × TEM ÷ (1 − (1 + TEM)<sup>−${n}</sup>) = ${S(p / anual(i, n), 2)}.`]; }],
  'Diferencia de cambio': ['3-1', () => { const m = az(5, 90) * 1e3, a = az(3300, 3600, 5) / 1e3, b = a + az(-90, 90, 5) / 1e3, x = m * (a - b); return [`Debes US$ ${N(m)}, registrados a S/ ${N(a, 3)}. Al cierre el dólar está en S/ ${N(b, 3)}. ¿Cuál es el resultado? Usa signo menos si es pérdida.`, x, 'S/', `${N(m)} × (${N(a, 3)} − ${N(b, 3)}) = ${S(x)}: ${x === 0 ? 'sin efecto' : x > 0 ? 'ganancia' : 'pérdida'}.`]; }],
  'Arrendamiento': ['3-2', () => { const p = az(12, 120, 6) * 1e3, i = az(6, 15) / 100, n = az(2, 6); return [`Alquilas un local por ${n} años y pagas ${S(p)} al final de cada año. La tasa incremental es ${P(i, 0)}. ¿Con cuánto nace el pasivo?`, p * anual(i, n), 'S/', `${N(p)} × ${N(anual(i, n), 6)} = ${S(p * anual(i, n), 2)}.`]; }],
  'Deterioro': ['3-2', () => { const l = az(20, 90) * 1e4, v = Math.round(l * az(60, 105) / 1e6) * 1e4, u = Math.round(l * az(60, 110) / 1e6) * 1e4, r = Math.max(v, u), x = Math.max(0, l - r); return [`Un activo figura en libros en ${S(l)}. Venderlo dejaría ${S(v)} netos y su valor en uso es ${S(u)}. ¿Cuál es la pérdida por deterioro? Escribe 0 si no hay.`, x, 'S/', `Recuperable: el mayor, ${S(r)}. ${N(l)} − ${N(r)} ${l > r ? '= ' + S(x) : 'no es positivo: no hay deterioro'}.`]; }],
  'WACC': ['3-3', () => { const e = az(40, 80, 5) / 100, ke = az(10, 18) / 100, kd = az(6, 14) / 100, x = e * ke + (1 - e) * kd * .705; return [`Una empresa se financia con ${P(e, 0)} de capital propio, que cuesta ${P(ke, 0)}, y el resto con deuda al ${P(kd, 0)}. El impuesto es 29.5%. ¿Cuál es el WACC, en porcentaje?`, x * 100, '%', `${N(e, 2)} × ${P(ke, 0)} + ${N(1 - e, 2)} × ${P(kd, 0)} × 0.705 = ${P(x)}.`]; }],
  'EVA': ['3-3', () => { const u = az(20, 150, 5) * 1e4, c = az(10, 80, 5) * 1e5, w = az(8, 15) / 100, x = u * .705 - w * c; return [`Utilidad operativa ${S(u)}, capital invertido ${S(c)}, WACC de ${P(w, 0)} e impuesto de 29.5%. ¿Cuál es el EVA?`, x, 'S/', `NOPAT = ${S(u * .705)}. Costo del capital = ${S(w * c)}. EVA = ${S(x)}.`]; }],
  'Morosidad': ['3-4', () => { const c = az(20, 200, 5), a = az(5, 150) / 10; return [`Una caja tiene S/ ${N(c)} millones en créditos y S/ ${N(a, 1)} millones atrasados. ¿Cuál es su morosidad, en porcentaje?`, a / c * 100, '%', `${N(a, 1)} ÷ ${N(c)} = ${P(a / c)}.`]; }],
  'Financiamiento requerido': ['4-3', () => { const a = az(200, 700, 5) * 1e4, p = Math.round(a * az(25, 50) / 1e6) * 1e4, q = Math.round(a * az(40, 60) / 1e6) * 1e4, x = a - p - q; return [`Proyectas un activo de ${S(a)}, pasivos actuales de ${S(p)} y patrimonio de ${S(q)}. ¿Cuánto financiamiento externo necesitas? Usa signo menos si sobra.`, x, 'S/', `${N(a)} − ${N(p)} − ${N(q)} = ${S(x)}: ${x > 0 ? 'falta dinero' : x < 0 ? 'sobra dinero' : 'cuadra exacto'}.`]; }],
  'Días de cobro': ['4-3', () => { const v = az(18, 108, 9) * 1e5, d = az(3, 25); return [`Una empresa vende ${S(v)} al año (360 días) y logra cobrar ${d} días antes. ¿Cuánto efectivo libera?`, v / 360 * d, 'S/', `${N(v)} ÷ 360 = ${S(v / 360)} por día. Por ${d} días: ${S(v / 360 * d)}.`]; }]
};

const GLOS = `A la par|Bono cuyo precio es igual a su valor nominal.|6-2
Acción|Parte de la propiedad de una empresa. Da derecho a dividendos si se reparten.|5-1
Activo por derecho de uso|Derecho a usar un bien alquilado, reconocido como activo por la NIIF 16.|3-2
Análisis horizontal|Compara cada partida con la del año anterior.|2-2
Análisis vertical|Expresa cada partida como porcentaje de una base.|2-2
Anualidad|Serie de pagos iguales durante un número fijo de periodos.|6-2
Apalancamiento en derivados|Controlar un valor grande con poco dinero. Multiplica ganancias y pérdidas.|5-3
Apalancamiento|Uso de deuda para aumentar el rendimiento de los dueños. También aumenta el riesgo.|2-3
Beta|Sensibilidad del rendimiento de una acción frente al mercado.|3-3
Bono|Título de deuda que paga intereses y devuelve el principal en una fecha.|1-3
Brecha de reprecio|Diferencia entre activos y pasivos que cambian de tasa en un plazo.|3-4
Buscar objetivo|Función de Excel que halla el valor de una entrada para lograr un resultado.|4-3
Call|Opción que da el derecho a comprar a un precio fijado.|5-4
Cámara de compensación|Entidad que se interpone entre comprador y vendedor en una bolsa y reduce el riesgo de incumplimiento.|5-3
Capital de trabajo|Activo corriente menos pasivo corriente.|2-2
CAPM|Modelo que estima el rendimiento exigido por el accionista según el riesgo.|3-3
Ciclo de conversión del efectivo|Días entre pagar la mercadería y cobrarla.|2-3
Clasificación del deudor|Categoría de la SBS según atraso y riesgo, desde Normal hasta Pérdida.|3-4
Cobertura|Uso de un instrumento para reducir un riesgo que ya se tiene.|5-2
Coeficiente de variación|Riesgo dividido entre rendimiento esperado. Permite comparar inversiones distintas.|6-1
Confabulación|Contenido falso que un modelo de IA presenta con seguridad.|4-4
Correlación|Mide si dos inversiones se mueven juntas. Va de −1 a +1.|6-1
Costo amortizado|Valor de un préstamo o bono calculado con su tasa efectiva.|3-1
Costo de oportunidad|Rendimiento al que se renuncia al elegir una alternativa.|3-3
Costo hundido|Dinero ya gastado que no se recupera. No debe influir en la decisión.|6-3
Crecimiento sostenible|Ritmo de ventas que la empresa soporta sin cambiar sus políticas financieras.|2-2
Cupón|Interés que paga un bono sobre su valor nominal.|6-2
Derivado|Contrato cuyo valor depende del precio de otro activo.|5-1
Desviación estándar|Cuánto suele alejarse un resultado de lo esperado. Es la medida más usada del riesgo.|6-1
Deterioro|Pérdida que se reconoce cuando un activo vale menos que en libros.|3-2
Devengo|Reconocer ingresos y gastos cuando ocurren, no cuando se cobran o pagan.|2-1
Diversificación|Repartir el dinero en inversiones que no se mueven igual para reducir el riesgo.|6-1
DuPont|Descomposición del ROE en margen, rotación y apalancamiento.|2-3
Encaje|Parte de los depósitos que el banco debe guardar como reserva.|1-2
Escudo fiscal|Ahorro de impuestos que generan los intereses.|3-3
Especulación|Tomar un riesgo que no se tenía, apostando a un movimiento de precio.|5-2
Estado proforma|Estado financiero proyectado con supuestos.|4-3
ETF|Fondo cuyas cuotas se negocian en bolsa, muchas veces siguiendo un índice.|5-1
EVA|Utilidad que queda después de pagar el costo de todo el capital.|3-3
Expectativas de inflación|Inflación que el público espera. Influye en precios y salarios.|1-3
Factoring|Vender una factura por cobrar para recibir el dinero antes, con un descuento.|6-4
Factura negociable|Título que nace de una factura y puede transferirse. En el Perú se registra en CAVALI.|6-4
Financiamiento externo requerido|Dinero que falta para sostener el plan proyectado.|4-3
Flujo de caja libre|Efectivo que queda tras invertir en activo fijo y capital de trabajo.|3-3
Flujo incremental|Dinero que cambia solo porque se hace el proyecto.|6-3
Fondo mutuo|Dinero de muchas personas que un gestor invierte en varios instrumentos.|5-1
Forward|Acuerdo privado para comprar o vender en el futuro a un precio fijado hoy.|5-2
Futuro|Contrato estandarizado a futuro que se negocia en bolsa y se liquida cada día.|5-3
Hecho de importancia|Información relevante que un emisor debe comunicar al mercado mediante la SMV.|4-2
Información asimétrica|Una parte sabe más que la otra en una transacción.|1-2
Intermediación financiera|Captar ahorros y prestarlos asumiendo el riesgo.|1-2
Letra|Título que obliga a pagar un monto en una fecha. Puede descontarse en un banco.|2-4
Liquidez|Facilidad para pagar lo que vence pronto.|2-3
Llamada de margen|Aviso para reponer la garantía cuando baja del mínimo.|5-3
Mercado primario|Donde el emisor vende un valor por primera vez.|1-2
Mercado secundario|Donde los inversionistas negocian valores ya emitidos.|1-2
Metas explícitas de inflación|Esquema del BCRP: 2% con un punto de tolerancia.|1-3
Microfinanzas|Servicios financieros para pequeños negocios y hogares con poco acceso a la banca.|3-4
Modelo de Gordon|Valora una acción suponiendo que su dividendo crece siempre al mismo ritmo.|6-2
Modelo de negocio|Para qué se mantiene un activo financiero: cobrar, vender o ambas.|3-2
Morosidad|Porción de los créditos que está atrasada.|3-4
NDF|Forward sin entrega: al vencimiento solo se paga la diferencia de precios.|5-2
Nocional|Monto sobre el que se calculan los pagos de un derivado.|5-5
NOPAT|Utilidad operativa después de impuestos, sin considerar la deuda.|3-3
Opción|Contrato que da un derecho, sin obligación, a cambio de una prima.|5-4
ORI|Otro resultado integral: cambios de valor que van al patrimonio sin pasar por la utilidad.|3-2
OTC|Mercado donde las partes negocian directamente, fuera de una bolsa.|5-2
PACADI|Problema, alternativas, criterios, análisis, decisión e implementación.|4-1
Partida monetaria|Dinero, o derecho u obligación de recibir o pagar un monto fijo de dinero.|3-1
Pérdida crediticia esperada|Estimación de lo que no se cobrará, según probabilidad y exposición.|3-2
Perpetuidad|Pago igual cada año, para siempre. Vale el pago dividido entre la tasa.|6-2
PER|Precio de la acción dividido entre la utilidad por acción.|6-2
Precio de ejercicio|Precio al que el dueño de una opción puede comprar o vender.|5-4
Presupuesto de efectivo|Plan mes a mes de cobros, pagos y saldo de dinero.|6-4
Prima|Lo que se paga por comprar una opción. No se devuelve.|5-4
PRI|Periodo de recuperación: cuánto tardas en recuperar lo invertido.|6-3
Problema de agencia|Conflicto entre los intereses de gerentes y dueños.|1-1
Proyectos excluyentes|Proyectos de los que solo puedes elegir uno.|6-3
Put|Opción que da el derecho a vender a un precio fijado.|5-4
Recurso (factoring)|Si es con recurso, devuelves el adelanto cuando tu cliente no paga.|6-4
Rendimiento esperado|Promedio de los rendimientos posibles, según su probabilidad.|6-1
Repo|Venta de valores con compromiso de recompra. El BCRP lo usa para inyectar liquidez.|1-3
Riesgo específico|El que afecta a una sola empresa. Se reduce diversificando.|6-1
Riesgo moral|Tomar más riesgo después de recibir el dinero.|1-2
Riesgo país|Rendimiento adicional que se exige por invertir en un país.|3-3
Riesgo sistemático|El que afecta a casi todo el mercado. No se elimina diversificando.|6-1
ROE|Utilidad neta entre patrimonio.|2-3
Selección adversa|Los más riesgosos son quienes más buscan crédito.|1-2
Sensibilidad|Efecto de cambiar una sola variable.|4-3
Sesgo de automatización|Confiar de más en lo que dice una herramienta.|4-4
Subyacente|Activo de cuyo precio depende un derivado.|5-2
Swap|Intercambio de pagos entre dos partes durante varios periodos.|5-5
Tasa de descuento|Tasa que lleva flujos futuros a valor de hoy.|2-4
Tasa de referencia|Tasa con la que el BCRP orienta el mercado interbancario.|1-3
Tasa incremental|Lo que pagaría el arrendatario por un préstamo similar.|3-2
TCEA|Costo total anual de un crédito, con comisiones y seguros.|2-4
TEA|Tasa efectiva anual, con la capitalización incluida.|2-4
TIR|Tasa que hace cero el VPN.|2-4
Valor en uso|Valor presente de los flujos que dará un activo si se sigue usando.|3-2
Valor razonable|Precio que se recibiría por vender hoy un activo en condiciones normales.|3-2
VPN o VAN|Valor de hoy de los flujos menos la inversión.|1-1
WACC|Costo promedio ponderado de la deuda y el capital propio.|3-3`.split('\n').map(x => x.split('|'));

const FUENTES = [
  ['Datos y normas oficiales', [
    ['BCRP: notas del Programa Monetario', 'https://www.bcrp.gob.pe/politica-monetaria/notas-informativas-del-programa-monetario.html', 'Tasa de referencia de 4.50%, 10 de diciembre de 2026'],
    ['BCRP: serie de la tasa de referencia', 'https://estadisticas.bcrp.gob.pe/estadisticas/series/mensuales/resultados/PD04722MM/html', 'Historia mensual'],
    ['BCRP: tope de tasas de interés', 'https://www.bcrp.gob.pe/docs/Transparencia/Notas-Informativas/2026/nota-informativa-2026-04-07.pdf', 'Mayo a octubre de 2026'],
    ['BCRP: tasas activas por tipo de crédito', 'https://www.bcrp.gob.pe/docs/Transparencia/Notas-Informativas/2026/nota-informativa-2026-03-16.pdf', 'Marzo de 2026'],
    ['BCRP: encaje, Circular 0008-2025-BCRP', 'https://busquedas.elperuano.pe/dispositivo/NL/2395902-1', 'Régimen general en soles'],
    ['SBS: estabilidad del sistema financiero', 'https://www.sbs.gob.pe/Noticia/DetalleNoticia?IdNoticia=4040', 'Datos a setiembre de 2026'],
    ['SBS: informe de estabilidad, primer semestre de 2026', 'https://www.sbs.gob.pe/Portals/0/IESF-2026-1.pdf', 'Activos del sistema a marzo de 2026'],
    ['SBS: evolución del sistema financiero', 'https://intranet2.sbs.gob.pe/estadistica/financiera/2025/Diciembre/SF-2103-di2025.PDF', 'Diciembre de 2025'],
    ['SBS: cobertura del Fondo de Seguro de Depósitos', 'https://busquedas.elperuano.pe/dispositivo/NL/2580851-1', 'Diciembre de 2026 a febrero de 2027'],
    ['SBS: reglamento de clasificación del deudor, Res. 11356-2008', 'https://intranet2.sbs.gob.pe/dv_int_cn/1097/v12.0/Adjuntos/11356-2008.r.pdf', 'Categorías y provisiones'],
    ['BCRP: mercado de derivados cambiarios en países andinos', 'https://www.bcrp.gob.pe/docs/Publicaciones/Reporte-Estabilidad-Financiera/2025/noviembre/ref-noviembre-2025-recuadro-8.pdf', 'Noviembre de 2025'],
    ['BCRP: qué es y cómo funciona el swap cambiario', 'https://www.bcrp.gob.pe/docs/Publicaciones/Revista-Moneda/moneda-170/moneda-170-02.pdf', 'Revista Moneda 170'],
    ['SBS: tipos de instrumentos derivados', 'https://www.sbs.gob.pe/sistema-privado-de-pensiones/valorizacion-de-instrumentos/indice/conceptos-fundamentales/instrumentos-derivados/tipos-de-instrumentos-derivados', 'Definiciones para el sistema de pensiones'],
    ['SBS: reglamento de derivados, Res. 2665-2025', 'https://busquedas.elperuano.pe/dispositivo/NL/2423627-1', 'El Peruano'],
    ['Congreso: Ley 26702', 'https://www2.congreso.gob.pe/sicr/cendocbib/con4_uibd.nsf/7B3154074498CD5E05257F030072F042/$FILE/26702.pdf', 'Ley General del Sistema Financiero'],
    ['CNC: Set Completo NIIF 2026', 'https://busquedas.elperuano.pe/dispositivo/NL/2552903-1', 'Resolución 003-2026-EF/30'],
    ['IFRS Foundation: resumen de la NIIF 18', 'https://www.ifrs.org/content/dam/ifrs/project/primary-financial-statements/ifrs-standard/projectsummary-ifrs18-april2024.pdf', 'Vigente desde 2027'],
    ['SUNAT: tasa del impuesto a la renta', 'https://orientacion.sunat.gob.pe/03-tasa-del-impuesto', '29.5% en el régimen general'],
    ['SMV: portal del mercado de valores', 'https://www.smv.gob.pe/simv/', 'Estados, memorias y hechos de importancia'],
    ['Reglamento de la Ley de IA, D.S. 115-2025-PCM', 'https://busquedas.elperuano.pe/dispositivo/NL/2436426-1', 'El Peruano'],
    ['Reglamento de datos personales, D.S. 016-2024-JUS', 'https://www.smv.gob.pe/Uploads/DS016_2024_JUS.pdf', 'Texto completo']]],
  ['Metodología e instituciones', [
    ['Harvard Business Publishing: marco PACADI', 'https://hbsp.harvard.edu/inspiring-minds/a-framework-for-using-cases-to-help-students-become-better-decision-makers', 'Método del caso'],
    ['Produce: facturas negociables, enero a octubre de 2026', 'https://elperuano.pe/noticia/309993-facturas-negociables-movilizaron-s-48431-millones-entre-enero-y-octubre-de-2026', 'El Peruano'],
    ['BCP: CAVALI y la factura negociable', 'https://www.viabcp.com/blog-bcp/que-es-cavali', 'Diciembre de 2026'],
    ['CME Group: contrato de futuros de cobre', 'https://www.cmegroup.com/education/lessons/copper-product-overview.html', 'Tamaño y cotización'],
    ['Damodaran, NYU Stern: betas globales', 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/BetasGlobal.html', 'Enero de 2026'],
    ['FSB: inteligencia artificial y estabilidad financiera', 'https://www.fsb.org/2024/11/the-financial-stability-implications-of-artificial-intelligence/', 'Noviembre de 2024'],
    ['Microsoft: análisis de hipótesis en Excel', 'https://support.microsoft.com/en-us/office/introduction-to-what-if-analysis-22bffa5f-e891-4acc-bf7a-e4645c446fb4', 'Escenarios, tablas y Buscar objetivo']]]
];
const LIBROS = ['Gitman, L. y Zutter, C. (2016). Principios de administración financiera, 14.ª ed. Pearson.', 'Ross, S., Westerfield, R. y Jaffe, J. (2022). Fundamentos de finanzas corporativas, 12.ª ed. McGraw-Hill.', 'Brealey, R., Myers, S. y Marcus, A. (2023). Fundamentos de finanzas corporativas, 11.ª ed. McGraw-Hill.', 'Berk, J. y DeMarzo, P. (2020). Fundamentos de finanzas corporativas, 5.ª ed. Pearson.', 'Mishkin, F. (2008). Moneda, banca y mercados financieros, 8.ª ed. Pearson.', 'Wild, J., Subramanyam, K. y Halsey, R. (2007). Análisis de estados financieros, 9.ª ed. McGraw-Hill.', 'Higgins, R., Koski, J. y Schick, M. (2023). Analysis for financial management, 13.ª ed. McGraw-Hill.', 'Wong, D. (2019). Finanzas corporativas: un enfoque para Latinoamérica. Universidad del Pacífico.'];

// ---------- Caso final ----------
const ALT = {
  A: ['Crecer con el banco', 'Mantener los plazos actuales y cubrir lo que falte con una línea de crédito.', {}],
  B: ['Ordenar el capital de trabajo', 'Cobrar a 61 días con descuento por pronto pago, bajar inventario a 86 días y repartir S/ 100,000 de dividendos.', { dc: 61.2, di: 86.4, div: 100000, gvx: .005, gax: 10000 }],
  C: ['Pedir capital a los socios', 'Los socios aportan S/ 500,000. Los plazos de cobro e inventario no cambian.', { ap: 500000 }]
};
// Si el año es pesimista, los clientes se atrasan lo mismo (90 − 76.2 días) en cualquier alternativa.
function correr(a, e) {
  const p = { ...ESC[e][1] }, x = ALT[a][2], atraso = p.dc - DC25;
  if (x.dc) p.dc = x.dc + atraso; if (x.di) p.di = x.di; if (x.div != null) p.div = x.div; if (x.ap) p.ap = x.ap;
  p.gv += x.gvx || 0; p.ga += x.gax || 0; return proforma(p);
}
