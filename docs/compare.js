const profiles=['Milei','Kicillof','Pragmáticos'],colors=['#7453a5','#1479a3','#9d541c'];
let year=20,rule=0,play=null,comparing=false;
const shortLabels=labels;let metric=-1;
function face(v){
 const mood=v>=60?2:v>=40?1:0;
 return `<svg class="face" viewBox="0 0 32 32" role="img" aria-label="${['Baja','Media','Alta'][mood]}"><circle cx="16" cy="16" r="15" fill="${['#ffac97','#ffdb83','#90dfb7'][mood]}"/><g fill="#18364a"><circle cx="11" cy="13" r="1.7"/><circle cx="21" cy="13" r="1.7"/></g><path d="M10 21 Q16 ${[14,21,28][mood]} 22 21" fill="none" stroke="#18364a" stroke-width="2.2" stroke-linecap="round"/></svg>`
}
function gauge(v,old){
 return `<div class="gauge"><div style="--pct:${v}%">${face(v)}</div><section>Satisfacción general<strong>${v}<i>/100</i> <em>${sign(v-old)} pts</em></strong></section></div>`
}
function bars(state,d){
 return '<div class="scores">'+state.map((v,k)=>`<button onclick="seek(cursor,${k})">${face(v)}<span>${shortLabels[k]}</span><span class="track"><i style="width:${v}%"></i></span><b>${v}</b><em class="${d[k]>0?'pos':d[k]<0?'neg':''}">${sign(d[k])}</em></button>`).join('')+'</div>'
}
const rubric='<details><summary>Cómo se calcula la satisfacción</summary>Promedio redondeado de los ocho índices del barrio. Seguridad pesa doble y los otros siete pesan lo mismo entre sí. La oferta educativa representa recursos y cobertura, sin estimar el aprendizaje. Exportaciones mide capacidad de vender al exterior, no dólares facturados. Baja de 0 a 39, media de 40 a 59 y alta desde 60. Es un indicador ficticio del juego. Las caras del mapa muestran el cambio anual y las de las barras muestran el nivel alcanzado.</details>';
function halt(){clearInterval(play);play=null}
function compare(y=20){if(location.hash.startsWith('#estudio-'))history.replaceState(null,'',location.pathname+location.search);stopTour();halt();comparing=true;year=y;showComparison();scrollTo(0,0)}
function scrub(y){halt();year=y;showComparison()}
function autoplay(){
 if(play){halt();showComparison();return}
 if(year===20)year=0;
 play=setInterval(()=>{year++;if(year===20)halt();showComparison()},1400);showComparison()
}
function showComparison(){
 const sims=automatic(rule), series=sims.map(s=>[base,...s.log.map(x=>x.state)]), values=series.map(a=>a[year]),money=sims.map(s=>s.log[year-1]?.money||initialBudget);
 const x=i=>33+i*20, y=v=>148-v*1.37;
 const score=a=>metric<0?happiness(a):a[metric];
 const line=series.map(a=>a.map(score));
 const grid=[0,20,40,60,80,100].map(v=>`<path stroke="#d9e2e0" d="M30 ${y(v)}H442"/><text x="3" y="${y(v)+4}">${v}</text>`).join('');
 const trace=line.map((a,j)=>`<polyline stroke="${colors[j]}" stroke-width="3" stroke-linejoin="round" fill="none" points="${a.slice(0,year+1).map((v,i)=>x(i)+','+y(v)).join(' ')}"/><circle cx="${x(year)}" cy="${y(a[year])}" r="4" fill="${colors[j]}"/>`).join('');
 app.innerHTML=`<section class="compare">
 <div class="row"><button class="return" onclick="render()">← ${path?'Volver a mi partida':'Volver'}</button><label>Financiar con <select onchange="rule=+this.value;scrub(year)">${funding.map((f,i)=>`<option value="${i}" ${rule===i?'selected':''}>${i===2?'Caja y luego deuda':f}</option>`).join('')}</select></label></div>
 <h2>Veinte años de gobierno</h2><div class="labintro"><button onclick="lab(3)">Ver combinación de medidas →</button><button onclick="lab(0)">Aprendizaje real · PISA y Aprender →</button></div>
 <div class="units">Tres escenarios ficticios sin valor predictivo · Misma financiación para todos · Tu partida queda intacta</div>
 <div class="split">
 <section class="sheet"><div class="row"><select aria-label="Indicador del gráfico" onchange="metric=+this.value;scrub(year)">${['Satisfacción general',...labels].map((l,k)=>`<option value="${k-1}" ${metric===k-1?'selected':''}>${l}</option>`).join('')}</select><button class="run" onclick="autoplay()">${play?'Ⅱ Pausar':'▶ Reproducir'}</button></div>
 <div class="trio">${values.map((a,j)=>`<div style="color:${colors[j]}"><b>${profiles[j]}</b><strong>${face(score(a))}${score(a)}</strong><span>${sign(score(a)-score(base))} pts</span><br><span class="${steady(money[j])?'pos':'neg'}">${steady(money[j])?'✓':'✗'} ${money[j].rate>initialBudget.rate||steady(money[j])?'Inflación '+fmt(money[j].rate)+' %':'Deuda en el límite'}</span></div>`).join('')}</div>
 <svg class="plot" viewBox="0 0 452 170" role="img" aria-label="Evolución anual · ${labels[metric]||"Satisfacción general"} sobre 100">${grid}${trace}${series[0].map((_,i)=>i%2?'':`<text x="${x(i)}" y="163" text-anchor="middle">${i}</text>`).join('')}</svg>
 <div class="period"><button aria-label="Año anterior" onclick="scrub(year-1)" ${!year?'disabled':''}>−</button><input aria-label="Año" type="range" min="0" max="20" value="${year}" onchange="scrub(+this.value)"><button aria-label="Año siguiente" onclick="scrub(year+1)" ${year===20?'disabled':''}>+</button></div><div class="years">${[0,5,10,15,20].map(i=>`<button class="${i===year?'now':''}" onclick="scrub(${i})">${i||'Inicio'}</button>`).join('')}</div>
 <div class="row"><b>${year?'Año '+year+' · '+chapters[year-1][0]:'Punto de partida'}</b>${year<20?'<button class="return" onclick="scrub(20)">Año 20 →</button>':''}</div>
 ${year?teams.map((t,j)=>`<div class="measure"><b style="color:${colors[j]}">${profiles[j]}</b> ${chapters[year-1][2][t[2][year-1]][0]}</div>`).join(''):'Los tres gobiernos reciben el mismo país.'}</section>
 <section class="sheet"><h3>${year===20?'Informe final':'Informe'} · Año ${year}</h3>
 <table class="moods"><tr><th>Sobre 100</th>${profiles.map((p,j)=>`<th style="color:${colors[j]}">${p}</th>`).join('')}</tr>
 <tr><th><button class="kselect" onclick="metric=-1;scrub(year)">Satisfacción</button></th>${values.map(a=>'<td>'+face(happiness(a))+'<b>'+happiness(a)+'</b></td>').join('')}</tr>
 ${shortLabels.map((l,k)=>`<tr><th><button class="kselect" onclick="metric=${k};scrub(year)">${l}</button></th>${values.map((a,j)=>`<td>${face(a[k])}<b>${a[k]}</b><div class="track"><i style="background:${colors[j]};width:${a[k]}%"></i></div></td>`).join('')}</tr>`).join('')}
 ${items.map(([k,l,u])=>`<tr><td>${l}</td>${money.map(m=>'<td>'+fmt(m[k])+(u==='%'?'%':'')+'</td>').join('')}</tr>`).join('')}
 <tr><td><b>¿Mejora sostenible?</b></td>${money.map(m=>'<td><b class="'+(steady(m)?'pos':'neg')+'">'+(steady(m)?'✓ Sí':'✗ No')+'</b></td>').join('')}</tr></table>
 <div class="units">Caja y deuda en billones de pesos constantes · Reservas en miles de millones de USD. La mejora cuenta como sostenible si la inflación no supera el ${initialBudget.rate} % recibido y la deuda queda por debajo del límite de ${debtLimit}. La misma vara se aplica a los tres perfiles.</div>
 ${rubric}<details><summary>Las 20 medidas de cada perfil</summary>${teams.map((t,j)=>`<h4>${profiles[j]} · ${t[0]}</h4><ol>${[...t[2]].map((n,i)=>'<li>'+chapters[i][2][n][0]+'</li>').join('')}</ol>`).join('')}</details>${method()}</section></div></section>`;
}
