TEO['2-1'] = `<h3>1. ¿Para qué sirven los estados financieros?</h3>
<p>Imagina que un amigo te pide invertir en su negocio. Le preguntarías tres cosas: ¿qué tienes y qué debes?, ¿estás ganando?, ¿hay dinero en la caja? Los estados financieros responden exactamente eso, en un formato que todos entienden.</p>
${def('Estados financieros', 'Informes que presentan de forma ordenada la situación, los resultados y los movimientos de efectivo de una empresa, para que otros puedan decidir.')}
<p>Los usan bancos, inversionistas, proveedores, la SUNAT, los trabajadores y la propia gerencia. Para que la información sirva debe ser <strong>relevante</strong>, es decir, capaz de cambiar una decisión, y una <strong>representación fiel</strong> de lo que ocurrió.</p>

<h3>2. El estado de situación financiera: una foto</h3>
<p>También se le llama balance. Muestra, <strong>en una fecha exacta</strong>, lo que la empresa controla y de dónde salió ese dinero.</p>
<ul><li><strong>Activo:</strong> lo que tiene y le dará beneficios. Efectivo, lo que le deben los clientes, mercadería, máquinas.</li><li><strong>Pasivo:</strong> lo que debe. Proveedores, impuestos, préstamos.</li><li><strong>Patrimonio:</strong> lo que queda para los dueños. Lo que aportaron más las utilidades que no se repartieron.</li></ul>${fo('ecu')}
${ana('Compras una casa de S/ 300,000. Pones S/ 60,000 de tus ahorros y el banco te presta S/ 240,000. Tu activo es la casa: 300,000. Tu pasivo, el préstamo: 240,000. Tu patrimonio, lo que de verdad es tuyo: 60,000. Siempre cuadra, porque todo lo que tienes salió de algún lado.')}
<p>Se separa en <strong>corriente</strong> y <strong>no corriente</strong>. Corriente es lo que se cobrará, usará o pagará dentro de un año, como la mercadería o una deuda que vence en marzo. No corriente es lo demás, como un local o un préstamo a cinco años.</p>

<h3>3. El estado de resultados: la película de las ganancias</h3>
<p>Resume <strong>un periodo</strong>, por ejemplo un año. Parte de las ventas y va restando costos y gastos hasta llegar a la utilidad. Cada escalón responde una pregunta:</p>
${tb(['Distribuidora Andina, 2025', 'S/', 'Qué te dice'], [['Ventas', '5,200,000', 'Cuánto vendió'], ['Costo de ventas', '−3,640,000', 'Cuánto le costó lo que vendió'], T('Utilidad bruta', '1,560,000', 'Lo que deja el producto'), ['Gastos de ventas, administración y depreciación', '−878,000', 'Lo que cuesta mantener el negocio'], T('Utilidad operativa', '682,000', 'Lo que gana el negocio en sí'), ['Intereses', '−112,000', 'Lo que se lleva el banco'], ['Impuesto a la renta, 29.5%', '−168,150', 'Lo que se lleva el Estado'], T('Utilidad neta', '401,850', 'Lo que queda para los dueños')])}
<p>Aquí rige una regla que confunde a muchos: el <strong>devengo</strong>.</p>
${def('Devengo', 'Los ingresos y gastos se registran cuando ocurren, no cuando se cobran o pagan.')}
<p>Si hoy entregas mercadería por S/ 1,000 y el cliente pagará en 60 días, hoy ya tienes una venta de S/ 1,000. En tu bolsillo no hay nada todavía.</p>

<h3>4. El estado de flujos de efectivo: la película del dinero</h3>
<p>Muestra solo entradas y salidas reales de efectivo. Las agrupa en tres actividades:</p>
<ul><li><strong>Operación:</strong> el negocio de cada día. Cobrar a clientes, pagar a proveedores, sueldos e impuestos.</li><li><strong>Inversión:</strong> comprar o vender activos de largo plazo, como una máquina.</li><li><strong>Financiamiento:</strong> recibir o devolver préstamos, aportes de socios y dividendos.</li></ul>${fo('caja')}
<p>En 2025 la distribuidora empezó con S/ 190,200. La operación consumió 258,150, la inversión 630,000 y el financiamiento trajo 750,000. Terminó con <strong>S/ 52,050</strong>. Ganó S/ 401,850 y casi se queda sin caja. Ese misterio lo resolverás en la siguiente lección.</p>

<h3>5. Los otros dos</h3>
<ul><li><strong>Cambios en el patrimonio:</strong> explica por qué subió o bajó lo que pertenece a los dueños. Suman las utilidades y los aportes; restan los dividendos.</li><li><strong>Notas:</strong> explican con qué criterios se hicieron los números y qué riesgos hay detrás. Sin ellas, el resto se entiende a medias.</li></ul>

<h3>6. Una misma operación en los tres estados</h3>
<p>Este es el corazón de la lección. Los estados están conectados, y cada operación deja huella en uno o en varios.</p>
${ejm('tres operaciones', tb(['Operación', 'Situación financiera', 'Resultados', 'Flujo de efectivo'], [['Vendes S/ 50 al crédito mercadería que costó S/ 30', 'Clientes +50, inventario −30, resultados acumulados +20', 'Utilidad +20', 'Nada'], ['El cliente te paga los S/ 50', 'Efectivo +50, clientes −50', 'Nada: ya se contó', 'Operación +50'], ['El banco te presta S/ 100', 'Efectivo +100, préstamos +100', 'Nada: no es ganancia', 'Financiamiento +100']], 'stack') + '<p>Fíjate en la primera fila: ganaste S/ 20 y no entró ni un sol. Y en la tercera: entraron S/ 100 y no ganaste nada.</p>')}
<p>Las conexiones que siempre se cumplen:</p>
<ol><li>Resultados acumulados finales = iniciales + utilidad − dividendos. En 2025: 570,200 + 401,850 − 200,000 = 772,050.</li><li>Activo fijo neto final = inicial + compras − depreciación. En 2025: 1,500,000 + 630,000 − 130,000 = 2,000,000.</li><li>El efectivo final del flujo es el efectivo del balance: 52,050.</li></ol>
<p><strong>¿Y la depreciación?</strong> Una máquina de S/ 100,000 que dura diez años se reparte: S/ 10,000 de gasto por año. Baja la utilidad, pero ese año no sale dinero. El dinero salió cuando la compraste.</p>

<h3>7. Conoce a tu empresa</h3><p>Distribuidora Andina Ficticia S.A.C. vende materiales de acabado al por mayor. Te acompañará hasta el caso final, así que familiarízate con ella.</p>
${tb(['S/', '2024', '2025'], [['Ventas', '4,000,000', '5,200,000'], ['Utilidad operativa', '500,000', '682,000'], T('Utilidad neta', '310,200', '401,850'), ['Efectivo', '190,200', '52,050'], ['Cuentas por cobrar', '600,000', '1,100,000'], ['Inventarios', '650,000', '1,050,000'], ['Activo fijo neto', '1,500,000', '2,000,000'], T('Activo total', '2,940,200', '4,202,050'), ['Proveedores e impuestos', '470,000', '580,000'], ['Deuda de corto plazo', '300,000', '950,000'], ['Deuda de largo plazo', '600,000', '900,000'], ['Patrimonio', '1,570,200', '1,772,050']])}

<h3>8. Lo que los estados no te dicen</h3>
<ul><li><strong>Miran al pasado.</strong> No aseguran que el próximo año será igual.</li><li><strong>Usan estimaciones.</strong> La vida útil de una máquina o los clientes que no pagarán son juicios.</li><li><strong>No ajustan por inflación</strong>, salvo en hiperinflación. Un terreno comprado hace veinte años puede figurar muy por debajo de su valor.</li><li><strong>Omiten cosas valiosas.</strong> Un buen equipo o una marca creada por la empresa no aparecen.</li><li><strong>Pueden maquillarse.</strong> Retrasar un pago hasta el 2 de enero mejora la caja del 31 de diciembre.</li></ul>
<h3>9. Lo que viene: NIIF 18</h3>
<p>Desde el 1 de enero de 2027 la NIIF 18 reemplaza a la NIC 1. El estado de resultados tendrá categorías y mostrará siempre el resultado operativo, para comparar mejor entre empresas. <strong>La utilidad neta no cambia</strong>: cambia el orden en que se presenta.</p>
${of('El Set Completo NIIF 2026 está aprobado para su uso en el Perú. Cada norma rige según su propia fecha.', 'Resolución CNC 003-2026-EF/30, El Peruano, 10 de setiembre de 2026', 'https://busquedas.elperuano.pe/dispositivo/NL/2552903-1')}
${res(['Balance: foto. Resultados: película de ganancias. Flujo: película del dinero.', 'Activo = Pasivo + Patrimonio, siempre.', 'Por el devengo, vender no es lo mismo que cobrar.', 'Un préstamo da efectivo, pero no es una ganancia.'])}`;
PRU['2-1'] = ['Antes de tocar nada, mira los tres estados en cero.', 'Presiona «Vender al crédito». Comprueba que sube la utilidad y la caja del flujo no se mueve.', 'Ahora presiona «Cobrar a clientes». ¿Cambió la utilidad? No: ya se había contado.', 'Prueba un préstamo y una depreciación. Antes de cada clic, predice qué estado cambiará.'];

TEO['2-2'] = `<h3>1. Analizar es comparar</h3>
<p>Si te digo que una empresa ganó S/ 400,000, ¿es bueno? No puedes saberlo. Depende de cuánto vendió, cuánto ganó el año pasado y cuánto invirtió. El análisis financiero convierte números sueltos en una historia, y siempre lo hace <strong>comparando</strong>.</p>
<p>Conviene separar dos preguntas desde el inicio:</p>
<div class="dos">${def('Situación económica', '¿La empresa gana? Se ve en ventas, márgenes y rentabilidad.')}${def('Situación financiera', '¿La empresa puede pagar? Se ve en efectivo, deudas y plazos.')}</div>
${ana('Un taxista gana bien: cobra más de lo que gasta. Situación económica sana. Pero todos sus clientes le pagan a fin de mes y hoy debe comprar gasolina. No tiene con qué. Situación financiera débil. Ganar y poder pagar no son lo mismo.')}

<h3>2. Análisis horizontal: ¿cuánto cambió?</h3>
<p>Compara una partida con la misma partida del año anterior.</p>${fo('hor')}
<p>Las cuentas por cobrar pasaron de S/ 600,000 a S/ 1,100,000. Variación: (1,100,000 − 600,000) ÷ 600,000 = <strong>+83.3%</strong>.</p>
<h3>3. Análisis vertical: ¿cuánto pesa?</h3>
<p>Expresa cada partida como parte de un total. En el balance se divide entre el activo total; en el estado de resultados, entre las ventas.</p>${fo('ver')}
<p>El efectivo de 2025 pesa 52,050 ÷ 4,202,050 = <strong>1.24%</strong> del activo. De cada S/ 100 que tiene la empresa, solo S/ 1.24 son dinero disponible.</p>
<h3>4. Los dos juntos cuentan la historia</h3>
${tb(['Partida', 'Variación', 'Peso 2024', 'Peso 2025'], [['Ventas', '+30.0%', '100%', '100%'], ['Utilidad neta', '+29.5%', '7.8%', '7.7%'], ['Cuentas por cobrar', '+83.3%', '20.4%', '26.2%'], ['Inventarios', '+61.5%', '22.1%', '25.0%'], ['Efectivo', '−72.6%', '6.5%', '1.2%'], ['Deuda de corto plazo', '+216.7%', '10.2%', '22.6%']])}
<p>Léela como detective. Si vendes 30% más, es normal que los clientes te deban 30% más. Pero deben <strong>83%</strong> más. Entonces no solo hay más clientes: además <strong>pagan más tarde</strong>. Con el inventario pasa igual: compraste mucho más de lo que vendiste.</p>

<h3>5. El misterio: ganar S/ 401,850 y quedarse sin caja</h3>
<p>Para resolverlo construimos el <strong>puente</strong> entre utilidad y efectivo, llamado método indirecto. Parte de la utilidad y corrige todo lo que no fue dinero.</p>${fo('feo')}
<p>No memorices los signos; entiéndelos:</p>
<ul><li><strong>Depreciación: se suma.</strong> Se restó como gasto, pero nadie pagó nada este año.</li><li><strong>Suben las cuentas por cobrar: se resta.</strong> Contaste ventas que aún no te pagan.</li><li><strong>Sube el inventario: se resta.</strong> Gastaste dinero en mercadería que sigue en el almacén.</li><li><strong>Suben los proveedores: se suma.</strong> Recibiste mercadería y todavía no la pagas.</li></ul>
<p>Regla para recordar: <strong>si un activo crece, se come la caja; si una deuda con proveedores crece, la alivia.</strong></p>
${ejm('el puente de 2025', tb(['Paso', 'S/', 'Por qué'], [['Utilidad neta', '401,850', 'Punto de partida'], ['Depreciación', '+130,000', 'Gasto sin salida de dinero'], ['Aumento de cuentas por cobrar', '−500,000', 'Vendió y no cobró'], ['Aumento de inventarios', '−400,000', 'Compró y no vendió'], ['Aumento de proveedores', '+100,000', 'Recibió y no pagó'], ['Aumento de impuesto por pagar', '+10,000', 'Lo debe, aún no lo paga'], T('Flujo de operación', '−258,150', 'El negocio consumió caja')]) + '<p>Misterio resuelto. La utilidad existe, pero está <strong>atrapada</strong>: S/ 900,000 fueron a parar a las manos de los clientes y a los estantes del almacén.</p>')}

<h3>6. Los tres flujos juntos</h3>
<p>El signo de cada flujo dice mucho sobre la etapa de una empresa:</p>
${tb(['Operación', 'Inversión', 'Financiamiento', 'Significado'], [['+', '−', '−', 'Empresa sana: genera caja, invierte y paga deudas'], ['+', '−', '+', 'Crece y se ayuda con financiamiento'], ['−', '−', '+', 'Alerta: vive del banco o de los socios'], ['−', '+', '−', 'Peligro: vende activos para pagar']])}
<p>La distribuidora está en la tercera fila: operación −258,150, inversión −630,000, financiamiento +750,000. Compró activos que durarán años y pagó dividendos con préstamos que vencen en meses. Eso se llama <strong>descalce de plazos</strong>.</p>

<h3>7. ¿Se puede crecer demasiado?</h3>
<p>Sí. Para vender más necesitas más inventario y más crédito a clientes <em>antes</em> de cobrar. Si creces más rápido de lo que tus utilidades pueden financiar, la caja se agota.</p>
${def('Crecimiento sostenible', 'El mayor ritmo de ventas que una empresa puede mantener solo con lo que retiene de sus utilidades y sin cambiar sus políticas financieras.')}${fo('gsos')}
<p>En 2025: (401,850 − 200,000) ÷ 1,570,200 = <strong>12.9%</strong>. Creció 30%. La diferencia la pagó el banco.</p>

<h3>8. Cómo escribir un diagnóstico</h3>
<p>Un buen diagnóstico cabe en cuatro líneas, en este orden:</p>
<ol><li><strong>Qué va bien:</strong> los márgenes se mantienen; el negocio es rentable.</li><li><strong>Qué duele, con cifra:</strong> la operación consumió S/ 258,150.</li><li><strong>Por qué:</strong> clientes que pagan más tarde y exceso de inventario.</li><li><strong>Qué puede pasar:</strong> si el banco no renueva S/ 950,000, no hay con qué pagar.</li></ol>
${res(['Horizontal mide cambios; vertical mide pesos.', 'Si un activo crece, consume caja. Si los proveedores crecen, la libera.', 'Una empresa rentable puede quedarse sin efectivo por crecer demasiado rápido.', 'Un diagnóstico dice qué va bien, qué duele, por qué y qué arriesga.'])}`;
PRU['2-2'] = ['La pantalla muestra lo que pasó en 2025. Ubica en la cascada las dos barras rojas más grandes.', 'Presiona «Con los plazos de 2024». Mismas ventas, misma utilidad, y la caja pasa a positiva.', 'Vuelve a 2025 y baja solo los días de cobro. ¿A cuántos días deja de consumir caja?', 'En la otra pestaña, decide si cada dato habla de ganar o de poder pagar.'];

TEO['2-3'] = `<h3>1. ¿Qué es un ratio?</h3>
<p>Es una división entre dos números que, juntos, dicen algo que separados no dicen. «Tengo S/ 2,000» no informa mucho. «Tengo S/ 2,000 y debo S/ 1,000 este mes» sí: tienes dos soles por cada sol que debes.</p>
${ana('Una visita al médico. La temperatura, la presión y el pulso son números simples. Ninguno por sí solo da el diagnóstico, pero juntos orientan al doctor. Los ratios son los signos vitales de la empresa.')}
<p>Un ratio se interpreta comparándolo con <strong>tres referencias</strong>: la propia empresa en años anteriores, otras del mismo sector y la lógica del negocio. No existe un número mágico que sirva para todos.</p>

<h3>2. Liquidez: ¿puede pagar lo que vence pronto?</h3>${fo('liq')}
<p>La <strong>liquidez corriente</strong> de 2025 es 2,202,050 ÷ 1,530,000 = <strong>1.44</strong>. Tiene S/ 1.44 en activos de corto plazo por cada sol que vence en el año. Parece bien.</p>
<p>Pero parte de ese activo es mercadería, que primero hay que vender y luego cobrar. La <strong>prueba ácida</strong> la quita: (2,202,050 − 1,050,000) ÷ 1,530,000 = <strong>0.75</strong>. Sin vender inventario, solo cubre 75 céntimos de cada sol que debe.</p>
<p>La prueba más dura es la <strong>razón de efectivo</strong>: 52,050 ÷ 1,530,000 = <strong>0.03</strong>. Tres céntimos. Mira cómo tres ratios del mismo tema cuentan una historia cada vez más clara.</p>

<h3>3. Gestión: ¿qué tan rápido se mueve el dinero?</h3>
<p>Estos ratios se miden en días y son muy intuitivos:</p>
<ul><li><strong>Días de cobro:</strong> cuánto tardan los clientes en pagar. Cuentas por cobrar × 360 ÷ ventas.</li><li><strong>Días de inventario:</strong> cuánto duerme la mercadería en el almacén. Inventarios × 360 ÷ costo de ventas.</li><li><strong>Días de pago:</strong> cuánto tardas tú en pagar. Proveedores × 360 ÷ compras.</li></ul>
<p>¿Por qué cobro usa ventas e inventario usa costo? Porque lo que te deben los clientes está a precio de venta, y lo que hay en el almacén está a precio de costo. Se compara lo que se mide igual.</p>${fo('ccc')}
${ejm('el viaje de un sol en 2025', '<ol><li>La mercadería espera <strong>103.8 días</strong> en el almacén.</li><li>Se vende y el cliente demora <strong>76.2 días</strong> en pagar.</li><li>Pero al proveedor se le pagó a los <strong>46.3 días</strong>.</li></ol><p>Ciclo = 103.8 + 76.2 − 46.3 = <strong>133.7 días</strong>. Durante más de cuatro meses la empresa financia de su bolsillo cada compra. En 2024 eran 86.3 días.</p>')}
${ana('Compras fruta el día 1 y la pagas el día 46. La vendes recién el día 104 y te pagan el día 180. ¿Quién puso el dinero entre el día 46 y el 180? Tú. Eso es el ciclo de efectivo.')}

<h3>4. Endeudamiento: ¿cuánto debe y cuánto aguanta?</h3>${fo('end')}
<p>En 2025 debe 2,430,000 ÷ 4,202,050 = <strong>57.8%</strong> de lo que tiene. En 2024 era 46.6%. Depende más de terceros.</p>
<p>La <strong>cobertura de intereses</strong> pregunta si el negocio genera lo suficiente para pagar al banco: 682,000 ÷ 112,000 = <strong>6.1 veces</strong>. Todavía holgado, aunque el año anterior era 8.3.</p>

<h3>5. Rentabilidad: ¿vale la pena el esfuerzo?</h3>
<ul><li><strong>Margen neto:</strong> utilidad ÷ ventas. De cada S/ 100 vendidos quedan S/ 7.73.</li><li><strong>ROA:</strong> utilidad ÷ activo. Cada S/ 100 en activos produjeron S/ 9.56.</li><li><strong>ROE:</strong> utilidad ÷ patrimonio. Cada S/ 100 de los dueños rindieron S/ 22.68.</li></ul>

<h3>6. DuPont: abre el ROE y mira adentro</h3>
<p>El ROE subió de 19.8% a 22.7%. ¿Aplausos? Antes hay que saber <strong>por qué</strong> subió. DuPont lo descompone en tres motores:</p>${fo('dup')}
<ol><li><strong>Margen:</strong> cuánto gana por cada venta. Mejora con mejores precios o menores costos.</li><li><strong>Rotación:</strong> cuánto vende por cada sol en activos. Mejora usando mejor lo que tiene.</li><li><strong>Apalancamiento:</strong> cuántos soles en activos hay por cada sol de los dueños. Sube al endeudarse.</li></ol>
${tb(['', '2024', '2025', 'Lectura'], [['Margen neto', '7.76%', '7.73%', 'Igual'], ['Rotación', '1.36', '1.24', 'Peor'], ['Apalancamiento', '1.87', '2.37', 'Más deuda'], T('ROE', '19.8%', '22.7%', 'Sube con más riesgo')])}
<p>El ROE subió <strong>solo por la deuda</strong>. El negocio no vende mejor ni usa mejor sus activos; de hecho, los usa peor. La deuda funciona como una palanca: multiplica las ganancias cuando va bien y las pérdidas cuando va mal.</p>

<h3>7. Mercado: ¿qué opinan los inversionistas?</h3>${fo('mer')}
<p>La utilidad por acción es 401,850 ÷ 100,000 = S/ 4.02. Con un precio ficticio de S/ 32, el P/U es 8.0: los inversionistas pagan S/ 8 por cada sol de utilidad anual. En 2024 pagaban 11.3. La empresa gana más y el mercado la valora menos, porque ve más riesgo.</p>

<h3>8. Del ratio a la decisión</h3>
<p>Calcular es la mitad del trabajo. La otra mitad es decidir. ¿Qué pasaría si la empresa volviera a sus plazos de 2024?</p>
${ejm('dinero escondido', '<ol><li><strong>Cobranza a 54 días:</strong> las cuentas por cobrar serían 5,200,000 × 54 ÷ 360 = S/ 780,000. Hoy son 1,100,000. Libera <strong>S/ 320,000</strong>.</li><li><strong>Inventario a 84 días:</strong> sería 3,640,000 × 84 ÷ 360 = S/ 849,333. Hoy es 1,050,000. Libera <strong>S/ 200,667</strong>.</li></ol><p>Son unos S/ 520,000 sin vender más ni pedir otro préstamo. El dinero estaba dentro de la empresa.</p>')}
<p>Otras decisiones que sugieren los ratios: pasar deuda de corto a largo plazo y moderar los dividendos mientras la operación no genere caja.</p>
${res(['Un ratio solo no dice nada: compáralo.', 'La prueba ácida quita el inventario, lo que más tarda en volverse efectivo.', 'El ciclo de efectivo son los días que tú financias al negocio.', 'Con DuPont sabes si el ROE sube por eficiencia o por deuda.'])}`;
PRU['2-3'] = ['Verás los datos de 2025. Ubica la prueba ácida de 0.75 y lee las señales de alerta.', 'Presiona «Distribuidora 2024» y compara. ¿Qué señales desaparecen?', 'Vuelve a 2025 y escribe 780,000 en cuentas por cobrar. ¿Cuántos días mejora el ciclo?', 'Cuando te sientas cómodo, escribe los datos de otra empresa.'];

TEO['2-4'] = `<h3>1. La idea más importante del curso</h3>
<p>¿Prefieres S/ 1,000 hoy o S/ 1,000 dentro de un año? Hoy, sin dudarlo. Hay tres motivos:</p>
<ol><li><strong>Oportunidad.</strong> Hoy puedes ponerlos a trabajar y tener más en un año.</li><li><strong>Inflación.</strong> En un año comprarán menos.</li><li><strong>Riesgo.</strong> Quien te promete pagar podría no cumplir.</li></ol>
${def('Valor del dinero en el tiempo', 'Principio según el cual un monto de dinero vale más cuanto antes se recibe. Dos montos solo pueden compararse si están en la misma fecha.')}
<p>Ahora la pregunta interesante: ¿S/ 1,000 hoy o S/ 1,100 en un año? Ya no es obvio. Para responder necesitas un puente entre las dos fechas. Ese puente es la <strong>tasa de interés</strong>.</p>

<h3>2. Interés simple: solo gana el capital</h3>${fo('sim')}
<p>El interés se calcula siempre sobre el monto inicial. Depositas S/ 10,000 al 12% simple: ganas S/ 1,200 el primer año, S/ 1,200 el segundo y S/ 1,200 el tercero. Total: S/ 13,600.</p>
<h3>3. Interés compuesto: los intereses también ganan</h3>${fo('com')}
<p>Aquí el interés se suma al capital y el año siguiente gana interés también. Mira la diferencia con los mismos números:</p>
${tb(['Año', 'Empiezas con', 'Interés 12%', 'Terminas con'], [['1', '10,000.00', '1,200.00', '11,200.00'], ['2', '11,200.00', '1,344.00', '12,544.00'], ['3', '12,544.00', '1,505.28', '14,049.28']])}
<p>Son S/ 449.28 más que con interés simple. Parece poco, pero a veinte años la diferencia es enorme.</p>
${ana('Una bola de nieve que rueda cuesta abajo. Al inicio crece despacio. Mientras más grande es, más nieve recoge en cada vuelta. El interés compuesto trabaja así: a tu favor cuando ahorras, y en tu contra cuando debes.')}

<h3>4. Valor futuro y valor presente: ida y vuelta</h3>
<p>Son la misma fórmula leída en dos direcciones. Para ir <strong>hacia adelante</strong> multiplicas por (1 + i) en cada periodo. Para <strong>regresar</strong>, divides.</p>${fo('vp')}
${ejm('¿cuánto vale hoy una promesa?', '<p>Te ofrecen S/ 50,000 dentro de 4 años. Podrías invertir tu dinero al 10%.</p><p>VP = 50,000 ÷ 1.10⁴ = 50,000 ÷ 1.4641 = <strong>S/ 34,150.67</strong></p><p>Comprueba el camino de vuelta: 34,150.67 × 1.4641 = 50,000. Significa que te da igual recibir S/ 34,150.67 hoy o S/ 50,000 en cuatro años.</p>')}
<p>Y la pregunta del inicio: S/ 1,100 en un año, con una tasa de 12%, valen hoy 1,100 ÷ 1.12 = S/ 982. Prefieres los S/ 1,000 de hoy.</p>
<h4>¿Qué tasa de descuento uso?</h4>
<p>Tu <strong>costo de oportunidad</strong>: lo que ganarías en otra alternativa de riesgo parecido. Más riesgo exige una tasa mayor y reduce el valor de hoy. Más espera, también.</p>

<h3>5. El enredo de las tasas, sin enredos</h3>
<p>Aquí se pierden la mayoría de puntos en los exámenes. Vamos despacio.</p>
<h4>Tasa nominal (TNA)</h4><p>Es una tasa «de etiqueta». Dice, por ejemplo, 24% anual <em>con capitalización mensual</em>. Significa que cada mes te aplican 24% ÷ 12 = 2%. Solo la nominal se divide así.</p>
<h4>Tasa efectiva anual (TEA)</h4><p>Es lo que de verdad pagas o ganas en un año, con los intereses sobre intereses incluidos.</p>${fo('tea')}
<p>Con el ejemplo: (1 + 0.02)¹² − 1 = <strong>26.82%</strong>. La etiqueta decía 24%.</p>
<h4>Tasa efectiva mensual (TEM)</h4><p>Si te dan la TEA y pagas cada mes, necesitas la mensual equivalente. <strong>No se divide entre 12</strong>: se saca la raíz doceava, porque la TEA ya trae la capitalización adentro.</p>${fo('temf')}
<p>Una TEA de 18% da una TEM de 1.18^(1/12) − 1 = 1.3888%. Si dividieras, obtendrías 1.5%, un error que infla cada cuota.</p>
<h4>TCEA: la que te conviene mirar</h4><p>Suma a la TEA las comisiones, seguros y gastos que te cobran. Para comparar dos préstamos iguales en monto y plazo, <strong>elige el de menor TCEA</strong>, aunque su TEA sea mayor.</p>

<h3>6. ¿Cómo se calcula una cuota?</h3>${fo('cuo')}
<p>La cuota fija reparte la deuda de modo que siempre pagas lo mismo, pero su composición cambia. Al inicio casi todo es interés, porque debes mucho. Al final casi todo es devolución del préstamo.</p>
${ejm('préstamo de S/ 100,000', '<p>TEA de 18%, 12 cuotas mensuales.</p><ol><li>TEM = 1.3888%</li><li>Cuota = 100,000 × 0.013888 ÷ (1 − 1.18⁻¹) = <strong>S/ 9,104.64</strong></li><li>Primer mes: interés 100,000 × 1.3888% = 1,388.84. Devuelves 9,104.64 − 1,388.84 = 7,715.80.</li><li>Segundo mes: debes 92,284.20, así que el interés baja a 1,281.68.</li></ol><p>Si además pagas S/ 30 mensuales de seguro, la TCEA sube a 18.74%.</p>')}

<h3>7. Primer contacto con el VAN y la TIR</h3>
<p>Ya sabes traer dinero al presente. El <strong>VAN</strong>, que es el mismo VPN de la Unidad 1, trae todos los flujos de un proyecto y resta la inversión. La <strong>TIR</strong> es la tasa que deja ese resultado en cero: el rendimiento propio del proyecto.</p>
${ejm('un sistema de cobranzas', '<p>Cuesta S/ 200,000 y ahorra S/ 70,000 al año durante 4 años. El costo de capital es 12%.</p><ol><li>Factor de cuatro años al 12%: (1 − 1.12⁻⁴) ÷ 0.12 = 3.0373</li><li>Valor presente: 70,000 × 3.0373 = S/ 212,614</li><li>VAN = 212,614 − 200,000 = <strong>S/ 12,614</strong>. Conviene.</li><li>La TIR es 14.96%, mayor que 12%. Coincide.</li></ol>')}
<p>Si alguna vez el VAN y la TIR te dan órdenes contrarias al comparar dos proyectos, <strong>hazle caso al VAN</strong>: mide soles, no porcentajes.</p>
${res(['Para comparar montos, llévalos a la misma fecha.', 'Hacia adelante multiplicas por (1 + i); hacia atrás divides.', 'La nominal se divide; la efectiva, nunca.', 'Para elegir un préstamo, compara la TCEA.'])}`;
PRU['2-4'] = ['En «Simple o compuesto», empieza con 3 años y verifica el ejemplo de S/ 10,000. Luego sube a 30 años.', 'En «Hoy y mañana», comprueba que S/ 50,000 en 4 años valen S/ 34,150.67.', 'En «Tu préstamo», abre el cronograma y mira cómo baja el interés cada mes.', 'En «Convertir tasas», escribe 24 y 12 capitalizaciones: debe salir 26.82%.'];
