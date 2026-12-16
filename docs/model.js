const labels=['Empleo','Poder de compra','Servicios','Margen fiscal','Productividad'];
const base=[55,50,52,48,50];
// Título, escena, opciones [política, impacto inmediato, impacto a dos años, consecuencia].
const chapters=[
['La última fábrica','En San Jacinto, 3.500 familias dependen de una fábrica de heladeras. La competencia importada vende un 40 % más barato. El viernes vence la nómina. ¿Qué medida firmás?',[
['Abrir las importaciones y financiar la búsqueda de empleo.',[-6,6,0,-2,0],[3,0,0,1,3],'Bajan los precios. El turno noche deja de funcionar.'],
['Proteger la producción nacional con un arancel por dos años.',[5,-4,0,2,0],[-3,0,0,0,-2],'La planta conserva los turnos. Las heladeras se encarecen.'],
['Ofrecer crédito público a cambio de modernizar la planta.',[1,0,0,-6,0],[-2,2,0,2,6],'La fábrica compra maquinaria. El Tesoro asume parte del riesgo.']]],
['Un invierno a oscuras','Una ola de frío duplicó la demanda de gas. Llegan las primeras facturas y la red necesita reparaciones. ¿Quién paga?',[
['Congelar todas las tarifas durante el invierno.',[1,6,0,-7,0],[0,0,-3,-1,0],'Los hogares mantienen la calefacción. Se posterga el mantenimiento.'],
['Cubrir un consumo básico y cobrar el excedente a costo real.',[0,2,0,-4,0],[0,0,2,0,1],'El bloque básico protege a los hogares de menor consumo.'],
['Liberar tarifas y exigir reinversión a las distribuidoras.',[-1,-6,0,6,0],[0,0,4,0,2],'Las facturas suben y las empresas encargan nuevos equipos.']]],
['El puente partido','La crecida se llevó el único puente de carga del valle. Cada camión recorre 180 kilómetros adicionales. ¿Cómo reconstruís el cruce?',[
['Reparar un carril y licitar el segundo por etapas.',[2,0,1,-4,0],[0,0,1,-1,3],'Regresan los camiones, de a uno por vez.'],
['Concesionar el puente a cambio de un peaje.',[1,-3,1,2,0],[0,-1,2,0,4],'Una empresa asume la obra. Los fletes incorporan el peaje.'],
['Construir un puente gratuito con fondos nacionales.',[4,0,0,-8,0],[0,2,3,-1,3],'Las cuadrillas locales empiezan a trabajar. La obra absorbe reservas.']]],
['La guardia','Hay una sola guardia pediátrica para cinco pueblos. El último colectivo sale a las seis. ¿Dónde ponés los recursos?',[
['Contratar consultas en clínicas por paciente atendido.',[0,0,3,-2,0],[0,-2,-1,0,0],'Abren turnos en clínicas. El traslado sigue a cargo de las familias.'],
['Enviar equipos itinerantes y abrir una línea de urgencias.',[1,1,3,-4,0],[0,0,1,-1,0],'Las rondas llegan a cada pueblo dos veces por semana.'],
['Crear un hospital regional con transporte gratuito.',[4,0,1,-8,0],[1,1,6,-3,0],'Comienza la obra y se contratan choferes.']]],
['La cosecha perdida','La sequía dejó a cientos de productores al borde del remate. Quedan seis semanas para la próxima siembra.',[
['Declarar la emergencia: aporte directo, alivio de impuestos y crédito blando.',[5,1,0,-7,0],[0,-2,0,-1,0],'Se conserva el empleo rural. El Estado acompaña con dinero y plazos.'],
['Suspender retenciones por una campaña.',[1,0,0,-4,2],[0,0,0,3,1],'Los exportadores retienen más capital para volver a sembrar.'],
['Cofinanciar riego con cooperativas de pequeños productores.',[-2,0,0,-5,0],[3,1,0,1,5],'Algunos campos quedan sin sembrar mientras se instala el riego.']]],
['Aulas sin docentes','Una de cada tres vacantes técnicas sigue abierta. En cuatro escuelas faltan profesores de taller. ¿Cómo acercás las aulas al trabajo?',[
['Combinar clases con prácticas pagas en fábricas.',[2,0,1,-3,0],[2,0,0,0,3],'Los primeros aprendices cobran un sueldo. Quedan pocos cupos rurales.'],
['Crear cargos docentes y equipar las escuelas públicas.',[2,0,3,-7,0],[1,0,2,-2,5],'Llegan tornos nuevos. Se comprometen salarios futuros.'],
['Descontar impuestos a empresas que formen técnicos.',[1,0,0,-4,1],[2,0,-1,1,4],'Las empresas abren cursos cerca de los parques industriales.']]],
['Alquiler en aumento','El alquiler de un dos ambientes se lleva la mitad de un sueldo. Hay terrenos vacíos junto a las estaciones.',[
['Derogar la ley de alquileres y dejar que dueño e inquilino acuerden.',[1,-2,0,1,0],[0,4,0,0,0],'Aparecen más avisos. Los contratos nuevos son cortos y suben rápido.'],
['Construir viviendas públicas y dar créditos hipotecarios subsidiados.',[4,3,0,-8,0],[0,2,2,-2,0,1],'Salen los primeros créditos y empiezan las obras.'],
['Ceder terrenos a cooperativas con aportes de los socios.',[2,-2,0,-3,0],[0,3,2,0,0],'Se arman cooperativas. La cuota inicial deja afuera a algunos vecinos.']]],
['Robots en el puerto','La terminal puede automatizar la descarga y duplicar su capacidad. Seiscientos puestos están en juego.',[
['Negociar retiros y capacitación antes de automatizar.',[-2,0,0,-4,2],[3,1,0,1,4],'La reconversión empieza con cursos de mantenimiento.'],
['Autorizar la inversión sin condiciones adicionales.',[-6,1,0,3,6],[2,1,0,2,1],'El puerto gana contratos. Se eliminan dos turnos.'],
['Mantener las dotaciones y reducir la jornada por ley.',[4,1,0,0,-3],[-2,0,0,-2,-1],'Se reparten las horas. La terminal revisa el plan de inversión.']]],
['Una deuda que vence','El lunes vence un bono nacional. El presupuesto permite pagar a costa de suspender obras. ¿Cómo cerrás las cuentas?',[
['Subir temporalmente el impuesto a las grandes rentas.',[0,-1,1,5,-2],null,'La recaudación sostiene las obras. Se aplazan inversiones privadas.'],
['Reprogramar la mitad y reducir partidas administrativas.',[0,0,-2,2,0],null,'El acuerdo da aire hoy y deja pagos al próximo gobierno.'],
['Pagar el bono y congelar nuevas obras.',[-4,0,-4,8,0],null,'Se cancela el vencimiento. Varias obras quedan detrás de las vallas.']]],
['El presupuesto del litio','Un hallazgo de litio deja un ingreso extraordinario. El dinero alcanza para una sola iniciativa.',[
['Reducir deuda y reservar fondos para futuras crisis.',[0,0,0,8,0],null,'La segunda década comienza con una reserva de emergencia.'],
['Financiar laboratorios y proveedores locales por concurso.',[2,0,1,1,5],null,'Los primeros contratos conectan universidades y talleres.'],
['Repartir el ingreso con las provincias para obras en hospitales y escuelas.',[4,2,4,-2,0],null,'Las provincias abren obras en hospitales y escuelas.']]]
];
const teams=[['Liberalismo libertario','Referencia política · Javier Milei. Favorece la iniciativa privada, la apertura comercial y el equilibrio fiscal.','0210120120'],['Peronismo kirchnerista','Referencia política · Axel Kicillof. Favorece la inversión pública, la protección industrial y la intervención estatal.','1022011202'],['Pragmatismo','Sin referente partidario. Elige lo que ya se probó, que la caja pueda pagar y que se pueda revertir.','2101202011']];
// Primera década. Últimas columnas de cada opción: educación y exportaciones, hoy y en dos años.
labels.push('Oferta educativa','Exportaciones');
base.push(50,50);
const extra=[
 [[1,0,1,1],[0,-1,0,-1],[1,0,1,3]],
 [[0,0,0,-1],[0,0,0,1],[0,0,0,2]],
 [[0,1,0,2],[0,1,0,3],[0,1,0,3]],
 [[0,0,0,0],[1,0,1,0],[1,0,2,0]],
 [[0,-3,0,2],[0,-2,0,3],[1,-4,1,5]],
 [[3,0,3,2],[5,0,4,1],[2,0,2,3]],
 [[0,0,0,0],[0,0,1,0],[0,0,1,0]],
 [[3,1,1,3],[0,3,0,4],[0,0,0,-1]],
 [[0,0,0,0],[0,0,0,0],[-1,-1,0,0]],
 [[0,0,0,0],[2,1,2,3],[1,0,1,0]]
];
chapters.forEach((c,i)=>c[2].forEach((o,j)=>{
 const [e,x,de,dx]=extra[i][j];
 o[1].push(e,x);o[2]=[...(o[2]||[0,0,0,0,0]),de,dx]
}));
chapters.push(
['Leer para avanzar','Uno de cada tres chicos llega al secundario con dificultades de lectura. ¿Dónde invertís?',[
['Financiar tutorías elegidas por las familias.',[1,0,0,-3,0,3,0],[0,0,0,0,1,2,0],'Abren tutorías. En los pueblos hay menos opciones.'],
['Sumar una hora diaria en todas las escuelas.',[3,0,1,-6,0,5,0],[0,0,0,-1,2,3,0],'La jornada se extiende y hacen falta más docentes.'],
['Concentrar el apoyo en escuelas con mayor rezago.',[1,0,0,-4,0,4,0],[0,0,0,0,1,3,0],'Llegan tutores a los barrios con más dificultades.']]],
['Un pedido de Brasil','Un cliente pide 20.000 heladeras. La fábrica necesita certificar su línea antes de exportar.',[
['Crear un laboratorio público de certificación.',[2,0,1,-5,0,2,1],[0,0,0,0,1,0,4],'El laboratorio recibe a las primeras pymes.'],
['Compartir el costo entre empresas y provincia.',[1,0,0,-3,1,1,3],[1,0,0,0,0,0,2],'Varios talleres comparten una auditoría.'],
['Eliminar tasas y reconocer certificados externos.',[0,0,0,-2,1,0,4],[1,0,0,0,1,0,1],'Se acelera el primer embarque.']]],
['El barrio tiene miedo','Los robos se duplicaron y los comercios de San Jacinto cierran antes de que oscurezca. ¿Cómo recuperás la calle?',[
 ['Sumar patrullaje coordinado con cámaras y un mapa del delito.',[1,0,1,-4,0,0,0,5],[0,0,0,0,0,0,0,3],'Los patrulleros recorren las cuadras con más robos.'],
 ['Acelerar los juicios con más fiscales y endurecer las penas.',[1,0,0,-4,0,0,0,6],[0,0,-1,-1,0,0,0,2],'Las causas avanzan más rápido y las cárceles se llenan.'],
 ['Invertir en clubes, escuelas abiertas y primer empleo para jóvenes.',[2,0,1,-5,0,1,0,2],[0,0,0,0,0,1,0,6],'Abren los clubes. Los resultados en la calle tardan.']]],
['El tren de cargas','El flete hasta el puerto cuesta más que el viaje en barco. ¿Quién moderniza la vía?',[
['Licitar el corredor con tarifas libres.',[1,-1,0,2,1,0,2],[0,0,0,0,2,0,4],'Entran capitales y las tarifas varían según la demanda.'],
['Renovar la red con trenes estatales.',[4,0,1,-7,0,0,1],[0,0,1,-1,2,0,5],'Hay empleo en las obras. La carga espera.'],
['Reparar los tramos críticos con los productores.',[2,0,0,-3,1,0,3],[0,0,0,0,1,0,2],'Los silos vuelven a conectarse con el puerto.']]],
['Talento que se va','Los técnicos recién recibidos emigran. El hospital y las empresas buscan personal.',[
['Ofrecer residencias pagas con empleo local.',[2,1,1,-4,0,2,0],[1,0,0,0,2,1,1],'Los egresados consiguen su primera experiencia.'],
['Reducir cargas para contratar profesionales.',[3,0,0,-3,1,0,1],[0,0,0,1,1,0,1],'Las empresas abren vacantes.'],
['Ampliar becas y carreras públicas de investigación.',[2,0,1,-6,0,4,0],[0,0,0,-1,3,2,1],'Se arman equipos de investigación.']]],
['Cae la demanda mundial','Los compradores cancelan contratos. Se acumula mercadería en el puerto.',[
['Sostener salarios y comprar excedentes.',[2,1,0,-6,-1,0,-6],[-1,0,0,0,0,0,1],'Se sostienen turnos y crecen los depósitos.'],
['Financiar la búsqueda de nuevos destinos.',[-1,-1,0,-3,0,1,-4],[1,0,0,1,1,0,4],'Los primeros pedidos llegan de otros mercados.'],
['Liberar precios y facilitar la reconversión.',[-4,-2,0,2,1,0,-5],[2,0,0,0,2,0,3],'Cierran líneas y otras cambian de producto.']]],
['La red eléctrica','Los cortes interrumpen clases y frenan envíos. ¿Qué inversión priorizás?',[
['Abrir la generación a inversores privados.',[1,-3,1,2,1,0,1],[0,0,2,0,2,0,2],'Suben las tarifas y se conectan generadores.'],
['Equipar escuelas y parques industriales con baterías.',[1,0,2,-4,1,2,1],[0,0,1,0,1,0,1],'Hay respaldo en los puntos críticos.'],
['Construir una central pública regional.',[3,0,0,-7,0,0,0],[0,1,4,-1,2,1,3],'La obra comienza. La mejora tarda dos años.']]],
['Vender conocimiento','Un grupo de jóvenes quiere exportar software desde San Jacinto.',[
['Ofrecer formación bilingüe y mentorías comerciales.',[1,0,0,-3,0,3,2],[1,0,0,0,1,1,3],'Los equipos presentan propuestas en otro idioma.'],
['Crear un polo tecnológico universitario.',[2,0,1,-6,0,4,1],[1,0,0,-1,2,2,3],'El campus comparte laboratorios con estudiantes.'],
['Simplificar el cobro de servicios al exterior.',[1,0,0,1,1,0,4],[0,0,0,0,1,0,1],'Llegan pagos de los primeros contratos.']]],
['El narcotráfico llega al puerto','Una banda usa la terminal para sacar droga y amenaza a los trabajadores. ¿Qué hacés?',[
 ['Reforzar la policía provincial y la presencia del Estado en los barrios.',[2,0,1,-5,0,0,0,6],null,'Hay más agentes y centros de atención cerca del puerto.'],
 ['Pedir fuerzas federales con más facultades de control.',[1,0,-1,-4,0,0,1,6],null,'Llegan efectivos y se allanan depósitos.'],
 ['Seguir el dinero con una unidad contra el lavado y escáneres.',[0,0,0,-3,0,0,-1,6],null,'Caen cuentas y contenedores. Los embarques tardan más.']]],
['Veinte años después','La primera generación de San Jacinto llega al trabajo. ¿Qué país le dejás?',[
['Reducir deuda con la recaudación extraordinaria.',[0,0,0,7,0,0,0],null,'El próximo gobierno hereda menos vencimientos.'],
['Crear un fondo de formación para pymes exportadoras.',[1,0,0,1,1,3,2],null,'Las empresas abren cupos de capacitación.'],
['Ampliar la educación gratuita y las becas.',[2,2,1,-2,0,5,0],null,'Más familias pueden sostener los estudios.']]])
;['0210120210','1021202102','2102011021'].forEach((s,j)=>teams[j][2]+=s);
// Octavo índice: seguridad. Las opciones sin cambio propio en seguridad suman cero.
labels.push('Seguridad');base.push(50);
chapters.forEach(c=>c[2].forEach(o=>{for(const v of [o[1],o[2]])if(v&&v.length<8)v.push(0)}));
// Agenda ampliada. BORRADOR EDITORIAL: veinte capítulos provisorios, para reescribir. Ocho columnas, en el orden de labels.
chapters.push(
['Trabajo en negro','Cuatro de cada diez trabajadores de San Jacinto cobran en mano, sin aportes ni obra social. ¿Cómo los sumás al sistema?',[
 ['Crear un régimen puente con aportes que suben de a poco.',[2,0,0,-2,0,0,0,0],[2,1,0,1,1,0,0,0],'Los comercios chicos se anotan. El efecto pleno tarda.'],
 ['Bajar las cargas patronales para los nuevos contratos.',[4,0,0,-3,1,0,0,0],[1,0,-1,-1,1,0,0,0],'Las pymes blanquean empleados. La caja jubilatoria recibe menos.'],
 ['Sumar inspectores y subsidiar el primer año de cada blanqueo.',[3,1,1,-6,0,0,0,0],[1,1,0,-1,0,0,0,0],'Aparecen recibos de sueldo. Algunos talleres cierran antes de la inspección.']]],
['Faltan manos','Con tanto empleo, las empresas ya no consiguen soldadores, enfermeras ni choferes. Los pedidos se demoran. ¿Cómo cubrís los puestos?',[
 ['Impulsar paritarias al alza y centros estatales de oficios.',[1,4,0,-5,0,2,0,0],[0,1,0,-1,2,1,0,0],'Suben los sueldos. Los primeros egresados llegan en dos años.'],
 ['Financiar cursos cortos diseñados con las empresas.',[1,1,0,-3,1,2,0,0],[1,1,0,0,3,1,1,0],'Los cursos se llenan. Algunas vacantes siguen abiertas.'],
 ['Flexibilizar la contratación y dejar que los sueldos se acomoden.',[2,-2,0,1,3,0,1,0],[1,1,0,1,1,0,1,0],'Se contrata más rápido. Algunos puestos quedan con menos protección.']]],
['La góndola','El kilo de pan y el litro de leche subieron más que los sueldos. En los almacenes del barrio se volvió a fiar. ¿Cómo bajás el precio de la comida?',[
 ['Abrir la importación de alimentos y quitar trabas a nuevos supermercados.',[-2,5,0,0,1,0,-1,0],[-1,1,0,0,1,0,0,0],'Llegan marcas más baratas. Los productores locales pierden ventas.'],
 ['Acordar precios máximos para una canasta y controlar las góndolas.',[0,5,0,-3,-1,0,0,0],[0,-3,0,-1,-1,0,0,0],'Los precios se frenan. Algunos productos empiezan a faltar.'],
 ['Devolver el IVA de la canasta básica a los hogares de menores ingresos.',[0,3,0,-5,0,0,0,0],[0,1,0,0,0,0,0,0],'El reintegro llega a la tarjeta. El Tesoro resigna recaudación.']]],
['La mínima no alcanza','La jubilación mínima cubre veinte días del mes. Frente al banco, la cola empieza a las cinco de la mañana. ¿Qué hacés con los haberes?',[
 ['Subir las mínimas y financiarlo con un tope a los regímenes especiales.',[0,4,0,-3,0,0,0,0],[0,1,0,0,0,0,0,0],'Mejora el piso. Los regímenes especiales van a la Justicia.'],
 ['Pagar un bono mensual y abrir una moratoria.',[0,6,0,-8,0,0,0,0],[0,1,0,-2,0,0,0,0],'Más personas cobran. El gasto previsional da un salto.'],
 ['Actualizar por inflación y permitir cuentas de ahorro individual.',[0,2,0,1,1,0,0,0],[0,0,0,-2,1,0,0,0],'Los haberes dejan de perder. Parte de los aportes sale del sistema.']]],
['Fiebre de consumo','Con el bolsillo más lleno, las familias compran en cuotas autos, celulares y viajes. Muchos de esos productos son importados. ¿Qué hacés con el boom?',[
 ['Dar cuotas subsidiadas solo para productos nacionales.',[4,2,0,-5,-1,0,0,0],[1,0,0,-1,-1,0,0,0],'Las fábricas locales suman turnos. Los precios acompañan la demanda.'],
 ['No intervenir: cada familia decide en qué gasta.',[1,2,0,2,0,0,-2,0],[0,0,0,0,0,0,-1,0],'Los comercios venden como nunca. Salen dólares por las importaciones.'],
 ['Premiar el ahorro en pesos y el crédito para la vivienda.',[1,-1,1,-2,1,0,0,0],[1,2,1,0,1,0,0,0],'Parte del consumo se convierte en ladrillos y plazos fijos.']]],
['Agua que no llega','En los barrios del sur el agua sale dos horas por día y no hay cloacas. En verano, el camión cisterna no da abasto. ¿Quién hace la obra?',[
 ['Concesionar el servicio a una empresa con metas de conexión.',[1,-3,4,1,0,0,0,0],[0,-1,3,1,1,0,0,0],'Empiezan las conexiones. La boleta llega con aumento.'],
 ['Financiar cooperativas vecinales con materiales y asistencia técnica.',[2,0,3,-4,0,0,0,0],[0,0,2,0,0,0,0,1],'Los vecinos tienden los caños. Las plantas de tratamiento quedan para después.'],
 ['Hacer la red con una empresa pública y tarifa social.',[4,1,3,-8,0,0,0,0],[0,1,4,-2,0,0,0,0],'Las cuadrillas abren zanjas. La obra depende del presupuesto de cada año.']]],
['El colectivo no pasa','Las líneas recortaron frecuencias y de noche no hay servicio. Llegar al trabajo lleva dos horas. ¿Cómo movés a la gente?',[
 ['Pasar el subsidio a la tarjeta de cada pasajero según sus ingresos.',[0,1,2,-2,0,0,0,0],[0,0,2,1,1,0,0,0],'La ayuda llega a quien viaja. Las empresas compiten por pasajeros.'],
 ['Quitar los subsidios a las empresas y liberar recorridos y tarifas.',[0,-4,2,5,1,0,0,0],[1,0,2,0,1,0,0,0],'Aparecen combis y líneas nuevas. El boleto se duplica.'],
 ['Crear una empresa estatal de transporte con boleto barato.',[3,3,3,-8,0,0,0,0],[0,0,1,-2,0,0,0,0],'Vuelven los servicios nocturnos. El déficit de la empresa crece.']]],
['Trámites sin fin','Abrir un taller en San Jacinto exige catorce trámites y cuatro meses. Muchos desisten o trabajan sin habilitación. ¿Cómo lo destrabás?',[
 ['Abrir oficinas públicas de apoyo con créditos del banco estatal.',[2,0,1,-6,2,0,0,0],[1,0,0,-1,2,0,1,0],'Los emprendedores reciben acompañamiento. Los trámites siguen siendo catorce.'],
 ['Unificar todo en una ventanilla digital con plazos máximos.',[1,0,1,-3,3,0,0,0],[1,0,1,0,3,0,1,0],'El trámite baja a tres semanas. El sistema tarda en estrenarse.'],
 ['Eliminar las habilitaciones previas y controlar después.',[2,0,-1,1,4,0,1,-1],[1,0,0,1,2,0,1,0],'Abren negocios en días. Algunos controles llegan tarde.']]],
['Máquinas viejas','Los tornos de las pymes tienen treinta años. Producen la mitad que los de la competencia. ¿Cómo se renuevan?',[
 ['Quitar los aranceles a la importación de maquinaria.',[-1,0,0,-1,5,0,1,0],[1,0,0,1,3,0,2,0],'Llegan equipos nuevos. Los fabricantes locales de máquinas pierden pedidos.'],
 ['Dar crédito subsidiado para comprar maquinaria nacional.',[3,0,0,-7,2,0,0,0],[1,0,0,-1,3,0,1,0],'Los talleres de bienes de capital toman gente. Las máquinas tardan en entregarse.'],
 ['Ofrecer leasing con garantía pública para cualquier proveedor.',[1,0,0,-3,3,0,0,0],[1,0,0,0,3,0,2,0],'Las pymes alquilan equipos con opción de compra.']]],
['La secundaria se vacía','La mitad de los chicos que empiezan la secundaria no la termina. Muchos dejan para trabajar. ¿Cómo los retenés?',[
 ['Sumar tutores y un título intermedio con oficio.',[1,0,0,-4,0,4,0,0],[1,0,0,0,2,3,0,1],'Los tutores siguen a cada alumno en riesgo.'],
 ['Pagar una beca a cada estudiante y construir escuelas.',[3,2,1,-8,0,5,0,0],[0,0,0,-2,1,3,0,1],'Sube la asistencia. Los edificios nuevos tardan.'],
 ['Dar a cada familia un vale para elegir la escuela.',[0,1,0,-3,0,3,0,0],[0,0,-1,0,1,2,0,0],'Algunas familias cambian de escuela. Las que pierden alumnos pierden fondos.']]],
['La universidad desborda','Hay tres inscriptos por cada banco en la universidad regional. Se dan clases en pasillos y galpones prestados. ¿Cómo acompañás la demanda?',[
 ['Crear dos universidades públicas nuevas.',[3,0,1,-8,0,4,0,0],[1,0,0,-2,2,4,1,0],'Empiezan las obras. Los cargos docentes se concursan.'],
 ['Cobrar arancel a quienes pueden pagarlo y becar al resto.',[0,-2,0,3,1,1,0,0],[0,0,0,1,2,2,1,0],'La universidad suma recursos. Hay protestas en el rectorado.'],
 ['Abrir sedes en edificios existentes y carreras a distancia.',[1,0,0,-3,0,3,0,0],[0,0,0,0,2,2,1,0],'Las aulas llegan a pueblos sin universidad.']]],
['La cosecha guardada','Los productores guardan el grano en silobolsas a la espera de un dólar mejor. El puerto trabaja a media máquina. ¿Cómo hacés que vendan?',[
 ['Eliminar las retenciones para siempre.',[1,-1,0,-5,1,0,6,0],[1,0,0,1,1,0,3,0],'Los camiones vuelven al puerto. El Tesoro pierde un ingreso importante.'],
 ['Bajar retenciones de a poco a quien venda más que el año anterior.',[1,0,0,-2,0,0,4,0],[0,0,0,1,1,0,2,0],'Sale parte de la cosecha. El incentivo se renueva cada campaña.'],
 ['Subir las retenciones y fijar plazos para vender.',[0,1,0,5,-1,0,-2,0],[-1,0,0,0,-1,0,-3,0],'Entra recaudación. El campo anuncia un paro.']]],
['El gas bajo la meseta','Las exportaciones crecen y aparece un yacimiento de gas. Los países vecinos quieren comprar, pero falta el gasoducto. ¿Quién lo construye?',[
 ['Asociar a la empresa estatal con privados y repartir la renta.',[2,0,0,-3,1,0,3,0],[1,1,0,2,1,0,4,0],'El riesgo se comparte. La negociación demora el primer tramo.'],
 ['Dejar la obra y la venta en manos privadas, sin condiciones.',[1,0,0,2,2,0,5,0],[1,-1,0,2,1,0,4,0],'Llegan las inversiones. El gas se vende al mejor postor.'],
 ['Construirlo con una empresa estatal y reservar gas barato para los hogares.',[4,2,1,-8,0,0,2,0],[1,2,1,-1,1,0,3,0],'La obra da empleo. El Tesoro paga cada tramo.']]],
['La comisaría','Un comisario fue detenido por cobrarle a una banda. Los vecinos ya no denuncian. ¿Cómo recuperás a la policía?',[
 ['Sumar agentes, móviles y formación, con control civil.',[1,0,1,-5,0,1,0,2],[0,0,1,0,0,0,0,5],'Llegan patrulleros y cursos. Los controles tardan en notarse.'],
 ['Subir los sueldos y crear una oficina de asuntos internos.',[1,0,0,-4,0,0,0,4],[0,0,0,0,0,0,0,3],'Mejoran los sueldos. Los primeros sumarios llegan a la Justicia.'],
 ['Dar más facultades y respaldo legal a los agentes en la calle.',[0,0,0,-2,0,0,0,5],[0,0,-1,0,0,0,0,-1],'Aumentan las detenciones. También las denuncias por abusos.']]],
['Cárceles llenas','El penal aloja al doble de su capacidad. Hubo un motín y desde adentro se ordenan extorsiones. ¿Qué hacés?',[
 ['Licitar cárceles nuevas con gestión privada.',[1,0,0,-3,0,0,0,4],[0,0,0,-1,0,0,0,2],'Se construyen pabellones. El Estado paga por preso alojado.'],
 ['Aplicar penas alternativas y programas de reinserción.',[1,0,1,-4,0,1,0,1],[1,0,0,0,0,1,0,5],'Baja el hacinamiento. Algunos vecinos protestan por las salidas.'],
 ['Ampliar plazas con trabajo y escuela dentro del penal.',[2,0,0,-6,0,1,0,3],[0,0,0,0,0,1,0,4],'Los talleres del penal empiezan a producir.']]],
['El desarmadero','Los celulares y las autopartes robadas se venden a diez cuadras de la plaza. Cada robo tiene un comprador. ¿Dónde cortás la cadena?',[
 ['Registrar celulares y autopartes para bloquear lo robado.',[0,0,0,-3,1,0,0,4],[0,0,0,0,0,0,0,3],'Un celular robado deja de servir. El registro tarda en completarse.'],
 ['Regular las ferias y ofrecer trabajo formal a los puesteros.',[2,0,0,-5,0,0,0,2],[1,0,0,0,0,0,0,4],'Las ferias se registran. El cambio en la calle lleva tiempo.'],
 ['Endurecer las penas para quien compra y vende lo robado.',[0,0,0,-2,0,0,0,5],[0,0,0,-1,0,0,0,1],'Hay operativos y detenidos. Los puestos se mudan de barrio.']]],
['El hospital que todos eligen','El hospital regional funciona tan bien que llegan pacientes de tres provincias. Las salas de espera vuelven a llenarse. ¿Cómo sostenés lo que anda?',[
 ['Ampliar el hospital y atender gratis a quien llegue.',[3,1,3,-7,0,0,0,0],[1,0,2,-2,0,0,0,0],'Se suman camas y turnos. El costo recae en el Tesoro.'],
 ['Cobrar la atención a obras sociales, prepagas y otras provincias.',[0,-1,1,3,1,0,0,0],[0,0,1,1,0,0,0,0],'El hospital factura lo que antes regalaba. Algunos pacientes sin cobertura dudan en ir.'],
 ['Firmar convenios para que cada provincia pague por sus pacientes.',[1,0,2,-1,0,0,0,0],[0,0,2,1,0,0,0,0],'Dos provincias firman. La tercera demora el pago.']]],
['La calle recuperada','Los robos bajaron y los comercios vuelven a abrir de noche. El refuerzo de seguridad cuesta caro y hay quien pide desarmarlo. ¿Qué hacés con lo conseguido?',[
 ['Reducir el operativo y devolver el ahorro con una baja de impuestos.',[1,2,0,2,1,0,0,-3],[1,0,0,0,1,0,0,-1],'Baja la presión impositiva. Hay menos patrulleros en la calle.'],
 ['Mantener una policía de cercanía y evaluar cada programa.',[0,0,0,-2,0,0,0,2],[0,0,0,0,0,0,0,1],'Se sostienen las rondas. Los programas sin resultados se cierran.'],
 ['Convertir parte del gasto en clubes, plazas y programas para jóvenes.',[2,0,2,-4,0,2,0,-1],[0,0,1,0,0,1,0,3],'Abren centros juveniles. La presencia policial disminuye de a poco.']]],
['Llega una multinacional','Una automotriz quiere instalar una planta en San Jacinto por la productividad de sus talleres. A cambio pide beneficios impositivos. ¿Qué le ofrecés?',[
 ['Dar beneficios que crecen con el empleo y las exportaciones.',[3,0,0,-2,2,0,1,0],[1,0,0,1,2,0,3,0],'La empresa acepta metas anuales.'],
 ['Garantizar treinta años de estabilidad fiscal a las grandes inversiones.',[4,0,0,-1,3,0,3,0],[1,0,0,-1,1,0,2,0],'La planta se anuncia con bombos. Sus insumos llegan del exterior.'],
 ['Exigir proveedores locales y una participación estatal.',[2,0,0,-4,1,0,0,0],[3,0,0,0,1,0,1,0],'La negociación se alarga. Los talleres locales esperan contratos.']]],
['Sobra recaudación','Por primera vez en años, el Tesoro recauda más de lo que gasta. Todos tienen una idea para ese dinero. ¿Cuál elegís?',[
 ['Lanzar un plan de obras y recomponer salarios públicos.',[4,3,2,-8,0,0,0,0],[0,0,1,-2,1,0,0,0],'Hay obras en cada barrio. El gasto nuevo queda fijo.'],
 ['Guardar la mitad en un fondo para años malos e invertir el resto.',[1,0,1,-3,0,0,0,0],[0,0,1,2,1,0,0,0],'El fondo anticíclico recibe su primer aporte.'],
 ['Bajar impuestos a la producción y al consumo.',[2,3,0,-5,2,0,1,0],[1,0,0,0,1,0,1,0],'Bajan los precios en el mostrador. El excedente desaparece.']]]);
['12021012021012021012', '20110220110220210220', '01202101202101102101'].forEach((s,j)=>teams[j][2]+=s);
// La agenda. El libro tiene más capítulos que años: cada año llega el que más pide el país.
// topics[capítulo] = [indicador, tipo]. Tipo 1 es un problema y llega cuando ese indicador está flojo. Tipo −1 es una oportunidad y llega cuando está alto.
const topics=[[0,1],[1,1],[2,1],[2,1],[0,1],[5,1],[1,1],[4,-1],[3,1],[3,-1],[5,1],[6,-1],[7,1],[4,1],[0,1],[6,1],[2,1],[5,-1],[7,1],[5,-1],[0,1],[0,-1],[1,1],[1,1],[1,-1],[2,1],[2,1],[4,1],[4,1],[5,1],[5,-1],[6,1],[6,-1],[7,1],[7,1],[7,1],[2,-1],[7,-1],[4,-1],[3,-1]];
// Tres hitos conservan su año: el capítulo inicial, el litio del año 10 y el cierre.
const fixed={0:0,9:9,19:19};
// Urgencia de un capítulo. Un problema pesa los puntos que le faltan a su indicador para llegar a 55; una oportunidad, los puntos de su indicador por encima de 58.
// Un problema con el indicador alto (60 o más) y una oportunidad con el indicador por debajo de 50 quedan al final de la fila: solo salen si no hay otra cosa.
const urgency=(c,state)=>{const [n,kind]=topics[c],v=state[n];return kind>0?(v>=60?-40-v:55-v):v<50?v-150:v-58};
// Capítulo del año i: el más urgente entre los que no salieron. Ningún capítulo se repite y el indicador del año anterior descansa un año,
// aunque siga sin resolverse; solo vuelve enseguida si no queda otro tema. Los empates se resuelven por orden del libro.
function upcoming(i,state,used,last){
 if(fixed[i]!==undefined)return fixed[i];
 const free=chapters.map((_,c)=>c).filter(c=>!used.has(c)&&!Object.values(fixed).includes(c));
 const rested=free.filter(c=>topics[c][0]!==last),list=rested.length?rested:free;
 return list.reduce((a,c)=>urgency(c,state)>urgency(a,state)?c:a)
}
// Por qué llegó un capítulo: indicador, tipo, valor, si es el extremo del tablero y, si no lo es, qué indicador más bajo descansa por haber sido el tema anterior.
function reason(i,c,state,last){
 if(fixed[i]!==undefined)return null;
 const [n,kind]=topics[c],v=state[n],top=v===(kind>0?Math.min(...state):Math.max(...state));
 return {n,kind,v,top,rest:kind>0&&!top&&last>=0&&state[last]<v?last:-1}
}
// Reservas que mueve cada opción de la calle, en miles de millones de USD, por capítulo.
const flows=[[-3,1,-2],[-3,-1,0],[0,0,0],[-1,0,-1],[-3,-2,-3],[-1,-1,0],[0,0,0],[2,3,0],[0,0,0],[5,4,4],[-1,-1,0],[2,3,3],[0,0,0],[-1,-2,-1],[0,0,-1],[-5,-4,-4],[-1,-2,-2],[1,1,2],[0,0,0],[1,1,1],[0,0,0],[-1,0,1],[-2,0,0],[0,0,0],[-1,-4,1],[1,0,-1],[0,0,-1],[0,0,0],[-3,0,-1],[0,0,0],[0,0,0],[5,3,-1],[2,3,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[2,3,0],[-1,1,0]];
// Precios: capítulos que traen un golpe de oferta propio (el invierno y la sequía).
const supply={1:2,4:3};
const initialBudget={cash:12,debt:300,fx:30,rate:10,price:100};
// Reglas comunes a cualquier recorrido. Son supuestos de diseño, sin calibración.
let debtLimit=360; // Tope de crédito: 20 % sobre la deuda heredada. Pasado el tope, el faltante se emite.
const lowReserves=15,highReserves=45; // Miles de millones de USD. Debajo del piso hay devaluación; sobre el techo, los precios se anclan.
const repressed={1:{0:2}}; // «Un invierno a oscuras», opción A: congelar tarifas posterga 2 pp de inflación, que vuelven dos años después.
// Precios no peores que los recibidos, crédito disponible y reservas fuera de la zona crítica.
// Tope de inflación tolerado: la recibida, con piso de 10 % y techo de 25 %, para que un arranque con inflación muy alta o muy baja siga siendo jugable.
const rateCap=()=>Math.max(10,Math.min(initialBudget.rate,25));
let startGap=0; // Faltante de recaudación de los tres primeros años, según el escenario.
const steady=m=>m.rate<=rateCap()&&m.debt<debtLimit&&m.fx>=lowReserves;
const round=n=>Math.round(n*100)/100+0;
// El crédito se encarece con la deuda: 4 % con la heredada, un punto más cada 30 billones por encima y uno menos por debajo, con piso de 3 %.
const creditRate=debt=>round(Math.max(3,4+(debt-initialBudget.debt)/30));
// Las cuentas. Un dilema macro por año: título, escena, evento que ocurre se firme lo que se firme, y tres posturas [texto, efectos, consecuencia].
// BORRADOR EDITORIAL: los textos y las magnitudes son provisorios y están para reescribirse.
// Efectos de cada postura (todos opcionales):
//  f     impacto fiscal del año en billones (+ ahorra, − cuesta). También mueve el índice de margen fiscal.
//  f2    impacto fiscal dentro de dos años.
//  i     puntos sobre los índices, por posición en labels. Ejemplo {0:-1,2:2} resta 1 a empleo y suma 2 a servicios.
//  r     reservas, en miles de millones de USD.
//  p     puntos de inflación del año.
//  hold  puntos de inflación que se evitan hoy y vuelven dentro de dos años.
//  d     deuda que se suma (+) o se quita (−) sin pasar por la caja, como un canje o una quita.
//  pay   capital de deuda que se cancela este año.
//  fin   cómo se cubre el faltante del año: 1 con emisión, 3 con impuestos. Sin indicación, con caja y después con deuda.
// El evento admite f, r y p con el mismo significado.
const macro=[
['El primer presupuesto','Recibís las cuentas justas: los intereses de la deuda se llevan todo lo que sobra. El Congreso espera tu primer presupuesto.',null,[
 ['Recorte gradual y un bono a tasa fija.',{f:2,i:{2:-1}},'El ajuste es chico y el resto se pide prestado.'],
 ['Déficit cero: recortar partidas hasta equilibrar.',{f:4,i:{2:-2,0:-1}},'Las cuentas cierran. Varias oficinas atienden medio día.'],
 ['Presupuesto expansivo financiado por el Banco Central.',{f:-3,fin:1,i:{0:2,2:2,1:1}},'Hay más obras y más sueldos. También más billetes en la calle.']]],
['Los precios se despiertan','La energía se encareció y los comercios remarcan cada semana. La inflación amenaza con pasar el 10 %.',null,[
 ['Acordar precios máximos con las empresas.',{hold:2,i:{6:-1}},'Las listas de precios se congelan. Los aumentos quedan esperando.'],
 ['Coordinar salarios y precios con metas anuales.',{p:-1,i:{1:-1}},'Gremios y empresas firman una pauta que nadie festeja.'],
 ['Dejar de emitir y secar los pesos de la plaza.',{p:-2,f:-1,i:{0:-1,4:-1}},'El crédito se encarece y los precios aflojan.']]],
['Paritarias estatales','Docentes, médicos y policías piden recuperar lo que perdieron contra los precios.',null,[
 ['Congelar los salarios públicos por un año.',{f:3,i:{1:-2,2:-1}},'El Tesoro ahorra. Hay paros en hospitales y escuelas.'],
 ['Otorgar un aumento por encima de la inflación.',{f:-4,i:{1:3,2:1,0:1}},'Los sueldos estatales vuelven a ganarle a los precios.'],
 ['Empatar la inflación con una suma fija.',{f:-1,i:{1:1}},'Nadie pierde contra los precios. Tampoco gana.']]],
['Corrida cambiaria','El dólar paralelo se dispara y los ahorristas hacen fila. El Banco Central pierde 6.000 millones de reservas.',{r:-6},[
 ['Vender reservas hasta calmar el mercado.',{r:-5},'El dólar se aquieta. El Banco Central queda más flaco.'],
 ['Restringir la compra de divisas.',{r:3,i:{6:-2,4:-1}},'Las reservas dejan de caer. Importar un repuesto lleva meses.'],
 ['Dejar flotar el dólar.',{p:3,i:{6:3,1:-1}},'El dólar encuentra su precio. Las góndolas también.']]],
['La sequía vacía la caja','Sin cosecha no hay retenciones: al Tesoro le faltan 3 billones.',{f:-3},[
 ['Recortar las transferencias a las provincias.',{f:3,i:{2:-2}},'La Nación cierra sus cuentas. Las provincias recortan guardias.'],
 ['Adelantar el cobro de impuestos a los grandes contribuyentes.',{f:3,f2:-2},'El bache se cubre hoy con plata de pasado mañana.'],
 ['Cobrar un aporte extraordinario a las grandes fortunas.',{f:3,i:{4:-1,6:-1}},'Entra el aporte. Algunas inversiones se mudan de país.']]],
['El Fondo golpea la puerta','Un organismo internacional ofrece dólares baratos a cambio de un programa económico.',null,[
 ['Rechazarlo y cubrir el año con emisión.',{fin:1},'No hay condiciones ni dólares nuevos. La imprenta trabaja.'],
 ['Aceptar el préstamo y su programa de ajuste.',{r:8,d:6,f:3,i:{2:-1}},'Llegan los dólares y los auditores.'],
 ['Negociar un monto menor, sin condiciones.',{r:4,d:3},'Entra la mitad de los dólares y ninguna misión.']]],
['Las jubilaciones','La fórmula de movilidad pierde contra los precios. Tres de cada diez jubilados cobran la mínima.',null,[
 ['Abrir una moratoria para quienes no completaron aportes.',{f:-4,i:{1:3,2:1}},'Miles de personas empiezan a cobrar una jubilación.'],
 ['Actualizar por inflación y subir de a poco la edad de retiro.',{f:1,i:{1:1,0:-1}},'Los haberes siguen a los precios. Se trabaja un año más.'],
 ['Crear cuentas de capitalización para los nuevos aportantes.',{f:-2,f2:4,i:{4:1}},'El Estado deja de recibir aportes hoy y paga menos jubilaciones mañana.']]],
['Suben las tasas del mundo','Los bancos centrales del mundo suben sus tasas. Refinanciar la deuda cuesta 2 billones más este año.',{f:-2},[
 ['Canjear vencimientos por bonos más largos.',{d:2,f:2},'Este año se paga menos. El total debido crece un poco.'],
 ['Achicar el gasto y cancelar capital.',{f:4,pay:4,i:{2:-2,0:-1}},'La deuda baja. Se frenan obras y contratos.'],
 ['Obligar a bancos y aseguradoras a comprar bonos en pesos.',{f:2,i:{4:-2}},'El Tesoro se financia barato. Las empresas consiguen menos crédito.']]],
['El dólar atrasado','Los precios subieron más que el dólar oficial. Los exportadores guardan la cosecha en silobolsas.',null,[
 ['Unificar el tipo de cambio.',{p:3,r:3,i:{6:3,1:-1}},'Hay un solo dólar, más caro. Los silobolsas se abren.'],
 ['Ofrecer un dólar diferencial a quien liquide exportaciones.',{r:3,f:-2,i:{6:1}},'Entran divisas. El Tesoro paga la diferencia.'],
 ['Anunciar minidevaluaciones mensuales.',{p:1,r:1,i:{6:1}},'El dólar sube de a poco y con aviso.']]],
['La regla fiscal','Con la renta del litio, el Congreso discute cómo se gastan los años buenos.',null,[
 ['Dejar que el gasto acompañe a la recaudación.',{f:-3,i:{0:1,2:2,1:1}},'Los años buenos se notan en la calle.'],
 ['Aprobar una ley de déficit cero con sanciones.',{f:3,i:{2:-1}},'El gasto queda atado por ley.'],
 ['Crear un fondo anticíclico en dólares.',{f:-2,r:3},'Parte de la renta se guarda fuera del presupuesto.']]],
['Provincias en rojo','Tres provincias no pueden pagar los sueldos y empiezan a emitir bonos propios.',null,[
 ['Rescatarlas a cambio de metas de equilibrio.',{f:-1,i:{2:1}},'Llega la ayuda, atada a un plan.'],
 ['Asumir sus deudas desde la Nación.',{d:6,i:{2:2,0:1}},'Los sueldos se pagan. La deuda nacional engorda.'],
 ['Exigir que cada provincia ajuste sus cuentas.',{f:2,i:{2:-2}},'Las provincias recortan. La Nación no pone un peso.']]],
['Un banco tambalea','Corren rumores sobre un banco grande. Las colas llegan hasta la esquina.',null,[
 ['Garantizar solo los depósitos chicos y dejarlo caer.',{f:-1,i:{0:-2,4:1}},'Los ahorristas chicos cobran. El banco cierra sus sucursales.'],
 ['Darle un préstamo de emergencia con garantías.',{f:-1,r:-1},'El banco sobrevive. Sus acciones quedan en prenda.'],
 ['Estatizar el banco.',{f:-4,i:{0:2,1:1}},'El banco abre el lunes con otro dueño: el Estado.']]],
['La reforma tributaria','Pocos pagan muchos impuestos. La mitad de la economía trabaja en negro.',null,[
 ['Simplificar tributos y perseguir la evasión.',{f:2,i:{0:-1}},'Más contribuyentes pagan. Algunos negocios chicos cierran.'],
 ['Bajar los impuestos al trabajo y a las ganancias.',{f:-3,i:{0:2,4:2}},'Contratar es más barato. El Tesoro recauda menos.'],
 ['Subir las retenciones a las exportaciones.',{f:4,i:{6:-3}},'Entra plata rápido. El campo siembra menos.']]],
['Los subsidios','Los subsidios a la luz y al gas ya se llevan una décima parte del presupuesto.',null,[
 ['Eliminar los subsidios en un año.',{f:5,p:2,i:{1:-3}},'Las facturas reflejan el costo real.'],
 ['Mantenerlos para todos los hogares.',{f:-2,i:{1:2}},'Las facturas siguen bajas y el Tesoro paga la diferencia.'],
 ['Segmentarlos según los ingresos.',{f:2,i:{1:-1}},'Paga más quien más tiene. El padrón tiene errores.']]],
['Capitales golondrina','Entran dólares financieros atraídos por la tasa. Pueden irse tan rápido como llegaron.',null,[
 ['Exigir un año de permanencia mínima.',{r:1},'Entran pocos dólares, y se quedan.'],
 ['Comprar los dólares y absorber los pesos con letras.',{r:4,f:-1},'Suben las reservas. Las letras pagan interés.'],
 ['Abrir la cuenta de capital sin restricciones.',{r:6,d:3,i:{4:1}},'Llegan dólares y crédito. Nadie sabe cuánto se quedan.']]],
['La recesión','La caída del comercio mundial deja 3 billones menos de recaudación.',{f:-3},[
 ['Lanzar un plan de obras financiado con emisión.',{f:-3,fin:1,i:{0:3,2:1}},'Hay grúas en todas las provincias, pagadas con billetes nuevos.'],
 ['Sostener el equilibrio con austeridad.',{f:3,i:{0:-2,2:-1}},'Las cuentas resisten. Las persianas, no todas.'],
 ['Aplicar un estímulo acotado con deuda.',{f:-1,i:{0:1}},'Un plan chico sostiene parte del empleo.']]],
['La empresa pública','La empresa estatal de energía pierde plata todos los años y sus usinas tienen cuarenta años.',null,[
 ['Privatizarla.',{f:6,i:{0:-1,2:-1}},'El Tesoro cobra la venta. El nuevo dueño revisa la plantilla.'],
 ['Sumar un socio privado minoritario con metas.',{f:2},'Entra capital privado. El Estado conserva el control.'],
 ['Capitalizarla con fondos del Tesoro.',{f:-4,i:{2:3,0:1}},'Se renuevan usinas con plata pública.']]],
['El muro de vencimientos','En tres años vence un tercio de la deuda. El mercado pregunta cómo vas a pagar.',null,[
 ['Ofrecer un canje voluntario a más plazo.',{d:3,f:2},'Los pagos se corren. El total debido sube un poco.'],
 ['Reestructurar con una quita.',{d:-15,r:-3,i:{6:-2,4:-2}},'La deuda baja de un golpe. El crédito externo se cierra.'],
 ['Pagar en término con superávit.',{f:3,pay:5,i:{2:-1,0:-1}},'Cada vencimiento se paga. El gasto queda corto.']]],
['La moneda','Los precios no ceden y la gente ahorra en dólares. Se discute qué hacer con el peso.',null,[
 ['Dolarizar la economía.',{p:-4,r:-8,i:{6:-1}},'El peso desaparece. Las reservas se usan para el canje.'],
 ['Imponer control de precios y de cambios.',{p:-2,r:1,i:{6:-2,4:-1}},'Los precios se frenan por decreto. Faltan algunos productos.'],
 ['Dar independencia al Banco Central con metas de inflación.',{p:-2,i:{0:-1}},'La tasa manda. El crédito se encarece.']]],
['El traspaso','En diciembre entregás el mando. ¿Qué cuentas hereda quien viene?',null,[
 ['Pagar un bono de fin de mandato a jubilados y estatales.',{f:-4,i:{1:3}},'Las fiestas llegan con plata en el bolsillo.'],
 ['Dejar un fondo de estabilización en dólares.',{f:-1,r:4},'Queda un colchón para la próxima crisis.'],
 ['Cancelar deuda con el excedente.',{f:2,pay:5,i:{2:-1}},'El próximo gobierno recibe menos vencimientos.']]]
];
["12020121012010210202", "20112002101221002110", "01201210220102121021"].forEach((s,j)=>teams[j][3]=s);
const stance=(i,k)=>macro[i][3][k]?.[1]||{}; // Sin postura firmada (k = −1) solo corre el evento del año.
const chosen=(plan,i)=>plan[i]===undefined?-1:+plan[i];
// i: año, que fija el dilema de las cuentas. c: capítulo de la calle que tocó ese año. j: opción firmada en la calle.
function budget(prev,i,c,j,old,delay,k=-1,scenario,back=0,late=0){
 const s=stance(i,k),ev=macro[i][2]||{};
 const street=chapters[c][2][j][1][3]+delay[3]; // La calle: la medida del año y la de hace dos años.
 const desk=(s.f||0)+(ev.f||0)+late; // Las cuentas: postura, evento y efecto diferido.
 const fiscal=street+desk;
 // La calle entra a las cuentas también por la recaudación: un billón más por cada 5 puntos de empleo sobre el inicial, uno menos por cada 5 debajo.
 const growth=Math.trunc((old[0]-base[0])/5);
 const revenue=100+growth-(i<3?(scenario?.gap??startGap):0);
 const cost=creditRate(prev.debt),interest=round(prev.debt*cost/100);
 const balance=round(revenue-88+fiscal-interest);
 const pay=(c===8?[6,3,6][j]:(c===9||c===19)&&j===0?3:0)+(s.pay||0);
 const need=Math.max(0,round(pay-balance)),save=Math.max(0,round(balance-pay));
 const mode=s.fin||2;
 const draw=mode===2?Math.min(prev.cash,need):0;
 const tax=mode===3?need:0,wanted=round(need-draw-tax-(mode===1?need:0));
 // La deuda directa (canjes, préstamos atados, rescates) también respeta el tope de crédito.
 const swap=s.d>0?Math.min(s.d,Math.max(0,round(debtLimit-(prev.debt-pay)))):s.d||0;
 const room=Math.max(0,round(debtLimit-(prev.debt-pay+swap)));
 const forced=round(Math.max(0,wanted-room)),loan=round(wanted-forced);
 const print=round((mode===1?need:0)+forced);
 const cash=round(prev.cash+save-draw),debt=round(prev.debt-pay+loan+swap);
 // Con inflación alta el ahorro se va al dólar: las reservas pierden mil millones por cada 5 puntos de inflación sobre 10 %.
 const flight=Math.max(0,Math.floor((prev.rate-10)/5));
 const fxFlow=Math.max(-prev.fx, (i>=10?Math.trunc((old[6]-50)/10):0)+flows[c][j]+(s.r||0)+(ev.r||0)-flight);
 const fx=prev.fx+fxFlow;
 const slack=old[0]<55?2:0;
 const pressure=round(.8*Math.max(0,print-slack));
 const held=(repressed[c]?.[j]||0)+(s.hold||0);
 // Las cuentas condicionan la calle: con reservas críticas al empezar el año hay devaluación; con reservas holgadas, ancla.
 const deval=prev.fx<lowReserves?3:0,anchor=prev.fx>=highReserves?1:0;
 const shock=(supply[c]||0)+(s.p||0)+(ev.p||0)-held+back+deval-anchor;
 const rate=round(Math.max(0,2+.6*prev.rate+shock+pressure));
 const price=round(prev.price*(1+rate/100));
 const hit=Math.round(Math.max(0,rate-8)/3+tax*.55);
 return {cash,debt,fx,rate,price,fxFlow,interest,cost,need,save,draw,tax,print,loan,pay,revenue,growth,flight,fiscal,street,desk,balance,shock,pressure,hit,mode,forced,held,back,swap,deval,anchor,k,c}
}
// Humor social, de 0 a 100. Empieza en 50 y cada año suma los puntos que subieron los indicadores y resta el doble de los que bajaron:
// los medios amplifican lo malo. Una devaluación resta 3 más, una emisión forzada 2 y una inflación sobre 15 %, 1.
// Cada año el humor recupera una parte (moodDrift) de la distancia que lo separa de 50.
// Con el humor por debajo de sourMood, una firma impopular (que le quite empleo o poder de compra a la gente ese año) termina en paro:
// productividad y seguridad pierden 1. Por debajo de angryMood hay protestas en la calle se firme lo que se firme: seguridad pierde 1.
const startMood=50,sourMood=32,angryMood=18,moodGood=1,moodBad=2,moodDrift=.25;
function nextMood(mood,delta,money){
 const good=delta.reduce((a,d)=>a+Math.max(0,d),0),bad=delta.reduce((a,d)=>a+Math.min(0,d),0);
 const turn=Math.round(good*moodGood+bad*moodBad+(startMood-mood)*moodDrift)-(money.deval?3:0)-(money.forced>0?2:0)-(money.rate>15?1:0);
 return Math.max(0,Math.min(100,mood+turn))
}
const unpopular=(choice,s)=>choice[1][0]<0||choice[1][1]<0||(s.i?.[0]||0)<0||(s.i?.[1]||0)<0;
// path: las firmas de la calle año por año, o un gabinete (una entrada de teams), que firma cada capítulo según su guion.
// Devuelve además agenda (capítulo de cada año, incluido el próximo), why (por qué llegó cada uno) y path (lo firmado).
function simulate(path,plan="",scenario=null){
 const script=typeof path==='string'?null:path[2],years=script?20:path.length,none=base.map(()=>0);
 let money=initialBudget,state=base.slice(),log=[],agenda=[],why=[],signed='',last=-1,mood=startMood;
 const used=new Set(),draw=i=>{const c=upcoming(i,state,used,last);agenda.push(c);why.push(reason(i,c,state,last));used.add(c);return c};
 for(let i=0;i<years;i++){
 const c=draw(i),j=+(script?script[c]:path[i]),choice=chapters[c][2][j],old=state,ago=log[i-2];
 const k=chosen(plan,i),s=stance(i,k),then=i>=2?stance(i-2,chosen(plan,i-2)):{};
 const delay=ago&&chapters[ago.c][2][ago.j][2]||none;
 const feedback=[old[4]>=60?1:0,old[0]<50?-1:0,old[3]<30?-2:0,old[0]>=60?1:0,old[2]<40?-1:0,0,0,(old[0]<50?-1:0)+(old[2]<40?-1:0)+(old[5]>=60?1:0)];
 if(i>=10)feedback[6]+=old[4]>=65?1:old[4]<40?-1:0;
 // Oferta educativa: la capacidad adicional requiere sostenimiento. No se infiere aprendizaje.
 feedback[5]=-(old[5]>55?1:0)-(old[3]<25?1:0)-(old[2]<40?1:0);
 const back=(ago&&repressed[ago.c]?.[ago.j]||0)+(then.hold||0);
 money=budget(money,i,c,j,old,delay,k,scenario,back,then.f2||0);
 feedback[1]-=money.hit;
 // La calle de mal humor no perdona: paro ante una firma impopular.
 const strike=mood<sourMood&&unpopular(choice,s),unrest=mood<angryMood;
 if(strike){feedback[4]-=1;feedback[7]-=1}
 if(unrest)feedback[7]-=1;
 // Las cuentas entran al barrio: los puntos de la postura y, en margen fiscal, el impacto fiscal de postura, evento y diferido.
 const desk=old.map((v,n)=>(s.i?.[n]||0)+(n===3?money.desk:0));
 // Rendimientos decrecientes en todos los índices: sobre 50, cada mejora rinde en proporción al margen que queda hasta 100.
 const direct=old.map((v,n)=>{
 const m=choice[1][n]+delay[n]+desk[n];
 return scenario?.weights&&n!==3?Math.round(m*scenario.weights[i][m>0?"up":"down"][n]):m});
 direct.forEach((n,k)=>{if(n>0)feedback[k]+=Math.round(n*Math.min(1,(100-old[k])/50))-n});
 state=old.map((v,k)=>Math.max(0,Math.min(100,v+direct[k]+feedback[k])));
 const delta=state.map((v,k)=>v-old[k]),before=mood;
 mood=nextMood(mood,delta,money);
 log.push({money,state,delay,desk,feedback,delta,c,j,mood,strike,unrest,turn:mood-before});
 signed+=j;last=topics[c][0];
 }
 if(years<20)draw(years);
 return {state,log,money,agenda,why,path:signed,mood}
}
// Coincidencias con un gabinete: en la calle, en las cuentas y en total.
// En la calle la coincidencia se mide capítulo por capítulo: sim es una partida simulada y t[2], el guion del gabinete por capítulo.
function matches(sim,t){return [...sim.path].filter((x,i)=>t[2][sim.agenda[i]]===x).length}
function deskMatches(plan,t){return [...plan].filter((x,i)=>t[3][i]===x).length}
// Seguridad pesa doble en la satisfacción, para cualquier recorrido.
function happiness(s){return Math.round((s.reduce((a,b)=>a+b,0)+s[7])/(s.length+1))}
// Cada gabinete sigue su propio guion, en la calle y en las cuentas, frente a la agenda que le arman sus propios resultados.
function automatic(){return teams.map(t=>simulate(t,t[3]))}
