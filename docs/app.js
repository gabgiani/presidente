const key='presidente-v2',app=document.querySelector('main');
let blind=true,plan='',fund=-1;
let path='',pref=3,phase='cover',pick=-1;
function unavailable(){document.querySelector('#status').textContent='Sin guardado disponible · No cierres esta pestaña'}
try{
 let s=JSON.parse(localStorage.getItem(key));
 if(s&&typeof s.path==='string'&&/^[012]{0,20}$/.test(s.path)&&[0,1,2,3].includes(s.pref)){
 blind=s.blind??true;path=s.path;pref=s.pref;plan=typeof s.plan==='string'&&/^[0-3]*$/.test(s.plan)&&s.plan.length===path.length?s.plan:'0'.repeat(path.length);phase=['decision','effect','result'].includes(s.phase)?s.phase:'decision';
 if(phase==='effect'&&!path)phase='decision';
 if(phase==='result'&&path.length<20)phase='decision';
 if(phase==='decision'&&path.length===20)phase='result';
 }
}catch{unavailable()}
function go(next){
 phase=next;pick=-1;fund=-1;
 if(next!=='setup')try{localStorage.setItem(key,JSON.stringify({path,pref,phase,blind,plan}))}catch{unavailable()}
 render()
}
function resetGame(){
 try{localStorage.removeItem(key)}catch{unavailable();return}
 blind=true;erase.close();path='';plan='';pref=3;phase='cover';render()
}
function btn(title,action){return '<button class="primary" onclick="'+action+'">'+title+' <span>→</span></button>'}
function sign(n){return n>0?'+'+n:n}
function metrics(state,d=[]){return '<div class="metrics">'+labels.map((l,k)=>`<div class="metric">${l}<strong>${state[k]} <sup class="${d[k]<0?'neg':'pos'}">${d[k]?sign(d[k]):''}</sup></strong><div class="track"><i style="width:${state[k]}%"></i></div></div>`).join('')+'</div>'}
function selectOption(i){
 pick=i;document.querySelectorAll('.option').forEach((b,j)=>{b.classList.toggle('active',i===j);b.setAttribute('aria-pressed',i===j)});
 fund=-1;offer();document.querySelector('#confirm').scrollIntoView({block:'nearest'})
}
// Cuenta avances anónimos. No envía las opciones elegidas.
function track(name){if(name)window.goatcounter?.count?.({path:name,title:name,event:true})}
function commit(){if(pick>=0&&phase==='decision'){if(fund<0&&simulate(path+pick,plan).money.need)return;plan+=Math.max(fund,0);path+=pick;track({1:'primera-firma',10:'llego-al-10',20:'termino'}[path.length]);go('effect')}}
function audit(i,step){
 const c=chapters[i][2][path[i]];
 return `<details><summary>Desglose del año ${i+1}</summary><div class="scroll"><table><tr><th>Índice</th><th>Firma</th><th>Previo</th><th>Contexto</th><th>Neto</th></tr>${labels.map((l,k)=>'<tr><td>'+l+'</td>'+[c[1],step.delay,step.feedback,step.delta].map(a=>'<td>'+sign(a[k])+'</td>').join('')+'</tr>').join('')}</table></div><div class="muted">Previo incluye efectos de hace dos años. El contexto incluye los índices previos, el costo de inflación e impuestos extra y el rendimiento decreciente de las mejoras por encima de 50. El neto respeta los límites de 0 y 100.</div></details>`
}
function report(sim){
 const results=teams.map(t=>matches(path,t));
 return `<small>Informe final · Año 20</small><h2>El país que dejás</h2>${oliviaFinal(sim)}${gauge(happiness(sim.state),happiness(base))}${stability(sim.money)}${bars(sim.state,sim.state.map((v,i)=>v-base[i]))}<button class="run" onclick="compare()">Comparar los 3 perfiles →</button><div class="muted">Variación total desde el primer día, en puntos.</div><h3 class="line">¿Con quién coincidiste?</h3>
 ${teams.map((t,i)=>`<div class="row"><b>${t[0]}</b><b>${results[i]} de 20</b></div><div class="track"><i style="width:${5*results[i]}%"></i></div><div class="muted">${t[1]}</div>`).join('')}
 <p>${pref===3?'Omitiste la preferencia inicial.':'Al empezar elegiste '+teams[pref][0]+'. Coincidiste con ese gabinete en '+results[pref]+' de 20 decisiones.'} ¿Volverías a elegir lo mismo?</p>
 <div class="muted">Cada gabinete sigue un guion ficticio. La coincidencia cuenta medidas idénticas, sin medir tu ideología ni sugerir un voto.</div>
 ${historyTable(sim)}<details><summary>Comparar con tu financiación</summary><div class="muted">Todos usan tu regla de financiación de cada año. Si no necesitaste fondos y otro gabinete sí, se usa deuda. Si se agota la caja, el resto se pide prestado.</div><div class="scroll"><table><tr><th>Índice</th><th>Vos</th>${teams.map(t=>'<th>'+t[0]+'</th>').join('')}</tr>${labels.map((l,k)=>'<tr><td>'+l+'</td><td>'+sim.state[k]+'</td>'+teams.map(t=>'<td>'+simulate(t[2],plan).state[k]+'</td>').join('')+'</tr>').join('')}</table></div>
 </details><details><summary>Tus veinte firmas</summary>${sim.log.map((step,i)=>`<details><summary>${i+1}. ${chapters[i][0]} · ${teams.find(t=>t[2][i]===path[i])[0]}</summary>${teams.map(t=>'<div class="muted"><b>'+t[0]+(t[2][i]===path[i]?' · Tu elección':'')+'</b> — '+chapters[i][2][t[2][i]][0]+'</div>').join('')}${ledger(step.money)}${audit(i,step)}</details>`).join('')}
 </details>${rubric}<details><summary>Supuestos del modelo</summary>Todos parten de ${base.join(', ')} en el orden de la tabla. Si la productividad llega a 60, al año siguiente el empleo suma 1. Con empleo inferior a 50, el poder de compra pierde 1. Con empleo desde 60, el margen fiscal suma 1. Si el margen baja de 30, los servicios pierden 2. Con servicios por debajo de 40, la productividad pierde 1. Los dos últimos capítulos solo asignan impactos inmediatos. Con empleo inferior a 50 o servicios por debajo de 40, la seguridad pierde 1 por cada condición; con oferta educativa desde 60 suma 1. Seguridad pesa doble en la satisfacción. Por encima de 50, cada mejora rinde en proporción al margen que queda hasta 100. La deuda tiene un límite de ${debtLimit}: pasado ese punto, el faltante se emite y sube la inflación. Las mismas reglas valen para cualquier recorrido.</details>
 ${btn('Jugar otra vez','erase.showModal()')}`
}

const policyNote='Gabinetes ficticios. Los referentes orientan la comparación. Las medidas y sus efectos son hipótesis del juego.';
function tagFor(i,j){
 const t=teams.find(t=>t[2][i]===String(j));
 return t[0]+([' · Milei',' · Kicillof',' · Sin partido'][teams.indexOf(t)])
}
function mode(){
 return '<label class="mode"><input type="checkbox" '+(blind?'checked':'')+' onchange="toggleBlind(this.checked)">Modo ciego · Ocultar las líneas políticas</label>'
}
function toggleBlind(value){
 blind=value;
 if(phase==='setup')return;
 const prev=pick,f=fund;go(phase);if(prev>=0){selectOption(prev);fund=f;offer()}
}
function render(){
 if(location.hash.startsWith('#estudio-'))history.replaceState(null,'',location.pathname+location.search);
 halt();comparing=false;
 stopTour();cursor=path.length;focusPlace=-1;

 const sim=simulate(path,plan),i=path.length-(phase==='effect'?1:0),chapter=chapters[i];
 let html='';
 if(phase==='cover')html=`<section class="cover"><div class="tag">Libro interactivo &nbsp; / &nbsp; 20 años de gobierno</div><h1>PRESIDENTE</h1><div class="sub">Elegí tu propia Argentina</div>${btn('Empezar la partida',"go('setup')")}<button class="run" onclick="compare()">Simular 20 años →</button><div class="labintro"><button onclick="lab(0)">Historia desde 1983 ↗</button><button onclick="lab(3)">Probar la combinación ↗</button></div><img class="art" src="art.svg" alt="Ilustración del Congreso y el Obelisco frente al río al atardecer"></section>`;
 else if(phase==='setup')html=`<small>Prólogo · Líneas políticas</small><h2>Hoy te entregan las llaves.</h2><img class="art" src="llaves.svg" alt="Una mano entrega las llaves de la casa de gobierno mientras Tadeo y Olivia miran" style="height:auto"><p>Durante veinte años vas a resolver una crisis por año. Tres gabinetes recibirán los mismos problemas. Podés ver sus propuestas al decidir o descubrirlas al final.</p><div class="setupbox">${teams.map(t=>'<div class="ref"><b>'+t[0]+'</b>'+t[1]+'</div>').join('')}<div class="muted">${policyNote}</div></div>${mode()}<label for="pref">¿A qué gabinete le confiarías el país hoy?</label><select id="pref"><option value="3">Prefiero no responder</option>${teams.map((t,i)=>'<option value="'+i+'">'+t[0]+'</option>').join('')}</select><div class="muted">Opcional. Se guarda solo en este navegador y no cambia el juego. Podés borrar la partida cuando quieras.</div>${btn('Asumir la presidencia',"pref=+document.querySelector('select').value;go('decision')")}`;
 else if(phase==='result')html=report(sim)+`<div class="muted">${policyNote}</div>${teams.map(t=>`<div class="ref"><b>${t[0]}</b>${t[1]}</div>`).join('')}`;
 else{
 const effect=phase==='effect',c=chapter[2][path[i]];
 html=`<small>Año ${i+1} de 20 · ${effect?'Acta de gobierno':'Decisión pendiente'}</small><h2>${chapter[0]}</h2>`;
 if(!effect)html+=`<p>${chapter[1]}</p>${mode()}${blind?"":"<div class=ref>Perfiles ficticios inspirados en corrientes políticas. Las medidas son inventadas.</div>"}${chapter[2].map((o,j)=>'<button class="option" aria-pressed="false" onclick="selectOption('+j+')"><b>'+'ABC'[j]+'</b><span>'+(blind?'':'<span class="party">'+tagFor(i,j)+'</span>')+o[0]+'</span></button>').join('')}<div hidden id="confirm">${btn('Firmar la medida','commit()')}</div><div class="muted">Al comenzar el año</div>${gauge(happiness(sim.state),happiness(sim.log.at(-2)?.state||base))}<details><summary>Los ocho indicadores</summary>${bars(sim.state,sim.log.at(-1)?.delta||base.map(()=>0))}</details>`;
 else html='<div class="intro">'+html+`<p>${c[3]}</p>${chat(i,path[i])}${moneyChat(sim.log[i].money,i)}</div><section class="outcome">
 ${gauge(happiness(sim.state),happiness(sim.log.at(-2)?.state||base))}${stability(sim.money)}
 ${bars(sim.state,sim.log[i].delta)}
 ${i===19?btn('Ver informe final',"go('result')"):btn('Pasar al año '+(i+2),"go('decision')")}
 <details><summary>Tu medida y sus efectos</summary>${blind?'Firmaste':tagFor(i,path[i])} · ${c[0]}${i>=2?'<div>Antecedente de hace dos años «'+chapters[i-2][0]+'».</div>':''}${audit(i,sim.log[i])}</details>
 <details><summary>${sim.money.balance<0?'Déficit':'Superávit'} · ${fmt(Math.abs(sim.money.balance))} billones de pesos</summary>${ledger(sim.money)}${method()}</details>${rubric}</section>`
 }
 const playing=['decision','effect','result'].includes(phase);
 const panel='<section class="panel">'+html+'</section>';
 app.innerHTML=playing?`<div class="game ${phase}"><aside><div id="town"></div></aside>${panel}</div>`:phase==='cover'?html:panel;
 if(playing)paint();
 scrollTo(0,0)
}

function route(){
 const match=location.hash.match(/^#estudio-([0-3])$/)
 if(match)lab(+match[1]);else render()
}
window.addEventListener('hashchange',route);
route()
