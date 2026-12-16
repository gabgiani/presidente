# Plan · lo que todavía no está construido

Dos ideas que necesitan datos verificados antes de escribir código. Nada de esto está en el juego.

## 1. Escenarios de arranque · construido en 0.17

Hecho: ver el README (versión 0.17). Queda pendiente:
- **Dólar, brecha y riesgo país del modo experto** por escenario. Hace falta una serie histórica verificada de la cotización oficial, la paralela y el riesgo país en cada fecha de arranque. Mientras tanto se usan las cotizaciones de hoy.
- **Pobreza** de 2001 y 2015: la base no tiene dato comparable.
- **Revisión de las reglas de traducción** (`scenarioRules` y `scenarioTune`) con alguien que conozca cada período, y publicar la tabla de qué dato mueve qué indicador.
- **Laboratorio y ranking por escenario**, en lugar de fijarlos en «Hoy».
- Calibrar de nuevo los umbrales de los finales por escenario, hoy medidos como puntos sobre el arranque.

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
