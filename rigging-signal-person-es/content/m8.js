/* ==========================================================================
   Module 8 — Capstone: one lift day as the competent person (20 min · Storyline)
   One scored branching day, 10 decisions from the daily rigging inspection to
   the last pick. Every call is the competent person's: inspect and tag out,
   approve the rigging plan, confirm signal person documentation and the radio
   test, walk the zone, stop the pick, hold the line, back the crew's stop.
   A weak call opens a harder consequence node. Every choice carries score,
   area and cite for the debrief scorecard. Max score: 100.
   Then the roof-set hotspot (scene `roofset`), a commitment card, and the
   hand-off to the exam and the field verification sign-off.
   ========================================================================== */
COURSE.addModule({
  id: 'm8', num: 8, title: 'Prueba final práctica: un día de izajes como persona competente', minutes: 20,
  build: 'Storyline',
  tagline: 'Diez decisiones. Una grúa. Tu autoridad.',
  hero: 'img_m8_hero',
  objectives: [
    'Tomar las decisiones de la persona competente durante un día de izajes: inspeccionar y etiquetar fuera de servicio, aprobar los aparejos, confirmar las señales, controlar la zona y detener los izajes inseguros.',
    'Detectar y ordenar por gravedad los peligros de aparejos y señales en la colocación de una unidad de techo.'
  ],
  citations: ['29 CFR 1926.32(f)', '29 CFR 1926.251(a)(1), (a)(2)(iii), (a)(6)', '29 CFR 1926.1408(a)(2), (b), (e)', '29 CFR 1926.1417(w), (y)', '29 CFR 1926.1418',
              '29 CFR 1926.1419(f), (h), (j)', '29 CFR 1926.1420(a), (b)', '29 CFR 1926.1421(a)', '29 CFR 1926.1424(a)', '29 CFR 1926.1425(a), (b), (c), (d)', '29 CFR 1926.1428(a)', 'ASME B30.9', 'ASME B30.26'],
  kc: false,
  jobAids: [
    { title: 'Hoja de firma de verificación en campo', file: 'jobaids/field-verification-signoff.html', pdf: 'jobaids/pdf/field-verification-signoff.pdf',
      desc: 'Las 8 tareas que tu gerente de seguridad te ve hacer en izajes reales: observado / aprobado / repetir, fecha, iniciales, firma y la autorización que te da el empleador.' }
  ],
  lessons: [

    { id: 'm8-l1', title: 'Un día de izajes', minutes: 20, blocks: [
      { type: 'hero', kicker: 'Módulo 8 · Prueba final práctica', title: 'Un día de izajes como persona competente',
        text: `Acero del techo, varilla, un panel de muro cortina y la unidad de techo de 6,800 libras. Una grúa, un día, y todas las decisiones son tuyas.`,
        media: 'img_m8_hero',
        narration: `Llegamos. Un día completo de izajes en Riverside, y yo soy la persona competente en cada maniobra. Acero del techo, un atado de varilla, un panel de muro cortina y la unidad de techo de seis mil ochocientas libras. Bev está en la cabina, Andre da las señales, la cuadrilla de Ray arma los aparejos. Hoy tú tomas mis decisiones.`,
        sb: { visual: 'Foto amplia: grúa móvil junto a una estructura de acero de 4 pisos, al final de la tarde.', search: 'mobile crane steel building construction', build: 'Rise: Banner; prueba final práctica de Storyline incrustada abajo.' } },

      { type: 'text', heading: 'Cómo funciona',
        body: [`Diez decisiones, cada una con puntos. Una mala decisión no termina el día. Hace más difícil la siguiente, igual que en un día de izajes de verdad.`,
               `Al final recibes una tarjeta de resultados: cada decisión, la razón y el comprobante.`],
        narration: `Diez decisiones. Cada una tiene puntos. Una mala decisión no termina el día, solo hace más difícil la siguiente, como pasa en un día de izajes de verdad. Cuando termines, la tarjeta de resultados te muestra cada decisión, por qué importaba y la cita que la respalda.` },

      { type: 'charintro', characters: ['tasha', 'bev', 'andre', 'ray', 'nico', 'dee', 'marco'] },

      { type: 'scenario', id: 'm8-capstone', title: 'Prueba final práctica: un día de izajes como persona competente', scored: true,
        intro: `Martes en Riverside. Grúa de 90 toneladas en el lote este. Tú eres la persona competente en aparejos designada. Toma las decisiones.`,
        start: 'd1',
        narration: `Seis y cuarto de la mañana. Bev está calentando la grúa, el camión del acero está en la entrada y los aparejos están tendidos en los tapetes, esperándome. Adelante.`,
        sb: { visual: 'Reutiliza arte: eq-web-no-tag.svg, eq-wr-kink.svg, scene-liftzone.svg (izaje de acero en el lote este), dg-hitch-bridle.svg, dg-swing-radius.svg, dg-fall-zone.svg, dg-power-line.svg, scene-roofset.svg (aterrizaje de la RTU). Etiqueta de hora del día en cada decisión; los puntos se ocultan hasta el resumen.',
              search: 'rigging inspection construction; mobile crane pre-lift meeting; rooftop unit crane lift',
              build: 'Storyline: una escena, ~15 diapositivas. Variable numérica CapScore (+puntos de la opción). Variables de texto Area_Inspection, Area_Rigging, Area_Signals, Area_Zone, Area_Leadership para el resumen. Las diapositivas de consecuencia (d1x, d7x, d9x) solo se alcanzan desde opciones débiles. La diapositiva de resumen lista cada decisión con puntos, área y cita.' },
        nodes: {
          d1: { speaker: 'dee', art: 'assets/art/eq-web-no-tag.svg',
            text: `6:15 a. m. Mi inspección diaria antes de usar cualquier cosa. Dee tiende los aparejos de hoy. Una eslinga sintética de banda tiene la etiqueta arrancada, "pero se ve nuevecita". Una eslinga de cable de acero tiene una coca cerca del ojo.`,
            choices: [
              { text: `Las dos fuera de servicio ya: etiquetarlas "No usar", sacarlas de los tapetes, anotarlo en el registro y sacar repuestos etiquetados de la caja de herramientas.`, next: 'd2', tone: 'good', score: 10, area: 'Inspección', cite: '1926.251(a)(2)(iii); 1926.251(a)(6)',
                fb: `Mi inspección, mi decisión. Sin etiqueta legible no hay capacidad nominal, y una eslinga dañada sale de servicio de inmediato. Fuera de los tapetes para que nadie la agarre.` },
              { text: `Retirar la que tiene la coca. La de banda está limpia, así que úsala en los izajes ligeros.`, next: 'd1x', tone: 'ok', score: 3, area: 'Inspección', cite: '1926.251(a)(2)(iii)',
                fb: `Medio correcto. "Izaje ligero" supone que sabes su capacidad. Sin la etiqueta, nadie la sabe.` },
              { text: `La cuadrilla de Ray inspeccionó su propio equipo. Pon tus iniciales en el registro y sigue.`, next: 'd1x', tone: 'bad', score: 0, area: 'Inspección', cite: '1926.251(a)(6)',
                fb: `La inspección diaria antes de usar la hace la persona competente que designó el empleador. Esa soy yo. Firmar por una revisión que no hice no es una inspección.` }
            ] },
          d1x: { speaker: 'safety',
            text: `8:30 a. m. Jordan recorre los tapetes y encuentra la eslinga de banda sin etiqueta armada en la siguiente carga. "Tú hiciste la inspección hoy. ¿De quién fue esta decisión?"`,
            choices: [
              { text: `Mía. Bajarla, cambiar la eslinga, etiquetar fuera de servicio el equipo malo, volver a inspeccionar lo demás y explicarle a la cuadrilla por qué.`, next: 'd2', tone: 'ok', score: 4, area: 'Inspección', cite: '1926.251(a)(6); 1926.32(f)',
                fb: `Lo asumiste y lo arreglaste. Medidas correctivas rápidas. Agárralo a las 6:15 la próxima vez y no cuesta nada.` },
              { text: `Aguantó bien. Sigan.`, next: 'd2', tone: 'bad', score: 0, area: 'Inspección', cite: '1926.251(a)(6)',
                fb: `"Aguantó" es suerte, no una capacidad nominal. Las eslingas defectuosas o sin etiqueta salen de servicio de inmediato.` }
            ] },

          d2: { speaker: 'bev', art: 'assets/art/scene-liftzone.svg',
            text: `6:45 a. m. Reunión antes del izaje junto a la grúa. Andre va a dar señales por radio, fuera de la vista de Bev. Bev se asoma de la cabina: "¿A quién voy a escuchar, y está en papel?" ¿Qué arreglas primero?`,
            choices: [
              { text: `Confirmar que la documentación de señalero de Andre está en la obra y menciona señales por radio y manuales, nombrarlo como la única voz, probar los radios en el canal dedicado y acordar las señales de voz con Bev.`, next: 'd3', tone: 'good', score: 10, area: 'Señales', cite: '1926.1428(a)(3); 1926.1420(a), (b); 1926.1421(a)',
                fb: `Yo no evalúo a Andre. Reviso que sus papeles estén aquí y cubran radio. Luego, una sola voz nombrada, radios probados en la obra, señales acordadas antes del primer izaje.` },
              { text: `Andre lleva años haciendo esto. Nómbralo y arreglen los radios cuando la primera carga esté arriba.`, next: 'd3', tone: 'ok', score: 3, area: 'Señales', cite: '1926.1428(a)(3); 1926.1420(a)',
                fb: `La persona correcta, pero faltan comprobantes. Su documentación tiene que estar en la obra, y los radios se prueban antes de las operaciones, no con una carga colgando.` },
              { text: `El que esté más cerca de la carga da las señales. Aquí todos conocen las señales.`, next: 'd3', tone: 'bad', score: 0, area: 'Señales', cite: '1926.1419(h); 1926.1428(a)',
                fb: `"El que esté más cerca" es como terminan dos personas dándole señales a una grúa, y ninguna con documentación. Un solo señalero calificado a la vez, excepto la parada.` }
            ] },

          d3: { speaker: 'ray', art: 'assets/art/dg-hitch-bridle.svg',
            text: `7:20 a. m. Ray me trae su plan para la viga del techo: W12×26, 30 pies, unas 780 libras. Dos eslingas cortas, así que los ramales de la brida quedan a unos 30° desde la horizontal. "Fírmalo. Son 780 libras."`,
            choices: [
              { text: `No se aprueba así. Eslingas más largas para que los ramales queden a 60° o más. A 30° cada ramal carga unas 780 libras; a 60°, unas 450. Entonces firmo.`, next: 'd4', tone: 'good', score: 10, area: 'Carga y aparejos', cite: 'ASME B30.9; load angle factor 1/sin θ',
                fb: `A 30° el factor es 2.0: cada ramal carga 390 × 2.0 = 780 libras. A 60° es 390 × 1.155, unas 450. Reviso los números de la cuadrilla al ángulo real.` },
              { text: `Aprobarlo si la etiqueta de cada eslinga dice más de 390 libras.`, next: 'd4', tone: 'ok', score: 3, area: 'Carga y aparejos', cite: 'ASME B30.9',
                fb: `390 es la carga por ramal solo cuando los ramales están verticales. A 30° cada ramal carga el doble.` },
              { text: `Fírmalo. Ray ha aparejado más vigas que nadie aquí.`, next: 'd4', tone: 'bad', score: 0, area: 'Carga y aparejos', cite: '1926.251(a)(1)',
                fb: `La experiencia no cambia el ángulo. Los ángulos bajos son la forma en que los izajes "ligeros" sobrecargan las eslingas.` }
            ] },

          d4: { speaker: 'ray',
            text: `9:00 a. m. Un atado de varilla #5 para la losa del Nivel 4. El plan de Ray: "Un solo enganche de canasta en el centro. Rápido y listo." Los vidrieros van a estar recibiendo cerca del punto de aterrizaje.`,
            choices: [
              { text: `Rechazado. Dos enganches de ahorque con doble vuelta, separados, bien apretados, calculados con la capacidad de ahorque, con cabo guía, y armados por uno de nuestros aparejadores calificados.`, next: 'd5', tone: 'good', score: 10, area: 'Carga y aparejos', cite: '1926.1425(c)(1), (c)(3); 1926.251(a)(1)',
                fb: `Una sola canasta deja que las varillas sueltas se salgan. Los enganches de ahorque aprietan el atado a cerca del 75–80 % de la capacidad vertical. Si hay gente en la zona de caída de la carga, lo arma un aparejador calificado.` },
              { text: `Un enganche de ahorque en el centro, con capacidad muy por encima del peso del atado. Aprobado.`, next: 'd5', tone: 'ok', score: 4, area: 'Carga y aparejos', cite: '1926.1425(c)(1)',
                fb: `La capacidad está bien, pero un solo punto de izaje deja que el atado se incline y las varillas se pueden deslizar. Dos enganches de ahorque lo mantienen nivelado y apretado.` },
              { text: `Aprobar la canasta. Es la cuadrilla de Ray.`, next: 'd5', tone: 'bad', score: 0, area: 'Carga y aparejos', cite: '1926.1425(c)(1)',
                fb: `Las varillas en una sola canasta se pueden mover y salir. Aparéjalo para que nada se pueda desplazar.` }
            ] },

          d5: { speaker: 'tasha', art: 'assets/art/dg-swing-radius.svg',
            text: `9:45 a. m. Mi recorrido de la zona antes de los izajes de acero. La línea de advertencia detrás del contrapeso está tirada. Alguien la bajó para dejar entrar al camión del acero, y un ayudante está apilando polines dentro del radio de giro.`,
            choices: [
              { text: `Detener el giro. Sacar al ayudante, volver a poner la línea y decirles a Bev y a la cuadrilla que el área está cerrada mientras gira la parte superior.`, next: 'd6', tone: 'good', score: 10, area: 'Zona de izaje', cite: '1926.1424(a)(2), (a)(3)',
                fb: `Las áreas del radio de giro se marcan y se mantienen despejadas. Arreglo la barricada antes del siguiente giro, no después.` },
              { text: `Decirle al ayudante que vigile el contrapeso y siga trabajando.`, next: 'd6', tone: 'bad', score: 0, area: 'Zona de izaje', cite: '1926.1424(a)(2)(ii)',
                fb: `Vigilar no evita un aplastamiento. La línea se vuelve a poner y el área se queda cerrada.` },
              { text: `Dejarla así por el camión. Sale en diez minutos.`, next: 'd6', tone: 'ok', score: 3, area: 'Zona de izaje', cite: '1926.1424(a)(2)(ii)',
                fb: `Está bien por el camión, si la grúa no gira. Cierra el hueco o detén el giro hasta que la línea esté de nuevo arriba.` }
            ] },

          d6: { speaker: 'andre', art: 'assets/art/dg-fall-zone.svg',
            text: `10:15 a. m. Panel de muro cortina, unas 1,100 libras, subiendo por la cara este hasta el Nivel 3. Dos vidrieros trabajan en el Nivel 1 justo debajo de la ruta del izaje.`,
            choices: [
              { text: `Detener el izaje. Sacar a los vidrieros de la zona de caída de la carga, o llevar el panel por otra ruta. En el punto de aterrizaje, solo los que lo reciben quedan debajo.`, next: 'd7', tone: 'good', score: 10, area: 'Zona de izaje', cite: '1926.1425(a), (b), (d)',
                fb: `Lleva las cargas lejos de la gente, y nadie en la zona de caída de la carga excepto los que la enganchan, la guían o la reciben.` },
              { text: `Gritarles para que sepan que viene, y adelante.`, next: 'd7', tone: 'bad', score: 0, area: 'Zona de izaje', cite: '1926.1425(b)',
                fb: `Un aviso no cambia dónde cae el panel si se suelta un clip. Despeja la zona.` },
              { text: `Girarlo rápido para que esté encima de ellos solo un segundo.`, next: 'd7', tone: 'bad', score: 0, area: 'Zona de izaje', cite: '1926.1425(a)',
                fb: `"Nomás un segundo" es la frase de Ray. Los giros rápidos hacen la carga más difícil de controlar, y la zona de caída sigue siendo la zona de caída.` }
            ] },

          d7: { speaker: 'andre',
            text: `12:40 p. m. Andre está fuera de la vista de Bev detrás de la estructura, por radio. A medio camino con una viga, su radio se muere. Dee empieza a hacerle señas a la cabina.`,
            choices: [
              { text: `Darle la parada a Bev. Nada se mueve hasta que vuelva el contacto por radio, o Andre esté a su vista con señales manuales, y ella confirme que entiende. Dee baja los brazos.`, next: 'd8', tone: 'good', score: 10, area: 'Señales', cite: '1926.1419(f), (h), (j)',
                fb: `Perder la comunicación significa que el operador para de forma segura hasta que se restablezca y se dé y se entienda una señal correcta. Cualquiera puede dar la parada. Dee no es la señalera.` },
              { text: `Dejar que Dee le haga señas a Bev para seguir. Ella ve la viga.`, next: 'd7x', tone: 'bad', score: 0, area: 'Señales', cite: '1926.1419(f), (h)',
                fb: `Dee no tiene documentación y Bev no ha acordado nada con ella. Paren hasta que vuelva el contacto.` },
              { text: `Bev termina despacio de memoria. Ya casi estaba aterrizada.`, next: 'd7x', tone: 'bad', score: 0, area: 'Señales', cite: '1926.1419(f)',
                fb: `La operadora no puede ver el punto de aterrizaje. Para eso hay un señalero. Para, no adivines.` }
            ] },
          d7x: { speaker: 'nico',
            text: `12:42 p. m. La viga se va contra la columna donde Nico está conectando. Alcanza a quitar la mano a tiempo. Bev para por su cuenta.`,
            choices: [
              { text: `Parar todo. Radio nuevo, probarlo en el canal, Andre se mueve donde Bev lo vea, y hablo con la cuadrilla antes del siguiente movimiento.`, next: 'd8', tone: 'ok', score: 4, area: 'Señales', cite: '1926.1419(f); 1926.1420(a)',
                fb: `El arreglo correcto, después de un casi accidente. La parada debió venir de mí en el segundo en que se murió el radio.` },
              { text: `Nadie salió lastimado. Sigan.`, next: 'd8', tone: 'bad', score: 0, area: 'Señales', cite: '1926.1419(f)',
                fb: `Un casi accidente con la mano de un conector es una parada, un arreglo y una plática. No un encogerse de hombros.` }
            ] },

          d8: { speaker: 'marco', art: 'assets/art/dg-power-line.svg',
            text: `1:30 p. m. El último atado de acero aterriza en el lado norte, cerca de River Road y la línea de 13.8 kV. Marco: "Bev es buena. Ella lo va a vigilar." La compañía eléctrica no ha confirmado nada.`,
            choices: [
              { text: `Revisar si la pluma, el cable o la carga podrían quedar a menos de 20 pies. Si es así: línea de advertencia a 20 pies, un observador dedicado en contacto con Bev, cabos guía no conductores y una reunión rápida primero. La línea está energizada.`, next: 'd9', tone: 'good', score: 10, area: 'Zona de izaje', cite: '1926.1408(a)(2), (b), (e)',
                fb: `Hasta 350 kV, son 20 pies a menos que la compañía eléctrica dé el voltaje para la Tabla A. Supón que está energizada. Planeo cómo evitar la invasión de la distancia mínima antes del izaje.` },
              { text: `Mantener 10 pies. Son solo 13.8 kV.`, next: 'd9', tone: 'ok', score: 3, area: 'Zona de izaje', cite: '1926.1408(a)(2)(iii), (c)',
                fb: `La Tabla A sí permite 10 pies hasta 50 kV, pero solo cuando la compañía eléctrica confirma el voltaje. Hasta entonces, son 20 pies.` },
              { text: `Bev lo tiene controlado. Lleva 24 años haciendo esto.`, next: 'd9', tone: 'bad', score: 0, area: 'Zona de izaje', cite: '1926.1408(b)',
                fb: `Los operadores no pueden calcular la distancia a un cable desde la cabina. La regla pide una línea de advertencia más un observador o un dispositivo.` }
            ] },

          d9: { speaker: 'marco', art: 'assets/art/scene-roofset.svg',
            text: `2:45 p. m. La unidad de techo ya está enganchada. Los cabos guía todavía no están puestos y el subcontratista mecánico está cobrando tiempo de espera. Marco: "Vamos dos semanas atrasados. Sáltate los cabos guía y ponla en la base."`,
            choices: [
              { text: `"Cinco minutos, Marco." Cabos guía puestos, nadie debajo, y entonces la subimos. Dile lo que cuesta si gira y pega contra el muro de la pantalla.`, next: 'd10', tone: 'good', score: 10, area: 'Liderazgo', cite: '1926.32(f); 1926.1417(w); 1926.1425(b)',
                fb: `Mantenerme firme es el trabajo que me dio el empleador. Una unidad de 6,800 libras girando es un peligro, y tengo autoridad para corregirlo.` },
              { text: `Subirla sin cabos guía, pero despacio.`, next: 'd9x', tone: 'bad', score: 0, area: 'Liderazgo', cite: '1926.1417(w)',
                fb: `Despacio no evita que una unidad ancha gire con el viento. Primero los cabos guía.` },
              { text: `Decirle a Marco que es su decisión. Él es el superintendente.`, next: 'd9x', tone: 'bad', score: 0, area: 'Liderazgo', cite: '1926.32(f)',
                fb: `La medida correctiva me toca a mí. Si la paso a otro, la cuadrilla aprende que el calendario manda más que yo.` }
            ] },
          d9x: { speaker: 'dee',
            text: `2:52 p. m. La unidad empieza a girar sobre la base. Dee mete la mano debajo de la esquina para alinearla con los rieles.`,
            choices: [
              { text: `"Quita las manos, hazte para atrás." Detener el descenso, poner cabos guía y guiarla desde afuera. Luego le explico a Marco por qué paramos.`, next: 'd10', tone: 'ok', score: 4, area: 'Liderazgo', cite: '1926.1425(b), (d); 1926.1417(w)',
                fb: `El arreglo correcto, pero tarde. Nadie mete la mano debajo de una carga suspendida. Los cinco minutos habrían salido más baratos.` },
              { text: `Decirle que tenga cuidado y seguir.`, next: 'd10', tone: 'bad', score: 0, area: 'Liderazgo', cite: '1926.1425(b)',
                fb: `"Cuidado" no sostiene 6,800 libras. Sácala de debajo.` }
            ] },

          d10: { speaker: 'ray',
            text: `4:10 p. m. Último izaje. Hay ráfagas de viento y los cabos guía pelean contra los polines. Antes de que nadie diga nada, Ray le da la parada a Bev: "Así no. Bájala, terminamos en la mañana." Marco está en el radio.`,
            choices: [
              { text: `Respaldar a Ray. Bev la baja, la cuadrilla la asegura y le digo a Marco el plan: primer izaje mañana a las 7.`, next: 'endgood', tone: 'good', score: 10, area: 'Liderazgo', cite: '1926.1418; 1926.1417(y)',
                fb: `Cualquiera puede dar la parada, el operador la obedece y el operador puede rechazar cargas hasta que la seguridad esté asegurada. Ray acaba de hacer su trabajo.` },
              { text: `Esperar a que Marco decida.`, next: 'endok', tone: 'ok', score: 3, area: 'Liderazgo', cite: '1926.1417(y)',
                fb: `La parada no espera a un superintendente. Respalda la parada y luego llama a Marco.` },
              { text: `Convencer a Ray de que no. Es un izaje más.`, next: 'endbad', tone: 'bad', score: 0, area: 'Liderazgo', cite: '1926.1418; 1926.1417(y)',
                fb: `Le acabas de enseñar a la cuadrilla que una parada se puede negociar. La próxima vez nadie la da.` }
            ] },

          endgood: { end: true, outcome: 'good', title: 'Día terminado. Todo aterrizó. Todos se fueron a casa.',
            text: `Ray dio la parada él solo, y tú lo respaldaste. Esa es una cuadrilla que para sin ti. Revisa tu tarjeta de resultados: todo lo que esté por debajo de 10 es lo que hay que practicar esta semana.`, cite: '1926.1417(y)' },
          endok: { end: true, outcome: 'ok', title: 'Día terminado. La parada esperó demasiado.',
            text: `Todos se fueron a casa, pero la última parada se quedó esperando en el radio mientras la carga peleaba contra el viento. Revisa en tu tarjeta de resultados las decisiones que te costaron puntos.`, cite: '1926.1418' },
          endbad: { end: true, outcome: 'bad', title: 'Día terminado. La cuadrilla aprendió la lección equivocada.',
            text: `La persona competente convenció a alguien de no dar una parada. Ese es el hábito que termina con alguien debajo de una carga. Revisa tu tarjeta de resultados y luego vuelve a jugar el día.`, cite: '1926.1417(y)' }
        } },

      { type: 'callout', variant: 'note', title: 'Cómo leer tu tarjeta de resultados',
        body: `90 o más: estás manejando izajes como persona competente. 70–89: sólido, con uno o dos huecos. Menos de 70: vuelve a jugarlo y luego repasa los módulos que marca tu tarjeta.`,
        narration: `Cómo leer la tarjeta de resultados. Noventa o más, estás manejando izajes como debe hacerlo una persona competente. De setenta a ochenta y nueve, sólido, con uno o dos huecos. Menos de setenta, vuelve a jugar el día y regresa a las áreas que marca. Para eso está.` },

      { type: 'hotspot', id: 'm8-roofset', title: 'Última revisión: la colocación de la unidad de techo', scene: 'roofset', rank: true,
        intro: `Antes de que Bev baje la RTU, recorro el techo. Encuentra lo que está mal en esta colocación y luego ordena los tres peores.`,
        hazards: ['hand-under-rtu', 'shackle-bolt-pin', 'eyebolt-side-load', 'sling-sharp-edge', 'signal-no-view', 'rtu-no-tagline'],
        narration: `Un último recorrido antes de que baje la unidad. Esta colocación la apruebo yo. Encuentra lo que está mal y luego ordena los tres que podrían lastimar más gravemente a alguien.`,
        sb: { visual: 'scene-roofset.svg: RTU sobre la base con un separador; 6 peligros, 2 distractores.', search: 'rooftop unit crane lift spreader bar', build: 'Storyline: diapositiva de zonas interactivas, una capa por peligro; capa de ordenar arrastrando después de encontrarlos todos. Variable M8_HazardsFound.' } },

      { type: 'continue', label: 'Antes de irte' },

      { type: 'quote', speaker: 'bev', mood: 'calm',
        text: `No necesito un héroe en el suelo. Necesito a alguien que revise el equipo, mantenga una sola voz clara y lo pare cuando algo está mal.`,
        narration: `Bev tiene la última palabra.` },

      { type: 'commitment', id: 'm8-commitment', title: 'Tu tarjeta de compromiso',
        prompt: `¿Qué es lo único que vas a hacer diferente en tu próximo día de izajes como persona competente?`,
        examples: [
          `Inspeccionar yo cada eslinga antes del primer izaje, y etiquetar fuera de servicio todo lo que no tenga etiqueta.`,
          `Revisar el ángulo de eslinga en el plan de la cuadrilla antes de firmarlo.`,
          `Ver los papeles del señalero antes de la prueba de radio.`,
          `Si se cae el radio, yo doy la parada.`,
          `Mantenerme firme con Marco en una sola frase: qué está mal y cuál es el arreglo más rápido.`
        ],
        narration: `Una cosa, no diez. ¿Qué vas a hacer diferente en tu próximo día de izajes como persona competente? Escríbelo con tus propias palabras y guarda la tarjeta donde la veas.`,
        sb: { visual: 'Vista previa de la tarjeta con los colores de la marca, el texto del participante, su nombre y la fecha; se descarga como PNG.', search: 'n/a', build: 'Storyline: entrada de texto → variable Commitment; la capa de la tarjeta lo muestra. Alternativa en Rise: entrada de texto + plantilla descargable.' } },

      { type: 'text', heading: "Lo que sigue: el examen final",
        body: [`35 preguntas sacadas de bancos, en su mayoría escenarios de Riverside donde tú eres la persona competente. Apruebas con 80 % y las 7 preguntas críticas correctas. Tienes 3 intentos.`,
               `Si fallas una pregunta crítica, el curso vuelve a abrir el módulo correspondiente antes de tu siguiente intento.`],
        narration: `Lo que sigue es el examen final. Treinta y cinco preguntas, en su mayoría escenarios como los de hoy, contigo como persona competente. Necesitas ochenta por ciento y las siete preguntas críticas correctas: detener un izaje inseguro, ángulos de eslinga, retirar equipo dañado, parar cuando se pierde la comunicación, la zona de caída de la carga, la distancia a las líneas eléctricas y detener el trabajo bajo presión del calendario. Tres intentos.` },

      { type: 'callout', variant: 'warning', title: 'El examen no es la designación',
        body: `Aprobar te da un certificado de conocimientos. Quedas designado solo después de que tu gerente de seguridad firme la verificación en campo y tu empleador te dé autoridad para tomar medidas correctivas rápidas. No te convierte en señalero ni en aparejador calificado. <cite>1926.32(f)</cite> <cite>1926.1428(a)</cite>`,
        narration: `Importante. Aprobar el examen te da un certificado por la parte de conocimientos. No eres la persona competente hasta que tu gerente de seguridad te vea hacer los ocho puntos de campo en izajes reales, firme la hoja, y tu empleador te dé la autoridad para corregir lo que encuentres. Y no te convierte en señalero ni en aparejador calificado.` },

      { type: 'download', title: 'Hoja de firma de verificación en campo', desc: 'Las 8 tareas que tu gerente de seguridad te ve hacer en izajes reales: observado / aprobado / repetir, con firma y la autorización que te da el empleador.',
        file: 'jobaids/field-verification-signoff.html', pdf: 'jobaids/pdf/field-verification-signoff.pdf' },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: `Cumple tu compromiso en el primer izaje del día. Luego pídele a Jordan que programe tu verificación en campo en un izaje real.`,
        narration: `Para el lunes. Haz lo de tu tarjeta de compromiso en el primer izaje del día. Luego pídele a Jordan que programe tu verificación en campo en un izaje real. Nos vemos en el examen.` }
    ] }
  ]
});
