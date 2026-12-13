// Los diarios. Dos medios ficticios cuentan el mismo año: «El Trombón» es opositor y sensacionalista, nunca mira lo bueno;
// «El Bombo» es oficialista y festeja con el discurso de la línea que venís siguiendo. Ninguno representa a un medio real.
// Los titulares salen de los resultados del año. Lo que mueve el juego es el humor social, que se calcula en model.js.
// BORRADOR EDITORIAL: titulares provisorios, para reescribir.
const papers=[['El Trombón','Suena fuerte cuando algo sale mal'],['El Bombo','Siempre hay algo para festejar']];
// Cintillo de cada diario según la línea que más coincidió con tus firmas: libertaria, kirchnerista o pragmática.
const kickers=[['Ajuste sin anestesia','Fiesta populista','Gobierno tibio'],['La libertad rinde','El Estado presente cumple','Gestión sin grieta']];
const topicNames=['empleo','poder de compra','servicios','margen fiscal','productividad','educación','exportaciones','seguridad'];
const alarms=[
 ['Despidos en cadena: «No queda trabajo ni para repartir currículums»','Persianas bajas: el empleo se fue sin dejar dirección'],
 ['La plata no alcanza: el asado ya es un recuerdo de familia','Sueldos de bolsillo, precios de vidriera'],
 ['Colapso: salas de espera llenas y canillas vacías','Servicios en ruinas: «Acá lo único que funciona es la queja»'],
 ['El Estado gasta lo que no tiene, y lo que tampoco','Caja en rojo: el Tesoro revisa los bolsillos del saco'],
 ['Fábricas a media máquina: «Producimos menos que el abuelo»','El país se frena: hasta los relojes atrasan'],
 ['Aulas sin recursos: los chicos aprenden a esperar','Escuelas en emergencia: falta de todo, menos alumnos'],
 ['El mundo ya no nos compra: los contenedores juntan polvo','Puerto parado: las grúas aprenden a tejer'],
 ['Ola de robos: los vecinos duermen con un ojo abierto y el otro también','Tierra de nadie: «Salgo a la calle solo si me empujan»']
];
const cheersPress=[
 ['Récord de empleo: hay más trabajo que ganas de madrugar','Se busca gente: las fábricas ya no saben dónde colgar el cartel'],
 ['El sueldo rinde: volvió el asado de los domingos','Bolsillos contentos: las familias vuelven a darse un gusto'],
 ['Servicios de primer mundo: el colectivo llegó, y a horario','Hospitales y canillas, de diez'],
 ['Cuentas en orden: al Tesoro le sobra hasta para el vuelto','Un Estado que hace los deberes'],
 ['Las fábricas no paran: producir más ya es costumbre','Milagro productivo: el país hace más con lo mismo'],
 ['Más aulas, más futuro: la escuela estrena de todo','Revolución educativa: sobran bancos y ganas'],
 ['El mundo hace fila para comprarnos','Exportaciones récord: los barcos salen llenos'],
 ['Calles tranquilas: los chicos volvieron a la vereda','Barrios seguros: las persianas quedan arriba hasta tarde']
];
// El opositor frente a un año sin malas noticias, y el oficialista frente a un año sin buenas.
const doubts=['Buenas cifras en X, pero los expertos avisan: «Así no puede durar»','Polémica: mejora X y nadie explica quién lo paga','¿Milagro o maquillaje? Dudas por la mejora en X'];
const spins=['Histórico: X cae menos de lo que querían los agoreros','El Presidente trabaja sin descanso; los resultados ya vienen en camino','Campaña del desánimo: hasta los datos malos tienen su lado bueno'];
const grumbles=['Los vecinos consultados por este diario, indignados.','Fuentes que prefieren no dar su nombre anticipan lo peor.','«Esto termina mal», dijo un señor en la parada del colectivo.'];
const applause=['fue ovacionado por su gabinete.','volvió a demostrar que tenía razón.','recibió el aplauso de un vecino muy entusiasta.'];
const pressInvites=['¿Leíste los diarios? Hablan del mismo país y no se ponen de acuerdo ni en el clima.','Uno dice que nos hundimos y el otro que volamos. Yo sigo acá, a la misma altura.','Leé las dos tapas y promediá. Después desconfiá del promedio.','Qué curioso: las malas noticias siempre salen con letra más grande.'];
// Línea con la que más coincidiste hasta el año i inclusive. En un empate gana la pragmática, si está entre las empatadas.
function tendency(sim,i){
 const n=teams.map(t=>sim.agenda.slice(0,i+1).filter((c,y)=>t[2][c]===sim.path[y]).length+[...plan.slice(0,i+1)].filter((x,y)=>t[3][y]===x).length),top=Math.max(...n);
 return n[2]===top?2:n.indexOf(top)
}
// Tapas del año i: [opositor, oficialista], cada una con cintillo, titular y bajada.
function frontPages(sim,i){
 const step=sim.log[i],m=step.money,was=sim.log[i-1]?.money||initialBudget,d=step.delta,line=tendency(sim,i),n=(i+step.c)%2,r=(i+step.c)%3;
 const worst=d.indexOf(Math.min(...d)),best=d.indexOf(Math.max(...d)),measure=chapters[step.c][2][step.j][0].replace(/\.$/,'');
 const bad=step.unrest?['La calle estalla: cacerolas en cada esquina','El país arde: nadie vuelve a su casa'][n]:step.strike?['Paro y cortes: el país dice basta','Persianas bajas: hoy no trabaja nadie'][n]:m.forced>0?['Sin crédito: el Gobierno imprime billetes para pagar las cuentas','La maquinita no para: billetes frescos, sueldos viejos'][n]:m.deval?['Devaluación: el peso amaneció más flaco que ayer','Corrida al dólar: el peso, en terapia intensiva','Otra vez sopa: el Gobierno vuelve a devaluar'][r]:m.rate-was.rate>=3?['Remarcación total: los precios suben por ascensor','Góndolas de lujo: el fideo ya se vende en cuotas'][n]:m.tax>0?['Impuestazo: el Gobierno mete la mano en tu bolsillo','Cazan en el zoológico: llega otro impuesto'][n]:d[worst]<0?alarms[worst][n]:doubts[r].replace('X',topicNames[best]);
 const good=d[best]>0?cheersPress[best][n]:m.rate<=was.rate-1?'La inflación afloja: los precios se toman un respiro':m.debt<was.debt?'Menos deuda: el país vuelve a ser dueño de su firma':spins[r].replace('X',topicNames[worst]);
 return [
  {kicker:kickers[0][line],headline:bad,sub:'El Gobierno firmó «'+measure+'». '+grumbles[r]},
  {kicker:kickers[1][line],headline:good,sub:'Con «'+measure+'», el Presidente '+applause[r]}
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
