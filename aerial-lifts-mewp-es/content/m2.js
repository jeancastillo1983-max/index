/* ==========================================================================
   Module 2 — Know your machine: groups, types and the rules (30 min)
   Spanish edition. Voice: Tasha (lead hand, site MEWP supervisor), first person, peer to peer.
   Owen (rental tech) delivers two machines on Monday: a slab scissor for Vic's
   atrium crew and a telescopic boom for Nina's curtain wall.
   ========================================================================== */
COURSE.addModule({
  id: 'm2', num: 2, title: 'Conoce tu máquina: grupos, tipos y reglas', minutes: 30,
  build: 'Rise + Storyline',
  tagline: 'La misma pintura amarilla. Otra máquina, otras reglas.',
  hero: 'img_m2_hero',
  objectives: [
    'Clasificar una plataforma elevadora (MEWP) por grupo (A o B) y tipo (1, 2 o 3) según ANSI/SAIA A92.20.',
    'Nombrar las partes principales y los dispositivos de seguridad de un elevador de pluma y de una plataforma de tijera.',
    'Identificar qué reglas federales aplican: elevadores de pluma bajo 1926.453; plataformas de tijera como andamios móviles bajo 1926.451, 1926.452(w) y 1926.454; capacitación bajo 1926.21(b)(2).'
  ],
  citations: ['29 CFR 1926.453(a)(1)', '29 CFR 1926.453(a)(2)', '29 CFR 1926.453(b)(2)', '29 CFR 1926.451(g)', '29 CFR 1926.452(w)', '29 CFR 1926.454',
              '29 CFR 1926.21(b)(2)', 'OSHA letters of interpretation, Feb 23 and Aug 1, 2000 (scissor lifts)', 'OSHA Hazard Alert 3842 (scissor lifts)',
              'ANSI/SAIA A92.20', 'ANSI/SAIA A92.22', 'ANSI/SAIA A92.24'],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm2-l1', title: 'Decide primero: dos máquinas, dos reglamentos', minutes: 8, blocks: [
      { type: 'hero', kicker: 'Módulo 2 · Conoce tu máquina', title: 'La misma pintura, otras reglas',
        text: `Lunes, 6:40 a. m. El camión de Owen baja dos máquinas en el estacionamiento norte. Parecen primas. Las reglas las tratan como desconocidas.`,
        media: 'img_m2_hero',
        narration: `Módulo dos. Lunes, seis cuarenta. El camión de renta de Owen baja dos máquinas en el estacionamiento norte. Una plataforma de tijera para la cuadrilla de Vic en el atrio, y un elevador de pluma telescópico de sesenta pies para los vidrieros de Nina. Parecen primas. Las reglas las tratan como desconocidas.`,
        sb: { visual: 'Foto de banner: elevador de pluma y plataforma de tijera en una obra.', search: 'boom lift scissor lift construction site', build: 'Rise: bloque de banner con imagen superpuesta.' } },

      { type: 'quote', speaker: 'owen', mood: 'calm',
        text: `Tijera de losa de veintiséis pies para el atrio, pluma recta de sesenta pies para el vidrio. Firma aquí, y les explico las dos a tus operadores antes de que alguien suba.`,
        narration: `Tijera de losa de veintiséis pies para el atrio, pluma recta de sesenta pies para el vidrio. Firma aquí, y les explico las dos a tus operadores antes de que alguien suba.` },

      { type: 'mcq', id: 'm2-decide-rules',
        question: `Antes de firmar: ¿qué afirmación sobre estas dos máquinas es correcta según OSHA federal?`,
        options: [
          { text: `Las dos son "plataformas elevadoras" bajo 1926.453, así que todos se amarran a la plataforma en cualquiera de ellas.`, correct: false,
            fb: `Eso cree mucha gente. OSHA dice que las plataformas de tijera no están cubiertas por 1926.453. Se tratan como andamios móviles.` },
          { text: `La pluma cae bajo la regla de plataformas elevadoras, 1926.453. La tijera se trata como andamio móvil: los barandales son su protección contra caídas.`, correct: true,
            fb: `Correcto. Pluma: <cite>1926.453</cite>, arnés y cordón amarrado a la plataforma. Tijera: reglas de andamios, <cite>1926.451(g)</cite> y <cite>1926.452(w)</cite>.` },
          { text: `OSHA no cubre ninguna de las dos. Solo aplican las normas ANSI A92 a las MEWP.`, correct: false,
            fb: `OSHA cubre las dos. ANSI A92 agrega el detalle de diseño, uso seguro y capacitación, y OSHA puede remitirse a él.` }
        ],
        explain: `Las plumas son plataformas elevadoras. Las tijeras son andamios móviles. Otra protección contra caídas, otras referencias de capacitación.`,
        cite: '1926.453(a)(1); OSHA letters of interpretation, Feb 23 and Aug 1, 2000',
        narration: `Antes de firmar, toma la decisión. ¿Qué afirmación sobre estas dos máquinas es correcta según OSHA federal?`,
        sb: { visual: 'Par de fotos: plataforma de tijera y pluma telescópica lado a lado en el estacionamiento norte.', search: 'scissor lift and boom lift side by side', build: 'Storyline: elegir una opción con capas de retroalimentación por opción. Variable M2_Decide (texto) para el repaso del M9.' } },

      { type: 'dialogue', title: 'Owen, Vic y la tijera',
        lines: [
          { speaker: 'vic', text: `¿Mi gente se amarra en la tijera o no? En la obra pasada dijeron que sí, en la de antes que no.` },
          { speaker: 'owen', text: `Esta tiene barandal todo alrededor y una puerta que cierra sola. Esa es la protección contra caídas. Mantén la puerta cerrada y quédate en la plataforma.` },
          { speaker: 'tasha', text: `Y si una regla de la compañía o el fabricante dice que hay que amarrarse, nos amarramos al anclaje que puso el fabricante. Nunca al barandal.` },
          { speaker: 'owen', text: `La pluma es otra cosa. Arnés puesto, cordón al anclaje de la plataforma, siempre.` }
        ],
        narration: `¿Mi gente se amarra en la tijera o no? En la obra pasada dijeron que sí, en la de antes que no. Esta tiene barandal todo alrededor y una puerta que cierra sola. Esa es la protección contra caídas. Mantén la puerta cerrada y quédate en la plataforma. Y si una regla de la compañía o el fabricante dice que hay que amarrarse, nos amarramos al anclaje que puso el fabricante. Nunca al barandal. La pluma es otra cosa. Arnés puesto, cordón al anclaje de la plataforma, siempre.`,
        sb: { visual: 'Diálogo: avatares de Vic, Owen y Tasha junto a la plataforma de tijera.', search: 'construction workers talking scissor lift', build: 'Diapositiva de diálogo en Storyline, avanzar con clic; Rise: bloque de escenario (conversación).' } },

      { type: 'callout', variant: 'receipt', title: 'El comprobante', cite: 'OSHA letter of interpretation, Aug 1, 2000; 1926.451(g)(1); 1926.453(b)(2)(v)',
        body: `OSHA: no hay que amarrarse en una plataforma de tijera con barandales en buen estado. La protección contra caídas de andamios aplica arriba de 10 pies. En un elevador de pluma, vas amarrado a la pluma o a la canastilla.`,
        narration: `La postura de OSHA: no hay que amarrarse en una plataforma de tijera con barandales en buen estado. La protección contra caídas de andamios aplica arriba de diez pies. En un elevador de pluma, vas amarrado a la pluma o a la canastilla. Otras máquinas, otras reglas.` },

      { type: 'match', id: 'm2-match-boom', title: 'Nombra las partes: elevador de pluma',
        src: 'assets/art/m2-boom-diagram.svg',
        alt: 'Elevador de pluma articulada: chasis naranja sobre cuatro llantas todo terreno, tornamesa con contrapeso y caja de controles de tierra, pluma inferior, elevador intermedio, pluma superior, plumín y una plataforma con un trabajador con arnés amarrado al anclaje del piso, y una caja de controles de plataforma en el barandal delantero.',
        targets: [
          { id: 't-platform', x: 86.3, y: 44 }, { id: 't-pcontrols', x: 90.4, y: 31.9 }, { id: 't-anchor', x: 80.1, y: 36.3 },
          { id: 't-jib', x: 77.5, y: 23.6 }, { id: 't-boom', x: 59.6, y: 24 }, { id: 't-turntable', x: 27.5, y: 60 },
          { id: 't-gcontrols', x: 41.7, y: 61.9 }, { id: 't-chassis', x: 15.8, y: 72.1 }, { id: 't-tires', x: 48.75, y: 80 }
        ],
        tags: [
          { text: 'Plataforma', target: 't-platform', fb: `La plataforma, o canastilla. Su carga nominal está en la calcomanía ahí mismo. Personas, herramientas y material, todo cuenta.` },
          { text: 'Controles de plataforma', target: 't-pcontrols', fb: `Controles de plataforma, con el paro de emergencia. Se prueban antes de cada turno. <cite>1926.453(b)(2)(i)</cite>` },
          { text: 'Anclaje del cordón', target: 't-anchor', fb: `El anclaje del fabricante en la plataforma. Tu cordón va aquí, nunca al edificio. <cite>1926.453(b)(2)(iii), (v)</cite>` },
          { text: 'Plumín (jib)', target: 't-jib', fb: `El plumín: una pluma corta en la punta que afina la posición de la plataforma. No todas las plumas lo tienen.` },
          { text: 'Pluma', target: 't-boom', fb: `La pluma. Las telescópicas se extienden en línea recta; las articuladas se doblan en un codo, como esta.` },
          { text: 'Tornamesa', target: 't-turntable', fb: `La tornamesa gira la pluma y carga el contrapeso. Cuidado con el giro de la cola: aplasta gente a nivel de piso.` },
          { text: 'Controles de tierra', target: 't-gcontrols', fb: `Controles de tierra. Deben poder anular los controles de plataforma: así bajamos a alguien. <cite>1926.453(b)(2)(ix)</cite>` },
          { text: 'Chasis', target: 't-chassis', fb: `El chasis: tracción, dirección y, en muchas plumas, el sensor de inclinación y los puntos de amarre para transporte.` },
          { text: 'Llantas', target: 't-tires', fb: `Llantas. Muchas plumas usan llantas rellenas de espuma como parte de su estabilidad. Pedazos faltantes, cortes o una llanta de reemplazo equivocada sacan la máquina de servicio.` }
        ],
        narration: `Owen te da las llaves de la pluma. Antes de que alguien suba, nombra las partes. Toca una etiqueta y luego toca el lugar donde va.`,
        sb: { visual: 'Diagrama assets/art/m2-boom-diagram.svg (1200×700) con 9 zonas de destino numeradas.', search: 'boom lift diagram parts', build: 'Storyline: arrastrar y soltar, 9 elementos a 9 zonas de destino (ajuste automático). Estado correcto por zona; capa de retroalimentación por cada colocación. Alternativa en Rise: gráfico etiquetado con 9 marcadores.' } },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo', input: true,
        body: `En la última plataforma que operaste: ¿dónde estaban los controles de tierra y dónde estaba el descenso de emergencia? Si tienes que pensarlo, esa es tu respuesta.`,
        narration: `En la última plataforma que operaste: ¿dónde estaban los controles de tierra y dónde estaba el descenso de emergencia? Si tienes que pensarlo, esa es tu respuesta.` },

      { type: 'testout', id: 'm2-testout-types', title: 'Esto probablemente ya lo sabes',
        text: `La siguiente lección cubre los grupos y tipos de ANSI. Contesta bien las tres y te la puedes saltar.`,
        skips: ['m2-l2'],
        questions: [
          { question: `Una MEWP cuya plataforma se puede colocar fuera de las líneas de volcadura (como un elevador de pluma) es…`, options: [
            { text: 'Grupo A', correct: false, fb: 'El Grupo A mantiene el centro de la plataforma dentro de las líneas de volcadura: tijeras y mástiles verticales.' },
            { text: 'Grupo B', correct: true, fb: 'Correcto. El Grupo B puede salirse más allá de las líneas de volcadura: las plumas.' },
            { text: 'Tipo 3', correct: false, fb: 'El tipo tiene que ver con cómo se traslada, no con el alcance.' }] },
          { question: `Una máquina que puedes manejar elevada, con los controles de la plataforma, es…`, options: [
            { text: 'Tipo 1', correct: false, fb: 'El Tipo 1 solo se traslada en posición recogida.' },
            { text: 'Tipo 2', correct: false, fb: 'El Tipo 2 se traslada elevado, pero se controla desde el chasis.' },
            { text: 'Tipo 3', correct: true, fb: 'Correcto. Tipo 3: traslado elevado, controlado desde la plataforma.' }] },
          { question: `Un elevador de mástil vertical que se empuja a mano se clasifica como…`, options: [
            { text: '1A', correct: true, fb: 'Correcto. La plataforma se queda dentro de las líneas de volcadura y solo se mueve recogido.' },
            { text: '3A', correct: false, fb: 'No se maneja solo estando elevado. Se empuja, recogido.' },
            { text: '1B', correct: false, fb: 'Su plataforma nunca sale de las líneas de volcadura, así que es Grupo A.' }] }
        ],
        narration: `La siguiente lección cubre los grupos y tipos de ANSI. Si ya te los sabes de memoria, contesta bien las tres y te la puedes saltar.`,
        sb: { visual: 'Tres preguntas rápidas en una diapositiva, luego capa de aprobado/no aprobado.', search: 'n/a', build: 'Storyline: 3 preguntas de una opción; si todas son correctas, M2_L2_Skip = true y marcar m2-l2 como completa. Rise: repaso de conocimientos con continuar condicional.' } }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm2-l2', title: 'Grupo A o B, Tipo 1, 2 o 3', minutes: 12, blocks: [
      { type: 'text', heading: 'Dos letras y un número',
        body: [`Desde el 1 de junio de 2020, las plataformas nuevas se fabrican según ANSI/SAIA A92.20 y se llaman <b>MEWP</b>: plataformas elevadoras móviles de personal.`,
               `Toda MEWP tiene un <b>grupo</b> (a dónde puede llegar la plataforma) y un <b>tipo</b> (cómo se traslada). Juntos te dicen lo que la máquina te puede hacer.`],
        narration: `Desde el primero de junio de dos mil veinte, las plataformas nuevas se fabrican según la norma de diseño A noventa y dos punto veinte y se llaman MEWP: plataformas elevadoras móviles de personal. Toda MEWP tiene un grupo, que es a dónde puede llegar la plataforma, y un tipo, que es cómo se traslada. Júntalos y te dicen lo que la máquina te puede hacer.` },

      { type: 'tabs',
        items: [
          { title: 'Grupo A', body: [`El centro de la plataforma siempre se queda <b>dentro de las líneas de volcadura</b>: derecho hacia arriba, sobre las llantas.`, `Plataformas de tijera y mástiles verticales. El riesgo de volcadura viene de pendientes, hoyos, banquetas, viento y sobrecarga.`] },
          { title: 'Grupo B', body: [`La plataforma puede salir <b>fuera de las líneas de volcadura</b>.`, `Elevadores de pluma: telescópicos, articulados, montados en remolque y en camión. El alcance agrega palanca, así que la tabla de capacidad y el terreno bajo las llantas importan todavía más.`] }
        ],
        narration: `Grupo A: el centro de la plataforma siempre se queda dentro de las líneas de volcadura, derecho hacia arriba, sobre las llantas. Tijeras y mástiles verticales. Grupo B: la plataforma puede salir fuera de las líneas de volcadura. Las plumas. El alcance agrega palanca, así que la tabla de capacidad y el terreno bajo las llantas importan todavía más.`,
        sb: { visual: 'Dos pestañas, cada una con una ilustración: tijera (plataforma sobre el chasis) y pluma (plataforma más allá de las llantas) con líneas de volcadura punteadas.', search: 'scissor lift; telescopic boom lift', build: 'Rise: bloque de pestañas, 2 pestañas con imágenes.' } },

      { type: 'table', title: 'Tipos: cómo se traslada',
        headers: ['Tipo', 'Traslado', 'Se controla desde', 'Ejemplo'],
        rows: [
          ['1', 'Solo en posición recogida', '—', 'Mástil que se empuja, pluma montada en remolque'],
          ['2', 'Elevado', 'El chasis', 'Unidad montada en camión que se maneja desde la cabina'],
          ['3', 'Elevado', 'La plataforma', 'Tijera o pluma autopropulsada']
        ],
        note: `La mayoría de las tijeras autopropulsadas en nuestras obras son 3A. La mayoría de las plumas autopropulsadas son 3B. La calcomanía de la máquina te lo dice con seguridad.`,
        narration: `El tipo es cómo se traslada. El tipo uno solo se mueve recogido. El tipo dos se maneja elevado, controlado desde el chasis. El tipo tres se maneja elevado, controlado desde la plataforma. La mayoría de las tijeras autopropulsadas en nuestras obras son tres A. La mayoría de las plumas autopropulsadas son tres B. La calcomanía te lo dice con seguridad.`,
        sb: { visual: 'Tabla de tres filas con un ícono pequeño para cada tipo.', search: 'n/a', build: 'Rise: bloque de tabla.' } },

      { type: 'sort', id: 'm2-sort-classify', title: 'Clasifica la flotilla',
        prompt: `En el patio de Owen hay de todo. Pon cada máquina en su grupo y tipo de ANSI.`,
        buckets: [
          { id: '1A', label: '1A', hint: 'Dentro de las líneas de volcadura · solo se traslada recogida' },
          { id: '3A', label: '3A', hint: 'Dentro de las líneas de volcadura · se maneja elevada desde la plataforma' },
          { id: '1B', label: '1B', hint: 'Sale hacia afuera · solo se traslada recogida' },
          { id: '2B', label: '2B', hint: 'Sale hacia afuera · se maneja elevada desde el chasis' },
          { id: '3B', label: '3B', hint: 'Sale hacia afuera · se maneja elevada desde la plataforma' }
        ],
        items: [
          { text: 'Tijera eléctrica de losa, 26 pies, se maneja elevada desde la plataforma', art: 'assets/art/mewp-scissor-slab.svg', bucket: '3A',
            fb: `3A. La plataforma se queda sobre las llantas; la manejas desde la plataforma. <cite>ANSI/SAIA A92.20</cite>` },
          { text: 'Tijera todo terreno con estabilizadores, se maneja elevada desde la plataforma', art: 'assets/art/mewp-scissor-rt.svg', bucket: '3A',
            fb: `3A. Llantas más grandes y estabilizadores no cambian el grupo: la plataforma nunca sale de las líneas de volcadura. <cite>ANSI/SAIA A92.20</cite>` },
          { text: 'Mástil vertical que se empuja, para una persona', art: 'assets/art/mewp-mast-push.svg', bucket: '1A',
            fb: `1A. Lo empujas recogido; nunca se maneja elevado. <cite>ANSI/SAIA A92.20</cite>` },
          { text: 'Mástil vertical autopropulsado, se maneja elevado desde la plataforma', art: 'assets/art/mewp-mast-sp.svg', bucket: '3A',
            fb: `3A. El mismo grupo que una tijera, y también el mismo tipo. <cite>ANSI/SAIA A92.20</cite>` },
          { text: 'Pluma telescópica de 60 pies, se maneja desde la plataforma', art: 'assets/art/mewp-boom-tele.svg', bucket: '3B',
            fb: `3B. La plataforma sale más allá de las llantas, y la manejas desde la canastilla. <cite>ANSI/SAIA A92.20</cite>` },
          { text: 'Pluma articulada de 45 pies, se maneja desde la plataforma', art: 'assets/art/mewp-boom-artic.svg', bucket: '3B',
            fb: `3B. Alcance arriba y por encima, controles de plataforma para trasladarse. <cite>ANSI/SAIA A92.20</cite>` },
          { text: 'Pluma montada en remolque, apoyada en estabilizadores', art: 'assets/art/mewp-boom-trailer.svg', bucket: '1B',
            fb: `1B. Sale hacia afuera, pero solo se mueve recogida, remolcada detrás de una camioneta. <cite>ANSI/SAIA A92.20</cite>` },
          { text: 'Pluma montada en camión que solo se traslada con la pluma en su soporte', art: 'assets/art/mewp-boom-truck.svg', bucket: '1B',
            fb: `1B. Pluma recogida para el traslado, estabilizadores abajo para trabajar. <cite>ANSI/SAIA A92.20</cite>; <cite>1926.453(b)(2)(xii)</cite>` },
          { text: 'Unidad montada en camión hecha para avanzar despacio estando elevada, manejada desde la cabina', art: 'assets/art/mewp-boom-truck.svg', bucket: '2B',
            fb: `2B. Rara en nuestras obras: traslado elevado, pero controlado desde el chasis. Solo cuando el fabricante la diseñó para eso. <cite>ANSI/SAIA A92.20</cite>; <cite>1926.453(b)(2)(viii)</cite>` }
        ],
        narration: `En el patio de Owen hay de todo. Pon cada máquina en su grupo y tipo de ANSI. Piensa en dos preguntas: ¿la plataforma puede salir más allá de las llantas?, y ¿cómo se traslada?`,
        sb: { visual: 'Nueve tarjetas de máquinas con ilustraciones planas (assets/art/mewp-*.svg), cinco categorías: 1A, 3A, 1B, 2B, 3B.', search: 'scissor lift; vertical mast lift; telescopic boom; articulating boom; trailer boom lift; bucket truck',
              build: 'Storyline: arrastrar y soltar, 9 elementos, 5 zonas de destino; capa de retroalimentación por elemento; enviar cuando todos estén colocados. Variable M2_SortScore (número). Alternativa en Rise: bloque de actividad de clasificación.' } },

      { type: 'cards', title: '¿Mito o verdad de campo?', mode: 'myth',
        cards: [
          { front: `"Las tijeras no se voltean. La plataforma está justo encima de las llantas."`, verdict: 'myth',
            back: `El Grupo A mantiene la plataforma sobre las llantas, pero las tijeras sí se voltean: al manejarlas elevadas hacia un bache o fuera del borde de una losa, en una pendiente, con viento o con sobrecarga.`, cite: 'OSHA Hazard Alert 3842' },
          { front: `"Las nuevas normas A92 sacaron de circulación todas las plataformas viejas."`, verdict: 'myth',
            back: `A92.20 aplica a las máquinas fabricadas después de que entró en vigor. Las más viejas, fabricadas con normas anteriores, siguen en servicio si se les da mantenimiento y se inspeccionan.`, cite: 'ANSI/SAIA A92.20' },
          { front: `"Una tijera solo para interiores sirve afuera en un día sin viento."`, verdict: 'myth',
            back: `Una etiqueta de "solo interiores" quiere decir una velocidad de viento nominal de cero. Afuera, cualquier brisa pasa su límite. Usa una unidad aprobada para exteriores.`, cite: 'ANSI/SAIA A92.20; manufacturer rating' },
          { front: `"La mayoría de las MEWP nuevas detectan la carga de la plataforma y dejan de subir si hay sobrecarga."`, verdict: 'truth',
            back: `La detección de carga es obligatoria en la mayoría de las MEWP nuevas: la sobrecarga suena una alarma y detiene la elevación normal. Es un respaldo, no una báscula. Aun así, suma el peso.`, cite: 'ANSI/SAIA A92.20' }
        ],
        narration: `¿Mito o verdad de campo? Voltea cada tarjeta después de decidir.`,
        sb: { visual: 'Cuatro tarjetas que se voltean, con sello de MITO o VERDAD al reverso.', search: 'n/a', build: 'Rise: cuadrícula de tarjetas (4). Storyline: 4 tarjetas que se voltean con clic, con estados.' } },

      { type: 'callout', variant: 'note', title: 'Lo que agregan las máquinas nuevas',
        body: `En las MEWP fabricadas según A92.20: detección de carga en la mayoría, una alarma de inclinación que detiene el traslado en la dirección peligrosa, una clasificación de viento para exteriores (normalmente 28 millas por hora) o "solo interiores", y barandales más altos. Aprende lo que tiene la tuya antes de necesitarlo.`,
        cite: 'ANSI/SAIA A92.20',
        narration: `En las máquinas fabricadas con la norma de diseño más nueva, vas a encontrar detección de carga en la mayoría, una alarma de inclinación que detiene el traslado en la dirección peligrosa, una clasificación de viento para exteriores, normalmente veintiocho millas por hora, o una etiqueta de solo interiores, y barandales más altos. Aprende lo que tiene la tuya antes de necesitarlo.` }
    ] },

    /* ------------------------------------------------------------------ */
    { id: 'm2-l3', title: 'Qué regla de OSHA aplica', minutes: 10, blocks: [
      { type: 'match', id: 'm2-match-scissor', title: 'Nombra las partes: plataforma de tijera',
        src: 'assets/art/m2-scissor-diagram.svg',
        alt: 'Plataforma de tijera eléctrica: chasis con llantas sólidas, barras de protección contra baches desplegadas, caja de controles de tierra con perilla roja, faro de alarma de inclinación, tijeras amarillas, plataforma con barandales, puerta de entrada naranja, caja de controles de plataforma en el barandal y una extensión de plataforma deslizada hacia la derecha.',
        targets: [
          { id: 's-rails', x: 35, y: 12.9 }, { id: 's-gate', x: 25, y: 21.4 }, { id: 's-pcontrols', x: 60.8, y: 14.6 },
          { id: 's-ext', x: 81.25, y: 31.4 }, { id: 's-stack', x: 39.2, y: 57.1 }, { id: 's-pothole', x: 58.3, y: 80 },
          { id: 's-ground', x: 48.3, y: 73.6 }, { id: 's-tilt', x: 67.75, y: 65 }
        ],
        tags: [
          { text: 'Barandales', target: 's-rails', fb: `Los barandales son la protección contra caídas de la tijera. Con sus pasadores, completos, y tú te quedas adentro. <cite>1926.451(g)(1)</cite>` },
          { text: 'Puerta de entrada', target: 's-gate', fb: `Puerta de entrada: tiene que cerrar y quedar con seguro. Una puerta amarrada abierta es un barandal que falta.` },
          { text: 'Controles de plataforma', target: 's-pcontrols', fb: `Controles de plataforma con el paro de emergencia. Asegura la caja en el barandal: una caja colgando se golpea.` },
          { text: 'Extensión de plataforma', target: 's-ext', fb: `Extensión de plataforma: tiene su propio límite de carga, más chico, en la calcomanía. Pasador de seguro puesto antes de que alguien se pare en ella.` },
          { text: 'Tijeras (brazos)', target: 's-stack', fb: `Los brazos de tijera. Nunca metas la mano, y mantén a la gente alejada en el piso cuando baja.` },
          { text: 'Protección contra baches', target: 's-pothole', fb: `Las barras contra baches bajan cuando subes. Si no se despliegan, la plataforma no se maneja elevada. Barras dobladas: fuera de servicio.` },
          { text: 'Controles de tierra y descenso de emergencia', target: 's-ground', fb: `Controles de tierra y descenso de emergencia. Alguien en el piso tiene que saber dónde están antes de que alguien suba.` },
          { text: 'Alarma de inclinación', target: 's-tilt', fb: `La alarma de inclinación suena cuando el chasis pasa su límite de pendiente. Baja. No la silencies para seguir trabajando.` }
        ],
        narration: `Ahora la tijera. La cuadrilla de Vic va a vivir en esta plataforma tres semanas. Nombra las partes.`,
        sb: { visual: 'Diagrama assets/art/m2-scissor-diagram.svg (1200×700) con 8 zonas de destino numeradas.', search: 'scissor lift diagram parts', build: 'Storyline: arrastrar y soltar, 8 elementos / 8 zonas de destino, capa de retroalimentación por colocación. Alternativa en Rise: gráfico etiquetado, 8 marcadores.' } },

      { type: 'table', title: 'El mapa de reglas',
        headers: ['Máquina o tema', 'Regla federal', 'Detalle ANSI/SAIA'],
        rows: [
          ['Elevadores de pluma (extensibles, articulados), torres verticales montadas en vehículos', '<cite>1926.453</cite> plataformas elevadoras', 'A92.20 diseño · A92.22 uso seguro'],
          ['Plataformas de tijera', 'Andamio móvil: <cite>1926.451(g)</cite> barandales, <cite>1926.452(w)</cite> traslado, <cite>1926.454</cite> capacitación', 'A92.20 · A92.22'],
          ['Capacitación para todos', '<cite>1926.21(b)(2)</cite> reconocer y evitar peligros', 'A92.24: operadores, ocupantes, supervisores, familiarización'],
          ['Máquinas modificadas', '<cite>1926.453(a)(2)</cite> certificación por escrito del fabricante o entidad equivalente', '—']
        ],
        note: `Cuando OSHA se queda corto en el detalle, las normas ANSI lo completan. En nuestras obras seguimos las dos.`,
        narration: `Este es el mapa de reglas. Las plumas caen bajo la regla de plataformas elevadoras. Las tijeras caen bajo las reglas de andamios: barandales, traslado del andamio y capacitación de andamios. Todos caen bajo la regla general de capacitación. Y nadie modifica una plataforma sin certificación por escrito. Cuando OSHA se queda corto en el detalle, las normas ANSI lo completan. En nuestras obras seguimos las dos.`,
        sb: { visual: 'Tabla de tres columnas, citas como etiquetas.', search: 'n/a', build: 'Rise: bloque de tabla.' } },

      { type: 'dialogue', title: 'Ray tiene una idea',
        lines: [
          { speaker: 'ray', text: `Nina necesita otros dos pies de alcance. Suéldale una ménsula a esa canastilla y cuelga el vidrio de ahí.` },
          { speaker: 'owen', text: `En mi máquina no. Cualquier cambio que el fabricante no diseñó necesita su aprobación por escrito, o la de un equivalente, como un laboratorio de pruebas.` },
          { speaker: 'tasha', text: `Entonces cambiamos de lugar la pluma, o Owen trae una máquina con el alcance. ¿Qué más necesitamos para eso?` },
          { speaker: 'owen', text: `Diez minutos y una nueva familiarización. Sale más barato que una canastilla que se dobla.` }
        ],
        narration: `Nina necesita otros dos pies de alcance. Suéldale una ménsula a esa canastilla y cuelga el vidrio de ahí. En mi máquina no. Cualquier cambio que el fabricante no diseñó necesita su aprobación por escrito, o la de un equivalente, como un laboratorio de pruebas. Entonces cambiamos de lugar la pluma, o Owen trae una máquina con el alcance. ¿Qué más necesitamos para eso? Diez minutos y una nueva familiarización. Sale más barato que una canastilla que se dobla.`,
        sb: { visual: 'Diálogo: Ray, Owen y Tasha junto al elevador de pluma.', search: 'construction foreman rental technician', build: 'Diapositiva de diálogo en Storyline, avanzar con clic.' } },

      { type: 'callout', variant: 'receipt', title: 'El comprobante', cite: '1926.453(a)(2)',
        body: `Una plataforma solo se puede modificar en campo para usos que el fabricante no previó con certificación por escrito del fabricante o de una entidad equivalente, como un laboratorio de pruebas reconocido a nivel nacional.`,
        narration: `Una plataforma solo se puede modificar en campo para usos que el fabricante no previó con certificación por escrito del fabricante o de una entidad equivalente, como un laboratorio de pruebas reconocido a nivel nacional.` },

      { type: 'mcq', id: 'm2-mcq-training',
        question: `Dee operó una tijera de losa en su último trabajo. Hoy le asignan la pluma de 60 pies, que nunca ha tocado. ¿Qué necesita primero?`,
        options: [
          { text: `Nada. Una plataforma es una plataforma.`, correct: false, fb: `Otro grupo, otros controles, otros peligros. Justo ahí es cuando importan la capacitación y la familiarización.` },
          { text: `Capacitación en elevadores de pluma (Grupo B) si no la tiene, y luego familiarización con esta marca y modelo antes de operarla.`, correct: true,
            fb: `Correcto. La capacitación cubre el grupo y el tipo. La familiarización cubre esta máquina: manuales, controles, dispositivos de seguridad, descenso de emergencia. <cite>ANSI/SAIA A92.24</cite>; <cite>1926.453(b)(2)(ii)</cite>` },
          { text: `Que lea el manual del operador en su descanso.`, correct: false, fb: `El manual es parte de la familiarización, no todo. También necesita capacitación en plumas y una evaluación práctica.` }
        ],
        explain: `Solo operadores autorizados: capacitados para el tipo, evaluados y familiarizados con el modelo específico.`,
        cite: '1926.453(b)(2)(ii); 1926.21(b)(2); ANSI/SAIA A92.24',
        narration: `Dee operó una tijera de losa en su último trabajo. Hoy le asignan la pluma de sesenta pies, que nunca ha tocado. ¿Qué necesita primero?`,
        sb: { visual: 'Avatar de Dee junto al elevador de pluma.', search: 'apprentice construction boom lift', build: 'Storyline: elegir una opción con capas de retroalimentación.' } },

      { type: 'video', media: 'vid_m2', caption: 'Grupos y tipos de MEWP (video en inglés)',
        watchFor: `Fíjate en cómo aparecen el grupo y el tipo en las calcomanías de la máquina, y qué cambió para los operadores con las normas A92.`,
        narration: `Es corto. Fíjate en cómo aparecen el grupo y el tipo en las calcomanías de la máquina, y qué cambió para los operadores con las normas más nuevas.`,
        sb: { visual: 'Video de YouTube incrustado (ver media.js vid_m2).', search: 'MEWP groups types ANSI A92', build: 'Rise: Multimedia › Insertar. Storyline: objeto web o enlace al video.' } },

      { type: 'checklist', id: 'm2-check-quickid', title: 'Para el lunes: identificación rápida de la MEWP',
        items: [
          'Lee la calcomanía: grupo (A o B) y tipo (1, 2 o 3)',
          'Encuentra la carga nominal, y la carga de la extensión de plataforma si tiene',
          'Encuentra la velocidad de viento nominal, o "solo interiores"',
          'Encuentra los controles de tierra y el descenso de emergencia',
          'Encuentra el anclaje del cordón (plumas) o confirma que la puerta cierra con seguro (tijeras)',
          'Confirma que los manuales están en la caja de la plataforma'
        ],
        narration: `El lunes, antes de subirte a cualquier cosa: lee el grupo y el tipo en la calcomanía, la carga nominal, la clasificación de viento. Encuentra los controles de tierra, el descenso de emergencia, el anclaje o la puerta, y asegúrate de que los manuales estén en la caja.`,
        sb: { visual: 'Tarjeta de lista de verificación con estilo de calcomanía.', search: 'n/a', build: 'Rise: lista de verificación (bloque de texto con casillas) o lista de casillas en Storyline.' } },

      { type: 'callout', variant: 'monday', title: 'Para el lunes',
        body: `Acércate a la plataforma que vas a operar esta semana y haz la identificación rápida en voz alta con tu cuadrilla. Dos minutos. Si no encuentras algo, pregunta antes de subir.`,
        narration: `Acércate a la plataforma que vas a operar esta semana y haz la identificación rápida en voz alta con tu cuadrilla. Dos minutos. Si no encuentras algo, pregunta antes de subir.` }
    ] }
  ],

  kc: { title: 'Repaso de conocimientos', questions: [
    { id: 'm2-kc1', question: 'Según OSHA federal, las plataformas de tijera se tratan como…', options: [
      { text: 'Plataformas elevadoras bajo 1926.453', correct: false, fb: 'OSHA dice que 1926.453 no cubre las plataformas de tijera.' },
      { text: 'Andamios móviles bajo 1926.451 y 1926.452(w)', correct: true, fb: 'Correcto. Los barandales son la protección contra caídas.' },
      { text: 'Montacargas (vehículos industriales motorizados)', correct: false, fb: 'Eso son los montacargas.' }],
      explain: 'OSHA interpreta las plataformas de tijera como andamios móviles.', cite: 'OSHA letters, Feb 23 and Aug 1, 2000; 1926.452(w)' },
    { id: 'm2-kc2', question: 'Una pluma telescópica que manejas desde la canastilla se clasifica como…', options: [
      { text: '3A', correct: false, fb: 'La plataforma sale más allá de las líneas de volcadura, así que es Grupo B.' },
      { text: '1B', correct: false, fb: 'Se maneja elevada desde la plataforma, así que es Tipo 3.' },
      { text: '3B', correct: true, fb: 'Correcto.' }],
      explain: 'El Grupo B sale hacia afuera; el Tipo 3 se traslada elevado, controlado desde la plataforma.', cite: 'ANSI/SAIA A92.20' },
    { id: 'm2-kc3', question: 'Ray quiere soldar una ménsula en la canastilla de la pluma para colgar vidrio. ¿Qué se requiere?', options: [
      { text: 'Nada, si lo hace un soldador', correct: false, fb: 'Una modificación en campo necesita certificación por escrito.' },
      { text: 'Certificación por escrito del fabricante o de una entidad equivalente', correct: true, fb: 'Correcto.' },
      { text: 'La aprobación del superintendente', correct: false, fb: 'Marco no puede certificar una modificación de la plataforma.' }],
      explain: 'Las modificaciones en campo necesitan certificación por escrito del fabricante o de una entidad equivalente (por ejemplo, un NRTL).', cite: '1926.453(a)(2)' },
    { id: 'm2-kc4', question: 'Una plataforma de tijera tiene la etiqueta "INDOOR ONLY" (solo interiores). ¿Con cuánto viento se puede usar?', options: [
      { text: 'Hasta 28 millas por hora', correct: false, fb: '28 millas por hora es una clasificación típica para exteriores, no de solo interiores.' },
      { text: 'Hasta 12 millas por hora', correct: false, fb: 'Solo interiores quiere decir una velocidad de viento nominal de cero.' },
      { text: 'Con nada: está clasificada para viento cero', correct: true, fb: 'Correcto. Déjala adentro.' }],
      explain: 'Las MEWP de solo interiores tienen una clasificación de viento de 0 m/s.', cite: 'ANSI/SAIA A92.20' }
  ] }
});
