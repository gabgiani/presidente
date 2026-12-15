# Plan · lo que todavía no está construido

Dos ideas que necesitan datos verificados antes de escribir código. Nada de esto está en el juego.

## 1. Escenarios de arranque (2001, 2015, 2023)

**Idea.** Elegir al empezar con qué país se arranca. El motor es el mismo; cambia el punto de partida y el margen de maniobra.

**Qué cambia en el modelo** (`docs/model.js`)
- `base` (los ocho indicadores iniciales) y `initialBudget` (caja, deuda, reservas, inflación): hoy son constantes globales. Habría que volverlos parte de un objeto «escenario» que viaja con la partida guardada.
- `debtLimit`, `lowReserves` y `highReserves` por escenario: no es lo mismo el tope de crédito en 2001 que en 2023.
- Qué hace `steady()`: la vara «inflación no mayor que la recibida» se vuelve exigente o regalada según el punto de partida. Hay que revisarla escenario por escenario.

**Qué se rompe si solo cambian los números**
- `results.json` y `analysis.cjs` (la mejor combinación) se calculan para un único arranque. Con otro escenario, el laboratorio «Probar la combinación» tendría que ocultarse o recalcularse.
- Las páginas de `docs/r/` y las imágenes de nivel de la tarjeta son por puntaje, no por escenario: el enlace compartido tendría que decir cuál fue.
- Los guiones de los tres gabinetes (`teams`) y las pruebas que dicen que todos los recorridos dan valores finitos.
- Los umbrales de los finales y los logros (`docs/logros.js`) se calibraron para el arranque actual.

**Datos reales que hacen falta, cada uno con su fuente** (a verificar una por una; no se carga ningún número sin enlace)
- Inflación anual, desempleo, pobreza: INDEC.
- Reservas internacionales y tipo de cambio: BCRA.
- Deuda pública, resultado fiscal: Ministerio de Economía y FMI (WEO / Fiscal Monitor). Ya hay una base en `docs/argentina.json` desde 1983 que se puede reutilizar.
- Contexto de cada año: qué problema abre cada arranque (cuasi-monedas y corralito en 2001; cepo y brecha en 2015; inflación alta y reservas negativas en 2023). Se redacta como hipótesis, sin atribuir intenciones.

**Pasos propuestos**
1. Tabla de arranque por escenario, con fuente y fecha de cada dato.
2. Parametrizar el modelo sin cambiar el arranque actual; las pruebas existentes tienen que seguir pasando.
3. Selector en el prólogo, con una descripción neutral de cada punto de partida.
4. Recalcular laboratorio y páginas de compartir, o esconderlos fuera del escenario por defecto.
5. Recalibrar finales y logros con partidas al azar por escenario.

**Riesgo.** Un escenario real se lee como una opinión sobre ese gobierno. Se muestran los datos de partida, no el nombre de quien gobernó, y la descripción no sugiere qué «debió» hacerse.

## 2. Matriz productiva y exportaciones agropecuarias

**Idea.** Simular qué pasa con las cuentas del país si la composición de lo que se produce y se exporta fuera distinta, empezando por la exportación agropecuaria.

**Por qué espera.** Es la idea más ambiciosa y la más expuesta a críticas. Sin series reales, cualquier número sería una invención con apariencia de dato.

**Datos que hacen falta (con fuente)**
- Composición de las exportaciones por rubro y su evolución: INDEC (intercambio comercial argentino).
- Retenciones y recaudación asociada: Ministerio de Economía / ARCA.
- Aporte de cada sector a divisas, empleo y PBI: INDEC (cuentas nacionales) y datos de empleo registrado.
- Elasticidades y tiempos de reconversión: literatura académica citada; si no hay un número defendible, se presenta un rango y se dice que es supuesto.

**Cómo encajaría en el modelo.** Un módulo de sector con participación en exportaciones, empleo y recaudación. Hoy el juego ya tiene el índice «Exportaciones», el flujo de reservas (`flows`) y la recaudación ligada al empleo. La matriz entraría como una variable más de la partida, con efectos diferidos a varios años.

**Cuándo se empieza.** Cuando existan al menos tres series reales verificadas y se haya decidido qué se muestra como dato y qué como supuesto del juego. Hasta entonces queda solo como plan.
