const key='presidente-v3',app=document.querySelector('main');
// Botón oficial de Cafecito. La imagen se carga desde su sitio, por eso solo aparece en el informe final.
const cafecito=`<a class="cafecito" href="https://cafecito.app/gabgiani" rel="noopener" target="_blank"><span>¿Te gustó el juego?</span><img srcset="https://cdn.cafecito.app/imgs/buttons/button_6.png 1x, https://cdn.cafecito.app/imgs/buttons/button_6_2x.png 2x, https://cdn.cafecito.app/imgs/buttons/button_6_3.75x.png 3.75x" src="https://cdn.cafecito.app/imgs/buttons/button_6.png" alt="Invitame un café en cafecito.app"></a>`;
// path: firmas de la calle. plan: firmas de las cuentas. En la fase macro, path lleva una firma más que plan.
let blind=true,plan='';
let path='',pref=3,phase='cover',pick=-1;
let scn='hoy',expert=false; // scn: escenario de arranque. expert: dificultad «Difícil» (mes a mes) elegida al empezar.
// Antes de la primera firma hay tres pantallas: portada (cover), nueva partida (start) y prólogo (setup).
const idle=p=>['cover','start','setup'].includes(p);
let front='',ready=false; // front: portada a la vista con una partida en curso. ready: ya se dibujó la primera pantalla.
function unavailable(){document.querySelector('#status').textContent='Sin guardado disponible · No cierres esta pestaña'}
try{
 let s=JSON.parse(localStorage.getItem(key));
 const ok=s&&[s.path,s.plan].every(x=>typeof x==='string'&&/^[012]{0,20}$/.test(x))&&[0,1,2,3].includes(s.pref),gap=ok?s.path.length-s.plan.length:-1;
 if(gap===0||gap===1){
 blind=s.blind??true;path=s.path;plan=s.plan;pref=s.pref;if(scenarioOf(s.scn))scn=s.scn;
 phase=gap?'macro':['decision','effect','result'].includes(s.phase)?s.phase:'decision';
 if(phase==='effect'&&!plan)phase='decision';
 if(phase==='result'&&plan.length<20)phase='decision';
 if(phase==='decision'&&plan.length===20)phase='result';
 }
}catch{unavailable()}
applyScenario(scn);
function go(next){
 const was=phase;
 phase=next;pick=-1;front='';
 if(!idle(next))try{localStorage.setItem(key,JSON.stringify({path,pref,phase,blind,plan,scn}))}catch{unavailable()}
 // El historial guarda lugares (portada, prólogo, partida), no turnos: «atrás» nunca deshace una firma.
 if(next==='start'||next==='setup')history.pushState({v:next},'');
 else if(was==='setup')history.replaceState({v:'game'},'');
 render(true)
}
function resume(){front='';history.pushState({v:'game'},'');render(true)}
// Vuelve desde el comparador o el laboratorio a la pantalla anterior.
function leave(){['compare','lab'].includes(history.state?.v)?history.back():render(true)}
// Tras cambiar de pantalla, el título recibe el nivel 1 y el foco, para no recorrer el encabezado en cada año.
function land(focus){
 const h=app.querySelector('h1,h2');
 if(!h)return;
 if(h.tagName==='H2')h.setAttribute('aria-level',1);
 if(focus){h.tabIndex=-1;h.focus({preventScroll:true})}
}
function resetGame(){
 try{localStorage.removeItem(key)}catch{unavailable();return}
 blind=true;shownTurn='';erase.close();path='';plan='';pref=3;scn='hoy';applyScenario(scn);expert=false;phase='cover';front='';history.replaceState({v:'cover'},'');render(true)
}
// Capítulos de la partida, año por año, incluido el que está en pantalla. La agenda se arma con los indicadores de cada año.
function book(){return simulate(path.slice(0,plan.length),plan).agenda}
// Por qué llegó este capítulo y no otro.
function whyLine(w){
 if(!w)return '';
 const l=labels[w.n],rest=w.rest>=0?labels[w.rest]+' está más abajo, pero fue el tema del año pasado y descansa un año.':w.top?'':'Es lo más urgente que queda en la agenda.';
 return '<div class="why"><b>Por qué llega ahora</b> · '+(w.kind>0?`${l} está en ${w.v}/100${w.top?', hoy tu indicador más bajo':''}. ${rest}`:`${l} está en ${w.v}/100${w.top?', hoy tu indicador más alto':''}. Cuando un indicador sube, llegan las oportunidades.`)+'</div>'
}
function btn(title,action){return '<button class="primary" onclick="'+action+'">'+title+' <span>→</span></button>'}
function sign(n){return n>0?'+'+n:n}
function metrics(state,d=[]){return '<div class="metrics">'+labels.map((l,k)=>`<div class="metric">${l}<strong>${state[k]} <sup class="${d[k]<0?'neg':'pos'}">${d[k]?sign(d[k]):''}</sup></strong><div class="track"><i style="width:${state[k]}%"></i></div></div>`).join('')+'</div>'}
// Cuenta avances anónimos. No envía las opciones elegidas.
function track(name){if(name)window.goatcounter?.count?.({path:name,title:name,event:true})}
// Dos firmas por año: primero la calle, después las cuentas. El año se cierra con la segunda.
function commit(){
 if(pick<0)return;
 if(phase==='decision'){path+=pick;go('macro')}
 else if(phase==='macro'){plan+=pick;track({1:'primera-firma',10:'llego-al-10',20:'termino'}[plan.length]);go('effect')}
}
function audit(i,step){
 const c=chapters[step.c][2][step.j];
 return `<details><summary>Desglose del año ${i+1}</summary><div class="scroll"><table><tr><th>Índice</th><th>Calle</th><th>Cuentas</th><th>Previo</th><th>Contexto</th><th>Neto</th></tr>${labels.map((l,k)=>'<tr><td>'+l+'</td>'+[c[1],step.desk,step.delay,step.feedback,step.delta].map(a=>'<td>'+sign(a[k])+'</td>').join('')+'</tr>').join('')}</table></div><div class="muted">Calle y cuentas son tus dos firmas del año. En margen fiscal, cuentas incluye el problema macro del año. Previo son los efectos de la medida de hace dos años. El contexto incluye los índices previos, el costo de inflación e impuestos extra y el rendimiento decreciente de las mejoras por encima de 50. El neto respeta los límites de 0 y 100.</div></details>`
}
function report(sim){
 const results=teams.map(t=>matches(sim,t)+deskMatches(plan,t));
 const facts_=facts(sim,blind,results,scn),run=noteRun(sim,facts_);
 // En la calle cada gabinete tiene una medida por capítulo; en las cuentas, una por año.
 const strip=(code,col)=>[...code].map((x,i)=>{const n=col===2?sim.agenda[i]:i,t=teams.findIndex(t=>t[col][n]===x);return `<i style="background:${colors[t]}" title="Año ${i+1} · ${(col===2?chapters:macro)[n][0]} · ${teams[t][0]}"></i>`}).join('');
 return `<small>Informe final · Año 20${scn==='hoy'?'':' · '+scenarioOf(scn)[1]}</small><h2>El país que dejás</h2>`+tabbed([
  ['prize','Resumen',`${oliviaFinal(sim)}${gauge(happiness(sim.state),happiness(base))}${stability(sim.money)}${endingBox(run)}${familyCard(sim,true)}`],
  ['trophy','Logros',trophyList(run)],
  ['country','El país',`${bars(sim.state,sim.state.map((v,i)=>v-base[i]))}<div class="muted">Variación total desde el primer día, en puntos.</div>${rubric}`],
  ['share','Compartir',`${shareBox()}${rankingBox()}`],
  ['people','Coincidencias',`<h3 class="line">¿Con quién coincidiste?</h3>
 <div class="muted">La calle</div><div class="strip" role="img" aria-label="Tus veinte firmas de la calle, año por año, con el color del gabinete que proponía cada una">${strip(path,2)}</div><div class="muted">Las cuentas</div><div class="strip" role="img" aria-label="Tus veinte firmas de las cuentas, año por año, con el color del gabinete que proponía cada una">${strip(plan,3)}</div><div class="muted">Tus cuarenta firmas en orden, del año 1 al 20. Cada color es el gabinete que proponía esa medida.</div>
 ${teams.map((t,i)=>`<div class="row"><b><i class="dot" style="background:${colors[i]}"></i>${t[0]}</b><b>${results[i]} de 40</b></div><div class="track"><i style="width:${2.5*results[i]}%;background:${colors[i]}"></i></div><div class="muted">${matches(sim,t)} en la calle y ${deskMatches(plan,t)} en las cuentas. ${t[1]}</div>`).join('')}
 <p>${pref===3?'Omitiste la preferencia inicial.':'Al empezar elegiste '+teams[pref][0]+'. Coincidiste con ese gabinete en '+results[pref]+' de 40 decisiones.'} ¿Volverías a elegir lo mismo?</p>
 <div class="muted">Cada gabinete sigue un guion ficticio. La coincidencia cuenta medidas idénticas, sin medir tu ideología ni sugerir un voto.</div>
 <button class="run" onclick="compare()">Comparar los 3 perfiles →</button><details><summary>Comparar con los tres gabinetes</summary><div class="muted">Cada gabinete sigue su propio guion, en la calle y en las cuentas, y enfrenta los problemas que le traen sus propios resultados.</div><div class="scroll"><table><tr><th>Índice</th><th>Vos</th>${teams.map(t=>'<th>'+t[0]+'</th>').join('')}</tr>${labels.map((l,k)=>'<tr><td>'+l+'</td><td>'+sim.state[k]+'</td>'+automatic().map(a=>'<td>'+a.state[k]+'</td>').join('')+'</tr>').join('')}</table></div>
 </details>`],
  ['press','Tapas',archive(sim).replace('<details>','<details open>')],
  ['list','Detalle',`${historyTable(sim)}<details><summary>Tus cuarenta firmas</summary>${sim.log.map((step,i)=>`<details><summary>${i+1}. ${chapters[step.c][0]} · ${macro[i][0]}</summary><div class="muted"><b>La calle</b></div>${teams.map(t=>'<div class="muted"><b>'+t[0]+(t[2][step.c]===path[i]?' · Tu elección':'')+'</b> — '+chapters[step.c][2][t[2][step.c]][0]+'</div>').join('')}${grounding(step.c,false)}<div class="muted"><b>Las cuentas</b></div>${teams.map(t=>'<div class="muted"><b>'+t[0]+(t[3][i]===plan[i]?' · Tu elección':'')+'</b> — '+macro[i][3][t[3][i]][0]+'</div>').join('')}${grounding(i,true)}${ledger(step.money)}${audit(i,step)}</details>`).join('')}
 </details><details><summary>Supuestos del modelo</summary>Todos parten de ${base.join(', ')} en el orden de la tabla. Cada año tiene dos firmas y las dos mueven los índices. El problema de la calle no viene en orden fijo: entre los capítulos que todavía no salieron, llega el del indicador más flojo, o una oportunidad si un indicador está alto. Ningún capítulo se repite y el mismo indicador no es tema dos años seguidos. El primer año, el décimo y el último son iguales para todos. Si la productividad llega a 60, al año siguiente el empleo suma 1. Con empleo inferior a 50, el poder de compra pierde 1. Con empleo desde 60, el margen fiscal suma 1. Si el margen baja de 30, los servicios pierden 2. Con servicios por debajo de 40, la productividad pierde 1. Los efectos a dos años de las medidas firmadas en los dos últimos años quedan fuera del período. Con empleo inferior a 50 o servicios por debajo de 40, la seguridad pierde 1 por cada condición; con oferta educativa desde 60 suma 1. Seguridad pesa doble en la satisfacción. El humor social empieza en 50: cada año suma los puntos que subieron los indicadores y resta el doble de los que bajaron, y recupera un cuarto de su distancia a 50. Una devaluación le resta 3, una emisión forzada 2 y una inflación sobre 15 %, 1. Con el humor por debajo de ${sourMood}, una firma que le quite empleo o poder de compra a la gente ese año termina en paro y cuesta 1 punto de productividad y 1 de seguridad. Por debajo de ${angryMood} hay protestas y la seguridad pierde 1 cada año. Por encima de 50, cada mejora rinde en proporción al margen que queda hasta 100. La deuda tiene un límite de ${debtLimit}: pasado ese punto, el faltante se emite y sube la inflación. La tasa de la deuda sube con la deuda. Con reservas por debajo de ${lowReserves} hay devaluación. Las mismas reglas valen para cualquier recorrido.</details><div class="muted">${policyNote}</div>${cabinet()}${schools()}`]
 ])+`<div class="next end">${btn('Jugar otra vez','erase.showModal()')}${cafecito}</div>`
}

const policyNote='Gabinetes ficticios. Milei y Kicillof aparecen como caricaturas y Vera es un personaje original. Los consejos los inventó el juego según cada escuela económica: no son declaraciones de las personas reales. Las medidas y sus efectos son hipótesis del juego.';
// i: capítulo en la calle (col 2) o año en las cuentas (col 3).
function tagFor(i,j,col=2){
 const t=teams.find(t=>t[col][i]===String(j));
 return t[0]+([' · Milei',' · Kicillof',' · Sin partido'][teams.indexOf(t)])
}
function mode(){
 const pill=(on,value,path,text)=>`<button aria-pressed="${on}" onclick="toggleBlind(${value})"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${path}</svg>${text}</button>`;
 return `<div class="mode" role="group" aria-label="Cómo decidir">${pill(blind,true,'<path d="M3 3l18 18M10.6 6.1Q11.3 6 12 6q6 0 9 6-.9 1.8-2.2 3.200M6.5 7.8Q4.4 9.3 3 12q3 6 9 6 1.6 0 3-.5M9.9 10a3 3 0 004.1 4.1"/>','A ciegas')}${pill(!blind,false,'<circle cx="9" cy="8" r="3.500"/><path d="M3 20q0-6 6-6t6 6M16 5a3.500 3.500 0 010 6.500M18 14.500q3 1.200 3 5.500"/>','Con asesores')}</div>`
}
// Nueva partida: primero la dificultad y el país. «Difícil» es la otra página (mandato/), que lleva el escenario en la dirección.
const levelIcon=['<svg viewBox="0 0 48 48" aria-hidden="true"><rect x="7" y="10" width="34" height="31" rx="4" fill="#fff" stroke="currentColor" stroke-width="2.5"/><path d="M7 19h34M16 6v8M32 6v8" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/><text x="24" y="35" text-anchor="middle" style="font:bold 13px Arial" fill="currentColor">20</text></svg>','<svg viewBox="0 0 48 48" aria-hidden="true">'+Array.from({length:12},(_,k)=>`<rect x="${6+k%4*9.5}" y="${9+(k/4|0)*11}" width="7.5" height="9" rx="1.5" fill="${k<3?'currentColor':'#fff'}" stroke="currentColor" stroke-width="1.6"/>`).join('')+'</svg>'];
function modeChoice(){
 const opt=(on,value,level,title,text)=>`<button aria-pressed="${on}" onclick="setExpert(${value})">${levelIcon[+value]}<em>${level}</em><b>${title}</b><span>${text}</span></button>`;
 return `<fieldset class="choice level"><legend>Dificultad</legend><div class="cards">${opt(!expert,false,'Fácil','Año por año','Veinte años y dos firmas por año. Para una primera partida.')}${opt(expert,true,'Difícil','Mes a mes','Un solo año y tres firmas por mes, con dos dólares, paritarias y varios problemas a la vez.')}</div></fieldset>`
}
function scenarioChoice(){
 return `<fieldset class="choice country"><legend>¿Qué país recibís?</legend><div class="cards">${scenarioList.map(([id,name,text])=>`<label class="card ${id===scn?'on':''}"><input type="radio" name="scn" value="${id}" ${id===scn?'checked':''} onchange="setScenario(this.value)"><b>${name}</b><i class="w${scenarioWeight[id]}">${scenarioWeights[scenarioWeight[id]]}</i><span>${text}</span></label>`).join('')}</div><div class="muted" id="scnfacts">${scenarioNote()}</div></fieldset>`
}
function scenarioNote(){
 const f=scenarioFacts(scn);
 return f?'Datos reales de partida: '+f+'. Fuentes: Banco Mundial y FMI. La traducción a los indicadores del juego es una hipótesis.':'Arranque estándar del juego: valores ficticios cerca de los datos más recientes.'
}
function setScenario(id){
 scn=id;applyScenario(id);
 document.querySelectorAll('.choice .card').forEach(c=>c.classList.toggle('on',c.querySelector('input').value===id));
 document.querySelector('#scnfacts').textContent=scenarioNote();
 document.querySelector('#status').textContent='País de arranque: '+scenarioOf(id)[1]
}
const startLabel=()=>expert?'Asumir la presidencia':'Seguir: tus asesores';
function setExpert(value){
 expert=value;
 document.querySelectorAll('.choice.level button').forEach((b,k)=>b.setAttribute('aria-pressed',k===(value?1:0)));
 document.querySelector('.panel .primary').firstChild.textContent=startLabel()+' '
}
// «Difícil» abre la otra página con el mismo país. «Fácil» sigue acá, con el prólogo de los asesores.
function advance(){
 if(expert){location.href='mandato/?e='+encodeURIComponent(scn);return}
 go('setup')
}
function begin(){
 pref=+document.querySelector('select').value;
 go('decision')
}
function toggleBlind(value){
 blind=value;
 // En el prólogo no se vuelve a dibujar, para no perder la respuesta elegida: solo se marca el botón.
 if(phase==='setup'){document.querySelectorAll('#app .mode button').forEach((b,k)=>b.setAttribute('aria-pressed',k===(value?0:1)));return}
 const open=decide.open,prev=pick;go(phase);if(open)openDecision(prev)
 document.querySelector((open?'#decide':'#app')+' .mode [aria-pressed=true]')?.focus({preventScroll:true})
}
function render(moved){
 if(location.hash.startsWith('#estudio-'))history.replaceState(null,'',location.pathname+location.search);
 halt();comparing=false;decide.close();
 stopTour();cursor=closed();focusPlace=-1;

 const started=!idle(phase),view=front||phase;
 // sim: años cerrados con sus dos firmas. i: año en pantalla.
 const sim=simulate(path.slice(0,plan.length),plan),i=plan.length-(phase==='effect'?1:0),chapter=chapters[sim.agenda[i]];
 let html='';
 if(view==='cover')html=`<section class="cover"><div class="tag">Libro interactivo &nbsp; / &nbsp; 20 años de gobierno</div><h1>PRESIDENTE</h1><div class="sub">Elegí tu propia Argentina</div><p class="lead">Veinte años y dos firmas por año: una para el problema de la calle y otra para las cuentas. Escuchá a tus asesores o decidí a ciegas, y descubrí al final con qué gabinete coincidiste.</p>${started?btn(phase==='result'?'Ver mi informe final':'Continuar la partida · Año '+(plan.length+(phase==='effect'?0:1)),'resume()'):btn('Empezar la partida',"go('start')")}<div class="labintro"><button onclick="lab(0)">Historia desde 1983 ↗</button><button onclick="lab(3)">Probar la combinación ↗</button></div><img class="art" src="art.svg" alt="Ilustración del Congreso y el Obelisco frente al río al atardecer"></section>`;
 else if(view==='start')html=`<small>Nueva partida</small><h2>¿Cómo querés gobernar?</h2>${modeChoice()}${scenarioChoice()}<div class="steps">${btn(startLabel(),"advance()")}</div>`;
 else if(view==='setup')html=`<small>Prólogo · Tus asesores${scn==='hoy'?'':' · '+scenarioOf(scn)[1]}</small><h2>Hoy te entregan las llaves.</h2><img class="art" src="llaves.svg" alt="Una mano entrega las llaves de la casa de gobierno mientras Tadeo y Olivia miran" style="height:auto"><p>Durante veinte años vas a firmar dos veces por año. La primera firma resuelve un problema de la calle. La segunda, uno de las cuentas. Los problemas de la calle no vienen en orden fijo: cada año llega el que más pide el país según tus indicadores. Lo que gastás en la calle llega a las cuentas, y lo que pasa con las cuentas vuelve a la calle.</p><p>Tres asesores te van a decir qué haría su escuela. Podés escucharlos antes de firmar o decidir a ciegas y descubrirlo al final.</p><div class="setupbox">${cabinet()}<div class="muted">${policyNote}</div></div>${mode()}<label for="pref">¿A qué gabinete le confiarías el país hoy?</label><select id="pref"><option value="3">Prefiero no responder</option>${teams.map((t,i)=>'<option value="'+i+'">'+t[0]+'</option>').join('')}</select><div class="muted">Opcional. Se guarda solo en este navegador y no cambia el juego. Podés borrar la partida cuando quieras.</div><div class="steps">${btn('Asumir la presidencia',"begin()")}<button class="back" onclick="history.back()">← Cambiar dificultad o país</button></div>`;
 else if(view==='result')html=report(sim);
 else if(view==='decision'||view==='macro'){
  const desk=view==='macro',m=desk?macro[i]:chapter;
  const main=`<small>Año ${i+1} de 20 · ${desk?'Las cuentas · Segunda firma':'La calle · Primera firma'}</small><h2>${desk?m[0]:chapter[0]}</h2><p>${desk?m[1]:familyScene(m[1],sim.log)}</p>${desk?'':whyLine(sim.why[i])}${choices()}`;
  html=desk?tabbed([['decide','Decidir',main],['money','Cómo llega la caja',bridge(i,simulate(path,plan).money)]]):main
 }else{
  const c=chapter[2][path[i]],d=macro[i][3][plan[i]],step=sim.log[i];
  html=`<div class="intro"><small>Año ${i+1} de 20 · Acta de gobierno</small><h2>${chapter[0]}</h2><p class="outline">${c[3]} <span>${d[2]}</span></p></div>`+tabbed([
   ['press','Diarios',familyCard(sim)+kiosk(sim,i)],
   ['country','El país',`${board(sim.state,step.delta,sim.mood)}<details><summary>Tus dos firmas y sus efectos</summary><div><b>La calle</b> · ${blind?'':tagFor(step.c,path[i])+' · '}${c[0]}</div><div><b>Las cuentas</b> · ${blind?'':tagFor(i,plan[i],3)+' · '}${d[0]}</div>${i>=2?'<div>Antecedente de hace dos años «'+chapters[sim.agenda[i-2]][0]+'» y «'+macro[i-2][0]+'».</div>':''}${audit(i,step)}</details>${rubric}`],
   ['money','Las cuentas',`${stability(sim.money)}${dashboard(sim.money,sim.log[i-1]?.money||initialBudget)}<details><summary>${sim.money.balance<0?'Déficit':'Superávit'} · ${fmt(Math.abs(sim.money.balance))} billones de pesos</summary>${ledger(sim.money)}${method()}</details>`]
  ])+`<div class="next">${i===19?btn('Ver informe final',"go('result')"):btn('Pasar al año '+(i+2),"go('decision')")}</div>`
 }
 const playing=['decision','macro','effect','result'].includes(view);
 const panel='<section class="panel">'+html+'</section>',asking=view==='decision'||view==='macro';
 const under=asking?tiles(sim.log.at(-1)?.state||base,sim.log.at(-1)?.delta||[]):view==='effect'?comic(sim.log[i],i):'';
 document.body.className='shell view-'+view;
 app.innerHTML=playing?`<div class="game ${view}"><aside><div id="hud" class="hud" aria-label="Marcador"></div><div id="town"></div>${under}</aside>${panel}</div>`:view==='cover'?html:panel;
 if(playing)paint();
 if(view==='result')paintCard();
 scrollTo(0,0);land(moved)
 // Cada problema abre su ventana una vez; si la cerrás para mirar la ciudad, quedan las tarjetas.
 if(asking&&shownTurn!==phase+plan.length)openDecision()
}

function route(){
 const match=location.hash.match(/^#estudio-([0-3])$/)
 decide.close();document.body.className='';
 if(match)return lab(+match[1]);
 const v=history.state?.v,started=!idle(phase);
 if(v==='compare')return compare(year);
 // Con la partida empezada, volver a la portada o al prólogo muestra la portada con «Continuar».
 if(started)front=idle(v)?'cover':'';
 else{front='';phase=idle(v)?v:'cover'}
 render(ready)
}
// popstate y hashchange pueden llegar juntos: se atienden una sola vez.
let queued=false;
function navigate(){if(!queued){queued=true;setTimeout(()=>{queued=false;route()})}}
window.addEventListener('hashchange',navigate);
window.addEventListener('popstate',navigate);
if(!location.hash)history.replaceState({v:phase==='cover'?'cover':'game'},'');
route();ready=true
