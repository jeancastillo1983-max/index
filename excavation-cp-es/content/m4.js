/* ==========================================================================
   Module 4 — Reading the open trench (40 min)
   Voice: Tasha, first person. Scenes: 'lateral' and 'pit' (content/scenes.js).
   Facts: docs/excavation-cp/BUILD-SPEC.md §7 (1926.651(c)–(h), (j), (l); 1926.652(f)).
   ========================================================================== */
COURSE.addModule({
  hero: 'img_m4_hero',
  id: 'm4', num: 4, title: 'Cómo leer la zanja abierta', minutes: 40,
  build: 'Storyline',
  tagline: 'La pared es solo una de las formas en que una zanja lastima a la gente.',
  objectives: [
    'Identificar los peligros existentes y previsibles dentro y alrededor de una excavación abierta: derrumbe, material excavado, equipo, cargas que caen, agua, atmósfera y caídas en el borde.',
    'Colocar los medios de salida para que nadie en una zanja de 4 pies o más tenga que recorrer más de 25 pies a lo largo, y mantener el material excavado, los materiales y el equipo a 2 pies del borde como mínimo.',
    'Probar la atmósfera antes de entrar donde se pueda esperar razonablemente una atmósfera peligrosa en excavaciones de más de 4 pies, y actuar según las lecturas.'
  ],
  citations: ['1926.651(c)(2)', '1926.651(e)', '1926.651(f)', '1926.651(g)(1)–(2)', '1926.651(h)', '1926.651(j)(2)', '1926.651(l)', '1926.501(b)(7)', '1926.652(f)', '1926.1053(b)(1)'],
  jobAids: [{ title: 'Charla de seguridad de zanjas', file: 'jobaids/trench-toolbox-talk.html', pdf: 'jobaids/pdf/trench-toolbox-talk.pdf',
              desc: 'Una charla de cinco minutos para la cuadrilla: entrar y salir, los 2 pies del borde, el cucharón, el agua y el aire.' }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm4-l1', title: 'Encuentra los peligros: lateral pluvial', minutes: 12, blocks: [
      { type: 'hero', media: 'img_m4_hero', kicker: 'Módulo 4 · Cómo leer la zanja abierta', title: 'Lo que ves desde el borde',
        text: `Antes de explicar nada, mira conmigo el lateral pluvial. Los mismos 90 segundos que tengo yo a las 7:10 antes de que entre la cuadrilla.`,
        narration: `Módulo cuatro. Antes de explicar nada, mira conmigo el lateral pluvial. Tienes los mismos noventa segundos que tengo yo a las siete y diez, antes de que la cuadrilla se meta.`,
        sb: { visual: 'Foto de una zanja abierta para servicios con una excavadora y la cuadrilla con todo su equipo de protección.', search: 'utility trench excavator pipe crew', build: 'Bloque Banner de Rise.' } },

      { type: 'hotspot', id: 'm4-lateral', scene: 'lateral', title: 'Encuentra el peligro: lateral pluvial, 7:10 a. m.',
        intro: `Toca cada peligro que veas. Algunas cosas parecen mal y no lo están. Cuando encuentres cinco, o se acabe el tiempo, ordena los tres que corregirías primero.`,
        timeLimit: 90, minFind: 5, rank: true,
        hazards: ['unprotected-walls', 'spoil-at-edge', 'no-egress', 'under-bucket', 'tension-crack', 'water-pooling', 'pipe-rolling'],
        narration: `Toca cada peligro que veas. Algunas cosas parecen mal y no lo están. Cuando encuentres cinco, o se acabe el tiempo, ordena los tres que corregirías primero.`,
        sb: { visual: 'Escena ilustrada assets/art/scene-lateral.svg (1600×900). Regiones según "lateral" en content/scenes.js.', search: 'n/a (custom illustration)',
              build: 'Storyline: una diapositiva, 7 zonas activas de peligro + 2 señuelos (opacidad 0). Variable HazFound. Temporizador de 90 s (suave). Cada zona: estado Encontrado + capa con por qué/cómo corregir/cita. Con HazFound ≥ 5 o al acabarse el tiempo: capa de Orden (arrastrar los 3 principales).' } },

      { type: 'callout', variant: 'note', title: 'Lo que de verdad pone a prueba el recorrido',
        body: `Nadie pasa por alto las paredes sin protección. Lo que agarra a la gente es todo lo demás: el montón pegado al labio, el tubo que puede rodar, la escalera a 60 pies, la grieta a dos pies del borde. Una zanja lastima desde todas las direcciones.`,
        narration: `Nadie pasa por alto las paredes sin protección. Lo que agarra a la gente es todo lo demás. El montón pegado al labio. El tubo que puede rodar. La escalera a sesenta pies. La grieta a dos pies del borde. Una zanja lastima desde todas las direcciones.` },

      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: `Son seis pies y medio de arcilla buena y van a estar ahí veinte minutos. La caja está del otro lado de la obra. Nunca hemos tenido un derrumbe.`,
        narration: `Son seis pies y medio de arcilla buena y van a estar ahí veinte minutos. La caja está del otro lado de la obra. Nunca hemos tenido un derrumbe.` },

      { type: 'callout', variant: 'receipt', title: 'El comprobante', cite: '1926.652(a)(1)',
        body: `De cinco pies para abajo necesita un sistema de protección, a menos que sea todo roca estable. Veinte minutos o veinte días, la regla es la misma. En el módulo 6 vemos cómo escogerlo. Hoy: nadie entra hasta que esté puesto.`,
        narration: `De cinco pies para abajo necesita un sistema de protección, a menos que sea todo roca estable. Veinte minutos o veinte días, la regla es la misma. En el módulo seis vemos cómo escogerlo. Por ahora: nadie entra hasta que esté puesto.` },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo', input: true,
        body: `Piensa en la última zanja abierta que recorriste. ¿Qué había a menos de dos pies del borde? Escríbelo.`,
        narration: `Revisión en campo. Piensa en la última zanja abierta que recorriste. ¿Qué había a menos de dos pies del borde? Escríbelo. Nadie más lo ve.` },

      { type: 'continue', label: 'Sigue a la lección 2' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm4-l2', title: 'Entrar y salir; lo que hay en el borde', minutes: 10, blocks: [
      { type: 'mcq', id: 'm4-ladders',
        question: `El lateral pluvial va a medir 100 pies de largo y 6½ pies de hondo. ¿Cuál es el mínimo de escaleras que cumple la regla del medio de salida, y dónde van?`,
        options: [
          { text: 'Dos: unos 25 pies hacia adentro desde cada extremo, a 50 pies una de otra', correct: true, fb: 'Correcto. Nadie en ningún punto de la zanja está a más de 25 pies de una salida.' },
          { text: 'Una, en medio', correct: false, fb: 'Alguien en cualquiera de los extremos tendría que recorrer 50 pies. El límite es 25.' },
          { text: 'Dos, una en cada extremo', correct: false, fb: 'Alguien en medio tendría que recorrer 50 pies hasta cualquiera de las dos.' },
          { text: 'Ninguna: pueden salir trepando por la caja de zanja', correct: false, fb: 'Una caja no es una escalera, y trepar por sus paredes no es un medio de salida seguro.' }
        ],
        explain: `Las zanjas de 4 pies o más necesitan una escalera fija, escalera, rampa u otro medio de salida seguro a no más de 25 pies de recorrido.`,
        cite: '1926.651(c)(2)',
        narration: `Decide primero. El lateral pluvial va a medir cien pies de largo y seis pies y medio de hondo. ¿Cuál es el mínimo de escaleras que cumple la regla, y dónde van?`,
        sb: { build: 'Opción múltiple de Storyline, 1 intento, capa de retroalimentación por opción.' } },

      { type: 'image', media: 'img_trench_ladder', size: 'inline', caption: 'Una escalera dentro de la caja, amarrada y lo bastante larga para pasar del borde. Sales por donde entraste: dentro de la protección.', narration: 'Escalera dentro de la caja, que pasa bien arriba del borde. Esa es tu salida, y se queda dentro de la protección.' },

      { type: 'art', src: 'assets/art/m4-egress.svg',
        alt: 'Vista en planta de una zanja de 100 pies con dos escaleras, cada una cubre 25 pies de recorrido hacia ambos lados, y un corte que muestra una escalera dentro de una caja de zanja que sobresale 3 pies arriba del borde de la zanja.',
        caption: 'Dos escaleras bien colocadas cubren 100 pies. Los largueros sobresalen 3 pies arriba del borde para que la gente pueda bajarse con seguridad.',
        narration: `Así se ve. Dos escaleras, cada una a veinticinco pies de un extremo, y nadie queda nunca a más de veinticinco pies de una salida. Y los largueros sobresalen tres pies arriba del borde, para que la gente pueda subirse y bajarse con seguridad.`,
        sb: { visual: 'SVG a la medida assets/art/m4-egress.svg.', search: 'trench ladder trench box', build: 'Bloque de imagen de Rise.' } },

      { type: 'dialogue', title: 'Ray y Nina, al final de la caja',
        lines: [
          { speaker: 'nina', text: `La escalera está en el otro extremo del tramo. Cuando termino de este lado, nomás me subo por los separadores.` },
          { speaker: 'ray', text: `Todos lo hacen. Es más rápido.` },
          { speaker: 'tasha', text: `Es más rápido hasta que se te resbala la bota en un tubo con una pared a tu espalda. La escalera se mueve con la caja. Cada vez que se mueve.` }
        ],
        narration: `La escalera está en el otro extremo del tramo. Cuando termino de este lado, nomás me subo por los separadores. Todos lo hacen, es más rápido. Es más rápido hasta que se te resbala la bota en un tubo con una pared a tu espalda. La escalera se mueve con la caja. Cada vez que se mueve.`,
        sb: { visual: 'Nina y Ray al final de una caja de zanja, Tasha en el borde.', search: 'pipe layer trench box ladder', build: 'Diapositiva de diálogo de Storyline.' } },

      { type: 'sort', id: 'm4-edge', title: 'El borde: ¿está bien o hay que corregirlo?',
        prompt: `Todo lo que hay alrededor del lateral esta mañana. Toca un elemento y decide.`,
        buckets: [
          { id: 'ok', label: 'Está bien así' },
          { id: 'fix', label: 'Corregir antes de que alguien entre' }
        ],
        items: [
          { text: 'Pie del montón de material excavado a 3 pies del borde', bucket: 'ok', fb: 'La regla es 2 pies como mínimo. Tres es mejor. Vigílalo conforme crece el montón. <cite>1926.651(j)(2)</cite>' },
          { text: 'Tubo de 12 pulgadas apilado a 1 pie del borde, sin calzas', bucket: 'fix', fb: 'Muévelo a 2 pies o más, o cálzalo para que no ruede adentro. <cite>1926.651(j)(2)</cite>' },
          { text: 'Compactadora estacionada justo en el labio', bucket: 'fix', fb: 'El equipo se queda a 2 pies como mínimo, o detrás de un dispositivo de retención. Su peso también carga la pared. <cite>1926.651(j)(2)</cite>' },
          { text: 'Material excavado a 2½ pies con una fila de barreras de concreto entre el montón y el borde', bucket: 'ok', fb: 'Distancia más un dispositivo de retención. Así se hace. <cite>1926.651(j)(2)</cite>' },
          { text: 'Largueros de la escalera que terminan al ras del borde de la zanja', bucket: 'fix', fb: 'Los largueros sobresalen 3 pies como mínimo arriba del descanso. <cite>1926.1053(b)(1)</cite>' },
          { text: 'Pasarela de tablones sobre una zanja de 7 pies de hondo, sin barandales', bucket: 'fix', fb: 'Las pasarelas sobre una excavación a 6 pies o más del fondo necesitan barandales. <cite>1926.651(l)</cite>' },
          { text: 'Escaleras a 50 pies una de otra en una zanja de 100 pies, a 25 pies de cada extremo', bucket: 'ok', fb: 'Nadie a más de 25 pies de una salida. <cite>1926.651(c)(2)</cite>' }
        ],
        narration: `Todo lo que hay alrededor del lateral esta mañana. Toca un elemento y decide: está bien así, o hay que corregirlo antes de que alguien entre.`,
        sb: { visual: 'Siete tarjetas con íconos pequeños (montón, tubo, compactadora, barrera, escalera, tablón).', build: 'Arrastrar y soltar de Storyline, 2 destinos, retroalimentación por elemento.' } },


      { type: 'callout', variant: 'tip', title: 'Dos pies es el mínimo, no la meta',
        body: `Planea el material excavado antes del primer cucharón. Escoge el lado, marca una línea a 2 pies o más y avísale al operador. Un montón pesado carga la pared aunque cumpla la regla, así que entre más lejos, mejor.`,
        narration: `Dos pies es el mínimo, no la meta. Planea el material excavado antes del primer cucharón. Escoge el lado, marca una línea a dos pies o más y avísale al operador. Un montón pesado carga la pared aunque cumpla la regla, así que entre más lejos, mejor.` },

      { type: 'continue' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm4-l3', title: 'Equipo, cargas y golpes', minutes: 8, blocks: [
      { type: 'quote', speaker: 'wes', mood: 'proud',
        text: `Llevo veintidós años girando cucharones sobre cuadrillas de tubería. Sé dónde está cada quien.`,
        narration: `Llevo veintidós años girando cucharones sobre cuadrillas de tubería. Sé dónde está cada quien.` },

      { type: 'scenario', id: 'm4-bucket', title: 'Wes y el cucharón',
        intro: `El lateral, 9:30 a. m. Nina está colocando tubo. Wes está cargando la siguiente sección con el cucharón sobre la zanja.`,
        start: 'swing',
        nodes: {
          swing: { speaker: 'wes', text: `"Nina, espérate, te dejo la cama de material ahí junto. Dos segundos."`,
            choices: [
              { text: 'Para el giro. Nina se aparta zanja abajo antes de que pase algo sobre ella.', next: 'truck', tone: 'good', fb: 'Nadie debajo de una carga que maneja equipo de excavación. Ni por dos segundos.', cite: '1926.651(e)' },
              { text: 'Dile a Nina que no le quite el ojo al cucharón.', next: 'end_watch', tone: 'bad', fb: 'Mirar el cucharón no detiene una piedra ni una manguera hidráulica que revienta.' }
            ] },
          truck: { speaker: 'tasha', text: `Diez minutos después, un camión de volteo se echa de reversa hacia el borde para llevarse material. Desde la cabina, el chofer no ve dónde está el borde.`,
            choices: [
              { text: 'Pon un tope de madera en el piso y dale al chofer un señalero con señales de mano.', next: 'end_good', tone: 'good', fb: 'Un sistema de advertencia cuando el operador no ve el borde.', cite: '1926.651(f)' },
              { text: 'Que todos salgan de la zanja hasta que se vaya el camión, y luego hazle señas para que se eche para atrás.', next: 'end_ok', tone: 'ok', fb: 'Saca a la gente, pero el camión todavía puede meter una llanta en el borde y llevarse la pared.' }
            ] },
          end_good: { end: true, outcome: 'good', title: 'Mañana aburrida. Perfecto.',
            text: `Nina coloca cuatro tramos sin que nada le pase por encima de la cabeza. El camión se para en el tope cada vez. Wes refunfuña por el giro extra y luego se acostumbra.`,
            cite: '1926.651(e)–(f)' },
          end_ok: { end: true, outcome: 'ok', title: 'La gente afuera, el borde expuesto',
            text: `El chofer se echa de reversa con una seña y deja caer una llanta trasera tan cerca que agrieta el labio. No hay nadie en la zanja, así que nadie sale lastimado. Pero ahora la pared tiene una grieta y una carga encima, y vas a tener que volver a inspeccionar antes de que alguien entre.`,
            cite: '1926.651(f); 1926.651(k)(1)' },
          end_watch: { end: true, outcome: 'bad', title: 'Una piedra del cucharón',
            text: `Una piedra del tamaño de una pelota de softbol rueda del filo del cucharón y pega en el tubo a un pie de la mano de Nina. Nadie sale lastimado, pero ella ya no confía en el giro. Yo tampoco.`,
            cite: '1926.651(e)' }
        },
        narration: `Nueve y media. Nina está colocando tubo y Wes está cargando material para la cama con el cucharón sobre la zanja. Toma las decisiones.`,
        sb: { visual: 'Cucharón de excavadora sobre la zanja; tubero en la zanja; después un camión de volteo en reversa hacia el borde.', search: 'excavator bucket over trench pipe laying', build: 'Ramificación de Storyline: 2 diapositivas de decisión, 3 finales.' } },

      { type: 'art', src: 'assets/art/scene-lateral.svg', alt: 'Lateral pluvial con la excavadora trabajando en el borde de la zanja y un trabajador en la zanja debajo del cucharón.', caption: 'Las rutas de giro y de reversa se planean antes del primer cucharón, no durante.' },

      { type: 'accordion', title: 'Golpes alrededor de una zanja',
        items: [
          { title: 'Debajo del cucharón', body: `Nadie debajo de cargas que maneja equipo de izaje o de excavación. Apártate antes del giro. <cite>1926.651(e)</cite>` },
          { title: 'Carga de camiones', body: `Mantente lejos de cualquier vehículo que se esté cargando o descargando: material que se derrama y que cae. <cite>1926.651(e)</cite>` },
          { title: 'Reversa hacia el borde', body: `Si el operador no ve el borde: barricadas, señales de mano o mecánicas, o topes. Cuando se pueda, haz que el terreno baje en dirección contraria a la zanja. <cite>1926.651(f)</cite>` },
          { title: 'Piedras y tierra sueltas', body: `Quita el material suelto de la cara, o pon barricadas. Lo que cae seis pies pega como un ladrillo. <cite>1926.651(j)(1)</cite>` },
          { title: 'Trabajar arriba de alguien', body: `En una cara en talud o escalonada, nadie trabaja arriba de otra persona a menos que la de abajo esté protegida contra material que cae o rueda. <cite>1926.652(f)</cite>` }
        ],
        narration: `Los golpes alrededor de una zanja vienen de cinco lugares: debajo del cucharón, cerca de los camiones que se cargan, el equipo que se echa de reversa hacia el borde, piedras y tierra sueltas en la cara, y gente trabajando arriba de otra gente.`,
        sb: { build: 'Acordeón de Rise, 5 elementos.' } },

      { type: 'continue' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm4-l4', title: 'Agua y aire', minutes: 10, blocks: [
      { type: 'hotspot', id: 'm4-pit', scene: 'pit', title: 'Encuentra el peligro: fosa del elevador',
        intro: `La fosa del elevador, 8 pies de hondo en arena y relleno viejo. Encuentra por lo menos cuatro peligros. Fíjate en los que no se ven.`,
        minFind: 4,
        hazards: ['slope-too-steep', 'generator-exhaust', 'edge-no-barrier', 'worker-on-face-above', 'seepage-face', 'footing-undermined'],
        narration: `La fosa del elevador, ocho pies de hondo en arena y relleno viejo. Encuentra por lo menos cuatro peligros. Fíjate en los que no se ven.`,
        sb: { visual: 'Escena ilustrada assets/art/scene-pit.svg (1600×900). Regiones según "pit" en content/scenes.js.', search: 'n/a (custom illustration)', build: 'Diapositiva de zonas activas de Storyline, 6 peligros + 2 señuelos, sin temporizador; capa de retroalimentación por peligro.' } },

      { type: 'scenario', id: 'm4-manhole', title: 'La conexión en el pozo de visita',
        intro: `Sábado, 10:40 a. m. La zanja llega al pozo de visita del drenaje sanitario a 11 pies. Una bomba de gasolina está trabajando en el borde. Nina está por bajar a hacer el corte.`,
        start: 'q1',
        nodes: {
          q1: { speaker: 'nina', text: `"La caja está puesta, la escalera adentro. Me tardo diez minutos en el corte."`,
            choices: [
              { text: 'Detenla. Prueba el aire en el fondo con un medidor de cuatro gases calibrado antes de que baje.', next: 'read', tone: 'good', fb: 'Un drenaje en servicio y el escape de un motor: se puede esperar razonablemente una atmósfera peligrosa, y la zanja tiene más de 4 pies.', cite: '1926.651(g)(1)(i)' },
              { text: 'Está al aire libre. En las zanjas no hay aire malo.', next: 'end_bad', tone: 'bad', fb: 'Los gases del drenaje y el escape pesan más que el aire y se juntan en el fondo.' }
            ] },
          read: { speaker: 'tasha', text: `El medidor en el fondo marca oxígeno 19.1 %, CO subiendo y una lectura baja de gas inflamable cerca del pozo.`,
            choices: [
              { text: 'Nadie entra. Mueve la bomba lejos y a favor del viento, ventila la zanja y vuelve a probar hasta que las lecturas sean normales. Sigue probando mientras ella trabaja.', next: 'end_good', tone: 'good', fb: 'Abajo de 19.5 % de oxígeno hay deficiencia de oxígeno. Contrólalo y sigue revisando.', cite: '1926.651(g)(1)(ii)–(iv)' },
              { text: 'Está casi normal. Que baje rápido y suba luego luego.', next: 'end_ok', tone: 'bad', fb: 'Casi normal sigue siendo deficiencia de oxígeno, y estaba empeorando.' }
            ] },
          end_good: { end: true, outcome: 'good', title: 'Aire limpio, luego a trabajar',
            text: `Veinte minutos con un ventilador y la bomba en otro lugar, y el medidor marca limpio. Nina trae el medidor puesto mientras hace el corte. Se mantiene limpio. Perdiste veinte minutos y nadie bajó a un aire que estaba empeorando.`,
            cite: '1926.651(g)(1)' },
          end_ok: { end: true, outcome: 'bad', title: 'Mareada en el fondo',
            text: `A los seis minutos, Nina dice que se siente mareada. Sale por su cuenta, se sienta en la banqueta y a los diez minutos está bien. El medidor tenía razón. Ventila, vuelve a probar y luego entra.`,
            cite: '1926.651(g)(1)(ii)' },
          end_bad: { end: true, outcome: 'bad', title: 'El aire que no ves',
            text: `El escape de la bomba se ha estado metiendo a la zanja toda la mañana y el pozo está soltando gas del drenaje. A Nina le da dolor de cabeza y sale antes de tiempo. La solución era un medidor, un ventilador y mover la bomba.`,
            cite: '1926.651(g)(1)(i)' }
        },
        narration: `Sábado en la mañana. La zanja llega al pozo de visita a once pies, una bomba de gasolina está trabajando en el borde y Nina está por bajar. Toma la decisión.`,
        sb: { visual: 'Caja de zanja en el pozo de visita; bomba de gasolina en el borde; Tasha con un medidor de cuatro gases.', search: 'four gas monitor confined space trench', build: 'Ramificación de Storyline: 2 decisiones, 3 finales; gráfico con la pantalla del medidor en la diapositiva "read".' } },


      { type: 'table', title: 'Los números, en un solo lugar',
        headers: ['Qué', 'La regla', 'Comprobante'],
        rows: [
          ['Medio de salida', 'Escalera fija, escalera o rampa en zanjas de 4 pies o más; no más de 25 pies de recorrido', '1926.651(c)(2)'],
          ['Escalera', 'Largueros a 3 pies como mínimo arriba del descanso', '1926.1053(b)(1)'],
          ['Material excavado, materiales, equipo', 'A 2 pies del borde como mínimo, o dispositivos de retención, o ambos', '1926.651(j)(2)'],
          ['Prueba de atmósfera', 'Antes de entrar a excavaciones de más de 4 pies donde se pueda esperar razonablemente una atmósfera peligrosa', '1926.651(g)(1)(i)'],
          ['Oxígeno', 'Abajo de 19.5 % hay deficiencia de oxígeno: ventilar o usar protección respiratoria', '1926.651(g)(1)(i)–(ii)'],
          ['Gas inflamable', 'Mantener en 20 % o menos del límite inferior de inflamabilidad', '1926.651(g)(1)(iii)'],
          ['Equipo de rescate', 'Disponible a la mano donde exista o pueda formarse una atmósfera peligrosa', '1926.651(g)(2)(i)'],
          ['Pasarelas', 'Sobre excavaciones; barandales cuando estén a 6 pies o más sobre el nivel de abajo', '1926.651(l)']
        ],
        note: 'La charla de seguridad de zanjas trae la misma tabla.',
        narration: `Aquí están los números en un solo lugar. Medio de salida a no más de veinticinco pies cuando hay cuatro pies de hondo. Largueros de la escalera tres pies arriba. Material excavado y equipo a dos pies del borde. Prueba el aire en más de cuatro pies donde se pueda esperar razonablemente aire malo. Abajo de diecinueve y medio por ciento de oxígeno hay deficiencia. El gas inflamable se mantiene en veinte por ciento o menos del límite inferior.`,
        sb: { build: 'Bloque Table de Rise.' } },

      { type: 'callout', variant: 'warning', title: 'Agua en el fondo',
        body: `Nadie trabaja en una zanja donde hay agua estancada o entrando a menos que hayas tomado precauciones de verdad: sacarla con bomba con alguien vigilando la bomba, un sistema de soporte hecho para eso, o arnés y cuerda salvavidas. El agua también debilita las paredes, así que vuelve a inspeccionar.`,
        cite: '1926.651(h)(1)–(2)',
        narration: `Agua en el fondo. Nadie trabaja donde hay agua estancada o entrando a menos que hayas tomado precauciones de verdad: sacarla con bomba con alguien vigilando la bomba, un sistema de soporte hecho para condiciones mojadas, o arnés y cuerda salvavidas. El agua también debilita las paredes, así que vuelve a inspeccionar.` },

      { type: 'video', media: 'vid_m4', caption: 'Peligros dentro y alrededor de una zanja abierta (video en inglés).',
        watchFor: `Fíjate en los peligros que no son las paredes: material excavado, equipo, agua y aire.`,
        narration: `Fíjate en los peligros que no son las paredes: material excavado, equipo, agua y aire.`,
        sb: { visual: 'Video de YouTube incrustado con imagen de portada.', search: 'n/a (web video)', build: 'Rise Multimedia > Embed; Web Object de Storyline.' } },

      { type: 'download', title: 'Charla de seguridad de zanjas', file: 'jobaids/trench-toolbox-talk.html', pdf: 'jobaids/pdf/trench-toolbox-talk.pdf',
        desc: 'Cinco minutos en la reunión de arranque de las 6:30: entrar y salir, los 2 pies del borde, el cucharón, el agua y el aire. Con la tabla de números.',
        sb: { build: 'Adjunto o botón de Rise con enlace al PDF.' } },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: `En tu próxima zanja abierta, recórrela completa antes de que alguien se meta. Cuenta los pasos hasta cada escalera, revisa la línea de 2 pies en los dos lados y pregúntate: ¿qué hay en el aire allá abajo? Corrige una cosa antes de las 9 a. m.`,
        narration: `Para el lunes. En tu próxima zanja abierta, recórrela completa antes de que alguien se meta. Cuenta los pasos hasta cada escalera, revisa la línea de dos pies en los dos lados y pregúntate qué hay en el aire allá abajo. Corrige una cosa antes de las nueve.` }
    ]}
  ],

  kc: { title: 'Repaso de conocimientos: cómo leer la zanja abierta', questions: [
    { id: 'm4-kc1', question: `Una zanja tiene 5 pies de hondo y 80 pies de largo. ¿Dónde se necesita medio de salida?`, options: [
      { text: 'A no más de 25 pies de recorrido para todos los que estén en la zanja', correct: true, fb: 'Correcto: 4 pies o más, 25 pies de recorrido como máximo.' },
      { text: 'Solo en cada extremo', correct: false, fb: 'Alguien en medio quedaría a 40 pies de una escalera.' },
      { text: 'No se necesita en menos de 6 pies', correct: false, fb: 'El límite es 4 pies.' }],
      explain: 'Las zanjas de 4 pies o más necesitan escalera fija, escalera, rampa u otro medio de salida seguro para que nadie tenga que recorrer más de 25 pies.', cite: '1926.651(c)(2)' },
    { id: 'm4-kc2', question: `¿A qué distancia del borde hay que mantener el material excavado, los materiales y el equipo (sin dispositivos de retención)?`, options: [
      { text: 'A 2 pies como mínimo', correct: true, fb: 'Correcto.' },
      { text: 'A 1 pie como mínimo', correct: false, fb: 'El mínimo es 2 pies.' },
      { text: 'A una distancia igual a la profundidad de la zanja', correct: false, fb: 'Es buena práctica con cargas pesadas, pero la regla es 2 pies o dispositivos de retención.' }],
      explain: 'Mantén los materiales y el equipo a 2 pies del borde como mínimo, usa dispositivos de retención, o ambos.', cite: '1926.651(j)(2)' },
    { id: 'm4-kc3', question: `Antes de que alguien entre a una zanja de 11 pies junto a un pozo de visita de drenaje en servicio, ¿qué se requiere?`, options: [
      { text: 'Probar la atmósfera, porque se puede esperar razonablemente una atmósfera peligrosa', correct: true, fb: 'Correcto.' },
      { text: 'Nada: las zanjas están al aire libre', correct: false, fb: 'Los gases se juntan en el fondo.' },
      { text: 'Solo un ventilador funcionando arriba', correct: false, fb: 'Ventilar es un control. Igual pruebas primero, y sigues probando.' }],
      explain: 'Donde se pueda esperar razonablemente deficiencia de oxígeno o una atmósfera peligrosa, prueba antes de entrar a excavaciones de más de 4 pies.', cite: '1926.651(g)(1)(i)' },
    { id: 'm4-kc4', question: `Un camión de volteo tiene que echarse de reversa hasta el borde de la zanja y el chofer no ve el borde. ¿Qué se requiere?`, options: [
      { text: 'Un sistema de advertencia: barricadas, señales de mano o mecánicas, o topes', correct: true, fb: 'Correcto.' },
      { text: 'Con la alarma de reversa basta', correct: false, fb: 'La alarma avisa a la gente detrás del camión. No le muestra el borde al chofer.' },
      { text: 'Nada si la zanja está vacía', correct: false, fb: 'El borde igual puede fallar bajo la llanta.' }],
      explain: 'Cuando el equipo móvil se acerca al borde y el operador no lo ve con claridad, usa un sistema de advertencia.', cite: '1926.651(f)' }
  ]}
});
