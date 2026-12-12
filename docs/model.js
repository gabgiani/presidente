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
['El último presupuesto','Un hallazgo de litio deja un ingreso extraordinario. Es tu última firma y el dinero alcanza para una sola iniciativa.',[
['Reducir deuda y reservar fondos para futuras crisis.',[0,0,0,8,0],null,'Tu sucesor recibe una reserva de emergencia.'],
['Financiar laboratorios y proveedores locales por concurso.',[2,0,1,1,5],null,'Los primeros contratos conectan universidades y talleres.'],
['Distribuir el ingreso entre las provincias para salud y salarios.',[2,5,4,-2,0],null,'Las provincias amplían guardias y pagan un bono.']]]
];
const teams=[['Liberalismo libertario','Referencia política · Javier Milei. Favorece la iniciativa privada, la apertura comercial y el equilibrio fiscal.','0210120120'],['Peronismo kirchnerista','Referencia política · Axel Kicillof. Favorece la inversión pública, la protección industrial y la intervención estatal.','1022011202'],['Pragmatismo','Sin referente partidario. Combina medidas públicas y privadas según el problema y sus costos.','2101202011']];
const initialBudget={cash:12,debt:300,fx:30,rate:10,price:100};
const funding=['Deuda','Emisión','Caja','Impuestos'];
const round=n=>Math.round(n*100)/100+0;
function budget(prev,i,j,old,delay,mode){
 const fiscal=chapters[i][2][j][1][3]+delay[3];
 const revenue=100+(old[0]>=60?1:0);
 const interest=round(prev.debt*.04);
 const balance=round(revenue-88+fiscal-interest);
 const pay=i===8?[6,3,6][j]:i===9&&j===0?3:0;
 const need=Math.max(0,round(pay-balance)),save=Math.max(0,round(balance-pay));
 const draw=mode===2?Math.min(prev.cash,need):0;
 const tax=mode===3?need:0,print=mode===1?need:0;
 const loan=round(need-draw-tax-print);
 const cash=round(prev.cash+save-draw),debt=round(prev.debt-pay+loan);
 const fxFlow=[[-3,1,-2],[-3,-1,0],[0,0,0],[-1,0,-1],[-3,-2,-3],[-1,-1,0],[0,0,0],[2,3,0],[0,0,0],[5,4,4]][i][j];
 const fx=prev.fx+fxFlow;
 const slack=old[0]<55?2:0;
 const pressure=round(.8*Math.max(0,print-slack));
 const shock=[0,2,0,0,3,0,0,0,0,0][i];
 const rate=round(2+.6*prev.rate+shock+pressure);
 const price=round(prev.price*(1+rate/100));
 const hit=Math.round(Math.max(0,rate-8)/3+tax*.55);
 return {cash,debt,fx,rate,price,fxFlow,interest,need,save,draw,tax,print,loan,pay,revenue,fiscal,balance,shock,pressure,hit,mode}
}
function simulate(path,plan=""){
 let money=initialBudget;
 let state=base.slice(),log=[];
 for(let i=0;i<path.length;i++){
 const choice=chapters[i][2][+path[i]], old=state;
 const delay=i>=2?chapters[i-2][2][+path[i-2]][2]:base.map(()=>0);
 const feedback=[old[4]>=60?1:0,old[0]<50?-1:0,old[3]<30?-2:0,old[0]>=60?1:0,old[2]<40?-1:0];
 money=budget(money,i,+path[i],old,delay,+(plan[i]||0));
 feedback[1]-=money.hit;
 state=old.map((v,k)=>Math.max(0,Math.min(100,v+choice[1][k]+delay[k]+feedback[k])));
 log.push({money,state,delay,feedback,delta:state.map((v,k)=>v-old[k])});
 }
 return {state,log,money}
}
function matches(path,t){return [...path].filter((x,i)=>t[2][i]===x).length}
function happiness(s){return Math.round(s.reduce((a,b)=>a+b,0)/s.length)}
function automatic(rule){return teams.map(t=>simulate(t[2],String(rule).repeat(chapters.length)))}
