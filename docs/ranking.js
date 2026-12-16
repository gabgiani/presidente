// Ranking público. La base guarda solo un apodo generado y las decisiones; el puntaje se calcula acá con el modelo.
// Sin url y key el ranking queda oculto. La key es la publicable (anon) de Supabase, nunca la service_role.
const rankingConfig={url:'',key:''};
const rankingRules=4; // Subir si cambian las decisiones, para no mezclar partidas de juegos distintos.
const animals=['Carpincho','Hornero','Yaguareté','Ñandú','Guanaco','Zorro','Puma','Pingüino','Flamenco','Tatú','Mulita','Cóndor','Carancho','Coatí','Peludo','Chajá','Huemul','Tero','Lobito','Benteveo'];
const traits=['Prudente','Audaz','Paciente','Curioso','Sereno','Tenaz','Frugal','Optimista','Puntual','Ahorrador','Inquieto','Diplomático','Madrugador','Metódico','Soñador','Discreto','Veloz','Memorioso','Porfiado','Sensato'];
const rankingOn=()=>!!(rankingConfig.url&&rankingConfig.key);
const nickname=n=>animals[n%20]+' '+traits[Math.floor(n/20)%20]+' '+Math.floor(n/400);
const validRow=r=>Number.isInteger(r.name)&&r.name>=0&&r.name<40000&&/^[012]{20}$/.test(r.path)&&/^[012]{20}$/.test(r.plan);
// Primero las mejoras sostenibles; después, la satisfacción; en empate, la que llegó antes.
function rankRows(rows){
 return inDefault(()=>rows.filter(validRow).map(r=>{const s=simulate(r.path,r.plan);return {...r,score:happiness(s.state),ok:steady(s.money)}}))
 .sort((a,b)=>b.ok-a.ok||b.score-a.score||a.id-b.id)
}
function rankingFetch(query,options={}){
 return fetch(rankingConfig.url+'/rest/v1/ranking'+query,{...options,headers:{apikey:rankingConfig.key,'Content-Type':'application/json',...options.headers}})
}
function myEntry(){
 try{return JSON.parse(localStorage.getItem('presidente-ranking'))}catch{return null}
}
function entryFor(){
 const e=myEntry();
 if(e&&e.path===path&&e.plan===plan)return e;
 const fresh={name:Math.floor(Math.random()*40000),path,plan,sent:false};
 try{localStorage.setItem('presidente-ranking',JSON.stringify(fresh))}catch{}
 return fresh
}
let entry=null;
function rankingBox(){
 if(!rankingOn()||scn!=='hoy')return '';
 entry=entryFor();
 return `<h3 class="line">Ranking público</h3><div id="rankbox">${entry.sent?'<p>Publicaste esta partida como <b>'+nickname(entry.name)+'</b>.</p>':`<p>Tu apodo para esta partida es <b>${nickname(entry.name)}</b>.</p><div class="muted">Si publicás, se envían el apodo y tus cuarenta firmas. Cualquiera puede verlos, y las decisiones pueden sugerir una postura política. No pedimos nombre ni correo. Una vez publicada, no se puede borrar desde el juego.</div>${btn('Publicar mi resultado','publishResult()')}`}<button class="run" onclick="showRanking()">Ver el ranking →</button></div>`
}
async function publishResult(){
 const box=document.querySelector('#rankbox'),button=box.querySelector('.primary'),e=entry;
 button.disabled=true;
 try{
 const res=await rankingFetch('',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify({name:e.name,path:e.path,plan:e.plan,rules:rankingRules})});
 if(!res.ok&&res.status!==409)throw new Error(res.status);
 e.sent=true;
 try{localStorage.setItem('presidente-ranking',JSON.stringify(e))}catch{}
 button.previousElementSibling.remove();button.outerHTML='<p>Publicado.</p>';
 showRanking()
 }catch{
 button.disabled=false;
 document.querySelector('#status').textContent='No se pudo publicar. Probá de nuevo más tarde.'
 }
}
async function showRanking(){
 const list=document.querySelector('#ranklist');
 list.textContent='Cargando…';
 if(!ranking.open)ranking.showModal();
 try{
 const res=await rankingFetch('?select=id,name,path,plan&rules=eq.'+rankingRules+'&order=id.desc&limit=1000');
 if(!res.ok)throw new Error(res.status);
 const rows=rankRows(await res.json()),mine=myEntry();
 const isMine=r=>mine?.sent&&r.name===mine.name&&r.path===mine.path&&r.plan===mine.plan;
 const own=rows.findIndex(isMine);
 const line=(r,i)=>`<tr${isMine(r)?' class="mine"':''}><td>${i+1}. ${nickname(r.name)}${isMine(r)?' · Vos':''}</td><td>${r.score}</td><td class="${r.ok?'pos':'neg'}">${r.ok?'✓ Sí':'✗ No'}</td></tr>`;
 list.innerHTML=rows.length?`<div class="scroll"><table><tr><th>Presidencia</th><th>Satisfacción</th><th>¿Sostenible?</th></tr>${rows.slice(0,20).map(line).join('')}${own>=20?line(rows[own],own):''}</table></div>`:'Todavía no hay partidas publicadas.'
 }catch{list.textContent='No se pudo cargar el ranking. Probá de nuevo más tarde.'}
}
if(rankingOn())document.querySelectorAll('.rankbutton').forEach(b=>b.hidden=false);
