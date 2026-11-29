/* ==========================================================================
   Module 2 — Escaleras fijas: barandas, descansos y escaleras de bandejas (15 min)
   Spanish edition of ladders-stairways/content/m2.js. Same ids, structure and answer keys.
   Voice: Tasha (lead hand, competent person), first person, peer to peer ("tú").
   Facts: docs/ladders-stairways/BUILD-SPEC.md §7 (1926.1051, 1926.1052).
   ========================================================================== */
COURSE.addModule({
  id: "m2", num: 2, title: "Escaleras fijas: barandas, descansos y escaleras de bandejas", minutes: 15,
  build: "Storyline + Rise",
  tagline: "Una escalera en construcción es un peligro de caída con escalones.",
  hero: "img_m2_hero",
  objectives: [
    "Reconocer cuándo una escalera fija necesita pasamanos y baranda de escalera (4 o más peraltes, o más de 30 pulgadas de altura) y revisar sus alturas.",
    "Detectar descansos desprotegidos, puertas que abren sobre la escalera y material guardado en los escalones, y corregirlos antes de que alguien use la escalera.",
    "Mantener a la gente fuera de las escaleras de bandejas sin rellenar hasta que las bandejas se rellenen o se les pongan escalones temporales sólidos."
  ],
  citations: ["1926.1050(b)", "1926.1051(a)(1)", "1926.1051(a)(3)", "1926.1052(a)(4)", "1926.1052(a)(6)–(7)", "1926.1052(b)(1)–(3)", "1926.1052(c)(1)", "1926.1052(c)(3)", "1926.1052(c)(4)–(6)", "1926.1052(c)(12)"],
  jobAids: [{ title: "Lista de verificación para recorrer escaleras", file: "jobaids/stair-ladder-walk-checklist.html", pdf: "jobaids/pdf/stair-ladder-walk-checklist.pdf",
              desc: "Una página para el recorrido de la persona competente: barandas de escalera, pasamanos, descansos, bandejas, puertas, escaleras de mano, puntos de acceso y lo que corregiste." }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: "m2-l1", title: "Primero decide: la Escalera 2 a las 6:40", minutes: 5, blocks: [
      { type: "hero", kicker: "Módulo 2 · Escaleras fijas", title: "Barandas, descansos y escaleras de bandejas",
        text: "La Escalera 2 es el atajo al nivel 3. También son bandejas de acero que todavía no tienen concreto. La primera decisión es tuya.",
        media: "img_m2_hero",
        narration: "Módulo dos. La Escalera 2 es el atajo que todos quieren para llegar al nivel 3. También son bandejas de acero que todavía no tienen concreto. Antes de que te explique nada, la primera decisión es tuya.",
        sb: { visual: "Foto a sangre completa: escalera de acero en construcción dentro de un edificio, trabajador con todo su EPP.", search: "construction stairway steel stairs building interior", build: "Bloque banner de Rise con imagen superpuesta." } },

      { type: "scenario", id: "m2-sc-dee-pans", title: "Dee y los postes",
        intro: "Tú eres yo, Tasha. Son las 6:40, antes de la reunión de arranque. No hay reloj, pero Dee ya va en el segundo escalón.",
        start: "n1",
        nodes: {
          n1: { speaker: "dee",
            text: "Dee lleva un manojo de postes de 10 pies en un hombro y va subiendo por la Escalera 2. \"La Escalera 1 queda hasta el otro lado. Por aquí es mucho más rápido.\" Las bandejas están vacías. ¿Qué hago?",
            choices: [
              { text: "Paro a Dee abajo. Nadie camina sobre bandejas vacías. Los postes suben por la Escalera 1.", next: "n2", tone: "good", fb: "Buena decisión. Las bandejas vacías son un peligro de tropezón y de torcedura en cada escalón, y la norma no permite que la gente camine sobre ellas.", cite: "1926.1052(b)(1)" },
              { text: "Le digo a Dee que se fije en las orillas de las bandejas y que suba despacio.", next: "n2b", tone: "bad", fb: "Ir despacio no rellena una bandeja. Cada una es un borde de 1½ pulgadas y un hueco para tu bota, y Dee no se ve los pies con ese manojo encima." },
              { text: "Dejo que Dee suba y más tarde ponemos triplay sobre las bandejas.", next: "n2b", tone: "ok", fb: "La idea del triplay está bien. El momento no. Arregla la escalera antes de que alguien la use, no después." }
            ] },
          n2: { speaker: "dee",
            text: "\"Bueno, pero todos la han usado toda la semana. Hasta la gente de Nate.\" Señala hacia arriba. El lado derecho del primer tramo no tiene ninguna baranda.",
            choices: [
              { text: "Bloqueo la Escalera 2 abajo, le aviso a Marco y conseguimos escalones de madera y volvemos a poner la baranda antes de abrirla.", next: "end_good", tone: "good", fb: "Ciérrala y luego arréglala. Una barricada y un letrero aguantan mientras se ponen los escalones y la baranda.", cite: "1926.1052(c)(1)" },
              { text: "Pongo cinta de precaución en el lado abierto y dejo que la sigan usando.", next: "end_tape", tone: "bad", fb: "La cinta es una advertencia, no una baranda de escalera. Y las bandejas siguen vacías." }
            ] },
          n2b: { speaker: "dee",
            text: "A medio camino, la bota de Dee se atora en el borde de una bandeja. Suelta el manojo y busca una baranda que no existe en el lado derecho. Alcanza la del lado izquierdo. Los postes se resbalan escaleras abajo.",
            choices: [
              { text: "Bajo a Dee, cierro la escalera y arreglo las bandejas y la baranda antes de que alguien más la use.", next: "end_ok", tone: "ok", fb: "Es la solución correcta, pero llegó tarde: ya hubo un casi accidente. La escalera debió cerrarse antes de que ella pisara." , cite: "1926.1052(b)(1)" },
              { text: "Le ayudo a levantar los postes y a terminar de subirlos.", next: "end_tape", tone: "bad", fb: "No cambió nada. El siguiente que suba tiene las mismas bandejas y la misma baranda que falta." }
            ] },
          end_good: { end: true, outcome: "good", title: "La Escalera 2, cerrada hasta que esté lista",
            text: "Quince minutos y una hoja de triplay cortada en escalones. La baranda vuelve a su lugar antes del receso. Dee usa la Escalera 1. Nadie tuvo que estar a punto de caerse primero.", cite: "1926.1052(b)(1); 1926.1052(c)(1)" },
          end_ok: { end: true, outcome: "ok", title: "Arreglada, después de un casi accidente",
            text: "Dee está bien. La escalera se cierra y se arregla. Pero hizo falta un manojo tirado para hacer lo que una revisada de dos minutos pudo haber hecho a las 6:40." },
          end_tape: { end: true, outcome: "bad", title: "Como si nada",
            text: "Cinta en un lado abierto y bandejas vacías bajo cada bota. Las escaleras son uno de los lugares donde más nos lastimamos, y esta está lista para que pase. Regresa y ciérrala." }
        },
        narration: "Tú eres yo, Tasha. Son las seis cuarenta, antes de la reunión de arranque. Dee ya va en el segundo escalón con un manojo de postes. Toma la decisión.",
        sb: { visual: "Escenario con personajes: punto de vista de Tasha al pie de la Escalera 2, Dee con los postes al hombro; se ven las bandejas vacías.", search: "construction worker carrying lumber stairs", build: "Ramificación en Storyline: 4 diapositivas de decisión + 3 de resultado. Variable M2_StairCall (good/ok/bad) para el repaso del M4. Capa de retroalimentación por opción." } },

      { type: "callout", variant: "receipt", title: "El comprobante", cite: "1926.1052(b)(1)",
        body: "Nadie camina sobre escaleras de bandejas, salvo quienes construyen la escalera, hasta que cada bandeja se rellene o se le ponga madera u otro material sólido, por lo menos hasta su borde superior.",
        narration: "Aquí está el comprobante. Nadie camina sobre escaleras de bandejas, salvo la cuadrilla que las construye, hasta que cada bandeja se rellene de concreto o se le ponga madera u otro material sólido hasta su borde superior." },

      { type: "hotspot", id: "m2-hs-stair", scene: "stair", title: "Encuentra el peligro: Escalera 2",
        intro: "Dos tramos y un descanso. Toca cada peligro que veas. Dos cosas parecen estar mal y en realidad están bien. Encuentra por lo menos cuatro y luego ordena los tres que corregirías primero.",
        timeLimit: 75, minFind: 4, rank: true,
        hazards: ["pan-unfilled-in-use", "stairrail-missing", "handrail-missing", "landing-edge-open", "door-swing-landing", "stair-materials"],
        narration: "Dos tramos y un descanso. Toca cada peligro que veas. Dos cosas parecen estar mal y en realidad están bien. Encuentra por lo menos cuatro y luego ordena los tres que corregirías primero.",
        sb: { visual: "Escena ilustrada assets/art/scene-stair.svg (1600×900); regiones de content/scenes.js 'stair'.", search: "n/a (custom illustration)",
              build: "Storyline: una diapositiva, 6 zonas de peligro (opacidad 0) + 2 distractores (stairrail-good, pan-wood-filled). Variable HazFound. Temporizador suave de 75 s. Estado encontrado + capa de por qué/solución/cita por peligro. Cuando HazFound ≥ 4 o se acaba el tiempo: capa de ordenar (arrastrar los 3 principales)." } },

      { type: "callout", variant: "field-check", title: "Revisión en campo", input: true,
        body: "¿Qué escalera de tu obra usa la gente antes de que esté terminada? Escribe qué le falta ahora mismo.",
        narration: "¿Qué escalera de tu obra usa la gente antes de que esté terminada? Escribe qué le falta ahora mismo. Nadie lo ve más que tú." },

      { type: "testout", id: "m2-testout-rails", title: "Probablemente ya sabes esto",
        text: "Esta lección explica cuándo se requieren barandas y a qué altura van. Contesta bien las tres y te la puedes saltar.",
        skips: ["m2-l2"],
        questions: [
          { question: "Una escalera temporal tiene 3 peraltes y sube 24 pulgadas. ¿Necesita pasamanos y baranda de escalera?", options: [
            { text: "No: menos de 4 peraltes y 30 pulgadas o menos", correct: true, fb: "Correcto. El límite es 4 o más peraltes o más de 30 pulgadas, lo que ocurra primero." },
            { text: "Sí: toda escalera necesita barandas", correct: false, fb: "No según 1926.1052(c)(1). Por debajo de ambos límites no se exigen barandas (aunque siguen siendo buena idea)." },
            { text: "Solo si los trabajadores cargan material por ella", correct: false, fb: "Cargar material no cambia el límite: 4 peraltes o más de 30 pulgadas." }] },
          { question: "La altura del pasamanos en una escalera fija debe ser…", options: [
            { text: "De 30 a 37 pulgadas", correct: true, fb: "Correcto, medido desde la superficie del escalón en la línea de la nariz." },
            { text: "42 pulgadas, más o menos 3", correct: false, fb: "Eso es un barandal, como el de un descanso. Los pasamanos van de 30 a 37 pulgadas." },
            { text: "Por lo menos 24 pulgadas", correct: false, fb: "Muy bajo. De 30 a 37 pulgadas." }] },
          { question: "El lado abierto de un descanso de escalera necesita…", options: [
            { text: "Un sistema de barandal", correct: true, fb: "Correcto. Los descansos llevan barandal, construido según la Subparte M." },
            { text: "Un pasamanos", correct: false, fb: "El pasamanos es para tu mano en el tramo. La orilla del descanso necesita barandal." },
            { text: "Nada, si el descanso está a menos de 12 pies de altura", correct: false, fb: "No hay excepción de altura para las orillas de los descansos según 1926.1052(c)(12)." }] }
        ],
        narration: "Esta lección explica cuándo se requieren barandas y a qué altura van. Contesta bien las tres y te la puedes saltar.",
        sb: { build: "Cuestionario de 3 preguntas en Storyline; si aprueba, Skip_M2L2 = True y se marca la lección como completa; si no, continúa a la lección 2." } },

      { type: "continue", label: "Continuar a la lección 2" }
    ] },

    /* ------------------------------------------------------------------ */
    { id: "m2-l2", title: "Barandas, descansos, puertas", minutes: 5, blocks: [
      { type: "text", heading: "Cuatro peraltes o 30 pulgadas. Lo que llegue primero.",
        body: ["En cuanto una escalera tiene 4 o más peraltes, o sube más de 30 pulgadas, necesita por lo menos un <b>pasamanos</b> y una <b>baranda de escalera</b> en cada lado abierto.",
               "El pasamanos es donde se desliza tu mano. La baranda de escalera es la barrera que evita que te vayas por el lado. Son trabajos distintos; a veces los hace la misma baranda. <cite>1926.1052(c)(1)</cite>"],
        narration: "Cuatro peraltes, o más de treinta pulgadas de altura, lo que llegue primero. A partir de ahí, la escalera necesita por lo menos un pasamanos, y una baranda de escalera en cada lado abierto. El pasamanos es para tu mano. La baranda de escalera es la barrera que evita que te vayas por el lado. A veces una sola baranda hace los dos trabajos, si tiene la altura correcta." },

      { type: "match", id: "m2-match-rails", title: "Ponle los números a la escalera",
        src: "assets/art/m2-stair-rails.svg",
        alt: "Vista lateral de un tramo de escalera y un descanso: un pasamanos del lado de la pared, una baranda de escalera con riel intermedio del lado abierto, un barandal en la orilla del descanso, una línea punteada de la nariz a lo largo de las orillas de los escalones y una llave que muestra la altura total.",
        targets: [
          { id: "t-handrail", x: 30, y: 50 },
          { id: "t-stairrail", x: 55, y: 32 },
          { id: "t-midrail", x: 55, y: 50 },
          { id: "t-landing", x: 86, y: 18 },
          { id: "t-nosing", x: 42, y: 72 },
          { id: "t-rise", x: 12, y: 62 }
        ],
        tags: [
          { text: "30–37 pulg.", target: "t-handrail", fb: "Altura del pasamanos: de 30 a 37 pulgadas desde el escalón. <cite>1926.1052(c)(6)</cite>" },
          { text: "36 pulg. mín.", target: "t-stairrail", fb: "Barandas de escalera instaladas después de 1991: por lo menos 36 pulgadas. Si también sirve de pasamanos, de 36 a 37. <cite>1926.1052(c)(3), (c)(7)</cite>" },
          { text: "A media altura, aberturas ≤ 19 pulg.", target: "t-midrail", fb: "Riel intermedio, malla, rejilla o balaustres entre el riel superior y los escalones. Ninguna abertura de más de 19 pulgadas. <cite>1926.1052(c)(4)</cite>" },
          { text: "Barandal de 42 pulg. ± 3", target: "t-landing", fb: "Las orillas abiertas de los descansos llevan sistema de barandal según la Subparte M: 42 pulgadas, más o menos 3. <cite>1926.1052(c)(12)</cite>" },
          { text: "Mide desde aquí", target: "t-nosing", fb: "Las alturas de las barandas se miden desde la superficie del escalón, en línea con la cara del peralte, en la orilla delantera del escalón. <cite>1926.1052(c)(6)</cite>" },
          { text: "4+ peraltes o > 30 pulg. → barandas", target: "t-rise", fb: "Ese es el límite para pasamanos más baranda de escalera en cada lado abierto. <cite>1926.1052(c)(1)</cite>" }
        ],
        narration: "Arrastra cada número a la parte de la escalera que le corresponde. Mide las alturas de las barandas como lo hace un inspector: desde la orilla delantera del escalón.",
        sb: { visual: "assets/art/m2-stair-rails.svg, vista lateral estilo plano (sin números en la imagen).", search: "n/a (custom diagram)", build: "Arrastrar y soltar en Storyline: 6 etiquetas, 6 zonas de destino invisibles en las posiciones en % indicadas. Ajustar al centro, una etiqueta por zona, Enviar, capa de retroalimentación por etiqueta con cita." } },

      { type: "callout", variant: "tip", title: "Capataz: el empujón de 200 libras",
        body: "Cuando recorras una escalera, empuja hacia abajo y hacia afuera la baranda cerca de arriba. Tiene que aguantar 200 libras sin fallar. Si se mueve, se arregla antes de que alguien use ese tramo.",
        cite: "1926.1052(c)(5)",
        narration: "Capataces, aquí va la prueba rápida. Empuja hacia abajo y hacia afuera la baranda cerca de arriba. Tiene que aguantar doscientas libras sin fallar. Si se mueve, arréglala antes de que alguien use ese tramo." },

      { type: "cards", title: "Mito o verdad de campo: escaleras", mode: "myth",
        cards: [
          { front: "La cinta de precaución en el lado abierto está bien mientras la baranda está quitada por una entrega.", back: "La cinta es una advertencia, no una baranda de escalera. Cierra la escalera o vuelve a poner la baranda en cuanto pase la entrega.", verdict: "myth", cite: "1926.1052(c)(1)" },
          { front: "Una puerta que abre sobre el escalón de arriba necesita una plataforma.", back: "Las puertas que abren hacia una escalera necesitan una plataforma, y la puerta abierta no puede dejarle menos de 20 pulgadas de ancho útil.", verdict: "truth", cite: "1926.1052(a)(4)" },
          { front: "Una escalera de caracol está bien como acceso temporal si es firme.", back: "Las escaleras de caracol solo se permiten cuando van a ser parte permanente del edificio.", verdict: "myth", cite: "1926.1051(a)(1)" },
          { front: "Un manojo de postes estacionado una hora en el descanso no es gran cosa.", back: "Las cosas en los escalones y descansos son la forma en que la gente se tropieza en las escaleras. Mantén libre el acceso y corrige los lugares resbalosos antes de que alguien lo use.", verdict: "myth", cite: "1926.1051(a)(3); 1926.1052(a)(7)" }
        ],
        narration: "Mito o verdad de campo. Voltea cada tarjeta.",
        sb: { build: "Cuadrícula de tarjetas de Rise, 4 tarjetas; frente = afirmación, reverso = veredicto + por qué + cita." } },

      { type: "continue" }
    ] },

    /* ------------------------------------------------------------------ */
    { id: "m2-l3", title: "Escaleras de bandejas y escalones temporales", minutes: 5, blocks: [
      { type: "quote", speaker: "ray", mood: "pushback",
        text: "El concreto entra la semana que viene. Todo el mundo ha pisado esas bandejas desde el martes. Nadie se ha lastimado.",
        narration: "El concreto entra la semana que viene. Todo el mundo ha pisado esas bandejas desde el martes. Nadie se ha lastimado." },
      { type: "quote", speaker: "tasha", mood: "calm",
        text: "Nadie se ha lastimado todavía, Ray. Con una hoja de triplay y una sierra tenemos escalones antes del receso. Entonces es una escalera y no una trampa.",
        narration: "Nadie se ha lastimado todavía, Ray. Con una hoja de triplay y una sierra tenemos escalones antes del receso. Entonces es una escalera y no una trampa." },

      { type: "image", media: "img_pan_stairs", size: "wide", caption: "Escalera de bandejas de acero antes del relleno de concreto. Cada bandeja es un borde donde se atora una bota hasta que se rellena o se le ponen escalones sólidos." },

      { type: "process", title: "Cómo dejar usable la Escalera 2 antes del colado",
        steps: [
          { title: "Ciérrala", body: "Pon barricada abajo y arriba, y un letrero. Manda a la gente por la Escalera 1 hasta que esté lista." },
          { title: "Asegura las bandejas", body: "Los escalones y descansos de bandeja metálica se aseguran en su lugar antes de ponerles cualquier cosa. <cite>1926.1052(a)(5)</cite>" },
          { title: "Pon escalones sólidos", body: "Madera u otro material sólido, de todo el ancho y fondo, por lo menos hasta el borde superior de cada bandeja. <cite>1926.1052(b)(1), (b)(3)</cite>" },
          { title: "Barandas y protección del descanso", body: "Pasamanos y baranda de escalera en cada lado abierto; barandal en las orillas abiertas del descanso. <cite>1926.1052(c)(1), (c)(12)</cite>" },
          { title: "Recórrela y luego ábrela", body: "Revisa la altura de las barandas, el empujón de 200 libras, clavos o salientes, la puerta y que el paso esté libre. Luego quita la barricada." }
        ],
        narration: "Así dejamos usable la Escalera 2 antes del colado. Ciérrala. Asegura las bandejas. Pon escalones sólidos hasta el borde superior de cada bandeja. Pon las barandas y la protección del descanso. Luego recórrela, y solo entonces ábrela.",
        sb: { visual: "Cinco pasos, uno a la vez, un ícono pequeño por paso.", search: "plywood stair treads construction", build: "Bloque de proceso de Rise, 5 pasos." } },

      { type: "sort", id: "m2-sort-stairs", title: "¿Se usa ya, o primero se arregla?",
        prompt: "Estas son escaleras reales de Riverside esta semana. Toca cada una y luego toca dónde va.",
        buckets: [
          { id: "use", label: "Se puede usar ya" },
          { id: "fix", label: "Arreglar antes de que alguien la use" }
        ],
        items: [
          { text: "Escalera 1: permanente, rellena de concreto, pasamanos y baranda de escalera en ambos lados", bucket: "use", fb: "Terminada y con barandas. Es la escalera a la que mandamos a la gente." },
          { text: "Tramo de abajo de la Escalera 2: bandejas con triplay hasta el borde superior, baranda de escalera con riel intermedio, pasamanos", bucket: "use", fb: "Escalones temporales sólidos y barandas completas. Lista para usarse hasta el colado." },
          { text: "Tramo de arriba de la Escalera 2: bandejas vacías", bucket: "fix", fb: "Nadie camina sobre bandejas sin rellenar. Primero pon escalones sólidos. 1926.1052(b)(1)." },
          { text: "Andén de carga: la escalera nueva de madera de 3 escalones (24 pulgadas de altura), sin baranda", bucket: "use", fb: "Menos de 4 peraltes y menos de 30 pulgadas, así que no se exigen barandas. Una baranda sigue siendo buena idea." },
          { text: "Descanso del nivel 3: lado abierto, sin barandal", bucket: "fix", fb: "Las orillas abiertas de los descansos necesitan sistema de barandal. 1926.1052(c)(12)." },
          { text: "Escalera 2: pasamanos a 27 pulgadas sobre la línea de la nariz", bucket: "fix", fb: "Muy bajo. Los pasamanos van de 30 a 37 pulgadas. 1926.1052(c)(6)." },
          { text: "La puerta del nivel 2 abre sobre el escalón de arriba, sin plataforma", bucket: "fix", fb: "Una puerta que abre hacia una escalera necesita una plataforma de por lo menos 20 pulgadas de ancho con la puerta abierta. 1926.1052(a)(4)." }
        ],
        narration: "Estas son escaleras reales de Riverside esta semana. Toca cada una y luego toca dónde va.",
        sb: { visual: "Siete tarjetas de texto con íconos pequeños de escalera; dos zonas de destino (verde / ámbar).", build: "Arrastrar y soltar en Storyline, 2 zonas de destino, capa de retroalimentación por elemento, enviar cuando todos estén colocados. Alternativa en Rise: actividad de clasificación." } },

      { type: "callout", variant: "monday", title: "Para el lunes",
        body: "Recorre cada escalera de tu obra antes de la reunión de arranque. Barandas, pasamanos, orillas de descansos, bandejas, puertas, cosas en los escalones. Cierra lo que no pase y anota lo que corregiste.",
        narration: "Esto es para el lunes. Recorre cada escalera de tu obra antes de la reunión de arranque. Barandas, pasamanos, orillas de descansos, bandejas, puertas, y cualquier cosa estacionada en los escalones. Cierra lo que no pase y anota lo que corregiste." },

      { type: "download", title: "Lista de verificación para recorrer escaleras",
        desc: "Una página para el recorrido: escaleras fijas, escaleras de mano, puntos de acceso y un registro de acciones correctivas.",
        file: "jobaids/stair-ladder-walk-checklist.html", pdf: "jobaids/pdf/stair-ladder-walk-checklist.pdf",
        narration: "Imprime esta. Es el mismo recorrido, en una página, con un espacio para anotar lo que corregiste." },

      { type: "continue" }
    ] }
  ],

  kc: { title: "Repaso de conocimientos: escaleras fijas", questions: [
    { id: "m2-kc1", question: "Una escalera temporal tiene 5 peraltes. ¿Qué necesita en su único lado abierto?", options: [
      { text: "Un sistema de baranda de escalera, más por lo menos un pasamanos en la escalera", correct: true, fb: "Correcto. 4 o más peraltes activan las dos cosas." },
      { text: "Cinta de precaución y un letrero", correct: false, fb: "La cinta no es una baranda." },
      { text: "Nada, mientras suba menos de 6 pies", correct: false, fb: "El límite es 4 peraltes o 30 pulgadas, no 6 pies." }],
      explain: "Las escaleras con 4 o más peraltes o que suben más de 30 pulgadas necesitan por lo menos un pasamanos y una baranda de escalera en cada lado desprotegido.", cite: "1926.1052(c)(1)" },
    { id: "m2-kc2", question: "Las bandejas de la Escalera 2 están vacías y falta una semana para el concreto. La cuadrilla de Nate la quiere usar hoy. ¿Qué tiene que pasar primero?", options: [
      { text: "Ponerles a las bandejas madera u otro material sólido por lo menos hasta el borde superior de cada una", correct: true, fb: "Correcto. Entonces ya se puede usar (con las barandas puestas)." },
      { text: "Nada, si caminan con cuidado", correct: false, fb: "Nadie camina sobre bandejas sin rellenar, salvo para construir la escalera." },
      { text: "Poner abajo un letrero que diga Úsela bajo su propio riesgo", correct: false, fb: "Un letrero no rellena una bandeja." }],
      explain: "Nadie camina sobre escaleras de bandejas hasta que las bandejas se rellenen o se les ponga temporalmente material sólido por lo menos hasta el borde superior.", cite: "1926.1052(b)(1)" },
    { id: "m2-kc3", question: "Mides un pasamanos de escalera a 39 pulgadas sobre la línea de la nariz. ¿Cumple?", options: [
      { text: "No: los pasamanos van de 30 a 37 pulgadas", correct: true, fb: "Correcto. Muy alto está tan mal como muy bajo: cuesta agarrarlo." },
      { text: "Sí: más alto siempre es más seguro", correct: false, fb: "El pasamanos tiene que estar donde está tu mano. De 30 a 37 pulgadas." },
      { text: "Sí: cualquier altura entre 39 y 45 pulgadas sirve", correct: false, fb: "Ese es el rango del barandal. Los pasamanos van de 30 a 37 pulgadas." }],
      explain: "La altura del pasamanos es de 30 a 37 pulgadas desde la superficie del escalón, en línea con la cara del peralte, en la orilla delantera del escalón.", cite: "1926.1052(c)(6)" },
    { id: "m2-kc4", question: "El descanso del nivel 3 de la Escalera 2 tiene un lado abierto, a 14 pies sobre el piso de abajo. ¿Qué lo protege?", options: [
      { text: "Un sistema de barandal", correct: true, fb: "Correcto. Las orillas de los descansos llevan barandal construido según la Subparte M." },
      { text: "Un pasamanos de 30 a 37 pulgadas", correct: false, fb: "Muy bajo para la orilla de un descanso, y es el tipo de baranda equivocado." },
      { text: "Una baranda de escalera de 36 pulgadas", correct: false, fb: "Las barandas de escalera son para el tramo. Los descansos necesitan barandal." }],
      explain: "Los lados y orillas desprotegidos de los descansos de escalera deben tener sistemas de barandal que cumplan la Subparte M.", cite: "1926.1052(c)(12)" }
  ] }
});
