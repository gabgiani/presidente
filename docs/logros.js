// Finales y logros. Todo se calcula con la partida terminada: no cambia el modelo ni las decisiones.
// Un final es la lectura de cómo quedó el país; un logro es una meta concreta que se puede buscar al empezar.
// Cada final dice qué lo provocó. El orden importa: gana el primero cuyo requisito se cumple.
const endings=[
 ['vacia','La caja vacía','Sin reservas y con la deuda en el tope: el próximo gobierno empieza por buscar quién preste.',(s,m)=>m.fx<lowReserves&&m.debt>=debtLimit,'Reservas bajo el piso y deuda en el tope de crédito'],
 ['calle','La calle manda','Dejaste un país de mal humor: cuando la gente deja de creer, ningún indicador alcanza.',(s,m,x)=>x.mood<angryMood,'Humor social por debajo del umbral de protestas'],
 ['precios','Los precios se fueron','Lo que mejoró en el papel se lo comió la inflación. Cobrar y gastar el mismo día pasó a ser un deporte nacional.',(s,m)=>m.rate>=18,'Inflación anual desde 18 %'],
 ['pan','Pan para hoy','Los indicadores sonríen, las cuentas no. La mejora existe, pero la va a pagar quien venga después.',(s,m,x)=>!steady(m)&&x.gain>=9,'Satisfacción 9 puntos o más sobre el arranque con la mejora en riesgo'],
 ['herencia','La herencia','Ni lucimiento ni catástrofe: dejaste problemas abiertos y poco para mostrar.',(s,m)=>!steady(m),'Mejora en riesgo y menos de 9 puntos de mejora'],
 ['sana','Cuentas sanas, país mejor','Mejoró la vida de la gente y las cuentas aguantan. Veinte años que se pueden explicar sin letra chica.',(s,m,x)=>x.gain>=12,'Mejora sostenible y 12 puntos o más sobre el arranque'],
 ['orden','Orden sin alegría','Las cuentas cierran, pero el barrio no lo siente. Prolijo, frío y con poca gente aplaudiendo.',(s,m,x)=>x.gain<6,'Mejora sostenible y menos de 6 puntos de mejora'],
 ['prolijo','Un mandato prolijo','Sin sobresaltos y con las cuentas en pie. Ni leyenda ni escándalo: veinte años sin romper nada.',()=>true,'Mejora sostenible con entre 6 y 11 puntos de mejora']
];
// Datos de la partida terminada que necesitan los finales y los logros.
// sim: resultado de simulate. blind: si se decidió sin escuchar a los asesores. fit: coincidencias con cada gabinete sobre 40.
function facts(sim,blind=false,fit=[0,0,0],scn='hoy'){
 const m=sim.money,log=sim.log;
 return {score:happiness(sim.state),gain:happiness(sim.state)-happiness(base),scn,mood:sim.mood,blind,fit,top:Math.max(...fit),
  calm:log.every(y=>y.mood>=sourMood&&!y.strike&&!y.unrest),
  solvent:log.every(y=>y.money.debt<debtLimit&&y.money.fx>=lowReserves),
  clean:log.every(y=>!y.money.print),
  tame:log.every(y=>y.money.rate<=15),
  m}
}
function endingOf(sim,x=facts(sim)){return endings.findIndex(e=>e[3](sim.state,x.m,x))}
// [id, título, qué pide, cómo se comprueba]
const trophies=[
 ['sinDefault','Sin default','Veinte años con la deuda por debajo del tope y las reservas fuera de la zona crítica.',(s,x)=>x.solvent],
 ['sinEmision','Cero emisión','Ningún año se financió con billetes nuevos.',(s,x)=>x.clean],
 ['precios','Precios a raya','Ningún año la inflación superó el 15 % y cerraste dentro del tope tolerado (hasta 10 % en el arranque estándar).',(s,x)=>x.tame&&x.m.rate<=rateCap()],
 ['paz','Paz social','Sin paros ni protestas en los veinte años y el humor siempre por encima del umbral.',(s,x)=>x.calm],
 ['nadie','Nadie quedó atrás','Los ocho indicadores terminaron por encima de donde empezaron.',(s,x)=>s.state.every((v,k)=>v>base[k])],
 ['deuda','Deuda a la baja','Terminaste con menos deuda de la que recibiste.',(s,x)=>x.m.debt<initialBudget.debt],
 ['colchon','Colchón de dólares','Cerraste con 60 mil millones de dólares de reservas o más, el doble de las que recibiste.',(s,x)=>x.m.fx>=60],
 ['caja','Caja de Tadeo','Dejaste en caja el doble de lo que encontraste.',(s,x)=>x.m.cash>=2*initialBudget.cash],
 ['ciegas','A ciegas y con éxito','Mejora sostenible y 12 puntos o más sobre el arranque sin haber escuchado a un solo asesor.',(s,x)=>x.blind&&steady(x.m)&&x.gain>=12],
 ['fiel','Fiel a tu escuela','Coincidiste en 28 de tus 40 firmas con un mismo gabinete.',(s,x)=>x.top>=28],
 ['propio','Camino propio','No pasaste de 14 coincidencias sobre 40 con ningún gabinete.',(s,x)=>x.top<=14],
 ['bronce','Para el bronce','15 puntos o más sobre el arranque con la mejora sostenible.',(s,x)=>x.gain>=15&&steady(x.m)],
 ['viento','Con viento en contra','Mejora sostenible en un escenario que no sea «Hoy».',(s,x)=>x.scn!=='hoy'&&steady(x.m)]
];
function earned(sim,x=facts(sim)){return trophies.filter(t=>t[3](sim,x)).map(t=>t[0])}
// Memoria de este navegador: qué finales y logros se vieron alguna vez. No se envía a ningún lado.
const trophyKey='presidente-logros';
function trophyBook(){
 try{const b=JSON.parse(localStorage.getItem(trophyKey));if(b&&Array.isArray(b.e)&&Array.isArray(b.t))return {e:b.e.filter(i=>endings[i]),t:b.t.filter(i=>trophies.some(t=>t[0]===i))}}catch{}
 return {e:[],t:[]}
}
// Anota la partida terminada y devuelve lo que era nuevo.
function noteRun(sim,x){
 const before=trophyBook(),e=endingOf(sim,x),t=earned(sim,x);
 const now={e:[...new Set([...before.e,e])],t:[...new Set([...before.t,...t])]};
 try{localStorage.setItem(trophyKey,JSON.stringify(now))}catch{}
 return {ending:e,earned:t,newEnding:!before.e.includes(e),newTrophies:t.filter(i=>!before.t.includes(i)),book:now}
}
// Pantalla del informe. Las cartas del libro cambian de estado: ganado ahora (★), ganado en otra partida (✓) o pendiente (○).
function endingBox(run){
 const e=endings[run.ending];
 return `<div class="ending"><small>Tu final</small><h3>${e[1]}</h3><p>${e[2]}</p><div class="muted">Por qué: ${e[4]}. Finales descubiertos en este navegador: ${run.book.e.length} de ${endings.length}${run.newEnding?' · Este es nuevo':''}.</div></div>`
}
function trophyList(run){
 const mine=new Set(run.earned),past=new Set(run.book.t);
 return `<h3 class="line">Logros</h3><ul class="trophies">${trophies.map(t=>{
  const now=mine.has(t[0]),was=past.has(t[0]),mark=now?(run.newTrophies.includes(t[0])?'★':'✓'):was?'✓':'○',state=now?(run.newTrophies.includes(t[0])?'nuevo en esta partida':'logrado en esta partida'):was?'logrado en otra partida':'pendiente';
  return `<li class="${now?'on':was?'was':''}"><span aria-hidden="true">${mark}</span><div><b>${t[1]}</b> <small>${state}</small><div class="muted">${t[2]}</div></div></li>`}).join('')}</ul>
 <div class="muted">${run.book.t.length} de ${trophies.length} logros en este navegador. Se guardan solo acá y se borran junto con los datos del sitio. Rejugá cambiando el camino: hay metas que se contradicen.</div>
 <h3 class="line">Los finales</h3><ul class="trophies">${endings.map((e,i)=>`<li class="${run.book.e.includes(i)?'was':''}"><span aria-hidden="true">${run.book.e.includes(i)?'✓':'○'}</span><div><b>${run.book.e.includes(i)?e[1]:'Final sin descubrir'}</b><div class="muted">${run.book.e.includes(i)?e[4]:'Jugá otra vez para encontrarlo.'}</div></div></li>`).join('')}</ul>`
}
