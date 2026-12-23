TEO['5-1'] = `<h3>1. ¿Qué es un instrumento financiero?</h3>
<p>Le prestas S/ 100 a tu primo y él firma un papel que dice «te devolveré S/ 110 en un mes». Ese papel ya es un instrumento financiero: un acuerdo que te da derecho a recibir dinero y a él lo obliga a pagarlo.</p>
${def('Instrumento financiero', 'Contrato que crea un activo financiero para una parte y, para la otra, una deuda o una participación en el patrimonio.')}
<p>Los que se negocian en los mercados son lo mismo, con mejores reglas. Aunque hay cientos de nombres, todos caben en <strong>cuatro familias</strong>.</p>
${ana('Tu vecina abre una panadería y te propone cuatro cosas. Prestarle dinero: <strong>deuda</strong>. Ser su socio: <strong>patrimonio</strong>. Dar tu dinero a alguien que invierte en veinte negocios del barrio: <strong>fondo</strong>. O acordar hoy a cuánto te venderá el pan en diciembre: <strong>derivado</strong>.')}

<h3>2. Instrumentos de deuda: prestas y te deben</h3>
<p>Entregas dinero hoy y te prometen devolverlo con intereses. Sabes desde el inicio cuánto deberías cobrar. Por eso se les llama también de <strong>renta fija</strong>.</p>
${tb(['Instrumento', 'A quién le prestas', 'Plazo', 'Para recordar'], [['Depósito a plazo', 'Al banco o caja', 'Meses o pocos años', 'Lo cubre el seguro de depósitos hasta su tope'], ['Letra del Tesoro', 'Al Estado', 'Hasta un año', 'Se compra con descuento: pagas 97 y te devuelven 100'], ['Papel comercial', 'A una empresa', 'Hasta un año', 'Sirve para cubrir capital de trabajo'], ['Bono soberano', 'Al Estado', 'Varios años', 'Paga cupones y devuelve el principal al final'], ['Bono corporativo', 'A una empresa', 'Varios años', 'Suele pagar más que el soberano, porque arriesgas más']], 'stack')}
<p><strong>¿Qué arriesgas?</strong> Que el emisor no pague, y que el precio baje si necesitas vender antes de tiempo. Recuerda: si suben las tasas del mercado, los bonos ya emitidos valen menos.</p>

<h3>3. Instrumentos de patrimonio: eres dueño</h3>
<p>Una <strong>acción</strong> es una parte de una empresa. Si tiene un millón de acciones y compras mil, eres dueño de 0.1%. Ganas por dos caminos:</p>
<ol><li><strong>Dividendos:</strong> la parte de la utilidad que se decide repartir.</li><li><strong>Ganancia de capital:</strong> vender la acción más cara de lo que la compraste.</li></ol>
<p>Nada está prometido. Si va mal, no hay dividendos y el precio cae. Y si la empresa quiebra, cobras después de trabajadores, bancos y bonistas. Por eso es <strong>renta variable</strong>.</p>
${ejm('el mismo dinero en dos lugares', '<p>Pones S/ 10,000 en un bono con cupón de 7% y S/ 10,000 en una acción de la misma empresa.</p>' + tb(['Año', 'Bono', 'Acción'], [['Bueno: la acción sube 25% y paga 4%', '+700', '+2,900'], ['Flojo: la acción cae 15%, sin dividendo', '+700', '−1,500']]) + '<p>El bonista gana lo mismo mientras la empresa pueda pagar. El accionista vive los altibajos.</p>')}

<h3>4. Fondos: inviertes acompañado</h3>
<p>Con S/ 500 no puedes comprar bonos de veinte empresas. Un <strong>fondo mutuo</strong> junta el dinero de miles de personas y un gestor lo reparte en muchos instrumentos. Tú compras <strong>cuotas</strong>. Un <strong>ETF</strong> es un fondo cuyas cuotas se compran y venden en la bolsa como una acción, y muchas veces copia un índice.</p>
<p>La ventaja es la <strong>diversificación</strong>: si una empresa falla, las otras amortiguan. Las desventajas: cobra comisiones y puede perder valor. <strong>No es un depósito y el seguro de depósitos no lo cubre.</strong></p>

<h3>5. Derivados: pactas sobre el precio de otra cosa</h3>
${def('Derivado', 'Contrato cuyo valor depende del precio de otro activo, llamado subyacente: el dólar, el cobre, una acción, una tasa de interés.')}
<p>Aquí no prestas ni te vuelves dueño. Acuerdas una operación futura o un intercambio de pagos. Hay cuatro clásicos y cada uno tiene su propia lección:</p>
${tb(['Derivado', 'En una frase'], [['Forward', 'Fijo hoy el precio de una compra futura, a mi medida'], ['Futuro', 'Lo mismo, pero en bolsa y con garantía diaria'], ['Opción', 'Pago una prima para poder elegir'], ['Swap', 'Cambio mis pagos por los tuyos']], 'stack')}

<h3>6. ¿Cómo comparar instrumentos?</h3>
<p>Antes de comprar cualquiera, hazte cuatro preguntas:</p>
<ol><li><strong>¿Cuánto puedo ganar?</strong> Rendimiento esperado, después de comisiones e impuestos.</li><li><strong>¿Cuánto puedo perder?</strong> ¿Una parte, todo o más de lo que puse?</li><li><strong>¿Qué tan rápido lo vuelvo efectivo?</strong> Eso es liquidez.</li><li><strong>¿Quién me responde?</strong> El banco, una empresa, el Estado o nadie.</li></ol>
<p>No existe el instrumento de alto rendimiento, sin riesgo y siempre disponible. Si alguien te lo ofrece, desconfía.</p>
${res(['Deuda: te deben. Patrimonio: eres dueño. Fondo: inviertes acompañado. Derivado: depende de otro precio.', 'Renta fija significa pago pactado, no ausencia de riesgo.', 'El accionista cobra al final, por eso exige más.', 'Más rendimiento casi siempre significa más riesgo.'])}`;
PRU['5-1'] = ['Clasifica los ocho instrumentos. Si dudas, vuelve al ejemplo de la panadería.', 'En «Bono o acción», pulsa «Buen año» y luego «Año flojo». Solo uno de los dos cambia.', 'Pulsa «Quiebra» y observa quién pierde más.'];

TEO['5-2'] = `<h3>1. Antes de empezar: el vocabulario de los derivados</h3>
<p>Los derivados parecen difíciles por sus palabras, no por sus ideas. Aprende estas seis y todo lo demás será más fácil:</p>
${tb(['Palabra', 'Qué significa', 'En nuestro ejemplo'], [['Subyacente', 'La cosa de cuyo precio depende el contrato', 'El dólar'], ['Precio pactado', 'El que acuerdas hoy', 'S/ 3.52'], ['Vencimiento', 'El día en que se cumple', 'Dentro de 90 días'], ['Nocional', 'La cantidad sobre la que se calcula', 'US$ 50,000'], ['Posición larga', 'Eres quien compra: ganas si el precio sube', 'El importador'], ['Posición corta', 'Eres quien vende: ganas si el precio baja', 'El exportador']], 'stack')}
<h4>¿Para qué se usan?</h4>
<ul><li><strong>Cobertura:</strong> ya tienes un riesgo y quieres quitártelo. Es el uso principal en las empresas.</li><li><strong>Especulación:</strong> no tienes el riesgo y lo tomas, apostando a que el precio se moverá a tu favor.</li><li><strong>Arbitraje:</strong> aprovechas dos precios distintos para lo mismo, casi sin riesgo.</li></ul>
<p>El mismo contrato puede ser prudente o peligroso. Depende de quién lo usa y para qué.</p>
<h4>¿Dónde se negocian?</h4>
<p>En <strong>bolsas</strong> internacionales, con contratos estándar, o <strong>directamente entre dos partes</strong>, lo que se conoce como mercado OTC (<em>over the counter</em>). El forward pertenece al segundo grupo.</p>

<h3>2. El problema: no sabes a cuánto estará el dólar</h3>
<p>Marcos importa zapatillas. Hoy las recibe y en 90 días debe pagar US$ 50,000. Él vende en soles. Con el dólar en S/ 3.50 son S/ 175,000, y puso sus precios con ese número. ¿Y si sube a S/ 3.80? Pagaría S/ 190,000 y su ganancia desaparecería.</p>

<h3>3. La solución: fijar el precio hoy</h3>
${def('Forward', 'Acuerdo privado entre dos partes para comprar o vender algo en una fecha futura, a un precio que se fija hoy. Obliga a ambas.')}
<p>Marcos va a su banco y pactan: «en 90 días te compro US$ 50,000 a S/ 3.52». Hoy no paga los dólares. Solo firma. Desde ese momento sabe que pagará 50,000 × 3.52 = <strong>S/ 176,000</strong>, pase lo que pase.</p>
${ana('Tu prima se casa en diciembre y hoy acuerdas con la señora de los tamales: cien tamales a S/ 5 cada uno, para esa fecha. Si en diciembre todos cobran S/ 8, igual pagas S/ 5. Si todos cobran S/ 3, igual pagas S/ 5. Ambas duermen tranquilas. Eso es un forward.')}

<h3>4. ¿Quién gana y quién pierde?</h3>${fo('fwr')}
${ejm('tres finales posibles', tb(['Dólar en 90 días', 'Sin forward', 'Con forward', 'Resultado del forward'], [['S/ 3.80', '190,000', '176,000', '+14,000'], ['S/ 3.52', '176,000', '176,000', '0'], ['S/ 3.30', '165,000', '176,000', '−11,000']]) + '<p>Cálculo de la primera fila: (3.80 − 3.52) × 50,000 = S/ 14,000 a favor de Marcos. El banco pierde exactamente lo mismo.</p>')}
<p>Mira la última fila. ¿Marcos se equivocó? <strong>No.</strong> Él no quería ganar con el dólar: quería vender zapatillas con un costo conocido. El forward «perdió» S/ 11,000, pero sus dólares también costaban menos. Una cobertura se juzga junto con lo que protege.</p>

<h3>5. El exportador: la misma idea al revés</h3>
<p>Lucía exporta palta y cobrará US$ 80,000 en 60 días. Su miedo es que el dólar <strong>baje</strong>. Ella <strong>vende</strong> dólares a futuro a S/ 3.50 y asegura S/ 280,000. Si el dólar cae a S/ 3.30, el forward le da (3.50 − 3.30) × 80,000 = S/ 16,000.</p>
<p>Regla fácil: <strong>si vas a pagar dólares, los compras a futuro. Si vas a cobrarlos, los vendes a futuro.</strong></p>

<h3>6. Con entrega y sin entrega</h3>
<ul><li><strong>Con entrega</strong> (<em>delivery</em>): el día pactado entregas los soles y recibes los dólares.</li><li><strong>Sin entrega</strong> (<em>non-delivery forward</em> o NDF): nadie entrega dólares. Se compara el precio pactado con el del mercado y se paga solo la diferencia.</li></ul>
<p>En un NDF con dólar final de S/ 3.80, el banco le paga a Marcos S/ 14,000. Él compra sus dólares en el mercado por S/ 190,000. En neto: S/ 176,000. Llega al mismo lugar.</p>

<h3>7. ¿Cómo se calcula el precio forward?</h3>
<p>Mucha gente cree que es lo que el banco piensa que valdrá el dólar. <strong>No es un pronóstico.</strong> Sale de una comparación: con S/ 3.50 puedes hacer dos cosas durante 90 días.</p>
<ol><li>Dejarlos en soles, ganando 6% al año.</li><li>Comprar US$ 1 y dejarlo en dólares, ganando 4% al año.</li></ol>
<p>Si un camino diera más que el otro, todos lo tomarían. El precio forward es el que los iguala.</p>${fo('fwd')}
${ejm('el cálculo', '<ol><li>En soles: 3.50 × 1.06^(90/360) = 3.50 × 1.014674 = S/ 3.5514</li><li>En dólares: 1 × 1.04^(90/360) = US$ 1.009853</li><li>Forward: 3.5514 ÷ 1.009853 = <strong>S/ 3.5167</strong></li></ol><p>El banco le cotizó 3.52 a Marcos: el precio teórico más un pequeño margen.</p>')}

<h3>8. Los riesgos del forward</h3>
<ul><li><strong>Riesgo de contraparte:</strong> que la otra parte no cumpla. Por eso el banco evalúa al cliente y puede pedir garantías.</li><li><strong>No hay marcha atrás:</strong> si el embarque se cancela, el forward sigue vivo.</li><li><strong>Poca liquidez:</strong> está hecho a tu medida, así que no es fácil pasárselo a otro.</li></ul>
<h3>9. En el Perú</h3>
<p>El dólar se negocia al contado y también mediante derivados, y el forward es el favorito. Lo usan importadores, exportadores, mineras y AFP. Los bancos que los ofrecen están supervisados por la SBS.</p>
${of('Los forwards son los derivados de moneda más negociados en el mercado peruano.', 'BCRP, Reporte de Estabilidad Financiera, noviembre de 2014', 'https://www.bcrp.gob.pe/docs/Publicaciones/Reporte-Estabilidad-Financiera/2014/Noviembre/ref-noviembre-2014-recuadro-7.pdf')}
${of('El reglamento vigente de derivados para las empresas del sistema financiero es la Resolución SBS 2665-2025, alineada con las NIIF 9 y 13.', 'Boletín de la SBS', 'https://www.sbs.gob.pe/boletin/detalleboletin/idbulletin/3371')}
<p><strong>¿Cómo se registra?</strong> Según la NIIF 9, un derivado se mide a valor razonable y sus cambios van a la utilidad. Hay una contabilidad de coberturas, opcional y con requisitos, para que el resultado del derivado aparezca junto con lo que protege.</p>
${res(['Un derivado vale según el precio de otra cosa: el subyacente.', 'Forward: fijas hoy el precio de mañana y ambas partes quedan obligadas.', 'Pagarás dólares: compras a futuro. Cobrarás dólares: vendes a futuro.', 'El precio forward sale de las tasas de interés, no de una predicción.'])}`;
PRU['5-2'] = ['En «El importador», pulsa «El dólar sube» y comprueba los S/ 14,000 de Marcos.', 'Pulsa «El dólar baja». El forward pierde, pero la barra de lo que pagas no se mueve: esa es la certeza.', 'En «El exportador», observa que la línea se inclina al revés.', 'En la última pestaña, iguala las dos tasas. ¿Qué pasa con el precio forward?'];

TEO['5-3'] = `<h3>1. El problema del forward</h3>
<p>El forward es cómodo, pero tiene dos debilidades. Si la otra parte quiebra, te quedas sin protección. Y si cambias de idea, no es fácil salir. Los futuros nacieron para resolver ambas cosas.</p>
${def('Futuro', 'Contrato estandarizado para comprar o vender un activo en una fecha futura a un precio fijado hoy, que se negocia en una bolsa y se liquida cada día.')}
${ana('Un forward es un terno hecho por tu sastre: calza perfecto, pero nadie más lo quiere. Un futuro es un terno de tienda: viene en tallas fijas, quizá no calce exacto, pero lo compras y lo vuelves a vender cuando quieras.')}
<p>Que sea <strong>estándar</strong> significa que la bolsa decide el tamaño, la calidad y las fechas. Tú solo eliges cuántos contratos y a qué precio.</p>
${of('El contrato de cobre de COMEX equivale a 25,000 libras y se cotiza en dólares por libra.', 'CME Group', 'https://www.cmegroup.com/education/lessons/copper-product-overview.html')}

<h3>2. La cámara de compensación: el árbitro</h3>
<p>Entre quien compra y quien vende se coloca una institución: la <strong>cámara de compensación</strong>. Se vuelve vendedora para el comprador y compradora para el vendedor. Ya no dependes de un desconocido.</p>
<p>¿Cómo evita ella quedarse con las deudas ajenas? Con dos herramientas: <strong>garantías</strong> y <strong>cuentas claras todos los días</strong>.</p>

<h3>3. La garantía o margen</h3>
<ul><li><strong>Garantía inicial:</strong> lo que depositas para entrar. No es el precio ni un gasto: es un respaldo que te devuelven si no pierdes.</li><li><strong>Garantía de mantenimiento:</strong> el mínimo que debe quedar en tu cuenta.</li><li><strong>Llamada de margen:</strong> el aviso de que bajaste del mínimo. Debes reponer hasta el nivel <strong>inicial</strong>. Si no lo haces, cierran tu posición.</li></ul>
${ana('Alquilas un departamento y dejas una garantía. Si rompes algo, el dueño la usa y te pide completarla de nuevo. En los futuros pasa igual, pero la revisión es todos los días.')}

<h3>4. La liquidación diaria, paso a paso</h3>
<p>En el forward esperas hasta el final para saber cómo te fue. En el futuro, cada tarde la bolsa publica un precio y tu cuenta sube o baja ese mismo día.</p>${fo('fut')}
${ejm('tres días con el cobre', `<p>Una fábrica de cables necesitará cobre y teme que suba. Compra <strong>un</strong> futuro de 25,000 libras a US$ 4.00. Deja US$ 6,000 de garantía inicial y el mínimo es US$ 5,000. Son cifras ficticias.</p>
${tb(['Día', 'Precio', 'Ajuste', 'Repone', 'Cuenta'], [['Inicio', '4.00', '—', '—', '6,000'], ['1', '3.97', '−750', '—', '5,250'], ['2', '3.95', '−500', '1,250', '6,000'], ['3', '4.02', '+1,750', '—', '7,750']])}
<ol><li><strong>Día 1:</strong> (3.97 − 4.00) × 25,000 = −750. Quedan 5,250, por encima del mínimo. No pasa nada.</li><li><strong>Día 2:</strong> (3.95 − 3.97) × 25,000 = −500. Quedan 4,750, menos de 5,000. <strong>Llamada de margen:</strong> repone 1,250 para volver a 6,000.</li><li><strong>Día 3:</strong> (4.02 − 3.95) × 25,000 = +1,750. Tiene 7,750.</li></ol>
<p><strong>Comprobación:</strong> puso 6,000 + 1,250 = 7,250 y tiene 7,750. Ganó US$ 500. Es lo mismo que (4.02 − 4.00) × 25,000.</p>`)}

<h3>5. ¿Cómo protege a la fábrica?</h3>
<p>Supón que en marzo el cobre está en US$ 4.40. La fábrica compra el metal más caro: 25,000 × 0.40 = US$ 10,000 de más. Pero su futuro ganó esos mismos US$ 10,000. En total, el cobre le costó US$ 4.00 por libra.</p>
<p>Una mina haría lo contrario: teme que el precio <strong>baje</strong>, así que <strong>vende</strong> futuros.</p>
<p>Casi nadie espera a recibir el metal. Antes del vencimiento se hace la operación contraria: quien compró, vende. Las dos posiciones se anulan y queda solo la ganancia o la pérdida.</p>

<h3>6. Apalancamiento: el arma de doble filo</h3>
<p>Con US$ 6,000 controlas cobre por 25,000 × 4.00 = US$ 100,000. Eso se llama <strong>apalancamiento</strong>, y multiplica todo:</p>
${tb(['El cobre se mueve', 'Tu resultado', 'Sobre tus US$ 6,000'], [['+3%', '+3,000', '+50%'], ['−3%', '−3,000', '−50%'], ['−6%', '−6,000', '−100%'], ['−10%', '−10,000', '−167%']])}
<p>La última fila asusta con razón: <strong>puedes perder más de lo que depositaste</strong>. Para la fábrica, que tiene el riesgo contrario, el futuro es un escudo. Para quien solo apuesta, es una forma rápida de perder dinero.</p>

<h3>7. Forward y futuro, lado a lado</h3>
${tb(['', 'Forward', 'Futuro'], [['¿Dónde?', 'Entre dos partes (OTC)', 'En una bolsa'], ['Tamaño y fecha', 'A tu medida', 'Fijados por la bolsa'], ['¿Cuándo se paga?', 'Al vencimiento', 'Cada día'], ['Garantía', 'Depende de lo que pacten', 'Obligatoria'], ['Si la otra parte falla', 'El riesgo es tuyo', 'Responde la cámara de compensación'], ['¿Puedo salir antes?', 'Es difícil', 'Es fácil'], ['Le sirve a', 'Un importador con un monto exacto', 'Quien busca liquidez y contratos conocidos']], 'stack')}
${res(['Futuro = forward estandarizado, en bolsa y con pagos diarios.', 'La garantía es un respaldo, no el precio del contrato.', 'Si bajas del mínimo, repones hasta la garantía inicial.', 'El apalancamiento multiplica ganancias y pérdidas: puedes perder más de lo depositado.'])}`;
PRU['5-3'] = ['Pulsa «El ejemplo» y compara cada fila con la tabla de la teoría.', 'Pulsa «Caída fuerte» y suma cuánto dinero tuviste que reponer.', 'Sube a 5 contratos. El porcentaje no cambia, pero los dólares sí.', 'En «Forward o futuro», clasifica sin mirar la última tabla.'];

TEO['5-4'] = `<h3>1. ¿Y si pudieras elegir?</h3>
<p>El forward te protege si el dólar sube, pero te amarra si baja. ¿No sería ideal protegerte de lo malo y aprovechar lo bueno? Eso existe, y como todo lo bueno, cuesta.</p>
${def('Opción', 'Contrato que da a quien lo compra el derecho, pero no la obligación, de comprar o vender un activo a un precio fijado, hasta una fecha o en ella. A cambio paga una prima.')}
${ana('Quieres un departamento de S/ 300,000, pero no sabes si el banco aprobará tu crédito. Le das al dueño S/ 3,000 para que te lo reserve un mes a ese precio. Si sube a S/ 330,000, lo compras a 300,000. Si encuentras otro mejor, te vas y solo pierdes los S/ 3,000. Compraste una opción.')}

<h3>2. Las palabras clave</h3>
<ul><li><strong>Prima:</strong> lo que pagas hoy por el derecho. No se devuelve.</li><li><strong>Precio de ejercicio</strong> (<em>strike</em>): el precio al que podrás comprar o vender.</li><li><strong>Ejercer:</strong> usar tu derecho.</li><li><strong>Americana o europea:</strong> la americana se ejerce cualquier día hasta el vencimiento; la europea, solo ese día. No tiene que ver con el continente.</li></ul>

<h3>3. Call: el derecho a comprar</h3>
<p>Le sirve a quien <strong>va a comprar</strong> y teme que el precio <strong>suba</strong>. Pone un <strong>techo</strong>.</p>${fo('call')}
${ejm('Marcos y sus zapatillas', `<p>Marcos pagará US$ 50,000 en 90 días. Esta vez compra una call: ejercicio de S/ 3.52 y prima de S/ 0.05 por dólar. Paga hoy 50,000 × 0.05 = <strong>S/ 2,500</strong>.</p>
<p><strong>Si el dólar termina en S/ 3.80:</strong> ejerce. Compra a 3.52 y paga 176,000 + 2,500 de prima = <strong>S/ 178,500</strong>. Sin protección habría pagado 190,000.</p>
<p><strong>Si termina en S/ 3.30:</strong> no ejerce. Compra en el mercado y paga 165,000 + 2,500 = <strong>S/ 167,500</strong>. Con el forward estaría pagando 176,000.</p>`)}
<p>¿Desde cuándo gana la call? Desde que el dólar supera el ejercicio más la prima: 3.52 + 0.05 = <strong>S/ 3.57</strong>. Es su <strong>punto de equilibrio</strong>.</p>
<h4>La duda más común: el dólar en S/ 3.54</h4>
<p>¿Ejerce? Sí. Gana 0.02 por dólar, aunque pagó 0.05 de prima. Termina perdiendo 0.03, que es mejor que perder 0.05. La prima ya se gastó: <strong>no se considera al decidir</strong>, solo al calcular el resultado.</p>

<h3>4. Put: el derecho a vender</h3>
<p>Le sirve a quien <strong>va a vender</strong> o ya tiene el activo, y teme que el precio <strong>baje</strong>. Pone un <strong>piso</strong>.</p>${fo('put')}
${ejm('una exportadora de café', '<p>Cobrará US$ 50,000. Compra una put con ejercicio de S/ 3.48 y prima de S/ 0.05: paga S/ 2,500.</p><p><strong>Dólar en S/ 3.30:</strong> ejerce y vende a 3.48. Recibe 174,000 − 2,500 = <strong>S/ 171,500</strong>, en lugar de 165,000.</p><p><strong>Dólar en S/ 3.80:</strong> no ejerce y vende en el mercado. Recibe 190,000 − 2,500 = <strong>S/ 187,500</strong>. Aprovechó la subida.</p>')}
<p>Para no confundirlas: <strong>call</strong> es «llamar» al activo, traerlo hacia ti: comprar. <strong>Put</strong> es «poner» el activo en manos de otro: vender.</p>

<h3>5. La otra cara: quien vende la opción</h3>
<p>Alguien recibe esa prima, y a cambio asume la obligación. Si tú ejerces, debe cumplir. Se forman cuatro posiciones:</p>
${tb(['Posición', 'Espera que el precio', 'Lo máximo que gana', 'Lo máximo que pierde'], [['Compra call', 'Suba', 'Sin límite', 'La prima'], ['Vende call', 'No suba', 'La prima', 'Sin límite'], ['Compra put', 'Baje', 'El ejercicio menos la prima', 'La prima'], ['Vende put', 'No baje', 'La prima', 'El ejercicio menos la prima']], 'stack')}
<p>Vender opciones se parece a ser una aseguradora: muchas veces cobras y no pasa nada, hasta el día del terremoto. Por eso exige garantías y experiencia.</p>

<h3>6. ¿De qué depende la prima?</h3>
<p>Tiene dos partes. El <strong>valor intrínseco</strong> es lo que ganarías si ejercieras ahora mismo. El <strong>valor temporal</strong> es lo que pagas por la posibilidad de que mejore. Si el dólar está en 3.55, una call de 3.52 que cuesta 0.05 tiene 0.03 de valor intrínseco y 0.02 de valor temporal.</p>
${tb(['Si aumenta…', 'La call', 'La put', 'Por qué'], [['El precio del activo', 'Sube', 'Baja', 'Comprar barato vale más; vender a precio fijo, menos'], ['El precio de ejercicio', 'Baja', 'Sube', 'Ocurre lo contrario'], ['La volatilidad', 'Sube', 'Sube', 'Hay más opciones de un gran movimiento, y lo malo está limitado'], ['El tiempo que falta', 'Suele subir', 'Suele subir', 'Hay más tiempo para que ocurra algo']], 'stack')}
<p>También oirás tres expresiones. <strong>Dentro del dinero:</strong> ejercer hoy te da algo. <strong>En el dinero:</strong> el precio está justo en el ejercicio. <strong>Fuera del dinero:</strong> hoy no conviene ejercer.</p>

<h3>7. ¿Forward u opción?</h3>
${tb(['', 'Forward', 'Opción comprada'], [['Costo inicial', 'Normalmente ninguno', 'La prima'], ['¿Obliga?', 'Sí', 'No'], ['Si el precio va en tu contra', 'Protegido', 'Protegido'], ['Si va a tu favor', 'No lo aprovechas', 'Lo aprovechas'], ['Conviene cuando', 'La operación es segura', 'La operación es incierta o quieres flexibilidad']], 'stack')}
<p>Un caso típico: postulas a una obra que pagarías en dólares, pero no sabes si la ganarás. Con un forward quedarías amarrado aunque pierdas el concurso. Con una opción, solo pierdes la prima.</p>
${res(['Quien compra tiene el derecho; quien vende, la obligación.', 'Call: comprar, pone techo. Put: vender, pone piso.', 'La prima no se mira al decidir si ejerces; sí al calcular cuánto ganaste.', 'El comprador pierde como máximo la prima. El vendedor de una call puede perder sin límite.'])}`;
PRU['5-4'] = ['En «Call», pulsa «El dólar sube» y verifica los S/ 178,500 de Marcos.', 'Pulsa «Sube poquito». Ejerces, aunque el resultado sea negativo. ¿Recuerdas por qué?', 'Mira las dos líneas del gráfico: la de la call se dobla, la del forward sigue bajando.', 'En «Put», comprueba el piso de la exportadora.', 'Cierra con «¿La usas o la dejas?».'];

TEO['5-5'] = `<h3>1. Un trueque de pagos</h3>
${def('Swap', 'Acuerdo entre dos partes para intercambiar pagos en varias fechas futuras, según reglas fijadas hoy. En español se le dice también permuta financiera.')}
${ana('Ana y Beto son vecinos. Ana tiene un recibo de luz que cambia cada mes y quiere tranquilidad. Beto cree que la luz va a bajar. Acuerdan: Ana le da a Beto S/ 100 fijos cada mes, y Beto le entrega lo que diga el recibo. Ana sigue pagando su luz, pero en la práctica su costo es siempre S/ 100. Eso es un swap.')}
<p>Un forward cubre <strong>un</strong> pago. Un swap cubre <strong>muchos</strong>. Por eso puedes pensarlo como una cadena de forwards, ideal para deudas de varios años.</p>

<h3>2. Swap de tasas de interés: de variable a fija</h3>
<p>Una empresa debe S/ 1,000,000 a una tasa <strong>variable más 2%</strong>. Si la variable sube, sus intereses suben. Quiere dormir tranquila y contrata un swap con un banco:</p>
<ul><li>Ella <strong>paga</strong> 5% fijo.</li><li>Ella <strong>recibe</strong> la tasa variable.</li></ul>
<p>Lo que recibe en el swap le sirve para pagar la parte variable de su préstamo. ¿Qué le queda? El 5% fijo más el 2% de margen: <strong>7%, siempre</strong>.</p>${fo('irs')}
${ejm('dos años muy distintos', tb(['', 'Variable en 4%', 'Variable en 6.5%'], [['Intereses del préstamo', '−60,000', '−85,000'], ['Recibe del swap', '+40,000', '+65,000'], ['Paga al swap', '−50,000', '−50,000'], T('Costo final', '−70,000', '−70,000')]) + '<p>En la práctica no se pagan ambos montos: se paga solo la diferencia. Con la variable en 4%, la empresa paga 10,000. Con 6.5%, recibe 15,000.</p>')}
<p>El S/ 1,000,000 del swap se llama <strong>nocional</strong>. Nadie lo entrega: solo sirve para calcular. Y atención: <strong>el préstamo original no desaparece</strong>. Son dos contratos que se compensan.</p>

<h3>3. ¿Por qué alguien aceptaría la otra parte?</h3>
<ul><li>Porque tiene el problema contrario: cobra una tasa fija y sus depósitos cuestan una variable.</li><li>Porque cree que la tasa va a bajar.</li><li>Porque es un banco que junta clientes con necesidades opuestas y gana un margen.</li></ul>

<h3>4. Swap de monedas: de dólares a soles</h3>
<p>Una empresa vende en soles, pero consiguió un préstamo de US$ 100,000 al 6%. Cada subida del dólar la golpea. Con un <strong>swap de monedas</strong> (<em>cross currency swap</em>) convierte su deuda a soles.</p>
${ejm('los tres momentos', `<p>Pactan un dólar de S/ 3.50 y una tasa de 8% en soles.</p>
${tb(['Momento', 'La empresa entrega', 'La empresa recibe'], [['Inicio', 'US$ 100,000 que le prestaron', 'S/ 350,000 para su negocio'], ['Cada año', 'S/ 28,000 (8% de 350,000)', 'US$ 6,000, y con eso paga al banco'], ['Final', 'S/ 350,000', 'US$ 100,000, y con eso cancela el préstamo']], 'stack')}
<p>Los dólares entran y salen sin tocarla. Para ella, la deuda es de S/ 350,000 al 8%. Si el dólar termina en S/ 3.90, devolver el capital le habría costado S/ 390,000. Con el swap, S/ 350,000.</p>`)}
<p>Aquí, a diferencia del swap de tasas, <strong>sí suele intercambiarse el nocional</strong>, porque son monedas distintas.</p>

<h3>5. El swap del BCRP</h3>
<p>Cuando el dólar se mueve bruscamente porque muchos buscan cobertura, el BCRP puede ofrecer <strong>swaps cambiarios</strong> a los bancos. Así atiende esa demanda sin vender dólares de sus reservas, lo que ayuda a calmar el mercado.</p>
${of('En el swap cambiario del BCRP todos los pagos se hacen en soles y no se intercambian los nocionales. Lo usa desde octubre de 2014.', 'BCRP, Revista Moneda 170 y 171', 'https://www.bcrp.gob.pe/docs/Publicaciones/Revista-Moneda/moneda-170/moneda-170-02.pdf')}

<h3>6. Riesgos</h3>
<ul><li><strong>Contraparte:</strong> si el banco del otro lado incumple, vuelves a quedar expuesto por los años que falten.</li><li><strong>Costo de oportunidad:</strong> si la tasa baja, pagarás más que tus competidores.</li><li><strong>Salida costosa:</strong> cancelar antes puede obligarte a pagar el valor de mercado del contrato.</li><li><strong>Descalce:</strong> el swap protege bien solo si monto, fechas y tasa coinciden con tu deuda.</li></ul>

<h3>7. Los cuatro derivados en una sola tabla</h3>
${tb(['', 'Forward', 'Futuro', 'Opción', 'Swap'], [['En una frase', 'Fijo el precio, a mi medida', 'Fijo el precio, en bolsa', 'Pago para poder elegir', 'Cambio mis pagos por los tuyos'], ['¿Obliga?', 'A ambos', 'A ambos', 'Solo a quien la vende', 'A ambos'], ['Costo inicial', 'Normalmente ninguno', 'Garantía', 'Prima', 'Normalmente ninguno'], ['¿Cuántos pagos?', 'Uno, al final', 'Uno cada día', 'Prima hoy y resultado al ejercer', 'Varios, por años'], ['Riesgo típico', 'Que la otra parte falle', 'Llamadas de margen', 'Perder la prima', 'Que la otra parte falle'], ['Úsalo si', 'Harás un pago seguro', 'Buscas liquidez', 'No estás seguro', 'Tienes una deuda larga']], 'stack')}
<h3>8. Una advertencia final</h3>
<p>Los derivados no crean ni destruyen riesgo: lo <strong>trasladan</strong> de quien no lo quiere a quien lo acepta. Usados para cubrir, dan tranquilidad. Usados para apostar con dinero ajeno, han hundido empresas enormes. Antes de firmar uno, responde: <strong>¿qué riesgo tengo hoy y cómo cambia con este contrato?</strong> Si no puedes explicarlo en una frase, no lo firmes.</p>
${res(['Swap: intercambio de pagos durante varios periodos.', 'De variable a fija: tu costo final es la tasa fija más el margen.', 'En el de tasas no se entrega el nocional; en el de monedas, normalmente sí.', 'Un derivado traslada el riesgo, no lo desaparece.'])}`;
PRU['5-5'] = ['En «De variable a fija», pulsa «La tasa sube» y «La tasa baja». Tu costo final no cambia.', 'Mira el gráfico: sin swap la línea sube; con swap es plana.', 'En «De dólares a soles», sube el dólar final a S/ 4.20.', 'Termina con «¿Qué derivado usarías?». Es el resumen de todo este bloque.'];
