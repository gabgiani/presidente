// node share.cjs — genera docs/r/: una página por resultado posible (puntaje de 0 a 100, mejora sostenible o en riesgo).
// Las redes leen el título y la imagen de esas páginas sin ejecutar código, por eso son archivos estáticos.
// La dirección del sitio sale de og:url en docs/index.html. Si el sitio se muda, cambiá esa etiqueta, volvé a generar
// las páginas y regenerá las diez imágenes r/t*.png (ver README).
const fs=require('node:fs');
const base=fs.readFileSync('docs/index.html','utf8').match(/property="og:url" content="([^"]+)"/)[1].replace(/\/?$/,'/');
eval(fs.readFileSync('docs/share.js','utf8')+`
fs.mkdirSync('docs/r',{recursive:true});
for(const f of fs.readdirSync('docs/r'))if(f.endsWith('.html'))fs.unlinkSync('docs/r/'+f);
let n=0;
for(let score=0;score<=100;score++)for(const ok of [true,false]){
 const tier=tiers[tierOf(score)][1],title='Goberné 20 años y dejé el país con '+score+'/100',image=base+tierImage(score,ok),url=base+sharePage(score,ok);
 const about='«'+tier+'», '+verdict(ok)+'. ¿Qué país dejarías vos? Presidente es un libro interactivo: veinte años de gobierno, dos firmas por año y tres asesores que tiran cada uno para su lado.';
 fs.writeFileSync('docs/'+sharePage(score,ok),\`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>\${title} · Presidente</title>
<meta name="robots" content="noindex"><meta name="description" content="\${about}">
<meta property="og:type" content="website"><meta property="og:locale" content="es_AR"><meta property="og:site_name" content="Presidente · Elegí tu propia Argentina"><meta property="og:title" content="\${title}"><meta property="og:description" content="\${about}"><meta property="og:url" content="\${url}"><meta property="og:image" content="\${image}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="Tarjeta de resultado de Presidente: \${tier}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="\${title}"><meta name="twitter:description" content="\${about}"><meta name="twitter:image" content="\${image}">
<style>body{margin:0;background:#f7f3e8;color:#112f48;font:17px/1.5 Arial,sans-serif}main{width:min(680px,91%);margin:auto;padding:28px 0 40px}img{display:block;width:100%;height:auto;border:1px solid #c2c8c4;border-radius:12px}small{font:bold 12px Arial;letter-spacing:.18em;text-transform:uppercase;color:#1d5f7f}h1{font:bold clamp(28px,6vw,40px)/1.15 Georgia,serif;margin:18px 0 10px}a{display:inline-block;background:#143a55;color:#fff;font-weight:bold;text-decoration:none;padding:15px 26px;border-radius:6px;margin:8px 0 18px}p.note{font-size:13px;color:#4c5f6b}</style>
<main><small>Presidente · Elegí tu propia Argentina</small><h1>Alguien gobernó 20 años y dejó el país con \${score}/100.</h1><img src="\${tierImage(score,ok).slice(2)}" width="1200" height="630" alt="Tarjeta de resultado: \${tier}"><p>«\${tier}», \${verdict(ok)}.</p><p>Presidente es un libro interactivo. Tenés veinte años de gobierno y dos firmas por año: una para el problema de la calle y otra para las cuentas. Tres asesores te dicen qué haría su escuela. ¿Qué país dejarías vos?</p><a href="../">Jugar a Presidente →</a><p class="note">Juego ficticio, sin valor predictivo. El resultado compartido solo muestra el puntaje final.</p></main></html>
\`);n++
}
console.log(n,'páginas en docs/r ·',base)`)
