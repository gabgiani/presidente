# Presidente · Elegí tu propia Argentina

[Jugar en GitHub Pages](https://gabgiani.github.io/presidente/)

Versión piloto 0.5. Libro interactivo para que el lector contraste su preferencia inicial con sus decisiones ante costos concretos. La pregunta de prueba es si, después de jugar, puede explicar una concesión que hizo y qué alternativa descartó.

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

Las partidas anteriores se reconstituyen cubriendo faltantes con deuda. La comparación política usa la misma regla financiera del jugador en cada año y toma deuda como opción residual. El test de escenarios financieros comprueba identidades de caja, reservas y deuda. No se recogen datos de jugadores.

## Versión 0.4

Desde Simular 10 años se comparan tres perfiles ficticios con financiación común y se puede reproducir año por año. Los nombres de los políticos son referencias orientativas. Las medidas y sus resultados son invenciones del juego. La satisfacción se obtiene con el promedio redondeado de empleo, poder de compra, servicios, margen fiscal y productividad. Cada variable pesa 20 %. Los niveles bajos llegan a 39 y los altos empiezan en 60. No equivale a una encuesta de opinión ni a una proyección electoral.

## Versión 0.5 · Veinte años

El piloto actual recorre 20 años y 60 alternativas. En el comparador se puede elegir la curva de cualquiera de los siete indicadores, cambiar la financiación y recorrer las dos décadas. Educación representa acceso y aprendizaje. Exportaciones mide capacidad exportadora en una escala de 0 a 100. La satisfacción es el promedio redondeado de los siete índices. Las firmas guardadas se conservan y el índice se recalcula. La segunda década agrega efectos de educación sobre productividad y de capacidad exportadora sobre reservas. Los supuestos numéricos están disponibles en el simulador. Las versiones anteriores se describen arriba como historial.
