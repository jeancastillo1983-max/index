/* ==========================================================================
   Module 2 — Check the load: weight, center of gravity, sling angles (35 min · Storyline)
   Told from the competent person's chair: Tasha checks the crew's numbers before
   she approves a pick: weight (including rigging), center of gravity, sling
   tension at the actual angle; rejects legs below 30°; sees the flatter next pick coming.
   ========================================================================== */
COURSE.addModule({
  id: 'm2', num: 2, title: 'Revisa la carga: peso, centro de gravedad y ángulos de eslinga', minutes: 35,
  build: 'Storyline',
  tagline: 'La cuadrilla te trae los números. Tú los revisas antes de que se mueva el gancho.',
  hero: 'img_m2_hero',
  objectives: [
    'Revisar el peso de la carga que da la cuadrilla, incluido el aparejo, contra etiquetas, planos y reglas prácticas, y regresar cualquier número que nadie pueda respaldar.',
    'Verificar el centro de gravedad y los puntos de enganche, y detener una carga que no va a colgar nivelada antes de que llegue a un conector.',
    'Revisar la tensión por ramal con el factor de ángulo de carga (60° 1.155, 45° 1.414, 30° 2.000), rechazar ramales a menos de 30° y planear para el siguiente izaje, que vendrá más plano.'
  ],
  citations: ['1926.32(f) (competent person)', '1926.251(a)(1)', '1926.1401 (definition of load)', 'OSHA Guidance on Safe Sling Use (rated load tables)', 'ASME B30.9'],
  jobAids: [{
    title: 'Tarjeta de ángulos y capacidad de eslingas', file: 'jobaids/sling-angle-capacity-card.html', pdf: 'jobaids/pdf/sling-angle-capacity-card.pdf',
    desc: 'Tarjeta de bolsillo: factores de ángulo de carga, tensión por ramal, ejemplos resueltos de Riverside, reducciones por tipo de enganche y por ángulo de ahorque, nota sobre D/d y pesos de materiales comunes.'
  }],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm2-l1', title: '¿Cuánto pesa?', minutes: 10, blocks: [
      { type: 'hero', kicker: 'Módulo 2', title: 'Revisa la carga',
        text: `La cuadrilla me trae un número. Mi trabajo como persona competente es revisarlo. Si nadie puede mostrar de dónde salió, el gancho no se mueve.`,
        media: 'img_m2_hero',
        narration: `Todo izaje empieza con un número. No "está ligero". No "ayer levantamos una igual". Un peso. La cuadrilla me lo trae y, como persona competente, yo lo reviso. Si nadie me puede mostrar de dónde salió, el gancho no se mueve.`,
        sb: { visual: 'Foto: viga de acero aparejada con una brida de 2 ramales, cuadrilla retirada.', search: 'steel beam crane slings', build: 'Rise: bloque Banner.' } },

      { type: 'testout', id: 'm2-testout-load', title: 'Probablemente ya sabes esto',
        text: `¿Ya has revisado muchos izajes? Contesta bien las tres y la lección de centro de gravedad queda marcada como terminada. La lección de ángulos de eslinga es para todos.`,
        questions: [
          { question: `Una viga W12×26 mide 30 pies de largo. ¿Más o menos cuánto pesa?`,
            options: [
              { text: `Unas 360 libras`, correct: false },
              { text: `Unas 780 libras`, correct: true },
              { text: `Unas 2,600 libras`, correct: false }
            ] },
          { question: `El gancho no está sobre el centro de gravedad de la carga. Al levantarla, la carga va a…`,
            options: [
              { text: `Colgar nivelada de todos modos`, correct: false },
              { text: `Inclinarse hasta que el centro de gravedad quede bajo el gancho`, correct: true },
              { text: `Girar pero quedarse nivelada`, correct: false }
            ] },
          { question: `En una brida de 2 ramales con ramales desiguales, ¿cuál ramal carga más?`,
            options: [
              { text: `El ramal más largo`, correct: false },
              { text: `El ramal más corto, el más cercano al centro de gravedad`, correct: true },
              { text: `Siempre se reparten 50/50`, correct: false }
            ] }
        ],
        skips: ['m2-l2'],
        narration: `Si llevas años revisando izajes, demuéstralo. Tres bien y te saltas la lección de centro de gravedad.`,
        sb: { build: 'Storyline: prueba de 3 preguntas; todas correctas → M2_L2_Skipped = true y marcar la lección como terminada.' } },

      { type: 'mcq', id: 'm2-q-rtu',
        question: `La hoja de izaje de Ray para la RTU dice 6,800 libras, tal cual del submittal. Bev te pide el peso en el gancho. ¿Qué decides como persona competente?`,
        options: [
          { text: `La apruebo. El submittal dice 6,800 libras.`, correct: false, fb: `Ese es el peso de la unidad. El gancho también carga el separador, las eslingas y los grilletes.` },
          { text: `Regreso la hoja: 6,800 libras más el separador y todo el aparejo. Con nuestro arreglo, 7,200 libras.`, correct: true, fb: `Correcto. La carga incluye todo lo que va debajo del gancho. Corrige el número antes de que Bev revise su tabla.` },
          { text: `Apruebo "unas 7,000". Está cerca.`, correct: false, fb: `"Está cerca" es como se pasan las tablas de cargas. Súmalo.` }
        ],
        explain: `En la Subparte CC, la "carga" es el objeto que se iza más el equipo para sujetar la carga: bloque del gancho, cables, eslingas, grilletes. En el izaje de la RTU de Riverside, el separador y el aparejo suman unas 400 libras.`,
        cite: '1926.1401 (load)',
        narration: `Decide primero. La hoja de izaje de Ray dice seis mil ochocientas libras, del submittal. ¿Le apruebas ese número a Bev o lo regresas?`,
        sb: { build: 'Storyline: escoger una, capas de retroalimentación. Mostrar gráfico con un recorte del submittal.' } },

      { type: 'table', title: 'De dónde sale el peso',
        headers: ['Fuente', 'Úsala cuando', 'Fíjate en'],
        rows: [
          ['Etiqueta del fabricante, submittal, boleta de envío', 'Equipos, RTU, paneles', 'Peso de envío vs. peso en operación; embalaje'],
          ['Planos y tablas de perfiles', 'Piezas de acero', 'W12×26 quiere decir 26 libras por pie'],
          ['Volumen × peso unitario', 'Concreto, placa, atados', 'Mide, no calcules a ojo'],
          ['Celda de carga o báscula de grúa', 'Cargas desconocidas o raras', 'El mejor número que puedes conseguir']
        ],
        note: `Pregúntale a la cuadrilla qué fuente usó. Suma el aparejo. Luego compáralo con el plan de izaje.`,
        narration: `De aquí salen los pesos. Etiquetas y submittals para equipos. Tablas de perfiles para el acero. Volumen por peso unitario para concreto y placa. Y cuando nadie sabe, una celda de carga. Cuando la cuadrilla me da un número, pregunto cuál fuente usó. Sea cual sea, suma el aparejo.` },

      { type: 'table', title: 'Reglas prácticas (verifícalas en la obra)',
        headers: ['Material', 'Peso'],
        rows: [
          ['Acero', '490 libras por pie cúbico · placa de 1 pulg. ≈ 40.8 libras por pie cuadrado'],
          ['Viga de patín ancho', 'La designación en libras por pie (W12×26 = 26 lb/pie)'],
          ['Concreto (reforzado)', '150 libras por pie cúbico'],
          ['Varilla #4 / #5 / #8', '0.668 / 1.043 / 2.670 libras por pie'],
          ['Agua', '62.4 libras por pie cúbico'],
          ['Aluminio', '≈ 165 libras por pie cúbico'],
          ['Vidrio', '≈ 162 libras por pie cúbico']
        ],
        note: `Reglas prácticas de tablas de aparejos y pesos de varilla del CRSI. Usa la etiqueta o el plano cuando lo tengas.`,
        narration: `Tráelas en la bolsa. Acero, cuatrocientas noventa libras el pie cúbico. Una viga de patín ancho pesa su segundo número por pie. Concreto, ciento cincuenta. Varilla del número cinco, más o menos una libra por pie. También vienen en tu tarjeta de ángulos de eslinga.`,
        sb: { visual: 'Tabla de dos columnas con íconos de materiales.', search: 'steel beam rebar concrete block', build: 'Rise: bloque Table. Los mismos valores van impresos en la ayuda de trabajo (tarjeta de ángulos de eslinga).' } },

      { type: 'mcq', id: 'm2-q-rebar',
        question: `La hoja de Dee para el atado de esta mañana: 60 varillas del #5, de 30 pies cada una, "unas 1,200 libras". Revisa su número. ¿Cuánto debería ser?`,
        options: [
          { text: `Unas 1,880 libras. Regrésale la hoja y enséñale las cuentas.`, correct: true, fb: `60 × 30 pies = 1,800 pies × 1.043 lb/pie ≈ 1,877 libras. Suma las eslingas. Repásalo con Dee para que la próxima vez lo detecte ella.` },
          { text: `Unas 1,200 libras. Su número está bien.`, correct: false, fb: `Eso es usando varilla del #4 a 0.668 lb/pie. Estas son del #5.` },
          { text: `Unas 4,800 libras`, correct: false, fb: `Eso sería varilla del #8 a 2.670 lb/pie.` }
        ],
        explain: `Varillas × largo × peso por pie: 60 × 30 × 1.043 = 1,877 libras. Luego suma el aparejo.`,
        cite: 'CRSI standard bar weights',
        narration: `Te toca revisar las cuentas de la cuadrilla. Sesenta varillas del número cinco, de treinta pies cada una. Dee escribió mil doscientas.`,
        sb: { build: 'Storyline: escoger una con la solución numérica resuelta en la capa de retroalimentación. Alternativa: respuesta numérica, ±50 libras.' } },

      { type: 'mcq', id: 'm2-q-panel',
        question: `Los paneles traen etiqueta de 1,100 libras. El vidriero dice: "Todos pesan más o menos igual". El panel de esquina de mañana es más grande. ¿Qué decides hoy?`,
        options: [
          { text: `Apruebo el panel de esquina con el plan de aparejo de hoy.`, correct: false, fb: `"Más o menos igual" es adivinar. Los paneles de esquina muchas veces pesan más.` },
          { text: `Detengo el panel de esquina hasta tener su propio peso, de su etiqueta o del plano de taller.`, correct: true, fb: `Cada pieza lleva su propio número. Ver hoy el problema del siguiente izaje es la parte de "peligros previsibles" de tu trabajo. <cite>1926.32(f)</cite>` },
          { text: `Le sumo 10% y lo apruebo.`, correct: false, fb: `Mejor que nada, pero sigue siendo adivinar. Consigue el número real.` }
        ],
        explain: `Cada carga necesita su propio peso. Nunca pases la capacidad nominal del aparejo, y eso no lo puedes revisar sin un número real.`,
        cite: '1926.251(a)(1)',
        narration: `Una más. El vidriero dice que todos pesan más o menos igual. El panel de esquina de mañana es más grande. ¿Qué decides hoy?` },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo',
        body: `Pregúntale a tu cuadrilla de dónde salen los pesos de los próximos tres izajes: una etiqueta, un plano o un cálculo. Si la respuesta empieza con "yo creo", todavía no tiene tu aprobación.`,
        input: true,
        narration: `Pregúntale a tu cuadrilla de dónde salen los próximos tres pesos. Si alguna respuesta empieza con "yo creo", todavía no tiene tu aprobación. Ayúdales a encontrar el número real.` },

      { type: 'continue', label: 'Siguiente: centro de gravedad' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm2-l2', title: 'Centro de gravedad', minutes: 10, blocks: [
      { type: 'text', heading: 'Decide primero',
        body: `La cuadrilla de Ray tiene una viga de 30 pies aparejada con la brida al centro. Una placa soldada hace que un extremo pese más, y Nico necesita que suba nivelada. ¿Apruebas el aparejo como está?`,
        narration: `La cuadrilla de Ray aparejó la viga al centro. Un extremo tiene soldada una placa pesada, y Nico la necesita nivelada para colocarla. ¿La apruebas? Piénsalo y luego mira el diagrama.` },

      { type: 'labeled', src: 'assets/art/dg-cg.svg',
        alt: 'Dos paneles: a la izquierda, el gancho está justo sobre el centro de gravedad y la viga cuelga nivelada; a la derecha, el gancho está hacia un lado y la viga se inclina hasta que su centro de gravedad queda bajo el gancho.',
        markers: [
          { x: 25, y: 30, title: 'Gancho sobre el CG', body: `La carga cuelga nivelada. Los ramales se la reparten según qué tan cerca está cada uno del CG.` },
          { x: 75, y: 30, title: 'Gancho fuera del CG', body: `La carga se inclina hasta que el CG queda justo bajo el gancho. Una carga inclinada se puede salir del enganche.` },
          { x: 25, y: 75, title: 'Encuentra el CG', body: `Cargas simétricas: al centro. Cargas con placas, motores o ductos: más cerca del extremo pesado. Equipos: busca la marca del CG en la etiqueta o en el plano.` },
          { x: 75, y: 75, title: 'Corrígelo antes de volarlo', body: `Levanta unas pulgadas, obsérvala, bájala y ajusta. Eso es el izaje de prueba.` }
        ],
        caption: `La carga siempre termina con su centro de gravedad bajo el gancho. Tu trabajo es revisar que la cuadrilla lo haya logrado a propósito.`,
        narration: `Esta regla nunca cambia. Una carga siempre termina con su centro de gravedad bajo el gancho. Si la aparejas bien, eso quiere decir que cuelga nivelada. Si no, se inclina hasta llegar ahí, y una carga inclinada se puede salir del enganche.`,
        sb: { visual: 'dg-cg.svg con 4 marcadores.', search: 'load center of gravity diagram rigging', build: 'Rise: Labeled Graphic, 4 marcadores.' } },

      { type: 'callout', variant: 'note', title: 'El ramal más corto carga más',
        body: `Cuando los puntos de enganche no están a la misma distancia del CG, el ramal más cercano al CG, casi siempre el más corto y empinado, carga más. Una viga de 780 libras enganchada a 12 y 18 pies de su CG: el ramal cercano carga unas 468 libras y el lejano unas 312.`,
        narration: `Cuando los puntos de enganche no están parejos, los ramales no se reparten la carga parejo. El ramal más cercano al centro de gravedad carga más. Doce pies de un lado, dieciocho del otro: el ramal cercano toma más o menos el sesenta por ciento. Escoge cada ramal para la parte más pesada.` },

      { type: 'sequence', id: 'm2-seq-cg', title: 'Cómo lograr que una carga cuelgue nivelada',
        prompt: `Pon en orden las revisiones que hace Tasha en la viga con la placa pesada.`,
        items: [
          'Conseguir el peso y buscar lo que mueve el CG (placas, accesorios)',
          'Estimar el CG y colocar los puntos de enganche para que el gancho quede sobre él',
          'Escoger cada ramal para la parte que de verdad carga',
          'Levantar unas pulgadas y observar cómo cuelga',
          'Bajarla y ajustar si se inclina, luego levantar'
        ],
        fb: `Peso, CG, ramales del tamaño correcto y luego un izaje de prueba corto. Se ajusta en el piso, nunca con la carga en el aire y las manos de alguien encima.`,
        narration: `Pon mis revisiones en orden. Fíjate en dónde queda el izaje de prueba.`,
        sb: { build: 'Storyline: arrastrar para ordenar, 5 elementos, botón Enviar; capa con el orden correcto.' } },

      { type: 'quote', speaker: 'nico', mood: 'serious',
        text: `Si sube chueca, no me la mandes a ver qué pasa. Estoy parado en una viga. Arréglala en el piso.`,
        narration: `Nico es el que está arriba. Él prefiere que lo arregles en el piso.` },

      { type: 'mcq', id: 'm2-q-cg',
        question: `Izaje de prueba: la viga sube unas pulgadas y se inclina hacia el extremo de la placa. Ray dice: "Mándala, Nico la acomoda a fuerza". ¿Qué decides?`,
        options: [
          { text: `La apruebo. Nico la puede nivelar a fuerza.`, correct: false, fb: `Nunca le pases una carga inclinada a un conector en las alturas.` },
          { text: `La detengo: se baja, se mueven los puntos de enganche hacia el extremo pesado y se hace otro izaje de prueba.`, correct: true, fb: `Exacto. Se ajusta en el piso. Detenerla es la medida correctiva inmediata que tienes autoridad para tomar. <cite>1926.32(f)</cite>` },
          { text: `Le pongo un cabo guía para mantenerla nivelada.`, correct: false, fb: `Los cabos guía controlan el giro y el balanceo. No corrigen un problema de CG.` }
        ],
        explain: `Si se inclina, el gancho no está sobre el CG. Bájala, mueve el aparejo hacia el extremo pesado y vuelve a probar.`,
        cite: 'ASME B30.9 (rigging practice)',
        narration: `El izaje de prueba se inclina hacia el extremo de la placa, y Ray quiere mandarla. Tú decides.` },

      { type: 'continue', label: 'Siguiente: el ángulo lo cambia todo' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm2-l3', title: 'Ángulos de eslinga', minutes: 15, blocks: [
      { type: 'mcq', id: 'm2-q-angle-first',
        question: `Te llegan dos planes de aparejo para el mismo panel de 1,100 libras y las mismas dos eslingas. Plan A: ramales a 60° desde la horizontal. Plan B: ramales a 30°. ¿Cuál plan pone más tensión en cada ramal?`,
        options: [
          { text: `El aparejo A, el más empinado.`, correct: false, fb: `Los ramales más empinados cargan menos. Fíjate en la calculadora.` },
          { text: `El aparejo B, el más plano. Cada ramal carga las 1,100 libras completas.`, correct: true, fb: `Correcto. A 30°, cada ramal carga el doble de su parte.` },
          { text: `Igual. La carga no cambió.`, correct: false, fb: `La carga no cambió. La tensión en cada ramal sí.` }
        ],
        explain: `Tensión por ramal = (carga ÷ ramales) × factor de ángulo de carga. Factor = 1 ÷ sen(ángulo desde la horizontal): 60° → 1.155, 30° → 2.000.`,
        cite: 'OSHA Guidance on Safe Sling Use',
        narration: `Decide primero. Dos planes para el mismo panel, las mismas eslingas, dos ángulos. ¿Qué ramales trabajan más?`,
        sb: { build: 'Storyline: escoger una, dos diagramas lado a lado, capas de retroalimentación.' } },

      { type: 'table', title: 'Factores de ángulo de carga',
        headers: ['Ángulo del ramal desde la horizontal', 'Factor (1 ÷ sen θ)', 'Cada ramal de un izaje de 2 ramales y 1,000 lb'],
        rows: [
          ['90° (vertical)', '1.000', '500 lb'],
          ['60°', '1.155', '578 lb'],
          ['50°', '1.305', '653 lb'],
          ['45°', '1.414', '707 lb'],
          ['30°', '2.000', '1,000 lb'],
          ['Menos de 30°', 'sube muy rápido', 'No lo aparejes']
        ],
        note: `Tensión por ramal = (carga ÷ número de ramales) × factor. Mide el ángulo desde la horizontal.`,
        narration: `Aquí está la tabla. A sesenta grados, multiplica la parte de cada ramal por uno punto uno cinco cinco. A cuarenta y cinco, uno punto cuatro uno cuatro. A treinta, por dos. Abajo de treinta, los números se te van de las manos, y no lo aparejas.`,
        sb: { visual: 'Tabla con íconos pequeños del ángulo del ramal.', search: 'sling angle chart', build: 'Rise: bloque Table. Los mismos valores van en la tarjeta de ángulos de eslinga.' } },

      { type: 'slingcalc', id: 'm2-calc-panel', title: 'Predícelo: el panel de muro cortina',
        intro: `Un panel de 1,100 libras en una brida de 2 ramales de eslinga sintética de banda. Cada ramal tiene capacidad nominal de 1,000 libras en vertical. Hay poco espacio arriba, así que los ramales quedan a 30°. Predice la tensión en cada ramal y luego mueve el ángulo.`,
        load: 1100, legs: 2, angle: 30, wll: 1000, slingLabel: 'Sintética de banda, 2 ramales',
        predict: { angle: 30 },
        explain: `A 30°, cada ramal carga 1,100 ÷ 2 × 2.000 = 1,100 libras, más que su capacidad de 1,000 libras. Con eslingas más largas que suban el ángulo a 60°, baja a unas 635 libras por ramal.`,
        cite: 'OSHA Guidance on Safe Sling Use · ASME B30.9',
        narration: `Predice antes de jugar. Panel de mil cien libras, dos ramales, treinta grados. ¿Cuánto carga cada ramal? Escribe tu número, luego mueve el control y mira lo que hacen las eslingas más largas.`,
        sb: { visual: 'Diagrama en vivo: gancho, dos ramales, panel; los ramales se aplanan al bajar el control; las etiquetas de tensión de cada ramal se ponen rojas cuando pasan la WLL.', search: 'n/a (custom diagram)', build: 'Storyline: respuesta numérica (±3%) → control deslizante de 15 a 90° (variable Angle). Tension = 550 / sin(Angle). Estado Red del color del ramal cuando Tension > 1000 o Angle < 30.' } },

      { type: 'dialogue', title: 'Unidad de techo, antes del izaje',
        lines: [
          { speaker: 'ray', text: `Usa las eslingas cortas en el separador. Menos cosas colgando.` },
          { speaker: 'tasha', text: `Las eslingas cortas aplanan el ángulo. A 45°, cada ramal carga más de 5,000 libras. Estas tienen capacidad de 5,000.` },
          { speaker: 'ray', text: `Son cuarenta y cinco grados. Está bien.` },
          { speaker: 'tasha', text: `Con estas eslingas no. Eslingas largas a 60°, o no firmo el plan. Hagamos las cuentas antes de que Bev la levante.` }
        ],
        narration: `Ray quiere eslingas cortas para la unidad de techo. Escucha por qué no lo apruebo y luego haz las cuentas tú.`,
        sb: { build: 'Simulación de diálogo en Storyline, 4 líneas.' } },

      { type: 'slingcalc', id: 'm2-calc-rtu', title: 'Haz las cuentas: la unidad de techo',
        intro: `7,200 libras en el gancho (RTU más separador y aparejo) colgando de una brida de 2 ramales de cable de acero. Cada ramal tiene capacidad nominal de 5,000 libras en vertical. Prueba cada opción.`,
        load: 7200, legs: 2, angle: 60, wll: 5000, slingLabel: 'Cable de acero, brida de 2 ramales',
        presets: [{ label: '60° (eslingas largas)', angle: 60 }, { label: '45° (las eslingas cortas de Ray)', angle: 45 }, { label: '30° (demasiado cortas)', angle: 30 }],
        explain: `60°: 3,600 × 1.155 ≈ 4,158 libras por ramal, menos de 5,000. 45°: 3,600 × 1.414 ≈ 5,091 libras, se pasa. 30°: 7,200 libras por ramal. Misma carga, mismas eslingas: solo cambió el ángulo.`,
        cite: 'OSHA Guidance on Safe Sling Use · ASME B30.9',
        narration: `Prueba las tres. A sesenta grados, estás por debajo de la capacidad. A cuarenta y cinco, las eslingas cortas de Ray, te pasas. A treinta, cada ramal carga la unidad completa. Misma carga. Mismas eslingas. Solo cambió el ángulo.`,
        sb: { visual: 'Diagrama en vivo: aparejo con separador arriba, dos ramales; botones de opciones.', search: 'n/a (custom diagram)', build: 'Storyline: 3 botones que fijan Angle; Tension = 3600 / sin(Angle); se completa cuando se prueban las 3.' } },

      { type: 'callout', variant: 'warning', title: 'Menos de 30°: no lo aparejes',
        body: `Los ramales planos multiplican la tensión, jalan de lado los puntos de enganche y aprietan la carga. Las tablas de aparejos llegan solo hasta 30°. Si no puedes lograr 30° o más, consigue eslingas más largas o un separador.`,
        cite: 'OSHA Guidance on Safe Sling Use',
        narration: `Abajo de treinta grados, los ramales jalan más de lado que hacia arriba. La tensión sube, los puntos de enganche reciben carga lateral y la carga se aprieta. Un plan abajo de treinta no se aprueba. Eslingas más largas o un separador. Con esas soluciones lo regresas.` },

      { type: 'callout', variant: 'note', title: 'Previsible: el siguiente izaje será más plano',
        body: `Los paneles de los pisos de arriba se colocan con menos espacio libre, y la cuadrilla va a querer eslingas más cortas para lograrlo. Ese es un peligro previsible. Revisa ahora el ángulo para la colocación más apretada y aprueba eslingas más largas o un separador antes de que vuele el primer panel.`,
        cite: '1926.32(f)',
        narration: `Esta es la parte del trabajo que es fácil pasar por alto. Los paneles de los pisos de arriba se colocan con menos espacio libre, y la cuadrilla va a acortar las eslingas para lograrlo. Eso lo puedo ver venir desde hoy. Así que reviso ahora la colocación más apretada y consigo eslingas más largas o un separador en el rack antes de que vuele el primer panel.` },

      { type: 'mcq', id: 'm2-q-tension',
        question: `El plan de la cuadrilla: una carga de 4,000 libras en una brida de 2 ramales a 45°. Revisa su número de tensión. ¿Cuánto carga cada ramal?`,
        options: [
          { text: `2,000 libras`, correct: false, fb: `Esa es la parte vertical. Multiplícala por el factor de 45°.` },
          { text: `Unas 2,828 libras`, correct: true, fb: `2,000 × 1.414 = 2,828 libras.` },
          { text: `4,000 libras`, correct: false, fb: `Eso es lo que carga cada ramal a 30°.` }
        ],
        explain: `(4,000 ÷ 2) × 1.414 = 2,828 libras por ramal.`,
        cite: 'OSHA Guidance on Safe Sling Use',
        narration: `Cuentas rápidas. Cuatro mil libras, dos ramales, cuarenta y cinco grados.` },

      { type: 'callout', variant: 'monday', title: 'Para el lunes: la tarjeta de ángulos de eslinga',
        body: `Imprime la tarjeta de ángulos y capacidad de eslingas. Antes de aprobar el siguiente izaje con brida, pide que el aparejador diga en voz alta el ángulo y el factor: "Cuarenta y cinco, uno punto cuatro". Practícalo hasta que la cuadrilla lo haga sin que tú se lo pidas.`,
        narration: `Imprime la tarjeta. Antes de aprobar el siguiente izaje con brida, pide que el aparejador diga en voz alta el ángulo y el factor. Cuarenta y cinco, uno punto cuatro. Practícalo hasta que la cuadrilla lo haga sin que tú se lo pidas.` },

      { type: 'download', title: 'Tarjeta de ángulos y capacidad de eslingas', desc: 'Factores de ángulo, tensión por ramal, ejemplos resueltos de Riverside, reducciones por enganche, pesos.',
        file: 'jobaids/sling-angle-capacity-card.html', pdf: 'jobaids/pdf/sling-angle-capacity-card.pdf' }
    ] }
  ],

  kc: { title: 'Repaso de conocimientos: Módulo 2', questions: [
    { question: `Conforme se hace más pequeño el ángulo entre un ramal de eslinga y la horizontal, la tensión en ese ramal…`,
      options: [
        { text: `Disminuye`, correct: false, fb: `Es al revés.` },
        { text: `Aumenta`, correct: true, fb: `A 30° es el doble de la parte vertical.` },
        { text: `Se queda igual`, correct: false, fb: `La carga es la misma; la tensión en el ramal no.` }
      ],
      explain: `Tensión por ramal = (carga ÷ ramales) ÷ sen(ángulo). Ángulo más chico, seno más chico, tensión más grande.`, cite: 'OSHA Guidance on Safe Sling Use' },
    { question: `Una carga de 2,400 libras en una brida de 2 ramales a 60°. Cada ramal carga más o menos:`,
      options: [
        { text: `1,200 libras`, correct: false, fb: `Solo es la parte vertical.` },
        { text: `1,386 libras`, correct: true, fb: `1,200 × 1.155.` },
        { text: `2,400 libras`, correct: false, fb: `Esa es la respuesta para 30°.` }
      ],
      explain: `(2,400 ÷ 2) × 1.155 ≈ 1,386 libras.`, cite: 'OSHA Guidance on Safe Sling Use' },
    { question: `La hoja de izaje de Ray solo trae el peso de la RTU. Antes de aprobarla, ¿qué peso necesita Bev?`,
      options: [
        { text: `Solo el peso del objeto`, correct: false, fb: `Suma lo que va debajo del gancho. Regresa la hoja.` },
        { text: `El objeto más todo el equipo para sujetar la carga (separador, eslingas, grilletes)`, correct: true, fb: `Esa es la carga.` },
        { text: `Lo que decía el plan de izaje de la semana pasada`, correct: false, fb: `Cada carga lleva su propio número.` }
      ],
      explain: `En la Subparte CC, la carga incluye el equipo para sujetar la carga, como eslingas y grilletes.`, cite: '1926.1401' },
    { question: `Estás observando el izaje de prueba y la carga se inclina. ¿Cuál es la causa y qué decides?`,
      options: [
        { text: `El gancho no está sobre el centro de gravedad. Detenerla, bajarla y ajustar los puntos de enganche.`, correct: true, fb: `Correcto. Corrígelo en el piso.` },
        { text: `Las eslingas son demasiado largas.`, correct: false, fb: `El largo cambia el ángulo, no el balance.` },
        { text: `El cabo guía es demasiado corto.`, correct: false, fb: `Los cabos guía no balancean una carga.` }
      ],
      explain: `Una carga cuelga con su CG bajo el gancho. Si se inclina, mueve el aparejo hacia el extremo pesado.`, cite: 'ASME B30.9 (rigging practice)' }
  ] }
});
