const fmt=n=>n.toLocaleString('es-AR',{maximumFractionDigits:2});
const signed=n=>(n>0?'+':'')+fmt(n);
const items=[['cash','Caja del Tesoro',''],['debt','Deuda pública',''],['fx','Reservas BCRA',' USD'],['rate','Inflación anual','%']];
function dashboard(m,prev){
 return `<div class="cashgrid">${items.map(([key,title,unit])=>`<div>${title}<strong>${fmt(m[key])}${unit}</strong>${prev?signed(round(m[key]-prev[key]))+(key==='rate'?' pp':'')+' en el año':'Saldo inicial'}</div>`).join('')}</div>
 <div class="units">Caja y deuda en billones de pesos constantes · Límite de crédito ${debtLimit} · Reservas en miles de millones de dólares, críticas por debajo de ${lowReserves} · Valores ficticios</div>`
}
// ¿La mejora se sostiene? Misma vara para todos: inflación no mayor que la recibida, crédito disponible y reservas fuera de la zona crítica.
function stability(m){
 const ok=steady(m),why=[m.rate>rateCap()?'inflación de '+fmt(m.rate)+' %, mayor que el '+rateCap()+' %'+(rateCap()===initialBudget.rate?' recibido':' tolerado'):'',m.debt>=debtLimit?'deuda en el límite de '+debtLimit:'',m.fx<lowReserves?'reservas de '+fmt(m.fx)+', por debajo de '+lowReserves:''].filter(Boolean);
 return `<div class="units"><b class="${ok?'pos':'neg'}">${ok?'✓ Precios, deuda y reservas bajo control':'✗ Mejora en riesgo'}</b> · ${ok?'Inflación '+fmt(m.rate)+' % · Deuda '+fmt(m.debt)+' de '+debtLimit+' · Reservas '+fmt(m.fx):'Hay '+why.join(why.length>2?', ':' y ')+'.'}</div>`
}
const amount=n=>n<0?'cuesta '+fmt(-n):n>0?'aporta '+fmt(n):'no mueve las cuentas';
// Puente entre las dos firmas: cómo llega al presupuesto lo firmado en la calle, antes de decidir las cuentas.
function bridge(i,m){
 const ev=macro[i][2]||{};
 return `<div class="bridge"><b>Lo que llega de la calle</b>
 <div>Firmaste «${chapters[m.c][2][path[i]][0]}» La calle ${amount(m.street)}${m.street?' billones':''} este año${i>=2?', contando la medida de hace dos años':''}.</div>
 <div>Los intereses de la deuda se llevan ${fmt(m.interest)}, a una tasa de ${fmt(m.cost)} %.${m.growth?' El empleo '+(m.growth>0?'suma ':'resta ')+fmt(Math.abs(m.growth))+' de recaudación.':''}${ev.f?' El problema del año '+amount(ev.f)+'.':''}${m.desk-(ev.f||0)?' Una decisión de cuentas de hace dos años '+amount(m.desk-(ev.f||0))+'.':''}</div>
 ${m.deval?'<div><b class="neg">Reservas críticas.</b> Empezaste el año con menos de '+lowReserves+' y el peso se devalúa: 3 puntos más de inflación.</div>':''}
 <div><b>Antes de tu segunda firma, el año cierra con ${m.balance<0?'un déficit':'un superávit'} de ${fmt(Math.abs(m.balance))}${m.pay?' y vence capital por '+fmt(m.pay):''}.</b></div></div>`
}
function ledger(m){
 if(m.balance===undefined)return '';
 const uses=[['Ahorro en caja',m.save],['Caja utilizada',m.draw],['Nuevo préstamo',m.loan],['Emisión',m.print],['Impuestos extra',m.tax]];
 return `<div class="ledger"><b>${m.balance<0?'Déficit':'Superávit'} antes de financiar · ${fmt(Math.abs(m.balance))}</b><br>Ingresos ${m.revenue} − gasto base 88 + la calle (${signed(m.street)}) + las cuentas (${signed(m.desk)}) − intereses ${fmt(m.interest)} al ${fmt(m.cost)} % = ${fmt(m.balance)}.
 ${m.pay?'Además, se cancela capital por '+fmt(m.pay)+'.':''}
 <div>${uses.filter(x=>x[1]).map(([k,n])=>k+' · <b>'+fmt(n)+'</b>').join(' / ')||'Sin fondos adicionales'}${m.swap?' / Deuda '+(m.swap>0?'tomada':'quitada')+' sin pasar por la caja · <b>'+fmt(Math.abs(m.swap))+'</b>':''}</div>
 ${m.forced?'<div><b class="neg">Sin crédito disponible.</b> La deuda llegó al límite de '+debtLimit+' y '+fmt(m.forced)+' se cubrieron con emisión.</div>':''}
 <div>Intereses del próximo año · <b>${fmt(round(m.debt*creditRate(m.debt)/100))}</b>, a una tasa de ${fmt(creditRate(m.debt))} %.</div>
 <div>Inflación · ${fmt(round(m.rate-m.pressure-m.shock))} % de base ${signed(m.shock)} pp por shocks y decisiones + ${fmt(m.pressure)} pp por emisión.${m.held?' Se postergan '+m.held+' pp de aumentos por dos años.':''}${m.back?' Incluye '+m.back+' pp de aumentos postergados hace dos años.':''}${m.deval?' Incluye 3 pp por devaluación con reservas críticas.':''}${m.anchor?' Las reservas holgadas restan 1 pp.':''}</div>
 <div>La canasta inicial de $100 cuesta <b>$${fmt(m.price)}</b>. Precios e impuestos extra restan ${m.hit} puntos al poder de compra este año.</div>
 <div>Flujo neto de divisas · ${signed(m.fxFlow)} mil millones de USD${m.flight?', con '+m.flight+' que se van al dólar por la inflación':''}.</div></div>`
}
function method(){
 return `<details><summary>¿De dónde salen las cifras?</summary><div class="ledger">Modelo didáctico sin calibración. Cada año tiene dos firmas. La de la calle resuelve un problema del barrio y la de las cuentas, uno del presupuesto. Cada punto fiscal de cualquiera de las dos equivale a un billón de pesos constantes de ahorro (+) o costo (−) y mueve el índice de margen fiscal.
 <br><br>La recaudación base es 100 y suma un billón por cada 5 puntos de empleo por encima del inicial, o lo resta por cada 5 por debajo. La tasa de la deuda es 4 % con la deuda heredada, sube un punto cada 30 billones por encima y baja un punto cada 30 por debajo, con piso de 3 %. Hay un límite de crédito de ${debtLimit}, un 20 % sobre la deuda heredada: pasado ese punto nadie presta y el faltante se cubre con emisión, sea cual sea la medida. Si la postura no indica otra cosa, el faltante se cubre con caja y después con deuda, y el excedente se guarda en caja.
 <br><br>Las reservas del BCRA varían por los flujos externos de cada medida, por las posturas sobre el dólar y por la capacidad exportadora. Con inflación por encima de 10 %, el ahorro se va al dólar: mil millones menos por cada 5 puntos. Si el año empieza con reservas por debajo de ${lowReserves}, el peso se devalúa y la inflación suma 3 puntos. Si empieza con ${highReserves} o más, resta 1.
 <br><br>Inflación anual (%) = 2 + 0,6 × inflación anterior + shocks y decisiones del año + 0,8 × emisión por encima de la capacidad de absorción. Se absorben 2 billones si el empleo anterior está debajo de 55 y 0 en otro caso. Congelar tarifas o acordar precios máximos evita puntos hoy y los devuelve dos años después: posterga, no elimina. El juego omite otros canales inflacionarios. Los coeficientes son supuestos, no pronósticos.
 <br><br>El poder de compra pierde un punto por cada 3 puntos de inflación sobre 8 %, más 0,55 por billón de impuestos extra, redondeando la suma.
 <br><br>Los índices tienen rendimiento decreciente: por encima de 50, cada mejora rinde en proporción al margen que queda hasta 100. Las pérdidas se aplican completas. La oferta educativa pierde un punto por cada condición presente al inicio del año (oferta por encima de 55, margen fiscal inferior a 25 o servicios inferiores a 40). No se infiere aprendizaje ni un beneficio automático en productividad. Desde el año 11, productividad previa desde 65 suma un punto a exportaciones y debajo de 40 resta uno. Cada diez puntos completos de exportaciones por encima o debajo de 50 suman o restan mil millones de USD a las reservas al año siguiente. El saldo mínimo es cero.</div></details>`
}
// Vista previa del cierre del año con la postura elegida, antes de la segunda firma.
function closing(k){
 const i=plan.length,prev=simulate(path.slice(0,i),plan),after=simulate(path,plan+k),m=after.money;
 const uses=[['caja',m.draw],['deuda',m.loan],['emisión',m.print],['impuestos',m.tax]].filter(x=>x[1]).map(([n,v])=>fmt(v)+' con '+n);
 return `<section class="finance"><small>Así cierra el año ${i+1}</small>${dashboard(m,prev.money)}
 <div class="units">${m.need?'Faltan '+fmt(m.need)+': '+uses.join(', ')+'.':'Sobran '+fmt(m.save)+', que van a la caja.'}${m.forced?' <b class="neg">La deuda tocó el límite y el resto se emite.</b>':''} Satisfacción al cierre ${happiness(after.state)}/100.</div>
 <details class="budget"><summary>Ver presupuesto</summary>${ledger(m)}${method()}</details></section>`
}
function historyTable(sim){
 return `<details><summary>Veinte años de cuentas públicas</summary><div class="scroll"><table><tr><th>Año</th><th>Caja</th><th>Deuda</th><th>Reservas</th><th>Inflación</th></tr>${[initialBudget,...sim.log.map(s=>s.money)].map((m,i)=>'<tr><td>'+i+'</td>'+items.map(([key,,u])=>'<td>'+fmt(m[key])+(u==='%'?u:'')+'</td>').join('')+'</tr>').join('')}</table></div><div class="units">Billones de pesos constantes · Reservas en miles de millones de USD</div></details>`
}
