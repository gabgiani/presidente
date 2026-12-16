// Cuaderno de Luz. Cada entrada usa solo las firmas y el estado de ese año o anteriores.
function familyEntry(log,i){
 const factory=log[0].j, lithium=log[9]?.j;
 const [jobs,power,services,,,education]=log[i].state;
 switch(i){
 case 0:return [
  'Papá trabajaba de noche en la fábrica. Hoy cerraron su turno. Me vino a buscar a la escuela por primera vez. Trajo el mameluco en una bolsa.',
  'Papá sigue en el turno noche. Festejamos hasta que mamá vio cuánto sale una heladera. La nuestra cierra con una silla contra la puerta.',
  'Papá trajo el manual de la máquina nueva de la fábrica. Yo le leo las instrucciones y él me dibuja las piezas.'
 ][factory];
 case 2:return [
  'Dos años después de perder el turno noche, papá volvió a tocar una heladera. Esta vez en la cocina de una vecina. Le pagaron por arreglarla.',
  'Se cumplieron los dos años del arancel. Papá mira la lista de turnos en la puerta de la planta. En casa seguimos usando la silla.',
  'La máquina que estudiamos juntos ya anda sola. Antes eran cuatro en la línea. Ahora papá mantiene dos máquinas con un compañero.'
 ][factory];
 case 5:return power>=50?
  'Con lo que sobró este mes compramos un soldador. Papá me dejó arreglar la radio. Se escucha hasta en la vereda.':
  'Este mes hubo que elegir entre el soldador y la compra del súper. Para arreglar la radio le pedí uno prestado al vecino.';
 case 8:return education>=50?
  'Terminé la secundaria. En el taller de la escuela aprendí a armar un circuito. Quiero estudiar electrónica.':
  'Terminé la secundaria sin pisar un laboratorio. Para la muestra de ciencias desarmé la radio de casa. Quiero estudiar electrónica.';
 case 9:return [
  'Guardaron la plata del litio para emergencias. En el taller seguimos con un solo banco de pruebas. Me anoté para el jueves a las siete.',
  'Con la plata del litio, la universidad abrió un laboratorio. Me tomaron de ayudante. Lo primero que hice fue llamar a papá.',
  'Con la plata del litio están ampliando mi vieja escuela. Me ofrecí para enseñar a soldar en el taller nuevo.'
 ][lithium];
 case 12:return [
  'En la cola para usar el banco de pruebas conocí a Inés. Entre las dos armamos un medidor de consumo.',
  'Inés, mi compañera del laboratorio del litio, me ayudó a diseñar un medidor de consumo. Hoy probamos el primero.',
  'Inés vino a mi clase en la escuela que ampliaron. Es electricista. Nos quedamos hasta tarde armando un medidor de consumo.'
 ][lithium];
 case 15:return services>=50?
  'Inés y yo instalamos diez medidores en el barrio. El colectivo pasa tan seguido que hicimos todo en una mañana.':
  'Entre los cortes de luz y lo que tarda el colectivo, instalar diez medidores con Inés nos llevó una semana.';
 case 18:return jobs>=55?
  'Nos ofrecieron dos puestos en la fábrica. Inés aceptó. Yo pedí hasta mañana para pensar si quiero dejar el taller.':
  'La fábrica no toma gente. Con Inés pintamos un cartel para el garaje de casa. «Reparaciones Ríos».';
 case 19:return [
  'Bajó la deuda. Para comprar herramientas seguimos juntando peso por peso. Hoy papá apareció con su primera caja de llaves.',
  'Una pyme exportadora abrió un curso con el fondo nuevo. Me contrataron para enseñar a calibrar medidores. Papá se anotó en primera fila.',
  'Con la beca puedo volver a estudiar. Papá me regaló un cuaderno igual al que empecé a los nueve años.'
 ][log[i].j];
 default:return '';
 }
}

function familyCard(sim,final=false){
 const entries=sim.log.map((_,i)=>({i,text:familyEntry(sim.log,i)})).filter(e=>e.text);
 const last=entries.pop();
 if(!last||(!final&&last.i!==sim.log.length-1))return '';
 const page=({i,text})=>`<div class="diary-page"><b>Año ${i+1} · Luz Ríos, ${9+i} años</b><div>${text}</div></div>`;
 const ending=final?[
  'Todavía tengo la bolsa donde papá trajo el mameluco la noche que cerró su turno. Ahora llevo ahí mis herramientas.',
  'Hoy sacamos la silla de la cocina. Por fin le cambié el burlete a la heladera.',
  'Encontré el manual de la máquina nueva. En la última hoja, al lado de los dibujos de papá, está mi primer circuito.'
 ][sim.log[0].j]:'';
 return `<section class="family-note"><strong>El cuaderno de Luz · San Jacinto</strong>${page(last)}
 ${ending?`<div class="diary-end">${ending}</div>`:''}
 ${entries.length?`<details><summary>Leer las páginas anteriores (${entries.length})</summary>${entries.map(page).join('')}</details>`:''}</section>`;
}

// La escena se comparte entre la ciudad y la ventana de firma.
function familyScene(scene,log){
 switch(log.length){
 case 0:return 'Luz Ríos tiene nueve años. Su papá trabaja en el turno noche. '+scene;
 case 9:return 'Luz Ríos terminó la secundaria y quiere estudiar electrónica. '+scene;
 case 19:return [
  'Luz, la hija del operario que perdió el turno noche, hoy diseña medidores de consumo.',
  'Luz tenía nueve años cuando protegiste la fábrica de su papá. Hoy diseña medidores de consumo.',
  'Luz aprendió a leer planos con la máquina que financiaste. Hoy diseña medidores de consumo.'
 ][log[0].j]+' '+scene;
 default:return scene;
 }
}
