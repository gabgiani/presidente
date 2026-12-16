const profiles=['Milei','Kicillof','Pragmáticos'],colors=['#7453a5','#1479a3','#9d541c'];
let year=20,play=null,comparing=false;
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
function compare(y=20){document.body.className='shell view-compare';if(history.state?.v!=='compare')history.pushState({v:'compare'},'',location.pathname+location.search);stopTour();halt();comparing=true;year=y;showComparison();scrollTo(0,0);land(true)}
function scrub(y){halt();year=y;showComparison()}
function autoplay(){
 if(play){halt();showComparison();return}
 if(year===20)year=0;
 play=setInterval(()=>{year++;if(year===20)halt();showComparison()},1400);showComparison()
}
function showComparison(){
 const sims=automatic(), series=sims.map(s=>[base,...s.log.map(x=>x.state)]), values=series.map(a=>a[year]),money=sims.map(s=>s.log[year-1]?.money||initialBudget);
 const x=i=>33+i*20, y=v=>148-v*1.37;
 const score=a=>metric<0?happiness(a):a[metric];
 const line=series.map(a=>a.map(score));
 const grid=[0,20,40,60,80,100].map(v=>`<path stroke="#d9e2e0" d="M30 ${y(v)}H442"/><text x="3" y="${y(v)+4}">${v}</text>`).join('');
 const trace=line.map((a,j)=>`<polyline stroke="${colors[j]}" stroke-width="3" stroke-linejoin="round" fill="none" points="${a.slice(0,year+1).map((v,i)=>x(i)+','+y(v)).join(' ')}"/><circle cx="${x(year)}" cy="${y(a[year])}" r="4" fill="${colors[j]}"/>`).join('');
 const period=`<div class="period"><button aria-label="Año anterior" onclick="scrub(year-1)" ${!year?'disabled':''}>−</button><input aria-label="Año" type="range" min="0" max="20" value="${year}" onchange="scrub(+this.value)"><button aria-label="Año siguiente" onclick="scrub(year+1)" ${year===20?'disabled':''}>+</button></div><div class="years">${[0,5,10,15,20].map(i=>`<button class="${i===year?'now':''}" onclick="scrub(${i})">${i||'Inicio'}</button>`).join('')}</div>`;
 const now=year?'Año '+year+' · Las cuentas · '+macro[year-1][0]:'Punto de partida';
 const head=`<tr><th>Sobre 100</th>${profiles.map((p,j)=>`<th style="color:${colors[j]}">${p}</th>`).join('')}</tr>`;
 app.innerHTML=`<section class="compare">
 <div class="labbar"><button class="return" onclick="leave()">← Volver</button><h2>Veinte años de gobierno</h2><div class="labintro"><button onclick="lab(3)">Combinación de medidas →</button><button onclick="lab(0)">PISA y Aprender →</button></div></div>
 <div class="units">Tres escenarios ficticios sin valor predictivo · Cada gabinete sigue su guion frente a los problemas que le traen sus resultados · Tu partida queda intacta</div>
 ${panes('compare',[
  ['Gráfico',`<div class="cols"><section class="sheet"><div class="row"><select aria-label="Indicador del gráfico" onchange="metric=+this.value;scrub(year)">${['Satisfacción general',...labels].map((l,k)=>`<option value="${k-1}" ${metric===k-1?'selected':''}>${l}</option>`).join('')}</select><button class="run" onclick="autoplay()">${play?'Ⅱ Pausar':'▶ Reproducir'}</button></div>
 <div class="trio">${values.map((a,j)=>`<div style="color:${colors[j]}"><b>${profiles[j]}</b><strong>${face(score(a))}${score(a)}</strong><span>${sign(score(a)-score(base))} pts</span><br><span class="${steady(money[j])?'pos':'neg'}">${steady(money[j])?'✓':'✗'} ${money[j].rate>initialBudget.rate||steady(money[j])?'Inflación '+fmt(money[j].rate)+' %':money[j].debt>=debtLimit?'Deuda en el límite':'Reservas críticas'}</span></div>`).join('')}</div>
 ${period}<b>${now}</b></section>
 <section class="sheet"><svg class="plot" viewBox="0 0 452 170" role="img" aria-label="Evolución anual · ${labels[metric]||"Satisfacción general"} sobre 100">${grid}${trace}${series[0].map((_,i)=>i%2?'':`<text x="${x(i)}" y="163" text-anchor="middle">${i}</text>`).join('')}</svg></section></div>`],
  ['Medidas del año',`<section class="sheet"><b>${now}</b>${period}
 ${year?teams.map((t,j)=>{const c=sims[j].agenda[year-1];return `<div class="measure"><b style="color:${colors[j]}">${profiles[j]}</b> <i>${chapters[c][0]}.</i> ${chapters[c][2][sims[j].path[year-1]][0]} ${macro[year-1][3][t[3][year-1]][0]}</div>`}).join('')+'<div class="muted">A cada gobierno le llega el problema de la calle que piden sus propios indicadores.</div>':'Los tres gobiernos reciben el mismo país.'}</section>`],
  [`${year===20?'Informe final':'Informe'} · Año ${year}`,`<div class="cols"><section class="sheet"><table class="moods">${head}
 <tr><th><button class="kselect" onclick="metric=-1;showPane('compare',0);scrub(year)">Satisfacción</button></th>${values.map(a=>'<td>'+face(happiness(a))+'<b>'+happiness(a)+'</b></td>').join('')}</tr>
 ${shortLabels.map((l,k)=>`<tr><th><button class="kselect" onclick="metric=${k};showPane('compare',0);scrub(year)">${l}</button></th>${values.map((a,j)=>`<td>${face(a[k])}<b>${a[k]}</b></td>`).join('')}</tr>`).join('')}</table></section>
 <section class="sheet"><table class="moods">${head.replace('Sobre 100','Las cuentas')}
 ${items.map(([k,l,u])=>`<tr><td>${l}</td>${money.map(m=>'<td>'+fmt(m[k])+(u==='%'?'%':'')+'</td>').join('')}</tr>`).join('')}
 <tr><td><b>¿Mejora sostenible?</b></td>${money.map(m=>'<td><b class="'+(steady(m)?'pos':'neg')+'">'+(steady(m)?'✓ Sí':'✗ No')+'</b></td>').join('')}</tr></table>
 <div class="units">Caja y deuda en billones de pesos constantes · Reservas en miles de millones de USD. La mejora cuenta como sostenible si la inflación no supera el ${rateCap()} %${rateCap()===initialBudget.rate?' recibido':' tolerado'}, la deuda queda por debajo del límite de ${debtLimit} y las reservas no bajan de ${lowReserves}. La misma vara se aplica a los tres perfiles.</div></section></div>`],
  ['Las 40 firmas',byFive('signs',(a,b)=>`<div class="three">${teams.map((t,j)=>`<section class="sheet"><h4 style="color:${colors[j]}">${profiles[j]}</h4><ol class="signs" start="${a+1}">${[...sims[j].path].slice(a,b).map((n,k)=>{const i=a+k;return '<li><i>'+chapters[sims[j].agenda[i]][0]+'.</i> '+chapters[sims[j].agenda[i]][2][n][0]+' '+macro[i][3][t[3][i]][0]+'</li>'}).join('')}</ol></section>`).join('')}</div>`)],
  ['Cómo se calcula',`<section class="sheet twocol">${(rubric+method()).replaceAll('<details','<details open')}</section>`]])}</section>`;
}
