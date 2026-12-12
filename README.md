# Presidente · Elegí tu propia Argentina

[Jugar en GitHub Pages](https://gabgiani.github.io/presidente/?v=09)

Versión piloto 0.9. Libro interactivo para que el lector contraste su preferencia inicial con sus decisiones ante costos concretos. La pregunta de prueba es si, después de jugar, puede explicar una concesión que hizo y qué alternativa descartó.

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
