// node prototipo/test.cjs — coherencia del prototipo: valores acotados, capital respetado y ninguna estrategia que gane en todo.
const assert=require('assert'),fs=require('fs'),M=require('../docs/mandato/mandato.js');
M.use(new Function(fs.readFileSync(__dirname+'/../docs/model.js','utf8')+';return {labels,base,chapters,topics,upcoming,macro,flows,supply}')());
const seen=new Set();let loans=0;
function play(pick,seed=1,init){
 let s=M.advance(M.start(seed,init)),turns=0;
 while(s.month<12){
  const choices={};
  M.pending(s).forEach(k=>seen.add(k));
  for(const k of M.pending(s)){const o=M.optionsOf(s,k),n=pick(k,o,s);if(n!==undefined)choices[k]=n}
  const was=s,mid=M.step(s,choices);
  // Lo que la caja no cubre se paga con deuda solo mientras haya crédito; sin crédito, con emisión.
  if(mid.log.at(-1).notes.some(n=>n.startsWith('No había caja'))){assert(M.creditOpen(was),'deuda nueva sin crédito');loans++}
  s=M.advance(mid);turns++;
  for(const key of ['official','blue','reserves','cash','debt','infl','wage','tension','mood','gap'])assert(Number.isFinite(s[key]),key);
  assert(s.blue>=s.official,'el blue no puede quedar debajo del oficial');
  assert(s.ind.every(v=>v>=0&&v<=100),'índices');
  assert(s.mood>=0&&s.mood<=100&&s.cash>=0&&s.reserves>0,'fuera de rango '+JSON.stringify(M.summary(s)));
 }
 // Ningún problema de la calle se repite en el año: una medida firmada no vuelve a ofrecerse.
 assert.equal(new Set(s.log.map(x=>x.c)).size,s.log.length,'capítulo repetido en el año');
 return {...M.summary(s),turns};
}
let seed=7;const random=()=>(seed=(seed*48271)%2147483647)/2147483647;
const fixed={nada:()=>undefined,primera:(k,o)=>o[0].n,segunda:(k,o)=>o[Math.min(1,o.length-1)].n,ultima:(k,o)=>o.at(-1).n};
const results=Object.entries(fixed).map(([name,pick])=>({name,...play(pick)}));
const runs=Array.from({length:4000},(_,i)=>play((k,o)=>random()<.2?undefined:o[Math.floor(random()*o.length)].n,i+1));
console.table(results);
const span=key=>[Math.min(...runs.map(x=>x[key])),Math.max(...runs.map(x=>x[key]))];
console.table(Object.fromEntries(['annual','blue','gap','reserves','mood','wage','cash','strikes','turns'].map(k=>[k,{min:span(k)[0],max:span(k)[1]}])));
// Ninguna estrategia fija es la mejor a la vez en inflación, humor y reservas.
const best=key=>results.slice().sort((a,b)=>key==='annual'?a[key]-b[key]:b[key]-a[key])[0].name;
assert(new Set(['annual','mood','reserves'].map(best)).size>1,'una sola estrategia gana en todo: '+best('mood'));
// El cepo abre la brecha y sin cepo se mantiene chica.
const year=withCepo=>{let s=M.start();s.cepo=withCepo;for(let i=0;i<4;i++)s=M.step(s);return s.gap};
assert(year(true)>.15&&year(false)<.1,'la brecha no responde al cepo');
// Las vacaciones suben la demanda de dólares.
assert(M.dollars(M.start()).demand>M.dollars({...M.start(),month:4}).demand);
// Escenarios de arranque: reservas, deuda e inflación de partida cambian, y cualquier recorrido sigue acotado y con salida.
const S=new Function(fs.readFileSync(__dirname+'/../docs/model.js','utf8')+fs.readFileSync(__dirname+'/../docs/escenarios.js','utf8')+';return {labels,base,chapters,topics,upcoming,macro,flows,supply,applyScenario,scenarioList,scenarioData,initialBudget}')();
M.use(S);
const finals={};
for(const [id,,,year] of S.scenarioList){
 S.applyScenario(id);
 const init=year?{reserves:Math.round(24*S.initialBudget.fx/30*10)/10,debt:S.initialBudget.debt,infl:Math.round(Math.max(.3,Math.min(6,(Math.pow(1+S.scenarioData[year].IPC/100,1/12)-1)*100))*10)/10}:{};
 assert.equal(M.start(1,init).debt,year?S.initialBudget.debt:300);
 const out=Array.from({length:300},(_,i)=>play((k,o)=>random()<.2?undefined:o[Math.floor(random()*o.length)].n,i+1,init));
 finals[id]={annual:Math.round(out.reduce((a,x)=>a+x.annual,0)/out.length),mood:Math.round(out.reduce((a,x)=>a+x.mood,0)/out.length),inicio:S.base[0]};
}
console.table(finals);
S.applyScenario('hoy');M.use(new Function(fs.readFileSync(__dirname+'/../docs/model.js','utf8')+';return {labels,base,chapters,topics,upcoming,macro,flows,supply}')());
console.log('Problemas que aparecieron: '+seen.size+' de '+M.order.length,M.order.filter(k=>!seen.has(k)));
assert(loans>0,'ninguna partida pagó medidas con deuda');
console.log('Prototipo verificado · '+runs.length+' partidas al azar');
