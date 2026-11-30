/* ==========================================================================
   Módulo 3 — Aprueba el armado, o regrésalo (20 min · Storyline)
   Spanish edition of ladders-stairways/content/m3.js (v2, competent person level): the learner is the CP
   who walks the floor and approves, sends back or stops each ladder setup.
   Voice: Tasha (newly designated competent person), first person, peer to peer.
   Facts: docs/ladders-stairways/BUILD-SPEC.md §7 (1926.1053).
   ========================================================================== */
COURSE.addModule({
  id: 'm3', num: 3, title: 'Aprueba el armado o regrésalo', minutes: 20,
  build: 'Storyline',
  tagline: 'Cada escalera en el piso está aprobada, regresada o parada. Tú decides cuál.',
  hero: 'img_m3_hero',
  objectives: [
    'Verificar el armado de una escalera que no se sostiene sola antes de aprobarlo: ángulo 1:4, largueros 3 pies por encima del descanso o la parte de arriba asegurada con una agarradera, apoyo nivelado y firme, asegurada, y despejada arriba y abajo.',
    'Decidir si un armado se aprueba, se regresa para corregirlo o se para ahora mismo, incluyendo el mal uso de la escalera de tijera, escaleras en puertas y escaleras conductoras cerca de partes energizadas expuestas.',
    'Confirmar que una escalera de gato con una subida de 24 pies o más tenga un dispositivo de seguridad para escaleras, SRL con plataformas de descanso, o una jaula o pozo con secciones de no más de 50 pies.',
    'Corregir en el momento las subidas y los armados inseguros, incluyendo la cuadrilla de un subcontratista, y darle seguimiento con su capataz.'
  ],
  citations: ['1926.32(f)', '1926.1053(a)(8)', '1926.1053(a)(18)', '1926.1053(a)(19)', '1926.1053(a)(24)', '1926.1053(b)(1)', '1926.1053(b)(3)',
              '1926.1053(b)(4)', '1926.1053(b)(5)(i)', '1926.1053(b)(6)', '1926.1053(b)(8)', '1926.1053(b)(9)', '1926.1053(b)(11)',
              '1926.1053(b)(12)', '1926.1053(b)(13)', '1926.1053(b)(16)', '1926.1053(b)(20)–(22)'],
  jobAids: [{ title: 'Tarjeta del plan de acceso', file: 'jobaids/access-plan-card.html', pdf: 'jobaids/pdf/access-plan-card.pdf',
              desc: 'Frente: planea el acceso a un área de trabajo. Reverso: lo que revisas antes de aprobar una escalera, con aprobar, regresar o parar.' }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm3-l1', title: 'Decide primero: tu recorrido por el nivel 2', minutes: 6, blocks: [
      { type: 'hero', kicker: 'Módulo 3 · Aprueba el armado, o regrésalo', title: 'Tu piso, tu decisión',
        text: 'Cada escalera del nivel 2 se puso sin preguntarme. Ahora me toca recorrerlo. Noventa segundos: toca cada armado que no aprobarías.',
        media: 'img_m3_hero',
        narration: 'Módulo tres. Cada escalera del nivel 2 se puso sin preguntarme. Ahora me toca recorrerlo. Tienes noventa segundos. Toca cada armado que no aprobarías.',
        sb: { visual: 'Foto a sangre completa: escaleras de tijera y una escalera de extensión con las etiquetas a la vista.', search: 'construction stepladder extension ladder labels', build: 'Bloque de banner de Rise.' } },

      { type: 'quote', speaker: 'tasha', mood: 'calm',
        text: '9:15. La cuadrilla de Nate está colgando tablaroca y Rosa está jalando cable. Ocho escaleras en uso. Yo soy la persona competente, así que cada una es decisión mía.',
        narration: 'Nueve y cuarto. La cuadrilla de Nate está colgando tablaroca y Rosa está jalando cable. Ocho escaleras en uso. Yo soy la persona competente, así que cada una es decisión mía.' },

      { type: 'hotspot', id: 'm3-hs-ladders', scene: 'ladders', title: 'Tu recorrido: nivel 2, 9:15 a. m.',
        intro: 'Toca cada armado que no aprobarías. Dos están bien hechos: déjalos en paz. Cuando encuentres seis, o se acabe el tiempo, ordena los tres que atenderías primero.',
        timeLimit: 90, minFind: 6, rank: true,
        hazards: ['step-top-cap', 'step-folded-leaning', 'ext-short-landing', 'ladder-doorway', 'metal-near-panel', 'carry-load', 'base-unstable', 'broken-rung'],
        narration: 'Toca cada armado que no aprobarías. Dos están bien hechos, así que déjalos en paz. Cuando encuentres seis, o se acabe el tiempo, ordena los tres que atenderías primero.',
        sb: { visual: 'Escena ilustrada assets/art/scene-ladders.svg (1600×900). Regiones de content/scenes.js \'ladders\'.', search: 'n/a (custom illustration)',
              build: 'Storyline: una diapositiva, 8 zonas sensibles (opacidad 0) + 2 señuelos (ext-good, step-good). Variable HazFound. Temporizador suave de 90 s. Estado de encontrado + capa de por qué/corrección/cita por zona. Con HazFound ≥ 6 o al terminar el tiempo: capa de orden (arrastra los 3 primeros a las casillas); se compara con la gravedad. Indicación: "¿Cuáles tres atiendes primero?"' } },

      { type: 'callout', variant: 'note', title: 'Cómo las ordené yo',
        body: 'Primero va quien está expuesto ahorita: la tapa superior, la escalera de aluminio junto al tablero energizado, el peldaño roto. Luego los armados que están por subirse. Una escalera sin nadie arriba puede esperar dos minutos. Una persona arriba de una mala, no.',
        narration: 'Cómo las ordené yo. Primero va quien está expuesto ahorita. La tapa superior, la escalera de aluminio junto al tablero energizado, el peldaño roto. Luego los armados que están por subirse. Una escalera sin nadie arriba puede esperar dos minutos. Una persona arriba de una mala, no.' },

      { type: 'poll', id: 'm3-poll-verify',
        question: 'Cuando pasas junto a la escalera de extensión de una cuadrilla, ¿cómo revisas el ángulo antes de dejarla pasar?',
        options: [
          { label: 'Le calculo a ojo', pct: 46 },
          { label: 'La prueba del brazo o del codo', pct: 31 },
          { label: 'Cuento peldaños y reviso la distancia de la base', pct: 12 },
          { label: 'Casi nunca lo reviso', pct: 11 }
        ],
        note: 'Resultados de compañeros escritos para este curso. A ojo funciona hasta que el piso se llena y la base se va metiendo. Siguiente lección: el número contra el que revisas.',
        narration: 'Escoge la que sea cierta. Nadie ve tu respuesta más que tú.',
        sb: { visual: 'Cuatro opciones para tocar; las barras se animan después de escoger.', build: 'Storyline: escoger una, libre, sin puntaje; capa de resultados con barras fijas 46/31/12/11.' } },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo', input: true,
        body: '¿Qué armado de escalera en tu obra has dejado pasar porque "siempre ha salido bien"? Escríbelo. Ahora eres tú quien lo aprueba.',
        narration: '¿Qué armado de escalera en tu obra has dejado pasar porque siempre ha salido bien? Escríbelo. Ahora eres tú quien lo aprueba.' },

      { type: 'continue', label: 'Lo que verificas antes de aprobar' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm3-l2', title: 'Lo que verificas antes de aprobar', minutes: 5, blocks: [
      { type: 'text', heading: 'El número contra el que revisas: 1:4',
        body: ['Una escalera recargada va más o menos a 1:4. Por cada 4 pies de <b>largo de trabajo</b>, la base va 1 pie hacia afuera del punto de apoyo superior. Más o menos 75 grados. <cite>1926.1053(b)(5)(i)</cite>',
               'El largo de trabajo se mide a lo largo de los largueros, desde la base hasta donde se apoya arriba. Divídelo entre 4 y mira la base.'],
        narration: 'El número contra el que revisas es uno a cuatro. Por cada cuatro pies de largo de trabajo, la base va un pie hacia afuera del punto de apoyo superior. Más o menos setenta y cinco grados. El largo de trabajo se mide a lo largo de los largueros, desde la base hasta donde se apoya arriba. Divídelo entre cuatro y mira la base.' },

      { type: 'match', id: 'm3-match-setup', title: 'Antes de aprobar la escalera del entrepiso',
        src: 'assets/art/m3-ladder-setup.svg',
        alt: 'Vista lateral de una escalera de extensión recargada en el borde del entrepiso del nivel 2: la base en el piso, la parte de arriba apoyada en el borde de la plataforma con los largueros sobresaliendo, un amarre arriba, y el área alrededor de la base y de arriba.',
        targets: [
          { id: 't-ratio', x: 30, y: 92 },
          { id: 't-length', x: 46, y: 48 },
          { id: 't-ext', x: 70, y: 10 },
          { id: 't-tie', x: 66, y: 22 },
          { id: 't-foot', x: 22, y: 88 },
          { id: 't-clear', x: 10, y: 70 }
        ],
        tags: [
          { text: '1 pie afuera por cada 4 pies arriba', target: 't-ratio', fb: 'Revisa la base: más o menos una cuarta parte del largo de trabajo hacia afuera. 1926.1053(b)(5)(i).' },
          { text: 'Largo de trabajo: de la base al apoyo de arriba', target: 't-length', fb: 'Se mide a lo largo de los largueros hasta donde se apoya arriba. Ese es el número que divides entre 4.' },
          { text: '≥ 3 pies por encima del descanso', target: 't-ext', fb: 'Largueros por lo menos 3 pies más allá del descanso, para que quien sube tenga de dónde agarrarse al subirse y al bajarse. 1926.1053(b)(1).' },
          { text: 'Amarrada arriba / agarradera', target: 't-tie', fb: 'Asegurada para que no se resbale. Si los largueros no alcanzan 3 pies por encima, la parte de arriba se asegura a un soporte rígido y se pone una agarradera. 1926.1053(b)(1).' },
          { text: 'Zapatas niveladas, firmes y antiderrapantes', target: 't-foot', fb: 'Apoyo estable y nivelado, o asegurada para que no se corra. 1926.1053(b)(6)–(7).' },
          { text: 'Área despejada arriba y abajo', target: 't-clear', fb: 'Nada de cables, recortes ni cubetas en la base ni arriba. 1926.1053(b)(9).' }
        ],
        narration: 'Seis cosas que verificas antes de aprobar esta escalera. Arrastra cada una a la parte del armado que le corresponde.',
        sb: { visual: 'assets/art/m3-ladder-setup.svg, estilo plano; seis zonas de soltar invisibles.', search: 'extension ladder setup angle diagram', build: 'Storyline arrastrar y soltar: 6 etiquetas, 6 zonas en las posiciones % indicadas, se centran al soltar, una por zona, botón Enviar; capa de retroalimentación por etiqueta con cita. Título: "Antes de aprobar".' } },

      { type: 'mcq', id: 'm3-base-16',
        question: 'El trabajador de Nate armó la escalera del entrepiso. El largo de trabajo hasta el apoyo de arriba es de 16 pies. La base está 4 pies hacia afuera. ¿Qué decides?',
        options: [
          { text: 'Regrésala: está muy parada', correct: false, fb: '16 ÷ 4 = 4. La base está justo donde debe.' },
          { text: 'Apruebas el ángulo: 16 ÷ 4 = 4 pies', correct: true, fb: 'Correcto. El ángulo está bien. Ahora revisa la parte de arriba, el amarre y el apoyo.' },
          { text: 'Regrésala: está muy acostada', correct: false, fb: '4 pies afuera con 16 pies de largo de trabajo es justo el 1:4 que pide la regla.' }],
        explain: 'Distancia de la base = largo de trabajo ÷ 4.', cite: '1926.1053(b)(5)(i)',
        narration: 'Dieciséis pies de largo de trabajo, la base cuatro pies hacia afuera. ¿Qué decides?' },

      { type: 'mcq', id: 'm3-base-20',
        question: 'La escalera de Rosa hacia una abrazadera de viga tiene 20 pies de largo de trabajo. La base está 8 pies hacia afuera. ¿Qué le dices?',
        options: [
          { text: 'La apruebas: más acostada es más estable', correct: false, fb: 'Muy acostada, la base se puede correr hacia afuera. 20 ÷ 4 = 5.' },
          { text: 'Que la vuelva a armar: la base va más o menos a 5 pies', correct: true, fb: 'Correcto. 20 ÷ 4 = 5 pies. Que la mueva antes de subir.' },
          { text: 'La apruebas si alguien le detiene la base', correct: false, fb: 'Detener la base no arregla el ángulo. Que la vuelva a poner a 5 pies.' }],
        explain: 'Distancia de la base = largo de trabajo ÷ 4.', cite: '1926.1053(b)(5)(i)',
        narration: 'Veinte pies de largo de trabajo. La base está ocho pies hacia afuera. ¿Qué le dices?' },

      { type: 'mcq', id: 'm3-ext-length',
        question: 'El entrepiso está a 12 pies. Dee armó una escalera de extensión cuyos largueros terminan justo en el borde del descanso, con el ángulo correcto. ¿La apruebas?',
        options: [
          { text: 'La apruebas: llega al descanso', correct: false, fb: 'Llegar no es suficiente. Bajarse de una escalera que termina en el borde es justo como la gente se cae.' },
          { text: 'La regresas: largueros 3 pies por encima del descanso, o la parte de arriba asegurada a un soporte rígido con una agarradera', correct: true, fb: 'Correcto. Una escalera más larga, o la parte de arriba asegurada y una barra para agarrarse.' },
          { text: 'La apruebas si solo la usa una vez', correct: false, fb: 'Una vez es todo lo que se necesita. La regla no dice "una vez".' }],
        explain: 'Escaleras portátiles para llegar a un nivel de arriba: largueros por lo menos 3 pies por encima del descanso, o la parte de arriba asegurada a un soporte rígido con una agarradera.', cite: '1926.1053(b)(1)',
        narration: 'Los largueros terminan justo en el borde del descanso. ¿La apruebas?' },

      { type: 'process', title: 'Cinco revisiones antes de aprobar',
        steps: [
          { title: '1 · La escalera', body: 'Tipo correcto, bastante alta, clasificación de carga que cubre a quien sube más herramientas y material. Fibra de vidrio si hay algo energizado cerca. Sin defectos a la vista. <cite>1926.1053(b)(3), (b)(12)</cite>' },
          { title: '2 · La base', body: 'Apoyo nivelado y firme, zapatas antiderrapantes o asegurada. Nada apilado debajo. <cite>1926.1053(b)(6)</cite>' },
          { title: '3 · El ángulo', body: 'La base afuera ¼ del largo de trabajo. La prueba del brazo es una costumbre rápida para revisarlo, no la regla. <cite>1926.1053(b)(5)(i)</cite>' },
          { title: '4 · La parte de arriba', body: 'Largueros 3 pies por encima del descanso, o arriba asegurada con una agarradera. Los dos largueros apoyados, seguros trabados, amarrada. <cite>1926.1053(b)(1), (b)(10)</cite>' },
          { title: '5 · El paso de gente', body: 'Puerta, pasillo o paso de vehículos: puerta con llave o bloqueada, área con barricada, o la escalera asegurada. Despejada arriba y abajo. <cite>1926.1053(b)(8)–(9)</cite>' }
        ],
        narration: 'Cinco revisiones antes de aprobar. La escalera: tipo, altura, clasificación de carga, material y estado. La base. El ángulo. La parte de arriba: tres pies por encima, o asegurada con una agarradera. Y el paso de gente alrededor.',
        sb: { visual: 'Proceso de cinco pasos con un ícono pequeño cada uno (escalera, zapatas, ángulo, amarre arriba, barricada).', build: 'Bloque Process de Rise, 5 pasos.' } },

      { type: 'callout', variant: 'tip', title: 'Capataz: lee la etiqueta antes de aprobar',
        body: 'La clasificación de carga cuenta a quien sube más su ropa, EPP, herramientas y material. Un electricista de 220 libras con una bolsa de 35 libras se pasa de una Tipo II (225 libras). En nuestras obras va Tipo I o mejor. <cite>1926.1053(b)(3)</cite>',
        narration: 'Lee la etiqueta antes de aprobar. La clasificación de carga cuenta a quien sube más su ropa, su equipo de protección, herramientas y material. Un electricista de doscientas veinte libras con una bolsa de treinta y cinco libras se pasa de una Tipo dos. En nuestras obras va Tipo uno o mejor.' },

      { type: 'video', media: 'vid_m3', caption: 'Del American Ladder Institute (video en inglés).',
        watchFor: 'Mira el armado como si tú lo fueras a aprobar: el ángulo, cuánto pasan los largueros del descanso y el apoyo.',
        narration: 'Uno corto del American Ladder Institute, en inglés. Míralo como si tú fueras a aprobar el armado. El ángulo, cuánto pasan los largueros del descanso y el apoyo.',
        sb: { visual: 'Video de YouTube incrustado con póster y pie de foto.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed (YouTube). Storyline: Web Object.' } },
      { type: 'continue' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm3-l3', title: 'Aprobar, regresar o parar', minutes: 5, blocks: [
      { type: 'sort', id: 'm3-sort-calls', title: '¿Apruebas, regresas o paras el trabajo?',
        prompt: 'Ocho armados en el nivel 2. Para el trabajo si alguien está expuesto ahorita. Regrésalo si está mal pero todavía nadie está arriba.',
        buckets: [
          { id: 'approve', label: 'Aprobar', hint: 'Cumple la regla, déjala' },
          { id: 'back', label: 'Regresar', hint: 'Mal, todavía sin usar: se corrige antes de que alguien suba' },
          { id: 'stop', label: 'Parar el trabajo', hint: 'Alguien expuesto ahorita' }
        ],
        items: [
          { text: 'Escalera de extensión de fibra de vidrio: a 1:4, largueros 3 pies por encima del entrepiso, amarrada, base despejada', bucket: 'approve', fb: 'Bien hecha. Díselo: las cuadrillas notan cuando también apruebas el buen trabajo.' },
          { text: 'Escalera de tijera de fibra de vidrio de 6 pies, bien abierta y trabada, trabajador dos peldaños abajo del último', bucket: 'approve', fb: 'Usada como fue diseñada, abajo del último peldaño. Se aprueba.' },
          { text: 'Escalera de extensión al entrepiso, los largueros terminan en el borde del descanso. Todavía nadie arriba', bucket: 'back', fb: 'Una escalera más larga, o la parte de arriba asegurada con una agarradera, antes de que alguien suba. 1926.1053(b)(1).' },
          { text: 'Escalera de tijera frente a la puerta del pasillo, sin barricada. El trabajador está por sus herramientas', bucket: 'back', fb: 'Bloquea la puerta, ponle llave o una barricada antes de que suba. 1926.1053(b)(8).' },
          { text: 'Zapatas de la escalera sobre una pila de recortes de tablaroca. Todavía nadie arriba', bucket: 'back', fb: 'Primero un apoyo nivelado y estable. 1926.1053(b)(6).' },
          { text: 'El trabajador de Nate parado en la tapa superior de una escalera de tijera de 6 pies', bucket: 'stop', fb: 'Que se baje ya, y luego una escalera más alta. 1926.1053(b)(13).' },
          { text: 'Instalador de rociadores en una escalera de extensión de aluminio junto a un tablero abierto y energizado', bucket: 'stop', fb: 'Que se baje ya. Largueros no conductores cerca de partes energizadas expuestas. 1926.1053(b)(12).' },
          { text: 'Trabajador subiendo una escalera de tijera con un peldaño quebrado', bucket: 'stop', fb: 'Que se baje ya, ponle la etiqueta "No usar" y retírala. 1926.1053(b)(16).' }
        ],
        narration: 'Ocho armados. Para el trabajo si alguien está expuesto ahorita. Regrésalo si está mal pero todavía nadie está arriba. Aprueba lo que cumple la regla.',
        sb: { visual: 'Ocho tarjetas de texto con íconos de escalera pequeños; tres cubetas (verde aprobar, ámbar regresar, rojo parar).', build: 'Storyline arrastrar y soltar, 8 elementos, 3 zonas, capa de retroalimentación por elemento con cita. Alternativa en Rise: actividad de clasificación.' } },

      { type: 'dialogue', title: 'Ray y la escalera de tijera cerrada',
        lines: [
          { speaker: 'tasha', text: 'Ray, esa escalera de tijera está cerrada y recargada en la pared. No la puedo aprobar.' },
          { speaker: 'ray', text: 'Toda la vida he usado la de tijera cerrada. Es una escalera.' },
          { speaker: 'tasha', text: 'Está hecha para usarse abierta. Cerrada, las zapatas quedan en mal ángulo y los largueros de atrás se resbalan.' },
          { speaker: 'ray', text: '¿Y qué, me vas a mandar hasta el tráiler por la de extensión?' },
          { speaker: 'tasha', text: 'O abre esta y párala debajo del trabajo. Dos minutos de cualquier forma. Tu cuadrilla hace lo que tú haces, Ray.' }
        ],
        narration: 'Ray, esa escalera de tijera está cerrada y recargada en la pared. No la puedo aprobar. Toda la vida he usado la de tijera cerrada. Está hecha para usarse abierta. Cerrada, las zapatas quedan en mal ángulo y los largueros de atrás se resbalan. ¿Y qué, me vas a mandar hasta el tráiler? O abre esta y párala debajo del trabajo. Dos minutos de cualquier forma. Tu cuadrilla hace lo que tú haces, Ray.',
        sb: { visual: 'Diálogo: avatares de Tasha y Ray, globos de conversación; pasillo del nivel 2.', build: 'Diapositiva de diálogo de Storyline, clic para avanzar.' } },

      { type: 'labeled', src: 'assets/art/m3-stepladder.svg',
        alt: 'Escalera de tijera abierta con la tapa superior y el último peldaño marcados, separadores trabados, refuerzos cruzados atrás y zapatas antiderrapantes.',
        markers: [
          { x: 50, y: 10, title: 'Tapa superior', body: 'Aquí no se para nadie. Si alguien está, para el trabajo. <cite>1926.1053(b)(13)</cite>' },
          { x: 50, y: 24, title: 'Último peldaño', body: 'Tampoco es un peldaño. Si el trabajo lo necesita, mándalos por una escalera más alta.' },
          { x: 50, y: 52, title: 'Separadores', body: 'Bien abiertos y trabados antes de que alguien suba. Un separador flojo: etiquétala fuera de servicio. <cite>1926.1053(a)(8)</cite>' },
          { x: 76, y: 50, title: 'Refuerzos cruzados de atrás', body: 'No son para subir, a menos que sea una escalera de doble subida. <cite>1926.1053(b)(14)</cite>' },
          { x: 30, y: 92, title: 'Zapatas', body: 'Las cuatro en una superficie nivelada y estable. Nada de cubetas ni recortes. <cite>1926.1053(b)(6)</cite>' }
        ],
        caption: 'Cinco lugares que miras en cada escalera de tijera que apruebas. Toca cada marcador.',
        narration: 'Cinco lugares que miras en cada escalera de tijera que apruebas. La tapa superior y el último peldaño: nunca son peldaños. Separadores abiertos y trabados. Los refuerzos de atrás no son para subir. Las cuatro zapatas en piso nivelado y estable.',
        sb: { visual: 'assets/art/m3-stepladder.svg con 5 marcadores.', build: 'Gráfico etiquetado de Rise, 5 marcadores.' } },

      { type: 'cards', title: 'Mito o verdad de campo: lo que puedes aprobar', mode: 'myth',
        cards: [
          { front: 'Una escalera de tijera cerrada y recargada en la pared sirve para alcanzar algo rápido.', back: 'Las escaleras se usan solo para lo que fueron diseñadas. Regrésala: que la abran, o que traigan una escalera para recargar.', verdict: 'myth', cite: '1926.1053(b)(4)' },
          { front: 'La tapa superior está bien si alguien detiene la escalera.', back: 'La tapa y el último peldaño nunca son peldaños, con o sin alguien deteniendo. Para el trabajo y consigue una escalera más alta.', verdict: 'myth', cite: '1926.1053(b)(13)' },
          { front: 'Puedes decirle a una cuadrilla que mueva o extienda una escalera solo cuando quien sube ya se bajó.', back: 'Así es. Las escaleras no se mueven, no se recorren ni se extienden con alguien arriba.', verdict: 'truth', cite: '1926.1053(b)(11)' }
        ],
        narration: 'Mito o verdad de campo. Voltea cada tarjeta.',
        sb: { build: 'Cuadrícula de tarjetas de Rise, 3 tarjetas; frente = afirmación, reverso = veredicto, por qué, cita.' } },

      { type: 'scenario', id: 'm3-rosa-panel', title: 'Escenario con reloj: tu decisión en el tablero abierto',
        intro: 'Cuarto eléctrico del nivel 4. Rosa tiene que jalar un alimentador a un tablero que sigue energizado. Tú eres la persona competente en el piso. Cada decisión cuesta tiempo. Fíjate en el reloj.',
        clock: { label: 'Minutos perdidos', unit: 'min', limit: 20, warnAt: 10 },
        start: 'n0',
        narration: 'Cuarto eléctrico del nivel 4. Rosa tiene que jalar un alimentador a un tablero que sigue energizado. Tú eres la persona competente en el piso. Cada decisión cuesta tiempo.',
        sb: { visual: 'Escena de Storyline: cuarto eléctrico, tablero abierto sin tapa, escalera de extensión de aluminio recargada al lado, avatares de Rosa y Dee. Reloj arriba a la derecha.', search: 'electrician panel construction ladder illustration', build: 'Storyline: variable numérica Clock (+tiempo por decisión); ámbar en 10, rojo en 20. Tres capas finales con Repetir.' },
        nodes: {
          n0: { speaker: 'dee',
            text: 'Dee trae la única escalera del piso: una escalera de extensión de aluminio de 20 pies. "Tasha, ¿la pongo aquí junto al tablero?"',
            choices: [
              { text: 'No. El aluminio no se acerca a un tablero abierto y energizado. Trae la escalera de fibra de vidrio.', next: 'n1', tone: 'good', time: 5,
                fb: 'Cinco minutos hasta la caja de herramientas del nivel 3. Barato.', cite: '1926.1053(b)(12)' },
              { text: 'Sí, siempre que Rosa mantenga la escalera a un par de pies de las barras.', next: 'bad', tone: 'bad', time: 0,
                fb: 'Un resbalón del larguero y la escalera se vuelve el camino a tierra. La regla dice largueros no conductores, no una distancia a ojo.' },
              { text: 'Sí, si le ponen cinta a los largueros donde quedan más cerca del tablero.', next: 'bad', tone: 'bad', time: 2,
                fb: 'La cinta no es aislamiento para un larguero. Largueros no conductores, o ninguna escalera cerca de partes energizadas expuestas.' }
            ] },
          n1: { speaker: 'rosa',
            text: 'Rosa regresa con una escalera de tijera de fibra de vidrio. "¿Alcanza? La caja de jalado está como a 9 pies." Es una escalera de tijera de 6 pies.',
            choices: [
              { text: 'La regresas por la de fibra de vidrio de 8 pies. En la de 6 quedaría en la tapa superior.', next: 'n2', tone: 'good', time: 4,
                fb: 'Escalera correcta, altura correcta. La tapa superior y el último peldaño nunca son peldaños.', cite: '1926.1053(b)(13)' },
              { text: 'La apruebas. Puede usar el último peldaño para un solo jalón.', next: 'ok', tone: 'bad', time: 0,
                fb: 'Un solo jalón es como pasa. Acabas de aprobar una subida al último peldaño.' }
            ] },
          n2: { speaker: 'marco',
            text: 'Marco por el radio: "El inspector recorre el nivel 4 a las diez. ¿Puede terminar eso antes?" La puerta del cuarto abre al pasillo por donde pasan los carritos.',
            choices: [
              { text: 'Que Dee deje la puerta bloqueada abierta, con conos y letrero, y le dices a Marco que a las diez y cuarto.', next: 'good', tone: 'good', time: 3,
                fb: 'Puerta controlada, programa avisado. Quince minutos tarde es mejor que una escalera tumbada en un cuarto eléctrico.', cite: '1926.1053(b)(8)' },
              { text: 'Le dices que se apure. Aquí no entra nadie.', next: 'ok', tone: 'ok', time: 0,
                fb: 'Siempre entra alguien. Las puertas se cierran con llave, se bloquean o se les pone barricada.' }
            ] },
          good: { end: true, outcome: 'good', title: 'Aprobado, y aguantó',
            text: 'Escalera de fibra de vidrio, altura correcta, puerta controlada. Rosa hace el jalón y el inspector ve un armado sin nada que reportar. Eso vale tu aprobación.', cite: '1926.1053(b)(8), (b)(12), (b)(13)' },
          ok: { end: true, outcome: 'ok', title: 'Te salvaste',
            text: 'No pasó nada. Pero aprobaste un armado con la puerta abierta a un mal día. La próxima: no conductora, bastante alta, y la puerta controlada antes de que alguien suba.' },
          bad: { end: true, outcome: 'bad', title: 'Alto',
            text: 'Aprobaste una escalera conductora junto a un tablero abierto y energizado. Ese es el armado que acaba con una carrera. Largueros no conductores en cualquier lugar donde la escalera o quien sube pueda tocar partes energizadas expuestas.', cite: '1926.1053(b)(12)' }
        } },

      { type: 'quote', speaker: 'rosa', mood: 'serious',
        text: 'Gracias por no hacerme discutirlo. Si el tablero está sin tapa, el aluminio se queda en el pasillo. Siempre.',
        narration: 'Gracias por no hacerme discutirlo. Si el tablero está sin tapa, el aluminio se queda en el pasillo. Siempre.' },

      { type: 'text', heading: 'Escaleras de gato: revisa la subida antes de aprobarla',
        body: ['Una subida de <b>24 pies o más</b> necesita una de tres: un dispositivo de seguridad para escaleras; SRL con plataformas de descanso a no más de 150 pies; o una jaula o pozo con secciones de no más de 50 pies. <cite>1926.1053(a)(19)</cite>',
               'Subida de menos de 24 pies pero la parte de arriba a más de 24 pies de un nivel más bajo: jaula, pozo, dispositivo de seguridad o SRL. Los largueros pasan 42 pulgadas por encima del descanso. <cite>1926.1053(a)(18), (a)(24)</cite>'],
        narration: 'Escaleras de gato. Una subida de veinticuatro pies o más necesita una de tres cosas: un dispositivo de seguridad para escaleras, líneas de vida autorretráctiles con plataformas de descanso a no más de ciento cincuenta pies, o una jaula o pozo con secciones de no más de cincuenta pies. Si la subida es más corta pero la parte de arriba está a más de veinticuatro pies de un nivel más bajo, igual necesita jaula, pozo, dispositivo de seguridad o línea autorretráctil. Y los largueros pasan cuarenta y dos pulgadas por encima del descanso.',
        sb: { visual: 'Diagrama pequeño en línea: escalera de gato con la marca de altura en 24 pies y las tres opciones como íconos.', build: 'Bloque de texto de Rise con lista de íconos.' } },

      { type: 'mcq', id: 'm3-fixed-30',
        question: 'El subcontratista mecánico instala una escalera de gato por fuera del cuarto de máquinas de la azotea: 30 pies de subida, sin jaula, todavía sin dispositivo. La quieren usar hoy. ¿Qué decides?',
        options: [
          { text: 'La apruebas. Las escaleras de gato no necesitan protección contra caídas.', correct: false, fb: 'Con una subida de 24 pies o más, sí la necesitan.' },
          { text: 'No hasta que tenga un dispositivo de seguridad para escaleras, SRL con plataformas de descanso, o una jaula o pozo con secciones de 50 pies o menos', correct: true, fb: 'Correcto. Una de esas tres, y entonces la apruebas.' },
          { text: 'La apruebas si suben con una eslinga enredada en los largueros', correct: false, fb: 'No es una de las tres opciones, y una eslinga enredada no es un anclaje.' }],
        explain: 'Escaleras fijas con una subida total de 24 pies o más: dispositivo de seguridad para escaleras; o SRL y plataformas de descanso a intervalos de 150 pies o menos; o una jaula o pozo de varias secciones de 50 pies o menos cada una.', cite: '1926.1053(a)(19)',
        narration: 'Una escalera de gato con treinta pies de subida, sin jaula y sin dispositivo. La quieren usar hoy. ¿Qué decides?' },

      { type: 'video', media: 'vid_m3_step', caption: 'Del American Ladder Institute (video en inglés).',
        watchFor: 'Fíjate en los dos lugares de una escalera de tijera que nunca son peldaños. Esos son los que paras en cuanto los ves.',
        narration: 'Escaleras de tijera, en inglés. Fíjate en los dos lugares que nunca son peldaños. Esos son los que paras en cuanto los ves.',
        sb: { visual: 'Video de YouTube incrustado con póster de tarjeta de título de la marca.', search: 'n/a (web video)', build: 'Rise: Multimedia > Embed (YouTube). Storyline: Web Object.' } },
      { type: 'continue' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm3-l4', title: 'Corregir a la cuadrilla, incluida la del subcontratista', minutes: 4, blocks: [
      { type: 'dialogue', title: 'El trabajador de Nate en la tapa superior',
        lines: [
          { speaker: 'tasha', text: 'Oye, espérate. Bájate tantito, despacio.' },
          { speaker: 'nate', text: 'Tasha, es de mi cuadrilla. Ya vamos atrasados en el nivel 2.' },
          { speaker: 'tasha', text: 'Ya sé. Estaba en la tapa superior, Nate. Eso no es un peldaño. Hay una de fibra de vidrio de 8 pies en la caja de herramientas.' },
          { speaker: 'nate', text: 'Está bien. Dos minutos.' },
          { speaker: 'tasha', text: 'Gracias. ¿Se lo decimos a toda la cuadrilla en la comida? Paso después a ver.' }
        ],
        narration: 'Oye, espérate. Bájate tantito, despacio. Tasha, es de mi cuadrilla, ya vamos atrasados en el nivel 2. Ya sé. Estaba en la tapa superior, Nate. Eso no es un peldaño. Hay una de fibra de vidrio de ocho pies en la caja de herramientas. Está bien. Dos minutos. Gracias. ¿Se lo decimos a toda la cuadrilla en la comida? Paso después a ver.',
        sb: { visual: 'Diálogo: avatares de Tasha y Nate; cuadrilla de tablaroca al fondo.', build: 'Diapositiva de diálogo de Storyline, clic para avanzar.' } },

      { type: 'callout', variant: 'receipt', title: 'El respaldo: tu autoridad', cite: '1926.32(f)',
        body: 'Una persona competente identifica los peligros existentes y previsibles y tiene autoridad para tomar medidas correctivas inmediatas. En tu obra, eso incluye a la cuadrilla del subcontratista. Corrígelo ahora y luego arréglalo con su capataz.',
        narration: 'Una persona competente identifica los peligros existentes y previsibles y tiene autoridad para tomar medidas correctivas inmediatas. En tu obra, eso incluye a la cuadrilla del subcontratista. Corrígelo ahora y luego arréglalo con su capataz.' },

      { type: 'sequence', id: 'm3-seq-correct', title: 'Corregir una subida insegura: ponlo en orden',
        prompt: 'Dee va a medio camino de la escalera del entrepiso con una caja de conexiones en una mano. Pon tus pasos en orden.',
        items: [
          'Llamarle la atención con calma y que se baje con cuidado',
          'Decirle lo que viste y por qué, sin culpar: una mano en la caja, una en la escalera',
          'Corregirlo juntas: la caja en una bolsa o en una cuerda de izar, subir de frente a la escalera',
          'Observar la siguiente subida y aprobarla',
          'Avisarle a su capataz y meterlo en la próxima charla con la cuadrilla'
        ],
        fb: 'Primero la seguridad, luego el porqué, luego la corrección, luego ver que funcione, y al final cerrar el ciclo para que toda la cuadrilla lo oiga.',
        narration: 'Dee va a medio camino con una caja de conexiones en una mano. Pon tus pasos en orden.',
        sb: { build: 'Secuencia de arrastrar y soltar de Storyline, 5 elementos; alternativa en Rise: clasificación.' } },

      { type: 'text', heading: 'Lo que corriges cuando observas una subida',
        body: 'Tres cosas que nombra la regla: de frente a la escalera al subir y al bajar, por lo menos una mano en ella al moverse, y no cargar nada que pueda quitarle el equilibrio. "Tres puntos de contacto" es la costumbre que enseñas; las herramientas van en el cinturón o en una cuerda de izar. <cite>1926.1053(b)(20)–(22)</cite>',
        narration: 'Lo que corriges cuando observas una subida. Tres cosas que nombra la regla. De frente a la escalera al subir y al bajar. Por lo menos una mano en ella al moverse. Y no cargar nada que pueda quitarle el equilibrio. Tres puntos de contacto es la costumbre que enseñas. Las herramientas van en el cinturón o suben con una cuerda de izar.' },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo', input: true,
        body: '¿A qué subcontratista de tu obra te costaría más corregir? Escribe la primera frase que le dirías a su capataz.',
        narration: '¿A qué subcontratista de tu obra te costaría más corregir? Escribe la primera frase que le dirías a su capataz.' },

      { type: 'download', title: 'Tarjeta del plan de acceso', file: 'jobaids/access-plan-card.html', pdf: 'jobaids/pdf/access-plan-card.pdf',
        desc: 'Reverso: lo que revisas antes de aprobar una escalera, con aprobar, regresar o parar. Tamaño para el bolsillo del chaleco.',
        sb: { build: 'Archivo adjunto o botón de Rise que enlaza al PDF en el paquete del LMS.' } },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: 'Recorre un piso antes de las 9 a. m. con la tarjeta del plan de acceso. Aprueba, regresa o para cada escalera que veas. Dile a una cuadrilla lo que hizo bien.',
        narration: 'Para el lunes. Recorre un piso antes de las nueve con la tarjeta del plan de acceso. Aprueba, regresa o para cada escalera que veas. Y dile a una cuadrilla lo que hizo bien.' }
    ]}
  ],

  kc: { title: 'Repaso de conocimientos: aprobar armados', questions: [
    { id: 'm3-kc1', question: 'Al pasar, ves una escalera de extensión con 24 pies de largo de trabajo y la base 3 pies hacia afuera. Todavía nadie está arriba. ¿Qué decides?', options: [
      { text: 'La apruebas: más parada es más segura', correct: false, fb: 'Muy parada, se puede ir hacia atrás cuando quien sube se inclina. 24 ÷ 4 = 6.' },
      { text: 'La regresas: que pongan la base a unos 6 pies', correct: true, fb: 'Correcto. Una cuarta parte del largo de trabajo.' },
      { text: 'Paras el trabajo y etiquetas la escalera', correct: false, fb: 'La escalera está bien y nadie está arriba. Hay que corregir el armado.' }],
      explain: 'Escaleras que no se sostienen solas: la distancia horizontal del apoyo de arriba a la base, más o menos una cuarta parte del largo de trabajo.', cite: '1926.1053(b)(5)(i)' },
    { id: 'm3-kc2', question: 'La única escalera que cabe en el entrepiso no alcanza 3 pies por encima del descanso. ¿Qué exiges antes de aprobarla?', options: [
      { text: 'Un segundo trabajador deteniendo la base', correct: false, fb: 'Detener la base ayuda abajo. No da de dónde agarrarse arriba.' },
      { text: 'La parte de arriba asegurada a un soporte rígido, más una agarradera, como una barra para agarrarse', correct: true, fb: 'Correcto. Esa es la alternativa que da la regla.' },
      { text: 'Ponerla un poco más parada', correct: false, fb: 'Más parada no resuelve el bajarse arriba.' }],
      explain: 'Largueros por lo menos 3 pies por encima del descanso, o la parte de arriba asegurada a un soporte rígido que no se flexione, con una agarradera.', cite: '1926.1053(b)(1)' },
    { id: 'm3-kc3', question: '¿Cuáles de estos paras de inmediato, no solo regresas? Selecciona todas las que apliquen.', multi: true, options: [
      { text: 'Un trabajador parado en la tapa superior de una escalera de tijera', correct: true, fb: 'Expuesto ahorita. Que se baje. (b)(13).' },
      { text: 'Un instalador en una escalera de aluminio junto a un tablero abierto y energizado', correct: true, fb: 'Expuesto ahorita. Que se baje, y solo fibra de vidrio. (b)(12).' },
      { text: 'Una escalera de tijera vacía frente a la puerta de un pasillo', correct: false, fb: 'Está mal, pero nadie está arriba. Regrésala: bloquear la puerta o poner barricada. (b)(8).' },
      { text: 'Una escalera de tijera de fibra de vidrio bien abierta y trabada, trabajador abajo del último peldaño', correct: false, fb: 'Esa la apruebas.' }],
      explain: 'Para el trabajo cuando alguien está expuesto ahorita; regresa los armados que están mal pero todavía no se usan.', cite: '1926.1053(b)(8), (b)(12), (b)(13)' },
    { id: 'm3-kc4', question: 'Una escalera de gato tiene 30 pies de subida. ¿Con qué armado la puedes aprobar?', options: [
      { text: 'Un dispositivo de seguridad para escaleras instalado en la escalera', correct: true, fb: 'Correcto. Una de las tres opciones para una subida de 24 pies o más.' },
      { text: 'Plataformas de descanso cada 200 pies con SRL', correct: false, fb: 'Las plataformas de descanso con SRL deben estar a intervalos de 150 pies o menos.' },
      { text: 'Nada extra, siempre que quienes suben estén capacitados', correct: false, fb: 'La capacitación no reemplaza el dispositivo, la SRL o la jaula a partir de 24 pies.' }],
      explain: 'Subida de 24 pies o más: dispositivo de seguridad para escaleras; o SRL con plataformas de descanso a ≤ 150 pies; o una jaula o pozo con secciones de ≤ 50 pies.', cite: '1926.1053(a)(19)' }
  ] }
});
