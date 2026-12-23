TEO['6-1'] = `<h3>1. ¿Qué es el rendimiento?</h3>
<p>Compras una acción a S/ 20. Un año después vale S/ 21 y te pagó S/ 1 de dividendo. Ganaste S/ 2 sobre S/ 20: <strong>10%</strong>. Cuenta todo lo que recibes, no solo el cambio de precio.</p>
<p>Eso ya pasó. Para decidir hoy necesitas mirar adelante, y adelante no hay un número: hay varios posibles.</p>

<h3>2. Rendimiento esperado: el promedio de los futuros posibles</h3>${fo('r6e')}
${ejm('una acción y tres futuros', tb(['Escenario', 'Probabilidad', 'Rendimiento', 'Multiplicas'], [['Auge', '30%', '25%', '7.5%'], ['Normal', '50%', '10%', '5.0%'], ['Crisis', '20%', '−15%', '−3.0%'], T('Rendimiento esperado', '100%', '', '9.5%')]) + '<p>Fíjate: 9.5% no aparece en ningún escenario. Es lo que ganarías <strong>en promedio</strong> si vivieras muchas veces ese año.</p>')}

<h3>3. ¿Qué es el riesgo y cómo se mide?</h3>
${ana('Dos buses te llevan a clase. El primero tarda siempre 30 minutos. El segundo tarda 10 o 50. Los dos tardan 30 en promedio, pero para un examen solo confías en el primero. Esa diferencia es el riesgo: <strong>cuánto puede alejarse el resultado del promedio</strong>.')}
<p>La medida más usada es la <strong>desviación estándar</strong>. Parece difícil, pero son cuatro pasos:</p>${fo('r6s')}
${ejm('el riesgo de la misma acción', '<ol><li><strong>Distancia al promedio:</strong> 25 − 9.5 = 15.5; 10 − 9.5 = 0.5; −15 − 9.5 = −24.5</li><li><strong>Al cuadrado</strong>, para que lo negativo no cancele a lo positivo: 240.25; 0.25; 600.25</li><li><strong>Promedio con sus probabilidades:</strong> 0.30 × 240.25 + 0.50 × 0.25 + 0.20 × 600.25 = 192.25. Esto se llama varianza.</li><li><strong>Raíz cuadrada</strong>, para volver a porcentajes: √192.25 = <strong>13.87%</strong></li></ol><p>Se lee así: esperas 9.5%, pero es normal que el resultado se aleje unos 14 puntos hacia arriba o hacia abajo.</p>')}
<p>¿Y para comparar dos inversiones distintas? Divide el riesgo entre el rendimiento esperado: 13.87 ÷ 9.5 = <strong>1.46</strong>. Es el <strong>coeficiente de variación</strong>: cuánto riesgo soportas por cada punto que esperas ganar. Mientras menor, mejor.</p>

<h3>4. La magia de diversificar</h3>
<p>Una heladería gana 30% si hay sol y pierde 10% si llueve. Una tienda de paraguas, exactamente al revés. Cada una, sola, es una apuesta al clima.</p>
${ejm('mitad en cada una', tb(['Clima', 'Helados', 'Paraguas', 'Mitad y mitad'], [['Sol', '30%', '−10%', '10%'], ['Lluvia', '−10%', '30%', '10%'], T('Esperado', '10%', '10%', '10%'), ['Riesgo', '20%', '20%', '0%']]) + '<p>Ganas lo mismo en promedio y el riesgo desapareció. No bajaste tu rendimiento esperado: solo dejaste de depender del clima.</p>')}
<p>¿Por qué funciona? Porque cuando una cae, la otra sube. Eso lo mide la <strong>correlación</strong>:</p>
${tb(['Correlación', 'Qué significa', '¿Diversificar ayuda?'], [['+1', 'Suben y bajan siempre juntas', 'No reduce el riesgo'], ['Cerca de 0', 'Cada una va por su lado', 'Sí, bastante'], ['−1', 'Van exactamente al revés', 'Puede eliminarlo todo']], 'stack')}
<p>En la vida real casi nunca es −1. Las acciones suelen tener correlación positiva, pero menor que 1. Y eso ya basta para ganar algo.</p>${fo('r6c')}
${ejm('dos acciones', '<p>A espera 12% con riesgo de 20%. B espera 8% con riesgo de 10%. Correlación: 0.2. Pones la mitad en cada una.</p><ol><li>Rendimiento: 0.5 × 12% + 0.5 × 8% = <strong>10%</strong></li><li>Dentro de la raíz: 0.5² × 20² + 0.5² × 10² + 2 × 0.5 × 0.5 × 0.2 × 20 × 10 = 100 + 25 + 20 = 145</li><li>Riesgo: √145 = <strong>12.04%</strong></li></ol><p>El promedio simple de los riesgos era 15%. Te ahorraste casi 3 puntos de riesgo gratis.</p>')}

<h3>5. El riesgo que no se va</h3>
<p>Si sigues agregando empresas distintas, el riesgo baja, pero llega un punto en que ya no baja más. Es que hay dos tipos:</p>
${tb(['Tipo', 'Ejemplos', '¿Se elimina?'], [['Específico, o propio de cada empresa', 'Una huelga, un incendio, un mal gerente', 'Sí, diversificando'], ['Sistemático, o de mercado', 'Una recesión, una subida de tasas, una crisis política', 'No: golpea a casi todas']], 'stack')}
${ana('En una combi, si un pasajero se marea, los demás siguen bien. Eso es riesgo específico. Si la combi cae en un bache, saltan todos. Eso es riesgo sistemático, y no importa cuántos pasajeros haya.')}
<p>De aquí sale una idea poderosa: <strong>el mercado solo te paga por el riesgo que no puedes evitar.</strong> El otro era tu responsabilidad eliminarlo.</p>

<h3>6. Beta: cuánto te sacude el bache</h3>
${def('Beta (β)', 'Mide cuánto suele moverse una acción cuando se mueve el mercado completo.')}
${tb(['Beta', 'Si el mercado cae 10%, tiende a caer', 'Suele verse en'], [['0.5', '5%', 'Servicios básicos, alimentos'], ['1', '10%', 'El promedio del mercado'], ['1.5', '15%', 'Negocios muy sensibles a la economía']], 'stack')}

<h3>7. CAPM: ¿cuánto deberías exigir?</h3>
<p>Ya tienes todas las piezas. El <strong>modelo de valoración de activos de capital</strong> dice que tu rendimiento justo es la suma de dos cosas: lo que ganas por esperar y lo que mereces por el riesgo de mercado.</p>${fo('r6k')}
${ejm('¿compras esta acción?', '<p>Tasa libre 6%, prima de mercado 5%, beta 1.2. Esperas que rinda 10%.</p><ol><li>Por esperar, sin arriesgar: <strong>6%</strong></li><li>Por el riesgo: 1.2 × 5% = <strong>6%</strong></li><li>Exiges: 6% + 6% = <strong>12%</strong></li><li>Comparas: esperas 10% y deberías exigir 12%. <strong>No la compras.</strong></li></ol><p>10% suena bien, y aun así no alcanza. Por eso un rendimiento nunca se juzga solo.</p>')}
<p><strong>¿Dónde lo usarás?</strong> Ese 12% es el costo del capital propio, <em>Ke</em>. Es una de las dos piezas del <strong>WACC</strong>. En <a href="#3-3">Costo de capital y creación de valor</a> le sumarás el riesgo país, ajustarás la beta por la deuda y calcularás el WACC completo de una empresa.</p>
<p><strong>Sus límites:</strong> la beta se calcula con el pasado, la prima de mercado se estima y no todos los inversionistas diversifican. Úsalo como una guía razonada, no como una verdad exacta.</p>
${res(['Riesgo es variabilidad: se mide con la desviación estándar.', 'Diversificar reduce el riesgo si las inversiones no se mueven igual.', 'El riesgo de mercado no se elimina. La beta lo mide.', 'CAPM: tasa libre + beta × prima de mercado. Es lo mínimo que debes exigir.'])}`;
PRU['6-1'] = ['En «Helados y paraguas», pulsa «Todo a helados» y después «Mitad y mitad». El rendimiento no cambia; el riesgo sí.', 'En «Mezcla dos acciones», pulsa los tres botones de correlación y mira cómo se dobla la curva.', 'Comprueba el 12.04% del ejemplo.', 'En «CAPM», busca qué beta haría que la acción de 10% sí valiera la pena.'];

TEO['6-2'] = `<h3>1. La idea única detrás de todo</h3>
${ana('¿Cuánto pagarías por un árbol de paltas? No importa cuánto costó sembrarlo. Importa cuántas paltas dará, cuándo y qué tan seguro es que las dé. Un bono es un árbol con cosechas ya firmadas. Una acción es un árbol que puede crecer, o secarse.')}
<p>Valorar es responder tres preguntas: <strong>¿cuánto recibiré?, ¿cuándo?</strong> y <strong>¿qué rendimiento exijo por ese riesgo?</strong> Luego traes todo a hoy, como aprendiste en <a href="#2-4">Valor del dinero en el tiempo</a>.</p>

<h3>2. Las partes de un bono</h3>
${tb(['Palabra', 'Qué es', 'En el ejemplo'], [['Valor nominal', 'Lo que te devuelven al final', 'S/ 1,000'], ['Cupón', 'El interés que paga cada año, sobre el nominal', '8%, es decir S/ 80'], ['Vencimiento', 'Cuándo te devuelven el nominal', '3 años'], ['Tasa del mercado', 'Lo que hoy exigen por un bono parecido. También se llama rendimiento al vencimiento', '10%']], 'stack')}
<p>El cupón se fija al inicio y no cambia. La tasa del mercado cambia todos los días. De esa diferencia nace el precio.</p>

<h3>3. El precio de un bono, paso a paso</h3>
${ejm('cupón de 8%, y el mercado exige 10%', tb(['Año', 'Recibes', 'Divides entre', 'Vale hoy'], [['1', '80', '1.10', '72.73'], ['2', '80', '1.10² = 1.21', '66.12'], ['3', '80 + 1,000', '1.10³ = 1.331', '811.42'], T('Precio', '', '', '950.26')]) + '<p>¿Por qué menos de S/ 1,000? Porque hoy puedes comprar un bono nuevo que paga S/ 100 al año. Para que alguien quiera el tuyo, que paga S/ 80, debes dárselo más barato.</p>')}
<p>Esa serie de pagos iguales se llama <strong>anualidad</strong>, y tiene una fórmula que evita sumar uno por uno:</p>${fo('r6b')}
<p>Compruébalo: 80 × (1 − 1.10<sup>−3</sup>) ÷ 0.10 = 198.95. Más 1,000 ÷ 1.331 = 751.31. Total: <strong>S/ 950.26</strong>.</p>

<h3>4. El sube y baja: tasa y precio</h3>
${tb(['El mercado exige', 'Precio a 3 años', 'Precio a 10 años', 'Se llama'], [['6%', '1,053.46', '1,147.20', 'Sobre la par'], ['8%', '1,000.00', '1,000.00', 'A la par'], ['10%', '950.26', '877.11', 'Bajo la par']], 'stack')}
<ul><li><strong>Si sube la tasa, baja el precio.</strong> Y al revés. Siempre.</li><li><strong>Mientras más largo el bono, más se mueve.</strong> Con la misma subida, el de 3 años perdió 5% y el de 10 años, 12%. Su dinero está más lejos.</li></ul>
<p>¿Y si lo conservas hasta el final? Recibirás lo prometido, si el emisor paga. La baja de precio te golpea si necesitas vender antes.</p>

<h3>5. De los bonos a las acciones: la perpetuidad</h3>
<p>Una acción no vence. ¿Cómo se suma algo infinito? Con una fórmula sorprendentemente simple:</p>${fo('r6p')}
${ejm('un puesto que se alquila para siempre', '<p>Te da S/ 5,000 al año y exiges 10%: 5,000 ÷ 0.10 = <strong>S/ 50,000</strong>.</p><p>Compruébalo al revés: si depositas S/ 50,000 al 10%, cada año te da S/ 5,000 sin tocar el capital. Por eso alcanza para siempre.</p>')}

<h3>6. El precio de una acción: el modelo de Gordon</h3>
<p>Las empresas sanas suelen crecer, y sus dividendos con ellas. Si crecen a un ritmo constante <em>g</em>, solo se resta ese ritmo abajo:</p>${fo('r6g')}
${ejm('¿es cara o barata a S/ 24?', '<p>La empresa acaba de pagar S/ 2 por acción, crece 4% al año y tú exiges 12%. Ese 12% puede salir del <a href="#6-1">CAPM</a>.</p><ol><li>Dividendo del próximo año: 2 × 1.04 = <strong>S/ 2.08</strong></li><li>Resta: 12% − 4% = <strong>8%</strong></li><li>Valor: 2.08 ÷ 0.08 = <strong>S/ 26</strong></li></ol><p>En la bolsa cuesta S/ 24. Según tus supuestos, vale S/ 2 más.</p>')}
<p><strong>¿Y si te equivocaste en el crecimiento?</strong> Con 3% vale S/ 22.89. Con 5%, S/ 30. Un solo punto cambia tu decisión. Presenta siempre un rango, no un número.</p>

<h3>7. El atajo de los múltiplos: el PER</h3>
<p>Muchas empresas no pagan dividendos. Entonces se compara con empresas parecidas usando el <strong>PER</strong>: precio de la acción ÷ utilidad por acción.</p>
${ejm('una comparación', '<p>Empresas parecidas se venden a 11 veces su utilidad. La tuya gana S/ 2.50 por acción: 11 × 2.50 = <strong>S/ 27.50</strong>.</p><p>Es rápido y útil para verificar. Pero si todo el sector está caro, tu respuesta también saldrá cara.</p>')}

<h3>8. Bono y acción, lado a lado</h3>
${tb(['', 'Bono', 'Acción'], [['¿Qué recibes?', 'Cupones y nominal, pactados', 'Dividendos, sin promesa'], ['¿Hasta cuándo?', 'Hasta el vencimiento', 'Sin fecha final'], ['¿Con qué tasa descuentas?', 'La que exige el mercado', 'La que exiges tú, por ejemplo con el CAPM'], ['¿Qué lo mueve más?', 'Las tasas de interés', 'El crecimiento esperado y el riesgo'], ['¿Qué tan exacto es?', 'Bastante, si el emisor paga', 'Depende de tus supuestos']], 'stack')}
${res(['Valor es lo que recibirás, traído a hoy.', 'Tasa y precio de un bono van al revés. A más plazo, más movimiento.', 'Perpetuidad: pago ÷ tasa. Con crecimiento: próximo dividendo ÷ (k − g).', 'Precio es lo que pagas. Valor es lo que recibes, según tus supuestos.'])}`;
PRU['6-2'] = ['Con el bono inicial, verifica el precio de S/ 950.26 fila por fila.', 'Pulsa «Tasa igual al cupón». ¿Por qué el precio es exactamente S/ 1,000?', 'Pulsa «Bono a 10 años» y observa cuánto más cae.', 'En la acción, pulsa «Crece más» y compara con el ejemplo de S/ 26.', 'Termina con «¿Sube o baja el precio?».'];

TEO['6-3'] = `<h3>1. Evaluar es comparar con tu alternativa</h3>
<p>Rosa tiene una juguería y dos ideas: un <strong>carrito</strong> de jugos o un segundo <strong>local</strong>. Solo puede hacer una, así que son proyectos <strong>excluyentes</strong>. Si no hiciera ninguna, su dinero le rendiría 10% en algo de riesgo parecido. Esa es su valla.</p>
${tb(['Año', 'Carrito', 'Local'], [['0', '−10,000', '−50,000'], ['1', '5,000', '15,000'], ['2', '5,000', '20,000'], ['3', '5,000', '35,000']])}
<p>Llamemos a tres jueces. Cada uno hace una sola pregunta.</p>

<h3>2. Juez 1, el PRI: ¿cuándo recupero mi dinero?</h3>${fo('r6r')}
${ejm('los dos proyectos', '<ol><li><strong>Carrito:</strong> 5,000 + 5,000 = 10,000. Recupera en <strong>2 años</strong>.</li><li><strong>Local:</strong> en 2 años juntó 35,000 y le faltan 15,000. El tercer año recibe 35,000: 15,000 ÷ 35,000 = 0.43. Recupera en <strong>2.43 años</strong>.</li></ol><p>Gana el carrito.</p>')}
<p>Es fácil y ayuda cuando te preocupa quedarte sin caja. Pero tiene dos puntos ciegos:</p>
<ul><li><strong>No ve lo que pasa después.</strong> Un negocio que recupera en 2 años y muere le parece mejor que uno que recupera en 3 y dura veinte.</li><li><strong>Trata igual el dinero de hoy y el de mañana.</strong> Se corrige descontando los flujos: es el <em>PRI descontado</em>. El carrito pasa de 2 a 2.35 años.</li></ul>

<h3>3. Juez 2, la TIR: ¿qué tan rápido rinde?</h3>
${def('TIR', 'La tasa que hace que el VAN sea cero. Es el rendimiento anual que da el proyecto mientras el dinero está dentro.')}
<p>Se busca probando tasas, o con la función TIR de una hoja de cálculo. <strong>Regla:</strong> acepta si supera lo que exiges. Aquí: carrito <strong>23.4%</strong>, local <strong>16.2%</strong>. Los dos pasan la valla del 10% y vuelve a ganar el carrito.</p>
<p>Su punto ciego: <strong>no ve el tamaño.</strong></p>
${ana('¿Prefieres ganar 100% sobre S/ 10 o 20% sobre S/ 10,000? Lo primero suena increíble y te deja S/ 10. Lo segundo te deja S/ 2,000. La TIR elegiría lo primero.')}
<p>Otro cuidado: si los flujos cambian de signo más de una vez, puede haber varias TIR, o ninguna.</p>

<h3>4. Juez 3, el VAN: ¿cuánto valor crea?</h3>
<p>El <strong>VAN</strong>, que en otras lecciones llamamos VPN, trae todo a hoy y resta la inversión. Lo que sobra es riqueza nueva, <em>después</em> de darte el 10% que exigías.</p>
${ejm('los dos proyectos', tb(['Año', 'Carrito hoy', 'Local hoy'], [['0', '−10,000', '−50,000'], ['1', '4,545', '13,636'], ['2', '4,132', '16,529'], ['3', '3,757', '26,296'], T('VAN', '2,434', '6,461')]) + '<p>Gana el local, con más del doble de valor.</p>')}

<h3>5. Cuando los jueces no están de acuerdo</h3>
${tb(['Juez', 'Carrito', 'Local', 'Vota por'], [['PRI', '2 años', '2.43 años', 'Carrito'], ['TIR', '23.4%', '16.2%', 'Carrito'], ['VAN', 'S/ 2,434', 'S/ 6,461', 'Local']], 'stack')}
<p>Van dos contra uno. ¿Gana el carrito? <strong>No.</strong> No es una votación. Rosa no come porcentajes ni meses: se lleva soles. <strong>Entre proyectos excluyentes manda el VAN.</strong></p>
<h4>La prueba que convence: los S/ 40,000 adicionales</h4>
<p>El local cuesta S/ 40,000 más. ¿Valen la pena? Resta los flujos: −40,000, +10,000, +15,000, +30,000. Esa diferencia rinde <strong>14.7%</strong>, más que el 10% exigido, y crea S/ 4,027. Es decir: el local es como tener el carrito <em>y</em> además un segundo proyecto bueno.</p>
<p>Si Rosa exigiera más de 14.7%, ganaría el carrito. Por eso la tasa importa tanto.</p>
<h4>¿Y si no son excluyentes?</h4>
<p>Si puede hacer los dos y le alcanza el dinero, hace los dos: ambos tienen VAN positivo. Ahí los tres jueces suelen coincidir.</p>

<h3>6. De dónde salen los flujos</h3>
<p>Hasta aquí te los di hechos. En el trabajo tendrás que construirlos, y es donde más se falla. Una pregunta resuelve casi todo: <strong>¿este dinero cambia si hago el proyecto?</strong></p>
${tb(['Situación', 'Qué haces', 'Por qué'], [['Ya pagaste un estudio', 'Lo ignoras', 'Costo hundido: no vuelve'], ['Usarás un local que alquilabas', 'Restas ese alquiler', 'Costo de oportunidad'], ['Tu nuevo producto le quita ventas al antiguo', 'Las restas', 'El proyecto las provoca'], ['Necesitarás inventario', 'Lo restas al inicio y lo sumas al final', 'Capital de trabajo'], ['Pagarás intereses', 'No los incluyes', 'Ya están en el WACC'], ['Depreciación', 'La restas para el impuesto y la sumas de vuelta', 'No sale dinero, pero ahorra impuesto']], 'stack')}${fo('r6f')}
${ejm('una máquina de S/ 60,000', '<p>Dura 3 años y se deprecia 20,000 al año. Vende 80,000, gasta 45,000 en efectivo y necesita 10,000 de capital de trabajo. Impuesto: 29.5%. Exige 12%.</p><ol><li>Utilidad operativa: 80,000 − 45,000 − 20,000 = 15,000</li><li>Después de impuesto: 15,000 × 0.705 = 10,575</li><li>Más depreciación: 10,575 + 20,000 = <strong>30,575 cada año</strong></li><li>Año 0: −60,000 − 10,000 = <strong>−70,000</strong></li><li>Año 3: 30,575 + 10,000 recuperados = <strong>40,575</strong></li><li>VAN al 12%: <strong>S/ 10,554</strong>. Se acepta.</li></ol>')}

<h3>7. ¿Y si me equivoco?</h3>
<p>Los flujos son estimaciones. Antes de decidir, cambia un dato a la vez: ¿qué pasa si vendo 10% menos? Eso es <strong>análisis de sensibilidad</strong>. En la máquina, vender 10% menos quita 8,000 × 0.705 = S/ 5,640 cada año, unos S/ 13,546 de VAN. Pasaría de +10,554 a <strong>−2,993</strong>. Ahora sabes qué debes cuidar: las ventas.</p>
${res(['PRI: cuándo recuperas. TIR: qué tan rápido rinde. VAN: cuánto valor crea.', 'Entre proyectos excluyentes, elige el mayor VAN.', 'Solo entran los flujos que cambian por el proyecto.', 'Prueba qué dato puede tumbar tu decisión.'])}`;
PRU['6-3'] = ['En «Los tres jueces», pulsa «El local» y «El carrito» y compara con la tabla de la teoría.', 'Pulsa «Uno que no conviene»: recupera todo en 2 años. ¿Qué dice el VAN?', 'En «Carrito contra local», sube la tasa hasta que cambie el ganador.', 'Clasifica qué entra al flujo. Los intereses son la trampa más común.'];

TEO['6-4'] = `<h3>1. Un taller lleno de pedidos y sin dinero</h3>
<p>Marcos tiene un taller de polos. Vende cada mes más y sus productos dejan ganancia. Pero compra la tela hoy, paga a sus costureras cada quincena y sus clientes le pagan un mes después. En febrero no le alcanza para la planilla. ¿Quebró? No: le faltó <strong>calendario</strong>.</p>
${def('Presupuesto de efectivo', 'Plan que muestra, mes a mes, cuánto dinero entrará, cuánto saldrá y con cuánto terminarás. También se llama presupuesto de caja.')}
<p>El estado de resultados te dice si ganas. Este te dice si <strong>llegas a fin de mes</strong>.</p>

<h3>2. Paso uno: convierte ventas en cobros</h3>
<p>Es el paso más importante. Marcos cobra 40% al contado y 60% al mes siguiente.</p>
${ejm('los cobros de Marcos', tb(['', 'Diciembre', 'Enero', 'Febrero', 'Marzo'], [['Ventas', '20,000', '30,000', '40,000', '50,000'], ['40% de este mes', '', '12,000', '16,000', '20,000'], ['60% del mes anterior', '', '12,000', '18,000', '24,000'], T('Cobros', '', '24,000', '34,000', '44,000')]) + '<p>En febrero vendió 40,000 y solo cobró 34,000. Mientras más crece, más grande es esa distancia.</p>')}

<h3>3. Paso dos: ordena los pagos por la fecha en que salen</h3>
<ul><li>Proveedores, según el plazo que te dan.</li><li>Planilla, gratificaciones de julio y diciembre, y CTS de mayo y noviembre.</li><li>IGV e impuesto a la renta, en el mes en que se pagan.</li><li>Cuotas de préstamos completas: interés <strong>y</strong> capital.</li><li>Compras de máquinas y reparto de dividendos.</li></ul>
<p><strong>Lo que no va:</strong> depreciación, estimaciones de cobranza dudosa y cualquier gasto que no mueva dinero.</p>

<h3>4. Paso tres: arma el cuadro</h3>${fo('r6q')}
${ejm('el presupuesto de Marcos', tb(['', 'Enero', 'Febrero', 'Marzo'], [['Saldo inicial', '10,000', '4,000', '−4,000'], ['+ Cobros', '24,000', '34,000', '44,000'], ['− Pagos', '30,000', '42,000', '38,000'], T('Saldo final', '4,000', '−4,000', '2,000'), ['Mínimo deseado', '5,000', '5,000', '5,000'], ['Le falta', '1,000', '9,000', '3,000']]) + '<p>La necesidad máxima es de <strong>S/ 9,000 en febrero</strong>. Y baja en marzo: es temporal. Marcos lo sabe desde diciembre y tiene dos meses para actuar.</p>')}
<p><strong>¿Por qué un mínimo?</strong> Porque los clientes se atrasan y las máquinas se malogran. Es tu colchón.</p>

<h3>5. ¿Qué hacer con el faltante?</h3>
<p>Primero, lo que no cuesta intereses. Después, lo que sí:</p>
<ol><li>Cobrar antes: pedir un adelanto o dar un pequeño descuento por pronto pago.</li><li>Pagar después: negociar plazo con proveedores.</li><li>Postergar compras que pueden esperar.</li><li>Financiar: línea de crédito, préstamo o <strong>factoring</strong>.</li></ol>
<p>Si el faltante aparece <strong>todos</strong> los meses y crece, el problema no es de calendario. Falta capital o el negocio pierde dinero, y un préstamo corto solo lo esconde.</p>

<h3>6. Factoring: cobra hoy lo que te pagarán después</h3>
${ana('Tienes una entrada para un concierto dentro de dos meses, pero necesitas dinero hoy. Alguien te la compra por un poco menos. Tú resuelves tu apuro y esa persona gana la diferencia por esperar. La factura es la entrada.')}
<p>Participan tres: <strong>tú</strong>, que vendiste; <strong>tu cliente</strong>, que debe pagar; y la <strong>empresa de factoring o banco</strong>, que te adelanta el dinero.</p>${fo('r6t')}
${ejm('una factura de S/ 40,000 a 60 días', '<p>Marcos vendió uniformes a un colegio. Le adelantan 90%, con tasa de 1.5% mensual y S/ 200 de comisión.</p><ol><li>Adelanto: 40,000 × 90% = 36,000</li><li>Descuento: 36,000 × 1.5% × 2 meses = 1,080</li><li>Recibe hoy: 36,000 − 1,080 − 200 = <strong>S/ 34,720</strong></li><li>Cuando el colegio pague, recibe los 4,000 restantes.</li></ol><p><strong>¿Cuánto le costó?</strong> S/ 1,280 por 60 días. Sobre lo que recibió: 1,280 ÷ 34,720 = 3.69%. Llevado a un año: 1.0369⁶ − 1 = <strong>24.3%</strong>. Así puedes compararlo con la TCEA de un préstamo.</p>')}

<h3>7. ¿Y si el cliente no paga?</h3>
${tb(['Tipo', '¿Quién asume el riesgo?', 'Costo'], [['Con recurso', 'Tú: debes devolver el adelanto', 'Suele ser menor'], ['Sin recurso', 'La empresa de factoring', 'Suele ser mayor']], 'stack')}
<p>La tasa depende sobre todo de <strong>tu cliente</strong>, porque él pagará. Por eso un negocio pequeño que le vende a una empresa grande puede conseguir una tasa mejor que con un préstamo a su propio nombre. Contablemente también importa: si conservas el riesgo, normalmente la factura sigue en tu balance y el adelanto se registra como deuda.</p>

<h3>8. En el Perú: la factura negociable</h3>
<p>La Ley 29623 permite que una factura se convierta en un título que se puede transferir. Se registra en CAVALI, y así se evita que la misma factura se venda dos veces.</p>
<ul><li>Tu cliente tiene <strong>ocho días</strong> para dar su conformidad o reclamar. Si no dice nada, se presume conforme.</li><li>Una factura conforme y registrada puede cobrarse por la vía judicial rápida, llamada ejecutiva, si cumple los requisitos de la ley.</li></ul>
${of('Entre enero y octubre de 2026 se negociaron facturas por S/ 48,431 millones: más de 1.83 millones de facturas.', 'Produce, en El Peruano', 'https://elperuano.pe/noticia/309993-facturas-negociables-movilizaron-s-48431-millones-entre-enero-y-octubre-de-2026')}
<p>Fuente del registro y del plazo: <a href="https://www.viabcp.com/blog-bcp/que-es-cavali">BCP, diciembre de 2026</a>. Confirma con tu proveedor de factoring cómo se cuentan los días, porque las guías no siempre coinciden.</p>
<p>Antes de vender una factura, compara al menos tres ofertas, pregunta si es con recurso y pide el costo total en soles.</p>
${res(['Vender no es cobrar: primero convierte ventas en cobros.', 'El presupuesto muestra cuánto falta y en qué mes.', 'Factoring adelanta dinero ya ganado. No arregla un negocio que pierde.', 'Suma descuento y comisión para conocer el costo real.'])}`;
PRU['6-4'] = ['Pulsa «El ejemplo» y verifica los S/ 9,000 de febrero.', 'Pulsa «Cobras más al contado». ¿Sigue faltando dinero?', 'Pulsa «Todo a crédito» y mira cuánto necesitarías.', 'En el factoring, pulsa «Factura pequeña»: la comisión dispara el costo anual.', 'Clasifica qué entra al presupuesto. La depreciación nunca.'];
