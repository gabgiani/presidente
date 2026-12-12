const assert=require('node:assert/strict');
eval(require('fs').readFileSync('docs/model.js','utf8')+`
for(let i=0;i<20;i++)assert.equal(new Set(teams.map(t=>t[2][i])).size,3);
for(let t of teams)assert.equal(matches(t[2],t),20);
assert.deepEqual(simulate('000').log[2].delay,[3,0,0,1,3,1,1,0]);
for(let n=0;n<3**10;n++){
 const p=n.toString(3).padStart(10,'0'),s=simulate(p);
 assert.equal(teams.reduce((a,t)=>a+matches(p,t),0),10);
 assert.deepEqual(s.state,simulate(p).state);
 for(const step of s.log)assert(step.state.every(x=>Number.isFinite(x)&&x>=0&&x<=100));
}
console.log('59049 recorridos verificados');`)
eval(require('fs').readFileSync('docs/model.js','utf8')+`
for(const p of ['0000000000','1111111111','2222222222',...teams.map(t=>t[2])]){
 for(const plan of ['0000000000','1111111111','2222222222','3333333333','0123012301']){
 let prev=initialBudget;
 for(const {money:m} of simulate(p.padEnd(20,p[0]),plan.repeat(2)).log){
 assert.equal(round(prev.debt+m.loan-m.pay),m.debt);
 assert.equal(round(m.balance+m.tax+m.print+m.loan+m.draw-m.pay-m.save),0);
 assert.equal(round(prev.cash-m.draw+m.save),m.cash);
 assert.equal(prev.fx+m.fxFlow,m.fx);
 assert(m.cash>=0&&m.rate>=0&&m.fx>=0);
 prev=m;
 }
 }
}
const a=simulate('00','00').money,b=simulate('00','01').money;
assert(a.debt>b.debt&&b.rate>a.rate&&a.fx===b.fx);
console.log('Cuentas conciliadas',a.debt,b.debt,a.rate,b.rate)`)
eval(require('fs').readFileSync('docs/model.js','utf8')+`
assert.equal(happiness(base),51);
for(let r=0;r<4;r++)for(const [j,s] of automatic(r).entries()){
assert.deepEqual(s,simulate(teams[j][2],String(r).repeat(20)));
assert.equal(s.log.length,20);
const scores=s.log.map(a=>happiness(a.state));
console.log(r,j,scores.join(','));
assert(scores.every(v=>v>=0&&v<=100));
}`)
eval(require('fs').readFileSync('docs/model.js','utf8')+`
assert.equal(chapters.length,20);
for (const c of chapters)for(const [,impact,delay] of c[2]){
 assert.equal(impact.length,8);
 if(delay)assert.equal(delay.length,8);
}
let seed=537;
function random(n){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n}
for(let i=0;i<5000;i++){
 let path='',plan='';
 for(let j=0;j<20;j++){path+=random(3);plan+=random(4)}
 const s=simulate(path,plan);
 assert.deepEqual(s.log.slice(0,10),simulate(path.slice(0,10),plan.slice(0,10)).log);
 assert.equal(teams.reduce((a,t)=>a+matches(path,t),0),20);
 for(const step of s.log){
 assert(step.state.every(x=>Number.isFinite(x)&&x>=0&&x<=100));
 assert(step.money.fx>=0&&step.money.cash>=0&&Number.isFinite(step.money.debt));
 }
}
console.log('5000 partidas de 20 años y continuidad verificadas')`)
eval(require('fs').readFileSync('docs/model.js','utf8')+`
const archive=require('./docs/argentina.json'),analysis=require('./docs/results.json');
assert.equal(Object.keys(archive.series).length,34);
assert.equal(Object.values(archive.series).reduce((n,s)=>n+Object.keys(s.data).length,0),885);
for(const m of analysis.modes){
 const s=simulate(m.best.p,'2'.repeat(20),m);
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
