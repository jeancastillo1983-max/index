/* ==========================================================================
   Module 5 — On the platform: fall protection and capacity (30 min)
   Spanish edition. Voice: Tasha (lead hand, site MEWP supervisor), first person, peer to peer.
   Thread: Ray's beam tie-off (seen in M1, explained here, resolved in M9).
   Capacity machines are this course's fictional examples: always read your own decal.
   ========================================================================== */
COURSE.addModule({
  id: 'm5', num: 5, title: 'En la plataforma: protección contra caídas y capacidad', minutes: 30,
  build: 'Storyline',
  tagline: 'Amárrate a la plataforma, nunca al edificio. La capacidad es personas + herramientas + materiales.',
  hero: 'img_m5_hero',
  objectives: [
    'Usar la protección contra caídas correcta para la máquina: barandales en las plataformas de tijera; arnés de cuerpo completo y cordón corto amarrado al anclaje de la plataforma en los elevadores de pluma.',
    'Explicar por qué está prohibido amarrarse a una estructura de al lado, y cómo el efecto catapulta avienta a un trabajador que no está amarrado.',
    'Pararse en el piso de la plataforma: nada de subirse a los barandales, tablones o escaleras.',
    'Comparar una carga planeada (personas, herramientas y materiales) con la capacidad nominal, el límite de ocupantes, el límite de la extensión y el viento permitido antes de cargar.'
  ],
  citations: ['1926.453(b)(2)(iii)', '1926.453(b)(2)(iv)', '1926.453(b)(2)(v)', '1926.453(b)(2)(vi)', '1926.502(d)', '1926.502(d)(16)(iii)',
              '1926.451(g)(1)', '1926.451(g)(4)', 'OSHA Hazard Alert 3842 (scissor lifts)', 'OSHA memo, Aug 22 2011 (aerial lift tie-off)', 'ANSI/SAIA A92.20', 'ANSI/SAIA A92.22'],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm5-l1', title: 'Decide primero: Ray se amarra a la viga', minutes: 7, blocks: [
      { type: 'hero', kicker: 'Módulo 5 · En la plataforma', title: 'Protección contra caídas y capacidad',
        text: 'La canasta trae barandal y un punto de amarre por una razón. Hablemos de usar el correcto.',
        media: 'img_m5_hero',
        narration: 'Módulo cinco. Allá arriba en la plataforma, dos cosas te mantienen ahí: a qué estás amarrado y cuánto cargaste. Empecemos con Ray.',
        sb: { visual: 'Foto de banner: trabajador en la canasta de un elevador de pluma, con arnés y cordón a la plataforma.', search: 'boom lift worker harness basket', build: 'Bloque banner de Rise.' } },

      { type: 'quote', speaker: 'ray', mood: 'proud',
        text: 'Yo me engancho al acero porque es más fuerte que ese anillito. Esa viga aguanta un camión.',
        narration: 'Yo me engancho al acero porque es más fuerte que ese anillito. Esa viga aguanta un camión.' },

      { type: 'mcq', id: 'm5-decide-beam',
        question: 'Ray está poniendo clips del muro cortina desde la pluma de 60 pies. Trae arnés, pero el cordón está enganchado a la viga de fachada del edificio, no al anclaje de la plataforma. ¿Qué decides?',
        options: [
          { text: 'Está bien. La viga es más fuerte que cualquier anclaje de la canasta.', correct: false,
            fb: 'La fuerza no es la pregunta. La viga no se mueve; la canasta sí. Si la pluma se desliza, baja o avanza, a Ray lo jala fuera de la canasta o lo deja colgado del edificio.' },
          { text: 'Está bien para algo rápido, mientras la pluma no se mueva.', correct: false,
            fb: 'La va a mover. Para eso es una pluma. Y la regla no tiene límite de tiempo.' },
          { text: 'Que se desenganche de la viga y se enganche al anclaje de la plataforma antes de que algo se mueva.', correct: true,
            fb: 'Correcto. En un elevador de pluma te amarras al anclaje que el fabricante puso en la plataforma. Está prohibido amarrarse a una estructura de al lado. <cite>1926.453(b)(2)(iii)</cite>' }
        ],
        explain: 'Amárrate a la pluma o a la canasta, en el anclaje del fabricante. Nunca a un poste, estructura o equipo de al lado.',
        cite: '1926.453(b)(2)(iii)',
        narration: 'Ray trae arnés, pero su cordón está enganchado a la viga de fachada en vez del anclaje de la plataforma. ¿Qué haces?',
        sb: { visual: 'Ilustración assets/art/m5-anchor-beam.svg detrás de la pregunta.', search: 'boom lift basket worker lanyard beam', build: 'Storyline: una opción, capa de retroalimentación por opción. La variable m5_decide guarda la opción para el repaso del M9.' } },

      { type: 'art', src: 'assets/art/m5-anchor-beam.svg', alt: 'Trabajador en la canasta de un elevador de pluma con el cordón enganchado a una viga de acero del edificio en vez del anclaje de la plataforma.',
        caption: 'Anclaje fuerte, lugar equivocado. La canasta se mueve; la viga no.' },

      { type: 'dialogue', title: 'Plática de cuadrilla: "más fuerte que ese anillito"',
        lines: [
          { speaker: 'tasha', text: 'Ray, ¿qué te pasa si la pluma baja seis pulgadas sola?' },
          { speaker: 'ray', text: 'Nada. Estoy enganchado a la viga.' },
          { speaker: 'tasha', text: 'Exacto. La canasta baja y tú no. Ahora el cordón te está jalando para arriba y por encima del barandal.' },
          { speaker: 'ray', text: 'La pluma no baja sola.' },
          { speaker: 'tasha', text: '¿Y si la cuadrilla de Nina le pega al chasis con el manipulador telescópico? Engánchate al anillo. Está clasificado para ti, y va a donde tú vas.' }
        ],
        narration: 'Ray, ¿qué te pasa si la pluma baja seis pulgadas sola? Nada, estoy enganchado a la viga. Exacto. La canasta baja y tú no. Ahora el cordón te está jalando para arriba y por encima del barandal. La pluma no baja sola. ¿Y si la cuadrilla de Nina le pega al chasis con el manipulador telescópico? Engánchate al anillo. Está clasificado para ti, y va a donde tú vas.',
        sb: { visual: 'Avatares de Tasha y Ray en la base del elevador de pluma.', search: 'construction workers talking boom lift', build: 'Diapositiva de diálogo en Storyline, clic para avanzar.' } },

      { type: 'callout', variant: 'receipt', title: 'El respaldo', cite: '1926.453(b)(2)(iii)',
        body: 'No se permite amarrarse a un poste, estructura o equipo de al lado mientras trabajas desde una plataforma elevadora. Tu cordón va a la pluma o a la canasta, en el anclaje que pone el fabricante.',
        narration: 'No se permite amarrarse a un poste, estructura o equipo de al lado mientras trabajas desde una plataforma elevadora. Tu cordón va a la pluma o a la canasta, en el anclaje que pone el fabricante.' },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo', input: true,
        body: '¿Dónde está el anclaje en el elevador de pluma que más usas? ¿Placa en el piso, soporte en el barandal, anillo con etiqueta? Si lo tuviste que pensar, anota dónde vas a buscar mañana.',
        narration: '¿Dónde está el anclaje en el elevador de pluma que más usas? Si lo tuviste que pensar, anota dónde vas a buscar mañana.' },

      { type: 'testout', id: 'm5-testout-fp', title: 'Probablemente ya sabes esto',
        text: 'Esta lección cubre la protección contra caídas en tijeras y plumas. Contesta bien las tres y te puedes pasar a la revisión de capacidad.',
        skips: ['m5-l2'],
        questions: [
          { question: 'En una plataforma de tijera con barandales completos y la puerta cerrada, OSHA federal exige…', options: [
            { text: 'Barandales. El arnés solo hace falta si el fabricante o tu empleador lo exige.', correct: true, fb: 'Correcto. Las tijeras se tratan como andamios móviles; el barandal es el sistema.' },
            { text: 'Arnés y cordón amarrados al riel superior', correct: false, fb: 'No. Y nunca te amarres a un barandal a menos que sea el anclaje con etiqueta del fabricante.' },
            { text: 'Nada abajo de 20 pies', correct: false, fb: 'La protección contra caídas en andamios aplica arriba de 10 pies, y las tijeras traen barandales de todos modos.' }] },
          { question: 'En un elevador de pluma, ¿a dónde va tu cordón?', options: [
            { text: 'Al acero del edificio, si lo alcanzas', correct: false, fb: 'Nunca. Nada de amarrarse a estructuras de al lado.' },
            { text: 'Al anclaje del fabricante en la plataforma', correct: true, fb: 'Correcto. Se mueve contigo.' },
            { text: 'Al riel superior de la canasta', correct: false, fb: 'El barandal no es anclaje a menos que el fabricante lo marque como uno.' }] },
          { question: 'A tu canasta le falta un pie para llegar al trabajo. ¿Qué haces?', options: [
            { text: 'Pararte en el riel intermedio para ese último pie', correct: false, fb: 'Subirte a los barandales pone tu centro de gravedad afuera de la orilla. Párate en el piso.' },
            { text: 'Poner una cubeta en el piso y pararte encima', correct: false, fb: 'Nada de tablones, escaleras ni otros objetos para trabajar más alto.' },
            { text: 'Reposicionar la plataforma', correct: true, fb: 'Correcto. Mueve la máquina, no los pies.' }] }
        ],
        narration: 'Esta lección cubre la protección contra caídas en tijeras y plumas. Contesta bien las tres y te puedes pasar a la revisión de capacidad.',
        sb: { visual: 'Tres preguntas rápidas en un gráfico de tabla con clip.', search: 'n/a', build: 'Cuestionario en Storyline (3 de opción múltiple). Todo correcto → saltar a m5-l3 y marcar m5-l2 completa.' } }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm5-l2', title: 'Barandales, arnés, cordón, anclaje', minutes: 10, blocks: [
      { type: 'tabs', items: [
        { title: 'Plataforma de tijera', media: 'img_scissor_lift',
          body: 'OSHA trata la tijera como un andamio móvil. El barandal es tu protección contra caídas: riel superior, riel intermedio, puerta cerrada. Si el fabricante pone anclajes y tu empleador exige arnés, engánchate solo a esos. <cite>1926.451(g)(1)</cite>' },
        { title: 'Elevador de pluma', media: 'img_boom_lift',
          body: 'Arnés de cuerpo completo, cordón corto, enganchado al anclaje de la plataforma, cada vez que estés arriba. La regla dice "pluma o canasta"; el anclaje del fabricante es el lugar. <cite>1926.453(b)(2)(v)</cite>' },
        { title: '¿Cinturón?',
          body: 'Un cinturón solo se puede usar en restricción, donde la cuerda es tan corta que no puedes llegar a caerte. Nunca se permite para detener una caída. En nuestras obras: arnés, siempre. <cite>1926.502(d)</cite>' }
      ],
        narration: 'Tijera o pluma, la respuesta cambia. En una tijera, el barandal es el sistema. En una pluma, es un arnés de cuerpo completo y un cordón corto al anclaje de la plataforma. Un cinturón solo te puede restringir; nunca puede ser lo que detenga una caída. En nuestras obras, es arnés, siempre.',
        sb: { visual: 'Tres pestañas con fotos de una plataforma de tijera y un elevador de pluma; la tercera con el icono de un cinturón tachado.', search: 'scissor lift guardrails; boom lift harness', build: 'Bloque de Pestañas de Rise.' } },

      { type: 'anchorjudge', id: 'm5-tieoff-sort', title: '¿Listo para trabajar, o desengancha y corrige?',
        prompt: 'Siete instalaciones de todo Riverside. Clasifica cada una.',
        buckets: [
          { id: 'ok', label: 'Listo para trabajar', hint: 'Sistema correcto, punto de amarre correcto' },
          { id: 'fix', label: 'Desengancha y corrige', hint: 'Punto de amarre equivocado' }
        ],
        items: [
          { text: 'Canasta de pluma: cordón en el anclaje con etiqueta de la plataforma', art: 'assets/art/m5-anchor-platform.svg', bucket: 'ok',
            fb: 'Listo. El anclaje del fabricante se mueve con la canasta y está clasificado para el trabajo. <cite>1926.453(b)(2)(v)</cite>' },
          { text: 'Canasta de pluma: cordón en la viga del edificio', art: 'assets/art/m5-anchor-beam.svg', bucket: 'fix',
            fb: 'Corrígelo. Si la pluma se mueve, lo jala fuera de la canasta. Nada de amarrarse a estructuras de al lado. <cite>1926.453(b)(2)(iii)</cite>' },
          { text: 'Canasta de pluma: cordón colgado del riel superior', art: 'assets/art/m5-anchor-toprail.svg', bucket: 'fix',
            fb: 'Corrígelo. El barandal está hecho para mantenerte adentro, no para detener una caída. Engánchate al anclaje, a menos que el fabricante marque el barandal como uno.' },
          { text: 'Canasta de pluma: cordón al poste de luz junto al equipo', art: 'assets/art/m5-anchor-pole.svg', bucket: 'fix',
            fb: 'Corrígelo. Un poste es una estructura de al lado. Mismo problema que la viga. <cite>1926.453(b)(2)(iii)</cite>' },
          { text: 'Canasta de pluma: un trabajador enganchado al anillo D de la espalda del otro', art: 'assets/art/m5-anchor-coworker.svg', bucket: 'fix',
            fb: 'Corrígelo. Una persona no es un anclaje. Si uno se va, se van los dos. Cada quien tiene su propio punto de anclaje.' },
          { text: 'Canasta de pluma: cordón ahorcado alrededor del tubo de la pluma, abajo de la plataforma', art: 'assets/art/m5-anchor-boom.svg', bucket: 'fix',
            fb: 'Corrígelo. No es un anclaje designado, y te deja caer más abajo del piso. Usa el anclaje que marcó el fabricante.' },
          { text: 'Plataforma de tijera: barandales completos, puerta cerrada, los dos trabajadores adentro', art: 'assets/art/m5-anchor-scissor.svg', bucket: 'ok',
            fb: 'Listo. En una tijera, el barandal es la protección contra caídas. Mantén la puerta cerrada y los dos pies en el piso. <cite>1926.451(g)(1)</cite>' }
        ],
        narration: 'Siete instalaciones de todo Riverside. Para cada una: ¿está lista para trabajar, o desenganchas y corriges?',
        sb: { visual: 'Una tarjeta por instalación con la ilustración m5-anchor-*.svg; dos zonas para soltar.', search: 'boom lift harness lanyard anchor',
              build: 'Arrastrar y soltar en Storyline: destinos Listo para trabajar / Desengancha y corrige; capa de retroalimentación por elemento. La variable m5_tieoffScore cuenta los correctos. En celular: toca el elemento y luego el destino.' } },

      { type: 'text', heading: 'El efecto catapulta',
        body: 'Una pluma es una palanca larga. Cuando una llanta cae en un bache o la pluma frena en seco, la canasta da un latigazo, mucho más de lo que se movió el chasis. Al trabajador que no está enganchado lo avienta. Un cordón corto al anclaje de la plataforma te mantiene en la canasta.',
        narration: 'Una pluma es una palanca larga. Cuando una llanta cae en un bache, o la pluma frena en seco, la canasta da un latigazo. Se mueve mucho más de lo que se movió el chasis. Al trabajador que no está enganchado lo avienta. Un cordón corto al anclaje de la plataforma te mantiene en la canasta.' },

      { type: 'art', src: 'assets/art/m5-catapult.svg', alt: 'Tres cuadros: un elevador de pluma avanza hacia un bache; la llanta cae y la canasta da un latigazo hacia arriba; el trabajador se queda en la canasta con un cordón corto al anclaje de la plataforma.',
        caption: 'La llanta baja unas pulgadas, la canasta se mueve varios pies. Enganchado corto a la plataforma, te quedas adentro.',
        sb: { visual: 'Ilustración de tres cuadros assets/art/m5-catapult.svg.', search: 'n/a (custom illustration)', build: 'Storyline: tres estados en una imagen, el botón Siguiente anima los cuadros 1→3 (o trayectoria de movimiento en la canasta).' } },

      { type: 'callout', variant: 'tip', title: 'Corto y ajustable',
        body: 'Ajusta el cordón para que alcances tu trabajo pero no puedas pasar por encima del barandal. Más corto es mejor: en restricción nunca llegas a caer. Si usas una línea de vida autorretráctil (SRL) en la canasta, tiene que ser una que el fabricante permita.',
        narration: 'Ajusta el cordón para que alcances tu trabajo pero no puedas pasar por encima del barandal. Más corto es mejor. En restricción, nunca llegas a caer. Si usas una línea de vida autorretráctil en la canasta, tiene que ser una que el fabricante permita.' },

      { type: 'cards', title: 'Mito o verdad de campo: arriba en la plataforma', mode: 'myth', cards: [
        { front: '"En un elevador de pluma, con el barandal basta."', back: 'Mito. En una pluma estás amarrado al anclaje de la plataforma todo el tiempo, porque la canasta puede dar un latigazo.', verdict: 'myth', cite: '1926.453(b)(2)(v)' },
        { front: '"Párate en el riel intermedio para ese último pie."', back: 'Mito. Párate bien en el piso. Nada de sentarte o subirte a los barandales, ni tablones ni escaleras. Reposiciona la plataforma.', verdict: 'myth', cite: '1926.453(b)(2)(iv)' },
        { front: '"Un cinturón está bien en una plataforma elevadora."', back: 'Solo como restricción, donde no puedes llegar a caerte. Nunca para detener caídas desde 1998. Nuestra regla: arnés.', verdict: 'myth', cite: '1926.502(d)' },
        { front: '"En una tijera con buenos barandales, no tienes que amarrarte."', back: 'Verdad de campo bajo OSHA federal, a menos que el fabricante o tu empleador lo exijan. Y entonces solo a sus anclajes.', verdict: 'truth', cite: 'OSHA Hazard Alert 3842' },
        { front: '"Engánchate a tu compañero si solo hay un anclaje."', back: 'Mito. Una persona por punto de anclaje, a menos que el fabricante lo clasifique para dos. Una persona nunca es un anclaje.', verdict: 'myth' }
      ],
        narration: 'Mito o verdad de campo. Voltea cada tarjeta y decide antes de leer el reverso.',
        sb: { visual: 'Tarjetas con sello MITO / VERDAD DE CAMPO en el reverso.', build: 'Bloque Flashcard Grid de Rise.' } },

      { type: 'video', media: 'vid_m5', caption: 'Protección contra caídas en un elevador de pluma. (video en inglés)',
        watchFor: 'Fíjate dónde está enganchado el cordón y qué tan corto está.',
        narration: 'Uno corto. Fíjate a dónde va el cordón y qué tan corto está ajustado.' },

      { type: 'continue' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm5-l3', title: 'La revisión de capacidad: personas + herramientas + materiales', minutes: 13, blocks: [
      { type: 'quote', speaker: 'nina', mood: 'proud',
        text: 'Esa pieza pesa 280 libras. Yo, Andre, las ventosas y nuestras bolsas. Hemos subido más pesado.',
        narration: 'Esa pieza pesa doscientas ochenta libras. Yo, Andre, las ventosas y nuestras bolsas. Hemos subido más pesado.' },

      { type: 'text', heading: 'Lee la calcomanía y luego haz la cuenta',
        body: ['La capacidad nominal cubre <b>todo</b> lo que va en la plataforma: personas, herramientas, materiales. Viene con un límite de ocupantes, y a veces un límite distinto en exteriores o en la extensión.',
               'No adivines los pesos. Pregunta. El empaque y las notas de entrega los traen.'],
        narration: 'La capacidad nominal cubre todo lo que va en la plataforma: personas, herramientas, materiales. Viene con un límite de ocupantes, y a veces un límite distinto en exteriores o en la extensión. No adivines los pesos. Pregunta. El empaque y las notas de entrega los traen.' },

      { type: 'table', title: 'Las máquinas de ejemplo de este curso (lee la calcomanía de la tuya)',
        headers: ['Máquina', 'Carga nominal', 'Ocupantes', 'Notas'],
        rows: [
          ['Pluma telescópica de 60 pies', '500 libras sin restricción · 1,000 libras con restricción', '2 · 3', 'La capacidad con restricción vale solo dentro de la zona de alcance restringida más chica que marca la calcomanía'],
          ['Tijera eléctrica de 32 pies', '700 libras', '2 en interiores · 1 en exteriores', 'Extensión: 250 libras; en exteriores solo dentro de su velocidad de viento nominal']
        ],
        note: 'Máquinas ficticias para practicar. Los números de tu máquina están en su calcomanía de capacidad y en su manual.',
        narration: 'Estas son las dos máquinas con las que vamos a trabajar. Son ejemplos inventados. Tus números reales están en la calcomanía de tu máquina.',
        sb: { visual: 'Dos calcomanías de capacidad dibujadas como letreros de obra.', search: 'aerial work platform capacity decal', build: 'Bloque de tabla de Rise.' } },

      { type: 'scenario', id: 'm5-cap-boom', title: 'Revisión de capacidad: la pieza de vidrio de Nina',
        intro: 'Fachada norte, nivel 3. El punto de colocación está 20 pies afuera, pasando la jardinera, fuera de la zona restringida. Pesos: Nina 165 libras, Andre 190 libras, pieza de vidrio 280 libras, ventosa de vacío 35 libras, bolsas de herramienta 20 libras.',
        start: 'b1',
        narration: 'Fachada norte, nivel tres. El punto de colocación está veinte pies afuera, pasando la jardinera, fuera de la zona restringida. Nina pesa ciento sesenta y cinco, Andre ciento noventa. La pieza de vidrio pesa doscientas ochenta, la ventosa de vacío treinta y cinco, las bolsas de herramienta veinte.',
        sb: { visual: 'Elevador de pluma en la fachada norte; calcomanía "500 LB UNRESTRICTED · 1000 LB RESTRICTED"; gráfico de báscula que se llena al agregar cosas.', search: 'boom lift glazing curtain wall',
              build: 'Storyline: variables numéricas RatedLoad (500 o 1000 según el modo), PlatformLoad = suma de lo seleccionado; verdadero/falso Over = PlatformLoad > RatedLoad; Persons ≤ MaxPersons. Barra de carga ligada a PlatformLoad. Cada opción fija PlatformLoad y ramifica.' },
        nodes: {
          b1: { speaker: 'nina',
            text: 'Nina: "Carguemos todo y vámonos. Un solo viaje." ¿Cuál es tu plan?',
            choices: [
              { text: 'Cargar todo: Nina, Andre, vidrio, ventosa, bolsas.', next: 'over690', tone: 'bad',
                fb: '165 + 190 + 280 + 35 + 20 = <b>690 libras</b>. La capacidad sin restricción es 500. Son 190 libras de más con el alcance completo. <cite>1926.453(b)(2)(vi)</cite>' },
              { text: 'Dejar a Nina en el suelo: Andre, vidrio, ventosa, bolsas.', next: 'over525', tone: 'ok',
                fb: '190 + 280 + 35 + 20 = <b>525 libras</b>. Todavía 25 libras de más. Cerca no es debajo.' },
              { text: 'Mover el chasis para que el punto de colocación quede dentro de la zona restringida, poner el modo restringido según el manual, y luego cargar a los dos vidrieros y la pieza.', next: 'restricted', tone: 'good',
                fb: '690 libras contra una capacidad restringida de 1,000 libras, 2 personas de 3 permitidas. Es legal, si el punto de colocación de verdad está dentro de la zona restringida.' }
            ] },
          over690: { speaker: 'tasha',
            text: 'El sensor de carga del equipo suena en el suelo y no deja subir. Andre dice que sabe cómo "engañarlo" cargando después de que suba. ¿Y ahora?',
            choices: [
              { text: 'No. Nadie anula el sensor de carga. Rehagan el plan.', next: 'b1retry', tone: 'good',
                fb: 'Correcto. El sensor de carga se exige en la mayoría de las MEWP nuevas por una razón. Un sensor que le das la vuelta no protege a nadie.' },
              { text: 'Déjalo. Solo son unas cuantas subidas.', next: 'endbad', tone: 'bad',
                fb: 'La sobrecarga con el alcance completo es como se voltean las plumas y se agrietan las estructuras. Y en las máquinas viejas sin sensor, nada te avisa.' }
            ] },
          over525: { speaker: 'nina',
            text: 'Nina: "¿Veinticinco libras? Pues bajamos una bolsa de herramienta." ¿Qué le dices?',
            choices: [
              { text: 'Nada de recortar al límite exacto. Reposiciona dentro de la zona restringida y carga como debe ser.', next: 'restricted', tone: 'good',
                fb: 'Bien. Recortar justo a la capacidad, sin margen, con el alcance completo y una vela de 280 libras en el viento, es mala apuesta. Cambia la instalación, no los papeles.' },
              { text: 'Va: bajar una bolsa, 505 libras. Ya casi.', next: 'endbad', tone: 'bad',
                fb: '505 sigue siendo más de 500. "No se deben exceder los límites de carga especificados por el fabricante." No dice "más o menos". <cite>1926.453(b)(2)(vi)</cite>' }
            ] },
          b1retry: { speaker: 'nina',
            text: 'Nina, un poco más fría: "Bueno, supervisor. ¿Cuál es tu plan?"',
            choices: [
              { text: 'Reposicionar dentro de la zona restringida, modo restringido, los dos vidrieros y la pieza.', next: 'restricted', tone: 'good',
                fb: '690 libras de 1,000 libras, 2 personas de 3. Y el punto de colocación dentro de la zona que muestra la calcomanía.' }
            ] },
          restricted: { speaker: 'tasha',
            text: 'Chasis movido, tapetes puestos, modo restringido activado. Una cosa más antes de subir: la pieza de vidrio es un panel grande y plano. El viento marca 18 mph, con ráfagas de 25. La máquina está clasificada hasta 28 mph.',
            choices: [
              { text: 'Las ráfagas están dentro del límite, pero un panel de 280 libras funciona como vela. Revisa el manual por los límites para cargar láminas, y paren si suben las ráfagas.', next: 'endgood', tone: 'good',
                fb: 'Correcto. El viento nominal es para la máquina tal como viene. Un panel grande agarra mucho más viento que dos personas. Sigue los límites del fabricante para cargar paneles.' },
              { text: 'Abajo de 28, estamos bien. Adelante.', next: 'endok', tone: 'ok',
                fb: 'Técnicamente abajo. Pero no pensaste en el panel. Las cargas grandes y planas cambian lo que el viento le hace a la plataforma.' }
            ] },
          endgood: { end: true, outcome: 'good', title: 'Instalado, cargado, legal',
            text: 'Personas, herramientas y vidrio sumados, comparados con la capacidad correcta para donde está la plataforma, y el viento bien pensado. Eso es una revisión de capacidad.', cite: '1926.453(b)(2)(vi)' },
          endok: { end: true, outcome: 'ok', title: 'Legal, pero tuviste suerte',
            text: 'El peso estaba bien. La decisión del viento quedó corta. La próxima vez, pregunta qué le hace un panel grande a la plataforma antes de subirlo.', cite: 'ANSI/SAIA A92.22' },
          endbad: { end: true, outcome: 'bad', title: 'Sobrecarga con el alcance completo',
            text: 'Sobrecargar una pluma con el alcance completo es una volcadura esperando una ráfaga o un golpe. Rehaz el plan: zona restringida, menos carga u otra máquina.', cite: '1926.453(b)(2)(vi)' }
        } },

      { type: 'scenario', id: 'm5-cap-scissor', title: 'Revisión de capacidad: la tijera de Vic',
        intro: 'Tijera de 32 pies en el atrio: capacidad de 700 libras, 2 ocupantes en interiores, extensión de 250 libras. Vic 230 libras, Dee 160 libras, paquete de tubo conduit 120 libras, carrete de cable 90 libras, bolsa de herramienta y dobladora 45 libras.',
        start: 's1',
        narration: 'Tijera de treinta y dos pies en el atrio. Capacidad de setecientas libras, dos ocupantes en interiores, extensión de doscientas cincuenta. Vic pesa doscientas treinta, Dee ciento sesenta. Paquete de tubo conduit ciento veinte, carrete de cable noventa, bolsa de herramienta y dobladora cuarenta y cinco.',
        sb: { visual: 'Vista desde arriba del piso de la tijera con la extensión sombreada; lo que en la versión HTML se arrastra al piso aquí se muestra como opciones.', search: 'scissor lift extension deck electrician conduit',
              build: 'Storyline: PlatformLoad = 230+160+120+90+45 = 645; ExtDeckLoad según la opción; Over = PlatformLoad > 700 OR ExtDeckLoad > 250 OR (Outdoor AND Persons > 1).' },
        nodes: {
          s1: { speaker: 'vic',
            text: 'Vic: "El total da 645. Estamos abajo de 700. Dee, llévate el conduit y el carrete a la extensión para que yo trabaje en el piso principal." ¿Está bien?',
            choices: [
              { text: 'Sí. El total está abajo de 700.', next: 'ext', tone: 'bad',
                fb: 'El total está bien. La extensión no: Dee 160 + conduit 120 + carrete 90 = <b>370 libras</b> en una extensión de 250.' },
              { text: 'El total está bien, pero la extensión tiene que quedar abajo de 250: Dee allá solo con la bolsa de herramienta (205 libras), el material en el piso principal.', next: 'out', tone: 'good',
                fb: '160 + 45 = 205 libras en la extensión, 645 libras en total. Se cumplen los dos límites.' }
            ] },
          ext: { speaker: 'tasha',
            text: 'Lo agarras mientras están cargando. ¿Cómo lo corriges?',
            choices: [
              { text: 'El material en el piso principal, Dee con la bolsa de herramienta en la extensión: 205 libras.', next: 'out', tone: 'good',
                fb: 'Buena atrapada. Dos límites en una máquina: el total y la extensión.' }
            ] },
          out: { speaker: 'marco',
            text: 'Marco por radio: "Vic, cuando terminen, saquen esa tijera a la marquesina norte y cuelguen los dos los soportes de las lámparas." La calcomanía dice 1 ocupante en exteriores.',
            choices: [
              { text: 'En esta máquina, afuera sube solo una persona, y solo dentro de su viento nominal. La segunda persona se queda en el suelo.', next: 'sgood', tone: 'good',
                fb: 'Correcto. Algunas tijeras llevan menos gente afuera porque el viento agrega carga. El número de exteriores de la calcomanía es el que vale.' },
              { text: 'Misma máquina, mismas 700 libras. Suben los dos.', next: 'sbad', tone: 'bad',
                fb: 'La capacidad en exteriores es menor por una razón: el viento empuja a las personas y al material. Los números de interiores no valen afuera.' }
            ] },
          sgood: { end: true, outcome: 'good', title: 'Cada límite revisado',
            text: 'Carga total, extensión, número de ocupantes adentro y afuera. Cuatro números, una calcomanía. Esa es toda la revisión.', cite: '1926.454(a)(4); ANSI/SAIA A92.20' },
          sbad: { end: true, outcome: 'bad', title: 'Números de interiores afuera',
            text: 'El límite de ocupantes en exteriores no es una sugerencia. Lee la calcomanía para donde estás, no para donde estabas.', cite: 'ANSI/SAIA A92.20' }
        } },

      { type: 'checklist', id: 'm5-cap-checklist', title: 'Revisión de capacidad: antes de cargar',
        items: [
          'Lee la calcomanía de capacidad en voz alta: carga nominal y límite de ocupantes',
          '¿Con restricción o sin restricción? ¿El punto de trabajo está dentro de esa zona?',
          'Suma: personas + herramientas + materiales (pesos reales)',
          'La extensión tiene su propio límite',
          'En exteriores: límite de ocupantes y velocidad de viento nominal',
          'Los paneles grandes y planos agarran viento: revisa el manual',
          '¿Suena el sensor de carga? Descarga. Nunca lo anules'
        ],
        narration: 'Aquí está la revisión, de principio a fin. Siete líneas. Toma un minuto.' },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: 'Antes de que algo suba a la plataforma, lee en voz alta la calcomanía de capacidad a tu cuadrilla: carga nominal, ocupantes, interiores o exteriores. Luego suma lo que va a subir.',
        narration: 'Para el lunes. Antes de que algo suba a la plataforma, lee en voz alta la calcomanía de capacidad a tu cuadrilla. Carga nominal, ocupantes, interiores o exteriores. Luego suma lo que va a subir.' },

      { type: 'reflect', id: 'm5-reflect', prompt: '¿Cuándo fue la última vez que de verdad sumaste lo que había en una plataforma? ¿Qué haría que se volviera costumbre en tu cuadrilla?',
        placeholder: 'Privado. Solo tú lo ves.' }
    ] }
  ],

  kc: {
    title: 'Repaso de conocimientos del módulo 5',
    questions: [
      { id: 'm5-kc1', question: 'Trabajando desde un elevador de pluma, ¿a dónde se engancha tu cordón?',
        options: [
          { text: 'Al anclaje del fabricante en la plataforma', correct: true, fb: 'Correcto. Se mueve con la canasta.' },
          { text: 'Al acero estructural más cercano', correct: false, fb: 'Nada de amarrarse a estructuras de al lado.' },
          { text: 'Al riel superior', correct: false, fb: 'No, a menos que el fabricante lo marque como anclaje.' }
        ],
        explain: 'Amárrate a la pluma o a la canasta en el anclaje del fabricante; está prohibido amarrarse a un poste, estructura o equipo de al lado.',
        cite: '1926.453(b)(2)(iii), (v)' },
      { id: 'm5-kc2', question: 'Una pluma con capacidad de 500 libras sin restricción. Dos trabajadores (180 y 210 libras), herramientas 25 libras, materiales 110 libras. ¿Sin restricción?',
        options: [
          { text: 'Sí: 390 libras de personas es menos de 500', correct: false, fb: 'La capacidad también cubre herramientas y materiales.' },
          { text: 'No: 525 libras es más de 500', correct: true, fb: '180 + 210 + 25 + 110 = 525 libras. Aligera la carga o usa la capacidad restringida dentro de su zona.' },
          { text: 'Sí, si el sensor de carga no suena', correct: false, fb: 'Lo decide la calcomanía, no si el sensor se dispara.' }
        ],
        explain: 'La capacidad nominal incluye personas, herramientas y materiales. No se deben exceder los límites de carga del fabricante.',
        cite: '1926.453(b)(2)(vi)' },
      { id: 'm5-kc3', question: 'Desde la tijera, Dee no alcanza bien el colgador del rociador. ¿Qué es lo mejor?',
        options: [
          { text: 'Bajar, reposicionar el equipo y volver a subir', correct: true, fb: 'Correcto. Mueve la máquina, mantén los pies en el piso.' },
          { text: 'Subirse al riel intermedio', correct: false, fb: 'Nunca te pares en los barandales.' },
          { text: 'Poner una escalera de tijera en el piso de la plataforma', correct: false, fb: 'Nada de escaleras ni tablones en la plataforma.' }
        ],
        explain: 'Párate bien en el piso de la plataforma. No te sientes ni te subas a los barandales, ni uses tablones, escaleras u otros objetos para ganar altura.',
        cite: '1926.453(b)(2)(iv); OSHA Hazard Alert 3842' },
      { id: 'm5-kc4', question: '¿Por qué importa un cordón corto al anclaje de la plataforma en un elevador de pluma?',
        options: [
          { text: 'La canasta puede dar un latigazo y aventarte (efecto catapulta)', correct: true, fb: 'Correcto. Un golpe en las llantas se vuelve un tirón grande en la canasta.' },
          { text: 'Solo se exige arriba de 25 pies', correct: false, fb: 'No hay excepción por altura. Amárrate siempre que estés en una canasta de pluma.' },
          { text: 'Evita que la pluma se mueva', correct: false, fb: 'Te mantiene en la canasta cuando la pluma se mueve.' }
        ],
        explain: 'Los trabajadores se amarran todo el tiempo en una plataforma elevadora; un cordón corto a la pluma o a la canasta los mantiene en la plataforma si da un tirón.',
        cite: '1926.453(b)(2)(v); OSHA memo Aug 22 2011' }
    ]
  }
});
