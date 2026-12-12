const assert=require('node:assert/strict');
eval(require('fs').readFileSync('docs/model.js','utf8')+`
for(let i=0;i<10;i++)assert.equal(new Set(teams.map(t=>t[2][i])).size,3);
for(let t of teams)assert.equal(matches(t[2],t),10);
assert.deepEqual(simulate('000').log[2].delay,[3,0,0,1,3]);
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
 for(const {money:m} of simulate(p,plan).log){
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
assert.deepEqual(s,simulate(teams[j][2],String(r).repeat(10)));
assert.equal(s.log.length,10);
const scores=s.log.map(a=>happiness(a.state));
console.log(r,j,scores.join(','));
assert(scores.every(v=>v>=30&&v<=80));
}`)
