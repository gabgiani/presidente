// node prototipo/test.cjs — coherencia del prototipo: valores acotados, capital respetado y ninguna estrategia que gane en todo.
const assert=require('assert'),fs=require('fs'),M=require('../docs/mandato/mandato.js');
M.use(new Function(fs.readFileSync(__dirname+'/../docs/model.js','utf8')+';return {labels,base,chapters,topics,upcoming,macro,flows,supply}')());
const seen=new Set();
function play(pick,seed=1){
 let s=M.advance(M.start(seed)),turns=0;
 while(s.month<12){
  const choices={};
  M.pending(s).forEach(k=>seen.add(k));
  for(const k of M.pending(s)){const o=M.optionsOf(s,k),n=pick(k,o,s);if(n!==undefined)choices[k]=n}
  s=M.advance(M.step(s,choices));turns++;
  for(const key of ['official','blue','reserves','cash','debt','infl','wage','tension','mood','gap'])assert(Number.isFinite(s[key]),key);
  assert(s.blue>=s.official,'el blue no puede quedar debajo del oficial');
  assert(s.ind.every(v=>v>=0&&v<=100),'índices');
  assert(s.mood>=0&&s.mood<=100&&s.cash>=0&&s.reserves>0,'fuera de rango '+JSON.stringify(M.summary(s)));
 }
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
console.log('Problemas que aparecieron: '+seen.size+' de '+M.order.length,M.order.filter(k=>!seen.has(k)));
console.log('Prototipo verificado · '+runs.length+' partidas al azar');
