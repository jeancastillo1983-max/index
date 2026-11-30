/* ==========================================================================
   Módulo 6 — Manejo y posicionamiento: volcadura, aplastamiento y atrapamiento (35 min)
   Voz: Tasha (líder de cuadrilla, supervisora de MEWP en la obra), primera persona, de colega a colega.
   Hilo: Dee y el ducto (casi accidente en el atrio; la protección secundaria lo detiene).
   ========================================================================== */
COURSE.addModule({
  id: 'm6', num: 6, title: 'Manejo y posicionamiento: volcadura, aplastamiento y atrapamiento', minutes: 35,
  build: 'Storyline',
  tagline: 'Mira arriba antes de subir. Mira abajo antes de manejar.',
  hero: 'img_m6_hero',
  objectives: [
    'Manejar una MEWP con seguridad: traslado en posición recogida, traslado elevado solo donde la máquina está diseñada para eso y el piso lo permite, y una ruta despejada y con guía.',
    'Reconocer lo que provoca una volcadura en la ruta: aberturas, bordes de losa, pendientes, banquetas, cables y escombro.',
    'Acercarte a una estructura de arriba sin crear un riesgo de aplastamiento: planea, baja la velocidad, detente antes y mantén el cuerpo dentro de la plataforma.',
    'Explicar qué hace y qué no hace la protección secundaria, y cómo revertir una función si alguien queda atrapado.'
  ],
  citations: ['1926.452(w)(6)', '1926.453(b)(2)(viii)', '1926.453(b)(2)(xii)', '1926.451(g)(1)', '1926.454(a)', 'OSHA Hazard Alert 3842 (scissor lifts)', 'ANSI/SAIA A92.22', 'ANSI/SAIA A92.20 (Group A/B, Type 1/2/3)'],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm6-l1', title: 'Decide primero: Dee y el ducto', minutes: 7, blocks: [
      { type: 'hero', kicker: 'Módulo 6 · Manejo y posicionamiento', title: 'Mira arriba antes de subir',
        text: 'Las volcaduras empiezan en el piso. Los aplastamientos empiezan arriba. Los dos empiezan con un movimiento que se sentía de rutina.',
        media: 'img_m6_hero',
        narration: 'Módulo seis. Las volcaduras empiezan en el piso. Los aplastamientos empiezan arriba. Y los dos empiezan con un movimiento que se sentía completamente de rutina.',
        sb: { visual: 'Foto de encabezado: plataformas de tijera trabajando bajo ductos, en interior.', search: 'scissor lift indoor ductwork construction', build: 'Bloque de encabezado de Rise.' } },

      { type: 'quote', speaker: 'dee', mood: 'worried',
        text: 'Vic necesita colgadores en la bajada del ducto junto a la pared norte. Ya estoy arriba, a doce pies. ¿Puedo manejar hasta allá y subir en el camino?',
        narration: 'Vic necesita colgadores en la bajada del ducto junto a la pared norte. Ya estoy arriba, a doce pies. ¿Puedo manejar hasta allá y subir en el camino?' },

      { type: 'mcq', id: 'm6-decide-drive',
        question: 'La tijera de Dee está clasificada para manejar elevada. La ruta son 40 pies de piso del atrio, con cables y un hueco de cárcamo abierto cerca de la pared norte. ¿Qué le dices?',
        options: [
          { text: 'Adelante. Está clasificada para manejar elevada, y doce pies es poco.', correct: false,
            fb: 'Clasificada para manejar elevada quiere decir en piso firme y nivelado, sin hoyos ni obstáculos, a baja velocidad. Esta ruta tiene cables y un cárcamo abierto. Elevada, un bache chico se vuelve una inclinación grande.' },
          { text: 'Que baje, que camine la ruta, que se resuelvan los cables y el cárcamo, que maneje recogida y luego suba debajo del trabajo.', correct: true,
            fb: 'Correcto. Camínala, despéjala, maneja recogida y luego posiciónate. Cuesta dos minutos y elimina la volcadura y el aplastamiento.' },
          { text: 'Que maneje elevada pero despacio, y que suba al mismo tiempo para llegar lista.', correct: false,
            fb: 'Manejar y subir a la vez divide su atención entre el piso y el ducto. Esa combinación es justo como pasan los aplastamientos por arriba.' }
        ],
        cite: '1926.452(w)(6)(i); OSHA 3842',
        narration: 'Toma la decisión antes de que te cuente qué pasó. La plataforma de Dee está clasificada para manejar elevada. La ruta tiene cables y un hueco de cárcamo. ¿Qué le dices?',
        sb: { visual: 'Croquis del piso del atrio: la plataforma de Dee, la ruta, los cables, el hueco del cárcamo, la bajada del ducto.', search: 'scissor lift driving indoor construction', build: 'Storyline: opción única con capas de retroalimentación; variable M6_Decide (1–3) que se vuelve a mostrar en el resumen del escenario del M6.' } },

      { type: 'dialogue', title: 'Treinta segundos después',
        lines: [
          { speaker: 'vic', text: 'Está bien, Tasha. Estas tijeritas no se voltean.' },
          { speaker: 'tasha', text: 'Se voltean cuando una llanta encuentra un hoyo. Ese cárcamo sigue abierto.' },
          { speaker: 'vic', text: 'Tienes razón. Le pongo una cubierta.' },
          { speaker: 'tasha', text: 'Dee, bájala y camina la ruta conmigo primero.' },
          { speaker: 'dee', text: 'Entendido. Voy bajando.' }
        ],
        narration: 'Está bien, Tasha, estas tijeritas no se voltean. Se voltean cuando una llanta encuentra un hoyo, y ese cárcamo sigue abierto. Tienes razón, le pongo una cubierta. Dee, bájala y camina la ruta conmigo primero. Entendido, voy bajando.',
        sb: { visual: 'Diálogo: avatares de Vic, Tasha y Dee.', search: 'electrician foreman hard hat; apprentice scissor lift', build: 'Diapositiva de diálogo en Storyline, clic para avanzar.' } },

      { type: 'callout', variant: 'receipt', title: 'El comprobante', cite: '1926.452(w)(6)',
        body: 'Las plataformas de tijera son andamios móviles. Para ir arriba mientras se mueve, el piso debe estar a no más de 3 grados de nivel, sin fosas, hoyos ni obstáculos, y el traslado motorizado no puede pasar de 1 pie por segundo, salvo que la máquina esté diseñada y probada para más.',
        narration: 'Las plataformas de tijera se tratan como andamios móviles. Para ir arriba mientras se mueve, el piso debe estar a no más de tres grados de nivel, sin fosas, hoyos ni obstáculos, y el traslado motorizado no puede pasar de un pie por segundo, salvo que la máquina esté diseñada y probada con normas reconocidas de estabilidad.' },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo', input: true,
        body: 'Piensa en la última plataforma que manejaste más de 20 pies. ¿Caminaste la ruta primero, o descubriste lo que había desde la plataforma?',
        narration: 'Piensa en la última plataforma que manejaste más de veinte pies. ¿Caminaste la ruta primero, o descubriste lo que había desde la plataforma? Anótalo. Nadie lo ve más que tú.' },

      { type: 'testout', id: 'm6-testout-travel', title: 'Seguro esto ya lo sabes',
        text: 'La lección 3 cubre las reglas de traslado. Contesta bien las tres y te la puedes saltar.',
        skips: ['m6-l3'],
        questions: [
          { question: 'Antes de que un elevador de pluma se traslade entre áreas de trabajo, la pluma debe estar…', options: [
            { text: 'Bien recogida en su soporte, con los estabilizadores guardados', correct: true, fb: 'Correcto. 1926.453(b)(2)(xii).' },
            { text: 'Levantada solo lo suficiente para librar a los trabajadores de abajo', correct: false, fb: 'No. Pluma recogida y estabilizadores guardados, salvo que la máquina esté diseñada para moverse elevada.' },
            { text: 'Donde el operador prefiera', correct: false, fb: 'No. Recogida y guardada antes de trasladarse.' }] },
          { question: '¿Se puede mover un elevador de pluma con la pluma arriba y un trabajador en la canastilla?', options: [
            { text: 'Nunca', correct: false, fb: 'Casi, pero OSHA lo permite en equipo diseñado específicamente para eso.' },
            { text: 'Solo si el equipo está diseñado específicamente para esa operación', correct: true, fb: 'Correcto. 1926.453(b)(2)(viii), y solo dentro de los límites del fabricante.' },
            { text: 'Sí, a velocidad de caminar', correct: false, fb: 'La velocidad no es la prueba. La máquina tiene que estar diseñada para eso.' }] },
          { question: 'Puedes ir arriba de una plataforma de tijera mientras se mueve solo en una superficie a no más de…', options: [
            { text: '3 grados de nivel, sin fosas, hoyos ni obstáculos', correct: true, fb: 'Correcto. 1926.452(w)(6)(i). Y los límites del fabricante también aplican.' },
            { text: '10 grados de nivel', correct: false, fb: 'Demasiado inclinado. 3 grados, y revisa la clasificación de la propia máquina.' },
            { text: 'Cualquier superficie que las llantas puedan subir', correct: false, fb: 'No. Las llantas suben mucho más de lo que la plataforma puede pasar con gente arriba sin peligro.' }] }
        ],
        narration: 'La lección tres cubre las reglas de traslado. Contesta bien las tres y te la puedes saltar.',
        sb: { visual: 'Tarjeta de prueba con tres preguntas.', search: 'n/a', build: 'Cuestionario en Storyline: 3 de opción múltiple; si todas son correctas, M6_L3_Skip = true y marcar la lección 3 como completa en el menú.' } }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm6-l2', title: 'Encuentra el peligro: el atrio', minutes: 10, blocks: [
      { type: 'text', heading: 'Cinco plataformas, un atrio',
        body: 'Vic tiene cinco tijeras haciendo la instalación MEP bajo los ductos, la tubería principal de rociadores y las vigas. Recórrelo conmigo antes del descanso. Algunas cosas que vas a ver están perfectamente bien.',
        narration: 'Vic tiene cinco plataformas de tijera haciendo la instalación MEP, bajo los ductos, la tubería principal de rociadores y las vigas. Recórrelo conmigo antes del descanso. Algunas cosas que vas a ver están perfectamente bien.' },

      { type: 'hotspot', id: 'm6-hs-atrium', scene: 'atrium', title: 'Encuentra el peligro: el atrio de Riverside',
        intro: 'Toca cada peligro que veas. Dos cosas se ven bien porque están bien. Cuando encuentres seis, o se acabe el tiempo, ordena los tres que pararías primero.',
        timeLimit: 120, minFind: 6, rank: true,
        hazards: ['at-overhead-duct', 'at-climb-rails', 'at-ladder-on-platform', 'at-floor-opening', 'at-drive-debris', 'at-gate-open', 'at-ground-pinch', 'at-overhang-load'],
        narration: 'Toca cada peligro que veas. Dos cosas se ven bien porque están bien. Cuando encuentres seis, o se acabe el tiempo, ordena los tres que pararías primero.',
        sb: { visual: 'Escena ilustrada assets/art/scene-atrium.svg (1600×900). Regiones de content/scenes.js \'atrium\'.', search: 'n/a (custom illustration)',
              build: 'Storyline: una diapositiva, 8 zonas de peligro (opacidad 0) + 2 distractores. Variable M6_HazFound (número). Temporizador de 120 s (suave). Cada zona: estado Encontrado + capa con por qué/solución/cita. Distractor: capa "se ve bien". Cuando M6_HazFound ≥ 6 o termine el tiempo: capa de Ordenar, arrastrar los 3 principales; comparar con la gravedad.' } },

      { type: 'callout', variant: 'note', title: 'Lo que te dice el orden',
        body: 'La mayoría de las cuadrillas pone primero la escalera y el riel intermedio porque se ven mal. Los callados también matan: una mano en las tijeras, una llanta rumbo a un cárcamo abierto, una cabeza a una pulgada del ducto.',
        narration: 'La mayoría de las cuadrillas pone primero la escalera y el riel intermedio, porque se ven mal. Los callados también matan. Una mano en las tijeras. Una llanta rumbo a un cárcamo abierto. Una cabeza a una pulgada del ducto.' },

      { type: 'poll', id: 'm6-poll-path',
        question: 'Sé honesto. ¿Qué tan seguido caminas la ruta antes de manejar una plataforma más de un claro?',
        options: [
          { label: 'Siempre', pct: 18 },
          { label: 'Cuando se ve desordenado', pct: 41 },
          { label: 'Casi nunca, miro desde la plataforma', pct: 33 },
          { label: 'Nunca lo había pensado', pct: 8 }
        ],
        note: 'Resultados de compañeros, preparados para este curso. Mirar desde la plataforma es como las llantas encuentran hoyos. Caminarla toma un minuto.',
        narration: 'Escoge la que sea cierta. Nadie ve tu respuesta.',
        sb: { visual: 'Cuatro botones; las barras se animan después de elegir.', search: 'construction worker scissor lift floor', build: 'Storyline: opción única libre, sin calificación. Resultados fijos 18/41/33/8.' } },

      { type: 'callout', variant: 'warning', title: 'El Grupo A también se voltea',
        body: 'Una tijera es Grupo A: la plataforma se queda dentro de las líneas de volcadura. Eso te protege del alcance, no de una llanta en un hoyo, una banqueta, una pendiente o una ráfaga. La estabilidad también depende del piso.',
        narration: 'Una tijera es Grupo A. La plataforma se queda dentro de las líneas de volcadura. Eso te protege del alcance. No te protege de una llanta en un hoyo, una banqueta, una pendiente o una ráfaga. La estabilidad también depende del piso.' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm6-l3', title: 'Reglas de traslado: recogida, elevada y la ruta', minutes: 8, blocks: [
      { type: 'text', heading: 'Manéjala abajo. Manéjala despejada.',
        body: ['La mayoría de las volcaduras pasan mientras la máquina se mueve. La solución es aburrida y funciona: trasládala recogida, despeja la ruta, usa un guía donde no ves.',
               'El traslado elevado es para reacomodos cortos en buen piso, no para cruzar el edificio.'],
        narration: 'La mayoría de las volcaduras pasan mientras la máquina se mueve. La solución es aburrida, y funciona. Trasládala recogida. Despeja la ruta. Usa un guía donde no ves. El traslado elevado es para reacomodos cortos en buen piso. No es para cruzar el edificio.' },

      { type: 'tabs', items: [
        { title: 'Plataformas de tijera', body: 'Se tratan como andamios móviles. Ir arriba en movimiento solo en piso a no más de 3° de nivel, sin fosas, hoyos ni obstáculos; traslado motorizado ≤ 1 pie/s salvo que esté diseñada y probada para más; nadie en partes fuera de las llantas. Avisa a todos en la plataforma antes de moverla. <cite>1926.452(w)(6), (w)(10)</cite>' },
        { title: 'Elevadores de pluma', body: 'Pluma recogida y estabilizadores guardados antes del traslado. No moverla con la pluma arriba y gente en la canastilla salvo que la máquina esté diseñada específicamente para eso. Frenos puestos; calzas en pendiente cuando se puedan poner sin peligro. <cite>1926.453(b)(2)(vii), (viii), (xii)</cite>' },
        { title: 'El tipo de tu máquina', body: 'El Tipo 1 se traslada solo recogido. El Tipo 2 se traslada elevado, controlado desde el chasis. El Tipo 3 se traslada elevado, controlado desde la plataforma. La calcomanía y el manual fijan los límites de pendiente, velocidad y altura. <cite>ANSI/SAIA A92.20</cite>' }
      ],
        narration: 'Tres pestañas. Las reglas de la tijera vienen de la norma de andamios móviles. Las reglas de la pluma vienen de la norma de plataformas elevadoras. Y el tipo de tu máquina, más sus calcomanías y su manual, fijan los límites reales.',
        sb: { visual: 'Tres pestañas con íconos pequeños: tijera, pluma, calcomanía.', search: 'scissor lift; boom lift; machine decal', build: 'Bloque de pestañas de Rise.' } },

      { type: 'process', title: 'Antes de manejar más de un claro', steps: [
        { title: 'Camínala', body: 'Camina la ruta a pie. Busca aberturas, bordes de losa, rampas, banquetas, partes blandas, cables, escombro y lo que haya arriba.' },
        { title: 'Arréglala', body: 'Cubre o pon barricada en las aberturas. Cuelga o puentea los cables. Barre el escombro. Si no puedes arreglar el piso, cambia la ruta.' },
        { title: 'Bájala', body: 'Plataforma recogida (pluma en su soporte) para cualquier distancia real. Puerta cerrada con seguro, todos avisados antes de moverla.' },
        { title: 'Guíala', body: 'Un guía donde no ves las llantas ni lo de arriba. Mira hacia donde vas; ten claro cuál es adelante en los controles.' },
        { title: 'Asiéntala', body: 'Piso firme y nivelado en el trabajo. Frenos puestos. Luego sube.' }
      ],
        narration: 'Antes de manejar más de un claro. Camínala. Arréglala. Bájala. Guíala. Asiéntala. Luego sube.',
        sb: { visual: 'Proceso de cinco pasos con íconos: botas, escoba, flecha abajo, guía, nivel.', search: 'construction spotter cones', build: 'Bloque de proceso de Rise.' } },

      { type: 'cards', title: 'Mito o verdad de campo: traslado', mode: 'myth', cards: [
        { front: '"Las protecciones contra baches la detienen si caigo en una abertura."', back: 'Mito. La protección contra baches es para desniveles chicos. No salva una llanta que cae en un cárcamo o por el borde de una losa. Cubre la abertura.', verdict: 'myth', cite: 'Manufacturer manual' },
        { front: '"Si la máquina me deja manejar elevado, está bien en cualquier lugar."', back: 'Mito. Solo en piso firme y nivelado, sin hoyos ni obstáculos, dentro de los límites de la máquina.', verdict: 'myth', cite: '1926.452(w)(6)(i)' },
        { front: '"Revisa cuál es adelante antes de empujar la palanca."', back: 'Verdad de campo. Con una pluma girada o una tijera estacionada al revés, adelante en la palanca puede ser atrás para ti. Revisa las flechas del chasis.', verdict: 'truth' },
        { front: '"Una tijera del Grupo A no se puede voltear."', back: 'Mito. Hoyos, banquetas, pendientes, viento y sobrecarga voltean tijeras cada año.', verdict: 'myth', cite: 'OSHA 3842' }
      ],
        narration: 'Cuatro rápidas. Voltea cada tarjeta y decide: mito o verdad de campo.',
        sb: { visual: 'Cuatro tarjetas que se voltean, sello de mito / verdad de campo.', search: 'n/a', build: 'Tarjetas de Rise (frente/reverso) o estados de volteo en Storyline.' } },

      { type: 'mcq', id: 'm6-l3-cords',
        question: 'Dee tiene que cruzar un manojo de cables de corriente temporal para llegar a la bajada del ducto. ¿Cuál es la mejor jugada?',
        options: [
          { text: 'Bajar la plataforma, puentear o colgar los cables y cruzar recogida', correct: true, fb: 'Correcto. Arregla el piso y luego maneja abajo. Los cables bajo una llanta inclinan el chasis y se aplastan.' },
          { text: 'Cruzar elevada a baja velocidad', correct: false, fb: 'Un manojo de cables es un obstáculo. Elevada, el brinco se multiplica en la plataforma.' },
          { text: 'Que Vic levante los cables mientras ella pasa por debajo', correct: false, fb: 'Ahora Vic está junto a una máquina en movimiento, en la zona de aplastamiento. Primero cuelga o puentea los cables.' }
        ],
        cite: '1926.452(w)(6)(i)',
        narration: 'Una decisión más. Dee tiene que cruzar un manojo de cables de corriente temporal. ¿Cuál es la mejor jugada?' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm6-l4', title: 'Aplastamiento, atrapamiento y protección secundaria', minutes: 10, blocks: [
      { type: 'text', heading: 'El aplastamiento que no se ve peligroso',
        body: 'Vas subiendo hacia un ducto. Te recargas en el barandal para ver el espacio. Ahora tu pecho está sobre los controles. La plataforma sigue haciendo lo que tu cuerpo le dice. Eso es atrapamiento, y pasa en segundos.',
        narration: 'Vas subiendo hacia un ducto. Te recargas en el barandal para ver el espacio. Ahora tu pecho está sobre los controles, y la plataforma sigue haciendo lo que tu cuerpo le dice. Eso es atrapamiento. Pasa en segundos.' },

      { type: 'labeled', src: 'assets/art/m6-crush-zones.svg', alt: 'Plataforma de tijera bajo una viga de acero y un ducto; el operador inclinado sobre la caja de controles con una barra sensora de presión; zonas de aplastamiento sombreadas arriba y alrededor de las tijeras.',
        markers: [
          { x: 72, y: 18, title: 'Estructura de arriba', body: 'Vigas, ductos, viguetas, cabezales de puerta, tubería principal de rociadores. Planea el acercamiento en la evaluación de riesgos antes de subir.' },
          { x: 38, y: 32, title: 'Zona de aplastamiento de arriba', body: 'El espacio entre el riel superior y la estructura. Tu cabeza y tus manos quedan ahí cuando te asomas a ver.' },
          { x: 64, y: 22, title: 'Controles + protección secundaria', body: 'Una barra de presión o un sensor sobre los controles puede cortar la función si tu cuerpo es empujado contra ellos. No todas las máquinas lo tienen.' },
          { x: 50, y: 64, title: 'Las tijeras', body: 'Los brazos se cierran como cizalla cuando la plataforma baja. Nadie mete la mano.' },
          { x: 22, y: 84, title: 'Zona de piso', body: 'Pon conos alrededor de la base. La gente a pie se queda lejos del chasis mientras se mueve o baja.' }
        ],
        narration: 'Toca cada marcador. La estructura de arriba, la zona de aplastamiento, los controles y la protección secundaria, las tijeras y la zona de piso.',
        sb: { visual: 'assets/art/m6-crush-zones.svg (800×500) con cinco marcadores.', search: 'n/a (custom illustration)', build: 'Gráfico etiquetado de Rise, 5 marcadores.' } },

      { type: 'callout', variant: 'tip', title: 'Qué es la protección secundaria, y qué no es',
        body: 'Algunas MEWP traen una barra sensora de presión, un sensor de proximidad o una barrera física alrededor de los controles. Puede parar la función y sonar una alarma. ANSI no la exige en todas las máquinas. Tu evaluación de riesgos decide si el trabajo la necesita. Es un respaldo, no un plan.',
        cite: 'ANSI/SAIA A92.22',
        narration: 'Algunas MEWP traen una barra sensora de presión, un sensor de proximidad o una barrera física alrededor de los controles. Puede parar la función y sonar una alarma. ANSI no la exige en todas las máquinas. Tu evaluación de riesgos decide si el trabajo la necesita. Es un respaldo, no un plan.' },

      { type: 'scenario', id: 'm6-duct', title: 'Escenario: eres Dee, debajo del ducto',
        intro: 'Atrio, 9:10 a. m. Eres Dee. Vic necesita cuatro colgadores en la bajada del ducto junto a la pared norte. Tu plataforma tiene la barra de presión sobre los controles. Toma las decisiones.',
        start: 'n0',
        nodes: {
          n0: { speaker: 'dee', text: 'Estoy a doce pies, a cuarenta pies de la bajada del ducto. Tasha y Vic acaban de cubrir el cárcamo. ¿Cómo llego allá?',
            choices: [
              { text: 'Bajar a posición recogida, revisar que la ruta esté despejada, manejar hasta allá y luego subir.', next: 'n1', tone: 'good', fb: 'Correcto. Abajo y despejado para moverte.', cite: '1926.452(w)(6)' },
              { text: 'Quedarme a doce pies y manejar despacio. Está clasificada para eso y el piso ya está despejado.', next: 'n1', tone: 'ok', fb: 'Se permite si el piso de verdad está nivelado y despejado y te quedas dentro de los límites de la máquina. Recogida sigue siendo más segura para 40 pies.', cite: '1926.452(w)(6)(i)' },
              { text: 'Manejar y subir al mismo tiempo para llegar lista para trabajar.', next: 'nRush', tone: 'bad', fb: 'Dos movimientos, dos lugares a dónde ver. Tus ojos no pueden estar en el piso y en el ducto a la vez.' }
            ] },
          nRush: { speaker: 'dee', text: 'Vas avanzando y subiendo. Miras un cable abajo y luego otra vez arriba. El ducto está a dos pies de tu casco y se acerca.',
            choices: [
              { text: 'Suelto los controles. Todo se detiene.', next: 'n2', tone: 'ok', fb: 'Buena salvada. Primero suelta, después piensa. Ahora hazlo bien desde aquí.', cite: 'Manufacturer manual' },
              { text: 'Sigo empujando la palanca un segundo más. Ya casi llego.', next: 'endBad', tone: 'bad', fb: '"Ya casi llego" es como el espacio se cierra sobre ti.' }
            ] },
          n1: { speaker: 'dee', text: 'Estás estacionada bajo la bajada, frenos puestos, puerta con seguro. El ducto está como a ocho pies arriba del riel superior. ¿Cómo subes?',
            choices: [
              { text: 'Velocidad normal mientras está lejos, ojos arriba. Cambio a lenta al acercarme. Me detengo con espacio de sobra.', next: 'n2', tone: 'good', fb: 'Correcto. Rápido de lejos, lento de cerca, detente antes.', cite: 'OSHA 3842 (positioning)' },
              { text: 'A toda velocidad y me detengo cuando el riel esté cerca.', next: 'nClose', tone: 'bad', fb: 'A toda velocidad, el "cerca" llega antes que tu mano.' },
              { text: 'Subo inclinada sobre el barandal para ver el espacio.', next: 'nClose', tone: 'bad', fb: 'Inclinarte pone tu cabeza en la zona de aplastamiento y tu pecho sobre los controles.' }
            ] },
          nClose: { speaker: 'dee', text: 'El ducto está a pie y medio de tu casco y sigues subiendo.',
            choices: [
              { text: 'Suelto los controles y luego bajo unas pulgadas.', next: 'n2', tone: 'ok', fb: 'Buen reflejo. Suelta y luego revierte. Ahora ve despacio el resto.' },
              { text: 'Empujo un poquito más para alcanzar el colgador.', next: 'endBad', tone: 'bad', fb: 'No hay "un poquito más" entre un riel y un ducto.' }
            ] },
          n2: { speaker: 'dee', text: 'Estás a un pie debajo del ducto. El último colgador queda como a dos pies fuera del barandal. ¿Y ahora?',
            choices: [
              { text: 'Bajo, muevo la plataforma debajo del colgador y vuelvo a subir despacio.', next: 'endGood', tone: 'good', fb: 'Correcto. Mueve la máquina, no tu cuerpo.', cite: 'OSHA 3842 (fall protection)' },
              { text: 'Me subo al riel intermedio para alcanzar más.', next: 'endOk', tone: 'bad', fb: 'Ahora el riel superior te queda en las rodillas.', cite: '1926.451(g)(1)' },
              { text: 'Me asomo sobre el riel superior y me estiro.', next: 'endOk', tone: 'bad', fb: 'Tu cabeza entra al espacio de aplastamiento y tus pies se aligeran.' }
            ] },
          endGood: { end: true, outcome: 'good', title: 'Cuatro colgadores, cero drama',
            text: 'Bajaste, moviste, subiste despacio, te detuviste antes. Dos minutos extra. Vic tiene sus colgadores y nadie tiene historia que contar en la comida.', cite: 'OSHA 3842; ANSI/SAIA A92.22' },
          endOk: { end: true, outcome: 'ok', title: 'Trabajo hecho, riesgo tomado',
            text: 'Pusiste el colgador, y Tasha lo vio desde el piso. Subirte o asomarte para alcanzar es una caída y un aplastamiento al mismo tiempo. La próxima vez: baja, mueve, sube.', cite: '1926.451(g)(1); OSHA 3842' },
          endBad: { end: true, outcome: 'bad', title: 'La barra te salvó',
            text: 'El riel superior llegó al ducto. Tu pecho empujó la caja de controles, la barra de presión se activó, la función se cortó y sonó la alarma. Soltaste, bajaste y llegaste temblando. Nadie se lastimó. Sin esa barra, o en una máquina que no la tiene, así es como muere la gente.', cite: 'ANSI/SAIA A92.22; OSHA 3842' }
        },
        narration: 'En este eres Dee. Vic necesita cuatro colgadores en la bajada del ducto junto a la pared norte. Tu plataforma tiene la barra de presión sobre los controles. Toma las decisiones.',
        sb: { visual: 'Storyline: fondo del atrio (recorte de scene-atrium), avatar de Dee en la plataforma, indicador del espacio al ducto (pies) arriba a la derecha.', search: 'scissor lift duct ceiling construction',
              build: 'Ramificación en Storyline: variable M6_Gap (pies) mostrada como medidor; las buenas decisiones mantienen Gap ≥ 1, las malas lo bajan; la capa endBad reproduce sonido de alarma + destello en la caja de controles. Finales en capas separadas con Repetir. El resumen hace referencia a M6_Decide de la lección 1.' } },

      { type: 'quote', speaker: 'tasha', mood: 'serious',
        text: 'Esa barra de presión es real. La plataforma de Dee tenía una, y se activó. Lo platicamos en la comida. Ella estaba bien. También tuvo suerte.',
        narration: 'Esa barra de presión es real. La plataforma de Dee tenía una, y se activó. Lo platicamos en la comida. Ella estaba bien. También tuvo suerte.' },

      { type: 'process', title: 'Si alguien queda atrapado contra una estructura', steps: [
        { title: 'Suelta', body: 'Manos fuera de los controles. La mayoría de las funciones se detienen cuando sueltas.' },
        { title: 'Revierte', body: 'Revierte la última función: baja, o gira de regreso para alejarte. Movimientos chicos y lentos.' },
        { title: 'Controles de tierra', body: 'Si el operador no puede, la persona en el piso usa los controles de tierra para revertir. Sepan dónde están y cómo seleccionarlos antes de que alguien suba.' },
        { title: 'Pide ayuda', body: 'Pide ayuda y arranca el plan de rescate. No te subas por la máquina.' }
      ],
        narration: 'Si alguien queda atrapado contra una estructura. Suelta. Revierte la última función, chico y lento. Si el operador no puede, la persona en el piso usa los controles de tierra. Luego pide ayuda y arranca el plan de rescate.',
        sb: { visual: 'Proceso de cuatro pasos: mano fuera, flecha de reversa, panel de controles de tierra, radio.', search: 'boom lift ground controls', build: 'Bloque de proceso de Rise. Enlaza al Módulo 8 (rescate).' } },

      { type: 'sequence', id: 'm6-seq-approach', title: 'Ponlo en orden: acercamiento a una estructura de arriba',
        prompt: 'Vic necesita trabajo justo debajo de la tubería principal de rociadores. Pon el acercamiento en el orden en que tiene que pasar.',
        items: [
          'Planéalo: qué hay arriba, qué tan cerca necesitas llegar y quién guía',
          'Camina y despeja la ruta a pie',
          'Maneja a la posición con la plataforma recogida',
          'Asiéntala en piso firme y nivelado, con frenos puestos y la puerta con seguro',
          'Sube a velocidad normal mientras la estructura está lejos, ojos arriba',
          'Cambia a lenta y dosifica el control al acercarte',
          'Detente antes, con cabeza y manos dentro de los rieles'
        ],
        fb: 'Planea, despeja, maneja abajo, asienta, sube, baja la velocidad, detente antes. Si te fuiste directo a subir, te saltaste la parte que mantiene las llantas fuera de los hoyos.',
        narration: 'Vic necesita trabajo justo debajo de la tubería principal de rociadores. Pon el acercamiento en el orden en que tiene que pasar.',
        sb: { visual: 'Siete tiras para arrastrar.', search: 'n/a', build: 'Arrastrar y soltar en secuencia en Storyline (7 elementos), 2 intentos; en Rise no hay ordenamiento: usar inserción de Storyline o repaso con bloque de proceso.' } },

      { type: 'video', media: 'vid_m6', caption: 'Aplastamiento y atrapamiento en MEWP (video en inglés)',
        watchFor: 'Fíjate dónde está el cuerpo del operador cuando la plataforma llega a la estructura, y qué la detiene.',
        narration: 'Fíjate dónde está el cuerpo del operador cuando la plataforma llega a la estructura, y qué la detiene.' },

      { type: 'checklist', id: 'm6-monday-approach', title: 'Acercamiento a lo de arriba, siempre',
        items: [
          'Camino la ruta; aberturas cubiertas, cables puenteados, escombro fuera',
          'Manejo recogida; guía donde no veo',
          'Frenos puestos, puerta con seguro, todos avisados antes de moverla',
          'Ubico el paro y la reversa antes de subir',
          'Rápido de lejos, lento de cerca, me detengo antes',
          'Cabeza y manos dentro de los rieles; nunca me subo ni me asomo para alcanzar',
          'Nadie a pie cerca de las tijeras ni del chasis mientras se mueve'
        ],
        narration: 'Aquí está la lista para acercarte a lo de arriba. Siete líneas. Marca las que ya haces.',
        sb: { visual: 'Tarjeta de lista con casillas.', search: 'n/a', build: 'Lista de Rise (lista interactiva) o casillas en Storyline; solo local.' } },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: 'Antes de tu primera subida el lunes, encuentra el paro y la reversa de tu máquina con los ojos cerrados. Luego mira arriba y dile en voz alta a tu compañero qué hay arriba.',
        narration: 'Para el lunes. Antes de tu primera subida, encuentra el paro y la reversa de tu máquina con los ojos cerrados. Luego mira arriba y dile en voz alta a tu compañero qué hay arriba.' },

      { type: 'reflect', id: 'm6-reflect',
        prompt: '¿Dónde está, en tu obra, el punto de aplastamiento de arriba al que todos ya se acostumbraron?',
        placeholder: 'El lugar, y qué vas a cambiar ahí…',
        narration: 'La última. ¿Dónde está, en tu obra, el punto de aplastamiento de arriba al que todos ya se acostumbraron? Nadie ve esto más que tú.' }
    ] }
  ],

  kc: {
    title: 'Repaso de conocimientos del Módulo 6',
    questions: [
      { id: 'm6-kc1', question: 'Tu plataforma de tijera está clasificada para manejar elevada. ¿Cuándo puedes ir arriba mientras se mueve?',
        options: [
          { text: 'Solo en piso a no más de 3° de nivel, sin fosas, hoyos ni obstáculos, dentro de los límites de la máquina', correct: true, fb: 'Correcto. 1926.452(w)(6)(i) más el manual.' },
          { text: 'Siempre que esté a menos de 20 pies', correct: false, fb: 'La altura no es la prueba. El piso y los límites de la máquina sí.' },
          { text: 'Solo con cinturón de seguridad puesto', correct: false, fb: 'Las tijeras usan barandales. El piso y los límites deciden si puedes ir arriba.' }
        ],
        explain: 'Las tijeras son andamios móviles: ir arriba en movimiento se permite solo en piso nivelado y despejado, y dentro del diseño de la máquina.', cite: '1926.452(w)(6)' },
      { id: 'm6-kc2', question: 'Vas subiendo hacia una viga. ¿Cuál es el acercamiento más seguro?',
        options: [
          { text: 'A toda velocidad y detenerte cuando el riel esté cerca', correct: false, fb: 'Demasiado rápido para detenerte a tiempo.' },
          { text: 'Velocidad normal de lejos, lenta de cerca, detenerte antes con cabeza y manos adentro', correct: true, fb: 'Correcto.' },
          { text: 'Asomarte sobre el barandal para calcular el espacio', correct: false, fb: 'Eso pone tu cabeza en la zona de aplastamiento y tu pecho sobre los controles.' }
        ],
        explain: 'Rápido de lejos, lento de cerca, detente antes, el cuerpo dentro de la plataforma.', cite: 'OSHA 3842 (positioning)' },
      { id: 'm6-kc3', question: '¿Qué hace la protección secundaria?',
        options: [
          { text: 'Puede parar la función y sonar una alarma si el operador es empujado contra los controles', correct: true, fb: 'Correcto. Es un respaldo, y no todas las máquinas la tienen.' },
          { text: 'Hace imposible el aplastamiento por arriba', correct: false, fb: 'No. Reduce el riesgo; la planeación y el acercamiento lento lo evitan.' },
          { text: 'Sustituye la necesidad de un guía', correct: false, fb: 'No. Los guías siguen vigilando el espacio y el piso.' }
        ],
        explain: 'La protección secundaria es un respaldo que la evaluación de riesgos puede pedir. No sustituye la planeación.', cite: 'ANSI/SAIA A92.22' },
      { id: 'm6-kc4', question: 'Alguien está prensado entre el riel de la plataforma y un ducto. El operador no se puede mover. ¿Primera acción desde el piso?',
        options: [
          { text: 'Subir por las tijeras para alcanzarlo', correct: false, fb: 'Nunca. Las tijeras son zona de aplastamiento.' },
          { text: 'Usar los controles de tierra para revertir la última función, despacio', correct: true, fb: 'Correcto. Los controles de abajo tienen prioridad, así que hay que saber dónde están antes de que alguien suba.' },
          { text: 'Esperar a los bomberos', correct: false, fb: 'Arranca el plan de rescate ya; llama al 911 al mismo tiempo.' }
        ],
        explain: 'Suelta y revierte; desde el piso, usa los controles de tierra. Por eso todos en la cuadrilla los aprenden.', cite: '1926.453(b)(2)(ix); ANSI/SAIA A92.22' }
    ]
  }
});
