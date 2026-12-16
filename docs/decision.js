// Pantalla de decisión: en la página, el problema y tres tarjetas; en una ventana, cada propuesta con su asesor,
// en qué se basa y qué pasaría. Se puede probar las tres antes de firmar.
const indicatorIcons=[
 '<path d="M4 8h16v11H4zM9 8V5h6v3M4 13h16"/>',
 '<circle cx="12" cy="12" r="8"/><path d="M15 9.5C14 8 9.5 8 9.5 10.3s5.5 1.4 5.5 3.6-4.5 2.4-5.8.6M12 6.5v11"/>',
 '<path d="M4 20V6h16v14M2 20h20M12 9v6M9 12h6"/>',
 '<path d="M4 7h16v13H4zM4 7l3-3h10l3 3"/><circle cx="12" cy="13.5" r="3"/>',
 '<circle cx="12" cy="12" r="3.5"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.2 2.2M16.2 16.2l2.2 2.2M18.4 5.6l-2.2 2.2M7.8 16.2l-2.2 2.2"/>',
 '<path d="M3 6q5-2 9 1 4-3 9-1v13q-5-2-9 1-4-3-9-1zM12 7v13"/>',
 '<path d="M3 15h18l-3 5H6zM7 15V9h10v6M12 9V4"/>',
 '<path d="M12 3l8 3v6q-1 6-8 9-7-3-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>'
];
function icon(k){return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${indicatorIcons[k]}</svg>`}
// Los ocho indicadores de un vistazo.
function tiles(state,d=[]){
 return `<div class="tiles">${state.map((v,k)=>`<button class="tile ${v>=60?'good':v>=40?'mid':'bad'}" onclick="seek(closed(),${k})">${icon(k)}<span>${shortLabels[k]}</span><b>${v}${d[k]?`<em class="${d[k]<0?'neg':'pos'}">${d[k]<0?'▼':'▲'}${Math.abs(d[k])}</em>`:''}</b><i class="track"><i style="width:${v}%"></i></i></button>`).join('')}</div>`
}
function board(state,d,mood){
 return `<section class="board" aria-label="Cómo está el país">${gauge(happiness(state),happiness(state.map((v,k)=>v-(d[k]||0))))}${tiles(state,d)}${moodLine(mood)}</section>`
}
// Lo que está en juego en este paso. desk: firma de las cuentas.
function turn(){
 const desk=phase==='macro',sim=simulate(path.slice(0,plan.length),plan),year=plan.length,c=desk?year:sim.agenda[year];
 const item=desk?macro[c]:chapters[c];
 return {desk,year,c,sim,title:item[0],scene:desk?item[1]:familyScene(item[1],sim.log),options:desk?item[3]:item[2],kicker:`Año ${year+1} de 20 · ${desk?'Las cuentas · Segunda firma':'La calle · Primera firma'}`}
}
// En modo ciego cada propuesta es un proyecto sellado: el color va por posición y no delata al asesor.
function sealed(j){return `<span class="who sealed s${j}"><svg viewBox="0 0 64 64" aria-hidden="true"><path class="sheet" d="M14 5h27l11 11v43H14z"/><path class="fold" d="M41 5v11h11"/><path class="lines" d="M21 22h20M21 29h24M21 36h14"/><circle class="seal" cx="42" cy="46" r="13"/><text x="42" y="51.5">${'ABC'[j]}</text></svg><b>Proyecto ${'ABC'[j]}</b></span>`}
function tint(j){return blind?` s${j}`:''}
function who(t,j){
 if(blind)return sealed(j);
 return `<span class="who">${advisers[adviserOf(t.c,j,t.desk)][2]}<b>${advisers[adviserOf(t.c,j,t.desk)][0]}</b></span>`
}
// Las tres tarjetas de la página.
function choices(){
 const t=turn();
 return `<h3 class="ask">¿Qué hacés?</h3><div class="cards">${t.options.map((o,j)=>`<button class="card${tint(j)}" onclick="openDecision(${j})">${who(t,j)}<span class="deal">${o[0]}</span><span class="go" aria-hidden="true">›</span></button>`).join('')}</div>${mode()}`
}
// Flechas de lo que mueve una medida.
function moves(title,list,empty){
 const rows=labels.map((l,k)=>list?.[k]?`<span class="move ${list[k]<0?'neg':'pos'}">${icon(k)}<b>${list[k]<0?'▼':'▲'} ${Math.abs(list[k])}</b>${shortLabels[k]}</span>`:'').join('');
 return `<div class="moves"><h4>${title}</h4><div>${rows||`<span class="muted">${empty}</span>`}</div></div>`
}
function preview(t,j){
 const o=t.options[j];
 if(t.desk){
  const e=o[1],effects=labels.map((l,k)=>e.i?.[k]||0);
  return moves('Lo que mueve en la calle',effects,'No mueve indicadores por sí sola.')+closing(j)
 }
 const cost=o[1][3]||0;
 return `${moves('Este año',o[1],'Sin cambios este año.')}${moves('En dos años',o[2],'Sin efectos posteriores.')}<p class="cost">Esta medida ${amount(cost)}${cost?' billones al Tesoro':''} este año.</p><p class="muted">Es el efecto directo de la medida. El resultado del año también depende de las cuentas y de cómo esté el país.</p>`
}
let shownTurn='';
function openDecision(j=-1){
 const t=turn(),box=document.querySelector('#decide');
 shownTurn=phase+plan.length;
 box.innerHTML=`<div class="decidehead"><div><small>${t.kicker}</small><h3 id="decidetitle" tabindex="-1" autofocus>${t.title}</h3><p>${t.scene}</p></div><button class="shut" onclick="decide.close()">✕ Mirar la ciudad</button></div>
 <p class="hint">Tocá una propuesta para ver qué pasaría. Podés probar las tres antes de firmar.</p>
 <div class="tabs">${t.options.map((o,k)=>`<button aria-pressed="false" onclick="peek(${k})">${who(t,k)}</button>`).join('')}</div>
 <div class="columns">${t.options.map((o,k)=>`<article class="column${tint(k)}"><button class="option" aria-pressed="false" onclick="selectOption(${k})">${who(t,k)}<span class="deal">${o[0]}</span>${blind?'':`<span class="quote">«${(t.desk?deskCounsel:counsel)[adviserOf(t.c,k,t.desk)][t.c]}»</span>`}<span class="try">Ver qué pasaría →</span></button>${blind?'':basis(t,k)}</article>`).join('')}</div>
 <button class="back" onclick="openDecision()">← Ver las tres propuestas</button><div id="preview" aria-live="polite"></div>${mode()}${blind?'':'<p class="muted">Caricaturas y consejos inventados por el juego. Las fuentes muestran qué hizo, propuso o sostiene cada línea; no predicen qué haría la persona.</p>'}
 <div id="confirm" hidden></div>`;
 box.classList.remove('seeing');pick=-1;
 if(!box.open)box.showModal();
 box.scrollTop=0;
 if(j>=0)selectOption(j)
}
// En el teléfono se mira una propuesta por vez: las caras cambian de propuesta sin elegirla.
function peek(j){
 const box=document.querySelector('#decide');
 if(box.classList.contains('seeing'))return selectOption(j);
 box.querySelectorAll('.column').forEach((c,k)=>c.classList.toggle('peeked',j===k))
}
// El filtro de Vera: probado en algún lado, que la caja lo pueda pagar y que se pueda revertir.
// «Probado» sale de las fuentes y «Se paga» de los números del juego; cuánto cuesta revertir es un juicio editorial.
const hardToUndo={street:[32,38],desk:[6,7,16,17,18]};
function filterOf(c,desk){
 const options=desk?macro[c][3]:chapters[c][2],own=+teams[2][desk?3:2][c];
 const money=options.map(o=>desk?o[1].f||0:o[1][3]||0),others=money.filter((v,k)=>k!==own);
 return [['Probado',ground(2,c,desk).level!=='S'],['Se paga',!others.every(v=>money[own]<v)],['Reversible',!hardToUndo[desk?'desk':'street'].includes(c)]]
}
function filterLine(c,desk){return `<p class="criteria"><b>Su filtro</b>${filterOf(c,desk).map(([name,ok])=>`<span class="${ok?'yes':'no'}">${ok?'✓':'✗'} ${name}</span>`).join('')}</p>`}
// El respaldo va pegado a cada asesor, sin desplegables.
function basis(t,j){
 const who=adviserOf(t.c,j,t.desk),g=ground(who,t.c,t.desk);
 return `<div class="basis">${who===2?filterLine(t.c,t.desk):''}<h4>En qué se basa</h4><span class="level ${g.level}">${g.label}</span><p>${g.why}</p>${g.source?`<a href="${g.source[1]}" target="_blank" rel="noopener noreferrer">${g.source[0]} ↗</a>`:''}</div>`
}
function selectOption(j){
 const t=turn(),box=document.querySelector('#decide');
 if(!box.open)return openDecision(j);
 pick=j;
 box.classList.add('seeing');
 box.querySelectorAll('.column').forEach((c,k)=>{c.classList.toggle('active',j===k);c.querySelector('.option').setAttribute('aria-pressed',j===k)});
 box.querySelectorAll('.tabs button').forEach((b,k)=>b.setAttribute('aria-pressed',j===k));
 box.querySelector('#preview').innerHTML=`<h3>Si elegís: ${t.options[j][0]}</h3>${preview(t,j)}`;
 const bar=box.querySelector('#confirm');
 bar.hidden=false;
 bar.innerHTML=`<span>${blind?'Proyecto '+'ABC'[j]:'Propuesta de '+advisers[adviserOf(t.c,j,t.desk)][0]}<br><small>Podés tocar otra antes de firmar.</small></span>${btn(t.desk?'Firmar las cuentas':'Firmar la medida','commit()')}`;
 box.scrollTop=0
}
