TEO['3-1'] = `<h3>1. ¿Qué tienen que ver las finanzas con las NIIF?</h3>
<p>Las NIIF son las reglas para preparar estados financieros. Varias de ellas exigen registrar cosas por su <strong>valor presente</strong>, la herramienta que aprendiste en la Unidad 2. Antes la usabas para decidir; ahora la usarás para <strong>medir y registrar</strong>.</p>
<p>¿Por qué? Porque un préstamo de S/ 500,000 que se paga en tres años no equivale a S/ 500,000 de hoy. Si el balance quiere mostrar la realidad, debe considerar el tiempo y el costo verdadero.</p>

<h3>2. El precio escondido de un préstamo</h3>
${ana('Una tienda te vende un celular «sin intereses» en S/ 1,000, pero te cobra S/ 50 por abrir el crédito. ¿Es gratis? No. Recibiste un beneficio neto de S/ 950 y devolverás S/ 1,000. Los S/ 50 son interés con otro nombre.')}
<p>Con los préstamos de empresas pasa igual. El contrato dice 8%, pero el banco descuenta una comisión al inicio. Recibes menos y pagas intereses sobre el total. Tu costo verdadero es mayor.</p>
${def('Tasa de interés efectiva (TIE)', 'La tasa que iguala lo que recibes hoy, neto de comisiones, con todos los pagos que harás. Es el costo real del préstamo.')}${fo('tie')}
<p>No hay una fórmula directa para despejarla. Se busca probando tasas, y Excel lo hace con la función TIR.</p>

<h3>3. El costo amortizado, paso a paso</h3>
${def('Costo amortizado', 'El valor al que figura una deuda o un préstamo en el balance: lo que se recibió al inicio, más los intereses calculados con la TIE, menos lo que se fue pagando.')}${fo('ca')}
${ejm('préstamo con comisión', `<p>La empresa firma por S/ 500,000 a 3 años. Paga 8% cada año, S/ 40,000, y devuelve el total al final. El banco descuenta S/ 12,000 de comisión.</p>
<p><strong>Paso 1. ¿Cuánto recibe?</strong> 500,000 − 12,000 = S/ 488,000. Ese es el valor inicial de la deuda en el balance.</p>
<p><strong>Paso 2. ¿Cuál es la TIE?</strong> La tasa que iguala 488,000 con los pagos de 40,000, 40,000 y 540,000 es <strong>8.95%</strong>.</p>
<p><strong>Paso 3. Arma el cronograma.</strong> Cada año el interés es el saldo × 8.9472%, no los S/ 40,000 que se pagan.</p>
${tb(['Año', 'Saldo inicial', 'Interés efectivo', 'Pago', 'Saldo final'], [['1', '488,000', '43,663', '40,000', '491,663'], ['2', '491,663', '43,990', '40,000', '495,653'], ['3', '495,653', '44,347', '40,000', '500,000'], T('Total', '', '132,000', '120,000', '')])}
<p>El saldo <strong>sube</strong> hasta S/ 500,000, justo lo que se devuelve. Y el interés total, 132,000, son los 120,000 pagados más los 12,000 de comisión. Nada se perdió: la comisión se repartió en tres años.</p>
<p><strong>Paso 4. Asiento del primer año.</strong></p>${tb(['Cuenta', 'Debe', 'Haber'], [['673 Intereses por préstamos', '43,663', ''], ['104 Cuentas corrientes', '', '40,000'], ['451 Préstamos de instituciones financieras', '', '3,663']])}`)}
<p><strong>¿Por qué no mandar la comisión a gasto el primer día?</strong> Porque el préstamo beneficia a tres años. Cargar todo al primero lo haría ver peor de lo que fue, y a los otros dos, mejores.</p>

<h3>4. ¿Cómo se mide un instrumento financiero?</h3>
<p>Hay dos momentos. <strong>Al inicio</strong>, se registra a su valor razonable, ajustado por los costos de la transacción. <strong>Después</strong>, depende de su categoría:</p>
<ul><li><strong>Costo amortizado:</strong> como el préstamo que acabas de ver. Se usa cuando la idea es cobrar o pagar lo pactado hasta el final.</li><li><strong>Valor razonable:</strong> se actualiza según lo que valdría hoy en el mercado. El cambio va a la utilidad o al patrimonio, según el caso.</li></ul><p>En la próxima lección verás cómo se elige.</p>

<h3>5. Cuando la deuda está en dólares</h3>
<p>Los estados se presentan en soles, así que todo lo que está en otra moneda debe convertirse. La NIC 21 lo resuelve en dos pasos:</p>
<ol><li><strong>El día de la operación</strong> se convierte al tipo de cambio de esa fecha.</li><li><strong>Al cierre</strong> se actualiza solo lo que es dinero.</li></ol>
<div class="dos">${def('Partida monetaria: se actualiza', 'Dinero, o el derecho u obligación de recibir o pagar una cantidad fija de dinero. Efectivo, cuentas por cobrar, proveedores, préstamos.')}${def('Partida no monetaria: no se actualiza', 'Lo que no se convertirá en una cantidad fija de dinero. Mercadería, máquinas, anticipos por bienes. Queda al tipo de cambio del día de compra.')}</div>
<p>Un truco para distinguirlas: pregúntate «¿alguien me dará o yo daré una cantidad fija de dólares?». Si la respuesta es sí, es monetaria.</p>${fo('difc')}
${ejm('una importación', '<p>El 18 de diciembre de 2025 compras mercadería por US$ 20,000 a S/ 3.380. Registras mercadería y deuda por S/ 67,600.</p><ol><li><strong>Cierre, 31 de diciembre.</strong> El dólar está en S/ 3.368. La deuda ahora es 20,000 × 3.368 = S/ 67,360. Debes S/ 240 menos: <strong>ganancia por diferencia de cambio</strong>.</li><li><strong>La mercadería sigue en S/ 67,600.</strong> No es dinero.</li><li><strong>Pago, en enero, a S/ 3.355.</strong> Entregas S/ 67,100. Otra ganancia de S/ 260.</li></ol><p>Si el dólar hubiera subido, serían pérdidas.</p>')}
<p>¿Qué tipo de cambio se usa? En la práctica peruana, <strong>compra para los activos</strong> y <strong>venta para los pasivos</strong>. Piénsalo así: si tienes dólares, el banco te los compra; si debes, tendrás que comprarlos y el banco te los vende.</p>
${of('El 14 de diciembre de 2026 el dólar cerró en S/ 3.4770, con un alza acumulada de 3.36% en el año.', 'BCRP', 'https://www.bcrp.gob.pe/')}
${res(['La TIE incluye comisiones y es mayor que la tasa del contrato.', 'El interés del periodo es saldo inicial × TIE, no el pago.', 'El saldo termina en el monto que se devuelve.', 'Al cierre solo se actualizan las partidas monetarias.'])}`;
PRU['3-1'] = ['Verás el préstamo del ejemplo. Comprueba la TIE de 8.95% y el saldo final de 500,000.', 'Pon la comisión en cero. ¿A cuánto baja la TIE? Vuelve a ser la del contrato.', 'Sube la comisión a 40,000 y observa cuánto se encarece.', 'En «Tipo de cambio», sube el dólar de cierre y mira cómo la ganancia se vuelve pérdida.'];

TEO['3-2'] = `<h3>1. Cinco normas, una sola idea</h3>
<p>Los nombres asustan: NIIF 9, NIIF 16, NIC 32, NIIF 13, NIC 36. Pero todas responden una pregunta sencilla sobre dinero:</p>
${tb(['Norma', 'Pregunta en palabras simples'], [['NIIF 9', '¿Cómo registro lo que me deben y mis inversiones?'], ['NIIF 16', '¿Un alquiler largo es una deuda?'], ['NIC 32', '¿Esto que emití es deuda o es de los dueños?'], ['NIIF 13', '¿Cuánto vale esto hoy en el mercado?'], ['NIC 36', '¿Este activo todavía vale lo que dicen mis libros?']], 'stack')}
${def('Instrumento financiero', 'Contrato que crea un activo financiero para una parte y una deuda o una participación en el patrimonio para la otra. Ejemplos: una factura por cobrar, un préstamo, un bono, una acción.')}

<h3>2. NIIF 9: clasificar en dos preguntas</h3>
<p>Para saber cómo medir un activo financiero, responde en orden:</p>
<p><strong>Pregunta 1: ¿para qué lo tengo?</strong> Es el <em>modelo de negocio</em>. Puedes tenerlo para cobrarlo hasta el final, para cobrar y también vender, o para negociarlo.</p>
<p><strong>Pregunta 2: ¿solo me paga principal e intereses?</strong> Un préstamo común cumple. Una acción no: paga dividendos inciertos y su precio cambia. Un préstamo que paga según las ventas del deudor tampoco cumple.</p>
${tb(['¿Para qué lo tengo?', '¿Solo principal e intereses?', 'Se mide a', 'Los cambios de valor van a'], [['Cobrar hasta el final', 'Sí', 'Costo amortizado', 'No se registran'], ['Cobrar y vender', 'Sí', 'Valor razonable', 'Patrimonio (ORI)'], ['Negociar', 'Da igual', 'Valor razonable', 'Utilidad'], ['Cualquiera', 'No', 'Valor razonable', 'Utilidad']], 'stack')}
<p><strong>ORI</strong> significa «otro resultado integral»: ganancias o pérdidas que van al patrimonio sin pasar por la utilidad del año.</p>
<p>¿Y si vendo un bono que tenía para cobrar, por una emergencia de liquidez? Una venta aislada no cambia por sí sola el modelo. Importan la frecuencia, el monto y el motivo.</p>
<h4>El deterioro: anticiparse al que no pagará</h4>
<p>Antes se esperaba a que el cliente fallara. La NIIF 9 pide estimar <strong>desde hoy</strong> cuánto se perderá.</p>${fo('pce')}
${ana('Fías a 100 vecinos S/ 100 cada uno. Por experiencia sabes que 3 no pagarán, aunque no sabes cuáles. Lo prudente es no contar con los S/ 10,000 completos, sino con S/ 9,700. Esa diferencia de S/ 300 es la pérdida esperada.')}
<p>El riesgo avanza por etapas. En la <strong>etapa 1</strong> todo va normal y se estima la pérdida de los próximos 12 meses. En la <strong>2</strong>, el riesgo aumentó de forma importante y se estima la de toda la vida del crédito. En la <strong>3</strong>, el deudor ya tiene problemas evidentes.</p>
${ejm('facturas por antigüedad', '<p>Para clientes comerciales se admite un método práctico: mientras más atrasada la factura, mayor el porcentaje. Tasas ficticias:</p>' + tb(['Antigüedad', 'Saldo', 'Tasa', 'Pérdida esperada'], [['Al día', '700,000', '1%', '7,000'], ['1 a 30 días', '220,000', '3%', '6,600'], ['31 a 60 días', '100,000', '10%', '10,000'], ['Más de 60 días', '80,000', '25%', '20,000'], T('Total', '1,100,000', '', '43,600')]) + '<p>Si ya había una provisión de S/ 18,000, se registra solo la diferencia: 43,600 − 18,000 = <strong>S/ 25,600</strong>.</p>')}

<h3>3. NIIF 16: el alquiler que sí es una deuda</h3>
<p>Dos empresas usan locales iguales. Una lo compró con un préstamo a diez años; la otra firmó un alquiler por diez años. En la práctica, ambas tienen un local para usar y pagos obligatorios. Antes, solo la primera mostraba una deuda. La NIIF 16 corrigió eso.</p>
<p>El arrendatario registra dos cosas al inicio: un <strong>activo por derecho de uso</strong> y un <strong>pasivo por arrendamiento</strong>. Puede exceptuar contratos de hasta 12 meses y bienes de bajo valor.</p>${fo('arr')}
<p>La tasa ideal es la implícita en el contrato. Como casi nunca se conoce, se usa la <strong>tasa incremental</strong>: la que te cobraría un banco por un préstamo parecido.</p>
${ejm('un almacén por tres años', '<p>Pagos de S/ 60,000 al final de cada año, tasa de 9%.</p><ol><li>Pasivo: 60,000 × 2.5313 = <strong>S/ 151,878</strong>. No son 180,000, porque los pagos futuros valen menos hoy.</li><li>Depreciación anual: 151,878 ÷ 3 = S/ 50,626.</li><li>Interés del año 1: 151,878 × 9% = S/ 13,669.</li><li>Gasto del año 1: 50,626 + 13,669 = <strong>S/ 64,295</strong>, más que el alquiler pagado.</li></ol><p>En el año 3 ocurre lo contrario: el gasto baja a S/ 55,580, porque queda poca deuda. Sumados los tres años, el gasto es S/ 180,000, igual que los pagos.</p>')}

<h3>4. NIC 32: ¿deuda o patrimonio?</h3>
<p>Aquí manda el <strong>fondo, no el nombre</strong>. La pregunta clave: ¿la empresa puede evitar entregar dinero?</p>
<ul><li><strong>No puede evitarlo → pasivo.</strong> Una acción preferente que debe rescatarse en cinco años se llama «acción», pero es una deuda.</li><li><strong>Puede evitarlo → patrimonio.</strong> Una acción común: los dividendos se pagan solo si se aprueban.</li></ul>
<p>Algunos instrumentos tienen de las dos cosas. Un <strong>bono convertible</strong> paga intereses como deuda y además permite cambiarlo por acciones. Se separa: primero se calcula cuánto valdría solo como deuda y la diferencia es patrimonio.</p>
${ejm('bono convertible', '<p>Se emiten S/ 300,000 a 3 años con cupón de 4%. Una deuda igual sin conversión pagaría 7%.</p><ol><li>Valor como deuda pura al 7%: 12,000 × 2.6243 + 300,000 ÷ 1.07³ = <strong>S/ 276,381</strong></li><li>Lo demás es la opción de convertir: 300,000 − 276,381 = <strong>S/ 23,619</strong>, patrimonio.</li></ol><p>Tiene lógica: los inversionistas aceptaron un cupón bajo porque recibieron algo más, el derecho a ser accionistas.</p>')}

<h3>5. NIIF 13: ¿qué es el valor razonable?</h3>
${def('Valor razonable', 'Precio que se recibiría por vender un activo, o se pagaría por transferir un pasivo, en una transacción ordenada entre participantes del mercado en la fecha de medición.')}
<p>Tres detalles importantes: es un precio de <strong>salida</strong>, lo que recibirías al vender, no lo que pagaste. Supone una venta <strong>ordenada</strong>, no un remate desesperado. Y <strong>no se restan las comisiones</strong> de venta.</p>
<p>No siempre hay un precio a la vista. Por eso la norma ordena los datos según su calidad:</p>
${tb(['Nivel', 'De dónde sale', 'Ejemplo cotidiano'], [['1', 'Precio publicado del mismo activo en un mercado activo', 'Una acción que se negocia todos los días'], ['2', 'Otros datos que se pueden observar', 'Valorar tu departamento por el precio de otro similar'], ['3', 'Estimaciones propias', 'Valorar un negocio familiar proyectando sus ganancias']], 'stack')}

<h3>6. NIC 36: cuando un activo ya no vale lo mismo</h3>
<p>Un almacén figura en S/ 900,000, pero la zona decayó. ¿Sigue siendo correcto mostrar 900,000? La norma pide comparar los libros con el <strong>importe recuperable</strong>, que es el mejor de dos caminos:</p>
<ul><li><strong>Venderlo:</strong> valor razonable menos el costo de vender.</li><li><strong>Seguir usándolo:</strong> valor presente de los flujos que dará, llamado <em>valor en uso</em>.</li></ul>
<p>¿Por qué el <strong>mayor</strong>? Porque una persona sensata elige la mejor opción. Si vender deja más que usar, vende; si usar deja más, lo conserva.</p>${fo('det')}
${ejm('el almacén de Arequipa', '<ol><li><strong>Venderlo:</strong> 780,000 − 20,000 = S/ 760,000.</li><li><strong>Usarlo:</strong> flujos de 200,000 a 240,000 durante cinco años, al 11%, valen hoy S/ 805,419.</li><li><strong>Recuperable:</strong> el mayor, S/ 805,419.</li><li><strong>Pérdida:</strong> 900,000 − 805,419 = <strong>S/ 94,581</strong>.</li></ol>')}
${of('Las normas de esta lección forman parte del Set Completo NIIF 2026.', 'Resolución CNC 003-2026-EF/30', 'https://busquedas.elperuano.pe/dispositivo/NL/2552903-1')}
${res(['NIIF 9: para qué lo tengo y qué me paga. Las pérdidas se anticipan.', 'NIIF 16: un alquiler largo crea un activo y una deuda.', 'NIC 32: si no puedes evitar pagar, es pasivo.', 'NIIF 13: precio de venta, sin restar comisiones.', 'NIC 36: compara los libros con el mejor entre vender y usar.'])}`;
PRU['3-2'] = ['Empieza por «NIIF 9: clasifica» y responde siempre las dos preguntas en orden.', 'En «Incobrables», pasa S/ 100,000 de la deuda más nueva a la más antigua y mira cuánto sube el gasto.', 'En «Alquiler», compara la barra del primer año con la del último.', 'En «Deterioro», baja el flujo del año 1 hasta que convenga vender.', 'En «Bono convertible», acerca el cupón a la tasa de mercado: la parte de patrimonio se reduce.'];

TEO['3-3'] = `<h3>1. Todo el dinero cuesta</h3>
<p>Cuando pides un préstamo, el costo es evidente: los intereses. ¿Y el dinero de los dueños? Muchos creen que es gratis, porque no cobran cuota. Error.</p>
${ana('Pones S/ 50,000 de tus ahorros en tu negocio. Podrías haberlos invertido en otra cosa con un riesgo parecido y ganar 12% al año. Al ponerlos en tu negocio, renuncias a esos S/ 6,000. Si tu negocio te deja S/ 4,000, en realidad perdiste S/ 2,000.')}
${def('Costo de oportunidad', 'Lo que dejas de ganar en la mejor alternativa de riesgo similar al elegir una opción.')}
<p>Por eso una empresa solo crea valor si rinde más que el costo de <strong>todo</strong> el dinero que usa: el del banco y el de los dueños. En esta lección calcularás ese costo en tres pasos.</p>

<h3>2. Paso uno: el costo de la deuda</h3>
<p>Es la tasa que cobra el banco. Pero hay un detalle a favor: los intereses son un gasto que reduce la utilidad y, con ella, el impuesto. A eso se le llama <strong>escudo fiscal</strong>.</p>${fo('kd')}
${ejm('la deuda de la distribuidora', '<ol><li>Pagó S/ 112,000 de intereses.</li><li>Empezó el año debiendo S/ 900,000 y lo terminó debiendo S/ 1,850,000. Promedio: S/ 1,375,000.</li><li>Kd = 112,000 ÷ 1,375,000 = <strong>8.15%</strong></li><li>Con el escudo fiscal: 8.145% × (1 − 0.295) = <strong>5.74%</strong></li></ol><p>¿Por qué el promedio? Si divides entre la deuda final, sale 6.05%. Parecería barata solo porque la mitad de esa deuda se tomó durante el año y aún no pagaba doce meses de intereses.</p>')}

<h3>3. Paso dos: el costo del capital propio</h3>
<p>Los accionistas no firman una tasa. Hay que <strong>estimar</strong> cuánto exigen. El modelo más usado es el CAPM, y su lógica es muy humana:</p>
<ol><li>«Como mínimo quiero lo que gano sin arriesgar». Es la <strong>tasa libre de riesgo</strong>.</li><li>«Si arriesgo en acciones, quiero algo más». Es la <strong>prima de mercado</strong>.</li><li>«Si esta empresa se mueve más que el mercado, quiero todavía más». Eso lo mide la <strong>beta</strong>.</li><li>«Y si está en un país más riesgoso, súmame otro poco». Es el <strong>riesgo país</strong>.</li></ol>${fo('capm')}
<p>¿Quieres ver de dónde sale esta lógica? Está paso a paso en <a href="#6-1">Riesgo y rentabilidad</a>.</p>
<p><strong>¿Qué es la beta?</strong> Mide cuánto reacciona una acción cuando se mueve el mercado. Beta de 1: se mueve igual. Beta de 1.5: si el mercado cae 10%, suele caer 15%. Beta de 0.5: apenas 5%.</p>
<p>La deuda aumenta la beta, porque los accionistas cobran después del banco y su resultado se vuelve más incierto. Por eso se toma la beta del sector <em>sin deuda</em> y se ajusta a la deuda propia:</p>${fo('ham')}
${tb(['Insumo', 'Valor', 'Origen'], [['Tasa libre de riesgo', '4.98%', 'Bono del Tesoro de EE. UU. a 10 años, 18 dic. 2026'], ['Prima de mercado', '4.23%', 'Damodaran, enero de 2026'], ['Riesgo país', '2.07%', 'Damodaran, enero de 2026'], ['Beta sin deuda', '0.64', 'Distribución minorista global, Damodaran, enero de 2026']], 'stack')}
${ejm('lo que exige el accionista', '<ol><li>Beta con deuda: 0.64 × [1 + 0.705 × 1,850,000 ÷ 3,200,000] = <strong>0.90</strong></li><li>Ke en dólares: 4.98% + 0.90 × 4.23% + 2.07% = <strong>10.86%</strong></li><li>Como la empresa trabaja en soles, se convierte: 1.1086 × 1.0579 ÷ 1.0498 − 1 = <strong>11.72%</strong></li></ol><p>El 5.79% es la tasa libre de riesgo en soles: el bono peruano rinde 7.15% y se le quita 1.36% de riesgo de impago, porque el riesgo país ya se sumó antes. Contarlo dos veces inflaría el resultado.</p>')}
<p>Compara: el banco cuesta 5.74% y el accionista 11.72%. Tiene sentido, porque el accionista es el último en cobrar.</p>

<h3>4. Paso tres: el promedio ponderado</h3>${fo('wacc')}
<p>Es como calcular el costo de una mezcla. Si preparas café con 60% de un grano caro y 40% de uno barato, el costo depende de cuánto pusiste de cada uno.</p>
${ejm('el WACC', '<ol><li>Capital propio a precio de mercado: 100,000 acciones × S/ 32 = S/ 3,200,000</li><li>Deuda: S/ 1,850,000. Total: S/ 5,050,000</li><li>Pesos: 63.4% capital y 36.6% deuda</li><li>WACC = 63.4% × 11.72% + 36.6% × 5.74% = <strong>9.53%</strong></li></ol><p>Se usan valores de mercado porque el inversionista piensa en lo que valen hoy sus acciones, no en lo que se aportó hace años.</p>')}

<h3>5. ¿Crea valor? El EVA</h3>
<p>Ya sabes cuánto cuesta el dinero. Falta comparar con lo que rinde. El <strong>NOPAT</strong> es la utilidad operativa después de impuestos: lo que genera el negocio antes de pagar a quienes lo financian.</p>${fo('eva')}
${ejm('el resultado de 2025', '<ol><li>NOPAT: 682,000 × 0.705 = S/ 480,810</li><li>Capital invertido: deuda 1,850,000 + patrimonio 1,772,050 = S/ 3,622,050</li><li>Costo de ese capital: 3,622,050 × 9.53% = S/ 345,181</li><li>EVA = 480,810 − 345,181 = <strong>S/ 135,629</strong></li></ol><p>Otra forma de verlo: rindió 480,810 ÷ 3,622,050 = 13.27% y costó 9.53%. Superó la valla.</p>')}

<h3>6. ¿Y la caja? El flujo de caja libre</h3>
<p>Es el dinero que queda después de operar <strong>y</strong> de invertir en crecer. Está disponible para bancos y dueños.</p>${fo('fcl')}
<p>En 2025: 480,810 + 130,000 − 630,000 − 790,000 = <strong>−S/ 809,190</strong>.</p>
<h3>7. ¿Cómo puede crear valor y quemar caja a la vez?</h3>
${ana('Un restaurante excelente abre dos locales más. Cada plato deja buena ganancia, así que el negocio es bueno. Pero este año gastó en cocinas, mesas y alquileres mucho más de lo que ganó. Rinde bien y le falta dinero. No es una contradicción: es crecimiento.')}
<p>El <strong>EVA</strong> responde si el negocio rinde. El <strong>flujo libre</strong>, si se financia solo. Un flujo libre negativo por crecer con buen rendimiento puede ser sano, siempre que alguien lo financie a un plazo adecuado. Ese «siempre que» es el problema de la distribuidora: lo financió con deuda que vence en un año.</p>
${res(['El capital propio cuesta más que la deuda, porque asume más riesgo.', 'El interés reduce impuestos: usa Kd × (1 − t).', 'WACC: promedio según el peso de cada fuente, a valor de mercado.', 'EVA positivo: rinde más de lo que cuesta. No garantiza que haya caja.'])}`;
PRU['3-3'] = ['Comprueba el WACC de 9.53% con los datos del ejemplo.', 'Sube la beta a 1.20. ¿Qué costo cambia y qué pasa con el EVA?', 'Baja la utilidad operativa hasta que el EVA sea casi cero: ese es el mínimo que debe rendir.', 'En «Flujo de caja libre», reduce el aumento del capital de trabajo y observa cuánto mejora.'];

TEO['3-4'] = `<h3>1. ¿Qué son las microfinanzas?</h3>
<p>Doña Carmen vende abarrotes en un puesto de mercado. Necesita S/ 3,000 para la campaña de Navidad. No tiene boletas de sueldo, ni estados financieros, ni un local que hipotecar. Un banco tradicional difícilmente la atenderá. Las microfinanzas nacieron para ella.</p>
${def('Microfinanzas', 'Servicios financieros, como crédito, ahorro, seguros y pagos, dirigidos a pequeños negocios y hogares con poco acceso a la banca tradicional.')}
<h3>2. ¿Cómo se evalúa a alguien sin papeles?</h3>
<p>Con visita. El analista va al puesto, cuenta la mercadería, pregunta cuánto vende un día bueno y uno malo, revisa a quién le compra y conversa con los vecinos. Luego arma en una hoja los ingresos y gastos <strong>del negocio y del hogar juntos</strong>, porque el mismo bolsillo paga la mercadería y el colegio de los hijos.</p>
<p>A esto se le llama <strong>tecnología crediticia</strong> microfinanciera. Funciona, pero cuesta tiempo y dinero.</p>

<h3>3. ¿Por qué la tasa es tan alta?</h3>
<p>Es la pregunta más común, y la respuesta está en los costos fijos.</p>
${ejm('el peso de una visita', '<p>Supón que evaluar y cobrar un crédito cuesta S/ 200, sin importar el monto (cifra ficticia).</p>' + tb(['Crédito', 'Costo de atenderlo', 'Peso sobre el crédito'], [['S/ 200,000', 'S/ 200', '0.1%'], ['S/ 20,000', 'S/ 200', '1%'], ['S/ 1,000', 'S/ 200', '20%']]) + '<p>Para un crédito de S/ 1,000, solo cubrir la visita exige 20%. Falta sumar el costo del dinero, los que no pagan y la ganancia.</p>')}
${of('En marzo de 2026 la tasa promedio en soles fue 69.59% para microempresas y 20.01% para pequeñas empresas.', 'BCRP, nota informativa del 16 de marzo de 2026', 'https://www.bcrp.gob.pe/docs/Transparencia/Notas-Informativas/2026/nota-informativa-2026-03-16.pdf')}

<h3>4. ¿Quiénes prestan?</h3>
<ul><li><strong>Cajas municipales (CMAC):</strong> nacieron en provincias, captan ahorros y prestan sobre todo a micro y pequeñas empresas.</li><li><strong>Cajas rurales (CRAC):</strong> con foco en zonas rurales.</li><li><strong>Financieras:</strong> consumo y microempresa.</li><li><strong>Empresas de créditos:</strong> prestan, pero no captan depósitos del público.</li><li><strong>Cooperativas (Coopac):</strong> solo trabajan con sus socios.</li></ul>
<h3>5. ¿Qué ofrecen?</h3>
<p>Crédito para capital de trabajo, como la mercadería de Carmen; para activo fijo, como una congeladora; agropecuario; de consumo. También cuentas de ahorro, depósitos a plazo, CTS, microseguros, pagos y giros. Para muchas familias, la primera cuenta de ahorros importa tanto como el crédito.</p>

<h3>6. Las reglas: regulación y supervisión</h3>
<p>Como captan ahorros del público, la <strong>SBS</strong> las supervisa. La ley principal es la 26702. Estas son las reglas que más se usan:</p>
<h4>¿Micro o pequeña empresa?</h4><p>Se define por cuánto debe el cliente en todo el sistema, sin contar hipotecas, en los últimos seis meses. Hasta S/ 20,000 es <strong>microempresa</strong>. De más de S/ 20,000 a S/ 300,000, <strong>pequeña empresa</strong>.</p>
<h4>El semáforo del deudor</h4><p>Cada cliente se clasifica según sus días de atraso. Mientras peor la categoría, más dinero debe reservar la entidad como <strong>provisión</strong>, por si no paga.</p>
${tb(['Categoría', 'Días de atraso', 'Provisión sin garantía'], [['Normal', 'Hasta 8', '1%'], ['Con problemas potenciales (CPP)', '9 a 30', '5%'], ['Deficiente', '31 a 60', '25%'], ['Dudoso', '61 a 120', '60%'], ['Pérdida', 'Más de 120', '100%']])}
<h4>El tope de tasas</h4><p>La Ley 31143 encarga al BCRP fijar un máximo cada seis meses. Sus defensores dicen que evita abusos. Sus críticos, que las entidades dejan de atender a los clientes más pequeños, que terminan con prestamistas informales más caros.</p>
${of('Entre mayo y octubre de 2026 el tope fue 114.13% anual en soles. El del periodo siguiente debe consultarse en el BCRP.', 'BCRP, nota informativa del 7 de abril de 2026', 'https://www.bcrp.gob.pe/docs/Transparencia/Notas-Informativas/2026/nota-informativa-2026-04-07.pdf')}

<h3>7. ¿Cómo se mide la salud de la cartera?</h3>${fo('mora')}
${ejm('una caja pequeña', '<p>Tiene S/ 10 millones prestados.</p>' + tb(['Categoría', 'Saldo', 'Provisión', 'Reserva'], [['Normal', '9,000,000', '1%', '90,000'], ['CPP', '400,000', '5%', '20,000'], ['Deficiente', '250,000', '25%', '62,500'], ['Dudoso', '200,000', '60%', '120,000'], ['Pérdida', '150,000', '100%', '150,000'], T('Total', '10,000,000', '', '442,500')]) + '<ol><li>Atrasado más de 30 días: 250,000 + 200,000 + 150,000 = S/ 600,000</li><li><strong>Morosidad:</strong> 600,000 ÷ 10,000,000 = 6%</li><li><strong>Cobertura:</strong> 442,500 ÷ 600,000 = 74%. Por cada sol atrasado hay 74 céntimos reservados.</li></ol>')}
<p>Cuidado con mirar solo la morosidad. Si la entidad <strong>castiga</strong> un crédito, lo saca de sus libros y la morosidad baja, aunque nadie haya pagado. Si lo <strong>reprograma</strong>, tampoco figura como atrasado.</p>
<div class="of"><strong>Dato de prensa especializada.</strong> A setiembre de 2026 la morosidad era 5.00% en cajas municipales y 2.76% en la banca múltiple. Verifícalo en el boletín de la SBS antes de citarlo. <a href="https://revistaganamas.com.pe/cajas-municipales-tienen-s-5804-millones-colocados-en-las-zonas-mas-expuestas-al-fenomeno-el-nino/">Gan@Más, con datos de la SBS</a></div>

<h3>8. Los riesgos de quien presta</h3>
<ul><li><strong>Riesgo de crédito:</strong> los clientes no pagan. Un Niño fuerte puede golpear a la vez a miles de agricultores y comerciantes de una región.</li><li><strong>Riesgo de liquidez:</strong> muchos ahorristas retiran al mismo tiempo y el dinero está prestado. Por eso la SBS exige mantener activos líquidos.</li><li><strong>Riesgo de mercado:</strong> cambian precios o el tipo de cambio.</li><li><strong>Riesgo de tasas:</strong> los créditos ya dados tienen tasa fija, pero los depósitos se renuevan cada pocos meses.</li><li><strong>Riesgo operacional:</strong> errores, fraudes, caídas del sistema o ataques informáticos.</li></ul>${fo('bre')}
${ejm('cuando sube la tasa', '<p>Este año cambiarán de tasa S/ 6,000 millones de créditos y S/ 7,500 millones de depósitos. Las tasas suben un punto.</p><p>Cobrará 60 millones más y pagará 75 millones más. Su margen cae <strong>S/ 15 millones</strong>.</p>')}

<h3>9. ¿Ayudan al desarrollo?</h3>
<p>Ayudan a que un negocio compre más barato por volumen, a que una familia supere un mal mes y a que el ahorro de una región se preste en esa región. Pero no son magia. Un crédito no arregla un negocio sin clientes, y varios créditos a la vez pueden llevar al <strong>sobreendeudamiento</strong>. Un buen analista también sabe decir que no.</p>
${res(['La tasa es alta sobre todo porque atender montos pequeños cuesta casi lo mismo que atender grandes.', 'Se evalúa el flujo del negocio y del hogar, con visita.', 'A más días de atraso, peor categoría y mayor provisión.', 'La morosidad sola engaña: mira también castigos y reprogramaciones.'])}`;
PRU['3-4'] = ['En «Un microcrédito», revisa la cuota y cuánto se paga de intereses.', 'Baja el plazo de 12 a 6 meses. La cuota sube, pero ¿qué pasa con el interés total?', 'En «Provisiones», mueve S/ 200 mil a Pérdida y mira la morosidad y la cobertura.', 'En «Riesgo de tasas», prueba un alza y luego una baja de tasas.'];
