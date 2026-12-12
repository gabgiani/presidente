const labels=['Empleo','Poder de compra','Servicios','Margen fiscal','Productividad'];
const base=[55,50,52,48,50];
// Título, escena, opciones [política, impacto inmediato, impacto a dos años, consecuencia].
const chapters=[
['La última fábrica','En San Jacinto, 3.500 familias dependen de una fábrica de heladeras. La competencia importada vende un 40 % más barato. El viernes vence la nómina. ¿Qué medida firmás?',[
['Abrir las importaciones y financiar la búsqueda de empleo.',[-6,6,0,-2,0],[3,0,0,1,3],'Bajan los precios. El turno noche deja de funcionar.'],
['Proteger la producción nacional con un arancel por dos años.',[5,-4,0,2,0],[-3,0,0,0,-2],'La planta conserva los turnos. Las heladeras se encarecen.'],
['Ofrecer crédito público a cambio de modernizar la planta.',[1,0,0,-6,0],[-2,2,0,2,6],'La fábrica compra maquinaria. El Tesoro asume parte del riesgo.']]],
['Un invierno a oscuras','Una ola de frío duplicó la demanda de gas. Llegan las primeras facturas y la red necesita reparaciones. ¿Quién paga?',[
['Congelar todas las tarifas durante el invierno.',[1,6,0,-7,0],[0,0,-3,-1,0],'Los hogares mantienen la calefacción. Se posterga el mantenimiento.'],
['Cubrir un consumo básico y cobrar el excedente a costo real.',[0,2,0,-4,0],[0,0,2,0,1],'El bloque básico protege a los hogares de menor consumo.'],
['Liberar tarifas y exigir reinversión a las distribuidoras.',[-1,-6,0,6,0],[0,0,4,0,2],'Las facturas suben y las empresas encargan nuevos equipos.']]],
['El puente partido','La crecida se llevó el único puente de carga del valle. Cada camión recorre 180 kilómetros adicionales. ¿Cómo reconstruís el cruce?',[
['Reparar un carril y licitar el segundo por etapas.',[2,0,1,-4,0],[0,0,1,-1,3],'Regresan los camiones, de a uno por vez.'],
['Concesionar el puente a cambio de un peaje.',[1,-3,1,2,0],[0,-1,2,0,4],'Una empresa asume la obra. Los fletes incorporan el peaje.'],
['Construir un puente gratuito con fondos nacionales.',[4,0,0,-8,0],[0,2,3,-1,3],'Las cuadrillas locales empiezan a trabajar. La obra absorbe reservas.']]],
['La guardia','Hay una sola guardia pediátrica para cinco pueblos. El último colectivo sale a las seis. ¿Dónde ponés los recursos?',[
['Contratar consultas en clínicas por paciente atendido.',[0,0,3,-2,0],[0,-2,-1,0,0],'Abren turnos en clínicas. El traslado sigue a cargo de las familias.'],
['Enviar equipos itinerantes y abrir una línea de urgencias.',[1,1,3,-4,0],[0,0,1,-1,0],'Las rondas llegan a cada pueblo dos veces por semana.'],
['Crear un hospital regional con transporte gratuito.',[4,0,1,-8,0],[1,1,6,-3,0],'Comienza la obra y se contratan choferes.']]],
['La cosecha perdida','La sequía dejó a cientos de productores al borde del remate. Quedan seis semanas para la próxima siembra.',[
['Comprar semillas y garantizar un precio mínimo.',[5,1,0,-7,0],[0,-2,0,-1,0],'Se conserva el empleo rural. El Estado garantiza las compras.'],
['Suspender retenciones por una campaña.',[1,0,0,-4,2],[0,0,0,3,1],'Los exportadores retienen más capital para volver a sembrar.'],
['Cofinanciar riego con cooperativas de pequeños productores.',[-2,0,0,-5,0],[3,1,0,1,5],'Algunos campos quedan sin sembrar mientras se instala el riego.']]],
['Aulas sin docentes','Una de cada tres vacantes técnicas sigue abierta. En cuatro escuelas faltan profesores de taller. ¿Cómo acercás las aulas al trabajo?',[
['Combinar clases con prácticas pagas en fábricas.',[2,0,1,-3,0],[2,0,0,0,3],'Los primeros aprendices cobran un sueldo. Quedan pocos cupos rurales.'],
['Crear cargos docentes y equipar las escuelas públicas.',[2,0,3,-7,0],[1,0,2,-2,5],'Llegan tornos nuevos. Se comprometen salarios futuros.'],
['Descontar impuestos a empresas que formen técnicos.',[1,0,0,-4,1],[2,0,-1,1,4],'Las empresas abren cursos cerca de los parques industriales.']]],
['Alquiler en aumento','El alquiler de un dos ambientes se lleva la mitad de un sueldo. Hay terrenos vacíos junto a las estaciones.',[
['Permitir edificios más altos y agilizar permisos.',[2,-1,0,1,0],[0,4,-3,0,1],'Arrancan obras. La red de agua tendrá que atender más viviendas.'],
['Construir viviendas públicas con alquiler social.',[4,3,0,-8,0],[0,2,2,-2,0],'El primer lote se adjudica a familias de bajos ingresos.'],
['Ceder terrenos a cooperativas con aportes de los socios.',[2,-2,0,-3,0],[0,3,2,0,0],'Se arman cooperativas. La cuota inicial deja afuera a algunos vecinos.']]],
['Robots en el puerto','La terminal puede automatizar la descarga y duplicar su capacidad. Seiscientos puestos están en juego.',[
['Negociar retiros y capacitación antes de automatizar.',[-2,0,0,-4,2],[3,1,0,1,4],'La reconversión empieza con cursos de mantenimiento.'],
['Autorizar la inversión sin condiciones adicionales.',[-6,1,0,3,6],[2,1,0,2,1],'El puerto gana contratos. Se eliminan dos turnos.'],
['Mantener las dotaciones y reducir la jornada por ley.',[4,1,0,0,-3],[-2,0,0,-2,-1],'Se reparten las horas. La terminal revisa el plan de inversión.']]],
['Una deuda que vence','El lunes vence un bono nacional. El presupuesto permite pagar a costa de suspender obras. ¿Cómo cerrás las cuentas?',[
['Subir temporalmente el impuesto a las grandes rentas.',[0,-1,1,5,-2],null,'La recaudación sostiene las obras. Se aplazan inversiones privadas.'],
['Reprogramar la mitad y reducir partidas administrativas.',[0,0,-2,2,0],null,'El acuerdo da aire hoy y deja pagos al próximo gobierno.'],
['Pagar el bono y congelar nuevas obras.',[-4,0,-4,8,0],null,'Se cancela el vencimiento. Varias obras quedan detrás de las vallas.']]],
['El presupuesto del litio','Un hallazgo de litio deja un ingreso extraordinario. El dinero alcanza para una sola iniciativa.',[
['Reducir deuda y reservar fondos para futuras crisis.',[0,0,0,8,0],null,'La segunda década comienza con una reserva de emergencia.'],
['Financiar laboratorios y proveedores locales por concurso.',[2,0,1,1,5],null,'Los primeros contratos conectan universidades y talleres.'],
['Distribuir el ingreso entre las provincias para salud y salarios.',[2,5,4,-2,0],null,'Las provincias amplían guardias y pagan un bono.']]]
];
const teams=[['Liberalismo libertario','Referencia política · Javier Milei. Favorece la iniciativa privada, la apertura comercial y el equilibrio fiscal.','0210120120'],['Peronismo kirchnerista','Referencia política · Axel Kicillof. Favorece la inversión pública, la protección industrial y la intervención estatal.','1022011202'],['Pragmatismo','Sin referente partidario. Combina medidas públicas y privadas según el problema y sus costos.','2101202011']];
// Primera década. Últimas columnas de cada opción: educación y exportaciones, hoy y en dos años.
labels.push('Oferta educativa','Exportaciones');
base.push(50,50);
const extra=[
 [[1,0,1,1],[0,-1,0,-1],[1,0,1,3]],
 [[0,0,0,-1],[0,0,0,1],[0,0,0,2]],
 [[0,1,0,2],[0,1,0,3],[0,1,0,3]],
 [[0,0,0,0],[1,0,1,0],[1,0,2,0]],
 [[0,-3,0,2],[0,-2,0,3],[1,-4,1,5]],
 [[3,0,3,2],[5,0,4,1],[2,0,2,3]],
 [[0,0,0,0],[0,0,1,0],[0,0,1,0]],
 [[3,1,1,3],[0,3,0,4],[0,0,0,-1]],
 [[0,0,0,0],[0,0,0,0],[-1,-1,0,0]],
 [[0,0,0,0],[2,1,2,3],[1,0,1,0]]
];
chapters.forEach((c,i)=>c[2].forEach((o,j)=>{
 const [e,x,de,dx]=extra[i][j];
 o[1].push(e,x);o[2]=[...(o[2]||[0,0,0,0,0]),de,dx]
}));
chapters.push(
['Leer para avanzar','Uno de cada tres chicos llega al secundario con dificultades de lectura. ¿Dónde invertís?',[
['Financiar tutorías elegidas por las familias.',[1,0,0,-3,0,3,0],[0,0,0,0,1,2,0],'Abren tutorías. En los pueblos hay menos opciones.'],
['Sumar una hora diaria en todas las escuelas.',[3,0,1,-6,0,5,0],[0,0,0,-1,2,3,0],'La jornada se extiende y hacen falta más docentes.'],
['Concentrar el apoyo en escuelas con mayor rezago.',[1,0,0,-4,0,4,0],[0,0,0,0,1,3,0],'Llegan tutores a los barrios con más dificultades.']]],
['Un pedido de Brasil','Un cliente pide 20.000 heladeras. La fábrica necesita certificar su línea antes de exportar.',[
['Crear un laboratorio público de certificación.',[2,0,1,-5,0,2,1],[0,0,0,0,1,0,4],'El laboratorio recibe a las primeras pymes.'],
['Compartir el costo entre empresas y provincia.',[1,0,0,-3,1,1,3],[1,0,0,0,0,0,2],'Varios talleres comparten una auditoría.'],
['Eliminar tasas y reconocer certificados externos.',[0,0,0,-2,1,0,4],[1,0,0,0,1,0,1],'Se acelera el primer embarque.']]],
['El barrio tiene miedo','Los robos se duplicaron y los comercios de San Jacinto cierran antes de que oscurezca. ¿Cómo recuperás la calle?',[
 ['Sumar patrullaje coordinado con cámaras y un mapa del delito.',[1,0,1,-4,0,0,0,5],[0,0,0,0,0,0,0,3],'Los patrulleros recorren las cuadras con más robos.'],
 ['Acelerar los juicios con más fiscales y endurecer las penas.',[1,0,0,-4,0,0,0,6],[0,0,-1,-1,0,0,0,2],'Las causas avanzan más rápido y las cárceles se llenan.'],
 ['Invertir en clubes, escuelas abiertas y primer empleo para jóvenes.',[2,0,1,-5,0,1,0,2],[0,0,0,0,0,1,0,6],'Abren los clubes. Los resultados en la calle tardan.']]],
['El tren de cargas','El flete hasta el puerto cuesta más que el viaje en barco. ¿Quién moderniza la vía?',[
['Licitar el corredor con tarifas libres.',[1,-1,0,2,1,0,2],[0,0,0,0,2,0,4],'Entran capitales y las tarifas varían según la demanda.'],
['Renovar la red con trenes estatales.',[4,0,1,-7,0,0,1],[0,0,1,-1,2,0,5],'Hay empleo en las obras. La carga espera.'],
['Reparar los tramos críticos con los productores.',[2,0,0,-3,1,0,3],[0,0,0,0,1,0,2],'Los silos vuelven a conectarse con el puerto.']]],
['Talento que se va','Los técnicos recién recibidos emigran. El hospital y las empresas buscan personal.',[
['Ofrecer residencias pagas con empleo local.',[2,1,1,-4,0,2,0],[1,0,0,0,2,1,1],'Los egresados consiguen su primera experiencia.'],
['Reducir cargas para contratar profesionales.',[3,0,0,-3,1,0,1],[0,0,0,1,1,0,1],'Las empresas abren vacantes.'],
['Ampliar becas y carreras públicas de investigación.',[2,0,1,-6,0,4,0],[0,0,0,-1,3,2,1],'Se arman equipos de investigación.']]],
['Cae la demanda mundial','Los compradores cancelan contratos. Se acumula mercadería en el puerto.',[
['Sostener salarios y comprar excedentes.',[2,1,0,-6,-1,0,-6],[-1,0,0,0,0,0,1],'Se sostienen turnos y crecen los depósitos.'],
['Financiar la búsqueda de nuevos destinos.',[-1,-1,0,-3,0,1,-4],[1,0,0,1,1,0,4],'Los primeros pedidos llegan de otros mercados.'],
['Liberar precios y facilitar la reconversión.',[-4,-2,0,2,1,0,-5],[2,0,0,0,2,0,3],'Cierran líneas y otras cambian de producto.']]],
['La red eléctrica','Los cortes interrumpen clases y frenan envíos. ¿Qué inversión priorizás?',[
['Abrir la generación a inversores privados.',[1,-3,1,2,1,0,1],[0,0,2,0,2,0,2],'Suben las tarifas y se conectan generadores.'],
['Equipar escuelas y parques industriales con baterías.',[1,0,2,-4,1,2,1],[0,0,1,0,1,0,1],'Hay respaldo en los puntos críticos.'],
['Construir una central pública regional.',[3,0,0,-7,0,0,0],[0,1,4,-1,2,1,3],'La obra comienza. La mejora tarda dos años.']]],
['Vender conocimiento','Un grupo de jóvenes quiere exportar software desde San Jacinto.',[
['Ofrecer formación bilingüe y mentorías comerciales.',[1,0,0,-3,0,3,2],[1,0,0,0,1,1,3],'Los equipos presentan propuestas en otro idioma.'],
['Crear un polo tecnológico universitario.',[2,0,1,-6,0,4,1],[1,0,0,-1,2,2,3],'El campus comparte laboratorios con estudiantes.'],
['Simplificar el cobro de servicios al exterior.',[1,0,0,1,1,0,4],[0,0,0,0,1,0,1],'Llegan pagos de los primeros contratos.']]],
['El narcotráfico llega al puerto','Una banda usa la terminal para sacar droga y amenaza a los trabajadores. ¿Qué hacés?',[
 ['Reforzar la policía provincial y la presencia del Estado en los barrios.',[2,0,1,-5,0,0,0,6],null,'Hay más agentes y centros de atención cerca del puerto.'],
 ['Pedir fuerzas federales con más facultades de control.',[1,0,-1,-4,0,0,1,6],null,'Llegan efectivos y se allanan depósitos.'],
 ['Seguir el dinero con una unidad contra el lavado y escáneres.',[0,0,0,-3,0,0,-1,6],null,'Caen cuentas y contenedores. Los embarques tardan más.']]],
['Veinte años después','La primera generación de San Jacinto llega al trabajo. ¿Qué país le dejás?',[
['Reducir deuda con la recaudación extraordinaria.',[0,0,0,7,0,0,0],null,'El próximo gobierno hereda menos vencimientos.'],
['Crear un fondo de formación para pymes exportadoras.',[1,0,0,1,1,3,2],null,'Las empresas abren cupos de capacitación.'],
['Ampliar la educación gratuita y las becas.',[2,2,1,-2,0,5,0],null,'Más familias pueden sostener los estudios.']]])
;['0210120210','1021202102','2102011021'].forEach((s,j)=>teams[j][2]+=s);
// Octavo índice: seguridad. Las opciones sin cambio propio en seguridad suman cero.
labels.push('Seguridad');base.push(50);
chapters.forEach(c=>c[2].forEach(o=>{for(const v of [o[1],o[2]])if(v&&v.length<8)v.push(0)}));
const initialBudget={cash:12,debt:300,fx:30,rate:10,price:100};
// Reglas comunes a cualquier recorrido. Son supuestos de diseño, sin calibración.
const debtLimit=360; // Tope de crédito: 20 % sobre la deuda heredada. Pasado el tope, el faltante se emite.
const repressed={1:{0:2}}; // Año 2, opción A: congelar tarifas posterga 2 pp de inflación, que vuelven dos años después.
const steady=m=>m.rate<=initialBudget.rate&&m.debt<debtLimit; // Precios no peores que los recibidos y crédito disponible.
const funding=['Deuda','Emisión','Caja','Impuestos'];
const round=n=>Math.round(n*100)/100+0;
function budget(prev,i,j,old,delay,mode,scenario,back=0){
 const fiscal=chapters[i][2][j][1][3]+delay[3];
 const revenue=100+(old[0]>=60?1:0)-(i<3?(scenario?.gap||0):0);
 const interest=round(prev.debt*.04);
 const balance=round(revenue-88+fiscal-interest);
 const pay=i===8?[6,3,6][j]:(i===9||i===19)&&j===0?3:0;
 const need=Math.max(0,round(pay-balance)),save=Math.max(0,round(balance-pay));
 const draw=mode===2?Math.min(prev.cash,need):0;
 const tax=mode===3?need:0,wanted=round(need-draw-tax-(mode===1?need:0));
 const room=Math.max(0,round(debtLimit-(prev.debt-pay)));
 const forced=round(Math.max(0,wanted-room)),loan=round(wanted-forced);
 const print=round((mode===1?need:0)+forced);
 const cash=round(prev.cash+save-draw),debt=round(prev.debt-pay+loan);
 const fxFlow=Math.max(-prev.fx, (i>=10?Math.trunc((old[6]-50)/10):0)+[[-3,1,-2],[-3,-1,0],[0,0,0],[-1,0,-1],[-3,-2,-3],[-1,-1,0],[0,0,0],[2,3,0],[0,0,0],[5,4,4],[-1,-1,0],[2,3,3],[0,0,0],[-1,-2,-1],[0,0,-1],[-5,-4,-4],[-1,-2,-2],[1,1,2],[0,0,0],[1,1,1]][i][j]);
 const fx=prev.fx+fxFlow;
 const slack=old[0]<55?2:0;
 const pressure=round(.8*Math.max(0,print-slack));
 const held=repressed[i]?.[j]||0;
 const shock=([0,2,0,0,3][i]||0)-held+back;
 const rate=round(2+.6*prev.rate+shock+pressure);
 const price=round(prev.price*(1+rate/100));
 const hit=Math.round(Math.max(0,rate-8)/3+tax*.55);
 return {cash,debt,fx,rate,price,fxFlow,interest,need,save,draw,tax,print,loan,pay,revenue,fiscal,balance,shock,pressure,hit,mode,forced,held,back}
}
function simulate(path,plan="",scenario=null){
 let money=initialBudget;
 let state=base.slice(),log=[];
 for(let i=0;i<path.length;i++){
 const choice=chapters[i][2][+path[i]], old=state;
 const delay=i>=2?chapters[i-2][2][+path[i-2]][2]:base.map(()=>0);
 const feedback=[old[4]>=60?1:0,old[0]<50?-1:0,old[3]<30?-2:0,old[0]>=60?1:0,old[2]<40?-1:0,0,0,(old[0]<50?-1:0)+(old[2]<40?-1:0)+(old[5]>=60?1:0)];
 if(i>=10){

   feedback[6]+=old[4]>=65?1:old[4]<40?-1:0;

 }
 // Oferta educativa: la capacidad adicional requiere sostenimiento. No se infiere aprendizaje.
 feedback[5]=-(old[5]>55?1:0)-(old[3]<25?1:0)-(old[2]<40?1:0);
 const back=i>=2?repressed[i-2]?.[+path[i-2]]||0:0;
 money=budget(money,i,+path[i],old,delay,+(plan[i]||0),scenario,back);
 feedback[1]-=money.hit;
 // Rendimientos decrecientes en todos los índices: sobre 50, cada mejora rinde en proporción al margen que queda hasta 100.
 const direct=old.map((v,k)=>{
 const n=choice[1][k]+delay[k];
 return scenario?.weights&&k!==3?Math.round(n*scenario.weights[i][n>0?"up":"down"][k]):n});
 direct.forEach((n,k)=>{if(n>0)feedback[k]+=Math.round(n*Math.min(1,(100-old[k])/50))-n});
 state=old.map((v,k)=>Math.max(0,Math.min(100,v+direct[k]+feedback[k])));
 log.push({money,state,delay,feedback,delta:state.map((v,k)=>v-old[k])});
 }
 return {state,log,money}
}
function matches(path,t){return [...path].filter((x,i)=>t[2][i]===x).length}
// Seguridad pesa doble en la satisfacción, para cualquier recorrido.
function happiness(s){return Math.round((s.reduce((a,b)=>a+b,0)+s[7])/(s.length+1))}
function automatic(rule){return teams.map(t=>simulate(t[2],String(rule).repeat(chapters.length)))}
