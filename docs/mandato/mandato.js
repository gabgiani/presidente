// Prototipo «Mandato», paso 1: un año, mes a mes, con dólar, vacaciones y paritarias.
// Todo sale de un solo estado del país: cada problema lee esas variables y cada respuesta las modifica.
// Los coeficientes son supuestos del juego, no estimaciones.
(function(root){
// Los problemas del barrio y de las cuentas son los del juego (model.js): el prototipo los reparte mes a mes.
let G=null;
const use=data=>{G=data};
// Un dilema de cuentas por trimestre: febrero, mayo, agosto y noviembre.
const deskMonths={1:0,4:4,7:3,10:1};
const months=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const CAPITAL=3;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
const r=n=>Math.round(n*100)/100;
// Cotizaciones de partida: 13 de diciembre de 2026. Lo que sigue es simulado. El resto de los valores iniciales es ficticio.
// init: lo que cambia un escenario de arranque (reservas, deuda, inflación mensual). Sin escenario, los valores de siempre.
function start(seed=1,init={}){
 // La semilla decide el clima y la soja: cada partida combina los problemas de otra manera.
 const st={seed:seed%2147483646+1,rain:0,soy:100,risk:700,interest:2.5,opposition:40,congress:50,poverty:31,month:0,ind:G.base.slice(),used:[],last:-1,queue:[],deval:false,official:1655,blue:1680,gap:.015,reserves:24,cash:6,debt:300,infl:2.5,prices:1,wage:100,tension:35,mood:50,cepo:false,tax:false,strikes:0,open:{},log:[],history:[]};
 for(const k of ['reserves','debt','infl','cash'])if(init[k]!==undefined)st[k]=init[k];
 return st;
}
// Demanda y oferta de dólares del mes, en miles de millones.
function dollars(s){
 const m=s.month;
 const parts={base:2.6,vacaciones:m===0?2.2:m===1?1.4:m===6?1.3:0,miedo:r(Math.max(0,45-s.mood)*.04),inflacion:r(Math.max(0,s.infl-3)*.5),reservas:s.reserves<18?.8:0};
 let demand=Object.values(parts).reduce((a,b)=>a+b,0);
 if(s.tax)demand*=.8;
 demand*=clamp(1-((s.interest??2.5)-2.5)*.06,.75,1.15);
 if(s.cepo)demand*=.6;
 const harvest=m>=3&&m<=5?r(1.8*(s.soy??100)/100*[.4,1,1.35][(s.rain??0)+1]):0,supply=2.9+harvest+((s.ind?.[6]??50)-50)*.03-(s.striking?.9:0);
 return {parts,demand:r(demand),supply:r(supply),flow:r(supply-demand),harvest};
}
// Problemas: cuándo aparecen, qué respuestas tienen y cuánto capital político piden. «pass» es lo que ocurre si no se atienden.
// Sobre 50, cada mejora rinde en proporción al margen que queda, igual que en el juego.
const move=(s,effects,times=1)=>{s.ind=s.ind.map((v,n)=>{const e=((effects||[])[n]||0)*times;return clamp(Math.round(v+(e>0?e*Math.min(1,(100-v)/50):e)),0,100)})};
const chapterOf=s=>G.upcoming(s.month,s.ind,new Set(s.used),s.last);
function applyStreet(s,c,j){
 const o=G.chapters[c][2][j];
 move(s,o[1]);
 s.queue=[...s.queue,{at:s.month+6,effects:o[2]}];
 s.cash+=(o[1][3]||0)*.3;s.reserves+=G.flows[c][j]*.5;s.infl+=(G.supply[c]||0)*.3;
}
function applyDesk(s,i,e){
 if(e.i)move(s,Array.from({length:8},(_,n)=>e.i[n]||0));
 if(e.f){s.cash+=e.f*.3;move(s,[0,0,0,e.f])}
 s.reserves+=(e.r||0)*.4;s.infl+=(e.p||0)*.5-(e.hold||0)*.5+(e.fin===1?.8:0);s.debt+=(e.d||0)-(e.pay||0);
}
const problems={
 barrio:{kind:'La calle',title:s=>G.chapters[chapterOf(s)][0],when:s=>s.month<12,
  text:s=>G.chapters[chapterOf(s)][1],
  options:s=>G.chapters[chapterOf(s)][2].map((o,j)=>({label:o[0],cost:1,hint:o[3],run:t=>applyStreet(t,chapterOf(s),j)})),
  pass:{note:'El problema del barrio quedó sin respuesta.',run:(t,before)=>{const n=G.topics[chapterOf(before)][0];move(t,Array.from({length:8},(_,k)=>k===n?-2:0));t.mood-=2}}},
 cuentas:{kind:'Las cuentas',title:s=>G.macro[deskMonths[s.month]][0],when:s=>s.month in deskMonths,
  text:s=>G.macro[deskMonths[s.month]][1],
  options:s=>G.macro[deskMonths[s.month]][3].map(o=>({label:o[0],cost:1,hint:o[2],run:t=>applyDesk(t,deskMonths[s.month],o[1])})),
  pass:{note:'Las cuentas quedaron sin decisión.',run:t=>{t.cash-=1;t.mood-=2}}},
 huelga:{kind:'Los gremios',title:'Paro general',when:s=>s.tension>=65,
  text:s=>'Los gremios paran. La tensión sindical está en '+Math.round(s.tension)+' de 100.',
  options:[
   {label:'Negociar un bono',cost:1,hint:'Cuesta caja y suma algo de inflación. Baja mucho la tensión.',run:s=>{s.cash-=1.5;s.wage+=2;s.infl+=.3;s.tension-=30}},
   {label:'Conciliación obligatoria',cost:1,hint:'Gana tiempo: el paro no se hace este mes, el enojo queda.',run:s=>{s.tension-=8;s.mood-=2}},
   {label:'Bancar el paro',cost:1,hint:'No gastás. Se frenan exportaciones y cae el humor.',run:s=>{s.striking=true;s.strikes++;s.mood-=7;s.tension-=18}}],
  pass:{note:'El paro se hizo sin respuesta del gobierno.',run:s=>{s.striking=true;s.strikes++;s.mood-=10;s.tension-=10}}},
 dolar:{kind:'El dólar',title:'Presión sobre el dólar',when:s=>{const d=dollars(s);return d.flow<-1||s.reserves<18},
  text:s=>{const d=dollars(s);return 'Este mes salen '+Math.abs(d.flow).toFixed(1).replace('.',',')+' mil millones de dólares más de los que entran. Quedan '+s.reserves.toFixed(1).replace('.',',')+' de reservas.'},
  options:[
   {label:'Dejar subir el oficial 10 %',cost:1,hint:'Cuida reservas. Sube la inflación y el salario compra menos.',run:s=>{s.official*=1.1;s.infl+=1;s.mood-=3;s.reserves+=1.5}},
   {label:'Poner cepo',cost:1,hint:'Frena la compra de dólares. Aparece la brecha con el blue.',when:s=>!s.cepo,run:s=>{s.cepo=true;s.mood-=4}},
   {label:'Pedir un préstamo externo',cost:2,hint:'Suma 6 mil millones de reservas y deuda. Usa dos firmas.',run:s=>{s.reserves+=6;s.debt+=8;s.mood-=1}}],
  pass:{note:'El Banco Central vendió reservas y el problema sigue.',run:()=>{}}},
 vacaciones:{kind:'El dólar',title:'Temporada de vacaciones',when:s=>s.month===0||s.month===6,
  text:()=>'Miles de familias compran dólares para viajar. La demanda sube durante la temporada.',
  options:[
   {label:'Gravar las compras en el exterior',cost:1,hint:'Entra algo a la caja y baja la demanda. Cae el humor.',when:s=>!s.tax,run:s=>{s.tax=true;s.mood-=3}},
   {label:'Promocionar el turismo interno',cost:1,hint:'Cuesta caja. Salen menos dólares este mes.',run:s=>{s.cash-=.8;s.reserves+=.9;s.mood+=2}}],
  pass:{note:'La gente viajó con los dólares de las reservas.',run:()=>{}}},
 paritaria:{kind:'Los gremios',title:'Paritarias',when:s=>s.month===2||s.month===8||(s.wage<95&&s.month%3===1),
  text:s=>'Los gremios piden recomponer el salario. Hoy compra '+Math.round(s.wage)+' de cada 100 de enero, con inflación de '+s.infl.toFixed(1).replace('.',',')+' % mensual.',
  options:[
   {label:'Recuperar todo lo perdido',cost:1,hint:'El salario vuelve a 100. Cuesta caja y empuja la inflación.',run:s=>{const gain=Math.max(3,100-s.wage);s.cash-=gain*.2;s.infl+=gain*.08;s.wage+=gain;s.tension-=25;s.mood+=3}},
   {label:'Ofrecer la mitad',cost:1,hint:'Cuesta menos. Los gremios quedan disconformes.',run:s=>{const gain=Math.max(1.5,(100-s.wage)/2);s.cash-=gain*.2;s.infl+=gain*.05;s.wage+=gain;s.tension+=6}}],
  pass:{note:'No hubo paritaria.',run:s=>{s.tension+=18;s.mood-=2}}},
 precios:{kind:'Los precios',title:'Los precios se aceleran',when:s=>s.infl>=3.5,
  text:s=>'La inflación llegó a '+s.infl.toFixed(1).replace('.',',')+' % mensual.',
  options:[
   {label:'Recortar el gasto',cost:1,hint:'Junta caja y frena precios. Sube la tensión sindical.',run:s=>{s.cash+=1.5;s.infl-=1;s.tension+=12;s.mood-=3}},
   {label:'Acordar precios',cost:1,hint:'Frena un poco ahora. No cuesta caja.',run:s=>{s.infl-=.5;s.mood+=1}}],
  pass:{note:'Los precios siguieron su curso.',run:s=>{s.mood-=2}}},
 brecha:{kind:'El dólar',title:'El cepo se hace sentir',when:s=>s.cepo&&s.gap>=.2,
  text:s=>'El blue está '+Math.round(s.gap*100)+' % arriba del oficial. Los que exportan esperan y los que importan se quejan.',
  options:[
   {label:'Sacar el cepo',cost:2,hint:'El oficial salta hacia el blue. Sube la inflación y la brecha se cierra.',run:s=>{const jump=s.gap*.6;s.official*=1+jump;s.infl+=jump*12;s.gap=.03;s.cepo=false;s.mood+=2}}],
  pass:{note:'El cepo sigue.',run:s=>{s.mood-=1}}},
};
// Más frentes: campo, política, finanzas y calle. Aparecen según cómo venga el país, solos o combinados.
const less=(v,n)=>clamp(v+n,0,100);
const only=(n,v)=>Array.from({length:8},(_,k)=>k===n?v:0);
const option=(label,cost,hint,run)=>({label,cost,hint,run});
Object.assign(problems,{
 tormenta:{kind:'Todo junto',title:'Tormenta perfecta',when:s=>s.reserves<20&&s.tension>=55&&s.opposition>=55,
  text:()=>'Faltan dólares, los gremios están en pie de guerra y la oposición aprieta. Todo al mismo tiempo.',
  options:[option('Convocar un acuerdo nacional',2,'Usa dos firmas. Calma gremios y oposición; cuesta caja.',s=>{s.opposition-=22;s.tension-=22;s.cash-=1;s.mood+=4}),
   option('Feriado cambiario',1,'Frena la sangría de dólares. La gente lo toma muy mal.',s=>{s.reserves+=2;s.cepo=true;s.mood-=8;s.opposition+=8})],
  pass:{note:'La crisis creció sin conducción.',run:s=>{s.mood-=9;s.opposition+=10;s.reserves-=2;s.congress-=8}}},
 sequia:{kind:'El campo',title:'Sequía en el campo',when:s=>s.rain<0&&s.month===2,
  text:()=>'No llovió. La cosecha que viene traerá menos de la mitad de los dólares.',
  options:[option('Fondo de emergencia para productores',1,'Cuesta caja. Cuida el empleo del interior.',s=>{s.cash-=1.2;move(s,only(0,2))}),
   option('Bajar retenciones para adelantar ventas',1,'Entran dólares ahora. Recauda menos.',s=>{s.cash-=1;s.reserves+=2;s.opposition-=3})],
  pass:{note:'El campo se arregló como pudo con la sequía.',run:s=>{move(s,only(0,-3));s.mood-=2}}},
 soja:{kind:'El campo',title:'La soja vuela',when:s=>s.soy>=112&&s.month>=3&&s.month<=5,
  text:s=>'El precio internacional está '+Math.round(s.soy-100)+' % arriba. Entra plata que no esperabas.',
  options:[option('Subir las retenciones',1,'Más caja. El campo se enoja.',s=>{s.cash+=2;s.opposition+=8;s.congress-=6}),
   option('Guardar los dólares',1,'Suma reservas.',s=>{s.reserves+=2.5}),
   option('Repartir un bono',1,'Sube el humor hoy y algo los precios.',s=>{s.cash-=.5;s.mood+=6;s.infl+=.3;s.poverty-=1})],
  pass:{note:'La bonanza pasó sin que decidieras qué hacer con ella.',run:s=>{s.reserves+=.8}}},
 invierno:{kind:'La casa',title:'Llega el invierno',when:s=>s.month===5,
  text:()=>'Se dispara el consumo de gas y llega la discusión por las tarifas.',
  options:[option('Congelar las tarifas',1,'Cuesta caja. El aumento vuelve en cuatro meses.',s=>{s.cash-=1.5;s.mood+=4;s.queue=[...s.queue,{at:9,effects:[],infl:1.2}]}),
   option('Actualizarlas con ayuda a los hogares pobres',1,'Cuida la caja. Suben precios y enojo.',s=>{s.cash+=.6;s.infl+=.6;s.mood-=4;s.tension+=5})],
  pass:{note:'Las tarifas quedaron en el limbo y faltó gas.',run:s=>{move(s,[0,0,-3,0,-2,0,0,0]);s.mood-=3}}},
 oposicion:{kind:'La política',title:'La oposición aprieta',when:s=>s.opposition>=55&&s.month%2===0,
  text:s=>'Pedidos de informes, marchas y tapas en contra. La presión opositora está en '+Math.round(s.opposition)+' de 100.',
  options:[option('Pactar una agenda común',1,'Mejora tu apoyo en el Congreso. Cuesta caja.',s=>{s.opposition-=14;s.congress+=12;s.cash-=.8}),
   option('Salir a confrontar',1,'Levanta a los tuyos y endurece a los demás.',s=>{s.mood+=3;s.opposition+=4;s.congress-=8})],
  pass:{note:'La oposición marcó la agenda.',run:s=>{s.congress-=7;s.mood-=2}}},
 congreso:{kind:'La política',title:'Trabado en el Congreso',when:s=>s.congress<36&&s.month%2===1,
  text:()=>'No tenés los votos.',
  options:[option('Fondos a las provincias',1,'Recuperás votos. Cuesta caja.',s=>{s.cash-=1.5;s.congress+=18}),
   option('Gobernar por decreto',1,'Destraba hoy. La oposición reacciona y sube el riesgo país.',s=>{s.congress+=6;s.opposition+=10;s.risk+=80})],
  pass:{note:'El Congreso siguió paralizado.',run:s=>{s.congress-=3}}},
 riesgo:{kind:'Las finanzas',title:'Se dispara el riesgo país',when:s=>s.risk>=1100,
  text:s=>'El riesgo país llegó a '+Math.round(s.risk)+' puntos: nadie quiere prestar barato.',
  options:[option('Subir la tasa de interés',1,'Frena dólar y precios. Enfría el empleo.',s=>{s.interest+=1.5;s.infl-=.4;move(s,only(0,-3))}),
   option('Anunciar un ajuste',1,'Calma a los acreedores. Sube la tensión.',s=>{s.cash+=1;s.risk-=220;s.tension+=9;s.mood-=3})],
  pass:{note:'Los mercados siguieron desconfiando.',run:s=>{s.risk+=90;s.reserves-=1}}},
 credito:{kind:'Las finanzas',title:'El crédito se secó',when:s=>s.interest>=4,
  text:s=>'La tasa está en '+s.interest.toFixed(1).replace('.',',')+' % mensual. Los comercios no pueden financiarse.',
  options:[option('Bajar la tasa',1,'Vuelve el crédito. Puede volver la demanda de dólares.',s=>{s.interest-=1.5;move(s,only(0,2));s.mood+=2}),
   option('Créditos subsidiados a pymes',1,'Cuesta caja. Cuida empleo y producción.',s=>{s.cash-=1;move(s,[2,0,0,0,2,0,0,0])})],
  pass:{note:'Las pymes aguantaron con la persiana a medias.',run:s=>{move(s,only(0,-2))}}},
 pobreza:{kind:'La calle',title:'Comedores desbordados',when:s=>s.poverty>=36&&s.month%2===0,
  text:s=>'La pobreza llegó al '+Math.round(s.poverty)+' %. Los comedores no dan abasto.',
  options:[option('Refuerzo social',1,'Alivia enseguida. Cuesta caja.',s=>{s.cash-=1.4;s.poverty-=4;s.mood+=4}),
   option('Empleo en obras del barrio',1,'Cuesta menos y rinde de a poco.',s=>{s.cash-=.9;move(s,[3,0,1,0,0,0,0,0]);s.poverty-=1.5})],
  pass:{note:'Los comedores quedaron solos.',run:s=>{s.mood-=4;move(s,only(7,-3))}}},
 inseguridad:{kind:'La calle',title:'Ola de inseguridad',when:s=>s.ind[7]<42,
  text:()=>'Tres robos en una semana en San Jacinto. Marta cierra antes.',
  options:[option('Más patrulleros',1,'Respuesta rápida. Cuesta caja.',s=>{s.cash-=1;move(s,only(7,6))}),
   option('Clubes e iluminación',1,'Más barato, rinde en educación y seguridad.',s=>{s.cash-=.6;move(s,[0,0,0,0,0,2,0,3])})],
  pass:{note:'La inseguridad siguió creciendo.',run:s=>{move(s,only(7,-3));s.mood-=3}}},
});
// Los problemas que se muestran primero cuando se juntan muchos.
const order=['tormenta','huelga','dolar','barrio','cuentas','riesgo','sequia','soja','invierno','vacaciones','pobreza','paritaria','oposicion','congreso','precios','brecha','inseguridad','credito'];
const random=s=>(s.seed=s.seed*48271%2147483647)/2147483647;
// Sin votos en el Congreso se gobierna con una firma menos.
const capitalOf=s=>s.congress<30?2:CAPITAL;
// Con el riesgo país por las nubes ya nadie presta: lo que no cubre la caja se paga con emisión.
const creditOpen=s=>s.risk<1500;
function pending(s){
 return order.filter(k=>problems[k].when(s)).slice(0,4);
}
const titleOf=(s,k)=>typeof problems[k].title==='function'?problems[k].title(s):problems[k].title;
function optionsOf(s,k){const list=problems[k].options;return (typeof list==='function'?list(s):list).map((o,n)=>({...o,n})).filter(o=>!o.when||o.when(s))}
// choices: {problema: número de respuesta}; las que faltan quedan sin atender. lift: medidas vigentes que se quitan.
function step(state,choices={},lift=[]){
 const s={...state,striking:false,deval:false};
 const open=pending(state),before=state;
 let capital=capitalOf(before),notes=[],chosen;
 const chapter=chapterOf(before),event=state.month in deskMonths?G.macro[deskMonths[state.month]][2]:null;
 if(event)applyDesk(s,deskMonths[state.month],event);
 for(const what of lift){
  if(what==='tax'&&s.tax&&capital){s.tax=false;s.mood+=2;capital--;notes.push('Se quitó el impuesto a las compras en el exterior.')}
  if(what==='cepo'&&s.cepo&&capital){s.cepo=false;const jump=s.gap*.6;s.official*=1+jump;s.infl+=jump*12;s.gap=.03;capital--;notes.push('Se levantó el cepo.')}
 }
 for(const k of open){
  const n=choices[k],option=n===undefined?null:optionsOf(before,k).find(o=>o.n===n);
  if(option&&option.cost<=capital){capital-=option.cost;option.run(s);notes.push(titleOf(before,k)+': '+option.label);if(k==='barrio')chosen=option.n;if(k==='dolar'&&option.n===0)s.deval=true}
  else{problems[k].pass.run(s,before);notes.push(problems[k].pass.note)}
 }
 // Sin caja, las medidas firmadas que cuestan plata se pagan con deuda nueva, si todavía hay quien preste.
 if(s.cash<0&&creditOpen(before)){const loan=r(-s.cash);s.debt+=loan;s.risk+=Math.round(loan*15);s.cash=0;notes.push('No había caja: las medidas se pagaron con '+String(loan).replace('.',',')+' de deuda nueva.')}
 // Lo que quedó sembrado hace seis meses.
 for(const q of s.queue)if(q.at===before.month){move(s,q.effects);s.infl+=q.infl||0}
 // Cierre del mes: dólares, precios, salario, caja, gremios y humor.
 const d=dollars(s),officialBefore=before.official;
 s.reserves=r(s.reserves+d.flow);
 // El oficial acompaña a los precios; sin cepo, además, la corrida lo empuja.
 s.official*=1+s.infl/100*.7+(s.cepo?0:Math.max(0,-d.flow-1)*.015);
 if(s.reserves<=8){s.official*=1.25;s.infl+=2;s.mood-=10;s.reserves=r(Math.max(6,s.reserves+3));s.cepo=true;s.deval=true;notes.push('Las reservas tocaron el piso: devaluación forzada del 25 % y cepo de emergencia.')}
 const target=s.cepo?clamp(.25+Math.max(0,45-s.mood)*.008+Math.max(0,24-s.reserves)*.025+Math.max(0,s.infl-3)*.02,.15,1.2):clamp(.015+Math.max(0,18-s.reserves)*.01,.015,.3);
 s.gap=r(s.gap+(target-s.gap)*.5);
 const jumped=Math.max(0,s.official/officialBefore-1-before.infl/100);
 // Con inercia: parte del mes anterior, parte de una base, más lo que trasladan el dólar, la brecha y la emisión.
 let emission=0;
 // La deuda nueva paga intereses todos los meses.
 s.cash+=(s.tax?.4:0)+.7+(s.ind[0]-55)*.02-Math.max(0,s.debt-300)*.04;
 if(s.cash<0){emission=-s.cash;s.cash=0;notes.push('Sin caja: el faltante se cubrió con emisión.')}
 s.infl=r(clamp(s.infl*.75+2.2*.25+jumped*8+s.gap*.3+emission*.35,.8,12));
 s.prices=r(before.prices*(1+s.infl/100));
 s.wage=r(clamp(s.wage-s.infl*.9+1.5,70,108));
 s.tension=r(clamp(s.tension+(97-s.wage)*.9+(50-s.ind[0])*.15-1,0,100));
 // El salario real se siente en el poder de compra del barrio; un paro frena producción y seguridad.
 move(s,[0,Math.round((s.wage-before.wage)*.7),0,0,s.striking?-1:0,0,0,s.striking?-1:0]);
 const delta=s.ind.map((v,n)=>v-before.ind[n]),good=delta.reduce((a,d)=>a+Math.max(0,d),0),bad=delta.reduce((a,d)=>a+Math.min(0,d),0);
 s.mood=Math.round(clamp(s.mood+(50-s.mood)*.28+good*.8+bad*.5-Math.min(6,Math.max(0,s.infl-2.5)*1.2)+(s.infl<2?2:0)-(s.wage<95?2:0)-(s.gap>.4?2:0),0,100));
  // El resto del país: clima, soja, política, pobreza y finanzas.
 if(before.month===1)s.rain=[-1,0,0,1][Math.floor(random(s)*4)];
 s.soy=r(clamp(s.soy+(random(s)-.5)*16,70,135));
 s.opposition=r(less(s.opposition,(50-s.mood)*.12+Math.max(0,s.infl-2.5)*1.5+(s.striking?5:0)+(random(s)-.5)*8));
 s.congress=r(less(s.congress,-(s.opposition-50)*.12+(s.mood-45)*.05));
 s.poverty=r(clamp(s.poverty*.7+.3*(30+(100-s.wage)*.7+Math.max(0,s.infl-2)*2+(50-s.ind[0])*.3),15,70));
 s.risk=Math.round(clamp(s.risk*.7+.3*(450+Math.max(0,26-s.reserves)*45+Math.max(0,s.debt-300)*12+Math.max(0,50-s.mood)*7+s.opposition*3),200,3000));
 s.interest=r(clamp(s.interest,1,8));
 if(s.poverty>=42)move(s,only(7,-1));
 s.reserves=r(Math.max(1,s.reserves));s.cash=r(s.cash);s.debt=r(s.debt);s.official=Math.round(s.official);s.blue=Math.round(s.official*(1+s.gap));s.wage=r(s.wage);
 s.month=before.month+1;
 s.used=[...before.used,chapter];s.last=G.topics[chapter][0];
 // Cada mes guarda lo que los diarios necesitan para contar la historia.
 s.log=[...before.log,{month:before.month,notes,flow:d.flow,c:chapter,j:chosen??0,signed:chosen!==undefined,delta,state:s.ind,rain:s.rain,strike:!!s.striking,unrest:s.mood<18,mood:s.mood,turn:s.mood-before.mood,money:{rate:Math.round((Math.pow(1+s.infl/100,12)-1)*100),debt:s.debt,forced:emission,deval:s.deval},facts:{gap:s.gap,reserves:s.reserves,poverty:s.poverty,infl:s.infl}}];
 s.history=[...before.history,{official:before.official,blue:before.blue}];
 return s;
}
// El tiempo corre solo mientras no haya nada que decidir.
function advance(s){while(s.month<12&&!pending(s).length)s=step(s);return s}
function summary(s){
 const annual=Math.round((s.prices-1)*100);
 return {annual,official:s.official,blue:s.blue,gap:Math.round(s.gap*100),reserves:s.reserves,mood:s.mood,wage:Math.round(s.wage),cash:s.cash,debt:s.debt,strikes:s.strikes};
}
const api={use,creditOpen,capitalOf,order,deskMonths,titleOf,chapterOf,months,CAPITAL,start,dollars,problems,pending,optionsOf,step,advance,summary};
if(typeof module!=='undefined')module.exports=api;else root.Mandato=api;
})(this);
