// Pantalla del modo Mandato: la misma del juego (ciudad, indicadores, historieta, diarios), con turnos de un mes.
const M=Mandato;
// Escenario de arranque: llega en la dirección (?e=2015) desde el prólogo del juego. Sin él, «Hoy».
const scenarioParam=new URLSearchParams(location.search).get('e');
applyScenario(scenarioOf(scenarioParam)?scenarioParam:'hoy');
// Qué cambia en el modo experto: reservas y deuda a la misma escala del juego y la inflación real del año, convertida a mensual (entre 0,3 y 6 %).
function scenarioInit(){
 const e=scenarioOf(scenarioId);
 if(!e||!e[3])return {};
 const monthly=(Math.pow(1+scenarioData[e[3]].IPC/100,1/12)-1)*100;
 return {reserves:Math.round(24*initialBudget.fx/30*10)/10,debt:initialBudget.debt,infl:Math.round(Math.max(.3,Math.min(6,monthly))*10)/10}
}
M.use({labels,base,chapters,topics,upcoming,macro,flows,supply});
// Variables que las piezas del juego esperan encontrar.
let path='',plan='',blind=true;
const app=document.querySelector('main');
const sign=n=>n>0?'+'+n:n;
const btn=(title,action)=>'<button class="primary" onclick="'+action+'">'+title+' <span>→</span></button>';
const num=(n,d=0)=>n.toLocaleString('es-AR',{minimumFractionDigits:d,maximumFractionDigits:d});
const low=m=>M.months[m].toLowerCase();
let s,view,firmas={},lift=[],openKey='',picked=-1;
const icons={tormenta:'people',huelga:'people',dolar:'money',barrio:'decide',cuentas:'money',riesgo:'country',sequia:'country',soja:'prize',invierno:'money',vacaciones:'share',pobreza:'people',paritaria:'people',oposicion:'press',congreso:'list',precios:'country',brecha:'money',inseguridad:'people',credito:'money'};
// En qué se fueron las firmas del mes: cada respuesta firmada con su costo (alguna usa dos) y las medidas que se quitan.
const spent=()=>[...Object.entries(firmas).map(([k,n])=>[M.titleOf(s,k),M.optionsOf(s,k).find(o=>o.n===n).cost]),...lift.map(k=>[k==='cepo'?'Quitar el cepo':'Quitar el impuesto',1])];
const free=()=>M.capitalOf(s)-spent().reduce((a,x)=>a+x[1],0);
const firmasDe=n=>n===1?'1 firma':n+' firmas';
const spentLine=()=>spent().map(([t,c])=>`«${t}» usa ${firmasDe(c)}`).join(' · ');
// Etiqueta de una propuesta: cuántas firmas usa y, si no alcanzan las que quedan, lo dice antes de entrar.
function priceTag(k,o){
 const mine=firmas[k],have=free()+(mine===undefined?0:M.optionsOf(s,k).find(x=>x.n===mine).cost);
 if(mine===o.n)return '';
 if(o.cost<=have&&shortfall(k,o))return `<span class="price short">${o.cost>1?'Usa '+firmasDe(o.cost)+' · ':''}Sin caja: ${M.creditOpen(s)?'suma deuda':'va con emisión'}</span>`;
 if(o.cost>have)return `<span class="price short">Usa ${firmasDe(o.cost)} · ${have?'te queda '+have:'no te quedan'}</span>`;
 return o.cost>1?`<span class="price">Usa ${firmasDe(o.cost)}</span>`:''
}
const fewer=()=>M.capitalOf(s)<M.CAPITAL?`Con poco apoyo en el Congreso tenés ${M.capitalOf(s)} firmas en vez de ${M.CAPITAL}. `:'';
const dots=()=>'●'.repeat(M.capitalOf(s)-free())+'○'.repeat(Math.max(0,free()));
const sim=()=>({log:s.log,agenda:s.log.map(x=>x.c),path:s.log.map(x=>x.signed?x.j:'-').join('')});
function mode(){return `<div class="mode" role="group" aria-label="Modo"><button aria-pressed="${blind}" onclick="setBlind(true)">A ciegas</button><button aria-pressed="${!blind}" onclick="setBlind(false)">Con asesores</button></div>`}
function setBlind(v){blind=v;const open=document.querySelector('#decide').open&&openKey;draw();if(open)openDecision(openKey)}

// El barrio, con las caras de cómo cambió cada lugar.
function town(state,delta){
 const mark=n=>n>0?'↑':n<0?'↓':'=',tone=n=>n>0?'up':n<0?'down':'same';
 const month=s.log.at(-1);
 document.querySelector('#town').innerHTML=`<div class="row"><b>San Jacinto · ${M.months[view==='effect'?month.month:Math.min(s.month,11)]}</b><span>${s.rain<0?'🌵 Sequía':s.rain>0?'🌾 Buena cosecha':'🌤 Clima normal'}</span></div>
 <div class="stage"><div class="scene"><canvas width="1920" height="1050" aria-label="Barrio de San Jacinto"></canvas><div class="car"></div>${pins.map(([x,y],j)=>`<button class="pin ${tone(delta[j])}" style="left:${x/9.6}%;top:${y/5.25}%" onclick="voice(${j})" aria-label="${places[j]} ${sign(delta[j])}"><svg viewBox="0 0 30 30"><circle cx="10" cy="12" r="2"/><circle cx="20" cy="12" r="2"/><path d="M9 19 Q15 ${delta[j]>0?27:delta[j]<0?12:19} 21 19" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>${mark(delta[j])}${delta[j]?Math.abs(delta[j]):0}</button>`).join('')}</div></div>
 <details id="resident"><summary></summary><div class="voice"></div></details>`;
 drawTown(document.querySelector('#town canvas'),state,s.month);
}
function voice(k){
 const delta=s.log.at(-1)?.delta||base.map(()=>0),box=document.querySelector('#resident');
 box.querySelector('summary').textContent=places[k]+' · '+neighbors[k];
 box.querySelector('.voice').innerHTML=`<b>${neighbors[k]}</b> · ${labels[k]} ${s.ind[k]}/100<br>«${stories[k][1+Math.sign(delta[k])]}»`;
 box.open=true
}
function showCountry(){
 document.querySelector('#countrybody').innerHTML=board(s.ind,s.log.at(-1)?.delta||[],s.mood);
 document.querySelectorAll('#countrybody .tile').forEach(b=>b.removeAttribute('onclick'));country.showModal()
}
function top3(){
 const h=hud({cash:s.cash,debt:s.debt,fx:s.reserves,rate:s.infl},s.ind,s.mood);
 return `<div class="hud" id="hud">${h.replace('<span>Inflación</span>','<span>Inflación del mes</span>')}</div>`
}

// Lo que dicen Tadeo y Olivia del país, por situación. Varias por situación y una por mes del año, para que no se repitan.
// Tadeo mira todo desde el mostrador; Olivia hace la pregunta incómoda.
const countryTalk={
 tormenta:[['¡Se juntó todo y yo con la persiana a medias!','Si todo es urgente, ¿quién eligió qué dejamos caer?'],['Hoy no sé si abrir, cerrar o esconderme atrás del mostrador.','Cuando se junta todo, ¿se arregla todo junto o se elige a quién fallarle?'],['Dólar, paro y gritos: lo único que falta es que se corte la luz.','¿Esto llegó de golpe o lo veníamos dejando para después?']],
 huelga:[['Con paro no entra ni el repartidor.','Si nadie escucha hasta que se apaga todo, ¿para qué está la mesa?'],['Día de paro, día sin caja. Y el alquiler no para.','¿El paro es el problema o es el aviso?'],['Bajé la persiana por las dudas y perdí las ventas por seguro.','Si parar es la única forma de que escuchen, ¿quién no estaba escuchando?'],['Sin colectivos no vino ni la clienta de siempre.','¿Cuánto cuesta un día sin país, y quién lo paga?']],
 dolar:[['Todos preguntan por el dólar. ¡Remarco antes de abrir!','Los que cobran en pesos, ¿qué remarcan?'],['El proveedor me pasó la lista en dólares. Yo cobro en pesos.','Si todos miran el dólar, ¿quién mira el sueldo?'],['Vendo hoy y no sé si mañana repongo.','¿Por qué ahorramos en una plata que no fabricamos?'],['Sube el dólar y sube la yerba. ¡Y la yerba es de acá!','¿El dólar sube o es el peso el que baja?'],['Me preguntan el precio y contesto: «¿a qué hora?».','Si nadie confía en el peso, ¿se arregla con más dólares o con más confianza?'],['Hoy el cliente pregunta el dólar antes que el precio.','¿Y los que no pueden comprar dólares, con qué se cubren?']],
 gap:[['Ya no sé a cuánto reponer.','Dos precios para el mismo billete. ¿Cuál es el de mentira?'],['Compro al blue y vendo al oficial. No hay negocio que aguante.','Si hay un dólar para cada uno, ¿a mí cuál me toca?'],['El que consigue dólar barato gana más que yo trabajando.','¿La brecha es un precio o es un privilegio?'],['Dos cotizaciones, dos listas de precios y un solo dolor de cabeza.','¿Cuál de los dos dólares dice la verdad?']],
 poverty:[['Hoy fiaron más de los que pagaron.','¿Y cuando ya no alcance ni para fiar?'],['Me piden medio paquete. Yo vendo paquetes enteros.','¿En qué momento alcanzar pasó a ser un lujo?'],['La libreta de fiado ya tiene más hojas que la de ventas.','Si el que trabaja también es pobre, ¿qué estamos midiendo?'],['Hoy saqué el pan de ayer a mitad de precio y voló.','¿La pobreza baja sola cuando el país crece o alguien tiene que acordarse?']],
 sequia:[['Sin lluvia, ni el almacén del pueblo vende.','¿Habíamos guardado algo de cuando llovía?'],['Si el campo no cosecha, el pueblo no compra.','Dependemos de la lluvia. ¿El plan era mirar el cielo?'],['Este año el camión de la cosecha pasó vacío por la puerta.','¿Por qué nos acordamos del campo solo cuando no llueve?']],
 soja:[['¡Plata del campo! Encargo el doble.','¿Y qué pasa el año que el precio baje?'],['Con cosecha buena, hasta los morosos pagan.','Si la plata llegó por el precio, ¿de quién es el mérito?'],['¡Entran dólares! Voy pidiendo mercadería.','¿Guardamos algo o gastamos como si el precio fuera para siempre?']],
 opposition:[['Grito en la tele, menos gente en la calle comprando.','Todos hablan. ¿Alguien está escuchando?'],['Con tanta pelea en el Congreso, acá nadie se anima a invertir.','Si todos se pelean por el país, ¿quién se está ocupando de él?'],['En la tele discuten y el cliente se queda mirando en vez de comprar.','¿Discuten para arreglarlo o para ver quién tiene la culpa?'],['Cada grito de allá es una venta menos de acá.','Cuando Gobierno y oposición se pelean, ¿a quién le conviene?']],
 inflation:[['Cambio los precios más seguido que el aceite de la freidora.','Si todo sube todos los meses, ¿cuánto vale lo que gano?'],['Ya no pongo carteles: escribo con tiza.','¿Quién gana cuando los precios corren más rápido que los sueldos?'],['Lo que vendo hoy lo repongo más caro mañana.','Si la plata se derrite, ¿por qué nos pagan una sola vez por mes?'],['El cliente se queja del precio. Yo también.','Si nadie quiere la inflación, ¿quién la está haciendo?']],
 calm:[['Mientras entre gente, todo marcha.','Cuando todo está tranquilo, ¿qué estamos dejando para después?'],['Mes tranquilo: hasta me alcanzó para pintar el frente.','¿Tranquilo para todos o solo para los que miramos desde acá?'],['Hoy vendí lo de siempre. Y eso ya es buena noticia.','¿Normal es que ande bien o que no nos demos cuenta de lo que anda mal?'],['Sin sobresaltos se puede planear. ¡Encargo para dos meses!','Cuando no hay crisis, ¿se aprovecha para arreglar o para descansar?'],['Hoy nadie preguntó por el dólar. Raro.','¿La calma es un resultado o una pausa?'],['Cliente contento compra dos.','Si ahora estamos bien, ¿quién se acuerda de cuando estemos mal?']],
 up:[['Este mes la gente entró con otra cara. Y con la billetera.','¿Estamos mejor o nos acostumbramos?'],['Hoy me pagaron sin pedir rebaja. ¡Milagro!','Si el humor sube, ¿sube para todos al mismo tiempo?'],['Volvió un cliente que no venía hace meses.','¿Qué hicimos bien, así lo repetimos a propósito?'],['Cerré la caja sonriendo. Hacía rato.','¿Cuánto dura una buena noticia?']],
 down:[['Hoy entraron a preguntar precios y se fueron sin comprar.','¿La gente está enojada con el Gobierno o cansada de esperar?'],['Mes flojo: vendí menos y escuché más quejas.','Si el malhumor avisa, ¿quién lo está leyendo?'],['El cliente cuenta las monedas dos veces antes de pagar.','¿Cuántos meses malos aguanta un año?'],['Hasta el que siempre saluda hoy pasó de largo.','¿El ánimo se arregla con medidas o con resultados?']],
 season:[['Medio barrio está de vacaciones. La otra mitad viene a pedir fiado.','¿Los que no se van de vacaciones también descansan?'],['Febrero es corto, pero el alquiler viene entero.','¿Por qué los meses cortos no traen cuentas cortas?'],['Empiezan las clases: ¡útiles, guardapolvos, mochilas! Marzo es mi Navidad.','¿Cuánto cuesta empezar la escuela si la escuela es gratis?'],['Pasó el verano y la caja se enfrió antes que el clima.','¿El otoño es una estación o un estado de la economía?'],['Con los primeros fríos vendo más garrafas que galletitas.','¿Por qué el frío le sale más caro al que menos tiene?'],['¡Llega el aguinaldo! Ya puse las ofertas en la vidriera.','¿El aguinaldo es un premio o una parte del sueldo que venían debiendo?'],['Vacaciones de invierno: los chicos en casa y los padres en el kiosco.','¿Por qué las vacaciones de los chicos las pagan los grandes?'],['Día del Niño: una vez al año la juguetería le gana al almacén.','¿Y a los chicos que no reciben regalo, quién les explica el festejo?'],['Primavera: la gente sale, mira vidrieras… y a veces hasta compra.','Si florece todo, ¿por qué los precios no se marchitan nunca?'],['Día de la Madre: flores, bombones y la máquina de la tarjeta que no anda.','¿A las madres se les agradece un domingo o todo el año?'],['Ya estoy encargando el pan dulce. En diciembre no se consigue ni a precio de oro.','¿Por qué nos preparamos para las fiestas y nunca para marzo?'],['Fiestas y medio aguinaldo: ¡el mejor mes del mostrador!','Si en diciembre brindamos todos, ¿por qué algunos brindan con menos?']]
};
// said: cuántas veces habló cada situación. spoken: lo ya elegido para cada pantalla, para que no cambie al volver a dibujar.
let said={},spoken={};
function countryLines(){
 const stamp=view+s.month;
 if(spoken[stamp])return spoken[stamp];
 const m=s.log.at(-1),open=view==='decide'?M.pending(s):[];
 // Lo urgente habla siempre. El resto se turna mes a mes entre lo que esté pasando y la época del año.
 const urgent=open.includes('tormenta')?'tormenta':open.includes('huelga')||m?.strike?'huelga':'';
 const also=[open.includes('dolar')&&'dolar',s.gap>.2&&'gap',s.poverty>=39&&'poverty',open.includes('sequia')&&'sequia',open.includes('soja')&&'soja',s.opposition>=60&&'opposition',s.infl>=4&&'inflation',view==='effect'&&m.turn>=3&&'up',view==='effect'&&m.turn<=-3&&'down',view==='decide'&&s.month<12&&'season'].filter(Boolean);
 if(also.length<2)also.push('calm');
 // Entre las que tocan, habla la que menos habló.
 const key=urgent||also.slice().sort((a,b)=>(said[a]||0)-(said[b]||0))[0],n=said[key]||0;
 said[key]=n+1;
 return spoken[stamp]=key==='season'?countryTalk.season[s.month]:countryTalk[key][n%countryTalk[key].length]
}
// Tadeo y Olivia: la medida del barrio trae sus frases del juego; el resto del mes, las propias.
function comicOf(){
 const m=s.log.at(-1),talk=[];
 if(view==='effect'&&m.signed&&cheers[m.c]&&remarks[m.c])talk.push(['La calle',cheers[m.c][m.j],remarks[m.c][m.j]]);
 const [a,b]=countryLines();
 talk.push(['El país',a,b]);
 talks=talk;
 return `<div class="comicbox">${talk.length>1?`<div class="talktabs">${talk.map((t,k)=>`<button aria-pressed="${!k}" onclick="showTalk(${k})">${t[0]}</button>`).join('')}</div>`:''}<div class="comic" aria-live="polite">${talkHtml(0)}</div></div>`
}

// Los diarios del mes: los mismos dos del juego. Mes por medio, si no hubo paro, protesta ni devaluación, la tapa es del dólar, las reservas, la pobreza o el ánimo.
const monthPress={
 gap:['Blue por las nubes: la brecha ya es un abismo','Dos dólares y ninguna certeza: la brecha no para de crecer','El blue se dispara y el oficial mira para otro lado','Cuevas llenas, bancos vacíos: manda el paralelo'],
 reserves:['Reservas en caída: el Banco Central cuenta monedas','Se van los dólares: las arcas, casi vacías','Alarma en el Central: los dólares que quedan no alcanzan','El Central raspa el fondo de la olla'],
 poverty:['Más pobres que ayer: los comedores no dan abasto','La pobreza crece: cada vez más familias no llegan','Ollas populares en cada barrio: el hambre no espera','Pobreza en alza: trabajar ya no alcanza para comer'],
 prices:['El índice del mes asusta hasta al que lo calcula','Otro mes de remarcaciones: el sueldo llegó derrotado','Inflación del mes: los precios no duermen ni la siesta'],
 inflow:['Entran dólares: el Banco Central vuelve a sonreír','Reservas en alza: el país junta para los días difíciles','Lluvia de divisas: el Central compra y guarda','Buen mes para el Central: entraron más dólares de los que salieron'],
 steady:['Inflación a raya: el mes cerró con precios mansos','El índice del mes trajo una buena noticia','Precios bajo control: la etiquetadora descansa'],
 cheer:['La gente vuelve a sonreír: mejora el humor social','Optimismo en la calle: «Este mes se sintió distinto»','Mejora el ánimo: los vecinos vuelven a hacer planes']
};
function headlines(i){
 const m=s.log[i],pages=frontPages(sim(),i),f=m.facts,turn=i>>1;
 if(!m.signed)pages.forEach(p=>p.sub='El Gobierno no firmó nada sobre «'+chapters[m.c][0]+'».');
 if(i%2&&f){
  const bad=[f.gap>=.3&&'gap',f.reserves<14&&'reserves',f.poverty>=40&&'poverty',f.infl>=5&&'prices'].filter(Boolean),good=[m.flow>=1&&'inflow',f.infl<2.2&&'steady',m.turn>=3&&'cheer'].filter(Boolean);
  const from=list=>{const pool=monthPress[list[turn%list.length]];return pool[turn%pool.length]};
  if(bad.length&&!['unrest','strike','forced','deval'].includes(pages[0].key))pages[0].headline=from(bad);
  if(good.length)pages[1].headline=from(good)
 }
 return pages
}
function kioskOf(){
 if(!s.log.length)return '<div class="muted">Los diarios salen al cerrar el primer mes.</div>';
 const i=s.log.length-1,m=s.log[i];
 return `<div class="kiosk"><div class="papers">${headlines(i).map((p,k)=>`<button class="paper" onclick="openPress(${i})"><small>${papers[k][0]}</small><b>${p.headline}</b></button>`).join('')}</div>${moodText(m)}</div>`
}
const moodText=m=>`<div class="muted">Humor social <b>${m.mood}</b>/100 <span class="${m.turn<0?'neg':'pos'}">${sign(m.turn)||'sin cambio'}</span>${m.strike?' · <b class="neg">Hubo paro.</b>':''}${m.unrest?' · <b class="neg">Protestas en la calle.</b>':''}</div>`;
function openPress(i){
 const m=s.log[i];
 document.querySelector('#presspages').innerHTML=`<div class="fronts">${headlines(i).map((p,k)=>`<article class="front"><header><small>${papers[k][1]}</small><strong>${papers[k][0]}</strong><small>San Jacinto · ${M.months[m.month]}</small></header><em>${p.kicker}</em><h4>${p.headline}</h4><p>${p.sub}</p></article>`).join('')}</div><div class="call"><b>Lo que pasó en ${low(m.month)}</b><br>${m.notes.join(' · ')}</div>`;
 press.showModal()
}
function moodTab(){
 const rows=s.log.map((m,i)=>`<div class="barrow"><button onclick="openPress(${i})">${M.months[m.month].slice(0,3)} 🗞</button><span class="track"><i style="width:${m.mood}%"></i></span><b>${m.mood}</b></div>`).join('');
 return `${moodLine(s.mood)}<div class="moodmonths">${rows||'<div class="muted">Todavía no pasó ningún mes.</div>'}</div><div class="muted">Pobreza ${num(s.poverty)} % · Presión opositora ${num(s.opposition)} · Apoyo en el Congreso ${num(s.congress)}</div>`
}
const yearTab=()=>s.log.length?`<ol class="yearlog">${s.log.map(m=>`<li><b>${M.months[m.month]}</b> ${m.notes.join(' · ')}</li>`).join('')}</ol>`:'<div class="muted">El año recién empieza.</div>';

// El panel lateral: dólar, finanzas, gremios, política y campo.
function drawer(){
 const prev=s.history.at(-1);
 const row=(t,v,bad,w)=>`<div class="stat ${bad?'alert':''}"><span>${t}</span><b>${v}</b>${w===undefined?'':`<i><i style="width:${Math.max(0,Math.min(100,w))}%"></i></i>`}</div>`;
 document.querySelector('#handle').innerHTML=`<span>Dólar $${num(s.official)} · Blue $${num(s.blue)}</span>`;
 document.querySelector('#quotebtn').textContent='Blue $'+num(s.blue)+' · país ▸';
 document.querySelector('#drawerbody').innerHTML=`<button class="closedrawer" onclick="toggleDrawer(false)">✕ Cerrar</button><h4>El dólar</h4><div class="quotes"><div><small>Oficial</small><b>$${num(s.official)}</b><em>${prev?'antes $'+num(prev.official):'13/12/2026'}</em></div><div><small>Blue</small><b>$${num(s.blue)}</b><em>${prev?'antes $'+num(prev.blue):'13/12/2026'}</em></div></div>
 ${row('Brecha',num(s.gap*100)+' %',s.gap>.2)}${row('Reservas (miles de M)',num(s.reserves,1),s.reserves<18,s.reserves*2)}
 <h4>Las finanzas</h4>${row('Inflación del mes',num(s.infl,1)+' %',s.infl>=3.5)}${row('Tasa mensual',num(s.interest,1)+' %',s.interest>=4)}${row('Riesgo país',num(s.risk),s.risk>=1100,s.risk/20)}
 <h4>La gente</h4>${row('Salario real',num(s.wage),s.wage<95,s.wage-20)}${row('Pobreza',num(s.poverty)+' %',s.poverty>=39,s.poverty)}${row('Tensión sindical',num(s.tension),s.tension>=65,s.tension)}
 <h4>La política</h4>${row('Presión opositora',num(s.opposition),s.opposition>=55,s.opposition)}${row('Apoyo en el Congreso',num(s.congress),s.congress<36,s.congress)}${row('Firmas por mes',M.capitalOf(s),M.capitalOf(s)<2)}
 <h4>El campo</h4>${row('Clima',s.rain<0?'Sequía':s.rain>0?'Bueno':'Normal',s.rain<0)}${row('Precio de la soja',num(s.soy),s.soy<90,s.soy-30)}
 ${s.cepo||s.tax?`<h4>Medidas vigentes</h4>${[['cepo','Cepo al dólar',s.cepo],['tax','Impuesto a compras afuera',s.tax]].filter(x=>x[2]).map(([k,t])=>`<button class="measure" aria-pressed="${lift.includes(k)}" ${!lift.includes(k)&&free()<1?'disabled':''} onclick="toggle('${k}')">${lift.includes(k)?'✓ Se quita al cerrar el mes':'Quitar'} · ${t} ●</button>`).join('')}`:''}
 <div class="muted">Las cotizaciones de partida son reales. Todo lo demás es simulado.</div>`
}
function toggleDrawer(on){const d=document.querySelector('#drawer');d.classList.toggle('open',on??!d.classList.contains('open'))}
function toggle(k){lift=lift.includes(k)?lift.filter(x=>x!==k):[...lift,k];draw();toggleDrawer(true)}

// Las tarjetas del mes y la ventana de cada decisión, como en el juego.
function cards(){
 return `<div class="cards">${M.pending(s).map(k=>{const p=M.problems[k],chosen=firmas[k],o=chosen===undefined?null:M.optionsOf(s,k).find(x=>x.n===chosen);return `<button class="card${o?' done':''}" onclick="openDecision('${k}')"><span class="who">${tabIcon(icons[k])}<b>${p.kind}</b></span><span class="deal"><strong>${M.titleOf(s,k)}</strong>${o?`<em>✓ ${o.label} <i class="price">${firmasDe(o.cost)}</i></em>`:''}</span><span class="go">›</span></button>`}).join('')}</div>`
}
function advisorOf(k,n){
 if(k==='barrio')return {i:adviserOf(M.chapterOf(s),n,false),c:M.chapterOf(s),desk:false};
 if(k==='cuentas'){const c=M.deskMonths[s.month];return {i:adviserOf(c,n,true),c,desk:true}}
 return null
}
function face_(k,n){
 const a=advisorOf(k,n);
 if(!a)return `<span class="optletter"><i>${'ABC'[n]}</i><b>Opción ${'ABC'[n]}</b></span>`;
 if(blind)return sealed(n);
 return `<span class="who">${advisers[a.i][2]}<b>${advisers[a.i][0]}</b></span>`
}
// list: mostrar las propuestas aunque ya haya una firmada.
function openDecision(k,list){
 const box=document.querySelector('#decide'),p=M.problems[k],options=M.optionsOf(s,k);
 openKey=k;picked=-1;
 box.innerHTML=`<div class="decidehead"><div><small>${M.months[s.month]} · ${p.kind}</small><h3 id="decidetitle" tabindex="-1" autofocus>${M.titleOf(s,k)}</h3><p>${p.text(s)}</p></div><button class="shut" onclick="decide.close()">✕ Mirar la ciudad</button></div>
 <p class="hint">Tocá una propuesta para ver qué pasaría.</p>
 <div class="tabs">${options.map(o=>`<button aria-pressed="false" onclick="peek(${o.n})">${face_(k,o.n)}${priceTag(k,o)}</button>`).join('')}</div>
 <div class="columns n${options.length}">${options.map(o=>{const a=advisorOf(k,o.n);return `<article class="column${!a||blind?' s'+o.n:''}${a&&!blind?' based':''}"><button class="option" aria-pressed="false" onclick="selectOption(${o.n})">${face_(k,o.n)}<span class="deal">${o.label}</span>${priceTag(k,o)}${a?blind?'':`<span class="quote">«${(a.desk?deskCounsel:counsel)[a.i][a.c]}»</span>`:`<span class="what">${o.hint}</span>`}${firmas[k]===o.n?'<span class="signedmark">✓ Firmada</span>':''}<span class="try">Ver qué pasaría →</span></button>${a&&!blind?basis({c:a.c,desk:a.desk},o.n):''}</article>`}).join('')}</div>
 <button class="back" onclick="openDecision('${k}',true)">← Ver las propuestas</button><div id="preview" aria-live="polite"></div>${advisorOf(k,0)?mode():''}${advisorOf(k,0)&&!blind?'<p class="muted">Caricaturas y consejos inventados por el juego. Las fuentes muestran qué hizo, propuso o sostiene cada línea; no predicen qué haría la persona.</p>':''}<div id="confirm" hidden></div>`;
 box.classList.remove('seeing');
 if(!box.open)box.showModal();
 box.scrollTop=0;
 if(!list&&firmas[k]!==undefined)selectOption(firmas[k])
}
function peek(n){
 const box=document.querySelector('#decide');
 if(box.classList.contains('seeing'))return selectOption(n);
 box.querySelectorAll('.column').forEach((c,j)=>c.classList.toggle('peeked',M.optionsOf(s,openKey)[j].n===n))
}
// Cuánta caja falta si se firma esta opción junto con lo ya firmado en el mes. 0 si alcanza o si la opción no cuesta caja.
function shortfall(k,o){
 const copy=JSON.parse(JSON.stringify({...s,log:[],history:[]}));
 for(const [key,n] of Object.entries(firmas))if(key!==k)M.optionsOf(s,key).find(x=>x.n===n).run(copy);
 const had=copy.cash;o.run(copy);
 return copy.cash<had&&copy.cash<0?Math.min(had-copy.cash,-copy.cash):0
}
function cashNote(k,o){
 const need=shortfall(k,o);
 if(!need)return '';
 return `<p class="cashnote">${M.creditOpen(s)?`<b>No hay caja para pagar esto.</b> Si la firmás, se cubre con deuda nueva: ▲ ${num(need,1)}. Sube el riesgo país y la deuda paga intereses todos los meses.`:`<b>No hay caja ni crédito.</b> Con el riesgo país en ${Math.round(s.risk)} nadie presta: si la firmás, los ${num(need,1)} que faltan se cubren con emisión y suben los precios.`}</p>`
}
// Qué mueve una opción: se la aplica a una copia del país, sin el resto del mes.
function effects(k,o){
 const copy=JSON.parse(JSON.stringify({...s,log:[],history:[]}));o.run(copy);
 const ind=copy.ind.map((v,n)=>v-s.ind[n]);
 const names=[['cash','Caja',1],['reserves','Reservas',1],['infl','Inflación',1],['tension','Tensión sindical',0],['mood','Humor',0],['opposition','Oposición',0],['congress','Congreso',0],['poverty','Pobreza',0],['debt','Deuda',1],['risk','Riesgo país',0],['wage','Salario',0],['interest','Tasa',1]];
 const rest=names.map(([key,title,d])=>[title,copy[key]-s[key],d]).filter(x=>Math.abs(x[1])>.05);
 const jump=Math.round((copy.official/s.official-1)*100);
 return `${ind.some(v=>v)?moves('En el barrio',ind,''):''}<div class="chips">${rest.map(([t,v,d])=>`<span>${t} ${v>0?'▲':'▼'} ${num(Math.abs(v),d)}</span>`).join('')}${jump?`<span>Dólar oficial ▲ ${jump} %</span>`:''}${copy.cepo&&!s.cepo?'<span>Entra el cepo</span>':''}${copy.tax&&!s.tax?'<span>Impuesto a compras afuera</span>':''}</div>${k==='barrio'?moves('En seis meses',chapters[M.chapterOf(s)][2][o.n][2],'Sin efectos posteriores.'):''}<p class="muted">Efecto directo. El mes también depende de lo que hagas con el resto y de cómo venga el país.</p>`
}
function selectOption(n){
 const box=document.querySelector('#decide'),k=openKey,options=M.optionsOf(s,k),o=options.find(x=>x.n===n);
 picked=n;box.classList.add('seeing');
 box.querySelectorAll('.column').forEach((c,j)=>{c.classList.toggle('active',options[j].n===n);c.querySelector('.option').setAttribute('aria-pressed',options[j].n===n)});
 box.querySelectorAll('.tabs button').forEach((b,j)=>b.setAttribute('aria-pressed',options[j].n===n));
 box.querySelector('#preview').innerHTML=`<h3>Si elegís: ${o.label}</h3><p>${o.hint}</p>${cashNote(k,o)}${effects(k,o)}`;
 const mine=firmas[k],refund=mine===undefined?0:options.find(x=>x.n===mine).cost,enough=o.cost<=free()+refund,bar=box.querySelector('#confirm');
 bar.hidden=false;
 // Sin firmas libres el botón queda apagado y el texto dice cómo liberar una.
 const total=M.capitalOf(s),after=free()+refund-o.cost,price=o.cost>1?'Esta usa dos firmas. ':'';
 const why=mine===n?'Ya está firmada.':enough?price+(after===1?'Después te queda 1 firma.':after?'Después te quedan '+after+' firmas.':'Con esta completás las firmas del mes.'):price+(free()+refund?'Te queda 1 sola. ':'Ya usaste las '+total+' del mes. ')+fewer()+(spent().length?spentLine()+'. Para firmar esta, abrí una de esas y tocá «Retirar la firma».':'');
 const action=mine===n?btn('Retirar la firma','unsign()'):`<button class="primary" ${enough?'':'disabled'} onclick="sign_()">Firmar <span>→</span></button>`;
 bar.innerHTML=`<span>${total<M.CAPITAL?'Este mes tenés '+total+' firmas':'Tenés '+total+' firmas por mes'} <b class="dots">${dots()}</b><br><small>${why}</small></span>${action}`;
 box.scrollTop=0
}
function sign_(){firmas[openKey]=picked;decide.close();draw()}
function unsign(){delete firmas[openKey];decide.close();draw()}
function closeMonth(){s=M.step(s,firmas,lift);firmas={};lift=[];view='effect';draw();app.scrollTop=0}
function next(){view=s.month>=12?'result':'decide';draw();app.scrollTop=0}
function reset(){s=M.start(Date.now()%100000+1,scenarioInit());firmas={};lift=[];said={};spoken={};view='decide';toggleDrawer(false);draw()}
const strip=()=>`<div class="monthstrip">${M.months.map((m,i)=>`<span class="${i<s.month?'done':i===s.month?'now':''}" title="${m}">${m.slice(0,3)}</span>`).join('')}</div>`;

function draw(){
 const m=s.log.at(-1),delta=m?.delta||base.map(()=>0);
 document.body.className='shell view-'+(view==='decide'?'decision':view==='effect'?'effect':'result');
 let panel='';
 if(view==='decide')panel=`${strip()}<small>Año 1 · Mes ${s.month+1} de 12</small><h2>${M.months[s.month]}</h2>`+tabbed([
  ['decide','Decidir',comicOf()+cards()],['press','Diarios',kioskOf()],['people','Humor',moodTab()],['list','El año',yearTab()]
 ])+`<div class="next"><div class="capital"><span><b>${free()?(free()===1?'Te queda 1 firma':'Te quedan '+free()+' firmas')+' de '+M.capitalOf(s):'Usaste las '+M.capitalOf(s)+' firmas del mes'} <i class="dots">${dots()}</i></b><small>${fewer()}${spent().length?spentLine()+'. ':''}${free()?'Lo que no firmes sigue su curso.':'Para cambiar, abrí una firmada y retirá la firma.'}</small></span>${btn('Cerrar '+low(s.month),'closeMonth()')}</div></div>`;
 else if(view==='effect')panel=`<div class="intro"><small>${M.months[m.month]} · Acta de gobierno</small><h2>${chapters[m.c][0]}</h2><p class="outline">${m.signed?chapters[m.c][2][m.j][3]:'Este mes no respondiste al problema del barrio.'}</p></div>`+tabbed([
  ['press','Diarios',kioskOf()],['country','El país',board(s.ind,m.delta,s.mood)],['list','Qué pasó',`<ul>${m.notes.map(n=>'<li>'+n+'</li>').join('')}</ul>`]
 ])+`<div class="next">${btn(s.month>=12?'Ver el balance del año':'Seguir en '+low(s.month),'next()')}</div>`;
 else{const x=M.summary(s);panel=`<div class="intro"><small>Balance del año</small><h2>El país que dejás</h2></div>`+tabbed([
  ['prize','Resumen',`${comicOf()}<div class="chips big"><span>Inflación del año ${num(x.annual)} %</span><span>Dólar $${num(x.official)} · blue $${num(x.blue)}</span><span>Reservas ${num(x.reserves,1)}</span><span>Humor ${x.mood}/100</span><span>Pobreza ${num(s.poverty)} %</span><span>Deuda ${num(x.debt)}</span><span>Paros ${x.strikes}</span></div>`],['country','El país',board(s.ind,s.ind.map((v,k)=>v-base[k]),s.mood)],['people','Humor',moodTab()],['list','El año',yearTab()]
 ])+`<div class="next">${btn('Jugar otro año','reset()')}</div>`}
 app.innerHTML=`<div class="game ${view==='decide'?'decision':view}"><aside>${top3()}${view==='effect'?comicOf():''}<div id="town"></div>${tiles(s.ind,delta)}</aside><section class="panel">${panel}</section></div>`;
 document.querySelectorAll('.game aside>.tiles .tile').forEach((b,k)=>b.setAttribute('onclick','voice('+k+')'));
 town(s.ind,delta);drawer()
}
reset();
document.querySelector('#scn').textContent=scenarioId==='hoy'?'Hoy':scenarioOf(scenarioId)[1];
