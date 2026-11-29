/* ==========================================================================
   Module 3 — Ármala bien, súbela bien (20 min · Storyline)
   Spanish edition of ladders-stairways/content/m3.js. Same ids, structure and keys.
   Voice: Tasha (líder de cuadrilla, persona competente), primera persona, de tú.
   Facts: docs/ladders-stairways/BUILD-SPEC.md §7 (1926.1053(b)).
   ========================================================================== */
COURSE.addModule({
  id: 'm3', num: 3, title: 'Ármala bien, súbela bien', minutes: 20,
  build: 'Storyline',
  tagline: 'La mayoría de las caídas de escalera empiezan antes de que alguien suba.',
  hero: 'img_m3_hero',
  objectives: [
    'Armar una escalera que no se sostiene sola a 1:4, con los largueros 3 pies por encima del descanso o la parte de arriba asegurada con una agarradera, sobre una base nivelada y firme, y asegurada para que no se mueva.',
    'Aplicar las reglas de la escalera de tijera: bien abierta y con los separadores trabados, nunca pararse en la tapa superior ni en el último peldaño, nunca cerrada y recargada como escalera sencilla.',
    'Proteger una escalera puesta en una puerta o un pasillo, y escoger una escalera no conductora cerca de partes energizadas expuestas.',
    'Subir y bajar de frente a la escalera, con al menos una mano en ella y sin cargar nada que pueda causar una caída.'
  ],
  citations: ['1926.1053(b)(1)', '1926.1053(b)(4)', '1926.1053(b)(5)(i)', '1926.1053(b)(6)', '1926.1053(b)(8)', '1926.1053(b)(9)',
              '1926.1053(b)(11)', '1926.1053(b)(12)', '1926.1053(b)(13)', '1926.1053(b)(16)', '1926.1053(b)(20)–(22)'],
  jobAids: [{ title: 'Tarjeta de bolsillo: armado y selección de escaleras', file: 'jobaids/ladder-pocket-card.html', pdf: 'jobaids/pdf/ladder-pocket-card.pdf',
              desc: 'La tabla 1:4 según el largo de trabajo, 3 pies por encima del descanso, reglas de la escalera de tijera y hábitos para subir. Cabe en la bolsa del chaleco.' }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm3-l1', title: 'Decide primero: el recorrido de escaleras del nivel 2', minutes: 6, blocks: [
      { type: 'hero', kicker: 'Módulo 3 · Ármala bien, súbela bien', title: 'La mayoría de las caídas de escalera empiezan en el piso',
        text: 'Antes de darte una sola regla, recorre el nivel 2 conmigo. Noventa segundos. Toca lo que tú pararías.',
        media: 'img_m3_hero',
        narration: 'Módulo tres. Antes de darte una sola regla, recorre el nivel dos conmigo. Tienes noventa segundos. Toca todo lo que tú pararías.',
        sb: { visual: 'Foto a pantalla completa: trabajo de tablaroca en interiores, trabajador en una escalera de tijera con todo su equipo de protección personal.', search: 'construction worker stepladder drywall hard hat', build: 'Rise: bloque de banner.' } },

      { type: 'quote', speaker: 'tasha', mood: 'calm',
        text: '9:15. La cuadrilla de Nate está colgando tablaroca, Rosa está jalando cable, y todas las escaleras de la obra están en algún lugar de este piso.',
        narration: 'Nueve quince. La cuadrilla de Nate está colgando tablaroca, Rosa está jalando cable, y todas las escaleras de la obra están en algún lugar de este piso.' },

      { type: 'hotspot', id: 'm3-hs-ladders', scene: 'ladders', title: 'Encuentra el peligro: nivel 2, 9:15 a. m.',
        intro: 'Toca cada escalera que tú pararías. Dos están bien armadas. Cuando encuentres seis, o se acabe el tiempo, ordena las tres que arreglarías primero.',
        timeLimit: 90, minFind: 6, rank: true,
        hazards: ['step-top-cap', 'step-folded-leaning', 'ext-short-landing', 'ladder-doorway', 'metal-near-panel', 'carry-load', 'base-unstable', 'broken-rung'],
        narration: 'Toca cada escalera que tú pararías. Dos están bien armadas. Cuando encuentres seis, o se acabe el tiempo, ordena las tres que arreglarías primero.',
        sb: { visual: 'Escena ilustrada assets/art/scene-ladders.svg (1600×900). Regiones tomadas de content/scenes.js \'ladders\'.', search: 'n/a (custom illustration)',
              build: 'Storyline: una diapositiva, 8 zonas interactivas (opacidad 0) + 2 distractores (ext-good, step-good). Variable HazFound. Temporizador suave de 90 s. Estado "encontrado" + capa de por qué/arreglo/cita por zona. Con HazFound ≥ 6 o al terminar el tiempo: capa de clasificación (arrastrar las 3 principales a los espacios); comparar con la gravedad.' } },

      { type: 'callout', variant: 'note', title: 'Lo que de verdad pone a prueba el recorrido',
        body: 'Nadie pasa por alto una escalera tirada en el piso. Lo que agarra a la gente es el armado que se ve normal porque todos lo hacen: la escalera de tijera cerrada, la tapa superior, la escalera que queda un pie corta del descanso.',
        narration: 'Nadie pasa por alto una escalera tirada en el piso. Lo que agarra a la gente es el armado que se ve normal porque todos lo hacen. La escalera de tijera cerrada. La tapa superior. La escalera que queda un pie corta del descanso.' },

      { type: 'poll', id: 'm3-poll-setup',
        question: 'Contesta con honestidad. Cuando armas una escalera de extensión, ¿cómo le das el ángulo?',
        options: [
          { label: 'A puro ojo', pct: 46 },
          { label: 'La prueba del brazo o del codo', pct: 31 },
          { label: 'Cuento peldaños y mido hacia afuera', pct: 12 },
          { label: 'La calcomanía de ángulo en el larguero', pct: 11 }
        ],
        note: 'Resultados de compañeros, preparados para este curso. Calcular a ojo funciona hasta que el espacio está apretado y la base se va metiendo. Siguiente lección: el número detrás de la costumbre.',
        narration: 'Escoge la que sea cierta. Nadie ve tu respuesta más que tú.',
        sb: { visual: 'Cuatro opciones para tocar; las barras aparecen con animación después de escoger.', build: 'Storyline: selección libre de una opción, sin puntaje; capa de resultados con barras fijas 46/31/12/11.' } },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo', input: true,
        body: '¿Qué escalera armada en tu obra todos pasan de largo? La que "siempre ha estado bien". Escríbela.',
        narration: '¿Qué escalera armada en tu obra todos pasan de largo? La que siempre ha estado bien. Escríbela.' },

      { type: 'continue', label: 'Los números detrás del armado' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm3-l2', title: 'La regla 1:4 y 3 pies por encima', minutes: 5, blocks: [
      { type: 'text', heading: 'Uno hacia afuera por cada cuatro hacia arriba',
        body: ['Una escalera recargada va más o menos a 1:4. Por cada 4 pies de <b>largo de trabajo</b>, la base va 1 pie hacia afuera del punto de apoyo superior. Eso es más o menos 75 grados. <cite>1926.1053(b)(5)(i)</cite>',
               'El largo de trabajo se mide a lo largo de la escalera, desde la base hasta donde se apoya arriba. No es el largo total de la escalera.'],
        narration: 'Una escalera recargada va más o menos en una proporción de uno a cuatro. Por cada cuatro pies de largo de trabajo, la base va un pie hacia afuera del punto de apoyo superior. Eso es como setenta y cinco grados. El largo de trabajo se mide a lo largo de la escalera, desde la base hasta donde se apoya arriba. No es el largo que trae impreso la etiqueta.' },

      { type: 'match', id: 'm3-match-setup', title: 'Arma la escalera del entrepiso',
        src: 'assets/art/m3-ladder-setup.svg',
        alt: 'Vista de lado de una escalera de extensión recargada en el borde del entrepiso del nivel 2: la base en el piso, la parte de arriba apoyada en el borde de la plataforma con los largueros sobresaliendo, un amarre arriba, y el área alrededor de la base y de la parte de arriba.',
        targets: [
          { id: 't-ratio', x: 30, y: 92 },
          { id: 't-length', x: 46, y: 48 },
          { id: 't-ext', x: 70, y: 10 },
          { id: 't-tie', x: 66, y: 22 },
          { id: 't-foot', x: 22, y: 88 },
          { id: 't-clear', x: 10, y: 70 }
        ],
        tags: [
          { text: '1 pie afuera por cada 4 pies arriba', target: 't-ratio', fb: 'La base va hacia afuera más o menos una cuarta parte del largo de trabajo. 1926.1053(b)(5)(i).' },
          { text: 'Largo de trabajo: de la base al apoyo superior', target: 't-length', fb: 'Se mide a lo largo de los largueros, desde la base hasta el punto donde se apoya arriba. Ese es el número que divides entre 4.' },
          { text: '≥ 3 pies por encima del descanso', target: 't-ext', fb: 'Los largueros sobresalen por lo menos 3 pies del descanso para que tengas de dónde agarrarte al subirte y bajarte. 1926.1053(b)(1).' },
          { text: 'Amarrada arriba / agarradera', target: 't-tie', fb: 'Asegurada para que no se resbale ni se le corra la base. Si los largueros no alcanzan 3 pies por encima, la parte de arriba se asegura a un soporte rígido y le pones una agarradera. 1926.1053(b)(1).' },
          { text: 'Zapatas niveladas, firmes y antiderrapantes', target: 't-foot', fb: 'Base firme y nivelada, o asegurada para que no se mueva. Las zapatas no reemplazan el cuidado al colocarla. 1926.1053(b)(6)–(7).' },
          { text: 'Área despejada arriba y abajo', target: 't-clear', fb: 'Nada de cables, recortes ni cubetas alrededor de la base o de la parte de arriba. 1926.1053(b)(9).' }
        ],
        narration: 'Arrastra cada etiqueta a la parte del armado que le corresponde.',
        sb: { visual: 'assets/art/m3-ladder-setup.svg, estilo plano; seis zonas invisibles para soltar.', search: 'extension ladder setup angle diagram', build: 'Storyline: arrastrar y soltar con 6 etiquetas y 6 zonas en las posiciones % indicadas, ajuste al centro, un elemento por zona, botón Enviar; capa de retroalimentación por etiqueta con cita.' } },

      { type: 'mcq', id: 'm3-base-16',
        question: 'La escalera se apoya en el borde del entrepiso. El largo de trabajo, de la base al apoyo superior, es de 16 pies. ¿Qué tan afuera va la base?',
        options: [
          { text: '2 pies', correct: false, fb: 'Muy parada. 16 ÷ 4 = 4. A 2 pies la escalera se puede ir para atrás cuando te inclinas.' },
          { text: '4 pies', correct: true, fb: 'Correcto. 16 ÷ 4 = 4 pies hacia afuera.' },
          { text: '6 pies', correct: false, fb: 'Muy acostada. A 6 pies la base se puede correr hacia afuera y los largueros cargan más esfuerzo.' }],
        explain: 'Distancia de la base = largo de trabajo ÷ 4.', cite: '1926.1053(b)(5)(i)',
        narration: 'Cuentas rápidas. Dieciséis pies de largo de trabajo. ¿Qué tan afuera va la base?' },

      { type: 'mcq', id: 'm3-base-20',
        question: 'Rosa necesita alcanzar una abrazadera de viga. El largo de trabajo es de 20 pies. ¿Dónde va la base?',
        options: [
          { text: '3 pies hacia afuera', correct: false, fb: '20 ÷ 4 = 5. A 3 pies queda muy parada.' },
          { text: '5 pies hacia afuera', correct: true, fb: 'Correcto. 20 ÷ 4 = 5 pies.' },
          { text: '8 pies hacia afuera', correct: false, fb: 'Muy acostada. 20 ÷ 4 = 5 pies.' }],
        explain: 'Distancia de la base = largo de trabajo ÷ 4.', cite: '1926.1053(b)(5)(i)',
        narration: 'Veinte pies de largo de trabajo. ¿Dónde va la base?' },

      { type: 'mcq', id: 'm3-ext-length',
        question: 'El entrepiso está a 12 pies de altura. Dee agarra una escalera de extensión que llega justo a 12 pies con el ángulo correcto. ¿Qué está mal?',
        options: [
          { text: 'Nada. Llega al descanso.', correct: false, fb: 'Llegar no es suficiente. Bajarse de una escalera que termina en el borde es como la gente se cae.' },
          { text: 'Está corta: los largueros tienen que sobresalir por lo menos 3 pies por encima del descanso, o la parte de arriba debe ir asegurada con una agarradera', correct: true, fb: 'Correcto. Necesita unos 15 pies de largo de trabajo hasta arriba, o la parte de arriba asegurada y una agarradera.' },
          { text: 'Está muy larga para una altura de 12 pies', correct: false, fb: 'Más larga está bien. Corta es el problema.' }],
        explain: 'Escaleras portátiles para llegar a un descanso superior: largueros por lo menos 3 pies por encima del descanso, o la parte de arriba asegurada a un soporte rígido con un dispositivo para agarrarse.', cite: '1926.1053(b)(1)',
        narration: 'El entrepiso está a doce pies de altura. Dee agarra una escalera de extensión que llega justo a doce pies. ¿Qué está mal?' },

      { type: 'process', title: 'Armado de la escalera de extensión, cinco pasos',
        steps: [
          { title: '1 · Revisa antes de cargarla', body: 'El tipo y la clasificación de carga correctos para ti más herramientas y material. De fibra de vidrio si hay algo energizado cerca. Inspección rápida: peldaños, largueros, zapatas, seguros.' },
          { title: '2 · Afiánzala y luego levántala', body: 'La base contra algo firme o con un compañero deteniéndola. Levántala caminando y extiéndela antes de que alguien suba. Nunca la extiendas ni la muevas con alguien arriba. <cite>1926.1053(b)(11)</cite>' },
          { title: '3 · Dale el ángulo', body: 'La base hacia afuera ¼ del largo de trabajo. La prueba del brazo (puntas de las botas en las zapatas, brazos estirados hasta un peldaño) es una costumbre para revisarlo, no la regla en sí.' },
          { title: '4 · Arriba y abajo', body: 'Largueros 3 pies por encima del descanso, los dos largueros apoyados parejo, seguros puestos. Amarra arriba, asegura la base. Despeja el área. <cite>1926.1053(b)(1), (b)(10)</cite>' },
          { title: '5 · Protégela', body: 'En una puerta, un pasillo o una entrada de vehículos: cierra con llave o bloquea la puerta, pon barricada, o asegura la escalera para que el tráfico no la tumbe. <cite>1926.1053(b)(8)</cite>' }
        ],
        narration: 'Cinco pasos. Revisa antes de cargarla. Afiánzala y luego levántala. Dale el ángulo, una cuarta parte del largo de trabajo. Arriba y abajo: tres pies por encima, los dos largueros apoyados, amarrada. Y protégela del tráfico.',
        sb: { visual: 'Proceso de cinco pasos con un ícono pequeño cada uno (escalera, manos, ángulo, amarre, barricada).', build: 'Rise: bloque Process, 5 pasos.' } },

      { type: 'callout', variant: 'tip', title: 'Capataz: la etiqueta es parte del armado',
        body: 'La clasificación de carga cuenta a quien sube más ropa, equipo de protección, herramientas y material. Un electricista de 220 libras con una bolsa de 35 libras en una escalera Tipo II (225 libras) pasa del límite. <cite>1926.1053(b)(3)</cite>',
        narration: 'Capataces, la etiqueta es parte del armado. La clasificación de carga cuenta a la persona más ropa, equipo de protección, herramientas y material. Un electricista de doscientas veinte libras con una bolsa de treinta y cinco libras se pasa del límite de una escalera Tipo dos.' },

      { type: 'video', media: 'vid_m3', caption: 'Del American Ladder Institute (video en inglés).',
        watchFor: 'Fíjate cómo revisan el ángulo y cuánto sobresalen los largueros del descanso. Luego compáralo con la actividad de arrastrar que acabas de hacer.',
        narration: `Uno corto del American Ladder Institute, en inglés. Fíjate en el armado: el ángulo, y cuánto sobresalen los largueros del descanso.`,
        sb: { visual: 'Video de YouTube incrustado con imagen de portada y pie de foto.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed (YouTube). Storyline: Web Object.' } },
      { type: 'continue' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm3-l3', title: 'Escaleras de tijera, puertas y electricidad', minutes: 5, blocks: [
      { type: 'dialogue', title: 'Ray y la escalera de tijera cerrada',
        lines: [
          { speaker: 'tasha', text: 'Ray, esa escalera de tijera está cerrada y recargada en la pared.' },
          { speaker: 'ray', text: 'Toda la vida he usado la de tijera cerrada. Es una escalera.' },
          { speaker: 'tasha', text: 'Es una escalera hecha para usarse abierta. Cerrada, las zapatas quedan en mal ángulo y los largueros de atrás se resbalan.' },
          { speaker: 'ray', text: '¿Y qué, voy por la de extensión hasta el tráiler?' },
          { speaker: 'tasha', text: 'O abres esta y la paras debajo del trabajo. Dos minutos de cualquier forma.' }
        ],
        narration: 'Ray, esa escalera de tijera está cerrada y recargada en la pared. Toda la vida he usado la de tijera cerrada. Es una escalera. Es una escalera hecha para usarse abierta. Cerrada, las zapatas quedan en mal ángulo y los largueros de atrás se resbalan. ¿Y qué, voy por la de extensión? O abres esta y la paras debajo del trabajo. Dos minutos de cualquier forma.',
        sb: { visual: 'Diálogo: avatares de Tasha y Ray, globos de conversación; pasillo del nivel 2.', build: 'Storyline: diapositiva de diálogo, clic para avanzar.' } },

      { type: 'labeled', src: 'assets/art/m3-stepladder.svg',
        alt: 'Escalera de tijera abierta con la tapa superior y el último peldaño marcados, los separadores trabados, los refuerzos cruzados de atrás y las zapatas antiderrapantes.',
        markers: [
          { x: 50, y: 10, title: 'Tapa superior', body: 'No es un peldaño. Nunca. <cite>1926.1053(b)(13)</cite>' },
          { x: 50, y: 24, title: 'Último peldaño', body: 'Tampoco es un peldaño. Si lo necesitas, necesitas una escalera más alta.' },
          { x: 50, y: 52, title: 'Separadores', body: 'Bien abiertos y trabados antes de subir. <cite>1926.1053(a)(8)</cite>' },
          { x: 76, y: 50, title: 'Refuerzos cruzados de atrás', body: 'No son para subir, a menos que sea una escalera de doble subida. <cite>1926.1053(b)(14)</cite>' },
          { x: 30, y: 92, title: 'Zapatas', body: 'Las cuatro sobre una superficie nivelada y firme. Nada de cubetas ni recortes. <cite>1926.1053(b)(6)</cite>' }
        ],
        caption: 'Toca cada marcador.',
        narration: 'Recorre la escalera de tijera. La tapa superior y el último peldaño: no son peldaños. Separadores abiertos y trabados. Los refuerzos de atrás no son para subir. Las cuatro zapatas en piso nivelado y firme.',
        sb: { visual: 'assets/art/m3-stepladder.svg con 5 marcadores.', build: 'Rise: Labeled Graphic, 5 marcadores.' } },

      { type: 'cards', title: 'Mito o verdad de campo: escaleras de tijera', mode: 'myth',
        cards: [
          { front: 'Una escalera de tijera cerrada y recargada en la pared sirve para alcanzar algo rápido.', back: 'Las escaleras se usan solo para lo que fueron diseñadas. Ábrela, o consigue una escalera para recargar.', verdict: 'myth', cite: '1926.1053(b)(4)' },
          { front: 'Pararse en la tapa superior está bien si alguien detiene la escalera.', back: 'La tapa y el último peldaño nunca son peldaños, con o sin alguien deteniendo. Consigue una escalera más alta o una plataforma elevadora.', verdict: 'myth', cite: '1926.1053(b)(13)' },
          { front: 'No puedes mover una escalera con alguien arriba, ni un pie.', back: 'Así es. No se mueve, no se recorre ni se extiende con alguien arriba. Bájate, muévela y vuelve a subir.', verdict: 'truth', cite: '1926.1053(b)(11)' }
        ],
        narration: 'Mito o verdad de campo. Voltea cada tarjeta.',
        sb: { build: 'Rise: cuadrícula de tarjetas, 3 tarjetas; frente = afirmación, reverso = veredicto, por qué, cita.' } },

      { type: 'text', heading: 'Una escalera frente a una puerta es una escalera esperando el golpe',
        body: 'Alguien empuja la puerta del pasillo con un carrito y tu escalera se va con ella. En una puerta, un pasillo o una entrada de vehículos: cierra con llave o bloquea la puerta, pon barricada en el área, o asegura la escalera. <cite>1926.1053(b)(8)</cite>',
        narration: 'Alguien empuja la puerta del pasillo con un carrito, y tu escalera se va con ella. En una puerta, un pasillo o una entrada de vehículos, cierra con llave o bloquea la puerta, pon barricada en el área, o asegura la escalera.' },

      { type: 'scenario', id: 'm3-rosa-panel', title: 'Escenario contra reloj: el tablero abierto',
        intro: 'Cuarto eléctrico del nivel 4. Rosa está jalando un alimentador hacia un tablero que sigue energizado. Cada decisión cuesta tiempo. Fíjate en el reloj.',
        clock: { label: 'Minutos perdidos', unit: 'min', limit: 20, warnAt: 10 },
        start: 'n0',
        narration: 'Cuarto eléctrico del nivel cuatro. Rosa está jalando un alimentador hacia un tablero que sigue energizado. Cada decisión cuesta tiempo.',
        sb: { visual: 'Escena de Storyline: cuarto eléctrico, tablero abierto sin tapa, escalera de extensión de aluminio recargada al lado, avatares de Rosa y Dee. Reloj arriba a la derecha.', search: 'electrician panel construction ladder illustration', build: 'Storyline: variable numérica Clock (+tiempo por decisión); ámbar en 10, rojo en 20. Tres capas finales con Volver a jugar.' },
        nodes: {
          n0: { speaker: 'dee',
            text: 'Dee arrastra la única escalera que hay en el piso: una escalera de extensión de aluminio de 20 pies. "Rosa, ¿dónde la quieres? ¿Junto al tablero?"',
            choices: [
              { text: 'Alto. El aluminio no se acerca a un tablero abierto y energizado. Trae una escalera de fibra de vidrio.', next: 'n1', tone: 'good', time: 5,
                fb: 'Cinco minutos a la caja de herramientas del nivel 3. Barato.', cite: '1926.1053(b)(12)' },
              { text: 'Está bien, siempre que Rosa mantenga la escalera a un par de pies de las barras.', next: 'bad', tone: 'bad', time: 0,
                fb: 'Un resbalón del larguero y la escalera es el camino a tierra. La regla es largueros no conductores, no calcular la distancia a ojo.' },
              { text: 'Forra con cinta los largueros donde quedan más cerca del tablero.', next: 'bad', tone: 'bad', time: 2,
                fb: 'La cinta no es aislamiento para el larguero de una escalera. Largueros no conductores, o ninguna escalera cerca de partes energizadas expuestas.' }
            ] },
          n1: { speaker: 'rosa',
            text: 'Rosa regresa con una escalera de tijera de fibra de vidrio. "¿Esta alcanza? La caja de jalado está como a 9 pies." Es una escalera de tijera de 6 pies.',
            choices: [
              { text: 'Está corta. En una de 6 pies quedaría parada en la tapa superior. Trae la de fibra de vidrio de 8 pies.', next: 'n2', tone: 'good', time: 4,
                fb: 'La escalera correcta, la altura correcta. La tapa superior y el último peldaño nunca son peldaños.', cite: '1926.1053(b)(13)' },
              { text: 'Se puede parar en el último peldaño para un solo jalón.', next: 'ok', tone: 'bad', time: 0,
                fb: 'Un solo jalón es como pasa. El último peldaño no es un peldaño.' }
            ] },
          n2: { speaker: 'marco',
            text: 'Marco por radio: "El inspector recorre el nivel 4 a las diez. ¿Puedes terminar eso antes?" La puerta del cuarto da al pasillo por donde pasan los carritos.',
            choices: [
              { text: 'Pon un cono y un letrero en la puerta, bloquéala abierta y dile a Marco que a las diez y cuarto.', next: 'good', tone: 'good', time: 3,
                fb: 'Puerta bloqueada, área con barricada, programa avisado. Quince minutos tarde es mejor que una escalera tumbada en un cuarto eléctrico.', cite: '1926.1053(b)(8)' },
              { text: 'Apúrate. La puerta está bien, aquí no entra nadie.', next: 'ok', tone: 'ok', time: 0,
                fb: 'Siempre entra alguien. Las puertas se cierran con llave, se bloquean o se les pone barricada.' }
            ] },
          good: { end: true, outcome: 'good', title: 'Jalón limpio',
            text: 'Escalera de fibra de vidrio, altura correcta, puerta bloqueada. Rosa hace el jalón, y el inspector ve un armado sin nada que anotar.', cite: '1926.1053(b)(8), (b)(12), (b)(13)' },
          ok: { end: true, outcome: 'ok', title: 'Te salvaste de suerte',
            text: 'No pasó nada. Pero el armado tenía una puerta abierta a un mal día. La próxima vez: no conductora, con la altura suficiente y la puerta controlada.' },
          bad: { end: true, outcome: 'bad', title: 'Alto',
            text: 'Una escalera conductora junto a un tablero abierto y energizado es el tipo de armado que acaba con una carrera. Largueros no conductores en cualquier lugar donde la escalera o quien sube pueda tocar partes energizadas expuestas.', cite: '1926.1053(b)(12)' }
        } },

      { type: 'quote', speaker: 'rosa', mood: 'serious',
        text: 'No me importa qué tan lejos esté de las barras. Si el tablero está sin tapa, el aluminio se queda en el pasillo.',
        narration: 'No me importa qué tan lejos esté de las barras. Si el tablero está sin tapa, el aluminio se queda en el pasillo.' },

      { type: 'video', media: 'vid_m3_step', caption: 'Del American Ladder Institute (video en inglés).',
        watchFor: 'Fíjate en los dos lugares de una escalera de tijera que nunca son peldaños, y en cómo se traban los separadores.',
        narration: `Ahora, escaleras de tijera, en un video en inglés. Fíjate en los dos lugares que nunca son peldaños, y en cómo se traban los separadores.`,
        sb: { visual: 'Video de YouTube incrustado con portada de título de la marca.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed (YouTube). Storyline: Web Object.' } },
      { type: 'continue' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm3-l4', title: 'Cómo subir', minutes: 4, blocks: [
      { type: 'quote', speaker: 'dee', mood: 'worried',
        text: 'Traía una caja de conexiones en una mano. Pensé que con una mano bastaba. Luego la bota se me atoró en el peldaño.',
        narration: 'Traía una caja de conexiones en una mano. Pensé que con una mano bastaba. Luego la bota se me atoró en el peldaño.' },

      { type: 'text', heading: 'Tres puntos de contacto: la costumbre detrás de la regla',
        body: ['La regla dice tres cosas: de frente a la escalera al subir y al bajar, por lo menos una mano agarrada, y no cargar nada que te pueda quitar el equilibrio. <cite>1926.1053(b)(20)–(22)</cite>',
               'Tres puntos de contacto (dos manos y un pie, o dos pies y una mano) es la costumbre que te mantiene dentro de las tres. Las herramientas van en el cinturón o en una cuerda para subir material.'],
        narration: 'La regla dice tres cosas. De frente a la escalera al subir y al bajar. Por lo menos una mano agarrada. Y no cargar nada que te pueda quitar el equilibrio. Tres puntos de contacto es la costumbre que te mantiene dentro de las tres. Las herramientas van en el cinturón o suben con una cuerda.' },

      { type: 'sequence', id: 'm3-seq-climb', title: 'Pon la subida en orden',
        prompt: 'Dee necesita llevar una caja de conexiones al entrepiso. Pon sus pasos en el orden correcto.',
        items: [
          'Revisar el armado: ángulo, 3 pies por encima del descanso, amarrada, zapatas niveladas',
          'Enganchar la caja a una cuerda o poner las conexiones en una bolsa',
          'Ponerse de frente a la escalera y subir con tres puntos de contacto',
          'Bajarse arriba agarrada de los largueros que sobresalen del descanso',
          'Subir la caja con la cuerda'
        ],
        fb: 'Primero el armado, manos libres, de frente, usa los largueros que sobresalen para bajarte, y luego sube la carga.',
        narration: 'Pon los pasos de Dee en orden.',
        sb: { build: 'Storyline: secuencia de arrastrar y soltar, 5 elementos; alternativa en Rise: Sorting.' } },

      { type: 'callout', variant: 'receipt', title: 'El comprobante', cite: '1926.1053(b)(20)–(22)',
        body: 'De frente a la escalera. Por lo menos una mano en ella mientras te mueves. Ningún objeto ni carga que te pueda hacer perder el equilibrio.',
        narration: 'De frente a la escalera. Por lo menos una mano en ella mientras te mueves. Ninguna carga que te cueste el equilibrio.' },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo', input: true,
        body: '¿Qué sube tu cuadrilla por las escaleras que debería subir con una cuerda o en una bolsa? Nombra una cosa.',
        narration: '¿Qué sube tu cuadrilla por las escaleras que debería subir con una cuerda o en una bolsa? Nombra una cosa.' },

      { type: 'download', title: 'Tarjeta de bolsillo: armado y selección de escaleras', file: 'jobaids/ladder-pocket-card.html', pdf: 'jobaids/pdf/ladder-pocket-card.pdf',
        desc: 'La tabla 1:4 según el largo de trabajo, 3 pies por encima del descanso, reglas de la escalera de tijera y cómo subir. Tamaño para la bolsa del chaleco.',
        sb: { build: 'Rise: adjunto o botón que enlaza al PDF dentro del paquete del LMS.' } },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: 'Escoge tres escaleras en uso antes de las 9 a. m. Revisa cada una: ángulo, 3 pies por encima, amarrada, zapatas, puerta, último peldaño. Arregla una cosa en ese momento.',
        narration: 'Para el lunes. Escoge tres escaleras en uso antes de las nueve. Revisa el ángulo, tres pies por encima, amarrada, zapatas, puerta y último peldaño. Arregla una cosa en ese momento.' }
    ]}
  ],

  kc: { title: 'Repaso de conocimientos: armado y subida', questions: [
    { id: 'm3-kc1', question: 'Una escalera de extensión tiene 24 pies de largo de trabajo hasta su apoyo superior. ¿Qué tan afuera debe ir la base?', options: [
      { text: '4 pies', correct: false, fb: '24 ÷ 4 = 6.' },
      { text: '6 pies', correct: true, fb: 'Correcto. Una cuarta parte del largo de trabajo.' },
      { text: '8 pies', correct: false, fb: 'Muy acostada. 24 ÷ 4 = 6 pies.' }],
      explain: 'Escaleras que no se sostienen solas: la distancia horizontal del apoyo superior a la base es más o menos una cuarta parte del largo de trabajo.', cite: '1926.1053(b)(5)(i)' },
    { id: 'm3-kc2', question: 'La escalera de extensión al entrepiso no alcanza a sobresalir 3 pies por encima del descanso. ¿Qué la hace aceptable?', options: [
      { text: 'Un segundo trabajador deteniendo la base', correct: false, fb: 'Detener la base ayuda abajo. No te da de dónde agarrarte arriba.' },
      { text: 'Asegurar la parte de arriba a un soporte rígido y poner una agarradera, como una barra para agarrarse', correct: true, fb: 'Correcto. Esa es la alternativa que da la regla.' },
      { text: 'Ponerla un poco más parada', correct: false, fb: 'Más parada no resuelve el bajarse arriba.' }],
      explain: 'Largueros por lo menos 3 pies por encima del descanso, o la parte de arriba asegurada a un soporte rígido con un dispositivo para agarrarse.', cite: '1926.1053(b)(1)' },
    { id: 'm3-kc3', question: '¿Cuáles de estos usos de la escalera de tijera están permitidos? Selecciona todos los que apliquen.', multi: true, options: [
      { text: 'Bien abierta con los separadores trabados, parado abajo del último peldaño', correct: true, fb: 'Así está diseñada para usarse.' },
      { text: 'Cerrada y recargada contra una pared', correct: false, fb: 'Se usa solo para lo que fue diseñada. (b)(4).' },
      { text: 'Parado en la tapa superior con un compañero deteniéndola', correct: false, fb: 'La tapa y el último peldaño nunca son peldaños. (b)(13).' },
      { text: 'Escalera de tijera de fibra de vidrio junto a un tablero energizado', correct: true, fb: 'Largueros no conductores cerca de partes energizadas expuestas. (b)(12).' }],
      explain: 'Abierta y trabada, abajo del último peldaño, no conductora cerca de la electricidad.', cite: '1926.1053(b)(4), (b)(12), (b)(13)' },
    { id: 'm3-kc4', question: 'Dee necesita llevar una caja de conexiones al entrepiso. ¿Cuál es la forma correcta?', options: [
      { text: 'Cargarla en una mano y subir con la otra', correct: false, fb: 'Una mano es el mínimo, y la caja todavía le puede quitar el equilibrio.' },
      { text: 'Subir de frente a la escalera con las manos libres, y luego subir la caja con una cuerda', correct: true, fb: 'Correcto. De frente, manos en la escalera, la carga por separado.' },
      { text: 'Subir de espaldas a la escalera para ver dónde pone la caja', correct: false, fb: 'Siempre de frente a la escalera al subir y al bajar.' }],
      explain: 'De frente a la escalera; por lo menos una mano agarrada; ninguna carga que pueda causar una caída.', cite: '1926.1053(b)(20)–(22)' }
  ] }
});
