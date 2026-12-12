const fmt=n=>n.toLocaleString('es-AR',{maximumFractionDigits:2});
const signed=n=>(n>0?'+':'')+fmt(n);
const items=[['cash','Caja del Tesoro',''],['debt','Deuda pública',''],['fx','Reservas BCRA',' USD'],['rate','Inflación anual','%']];
function dashboard(m,prev){
 return `<div class="cashgrid">${items.map(([key,title,unit])=>`<div>${title}<strong>${fmt(m[key])}${unit}</strong>${prev?signed(round(m[key]-prev[key]))+(key==='rate'?' pp':'')+' en el año':'Saldo inicial'}</div>`).join('')}</div>
 <div class="units">Caja y deuda en billones de pesos constantes · Límite de crédito ${debtLimit} · Reservas en miles de millones de dólares · Valores ficticios</div>`
}
// ¿La mejora se sostiene? Misma vara para todos: inflación no mayor que la recibida y crédito disponible.
function stability(m){
 const ok=steady(m),why=[m.rate>initialBudget.rate?'inflación de '+fmt(m.rate)+' %, mayor que el '+initialBudget.rate+' % recibido':'',m.debt>=debtLimit?'deuda en el límite de '+debtLimit:''].filter(Boolean).join(' y ');
 return `<div class="units"><b class="${ok?'pos':'neg'}">${ok?'✓ Precios y deuda bajo control':'✗ Mejora en riesgo'}</b> · ${ok?'Inflación '+fmt(m.rate)+' % · Deuda '+fmt(m.debt)+' de '+debtLimit:'Hay '+why+'.'}</div>`
}
function ledger(m){
 if(!m.need&&!m.save&&m.balance===undefined)return '';
 const uses=[['Ahorro en caja',m.save],['Caja utilizada',m.draw],['Nuevo préstamo',m.loan],['Emisión',m.print],['Impuestos extra',m.tax]];
 return `<div class="ledger"><b>${m.balance<0?'Déficit':'Superávit'} antes de financiar · ${fmt(Math.abs(m.balance))}</b><br>Ingresos ${m.revenue} − gasto base 88 + impacto fiscal (${signed(m.fiscal)}) − intereses ${fmt(m.interest)} = ${fmt(m.balance)}.
 ${m.pay?'Además, vence capital por '+fmt(m.pay)+'.':''}
 <div>${uses.filter(x=>x[1]).map(([k,n])=>k+' · <b>'+fmt(n)+'</b>').join(' / ')||'Sin fondos adicionales'}</div>
 ${m.forced?'<div><b class="neg">Sin crédito disponible.</b> La deuda llegó al límite de '+debtLimit+' y '+fmt(m.forced)+' se cubrieron con emisión.</div>':''}
 <div>Intereses del próximo año · <b>${fmt(round(m.debt*.04))}</b></div>
 <div>Inflación · ${fmt(round(m.rate-m.pressure-m.shock))} % de base + ${m.shock} pp por shocks + ${fmt(m.pressure)} pp por emisión.${m.held?' El congelamiento posterga '+m.held+' pp de aumentos por dos años.':''}${m.back?' Incluye '+m.back+' pp de aumentos postergados hace dos años.':''}</div>
 <div>La canasta inicial de $100 cuesta <b>$${fmt(m.price)}</b>. Precios e impuestos extra restan ${m.hit} puntos al poder de compra este año.</div>
 <div>Flujo neto de divisas · ${signed(m.fxFlow)} mil millones de USD.</div></div>`
}
function method(){
 return `<details><summary>¿De dónde salen las cifras?</summary><div class="ledger">Modelo didáctico sin calibración. Cada punto fiscal directo o diferido equivale a un billón de pesos constantes de ahorro (+) o costo (−). La recaudación base sube de 100 a 101 con empleo desde 60. La deuda interna paga 4 % real sobre el saldo inicial de cada año. Hay un límite de crédito de ${debtLimit}, un 20 % sobre la deuda heredada: pasado ese punto nadie presta y el faltante se cubre con emisión, sea cual sea la medida. Se paga el capital previsto y se guarda el excedente en caja. El margen fiscal del barrio es un índice de decisiones, no el saldo de caja.
 <br><br>Los siete índices tienen rendimiento decreciente: por encima de 50, cada mejora rinde en proporción al margen que queda hasta 100. Las pérdidas se aplican completas. La oferta educativa pierde un punto por cada condición presente al inicio del año (oferta por encima de 55, margen fiscal inferior a 25 o servicios inferiores a 40). No se infiere aprendizaje ni un beneficio automático en productividad. Desde el año 11, productividad previa desde 65 suma un punto a exportaciones y debajo de 40 resta uno. Cada diez puntos completos de exportaciones por encima o debajo de 50 suman o restan mil millones de USD a las reservas al año siguiente. El saldo mínimo es cero.<br><br>Las reservas del BCRA varían por flujos externos asignados a cada escenario, como compras importadas o exportaciones. No se usan para pagar subsidios. La emisión se modela como transferencia monetaria sin deuda adicional con terceros.
 <br><br>Inflación anual (%) = 2 + 0,6 × inflación anterior + shock de energía (2 en el año 2) o sequía (3 en el 5) + 0,8 × emisión por encima de la capacidad de absorción. Se absorben 2 billones si el empleo anterior está debajo de 55 y 0 en otro caso. Congelar las tarifas en el año 2 evita ese shock de 2 puntos y lo traslada al año 4: lo posterga, no lo elimina. El juego omite otros canales inflacionarios. Los coeficientes son supuestos, no pronósticos.
 <br><br>El poder de compra pierde un punto por cada 3 puntos de inflación sobre 8 %, más 0,55 por billón de impuestos extra, redondeando la suma. Los intereses altos dejan menos dinero disponible el año siguiente.</div></details>`
}
function offer(){
 const opts=funding.map((_,k)=>simulate(path+pick,plan+k));
 const m=opts[0].money;
 const ready=!m.need||fund>=0;
 const selected=opts[Math.max(0,fund)];
 const area=document.querySelector('#confirm');
 area.hidden=false;
 area.innerHTML=`<section class="finance"><small>Presupuesto · Año ${path.length+1}</small>
 <h3>${m.need?'¿Cómo cubrís '+fmt(m.need)+' billones?':'Presupuesto cubierto'}</h3>
 <div class="units">En pesos constantes · ${m.balance<0?'Déficit':'Superávit'} de ${fmt(Math.abs(m.balance))}${m.pay?' y pago de capital de '+m.pay:''}. ${m.need?'Elegí una vía para ver el cierre.':'El sobrante se guarda en caja.'}</div>
 ${m.need?opts.map(({money:a,state},k)=>`<button class="fund ${fund===k?'active':''}" onclick="fund=${k};offer()" aria-pressed="${fund===k}" ${k===2&&!a.draw?'disabled':''}><b>${funding[k]}</b> · ${[ (a.loan?'Pedir prestado '+fmt(a.loan):'Sin crédito')+(a.forced?' · emitir '+fmt(a.forced)+' por el límite de deuda':''),'Emitir '+fmt(a.print),a.draw?'Usar '+fmt(a.draw)+(a.loan?' y pedir '+fmt(a.loan)+' prestado':'')+(a.forced?' · emitir '+fmt(a.forced)+' por el límite de deuda':''):'Agotada','Recaudar '+fmt(a.tax)+' más'][k]}<br>Deuda ${fmt(a.debt)} · Inflación ${fmt(a.rate)} % · Compra ${state[1]}/100</button>`).join(''):''}
 ${ready?btn('Firmar la medida','commit()')+'<details><summary>Ver presupuesto</summary>'+dashboard(selected.money,simulate(path,plan).money)+ledger(selected.money)+method()+'</details>':''}</section>`;
}
function historyTable(sim){
 return `<details><summary>Veinte años de cuentas públicas</summary><div class="scroll"><table><tr><th>Año</th><th>Caja</th><th>Deuda</th><th>Reservas</th><th>Inflación</th></tr>${[initialBudget,...sim.log.map(s=>s.money)].map((m,i)=>'<tr><td>'+i+'</td>'+items.map(([key,,u])=>'<td>'+fmt(m[key])+(u==='%'?u:'')+'</td>').join('')+'</tr>').join('')}</table></div><div class="units">Billones de pesos constantes · Reservas en miles de millones de USD</div></details>`
}
