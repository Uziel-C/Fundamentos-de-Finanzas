// Teoría desarrollada. TEO[id] = html de la lección; PRU[id] = guía para usar el laboratorio después de leer.
const TEO = {}, PRU = {};
const def = (t, x) => `<div class="def"><strong>${t}</strong><p>${x}</p></div>`;
const ana = x => `<div class="ana"><strong>Imagínalo así</strong><p>${x}</p></div>`;
const ejm = (t, x) => `<div class="ejm"><h4>Ejemplo resuelto: ${t}</h4>${x}</div>`;
const res = a => `<div class="res-t"><h3>Lo que debes recordar</h3><ul>${a.map(x => `<li>${x}</li>`).join('')}</ul></div>`;

TEO['1-1'] = `<h3>1. ¿Qué son las finanzas?</h3>
<p>Toda persona o empresa enfrenta el mismo problema: el dinero es limitado y las cosas que podría hacer con él son muchas. Las finanzas estudian cómo <strong>conseguir</strong> ese dinero, en qué <strong>usarlo</strong> y cómo <strong>repartir</strong> lo que se gana, sabiendo que el futuro es incierto.</p>
${def('Finanzas corporativas', 'Rama de las finanzas que estudia las decisiones de dinero de una empresa: en qué invierte, cómo se financia y cómo maneja su efectivo de cada día.')}
${ana('Rosa quiere abrir una juguería. Antes de vender el primer jugo debe decidir qué comprar (licuadoras, local), de dónde sacar el dinero (sus ahorros, un préstamo) y cómo sobrevivir cada semana (cuánta fruta comprar, a quién fiarle). Una gran empresa decide exactamente lo mismo, solo que con más ceros.')}
<p>Las finanzas se apoyan en dos disciplinas que ya conoces:</p>
<ul><li>La <strong>economía</strong> explica el entorno: precios, tasas de interés, inflación, competencia.</li><li>La <strong>contabilidad</strong> aporta los números de la empresa: qué tiene, qué debe, cuánto ganó.</li></ul>
<p>¿En qué se diferencia de la contabilidad? En dos cosas. Primero, la contabilidad registra una venta cuando ocurre, aunque el cliente pague después; las finanzas preguntan <strong>cuándo entra el dinero</strong>. Segundo, la contabilidad mira sobre todo lo que ya pasó; las finanzas usan esa información para <strong>decidir qué hacer mañana</strong>.</p>

<h3>2. Las tres grandes decisiones</h3>
<p>Cualquier decisión financiera entra en uno de estos tres grupos. Aprender a reconocerlos te ordena todo el curso.</p>
<h4>Decisión de inversión: ¿en qué pongo el dinero?</h4>
<p>Consiste en elegir activos que durarán varios años: una máquina, un local, un sistema, otra empresa. Es la más importante porque compromete mucho dinero y es difícil de deshacer. Si Rosa compra una licuadora industrial de S/ 8,000 y nadie va a su local, no podrá recuperar los S/ 8,000.</p>
<h4>Decisión de financiamiento: ¿de dónde saco el dinero?</h4>
<p>Solo hay dos fuentes. La <strong>deuda</strong> viene de terceros: hay que devolverla en una fecha y pagar intereses, vaya bien o mal el negocio. El <strong>capital propio</strong> viene de los dueños: no hay fecha de devolución, pero ellos esperan una ganancia mayor porque asumen más riesgo. También hay que decidir el plazo y la moneda.</p>
<h4>Decisión de operación: ¿cómo manejo el día a día?</h4>
<p>Trata del <strong>capital de trabajo</strong>: cuánta mercadería tener, cuántos días de crédito dar a los clientes, cuándo pagar a los proveedores y cuánto efectivo guardar. Son decisiones pequeñas, pero se toman a diario y pueden dejar sin caja a una empresa que vende bien.</p>
${tb(['Decisión', 'Pregunta', 'Ejemplo', 'Dónde se ve en el balance'], [['Inversión', '¿Qué compro?', 'Comprar un camión', 'Activo no corriente'], ['Financiamiento', '¿Con qué dinero?', 'Pedir un préstamo a 5 años', 'Pasivo no corriente y patrimonio'], ['Operación', '¿Cómo funciono cada día?', 'Dar 30 días de crédito', 'Activo y pasivo corrientes']], 'stack')}

<h3>3. ¿Cuál es la meta? Crear valor</h3>
<p>Muchos responden «ganar más». Gitman y Zutter plantean otra cosa: la meta es <strong>maximizar la riqueza de los dueños</strong>. Si la empresa cotiza en bolsa, eso equivale a aumentar el precio de su acción. ¿Por qué no basta con buscar más utilidad? Por tres razones:</p>
<ol><li><strong>Ignora el momento.</strong> Ganar S/ 10,000 este año no es igual que ganarlos dentro de cinco. El dinero que llega antes puede ponerse a trabajar.</li><li><strong>No es efectivo.</strong> Puedes registrar una utilidad de S/ 50,000 por ventas al crédito y no tener con qué pagar la luz.</li><li><strong>Ignora el riesgo.</strong> Dos negocios pueden prometer la misma utilidad, pero uno casi seguro y el otro muy incierto. No valen lo mismo.</li></ol>
<p>Buscar valor no significa maltratar a los demás. Una empresa que engaña a sus clientes o no paga a tiempo pierde reputación y termina valiendo menos. Por eso cuidar a trabajadores, clientes, proveedores y comunidad es parte de la meta.</p>

<h3>4. ¿Cómo sé si una decisión crea valor? El VPN</h3>
<p>Aquí aparece la herramienta central de las finanzas. La idea es comparar lo que pones hoy con lo que recibirás después, pero <strong>expresado en soles de hoy</strong>. Para traer un monto futuro a hoy se <em>descuenta</em>, es decir, se divide entre (1 + tasa) por cada año de espera.</p>
<p>La tasa que se usa es el <strong>costo de capital</strong>: lo que cuesta el dinero que financia el proyecto. Si el dinero te cuesta 10% al año, un proyecto debe rendir al menos eso para valer la pena.</p>
${fo('vpn')}
${ejm('¿conviene la máquina?', `<p>Una máquina cuesta S/ 100,000 y dará S/ 40,000 al final de cada año durante tres años. El costo de capital es 10%.</p><p>A simple vista ganas S/ 20,000, porque 3 × 40,000 = 120,000. Pero esos soles llegan en fechas distintas. Tráelos a hoy:</p>
${tb(['Año', 'Flujo', 'Cálculo', 'Vale hoy'], [['1', '40,000', '40,000 ÷ 1.10', '36,364'], ['2', '40,000', '40,000 ÷ 1.10²', '33,058'], ['3', '40,000', '40,000 ÷ 1.10³', '30,053'], T('Total', '120,000', '', '99,474')])}
<p>VPN = 99,474 − 100,000 = <strong>−S/ 526</strong>. El proyecto <strong>destruye valor</strong>: rinde un poco menos de lo que cuesta el dinero. La ganancia de S/ 20,000 era una ilusión.</p>`)}
<p>La regla es simple. <strong>VPN positivo:</strong> crea valor, se acepta. <strong>VPN negativo:</strong> destruye valor, se rechaza. <strong>VPN cero:</strong> rinde justo lo que cuesta.</p>

<h3>5. Los principios que se repiten</h3>
<ul><li><strong>Valor del dinero en el tiempo.</strong> Un sol hoy vale más que un sol mañana, porque hoy puedes invertirlo.</li><li><strong>Riesgo y rendimiento.</strong> Nadie acepta más riesgo gratis. Por eso una acción promete más que un depósito a plazo.</li><li><strong>El efectivo manda.</strong> Los proveedores, el banco y la planilla se pagan con dinero, no con utilidades.</li><li><strong>Flujos incrementales.</strong> Para evaluar un proyecto solo cuenta lo que cambia por hacerlo. Si el alquiler se paga igual, no se le carga al proyecto.</li><li><strong>Un solo precio.</strong> Dos activos que dan los mismos flujos con el mismo riesgo deberían valer lo mismo.</li></ul>

<h3>6. Cuando quien decide no es el dueño</h3>
<p>En una empresa grande, los dueños contratan gerentes. Pero un gerente puede preferir una oficina lujosa o crecer solo por prestigio, aunque eso no aumente el valor.</p>
${def('Problema de agencia', 'Conflicto que surge cuando quien toma las decisiones (el agente, por ejemplo el gerente) tiene intereses distintos a los de quien pone el dinero (el principal, el accionista).')}
<p>Se reduce con un directorio que vigile, sueldos ligados a resultados de largo plazo, auditoría externa e información transparente.</p>

<h3>7. ¿Y qué hace el contador aquí?</h3>
<p>Mucho más que registrar. Las tres decisiones se calculan sobre sus números:</p>
<ul><li>En la <strong>inversión</strong>, estima los flujos incrementales, la depreciación y los impuestos.</li><li>En el <strong>financiamiento</strong>, calcula el costo efectivo de cada préstamo y prepara la información que piden bancos e inversionistas.</li><li>En la <strong>operación</strong>, controla cuánto deben los clientes, cuánto inventario hay y qué vence esta semana.</li></ul>
<p>Si el contador entrega un dato equivocado, el VPN saldrá equivocado aunque la fórmula esté perfecta.</p>
${res(['Tres decisiones: inversión, financiamiento y operación.', 'La meta es crear valor, que considera tiempo, efectivo y riesgo.', 'Una decisión crea valor si su VPN es positivo.', 'El contador aporta los números sobre los que se decide.'])}`;
PRU['1-1'] = ['Verás la máquina del ejemplo. Comprueba que el VPN es −S/ 526.', 'Baja el costo de capital de 10% a 9%. ¿Qué pasa con el VPN? El dinero es más barato y el proyecto se vuelve rentable.', 'Regresa a 10% y sube el flujo anual poco a poco. Encuentra desde qué monto conviene.', 'Pasa a la otra pestaña y clasifica ocho decisiones.'];

TEO['1-2'] = `<h3>1. Un problema con dos lados</h3>
<p>En la economía hay quienes tienen dinero que no usarán pronto: una familia que ahorra, un trabajador con su CTS. Y hay quienes necesitan dinero que aún no tienen: una bodega que quiere crecer, una empresa que construirá un almacén. El problema es que no se conocen, no confían entre sí y quieren cosas distintas. El ahorrista quiere poder retirar cuando desee; la empresa necesita el dinero por cinco años.</p>
${def('Sistema financiero', 'Conjunto de instituciones, mercados, instrumentos y normas que llevan el dinero de quienes lo ahorran a quienes lo invierten o consumen.')}
${ana('Piensa en un sistema de riego. Los ahorros son la lluvia, que cae dispersa. Los bancos son represas que la juntan y la reparten por canales. El mercado de valores es un canal directo del río al campo. Y los supervisores revisan que nadie contamine ni rompa la represa.')}

<h3>2. Los dos caminos del dinero</h3>
<h4>Financiamiento indirecto: con un intermediario</h4>
<p>Depositas en un banco o caja. La entidad junta miles de depósitos y presta ese dinero. Tú no sabes a quién le prestó, ni te importa: si ese cliente no paga, <strong>el problema es de la entidad</strong>, que igual debe devolverte lo tuyo.</p>
<h4>Financiamiento directo: con valores</h4>
<p>La empresa emite un título, como un bono o una acción, y tú lo compras. Ahora la relación es entre tú y la empresa. Si le va mal, <strong>el riesgo es tuyo</strong>. A cambio, sueles esperar un rendimiento mayor.</p>
${tb(['', 'Indirecto', 'Directo'], [['¿Quién asume el riesgo?', 'El banco o la caja', 'El inversionista'], ['¿Qué recibes?', 'Una cuenta o depósito', 'Un bono o una acción'], ['¿Quién supervisa?', 'SBS', 'SMV'], ['Ejemplo', 'Ahorras en una caja que presta a una bodega', 'Compras un bono de una empresa']], 'stack')}

<h3>3. ¿Por qué no prestamos directamente entre nosotros?</h3>
<p>Supón que un desconocido te pide S/ 5,000. Tendrías que averiguar quién es, redactar un contrato y perseguirlo si no paga. Mishkin explica que los intermediarios existen porque resuelven tres dificultades:</p>
<ol><li><strong>Costos de transacción.</strong> Evaluar un préstamo cuesta tiempo y dinero. Una entidad que hace miles reparte ese costo.</li><li><strong>Riesgo.</strong> Si prestas todo a una persona y falla, pierdes todo. El banco presta a miles y el fallo de algunos se compensa.</li><li><strong>Información asimétrica.</strong> Quien pide sabe más de su situación que quien presta.</li></ol>
<p>Esa última causa dos problemas que conviene distinguir bien:</p>
<div class="dos">${def('Selección adversa (antes de prestar)', 'Los más desesperados por un crédito suelen ser los más riesgosos. Si subes la tasa para protegerte, los buenos clientes se van y se quedan los malos.')}${def('Riesgo moral (después de prestar)', 'Con el dinero en la mano, el cliente puede hacer algo más arriesgado que lo prometido. Pidió para mercadería y lo usó en una apuesta.')}</div>
<p>Contra la primera, la entidad revisa historial y garantías. Contra la segunda, vigila, pone condiciones y pide avales.</p>

<h3>4. ¿Cómo gana dinero un banco?</h3>
<p>Paga una tasa a quien deposita, la <strong>tasa pasiva</strong>, y cobra otra mayor a quien presta, la <strong>tasa activa</strong>. La diferencia le deja un margen.</p>${fo('marg')}
<p>Pero no puede prestar todo lo que recibe. El BCRP lo obliga a guardar una parte, el <strong>encaje</strong>, que da liquidez al sistema y ayuda a controlar cuánto dinero circula.</p>${fo('enc')}
${ejm('una caja municipal', `<p>Una caja capta S/ 1,000,000 al 4% y presta al 12%. El encaje es 5.5%.</p><ol><li><strong>Encaje:</strong> 1,000,000 × 5.5% = S/ 55,000 que no puede prestar.</li><li><strong>Préstamos:</strong> 1,000,000 − 55,000 = S/ 945,000.</li><li><strong>Intereses que cobra:</strong> 945,000 × 12% = S/ 113,400.</li><li><strong>Intereses que paga:</strong> 1,000,000 × 4% = S/ 40,000. Paga por todo lo captado, también por el encaje.</li><li><strong>Margen:</strong> 113,400 − 40,000 = S/ 73,400.</li></ol><p>¿Es su ganancia? No. Si 3.1% de los préstamos no se recupera, pierde 945,000 × 3.1% = S/ 29,295 y le quedan S/ 44,105. Con eso debe pagar sueldos, agencias, sistemas e impuestos.</p>`)}

<h3>5. Los mercados: según el plazo y según quién vende</h3>
<p><strong>Por el plazo.</strong> El <strong>mercado monetario</strong> mueve dinero a corto plazo, hasta un año. Sirve para cubrir faltantes de caja. El <strong>mercado de capitales</strong> mueve dinero a más de un año. Sirve para financiar proyectos grandes.</p>
${tb(['', 'Mercado monetario', 'Mercado de capitales'], [['Plazo', 'Hasta un año', 'Más de un año'], ['Para qué', 'Liquidez y capital de trabajo', 'Inversiones largas'], ['Instrumentos', 'Certificados del BCRP, letras, papeles comerciales, préstamos entre bancos', 'Bonos, acciones, cuotas de fondos'], ['Riesgo y rendimiento', 'Menores', 'Mayores']], 'stack')}
<p><strong>Por quién vende.</strong> Cuando una empresa emite un bono y lo vende por primera vez, estamos en el <strong>mercado primario</strong> y la empresa recibe el dinero. Cuando tú revendes ese bono a otra persona, es el <strong>mercado secundario</strong>: la empresa no recibe nada.</p>
${ana('Es como un auto. Cuando lo compras en la concesionaria, el dinero va al fabricante: mercado primario. Cuando lo vendes usado, el dinero va a ti: mercado secundario. Sin un buen mercado de usados, menos gente compraría autos nuevos. Con los bonos y las acciones ocurre lo mismo.')}

<h3>6. ¿Quién es quién en el Perú?</h3>
<h4>Las autoridades</h4>
<ul><li><strong>BCRP.</strong> Cuida el valor de la moneda. Fija la tasa de referencia, regula el encaje, administra las reservas y emite billetes. <strong>No supervisa a los bancos.</strong></li><li><strong>SBS.</strong> Supervisa bancos, financieras, cajas, cooperativas, aseguradoras y AFP. Protege a depositantes, asegurados y afiliados.</li><li><strong>SMV.</strong> Supervisa el mercado de valores: empresas que emiten, sociedades agentes de bolsa, fondos y la propia bolsa.</li><li><strong>MEF.</strong> Maneja la política fiscal y la deuda pública.</li></ul>
<h4>Las instituciones</h4>
<ul><li><strong>Bancos, financieras, cajas municipales y rurales:</strong> captan ahorro y prestan. Las <strong>empresas de créditos</strong> solo prestan.</li><li><strong>Banco de la Nación y Agrobanco:</strong> del Estado. <strong>COFIDE</strong> es de segundo piso: presta a otras entidades, no al público.</li><li><strong>Bolsa de Lima, CAVALI y sociedades agentes de bolsa:</strong> negocian, registran y liquidan valores.</li><li><strong>AFP, aseguradoras y fondos mutuos:</strong> invierten grandes sumas a largo plazo.</li></ul>
${kp([['3.1%', 'Morosidad del sistema, setiembre de 2026'], ['+9.9%', 'Crecimiento anual de créditos, setiembre de 2026'], ['83.6%', 'De los activos están en la banca múltiple, diciembre de 2025'], ['S/ 710 mil millones', 'Activos del sistema, marzo de 2026']])}
${of('La morosidad de 3.1% es la más baja en diez años.', 'SBS, noviembre de 2026', 'https://www.sbs.gob.pe/Noticia/DetalleNoticia?IdNoticia=4040')}

<h3>7. ¿Y si mi banco quiebra?</h3>
<p>Existe el <strong>Fondo de Seguro de Depósitos</strong>. Si una entidad miembro quiebra, te devuelve tu dinero hasta un tope por persona y por entidad. Entre diciembre de 2026 y febrero de 2027 ese tope es S/ 125,100.</p>
${ejm('repartir protege', '<p>Ana tiene S/ 150,000. En un solo banco, quedarían sin cubrir 150,000 − 125,100 = S/ 24,900. Si pone S/ 75,000 en dos entidades distintas, cada depósito está por debajo del tope y todo queda cubierto.</p>')}
${of('Cubre depósitos nominativos de personas naturales y de entidades privadas sin fines de lucro, y los depósitos a la vista de las demás personas jurídicas.', 'SBS', 'https://www.sbs.gob.pe/noticia/detallenoticia/idnoticia/3790')}

<h3>8. El sistema internacional</h3>
<p>El dinero cruza fronteras. Cuatro nombres te bastan para empezar:</p>
<ul><li><strong>FMI:</strong> es como un médico de emergencia. Vigila economías y presta a países que no pueden pagar sus cuentas con el exterior.</li><li><strong>Banco Mundial:</strong> financia desarrollo de largo plazo, como carreteras, agua o educación.</li><li><strong>BIS:</strong> reúne a los bancos centrales. Ahí funciona el Comité de Basilea, que propone cuánto capital debe tener un banco. La SBS adapta esas reglas al Perú.</li><li><strong>Reserva Federal:</strong> es el banco central de Estados Unidos. Cuando sube su tasa, muchos capitales van al dólar y eso se siente en el tipo de cambio peruano.</li></ul>
${res(['Indirecto: el intermediario asume el riesgo. Directo: lo asume el inversionista.', 'Selección adversa es antes del préstamo; riesgo moral, después.', 'La SBS supervisa bancos, la SMV el mercado de valores y el BCRP cuida la moneda.', 'Primario: la empresa recibe el dinero. Secundario: lo recibe otro inversionista.'])}`;
PRU['1-2'] = ['Empieza con la caja del ejemplo y ubica el margen restante de S/ 44,105.', 'Sube los préstamos que no se recuperan hasta 8%. Observa cómo desaparece el margen.', 'En la segunda pestaña, reparte S/ 150,000 en dos entidades y mira la cobertura.', 'En la tercera, asigna cada función a su autoridad.'];

TEO['1-3'] = `<h3>1. ¿Qué es la inflación y por qué importa?</h3>
<p>Si el año pasado llenabas una bolsa del mercado con S/ 100 y hoy necesitas S/ 106, los precios subieron 6%. Eso es <strong>inflación</strong>: un aumento general y sostenido de los precios. Tu billete es el mismo, pero compra menos.</p>
<p>Cuando es alta e impredecible, los sueldos pierden valor, las empresas no saben qué precio poner y nadie quiere prestar a largo plazo. Por eso un país necesita a alguien que cuide el valor de la moneda.</p>
${def('Política monetaria', 'Decisiones del banco central sobre la tasa de interés y la cantidad de dinero para mantener baja y estable la inflación.')}
${ana('La economía es un auto. Si acelera demasiado, los precios se disparan: el banco central pisa el freno y sube la tasa. Si va muy lento y la inflación es baja, pisa el acelerador y baja la tasa. El detalle es que los pedales responden con meses de retraso, así que hay que frenar antes de la curva.')}

<h3>2. El BCRP y su meta</h3>
<p>El artículo 84 de la Constitución le da una finalidad: <strong>preservar la estabilidad monetaria</strong>. Para que no quede en palabras, desde 2002 anuncia una meta numérica. Hoy es una inflación de <strong>2% al año</strong>, con un punto de tolerancia a cada lado: entre 1% y 3%.</p>
<p>¿Por qué anunciarla? Porque las <strong>expectativas</strong> importan. Si todos creen que los precios subirán 10%, los comerciantes suben sus precios desde ahora y la inflación ocurre. Si confían en la meta, actúan con calma y ayudan a cumplirla.</p>
<p>El BCRP es <strong>autónomo</strong>: el gobierno no puede ordenarle imprimir dinero para gastar más.</p>
${of('El 12 de noviembre de 2026 la tasa subió de 4.25% a 4.50%, y se mantuvo el 10 de diciembre.', 'BCRP', 'https://www.bcrp.gob.pe/politica-monetaria/notas-informativas-del-programa-monetario.html')}
${of('La inflación de 12 meses en Lima llegó a 6.27% en noviembre de 2026. El BCRP la atribuye sobre todo a choques de oferta: El Niño y el petróleo.', 'Andina, diciembre de 2026', 'https://andina.pe/agencia/noticia-banco-central-reserva-del-peru-mantiene-tasa-referencia-450-1103349.aspx')}

<h3>3. Sus herramientas, una por una</h3>
<h4>La tasa de referencia</h4><p>Los bancos se prestan entre ellos por un día para cuadrar su caja. El BCRP anuncia a qué tasa quiere que lo hagan. Es la señal principal: si al banco le cuesta más conseguir dinero, te cobrará más a ti. <strong>No fija la tasa de tu préstamo</strong>; tu banco suma tu riesgo, el plazo y sus costos.</p>
<h4>Las operaciones de mercado abierto</h4><p>Para <strong>retirar</strong> soles, el BCRP vende certificados: los bancos entregan dinero y reciben un papel. Para <strong>inyectar</strong> soles hace lo contrario con <em>repos</em>: entrega dinero y recibe valores en garantía por unos días.</p>
<h4>El encaje</h4><p>Es la parte de los depósitos que los bancos no pueden prestar. Subirlo reduce el crédito. En dólares es mucho más alto que en soles, para desalentar los préstamos en una moneda que el BCRP no emite.</p>
<h4>La intervención cambiaria</h4><p>Compra dólares cuando bajan de golpe y vende cuando suben de golpe. Busca <strong>suavizar</strong> los movimientos, no fijar un precio.</p>
<h4>La ventanilla y la comunicación</h4><p>Presta a los bancos que terminan el día sin liquidez, y explica cada mes sus decisiones para orientar las expectativas.</p>

<h3>4. ¿Cómo llega una decisión hasta tu bolsillo?</h3>
<p>Se llama <strong>mecanismo de transmisión</strong>. Sigamos una subida de la tasa:</p>
<ol><li>El BCRP sube la tasa de referencia.</li><li>A los bancos les cuesta más prestarse entre ellos.</li><li>Suben las tasas de los préstamos y también de los depósitos.</li><li>Familias y empresas piden menos crédito y ahorran más.</li><li>Se compra menos, así que a los negocios les cuesta subir precios.</li><li>La inflación cede, varios meses después.</li></ol>
<p>Hay un límite importante. Si el limón sube porque El Niño arruinó la cosecha, una tasa más alta no hace crecer limones. Es un <strong>choque de oferta</strong>. En ese caso, el BCRP actúa sobre todo para que el alza no contagie a los demás precios.</p>

<h3>5. Tasa nominal y tasa real</h3>
<p>La <strong>tasa nominal</strong> es la que ves en el contrato. La <strong>tasa real</strong> descuenta la inflación y te dice cuánto poder de compra ganas.</p>${fo('fis')}
${ejm('¿gana el ahorrista?', '<p>Depositas S/ 1,000 al 4.50%. En un año tienes S/ 1,045. Pero si los precios subieron 6.27%, lo que costaba S/ 1,000 ahora cuesta S/ 1,062.70. Tienes más billetes y compras menos.</p><p>Tasa real = 1.045 ÷ 1.0627 − 1 = <strong>−1.67%</strong>. Perdiste poder de compra.</p><p>Ojo: para decidir hacia adelante se usa la inflación <strong>esperada</strong>. Si esperas 2.5%, la tasa real es 1.045 ÷ 1.025 − 1 = +1.95%.</p>')}

<h3>6. ¿Por qué baja un bono cuando suben las tasas?</h3>
<p>Un bono es un préstamo partido en papelitos. Quien lo compra recibe un interés fijo, el <strong>cupón</strong>, y al final su dinero. La palabra clave es <em>fijo</em>.</p>
${ana('Compraste un bono que paga 6% al año. Al mes siguiente salen bonos iguales que pagan 7%. Si quieres vender el tuyo, nadie te dará el precio completo: ¿por qué recibir 6% si puedo tener 7%? Tendrás que rebajarlo.')}
${fo('bono')}
${ejm('el precio nuevo', '<p>Bono de S/ 1,000 a 3 años, cupón de 6% (S/ 60 al año). El mercado ahora exige 7%.</p><ol><li>Cupones traídos a hoy: 60 ÷ 1.07 + 60 ÷ 1.07² + 60 ÷ 1.07³ = S/ 157.46</li><li>Principal traído a hoy: 1,000 ÷ 1.07³ = S/ 816.30</li><li>Precio: 157.46 + 816.30 = <strong>S/ 973.76</strong></li></ol><p>Si lo vendes hoy, pierdes S/ 26.24. Si esperas al vencimiento, cobrarás tus S/ 1,000.</p>')}

<h3>7. ¿Qué cambia para una empresa?</h3>
<ul><li><strong>Al invertir:</strong> sube el costo de capital. Un proyecto que apenas convenía deja de convenir.</li><li><strong>Al financiarse:</strong> si su préstamo es a tasa variable, paga más. Con S/ 500,000 de deuda, 0.25 puntos más son S/ 1,250 al año.</li><li><strong>Al operar:</strong> financiar a sus clientes cuesta más. Conviene cobrar antes.</li><li><strong>En moneda:</strong> vender en soles y deber en dólares es peligroso. Si el dólar sube, la deuda crece y los ingresos no.</li></ul>

<h3>8. Crisis financieras: cómo se rompe el sistema</h3>
${def('Crisis financiera', 'Interrupción grave de los mercados financieros: los problemas de información se agudizan tanto que el dinero deja de llegar a quienes lo usarían bien.')}
<p>Suelen avanzar así:</p><ol><li><strong>Un golpe.</strong> Caen los precios de las casas, se dispara el dólar o quiebra un banco importante.</li><li><strong>Dudas.</strong> Nadie sabe quién puede pagar. Prestar parece peligroso.</li><li><strong>Se corta el crédito.</strong> Incluso los buenos clientes se quedan sin préstamos. Los ahorristas corren a retirar.</li><li><strong>Golpe a la economía real.</strong> Las empresas no pagan sueldos, despiden y caen las ventas. Eso crea más impagos y el círculo se repite.</li></ol>
${tb(['Crisis', 'Qué pasó', 'Qué se aprendió'], [['Perú, 1998–1999', 'Tras las crisis de Asia y Rusia se cortó el crédito externo, con una economía llena de deudas en dólares', 'Acumular reservas y exigir un encaje alto en dólares'], ['Mundo, 2007–2009', 'Hipotecas dadas a quienes no podían pagarlas contagiaron a bancos de todo el mundo', 'Exigir más capital y liquidez: Basilea III'], ['COVID-19, 2020', 'La economía se detuvo de golpe', 'El BCRP bajó su tasa a 0.25% y hubo créditos con garantía estatal, como Reactiva Perú']], 'stack')}
${res(['Subir la tasa frena el gasto y la inflación, con meses de retraso.', 'La tasa real descuenta la inflación: puede ser negativa.', 'Si suben las tasas, bajan los precios de los bonos ya emitidos.', 'Una crisis es, en el fondo, una crisis de confianza e información.'])}`;
PRU['1-3'] = ['Deja la tasa en 4.50%, la actual. Lee cómo están la empresa, el inversionista y el gerente.', 'Súbela a 6%. Sigue la cadena de transmisión y di quién pierde y por qué.', 'Ahora bájala a 3% y compara.', 'En la otra pestaña, prueba la tasa real con inflación de 6.27% y luego de 2.5%.'];
