// San Jacinto. Proyección isométrica en coordenadas de manzana.
const places=['Fábrica','Casas','Hospital','Calles','Taller'];
const neighbors=['Inés · operaria','Pablo · vecino','Ana · enfermera','Elena · municipal','Luis · técnico'];
const stories=[
 ['Se achicó el turno. Hoy volvimos caminando juntos para ahorrar el colectivo.','Seguimos con la misma cantidad de turnos.','Abrieron puestos en la planta. Esta semana me toca formar a dos compañeros.'],
 ['Dejamos la pintura para otro mes. Primero hay que llenar la heladera.','Con el sueldo hacemos las mismas compras que el año pasado.','Este mes nos alcanzó para arreglar el techo y comprar plantas.'],
 ['Se alargó la espera. Hay familias que vuelven mañana para conseguir turno.','La guardia mantiene los mismos horarios.','Abrimos más consultorios. Hoy la sala de espera se vació antes del mediodía.'],
 ['Tuvimos que postergar arreglos. Cada vez cuesta más esquivar los baches.','Conservamos el mismo margen para mantener las calles.','Hay más fondos disponibles. Esta semana volvieron las cuadrillas.'],
 ['Una máquina quedó parada. Los pedidos tardan más en salir.','Seguimos al mismo ritmo de producción.','El taller despacha más pedidos en el mismo tiempo.']
];
places.push('Escuela','Puerto');
neighbors.push('Clara · docente','Julián · despachante');
stories.push(['Faltan recursos para sostener los cursos.','Los cursos mantienen su ritmo.','Hay más plazas y materiales disponibles.'],['Perdimos pedidos del exterior.','Salen los mismos embarques.','Llegan pedidos de nuevos destinos.']);
places.push('Comisaría');
neighbors.push('Marta · comerciante');
stories.push(['Cerré antes. Ya no me animo a bajar la persiana de noche.','El barrio está como siempre. Miro dos veces antes de abrir.','Volví a abrir hasta las nueve y los chicos juegan en la vereda.']);
const pins=[[429,105],[239,233],[787,182],[461,270],[495,373],[131,66],[860,401],[118,268]];
function drawTown(canvas,state,year){
 const g=canvas.getContext('2d');
 g.scale(2,2);
 const project=(x,y,z=0)=>[480+(x-y)*49,64+(x+y)*24-z];
 function poly(c,...pts){g.fillStyle=c;g.beginPath();pts.forEach(p=>g.lineTo(...p));g.closePath();g.fill()}
 function face(c,...pts){poly(c,...pts.map(p=>project(...p)))}
 function oval(x,y,z,w,h,c){g.fillStyle=c;g.beginPath();g.ellipse(...project(x,y,z),w,h,0,0,7);g.fill()}
 function line(c,w,a,b){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(...project(...a));g.lineTo(...project(...b));g.stroke()}
 function box(x,y,w,d,h,c,s,t,z=0){
 const u=x+w,v=y+d;
 face(c,[x,v,z],[u,v,z],[u,v,z+h],[x,v,z+h]);
 face(s,[u,y,z],[u,v,z],[u,v,z+h],[u,y,z+h]);
 face(t,[x,y,z+h],[u,y,z+h],[u,v,z+h],[x,v,z+h])
 }
 const rect=(x,y,w,d,c,z=0)=>face(c,[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]);
 const level=k=>Math.max(-3,Math.min(3,Math.sign(state[k]-base[k])*Math.ceil(Math.abs(state[k]-base[k])/4)));
 function tree(x,y,r=1){
 oval(x+.09,y,0,18*r,8*r,'#264e4538');
 line('#81553e',5,[x,y],[x,y,24*r]);
 oval(x,y,31*r,16*r,22*r,'#287357');oval(x-.05,y+.04,36*r,13*r,19*r,'#439863');oval(x-.13,y+.07,43*r,8*r,11*r,'#85ba60')
 }
 function person(x,y,i){
 oval(x,y,0,7,3,'#1e3e513b');
 const c=['#f7bd3b','#e3644e','#216989','#995497'][i%4];
 line('#24394d',4,[x-.05,y,0],[x,y,10]);line('#24394d',4,[x+.06,y,0],[x,y,10]);
 oval(x,y,13,5,8,c);oval(x,y,22,5,5,i%2?'#b56d44':'#f2b18a');oval(x,y,25,5.5,3,'#492f30')
 }
 function panes(x,y,w,d,h,n,lit){
 for(let j=0;j<n;j++){
 let a=x+w*(j+.18)/n,b=a+w*.62/n;
 face(j<lit?'#ffe49a':'#375567',[a,y+d,h],[b,y+d,h],[b,y+d,h+16],[a,y+d,h+16]);
 let q=y+d*(j+.18)/n,r=q+d*.62/n;
 face(j<lit?'#ffc96c':'#284657',[x+w,q,h],[x+w,r,h],[x+w,r,h+16],[x+w,q,h+16])
 }}
 function house(x,y,w,d,h,roof){
 const u=x+w,v=y+d,m=x+w/2;
 box(x,y,w,d,h,level(1)<0?'#d4ba94':'#fff2cf','#cda784','#ffebc3');
 face('#fff2cf',[x,v,h],[u,v,h],[m,v,h+26]);
 face(roof,[x-.06,y,h],[m,y,h+26],[m,v+.06,h+26],[x-.06,v+.06,h]);
 face(level(1)<0?'#825e56':'#ad5043',[m,y,h+26],[u+.06,y,h],[u+.06,v+.06,h],[m,v+.06,h+26]);
 panes(x,y,w,d,11,3,2+level(1));
 face('#43616b',[m-.12,v],[m+.12,v],[m+.12,v,26],[m-.12,v,26]);
 if(level(1)<0)for(let j=0;j< -level(1);j++)line('#563e3c',4,[m+.12+j*.14,y+.2,47-j*5],[m+.12+j*.14,y+.65,47-j*5]);
 if(level(1)>0)for(let j=0;j<level(1)+1;j++)oval(x+.15+j*.18,v+.1,6,5,5,j%2?'#fa8070':'#ffe158')
 }
 // Escuela y embarcadero en las orillas del barrio.
 box(-1.76,4.5,1.8,1.38,13,'#7b6856','#876d51','#a5c875',-13);
 box(-1.6,4.64,1.42,1,37,'#ffe5ac','#dbaa61','#e36e47');
 panes(-1.6,4.64,1.42,1,10,5,3+level(5));
 line('#344958',3,[-1.1,5,37],[-1.1,5,72]);box(-1.1,5,.5,.03,13,'#66b6e1','#8ac7d5','#fff',59);
 box(8.88,1.5,1.83,1.52,10,'#ad7243','#885a3d','#d59959',-10);
 for(let j=0;j<3+level(6);j++)box(9.12+j%3*.48,1.7+Math.floor(j/3)*.61,.43,.54,18,j%2?'#4285a2':'#df6841','#834138','#ffd084');
 // Comisaría del barrio.
 box(1.05,9.05,1.6,1,30,'#dfe7ee','#a9bccd','#f4f8fb',-13);
 box(1.05,9.05,1.6,1,6,'#2b5774','#1f4560','#3d7096',17);
 for(let j=0;j<Math.max(1,2+level(7));j++)oval(1.3+j*.28,10.25,0,9,4,'#1d4f8f');
 // Plataforma y calles
 box(0,0,9,9,18,'#926e53','#785a49','#9bc876',-18);
 for(let x=0;x<9;x++)for(let y=0;y<9;y++)if((x+2*y)%3===1)rect(x,y,1,1,'#a6ce7e');
 rect(0,3.74,9,1.52,'#dedbc7');rect(3.74,0,1.52,9,'#dedbc7');
 rect(0,4,9,1,'#566776');rect(4,0,1,9,'#566776');
 for(let j=0;j<9;j++)if(j!==4){rect(j+.2,4.48,.53,.04,'#ffdf87');rect(4.48,j+.2,.04,.53,'#ffdf87')}
 for(let j=0;j<6;j++){rect(5.15,4.06+j*.155,.32,.08,'#f4f0de');rect(4.06+j*.155,3.54,.08,.32,'#f4f0de')}
 for(let j=0;j<3-level(3);j++)oval(5.9+j*.45,4.23+j%2*.5,0,9,4,'#303c49');
 for(let j=0;j<level(3)+1;j++){let x=5.7+j*.95;line('#344956',3,[x,3.85],[x,3.85,39]);oval(x,3.85,40,6,6,'#ffefab')}
 // Planta industrial
 rect(.25,.25,3.35,3.33,'#c9c7b5');
 for(let x of [1,1.65]){box(x,.55,.35,.36,86,'#c25c42','#924539','#394857');box(x,.55,.35,.36,10,'#ffe9ce','#dbc9ad','#364652',70)}
 box(.6,1.25,2.65,1.85,50,'#de8c56','#af583d','#f3b768');
 for(let j=0;j<3;j++){
 let x=.6+j*.883;
 face('#ffe4bc',[x,3.1,50],[x+.88,3.1,50],[x+.88,3.1,71]);
 face('#456779',[x,1.25,50],[x+.88,1.25,71],[x+.88,3.1,71],[x,3.1,50])
 }
 panes(.6,1.25,2.65,1.85,25,6,3+level(0));
 for(let i=0;i<3+level(0);i++)person(.57+i*.51,3.44,i);
 // Viviendas
 rect(.4,5.5,3.15,3.05,level(1)<0?'#beba78':'#86b867');
 house(.5,5.58,1.3,1.05,38,'#ed7754');house(2.14,5.6,1.25,1.23,38,'#f48b57');
 house(1.27,7.22,1.39,1.15,38,'#de6949');
 if(level(1)>=0)tree(3.22,7.68,.8);tree(.58,7.2,.82);
 person(3.54,6.94,1);
 // Hospital
 rect(5.35,.38,3.25,3.2,'#d9d9cb');
 box(5.65,.7,2.42,1.8,87,'#fff7dc','#aecdd2','#fffdf3');
 for(let z of [12,40,66])panes(5.65,.7,2.42,1.8,z,6,3+level(2));
 box(6.27,2.51,1.3,.57,33,'#88b7c1','#558e9d','#f3faf2');
 box(6.3,1.26,.8,.15,34,'#fffef7','#9bb4bc','#fff',87);
 line('#db483e',7,[6.7,1.42,92],[6.7,1.42,116]);line('#db483e',7,[6.49,1.42,104],[6.91,1.42,104]);
 for(let j=0;j<3-level(2);j++)person(6.55+j*.32,3.32,j+2);
 // Taller
 rect(5.44,5.47,2.99,2.95,'#d1bc91');
 box(5.74,5.73,2.27,1.73,49,'#f5cf74','#cd8a43','#327c83');
 box(5.65,5.66,2.45,1.89,7,'#2f7278','#205561','#59a5a4',48);
 panes(5.74,5.73,2.27,1.73,20,5,2+level(4));
 for(let j=0;j<3+level(4);j++)box(5.79+j*.39,7.84,.32,.32,14,'#be7035','#98572c','#ffcc71');
 person(8.38,7.1,3);
 for(let [x,y] of [[.35,8.5],[3.4,8.5],[8.62,1],[8.63,2.32],[5.38,8.51],[8.55,5.62],[8.55,8.44]])tree(x,y,.88);
}
let cursor=0,focusPlace=0,timer=null;
// Años cerrados: los que ya tienen las dos firmas.
const closed=()=>Math.min(path.length,plan.length);
function stopTour(){clearInterval(timer);timer=null}
function tour(){
 if(timer){stopTour();paint();return}
 if(cursor===closed())cursor=0;
 timer=setInterval(()=>{cursor++;if(cursor>=closed())stopTour();paint()},2200);paint()
}
function seek(y,k){stopTour();cursor=y;focusPlace=k??-1;paint();if(k!=null){const node=document.querySelector('#resident');node.open=true;node.scrollIntoView({block:'nearest'})}}
function paint(){
 const {state,log}=simulate(path.slice(0,cursor),plan),d=log.at(-1)?.delta||base.map(()=>0);
 if(focusPlace<0||timer)focusPlace=d.map(Math.abs).indexOf(Math.max(...d.map(Math.abs)));
 const k=focusPlace,tone=n=>n>0?'up':n<0?'down':'same';
 const mark=n=>n>0?'↑':n<0?'↓':'=';
 document.querySelector('#town').innerHTML=`
 <div class="row"><b>San Jacinto · ${cursor?'Año '+cursor:'Inicio'}</b><button onclick="tour()" ${closed()?'':'disabled'}>${timer?'Ⅱ Pausar':'▶ Repasar años'}</button></div>
 <div class="stage"><div class="scene"><canvas width="1920" height="1050" aria-label="Barrio de San Jacinto"></canvas><div class="car"></div>
 ${pins.map(([x,y],j)=>`<button class="pin ${tone(d[j])} ${k===j?'chosen':''}" style="left:${x/9.6}%;top:${y/5.25}%" onclick="seek(${cursor},${j})" aria-label="${places[j]} ${sign(d[j])}"><svg viewBox="0 0 30 30"><circle cx="10" cy="12" r="2"/><circle cx="20" cy="12" r="2"/><path d="M9 19 Q15 ${d[j]>0?27:d[j]<0?12:19} 21 19" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>${mark(d[j])}${Math.abs(d[j])}</button>`).join('')}</div></div>
 <div class="years">${Array.from({length:closed()+1},(_,j)=>`<button class="${j===cursor?'now':''}" onclick="seek(${j})">${j||'Inicio'}</button>`).join('')}</div>
 ${dashboard(log.at(-1)?.money||initialBudget,cursor?log.at(-2)?.money||initialBudget:null)}
 <details id="resident"><summary>${places[k]} · ${neighbors[k]}</summary><div class="voice"><b>${neighbors[k]}</b> · ${labels[k]} ${state[k]}/100<br>${cursor?'«'+stories[k][1+Math.sign(d[k])]+'»':'Tocá cada lugar para conocer su indicador. Las caras muestran el cambio frente al año anterior.'}</div></details>
 ${cursor&&cursor!==closed()?'<div class="muted">Año '+cursor+' · '+chapters[log.at(-1).c][2][path[cursor-1]][0]+' '+macro[cursor-1][3][plan[cursor-1]][0]+'</div>':''}
 ${cursor!==closed()?'<button class="backnow" onclick="seek(closed())">Volver al presente →</button>':''}
 ${cursor!==closed()?gauge(happiness(state),happiness(base))+bars(state,d):''}`;
 const bar=document.querySelector('#hud');
 if(bar)bar.innerHTML=hud(log.at(-1)?.money||initialBudget,state,log.at(-1)?.mood??startMood);
 drawTown(document.querySelector('#town canvas'),state,cursor)
}
