// Antes de asumir: qué es este juego y cómo está hecho. Se acepta una vez por navegador.
const termsKey='presidente-terms';
// Caricatura de Carlos Menem dibujada para el juego, con su promesa de campaña de 1989.
const menemFace=`<svg viewBox="0 0 120 130" role="img" aria-label="Caricatura de Carlos Menem">
<path d="M10 130Q14 92 60 92T110 130Z" fill="#1f2f45"/><path d="M46 92l14 26 14-26z" fill="#fff"/>
<path d="M24 130L82 98l9 4-42 28z" fill="#8cc7ea"/><path d="M35 130l52-28 4 2-38 26z" fill="#fff"/>
<circle cx="28" cy="57" r="7" fill="#d9a57c"/><circle cx="92" cy="57" r="7" fill="#d9a57c"/>
<ellipse cx="60" cy="56" rx="31" ry="36" fill="#d9a57c"/>
<path d="M28 52Q18 9 60 9t32 43q-6-13-7-20Q70 25 56 27T35 33q-4 7-7 19z" fill="#4a4644"/><path d="M40 18q16-8 34 2M36 25q20-10 46 1" stroke="#8a8583" stroke-width="2" fill="none"/>
<path d="M29 36l9-3q-1 17 2 28 2 9 8 13-10 4-17-8-5-10-2-30zM91 36l-9-3q1 17-2 28-2 9-8 13 10 4 17-8 5-10 2-30z" fill="#4a4644"/>
<path d="M33 46l5 5M32 57l8 5M36 68l8 2M87 46l-5 5M88 57l-8 5M84 68l-8 2" stroke="#8a8583" stroke-width="1.500"/>
<path d="M39 47q8-6 16-1M65 46q8-5 16 1" stroke="#2b2826" stroke-width="3.500" fill="none" stroke-linecap="round"/>
<circle cx="49" cy="54" r="3" fill="#112f48"/><circle cx="71" cy="54" r="3" fill="#112f48"/>
<path d="M60 55q-5 13 1 15t5-1" stroke="#a8714c" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M45 76q15 12 30 0-3 13-15 13t-15-13z" fill="#fff" stroke="#8d4a3c" stroke-width="2" stroke-linejoin="round"/>
</svg>`;
const termsBox=document.querySelector('#terms');
termsBox.innerHTML=`<div class="termsmeme"><p class="shout">¡Síganme!<br>No los voy a defraudar.</p>${menemFace}<small>Carlos Menem · caricatura</small></div>
<div class="termstext">
 <h3 id="termstitle" tabindex="-1" autofocus>Antes de asumir</h3>
 <p><b>Esto es un juego.</b> Respetamos al señor Axel Kicillof y al Presidente de la Nación Argentina, Javier Milei. Entendemos la responsabilidad que tienen ambos, sus ambiciones, sus carreras y las doctrinas que hay detrás de ellos y que los han guiado a través de los años. Respetamos ambas posiciones.</p>
 <p>Buscamos explicarle a la sociedad que muchas medidas son difíciles de tomar e impactan en cada persona y en el país, y que los candidatos muchas veces deben tomar medidas impopulares, pero las toman con la convicción de que hacen lo mejor para el país.</p>
 <h4>Cómo está hecho</h4>
 <p>Se diseñó con datos publicados por organismos (están en Evidencia) y con decisiones que se entiende que persiguen los partidos, las personas, los asesores y las doctrinas representadas. Gobernar es mucho más complejo: no se puede decir que ellos elegirían linealmente lo que muestra el juego. Solo tomamos como referencia lo que eligieron en contextos determinados. Los puntos que mueve cada medida son supuestos del juego, no una estimación estadística, y los consejos son inventados: no son declaraciones de las personas reales.</p>
 <p class="hope">Esperamos que te diviertas intentando ser presidente… ¡SIN DEFRAUDAR a los argentinos!</p>
 <button class="primary" id="accept">Acepto los términos</button>
</div>`;
function termsAccepted(){try{return !!localStorage.getItem(termsKey)}catch{return false}}
let accepted=termsAccepted();
document.querySelector('#accept').onclick=()=>{accepted=true;try{localStorage.setItem(termsKey,'1')}catch{}termsBox.close()};
termsBox.addEventListener('cancel',e=>e.preventDefault());
termsBox.addEventListener('close',()=>{if(!accepted)termsBox.showModal()});
if(!accepted)termsBox.showModal();
