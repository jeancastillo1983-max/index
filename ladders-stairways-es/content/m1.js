/* ==========================================================================
   Module 1 — Tu autoridad y el plan de acceso (15 min) · nivel persona competente (v2)
   Spanish edition of ladders-stairways/content/m1.js. Same ids, structure and answer keys.
   Abre el curso. Aprendiz = la persona competente que planea el acceso y aprueba, corrige
   o para el uso de escaleras de mano y escaleras fijas de la cuadrilla.
   Voice: Tasha (recién designada persona competente), primera persona, de tú a tú.
   Facts: docs/ladders-stairways/BUILD-SPEC.md §7/§7a (1926.32(f); 1926.1051(a), (a)(1)–(4), (b);
   1926.1053(a)(7), (a)(12), (b)(3), (b)(4), (b)(12), (b)(19); ANSI A14).
   ========================================================================== */
COURSE.addModule({
  id: 'm1', num: 1, title: 'Tu autoridad y el plan de acceso', minutes: 15,
  build: 'Rise + Storyline',
  tagline: 'Antes de que alguien suba, alguien ya decidió cómo va a subir. En esta obra, ese alguien eres tú.',
  hero: 'img_m1_hero',
  objectives: [
    'Explicar el deber de la persona competente de identificar los peligros existentes y previsibles de escaleras de mano y escaleras fijas, y su autoridad para tomar medidas correctivas de inmediato.',
    'Planear el acceso a un área de trabajo: una escalera fija o de mano en cada desnivel de 19 pulgadas o más, suficiente acceso para el tamaño de la cuadrilla y el tráfico, un punto de acceso despejado y la protección puesta antes de empezar el trabajo.',
    'Tomar la decisión de selección para la cuadrilla: tipo de escalera, clasificación de carga contra la carga real y largueros no conductores cerca de equipo energizado.'
  ],
  citations: ['1926.32(f)', '1926.1050(a)', '1926.1051(a)', '1926.1051(a)(1)', '1926.1051(a)(2)', '1926.1051(a)(3)', '1926.1051(a)(4)', '1926.1051(b)', '1926.1053(a)(7)', '1926.1053(b)(3)', '1926.1053(b)(4)', '1926.1053(b)(12)', '1926.1053(b)(19)', 'ANSI A14.1 / A14.2 / A14.5'],
  jobAids: [{ title: 'Tarjeta del plan de acceso', file: 'jobaids/access-plan-card.html', pdf: 'jobaids/pdf/access-plan-card.pdf',
              desc: 'Frente: planea el acceso a un área de trabajo y toma la decisión de selección de escaleras. Reverso: las revisiones del armado que apruebas, regresas o paras.' }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm1-l1', title: 'Decide primero: el plan de acceso de Nate para las 7:05', minutes: 5, blocks: [
      { type: 'hero', kicker: 'Módulo 1 · Tu autoridad y el plan de acceso', title: 'Persona Competente en Escaleras de Mano y Escaleras Fijas',
        text: `En este curso no subes tú. Tú decides quién sube, en qué, y si el trabajo sigue o no.`,
        media: 'img_course_hero',
        narration: `Qué bueno verte otra vez en Riverside. Soy Tasha, y me acaban de nombrar persona competente en escaleras de mano y escaleras fijas en esta obra. Eso quiere decir que yo no soy la que sube. Soy la que dice sí, todavía no, o alto. Durante los próximos setenta y cinco minutos, tú también.`,
        sb: { visual: 'Foto a toda la pantalla: cuadrilla en una jornada de seguridad frente a una estructura de acero, todos con EPP.', search: 'construction foreman crew briefing hard hats', build: 'Rise: página de portada + bloque Banner con imagen superpuesta.' } },

      { type: 'charintro', characters: ['tasha', 'ray', 'dee', 'marco', 'nate', 'rosa'],
        narration: `Las personas sobre las que vas a tomar decisiones. Ray, nuestro capataz, veintiocho años en el oficio y no se le olvida decirlo. Dee, nuestra aprendiz, que copia lo que haga la cuadrilla. Marco, el superintendente, con la fecha del dueño en su escritorio. Nate lleva al subcontratista de tablaroca, doce personas y un montón de escaleras. Y Rosa, electricista oficial en el nivel 4.`,
        sb: { visual: 'Seis tarjetas de personajes: avatar ilustrado, nombre, puesto, una línea.', search: 'construction crew portraits hard hats', build: 'Rise: cuadrícula de tarjetas (6) o Imagen y texto x6.' } },

      { type: 'labeled', src: 'assets/art/riverside-interior.svg',
        alt: 'Corte de Riverside Medical Office en la fase de acabados interiores: el escalón del andén de carga, la Escalera 1, la Escalera 2 de bandejas, un entrepiso en el nivel 2, las instalaciones en bruto del nivel 4 y una escotilla al techo con una escalera de gato.',
        markers: [
          { x: 8, y: 88, title: 'Escalón del andén de carga', body: `Un desnivel de 24 pulgadas sin escalera. A tu plan de acceso le falta algo. <em>Módulo 1</em>` },
          { x: 18, y: 45, title: 'Escalera 1', body: `Escalera permanente, barandas terminadas. Igual te toca auditarla. <em>Módulo 2</em>` },
          { x: 38, y: 55, title: 'Escalera 2: de bandejas', body: `Bandejas de acero, todavía sin concreto. Abierta o cerrada, la decisión es tuya. <em>Módulo 2</em>` },
          { x: 62, y: 68, title: 'Entrepiso del nivel 2', body: `Una escalera de extensión, veinte personas. Apruebas el armado o lo regresas. <em>Módulos 1 y 3</em>` },
          { x: 55, y: 22, title: 'Instalaciones del nivel 4', body: `Escaleras junto a tableros energizados. Tu decisión de selección. <em>Módulos 1 y 3</em>` },
          { x: 80, y: 10, title: 'Escotilla del techo', body: `Una escalera de gato hasta una escotilla. Escotilla abierta, hueco abierto. <em>Módulo 3</em>` }
        ],
        caption: `Toca cada marcador. Cada uno de estos lugares necesita una decisión tuya antes de que termine el curso.`,
        narration: `Así está la obra ahorita. La estructura está terminada, el techo está puesto y estamos adentro. Tablaroca en los niveles uno a tres, instalaciones en el cuatro. Cada punto de este dibujo es una decisión que alguien tiene que tomar. Tócalos uno por uno.`,
        sb: { visual: 'assets/art/riverside-interior.svg con 6 marcadores.', search: 'building interior construction cutaway', build: 'Rise: bloque Labeled Graphic, 6 marcadores en las posiciones % indicadas.' } },

      { type: 'stats',
        items: [
          { value: '81%', label: 'de las lesiones por caída de trabajadores de la construcción atendidas en salas de emergencia de EE. UU. involucraron una escalera', source: 'CDC MMWR 63(16), Occupational Ladder Fall Injuries, United States, 2011 (2014)' },
          { value: '1 de 4', label: 'caídas mortales a un nivel inferior en la construcción privada involucraron una escalera (2011–14)', source: 'BLS, The Economics Daily, 2016' },
          { value: 'Top 10', label: 'Escaleras (1926.1053) es una de las normas que OSHA más cita: lugar #5 en el año fiscal 2026, preliminar', source: 'OSHA Top 10 Most Frequently Cited Standards, FY2026 (preliminar, oct 2025 a ago 2026)' }
        ],
        note: `La mayoría de esas caídas empiezan con una decisión que se tomó antes de que alguien subiera: cuál escalera, cuántas, puesta dónde. Esas decisiones ahora son tuyas.`,
        narration: `El ochenta y uno por ciento de las lesiones por caída en la construcción que llegan a la sala de emergencias involucran una escalera. Más o menos una de cada cuatro de nuestras caídas mortales también. Y las escaleras están cada año entre las diez normas que OSHA más cita. Casi todas empezaron con una decisión tomada en el piso. Cuál escalera. Cuántas. Puesta dónde. Esas decisiones ahora son tuyas.`,
        sb: { visual: 'Tres recuadros de cifras; los números suben con animación.', search: 'ladder safety statistics icons', build: 'Rise: bloque Statement o Imagen y texto en tres columnas. Cifras verificadas en docs/ladders-stairways/BUILD-SPEC.md §7a.' } },

      { type: 'quote', speaker: 'nate', mood: 'calm',
        text: `La entrega de tablaroca es a las 7:05. Catorce de mis tablaroqueros más los seis electricistas de Rosa subiendo al entrepiso. Una escalera. Que se turnen. ¿Te parece?`,
        narration: `La entrega de tablaroca es a las siete y cinco. Catorce de mis tablaroqueros más los seis electricistas de Rosa subiendo al entrepiso. Una escalera. Que se turnen. ¿Te parece?` },

      { type: 'scenario', id: 'm1-sc-mezz', title: 'Decide primero: ¿apruebas, regresas o paras?',
        intro: `El plan de Nate: veinte personas, una escalera de extensión hasta un entrepiso de 8 pies, una mañana de cargas subiendo y gente bajando al mismo tiempo. Quiere tu visto bueno. Toma la decisión antes de que te diga la regla.`,
        start: 'ask',
        nodes: {
          ask: { speaker: 'nate', text: `Son nada más veinte. La regla es veinticinco, ¿no? Con una escalera estamos bien.`,
            choices: [
              { text: `Lo regresas: son menos de 25, pero subir y bajar al mismo tiempo es tráfico en dos sentidos. Que agregue una segunda escalera o una de doble listón antes de la entrega.`, next: 'good', tone: 'good', fb: `Buena decisión. Son dos condiciones, no una: 25 personas, o tráfico en dos sentidos al mismo tiempo.`, cite: '1926.1051(a)(2)' },
              { text: `Lo apruebas. Veinte es menos de 25, y turnarse funciona.`, next: 'ok', tone: 'ok', fb: `Te acordaste de la mitad de la regla. Lo de "turnarse" dura hasta el receso.` },
              { text: `Lo apruebas si se pasan el material de mano en mano para que suban menos.`, next: 'bad', tone: 'bad', fb: `Eso cambia un problema por otro. La pregunta del acceso sigue abierta.` }
            ] },
          good: { end: true, outcome: 'good', title: 'Segunda escalera a las 7:15',
            text: `Nate refunfuña, luego agarra una segunda escalera de extensión y la pone en el otro extremo del entrepiso. Se sube por una, se baja por la otra. La entrega llega a tiempo. Eso es lo que casi siempre cuesta el "no" de una persona competente: diez minutos.`,
            cite: '1926.1051(a)(2)' },
          ok: { end: true, outcome: 'ok', title: '9:30, hora del café',
            text: `Catorce personas quieren bajar mientras dos electricistas suben con tubo conduit. Alguien se columpia por fuera del larguero para pasar. Esta vez nadie se cae. Aprobaste un plan que la regla no permite: 25 <em>o</em> tráfico en dos sentidos.`,
            cite: '1926.1051(a)(2)' },
          bad: { end: true, outcome: 'bad', title: 'Sigue una escalera, ahora con cargas',
            text: `Suben menos, pero ahora hay gente inclinándose fuera de la escalera para pasar cajas, y el receso igual manda tráfico en los dos sentidos. Arregla primero el acceso: una segunda escalera o una escalera de doble listón.`,
            cite: '1926.1051(a)(2); 1926.1053(b)(22)' }
        },
        narration: `El plan de Nate. Veinte personas, una escalera de extensión, un entrepiso de ocho pies, y una mañana de cargas subiendo mientras la gente baja. Quiere tu visto bueno. Toma la decisión antes de que te diga la regla.`,
        sb: { visual: 'Nate y Tasha al pie de una escalera de extensión que sube al entrepiso del nivel 2; carritos de tablaroca atrás.', search: 'construction extension ladder platform workers',
              build: 'Storyline con ramificación: 1 diapositiva de decisión (3 opciones: regresar / aprobar / aprobar con condición), 3 diapositivas de resultado; banner del resultado con el color del tono. Variable M1_Access (texto). Repetir regresa a ask.' } },

      { type: 'callout', variant: 'receipt', title: 'El comprobante', cite: '1926.1051(a)(2)',
        body: `Cuando las escaleras son la única forma de subir o bajar para <b>25 personas o más</b>, <b>o</b> una escalera tiene <b>tráfico en dos sentidos al mismo tiempo</b>: una escalera de doble listón, o dos o más escaleras separadas.`,
        narration: `Aquí está el comprobante. Veinticinco personas o más, o tráfico en dos sentidos al mismo tiempo. Con cualquiera de las dos, el plan necesita una escalera de doble listón o una segunda escalera.` },

      { type: 'callout', variant: 'note', title: 'Cómo funciona este curso',
        body: [`Casi todas las lecciones empiezan con una decisión: aprobar, regresar o parar el trabajo. Tómala antes de que yo explique nada.`,
               `El examen es la mitad de conocimientos. Tu gerente de seguridad te observa hacer las tareas de persona competente en la obra y lo firma antes de que te designen.`],
        narration: `Una nota rápida de cómo funciona esto. Casi todas las lecciones empiezan con una decisión: aprobar, regresar o parar. Tómala antes de que yo explique. Y el examen es solo la mitad. Tu gerente de seguridad te observa hacer las tareas reales en la obra y lo firma antes de que te designen.` },

      { type: 'testout', id: 'm1-testout-access', title: 'Probablemente ya sabes esto',
        text: `La siguiente lección trata de tu autoridad y el plan de acceso. Contesta bien las tres y sáltatela.`,
        skips: ['m1-l2'],
        questions: [
          { question: `Como persona competente, ¿qué peligros tienes que poder identificar?`, options: [
            { text: 'Los peligros existentes y previsibles, con autoridad para tomar medidas correctivas de inmediato', correct: true, fb: 'Correcto. Las dos mitades: los ojos y la autoridad.' },
            { text: 'Solo los peligros que ya existen hoy en el piso', correct: false, fb: 'Los peligros previsibles también cuentan: el acceso de mañana, no solo el de hoy.' },
            { text: 'Los peligros que te señale el gerente de seguridad', correct: false, fb: 'Verlos es tu trabajo, no algo que te pasan.' }] },
          { question: `Tu plan de acceso le tiene que dar a la gente una escalera fija o de mano donde el desnivel sea de…`, options: [
            { text: '19 pulgadas o más', correct: true, fb: 'Correcto. A menos que haya una rampa, pasarela, talud inclinado o montacargas de personal.' },
            { text: '30 pulgadas o más', correct: false, fb: '30 pulgadas es lo que exige la baranda de escalera. Para el acceso son 19 pulgadas.' },
            { text: '6 pies o más', correct: false, fb: '6 pies es lo que exige la Subparte M. Para el acceso son 19 pulgadas.' }] },
          { question: `El único punto de acceso al nivel 3 está bloqueado por una tarima de tablaroca. ¿Qué exiges?`, options: [
            { text: 'Que lo despejen, o que pongan un segundo punto de acceso y se asegure que se use', correct: true, fb: 'Correcto. Un punto de acceso único se mantiene despejado.' },
            { text: 'Que los trabajadores pasen por encima de la tarima con cuidado', correct: false, fb: 'Aprobar eso es aprobar que la gente se trepe al material.' },
            { text: 'Nada, mientras haya una escalera en algún lugar del piso', correct: false, fb: 'El acceso tiene que poder usarse, no nada más existir.' }] }
        ],
        narration: `La siguiente lección trata de tu autoridad y el plan de acceso. Contesta bien las tres y te la puedes saltar.`,
        sb: { build: 'Cuestionario de 3 preguntas en Storyline; si aprueba, Skip_M1L2 = True y marcar m1-l2 como completa; si no, continuar a la lección 2.' } },

      { type: 'continue', label: 'Continuar a la lección 2' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l2', title: 'Tu autoridad y el plan de acceso', minutes: 5, blocks: [
      { type: 'text', heading: 'Dos mitades de un mismo trabajo',
        body: [`Una persona competente puede identificar los peligros <b>existentes y previsibles</b>, y tiene <b>autoridad para tomar medidas correctivas de inmediato</b> para eliminarlos.`,
               `Ojos sin autoridad es un espectador. Autoridad sin ojos es adivinar. En esta obra tienes las dos. <cite>1926.32(f)</cite>`],
        narration: `Esto es lo que quiere decir el título. Puedes ver los peligros que hay ahorita y los que vienen. Y tienes autorización para corregirlos, de inmediato, sin pedir permiso primero. Ojos sin autoridad es un espectador. Autoridad sin ojos es adivinar.` },

      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: `Veintiocho años y nadie nunca "planeó el acceso". Pones una escalera donde los muchachos tienen que subir.`,
        narration: `Veintiocho años y nadie nunca planeó el acceso. Pones una escalera donde los muchachos tienen que subir.` },

      { type: 'quote', speaker: 'tasha', mood: 'calm',
        text: `Y luego alguien la bloquea con una tarima, la cuadrilla se duplica y la Escalera 2 se cierra para el colado. Previsible quiere decir que lo veo venir la tarde anterior.`,
        narration: `Y luego alguien la bloquea con una tarima, la cuadrilla se duplica y la Escalera 2 se cierra para el colado. Previsible quiere decir que lo veo venir la tarde anterior.` },

      { type: 'accordion', title: 'Tu plan de acceso, cinco revisiones',
        items: [
          { title: '1 · Cada desnivel de 19 pulgadas o más', body: `Escalera fija o de mano en cada punto de acceso del personal con un desnivel de 19 pulgadas o más, a menos que haya una rampa, pasarela, talud inclinado o montacargas de personal. <cite>1926.1051(a)</cite>` },
          { title: '2 · Nada de escaleras de caracol temporales', body: `Las escaleras de caracol solo se permiten como parte permanente de la estructura. <cite>1926.1051(a)(1)</cite>` },
          { title: '3 · Suficiente acceso para la cuadrilla', body: `Escaleras como único acceso para 25 o más, o tráfico en dos sentidos: escalera de doble listón o dos o más escaleras. <cite>1926.1051(a)(2)</cite>` },
          { title: '4 · Deja un camino abierto', body: `Un solo punto de acceso: mantenlo despejado, o pon y usa un segundo. Dos o más: por lo menos uno se queda despejado. <cite>1926.1051(a)(3)–(4)</cite>` },
          { title: '5 · Protección antes del trabajo', body: `Los sistemas de protección contra caídas de escaleras fijas y de mano se ponen antes de que los empleados empiecen el trabajo que los necesita. <cite>1926.1051(b)</cite>` }
        ],
        narration: `Cinco revisiones para cada área de trabajo. Acceso en cada desnivel de diecinueve pulgadas o más. Nada de escaleras de caracol temporales. Suficiente acceso para el tamaño de la cuadrilla y el tráfico. Una forma de subir siempre abierta. Y la protección se pone antes de que empiece el trabajo, no después.`,
        sb: { visual: 'Acordeón de Rise, 5 filas con un ícono numerado.', build: 'Rise: bloque Accordion.' } },

      { type: 'sort', id: 'm1-sort-plan', title: 'Tu recorrido de la mañana: ¿apruebas o corriges el plan?',
        prompt: `Toca cada punto del programa de mañana y luego toca tu decisión.`,
        buckets: [
          { id: 'ok', label: 'Aprobar como está planeado' },
          { id: 'fix', label: 'Corregirlo antes de empezar', hint: 'Falta acceso o es un plan que la regla no permite' }
        ],
        items: [
          { text: 'Desnivel del andén de carga, 24 pulgadas, la cuadrilla lo brinca cargando tablaroca', bucket: 'fix', fb: 'Más de 19 pulgadas sin escalera fija ni de mano. Pon una antes de la entrega.' },
          { text: 'Borde de concreto de la base del generador, 16 pulgadas, sin escalón', bucket: 'ok', fb: 'Menos de 19 pulgadas: no es punto de acceso de la Subparte X. Un escalón igual se agradece.' },
          { text: 'Plataforma a 30 pulgadas, con una rampa construida para llegar', bucket: 'ok', fb: 'Una rampa es una de las alternativas de la lista. Aprobado.' },
          { text: 'Un subcontratista quiere rentar una escalera de caracol hasta el nivel 3 mientras cuelan la Escalera 2', bucket: 'fix', fb: 'Las escaleras de caracol que no van a ser permanentes no se permiten. Regrésalo.' },
          { text: 'La Escalera 2 se cierra para el colado; queda una escalera hasta el nivel 3; la cuadrilla baja a comer mientras los instaladores suben', bucket: 'fix', fb: 'Tráfico en dos sentidos en la única escalera. Segunda escalera o una de doble listón.' },
          { text: 'Dos escaleras al entrepiso; a una le estacionan una plataforma elevadora enfrente a las 10', bucket: 'ok', fb: 'Con dos puntos de acceso, uno tiene que quedar despejado, y así está. Pero vigílalo: la plataforma se mueve.' },
          { text: 'Las barandas de los descansos de la Escalera 2 "se ponen después de que suba la cuadrilla"', bucket: 'fix', fb: 'La protección se pone antes del trabajo que la necesita.' }
        ],
        narration: `Este es el programa de mañana. Toca cada punto y luego toma tu decisión: aprobarlo como está, o corregirlo antes de que empiece el trabajo.`,
        sb: { visual: 'Siete tarjetas de texto con un ícono de tabla de programa; dos casillas.', search: 'construction look-ahead schedule clipboard', build: 'Storyline arrastrar y soltar, 7 elementos, 2 destinos, capa de retroalimentación por elemento con la cita. Alternativa en Rise: actividad Sorting.' } },

      { type: 'mcq', id: 'm1-mcq-twoway',
        question: `La Escalera 2 está cerrada para el colado. Por tres días, la única forma de llegar al nivel 3 es una escalera de extensión. Allá arriba trabajan ocho personas, pero a la hora de la comida todos bajan mientras los instaladores de rociadores suben. Marco te pregunta si el plan está bien. ¿Qué decides?`,
        options: [
          { text: 'Lo regresas: que pongan una segunda escalera o una de doble listón hecha en la obra antes del cierre', correct: true, fb: 'Correcto. Son menos de 25 personas, pero el tráfico en dos sentidos al mismo tiempo lo exige.' },
          { text: 'Lo apruebas: allá arriba solo trabajan 8 personas', correct: false, fb: 'El número de personas es una condición. El tráfico en dos sentidos es la otra.' },
          { text: 'Lo apruebas con un letrero de "de uno en uno"', correct: false, fb: 'Los letreros no sobreviven a la hora de la comida. Dales por dónde pasar.' }],
        explain: `Escalera de doble listón o dos o más escaleras cuando las escaleras son el único acceso para 25 empleados o más, o cuando una escalera tiene tráfico en dos sentidos al mismo tiempo.`,
        cite: '1926.1051(a)(2)',
        narration: `La Escalera 2 está fuera por tres días. Una escalera hasta el nivel 3. Marco quiere tu visto bueno. ¿Qué decides?`,
        sb: { build: 'Opción múltiple en Storyline, 3 opciones, capa de retroalimentación por opción con la cita.' } },

      { type: 'callout', variant: 'tip', title: 'Recorre hoy el acceso de mañana',
        body: `Los peligros previsibles son los que están en el programa: una escalera que se cierra, una cuadrilla que se duplica, una plataforma que se estaciona. Recorre los puntos de acceso la tarde anterior a que una cuadrilla se mueva, y corrige el plan en ese momento.`,
        cite: '1926.32(f); 1926.1051(b)',
        narration: `Los peligros previsibles viven en el programa. Una escalera que se cierra, una cuadrilla que se duplica, una plataforma que se va a estacionar enfrente de la única escalera. Recorre hoy en la tarde el acceso de mañana, y corrige el plan mientras todavía sale barato.` },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo', input: true,
        body: `En tu obra, ahorita, ¿dónde está más débil el plan de acceso: un escalón que la gente brinca, una sola escalera con tráfico en dos sentidos, o una subida que se bloquea? Anota un lugar y lo que cambiarías.`,
        narration: `En tu obra, ahorita, ¿dónde está más débil el plan de acceso? Anota un lugar y lo que cambiarías.` },

      { type: 'continue' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l3', title: 'La decisión de selección', minutes: 5, blocks: [
      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: `Una escalera es una escalera. Que agarren la que esté más cerca de la caja de herramientas.`,
        narration: `Una escalera es una escalera. Que agarren la que esté más cerca de la caja de herramientas.` },

      { type: 'art', src: 'assets/art/m1-ladder-types.svg',
        alt: 'Cuatro escaleras lado a lado, marcadas de la A a la D: una escalera de tijera, una escalera de extensión, una escalera de gato y una escalera de doble listón hecha en la obra.',
        caption: `Cuatro escaleras, cuatro trabajos. Cuál va dónde lo decides tú, no la caja de herramientas.`,
        sb: { visual: 'assets/art/m1-ladder-types.svg (A–D).', search: 'ladder types stepladder extension ladder fixed ladder', build: 'Rise: bloque de imagen arriba de un bloque Tabs.' } },

      { type: 'tabs',
        items: [
          { title: 'A · Escalera de tijera', body: [`<b>Se sostiene sola.</b> Apruébala completamente abierta, con los separadores trabados, sobre un piso nivelado.`, `Cerrada y recargada en una pared no es para lo que está diseñada: regrésala. <cite>1926.1053(b)(4)</cite>`] },
          { title: 'B · Escalera de extensión', body: [`<b>No se sostiene sola.</b> Para llegar a un nivel más alto.`, `Aprueba solo un largo que quede a 1:4 y todavía sobresalga <b>3 pies por encima</b> del descanso. El módulo 3 es la revisión del armado.`] },
          { title: 'C · Escalera de gato', body: [`Integrada a la estructura, como nuestra escalera a la escotilla del techo.`, `Las subidas de 24 pies o más necesitan un dispositivo de seguridad, una SRL con plataformas de descanso, o jaula o pozo. Módulo 3.`] },
          { title: 'D · Escalera hecha en la obra', body: [`Construida en la obra según la norma. Una de <b>doble listón</b> tiene un larguero central para el tráfico en dos sentidos.`, `Nunca una escalera de un solo larguero. <cite>1926.1053(b)(19)</cite>`] }
        ],
        narration: `Hay cuatro tipos de escalera en esta obra, y tú decides cuál va dónde. Las de tijera se sostienen solas, completamente abiertas. Las de extensión necesitan el largo correcto para apoyarse y sobresalir. Las de gato tienen sus propias reglas. Las de doble listón hechas en la obra aguantan el tráfico en dos sentidos. Las de un solo larguero nunca se aprueban.`,
        sb: { build: 'Rise: bloque Tabs, 4 pestañas.' } },

      { type: 'image', media: 'img_ext_ladder', size: 'inline', caption: `Lee las etiquetas antes de aprobar la escalera. Te dicen el tipo y la clasificación.`,
        sb: { visual: 'Foto: escaleras de tijera de fibra de vidrio y una escalera de extensión con las etiquetas a la vista.', search: 'fiberglass extension ladder label' } },

      { type: 'text', heading: 'Aprueba la clasificación contra la carga real',
        body: [`La clasificación de carga incluye <b>persona + ropa y EPP + herramientas + material</b>. Súmalo todo y luego lee la etiqueta.`,
               `Política de Upchurch: <b>Tipo I o mejor</b> en nuestras obras, Tipo IA para quien cargue material.`],
        cite: '1926.1053(b)(3); ANSI A14',
        narration: `Cuando apruebas una escalera, estás aprobando una carga. La clasificación incluye a la persona, su EPP, sus herramientas y lo que vaya cargando. Súmalo todo y luego lee la etiqueta. La política de la empresa es Tipo Uno o mejor, y Tipo Uno A para quien cargue material.` },

      { type: 'table', title: 'Clasificaciones de carga ANSI A14',
        headers: ['Tipo', 'Servicio', 'Carga nominal'],
        rows: [
          ['IAA', 'Servicio especial', '375 libras'],
          ['IA', 'Servicio extra pesado', '300 libras'],
          ['I', 'Servicio pesado', '250 libras'],
          ['II', 'Servicio mediano', '225 libras'],
          ['III', 'Servicio ligero (doméstico)', '200 libras · no en nuestras obras']
        ],
        note: `Nunca apruebes una carga mayor que la carga máxima prevista o la capacidad nominal del fabricante. <cite>1926.1053(b)(3)</cite>`,
        narration: `Esta es la escala. Tipo Uno doble A, trescientas setenta y cinco libras. Uno A, trescientas. Tipo Uno, doscientas cincuenta. Tipo Dos, doscientas veinticinco. El Tipo Tres es una escalera de casa de doscientas libras, y no entra a nuestras obras.`,
        sb: { visual: 'Tabla junto a assets/art/m1-duty-label.svg (calcomanía de la etiqueta).', build: 'Rise: bloque Table; imagen opcional de la etiqueta de clasificación.' } },

      { type: 'art', src: 'assets/art/m1-duty-label.svg', alt: 'Etiqueta de clasificación de carga de una escalera: Tipo IA, servicio extra pesado, 300 libras.',
        caption: `Sin etiqueta, no hay forma de saber la clasificación. Sin clasificación, no hay aprobación.` },

      { type: 'mcq', id: 'm1-mcq-duty',
        question: `Nate pesa 210 libras. Las botas, el EPP y su cinturón de herramientas suman 15. Está por subir una cubeta de pasta de 47 libras por una escalera Tipo I al entrepiso. ¿Qué decides?`,
        options: [
          { text: 'Lo regresas: 210 + 15 + 47 = 272 libras, más que las 250 del Tipo I. Cámbiala por una Tipo IA (300 libras)', correct: true, fb: 'Correcto. Suma todo y luego lee la etiqueta.' },
          { text: 'Lo apruebas: pesa 210, menos de 250', correct: false, fb: 'La clasificación cuenta todo lo que sube por la escalera, no nada más el peso del cuerpo.' },
          { text: 'Lo apruebas: las clasificaciones ya traen un factor de seguridad', correct: false, fb: 'El factor de seguridad es el margen del fabricante. Tu límite es la etiqueta.' }],
        explain: `Clasificación de carga = persona + ropa y EPP + herramientas + materiales. No se debe cargar una escalera más allá de su carga máxima prevista ni de la capacidad nominal del fabricante.`,
        cite: '1926.1053(b)(3); ANSI A14',
        narration: `Cuentas rápidas antes de aprobar. Nate, su equipo y una cubeta de pasta, en una Tipo Uno. ¿Qué decides?`,
        sb: { visual: 'Avatar de Nate, cubeta de pasta, acercamiento a la etiqueta de la escalera.', build: 'Opción múltiple en Storyline con una capa de calculadora que muestra 210 + 15 + 47 = 272 contra 250.' } },

      { type: 'video', media: 'vid_m1',
        caption: `Del Departamento del Trabajo de EE. UU. (video en inglés)`,
        watchFor: `Cuenta cuántas de las soluciones son decisiones tomadas en el piso: escoger, colocar e inspeccionar la escalera.`,
        narration: `Uno corto de OSHA, en inglés. Cuenta cuántas de las soluciones son decisiones tomadas en el piso, antes de que alguien suba. Esa es tu parte del trabajo.`,
        sb: { visual: 'Video de YouTube incrustado con imagen de portada y pie de foto.', search: 'n/a (web video)', build: 'Rise: bloque Multimedia > Embed (YouTube). Alternativa en Storyline: Web Object.' } },

      { type: 'quote', speaker: 'rosa', mood: 'serious',
        text: `Si vas a aprobar escaleras para el nivel 4, cerca de un tablero energizado es fibra de vidrio. El aluminio es un conductor con peldaños.`,
        narration: `Si vas a aprobar escaleras para el nivel 4, cerca de un tablero energizado es fibra de vidrio. El aluminio es un conductor con peldaños.` },

      { type: 'callout', variant: 'receipt', title: 'El comprobante', cite: '1926.1053(b)(12)',
        body: `Donde el trabajador o la escalera pudieran tocar equipo eléctrico energizado expuesto, la escalera necesita <b>largueros no conductores</b>. Tu decisión de selección en el nivel 4: fibra de vidrio.`,
        narration: `Si el trabajador o la escalera pudieran tocar equipo energizado expuesto, los largueros tienen que ser no conductores. Tu decisión en el nivel 4 es fibra de vidrio, siempre.` },

      { type: 'cards', title: 'Mito o verdad de campo: la decisión de la persona competente', mode: 'myth',
        cards: [
          { front: `"Si el gerente de seguridad no lo señaló, no me toca a mí."`, back: `Una persona competente identifica los peligros y tiene autoridad para tomar medidas correctivas de inmediato. Verlo y corregirlo es tu trabajo.`, verdict: 'myth', cite: '1926.32(f)' },
          { front: `"Con menos de 25 personas, una escalera basta."`, back: `El tráfico en dos sentidos al mismo tiempo también exige una escalera de doble listón o una segunda escalera.`, verdict: 'myth', cite: '1926.1051(a)(2)' },
          { front: `"Dos escaleras cortas amarradas hacen una larga."`, back: `No, a menos que el fabricante las haya diseñado para unirse. Regrésalo y que traigan el largo correcto.`, verdict: 'myth', cite: '1926.1053(a)(7)' },
          { front: `"La fibra de vidrio es la decisión correcta cerca de tableros energizados."`, back: `Se requieren largueros no conductores donde el trabajador o la escalera pudieran tocar equipo energizado expuesto.`, verdict: 'truth', cite: '1926.1053(b)(12)' }
        ],
        narration: `Mito o verdad de campo. Voltea cada tarjeta.`,
        sb: { build: 'Cuadrícula de tarjetas en Rise, 4 tarjetas; frente = afirmación, reverso = veredicto + por qué + cita.' } },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: `Recorre el acceso de mañana con la tarjeta del plan de acceso: cada desnivel de 19 pulgadas, el tamaño de la cuadrilla y el tráfico en cada escalera, una subida despejada. Luego revisa el rack de escaleras y retira cualquier Tipo III, cualquier escalera sin etiqueta y cualquier escalera de aluminio que vaya para trabajo eléctrico.`,
        narration: `El lunes, recorre el acceso de mañana con la tarjeta del plan de acceso. Cada desnivel de diecinueve pulgadas, el tamaño de la cuadrilla y el tráfico en cada escalera, una subida siempre despejada. Luego revisa el rack de escaleras y retira cualquier Tipo Tres, cualquiera sin etiqueta y cualquier escalera de aluminio que vaya para trabajo eléctrico.` },

      { type: 'download', title: 'Tarjeta del plan de acceso', desc: 'Frente: planea el acceso y toma la decisión de selección. Reverso: las revisiones del armado que apruebas, regresas o paras.',
        file: 'jobaids/access-plan-card.html', pdf: 'jobaids/pdf/access-plan-card.pdf' },

      { type: 'continue', label: 'Repaso de conocimientos' }
    ] }
  ],

  kc: { title: 'Repaso de conocimientos: autoridad y plan de acceso', questions: [
    { id: 'm1-kc1', question: `La cuadrilla de Nate brinca todo el día un desnivel de 24 pulgadas en el andén de carga, cargando tablaroca. No hay rampa, pasarela ni montacargas. Como persona competente, ¿qué exiges?`, options: [
      { text: 'Una escalera fija o de mano en ese punto de acceso', correct: true, fb: 'Correcto. 19 pulgadas o más.' },
      { text: 'Nada: son menos de 6 pies', correct: false, fb: '6 pies es la Subparte M. Para el acceso son 19 pulgadas.' },
      { text: 'Un letrero de advertencia en el borde', correct: false, fb: 'Un letrero no les da por dónde bajar.' }],
      explain: `Se requiere una escalera fija o de mano en todos los puntos de acceso del personal con un desnivel de 19 pulgadas o más, a menos que haya una rampa, pasarela, talud inclinado o montacargas de personal.`, cite: '1926.1051(a)' },
    { id: 'm1-kc2', question: `¿Cuándo tiene que incluir tu plan una escalera de doble listón o dos o más escaleras? Selecciona todas las que apliquen.`, multi: true, options: [
      { text: 'Las escaleras son el único acceso para 25 empleados o más', correct: true, fb: 'Correcto. Una condición.' },
      { text: 'Una escalera tiene tráfico en dos sentidos al mismo tiempo', correct: true, fb: 'Correcto. La otra condición.' },
      { text: 'La escalera mide más de 16 pies', correct: false, fb: 'El largo no es condición para esta regla.' }],
      explain: `Escalera de doble listón o dos o más escaleras separadas para 25 empleados o más, o cuando una escalera tiene tráfico en dos sentidos al mismo tiempo.`, cite: '1926.1051(a)(2)' },
    { id: 'm1-kc3', question: `La cuadrilla de Rosa está por jalar cable junto a un tablero abierto y energizado, en una escalera de extensión de aluminio. ¿Qué decides?`, options: [
      { text: 'Lo paras y la cambias por una escalera con largueros no conductores (fibra de vidrio)', correct: true, fb: 'Correcto. Largueros no conductores cerca de equipo energizado expuesto.' },
      { text: 'Lo apruebas si no tocan los largueros con una mano', correct: false, fb: 'La escalera misma puede hacer contacto. La regla es sobre los largueros.' },
      { text: 'Lo apruebas cuando se pongan guantes de hule', correct: false, fb: 'El EPP no cambia la regla de la escalera.' }],
      explain: `Las escaleras deben tener largueros no conductores si se usan donde el empleado o la escalera pudieran tocar equipo eléctrico energizado expuesto.`, cite: '1926.1053(b)(12)' },
    { id: 'm1-kc4', question: `El superintendente te dice: "Tú eres la persona competente, pero cualquier cambio me lo consultas primero". ¿Qué te exige tener la definición de persona competente?`, options: [
      { text: 'Autoridad para tomar medidas correctivas de inmediato, sin esperar a que alguien firme', correct: true, fb: 'Correcto. Corrígelo ya, y luego le dices a Marco lo que hiciste.' },
      { text: 'Un título o un certificado profesional', correct: false, fb: 'Eso describe a una persona calificada, no a una persona competente.' },
      { text: 'Cinco años en el oficio', correct: false, fb: 'No hay años fijos. Capacidad más autoridad.' }],
      explain: `Una persona competente es capaz de identificar peligros existentes y previsibles y tiene autorización para tomar medidas correctivas de inmediato para eliminarlos.`, cite: '1926.32(f)' }
  ] }
});
