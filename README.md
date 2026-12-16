# Presidente · Elegí tu propia Argentina

[Jugar en GitHub Pages](https://gabgiani.github.io/presidente/?v=09)

Versión piloto 0.17.2. Libro interactivo para que el lector contraste su preferencia inicial con sus decisiones ante costos concretos. La pregunta de prueba es si, después de jugar, puede explicar una concesión que hizo y qué alternativa descartó.

## Ejecutar y mantener

Abrir docs/index.html o servir docs como sitio estático. Ejecutar node test.cjs desde la raíz para recorrer las 59.049 combinaciones iniciales y una muestra de 5.000 partidas de veinte años. Sin dependencias de ejecución. docs/app.js reconstruye la partida desde las firmas, la fase y la preferencia opcional de localStorage. Borrar partida elimina la clave presidente-v1. Cambiar la versión de la clave si cambia el orden de capítulos u opciones.

## Contrato editorial

En docs/model.js cada capítulo contiene título, escena y tres alternativas. Cada alternativa incluye texto, vector inmediato, vector diferido dos años y consecuencia narrativa inmediata. Los últimos dos años usan null como vector diferido. El orden de los cinco índices es el de labels. Cada gabinete tiene un código de diez dígitos donde 0, 1 y 2 representan A, B y C. Los tres deben elegir opciones distintas en cada capítulo. El informe contabiliza coincidencias exactas sin ponderar. Los capítulos son comunes y la evolución de índices depende del recorrido.

Cada año suma al estado previo la medida, el efecto diferido y una corrección basada en los umbrales del año anterior. Se limita cada resultado al intervalo 0–100. Ejemplo de control al elegir A en la fábrica, [55,50,52,48,50] pasa a [49,56,52,46,50]. Dos años después aporta [3,0,0,1,3]. El desglose muestra los componentes. Las cifras son hipótesis de diseño. Ningún perfil representa a una persona real.

## Próximas pruebas

1. Observar cinco partidas voluntarias sin registrar preferencias. Verificar si el lector identifica un costo tardío y distingue coincidencia de calidad de gobierno.
2. Revisar cada vector con evaluadores de distintas perspectivas. Documentar mecanismo, horizonte, evidencia, desacuerdos y escenarios alternativos. Medir sensibilidad cambiando magnitudes y umbrales antes de ampliar el piloto.
3. Escribir escenas condicionales que retomen a las familias de San Jacinto según lo firmado. Mantener comparables las decisiones de los cuatro recorridos.

## Versión 0.2

San Jacinto es una vista isométrica de los cinco índices. town.js calcula niveles por bloques de cuatro puntos desde el valor inicial, hasta tres bloques por dirección. Las expresiones y relatos se basan en el signo del cambio anual. Cada escena se reconstruye con el prefijo de la partida y no cambia las firmas. No hay agentes autónomos ni inferencia. Las etiquetas políticas son analogías editoriales, no declaraciones documentadas de los referentes. Las partidas existentes conservan el modo ciego. Las nuevas comienzan con las etiquetas visibles.

## Versión 0.3

Abrí index.html desde la carpeta estática. El modelo financiero toma el impacto fiscal neto de la política y sus efectos diferidos como flujo anual en billones de pesos constantes. Las cifras son ilustrativas. Cuentas iniciales, tasas y flujos externos están en model.js. La caja y la deuda son del Tesoro. Las reservas del Banco Central se expresan en miles de millones de USD. No hay conversión automática entre ambas cuentas. El capital del bono se paga en el año 9 por 6 o por 3 si se refinancia la mitad. La primera alternativa del año 10 amortiza 3 adicionales. El resto de deuda queda vigente. Se excluyen riesgo de impago, demanda de divisas endógena y ajuste de tasas. El déficit puede financiarse en pesos con deuda, emisión, caja o recaudación adicional. El efecto sobre los precios es una hipótesis del juego. Las reglas se pueden consultar antes de firmar.

Las partidas anteriores se reconstituyen cubriendo faltantes con deuda. La comparación política usa la misma regla financiera del jugador en cada año y toma deuda como opción residual. El test de escenarios financieros comprueba identidades de caja, reservas y deuda. No se envían las decisiones. GoatCounter cuenta visitas y avance (primera firma, año 10, final) de forma anónima.

## Versión 0.4

Desde Simular 10 años se comparan tres perfiles ficticios con financiación común y se puede reproducir año por año. Los nombres de los políticos son referencias orientativas. Las medidas y sus resultados son invenciones del juego. La satisfacción se obtiene con el promedio redondeado de empleo, poder de compra, servicios, margen fiscal y productividad. Cada variable pesa 20 %. Los niveles bajos llegan a 39 y los altos empiezan en 60. No equivale a una encuesta de opinión ni a una proyección electoral.

## Versión 0.5 · Veinte años

El piloto actual recorre 20 años y 60 alternativas. En el comparador se puede elegir la curva de cualquiera de los siete indicadores, cambiar la financiación y recorrer las dos décadas. Educación representa acceso y aprendizaje. Exportaciones mide capacidad exportadora en una escala de 0 a 100. La satisfacción es el promedio redondeado de los siete índices. Las firmas guardadas se conservan y el índice se recalcula. La segunda década agrega efectos de educación sobre productividad y de capacidad exportadora sobre reservas. Los supuestos numéricos están disponibles en el simulador. Las versiones anteriores se describen arriba como historial.

## Versión 0.6 · Laboratorio de evidencia

[Historia](https://gabgiani.github.io/presidente/?v=06#estudio-0) · [Argentina](https://gabgiani.github.io/presidente/?v=06#estudio-1) · [Contextos fiscales](https://gabgiani.github.io/presidente/?v=06#estudio-2) · [Combinaciones](https://gabgiani.github.io/presidente/?v=06#estudio-3)

### Reproducción

Servir la carpeta docs/ por HTTP para leer los JSON. Ejecutar `node analysis.cjs` desde la raíz con Node 24 y luego `node test.cjs`. El primer comando reconstruye results.json a partir del motor y de la instantánea argentina.json. El CSV contiene las 32 series argentinas en filas. Las tablas fiscales internacionales figuran en cases dentro del JSON. El código del laboratorio incluye los enlaces a los comunicados argentinos de frecuencia anual y semestral.

### Origen y cobertura

Instantánea preparada el 12 de diciembre de 2026. Datos anuales hasta 2025, más cortes semestrales identificados. El primer año incluye el período previo al retorno de la democracia. No se completan faltantes ni se asignan años de transición a un solo presidente. Cifras redondeadas a seis decimales. Las series WDI incluyen URLs, unidades y fechas de actualización. Los datos de gobierno general, deuda, inflación media, crecimiento y desempleo de los casos internacionales provienen del FMI DataMapper, códigos GGXCNL_NGDP, GGXWDG_NGDP, PCPIPCH, NGDP_RPCH y LUR. Pueden incluir estimaciones. Diferencias entre el FMI y WDI pueden reflejar cobertura, revisión y redondeo. La inflación histórica se tomó de Ha, Kose y Ohnsorge, Banco Mundial, A Global Database of Inflation, hoja hcpi_a. Aprender y PISA se transcribieron de las tablas oficiales enlazadas en cada serie. No combinar escalas ni interpretar años sin exámenes como ceros.

### Qué se contrasta

La muestra común de variaciones empieza en 1994. Se compara el aumento del balance financiero consolidado con cuatro mejoras económicas simultáneas. El remuestreo por bloques considera la dependencia de años cercanos. La división por déficit previo es exploratoria. Las políticas de Reino Unido y Uruguay son referencias de contexto, no grupos de control. No hay identificación causal ni estimación de efectos partidarios. Seguridad, salud y pobreza se muestran en las series históricas y no se imputan a los siete índices.

### Qué se supone

Los vectores del juego son juicios editoriales con incertidumbre alta. Cada opción explicita en model.js sus siete cambios inmediatos y diferidos. No fueron ajustados a rendimientos históricos de partidos. Oferta educativa mide capacidad hipotética. Se eliminaron el beneficio automático por aprendizaje y su transferencia a productividad. Sobre 50 se atenúan las ganancias en proporción al margen hasta 100. Se resta un punto por oferta anterior mayor que 55, margen fiscal menor que 25 o servicios menores que 40, acumulables. Son parámetros de diseño, no resultados pedagógicos. El índice de satisfacción es una media sin validación por encuestas.

La búsqueda elige una política por año. Se maximiza la menor ganancia de los siete índices contra su inicio, no la suma. Se descartan caminos con deuda final mayor a 360 o algún índice menor a 25. Los escenarios de tensión restan 5,3 unidades de ingreso durante tres años, en unidades ficticias. La sensibilidad altera el tamaño de efectos positivos y negativos para seis dimensiones, manteniendo el presupuesto. Estos ensayos no validan las reglas estructurales y no miden probabilidades reales. Los perfiles fijos no tienen la ventaja de selección de la combinación. La simulación y la evidencia histórica son ejercicios independientes.

## Versión 0.7 · Comparación internacional

[Comparar años](https://gabgiani.github.io/presidente/?v=07#estudio-2). El calendario común es 2023–2025. La comparación por plazo utiliza tres observaciones consecutivas desde 2023 para Argentina, 2009 para Reino Unido y 2019 para Uruguay. La tercera vista busca años de partida parecidos sin seleccionar por desenlace. La muestra incluye economías individuales de economies.txt y excluye la Argentina y agregados regionales.

Para actualizar match.json ejecutar `python3 match.py` con acceso a FMI DataMapper o pasar como argumento una carpeta de respuestas JSON nombradas por código, sin extensión. Se utilizan GGXCNL_NGDP, GGXWDG_NGDP, PCPIPCH, NGDP_RPCH y opcionalmente LUR. Se ordenan los años 1983–2023 con datos completos al inicio por distancia euclídea, dividiendo las diferencias por márgenes de 2, 30, 50, 3 y 3 puntos porcentuales. Estos umbrales son exploratorios. La condición de coincidencia exige cumplir cada margen por separado. Las revisiones del FMI pueden modificar el orden. El recorte publicado contiene los seis casos más cercanos de cada variante y sus dos años posteriores. No representa un control causal.

## Versión 0.8 · Reglas comunes y estabilidad

Cuatro reglas nuevas valen para cualquier recorrido y no dependen del perfil político. Son supuestos de diseño, sin calibración.

1. Límite de crédito. La deuda no puede superar 360, un 20 % sobre la heredada. Pasado ese punto el faltante se cubre con emisión, con el mismo efecto sobre precios que la emisión elegida.
2. Inflación postergada. Congelar las tarifas en el año 2 evita el shock de 2 puntos de ese año y lo traslada al año 4, por el mismo monto.
3. Rendimiento decreciente. Por encima de 50, la mejora directa y diferida de cada índice se multiplica por el margen restante hasta 100 dividido por 50 y se redondea. Las pérdidas se aplican completas. La regla reemplaza a la que antes solo regía para oferta educativa.
4. Mejora sostenible. El informe y el comparador marcan si la inflación no supera el 10 % recibido y si la deuda queda por debajo del límite. No modifica la satisfacción.

Las partidas nuevas empiezan con las líneas políticas ocultas. Tadeo y Olivia, personajes originales, comentan cada firma y la forma de financiarla, con un chiste para cada vía. GoatCounter cuenta visitas y avance sin registrar opciones.

La base suma dos series no oficiales de inflación de diciembre contra diciembre, City/Congreso 2008–2014 e IPCBA 2013–2019, para un total de 34 series y 885 observaciones. Provienen de una recopilación secundaria y deben verificarse en fuente primaria antes de citarse.

Límites conocidos. Los vectores de cada opción y los guiones de los tres perfiles siguen siendo juicios editoriales, y de ellos depende qué perfil termina mejor. El margen fiscal baja en casi todas las partidas porque casi todas las opciones tienen costo fiscal. Ejecutar `node analysis.cjs` tarda varios minutos.

## Versión 0.9 · Seguridad

Seguridad es el octavo índice, empieza en 50 y pesa doble en la satisfacción. Los años 13 y 19 pasan a ser decisiones sobre delincuencia, en lugar de La escuela rural y El río baja. En cada una, las tres opciones suman la misma mejora total de seguridad y difieren en plazo y costo. Son supuestos editoriales. La clave de guardado cambia a presidente-v2, así que las partidas anteriores no se retoman. La pestaña Historia muestra la serie elegida por etapa de gobierno y deja el panel de secundaria para las series de aprendizaje.

## Versión 0.10 · La calle y las cuentas

Cada año tiene dos firmas. La calle conserva los veinte capítulos de `chapters`. Las cuentas suman veinte dilemas macro en `macro`, dentro de docs/model.js, cada uno con título, escena, un evento que ocurre se firme lo que se firme y tres posturas. Los tres gabinetes proponen posturas distintas cada año y su guion de cuentas es el cuarto elemento de cada entrada de `teams`. La coincidencia final se cuenta sobre 40 firmas. La partida guarda `path` para la calle y `plan` para las cuentas; en la fase `macro`, `path` lleva una firma más. La clave de guardado pasa a presidente-v3 y `rankingRules` a 2.

Los dilemas macro y los consejos de los asesores son un borrador editorial. Están para reescribirse. Los efectos de cada postura se describen con campos opcionales, documentados sobre `macro`: `f` y `f2` para el impacto fiscal de hoy y de dentro de dos años, `i` para los índices, `r` para las reservas, `p` para la inflación, `hold` para la inflación postergada, `d` y `pay` para la deuda y `fin` para cubrir el faltante con emisión o con impuestos. Los dos últimos años no admiten `f2` ni `hold`.

Reglas que conectan las dos firmas. Son supuestos de diseño, sin calibración.

1. La calle entra a las cuentas. El costo fiscal de la medida llega al presupuesto del año, y la recaudación suma un billón por cada 5 puntos de empleo sobre el inicial.
2. Las cuentas entran a la calle. Cada postura mueve índices y, por su impacto fiscal, el margen fiscal.
3. El crédito se encarece con la deuda. La tasa es 4 % con la deuda heredada y sube un punto cada 30 billones, con piso de 3 %. Reemplaza al 4 % fijo.
4. Las reservas importan. Con inflación sobre 10 % se pierden mil millones por cada 5 puntos. Si el año empieza con menos de 15, hay devaluación y la inflación suma 3 puntos. Con 45 o más, resta 1.
5. Sin otra indicación, el faltante se cubre con caja y después con deuda. La elección entre cuatro vías de financiación desaparece: emitir o cobrar impuestos son posturas de algunos dilemas.
6. La mejora sostenible exige además que las reservas no estén en zona crítica.

Asesores. docs/asesores.js define tres asesores, uno por gabinete, con una frase por año para la calle y otra para las cuentas. Milei y Kicillof aparecen como caricaturas y Vera es un personaje original, porque el pragmatismo no tiene referente partidario. Los consejos los inventó el juego según cada escuela y no son declaraciones de las personas reales. Con el modo ciego activo no se muestran.

El comparador y el laboratorio dejan de ofrecer un selector de financiación: cada gabinete sigue su guion en la calle y en las cuentas, y la combinación mixta de results.json elige las dos firmas de cada año. Ejecutar `node analysis.cjs` tarda unos segundos. Con el borrador actual, los guiones completos terminan en 62, 52 y 57 de satisfacción para el libertario, el kirchnerista y el pragmático; solo el primero queda sostenible. La calle kirchnerista cuesta 112 billones en veinte años contra un margen de crédito de 60, y eso pesa más que cualquier postura de cuentas.

## Versión 0.11 · La agenda la arma el país

El libro tiene 40 capítulos de la calle para 20 años. Ya no vienen en orden fijo: cada año llega el capítulo que más piden los indicadores. La regla está en docs/model.js y es determinista, así que una partida se reproduce solo con sus firmas.

1. `topics` asigna a cada capítulo un indicador y un tipo. Un problema llega cuando su indicador está flojo. Una oportunidad llega cuando está alto.
2. `urgency` mide cuánto pide cada capítulo: los puntos que le faltan al indicador para llegar a 55 si es un problema, o los que tiene por encima de 58 si es una oportunidad. Un problema con el indicador en 60 o más queda al final de la fila.
3. `upcoming` elige el más urgente entre los capítulos que no salieron. Ningún capítulo se repite. El indicador del año anterior descansa un año aunque siga sin resolverse, y solo vuelve enseguida si no queda otro tema. Los empates se resuelven por orden del libro.
4. `fixed` conserva tres hitos iguales para todos: el capítulo inicial, el litio del año 10 y el cierre.
5. `reason` explica por qué llegó cada capítulo. La pantalla lo muestra como «Por qué llega ahora».

`simulate` devuelve además `agenda`, `why` y `path`, y cada entrada de `log` lleva su capítulo `c` y la opción `j`. Si en lugar de las firmas recibe un gabinete, lo hace firmar cada capítulo según su guion. El guion de la calle de cada gabinete (`teams[j][2]`) se lee por capítulo; el de las cuentas sigue por año. Las reservas, los pagos de deuda y los golpes de precios propios de un capítulo viajan con el capítulo (`flows`, `supply`, `repressed`). Los dilemas de las cuentas siguen con año fijo.

Consecuencias. Dos partidas distintas ya no enfrentan los mismos veinte problemas, y cada gabinete enfrenta los que le traen sus propios resultados. La coincidencia se mide capítulo por capítulo. `rankingRules` pasa a 3 y las partidas guardadas con la versión anterior cambian de recorrido. En la prueba de sensibilidad, la combinación mixta se expresa por capítulo y, ante uno que no enfrentó, sigue el guion pragmático.

Medición sobre partidas al azar, incluida en `node test.cjs`. Con el orden fijo, el 30 % de los problemas llegaba con su indicador en 60 o más y pasaba en todas las partidas; un problema de inseguridad llegaba con seguridad en 55 o más casi la mitad de las veces. Con la agenda, menos del 0,1 % de los problemas llega con el indicador alto.

Los veinte capítulos nuevos (del 21 al 40) y los consejos de sus asesores son un borrador editorial. Los comentarios de Tadeo y Olivia de esos capítulos también son borrador: Tadeo mira cada medida con ojo de comerciante y Olivia pregunta lo incómodo. Con decisiones al azar, varios aparecen poco: son reserva para partidas en las que un indicador queda desatendido.

### Compartir el resultado

El informe final trae una tarjeta con el barrio como quedó, el puntaje y el veredicto, y botones para X, Facebook, LinkedIn y WhatsApp, además de copiar el enlace, descargar la imagen y abrir el menú de compartir del dispositivo. Todo está en docs/share.js.

Facebook y LinkedIn no aceptan texto: muestran el título y la imagen de la página enlazada, y la leen sin ejecutar código. Por eso cada resultado posible tiene una página estática en docs/r/, con el puntaje en el título y un botón para jugar. Son 202 páginas (puntaje de 0 a 100, con mejora sostenible o en riesgo) y diez imágenes, una por nivel y por veredicto. El enlace solo dice el puntaje y si la mejora es sostenible, nunca las decisiones.

Las páginas se generan con `node share.cjs`, que toma la dirección del sitio de la etiqueta `og:url` de docs/index.html. Si el sitio se muda, hay que cambiar esa etiqueta, volver a generar las páginas y regenerar las imágenes: card.html dibuja la tarjeta de un nivel con `?t=0..4&ok=1|0&host=dirección` y se captura a 1200 × 630. Los niveles y sus nombres están en `tiers`.

## Versión 0.12 · Los diarios y las fuentes

### Diarios y humor social

Cada año salen dos diarios ficticios (docs/diarios.js): El Trombón, opositor, y El Bombo, oficialista. Cada uno titula solo con lo que le conviene del mismo año. Olivia invita a leerlos y el informe final guarda las veinte tapas.

El humor social (docs/model.js, `nextMood`) empieza en 50. Lo que mejora suma un punto y lo que empeora resta dos; una devaluación, la emisión forzada o una tasa mayor a 15 restan más, y cada año vuelve un cuarto del camino hacia 50. Con humor menor a 32, una firma que le quita trabajo o plata a la gente termina en paro (baja productividad y seguridad). Con humor menor a 18 hay protestas (baja seguridad). Son supuestos del juego: ninguno está calibrado con datos.

### En qué se basa cada asesor

docs/fuentes.js declara, para los tres asesores en los 40 capítulos y los 20 años, un nivel de respaldo, una explicación y un enlace: Lo hizo, Lo propuso, Lo dice su escuela, Lo hizo un gobierno afín, Lo hizo otro país, Lo respalda un estudio u organismo, o Supuesto del juego. node test.cjs exige enlace en todo lo que no sea supuesto. No comprueba que la página siga en línea ni que diga lo que la explicación resume: los enlaces se abrieron el 13/12/2026 y hay que volver a revisarlos.

Límites conocidos:

- Varias fuentes son notas de prensa o resúmenes, no la norma original (la plataforma 2023 de Milei, entre ellas).
- El decreto del canje de 2005 y la ley chilena de balance estructural enlazan a copias de Justia.
- Muchas fuentes respaldan una medida parecida y no idéntica; la explicación dice en qué difiere.
- El pragmatismo es la línea con más supuestos.

### Opciones reescritas según las fuentes

Alquileres (derogar la ley), emergencia agropecuaria, vivienda con crédito subsidiado, renta del litio en obras, contratación flexible en lugar de inmigración, policía con más agentes, estabilidad fiscal para grandes inversiones y la medida contra la inflación del año 2. En cárceles, Kicillof y Vera intercambiaron su propuesta. Los textos, consejos y diálogos cambiaron juntos.

## Versión 0.13 · Una ventana para decidir

La página muestra el problema, tres tarjetas grandes y, bajo la ciudad, un tablero de iconos con los ocho indicadores. Cada problema abre una ventana (docs/decision.js) con las tres propuestas lado a lado: asesor, medida, consejo y, sin desplegables, en qué se basa. En el teléfono se pasa de una a otra tocando las caras.

Al tocar una propuesta se ve su efecto directo (este año y en dos años, o el cierre del año en las cuentas) y recién entonces aparece el botón de firmar. Esto cambia el juego: antes los efectos en los indicadores se conocían después de firmar. La ventana se puede cerrar para mirar la ciudad y reabrir desde las tarjetas.

## Versión 0.14 · Todo en una pantalla

El juego ocupa el alto de la ventana y la página no se desplaza, como el panel de un juego de gestión (docs/shell.js y docs/shell.css). Arriba quedan a la vista la satisfacción, el humor social, la caja, la deuda, las reservas y la inflación; la satisfacción abre los ocho índices.

Después de firmar, Tadeo y Olivia entran desde los costados con globos de historieta, los dos diarios llegan girando y el resto se reparte en pestañas: Diarios, El país y Las cuentas. El informe final también usa pestañas. Las animaciones se apagan si el sistema pide menos movimiento.

Límites: Las pestañas con mucho contenido se desplazan por dentro. En pantallas de menos de 540 px de alto vuelve el desplazamiento normal.

## Versión 0.14 · Términos y filtro de Vera

Antes de jugar se muestra una pantalla de términos (docs/terms.js) con una caricatura de Carlos Menem. Se acepta una vez por navegador.

En modo ciego las propuestas son proyectos sellados A, B y C, y el modo se elige con un selector.

Vera tiene un filtro: medida ya probada, que la caja pueda pagar y que se pueda revertir. «Probado» sale de las fuentes; «Se paga» significa que no es la más cara de las tres; «Reversible» es un juicio editorial (docs/decision.js). De sus 60 medidas, 47 pasan las tres; 6 fallan en caja y 7 en reversibilidad. No se cambiaron medidas ni efectos.

Se agregaron fuentes a las 46 medidas de Vera que no tenían. Muchas son análogas y cada una dice qué parte sigue siendo supuesto. Las que rigieron en Argentina figuran como «Se aplicó en Argentina», no como «Lo hizo».

## Versión 0.15 · Evidencia y comparador en pestañas

Las cuatro secciones de Evidencia y el comparador de 20 años también entran en una pantalla: cada una se reparte en pestañas que recuerdan cuál estaba abierta al cambiar un selector o el año. Las 40 firmas se leen de a cinco años. En el teléfono, y en las pestañas con mucho texto, el desplazamiento ocurre dentro del panel.

En el teléfono todo se recorre hacia abajo: el prólogo, donde se elige cómo jugar, ya no abre una segunda columna fuera de pantalla, y las tablas y pestañas del informe final entran a lo ancho.

## Versión 0.15.1 · Celulares

En pantallas angostas, el resultado del año y el informe final se desplazan completos hacia abajo (antes los diarios quedaban cortados y sin scroll). El botón «Pasar al año…» queda fijo abajo y la historieta se achica.

## Versión 0.16 · Rejugabilidad y accesibilidad

- **Finales** (`docs/logros.js`): ocho lecturas de cómo quedó el país, de «La caja vacía» a «Cuentas sanas, país mejor». Cada una dice qué la provocó. Gana la primera cuyo requisito se cumple.
- **Logros**: trece metas concretas («Sin default», «Cero emisión», «Paz social», «Fiel a tu escuela»…). Se calculan con la partida terminada, sin tocar el modelo. Se recuerdan solo en el navegador (`presidente-logros`).
- **Modo oscuro**: sigue al sistema o se elige en el pie de página (`presidente-tema`). Se invierte la página y se vuelven a invertir las ilustraciones.
- `node test.cjs` verifica que los ocho finales y los trece logros se puedan conseguir.
- Planes pendientes en `PLAN.md`: escenarios de arranque y matriz productiva.

## Versión 0.17 · Escenarios y dos modos

- **Escenarios de arranque** (`docs/escenarios.js`): «Hoy», «Datos de 2001», «Datos de 2015» y «Datos de 2023». Cada uno parte de los datos reales del año (Banco Mundial y FMI, la misma base del laboratorio) y los traduce a los ocho indicadores, las reservas, la deuda, la inflación y el faltante de recaudación con reglas visibles. Los cambios se comprimen (`scenarioTune`) para que los arranques difíciles sigan siendo jugables: es una hipótesis del juego, no una réplica de la época. Con jugadores de prueba, los cuatro tienen salida: una búsqueda dirigida llega a mejora sostenible en todos.
- **Dos modos, a elección en el prólogo.** *Principiante*: el juego anual de siempre. *Experto*: un año mes a mes (`mandato/`), que recibe el escenario en la dirección (`?e=2015`). Solo el modo principiante tiene ranking.
- Los umbrales de finales y logros pasan a medirse contra el arranque (puntos de mejora), no contra un puntaje fijo. En el arranque «Hoy» dan lo mismo que antes. Logro nuevo: «Con viento en contra».
- El estudio «Probar la combinación» del laboratorio y el ranking se calculan siempre con «Hoy» (`inDefault`).
- **0.17.1 · Arranque en dos pantallas.** «Empezar la partida» abre «Nueva partida»: dificultad (*Fácil*, año por año; *Difícil*, mes a mes) y país de arranque, con una etiqueta de cuánto cuesta cada uno. «Fácil» sigue al prólogo de los asesores; «Difícil» abre `mandato/`. Los nombres anteriores eran principiante y experto.
- En el juego mes a mes, las firmas del mes quedan a la vista: cada respuesta firmada muestra cuántas firmas usa (algunas usan dos), el pie cuenta las usadas y la ventana explica en qué se fueron cuando no alcanza.
- **0.17.2 · Más variedad y caja a la vista.** Los diarios tienen cinco titulares por tema y avanzan por la lista según cuántas veces ese tema ya fue tapa (`pressTopics`, `frontPages`), con cintillos y bajadas que rotan. En el juego mes a mes, Tadeo y Olivia tienen varias frases por situación y una por mes del año (`countryTalk`), y mes por medio la tapa habla del dólar, las reservas, la pobreza o el ánimo (`monthPress`).
- En el juego mes a mes, una medida que cuesta más caja de la que hay se paga con deuda nueva si todavía hay crédito (riesgo país debajo de 1.500) y con emisión si no. La ventana lo avisa antes de firmar. `prototipo/test.cjs` verifica eso y que ningún problema de la calle se repita en el año.
- Límite conocido: en el modo experto las cotizaciones del dólar son las de hoy en todos los escenarios, porque no hay una serie histórica verificada de la brecha en la base.

## Prototipo «Mandato» · un año, mes a mes

Página aparte en `docs/mandato/` (https://gabgiani.github.io/presidente/mandato/), sin enlace desde el juego. Usa sus piezas (barrio, asesores, diarios, Tadeo y Olivia) con turnos mensuales, tres firmas por mes y un panel lateral con dólar oficial y blue, finanzas, gremios, política y campo. Solo las cotizaciones de partida (13/12/2026) son reales; el resto de los valores y efectos son supuestos del juego.

`python3 prototipo/build.py` rearma la página y `node prototipo/test.cjs` la verifica. Límites: un solo año, sin elecciones, y lo que en el juego anual llega a los dos años acá llega a los seis meses.
