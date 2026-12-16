// Los diarios. Dos medios ficticios cuentan el mismo año: «El Trombón» es opositor y sensacionalista, nunca mira lo bueno;
// «El Bombo» es oficialista y festeja con el discurso de la línea que venís siguiendo. Ninguno representa a un medio real.
// Los titulares salen de los resultados del año. Lo que mueve el juego es el humor social, que se calcula en model.js.
// BORRADOR EDITORIAL: titulares provisorios, para reescribir.
const papers=[['El Trombón','Suena fuerte cuando algo sale mal'],['El Bombo','Siempre hay algo para festejar']];
// Cintillo de cada diario según la línea que más coincidió con tus firmas: libertaria, kirchnerista o pragmática. Tres por línea, para que roten.
const kickers=[
 [['Ajuste sin anestesia','Recorte a ciegas','El mercado manda, vos pagás'],['Fiesta populista','Gastar hoy, llorar mañana','El Estado en todo'],['Gobierno tibio','Ni chicha ni limonada','Gestión de planilla']],
 [['La libertad rinde','Menos Estado, más país','Orden en las cuentas'],['El Estado presente cumple','Nadie queda afuera','La patria se cuida'],['Gestión sin grieta','Lo que funciona, se queda','Sentido común al poder']]
];
const topicNames=['empleo','poder de compra','servicios','margen fiscal','productividad','educación','exportaciones','seguridad'];
// Cinco titulares por tema: el mismo tema puede ser noticia varios años (o meses) y no repite tapa hasta agotar la lista.
const alarms=[
 ['Despidos en cadena: «No queda trabajo ni para repartir currículums»','Persianas bajas: el empleo se fue sin dejar dirección','Se busca trabajo: la fila da la vuelta a la manzana y vuelve','Telegramas a domicilio: el cartero ya no quiere tocar el timbre','Sin empleo: «Mi hijo estudió para un puesto que ya no existe»'],
 ['La plata no alcanza: el asado ya es un recuerdo de familia','Sueldos de bolsillo, precios de vidriera','Changuito a dieta: se llena con tres cosas y un suspiro','El sueldo dura menos que el pan fresco','Las familias confirman: fin de mes ahora cae el día 12'],
 ['Colapso: salas de espera llenas y canillas vacías','Servicios en ruinas: «Acá lo único que funciona es la queja»','Turnos para marzo… del año que viene','Se cortó la luz y nadie sabe a quién avisarle','El colectivo no pasa: los vecinos ya lo dan por jubilado'],
 ['El Estado gasta lo que no tiene, y lo que tampoco','Caja en rojo: el Tesoro revisa los bolsillos del saco','Tesoro en rojo: «Sobran ceros, pero del lado equivocado»','El déficit crece más rápido que las promesas','Rojo furioso: el Estado paga hoy con la plata de pasado mañana'],
 ['Fábricas a media máquina: «Producimos menos que el abuelo»','El país se frena: hasta los relojes atrasan','Máquinas viejas, ideas cansadas: el país produce a pedal','Se trabaja el doble para hacer la mitad','Parate industrial: en la fábrica lo único que sobra es silencio'],
 ['Aulas sin recursos: los chicos aprenden a esperar','Escuelas en emergencia: falta de todo, menos alumnos','Clases en suspenso: el timbre suena, el aula no','Goteras, frío y tiza prestada: así se estudia','Los chicos repiten… el reclamo de todos los años'],
 ['El mundo ya no nos compra: los contenedores juntan polvo','Puerto parado: las grúas aprenden a tejer','Nadie nos compra: la cosecha espera un cliente','Exportar es un trámite; vender, un milagro','Los barcos se van vacíos y vuelven a preguntar'],
 ['Ola de robos: los vecinos duermen con un ojo abierto y el otro también','Tierra de nadie: «Salgo a la calle solo si me empujan»','Rejas hasta en las macetas: el barrio se encierra','Otro robo en la cuadra: «Con los ladrones ya nos saludamos»','Miedo al anochecer: la vereda cierra a las siete']
];
const cheersPress=[
 ['Récord de empleo: hay más trabajo que ganas de madrugar','Se busca gente: las fábricas ya no saben dónde colgar el cartel','Pleno empleo a la vista: los clasificados no dan abasto','Trabajo para todos: hasta el cuñado consiguió','Las persianas suben: cada semana abre un taller nuevo'],
 ['El sueldo rinde: volvió el asado de los domingos','Bolsillos contentos: las familias vuelven a darse un gusto','La plata alcanza y sobra para el postre','Changuito lleno, corazón contento','Volvieron las vacaciones: la ruta, llena de familias'],
 ['Servicios de primer mundo: el colectivo llegó, y a horario','Hospitales y canillas, de diez','Turno en el día y agua con presión: servicios de lujo','El hospital atiende sin espera, y con una sonrisa','Luz, agua y colectivo: todo anda, y al mismo tiempo'],
 ['Cuentas en orden: al Tesoro le sobra hasta para el vuelto','Un Estado que hace los deberes','El Tesoro guarda para los días de lluvia','Cuentas claras: no se gasta un peso que no esté','El Estado ahorra y todavía le queda para invertir'],
 ['Las fábricas no paran: producir más ya es costumbre','Milagro productivo: el país hace más con lo mismo','Productividad en alza: cada hora rinde por dos','Máquinas nuevas y turnos completos: la industria vuela','Hecho acá y bien hecho: el país produce como nunca'],
 ['Más aulas, más futuro: la escuela estrena de todo','Revolución educativa: sobran bancos y ganas','Aulas llenas y bibliotecas nuevas: la escuela florece','Fiesta de egresados: cada vez más chicos terminan','Guardapolvos al sol: la escuela, orgullo del barrio'],
 ['El mundo hace fila para comprarnos','Exportaciones récord: los barcos salen llenos','Lo nuestro conquista el mundo: los puertos no dan abasto','Dólares genuinos: vendemos más y mejor','Contenedores en fila: el país exporta hasta las ganas'],
 ['Calles tranquilas: los chicos volvieron a la vereda','Barrios seguros: las persianas quedan arriba hasta tarde','Se duerme con la ventana abierta: el delito retrocede','Plazas llenas hasta la noche: volvió la tranquilidad','Menos robos, más vereda: el barrio respira']
];
// Los hechos que tapan al resto: protestas, paro, emisión forzada, devaluación, precios e impuestos; y las buenas de las cuentas.
const pressEvents={
 unrest:['La calle estalla: cacerolas en cada esquina','El país arde: nadie vuelve a su casa','Bronca en la calle: las cacerolas no dan más de abolladas','Estallido: las plazas se llenan y la paciencia se vacía','Nadie aguanta más: marchas en todo el país'],
 strike:['Paro y cortes: el país dice basta','Persianas bajas: hoy no trabaja nadie','Paro total: ni el reloj de la estación marcó la hora','Los gremios paran el país y el Gobierno mira el techo','Huelga general: el silencio se escuchó en todos lados'],
 forced:['Sin crédito: el Gobierno imprime billetes para pagar las cuentas','La maquinita no para: billetes frescos, sueldos viejos','Emisión de apuro: los sueldos llegan con la tinta fresca','Nadie nos presta: el Gobierno fabrica su propia plata','Billetes a pedido: la imprenta trabaja doble turno'],
 deval:['Devaluación: el peso amaneció más flaco que ayer','Corrida al dólar: el peso, en terapia intensiva','Otra vez sopa: el Gobierno vuelve a devaluar','El dólar se escapó y el peso lo corre de atrás','Devaluaron: tus ahorros adelgazaron sin hacer dieta'],
 prices:['Remarcación total: los precios suben por ascensor','Góndolas de lujo: el fideo ya se vende en cuotas','Los precios vuelan y el sueldo los saluda desde abajo','Inflación desbocada: la etiqueta de ayer ya es antigüedad','Remarcan hasta el aire: el almacén cambia precios dos veces por día'],
 tax:['Impuestazo: el Gobierno mete la mano en tu bolsillo','Cazan en el zoológico: llega otro impuesto','Nuevo impuesto: pagar más para recibir lo mismo','El Gobierno encontró plata: estaba en tu bolsillo','Más impuestos: el contribuyente, la única especie sin protección'],
 calm:['La inflación afloja: los precios se toman un respiro','Precios quietos: el almacenero ya no encuentra la etiquetadora','Baja la inflación: el sueldo por fin gana una carrera','Góndolas en paz: la misma etiqueta dos veces seguidas'],
 debt:['Menos deuda: el país vuelve a ser dueño de su firma','Deuda en baja: una cuota menos y una sonrisa más','El país paga y no pide: los acreedores, sin tema de conversación','Se achica la deuda: la herencia de los nietos viene más liviana']
};
// El opositor frente a un año sin malas noticias, y el oficialista frente a un año sin buenas.
const doubts=['Buenas cifras en X, pero los expertos avisan: «Así no puede durar»','Polémica: mejora en X y nadie explica quién la paga','¿Milagro o maquillaje? Dudas por la mejora en X','Festejan por X: los vecinos todavía no se enteraron','Mejora en X, dicen los números; la calle pide ver para creer','Cifras lindas en X: «Que duren hasta fin de mes», ruegan los expertos'];
const spins=['Histórico: X cae menos de lo que querían los agoreros','El Presidente trabaja sin descanso; los resultados ya vienen en camino','Campaña del desánimo: hasta los datos malos tienen su lado bueno','Tropiezo en X, pero el rumbo no se toca','Los que critican por X nunca gobernaron ni un consorcio','Sembrar lleva tiempo: en X la cosecha ya viene'];
const grumbles=['Los vecinos consultados por este diario, indignados.','Fuentes que prefieren no dar su nombre anticipan lo peor.','«Esto termina mal», dijo un señor en la parada del colectivo.','Un taxista lo resumió mejor que cualquier economista: «Y… así estamos».','En la cola del banco, nadie opinó en voz baja.','Los analistas de siempre anticipan lo de siempre.','Un informe reservado, que este diario no vio, sería lapidario.','«Yo ya lo venía diciendo», aseguró una vecina.','El Gobierno prometió explicaciones para más adelante.'];
const applause=['fue ovacionado por su gabinete.','volvió a demostrar que tenía razón.','recibió el aplauso de un vecino muy entusiasta.','saludó desde el balcón a una plaza que lo quiere.','cumplió, como siempre, hasta lo que nadie le pedía.','dejó sin argumentos a los que nunca los tuvieron.','recibió felicitaciones de todos los ministros que nombró.','sonrió para la foto y siguió trabajando.','pidió no aflojar, que falta poco.','fue aplaudido de pie en un acto con sillas.'];
// Cómo arranca la bajada de cada diario antes de nombrar la medida firmada.
const pressLeads=[['El Gobierno firmó «X». ','La medida del momento: «X». ','Detrás de la noticia hay una firma: «X». '],['Con «X», el Presidente ','Gracias a «X», el Presidente ','Tras firmar «X», el Presidente ']];
const pressInvites=['¿Leíste los diarios? Hablan del mismo país y no se ponen de acuerdo ni en el clima.','Uno dice que nos hundimos y el otro que volamos. Yo sigo acá, a la misma altura.','Leé las dos tapas y promediá. Después desconfiá del promedio.','Qué curioso: las malas noticias siempre salen con letra más grande.','Dos diarios y una sola realidad. ¿Cuál de los tres miente?','¿Por qué será que el que festeja nunca pregunta y el que pregunta nunca festeja?','Si los dos exageran para lados distintos, ¿la verdad queda en el medio o se fue a otro lado?','Leí las dos tapas. ¿Alguien salió a mirar por la ventana?','¿Y si el titular más importante es el que ninguno de los dos puso?','Uno grita y el otro aplaude. ¿Cuál de los dos me explica?'];
// Línea con la que más coincidiste hasta el año i inclusive. En un empate gana la pragmática, si está entre las empatadas.
function tendency(sim,i){
 const n=teams.map(t=>sim.agenda.slice(0,i+1).filter((c,y)=>t[2][c]===sim.path[y]).length+[...plan.slice(0,i+1)].filter((x,y)=>t[3][y]===x).length),top=Math.max(...n);
 return n[2]===top?2:n.indexOf(top)
}
// De qué habla cada diario en el año i: [opositor, oficialista], cada uno con la clave del tema y su lista de titulares.
function pressTopics(sim,i){
 const step=sim.log[i],m=step.money,was=sim.log[i-1]?.money||initialBudget,d=step.delta,E=pressEvents;
 const worst=d.indexOf(Math.min(...d)),best=d.indexOf(Math.max(...d)),named=(list,k)=>list.map(x=>x.replace('X',topicNames[k]));
 const bad=step.unrest?['unrest',E.unrest]:step.strike?['strike',E.strike]:m.forced>0?['forced',E.forced]:m.deval?['deval',E.deval]:m.rate-was.rate>=3?['prices',E.prices]:m.tax>0?['tax',E.tax]:d[worst]<0?['a'+worst,alarms[worst]]:['doubt',named(doubts,best)];
 const good=d[best]>0?['c'+best,cheersPress[best]]:m.rate<=was.rate-1?['calm',E.calm]:m.debt<was.debt?['debt',E.debt]:['spin',named(spins,worst)];
 return [bad,good]
}
// Tapas del año i: [opositor, oficialista], cada una con cintillo, titular y bajada.
// Cada tema avanza por su lista según cuántas veces ya fue tapa, así que no repite titular hasta agotarla. La primera firma corre el punto de partida.
function frontPages(sim,i){
 const step=sim.log[i],line=tendency(sim,i),shift=+sim.path[0]||0,measure=chapters[step.c][2][step.j][0].replace(/\.$/,'');
 const all=sim.log.slice(0,i+1).map((_,y)=>pressTopics(sim,y)),at=(list,n=i)=>list[(n+shift)%list.length];
 const pick=k=>{const [key,list]=all[i][k];return at(list,all.slice(0,i).filter(t=>t[k][0]===key).length)};
 return [
  {key:all[i][0][0],kicker:at(kickers[0][line]),headline:pick(0),sub:at(pressLeads[0]).replace('X',measure)+at(grumbles)},
  {key:all[i][1][0],kicker:at(kickers[1][line]),headline:pick(1),sub:at(pressLeads[1]).replace('X',measure)+at(applause)}
 ]
}
const pressIcon='<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" style="flex:none"><rect x="3" y="4" width="15" height="16" rx="1.5" fill="#fffdf6" stroke="#112f48" stroke-width="1.6"/><path d="M18 8h3v10a2 2 0 0 1-4 0" fill="#e7e2d2" stroke="#112f48" stroke-width="1.6"/><path d="M6 8h9M6 12h4M6 15h4M12.5 12h2.5v3h-2.5z" stroke="#112f48" stroke-width="1.5" fill="none"/></svg>';
// Cómo se movió el humor social en un año, con sus cuentas a la vista.
function moodNote(step){
 const good=step.delta.reduce((a,d)=>a+Math.max(0,d),0),bad=-step.delta.reduce((a,d)=>a+Math.min(0,d),0),m=step.money;
 const extra=[m.deval?'la devaluación':'',m.forced>0?'la emisión forzada':'',m.rate>15?'la inflación alta':''].filter(Boolean);
 return `Humor social <b>${step.mood}</b>/100 <span class="${step.turn<0?'neg':'pos'}">${sign(step.turn)||'sin cambio'}</span>. Los indicadores sumaron ${good} puntos y perdieron ${bad}; lo que se pierde pesa el doble.${extra.length?' También restaron '+extra.join(' y ')+'.':''}`
}
// Aviso antes de firmar: con el humor bajo, una firma impopular trae paro.
function moodLine(mood){
 return `<div class="moodline${mood<sourMood?' sour':''}">${pressIcon}<span>Humor social <b>${mood}</b>/100.${mood<angryMood?' Hay protestas todos los días: este año la seguridad pierde 1.':''}${mood<sourMood?' La calle está de mal humor: si lo que firmes le quita trabajo o plata a la gente, habrá paro.':''}</span></div>`
}
// El kiosco del acta: las dos tapas del año, la invitación de Olivia y el humor social.
function kiosk(sim,i){
 const step=sim.log[i],pages=frontPages(sim,i);
 return `<div class="kiosk"><div class="muted">${pressIcon} <b>Olivia</b> · ${pressInvites[i%pressInvites.length]}</div><div class="papers">${pages.map((p,k)=>`<button class="paper" onclick="openPress(${i})" aria-label="${papers[k][0]}: ${p.headline}. Abrir las tapas del año"><small>${papers[k][0]}</small><b>${p.headline}</b></button>`).join('')}</div>
 <div class="muted">${moodNote(step)}</div>${step.strike?'<div class="muted neg"><b>Paro.</b> Con el humor social por el piso, una firma impopular te costó 1 punto de productividad y 1 de seguridad.</div>':''}${step.unrest?'<div class="muted neg"><b>Protestas.</b> El malhumor en la calle te costó 1 punto de seguridad.</div>':''}</div>`
}
// Las dos tapas completas del año i, con los datos reales debajo.
function openPress(i){
 const sim=simulate(path.slice(0,plan.length),plan),step=sim.log[i],prev=sim.log[i-1],pages=frontPages(sim,i),h=happiness(step.state),was=happiness(prev?.state||base);
 document.querySelector('#presspages').innerHTML=`<div class="fronts">${pages.map((p,k)=>`<article class="front"><header><small>${papers[k][1]}</small><strong>${papers[k][0]}</strong><small>San Jacinto · Año ${i+1} · ${k?'Edición oficialista':'Edición opositora'}</small></header><em>${p.kicker}</em><h4>${p.headline}</h4><p>${p.sub}</p></article>`).join('')}</div>
 <div class="call"><b>Lo que pasó de verdad</b><br>Satisfacción ${h}/100 (${sign(h-was)||'sin cambio'}). Inflación ${fmt(step.money.rate)} %. ${labels.map((l,k)=>step.delta[k]?l+' '+sign(step.delta[k]):'').filter(Boolean).join(' · ')||'Ningún indicador se movió'}.<br>${moodNote(step)}</div>
 <div class="muted">Diarios ficticios. El opositor nunca mira lo bueno y el oficialista nunca mira lo malo: los dos cuentan el mismo año.</div>`;
 press.showModal()
}
// Hemeroteca del informe final: los titulares de los veinte años.
function archive(sim){
 return `<details><summary>Hemeroteca · Veinte años de tapas</summary><div class="muted">Humor social al cierre: ${sim.mood}/100. Paros: ${sim.log.filter(l=>l.strike).length}. Años con protestas: ${sim.log.filter(l=>l.unrest).length}.</div>${sim.log.map((step,i)=>{const p=frontPages(sim,i);return `<div class="muted"><b>Año ${i+1}</b> · humor ${step.mood}<br><b>${papers[0][0]}</b> — ${p[0].headline}<br><b>${papers[1][0]}</b> — ${p[1].headline}</div>`}).join('')}</details>`
}
