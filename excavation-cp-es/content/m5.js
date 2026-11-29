/* ==========================================================================
   Module 5 — Soil: what the dirt is telling you (45 min)
   Voice: Tasha, first person. Decide first, then Appendix A behind it.
   Facts: docs/excavation-cp/BUILD-SPEC.md §7 (Appendix A, verified).
   ========================================================================== */
COURSE.addModule({
  id: 'm5', num: 5, title: 'El suelo: lo que te dice la tierra', minutes: 45,
  build: 'Storyline',
  tagline: 'La tierra decide qué tan inclinado, qué tan fuerte y qué tan cerca. Tu trabajo es escucharla con honestidad.',
  objectives: [
    'Describir el suelo tipo A, tipo B, tipo C y la roca estable según el Apéndice A, incluida la resistencia a la compresión no confinada.',
    'Enumerar las condiciones que dejan a cualquier suelo fuera del tipo A: fisurado, con vibración, previamente removido, capas inclinadas hacia el corte, otros factores.',
    'Clasificar un depósito con por lo menos una prueba visual y por lo menos una prueba manual (penetración del pulgar, plasticidad, resistencia en seco, secado, penetrómetro de bolsillo).',
    'Clasificar un sistema en capas por su capa más débil y volver a clasificar cuando cambien las condiciones.'
  ],
  citations: ['1926.652(b)(2)', 'Subpart P App. A (b)', 'App. A (c)(1)–(5)', 'App. A (d)(1)', 'App. A (d)(2)'],
  jobAids: [{ title: 'Tarjeta de campo de clasificación de suelos', file: 'jobaids/soil-classification-card.html', pdf: 'jobaids/pdf/soil-classification-card.pdf',
              desc: 'Tarjeta de bolsillo: tipo A/B/C y roca estable, la lista de "nunca tipo A", las pruebas visuales y manuales, y los taludes máximos que resultan.' }],

  lessons: [
    /* ------------------------------------------------------------------ */
    { id: 'm5-l1', title: 'Tipo A, B, C y roca estable', minutes: 12, blocks: [
      { type: 'hero', kicker: 'Módulo 5 · El suelo', title: 'Lo que te dice la tierra',
        text: 'Cada ángulo de talud, cada tabla de apuntalamiento y cada clasificación de una caja de zanja empieza con una decisión: ¿qué tipo de suelo es este?',
        narration: 'Módulo cinco. Cada ángulo de talud, cada tabla de apuntalamiento y cada clasificación de una caja de zanja empieza con una decisión. ¿Qué tipo de suelo es este? Esa decisión es tuya.',
        sb: { visual: 'Foto: pared de zanja con capas de suelo, cuadrilla con todo su equipo de protección al fondo.', search: 'trench wall soil layers excavation' } },

      { type: 'mcq', id: 'm5-decide', question: 'Lateral pluvial del estacionamiento norte. Arcilla café dura, sostiene una cara vertical limpia, cuesta hundirla con el pulgar. El lateral corre justo al lado del estacionamiento viejo que excavaron para una línea de agua hace dos años. ¿Cómo lo clasificas?',
        options: [
          { text: 'Tipo A. Se sostiene y está dura.', correct: false, fb: 'La resistencia sola no basta. El suelo previamente removido nunca puede ser tipo A.' },
          { text: 'Tipo B cuando mucho, hasta que sepa exactamente dónde está la zanja vieja de la línea de agua.', correct: true, fb: 'Correcto. La zanja vieja es suelo previamente removido. Encuentra sus límites antes de llamar tipo A a cualquier cosa.' },
          { text: 'Roca estable. Se sostiene vertical.', correct: false, fb: 'La roca estable es materia mineral sólida. La arcilla que hoy se sostiene sigue siendo suelo.' }
        ],
        explain: 'El suelo previamente removido queda excluido del tipo A, por dura que se sienta. Es tipo B, a menos que de otro modo fuera tipo C.',
        cite: 'Subpart P App. A (b) Type A (iii); Type B (iii)',
        narration: 'Decide primero. Arcilla dura que sostiene una cara limpia, justo al lado de una zanja vieja de una línea de agua. ¿Cómo la clasificas?',
        sb: { build: 'Opción múltiple de Storyline, 3 opciones, capa de retroalimentación por opción, etiqueta con la cita en la retroalimentación.' } },

      { type: 'quote', speaker: 'wes', mood: 'proud',
        text: 'Lo siento a través del cucharón. Esta es arcilla buena. Se sostiene todo el día.',
        narration: 'Lo siento a través del cucharón. Esta es arcilla buena. Se sostiene todo el día.' },

      { type: 'text', heading: 'Wes tiene media razón',
        body: 'Wes de verdad siente la arcilla dura a través del cucharón. Es una pista útil. Pero una sensación no es una clasificación. El Apéndice A pide una prueba visual y una prueba manual, hechas por la persona competente. Esa soy yo, y en tus obras, tú.',
        narration: 'Wes de verdad siente la arcilla dura a través del cucharón. Es una pista útil. Pero una sensación no es una clasificación. El Apéndice A pide una prueba visual y una prueba manual, hechas por la persona competente. En tus obras, esa persona eres tú.' },

      { type: 'tabs', title: 'Las cuatro clases',
        items: [
          { title: 'Roca estable', body: ['Materia mineral sólida natural que se puede excavar con paredes verticales y que se mantiene intacta mientras está abierta.', '<b>Lo que haces:</b> asegúrate de que sea roca, no arcilla dura ni roca fracturada. La roca fracturada o mojada baja de clase.'] },
          { title: 'Tipo A', body: ['Suelo cohesivo, resistencia a la compresión no confinada de <b>1.5 tsf o más</b>: arcilla, arcilla limosa, arcilla arenosa, franco arcilloso. También caliche y tepetate (hardpan).', '<b>Lo que haces:</b> repasa la lista de "nunca tipo A" antes de escribir una A.'] },
          { title: 'Tipo B', body: ['Suelo cohesivo de <b>más de 0.5 y menos de 1.5 tsf</b>. Grava angular, limo, franco limoso, franco arenoso. Suelo previamente removido. Suelo tipo A fisurado o con vibración. Roca seca que no es estable.'] },
          { title: 'Tipo C', body: ['Suelo cohesivo de <b>0.5 tsf o menos</b>. Grava, arena, arena francosa. Suelo sumergido o suelo del que el agua se filtra libremente. Capas inclinadas hacia el corte a 4H:1V o más empinadas.', '<b>Lo que haces:</b> si tienes dudas, llámalo C.'] }
        ],
        narration: 'Cuatro clases. Roca estable. Tipo A, el suelo más fuerte, una tonelada y media por pie cuadrado o más. Tipo B en medio. Tipo C, el más débil: arcilla blanda, arena, grava, cualquier cosa mojada y que se filtra. Si tienes dudas, llámalo C.',
        sb: { visual: 'Cuatro pestañas, cada una con una ilustración de muestra de suelo (roca, arcilla, limo, arena) en la paleta del curso.', build: 'Bloque Tabs de Rise (4 pestañas) o interacción de pestañas de Storyline con 4 capas.' } },

      { type: 'accordion', title: 'Ningún suelo es tipo A si…',
        items: [
          { title: 'Está fisurado', body: 'Grietas, abiertas o finas como un cabello, que dejan que un bloque se desprenda de la cara. Búscalas en un corte fresco y en terrones secos.' },
          { title: 'Está sujeto a vibración', body: 'Tráfico pesado, hincado de pilotes, compactadoras, una excavadora trabajando junto al corte. Riverside Avenue cuenta.' },
          { title: 'Fue previamente removido', body: 'Zanjas viejas, relleno, corredores de servicios, cimientos demolidos. La tierra removida perdió la unión que la hacía fuerte.' },
          { title: 'Las capas se inclinan hacia el corte a 4H:1V o más', body: 'Las capas inclinadas hacia la zanja pueden resbalar unas sobre otras como libros que se caen de un estante.' },
          { title: 'Algo más dice que es más débil', body: 'Agua, congelamiento y deshielo, una sobrecarga que no planeaste. Tu criterio siempre puede bajar una clase. Nunca puede subirla.' }
        ],
        narration: 'Esta es la lista que repasas antes de escribir tipo A. Fisurado. Con vibración. Previamente removido. Capas inclinadas hacia el corte a cuatro a uno o más. O cualquier otra cosa que lo haga más débil. Si cualquiera es cierta, no es tipo A.',
        sb: { build: 'Acordeón de Rise, 5 elementos. Alternativa en Storyline: 5 pestañas con íconos (grieta, vibración, pala, capas inclinadas, agua).' } },

      { type: 'callout', variant: 'receipt', title: 'Por qué importa en la cinta métrica',
        body: 'La clase fija tu talud. Tipo A ¾:1. Tipo B 1:1. Tipo C 1½:1. Llama "A" a una zanja tipo C y tus paredes quedan el doble de empinadas de lo que deberían.',
        cite: 'Subpart P App. B, Table B-1',
        narration: 'La clase fija tu talud. Tipo A, tres cuartos a uno. Tipo B, uno a uno. Tipo C, uno y medio a uno. Llama tipo A a una zanja tipo C, y tus paredes quedan el doble de empinadas de lo que deberían.' },

      { type: 'continue' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm5-l2', title: 'Pruebas visuales', minutes: 10, blocks: [
      { type: 'text', heading: 'Mira antes de tocar',
        body: 'La prueba visual es un recorrido, no una mirada rápida. Recorre el corte a lo largo y el área alrededor. Mira la cara, el material excavado y todo lo que esté al alcance de la zanja.',
        narration: 'La prueba visual es un recorrido, no una mirada rápida. Recorre el corte a lo largo y el área alrededor. Mira la cara, el material excavado y todo lo que esté al alcance de la zanja.' },

      { type: 'process', title: 'El recorrido visual',
        steps: [
          { title: '1. Tamaño de las partículas', body: '¿Fino y pegajoso, o arenoso y suelto? La arena y la grava que ves grano por grano son granulares. Granular quiere decir B o C.' },
          { title: '2. El montón de material excavado', body: 'Los terrones que se mantienen unidos indican suelo cohesivo. El material que escurre y se extiende como azúcar es granular.' },
          { title: '3. Grietas y desprendimientos', body: 'Grietas de tensión paralelas al borde, pedazos que se desprenden de la cara. Cualquiera de las dos es suelo fisurado, o una pared que ya se está moviendo.' },
          { title: '4. Terreno removido y servicios', body: 'Líneas de zanjas viejas, pavimento parchado, marcas de servicios. Hay suelo removido a lo largo de cada una.' },
          { title: '5. Capas', body: 'Colores y texturas distintos apilados en la cara. Anota hacia dónde se inclinan y qué tan empinadas.' },
          { title: '6. Agua', body: 'Filtrándose de la cara, estancada en el fondo, una franja mojada a cierta profundidad. El agua que se filtra hace que el suelo sea tipo C.' },
          { title: '7. Vibración', body: 'Tráfico, compactadoras, un martillo, la misma excavadora. Cualquier cosa que sacuda el terreno cerca del corte.' }
        ],
        narration: 'Siete cosas que mirar. El tamaño de las partículas. El montón de material excavado. Grietas y desprendimientos. Terreno viejo removido y servicios. Las capas y hacia dónde se inclinan. El agua. Y cualquier cosa que sacuda el terreno.',
        sb: { visual: 'Cada paso con un ícono plano pequeño; foto img_soil_test en el paso 1.', build: 'Bloque Process de Rise, 7 pasos. Storyline: zonas activas numeradas sobre una imagen de pared de zanja.' } },

      { type: 'art', src: 'assets/art/scene-pit.svg', alt: 'Excavación de la fosa del elevador en arena y relleno viejo, con agua filtrándose de una de las caras.', caption: 'Lee la cara: las franjas de color son capas, las manchas oscuras están mojadas y el material excavado te dice cómo se comporta el suelo.' },
      { type: 'video', media: 'vid_m5', caption: 'OSHA sobre la clasificación de suelos: las pruebas visuales y manuales en campo (video en inglés).', watchFor: 'Cómo el inspector combina una prueba visual con una prueba manual antes de decir el tipo de suelo.', narration: 'Un video corto de OSHA sobre cómo clasificar el suelo. Fíjate que nunca lo deciden con una sola prueba.' },

      { type: 'callout', variant: 'field-check', title: 'Revisión en campo: tu próximo corte abierto',
        body: 'Recórrelo de punta a punta antes de que alguien entre. Nombra una cosa que veas que lo dejaría fuera del tipo A. Si no encuentras ninguna, vuelve a mirar el material excavado y la calle.',
        narration: 'Revisión en campo. En tu próximo corte abierto, recórrelo de punta a punta antes de que alguien entre. Nombra una cosa que veas que lo dejaría fuera del tipo A.' },

      { type: 'mcq', id: 'm5-visual-q', question: 'Fosa del elevador, 7 a. m. Durante la noche apareció una franja oscura y mojada como a 6 pies de profundidad, y sale un hilo de agua de ella hacia el fondo. Ayer clasificaste la cara como tipo B. ¿Y ahora?',
        options: [
          { text: 'Sigue siendo tipo B. El resto de la cara está seco.', correct: false, fb: 'El suelo del que el agua se filtra libremente es tipo C, y una cara en capas se clasifica por su capa más débil.' },
          { text: 'Tipo C, y se vuelve a revisar el sistema de protección antes de que alguien entre.', correct: true, fb: 'Correcto. Cambiaron las condiciones, así que cambió la clase, así que el talud o el sistema tiene que coincidir.' },
          { text: 'Tipo B hasta que venga el ingeniero a verlo.', correct: false, fb: 'No esperas a un ingeniero para decir que está más débil. Vuelve a clasificar ahora y mantén a la gente afuera hasta que esté bien.' }
        ],
        explain: 'El agua que se filtra pone al suelo en tipo C. Cuando cambian las propiedades, la persona competente vuelve a clasificar y la protección tiene que coincidir con la nueva clase.',
        cite: 'Subpart P App. A (b) Type C (iii); App. A (c)(5)',
        narration: 'Fosa del elevador, siete de la mañana. Una franja mojada está soltando agua a seis pies de profundidad. Ayer era tipo B. ¿Qué es ahora?' },

      { type: 'continue' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm5-l3', title: 'Pruebas manuales', minutes: 13, blocks: [
      { type: 'text', heading: 'Ahora a ensuciarse las manos',
        body: 'El Apéndice A pide por lo menos una prueba manual además de la visual. Usa un terrón fresco de la cara o del material excavado, tomado lo antes posible después de excavarlo. Con guantes.',
        narration: 'El Apéndice A pide por lo menos una prueba manual además de la visual. Usa un terrón fresco de la cara o del material excavado, tomado lo antes posible después de excavarlo. Con guantes.' },

      { type: 'process', title: 'Cinco pruebas manuales',
        steps: [
          { title: 'Penetración del pulgar', body: 'Aprieta el pulgar contra un terrón fresco. Tipo A: se hunde fácil la superficie, pero solo puedes meter el pulgar con muchísimo esfuerzo. Tipo C: el pulgar entra varias pulgadas.' },
          { title: 'Plasticidad (el "hilo" o "listón")', body: 'Rueda una muestra húmeda hasta formar un hilo de ⅛ de pulgada de grueso. Si puedes sostener un tramo de 2 pulgadas de un extremo sin que se rompa, es cohesivo.' },
          { title: 'Resistencia en seco', body: 'Rompe un terrón seco. Si se desmorona en granos o polvo: granular. Si se rompe en terrones difíciles de seguir rompiendo: cohesivo.' },
          { title: 'Prueba de secado', body: 'Seca una muestra de más o menos 1 pulgada de grueso y 6 pulgadas de ancho. ¿Se agrieta al secarse? Fisurado. ¿Se hace polvo? Granular.' },
          { title: 'Penetrómetro de bolsillo o veleta de corte', body: 'Mide la resistencia en toneladas por pie cuadrado. 1.5 o más puede sostener un tipo A. Toma varias lecturas; usa las bajas.' }
        ],
        narration: 'Cinco pruebas manuales. Penetración del pulgar. Plasticidad, la prueba del hilo, de un octavo de pulgada de grueso y dos pulgadas de largo. Resistencia en seco. La prueba de secado. Y un penetrómetro de bolsillo o una veleta de corte, que mide la resistencia en toneladas por pie cuadrado. Toma varias lecturas y confía en las bajas.',
        sb: { visual: 'Ilustraciones planas de manos con guantes haciendo cada prueba.', search: 'soil thumb test hands gloves; pocket penetrometer', build: 'Process de Rise, 5 pasos con imágenes; alternativa en Storyline: clic para revelar por prueba.' } },

      { type: 'cards', title: '¿Mito o verdad de campo?', mode: 'myth',
        cards: [
          { front: '"Una buena lectura del penetrómetro y ya es tipo A."', back: 'La resistencia es una sola prueba. Repasa también la lista de "nunca tipo A": fisurado, con vibración, removido, capas inclinadas.', verdict: 'myth', cite: 'App. A (b) Type A' },
          { front: '"Prueba el material excavado, no solo la pared."', back: 'Un terrón fresco del material excavado es justo lo que sugiere el Apéndice A para la prueba del pulgar, lo antes posible después de excavarlo.', verdict: 'truth', cite: 'App. A (d)(2)(iii)' },
          { front: '"Se clasifica una vez en la mañana. Listo."', back: 'La lluvia, las filtraciones, el tráfico o un corte más hondo pueden cambiar el suelo. Cuando cambia, vuelves a clasificar.', verdict: 'myth', cite: 'App. A (c)(5)' },
          { front: '"La prueba de carga con placa es la prueba de campo de la persona competente."', back: 'La prueba de carga con placa es una prueba de ingeniero. Tus herramientas son tus ojos, tu pulgar, un hilo y un penetrómetro.', verdict: 'myth', cite: 'App. A (d)(2)' }
        ],
        narration: '¿Mito o verdad de campo? Voltea cada tarjeta.',
        sb: { build: 'Flashcards de Rise, 4 tarjetas, sello con el veredicto al reverso. Storyline: estados de volteo.' } },

      { type: 'sort', id: 'm5-soils', title: 'Clasifica las muestras',
        prompt: 'Cada tarjeta es lo que Tasha vio y sintió en una excavación de Riverside. Toca una tarjeta y luego toca su clase.',
        buckets: [
          { id: 'rock', label: 'Roca estable' },
          { id: 'a', label: 'Tipo A', hint: '≥ 1.5 tsf, ninguna exclusión' },
          { id: 'b', label: 'Tipo B', hint: '0.5–1.5 tsf, o A con un problema' },
          { id: 'c', label: 'Tipo C', hint: '≤ 0.5 tsf, granular, se filtra agua' }
        ],
        items: [
          { text: 'Arcilla gris, sin remover, sin grietas, lejos del tráfico. El penetrómetro marca 2.0–2.5 tsf. El pulgar la hunde pero no entra.', bucket: 'a', fb: 'Resistencia de más de 1.5 tsf y ninguna exclusión. Eso es un tipo A honesto.', },
          { text: 'La misma arcilla dura, 2.0 tsf, pero a 10 pies de Riverside Avenue con camiones pasando todo el día.', bucket: 'b', fb: 'Resistencia de tipo A, pero sujeta a vibración. Eso la baja a tipo B.' },
          { text: 'Arena limpia color café claro. Se escurre de la pala. No forma hilo ni terrón.', bucket: 'c', fb: 'La arena granular es tipo C.' },
          { text: 'Arcilla dura, pero la muestra de secado se agrietó en bloques y la cara tiene grietas finas como un cabello.', bucket: 'b', fb: 'Fisurada. Resistencia de tipo A con fisuras es tipo B.' },
          { text: 'Arcilla café, el pulgar entra como 3 pulgadas con poca presión. El penetrómetro marca 0.4 tsf.', bucket: 'c', fb: 'Menos de 0.5 tsf y se penetra varias pulgadas con facilidad. Tipo C.' },
          { text: 'Relleno viejo de una zanja de servicios anterior. Arcilla y grava mezcladas, forma un terrón cuando está húmedo.', bucket: 'b', fb: 'El suelo previamente removido es tipo B, a menos que de otro modo fuera tipo C.' },
          { text: 'Cualquier suelo con agua filtrándose libremente de la cara.', bucket: 'c', fb: 'El agua que se filtra libremente lo hace tipo C, sin importar lo que fuera ayer.' },
          { text: 'Piedra caliza sólida, sin fracturas, sin agua, la excavadora tuvo que usar martillo y la cara se sostiene vertical.', bucket: 'rock', fb: 'Materia mineral sólida que se mantiene intacta con paredes verticales. Vuelve a revisar si hay fracturas y agua.' },
          { text: 'Arcilla limosa, penetrómetro 1.0 tsf, forma hilo, sin grietas, sin agua.', bucket: 'b', fb: 'Cohesiva, entre 0.5 y 1.5 tsf. Tipo B.' },
          { text: 'Arcilla y arena en capas, capas inclinadas hacia la zanja a unos 3H:1V.', bucket: 'c', fb: 'Las capas inclinadas hacia la excavación a 4H:1V o más empinadas son tipo C. 3:1 es más empinado que 4:1.' }
        ],
        narration: 'Diez muestras de distintas partes de la obra. Toca cada una y luego toca su clase. Fíjate en el problema que baja de clase a un suelo fuerte.',
        sb: { visual: 'Tarjetas con un pequeño ícono de muestra de suelo por cada una.', build: 'Arrastrar y soltar o tocar para clasificar de Storyline: 10 elementos para arrastrar, 4 zonas de destino; capa de retroalimentación por elemento con cita; variable M5_SoilsCorrect.' } },

      { type: 'callout', variant: 'warning', title: 'Cuando las pruebas no coinciden',
        body: 'El pulgar dice A, la prueba de secado se agrieta, la cara está mojada. Quédate con la respuesta más débil. Puedes ser conservador. Nunca puedes redondear hacia arriba.',
        narration: 'Cuando las pruebas no coinciden, quédate con la respuesta más débil. Puedes ser conservador. Nunca puedes redondear hacia arriba.' },

      { type: 'continue' }
    ]},

    /* ------------------------------------------------------------------ */
    { id: 'm5-l4', title: 'Clasifica los suelos de Riverside', minutes: 10, blocks: [
      { type: 'text', heading: 'Paredes en capas: gana la capa más débil',
        body: 'Casi todas las paredes de zanja reales son en capas. Clasificas todo el sistema por su capa más débil. Una excepción: donde una capa más fuerte está debajo de una más débil, esa capa de abajo se puede clasificar por separado.',
        narration: 'Casi todas las paredes de zanja reales son en capas. Clasificas todo el sistema por su capa más débil. Una excepción: donde una capa más fuerte está debajo de una más débil, esa capa de abajo se puede clasificar por separado.' },

      { type: 'match', id: 'm5-layers', title: 'Lee la pared de la zanja de la calle',
        src: 'assets/art/m5-soil-layers.svg',
        alt: 'Corte de la pared de la zanja de Riverside Avenue: asfalto sobre relleno viejo con ladrillo y escombro, una capa gruesa de arena, una línea del nivel freático como a 9 pies con agua filtrándose de la cara, arcilla dura en el fondo, un camión de volteo en la calle arriba y una tabla con sujetapapeles para la clasificación.',
        targets: [
          { id: 't-fill', x: 60, y: 39 },
          { id: 't-sand', x: 62, y: 66 },
          { id: 't-seep', x: 25, y: 81 },
          { id: 't-clay', x: 62, y: 90 },
          { id: 't-vib', x: 66, y: 19 },
          { id: 't-class', x: 11, y: 11 }
        ],
        tags: [
          { text: 'Previamente removido: nunca A', target: 't-fill', fb: 'El relleno viejo con ladrillo y pedazos de tubo es suelo previamente removido. Tipo B cuando mucho. App. A (b).' },
          { text: 'Granular: tipo C', target: 't-sand', fb: 'La arena es granular. Tipo C. App. A (b) Type C (ii).' },
          { text: 'Agua que se filtra: tipo C', target: 't-seep', fb: 'El agua que se filtra libremente de la cara la hace tipo C. App. A (b) Type C (iii).' },
          { text: 'Dura, pero con vibración: B cuando mucho', target: 't-clay', fb: 'Arcilla fuerte, pero el tráfico la sacude todo el día. La vibración la deja fuera del tipo A. App. A (b) Type A (ii).' },
          { text: 'Fuente de vibración', target: 't-vib', fb: 'Tráfico pesado en Riverside Avenue. Cuenta en contra de todas las capas de esta pared.' },
          { text: 'Pared: tipo C (capa más débil)', target: 't-class', fb: 'Un sistema en capas se clasifica por su capa más débil. Esta pared es tipo C. App. A (c)(4).' }
        ],
        narration: 'Esta es la pared de la zanja en la conexión de la calle. Arrastra cada etiqueta a la parte de la pared que describe y luego clasifica toda la pared en la tabla con sujetapapeles.',
        sb: { visual: 'assets/art/m5-soil-layers.svg, corte en estilo plano.', build: 'Arrastrar y soltar de Storyline: 6 etiquetas para arrastrar, 6 destinos en las posiciones % indicadas; ajustar al centro; Enviar; retroalimentación por etiqueta con cita.' } },

      { type: 'scenario', id: 'm5-classify', title: 'Clasifica la zanja de la calle',
        intro: 'El viernes antes del fin de semana de la conexión. La cuadrilla de sondeo acaba de descubrir los primeros 4 pies en la calle. Marco quiere la clasificación del suelo para pedir la caja.',
        start: 'start',
        nodes: {
          start: { speaker: 'marco', text: '"Wes dice que allá abajo hay arcilla buena. Ponle tipo A y pedimos la caja ligera. Es más barata y llega mañana."',
            choices: [
              { text: 'Ve a ver primero: recorre el corte, revisa el material excavado y haz una prueba del pulgar y una con el penetrómetro en terrones frescos.', next: 'look', tone: 'good', fb: 'Una clasificación es una prueba visual y una manual, hechas por ti. No una descripción por radio.' },
              { text: 'Créele a Wes. Lleva 22 años excavando.', next: 'end_trust', tone: 'bad', fb: 'Wes es una buena fuente de pistas. La decisión sigue siendo tuya, y necesita pruebas.' }
            ] },
          look: { speaker: 'tasha', text: 'Los primeros 2 pies: asfalto sobre relleno viejo con ladrillo. Abajo, arena color café claro que se escurre de la pala. El informe geotécnico dice que el agua subterránea está como a 9 pies. Pasan camiones todo el tiempo.',
            choices: [
              { text: 'El relleno y la arena son las capas débiles. La pared es tipo C.', next: 'deeper', tone: 'good', fb: 'Gana la capa más débil: la arena granular es tipo C.' },
              { text: 'Tipo B. El relleno solo está removido, no mojado.', next: 'end_b', tone: 'bad', fb: 'Leíste el relleno y no viste la arena de abajo.' }
            ] },
          deeper: { speaker: 'wes', text: '"A los 10 pies ya estoy en esa arcilla dura. El penetrómetro marca 2.0. Allá abajo es tipo A, ¿no? ¿No podemos hacerlo más empinado abajo?"',
            choices: [
              { text: 'Está dura, pero está debajo del nivel freático y la sacude el tráfico. No es tipo A, y el sistema se escoge para tipo C.', next: 'end_good', tone: 'good', fb: 'La vibración descarta el tipo A, y el nivel freático lo empeora. Diseña para C.' },
              { text: 'Sí. Clasifica la capa de abajo como tipo A y hazle talud de ¾:1.', next: 'end_mixed', tone: 'bad', fb: 'Una capa más fuerte debajo de una más débil se puede clasificar por separado, pero no como tipo A si tiene vibración y está mojada.' }
            ] },
          end_good: { end: true, outcome: 'good', title: 'Tipo C. Se pide la caja correcta.',
            text: 'Marco refunfuña por la caja más pesada, y luego ve que de todos modos no hay espacio para un talud de 1½:1 en una calle de dos carriles. La caja clasificada para tipo C a 11 pies llega el sábado. Nadie tiene que discutirlo dentro del hoyo.',
            cite: 'App. A (b) Type C (ii)–(iii); App. A (c)(4)' },
          end_trust: { end: true, outcome: 'bad', title: 'Una adivinanza en papel',
            text: 'Llega la caja ligera, clasificada para menos carga de la que la arena a 11 pies le puede echar encima. El sábado en la mañana la cuadrilla de Nina está en una caja que nunca fue hecha para este suelo. Regresa y haz las pruebas.',
            cite: 'App. A (c)(2); 1926.652(c)(2)' },
          end_b: { end: true, outcome: 'bad', title: 'Te paraste una capa antes',
            text: 'El relleno sí es tipo B. Pero la arena de abajo es granular, y una pared en capas es tan buena como su capa más débil. Los datos tabulados de tipo B no protegen lo suficiente en esta zanja.',
            cite: 'App. A (c)(4)' },
          end_mixed: { end: true, outcome: 'ok', title: 'Buena idea, capa equivocada',
            text: 'Te acordaste de que una capa más fuerte debajo de una más débil se puede clasificar por separado. Bien. Pero esa arcilla tiene vibración por el tráfico y está cerca del nivel freático, así que no puede ser A. Llámala B cuando mucho, y la caja igual se escoge para la pared tipo C.',
            cite: 'App. A (b) Type A (ii); App. A (c)(4)' }
        },
        narration: 'El viernes antes del fin de semana de la conexión. Marco quiere la clasificación del suelo para pedir la caja. Toma la decisión.',
        sb: { visual: 'Conexión en la calle en Riverside Ave: Marco con radio, Wes en la cabina de la excavadora, Tasha en el corte con un penetrómetro.', build: 'Ramificación de Storyline: 3 diapositivas de decisión, 4 capas de final (color según resultado). Variable M5_Class.' } },

      { type: 'callout', variant: 'monday', title: 'Para el lunes: escríbelo',
        body: 'Para cada excavación de esta semana, escribe la clase y las dos pruebas que usaste en tu hoja de inspección. "Tipo C: la arena se escurre, el pulgar entra 3 pulgadas." Si no puedes nombrar las pruebas, no lo has clasificado.',
        narration: 'Para el lunes. Para cada excavación de esta semana, escribe la clase de suelo y las dos pruebas que usaste. Si no puedes nombrar las pruebas, no lo has clasificado.' },

      { type: 'download', title: 'Tarjeta de campo de clasificación de suelos', desc: 'Tipo A, B, C y roca; la lista de "nunca tipo A"; pruebas visuales y manuales; los taludes máximos para cada clase.',
        file: 'jobaids/soil-classification-card.html', pdf: 'jobaids/pdf/soil-classification-card.pdf',
        narration: 'Descarga la tarjeta de campo de clasificación de suelos. Cabe en la bolsa del chaleco.' }
    ]}
  ],

  kc: {
    title: 'Repaso de conocimientos del módulo 5',
    questions: [
      { id: 'm5-kc1', question: '¿Qué es lo mínimo que exige el Apéndice A antes de clasificar un depósito de suelo?',
        options: [
          { text: 'Una prueba visual', correct: false, fb: 'Una prueba visual sola no basta.' },
          { text: 'Por lo menos una prueba visual y por lo menos una prueba manual', correct: true, fb: 'Correcto: de los dos tipos, hechas por la persona competente.' },
          { text: 'Una prueba de laboratorio firmada por un ingeniero', correct: false, fb: 'Lo que pide el Apéndice A son pruebas de campo hechas por la persona competente.' },
          { text: 'Solo una lectura del penetrómetro de bolsillo', correct: false, fb: 'Esa es una prueba manual. Igual necesitas una visual.' }
        ],
        explain: 'La clasificación se basa en por lo menos un análisis visual y por lo menos un análisis manual.',
        cite: 'Subpart P App. A (c)(2)' },
      { id: 'm5-kc2', question: 'Arcilla con una lectura de penetrómetro de 2.0 tsf. ¿Qué condición la deja fuera del tipo A?',
        options: [
          { text: 'Está junto a una calle con mucho tráfico de camiones', correct: true, fb: 'La vibración del tráfico pesado excluye el tipo A.' },
          { text: 'Es café, no gris', correct: false, fb: 'El color no define la clase.' },
          { text: 'La zanja tiene más de 5 pies de hondo', correct: false, fb: 'La profundidad decide si necesitas protección, no el tipo de suelo.' },
          { text: 'El pulgar la hunde', correct: false, fb: 'El suelo tipo A se puede hundir fácilmente con el pulgar; lo que no se puede es penetrarlo sin muchísimo esfuerzo.' }
        ],
        explain: 'Ningún suelo es tipo A si está fisurado, sujeto a vibración, previamente removido, en capas inclinadas hacia el corte a 4H:1V o más, o sujeto a otros factores.',
        cite: 'Subpart P App. A (b) Type A' },
      { id: 'm5-kc3', question: 'Una pared tiene arcilla dura arriba, una capa de arena en medio y arcilla abajo. ¿Cómo clasificas la pared?',
        options: [
          { text: 'Por la capa más fuerte', correct: false, fb: 'La capa más fuerte no sostiene a la débil.' },
          { text: 'Por la capa más débil: la arena la hace tipo C', correct: true, fb: 'Correcto. Los sistemas en capas se clasifican por la capa más débil.' },
          { text: 'Por el promedio de las capas', correct: false, fb: 'No se saca promedio. Gana la capa más débil.' }
        ],
        explain: 'Un sistema en capas se clasifica por su capa más débil; una capa más estable debajo de una menos estable se puede clasificar por separado.',
        cite: 'Subpart P App. A (c)(4)' },
      { id: 'm5-kc4', question: 'Prueba de plasticidad: ¿cómo sabes que el suelo es cohesivo?',
        options: [
          { text: 'Un hilo de ⅛ de pulgada de por lo menos 2 pulgadas de largo se sostiene de un extremo sin romperse', correct: true, fb: 'Esa es la prueba de plasticidad del Apéndice A.' },
          { text: 'Se pega al guante', correct: false, fb: 'Que sea pegajoso no es una prueba.' },
          { text: 'Se hace polvo cuando está seco', correct: false, fb: 'Eso indica suelo granular.' }
        ],
        explain: 'Rueda una muestra húmeda hasta formar un hilo tan delgado como ⅛ de pulgada; si un tramo de 2 pulgadas se puede sostener de un extremo sin romperse, el suelo es cohesivo.',
        cite: 'Subpart P App. A (d)(2)(i)' }
    ]
  }
});
