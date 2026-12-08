/* ==========================================================================
   Module 5 — Signals and communication on your lift (25 min · Storyline)
   The competent person's job: know when a signal person is required, confirm
   their documentation is on site (not evaluate them), recognize the 19 Standard
   Method signals, and enforce one voice, anyone's stop, radio/voice protocol
   and stop-on-lost-communication.
   Facts: docs/rigging-signal-person/facts-subpart-cc.md §4, §5, §8.
   ========================================================================== */
COURSE.addModule({
  id: 'm5', num: 5, title: 'Señales y comunicación en tu izaje', minutes: 25,
  build: 'Storyline',
  tagline: 'Bev solo puede mover el gancho tan bien como le hablemos. Organizar eso es mi trabajo.',
  hero: 'img_m5_hero',
  objectives: [
    'Reconocer cuándo se requiere un señalero: la carga o su punto de aterrizaje no está a plena vista del operador, la vista en la dirección de desplazamiento está bloqueada, o las condiciones de la obra lo piden.',
    'Confirmar que la documentación de calificación del señalero está en la obra y menciona el tipo de señales que se usan hoy.',
    'Reconocer las 19 señales manuales del método estándar, incluidas Parar y Parada de emergencia, y asegurarte de que la tabla esté publicada.',
    'Hacer cumplir un solo señalero a la vez, que cualquiera puede dar la parada, las direcciones desde la vista del operador, el protocolo de radio y voz, y parar cuando se pierde la comunicación.'
  ],
  citations: ['29 CFR 1926.1419(a)', '29 CFR 1926.1419(c)', '29 CFR 1926.1419(f)', '29 CFR 1926.1419(h)', '29 CFR 1926.1419(j)', '29 CFR 1926.1419(k)',
    '29 CFR 1926.1419(m)', '29 CFR 1926.1420', '29 CFR 1926.1421', '29 CFR 1926.1422', '29 CFR 1926.1417(y)', '29 CFR 1926.1428(a)', 'Appendix A to Subpart CC'],
  jobAids: [
    { title: 'Tabla de señales manuales', file: 'jobaids/hand-signal-chart.html', pdf: 'jobaids/pdf/hand-signal-chart.pdf',
      desc: 'Las 19 señales del método estándar, con figuras. Publícala en el equipo o cerca del trabajo de izaje.' }
  ],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm5-l1', title: 'Cuando el operador no lo puede ver', minutes: 10, blocks: [
      { type: 'hero', kicker: 'Módulo 5 · Señales', title: 'Señales y comunicación en tu izaje',
        text: 'Bev tiene 24 años en la cabina. Aun así no puede ver a través de cuatro pisos de acero. Asegurarme de que alguien sí pueda ver me toca a mí.',
        media: 'img_m5_hero',
        narration: 'Este módulo trata de la conversación entre el suelo y la cabina. Bev es de las mejores operadoras con las que he trabajado, y aun así no puede ver a través de cuatro pisos de acero. Como persona competente, me aseguro de que la voz correcta esté lista antes de que se mueva el gancho.',
        sb: { visual: 'Foto: señalero con todo su equipo de protección, en la línea de vista del operador, con la grúa atrás.', search: 'crane signal person hand signals', build: 'Rise: Banner. Escenas de Storyline incrustadas abajo.' } },

      { type: 'scenario', id: 'm5-open', title: 'Decide primero: la viga de Nico en el Nivel 4',
        intro: 'Lote este, 7:20 a. m. Bev está izando una viga de techo W12×26. Nico espera para conectarla en el Nivel 4, del otro lado de la estructura. Tú eres Tasha, la persona competente en este izaje.',
        start: 'q',
        narration: 'Decide primero. Nico espera en el Nivel 4, del otro lado de la estructura, lejos de Bev. Ray está en el suelo cerca de la grúa. Tú eres la persona competente. ¿Qué organizas antes de que se mueva el gancho?',
        sb: { visual: 'Arte: grúa en el lote este, viga subiendo; Nico en el N4 detrás de las columnas, fuera de la vista de la cabina.', search: 'ironworker connector steel beam crane', build: 'Storyline: una diapositiva de decisión, tres opciones → capa de retroalimentación por opción → continuar. Variable M5_Open.' },
        nodes: {
          q: { speaker: 'ray', text: '“Bev puede ver la viga cuando sube. Nico le grita cuando esté cerca. Siempre lo hemos hecho así.” Cuando la viga pasa el Nivel 3, queda detrás de la estructura, fuera de la vista de Bev.',
            choices: [
              { text: 'Poner a Andre donde Bev lo vea y él vea el punto de aterrizaje, o con un radio probado. Primero revisar que su documentación esté en la obra.', next: 'good', tone: 'good',
                fb: 'Correcto. El punto de aterrizaje no está a plena vista de Bev, así que se requiere un señalero. Tú confirmas los papeles; no lo evalúas.', cite: '1926.1419(a)(1) · 1926.1428(a)(3)' },
              { text: 'Dejar que Nico mismo le haga señas desde el Nivel 4.', next: 'ok', tone: 'ok',
                fb: 'Solo si Nico es señalero calificado con su documentación en la obra, y Bev de verdad lo puede ver. Detrás de las columnas, no puede.', cite: '1926.1419(a) · 1926.1428(a)' },
              { text: 'Ray tiene razón. Bev lleva 24 años en esto. Lo va a sentir.', next: 'bad', tone: 'bad',
                fb: 'La experiencia no ve a través del acero. Cuando la carga o su punto de aterrizaje no está a plena vista del operador, se requiere un señalero.', cite: '1926.1419(a)(1)' }
            ] },
          good: { end: true, outcome: 'good', title: 'Una sola voz, a la vista',
            text: 'La documentación de Andre está en la carpeta de la obra y menciona radio. Él sube, prueba el radio con Bev en el canal dedicado y guía la viga. Nico nunca tiene que gritar.', cite: '1926.1420' },
          ok: { end: true, outcome: 'ok', title: 'Casi, pero revisa dos cosas',
            text: '¿Está en la obra la documentación de señalero de Nico? ¿Bev puede ver sus manos desde la cabina? Si alguna respuesta es no, usa a Andre o un radio.', cite: '1926.1428(a)(3)' },
          bad: { end: true, outcome: 'bad', title: 'Izaje a ciegas',
            text: 'La viga se balancea contra una columna en el Nivel 4 y Nico no tiene a dónde moverse. Gritar no es un sistema de señales. Lo paro y primero pongo a un señalero en su lugar.', cite: '1926.1419(a)(1)' }
        } },

      { type: 'text', heading: 'Tres casos en que necesitas un señalero',
        body: ['1. El <b>punto de operación</b> (el recorrido de la carga, o el área cerca o donde aterriza) no está a plena vista del operador.',
          '2. La grúa se está <b>desplazando</b> y la vista en la dirección de desplazamiento está bloqueada.',
          '3. El operador o la persona que maneja la carga dice que hace falta uno por razones de <b>seguridad propias de la obra</b>.'],
        narration: 'Hay tres casos. La carga o su punto de aterrizaje no está a plena vista del operador. La grúa se está desplazando y no ve hacia dónde va. O el operador o la persona que maneja la carga dice que necesitamos uno. Con uno solo basta, y yo reviso los tres cuando planeo el izaje.',
        sb: { visual: 'Tres íconos: ojo con una pared, grúa con el camino bloqueado, mano levantada.', search: 'crane operator view obstructed', build: 'Rise: Bloque de texto con lista numerada. Citar 1926.1419(a)(1)–(3).' } },

      { type: 'sort', id: 'm5-need-sort', title: '¿Se requiere señalero?',
        prompt: 'Estás planeando los izajes de hoy en Riverside. Clasifica cada uno.',
        buckets: [{ id: 'yes', label: 'Se requiere señalero' }, { id: 'no', label: 'La regla no lo exige' }],
        items: [
          { text: 'Panel de muro cortina que aterriza en el Nivel 3, dentro del borde de la losa, detrás de la estructura vista desde la cabina', bucket: 'yes', fb: 'El punto de aterrizaje no está a plena vista de Bev.' },
          { text: 'Grúa que cruza el lote con la vista bloqueada por un tráiler de material', bucket: 'yes', fb: 'Se desplaza con la vista bloqueada en la dirección de desplazamiento.' },
          { text: 'Atado de varilla que se coloca en el suelo a 40 pies frente a la cabina, con vista despejada y nadie cerca', bucket: 'no', fb: 'Plena vista de la carga y del punto de aterrizaje. Bev igual puede pedir un señalero cuando quiera.' },
          { text: 'Bev dice que por las ráfagas de viento y la gente en la entrada quiere un señalero', bucket: 'yes', fb: 'La operadora lo pidió por seguridad propia de la obra. Con eso basta.' },
          { text: 'Dee, en el cabo guía, dice que no ve el punto de aterrizaje y quiere que alguien lo guíe', bucket: 'yes', fb: 'La persona que maneja la carga también puede pedir uno.' }
        ],
        narration: 'Clasifica estos cinco izajes. La mayoría necesita señalero por regla. Uno no, aunque Bev igual podría pedirlo.',
        sb: { visual: 'Dos categorías; cinco fichas de texto.', search: 'crane lift construction site', build: 'Storyline: arrastrar y soltar, 5 elementos, 2 destinos; capa de retroalimentación por cada uno. Citar 1926.1419(a)(1)–(3) en cada uno.' } },

      { type: 'callout', variant: 'receipt', title: 'Tu revisión: la documentación, no un examen',
        body: 'Yo no evalúo ni califico señaleros. Eso lo hace un evaluador calificado. Mi revisión es sencilla: antes de que alguien dé señales, su documentación está <b>en la obra</b> y menciona el <b>tipo de señales</b> para el que está calificado, como manuales o por radio. Tipo equivocado o sin papeles, no da señales.',
        cite: '1926.1428(a)',
        narration: 'Un punto sobre la calificación. Yo no les hago examen a los señaleros. Eso le toca a un evaluador calificado. Lo que yo reviso es que su documentación esté en la obra y mencione el tipo de señales que vamos a usar hoy. Sin papeles, o con el tipo equivocado, no dan señales en mi izaje.' },

      { type: 'mcq', id: 'm5-mcq-who', question: 'Nico es un buen conector, pero no tiene documentación de señalero en la obra. Se ofrece a darle señales a Bev en el izaje del Nivel 4. ¿Qué decides?',
        options: [
          { text: 'Está bien, si Bev está de acuerdo.', correct: false, fb: 'Estar de acuerdo no reemplaza la calificación.' },
          { text: 'No. Usa a Andre, que tiene su documentación en la obra y menciona las señales que vamos a usar. Nico igual puede dar la parada.', correct: true, fb: 'Correcto. Primero los papeles en la obra, después las señales. Cualquiera puede dar la parada.' },
          { text: 'Está bien, después de verlo dar unas cuantas señales.', correct: false, fb: 'Tú no eres su evaluador. Mejor revisa la documentación.' }
        ],
        explain: 'Antes de que alguien dé señales, el empleador se asegura de que esté calificado, con la documentación disponible en la obra que menciona cada tipo de señales. Cualquiera puede dar la parada.',
        cite: '1926.1428(a)',
        narration: 'Repaso rápido. Nico quiere dar señales. ¿Qué le dices?' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm5-l2', title: 'El método estándar', minutes: 8, blocks: [
      { type: 'callout', variant: 'receipt', title: 'El método estándar y la tabla',
        body: 'Las señales manuales para grúas son el <b>método estándar</b>: las 19 señales del Apéndice A. Se permite otra señal solo cuando el método estándar no funciona o no cubre la operación, y se acuerda antes del izaje. La tabla se publica en la grúa o cerca del trabajo.',
        cite: '1926.1419(c) · 1926.1422 · Appendix A',
        narration: 'Las señales manuales son el método estándar, las diecinueve del Apéndice A. Solo usas otra señal cuando las estándar no sirven para el trabajo, y todos la acuerdan antes del izaje. Y la tabla se publica en la grúa o cerca del trabajo. Yo reviso que esté ahí.' },

      { type: 'text', heading: 'Léelas desde la cabina de Bev',
        body: 'Necesito conocerlas lo suficiente para detectar una equivocada. Las buenas señales son grandes, claras y se sostienen el tiempo suficiente para leerlas, contra un fondo sencillo. Toda dirección es desde el punto de vista de <b>Bev</b>: "girar a la izquierda" es a la izquierda de ella. <cite>1926.1419(k)</cite>',
        narration: 'Yo no soy quien da las señales, pero tengo que conocerlas lo suficiente para agarrar una equivocada. Grandes, claras, sostenidas el tiempo suficiente para leerlas. Y toda dirección es desde la cabina del operador. Girar a la izquierda es a la izquierda de Bev, no a la tuya.',
        sb: { visual: 'Andre de frente a la cabina, con el brazo extendido, grúa al fondo.', search: 'crane hand signals construction', build: 'Rise: Texto + imagen.' } },

      { type: 'video', media: 'vid_m5_signals',
        watchFor: 'Cuánto tiempo se sostiene cada señal, y dónde se para el señalero con respecto a la cabina.',
        narration: 'Un video corto sobre las señales manuales para grúas. Fíjate cuánto tiempo se sostiene cada señal y dónde se para el señalero.' },

      { type: 'signals', id: 'm5-sig-identify', mode: 'identify', title: 'Nómbralas: las 19 señales',
        intro: 'Aquí está cada señal del Apéndice A. Nombra cada una. Algunas, como desplazar con orugas y desplazar el carro, no van a salir con nuestra grúa hidráulica de llantas.',
        rounds: [
          { signal: 'stop' }, { signal: 'emergency-stop' }, { signal: 'hoist' }, { signal: 'lower' },
          { signal: 'move-slowly' }, { signal: 'dog-everything' }, { signal: 'swing' }, { signal: 'raise-boom' },
          { signal: 'lower-boom' }, { signal: 'raise-boom-lower-load' }, { signal: 'lower-boom-raise-load' },
          { signal: 'main-hoist' }, { signal: 'whipline' }, { signal: 'extend-boom' }, { signal: 'retract-boom' },
          { signal: 'travel' }, { signal: 'travel-both-tracks' }, { signal: 'travel-one-track' }, { signal: 'trolley-travel' }
        ],
        explain: 'Parar es un brazo; Parada de emergencia son los dos brazos. Mismo movimiento, palma hacia abajo, de un lado a otro.',
        narration: 'Las diecinueve señales. Mira cada figura y nómbrala. Fíjate en un brazo contra dos brazos en las paradas.',
        sb: { visual: 'Figuras sig-*.svg (Andre con todo su equipo de protección), 4 opciones de nombre por ronda.', search: 'crane hand signal chart', build: 'Storyline: 19 diapositivas, figura + 4 botones de opción; las capas de correcto/incorrecto muestran la descripción del Apéndice A. Variable M5_SigScore.' } },

      { type: 'signals', id: 'm5-sig-perform', mode: 'perform', title: '¿Qué señal debe dar Andre?',
        intro: 'Lee la situación. Toca la señal o las señales que Andre le debe dar a Bev, en orden. Si da otra cosa, tú la detectarías.',
        rounds: [
          { signals: ['move-slowly', 'hoist'], prompt: 'La unidad de techo (RTU) acaba de salir del tráiler. Súbela, <b>despacio</b>, para revisar el balance.' },
          { signals: ['emergency-stop'], prompt: 'Un ayudante acaba de pasar por debajo de la carga. Paren todo, ya.' },
          { signals: ['main-hoist', 'lower'], prompt: 'Bev estaba en el malacate auxiliar. Ahora la viga del gancho principal baja hacia Nico.' },
          { signals: ['swing'], prompt: 'El panel de muro cortina tiene que moverse hacia el edificio, a la derecha de Bev.' },
          { signals: ['stop'], prompt: 'La viga está a la altura de Nico. Detén el izaje.' }
        ],
        explain: 'El orden importa: primero se escoge el malacate o la velocidad, después el movimiento.',
        narration: 'Cinco situaciones. Toca lo que Andre debe dar, en orden. Algunas llevan dos señales, como mover despacio y luego izar.',
        sb: { visual: 'Texto de la situación + 4–6 fichas de figuras.', search: 'crane signal person', build: 'Storyline: 5 diapositivas; el participante hace clic en las fichas en orden (variable de secuencia); la retroalimentación muestra la secuencia correcta con las descripciones del Apéndice A.' } },

      { type: 'callout', variant: 'warning', title: 'Parar, Parada de emergencia y la parada de cualquiera',
        body: '<b>Un brazo</b>, palma hacia abajo, de un lado a otro, es Parar. <b>Los dos brazos</b> es Parada de emergencia. Cualquiera en la obra que vea un problema de seguridad da una, y Bev la obedece. Se lo digo a cada miembro de la cuadrilla en la reunión antes del izaje.',
        cite: 'Appendix A · 1926.1419(j) · 1926.1417(y)',
        narration: 'Parar es un brazo. Parada de emergencia son los dos brazos. Cualquiera que vea un problema puede dar cualquiera de las dos, y Bev la va a obedecer. Lo digo en voz alta en cada reunión antes del izaje.' },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo: ¿está publicada la tabla?',
        body: 'Camina hoy hasta la grúa. ¿Está la tabla de señales manuales en la máquina, o publicada donde se hace el izaje? Si no, imprime la de este módulo y ponla.',
        narration: 'Revisión en campo. ¿Está la tabla de señales manuales en la grúa o publicada cerca del trabajo? Si no está, imprime la de este módulo y ponla.' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm5-l3', title: 'Radio, voz y una sola voz', minutes: 7, blocks: [
      { type: 'quote', speaker: 'bev', mood: 'serious',
        text: 'Denme una sola voz, en un solo canal, en el mismo orden cada vez. Si oigo dos voces, paro. Si hay silencio en el radio, paro.',
        narration: 'Aquí está Bev en la reunión antes del izaje de las seis cuarenta y cinco.' },

      { type: 'accordion', items: [
        { title: 'Una sola voz a la vez', body: 'Solo una persona le da señales a la grúa a la vez. La única excepción: cualquiera puede dar la parada. Yo nombro al señalero en voz alta. <cite>1926.1419(h)</cite>' },
        { title: 'Radio: tres obligaciones', body: 'Prueba los radios en la obra antes del izaje. Usa un canal dedicado. El operador recibe con manos libres. <cite>1926.1420</cite>' },
        { title: 'Señales de voz: primero se acuerdan', body: 'Antes del izaje, el operador, el señalero y el director del izaje acuerdan las señales de voz. Se vuelven a acordar si llega alguien nuevo, cambia una señal o las señales confunden. <cite>1926.1421(a)</cite>' },
        { title: 'Cada señal de voz, en orden', body: '1. Función y dirección ("subir la carga"). 2. Distancia y/o velocidad ("diez pies, despacio"). 3. Función y parada ("izar, parar"). ¿Dos grúas? Nombra primero la grúa. <cite>1926.1421(b)</cite> <cite>1926.1419(m)</cite>' }
      ],
        narration: 'Esto es lo que organizo y lo que escucho. Una sola voz a la vez. Radios probados en la obra, un canal dedicado y el operador con manos libres. Señales de voz acordadas antes del izaje. Y cada llamada en el mismo orden: función y dirección, luego distancia o velocidad, luego función y parada.',
        sb: { visual: 'Acordeón; ícono de radio.', search: 'crane radio communication', build: 'Rise: Acordeón (4).' } },

      { type: 'sequence', id: 'm5-voice-seq', title: 'Pon en orden la llamada de radio de Andre',
        prompt: 'Andre está bajando el panel de muro cortina los últimos pies hasta el Nivel 3. La de Bev es una de dos grúas en la obra. Ordena la llamada que deberías oír.',
        items: [
          '“Grúa uno.”',
          '“Bajar la carga.”',
          '“Cinco pies, despacio.”',
          '“Dos pies… un pie…”',
          '“Bajar la carga, parar.”'
        ],
        fb: 'Nombra la grúa si hay más de una, luego función y dirección, luego distancia o velocidad, luego función y parada.',
        narration: 'Pon en orden la llamada de radio de Andre. Si en tu izaje sale revuelta, hay que volver a dar las instrucciones.',
        sb: { visual: 'Cinco tiras con llamadas de radio para arrastrar en orden.', search: 'crane radio', build: 'Storyline: arrastrar en secuencia; Revisar muestra el orden. Citar 1926.1421(b), 1926.1419(m).' } },

      { type: 'callout', variant: 'receipt', title: 'Pérdida de comunicación = parar',
        body: 'Si el radio se corta o Bev pierde de vista al señalero, ella para de forma segura. Todo sigue parado hasta que vuelve la comunicación y se da y se entiende una señal correcta. Yo planeo dónde se para Andre y me aseguro de que haya una batería de repuesto.',
        cite: '1926.1419(f)',
        narration: 'Si se pierde la comunicación, el operador para de forma segura. Nada se mueve hasta que vuelvan a comunicarse y se entienda una señal correcta. Yo planeo dónde se para el señalero y me aseguro de que haya una batería de repuesto.' },

      { type: 'scenario', id: 'm5-mixup', title: 'Confusión de señales: el izaje del muro cortina',
        intro: 'El panel 3-14 viene llegando al Nivel 3. Andre es el señalero designado en la losa. Ray está en el suelo junto al tráiler. Tú eres Tasha, la persona competente.',
        start: 'a',
        narration: 'Confusión de señales. Andre es el señalero de este izaje. Ray está en el suelo y está por ponerse a ayudar. Tú eres la persona competente. Arréglalo.',
        sb: { visual: 'Tarjetas del escenario: Andre en el borde de la losa del N3 con radio; Ray en el suelo haciendo señas; Tasha junto a la grúa; Bev en la cabina.', search: 'curtain wall panel crane installation', build: 'Storyline: ramificado, 2 puntos de decisión, 3 finales. Variable M5_MixUp.' },
        nodes: {
          a: { speaker: 'bev', text: 'Por el radio Andre dice “bajar la carga, despacio.” Al mismo tiempo Ray, abajo, da una señal grande de “girar” hacia el edificio. Bev para todo. “¿Quién tiene esta carga?”',
            choices: [
              { text: 'Me meto al radio: “Andre tiene la carga. Ray, baja las manos. Bev, espera a Andre.” Luego, un repaso de instrucciones de 60 segundos.', next: 'b', tone: 'good',
                fb: 'Un solo señalero a la vez. Bev hizo exactamente lo correcto al parar cuando recibió dos.', cite: '1926.1419(h) · 1926.1419(g)' },
              { text: 'Dejar que Ray siga desde aquí. Él ve mejor el tráiler.', next: 'swap', tone: 'ok',
                fb: 'Cambiar a media maniobra sin volver a dar instrucciones es como se repiten las confusiones. ¿Ray puede ver el punto de aterrizaje en el Nivel 3? ¿Está su documentación en la obra?', cite: '1926.1419(h) · 1926.1428(a)' },
              { text: 'Decirle a Bev que siga la señal que sea más segura.', next: 'bad', tone: 'bad',
                fb: 'Acabas de pedirle al operador que adivine. Una sola voz. Siempre.', cite: '1926.1419(h)' }
            ] },
          b: { speaker: 'ray', text: '“Nomás estaba ayudando. El panel se iba hacia la columna.”',
            choices: [
              { text: '“Entonces eso es una parada, Ray. Cualquiera la puede parar. Dala como parada, no como giro.”', next: 'good', tone: 'good',
                fb: 'Exacto. Cualquiera que vea un problema da Parar o Parada de emergencia. Dirigir la carga sigue siendo trabajo de una sola persona.', cite: '1926.1419(j) · 1926.1417(y)' },
              { text: '“Está bien, nomás no lo vuelvas a hacer.”', next: 'ok2', tone: 'ok',
                fb: 'La preocupación de Ray era real. Dile qué hacer con ella.' }
            ] },
          swap: { end: true, outcome: 'ok', title: 'Funcionó, apenas',
            text: 'Ray lo guía, pero no puede ver el borde de la losa. El panel golpea la cimbra del borde. La próxima vez: un solo señalero designado que pueda ver el punto de aterrizaje, y un repaso de instrucciones antes de cualquier cambio.', cite: '1926.1419(h)' },
          good: { end: true, outcome: 'good', title: 'Una sola voz, y todos tienen la parada',
            text: 'El repaso toma un minuto. Andre coloca el panel. Ahora Ray sabe que lo suyo es la señal de parar, no una dirección. Bev dice: “Así me gusta.”', cite: '1926.1419(h) · 1926.1419(j)' },
          ok2: { end: true, outcome: 'ok', title: 'Panel colocado, lección a medias',
            text: 'El izaje se termina, pero Ray todavía cree que ayudar es dar señales. Lo agarro en el almuerzo: si ves un problema, da la parada. Las direcciones las da el señalero.', cite: '1926.1419(j)' },
          bad: { end: true, outcome: 'bad', title: 'Dos voces, una carga',
            text: 'Bev se niega a adivinar, como debe ser. El izaje se queda parado mientras todos discuten. Lo organizo bien: un solo señalero designado, y todos los demás tienen la parada.', cite: '1926.1419(h)' }
        } },

      { type: 'callout', variant: 'monday', title: 'Para el lunes: publica la tabla, nombra la voz',
        body: 'Imprime la tabla de señales manuales y publícala en la grúa o cerca del trabajo. Revisa que la documentación del señalero esté en la obra. En la reunión antes del izaje, nombra al señalero en voz alta, prueba los radios con el operador y recuérdales a todos que todos tienen la parada.',
        narration: 'Para el lunes. Publica la tabla. Revisa que los papeles del señalero estén en la obra. Nómbralo en voz alta en la reunión antes del izaje, prueba los radios y recuérdales a todos que todos tienen la parada.' },

      { type: 'download', title: 'Tabla de señales manuales', desc: 'Las 19 señales del método estándar, con Parar y Parada de emergencia arriba.',
        file: 'jobaids/hand-signal-chart.html', pdf: 'jobaids/pdf/hand-signal-chart.pdf' }
    ] }
  ],

  kc: { title: 'Repaso de conocimientos', questions: [
    { question: 'Estás planeando el izaje del muro cortina. Los paneles aterrizan en el Nivel 3 detrás de la estructura, fuera de la plena vista de Bev. ¿Qué organizas?', options: [
      { text: 'Un señalero calificado (señales manuales a la vista de Bev, o por radio)', correct: true, fb: 'Correcto: el punto de operación no está a plena vista del operador.' },
      { text: 'Nada, si Bev ya ha hecho ese izaje antes', correct: false, fb: 'La experiencia no reemplaza la vista del punto de aterrizaje.' },
      { text: 'Un segundo operador en la cabina', correct: false, fb: 'Eso no le da a nadie la vista del punto de aterrizaje.' }
    ], explain: 'Se requiere un señalero cuando el punto de operación no está a plena vista del operador.', cite: '1926.1419(a)(1)' },
    { question: 'Llega un señalero nuevo para el izaje de la RTU, que se va a hacer por radio. Como persona competente, ¿qué revisas?', options: [
      { text: 'Hacerlo pasar tú mismo por las 19 señales antes del izaje', correct: false, fb: 'Evaluar señaleros es trabajo de un evaluador calificado, no tuyo.' },
      { text: 'Confirmar que su documentación de calificación está en la obra y menciona señales por radio', correct: true, fb: 'Correcto. Documentación en la obra, con el tipo de señales.' },
      { text: 'Preguntarle a Bev si se siente cómoda con él', correct: false, fb: 'Sentirse cómodo no reemplaza la calificación.' }
    ], explain: 'El empleador mantiene la documentación del señalero disponible en la obra, con cada tipo de señales para el que está calificado.', cite: '1926.1428(a)(3)' },
    { question: 'A media maniobra, el radio de Andre se muere. ¿Qué debe pasar?', options: [
      { text: 'Bev termina el movimiento que estaba haciendo', correct: false, fb: 'No. Ella para.' },
      { text: 'Bev para de forma segura hasta que vuelve la comunicación y se da y se entiende una señal correcta', correct: true, fb: 'Correcto.' },
      { text: 'El que esté más cerca se cambia a señales manuales', correct: false, fb: 'Solo un señalero calificado que ella pueda ver, después de que se restablezca la comunicación.' }
    ], explain: 'Perder la comunicación significa una parada segura hasta que se restablezca la comunicación y se dé y se entienda una señal correcta.', cite: '1926.1419(f)' },
    { question: 'Ray ve que el panel se va hacia una columna mientras Andre da las señales. ¿Qué esperas que haga Ray?', options: [
      { text: 'Dar una señal de girar para desviarlo', correct: false, fb: 'Solo una persona da direcciones.' },
      { text: 'Dar Parar (o Parada de emergencia)', correct: true, fb: 'Correcto. Cualquiera puede pararlo, y Bev obedece.' },
      { text: 'Nada, es el izaje de Andre', correct: false, fb: 'Cualquiera que vea un problema de seguridad debe avisar con una parada.' }
    ], explain: 'Solo una persona da señales a la vez, pero cualquiera que vea un problema de seguridad da Parar o Parada de emergencia, y el operador obedece.', cite: '1926.1419(h) · 1926.1419(j) · 1926.1417(y)' }
  ] }
});
