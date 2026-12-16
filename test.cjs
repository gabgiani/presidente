const assert=require('node:assert/strict');
eval(require('fs').readFileSync('docs/model.js','utf8')+`
// Los tres gabinetes proponen opciones distintas en cada capítulo de la calle y en cada año de las cuentas.
for(const [col,n] of [[2,chapters.length],[3,20]]){for(const t of teams)assert.equal(t[col].length,n);for(let i=0;i<n;i++)assert.equal(new Set(teams.map(t=>t[col][i])).size,3)}
for(let t of teams){assert.equal(matches(simulate(t,t[3]),t),20);assert.equal(deskMatches(t[3],t),20)}
assert.equal(macro.length,20);
for(const m of macro){assert.equal(m[3].length,3);for(const [text,fx,after] of m[3]){assert(text&&after);for(const k of Object.keys(fx))assert(['f','f2','i','r','p','hold','d','pay','fin'].includes(k),k)}}
// Los efectos que vuelven a los dos años no caben en los dos últimos.
for(const m of macro.slice(18))for(const [,fx] of m[3])assert(!fx.f2&&!fx.hold);
assert.deepEqual(simulate('000').log[2].delay,[3,0,0,1,3,1,1,0]);
for(let n=0;n<3**10;n++){
 const p=n.toString(3).padStart(10,'0'),s=simulate(p);
 assert.equal(teams.reduce((a,t)=>a+matches(s,t),0),10);
 assert.deepEqual(s.state,simulate(p).state);
 for(const step of s.log)assert(step.state.every(x=>Number.isFinite(x)&&x>=0&&x<=100));
}
console.log('59049 recorridos verificados');`)
eval(require('fs').readFileSync('docs/model.js','utf8')+`
for(const p of ['00000000000000000000','11111111111111111111','22222222222222222222',...automatic().map(s=>s.path)]){
 for(const plan of ['','00000000000000000000','11111111111111111111','22222222222222222222','01201201201201201201',...teams.map(t=>t[3])]){
 let prev=initialBudget;
 for(const {money:m} of simulate(p,plan).log){
 assert.equal(round(prev.debt+m.loan-m.pay+m.swap),m.debt);
 assert(m.debt<=debtLimit||m.debt<=prev.debt);
 assert.equal(round(m.balance+m.tax+m.print+m.loan+m.draw-m.pay-m.save),0);
 assert.equal(round(prev.cash-m.draw+m.save),m.cash);
 assert.equal(prev.fx+m.fxFlow,m.fx);
 assert(m.cash>=0&&m.rate>=0&&m.fx>=0);
 prev=m;
 }
 }
}
// Año 1: el presupuesto expansivo con emisión deja más inflación y menos deuda que el déficit cero con deuda.
const zero=teams[0][3][0],print=teams[1][3][0],a=simulate('2',zero).money,b=simulate('2',print).money;
assert(b.print>0&&b.rate>a.rate&&b.debt<=a.debt&&a.fx===b.fx);
// Sin segunda firma solo corre el evento del año.
assert.equal(simulate('0').money.k,-1);
// La tasa sube con la deuda y las reservas críticas devalúan.
assert(creditRate(360)>creditRate(300)&&creditRate(300)===4&&creditRate(0)===3);
assert.equal(budget({...initialBudget,fx:lowReserves-1},0,0,0,base,base.map(()=>0)).deval,3);
console.log('Cuentas conciliadas',a.debt,b.debt,a.rate,b.rate)`)
eval(require('fs').readFileSync('docs/model.js','utf8')+`
assert.equal(happiness(base),51);
for(const [j,s] of automatic().entries()){const r='G';
// Un gabinete que sigue su guion firma lo mismo que una partida con esas firmas.
assert.deepEqual(s,simulate(s.path,teams[j][3]));
assert.equal(s.log.length,20);
const scores=s.log.map(a=>happiness(a.state));
console.log(r,j,scores.join(','));
assert(scores.every(v=>v>=0&&v<=100));
}`)
eval(require('fs').readFileSync('docs/model.js','utf8')+`
assert.equal(chapters.length,40);
assert.equal(topics.length,chapters.length);assert.equal(flows.length,chapters.length);
for (const c of chapters){assert.equal(c[2].length,3);for(const [text,impact,delay,after] of c[2]){
 assert(text&&after);assert.equal(impact.length,8);
 if(delay)assert.equal(delay.length,8);
}}
for(const [n,kind] of topics)assert(n>=0&&n<8&&Math.abs(kind)===1);
for(const row of flows)assert.equal(row.length,3);
// La agenda: hitos en su año, ningún capítulo repetido, ningún indicador dos años seguidos y ningún problema con su indicador alto mientras quede otra cosa.
let calm=0,turns=0;
let seed=537;
function random(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let i=0;i<5000;i++){
 let path='',plan='';
 for(let j=0;j<20;j++){path+=random(3);plan+=random(3)}
 const s=simulate(path,plan);
 assert.deepEqual(s.log.slice(0,10),simulate(path.slice(0,10),plan.slice(0,10)).log);
 assert.equal(teams.reduce((a,t)=>a+matches(s,t)+deskMatches(plan,t),0),40);
 assert.equal(s.path,path);assert.equal(s.agenda.length,20);assert.equal(new Set(s.agenda).size,20);
 for(const [y,c] of Object.entries(fixed))assert.equal(s.agenda[y],c);
 s.agenda.forEach((c,y)=>{const w=s.why[y];
  if(y&&fixed[y]===undefined&&fixed[y-1]===undefined)assert.notEqual(topics[c][0],topics[s.agenda[y-1]][0]);
  if(!w)return;turns++;
  assert.equal(w.v,(y?s.log[y-1].state:base)[w.n]);
  if(w.kind>0&&w.v>=60)calm++;
 });
 for(const step of s.log){
 assert(step.state.every(x=>Number.isFinite(x)&&x>=0&&x<=100));
 assert(step.money.fx>=0&&step.money.cash>=0&&Number.isFinite(step.money.debt));
 }
}
// Humor social: acotado, y solo hay paro con humor bajo y una firma impopular.
{let strikes=0,unrest=0,n=0;seed=91;
for(let g=0;g<1500;g++){let p='',q='';for(let j=0;j<20;j++){p+=random(3);q+=random(3)}
 const s=simulate(p,q);let mood=startMood;n++;
 s.log.forEach((l,y)=>{
  assert(l.mood>=0&&l.mood<=100&&Number.isInteger(l.mood));
  assert.equal(l.strike,mood<sourMood&&unpopular(chapters[l.c][2][l.j],stance(y,+q[y])));
  assert.equal(l.unrest,mood<angryMood);
  assert.equal(l.mood,nextMood(mood,l.delta,l.money));
  strikes+=l.strike;unrest+=l.unrest;mood=l.mood});
 assert.equal(s.mood,mood)}
assert(strikes/n>.5&&strikes/n<4,strikes/n);
// Las malas noticias pesan el doble: un punto perdido no se compensa con uno ganado.
assert(nextMood(50,[1,-1,0,0,0,0,0,0],initialBudget)<50);
console.log('Humor social verificado',(strikes/n).toFixed(2)+' paros y '+(unrest/n).toFixed(2)+' años de protesta por partida')}
// Con capítulos de sobra, un problema casi nunca llega con su indicador alto.
assert(calm/turns<.005,calm/turns);
// El próximo capítulo se conoce antes de firmarlo y no cambia al firmar.
for(const p of ['','0','021','1202120']){const a=simulate(p,p).agenda;assert.equal(a.length,p.length+1);assert.deepEqual(simulate(p+'1',p+'1').agenda.slice(0,p.length+1),a)}
console.log('5000 partidas de 20 años, continuidad y agenda verificadas',(100*calm/turns).toFixed(2)+'% de problemas con indicador alto')`)
eval(require('fs').readFileSync('docs/model.js','utf8')+`
const archive=require('./docs/argentina.json'),analysis=require('./docs/results.json');
assert.equal(Object.keys(archive.series).length,34);
assert.equal(Object.values(archive.series).reduce((n,s)=>n+Object.keys(s.data).length,0),885);
for(const m of analysis.modes){
 const s=simulate(m.best.p,m.best.q,m);
 assert.equal(Math.min(...s.state.map((v,i)=>v-base[i])),m.best.minimum);
 assert.equal(s.money.debt,m.best.debt);
 assert.equal(happiness(s.state),m.best.avg);
 assert.equal(s.log.length,20);
}
assert.deepEqual(analysis.historical.stats.map(x=>[x.wins,x.n]),[[5,11],[6,21]]);
assert.equal(archive.series.BM.data['2024'],55.2)
assert.equal(archive.series.MAT.data['2015'],undefined)
console.log('Series, datos ausentes y simulaciones reproducidos')
`)
const pairs=require('./docs/match.json');
for(const n of [4,5]){
 const rank=pairs.ranks[n];
 assert.equal(rank.inside,0);
 assert.equal(rank.top[0].code,'SUR');
 for(const c of rank.top){
  assert.equal(c.rows.length,3);
  const z=c.rows[0].slice(0,n).map((v,i)=>(v-pairs.calendar.ARG[0][i])/[2,30,50,3,3][i]);
  assert(Math.abs(c.distance-Math.hypot(...z))<.001);
 }
}
assert.deepEqual(pairs.windows.GBR.map(r=>r[0]),[-10,-9.3,-7.4]);
assert.deepEqual(pairs.calendar.ARG,pairs.windows.ARG);
console.log('Comparación internacional verificada')
// Ranking: descarta filas inválidas y ordena sostenibles primero, sin confiar en puntajes enviados.
eval(require('fs').readFileSync('docs/model.js','utf8')+require('fs').readFileSync('docs/escenarios.js','utf8')+require('fs').readFileSync('docs/ranking.js','utf8').replace(/if\(rankingOn\(\)\)document.*\n/,'')+`
const debt='0'.repeat(20),rows=automatic().map((s,i)=>({id:i+1,name:i,path:s.path,plan:debt}));
const out=rankRows([...rows,{id:9,name:1,path:'<b>',plan:debt},{id:10,name:99999,path:rows[0].path,plan:debt}]);
assert.equal(out.length,3);
for(let i=1;i<out.length;i++)assert(out[i-1].ok>out[i].ok||out[i-1].ok===out[i].ok&&out[i-1].score>=out[i].score);
assert.equal(new Set(Array.from({length:40000},(_,n)=>nickname(n))).size,40000);
assert(!rankingOn());
console.log('Ranking verificado');`)
// Compartir: cada resultado posible tiene su página con el puntaje en el título y la imagen de su nivel.
eval(require('fs').readFileSync('docs/share.js','utf8')+`
const fs=require('fs');
assert.deepEqual([100,68,67,63,62,57,56,51,50,0].map(tierOf),[0,0,1,1,2,2,3,3,4,4]);
for(let s=0;s<=100;s++)for(const ok of [true,false]){
 const html=fs.readFileSync('docs/'+sharePage(s,ok),'utf8');
 assert(html.includes('con '+s+'/100')&&html.includes('/'+tierImage(s,ok))&&html.includes(verdict(ok)));
 assert(fs.existsSync('docs/'+tierImage(s,ok)));
}
assert.equal(fs.readdirSync('docs/r').length,212);
assert(!shareText(64,true).includes('undefined'));
console.log('Compartir verificado');`)
// Fuentes: cada asesor, en cada capítulo y cada año, declara su nivel de respaldo, y solo «Supuesto del juego» puede ir sin enlace.
eval(require('fs').readFileSync('docs/model.js','utf8')+require('fs').readFileSync('docs/fuentes.js','utf8')+`
for(const desk of [false,true])for(let t=0;t<3;t++){
 const table=(desk?groundsDesk:groundsStreet)[t];
 assert(Object.keys(table).every(k=>+k>=0&&+k<(desk?20:40)));
 for(let i=0;i<(desk?20:40);i++){
  const g=ground(t,i,desk);
  assert(levels[g.level]&&g.why.length>20);
  if(g.level!=='S')assert(g.source&&g.source[0]&&new URL(g.source[1]).protocol==='https:',t+' '+i);
  assert(!g.source||!g.source[1].includes('github.com'));
 }
}
assert(Object.values(sources).every(s=>s.length===2&&s[1].startsWith('https://')));
assert(schoolShelf.flat().every(k=>sources[k]));
console.log('Fuentes verificadas');`)
// Finales y logros: cada final y cada logro se puede conseguir, y el mismo recorrido da siempre lo mismo.
eval(require('fs').readFileSync('docs/model.js','utf8')+require('fs').readFileSync('docs/escenarios.js','utf8')+require('fs').readFileSync('docs/logros.js','utf8').replace(/^const trophyKey/m,'var trophyKey')+`
let seed=11;const rnd=()=>(seed=(seed*1664525+1013904223)>>>0)/2**32;
const seenEnd=new Set(),seenTrophy=new Set();
const play=(p,q,blind)=>{const s=simulate(p,q),fit=teams.map(t=>matches(s,t)+deskMatches(q,t)),x=facts(s,blind,fit,scenarioId),e=endingOf(s,x);
 assert(e>=0&&e<endings.length);assert.equal(endingOf(simulate(p,q),facts(simulate(p,q),blind,fit)),e);seenEnd.add(e);earned(s,x).forEach(i=>seenTrophy.add(i))};
for(let n=0;n<4000;n++){let p='',q='';for(let i=0;i<20;i++){p+=Math.floor(rnd()*3);q+=Math.floor(rnd()*3)}play(p,q,n%2===0)}
for(const t of teams)play(simulate(t,t[3]).path,t[3],true);
assert.equal(new Set(trophies.map(t=>t[0])).size,trophies.length);
assert(endings.every(e=>e[1]&&e[2]&&e[4])&&trophies.every(t=>t[1]&&t[2]));
assert.equal(endings.at(-1)[3](),true);
// Escenarios: «Hoy» deja el juego como estaba; los demás lo cambian de forma razonable y reversible.
const original=JSON.stringify([base,initialBudget,debtLimit,startGap]);
for(const [id] of scenarioList){
 applyScenario(id);
 assert(base.length===8&&base.every(v=>Number.isInteger(v)&&v>=10&&v<=90),id);
 assert(initialBudget.debt>=150&&initialBudget.debt<=450&&debtLimit>initialBudget.debt&&initialBudget.fx>0,id);
 assert(rateCap()>=10&&rateCap()<=25);
 // Cualquier recorrido sigue dando valores finitos y dentro de rango.
 for(let n=0;n<300;n++){let p='',q='';for(let i=0;i<20;i++){p+=Math.floor(rnd()*3);q+=Math.floor(rnd()*3)}
  const s=simulate(p,q);assert(s.state.every(v=>Number.isFinite(v)&&v>=0&&v<=100)&&Number.isFinite(s.money.debt)&&s.money.fx>=0&&s.money.cash>=0,id+' '+p+q);
  assert.equal(teams.reduce((a,t)=>a+matches(s,t),0),20);
  const fit=teams.map(t=>matches(s,t)+deskMatches(q,t));play(p,q,n%2===0);const e=endingOf(s,facts(s,false,fit,id));assert(e>=0)}
 for(const t of teams){const s=simulate(t,t[3]);assert(s.state.every(Number.isFinite))}
}
applyScenario('2023');assert(initialBudget.debt>300&&initialBudget.rate===scenarioTune.rateMax&&debtLimit===Math.round(initialBudget.debt*1.2));
applyScenario('2001');assert(initialBudget.fx<30&&base[0]<45&&base[6]<45,'2001: desempleo alto y pocas exportaciones');
inDefault(()=>assert.equal(JSON.stringify([base,initialBudget,debtLimit,startGap]),original));
assert.equal(scenarioId,'2001');
applyScenario('hoy');
assert.equal(JSON.stringify([base,initialBudget,debtLimit,startGap]),original);
assert.equal(seenEnd.size,endings.length,'finales sin alcanzar: '+endings.map((e,i)=>seenEnd.has(i)?'':e[0]).join(' '));
assert.equal(seenTrophy.size,trophies.length,'logros sin alcanzar: '+trophies.filter(t=>!seenTrophy.has(t[0])).map(t=>t[0]).join(' '));

for(const [id,,,year] of scenarioList)if(year)assert(scenarioFacts(id).includes('Desempleo'));
console.log('Finales y logros verificados · '+endings.length+' finales, '+trophies.length+' logros');`)

eval(['model','familia'].map(name=>require('node:fs').readFileSync('docs/'+name+'.js','utf8')).join('\n')+`
const endings=new Set();
for(const factory of '012')for(const lithium of '012')for(const end of '012'){
 const signatures=factory+'01201201'+lithium+'012012012'+end;
 const sim=simulate(signatures);
 const card=familyCard(sim,true);
 assert(!card.includes('undefined'));
 assert.equal((card.match(/class="diary-page"/g)||[]).length,9);
 endings.add(card);
 for(let i=0;i<20;i++){
  const saved=simulate(signatures.slice(0,i+1));
  const entry=familyEntry(sim.log,i);
  assert.equal(familyEntry(saved.log,i),entry);
  assert.equal(!!familyCard(saved),!!entry);
  if(entry)assert(card.includes(entry));
 }
}
assert.equal(endings.size,27);
console.log('Cuaderno de Luz verificado');
`);
