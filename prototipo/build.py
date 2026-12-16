# Arma docs/mandato/index.html con los estilos del juego (docs/index.html) y sus piezas.
# Correr después de cambiar la portada del juego o la versión de sus archivos.
import re,pathlib
here=pathlib.Path(__file__).parent
page=(here/'../docs/index.html').read_text()
style=re.search(r'<style>.*?</style>',page,re.S).group(0)
v=re.search(r'model\.js\?v=([\d.]+)',page).group(1)+'-m1'
css=''.join(f'<link rel="stylesheet" href="../{f}?v={v}">' for f in ['town.css','compact.css','shell.css'])
own='''<style>
#drawer{position:fixed;top:0;right:0;height:100%;width:min(330px,88vw);background:#fffdf6;border-left:3px solid #102f49;box-shadow:-10px 0 30px #0e273c40;transform:translateX(100%);transition:transform .35s;z-index:5;display:flex;flex-direction:column}
#drawer.open{transform:none}#drawerbody{overflow:auto;padding:10px 14px;flex:1}#drawerbody h4{margin:12px 0 4px;font-size:12px;letter-spacing:1px;text-transform:uppercase;color:#135778}
#handle{position:absolute;right:100%;top:50%;transform:translateY(-50%);writing-mode:vertical-rl;background:#1f5b47;color:#fff;border-radius:12px 0 0 12px;padding:14px 6px;font:bold 13px Arial;white-space:nowrap}
.quotes{display:grid;grid-template-columns:1fr 1fr;gap:8px}.quotes div{background:#1f5b47;color:#fff;border-radius:12px;padding:8px;text-align:center}.quotes b{display:block;font:24px Georgia,serif;color:#ffefc2}.quotes small,.quotes em{display:block;font:11px Arial;color:#d6eade;margin:0}
.stat{display:grid;grid-template-columns:1fr auto;gap:0 8px;padding:4px 0;border-bottom:1px solid #e1e4da;font-size:14px}.stat>i{grid-column:1/3;height:5px;background:#e1e8e5;border-radius:4px;overflow:hidden}.stat>i>i{display:block;height:100%;background:#2f7d6b}.stat.alert b{color:#8c3520}.stat.alert>i>i{background:#c4553a}
.closedrawer{float:right;padding:4px 10px;border-radius:14px;background:#e8eeec;font-weight:bold}#decide #confirm .primary:disabled{opacity:.4}#decide:not(.seeing){padding-bottom:20px}#decide .columns.n2{grid-template-columns:repeat(2,minmax(0,1fr))}
#decide .column .option .what{font:14px/1.4 Arial;color:#435968}#decide .column .option .try{margin-top:auto}
.signedmark{font:bold 12px Arial;color:#17603f;background:#dff1e6;border-radius:99px;padding:3px 12px}
.optletter{display:flex;flex-direction:column;align-items:center;gap:4px}.optletter i{display:grid;place-items:center;width:46px;height:46px;border-radius:50%;background:var(--tint,#135778);color:#fff;font:bold 20px Arial;font-style:normal}.optletter b{font:bold 11px Arial;text-transform:uppercase;letter-spacing:.06em;color:var(--tint,#135778)}
#decide .tabs .optletter{flex-direction:row}#decide .tabs .optletter i{width:30px;height:30px;font-size:15px}
@media(min-width:881px){#decide:not(.seeing) .columns{grid-template-rows:auto auto;row-gap:0}#decide:not(.seeing) .column.based{display:grid;grid-row:span 2;grid-template-rows:subgrid}}
.measure{display:block;width:100%;text-align:left;margin:4px 0;padding:8px;border-radius:8px;background:#f6e0da;font-weight:bold}
.shell header,.shell footer,.shell main{padding-right:0}body.shell header,body.shell footer,body.shell main{width:calc(100% - 90px);max-width:1380px}
.monthstrip{display:grid;grid-template-columns:repeat(12,1fr);gap:2px;flex:none;margin-bottom:4px}.monthstrip span{font-size:10px;text-align:center;border-radius:4px;background:#e0e8e5;padding:2px 0}.monthstrip .done{background:#9fbdb4}.monthstrip .now{background:#102f49;color:#fff}
.shell .game .card .who{display:flex;flex-direction:column;align-items:center;font:bold 11px Arial;color:#135778;text-align:center}.shell .game .card .who .icon{width:34px;height:34px}.shell .game .card .deal strong{display:block}.shell .game .card .deal em{display:block;font:13px Arial;color:#17603f}.shell .game .card.done{background:#eaf5ee}
#decide .column .who .icon{width:56px;height:56px}
.price{display:inline-block;font:bold 11px Arial;font-style:normal;background:#f6e7c8;color:#6b4a0a;border-radius:9px;padding:1px 8px;margin-left:4px;white-space:nowrap}#decide .column .price{margin:4px 0 0;align-self:center}.price.short{background:#f5d9cf;color:#7c2a12}.cashnote{background:#fbe9e2;border-left:4px solid #a04021;border-radius:4px;padding:8px 12px;margin:8px 0;font-size:14px}#decide .tabs .price{margin-left:auto}.dots{font-style:normal;letter-spacing:2px;color:#135778}
.capital{display:flex;align-items:center;justify-content:space-between;gap:10px}.capital small{display:block;font:12px Arial;letter-spacing:0;text-transform:none;margin:0}.capital .primary{width:auto;white-space:nowrap}#decide #confirm .primary{white-space:nowrap}
.chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.chips span{background:#e7efee;border-radius:99px;padding:3px 10px;font:bold 12px Arial}.chips.big span{font-size:14px;padding:8px 14px}
.moodmonths .barrow{display:grid;grid-template-columns:62px 1fr 28px;gap:8px;align-items:center;margin:3px 0}.moodmonths .track{height:9px;background:#e1e8e5;border-radius:6px;overflow:hidden}.moodmonths .track i{display:block;height:100%;background:#2f7d6b}
.yearlog{padding-left:20px;font-size:13px}.yearlog li{margin-bottom:5px}
@media(max-width:880px){body.shell header,body.shell footer,body.shell main{width:96%}#handle{display:none}.shell .game .comicbox{display:block}}
</style>'''
scripts=''.join(f'<script src="../{f}.js?v={v}"></script>' for f in ['model','escenarios','town','finance','compare','olivia','asesores','fuentes','diarios','shell','decision'])
html=f'''<!doctype html><html lang="es-AR"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Presidente · Mes a mes</title>
{style}{css}{own}
<header><b class="brand"><i class="flag">•</i> República Argentina · Mes a mes · <span id="scn"></span></b><nav><button class="run" id="quotebtn" onclick="toggleDrawer()">Dólar y país</button><button onclick="reset()">Empezar de nuevo</button></nav></header><main id="app"></main>
<footer><span>Dificultad difícil · un año, mes a mes · en prueba</span><a href="../">Cambiar dificultad o país</a><span>Cotizaciones del dólar de hoy en todos los escenarios · efectos ficticios</span></footer>
<aside id="drawer"><button id="handle" onclick="toggleDrawer()"></button><div id="drawerbody"></div></aside>
<dialog id="decide" aria-labelledby="decidetitle"></dialog><dialog id="terms" aria-labelledby="termstitle"></dialog><dialog id="country" aria-label="Cómo está el país"><div id="countrybody"></div><br><button class="primary" onclick="country.close()">Cerrar</button></dialog><dialog id="press"><h3>Los diarios del mes</h3><div id="presspages"></div><br><button class="primary" onclick="press.close()">Cerrar los diarios</button></dialog>
{scripts}<script src="mandato.js?v={v}"></script><script src="ui.js?v={v}"></script><script src="../terms.js?v={v}"></script></html>'''
(here/'../docs/mandato/index.html').write_text(html)
