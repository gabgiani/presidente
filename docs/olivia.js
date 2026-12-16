// Olivia: personaje original del juego. Comenta el costo de cada firma, sea cual sea la corriente política.
// remarks[capítulo][opción A, B, C], en el mismo orden que chapters de model.js.
const remarks=[
 ['Heladeras más baratas. Ahora falta que el del turno noche tenga qué poner adentro.','La fábrica respira. La heladera sale tan cara que habrá que comprarla en familia. En varias familias.','El Estado presta para modernizar. ¿Y si la máquina nueva tampoco vende?'],
 ['¡Calentito para todos! Los caños opinan distinto, pero nadie los invitó.','Pagás lo básico barato y lo demás caro. Mi abuela ya está midiendo qué es «básico».','Prometen reinvertir. Yo también prometo ordenar mi cuarto.'],
 ['Un carril ahora y el otro después. «Después» es mi lugar favorito para dejar la tarea.','Puente nuevo con peaje. Cruzar el río, ese lujo.','Puente gratis. Qué raro, yo vi que alguien lo estaba pagando.'],
 ['Hay turnos en la clínica. ¿El colectivo de las seis también se enteró?','La salud ahora sale de gira. Ojo con enfermarse el día que toca en otro pueblo.','Un hospital grande y lindo. Mientras lo construyen, ¿se puede no tener fiebre?'],
 ['Menos impuestos y más crédito. La plata llega antes que la lluvia; algo es algo.','Menos retenciones para volver a sembrar. ¿Siembran o guardan? Pregunto nomás.','Riego para el futuro. Las vacas preguntan si el futuro es antes del jueves.'],
 ['Aprender trabajando y cobrando. ¿Y los chicos que viven lejos de la fábrica, aprenden por telepatía?','Cargos y tornos nuevos. El sueldo vuelve todos los meses, avisen al que hace las cuentas.','La empresa enseña y paga menos impuestos. Ojalá enseñe algo más que a usar su propia máquina.'],
 ['Contrato libre. El dueño es libre de pedir; el inquilino, de buscar otro.','Crédito barato para la casa. La cuota es linda; la fila para sacarlo, larguísima.','Cooperativa: todos ponen. El que no puede poner, pone cara de preocupado.'],
 ['Capacitación antes de los robots. Que sea rápida, el robot no hace la siesta.','El puerto carga el doble. Los que se quedaron sin turno cargan con el resto.','Menos horas y los mismos puestos. ¿El barco sabe que tiene que esperar?'],
 ['Que paguen las grandes rentas. Si las inversiones se van, ¿les cobramos el pasaje?','Pagás la mitad después. Le dejaste un regalo al próximo presidente. Sin moño.','Deuda pagada. Las obras quedan de adorno, con valla y todo.'],
 ['Guardar para las crisis. Qué idea rara, casi de adulto. ¿Cuánto dura sin que la gasten?','Laboratorios por concurso. Que gane el mejor, y no el primo del que organiza.','Obras con el litio. El cartel de la obra ya está puesto; lo demás, veremos.'],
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
 ['¡Volvieron los carteles de «se alquila»!','¡Casa propia, y los albañiles comprando en el barrio!','¡Los vecinos se organizan y tienen casa propia!'],
 ['Nadie queda tirado: primero aprenden, después llega el robot.','¡El doble de carga! El puerto vuela.','¡Todos conservan el trabajo y salen más temprano!'],
 ['Las obras siguen y ponen más los que más tienen.','¡Respiramos! Pagar menos hoy es un alivio.','¡Deuda saldada! No debemos ese bono nunca más.'],
 ['Cuando venga la mala, tenemos con qué.','¡Vamos a inventar cosas acá!','¡Obras en los hospitales y obreros pidiendo el almuerzo!'],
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
// Agenda ampliada (BORRADOR EDITORIAL): capítulos 21 a 40. Tadeo mira cada medida con ojo de comerciante; Olivia pregunta lo incómodo.
cheers.push(
 ['¡Los kioscos se anotan! De a poquito, como se junta la plata.','¡Contratar sale más barato! Eso es negocio.','¡Recibo de sueldo para todos! Con recibo te fían en cualquier lado.'],
 ['¡Aumento de sueldo! Más plata en el bolsillo es más venta en el mostrador.','¡Cursos llenos! El que aprende un oficio, cobra.','¡Tomar gente es fácil! Más sueldos, más clientes.'],
 ['¡Galletitas más baratas! Vendo el doble.','¡El pan no sube más! Así la gente entra al negocio sin miedo.','¡Te devuelven plata en la tarjeta! Y esa plata vuelve al mostrador.'],
 ['¡Sube la mínima y casi no cuesta! Eso es comprar bien.','¡Bono para los abuelos! Los abuelos son los mejores clientes.','¡Las jubilaciones ya no pierden contra los precios!'],
 ['¡Cuotas para lo hecho acá! Las fábricas suman turnos.','¡Todos compran! Es el mejor día de mi vida.','¡Ahorro y ladrillos! El que guarda siempre tiene.'],
 ['¡Llega el agua a la canilla! Y alguien por fin cobra por llevarla.','¡Los vecinos tienden su propia red! Mano de obra gratis.','¡Zanjas, caños y trabajo para las cuadrillas!'],
 ['¡La ayuda va directo a tu tarjeta! Las empresas van a pelear por llevarte.','¡Combis y líneas nuevas! Donde hay clientes, hay negocio.','¡Volvió el colectivo de noche! Y el boleto, regalado.'],
 ['¡Crédito para emprender! Con plata prestada cualquiera arranca.','¡Todo el trámite desde la compu! Sin cerrar el negocio para ir a hacer la cola.','¡Abrís tu negocio en un día! Por fin.'],
 ['¡Tornos nuevos y sin arancel! Producís el doble.','¡Máquinas hechas acá y en cuotas baratas!','¡Las pymes estrenan equipos sin poner toda la plata junta!'],
 ['¡Tutor y título con oficio! Salís de la escuela sabiendo ganarte la vida.','¡Beca para todos los chicos! Cobrar por estudiar: negocio redondo.','¡Cada familia elige su escuela! Como cuando elegís dónde comprar.'],
 ['¡Dos universidades nuevas! Más egresados, más sueldos.','¡La universidad ahora cobra! Con plata se compran bancos.','¡Clases en tu pueblo! Sin pagar pasaje ni pensión.'],
 ['¡Los camiones salen al puerto! Vender es lo que hay que hacer.','¡Empieza a salir la cosecha! Descuento para el que vende más: así se hace.','¡Entra plata al Tesoro! La caja es la caja.'],
 ['¡Estado y empresas, socios! A medias en el riesgo y en la ganancia.','¡Llegan inversiones enormes y no ponemos un peso!','¡Gas barato para las casas! Y trabajo en la obra.'],
 ['¡Más patrulleros en la puerta del negocio!','¡Mejor sueldo para los policías! Al que le pagás bien, trabaja bien.','¡Más detenidos! Así se puede abrir tranquilo.'],
 ['¡Pabellones nuevos, y los construye otro!','¡Menos hacinamiento, y sale más barato!','¡Talleres adentro del penal! Producen y aprenden.'],
 ['¡Un celular robado ya no sirve! Mercadería que no se vende, no se roba.','¡Los puesteros ahora tienen trabajo en blanco!','¡Cayeron los que vendían lo robado! Competencia desleal, eso era.'],
 ['¡Más camas y turnos para todos!','¡El hospital factura! Por fin alguien hace números.','¡Cada provincia paga lo suyo! Cuentas claras.'],
 ['¡Bajan los impuestos! Música para mis oídos.','¡Las rondas siguen! Lo que funciona no se toca.','¡Clubes y plazas nuevas para los pibes!'],
 ['¡Más empleo, más premio! Pagar contra entrega, como corresponde.','¡Una fábrica gigante! Miles de sueldos para gastar en el barrio.','¡Trabajo para los talleres de acá! Que compren local.'],
 ['¡Obras en todos los barrios y aumento de sueldos!','¡Un chanchito para los años malos! Así se maneja una caja.','¡Bajan los impuestos! Todo más barato en el mostrador.']
);
remarks.push(
 ['Un puente para blanquear de a poco. Acá los puentes provisorios suelen durar treinta años.','Contratar sale más barato. La caja de los jubilados pregunta quién paga la diferencia.','Inspectores para todos. Algunos talleres bajaron la persiana justo ese día, qué casualidad.'],
 ['Suben los sueldos hoy. Los soldadores nuevos llegan en dos años; los pedidos, que esperen sentados.','Cursos de tres meses. Para soldar alcanza; para enfermera, yo esperaría un poquito más.','Contratar es más fácil. Echar, adivinen: también.'],
 ['Bajó la leche importada. El tambero de acá la mira desde la tranquera.','Precio congelado. El producto también: no aparece por ningún lado.','Le devuelven el IVA al que menos tiene. El Tesoro lo anotó en la columna de «ya veremos».'],
 ['Lo pagan las jubilaciones de privilegio. Sus dueños ya llamaron a un abogado, que también es de privilegio.','Bono y moratoria. Los abuelos festejan; la calculadora del Tesoro pidió licencia.','Cada uno ahorra para su vejez. Mi abuelo pregunta con qué iba a ahorrar si no le alcanzaba.'],
 ['Cuotas solo para lo nacional. El precio se enteró de la demanda y también se estiró.','Compran lo que quieren. Los dólares se van de viaje con las compras.','Premio por ahorrar. Fui a contarle a mi alcancía y sigue vacía.'],
 ['Agua todo el día. La boleta también llega todo el mes.','Los vecinos ponen los caños. Lo que entra, bien; lo que sale, lo charlamos después.','Obra pública con tarifa social. Si el presupuesto se seca, el caño también.'],
 ['Subsidio según ingresos. Ahora hay que hacer un trámite para demostrar que sos pobre.','Hay más colectivos. El boleto cuesta el doble, así que viajo la mitad.','Boleto barato y servicio nocturno. El déficit viaja gratis y no se baja nunca.'],
 ['Una oficina nueva para ayudarte con los catorce trámites. Con esta ya son quince.','Ventanilla única digital. «El sistema está caído» ahora también es único.','Sin habilitación previa. El control llega después; ojalá antes que el incendio.'],
 ['Máquinas importadas sin arancel. El que fabricaba tornos acá ahora los mira por catálogo.','Crédito barato para comprar nacional. La máquina llega cuando el torno viejo ya se jubiló.','Alquilás la máquina con aval del Estado. Si la pyme no paga, adiviná quién es el garante.'],
 ['Un tutor que me sigue a todos lados. Ya no se puede ni faltar tranquila.','Me pagan por ir a la escuela. No pienso discutirlo; que lo discuta el Tesoro.','La plata sigue al alumno. La escuela que se queda sin alumnos se queda sin plata, sin techo y sin tiza.'],
 ['Dos universidades más. La primera clase es dentro de cinco años; vayan anotándose.','Paga el que puede. Hay gente estudiando para demostrar que no puede.','Clases a distancia. A distancia del profesor, del laboratorio y, a veces, del wifi.'],
 ['Retenciones cero. El campo vende; el Tesoro busca monedas en el sillón.','Premio al que vende más. La silobolsa lo va a pensar hasta la próxima campaña.','Más retenciones y plazos. El campo responde con un paro, que no paga retenciones.'],
 ['Riesgo compartido. Todavía discuten quién comparte qué; el gas sigue abajo.','El gas va al mejor postor. Espero que el mejor postor a veces seamos nosotros.','El gas es del pueblo. Cada tramo del caño, por lo visto, también lo paga el pueblo.'],
 ['Patrulleros nuevos. Ojalá no cobren peaje.','Mejor sueldo y asuntos internos. Zanahoria y lupa: a ver cuál llega primero.','Más poder para la policía. ¿Incluye al comisario que cobraba?'],
 ['Una cárcel que cobra por preso. Qué incentivo raro para que haya menos.','Penas alternativas. Los vecinos piden que la alternativa quede en otro barrio.','Salen con un oficio. Ojalá afuera los contrate alguien.'],
 ['Registro de celulares. El mío ya está; faltan los otros cuarenta millones.','La feria ahora tiene registro. El celular robado todavía no se enteró.','Operativo en la feria. El puesto se mudó a tres cuadras y ya tiene clientes.'],
 ['Atiende gratis a tres provincias. Las otras veinte ya están sacando pasaje.','Cobra a las obras sociales. El que no tiene ninguna lo piensa dos veces antes de toser.','Dos provincias firmaron. La tercera dice que la factura «está en revisión».'],
 ['Menos impuestos y menos patrulleros. Los ladrones también festejan la rebaja.','Mantener lo que funciona. Qué idea aburrida; debe ser por eso que casi nunca se hace.','Clubes en lugar de patrulleros. Lindo plan; avísenle al que todavía no se anotó en el club.'],
 ['Beneficios contra resultados. A mí con la mesada no me funcionó, pero suerte.','Treinta años sin cambiar una regla. Acá no duramos ni treinta días.','Exigimos de todo. La empresa pidió el teléfono del país de al lado.'],
 ['Gastaron el excedente en gasto fijo. El excedente era de este año; el gasto, de todos.','Guardar para los años malos. Apuesto a que alguien lo rompe en un año bueno.','Sobraba plata y bajaron impuestos. Ya no sobra: problema resuelto.']
);
const tadeoFace='<svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true" style="flex:none"><circle cx="32" cy="32" r="31" fill="#f6e3b4"/><path d="M12 64Q14 46 32 46T52 64Z" fill="#327c99"/><circle cx="32" cy="31" r="17" fill="#c98d62"/><path d="M15 26Q17 9 32 10T49 26Z" fill="#2f7a55"/><path d="M40 23h18v5H42Z" fill="#2f7a55"/><g fill="#112f48"><circle cx="25" cy="32" r="2"/><circle cx="39" cy="32" r="2"/></g><path d="M23 39Q32 49 41 39Z" fill="#fff" stroke="#112f48" stroke-width="1.6"/></svg>';
function bubble(face,name,text){
 return '<div style="display:flex;gap:14px;align-items:center;background:#fffdf6;border:1px solid #c2c8c4;border-radius:12px;padding:14px;margin:12px 0">'+face+'<div><b>'+name+'</b><br>'+text+'</div></div>'
}
// i: capítulo.
function chat(i,j){return cheers[i]&&remarks[i]?bubble(tadeoFace,'Tadeo',cheers[i][j])+bubble(oliviaFace,'Olivia',remarks[i][j]):''}
function oliviaSays(text){return bubble(oliviaFace,'Olivia',text)}
// Chistes sobre las cuentas del año. Hay uno por cada forma de financiar, para que ninguna quede sin su ironía.
const moneyJokes={
 forced:[['¡No importa! Si no prestan, imprimimos.','El banco aprendió a decir que no. La impresora todavía no. Los precios, menos.'],['¿Cómo que no hay más crédito? ¡Si siempre pagamos… a veces!','Llegamos al límite de la tarjeta. Ahora pagamos con billetes recién horneados, y se nota en el almacén.'],['Billete nuevo, precio nuevo: yo ya cambié los carteles.','Si la plata se fabrica gratis, ¿por qué cada vez compra menos?'],['A mí que me paguen con lo que sea, mientras alcance para reponer.','¿Y cuando el billete valga menos que el papel?']],
 deval:[['¿Por qué sube todo de golpe?','Porque el Banco Central se quedó sin dólares y el peso se enteró.'],['¡El dólar pegó un salto!','No saltó: lo soltaron. Ya no había con qué sostenerlo.'],['Con el dólar así, lo que vendí ayer hoy no lo repongo.','¿Quién se enteró primero: el que devaluó o el que remarcó?'],['Cierro un rato para remarcar y vuelvo.','Si el peso vale menos, ¿mi mesada también se devaluó?']],
 back:[['¿Por qué sube todo, si este año no tocamos esos precios?','Es la factura de lo que se congeló hace dos años. Llegó tarde, pero llegó.'],['¡Yo creía que eso ya estaba pagado!','Estaba postergado, que es como pagado pero al revés.'],['Me llegó toda junta la boleta que no subía.','¿Congelar un precio lo baja o solo lo esconde?'],['Lo barato de antes lo estoy pagando ahora, y con recargo.','¿A quién le pasamos la cuenta de lo que no pagamos nosotros?']],
 loan:[['¡Nos prestaron! Problema resuelto.','Problema mudado. Ahora vive en el año que viene, y cobra intereses.'],['Con el préstamo alcanza para todo.','Para todo menos para devolverlo. Detalles.'],['Fiar es buen negocio… para el que cobra los intereses.','¿El que nos presta nos quiere ayudar o nos quiere cobrar?'],['Con crédito yo también lleno el local.','¿Y quién va a estar atendiendo cuando venza la cuota?']],
 print:[['¡Con la emisión alcanzó la plata!','Sí. Lástima que a la plata ya no le alcanza para nada.'],['Billetes nuevos, ¡qué lindo olor a tinta!','El kiosquero también los olió. Ya remarcó.'],['Entra más plata a la caja y me alcanza para menos mercadería.','Si hay más billetes y las mismas cosas, ¿qué cambió además del precio?'],['Hoy vendí más caro que ayer y gané lo mismo.','¿Imprimir es hacer más plata o cortar la misma en pedazos más chicos?']],
 draw:[['¡Usamos los ahorros, para eso estaban!','Estaban. Qué verbo triste cuando va en pasado.'],['Menos mal que había caja.','Había. Para la próxima crisis traigan otra caja.'],['Yo también saco de la lata cuando no cierra el mes.','¿Y la lata se vuelve a llenar sola?'],['Para eso es el ahorro: para un apuro.','¿Cuántos apuros entran en una caja?']],
 tax:[['¡Cerramos las cuentas sin deberle a nadie!','Las cerraron con mi alcancía. Bueno, con la de mis papás.'],['Un impuestito más y listo.','«Impuestito». El diminutivo no vino con descuento.'],['Otro impuesto: lo anoto al lado del alquiler y de la luz.','Si pagamos más, ¿nos van a dar más o solo vamos a deber menos?'],['Me cobran a mí y yo se lo cobro al cliente. Todos contentos.','¿Y el cliente a quién se lo cobra?']]
};
// Las dos frases sobre cómo se pagó el año, o nada si no hubo nada raro.
function moneyLines(m,i){
 const key=m.forced?'forced':m.deval?'deval':m.back?'back':m.tax?'tax':m.print?'print':m.loan?'loan':m.draw?'draw':'';
 return key?moneyJokes[key][i%moneyJokes[key].length]:null
}
function moneyChat(m,i){
 const lines=moneyLines(m,i);
 return lines?bubble(tadeoFace,'Tadeo',lines[0])+bubble(oliviaFace,'Olivia',lines[1]):''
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
