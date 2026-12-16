let bench,database,study,seriesKey='BM',stress=1,page=0;
const tabs=['Historia','Argentina','Otros países','Combinación'];
const link=(url,label)=>`<a href="${url}" target="_blank" rel="noopener">${label} ↗</a>`;
const table=(head,rows)=>'<div class="scroll"><table><thead><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(x=>'<td>'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
const f=x=>x==null?'—':fmt(round(x));
async function lab(n=0){document.body.className='shell view-lab';
 halt();stopTour();page=n;
 // Entrar al laboratorio suma una entrada al historial; cambiar de pestaña la reemplaza.
 const inLab=location.hash.startsWith('#estudio-'),tab=document.activeElement?.closest?.('.labTabs');
 history[inLab?'replaceState':'pushState'](inLab?history.state:{v:'lab'},'','#estudio-'+n);
 if(!database){
 app.innerHTML='<div class="panel">Abriendo datos…</div>';
 try{
 const [db,st,b]=await Promise.all(['argentina','results','match'].map(key=>fetch(key+'.json?v=11').then(a=>a.json())));
 database=db;study=st;bench=b;
 }catch{app.innerHTML='<div class="panel">No se pudieron cargar los datos. <button onclick="lab(page)">Reintentar</button> <button onclick="leave()">Volver</button></div>';return}
 }
 drawLab();scrollTo(0,0);
 if(tab)document.querySelector('.labTabs .now')?.focus();else land(true)
}
function drawLab(){
 app.innerHTML=`<section class="lab"><div class="labbar"><button class="return" onclick="leave()">← Volver al juego</button>
 <div class="labTabs">${tabs.map((t,i)=>`<button class="${i===page?'now':''}" onclick="lab(${i})">${t}</button>`).join('')}</div></div>
 ${[historyView,argView,worldView,mixView][page]()}</section>`
}
// Listas largas de año y valor, en columnas para que entren sin desplazarse.
const yeargrid=list=>'<div class="yeargrid">'+list.map(([a,b])=>'<span><i>'+a+'</i><b>'+b+'</b></span>').join('')+'</div>';
const cols=(a,b)=>'<div class="cols"><section class="sheet">'+a+'</section><section class="sheet">'+b+'</section></div>';
const schoolSeries=['AM','AL','BM','BL','MAT','LEC','CIE'];
const terms=[['Alfonsín',1983,1989],['Menem',1989,1999],['De la Rúa',1999,2001],['Transición y Duhalde',2001,2003],['N. Kirchner',2003,2007],['C. Fernández de Kirchner',2007,2015],['Macri',2015,2019],['A. Fernández',2019,2023],['Milei',2023,2025]];
function termsView(s){
 const rows=terms.map(([who,from,to])=>{
 const years=Object.keys(s.data).map(Number).filter(y=>y>=from&&y<=to).sort((a,b)=>a-b);
 if(years.length<2)return [who+'<br><small>'+from+'–'+to+'</small>','—','—','—'];
 const a=years[0],b=years.at(-1);
 return [who+'<br><small>'+a+'–'+b+'</small>',f(s.data[a]),f(s.data[b]),signed(round(s.data[b]-s.data[a]))]});
 return `<section class="sheet"><small>Por etapa de gobierno</small><h3>${s.name}</h3><b>${s.unit}</b>
 ${table(['Etapa','Primer dato','Último','Cambio'],rows)}
 <div class="units">Primer y último dato disponible de cada etapa. Los años de relevo mezclan dos gestiones. Un cambio durante un gobierno no prueba que ese gobierno lo haya causado. ${s.note}</div></section>`
}
function schoolPanel(db){
 return `<section class="sheet twocol"><small>Aprendizaje observado</small><h3>¿Qué pasó en secundaria?</h3>
 Por debajo del nivel básico en Matemática. Menos es mejor.
 ${table(['Jurisdicción',2019,2022,2024,'Cambio'],[['Argentina','42,8 %','52,1 %','54,3 %','+11,5 pp'],['Pcia. de Buenos Aires','41,6 %','52,7 %','55,2 %','+13,6 pp']])}
 <div class="call">La provincia empeoró 2,1 puntos porcentuales más que el total nacional. Ese total incluye a la provincia.</div>
 La pandemia, la composición de quienes llegaron al último año y las condiciones sociales limitan la comparación. La diferencia no identifica el efecto del gobernador.
 <div class="muted">${link(db.BM.url,'Aprender 2024 · págs. 19–20')}</div>
 <h4>Gasto, cobertura y aprendizaje</h4>El presupuesto indica recursos. La matrícula indica participación. Aprender y PISA evalúan habilidades en poblaciones distintas. En el juego, la oferta educativa describe capacidad disponible. No hay una conversión validada a aprendizaje.
 <h4>Etapas presidenciales desde 1983</h4>Alfonsín 1983–89 · Menem 1989–99 · De la Rúa 1999–2001 · transición de 2001 (Puerta, Rodríguez Saá y Camaño) · Duhalde 2002–03 · Néstor Kirchner 2003–07 · Cristina Fernández de Kirchner 2007–15 · Macri 2015–19 · Alberto Fernández 2019–23 · Milei desde diciembre de 2023. Los años de relevo combinan gestiones.</section>`
}
function historyView(){
 const db=database.series,s=db[seriesKey],a=Object.entries(s.data),v=Object.values(s.data),lo=Math.min(...v),hi=Math.max(...v);
 const xx=k=>58+(k-1983)*12,yy=d=>164-135*(d-lo)/(hi-lo||1);
 const svg=[lo,(hi+lo)/2,hi].map(d=>`<path stroke="#cadad7" d="M58 ${yy(d)}H562"/><text x="51" y="${yy(d)+4}" text-anchor="end">${f(d)}</text>`).join('')+
 [1983,1990,2000,2010,2020,2025].map(k=>`<text x="${xx(k)}" y="187" text-anchor="middle">${k}</text>`).join('')+
 a.map(([k,d],i)=>`${i&&k-a[i-1][0]===1?'<line stroke="#20796c" stroke-width="2.5" x1="'+xx(k-1)+'" y1="'+yy(a[i-1][1])+'" x2="'+xx(k)+'" y2="'+yy(d)+'"/>':''}<circle fill="#13677a" cx="${xx(k)}" cy="${yy(d)}" r="${a.length<10?5:3}"><title>${k} · ${f(d)}</title></circle>`).join('');
 const school=schoolSeries.includes(seriesKey);
 return `<div class="labhead"><h2>Argentina desde 1983</h2><select aria-label="Serie histórica" onchange="seriesKey=this.value;drawLab()">${Object.entries(db).map(([k,d])=>`<option value="${k}" ${k===seriesKey?'selected':''}>${d.name}</option>`).join('')}</select></div>
 ${panes('history',[
  ['Gráfico',`<section class="sheet"><b>${s.unit}</b>
 <svg class="hist" viewBox="0 0 590 198" aria-label="${s.name}" role="img">${svg}</svg>
 <div class="row"><b>${a[0][0]} · ${f(v[0])}</b><span>${a.length} datos</span><b>${a.at(-1)[0]} · ${f(v.at(-1))}</b></div>
 <div class="muted">${s.note}</div>${link(s.url,s.src)}</section>`],
  [school?'Secundaria':'Por gobierno',school?schoolPanel(db):termsView(s)],
  ['Año por año',`<section class="sheet"><b>${s.name} · ${s.unit}</b>${yeargrid(Array.from({length:43},(_,i)=>[1983+i,f(s.data[1983+i])]))}
 <div class="units">${Object.keys(db).length} series · ${Object.values(db).reduce((n,x)=>n+Object.keys(x.data).length,0)} observaciones · Último año completo 2025. Los vacíos quedan sin completar.</div>
 <a href="argentina.json" download>Descargar la base JSON</a> · <a href="series.csv" download>CSV</a></section>`]])}`
}
let cutoff=3;
function pressureView(){
 const rows=study.historical.obs,balances=database.series.GGXCNL_NGDP.data;
 const count=a=>a.filter(o=>o.joint).length+' de '+a.length;
 return `<h4>¿Y si el país ya venía con déficit?</h4><label>Déficit previo · % del PIB<select onchange="cutoff=+this.value;drawLab()">${[1,2,3,4,5].map(n=>`<option value="${n}" ${cutoff===n?'selected':''}>Desde ${n} %</option>`).join('')}</select></label>
 ${table(['Punto de partida','Mejoró saldo','Resto','Total'],[true,false].map(high=>{
 const group=rows.filter(o=>(balances[o.y-1]<=-cutoff)===high);
 return [high?'Déficit ≥ '+cutoff+' %':'Otros años',count(group.filter(o=>o.fiscal)),count(group.filter(o=>!o.fiscal)),count(group)]}))}
 <div class="units">Cada celda muestra cuántos años mejoraron los cuatro indicadores. Se clasifica por el saldo del año anterior. Umbral exploratorio, grupos chicos y composición variable.</div>`
}
function argView(){
 const s=database.series,h=study.historical;
 return `<div class="labhead"><h2>El punto de partida importa</h2><div class="units">2023 como referencia · Milei asumió el 10 de diciembre. Los datos anuales incluyen el relevo.</div></div>
 ${panes('arg',[['Ajuste y actividad',cols(`<h3>Ajuste y actividad</h3>
 ${table(['Argentina',2023,2024,2025],[['Primario nacional · % PIB','−2,9','+1,8','+1,4'],['IPC dic/dic · %','211,4','117,8','31,5'],...['NY.GDP.MKTP.KD.ZG','SL.EMP.TOTL.SP.ZS','NE.CON.PRVT.PC.KD','FI.RES.TOTL.CD'].map((k,i)=>[['PIB real · Δ %','Empleo 15+ · %','Consumo por persona¹','Reservas con oro²'][i],...[2023,2024,2025].map(y=>f(s[k].data[y]))])])}
 <div class="units">¹ USD de 2015 · ² Miles de millones de USD. PIB, empleo, consumo y reservas según WDI. El resultado primario excluye intereses. En 2023 se excluyó la licitación 5G.</div>
 <div class="call">El saldo primario mejoró 4,7 puntos del PIB en 2024. Ese año el PIB real cayó. En 2025 creció con un superávit primario menor.</div>
 `,`<b>Pobreza · personas en 31 aglomerados urbanos</b>
 ${[['2º 2023',41.7],['1º 2024',52.9],['2º 2024',38.1],['1º 2025',31.6],['2º 2025',28.2],['1º 2026',32.3]].map(([t,v])=>`<div class="barrow">${t}<div><i style="width:${v}%"></i></div><b>${f(v)} %</b></div>`).join('')}
 <div class="units">Semestres. De 1º 2025 a 1º 2026 subió 0,7 pp. El primer semestre de 2026 es un corte parcial.</div>
 `)],['¿Qué mejoró a la vez?',cols(`<small>32 variaciones anuales · 1994–2025</small><h3>¿Qué mejoró a la vez?</h3>
 Años en los que subieron simultáneamente la tasa de empleo, el consumo real por persona, la productividad y las exportaciones reales.
 ${h.stats.map((a,i)=>`<div class="call"><b>${i?'El saldo fiscal no mejoró':'El saldo fiscal mejoró'}</b><div class="barrow">${a.wins} de ${a.n}<div><i style="width:${a.p*100}%"></i></div>${f(100*a.p)} %</div></div>`).join('')}
 <b>Diferencia · ${f(100*(h.stats[0].p-h.stats[1].p))} pp</b><br>Rango central del 90 % al repetir el análisis · ${h.range[0]} a +${h.range[1]} pp.
 <p>El intervalo incluye cero. No podemos afirmar que mejorar el saldo provoque mejoras simultáneas.</p>`,pressureView())],
 ['Método y fuentes',cols(`<h3>Fuentes oficiales</h3>Resultado primario · ${['node/414285','node/455054','noticias/en-el-ano-2025-el-sector-publico-nacional-registro-un-superavit-financiero-de-1453819'].map((p,i)=>link('https://www.argentina.gob.ar/'+p,2023+i)).join(' · ')}<br>IPC · ${['24dbd5d8158c','2517A7124C09','266741F036E8'].map((p,i)=>link('https://www.indec.gob.ar/uploads/informesdeprensa/ipc_01_'+p+'.pdf',2023+i)).join(' · ')}<br>${link('https://www.indec.gob.ar/indec/web/Nivel3-Tema-4--46','INDEC · Pobreza')} · ${link('https://www.indec.gob.ar/uploads/informesdeprensa/eph_pobreza_09_241C2355AD3A.pdf','2024')} · ${link('https://www.indec.gob.ar/ftp/cuadros/publicaciones/indecinforma/indec_informa_04_26.pdf#page=96','2025')}<h4>Método</h4>Variación del saldo financiero del gobierno general sobre PIB (FMI), con intereses y provincias. Se usa la serie comparable más larga, distinta del primario nacional. Las otras cuatro series son WDI. Se tomaron 2.000 remuestras con reposición de bloques consecutivos de tres años, recortadas a 32 años, para preservar parte de la dependencia temporal. Percentiles 5 y 95. No se controla por ciclo, pandemia, precios internacionales ni causalidad inversa. Las cifras del FMI pueden incluir estimaciones.`,`<h3>Años incluidos</h3><div class="units">↑ mejoró el saldo fiscal · Sí: mejoraron los cuatro.</div>${yeargrid(h.obs.map(o=>[o.y,(o.fiscal?'↑ ':'≤ ')+(o.joint?'Sí':'No')]))}`)]])}`
}
let worldMode=0,worldIndicator=0,dimensions=5,analog=0;
const countryNames={ARG:'Argentina',GBR:'Reino Unido',URY:'Uruguay',SUR:'Surinam',HND:'Honduras',BTN:'Bután',JPN:'Japón',ISL:'Islandia',LBN:'Líbano',SDN:'Sudán',MDA:'Moldavia',JAM:'Jamaica'};
const indicators=['Saldo financiero · % PIB','Deuda bruta · % PIB','Inflación media · %','PIB real · crecimiento %','Desempleo · %'];
function worldView(){
 const rank=bench.ranks[dimensions],selected=rank.top[analog],matched=worldMode===2;
 const years=worldMode===0?[2023,2023,2023]:worldMode===1?[2023,2009,2019]:[2023,selected.start];
 const codes=matched?['ARG',selected.code]:['ARG','GBR','URY'];
 const rows=matched?[bench.calendar.ARG,selected.rows]:Object.values(worldMode?bench.windows:bench.calendar);
 const title=codes.map(c=>countryNames[c]||c);
 const idx=worldIndicator;
 const nums=rows.flatMap(r=>r.map(a=>a[idx])).filter(Number.isFinite);
 const min=Math.min(...nums),max=Math.max(...nums),x=i=>78+180*i,y=v=>140-(v-min)*112/(max-min||1);
 const ink=['#12608b','#ad4c18','#327548'];
 const points=rows.map((r,j)=>r.map((a,i)=>{
 const val=a[idx];if(val==null)return '';
 const prev=i?r[i-1][idx]:null;
 return (prev==null?'':`<line x1="${x(i-1)}" x2="${x(i)}" y1="${y(prev)}" y2="${y(val)}" stroke="${ink[j]}" stroke-width="3" />`)+`<circle cx="${x(i)}" cy="${y(val)}" r="5" fill="${ink[j]}"><title>${title[j]} · ${years[j]+i} · ${f(val)}</title></circle>`
 }).join('')).join('');
 const heads=worldMode?['Base','+1 año','+2 años']:['2023','2024','2025'];
 const deltas=r=>r[2][idx]==null||r[0][idx]==null?'—':signed(round(r[2][idx]-r[0][idx]));
 return `<div class="labhead"><h2>Comparar años</h2>
 <div class="matchTabs">${['Mismos años','Mismo plazo','Puntos de partida'].map((l,i)=>`<button aria-pressed="${worldMode===i}" onclick="worldMode=${i};drawLab()">${l}</button>`).join('')}</div></div>
 <div class="muted">${['2023–2025 para los tres países. Coincide el calendario, no necesariamente el gobierno.','Dos años desde una referencia común en cada transición política. El año base incluye parte de diciembre de 2023 en Argentina.','Elegimos los casos por las condiciones iniciales, sin mirar lo que pasó después. La búsqueda excluye a la Argentina.'][worldMode]}</div>
 ${matched?`<div class="controls"><label>Criterios<select onchange="dimensions=+this.value;analog=0;drawLab()"><option value="5" ${dimensions===5?'selected':''}>Cinco · con desempleo</option><option value="4" ${dimensions===4?'selected':''}>Cuatro · sin desempleo</option></select></label><label>Casos más cercanos<select onchange="analog=+this.value;drawLab()">${rank.top.map((a,j)=>`<option value="${j}" ${analog===j?'selected':''}>${j+1}. ${countryNames[a.code]||a.code} · ${a.start}</option>`).join('')}</select></label></div>`:''}
 ${panes('world',[
  ['Gráfico',cols(`<label>Indicador<select onchange="worldIndicator=+this.value;drawLab()">${indicators.map((l,i)=>`<option value="${i}" ${i===idx?'selected':''}>${l}</option>`).join('')}</select></label>
 <svg class="hist" viewBox="0 0 490 181" role="img" aria-label="${indicators[idx]} en tres años consecutivos">${[min,(max+min)/2,max].map(d=>`<path stroke="#cbd8d8" d="M65 ${y(d)}H451"/><text text-anchor="end" x="58" y="${y(d)+4}">${f(d)}</text>`).join('')}${points}${heads.map((h,i)=>`<text x="${x(i)}" text-anchor="middle" y="168">${h}</text>`).join('')}</svg>`,
 `${table(['País',...heads,'Δ pp'],rows.map((r,j)=>['<b style="color:'+ink[j]+'">'+title[j]+'</b><br>'+years[j]+'–'+(years[j]+2),...r.map(a=>f(a[idx])),deltas(r)]))}
 <div class="units">Cambio en puntos porcentuales del primer al último año. En PIB se compara el ritmo de crecimiento, no el crecimiento acumulado. Sin dato · —</div>`)],
  ['Punto de partida',cols(`<h3>¿De dónde partían?</h3>
 ${table(['Base',...title.map((l,j)=>l+'<br>'+years[j])],indicators.map((l,i)=>[l,...rows.map(r=>f(r[0][i]))]))}`,
 (matched?`<div class="call"><b>${rank.inside} coincidencias dentro de todos los márgenes</b> · ${rank.n.toLocaleString('es-AR')} observaciones en ${rank.countries} economías. El menú muestra los seis casos más próximos aunque queden fuera.</div>
 <div class="call">Fuera de margen · <b>${indicators.slice(0,dimensions).filter((l,i)=>Math.abs(rows[0][0][i]-rows[1][0][i])>[2,30,50,3,3][i]).map(l=>l.split(' ·')[0]).join(', ')||'ninguno'}</b></div>
 <h4>Cómo se mide la cercanía</h4>Años base 1983–2023 con los datos requeridos. Márgenes exploratorios de ±2 puntos en saldo, ±30 en deuda, ±50 en inflación, ±3 en crecimiento y, si se incluye, ±3 en desempleo. Dividimos cada diferencia por su margen y calculamos la raíz de la suma de sus cuadrados. Menor distancia indica más cercanía. Distancia del caso elegido · ${f(selected.distance)}. No se filtra por ideología. Los márgenes son decisiones editoriales.`:
 `<div class="call">${worldMode?'Milei asumió en diciembre de 2023, Cameron en mayo de 2010 y Lacalle Pou en marzo de 2020. Se comparan cortes anuales, no 24 meses exactos de mandato. Reino Unido salía de la crisis financiera y Uruguay atravesó la pandemia.':'El Reino Unido de estos años no corresponde a la coalición de Cameron. En Uruguay hubo cambio de gobierno en 2025. Elegí «Mismo plazo» para comparar las transiciones originales.'}</div>`)+`<div class="muted">FMI · Gobierno general para saldo y deuda. Inflación media anual. Incluye estimaciones y revisiones. La cercanía inicial no demuestra el efecto de una política. ${link('https://www.imf.org/external/datamapper/datasets/WEO','Fuente')} · ${link('match.json','Datos')}</div>`)],
  ['Tres reformas',oldWorld()]])}`
}
function oldWorld(){
 const names=['Saldo financiero · % PIB','Deuda bruta · % PIB','Inflación media · %','PIB real · Δ %','Desempleo · %'];
 return `<p>Dos gobiernos de centroderecha como referencias parciales. Ninguno replica el programa argentino.</p>
 <div class="world">${[['ARG','Argentina','Milei · desde diciembre de 2023','Déficit e inflación elevados al asumir. El promedio anual de precios recoge arrastre del año previo.','https://www.argentina.gob.ar/node/455054'],['GBR','Reino Unido','Cameron · coalición 2010–15','Revisión del gasto tras la crisis financiera. Se redujo el déficit, pero subió la deuda sobre el PIB.','https://assets.publishing.service.gov.uk/government/uploads/system/uploads/attachment_data/file/203826/Spending_review_2010.pdf'],['URY','Uruguay','Lacalle Pou · 2020–25','Regla de gasto desde 2020. El año de entrada estuvo marcado por la pandemia. Se usa 2024 como último año completo.','https://www.imf.org/external/datamapper/fiscalrules/Release%20-%20Fiscal%20Rules%20at%20a%20Glance%201985-2024.pdf#page=167']].map(([code,title,who,note,url])=>{
 const d=database.cases[code];return `<section class="sheet"><h3>${title}</h3><b>${who}</b>${table(['FMI',...d.years],['GGXCNL_NGDP','GGXWDG_NGDP','PCPIPCH','NGDP_RPCH','LUR'].map((k,i)=>[names[i],...d[k].map(f)]))}<div class="call">${note}</div>${link(url,'Política fiscal')}</section>`
 }).join('')}</div><p>Son ventanas de distinta duración. El balance y la deuda cubren al gobierno general. Cambian las instituciones, la moneda, el acceso al crédito y el ciclo. Estos casos no se usan para asignar puntos a un partido.</p>
 ${link('https://www.imf.org/external/datamapper/datasets/WEO','FMI · WEO, datos y estimaciones')} · ${link('argentina.json','Datos de las tablas')}`
}
// El estudio de la combinación se calculó con el arranque «Hoy»: se muestra siempre con ese.
const mixView=()=>(scenarioId==='hoy'?'':'<div class="units">Este estudio usa siempre el arranque «Hoy», sea cual sea el escenario de tu partida.</div>')+inDefault(mixViewRaw);
function mixViewRaw(){
 const m=study.modes[stress],plays=[...teams.map(t=>[t,t[3]]),[m.best.p,m.best.q]],names=[...profiles,'Mixta'];
 const sims=plays.map(([p,q])=>simulate(p,q,m));
 const mix=sims[3],low=Math.min(...mix.state.map((v,k)=>v-base[k])),origin=[...m.best.p].map((n,i)=>teams.findIndex(t=>t[2][mix.agenda[i]]===n)),desk=[...m.best.q].map((n,i)=>teams.findIndex(t=>t[3][i]===n));
 return `<div class="labhead"><h2>¿Pueden mejorar los ocho?</h2><label class="controls">Situación inicial<select onchange="stress=+this.value;drawLab()"><option value="1" ${stress?'selected':''}>Presión fiscal alta</option><option value="0" ${!stress?'selected':''}>Presupuesto equilibrado</option></select></label></div>
 ${panes('mix',[
  ['Resultado',cols(`<div class="units">Experimento del juego · 20 años · Las pruebas históricas se consultan por separado. Las medidas de cada perfil son hipotéticas.</div>
 <div class="units">${stress?'Faltan 5,3 billones adicionales por año durante tres años. Es un supuesto de estrés, sin equivalencia con el déficit real.':'Sin faltante adicional al inicio.'} Los tres perfiles siguen su guion en la calle y en las cuentas; la mixta elige las dos firmas de cada año. A cada recorrido le llegan los problemas que piden sus propios indicadores.</div>
 <div class="call"><b>Mixta · ${mix.state.filter((v,i)=>v>base[i]).length} de ${labels.length} mejoran al cierre</b><br>Menor cambio frente al inicio · ${sign(low)} pts en ${labels[mix.state.findIndex((v,i)=>v-base[i]===low)].toLowerCase()}.</div>
 <div class="units">Verde · sube frente al inicio. Rojo · baja. Deuda y caja en billones de pesos constantes. La oferta educativa no mide lo aprendido.</div>`,
 table(['Año 20',...names],[[ 'Promedio',...sims.map(s=>'<b>'+happiness(s.state)+'</b>')],...labels.map((l,k)=>[l+' <small>inicio '+base[k]+'</small>',...sims.map(s=>'<b class="'+(s.state[k]>base[k]?'pos':s.state[k]<base[k]?'neg':'')+'">'+s.state[k]+'</b>')],),['Deuda',...sims.map(s=>f(s.money.debt))],['Caja',...sims.map(s=>f(s.money.cash))],['Inflación',...sims.map(s=>f(s.money.rate)+' %')],['Reservas',...sims.map(s=>f(s.money.fx))]]))],
  ['Año por año',cols(`<h3>Proteger el punto más débil</h3>
 <div class="palette">${profiles.map((p,j)=>`<span style="color:${colors[j]}">${p} · ${origin.filter(x=>x===j).length} en la calle y ${desk.filter(x=>x===j).length} en las cuentas</span>`).join('')}</div>
 <div class="stack">${origin.map((j,i)=>`<button aria-label="Año ${i+1} · ${profiles[j]}" style="background:${colors[j]}" onclick="document.querySelector('#step').value=${i};stepMix(${i})">${i+1}</button>`).join('')}</div>
 <select id="step" aria-label="Medida de la combinación" onchange="stepMix(+this.value)">${mix.agenda.slice(0,20).map((c,i)=>`<option value="${i}">${i+1} · ${chapters[c][0]}</option>`).join('')}</select>
 <div class="call" id="what">${mixStep(0)}</div>`,
 '<div class="two">'+[0,10].map(from=>table(['Año','Prom.','Mín.','Deuda'],mix.log.slice(from,from+10).map((l,i)=>[from+i+1,happiness(l.state),Math.min(...l.state),f(l.money.debt)]))).join('')+'</div>')],
  ['Las 40 firmas',byFive('mixsigns',(a,b)=>`<section class="sheet"><ol class="signs" start="${a+1}">${origin.slice(a,b).map((j,k)=>{const i=a+k;return '<li><b>'+profiles[j]+'</b> · <i>'+chapters[mix.agenda[i]][0]+'.</i> '+chapters[mix.agenda[i]][2][m.best.p[i]][0]+'<br><b>'+profiles[desk[i]]+'</b> · '+macro[i][3][m.best.q[i]][0]+'</li>'}).join('')}</ol></section>`)],
  ['Método',cols(`<h4>Qué optimizamos</h4>Se eligieron las dos firmas de cada año que más elevan el indicador que menos mejora al final. Ningún índice puede bajar de 25 durante la partida y la deuda final no puede superar 360. De ${m.total.toLocaleString('es-AR')} combinaciones examinadas, ${m.count.toLocaleString('es-AR')} cumplen esos límites. Desempate por promedio y menor deuda. No se garantiza el óptimo global.
 <h4>Prueba de sensibilidad</h4>${table(['Perfil','Mejoran los 8¹','Promedio P5–P95'],m.risk.map((r,j)=>[names[j],f(r.safe)+' %',r.band[0]+'–'+r.band[2]]))}
 ¹ Frecuencia entre 1.000 variantes de los supuestos, con límites de riesgo. No es una probabilidad de éxito real.`,
 `<h4>Cómo reproducirlo</h4>Selección inicial de 20.000 partidas al azar y diez rondas de cambios de una firma, de la calle o de las cuentas, en los 30 mejores elegibles. Luego 1.000 pruebas con multiplicadores uniformes de 0,5 a 1,5 por indicador y signo sobre efectos directos y diferidos netos, redondeados. Se mantienen las reglas fiscales y el contexto. Todos reciben los mismos cambios. Como los supuestos cambian los indicadores, también puede cambiar qué problemas llegan: ante un capítulo que no enfrentó en su recorrido, la mixta sigue el guion pragmático. Un valor alto en empleo u oferta no equivale a una tasa observada. La combinación se seleccionó en el propio juego y tiene ventaja frente a guiones fijos.`)]])}`
}
function mixStep(i){return inDefault(()=>mixStepRaw(i))}
function mixStepRaw(i){
 const b=study.modes[stress].best,c=simulate(b.p,b.q,study.modes[stress]).agenda[i],n=b.p[i],q=b.q[i],j=teams.findIndex(t=>t[2][c]===n),k=teams.findIndex(t=>t[3][i]===q);
 return '<b>La calle · '+profiles[j]+'</b> · <i>'+chapters[c][0]+'.</i> '+chapters[c][2][n][0]+'<br><b>Las cuentas · '+profiles[k]+'</b> · '+macro[i][3][q][0]
}
function stepMix(i){document.querySelector('#what').innerHTML=mixStep(i)}
