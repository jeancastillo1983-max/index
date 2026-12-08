/* ==========================================================================
   Module 7 — Leading the crew: plans, pressure and stop work (35 min · Rise + Storyline)
   Tasha, the designated rigging competent person, runs the RTU pre-lift meeting
   (load weight 1926.1417(o)(3), wind 1417(n), operator authority 1418, signals 1419–1420),
   checks crew qualification records (qualified rigger = employer determination, 1926.1401;
   signal person documentation on site, 1926.1428(a)), coaches Dee, and stops the
   curtain-wall pick under schedule pressure (1926.32(f) prompt corrective measures).
   Personnel hoisting awareness (1926.1431).
   Facts: docs/rigging-signal-person/facts-subpart-cc.md and facts-rigging.md only.
   Spanish edition: translated in place; ids, keys, numbers and citations unchanged.
   ========================================================================== */
COURSE.addModule({
  id: 'm7', num: 7, title: 'Liderar la cuadrilla: planes, presión y detener el trabajo', minutes: 35,
  build: 'Rise + Storyline',
  tagline: 'Saberte la regla nunca fue lo difícil. Lo difícil es decirla en voz alta junto a la grúa.',
  hero: 'img_m7_hero',
  objectives: [
    'Dirigir la reunión antes del izaje como persona competente: peso verificado, viento, líneas eléctricas, un solo señalero y quién puede parar.',
    'Revisar los registros de calificación de la cuadrilla: quién es aparejador calificado y para qué tareas, y si la documentación del señalero está en la obra.',
    'Detener un izaje inseguro bajo presión del calendario con medidas correctivas inmediatas, y respaldar la parada del operador.',
    'Reconocer cuándo se permite izar personas y qué se necesita (solo conocimiento general).'
  ],
  citations: ['29 CFR 1926.32(f)', '29 CFR 1926.1401', '29 CFR 1926.1417(n)', '29 CFR 1926.1417(o)(3)', '29 CFR 1926.1417(y)',
              '29 CFR 1926.1418', '29 CFR 1926.1419(f), (h), (j)', '29 CFR 1926.1420', '29 CFR 1926.1425(a)–(c)',
              '29 CFR 1926.1428(a)–(b)', '29 CFR 1926.1430(d), (g)', '29 CFR 1926.1431', 'OSHA Cranes & Derricks FAQ (qualified rigger)'],
  jobAids: [
    { title: 'Lista de verificación antes del izaje', file: 'jobaids/pre-lift-checklist.html', pdf: 'jobaids/pdf/pre-lift-checklist.pdf',
      desc: 'Dirige la reunión antes del izaje con una sola hoja, anota el nombre de la persona competente y que todos firmen.' },
    { title: 'Registro de calificación de la cuadrilla', file: 'jobaids/crew-qualification-record.html', pdf: 'jobaids/pdf/crew-qualification-record.pdf',
      desc: 'Quién es aparejador calificado y para qué tareas, documentación del señalero en archivo, fechas de capacitación y revisión de la persona competente.' },
    { title: 'Guiones para detener el trabajo', file: 'jobaids/stop-work-scripts.html', pdf: 'jobaids/pdf/stop-work-scripts.pdf',
      desc: 'Qué decir y qué corregir: alguien debajo de la carga, línea eléctrica, aparejo malo, pérdida de comunicación, viento, presión del calendario.' }
  ],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm7-l1', title: 'La mañana de la RTU: tú diriges la reunión', minutes: 12, blocks: [
      { type: 'hero', kicker: 'Módulo 7 · Liderar la cuadrilla', title: 'Tú diriges la reunión',
        text: `Un izaje, 6,800 libras, cuatro pisos arriba, con separador. Soy la persona competente designada, así que la reunión de las 6:45 me toca a mí.`,
        media: 'img_rooftop_unit',
        narration: `El izaje grande de hoy es la unidad de techo. Seis mil ochocientas libras, cuatro pisos arriba, con separador. Ahora soy la persona competente designada, así que la reunión de las seis cuarenta y cinco la dirijo yo. Todo lo que decidamos ahí define cómo salen las siete y media.`,
        sb: { visual: 'Foto a sangre completa: unidad de techo (HVAC) colgada de eslingas con separador.', search: 'rooftop unit crane lift spreader bar', build: 'Rise: Banner como apertura de la lección.' } },

      { type: 'mcq', id: 'm7-open-weight',
        question: `Ray dice que la RTU pesa “como cinco mil, la misma unidad que en la otra obra”. El documento de aprobación (submittal) dice 6,800 libras. Como persona competente, ¿qué peso le das a Bev?`,
        options: [
          { text: `6,800 libras más el separador, las eslingas y los grilletes`, correct: true, fb: `El operador planea con la carga en el gancho: la unidad más todo lo que cuelga del gancho.` },
          { text: `5,000 libras; Ray ya ha colocado esta unidad antes`, correct: false, fb: `La memoria no es una fuente. El submittal sí.` },
          { text: `6,800 libras; el aparejo es muy ligero para que cuente`, correct: false, fb: `Un separador y cuatro eslingas pueden sumar cientos de libras. Todo es carga en el gancho.` }
        ],
        explain: `El peso de la carga se verifica con una fuente o un cálculo que se le da al operador antes del izaje. La definición de carga en la 1401 incluye las eslingas y los grilletes.`,
        cite: '1926.1417(o)(3); 1926.1401',
        narration: `Decide primero. Ray dice que como cinco mil. El submittal dice seis mil ochocientas. ¿Qué peso le doy a Bev?`,
        sb: { visual: 'Hoja del submittal en una tabla sujetapapeles junto a la RTU.', search: 'equipment submittal clipboard', build: 'Rise: Repaso de conocimientos (opción única), retroalimentación por opción.' } },

      { type: 'scenario', id: 'm7-plan', title: 'La reunión antes del izaje de la RTU: tú decides',
        intro: `6:45 a. m. El camión llega a las 7:30. Tú eres la persona competente que dirige esta reunión. Cada decisión cuesta minutos; cada decisión que te saltas cuesta más, después.`,
        clock: { label: 'Minutos usados antes del izaje', unit: 'min', limit: 45, warnAt: 30 },
        start: 'n1',
        narration: `Seis cuarenta y cinco. El camión llega a las siete y media. Yo dirijo la reunión. Cada decisión que tomo cuesta minutos, y cada una que me salto también, nada más que después.`,
        sb: { visual: 'Storyline: cabina de la grúa; Bev, Ray, Andre y Tasha en la mesa de la reunión antes del izaje; reloj arriba a la derecha.', search: 'pre-lift meeting crane crew', build: 'Storyline: variable numérica Clock (min), +time en cada opción; ámbar en 30, rojo en 45. Registrar banderas WeightOK, WindOK, LineOK, SignalOK; el nodo final se elige por las banderas.' },
        nodes: {
          n1: { speaker: 'bev',
            text: `Bev: “¿Qué voy a izar, qué cuelga del gancho y qué tan lejos voy a llegar?”`,
            choices: [
              { text: `Le das el submittal: 6,800 libras, más el separador y el aparejo según sus etiquetas. El radio hasta la base (curb) sale del plano de distribución.`, next: 'n2', tone: 'good', time: 5,
                fb: `Peso y radio verificados. Bev revisa su tabla de cargas.`, cite: '1926.1417(o)(3)' },
              { text: `“Como cinco mil, dice Ray. Igual que la otra vez.”`, next: 'n2w', tone: 'bad', time: 1,
                fb: `Bev no mueve un gancho con un “como”. Te lo va a volver a preguntar, y hace bien.`, cite: '1926.1418' }
            ] },
          n2w: { speaker: 'bev',
            text: `Bev: “Yo no izo adivinanzas. Tráeme el papel o no lo levanto.” Lo dice en serio.`,
            choices: [
              { text: `Buscas el submittal en tu teléfono: 6,800 libras. Le sumas el peso del aparejo.`, next: 'n2', tone: 'ok', time: 6,
                fb: `Respuesta correcta, diez minutos tarde. El operador puede parar y negarse hasta que la seguridad esté asegurada.`, cite: '1926.1418' }
            ] },
          n2: { speaker: 'andre',
            text: `Andre revisa el pronóstico: ráfagas de hasta 25 millas por hora para las 9:00. La RTU es una caja grande y plana, como una vela.`,
            choices: [
              { text: `“El viento me toca a mí ajustarlo. Bev, revisa los límites del fabricante para esta carga. Izamos a primera hora, y yo lo paro si las ráfagas llegan antes.”`, next: 'n3', tone: 'good', time: 4,
                fb: `La persona competente ajusta la operación por el viento. Es tu responsabilidad, con la tabla de Bev.`, cite: '1926.1417(n)' },
              { text: `Ahorita está calmado. Adelante.`, next: 'n3', tone: 'bad', time: 0,
                fb: `Está calmado a las 6:50. El izaje es a las 7:45 y la carga se asienta a las 8:15.`, cite: '1926.1417(n)' }
            ] },
          n3: { speaker: 'tasha',
            text: `La ruta hacia el techo lleva la carga a unos 22 pies de la línea de River Road. La línea de advertencia del acero de ayer sigue puesta.`,
            choices: [
              { text: `Recórrela: ¿la línea de advertencia sigue a 20 pies, con banderines, visible para Bev? Vuelve a poner un observador dedicado.`, next: 'n4', tone: 'good', time: 6,
                fb: `22 pies está cerca del límite. Lo que se armó ayer solo cuenta si sigue bien hoy.`, cite: '1926.1408(b)(3)–(4)' },
              { text: `22 pies es más que 20. No hay nada que hacer.`, next: 'n4', tone: 'bad', time: 0,
                fb: `Una ráfaga, un poco más de pluma, una carga que se balancea: 2 pies no son nada. Si se puede acercar a menos de 20 pies, las medidas se ponen.`, cite: '1926.1408(a)(2)' }
            ] },
          n4: { speaker: 'ray',
            text: `Ray: “Yo hago las señales desde el techo. Andre las hace desde el suelo. Entre los dos vemos todo.”`,
            choices: [
              { text: `“Un solo señalero. Andre sube al techo con un radio probado en nuestro canal dedicado; Bev tiene las manos libres. Cualquiera puede gritar parar.”`, next: 'n5', tone: 'good', time: 5,
                fb: `Una sola voz a la vez, radio probado, y la parada es de todos.`, cite: '1926.1419(h), (j); 1926.1420' },
              { text: `Dos señaleros, más ojos. Suena bien.`, next: 'n5x', tone: 'bad', time: 0,
                fb: `Dos personas dándole señales a una grúa es como las cargas se van para el lado equivocado.`, cite: '1926.1419(h)' }
            ] },
          n5x: { speaker: 'bev',
            text: `Durante el izaje de prueba, Ray señala “girar a la izquierda” mientras Andre dice por radio “espera”. Bev para la grúa. “¿A quién le hago caso?”`,
            choices: [
              { text: `Corrígelo ya: Andre es el único señalero. Ray solo usa parar.`, next: 'n5', tone: 'ok', time: 8,
                fb: `Lo detectaste en el izaje de prueba, que para eso es. Te costó ocho minutos.`, cite: '1926.1419(h)' }
            ] },
          n5: { speaker: 'andre',
            text: `A medio camino, el radio de Andre se corta. Bev solo oye estática.`,
            choices: [
              { text: `Bev para de forma segura y sostiene la carga. Nada se mueve hasta que vuelva el radio y se dé una señal que se entienda.`, next: 'endcheck', tone: 'good', time: 3,
                fb: `Pérdida de comunicación quiere decir parar. Siempre.`, cite: '1926.1419(f)' },
              { text: `Bev sigue subiendo la pluma despacio; ella sabe dónde está el techo.`, next: 'bad', tone: 'bad', time: 0,
                fb: `Ella no ve dónde se asienta la carga. Para eso está el señalero.`, cite: '1926.1419(f)' }
            ] },
          endcheck: { speaker: 'tasha',
            text: `Volvió el radio. Andre: “Bev, aquí Andre. Baja, diez pies, despacio... cinco... dos... para.” La RTU queda sobre la base.`,
            choices: [
              { text: `Terminan de asentarla y repasan con la cuadrilla cómo salió.`, next: 'good', tone: 'good', time: 2, fb: `Listo.` }
            ] },
          bad: { end: true, outcome: 'bad', title: 'Pluma a ciegas',
            text: `Sin señal, Bev sube la pluma y le pega una ráfaga. La RTU se balancea hacia el pretil, y Nico, que esperaba una señal que nunca llegó, se hace para atrás rápido. Andre grita parar todo cuando vuelve el radio. Nadie salió herido. Se acabó el izaje por hoy.`,
            cite: '1926.1419(f)' },
          good: { end: true, outcome: 'good', title: 'Asentada a las 8:10',
            text: `Peso verificado, viento revisado, línea vigilada, un solo señalero y una parada cuando se cayó el radio. La RTU está sobre la base a las 8:10. La reunión tardó más de lo que Ray quería. El izaje tardó menos de lo que todos esperaban.` }
        } },

      { type: 'callout', variant: 'receipt', title: 'Dos paradas, y las dos son reales',
        body: `La mía: como persona competente, tengo autorización para tomar medidas correctivas inmediatas. La de Bev: el operador puede parar y negarse a mover cualquier carga hasta que una persona calificada decida que la seguridad está asegurada. Su “yo no izo adivinanzas” es la regla, no actitud.`,
        cite: '1926.32(f); 1926.1418',
        narration: `Dos paradas, y las dos son reales. La mía viene de la definición de persona competente: tengo autorización para corregirlo, de inmediato. La de Bev viene de la regla de grúas: ella puede negarse a mover cualquier carga hasta que una persona calificada diga que es seguro.`,
        sb: { visual: 'Gráfico tipo recibo: dos insignias, persona competente y operador.', search: 'crane operator cab', build: 'Rise: bloque Note con estilo de recibo.' } },

      { type: 'sequence', id: 'm7-seq-prelift', title: 'Dirige la reunión antes del izaje',
        prompt: `Pon la reunión antes del izaje en el orden en que la harías junto a la grúa.`,
        items: [
          `Quién es quién: yo soy la persona competente; Bev opera; Andre da las señales; se nombra al aparejador calificado`,
          `Carga: peso verificado de la carga más el aparejo, centro de gravedad, puntos de izaje`,
          `Aparejo: eslingas, enganche, ángulo de eslinga, herrajes, inspeccionados hoy`,
          `Ruta y zonas: trayectoria lejos de la gente, radio de giro con barricada, zona de caída de la carga despejada, distancia a las líneas eléctricas`,
          `Señales: un solo señalero, método acordado, radio probado, regla de pérdida de comunicación`,
          `La parada: cualquiera puede gritar parar o parada de emergencia, y Bev obedece`,
          `Izaje de prueba: unas pulgadas arriba, revisar balance, aparejo y frenos, y luego adelante`
        ],
        fb: `Funciones, carga, aparejo, ruta y zonas, señales, la parada y luego un izaje de prueba. Cada paso depende del anterior.`,
        narration: `Pon mi reunión en orden. Empieza con quién es quién y termina con el izaje de prueba.`,
        sb: { visual: 'Siete tarjetas en una tabla sujetapapeles.', search: 'crane pre-lift meeting', build: 'Storyline: arrastrar para ordenar, 7 elementos, botón de revisar; capa de orden correcto.' } },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo',
        body: `En tu próxima reunión, pide que cada persona diga su función en voz alta: operador, señalero, aparejador calificado, cabos guía, persona competente. Si dos dicen que tienen el mismo trabajo, o nadie dice que tiene uno, corrígelo antes de que se mueva el gancho.`,
        narration: `Revisión en campo. En la próxima reunión, que todos digan su función en voz alta. Si dos dicen el mismo trabajo, o nadie dice uno, se corrige antes de que se mueva el gancho.` },

      { type: 'continue', label: 'Quién está calificado para qué' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm7-l2', title: 'Quién está calificado para qué', minutes: 12, blocks: [
      { type: 'text', heading: 'Yo reviso el papel. No lo escribo.',
        body: [`Como persona competente, yo no califico aparejadores ni evalúo señaleros. Mi empleador decide quién es aparejador calificado, y para qué cargas. Un evaluador calificado les hace la prueba a los señaleros.`,
               `Mi trabajo es revisar el registro antes del izaje y no dejar que nadie haga tareas para las que no está calificado.`],
        narration: `Esto me costó aprenderlo. Como persona competente, yo no califico aparejadores, y no evalúo señaleros. El empleador decide quién es aparejador calificado, y para qué cargas. Un evaluador calificado les hace la prueba a los señaleros. Mi trabajo es revisar el registro antes del izaje, y no dejar que nadie haga trabajo para el que no está calificado.`,
        sb: { visual: 'Tasha con una tabla sujetapapeles en la oficina de obra (tráiler), carpeta con la etiqueta Registros de la cuadrilla.', search: 'construction foreman clipboard trailer', build: 'Rise: bloque de texto con imagen.' } },

      { type: 'tabs', items: [
        { title: 'Aparejador calificado', body: `No hay credencial federal. Un aparejador calificado cumple los criterios de persona calificada, y el empleador lo decide para las cargas específicas de esta obra. Las cargas comunes no cubren las pesadas ni las de centro de gravedad desplazado. Se requiere cuando hay alguien en la zona de caída de la carga. <cite>1926.1401; 1926.1425(c)(3)</cite>` },
        { title: 'Señalero', body: `Lo califica un evaluador externo (Opción 1, se puede llevar a otro empleador) o el evaluador del propio empleador (Opción 2, solo vale con este empleador). Los papeles se quedan en la obra y anotan cada tipo de señal: manuales, por radio. <cite>1926.1428(a)</cite>` },
        { title: 'Cuándo se le quita', body: `Si lo que hace un señalero muestra que no cumple los requisitos, deja de dar señales hasta que lo vuelvan a capacitar y a evaluar. <cite>1926.1428(b)</cite>` },
        { title: 'Capacitación', body: `Cada persona competente y cada persona calificada recibe capacitación en las reglas de grúas para su función, y el empleador revisa que la haya entendido. Se repite cuando la conducta muestra que hace falta. <cite>1926.1430(d), (g)</cite>` }
      ],
        narration: `Cuatro pestañas. Aparejadores: no hay credencial federal, el empleador decide para las cargas específicas. Señaleros: Opción 1 u Opción 2, papeles en la obra que anotan cada tipo de señal. Cuándo se le quita. Y capacitación para todos los que tienen una función, yo incluida.`,
        sb: { visual: 'Cuatro pestañas con íconos: grillete, señal manual, alto, libro.', search: 'rigging crew training', build: 'Rise: bloque Tabs (4).' } },

      { type: 'checkreview', id: 'm7-crew-record', title: 'Revisión del registro de calificación de la cuadrilla',
        intro: `Este es el registro de la cuadrilla de Riverside la mañana del izaje de la RTU. Cuatro entradas pondrían a la persona equivocada en la tarea equivocada. Encuéntralas.`,
        columns: ['Nombre', 'Función hoy', 'Aparejador calificado para', 'Documentación de señalero', 'Notas'],
        rows: [
          { cells: ['Andre', 'Señalero, RTU', '—', 'Opción 1, evaluador externo; manuales + radio; copia en el tráiler', '—'] },
          { cells: ['Ray', 'Aparejo de la RTU', 'Vigas de acero, atados de varilla, paneles de muro cortina (determinado por el empleador 3/2026)', '—', 'RTU con separador no aparece'],
            error: { text: `La determinación de Ray no cubre una unidad de 6,800 libras con separador. Estar calificado para cargas comunes no te califica para las pesadas o fuera de lo común. Primero consigue la determinación del empleador, o asigna a alguien que la tenga.`, cite: '1926.1401; OSHA Cranes & Derricks FAQ' } },
          { cells: ['Dee', 'Cabos guía; aparejo de varilla', '“Todo el aparejo”', '—', 'Aprendiz de 2.º año'],
            error: { text: `“Todo el aparejo” no es una determinación. El empleador decide para cargas específicas, y Dee todavía está aprendiendo. Ella apareja bajo un aparejador calificado hasta que esté en papel.`, cite: '1926.1401; 1926.1425(c)(3)' } },
          { cells: ['Sam', 'Señalero de respaldo', '—', 'Opción 2 de su empleador anterior', 'Contratado esta semana'],
            error: { text: `La documentación de la Opción 2 no se puede llevar a otro empleador. Otro empleador no puede basarse en ella. Sam no da señales hasta que esté calificado con este empleador.`, cite: '1926.1428(a)(2)' } },
          { cells: ['Kevin', 'Señalero, muro cortina (radio)', '—', 'Opción 1; solo señales manuales', '—'],
            error: { text: `La documentación debe anotar cada tipo de señal. El radio no aparece, así que hoy Kevin no da señales por radio.`, cite: '1926.1428(a)(3)' } },
          { cells: ['Nico', 'Conector, aparejo del acero del techo', 'Vigas de acero y polines de apoyo (aprendizaje; confirmado por el empleador para esta obra)', '—', '—'] },
          { cells: ['Bev', 'Operadora', '—', '—', 'Operadora certificada'] }
        ],
        findCount: 4,
        narration: `Este es el registro real de la cuadrilla la mañana de la unidad de techo. Cuatro entradas pondrían a la persona equivocada en la tarea equivocada. Haz clic en las filas que corregirías antes de las seis cuarenta y cinco.`,
        sb: { visual: 'Tabla en una tabla sujetapapeles; las filas marcadas se resaltan en rojo con retroalimentación en notas adhesivas.', search: 'clipboard crew list', build: 'Storyline: tabla hecha con formas; cada fila es un botón con estado Selected; Submit compara con el conjunto correcto (4 filas) y muestra la capa de retroalimentación de cada fila.' } },

      { type: 'mcq', id: 'm7-bev-rigger',
        question: `Le falta gente y Ray dice: “Bev es operadora certificada. Ella puede aparejar los polines, está calificada.” ¿Qué le dices?`,
        options: [
          { text: `“La certificación de operadora no la hace aparejadora calificada. Vamos a ver a quién ha determinado el empleador para los polines.”`, correct: true, fb: `Correcto. Otra función, otra determinación.` },
          { text: `“Claro. Certificada es certificada.”`, correct: false, fb: `Una operadora certificada no es automáticamente aparejadora calificada.` },
          { text: `“Solo si tiene credencial de aparejadora.”`, correct: false, fb: `No hay credencial federal de aparejador. El empleador decide, para las cargas específicas.` }
        ],
        explain: `Un aparejador calificado cumple los criterios de persona calificada para el aparejo que se está haciendo; el empleador lo determina. La certificación de operador no cuenta para eso.`,
        cite: '1926.1401; OSHA Cranes & Derricks FAQ',
        narration: `A Ray le falta gente y quiere que Bev apareje. Ella es operadora certificada. ¿Qué le dices?`,
        sb: { visual: 'Ray señalando a Bev en la cabina; polines sobre calzas de madera.', search: 'crane operator rigging', build: 'Rise: Repaso de conocimientos (opción única).' } },

      { type: 'dialogue', title: 'Guiando a Dee',
        lines: [
          { speaker: 'dee', text: `¿Puedo aparejar la RTU? Ya vi a Ray hacer cien izajes.` },
          { speaker: 'tasha', text: `Hoy no. Mirar todavía no está en tu registro. Hoy apareja la varilla con Ray revisando cada enganche, y tú llevas el cabo guía en la RTU.` },
          { speaker: 'dee', text: `¿Y cómo llego a eso?` },
          { speaker: 'tasha', text: `Demuéstramelo, no me lo cuentes. Peso, enganche, ángulo, herrajes. Explícame cada izaje antes de que Ray lo revise.` },
          { speaker: 'tasha', text: `Cuando tengas suficientes, le pido a Jordan que lo revise. El empleador decide, para las cargas que has demostrado que puedes manejar.` },
          { speaker: 'dee', text: `¿Y si veo algo mal en el aparejo de Ray?` },
          { speaker: 'tasha', text: `Grita parar. Cualquiera puede. Bev para por ti igual que por mí.` }
        ],
        narration: `Dee quiere aparejar la grande. Escucha cómo la guío: una tarea de verdad hoy, un camino claro, y la parada también es de ella.`,
        sb: { visual: 'Tasha y Dee junto a un atado de varilla; Ray al fondo.', search: 'apprentice construction mentor', build: 'Storyline: diálogo que se revela, clic para avanzar.' } },

      { type: 'callout', variant: 'tip', title: 'Enseña durante el izaje, no después',
        body: `Dale al aprendiz una tarea de verdad con alguien que la revise, pídele que diga el plan en voz alta antes de que se mueva el gancho, y dile lo que hizo bien. Si está en la zona de caída de la carga enganchando o guiando, el aparejo lo armó un aparejador calificado.`,
        cite: '1926.1425(c)(3)',
        narration: `Enseña durante el izaje, no después. Una tarea de verdad, alguien que revise, que lo diga en voz alta primero, y dile lo que hizo bien.` },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo',
        body: `Antes del primer izaje de mañana, saca el registro de la cuadrilla. Para cada aparejador, ¿la lista de cargas coincide con los izajes de hoy? Para cada señalero, ¿los papeles están en la obra, y anotan señales manuales y por radio si vas a usar las dos?`,
        narration: `Revisión en campo. Saca el registro antes del primer izaje de mañana. ¿Las cargas de los aparejadores coinciden con los izajes de hoy? ¿Los papeles de cada señalero están en la obra, y anotan las señales que de verdad vas a usar?` },

      { type: 'continue', label: 'Detener el trabajo bajo presión' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm7-l3', title: 'Detener el trabajo bajo presión', minutes: 11, blocks: [
      { type: 'quote', speaker: 'marco', mood: 'pushback',
        text: `El dueño recorre el Nivel 3 a la una. Necesito los dos últimos paneles puestos antes de la comida. Hazlo.`,
        narration: `Once y cuarto. Las ráfagas están subiendo. Marco necesita los dos últimos paneles de muro cortina colocados antes de que el dueño recorra el Nivel tres a la una.` },

      { type: 'scenario', id: 'm7-stop', title: 'Detener el trabajo: el izaje del muro cortina',
        intro: `Las ráfagas están sacudiendo los paneles de 1,100 libras en sus clips. Bev ya va más despacio. Marco no es el malo; le responde a un dueño. Tú eres la persona competente.`,
        start: 's1',
        narration: `Escoge lo que digo. Marco no es el malo. Le responde a un dueño que le llama cada mañana. Va a escuchar el argumento correcto.`,
        sb: { visual: 'Simulación de diálogo: Marco (pose de rechazo) junto a los tapetes de la grúa; panel de muro cortina balanceándose en el gancho; Dee en el cabo guía.', search: 'curtain wall panel crane wind', build: 'Storyline: simulación de diálogo, 2 puntos de decisión, 4 finales. Variable M7_Stop. Cambios de estado de Marco y Ray en cada opción.' },
        nodes: {
          s1: { speaker: 'marco',
            text: `Marco: “Dos paneles, veinte minutos. El dueño recorre a la una.” Para sostener el último panel se necesitó a Dee y un segundo cabo guía.`,
            choices: [
              { text: `“Marco, voy a detener los paneles. Con estas ráfagas son velas. Si uno le pega a la estructura, el dueño pasa junto a un panel roto. La cuadrilla prepara los clips en el Nivel 3 ahora; cuando baje el viento, se ponen en veinte minutos.”`, next: 's2', tone: 'good',
                fb: `Lo detuviste, le hablaste de su calendario y le diste una solución con tiempo. Ajustar por el viento le toca a la persona competente.`, cite: '1926.32(f); 1926.1417(n)' },
              { text: `“Pregúntale a Bev. Es su grúa.”`, next: 's1b', tone: 'ok',
                fb: `Bev se puede negar, pero la acabas de dejar sola con el superintendente. La decisión del viento también es tuya.`, cite: '1926.1418; 1926.1417(n)' },
              { text: `“Probemos uno a ver cómo vuela.”`, next: 'bad', tone: 'bad',
                fb: `“A ver cómo vuela” es la prueba que no quieres hacer con 1,100 libras de vidrio.`, cite: '1926.1417(n)' }
            ] },
          s1b: { speaker: 'bev',
            text: `Bev, por el radio: “Yo no vuelo paneles con este viento hasta que alguien que sepa los números diga que está bien.” Marco te voltea a ver.`,
            choices: [
              { text: `“Bev tiene razón, y también es mi decisión. Esperamos. La cuadrilla prepara los clips para que los paneles se pongan en veinte minutos cuando baje el viento.”`, next: 's2', tone: 'ok',
                fb: `Lo rescataste. Respalda en voz alta la parada del operador, y hazte responsable.`, cite: '1926.1418; 1926.32(f)' }
            ] },
          s2: { speaker: 'ray',
            text: `1:40. Bajó el viento. El primer panel está arriba. El giro corto pasa sobre el pasillo del Nivel 2, donde está trabajando la cuadrilla de varilla. Ray: “Pásalo por encima de ellos. Es un segundo.”`,
            choices: [
              { text: `“Para. Lo llevamos por el lado este, o Dee cierra el pasillo dos minutos con una barricada. Nadie debajo.”`, next: 'good', tone: 'good',
                fb: `Una ruta que mantiene la carga lejos de la gente, y el pasillo despejado mientras pasa.`, cite: '1926.1425(a)–(b)' },
              { text: `“Está bien, pero diles a los de varilla que estén atentos hacia arriba.”`, next: 'ok', tone: 'ok',
                fb: `“Estén atentos” no es una ruta. Siguen debajo de la carga.`, cite: '1926.1425(a)' },
              { text: `“Va. Rápido.”`, next: 'bad2', tone: 'bad',
                fb: `Un segundo encima de ellos es el segundo que importa si un clip se suelta.`, cite: '1926.1425(b)' }
            ] },
          good: { end: true, outcome: 'good', title: 'Paneles puestos a las 2:30, nadie debajo',
            text: `Los dos paneles quedan puestos a las 2:30. El dueño recorrió el Nivel 3 a la una y vio a una cuadrilla preparando clips, no un panel dañado. Ray refunfuña, y luego lleva el siguiente izaje por el este sin que nadie se lo pida. Marco te pide que revises el pronóstico antes de prometer una fecha la próxima vez.`,
            cite: '1926.32(f)' },
          ok: { end: true, outcome: 'ok', title: 'Puesto, pero sobre la gente',
            text: `El panel se asienta bien. La cuadrilla de varilla se agachó y siguió trabajando debajo. Te mantuviste firme con el viento y lo regalaste con la ruta. La próxima vez: barricada o cambio de ruta, siempre.`,
            cite: '1926.1425(a)' },
          bad: { end: true, outcome: 'bad', title: 'El panel giró',
            text: `Una ráfaga agarra el panel en el Nivel 2. Gira, el cabo guía le quema los guantes a Dee y la esquina golpea la estructura. Nico se hace para atrás. Andre grita parar todo. Nadie salió herido; un panel quebrado, una semana para reponerlo.`,
            cite: '1926.1417(n); 1926.1417(w)' },
          bad2: { end: true, outcome: 'bad', title: 'Sobre sus cabezas',
            text: `El panel pasa sobre el pasillo con seis personas debajo. No se cae nada, esta vez. La cuadrilla de varilla acaba de aprender que la persona competente deja pasar cargas sobre ellos cuando el calendario aprieta.`,
            cite: '1926.1425(a)–(b)' }
        } },

      { type: 'dialogue', title: 'La parada, palabra por palabra',
        lines: [
          { speaker: 'tasha', text: `Bev, parar todo. Sostén el panel.` },
          { speaker: 'tasha', text: `Marco, está agarrando cada ráfaga. Dee no lo puede sostener con un solo cabo guía.` },
          { speaker: 'tasha', text: `Si le pega a la estructura, perdemos un panel y una semana, no veinte minutos.` },
          { speaker: 'tasha', text: `Esta es la solución: la cuadrilla prepara los clips ahora. Cuando baje el viento, los dos se ponen en veinte minutos. Yo te llamo.` },
          { speaker: 'marco', text: `Veinte minutos. Llámame en cuanto baje.` }
        ],
        narration: `La misma parada, cinco frases. Paro la carga. Digo lo que veo. Digo por qué le importa a él. Ofrezco la solución con tiempo. Y luego doy seguimiento, como dije que lo haría.`,
        sb: { visual: 'Burbujas de chat sobre el estacionamiento este de Riverside; etiquetas Parar, Decir, Por qué, Solución, Seguimiento.', search: 'superintendent radio crane', build: 'Storyline: diálogo que se revela; refleja la ayuda de trabajo de guiones para detener el trabajo.' } },

      { type: 'callout', variant: 'warning', title: 'La presión se ve venir. Planea para ella.',
        body: `La presión del calendario no es una sorpresa; es un peligro que se ve venir. Revisa el pronóstico a las 6:45, díselo al superintendente en ese momento, y ten listo el plan de “cuando baje el viento”. Una parada con plan es un retraso corto. Una parada sin plan se vuelve pleito.`,
        cite: '1926.32(f)',
        narration: `La presión se ve venir. Una persona competente identifica los peligros que se ven venir, y la presión del calendario es uno de ellos. Revisa el pronóstico en la reunión, avísale temprano al superintendente, y ten listo el plan de cuando baje el viento.` },

      { type: 'reflect', id: 'm7-gut-stop',
        prompt: `Pregúntate en serio: ¿a quién en tu obra te cuesta más trabajo detener? ¿Cuál es la primera frase que le vas a decir?`,
        placeholder: `La persona, y las palabras que vas a usar.`,
        narration: `Pregúntate en serio, en privado. ¿Quién es la persona de tu obra a la que más te cuesta detener? Escribe la primera frase que le vas a decir.` },

      { type: 'cards', title: 'Izar personas: solo conocimiento general', mode: 'plain',
        cards: [
          { front: `¿Cuándo se permite?`, back: `Solo cuando el empleador demuestra que escaleras, escaleras de mano, plataformas elevadoras, andamios o un elevador de personal serían más peligrosos o no se pueden usar. Nunca en el gancho ni en la carga.`, cite: '1926.1431(a)' },
          { front: `¿En qué, y cuánto peso?`, back: `En una plataforma para personal hecha para el trabajo, que aguante su propio peso más 5 veces la carga prevista. La carga total no puede pasar del 50% de la capacidad nominal de la grúa.`, cite: '1926.1431(d); 1926.1431(e)(4)' },
          { front: `¿Cómo se prueba?`, back: `Izaje de prueba antes de cada turno con personas. Prueba de carga al 125% de la capacidad nominal, sostenida 5 minutos, en cada obra.`, cite: '1926.1431(h); 1926.1431(j)' },
          { front: `¿Viento y reunión?`, back: `Con más de 20 millas por hora en la plataforma, decide una persona calificada. Reunión antes del izaje con el operador, el señalero, las personas que suben y el responsable a cargo.`, cite: '1926.1431(k)(8); 1926.1431(m)' }
        ],
        narration: `Izar personas tiene su propia regla. Con este curso no vas a dirigir uno. Sabe que es raro, que se planea, y que subirse al gancho o a la carga nunca es la forma. Voltea las tarjetas.`,
        sb: { visual: 'Cuatro tarjetas que se voltean; ícono de plataforma para personal.', search: 'crane personnel platform', build: 'Rise: cuadrícula de tarjetas (4).' } },

      { type: 'mcq', id: 'm7-ride',
        question: `Nico le pide a Bev que “nada más lo suba tantito” parado en la viga que ella está izando. Tú eres la persona competente. ¿Qué dices?`,
        options: [
          { text: `“No. Usa las escaleras o la plataforma elevadora. Las personas solo suben en una plataforma, bajo la regla de izaje de personal.”`, correct: true, fb: `Correcto. Una carga no es un elevador.` },
          { text: `“Está bien si se agarra del cable de carga.”`, correct: false, fb: `Nunca. Así es como la gente se cae junto con la carga.` },
          { text: `“Está bien si Bev va despacio.”`, correct: false, fb: `La velocidad no convierte una viga en plataforma.` }
        ],
        explain: `Izar personas está prohibido a menos que los medios convencionales sean más peligrosos o no se puedan usar, y aun así solo en una plataforma para personal que cumpla con la 1926.1431.`,
        cite: '1926.1431(a)–(b)',
        narration: `Nico quiere que lo suban en la viga. ¿Qué le digo?`,
        sb: { visual: 'Nico sobre una viga en el gancho, Bev en la cabina.', search: 'ironworker steel beam crane', build: 'Rise: Repaso de conocimientos (opción única).' } },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: `Dirige tu próxima reunión antes del izaje con la lista de verificación, con tu nombre en la línea de persona competente. Primero saca el registro de calificación de la cuadrilla. Mete la tarjeta para detener el trabajo en tu casco, y usa la frase para la presión del calendario una vez esta semana.`,
        narration: `Para el lunes. Dirige la próxima reunión antes del izaje con la lista de verificación, con tu nombre en la línea de persona competente. Primero saca el registro de la cuadrilla. Mete la tarjeta para detener el trabajo en tu casco, y usa esa frase del calendario por lo menos una vez esta semana.` },

      { type: 'download', title: 'Lista de verificación antes del izaje',
        desc: `Una hoja para la reunión de las 6:45 junto a la grúa, con la persona competente nombrada y una hoja de firmas.`,
        file: 'jobaids/pre-lift-checklist.html', pdf: 'jobaids/pdf/pre-lift-checklist.pdf' },
      { type: 'download', title: 'Registro de calificación de la cuadrilla',
        desc: `Aparejadores calificados y sus tareas, documentación de señaleros en archivo, fechas de capacitación y revisión de la persona competente.`,
        file: 'jobaids/crew-qualification-record.html', pdf: 'jobaids/pdf/crew-qualification-record.pdf' },
      { type: 'download', title: 'Guiones para detener el trabajo',
        desc: `Qué decir y qué corregir en seis paradas, más tarjetas de bolsillo.`,
        file: 'jobaids/stop-work-scripts.html', pdf: 'jobaids/pdf/stop-work-scripts.pdf' },

      { type: 'video', media: 'vid_m7',
        caption: `Cómo planear un izaje con grúa (video en inglés).`,
        watchFor: `Pon atención a quién confirma el peso de la carga, y a quién tiene la parada.`,
        narration: `Fíjate en dos cosas: quién confirma el peso de la carga, y quién tiene la parada.`,
        sb: { visual: 'Video de YouTube incrustado con imagen de portada.', search: 'n/a (web video)', build: 'Rise: Multimedia > Insertar (Embed).' } }
    ] }
  ],

  kc: { title: 'Repaso de conocimientos: liderar la cuadrilla', questions: [
    { question: `Las ráfagas están sacudiendo los paneles de muro cortina y Marco quiere dos más puestos antes de la comida. Tú eres la persona competente. ¿Qué haces?`,
      options: [
        { text: `Detienes los paneles, le explicas a Marco por qué en términos de calendario, y pones a la cuadrilla a preparar para que se pongan rápido cuando baje el viento`, correct: true, fb: `Medidas correctivas inmediatas, con una solución a la que él puede decir que sí.` },
        { text: `Dejas que Bev decida sola; es su grúa`, correct: false, fb: `Bev se puede negar, y tú la respaldas. Ajustar por el viento también te toca a ti.` },
        { text: `Pones uno y ves cómo vuela`, correct: false, fb: `Esa es la prueba que no haces con 1,100 libras de vidrio.` }
      ],
      explain: `Una persona competente tiene autorización para tomar medidas correctivas inmediatas, y ajusta las operaciones por el viento.`, cite: '1926.32(f); 1926.1417(n)' },
    { question: `¿Quién decide si Ray es aparejador calificado para la RTU con separador?`,
      options: [
        { text: `El empleador, para las cargas específicas de esta obra`, correct: true, fb: `No hay credencial federal; el empleador lo determina.` },
        { text: `Ray, por sus 28 años de experiencia`, correct: false, fb: `La experiencia cuenta como evidencia, pero el empleador toma la decisión, para esta carga.` },
        { text: `Tú, como persona competente, después de verlo hacer un izaje`, correct: false, fb: `Tú revisas el registro y no dejas que nadie haga tareas para las que no ha sido determinado.` }
      ],
      explain: `Un aparejador calificado cumple los criterios de persona calificada; el empleador lo determina para las cargas específicas. Las cargas comunes no cubren las pesadas o fuera de lo común.`, cite: '1926.1401; OSHA Cranes & Derricks FAQ' },
    { question: `Antes de que Andre dé las señales por radio para el izaje de la RTU, ¿qué revisas? (Selecciona todas las que apliquen.)`, multi: true,
      options: [
        { text: `Que su documentación de calificación esté disponible en la obra`, correct: true, fb: `Se queda en la obra mientras él trabaja.` },
        { text: `Que anote señales por radio además de señales manuales`, correct: true, fb: `Cada tipo de señal debe estar anotado.` },
        { text: `Que sea Opción 1 (evaluador externo) u Opción 2 de este empleador`, correct: true, fb: `La Opción 2 no se puede llevar a otro empleador.` },
        { text: `Que tú mismo le hagas la prueba práctica antes del izaje`, correct: false, fb: `La prueba la hace un evaluador calificado. Tú revisas el papel.` }
      ],
      explain: `Documentación de señalero de un evaluador calificado externo o del empleador, guardada en la obra, que anote cada tipo de señal.`, cite: '1926.1428(a)' },
    { question: `Marco le dice a Bev: “Ya no manda Tasha, nada más vuélalo.” Bev todavía tiene una preocupación de seguridad. ¿Qué dice la regla?`,
      options: [
        { text: `Bev puede parar y negarse a mover la carga hasta que una persona calificada decida que la seguridad está asegurada`, correct: true, fb: `La autoridad del operador está en la regla, y tú la respaldas.` },
        { text: `El superintendente manda más que el operador`, correct: false, fb: `No cuando se trata de si el gancho se mueve.` },
        { text: `Bev tiene que izar, pero puede ir más despacio`, correct: false, fb: `Más despacio no es más seguro cuando la preocupación sigue sin resolverse.` }
      ],
      explain: `Siempre que haya una preocupación de seguridad, el operador tiene autoridad para parar y negarse a mover cargas hasta que una persona calificada haya determinado que la seguridad está asegurada.`, cite: '1926.1418' }
  ] }
});
