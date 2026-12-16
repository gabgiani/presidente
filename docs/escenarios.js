// Escenarios de arranque. Cada uno parte de los datos reales de un año (docs/argentina.json) y los traduce, con reglas simples y visibles,
// a los ocho indicadores y a las cuentas iniciales del juego. Las reglas son supuestos del juego; los datos son los de las fuentes.
// «Hoy» es el arranque estándar: valores del juego calibrados cerca de los últimos datos disponibles (2024, o 2023 si falta).
// Series usadas: WDI (Banco Mundial) y WEO (FMI), las mismas del laboratorio. Ningún dato se carga a mano sin que esté en esa base.
const scenarioSeries={
 UEM:['Desempleo','% de la fuerza laboral','SL.UEM.TOTL.ZS'],CONS:['Consumo privado por habitante','USD de 2015','NE.CON.PRVT.PC.KD'],MORT:['Mortalidad antes de 5 años','por 1.000 nacidos vivos','SH.DYN.MORT'],
 BAL:['Balance fiscal del gobierno general','% del PIB','GGXCNL_NGDP'],PROD:['PIB por ocupado','USD PPA de 2021','SL.GDP.PCAP.EM.KD'],EDU:['Secundaria inferior · finalización','%','SE.SEC.CMPT.LO.ZS'],
 EXP:['Exportaciones reales','miles de millones de USD de 2015','NE.EXP.GNFS.KD'],HOM:['Homicidios intencionales','por 100.000 habitantes','VC.IHR.PSRC.P5'],RES:['Reservas totales con oro','miles de millones de USD','FI.RES.TOTL.CD'],
 DEBT:['Deuda bruta del gobierno general','% del PIB','GGXWDG_NGDP'],IPC:['Inflación · promedio anual','%','IPC'],GDP:['PIB real · crecimiento','% anual','NY.GDP.MKTP.KD.ZG']
};
// Valor de cada serie en el año del escenario y en el de referencia («Hoy»). Si 2024 no tiene dato, la referencia es 2023.
const scenarioData={
 ref:{UEM:7.15,CONS:8391.98,MORT:9.5,BAL:0.5,PROD:59453.74,EDU:94.99,EXP:77.17,HOM:4.49,RES:29.56,DEBT:84.6},
 2001:{UEM:17.32,CONS:6149.94,MORT:18.8,BAL:-5.4,PROD:57358.62,EDU:86.91,EXP:46.13,HOM:8.32,RES:14.56,DEBT:48.0,IPC:-1.07,GDP:-4.41},
 2015:{UEM:7.58,CONS:9015.67,MORT:11.7,BAL:-6.0,PROD:69721.43,EDU:90.4,EXP:63.67,HOM:6.53,RES:25.52,DEBT:52.6,IPC:26.54,GDP:2.73},
 2023:{UEM:6.14,CONS:8674.53,MORT:9.7,BAL:-5.3,PROD:59860.61,EDU:94.99,EXP:64.42,HOM:4.49,RES:23.08,DEBT:153.4,IPC:133.49,GDP:-1.86}
};
const scenarioList=[
 ['hoy','Hoy','Arranque estándar. Valores del juego, cerca de los datos más recientes.',null],
 ['2001','Datos de 2001','Recesión larga, desempleo alto, reservas bajas y poco crédito.',2001],
 ['2015','Datos de 2015','Déficit fiscal alto y exportaciones frenadas, con poca deuda.',2015],
 ['2023','Datos de 2023','Inflación alta, reservas chicas y un déficit que cerrar.',2023]
];
// Cuánto cuesta cada arranque frente a «Hoy». Sale de partidas al azar: mejora sostenible en 79 % (Hoy), 33 % (2001), 89 % (2015) y 2 % (2023).
const scenarioWeights=['Normal','Más difícil','Mucho más difícil'],scenarioWeight={hoy:0,2001:1,2015:0,2023:2};
// Cómo se traduce cada dato al indicador. Cada línea: indicador, serie, sentido (+1 sube con el dato, −1 baja) y sensibilidad.
// Relativa: cambio porcentual contra «Hoy» × sensibilidad. Absoluta: diferencia contra «Hoy» × sensibilidad.
const scenarioRules=[[0,'UEM',-2.5,'abs'],[1,'CONS',.8,'rel'],[2,'MORT',-1,'abs'],[3,'BAL',3,'abs'],[4,'PROD',1,'rel'],[5,'EDU',1,'abs'],[6,'EXP',.8,'rel'],[7,'HOM',-4,'abs']];
// Compresión de los cambios sobre los indicadores y límites del arranque, para que los escenarios difíciles sigan siendo jugables.
const scenarioTune={shift:.6,fx:.5,debt:.2,gap:.2,rateMax:30};
const scenarioDefaults={base:base.slice(),budget:{...initialBudget},limit:debtLimit};
let scenarioId='hoy';
const scenarioOf=id=>scenarioList.find(s=>s[0]===id);
// Todo lo que el escenario cambia, calculado a partir de los datos.
function scenarioStart(id){
 const e=scenarioOf(id);
 if(!e||!e[3])return {base:scenarioDefaults.base.slice(),budget:{...scenarioDefaults.budget},limit:scenarioDefaults.limit,gap:0};
 const d=scenarioData[e[3]],r=scenarioData.ref,clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 const idx=scenarioDefaults.base.map((v,k)=>{
  const rule=scenarioRules.find(x=>x[0]===k);
  if(!rule)return v;
  const [,s,w,kind]=rule,shift=kind==='rel'?100*(d[s]/r[s]-1)*w:(d[s]-r[s])*w;
  return clamp(Math.round(v+shift*scenarioTune.shift),10,90)
 });
 // Deuda: 300 equivale a 84,6 % del PIB. La diferencia contra «Hoy» se aplica al 35 %: con la deuda real de 2023 (153 % del PIB) el juego sería injugable.
 // El tope de crédito es 20 % sobre la deuda de partida. Reservas: la diferencia relativa se aplica al 50 %.
 const debt=Math.round(300*(1+(d.DEBT/r.DEBT-1)*scenarioTune.debt));
 const fx=Math.round(30*(1+(d.RES/r.RES-1)*scenarioTune.fx)*10)/10,rate=Math.round(clamp(d.IPC,0,scenarioTune.rateMax));
 // Faltante de recaudación los tres primeros años: 0,3 billones de pesos por cada punto de déficit del PIB.
 const gap=Math.round(Math.max(0,-d.BAL)*scenarioTune.gap*10)/10;
 return {base:idx,budget:{cash:12,debt,fx,rate,price:100},limit:Math.round(debt*1.2),gap}
}
function applyScenario(id){
 const s=scenarioStart(id);
 scenarioId=scenarioOf(id)?id:'hoy';
 base.splice(0,base.length,...s.base);Object.assign(initialBudget,s.budget);debtLimit=s.limit;startGap=s.gap
}
// Corre una función con el arranque «Hoy» (para estudios y rankings que se calcularon con él) y vuelve al escenario elegido.
function inDefault(fn){
 const was=scenarioId;
 applyScenario('hoy');
 try{return fn()}finally{applyScenario(was)}
}
// Ficha de cada escenario con los datos reales de partida.
function scenarioFacts(id){
 const e=scenarioOf(id);
 if(!e||!e[3])return '';
 const d=scenarioData[e[3]],f=n=>n.toLocaleString('es-AR',{maximumFractionDigits:1});
 return `Desempleo ${f(d.UEM)} % · PIB ${d.GDP>0?'+':''}${f(d.GDP)} % · Reservas USD ${f(d.RES)} mil millones · Deuda ${f(d.DEBT)} % del PIB · Balance fiscal ${f(d.BAL)} % del PIB · Inflación media ${f(d.IPC)} %`
}
