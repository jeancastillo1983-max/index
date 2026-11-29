/* ==========================================================================
   Module 1 — Para subir: el acceso y la escalera correcta (15 min)
   Spanish edition of ladders-stairways/content/m1.js. Same ids, structure and answer keys.
   Voice: Tasha (persona competente), primera persona, de tú a tú.
   Facts: docs/ladders-stairways/BUILD-SPEC.md §7 (1926.1050, .1051, .1053(a)(1), (b)(3), (b)(4), (b)(12), (b)(19); ANSI A14).
   ========================================================================== */
COURSE.addModule({
  id: 'm1', num: 1, title: 'Para subir: el acceso y la escalera correcta', minutes: 15,
  build: 'Rise + Storyline',
  tagline: 'La caída casi siempre empieza antes de que alguien suba: con la escalera que alguien agarró.',
  hero: 'img_m1_hero',
  objectives: [
    'Decidir cuándo se requiere una escalera fija o una escalera de mano (un desnivel de 19 pulgadas o más) y cuántos puntos de acceso necesita una cuadrilla.',
    'Escoger la escalera correcta para la tarea: tipo, largo, clasificación de carga y largueros no conductores cerca de partes energizadas.'
  ],
  citations: ['1926.1050(a)', '1926.1051(a)', '1926.1051(a)(2)', '1926.1051(a)(3)', '1926.1053(a)(1)', '1926.1053(b)(3)', '1926.1053(b)(4)', '1926.1053(b)(12)', '1926.1053(b)(19)', '1926.1060(a)', 'ANSI A14.1 / A14.2 / A14.5'],
  jobAids: [{ title: 'Tarjeta de bolsillo: armado y selección de escaleras', file: 'jobaids/ladder-pocket-card.html', pdf: 'jobaids/pdf/ladder-pocket-card.pdf',
              desc: 'Frente: cuándo necesitas una escalera fija o de mano, cuál escalera, clasificaciones de carga, líneas eléctricas. Reverso: la tabla de armado 1:4, 3 pies por encima, reglas de la escalera de tijera, cómo subir.' }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm1-l1', title: 'Decide primero: la entrega de las 7:05', minutes: 5, blocks: [
      { type: 'hero', kicker: 'Módulo 1 · Para subir', title: 'Escaleras de mano y escaleras fijas',
        text: `Setenta y cinco minutos sobre lo que todos los oficios de esta obra usan todos los días, y en lo que casi nadie piensa.`,
        media: 'img_course_hero',
        narration: `Qué bueno verte otra vez en Riverside. Soy Tasha, la persona competente de esta obra. Las escaleras son lo más común en la obra. Justo por eso lastiman a la gente. Vamos a pasar setenta y cinco minutos viéndolas como si nunca hubiéramos visto una.`,
        sb: { visual: 'Foto a toda la pantalla: acabados interiores, trabajador en una escalera de tijera junto a la retícula del plafón, con todo su EPP.', search: 'construction worker stepladder ceiling drywall hard hat', build: 'Rise: página de portada + bloque Banner con imagen superpuesta.' } },

      { type: 'charintro', characters: ['tasha', 'ray', 'dee', 'marco', 'nate', 'rosa'],
        narration: `La misma cuadrilla, otra fase. Ray, nuestro capataz. Dee, nuestra aprendiz. Marco, el superintendente. Y dos caras nuevas: Nate lleva la cuadrilla de tablaroca, doce personas y un montón de escaleras. Rosa es electricista oficial y está haciendo la instalación en el nivel 4. Vas a oír a todos.`,
        sb: { visual: 'Seis tarjetas de personajes: avatar ilustrado, nombre, puesto, una línea.', search: 'construction crew portraits hard hats', build: 'Rise: cuadrícula de tarjetas (6) o Imagen y texto x6.' } },

      { type: 'labeled', src: 'assets/art/riverside-interior.svg',
        alt: 'Corte de Riverside Medical Office en la fase de acabados interiores: el escalón del andén de carga, la Escalera 1, la Escalera 2 de bandejas, un entrepiso en el nivel 2, las instalaciones en bruto del nivel 4 y una escotilla al techo con una escalera de gato.',
        markers: [
          { x: 8, y: 88, title: 'Escalón del andén de carga', body: `Un desnivel de 24 pulgadas sin escalera. Todos lo brincan cargando algo. <em>Módulo 1</em>` },
          { x: 18, y: 45, title: 'Escalera 1', body: `Escalera permanente, barandas terminadas. La que todos deberían usar. <em>Módulo 2</em>` },
          { x: 38, y: 55, title: 'Escalera 2: de bandejas', body: `Bandejas de acero, todavía sin concreto. El relleno está programado para la otra semana. <em>Módulo 2</em>` },
          { x: 62, y: 68, title: 'Entrepiso del nivel 2', body: `Plataforma mecánica a 8 pies de altura. Una escalera de extensión, veinte personas que la necesitan. <em>Módulos 1 y 3</em>` },
          { x: 55, y: 22, title: 'Instalaciones del nivel 4', body: `Electricistas, plomeros, instaladores de rociadores, todos en escaleras, algunos junto a tableros energizados. <em>Módulo 3</em>` },
          { x: 80, y: 10, title: 'Escotilla del techo', body: `Una escalera de gato hasta una escotilla. Escotilla abierta, hueco abierto. <em>Módulo 4</em>` }
        ],
        caption: `Toca cada marcador. Cada uno de estos lugares aparece antes de que termine el curso.`,
        narration: `Así está la obra ahorita. La estructura está terminada, el techo está puesto y estamos adentro. Tablaroca en los niveles uno a tres, instalación eléctrica y de plomería en el cuatro. Toca cada punto. Vas a trabajar en todos.`,
        sb: { visual: 'assets/art/riverside-interior.svg con 6 marcadores.', search: 'building interior construction cutaway', build: 'Rise: bloque Labeled Graphic, 6 marcadores en las posiciones % indicadas.' } },

      { type: 'stats',
        items: [
          { value: '81%', label: 'de las lesiones por caída de trabajadores de la construcción atendidas en salas de emergencia de EE. UU. involucraron una escalera', source: 'CDC MMWR 63(16), Occupational Ladder Fall Injuries, United States, 2011 (2014)' },
          { value: '1 de 4', label: 'caídas mortales a un nivel inferior en la construcción privada involucraron una escalera (2011–14)', source: 'BLS, The Economics Daily, 2016' },
          { value: 'Top 10', label: 'Escaleras (1926.1053) es una de las normas que OSHA más cita: lugar #5 en el año fiscal 2026, preliminar', source: 'OSHA Top 10 Most Frequently Cited Standards, FY2026 (preliminar, oct 2025 a ago 2026)' }
        ],
        note: `La mayoría de las caídas de escalera son desde poca altura, en días normales, haciendo trabajo normal. Las soluciones son baratas: la escalera correcta, bien armada, y dos minutos de fijarse.`,
        narration: `Ochenta y uno por ciento. Esa es la parte de las lesiones por caída en la construcción que llegan a la sala de emergencias y que involucran una escalera. Más o menos una de cada cuatro de nuestras caídas mortales también. Y las escaleras están cada año entre las diez citaciones más comunes de OSHA. No porque las reglas sean difíciles. Porque las escaleras parecen demasiado comunes para pensar en ellas.`,
        sb: { visual: 'Tres recuadros de cifras; los números suben con animación.', search: 'ladder safety statistics icons', build: 'Rise: bloque Statement o Imagen y texto en tres columnas. Cifras verificadas en docs/ladders-stairways/BUILD-SPEC.md §7a.' } },

      { type: 'quote', speaker: 'nate', mood: 'calm',
        text: `La entrega de tablaroca es a las 7:05. Tengo catorce tablaroqueros y los seis electricistas de Rosa subiendo al entrepiso. Una escalera. Que se turnen.`,
        narration: `La entrega de tablaroca es a las siete y cinco. Tengo catorce tablaroqueros y los seis electricistas de Rosa subiendo al entrepiso. Una escalera. Que se turnen.` },

      { type: 'scenario', id: 'm1-sc-mezz', title: 'Decide primero: una escalera, veinte personas',
        intro: `Veinte personas, una escalera de extensión hasta un entrepiso de 8 pies, y una mañana en que van a estar subiendo y bajando al mismo tiempo. Toma la decisión antes de que te diga la regla.`,
        start: 'ask',
        nodes: {
          ask: { speaker: 'nate', text: `Son nada más veinte. La regla es veinticinco, ¿no? Con una escalera estamos bien.`,
            choices: [
              { text: `Veinte es menos de 25, pero van a subir y bajar al mismo tiempo. Eso es tráfico en dos sentidos: necesitamos una escalera de doble listón o una segunda escalera.`, next: 'good', tone: 'good', fb: `Correcto. Son dos condiciones, no una: 25 personas, o tráfico en dos sentidos al mismo tiempo.`, cite: '1926.1051(a)(2)' },
              { text: `Tiene razón, el número es 25. Una escalera está bien mientras se turnen.`, next: 'ok', tone: 'ok', fb: `Te acordaste de la mitad de la regla. Lo de "turnarse" dura hasta el receso.` },
              { text: `Diles que se pasen el material de mano en mano para que suban menos.`, next: 'bad', tone: 'bad', fb: `Pasar cargas por una escalera es otro problema. La pregunta del acceso sigue abierta.` }
            ] },
          good: { end: true, outcome: 'good', title: 'Segunda escalera a las 7:15',
            text: `Nate saca una segunda escalera de extensión de la caja de herramientas y la pone en el otro extremo del entrepiso. Se sube por una, se baja por la otra. Diez minutos, y nadie se queda esperando abajo con las manos llenas.`,
            cite: '1926.1051(a)(2)' },
          ok: { end: true, outcome: 'ok', title: '9:30, hora del café',
            text: `Catorce personas quieren bajar al mismo tiempo mientras dos electricistas todavía suben con tubo conduit. Alguien se columpia por fuera del larguero para pasar. Esta vez nadie se cae. La regla dice 25 <em>o</em> tráfico en dos sentidos.`,
            cite: '1926.1051(a)(2)' },
          bad: { end: true, outcome: 'bad', title: 'Sigue una escalera, ahora con cargas',
            text: `Suben menos, pero ahora hay gente inclinándose fuera de la escalera para pasar cajas. A la hora del receso la escalera igual tiene tráfico en los dos sentidos. Arregla primero el acceso: una segunda escalera o una escalera de doble listón.`,
            cite: '1926.1051(a)(2); 1926.1053(b)(22)' }
        },
        narration: `Veinte personas, una escalera, un entrepiso de ocho pies, y una mañana en que van a estar subiendo y bajando al mismo tiempo. Toma la decisión antes de que te diga la regla.`,
        sb: { visual: 'Nate y Tasha al pie de una escalera de extensión que sube al entrepiso del nivel 2; carritos de tablaroca atrás.', search: 'construction extension ladder platform workers',
              build: 'Storyline con ramificación: 1 diapositiva de decisión (3 opciones), 3 diapositivas de resultado; banner del resultado con el color del tono. Variable M1_Access (texto). Repetir regresa a ask.' } },

      { type: 'callout', variant: 'receipt', title: 'El comprobante', cite: '1926.1051(a)(2)',
        body: `Cuando las escaleras son la única forma de subir o bajar para <b>25 personas o más</b>, <b>o</b> una escalera tiene <b>tráfico en dos sentidos al mismo tiempo</b>, necesitas una escalera de doble listón o dos o más escaleras separadas.`,
        narration: `Aquí está el comprobante. Veinticinco personas o más, o tráfico en dos sentidos al mismo tiempo. Con cualquiera de las dos, necesitas una escalera de doble listón o una segunda escalera.` },

      { type: 'callout', variant: 'note', title: 'Cómo funciona este curso',
        body: [`Casi todas las lecciones empiezan con una decisión que tomas antes de que yo explique nada. Equivócate aquí, no en la obra.`,
               `Lo de en línea es la mitad. Una persona competente también te observa armar, inspeccionar y subir una escalera en la obra, y lo firma. Capataces: ustedes son los que observan.`],
        narration: `Una nota rápida de cómo funciona esto. Casi todas las lecciones empiezan con una decisión que tomas antes de que yo explique nada. Mejor equivocarte aquí. Y lo de en línea es solo la mitad. Una persona competente también te observa armar, inspeccionar y subir una escalera en la obra, y lo firma. Capataces, esos son ustedes.` },

      { type: 'testout', id: 'm1-testout-access', title: 'Probablemente ya sabes esto',
        text: `La siguiente lección trata de cuándo la obra te debe una escalera fija o de mano, y cuántos puntos de acceso necesita una cuadrilla. Contesta bien las tres y sáltatela.`,
        skips: ['m1-l2'],
        questions: [
          { question: `Se requiere una escalera fija o de mano en un punto de acceso cuando el desnivel es de…`, options: [
            { text: '19 pulgadas o más', correct: true, fb: 'Correcto. 19 pulgadas, a menos que haya una rampa, pasarela, talud inclinado o montacargas de personal.' },
            { text: '30 pulgadas o más', correct: false, fb: '30 pulgadas es lo que exige la baranda de escalera. Para el acceso son 19 pulgadas.' },
            { text: '6 pies o más', correct: false, fb: '6 pies es lo que exige protección contra caídas en la Subparte M. Para el acceso son 19 pulgadas.' }] },
          { question: `Solo hay un punto de acceso entre dos niveles y hay una tarima de tablaroca estacionada enfrente. ¿Qué dice la regla?`, options: [
            { text: 'Mantenlo despejado, o pon un segundo punto de acceso y úsalo', correct: true, fb: 'Correcto. Un punto de acceso único se mantiene despejado.' },
            { text: 'Los trabajadores pueden pasar por encima de la tarima con cuidado', correct: false, fb: 'Un acceso bloqueado es como la gente termina trepándose a los estantes.' },
            { text: 'Nada, mientras haya una escalera en algún lugar del piso', correct: false, fb: 'El acceso tiene que poder usarse, no nada más existir.' }] },
          { question: `¿Cuál de estas nunca se permite en una obra de construcción?`, options: [
            { text: 'Una escalera de un solo larguero', correct: true, fb: 'Correcto. Las escaleras de un solo larguero no se deben usar.' },
            { text: 'Una escalera de doble listón hecha en la obra', correct: false, fb: 'Las escaleras hechas en la obra se permiten si se construyen según la norma.' },
            { text: 'Una escalera de gato hasta una escotilla del techo', correct: false, fb: 'Las escaleras de gato están bien; tienen sus propias reglas de construcción.' }] }
        ],
        narration: `La siguiente lección trata de cuándo la obra te debe una escalera fija o de mano, y cuántos puntos de acceso necesita una cuadrilla. Contesta bien las tres y te la puedes saltar.`,
        sb: { build: 'Cuestionario de 3 preguntas en Storyline; si aprueba, Skip_M1L2 = True y marcar m1-l2 como completa; si no, continuar a la lección 2.' } },

      { type: 'continue', label: 'Continuar a la lección 2' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l2', title: 'Cuándo necesitas una escalera fija o de mano', minutes: 5, blocks: [
      { type: 'text', heading: '19 pulgadas. Ese es el número.',
        body: [`Cualquier punto de acceso del personal con un desnivel de <b>19 pulgadas o más</b> necesita una escalera fija o una escalera de mano.`,
               `Las únicas excepciones: una rampa, una pasarela, un talud inclinado o un montacargas de personal. "Todos nada más lo brincan" no está en la lista. <cite>1926.1051(a)</cite>`],
        narration: `Diecinueve pulgadas. Cualquier lugar donde la gente pasa de un nivel a otro con un escalón de diecinueve pulgadas o más, la obra le debe una escalera fija o una escalera de mano. Una rampa, una pasarela, un talud inclinado o un montacargas de personal también sirven. Brincarlo con los brazos llenos, no.` },

      { type: 'sort', id: 'm1-sort-19in', title: '¿Necesita escalera fija o de mano?',
        prompt: `Toca cada lugar de Riverside y luego toca dónde va.`,
        buckets: [
          { id: 'need', label: 'Necesita escalera fija o de mano', hint: '19 pulgadas o más, sin rampa ni montacargas' },
          { id: 'no', label: 'No se requiere' }
        ],
        items: [
          { text: 'Desnivel del andén de carga, 24 pulgadas, sin escalera', bucket: 'need', fb: 'Más de 19 pulgadas. Pon una escalera portátil de escalones o una escalera de mano; la gente baja tablaroca de ese andén.' },
          { text: 'Borde de concreto en la base del generador, 16 pulgadas', bucket: 'no', fb: 'Menos de 19 pulgadas. No es punto de acceso de la Subparte X, aunque igual te conviene un escalón.' },
          { text: 'Plataforma del entrepiso del nivel 2, a 8 pies de altura', bucket: 'need', fb: 'Claro. Y con 20 personas usándola, dos escaleras o una de doble listón.' },
          { text: 'Fosa del elevador, 5 pies de profundidad', bucket: 'need', fb: 'Un desnivel de 5 pies. La fosa lleva una escalera para el acceso.' },
          { text: 'Plataforma de carga de 30 pulgadas con una rampa construida hasta ella', bucket: 'no', fb: 'La rampa es una de las alternativas de la lista. No se requiere escalera.' },
          { text: 'Base de concreto en el cuarto de máquinas, 6 pulgadas', bucket: 'no', fb: 'Menos de 19 pulgadas. Es un peligro de tropiezo, no una regla de acceso.' }
        ],
        narration: `Toca cada lugar de Riverside y luego toca dónde va.`,
        sb: { visual: 'Seis tarjetas de texto con íconos pequeños; dos casillas.', search: 'loading dock construction; mezzanine ladder', build: 'Storyline arrastrar y soltar, 6 elementos, 2 destinos, capa de retroalimentación por elemento. Alternativa en Rise: actividad Sorting.' } },

      { type: 'callout', variant: 'warning', title: 'Una sola subida significa mantenerla abierta',
        body: `Si solo hay un punto de acceso entre niveles, mantenlo despejado. Si el trabajo o el equipo lo bloquea, pon un segundo acceso y úsalo. Con dos o más, mantén por lo menos uno despejado.`,
        cite: '1926.1051(a)(3)–(4)',
        narration: `Si solo hay una forma de subir, mantenla abierta. Si una tarima o una plataforma elevadora la bloquea, pon un segundo punto de acceso y úsalo. Con dos o más, por lo menos uno se queda despejado. Una escalera bloqueada es como la gente termina trepándose a los estantes.` },

      { type: 'mcq', id: 'm1-mcq-twoway',
        question: `La Escalera 2 se cierra para el colado de la otra semana. Por tres días, la única forma de llegar al nivel 3 es una escalera de extensión. Allá arriba trabajan ocho personas, pero a la hora de la comida todos bajan mientras los instaladores de rociadores suben. ¿Qué pones?`,
        options: [
          { text: 'Una segunda escalera, o una escalera de doble listón hecha en la obra', correct: true, fb: 'Correcto. Son menos de 25 personas, pero el tráfico en dos sentidos al mismo tiempo lo exige.' },
          { text: 'Nada: allá arriba solo trabajan 8 personas', correct: false, fb: 'El número de personas es una condición. El tráfico en dos sentidos es la otra.' },
          { text: 'Un letrero: "De uno en uno"', correct: false, fb: 'Los letreros no sobreviven a la hora de la comida. Dales por dónde pasar.' }],
        explain: `Escalera de doble listón o dos o más escaleras cuando las escaleras son el único acceso para 25 empleados o más, o cuando una escalera tiene tráfico en dos sentidos al mismo tiempo.`,
        cite: '1926.1051(a)(2)',
        narration: `La Escalera 2 está fuera por tres días. Una escalera de mano hasta el nivel 3. ¿Qué pones?`,
        sb: { build: 'Opción múltiple en Storyline, 3 opciones, capa de retroalimentación por opción con la cita.' } },

      { type: 'callout', variant: 'tip', title: 'Capataz: pon el acceso antes de que empiece el trabajo',
        body: `La protección contra caídas de escaleras fijas y de mano se pone <b>antes</b> de que la gente empiece el trabajo que la necesita. Recorre los puntos de acceso la tarde anterior a que una cuadrilla cambie de piso.`,
        cite: '1926.1051(b)',
        narration: `Capataces, esta les toca a ustedes. Las barandas, las escaleras, el acceso, todo se pone antes de que la cuadrilla empiece el trabajo que lo necesita. Recorran el acceso la tarde anterior a que una cuadrilla cambie de piso, no a las siete de la mañana siguiente.` },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo', input: true,
        body: `¿En qué parte de tu obra la gente brinca un desnivel, se trepa a una pila de material o hace fila en una sola escalera? Anota un lugar.`,
        narration: `¿En qué parte de tu obra la gente brinca un desnivel, se trepa al material o hace fila en una sola escalera? Anota un lugar.` },

      { type: 'continue' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm1-l3', title: 'Escoge la escalera', minutes: 5, blocks: [
      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: `Una escalera es una escalera. Agarra la que esté más cerca de la caja de herramientas.`,
        narration: `Una escalera es una escalera. Agarra la que esté más cerca de la caja de herramientas.` },

      { type: 'art', src: 'assets/art/m1-ladder-types.svg',
        alt: 'Cuatro escaleras lado a lado, marcadas de la A a la D: una escalera de tijera, una escalera de extensión, una escalera de gato y una escalera de doble listón hecha en la obra.',
        caption: `Cuatro escaleras, cuatro trabajos distintos. Revisa las pestañas de abajo.`,
        sb: { visual: 'assets/art/m1-ladder-types.svg (A–D).', search: 'ladder types stepladder extension ladder fixed ladder', build: 'Rise: bloque de imagen arriba de un bloque Tabs.' } },

      { type: 'tabs',
        items: [
          { title: 'A · Escalera de tijera', body: [`<b>Se sostiene sola.</b> Completamente abierta, separadores trabados, sobre un piso nivelado.`, `Nunca cerrada y recargada en una pared. No está diseñada para eso. <cite>1926.1053(b)(4)</cite>`] },
          { title: 'B · Escalera de extensión', body: [`<b>No se sostiene sola.</b> Para llegar a un nivel más alto o alcanzar trabajo alto.`, `Lo bastante larga para quedar a 1:4 y todavía sobresalir <b>3 pies por encima</b> del descanso. El módulo 3 cubre el armado.`] },
          { title: 'C · Escalera de gato', body: [`Integrada a la estructura, como nuestra escalera a la escotilla del techo.`, `Tiene sus propias reglas para jaulas, dispositivos de seguridad y descansos. Módulo 4.`] },
          { title: 'D · Escalera hecha en la obra', body: [`Construida en la obra según la norma. Una escalera de <b>doble listón</b> hecha en la obra tiene un larguero central para que el tráfico pase en los dos sentidos.`, `Nunca una escalera de un solo larguero. <cite>1926.1053(b)(19)</cite>`] }
        ],
        narration: `Hay cuatro tipos de escalera en esta obra. Las de tijera se sostienen solas, completamente abiertas. Las de extensión se recargan en algo y necesitan el largo correcto. Las de gato están integradas. Y las hechas en la obra, como la de doble listón, se construyen en la obra según la norma. Las escaleras de un solo larguero nunca se permiten.`,
        sb: { build: 'Rise: bloque Tabs, 4 pestañas.' } },

      { type: 'image', media: 'img_ext_ladder', size: 'inline', caption: `El largo importa: si es muy corta, alguien se para en el último peldaño o pasa por encima del larguero.`,
        sb: { visual: 'Foto: escalera de extensión de fibra de vidrio puesta hacia un nivel superior, amarrada, trabajador con EPP.', search: 'fiberglass extension ladder construction' } },

      { type: 'text', heading: 'Lee la etiqueta antes de usar la escalera',
        body: [`Toda escalera comercial trae una clasificación de carga. Incluye <b>a ti + tu ropa y EPP + herramientas + material</b>. Todo, no nada más tu peso.`,
               `En nuestras obras: Tipo I o mejor. Tipo IA si cargas material.`],
        cite: '1926.1053(b)(3)',
        narration: `Toda escalera tiene una clasificación de carga en la etiqueta. Ese número eres tú, tus botas y tu EPP, tu cinturón de herramientas y lo que vayas subiendo. Todo. En nuestras obras usamos Tipo Uno o mejor, y Tipo Uno A si vas cargando material.` },

      { type: 'table', title: 'Clasificaciones de carga ANSI A14',
        headers: ['Tipo', 'Servicio', 'Carga nominal'],
        rows: [
          ['IAA', 'Servicio especial', '375 libras'],
          ['IA', 'Servicio extra pesado', '300 libras'],
          ['I', 'Servicio pesado', '250 libras'],
          ['II', 'Servicio mediano', '225 libras'],
          ['III', 'Servicio ligero (doméstico)', '200 libras · no en nuestras obras']
        ],
        note: `Nunca cargues una escalera más allá de su capacidad nominal. <cite>1926.1053(b)(3)</cite>`,
        narration: `Esta es la escala. Tipo Uno doble A, trescientas setenta y cinco libras. Uno A, trescientas. Tipo Uno, doscientas cincuenta. Tipo Dos, doscientas veinticinco. El Tipo Tres es una escalera de casa de doscientas libras, y se queda en la casa.`,
        sb: { visual: 'Tabla junto a assets/art/m1-duty-label.svg (calcomanía de la etiqueta).', build: 'Rise: bloque Table; imagen opcional de la etiqueta de clasificación.' } },

      { type: 'art', src: 'assets/art/m1-duty-label.svg', alt: 'Etiqueta de clasificación de carga de una escalera: Tipo IA, servicio extra pesado, 300 libras.',
        caption: `Busca esta calcomanía en el larguero. Sin etiqueta, no hay forma de saber la clasificación.` },

      { type: 'mcq', id: 'm1-mcq-duty',
        question: `Nate pesa 210 libras. Las botas, su EPP (sin arnés) y su cinturón de herramientas suman 15. Va a subir una cubeta de pasta de 47 libras al entrepiso. La escalera que está abajo es Tipo I. ¿La puede usar?`,
        options: [
          { text: 'No. 210 + 15 + 47 = 272 libras, más que las 250 del Tipo I. Necesita una Tipo IA (300 libras)', correct: true, fb: 'Correcto. Suma todo y luego lee la etiqueta.' },
          { text: 'Sí. Pesa 210, menos de 250', correct: false, fb: 'La clasificación cuenta todo lo que sube por la escalera, no nada más el peso del cuerpo.' },
          { text: 'Sí. Las clasificaciones ya traen un factor de seguridad', correct: false, fb: 'El factor de seguridad es para el fabricante. Tu límite es la etiqueta.' }],
        explain: `Clasificación de carga = persona + ropa y EPP + herramientas + materiales. No cargues una escalera más allá de su carga máxima prevista ni de la capacidad nominal del fabricante.`,
        cite: '1926.1053(b)(3); ANSI A14',
        narration: `Cuentas rápidas. Nate, su equipo y una cubeta de pasta. ¿Puede usar la Tipo Uno?`,
        sb: { visual: 'Avatar de Nate, cubeta de pasta, acercamiento a la etiqueta de la escalera.', build: 'Opción múltiple en Storyline con una capa de calculadora que muestra 210 + 15 + 47 = 272 contra 250.' } },

      { type: 'video', media: 'vid_m1',
        caption: `Del Departamento del Trabajo de EE. UU. (video en inglés)`,
        watchFor: `Fíjate cuántas veces la solución es escoger o armar la escalera, no subir con más cuidado.`,
        narration: `Uno corto de OSHA. Fíjate cuántas de las soluciones pasan antes de que alguien ponga un pie en un peldaño.`,
        sb: { visual: 'Video de YouTube incrustado con imagen de portada y pie de foto.', search: 'n/a (web video)', build: 'Rise: bloque Multimedia > Embed (YouTube). Alternativa en Storyline: Web Object.' } },

      { type: 'quote', speaker: 'rosa', mood: 'serious',
        text: `Cerca de un tablero o de un circuito energizado, quiero fibra de vidrio. El aluminio es un conductor con peldaños.`,
        narration: `Cerca de un tablero o de un circuito energizado, quiero fibra de vidrio. El aluminio es un conductor con peldaños.` },

      { type: 'callout', variant: 'receipt', title: 'El comprobante', cite: '1926.1053(b)(12)',
        body: `Si tú o la escalera pudieran tocar equipo eléctrico energizado expuesto, la escalera necesita <b>largueros no conductores</b>. En el nivel 4, eso quiere decir fibra de vidrio.`,
        narration: `Si tú o la escalera pudieran tocar equipo energizado expuesto, los largueros tienen que ser no conductores. En el nivel 4, eso quiere decir fibra de vidrio, siempre.` },

      { type: 'cards', title: 'Mito o verdad de campo: escoger una escalera', mode: 'myth',
        cards: [
          { front: `"Una escalera es una escalera. La que esté más cerca sirve."`, back: `El tipo, el largo, la clasificación de carga y el material importan. La más cercana muchas veces es la Tipo III de casa que alguien trajo.`, verdict: 'myth', cite: '1926.1053(b)(3)' },
          { front: `"La madera y la fibra de vidrio están bien cerca de la corriente; el aluminio no."`, back: `Los largueros de fibra de vidrio son la respuesta en la obra cerca de partes energizadas expuestas. La madera no debe llevar recubrimiento, salvo las etiquetas, y los largueros mojados o sucios conducen.`, verdict: 'truth', cite: '1926.1053(b)(12); 1926.1053(a)(12)' },
          { front: `"Dos escaleras cortas amarradas hacen una larga."`, back: `No, a menos que el fabricante las haya diseñado para unirse. Consigue el largo correcto.`, verdict: 'myth', cite: '1926.1053(a)(7)' },
          { front: `"La clasificación de carga es el peso del cuerpo."`, back: `Eres tú, tu EPP, tus herramientas y tu material. Súmalo todo.`, verdict: 'myth', cite: 'ANSI A14' }
        ],
        narration: `Mito o verdad de campo. Voltea cada tarjeta.`,
        sb: { build: 'Cuadrícula de tarjetas en Rise, 4 tarjetas; frente = afirmación, reverso = veredicto + por qué + cita.' } },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: `Revisa tu caja de herramientas y tu rack de escaleras. Lee cada etiqueta. Retira cualquier Tipo III, cualquier escalera sin etiqueta y cualquier escalera de aluminio que vaya para trabajo eléctrico. Trae la tarjeta de bolsillo contigo.`,
        narration: `El lunes en la mañana, revisa tu caja de herramientas y tu rack de escaleras y lee cada etiqueta. Retira cualquier Tipo Tres, cualquiera sin etiqueta y cualquier escalera de aluminio que vaya para trabajo eléctrico. Trae la tarjeta de bolsillo contigo.` },

      { type: 'download', title: 'Tarjeta de bolsillo: armado y selección de escaleras', desc: 'Frente: reglas de acceso, tipos de escalera, clasificaciones de carga. Reverso: armado y cómo subir.',
        file: 'jobaids/ladder-pocket-card.html', pdf: 'jobaids/pdf/ladder-pocket-card.pdf' },

      { type: 'continue', label: 'Repaso de conocimientos' }
    ] }
  ],

  kc: { title: 'Repaso de conocimientos: el acceso y la escalera correcta', questions: [
    { id: 'm1-kc1', question: `¿Qué desnivel exige una escalera fija o de mano en un punto de acceso del personal (sin rampa, pasarela, talud ni montacargas)?`, options: [
      { text: '19 pulgadas o más', correct: true, fb: 'Correcto. 1926.1051(a).' },
      { text: '24 pulgadas o más', correct: false, fb: 'Menos que eso: 19 pulgadas.' },
      { text: '6 pies o más', correct: false, fb: '6 pies es protección contra caídas bajo la Subparte M. Para el acceso son 19 pulgadas.' }],
      explain: `Se requiere una escalera fija o de mano en todos los puntos de acceso del personal con un desnivel de 19 pulgadas o más, a menos que haya una rampa, pasarela, talud inclinado o montacargas de personal.`, cite: '1926.1051(a)' },
    { id: 'm1-kc2', question: `Una sola escalera es la única forma de llegar al entrepiso. ¿Cuándo necesitas una escalera de doble listón o dos escaleras? Selecciona todas las que apliquen.`, multi: true, options: [
      { text: '25 empleados o más la usan como su único acceso', correct: true, fb: 'Correcto. Una condición.' },
      { text: 'Tiene tráfico en dos sentidos al mismo tiempo', correct: true, fb: 'Correcto. La otra condición.' },
      { text: 'La escalera mide más de 16 pies', correct: false, fb: 'El largo no es condición para esta regla.' }],
      explain: `Escalera de doble listón o dos o más escaleras separadas para 25 empleados o más, o cuando una escalera tiene tráfico en dos sentidos al mismo tiempo.`, cite: '1926.1051(a)(2)' },
    { id: 'm1-kc3', question: `La cuadrilla de Rosa está jalando cable junto a un tablero abierto y energizado en el nivel 4. ¿Qué escalera?`, options: [
      { text: 'Fibra de vidrio (largueros no conductores)', correct: true, fb: 'Correcto. Largueros no conductores cerca de equipo energizado expuesto.' },
      { text: 'Aluminio, si no tocan los largueros con una mano', correct: false, fb: 'La escalera misma puede hacer contacto. Usa largueros no conductores.' },
      { text: 'Cualquier escalera, si usan guantes de hule', correct: false, fb: 'El EPP no cambia la regla de la escalera.' }],
      explain: `Las escaleras deben tener largueros no conductores si se usan donde el empleado o la escalera pudieran tocar equipo eléctrico energizado expuesto.`, cite: '1926.1053(b)(12)' },
    { id: 'm1-kc4', question: `Dee (160 libras) más su EPP y herramientas (20 libras) va cargando una caja de conexiones de 30 libras. ¿Cuál es la clasificación de carga más baja que debe usar?`, options: [
      { text: 'Tipo II, 225 libras', correct: false, fb: '160 + 20 + 30 = 210 cabe en un Tipo II, pero en nuestras obras usamos Tipo I o mejor.' },
      { text: 'Tipo I, 250 libras', correct: true, fb: 'Correcto. 210 libras en total, y el Tipo I es el mínimo de Upchurch.' },
      { text: 'Tipo III, 200 libras', correct: false, fb: '210 libras es más de 200, y el Tipo III no entra a nuestras obras.' }],
      explain: `Suma persona + EPP + herramientas + material (210 libras). Nunca pases la capacidad nominal; Upchurch usa Tipo I (250 libras) o mejor en la obra.`, cite: '1926.1053(b)(3); ANSI A14' }
  ] }
});
