// Run from the repository root. Reproducible with Node, no dependencies or network.
const fs=require('node:fs'),assert=require('node:assert/strict');
const archive=JSON.parse(fs.readFileSync('docs/argentina.json'));
function compute(){
 let seed=19831210;
 const rng=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 const quant=(a,q)=>a.slice().sort((a,b)=>a-b)[Math.floor(q*(a.length-1))];
 const hist=['GGXCNL_NGDP','SL.EMP.TOTL.SP.ZS','NE.CON.PRVT.PC.KD','SL.GDP.PCAP.EM.KD','NE.EXP.GNFS.KD'].map(c=>archive.series[c].data);
 const obs=[];
 for(let y=1994;y<=2025;y++){
   if(!hist.every(a=>Number.isFinite(a[y])&&Number.isFinite(a[y-1])))continue;
   const gains=hist.map(a=>a[y]>a[y-1]);
   obs.push({y,fiscal:gains[0],joint:gains.slice(1).every(Boolean),gains})
 }
 const stats=x=>[true,false].map(f=>{const rows=x.filter(o=>o.fiscal===f),wins=rows.filter(o=>o.joint).length;return {n:rows.length,wins,p:wins/rows.length}});
 const diffs=[];
 for(let r=0;r<2000;r++){
   const sample=[];
   while(sample.length<obs.length){
    const i=Math.floor(rng()*(obs.length-2));sample.push(...obs.slice(i,i+3))
   }
   const [a,b]=stats(sample.slice(0,obs.length));
   if(a.n&&b.n)diffs.push(a.p-b.p)
 }
 const historical={obs,stats:stats(obs),range:[.05,.95].map(q=>Math.round(100*quant(diffs,q))),n:diffs.length};
 // Cada partida son 40 dígitos: las 20 firmas de la calle, año por año, seguidas de las 20 de las cuentas.
 // El capítulo que llega cada año depende de los indicadores, así que la misma firma puede responder a problemas distintos según el recorrido.
 const code=()=>Array.from({length:40},()=>Math.floor(rng()*3)).join('');
 const plays=new Set();
 while(plays.size<20000)plays.add(code());
 function grade(s){
   const gains=s.state.map((v,i)=>v-base[i]);
   return {floor:Math.min(...gains),avg:happiness(s.state),debt:s.money.debt,low:Math.min(...s.log.map(l=>Math.min(...l.state)))}
 }
 const modes=[];
 for(const gap of [0,5.3]){
 const rank=(a,b)=>b.minimum-a.minimum||b.avg-a.avg||a.debt-b.debt;
 const pool=new Map();
 function evaluate(c){
   if(pool.has(c))return;
   const x=grade(simulate(c.slice(0,20),c.slice(20),{gap}));
   pool.set(c,{c,minimum:x.floor,avg:x.avg,debt:x.debt,low:x.low});
 }
 const eligible=()=>[...pool.values()].filter(x=>x.debt<=360&&x.low>=25).sort(rank);
 for(const c of plays)evaluate(c);
 for(let pass=0;pass<10;pass++){
   for(const {c} of eligible().slice(0,30))for(let i=0;i<40;i++)for(let j=0;j<3;j++)evaluate(c.slice(0,i)+j+c.slice(i+1));
 }
 const top=eligible()[0];assert(top);
 const best={p:top.c.slice(0,20),q:top.c.slice(20),minimum:top.minimum,avg:top.avg,debt:top.debt,low:top.low};
 // Con otros supuestos cambian los indicadores y, con ellos, la agenda. Por eso cada política se expresa por capítulo:
 // los gabinetes siguen su guion y la mixta repite lo que firmó en su recorrido; ante un capítulo que no enfrentó, sigue el guion pragmático.
 const run=simulate(best.p,best.q,{gap});
 best.s=chapters.map((_,c)=>{const i=run.agenda.indexOf(c);return i>=0&&i<20?best.p[i]:teams[2][2][c]}).join('');
 const policies=[...teams.map(t=>[t,t[3]]),[[0,0,best.s],best.q]];
 seed=20261212;
 const runs=policies.map(()=>[]);
 for(let r=0;r<1000;r++){
   const up=base.map(()=>.5+rng()),down=base.map(()=>.5+rng());const weights=Array.from({length:20},()=>({up,down}));
   policies.forEach(([p,q],j)=>runs[j].push(grade(simulate(p,q,{gap,weights}))))
 }
 const risk=runs.map(rows=>({all:rows.filter(x=>x.floor>0).length/10,safe:rows.filter(x=>x.floor>0&&x.debt<=360&&x.low>=25).length/10,band:[.05,.5,.95].map(q=>quant(rows.map(x=>x.avg),q))}));
 modes.push({gap,best,count:eligible().length,total:pool.size,risk})
 }
 const result={historical,modes};
 console.log(historical.stats,historical.range,obs.length,JSON.stringify(modes));
 fs.writeFileSync('docs/results.json',JSON.stringify(result))
}
eval(fs.readFileSync('docs/model.js','utf8')+'\n('+compute.toString()+')()')
