/* ==========================================================================
   Module 0 — Start here: why you, why now (15 min · Rise)
   Objectives: why falls stay the top killer and why the CP is the last line
   of defense; how the course works, including the field sign-off.
   ========================================================================== */
COURSE.addModule({
  id: 'm0', num: 0, title: 'Para empezar: por qué tú, por qué ahora', minutes: 15,
  build: 'Rise',
  tagline: 'Ya sabes cómo amarrarte. Esto es sobre lo que dejas de ver.',
  hero: 'img_m0_hero',
  objectives: [
    'Explicar por qué las caídas siguen siendo la causa número uno de muertes en la construcción y por qué la persona competente es la última línea de defensa.',
    'Describir cómo funciona el curso, incluida la verificación en campo que se requiere antes de la designación.'
  ],
  citations: ['29 CFR 1926.32(f)', '29 CFR 1926.500(a)', 'BLS Census of Fatal Occupational Injuries 2024', 'OSHA Top 10 Most Frequently Cited Standards, FY2026 (preliminary)'],
  lessons: [

    /* ------------------------------------------------------------------ */
    { id: 'm0-l1', title: 'Por qué tú', minutes: 6, blocks: [
      { type: 'hero', kicker: 'Módulo 0 · Para empezar', title: 'Por qué tú, por qué ahora',
        text: `Te nombraron la persona que lo ve primero y lo arregla más rápido. Quince minutos para entender lo que eso significa.`,
        media: 'img_m0_hero',
        narration: `Bienvenido a Riverside. Si estás aquí, alguien miró a tu cuadrilla y decidió que tú eres quien debe vigilar los bordes. Vamos a hablar de por qué eso importa, y de por qué te toca a ti.`,
        sb: { visual: 'Foto a sangre completa: edificio de estructura de acero, trabajador amarrado en altura, luz de la mañana.', search: 'construction worker harness steel beam', build: 'Rise: página de portada + bloque Banner con imagen superpuesta.' } },

      { type: 'quote', speaker: 'ray', mood: 'pushback',
        text: `Llevo 28 años haciendo esto. ¿Qué me va a enseñar un curso?`,
        narration: `Ese es Ray. Capataz. Veintiocho años en el oficio. Vas a escuchar mucho a Ray.` },
      { type: 'quote', speaker: 'tasha', mood: 'calm',
        text: `Seguramente nada sobre cómo amarrarte. Mucho sobre lo que dejas de ver.`,
        narration: `Y esa soy yo, Tasha. Líder de cuadrilla en el equipo de concreto, recién designada persona competente en esta obra. Ray no se equivoca: conoce el trabajo. Tú también. De eso no se trata este curso.` },

      { type: 'text', heading: 'De qué se trata de verdad este curso',
        body: [`Casi todos ustedes pueden ponerse un arnés a oscuras. Saber cómo nunca fue el problema.`,
               `Este curso trata de tres cosas: lo que <b>notas</b>, lo que <b>toleras</b> y lo que <b>dices</b> cuando el programa aprieta.`],
        narration: `La mayoría de las caídas en nuestras obras no pasan porque nadie conocía la regla. Pasan porque todos pasaron junto al borde abierto durante una semana, y nadie dijo nada cuando el programa se puso apretado. Notar, tolerar, decir. Guarda esas tres palabras en el bolsillo.` },

      { type: 'poll', id: 'm0-poll-exposed',
        question: `Sé honesto. ¿Cuántas veces este año viste a alguien trabajando expuesto a 6 pies o más?`,
        options: [
          { label: 'Nunca', pct: 7 },
          { label: 'De 1 a 5 veces', pct: 29 },
          { label: 'De 6 a 20 veces', pct: 38 },
          { label: 'Más de las que puedo contar', pct: 26 }
        ],
        note: `Resultados de compañeros preparados para este curso. La mayoría de los capataces que contestan con honestidad quedan en medio. Cada una de esas veces fue una caída que no pasó. Esa vez.`,
        narration: `Escoge la que es cierta, no la que suena bien. Nadie ve tu respuesta más que tú.`,
        sb: { visual: 'Cuatro botones grandes; una gráfica de barras se anima después de elegir.', search: 'construction foreman thinking', build: 'Storyline: elección libre de una opción, sin puntaje. La capa de resultados muestra barras fijas (7/29/38/26). La variable Poll_M0 guarda la respuesta para el repaso de M9.' } },

      { type: 'stats',
        items: [
          { value: '389', label: 'trabajadores de la construcción murieron por caídas, resbalones y tropiezos en un año', source: 'BLS Census of Fatal Occupational Injuries, 2024 (industria de la construcción privada)' },
          { value: '1 de cada 3', label: 'muertes en la construcción son por caídas, resbalones o tropiezos; el 96% de ellas son caídas a un nivel inferior', source: 'BLS CFOI 2024' },
          { value: 'N.º 1', label: 'norma de OSHA más citada, 16 años seguidos: protección contra caídas, 1926.501', source: 'OSHA Top 10, año fiscal 2026 preliminar (oct. 2025 a ago. 2026)' }
        ],
        note: `Detrás de cada número hay una cuadrilla que regresó a casa con uno menos. La buena noticia: las caídas son el asesino más prevenible en la obra. Las soluciones se conocen y son baratas.`,
        narration: `Trescientos ochenta y nueve. Eso es un solo año, solo en la construcción. Más de un tercio de todos los que perdemos en nuestras obras se pierden por caídas, resbalones y tropiezos, y casi todas son caídas a un nivel inferior. Y la protección contra caídas lleva dieciséis años seguidos como la citación número uno de OSHA. No es porque nadie conozca la regla. Es porque alguien vio el peligro y lo dejó pasar.`,
        sb: { visual: 'Tres recuadros de estadísticas; los números van subiendo.', search: 'safety statistics icons', build: 'Rise: bloque Statement (nota) o Image & Text de tres columnas; números verificados contra la publicación BLS CFOI 2024 (dic. 2025) y la lista preliminar de OSHA del año fiscal 2026.' } },

      { type: 'text', heading: 'Por qué la persona competente es la última línea de defensa',
        body: [`Se quitan barandales para pasar una manguera de bomba. Se patean cubiertas a un lado. Se escogen anclajes porque están cerca.`,
               `Los sistemas no fallan solos. Se van desviando, una pequeña decisión a la vez. La persona competente es quien está en la obra todos los días con los ojos para detectar ese desvío y la <b>autoridad para corregirlo</b> antes de que alguien lo pague. <cite>1926.32(f)</cite>`],
        narration: `Esto pasa con cualquier sistema de protección contra caídas en una obra: estaba bien el día que se instaló. Luego alguien quita un cable para pasar la manguera de la bomba. Alguien patea una cubierta para meter una camisa. Alguien se amarra a lo que tiene más cerca. Tú eres quien está ahí todos los días, quien puede ver ese desvío y quien tiene permiso para pararlo. El gerente de seguridad viene de visita. El ingeniero diseña. Tú eres quien está parado en la losa.` },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo',
        body: `Piensa en la última vez que alguien de tu cuadrilla trabajó junto a un borde abierto. ¿Quién se dio cuenta? ¿Alguien dijo algo? ¿Qué pasó después?`,
        input: true,
        narration: `Tómate un segundo con esta. No la respuesta de libro. La última vez que de verdad lo viste en tu obra.` },

      { type: 'video', media: 'vid_m0',
        caption: `De la campaña nacional de prevención de caídas (video en inglés).`,
        watchFor: `Fíjate en las tres palabras a las que la campaña vuelve una y otra vez. También son los tres trabajos que estás asumiendo.`,
        narration: `Este video corto viene de la campaña nacional para detener las caídas en la construcción. Fíjate en las tres palabras que repiten: planear, proveer, capacitar. Ese va a ser tu trabajo.`,
        sb: { visual: 'Video de YouTube incrustado con imagen de portada y pie de foto.', search: 'n/a (web video)', build: 'Rise: Multimedia > bloque Embed (YouTube). Alternativa en Storyline: Web Object.' } },

      { type: 'continue', label: 'Conoce la obra' }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm0-l2', title: 'Tu trabajo, tu cuadrilla', minutes: 5, blocks: [
      { type: 'text', heading: 'Bienvenido a Riverside Medical Office',
        body: [`Un solo proyecto recorre todo este curso. Sus peligros se van sumando unos a otros, igual que en tu obra.`,
               `Cuatro pisos de acero y concreto. Dos semanas de atraso. Un dueño que lo quiere terminado antes de la temporada de gripe.`],
        narration: `Cada módulo de este curso pasa en una sola obra: Riverside Medical Office. Cuatro pisos, acero estructural, deck metálico y concreto. Vamos dos semanas atrasados porque el acero llegó tarde, y el dueño, un sistema de salud regional, quiere las llaves antes de la temporada de gripe. ¿Te suena conocido? Los peligros que vas a encontrar aquí se suman unos a otros, igual que en tu obra.` },

      { type: 'labeled', src: 'assets/art/riverside-elevation.svg',
        alt: 'Vista lateral de Riverside Medical Office en construcción: grúa torre, cuatro niveles, techo con tragaluces, núcleo del elevador.',
        markers: [
          { x: 88, y: 51, title: 'Borde de la losa del nivel 3', body: `Barandal de cable perimetral; las cargas de la grúa aterrizan en el borde. Aquí es donde Ray toma su atajo de "cien veces". <em>Módulos 1, 3, 8</em>` },
          { x: 59, y: 19, title: 'Techo y tragaluces', body: `Techo TPO de poca pendiente, 96 pies de ancho. Dos tragaluces del atrio. Un pretil de 24 pulgadas solo en el lado este. <em>Módulos 3, 4, 7</em>` },
          { x: 53, y: 50, title: 'Cubo del elevador y escaleras', body: `Un cubo, dos aberturas de escalera, huecos de instalaciones (MEP) en cada losa. <em>Módulo 3</em>` },
          { x: 36, y: 38, title: 'Deck metálico del nivel 4', body: `Acero arriba de ti, deck debajo. Aquí vas a escoger anclajes y hacer las cuentas de distancia libre. <em>Módulo 5</em>` },
          { x: 22, y: 12, title: 'Grúa torre', body: `Cada carga que aterriza en un borde jala a alguien hacia él.` }
        ],
        caption: `Toca cada marcador. Vas a trabajar en cada uno de estos puntos antes de terminar el curso.`,
        narration: `Recorre la obra. El borde de la losa donde la grúa baja los paquetes. El techo con sus dos tragaluces y un pretil que solo va por un lado. El cubo del elevador y las aberturas de escalera. La losa del cuarto piso, donde vas a escoger anclajes. Vas a trabajar en cada uno de estos puntos antes de terminar.`,
        sb: { visual: 'Ilustración de la vista lateral de Riverside (assets/art/riverside-elevation.svg) con 5 marcadores.', search: 'construction site building steel frame crane', build: 'Rise: bloque Labeled Graphic, 5 marcadores.' } },

      { type: 'table', title: 'La obra de un vistazo',
        headers: ['', 'Riverside Medical Office'],
        rows: [
          ['Estructura', 'Acero estructural, deck metálico compuesto, losas coladas en sitio'],
          ['Altura', '4 pisos, 14 pies de piso a piso'],
          ['Techo', 'TPO de poca pendiente, 180 pies × 96 pies, pretil de 24 pulgadas solo en el lado este, dos tragaluces'],
          ['Aberturas', '1 cubo de elevador, 2 aberturas de escalera, pasos de instalaciones (MEP) en cada losa'],
          ['Programa', '2 semanas de atraso por un retraso en la entrega del acero'],
          ['Ritmo diario', 'Reunión de arranque a las 6:30 a. m., los colados empiezan a las 7:00']
        ],
        note: `Riverside y todos los que trabajan ahí son composiciones ficticias.`,
        narration: `Ten presentes estos números. Catorce pies de piso a piso va a importar mucho cuando lleguemos a la distancia libre de caída. Noventa y seis pies de ancho va a importar en el techo.` },

      { type: 'charintro', characters: ['ray', 'tasha', 'dee', 'marco'],
        narration: `Conoce a la cuadrilla. Ray, nuestro capataz, que se ha ganado algunos atajos y te lo va a decir. Yo, Tasha, la nueva persona competente, que va a tomar decisiones y se va a equivocar en algunas. Dee, aprendiz de segundo año, que se fija en todo lo que hacemos. Y Marco, nuestro superintendente, que no es mala persona. Nada más le cae encima el dueño, el programa y el dinero.`,
        sb: { visual: 'Cuatro tarjetas de personaje con avatares ilustrados, nombre, puesto y una frase.', search: 'construction worker portrait hard hat (Content Library photo characters)', build: 'Rise: cuadrícula de Flashcards o Image & Text x4. Storyline: estados de personaje para cada uno.' } },

      { type: 'quote', speaker: 'dee', mood: 'calm',
        text: `¿La verdad? Yo me fijo en lo que hace Ray. Ray lleva toda la vida haciendo esto.`,
        narration: `Acuérdate de esa frase. Dee no está aprendiendo el trabajo del manual de seguridad. Dee lo está aprendiendo de Ray. Y de ti.` },

      { type: 'callout', variant: 'note', title: 'Sigue el hilo',
        body: `Ray tiene un atajo en el borde de la losa del nivel 3 que "ha funcionado cien veces". Obsérvalo. Aparece en casi todos los módulos, y también el momento en que alguien pudo haber dicho algo.`,
        narration: `Una cosa más. Ray tiene una costumbre en el borde de la losa que, según él, ha funcionado cien veces. No le quites el ojo. Recorre todo este curso.` }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm0-l3', title: 'Cómo funciona este curso', minutes: 4, blocks: [
      { type: 'mcq', id: 'm0-q-when',
        question: `Una pregunta rápida antes de explicar nada. Pasas el examen final el viernes. ¿Cuándo puedes actuar como persona competente en Riverside?`,
        options: [
          { text: 'El viernes en la tarde. El certificado lo hace oficial.', correct: false, fb: `Cerca, pero no. El certificado cubre solo la parte en línea.` },
          { text: 'Después de que el gerente de seguridad firme tu verificación en campo y tu empleador te dé la autoridad.', correct: true, fb: `Correcto. Conocimiento, luego demostrarlo en una obra real, luego la autoridad.` },
          { text: 'Después de 30 días de trabajar bajo otra persona competente.', correct: false, fb: `La regla no tiene periodo de espera. Lo que cuenta es la capacidad más la autoridad.` }
        ],
        explain: `La definición de OSHA tiene dos partes: puedes identificar peligros existentes y previsibles, y tienes autorización para tomar medidas correctivas inmediatas. Este curso construye la primera parte. Tu empleador otorga la segunda, después de una verificación en campo.`,
        cite: '1926.32(f)',
        narration: `Antes de explicarte cómo funciona esto, adivina.`,
        sb: { build: 'Storyline: elegir una opción, capas de retroalimentación por opción, sin puntaje. Alternativa en Rise: bloque Knowledge Check.' } },

      { type: 'coursemap',
        narration: `Este es el mapa. Diez módulos y un examen final, unas seis horas en total. Cada uno dura de quince a cuarenta y cinco minutos, y el curso marca dónde te quedaste, así que puedes hacer un módulo en la troca a la hora de la comida y seguir con el siguiente mañana.`,
        sb: { visual: 'Línea de tiempo del proyecto Riverside: los módulos como fases de la obra.', search: 'construction schedule timeline', build: 'Rise: bloque Timeline o Process generado a partir de la lista de módulos; línea de tiempo con formas.' } },

      { type: 'process', title: 'Cómo funciona cada módulo',
        steps: [
          { title: 'Primero decides', body: `Casi todas las lecciones empiezan con una decisión que tienes que tomar. Vas a fallar algunas. Es a propósito: el error es donde empieza el aprendizaje.` },
          { title: 'Ve la norma que la respalda', body: `Después de decidir, ves el porqué. Las citas de OSHA y ANSI aparecen como comprobantes, no como sermones.` },
          { title: 'Llévate algo para el lunes', body: `Cada módulo termina con algo que puedes usar en la obra: una lista de verificación, una tarjeta de bolsillo, palabras para una conversación difícil.` },
          { title: 'Demuéstralo en una obra real', body: `Un gerente de seguridad te observa hacerlo de verdad antes de que te designen. Después, tú eres a quien llaman.` }
        ],
        narration: `Cada módulo funciona igual. Primero decides, antes de que nadie te diga la respuesta. Luego ves la norma que la respalda. Luego te llevas algo que de verdad puedes usar el lunes. Y al final, lo demuestras en una obra real.`,
        sb: { build: 'Rise: bloque Process, 4 pasos, un ícono por paso.' } },

      { type: 'accordion',
        items: [
          { title: 'Tiempo y marcador', body: `Unas 6 horas en 11 partes. Los módulos duran de 15 a 45 minutos. El curso recuerda dónde te quedaste.` },
          { title: 'Repasos de conocimientos', body: `De 3 a 5 preguntas de práctica al final de los módulos 1 a 8. No cuentan para la calificación. La retroalimentación te dice el porqué y cita la regla.` },
          { title: 'Examen final', body: `40 preguntas de situaciones en Riverside. Necesitas 80% en total <b>y todas las 8 preguntas críticas</b>, como parar el trabajo y la resistencia del anclaje. 3 intentos. Si fallas una, el curso primero te manda de regreso al módulo.` },
          { title: 'Verificación en campo', body: `Tu gerente de seguridad te observa recorrer un área activa, escoger sistemas, inspeccionar equipo, hacer las cuentas de distancia libre, revisar un plan de rescate y tener una conversación para parar el trabajo. Ocho puntos. Pasas o lo repites.` },
          { title: 'Lo que significa el certificado', body: `Dice que terminaste la parte de conocimientos. <b>No</b> te convierte en la persona competente. Eso lo hace tu empleador, después de la verificación en campo.` }
        ],
        narration: `Abre estos cuando quieras los detalles. El que hay que leer dos veces es el último. El certificado que recibes al final de este curso no te convierte en la persona competente. Eso lo hace tu empleador, después de que tu gerente de seguridad te apruebe en campo.` },

      { type: 'callout', variant: 'warning', title: 'El certificado no es la designación',
        body: `Te conviertes en la persona competente cuando se cumplen dos cosas: puedes identificar peligros existentes y previsibles, y tu empleador te ha dado la autoridad para corregirlos de inmediato. Este curso construye la primera. La verificación en campo y tu empleador otorgan la segunda.`,
        cite: '1926.32(f)',
        narration: `Lo voy a decir una vez más porque la gente se confunde. Pasar un curso no te hace competente. Lo que te hace competente es poder detectar los peligros y tener la autoridad para corregirlos.` },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: `Pregúntale dos cosas a tu gerente de seguridad: quién firma tu verificación en campo, y qué vas a tener autorización para parar y para gastar una vez que te designen. Anota las respuestas.`,
        narration: `Antes del lunes, hazle dos preguntas a tu gerente de seguridad. ¿Quién firma tu verificación en campo? Y exactamente, ¿qué vas a poder parar y en qué vas a poder gastar dinero una vez que te designen? Si puedes, pídelo por escrito. Lo vas a necesitar en el módulo 2.` }
    ] }
  ]
});
