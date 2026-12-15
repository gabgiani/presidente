// Pantalla única, como un juego: marcador arriba, ciudad al centro y un panel con pestañas. La página no se desplaza.
const tabIcons={
 decide:'<path d="M7 12V5a1.6 1.6 0 0 1 3.2 0v5-6a1.6 1.6 0 0 1 3.2 0v6-5a1.6 1.6 0 0 1 3.2 0v7-3a1.6 1.6 0 0 1 3.2 0v6c0 4-3 7-7 7-3 0-4.500-1.500-6-4l-3-5c1-2 3-1 3.400 0z"/>',
 press:'<path d="M4 5h13v15H6a2 2 0 0 1-2-2zM17 9h3v9a2 2 0 0 1-3 0M7 9h7M7 12.500h7M7 16h4"/>',
 country:'<path d="M4 20V11M10 20V5M16 20v-7M22 20H2"/>',
 money:'<ellipse cx="12" cy="6.500" rx="7" ry="3"/><path d="M5 6.500v11c0 4 14 4 14 0v-11M5 12c0 4 14 4 14 0"/>',
 prize:'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4c0 3 1.500 4 3.500 4M17 6h3c0 3-1.500 4-3.500 4M12 14v4M8 20h8"/>',
 share:'<circle cx="6" cy="12" r="2.500"/><circle cx="17" cy="6" r="2.500"/><circle cx="17" cy="18" r="2.500"/><path d="M8.300 11l6.400-3.800M8.300 13l6.400 3.800"/>',
 people:'<circle cx="8" cy="9" r="3"/><circle cx="17" cy="10" r="2.500"/><path d="M2.500 20c0-7 11-7 11 0M15 15c4-1 7 1 6.500 5"/>',
 trophy:'<path d="M12 3l2.700 5.600 6.100.9-4.400 4.300 1 6.100L12 17l-5.400 2.900 1-6.100-4.400-4.300 6.100-.9z"/>',
 list:'<path d="M9 6h11M9 12h11M9 18h11M4 6h1M4 12h1M4 18h1"/>'
};
function tabIcon(name){return `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${tabIcons[name]}</svg>`}
// list: [icono, nombre, contenido]. La primera pestaña queda abierta.
function tabbed(list){
 return `<div class="tabbar" role="tablist">${list.map((t,k)=>`<button role="tab" aria-selected="${!k}" onclick="showTab(${k})">${tabIcon(t[0])}<span>${t[1]}</span></button>`).join('')}</div>${list.map((t,k)=>`<div class="sheetpane" role="tabpanel" aria-label="${t[1]}" ${k?'hidden':''}>${t[2]}</div>`).join('')}`
}
function showTab(k){
 document.querySelectorAll('.game .tabbar button').forEach((b,j)=>b.setAttribute('aria-selected',j===k));
 document.querySelectorAll('.game .sheetpane').forEach((p,j)=>p.hidden=j!==k)
}
// Pestañas de Evidencia y del comparador. Recuerdan cuál estaba abierta al volver a dibujar.
const paneAt={};
function panes(key,list){
 const at=Math.min(paneAt[key]||0,list.length-1);
 return `<div class="subtabs" role="tablist">${list.map((t,k)=>`<button role="tab" aria-selected="${k===at}" onclick="showPane('${key}',${k})">${t[0]}</button>`).join('')}</div>${list.map((t,k)=>`<div class="pane" data-pane="${key}" role="tabpanel" aria-label="${t[0]}" ${k===at?'':'hidden'}>${t[1]}</div>`).join('')}`
}
function showPane(key,k){
 paneAt[key]=k;
 const list=document.querySelectorAll(`[data-pane="${key}"]`);
 list.forEach((p,j)=>p.hidden=j!==k);
 list[0].parentElement.querySelectorAll(':scope>.subtabs button').forEach((b,j)=>b.setAttribute('aria-selected',j===k))
}
// Las 40 firmas se leen de a cinco años.
function byFive(key,render){return panes(key,[0,5,10,15].map(from=>[`Años ${from+1}–${from+5}`,render(from,from+5)]))}
// Marcador: la plata, la satisfacción y el humor del año que se está mirando.
function hud(m,state,mood){
 const chip=(title,value,note='')=>`<div class="chip${note}"><span>${title}</span><b>${value}</b></div>`;
 return `<button class="chip mood" onclick="showCountry()" aria-label="Satisfacción ${happiness(state)}. Ver los ocho indicadores">${face(happiness(state))}<span>Satisfacción ▸</span><b>${happiness(state)}</b></button>${chip('Humor social',mood,mood<sourMood?' alert':'')}${chip('Caja',fmt(m.cash))}${chip('Deuda',fmt(m.debt),m.debt>=debtLimit?' alert':'')}${chip('Reservas',fmt(m.fx),m.fx<lowReserves?' alert':'')}${chip('Inflación',fmt(m.rate)+' %',m.rate>initialBudget.rate?' alert':'')}`
}
// Historieta: Tadeo entra por la izquierda y Olivia por la derecha, cada uno con su globo.
let talks=[];
function talkHtml(k){
 const [,a,b]=talks[k];
 return `<figure class="hero left">${tadeoFace}<figcaption>Tadeo</figcaption></figure><p class="balloon one">${a}</p><p class="balloon two">${b}</p><figure class="hero right">${oliviaFace}<figcaption>Olivia</figcaption></figure>`
}
function comic(step,i){
 const money=moneyLines(step.money,i);
 talks=[];
 if(cheers[step.c]&&remarks[step.c])talks.push(['La calle',cheers[step.c][step.j],remarks[step.c][step.j]]);
 if(money)talks.push(['Las cuentas',...money]);
 if(!talks.length)return '';
 return `<div class="comicbox">${talks.length>1?`<div class="talktabs">${talks.map((t,k)=>`<button aria-pressed="${!k}" onclick="showTalk(${k})">${t[0]}</button>`).join('')}</div>`:''}<div class="comic" aria-live="polite">${talkHtml(0)}</div></div>`
}
function showTalk(k){
 document.querySelector('.comic').innerHTML=talkHtml(k);
 document.querySelectorAll('.talktabs button').forEach((b,j)=>b.setAttribute('aria-pressed',j===k))
}
// Los ocho indicadores a un toque: en el teléfono no entran bajo la ciudad.
function showCountry(){
 const sim=simulate(path.slice(0,cursor),plan),state=sim.state;
 document.querySelector('#countrybody').innerHTML=board(state,sim.log.at(-1)?.delta||[],sim.log.at(-1)?.mood??startMood);
 document.querySelectorAll('#countrybody .tile').forEach(b=>b.removeAttribute('onclick'));
 country.showModal()
}

// Modo oscuro. Sin elección guardada sigue la del sistema; con elección, la recuerda en este navegador.
function paintTheme(){const on=document.documentElement.classList.contains('dark'),b=document.querySelector('#theme');if(b)b.setAttribute('aria-pressed',on)}
function toggleTheme(){
 const on=document.documentElement.classList.toggle('dark');
 try{localStorage.setItem('presidente-tema',on?'dark':'light')}catch{}
 paintTheme()
}
paintTheme();
