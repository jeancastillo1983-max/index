/* ==========================================================================
   Module 3 — Pre-start inspection and familiarization (35 min · Storyline)
   Spanish edition. Voice: Tasha (lead hand, the site's MEWP supervisor), first person, peer to peer.
   Scenes: boom-inspect, scissor-inspect (content/scenes.js ← dev/scenes/*.js).
   ========================================================================== */
COURSE.addModule({
  id: 'm3', num: 3, title: 'Inspección previa al uso y familiarización', minutes: 35,
  build: 'Storyline',
  tagline: 'La revisión alrededor de la máquina son los cinco minutos más baratos del día.',
  hero: 'img_m3_hero',
  objectives: [
    'Hacer la inspección previa al uso y la prueba de funciones en un elevador de pluma y en una plataforma de tijera, primero los controles de tierra.',
    'Reconocer los defectos que sacan de servicio una MEWP, y etiquetarla fuera de servicio correctamente.',
    'Explicar las inspecciones frecuentes y anuales, y quién las hace.',
    'Explicar la familiarización: qué cubre y por qué va antes de operar cualquier marca o modelo nuevo.'
  ],
  citations: ['1926.453(b)(2)(i)', '1926.453(b)(2)(ix)', '1926.451(f)(3)', '1926.451(g)', 'ANSI/SAIA A92.22 (inspections)', 'ANSI/SAIA A92.24 (familiarization)', 'Manufacturer operator\'s manual'],
  jobAids: [{ title: 'Lista de verificación de inspección previa al uso de la MEWP', file: 'jobaids/pre-start-inspection-checklist.html', pdf: 'jobaids/pdf/pre-start-inspection-checklist.pdf',
              desc: 'Frente: elevador de pluma. Reverso: plataforma de tijera. Documentos, revisión alrededor, plataforma, prueba de funciones, área de trabajo y registro de etiquetado fuera de servicio.' }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm3-l1', title: 'Decide primero: "Ayer funcionó bien"', minutes: 7, blocks: [
      { type: 'hero', kicker: 'Módulo 3 · Inspección previa al uso', title: 'Revísala antes de subirte',
        text: 'Seis cincuenta, estacionamiento norte. El camión del vidrio llegó temprano y Ray ya tiene puesto el arnés.',
        media: 'img_m3_hero',
        narration: 'Módulo tres. Seis cincuenta de la mañana en el estacionamiento norte. El camión del vidrio llegó temprano, y Ray ya tiene puesto el arnés.',
        sb: { visual: 'Foto de banner: elevador de pluma estacionado en una obra, sin personas o con trabajadores con todo su equipo de protección personal.', search: 'boom lift jobsite morning', build: 'Rise: bloque de banner con imagen.' } },

      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: 'Ayer funcionó bien. Owen la acaba de traer el lunes. El vidrio ya está en el camión, vámonos.',
        narration: 'Ayer funcionó bien. Owen la acaba de traer el lunes. El vidrio ya está en el camión. Vámonos.' },

      { type: 'scenario', id: 'm3-decide-walk', title: 'Tú decides: la revisión alrededor',
        intro: 'Hoy tú estás a cargo de las plataformas. Ray se quiere saltar la revisión alrededor de la máquina. ¿Qué haces?',
        start: 's1',
        nodes: {
          s1: { speaker: 'ray', text: 'La cuadrilla de Nina nos está esperando para la primera pieza. Diez minutos de revisión son diez minutos que ellos están parados. La máquina está prácticamente nueva.',
            choices: [
              { text: 'Revisión completa alrededor y prueba de funciones, primero los controles de tierra. La hago contigo, entre dos es más rápido.', next: 'good', tone: 'good',
                fb: 'Buena decisión. Dos personas, una vuelta a la máquina, luego la prueba de funciones. Toma minutos, no una hora.', cite: '1926.453(b)(2)(i)' },
              { text: 'Sáltate la revisión alrededor, pero prueba todas las funciones desde la plataforma antes de subir.', next: 'ok', tone: 'ok',
                fb: 'Mejor que nada, pero nunca miras la máquina y nunca tocas los controles de tierra, los que vas a necesitar si él se queda atorado.', cite: '1926.453(b)(2)(ix)' },
              { text: 'Él lleva 28 años con estas máquinas. Si ayer funcionó, está bien.', next: 'bad', tone: 'bad',
                fb: 'Ayer no es hoy. Las máquinas se golpean, gotean y se las prestan en la noche. La regla es todos los días, antes de usarla.', cite: '1926.453(b)(2)(i)' }
            ] },
          good: { end: true, outcome: 'good', title: 'Lo encuentras desde el piso',
            text: 'A medio camino, Ray se detiene. Falta el perno de retención del pivote de la pluma inferior y el pasador se salió un par de pulgadas. Máquina etiquetada fuera de servicio, Owen la cambia antes de las 8:00. Nadie se subió.',
            cite: 'ANSI/SAIA A92.22 pre-start inspection' },
          ok: { end: true, outcome: 'ok', title: 'Todas las funciones sirven. El pasador se sigue saliendo.',
            text: 'La pluma sube y baja bien, por ahora. Nadie mira el pivote del elevador intermedio, donde el pasador está medio fuera de su hueco. Owen lo encuentra a la hora de la comida cuando cambia una batería. Eso fue suerte.',
            cite: '1926.453(b)(2)(i)' },
          bad: { end: true, outcome: 'bad', title: 'A 40 pies de altura sobre un pasador sin retención',
            text: 'Ray trabaja en el muro cortina toda la mañana sobre un pivote de pluma que se está desarmando. Owen lo ve desde el piso al mediodía y baja a todos. Nadie salió lastimado. Nadie se lo ganó.',
            cite: '1926.453(b)(2)(i); ANSI/SAIA A92.22' }
        },
        narration: 'Hoy tú estás a cargo de las plataformas. Ray se quiere saltar la revisión alrededor de la máquina. ¿Qué haces?',
        sb: { visual: 'Avatar de Ray junto al elevador de pluma en el estacionamiento norte; tres botones de opción.', search: 'boom lift operator inspection', build: 'Storyline: una diapositiva de decisión, tres opciones → tres capas de resultado (bien/regular/mal). Variable M3_WalkChoice (texto).' } },

      { type: 'callout', variant: 'receipt', title: 'El comprobante', cite: '1926.453(b)(2)(i)',
        body: 'Los controles de la plataforma se deben probar cada día antes de usarla. ANSI/SAIA A92.22 agrega una inspección previa completa antes de cada turno: revísala alrededor y luego pruébala.',
        narration: 'Los controles de la plataforma se tienen que probar cada día antes de usarla. La norma de uso seguro A noventa y dos agrega una inspección previa completa antes de cada turno. Revísala alrededor, luego pruébala.' },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo', input: true,
        body: 'La última vez que viste que alguien se saltó la revisión alrededor, ¿cuál fue el pretexto? Escríbelo. Ese pretexto es el que vas a volver a oír el lunes.',
        narration: 'La última vez que viste que alguien se saltó la revisión alrededor, ¿cuál fue el pretexto? Escríbelo. Ese pretexto es justo el que vas a volver a oír el lunes.' },

      { type: 'testout', id: 'm3-testout-insp', title: 'Esto probablemente ya lo sabes',
        text: 'La lección 4 cubre las inspecciones frecuentes y anuales y la familiarización. Contesta bien las tres y te la puedes saltar.',
        skips: ['m3-l4'],
        questions: [
          { question: 'Una inspección frecuente toca después de…', options: [
            { text: '3 meses o 150 horas de uso, lo que ocurra primero', correct: true, fb: 'Correcto. La hace un mecánico calificado.' },
            { text: '12 meses, igual que la anual', correct: false, fb: 'Esa es la anual. La frecuente es a los 3 meses o 150 horas.' },
            { text: 'Solo después de una descompostura', correct: false, fb: 'No, va por calendario: 3 meses o 150 horas, lo que ocurra primero.' }] },
          { question: 'La inspección anual se debe hacer a más tardar…', options: [
            { text: '13 meses después de la última anual', correct: true, fb: 'Correcto. Revisa la calcomanía en cada inspección previa.' },
            { text: '18 meses después de la última anual', correct: false, fb: 'No. 13 meses.' },
            { text: 'Cuando la compañía de renta tenga tiempo', correct: false, fb: 'Si está vencida, no se usa.' }] },
          { question: 'Eres un operador capacitado. Llega una tijera de otra marca. Antes de operarla necesitas…', options: [
            { text: 'Familiarización con esa marca y modelo', correct: true, fb: 'Correcto. Manual, controles, descenso de emergencia, dispositivos de seguridad, límites.' },
            { text: 'Nada: una tijera es una tijera', correct: false, fb: 'Los controles, el descenso de emergencia y los límites cambian según el modelo.' },
            { text: 'Un curso de operador completo otra vez', correct: false, fb: 'No. Lo que se requiere es la familiarización con el modelo nuevo.' }] }
        ],
        narration: 'La lección cuatro cubre las inspecciones frecuentes y anuales y la familiarización. Contesta bien las tres y te la puedes saltar.' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm3-l2', title: 'Revisión alrededor: el elevador de pluma', minutes: 10, blocks: [
      { type: 'quote', speaker: 'owen', mood: 'calm',
        text: 'Es la misma máquina que le daría a mi propio hijo. Pero yo no veo lo que le pasó en la noche. Esa revisión te toca a ti.',
        narration: 'Es la misma máquina que le daría a mi propio hijo. Pero yo no veo lo que le pasó en la noche. Esa revisión te toca a ti.' },

      { type: 'hotspot', id: 'm3-hs-boom', scene: 'boom-inspect', title: 'Revisión alrededor: pluma articulada de 45 pies',
        intro: 'Revisa la pluma con Owen. Toca cada defecto que te dejaría en el piso. Dos cosas se ven mal y no lo están. Encuentra seis y luego ordena los tres peores.',
        timeLimit: 120, minFind: 6, rank: true,
        hazards: ['boom-pin-retainer', 'boom-hyd-leak', 'boom-tire-damage', 'boom-gate-tied', 'boom-anchor-damaged', 'boom-estop-broken', 'boom-decal-missing', 'boom-manual-missing'],
        narration: 'Revisa la pluma con Owen. Toca cada defecto que te dejaría en el piso. Dos cosas se ven mal y no lo están. Encuentra seis y luego ordena los tres peores.',
        sb: { visual: 'Escena ilustrada assets/art/scene-boom-inspect.svg (1600×900); regiones de content/scenes.js \'boom-inspect\'.', search: 'n/a (custom illustration)',
              build: 'Storyline: una diapositiva, 8 zonas activas (opacidad 0) + 2 señuelos. Variable M3_BoomFound (número). Texto de temporizador de 120 s. Cada zona activa: estado Found + capa con por qué/solución/cita. Cuando M3_BoomFound ≥ 6 o termine el tiempo: capa Rank (arrastrar los 3 primeros). La retroalimentación compara con el orden de gravedad.' } },

      { type: 'callout', variant: 'note', title: 'Lo que de verdad pone a prueba la revisión',
        body: 'Nadie pasa por alto una llanta ponchada. Lo que se pasa es el pasador que se salió, la puerta que alguien amarró con un pulpo la semana pasada y el anclaje que se dobló al subir la máquina al camión. Fíjate en lo que te juegas la vida.',
        narration: 'Nadie pasa por alto una llanta ponchada. Lo que se pasa es el pasador que se salió, la puerta que alguien amarró con un pulpo la semana pasada, el anclaje que se dobló al subir la máquina al camión. Fíjate más en las cosas en las que te estás jugando la vida.' },

      { type: 'accordion', items: [
          { title: 'Estructura: pasadores, retenciones, soldaduras', body: 'Cada pasador de pivote tiene su retención. Busca huecos, marcas de desgaste brillantes y grietas en la pintura junto a las soldaduras. Cualquiera de esas: etiquétala fuera de servicio.' },
          { title: 'Hidráulico: mangueras, conexiones, el piso debajo', body: 'Mira debajo de la máquina antes de mirar la máquina. Goteras frescas, conexiones mojadas, mangueras rozadas. No le pongas aceite y te vayas.' },
          { title: 'Llantas y rines', body: 'Pedazos faltantes, cortes, relleno expuesto, birlos faltantes. Las llantas son parte del cálculo de estabilidad.' },
          { title: 'Plataforma: barandales, puerta, piso, anclajes', body: 'La puerta se cierra y queda con seguro sola. Los anclajes son los del fabricante, etiquetados y derechos. Piso firme.' },
          { title: 'Controles, calcomanías y el manual', body: 'Caja de controles bien sujeta, paros de emergencia completos, calcomanías de capacidad y viento legibles, manual de este modelo en la caja.' }
        ],
        narration: 'Cinco lugares donde se esconden los defectos en una pluma: la estructura, el hidráulico, las llantas, la plataforma, y los controles, calcomanías y manual. Abre cada uno.',
        sb: { visual: 'Acordeón con un ícono pequeño por zona.', search: 'boom lift inspection points', build: 'Rise: bloque de acordeón (5 elementos).' } },

      { type: 'video', media: 'vid_m3', caption: 'Recorrido de la inspección previa al uso (video en inglés)',
        watchFor: 'Fíjate en el orden: primero la revisión alrededor, luego la prueba de funciones desde los controles de tierra, y luego desde la plataforma.',
        narration: 'Fíjate en el orden. Primero la revisión alrededor, luego la prueba de funciones desde los controles de tierra, y luego desde la plataforma.' },

      { type: 'callout', variant: 'warning', title: '¿Encontraste algo? Etiquétala fuera de servicio, no le des la vuelta',
        body: 'Bájala y recógela. Saca la llave. Cuelga una etiqueta de NO OPERAR con la fecha, el defecto y tu nombre. Avísale a tu supervisor y a la compañía de renta. Solo un mecánico calificado la regresa al servicio.',
        narration: '¿Encontraste algo? Bájala y recógela. Saca la llave. Cuelga una etiqueta de no operar con la fecha, el defecto y tu nombre. Avísale a tu supervisor y a la compañía de renta. Solo un mecánico calificado la regresa al servicio.' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm3-l3', title: 'Revisión alrededor: la plataforma de tijera', minutes: 8, blocks: [
      { type: 'quote', speaker: 'vic', mood: 'serious',
        text: 'Las tijeras no se salvan de la revisión por estar adentro y ser lentas. Mi gente anda en ellas ocho horas al día debajo de ese ducto.',
        narration: 'Las tijeras no se salvan de la revisión por estar adentro y ser lentas. Mi gente anda en ellas ocho horas al día debajo de ese ducto.' },

      { type: 'hotspot', id: 'm3-hs-scissor', scene: 'scissor-inspect', title: 'Revisión alrededor: tijera eléctrica de 26 pies',
        intro: 'Dee está por subir esta tijera hasta la tubería principal de rociadores. Toca cada defecto. Dos cosas están exactamente bien. Encuentra cinco y luego ordena los tres peores.',
        timeLimit: 90, minFind: 5, rank: true,
        hazards: ['sc-arm-crack', 'sc-gate-broken', 'sc-rail-pin-missing', 'sc-pothole-guard', 'sc-controls-loose', 'sc-deck-pin', 'sc-charger-cord'],
        narration: 'Dee está por subir esta tijera hasta la tubería principal de rociadores. Toca cada defecto. Dos cosas están exactamente bien. Encuentra cinco y luego ordena los tres peores.',
        sb: { visual: 'Escena ilustrada assets/art/scene-scissor-inspect.svg (1600×900); regiones de content/scenes.js \'scissor-inspect\'.', search: 'n/a (custom illustration)',
              build: 'Storyline: una diapositiva, 7 zonas activas + 2 señuelos. Variable M3_ScissorFound. Temporizador de 90 s. Estado Found + capa de por qué/solución/cita por zona activa. Capa Rank cuando se encuentren ≥ 5 o termine el tiempo.' } },

      { type: 'cards', title: 'Mito o verdad de campo: plataformas de tijera', mode: 'myth',
        cards: [
          { front: 'Las tijeras son andamios, así que las reglas son más suaves.', back: 'Las reglas de andamios igual exigen inspección antes de cada turno y barandales completos. Otro reglamento, el mismo nivel de cuidado.', verdict: 'myth', cite: '1926.451(f)(3); 1926.451(g)' },
          { front: 'En una tijera, los barandales son tu protección contra caídas.', back: 'Correcto. Por eso un pasador que falta o una puerta que no cierra con seguro sacan la máquina de servicio.', verdict: 'truth', cite: '1926.451(g)(1)' },
          { front: 'Un tornillo de la caja de herramientas sirve para el pasador que le falta al barandal.', back: 'Solo el pasador del fabricante. Un tornillo se puede aflojar o romper, y nadie lo vuelve a revisar.', verdict: 'myth', cite: 'Manufacturer manual' },
          { front: 'Si las barras contra baches no bajan, nada más no se maneja elevada. No pasa nada.', back: 'Esas barras son las que evitan que una llanta caiga en un hundimiento estando arriba. Que la reparen antes de usarla.', verdict: 'myth', cite: 'ANSI/SAIA A92.22' }
        ],
        narration: 'Cuatro cosas que vas a oír sobre las plataformas de tijera. Voltea cada tarjeta y decide: mito o verdad de campo.',
        sb: { visual: 'Cuatro tarjetas que se voltean, sello de mito/verdad al reverso.', search: 'scissor lift guardrail', build: 'Rise: cuadrícula de tarjetas (4). Alternativa en Storyline: estados de volteo.' } },

      { type: 'sequence', id: 'm3-seq-prestart', title: 'Pon en orden la inspección previa',
        prompt: 'El mismo orden para una pluma o una tijera. Arrastra los pasos al orden en que los harías.',
        items: [
          'Manual a bordo y del modelo correcto; calcomanías legibles; inspecciones al día',
          'Revisión alrededor de la máquina: estructura, pasadores, soldaduras',
          'Fluidos, fugas, llantas y rines',
          'Barandales, puerta y piso de la plataforma',
          'Anclajes de protección contra caídas (elevadores de pluma)',
          'Prueba de funciones desde los controles de tierra, incluido el paro de emergencia y el descenso de emergencia',
          'Prueba de funciones desde los controles de la plataforma',
          'Revisa el área de trabajo: terreno, obstáculos arriba, líneas eléctricas, viento, tráfico'
        ],
        fb: 'Primero los documentos, luego los ojos en la máquina, después los controles de tierra (los que vas a usar en un rescate), luego la plataforma y luego el lugar donde vas a trabajar.',
        narration: 'El mismo orden para una pluma o una tijera. Pon los pasos de la inspección previa en el orden en que los harías.',
        sb: { visual: 'Ocho fichas de pasos que se arrastran, con íconos pequeños.', search: 'checklist icons', build: 'Storyline: secuencia de arrastrar y soltar (8 elementos) o actividad de clasificación en Rise. Enviar → capa de correcto/incorrecto con el texto fb.' } },

      { type: 'callout', variant: 'tip', title: 'La carga de la batería es parte de la inspección',
        body: 'Revisa el cable y la clavija del cargador igual que revisarías una extensión. Deshilachado o con cinta: desconéctalo, etiquétalo y consigue uno nuevo. Nunca pases encima del cable con la máquina.',
        narration: 'La carga de la batería es parte de la inspección. Revisa el cable y la clavija del cargador como revisarías una extensión. Si está deshilachado o con cinta, desconéctalo, etiquétalo y consigue uno nuevo. Y nunca le pases encima.' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm3-l4', title: 'Prueba de funciones, inspecciones programadas y familiarización', minutes: 10, blocks: [
      { type: 'text', heading: 'Primero los controles de tierra',
        body: ['Prueba desde el piso antes de que alguien suba: paro de emergencia, cada función, descenso de emergencia. Los controles de abajo pueden anular los de arriba. Así bajas a alguien que no puede bajar solo.',
               'Luego prueba otra vez desde la plataforma: interruptor de habilitación, cada función, paro de emergencia, claxon, frenos.'],
        narration: 'Prueba desde el piso antes de que alguien suba. Paro de emergencia, cada función, descenso de emergencia. Los controles de abajo pueden anular los controles de arriba. Así bajas a alguien que no puede bajar solo. Luego prueba otra vez desde la plataforma. Interruptor de habilitación, cada función, paro de emergencia, claxon, frenos.' },

      { type: 'callout', variant: 'receipt', cite: '1926.453(b)(2)(ix)',
        body: 'Los elevadores de pluma tienen controles en la plataforma y controles abajo; los de abajo deben poder anular los de arriba. No operes los controles de abajo sin permiso de la plataforma, salvo en una emergencia.',
        narration: 'El comprobante. Los elevadores de pluma tienen controles en la plataforma y controles abajo, y los de abajo deben poder anular los de arriba. No los operes sin permiso de la plataforma, salvo en una emergencia.' },

      { type: 'table', title: 'Tres inspecciones, tres responsables',
        headers: ['Inspección', 'Quién', 'Cuándo'],
        rows: [
          ['Previa al uso', 'Operador', 'Antes de cada turno, antes de usarla'],
          ['Frecuente', 'Mecánico calificado', 'Cada 3 meses o 150 horas, lo que ocurra primero; y antes de regresar al servicio una máquina parada más de 3 meses'],
          ['Anual', 'Mecánico calificado', 'A más tardar 13 meses después de la última anual']
        ],
        note: 'La primera la haces tú. Las otras dos las verificas en las calcomanías. Vencida quiere decir que no se usa. Fuente: ANSI/SAIA A92.22 y manuales del fabricante.',
        narration: 'Tres inspecciones, tres responsables. Tú haces la previa al uso, cada turno. Un mecánico calificado hace la inspección frecuente cada tres meses o ciento cincuenta horas, lo que ocurra primero, y la anual, a más tardar trece meses después de la última. Tú revisas las calcomanías. Vencida quiere decir que no se usa.',
        sb: { visual: 'Tabla de tres filas, íconos de operador / mecánico.', search: 'maintenance inspection icon', build: 'Rise: bloque de tabla. Nota como pie de tabla.' } },

      { type: 'dialogue', title: 'Owen le explica la familiarización a Dee',
        lines: [
          { speaker: 'owen', text: 'Antes de operar esta: el manual va en este tubo. La tabla de carga está en la calcomanía de la plataforma: dos personas adentro, una afuera.' },
          { speaker: 'dee', text: 'La semana pasada me dieron una explicación de dos minutos en otra tijera.' },
          { speaker: 'owen', text: 'Otro modelo, otros controles. Aquí está el interruptor de habilitación, aquí el paro de emergencia, aquí la válvula de descenso de emergencia en la base.' },
          { speaker: 'dee', text: '¿Y la alarma de inclinación?' },
          { speaker: 'owen', text: 'Suena y corta la elevación y el manejo si no estás nivelada. No te pelees con ella. Ahora enséñame tú, de principio a fin.' }
        ],
        narration: 'Antes de operar esta, el manual va en este tubo. La tabla de carga está en la calcomanía de la plataforma: dos personas adentro, una afuera. La semana pasada me dieron una explicación de dos minutos en otra tijera. Otro modelo, otros controles. Aquí está el interruptor de habilitación, aquí el paro de emergencia, aquí la válvula de descenso de emergencia en la base. ¿Y la alarma de inclinación? Suena y corta la elevación y el manejo si no estás nivelada. No te pelees con ella. Ahora enséñame tú, de principio a fin.',
        sb: { visual: 'Avatares de Owen y Dee junto a la tijera; globos de conversación.', search: 'rental technician explaining scissor lift controls', build: 'Storyline: diapositiva de diálogo, avanzar con clic.' } },

      { type: 'checklist', id: 'm3-familiar', title: 'Familiarización: antes de operar una marca o modelo por primera vez',
        items: [
          'Sé dónde se guardan los manuales, y están en la máquina',
          'Sé qué hace cada control e indicador, en la plataforma y en el piso',
          'Puedo encontrar y usar el paro de emergencia y el descenso de emergencia',
          'Conozco la carga nominal, el límite de personas y la clasificación de viento (interiores o exteriores)',
          'Conozco los dispositivos de seguridad de este modelo: alarma de inclinación, detección de carga, barras contra baches, interruptor de habilitación',
          'La he operado bajo supervisión el tiempo suficiente para sentirme seguro'
        ],
        narration: 'Familiarización, antes de operar una marca o modelo por primera vez. Marca lo que podrías hacer en tu máquina ahorita mismo.',
        sb: { visual: 'Lista de verificación interactiva.', build: 'Rise: lista de verificación (interactiva). Storyline: casillas, solo locales.' } },

      { type: 'callout', variant: 'note', title: 'La familiarización no es la evaluación práctica',
        body: 'Este curso es la parte teórica. Todavía necesitas capacitación práctica y una evaluación práctica firmada para quedar autorizado, y luego familiarización con cada marca y modelo que operes.',
        cite: 'ANSI/SAIA A92.24; 1926.453(b)(2)(ii)',
        narration: 'La familiarización no es la evaluación práctica. Este curso es la parte teórica. Todavía necesitas capacitación práctica y una evaluación práctica firmada para quedar autorizado, y luego familiarización con cada marca y modelo que operes.' },

      { type: 'checkreview', id: 'm3-sheet-review', title: 'Encuentra lo que está mal en esta hoja de inspección previa',
        intro: 'Esta es la hoja de inspección previa de la tijera del atrio de ayer, 28 de noviembre. Cuatro renglones no se debieron haber aprobado. Toca cada uno.',
        columns: ['Punto', 'Resultado', 'Nota del operador'],
        rows: [
          { cells: ['Manual a bordo, modelo correcto', '✓', 'En el tubo, coincide con la placa de serie'] },
          { cells: ['Calcomanía de capacidad', '✓', 'Desteñida, se lee casi toda'],
            error: { text: 'Si solo se lee "casi toda" la calcomanía de capacidad, nadie puede comparar la carga con ella. Consigue una calcomanía nueva antes de usarla.', cite: '1926.453(b)(2)(vi); manufacturer manual' } },
          { cells: ['Calcomanía de inspección anual', '✓', 'Última anual 08/2025'],
            error: { text: 'De agosto de 2025 a noviembre de 2026 son 15 meses. La anual toca dentro de 13. Vencida: no se usa.', cite: 'ANSI/SAIA A92.22' } },
          { cells: ['Llantas, rines, fugas', '✓', 'Seco por debajo'] },
          { cells: ['Puerta de entrada', '✓', 'Se atora, la amarré con alambre'],
            error: { text: 'Una puerta que hay que amarrar con alambre es un barandal roto. Etiquétala fuera de servicio hasta que cierre y quede con seguro sola.', cite: '1926.451(g)(4)' } },
          { cells: ['Prueba de funciones de controles de tierra', '—', 'No se hizo, falta la llave de tierra; controles de plataforma bien'],
            error: { text: 'Sin prueba en el piso y sin llave de tierra: nadie puede bajar la plataforma desde abajo en una emergencia. Encuentra la llave y prueba antes de usarla.', cite: '1926.451(f)(3); manufacturer manual' } },
          { cells: ['Controles de plataforma y paro de emergencia', '✓', 'Todas las funciones, el paro de emergencia detiene todo'] },
          { cells: ['Alarma de inclinación', '✓', 'Suena en la autoprueba al encender'] }
        ],
        findCount: 4,
        narration: 'Esta es la hoja de inspección previa de ayer de la tijera del atrio. Cuatro renglones no se debieron haber aprobado. Toca cada uno.',
        sb: { visual: 'Hoja de inspección previa en una tabla con clip; los renglones marcados llevan una marca roja al margen.', search: 'inspection checklist clipboard', build: 'Storyline: cada renglón es un botón con estado Selected; Enviar compara con los 4 renglones con error (Row2, Row3, Row5, Row6). La capa de retroalimentación lista los que faltaron con sus razones.' } },

      { type: 'download', title: 'Lista de verificación de inspección previa al uso de la MEWP', file: 'jobaids/pre-start-inspection-checklist.html', pdf: 'jobaids/pdf/pre-start-inspection-checklist.pdf',
        desc: 'Frente: elevador de pluma. Reverso: plataforma de tijera. Documentos, revisión alrededor, plataforma, prueba de funciones, área de trabajo, registro de etiquetado fuera de servicio. Lista para la tabla con clip.',
        sb: { build: 'Rise: bloque de archivo adjunto o botón que enlaza al PDF dentro del paquete del LMS.' } },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: 'Antes de tu primera subida el lunes, abre la caja del manual en la máquina que vas a operar. ¿Está el manual? ¿Es el modelo correcto? ¿La calcomanía anual tiene menos de 13 meses? Si alguna respuesta es no, primero se platica y después se sube.',
        narration: 'Para el lunes. Antes de tu primera subida, abre la caja del manual en la máquina que vas a operar. ¿Está el manual? ¿Es el modelo correcto? ¿La calcomanía anual tiene menos de trece meses? Si alguna respuesta es no, primero se platica y después se sube.' }
    ] }
  ],

  kc: { title: 'Repaso de conocimientos: inspección previa al uso y familiarización', questions: [
    { id: 'm3-kc1', question: 'En la revisión alrededor ves una gotera en una conexión hidráulica y un charquito debajo de la tornamesa. ¿Qué haces?', options: [
      { text: 'Etiqueto la máquina fuera de servicio y la reporto para reparación', correct: true, fb: 'Correcto. Una fuga en la revisión puede reventar bajo carga.' },
      { text: 'Relleno el tanque hidráulico y la vigilo', correct: false, fb: 'Rellenar esconde el problema. La conexión igual falla.' },
      { text: 'La uso hoy y la reporto al final del turno', correct: false, fb: 'Los defectos que encuentras en la inspección previa dejan la máquina en el piso.' }],
      explain: 'Los defectos encontrados en la inspección previa sacan de servicio la MEWP hasta que un mecánico calificado la repare.', cite: 'ANSI/SAIA A92.22; 1926.453(b)(2)(i)' },
    { id: 'm3-kc2', question: '¿Por qué pruebas los controles de tierra antes que los de la plataforma?', options: [
      { text: 'Pueden anular los controles de la plataforma, y así bajas a alguien que no puede bajar solo', correct: true, fb: 'Correcto. Son tus controles de rescate.' },
      { text: 'Los controles de la plataforma no funcionan hasta que se hace la prueba en tierra', correct: false, fb: 'Esa no es la razón. Son los controles que vas a necesitar en una emergencia.' },
      { text: 'No importa cuáles pruebes primero', correct: false, fb: 'Sí importa: los controles de tierra son tu forma de rescate, así que los compruebas antes de que alguien suba.' }],
      explain: 'Los controles de abajo deben poder anular los de arriba; probarlos primero comprueba tu forma de rescate.', cite: '1926.453(b)(2)(ix)' },
    { id: 'm3-kc3', question: 'La calcomanía de inspección anual de una pluma dice 09/2025. Hoy es noviembre de 2026. ¿La puedes usar?', options: [
      { text: 'No. 14 meses pasa el límite de 13 meses', correct: true, fb: 'Correcto. Vencida quiere decir que se queda abajo hasta que la inspeccionen.' },
      { text: 'Sí. Anual quiere decir una vez por año calendario', correct: false, fb: 'El límite es 13 meses después de la última anual.' },
      { text: 'Sí, si pasa la inspección previa', correct: false, fb: 'Una inspección previa no reemplaza la anual de un mecánico calificado.' }],
      explain: 'Las inspecciones anuales tocan a más tardar 13 meses después de la anual anterior.', cite: 'ANSI/SAIA A92.22' },
    { id: 'm3-kc4', question: 'En una plataforma de tijera falta el pasador de un barandal abatible. ¿Cuál es la solución?', options: [
      { text: 'Etiquetarla fuera de servicio hasta que se ponga el pasador del fabricante', correct: true, fb: 'Correcto. El barandal es la protección contra caídas en una tijera.' },
      { text: 'Ponerle un tornillo por hoy', correct: false, fb: 'Solo la pieza del fabricante. Los tornillos se aflojan.' },
      { text: 'Que el ocupante se amarre al barandal', correct: false, fb: 'Amarrarse a un barandal roto no arregla el barandal.' }],
      explain: 'En las plataformas de tijera (tratadas como andamios móviles), los barandales completos son la protección contra caídas requerida; las piezas dañadas se reparan antes de usarla.', cite: '1926.451(g)(4); 1926.451(f)(3)' }
  ] }
});
