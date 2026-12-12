// Olivia: personaje original del juego. Comenta el costo de cada firma, sea cual sea la corriente política.
// remarks[año][opción A, B, C], en el mismo orden que chapters de model.js.
const remarks=[
 ['Heladeras más baratas. Ahora falta que el del turno noche tenga qué poner adentro.','La fábrica respira. La heladera sale tan cara que habrá que comprarla en familia. En varias familias.','El Estado presta para modernizar. ¿Y si la máquina nueva tampoco vende?'],
 ['¡Calentito para todos! Los caños opinan distinto, pero nadie los invitó.','Pagás lo básico barato y lo demás caro. Mi abuela ya está midiendo qué es «básico».','Prometen reinvertir. Yo también prometo ordenar mi cuarto.'],
 ['Un carril ahora y el otro después. «Después» es mi lugar favorito para dejar la tarea.','Puente nuevo con peaje. Cruzar el río, ese lujo.','Puente gratis. Qué raro, yo vi que alguien lo estaba pagando.'],
 ['Hay turnos en la clínica. ¿El colectivo de las seis también se enteró?','La salud ahora sale de gira. Ojo con enfermarse el día que toca en otro pueblo.','Un hospital grande y lindo. Mientras lo construyen, ¿se puede no tener fiebre?'],
 ['Precio garantizado. Ojalá alguien me garantizara la nota antes de la prueba.','Menos retenciones para volver a sembrar. ¿Siembran o guardan? Pregunto nomás.','Riego para el futuro. Las vacas preguntan si el futuro es antes del jueves.'],
 ['Aprender trabajando y cobrando. ¿Y los chicos que viven lejos de la fábrica, aprenden por telepatía?','Cargos y tornos nuevos. El sueldo vuelve todos los meses, avisen al que hace las cuentas.','La empresa enseña y paga menos impuestos. Ojalá enseñe algo más que a usar su propia máquina.'],
 ['Edificios más altos. Los caños de abajo acaban de pedir licencia.','Alquiler social para algunos. A los otros les queda el alquiler antisocial.','Cooperativa: todos ponen. El que no puede poner, pone cara de preocupado.'],
 ['Capacitación antes de los robots. Que sea rápida, el robot no hace la siesta.','El puerto carga el doble. Los que se quedaron sin turno cargan con el resto.','Menos horas y los mismos puestos. ¿El barco sabe que tiene que esperar?'],
 ['Que paguen las grandes rentas. Si las inversiones se van, ¿les cobramos el pasaje?','Pagás la mitad después. Le dejaste un regalo al próximo presidente. Sin moño.','Deuda pagada. Las obras quedan de adorno, con valla y todo.'],
 ['Guardar para las crisis. Qué idea rara, casi de adulto. ¿Cuánto dura sin que la gasten?','Laboratorios por concurso. Que gane el mejor, y no el primo del que organiza.','Bono para todos. Lindo. El litio se saca una sola vez, el bono también se gasta una sola vez.'],
 ['Cada familia elige tutor. En mi pueblo se puede elegir entre uno y ninguno.','Una hora más de clase. Los chicos no fuimos consultados, anoten.','Ayuda donde más falta. ¿Y al que le cuesta leer en una escuela que anda bien, quién lo lee?'],
 ['Un laboratorio para certificar heladeras. El cliente de Brasil, ¿espera sentado o parado?','Pagan entre todos. Ahora falta que se pongan de acuerdo, que es lo más caro.','Aceptamos el sello de otros. Más rápido. ¿Y si el sello miente?'],
 ['La cámara filma el robo en alta definición. ¿Alguien la está mirando?','Juicios rápidos y cárceles llenas. Cuando salgan, ¿habrán aprendido algo bueno?','Clubes abiertos, buenísimo. ¿Y al que me robó ayer lo anotamos en vóley?'],
 ['Tren privado con precio libre. Libre para subir, sobre todo.','Trenes estatales. La obra empieza hoy, la carga llega cuando Dios quiera y el pliego permita.','Arreglar lo roto primero. Sospechosamente sensato. ¿Y el resto de la vía?'],
 ['Primer trabajo para los recién recibidos. ¿Y el segundo?','Menos cargas y más vacantes. La caja del Estado pide que la tengan en cuenta.','Más becas. Ojalá además haya dónde investigar, no solo dónde emigrar mejor preparado.'],
 ['Comprás lo que nadie compra. ¿Entra en el depósito o lo guardamos en tu despacho?','Salimos a buscar clientes. Que alguien lleve un mapa y los precios.','Que cada uno se reconvierta. ¿Me explicás en qué se convierte un señor de 58 años?'],
 ['Llegan inversores y suben las tarifas. La luz vuelve, el susto viene en la factura.','Baterías en las escuelas. Ahora no hay excusa para no tener clase. Muy mal hecho.','Central nueva en dos años. Traigan velas para el mientras tanto.'],
 ['Inglés y mentorías. Sorry, ¿y el que no tiene computadora?','Un polo tecnológico. Suena importante. ¿Los egresados se quedan o solo sacan la foto?','Cobrar del exterior sin tanto trámite. ¿Un trámite menos? Esto es histórico.'],
 ['Conocen bien el barrio. Ojalá no conozcan también al que no deberían.','Llegan con todo. Y cuando se vayan, ¿quién se queda?','Seguir la plata. Las heladeras esperan en la fila del escáner, muy ordenadas.'],
 ['Menos deuda para el que viene. Ojalá el que viene lo agradezca y no la vuelva a pedir.','Formación para pymes que exportan. ¿Y la que todavía no exporta ni a la esquina?','Más becas y educación. Me conviene, así que disimulo mi entusiasmo.']
];
const oliviaFace='<svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true" style="flex:none"><circle cx="32" cy="32" r="31" fill="#d9eaf0"/><path d="M12 64Q14 46 32 46T52 64Z" fill="#e3763f"/><path d="M15 28Q9 40 14 50M49 28Q55 40 50 50" stroke="#7a3f24" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="32" cy="30" r="17" fill="#f2c29b"/><path d="M15 28Q17 10 34 12T49 28Q38 26 31 18Q26 27 15 28Z" fill="#7a3f24"/><g fill="none" stroke="#112f48" stroke-width="1.8"><circle cx="25" cy="31" r="5.5"/><circle cx="39" cy="31" r="5.5"/><path d="M30.5 31h3M26 41q6 2 11-2"/></g><g fill="#112f48"><circle cx="25" cy="31" r="1.6"/><circle cx="39" cy="31" r="1.6"/></g></svg>';
// Tadeo: el otro personaje original. Señala lo que se gana; Olivia le contesta con lo que se paga.
const cheers=[
 ['¡Heladeras baratas y ayuda para buscar trabajo!','¡Se salvaron los turnos! La fábrica sigue abierta.','¡Máquinas nuevas! Así la fábrica compite en serio.'],
 ['¡Todos con la estufa prendida!','El que menos tiene paga menos. Redondo.','¡Van a comprar equipos nuevos! Se acabaron los parches.'],
 ['¡Vuelven los camiones!','¡Puente sin poner la plata de entrada!','¡Puente gratis y trabajo para la gente de acá!'],
 ['¡Turnos ya, sin construir nada!','¡El médico va hasta tu pueblo!','¡Hospital propio y con transporte!'],
 ['¡Los campos siguen con gente trabajando!','Con más plata en el bolsillo, vuelven a sembrar.','¡Con riego, la próxima sequía nos agarra preparados!'],
 ['¡Aprenden un oficio y encima cobran!','¡Tornos nuevos y más profes!','Las empresas saben qué técnicos necesitan.'],
 ['¡Grúas por todos lados! Van a sobrar departamentos.','¡Alquiler barato para el que más lo necesita!','¡Los vecinos se organizan y tienen casa propia!'],
 ['Nadie queda tirado: primero aprenden, después llega el robot.','¡El doble de carga! El puerto vuela.','¡Todos conservan el trabajo y salen más temprano!'],
 ['Las obras siguen y ponen más los que más tienen.','¡Respiramos! Pagar menos hoy es un alivio.','¡Deuda saldada! No debemos ese bono nunca más.'],
 ['Cuando venga la mala, tenemos con qué.','¡Vamos a inventar cosas acá!','¡Guardias abiertas y un bono en el bolsillo!'],
 ['Cada familia elige lo que le sirve.','¡Una hora más para todas las escuelas!','La ayuda va derecho a quien la necesita.'],
 ['¡Vamos a vender heladeras a Brasil!','Entre varios sale más barato exportar.','¡El barco puede salir ya!'],
 ['¡Cámaras y patrulleros donde hace falta!','¡El que la hace, la paga, y sin esperar diez años!','¡Los pibes en la cancha y no en la esquina!'],
 ['¡Entra plata para arreglar la vía!','¡Trabajo en las obras y tren propio!','Arreglamos lo urgente y los silos vuelven al puerto.'],
 ['¡Los jóvenes se quedan a trabajar acá!','¡Aparecieron vacantes!','¡Vamos a tener científicos propios!'],
 ['¡Nadie pierde el sueldo!','¡Clientes nuevos! El mundo es grande.','Las fábricas cambian a lo que sí se vende.'],
 ['¡Más electricidad y la ponen los inversores!','¡Escuelas y fábricas con luz, pase lo que pase!','¡Central nuestra para toda la región!'],
 ['¡Vamos a vender programas al mundo!','¡Un campus lleno de inventos!','¡Ahora sí se puede cobrar sin vueltas!'],
 ['¡Más policías de acá y el Estado en la cuadra!','¡Llegan refuerzos! Se les acabó la fiesta.','¡Caen los jefes, no solo el que reparte!'],
 ['El próximo gobierno arranca más liviano.','¡Más pymes aprendiendo a exportar!','¡Más chicos pueden terminar de estudiar!']
];
const tadeoFace='<svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true" style="flex:none"><circle cx="32" cy="32" r="31" fill="#f6e3b4"/><path d="M12 64Q14 46 32 46T52 64Z" fill="#327c99"/><circle cx="32" cy="31" r="17" fill="#c98d62"/><path d="M15 26Q17 9 32 10T49 26Z" fill="#2f7a55"/><path d="M40 23h18v5H42Z" fill="#2f7a55"/><g fill="#112f48"><circle cx="25" cy="32" r="2"/><circle cx="39" cy="32" r="2"/></g><path d="M23 39Q32 49 41 39Z" fill="#fff" stroke="#112f48" stroke-width="1.6"/></svg>';
function bubble(face,name,text){
 return '<div style="display:flex;gap:14px;align-items:center;background:#fffdf6;border:1px solid #c2c8c4;border-radius:12px;padding:14px;margin:12px 0">'+face+'<div><b>'+name+'</b><br>'+text+'</div></div>'
}
function chat(i,j){return bubble(tadeoFace,'Tadeo',cheers[i][j])+bubble(oliviaFace,'Olivia',remarks[i][j])}
function oliviaSays(text){return bubble(oliviaFace,'Olivia',text)}
// Chistes sobre las cuentas del año. Hay uno por cada forma de financiar, para que ninguna quede sin su ironía.
const moneyJokes={
 forced:[['¡No importa! Si no prestan, imprimimos.','El banco aprendió a decir que no. La impresora todavía no. Los precios, menos.'],['¿Cómo que no hay más crédito? ¡Si siempre pagamos… a veces!','Llegamos al límite de la tarjeta. Ahora pagamos con billetes recién horneados, y se nota en el almacén.']],
 back:[['¿Por qué sube todo, si este año no tocamos las tarifas?','Es la factura del invierno congelado. Llegó tarde, pero llegó.'],['¡Yo creía que eso ya estaba pagado!','Estaba postergado, que es como pagado pero al revés.']],
 loan:[['¡Nos prestaron! Problema resuelto.','Problema mudado. Ahora vive en el año que viene, y cobra intereses.'],['Con el préstamo alcanza para todo.','Para todo menos para devolverlo. Detalles.']],
 print:[['¡Con la emisión alcanzó la plata!','Sí. Lástima que a la plata ya no le alcanza para nada.'],['Billetes nuevos, ¡qué lindo olor a tinta!','El kiosquero también los olió. Ya remarcó.']],
 draw:[['¡Usamos los ahorros, para eso estaban!','Estaban. Qué verbo triste cuando va en pasado.'],['Menos mal que había caja.','Había. Para la próxima crisis traigan otra caja.']],
 tax:[['¡Cerramos las cuentas sin deberle a nadie!','Las cerraron con mi alcancía. Bueno, con la de mis papás.'],['Un impuestito más y listo.','«Impuestito». El diminutivo no vino con descuento.']]
};
function moneyChat(m,i){
 const key=m.forced?'forced':m.back?'back':m.tax?'tax':m.print?'print':m.loan?'loan':m.draw?'draw':'';
 if(!key)return '';
 const [a,b]=moneyJokes[key][i%2];
 return bubble(tadeoFace,'Tadeo',a)+bubble(oliviaFace,'Olivia',b)
}
// Cierre: mira el resultado y las cuentas, no el partido.
function oliviaFinal(sim){
 const gains=sim.state.map((v,k)=>v-base[k]),worst=gains.indexOf(Math.min(...gains)),best=gains.indexOf(Math.max(...gains));
 let text=`Lo que más creció: ${labels[best].toLowerCase()}. `+(gains[worst]<0?`Lo que pagó la fiesta: ${labels[worst].toLowerCase()}.`:`Lo que menos creció: ${labels[worst].toLowerCase()}.`);
 if(sim.money.debt>initialBudget.debt)text+=` Y la deuda pasó de ${initialBudget.debt} a ${fmt(sim.money.debt)}. Gracias, la pago yo cuando sea grande.`;
 else text+=' La deuda no creció. Estoy buscando de qué quejarme, dame un minuto.';
 if(sim.money.rate>initialBudget.rate)text+=` Ah, y los precios suben ${fmt(sim.money.rate)} % por año. Lo que ganaste, gastalo rápido.`;
 return oliviaSays(text)
}
