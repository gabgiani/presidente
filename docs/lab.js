let database,study,seriesKey='BM',stress=1,financeRule=2,page=0;
const tabs=['Historia','Argentina','Otros países','Combinación'];
const link=(url,label)=>`<a href="${url}" target="_blank" rel="noopener">${label} ↗</a>`;
const table=(head,rows)=>'<div class="scroll"><table><thead><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const f=x=>x==null?'—':fmt(round(x));
async function lab(n=0){
 halt();stopTour();page=n;location.hash='estudio-'+n;
 if(!database){
 app.innerHTML='<div class="panel">Abriendo datos…</div>';
 try{
 const [db,st]=await Promise.all(['argentina','results'].map(key=>fetch(key+'.json?v=06').then(a=>a.json())));
 database=db;study=st;
 }catch{app.innerHTML='<div class="panel">No se pudieron cargar los datos. <button onclick="lab(page)">Reintentar</button> <button onclick="render()">Volver</button></div>';return}
 }
 drawLab();scrollTo(0,0)
}
function drawLab(){
 app.innerHTML=`<section class="lab"><div class="row"><button class="return" onclick="render()">← Volver al juego</button><a href="https://github.com/gabgiani/presidente" target="_blank" rel="noopener">Datos y código ↗</a></div>
 <div class="labTabs">${tabs.map((t,i)=>`<button class="${i===page?'now':''}" onclick="lab(${i})">${t}</button>`).join('')}</div>
 ${[historyView,argView,worldView,mixView][page]()}</section>`
}
function historyView(){
 const db=database.series,s=db[seriesKey],a=Object.entries(s.data),v=Object.values(s.data),lo=Math.min(...v),hi=Math.max(...v);
 const xx=k=>58+(k-1983)*12,yy=d=>164-135*(d-lo)/(hi-lo||1);
 const svg=[lo,(hi+lo)/2,hi].map(d=>`<path stroke="#cadad7" d="M58 ${yy(d)}H562"/><text x="51" y="${yy(d)+4}" text-anchor="end">${f(d)}</text>`).join('')+
 [1983,1990,2000,2010,2020,2025].map(k=>`<text x="${xx(k)}" y="187" text-anchor="middle">${k}</text>`).join('')+
 a.map(([k,d],i)=>`${i&&k-a[i-1][0]===1?'<line stroke="#20796c" stroke-width="2.5" x1="'+xx(k-1)+'" y1="'+yy(a[i-1][1])+'" x2="'+xx(k)+'" y2="'+yy(d)+'"/>':''}<circle fill="#13677a" cx="${xx(k)}" cy="${yy(d)}" r="${a.length<10?5:3}"><title>${k} · ${f(d)}</title></circle>`).join('');
 return `<h2>Argentina desde 1983</h2><div class="units">32 series · 871 observaciones · Último año completo 2025. Los vacíos quedan sin completar.</div>
 <div class="split"><section class="sheet"><select aria-label="Serie histórica" onchange="seriesKey=this.value;drawLab()">${Object.entries(db).map(([k,d])=>`<option value="${k}" ${k===seriesKey?'selected':''}>${d.name}</option>`).join('')}</select>
 <b>${s.unit}</b>
 <svg class="hist" viewBox="0 0 590 198" aria-label="${s.name}" role="img">${svg}</svg>
 <div class="row"><b>${a[0][0]} · ${f(v[0])}</b><span>${a.length} datos</span><b>${a.at(-1)[0]} · ${f(v.at(-1))}</b></div>
 <div class="muted">${s.note}</div>${link(s.url,s.src)}
 <details><summary>Ver todos los años</summary>${table(['Año','Valor'],Array.from({length:43},(_,i)=>[1983+i,f(s.data[1983+i])]))}</details>
 <a href="argentina.json" download>Descargar la base JSON</a> · <a href="series.csv" download>CSV</a></section>
 <section class="sheet"><small>Aprendizaje observado</small><h3>¿Qué pasó en secundaria?</h3>
 Por debajo del nivel básico en Matemática. Menos es mejor.
 ${table(['Jurisdicción',2019,2022,2024,'Cambio'],[['Argentina','42,8 %','52,1 %','54,3 %','+11,5 pp'],['Pcia. de Buenos Aires','41,6 %','52,7 %','55,2 %','+13,6 pp']])}
 <div class="call">La provincia empeoró 2,1 puntos porcentuales más que el total nacional. Ese total incluye a la provincia.</div>
 La pandemia, la composición de quienes llegaron al último año y las condiciones sociales limitan la comparación. La diferencia no identifica el efecto del gobernador.
 <div class="muted">${link(db.BM.url,'Aprender 2024 · págs. 19–20')}</div>
 <details open><summary>Gasto, cobertura y aprendizaje</summary>El presupuesto indica recursos. La matrícula indica participación. Aprender y PISA evalúan habilidades en poblaciones distintas. En el juego, la oferta educativa describe capacidad disponible. No hay una conversión validada a aprendizaje.</details>
 <details><summary>Etapas presidenciales desde 1983</summary>Alfonsín 1983–89 · Menem 1989–99 · De la Rúa 1999–2001 · transición de 2001 (Puerta, Rodríguez Saá y Camaño) · Duhalde 2002–03 · Néstor Kirchner 2003–07 · Cristina Fernández de Kirchner 2007–15 · Macri 2015–19 · Alberto Fernández 2019–23 · Milei desde diciembre de 2023. Los años de relevo combinan gestiones.</details></section></div>`
}
let cutoff=3;
function pressureView(){
 const rows=study.historical.obs,balances=database.series.GGXCNL_NGDP.data;
 const count=a=>a.filter(o=>o.joint).length+' de '+a.length;
 return `<details open><summary>¿Y si el país ya venía con déficit?</summary><label>Déficit previo · % del PIB<select onchange="cutoff=+this.value;drawLab()">${[1,2,3,4,5].map(n=>`<option value="${n}" ${cutoff===n?'selected':''}>Desde ${n} %</option>`).join('')}</select></label>
 ${table(['Punto de partida','Mejoró saldo','Resto','Total'],[true,false].map(high=>{
 const group=rows.filter(o=>(balances[o.y-1]<=-cutoff)===high);
 return [high?'Déficit ≥ '+cutoff+' %':'Otros años',count(group.filter(o=>o.fiscal)),count(group.filter(o=>!o.fiscal)),count(group)]}))}
 <div class="units">Cada celda muestra cuántos años mejoraron los cuatro indicadores. Se clasifica por el saldo del año anterior. Umbral exploratorio, grupos chicos y composición variable.</div></details>`
}
function argView(){
 const s=database.series,h=study.historical;
 return `<h2>El punto de partida importa</h2><div class="units">2023 como referencia · Milei asumió el 10 de diciembre. Los datos anuales incluyen el relevo.</div>
 <div class="split"><section class="sheet"><h3>Ajuste y actividad</h3>
 ${table(['Argentina',2023,2024,2025],[['Primario nacional · % PIB','−2,9','+1,8','+1,4'],['IPC dic/dic · %','211,4','117,8','31,5'],...['NY.GDP.MKTP.KD.ZG','SL.EMP.TOTL.SP.ZS','NE.CON.PRVT.PC.KD','FI.RES.TOTL.CD'].map((k,i)=>[['PIB real · Δ %','Empleo 15+ · %','Consumo por persona¹','Reservas con oro²'][i],...[2023,2024,2025].map(y=>f(s[k].data[y]))])])}
 <div class="units">¹ USD de 2015 · ² Miles de millones de USD. PIB, empleo, consumo y reservas según WDI. El resultado primario excluye intereses. En 2023 se excluyó la licitación 5G.</div>
 <div class="call">El saldo primario mejoró 4,7 puntos del PIB en 2024. Ese año el PIB real cayó. En 2025 creció con un superávit primario menor.</div>
 <b>Pobreza · personas en 31 aglomerados urbanos</b>
 ${[['2º 2023',41.7],['1º 2024',52.9],['2º 2024',38.1],['1º 2025',31.6],['2º 2025',28.2],['1º 2026',32.3]].map(([t,v])=>`<div class="barrow">${t}<div><i style="width:${v}%"></i></div><b>${f(v)} %</b></div>`).join('')}
 <div class="units">Semestres. De 1º 2025 a 1º 2026 subió 0,7 pp. El primer semestre de 2026 es un corte parcial.</div>
 <details><summary>Fuentes oficiales</summary>Resultado primario · ${['node/414285','node/455054','noticias/en-el-ano-2025-el-sector-publico-nacional-registro-un-superavit-financiero-de-1453819'].map((p,i)=>link('https://www.argentina.gob.ar/'+p,2023+i)).join(' · ')}<br>IPC · ${['24dbd5d8158c','2517A7124C09','266741F036E8'].map((p,i)=>link('https://www.indec.gob.ar/uploads/informesdeprensa/ipc_01_'+p+'.pdf',2023+i)).join(' · ')}<br>${link('https://www.indec.gob.ar/indec/web/Nivel3-Tema-4--46','INDEC · Pobreza')} · ${link('https://www.indec.gob.ar/uploads/informesdeprensa/eph_pobreza_09_241C2355AD3A.pdf','2024')} · ${link('https://www.indec.gob.ar/ftp/cuadros/publicaciones/indecinforma/indec_informa_04_26.pdf#page=96','2025')}</details></section>
 <section class="sheet"><small>32 variaciones anuales · 1994–2025</small><h3>¿Qué mejoró a la vez?</h3>
 Años en los que subieron simultáneamente la tasa de empleo, el consumo real por persona, la productividad y las exportaciones reales.
 ${h.stats.map((a,i)=>`<div class="call"><b>${i?'El saldo fiscal no mejoró':'El saldo fiscal mejoró'}</b><div class="barrow">${a.wins} de ${a.n}<div><i style="width:${a.p*100}%"></i></div>${f(100*a.p)} %</div></div>`).join('')}
 <b>Diferencia · ${f(100*(h.stats[0].p-h.stats[1].p))} pp</b><br>Rango central del 90 % al repetir el análisis · ${h.range[0]} a +${h.range[1]} pp.
 <p>El intervalo incluye cero. No podemos afirmar que mejorar el saldo provoque mejoras simultáneas.</p>
 ${pressureView()}<details><summary>Método y años incluidos</summary>Variación del saldo financiero del gobierno general sobre PIB (FMI), con intereses y provincias. Se usa la serie comparable más larga, distinta del primario nacional. Las otras cuatro series son WDI. Se tomaron 2.000 remuestras con reposición de bloques consecutivos de tres años, recortadas a 32 años, para preservar parte de la dependencia temporal. Percentiles 5 y 95. No se controla por ciclo, pandemia, precios internacionales ni causalidad inversa. Las cifras del FMI pueden incluir estimaciones.
 ${table(['Año','Saldo','Mejoran los cuatro'],h.obs.map(o=>[o.y,o.fiscal?'↑':'≤',''+(o.joint?'Sí':'No')]))}</details></section></div>`
}
function worldView(){
 const names=['Saldo financiero · % PIB','Deuda bruta · % PIB','Inflación media · %','PIB real · Δ %','Desempleo · %'];
 return `<h2>Tres contextos fiscales</h2><p>Dos gobiernos de centroderecha como referencias parciales. Ninguno replica el programa argentino.</p>
 <div class="world">${[['ARG','Argentina','Milei · desde diciembre de 2023','Déficit e inflación elevados al asumir. El promedio anual de precios recoge arrastre del año previo.','https://www.argentina.gob.ar/node/455054'],['GBR','Reino Unido','Cameron · coalición 2010–15','Revisión del gasto tras la crisis financiera. Se redujo el déficit, pero subió la deuda sobre el PIB.','https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/203826/Spending_review_2010.pdf'],['URY','Uruguay','Lacalle Pou · 2020–25','Regla de gasto desde 2020. El año de entrada estuvo marcado por la pandemia. Se usa 2024 como último año completo.','https://www.imf.org/external/datamapper/fiscalrules/Release%20-%20Fiscal%20Rules%20at%20a%20Glance%201985-2024.pdf#page=167']].map(([code,title,who,note,url])=>{
 const d=database.cases[code];return `<section class="sheet"><h3>${title}</h3><b>${who}</b>${table(['FMI',...d.years],['GGXCNL_NGDP','GGXWDG_NGDP','PCPIPCH','NGDP_RPCH','LUR'].map((k,i)=>[names[i],...d[k].map(f)]))}<div class="call">${note}</div>${link(url,'Política fiscal')}</section>`
 }).join('')}</div><p>Son ventanas de distinta duración. El balance y la deuda cubren al gobierno general. Cambian las instituciones, la moneda, el acceso al crédito y el ciclo. Estos casos no se usan para asignar puntos a un partido.</p>
 ${link('https://www.imf.org/external/datamapper/datasets/WEO','FMI · WEO, datos y estimaciones')} · ${link('argentina.json','Datos de las tablas')}`
}
function mixView(){
 const m=study.modes[stress],paths=[...teams.map(t=>t[2]),m.best.p],names=[...profiles,'Mixta'];
 const sims=paths.map(p=>simulate(p,String(financeRule).repeat(20),m));
 const mix=sims[3],low=Math.min(...mix.state.map((v,k)=>v-base[k])),origin=[...m.best.p].map((n,i)=>teams.findIndex(t=>t[2][i]===n));
 return `<h2>¿Pueden mejorar los siete?</h2><div class="units">Experimento del juego · 20 años · Las pruebas históricas se consultan por separado. Las medidas de cada perfil son hipotéticas.</div>
 <div class="split"><section class="sheet"><div class="controls">
 <label>Situación inicial<select onchange="stress=+this.value;drawLab()"><option value="1" ${stress?'selected':''}>Presión fiscal alta</option><option value="0" ${!stress?'selected':''}>Presupuesto equilibrado</option></select></label>
 <label>Cómo financiar<select onchange="financeRule=+this.value;drawLab()">${funding.map((s,i)=>`<option value="${i}" ${financeRule===i?'selected':''}>${i===2?'Caja y luego deuda':s}</option>`).join('')}</select></label></div>
 <div class="units">${stress?'Faltan 5,3 billones adicionales por año durante tres años. Es un supuesto de estrés, sin equivalencia con el déficit real.':'Sin faltante adicional al inicio.'} Se aplica la misma regla a los cuatro perfiles.</div>
 <div class="call"><b>Mixta · ${mix.state.filter((v,i)=>v>base[i]).length} de 7 mejoran al cierre</b><br>Menor cambio frente al inicio · ${sign(low)} pts en ${labels[mix.state.findIndex((v,i)=>v-base[i]===low)].toLowerCase()}.</div>
 ${table(['Año 20',...names],[[ 'Promedio',...sims.map(s=>'<b>'+happiness(s.state)+'</b>')],...labels.map((l,k)=>[l+'<br><small>Inicio '+base[k]+'</small>',...sims.map(s=>'<b class="'+(s.state[k]>base[k]?'pos':s.state[k]<base[k]?'neg':'')+'">'+s.state[k]+'</b>')],),['Deuda',...sims.map(s=>f(s.money.debt))],['Caja',...sims.map(s=>f(s.money.cash))],['Inflación',...sims.map(s=>f(s.money.rate)+' %')]])}
 <div class="units">Verde · sube frente al inicio. Rojo · baja. Deuda y caja en billones de pesos constantes. La oferta educativa no mide lo aprendido.</div>
 <details><summary>Trayectoria de la combinación</summary>${table(['Año','Promedio','Menor índice','Deuda'],mix.log.map((l,i)=>[i+1,happiness(l.state),Math.min(...l.state),f(l.money.debt)]))}</details>
 <details><summary>Prueba de sensibilidad · caja y luego deuda</summary>
 ${table(['Perfil','Mejoran los 7¹','Promedio P5–P95'],m.risk.map((r,j)=>[names[j],f(r.safe)+' %',r.band[0]+'–'+r.band[2]]))}
 ¹ Frecuencia entre 1.000 variantes de los supuestos, con límites de riesgo. Se mantiene la regla de caja seguida de deuda aunque cambies el selector. No es una probabilidad de éxito real.</details></section>
 <section class="sheet"><small>Recorrido mixto · 20 decisiones</small><h3>Proteger el punto más débil</h3>
 <div class="palette">${profiles.map((p,j)=>`<span style="color:${colors[j]}">${p} · ${origin.filter(x=>x===j).length}</span>`).join('')}</div>
 <div class="stack">${origin.map((j,i)=>`<button aria-label="Año ${i+1} · ${profiles[j]}" style="background:${colors[j]}" onclick="document.querySelector('#step').value=${i};stepMix(${i})">${i+1}</button>`).join('')}</div>
 <select id="step" aria-label="Medida de la combinación" onchange="stepMix(+this.value)">${chapters.map((c,i)=>`<option value="${i}">${i+1} · ${c[0]}</option>`).join('')}</select>
 <div class="call" id="what">${mixStep(0)}</div>
 <details><summary>Ver las 20 medidas</summary><ol>${origin.map((j,i)=>'<li><b>'+profiles[j]+'</b> · '+chapters[i][2][m.best.p[i]][0]+'</li>').join('')}</ol></details>
 <details open><summary>Qué optimizamos</summary>Se eligió el recorrido que más eleva el indicador que menos mejora al final. Con caja y luego deuda, ningún índice puede bajar de 25 durante la partida y la deuda final no puede superar 360. De ${m.total.toLocaleString('es-AR')} combinaciones examinadas, ${m.count.toLocaleString('es-AR')} cumplen esos límites. Desempate por promedio y menor deuda. No se garantiza el óptimo global.</details>
 <details><summary>Qué pasa si cambia la financiación</summary>El selector recalcula el mismo recorrido sin volver a optimizarlo. Al exigir que funcionen las cuatro reglas, el mejor mínimo hallado en la muestra inicial de 20.000 fue ${sign(m.robust.minimum)} puntos. No encontramos una mejora universal en esa muestra.</details>
 <details><summary>Cómo reproducirlo</summary>Selección inicial de 20.000 caminos y diez rondas de cambios de una medida en los 30 mejores elegibles. Luego 1.000 pruebas con multiplicadores uniformes de 0,5 a 1,5 por indicador y signo sobre efectos directos y diferidos netos, redondeados. Se mantienen las reglas fiscales y el contexto. Todos reciben los mismos cambios. Un valor alto en empleo u oferta no equivale a una tasa observada. La combinación se seleccionó en el propio juego y tiene ventaja frente a guiones fijos. ${link('https://github.com/gabgiani/presidente/blob/main/analysis.cjs','Código y semillas')}</details>
 </section></div>`
}
function mixStep(i){
 const n=study.modes[stress].best.p[i],j=teams.findIndex(t=>t[2][i]===n);
 return '<b>'+profiles[j]+'</b> · '+chapters[i][2][n][0]
}
function stepMix(i){document.querySelector('#what').innerHTML=mixStep(i)}
