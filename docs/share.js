// Compartir el resultado. X y WhatsApp llevan texto y enlace. Facebook y LinkedIn solo muestran la tarjeta del enlace,
// así que cada resultado posible tiene su página en r/ (se generan con node share.cjs) con título e imagen propios.
// El enlace solo dice el puntaje y si la mejora es sostenible. Nunca las decisiones.
const tiers=[[68,'Para el bronce'],[63,'Gran presidencia'],[57,'Buen gobierno'],[51,'Zafó'],[0,'Mejor ni preguntes']];
const tierOf=score=>tiers.findIndex(t=>score>=t[0]);
const verdict=ok=>ok?'con precios, deuda y reservas bajo control':'con la mejora en riesgo';
const shareText=(score,ok)=>'Goberné 20 años en Presidente'+(typeof scn!=='undefined'&&scn!=='hoy'?' ('+scenarioOf(scn)[1].toLowerCase()+')':'')+' y dejé el país con '+score+'/100 de satisfacción, '+verdict(ok)+'. ¿Qué país dejarías vos?';
const sharePage=(score,ok)=>'r/'+score+(ok?'s':'r')+'.html';
const tierImage=(score,ok)=>'r/t'+tierOf(score)+(ok?'s':'r')+'.png';
// Tarjeta de 1200 × 630: el barrio como quedó, el veredicto y el puntaje. Sin puntaje (score = null) dibuja la tarjeta genérica de un nivel.
function drawCard(canvas,state,score,ok,tier=tierOf(score),host=''){
 const g=canvas.getContext('2d'),W=1200,H=630,navy='#112f48';
 g.setTransform(1,0,0,1,0,0);
 g.fillStyle='#f7f3e8';g.fillRect(0,0,W,H);
 // Encabezado con la bandera.
 [['#62accc',44],['#fff',54],['#62accc',64]].forEach(([c,y])=>{g.fillStyle=c;g.fillRect(48,y,50,10)});
 g.fillStyle='#e0a12b';g.beginPath();g.arc(73,59,4,0,7);g.fill();
 g.fillStyle=navy;g.textBaseline='alphabetic';g.textAlign='left';
 g.font='bold 30px Arial';g.fillText('PRESIDENTE',114,70);
 g.font='italic 26px Georgia';g.fillText('Elegí tu propia Argentina',318,70);
 // El barrio, con el mismo dibujo del juego.
 const sky=g.createLinearGradient(0,110,0,580);sky.addColorStop(0,'#b9dfe8');sky.addColorStop(1,'#d7ecec');
 g.fillStyle=sky;g.beginPath();g.roundRect(48,104,660,478,22);g.fill();
 const town=document.createElement('canvas');town.width=1920;town.height=1050;
 drawTown(town,state,20);g.drawImage(town,48,162,660,361);
 // Veredicto.
 const x=752,wide=W-48-x;
 g.fillStyle='#1d5f7f';g.font='bold 17px Arial';g.letterSpacing='2px';g.fillText('DESPUÉS DE 20 AÑOS DE GOBIERNO',x,140);g.letterSpacing='0px';
 let size=62;g.fillStyle=navy;
 do{g.font='bold '+size+'px Georgia';size-=2}while(g.measureText(tiers[tier][1]).width>wide);
 g.fillText(tiers[tier][1],x,212);
 // Cara del resultado y puntaje.
 const mood=[2,2,1,1,0][tier],cx=x+62,cy=318;
 g.fillStyle=['#ffac97','#ffdb83','#90dfb7'][mood];g.beginPath();g.arc(cx,cy,62,0,7);g.fill();
 g.fillStyle='#18364a';[-20,20].forEach(d=>{g.beginPath();g.arc(cx+d,cy-12,7,0,7);g.fill()});
 g.strokeStyle='#18364a';g.lineWidth=9;g.lineCap='round';g.beginPath();g.moveTo(cx-24,cy+20);g.quadraticCurveTo(cx,cy+20+[-28,0,28][mood],cx+24,cy+20);g.stroke();
 g.fillStyle=navy;
 if(score===null){
 const top=tier?tiers[tier-1][0]-1:100;
 g.font='bold 34px Arial';g.fillText(tier===tiers.length-1?'Menos de '+tiers[tier-1][0]:tier?'De '+tiers[tier][0]+' a '+top:tiers[tier][0]+' o más',x+146,312);
 g.font='24px Arial';g.fillText('puntos sobre 100',x+146,348)
 }else{
 g.font='bold 124px Arial';g.fillText(score,x+140,362);
 const w=g.measureText(score).width;g.font='bold 40px Arial';g.fillStyle='#5b6f7c';g.fillText('/100',x+146+w,362)
 }
 g.font='bold 23px Arial';g.fillStyle=ok?'#16705b':'#a04021';
 g.fillText(ok?'✓ Precios, deuda y reservas':'✗ La mejora quedó en riesgo',x,434);
 if(ok)g.fillText('   bajo control',x,464);
 g.fillStyle=navy;g.font='bold 34px Georgia';g.fillText('¿Qué país dejarías vos?',x,532);
 g.font='20px Arial';g.fillStyle='#1d5f7f';g.fillText(host,x,572)
}
// Lo que se comparte de la partida terminada.
function mine(){const sim=simulate(path,plan);return {state:sim.state,score:happiness(sim.state),ok:steady(sim.money)}}
const shareUrl=(score,ok)=>new URL(sharePage(score,ok),location.href.split(/[?#]/)[0]).href;
let cardFile=null;
function shareBox(){
 const {score,ok}=mine(),url=encodeURIComponent(shareUrl(score,ok)),text=encodeURIComponent(shareText(score,ok));
 const links=[['X','https://twitter.com/intent/tweet?text='+text+'&url='+url],['Facebook','https://www.facebook.com/sharer/sharer.php?u='+url],['LinkedIn','https://www.linkedin.com/sharing/share-offsite/?url='+url],['WhatsApp','https://wa.me/?text='+text+'%20'+url]];
 return `<h3 class="line">Compartí tu presidencia</h3><canvas id="card" class="sharecard" width="1200" height="630" role="img" aria-label="Tarjeta para compartir. ${tiers[tierOf(score)][1]}: ${score} sobre 100, ${verdict(ok)}."></canvas>
 <div class="sharebtns">${links.map(([n,u])=>`<a class="run" href="${u}" target="_blank" rel="noopener" onclick="track('compartir-${n.toLowerCase()}')">${n}</a>`).join('')}<button class="run" onclick="copyShare(this)">Copiar enlace</button><button class="run" onclick="saveCard()">Descargar imagen</button>${navigator.share?'<button class="run" onclick="shareResult()">Más opciones ↗</button>':''}</div>
 <div class="muted">El enlace muestra tu puntaje y si la mejora es sostenible, nunca tus decisiones. X y WhatsApp llevan además el texto. Facebook y LinkedIn muestran la tarjeta del enlace.</div>`
}
// Dibuja la tarjeta de la partida y la deja lista como archivo, para compartirla sin esperas.
function paintCard(){
 const canvas=document.querySelector('#card');
 if(!canvas)return;
 const {state,score,ok}=mine();
 drawCard(canvas,state,score,ok,tierOf(score),(location.host+location.pathname).replace(/(index\.html)?$/,'').replace(/\/$/,''));
 cardFile=null;canvas.toBlob(b=>{if(b)cardFile=new File([b],'presidente.png',{type:'image/png'})},'image/png')
}
function copyShare(button){
 const {score,ok}=mine();
 if(navigator.clipboard)navigator.clipboard.writeText(shareText(score,ok)+' '+shareUrl(score,ok)).then(()=>{button.textContent='Copiado ✓';track('compartir-copiar')},()=>{});
 else button.textContent='Este navegador no permite copiar'
}
function saveCard(){
 const a=document.createElement('a');
 a.download='presidente.png';a.href=document.querySelector('#card').toDataURL('image/png');a.click();track('compartir-imagen')
}
// Menú de compartir del dispositivo: con la imagen si el sistema la acepta.
function shareResult(){
 const {score,ok}=mine(),url=shareUrl(score,ok),text=shareText(score,ok);
 const data=cardFile&&navigator.canShare?.({files:[cardFile]})?{files:[cardFile],text:text+' '+url}:{title:document.title,text,url};
 navigator.share(data).then(()=>track('compartir-menu'),()=>{})
}
